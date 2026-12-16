#!/usr/bin/env node
// report.js — validates a talkaloud transcript.json and writes report.md
// beside it.
//
// Usage:  node report.js <dir/transcript.json> [--strict]
//
// Fails (exit 1) on: fewer than two runs (learnability needs the second), a
// missing screenshot, a score outside 1 to 5, a measure
// that is missing, a cited step that does not exist, an evidence tag that is
// not "apparent" or "inferred", a severity or impact outside 1 to 5.
// Warns when a run has not been checked against its last screen
// (runs[].verified is null); --strict makes that an error too.

const fs = require('fs');
const path = require('path');

const SCALES = ['frustration', 'discoverability', 'intuition', 'learnability',
  'power_user_scaling', 'visual_appeal', 'delight'];
const NAMES = { frustration: 'Frustration (5 = would give up)', discoverability: 'Discoverability',
  intuition: 'Intuition', learnability: 'Learnability', power_user_scaling: 'Power-user scaling',
  visual_appeal: 'Visual appeal', delight: 'Delight' };
const ACTIONS = ['tap', 'swipe', 'scroll', 'type', 'key', 'done', 'give_up'];
const OUTCOME = { done: 'said it was done', gave_up: 'gave up', cap: 'ran out of steps' };
const CHECK = { yes: 'yes', no: 'no', partial: 'partly' };

function validate(t, dir) {
  const errs = [], warns = [];
  const has = (run, n) => (t.runs[run - 1] || { steps: [] }).steps.some(s => s.n === n);
  const cite = (v, where) => {
    const m = /^(\d+)\.(\d+)$/.exec(String(v || ''));
    if (!m || !has(Number(m[1]), Number(m[2]))) errs.push(`${where}: step "${v}" does not exist (use run.step, e.g. 1.3)`);
  };
  const range = (v, where) => { if (!Number.isInteger(v) || v < 1 || v > 5) errs.push(`${where}: ${v} is not an integer from 1 to 5`); };
  const ev = (v, where) => { if (!['apparent', 'inferred'].includes(v)) errs.push(`${where}: evidence must be "apparent" or "inferred", got "${v}"`); };
  if (!t.meta || !t.meta.goal || !t.meta.mock) errs.push('meta.goal and meta.mock are required');
  if (!Array.isArray(t.runs) || !t.runs.length) { errs.push('no runs'); return { errs, warns }; }
  if (t.runs.length < 2) errs.push('learnability needs a second run of the same goal by the same tester: run it again with --runs 2');
  t.runs.forEach((r, i) => {
    if (!r.steps || !r.steps.length) errs.push(`run ${i + 1}: no steps`);
    (r.steps || []).forEach(s => {
      if (!fs.existsSync(path.join(dir, s.screen || '#'))) errs.push(`run ${i + 1} step ${s.n}: screenshot ${s.screen} is missing`);
      if (!s.action || !ACTIONS.includes(s.action.type)) errs.push(`run ${i + 1} step ${s.n}: unknown action "${s.action && s.action.type}"`);
    });
    if (r.verified == null) warns.push(`run ${i + 1}: not checked against its last screen; set runs[${i}].verified to yes, no, or partial`);
    else if (!CHECK[r.verified]) errs.push(`run ${i + 1}: verified must be yes, no, or partial`);
  });
  const rep = t.report || {};
  SCALES.forEach(k => {
    const s = (rep.scores || {})[k];
    if (!s) { errs.push(`scores.${k} is missing`); return; }
    range(s.score, `scores.${k}`); cite(s.step, `scores.${k}`); ev(s.evidence, `scores.${k}`);
    if (!String(s.why || '').trim()) errs.push(`scores.${k}: "why" is empty`);
  });
  (rep.frustrations || []).forEach((f, i) => { range(f.severity, `frustrations[${i}].severity`); cite(f.step, `frustrations[${i}]`); ev(f.evidence, `frustrations[${i}]`); });
  (rep.delights || []).forEach((d, i) => { range(d.impact, `delights[${i}].impact`); cite(d.step, `delights[${i}]`); ev(d.evidence, `delights[${i}]`); });
  return { errs, warns };
}

const cell = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');
const stepLink = s => `[${s}](#run-${String(s).split('.')[0]}-step-${String(s).split('.')[1]})`;

function actionText(a) {
  const pt = p => `(${p.map(n => Number(n).toFixed(2)).join(', ')})`;
  switch (a.type) {
    case 'tap': return `taps ${a.target ? `"${a.target}"` : ''} at ${pt(a.at || [0, 0])}`.replace('  ', ' ');
    case 'swipe': return `swipes ${a.target ? `"${a.target}" ` : ''}from ${pt(a.from || [0, 0])} to ${pt(a.to || [0, 0])}`;
    case 'scroll': return `scrolls ${a.direction || 'down'}`;
    case 'type': return `types "${a.text}"`;
    case 'key': return `presses ${a.key}`;
    case 'done': return `says it is done: ${a.evidence || ''}`;
    case 'give_up': return `gives up: ${a.reason || ''}`;
    default: return a.type;
  }
}

