#!/usr/bin/env node
/* Musk Motion QA — prints the director's checklist for one or more project files.
   Usage: node scripts/qa.mjs samples/project-01-attention.cjs [...more]  (exit 1 on errors) */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const f of ['core', 'textures', 'shapes', 'kinetic', 'transitions', 'director']) require(path.join(ROOT, 'engine', f + '.js'));
const MM = globalThis.MM;
const lib = require(path.join(ROOT, 'scenes', 'library.cjs'));

const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!files.length) {
  const dir = path.join(ROOT, 'samples');
  files.push(...fs.readdirSync(dir).filter((f) => f.endsWith('.cjs')).map((f) => path.join(dir, f)));
}
let errors = 0, warns = 0;
for (const f of files) {
  const project = require(path.resolve(f));
  console.log(MM.report(project, lib));
  for (const s of MM.timeline(project)) console.log(`  ${String(s.index + 1).padStart(2)}  ${s.start.toFixed(2).padStart(6)}s → ${(s.start + s.dur).toFixed(2).padStart(6)}s  ${String(s.kind).padEnd(10)} ${s.transition ? 'via ' + s.transition : ''}`);
  const { issues } = MM.analyze(project, lib);
  errors += issues.filter((i) => i.level === 'error').length;
  warns += issues.filter((i) => i.level === 'warn').length;
  console.log('');
}
console.log(`QA done: ${files.length} project(s), ${errors} error(s), ${warns} warning(s).`);
process.exit(errors ? 1 : 0);
