---
name: restyle
description: >
  Take an existing mock (a file path or a URL) and render it in 5 (or N)
  different visual styles, with layout, structure, and copy unchanged, shown
  side by side in a gallery with desktop and mobile frames. Use for
  refinement once a direction is chosen and only the look is open.
---

# restyle

**Purpose**: Given one existing mock, produce N versions that differ only in
visual style (type, color, surface, decoration, shape) and show them in a
`<mock-gallery>` with desktop (1280x800) and mobile (390x844) frames.
**Category**: Creative / UI Mocks

---

## Overview

`restyle` is refinement on one axis. The mock already exists: the elements,
the copy, and their order are settled, and the question left is how it
should look. The skill keeps everything except the visual style identical
and varies the style five ways, so the caller compares looks and nothing
else.

The guarantee that makes the gallery worth reading is that **a style is a
stylesheet and nothing more**. Every version is the same markup and the same
script with a different `<style>` block. The skill builds it that way (one
shared base, one stylesheet per style), so structure and copy cannot drift
between versions, and a script checks it.

Use `variations` instead when the idea is still open and the agent should
explore different layouts, navigation models, or metaphors. Use `reframe`
for single-axis interaction exploration. Restyle is for after the direction
is chosen.

---

## When to Use

- A mock's structure and copy are settled and the look is not
- Choosing between visual directions for the same screen
- Showing a client or teammate "the same product, five brands"
- Checking whether a layout holds up under very different type and color

## Prerequisites

- [ ] An existing mock: a file path, a directory holding an `index.html`,
  or a URL
- [ ] The mock is HTML the skill can render in a browser (a built or static
  page; not a framework project that needs its own server)

---

## Steps

### 1. Find the Mock

Take the source from, in this order:

1. The invocation argument: `/creative:restyle <path or URL>`
2. A mock named in the conversation (a path, a URL, or the file the
   previous skill just wrote, such as `mocks/variations-<slug>/index.html`)
3. Otherwise ask one question and stop until answered:

> "Which mock should I restyle? Give me a file path or a URL."

Detect what was given:

| Given                       | Do                                              |
|-----------------------------|-------------------------------------------------|
| File path                   | Read the file                                   |
| Directory                   | Use `index.html` inside it                      |
| URL                         | Fetch it; if the body is empty or a script      |
|                             | shell, save the rendered DOM with Playwright    |
|                             | (`page.content()` after load)                   |
| A `<mock-gallery>` page     | Restyle one variation: the one named or        |
|                             | numbered (`#v3`); if none is named, ask which   |
| Several variations named    | One restyle per mock, one question per ask      |

A mock that pulls in stylesheets, scripts, fonts, or images from other files
or hosts: inline the stylesheet and script, inline images as SVG or data
URIs, and replace web fonts with system font stacks. The finished gallery
must work from one file with no network.

### 2. Freeze the Source

Before changing anything, record what must not change:

- Open the source at 390x844 and at 1280x800 and screenshot it. Look at
  both. This is the reference for layout and content.
- Note the element sequence and the text. The check script in step 7
  compares every style against them.

### 3. Build the Base

The base is the source with the presentation taken out and nothing else
touched. Create `base.html`, a fragment with the markup and the script:

- Remove every `<style>` block and `<link rel="stylesheet">`. Keep the CSS
  somewhere (step 5 uses it as a reference for sizes and states).
- Move static `style="..."` attributes into classes. A value the script sets
  at run time (a progress width, a transform) stays in the script.
- Replace presentation attributes with CSS hooks: `stroke="#fff"` becomes
  `stroke="currentColor"` so each style sets the icon color; the same for
  `fill`, `bgcolor`, `color`, `face`.
- Add a class where a style needs a hook it does not have. Do not add,
  remove, wrap, or reorder elements. Do not edit text. Do not change what
  the script does.
- Keep ids and event handlers as they are. The fragment
  has no `<html>`, `<head>`, or `<body>`.

Check the base: put the source stylesheet back, plus one rule for each
attribute you turned into `currentColor` (for example `.checkbox{color:#fff}`),
and the base must render pixel-identical to the source:

```bash
node skills/restyle/scripts/check-base.js source.html base.html [extra.css]
```

If it does not match, the base lost something; fix it before styling.

### 4. Name the Styles

Before writing CSS, write the table and show it to the caller:

| # | Style label     | Type             | Color              | Surface        | Decoration | Shape     |
|---|-----------------|------------------|--------------------|----------------|------------|-----------|
| 1 | Editorial paper | Serif, italics   | Cream, oxblood     | Flat, rules    | Low        | Square    |
| 2 | Terminal        | Monospace        | Black, green       | Flat, outlines | Medium     | Square    |
| 3 | Soft pastel     | Rounded sans     | Lilac, pink        | Soft shadows   | Medium     | Pill      |
| 4 | Brutalist       | Heavy grotesque  | Yellow, black      | Hard shadows   | High       | Square    |
| 5 | Dusk glass      | Light sans       | Gradient, white    | Blur, glass    | Medium     | Rounded   |

**Rules:**
- Each style differs on named visual dimensions: type, color, surface,
  density of decoration, shape language. Any two styles differ on at least
  three of the five.
- No two styles from the same family (two dark neon looks, two flat pastel
  looks). Spread the set: some light, some dark, some quiet, some loud.
- The label names the style ("Terminal"), never a verdict ("Best one") and
  never a layout change. It appears in the switcher only, never on the mock.
- The count defaults to 5. Any count from 2 to 10 is valid; outside that,
  ask. If the caller named styles ("like a bank, like a game, like a
  magazine"), use theirs.

### 5. Write One Stylesheet Per Style

One file per style: `src/styles/NN-name.css`. CSS is the only thing that
varies.

**Must stay identical** across the styles, because the base owns it: the
elements, the copy, the order, the script, the ids.

**May change**: fonts (system stacks), color, backgrounds, borders, radius,
shadows, spacing and sizes, weight, case (`text-transform`,
`font-variant`), decoration with pseudo-elements.

**Rules:**
- **Same arrangement.** A list stays a list, a row stays a row, the header
  stays above the content. Padding, gaps, and sizes may change with the
  style; the screen must not turn into a different pattern (no list to grid,
  no sidebar to tabs). That is `variations` or `reframe`.
- **Same words.** Do not write new copy. A pseudo-element `content` is
  limited to punctuation and symbols that decorate (`>`, `[ ]`, a rule),
  never words or numbers.
- Text and icons stay readable: body text contrast at least 4.5:1 against its
  background, checked on the screenshots.
- Form controls 16px or larger. Tap targets at least 44x44px on mobile.
- Icons are SVG using `currentColor`. No emoji or unicode symbols as icons.
- No external fonts, images, or fetches. System font stacks, or fonts inlined
  as data URIs.
- Every style must handle the states the base has (done, hover, active), not
  only the first screen.

### 6. Build the Gallery

#### 6a. Choose the Runtime

```bash
node -v && npm -v
```

**Node available: React + Vite (singlefile). This is the default.** Lay the
project out so a style cannot change the markup:

```
app/src/base.html               the shared markup + script (step 3)
app/src/styles/01-name.css      one stylesheet per style
app/src/main.jsx                builds each variation as <style> + base
app/src/mock-gallery.js, .css   the shared component, copied unchanged
```

`main.jsx` reads the stylesheets with `import.meta.glob('./styles/*.css',
{ query: '?raw', import: 'default', eager: true })`, imports `base.html?raw`,
and renders each variation as `` `<style>${css}</style>${base}` `` into a
`<template data-label="...">` with `dangerouslySetInnerHTML`. Render
`<mock-gallery>` once. The Vite config is `@vitejs/plugin-react` plus
`vite-plugin-singlefile`. Run `npm run build` and copy `dist/index.html` to
`mocks/restyle-<slug>/index.html`. A complete project is in
`examples/restyle-habit-checklist/app/`; see `resources/MOCK-GALLERY.md`
(React / Vite output) for the two React rules.

**Node not available: vanilla HTML.** Write one `index.html` with five
`<template data-label="...">` elements. Each holds a `<style>` block followed
by the same base markup and script, pasted unchanged. Provide
`mock-gallery.js` and `mock-gallery.css` next to it or inline them. The
check script in step 7 needs Node; without it, diff the five templates by
eye after removing the `<style>` blocks.

#### 6b. Provide the Gallery Files

If the repo is checked out, copy `resources/mock-gallery.js` and
`resources/mock-gallery.css` unchanged. Otherwise fetch them from the
pinned commit:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/df0da9e/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/df0da9e/resources/mock-gallery.css
https://raw.githubusercontent.com/prmichaelsen/creative-skills/df0da9e/resources/check-render.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/d27c979/skills/restyle/scripts/check-restyle.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/d27c979/skills/restyle/scripts/check-base.js
```

Never use the `main` branch URL: `main` can change and would alter an
existing install silently. Never wrap a variation in
`<script type="text/x-variation">`; use `<template>` (the inner `</script>`
would cut the wrapper short).

#### 6c. Widgets

If the mock is a widget, keep its stand-in host page (header, placeholder
blocks) in the base, so every style restyles the widget and the host
together, or restyle only the widget and leave the host neutral and
identical. Pick one and say which.

### 7. Verify

```bash
npm i -D playwright && npx playwright install chromium   # once
node resources/check-render.js mocks/restyle-<slug>/index.html
node skills/restyle/scripts/check-restyle.js \
  mocks/restyle-<slug>/index.html <source.html>
```

`check-render.js` fails on a page error or an empty frame.
`check-restyle.js` fails when:

- the markup outside `<style>` differs between any two versions,
- two versions share a stylesheet or a label,
- the rendered element sequence or text differs from the source,
- two versions differ on fewer than two of type, color, shape, surface,
- a form control is below 16px.

Then screenshot every style at 390x844 and 1280x800 and look at each image.
Each must show the whole mock in its own style: readable, not clipped, the
same content in the same order as the source, and unmistakably different from
the others. Fix and rebuild until all of them do. The scripts catch drift
and empty frames; they cannot judge taste. If Playwright cannot be
installed, say so and open each style in a browser.

### 8. Write the Output

```
mocks/restyle-<slug>/index.html
```

`<slug>` is a short hyphenated lowercase label from the source (under 32
characters, for example `habit-checklist`). Add `mock-gallery.js` and
`mock-gallery.css` next to it unless they are inlined. Tell the caller the
path, how to open it ("Open in a browser. No server required."), and which
runtime path ran.

### 9. Stop

Output the style table and the path to `index.html`. Do not editorialize,
rank the styles, or propose follow-ups. The skill is complete when the file
is written and the path is stated.

---

## Verification Checklist

- [ ] The source was a file path or URL, identified or asked for once
- [ ] The source was screenshot at both sizes before any change
- [ ] The base is the source minus presentation; `check-base.js` shows it
  renders identical to the source with the source stylesheet back in
- [ ] The style table was shown before building; every pair of styles
  differs on at least three of five dimensions
- [ ] Each style is one stylesheet; the markup outside `<style>` is
  identical across all versions
- [ ] No new words: copy and element order match the source
- [ ] `check-render.js` and `check-restyle.js` pass
- [ ] Every style screenshot was viewed at both sizes
- [ ] Form controls are 16px or larger; tap targets at least 44x44px
- [ ] No emoji or unicode symbols as icons; no external fetches or fonts
- [ ] Runtime matched the machine (React + Vite when Node is available)
- [ ] Output is at `mocks/restyle-<slug>/index.html`
- [ ] Gallery files are pinned to a commit or tag, not `main`

---

## Examples

See [references/examples.md](references/examples.md) for a complete run:
the source, the base, the style table, and the output. The built gallery is
`examples/restyle-habit-checklist/index.html`.

---

## Best Practices

1. **Restyle the source, not your memory of it.** Open the source and take
   sizes, states, and spacing from it. A restyle that quietly changes a
   label or reorders two rows is a redesign.
2. **Push the styles apart.** Five near-neighbors (five tidy sans-serif
   light themes) waste the gallery. If a style could be mistaken for another
   at thumbnail size, replace it.
3. **Let the style carry the change.** Type, color, and surface are cheap to
   vary and read at a glance. Reach for shape and decoration last.
4. **Design the states.** The done, hover, and active states are where weak
   styles fall apart.
5. **Check the phone frame.** A style that works at 1280px often fails at
   390px: long labels wrap, big shadows clip, wide letter-spacing overflows.

---

## Troubleshooting

**Problem**: A style needs an element the base does not have.
- **Solution**: Use a pseudo-element, or restyle the existing element. If it
  truly needs new structure, that is a `variations` or `reframe` job.

**Problem**: Two styles look alike.
- **Solution**: They share a family. Replace one and change at least three
  of type, color, surface, decoration, and shape.

**Problem**: `check-restyle.js` reports the markup differs.
- **Solution**: Something outside `<style>` was edited in one version. In the
  React path the markup comes from one `base.html`, so look for a copy
  pasted into a stylesheet or a second base file.

**Problem**: The source relies on a web font or CDN stylesheet.
- **Solution**: Inline what is needed or fall back to a system stack. The
  gallery must work offline.

**Problem**: A frame is blank.
- **Solution**: Run `check-render.js`. Confirm each variation is in a
  `<template data-label>` and that React uses `dangerouslySetInnerHTML`.

**Problem**: The source is a framework project that needs a server.
- **Solution**: Build it to static output first, or ask the caller for the
  built page.

---

## Notes

- `restyle` varies one axis: visual style. For divergent layouts use
  `variations`; for interaction models use `reframe`.
- The gallery component lives in `resources/`. Never edit it inside an
  output directory; edits diverge across installs.
- A restyle usually follows a pick: `variations <idea>`, choose a winner,
  then `restyle <winner>`.

---

**Status**: Production Ready
