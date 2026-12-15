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
60% past the right edge, above the safe area, slides out a navigation
panel with links to Gallery, Previous, Next, and all variations by label.
Hash routes: `#v1`, `#v2`, ... for full screen; `#` or no hash for gallery.

## Files

- `resources/mock-gallery.js` — the component (no dependencies)
- `resources/mock-gallery.css` — the styles
- `resources/widget-host.html` — stand-in host page template for
  widget mocks

## How a skill uses it

### 1. Provide the files

Copy both files into the output directory (next to `index.html`). If you
have the full repo checked out, copy from `resources/`. Otherwise fetch:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/resources/mock-gallery.js
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/resources/mock-gallery.css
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

<script type="text/x-variation" data-label="[Axis label]">
<!-- Full HTML of the variation here. Self-contained: includes its own
     <html>, <head>, <style>, and <body>. The label appears in the gallery
     row header and in the navigation panel; it never appears on the mock
     itself. -->
</script>

<script type="text/x-variation" data-label="[Second axis label]">
<!-- ... -->
</script>

</mock-gallery>

<script src="mock-gallery.js"></script>
</body>
</html>
```

Each `<script type="text/x-variation">` block holds a complete standalone
HTML document (its own DOCTYPE, head, and body). The component renders it
in an `srcdoc` iframe at both frame sizes.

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
<script type="text/x-variation" data-label="Minimal">
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
/* host page styles from widget-host.html, then widget's own styles */
</style>
</head><body>
  <!-- stand-in header and body content -->
  <div class="widget-slot">
    <!-- widget markup here -->
  </div>
</body></html>
</script>
```

Inline the host page styles into each variation's HTML; do not link to the
template file at runtime.

## React / Vite output

For a React + Vite build using `vite-plugin-singlefile`:

```js
// main.js or entry file
import './mock-gallery.css';
import './mock-gallery.js';
```

Add variations via JSX or string injection before the bundle is written.
The component is a custom element; React renders it like any other HTML
element. Vite + singlefile will inline both files into the output HTML.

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
