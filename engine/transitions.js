/* Musk Motion Engine — scene transitions. A and B are draw callbacks(ctx). p = 0..1 */
(function (g) {
  const MM = g.MM;
  const { clamp, ease, lerp, rgba, rng, TAU, PALETTE: C } = MM;

  function layer(ctx, W, H, fn) { ctx.save(); fn(ctx); ctx.restore(); }

  const TRANSITIONS = {
    cut(ctx, p, A, B) { (p < 0.5 ? A : B)(ctx); },

    /* fast horizontal whip with motion streaks (the classic reel cut) */
    whip(ctx, p, A, B, W, H) {
      const k = ease('quintOut', p);
      ctx.save();
      ctx.fillStyle = '#141414'; ctx.fillRect(0, 0, W, H);
      layer(ctx, W, H, (c) => { c.translate(-W * k * 1.02, 0); A(c); });
      layer(ctx, W, H, (c) => { c.translate(W * (1 - k) * 1.02, 0); B(c); });
      ctx.globalAlpha = (1 - Math.abs(p - 0.5) * 2) * 0.5;
      const r = rng(11);
      for (let i = 0; i < 22; i++) {
        const y = r() * H, w = W * (0.25 + r() * 0.5), h = 4 + r() * 22;
        ctx.fillStyle = i % 3 ? 'rgba(255,255,255,0.75)' : rgba(C.yellow, 0.9);
        ctx.fillRect(r() * W - w / 2, y, w, h);
      }
      ctx.restore();
    },

    /* vertical whip (good for 9:16 reels) */
    whipUp(ctx, p, A, B, W, H) {
      const k = ease('quintOut', p);
      ctx.save();
      ctx.fillStyle = '#141414'; ctx.fillRect(0, 0, W, H);
      layer(ctx, W, H, (c) => { c.translate(0, -H * k * 1.02); A(c); });
      layer(ctx, W, H, (c) => { c.translate(0, H * (1 - k) * 1.02); B(c); });
      ctx.globalAlpha = (1 - Math.abs(p - 0.5) * 2) * 0.45;
      const r = rng(13);
      for (let i = 0; i < 18; i++) {
        const x = r() * W, h = H * (0.2 + r() * 0.5), w = 4 + r() * 18;
        ctx.fillStyle = i % 3 ? 'rgba(255,255,255,0.7)' : rgba(C.yellow, 0.85);
        ctx.fillRect(x, r() * H - h / 2, w, h);
      }
      ctx.restore();
    },

    /* diagonal torn-paper wipe: new scene revealed behind a ragged edge */
    paperWipe(ctx, p, A, B, W, H) {
      const k = ease('quintInOut', p);
      A(ctx);
      const edge = lerp(-0.15 * W, 1.18 * W, k);
      const r = rng(21);
      const steps = 16;
      const edgePts = [];
      for (let i = 0; i <= steps; i++) {
        const yy = (H * i) / steps;
        edgePts.push([edge - (yy / H) * H * 0.35 + (r() - 0.5) * 70, yy]);
      }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(edgePts[0][0] + H * 0.35, -10);
      edgePts.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.lineTo(W + 20, H + 20); ctx.lineTo(W + 20, -10); ctx.closePath();
      ctx.clip();
      B(ctx);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = 'rgba(20,16,10,0.35)'; ctx.lineWidth = 10; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(edgePts[0][0] + 12, -10);
      edgePts.forEach(([x, y]) => ctx.lineTo(x + 12, y));
      ctx.stroke();
      ctx.restore();
    },

    /* circular iris opening on a point of interest */
    iris(ctx, p, A, B, W, H, opt = {}) {
      const k = ease('cubicInOut', p);
      A(ctx);
      const cx = opt.cx == null ? W / 2 : opt.cx, cy = opt.cy == null ? H / 2 : opt.cy;
      const maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 40;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, maxR * k, 0, TAU); ctx.clip();
      B(ctx);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = opt.ring || C.yellow; ctx.lineWidth = 18;
      ctx.beginPath(); ctx.arc(cx, cy, maxR * k, 0, TAU); ctx.stroke();
      ctx.restore();
    },

    /* punch-in zoom: old pushes toward the viewer, new snaps out of the lens */
    zoomPunch(ctx, p, A, B, W, H) {
      const k = ease('cubicOut', p);
      if (p < 0.5) {
        ctx.save();
        const s = 1 + k * 0.55; ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2);
        ctx.globalAlpha = 1 - k * 1.4; A(ctx);
        ctx.restore();
      } else {
        ctx.save();
        const s = lerp(1.4, 1, ease('quintOut', (p - 0.5) * 2)); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2);
        B(ctx);
        ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - Math.abs(p - 0.5) * 5) * 0.85;
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    },

    /* hard cut with colour flash and 6 frames of shake */
    flash(ctx, p, A, B, W, H) {
      if (p < 0.5) { A(ctx); } else { B(ctx); }
      const a = Math.max(0, 1 - Math.abs(p - 0.5) * 6);
      if (a > 0) {
        ctx.save();
        const sh = (a * 18) * Math.sin(p * 90);
        ctx.translate(sh, sh * 0.5);
        ctx.globalAlpha = a * 0.9;
        ctx.fillStyle = '#FAF7F2'; ctx.fillRect(-40, -40, W + 80, H + 80);
        ctx.restore();
      }
    },

    /* grid of tiles flipping over to the new scene (data / mosaic cut) */
    gridWipe(ctx, p, A, B, W, H) {
      const cols = 6, rows = 4, k = ease('cubicInOut', p);
      A(ctx);
      for (let ry = 0; ry < rows; ry++) for (let cx = 0; cx < cols; cx++) {
        const order = (ry + cx) / (rows + cols - 2);
        const kk = clamp((k - order * 0.55) / 0.45);
        if (kk <= 0) continue;
        const tw = W / cols, th = H / rows;
        ctx.save();
        ctx.beginPath(); ctx.rect(cx * tw, ry * th, tw + 1, th + 1); ctx.clip();
        ctx.translate(cx * tw + tw / 2, ry * th + th / 2);
        const s = lerp(0.01, 1, ease('quintOut', kk));
        ctx.scale(1, s);
        ctx.translate(-cx * tw - tw / 2, -ry * th - th / 2);
        B(ctx);
        ctx.restore();
      }
    },

    /* upward slide of paper sheets */
    slideUp(ctx, p, A, B, W, H) {
      const k = ease('quintOut', p);
      layer(ctx, W, H, (c) => { c.translate(0, -H * k * 0.5); c.globalAlpha = 1 - k; A(c); });
      layer(ctx, W, H, (c) => { c.translate(0, H * (1 - k)); B(c); });
    },
  };

  function applyTransition(ctx, kind, p, A, B, W, H, opt = {}) {
    const fn = TRANSITIONS[kind] || TRANSITIONS.cut;
    fn(ctx, clamp(p), A, B, W, H, opt);
  }

  MM.TRANSITIONS = TRANSITIONS;
  MM.applyTransition = applyTransition;
  if (typeof module !== 'undefined' && module.exports) module.exports = MM;
})(typeof globalThis !== 'undefined' ? globalThis : this);
