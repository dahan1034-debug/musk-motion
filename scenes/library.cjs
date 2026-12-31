'use strict';
/* Musk Motion — scene library (reusable shot kinds).
   Every kind: (ctx, lt, scene, env) and must work for 16:9 and 9:16. */
if (typeof require === 'function' && typeof __dirname === 'string') {
  const path = require('path');
  for (const f of ['core', 'textures', 'shapes', 'kinetic', 'transitions', 'director']) require(path.join(__dirname, '..', 'engine', f + '.js'));
}
const MM = globalThis.MM;
const { clamp, lerp, ease, prog, spring, pulse, rgba, shade, PALETTE: C, TAU, rng, deg } = MM;
const { title, kicker, paragraph, counter, stamp, sticker, blob, marker, rings, ring, arrow, chart, bars, coins, badge, balance, gauge, chip, bubble, tape, doodle, tornSheet, gridSheet, paperCard, ground, arrowHead } = MM;

const P = (c) => (C[c] || c);
const A = (lt, at, dur = 0.6, e = 'cubicOut') => prog(lt, at, dur, e);

function bg(ctx, env, o = {}) {
  const { fill = 'paper', seed = 7, grid = null, blotch = 0.5, speck = 0.5, edge = 0.25 } = o;
  MM.paper(ctx, { w: env.W, h: env.H, fill: P(fill), seed, blotch, speck, edge });
  if (grid) MM.grid(ctx, { x: 0, y: 0, w: env.W, h: env.H, cell: grid.cell || 64, color: P(grid.color || 'ink'), alpha: grid.alpha == null ? 0.1 : grid.alpha, width: grid.width || 1.5, type: grid.type || 'line' });
}
/** layout twins for landscape / vertical */
const LAY = (env) => {
  const { W, H, portrait } = env;
  return {
    m: portrait ? 72 : 132,
    titleX: portrait ? 72 : 132,
    portrait,
  };
};

/* =========================================================
   1) HOOK — poster headline + cut-out sticker on a colour blob
   ========================================================= */
function hook(ctx, lt, scene, env) {
  const { W, H, portrait } = env, pr = scene.props || {}, th = pr.theme || {};
  const accent = P(th.accent || 'red'), ink = P(th.ink || 'ink'), onAccent = P(th.onAccent || 'paperLight');
  bg(ctx, env, { fill: th.bg || 'paper', seed: pr.seed || 11, grid: th.grid === false ? null : (th.grid || { cell: 72, alpha: 0.07 }) });
  const L = LAY(env);
  // ---- visual zone (blob + sticker)
  const vx = portrait ? W * 0.5 : W * 0.76, vy = portrait ? H * 0.585 : H * 0.57, vs = portrait ? 560 : 600;
  blob(ctx, A(lt, 0.12, 0.7, 'quintOut'), { x: vx - vs * 0.62, y: vy - vs * 0.62, w: vs * 1.24, h: vs * 1.24, color: accent, seed: 12, points: 16, wobble: 0.1, rot: 0.2 });
  ring(ctx, A(lt, 0.3, 0.9, 'quintOut'), { cx: vx, cy: vy, r: vs * 0.72, color: rgba(ink, 0.85), width: 8, enter: 'quintOut' });
  ground(ctx, A(lt, 0.55, 0.5), { x: vx, y: vy + vs * 0.46, w: vs * 0.9, h: 46 });
  sticker(ctx, A(lt, 0.42, 0.95, 'bounceOut'), {
    x: vx, y: vy - (1 - A(lt, 0.42, 0.8, 'quintOut')) * 60 + Math.sin(lt * 1.6) * 5,
    s: vs, kind: pr.sticker || 'bust', color: P(th.sticker || 'ink'), rot: pr.stickerRot == null ? 0.02 : pr.stickerRot,
    offset: P(th.offset || 'paperLight'), offsetDx: 22, offsetDy: 22, edge: 14,
  });
  // ---- copy zone
  const kx = L.titleX, ky = portrait ? 300 : 186;
  kicker(ctx, A(lt, 0.05, 0.4, 'quintOut'), { text: pr.kicker || 'CASE FILE 01', x: kx, y: ky, size: portrait ? 30 : 28, color: ink, bg: rgba(ink, 0.08) });
  const size = portrait ? 200 : 214;
  const tx = kx, ty = portrait ? 356 : 252;
  // marker behind the highlighted line
  if (pr.highlight != null) {
    const lines = pr.title.split('\n');
    ctx.save();
    ctx.font = MM.fontStr(size, 'display');
    const wLine = ctx.measureText(lines[pr.highlight] || lines[0]).width;
    ctx.restore();
    const my = ty + size * 0.92 * pr.highlight + size * 0.44;
    marker(ctx, A(lt, 0.85, 0.5, 'quintOut'), { x: tx - 10, y: my, w: Math.min(wLine + 30, portrait ? W - 140 : W - 300), h: size * 0.34, color: P(th.marker || 'yellow'), skew: -0.2 });
  }
  title(ctx, A(lt, 0.22, 1.0), {
    text: pr.title || 'THE HOOK', x: tx, y: ty, size, font: 'display', mode: 'slam', color: P(th.title || 'ink'),
    lineHeight: 0.9, maxW: portrait ? W - 150 : W * 0.5, perLine: 0.18, enter: 'quintOut',
  });
  const afterTitle = ty + size * 0.9 * (pr.title || 'X').split('\n').length;
  if (pr.sub) {
    if (portrait) paragraph(ctx, A(lt, 0.95, 0.8), { text: pr.sub, x: kx, y: H - env.fmt.safe.bottom - 70, w: W - 150, size: 44, color: ink, weight: '600', enter: 'quadOut', stagger: 0.15 });
    else paragraph(ctx, A(lt, 0.95, 0.8), { text: pr.sub, x: kx, y: Math.max(afterTitle + 100, H - 280), w: W * 0.45, size: 42, color: ink, weight: '600', enter: 'quadOut', stagger: 0.15 });
  }
  // small live chip (bottom-left, clear of the title)
  if (pr.chip) chip(ctx, A(lt, 1.15, 0.6, 'quintOut'), { x: portrait ? kx : L.titleX, y: portrait ? H - env.fmt.safe.bottom - 74 : H - 168, w: 360, h: 70, label: pr.chip, fill: rgba(ink, 0.92), color: P('lime'), size: 32, from: [-50, 0] });
}

