# clarify — examples

Real runs of the skill. Each is unedited output from a single session.
Use these to calibrate the expected shape and density of output.

---

## Example 1: Narrowing a naming brainstorm

**Prompt:** `clarify the top three names from this brainstorm:` _(followed by
the naming brainstorm from
[../../brainstorm/references/examples.md](../../brainstorm/references/examples.md)
(Example 2); prompt shown paraphrased — brainstorm was on "names for a
repo for a personal-memory assistant that every agent reads through a
permission gate the person controls"; output unedited)_

**Model:** claude-sonnet-4-6
**Date:** 2026-12-14
**Unedited output of a single run.**

---

**Agent response in chat:**

Created **`clarifications/1-repo-name.md`**.

---

The shortlist I'm working from:

| # | Name | Rationale |
|---|------|-----------|
| 1 | **Keeper** | Brainstorm's own pick — works at every layer |
| 2 | **Chamberlain** | Brainstorm's second — formal attendant framing |
| 3 | **Threshold** | My recommendation — covers store + gate, clean, unambiguous |

---

The file has 8 questions in 4 topic groups. Most are **y/n with a
recommendation** so you can move through them quickly — type `y` to accept,
`n` or a note to push back.

**How to answer:**
Open `clarifications/1-repo-name.md`, fill in the `>` lines, and hand it
back. I'll research anything you mark `research this`, then compile the
decisions once all items are resolved.

---

**Clarification file created (`clarifications/1-repo-name.md`):**

```markdown
# Clarifications — repo name final pick

**Topic:** Narrow the brainstorm's top three candidates to one definitive
repo name
**Date:** 2026-12-14

---

## Confirm the shortlist

- The brainstorm picked **Keeper** as #1 — accept it on the shortlist?
  (y/n)

>

- The brainstorm picked **Chamberlain** as #2 — accept it on the shortlist?
  (y/n)

>

- We recommend **Threshold** as #3 — it covers both halves of the repo
  (personal-context *store* → things are held there; agent-gate → things
  pass through it), reads cleanly as a one-word name, and has no strong
  pop-culture overlap. Accept? (y/n)

>

---

## Tone and register

- The repo is primarily for your own use (not an open-source library
  pitched to strangers). We recommend **skipping optimisation for brand
  legibility** and picking the name that resonates most with you
  personally. Accept? (y/n)

>

- Keeper is single-syllable, plain, and unambiguous. Chamberlain is three
  syllables, formal, historically loaded (royal household officer).
  Threshold is two syllables, neutral, slightly architectural. We recommend
  **Keeper** as the final name on the basis of simplicity and semantic fit
  across all three layers (you keep context, it keeps things, it keeps
  agents in check). Accept? (y/n)

>

---

## Tie-breaker details (answer only if you rejected the recommendation
above)

- If not Keeper, what draws you to Chamberlain — the formality, the
  attendant/steward framing, or something else?

>

- If not Keeper or Chamberlain, what draws you to Threshold — the gate
  metaphor, the liminal feel, or something else?

>

---

## Technical constraints

- We recommend **checking GitHub and npm availability** before locking in
  — a taken name on either may be a dealbreaker. Should I check
  availability for all three? (y/n)

>
```
