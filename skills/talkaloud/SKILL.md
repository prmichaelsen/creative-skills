---
name: talkaloud
description: >
  Give a goal and screenshots of a mock to a fresh agent that has never seen
  the design. It tries to reach the goal, thinks aloud step by step, and
  returns a transcript plus a scored report: frustration, discoverability,
  intuition, learnability, power-user scaling, visual appeal and delight,
  with a rated list of frustrations and a rated list of delights. Use to
  find out whether a stranger can actually use a design, before building it.
  With no goal given, it brainstorms what people would come to the design to
  do and tests the best one to three.
---

# talkaloud

**Purpose**: Find out what happens when someone who has never seen a design
tries to get something done with it, using only what the screen shows.
**Category**: Creative / UX Testing

---

## Overview

A fresh agent is handed a **goal** ("Mark today's reading habit done and see
your streak") and a screenshot of the mock's first screen. It says what it
sees, what it expects, and what it would do next. The skill carries out that
action on the mock and captures the screen the tester would get, then asks
again, until the tester says it is done, gives up, or hits the step cap. The
same goal is then tried a second time, always: learnability is measured from
the second run, never guessed from the first. Finally the tester scores the
experience.

What makes it worth running:

- **The tester is blind to the source.** It is a separate agent session that
  can open the screenshots it is handed and nothing else. It cannot read the
  HTML, the design notes, or this conversation, so "discoverable" means
  something.
- **It acts, it does not review.** Every step is a move: tap here, swipe
  there. When a move does nothing, the tester is told only "Nothing visibly
  happened", as a person would find out.
- **Evidence is labelled.** Each claim is either *apparent* (on a screen) or
  *inferred* (assumed from how apps usually work). The report keeps them
  apart so you know what to check with a real person.

**talkaloud is not critique.** critique is an expert checking a design
against heuristics; it needs no task and can measure tap targets. talkaloud
is a stranger attempting a goal; it can say the user never found the
control, and it cannot measure anything. They find different problems; use
both on a design that matters.

---

## When to Use

- A mock exists (one variation from `variations`, a `restyle` or `reframe`
  output, a hand-made page) and you want to know if it can be used cold
- Choosing between variations: run the same goal on each and compare
- Before building: find the step where people will stall
- After a change: re-run the same goal and see whether the score moved

## Prerequisites

- [ ] A mock to test: a URL or an HTML file (or a `<mock-gallery>` page
  plus the variation to test)
- [ ] A goal a real user would have, in plain words (step 2), or nothing:
  with no goal, step 2 brainstorms them
- [ ] Node, Playwright with Chromium, and the `claude` CLI signed in, for
  `scripts/run.js`. If your host has a subagent tool instead of the CLI, you
  can play the operator yourself with the same files (step 4, "Without the
  CLI").

---

## Steps

### 1. Find the Mock

Take it from the invocation (`/creative:talkaloud <url or path> <goal>`), from
the most recent message, or from the last output in the conversation (for
example `mocks/variations-<slug>/index.html`). A URL is fetched; a path is an
HTML file or a folder holding `index.html`. Auto-detect which it is.

If the page is a `<mock-gallery>`, one test covers **one variation**: take it
from the request (`variation 3`, or its label). If none is named, ask one
question listing the variations and stop; if you cannot ask, test the first
and say so. To compare variations, run the skill once per variation.

If you cannot tell what to test, ask:

> "Which mock should the tester use (a path or URL), and what should the
> person be trying to do?"

### 2. Get the Goal

**If the caller gave a goal, use it, skip brainstorm, and go to the rules
below.** If none was given, brainstorm one first.

**No goal given: brainstorm.** Run the brainstorm skill on the mock with the
framing:

> tasks a real user would come to <the mock> to do

Invoke `/creative:brainstorm` when it is installed. If it is not (a
single-skill install via `npx skills add`), follow a short inline version of
the same shape: five orthogonal categories of five ideas each (for example
angles such as the daily task, looking back, recovering from a mistake,
changing the setup, and things outside the main flow, but choose the five
the mock calls for), plus five A -> B -> C chains where the landing idea C is
a task. 30 ideas in all, each one a goal in a user's words.

From the 30, **pick 1 to 3 goals** (default 1 if the caller named no count,
the caller can override) that give the best experiences with a splash of
diversity: prefer a goal the mock is built to answer, and make the picks
differ in kind (for example an everyday task and a recovery from a mistake,
not two everyday tasks). The categories above are illustrations, not a menu;
the brainstorm decides. Save the whole brainstorm as `brainstorm.md` next to
the output with each pick marked (`**[picked 1]**`, `**[picked 2]**` after
the idea) and a short Pick paragraph saying why. Each report says its goal
came from `brainstorm.md` (`--brainstorm` and `--pick`, step 4), so the
caller can see what was chosen from. With more than one pick, run steps 3 to
7 once per goal.

**The rules for any goal**, given or picked. The goal is what a person wants,
in their words, with no interface in it.

- Good: "Mark today's reading habit done and see your streak."
- Bad: "Tap the Read checkbox." It names the control, so nothing is tested.
- Bad: "Explore the app." It has no end, so nothing can fail.

A goal has one visible end state. If the request names a vague goal, narrow
it to the most common real task and say which you chose. Do not describe the
mock to the tester, and do not name its screens or controls.

### 3. Pick the Size

Phone (390x844) is the default. Use desktop (1280x800) when the request says
so or the mock is clearly a desktop surface. One size per run.

### 4. Run the Tester

Check the environment, then run:

```bash
node -v && claude --version
npm i -D playwright && npx playwright install chromium   # once
node skills/talkaloud/scripts/run.js <mock> --variation <n|label> \
  --goal "<goal>" --size phone --out mocks/talkaloud-<slug>
```

For a goal picked from a brainstorm, add `--brainstorm brainstorm.md --pick
<i>/<n>` (goal i of the n picked). With several goals, give each its own
folder, `--out mocks/talkaloud-<slug>/<goal-slug>`, and use `--brainstorm
../brainstorm.md`, so the link in each report reaches the shared file.

`run.js` does the whole loop:

1. Opens the mock alone at the chosen size and screenshots the first screen.
2. Starts the tester: a separate `claude -p` session in an empty temp
   directory with only the Read tool (no shell, no source, no settings),
   using `references/tester-brief.md` as its system prompt.
3. Hands the tester two files: the clean screen, and a copy with a labelled
   grid so it can point (the grid is for pointing; looks are judged from the
   clean one).
4. Reads its JSON answer (what it sees, thinks, feels, and the action),
   replays the action list from the start with `scripts/screen.js`, and
   sends back the new screen with "The screen changed" or "Nothing visibly
   happened".
5. Stops at `done`, `give_up`, or `--max-steps` (default 12), then repeats
   for run 2 in the same tester session (it remembers run 1, as a person
   would), then asks for the scores with `references/scoring-prompt.md`.

**Run 2 is required.** The same tester tries the same goal a second time,
even if run 1 ended in a give-up, because learnability is read off the
difference between the two runs. `run.js` refuses `--runs` below 2 and
`report.js` refuses a transcript with one run. A report that says "I only
did one run" has not measured learnability.

Flags: `--runs` is 2 or more; `--model` picks the tester model;
`--max-steps` caps a run.

**The operator never helps.** Do not hint, explain a control, or answer the
tester's questions. The only messages it gets are the screen and the fixed
result line. If a tap missed its target only because of a pointing error
(see the audit note on that step), re-run rather than argue with the result.

**Without the CLI.** If you have a subagent tool, run the tester as a fresh
subagent with `references/tester-brief.md` as its brief and no other context.
Use `scripts/screen.js` for each screen (the cumulative action list as
`--actions`), send it the result lines above, run the goal a second time in
the same subagent after run 1, and finish with
`references/scoring-prompt.md`. Write the same `transcript.json` shape that
`run.js` writes (see an example in
`examples/talkaloud-habit-tracker/mark-reading-done/`).

### 5. Check Each Run Against Its Last Screen

The tester's "done" is a claim. Open the last screenshot of each run
yourself and decide whether the goal's end state is really on screen. In
`transcript.json`, set `runs[i].verified` to `"yes"`, `"no"`, or `"partial"`
and add a short `verifiedNote`. A tester that stops at the wrong screen has
still told you something, but it is a different finding from success.

### 6. Build the Report

```bash
node skills/talkaloud/scripts/report.js mocks/talkaloud-<slug>/transcript.json
```

`report.js` checks the transcript and writes `report.md` beside it. It fails
on fewer than two runs, a missing screenshot, a score outside 1 to 5, a missing measure, a cited
step that does not exist, or an evidence tag that is not `apparent` or
`inferred`. A run not yet checked against its last screen is a warning.

The report holds: the result per run, the seven scores with a cited step and
an evidence tag, frustrations sorted by severity, delights sorted by impact,
and the full step-by-step transcript with the screenshot for each step.

### 7. Look at It

Open at least the first screen, each run's last screen, and the screen of the
top frustration. Confirm they show what the transcript says. Read the report
once as the person who made the mock: does each frustration point at a
screen and a control you can change? If a finding is only "inferred", say so
when you pass it on.

### 8. Write the Output

```
mocks/talkaloud-<slug>/
  report.md
  transcript.json
  screens/            (r1-01.png, r1-02.png, ... r2-01.png, ...)
  brainstorm.md       (only when no goal was given)
```

With several picked goals, `brainstorm.md` stays at the top and each goal
gets a folder of its own holding `report.md`, `transcript.json` and
`screens/`:

```
mocks/talkaloud-<slug>/
  brainstorm.md
  <goal-slug>/        (report.md, transcript.json, screens/)
  <goal-slug>/
```

The output folder holds these files and nothing else. talkaloud builds
nothing, so there is no build folder to leave behind; if you ever have to
build or bundle a mock to get a page to test (a framework project into one
HTML file), do it in a temporary directory outside the output folder, or
delete `node_modules` and the build folder afterwards. Only the files above
are kept.

`<slug>` is short, lowercase, hyphenated (under 32 chars), usually the
mock's name plus the variation, e.g. `habit-tracker-v3`.

Tell the caller: the path to `report.md` (one per goal); whether each run
reached the goal and in how many actions; the three worst scores; the worst
frustration. When the goal was picked, name the picks and the path to
`brainstorm.md`.

### 9. Stop

`check-render.js` does not apply to talkaloud's output: the report is
Markdown, and the mock under test is the caller's, not this skill's. If the
caller wants the mock itself checked, run `node resources/check-render.js
--strict <mock>` on it before the test: tap targets under 44x44, text
controls under 16px and instructional captions are things the tester cannot
measure. Fix the mock first, or say in the hand-off that the test ran on a
mock that fails the check.

Do not redesign the mock. Do not average the scores into one number. The
skill is complete when `report.md` is written and the headline is stated.

---

## Scores

All seven are 1 to 5. Six read **5 best for the design**. **Frustration reads
the other way, 5 worst**, so it matches the severity of each item in the
frustrations list (5 = would give up). The report labels it in the table
header: "Frustration (5 = would give up)". Each score carries a cited step,
an evidence tag, and a reason.

| Measure            | 5 means                                      | 1 means                              |
|--------------------|----------------------------------------------|--------------------------------------|
| Frustration        | would have quit (worst)                      | nothing got in the way (best)        |
| Discoverability    | what was needed was in plain view            | could not find the way               |
| Intuition          | every control did what it looked like        | surprised again and again            |
| Learnability       | second run quick and sure                    | second run as lost as the first      |
| Power-user scaling | would keep working at 10x the data, daily    | clearly would not                    |
| Visual appeal      | a pleasure to look at                        | off-putting or hard to read          |
| Delight            | would tell someone                           | none                                 |

Frustrations are rated 1 to 5 for how badly they got in the way (5 = would
give up). Delights are rated 1 to 5 for impact (5 = would tell someone), and
the list may be empty. Power-user scaling is mostly *inferred*: a screenshot
shows one state, so the tester reasons from what it can see.

---

## Verification Checklist

- [ ] The mock, and the variation if it is a gallery, were named or asked for
- [ ] The goal states an outcome and names no control or screen
- [ ] With no goal given, `brainstorm.md` was saved with the 1 to 3 picks
  marked, and each report names it as its goal source
- [ ] Each goal was tried twice by the same tester (two runs in the
  transcript); learnability comes from run 2
- [ ] Frustration is labelled "5 = would give up" in the report, the same
  direction as the severity list
- [ ] The tester was a separate session that saw only the goal and images
- [ ] The operator gave no hints; results were the fixed lines only
- [ ] Each run was checked against its last screenshot (`verified` is set)
- [ ] `report.js` passed with no errors
- [ ] Every score cites a real step and says apparent or inferred
- [ ] The first screen, each last screen, and the worst-frustration screen
  were opened and match the transcript
- [ ] Output is at `mocks/talkaloud-<slug>/` and holds only the files in
  step 8 (no `node_modules`, no build folder)

---

## Examples

See [references/examples.md](references/examples.md) for a complete run
(goal, first screens, scores, and what the report found), and
`examples/talkaloud-habit-tracker/` for the full output (the brainstorm and
one folder per picked goal).

---

## Best Practices

1. **One goal, one end state.** A goal with two outcomes tests two things
   and blurs both. Run the skill twice.
2. **Write the goal before looking at the mock** when you can, so it is not
   shaped by what the design happens to offer.
3. **Run the same goal on every variation** you are choosing between. The
   same words, the same size, the same step cap.
4. **Distrust a perfect score.** Five on everything usually means a goal too
   easy to test anything. Pick the task a new user is most likely to fumble.
5. **Treat "inferred" as a question.** The tester guessing a swipe works is
   an assumption to check, not a finding.
6. **Read the transcript, not just the scores.** The scores point; the
   steps show where the person actually stopped believing the screen.

---

## Troubleshooting

**Problem**: `playwright not found`.
- **Solution**: `npm i -D playwright && npx playwright install chromium`
  from the directory you run the scripts in.

**Problem**: "this page is a gallery; pass --variation".
- **Solution**: Name the variation by number or label, as in step 1.

**Problem**: The tester keeps tapping the wrong place.
- **Solution**: Check the audit line on the step ("the tap landed on ...").
  A pointing miss on a small target is the tester's aim, not the design:
  re-run, or use a stronger `--model`. If it misses a large, obvious target,
  that is a finding.

**Problem**: The tester returned text instead of JSON twice.
- **Solution**: `run.js` stops. Re-run; if it repeats, check that
  `references/tester-brief.md` was not edited.

**Problem**: `claude` is not available.
- **Solution**: Use the subagent route in step 4, or ask the caller to run
  the loop where the CLI exists.

---

## Notes

- This version is **screenshots only**. The tester never drives a live page;
  the skill performs its stated action and shows the result. A mode where
  the tester drives a real browser is not part of this skill.
- A mock can only answer what it implements. Where a control does nothing,
  the tester is told so; where a state was never built, the tester cannot
  know it, and the report says the mock did not show it.
- Screenshots of other artifacts work too: an onboarding doc, a CLI
  tutorial rendered as a page, an API reference. The goal and the loop are
  the same.
- A run is roughly a dozen tester turns, each with two images. The two
  required runs on a phone mock cost a few dollars of tester usage at the
  default model, and each picked goal costs that again.
- Scripts live in `scripts/` (`screen.js`, `run.js`, `report.js`) and need
  Node. Fetch them pinned to a commit, never `main`, when the repo is not
  checked out locally (see `references/examples.md`).

---

**Status**: Production Ready
