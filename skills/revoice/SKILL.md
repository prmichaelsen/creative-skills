---
name: revoice
description: >
  Given existing copy-bearing material (a web page, a UI mock, an email, a
  document), rewrite every piece of its copy in 10 different voices, layout
  unchanged, and show the 10 whole-page versions in a gallery so you can
  compare how each one feels. Use when the words are the open question: tone,
  personality, register, brand voice.
---

# revoice

**Purpose**: Take one existing thing that has words on it and produce 10
versions where every string is rewritten in one voice per version, with the
layout left exactly as it was, shown side by side in a gallery.
**Category**: Creative / Copy

---

## Overview

The same layout reads very differently as an airline captain, a fussy
grandmother or a telegram. Picking a voice from a description of it is hard;
picking one from ten finished pages is easy. This skill lists every string in
the source as a named field, derives 10 distinct voices, rewrites the whole
set of fields once per voice, and renders each version in the
`<mock-gallery>` component with desktop (1280x800) and mobile (390x844)
frames. The voice label appears in the gallery switcher only, never on the
page.

It works on anything made of copy over a fixed structure: a landing page, an
app screen, a transactional email, a docs page, an onboarding flow. The
gallery output is built for HTML, so a non-HTML source (a plain document, a
text email) is first put into a plain reading layout and rendered that way;
say so when it happens.

**Whole pages, not fields.** Every field is rewritten together, in one voice,
for each version. There is no per-field picker and no field-by-field
comparison table: the point is to feel a voice across the whole page, which a
table of isolated strings cannot give.

**The voices are derived, not improvised.** Asking for "10 voices" produces
ten shades of friendly. Step 3 uses the brainstorm skill's shape (five
orthogonal categories, five A -> B -> C chains) to force ten voices that
actually differ.

---

## When to Use

- The layout is settled and the open question is how it should sound
- Choosing a brand voice or tone for a product, page, email or doc
- A draft reads as generic and you want to see what a stronger voice would do
- Testing how far a voice can go before it stops serving the reader

Use `restyle` when the visual style is the open question, and `variations`
when the layout is. Revoice never touches either.

## Prerequisites

- [ ] An existing source with copy on it: a URL, a file path, or something in
  the conversation. The skill needs its markup, so a screenshot alone is not
  enough (ask for the HTML)
- [ ] The source's facts are settled. Voices change how it is said, never
  what is claimed (prices, limits, dates and names stay correct)

---

## Steps

### 1. Read the Source

Find the source in this order: the invocation argument
(`/creative:revoice <url or path>`), the most recent message in the
conversation, attached or recently written files. A URL and a file path are
auto-detected: a string starting with `http://` or `https://` is a URL (fetch
the HTML), anything else that exists on disk is a path (read it).

If nothing clear turns up, or two candidates fit, ask one question and stop:

> "Which page, mock or file should I rewrite in ten voices? A URL or a file
> path both work."

If the page builds its text with a script after load, fetch the rendered
page with a browser (Playwright is already needed for step 6) instead of the
raw HTML, so the fields are the ones a reader sees.

### 2. List Every String as a Named Field

Read the whole source and write down every piece of copy a reader can see or
hear, as a named field. Include headings, body text, buttons, links, labels,
placeholders, empty states, error messages, and any text in an attribute
(`placeholder`, `aria-label`, `title`, `alt`). Skip code, class names, URLs
and hidden developer text.

| Field            | Role        | Original                                   |
|------------------|-------------|--------------------------------------------|
| `hero.title`     | heading     | Never forget to water a plant again        |
| `hero.cta`       | button      | Start free                                 |
| `signup.label`   | label       | Email address                              |
| `signup.placeholder` | placeholder | you@example.com                        |
| `signup.error`   | error       | That email doesn't look right. ...         |
| `garden.empty.title` | empty state | No plants yet                          |

Rules:
- One field per place a string appears. "Start free" in the hero and in the
  pricing card are two fields, so a voice can word them differently.
- Group keys by section (`hero.`, `signup.`, `footer.`). Keys use letters,
  digits and dots only.
- The product name, people's names and other proper nouns are not fields:
  they stay. The same goes for numbers that carry meaning (a price amount, a
  limit). A voice may spell them out ("Four dollars a month") but must not
  change them.
- Copy that is only reachable through a script (an error shown after a
  click) must exist in the markup first. Move it into a `hidden` element that
  the script reveals, so it becomes a field and the layout keeps it. Do not
  leave strings inside script text.
