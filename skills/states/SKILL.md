---
name: states
description: >
  Given an existing mock or component (a URL or a file path), show it in
  every state (empty, loading, error, full) and under stress (long words,
  long copy, long input, many items, odd content, narrow width) plus cases
  brainstormed for the component's own domain, one case per gallery entry,
  in desktop and mobile frames. Use to find where a design breaks before
  real data does it for you.
---

# states

**Purpose**: Take an existing mock or component and render it in every
state it can be in, plus the cases that break layouts. Each case is one
entry in a `<mock-gallery>`, shown in desktop (1280x800) and mobile
(390x844) frames.
**Category**: Creative / UI Mocks

---

## Overview

A mock is usually drawn with the happy-path data: three items, short names,
every image present. Real data is longer, stranger, and sometimes missing.
This skill supplies that data. It does not make the design survive it. The
point is to show where the existing design breaks, so the caller sees the
failures while changing them is still cheap.

Three groups of cases:

- **States**: empty, loading, error, full.
- **Stress cases**: long words, long copy, long input, many items, odd
  content, narrow width. A fixed checklist; the exact strings are in
  [references/cases.md](references/cases.md). Every caller gets all of
  them that apply.
- **Domain cases**: 3 to 5 more, found by running a brainstorm on "ways
  real data for this component could be extreme, missing, or malformed"
  (step 5). They are added to the fixed checklist, never in place of it.
  A habit tracker gets a 9,999-day streak; a reading list gets a book with
  no author.

One component, many cases. The component is ported once into a function of
a model (its data and status), and each gallery entry mounts it with a
different model. Cases differ only in data, so a difference in how they
render is a difference in how the design handles that data.

This skill takes an existing design. To explore new designs from an idea,
use `variations`; to change the look of an existing one, use `restyle`.

---

## When to Use

- A mock looks right with sample data and the caller wants to know whether
  it holds up with real data
- Before handing a mock to an engineer or a design review
- After a restyle or reframe, to check the new design in the same cases
- Checking the empty, loading and error screens that nobody has drawn yet

## Prerequisites

- [ ] An existing mock or component can be found (step 1)
- [ ] The mock renders in a browser with no server (a static HTML file, or
  something that can be saved as one)

---

## Steps

### 1. Find the Mock

The mock can come from any of these. Use the first that applies:

1. **The argument**: `/creative:states <arg>`. A URL (starts with
   `http://` or `https://`) is fetched. Anything else is a file path,
   relative to the working directory.
2. **Chat context**: a file path, URL, or pasted HTML in the recent
   conversation, or a mock this session just built (a `variations` or
   `restyle` output is a valid input; ask which entry if it has several).
3. **Ask**: if neither yields exactly one mock, ask one question and wait:

> "Which mock or component should I show in every state? A URL or a file
> path works."

Read the whole mock before going on. If it is a gallery output with several
entries, use the one the caller names.

### 2. Name the Data and the Regions

Before writing anything, list what the mock is made of, as a table:

| Region          | Content                         | Stress cases that apply            |
|-----------------|---------------------------------|------------------------------------|
| Header count    | "3 books"                       | very large numbers, items: 500     |
| Add form        | two text inputs                 | long input                         |
| List rows       | cover, title, author, desc, two numbers | long words, long copy, many items, odd content, missing images |
| Screen width    | fluid, max 720px                | narrow 320 px                      |

Rules:
- A stress case applies only if the mock has the thing it stresses: no list
  means no "many items", no images means no "missing images", no text
  input means no "long input". Skip the cases that do not apply and say
  which in the final message. Never invent a list or an input to make a
  case apply.
- The four states always apply. If the mock has no empty, loading or error
  screen, draw one (step 4).

Output this table to the caller before building.

### 3. Port the Mock to a Model

Rewrite the mock as a **component that renders from a model**. The model
holds the status (`empty`, `loading`, `error`, `full`), the data for every
region, and the screen width when a case sets one.

- Keep the mock's markup, class names, CSS and copy **exactly as they are**.
  This skill changes data, never design. If a style is unchanged in the
  input, it is unchanged in the output.
- Do not add overflow handling, wrapping, truncation, clamping, fallbacks,
  or `min-width: 0` that the mock does not already have. If a long word
  pushes the layout, the gallery entry should show that.
- Text goes in through `textContent` or an escaping helper, never raw HTML.
  A case string is data, not markup.
