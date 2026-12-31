# 07 — Tools, libraries, fonts and assets (research notes)

> **Research note.** During the build of this repo every web-search call (direct and from a research
> sub-agent) returned "temporarily unavailable". The list below comes from the author's working
> knowledge plus a second-pass desk review with canonical source URLs. Everything this repo depends
> on was **tested locally** (ffmpeg, @napi-rs/canvas, the fonts, the renderer). Verify versions,
> licences and platform limits on the official pages before production use.
> Confidence: high for tool roles and most licences; **low** for exact prices, for Theatre.js, and for
> the exact pixel values of the social-media safe zones (neither platform publishes them).

## 1. What this repo uses (zero-friction stack)

| Tool | Role | Why | Verified locally |
|---|---|---|---|
| **Node.js ≥ 18** | runtime for engine, renderer, scripts | no build step, one language | v24 ✔ |
| **@napi-rs/canvas** (MIT) | Canvas 2D in Node (same API as the browser) | prebuilt native binary, no system libraries, fast | ✔ |
| **ffmpeg** (LGPL/GPL build) | frames → H.264 MP4, muxing, loudness | universal, scriptable | ✔ libx264 + aac |
| **Browser Canvas 2D** | the same engine runs live in Chrome for preview | identical drawing code | ✔ via `scripts/serve.mjs` |
| **Google Fonts (SIL OFL)** | Anton, Archivo Black, Bebas Neue, Inter, Space Mono | free for commercial use, redistributable | ✔ |

Pipeline: `engine` draws a frame on a Canvas → raw RGBA buffer → ffmpeg stdin → H.264. No headless browser, no GPU.

## 2. Alternatives for programmatic motion graphics

| Tool | Stack | Licence | Best at | Fit with Musk Motion |
|---|---|---|---|---|
| **Remotion** | React + TS, renders via headless Chromium + FFmpeg | proprietary "Remotion License": free for individuals and companies ≤ 3 people, paid Company License for larger teams (remotion.dev/license) | building video in React, preview, data-driven videos, Lambda/Cloud rendering | excellent if you prefer JSX; wrap engine primitives as `<Scene>` |
| **Motion Canvas** | TypeScript generator timelines, Vite preview | MIT (motioncanvas.io) | explanatory animations with code timelines | good for long narrated tutorials |
| **Revideo** | TypeScript (Motion Canvas fork for video-as-code + API) | Apache-2.0 (verify) | server-side rendering of parameterised templates | alternative to Remotion without React |
| **Manim** (Community) | Python | MIT (docs.manim.community) | mathematical/technical animation (3Blue1Brown style) | best for equations and geometry |
| **GSAP** | JS animation library | free for commercial use (GSAP Standard License); former Club plugins free since GSAP 3.13 (2025) | timelines, SplitText, SVG draw, ScrollTrigger | could replace our easing layer in a web build |
| **Anime.js** | JS animation library (v4) | MIT | lightweight DOM/SVG/object animation | alternative for web widgets |
| **Motion / Motion One / Framer Motion** | JS animation | MIT core (+ optional Motion+) | WAAPI springs, UI-like motion | interactive landing pages around videos |
| **Rive** | .riv runtime + editor | editor commercial (free tier); runtimes open source (verify) | interactive/state-machine motion for apps | overkill for MP4; future interactive version |
| **Lottie / LottieFiles** | JSON vector animation + players | open format; lottie-web MIT, iOS/Android Apache-2.0 | small looping icons | looping badges inside a Remotion build |
| **Theatre.js** | motion design editor for the web | **licence unverified** | hand-keyframed motion in the browser | optional authoring layer |
| **Satori** (Vercel) | HTML/CSS → SVG/PNG | MIT | programmatic thumbnails and stills | bulk cover images |
| **Blender** | 3D (bpy scriptable) | GPL-3.0 | 3D maps, low-poly terrain, camera moves | the right tool for real 3D map terrain |
| **After Effects** | industry standard | subscription | complex compositing, plugins (Overlord, Flow, Duik) | AE can reproduce the look; the engine is faster and repeatable |
| **DaVinci Resolve / Kdenlive / Shotcut** | NLEs | free / GPL | final assembly, colour, sound mix, loudness | add narration and music to engine output |
| **CapCut** | mobile/desktop NLE | free + paid | platform-native captions and trends | fast finishing; do not rely on its stock to keep originality |
| **Cloud render APIs** (Remotion Cloud, Revideo Cloud, Shotstack, Creatomate, JSON2Video, Plainly) | commercial | template/JSON → MP4 at scale | scale renders, personalised variants | optional later; local ffmpeg is enough to start |
| **AI video models** (Sora 2, Veo 3.x, Runway Gen-4.x, Luma Ray, Kling, Hailuo/Seedance, Pika; open weights: Wan 2.x Apache-2.0, LTX-Video, Mochi, CogVideoX, HunyuanVideo with custom terms) | mostly commercial; check each model card | text/image → video, some with native audio | B-roll only — **not** for this style: collage explainers must stay vector-clean, and synthetic people hit our face rules. If used, disclose (YouTube altered/synthetic content flag) |