/* =========================================================
   2) CRASH — line chart collapses + big counter
   ========================================================= */
function crash(ctx, lt, scene, env) {
  const { W, H, portrait } = env, pr = scene.props || {}, th = pr.theme || {};
  const accent = P(th.accent || 'red'), ink = P(th.ink || 'ink'), paper = P(th.title || 'paperLight');
  bg(ctx, env, { fill: th.bg || 'redDeep', seed: 21, blotch: 0.8, speck: 0.4, grid: { cell: 68, color: accent, alpha: 0.22, width: 2 } });
  const L = LAY(env);
  // title
  title(ctx, A(lt, 0.05, 0.8), { text: pr.title || 'THE CRASH', x: L.titleX, y: portrait ? 300 : 120, size: portrait ? 170 : 190, font: 'display', mode: 'slam', color: paper, maxW: W - (portrait ? 144 : 264), lineHeight: 0.92 });
  // chart
  const objInk = P(th.obj || 'ink');
  const cx = portrait ? 60 : 110, cy = portrait ? 660 : 372, cw = portrait ? W - 130 : W - 240, chh = portrait ? 440 : 340;
  ctx.save();
  ctx.strokeStyle = rgba(paper, 0.25); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy + chh + 10); ctx.lineTo(cx + cw, cy + chh + 10); ctx.stroke();
  ctx.restore();
  chart(ctx, A(lt, 0.18, 1.15, 'cubicInOut'), {
    x: cx, y: cy, w: cw, h: chh, values: pr.values || [0.92, 0.74, 0.8, 0.6, 0.66, 0.42, 0.5, 0.3, 0.36, 0.14, 0.2, 0.05],
    color: paper, width: portrait ? 20 : 22, area: rgba(paper, 0.1),
  });
  // big drop arrow
  const ax0 = cx + cw * 0.08, ay0 = cy + chh * 0.05, ax1 = cx + cw * 0.88, ay1 = cy + chh * 0.78;
  arrow(ctx, A(lt, 0.8, 0.8, 'quintOut'), { pts: [[ax0, ay0], [ax0 + cw * 0.26, ay0 + chh * 0.12], [ax0 + cw * 0.42, ay0 + chh * 0.34], [ax1, ay1]], color: accent, width: portrait ? 26 : 30, head: portrait ? 80 : 92, shadow: true });
  // counter + labels
  const baseY = portrait ? cy + chh + 236 : H - 150;
  counter(ctx, A(lt, 0.55, 1.4, 'expoOut'), { x: L.titleX, y: baseY, from: pr.from == null ? 0 : pr.from, to: pr.value == null ? -38 : pr.value, size: portrait ? 210 : 190, maxW: portrait ? W - 160 : 900, color: P(th.number || 'paperLight'), prefix: pr.prefix || '', suffix: pr.suffix || '%', font: 'display', enter: 'expoOut' });
  kicker(ctx, A(lt, 1.1, 0.5), { text: pr.label || 'QUARTER OVER QUARTER', x: L.titleX + 12, y: baseY + 64, size: portrait ? 28 : 28, color: paper, tracking: 3 });
  // sticker: falling can / building / rocket flipped
  if (pr.sticker) {
    const sx = portrait ? W * 0.8 : W * 0.865, sy = portrait ? 620 : 255, ss = portrait ? 270 : 280;
    sticker(ctx, A(lt, 0.55, 0.9, 'bounceOut'), { x: sx, y: sy + Math.sin(lt * 1.4) * 6, s: ss, kind: pr.sticker, color: objInk, rot: 0.14, offset: paper, offsetDx: 16, offsetDy: 16, edge: 12 });
  }
  if (pr.stats) {
    const bx = portrait ? L.titleX : W * 0.58, by = portrait ? H - env.fmt.safe.bottom - 80 : H - 310;
    pr.stats.forEach((s, i) => {
      const k = A(lt, 1.35 + i * 0.14, 0.5, 'backOut');
      if (k <= 0) return;
      ctx.save();
      ctx.globalAlpha *= clamp(k * 1.5);
      ctx.translate(bx, by + i * 84);
      ctx.fillStyle = rgba(paper, 0.12); ctx.fillRect(-14, -46, portrait ? 430 : 420, 68);
      ctx.fillStyle = paper; ctx.font = `600 ${portrait ? 32 : 32}px ${MM.FONT_STACK.mono}`; ctx.textBaseline = 'middle';
      ctx.fillText(s, 4, -10);
      ctx.restore();
    });
  }
}

