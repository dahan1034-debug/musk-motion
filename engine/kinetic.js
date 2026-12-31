/* Musk Motion Engine — kinetic typography + numeric counters. */
(function (g) {
  const MM = g.MM;
  const { clamp, lerp, ease, TAU, PALETTE: C, FONT_STACK: F } = MM;

  function fontStr(size, font = 'display', weight = '400') {
    const stack = F[font] || F.display;
    return `${weight} ${size}px ${stack}`;
  }
  function fitSize(ctx, text, maxW, size, font, weight) {
    ctx.font = fontStr(size, font, weight);
    const w = ctx.measureText(text).width;
    return w > maxW ? size * (maxW / w) : size;
  }

  /** draw one line with manual tracking */
  function drawLine(ctx, text, x, y, tracking = 0, align = 'left') {
    if (!tracking) { ctx.textAlign = align; ctx.fillText(text, x, y); return; }
    const chars = [...text];
    let total = 0;
    const ws = chars.map((ch) => { const w = ctx.measureText(ch).width; total += w + tracking; return w; });
    total -= tracking;
    let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    chars.forEach((ch, i) => { ctx.fillText(ch, cx, y); cx += ws[i] + tracking; });
    ctx.textAlign = prevAlign;
  }

  /**
   * Kinetic title. p = raw 0..1.
   * mode: 'slam' | 'maskUp' | 'fall' | 'pop' | 'type' | 'wipe' | 'track'
   */
  function title(ctx, p, cfg = {}) {
    const {
      text, x, y, size = 220, color = C.red, font = 'display', align = 'left', lineHeight = 0.92,
      tracking = 0, mode = 'slam', enter = 'quintOut', weight = '400', shadow = false, maxW = null, stroke = null,
      perLine = null, underline = null,
    } = cfg;
    const lines = Array.isArray(text) ? text : String(text).split('\n');
    ctx.save();
    ctx.fillStyle = color;
    ctx.textBaseline = 'alphabetic';
    if (shadow) { ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 10; }
    lines.forEach((ln, i) => {
      const s = maxW ? fitSize(ctx, ln, maxW, size, font, weight) : size;
      const lp = clamp((p - i * (perLine == null ? 0.14 : perLine)) / 0.55);
      if (lp <= 0) return;
      ctx.font = fontStr(s, font, weight);
      const baseY = y + s * lineHeight * 0.78 + i * s * lineHeight;
      ctx.save();
      if (mode === 'maskUp') {
        const k = ease(enter, clamp(lp / 0.8));
        ctx.beginPath();
        ctx.rect(0, baseY - s * 1.05, ctx.canvas ? ctx.canvas.width : 4000, s * 1.3);
        ctx.clip();
        ctx.globalAlpha *= clamp(lp * 2.4);
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = Math.max(3, s * 0.02); ctx.lineJoin = 'round'; ctx.strokeText(ln, x, baseY + s * 1.05 * (1 - k)); }
        drawLine(ctx, ln, x, baseY + s * 1.05 * (1 - k), tracking, align);
      } else if (mode === 'fall') {
        const k = ease(enter, clamp(lp / 0.8));
        ctx.beginPath();
        ctx.rect(0, baseY - s * 1.02, ctx.canvas ? ctx.canvas.width : 4000, s * 1.28);
        ctx.clip();
        ctx.globalAlpha *= clamp(lp * 2.4);
        drawLine(ctx, ln, x, baseY - s * 1.02 * (1 - k), tracking, align);
      } else if (mode === 'slam') {
        const k = ease('punch', clamp(lp / 0.55));
        ctx.globalAlpha *= clamp(lp * 2.6);
        ctx.translate(x, baseY);
        ctx.rotate((1 - clamp(lp * 1.8)) * -0.035);
        ctx.scale(lerp(1.55, 1, k), lerp(1.55, 1, k));
        const tw = ctx.measureText(ln).width;
        const ox = align === 'center' ? -tw / 2 : align === 'right' ? -tw : 0;
        ctx.translate(ox, 0);
        drawLine(ctx, ln, 0, 0, tracking, 'left');
      } else if (mode === 'pop') {
        const words = ln.split(' ');
        ctx.font = fontStr(s, font, weight);
        const widths = words.map((w) => ctx.measureText(w).width);
        const sp = ctx.measureText(' ').width;
        const total = widths.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
        let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
        words.forEach((wd, wi) => {
          const k = ease('backOut', clamp((lp - wi * 0.1) / 0.45));
          if (k > 0) {
            ctx.save();
            ctx.globalAlpha *= clamp(k * 1.6);
            ctx.translate(cx + widths[wi] / 2, baseY);
            ctx.scale(lerp(0.4, 1, k), lerp(0.4, 1, k));
            ctx.textAlign = 'center';
            ctx.fillText(wd, 0, 0);
            ctx.restore();
          }
          cx += widths[wi] + sp;
        });
      } else if (mode === 'type') {
        const chars = [...ln];
        const n = Math.ceil(chars.length * clamp(lp));
        ctx.textAlign = align;
        ctx.fillText(chars.slice(0, n).join(''), x, baseY);
        if (lp < 1 && Math.floor(lp * 12) % 2 === 0) {
          const w = ctx.measureText(chars.slice(0, n).join('')).width;
          const cx = align === 'center' ? x + w / 2 + 8 : x + w + 8;
          ctx.fillRect(cx, baseY - s * 0.8, s * 0.09, s * 0.86);
        }
      } else if (mode === 'wipe') {
        const k = ease(enter, clamp(lp / 0.7));
        const tw = ctx.measureText(ln).width + 20;
        const sx = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
        ctx.beginPath();
        ctx.rect(sx - 10, baseY - s * 1.0, (tw + 20) * k, s * 1.3);
        ctx.clip();
        drawLine(ctx, ln, x, baseY, tracking, align);
      } else {
        const k = ease(enter, clamp(lp));
        ctx.globalAlpha *= clamp(k * 1.3);
        drawLine(ctx, ln, x, baseY, lerp(s * 0.12, tracking, k), align);
      }
      if (underline && i === lines.length - 1) {
        const k = ease(enter, clamp((lp - 0.4) / 0.5));
        ctx.fillStyle = underline;
        const tw = ctx.measureText(ln).width;
        const sx = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
        ctx.fillRect(sx, baseY + s * 0.1, tw * k, s * 0.08);
      }
      ctx.restore();
    });
    ctx.restore();
    return lines.length * size * lineHeight;
  }

  /** small mono kicker with optional background */
  function kicker(ctx, p, cfg = {}) {
    const { text = 'CASE FILE 01', x, y, size = 26, color = C.ink, bg = null, align = 'left', enter = 'quintOut', weight = '700', font = 'mono', tracking = 2 } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.globalAlpha *= clamp(k * 1.6);
    ctx.font = fontStr(size, font, weight);
    const tw = ctx.measureText(text).width;
    const sx = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
    if (bg) {
      const padX = size * 0.6, padY = size * 0.42;
      ctx.fillStyle = bg;
      ctx.fillRect(sx - padX, y - size * 0.86 - padY, tw + padX * 2 + 10, size * 1.22 + padY * 2);
    }
    ctx.fillStyle = color;
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    drawLine(ctx, text, sx, y, tracking, 'left');
    ctx.restore();
  }

  /** animated counter, optional maxW to keep the final value inside the safe box */
  function counter(ctx, p, cfg = {}) {
    let { size = 220, maxW = null, prefix = '', suffix = '', pad = 0, sep = false } = cfg;
    const { x, y, from = 0, to = 8099, color = C.white, font = 'display', decimals = 0, enter = 'expoOut', align = 'left', shadow = false } = cfg;
    const k = ease(enter, clamp(p));
    const v = lerp(from, to, k);
    let s = v.toFixed(decimals);
    if (pad) s = s.padStart(pad, '0');
    if (sep) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    s = prefix + s + suffix;
    if (maxW) {
      let final = to.toFixed(decimals);
      if (pad) final = final.padStart(pad, '0');
      if (sep) final = final.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      ctx.save(); ctx.font = fontStr(size, font, '700');
      const wFinal = ctx.measureText(prefix + final + suffix).width;
      ctx.restore();
      if (wFinal > maxW) size = size * (maxW / wFinal);
    }
    ctx.save();
    if (shadow) { ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 8; }
    ctx.font = fontStr(size, font, '700');
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    ctx.globalAlpha *= clamp(p * 4);
    ctx.fillText(s, x, y);
    ctx.restore();
    return s;
  }

  /** paragraph body copy with line wrap */
  function paragraph(ctx, p, cfg = {}) {
    const { text, x, y, w, size = 34, color = C.ink, font = 'body', weight = '400', lineHeight = 1.45, enter = 'quadOut', stagger = 0.12, align = 'left', alpha = 1 } = cfg;
    ctx.save();
    ctx.font = fontStr(size, font, weight);
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    const words = text.split(' ');
    const lines = [];
    let cur = '';
    for (const wd of words) {
      const test = cur ? cur + ' ' + wd : wd;
      if (ctx.measureText(test).width > w && cur) { lines.push(cur); cur = wd; } else cur = test;
    }
    if (cur) lines.push(cur);
    lines.forEach((ln, i) => {
      const k = clamp(ease(enter, clamp((p - i * stagger) / 0.5)));
      if (k <= 0) return;
      ctx.globalAlpha = clamp(k * 1.4) * alpha;
      const lx = align === 'center' ? x + w / 2 : align === 'right' ? x + w : x;
      ctx.fillText(ln, lx + (1 - k) * -24, y + i * size * lineHeight);
    });
    ctx.restore();
    return lines.length * size * lineHeight;
  }

  /** rubber stamp / date chip */
  function stamp(ctx, p, cfg = {}) {
    const { text = 'OCT 27, 2022', x, y, size = 34, bg = C.red, color = '#fff', rot = 0, enter = 'backOut', padX = 24, padY = 12, font = 'body', weight = '700' } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.translate(x + padX, y);
    ctx.rotate(rot);
    ctx.scale(k, k);
    ctx.font = fontStr(size, font, weight);
    const tw = ctx.measureText(text).width;
    ctx.fillStyle = bg;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-padX, -size - padY * 0.5, tw + padX * 2, size + padY * 1.6, 6); else ctx.rect(-padX, -size - padY * 0.5, tw + padX * 2, size + padY * 1.6);
    ctx.fill();
    ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  Object.assign(MM, { fontStr, fitSize, drawLine, title, kicker, counter, paragraph, stamp });
  if (typeof module !== 'undefined' && module.exports) module.exports = MM;
})(typeof globalThis !== 'undefined' ? globalThis : this);
