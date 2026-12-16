// @ts-check
// talkaloud: the parts that do not need a model.
//
//  1. Replaying the recorded tester actions on the mock reproduces what the
//     transcript says happened (what each tap landed on, whether the screen
//     changed), and every screenshot is a real, non-blank image.
//  2. report.js accepts the example transcript and writes a report that
//     lists all seven measures and links only screenshots that exist.
//  3. report.js rejects the mistakes a tester can make: a score outside 1
//     to 5, a cited step that does not exist, a missing measure.
//  4. run.js's JSON reader copes with fences, prose, and braces in strings.
//
// Runs once (the desktop project); the replay itself opens its own phone-
// sized browser, as the example did.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const EXAMPLES = ['talkaloud-habit-tracker', 'talkaloud-habit-tracker-desktop'];
const S = path.join(ROOT, 'skills', 'talkaloud', 'scripts');
const { replay } = require(path.join(S, 'screen.js'));
const { validate, render } = require(path.join(S, 'report.js'));
const { parseJson } = require(path.join(S, 'run.js'));

const transcriptOf = name => JSON.parse(fs.readFileSync(path.join(dirOf(name), 'transcript.json'), 'utf8'));
const dirOf = name => path.join(ROOT, 'examples', name);

test.beforeEach(async ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'same checks in both projects');
});

for (const name of EXAMPLES) test.describe(name, () => {
  const EX = dirOf(name);
  const transcript = () => transcriptOf(name);
  test('replaying the recorded actions reproduces each step', async () => {
    const t = transcript();
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ta-spec-'));
    for (const run of t.runs) {
      const actions = run.steps.map(s => s.action).filter(a => a && !['done', 'give_up'].includes(a.type));
      const res = await replay({ mock: path.join(ROOT, t.meta.mock), variation: t.meta.variation,
        size: t.meta.size, actions, out: tmp, prefix: run.id, grid: 'none' });
      expect(res.label).toBe(t.meta.variation);
      expect(res.steps.length).toBe(actions.length + 1);
      actions.forEach((a, i) => {
        const got = res.steps[i + 1], want = run.steps[i];
        expect(got.hit, `${run.id} step ${i + 1} landed on`).toBe(want.hit);
        expect(got.changed, `${run.id} step ${i + 1} changed`).toBe(want.changed);
      });
    }
  });

  test('every screenshot is a real image, not blank', async () => {
    const t = transcript();
    for (const run of t.runs) {
      for (const s of run.steps) {
        const buf = fs.readFileSync(path.join(EX, s.screen));
        expect(buf.subarray(1, 4).toString(), s.screen).toBe('PNG');
        // PNG IHDR: width and height are big-endian at bytes 16 and 20.
        expect(buf.readUInt32BE(16), s.screen + ' width').toBe(t.meta.size === 'phone' ? 780 : 1280);
        expect(buf.length, s.screen + ' size').toBeGreaterThan(8000); // a blank page compresses far smaller
      }
    }
  });

  test('transcript validates and the report lists every measure', async () => {
    const t = transcript();
    const { errs } = validate(t, EX);
    expect(errs).toEqual([]);
    const md = render(t);
    for (const m of ['Frustration', 'Discoverability', 'Intuition', 'Learnability',
      'Power-user scaling', 'Visual appeal', 'Delight']) expect(md).toContain('| ' + m);
    const onDisk = fs.readFileSync(path.join(EX, 'report.md'), 'utf8');
    for (const m of onDisk.matchAll(/<img src="([^"]+)"/g)) {
      expect(fs.existsSync(path.join(EX, m[1])), m[1]).toBe(true);
    }
    expect(onDisk).toBe(md);
  });

  test('every run was checked against its last screen', async () => {
    transcript().runs.forEach(r => expect(['yes', 'no', 'partial']).toContain(r.verified));
  });
});

test.describe('report.js refuses bad transcripts', () => {
  const EX = dirOf(EXAMPLES[0]);
  const clone = () => JSON.parse(JSON.stringify(transcriptOf(EXAMPLES[0])));
  test('score out of range', async () => {
    const t = clone(); t.report.scores.intuition.score = 6;
    expect(validate(t, EX).errs.join('\n')).toMatch(/intuition: 6 is not an integer from 1 to 5/);
  });
  test('cited step does not exist', async () => {
    const t = clone(); t.report.scores.discoverability.step = '1.0';
    expect(validate(t, EX).errs.join('\n')).toMatch(/step "1.0" does not exist/);
  });
  test('missing measure', async () => {
    const t = clone(); delete t.report.scores.delight;
    expect(validate(t, EX).errs.join('\n')).toMatch(/scores.delight is missing/);
  });
  test('evidence tag must be apparent or inferred', async () => {
    const t = clone(); t.report.frustrations[0].evidence = 'obvious';
    expect(validate(t, EX).errs.join('\n')).toMatch(/evidence must be "apparent" or "inferred"/);
  });
});

test.describe("run.js's JSON reader", () => {
  test('plain, fenced, wrapped in prose, braces inside strings', async () => {
    expect(parseJson('{"a":1}')).toEqual({ a: 1 });
    expect(parseJson('```json\n{"a":{"b":2}}\n```')).toEqual({ a: { b: 2 } });
    expect(parseJson('Here you go: {"see":"a } brace and \\" quote","n":3} thanks')).toEqual({ see: 'a } brace and " quote', n: 3 });
    expect(parseJson('no json here')).toBeNull();
    expect(parseJson('{"unterminated": ')).toBeNull();
  });
});
