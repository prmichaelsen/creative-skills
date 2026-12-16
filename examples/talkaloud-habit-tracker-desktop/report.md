# talkaloud: Swipe cards

**Goal:** Mark today's reading habit done and see your streak.

**Mock:** `examples/variations-habit-tracker/index.html`, variation "Swipe cards". desktop, 1280x800. Tester: a fresh sonnet session that saw only the goal and screenshots. 2026-12-16.

## Result

| Run | Tester | Actions | Checked against its last screen |
|-----|--------|---------|---------------------------------|
| 1 | said it was done | 4 | partly: The last screen is the Read card, green, with its streak still 7d. The check-in shows as marked, but the streak did not go up, so the screen does not show it counted as today. |
| 2 | said it was done | 3 | partly: The last screen is the Exercise card; Read's mark shows only as a green progress dot, and Read's streak is not on screen. |

Run 2 needed 3 action(s) against 4 in run 1.

> Marking Read done was easy once I had stepped through to it, and the progress dots and the auto-advance felt good. But I had no clear sign that it counted, and the streak number never changed. I also had to move through the habits one by one to find Read.

## Scores

Each score is 1 to 5 and 5 is best for the design, except Frustration, which reads
the same way as the severity of each item in the Frustrations list: 5 = would give up.
Evidence says whether the tester saw the reason on a screen (apparent) or assumed it from
convention (inferred).

