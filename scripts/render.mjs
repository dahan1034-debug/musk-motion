#!/usr/bin/env node
/* Musk Motion renderer — renders a project (browser-compatible scene file) to MP4/PNG.
   Usage: node scripts/render.mjs <project.cjs> [--poster 1.2,4.5] [--no-video] [--out path.mp4] [--scale 1] [--audio mix.wav] [--crf 21]
   Needs: npm i @napi-rs/canvas  and ffmpeg on PATH. */
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
globalThis.createCanvas = createCanvas; // the engine's textures draw into offscreen canvases
for (const f of ['core', 'textures', 'shapes', 'kinetic', 'transitions', 'director']) require(path.join(ROOT, 'engine', f + '.js'));
const MM = globalThis.MM;

const FONT_FILES = {
  Anton: 'Anton-Regular.ttf', ArchivoBlack: 'ArchivoBlack-Regular.ttf', BebasNeue: 'BebasNeue-Regular.ttf',
  Inter: 'Inter-Regular.ttf', ArchivoNarrow: 'ArchivoNarrow-Regular.ttf', SpaceMono: 'SpaceMono-Regular.ttf',
};
for (const [family, file] of Object.entries(FONT_FILES)) {
  const p = path.join(ROOT, 'assets', 'fonts', file);
  if (fs.existsSync(p)) GlobalFonts.registerFromPath(p, family);
}

const args = process.argv.slice(2);
const projectPath = args.find((a) => !a.startsWith('--'));
if (!projectPath) { console.error('usage: render.mjs <project.cjs> [--poster t1,t2] [--no-video] [--out file] [--scale n] [--audio wav]'); process.exit(1); }
const flag = (name, def = null) => { const i = args.indexOf('--' + name); return i < 0 ? def : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const posters = flag('poster') ? String(flag('poster') || '').split(',').map(Number).filter((n) => !isNaN(n)) : [];
const noVideo = args.includes('--no-video');
const scale = parseFloat(flag('scale', '1'));
const outArg = flag('out');
const audioArg = flag('audio');
const crf = String(flag('crf', '21'));

const project = require(path.resolve(projectPath));
const lib = project.lib || require(path.join(ROOT, 'scenes', 'library.cjs'));
const meta = project.meta || {};
const fmt = MM.FORMATS[meta.format || (meta.w > meta.h ? '16:9' : '9:16')];
const W = Math.round((meta.w || fmt.w) * scale), H = Math.round((meta.h || fmt.h) * scale);
const fps = meta.fps || 30;
const total = MM.totalDuration(project);
const canvas = createCanvas(W, H);
const ctx = canvas.getContext('2d');

console.log(MM.report(project, lib));
const outDir = path.join(ROOT, 'samples', 'renders');
fs.mkdirSync(outDir, { recursive: true });
const base = meta.slug || path.basename(projectPath).replace(/\.c?js$/, '');

function frameAt(t, guides = false) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (scale !== 1) ctx.scale(scale, scale);
  MM.renderFrame(ctx, project, t, lib, { guides });
  ctx.restore();
}
for (const t of posters) {
  frameAt(t);
  const file = path.join(outDir, `${base}-poster-${String(t).replace('.', '_')}.png`);
  fs.writeFileSync(file, canvas.toBuffer('image/png'));
  console.log('poster →', file);
}
if (!noVideo) {
  const out = outArg ? path.resolve(outArg) : path.join(outDir, `${base}.mp4`);
  const frames = Math.round(total * fps);
  const audioIn = audioArg ? ['-i', path.resolve(String(audioArg))] : [];
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(fps), '-i', '-',
    ...audioIn, '-c:v', 'libx264', '-preset', 'medium', '-crf', crf, '-pix_fmt', 'yuv420p',
    ...(audioArg ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : ['-an']), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < frames; i++) {
    frameAt(i / fps);
    const buf = canvas.data(); // raw RGBA pixels
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % fps === 0) process.stdout.write(`\rframe ${i}/${frames}`);
  }
  ff.stdin.end();
  await new Promise((res) => ff.on('close', res));
  console.log(`\nvideo → ${out} (${frames} frames, ${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}