/* =========================================================
   3) BALANCE — two ideas weighed against each other
   ========================================================= */
function scale(ctx, lt, scene, env) {
  const { W, H, portrait } = env, pr = scene.props || {}, th = pr.theme || {};
  const ink = P(th.ink || 'ink'), accent = P(th.accent || 'red');
  bg(ctx, env, { fill: th.bg || 'paperLight', seed: 31, blotch: 0.35, speck: 0.45, grid: { cell: 56, color: 'ink', alpha: 0.055, width: 1.5 } });
  const L = LAY(env);
  title(ctx, A(lt, 0.05, 0.9), { text: pr.title || 'WHICH ONE WINS?', x: portrait ? W / 2 : L.titleX, y: portrait ? 300 : 110, size: portrait ? 150 : 150, font: 'head', mode: 'maskUp', color: ink, align: portrait ? 'center' : 'left', maxW: portrait ? W - 140 : W - 2 * L.titleX, lineHeight: 0.98 });
  if (pr.kicker) kicker(ctx, A(lt, 0.25, 0.5), { text: pr.kicker, x: portrait ? W / 2 : L.titleX, y: portrait ? 474 : 330, size: 28, color: accent, align: portrait ? 'center' : 'left', bg: null });
  // tilt: settle with spring then breathe
  const settle = clamp(spring(lt, 0.5, 1.1, 5));
  const breathe = Math.sin((lt - 0.5) * 1.7) * 0.06 * (lt > 0.6 ? 1 : 0);
  const tilt = clamp(0.5 + (pr.tilt == null ? 0.34 : pr.tilt) * (settle * 0.9 + breathe));
  const cx = W / 2, cy = portrait ? H * 0.52 : H * 0.54;
  const beam = portrait ? 640 : 700;
  blob(ctx, A(lt, 0.1, 0.8, 'quintOut'), { x: cx - 150, y: cy - 470, w: portrait ? 300 : 300, h: portrait ? 300 : 300, color: rgba(accent, 0.14), seed: 5, wobble: 0.05 });
  balance(ctx, A(lt, 0.2, 0.9, 'backOut'), {
    cx, cy, beam, tilt,
    left: { label: pr.left || 'SKILLS', fill: P(th.left || 'orange'), stripe: P(th.leftStripe || 'tan'), shape: 'circle', textColor: ink },
    right: { label: pr.right || 'JOBS', fill: P(th.right || 'teal'), stripe: P(th.rightStripe || 'paperLight'), shape: 'square', textColor: ink },
    color: ink, enter: 'backOut',
  });
  void beam;
  if (pr.caption) paragraph(ctx, A(lt, 1.4, 0.8), { text: pr.caption, x: portrait ? 80 : W / 2 - 460, y: portrait ? H - env.fmt.safe.bottom - 120 : H - 150, w: portrait ? W - 160 : 920, size: portrait ? 44 : 40, color: ink, weight: '600', align: 'center', enter: 'quadOut', stagger: 0.14 });
  // doodle accents
  doodle(ctx, A(lt, 1.5, 0.7), { type: 'spark', x: portrait ? W * 0.13 : W * 0.1, y: cy - 250, s: 54, color: accent, rot: 0.2 });
  doodle(ctx, A(lt, 1.7, 0.7), { type: 'star', x: portrait ? W * 0.88 : W * 0.9, y: cy - 240, s: 46, color: ink, rot: -0.2, width: 5 });
}

