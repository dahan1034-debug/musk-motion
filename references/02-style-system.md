# 02 — Musk Motion style system

Implemented in `engine/core.js` (`MM.PALETTE`, `MM.FONTS`, `MM.FONT_STACK`) and `engine/textures.js`.

## 1. Colour

### Core neutrals (the stage)
| Name | Hex | Use |
|---|---|---|
| `paper` | `#F1ECE4` | warm newsprint ground — default |
| `paperLight` | `#FAF7F2` | clean cards, cut-out white edge, light type on dark |
| `bone` | `#E9E3D8` | aged paper, newspaper scenes |
| `white` | `#FFFFFF` | sticker edge only |
| `ink` | `#141414` | collage black: type, silhouettes, shadow |
| `inkSoft` | `#2A2A2A` | body copy on paper |
| `graphite` | `#4A4A4A` | secondary copy |
| `slate` | `#6C7380` | metadata, grid on dark |
| `kraft` | `#C9A46B` | torn paper, boxes, tape |
| `tan` | `#C9B79C` | stripes, secondary paper |

### Hero accents (pick ONE per scene)
| Name | Hex | Personality |
|---|---|---|
| `red` | `#E3241B` | alarm, money, danger, "stop" |
| `redDeep` | `#A8120C` | dark scenes for crash / warning |
| `orange` | `#FF6A13` | energy, tech, rings, "next" |
| `orangeHot` | `#F04E23` | emphasis on orange scenes |
| `yellow` | `#FFD400` | marker highlight only |
| `lime` | `#A6E01F` | "go", positive ticker on dark |
| `green` | `#1E9E4A` | growth, pass, gauge-on |
| `mint` | `#25C2A0` | health, fresh data |
| `teal` | `#12A9B8` | cool tech, water, second force |
| `sky` | `#28B4E6` | light data |
| `blue` | `#1E5FD0` | maps, institutions, trust |
| `blueDeep` | `#16357E` | dark map / water ground |
| `periwinkle` | `#6E8BF2` | soft tech accent |
| `lavender` | `#C9C4F2` | human / emotion ground |
| `pink` | `#F5A3C7` | people, care, "soft" ground |
| `pinkHot` | `#F062A6` | emphasis on pink scenes |
| `navy` | `#1B2A4A` | dark ground for big numbers |
| `frost` | `#E4EEF7` | type and lines on blue/navy maps |

### Colour rules
1. **60 / 30 / 10**: 60 % ground (paper or flat colour), 30 % ink (type + silhouettes), 10 % accent.
2. **One hero accent per scene.** A second colour only as a *tint* of the ground (`rgba(accent,0.14)`).
3. On dark grounds, type is `paperLight` or `frost`; accent is for lines, rings, numbers and one word.
4. The marker highlight is `yellow` on paper, `teal` or `accent` on coloured grounds. It always sits **behind** type.
5. Shadows are warm black `rgba(20,16,10,0.28)`, never pure black, never coloured (except the cut-out offset copy).
6. Contrast: body copy ≥ 4.5:1 on its ground. `ink` on `paper` = 15:1. `paperLight` on `red` = 4.2:1 → large type only.

### Scene palettes (`theme`)
```js
const THEMES = {
  paperRed:    { bg:'paper',     accent:'red',    title:'ink', marker:'yellow', sticker:'ink', offset:'paperLight' },
  paperOrange: { bg:'paperLight',accent:'orange', title:'ink', marker:'teal',   sticker:'ink', offset:'paperLight' },
  paperTeal:   { bg:'paper',     accent:'teal',   title:'ink', marker:'pink',   sticker:'ink', offset:'paperLight' },
  paperPink:   { bg:'paper',     accent:'pinkHot',title:'ink', marker:'yellow', sticker:'ink', offset:'paperLight' },
  darkNavy:    { bg:'navy',      accent:'orange', text:'paperLight' },
  darkRed:     { bg:'redDeep',   accent:'orange', number:'paperLight', title:'paperLight', obj:'ink' },
  darkInk:     { bg:'ink',       accent:'red',    text:'paperLight' },
  mapBlue:     { bg:'blueDeep',  accent:'orange', land:'ink' },
  orangeField: { bg:'orange',    accent:'paperLight', tagline:'ink', text:'ink' },
};
```

## 2. Typography

| Role | Family (font key) | Case | 1920×1080 | 1080×1920 | Notes |
|---|---|---|---|---|---|
| Poster display | **Anton** (`display`) | caps | 180–260 px | 160–220 px | 1–2 lines, line-height 0.90–0.94 |
| Editorial headline | **Archivo Black** (`head`) | caps/title | 100–150 px | 96–150 px | newspaper scenes, line-height 1.0 |
| Condensed label | **Bebas Neue** (`cond`) | caps | 60–96 px | 70–96 px | badge text, short verbs |
| Body / sub | **Inter** (`body`) | — | 38–46 px | 40–48 px | max 2–3 lines, 30–40 chars per line |
| Data / kicker | **Space Mono** (`mono`) | caps | 24–32 px | 26–34 px | tracking 2–4 px |
| Typewriter note | Courier New (`type`) | — | 24–28 px | 26–30 px | quotes, source lines |
| Hero numeral | **Anton** | — | 280–380 px | 260–320 px | rolling counter, prefix/suffix inline |

