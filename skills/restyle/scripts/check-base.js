#!/usr/bin/env node
// check-base.js: prove the base (the source minus presentation) is faithful.
//
// Usage:  node check-base.js source.html base.html [extra.css]
// Needs:  playwright resolvable from the cwd (npm i -D playwright).
// Exit:   0 when the source and the base render pixel-identical at 390x844
//         and 1280x800, 1 otherwise.
//
// It copies the source's <style> blocks and any extra CSS (one rule for each
// attribute you turned into currentColor, e.g. ".checkbox{color:#fff}") onto
// the base fragment, renders both, and compares screenshots.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

function loadChromium() {
  for (const mod of ['playwright', '@playwright/test', 'playwright-core']) {
    try { return require(require.resolve(mod, { paths: [process.cwd()] })).chromium; }
    catch (e) { /* try next */ }
  }
  throw new Error('playwright not found; run: npm i -D playwright');
}

async function main() {
  const [srcFile, baseFile, extra] = process.argv.slice(2);
  if (!srcFile || !baseFile) {
    console.error('usage: node check-base.js source.html base.html [extra.css]');
    process.exit(2);
  }
  const src = fs.readFileSync(srcFile, 'utf8');
  const css = (src.match(/<style[\s\S]*?<\/style>/gi) || []).join('\n');
  const extraCss = extra ? `<style>${fs.readFileSync(extra, 'utf8')}</style>` : '';
  const page = '<!DOCTYPE html><html><head><meta charset="UTF-8">'
    + '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
    + `${css}${extraCss}</head><body>${fs.readFileSync(baseFile, 'utf8')}</body></html>`;
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'check-base-')), 'base.html');
  fs.writeFileSync(tmp, page);

  const browser = await loadChromium().launch();
  let failed = false;
  for (const vp of [{ n: 'phone', width: 390, height: 844 }, { n: 'desktop', width: 1280, height: 800 }]) {
    const shots = [];
    for (const f of [path.resolve(srcFile), tmp]) {
      const p = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      await p.goto(pathToFileURL(f).href);
      await p.waitForTimeout(300);
      shots.push(await p.screenshot());
      await p.close();
    }
    const same = shots[0].equals(shots[1]);
    if (!same) failed = true;
    console.log(`${same ? 'ok  ' : 'FAIL'}  ${vp.n}: base ${same ? 'matches' : 'differs from'} the source`);
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(1); });
