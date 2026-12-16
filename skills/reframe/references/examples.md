# reframe: example run

**Feature:** "book an appointment" (a salon booking)
**Type:** Screen (flow)
**Count:** 5 (default)
**Runtime path used:** React + Vite (singlefile); Node was available
**Output:** `examples/reframe-book-appointment/index.html`

---

## The fixed part

```
Feature:  Book an appointment
Data:     3 services (Haircut 45 min $40, Color 90 min $95, Beard trim
          20 min $20), 3 stylists (Ana, Ben, Cy), 3 days (Tue 17, Wed 18,
          Thu 19) x 4 times (9:00, 10:30, 13:00, 15:30); each stylist has
          4 open slots
Goal:     one booking = a service, a stylist and a time
Result:   "Haircut with Ana, Tue 17 at 9:00" (the task the checks run)
```

## Brainstorm

Framing: "interaction models for booking an appointment, same data and
same goal". The full 30 ideas are in
`examples/reframe-book-appointment/brainstorm.md`, with the picks marked
(`[picked: ...]`) and the reasoning under the list. Five categories of five
ideas (who takes the initiative; where the choice lives in space; how much
is on screen at once; what the user decides first; the physical gesture)
plus five A -> B -> C chains. Two of the five picks came from the chains:
"booking -> airline seat -> seat map" and "booking -> restaurant
reservation -> the usual -> proposals".

## Model table

| # | Model            | How the user finishes the task                           |
|---|------------------|----------------------------------------------------------|
| 1 | Sentence         | Taps three blanks in "I would like a ... with ... on ..."; Book |
| 2 | Command line     | Types "haircut ana tue 9" or taps a result; Enter, Book  |
| 3 | Seat map         | Picks a service; taps a lit cell of a stylist x time grid; Book |
| 4 | Open-slots board | Picks a service; narrows a flat list with filter chips; taps a row; Book |
| 5 | Proposals        | Picks a service; takes one of three ready-made bookings  |

What differs is what the user does. The data, the palette, the type and the
confirmation view are the same five times. The usual wizard, chat, canvas,
list and card stack were not picked: they are ordinary answers to this
feature, and the brainstorm did not rank them above these five for it.

## Output

```
examples/reframe-book-appointment/index.html     (built single file)
examples/reframe-book-appointment/brainstorm.md  (30 ideas, picks marked)
examples/reframe-book-appointment/app/           (Vite project)
  src/data.js                                    shared data + confirmation
  src/base.css                                   shared visual style
  src/variations/01-sentence.html ... 05-proposals.html
examples/reframe-book-appointment/screenshots/
```

Rebuild in a temporary directory so `node_modules` stays out of the repo:
copy `app/` to `mktemp -d`, run `npm install && npm run build` there, then
copy `dist/index.html` over `index.html`.

## Verification

- `node resources/check-render.js --strict examples/reframe-book-appointment/index.html`
  passes at 390x844 and 1280x800 for all five models: no page errors, no
  empty frames, tap targets 44x44px or larger, text controls 16px or
  larger, no how-to captions.
- `examples/mock-gallery/tests/reframe-render.spec.js` (36 tests, desktop and
  mobile): every model reaches the confirmation "Haircut with Ana, Tue 17 at
  9:00"; the sentence refuses a time the chosen stylist has closed; the
  command line takes Enter on the top result and refuses a closed slot; the
  seat map will not select a taken cell; the board's filters narrow the
  openings; "More times" on a proposal changes that stylist's time; every
  form control is 16px or larger.
- Screenshots viewed one by one in `screenshots/`: `gallery-phone.png`,
  `gallery-desktop.png`, and `phone-v1-start.png` ... `phone-v5-mid.png`,
  `desktop-v1-start.png` ... `desktop-v5-mid.png` (start of each model, and
  partway through the task). Nothing clipped or overflowing at 390px.
