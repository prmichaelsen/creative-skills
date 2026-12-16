# talkaloud: Swipe cards

**Goal:** Mark today's reading habit done and see your streak.

**Goal source:** none was given, so it was picked from [../brainstorm.md](../brainstorm.md) (goal 1 of 2 picked).

**Mock:** `examples/variations-habit-tracker/index.html`, variation "Swipe cards". phone, 390x844. Tester: a fresh sonnet session that saw only the goal and screenshots. 2026-12-16.

## Result

| Run | Tester | Actions | Checked against its last screen |
|-----|--------|---------|---------------------------------|
| 1 | said it was done | 4 | partly: The last screen is the Read card, green, with its streak still 7d. The check-in shows as marked, but the streak did not go up, so the screen does not show it counted as today. |
| 2 | said it was done | 3 | partly: The last screen is the Exercise card; Read's mark shows only as a green progress dot, and Read's streak is not on screen. |

Run 2 needed 3 action(s) against 4 in run 1.

> I found Read by paging through the cards and tapped Done, and the app moved straight on to Exercise. I couldn't see whether the streak had gone up, because it showed 7d before and after. It was easy to learn but gave me little confirmation.

## Scores

Each score is 1 to 5 and 5 is best for the design, except Frustration, which reads
the same way as the severity of each item in the Frustrations list: 5 = would give up.
Evidence says whether the tester saw the reason on a screen (apparent) or assumed it from
convention (inferred).

