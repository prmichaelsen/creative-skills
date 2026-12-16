#!/usr/bin/env node
// run.js — runs one talkaloud test end to end: a fresh tester session sees
// one screenshot at a time, says what it would do, and the screen it would
// get next is captured with screen.js. Writes transcript.json and screens/.
//
// Usage:  node run.js <file.html | URL> --goal "<goal>" --out <dir>
//           [--variation <n|label>] [--size phone|desktop|WxH]
//           [--runs 2] [--max-steps 12] [--model sonnet]
//           [--brainstorm brainstorm.md --pick 1/2]
// --runs is at least 2: learnability comes from a second run of the same
// goal by the same tester, never from a guess. --brainstorm and --pick are
// recorded in the report when the goal was chosen by a brainstorm
// (pick i of n goals; the file is named as the report will link to it).
// Needs:  Node, playwright + Chromium (see screen.js), and the `claude`
//         CLI signed in. The tester is a separate `claude -p` session in an
//         empty temp directory with only the Read tool, so it can open the
//         screenshots it is handed and nothing else: no source, no shell.
//
// Then:   node report.js <dir>/transcript.json   (validates, writes report.md)
//
// If your host has a subagent tool, you can play the operator yourself with
// the same protocol instead of this script: tester prompt =
// references/tester-brief.md, screens from screen.js, final turn =
// references/scoring-prompt.md. Keep the transcript.json shape below.

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const { replay } = require('./screen.js');

const REF = path.join(__dirname, '..', 'references');
const ACTIONS = ['tap', 'swipe', 'scroll', 'type', 'key', 'done', 'give_up'];
const SCALES = ['frustration', 'discoverability', 'intuition', 'learnability',
  'power_user_scaling', 'visual_appeal', 'delight'];

