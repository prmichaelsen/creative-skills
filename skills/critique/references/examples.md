# critique: example run

**Subject:** `examples/variations-habit-tracker/index.html`, the five-variation
habit tracker gallery produced by the `variations` skill
**Input type:** a `<mock-gallery>` page (each variation reviewed on its own)
**Heuristics:** Nielsen's 10 plus accessibility and size checks A1 to A7
**Output:** [examples/critique-habit-tracker/review.md](../../../examples/critique-habit-tracker/review.md)
and [measurements.json](../../../examples/critique-habit-tracker/measurements.json)

---

## What the run did

1. Found the artifact from the argument (a file path to a gallery page).
2. Read the source of all five variations.
3. Looked at the phone and desktop screenshot of each.
4. Ran `scripts/measure.js` at 390x844. Each variation was loaded alone, so
   gallery chrome was never measured.
5. Exercised states with Playwright rather than judging the first screen:
   five Done taps in Swipe cards, the done card, a habit toggled on and
   off, the width of the scrolling strip.
6. Computed non-text contrast by hand from the source colors.
7. Wrote 34 findings, a coverage table per variation, and a Comparison.

Result: 1 severity 4, 17 severity 3, 10 severity 2, 6 severity 1.

---

## One finding, in full

```
### C13. Severity 4. N3 User control and freedom.
Element: `#done` (the "All done!" overlay, `.done-screen.show`).
Evidence: observed. Tapping Done on cards 1 to 5 shows the overlay while
the screen is on card 6 ("6 / 6"); `toggle()` advances first and then tests
the position, so it fires on reaching the last card, not on finishing. The
overlay has `pointer-events: all` and no dismiss control. Pressing Prev
changes the position counter to "5 / 6" and the overlay stays.
Finding: The person is shut out of the last habit and cannot revisit any
other. Five Skips in a row also show "All done!" with one habit done.
Fix: Show it only when every habit has an answer, after the answer on the
last card; give it a "Review" button that hides it; keep it out of the
way of Prev.
```

This one only exists after interaction. The static screenshot of the same
card looks fine, which is why the skill requires states to be triggered.

## A measured finding

```
### C18. Severity 3. A1 Text contrast.
Element: `.card-label` ("SKIP", "DONE"), `#pos` ("1 / 6"), `.card-streak`
("14d streak"), `.done-sub`.
Evidence: measured. 2.61:1, 2.61:1, 3.39:1, 3.39:1; all need 4.5.
Fix: All four to #8c8c8c (5.78:1 on #0d0d0d). Labels under the buttons
carry the only words that say what the buttons do.
```

The fix names a value and its computed ratio, so it can be applied and
re-checked.

## A coverage table (one variation)

```
| Heuristic | Findings          |
|-----------|-------------------|
| N1        | C14               |
| N2        | C19               |
| N3        | C13               |
| N6        | No findings.      |
| N7        | No findings.      |
| N9        | No findings. Not applicable: no error states. |
| A4        | No findings. Buttons are real `<button>` elements with names. |
| A6        | No findings. Not applicable: no form controls. |
```

(Rows abridged here; the review lists all seventeen.)

## The comparison

```
- Shared by all five: secondary text fails 4.5:1 and four of five have
  clickable divs the keyboard cannot reach. These sit in the shared
  styling and handler pattern, not in any layout.
- Fewest serious defects: Checklist and Compact rows.
- Needs behavior fixes, not styling: Swipe cards and Momentum strip.
```

It ranks by defect profile and names what is shared, so the reader learns
which problems follow them into whichever variation they pick.
