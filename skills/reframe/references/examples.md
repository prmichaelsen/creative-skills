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

## Model table

| # | Model      | How the user finishes the task                           |
|---|------------|----------------------------------------------------------|
| 1 | Wizard     | Four steps (service, stylist, time, review); Next, Book  |
| 2 | Chat       | Taps a chip or types ("a haircut", "Ana", "tue 9"); yes  |
| 3 | Canvas     | Drags a service onto an open stylist x time cell; Book   |
| 4 | List       | Picks a row in Service, Stylist and Time; presses Book   |
| 5 | Card stack | Picks a service; swipes right on a time card; Confirm    |

What differs is what the user does. The data, the palette, the type and the
confirmation view are the same five times.

## Output

```
examples/reframe-book-appointment/index.html     (built single file)
examples/reframe-book-appointment/app/           (Vite project)
  src/data.js                                    shared data + confirmation
  src/base.css                                   shared visual style
  src/variations/01-wizard.html ... 05-card-stack.html
examples/reframe-book-appointment/screenshots/
```

Rebuild: `cd app && npm install && npm run build`, then copy
`app/dist/index.html` over `index.html`.

## Verification

- `node resources/check-render.js examples/reframe-book-appointment/index.html`
  passes at 390x844 and 1280x800 for all five models.
- `examples/mock-gallery/tests/reframe-render.spec.js` (34 tests, desktop and
  mobile): every model reaches the confirmation "Haircut with Ana, Tue 17 at
  9:00"; the canvas takes a real drag and a tap-then-tap, and refuses a closed
  slot; the chat answers text it cannot parse; the card stack takes a real
  swipe; every form control is 16px or larger.
- Screenshots viewed one by one in `screenshots/`: `gallery-phone.png`,
  `gallery-desktop.png`, and `phone-v1-start.png` ... `phone-v5-mid.png`,
  `desktop-v1-start.png` ... `desktop-v5-mid.png` (start of each model, and
  partway through the task). Problems found and fixed while viewing: the
  canvas chip text was clipped at 390px (now an icon chip), and "Beard trim"
  wrapped in the card stack's service selector.
