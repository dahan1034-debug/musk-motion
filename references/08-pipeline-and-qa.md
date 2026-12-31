# 08 — Production pipeline, QA gates and publishing

## 1. Repository map
```
musk-motion/
├── SKILL.md                  ← the skill: rules, workflow, commands, project format
├── README.md   LICENSE   package.json
├── engine/
│   ├── core.js               math, easing, springs, beat clock, palette, fonts
│   ├── textures.js           paper, grid, halftone, grain, vignette, streaks
│   ├── shapes.js             stickers, blobs, torn sheets, arrows, charts, coins, balance, gauge, chips, doodles, marker
│   ├── kinetic.js            title modes, kicker, paragraph, counter, stamp
│   ├── transitions.js        whip, whipUp, paperWipe, iris, zoomPunch, flash, gridWipe, slideUp, cut
│   └── director.js           timeline, camera, shake, renderFrame, formats/safe zones, QA analyzer
├── scenes/library.cjs        hook, crash, scale, bigNumber, mapRoute, headline, trio, outro
├── samples/
│   ├── project-01-attention.cjs   (16:9 — "The 8-Second Rule")
│   ├── project-02-jobs.cjs        (16:9 — "Who Gets the Jobs?")
│   ├── project-03-vertical.cjs    (9:16 — "One Strait")
│   └── renders/                   MP4s + poster PNGs + WAV beats (generated locally)
├── scripts/
│   ├── render.mjs            project → posters + MP4 (Canvas → ffmpeg)
│   ├── render-all.mjs        every sample project
│   ├── qa.mjs                timing/copy/length QA report
│   ├── beat.mjs              original 120 BPM bed + cue SFX → WAV
│   ├── serve.mjs             local preview studio (http://localhost:3000)
│   └── fetch-fonts.mjs       downloads the OFL fonts into assets/fonts/
├── web/index.html            browser preview player (live Canvas, guide overlay, scrub)
├── assets/fonts/             Anton, Archivo Black, Bebas Neue, Inter, Space Mono (OFL, via npm run fonts)
└── references/               01…08
```

## 2. Pipeline
```
BRIEF → RESEARCH → SCRIPT → BEAT SHEET → PROJECT FILE → POSTER CHECK → FULL RENDER → QA → AUDIO → PUBLISH
```
1. **Brief** — topic, audience, platform, duration, goal, accent colour.
2. **Research** — every fact from a primary source; write the source line you will show on screen.
3. **Script & beat sheet** — fill the rhythm sheet from `04-storyboard-patterns.md`; choose the kind per scene.
4. **Project file** — copy the closest sample; change `meta`, `settings`, scenes and `props`. Use `theme` presets.
5. **Poster check (fast)** — stills against the clock; fix overlaps before spending render time:
   `node scripts/render.mjs samples/project-02-jobs.cjs --no-video --poster 1.6,4.6,8.0,11.2,14.0,15.6`
   Look for: title/visual collision, text past the safe line, sticker cut by an edge, number without unit.
6. **Full render** — `node scripts/render.mjs samples/project-02-jobs.cjs` (≈ 0.4–0.8 s per 1080p frame on 2 vCPU).
7. **QA** — `node scripts/qa.mjs …` and watch the film. Check the gates below.
8. **Audio** — narration + music + SFX, mixed to −14 LUFS (see `05-platform-specs.md`).
   `node scripts/beat.mjs samples/project-02-jobs.cjs` then `--audio samples/renders/h-02-who-gets-the-jobs-beat.wav`.
9. **Publish** — cover frame, title, description, sources, hashtags, pinned comment.

## 3. QA gates

### Automatic (`scripts/qa.mjs` → `MM.analyze`)
- Unknown scene kind → **error**
- Scene shorter than the format minimum (2.0 s landscape / 1.2 s vertical) → **warn**
- Any string prop longer than 90 characters → **warn**
- Vertical over 180 s (warn), vertical over 60 s (info), landscape under 8 s (info)
- Prints total runtime, format and fps, plus the scene table

### Manual, per scene (look at the still at ≈ 55 % and ≈ 95 % of the scene)
- [ ] Focal point obvious in under one second
- [ ] Nothing collides (title vs. sticker vs. data vs. doodles)
- [ ] One accent colour only; marker sits behind type
- [ ] Text inside the safe box; vertical bottom 430 px empty of words
- [ ] Sticker has shadow + edge + offset and is not cropped by the frame
- [ ] Counter reached its final value; no number is mid-roll when the scene cuts
- [ ] Motion alive: float / pulse / drift present until the cut

### Manual, per film
- [ ] Hook lands within 2 s; the first frame already shows the subject
- [ ] A cut or a major accent every 1.5–3.5 s
- [ ] Transitions vary but stay within a palette of 3–4
- [ ] Every number has a unit/label or an "illustrative" note
- [ ] Outro holds ≥ 0.6 s after the CTA lands
- [ ] Watch muted: the story still reads
- [ ] Watch with sound: cuts land on the pulse, no clipping

## 4. Performance notes
- 1920×1080, 30 fps: ≈ 0.4–0.8 s per frame on 2 vCPU (software Canvas + x264 medium); a 15.8 s film takes ≈ 3.5 min.
- Speed levers: `--scale 0.75` for draft renders; `settings.grain: 0` for rough timing passes; drop fps to 24 for a preview (publish at 30).
- The paper ground and halftone fields are cached and stamped per frame — keep `seed` values fixed for reproducible renders.

## 5. Making a new episode
- [ ] Copy a sample project → rename slug (`h-03-…` or `v-02-…`)
- [ ] Write the 6–9 beat script to the clock
- [ ] Pick theme presets; vary the accent between scenes (never two red scenes in a row)
- [ ] Replace illustrative numbers with sourced ones; add the source line
- [ ] Render posters → fix layout → render video → QA → audio → publish
- [ ] Add the new project to `scripts/render-all.mjs` and the sample table in `README.md`

## 6. Extending the system
- **New shot kind:** write `function myKind(ctx, lt, scene, env)` in `scenes/library.cjs`, export it in `lib`. Use `env.W/H/portrait` and `scene.props`; no global state.
- **New primitive:** add it to `engine/shapes.js` as `(ctx, p, cfg)` and document it in `references/03-motion-engine.md`.
- **New transition:** add to `MM.TRANSITIONS` as `(ctx, p, A, B, W, H, opt)`.
- **New format:** add to `MM.FORMATS` with its safe zone; engine layouts adapt via `env.portrait`.
