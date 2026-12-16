#!/usr/bin/env node
// check-render.js — verify that every variation in a <mock-gallery> page
// actually renders its own content, in the gallery frames and in full
// screen, at a phone width (390x844) and a desktop width (1280x800).
//
// Usage:   node check-render.js path/to/index.html [--no-quality] [--strict]
// Needs:   playwright (or @playwright/test) resolvable from the cwd, and a
//          Chromium install (npx playwright install chromium).
// Exit:    0 when every variation passes, 1 otherwise. Prints one line per
//          variation per viewport.
//
// A variation passes when, in every frame that shows it:
//   - the page raised no script errors or console errors,
//   - the frame body has at least MIN_ELEMENTS elements and some text,
//   - the frame has at least as many non-script elements as the markup
//     the component was given, and runs the same number of scripts.
// The page itself must not use the retired <script type="text/x-variation">
// wrapper, which a first inner </script> cuts short.
//
// Quality checks (on by default; --no-quality skips them) run on each
// variation at the 390x844 phone full-screen frame:
//   - tap targets: every interactive element is at least 44x44 CSS px (a
//     checkbox or radio inside a label counts as the label's box; inline
//     links inside running text are exempt);
//   - text controls: input, select, textarea and buttons that show text
//     compute to 16px or larger; icon-only buttons are exempt from the
//     size rule but need an accessible name (aria-label, title, or text);
//   - instructional captions: text outside any control that tells the
//     viewer how to use the mock ("Tap any alert to mute it"). This is a
//     heuristic and prints WARN; --strict makes warnings fail the run.
// Tap-target, font and name problems print FAIL and fail the run.
//
// This catches empty and truncated mocks. It cannot tell a wrong mock from a
// right one: still open the screenshots and look at each variation.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const VIEWPORTS = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'desktop', width: 1280, height: 800 }
];
const MIN_ELEMENTS = 5;

function loadChromium() {
  for (const mod of ['playwright', '@playwright/test', 'playwright-core']) {
    try { return require(require.resolve(mod, { paths: [process.cwd()] })).chromium; }
    catch (e) { /* try next */ }
  }
  throw new Error('playwright not found; run: npm i -D playwright');
}

// Metrics of a rendered frame, evaluated inside the frame.
const frameMetrics = () => ({
  els: document.body ? document.body.querySelectorAll('*:not(script)').length : 0,
  scripts: document.querySelectorAll('script').length,
  text: document.body ? document.body.innerText.trim().length : 0
});

// Metrics of the markup the component was given, evaluated in the page.
const sourceMetrics = () => {
  const g = document.querySelector('mock-gallery');
  return g.variations.map(v => {
    const d = new DOMParser().parseFromString(v.src, 'text/html');
    return {
      label: v.label,
      els: d.body.querySelectorAll('*:not(script)').length,
      scripts: d.querySelectorAll('script').length
    };
  });
};

function judge(src, got, where, errors) {
  const problems = [];
  if (got.els < MIN_ELEMENTS) problems.push(`${where}: only ${got.els} elements`);
  if (got.text === 0) problems.push(`${where}: no text`);
  if (got.els < src.els) problems.push(`${where}: ${got.els} elements < ${src.els} in source`);
  if (got.scripts !== src.scripts) problems.push(`${where}: ${got.scripts} scripts, source has ${src.scripts}`);
  return problems.concat(errors.map(e => `${where}: page error: ${e}`));
}

async function frameOf(page, handle) {
  const frame = await handle.contentFrame();
  await frame.waitForLoadState('load');
  await page.waitForTimeout(150); // let inline scripts populate the DOM
  return frame;
}


const MIN_TARGET = 44;
const MIN_FONT = 16;

