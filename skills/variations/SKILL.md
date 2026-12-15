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

**Node available → React + Vite (singlefile):**
Build a React + Vite project using `vite-plugin-singlefile` to produce one
self-contained `index.html`. Import `mock-gallery.js` and `mock-gallery.css`
at the entry point. Each variation is a React component whose rendered HTML
is injected into a `<script type="text/x-variation" data-label="...">` slot
before the final bundle is written. The bundle must be one self-contained
file; verify with `npm run build`.

**Node not available → Vanilla HTML:**
Write a single vanilla JS `index.html`. Provide `mock-gallery.js` and
`mock-gallery.css` as separate files in the output directory, or inline both
directly into `index.html` for a true single-file output with no external
dependencies. Each `<script type="text/x-variation">` block holds the
complete standalone HTML for that variation.

Both paths produce the same `index.html` output format. The gallery
component works identically either way.

#### 4b. Build Each Variation

Each variation is a **self-contained HTML document** — complete DOCTYPE,
`<head>`, `<style>`, and `<body>` — rendered inside a sandboxed `srcdoc`
iframe at both frame sizes.

Requirements for every variation:
- Mocks only the UI named: no notes, explanation panels, or narrative
  inside the mock itself
- Form controls 16px or larger (no `font-size` below 16px)
- Icons are SVG or Lucide — never emoji or unicode symbols as icons
- Tap targets on mobile are at least 44x44px
- Include `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- No external fetches, no `localStorage`, no cross-frame communication
- Assets (icons, images) must be inlined as SVG or data URIs

#### 4c. Provide the Gallery Files

**If the repo is checked out locally:**
Copy `resources/mock-gallery.js` and `resources/mock-gallery.css` into the
output directory. Do not edit these files.

**If the repo is not available locally:**
Fetch from the pinned commit:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/50a2c19/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/50a2c19/resources/mock-gallery.css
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

<script type="text/x-variation" data-label="[Axis label]">
<!-- Complete standalone HTML document for this variation -->
</script>

<!-- ... more variations ... -->

</mock-gallery>
<script src="mock-gallery.js"></script>
</body>
</html>
```

Each `<script type="text/x-variation" data-label="...">` block holds a
complete standalone HTML document. The `data-label` names the axis (shown in
the gallery row header and navigation panel; never on the mock itself).

#### 4e. Widget Mocks

If the subject is a widget, center it in a stand-in host page inside each
variation's HTML. The host page has a fake header, blank text placeholder
blocks, and a container that positions the widget naturally. Inline the host
styles — do not link to `widget-host.html` at runtime. See
`resources/MOCK-GALLERY.md §3` for the structure.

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
- [ ] Every variation is a complete, self-contained HTML document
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
  same directory as `index.html`. Verify each variation block contains a
  complete HTML document (DOCTYPE, html, head, body).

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