| Measure | Score | Evidence | Step | Why |
|---------|-------|----------|------|-----|
| Frustration (5 = would give up) | 3 | apparent | [1.5](#run-1-step-5) | I got through it, but the streak stayed at 7d after I marked Read done, and the app never said plainly that it counted. I had to go back to check. |
| Discoverability | 3 | apparent | [1.1](#run-1-step-1) | The app opens on Meditate, not Read, and nothing shows the list of habits. I had to step through them with the arrow to find Read. |
| Intuition | 3 | apparent | [1.4](#run-1-step-4) | Tapping Done moved me on to the next habit on its own, which I didn't expect. Skip and Done both turn green when a habit is handled, so I can't tell which one I picked. |
| Learnability | 4 | apparent | [2.3](#run-2-step-3) | On the second run I tapped next twice and then Done, with no hesitation. The doubt about whether it counted was still there. |
| Power-user scaling | 2 | inferred | [1.1](#run-1-step-1) | Going through habits one at a time with an arrow would get slow with many more of them. I saw no list, search or shortcut. |
| Visual appeal | 4 | apparent | [1.1](#run-1-step-1) | The dark screen is clean and uncluttered, with large buttons and clear text. The green highlight is easy to notice. The icons are odd, though: Read has a person icon and Exercise has a warning triangle. |
| Delight | 2 | apparent | [1.4](#run-1-step-4) | Moving on automatically after Done is quick and smooth. Nothing else stood out. |

## Frustrations

Severity: 5 = would give up.

| Severity | What got in the way | Step | Evidence |
|----------|---------------------|------|----------|
| 3 | Read's streak stayed at 7d after I marked it done, and there was no confirmation message, so I couldn't be sure it counted or see the streak change. | [1.5](#run-1-step-5) | apparent |
| 3 | Skip and Done turn the same green once a habit is handled, so I can't tell which one I chose. | [1.5](#run-1-step-5) | apparent |
| 2 | There is no overview or list of habits, so I had to step through Meditate and Journal to reach Read. | [1.1](#run-1-step-1) | apparent |
| 1 | The icons don't match their habits: Read has a person and Exercise has a warning triangle. | [1.4](#run-1-step-4) | apparent |

## Delights

Impact: 5 = would tell someone.

| Impact | What was neat | Step | Evidence |
|--------|---------------|------|----------|
| 2 | After I tapped Done, the app moved straight to the next habit and turned a progress dot green. | [1.4](#run-1-step-4) | apparent |

## Transcript

### Run 1

#### Run 1 step 1

<img src="screens/r1-01.png" width="480" alt="Screen shown at run 1 step 1">

- **Sees:** The check-in is on habit 1 of 6, Meditate, with a 14-day streak. It has Skip and Done buttons, and a next arrow at the bottom right. Reading isn't shown.
- **Thinks:** This isn't the reading habit, so I won't mark it. I'll tap the next arrow to move through the habits until I find reading.
- **Apparent from the screen:** The counter says 1 / 6, so there are six habits. The right arrow looks like the way to the next one.
- **Inferred from convention:** I'm guessing the right arrow moves to the next habit without marking this one.
- **Feels:** unsure
- **Does:** taps "next arrow at bottom right" at (0.96, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 2

<img src="screens/r1-02.png" width="480" alt="Screen shown at run 1 step 2">

- **Sees:** This is habit 2 of 6, Journal, with a 21-day streak. Its title and both buttons are bright green, which makes me think it was already dealt with. Reading isn't shown.
- **Thinks:** This isn't reading. I'll keep going with the next arrow.
- **Feels:** unsure
- **Does:** taps "next arrow" at (0.96, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 3

<img src="screens/r1-03.png" width="480" alt="Screen shown at run 1 step 3">

- **Sees:** This is habit 3 of 6, Read, with a 7-day streak. It has the same Skip and Done buttons as the others.
- **Thinks:** This is the reading habit, so I'll tap Done to mark it for today. After that I'll look for the streak.
- **Apparent from the screen:** The habit is called Read and the streak shows 7d.
- **Feels:** pleased
- **Does:** taps "Done check button" at (0.54, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Done")*

#### Run 1 step 4

<img src="screens/r1-04.png" width="480" alt="Screen shown at run 1 step 4">

- **Sees:** The app moved on to habit 4, Exercise, by itself. The third progress dot is now green, so Read looks marked. I can't see an updated streak for Read.
- **Thinks:** I want to see the new streak for Read. I'll tap the back arrow to return to it.
- **Inferred from convention:** I'm guessing a green dot means that habit is done.
- **Feels:** unsure
- **Does:** taps "back arrow" at (0.04, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Previous habit")*

#### Run 1 step 5

<img src="screens/r1-05.png" width="480" alt="Screen shown at run 1 step 5">

- **Sees:** Read is now green, and the third progress dot is green too. The streak still says 7d.
- **Thinks:** The habit looks marked, but the streak didn't change, and both Skip and Done are green. So I can't tell for sure that it counted as done.
- **Feels:** unsure
- **Does:** says it is done: The Read screen (3/6) is now all green, which suggests it's checked off for today, and it shows a '7d streak'. The streak did not go up to 8, and Skip and Done look identical, so the app doesn't clearly confirm it.

### Run 2

#### Run 2 step 1

<img src="screens/r2-01.png" width="480" alt="Screen shown at run 2 step 1">

- **Sees:** The app is back at habit 1 of 6, Meditate.
- **Thinks:** I remember Read is habit 3, so I'll tap the next arrow to get there.
- **Feels:** easy
- **Does:** taps "next arrow" at (0.96, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 2 step 2

<img src="screens/r2-02.png" width="480" alt="Screen shown at run 2 step 2">

- **Sees:** This is habit 2 of 6, Journal.
- **Thinks:** Read comes next, so I'll tap the next arrow again.
- **Feels:** easy
- **Does:** taps "next arrow" at (0.96, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 2 step 3

<img src="screens/r2-03.png" width="480" alt="Screen shown at run 2 step 3">

- **Sees:** This is Read, habit 3 of 6, with a 7-day streak.
- **Thinks:** I'll tap Done, same as last time.
- **Feels:** easy
- **Does:** taps "Done check button" at (0.54, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Done")*

#### Run 2 step 4

<img src="screens/r2-04.png" width="480" alt="Screen shown at run 2 step 4">

- **Sees:** The app jumped ahead to Exercise on its own. The third dot is green now, so Read is marked. I saw last time that Read still shows 7d when I go back.
- **Thinks:** I already know Read shows as done, and its streak still says 7d with no jump to 8. I don't need to go back and look again.
- **Feels:** unsure
- **Does:** says it is done: The Read dot turned green after I tapped Done. Last time, going back showed Read all green with '7d streak'. The streak number never went up, and the app never says plainly that it's done.

## Limits

The tester saw screenshots only, never the source or a live page. It said what it would do and the
next screen was captured for it; where the mock showed nothing, the tester was told so. It cannot
perceive animation, hover, sound, or timing, and it is one reader and two tries, not a user study.
Treat "inferred" findings as questions to check with a person.