/* =========================================================
   4) COUNTER — one giant number with rings and a bar field
   ========================================================= */
function bigNumber(ctx, lt, scene, env) {
  const { W, H, portrait } = env, pr = scene.props || {}, th = pr.theme || {};
  const accent = P(th.accent || 'orange'), ink = P(th.ink || 'ink'), text = P(th.text || 'paperLight');
  bg(ctx, env, { fill: th.bg || 'navy', seed: 41, blotch: 0.9, speck: 0.3, edge: 0.4, grid: { cell: 90, color: text, alpha: 0.05, width: 1.5 } });
  // glow
  const gx = portrait ? W * 0.5 : W * 0.68, gy = portrait ? H * 0.55 : H * 0.46;
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, portrait ? 700 : 760);
  g.addColorStop(0, rgba(accent, 0.55)); g.addColorStop(0.45, rgba(accent, 0.18)); g.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  rings(ctx, A(lt, 0.15, 1.0, 'quintOut'), { cx: gx, cy: gy, r: portrait ? 260 : 250, n: 3, gap: portrait ? 64 : 74, color: rgba(accent, 0.9) });
  // the subject: chip / rocket / monitor
  sticker(ctx, A(lt, 0.3, 0.9, 'bounceOut'), { x: gx, y: gy + Math.sin(lt * 1.5) * 7, s: portrait ? 330 : 400, kind: pr.sticker || 'chip', color: ink, rot: -0.06, offset: accent, offsetDx: 18, offsetDy: 18, edge: 12 });
  // bars field
  if (pr.bars) bars(ctx, A(lt, 0.5, 1.1, 'quintOut'), { x: portrait ? 72 : W * 0.58, y: portrait ? 1240 : H - 330, w: portrait ? W - 144 : W * 0.36, h: portrait ? 150 : 190, values: pr.bars, color: rgba(accent, 0.85), top: text, gap: 0.36, highlight: pr.highlight == null ? -1 : pr.highlight, highlightColor: text });
  // copy
  const L = LAY(env);
  kicker(ctx, A(lt, 0.1, 0.5), { text: pr.kicker || 'VALUATION', x: L.titleX, y: portrait ? 300 : 180, size: 30, color: accent, tracking: 4 });
  counter(ctx, A(lt, 0.35, 1.5, 'expoOut'), { x: L.titleX, y: portrait ? 560 : 520, from: pr.from == null ? 0 : pr.from, to: pr.value, size: portrait ? 270 : 340, maxW: portrait ? W - 144 : (pr.maxW || 760), color: text, prefix: pr.prefix || '', suffix: pr.suffix || '', font: 'display', sep: pr.sep !== false });
  if (pr.sub) paragraph(ctx, A(lt, 1.2, 0.8), { text: pr.sub, x: L.titleX, y: portrait ? 640 : 620, w: portrait ? W - 160 : 620, size: portrait ? 44 : 42, color: rgba(text, 0.88), weight: '500', stagger: 0.12 });
  if (pr.note) kicker(ctx, A(lt, 1.7, 0.6), { text: pr.note, x: L.titleX, y: portrait ? H - env.fmt.safe.bottom - 24 : H - 120, size: 26, color: rgba(text, 0.65), weight: '400', tracking: 1 });
}

