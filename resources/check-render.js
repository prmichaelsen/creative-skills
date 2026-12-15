#!/usr/bin/env node
// check-render.js — verify that every variation in a <mock-gallery> page
// actually renders its own content, in the gallery frames and in full
// screen, at a phone width (390x844) and a desktop width (1280x800).
//
// Usage:   node check-render.js path/to/index.html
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

async function checkViewport(browser, url, vp) {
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
  }
  await page.close();
  return results;
}

async function main() {
  const file = process.argv[2];
  if (!file) { console.error('usage: node check-render.js path/to/index.html'); process.exit(2); }
  const abs = path.resolve(file);
  let failed = false;
  if (/type=["']text\/x-variation["']/.test(fs.readFileSync(abs, 'utf8'))) {
    console.log('FAIL  page uses <script type="text/x-variation">; use <template data-label>');
    failed = true;
  }
  const browser = await loadChromium().launch();
  for (const vp of VIEWPORTS) {
    const results = await checkViewport(browser, pathToFileURL(abs).href, vp);
    results.forEach((r, i) => {
      const uniq = [...new Set(r.problems)];
      if (uniq.length) failed = true;
      console.log(`${uniq.length ? 'FAIL' : 'ok  '}  ${vp.name} v${i + 1} ${r.label}${uniq.length ? '\n      ' + uniq.join('\n      ') : ''}`);
    });
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { checkViewport, VIEWPORTS };
