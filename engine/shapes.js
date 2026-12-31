/* Musk Motion Engine — collage shapes. Every primitive is (ctx, p, cfg) with p = raw 0..1
   appearance progress. Primitives ease themselves, so scene code only feeds time. */
(function (g) {
  const MM = g.MM;
  const { clamp, lerp, rgba, ease, TAU, PALETTE: C, FONT_STACK: F, rng, shade, halftone, HALFTONE } = MM;

  /* ---------------- silhouette paths (unit box ~ [-0.5,0.5]) ---------------- */
  const SIL = {
    bust(ctx) {
      ctx.beginPath();
      ctx.ellipse(0, -0.24, 0.155, 0.19, 0, 0, TAU);            // head
      ctx.rect(-0.06, -0.08, 0.12, 0.14);                        // neck
      ctx.moveTo(-0.45, 0.5);                                    // shoulders
      ctx.bezierCurveTo(-0.44, 0.2, -0.2, 0.14, -0.09, 0.1);
      ctx.lineTo(0.09, 0.1);
      ctx.bezierCurveTo(0.2, 0.14, 0.44, 0.2, 0.45, 0.5);
      ctx.closePath();
    },
    hand(ctx) {
      ctx.beginPath();
      ctx.moveTo(-0.26, 0.5);
      ctx.bezierCurveTo(-0.3, 0.15, -0.28, -0.02, -0.22, -0.08);
      ctx.bezierCurveTo(-0.3, -0.2, -0.34, -0.34, -0.3, -0.4); ctx.bezierCurveTo(-0.24, -0.44, -0.18, -0.36, -0.14, -0.2);
      ctx.bezierCurveTo(-0.08, -0.4, -0.03, -0.56, 0.02, -0.56); ctx.bezierCurveTo(0.09, -0.56, 0.08, -0.36, 0.06, -0.2);
      ctx.bezierCurveTo(0.12, -0.3, 0.2, -0.32, 0.22, -0.26); ctx.bezierCurveTo(0.24, -0.2, 0.18, -0.06, 0.16, 0.04);
      ctx.bezierCurveTo(0.24, 0.08, 0.28, 0.2, 0.24, 0.3); ctx.bezierCurveTo(0.2, 0.44, 0.14, 0.5, 0.1, 0.5);
      ctx.closePath();
    },
    monitor(ctx) {
      ctx.beginPath();
      ctx.rect(-0.5, -0.36, 1.0, 0.62);
      ctx.rect(-0.12, 0.26, 0.24, 0.1);
      ctx.moveTo(-0.28, 0.44); ctx.lineTo(0.28, 0.44); ctx.lineTo(0.24, 0.36); ctx.lineTo(-0.24, 0.36); ctx.closePath();
    },
    building(ctx) {
      ctx.beginPath();
      ctx.rect(-0.5, 0.42, 1.0, 0.1);
      ctx.rect(-0.44, 0.28, 0.88, 0.14);
      ctx.rect(-0.38, 0.02, 0.76, 0.26);
      ctx.rect(-0.3, -0.06, 0.6, 0.08);
      ctx.moveTo(-0.26, -0.06);
      ctx.bezierCurveTo(-0.26, -0.34, 0.26, -0.34, 0.26, -0.06);
      ctx.closePath();
      ctx.rect(-0.06, -0.46, 0.12, 0.16);
      ctx.rect(-0.1, -0.5, 0.2, 0.05);
    },
    can(ctx) {
      ctx.beginPath();
      ctx.moveTo(-0.2, -0.42); ctx.lineTo(0.2, -0.42);
      ctx.bezierCurveTo(0.24, -0.3, 0.24, 0.3, 0.2, 0.42);
      ctx.lineTo(-0.2, 0.42);
      ctx.bezierCurveTo(-0.24, 0.3, -0.24, -0.3, -0.2, -0.42);
      ctx.closePath();
    },
    rocket(ctx) {
      ctx.beginPath();
      ctx.moveTo(0, -0.5);
      ctx.bezierCurveTo(0.14, -0.32, 0.16, -0.05, 0.14, 0.16);
      ctx.lineTo(0.3, 0.4); ctx.lineTo(0.14, 0.32); ctx.lineTo(0.1, 0.42);
      ctx.lineTo(-0.1, 0.42); ctx.lineTo(-0.14, 0.32); ctx.lineTo(-0.3, 0.4); ctx.lineTo(-0.14, 0.16);
      ctx.bezierCurveTo(-0.16, -0.05, -0.14, -0.32, 0, -0.5);
      ctx.closePath();
    },
    chip(ctx) {
      ctx.beginPath();
      ctx.rect(-0.3, -0.3, 0.6, 0.6);
      for (let i = -2; i <= 2; i++) {
        const o = i * 0.12;
        ctx.rect(-0.46, o - 0.02, 0.12, 0.04); ctx.rect(0.34, o - 0.02, 0.12, 0.04);
        ctx.rect(o - 0.02, -0.46, 0.04, 0.12); ctx.rect(o - 0.02, 0.34, 0.04, 0.12);
      }
    },
    globe(ctx) {
      ctx.beginPath();
      ctx.arc(0, 0, 0.42, 0, TAU);
    },
    doc(ctx) {
      ctx.beginPath();
      ctx.rect(-0.36, -0.5, 0.72, 1.0);
      ctx.moveTo(-0.24, -0.36); ctx.lineTo(0.24, -0.36);
    },
  };

  /* ---------------- collage stickers (vector stand-ins for cut-out photographs) ---------------- */
  function sticker(ctx, p, cfg = {}) {
    const {
      x, y, s = 300, rot = 0, kind = 'bust', color = '#2a2a2a', edge = 16,
      offset = null, offsetDx = 18, offsetDy = 18, shadow = true, halftone: dots = true,
      enter = 'backOut', flip = false, label = null, labelColor = '#fff',
    } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    const path = SIL[kind] || SIL.bust;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(k * s * (flip ? -1 : 1), k * s);
    if (shadow) { ctx.shadowColor = 'rgba(20,16,10,0.30)'; ctx.shadowBlur = 22; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 12; }
    if (offset) {
      ctx.save();
      ctx.translate(offsetDx / s, offsetDy / s);
      ctx.fillStyle = offset; ctx.strokeStyle = offset; ctx.lineWidth = (edge * 2) / s; ctx.lineJoin = 'round';
      path(ctx); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = (edge * 2) / s; ctx.lineJoin = 'round';
    path(ctx); ctx.fill(); ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = color;
    path(ctx); ctx.fill();
    if (dots) {
      ctx.save();
      path(ctx); ctx.clip();
      halftone(ctx, {
        x: -0.55, y: -0.55, w: 1.1, h: 1.1, cell: 0.045, color: '#ffffff', alpha: 0.34,
        radiusFn: (u, v) => clamp(1 - v * 1.25) * clamp(1.1 - u),
      });
      halftone(ctx, {
        x: -0.55, y: -0.55, w: 1.1, h: 1.1, cell: 0.05, color: '#000000', alpha: 0.3,
        radiusFn: (u, v) => clamp(v * 1.1 - 0.35) * clamp(u * 1.05),
      });
      ctx.restore();
    }
    if (label) {
      ctx.fillStyle = labelColor;
      ctx.font = `700 ${0.17}px ${F.cond}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, 0.02);
    }
    ctx.restore();
  }

  function paperCard(ctx, p, cfg = {}) {
    const { x, y, w, h, rot = 0, fill = C.paperLight, enter = 'quintOut', shadow = true, radius = 0, from = null, border = null } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    const dx = from ? from[0] * (1 - k) : 0, dy = from ? from[1] * (1 - k) : 0;
    ctx.translate(x + w / 2 + dx, y + h / 2 + dy);
    ctx.rotate(rot);
    if (shadow) { ctx.shadowColor = 'rgba(20,16,10,0.28)'; ctx.shadowBlur = 34; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 16; }
    ctx.fillStyle = fill;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, radius); else ctx.rect(-w / 2, -h / 2, w, h);
    ctx.fill();
    if (border) { ctx.shadowColor = 'transparent'; ctx.strokeStyle = border; ctx.lineWidth = 4; ctx.stroke(); }
    ctx.restore();
  }

  function tornSheet(ctx, p, cfg = {}) {
    const { x, y, w, h, fill = C.kraft, rot = 0, seed = 3, tear = 20, shadow = true, enter = 'quintOut', from = [0, 80] } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    const r = rng(seed);
    ctx.save();
    ctx.translate(x + w / 2 + from[0] * (1 - k), y + h / 2 + from[1] * (1 - k));
    ctx.rotate(rot * k);
    if (shadow) { ctx.shadowColor = 'rgba(20,16,10,0.30)'; ctx.shadowBlur = 30; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 14; }
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    const steps = Math.max(5, Math.round(h / 34));
    for (let i = 0; i <= steps; i++) ctx.lineTo(w / 2 - r() * tear * (i % 2 ? 1 : 0.25), -h / 2 + (h * i) / steps);
    for (let i = steps; i >= 0; i--) ctx.lineTo(-w / 2 + r() * tear * (i % 2 ? 0.4 : 1), -h / 2 + (h * i) / steps);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function gridSheet(ctx, p, cfg = {}) {
    const { x, y, w, h, cell = 44, rot = 0, fill = '#FBF8F3', line = C.ink, alpha = 0.16, enter = 'quintOut', from = [0, 60], border = true } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    const dx = from[0] * (1 - k), dy = from[1] * (1 - k);
    ctx.save();
    ctx.translate(x + w / 2 + dx, y + h / 2 + dy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(20,16,10,0.25)'; ctx.shadowBlur = 28; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 12;
    ctx.fillStyle = fill;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.shadowColor = 'transparent';
    MM.grid(ctx, { x: -w / 2, y: -h / 2, w, h, cell, color: line, alpha, width: 1.5 });
    if (border) { ctx.strokeStyle = rgba(line, 0.35); ctx.lineWidth = 2; ctx.strokeRect(-w / 2, -h / 2, w, h); }
    ctx.restore();
  }

  /* ---------------- arrows, charts, bars ---------------- */
  function arrowHead(ctx, x, y, angle, size, color) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(size * 0.55, 0);
    ctx.lineTo(-size * 0.45, -size * 0.62);
    ctx.lineTo(-size * 0.22, 0);
    ctx.lineTo(-size * 0.45, size * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function trimPolyline(pts, p) {
    if (p >= 1) {
      const a = pts[pts.length - 2], b = pts[pts.length - 1];
      return { pts, x: b[0], y: b[1], angle: Math.atan2(b[1] - a[1], b[0] - a[0]) };
    }
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    let need = total * clamp(p), out = [pts[0]], x = pts[0][0], y = pts[0][1], angle = 0;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      if (need >= d) { out.push(b); need -= d; x = b[0]; y = b[1]; angle = ang; }
      else {
        const t = need / d;
        x = lerp(a[0], b[0], t); y = lerp(a[1], b[1], t); angle = ang;
        out.push([x, y]);
        break;
      }
    }
    return { pts: out, x, y, angle };
  }
  function strokePts(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }

  /** thick arrow along points; progress p */
  function arrow(ctx, p, cfg = {}) {
    const { pts, color = C.red, width = 16, head = 54, enter = 'quintOut', shadow = false, cap = 'butt' } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    const tr = trimPolyline(pts, k);
    ctx.save();
    if (shadow) { ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 18; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 8; }
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = cap; ctx.lineJoin = 'round';
    if (tr.pts.length > 1) strokePts(ctx, tr.pts);
    ctx.restore();
    arrowHead(ctx, tr.x, tr.y, tr.angle, head, color);
  }

  /** jagged line chart; values normalized 0..1 (y up). Animated left to right. */
  function chart(ctx, p, cfg = {}) {
    const {
      x, y, w, h, values = [0.2, 0.5, 0.35, 0.7, 0.55, 0.9], color = C.ink, width = 10,
      area = null, enter = 'cubicInOut', dot = true, shadow = true,
    } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    const pts = values.map((v, i) => [x + (w * i) / (values.length - 1), y + h - v * h]);
    const tr = trimPolyline(pts, k);
    ctx.save();
    if (area) {
      ctx.beginPath();
      ctx.moveTo(tr.pts[0][0], y + h);
      for (const pt of tr.pts) ctx.lineTo(pt[0], pt[1]);
      ctx.lineTo(tr.x, y + h);
      ctx.closePath();
      ctx.fillStyle = area;
      ctx.fill();
    }
    if (shadow) { ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 16; ctx.shadowOffsetX = 5; ctx.shadowOffsetY = 8; }
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    strokePts(ctx, tr.pts);
    ctx.restore();
    if (dot && k < 1) {
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(tr.x, tr.y, width * 0.9, 0, TAU); ctx.fill();
    }
  }

  function bars(ctx, p, cfg = {}) {
    const { x, y, w, h, values = [0.4, 0.7, 0.55, 0.9, 0.65], color = C.teal, gap = 0.28, enter = 'quintOut', radius = 6, top = C.ink, labels = null, highlight = -1, highlightColor = C.red } = cfg;
    const n = values.length;
    const bw = (w / n) * (1 - gap);
    const step = w / n;
    for (let i = 0; i < n; i++) {
      const k = clamp(ease(enter, clamp((p - i * 0.06) / (1 - 0.06 * (n - 1) || 1))));
      if (k <= 0) continue;
      const bh = values[i] * h * k;
      const bx = x + i * step + (step - bw) / 2, by = y + h - bh;
      ctx.save();
      ctx.fillStyle = highlight === i ? highlightColor : color;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, radius); else ctx.rect(bx, by, bw, bh);
      ctx.fill();
      ctx.fillStyle = top;
      ctx.fillRect(bx, by, bw, Math.min(8, bh));
      if (labels) {
        ctx.fillStyle = C.ink; ctx.font = `700 ${Math.min(30, step * 0.42)}px ${F.mono}`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillText(labels[i], bx + bw / 2, y + h + 14);
      }
      ctx.restore();
    }
  }

  function coins(ctx, p, cfg = {}) {
    const { x, y, n = 6, r = 60, color = C.ink, enter = 'bounceOut', stagger = 0.07 } = cfg;
    for (let i = 0; i < n; i++) {
      const k = clamp(ease(enter, clamp((p - i * stagger) / (1 - stagger * Math.max(0, n - 1)) || p)));
      if (k <= 0) continue;
      const cy = y - i * r * 0.32 - (1 - k) * 320;
      ctx.save();
      ctx.globalAlpha = clamp(k * 1.6);
      ctx.fillStyle = shade(color, -0.35 + (i % 2) * 0.1);
      ctx.beginPath(); ctx.ellipse(x, cy + r * 0.16, r, r * 0.34, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = i % 2 ? shade(color, 0.12) : color;
      ctx.beginPath(); ctx.ellipse(x, cy, r, r * 0.34, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(x, cy, r * 0.72, r * 0.24, 0, 0, TAU); ctx.stroke();
      ctx.restore();
    }
  }

  /** striped badge (the SKILLS / JOBS tiles) */
  function badge(ctx, p, cfg = {}) {
    const { x, y, r = 130, shape = 'circle', fill = C.orange, text = 'SKILLS', textColor = C.ink, enter = 'backOut', stripe = null, rot = 0, font = null } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot);
    ctx.shadowColor = 'rgba(20,16,10,0.25)'; ctx.shadowBlur = 24; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 10;
    const drawPath = () => {
      ctx.beginPath();
      if (shape === 'circle') ctx.arc(0, 0, r, 0, TAU);
      else if (ctx.roundRect) ctx.roundRect(-r, -r, r * 2, r * 2, 18); else ctx.rect(-r, -r, r * 2, r * 2);
    };
    ctx.fillStyle = fill; drawPath(); ctx.fill();
    ctx.shadowColor = 'transparent';
    if (stripe) {
      ctx.save(); drawPath(); ctx.clip();
      ctx.strokeStyle = stripe; ctx.lineWidth = r * 0.16;
      for (let i = -r * 4; i < r * 4; i += r * 0.42) { ctx.beginPath(); ctx.moveTo(i, -r * 1.2); ctx.lineTo(i + r * 1.2, r * 1.2); ctx.stroke(); }
      ctx.restore();
    }
    ctx.fillStyle = textColor;
    const fs = font || (text.length > 6 ? r * 0.44 : r * 0.56);
    ctx.font = `700 ${fs}px ${F.cond}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, fs * 0.02);
    ctx.restore();
  }

  /** balance scale */
  function balance(ctx, p, cfg = {}) {
    const {
      cx, cy, beam = 560, tilt = 0,
      left = { label: 'SKILLS', fill: C.orange, stripe: '#e9a37c', shape: 'circle' },
      right = { label: 'JOBS', fill: C.teal, stripe: null, shape: 'square' }, enter = 'backOut', color = C.ink,
    } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    const ang = lerp(-0.16, 0.16, tilt) * 0.5;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalAlpha = clamp(k * 1.5);
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(86 * k, 120 * k); ctx.lineTo(-86 * k, 120 * k); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.rotate(ang);
    ctx.strokeStyle = color; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-beam / 2, -70); ctx.lineTo(beam / 2, -70); ctx.stroke();
    const place = (side, dir) => {
      const bx = (dir * beam) / 2;
      ctx.strokeStyle = rgba(color, 0.85); ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(bx, -70); ctx.lineTo(bx - 110, 70); ctx.moveTo(bx, -70); ctx.lineTo(bx + 110, 70); ctx.stroke();
      ctx.save();
      ctx.translate(bx, 70); ctx.rotate(-ang);
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(0, 70, 150, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
      const bob = -Math.sin(ang) * bx;
      ctx.save();
      ctx.translate(bx, 0);
      badge(ctx, p, { x: -20 + dir * 26, y: -40 - 150 + bob * 0.3, r: 100, shape: side.shape || 'circle', fill: side.fill, stripe: side.stripe || null, text: side.label, textColor: side.textColor || C.ink, rot: dir * 0.05, enter: 'backOut' });
      ctx.restore();
    };
    place(left, -1);
    place(right, 1);
    ctx.restore();
    ctx.restore();
  }

  function gauge(ctx, p, cfg = {}) {
    const { cx, cy, r = 260, value = 0.72, ticks = 13, color = C.green, track = C.ink, enter = 'quintOut', needle = true, sweep = Math.PI } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.translate(cx, cy);
    const start = Math.PI * 1.0, total = sweep;
    for (let i = 0; i < ticks; i++) {
      const a = start + (total * i) / (ticks - 1);
      const on = i / (ticks - 1) <= value * k;
      ctx.strokeStyle = on ? color : track;
      ctx.lineWidth = 26; ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.lineTo(Math.cos(a) * (r - 60), Math.sin(a) * (r - 60));
      ctx.stroke();
    }
    ctx.strokeStyle = track; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-r * 0.02, r + 40); ctx.lineTo(r * 1.5, r + 40); ctx.stroke();
    if (needle) {
      const a = start + total * value * k;
      ctx.strokeStyle = color; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78 + 30); ctx.stroke();
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, 30, 26, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function chip(ctx, p, cfg = {}) {
    const { x, y, w = 380, h = 74, label = 'Hiring', color = C.ink, fill = '#E8E4DE', arrow = true, enter = 'quintOut', from = [-120, 0], textColor = null, size = 34 } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.globalAlpha = clamp(k * 1.4);
    ctx.translate(x + w / 2 + from[0] * (1 - k), y + h / 2 + from[1] * (1 - k));
    ctx.fillStyle = fill;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, 10); else ctx.rect(-w / 2, -h / 2, w, h);
    ctx.fill();
    ctx.fillStyle = textColor || color;
    ctx.font = `600 ${size}px ${F.mono}`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label, -w / 2 + 22, 2);
    if (arrow) {
      for (let i = 0; i < 3; i++) {
        const on = 0.5 + 0.5 * Math.sin(p * TAU * 4 - i * 0.9);
        ctx.fillStyle = rgba(color, 0.25 + 0.75 * on);
        ctx.beginPath();
        const ax = w / 2 - 92 + i * 22, s = h * 0.16;
        ctx.moveTo(ax, -s); ctx.lineTo(ax + s * 1.2, 0); ctx.lineTo(ax, s); ctx.closePath(); ctx.fill();
      }
    }
    ctx.restore();
  }

  function bubble(ctx, p, cfg = {}) {
    const { x, y, w = 420, h = 160, text = 'Ms. Smith, can you\nexplain it with visuals?', fill = C.white, color = C.ink, tail = 'bl', size = 40, rot = 0, enter = 'backOut', font = null } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.scale(k, k);
    ctx.shadowColor = 'rgba(20,16,10,0.22)'; ctx.shadowBlur = 24; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 10;
    ctx.fillStyle = fill;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, 8); else ctx.rect(-w / 2, -h / 2, w, h);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.beginPath();
    if (tail === 'bl') { ctx.moveTo(-w / 2 + 30, h / 2); ctx.lineTo(-w / 2 - 10, h / 2 + 54); ctx.lineTo(-w / 2 + 110, h / 2); }
    else if (tail === 'br') { ctx.moveTo(w / 2 - 30, h / 2); ctx.lineTo(w / 2 + 10, h / 2 + 54); ctx.lineTo(w / 2 - 110, h / 2); }
    else { ctx.moveTo(w / 2, -h / 2 + 40); ctx.lineTo(w / 2 + 60, -h / 2 + 10); ctx.lineTo(w / 2, -h / 2 + 110); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = color;
    ctx.font = font || `600 ${size}px ${F.body}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = text.split('\n');
    lines.forEach((ln, i) => ctx.fillText(ln, 0, (i - (lines.length - 1) / 2) * size * 1.25));
    ctx.restore();
  }

  function tape(ctx, p, cfg = {}) {
    const { x, y, w = 140, h = 44, rot = -0.2, color = 'rgba(232,224,190,0.92)', enter = 'quadOut' } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= k;
    ctx.fillStyle = color;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(-w / 2, -h / 2, w, 3);
    ctx.restore();
  }

  function ring(ctx, p, cfg = {}) {
    const { cx, cy, r = 200, color = C.orange, width = 22, enter = 'quintOut', from = null } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    const rr = from == null ? r * k : lerp(from, r, k);
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = width;
    ctx.beginPath(); ctx.arc(cx, cy, rr, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  function rings(ctx, p, cfg = {}) {
    const { cx, cy, r = 300, n = 3, gap = 46, color = C.orange, enter = 'quintOut' } = cfg;
    for (let i = 0; i < n; i++) ring(ctx, clamp(p * 1.4 - i * 0.12), { cx, cy, r: r + i * gap, color, width: 26 - i * 5, enter });
  }

  /* ---------------- doodles (1-line hand drawn) ---------------- */
  function doodle(ctx, p, cfg = {}) {
    const { type = 'spiral', x, y, s = 100, color = C.ink, rot = 0, width = 5, enter = 'quintOut', alpha = 1 } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    if (type === 'spiral') {
      const turns = 3.2, steps = 90, m = Math.floor(steps * k);
      for (let i = 0; i <= m; i++) {
        const t = i / steps, a = t * TAU * turns, r = t * s * 0.5;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
    } else if (type === 'cloud') {
      const m = Math.floor(10 * k);
      for (let i = 0; i <= m; i++) {
        const a = (i / 10) * TAU - Math.PI / 2;
        const r = s * 0.5 * (1 + 0.16 * Math.sin(a * 5));
        const px = Math.cos(a) * r, py = Math.sin(a) * r * 0.72;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
    } else if (type === 'squiggle') {
      const steps = 60, m = Math.floor(steps * k);
      for (let i = 0; i <= m; i++) {
        const t = i / steps, px = (t - 0.5) * s * 2, py = Math.sin(t * TAU * 2.2) * s * 0.16;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
    } else if (type === 'burst' || type === 'star' || type === 'spark') {
      const n = type === 'star' ? 10 : 12;
      for (let i = 0; i <= n * k; i++) {
        const a = (i / n) * TAU - Math.PI / 2;
        const r = s * (i % 2 ? 0.42 : 1) * (type === 'star' ? 1 : 0.8);
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
    } else if (type === 'heart') {
      const m = Math.floor(80 * k);
      for (let i = 0; i <= m; i++) {
        const t = (i / 80) * TAU, px = 16 * Math.sin(t) ** 3 * s / 34, py = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s / 34;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
    } else if (type === 'check') {
      ctx.moveTo(-s * 0.4, 0); ctx.lineTo(-s * 0.1, s * 0.3);
      if (k > 0.4) { ctx.lineTo(-s * 0.1 + s * 0.7 * ((k - 0.4) / 0.6) * 0.9, s * 0.3 - s * 0.8 * ((k - 0.4) / 0.6)); }
    } else if (type === 'x') {
      ctx.moveTo(-s * 0.35, -s * 0.35); ctx.lineTo(lerp(-s * 0.35, s * 0.35, k), lerp(-s * 0.35, s * 0.35, k));
      ctx.moveTo(s * 0.35, -s * 0.35); ctx.lineTo(lerp(s * 0.35, -s * 0.35, k), lerp(-s * 0.35, s * 0.35, k));
    } else if (type === 'underline') {
      ctx.moveTo(-s, 0); ctx.quadraticCurveTo(0, -s * 0.22 * k, s * k, 0);
    } else if (type === 'speech') {
      ctx.rect(-s * 0.7, -s * 0.45, s * 1.4 * k, s * 0.75);
      if (k > 0.6) { ctx.moveTo(-s * 0.4, s * 0.3); ctx.lineTo(-s * 0.55, s * 0.56); ctx.lineTo(-s * 0.14, s * 0.3); }
    } else if (type === 'hook') {
      const m = Math.floor(60 * k);
      for (let i = 0; i <= m; i++) {
        const t = i / 60, px = (t - 0.5) * s * 2, py = Math.sin(t * TAU * 0.75) * s * 0.28 - t * s * 0.2;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function marker(ctx, p, cfg = {}) {
    const { x, y, w, h = 46, color = C.yellow, enter = 'quintOut', skew = -0.22, alpha = 1 } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(x, y + h / 2);
    ctx.transform(1, 0, skew, 1, 0, 0);
    ctx.fillStyle = color;
    ctx.fillRect(0, -h / 2, w * k, h);
    ctx.restore();
  }

  function blob(ctx, p, cfg = {}) {
    const { x, y, w, h, color = C.red, seed = 5, rot = 0, enter = 'quintOut', points = 14, wobble = 0.18, shadow = false, alpha = 1 } = cfg;
    const k = clamp(ease(enter, p));
    if (k <= 0) return;
    const r = rng(seed);
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.globalAlpha *= alpha;
    if (shadow) { ctx.shadowColor = 'rgba(20,16,10,0.25)'; ctx.shadowBlur = 24; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 10; }
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const a = (i / points) * TAU;
      const rx = (w / 2) * (1 + (r() - 0.5) * 2 * wobble) * k;
      const ry = (h / 2) * (1 + (r() - 0.5) * 2 * wobble) * k;
      const px = Math.cos(a) * rx, py = Math.sin(a) * ry;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function ground(ctx, p, cfg = {}) {
    const { x, y, w = 420, h = 46, alpha = 0.22 } = cfg;
    const k = clamp(p);
    if (k <= 0) return;
    ctx.save();
    ctx.globalAlpha *= alpha * k;
    ctx.fillStyle = '#141008';
    ctx.beginPath(); ctx.ellipse(x, y, (w / 2) * (0.6 + 0.4 * k), h / 2, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  Object.assign(MM, {
    SIL, sticker, paperCard, tornSheet, gridSheet, arrowHead, trimPolyline, strokePts,
    arrow, chart, bars, coins, badge, balance, gauge, chip, bubble, tape, ring, rings, doodle, marker, blob, ground,
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = MM;
})(typeof globalThis !== 'undefined' ? globalThis : this);
