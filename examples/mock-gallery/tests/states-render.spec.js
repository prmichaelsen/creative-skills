// @ts-check
// The states example must render every case with its own content, in the
// gallery frames and in full screen. Each case lists a selector and a
// minimum count that only that case's data produces, plus an optional text.
// Runs in the "desktop" (1280x800) and "mobile" (390x844) projects.
const { test, expect } = require('@playwright/test');

const URL = '/examples/states-reading-list/index.html';

// [label, selector, min count, text]
const CASES = [
  ['Empty', '.panel h2', 1, 'No books yet'],
  ['Loading', '.skel.cover', 5, null],
  ['Error', '.panel.error button', 1, 'Try again'],
  ['Full', '.book', 6, 'Station Eleven'],
  ['Long word: 40 characters', '.book .title', 4, 'Supercalifragilisticexpialidocious2024ab'],
  ['Long word: pasted URL', '.book .desc', 4, 'https://example.com/library/catalog'],
  ['Long word: German compound', '.book .title', 4, 'Donaudampfschifffahrtsgesellschaftskapitän'],
  ['Long word: name with no spaces', '.book .author', 4, 'HubertBlaineWolfeschlegelsteinhausenbergerdorffSr'],
  ['Long copy: title 3x', '.book', 4, 'Obscure Nineteenth-Century Cartographer'],
  ['Long copy: 2,000-character description', '.book', 4, 'small kindnesses along the way'],
  ['Long input in every field', '.book', 4, 'Added just now.'],
  ['Items: 1', '.book', 1, '1 book'],
  ['Items: 2', '.book', 2, '2 books'],
  ['Items: 500', '.book', 500, '500 books'],
  ['Emoji in names', '.book', 4, 'Café'],
  ['Right-to-left text', '.book', 4, 'كتاب'],
  ['Very large numbers', '.book', 4, '1,234,567,890,123 pages'],
  ['Missing images', '.cover', 4, null],
  ['Narrow: 320 px', '.book', 6, null],
  // Domain cases picked from examples/states-reading-list/brainstorm.md
  ['No author', '.book .author', 4, null],
  ['Page count missing', '.book .meta', 4, '0 pages'],
  ['Three identical rows', '.book', 5, null],
  ['One page, one reader', '.book .meta', 4, '1 pages']
];

test.describe('states-reading-list (React + Vite singlefile)', () => {
  /** @type {string[]} */
  let errors;

  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', e => errors.push(String(e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(URL);
    await page.waitForSelector('.mg-gallery');
  });

  test('one gallery row per case, labels in the switcher only', async ({ page }) => {
    await expect(page.locator('.mg-row')).toHaveCount(CASES.length);
    const labels = await page.evaluate(() =>
      /** @type {any} */ (document.querySelector('mock-gallery')).variations.map(v => v.label));
    expect(labels).toEqual(CASES.map(c => c[0]));
    // A label never appears inside the mock itself.
    const frame = page.locator('.mg-frame-wrap[data-vi="4"]').first().frameLocator('iframe');
    await expect(frame.locator('body')).not.toContainText('Long word');
  });

  CASES.forEach(([label, selector, min, text], i) => {
    test(`gallery frames render "${label}"`, async ({ page }) => {
      const wraps = page.locator(`.mg-frame-wrap[data-vi="${i}"]`);
      await expect(wraps).toHaveCount(2);
      for (let k = 0; k < 2; k++) {
        const frame = wraps.nth(k).frameLocator('iframe');
        await expect(frame.locator(selector).first()).toBeAttached();
        expect(await frame.locator(selector).count()).toBeGreaterThanOrEqual(min);
        if (text) await expect(frame.locator('body')).toContainText(text);
      }
      expect(errors).toEqual([]);
    });

    test(`full screen renders "${label}"`, async ({ page }) => {
      await page.goto(`${URL}#v${i + 1}`);
      const frame = page.frameLocator('.mg-fullscreen-iframe');
      await expect(frame.locator(selector).first()).toBeAttached();
      expect(await frame.locator(selector).count()).toBeGreaterThanOrEqual(min);
      if (text) await expect(frame.locator('body')).toContainText(text);
      expect(errors).toEqual([]);
    });
  });

  test('missing images stay broken (no fallback in the design)', async ({ page }) => {
    await page.goto(`${URL}#v18`);
    const frame = page.frameLocator('.mg-fullscreen-iframe');
    await expect(frame.locator('.cover').first()).toBeAttached();
    const widths = await frame.locator('.cover').evaluateAll(
      imgs => imgs.map(/** @param {any} im */ im => im.complete && im.naturalWidth));
    expect(widths.every(w => w === 0)).toBe(true);
  });

  test('domain cases carry their data', async ({ page }) => {
    await page.goto(`${URL}#v20`);
    let frame = page.frameLocator('.mg-fullscreen-iframe');
    await expect(frame.locator('.book .author').first()).toHaveText('');
    await page.goto(`${URL}#v22`);
    frame = page.frameLocator('.mg-fullscreen-iframe');
    const titles = await frame.locator('.book .title').allTextContents();
    expect(titles.slice(0, 3)).toEqual([titles[0], titles[0], titles[0]]);
    await page.goto(`${URL}#v23`);
    frame = page.frameLocator('.mg-fullscreen-iframe');
    await expect(frame.locator('.book .meta').first()).toContainText('1 readers');
  });

  test('narrow case renders the screen at 320 px', async ({ page }) => {
    await page.goto(`${URL}#v19`);
    const frame = page.frameLocator('.mg-fullscreen-iframe');
    await expect(frame.locator('#app')).toHaveCSS('width', '320px');
  });

  test('interactions: Add puts a book first, Try again loads the list', async ({ page }) => {
    await page.goto(`${URL}#v4`);
    let frame = page.frameLocator('.mg-fullscreen-iframe');
    await frame.locator('.add input').first().fill('Kindred');
    await frame.locator('.add button').click();
    await expect(frame.locator('.book .title').first()).toHaveText('Kindred');
    await expect(frame.locator('.count')).toHaveText('7 books');

    await page.goto(`${URL}#v3`);
    frame = page.frameLocator('.mg-fullscreen-iframe');
    await frame.locator('.panel.error button').click();
    await expect(frame.locator('.book')).toHaveCount(6);
  });

  test('form controls are 16px or larger', async ({ page }) => {
    await page.goto(`${URL}#v4`);
    const frame = page.frameLocator('.mg-fullscreen-iframe');
    const sizes = await frame.locator('.add input, .add button').evaluateAll(
      els => els.map(e => parseFloat(getComputedStyle(e).fontSize)));
    expect(sizes.length).toBe(3);
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(16);
  });
});
