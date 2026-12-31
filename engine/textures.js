/* Musk Motion Engine — textures: paper, grain, halftone, grids, vignette.
   All deterministic and cached, so a frame can be re-rendered identically. */
(function (g) {
  const MM = g.MM;
  const { clamp, rgba, TAU, rng } = MM;
  const cache = new Map();

  function makeCanvas(w, h) {
    if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
    if (g.createCanvas) return g.createCanvas(w, h); // @napi-rs/canvas exposes createCanvas
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }
  function cached(key, build) {
    if (!cache.has(key)) cache.set(key, build());
    return cache.get(key);
  }
  function clearCache() { cache.clear(); }

  /* ---------- paper: flat colour + soft blotches + fibre speckle (painted once, stamped per frame) ---------- */
  function paper(ctx, cfg = {}) {
    const { w, h, fill = MM.PALETTE.paper, seed = 7, blotch = 0.5, speck = 0.5, edge = 0.25 } = cfg;
    const img = cached(`paper:${w}x${h}:${fill}:${seed}:${blotch}:${speck}:${edge}`, () => {
      const c = makeCanvas(w, h);
      paintPaper(c.getContext('2d'), cfg);
      return c;
    });
    ctx.drawImage(img, 0, 0);
  }
  function paintPaper(ctx, cfg = {}) {
    const { w, h, fill = MM.PALETTE.paper, seed = 7, blotch = 0.5, speck = 0.5, edge = 0.25 } = cfg;
    ctx.save();
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, w, h);
    const r = rng(seed);
    for (let i = 0; i < 7; i++) {
      const x = r() * w, y = r() * h, rad = (0.25 + r() * 0.45) * Math.max(w, h);
      const gr = ctx.createRadialGradient(x, y, 0, x, y, rad);
      const dark = r() > 0.5;
      gr.addColorStop(0, dark ? rgba('#6b6152', 0.10 * blotch * r()) : rgba('#ffffff', 0.16 * blotch * r()));
      gr.addColorStop(1, rgba(dark ? '#6b6152' : '#ffffff', 0));
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, w, h);
    }
    if (speck > 0) {
      const tex = cached(`speck:${seed}:${Math.round(speck * 100)}`, () => {
        const c = makeCanvas(256, 256), x = c.getContext('2d');
        const rr = rng(seed * 31 + 5);
        for (let i = 0; i < 9000; i++) {
          const a = rr();
          x.fillStyle = a > 0.5 ? `rgba(20,18,14,${0.05 + rr() * 0.11})` : `rgba(255,252,244,${0.05 + rr() * 0.12})`;
          const s = rr() < 0.85 ? 1 : 2;
          x.fillRect(rr() * 256, rr() * 256, s, s);
        }
        return c;
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = ctx.createPattern(tex, 'repeat');
      ctx.fillRect(0, 0, w, h);
    }
    if (edge > 0) {
      const gr = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.78);
      gr.addColorStop(0, 'rgba(0,0,0,0)');
      gr.addColorStop(1, `rgba(40,32,20,${0.20 * edge})`);
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  /* ---------- film grain (animated by frame index) ---------- */
  function grain(ctx, cfg = {}) {
    const { w, h, amount = 0.09, frame = 0, scale = 1 } = cfg;
    if (amount <= 0) return;
    const idx = ((frame % 28) + 28) % 28;
    const tex = cached(`grain:${idx}`, () => {
      const c = makeCanvas(256, 256), x = c.getContext('2d');
      const rr = rng(900 + idx * 13);
      const img = x.createImageData(256, 256);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = rr() > 0.5 ? 255 : 0;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = rr() * 255;
      }
      x.putImageData(img, 0, 0);
      return c;
    });
    ctx.save();
    ctx.globalAlpha = amount;
    ctx.globalCompositeOperation = 'overlay';
    const rot = ((idx * 37) % 360) * (Math.PI / 180) * 0.02;
    for (const sy of [1, -1]) {
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(rot * sy);
      ctx.scale(scale, sy * scale);
      ctx.fillStyle = ctx.createPattern(tex, 'repeat');
      ctx.fillRect(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8);
      ctx.restore();
    }
    ctx.restore();
  }

  function vignette(ctx, cfg = {}) {
    const { w, h, strength = 0.28 } = cfg;
    const gr = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.38, w / 2, h / 2, Math.max(w, h) * 0.72);
    gr.addColorStop(0, 'rgba(0,0,0,0)');
    gr.addColorStop(1, `rgba(8,6,4,${strength})`);
    ctx.save();
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  /* ---------- grids: line / graph / dot ---------- */
  function grid(ctx, cfg = {}) {
    const {
      x = 0, y = 0, w, h, cell = 48, color = MM.PALETTE.ink,
      alpha = 0.14, width = 1.5, type = 'line', offsetX = 0, offsetY = 0,
    } = cfg;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.strokeStyle = rgba(color, alpha);
    ctx.fillStyle = rgba(color, alpha);
    ctx.lineWidth = width;
    const ox = x - (((offsetX % cell) + cell) % cell);
    const oy = y - (((offsetY % cell) + cell) % cell);
    if (type === 'line' || type === 'graph') {
      ctx.beginPath();
      for (let px = ox; px <= x + w + cell; px += cell) { ctx.moveTo(px, y); ctx.lineTo(px, y + h); }
      for (let py = oy; py <= y + h + cell; py += cell) { ctx.moveTo(x, py); ctx.lineTo(x + w, py); }
      ctx.stroke();
    } else if (type === 'dot') {
      for (let py = oy; py <= y + h + cell; py += cell)
        for (let px = ox; px <= x + w + cell; px += cell) {
          ctx.beginPath();
          ctx.arc(px, py, width, 0, TAU);
          ctx.fill();
        }
    }
    ctx.restore();
  }

  /* ---------- halftone: dots whose radius follows radiusFn(u,v) ---------- */
  function halftone(ctx, cfg = {}) {
    const {
      x, y, w, h, cell = 12, color = MM.PALETTE.ink, alpha = 1,
      radiusFn = () => 0.35, angle = 0, shape = 'dot', clipPath = null,
    } = cfg;
    ctx.save();
    if (clipPath) { clipPath(ctx); ctx.clip(); }
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = color;
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(angle);
    const diag = Math.hypot(w, h) / 2 + cell;
    for (let py = -diag; py <= diag; py += cell) {
      for (let px = -diag; px <= diag; px += cell) {
        const u = (px + w / 2) / w, v = (py + h / 2) / h;
        if (u < -0.02 || u > 1.02 || v < -0.02 || v > 1.02) continue;
        const k = clamp(radiusFn(clamp(u), clamp(v)));
        const r = k * cell * 0.62;
        if (r < 0.35) continue;
        if (shape === 'square') {
          ctx.fillRect(px - r, py - r, r * 2, r * 2);
        } else if (shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(px, py - r); ctx.lineTo(px + r, py); ctx.lineTo(px, py + r); ctx.lineTo(px - r, py);
          ctx.closePath(); ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, r, 0, TAU);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }
  /** pre-rendered halftone layer (cached by `key`): draw it with ctx.drawImage */
  function halftoneImage(w, h, cfg = {}) {
    const { key = Math.random(), ...rest } = cfg;
    const img = cached(`ht:${w}x${h}:${key}`, () => {
      const c = makeCanvas(w, h);
      const x = c.getContext('2d');
      halftone(x, Object.assign({ x: 0, y: 0, w, h }, rest));
      return c;
    });
    return img;
  }
  const HALFTONE = {
    fadeRight: (u) => 1 - u,
    fadeLeft: (u) => u,
    fadeDown: (v) => 1 - v,
    fadeUp: (v) => v,
    radial: (cx = 0.5, cy = 0.5) => (u, v) => clamp(1 - Math.hypot(u - cx, v - cy) * 1.6),
    band: (c = 0.5, s = 3) => (u, v) => clamp(Math.cos((v - c) * Math.PI * s) * 0.5 + 0.5),
    stripes: (n = 3) => (u, v) => clamp(Math.sin(u * Math.PI * n * 2) * 0.5 + 0.55),
    flat: (k = 0.4) => () => k,
  };

  /* ---------- diagonal light streak (motion accent) ---------- */
  function streak(ctx, cfg = {}) {
    const { x, y, w, h, color = '#ffffff', alpha = 0.5, progress = 1 } = cfg;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const p = clamp(progress);
    ctx.moveTo(x + w * p, y);
    ctx.lineTo(x + w * p + w * 0.22, y);
    ctx.lineTo(x + w * p - w * 0.1, y + h);
    ctx.lineTo(x + w * p - w * 0.32, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  Object.assign(MM, { makeCanvas, cached, clearCache, paper, paintPaper, grain, vignette, grid, halftone, halftoneImage, HALFTONE, streak });
  if (typeof module !== 'undefined' && module.exports) module.exports = MM;
})(typeof globalThis !== 'undefined' ? globalThis : this);
