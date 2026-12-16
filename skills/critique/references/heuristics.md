# Heuristics used by critique

The default set for a screen or widget: ten usability heuristics (N1 to N10)
and seven accessibility and size checks (A1 to A7). Cite the ID and name in
every finding. Sources are listed with each heuristic; the A checks that are
suite conventions rather than standards say so.

Severity scale (1 to 4) is Nielsen's severity rating without the 0 ("not a
problem"):
<https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/>

---

## N: Nielsen's 10 usability heuristics

Source for all ten: Jakob Nielsen, "10 Usability Heuristics for User
Interface Design", Nielsen Norman Group.
<https://www.nngroup.com/articles/ten-usability-heuristics/>

| ID  | Name                                          | What to check                                                                 |
|-----|-----------------------------------------------|-------------------------------------------------------------------------------|
| N1  | Visibility of system status                   | After every action, does the screen show what happened and where things stand? Counts, progress, current position, saved or not. |
| N2  | Match between system and the real world       | Words, units, icons and metaphors the person already knows. Labels that are internal jargon. Numbers that mean nothing to the user ("50%" of a yes/no task). |
| N3  | User control and freedom                      | Can a mistaken action be undone or left? A way out of every state, including overlays and end screens. |
| N4  | Consistency and standards                     | Same thing looks and behaves the same everywhere; platform conventions followed. One state shown two ways, or two states shown the same way. |
| N5  | Error prevention                              | Is the mistake possible at all? Controls too close together, destructive actions one tap away, states that let the screen contradict itself. |
| N6  | Recognition rather than recall                | Is what is needed visible, or must it be remembered? Icon-only controls, hidden gestures, information that is on a previous screen. |
| N7  | Flexibility and efficiency of use             | Shortcuts for frequent actions, fewer taps for common paths, bulk actions where lists get long. |
| N8  | Aesthetic and minimalist design               | Every element earns its place. Competing emphasis, redundant encodings, decoration that outranks the primary action. |
| N9  | Help users recognize, diagnose, and recover from errors | Plain-language messages, saying what happened and what to do. N/A when the artifact has no error states; say so. |
| N10 | Help and documentation                        | Needed only where the task is not self-evident. Do not flag its absence on a simple screen. |

When a heuristic does not apply to the artifact (N9 on a read-only page),
the coverage row says `No findings. Not applicable: <why>.`

---

## A: Accessibility and size checks

### A1. Text contrast

WCAG 2.2 success criterion 1.4.3 Contrast (Minimum), level AA: text needs a
contrast ratio of at least 4.5:1 against its background; large text (24px
and up, or 18.66px and up when bold) needs 3:1.
<https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html>

Test: `measure.js` reports every failing text node with its ratio. Dimmed
"done" states are not exempt unless the text is purely decorative.

### A2. Non-text contrast

WCAG 2.2 SC 1.4.11 Non-text Contrast, level AA: parts of controls and
graphics needed to understand the interface (borders of inputs, icons,
progress and state indicators) need 3:1 against adjacent colors.
<https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>

Test: read the fill and border colors from the source and compute the ratio
between the indicator and what surrounds it, and between the "on" and "off"
states of a two-state indicator. `measure.js` does not do this one.

### A3. Target size

Two published thresholds, both from WCAG 2.2, and one suite floor:

- SC 2.5.8 Target Size (Minimum), level AA: at least 24x24 CSS px, unless
  spacing or an equivalent target covers it.
  <https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html>
- SC 2.5.5 Target Size (Enhanced), level AAA: at least 44x44 CSS px.
  <https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html>
- Suite floor for mobile mocks: 44x44, matching the `variations` skill.

Test: `measure.js` lists every interactive element under 44px in either
direction. A small visible control inside a larger tappable row or card is
a lower severity than an isolated small control; say which it is.

### A4. Keyboard and accessible names

- WCAG 2.2 SC 2.1.1 Keyboard, level A: everything operable by mouse or
  touch is operable from the keyboard.
  <https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html>
- WCAG 2.2 SC 4.1.2 Name, Role, Value, level A: controls expose a name, a
  role and their state. Six buttons all named "Mark done" fail the intent,
  since no name says which habit; a toggle with no checked state fails the
  "value".
  <https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html>

Test: `measure.js` reports click handlers on elements that cannot take
focus, controls with no name, and names shared by several controls. State
exposure (`aria-pressed`, `aria-checked`) is read from the source.

### A5. Color is not the only signal

WCAG 2.2 SC 1.4.1 Use of Color, level A: color alone is not the only way to
show a state, an action or a response.
<https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html>

Test: describe the screen in grayscale. If done and not-done, selected and
not-selected, or today and not-today differ only by hue, it is a finding.

### A6. Form control text size

Suite convention: text fields, selects and textareas use a font size of 16px
or larger. iOS Safari zooms the page when a focused text field is set below
16px; this is browser behavior, not a published standard.

Test: `measure.js` lists `controls` with their computed font size. A page
with no form controls has no findings here; say so.

### A7. Minimum text size

Suite convention, not a standard: body and label text of 12px or larger;
anything under 12px is a finding unless it is non-essential decoration. 11px
and 10px labels are the common offenders.

Test: `measure.js` lists text under 12px.

---

## Adding a heuristic set

To review against another list (Laws of UX, a brand's design rules, a
domain checklist), give each item an ID and a one-line test, cite its
source, and use those IDs in the review. Keep severity 1 to 4.