- Output the table to the caller before going on, so a missed string can be
  added.

### 3. Derive Ten Voices

Five voices come from the brainstorm skill's **five orthogonal categories**,
five from its **A -> B -> C chains**. Write the derivation down; do not
simply list ten styles.

**Voices 1 to 5: five orthogonal categories.** Pick five *dimensions along
which a voice can differ*, no two the same dimension, then take the one most
distinct voice from each. Good dimensions:

| Dimension              | Asks                          | Example voice        |
|------------------------|-------------------------------|----------------------|
| Who is speaking        | what role or job              | Airline captain      |
| Emotional temperature  | how warm, calm, urgent        | Meditation guide     |
| Era and medium         | when and through what channel | 1950s radio announcer|
| Sentence mechanics     | rhythm, length, punctuation   | Telegram             |
| Relationship to reader | peer, parent, servant, rival  | Fussy grandmother    |

Other dimensions to use when these do not fit the subject: formality,
humour, how much is promised, how much jargon, point of view.

**Voices 6 to 10: five A -> B -> C chains.** Start from the subject (what
the page is about), take **A**, a direct association; **B**, an association
from A that is *not* a direct association of the subject (this is the leap);
**C**, an association from B. C is a voice. Example for a plant reminder
page:

```
plant reminder -> watering can -> cloud -> weather forecaster
plant reminder -> alarm clock -> snooze button -> sleepy roommate
plant reminder -> fern -> dinosaur -> museum docent
plant reminder -> leaf -> autumn -> wistful poet
plant reminder -> commitment -> wedding -> wedding vows
```

Rules:
- Ten voices that a reader can tell apart from one sentence each. If two
  would produce similar copy (a ranger and a docent), replace one.
- Every voice must still be able to say the page's job. A voice that cannot
  carry an error message or a price is the wrong voice, not a hard test.
- Do not pick a voice that mocks a group of people or imitates a real
  living person. Roles, eras, moods and devices are the material.
- Label each voice with two to four words. The label appears in the gallery
  switcher only.

Output the derivation table (number, label, category or chain) to the caller
before writing the copy.

### 4. Write the Copy, One File per Voice

For each voice, write a JSON file that holds a value for **every** field:

```json
{
  "_voice": "Airline captain",
  "_origin": "Category A, who is speaking",
  "hero.title": "Cleared for watering. No plant left behind.",
  "hero.cta": "Begin boarding",
  "signup.error": "We are unable to read that email address. Please check it and try again."
}
```

Files are `copy/voices/NN-<slug>.json`, numbered 01 to 10 in the order of the
derivation table (categories first, then chains). Keys starting with `_` are
metadata and are never rendered.

Rules for the copy:
- Plain text only: no HTML, no `{{`. Values are escaped when rendered.
- Rewrite every field. A neutral word may stay when the voice has no better
  one ("Privacy"), but a voice that leaves much of the page as it was has not
  changed the feel. Rewrite headings, buttons, empty states and errors
  hardest: they carry the most voice.
- Keep each field doing its job. A button still says what the button does, an
  error still says what went wrong and how to fix it, a label still names the
  input.
- Facts stay true: amounts, limits, dates, names.
- Length may change. Longer copy is allowed to reflow the layout, and the
  reflow is part of what the gallery shows. Do not edit the layout to
  absorb it.
- Stay inside the voice for the whole page, including the placeholder and the
  footer.

### 5. Build the Gallery

#### 5a. Make the skeleton

Turn the source into a fragment (`copy/skeleton.html`) with every field's
string replaced by `{{field.key}}`, including inside attributes
(`placeholder="{{signup.placeholder}}"`). The fragment is the source's
`<style>`, its body markup and its `<script>`, with no `<html>`, `<head>` or
`<body>` (the gallery supplies the shell). Layout, styles and script are the
source's, unchanged: that is what keeps the layout identical across voices.
Also write `copy/fields.json`:

```json
{ "hero.title": { "role": "heading", "original": "Never forget ..." } }
```

Then check the copy before rendering anything:

```bash
node skills/revoice/scripts/check-copy.js mocks/revoice-<slug>/copy source.html
```

It fails on a skeleton slot with no field (or the reverse), a voice with a
missing, empty or unknown field, markup in a value, a voice that leaves more
than 40% of the page as the original, two voices that share half their
values, and original text still sitting in the skeleton. It warns on every
unchanged field. Fix everything it fails on.

#### 5b. Choose the runtime

