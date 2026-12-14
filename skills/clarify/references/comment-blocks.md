# Comment block format

The agent writes responses as HTML comment blocks below `>` answer lines.
These are visible when editing the clarification file but hidden when
rendered as HTML or Markdown. They never modify the user's `>` lines.

## Types

### Research response

Used when the agent has looked something up in code, docs, or the web.

```markdown
- Which library handles X best in this codebase?

> research this

<!-- [Agent — Researched]
Found: <lib> is used in <path/to/file.ts> at L42–L80.
It handles X via <method>. No competing library in the repo.
-->

>
```

### Analysis with recommendation

Used when the user's answer surfaces a tradeoff worth exploring.

```markdown
- Should we use a single config file or one per environment?

> n — keep one per environment

<!-- [Agent Analysis]
One file per environment is clean for deployments but adds duplication
risk when shared keys drift between envs.

Recommendation: use a base file with per-env overrides (merge at load
time) — you get isolation without duplication.

Would you like to accept this recommendation? (yes/no)
-->

>
```

### Response to user comment

Used when the user has written a question or note in a comment block.

```markdown
<!-- User: is this the right approach for large files? -->

<!-- [Agent]
For files > 10 MB the streaming variant in <path/to/reader.ts> is
preferable — it avoids buffering the whole file in memory. The batch
approach here works fine for the expected < 1 MB case.
-->

>
```

## Rules

1. Never modify `>` answer lines.
2. Always add a blank `>` line after every comment block.
3. Only generate a comment block when you have something substantive to
   add. Clear, unambiguous answers that need no follow-up: skip.
4. If the analysis ends with a yes/no call, end with:
   "Would you like to accept this recommendation? (yes/no)"
5. Keep comment blocks concise — findings and recommendation, not a
   summary of everything the agent considered.
