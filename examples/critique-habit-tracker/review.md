# Critique: habit tracker daily check-in (5 variations)

**Source:** `examples/variations-habit-tracker/index.html` (a
`<mock-gallery>` with five variations)
**Heuristics:** Nielsen's 10 (N1 to N10) and accessibility and size checks
A1 to A7. Definitions and sources: `skills/critique/references/heuristics.md`.
**Severity:** 1 cosmetic, 2 minor, 3 major, 4 blocks the task or corrupts state.
**Totals:** 34 findings. Severity 4: 1. Severity 3: 17. Severity 2: 10.
Severity 1: 6.

## Method

- Read the source of all five variations.
- Looked at the phone (390x844) and desktop (1280x800) screenshot of each
  variation in `examples/variations-habit-tracker/screenshots/`, ten images.
- Ran `skills/critique/scripts/measure.js` at 390x844, each variation loaded
  alone (`measurements.json`).
- Drove the interactions with Playwright: Done on cards 1 to 5 in
  Swipe cards, the Journal card, the Exercise card toggled on and off in
  Progress rings, and the Momentum strip's scroll width.
- A2 (non-text contrast) computed by hand from the source colors.
- Not done: screen reader pass, real-device touch, landscape phone.

Evidence tags: `measured`, `observed`, `read from source`.

---

## 1. Progress rings

### C1. Severity 3. N2 Match between system and the real world.
Element: `.ring-pct` (the "50%" inside the Exercise ring); every
`.ring-pct` shows 0%, 50% or 100%.
Evidence: observed. Exercise opens at 50%; tapping the card sets it to 100%
and tapping again sets 0%. 50% cannot be reached again.
Finding: A percentage on a yes/no habit means nothing to the person, and the
one partial value shown is a state the screen cannot produce. It reads as
"I did half of my exercise" with no way to set that.
Fix: Drop the percentage. Show the ring only if the habit has a target
amount (for example "2 of 4 km") and then show that amount; otherwise show
a plain check state.

### C2. Severity 3. A4 Keyboard and accessible names.
Element: the six `button.check-btn` controls (`aria-label="Mark done"`).
Evidence: measured. Six controls share the name "Mark done"; the card
itself (`.card`, a div with `onclick`) cannot take focus.
Finding: A screen reader user hears "Mark done" six times with no habit
named. The button exposes no pressed state, so done and not done sound the
same.
Fix: `aria-label="Mark Meditate done"` per habit and `aria-pressed` set to
the done state (or make each `.card` a `<button>` with that label).

### C3. Severity 3. A1 Text contrast.
Element: `.card-streak` ("14d streak" and five more), `.footer-label`
("Completed"), `.date` ("Monday, Dec 15").
Evidence: measured. Ratios 2.63 and 3.03 for `.card-streak` on the card
colors, 2.53 for `.footer-label`, 3.29 for `.date`; all need 4.5.
Finding: Secondary text is too faint to read in daylight. The streak is the
motivating number of a habit app and it is the dimmest text on the card.
Fix: Set `.card-streak`, `.footer-label` and `.date` to #9a9a9a (6.19:1 on
#1a1a1a, 6.71:1 on #111).

### C4. Severity 2. A3 Target size.
Element: `button.check-btn` x6 (32x32 px).
Evidence: measured.
Finding: Below the 44px floor. The whole card is tappable (about 173x193
px), so the visible check is not the only way to act, which keeps this at 2.
Fix: Enlarge `.check-btn` to 44x44, or remove the button and let the card
carry the state, since the button does nothing the card does not.

### C5. Severity 2. A7 Minimum text size.
Element: `.card-streak` (11px).
Evidence: measured.
Fix: 13px.

### C6. Severity 2. N8 Aesthetic and minimalist design.
Element: `.ring-wrap`, `.check-btn` and the green `.card.done` fill.
Evidence: observed.
Finding: Done is encoded three ways at once (ring, check button, tinted
card) while the streak, which is the information the person came for, is
the dimmest. Emphasis is on the redundancy rather than the number.
Fix: Keep the tinted card and the check; remove the ring and raise the
streak to the card's second-largest text.

### C7. Severity 1. N4 Consistency and standards.
Element: `.grid` at 1280x800.
Evidence: observed. Two columns stretch to about 618px each with a 72px
ring centered in each, leaving the cards mostly empty.
Fix: `max-width: 560px; margin: 0 auto` on `.grid`, or three columns above
900px.

