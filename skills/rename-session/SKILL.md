---
name: rename-session
description: Rename the current Claude Code Remote session after what the conversation is working on, keeping the number label of the old title (e.g. "006") and adding a "%" marker once context passes 100,000 tokens. Use when the user says "rename the session", "pick a new name for this session", "retitle this", "name the session after what we're doing", or invokes /rename-session.
metadata:
  version: 0.4.0
---

# Rename session

Give the current session a title that says what it is working on,
while keeping the number label the user relies on to tell sessions
apart, and flagging when the context is due for compaction.

Title shape: `<label> [%] <topic>`, for example
`006 % scry: daemon, mod, expansion, channels`.

## Steps

1. Call `mcp__claude-code-remote__get_session` with no arguments. Read
   `ccr.id`, `ccr.title` and
   `ccr.external_metadata.context_usage.used_tokens`.
2. Keep the old title's label: its first space-separated word when
   that word is a label rather than part of the topic. A label is a
   bare number by default (`007`). If the old label carries a prefix
   (`host-007`), keep only the number (`007`) unless the user asked
   for a prefix. Never renumber it. If the user names a label or a
   prefix, use theirs. If the old title has no label word, use no
   label. Drop any old `%` marker; step 3 decides it fresh.
3. Context marker: if `used_tokens` is 100,000 or more, put `%` right
   after the label. Below 100,000, no marker. `%` is the only marker;
   blocked and idle state already show as the sidebar's status dot.
4. Write the topic part from the conversation, not from memory files.
   The title is read in a narrow sidebar, so the front of it must
   carry the meaning and it must be short:
   - The product or repo first, abbreviated only where the user
     already uses the abbreviation (`dash` for dashboard), then a
     colon, then 2 to 5 workstreams joined by commas.
   - One word per workstream. Abbreviate wherever the abbreviation is
     still obvious: `analytics` → `anlyt`, `multi-model` → `models`,
     `insights` → `insights`, `/voice` → `voice`, `config` → `cfg`,
     `deploy` → `deploy`, `directive` → `dir`. Prefer a common short
     word over an invented abbreviation when both are short.
   - Order workstreams by priority, highest first: (1) what the
     conversation is focused on right now; (2) work waiting on the
     user's decision; (3) other work still in flight; (4) finished
     work, only if room remains. Drop anything that fell off the end.
     Skip one-off questions.
   - Lowercase except proper nouns. No emoji, no slashes. Aim for 40
     characters or fewer including the label and marker; never more
     than 50.
5. Call `mcp__claude-code-remote__set_session_title` with the session id
   and the assembled title.
6. Tell the user the old and new title in one line. If the user gave
   the name themselves, use it verbatim with the label and marker and
   skip step 4.
7. First run only: check memory for a saved choice about refreshing
   the `%` marker (memory name `feedback-session-title-context-marker`).
   If there is none, ask once, as a lettered question:
   - `a` Refresh the marker at the end of every turn in every session
   - `s` Refresh it only when the session is renamed

   Save the answer to memory under that name and never ask again.

## Refreshing the marker between renames

When the saved choice is "every turn": at the end of each turn, call
`get_session` and compare `used_tokens` with 100,000. Only if that
flips whether the title should carry `%`, re-title with the same label
and topic, adding or removing the marker. Do not rewrite the topic and
do not announce the change.

## Example

Old: `007 notes_2`, 140,000 tokens used
New: `007 % dash: insights, voice, anlyt, models`

## If the tools are missing

Outside a Claude Code Remote session there is no session title to set.
Say so; do not rename anything else (branches, files, worktrees) as a
substitute.