| Measure | Score | Evidence | Step | Why |
|---------|-------|----------|------|-----|
| Frustration (5 = would give up) | 3 | apparent | [2.4](#run-2-step-4) | I found Read and tapped Done, but the app never showed an updated streak. It moved straight to Exercise, and when I went back Read still read 7d. |
| Discoverability | 3 | apparent | [1.1](#run-1-step-1) | The app opened on Meditate, so I had to page through cards with the arrow to find Read. Nothing lists all the habits or hints that Read is third. |
| Intuition | 2 | apparent | [1.5](#run-1-step-5) | Done moved me on to the next card without any confirmation. Back on the Read card, Skip and Done were both bright green, so I couldn't tell which one I'd chosen. The Read icon is a person and the Exercise icon is a warning triangle, which don't match their names. |
| Learnability | 4 | apparent | [2.1](#run-2-step-1) | On the second run I knew Read was the third card. I went straight there in 3 actions instead of 4, and I wasn't confused about where to go. |
| Power-user scaling | 2 | inferred | [1.1](#run-1-step-1) | There is one habit per screen and I can only page through them. With many more habits and no list or search, a daily user would find that slow. I haven't seen any shortcuts. |
| Visual appeal | 4 | apparent | [1.1](#run-1-step-1) | The dark layout is clean, with large type, a lot of space and one green accent colour. The Skip and Done labels are dim and hard to read. |
| Delight | 1 | apparent | [1.4](#run-1-step-4) | I didn't find anything that felt good beyond the card moving on. A dot turning green was the only sign that anything had happened. |

## Frustrations

Severity: 5 = would give up.

| Severity | What got in the way | Step | Evidence |
|----------|---------------------|------|----------|
| 4 | After marking Read done, the app never showed the streak changing, so I couldn't confirm the goal of seeing my streak. It stayed at 7d. | [2.4](#run-2-step-4) | apparent |
| 3 | Skip and Done both turn bright green after a choice is made, so I can't tell which one was recorded. | [1.5](#run-1-step-5) | apparent |
| 3 | Marking a habit done jumps straight to the next card without any confirmation. | [1.4](#run-1-step-4) | apparent |
| 2 | The icons don't match the habits: Read has a person and Exercise has a warning triangle. | [1.4](#run-1-step-4) | apparent |
| 2 | I had to step through Meditate and Journal to reach Read, because there's no list of habits. | [1.1](#run-1-step-1) | apparent |

## Delights

Impact: 5 = would tell someone.

| Impact | What was neat | Step | Evidence |
|--------|---------------|------|----------|
| 1 | A green progress dot gave a small sign that a habit had been handled. | [2.4](#run-2-step-4) | apparent |

## Transcript

### Run 1

#### Run 1 step 1

<img src="screens/r1-01.png" width="195" alt="Screen shown at run 1 step 1">

- **Sees:** A Check-in screen showing card 1 of 6, "Meditate", with a 14d streak, Skip and Done buttons, and a next arrow at the bottom right. This isn't the reading habit.
- **Thinks:** I want the reading habit, not Meditate. I'll tap the next arrow to page through the cards until I find Reading. I won't mark Meditate done.
- **Apparent from the screen:** The counter says 1 / 6, so there are more cards. The next arrow is active and the back arrow is dimmed.
- **Inferred from convention:** I'm guessing the arrow moves to the next habit card.
- **Feels:** unsure
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 2

<img src="screens/r1-02.png" width="195" alt="Screen shown at run 1 step 2">

- **Sees:** Card 2 of 6 is Journal, with a 21d streak. Both Skip and Done are bright green, and the title is green too. Meditate's first dot was green, which may mean the app counted Meditate as handled.
- **Thinks:** This is Journal, not Reading, so I'll go on to the next card. I'm leaving the buttons alone.
- **Feels:** unsure
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 1 step 3

<img src="screens/r1-03.png" width="195" alt="Screen shown at run 1 step 3">

- **Sees:** Card 3 of 6 is "Read" with a 7d streak, and Skip and Done buttons below it. The icon is a person, which is odd for reading.
- **Thinks:** This is the reading habit, so I'll tap Done. After that I'll check whether the streak goes up.
- **Feels:** easy
- **Does:** taps "Done button" at (0.62, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Done")*

#### Run 1 step 4

<img src="screens/r1-04.png" width="195" alt="Screen shown at run 1 step 4">

- **Sees:** The app jumped to card 4, Exercise (3d streak). The third dot is now green, so Read probably counted as done. This screen doesn't show Read's streak.
- **Thinks:** I want to see Read's new streak, so I'll tap the back arrow to return to the Read card.
- **Feels:** unsure
- **Does:** taps "back arrow" at (0.14, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Previous habit")*

#### Run 1 step 5

<img src="screens/r1-05.png" width="195" alt="Screen shown at run 1 step 5">

- **Sees:** 
- **Thinks:** 
- **Does:** says it is done: The Read card has a green title and a green dot, which suggests it's marked. Its streak reads 7d, the same as before, so I can't tell whether the streak went up. Skip and Done are both bright green, so I can't tell whether it counted as Done or Skip.

### Run 2

#### Run 2 step 1

<img src="screens/r2-01.png" width="195" alt="Screen shown at run 2 step 1">

- **Sees:** Card 1 of 6, Meditate, same as last time.
- **Thinks:** From last time I know Read is card 3. I'll tap the next arrow to get there.
- **Feels:** easy
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 2 step 2

<img src="screens/r2-02.png" width="195" alt="Screen shown at run 2 step 2">

- **Sees:** Card 2, Journal.
- **Thinks:** One more tap on the next arrow should get me to Read.
- **Feels:** easy
- **Does:** taps "next arrow" at (0.86, 0.93)
- **Result:** The screen changed. *(the tap landed on button "Next habit")*

#### Run 2 step 3

<img src="screens/r2-03.png" width="195" alt="Screen shown at run 2 step 3">

- **Sees:** Card 3, Read, with a 7d streak.
- **Thinks:** I'll tap Done.
- **Feels:** easy
- **Does:** taps "Done button" at (0.62, 0.60)
- **Result:** The screen changed. *(the tap landed on button "Done")*

#### Run 2 step 4

<img src="screens/r2-04.png" width="195" alt="Screen shown at run 2 step 4">

- **Sees:** The app moved on to Exercise, and the third dot turned green. As in my first try, it didn't show Read's new streak. When I went back last time, the streak still read 7d.
- **Thinks:** I marked Read done and it looks recorded, but the app never showed me an updated streak. I'll stop here.
- **Feels:** annoyed
- **Does:** says it is done: After I tapped Done on Read, the third progress dot turned green and the app moved to the next habit. The app never showed an updated streak for Read. It still read 7d last time I went back.

## Limits

The tester saw screenshots only, never the source or a live page. It said what it would do and the
next screen was captured for it; where the mock showed nothing, the tester was told so. It cannot
perceive animation, hover, sound, or timing, and it is one reader and two tries, not a user study.
Treat "inferred" findings as questions to check with a person.