- Keep any behavior the mock already has (an add button, a toggle).
- One exception, declared: a rule of the shared checks the base states
  fail (step 8: a tap target under 44x44, a control under 16px). Fix it in
  the port, the same way in every case, and list it in the final message.

The component is two files: `component.css` (the mock's own CSS, plus the
state styles from step 4) and `component.js` (a `mount(root, model)`
function). A complete port is in
`examples/states-reading-list/app/src/`.

### 4. Draw the Missing States

For each of empty, loading and error that the mock does not already have,
add the smallest screen that fits **in the mock's own visual language**:
the same fonts, colors, spacing, radii and button style.

- **Empty**: what the region shows with zero items (an icon, one line of
  title, one line saying what the region is for; no gesture words such as
  tap, click or swipe, which the shared check flags as how-to captions).
- **Loading**: placeholder shapes (skeleton rows) the size of the real
  rows, with a gentle shimmer. No spinner unless the mock already has one.
- **Error**: what the region shows when it cannot load (an icon, a line
  that says so, a retry button that works, at least 44x44 and 16px).
- **Full**: the mock as given, with realistic data (6 rows or the mock's own
  amount, not three placeholder words).

Only the state regions change. The header, forms and chrome around them
stay as the mock has them.

### 5. Brainstorm the Domain Cases

The fixed cases know nothing about this component. Find what is specific
to it before defining the cases.

1. **Seed**: one line from the regions table: what the component shows and
   what its data is.
2. **Framing**: "ways real data for <the component> could be extreme,
   missing, or malformed".
3. **Run it**: invoke `/creative:brainstorm` with that seed and framing
   when it is installed. When it is not (a single-skill install via
   `npx skills add`), follow this inline version of the same shape: five
   orthogonal categories (A through E) of exactly five ideas each, then a
   bonus of five A -> B -> C chains, where B is not a direct association
   of the seed and C is the landing idea. 30 ideas; count them.
4. **Pick** the strongest 3 to 5 that (a) the fixed checklist does not
   already cover, (b) apply to a region the mock really has, and (c) are
   plain values a real backend would send sooner or later, not exotic
   ones. The brainstorm is the menu; there is no fixed list of options
   here. The two examples above are illustrations of the kind of idea, not
   a list to choose from.
5. **Save** the whole brainstorm as `brainstorm.md` next to the output,
   with each pick marked **[PICK]** and a short Pick paragraph saying why.
   The caller can then see what was chosen from. A complete one:
   `examples/states-reading-list/brainstorm.md`.

The picks join the cases as one entry each, after the fixed ones. A pick
that needs behavior the mock does not have is dropped: it would test the
skill's guess, not the design.

### 6. Define the Cases

Write each case as a label and a model, in one `cases` list. The fixed set
is 19 entries for a mock that has a list, text inputs and images: the four
states, then the stress cases in the order of
[references/cases.md](references/cases.md). The brainstormed domain cases
(step 5) follow as a last group, so a reading list ends up with 19 + 4:

| Group        | Cases                                                          |
|--------------|----------------------------------------------------------------|
| States       | Empty, Loading, Error, Full                                    |
| Long words   | 40 characters, pasted URL, German compound, name with no spaces |
| Long copy    | Title 3x, 2,000-character description                          |
| Long input   | Long input in every field                                      |
| Many items   | 1, 2, 500                                                      |
| Odd content  | Emoji in names, right-to-left text, very large numbers, missing images |
| Narrow width | 320 px                                                         |
| Domain       | The 3 to 5 picks from step 5, labeled in plain words ("No author") |

Rules:
- One case is one gallery entry. Never fold two cases into one entry; a
  break that has two causes cannot be traced to either.
- Apply a case to the part it names and leave the rest of the model at the
  Full state's data. "Long word: 40 characters" changes one title; the
  other rows stay normal, so the break is visible by comparison.
- Use the exact strings in `references/cases.md`, adapted only where the
  mock's field names differ. Every list gets 1, 2 and 500 items, not only
  the main one.
- Domain cases follow the same rules: one entry each, applied to the part
  it names, the rest at Full.
- Emoji in a case are **content** (a user typed them into a name). They are
  never icons. Icons stay SVG.
- The narrow case sets the screen to 320 px wide, centered in the frame on
  a slightly darker backdrop so its edges show. It does not shrink the
  fonts or reflow anything the mock does not already reflow.

