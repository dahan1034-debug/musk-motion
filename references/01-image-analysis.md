# 01 — Analysis of the uploaded reference images

**77 JPG files were uploaded; 74 are unique** (three exist twice: `349473b8…`, `3966e648…`, `67ba2530…`).

Formats: 64 are widescreen 16:9 stills (≈736×414; a few 720×450, 680×382, 550×308, 512×288).
Three are vertical/tall: `3966e648…` (600×849 poster), `d5ba3e79…` (735×1187 tall map), `ee4029ff…` (735×588).
Two are square: `b2455404…` (736×736), `b4ce9ca6…` (660×660). Some are style guides or logo frames, not finished
scenes. They are **reference for look and motion direction** — no original image may be embedded in our output.

## A. The dominant style: "editorial collage explainer"

| Element | What the references show | What we take |
|---|---|---|
| Ground | Warm paper (cream, bone, kraft), light grey newsprint, or one flat saturated colour (red, teal, orange, navy, blue, pink, lavender) | `paper`, `bone`, `paperLight` + flat colour scenes |
| Texture | Visible paper grain, speckles, soft dark blotches at the edges, printer halftone dots, film grain | `MM.paper`, `MM.halftone`, `MM.grain`, `MM.vignette` |
| Photography | Black-and-white **cut-outs** of people/objects with a thick white paper edge, a hard drop shadow and sometimes an offset colour copy behind | vector cut-outs (`MM.sticker`) with white edge + colour offset + halftone shading |
| Accents | One loud colour per frame: signal red, orange, teal, lime, yellow highlighter, pink | `theme.accent` — exactly one hero accent per scene |
| Type | Ultra-bold condensed caps (Anton / Impact / Bebas), grotesque headlines, typewriter/mono captions, big numerals | Anton + Archivo Black + Bebas Neue + Space Mono |
| Data | Hand-drawn jagged line charts, thick arrows, coin stacks, gauges, percentages, ticker numbers | `MM.chart`, `MM.arrow`, `MM.coins`, `MM.gauge`, `MM.counter` |
| Doodles | One-line spirals, speech bubbles, clouds, hearts, bursts, arrows, chalk circles | `MM.doodle`, `MM.bubble`, `MM.rings` |
| Layout | 3–5 independent objects at different depths, overlapping, one clear focal point, generous empty paper | layered "sticker sheet" composition, slight camera push |
| Mood | Serious topic, playful treatment (red title, small running figure, falling coins) | contrast between the dramatised subject and the small human element |

The **style guide card** `b1243518…` states the formula in words: *"CUT-OUT PHOTOGRAPHY · HUMOUR · TEXTURES · BLACK AND WHITE IMAGERY · SIMPLE ILLUSTRATED ELEMENTS"* with a five-dot palette (blue, pale pink, red, olive, cream). Our style system follows it exactly.

## B. Clusters (every unique image)

### 1 — Corporate collage portraits (cream + green)
- `00873bb1…` Cream paper. B&W cut-out speaker in dark suit at right, green glass tower cut-out, green rising chart, green halftone dots, corner labels. *Borrow:* portrait cut-out + glass building + green data accent + generous paper. *Animate:* portrait slides up with white edge, chart draws itself, halftone breathes.
- `1a94295b…` Flat teal-blue field, cut-out figure, white monitor with a red "NO" sticker, torn-paper strip, halftone gradient from the bottom. *Borrow:* "ban" beat = sticker slam + red doodle X.

### 2 — Geopolitics / world affairs (dark navy, maps)
- `064d513f…` Dark world map, highlighted countries with flag chips (US, UK, China, Australia), glow borders. *Borrow:* dark map + glowing route + attribute chips (no flags in our renders).
- `21b00a0f…` Dark map, one region neon-highlighted, mono labels, gradient glow. *Borrow:* the "one hot spot" beat.
- `259df81f…` B&W US Capitol cut-out on paper with a **green gauge** beside it. *Borrow:* `MM.gauge` next to an institution — "how close to the limit?".
- `d2dd9b1a…`, `d5ba3e79…` 3D satellite terrain maps with a glowing region (orange / green) and Cyrillic labels. High-detail map look for thumbnails/B-roll. *Borrow:* relief map + region highlight; our `mapRoute` is the stylised flat version.
- `cf475e64…` Red war-room still: two leaders cut-out over a map table, huge white "VICTORY?!". *Borrow:* one-word poster title + photo collage + map table. **Never copy real politicians**; use abstract figures.