## 3. AI-assisted helpers (optional)

| Need | Options to evaluate | Caution |
|---|---|---|
| Narration (TTS) | ElevenLabs, OpenAI TTS, Google Cloud TTS, Piper (local, MIT) | disclose synthetic voice; never clone a real person without consent |
| Captions / SRT | Whisper (MIT, local) + `ffmpeg` burn-in | always proof-read numbers and names |
| Imagery | any image generator, or hand-drawn vector art | keep "no real faces / no brands"; do not mix photoreal AI people into the collage |
| Music | YouTube Audio Library, licensed stock, or the built-in `scripts/beat.mjs` synthesiser | originality protects monetisation; keep a pulse at 100–120 BPM |
| Up-scaling / interpolation | RIFE, Topaz | 30 fps is enough; do not interpolate graphic animation (it smears type) |

## 4. Asset sources (licence-checked categories)
- **Fonts:** Google Fonts (OFL) — the five in this repo; also Archivo Narrow, IBM Plex Mono.
- **Icons/props:** draw them with the engine (`SIL` paths). If you need more: Kenney.nl (CC0), Lucide (ISC), Tabler (MIT).
- **Paper textures:** `MM.paper` (preferred) or CC0 scans (Wikimedia Commons).
- **Sound effects:** freesound.org (check each licence), Mixkit free tier, or synthesise in Node.
- **Footage (only licensed/owned):** Pexels/Pixabay licences, paid subscriptions. Frame it inside the collage (white edge + shadow); never for faces in this style.
- **Maps:** Natural Earth (public domain) via a licensed renderer for real geography; our map is abstract on purpose.

## 5. Deeper craft references
- Motion principles: anticipation, follow-through, overlap; 12 principles of animation applied to UI motion.
- Kinetic typography: word-level stagger, mask reveals, baseline travel.
- Editorial collage tradition: paper cut-out + halftone print + offset colour (zine/poster lineage).
- Data storytelling: one number per scene, direct labels instead of legends, annotation over axes.
- YouTube/Instagram creator education pages for current limits and monetisation policies.

## 6. Platform limits — second-pass check

| Fact | Working value | Source / status |
|---|---|---|
| YouTube Shorts max length | **3 minutes (180 s)** since Oct 2024 | support.google.com/youtube/answer/10059070 |
| YouTube vertical size | 9:16, 1080×1920, 24–30 fps, H.264 + AAC | support.google.com/youtube/answer/6375112 |
| YouTube vertical safe zone | top ≈ 180–250, bottom ≈ 320–420, right ≈ 120–150 px | community convention |
| Instagram Reels max length | **3 minutes** since Jan 2025 | about.instagram.com/blog · help.instagram.com/1038071743007909 |
| Instagram Reels size | 1080×1920, 30 fps, H.264, ≈ 5–9 Mbps | help.instagram.com |
| Instagram feed video (2025+) | 4:5 → 1080×1350 preferred; 1:1 accepted | help.instagram.com |
| Instagram safe zone | top ≈ 220–250, bottom ≈ 420–600, right ≈ 100–150 px | community convention |
| Cross-post safe core | keep the subject inside a centred ≈ 1080×1350 region | survives Reels + Shorts + feed crop |

`MM.FORMATS['9:16']` uses top 250 / bottom 430 / right 150 / left 70 — inside these practical limits.

## 7. Verification commands (run in the repo)
```bash
node -v                                   # ≥ 18
ffmpeg -hide_banner -encoders | grep 264  # libx264 available
npm i && ls node_modules/@napi-rs         # canvas binary installed
npm run fonts && ls assets/fonts          # five OFL families
node scripts/qa.mjs samples/project-01-attention.cjs
```
