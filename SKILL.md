---
name: musk-motion
description: Build editorial-collage explainer videos (motion graphics) for YouTube (16:9) and Instagram/Shorts (9:16). Use when the user asks for an animated explainer, a reel/short, a data story, a kinetic-typography poster video, a "documentary collage" style graphic, or any motion-graphics video with bold type, paper texture, halftone, cut-out stickers, charts and transitions. Includes the Musk Motion engine (Canvas 2D), scene library, renderer (ffmpeg), style rules, platform specs, forbidden-content policy and QA.
license: MIT
---

# Musk Motion — motion-graphics skill

Musk Motion turns an idea into a finished, moving explainer video: hook, proof, payoff.
The look is **editorial collage**: warm paper, black halftone cut-outs, one loud accent colour,
giant condensed type, hand-drawn doodles, charts, maps and fast, confident motion.
It works for landscape (1920x1080, YouTube) and vertical (1080x1920, Shorts / Reels).

The repo ships:
- `engine/` — the motion engine (timeline, easing, textures, collage shapes, kinetic type, transitions, director).
- `scenes/library.cjs` — 8 reusable shot kinds (`hook`, `crash`, `scale`, `bigNumber`, `mapRoute`, `headline`, `trio`, `outro`).
- `samples/` — three worked projects (two 16:9, one 9:16) and their renders.
- `scripts/` — `render.mjs` (Canvas → frames → ffmpeg MP4), `qa.mjs`, `render-all.mjs`, `beat.mjs`, `serve.mjs`, `fetch-fonts.mjs`.
- `references/` — the deep rules. Read the one you need before you design.

## Non-negotiable rules (15-year editor's shortlist)

1. **Hook in 0-2 s.** First frame must already show the subject and a big promise. No logos, no intros.
2. **One idea per scene.** 2-4 seconds per scene. New visual information every 1.5-2 s.
3. **Every scene moves.** No static hold longer than ~0.4 s. If nothing moves, add a camera drift, a marker wipe or a micro-float.
4. **One hero accent per scene.** Everything else is paper, ink or a neutral. Accents: red, orange, teal, blue, pink, lime, yellow, green, periwinkle.
5. **Text:** max 5 words per headline, max 3 lines, max ~40 characters of body copy on screen. Kill fillers.
6. **Numbers need a source or a label.** Illustrative numbers are marked "illustrative". Never invent a real-looking statistic without a source line.
7. **Sound is part of the edit.** Cuts land on the beat. Add a whoosh for transitions, a tick for counters, a thud for slam titles.
8. **Respect safe zones.** Vertical: keep key content inside the centre of the frame (top 250 px, bottom 430 px, right 150 px are covered by app UI).
9. **No third-party logos, brand marks, celebrity photos or copyrighted assets** unless the user owns them and asks for them. See `references/06-forbidden-content.md`.
10. **Finish every video with a QA pass** (`node scripts/qa.mjs`) and a human watch at 100 % on a phone.

## Workflow

```
1. BRIEF        Goal, audience, platform, duration, tone, one core message.
2. RESEARCH     Verify every fact, number and quote. Save sources.
3. SCRIPT       Write to the clock: hook (0-2s) -> context -> proof -> turn -> payoff -> CTA.
4. BEAT SHEET   Split the script into scenes of 2-4 s. Choose a shot kind per scene.
5. DESIGN       Pick the paper/ink pair and ONE accent per scene from the palette.
6. ANIMATE      Write the project file (see "Project file"), use the library kinds.
7. RENDER       node scripts/render.mjs samples/project-xx.cjs --poster 1.6,4.9 --out out.mp4
8. QA           node scripts/qa.mjs  + watch the file. Fix cuts, overlaps, safe zones, audio.
9. PUBLISH      Title, description, cover/thumbnail, captions, hashtags, pinned comment.
```

## Commands

```bash
npm i                                              # @napi-rs/canvas (only dependency)
npm run fonts                                      # restore the OFL fonts if assets/fonts/ is empty
node scripts/render.mjs samples/project-01-attention.cjs                # MP4 → samples/renders/
node scripts/render.mjs samples/project-01-attention.cjs --poster 1.6,4.9 --no-video   # stills (PNG)
node scripts/beat.mjs samples/project-01-attention.cjs                  # original 120 BPM bed (WAV)
node scripts/render.mjs samples/project-01-attention.cjs --audio samples/renders/h-01-eight-second-rule-beat.wav
node scripts/qa.mjs samples/project-01-attention.cjs                   # timing / copy QA
node scripts/render-all.mjs                                            # every sample project
node scripts/serve.mjs                                                 # local preview studio (browser)
```
Needs `ffmpeg` with `libx264` on PATH.

## Project file (the script that becomes the film)

