# restyle - example run

**Source:** `examples/restyle-habit-checklist/source/index.html`, a daily
habit checklist (a header, a progress bar, six habit rows with a checkbox,
a name, and a streak). It is the Checklist version from the `variations`
habit-tracker example, saved as a standalone page.
**Invocation:** `/creative:restyle examples/restyle-habit-checklist/source/index.html`
**Count:** 5 (default)
**Runtime path used:** React + Vite (singlefile); Node was available
**Output:** `examples/restyle-habit-checklist/index.html`

---

## 1. Source

Light gray page, white rows, 22px bold system-sans heading, a 4px black
progress bar, rounded-square checkboxes. Two habits done, four not. The
source stylesheet is 17 rules.

## 2. Base

`app/src/base.html` is the source's markup and script with three changes:

- the `<style>` block is gone,
- the inline `style="width:0%"` on the progress fill is gone (the script
  sets the width on load),
- the checkmark's `stroke="#fff"` is now `stroke="currentColor"`, so each
  style sets the check color with `color`.

`check-base.js` confirms the base plus the source stylesheet (and
`.checkbox{color:#fff}` for the check) renders pixel-identical to the
source at 390x844 and 1280x800.

## 3. Style table

| # | Style label     | Type             | Color              | Surface        | Decoration | Shape   |
|---|-----------------|------------------|--------------------|----------------|------------|---------|
| 1 | Editorial paper | Serif, italics   | Cream, oxblood     | Flat, rules    | Low        | Square  |
| 2 | Terminal        | Monospace        | Black, green       | Flat, outlines | Medium     | Square  |
| 3 | Soft pastel     | Rounded sans     | Lilac, pink        | Soft shadows   | Medium     | Pill    |
| 4 | Brutalist       | Heavy grotesque  | Yellow, black      | Hard shadows   | High       | Square  |
| 5 | Dusk glass      | Light sans       | Gradient, white    | Blur, glass    | Medium     | Rounded |

Dimensions that differ, pair by pair, are listed by `check-restyle.js`;
every pair differs on at least three of type, color, shape, surface.

## 4. Output

```
examples/restyle-habit-checklist/index.html        (built single file)
examples/restyle-habit-checklist/source/           (the input mock)
examples/restyle-habit-checklist/app/              (Vite project)
  src/base.html                                    shared markup + script
  src/styles/01-editorial-paper.css ... 05-dusk-glass.css
  src/main.jsx                                     <style> + base, per style
examples/restyle-habit-checklist/screenshots/      phone and desktop, each style
examples/restyle-habit-checklist/tests/            render and identity tests
```

Rebuild: `cd app && npm install && npm run build`, then copy
`app/dist/index.html` over `index.html`.

## 5. Checks run

```
node resources/check-render.js examples/restyle-habit-checklist/index.html
node skills/restyle/scripts/check-restyle.js \
  examples/restyle-habit-checklist/index.html \
  examples/restyle-habit-checklist/source/index.html
cd examples/restyle-habit-checklist && npm install && npx playwright test
```

All pass: five styles render at both sizes, the markup outside `<style>` is
identical across them, the element sequence and text match the source, and a
tap on a habit row toggles it in every style. Every screenshot in
`screenshots/` was opened and looked at.

## What the skill printed

Style table (above) and:

```
mocks/restyle-habit-checklist/index.html
Open in a browser. No server required. Runtime: React + Vite (singlefile).
```
