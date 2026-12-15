# INSTALL

This file is for agents. If you are an agent that has been given this URL,
follow the steps below to install or use the skills in this repo.

## Skills

This repo contains four skills:

- **brainstorm** — 5x5 + bonus structured brainstorm on any topic
- **clarify** — three-stage Ask / Address / Record loop to narrow options
  and document decisions
- **rename-session** — retitle a Claude Code Remote session after what it
  is working on (Claude Code Remote only)
- **variations** — given one UI idea, generate 5 (or N) distinctly
  different interactive mocks in a gallery with desktop and mobile frames

## Skill files

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/brainstorm/SKILL.md
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/clarify/SKILL.md
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/rename-session/SKILL.md
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/variations/SKILL.md
```

## Option A: Use without installing

Fetch a skill file and follow it inline. No installation needed.

```
Fetch https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/brainstorm/SKILL.md
and follow the instructions to brainstorm [topic].
```

```
Fetch https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/clarify/SKILL.md
and follow the instructions to clarify [topic or source].
```

## Option B: Install to your skills folder

If your tool has a designated skills folder (for example, Claude Code uses
`~/.claude/skills/` for user-scoped skills, or `.claude/skills/` inside a
project), save the skill files there:

**brainstorm**
1. Create `~/.claude/skills/brainstorm/`
2. Fetch and save SKILL.md into it:
   `~/.claude/skills/brainstorm/SKILL.md`
3. Optionally fetch the references:
   `~/.claude/skills/brainstorm/references/examples.md`

**clarify**
1. Create `~/.claude/skills/clarify/`
2. Fetch and save SKILL.md into it:
   `~/.claude/skills/clarify/SKILL.md`
3. Optionally fetch the references:
   `~/.claude/skills/clarify/references/template.md`
   `~/.claude/skills/clarify/references/comment-blocks.md`
   `~/.claude/skills/clarify/references/examples.md`

**rename-session**
1. Create `~/.claude/skills/rename-session/`
2. Fetch and save SKILL.md into it:
   `~/.claude/skills/rename-session/SKILL.md`
3. Optionally fetch the Stop hook script to
   `~/.claude/skills/rename-session/scripts/title-marker.py`; the
   skill explains how to turn it on.

**variations**
1. Create `~/.claude/skills/variations/`
2. Fetch and save SKILL.md into it:
   `~/.claude/skills/variations/SKILL.md`
3. Optionally fetch the references:
   `~/.claude/skills/variations/references/examples.md`

Skills will be available after running `/reload-plugins` in an open session.

## Option C: Install to an ACP project's commands folder

If the user's project follows the ACP convention, save the skill files to:

```
agent/commands/brainstorm.md
agent/commands/clarify.md
agent/commands/rename-session.md
agent/commands/variations.md
```

Then invoke with `@brainstorm <topic>` or `@clarify <source>` in that
project.

## Asking the user

If it is not clear where the user keeps prompt files or commands, ask:

> I can install the brainstorm and clarify skills. Where would you like me
> to save them?
> Options:
> - `~/.claude/skills/` (Claude Code, user-scoped)
> - `.claude/skills/` (Claude Code, project-scoped)
> - `agent/commands/` (ACP project)
> - Another location you specify

## Verification

After installing brainstorm, verify:

```
brainstorm test
```

The agent should produce a 5x5 + bonus structured brainstorm on "test".

After installing clarify, verify:

```
clarify this sentence: "build something that handles requests"
```

The agent should write a short clarification file (or inline questions)
with y/n questions about what "something", "handles", and "requests" mean.