```js
module.exports = {
  meta: { title: 'The 8-Second Rule', slug: 'h-01-eight-second-rule', format: '16:9', w: 1920, h: 1080, fps: 30 },
  settings: { grain: 0.065, vignette: 0.22, transition: 'whip', transitionDur: 0.34, drift: 0.5, shake: true },
  scenes: [
    { kind: 'hook',   dur: 3.2, cam: { preset: 'pushIn' },
      props: { kicker: 'CASE FILE 01', title: 'THE 8-SECOND\nRULE', highlight: 1,
               sub: 'Viewers decide in 8 seconds.', sticker: 'bust',
               theme: { bg: 'paper', accent: 'red', title: 'ink', marker: 'yellow' } } },
    { kind: 'bigNumber', dur: 3.4, transition: 'zoomPunch', cam: { preset: 'pushIn' },
      props: { kicker: 'AVERAGE VIEW TIME', value: 8, suffix: 's', sticker: 'monitor', theme: { bg: 'navy', accent: 'orange' } } },
    // ...
  ],
};
```
`transition` on a scene is the way IN to that scene. Durations are seconds. Total length = sum of `dur`.

## Shot kinds (props are documented in `scenes/library.cjs`)

| kind | Use it for | Key props |
|---|---|---|
| `hook` | Opening poster: big promise + subject cut-out | `title`, `highlight`, `kicker`, `sub`, `sticker`, `chip`, `theme` |
| `crash` | Falling chart + giant negative number | `title`, `values`, `value`, `prefix/suffix`, `label`, `stats`, `sticker` |
| `scale` | Weigh two forces (A vs B) | `title`, `kicker`, `left`, `right`, `tilt`, `caption` |
| `bigNumber` | One hero number with rings + bar field | `value`, `from`, `prefix/suffix`, `kicker`, `sub`, `bars`, `sticker`, `note` |
| `mapRoute` | Stylised map, route arrows, pins, labels | `title`, `kicker`, `pins`, `legend`, `theme.land` |
| `headline` | Newspaper headline with marker highlight | `headline`, `highlight`, `date`, `body`, `source`, `sticker`, `size` |
| `trio` | Three supporting points in a row | `title`, `items[{sticker,color,label,sub}]` |
| `outro` | Brand lock-up + CTA | `title`, `tagline`, `cta`, `sticker` |

## Engine cheat-sheet

```js
const { prog, spring, ease, title, sticker, chart, arrow, counter, blob, marker, rings, kicker, paragraph, stamp, chip } = MM;
prog(lt, 0.4, 0.8, 'quintOut')        // ease a value from 0→1 starting at 0.4 s over 0.8 s
spring(lt, 0.4, 1.1, 5)               // damped spring with overshoot
title(ctx, p, { text:'A\nB', x, y, size, mode:'slam'|'maskUp'|'pop'|'type'|'wipe'|'track', color, align })
sticker(ctx, p, { x, y, s, kind:'bust'|'hand'|'monitor'|'building'|'can'|'rocket'|'chip', color, offset, edge })
```
Full API: `references/03-motion-engine.md`. Transitions: `whip`, `whipUp`, `paperWipe`, `iris`, `zoomPunch`, `flash`, `gridWipe`, `slideUp`, `cut`.
Cameras: `hold`, `pushIn`, `pushHard`, `pullOut`, `panLeft`, `panRight`, `panUp`, `tiltDown`, `dutch`, `snap`.

## Choosing a format

| | Landscape 16:9 | Vertical 9:16 |
|---|---|---|
| Size | 1920x1080, 30 fps | 1080x1920, 30 fps |
| Platforms | YouTube long-form, embeds, LinkedIn/X | YouTube Shorts, Instagram Reels, TikTok |
| Length | 24 s - 3 min for this style | 12-40 s sweet spot (max 3 min Shorts) |
| Safe area | 90 px sides, 60 top, 90 bottom | top 250, bottom 430, right 150, left 70 |
| Layout | Copy left / visual right | Title top / visual centre / caption bottom |
| Title size | 200-260 px Anton | 180-220 px Anton |

## Read before you build
- `references/01-image-analysis.md` — what the 74 reference images contain and what we borrow.
- `references/02-style-system.md` — colours, type, texture, layout, component anatomy.
- `references/03-motion-engine.md` — timing, easing, transitions, camera, engine API.
- `references/04-storyboard-patterns.md` — scene recipes and full film structures.
- `references/05-platform-specs.md` — export settings, safe zones, metadata.
- `references/06-forbidden-content.md` — what must never appear.
- `references/07-tools-libraries.md` — tools, libraries, fonts, assets to go deeper.
- `references/08-pipeline-and-qa.md` — production checklist and QA gates.
