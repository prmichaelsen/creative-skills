#!/usr/bin/env node
// screen.js — replays a tester's actions against a mock and writes the
// screenshot the tester would see after each one.
//
// Usage:  node screen.js <file.html | URL> --out <dir> [--variation <n|label>]
//           [--size phone|desktop|WxH] [--actions actions.json]
//           [--prefix r1] [--grid last|none]
// Needs:  playwright resolvable from the cwd, plus a Chromium install.
//
// The tester never sees source, DOM, or selectors. It sees one image per
// step and answers with an action in fractions of that image:
//   {"type":"tap","at":[0.82,0.31]}
//   {"type":"swipe","from":[0.8,0.5],"to":[0.2,0.5]}
//   {"type":"scroll","direction":"down"}      (or "up")
//   {"type":"type","text":"hello"}            (into the focused field)
//   {"type":"key","key":"Enter"}
// actions.json is the CUMULATIVE list of every action so far. The page is
// reloaded and the list replayed from the start, so each call is
// deterministic and no browser has to stay open between steps.
//
// A <mock-gallery> page is opened one variation at a time, alone at the
// chosen size (gallery chrome is never shown to the tester).
//
// Output files in --out:
//   <prefix>-01.png          the first screen (screens are numbered from 1)
//   <prefix>-NN.png          the screen after action NN-1
//   <prefix>-NN.grid.png     (--grid last) same screen with a pointing grid; the
//                            clean file is what the tester judges by
// stdout: JSON {size, steps:[{n, file, action, hit, snapped, changed}]}.
// `hit` is for the audit trail (what the tap landed on); it is never sent
// to the tester. `changed` is false when the screen is pixel-identical.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const SIZES = { phone: [390, 844], desktop: [1280, 800] };
const INTERACTIVE = 'a[href],button,input,select,textarea,summary,label,' +
  '[role=button],[role=checkbox],[role=switch],[role=tab],[role=link],[tabindex],[onclick]';
const SLOP = 24; // CSS px: how far from a control a finger still activates it

function loadChromium() {
  for (const mod of ['playwright', '@playwright/test', 'playwright-core']) {
    try { return require(require.resolve(mod, { paths: [process.cwd()] })).chromium; }
    catch (e) { /* try next */ }
  }
  throw new Error('playwright not found; run: npm i -D playwright && npx playwright install chromium');
}

function parseSize(s) {
  if (SIZES[s]) return SIZES[s];
  const m = /^(\d+)x(\d+)$/.exec(s || '');
  if (!m) throw new Error('--size must be phone, desktop, or WxH');
  return [Number(m[1]), Number(m[2])];
}

// Runs in the page: what is at (x, y), or the nearest control within SLOP.
function resolveTap({ x, y, interactive, slop }) {
  const label = el => {
    const text = (el.getAttribute('aria-label') || el.innerText || el.value || '')
      .trim().replace(/\s+/g, ' ').slice(0, 30);
    return el.tagName.toLowerCase() + (text ? ` "${text}"` : '');
  };
  const at = document.elementFromPoint(x, y);
  const direct = at && at.closest(interactive);
  if (direct && !direct.disabled) return { x, y, hit: label(direct), snapped: 0 };
  let best = null;
  document.querySelectorAll(interactive).forEach(el => {
    if (el.disabled) return;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none') return;
    const dx = Math.max(r.left - x, 0, x - r.right);
    const dy = Math.max(r.top - y, 0, y - r.bottom);
    const d = Math.hypot(dx, dy);
    if (d <= slop && (!best || d < best.d)) {
      best = { d, el, x: Math.min(Math.max(x, r.left + 1), r.right - 1),
        y: Math.min(Math.max(y, r.top + 1), r.bottom - 1) };
    }
  });
  if (best) return { x: best.x, y: best.y, hit: label(best.el), snapped: Math.round(best.d) };
  return { x, y, hit: at ? 'nothing interactive (' + label(at) + ')' : 'nothing', snapped: 0 };
}

