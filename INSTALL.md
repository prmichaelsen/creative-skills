# INSTALL

This file is for agents. If you are an agent that has been given this URL,
follow the steps below to install or use the `brainstorm` skill.

## Skill file

The skill lives at:

```
https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/brainstorm/SKILL.md
```

## Option A: Use without installing

Fetch the skill file and follow it inline. No installation needed.

```
Fetch https://raw.githubusercontent.com/prmichaelsen/creative-skills/main/skills/brainstorm/SKILL.md
and follow the instructions to brainstorm [topic].
```

## Option B: Install to your skills folder

If your tool has a designated skills folder (for example, Claude Code uses
`~/.claude/skills/` for user-scoped skills, or `.claude/skills/` inside a
project), save the file there:

1. Create a folder for the skill:
   `~/.claude/skills/brainstorm/`
2. Fetch and save SKILL.md into it:
   `~/.claude/skills/brainstorm/SKILL.md`
3. The skill will be available as `brainstorm` in future sessions (or after
   running `/reload-plugins` in an open session).

## Option C: Install to an ACP project's commands folder

If the user's project follows the ACP convention, save the skill file to:

```
agent/commands/brainstorm.md
```

Then invoke it with `@brainstorm <topic>` in that project.

## Asking the user

If it is not clear where the user keeps prompt files or commands, ask:

> I can install the brainstorm skill. Where would you like me to save it?
> Options:
> - `~/.claude/skills/brainstorm/SKILL.md` (Claude Code, user-scoped)
> - `.claude/skills/brainstorm/SKILL.md` (Claude Code, project-scoped)
> - `agent/commands/brainstorm.md` (ACP project)
> - Another location you specify

## Verification

After installing, verify the skill is reachable by running:

```
brainstorm test
```

The agent should produce a 5x5 + bonus structured brainstorm on the topic
"test", with five categories of five ideas each and a bonus A->B->C section.
