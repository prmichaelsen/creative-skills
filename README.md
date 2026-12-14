# creative-skills

A Claude Code plugin (and open agent skill) for structured brainstorming.
Works on any problem where settling too early is the risk -- naming,
architecture, debugging, test strategies, talk openers, game mechanics, and
more.

## What it does

The `brainstorm` skill generates a **5x5 + bonus** artifact:

- **5 categories** of **5 ideas each** (25 plain ideas), each category a
  different orthogonal angle on the topic
- **1 bonus category** of **5 A->B->C associative chains** that force a
  lateral leap before landing on the output idea
- An optional **Pick**: an honest one-paragraph read of the best candidate

The structure is the value. Without it, brainstorm output clusters around
the obvious framing. The five-category constraint forces five different
framings; the A->B->C chains land somewhere a flat list rarely reaches.

**Technical problems are a main use, not an edge case.** Architecture
options, debugging hypotheses, API shapes, test strategies -- anything
where you want lateral options before committing works as well as naming or
creative work.

## Example output (abbreviated)

```
brainstorm approaches to a flaky integration test that only fails under CI

# Brainstorm -- approaches to a flaky integration test

## A) Isolation and environment parity
- Run the test locally in a container that mirrors CI exactly
- Reset DB and filesystem state before each run
- Pin any randomness to a fixed seed for reproducibility
- Inject a fixed clock to remove timing-dependent paths
- Mount the same secrets and envvars CI uses into local runs

## B) Concurrency and ordering
...

## E) Quarantine and process
...

## Bonus -- A -> B -> C chains
1. **flaky CI test** -> timing sensitivity -> metronome ->
   add a time-budget abstraction that alerts when the test exceeds its declared duration
2. **flaky CI test** -> shared state -> hotel room ->
   treat CI runner state like a hotel room: assume the previous guest left something behind
...

## Pick
The E) quarantine-and-process direction is the right first move: stop
blocking the pipeline, assign ownership, and log the failure mode.
```

See [skills/brainstorm/SKILL.md](skills/brainstorm/SKILL.md) for the full
example, two more examples (a game-naming brainstorm and a talk-opener
brainstorm), and the complete method.

## Install

### Option 1: Claude Code plugin

Add the marketplace and install the plugin:

```bash
claude plugin marketplace add prmichaelsen/creative-skills
claude plugin install creative@creative-skills
```

The skill runs as `/creative:brainstorm` in Claude Code sessions.

Or from an open Claude Code session:

```
/plugin marketplace add prmichaelsen/creative-skills
/plugin install creative@creative-skills
```

### Option 2: npx skills add

Installs the skill to your project (or globally with `-g`) via the
[skills](https://github.com/vercel-labs/skills) open agent skills CLI,
compatible with Claude Code, Cursor, Codex, and others:

```bash
npx skills add prmichaelsen/creative-skills
```

To install globally (available in all projects):

```bash
npx skills add -g prmichaelsen/creative-skills
```

### Option 3: Point your agent at the raw URL

Give your agent the INSTALL.md URL and it will fetch and install the skill
wherever you keep commands or prompt files:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/INSTALL.md
```

No installation required: fetching
[SKILL.md](https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/brainstorm/SKILL.md)
directly and following it is enough for a one-off brainstorm.

## Usage

```
brainstorm <topic>
```

**Examples:**

```
brainstorm names for a dog-park app
brainstorm architecture options for a write-heavy multi-tenant service
brainstorm approaches to a flaky integration test
brainstorm openers for a 30-minute conference talk on AI agents
brainstorm ways to monetize a developer tool
```

## Why "creative-skills"?

Creativity is a known gap in LLMs -- they converge on obvious framings
fast. This repo collects skills that force lateral thinking: structured
methods that make the gap between "first idea" and "best idea" smaller.

A second skill, `clarify`, is planned.

## License

MIT -- see [LICENSE](LICENSE).
