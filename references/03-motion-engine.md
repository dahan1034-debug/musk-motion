# 03 — The animation brain: timing, easing, transitions, engine API

Motion here is **not** "things appear". It has a grammar: *anticipation → action → overshoot → settle → alive*.

## 1. Time
- Frame rate: **30 fps** (60 fps optional for hero loops). Scene length **2.0–4.2 s**: hook 2.6–3.2, big number 3.0–3.6, outro 2.0–2.6.
- Beat grid: 120 BPM = 0.5 s per beat. Put a cut or a major accent on a beat.
- Rhythm: an event every 0.25–0.45 s in the first second, then every 0.6–0.9 s.
- Entrance window: all main elements on screen by **+1.2 s**; the rest of the scene is *alive* (floats, pulses, drift).
- Transition duration: 0.30–0.38 s (≈ 9–11 frames). Faster than you think.

```
scene time   0.00   0.10   0.22   0.42   0.55   0.85   1.15   1.35   → scene dur
              │bg    │kicker│title │sticker│ring  │marker│sub    │chip/stats│ hold + alive
```

## 2. Easing (the only curves we use)

| Curve | Key | Feel | Use for |
|---|---|---|---|
| quintOut | `quintOut` | fast start, silky stop | slides, wipe, marker, ring expand |
| cubicOut | `cubicOut` | default soft stop | fades, opacity, small moves |
| cubicInOut | `cubicInOut` | slow–fast–slow | chart drawing, camera, route arrows |
| expoOut | `expoOut` | violent start, instant settle | counters |
| backOut | `backOut` | overshoot ≈ 10 % | stickers, badges, chips |
| bounceOut | `bounceOut` | physical drop | stickers dropping from above, coins |
| punch | `punch` | 1.0 → 1.14 → 1.0 | seen in `title(mode:'slam')` |
| settle | `settle` | 1.04 → 1.0 slow | badge landings |
| elasticOut | `elasticOut` | springy | playful CTA, attention pings |
| linear | `linear` | machine | looping noise, dash offset |

Never `linear` for a human-visible move except loops. Never symmetric `cubicInOut` for an entrance (feels late) — use `quintOut`.
**Springs** `MM.spring(t, start, freq, damp)`: freq 1.0–1.3 lazy (balance beam), 2.5–3.2 snappy UI, damp 5–8. The balance uses `spring(lt,0.5,1.1,5)` → settles with a small oscillation like a real beam. **Pulses** `MM.pulse(t,at,dur)` for hit flashes and ring bursts on a cut.

## 3. Motion signatures

| Signature | Recipe | Where |
|---|---|---|
| **Slam** | scale 1.55→1 `punch`, rotation −2°→0, opacity crushed in 0.12 s, per-line stagger 0.14–0.18 s | poster titles (`hook`, `crash`, `outro`) |
| **Mask-up** | clip band rising from the baseline, text travels up inside it, next line +0.16 s | `headline`, `scale` |
| **Pop** | word by word, scale 0.4→1 `backOut`, 0.1 s stagger | playful lines |
| **Type** | character reveal + blinking block caret | typewriter notes, sources |
| **Wipe** | hard clip left→right at 0.7 of line progress | straplines |
| **Marker** | skewed bar grows left→right *behind* text, 0.5 s, starts 0.15 s before the text lands | highlight words |
| **Drop-in sticker** | from −60 px with `quintOut`, scale `bounceOut`, then float ±6 px @ 1.5 rad/s | every cut-out |
| **Offset-in** | colour offset copy slides +24,+24→0 on `backOut` (or stays offset) | cut-out with accent outline |
| **Ring expand** | r 0→target `quintOut`, 3 rings 120 ms stagger, then breathe ±6 px | `bigNumber`, `outro`, `hook` |
| **Chart draw** | polyline trim 0→1 `cubicInOut`, dot at tip while drawing, tip pulses at end | `crash`, `mapRoute` |
| **Counter roll** | value from→to `expoOut` 1.4–1.5 s, opacity ×4 fast | every number |
| **Route draw** | thick arrow trim + glow underlay, second thin route 0.4 s later | `mapRoute` |
| **Pin pulse** | ring r = 34 + 26·sin(3t), white dot, accent core | `mapRoute` |
| **Coin drop** | per coin `bounceOut`, 70 ms stagger, squash on the ellipse | finance beats |
| **Doodle draw** | polyline trim with round caps, 0.5–0.7 s | sparkles, arrows, bursts |
| **Camera push** | z 1.00→1.09 `quadInOut` across the scene + 0.5 px drift | every scene |
| **Whip cut** | outgoing translates −W, incoming +W, `quintOut` 0.32 s, 22 white/yellow streaks | between scenes |
| **Zoom punch** | outgoing scale 1→1.55 + fade, incoming 1.4→1 `quintOut`, 2 frames white | reveal / hard turn |
| **Paper wipe** | ragged diagonal edge sweeps, dark edge shadow, incoming revealed behind | tonal change |
| **Flash cut** | 2–3 frames of `paperLight` + 6-frame shake | "boom" beat, before outro |
| **Grid wipe** | 6×4 tiles scale-in Y with stagger | data / chapter change |
| **Shake** | 0.30 s sine at 74 rad/s, amplitude 9 px × (1−t)² on scene entry | after whip/punch |