### 3 — Pop-art halftone hands (red, orange, cream)
- `0bf17199…` Red field. Giant halftone hand + megaphone bursts dollar bills; bold scribble lines. *Borrow:* oversized hand as the action object; money flies on a burst ease.
- `42fb6523…` Red field. Halftone hand drops a coin into a piggy bank; a shattered grey piggy bank with flying coins. *Borrow:* before/after in one frame, debris particles.
- `48b82be6…` Red grid. Halftone hand as puppeteer pulling strings on a monitor that shows a falling chart. *Borrow:* control metaphor; strings animate as line draws.
- `596aaf16…` Red grid. Two halftone hands pointing down and up, a cream jagged chart crosses the frame. *Borrow:* the down/up chart frame behind our `crash` logic.
- `5a1ca7c4…` Teal textured ground, orange circle, handshake cut-out between laptop and phone with a white sticker edge. *Borrow:* sticker-edge cut-out on cardboard.
- `6b03df35…` / kraft-grid frames: halftone hands, banknotes, bandage. *Borrow:* kraft + ink + one orange.
- `7f5aea5a…` Blue grid, halftone hand holding white torn paper with a search logo and a rising line. *Borrow:* torn paper + rising line.
- `800440af…` Cream. Two halftone hands on a balance beam: orange striped circle "SKILLS" vs teal square "JOBS". **Source of our `scale` kind.**

### 4 — Founder / tech-company explainers (grey, blue, red)
- `108eb4a5…` Blue field, cut-out founder in a dark jacket, white ring. *Borrow:* subject cut-out on one flat colour.
- `1a65bca6…` Rocket-launch photograph. Real photography — **replaced** by our vector `rocket` sticker.
- `119b81bc…`, `67ba2530…` "CWM / TRENDENCE Beyond Possible": grey paper, concentric orange rings, suit figure with a **circuit-board head**, hand holding a book, AI chip, mono UI chips "Hiring >>>", code lines. *Borrow:* rings + suit/chip figure + mono chips. **Do not** reuse any brand mark.
- `4a2f695b…` Grey. Suit with a rock head at a retro computer, red circle. *Borrow:* object substitution (head → object) + red backplate.
- `4c8ab168…` Orange grid. Founder cut-out gesturing, India map with rupee symbol, code snippets, bowl. *Borrow:* cut-out + country map + currency glyph + tiny props.
- `74bc7043…` Grey. Three B&W businessmen: one runs with a chip head, one reads a newspaper on a paper stack, one runs with a search-engine head, code behind. *Borrow:* "two paths" trio (running vs reading).
- `7104b41e…` Black space. Giant "$8,099" in white, a cracked green cube logo on a pile of $100 bills. *Borrow:* dark hero number + cracked object. **No AI-company logo.**
- `7b6db641…` Off-white crumpled paper. Newspaper headline "Elon Musk Completes $44 Billion Deal to Own Twitter", yellow highlighter, date chip "Oct 27, 2022", cut-out with red outline offset. *Borrow:* the whole `headline` kind.
- `b36605d0…` Cream. Halftone hand with microphone, newspaper, laptop, radio tower, green wave line, dot matrix. *Borrow:* a cluster of media objects around one line.
- `b4ce9ca6…` (square) Blue field, white social-bird logo + blue duotone portrait. *Borrow:* duotone cut-out; **not** the logo.
- `b76b4175…` Grey. Suit figure with a logo-monitor head, hands holding headphones, orange circle, code lines, link icons. **Brand marks not reused.**
- `bdaf932d…` Grey. Retro CRT computer with a logo on screen, torn paper strips, download arrows, "Installing…" progress bar. *Borrow:* retro-tech object + progress UI + torn strips.
- `c22b96dc…` Cream. Collage of browser windows, a post card, shield, magnifier over a ticket, an eye photo, padlock, silhouette, halftone dots. *Borrow:* "investigation board" collage (covered by `trio` + `headline`).
- `fedb6db0…` White. Retro computer with giant lips on screen, robot arm, rainbow halftone arch, tiny person. *Borrow:* scale contrast (huge machine / tiny human).
- `ffd4be32…` Grey. B&W photo of a tech CEO with a **pink brain inside the monitor head**, halftone arrow, code. *Borrow:* "brain inside the machine" → `bust`/`monitor` stickers + pink blob.
- `2faa34f5…` Light paper. B&W man with a cracked head, cracked app-icon tiles, red display word "ADDICTION". *Borrow:* one red word + cracked-object metaphor. **App logos are trademarked** — ours are generic.
- `2b8e53f9…` Blue diagonal split collage with figures and torn paper. *Borrow:* diagonal split as composition/transition.
- `2a957f69…` White. Halftone hands typing on a laptop, paper strips, dark-blue accents. *Borrow:* clean B&W "work" beat.
- `349473b8…` Taupe grid. Figure with a monitor head, pointing hand, hourglass, brain, orange triangles, arrows, dotted lines. *Borrow:* information-dense "system" diagram.
- `3966e648…` (tall) White poster. Blue isometric brain platform, B&W scientists in round frames, grid-paper patch, dashed lines. *Borrow:* poster layout for vertical covers.
- `30e0a0be…` Classroom: teacher at a chalkboard with a purple frame, speech bubble "Ms. Smith, can you explain it with visuals?", students, orange paper shapes. *Borrow:* speech-bubble copy inside a scene.
- `538112683…` Grey diagram: brain → network (CETI), branded. *Borrow:* node-network style (dots + links). **No brand.**
- `4a2f695b…` (see above), `b2455404…` (square) Light grey. Two hands writing in a notebook, hand-drawn bar chart + like icon, yellow circle. *Borrow:* "notes + sketch chart" beat.
- `c819f92d…` White. A set of six "Website Illustrations" cards with red/blue paper-cut shapes. *Borrow:* paper-cut shape library; card grid for a `trio` variant.

