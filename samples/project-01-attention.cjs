/* Sample 01 — landscape 16:9 — "THE 8-SECOND RULE" (attention / retention explainer). */
module.exports = {
  meta: { title: 'The 8-Second Rule', slug: 'h-01-eight-second-rule', format: '16:9', w: 1920, h: 1080, fps: 30 },
  settings: { grain: 0.065, vignette: 0.22, transition: 'whip', transitionDur: 0.34, drift: 0.5 },
  scenes: [
    {
      kind: 'hook', dur: 3.2, cam: { preset: 'pushIn' },
      props: {
        kicker: 'CASE FILE 01 · ATTENTION', title: 'THE 8-SECOND\nRULE', highlight: 1, sub: 'Viewers decide in 8 seconds. Here is how the best clips win them.',
        sticker: 'bust', chip: 'Watch the timer',
        theme: { bg: 'paper', accent: 'red', title: 'ink', marker: 'yellow', sticker: 'ink', offset: 'paperLight' },
      },
    },
    {
      kind: 'bigNumber', dur: 3.4, transition: 'zoomPunch', cam: { preset: 'pushIn' },
      props: {
        kicker: 'AVERAGE VIEW TIME', value: 8, prefix: '', suffix: 's', from: 0, sticker: 'monitor',
        sub: 'That is the window before a viewer swipes away.',
        bars: [0.3, 0.5, 0.42, 0.66, 0.58, 0.82, 0.7, 0.95], highlight: 7,
        note: 'Illustrative numbers — replace with your own data before publishing.',
        theme: { bg: 'navy', accent: 'orange', text: 'paperLight' },
      },
    },
    {
      kind: 'crash', dur: 3.4, transition: 'whip', cam: { preset: 'panLeft' },
      props: {
        title: 'THE CLIFF', value: -38, suffix: '%', from: 0, label: 'RETENTION DROP AFTER 8 SECONDS',
        sticker: 'bust', stats: ['HOOK: 0–2s', 'PROOF: 2–6s', 'PAYOFF: 6–8s'],
        theme: { bg: 'redDeep', accent: 'orange', number: 'paperLight', title: 'paperLight', obj: 'ink' },
      },
    },
    {
      kind: 'trio', dur: 3.4, transition: 'paperWipe', cam: { preset: 'hold' },
      props: {
        title: 'THREE MOVES',
        items: [
          { sticker: 'bust', color: 'red', label: 'CUT', sub: 'New visual every 1.5–2 seconds' },
          { sticker: 'monitor', color: 'teal', label: 'PROVE', sub: 'One number, one chart, one point' },
          { sticker: 'rocket', color: 'orange', label: 'PUSH', sub: 'Ask for the next action' },
        ],
        theme: { bg: 'paper' },
      },
    },
    {
      kind: 'outro', dur: 2.4, transition: 'flash', cam: { preset: 'pullOut' },
      props: { title: 'MUSK MOTION', tagline: 'HOOK · PROOF · PAYOFF · EVERY 8 SECONDS', cta: 'Follow for more', sticker: 'chip', theme: { bg: 'ink', accent: 'red', text: 'paperLight' } },
    },
  ],
};
