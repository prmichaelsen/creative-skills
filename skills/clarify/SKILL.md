---
name: clarify
description: >
  Narrow open options or underspecified requirements using a three-stage loop:
  Ask questions, Address them with research and recommendations, Record the
  decisions. Use after a brainstorm to pick among candidates, before building
  something to surface hidden assumptions, or whenever requirements are vague.
---

# clarify

**Purpose**: Three-stage loop — Ask → Address → Record — that turns open
options or vague requirements into documented decisions.
**Category**: Creative / Ideation

---

## Overview

This skill manages a clarification file through three stages:

1. **Ask**: Read the source (brainstorm output, a draft, or the chat) and
   write questions grouped by topic, each with an empty answer line.
2. **Address**: For open items or research directives, research (code, web,
   tools) and write findings and a recommendation in a comment block below
   each item.
3. **Record**: Once all items are resolved, combine answers into a decision
   list, warn about anything still partly answered, and write decisions
   where the project keeps design notes (or in chat if there is no such
   place).

The skill picks the stage from state:

- No clarification file → **Ask**
- File exists with open items → **Address**
- All items resolved → **Record**

See [references/template.md](references/template.md) for the clarification
file format. See [references/examples.md](references/examples.md) when
unsure about the expected output shape.

---

## When to Use

- After a brainstorm to narrow the candidates and decide among them
- Before building something, to surface hidden assumptions first
- When facing underspecified requirements, a vague design prompt, or a
  draft that needs elaboration before work starts
- Any time the request involves a choice that has not been made yet

---

## Prerequisites

- [ ] A topic, source document, or brainstorm output has been provided or
      can be inferred from the invocation context

---

## Stage 1 — Ask

### 1. Find or choose the clarification file location

Write the clarification file to `clarifications/<n>-<slug>.md` in the
project, incrementing `<n>` from the highest existing file. If the project
has no files or no `clarifications/` folder, write the questions in chat
and skip file creation.

### 2. Read the source

Take the source from the invocation context — a brainstorm output, a
draft, or a description from the user. If no source was provided, ask for
one and stop; otherwise proceed.

### 3. Write questions grouped by topic

Organize questions under topic headings. Each question gets an empty
answer line (`>`):

```
## Topic heading

- Question text?

>

- Another question?

>
```

**Write y/n questions with a recommendation wherever possible.** A well-
authored clarification lets the user work through the whole document
typing mostly `y` or `n`, writing prose only where they want to override.

- **Default form**: "We recommend **X** — {one-clause rationale}. Accept?
  (y/n)" — the user types `y` to accept or `n` to reject.
- **Take a stance.** If you have context to justify a preference, give one
  even when both options have tradeoffs. A confident recommendation the
  user can reject with one keystroke is cheaper than a neutral question
  that forces them to write a sentence.
- **Multi-property questions**: each sub-item gets its own recommendation
  and `>` line.
- **Reserve prose-answer questions** for genuinely open-ended items (names,
  free-text descriptions). If a question could plausibly be y/n with a
  recommendation, do that instead.

Aim for 5–20 questions in 2–5 topic groups.

### 4. Present the file (or inline questions)

If a file was created, name it and explain how to answer. If inline in
chat, present the questions directly.

---

## Stage 2 — Address

Run this stage after the user has answered some questions. Detect which
items to address:

- **Empty `>` line** with a research directive ("research this", "look into
  this", "agent: ...") → research and write a `[Agent — Researched]`
  comment block below the `>` line.
- **User answer** that surfaces a tradeoff or needs follow-up research →
  write an `[Agent Analysis]` comment block.
- **User question in a comment block** → respond with a new comment block.

Comment block format — see
[references/comment-blocks.md](references/comment-blocks.md).

**Rules:**
- Never modify the user's `>` answer lines.
- After every comment block, add a blank `>` line to allow the user to
  respond.
- Only generate a comment block when you have something substantive to add.
  Clear, complete answers that need no follow-up should be skipped.
- If a recommendation ends with a yes/no call, end the comment block with
  "Would you like to accept this recommendation? (yes/no)".

---

## Stage 3 — Record

Run this stage when all questions have been answered.

### 1. Compile decisions

For each answered question, extract the decision: what was decided and why.
A later answer overrides an earlier one on the same topic. Flag
contradictions explicitly.

### 2. Warn about partial answers

If any question still has an empty `>` line, list it and ask whether to
proceed with the answered portions only.

### 3. Write decisions

Write a list of decisions grouped by topic. Format:

```
## Decisions — <topic>

| Decision | Choice | Rationale |
|----------|--------|-----------|
| ...      | ...    | ...       |
```

Write to wherever the project keeps design notes — if unclear, ask the
user; if no such place exists, write to chat.

### 4. Mark the clarification captured

Add a line at the top of the clarification file: `Status: Captured`.

---

## Verification Checklist

After running this skill, verify:

- [ ] Stage was identified correctly (Ask / Address / Record)
- [ ] Ask: questions grouped by topic, all with `>` answer lines
- [ ] Ask: y/n recommendations with rationale on binary questions
- [ ] Address: research directives honored; `[Agent — Researched]` blocks
      written
- [ ] Address: `>` response lines never modified
- [ ] Address: each comment block followed by a blank `>` line
- [ ] Record: decisions compiled without contradiction
- [ ] Record: partial answers flagged before proceeding

---

## Notes

- Output is the clarification file or inline questions plus comment blocks.
  No other artifact is produced unless Record writes a decision doc.
- The three-stage structure keeps Ask cheap (no research cost), Address
  focused (only open items), and Record final (decisions, not questions).
- To generate the candidates you're clarifying among, use the
  [brainstorm](../brainstorm/SKILL.md) skill first.

---

**Status**: Production Ready
