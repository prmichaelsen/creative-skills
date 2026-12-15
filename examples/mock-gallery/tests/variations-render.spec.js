// @ts-check
// Every variation in every example must render its OWN content, not just the
// gallery chrome. Runs in the "desktop" (1280x800) and "mobile" (390x844)
// projects from playwright.config.js.
//
// For each variation it checks, in the gallery frames and in full screen:
//   - the framed document has elements and text from inside the variation
//     (a selector expected for that variation, with a minimum count),
//   - inline scripts ran (the expected selector is one a script builds, where
//     the variation has a script),
//   - no page errors or console errors were raised.
const { test, expect } = require('@playwright/test');

// selector: something only this variation's own markup (or script) produces.
const EXAMPLES = [
  {
    name: 'mock-gallery',
    url: '/examples/mock-gallery/index.html',
    variations: [
      { selector: 'li', min: 3 },
      { selector: '.cards .name', min: 3 },
      { selector: '.tl .ev', min: 3 }
    ]
  },
  {
    name: 'variations-habit-tracker (React + Vite singlefile)',
    url: '/examples/variations-habit-tracker/index.html',
    // Every habit-tracker variation builds its six habits from a script.
    variations: [
      { selector: '.ring-wrap', min: 6, text: 'Meditate' },
      { selector: '.checkbox', min: 6, text: 'Journal' },
      { selector: '.card-label', min: 1, text: 'Meditate' },
      { selector: '.row', min: 6, text: 'Walk 8k steps' },
      { selector: '.day-dot', min: 6, text: 'No sugar' }
    ]
  },
  {
    name: 'variations-vanilla-minimal (no build)',
    url: '/examples/variations-vanilla-minimal/index.html',
    variations: [
      { selector: '#add', min: 1, text: 'Add glass' },
      { selector: '.glass', min: 8, text: 'of 8 glasses' }
    ]
  }
];

for (const ex of EXAMPLES) {
  test.describe(ex.name, () => {
    /** @type {string[]} */
    let errors;

    test.beforeEach(async ({ page }) => {
      errors = [];
      page.on('pageerror', e => errors.push(String(e.message || e)));
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      await page.goto(ex.url);
      await page.waitForSelector('.mg-gallery');
    });

    test('gallery has one row per expected variation', async ({ page }) => {
      await expect(page.locator('.mg-row')).toHaveCount(ex.variations.length);
    });

    ex.variations.forEach((v, i) => {
      test(`gallery frames render v${i + 1} content`, async ({ page }) => {
        const wraps = page.locator(`.mg-frame-wrap[data-vi="${i}"]`);
        await expect(wraps).toHaveCount(2);
        for (let k = 0; k < 2; k++) {
          const frame = wraps.nth(k).frameLocator('iframe');
          await expect(frame.locator(v.selector).first()).toBeAttached();
          expect(await frame.locator(v.selector).count()).toBeGreaterThanOrEqual(v.min);
          if (v.text) await expect(frame.locator('body')).toContainText(v.text);
        }
        expect(errors).toEqual([]);
      });

      test(`full screen renders v${i + 1} content`, async ({ page }) => {
        await page.goto(`${ex.url}#v${i + 1}`);
        const frame = page.frameLocator('.mg-fullscreen-iframe');
        await expect(frame.locator(v.selector).first()).toBeAttached();
        expect(await frame.locator(v.selector).count()).toBeGreaterThanOrEqual(v.min);
        if (v.text) await expect(frame.locator('body')).toContainText(v.text);
        expect(errors).toEqual([]);
      });
    });
  });
}

// The retired wrapper must not come back: a first inner </script> cuts it.
test('no example uses the <script type="text/x-variation"> wrapper', async ({ request }) => {
  for (const ex of EXAMPLES) {
    const res = await request.get(ex.url);
    expect(await res.text(), ex.name).not.toMatch(/type=["']text\/x-variation["']/);
  }
});
