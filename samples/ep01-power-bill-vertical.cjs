/* Episode 01 — vertical 9:16 — "THE POWER BILL" (Short / Reel cut of the same episode).
   Sources: IEA, Energy and AI (April 2025); Lawrence Berkeley National Laboratory (2024). */
module.exports = {
  meta: { title: 'The Power Bill', slug: 'v-02-power-bill', format: '9:16', w: 1080, h: 1920, fps: 30 },
  settings: { grain: 0.07, vignette: 0.24, transition: 'whipUp', transitionDur: 0.32, drift: 0.45 },
  scenes: [
    {
      kind: 'hook', dur: 3.4, cam: { preset: 'pushIn' },
      props: {
        kicker: 'CASE FILE 01 · ENERGY', title: 'THE POWER\nBILL', highlight: 1, sticker: 'chip',
        theme: { bg: 'paper', accent: 'orange', title: 'ink', marker: 'yellow', sticker: 'ink', offset: 'paperLight' },
      },
    },
    {
      kind: 'bigNumber', dur: 3.4, transition: 'zoomPunch', cam: { preset: 'hold' },
      props: {
        kicker: 'DATA CENTRES · WORLD · 2024', value: 415, suffix: ' TWh', from: 0, sticker: 'monitor',
        sub: "About 1.5% of the world's electricity. And rising.", bars: [0.3, 0.5, 0.6, 0.75, 0.9, 1.0], highlight: 5,
        note: 'Source: IEA, Energy and AI (April 2025)',
        theme: { bg: 'navy', accent: 'orange', text: 'paperLight' },
      },
    },
    {
      kind: 'scale', dur: 3.6, transition: 'whipUp', cam: { preset: 'hold' },
      props: {
        title: 'THE AI BOOM', kicker: 'ONE BEAM · TWO FORCES', left: 'MORE AI', right: 'THE BILL', tilt: 0.26,
        caption: 'Cheaper AI hides a bigger power bill.',
        theme: { bg: 'paperLight', accent: 'red', left: 'orange', leftStripe: 'tan', right: 'teal', ink: 'ink' },
      },
    },
    {
      kind: 'bigNumber', dur: 3.4, transition: 'whipUp', cam: { preset: 'hold' },
      props: {
        kicker: 'PROJECTED · 2030', value: 945, suffix: ' TWh', from: 0, sticker: 'rocket',
        sub: 'More than double 2024. AI is the main driver.', bars: [0.45, 0.6, 0.72, 0.85, 0.95, 1.0], highlight: 5,
        note: 'Source: IEA (2025) — projection',
        theme: { bg: 'ink', accent: 'lime', text: 'paperLight' },
      },
    },
    {
      kind: 'trio', dur: 3.4, transition: 'paperWipe', cam: { preset: 'hold' },
      props: {
        title: 'THREE LIMITS',
        items: [
          { sticker: 'building', color: 'red', label: 'THE GRID', sub: 'New lines take years' },
          { sticker: 'chip', color: 'teal', label: 'THE RACKS', sub: 'Each one draws more power' },
          { sticker: 'hand', color: 'orange', label: 'THE BILL', sub: 'Someone pays for the load' },
        ],
        theme: { bg: 'paper' },
      },
    },
    {
      kind: 'outro', dur: 2.4, transition: 'flash', cam: { preset: 'pullOut' },
      props: { title: 'MUSK MOTION', tagline: 'ENERGY · DATA · MOTION', cta: 'Save this reel', sticker: 'rocket', theme: { bg: 'ink', accent: 'orange', text: 'paperLight' } },
    },
  ],
};