```bash
node -v && npm -v
```

**Node available: React + Vite (singlefile). Use it whenever `node -v`
succeeds.** Make a small Vite project with `vite-plugin-singlefile`. The
entry file imports `mock-gallery.js` and `mock-gallery.css`, imports
`skeleton.html?raw` and `fields.json`, reads the voices with
`import.meta.glob('./voices/*.json', { eager: true, import: 'default' })`,
fills every `{{slot}}` of the skeleton from each voice (HTML-escaping the
value and **throwing on a missing key**, so a half-written voice cannot
ship), and renders `<mock-gallery>` once with one
`<template data-label="<voice label>" dangerouslySetInnerHTML>` per voice.
**Build in a temporary directory outside the output folder** (for example
one from `mktemp -d`), run `npm run build` there, and copy `dist/index.html`
to `mocks/revoice-<slug>/index.html`. If you built inside the output folder
by mistake, delete `node_modules`, `dist` and the rest of the project after
copying the final `index.html`. A complete project is in
`examples/revoice-plant-reminders/app/` (see `src/main.jsx`), and
`resources/MOCK-GALLERY.md` (React / Vite output) has the two React rules.

**Node not available: vanilla HTML.** Write one `index.html` by hand. Each
voice is a `<template data-label="...">` holding the skeleton with that
voice's values written in. `check-copy.js` and the render checks need Node,
so say that they did not run, compare every voice with the fields table by
hand, and open the file in a browser.

Both paths produce the same output. Never wrap a voice in
`<script type="text/x-variation">`; the first inner `</script>` cuts it off
and the page renders as an empty shell.

#### 5c. Provide the gallery files

