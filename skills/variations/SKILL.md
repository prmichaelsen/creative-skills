---
name: variations
description: >
  Given one idea for a screen, flow, or widget, generate 5 (or N) distinctly
  different interactive mocks in a gallery with desktop and mobile frames.
  Use for early divergent exploration of UI approaches before committing to a
  direction.
---

# variations

**Purpose**: Given one UI idea, produce N distinctly different interactive
HTML mocks in a gallery with desktop (1280x800) and mobile (390x844)
frames, each exploring a different variation axis.
**Category**: Creative / UI Mocks

---

## Overview

This skill takes a UI idea — a screen, a flow, or a widget — and builds 5
interactive HTML mocks (default; caller can override the count). Each mock
explores a different variation axis: navigation model, density, metaphor,
input mode, layout rhythm, visual weight, and so on. All mocks appear in a
gallery using the `<mock-gallery>` web component: side-by-side desktop and
mobile frames, a floating picker button, and full-screen mode with a
navigation tab.

**Choosing the directions is the work.** The skill does not carry a menu
of layouts. It brainstorms first (the `brainstorm` skill on the seed idea),
picks the directions that give the best experiences with a splash of
diversity, and names what each pick differs on before any HTML is written.
Without that step, the mocks tend to cluster around similar layouts with
different surface aesthetics.

This skill is for **early, divergent exploration** before the concept is
settled. If you already have a settled design and want single-axis variance
(all in different visual styles, or all in different interaction models),
use `restyle` or `reframe` instead.

---

## When to Use

- Starting a new screen or feature and want to see several radically
  different approaches before committing
- Stuck on one layout and want lateral alternatives
- Presenting design options and need distinct, explorable candidates
- Validating that the first instinct is the right one (or is not)

## Prerequisites

- [ ] A UI idea has been provided or can be inferred from context
- [ ] The idea is a screen, flow, or widget (not a code problem or abstract
  question — this skill generates interactive HTML mocks)

---

## Steps

### 1. Read the Idea

Take the subject from the invocation argument (`/creative:variations <idea>`),
from the most recent message in the conversation, or from attached context.
If the subject is unclear after reading available context, ask one question:

> "What screen, flow, or widget should I build variations for?"

Stop after asking and wait for a reply. Do not proceed without a clear
subject.

### 2. Screen or Widget?

Determine whether the idea is a **screen/flow** (a full-page UI) or a
**widget** (a component that lives inside another page — a date picker,
a pricing card, a notification item).

- **Screen/flow**: each variation renders at full frame size.
- **Widget**: each variation renders centered in a plain stand-in host page
  at full frame size. See step 4e.

If it is not obvious from the description, make the call and proceed.

### 3. Brainstorm the Directions

The directions are decided by brainstorming, not taken from a fixed list.

**3a. Run the brainstorm.** Run the brainstorm skill on the seed with this
framing:

> distinct design directions for `<the idea>`

If `/creative:brainstorm` is installed, invoke it. If it is not (a
single-skill install via `npx skills add`), do a short inline version of
the same shape: five orthogonal categories of five ideas each (30 ideas
with the chains), plus five A -> B -> C chains, where B is not a direct
association of the seed. Do not shortcut to a quick list of five.

**3b. Pick.** From the 30 ideas, pick N (default 5; the caller can
override; any count from 2 to 10 is valid, ask outside that range) that
give the best experiences, with a splash of diversity. Judge each candidate
on the experience it gives the person using the screen, then make sure the
set is not five versions of one idea. Chain ideas are allowed and often
supply the leap. Every pick comes from the brainstorm: do not add a
direction that was not in it, and do not reach for a stock layout from
memory.

**3c. Save the brainstorm.** Write it to
`mocks/variations-<slug>/brainstorm.md` with the picks marked (for example
`[PICK 3]` after the idea). The caller can then see what was chosen from.

**3d. Name the axes.** Build the axis table from the picks, one row per
pick:

| # | Axis label | What differs |
|---|------------|--------------|
| 1 | (short label from the pick) | (one line: what this variation does differently from the others) |