### 5 — Money, decline, crash (red + cream + ink)
- `9d5024ea…`, `88b37b27…` Beige dot grids / JFK-style collage: rocket, Saturn, dot rows, pixel charts. *Borrow:* beige dotted grid + symbol cluster.
- `a8237b55…` Big red declining arrow, hand pointing, coin stacks dropping, tiny running businessman, green floor. *Borrow:* coin stack + tiny human + giant arrow = instant "loss".
- `a82ee02c…` Red. "DOWNFALL" white type with a soft-drink can and falling chart. *Borrow:* one-word poster + product sticker + chart. **No real product brand.**
- `a899c968…` Lavender. B&W woman at a desk, eyes taped shut, doodle bubble, tiny hearts, cream circle, spiral thought cloud. *Borrow:* pastel base + B&W cut-out + doodles; the `doodle` primitives come from here.
- `d30a6217…` Light blue. B&W woman at a desk with laptop/phone, floating social UI cards. *Borrow:* floating UI cards around a subject.
- `d291ba2d…` Grey. Halftone B&W portrait with solid green bars behind. *Borrow:* duotone halftone portrait + colour block behind.
- `5ca53502…` White torn newspaper: B&W naturalist portrait, typewriter text "wrecking the Plan-et", halftone planet, Earth with a blue water slice, iceberg, polar bear. *Borrow:* typewriter font + torn newspaper + sliced globe metaphor.
- `67ba2530…` Cream with blue circles and clapping-hand cut-outs, news subject in the centre. *Borrow:* repeated round cut-outs as "applause" particles.
- `f61d872a…` Light blue, California map cut-out with seal and halftone trees. *Borrow:* map cut-out + seal stamp (light-mode `mapRoute`).
- `fe578634…` White, B&W Capitol cut-out with a red torn shape behind, US flags. *Borrow:* high-contrast collage; **no flags** in ours.
- `a899c968…` (see above), `2faa34f5…` (see above).

### 6 — Maps, 3D and brand lock-ups
- `596aaf16…` Dark 3D isometric low-poly clay terrain with flags, barbed wire, tanks. *Borrow:* 3D map look for thumbnails (Blender).
- `ee4029ff…`, `fe578634…`, `f303d21f…` close-up cut-outs and social cards. *Borrow:* duotone/cut-out treatments.
- Brand lock-ups seen in the references (must NOT be copied): **CWM**, **TRENDENCE**, **Analytics Insight**, **Analytics India**. Our lock-up is **MUSK MOTION** only.

## C. Copy vs. change

| Keep (the DNA) | Change (original and safe) |
|---|---|
| Paper + ink + ONE accent colour | our own palette names/hex (`02-style-system.md`) |
| Cut-out subject with white edge + hard shadow + colour offset | **vector sticker silhouettes** (`bust`, `monitor`, `rocket`, `chip`, `hand`, `building`, `can`), never real photos of real people |
| Halftone print texture and grain | generated procedurally per frame (deterministic seeds) |
| Giant condensed caps + mono micro-labels | Anton, Archivo Black, Bebas Neue, Inter, Space Mono (SIL OFL) |
| Halftone hands, coin stacks, jagged charts, thick arrows, doodles | drawn by engine primitives |
| Marker highlight behind a key word | `MM.marker` in yellow/teal/pink |
| "One idea per frame, many small props" | encoded in the scene library |

## D. Motion reading of the stills
- **Cut-out with offset colour copy** → the copy slides 24 px into place on `backOut`; the subject lands with a bounce, then floats ±6 px.
- **Charts** → line draws left→right with `cubicInOut`, tip pulses; bars grow with a 60 ms stagger.
- **Coin stacks** → coins drop from above with `bounceOut` and a short squash.
- **Rings** → scale from the centre with `quintOut`, 120 ms stagger, then a slow breathing loop.
- **Marker highlight** → wipes left→right in 0.5 s with a slight skew; never fades in.
- **Type** → slammed (`punch` scale 1.55→1 + 2° rotation settle) or revealed by a hard mask rising from the baseline. Never a plain fade.
- **Halftone dots** → the radius field breathes or travels to keep the surface alive.
- **Scene changes** → whip with streaks, torn-paper wipe, zoom punch, or a 2-frame white flash. Never a slow cross-dissolve.
- **Camera** → almost always a slow push-in (1.00 → 1.09) or a pan, plus a 0.5 px hand-held drift.

These readings became the motion library in `03-motion-engine.md`.
