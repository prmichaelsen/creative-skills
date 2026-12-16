# talkaloud examples

## Example 1: one variation, phone, two runs

**Mock**: the "Swipe cards" variation (variation 3) of the habit-tracker
gallery in `examples/variations-habit-tracker/index.html`: one habit per
card, Skip and Done buttons, previous and next arrows, progress dots.

**Goal** (as given to the tester, and nothing else about the app):

> Mark today's reading habit done and see your streak.

**Command**:

```bash
node skills/talkaloud/scripts/run.js examples/variations-habit-tracker/index.html \
  --variation 3 --size phone \
  --goal "Mark today's reading habit done and see your streak." \
  --out examples/talkaloud-habit-tracker
# then set runs[i].verified in transcript.json after looking at each last screen
node skills/talkaloud/scripts/report.js examples/talkaloud-habit-tracker/transcript.json
```

**What happened** (full output in
`examples/talkaloud-habit-tracker/report.md`):

- The first screen is the Meditate card. The tester wanted reading, saw
  the next arrow, and paged twice to the Read card. It judged this
  discoverability 3: the way was findable, but nothing said where Read was.
- It tapped Done. The card moved on to Exercise by itself. The tester did
  not know whether the tap counted, went back, and found Read green with
  both Skip and Done filled green and the streak still at 7d. It stopped
  there: marked, probably, but not confirmed.
- Run 2 went straight to the third card and tapped Done: 3 actions
  against 4 (it did not go back). Learnability 4.
- Frustrations, worst first: the streak did not change and nothing
  confirmed the tap (severity 3); the Read card shows a person icon and
  Exercise a warning triangle, which do not match the habits (2); the
  auto-advance hid the result of the tap (2).
- One delight, impact 1: the progress dots turn green as habits are
  marked.

**What the run could and could not tell**:

- It could tell that a stranger finds Read by paging, that the card gives
  no confirmation, and that "both buttons green" is ambiguous.
- It could not say whether a swipe works. The variation is named "Swipe
  cards"; the tester never tried to swipe because nothing on the screen
  invites it. That is itself the finding to check: the label promises a
  gesture the screen does not suggest.
- Power-user scaling (2) is marked `inferred`: one card at a time with
  arrows is slow at ten times the habits, but a screenshot cannot show it.
- Each run was checked by hand against its last screenshot: both
  `partial`. Run 1 ended on a Read card with the streak visible but not
  increased; run 2 ended on the Exercise card, with Read's check shown only
  as a dot.

## Example 2: the same goal on the desktop frame

`examples/talkaloud-habit-tracker-desktop/` runs the same goal at 1280x800
with one run (`--runs 1`). The mouse path is used instead of touch; the
report lists the same measures. With one run, learnability is scored from
what the first run taught the tester and the report says so.

## Fetching the scripts without the repo

When the repo is not checked out, fetch the files pinned to commit `3847853`,
never `main`:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/3847853/skills/talkaloud/scripts/screen.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/3847853/skills/talkaloud/scripts/run.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/3847853/skills/talkaloud/scripts/report.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/3847853/skills/talkaloud/references/tester-brief.md
https://raw.githubusercontent.com/prmichaelsen/creative-skills/3847853/skills/talkaloud/references/scoring-prompt.md
```

`run.js` finds the two reference files at `../references/` from its own
location, so keep the same folder layout.

## The transcript shape

`transcript.json` is the single source for `report.md`. If you play the
operator yourself (no CLI), write the same shape:

```json
{
  "meta": { "mock": "path", "variation": "label", "size": "phone", "goal": "...",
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
`gave_up`, or `cap`.
