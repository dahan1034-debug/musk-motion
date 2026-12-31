/* Musk Motion Engine — core math, easing, timing, palette.
   Runs in a browser (window.MM) and in Node (@napi-rs/canvas). No build step. */
(function (g) {
  const MM = g.MM || (g.MM = {});
  const PI = Math.PI, TAU = Math.PI * 2;

  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const invlerp = (a, b, v) => clamp((v - a) / (b - a || 1e-9));
  const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
  const deg = (d) => (d * PI) / 180;
  const remap = (v, a, b, c, d) => lerp(c, d, invlerp(a, b, v));

  /* ---------- colour ---------- */
  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
    const n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgba(hex, a = 1) {
    if (hex.startsWith('rgb')) return hex;
    const [r, gg, b] = hexToRgb(hex);
    return `rgba(${r},${gg},${b},${a})`;
  }
  function shade(hex, f) {
    const [r, gg, b] = hexToRgb(hex);
    const m = f < 0 ? 0 : 255, t = Math.abs(f);
    return `rgb(${Math.round(lerp(r, m, t))},${Math.round(lerp(gg, m, t))},${Math.round(lerp(b, m, t))})`;
  }
  function mixHex(a, b, t) {
    const A = hexToRgb(a), B = hexToRgb(b);
    const c = A.map((v, i) => Math.round(lerp(v, B[i], t)));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  }

  /* ---------- easing ---------- */
  const E = {
    linear: (t) => t,
    quadIn: (t) => t * t,
    quadOut: (t) => 1 - (1 - t) ** 2,
    quadInOut: (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
    cubicIn: (t) => t ** 3,
    cubicOut: (t) => 1 - (1 - t) ** 3,
    cubicInOut: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
    quartOut: (t) => 1 - (1 - t) ** 4,
    quintOut: (t) => 1 - (1 - t) ** 5,
    expoOut: (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t)),
    expoIn: (t) => (t <= 0 ? 0 : 2 ** (10 * t - 10)),
    circOut: (t) => Math.sqrt(1 - (t - 1) ** 2),
    backOut: (t, s = 1.70158) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2,
    backInOut: (t, s = 1.70158) =>
      t < 0.5
        ? ((2 * t) ** 2 * ((s * 2 + 2) * 2 * t - 2 * s)) / 2
        : ((2 * t - 2) ** 2 * ((s * 2 + 2) * (t * 2 - 2) + 2 * s) + 2) / 2,
    elasticOut: (t) =>
      t === 0 ? 0 : t === 1 ? 1 : 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1,
    bounceOut: (t) => {
      const n = 7.5625, d = 2.75;
      if (t < 1 / d) return n * t * t;
      if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
      if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
      return n * (t -= 2.625 / d) * t + 0.984375;
    },
    /* motion signatures used by the Musk Motion director */
    punch: (t) => (t < 0.3 ? E.quintOut(t / 0.3) * 1.14 : lerp(1.14, 1, E.quadOut((t - 0.3) / 0.7))),
    settle: (t) => (t < 0.6 ? E.quintOut(t / 0.6) * 1.04 : lerp(1.04, 1, E.quadInOut((t - 0.6) / 0.4))),
    snap: (t) => (t < 0.55 ? E.quintOut(t / 0.55) : 1 - 0.06 * Math.sin(((t - 0.55) / 0.45) * PI)),
  };
  E.easeInOut = E.cubicInOut;

  function ease(name, t) {
    if (typeof name === 'function') return name(clamp(t));
    return (E[name] || E.cubicOut)(clamp(t));
  }
  /* CSS-style cubic-bezier curve -> easing function */
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sx = (t) => ((ax * t + bx) * t + cx) * t;
    const sy = (t) => ((ay * t + by) * t + cy) * t;
    return (x) => {
      x = clamp(x);
      let t = x;
      for (let i = 0; i < 6; i++) {
        const d = sx(t) - x;
        const dx = (3 * ax * t + 2 * bx) * t + cx;
        if (Math.abs(d) < 1e-5 || Math.abs(dx) < 1e-6) break;
        t -= d / dx;
      }
      return sy(clamp(t));
    };
  }

  /* ---------- timing ---------- */
  /** progress of a tween that starts at `start` and lasts `dur` (seconds) */
  function prog(t, start, dur = 0.6, easeName = 'cubicOut') {
    if (dur <= 0) return t >= start ? 1 : 0;
    return ease(easeName, clamp((t - start) / dur));
  }
  /** damped spring 0 -> 1 (overshoots, then settles). Small `freq` = lazy, large = snappy. */
  function spring(t, start = 0, freq = 3.2, damp = 7) {
    const x = t - start;
    if (x <= 0) return 0;
    return 1 - Math.exp(-damp * x) * Math.cos(TAU * freq * x);
  }
  /** multi stage sequence: steps = [{at, dur, from, to, ease}] */
  function seq(t, steps) {
    let v = steps[0] ? steps[0].from : 0;
    for (const s of steps) v = lerp(s.from, s.to, prog(t, s.at, s.dur, s.ease || 'cubicInOut'));
    return v;
  }
  /** discrete accent pulse: 1 at `at`, decays over `dur` */
  function pulse(t, at, dur = 0.35, easeName = 'expoOut') {
    return 1 - prog(t, at, dur, easeName);
  }
  /** beat clock */
  function beat(t, bpm = 120, sub = 1) {
    const spb = 60 / bpm / sub;
    return (t % spb) / spb;
  }
  /** seeded RNG (deterministic renders) */
  function rng(seed = 1) {
    let a = seed >>> 0;
    return () => {
      a += 0x6d2b79f5;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (arr, r) => arr[Math.floor(r() * arr.length) % arr.length];
  const shuffle = (arr, r) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* ---------- the Musk Motion palette (from the style boards) ---------- */
  const PALETTE = {
    paper: '#F1ECE4',      // warm newsprint
    paperLight: '#FAF7F2',
    bone: '#E9E3D8',
    white: '#FFFFFF',
    ink: '#141414',        // collage black
    inkSoft: '#2A2A2A',
    graphite: '#4A4A4A',
    slate: '#6C7380',
    red: '#E3241B',        // signal red
    redDeep: '#A8120C',
    orange: '#FF6A13',     // TRENDENCE orange
    orangeHot: '#F04E23',
    yellow: '#FFD400',
    lime: '#A6E01F',
    green: '#1E9E4A',
    mint: '#25C2A0',
    teal: '#12A9B8',
    sky: '#28B4E6',
    blue: '#1E5FD0',
    blueDeep: '#16357E',
    periwinkle: '#6E8BF2',
    lavender: '#C9C4F2',
    pink: '#F5A3C7',
    pinkHot: '#F062A6',
    tan: '#C9B79C',
    kraft: '#C9A46B',
    navy: '#1B2A4A',
    frost: '#E4EEF7',
  };
  /* one hero accent per scene; neutrals do the rest */
  const ACCENTS = ['red', 'orange', 'teal', 'blue', 'pink', 'lime', 'yellow', 'green', 'periwinkle'];

  const FONTS = {
    display: 'Anton',       // poster caps: ADDICTION, DOWNFALL, VICTORY?!
    head: 'ArchivoBlack',   // editorial headlines
    cond: 'BebasNeue',      // condensed numerals + kickers
    body: 'Inter',          // labels and reading text
    mono: 'SpaceMono',      // code, data labels, time stamps
  };
  const FONT_STACK = {
    display: "'Anton','ArchivoBlack',Impact,sans-serif",
    head: "'ArchivoBlack','Anton',Arial Black,sans-serif",
    cond: "'BebasNeue','Anton',Impact,sans-serif",
    body: "'Inter','ArchivoNarrow',Arial,sans-serif",
    mono: "'SpaceMono','Courier New',monospace",
    type: "'Courier New',monospace",
  };

  Object.assign(MM, {
    PI, TAU, clamp, lerp, invlerp, mix, deg, remap, hexToRgb, rgba, shade, mixHex,
    E, ease, bezier, prog, spring, seq, pulse, beat, rng, pick, shuffle,
    PALETTE, ACCENTS, FONTS, FONT_STACK,
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = MM;
})(typeof globalThis !== 'undefined' ? globalThis : this);
