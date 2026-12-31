/* Episode 01 — landscape 16:9 — "THE POWER BILL" (AI + electricity explainer).
   Sources: IEA, Energy and AI (April 2025); Lawrence Berkeley National Laboratory (2024). */
module.exports = {
  meta: { title: 'The Power Bill', slug: 'h-03-power-bill', format: '16:9', w: 1920, h: 1080, fps: 30 },
  settings: { grain: 0.065, vignette: 0.21, transition: 'whip', transitionDur: 0.34, drift: 0.5 },
  scenes: [
    {
      kind: 'hook', dur: 3.0, cam: { preset: 'pushIn' },
      props: {
        kicker: 'CASE FILE 01 · ENERGY', title: 'THE POWER\nBILL', highlight: 1,
        sub: 'AI is cheap to use. It is not cheap to power.',
        sticker: 'chip', chip: 'The bill is due >>>',
        theme: { bg: 'paper', accent: 'orange', title: 'ink', marker: 'yellow', sticker: 'ink', offset: 'paperLight' },
      },
    },
    {
      kind: 'bigNumber', dur: 3.4, transition: 'zoomPunch', cam: { preset: 'pushIn' },
      props: {
        kicker: 'DATA CENTRES · WORLD · 2024', value: 415, suffix: ' TWh', from: 0, sticker: 'monitor',
        sub: "About 1.5% of the world's electricity. And the number is rising.",
        bars: [0.3, 0.38, 0.46, 0.52, 0.6, 0.68, 0.8, 0.95], highlight: 7,
        note: 'Source: IEA, Energy and AI (April 2025)',
        theme: { bg: 'navy', accent: 'orange', text: 'paperLight' },
      },
    },
    {
      kind: 'scale', dur: 3.6, transition: 'whip', cam: { preset: 'hold' },
      props: {
        title: 'THE AI BOOM', kicker: 'TWO FORCES', left: 'MORE AI', right: 'THE BILL', tilt: 0.26,
        caption: 'Every cheaper answer hides a bigger appetite for power.',
        theme: { bg: 'paperLight', accent: 'red', left: 'orange', leftStripe: 'tan', right: 'teal', ink: 'ink' },
      },
    },
    {
      kind: 'headline', dur: 3.6, transition: 'paperWipe', cam: { preset: 'pushIn' },
      props: {
        date: 'BY 2028', kicker: 'THE GRID LEDGER', headline: 'UP TO 12%\nOF US POWER', highlight: 1,
        body: 'US data centres used 4.4% of US electricity in 2023. By 2028 they may use 6.7% to 12%.',
        source: '— Lawrence Berkeley National Laboratory, 2024', sticker: 'building',
        theme: { bg: 'bone', accent: 'red', ink: 'ink', marker: 'yellow' },
      },
    },
    {
      kind: 'bigNumber', dur: 3.4, transition: 'whip', cam: { preset: 'pushIn' },
      props: {
        kicker: 'PROJECTED · 2030', value: 945, suffix: ' TWh', from: 0, sticker: 'rocket',
        sub: 'More than double the 2024 level. AI is the main driver.',
        bars: [0.42, 0.5, 0.58, 0.66, 0.74, 0.82, 0.9, 1.0], highlight: 7,
        note: 'Source: IEA, Energy and AI (2025) — projection, not a fact.',
        theme: { bg: 'ink', accent: 'lime', text: 'paperLight' },
      },
    },
    {
      kind: 'trio', dur: 3.4, transition: 'paperWipe', cam: { preset: 'panRight' },
      props: {
        title: 'THREE LIMITS',
        items: [
          { sticker: 'building', color: 'red', label: 'THE GRID', sub: 'New lines take years to build' },
          { sticker: 'chip', color: 'teal', label: 'THE RACKS', sub: 'Each one draws more power' },
          { sticker: 'hand', color: 'orange', label: 'THE BILL', sub: 'Someone pays for the load' },
        ],
        theme: { bg: 'paper' },
      },
    },
    {
      kind: 'outro', dur: 2.4, transition: 'flash', cam: { preset: 'pullOut' },
      props: { title: 'MUSK MOTION', tagline: 'ENERGY · DATA · MOTION', cta: 'Follow for more', sticker: 'chip', theme: { bg: 'ink', accent: 'red', tagline: 'yellow', text: 'paperLight' } },
    },
  ],
};
