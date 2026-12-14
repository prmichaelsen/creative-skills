# Clarification file template

A clarification file holds questions and answers for one decision area.

## File naming

`clarifications/<n>-<slug>.md`

Where `<n>` is the next integer after the highest existing clarification
number, and `<slug>` is a short kebab-case description of the topic
(e.g., `clarifications/3-api-shape.md`).

## Structure

```markdown
# Clarifications — <title>

**Topic:** <one-line description of what this clarification resolves>
**Date:** <ISO 8601>

---

## <Topic heading 1>

- <Question text, phrased as y/n with recommendation wherever possible>

>

- <Question text>

>

## <Topic heading 2>

- <Question text>

>
```

## Answering

Type your answer after the `>` on the line below each question:

```markdown
- We recommend storing settings in YAML. Accept? (y/n)

> y
```

For a question you want the agent to research:

```markdown
- Which database driver performs best at this query pattern?

> research this
```

For a question you want to override with prose:

```markdown
- We recommend a single settings file. Accept? (y/n)

> n — keep one file per environment for deployment reasons
```

## Comment blocks

The agent writes its research and analysis as HTML comment blocks, which
are visible when editing but hidden when rendered. See
[comment-blocks.md](comment-blocks.md) for format details.

## Status line

Add `Status: Captured` at the top once all decisions have been recorded.
