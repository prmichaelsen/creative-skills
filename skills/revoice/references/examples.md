# revoice — example run

**Source:** `examples/revoice-plant-reminders/source/index.html`, a landing
page for a plant-watering reminder app called Fernly (hero, three feature
cards, an empty "Your garden" panel, a signup form with an error message,
two pricing cards, a footer).
**Runtime path used:** React + Vite (singlefile); Node was available
**Output:** `examples/revoice-plant-reminders/index.html`
**Fields:** 37, **Voices:** 10

---

## Fields (excerpt of 37)

| Field                | Role        | Original                                    |
|----------------------|-------------|---------------------------------------------|
| `nav.signin`         | link        | Sign in                                     |
| `hero.title`         | heading     | Never forget to water a plant again         |
| `hero.cta`           | button      | Start free                                  |
| `garden.empty.title` | empty state | No plants yet                               |
| `signup.placeholder` | placeholder | you@example.com                             |
| `signup.error`       | error       | That email doesn't look right. Check it...  |
| `free.price`         | label       | $0                                          |
| `footer.terms`       | link        | Terms                                       |

"Start free" appears twice (hero and the free plan), so it is two fields.
The error appears after submitting an empty form; the source already kept it in a `hidden` paragraph that its script reveals, so it was markup and became a field without any change to the source. The brand name Fernly and the price amount stayed
fixed in every voice.

---

## Voices

| #  | Label                  | Where it came from                                                 |
|----|------------------------|--------------------------------------------------------------------|
| 1  | Airline captain        | Category A, who is speaking                                        |
| 2  | Meditation guide       | Category B, emotional temperature                                  |
| 3  | 1950s radio announcer  | Category C, era and medium                                         |
| 4  | Telegram               | Category D, sentence mechanics                                     |
| 5  | Fussy grandmother      | Category E, relationship to the reader                             |
| 6  | Weather forecaster     | plant reminder -> watering can -> cloud -> weather forecaster      |
| 7  | Sleepy roommate        | plant reminder -> alarm clock -> snooze button -> sleepy roommate  |
| 8  | Museum docent          | plant reminder -> fern -> dinosaur -> museum docent                |
| 9  | Wistful poet           | plant reminder -> leaf -> autumn -> wistful poet                   |
| 10 | Wedding vows           | plant reminder -> commitment -> wedding -> wedding vows            |

The same two fields in three of the ten voices:

| Field        | Airline captain                              | Telegram                     | Sleepy roommate                          |
|--------------|----------------------------------------------|------------------------------|------------------------------------------|
| `hero.title` | Cleared for watering. No plant left behind.  | Water plants. Forget nothing. Stop. | Ugh, fine, I'll remind you to water the plant |
| `signup.error` | We are unable to read that email address. Please check it and try again. | Email invalid. Correct. Retry. | That's not an email. Maybe a typo? Look again and try one more time, thanks. |

---

## Output

```
examples/revoice-plant-reminders/index.html            (built single file)
examples/revoice-plant-reminders/source/index.html     (the source page)
examples/revoice-plant-reminders/app/                  (Vite project)
examples/revoice-plant-reminders/app/src/skeleton.html (source with {{slots}})
examples/revoice-plant-reminders/app/src/fields.json   (the 37 fields)
examples/revoice-plant-reminders/app/src/voices/*.json (one file per voice)
```

Open `index.html` in a browser. No server required. Rebuild with
`cd app && npm install && npm run build`, then copy `app/dist/index.html`
over `index.html`.

---

## Verification

- `node skills/revoice/scripts/check-copy.js app/src source/index.html`
  (from the example folder): 37 fields, 37 slots, 10 voices, ok.
- `node resources/check-render.js examples/revoice-plant-reminders/index.html`
  passes at 390x844 and 1280x800 for all ten voices.
- `npx playwright test` in the example folder: 44 tests (22 in each of the
  desktop and mobile projects). Per voice: all fields present, originals
  gone, the label only in the switcher, identical element sequence in every
  voice, no horizontal overflow, the error state shows the voice's error
  text, form controls 16px or larger.
- Screenshots in `screenshots/`, each viewed before committing:
  `gallery-phone.png`, `gallery-desktop.png`, `phone-v1.png` to
  `phone-v10.png` and `desktop-v1.png` to `desktop-v10.png` (full length),
  and `phone-v2-error.png` and `phone-v7-error.png` (error state).

---

## Notes

- The longer voices reflow, and that is shown as it is. At 390 wide, the
  fussy grandmother and sleepy roommate navigation links wrap to two lines
  and the poet's do too; the layout was not adjusted to hide it.
- The Telegram voice is the shortest by far; the wedding vows and museum
  docent are the longest. The gap is the information the gallery is for.
- Fields left in their original wording are limited to a few neutral words
  (`Pro`, `Privacy`) and the price amount in a few voices; `check-copy.js`
  lists them as warnings.
