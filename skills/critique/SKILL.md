---
name: critique
description: >
  Give an expert review of an existing design (a mock, a live page, a
  screenshot, or any artifact) against a short list of named heuristics.
  Every finding names the heuristic, the exact element, a severity from 1
  to 4, and a concrete fix. Output is a written Markdown review, not a
  gallery. Use when you want hard comments on a design without running a
  user task.
---

# critique

**Purpose**: Read an existing artifact the way an expert reviewer would and
write down what is wrong with it, measured against named heuristics.
**Category**: Creative / Review

---

## Overview

This skill takes something that already exists and reviews it. It does not
generate alternatives and it does not pretend to be a user. The output is a
Markdown review where every finding has four parts:

1. the **heuristic** it breaks (named, with a source)
2. the **exact element** (a selector and its visible text, not "the header")
3. a **severity** from 1 to 4
4. a **concrete fix** someone could apply and re-check

There is no praise padding. A heuristic with no findings gets one line
saying so, and nothing else.

**critique is not talkaloud.** critique is an expert reading the design
against a checklist; it needs no task. talkaloud is a user attempting a
goal and narrating what happens. A critique can say a button is below the
minimum target size; only a task run can say the user never found it.

**critique is not variations.** It does not propose five new designs. Fixes
are small, local edits to the thing reviewed. If the review shows the
concept is wrong, say so in the comparison and point to `variations` or
`reframe`.

---

## When to Use

- A mock or page exists and you want a hard second opinion before building
  further
- You have several variations and want each one's defects named before
  choosing
- You need an accessibility and touch-target pass with numbers
- Before handing a design to someone else, to find what they will hit first

## Prerequisites

- [ ] An artifact to review: a URL, a file path, or something named in chat
- [ ] Optional but recommended: Node and Playwright, so the artifact can be
  rendered and measured. Without them the review is from source and
  screenshots you were given, and says so.

---

## Steps

### 1. Find the Artifact

Take the subject from the invocation argument
(`/creative:critique <url or path>`), from the most recent message, or from
what the conversation has been working on. It can be:

- a URL (fetch it; render it if a browser is available)
- a path to an HTML file, or a folder holding `index.html`
- a `<mock-gallery>` page such as the output of `variations` (each
  variation is reviewed on its own)
- a screenshot or image path (review what is visible; skip measuring)
- text, a document, or CLI output (review with the heuristics that apply)

Auto-detect which it is. If it is unclear after reading the context, ask one
question and stop:

> "What should I critique? A URL or a file path works."

### 2. Choose the Heuristics

Default for a screen or widget: Nielsen's 10 usability heuristics (N1 to
N10) plus seven accessibility and size checks (A1 to A7). Each is defined,
with its source and how to test it, in
[references/heuristics.md](references/heuristics.md). Read that file before
reviewing.

- For a non-screen artifact (a doc, an API response, CLI output), keep the
  N heuristics that apply and drop the A checks that do not. Say which were
  dropped.
