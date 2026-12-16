#!/usr/bin/env node
// check-restyle.js: prove that the variations in a restyle gallery differ
// ONLY in visual style.
//
// Usage:  node check-restyle.js path/to/gallery/index.html [path/to/source.html]
// Needs:  playwright resolvable from the cwd, and a Chromium install
//         (npm i -D playwright && npx playwright install chromium).
// Exit:   0 when every check passes, 1 otherwise.
//
// Checks
//   1. Same markup: with every <style> block removed, the HTML of every
//      variation is identical to the first one (elements, copy, order,
//      scripts).
//   2. Different styles: no two variations share the same <style> text, and
//      every pair differs on at least MIN_DIMS of the measured dimensions
//      (type, color, shape, surface) once rendered.
//   3. Source fidelity (when a source path is given): in a rendered
//      frame, each variation has the same element sequence and the same
//      text as the source mock after its own scripts ran.
//   4. No form control (input, select, textarea) below 16px.
//
// It cannot tell a good style from a poor one. Look at the screenshots.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const MIN_DIMS = 2;
const VIEW = { width: 1280, height: 800 };

function loadChromium() {
  for (const mod of ['playwright', '@playwright/test', 'playwright-core']) {
    try { return require(require.resolve(mod, { paths: [process.cwd()] })).chromium; }
    catch (e) { /* try next */ }
  }
  throw new Error('playwright not found; run: npm i -D playwright');
}

const STYLE_RE = /<style[\s\S]*?<\/style>/gi;
const stripStyles = html => html.replace(STYLE_RE, '').replace(/\s+/g, ' ').trim();
const styleText = html => (html.match(STYLE_RE) || []).join('\n').replace(/\s+/g, ' ').trim();

// Evaluated inside a frame: structure, copy, and a style profile.
const measure = () => {
  const els = [...document.body.querySelectorAll('*:not(script):not(style)')];
  const cs = e => getComputedStyle(e);
  const radius = Math.max(0, ...els.map(e => parseFloat(cs(e).borderTopLeftRadius) || 0));
  const bodyCs = cs(document.body);
  return {
    tags: els.map(e => e.tagName.toLowerCase()).join(','),
    text: (() => { const c = document.body.cloneNode(true);
      c.querySelectorAll('script,style').forEach(n => n.remove());
      return c.textContent.replace(/\s+/g, ' ').trim(); })(),
    small: els.filter(e => /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)
      && parseFloat(cs(e).fontSize) < 16).length,
    profile: {
      type: bodyCs.fontFamily + '|' + els.slice(0, 40).map(e => cs(e).fontStyle + cs(e).textTransform).join(''),
      color: bodyCs.backgroundColor + '|' + bodyCs.backgroundImage + '|' + bodyCs.color,
      shape: String(Math.min(radius, 999) >= 12 ? 'round' : radius > 0 ? 'soft' : 'square'),
      surface: els.some(e => cs(e).boxShadow !== 'none') + '|' +
        els.some(e => cs(e).backdropFilter && cs(e).backdropFilter !== 'none') + '|' +
        els.filter(e => parseFloat(cs(e).borderTopWidth) >= 3).length
    }
  };
};

async function inFrame(page, hash) {
  await page.evaluate(h => { location.hash = h; }, hash);
  const handle = await page.waitForSelector('.mg-fullscreen-iframe');
  const frame = await handle.contentFrame();
  await frame.waitForLoadState('load');
  await page.waitForTimeout(250);
  return frame;
}

async function main() {
  const [file, sourceFile] = process.argv.slice(2);
  if (!file) { console.error('usage: node check-restyle.js gallery/index.html [source.html]'); process.exit(2); }
  const problems = [];
  const note = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'}  ${msg}`); if (!ok) problems.push(msg); };

  const browser = await loadChromium().launch();
  const page = await browser.newPage({ viewport: VIEW });
  await page.goto(pathToFileURL(path.resolve(file)).href);
  await page.waitForSelector('.mg-gallery');
  const vars = await page.evaluate(() =>
    document.querySelector('mock-gallery').variations.map(v => ({ label: v.label, src: v.src })));
  note(vars.length >= 2, `${vars.length} variations found`);

  // 1. Same markup.
  const base = stripStyles(vars[0].src);
  vars.forEach((v, i) => {
    const same = stripStyles(v.src) === base;
    note(same, `v${i + 1} ${v.label}: markup and scripts identical to v1 outside <style>`);
  });

  // 2a. Distinct style text and labels.
  const styles = vars.map(v => styleText(v.src));
  note(new Set(styles).size === vars.length && styles.every(Boolean), 'every variation has its own <style>');
  note(new Set(vars.map(v => v.label)).size === vars.length, 'labels are distinct');

  // Rendered profiles (and 3, 4).
  let sourceMeasure = null;
  if (sourceFile) {
    const sp = await browser.newPage({ viewport: VIEW });
    await sp.goto(pathToFileURL(path.resolve(sourceFile)).href);
    await sp.waitForTimeout(250);
    sourceMeasure = await sp.evaluate(measure);
    await sp.close();
  }
  const measured = [];
  for (let i = 0; i < vars.length; i++) {
    const frame = await inFrame(page, '#v' + (i + 1));
    const m = await frame.evaluate(measure);
    measured.push(m);
    note(m.small === 0, `v${i + 1} ${vars[i].label}: no form control below 16px`);
    if (sourceMeasure) {
      note(m.tags === sourceMeasure.tags, `v${i + 1} ${vars[i].label}: same element sequence as the source`);
      note(m.text === sourceMeasure.text, `v${i + 1} ${vars[i].label}: same text as the source`);
    }
  }

  // 2b. Pairwise rendered difference.
  for (let a = 0; a < vars.length; a++) {
    for (let b = a + 1; b < vars.length; b++) {
      const dims = Object.keys(measured[a].profile).filter(k => measured[a].profile[k] !== measured[b].profile[k]);
      note(dims.length >= MIN_DIMS, `v${a + 1} vs v${b + 1} differ on ${dims.join(', ') || 'nothing'}`);
    }
  }

  await browser.close();
  console.log(problems.length ? `\n${problems.length} check(s) failed` : '\nall checks passed');
  process.exit(problems.length ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(1); });