/* =========================================================
   5) CHOKEPOINT — stylised map, route arrows, pins
   ========================================================= */
function mapRoute(ctx, lt, scene, env) {
  const { W, H, portrait } = env, pr = scene.props || {}, th = pr.theme || {};
  const accent = P(th.accent || 'orange'), ink = P(th.ink || 'ink'), water = P(th.bg || 'blueDeep'), land = P(th.land || 'ink');
  bg(ctx, env, { fill: water, seed: 51, blotch: 0.7, speck: 0.3, edge: 0.5 });
  // water grid + flow lines
  MM.grid(ctx, { x: 0, y: 0, w: W, h: H, cell: 96, color: P('frost'), alpha: 0.07, width: 1.5 });
  // halftone sea texture (pre-rendered once, then stamped per frame)
  const sea = MM.halftoneImage(W, H, { cell: 26, color: P('frost'), alpha: 0.12, radiusFn: MM.HALFTONE.stripes(5), key: `sea-${W}x${H}` });
  ctx.save(); ctx.globalAlpha = 1; ctx.drawImage(sea, 0, 0); ctx.restore();
  // two abstract coastlines (organic blobs)
  const landW = portrait ? W * 0.4 : W * 0.3;
  blob(ctx, A(lt, 0.05, 0.9, 'quintOut'), { x: -landW * 0.35, y: portrait ? -40 : -80, w: landW, h: portrait ? H * 0.52 : H * 0.86, color: land, seed: 61, points: 26, wobble: 0.09, rot: 0.1 });
  blob(ctx, A(lt, 0.15, 0.9, 'quintOut'), { x: portrait ? W - landW * 0.62 : W - landW * 0.66, y: portrait ? H * 0.52 : H * 0.18, w: landW, h: portrait ? H * 0.5 : H * 0.8, color: shade(land, -0.1), seed: 62, points: 26, wobble: 0.1, rot: -0.15 });
  // contour light on land (cached)
  const edgeW = portrait ? Math.round(landW * 0.6) : Math.round(landW * 0.55);
  const landHalo = MM.halftoneImage(edgeW, H, { cell: 16, color: P('frost'), alpha: 0.16, radiusFn: MM.HALFTONE.fadeRight, key: `halo-${edgeW}x${H}` });
  ctx.save(); ctx.drawImage(landHalo, 0, 0); ctx.restore();
  // channel (the strait) as a bright glowing path
  const chY = portrait ? H * 0.46 : H * 0.56;
  const pts = portrait
    ? [[W * 0.12, H * 0.36], [W * 0.4, chY - 60], [W * 0.62, chY + 40], [W * 0.86, H * 0.55]]
    : [[W * 0.16, H * 0.38], [W * 0.34, H * 0.5], [W * 0.52, H * 0.44], [W * 0.72, H * 0.58], [W * 0.9, H * 0.5]];
  ctx.save();
  ctx.strokeStyle = rgba(accent, 0.28); ctx.lineWidth = 40; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  MM.strokePts(ctx, pts);
  ctx.restore();
  arrow(ctx, A(lt, 0.5, 1.2, 'cubicInOut'), { pts, color: accent, width: 10, head: 66 });
  // second thinner route
  const pts2 = pts.map(([x, y]) => [x, y + (portrait ? 120 : 90)]);
  arrow(ctx, A(lt, 0.9, 1.1, 'cubicInOut'), { pts: pts2, color: rgba(P('frost'), 0.75), width: 5, head: 40 });
  // pins + labels
  const pins = pr.pins || [
    { at: 0.3, label: 'Input 1', sub: '18% of world supply' },
    { at: 0.68, label: 'Chokepoint', sub: 'Strait · 33 km wide' },
    { at: 0.86, label: 'Output', sub: 'Asia markets' },
  ];
  const sampleAt = (p) => {
    // point along pts
    let total = 0; const segs = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); total += d; }
    let need = total * p;
    for (let i = 0; i < segs.length; i++) {
      if (need <= segs[i]) { const t = need / segs[i]; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; }
      need -= segs[i];
    }
    return pts[pts.length - 1];
  };
  pins.forEach((pin, i) => {
    const k = A(lt, 1.0 + i * 0.25, 0.6, 'backOut');
    if (k <= 0) return;
    const [px, py] = Array.isArray(pin.at) ? pin.at : sampleAt(pin.at);
    const pul = 0.5 + 0.5 * Math.sin(lt * 3 + i);
    ctx.save();
    ctx.globalAlpha = clamp(k * 1.5);
    ctx.strokeStyle = accent; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(px, py, 34 + pul * 26, 0, TAU); ctx.stroke();
    ctx.fillStyle = P('paperLight'); ctx.beginPath(); ctx.arc(px, py, 18, 0, TAU); ctx.fill();
    ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(px, py, 9, 0, TAU); ctx.fill();
    // label chip (width measured from the real text so nothing clips)
    ctx.font = `700 30px ${MM.FONT_STACK.cond}`;
    const wLab = ctx.measureText(pin.label.toUpperCase()).width;
    ctx.font = `600 20px ${MM.FONT_STACK.mono}`;
    const wSub = pin.sub ? ctx.measureText(pin.sub).width : 0;
    const cw2 = Math.max(wLab, wSub) + 44, lh = pin.sub ? 104 : 62;
    const dir = px > W * 0.62 ? -1 : 1;
    const below = i % 2 === 1;
    const lx = clamp(px + dir * 46 - (dir < 0 ? cw2 : 0), 30, W - cw2 - 30), ly = below ? py + 64 : py - lh - 58;
    ctx.fillStyle = P('paperLight');
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(lx, ly, cw2, lh, 8); else ctx.rect(lx, ly, cw2, lh); ctx.fill();
    ctx.fillStyle = ink; ctx.font = `700 30px ${MM.FONT_STACK.cond}`; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
    ctx.fillText(pin.label.toUpperCase(), lx + 18, ly + 12);
    if (pin.sub) { ctx.fillStyle = rgba(ink, 0.7); ctx.font = `600 20px ${MM.FONT_STACK.mono}`; ctx.fillText(pin.sub, lx + 18, ly + 56); }
    ctx.restore();
  });
  // title block
  const L = LAY(env);
  kicker(ctx, A(lt, 0.1, 0.5), { text: pr.kicker || 'ONE STRAIT · ONE RISK', x: L.titleX, y: portrait ? 290 : 130, size: 30, color: accent, bg: rgba(P('paperLight'), 0.08), tracking: 3 });
  title(ctx, A(lt, 0.2, 0.9), { text: pr.title || 'THE CHOKEPOINT', x: L.titleX, y: portrait ? 340 : 174, size: portrait ? 150 : 136, font: 'display', mode: 'maskUp', color: P('paperLight'), maxW: W - 160, lineHeight: 0.94 });
  if (pr.legend) {
    pr.legend.forEach((s, i) => {
      const k = A(lt, 1.9 + i * 0.12, 0.5);
      if (k <= 0) return;
      ctx.save(); ctx.globalAlpha *= k;
      ctx.fillStyle = rgba(P('paperLight'), 0.1); ctx.fillRect(L.titleX, (portrait ? H - env.fmt.safe.bottom - 130 : H - 170) + i * 56, 420, 42);
      ctx.fillStyle = P('paperLight'); ctx.font = `600 26px ${MM.FONT_STACK.mono}`; ctx.textBaseline = 'middle';
      ctx.fillText(s, L.titleX + 14, (portrait ? H - env.fmt.safe.bottom - 130 : H - 170) + i * 56 + 22);
      ctx.restore();
    });
  }
}

