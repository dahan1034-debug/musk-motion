# 06 — Forbidden content and safety rules

The references are full of third-party brands and real people. We keep the **look**, never the **identities**.
This file is the block list: what must never appear in a Musk Motion output.

## 1. Brand and platform marks — never draw or embed
Seen in the reference images, all forbidden to copy:
- Channel / studio marks: **CWM**, **TRENDENCE / Beyond Possible**, **Analytics Insight**, **Analytics India**.
- Company marks: OpenAI, ChatGPT, NVIDIA, Google, Alphabet, Bing, Meta, Instagram, Facebook, Snapchat, Twitter/X, Coca-Cola, Emirates, Tesla, SpaceX, TikTok, YouTube, Apple, Amazon, Microsoft, Samsung.

**Do instead:** generic symbols drawn by the engine — `chip` (AI), `monitor` (screens/software), `rocket` (launch/growth), `can` (consumer product), `building` (institution), `doc` (news), `globe` (network). Letters only as plain text labels in mono type ("AI", "Big Tech"), never as logos.

## 2. Real people and real faces
- No photographs, cut-outs, illustrations or deep-fake-like renders of real, identifiable people (politicians, CEOs, celebrities, athletes, victims, private individuals).
- The reference images contain real public figures. They are for studying the style only.
- No caricature recognisable as a specific real person.
- Private individuals: never without written permission.

**Do instead:** `MM.sticker(…, kind:'bust')` — an abstract bust; `monitor`, `chip`, `rocket` heads to represent roles ("the founder", "the worker", "the regulator"). Label them with roles, not names.

## 3. Protected symbols and sensitive imagery
- No national flags, state emblems, military insignia, police badges or religious symbols as decoration. (The references show flags on maps; our `mapRoute` uses colour-coded pins instead.)
- No maps that depict contested borders as fact. Our maps are **abstract** (stylised coastlines), and map scenes are labelled "illustrative". Real geography requires a licensed base map with attribution.
- No graphic violence, gore, corpses, weapons pointed at people, executions, terrorist propaganda, or anything glorifying an attack.
- No content that dehumanises a group, no hate symbols, no extremist slogans, no conspiracy claims presented as fact.

## 4. People and groups
- No sexual content, nudity, or sexualised portrayal of anyone; never minors in any exploitative context.
- No content that ridicules or incites against people by nationality, ethnicity, religion, gender, disability or sexuality.
- No medical or diagnostic claims; no "cure" language; no before/after body shaming.
- No promotion of gambling, tobacco/vaping, drugs, weapons, crypto "guaranteed returns".

## 5. Numbers, news and honesty
- Never invent statistics, dates or quotes. Every number gets a source line (typewriter mono) or is labelled **illustrative / scenario / modelled**.
- Do not present a forecast as a fact: write "scenario", "modelled", "expected".
- No fake headlines attributed to a real outlet. Our `headline` kind uses a **fictional** masthead; never a real newspaper's name or logo.
- Don't claim an endorsement by the subject of the video.
- Financial content: no "buy/sell", no "guaranteed", no prices as advice. Add "not financial advice" when relevant.

## 6. Copyright in assets and music
- Images: only your own renders, licensed footage you paid for, or public-domain material (CC0). Never the reference JPGs, never a screenshot of another channel's video.
- Fonts: only SIL OFL / Apache / free-for-commercial fonts. Everything downloaded by `npm run fonts` is OFL.
- Music/SFX: original (synthesised or recorded by you) or licensed. No trending commercial tracks unless licensed for commercial use.
- Stock templates: check the licence terms for commercial YouTube/Instagram use.

## 7. Platform and monetisation rules (YouTube Partner Program / Instagram)
- **Reused content:** YouTube demonetises channels that upload content they did not meaningfully transform. Our original engine, script and visual language are the answer — never upload third-party footage with a voiceover.
- **Repetitious content:** every video must add analysis. Change the script, the data and at least one shot per video.
- **Misinformation:** sensitive topics (health, elections, conflict, finance) need sources and careful wording.
- **AI disclosure:** when synthetic media could be mistaken for a real event or person, disclose it (YouTube's altered/synthetic content flag).
- **Made for kids:** never mark explainers as made-for-kids unless the content is actually for children.
- **Advertiser-friendly:** profanity, shock imagery, sexualised cut-outs = limited ads.

## 8. Copy and language
- No clickbait promise the video does not keep.
- No ALL-CAPS shouting beyond the designed poster titles.
- No stigmatising words about people; describe behaviour, not labels.
- Health/suicide/self-harm: no method details; add help guidance if the topic is unavoidable.

## 9. Quick "replace it" table

| Reference element | Risk | Musk Motion replacement |
|---|---|---|
| CWM / TRENDENCE / Analytics Insight logos | trademark | no logo at all, or "MUSK MOTION" lock-up |
| Elon/Twitter/OpenAI/NVIDIA/Google/Meta marks | trademark | `chip`, `monitor`, `rocket`, plain mono labels |
| Celebrity cut-outs (Musk, Altman, Zuckerberg, Jensen Huang, politicians) | portrait/personality rights, deep-fake rules | `bust` sticker with role label |
| App icons (FB/IG/Snap/Twitter) | trademark | abstract rounded-square grid icons in mono |
| Flags on maps | political sensitivity | colour-coded pins and labels |
| Real newspaper masthead & headlines | copyright / false attribution | fictional masthead + original copy |
| Coca-Cola / Emirates product shots | trademark | `can` sticker, abstract plane/truck dot icon |
| Photos (SpaceX launch, Capitol, Attenborough) | copyright | vector `rocket`, `building`, `globe` |
| Reference JPGs themselves | unknown rights | never embed; re-create everything with the engine |

If the user explicitly owns rights and asks to include a specific photo or logo, ask them to confirm the licence, then place the asset through sticker-style framing (white edge + shadow) — still no changes to the rules for faces, flags and hate content.