function parseJson(text) {
  const t = String(text).replace(/```(?:json)?/g, '');
  const start = t.indexOf('{');
  if (start < 0) return null;
  let depth = 0, inStr = false, esc = false;
  for (let i = start; i < t.length; i++) {
    const c = t[i];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) {
      try { return JSON.parse(t.slice(start, i + 1)); } catch (e) { return null; }
    }
  }
  return null;
}

function makeTester({ sandbox, model }) {
  const session = crypto.randomUUID();
  const brief = fs.readFileSync(path.join(REF, 'tester-brief.md'), 'utf8');
  let started = false, cost = 0;
  return {
    get cost() { return cost; },
    // One tester turn. A failed call (timeout, rate limit, dropped
    // connection) is retried up to twice, because a run is ten or more calls
    // and one transient failure should not lose it.
    ask(message) {
      let err = '';
      for (let attempt = 1; attempt <= 3; attempt++) {
        const args = ['-p', message, '--output-format', 'json', '--model', model,
          '--restricted', '--tools', 'Read', '--strict-mcp-config', '--disable-slash-commands',
          '--add-dir', sandbox, '--system-prompt', brief,
          started ? '--resume' : '--session-id', session];
        const r = spawnSync('claude', args, { cwd: sandbox, encoding: 'utf8', timeout: 300000,
          env: { ...process.env, CLAUDE_CODE_DISABLE_AUTO_MEMORY: '1' } });
        if (r.status === 0) {
          started = true;
          const out = JSON.parse(r.stdout);
          cost += out.total_cost_usd || 0;
          return String(out.result || '');
        }
        err = `status ${r.status}${r.signal ? ', signal ' + r.signal : ''}: ` +
          [r.stdout, r.stderr].filter(Boolean).join(' | ').replace(/\s+/g, ' ').slice(-400);
        console.error(`tester call failed (attempt ${attempt} of 3), ${err}`);
      }
      throw new Error('tester call failed three times: ' + err);
    },
    // Ask, parse one JSON object; if the reply is not JSON, or is JSON that
    // fails `valid` (for a turn: no action of a known type), ask once more.
    askJson(message, valid = () => true) {
      let text = this.ask(message), obj = parseJson(text);
      if (!obj || !valid(obj)) {
        text = this.ask('Reply with only the JSON object described before, nothing else, ' +
          'with every field filled in, including "action".');
        obj = parseJson(text);
      }
      if (!obj || !valid(obj)) throw new Error('tester did not return a usable JSON object: ' + text.slice(0, 200));
      return obj;
    }
  };
}

const resultText = (action, step) => {
  if (action.type === 'scroll') return step.changed ? 'The screen scrolled.' : 'The screen did not move.';
  return step.changed ? 'The screen changed.' : 'Nothing visibly happened.';
};

async function doRun({ id, o, tester, sandbox, screensDir }) {
  const run = { id, outcome: 'cap', steps: [], verified: null, verifiedNote: '' };
  const actions = [];
  const opts = { mock: o.mock, variation: o.variation, size: o.size, out: screensDir, prefix: id };
  let cur = await replay({ ...opts, actions });
  run.label = cur.label;
  let lastResult = null;
  for (let n = 1; n <= o.maxSteps + 1; n++) {
    const last = cur.steps[cur.steps.length - 1];
    const clean = last.file, grid = clean.replace('.png', '.grid.png');
    for (const f of [clean, grid]) fs.copyFileSync(path.join(screensDir, f), path.join(sandbox, f));
    fs.unlinkSync(path.join(screensDir, grid));
    const no = id.slice(1);
    const where = `This is screen ${n} of run ${no} (cite it as ${no}.${n}).`;
    const head = n === 1
      ? (id === 'r1'
        ? `Your goal: ${o.goal}\n\nYou have just opened the app on a ${o.size === 'phone' ? 'phone' : 'computer'}. ${where}\n`
        : `Second try. You have used this app once. It has been reset to how it was when you first opened it. Same goal: ${o.goal}\n\n${where}\n`)
      : `${lastResult}\n${where}\n`;
    const turn = tester.askJson(`${head}\nClean screen: ${path.join(sandbox, clean)}\nPointing copy: ${path.join(sandbox, grid)}\n\nReply with one JSON object.`,
      t => t.action && ACTIONS.includes(t.action.type));
    const a = turn.action || {};
    const step = { n, screen: `screens/${clean}`, see: turn.see || '', think: turn.think || '',
      apparent: turn.apparent || '', inferred: turn.inferred || '', feeling: turn.feeling || '', action: a };
    run.steps.push(step);
    console.error(`[${id}] step ${n}: ${a.type} ${a.target || ''} ${a.at ? JSON.stringify(a.at) : ''}`);
    if (a.type === 'done') { run.outcome = 'done'; break; }
    if (a.type === 'give_up') { run.outcome = 'gave_up'; break; }
    if (n > o.maxSteps) break;
    actions.push(a);
    cur = await replay({ ...opts, actions });
    const s = cur.steps[cur.steps.length - 1];
    Object.assign(step, { hit: s.hit, snapped: s.snapped, changed: s.changed, result: resultText(a, s) });
    lastResult = 'Result of your last action: ' + step.result;
  }
  // Last screen file stays in screens/ only if a step references it.
  run.actions = run.steps.filter(s => s.action && !['done', 'give_up'].includes(s.action.type)).length;
  return run;
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
  const mock = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
  if (!mock || !opt('goal') || !opt('out')) {
    console.error('usage: node run.js <file.html | URL> --goal "<goal>" --out <dir> [--variation n|label] ' +
      '[--size phone|desktop|WxH] [--runs 2] [--max-steps 12] [--model sonnet] ' +
      '[--brainstorm brainstorm.md --pick i/n]');
    process.exit(2);
  }
  const o = { mock, goal: opt('goal'), variation: opt('variation', null), size: opt('size', 'phone'),
    runs: Number(opt('runs', 2)), maxSteps: Number(opt('max-steps', 12)), model: opt('model', 'sonnet') };
  if (!(o.runs >= 2)) { console.error('--runs must be 2 or more: learnability needs a second run of the same goal'); process.exit(2); }
  const pick = /^(\d+)\/(\d+)$/.exec(opt('pick', ''));
  if (opt('brainstorm') && !pick) { console.error('--brainstorm needs --pick i/n (goal i of n picked)'); process.exit(2); }
  const out = path.resolve(opt('out'));
  const screensDir = path.join(out, 'screens');
  fs.rmSync(screensDir, { recursive: true, force: true });
  fs.mkdirSync(screensDir, { recursive: true });
  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'talkaloud-'));
  const tester = makeTester({ sandbox, model: o.model });
  const runs = [];
  for (let i = 1; i <= o.runs; i++) {
    const run = await doRun({ id: 'r' + i, o, tester, sandbox, screensDir });
    runs.push(run);
    if (run.outcome !== 'done' && i < o.runs) console.error(`[r${i}] ended: ${run.outcome}; trying run ${i + 1} anyway`);
  }
  const label = runs[0].label;
  runs.forEach(r => delete r.label);
  const stats = runs.map(r => `Run ${r.id.slice(1)}: ${r.outcome === 'done' ? 'you said you were done' : r.outcome === 'gave_up' ? 'you gave up' : 'you ran out of steps'} after ${r.actions} action(s), ${r.steps.length} screen(s).`).join('\n');
  const prompt = fs.readFileSync(path.join(REF, 'scoring-prompt.md'), 'utf8')
    .replace('{{runs}}', String(runs.length)).replace('{{stats}}', stats);
  const report = tester.askJson(prompt, t => t.scores);
  const transcript = {
    meta: { mock: path.relative(process.cwd(), path.resolve(mock)), variation: label, size: o.size, goal: o.goal,
      ...(opt('brainstorm') ? { brainstorm: { file: opt('brainstorm'), index: Number(pick[1]), count: Number(pick[2]) } } : {}),
      model: o.model, date: new Date().toISOString().slice(0, 10), testerCostUsd: Math.round(tester.cost * 100) / 100,
      scales: SCALES },
    runs, report
  };
  fs.writeFileSync(path.join(out, 'transcript.json'), JSON.stringify(transcript, null, 2) + '\n');
  fs.rmSync(sandbox, { recursive: true, force: true });
  console.log(path.join(out, 'transcript.json'));
}

if (require.main === module) main().catch(e => { console.error(e.message || e); process.exit(1); });
module.exports = { parseJson, SCALES };
