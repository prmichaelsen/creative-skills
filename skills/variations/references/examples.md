# variations — example run

**Idea:** "habit tracker daily check-in screen"
**Type:** Screen (full-page)
**Count:** 5 (default)
**Runtime path used:** React + Vite (singlefile); Node was available
**Output:** `examples/variations-habit-tracker/index.html`

---

## Brainstorm

Run first, on the framing "distinct design directions for a habit tracker
daily check-in screen": five categories of five ideas (what the person
does to check in, what the screen emphasises, the metaphor, who is
speaking, time and context) plus five A -> B -> C chains. The full text,
with the five picks marked, is in
`examples/variations-habit-tracker/brainstorm.md`. In a real run it is
saved as `mocks/variations-<slug>/brainstorm.md`.

## Variation axis table

Printed as text before the first file write:

| # | Axis label      | What differs                                                   |
|---|-----------------|----------------------------------------------------------------|
| 1 | Progress rings  | Glanceable progress: a ring per habit in a grid, tap to log    |
| 2 | Swipe cards     | Input: one habit at a time, answer with done or skip           |
| 3 | Momentum strip  | History first: a 14-day strip per habit, today at the end      |
| 4 | Day arc         | Metaphor: a sun arc and the day's habits placed by time of day |
| 5 | Check-in chat   | Voice: a conversation that asks, answered with one tap         |

Axes span: information hierarchy (1), input mode (2), temporal context
(3), metaphor (4), interaction paradigm (5). No two from the same
dimension.

---

## Output

```
examples/variations-habit-tracker/index.html        (built single file)
examples/variations-habit-tracker/brainstorm.md     (the brainstorm, picks marked)
examples/variations-habit-tracker/app/              (Vite project source, kept as a reference)
```

In a real run the output folder holds only `index.html`, `brainstorm.md`
and the gallery files; the Vite project is built in a temporary directory
and discarded. `app/` is kept here so the example can be rebuilt. Rebuild
with `cd app && npm install && npm run build`, then copy `app/dist/index.html`
over `index.html`; delete `node_modules` and `dist` afterwards.

Open `index.html` in a browser. No server required. The gallery files are
bundled into it, and an HTML comment records where they came from
(`creative-skills commit 309e1eb`).

---

## Verification

- `node resources/check-render.js --strict examples/variations-habit-tracker/index.html`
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
