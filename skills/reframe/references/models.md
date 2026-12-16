# Interaction models: what a fair version contains

These are notes for some common models, for use after the brainstorm has
picked one. They are not a menu: the skill chooses its models by
brainstorming from the feature, and the picks are often not on this page.

Each model below is a checklist for building it honestly. A model built
half-way (a "chat" that is a list with bubbles) teaches nothing in the
gallery.

## Wizard

- One decision per step, a visible progress indicator, Back and Next.
- Next is disabled until the step is valid; Back keeps earlier answers.
- A final review step that states the result before the commit action.
- Trap: a wizard whose steps hold three questions each is a form.
- Trap: changing an earlier answer must clear later answers that depended
  on it (a new stylist clears the chosen time).

## Chat

- A log of messages, a composer with a text input, and quick-reply chips for
  the expected answers. The input must work: parse a free-text reply for the
  same choices the chips offer, and answer an unrecognised message instead
  of ignoring it.
- A short reply delay (a few hundred ms) so the exchange reads as a
  conversation; scripts wait for the next message, not a fixed time.
- The assistant restates the result and asks for confirmation before it
  finishes.
- Trap: chips only, no working input, is a wizard in bubbles.

## Canvas

- A spatial board where position carries meaning (stylist by time slot, a
  floor plan, a timeline) and items are dragged onto it.
- Valid targets look valid (dashed, tinted); invalid ones look closed and
  refuse a drop.
- Tap-to-place as an alternative: tap the item, then tap the target.
- Pointer Events, `touch-action: none` on the draggable, a ghost that
  follows the pointer, and `elementFromPoint` to find the drop target.
- Trap: a canvas that only needs one drop and no spatial reasoning is a
  list with extra steps. The board must make the data's structure visible.

## List

- Everything on one scrollable page: sections for each part of the task,
  single-choice rows, a persistent action bar that shows the current
  selection and a disabled-until-ready primary button.
- Choices that depend on earlier ones stay visible but disabled.
- Preserve scroll position when a choice re-renders the page.

## Card stack

- One option at a time, as a card, with the next two peeking behind it.
- Swipe right takes the option, swipe left skips it. Provide Skip and Take
  buttons for the same actions. Taking opens a confirmation.
- A threshold (about 90px) before a swipe commits; a smaller drag springs
  back. A stamp (BOOK or SKIP) fades in with the drag.
- Order the deck by the most likely choice first.
- Trap: a stack of three cards that mirrors the wizard's steps is a wizard.
  Each card should be a complete option the user can accept.

## Other models

- **Table/grid**: edit in place; show validation inline; keyboard moves
  between cells.
- **Command**: one input; results filter as you type; Enter runs the top
  result; arrow keys move.
- **Map/timeline**: choose by position; hover or tap shows detail.
- **Form**: all fields visible, submit at the end, errors beside the field.
