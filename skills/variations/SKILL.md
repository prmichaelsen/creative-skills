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

**Naming the axis is the work.** Without that step, the mocks tend to
cluster around similar layouts with different surface aesthetics. Naming
five axes that are genuinely orthogonal — before writing any HTML — is what
makes the gallery worth having.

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

### 3. Name the Variation Axes

Before writing any HTML, write a table naming each variation's axis:

| # | Axis label         | What differs                                    |
|---|--------------------|-------------------------------------------------|
| 1 | Timeline           | Vertical chronological list, tap to expand      |
| 2 | Card grid          | 2-column card layout, tap opens sheet           |
| 3 | Swipe stack        | One card at a time, swipe to advance            |
| 4 | Compact rows       | Dense list with inline actions                  |
| 5 | Focus mode         | One item fills viewport, navigation off-screen  |

**Rules:**
- No two axes from the same dimension of variation. Pushing "dark mode"
  vs "light mode" as two separate axes uses the same dimension (visual
  style). Push each axis into a different dimension: navigation model,
  density, metaphor, information hierarchy, input mode, layout rhythm.
- The count defaults to 5. If the caller requested a different number,
  use that. Any count from 2 to 10 is valid; outside that range, ask.
- The axis label appears in the gallery header and navigation panel. It
  never appears on the mock itself.

Output this table to the caller before building so they can redirect if
one axis misses the mark.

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
`<mock-gallery>` once. Run `npm run build`, then copy `dist/index.html` to
`mocks/variations-<slug>/index.html`. The bundle must be one self-contained
file. See `resources/MOCK-GALLERY.md` (React / Vite output) for the exact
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
- Mocks only the UI named: no notes, explanation panels, or narrative
  inside the mock itself
- Form controls 16px or larger (no `font-size` below 16px)
- Icons are SVG or Lucide — never emoji or unicode symbols as icons
- Tap targets on mobile are at least 44x44px
- No external fetches, no `localStorage`, no cross-frame communication
- Assets (icons, images) must be inlined as SVG or data URIs

#### 4c. Provide the Gallery Files

**If the repo is checked out locally:**
Copy `resources/mock-gallery.js` and `resources/mock-gallery.css` into the
output directory. Do not edit these files. Run `resources/check-render.js`
from where it is (step 4f); it is not part of the output.

**If the repo is not available locally:**
Fetch from the pinned commit:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/50a2c19/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/50a2c19/resources/mock-gallery.css
https://raw.githubusercontent.com/prmichaelsen/creative-skills/50a2c19/resources/check-render.js
```

These URLs are pinned to commit `50a2c19`. When a tagged release ships,
prefer the tag URL (`/refs/tags/v1.0.0/...`) over the commit hash. Do not
use the `main` branch URL — `main` can change and would alter an existing
skill install silently.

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
node resources/check-render.js mocks/variations-<slug>/index.html
```

`check-render.js` opens the gallery at 390x844 and 1280x800 and fails on a
page error, an empty or truncated frame, or the retired script wrapper.
Then screenshot each variation at both sizes and look at every image: each
must show its real content (rings drawn, rows listed, cards present), not
just a header. Fix and rebuild until all of them do. If Playwright cannot
be installed, say so in the report and still open each variation in a
browser. The check cannot judge whether a mock is good, only that it is
not empty.

### 5. Write the Output

Write the output to:

```
mocks/variations-<slug>/index.html
```

Where `<slug>` is a short, hyphenated, lowercase label derived from the idea
(e.g., `habit-tracker`, `date-picker`, `notification-center`, under 32 chars).

Also write `mock-gallery.js` and `mock-gallery.css` alongside `index.html`
(or inline them if you chose the single-file vanilla path).

Tell the caller:
- The path to open: `mocks/variations-<slug>/index.html`
- How to open: "Open in a browser. No server required."
- Which runtime path was used (Vite or vanilla)

### 6. Stop

Output the variation axis table and the path to `index.html`. Do not
editorialize. Do not propose follow-ups. The skill is complete when the
file is written and the path is stated.

---

## Verification Checklist

After running this skill, verify:

- [ ] Subject was clear (or one question was asked before proceeding)
- [ ] Screen/widget distinction was made
- [ ] Each variation has a named axis label
- [ ] No two axes from the same dimension of variation
- [ ] Every variation is a self-contained fragment in a
  `<template data-label>` (no `x-variation` script wrapper)
- [ ] `check-render.js` passes at 390x844 and 1280x800
- [ ] Every variation screenshot was viewed and shows real content
- [ ] Runtime matched the machine: React + Vite when Node is available
- [ ] Form controls are 16px or larger
- [ ] No emoji or unicode symbols used as icons
- [ ] All mobile tap targets are at least 44x44px
- [ ] `mock-gallery.js` and `mock-gallery.css` are present alongside
  `index.html` (or inlined)
- [ ] Output is at `mocks/variations-<slug>/index.html`
- [ ] Gallery files are pinned to a commit or tag, not `main`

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
- For a text brainstorm of the same subject without building HTML, use the
  `brainstorm` skill first, then `variations` on the strongest candidate.

---

**Status**: Production Ready
