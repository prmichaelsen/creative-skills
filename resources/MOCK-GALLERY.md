# mock-gallery — reference for skills

A `<mock-gallery>` web component that displays design variations in a
gallery of scaled desktop and mobile frames. Used by gallery-output skills
(`variations`, `restyle`, `reframe`, `states`) to show output side by side.

## What it does

**Gallery view:** One row per variation. Each row has a desktop frame
(1280x800 scaled to 320x200) and a mobile frame (390x844 scaled to
164x354). A floating grid button on each frame opens a picker to jump to
any other variation. Clicking anywhere on a frame opens it full screen.

**Full-screen view:** The variation fills the viewport. A tab tucked about
60% past the right edge, above the safe area, opens a navigation panel
with links to Gallery, Previous, Next, and all variations by label.
Hash routes: `#v1`, `#v2`, ... for full screen; `#` or no hash for gallery.

**Navigation panel by width.** The panel has two layouts. The breakpoint
is **640px**: a viewport 640 CSS px wide or narrower is a phone, anything
wider is desktop. 640px keeps every phone in portrait (390 to 430px) in
the sheet and gives a landscape phone or tablet the side panel; the
220px panel then leaves at least 420px for the mock. The value lives in
two places that must change together: the `@media (max-width: 640px)`
rule in `mock-gallery.css` and the `matchMedia` query in
`mock-gallery.js`.

- **Phone (640px and narrower): bottom sheet.** The panel rises from the
  bottom edge, above the bottom safe area, at most 70% of the screen
  high. It closes on a tap outside it, on a swipe down on its grab
  handle, and whenever a variation is picked. There is no
  auto-collapse setting on phones.
- **Desktop (wider than 640px): side panel.** A 220px column on the right
  with an "Auto-collapse on swap" switch at the top, on by default. On,
  picking a variation closes the panel; it also closes on a click
  outside it. Off, the panel stays open across picks and the mock
  narrows to the space beside it instead of sitting under the panel;
  only the tab closes it. The choice is stored in `localStorage` under
  `mg-auto-collapse` (`1` on, `0` off) and survives reloads. A stored
  "off" has no effect on a phone.

## Files

- `resources/mock-gallery.js` — the component (no dependencies)
- `resources/mock-gallery.css` — the styles
- `resources/widget-host.html` — stand-in host page template for
  widget mocks
- `resources/check-render.js` — render and quality check: confirms every
  variation shows its own content, and that tap targets, control fonts and
  captions follow the mock rules (see "Verify" below)

## How a skill uses it

### 1. Provide the files

Copy both files into the output directory (next to `index.html`). If you
have the full repo checked out, copy from `resources/`; an installed
plugin's directory counts as the checkout. Otherwise fetch the pinned
commit, never the `main` branch:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/df0da9e/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/df0da9e/resources/mock-gallery.css
```

Do not edit these files. All skills share the same component; edits in one
output directory diverge from the others.

### 2. Structure the HTML output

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
  <!-- The variation: <style>, markup, and <script> tags, written as-is.
       Nothing is escaped. The label appears in the gallery row header and
       in the navigation panel; it never appears on the mock itself. -->
</template>

<template data-label="[Second axis label]">
  <!-- ... -->
</template>

</mock-gallery>

<script src="mock-gallery.js"></script>
</body>
</html>
```

Each `<template data-label="...">` holds one variation. The component
renders it in an `srcdoc` iframe at both frame sizes and wraps it in a
document shell (doctype, charset, viewport meta, `<body>`), so write the
variation as a fragment: `<style>`, markup, `<script>`. `<title>`, `<meta>`,
and the `<html>`, `<head>`, `<body>` tags are not needed; the parser drops
the three wrapper tags inside a template, so attributes on them (such as
`<body class="x">`) are lost. Style `body` from a `<style>` block instead.

**Why `<template>`.** A template's content is parsed on its own and stays
inert, so a variation can contain `<script>` tags with no escaping. The
earlier `<script type="text/x-variation">` wrapper ended at the first
`</script>` inside the variation: the HTML parser cut the block there, left
the variation's own script unterminated, and the browser never ran it. Any
interactive mock came out as an empty shell. Do not use the script wrapper.
The only text that cannot appear in a variation's inline script is a literal
closing script tag, which is the same limit any HTML page has.