| Heuristic | Findings          |
|-----------|-------------------|
| N1        | No findings.      |
| N2        | C1                |
| N3        | No findings.      |
| N4        | C7                |
| N5        | No findings.      |
| N6        | No findings.      |
| N7        | No findings.      |
| N8        | C6                |
| N9        | No findings. Not applicable: no error states. |
| N10       | No findings.      |
| A1        | C3                |
| A2        | No findings. Ring track 1.38:1 is decorative; the percentage text carries the state. |
| A3        | C4                |
| A4        | C2                |
| A5        | No findings. Done also changes the check icon and the label color. |
| A6        | No findings. Not applicable: no form controls. |
| A7        | C5                |

---

## 2. Checklist

### C8. Severity 3. A1 Text contrast.
Element: `.streak` ("14d streak" and five more), `.item.done .label`
("Meditate", "Journal"), `#sub` ("2 of 6 done").
Evidence: measured. `.streak` 1.92:1 (1.61:1 on done rows), done `.label`
1.92:1, `#sub` 2.85:1; all need 4.5.
Finding: The streak is nearly invisible, and completed habit names are
unreadable, so a person cannot confirm what they ticked.
Fix: `.streak`, done `.label` and `#sub` to #767676 (4.54:1 on white). The
strikethrough already marks done; the extra fade is not needed.

### C9. Severity 3. A4 Keyboard and accessible names.
Element: the six `.item` rows (div with `onclick`, no `tabindex`, no role).
Evidence: measured. Six click handlers on elements the keyboard cannot
reach; `.checkbox` is a div.
Finding: A keyboard or switch user cannot check anything off, and a screen
reader announces plain text, not a checkbox.
Fix: Make each row a `<label>` around a real `<input type="checkbox">`, or
add `role="checkbox"`, `aria-checked` and `tabindex="0"` with Space and
Enter handlers.

