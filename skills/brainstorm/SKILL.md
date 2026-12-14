---
name: brainstorm
description: >
  Generate a 5x5 + bonus structured brainstorm on any problem where settling
  too early is the risk — technical or creative. Use for architecture options,
  debugging hypotheses, API shapes, test strategies, naming, talk openers, and
  game mechanics. Technical problems are a main use, not an edge case.
---

# brainstorm

**Purpose**: Generate a 5x5 + bonus-A->B->C structured brainstorm on a
topic, forcing both breadth (five orthogonal angles) and leap
(associative chains that land somewhere non-obvious)
**Category**: Creative / Ideation

---

## Overview

This skill takes a topic and produces a brainstorm artifact with a fixed
shape: **five conceptually orthogonal categories**, each with **exactly
five distinct ideas**, plus a **sixth bonus category** of **five A->B->C
associative chains**. Total: 30 ideas -- 25 plain, 5 chained.

The structure is the value. Without the shape, brainstorm output tends to
cluster around the obvious framing of the topic. The five-category
constraint forces the agent to find five *different* framings; the A->B->C
constraint forces the leap that makes the bonus ideas land somewhere a flat
ideas-list rarely reaches.

The A->B->C method is borrowed from improv-style brainstorming, where the
discipline is: take a direct association A from the seed, then a direct
association B from A that is **not** also a direct association from the
seed, then a direct association C from B. The B-step is the load-bearing
constraint -- it is what generates the surprise.

## When to Use

- The user (or any caller) says "brainstorm X" or "give me ideas for X"
- Stuck on a problem and want lateral options before committing
- Naming a thing -- product, project, talk, character, theme -- and wanting
  more than three candidates
- Architecture options where you want to avoid premature convergence
- Debugging hypotheses, API shapes, test strategies, any technical decision
  where multiple framings are worth exploring
- Designing creative scope (visuals, music, copy, mechanics) where settling
  early is the failure mode
- Any time the request is for *ideas* rather than for a decision

## Prerequisites

- [ ] A topic has been provided or can be inferred from invocation context
- [ ] The caller has not already locked the answer (this generates
      candidates; it does not relitigate a settled choice)

---

## Steps

### 1. Read the Topic

Take the topic from the invocation context. If `brainstorm` was invoked
with no argument, prompt the caller for a topic and stop; otherwise
proceed.

The topic can be a noun, a noun phrase, a question, or a constraint
("names for the dog-park app", "ways to open the talk", "approaches to a
flaky integration test"). Don't rewrite the topic -- work with the framing
the caller gave.

### 2. Generate Five Orthogonal Categories

Generate **five** category labels -- not four, not six. Each category is a
different *angle* on the topic:

- **Orthogonal**, not overlapping. "Funny names" and "Playful names" are
  the same category. "Funny names" and "Latin-rooted names" are different
  categories.
- **Concrete enough to constrain.** "Cool names" is too vague to generate
  distinct ideas; "Names that sound like board games" is concrete enough
  to pull on.
- **Generative, not exhaustive.** The five categories don't have to cover
  the space; they have to *produce different ideas*. Pick categories that
  make the agent reach in five different directions.

Label categories A) through E).

### 3. Generate Five Ideas per Category

For each category, generate **exactly five** distinct ideas -- not four,
not six. Within a category:

- Ideas should be distinct from each other (no three-variations-on-one-
  word filler)
- Ideas should fit the category's framing
- Brevity is fine; a one-line idea is often better than a paragraph

### 4. Generate the Bonus Category -- A -> B -> C Chains

Add a sixth category labeled clearly:

```
## Bonus -- A -> B -> C chains
```

Generate **five** chained ideas. Each chain has this shape:

```
[topic] -> A -> B -> C
```

Where:

- **A** is a direct, fast association from the topic -- the first thing
  your brain hands you when you point at the topic
- **B** is a direct association from A that is **NOT** a direct association
  from the topic. This is the load-bearing leap.
- **C** is a direct association from B. C is the output -- the landing
  idea.

The B-step is the constraint that matters. If B is something you'd have
also written down as a direct response to the topic, the chain is too
tight and the output won't surprise. Walk one step off the topic-axis
before walking back.

Render each bonus idea with the chain visible:

```
1. **[topic]** -> bridge concept (A) -> leap concept (B) -> landing (C)
```

Bold the topic; the arrow-separated chain is the value.

### 5. Render Output

Render the full artifact as markdown:

```markdown
# Brainstorm -- [topic]

## A) [Category name]
- Idea 1
- Idea 2
- Idea 3
- Idea 4
- Idea 5

## B) [Category name]
...

## C) [Category name]
...

## D) [Category name]
...

## E) [Category name]
...

## Bonus -- A -> B -> C chains
1. **[topic]** -> A -> B -> C
2. **[topic]** -> A -> B -> C
3. **[topic]** -> A -> B -> C
4. **[topic]** -> A -> B -> C
5. **[topic]** -> A -> B -> C

## Pick
(optional -- one short paragraph, honest read of the best candidate
and why; or decline to pick if nothing stands out)
```

### 6. Pick (Optional)

If a candidate genuinely stands out -- for fit, for distinctness, for the
energy it carries -- name it in a one-paragraph **Pick** section. The pick
is honest, not theatrical:

- Name one candidate (idea, chain, or whole category direction)
- One or two sentences on why it wins
- If the caller surfaced a preferred lean before invocation, weigh it but
  don't rubber-stamp it
- If nothing stands out, write "No clear standout -- the field is even"
  and stop. **Do not invent a pick to fill the section.**

### 7. Stop

Output the artifact. Do not editorialize beyond the optional pick. Do not
propose follow-ups. The brainstorm is complete when rendered.

---

## Verification Checklist

After running this skill, verify:

- [ ] Five categories, labeled A) through E)
- [ ] Categories are orthogonal -- no two are the same angle
- [ ] Exactly five ideas in each of A through E (count them)
- [ ] Bonus category present, clearly labeled
- [ ] Exactly five chains in the bonus, each with A->B->C visible
- [ ] In every chain, B is not on the obvious topic->? path
- [ ] Pick is present OR explicitly declined -- not missing by accident

---

## Examples

See [references/examples.md](references/examples.md) for complete real-run
examples. Read that file when unsure about the expected output shape.
---

## Best Practices

1. **Hold the count.** Exactly 5 per category, exactly 5 bonus chains. The
   constraint is the point; loosening it dilutes the shape.
2. **Orthogonality first, cleverness second.** A boring-but-orthogonal
   category beats a clever-but-overlapping one. Five different angles is
   worth more than five witty labels on the same angle.
3. **Make B leap.** If you cannot name a B that is not also a direct
   association from the topic, throw out the chain and start with a
   different A. The chain that doesn't leap is not a chain.
4. **Name the pick honestly.** Don't perform conviction. If one candidate
   genuinely wins, say so and say why. If none do, say that. Keep the
   assessment calibrated, not theatrical.
5. **Don't relitigate the topic.** If the caller asked "names for a dog-
   park app", don't generate ideas for "ways to market a dog-park app".
   The topic is the topic.
6. **Brevity within ideas.** A category of five one-liners is often
   stronger than a category of five paragraphs. The reader will ask for
   expansion on the one they care about.

---

## Troubleshooting

**Problem**: Two categories collapse into the same angle on closer look.
- **Solution**: Drop one, generate a replacement. Don't ship five with two
  duplicates.

**Problem**: A category only yields four ideas worth keeping.
- **Solution**: Either stretch to five (a weaker fifth is still ideation
  surface) or rework the category -- likely the framing is too narrow.

**Problem**: A bonus chain's B step is just a synonym of A.
- **Solution**: Discard, regenerate. B has to be something the topic alone
  would not have produced.

**Problem**: Caller wants more ideas in one category.
- **Solution**: That's a follow-up invocation with a narrower topic, not a
  modification to this skill's output shape. Keep the 5+1.

**Problem**: Topic is so narrow only three categories make sense.
- **Solution**: Broaden the topic by one step OR push harder on
  orthogonality -- five categories should always be reachable for a
  brainstorm-shaped ask. If five truly aren't reachable, the caller likely
  wanted a decision, not a brainstorm.

**Problem**: Topic is technical and the categories feel generic.
- **Solution**: Anchor each category to a specific technical dimension
  (failure mode, ownership boundary, data flow, timing, state shape). The
  structure works for any domain; the categories just need to be concrete
  enough to generate distinct ideas.

---

## Notes

- Output is the artifact, rendered inline. No file is written, no CLI is
  built around this skill. Reading this file and following it is enough.
- The A->B->C method is borrowed from improv brainstorming. The chain
  discipline (B not on the topic-axis) is the part that makes the bonus
  category land.
- If the topic is offensive, scoped under a refusal, or outside the
  agent's authority to brainstorm on, decline honestly rather than
  producing a shape-only artifact.
- Once you have brainstorm candidates and want to narrow them to a
  decision, use the [clarify](../clarify/SKILL.md) skill.

---

**Status**: Production Ready