/* =========================================================
   6) HEADLINE — newspaper type with marker highlight
   ========================================================= */
function headline(ctx, lt, scene, env) {
  const { W, H, portrait } = env, pr = scene.props || {}, th = pr.theme || {};
  const ink = P(th.ink || 'ink'), accent = P(th.accent || 'red');
  bg(ctx, env, { fill: th.bg || 'bone', seed: 71, blotch: 0.55, speck: 0.6, grid: { cell: 44, color: 'ink', alpha: 0.05, width: 1.4, type: 'dot' } });
  const L = LAY(env);
  const lines = (pr.headline || 'THE HEADLINE\nCHANGES TODAY').split('\n');
  const size = pr.size || (portrait ? 104 : 118);
  const tx = L.titleX, ty = portrait ? 360 : 260;
  stamp(ctx, A(lt, 0.1, 0.5, 'backOut'), { text: pr.date || 'OCT 27, 2022', x: tx, y: ty, size: 30, bg: accent, color: P('paperLight') });
  kicker(ctx, A(lt, 0.2, 0.5), { text: pr.kicker || 'THE NEW YORK FILE', x: tx + 250, y: ty, size: 26, color: rgba(ink, 0.65), tracking: 2 });
  // marker behind highlighted line
  const hl = pr.highlight == null ? 1 : pr.highlight;
  ctx.save(); ctx.font = `400 ${size - 16}px ${MM.FONT_STACK.head}`;
  const wHl = ctx.measureText(lines[hl] || lines[0]).width; ctx.restore();
  marker(ctx, A(lt, 0.75, 0.55, 'quintOut'), { x: tx - 6, y: ty + 96 + hl * size * 1.02 + size * 0.08, w: Math.min(wHl + 46, W - tx - 110), h: size * 0.62, color: P(th.marker || 'yellow'), skew: -0.08 });
  title(ctx, A(lt, 0.22, 1.0), { text: lines.join('\n'), x: tx, y: ty + 76, size, font: 'head', mode: 'maskUp', color: ink, lineHeight: 1.02, perLine: 0.16, maxW: W - tx - 110 });
  const after = ty + 76 + lines.length * size * 1.02 + 24;
  if (pr.body) paragraph(ctx, A(lt, 1.0, 0.9), { text: pr.body, x: tx, y: after + 50, w: portrait ? W - tx - 110 : W * 0.56, size: portrait ? 40 : 38, color: rgba(ink, 0.86), weight: '500', stagger: 0.12 });
  if (pr.source) kicker(ctx, A(lt, 1.5, 0.5), { text: pr.source, x: tx, y: after + (portrait ? 250 : 330), size: 26, color: rgba(ink, 0.6), weight: '400', font: 'type', tracking: 0 });
  if (pr.sticker) {
    const sx = portrait ? W * 0.62 : W * 0.79, sy = portrait ? H * 0.73 : H * 0.62, ss = portrait ? 470 : 600;
    blob(ctx, A(lt, 0.5, 0.8, 'quintOut'), { x: sx - ss * 0.5, y: sy - ss * 0.5, w: ss, h: ss, color: rgba(accent, 0.16), seed: 73, wobble: 0.08 });
    sticker(ctx, A(lt, 0.45, 0.95, 'bounceOut'), { x: sx, y: sy + Math.sin(lt * 1.3) * 6, s: ss, kind: pr.sticker, color: ink, rot: 0.04, offset: accent, offsetDx: 26, offsetDy: 24, edge: 16 });
    doodle(ctx, A(lt, 1.2, 0.7), { type: 'hook', x: sx - ss * 0.82, y: sy + 30, s: 80, color: accent, rot: 0.7, width: 6 });
  }
}

