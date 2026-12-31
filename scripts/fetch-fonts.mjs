#!/usr/bin/env node
/* Download the SIL-OFL fonts used by Musk Motion into assets/fonts/. */
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'assets', 'fonts');
fs.mkdirSync(DIR, { recursive: true });
const BASE = 'https://github.com/google/fonts/raw/main/';
const FILES = {
  'Anton-Regular.ttf': 'ofl/anton/Anton-Regular.ttf',
  'ArchivoBlack-Regular.ttf': 'ofl/archivoblack/ArchivoBlack-Regular.ttf',
  'BebasNeue-Regular.ttf': 'ofl/bebasneue/BebasNeue-Regular.ttf',
  'Inter-Regular.ttf': 'ofl/inter/Inter%5Bopsz,wght%5D.ttf',
  'ArchivoNarrow-Regular.ttf': 'ofl/archivonarrow/ArchivoNarrow%5Bwght%5D.ttf',
  'SpaceMono-Regular.ttf': 'ofl/spacemono/SpaceMono-Regular.ttf',
  'SpaceMono-Bold.ttf': 'ofl/spacemono/SpaceMono-Bold.ttf',
};
for (const [name, rel] of Object.entries(FILES)) {
  const out = path.join(DIR, name);
  if (fs.existsSync(out) && fs.statSync(out).size > 10000) { console.log('ok      ', name); continue; }
  const res = await fetch(BASE + rel);
  if (!res.ok) { console.error('FAILED  ', name, res.status); process.exitCode = 1; continue; }
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log('fetched ', name);
}
