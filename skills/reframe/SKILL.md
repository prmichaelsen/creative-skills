---
name: reframe
description: >
  Given one feature (described in chat, passed as an argument, or an
  existing mock), build it as 5 different interaction models in a gallery
  with desktop and mobile frames. The models are chosen by brainstorming
  first, not from a fixed list. The feature, data and goal stay fixed; only
  how the user interacts changes. Use after a feature is settled and the
  open question is how people should work with it.
---

# reframe

**Purpose**: Hold one feature fixed and show it as N genuinely interactive
mocks, each a different interaction model, in a `<mock-gallery>` with
desktop (1280x800) and mobile (390x844) frames.
**Category**: Creative / UI Mocks

---

## Overview

A feature is a task, its data and its goal: "book an appointment" with three
services, three stylists and a few open times. The same feature can be a
guided sequence, a conversation, a spatial board, a sentence to fill in, a
command box. Those are different interaction models: different answers to
"what does the user do with their hands, in what order, and what do they
see change".

Which models to build is decided by running `brainstorm` on the feature and
picking from its 30 ideas, so the set fits this feature instead of repeating
a menu. Names such as "wizard" or "chat" in this file are illustrations of
the level of description, not a list to choose from.

This skill builds one mock per model. In all of them the feature, the data
and the result are identical, and so is the visual style. Only the
interaction model varies. Each mock is interactive enough to finish the
main task.

**Same data is enforced, not hoped for.** Put the feature's data and the
confirmation view in one shared file and inject it into every mock. Put the
visual style in one shared stylesheet and inject that too. Then no model can
drift in content or look, and the gallery compares interaction and nothing
else.

---

## When to Use

- The feature is decided and the open question is how people should use it
- A first design exists as one model (a form, say) and you want to see
  whether a different model fits the task better
- Choosing between a guided flow and a free-form one
- Checking that a model that works at 1280px still works as a phone screen

Use `variations` instead when the idea itself is still open and you want
layouts, metaphors and flows to differ. Use `restyle` when the interaction
is settled and only the look should change.

## Prerequisites

- [ ] A feature with a task a user can finish: pick, enter, arrange or
  confirm something. A static page or a pure display has no interaction
  model to vary
- [ ] The feature can be described by its data and its goal in a few lines

---

## Steps

### 1. Read the Feature

Find the feature from one of these, in this order:

1. **The argument**: `/creative:reframe <feature>`. If the argument is a URL
   or a file path (an existing mock), detect that and read the mock.
2. **The conversation**: the most recent feature or mock under discussion.
3. **Attached context**: a pasted description, a file, a screenshot.

If you still cannot say what the task and the goal are, ask one question and
stop until the reply:

> "Which feature should I reframe, described in a sentence or as a mock
> (URL or file path)?"

**Existing mock as input.** Open it (read the file, or fetch the URL, using
a browser tool if the page needs scripts to render). Write down the task,
the data it shows and the goal. The existing mock is the source of the data
and copy; do not invent new features while rebuilding it. Its own
interaction model is one of the five, unless the caller says otherwise;
build it faithfully so the gallery includes the original beside its
alternatives, and brainstorm the other four.

### 2. Pin Down the Feature

Before brainstorming, write the fixed part as a short block and show it to
the caller:

```
Feature:  Book an appointment
Data:     3 services, 3 stylists, 3 days x 4 times, 4 open slots each
Goal:     one booking = a service, a stylist and a time
Result:   "Haircut with Ana, Tue 17 at 9:00"
```

Everything in this block must be reachable in all five mocks. If a model
cannot express some of it (a spatial board that has no way to choose a
stylist), the model is wrong for the feature or needs a different layout; do not drop
the data to make it fit.

### 3. Brainstorm, Then Pick the Models

The models are not a fixed menu. Decide them by brainstorming from this
feature, then pick.

**Brainstorm.** Run the brainstorm skill on the feature with this framing:

> interaction models for <the feature>, same data and same goal

Invoke `/creative:brainstorm` when it is installed. If it is not (a
single-skill install via `npx skills add`), do a short inline version of
the same shape: five orthogonal categories (angles on what the user does:
who takes the initiative, where the choice lives in space, how much is on
screen at once, what the user decides first, the physical gesture) of five
ideas each, plus five A -> B -> C chains where B is a leap that is not a
direct association from the feature. That is 30 ideas. Ground the ideas in
this feature: its data, its goal, who uses it, and on what device.

**Pick.** From the 30 ideas, pick N (default 5; the caller can override)
that give the best experiences with a splash of diversity:

- Each pick is a model that suits this feature, not just a model that is
  different. Skip ideas that cannot reach all of the fixed data.
- Choose models that differ in **what the user does**, not in how it looks.
  Two picks that share an interaction pattern with different layouts are one
  model; replace one.
- Spread the set: some that read, some that type, some that point, some that
  only approve. Prefer a spread of hands over five variants of one.
- Chain ideas (the bonus category) are allowed and welcome; one pick from
  them is the usual way a surprise gets in.
- The count is 2 to 10; outside that, ask. If the caller named models, use
  theirs for those slots and brainstorm only for the rest.

No model is required. Names such as wizard, chat, canvas, list or card
stack are illustrations only; they may be picked when the brainstorm earns
them, and are not defaults. [references/models.md](references/models.md)
lists what a fair version of some common models contains, for use after a
pick.

**Save it.** Write `mocks/reframe-<slug>/brainstorm.md`: the 30 ideas, with
each pick marked (`[picked: Name]` after the idea) and a short paragraph
under the list on why these N. A caller reading it can see what the models
were chosen from.

**Show the table** before building:

| # | Model | How the user finishes the task |
|---|-------|--------------------------------|

The model name is the label in the gallery switcher. It never appears on
the mock itself.

### 4. Build the Shared Pieces

Create two files that all five mocks use unchanged:

- **`data.js`**: the feature's data as a constant, small helpers (look up by
  id, format a slot), the icon set as inline SVG, and the confirmation view.
  Every model ends by rendering the same confirmation, with a stable class
  (`.confirmed`), so the result is the same sentence in every model.
- **`base.css`**: palette, type, button and form-control base styles.

In each mock fragment, mark where they go:

```html
<!--@base-->      replaced with <style>...base.css...</style>
<div id="app"></div>
<!--@data-->      replaced with <script>...data.js...</script>
<script> ...this model's own interaction... </script>
```

The build step (or, in the vanilla path, a small string replace) does the
substitution. See `examples/reframe-book-appointment/app/src/main.jsx`.

### 5. Build Each Model

Each model is a self-contained fragment (`<style>`, markup, `<script>`)
shown in a sandboxed `srcdoc` iframe at both frame sizes. Leave out
`<html>`, `<head>` and `<body>`. Requirements for every model:

- **Interactive enough to finish the task.** Whatever the model is, a user
  can take it from the first screen to the confirmation. Reaching the
  confirmation is the test.
- **Same data, same result.** Choosing the same things yields the same
  confirmation sentence in every model.