The `data-label` attribute is the axis label shown in the gallery row
header (`v1 — Label`) and in the navigation panel. It identifies what
varies, not what the content is ("Visual style", "Interaction model",
"Typography", not "Dark card design").

### 3. Widget mocks

When the variation content is a widget rather than a full screen, center
the widget in a stand-in host page at the full frame size. Use
`resources/widget-host.html` as the outer wrapper and place the widget
inside the `<!-- WIDGET GOES HERE -->` comment slot.

```html
<template data-label="Minimal">
<style>
/* host page styles from widget-host.html, then widget's own styles */
</style>
  <!-- stand-in header and body content -->
  <div class="widget-slot">
    <!-- widget markup here -->
  </div>
</template>
```

Inline the host page styles into each variation's HTML; do not link to the
template file at runtime.

## React / Vite output

For a React + Vite build using `vite-plugin-singlefile`, keep each
variation as an HTML fragment file and inject it into a `<template>` with
`dangerouslySetInnerHTML`:

```jsx
import { createRoot } from 'react-dom/client';
import './mock-gallery.css';
import './mock-gallery.js';

const files = import.meta.glob('./variations/*.html', {
  query: '?raw', import: 'default', eager: true
});

createRoot(document.getElementById('root')).render(
  <mock-gallery>
    {Object.keys(files).sort().map((path, i) => (
      <template key={path} data-label={labels[i]}
        dangerouslySetInnerHTML={{ __html: files[path] }} />
    ))}
  </mock-gallery>
);
```

Two rules for React:

- A `<template>`'s JSX children are DOM children, not template content, so
  `<template>{...}</template>` is empty to the component. Always use
  `dangerouslySetInnerHTML`, which sets `template.innerHTML`.
- The component clears and rebuilds its own children, so render
  `<mock-gallery>` once and never re-render it. Keep state inside each
  variation's own `<script>`, not in React.

The bundler escapes the closing script tag inside the inlined JS string, so
the single-file output keeps working. A complete project is in
`examples/variations-habit-tracker/app/`; its built single file is
`examples/variations-habit-tracker/index.html`.

## Verify

`resources/check-render.js` opens a built `index.html` with Playwright at
390x844 and 1280x800 and checks every variation in the gallery frames and in
full screen: no page errors, a non-trivial body, and the same scripts and
elements as the markup the component received. It fails a page that still
uses the retired script wrapper.

```bash
npm i -D playwright && npx playwright install chromium
node resources/check-render.js mocks/variations-<slug>/index.html
```

On the 390x844 full-screen frame it also checks, per variation:

- **Tap targets:** every interactive element is at least 44x44 CSS px. A
  checkbox or radio inside a `<label>` counts as the label's box; a link
  inside running text is exempt.
- **Text controls:** `input`, `select`, `textarea` and buttons that show
  text compute to 16px or larger. Icon-only buttons are exempt from the
  size rule but need an accessible name (`aria-label`, `title`, or an svg
  `<title>`).
- **Instructional captions:** text that tells the viewer how to use the
  mock ("Tap any alert to mute that kind"). A mock contains only the UI.
  This is a heuristic and prints `WARN`; `--strict` fails the run on it.

Tap-target, font and name problems print `FAIL` and exit 1. Pass
`--no-quality` to run only the render checks. Fix the mock, not the check.

It catches empty and truncated mocks and these three rule breaks. It cannot
tell a wrong mock from a right one, so also screenshot each variation and
look at it.
`examples/mock-gallery/tests/variations-render.spec.js` is the same idea as
a Playwright test with per-variation expected content (a selector and text
from inside each variation).

## Axis label convention

The label names the variation axis, not its style or quality:

| Use this         | Not this                  |
|------------------|---------------------------|
| Plain list       | Minimal clean design      |
| Card stack       | Nice card layout          |
| Timeline         | Sorted by date            |
| Compact rows     | Developer-style table     |

Callers (the agent running the skill) write the labels. The convention is
enforced by the SKILL.md for each gallery-output skill, not by the
component.
