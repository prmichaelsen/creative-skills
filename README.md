# creative-skills

A Claude Code plugin (and open agent skill) for structured brainstorming and
UI mock generation. Works on creative and technical problems where settling
too early is the risk: naming, architecture, debugging, test strategies, talk
openers, game mechanics, and UI design exploration.

## Skills

### brainstorm

Generates a **5x5 + bonus** artifact:

- **5 categories** of **5 ideas each** (25 plain ideas), each category a
  different orthogonal angle on the topic
- **1 bonus category** of **5 A->B->C associative chains** that force a
  lateral leap before landing on the output idea
- An optional **Pick**: an honest one-paragraph read of the best candidate

The structure is the value. Without it, brainstorm output clusters around
the obvious framing. The five-category constraint forces five different
framings; the A->B->C chains land somewhere a flat list rarely reaches.

**Technical problems are a main use, not an edge case.** Architecture
options, debugging hypotheses, API shapes, test strategies: anything
where you want lateral options before committing works as well as naming or
creative work.

### clarify

A **three-stage loop** (Ask → Address → Record) that turns open options or
vague requirements into documented decisions:

1. **Ask**: reads a source (brainstorm output, a draft, the chat) and writes
   y/n questions with recommendations grouped by topic into a clarification
   file
2. **Address**: for open items or research directives, researches (code,
   web, tools) and adds findings and recommendations as comment blocks
3. **Record**: compiles all answers into a decision list and writes them
   where the project keeps design notes

### rename-session

Retitles the current **Claude Code Remote** session after what the
conversation is working on, so a sidebar of sessions stays readable:

- Keeps the session's number label (`007`). Labels are bare numbers by
  default; ask for a prefix if you want one.
- Writes a short topic: the product first, then 2 to 5 one-word
  workstreams, most urgent first (`007 dash: insights, voice, models`).
- Adds a `%` after the label once the context passes 200,000 tokens, as a
  cue that the session is due for compaction.
- Optional Stop hook keeps the `%` current after every turn, including
  removing it after `/clear`. Off until you create
  `~/.claude/title-marker.json` with `{"enabled": true}`; the skill
  offers to do this on first run.

Needs a Claude Code Remote session (it uses the session title tools).
Anywhere else it says so and changes nothing.

### variations

Given one UI idea (a screen, flow, or widget), generates **N interactive
HTML mocks** (default 5) in a gallery with desktop (1280x800) and mobile
(390x844) frames:

- The directions come from a brainstorm of the idea, run first (saved
  as `brainstorm.md` with the picks marked), not from a fixed menu; each
  mock explores a different **variation axis** (navigation model,
  density, metaphor, input mode, layout rhythm), so no two are
  near-duplicates
- All mocks appear in the **`<mock-gallery>`** web component: side-by-side
  frames, a floating picker button, and full-screen mode with a navigation
  tab
- Output is `mocks/variations-<slug>/index.html` — open in any browser,
  no server required
- Runtime-aware: React + Vite (singlefile) when Node is available; vanilla
  HTML otherwise
- Use for early divergent exploration before the design is settled; use
  `restyle` or `reframe` (coming soon) for single-axis variance on a
  settled design

### restyle

Given an existing mock (a file path or a URL), renders it in **N visual
styles** (default 5) with layout, structure, and copy unchanged, in the same
gallery:

- The styles come from brainstorming first, not a fixed list: it runs
  `brainstorm` on the screen, saves the 30 ideas as `brainstorm.md` with
  the picks marked, and picks the N that fit best with a spread
- Each style differs on named visual dimensions (type, color, surface,
  decoration, shape); the label names the style and shows in the switcher
  only
- Built as one shared base plus one stylesheet per style, so the markup
  cannot drift; `check-restyle.js` verifies it against the source
- Output is `mocks/restyle-<slug>/index.html` and `brainstorm.md`
- Use after a direction is chosen; use `variations` for open exploration

### reframe

Given one feature (in chat, as an argument, or an existing mock by URL or
file path), builds it as **5 interaction models** in the same gallery.
The models are not a fixed list: the skill runs `brainstorm` on the
feature first, picks 5 of the 30 ideas for fit and spread, and saves the
brainstorm with the picks marked next to the output.

- The feature, its data, its goal and the visual style are identical in
  every mock; only what the user does changes. The data and style are one
  shared file injected into each mock, so they cannot drift
- Each model is interactive enough to finish the main task, whatever the
  model is
- Every model reaches the same confirmation, which the example's tests
  check by driving all five
- Output is `mocks/reframe-<slug>/index.html` and `brainstorm.md`; React +
  Vite when Node is available, vanilla HTML otherwise. The build runs
  outside the output folder, and `check-render.js --strict` must pass
- Use after the feature is settled; `variations` is for early exploration
  and `restyle` is for appearance only

### states

Given an existing mock or component (a URL or a file path), shows it in
**every state and under stress**, one case per gallery entry, in desktop
(1280x800) and mobile (390x844) frames:

- States: empty, loading, error, full
- Stress cases: long words (40 characters, a pasted URL, a German
  compound, a name with no spaces), long copy, long input, 1, 2 and 500
  items, emoji / right-to-left / very large numbers / missing images, and
  a 320 px width
- Domain cases: 3 to 5 more, chosen from a brainstorm on "ways real data for
  this component could be extreme, missing, or malformed" (a reading list
  gets a book with no author); they are added to the checklist, never in
  place of it
- The design is not changed to survive the cases; the gallery shows where
  it breaks
- Output is `mocks/states-<slug>/index.html` plus `brainstorm.md` with the
  picks marked; React + Vite (singlefile) when Node is available, vanilla
  HTML otherwise

### critique

An expert review of an **existing design** against named heuristics.
Give it a mock, a gallery of variations, a URL, or a screenshot:

- Heuristics are named and cited: Nielsen's 10 usability heuristics plus
  accessibility and size checks (WCAG 2.2 contrast, target size, keyboard
  and names, color-only signals; 16px form controls; minimum text size)
- Every finding names the heuristic, the exact element, a severity from 1
  to 4, and a concrete fix. No praise padding; a heuristic with no
  findings gets one line saying so
- A bundled `measure.js` (Playwright) reports tap-target sizes, text
  contrast, small text and keyboard gaps as numbers; states are exercised,
  not just the first screen
- A gallery input gets a review per variation and a short comparison
- Output is `mocks/critique-<slug>/review.md`
- Not talkaloud: critique is an expert reading the design; talkaloud is a
  user attempting a goal
- Example: [examples/critique-habit-tracker/review.md](examples/critique-habit-tracker/review.md)

### revoice

Takes an existing page, mock, email or doc and rewrites **every piece of its
copy in 10 different voices**, layout unchanged, shown as 10 whole-page
versions in the `<mock-gallery>` (desktop and mobile frames):

- First lists every string as a named field: headings, buttons, labels,
  placeholders, empty states, errors
- The 10 voices come from the brainstorm skill's shape: 5 voices from five
  orthogonal categories of voice, 5 from A -> B -> C chains
- The voice label appears in the gallery switcher only, never on the page;
  longer copy may reflow the layout and is shown as it is
- Tap targets keep their 44x44 minimum whatever the copy length; the gallery
  must pass `check-render.js --strict` in every voice
- Input is a URL or a file path (auto-detected from the argument or chat)
- Output is `mocks/revoice-<slug>/index.html` plus `copy/`, one JSON file of
  finished copy per voice. Works for emails, docs and landing pages too
- Example: [examples/revoice-plant-reminders/](examples/revoice-plant-reminders/)

### talkaloud

A fresh agent gets a **goal** and screenshots of a mock, tries to reach the
goal, thinks aloud step by step, and returns a transcript and a scored
report:

- The tester is a separate session that sees only the goal and the
  screenshots, never the source, so "discoverable" means something. It
  says what it would tap; the skill performs that on the mock and shows it
  the next screen ("Nothing visibly happened" when nothing did)
- Scores 1 to 5 (5 is best, except frustration: 5 = would give up, like
  the severity list): frustration, discoverability, intuition,
  learnability, power-user scaling, visual appeal, delight. Each cites a
  step and says whether the reason was *apparent* on a screen or
  *inferred* from convention
- A list of frustrations (severity 1 to 5; 5 = would give up) and a list
  of delights (impact 1 to 5; 5 = would tell someone)
- The goal is always tried twice in the same session, so learnability
  comes from how run 2 went compared with run 1
- No goal given: it brainstorms what people would come to the design to do
  (via `/creative:brainstorm`), picks the best one to three, and saves
  `brainstorm.md` with the picks marked
- Screenshots only; the tester never drives a live page. One variation of a
  gallery is tested per run
- Output is `mocks/talkaloud-<slug>/report.md`, `transcript.json` and
  `screens/` (plus `brainstorm.md` when it picked the goals, one folder per
  goal then). Needs Node, Playwright and the `claude` CLI, or a subagent
  tool
- Example: [examples/talkaloud-habit-tracker/](examples/talkaloud-habit-tracker/) (brainstormed goals)

### Suggested flow

```
brainstorm <topic>   →   clarify the top three candidates
                     →   variations <winner>
```

Brainstorm generates 30 ideas across 5 angles; clarify narrows them to a
decision; variations builds interactive explorations of the leading
candidate.

## Example output (excerpt)

Prompt: `brainstorm how to enforce a per-agent context gate, so each AI
agent a person uses sees only the organizational, team and personal context
it is allowed to see`

