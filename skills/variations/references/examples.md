# variations — example run

**Idea:** "habit tracker daily check-in screen"
**Type:** Screen (full-page)
**Count:** 5 (default)
**Runtime path used:** Vanilla HTML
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
examples/variations-habit-tracker/index.html
```

Open in a browser. No server required.

```
examples/variations-habit-tracker/mock-gallery.js    (copied from resources/)
examples/variations-habit-tracker/mock-gallery.css   (copied from resources/)
```

---

## Screenshots

Taken at two breakpoints using `playwright`:

- **Desktop** (1280x800): `screenshots/desktop.png`
- **Mobile** (390x844): `screenshots/mobile.png`

---

## Notes

- Node and npm were available on the build machine. Vanilla was chosen
  for the example because it needs no build step and is simpler to
  inspect. For production use the Vite path, which produces a true
  zero-dependency single file.
- Gallery files were copied from `resources/` (repo checked out locally).
  When the repo is not locally available, pin to commit `50a2c19` using
  the raw GitHub URL documented in `SKILL.md §4c`.
- The axis labels appear in the gallery row headers and in the navigation
  panel. They do not appear anywhere inside the mocks themselves.
