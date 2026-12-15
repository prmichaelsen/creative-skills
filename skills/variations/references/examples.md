# variations — example run

**Idea:** "habit tracker daily check-in screen"
**Type:** Screen (full-page)
**Count:** 5 (default)
**Runtime path used:** React + Vite (singlefile); Node was available
**Output:** `examples/variations-habit-tracker/index.html`

---

## Variation axis table

| # | Axis label      | What differs                                               |
|---|-----------------|------------------------------------------------------------|
| 1 | Progress rings  | 2-col card grid, circular progress per habit, tap to log   |
| 2 | Checklist       | Vertical list, checkboxes, strikethrough on completion     |
| 3 | Swipe cards     | One habit per card, swipe/tap to log or skip               |
| 4 | Compact rows    | Dense table with 7-day pip strips per habit                |
| 5 | Momentum strip  | Per-habit 14-day history strip, today's cell highlighted   |

Axes span: layout grid (1), interaction pattern (2), navigation model (3),
information density (4), temporal context (5). No two from the same
dimension.

---

## Output

```
examples/variations-habit-tracker/index.html        (built single file)
examples/variations-habit-tracker/app/              (Vite project: src/variations/*.html)
```

Open `index.html` in a browser. No server required. The gallery files are
bundled into it. Rebuild with `cd app && npm install && npm run build`, then
copy `app/dist/index.html` over `index.html`.

A no-build example of the same format is
`examples/variations-vanilla-minimal/index.html`.

---

## Verification

- `node resources/check-render.js examples/variations-habit-tracker/index.html`
  passes at 390x844 and 1280x800 for all five variations.
- Screenshots (viewed one by one before committing), in `screenshots/`:
  `gallery-phone.png`, `gallery-desktop.png`, and `phone-v1.png` to
  `phone-v5.png` and `desktop-v1.png` to `desktop-v5.png` (full-screen
  view of each variation).

---

## Notes

- Node and npm were available, so the React + Vite path ran. Each
  variation is an HTML fragment file imported with `?raw` and injected into
  a `<template data-label>` with `dangerouslySetInnerHTML`; each has its own
  `<script>` for the tap interactions.
- When the repo is not locally available, fetch the gallery files from the
  pinned commit documented in `SKILL.md §4c`.
- The axis labels appear in the gallery row headers and in the navigation
  panel. They do not appear anywhere inside the mocks themselves.
