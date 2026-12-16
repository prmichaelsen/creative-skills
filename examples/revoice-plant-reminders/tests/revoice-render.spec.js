// @ts-check
// Every voice in the revoice example must render the SAME layout with ITS OWN
// copy: all 37 fields present, none left in the original wording, the voice
// label only in the switcher, the error state and form controls intact.
// Runs in the "desktop" (1280x800) and "mobile" (390x844) projects.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const SRC = path.join(__dirname, '..', 'app', 'src');
const URL = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const fields = JSON.parse(fs.readFileSync(path.join(SRC, 'fields.json'), 'utf8'));
const voices = fs.readdirSync(path.join(SRC, 'voices')).filter(f => f.endsWith('.json')).sort()
  .map(f => JSON.parse(fs.readFileSync(path.join(SRC, 'voices', f), 'utf8')));
const keys = Object.keys(fields);

// Tag sequence of the rendered body: identical across voices when only the
// copy changed.
const signature = () =>
  [...document.body.querySelectorAll('*')].map(e => e.tagName).join(',');

// Text of every leaf element (no child elements), script and style excluded.
const leafTexts = () =>
  [...document.body.querySelectorAll('*')]
    .filter(e => !e.children.length && !['SCRIPT', 'STYLE'].includes(e.tagName))
    .map(e => (e.textContent || '').trim());

async function checkFrame(frame, voice) {
  const body = frame.locator('body');
  const texts = await body.evaluate(leafTexts);
  // Original wording some field of this voice deliberately keeps ("Pro").
  const kept = new Set(keys.map(k => voice[k]));
  for (const k of keys) {
    if (fields[k].role === 'placeholder') {
      await expect(frame.locator('input')).toHaveAttribute('placeholder', voice[k]);
      continue;
    }
    expect(texts, `${voice._voice}: field ${k}`).toContain(voice[k]);
    // Whole-element match: the original must be gone unless a field keeps it.
    if (!kept.has(fields[k].original)) {
      expect(texts, `${voice._voice}: ${k} still shows the original`).not.toContain(fields[k].original);
    }
  }
  const all = (await body.evaluate(leafTexts)).join('\n');
  expect(all, 'the voice label belongs in the switcher only').not.toContain(voice._voice);
  // Longer copy may reflow, but must not push the page sideways.
  const overflow = await frame.locator('html').evaluate(h => h.scrollWidth - h.clientWidth);
  expect(overflow, `${voice._voice}: horizontal overflow`).toBeLessThanOrEqual(0);
}

test.describe('revoice example (React + Vite singlefile)', () => {
  /** @type {string[]} */
  let errors;

  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', e => errors.push(String(e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(URL);
    await page.waitForSelector('.mg-gallery');
  });

  test('gallery has one row per voice, labelled in order', async ({ page }) => {
    const rows = page.locator('.mg-row');
    await expect(rows).toHaveCount(voices.length);
    for (let i = 0; i < voices.length; i++) {
      await expect(rows.nth(i)).toContainText(voices[i]._voice);
    }
  });

  test('layout is identical in every voice (same elements, same order)', async ({ page }) => {
    const sigs = [];
    for (let i = 0; i < voices.length; i++) {
      const frame = page.locator(`.mg-frame-wrap[data-vi="${i}"]`).first().frameLocator('iframe');
      await frame.locator('h1').waitFor();
      sigs.push(await frame.locator('body').evaluate(signature));
    }
    sigs.forEach((s, i) => expect(s, `voice ${i + 1} differs from voice 1`).toBe(sigs[0]));
  });

  voices.forEach((voice, i) => {
    test(`gallery frames render v${i + 1} ${voice._voice}`, async ({ page }) => {
      const wraps = page.locator(`.mg-frame-wrap[data-vi="${i}"]`);
      await expect(wraps).toHaveCount(2);
      for (let k = 0; k < 2; k++) {
        const frame = wraps.nth(k).frameLocator('iframe');
        await frame.locator('h1').waitFor();
        await checkFrame(frame, voice);
      }
      expect(errors).toEqual([]);
    });

    test(`full screen renders v${i + 1} ${voice._voice}, error state included`, async ({ page }) => {
      await page.goto(`${URL}#v${i + 1}`);
      const frame = page.frameLocator('.mg-fullscreen-iframe');
      await frame.locator('h1').waitFor();
      await checkFrame(frame, voice);

      // The error copy is hidden until the form is submitted empty.
      const err = frame.locator('#email-error');
      await expect(err).toBeHidden();
      await frame.locator('button[type="submit"]').click();
      await expect(err).toBeVisible();
      await expect(err).toHaveText(voice['signup.error']);

      // Form controls stay at 16px or larger in every voice.
      for (const sel of ['input', 'button', '.btn']) {
        const sizes = await frame.locator(sel).evaluateAll(els => els.map(e => parseFloat(getComputedStyle(e).fontSize)));
        for (const px of sizes) expect(px).toBeGreaterThanOrEqual(16);
      }
      expect(errors).toEqual([]);
    });
  });
});