### 7. Build the Gallery

#### 7a. Choose the Runtime

Build in a temporary directory outside the output folder, never inside
`mocks/states-<slug>/`:

```bash
BUILD=$(mktemp -d)        # the Vite project, node_modules and dist live here
```

When the project has to live elsewhere, delete `node_modules` and the build
folder after copying the final `index.html` out. The output folder ends with
`index.html` and `brainstorm.md` (plus the gallery files when they are not
inlined), nothing else.

```bash
node -v && npm -v
```

**Node available → React + Vite (singlefile). This is the default.**
Build a project with `vite-plugin-singlefile` that produces one
self-contained `index.html`:

- `src/component.css` and `src/component.js` (step 3), imported with `?raw`
- `src/cases.js` exporting `CASES = [{ label, model }, ...]`
- `src/main.jsx` that turns each case into a fragment and supplies it in a
  `<template data-label>` through `dangerouslySetInnerHTML`:

```jsx
const CLOSE = '<' + '/script>';
const fragment = (model) =>
  `<style>${css}</style><div id="app"></div><script>${js}\n` +
  `mount(document.getElementById('app'), ${JSON.stringify(model)});${CLOSE}`;
```

Render `<mock-gallery>` once, never re-render it. See
`resources/MOCK-GALLERY.md` (React / Vite output) for the two React rules
and `examples/states-reading-list/app/` for a complete project. Run
`npm run build`, then copy `dist/index.html` to
`mocks/states-<slug>/index.html`.

Build the 500-item model at run time (a function in `cases.js`), never as a
literal.

**Node not available → vanilla HTML.** Write one `index.html` with
`mock-gallery.js` and `mock-gallery.css` beside it (or inlined). Each case
is a `<template data-label>` holding the component's `<style>`, a mount
point, and a `<script>` with the component and its model. Generate the
templates with a short script rather than by hand, so the component text is
the same in every case.

Both paths give the same output. Report which one ran.

#### 7b. Provide the Gallery Files

