# talkaloud examples

## Example 1: no goal given, two goals picked, phone, two runs each

**Mock**: the "Swipe cards" variation (variation 3) of the habit-tracker
gallery in `examples/variations-habit-tracker/index.html`: one habit per
card, Skip and Done buttons, previous and next arrows, progress dots.

**Request**: "talkaloud this mock", with no goal. So the skill brainstormed
first, with the framing "tasks a real user would come to the Swipe cards
habit tracker to do". The result is
`examples/talkaloud-habit-tracker/brainstorm.md`: five categories (the
everyday check-in, looking back, recovering from a mistake, changing the
setup, outside the main flow) of five goals each, plus five A -> B -> C
chains. Two goals are marked as picked:

1. "Mark today's reading habit done and see your streak." The core task.
2. "Journal was marked done by mistake. Mark it as not done." A recovery
   task, different in kind from the first.

The looking-back and setup goals were left out: this variation does not
show those screens, so they would test the mock's completeness rather than
its design.

**Commands** (one per goal; the tester sees only its goal and the images):

```bash
node skills/talkaloud/scripts/run.js examples/variations-habit-tracker/index.html \
  --variation 3 --size phone \
  --goal "Mark today's reading habit done and see your streak." \
  --brainstorm ../brainstorm.md --pick 1/2 \
  --out examples/talkaloud-habit-tracker/mark-reading-done
node skills/talkaloud/scripts/run.js examples/variations-habit-tracker/index.html \
  --variation 3 --size phone \
  --goal "Journal was marked done by mistake. Mark it as not done." \
  --brainstorm ../brainstorm.md --pick 2/2 \
  --out examples/talkaloud-habit-tracker/undo-journal
# then set runs[i].verified in each transcript.json after looking at each last screen
node skills/talkaloud/scripts/report.js examples/talkaloud-habit-tracker/mark-reading-done/transcript.json
node skills/talkaloud/scripts/report.js examples/talkaloud-habit-tracker/undo-journal/transcript.json
```

**What happened** (full output in
`examples/talkaloud-habit-tracker/mark-reading-done/report.md` and
`examples/talkaloud-habit-tracker/undo-journal/report.md`):

- Reading goal: the first screen is the Meditate card. The tester paged
  twice to the Read card and tapped Done. The card moved on to Exercise by
  itself, so the tester went back, found Read green with both Skip and Done
  filled green and the streak still at 7d, and stopped: marked, probably,
  but not confirmed. Run 2 went straight to the third card and tapped Done:
  3 actions against 4. Learnability 4.
- Undo goal: the tester tapped Done on the already-done Journal card, which
  changed nothing, then found that Skip clears the mark (a label that does
  not suggest it). Run 2 went straight there: 2 actions against 4.
  Intuition 2; the only confirmation was a progress dot turning grey.
- Frustrations, worst first, for the reading goal: the streak did not
  change and nothing confirmed the tap; Skip and Done both turn bright green
  after a choice; the auto-advance hid the result. Delights: none above a
  nice touch.

**What the runs could and could not tell**:

- It could tell that a stranger finds Read by paging, that the card gives
  no confirmation, and that "both buttons green" is ambiguous.
- It could not say whether a swipe works. The variation is named "Swipe
  cards"; the tester never tried to swipe because nothing on the screen
  invites it. That is itself a finding to check.
- Power-user scaling (2) is marked `inferred`: one card at a time with
  arrows is slow at ten times the habits, but a screenshot cannot show it.
- Each run was checked by hand against its last screenshot: all four are
  `partial`, because the last screen shows the Read card with its streak
  unchanged, or another card with Read's mark visible only as a dot.

## Example 2: a given goal on the desktop frame

`examples/talkaloud-habit-tracker-desktop/` runs the reading goal at
1280x800 with the goal given, so there is no brainstorm. It still has two
runs: learnability is read from run 2 (3 actions against 4). The mouse path
is used instead of touch; the report lists the same measures.

## Fetching the scripts without the repo

When the repo is not checked out, fetch the files pinned to commit `68b466c`,
never `main`:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/68b466c/skills/talkaloud/scripts/screen.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/68b466c/skills/talkaloud/scripts/run.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/68b466c/skills/talkaloud/scripts/report.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/68b466c/skills/talkaloud/references/tester-brief.md
https://raw.githubusercontent.com/prmichaelsen/creative-skills/68b466c/skills/talkaloud/references/scoring-prompt.md
```

`run.js` finds the two reference files at `../references/` from its own
location, so keep the same folder layout.

## The transcript shape

`transcript.json` is the single source for `report.md`. If you play the
operator yourself (no CLI), write the same shape:

```json
{
  "meta": { "mock": "path", "variation": "label", "size": "phone", "goal": "...",
            "brainstorm": { "file": "../brainstorm.md", "index": 1, "count": 2 },
            "model": "...", "date": "YYYY-MM-DD" },
  "runs": [
    { "id": "r1", "outcome": "done", "actions": 4,
      "verified": "partial", "verifiedNote": "...",
      "steps": [
        { "n": 1, "screen": "screens/r1-01.png",
          "see": "...", "think": "...", "apparent": "", "inferred": "",
          "feeling": "unsure",
          "action": { "type": "tap", "target": "next arrow", "at": [0.86, 0.93] },
          "result": "The screen changed.", "hit": "button \"Next habit\"" }
      ] }
  ],
  "report": {
    "scores": { "frustration": { "score": 3, "step": "1.5", "evidence": "apparent", "why": "..." } },
    "frustrations": [ { "what": "...", "step": "1.5", "severity": 3, "evidence": "apparent" } ],
    "delights": [ { "what": "...", "step": "2.4", "impact": 1, "evidence": "apparent" } ],
    "summary": "..."
  }
}
```

`scores` holds all seven measures (`frustration`, `discoverability`,
`intuition`, `learnability`, `power_user_scaling`, `visual_appeal`,
`delight`). A step cited as `"1.5"` is screen 5 of run 1, which is step 5 in
`runs[0].steps` and the file `screens/r1-05.png`. `outcome` is `done`,
`gave_up`, or `cap`. `meta.brainstorm` is present only when the goal was
picked from a brainstorm; `report.js` needs at least two runs.
