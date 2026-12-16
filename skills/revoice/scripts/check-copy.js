#!/usr/bin/env node
// check-copy.js — verify a revoice build is complete before you render it.
//
// Usage:   node check-copy.js <copy-dir> [source.html]
//
// <copy-dir> holds:
//   skeleton.html   the mock with every copy string replaced by {{field.key}}
//   fields.json     { "field.key": { "role": "...", "original": "..." }, ... }
//   voices/*.json   one file per voice: { "_voice": "Label", "field.key": "...", ... }
//                   keys starting with "_" are metadata and never rendered
//
// Fails (exit 1) when:
//   - the skeleton's {{slots}} and fields.json keys differ in either direction
//   - a voice file is missing a field, has an unknown field, or leaves one
//     empty
//   - a voice value contains markup ("<", ">") or a {{slot}}
//   - a voice has no _voice label, or two voices share a label
//   - a voice leaves more than 40% of the fields as the original copy, or
//     two voices share more than half of their values
//   - a long original string (12+ characters) is still sitting in the
//     skeleton, i.e. a string that was never turned into a field
// Warns on every field a voice leaves identical to the original.
// With source.html, also fails when a field's "original" is not in it.
//
// No dependencies.

const fs = require('fs');
const path = require('path');

const dir = process.argv[2];
const sourcePath = process.argv[3];
if (!dir) {
  console.error('usage: node check-copy.js <copy-dir> [source.html]');
  process.exit(2);
}

const errors = [];
const warnings = [];
const read = p => fs.readFileSync(path.join(dir, p), 'utf8');

const skeleton = read('skeleton.html');
const fields = JSON.parse(read('fields.json'));
const keys = Object.keys(fields);

const slots = new Set([...skeleton.matchAll(/\{\{([\w.]+)\}\}/g)].map(m => m[1]));
for (const k of slots) if (!(k in fields)) errors.push(`skeleton slot {{${k}}} is not in fields.json`);
for (const k of keys) if (!slots.has(k)) errors.push(`field ${k} has no slot in skeleton.html`);

for (const k of keys) {
  const o = fields[k].original;
  if (o.length >= 12 && skeleton.includes(o)) {
    errors.push(`skeleton still contains the original text of ${k}: "${o}"`);
  }
}

if (sourcePath) {
  const source = fs.readFileSync(sourcePath, 'utf8');
  for (const k of keys) {
    if (!source.includes(fields[k].original)) {
      errors.push(`original of ${k} is not in ${sourcePath}: "${fields[k].original}"`);
    }
  }
}

const voiceDir = path.join(dir, 'voices');
const files = fs.readdirSync(voiceDir).filter(f => f.endsWith('.json')).sort();
const voices = files.map(f => ({ file: f, data: JSON.parse(fs.readFileSync(path.join(voiceDir, f), 'utf8')) }));
if (voices.length < 2) errors.push(`need at least 2 voices, found ${voices.length}`);

const labels = new Set();
for (const v of voices) {
  const tag = v.file;
  const label = v.data._voice;
  if (!label) errors.push(`${tag}: missing _voice label`);
  else if (labels.has(label)) errors.push(`${tag}: duplicate _voice label "${label}"`);
  else labels.add(label);

  const own = Object.keys(v.data).filter(k => !k.startsWith('_'));
  for (const k of keys) if (!(k in v.data)) errors.push(`${tag}: missing field ${k}`);
  for (const k of own) if (!(k in fields)) errors.push(`${tag}: unknown field ${k}`);

  let same = 0;
  for (const k of own) {
    const val = v.data[k];
    if (typeof val !== 'string' || val.trim() === '') { errors.push(`${tag}: ${k} is empty`); continue; }
    if (/[<>]/.test(val) || /\{\{/.test(val)) errors.push(`${tag}: ${k} contains markup or a slot`);
    if (k in fields && val === fields[k].original) { same++; warnings.push(`${tag}: ${k} unchanged ("${val}")`); }
  }
  if (keys.length && same / keys.length > 0.4) {
    errors.push(`${tag}: ${same} of ${keys.length} fields are still the original copy`);
  }
}

for (let i = 0; i < voices.length; i++) {
  for (let j = i + 1; j < voices.length; j++) {
    let shared = 0;
    for (const k of keys) if (voices[i].data[k] === voices[j].data[k]) shared++;
    if (keys.length && shared / keys.length > 0.5) {
      errors.push(`${voices[i].file} and ${voices[j].file} share ${shared} of ${keys.length} values`);
    }
  }
}

console.log(`${keys.length} fields, ${slots.size} slots, ${voices.length} voices`);
for (const w of warnings) console.log('warn  ' + w);
for (const e of errors) console.log('FAIL  ' + e);
console.log(errors.length ? `check-copy: ${errors.length} problem(s)` : 'check-copy: ok');
process.exit(errors.length ? 1 : 0);
