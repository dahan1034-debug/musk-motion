# 04 — Storyboard patterns (shot recipes and film structures)

A scene is a **beat**. A film is 6–12 beats. Each beat does one job: grab, explain, prove, twist, pay off.

## 1. Script clock (write the voiceover first, then cut it)

| Time | Job | Word budget (English VO) |
|---|---|---|
| 0.0–2.5 s | Hook: the promise or the shock | 6–10 words |
| 2.5–8 s | Frame the problem with one concrete number | 15–22 words |
| 8–16 s | Proof: chart, comparison, map | 22–30 words |
| 16–24 s | The turn ("but…") — the counter-intuitive bit | 18–26 words |
| 24–34 s | Payoff: what it means for the viewer | 22–30 words |
| last 2–3 s | Outro: one action | 4–8 words |

Vertical short: compress to 22–35 s. Landscape: 30–90 s per idea; split longer topics into chapters of 20–30 s with a "chapter card" (`bigNumber` or `headline`).

## 2. Eight shot recipes

### R1 — Poster hook (`hook`, 2.6–3.2 s)
Paper + faint grid. Kicker chip top-left (0.05 s). Accent blob pops behind the visual zone (0.12 s), ring expands (0.30 s). Title slams line by line (0.22 s, +0.18 s/line). Marker wipes under the key word (0.85 s). Sticker drops and bounces (0.42 s), ground shadow (0.55 s). Sub types in (0.95 s). Live chip slides in (1.15 s). Camera `pushIn`. Cut out with `zoomPunch`.

### R2 — Hero number (`bigNumber`, 3.0–3.6 s)
Dark ground + radial glow. Three rings expand (0.15 s), subject sticker bounces inside (0.30 s). Kicker above (0.10 s), giant counter rolls 0→value `expoOut` 1.5 s (0.35 s). Sub copy (1.20 s). Bar field grows with stagger (0.50 s), one bar in `paperLight`. Source note in mono (1.70 s).

### R3 — The cliff (`crash`, 3.2–3.8 s)
Saturated dark ground (red deep) + grid. Title slams top-left (0.05 s). Jagged chart draws left→right `cubicInOut` 1.15 s (0.18 s). Thick accent arrow cuts diagonally (0.80 s). Counter rolls to the negative value (0.55 s). Sticker top-right with ink fill + paper offset (0.55 s). Mono stat rows bottom-right (1.35 s, 140 ms apart).

### R4 — The scale (`scale`, 3.4–4.0 s)
Paper + fine grid. Title mask-up (0.05 s). Kicker (0.25 s). Balance pops `backOut` (0.20 s). Beam tips with `spring(lt,0.5,1.1,5)` — lands, overshoots, settles, breathes. Two badges: striped circle ("old" idea) vs square ("new" idea). Caption types under the beam (1.40 s). Sparkle + star doodles (1.50 s, 1.70 s). Camera `hold`. Best "A vs B" beat in the library.

### R5 — Chokepoint map (`mapRoute`, 3.8–4.5 s)
Deep blue ground, grid, breathing halftone sea. Two abstract landmasses blob in (0.05 s, 0.15 s). Route arrow draws with a glow underlay (0.50 s); thin secondary route (0.90 s). Pins pop with pulsing rings (1.00 s, 125 ms apart) and label chips. Kicker + title mask-up top-left. Legend rows bottom-left (1.90 s). Camera `pushIn` / `panRight`. Vertical variant is the strongest Shorts opener.

### R6 — Newspaper beat (`headline`, 3.4–4.0 s)
Bone paper + dot grid. Date stamp `backOut` (0.10 s). Kicker (0.20 s). Headline mask-up line by line (0.22 s). Yellow marker wipes behind the 2nd line (0.75 s) **behind** the type. Body copy (1.00 s). Typewriter source (1.50 s). Cut-out sticker bottom-right with accent offset, doodle hook arrow pointing at it (1.20 s). Camera `pullOut` or `pushIn`.

