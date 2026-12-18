# brainstorm

Generates a structured brainstorm on any topic, so the first framing
that comes to mind is not the only one you see. This file is for people
reading the repo. The instructions the model follows are in
[SKILL.md](SKILL.md).

## What it does

The skill takes a topic and produces one artifact with a fixed shape,
called 5x5 + bonus:

- **Five categories** (A through E), each a different, orthogonal angle
  on the topic.
- **Five ideas in each category**: 25 plain ideas.
- **A bonus category of five A -> B -> C chains.** A is a direct
  association from the topic. B is an association from A that is not
  also a direct association from the topic. C is an association from B,
  and it is the idea you take away. The B step is the leap that makes
  the chain land somewhere a flat list rarely reaches.
- **An optional Pick**: one short paragraph naming the best candidate
  and why, or an honest "no clear standout" when none stands out.

That is 30 ideas in total, 25 plain and 5 chained. The structure is the
point. Without it, brainstorm output tends to cluster around the
obvious framing of the topic. The five-category rule forces five
different framings, and the chains force the leap.

The output is rendered inline in the conversation. No file is written.

## When to use it

Use it when you want ideas rather than a decision, and settling too
early is the risk. It works on technical problems as well as creative
ones:

- Architecture options, where you want to avoid converging too soon.
- Debugging hypotheses, API shapes, and test strategies.
- Naming a product, project, talk, character or theme, when three
  candidates are not enough.
- Creative scope such as visuals, music, copy and game mechanics.
- Any time you are stuck and want lateral options before committing.

Do not use it to relitigate an answer that is already locked. The skill
generates candidates; it does not reopen a settled choice. If the
request is really for a decision, narrow with
[clarify](../clarify/SKILL.md) instead.

## How to invoke it

As a Claude Code plugin:

```
/creative:brainstorm <topic>
```

As a bare skill (installed with `npx skills add` or fetched from a URL):

```
brainstorm <topic>
```

The topic can be a noun, a noun phrase, a question or a constraint.
Examples from the [root README](../../README.md#brainstorm):

```
brainstorm names for a dog-park app
brainstorm architecture options for a write-heavy multi-tenant service
brainstorm approaches to a flaky integration test
brainstorm openers for a 30-minute conference talk on AI agents
brainstorm ways to monetize a developer tool
```

With no topic, the skill asks you for one and stops.

## How to install

See the [Install section of the root README](../../README.md#install).
It covers the Claude Code plugin, `npx skills add`, and pointing an
agent at the raw INSTALL.md URL.

## Example output

This is an excerpt from a real, unedited run. The prompt was:

> `brainstorm how to enforce a per-agent context gate, so each AI agent
> a person uses sees only the organizational, team and personal context
> it is allowed to see`

One of the five categories, with the first two of its five ideas:

```
## D) Declarative policy engines

- **Open Policy Agent + Rego** — every context-read triggers an OPA query;
  Rego rules encode "agent-type X may read context tagged Y only if
  relationship Z holds"; policy lives in its own repo, versioned, tested,
  deployed independently of the agent code
- **Cedar policy language** — type-safe, formally verifiable policies
  modeling `Agent`, `ContextItem`, `Team`, `Org` as principal/resource/
  action; Cedar's formal analysis lets you prove there is no policy gap
  before deployment, not just test for known cases

[... three more ideas, then categories A, B, C and E ...]
```

One of the five chains:

```
## Bonus — A → B → C chains

5. **per-agent context gate** → bank vault (some compartments require two
   keys) → dual-control → **split-knowledge gate for personal context**:
   sensitive personal context requires two-party approval — the agent
   declares a request, the user (or a second independent service) provides
   a one-time unlock token; no single party can open the vault alone, and
   the access event is logged against both parties

[... chains 1 through 4 ...]
```

[references/examples.md](references/examples.md) has the complete,
unedited output of this run, with all five categories, all five chains
and the Pick. It also has a second run, a naming brainstorm, which shows
the same shape on a creative topic.

## What to do next

A brainstorm gives you candidates. To narrow them to a decision, run the
[clarify](../clarify/SKILL.md) skill on the output. It asks questions,
researches the open ones, and records the decisions. The root README
shows the suggested flow: brainstorm a topic, clarify the top three
candidates, then run `variations` on the winner.