## 4. Transitions: which one when

| From → To | Transition | Why |
|---|---|---|
| Hook → proof | `zoomPunch` | confirms the promise, high energy |
| Proof → proof | `whip` | keeps pace, signals "next idea" |
| Light → dark (tone shift) | `paperWipe` or `flash` | paper literally covers the change |
| Into a big number | `iris` or `zoomPunch` | focus on one value |
| Into outro | `flash` | full stop, then brand |
| Vertical and fast | `whipUp` | feels natural in a thumb-scroll |
| Chapter / data grid | `gridWipe` | structure |

Never: slow cross-dissolve, 3D cube spin, star wipe, anything longer than 0.4 s.

## 5. Camera language (`MM.CAMS`)

| Preset | z0→z1 | Feel | Use |
|---|---|---|---|
| `hold` | 1→1.03 | barely alive | text-heavy scenes |
| `pushIn` | 1→1.09 | attention narrows | hook, big number, map |
| `pushHard` | 1→1.22 | panic / urgency | crash |
| `pullOut` | 1.12→1 | reveal the whole picture | outro, headline |
| `panLeft` / `panRight` | x ±40 | scanning | wide charts, maps, trios |
| `panUp` | y +40→−40 | rise | "up" stories |
| `tiltDown` | y −30→40 | fall | crash, loss |
| `dutch` | roll −0.02→+0.015 rad | unease | warning / scandal |
| `snap` | 1.16→1 `quintOut` | hard landing | after a flash cut |

Every scene also gets `drift` (default 0.55 px) — a slow hand-held wobble. Without it the frame looks digital.

## 6. Layering and depth (paint order)
1. Paper ground + grid  2. Large tint blob / glow (rgba(accent,0.12–0.18))  3. Rings, glow halos
4. Ground shadow ellipse  5. Cut-out sticker (own shadow + offset + halftone)  6. Data layer (charts, arrows, pins)
7. Type layer (kicker → title → marker behind it → sub → chips)  8. Doodles and small props  9. Global grain + vignette
Overlap rule: the subject may overlap the title's trailing edge, never the words. Check at 1.0 s and at the end of the scene.

## 7. Engine API reference
Load order (Node): `core`, `textures`, `shapes`, `kinetic`, `transitions`, `director` → global `MM`.
In a browser include the same files with `<script>` tags (the preview studio does this).

