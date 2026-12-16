# Brainstorm -- ways real data for a reading list could be extreme, missing, or malformed

Seed: `input/reading-list.html`, a reading-list screen. Each book has a
cover, title, author, one-line description, a page count and a reader
count; a form adds a book; the header shows a count.

Picks are marked **[PICK]**. The fixed checklist (empty, loading, error,
full, long words, long copy, long input, 1/2/500 items, emoji, right-to-left,
very large numbers, missing images, 320 px) is always run; these ideas are
for cases the checklist does not already cover.

## A) Fields that are missing

- A book with no author **[PICK]**
- A book whose page count is `null` from the API **[PICK]**
- A book with no description at all
- A book with a blank title (whitespace only)
- A book with neither author nor description

## B) Values at the edge of valid

- Exactly one page and exactly one reader: "1 pages", "1 readers" **[PICK]**
- A page count of 0
- A negative reader count after a sync bug
- A reader count that is a decimal (4.5)
- A page count written as text ("about 300")

## C) The same thing more than once

- Three identical rows, same title and author **[PICK]**
- Same title, different authors
- Same book added twice a second apart
- A title that is also the author's name
- A list where every row is the same book

## D) Moments the data is half there

- The count says 6 books but only 4 rows arrived
- The count says 0 books but rows are present
- A row whose cover loads late, after the text
- A description that is still the string "undefined"
- A list that grows by one row while it is on screen

## E) Mess people type

- A title with leading and trailing spaces
- A title in all capitals
- A title with a line break pasted in
- A title that is only punctuation
- An author field holding "Anonymous / various / see notes"

## Bonus -- A -> B -> C chains

1. **reading list** -> library card -> overdue fine -> a book with a negative page count
2. **reading list** -> bookshelf -> two copies of the same book -> three identical rows
3. **reading list** -> bookmark -> page 1 -> one page, one reader, plural labels that no longer fit
4. **reading list** -> anonymous pamphlet -> no byline -> a book with no author
5. **reading list** -> out-of-print catalog -> unknown page count -> a page count of `null`

## Pick

Four cases join the fixed checklist: **no author**, **page count
missing**, **three identical rows**, and **one page and one reader**. They
are the strongest because each one is a plain value an API will send
sooner or later, and none of them is covered by the fixed cases. The
blank-title and half-arrived-list ideas are good too, but they ask for
behavior the mock does not have, so they would test the skill's guess
instead of the design.