### R7 — Three forces (`trio`, 3.2–3.8 s)
Ground + grid. Title slam (0.05 s). Three columns: blob + sticker + verb + one-line sub, 280 ms apart, 70 ms inner stagger. Landscape: row of three at y ≈ 0.54 H. Vertical: stack of three at x ≈ 0.3 W with right-aligned labels. Camera `hold` or slow `panRight`.

### R8 — Brand lock-up (`outro`, 2.0–2.6 s)
Ink / orange / red ground. Rings expand. Chip or rocket sticker. "MUSK MOTION" slams centred. Tagline mono accent under it. CTA chip slides up. Camera `pullOut`. Enter with `flash`. Hold the last 0.6 s with float only.

## 3. Full structures

### A) Landscape explainer — 16 s (sample 01: "The 8-Second Rule")
| # | kind | dur | transition in | job |
|---|---|---|---|---|
| 1 | hook | 3.2 | — | promise + subject |
| 2 | bigNumber | 3.4 | zoomPunch | the core number (8 s) |
| 3 | crash | 3.4 | whip | the consequence (−38 %) |
| 4 | trio | 3.4 | paperWipe | 3 actionable moves |
| 5 | outro | 2.4 | flash | brand + CTA |

### B) Landscape explainer — 30 s (recommended template for YouTube)
1. `hook` 3.0 — the claim  2. `bigNumber` 3.4 — size of the problem  3. `headline` 3.6 — the news/quote
4. `crash` 3.4 — what happened next  5. `mapRoute` 3.8 — where it happens  6. `scale` 3.6 — the two forces
7. `trio` 3.4 — the three lessons  8. `bigNumber` 3.0 — the number to remember  9. `outro` 2.4 — CTA  (≈ 29.6 s)

### C) Vertical short / Reel — 24–32 s
1. `mapRoute` or `hook` 4.0 — instant visual question  2. `crash` 3.6 — the shock number  3. `bigNumber` 3.4 — what it means
4. `scale` 3.6 — the conflict  5. `trio` 3.4 — three facts  6. `outro` 2.4 — follow / save
Cut every 3.4–4.0 s with `whipUp`; one `zoomPunch` at the turn; `flash` into outro.

### D) Chapter card (long-form)
`bigNumber` with `kicker: "PART 02"`, `value: 2`, sub = chapter title, note = "…". 2.2 s. Camera `snap`.

## 4. Copywriting rules for the screen
- Headline = **verb + consequence**: "THE CLIFF", "SKILLS VS. JOBS", "A 3-DAY BLOCKADE".
- Never a full sentence in the poster face; the sentence lives in the sub (max 2 lines).
- Numbers always carry unit + label: `-38%` + `RETENTION DROP AFTER 8 SECONDS`.
- Use digits, not words: `8`, not `eight`.
- One colon or dash maximum per line.
- Arabic scripts: use the display face only for short titles; body in Inter (add an Arabic fallback face if needed); never letter-space Arabic; keep counters in Western digits unless the audience expects Arabic-Indic digits (then render digits as text, not with `counter`).

## 5. Rhythm sheet (print before animating)
```
SCENE  __  kind ______  dur ____  accent ____  ground ____
0.0–0.4  title lands        0.4–0.8  subject enters
0.8–1.2  highlight/number   1.2–1.6  sub / stats
1.6–end  alive (float, pulse, drift)      cut: ____________
```

## 6. What separates a pro scene from an amateur one
1. **One focal point** and a clear eye path: title → subject → data → sub.
2. **Anticipation**: the marker starts *before* the word lands; the arrow tip arrives *after* the line.
3. **Overshoot then settle**: nothing stops at exactly 1.0 on its first frame.
4. **Secondary motion**: after the sticker lands, it floats; after the counter stops, the ring breathes.
5. **Consistent light**: shadows always go down-right (offset 8–12 px, blur 22–34).
6. **Density**: 3–5 objects, never 12. Empty paper is the luxury.
