# Changelog

All notable changes to the `creative` plugin. The version lives in
`.claude-plugin/plugin.json`. Newest first.

## 1.6.0 - 2026-12-18

- Removed the `rename-session` skill and its Stop hook
  (`hooks/hooks.json`, which ran `title-marker.py` after every turn).
  It retitles Claude Code Remote sessions, which is a session tool, not
  a creative skill, and the plugin no longer ships any hook. Its last
  version is in this repo's history at 1.5.0. It now lives in its own
  repo, [prmichaelsen/rename-session](https://github.com/prmichaelsen/rename-session),
  from 1.0.0.

## 1.5.0 - 2026-12-16

- `<mock-gallery>` navigation panel: on phones (640px and narrower) it is
  a bottom sheet that closes on tap-outside, swipe down, or picking a
  variation. On desktop it is the side panel with an "Auto-collapse on
  swap" switch (on by default, remembered); when off, the panel stays
  open and the mock narrows beside it. The tucked tab is unchanged.
  Skills that fetch the gallery files are re-pinned to the new commit.

## 1.4.0 - 2026-12-16

New skills:

- `variations`: five distinct UI mocks of one screen in a switchable
  `<mock-gallery>` with desktop and mobile frames.
- `restyle`: one existing mock rendered in N visual styles, markup and
  copy unchanged.
- `reframe`: one feature built in five interaction models.
- `states`: one mock in 19 fixed edge-case states plus cases
  brainstormed for the component's own domain.
- `revoice`: every string of a page rewritten in 10 voices.
- `critique`: heuristic design review with measured tap targets and
  contrast.
- `talkaloud`: a fresh tester narrates and scores a mock from
  screenshots.

Changes to existing pieces:

- `resources/check-render.js` adds tap-target, control-font and caption
  checks, and a `--strict` mode.
- `variations`, `restyle`, `reframe`, `states` and `talkaloud` now choose
  their directions, styles, models, cases or goals by brainstorming
  first. `variations` prints its axis table before building.
- Built output goes outside the output folder, so `node_modules` is no
  longer left behind.
- Gallery and check-script URLs are pinned to commits.
- `revoice` keeps tap targets at 44x44 whatever the copy length.
- `variations` supplies each variation in a `<template data-label>`
  (an inner `</script>` used to end the wrapper and leave mocks empty).
- Plugin metadata lists every skill.

## 1.3.0

- `rename-session`: opt-in Stop hook keeps the `%` context marker
  current; threshold 200k.

## 1.2.0 and earlier

- `rename-session` skill, `clarify` skill, `brainstorm` skill with
  examples.