/* =========================================================
   7) TRIO — three supporting ideas in a row
   ========================================================= */
function trio(ctx, lt, scene, env) {
  const { W, H, portrait } = env, pr = scene.props || {}, th = pr.theme || {};
  const ink = P(th.ink || 'ink');
  bg(ctx, env, { fill: th.bg || 'paper', seed: 81, blotch: 0.45, speck: 0.5, grid: { cell: 64, color: 'ink', alpha: 0.07, width: 1.5 } });
  const L = LAY(env);
  title(ctx, A(lt, 0.05, 0.8), { text: pr.title || 'THREE FORCES', x: L.titleX, y: portrait ? 300 : 110, size: portrait ? 168 : 150, font: 'display', mode: 'slam', color: ink, maxW: W - 160, lineHeight: 0.92 });
  const items = pr.items || [];
  items.forEach((it, i) => {
    const n = items.length;
    const at = 0.35 + i * 0.28;
    const col = P(it.color || 'red');
    let x, y, s;
    if (portrait) { x = W * 0.3; y = 720 + i * 310; s = 230; }
    else { x = (W / (n + 1)) * (i + 1) + (i - (n - 1) / 2) * 20; y = 585; s = 310; }
    blob(ctx, A(lt, at, 0.7, 'quintOut'), { x: x - s * 0.62, y: y - s * 0.62, w: s * 1.24, h: s * 1.24, color: rgba(col, 0.9), seed: 90 + i, wobble: 0.1, points: 14 });
    sticker(ctx, A(lt, at + 0.08, 0.85, 'bounceOut'), { x, y: y + Math.sin(lt * 1.5 + i) * 5, s: s * 0.92, kind: it.sticker || ['bust', 'monitor', 'rocket'][i % 3], color: ink, rot: it.rot || 0, offset: P('paperLight'), offsetDx: 14, offsetDy: 14, edge: 12 });
    if (portrait) {
      title(ctx, A(lt, at + 0.2, 0.6), { text: (it.label || '').toUpperCase(), x: W - 90, y: y - 96, size: 82, font: 'display', color: ink, align: 'right', mode: 'maskUp' });
      if (it.sub) paragraph(ctx, A(lt, at + 0.3, 0.6), { text: it.sub, x: W - 90 - 460, y: y - 10, w: 460, size: 34, color: rgba(ink, 0.75), weight: '500', align: 'right', stagger: 0.1 });
    } else {
      const lb = y + s * 0.66 + 84;
      title(ctx, A(lt, at + 0.2, 0.6), { text: (it.label || '').toUpperCase(), x, y: lb - 62, size: 78, font: 'display', color: ink, align: 'center', mode: 'maskUp' });
      if (it.sub) paragraph(ctx, A(lt, at + 0.3, 0.6), { text: it.sub, x: x - 250, y: lb + 58, w: 500, size: 30, color: rgba(ink, 0.72), weight: '500', align: 'center', stagger: 0.1 });
    }
  });
}

