#!/usr/bin/env node
// measure.js — facts for a design critique: tap-target sizes, text sizes,
// text contrast, form-control font sizes, keyboard and name problems.
//
// Usage:   node measure.js <file.html | URL> [--out measurements.json]
//          [--viewport 390x844]
// Needs:   playwright resolvable from the cwd, plus a Chromium install.
//
// A <mock-gallery> page is measured one variation at a time, each one
// loaded alone at the viewport size (gallery chrome is never measured).
// Any other page is measured as a whole. Output is JSON on stdout (or the
// --out file): one object per page or variation with the lists below.
//
// These are measurements, not verdicts. Contrast is computed from computed
// colors over the nearest opaque background; a gradient or image behind
// text is reported as "unknown", not guessed. Read the screenshots too.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

function loadChromium() {
  for (const mod of ['playwright', '@playwright/test', 'playwright-core']) {
    try { return require(require.resolve(mod, { paths: [process.cwd()] })).chromium; }
    catch (e) { /* try next */ }
  }
  throw new Error('playwright not found; run: npm i -D playwright');
}

// Runs inside the page. Returns the measurements for the current document.
function measureDocument() {
  const parse = c => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const over = (top, bottom) => ({
    r: top.r * top.a + bottom.r * (1 - top.a),
    g: top.g * top.a + bottom.g * (1 - top.a),
    b: top.b * top.a + bottom.b * (1 - top.a), a: 1
  });
  const lum = c => {
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const ratio = (a, b) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const background = el => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage !== 'none') return null;
      const c = parse(s.backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a === 1) break; }
    }
    let base = { r: 255, g: 255, b: 255, a: 1 };
    for (let i = layers.length - 1; i >= 0; i--) base = over(layers[i], base);
    return base;
  };
  const visible = el => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const label = el => {
    const cls = typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\s+/).join('.') : '';
    const text = (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 24);
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + cls + (text ? ` "${text}"` : '');
  };
  const round = n => Math.round(n * 10) / 10;

  const out = { targets: [], text: [], contrast: [], controls: [], keyboard: [], names: [] };
  const interactive = 'a[href],button,input,select,textarea,summary,[role=button],[role=checkbox],[role=switch],[tabindex],[onclick]';
  const names = {};
  document.querySelectorAll(interactive).forEach(el => {
    if (!visible(el)) return;
    const r = el.getBoundingClientRect();
    out.targets.push({ el: label(el), w: round(r.width), h: round(r.height) });
    const focusable = el.matches('a[href],button,input,select,textarea,summary,[tabindex]');
    if (!focusable && el.hasAttribute('onclick')) out.keyboard.push({ el: label(el), problem: 'click handler on an element the keyboard cannot reach (no tabindex, no button/link)' });
    if (el.matches('button,[role=button]')) {
      const name = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || '').trim();
      if (!name) out.names.push({ el: label(el), problem: 'no accessible name' });
      else (names[name] = names[name] || []).push(label(el));
    }
    if (el.matches('input,select,textarea')) {
      const fs = parseFloat(getComputedStyle(el).fontSize);
      out.controls.push({ el: label(el), fontSize: fs, ok: fs >= 16 });
    }
  });
  Object.keys(names).forEach(n => { if (names[n].length > 1) out.names.push({ problem: `${names[n].length} controls share the name "${n}"`, els: names[n].slice(0, 6) }); });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    const el = t.parentElement;
    if (!el || seen.has(el) || !t.nodeValue.trim() || !visible(el) || el.closest('script,style,template')) continue;
    seen.add(el);
    const s = getComputedStyle(el);
    const size = parseFloat(s.fontSize), weight = parseInt(s.fontWeight, 10) || 400;
    const fg = parse(s.color), bg = background(el);
    const item = { el: label(el), size, weight };
    if (size < 12) out.text.push(item);
    if (!fg || !bg) { out.contrast.push({ ...item, ratio: 'unknown' }); continue; }
    const eff = over({ ...fg, a: fg.a * parseFloat(s.opacity) }, bg);
    const cr = ratio(eff, bg);
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    const need = large ? 3 : 4.5;
    if (cr < need) out.contrast.push({ ...item, fg: s.color, ratio: round(cr * 100) / 100, need });
  }
  out.size = { w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, vw: innerWidth };
  return out;
}

async function measurePage(page, html, url, vp) {
  if (html !== null) {
    await page.setContent('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + html);
  } else {
    await page.goto(url);
  }
  await page.waitForTimeout(200);
  const m = await page.evaluate(measureDocument);
  m.overflowsX = m.size.w > vp.width;
  return m;
}

async function main() {
  const args = process.argv.slice(2);
  const src = args.find(a => !a.startsWith('--'));
  const opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
  if (!src) { console.error('usage: node measure.js <file.html | URL> [--out file.json] [--viewport 390x844]'); process.exit(2); }
  const [w, h] = (opt('viewport') || '390x844').split('x').map(Number);
  const vp = { width: w, height: h };
  const url = /^https?:/.test(src) ? src : pathToFileURL(path.resolve(src)).href;
  const browser = await loadChromium().launch();
  const page = await browser.newPage({ viewport: vp });
  await page.goto(url);
  await page.waitForTimeout(300);
  const variations = await page.evaluate(() => {
    const g = document.querySelector('mock-gallery');
    return g && g.variations ? g.variations.map(v => ({ label: v.label, src: v.src })) : null;
  });
  const result = { source: src, viewport: `${w}x${h}`, pages: [] };
  if (variations && variations.length) {
    for (const v of variations) {
      // A fresh page per variation: top-level const/let in one variation's
      // script would otherwise collide with the next one's.
      const fresh = await browser.newPage({ viewport: vp });
      const m = await measurePage(fresh, v.src, null, vp);
      result.pages.push({ label: v.label, ...m });
      await fresh.close();
    }
  } else {
    result.pages.push({ label: path.basename(src), ...(await measurePage(page, null, url, vp)) });
  }
  await browser.close();
  const json = JSON.stringify(result, null, 2);
  if (opt('out')) fs.writeFileSync(opt('out'), json + '\n'); else console.log(json);
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { measureDocument };