Rules:
- No two rows from the same dimension of variation. "Dark mode" and "light
  mode" are one dimension (visual style). Push each row into a different
  dimension: navigation model, density, metaphor, information hierarchy,
  input mode, layout rhythm. If two picks share a dimension, swap one for
  another brainstormed idea.
- The label appears in the gallery header and navigation panel. It never
  appears on the mock itself.
- Any example label in this document (timeline, card grid, swipe stack) is
  an illustration of the table's shape, never a list to choose from.

**3e. Print the table before the first file write.** Output the axis table
as plain text in your reply before you write any file, including
`brainstorm.md`, in interactive and non-interactive runs alike. Printing it
once at the end is too late: it is there so the caller can redirect before
the build.

### 4. Build the HTML

#### 4a. Choose the Runtime

Check whether Node and npm are available:

```bash
node -v && npm -v
```

**Node available → React + Vite (singlefile). This is the default; use it
whenever `node -v` succeeds.**
Build a React + Vite project using `vite-plugin-singlefile` to produce one
self-contained `index.html`. Import `mock-gallery.js` and `mock-gallery.css`
at the entry point. Each variation is an HTML fragment file
(`src/variations/NN-name.html`, with its own `<style>` and `<script>`)
imported with `?raw` and injected into a
`<template data-label="...">` through `dangerouslySetInnerHTML`. Render
`<mock-gallery>` once. **Build in a temporary directory outside the output
folder** (for example one from `mktemp -d`), run `npm run build` there, and
copy `dist/index.html` to `mocks/variations-<slug>/index.html`. If you built
inside the output folder by mistake, delete `node_modules`, `dist` and the
rest of the project after copying the final `index.html`. The bundle must be
one self-contained file. See `resources/MOCK-GALLERY.md` (React / Vite output) for the exact
entry file and the two React rules. A complete project is in
`examples/variations-habit-tracker/app/`.

**Node not available → Vanilla HTML:**
Write a single vanilla JS `index.html`. Provide `mock-gallery.js` and
`mock-gallery.css` as separate files in the output directory, or inline both
directly into `index.html` for a true single-file output with no external
dependencies. Each `<template data-label="...">` holds one variation:
`<style>`, markup, and `<script>` written as-is. A working example is in
`examples/variations-vanilla-minimal/`.

Both paths produce the same `index.html` output format. The gallery
component works identically either way.

#### 4b. Build Each Variation

Each variation is a **self-contained HTML fragment** (`<style>`, markup,
`<script>`) rendered inside a sandboxed `srcdoc` iframe at both frame sizes.
The component supplies the document shell (doctype, charset, viewport meta),
so leave out `<html>`, `<head>`, and `<body>`; styles that would sit on
`<body>` go in a `body { }` rule.

Requirements for every variation:
- Mocks only the UI named: no notes, explanation panels, narrative, or
  instructional captions ("Tap a card to log it") inside the mock itself
- Form controls 16px or larger (no `font-size` below 16px)
- Icons are SVG or Lucide — never emoji or unicode symbols as icons
- Tap targets on mobile are at least 44x44px
- No external fetches, no `localStorage`, no cross-frame communication
- Assets (icons, images) must be inlined as SVG or data URIs

#### 4c. Provide the Gallery Files

**If the repo or the installed plugin is on disk:** the plugin directory
that holds this skill counts as a local copy of the gallery files. Look for
`resources/mock-gallery.js` next to `skills/` in the checkout or the
installed plugin directory (two levels above this `SKILL.md`). Copy
`mock-gallery.js` and `mock-gallery.css` into the output directory. Do not
edit them. Run `resources/check-render.js` from where it is (step 4f); it is
not part of the output.