/* =========================================================
   8) OUTRO — brand lock-up + call to action
   ========================================================= */
function outro(ctx, lt, scene, env) {
  const { W, H, portrait } = env, pr = scene.props || {}, th = pr.theme || {};
  const accent = P(th.accent || 'red'), ink = P(th.ink || 'ink'), text = P(th.text || 'paperLight');
  bg(ctx, env, { fill: th.bg || 'ink', seed: 91, blotch: 0.8, speck: 0.4, edge: 0.45, grid: { cell: 84, color: text, alpha: 0.05, width: 1.5 } });
  const cx = W / 2, cy = portrait ? H * 0.4 : H * 0.4;
  rings(ctx, A(lt, 0.1, 1.0, 'quintOut'), { cx, cy, r: portrait ? 220 : 220, n: 3, gap: 64, color: rgba(accent, 0.95) });
  sticker(ctx, A(lt, 0.25, 0.9, 'bounceOut'), { x: cx, y: cy + Math.sin(lt * 1.5) * 6, s: portrait ? 340 : 340, kind: pr.sticker || 'chip', color: P(pr.stickerColor || 'paperLight'), offset: accent, offsetDx: 18, offsetDy: 18, edge: 12 });
  const tSize = portrait ? 156 : 180, tY = portrait ? H * 0.555 : H * 0.57;
  title(ctx, A(lt, 0.45, 0.9), { text: pr.title || 'MUSK MOTION', x: cx, y: tY, size: tSize, font: 'display', mode: 'slam', color: text, align: 'center', maxW: W - 160, lineHeight: 0.94 });
  const tBase = tY + tSize * 0.94 * 0.78;
  if (pr.tagline) kicker(ctx, A(lt, 0.8, 0.6), { text: pr.tagline, x: cx, y: tBase + 58, size: portrait ? 32 : 32, color: P(th.tagline || th.accent || 'red'), align: 'center', tracking: 4 });
  if (pr.cta) chip(ctx, A(lt, 1.05, 0.6, 'quintOut'), { x: cx - 230, y: portrait ? H - env.fmt.safe.bottom - 110 : H - 200, w: 460, h: 84, label: pr.cta, fill: accent, color: ink, size: 34, arrow: true, from: [0, 60] });
}

const lib = { hook, crash, scale, bigNumber, mapRoute, headline, trio, outro, _blank() {} };
module.exports = lib;
