/* Musk Motion Engine — the director. Turns a scene list into frames:
   timing, transitions, camera, shake accents, grain, vignette, safe-zone guides, QA. */
(function (g) {
  const MM = g.MM;
  const { clamp, lerp, ease, applyTransition, grain, vignette } = MM;

  /* ---------------- format specs ---------------- */
  const FORMATS = {
    '16:9': {
      w: 1920, h: 1080, label: 'YouTube long-form / landscape',
      safe: { top: 60, bottom: 90, left: 90, right: 90 },
      titleMaxChars: 16, captionSize: 46, minDur: 2.0,
    },
    '9:16': {
      w: 1080, h: 1920, label: 'YouTube Shorts / Instagram Reels',
      // UI overlays: top ~250px, bottom ~430px, right ~150px
      safe: { top: 250, bottom: 430, left: 70, right: 150 },
      titleMaxChars: 12, captionSize: 54, minDur: 1.2,
    },
    '1:1': {
      w: 1080, h: 1080, label: 'Instagram feed square',
      safe: { top: 80, bottom: 120, left: 80, right: 80 },
      titleMaxChars: 14, captionSize: 46, minDur: 1.2,
    },
  };

  /* ---------------- camera presets ---------------- */
  const CAMS = {
    hold: { z0: 1, z1: 1.03 },
    pushIn: { z0: 1.0, z1: 1.09 },
    pushHard: { z0: 1.0, z1: 1.22 },
    pullOut: { z0: 1.12, z1: 1.0 },
    panLeft: { x0: 40, x1: -40, z0: 1.04, z1: 1.04 },
    panRight: { x0: -40, x1: 40, z0: 1.04, z1: 1.04 },
    panUp: { y0: 40, y1: -40, z0: 1.04, z1: 1.04 },
    tiltDown: { y0: -30, y1: 40, z0: 1.06, z1: 1.06 },
    dutch: { z0: 1.03, z1: 1.06, r0: -0.02, r1: 0.015 },
    snap: { z0: 1.16, z1: 1.0, ease: 'quintOut' },
  };

  const DEFAULTS = {
    fps: 30, transitionDur: 0.34, transition: 'whip', grain: 0.075, vignette: 0.2, drift: 0.55, shake: true,
  };

  function timeline(project) {
    let t = 0;
    return project.scenes.map((s, i) => {
      const dur = s.dur || 3;
      const item = { ...s, index: i, start: t, dur };
      t += dur;
      return item;
    });
  }
  function totalDuration(project) { return project.scenes.reduce((a, s) => a + (s.dur || 3), 0); }

  function cameraAt(ctx, W, H, cam, lt, dur, t, drift) {
    const c = { ...CAMS[cam && cam.preset ? cam.preset : 'hold'], ...(cam || {}) };
    const k = ease(c.ease || 'quadInOut', clamp(lt / dur));
    const z = lerp(c.z0 || 1, c.z1 || 1, k);
    const x = lerp(c.x0 || 0, c.x1 || 0, k);
    const y = lerp(c.y0 || 0, c.y1 || 0, k);
    const r = lerp(c.r0 || 0, c.r1 || 0, k);
    const dx = Math.sin(t * 0.9) * drift, dy = Math.cos(t * 0.7) * drift * 0.7;
    ctx.translate(W / 2, H / 2);
    ctx.rotate(r);
    ctx.scale(z, z);
    ctx.translate(-W / 2 + x + dx, -H / 2 + y + dy);
  }

  function drawGuides(ctx, fmt) {
    const { w: W, h: H, safe } = fmt;
    ctx.save();
    ctx.strokeStyle = 'rgba(0,200,255,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([14, 10]);
    ctx.strokeRect(safe.left, safe.top, W - safe.left - safe.right, H - safe.top - safe.bottom);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(0,200,255,0.85)';
    ctx.font = `600 26px ${MM.FONT_STACK.mono}`;
    ctx.fillText('SAFE AREA', safe.left + 12, safe.top + 34);
    ctx.strokeStyle = 'rgba(255,0,110,0.8)'; ctx.beginPath();
    ctx.moveTo(W / 2 - 24, H / 2); ctx.lineTo(W / 2 + 24, H / 2);
    ctx.moveTo(W / 2, H / 2 - 24); ctx.lineTo(W / 2, H / 2 + 24); ctx.stroke();
    ctx.restore();
  }

  /** Render one frame. project = {meta, settings, scenes}; lib = {kind: fn(ctx, lt, scene, env)} */
  function renderFrame(ctx, project, t, lib, opts = {}) {
    const meta = project.meta || {};
    const fmtKey = meta.format || (meta.w > meta.h ? '16:9' : '9:16');
    const fmt = FORMATS[fmtKey] || FORMATS['16:9'];
    const W = meta.w || fmt.w, H = meta.h || fmt.h;
    const tl = timeline(project);
    const total = totalDuration(project);
    t = clamp(t, 0, total - 1e-6);
    const g = { ...DEFAULTS, ...(project.settings || {}) };

    let idx = tl.findIndex((s) => t >= s.start && t < s.start + s.dur);
    if (idx < 0) idx = tl.length - 1;
    const cur = tl[idx];
    const lt = t - cur.start;
    const td = cur.index === 0 ? 0 : (cur.transitionDur == null ? g.transitionDur : cur.transitionDur);
    const trKind = cur.transition || g.transition || 'whip';
    const portrait = H > W;
    const envOf = (sc, localT) => ({ W, H, portrait, fmt, total, t, grain: g.grain, sceneIndex: sc.index, count: tl.length });

    const drawScene = (scene, localT) => {
      ctx.save();
      const shake = scene.shake === false ? null : (scene.shake || (g.shake ? { at: 0.02, amp: 9, dur: 0.3 } : null));
      let sx = 0, sy = 0;
      if (shake && scene.index > 0) {
        const a = Math.max(0, 1 - clamp((localT - shake.at) / shake.dur)) ** 2;
        sx = Math.sin(localT * 74) * shake.amp * a;
        sy = Math.cos(localT * 61) * shake.amp * 0.6 * a;
      }
      ctx.translate(sx, sy);
      cameraAt(ctx, W, H, scene.cam, localT, scene.dur, t + (scene.index * 0.37), g.drift);
      const fn = lib[scene.kind] || lib['_blank'];
      if (fn) fn(ctx, localT, scene, envOf(scene, localT));
      ctx.restore();
    };

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    if (cur.index > 0 && td > 0 && lt < td) {
      const prev = tl[cur.index - 1];
      const prevT = prev.dur + lt; // previous scene keeps breathing during the overlap
      const A = (c) => {
        c.save(); cameraAt(c, W, H, prev.cam, prevT, prev.dur, t, g.drift);
        const fn = lib[prev.kind] || lib['_blank'];
        if (fn) fn(c, prevT, prev, envOf(prev, prevT));
        c.restore();
      };
      const B = (c) => {
        c.save(); cameraAt(c, W, H, cur.cam, lt, cur.dur, t, g.drift);
        const fn = lib[cur.kind] || lib['_blank'];
        if (fn) fn(c, lt, cur, envOf(cur, lt));
        c.restore();
      };
      applyTransition(ctx, trKind, lt / td, A, B, W, H, cur.transitionOpt || {});
    } else {
      drawScene(cur, lt);
    }
    if (g.grain > 0) grain(ctx, { w: W, h: H, amount: g.grain, frame: Math.round(t * (meta.fps || 30)) });
    if (g.vignette > 0) vignette(ctx, { w: W, h: H, strength: g.vignette * 0.4 });
    if (opts.guides) drawGuides(ctx, fmt);
    ctx.restore();
  }

  /* ---------------- QA: the director's checklist ---------------- */
  function analyze(project, lib) {
    const issues = [];
    const meta = project.meta || {};
    const fmtKey = meta.format || (meta.w > meta.h ? '16:9' : '9:16');
    const fmt = FORMATS[fmtKey] || FORMATS['16:9'];
    const total = totalDuration(project);
    const add = (lv, msg) => issues.push({ level: lv, msg });
    if (!project.scenes || !project.scenes.length) add('error', 'No scenes.');
    project.scenes.forEach((s, i) => {
      const tag = `scene ${i + 1} (${s.kind})`;
      if (!lib[s.kind]) add('error', `${tag}: unknown kind.`);
      if ((s.dur || 0) < fmt.minDur) add('warn', `${tag}: ${(s.dur || 0).toFixed(2)}s is shorter than ${fmt.minDur}s — viewers cannot read it.`);
      if (i > 0 && !s.transition) add('info', `${tag}: uses the default transition (${(project.settings && project.settings.transition) || DEFAULTS.transition}).`);
      const props = s.props || {};
      const longTexts = [];
      const scan = (o, path = '') => {
        if (typeof o === 'string' && o.length > 90) longTexts.push(path + ':' + o.length);
        else if (o && typeof o === 'object') Object.keys(o).forEach((k) => scan(o[k], path + '.' + k));
      };
      scan(props);
      if (longTexts.length) add('warn', `${tag}: long strings (${longTexts.join(', ')}) — keep on-screen copy short.`);
    });
    if (total > 60 && fmtKey === '9:16') add('info', `Vertical cut is ${total.toFixed(1)}s — Shorts/Reels work best at 12–40s.`);
    if (fmtKey === '9:16' && total > 180) add('warn', 'Shorts/Reels limit is 3 minutes.');
    if (fmtKey === '16:9' && total < 8) add('info', 'Landscape cut under 8s: not enough room for a hook + payoff.');
    return { issues, total, fmt };
  }

  function report(project, lib) {
    const { issues, total, fmt } = analyze(project, lib);
    const lines = [`Musk Motion QA — ${project.meta.title || 'untitled'} — ${fmt.w}x${fmt.h} @ ${project.meta.fps || 30}fps — ${total.toFixed(2)}s`];
    if (!issues.length) lines.push('  all checks passed');
    for (const it of issues) lines.push(`  [${it.level}] ${it.msg}`);
    return lines.join('\n');
  }

  Object.assign(MM, {
    FORMATS, CAMS, DIRECTOR_DEFAULTS: DEFAULTS, timeline, totalDuration, renderFrame, analyze, report,
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = MM;
})(typeof globalThis !== 'undefined' ? globalThis : this);