- **Only the UI named.** No notes, explanation panels, captions about the
  model or narrative inside the mock, and no instructional captions ("tap
  a cell to choose", "swipe to skip"): the mock does not explain itself.
  Real UI text (titles, button labels, messages the product would show) is
  fine. `check-render.js --strict` warns on how-to captions.
- Form controls 16px or larger, including inputs and buttons.
- Icons are inline SVG or Lucide, never emoji or unicode symbols.
- Mobile tap targets at least 44x44px. Check both frames: a model that is
  fine at 1280px but cramped at 390px is a finding, so fix it.
- Pointer-based interactions (drag, swipe) use Pointer Events so mouse and
  touch both work, set `touch-action: none` on the dragged element, and have
  a tap alternative.
- No external fetches, no `localStorage`, no cross-frame communication.

Notes for some common models are in [references/models.md](references/models.md):
what each must contain to be a fair version of itself, and the usual traps.
Use them when a pick matches; they are not a list to choose from.

### 6. Choose the Runtime and Provide the Gallery

Check `node -v && npm -v`.

- **Node available: React + Vite singlefile.** Use this whenever it works.
  Keep each model as `src/variations/NN-name.html`, import it with `?raw`,
  inject the shared pieces, and render one `<mock-gallery>` with each model
  in a `<template data-label>` through `dangerouslySetInnerHTML`. Build with
  `vite-plugin-singlefile` and copy `dist/index.html` to
  `mocks/reframe-<slug>/index.html`. The exact entry file and the two React
  rules are in `resources/MOCK-GALLERY.md`; a complete project is
  `examples/reframe-book-appointment/app/`.

  **Build outside the output folder.** Make the project in a temporary
  directory (`mktemp -d`), not under `mocks/reframe-<slug>/`. `npm install`
  adds tens of megabytes of `node_modules`; none of that belongs in the
  output. If the project has to live in the output folder, delete
  `node_modules` and the build folder (`dist`) after copying the final
  `index.html`. The finished output folder holds `index.html`,
  `brainstorm.md`, and the two gallery files if they are not inlined, and
  nothing else.
- **Node not available: vanilla.** One `index.html` with a `<template
  data-label>` per model, the shared `<style>` and `<script>` pasted into
  each, and `mock-gallery.js` and `mock-gallery.css` beside it or inlined.

Take the gallery files from `resources/` if the repo is checked out, else
from the pinned commit. Never from `main`, and do not edit them:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/2482178/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/2482178/resources/mock-gallery.css
https://raw.githubusercontent.com/prmichaelsen/creative-skills/309e1eb/resources/check-render.js
```

If the feature is a **widget**, render each model inside a plain stand-in
host page (fake header, blank text blocks) at both frame sizes, as
`resources/MOCK-GALLERY.md` describes.

Do not wrap a model in `<script type="text/x-variation">`: the first inner
`</script>` ends the wrapper and the mock renders as an empty shell.

### 7. Verify

1. `node resources/check-render.js --strict mocks/reframe-<slug>/index.html`
   passes at 390x844 and 1280x800 (needs `npm i -D playwright && npx
   playwright install chromium`). It fails on a page error or an empty
   frame, a tap target under 44x44px, a text control under 16px, and (with
   `--strict`) a how-to caption. Change the mock until it passes; do not
   skip the flag. Keep mocks free of instructional captions.
2. Drive each model to the confirmation, in a script, and check the same
   result sentence appears in all of them. A render check cannot tell a
   model that shows a screen from one you can finish. See
   `examples/mock-gallery/tests/reframe-render.spec.js`.
3. Screenshot each model on the phone and on the desktop, at the start and
   mid-task, and look at every image. Fix clipped text, overflow and tap
   targets that are too small, then rebuild.

If Playwright cannot be installed, say so and open every model in a browser.

### 8. Write the Output

```
mocks/reframe-<slug>/index.html
mocks/reframe-<slug>/brainstorm.md
```

`<slug>` is a short hyphenated lowercase name for the feature (under 32
characters). Tell the caller the paths, how to open the mock ("open in a
browser; no server required"), the runtime used, the fixed-feature block,
and the model table. Do not editorialize or recommend a winner unless asked.

---

## Verification Checklist

- [ ] Feature found (or one question asked) and pinned down as
  Feature / Data / Goal / Result
- [ ] Models were chosen by running brainstorm on the feature first (30
  ideas), not from a fixed list; `brainstorm.md` is saved with the picks
  marked
- [ ] Models differ in what the user does, not in look
- [ ] Shared `data.js` and `base.css` are injected into every model
- [ ] Every model reaches the same confirmation sentence from the same
  choices (scripted)
- [ ] Drag and swipe models have a tap alternative and use Pointer Events
- [ ] Only UI named in the mocks: no notes, narrative or instructional
  captions
- [ ] Form controls 16px or larger; tap targets 44x44px or larger
- [ ] No emoji or unicode symbols as icons
- [ ] `check-render.js --strict` passes at both sizes; every screenshot
  viewed
- [ ] Runtime matched the machine (React + Vite when Node is available)
- [ ] Gallery files pinned to a commit or tag, not `main`
- [ ] The build ran outside the output folder, or `node_modules` and the
  build folder were deleted; the output folder holds `index.html` and
  `brainstorm.md` (plus gallery files if not inlined), nothing else
- [ ] Output at `mocks/reframe-<slug>/index.html`

---

## Examples

See [references/examples.md](references/examples.md) for a complete run:
"book an appointment" as five models chosen from a brainstorm (sentence,
command line, seat map, open-slots board, proposals).

---

## Troubleshooting

**Problem**: Two models feel like the same thing.
- **Solution**: Check what the user does in each. A list and a form, or a
  card stack and a carousel, are usually one model. Go back to the
  brainstorm and pick a different idea for one slot.

**Problem**: A model cannot show all the data.
- **Solution**: Change its layout, not the data. A spatial board that cannot
  pick a stylist can use stylists as rows.

**Problem**: A model is empty or only shows a header.
- **Solution**: Run `check-render.js`. Confirm each is in a `<template
  data-label>` and, in React, uses `dangerouslySetInnerHTML`.

**Problem**: Drag works with a mouse but not on a phone.
- **Solution**: Pointer Events plus `touch-action: none` on the dragged
  element; keep the tap alternative.

**Problem**: Feature is too broad ("the whole app").
- **Solution**: Ask the caller to narrow to one task with one result.

---

## Notes

- `reframe` varies interaction; `restyle` varies appearance; `variations`
  varies everything while the idea is open. Running `reframe` after
  `variations` on the winning layout is the usual order.
- The gallery component lives in `resources/`. Never edit it in an output
  directory.

---

**Status**: Production Ready