### C10. Severity 2. A2 Non-text contrast.
Element: `.checkbox` border (#ddd, 2px) in the unchecked state.
Evidence: read from source. #ddd on white is 1.36:1; needs 3:1.
Finding: The empty checkbox is hard to see, so the unchecked rows (the
remaining work) look like plain text.
Fix: `border: 2px solid #8a8a8a` (3.45:1 on white).

### C11. Severity 2. N1 Visibility of system status.
Element: `.progress-bar` and `#sub` ("2 of 6 done").
Evidence: observed.
Finding: Progress is shown, but the done habits are first in the list and
stay there, so as the list grows the remaining work scrolls out of view
beneath the finished work.
Fix: Sort open habits first, or move a habit to a "Done" group below the
open ones when checked.

### C12. Severity 1. N4 Consistency and standards.
Element: `.item` rows at 1280x800 (`.label` at the left, `.streak` at the
right).
Evidence: observed. Each row spans the window, so a habit name and its
streak sit about 1,200px apart.
Fix: `max-width: 640px; margin: 0 auto` on `.header`, `.progress-bar` and
`.list`.

| Heuristic | Findings          |
|-----------|-------------------|
| N1        | C11               |
| N2        | No findings.      |
| N3        | No findings. Checking is a toggle. |
| N4        | C12               |
| N5        | No findings.      |
| N6        | No findings.      |
| N7        | No findings.      |
| N8        | No findings.      |
| N9        | No findings. Not applicable: no error states. |
| N10       | No findings.      |
| A1        | C8                |
| A2        | C10               |
| A3        | No findings. Rows are 64px tall and full width. |
| A4        | C9                |
| A5        | No findings. Done also adds a check and strikethrough. |
| A6        | No findings. Not applicable: no form controls. |
| A7        | No findings.      |

---

## 3. Swipe cards

### C13. Severity 4. N3 User control and freedom.
Element: `#done` (the "All done!" overlay, `.done-screen.show`).
Evidence: observed (`evidence/c13-swipe-cards-after-five-done.png`, the
overlay mid-fade behind card 6). Tapping Done on cards 1 to 5 shows it while
the screen is on card 6 ("6 / 6"); `toggle()` advances first and then tests
the position, so it fires on reaching the last card, not on finishing. The
overlay has `pointer-events: all` and no dismiss control. Pressing Prev
changes the position counter to "5 / 6" and the overlay stays.
Finding: The person is shut out of the last habit and cannot revisit any
other. Five Skips in a row also show "All done!" with one habit done.
Fix: Show it only when every habit has an answer, after the answer on the
last card; give it a "Review" button that hides it; keep it out of the
way of Prev.

### C14. Severity 3. N1 Visibility of system status.
Element: `.done-sub` ("3 of 6 habits logged").
Evidence: read from source. The count is typed into the markup and never
updated.
Finding: After the flow in C13 the screen says 3 of 6 when six are done.
Fix: Fill it from the same array as the position counter, for example
`habits.filter(h => h.done).length`.

### C15. Severity 3. N4 Consistency and standards.
Element: `.card-btn.skip` and `.card-btn.check` on a done habit (the
"Journal" card).
Evidence: measured and observed (`evidence/c15-swipe-cards-done-card.png`).
Both buttons compute to rgb(74, 222, 128).
Finding: On a done card, Skip and Done are the same green, so the screen
shows neither as the current answer.
Fix: Keep Skip neutral in every state. Fill only Done, and only when the
habit is done.

### C16. Severity 3. N5 Error prevention.
Element: `.card-btn.skip` on a done habit (`onclick="toggle(false)"`).
Evidence: read from source. Skip sets `done = false` and advances.
Finding: Tapping Skip on a habit that is already done silently clears it,
and a skipped habit is stored the same as an untouched one, so the dots
cannot tell them apart.
Fix: Make Skip a separate third state (`skipped`) with its own dot, and
leave a done habit done unless the person taps Done again.

### C17. Severity 3. N8 Aesthetic and minimalist design, A2 Non-text contrast.
Element: `.card-btn.check` unselected (#1a1a1a on #0d0d0d, 1.12:1),
`.card-btn.skip` unselected (#2a2a2a on #0d0d0d, 1.35:1), the X icon (#666
on #2a2a2a, 2.5:1).
Evidence: read from source and measured from the colors.
Finding: The primary action has the weakest fill on screen and Skip is
heavier than Done. Neither button has a visible edge against the background.
Fix: Done: solid #4ade80 with a #111 check in its resting state. Skip: a 2px
#8c8c8c outline, no fill, X in #8c8c8c (5.78:1 on #0d0d0d).

### C18. Severity 3. A1 Text contrast.
Element: `.card-label` ("SKIP", "DONE"), `#pos` ("1 / 6"), `.card-streak`
("14d streak"), `.done-sub`.
Evidence: measured. 2.61:1, 2.61:1, 3.39:1, 3.39:1; all need 4.5.
Fix: All four to #8c8c8c (5.78:1 on #0d0d0d). Labels under the buttons
carry the only words that say what the buttons do.

### C19. Severity 2. N2 Match between system and the real world.
Element: `.card-icon svg` for "Exercise" (a triangle with an exclamation
mark), "Walk 8k steps" (an eye), "Read" (a person).
Evidence: read from source; "Meditate" (sun) and "No sugar" (clock) seen
in screenshots.
Finding: The icons do not describe their habits. A warning triangle on
Exercise reads as an alert.
Fix: Use icons that name the habit (dumbbell or running figure, footprints,
book), or remove the icon tile; the 28px habit name already carries it.

### C20. Severity 2. A5 Color is not the only signal.
Element: `.dot` and `.dot.done` (the position dots).
Evidence: observed. Done is #4ade80, not done is #333; the current dot is
wider.
Finding: Done versus not done differs only by hue and the dots have no
text. A person who cannot see green cannot read progress, and the dots do
not say which habit each one is.
Fix: Put a check mark inside done dots (size them 12px) and name the
habit in the `.pos` line ("2 / 6 Journal").

### C21. Severity 1. A7 Minimum text size.
Element: `.card-label` (11px, uppercase).
Evidence: measured.
Fix: 13px, sentence case.

| Heuristic | Findings          |
|-----------|-------------------|
| N1        | C14               |
| N2        | C19               |
| N3        | C13               |
| N4        | C15               |
| N5        | C16               |
| N6        | No findings.      |
| N7        | No findings.      |
| N8        | C17               |
| N9        | No findings. Not applicable: no error states. |
| N10       | No findings.      |
| A1        | C18               |
| A2        | C17               |
| A3        | No findings. Buttons are 72px; Prev and Next 58x46. |
| A4        | No findings. Buttons are real `<button>` elements with names. |
| A5        | C20               |
| A6        | No findings. Not applicable: no form controls. |
| A7        | C21               |

---

## 4. Compact rows

### C22. Severity 3. A1 Text contrast.
Element: `.streak-num` ("14d" and five more), `.row.done .name`
("Meditate", "Journal"), `#bar-label` ("2 / 6").
Evidence: measured. 1.92:1, 1.92:1, 3.29:1; all need 4.5.
Fix: `.streak-num` and done `.name` to #767676 (4.54:1 on white);
`#bar-label` to #999 (6.63:1 on #111).

### C23. Severity 3. A4 Keyboard and accessible names.
Element: the six `.row` elements (div with `onclick`).
Evidence: measured. Six click handlers on elements the keyboard cannot
reach. Same cause and fix as C9.
Fix: As C9: a real checkbox per row.

### C24. Severity 2. N2 Match between system and the real world.
Element: `.streak-bar-wrap` (seven `.streak-pip`).
Evidence: observed. Pips are capped at 7: Meditate (14d), Journal (21d) and
Read (7d) all show seven full pips.
Finding: The pips look like the last seven days but show streak length
capped at seven, so three different streaks look identical, and a missed day
inside the week cannot appear.
Fix: Make the pips the last seven days (done, missed, today), or remove them
and keep the number.

### C25. Severity 2. A2 Non-text contrast.
Element: `.toggle` border (#ddd, 1.36:1 on white); `.streak-pip.on` (#4ade80
on white, 1.74:1; on versus off pip, 1.5:1).
Evidence: read from source.
Fix: `.toggle` border `1.5px solid #8a8a8a` (3.45:1); `.streak-pip.on`
#15803d (5.02:1 on white, 4.32:1 against the #eee off pip).

### C26. Severity 1. A7 Minimum text size.
Element: `#bar-label` (11px).
Evidence: measured.
Fix: 13px.

### C27. Severity 1. N4 Consistency and standards.
Element: `.row` grid at 1280x800 (`.name` at the left, `.streak-num` and
pips at the right).
Evidence: observed. Same gap as in Checklist: name and streak about
1,300px apart.
Fix: `max-width: 640px; margin: 0 auto` on `.top` and `#table`.

| Heuristic | Findings          |
|-----------|-------------------|
| N1        | No findings.      |
| N2        | C24               |
| N3        | No findings. Checking is a toggle. |
| N4        | C27               |
| N5        | No findings.      |
| N6        | No findings.      |
| N7        | No findings.      |
| N8        | No findings.      |
| N9        | No findings. Not applicable: no error states. |
| N10       | No findings.      |
| A1        | C22               |
| A2        | C25               |
| A3        | No findings. Rows are 390x52 and the whole row is the target. |
| A4        | C23               |
| A5        | No findings. Done also adds a check and strikethrough. |
| A6        | No findings. Not applicable: no form controls. |
| A7        | C26               |

---

## 5. Momentum strip

### C28. Severity 3. N1 Visibility of system status.
Element: `.strip-wrap` (six rows) and the "Today" `.day-cell` in each.
Evidence: observed and measured (phone screenshot
`examples/variations-habit-tracker/screenshots/phone-v5.png`). At 390px each
strip is 476px wide inside a 390px scroller with the scrollbar hidden
(`scrollbar-width: none`). The "Today" cell starts at x=432, off screen. The
screenshot shows the strip cut at the 12th day with no cue that it
continues.
Finding: The cell that records today, and its label, are hidden on a
phone. Each row scrolls on its own, so rows drift out of line with each
other.
Fix: Start every strip scrolled to the end (`el.scrollLeft = el.scrollWidth`
on render), or show the last 11 days at 390px (11 x 28 + 10 x 4 = 348px,
inside the 358px available). Prefer one shared horizontal scroller for all
rows.

### C29. Severity 3. N1 Visibility of system status.
Element: `#streak-avg` ("12"); `.h-sub` streaks for "Read" (7d) and
"Walk 8k steps" (5d).
Evidence: read from source. `#streak-avg` is typed in as 12; the six streaks
average 8.7. The Read strip shows a 6-day run before today, not 7, and the
Walk strip shows 3, not 5.
Finding: Numbers on the screen disagree with each other, which makes the
person doubt the one number they came to check.
Fix: Derive streak, average and strip from one history array per habit.

### C30. Severity 3. A2 Non-text contrast, A5 Color is not the only signal.
Element: `.day-dot.done-past` (#1a3a1a) against the empty `.day-dot`
(#1e1e1e), 1.32:1; `.h-check` unchecked border (#2a2a2a on #161616,
1.26:1).
Evidence: observed and computed from source. In the phone screenshot the
past cells read as one dark band, and the empty checkbox is nearly
invisible.
Finding: Done days and missed days differ by hue at nearly equal lightness,
so the history, the point of this layout, cannot be read at a glance. The
unchecked box, the control for today, has no visible edge.
Fix: `.day-dot.done-past` #3f9e55 (4.95:1 against the empty cell); `.h-check`
border `1.5px solid #8a8a8a` (5.24:1 on #161616).

### C31. Severity 3. A1 Text contrast.
Element: `.day-label` (10px, #444, 1.86:1), `.h-sub` ("14d streak" and five
more, 2.43:1), `.stat-label` ("Today", "Avg streak", "Habits", 2.57:1),
`.date` ("Dec 15, Mon", 2.57:1).
Evidence: measured. All need 4.5.
Fix: All four to #8c8c8c (5.38:1 on #161616, 5.7:1 on #0f0f0f).

### C32. Severity 3. A4 Keyboard and accessible names.
Element: the six `.habit-top` rows (div with `onclick`).
Evidence: measured. Same cause and fix as C9.
Fix: As C9: a real checkbox per row.

### C33. Severity 2. A7 Minimum text size.
Element: `.day-label` (10px), `.h-sub` (11px), `.stat-label` (11px).
Evidence: measured.
Fix: 12px for `.day-label` with letter spacing 0 (the cells are 28px wide, so
single letters fit), 13px for the other two.

### C34. Severity 1. N8 Aesthetic and minimalist design.
Element: `.summary` (the "Habits 6" stat) and the 1280px layout.
Evidence: observed.
Finding: "6 Habits" is a constant on a screen that already lists six rows.
At 1280px the strips fill 720px at the left of an empty page while the
stats spread across the full width.
Fix: Remove the stat. Add `max-width: 720px; margin: 0 auto` on the page
container.

| Heuristic | Findings          |
|-----------|-------------------|
| N1        | C28, C29          |
| N2        | No findings.      |
| N3        | No findings. Checking is a toggle. |
| N4        | No findings.      |
| N5        | No findings.      |
| N6        | No findings.      |
| N7        | No findings.      |
| N8        | C34               |
| N9        | No findings. Not applicable: no error states. |
| N10       | No findings.      |
| A1        | C31               |
| A2        | C30               |
| A3        | No findings. Rows are 390x52 and the whole row is the target. |
| A4        | C32               |
| A5        | C30               |
| A6        | No findings. Not applicable: no form controls. |
| A7        | C33               |

---

## Comparison

| Variation       | Sev 4 | Sev 3 | Sev 2 | Sev 1 |
|-----------------|-------|-------|-------|-------|
| 1 Progress rings| 0     | 3     | 3     | 1     |
| 2 Checklist     | 0     | 2     | 2     | 1     |
| 3 Swipe cards   | 1     | 5     | 2     | 1     |
| 4 Compact rows  | 0     | 2     | 2     | 2     |
| 5 Momentum strip| 0     | 5     | 1     | 1     |

- **Shared by all five:** secondary text fails 4.5:1 (C3, C8, C18, C22,
  C31) and four of five have clickable `div`s the keyboard cannot reach
  (C2, C9, C23, C32). These sit in the shared styling and handler pattern,
  not in any layout; fixing them once in a shared stylesheet fixes the
  gallery.
- **Fewest serious defects:** Checklist and Compact rows (two severity 3
  each, both fixed by one color value and one markup change). Their
  remaining problems are small edits.
- **Needs behavior fixes, not styling:** Swipe cards (C13 traps the person
  on the last card and fires early; C14 to C16 are state-logic errors) and
  Momentum strip (C28 hides today on a phone; C29 shows numbers that
  disagree). Neither is ready to test with people until those are fixed.
- **Progress rings** has three severity 3 defects, but C1 (the percentage)
  is the only one that is not a color value or a markup change.
- **Width at 1280px:** Progress rings, Checklist, Compact rows and Momentum
  strip all stretch to the full window and strand content at the edges
  (C7, C12, C27, C34). Swipe cards centers its content and is the only one
  that holds up on desktop.