**If neither is on disk:** fetch from the pinned commit:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/mock-gallery.css
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/check-render.js
```

These URLs are pinned to commit `309e1eb`. When a tagged release ships,
prefer the tag URL (`/refs/tags/v1.0.0/...`) over the commit hash. Do not
use the `main` branch URL: `main` can change and would alter an existing
skill install silently.

**Record where the gallery files came from.** Put one HTML comment in
`index.html` (right after `<!DOCTYPE html>`) naming the source, in one of
these two forms:

```html
<!-- mock-gallery: plugin creative 1.3.0 -->
<!-- mock-gallery: creative-skills commit 309e1eb -->
```

Use the plugin version (from `.claude-plugin/plugin.json`) when the files
came from an installed plugin, and the commit hash when they came from a
checkout or the pinned URL. In a Vite build, put the comment in the
project's own `index.html` and confirm it is in the copied
`dist/index.html`.

For vanilla builds, you may inline both files directly into `index.html`
for a true zero-dependency single file.

#### 4d. Write the Gallery Wrapper

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0,
    viewport-fit=cover">
  <title>Variations — [description]</title>
  <link rel="stylesheet" href="mock-gallery.css">
  <style>
    body { margin: 0; background: #0a0a0a; }
  </style>
</head>
<body>
<mock-gallery>

<template data-label="[Axis label]">
<!-- This variation: <style>, markup, <script>. Nothing is escaped. -->
</template>

<!-- ... more variations ... -->

</mock-gallery>
<script src="mock-gallery.js"></script>
</body>
</html>
```

Each `<template data-label="...">` holds one variation. Never wrap a
variation in `<script type="text/x-variation">`: the first `</script>`
inside the variation ends that wrapper, the variation's own script is cut
off and never runs, and the mock renders as an empty shell. A template's
content is inert, so any HTML (including scripts) is safe. The `data-label`
names the axis (shown in the gallery row header and navigation panel; never
on the mock itself).

#### 4e. Widget Mocks

If the subject is a widget, center it in a stand-in host page inside each
variation's HTML. The host page has a fake header, blank text placeholder
blocks, and a container that positions the widget naturally. Inline the host
styles — do not link to `widget-host.html` at runtime. See
`resources/MOCK-GALLERY.md §3` for the structure.

#### 4f. Verify Every Variation Renders

Before reporting, prove each variation shows its own content:

```bash
npm i -D playwright && npx playwright install chromium   # once
node resources/check-render.js --strict mocks/variations-<slug>/index.html
```

`check-render.js` opens the gallery at 390x844 and 1280x800 and fails on a
page error, an empty or truncated frame, or the retired script wrapper. It
also fails on a tap target under 44x44 or a text control under 16px, and
with `--strict` a warning (such as a how-to caption) fails too. Run it with
`--strict`, fix the mock, and re-run until it passes; do not skip the
quality checks to get a pass. Keep the mocks free of instructional captions
("Tap a card to log it").
Then screenshot each variation at both sizes and look at every image: each
must show its real content (rings drawn, rows listed, cards present), not
just a header. Fix and rebuild until all of them do. If Playwright cannot
be installed, say so in the report and still open each variation in a
browser. The check cannot judge whether a mock is good, only that it is
not empty.

### 5. Write and Report

The output folder is `mocks/variations-<slug>/`, where `<slug>` is a short,
hyphenated, lowercase label derived from the idea (for example
`habit-tracker`, `date-picker`; under 32 characters). When the build is
done it holds exactly:

```
mocks/variations-<slug>/index.html
mocks/variations-<slug>/brainstorm.md
mocks/variations-<slug>/mock-gallery.js    (omit when inlined into index.html)
mocks/variations-<slug>/mock-gallery.css   (omit when inlined into index.html)
```

Nothing else: no `node_modules`, no `dist`, no Vite project, no
screenshots. If you made any of those inside the folder, remove them now.

Your final reply is this template and nothing else. Fill the brackets; add
no other sentences, no assessment of the mocks, no suggested next steps, no
offers to do more:

```
Open: mocks/variations-<slug>/index.html
Runtime: <React + Vite | vanilla>
Gallery files: <plugin creative <version> | creative-skills commit <hash>>
Brainstorm: mocks/variations-<slug>/brainstorm.md

| # | Axis label | What differs |
|---|------------|--------------|
<the axis table printed in step 3e, unchanged>
```

If the render check could not run (for example Playwright cannot be
installed), add one line `Not verified: <reason>` after the Brainstorm line.

---

## Verification Checklist

After running this skill, verify:

