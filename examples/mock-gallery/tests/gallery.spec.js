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
  // On phones the open tab hides behind the sheet; sheet tests cover closing.
  test.skip(page.viewportSize().width <= 640, 'desktop side panel only');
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

// ── Panel: bottom sheet on phones, side panel on desktop ─────────────────────

const isPhone = page => page.viewportSize().width <= 640;

async function openPanel(page, hash = '#v1') {
  await page.goto(BASE + hash);
  await page.waitForSelector('.mg-tab');
  await page.locator('.mg-tab').click();
  await page.waitForSelector('.mg-tab-panel.open');
}

const iframeBox = page => page.locator('.mg-fullscreen-iframe').boundingBox();

test('panel: tab is tucked at the right edge on both layouts', async ({ page }) => {
  await page.goto(BASE + '#v1');
  await page.waitForSelector('.mg-tab');
  const box = await page.locator('.mg-tab').boundingBox();
  const vw = page.viewportSize().width;
  // Tucked about 60% past the right edge: its left edge is inside the screen
  // and most of it is outside.
  expect(box.x).toBeLessThan(vw);
  expect(box.x + box.width).toBeGreaterThan(vw);
  await expect(page.locator('.mg-tab')).toHaveClass(/tucked/);
});

test('sheet (phone): opens as a bottom sheet above the bottom edge', async ({ page }) => {
  test.skip(!isPhone(page), 'phone only');
  await openPanel(page);
  await page.waitForTimeout(400); // transition
  const { width, height } = page.viewportSize();
  const box = await page.locator('.mg-tab-panel').boundingBox();
  expect(box.x).toBeLessThanOrEqual(1);
  expect(Math.round(box.width)).toBe(width);
  expect(Math.round(box.y + box.height)).toBe(height);
  expect(box.height).toBeLessThanOrEqual(height * 0.7 + 1);
  await expect(page.locator('.mg-toggle')).toBeHidden();
  await expect(page.locator('.mg-sheet-handle')).toBeVisible();
});

test('sheet (phone): nav buttons and variation items are 44px tall and 16px', async ({ page }) => {
  test.skip(!isPhone(page), 'phone only');
  await openPanel(page);
  await page.waitForTimeout(400);
  const els = page.locator('.mg-nav-btn, .mg-var-item');
  const n = await els.count();
  expect(n).toBeGreaterThan(3);
  for (let i = 0; i < n; i++) {
    const m = await els.nth(i).evaluate(el => {
      const r = el.getBoundingClientRect();
      return { w: r.width, h: r.height, fs: parseFloat(getComputedStyle(el).fontSize) };
    });
    expect(m.h).toBeGreaterThanOrEqual(44);
    expect(m.w).toBeGreaterThanOrEqual(44);
    expect(m.fs).toBeGreaterThanOrEqual(16);
  }
});

test('sheet (phone): tapping outside the sheet closes it', async ({ page }) => {
  test.skip(!isPhone(page), 'phone only');
  await openPanel(page);
  await page.waitForTimeout(400);
  await page.mouse.click(195, 60);
  await expect(page.locator('.mg-tab-panel')).not.toHaveClass(/open/);
  await expect(page.locator('.mg-tab')).toHaveClass(/tucked/);
});

test('sheet (phone): swiping the handle down closes it', async ({ page }) => {
  test.skip(!isPhone(page), 'phone only');
  await openPanel(page);
  await page.waitForTimeout(400);
  const h = await page.locator('.mg-sheet-handle').boundingBox();
  const x = h.x + h.width / 2;
  const y = h.y + h.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 60, { steps: 4 });
  await page.mouse.move(x, y + 160, { steps: 4 });
  await page.mouse.up();
  await expect(page.locator('.mg-tab-panel')).not.toHaveClass(/open/);
});

test('sheet (phone): a short drag springs back and stays open', async ({ page }) => {
  test.skip(!isPhone(page), 'phone only');
  await openPanel(page);
  await page.waitForTimeout(400);
  const h = await page.locator('.mg-sheet-handle').boundingBox();
  const x = h.x + h.width / 2;
  const y = h.y + h.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 30, { steps: 3 });
  await page.waitForTimeout(400); // slow: not a flick
  await page.mouse.up();
  await expect(page.locator('.mg-tab-panel')).toHaveClass(/open/);
});

test('sheet (phone): picking a variation closes the sheet', async ({ page }) => {
  test.skip(!isPhone(page), 'phone only');
  await openPanel(page);
  await page.waitForTimeout(400);
  await page.locator('.mg-var-item').nth(1).click();
  await page.waitForSelector('.mg-fullscreen');
  expect(page.url()).toContain('#v2');
  await expect(page.locator('.mg-tab-panel')).not.toHaveClass(/open/);
});

