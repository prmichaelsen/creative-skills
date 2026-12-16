# States: case catalog

The exact strings and counts the `states` skill uses. Use them as written
so two runs on two mocks stress the same things. Adapt only the field a
string goes into (a mock with "name" instead of "title" puts the title
strings in "name").

Each row is one gallery entry. The label is what appears in the switcher.

## States

| Label   | Model                                                         |
|---------|---------------------------------------------------------------|
| Empty   | Zero items. The empty screen replaces the list.               |
| Loading | Five placeholder rows with a shimmer. Counts show nothing.    |
| Error   | The error screen with a working retry. Retry shows Full.      |
| Full    | Six realistic items, every field filled, every image present. |

## Long words

Apply to one item (the first), in the field named. Other items stay normal.

| Label                          | Field       | String                                                                                                                  |
|--------------------------------|-------------|-------------------------------------------------------------------------------------------------------------------------|
| Long word: 40 characters       | title       | `Supercalifragilisticexpialidocious2024ab` (40 characters, no break opportunity)                                        |
| Long word: pasted URL          | description | `https://example.com/library/catalog/2024/fiction/long-path/segments/that-keep-going?ref=share&utm_source=newsletter&utm_campaign=winter-reading-list` |
| Long word: German compound     | title       | `Donaudampfschifffahrtsgesellschaftskapitän`; description: `Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz` |
| Long word: name with no spaces | person name | `HubertBlaineWolfeschlegelsteinhausenbergerdorffSr`                                                                     |

If the mock has no title/description split, put the string in the longest
text field.

## Long copy

| Label                                   | Field       | Length                                                                  |
|-----------------------------------------|-------------|-------------------------------------------------------------------------|
| Long copy: title 3x                     | title       | Three times the longest title in Full. Example: `The Complete and Annotated Collected Letters, Essays, and Unpublished Fragments of an Obscure Nineteenth-Century Cartographer, Volume Three` |
| Long copy: 2,000-character description  | description | Exactly 2,000 characters of ordinary prose, built by repeating one sentence and cutting at 2,000 |

## Long input

| Label                    | Model                                                                                      |
|--------------------------|--------------------------------------------------------------------------------------------|
| Long input in every field | Every text input in the mock holds far more than expected: 400 characters in the main field, 250 in each other one (ordinary prose, with spaces). If the mock lets the user submit, show the result of submitting it as the first row. |

## Many items

Apply to every list in the mock, one entry per count.

| Label      | Model                                                                                     |
|------------|-------------------------------------------------------------------------------------------|
| Items: 1   | One item. Any count in the header says the singular (`1 book`).                           |
| Items: 2   | Two items.                                                                                |
| Items: 500 | Five hundred items, titles numbered so row 500 can be told from row 1. Built at run time. |

## Odd content

| Label               | Model                                                                                    |
|---------------------|------------------------------------------------------------------------------------------|
| Emoji in names      | Emoji in user-entered names and text: ordinary emoji, a ZWJ sequence, a flag, a heart with a variation selector. They are content, never icons. Example name: `📚 Café 🌙 Reads`, person: `Zoë 🧑‍🚀 Müller 🇩🇪`. |
| Right-to-left text  | One item entirely in Arabic (title, person, description), one in Hebrew mixed with English and a number. The mock's own direction stays left-to-right. |
| Very large numbers  | Every number field holds a large value: `1234567890123` in one row, `1e21` in another (it formats as `1,000,000,000,000,000,000,000`). |
| Missing images      | Every image fails to load. Use a source that cannot decode (`data:image/png;base64,AAAA`), not a network address. |

Right-to-left strings used in the example:

- Arabic title `كتاب الأمير الصغير`, person `أنطوان دي سانت إكسوبيري`,
  description `رواية عن أمير صغير يسافر بين الكواكب.`
- Hebrew mixed `ספר היצירה Book of Creation`, person `אברהם אבולעפיה`,
  description `Mixed Hebrew and English במשפט אחד (123).`

## Narrow width

| Label          | Model                                                                                   |
|----------------|-----------------------------------------------------------------------------------------|
| Narrow: 320 px | The Full state with the screen 320 px wide, centered on a darker backdrop so the edges show. Nothing else changes. |

## Order

The gallery order is the order of this file: states, long words, long copy,
long input, many items, odd content, narrow width. Skipped cases leave no
gap and no placeholder entry.
