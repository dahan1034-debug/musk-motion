/* Sample 02 — landscape 16:9 — "WHO GETS THE JOBS?" (work + AI explainer). */
module.exports = {
  meta: { title: 'Who Gets the Jobs?', slug: 'h-02-who-gets-the-jobs', format: '16:9', w: 1920, h: 1080, fps: 30 },
  settings: { grain: 0.06, vignette: 0.18, transition: 'paperWipe', transitionDur: 0.36, drift: 0.5 },
  scenes: [
    {
      kind: 'hook', dur: 3.0, cam: { preset: 'pushIn' },
      props: {
        kicker: 'THE WORK SHIFT', title: 'SKILLS\nVS. JOBS', highlight: 0, sub: 'AI does not take your job. It moves the job to whoever can direct it.',
        sticker: 'chip', chip: 'New roles >>>', theme: { bg: 'paperLight', accent: 'orange', title: 'ink', marker: 'teal', sticker: 'ink', offset: 'paperLight' },
      },
    },
    {
      kind: 'scale', dur: 3.6, transition: 'whip', cam: { preset: 'hold' },
      props: {
        title: 'WHICH SIDE GOES DOWN?', kicker: 'ONE BEAM · TWO FORCES', left: 'SKILLS', right: 'JOBS', tilt: 0.3,
        caption: 'When the tool gets cheap, the skill that matters is knowing what to ask it for.',
        theme: { bg: 'paperLight', accent: 'red', left: 'orange', leftStripe: 'tan', right: 'teal', ink: 'ink' },
      },
    },
    {
      kind: 'headline', dur: 3.6, transition: 'zoomPunch', cam: { preset: 'pushIn' },
      props: {
        date: 'SHIFT 02', kicker: 'THE LEDGER', headline: 'THE TASK MOVES\nTO THE OPERATOR', highlight: 1,
        body: 'Routine tasks get automated first. The premium moves to whoever frames the problem.',
        source: '— Musk Motion field note', sticker: 'bust',
        theme: { bg: 'bone', accent: 'red', ink: 'ink', marker: 'yellow' },
      },
    },
    {
      kind: 'trio', dur: 3.4, transition: 'paperWipe', cam: { preset: 'panRight' },
      props: {
        title: 'WHAT TO LEARN',
        items: [
          { sticker: 'monitor', color: 'teal', label: 'PROMPT', sub: 'Ask precise, testable questions' },
          { sticker: 'hand', color: 'yellow', label: 'VERIFY', sub: 'Check facts before you ship' },
          { sticker: 'bust', color: 'pink', label: 'DIRECT', sub: 'Own the outcome, not the click' },
        ],
        theme: { bg: 'paper' },
      },
    },
    {
      kind: 'outro', dur: 2.2, transition: 'flash', cam: { preset: 'pullOut' },
      props: { title: 'MUSK MOTION', tagline: 'EXPLAINERS THAT MOVE', cta: 'Save this reel', sticker: 'rocket', stickerColor: 'ink', theme: { bg: 'orange', accent: 'paperLight', tagline: 'ink', text: 'ink', ink: 'ink' } },
    },
  ],
};
