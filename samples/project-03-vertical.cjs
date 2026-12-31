/* Sample 03 — vertical 9:16 — "ONE STRAIT" (geopolitics / supply-chain short). */
module.exports = {
  meta: { title: 'One Strait', slug: 'v-01-one-strait', format: '9:16', w: 1080, h: 1920, fps: 30 },
  settings: { grain: 0.07, vignette: 0.24, transition: 'whipUp', transitionDur: 0.32, drift: 0.45 },
  scenes: [
    {
      kind: 'mapRoute', dur: 4.2, cam: { preset: 'pushIn' },
      props: {
        kicker: 'ONE STRAIT · ONE RISK', title: 'THE\nCHOKEPOINT',
        pins: [
          { at: 0.28, label: 'Input', sub: '18% of world supply' },
          { at: 0.68, label: 'Strait', sub: '33 km wide at the neck' },
        ],
        legend: ['Oil · 20M barrels / day', 'LNG · 1/5 of global trade'],
        theme: { bg: 'blueDeep', accent: 'orange', land: 'ink' },
      },
    },
    {
      kind: 'crash', dur: 3.6, transition: 'whipUp', cam: { preset: 'pushIn' },
      props: {
        title: 'A 3-DAY\nBLOCKADE', value: -12, suffix: '%', from: 0, label: 'GLOBAL OIL PRICE (MODELLED)', sticker: 'can',
        theme: { bg: 'redDeep', accent: 'orange', number: 'paperLight', title: 'paperLight' },
      },
    },
    {
      kind: 'bigNumber', dur: 3.4, transition: 'zoomPunch', cam: { preset: 'hold' },
      props: {
        kicker: 'WHO PAYS FIRST ?', value: 3, prefix: '', suffix: ' weeks', from: 0, sticker: 'chip',
        sub: 'Before alternative routes and reserves absorb the shock.',
        bars: [0.2, 0.3, 0.55, 0.48, 0.72, 0.9], highlight: 5, note: 'Scenario model — not a forecast.',
        theme: { bg: 'navy', accent: 'orange', text: 'paperLight' },
      },
    },
    {
      kind: 'outro', dur: 2.4, transition: 'flash', cam: { preset: 'pullOut' },
      props: { title: 'MUSK MOTION', tagline: 'MAPS · DATA · MOTION', cta: 'Follow for more', sticker: 'rocket', theme: { bg: 'ink', accent: 'orange', text: 'paperLight' } },
    },
  ],
};