function render(t) {
  const L = [];
  const m = t.meta, rep = t.report;
  const wide = t.meta.size === 'desktop' ? 480 : 195;
  const sizeText = { phone: 'phone, 390x844', desktop: 'desktop, 1280x800' }[m.size] || m.size;
  L.push(`# talkaloud: ${m.variation || path.basename(m.mock)}`, '');
  L.push(`**Goal:** ${m.goal}`, '');
  if (m.brainstorm) L.push(`**Goal source:** none was given, so it was picked from [${m.brainstorm.file}](${m.brainstorm.file}) ` +
    `(goal ${m.brainstorm.index} of ${m.brainstorm.count} picked).`, '');
  L.push(`**Mock:** \`${m.mock}\`${m.variation ? `, variation "${m.variation}"` : ''}. ${sizeText}. ` +
    `Tester: a fresh ${m.model} session that saw only the goal and screenshots. ${m.date}.`, '');
  L.push('## Result', '', '| Run | Tester | Actions | Checked against its last screen |', '|-----|--------|---------|---------------------------------|');
  t.runs.forEach((r, i) => L.push(`| ${i + 1} | ${OUTCOME[r.outcome] || r.outcome} | ${r.actions} | ` +
    `${r.verified ? CHECK[r.verified] : 'not checked'}${r.verifiedNote ? ': ' + cell(r.verifiedNote) : ''} |`));
  L.push('');
  if (t.runs.length > 1) L.push(`Run 2 needed ${t.runs[1].actions} action(s) against ${t.runs[0].actions} in run 1.`, '');
  if (rep.summary) L.push(`> ${rep.summary}`, '');
  L.push('## Scores', '', 'Each score is 1 to 5 and 5 is best for the design, except Frustration, which reads',
    'the same way as the severity of each item in the Frustrations list: 5 = would give up.',
    'Evidence says whether the tester saw the reason on a screen (apparent) or assumed it from',
    'convention (inferred).', '',
    '| Measure | Score | Evidence | Step | Why |', '|---------|-------|----------|------|-----|');
  SCALES.forEach(k => { const s = rep.scores[k]; L.push(`| ${NAMES[k]} | ${s.score} | ${s.evidence} | ${stepLink(s.step)} | ${cell(s.why)} |`); });
  L.push('');
  L.push('## Frustrations', '');
  const fr = (rep.frustrations || []).slice().sort((a, b) => b.severity - a.severity);
  if (!fr.length) L.push('None the tester would name.', '');
  else { L.push('Severity: 5 = would give up.', '', '| Severity | What got in the way | Step | Evidence |', '|----------|---------------------|------|----------|');
    fr.forEach(f => L.push(`| ${f.severity} | ${cell(f.what)} | ${stepLink(f.step)} | ${f.evidence} |`)); L.push(''); }
  L.push('## Delights', '');
  const de = (rep.delights || []).slice().sort((a, b) => b.impact - a.impact);
  if (!de.length) L.push('Nothing earned one.', '');
  else { L.push('Impact: 5 = would tell someone.', '', '| Impact | What was neat | Step | Evidence |', '|--------|---------------|------|----------|');
    de.forEach(d => L.push(`| ${d.impact} | ${cell(d.what)} | ${stepLink(d.step)} | ${d.evidence} |`)); L.push(''); }
  L.push('## Transcript', '');
  t.runs.forEach((r, i) => {
    L.push(`### Run ${i + 1}`, '');
    r.steps.forEach(s => {
      L.push(`#### Run ${i + 1} step ${s.n}`, '', `<img src="${s.screen}" width="${wide}" alt="Screen shown at run ${i + 1} step ${s.n}">`, '');
      L.push(`- **Sees:** ${s.see}`, `- **Thinks:** ${s.think}`);
      if (s.apparent) L.push(`- **Apparent from the screen:** ${s.apparent}`);
      if (s.inferred) L.push(`- **Inferred from convention:** ${s.inferred}`);
      if (s.feeling) L.push(`- **Feels:** ${s.feeling}`);
      L.push(`- **Does:** ${actionText(s.action)}`);
      if (s.result) L.push(`- **Result:** ${s.result}${s.hit ? ` *(the tap landed on ${s.hit}${s.snapped ? `, ${s.snapped}px from the point` : ''})*` : ''}`);
      L.push('');
    });
  });
  L.push('## Limits', '',
    'The tester saw screenshots only, never the source or a live page. It said what it would do and the',
    'next screen was captured for it; where the mock showed nothing, the tester was told so. It cannot',
    'perceive animation, hover, sound, or timing, and it is one reader and two tries, not a user study.',
    'Treat "inferred" findings as questions to check with a person.', '');
  return L.join('\n');
}

function main() {
  const args = process.argv.slice(2);
  const file = args.find(a => !a.startsWith('--'));
  if (!file) { console.error('usage: node report.js <dir/transcript.json> [--strict]'); process.exit(2); }
  const dir = path.dirname(path.resolve(file));
  const t = JSON.parse(fs.readFileSync(file, 'utf8'));
  const { errs, warns } = validate(t, dir);
  warns.forEach(w => console.error('warning: ' + w));
  if (errs.length || (args.includes('--strict') && warns.length)) {
    errs.forEach(e => console.error('error: ' + e));
    process.exit(1);
  }
  fs.writeFileSync(path.join(dir, 'report.md'), render(t));
  console.log(path.join(dir, 'report.md'));
}

if (require.main === module) main();
module.exports = { validate, render };
