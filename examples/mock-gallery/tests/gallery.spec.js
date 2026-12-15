// @ts-check
const { test, expect } = require('@playwright/test');

const BASE = '/examples/mock-gallery/index.html';

test.beforeEach(async ({ page }) => {
  await page.goto(BASE);
  // Wait for the custom element to render its gallery
  await page.waitForSelector('.mg-gallery');
});

// ── Gallery view ──────────────────────────────────────────────────────────────

test('gallery: floating pick buttons are visible on each frame', async ({ page }) => {
  const btns = page.locator('.mg-pick-btn');
  // 3 variations × 2 frames = 6 buttons
  await expect(btns).toHaveCount(6);
  for (const btn of await btns.all()) {
    await expect(btn).toBeVisible();
  }
});

test('gallery: clicking a frame enters full-screen view', async ({ page }) => {
  // Click on the desktop frame of variation 1 (not the pick button)
  const desktopWrap = page.locator('.mg-frame-desktop').first();
  await desktopWrap.click({ position: { x: 50, y: 50 } });

  await page.waitForSelector('.mg-fullscreen');
  await expect(page.locator('.mg-fullscreen')).toBeVisible();
  expect(page.url()).toContain('#v1');
});

// ── Fullscreen view ───────────────────────────────────────────────────────────

test('fullscreen: tab is visible in tucked state on open', async ({ page }) => {
  await page.goto(BASE + '#v1');
  await page.waitForSelector('.mg-tab');

  const tab = page.locator('.mg-tab');
  await expect(tab).toBeVisible();
  await expect(tab).toHaveClass(/tucked/);
});

test('fullscreen: tab slides open on click', async ({ page }) => {
  await page.goto(BASE + '#v1');
  await page.waitForSelector('.mg-tab');

  const tab = page.locator('.mg-tab');
  await tab.click();

  // Tab becomes open
  await expect(tab).toHaveClass(/open/);
  // Panel becomes visible
  await expect(page.locator('.mg-tab-panel')).toHaveClass(/open/);
});

test('fullscreen: "Gallery" nav button returns to gallery', async ({ page }) => {
  await page.goto(BASE + '#v1');
  await page.waitForSelector('.mg-tab');

  // Open the tab panel
  await page.locator('.mg-tab').click();
  await page.waitForSelector('.mg-tab-panel.open');

  // Click the first nav button (Gallery)
  await page.locator('.mg-nav-btn').first().click();

  await page.waitForSelector('.mg-gallery');
  await expect(page.locator('.mg-gallery')).toBeVisible();
  expect(page.url()).not.toContain('#v');
});

test('fullscreen: Next nav button advances to next variation', async ({ page }) => {
  await page.goto(BASE + '#v1');
  await page.waitForSelector('.mg-tab');

  // Open tab panel
  await page.locator('.mg-tab').click();
  await page.waitForSelector('.mg-tab-panel.open');

  // For variation 1 (no prev), nav buttons are: [0] Gallery, [1] Next (v2)
  const navBtns = page.locator('.mg-tab-panel .mg-nav-btn');
  const nextBtn = navBtns.nth(1);
  await nextBtn.click();

  await page.waitForSelector('.mg-fullscreen');
  expect(page.url()).toContain('#v2');
});

test('fullscreen: tab slides back closed on second click', async ({ page }) => {
  await page.goto(BASE + '#v1');
  await page.waitForSelector('.mg-tab');

  const tab = page.locator('.mg-tab');

  // Open
  await tab.click();
  await expect(tab).toHaveClass(/open/);

  // Close
  await tab.click();
  await expect(tab).toHaveClass(/tucked/);
  await expect(page.locator('.mg-tab-panel')).not.toHaveClass(/open/);
});