If the repo is checked out locally, copy `resources/mock-gallery.js` and
`resources/mock-gallery.css`; do not edit them. Otherwise fetch them from
the pinned commit, never `main`:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/mock-gallery.css
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/check-render.js
```

#### 7c. Widgets

If the mock is a widget (a card, a picker, a notification), mount the
component inside the stand-in host page from `resources/widget-host.html`
(fake header, blank text blocks) in every case, in both frames. The host
page is the same in every case.

#### 7d. Requirements for every case

- The mock's UI only: no notes, explanation panels, captions or narrative
  inside a mock, and no how-to captions ("Tap a book to open it"). The case
  label appears in the switcher and nowhere else.
- Form controls 16px or larger (the mock's own controls too; if the input
  mock has smaller ones, say so in the final message and keep them as
  given).
- Icons are SVG. Never emoji or unicode symbols as icons.
- No external fetches, no `localStorage`, no cross-frame communication.
  Missing images use a source that cannot decode (a bad data URI), not a
  network request.

### 8. Verify Every Case

```bash
npm i -D playwright && npx playwright install chromium   # once
node resources/check-render.js mocks/states-<slug>/index.html --strict
```

`check-render.js` fails on a page error or an empty or truncated frame at
390x844 and 1280x800, and its quality checks fail on tap targets under
44x44, text controls under 16px and how-to captions (`--strict` makes the
caption warnings fail too).

**`--strict` applies to the base states** (empty, loading, error, full),
the screens this skill draws and the mock's own full screen. A stress case
is meant to show where the design breaks, so a stress or domain case that
trips a quality check is a finding, not a skill bug: do not fix the design
to pass it. Run it in this order:

1. On the whole gallery. If it passes, you are done with this step.
2. If it fails, read which entries. Failures in base states are the
   skill's: fix the port or the state screens (a 44x44 retry button, a 16px
   control) and rerun.
3. If only stress or domain entries fail, keep them, and say which in the
   final message. Prove the base states pass on their own: build a
   throwaway copy with only the four base entries (outside the output
   folder, deleted afterwards) and run `--strict` on that.
   `examples/states-reading-list/app/` does this with `VITE_BASE_ONLY=1`.

Then screenshot every case at both sizes and
**look at every image**. For each case confirm that:

- the case shows the data it names (the 40-character word is there, the
  500th row exists, the images are missing)
- the failure, if any, is the design's, not the skill's: a case that looks
  broken because a script threw is a bug in the port; a case that looks
  broken because a long word pushed a column out is the finding

Fix ports and cases; never fix the design. Rebuild until every entry shows
its data.

### 9. Write the Output

```
mocks/states-<slug>/index.html
mocks/states-<slug>/brainstorm.md
```

`<slug>` is a short lowercase hyphenated label for the mock (under 32
characters). Write `mock-gallery.js` and `mock-gallery.css` alongside
`index.html`, unless inlined. Nothing else goes in the folder: no
`node_modules`, no build output, no Vite project.

Tell the caller:
- The path to open, and "Open in a browser. No server required."
- The runtime path used (Vite or vanilla)
- The cases skipped as not applicable, and why
- The domain cases picked from the brainstorm, and where `brainstorm.md` is
- Any stress or domain case that fails `--strict`, and the base states
  passing it

### 10. Stop

Output the regions table, the path to `index.html`, and the skipped cases.
Do not list findings or propose fixes unless the caller asks; the gallery
is the finding. The skill is complete when the file is written and the path
is stated.

---

## Verification Checklist

- [ ] The mock was found from the argument, chat context, or one question
- [ ] The regions table was shown before building
- [ ] The component's markup, CSS and copy match the input mock
- [ ] No overflow handling or fallback was added that the mock lacked
- [ ] Missing states were drawn in the mock's own visual language
- [ ] The fixed checklist is whole, and 3 to 5 domain cases were added
  from a brainstorm, not from a fixed list in this file
- [ ] `brainstorm.md` is in the output folder with the picks marked
- [ ] Every applicable case is its own gallery entry, labeled in the
  switcher only
- [ ] Items cases cover 1, 2 and 500 for every list
- [ ] Case strings are the ones in `references/cases.md`
- [ ] Emoji appear only as content, never as icons
- [ ] Runtime matched the machine: React + Vite when Node is available
- [ ] Each case is supplied in a `<template data-label>`
- [ ] `check-render.js --strict` passes for the base states; any stress
  case that fails it is reported, not fixed
- [ ] No how-to captions inside the mock
- [ ] The build ran outside the output folder; no `node_modules` or build
  output in `mocks/states-<slug>/`
- [ ] Every case screenshot was viewed
- [ ] Form controls are 16px or larger; no emoji or unicode icons
- [ ] Output is at `mocks/states-<slug>/index.html`, with `brainstorm.md`
  beside it
- [ ] Gallery files are pinned to a commit or tag, not `main`

---

## Examples

`examples/states-reading-list/` is a complete run. Input:
`input/reading-list.html` (a reading-list screen with three books).
Output: `index.html` (23 cases: 19 from the fixed checklist and 4 from the
brainstorm), `brainstorm.md` (the 30 ideas, picks marked), the Vite project
in `app/` (kept in the example so it can be rebuilt; a real run builds in a
temporary directory), and phone and desktop screenshots of every case in
`screenshots/`. The render test is
`examples/mock-gallery/tests/states-render.spec.js`.

---

## Troubleshooting

**Problem**: Every case looks fine; nothing breaks.
- **Solution**: Check that the strings are the ones in `references/cases.md`
  and that the case applies to a region the design actually shows. If the
  design handles them (it truncates, wraps, clamps), that is a real
  result: the gallery shows a design that holds.

**Problem**: A case breaks because of the port, not the design.
- **Solution**: Compare the component's CSS to the input mock's. The port
  must not add or drop a rule. Re-port from the input.

**Problem**: The 500-item entry is slow to open.
- **Solution**: Each entry renders in two frames, so 1,000 rows mount.
  Keep rows free of images that need decoding (inline SVG data URIs are
  fine) and build the list with one `innerHTML` assignment.

**Problem**: A case is empty.
- **Solution**: Run `check-render.js`. Confirm each case is in a
  `<template data-label>` and, in React, uses `dangerouslySetInnerHTML`.

**Problem**: The input is a live page that needs a server or data.
- **Solution**: Save its rendered HTML and CSS as one static file, with
  its data inlined, and use that as the input. Say so in the final message.

---

## Notes

- The gallery component lives in `resources/`. Never edit it in an output
  directory.
- Related: `variations` (new designs from an idea), `restyle` and `reframe`
  (change one axis of an existing design), `critique` (an expert reading of
  a design).

---

**Status**: Production Ready
