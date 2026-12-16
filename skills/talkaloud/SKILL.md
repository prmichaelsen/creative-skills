---
name: talkaloud
description: >
  Give a goal and screenshots of a mock to a fresh agent that has never seen
  the design. It tries to reach the goal, thinks aloud step by step, and
  returns a transcript plus a scored report: frustration, discoverability,
  intuition, learnability, power-user scaling, visual appeal and delight,
  with a rated list of frustrations and a rated list of delights. Use to
  find out whether a stranger can actually use a design, before building it.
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
same goal is then tried a second time, so learnability is measured, not
guessed. Finally the tester scores the experience.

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
- [ ] A goal a real user would have, in plain words (step 2)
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

If the page is a `<mock-gallery>`, one run tests **one variation**: take it
from the request (`variation 3`, or its label). If none is named, ask one
question listing the variations and stop; if you cannot ask, test the first
and say so. To compare variations, run the skill once per variation.

If you cannot tell what to test, ask:

> "Which mock should the tester use (a path or URL), and what should the
> person be trying to do?"

### 2. Write the Goal

The goal is what a person wants, in their words, with no interface in it.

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

Flags: `--runs 1` skips the second run (learnability is then scored from one
run and says so); `--model` picks the tester model; `--max-steps` caps a run.

**The operator never helps.** Do not hint, explain a control, or answer the
tester's questions. The only messages it gets are the screen and the fixed
result line. If a tap missed its target only because of a pointing error
(see the audit note on that step), re-run rather than argue with the result.

**Without the CLI.** If you have a subagent tool, run the tester as a fresh
subagent with `references/tester-brief.md` as its brief and no other context.
Use `scripts/screen.js` for each screen (the cumulative action list as
`--actions`), send it the result lines above, and finish with
`references/scoring-prompt.md`. Write the same `transcript.json` shape that
`run.js` writes (see an example in `examples/talkaloud-habit-tracker/`).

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
on a missing screenshot, a score outside 1 to 5, a missing measure, a cited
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
```

`<slug>` is short, lowercase, hyphenated (under 32 chars), usually the
mock's name plus the variation, e.g. `habit-tracker-v3`.

Tell the caller: the path to `report.md`; whether each run reached the goal
and in how many actions; the three lowest scores; the worst frustration.

### 9. Stop

Do not redesign the mock. Do not average the scores into one number. The
skill is complete when `report.md` is written and the headline is stated.

---

## Scores

All seven are 1 to 5, **5 best for the design** (so for frustration, 5
means none). Each carries a cited step, an evidence tag, and a reason.

| Measure            | 5 means                                      | 1 means                              |
|--------------------|----------------------------------------------|--------------------------------------|
| Frustration        | nothing got in the way                       | would have quit                      |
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
- [ ] The tester was a separate session that saw only the goal and images
- [ ] The operator gave no hints; results were the fixed lines only
- [ ] Each run was checked against its last screenshot (`verified` is set)
- [ ] `report.js` passed with no errors
- [ ] Every score cites a real step and says apparent or inferred
- [ ] The first screen, each last screen, and the worst-frustration screen
  were opened and match the transcript
- [ ] Output is at `mocks/talkaloud-<slug>/`

---

## Examples

See [references/examples.md](references/examples.md) for a complete run
(goal, first screens, scores, and what the report found), and
`examples/talkaloud-habit-tracker/` for the full output.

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
- A run is roughly a dozen tester turns, each with two images. Two runs on
  a phone mock cost a few dollars of tester usage at the default model;
  `--runs 1` halves it.
- Scripts live in `scripts/` (`screen.js`, `run.js`, `report.js`) and need
  Node. Fetch them pinned to a commit, never `main`, when the repo is not
  checked out locally (see `references/examples.md`).

---

**Status**: Production Ready