// Runs inside a frame. Returns { fails: [...], warns: [...] }.
const qualityMetrics = ([minTarget, minFont]) => {
  const fails = [], warns = [];
  const round = n => Math.round(n * 10) / 10;
  const visible = el => {
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const label = el => {
    const cls = typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const t = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 20);
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + cls + (t ? ` "${t}"` : '');
  };
  const seen = new Set();
  const note = (list, msg) => { if (!seen.has(msg)) { seen.add(msg); list.push(msg); } };
  const sel = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=checkbox],[role=switch],[role=tab],[role=radio],[tabindex]:not([tabindex="-1"]),[onclick]';
  document.querySelectorAll(sel).forEach(el => {
    if (el.disabled || el.closest('[hidden],template')) return;
    // A checkbox or radio is operated through its label when it has one.
    let box = el;
    if (el.matches('input[type=checkbox],input[type=radio]')) {
      const lab = el.closest('label') || (el.id && document.querySelector(`label[for="${el.id}"]`));
      if (lab && visible(lab)) box = lab;
      else if (!visible(el)) return;
    } else if (!visible(el)) return;
    // Inline links inside a sentence are exempt from the target rule.
    const inline = el.matches('a[href]') && getComputedStyle(el).display === 'inline' &&
      el.parentElement && el.parentElement.innerText.trim().length > el.innerText.trim().length + 20;
    const r = box.getBoundingClientRect();
    if (!inline && (r.width < minTarget - 0.5 || r.height < minTarget - 0.5)) {
      note(fails, `tap target ${round(r.width)}x${round(r.height)} < ${minTarget}x${minTarget}: ${label(box)}`);
    }
    const hasText = (el.innerText || '').trim().length > 0;
    const isField = el.matches('input,select,textarea');
    const isTextButton = el.matches('button,[role=button],summary') && hasText;
    if (visible(el) && (isField || isTextButton)) {
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < minFont - 0.01) note(fails, `font ${round(fs)}px < ${minFont}px on ${label(el)}`);
    }
    if (el.matches('button,[role=button]') && !hasText) {
      const named = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') ||
        el.getAttribute('title') || (el.querySelector('img[alt]:not([alt=""])')) ||
        (el.querySelector('svg title'));
      if (!named) note(fails, `icon-only button has no accessible name: ${label(el)}`);
    }
  });
  // Instructional captions: how-to text that is not itself a control.
  const how = [/^\s*(double[- ]?tap|long[- ]?press|tap|click|swipe|drag|press|pinch|scroll)\b/i,
    /\b(tap|click|swipe|drag|long[- ]press)\b[^.!?]{0,60}\b(to|again)\b/i];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    const el = t.parentElement, txt = t.nodeValue.trim();
    if (!el || txt.split(/\s+/).length < 4 || !visible(el) || el.closest('script,style,template,button,a,label,input,select,textarea,summary,[role=button]')) continue;
    if (how.some(re => re.test(txt))) note(warns, `instructional caption: "${txt.slice(0, 70)}"`);
  }
  return { fails, warns };
};

async function checkViewport(browser, url, vp, opts) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e.message || e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(url);
  await page.waitForSelector('.mg-gallery');
  const sources = await page.evaluate(sourceMetrics);
  const results = sources.map(s => ({ label: s.label, problems: [] }));
  if (sources.length === 0) return [{ label: '(none)', problems: ['no <template> variations found'] }];

  // Gallery frames: two per variation.
  const wraps = await page.$$('.mg-frame-wrap');
  for (const wrap of wraps) {
    const vi = Number(await wrap.getAttribute('data-vi'));
    const kind = (await wrap.getAttribute('class')).includes('mg-frame-mobile') ? 'mobile frame' : 'desktop frame';
    const frame = await frameOf(page, await wrap.$('iframe'));
    const got = await frame.evaluate(frameMetrics);
    results[vi].problems.push(...judge(sources[vi], got, kind, errors));
  }

  // Full screen: one per variation.
  for (let i = 0; i < sources.length; i++) {
    await page.evaluate(n => { location.hash = '#v' + n; }, i + 1);
    const handle = await page.waitForSelector('.mg-fullscreen-iframe');
    const frame = await frameOf(page, handle);
    const got = await frame.evaluate(frameMetrics);
    results[i].problems.push(...judge(sources[i], got, 'full screen', errors));
    if (opts.quality && vp.name === 'phone') {
      const q = await frame.evaluate(qualityMetrics, [MIN_TARGET, MIN_FONT]);
      results[i].problems.push(...q.fails.map(m => 'quality: ' + m));
      results[i].warns = q.warns.map(m => 'warn: ' + m);
    }
  }
  await page.close();
  return results;
}

async function main() {
  const argv = process.argv.slice(2);
  const file = argv.find(a => !a.startsWith('--'));
  const opts = { quality: !argv.includes('--no-quality'), strict: argv.includes('--strict') };
  if (!file) { console.error('usage: node check-render.js path/to/index.html [--no-quality] [--strict]'); process.exit(2); }
  const abs = path.resolve(file);
  let failed = false;
  if (/type=["']text\/x-variation["']/.test(fs.readFileSync(abs, 'utf8'))) {
    console.log('FAIL  page uses <script type="text/x-variation">; use <template data-label>');
    failed = true;
  }
  const browser = await loadChromium().launch();
  for (const vp of VIEWPORTS) {
    const results = await checkViewport(browser, pathToFileURL(abs).href, vp, opts);
    results.forEach((r, i) => {
      const uniq = [...new Set(r.problems)];
      const warns = [...new Set(r.warns || [])];
      if (uniq.length || (opts.strict && warns.length)) failed = true;
      const lines = uniq.concat(warns);
      const tag = uniq.length ? 'FAIL' : warns.length ? 'WARN' : 'ok  ';
      console.log(`${tag}  ${vp.name} v${i + 1} ${r.label}${lines.length ? '\n      ' + lines.join('\n      ') : ''}`);
    });
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { checkViewport, VIEWPORTS };
