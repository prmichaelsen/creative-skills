# restyle - example run

**Source:** `examples/restyle-habit-checklist/source/index.html`, a daily
habit checklist (a header, a progress bar, six habit rows with a checkbox,
a name, and a streak). It is the Checklist version from the `variations`
habit-tracker example, saved as a standalone page.
**Invocation:** `/creative:restyle examples/restyle-habit-checklist/source/index.html`
**Count:** 5 (default)
**Runtime path used:** React + Vite (singlefile); Node was available
**Output:** `examples/restyle-habit-checklist/index.html`

---

## 1. Source

Light gray page, white rows, 22px bold system-sans heading, a 4px black
progress bar, rounded-square checkboxes. Two habits done, four not. The
source stylesheet is 17 rules.

## 2. Base

`app/src/base.html` is the source's markup and script with three changes:

- the `<style>` block is gone,
- the inline `style="width:0%"` on the progress fill is gone (the script
  sets the width on load),
- the checkmark's `stroke="#fff"` is now `stroke="currentColor"`, so each
  style sets the check color with `color`.

`check-base.js` confirms the base plus the source stylesheet (and
`.checkbox{color:#fff}` for the check) renders pixel-identical to the
source at 390x844 and 1280x800.

## 3. Brainstorm and picks

The styles were not chosen from a list in the skill. The skill ran
brainstorm on "visual styles for a daily habit checklist, keeping layout
and copy unchanged" (`/creative:brainstorm` was installed): five
categories of five ideas (print eras, screens and machines, materials and
light, mood and time of day, who it is for) and five A -> B -> C chains,
30 ideas in all. The full list is
`examples/restyle-habit-checklist/brainstorm.md`, with the five picks
marked. The picks give the best experiences for this screen with a spread:
quiet and light (Editorial paper), hard four-tone pixels (Handheld LCD),
one chain idea as the surprise (habit checklist -> tick -> pencil ->
graph paper: Blueprint), loud primaries (Toy box), and a dark blurred
gradient (Dusk glass). Ideas that needed structure the source does not
have (a ledger's columns, a departure board's tiles) were left out.

## 4. Style table

| # | Style label     | Type             | Color              | Surface        | Decoration | Shape   |
|---|-----------------|------------------|--------------------|----------------|------------|---------|
| 1 | Editorial paper | Serif, italics   | Cream, oxblood     | Flat, rules    | Low        | Square  |
| 2 | Handheld LCD    | Bold monospace   | Four greens        | Flat, offset   | Medium     | Square  |
| 3 | Blueprint       | Drafting mono    | Blue, white        | Grid, outlines | Medium     | Circle  |
| 4 | Toy box         | Fat rounded sans | Primaries          | Thick, hard    | High       | Pill    |
| 5 | Dusk glass      | Light sans       | Gradient, white    | Blur, glass    | Medium     | Rounded |

Dimensions that differ, pair by pair, are listed by `check-restyle.js`;
every pair differs on at least three of type, color, shape, surface.

## 5. Output

```
examples/restyle-habit-checklist/index.html        (built single file)
examples/restyle-habit-checklist/brainstorm.md     (the 30 ideas, picks marked)
examples/restyle-habit-checklist/source/           (the input mock)
examples/restyle-habit-checklist/app/              (Vite project)
  src/base.html                                    shared markup + script
  src/styles/01-editorial-paper.css ... 05-dusk-glass.css
  src/main.jsx                                     <style> + base, per style
examples/restyle-habit-checklist/screenshots/      phone and desktop, each style
examples/restyle-habit-checklist/tests/            render and identity tests
```

Rebuild in a temporary directory so no `node_modules` or `dist` lands
in the repo: copy `app/` to `mktemp -d`, run `npm install && npm run
build` there, then copy its `dist/index.html` over `index.html`. In a
real run the output folder is just `index.html` and `brainstorm.md`; the
`app/` project, `source/`, `tests/` and `screenshots/` here are kept so
the example can be read and re-run.

## 6. Checks run

```
node resources/check-render.js --strict examples/restyle-habit-checklist/index.html
node skills/restyle/scripts/check-restyle.js \
  examples/restyle-habit-checklist/index.html \
  examples/restyle-habit-checklist/source/index.html
cd examples/restyle-habit-checklist && npm install && npx playwright test
```

All pass: five styles render at both sizes, the markup outside `<style>` is
identical across them, the element sequence and text match the source, and a
tap on a habit row toggles it in every style. Every screenshot in
`screenshots/` was opened and looked at.

## What the skill printed

Style table (above) and:

```
mocks/restyle-habit-checklist/index.html
mocks/restyle-habit-checklist/brainstorm.md
Open in a browser. No server required. Runtime: React + Vite (singlefile).
```
