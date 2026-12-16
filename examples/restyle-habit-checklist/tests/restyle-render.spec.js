// @ts-check
// A restyle gallery must (1) render every style with its own content, in the
// gallery frames and in full screen, and (2) differ between styles ONLY in
// visual style. Runs at 1280x800 ("desktop") and 390x844 ("phone").
const path = require('path');
const { test, expect } = require('@playwright/test');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const STYLES = ['Editorial paper', 'Handheld LCD', 'Blueprint', 'Toy box', 'Dusk glass'];
const HABITS = ['Meditate', 'Journal', 'Read', 'Exercise', 'Walk 8k steps', 'No sugar'];
const STYLE_RE = /<style[\s\S]*?<\/style>/gi;

test.describe('restyle-habit-checklist', () => {
  /** @type {string[]} */
  let errors;

  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', e => errors.push(String(e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(URL);
    await page.waitForSelector('.mg-gallery');
  });

  test('one row per style, labelled with the style name', async ({ page }) => {
    await expect(page.locator('.mg-row')).toHaveCount(STYLES.length);
    const text = await page.locator('.mg-gallery').innerText();
    for (const s of STYLES) expect(text.toLowerCase()).toContain(s.toLowerCase());
  });

  test('the markup is identical across styles; only <style> differs', async ({ page }) => {
    const srcs = await page.evaluate(() =>
      document.querySelector('mock-gallery').variations.map(v => v.src));
    expect(srcs).toHaveLength(STYLES.length);
    const strip = s => s.replace(STYLE_RE, '').replace(/\s+/g, ' ').trim();
    const styles = srcs.map(s => (s.match(STYLE_RE) || []).join(''));
    for (const s of srcs) expect(strip(s)).toBe(strip(srcs[0]));
    expect(new Set(styles).size).toBe(STYLES.length);
  });

  STYLES.forEach((style, i) => {
    test(`gallery frames render the checklist in "${style}"`, async ({ page }) => {
      const wraps = page.locator(`.mg-frame-wrap[data-vi="${i}"]`);
      await expect(wraps).toHaveCount(2);
      for (let k = 0; k < 2; k++) {
        const frame = wraps.nth(k).frameLocator('iframe');
        await expect(frame.locator('.item').first()).toBeAttached();
        expect(await frame.locator('.item').count()).toBe(HABITS.length);
        expect(await frame.locator('.item.done').count()).toBe(2);
        for (const h of HABITS) await expect(frame.locator('.list')).toContainText(h);
      }
      expect(errors).toEqual([]);
    });

    test(`full screen renders "${style}" and a tap toggles a habit`, async ({ page }) => {
      await page.goto(`${URL}#v${i + 1}`);
      const frame = page.frameLocator('.mg-fullscreen-iframe');
      await expect(frame.locator('.item')).toHaveCount(HABITS.length);
      await expect(frame.locator('#sub')).toHaveText('2 of 6 done');
      await frame.locator('.item').nth(2).click();
      await expect(frame.locator('#sub')).toHaveText('3 of 6 done');
      expect(errors).toEqual([]);
    });
  });

  test('each style paints a different page', async ({ page }) => {
    const seen = new Set();
    for (let i = 0; i < STYLES.length; i++) {
      await page.goto(`${URL}#v${i + 1}`);
      const frame = page.frameLocator('.mg-fullscreen-iframe');
      await expect(frame.locator('.item').first()).toBeAttached();
      const sig = await frame.locator('body').evaluate(b => {
        const s = getComputedStyle(b);
        return [s.fontFamily, s.backgroundColor, s.backgroundImage, s.color].join('|');
      });
      seen.add(sig);
    }
    expect(seen.size).toBe(STYLES.length);
  });
});