- If the caller names a set ("critique against Laws of UX", "against our
  design system rules"), use that set and cite where it comes from.
- Name the set at the top of the review. Never invent a heuristic; if a
  problem fits none of them, it is not a finding for this skill.

### 3. Inspect the Artifact

Do all of these that the environment allows. The review is only as good as
what was actually looked at.

1. **Read the source** if you have it: markup, styles, scripts.
2. **Render it** at a phone size (390x844) and a desktop size (1280x800)
   and screenshot both. **Look at every screenshot.** Do not review a
   page you have not seen.
3. **Measure it.** Run the bundled script:
   ```bash
   node skills/critique/scripts/measure.js <path or URL> --out measurements.json
   ```
   It reports tap-target sizes, text under 12px, text contrast, form
   control font sizes, controls the keyboard cannot reach, and shared
   control names. For a gallery page it loads each variation alone. It
   needs `playwright` resolvable from the current directory
   (`npm i -D playwright && npx playwright install chromium`). Treat its
   output as measurements; you decide what is a finding.
4. **Use it.** Click through states instead of reviewing only the first
   screen: toggle things, reach the last step, trigger the empty and done
   states. Many serious defects only exist after an interaction.
5. **Compute what the script does not**, such as non-text contrast of
   icons, borders and indicators (A2), by reading the colors from the
   source.

If a step was not possible (no browser, no source), write that in the
review's Method section. Do not report findings you did not verify.

### 4. Write the Findings

One entry per defect, in this shape:

```
### C3. Severity 3. N4 Consistency and standards.
Element: `.card-btn.skip` ("Skip" button, "Journal" card)
Evidence: measured. Both circle buttons compute to rgb(74, 222, 128).
Finding: Once a habit is done, Skip and Done are the same green, so the
screen no longer says which one is on.
Fix: Give Skip a neutral fill in every state; use the green fill only on
Done.
```

Rules:

- **Name the element exactly**: selector plus visible text, or for an image
  the position ("second row, left"). If the same defect repeats, one finding
  lists the count and one example selector.
- **Say how you know**: `measured` (from the script or a computed value),
  `observed` (you saw or triggered it), or `read from source`. Never leave
  it out.
- **Severity** (Nielsen's scale without the 0):

  | Sev | Meaning                                                        |
  |-----|----------------------------------------------------------------|
  | 1   | Cosmetic. Fix if time allows.                                  |
  | 2   | Minor. Slows or annoys; the task still completes.              |
  | 3   | Major. Likely to cause errors or exclude some users.           |
  | 4   | Blocks the task, hides the primary action, or corrupts state.  |

  Severity reflects impact on the person using it, not how easy the fix is.
- **The fix is concrete**: a value, a rule, a rewording, a changed
  behavior. Not "improve contrast" but "change `.streak` color from #bbb to
  #767676 (4.54:1 on white)". When you propose a color, compute its ratio.
- **No praise.** Do not write what works. Do not soften. If a heuristic has
  no findings, the coverage table says "No findings." and that is all.
- **Order by severity**, then by where the element appears on screen.
- Do not report the same root cause twice. Give it one finding and cite it
  from the others.

### 5. Add the Coverage Table

After the findings for each artifact, a table with one row per heuristic
used: the IDs of the findings under it, or `No findings.` This makes
omissions visible: a reader can see that N7 was checked and clean, not
forgotten.

### 6. Compare (Galleries Only)

When the input held several variations, review each one on its own, then end
with a short **Comparison** (at most 8 lines):

- the count of findings at severity 3 and 4 per variation
- defects shared by every variation (these belong to the concept or the
  shared styles, not to one layout)
- which variation has the fewest serious defects and which fixes would
  bring the others level

Rank by defect profile, not taste. Do not recommend a visual style.

### 7. Write the Output

Write the review to:

```
mocks/critique-<slug>/review.md
```

`<slug>` comes from the source: the file or folder name with any skill
prefix removed (`mocks/variations-habit-tracker/index.html` gives
`habit-tracker`), or a short hyphenated label for a URL (under 32 chars).
Also write the script's output next to it as `measurements.json` when you
ran it.

Tell the caller the path, the number of findings by severity, and nothing
else.

### 8. Stop

Do not offer to fix, redesign, or follow up. The skill is complete when the
review is written and the path is stated.

---

## Verification Checklist

- [ ] The heuristic set is named at the top, with a source for each
- [ ] Every finding has a heuristic, an exact element, an evidence tag, a
  severity 1 to 4, and a concrete fix
- [ ] Every color fix has its computed contrast ratio
- [ ] Every screenshot taken was looked at
- [ ] Interactions and end states were exercised, not only the first screen
- [ ] No praise, hedging, or filler in the findings
- [ ] Each heuristic has findings or a `No findings.` row
- [ ] A gallery input ends with a Comparison section
- [ ] The Method section says what could not be done
- [ ] Output is at `mocks/critique-<slug>/review.md`

---

## Examples

See [references/examples.md](references/examples.md) for a complete run on
a five-variation habit tracker, with the review excerpted and the full file
linked.

---

## Best Practices

1. **Measure before you opine.** A number ends an argument that an adjective
   starts.
2. **Trigger the state.** Most severity 4 defects live behind a tap.
3. **One root cause, one finding.** Six identical buttons are one finding.
4. **Fix at the source.** Name the rule or token to change when the defect is
   in shared styles.
5. **Keep the scale honest.** If everything is severity 3, nothing is.

---

## Troubleshooting

**Problem**: `measure.js` says playwright not found.
- **Solution**: `npm i -D playwright && npx playwright install chromium` in
  the working directory, then rerun. If that is impossible, review from
  source and screenshots and state it in Method.

**Problem**: Contrast shows `unknown` for some text.
- **Solution**: The text sits on a gradient or image. Sample the worst spot
  from a screenshot and report it as `observed`.

**Problem**: A gallery page measures as one blob.
- **Solution**: The page has no `<mock-gallery>` element, so it is measured
  whole. That is correct for a normal page.

**Problem**: The artifact is huge.
- **Solution**: Ask which screens matter. Review those, and say which were
  left out.

---

## Notes

- The A checks come from WCAG 2.2 and from suite conventions; each is
  labeled in `references/heuristics.md`. A WCAG level A or AA failure that
  stops someone completing the task is severity 3 or 4; an AAA miss is
  severity 1 or 2.
- critique reads; it does not edit the artifact.

---

**Status**: Production Ready