### core
```js
MM.clamp(v,a=0,b=1)      MM.lerp(a,b,t)          MM.invlerp(a,b,v)       MM.mix(arrA,arrB,t)
MM.remap(v,a,b,c,d)      MM.rgba(hex,alpha)      MM.shade(hex,+/-f)      MM.mixHex(a,b,t)
MM.E                     // easing table
MM.ease('quintOut', 0.4) MM.bezier(x1,y1,x2,y2)  // CSS-like curve
MM.prog(t, start, dur, ease)     // tween 0→1
MM.spring(t, start, freq, damp)  // damped spring 0→1 (overshoots)
MM.seq(t, [{at,dur,from,to,ease}, ...])   // multi-stage value
MM.pulse(t, at, dur)             // decaying hit
MM.beat(t, bpm, sub)             // beat phase 0..1
MM.rng(seed)                     // deterministic RNG (use for every random layout)
MM.PALETTE  MM.ACCENTS  MM.FONTS  MM.FONT_STACK
```
### textures
```js
MM.paper(ctx,{w,h,fill,seed,blotch,speck,edge})
MM.grid(ctx,{x,y,w,h,cell,color,alpha,width,type:'line'|'dot',offsetX,offsetY})
MM.halftone(ctx,{x,y,w,h,cell,color,alpha,radiusFn,angle,shape:'dot'|'square'|'diamond',clipPath})
MM.halftoneImage(w,h,{...cfg,key})   // pre-rendered, cached layer → ctx.drawImage
MM.HALFTONE // {fadeRight,fadeLeft,fadeDown,fadeUp,radial(cx,cy),band(c,strength),stripes(n),flat(k)}
MM.grain(ctx,{w,h,amount,frame,scale})   MM.vignette(ctx,{w,h,strength})   MM.streak(ctx,{x,y,w,h,color,alpha,progress})
```
### shapes — every primitive is `(ctx, p, cfg)`, `p` = raw 0→1 appearance progress
```js
MM.sticker(ctx,p,{x,y,s,kind,rot,color,edge,offset,offsetDx,offsetDy,halftone,enter,flip,label})
MM.paperCard(ctx,p,{x,y,w,h,rot,fill,enter,shadow,radius,from,border})
MM.tornSheet(ctx,p,{x,y,w,h,fill,rot,seed,tear,from})
MM.gridSheet(ctx,p,{x,y,w,h,cell,rot,fill,line,alpha,from,border})
MM.blob(ctx,p,{x,y,w,h,color,seed,rot,points,wobble,shadow,alpha})   // torn organic colour shape
MM.arrow(ctx,p,{pts:[[x,y],...],color,width,head,shadow})           // trim-drawn arrow
MM.chart(ctx,p,{x,y,w,h,values:[0..1],color,width,area,dot})        // jagged line, left→right
MM.bars(ctx,p,{x,y,w,h,values,color,gap,radius,top,labels,highlight,highlightColor})
MM.coins(ctx,p,{x,y,n,r,color,stagger})      MM.gauge(ctx,p,{cx,cy,r,value,ticks,color,track,needle})
MM.balance(ctx,p,{cx,cy,beam,tilt,left:{label,fill,stripe,shape},right:{...},color})
MM.badge(ctx,p,{x,y,r,shape:'circle'|'square',fill,text,stripe,textColor,rot})
MM.chip(ctx,p,{x,y,w,h,label,fill,color,arrow,size,from})            // UI pill with ">>>" wave
MM.bubble(ctx,p,{x,y,w,h,text,tail:'bl'|'br'|'r',fill,size,rot,font})
MM.tape(ctx,p,{x,y,w,h,rot,color})            MM.ring(ctx,p,{cx,cy,r,color,width,from})
MM.rings(ctx,p,{cx,cy,r,n,gap,color})          MM.marker(ctx,p,{x,y,w,h,color,skew})
MM.doodle(ctx,p,{type:'spiral'|'cloud'|'squiggle'|'burst'|'star'|'spark'|'heart'|'check'|'x'|'underline'|'speech'|'hook',x,y,s,color,rot,width})
MM.ground(ctx,p,{x,y,w,h,alpha})               // soft contact shadow
MM.arrowHead(ctx,x,y,angle,size,color)
```
### kinetic type
```js
MM.title(ctx,p,{text,x,y,size,color,font:'display'|'head'|'cond'|'body'|'mono'|'type',align,lineHeight,
                tracking,mode:'slam'|'maskUp'|'fall'|'pop'|'type'|'wipe'|'track',perLine,maxW,shadow,underline})
MM.kicker(ctx,p,{text,x,y,size,color,bg,align,font,weight,tracking})
MM.paragraph(ctx,p,{text,x,y,w,size,color,font,weight,lineHeight,align,stagger,alpha})  // auto-wrap
MM.counter(ctx,p,{x,y,from,to,size,maxW,color,font,prefix,suffix,decimals,pad,sep,align,shadow})
MM.stamp(ctx,p,{text,x,y,size,bg,color,rot})       // date chip / rubber stamp
MM.fitSize(ctx,text,maxW,size,font,weight)  MM.fontStr(size,font,weight)  MM.drawLine(...)
```
### transitions & director
```js
MM.applyTransition(ctx,kind,p,A,B,W,H,opt)   // A/B are draw callbacks(ctx)
MM.TRANSITIONS // cut, whip, whipUp, paperWipe, iris, zoomPunch, flash, gridWipe, slideUp
MM.renderFrame(ctx, project, t, lib, {guides:false})
MM.FORMATS  MM.CAMS  MM.timeline(project)  MM.totalDuration(project)
MM.analyze(project, lib)  MM.report(project, lib)
```

## 8. Writing a custom scene kind
```js
function myScene(ctx, lt, scene, env) {
  const { W, H, portrait } = env;              // env also has fmt (safe zones), total, t
  const pr = scene.props, th = pr.theme || {};
  MM.paper(ctx, { w: W, h: H, fill: MM.PALETTE[th.bg || 'paper'], seed: 101 });
  MM.title(ctx, MM.prog(lt, 0.2, 0.9, 'quintOut'), { text: pr.title, x: 132, y: 250, size: 220, mode: 'slam', color: MM.PALETTE[th.title || 'ink'], maxW: W * 0.5 });
}
const lib = require('../scenes/library.cjs'); lib.myScene = myScene;
```
Rules for custom scenes: no hard-coded frame size (always use `W`, `H`, `portrait`), no `Math.random()` (use `MM.rng(seed)`), no state kept between frames, and every element must finish its entrance before the scene ends.
