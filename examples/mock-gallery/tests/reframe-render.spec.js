// @ts-check
// The reframe example: five interaction models of one feature (book an
// appointment). Each model must render, and each must let the user finish
// the same task with the same result: "Haircut with Ana, Tue 17 at 9:00".
// Runs in the "desktop" (1280x800) and "mobile" (390x844) projects from
// playwright.config.js.
const { test, expect } = require('@playwright/test');

const URL = '/examples/reframe-book-appointment/index.html';
const BOOKED = 'Haircut with Ana, Tue 17 at 9:00';

/** Each driver finishes the task inside the model's full-screen frame. */
const MODELS = [
  { name: 'Sentence', run: async f => {
    await f.locator('[data-blank="service"]').click();
    await f.locator('[data-service="cut"]').click();
    await f.locator('[data-stylist="ana"]').click();
    await f.locator('[data-slot="tue-9:00"]').click();
    await f.locator('[data-book]').click();
  } },
  { name: 'Command line', run: async f => {
    await f.locator('#cmd').fill('haircut ana tue 9');
    await expect(f.locator('.bar .grow')).toContainText(BOOKED);
    await f.locator('#cmd').press('Enter');
  } },
  { name: 'Seat map', run: async f => {
    await f.locator('[data-service="cut"]').click();
    await f.locator('[data-cell="ana|tue-9:00"]').click();
    await f.locator('[data-book]').click();
  } },
  { name: 'Open-slots board', run: async f => {
    await f.locator('[data-service="cut"]').click();
    await f.locator('[data-row="ana|tue-9:00"]').click();
    await f.locator('[data-book]').click();
  } },
  { name: 'Proposals', run: async f => {
    await f.locator('[data-service="cut"]').click();
    await expect(f.locator('.prop').first()).toContainText('Ana');
    await f.locator('[data-book="ana"]').click();
  } }
];

test.describe('reframe-book-appointment', () => {
  /** @type {string[]} */
  let errors;
  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', e => errors.push(String(e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  });

  test('gallery has one row per model, labelled', async ({ page }) => {
    await page.goto(URL);
    await page.waitForSelector('.mg-gallery');
    await expect(page.locator('.mg-row')).toHaveCount(MODELS.length);
    for (const [i, m] of MODELS.entries()) {
      await expect(page.locator('.mg-row').nth(i)).toContainText(m.name);
    }
  });

  MODELS.forEach((m, i) => {
    test(`${m.name}: gallery frames show the feature`, async ({ page }) => {
      await page.goto(URL);
      await page.waitForSelector('.mg-gallery');
      const wraps = page.locator(`.mg-frame-wrap[data-vi="${i}"]`);
      await expect(wraps).toHaveCount(2);
      for (let k = 0; k < 2; k++) {
        const frame = wraps.nth(k).frameLocator('iframe');
        await expect(frame.locator('body *').first()).toBeAttached();
        expect(await frame.locator('body *:not(script)').count()).toBeGreaterThan(8);
      }
      expect(errors).toEqual([]);
    });

    test(`${m.name}: the main task can be finished`, async ({ page }) => {
      await page.goto(`${URL}#v${i + 1}`);
      const frame = page.frameLocator('.mg-fullscreen-iframe');
      await m.run(frame);
      await expect(frame.locator('.confirmed')).toContainText(BOOKED);
      expect(errors).toEqual([]);
    });
  });

  test('Sentence: a closed time is refused for the chosen stylist', async ({ page }) => {
    await page.goto(`${URL}#v1`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await f.locator('[data-blank="stylist"]').click();
    await f.locator('[data-stylist="ben"]').click();
    await expect(f.locator('[data-slot="tue-9:00"]')).toBeDisabled();
    await expect(f.locator('[data-slot="tue-10:30"]')).toBeEnabled();
  });

  test('Command line: Enter takes the top result until the draft is complete', async ({ page }) => {
    await page.goto(`${URL}#v2`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await f.locator('#cmd').fill('color');
    await f.locator('#cmd').press('Enter');
    await expect(f.locator('.dchip.set').first()).toContainText('Color');
    await f.locator('#cmd').fill('xyzzy');
    await expect(f.locator('.dchip.set')).toHaveCount(0);
  });

  test('Command line: a slot the stylist has closed is not accepted', async ({ page }) => {
    await page.goto(`${URL}#v2`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await f.locator('#cmd').fill('haircut ben tue 9');
    await expect(f.locator('[data-book]')).toBeDisabled();
  });

  test('Seat map: a taken cell cannot be chosen', async ({ page }) => {
    await page.goto(`${URL}#v3`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await expect(f.locator('[data-cell="ben|tue-9:00"]')).toBeDisabled();
    await expect(f.locator('[data-cell="ben|tue-10:30"]')).toBeEnabled();
    await expect(f.locator('[data-cell].free')).toHaveCount(12);
  });

  test('Open-slots board: filters narrow the openings', async ({ page }) => {
    await page.goto(`${URL}#v4`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await expect(f.locator('[data-row]')).toHaveCount(12);
    await f.locator('[data-fs="cy"]').click();
    await expect(f.locator('[data-row]')).toHaveCount(4);
    await f.locator('[data-fd="thu"]').click();
    await expect(f.locator('[data-row]')).toHaveCount(2);
  });

  test('Proposals: more times changes the proposed slot for that stylist', async ({ page }) => {
    await page.goto(`${URL}#v5`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await f.locator('[data-service="color"]').click();
    await f.locator('[data-more="ben"]').click();
    await f.locator('[data-slot="ben|wed-9:00"]').click();
    await f.locator('[data-book="ben"]').click();
    await expect(f.locator('.confirmed')).toContainText('Color with Ben, Wed 18 at 9:00');
  });

  test('every form control is at least 16px', async ({ page }) => {
    for (let i = 1; i <= MODELS.length; i++) {
      await page.goto(`${URL}#v${i}`);
      await page.waitForSelector('.mg-fullscreen-iframe');
      const small = await page.frameLocator('.mg-fullscreen-iframe').locator('button, input').evaluateAll(
        els => els.filter(e => parseFloat(getComputedStyle(e).fontSize) < 16).length);
      expect(small, `model ${i}`).toBe(0);
    }
  });
});