test('panel (desktop): side panel is 220px wide, full height, at the right', async ({ page }) => {
  test.skip(isPhone(page), 'desktop only');
  await openPanel(page);
  await page.waitForTimeout(400);
  const { width, height } = page.viewportSize();
  const box = await page.locator('.mg-tab-panel').boundingBox();
  expect(Math.round(box.width)).toBe(220);
  expect(Math.round(box.x + box.width)).toBe(width);
  expect(Math.round(box.height)).toBe(height);
});

test('toggle (desktop): shown, on by default, 44px tall, 16px text', async ({ page }) => {
  test.skip(isPhone(page), 'desktop only');
  await openPanel(page);
  const t = page.locator('.mg-toggle');
  await expect(t).toBeVisible();
  await expect(t).toHaveText('Auto-collapse on swap');
  await expect(t).toHaveAttribute('role', 'switch');
  await expect(t).toHaveAttribute('aria-checked', 'true');
  const m = await t.evaluate(el => {
    const r = el.getBoundingClientRect();
    return { w: r.width, h: r.height, fs: parseFloat(getComputedStyle(el).fontSize) };
  });
  expect(m.h).toBeGreaterThanOrEqual(44);
  expect(m.w).toBeGreaterThanOrEqual(44);
  expect(m.fs).toBeGreaterThanOrEqual(16);
});

test('toggle (desktop): on, picking a variation collapses the panel', async ({ page }) => {
  test.skip(isPhone(page), 'desktop only');
  await openPanel(page);
  await page.locator('.mg-var-item').nth(1).click();
  await page.waitForSelector('.mg-fullscreen');
  expect(page.url()).toContain('#v2');
  await expect(page.locator('.mg-tab-panel')).not.toHaveClass(/open/);
  const box = await iframeBox(page);
  expect(Math.round(box.width)).toBe(page.viewportSize().width);
});

test('toggle (desktop): off, the panel stays open and the mock narrows beside it', async ({ page }) => {
  test.skip(isPhone(page), 'desktop only');
  await openPanel(page);
  const vw = page.viewportSize().width;
  // Panel overlays a full-width mock while auto-collapse is on.
  expect(Math.round((await iframeBox(page)).width)).toBe(vw);

  await page.locator('.mg-toggle').click();
  await expect(page.locator('.mg-toggle')).toHaveAttribute('aria-checked', 'false');
  await page.waitForTimeout(400);
  const before = await iframeBox(page);
  const panel = await page.locator('.mg-tab-panel').boundingBox();
  expect(Math.round(before.width)).toBe(vw - 220);
  expect(before.x + before.width).toBeLessThanOrEqual(panel.x + 1); // not covered

  // Picking keeps the panel open and the mock beside it.
  await page.locator('.mg-var-item').nth(1).click();
  await page.waitForSelector('.mg-fullscreen');
  expect(page.url()).toContain('#v2');
  await expect(page.locator('.mg-tab-panel')).toHaveClass(/open/);
  await expect(page.locator('.mg-tab')).toHaveClass(/open/);
  expect(Math.round((await iframeBox(page)).width)).toBe(vw - 220);
  await expect(page.locator('.mg-var-item.active')).toContainText('v2');

  // The tab still closes it, and the mock returns to full width.
  await page.locator('.mg-tab').click();
  await expect(page.locator('.mg-tab-panel')).not.toHaveClass(/open/);
  expect(Math.round((await iframeBox(page)).width)).toBe(vw);
});

test('toggle (desktop): the choice is remembered across reloads', async ({ page }) => {
  test.skip(isPhone(page), 'desktop only');
  await openPanel(page);
  await page.locator('.mg-toggle').click();
  expect(await page.evaluate(() => localStorage.getItem('mg-auto-collapse'))).toBe('0');
  await page.reload();
  await page.waitForSelector('.mg-tab');
  await page.locator('.mg-tab').click();
  await expect(page.locator('.mg-toggle')).toHaveAttribute('aria-checked', 'false');
  await page.locator('.mg-toggle').click();
  expect(await page.evaluate(() => localStorage.getItem('mg-auto-collapse'))).toBe('1');
});

test('toggle (desktop): switching it back on while open un-narrows the mock', async ({ page }) => {
  test.skip(isPhone(page), 'desktop only');
  await openPanel(page);
  await page.locator('.mg-toggle').click();
  await page.locator('.mg-toggle').click();
  await page.waitForTimeout(100);
  expect(Math.round((await iframeBox(page)).width)).toBe(page.viewportSize().width);
});

test('toggle: a stored "off" does not pin the panel on a phone', async ({ page }) => {
  test.skip(!isPhone(page), 'phone only');
  await page.goto(BASE);
  await page.evaluate(() => localStorage.setItem('mg-auto-collapse', '0'));
  await openPanel(page);
  await page.waitForTimeout(400);
  await page.locator('.mg-var-item').nth(1).click();
  await page.waitForSelector('.mg-fullscreen');
  await expect(page.locator('.mg-tab-panel')).not.toHaveClass(/open/);
  expect(Math.round((await iframeBox(page)).width)).toBe(page.viewportSize().width);
});
