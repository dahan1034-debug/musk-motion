#!/usr/bin/env node
/* Render every sample project. Usage: node scripts/render-all.mjs [--posters] */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(ROOT, 'samples');
const projects = fs.readdirSync(dir).filter((f) => f.endsWith('.cjs')).sort();
const withPosters = process.argv.includes('--posters');
const POSTERS = {
  'project-01-attention.cjs': '1.6,4.9,8.6,11.0,13.2,15.2',
  'project-02-jobs.cjs': '1.6,5.4,8.2,10.2,13.4,15.0',
  'project-03-vertical.cjs': '2.2,6.2,8.6,10.6,13.0',
};
for (const f of projects) {
  const args = [path.join('scripts', 'render.mjs'), path.join('samples', f)];
  if (withPosters) args.push('--poster', POSTERS[f] || '1.5');
  console.log('\n=== ' + f + ' ===');
  const r = spawnSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) { console.error('FAILED:', f); process.exitCode = 1; }
}
console.log('\nall done → samples/renders/');
