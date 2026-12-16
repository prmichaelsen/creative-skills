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
  { name: 'Wizard', run: async f => {
    await f.locator('[data-service="cut"]').click();
    await f.locator('[data-next]').click();
    await f.locator('[data-stylist="ana"]').click();
    await f.locator('[data-next]').click();
    await f.locator('[data-slot="tue-9:00"]').click();
    await f.locator('[data-next]').click();
    await f.locator('[data-next]').click();
  } },
  { name: 'Chat', run: async f => {
    await f.locator('#text').fill('I want a haircut');
    await f.locator('#text').press('Enter');
    await expect(f.locator('.msg.bot').last()).toContainText('Who would you like');
    await f.locator('#text').fill('Ana please');
    await f.locator('#text').press('Enter');
    await expect(f.locator('.msg.bot').last()).toContainText('open with Ana');
    await f.locator('#text').fill('tue 9');
    await f.locator('#text').press('Enter');
    await expect(f.locator('.msg.bot').last()).toContainText('Book it?');
    await f.locator('[data-chip="yes"]').click();
  } },
  { name: 'Canvas', run: async f => {
    await f.locator('[data-tok="cut"]').dragTo(f.locator('[data-cell="ana|tue-9:00"]'));
    await f.locator('[data-confirm]').click();
  } },
  { name: 'List', run: async f => {
    await f.locator('[data-service="cut"]').click();
    await f.locator('[data-stylist="ana"]').click();
    await f.locator('[data-slot="tue-9:00"]').click();
    await f.locator('[data-book]').click();
  } },
  { name: 'Card stack', run: async f => {
    await expect(f.locator('.card.top')).toContainText('Ana');
    await expect(f.locator('.card.top')).toContainText('Tue 17');
    await f.locator('[data-book]').click();
    await f.locator('[data-confirm]').click();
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

  test('Canvas: tapping a token then a cell books too', async ({ page }) => {
    await page.goto(`${URL}#v3`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await f.locator('[data-tok="cut"]').click();
    await f.locator('[data-cell="ana|tue-9:00"]').click();
    await f.locator('[data-confirm]').click();
    await expect(f.locator('.confirmed')).toContainText(BOOKED);
  });

  test('Canvas: a closed slot refuses the drop', async ({ page }) => {
    await page.goto(`${URL}#v3`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await f.locator('[data-tok="cut"]').dragTo(f.locator('[data-cell="ben|tue-9:00"]'), { force: true });
    await expect(f.locator('.placed')).toHaveCount(0);
  });

  test('Chat: unknown text is answered, not ignored', async ({ page }) => {
    await page.goto(`${URL}#v2`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await f.locator('#text').fill('xyzzy');
    await f.locator('#text').press('Enter');
    await expect(f.locator('.msg.bot').last()).toContainText('did not catch');
    await expect(f.locator('[data-chip="cut"]')).toBeVisible();
  });

  test('Card stack: swiping left skips to the next time', async ({ page }) => {
    await page.goto(`${URL}#v5`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    await f.locator('[data-skip]').click();
    await expect(f.locator('.card.top')).toContainText('Ben');
  });

  test('Card stack: a swipe right opens the confirmation', async ({ page }) => {
    await page.goto(`${URL}#v5`);
    const f = page.frameLocator('.mg-fullscreen-iframe');
    const box = await page.locator('.mg-fullscreen-iframe').boundingBox();
    const card = await f.locator('.card.top').boundingBox();
    const x = box.x + card.x + card.width / 2, y = box.y + card.y + card.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 160, y, { steps: 6 });
    await page.mouse.up();
    await expect(f.locator('.sheet')).toContainText(BOOKED);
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