- [ ] Subject was clear (or one question was asked before proceeding)
- [ ] Screen/widget distinction was made
- [ ] The brainstorm ran on "distinct design directions for <idea>"
  (`/creative:brainstorm`, or the inline five-by-five plus five chains)
- [ ] The N variations were picked from the brainstorm, not from a fixed
  list, and `brainstorm.md` is saved in the output folder with the picks
  marked
- [ ] The axis table was printed as text before the first file write
  (including `brainstorm.md`), in non-interactive runs too
- [ ] Each variation has a named axis label
- [ ] No two axes from the same dimension of variation
- [ ] Every variation is a self-contained fragment in a
  `<template data-label>` (no `x-variation` script wrapper)
- [ ] `check-render.js --strict` passes at 390x844 and 1280x800
- [ ] Every variation screenshot was viewed and shows real content
- [ ] Runtime matched the machine: React + Vite when Node is available
- [ ] Form controls are 16px or larger
- [ ] No emoji or unicode symbols used as icons
- [ ] All mobile tap targets are at least 44x44px
- [ ] `mock-gallery.js` and `mock-gallery.css` are present alongside
  `index.html` (or inlined)
- [ ] Output is at `mocks/variations-<slug>/index.html`
- [ ] Gallery files are pinned to a commit or tag, not `main`, and
  `index.html` carries the `<!-- mock-gallery: ... -->` source comment
- [ ] The build ran outside the output folder; the folder holds only
  `index.html`, `brainstorm.md` and the gallery files (if not inlined)
- [ ] The mocks contain no instructional captions
- [ ] The final reply is the step 5 template, with no commentary

---

## Examples

See [references/examples.md](references/examples.md) for a complete run on
a sample idea, including the variation axis table and the full output.

---

## Best Practices

1. **Name the axes before building.** One pass on axis orthogonality before
   writing HTML saves more time than it costs.
2. **Mix dimensions.** Navigation model, density, metaphor, input mode,
   visual weight, information hierarchy are different dimensions. Try to
   have no two axes share the same dimension.
3. **Mocks, not prototypes.** Each variation should look complete and
   polished at first glance, but need not handle every edge case or state.
4. **Screen size is part of the design.** The mobile frame will reveal
   whether a layout clean at 1280px becomes cramped at 390px. Build with
   both sizes in mind.
5. **Keep axis labels honest.** The label names what varies, not which looks
   best. "Card stack" and "Swipe deck" are the same axis.
6. **Self-contained HTML only.** Each variation's HTML must work in a
   sandboxed `srcdoc` iframe: no external fetch, no localStorage, no
   cross-frame communication.

---

## Troubleshooting

**Problem**: Two variations look nearly identical.
- **Solution**: Check the axis labels. If they name the same dimension,
  replace one with a genuinely different dimension.

**Problem**: Vite build fails.
- **Solution**: Fall back to the vanilla path. Document which path ran.

**Problem**: Gallery is blank / frames do not load.
- **Solution**: Verify `mock-gallery.js` and `mock-gallery.css` are in the
  same directory as `index.html`.

**Problem**: A frame shows only a header or is empty.
- **Solution**: Run `check-render.js`. Confirm each variation is in a
  `<template data-label>`, not a `<script type="text/x-variation">`. In
  React, confirm the template uses `dangerouslySetInnerHTML` (JSX children
  of a `<template>` are not its content).

**Problem**: Mobile frame overflows.
- **Solution**: Add `<meta name="viewport" content="width=device-width,
  initial-scale=1.0">` to the variation's `<head>`. Check for fixed-pixel
  widths wider than 390px.

**Problem**: Subject is too broad ("design a full app").
- **Solution**: Ask the caller to narrow to one screen, one flow, or one
  widget.

---

## Notes

- This skill is for early divergent exploration. Use `restyle` for
  single-axis visual restyling of an existing mock; use `reframe` for
  single-axis interaction model exploration.
- The gallery component (`mock-gallery.js`) lives in `resources/`. Never
  edit it inside a skill output directory — edits diverge across installs.
- This skill runs the `brainstorm` skill itself (step 3) to choose its
  directions. For a text-only brainstorm without building HTML, use
  `brainstorm` directly.

---

**Status**: Production Ready
