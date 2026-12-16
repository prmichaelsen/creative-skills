---
name: reframe
description: >
  Given one feature (described in chat, passed as an argument, or an
  existing mock), build it as 5 different interaction models, such as
  wizard, chat, canvas, list and card stack, in a gallery with desktop and
  mobile frames. The feature, data and goal stay fixed; only how the user
  interacts changes. Use after a feature is settled and the open question is
  how people should work with it.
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
wizard, a chat, a canvas, a list or a stack of cards. Those are different
interaction models: different answers to "what does the user do with their
hands, in what order, and what do they see change".

This skill builds one mock per model. In all of them the feature, the data
and the result are identical, and so is the visual style. Only the
interaction model varies. Each mock is interactive enough to finish the
main task: tap through the wizard, send a chat message, drag on the canvas.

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
and copy; do not invent new features while rebuilding it. The mock's own
interaction model is usually one of the five; build it faithfully so the
gallery includes the original beside its alternatives.

### 2. Pin Down the Feature

Before choosing models, write the fixed part as a short block and show it to
the caller:

```
Feature:  Book an appointment
Data:     3 services, 3 stylists, 3 days x 4 times, 4 open slots each
Goal:     one booking = a service, a stylist and a time
Result:   "Haircut with Ana, Tue 17 at 9:00"
```

Everything in this block must be reachable in all five mocks. If a model
cannot express some of it (a canvas that has no way to choose a stylist),
the model is wrong for the feature or needs a different layout; do not drop
the data to make it fit.

### 3. Choose the Models

Pick 5 (default) interaction models that suit the feature. Two models that
share the same interaction pattern with different layouts are one model.

| Model       | The user's hands                                        |
|-------------|---------------------------------------------------------|
| Wizard      | One question per step; Back and Next; a review step     |
| Chat        | Type or tap quick replies; a log of the exchange        |
| Canvas      | Drag items onto a spatial board; tap-to-place as backup |
| List        | Everything on one page; pick in each section; one Book  |
| Card stack  | One option at a time; swipe or tap to take or skip      |
| Table/grid  | Edit in place across rows and columns                   |
| Command     | A search or command box; results narrow as you type     |
| Map/timeline | Choose by position on a map or time axis               |
| Form        | Fields and a submit button, validated inline            |

Choose models that differ in **what the user does**, not in how it looks.
Skip a model that does not fit the feature rather than forcing it (a canvas
for a settings page). If the caller named models, use theirs. The count
defaults to 5; 2 to 10 is valid.

Output a table before building:

| # | Model      | How the user finishes the task                          |
|---|------------|---------------------------------------------------------|
| 1 | Wizard     | Four steps; Next after each choice; Book on the review  |
| 2 | Chat       | Replies to questions by tapping a chip or typing        |
| 3 | Canvas     | Drags a service onto an open cell of a stylist x time   |
| 4 | List       | Picks one row in each of three sections; presses Book   |
| 5 | Card stack | Picks a service; swipes right on a time card; confirms  |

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

- **Interactive enough to finish the task.** The wizard advances, the chat
  answers, the canvas takes a drag, the stack takes a swipe. Reaching the
  confirmation is the test.
- **Same data, same result.** Choosing the same things yields the same
  confirmation sentence in every model.
- **Only the UI named.** No notes, explanation panels, captions about the
  model or narrative inside the mock. Real UI text (step titles, button
  labels, chat messages the product would show) is fine.
- Form controls 16px or larger, including inputs and buttons.
- Icons are inline SVG or Lucide, never emoji or unicode symbols.
- Mobile tap targets at least 44x44px. Check both frames: a model that is
  fine at 1280px but cramped at 390px is a finding, so fix it.
- Pointer-based interactions (drag, swipe) use Pointer Events so mouse and
  touch both work, set `touch-action: none` on the dragged element, and have
  a tap alternative (tap a token, then tap a cell; Skip and Book buttons).
- No external fetches, no `localStorage`, no cross-frame communication.

Per-model notes are in [references/models.md](references/models.md): what
each model must contain to be a fair version of itself, and the usual traps.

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
- **Node not available: vanilla.** One `index.html` with a `<template
  data-label>` per model, the shared `<style>` and `<script>` pasted into
  each, and `mock-gallery.js` and `mock-gallery.css` beside it or inlined.

Take the gallery files from `resources/` if the repo is checked out, else
from the pinned commit. Never from `main`, and do not edit them:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/df0da9e/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/df0da9e/resources/mock-gallery.css
https://raw.githubusercontent.com/prmichaelsen/creative-skills/df0da9e/resources/check-render.js
```

If the feature is a **widget**, render each model inside a plain stand-in
host page (fake header, blank text blocks) at both frame sizes, as
`resources/MOCK-GALLERY.md` describes.

Do not wrap a model in `<script type="text/x-variation">`: the first inner
`</script>` ends the wrapper and the mock renders as an empty shell.

### 7. Verify

1. `node resources/check-render.js mocks/reframe-<slug>/index.html` passes at
   390x844 and 1280x800 (needs `npm i -D playwright && npx playwright
   install chromium`).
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
```

`<slug>` is a short hyphenated lowercase name for the feature (under 32
characters). Tell the caller the path, how to open it ("open in a browser;
no server required"), the runtime used, the fixed-feature block, and the
model table. Do not editorialize or recommend a winner unless asked.

---

## Verification Checklist

- [ ] Feature found (or one question asked) and pinned down as
  Feature / Data / Goal / Result
- [ ] Models differ in what the user does, not in look
- [ ] Shared `data.js` and `base.css` are injected into every model
- [ ] Every model reaches the same confirmation sentence from the same
  choices (scripted)
- [ ] Drag and swipe models have a tap alternative and use Pointer Events
- [ ] Only UI named in the mocks: no notes or narrative
- [ ] Form controls 16px or larger; tap targets 44x44px or larger
- [ ] No emoji or unicode symbols as icons
- [ ] `check-render.js` passes at both sizes; every screenshot viewed
- [ ] Runtime matched the machine (React + Vite when Node is available)
- [ ] Gallery files pinned to a commit or tag, not `main`
- [ ] Output at `mocks/reframe-<slug>/index.html`

---

## Examples

See [references/examples.md](references/examples.md) for a complete run:
"book an appointment" as wizard, chat, canvas, list and card stack.

---

## Troubleshooting

**Problem**: Two models feel like the same thing.
- **Solution**: Check what the user does in each. A list and a form, or a
  card stack and a carousel, are usually one model. Replace one.

**Problem**: A model cannot show all the data.
- **Solution**: Change its layout, not the data. A canvas that cannot pick a
  stylist can use stylists as rows.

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
