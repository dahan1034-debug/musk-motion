# 05 — Platform specs, safe zones and publishing

> Working values used by the engine (`MM.FORMATS`). Platform rules change — re-check the official
> help pages before a big campaign (YouTube Help → Upload; Instagram Help → Reels).

## 1. Canvas formats

| | Landscape | Vertical | Square |
|---|---|---|---|
| Format key | `16:9` | `9:16` | `1:1` |
| Pixels | 1920×1080 | 1080×1920 | 1080×1080 |
| fps | 30 | 30 | 30 |
| Safe top | 60 | **250** | 80 |
| Safe bottom | 90 | **430** | 120 |
| Safe right | 90 | **150** | 80 |
| Safe left | 90 | 70 | 80 |
| Title caps | 200–260 px | 180–220 px | 190–230 px |
| Body size | 38–46 px | 40–48 px | 40–46 px |
| Typical length | 24 s – 3 min | 12–40 s | 15–45 s |

Why the vertical asymmetry: Reels/Shorts overlay the top (search/status), the right column (like, comment, share) and the bottom (caption, username, music, CTA). Keep all words and key objects inside `x 70…930`, `y 250…1490`.

## 2. YouTube

### Long-form (16:9)
- Container: MP4 (H.264 High, yuv420p), AAC audio 48 kHz stereo, faststart (`-movflags +faststart`).
- Video: 1920×1080, 30 fps, 8–12 Mbps is plenty (CRF 18–22 in our renderer).
- Audio: −14 LUFS integrated, true peak ≤ −1 dBTP. Music bed −18 to −22 LUFS under VO.
- Thumbnail: 1280×720 JPG/PNG < 2 MB. Export a 1280×720 crop from the 1920×1080 posters (`--poster`).
- Chapters: first chapter at 0:00; use a `bigNumber` "PART 02" card at each chapter start.
- Keep critical text out of the bottom 90 px; offer an SRT as well.
- End screen: keep the last 2.4 s (outro) free of critical text in the bottom-right 20 %.

### Shorts (9:16)
- 1080×1920, up to **3 minutes** (since Oct 2024); sweet spot 15–40 s.
- Hook in the first **1–2 s**; loop-friendly ending (last frame can flow back to the first).
- Keep text out of top 250 px and bottom 430 px.
- Title ≤ 60 characters; 2–3 hashtags including `#Shorts`.

## 3. Instagram

### Reels (9:16)
- 1080×1920, 30 fps, H.264 + AAC. Length 15–90 s works best (up to 3 min in current builds).
- Cover: a frame from the `hook` at ≈ 1.5 s (title fully landed, subject landed), or a 1080×1920 cover.
- Safe zones: top ≈ 250 px, bottom ≈ 430–500 px, right ≈ 150 px.
- Caption: the first line is the hook (only ~120 characters show before "more").
- Audio: original score (`scripts/beat.mjs`) or licensed tracks. Original audio is safest for reach and monetisation.

### Feed video (1:1 or 4:5)
- 1080×1080 (1:1) or 1080×1350 (4:5). Use `format: '1:1'` (engine supports it) or reframe in the app.
- Keep text out of the bottom 120 px.

## 4. Export commands (what `scripts/render.mjs` does)

```bash
ffmpeg -y -f rawvideo -pix_fmt rgba -s 1920x1080 -r 30 -i - \
  -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -movflags +faststart out.mp4
```
With audio:
```bash
ffmpeg -y -i out.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -shortest final.mp4
ffmpeg -i final.mp4 -af loudnorm=I=-14:TP=-1.0:LRA=9 -c:v copy final_-14lufs.mp4
```

## 5. Sound design rules

| Event | Sound |
|---|---|
| Title slam | low thud / sub hit, 80–120 Hz, 120 ms |
| Sticker land | soft paper slap (dry, short) |
| Marker wipe | short high swish, 180 ms |
| Counter roll | ticking, 30–40 ticks per second, pitch rises slightly |
| Chart draw | rising whoosh 0.9–1.2 s |
| Whip transition | whoosh with fast decay, peaks exactly at the cut frame |
| Flash / zoom punch | impact + 0.5 s air tail |
| Scene bed | minimal pulse 100–120 BPM, low in the mix, ducked under VO |
| Outro | one clean button/stamp sound |

Place a transition sound **2–4 frames before** the cut so the ear leads the eye. Keep one tempo across scenes (120 BPM = one beat per 0.5 s = our beat grid).

## 6. Metadata that works for this style
- **Title**: the claim, not the topic. "The 8-Second Rule That Decides Every Reel" beats "Video retention explained".
- **Thumbnail / cover**: poster title (≤ 3 words), one cut-out subject, one accent colour, the number. Reuse the hook's composition at 1.6 s.
- **Description**: 2-line promise + 3 bullet takeaways + sources + tool credit.
- **Pinned comment**: the source of the main number, or the question that drives comments.
- **Hashtags**: 3–5 focused tags (#explainer #motiongraphics #data #Shorts #Reels).
- **Subtitles**: mandatory on vertical. Big captions inside the safe area; never rely on platform auto-captions for numbers.

## 7. File naming
```
samples/renders/h-01-eight-second-rule.mp4        # h-01-… landscape
samples/renders/v-01-one-strait.mp4               # v-01-… vertical
samples/renders/h-01-eight-second-rule-poster-1_6.png
```

## 8. Checklist before upload
- [ ] First frame is a poster, not a blank or a logo
- [ ] No text or key object inside a blocked UI zone
- [ ] Every number has a unit or a label; illustrative numbers are marked
- [ ] Captions readable at 50 % size on a phone
- [ ] Music is original or licensed; SFX matches the cut
- [ ] Loudness ≈ −14 LUFS
- [ ] File name, title, description, cover prepared
- [ ] Watch once with sound, once on mute (silent viewers must still get it)

## 9. Platform limits — second-pass check

| Fact | Working value | Source / status |
|---|---|---|
| YouTube Shorts max length | **3 minutes (180 s)** since Oct 2024 | support.google.com/youtube/answer/10059070 |
| YouTube vertical size | 9:16, 1080×1920, 24–30 fps, H.264 + AAC | support.google.com/youtube/answer/6375112 |
| YouTube vertical safe zone | top ≈ 180–250 px, bottom ≈ 320–420 px, right ≈ 120–150 px | community convention; no official pixel spec |
| Instagram Reels max length | **3 minutes** since Jan 2025 | about.instagram.com/blog · help.instagram.com/1038071743007909 |
| Instagram Reels size | 1080×1920, 30 fps, H.264, ≈ 5–9 Mbps | help.instagram.com |
| Instagram feed video | 4:5 → 1080×1350 preferred; 1:1 accepted | help.instagram.com |
| Cross-post safe core | keep the subject inside a centred ≈ 1080×1350 region | survives Reels + Shorts + feed crop |
