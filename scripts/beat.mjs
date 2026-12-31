#!/usr/bin/env node
/* Musk Motion beat maker — synthesises a minimal bed + cue SFX for a project, as 16-bit WAV.
   Usage: node scripts/beat.mjs samples/project-01-attention.cjs [--bpm 120] [--out file.wav]
   Original audio only (no third-party samples); mux it with render.mjs --audio. */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const f of ['core', 'textures', 'shapes', 'kinetic', 'transitions', 'director']) require(path.join(ROOT, 'engine', f + '.js'));
const MM = globalThis.MM;
const args = process.argv.slice(2);
const projectPath = args.find((a) => !a.startsWith('--'));
if (!projectPath) { console.error('usage: beat.mjs <project.cjs> [--bpm 120] [--out file.wav]'); process.exit(1); }
const flag = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const bpm = parseFloat(flag('bpm', '120'));
const project = require(path.resolve(projectPath));
const total = MM.totalDuration(project);
const SR = 48000, N = Math.ceil((total + 0.6) * SR);
const L = new Float32Array(N), R = new Float32Array(N);
const rnd = MM.rng(4242);
const TAU = Math.PI * 2;

function add(t0, dur, fn, gain = 1, pan = 0) {
  const s = Math.floor(t0 * SR), n = Math.floor(dur * SR);
  for (let i = 0; i < n; i++) {
    const k = s + i; if (k < 0 || k >= N) continue;
    const v = fn(i / SR, i / n) * gain;
    L[k] += v * (1 - Math.max(0, pan)); R[k] += v * (1 + Math.min(0, pan));
  }
}
const kick = (t0, g = 0.85) => add(t0, 0.30, (t) => { const f = 46 + 90 * Math.exp(-t * 38); return Math.sin(TAU * f * t) * Math.exp(-t * 13); }, g);
const hat = (t0, g = 0.10) => add(t0, 0.05, (t) => (rnd() * 2 - 1) * Math.exp(-t * 70), g, 0.25);
const clap = (t0, g = 0.28) => add(t0, 0.16, (t) => (rnd() * 2 - 1) * (Math.exp(-t * 34) + 0.6 * Math.exp(-Math.abs(t - 0.012) * 90)), g, -0.1);
const tick = (t0, g = 0.14, f = 2100) => add(t0, 0.035, (t) => Math.sin(TAU * f * t) * Math.exp(-t * 120), g, 0.1);
const thud = (t0, g = 0.5) => add(t0, 0.34, (t) => { const f = 64 + 40 * Math.exp(-t * 22); return Math.sin(TAU * f * t) * Math.exp(-t * 9); }, g);
const usize = (u) => (u < 0 ? 0 : u > 1 ? 1 : u);
const whoosh = (t0, g = 0.42, pan = -0.2) => {
  let lp = 0;
  add(t0 - 0.22, 0.5, (t, u) => {
    const env = Math.pow(Math.sin(Math.PI * usize(u)), 2.2);
    const noise = rnd() * 2 - 1;
    const cut = 0.04 + 0.5 * usize(u);
    lp += cut * (noise - lp);
    return (lp * 1.4 + (noise - lp) * 0.5) * env;
  }, g, pan);
};

// 1. pulse bed
const beat = 60 / bpm, bar = beat * 4;
for (let t = 0; t < total - 0.2; t += beat) {
  const b = Math.round(t / beat) % 4;
  kick(t, b === 0 ? 0.85 : 0.62);
  if (b === 1 || b === 3) clap(t, 0.24);
  hat(t + beat / 2, 0.09);
  hat(t + beat * 0.75, 0.05);
}
for (let t = 0; t < total - 0.4; t += bar) {
  add(t, bar * 0.95, (x) => Math.sin(TAU * 55 * x) * (0.55 + 0.25 * Math.sin(TAU * 2 * x / beat)) * Math.min(1, x * 12) * (0.6 + 0.4 * Math.cos(x * 0.35)), 0.20, 0);
}
// 2. cues from the timeline
MM.timeline(project).forEach((s, i) => {
  if (i > 0) { whoosh(s.start, 0.44, -0.2); thud(s.start + 0.05, 0.4); }
  else thud(0.05, 0.45);
  if (s.kind === 'crash' || s.kind === 'bigNumber') for (let k = 0; k < 22; k++) tick(s.start + 0.35 + k * 0.045, 0.10 - k * 0.003, 1500 + k * 55);
  if (s.kind === 'hook' || s.kind === 'headline') for (let k = 0; k < 3; k++) thud(s.start + 0.25 + k * 0.18, 0.22);
  if (s.kind === 'outro') add(s.start + 0.05, 0.9, (x) => Math.sin(TAU * 110 * x) * Math.exp(-x * 4) * 0.8, 0.28, 0);
});
// 3. master
const out = Buffer.alloc(44 + N * 4);
let peak = 0;
for (let i = 0; i < N; i++) {
  const fadeIn = Math.min(1, i / (0.02 * SR));
  const fadeOut = Math.min(1, (N - i) / (0.35 * SR));
  L[i] = Math.tanh(L[i] * 1.15) * fadeIn * fadeOut;
  R[i] = Math.tanh(R[i] * 1.15) * fadeIn * fadeOut;
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const norm = 0.82 / (peak || 1);
out.write('RIFF', 0); out.writeUInt32LE(36 + N * 4, 4); out.write('WAVEfmt ', 8);
out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22);
out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34);
out.write('data', 36); out.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(L[i] * norm * 32767))), 44 + i * 4);
  out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(R[i] * norm * 32767))), 46 + i * 4);
}
const outFile = flag('out', path.join(ROOT, 'samples', 'renders', (project.meta.slug || 'beat') + '-beat.wav'));
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, out);
console.log(`beat → ${outFile}  (${total.toFixed(2)}s, ${bpm} BPM, original synthesis)`);
