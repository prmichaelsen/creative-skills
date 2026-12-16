# talkaloud: Swipe cards

**Goal:** Journal was marked done by mistake. Mark it as not done.

**Goal source:** none was given, so it was picked from [../brainstorm.md](../brainstorm.md) (goal 2 of 2 picked).

**Mock:** `examples/variations-habit-tracker/index.html`, variation "Swipe cards". phone, 390x844. Tester: a fresh sonnet session that saw only the goal and screenshots. 2026-12-16.

## Result

| Run | Tester | Actions | Checked against its last screen |
|-----|--------|---------|---------------------------------|
| 1 | said it was done | 4 | partly: The last screen is the Read card. Journal's own card is not on it; only its progress dot (second from the left) has gone from green to grey, so the undo shows only as a dot. |
| 2 | said it was done | 2 | partly: Same end as run 1: the Read card is showing and the second progress dot is grey. Journal's card is not on the last screen. |

Run 2 needed 2 action(s) against 4 in run 1.

> The app is clean and looks good, but undoing a done mark isn't clear. I tried Done again, which did nothing useful, then Skip, which worked. The second time I went straight there. The progress dots were the only real confirmation.

## Scores

Each score is 1 to 5 and 5 is best for the design, except Frustration, which reads
the same way as the severity of each item in the Frustrations list: 5 = would give up.
Evidence says whether the tester saw the reason on a screen (apparent) or assumed it from
convention (inferred).

| Measure | Score | Evidence | Step | Why |
|---------|-------|----------|------|-----|
| Frustration (5 = would give up) | 3 | apparent | [1.3](#run-1-step-3) | Tapping Done on a done item moved me to the next item and changed nothing. I had to go back, check, and try Skip. |
| Discoverability | 3 | apparent | [1.1](#run-1-step-1) | Journal is only reachable by stepping through the items one at a time. Nothing marks which item is Journal, and the progress dots have no labels. |
| Intuition | 2 | apparent | [1.2](#run-1-step-2) | Skip clears a done mark, which its label doesn't suggest. Both buttons look active (green) on a done item, so the screen doesn't show which state is set. |
| Learnability | 4 | apparent | [2.1](#run-2-step-1) | On the second run I went straight to Journal and tapped Skip in 2 actions instead of 4. Knowing the answer from the first run did most of the work. |
| Power-user scaling | 2 | inferred | [1.1](#run-1-step-1) | The app shows one item at a time, with no list or overview. With many habits, finding one to fix would take a lot of stepping. |
| Visual appeal | 4 | apparent | [1.2](#run-1-step-2) | The dark theme, large title and green accent are clean and easy to read. Green on Journal clearly shows it was marked. |
| Delight | 2 | apparent | [2.3](#run-2-step-3) | The dot turning grey was a clear confirmation, but nothing else stood out. |

## Frustrations

Severity: 5 = would give up.

| Severity | What got in the way | Step | Evidence |
|----------|---------------------|------|----------|
| 3 | Both Skip and Done show green on a done item, so the current state is unclear and there's no obvious undo. | [1.2](#run-1-step-2) | apparent |
| 3 | Tapping Done on a done item auto-advanced and changed nothing, which left me unsure whether it had worked. | [1.3](#run-1-step-3) | apparent |
| 2 | Skip is the only way to clear a done mark, and that isn't signalled anywhere. | [1.5](#run-1-step-5) | apparent |

## Delights

Impact: 5 = would tell someone.

| Impact | What was neat | Step | Evidence |
|--------|---------------|------|----------|
| 2 | The progress dots show each item's state at a glance, and the dot turning grey confirmed the change. | [1.5](#run-1-step-5) | apparent |

## Transcript

### Run 1

#### Run 1 step 1

<img src="screens/r1-01.png" width="195" alt="Screen shown at run 1 step 1">

- **Sees:** A Check-in screen showing 'Meditate', item 1 of 6. It has Skip and Done buttons and a next arrow at the bottom right. The progress dots show some items in green.
- **Thinks:** Journal isn't this item. I'll tap the next arrow to step through the items and look for Journal.
- **Feels:** unsure
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 2

<img src="screens/r1-02.png" width="195" alt="Screen shown at run 1 step 2">

- **Sees:** This is the Journal screen. The title is green, and so are both the Skip and Done buttons. It shows a 21d streak.
- **Thinks:** Journal looks marked done, because the title and dot are green. Both buttons are green, so I can't tell which one is active. I'll tap Done again, guessing that it toggles the mark off. That's a guess from how apps usually work.
- **Inferred from convention:** Tapping an active Done button may undo it.
- **Feels:** unsure
- **Does:** taps "Done button" at (0.62, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Done")*

#### Run 1 step 3

<img src="screens/r1-03.png" width="195" alt="Screen shown at run 1 step 3">

- **Sees:** The app moved on to 'Read' (3 of 6). The second progress dot is still green.
- **Thinks:** Tapping Done seems to have marked Journal again and moved on, so it may still be done. I'll go back to Journal to check.
- **Feels:** annoyed
- **Does:** taps "back arrow" at (0.14, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Previous habit")*

#### Run 1 step 4

<img src="screens/r1-04.png" width="195" alt="Screen shown at run 1 step 4">

- **Sees:** Journal is unchanged. The title is still green, and both buttons are still green.
- **Thinks:** Tapping Done again didn't undo it. I'll try Skip, since skipping would mean not done.
- **Feels:** annoyed
- **Does:** taps "Skip button" at (0.38, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Skip")*

#### Run 1 step 5

<img src="screens/r1-05.png" width="195" alt="Screen shown at run 1 step 5">

- **Sees:** The second progress dot is now grey instead of green.
- **Thinks:** Skip cleared the done mark on Journal.
- **Feels:** pleased
- **Does:** says it is done: After I tapped Skip on Journal, the app moved on to Read. The second progress dot, which stood for Journal, changed from green to grey. That shows Journal is no longer marked done. I didn't go back to look at the Journal screen again.

### Run 2

#### Run 2 step 1

<img src="screens/r2-01.png" width="195" alt="Screen shown at run 2 step 1">

- **Sees:** This is the Meditate screen, item 1 of 6. The second dot is green, which I remember stands for Journal.
- **Thinks:** I remember that Journal is next and that tapping Skip on it cleared the done mark. I'll go to the next item with the arrow.
- **Feels:** easy
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 2 step 2

<img src="screens/r2-02.png" width="195" alt="Screen shown at run 2 step 2">

- **Sees:** This is the Journal screen, with a green title and green Skip and Done buttons.
- **Thinks:** Last time, tapping Skip cleared the done mark, so I'll tap Skip again.
- **Feels:** easy
- **Does:** taps "Skip button" at (0.38, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Skip")*

#### Run 2 step 3

<img src="screens/r2-03.png" width="195" alt="Screen shown at run 2 step 3">

- **Sees:** The second dot is grey.
- **Thinks:** Skip cleared the mark again, as it did the first time.
- **Feels:** pleased
- **Does:** says it is done: After I tapped Skip on Journal, the app moved on to Read. The second progress dot, which stood for Journal, is now grey instead of green. That shows Journal is no longer marked done.

## Limits

The tester saw screenshots only, never the source or a live page. It said what it would do and the
next screen was captured for it; where the mock showed nothing, the tester was told so. It cannot
perceive animation, hover, sound, or timing, and it is one reader and two tries, not a user study.
Treat "inferred" findings as questions to check with a person.
