# talkaloud: Swipe cards

**Goal:** Mark today's reading habit done and see your streak.

**Mock:** `examples/variations-habit-tracker/index.html`, variation "Swipe cards". desktop, 1280x800. Tester: a fresh sonnet session that saw only the goal and screenshots. 2026-12-16.

## Result

| Run | Tester | Actions | Checked against its last screen |
|-----|--------|---------|---------------------------------|
| 1 | said it was done | 4 | partly: Read shows green with its streak visible (7d), but the streak did not go up, so the last screen does not show the check-in counted as today. |

> Marking Read was quick once I found it: tap Done and it moves on. But the app never clearly confirmed anything. The streak stayed at 7d and the Skip and Done buttons looked the same afterwards, so I finished unsure whether it counted.

## Scores

Each score is 1 to 5 and 5 is best for the design. Evidence says whether the tester
saw the reason on a screen (apparent) or assumed it from convention (inferred).

| Measure | Score | Evidence | Step | Why |
|---------|-------|----------|------|-----|
| Frustration (5 = none) | 3 | apparent | [1.5](#run-1-step-5) | I marked Read done quickly, but the streak stayed at 7d and Skip turned green too. I never got clear proof that it counted. |
| Discoverability | 3 | apparent | [1.1](#run-1-step-1) | The app opens on Meditate, so I had to step through cards with the arrow to reach Read. There was no list or overview, and the 1 / 6 counter was the only hint. |
| Intuition | 2 | apparent | [1.5](#run-1-step-5) | Done and Skip both turned green after I tapped Done. The Read habit has a person icon and Exercise has a warning triangle, which don't match their names. |
| Learnability | 3 | inferred | [1.3](#run-1-step-3) | I only did one run. Stepping with the arrows and tapping Done is easy to repeat, but I'm still not sure what the green state means. |
| Power-user scaling | 2 | inferred | [1.1](#run-1-step-1) | One habit per screen, reached by arrows, would get slow with many habits. I saw no list, search or shortcuts. |
| Visual appeal | 4 | apparent | [1.1](#run-1-step-1) | The dark, minimal layout is clean, with large type and a clear focal point. The small grey labels and streak text are low contrast. |
| Delight | 2 | apparent | [1.4](#run-1-step-4) | The app moved on to the next habit on its own after Done, which felt smooth. It showed no celebration or streak update. |

## Frustrations

Severity: 5 = would give up.

| Severity | What got in the way | Step | Evidence |
|----------|---------------------|------|----------|
| 3 | After tapping Done, the app jumped to the next habit and the streak stayed at 7d when I went back. I couldn't confirm it counted. | [1.5](#run-1-step-5) | apparent |
| 3 | Skip and Done both look green and filled once a habit is handled, so I can't tell which one I chose. | [1.5](#run-1-step-5) | apparent |
| 2 | The icons don't match the habits: a person for Read and a warning triangle for Exercise. | [1.4](#run-1-step-4) | apparent |
| 2 | I had to step through other habits to find Read, because there was no overview. | [1.2](#run-1-step-2) | apparent |

## Delights

Impact: 5 = would tell someone.

| Impact | What was neat | Step | Evidence |
|--------|---------------|------|----------|
| 2 | The card moves on to the next habit right after Done, and the progress dots turn green as habits are handled. | [1.4](#run-1-step-4) | apparent |

## Transcript

### Run 1

#### Run 1 step 1

<img src="screens/r1-01.png" width="480" alt="Screen shown at run 1 step 1">

- **Sees:** A Check-in screen showing 'Meditate' with a 14d streak, Skip and Done buttons, and a step counter reading 1 / 6. A back arrow is greyed out and a forward arrow is at the bottom right.
- **Thinks:** This is the Meditate habit, not reading. I don't want to mark it. The counter says 1 of 6, so I'll use the forward arrow to look for the reading habit.
- **Apparent from the screen:** There are 6 habits to step through, and the forward arrow moves to the next one.
- **Inferred from convention:** Reading is probably one of the other 5 cards.
- **Feels:** unsure
- **Does:** taps "next arrow" at (0.96, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 2

<img src="screens/r1-02.png" width="480" alt="Screen shown at run 1 step 2">

- **Sees:** Now on 2 / 6: Journal with a 21d streak. Both Skip and Done are filled bright green, and the title is green. That makes it unclear whether this one is already answered.
- **Thinks:** This isn't reading, so I'll leave it alone and keep stepping forward to find the reading habit.
- **Apparent from the screen:** The habit is Journal, not reading. The forward arrow is still at bottom right.
- **Inferred from convention:** The green may mean Journal was already handled today, but I can't tell for sure.
- **Feels:** unsure
- **Does:** taps "next arrow" at (0.96, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 3

<img src="screens/r1-03.png" width="480" alt="Screen shown at run 1 step 3">

- **Sees:** Screen 3 of 6 shows 'Read' with a 7d streak. Skip and Done are both dim, so it looks unanswered. The icon is a person, which is an odd match for reading.
- **Thinks:** This is the reading habit, so I'll tap Done, the green check, to mark it for today.
- **Apparent from the screen:** The label says Read, and there is a Done button under it.
- **Inferred from convention:** Tapping Done will log today and may raise the streak.
- **Feels:** easy
- **Does:** taps "Done check button" at (0.54, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Done")*

#### Run 1 step 4

<img src="screens/r1-04.png" width="480" alt="Screen shown at run 1 step 4">

- **Sees:** After I tapped Done, the app jumped to 4 / 6, Exercise (3d streak). The third progress dot, which stands for Read, is now green. The app didn't show Read's new streak.
- **Thinks:** I want to see the streak for Read, which I just marked. I'll tap the back arrow to return to it.
- **Apparent from the screen:** The Read dot turned green, so it probably counted as done. The streak number wasn't shown on the screen that followed.
- **Inferred from convention:** Going back should show Read with an updated streak.
- **Feels:** unsure
- **Does:** taps "back arrow" at (0.04, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Previous habit")*

#### Run 1 step 5

<img src="screens/r1-05.png" width="480" alt="Screen shown at run 1 step 5">

- **Sees:** Back on Read (3 / 6). The title, both round buttons and the progress dot are now green. The streak still says 7d.
- **Thinks:** Green looks like it marks Read as handled today, and the streak is on screen at 7d. Both buttons are green, though, so I can't tell Done from Skip. The streak didn't go up to 8, so I'm not sure it counted. I'll stop here, since I can see the streak and I don't see another place to look.
- **Apparent from the screen:** Read is shown in green and its streak reads 7d.
- **Inferred from convention:** Green probably means the habit was checked off today.
- **Feels:** unsure
- **Does:** says it is done: Read is turned green after tapping Done and shows '7d streak', though the count didn't change and Skip is also green, so it's ambiguous.

## Limits

The tester saw screenshots only, never the source or a live page. It said what it would do and the
next screen was captured for it; where the mock showed nothing, the tester was told so. It cannot
perceive animation, hover, sound, or timing, and it is one reader on one run, not a user study.
Treat "inferred" findings as questions to check with a person.