Rules: never set body in the display face; never set a headline in mono; max 2 families per scene; headlines
never below 96 px on a 1080-tall frame; `maxW` fitting is built into `MM.title` and `fitSize` (long words
shrink, they never overflow); left-align paragraphs, centre only on `outro`, `scale`, `trio` labels;
tracking: display 0, mono +2…+4 px, kickers +3 px.

## 3. Texture recipes

| Texture | Engine call | Parameter guidance |
|---|---|---|
| Paper ground | `MM.paper(ctx,{w,h,fill,seed,blotch,speck,edge})` | `blotch` 0.35–0.8, `speck` 0.35–0.6, `edge` 0.2–0.45 |
| Graph/grid paper | `MM.grid(ctx,{cell,color,alpha,width,type})` | paper: cell 44–72, alpha 0.055–0.10; dark: cell 68–96, alpha 0.05–0.08 |
| Halftone print | `MM.halftone / MM.halftoneImage(ctx,{cell,color,alpha,radiusFn})` | cell 10–20 (print dots), 40–60 (chunky); use `MM.HALFTONE.*` |
| Film grain | director `settings.grain` | 0.055–0.075; 0.09 for dark scenes |
| Vignette | director `settings.vignette` | 0.18–0.24 light, 0.3–0.4 dark |
| Torn paper | `MM.tornSheet` | `tear` 16–26 px, fixed `seed` |
| Tape | `MM.tape` | width 120–160, rotate −0.25…0.25 rad |
| Marker highlight | `MM.marker` | height ≈ 0.34 × font size, `skew` −0.08…−0.22 |
| Streaks | `MM.streak`, whip transitions | alpha 0.45–0.55, only during the 0.34 s cut |

## 4. Cut-out sticker anatomy (the signature object)

```
1. drop shadow          rgba(20,16,10,0.30) blur 22, offset (8,12)
2. colour offset copy   translate(+18,+18) fill = accent or paperLight
3. white paper edge     fill+stroke #fff, lineWidth = 2×edge (edge 12–16 px)
4. silhouette fill      ink or paperLight
5. halftone light       white dots fading from top-left, alpha 0.34
6. halftone shade       black dots rising to bottom-right, alpha 0.30
```
Silhouettes: `bust`, `hand`, `monitor`, `building`, `can`, `rocket`, `chip` (also `globe`, `doc` paths).
Sizes: 280–400 px secondary, 520–620 px hero. Rotation −0.08…+0.14 rad. Entrance: `bounceOut` drop from −60 px
with `backOut` scale, then float ±6 px at 1.4–1.6 rad/s. They are **vector stand-ins** for the reference
photography — keep them. Never paste a stock photo of a person over them unless the user supplies licensed footage.

## 5. Layout system

### Landscape 1920×1080
- Safe margins: left/right 132 px, top 120 px, bottom 90 px.
- 12 columns, gutter 32 px. Copy zone = columns 1–6. Visual zone = columns 7–12, focal centre x ≈ 0.76 W, y ≈ 0.57 H.
- Bands: kicker y ≈ 186, title from y ≈ 250, sub y ≈ H−280, chip/CTA y ≈ H−168.
- One focal object per scene, max 3 supporting objects, ≥ 15 % empty paper.

### Vertical 1080×1920
- Safe: top 250, bottom 430, right 150, left 70 → content box **70…930 × 250…1490**.
- Stack: kicker ≈ y 300 → title ≈ y 356 (2–3 lines, ≤ 220 px) → visual centre ≈ y 0.585 H → caption y ≥ H−430−70.
- Never put text in the bottom 430 px or top 250 px. Right 150 px is reserved for like/comment/share.
- Vertical layouts are centred stacks; the title may span the full width.

### Square 1080×1080
- Safe 80/120/80/80. Same as vertical with less stacked height.

## 6. Component sizes (landscape)
| Element | Size |
|---|---|
| Kicker chip | height 64–72, text 28, padX 22 |
| Poster title | 214–246 px, line-height 0.90 |
| Marker bar | height 0.34 × title size, extends 10 px beyond text |
| Sticker hero | 560–620, edge 14, offset (22,22) |
| Blob behind sticker | 1.24 × sticker size, wobble 0.08–0.12, 14–18 points |
| Ring | r = 0.72 × sticker size, width 8 |
| Chart stroke | 18–22 px, round join |
| Arrow shaft | 24–30 px, head 80–92 |
| Counter | 190–340 px |
| Mono label | 26–32 px, tracking 2–4 |
| Body | 38–46 px, line-height 1.45 |

## 7. Do / Don't

| Do | Don't |
|---|---|
| Let paper breathe around the focal object | Fill every corner with props |
| Use one accent, repeat it in 2–3 places | Rainbow palettes per frame |
| Land type hard, then let it sit still | Fade text in slowly |
| Keep silhouettes abstract | Use real photos of real people |
| Keep on-screen words ≤ 5 per headline | Write paragraphs on screen |
| Layer with real depth: shadow, offset, overlap | Flat stickers with no shadow |
| Put a mono label on every number | Present a number with no unit or source |
