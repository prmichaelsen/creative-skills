# talkaloud: Swipe cards

**Goal:** Mark today's reading habit done and see your streak.

**Mock:** `examples/variations-habit-tracker/index.html`, variation "Swipe cards". phone, 390x844. Tester: a fresh sonnet session that saw only the goal and screenshots. 2026-12-16.

## Result

| Run | Tester | Actions | Checked against its last screen |
|-----|--------|---------|---------------------------------|
| 1 | said it was done | 4 | partly: Read shows green with its streak visible (7d), but the streak did not go up, so the last screen does not show the check-in counted as today. |
| 2 | said it was done | 3 | partly: Stopped on the Exercise card: Read is marked only by a green progress dot, and its streak is not on the last screen. |

Run 2 needed 3 action(s) against 4 in run 1.

> Marking Read done was quick once I found its card, but the app never made clear that it counted. The streak stayed at 7d and both buttons turned green, so I wasn't sure what had been recorded. It looks nice, but I'd want a clear confirmation and an updated streak.

## Scores

Each score is 1 to 5 and 5 is best for the design. Evidence says whether the tester
saw the reason on a screen (apparent) or assumed it from convention (inferred).

| Measure | Score | Evidence | Step | Why |
|---------|-------|----------|------|-----|
| Frustration (5 = none) | 3 | apparent | [1.5](#run-1-step-5) | I marked Read done, but the streak stayed at 7d. Both buttons turned green, so I couldn't tell whether the app counted Done or Skip. |
| Discoverability | 3 | apparent | [1.1](#run-1-step-1) | The first card was Meditate, and I had to page through to reach Read. Nothing showed a list of habits or where Read was. |
| Intuition | 3 | apparent | [1.4](#run-1-step-4) | Done and Skip are clear, but the app jumped ahead by itself after I tapped Done. Both buttons turning green afterwards was confusing. |
| Learnability | 4 | apparent | [2.1](#run-2-step-1) | On the second run I went straight to the third card and tapped Done, in one fewer step. The streak feedback was still unclear. |
| Power-user scaling | 2 | inferred | [1.1](#run-1-step-1) | The app shows one habit at a time and you page with arrows. With many more habits that would get slow, and I saw no overview or shortcuts. |
| Visual appeal | 4 | apparent | [1.1](#run-1-step-1) | The screens are clean and dark, the text is large, and the green accent is used sparingly. |
| Delight | 2 | apparent | [2.4](#run-2-step-4) | The auto-advance and the green progress dots were a small nice touch, but nothing truly stood out. |

## Frustrations

Severity: 5 = would give up.

| Severity | What got in the way | Step | Evidence |
|----------|---------------------|------|----------|
| 3 | The streak didn't visibly update after I tapped Done, and the app never confirmed that Done was counted. | [1.5](#run-1-step-5) | apparent |
| 2 | The Read habit has a person icon and the Exercise habit has a warning triangle, so the icons don't match the habits. | [2.4](#run-2-step-4) | apparent |
| 2 | The app moves to the next habit right after Done, so I had to go back to check what happened. | [1.4](#run-1-step-4) | apparent |

## Delights

Impact: 5 = would tell someone.

| Impact | What was neat | Step | Evidence |
|--------|---------------|------|----------|
| 1 | The progress dots turn green as habits are marked, which gives a quick sense of how far through you are. | [2.4](#run-2-step-4) | apparent |

## Transcript

### Run 1

#### Run 1 step 1

<img src="screens/r1-01.png" width="195" alt="Screen shown at run 1 step 1">

- **Sees:** A check-in card for 'Meditate' with a 14d streak, Skip and Done buttons, and a 1/6 counter. Reading isn't the habit shown here.
- **Thinks:** I need the reading habit, and this card is the first of six. I'll tap the next arrow to page through them.
- **Feels:** unsure
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 2

<img src="screens/r1-02.png" width="195" alt="Screen shown at run 1 step 2">

- **Sees:** This is the Journal card, 2/6, with a 21d streak. Its title and both buttons are green. The second progress dot is green too.
- **Thinks:** Journal isn't reading, so I'll keep paging with the next arrow. The green might mean it's already handled.
- **Feels:** unsure
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 3

<img src="screens/r1-03.png" width="195" alt="Screen shown at run 1 step 3">

- **Sees:** This is the Read card, 3/6, with a 7d streak and Skip and Done buttons. It hasn't been marked yet.
- **Thinks:** This looks like the reading habit. I'll tap Done.
- **Feels:** easy
- **Does:** taps "Done button" at (0.62, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Done")*

#### Run 1 step 4

<img src="screens/r1-04.png" width="195" alt="Screen shown at run 1 step 4">

- **Sees:** The app jumped ahead to Exercise, 4/6. The third progress dot is now green, so Read seems to be marked.
- **Thinks:** I didn't see Read's streak change. I'll go back to check it.
- **Feels:** unsure
- **Does:** taps "back arrow" at (0.14, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Previous habit")*

#### Run 1 step 5

<img src="screens/r1-05.png" width="195" alt="Screen shown at run 1 step 5">

- **Sees:** The Read card now has a green title, a green progress dot, and a '7d streak' label. Both Skip and Done are filled green.
- **Thinks:** Read looks marked, since I tapped Done and the card turned green. The streak still says 7d, so it didn't visibly go up. Because both buttons are green, the screen doesn't say clearly whether it counted Done or Skip.
- **Feels:** unsure
- **Does:** says it is done: The Read card turned green after I tapped Done, and it shows a 7d streak. The streak number didn't change, and both buttons look the same, so I can't be sure the app counted it as Done.

### Run 2

#### Run 2 step 1

<img src="screens/r2-01.png" width="195" alt="Screen shown at run 2 step 1">

- **Sees:** The Meditate card, 1/6, is showing again.
- **Thinks:** From last time I know Read is the third card. I'll tap next to get there.
- **Feels:** easy
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 2 step 2

<img src="screens/r2-02.png" width="195" alt="Screen shown at run 2 step 2">

- **Sees:** This is the Journal card, 2/6.
- **Thinks:** Read comes next, so I'll tap next again.
- **Feels:** easy
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 2 step 3

<img src="screens/r2-03.png" width="195" alt="Screen shown at run 2 step 3">

- **Sees:** The Read card, 3/6, with a 7d streak and both buttons unmarked.
- **Thinks:** I'll tap Done.
- **Feels:** easy
- **Does:** taps "Done button" at (0.62, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Done")*

#### Run 2 step 4

<img src="screens/r2-04.png" width="195" alt="Screen shown at run 2 step 4">

- **Sees:** The app moved on to Exercise, 4/6, by itself. The third progress dot, for Read, is now green.
- **Thinks:** Read looks marked, but the streak on that card never changed. I'll stop here, because going back showed the same 7d last time.
- **Feels:** unsure
- **Does:** says it is done: The Read card turned green and the app moved on after I tapped Done, but its streak stayed at 7d. The app never clearly confirmed that Done was counted or showed an updated streak.

## Limits

The tester saw screenshots only, never the source or a live page. It said what it would do and the
next screen was captured for it; where the mock showed nothing, the tester was told so. It cannot
perceive animation, hover, sound, or timing, and it is one reader on one run, not a user study.
Treat "inferred" findings as questions to check with a person.
