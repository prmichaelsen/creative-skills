// Every gallery entry is one case: a label (shown in the switcher only) and
// a model for the component. The component is the same in all of them.

const BOOKS = [
  ['The Left Hand of Darkness', 'Ursula K. Le Guin', 'An envoy to a winter planet where people have no fixed sex.', 304, 1204],
  ['Braiding Sweetgrass', 'Robin Wall Kimmerer', 'Indigenous wisdom and the teachings of plants.', 391, 2877],
  ['The Dispossessed', 'Ursula K. Le Guin', 'A physicist leaves an anarchist moon for its wealthy twin.', 387, 956],
  ['Piranesi', 'Susanna Clarke', 'A man lives in a house of endless halls and tides.', 272, 3410],
  ['The Overstory', 'Richard Powers', 'Nine lives drawn into the defense of old forests.', 502, 1788],
  ['Station Eleven', 'Emily St. John Mandel', 'A traveling symphony crosses a world after a pandemic.', 333, 4021]
].map(([title, author, desc, pages, readers]) => ({ title, author, desc, pages, readers }));

const book = (over) => ({ ...BOOKS[0], ...over });

// Pads a sentence list to exactly n characters.
const prose = (n) => {
  const s = 'The author follows a surveyor through three winters of unmarked country, recording weather, debts, and small kindnesses along the way. ';
  return s.repeat(Math.ceil(n / s.length)).slice(0, n);
};

const WORD_40 = 'Supercalifragilisticexpialidocious2024ab';
const URL_LONG = 'https://example.com/library/catalog/2024/fiction/long-path/segments/that-keep-going?ref=share&utm_source=newsletter&utm_campaign=winter-reading-list';
const GERMAN_TITLE = 'Donaudampfschifffahrtsgesellschaftskapitän';
const GERMAN_DESC = 'Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz';
const NO_SPACE_NAME = 'HubertBlaineWolfeschlegelsteinhausenbergerdorffSr';
const LONG_TITLE = 'The Complete and Annotated Collected Letters, Essays, and Unpublished Fragments of an Obscure Nineteenth-Century Cartographer, Volume Three';

// Replace the first book, keep the rest, so the row sits among normal ones.
const withFirst = (over) => [book(over), ...BOOKS.slice(1, 4)];

const many = (n) => Array.from({ length: n }, (_, i) => {
  const b = BOOKS[i % BOOKS.length];
  return { ...b, title: n > 6 ? `${b.title} (${i + 1})` : b.title };
});

export const CASES = [
  // The four base states
  { label: 'Empty', model: { status: 'empty', items: [] } },
  { label: 'Loading', model: { status: 'loading', items: [] } },
  { label: 'Error', model: { status: 'error', items: BOOKS } },
  { label: 'Full', model: { status: 'full', items: BOOKS } },

  // Long words
  { label: 'Long word: 40 characters', model: { status: 'full', items: withFirst({ title: WORD_40 }) } },
  { label: 'Long word: pasted URL', model: { status: 'full', items: withFirst({ title: 'Reading notes link', desc: URL_LONG }) } },
  { label: 'Long word: German compound', model: { status: 'full', items: withFirst({ title: GERMAN_TITLE, desc: GERMAN_DESC }) } },
  { label: 'Long word: name with no spaces', model: { status: 'full', items: withFirst({ author: NO_SPACE_NAME }) } },

  // Long copy
  { label: 'Long copy: title 3x', model: { status: 'full', items: withFirst({ title: LONG_TITLE }) } },
  { label: 'Long copy: 2,000-character description', model: { status: 'full', items: withFirst({ desc: prose(2000) }) } },

  // Long input
  { label: 'Long input in every field', model: { status: 'full', draft: { title: prose(400), author: prose(250) }, items: [
    { title: prose(400), author: prose(250), desc: 'Added just now.', pages: 0, readers: 1 }, ...BOOKS.slice(0, 3)] } },

  // Many items
  { label: 'Items: 1', model: { status: 'full', items: many(1) } },
  { label: 'Items: 2', model: { status: 'full', items: many(2) } },
  { label: 'Items: 500', model: { status: 'full', items: many(500) } },

  // Odd content
  { label: 'Emoji in names', model: { status: 'full', items: [
    book({ title: '\u{1F4DA} Café \u{1F319} Reads', author: 'Zoë \u{1F9D1}‍\u{1F680} Müller \u{1F1E9}\u{1F1EA}', desc: 'Night shift \u{1F989} favorites, ❤️‍\u{1F525} rated.' }),
    ...BOOKS.slice(1, 4)] } },
  { label: 'Right-to-left text', model: { status: 'full', items: [
    book({ title: 'كتاب الأمير الصغير', author: 'أنطوان دي سانت إكسوبيري', desc: 'رواية عن أمير صغير يسافر بين الكواكب.' }),
    book({ title: 'ספר היצירה Book of Creation', author: 'אברהם אבולעפיה', desc: 'Mixed Hebrew and English במשפט אחד (123).' }),
    ...BOOKS.slice(2, 4)] } },
  { label: 'Very large numbers', model: { status: 'full', items: [
    book({ pages: 1234567890123, readers: 98765432109876 }),
    book({ title: BOOKS[1].title, author: BOOKS[1].author, desc: BOOKS[1].desc, pages: 1e21, readers: 1e21 }),
    ...BOOKS.slice(2, 4)] } },
  { label: 'Missing images', model: { status: 'full', items: BOOKS.slice(0, 4).map(b => ({ ...b, missingCover: true })) } },

  // Narrow width
  { label: 'Narrow: 320 px', model: { status: 'full', width: 320, items: BOOKS } },

  // Domain cases, picked from ../brainstorm.md. The checklist above is
  // fixed; these four are what the brainstorm added for a reading list.
  { label: 'No author', model: { status: 'full', items: withFirst({ author: '' }) } },
  { label: 'Page count missing', model: { status: 'full', items: withFirst({ pages: null }) } },
  { label: 'Three identical rows', model: { status: 'full', items: [BOOKS[0], BOOKS[0], BOOKS[0], ...BOOKS.slice(1, 3)] } },
  { label: 'One page, one reader', model: { status: 'full', items: withFirst({ pages: 1, readers: 1 }) } }
];

// The four base states come first and are the only cases the shared quality
// check (check-render.js --strict) must pass; the cases after them are meant
// to show where the design breaks. A second build with VITE_BASE_ONLY=1
// holds just these four, for that check.
export const BASE_COUNT = 4;
