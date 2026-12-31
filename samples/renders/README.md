# samples/renders

Rendered outputs of the sample projects. The repository ships the source projects; the binaries
(MP4, PNG posters, WAV beats) are produced on your machine:

```bash
npm i
npm run fonts                       # if assets/fonts/ is empty
node scripts/beat.mjs samples/project-01-attention.cjs
node scripts/render.mjs samples/project-01-attention.cjs --audio samples/renders/h-01-eight-second-rule-beat.wav
node scripts/render.mjs samples/project-03-vertical.cjs --poster 2.2,6.2 --no-video
```

Expected files after a full `node scripts/render-all.mjs` + `beat.mjs` run:

- `h-01-eight-second-rule.mp4` (1920×1080, 15.8 s, with beat)
- `h-02-who-gets-the-jobs.mp4` (1920×1080, 15.8 s, with beat)
- `v-01-one-strait.mp4` (1080×1920, 13.6 s, with beat)
- `<slug>-beat.wav` (original 120 BPM bed + cue SFX)
- `<slug>-poster-<time>.png` (stills for cover / thumbnail / review)
