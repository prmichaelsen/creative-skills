# Contributing

## Every pushed change bumps the version

Claude Code's `claude plugin update` compares the version in
`.claude-plugin/plugin.json`. If it does not change, installed copies
can miss your change. So every pushed change to a skill, hook or
resource bumps the version in the same commit:

| Change                                             | Bump  |
|----------------------------------------------------|-------|
| Fix, wording, check tweak, docs that affect a skill | patch |
| New skill, or a new feature in an existing skill    | minor |
| Renamed or removed skill, or changed invocation     | major |

Release checklist:

1. Edit `version` in `.claude-plugin/plugin.json`. It is the only place
   a version lives.
2. Add a line under the new version in [CHANGELOG.md](CHANGELOG.md).
3. Commit and push.
4. Verify: `claude plugin marketplace update creative-skills`, then
   `claude plugin update creative@creative-skills`. It should report
   the new version.

Docs-only changes that do not touch a skill, hook or resource (this
file, the README intro) do not need a bump.

## Keep it public-safe

This repo is public. No secrets, no personal email addresses, and no
references to private tooling.