If the repo is checked out locally, copy `resources/mock-gallery.js` and
`resources/mock-gallery.css` unedited. Otherwise fetch them from the pinned
commit:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/mock-gallery.css
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/check-render.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/e16e1a6/skills/revoice/scripts/check-copy.js
```

The first three are pinned to commit `309e1eb` (the gallery and
`check-render.js`, including its tap-target, font-size and caption checks),
the last to `e16e1a6` (`check-copy.js`). The installed plugin directory
counts as a local copy of the gallery files. Prefer a release
tag over a commit once one exists. Never use `main`: it can
change and would alter an existing install silently.

#### 5d. Rules that hold for every voice

The skeleton carries them, so they are checked once:
- The mock contains only the source's UI: no notes, voice descriptions or
  narrative inside the page. The label lives in the switcher.
- Form controls and text buttons 16px or larger
- Icons are SVG or Lucide, never emoji or unicode symbols
- Tap targets on mobile at least 44x44px **whatever the copy length**: a
  link or button sized by its text shrinks when a voice writes one short
  word ("Rules", "Go") and grows when another writes a sentence. Give every
  tap target a `min-width: 44px` and `min-height: 44px` (centre the label)
  in the skeleton, so no voice can push it under 44x44. Check the shortest
  and the longest value of each link and button label.
- No instructional captions in the page ("Tap a card to log it"); the mock
  contains the source's copy only
- No external fetches, no `localStorage`, no cross-frame communication

If the source breaks one of the size rules, a min-width or min-height on the
target in the skeleton is a sizing fix, not a layout change: apply it and
say so in the report. Anything else the source breaks stays as it is;
revoice changes copy, not the layout.

### 6. Verify

```bash
npm i -D playwright && npx playwright install chromium   # once
node resources/check-render.js --strict mocks/revoice-<slug>/index.html
```

`check-render.js` opens the gallery at 390x844 and 1280x800 and fails on a
page error or an empty or truncated frame. It also fails on a tap target
under 44x44 or a text control under 16px, in any voice, and with `--strict`
a warning (such as a how-to caption) fails too. Run it with `--strict`, fix
the skeleton (not the voice's meaning) and rebuild until every voice passes;
do not skip the quality checks to get a pass. Then:

1. Screenshot each voice at both sizes and **look at every image**. Each must
   show the whole page in that voice, with its own copy.
2. Submit the form (or trigger the error or empty state) in at least two
   voices and look at that too: error copy is the easiest to leave unrewritten.
3. Check that the longer voices reflow rather than break: no horizontal
   scroll at 390 wide, no clipped buttons.

For a repeatable test, `examples/revoice-plant-reminders/tests/revoice-render.spec.js`
checks, per voice and in gallery and full screen: every field is present, an
original string is gone unless the voice kept it, the label is not on the
page, the layout (element sequence) is identical across voices, there is no
horizontal overflow, the error state shows the voice's error copy, and form
controls are 16px or larger.

### 7. Write the Output

```
mocks/revoice-<slug>/index.html          the gallery
mocks/revoice-<slug>/mock-gallery.js     (omit when inlined)
mocks/revoice-<slug>/mock-gallery.css    (omit when inlined)
mocks/revoice-<slug>/copy/               skeleton, fields.json, voices/*.json
```

Nothing else: no `node_modules`, no `dist`, no Vite project, no
screenshots. If you made any of those inside the folder, remove them now.

`<slug>` is a short, hyphenated, lowercase label of the source (under 32
characters). The `copy/` folder is the real deliverable: when a voice is
picked, its JSON file is the finished copy to put into the source.

Tell the caller the path to open ("Open in a browser. No server required."),
the runtime path used, and print the voice table.

### 8. Stop

Output the field count, the voice derivation table and the path to
`index.html`. Do not rank the voices or recommend one. Do not propose
follow-ups. The skill is complete when the file is written and the path is
stated.

---

## Verification Checklist

- [ ] The source was found (or one question was asked first)
- [ ] Every visible string is a named field; no copy is left in script text
- [ ] Ten voices: five from five different dimensions, five from A -> B -> C
  chains, each distinguishable from the others
- [ ] Each voice file has every field; `check-copy.js` passes
- [ ] The layout, styles and script are the source's, identical in every
  voice; the voice label is in the switcher only
- [ ] Facts (amounts, limits, names) are unchanged in every voice
- [ ] Every voice is a `<template data-label>` (no `x-variation` wrapper)
- [ ] `check-render.js --strict` passes at 390x844 and 1280x800, every voice
- [ ] Every link and button label has `min-width` and `min-height` of 44px in
  the skeleton, so short or long copy cannot shrink a tap target
- [ ] The page has no instructional captions
- [ ] The build ran outside the output folder; the folder holds only
  `index.html`, `copy/` and (if not inlined) the gallery files
- [ ] Every voice screenshot was viewed; error and empty states were viewed
  in at least two voices
- [ ] Runtime matched the machine: React + Vite when Node is available
- [ ] No horizontal overflow at 390 wide
- [ ] Gallery files pinned to a commit or tag, not `main`
- [ ] Output is at `mocks/revoice-<slug>/index.html` with `copy/` beside it

---

## Examples

See [references/examples.md](references/examples.md) for a complete run: a
plant-reminder landing page rewritten in ten voices, with the field table,
the derivation and the verification.

---

## Best Practices

1. **Derive the voices before writing any copy.** Ten voices decided one at a
   time drift toward the same friendly register.
2. **Rewrite errors and empty states first.** If a voice works there, the
   rest of the page is easy; if it falls apart there, it is the wrong voice.
3. **Let voices be extreme.** A voice at 60% strength reads as a slightly odd
   default. The gallery is for finding the edge; dial back after picking.
4. **Keep the job of each string.** A voice that makes the button unclear has
   lost the contest, however well it sounds.
5. **Do not fix the reflow.** A voice that needs three lines where the source
   had one is information about that voice.
6. **Re-run `check-copy.js` after every edit** to a voice file.

---

## Troubleshooting

**Problem**: Two voices read alike.
- **Solution**: Replace one. Check whether both come from the same
  dimension; the five category voices must each come from a different one.

**Problem**: The build throws `voice "X" is missing field Y`.
- **Solution**: Add the field to that voice's JSON. This is the check doing
  its job.

**Problem**: A string shows the same in every voice.
- **Solution**: It is probably in script text or was never made a field. Move
  it into the markup, add the field and rebuild.

**Problem**: A frame is blank or only shows a header.
- **Solution**: Run `check-render.js`. Confirm each voice is a
  `<template data-label>` and that React uses `dangerouslySetInnerHTML`.

**Problem**: The source is a plain document or text email, not HTML.
- **Solution**: Put it in a plain reading layout (one column, readable type)
  as the skeleton, treating each paragraph and heading as a field.

---

## Notes

- Revoice generalizes beyond UI. Anything made of copy over a fixed
  structure works: emails, docs, landing pages, in-app text. The gallery is
  how the versions are shown; the `copy/` folder is what carries over.
- The gallery component lives in `resources/`. Never edit it in an output
  directory; edits diverge across installs.
- For ideas about *what* to say, use `brainstorm`. Revoice only changes how
  a settled message sounds.

---

**Status**: Production Ready