// Runs in the page: draw / remove the pointing grid.
function drawGrid() {
  const w = innerWidth, h = innerHeight;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.id = '__ta_grid';
  svg.setAttribute('style', 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647;pointer-events:none');
  let body = '';
  for (let i = 1; i < 10; i++) {
    const f = i / 10, t = f.toFixed(1);
    body += `<line x1="${f * w}" y1="0" x2="${f * w}" y2="${h}" stroke="#ff00ff" stroke-opacity=".45" stroke-width="1"/>`;
    body += `<line x1="0" y1="${f * h}" x2="${w}" y2="${f * h}" stroke="#ff00ff" stroke-opacity=".45" stroke-width="1"/>`;
    body += `<g font-family="monospace" font-size="12" font-weight="700">` +
      `<rect x="${f * w - 13}" y="0" width="26" height="15" fill="#fff" fill-opacity=".85"/><text x="${f * w - 11}" y="12" fill="#c0c">${t}</text>` +
      `<rect x="0" y="${f * h - 8}" width="26" height="15" fill="#fff" fill-opacity=".85"/><text x="2" y="${f * h + 4}" fill="#c0c">${t}</text></g>`;
  }
  svg.innerHTML = body;
  document.documentElement.appendChild(svg);
}
const clearGrid = () => { const g = document.getElementById('__ta_grid'); if (g) g.remove(); };

async function openMock(browser, src, variation, vp, mobile) {
  const ctx = await browser.newContext({
    viewport: { width: vp[0], height: vp[1] },
    deviceScaleFactor: mobile ? 2 : 1, hasTouch: mobile, isMobile: mobile
  });
  const page = await ctx.newPage();
  const url = /^https?:/.test(src) ? src : pathToFileURL(path.resolve(src)).href;
  await page.goto(url);
  await page.waitForTimeout(300);
  const list = await page.evaluate(() => {
    const g = document.querySelector('mock-gallery');
    return g && g.variations ? g.variations.map(v => ({ label: v.label, src: v.src })) : null;
  });
  if (list && list.length) {
    let v = null;
    if (variation != null) {
      v = /^\d+$/.test(String(variation)) ? list[Number(variation) - 1]
        : list.find(x => x.label.toLowerCase() === String(variation).toLowerCase());
    }
    if (!v) {
      throw new Error('this page is a gallery; pass --variation <n|label>. Variations: ' +
        list.map((x, i) => `${i + 1}=${x.label}`).join(', '));
    }
    // A fresh page per variation, loaded alone, as the gallery frame would.
    await page.setContent('<!doctype html><meta charset="utf-8"><meta name="viewport" ' +
      'content="width=device-width,initial-scale=1">' + v.src);
    await page.waitForTimeout(300);
    return { page, label: v.label };
  }
  return { page, label: path.basename(src) };
}

async function act(page, a, vp, mobile) {
  const [w, h] = vp;
  const px = f => [f[0] * w, f[1] * h];
  if (a.type === 'tap') {
    const [x, y] = px(a.at);
    const r = await page.evaluate(resolveTap, { x, y, interactive: INTERACTIVE, slop: SLOP });
    if (mobile) await page.touchscreen.tap(r.x, r.y); else await page.mouse.click(r.x, r.y);
    return { hit: r.hit, snapped: r.snapped };
  }
  if (a.type === 'swipe') {
    const [x1, y1] = px(a.from), [x2, y2] = px(a.to);
    if (mobile) {
      const cdp = await page.context().newCDPSession(page);
      const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent',
        { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
      await touch('touchStart', x1, y1);
      for (let i = 1; i <= 12; i++) {
        await touch('touchMove', x1 + (x2 - x1) * i / 12, y1 + (y2 - y1) * i / 12);
        await page.waitForTimeout(16);
      }
      await touch('touchEnd', x2, y2);
    } else {
      await page.mouse.move(x1, y1); await page.mouse.down();
      await page.mouse.move(x2, y2, { steps: 12 }); await page.mouse.up();
    }
    return { hit: 'swipe', snapped: 0 };
  }
  if (a.type === 'scroll') {
    await page.mouse.move(w / 2, h / 2);
    await page.mouse.wheel(0, (a.direction === 'up' ? -1 : 1) * Math.round(h * 0.7));
    return { hit: 'scroll ' + (a.direction || 'down'), snapped: 0 };
  }
  if (a.type === 'type') { await page.keyboard.type(String(a.text || ''), { delay: 10 }); return { hit: 'type', snapped: 0 }; }
  if (a.type === 'key') { await page.keyboard.press(String(a.key || 'Enter')); return { hit: 'key ' + a.key, snapped: 0 }; }
  return { hit: 'unknown action "' + a.type + '" (ignored)', snapped: 0 };
}

async function replay({ mock, variation, size = 'phone', actions = [], out, prefix = 'r1', grid = 'last' }) {
  // Screen k (1-based) is the screen after k-1 actions.
  const vp = parseSize(size);
  const mobile = vp[0] < 700;
  fs.mkdirSync(out, { recursive: true });
  const browser = await loadChromium().launch();
  try {
    const { page, label } = await openMock(browser, mock, variation, vp, mobile);
    const shot = async name => {
      const buf = await page.screenshot({ animations: 'disabled' });
      fs.writeFileSync(path.join(out, name), buf);
      return buf;
    };
    const steps = [];
    const name = n => `${prefix}-${String(n + 1).padStart(2, '0')}`;
    let prev = await shot(name(0) + '.png');
    steps.push({ n: 0, file: name(0) + '.png' });
    for (let i = 0; i < actions.length; i++) {
      const r = await act(page, actions[i], vp, mobile);
      await page.waitForTimeout(450);
      const buf = await shot(name(i + 1) + '.png');
      steps.push({ n: i + 1, file: name(i + 1) + '.png', action: actions[i], hit: r.hit,
        snapped: r.snapped, changed: !buf.equals(prev) });
      prev = buf;
    }
    if (grid !== 'none') {
      // The pointing copy is only ever needed for the screen the tester sees now.
      await page.evaluate(drawGrid);
      const buf = await page.screenshot({ animations: 'disabled' });
      fs.writeFileSync(path.join(out, name(steps.length - 1) + '.grid.png'), buf);
      await page.evaluate(clearGrid);
    }
    return { label, size: { w: vp[0], h: vp[1] }, steps };
  } finally {
    await browser.close();
  }
}

async function main() {
  const args = process.argv.slice(2);
  const mock = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
  const opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
  if (!mock || !opt('out')) {
    console.error('usage: node screen.js <file.html | URL> --out <dir> [--variation n|label] ' +
      '[--size phone|desktop|WxH] [--actions actions.json] [--prefix r1] [--grid last|none]');
    process.exit(2);
  }
  const actions = opt('actions') ? JSON.parse(fs.readFileSync(opt('actions'), 'utf8')) : [];
  const res = await replay({ mock, variation: opt('variation'), size: opt('size') || 'phone',
    actions, out: opt('out'), prefix: opt('prefix') || 'r1', grid: opt('grid') || 'last' });
  console.log(JSON.stringify(res, null, 2));
}

if (require.main === module) main().catch(e => { console.error(e.message || e); process.exit(1); });
module.exports = { replay, parseSize };