```
# Brainstorm — per-agent context gate: enforcing what each AI agent is
allowed to see across org / team / personal tiers

## A) Capability tokens & scoped credentials

- Macaroon-style contextual caveats — issue tokens that carry first-party
  caveats and third-party caveats discharged by the identity provider;
  agents can only attenuate downward, never amplify
- OAuth 2.0 Token Exchange (RFC 8693) — when spawning an agent, the
  authorization server mints a constrained actor token with an explicit
  scope ceiling the agent can't exceed
- JWT context-allowlist claims — custom claims carry org_id, team_ids[],
  context_tier, and agent_role; every context-serving API validates claims
  before returning any payload
- Per-agent ephemeral API keys — auto-rotated at spawn time, each key
  pre-bound to a scope set in a central secrets manager
- Object-capability URIs — each context item is a URI; the agent receives
  only the URIs it may access at spawn time

[... categories B through E ...]

## Bonus — A → B → C chains

1. per-agent context gate → passport → customs inspection →
   border-control microservice: a stateless service every agent passes
   through at session start; enforcement is centralized at the border,
   not duplicated in every service

2. per-agent context gate → hotel key card → master key →
   HMAC-chained key attenuation: derive attenuated child credentials
   per team and per-agent; scope can only narrow as you descend

[... chains 3–5 ...]

## Pick

The MCP server as sole context surface (C) combined with ReBAC tuple
store (D) is the strongest pairing here.
```

This excerpt covers one full category, two chains, and the Pick.
See [skills/brainstorm/references/examples.md](skills/brainstorm/references/examples.md)
for the complete unedited run and the complete method.

## Install

### Option 1: Claude Code plugin

Add the marketplace and install the plugin:

```bash
claude plugin marketplace add prmichaelsen/creative-skills
claude plugin install creative@creative-skills
```

The skills run as `/creative:brainstorm`, `/creative:clarify`,
`/creative:rename-session`, `/creative:variations`, `/creative:reframe`,
`/creative:states`, `/creative:critique`, and `/creative:revoice` in Claude Code
sessions.

Or from an open Claude Code session:

```
/plugin marketplace add prmichaelsen/creative-skills
/plugin install creative@creative-skills
```

### Option 2: npx skills add

Installs the skills to your project (or globally with `-g`) via the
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

Give your agent the INSTALL.md URL and it will fetch and install the skills
wherever you keep commands or prompt files:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/INSTALL.md
```

No installation required: fetching a SKILL.md directly and following it is
enough for a one-off use.

## Usage

### brainstorm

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

### clarify

```
clarify <topic or source>
```

**Examples:**

```
clarify the top three names from this brainstorm
clarify the requirements for this feature before we build it
clarify this draft spec
```

### variations

```
variations <idea>
```

**Examples:**

```
variations habit tracker daily check-in screen
variations pricing card widget
variations onboarding flow for a task manager
variations mobile navigation pattern
variations a date picker with range selection
```

### restyle

```
restyle <path or URL of a mock>
```

**Examples:**

```
restyle mocks/variations-habit-tracker/index.html
restyle ./pricing-card.html
restyle https://example.com/mock/dashboard
```

### reframe

```
reframe <feature>
reframe <url or path to an existing mock>
```

**Examples:**

```
reframe book an appointment at a salon
reframe the checkout flow in mocks/checkout/index.html
reframe a filter control for a product list
```

### states

```
states <url or file path>
```

**Examples:**

```
states mocks/variations-habit-tracker/index.html
states ./checkout.html
states https://example.com/prototype
```

### critique

```
critique <url or path>
```

**Examples:**

```
critique mocks/variations-habit-tracker/index.html
critique https://example.com/pricing
critique this screenshot against Nielsen's 10
```

### revoice

```
revoice <url or file path>
```

**Examples:**

```
revoice mocks/variations-habit-tracker/index.html
revoice https://example.com/pricing
revoice the signup email we just wrote
```

### rename-session

```
rename-session
rename-session call it 012
```

## Resources

### mock-gallery

A `<mock-gallery>` web component used by gallery-output skills
(`variations`, `restyle`, `reframe`, `states`) to display design
variations side by side.

**Files** (in `resources/`):

- `mock-gallery.js` — the component, no dependencies
- `mock-gallery.css` — the styles
- `widget-host.html` — stand-in host page template for widget mocks

**What it does:** gallery view with a scaled desktop frame (1280×800)
and mobile frame (390×844) per variation; a floating button opens a
picker; clicking a frame enters full screen. Full screen has a tab
tucked 60% past the right edge that slides out a navigation panel
(Gallery / Previous / Next / variation list). Hash routes `#v1`,
`#v2`, ... for full screen; `#` for gallery.

**How a skill uses it:** see `resources/MOCK-GALLERY.md` for the full
reference including HTML structure, the `<template data-label>`
variation API, widget-mock usage, and React/Vite output instructions.

**Examples:** `examples/mock-gallery/index.html` (three variations, Playwright
tests at 390 px and 1280 px, including a per-variation render test),
`examples/variations-habit-tracker/` (React + Vite singlefile build),
`examples/variations-vanilla-minimal/` (no build), and
`examples/states-reading-list/` (19 cases, React + Vite). `resources/check-render.js`
checks that every variation in a built gallery renders its own content.

---

## Why "creative-skills"?

Creativity is a known gap in LLMs; they converge on obvious framings
fast. This repo collects skills that force lateral thinking: structured
methods that make the gap between "first idea" and "best idea" smaller.

## Contributing

Every pushed change to a skill, hook or resource bumps the plugin
version and adds a changelog line. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT -- see [LICENSE](LICENSE).
