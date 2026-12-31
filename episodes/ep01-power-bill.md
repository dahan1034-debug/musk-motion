# Episode 01 — "THE POWER BILL" (Why AI's real limit is electricity)

- Format: YouTube long-form cut 16:9 (1920×1080, 22.8 s) + Shorts/Reels cut 9:16 (1080×1920, 19.6 s)
- Style: Musk Motion editorial collage — paper + ink + one accent per scene
- Source files: `samples/ep01-power-bill-landscape.cjs`, `samples/ep01-power-bill-vertical.cjs`
- Status: reference version for the voiceover. The numbers come from published reports; the voiceover copy
  below is a draft for narration and should be read at a natural pace before final timing.

## Sources (verify before publishing)
1. IEA — *Energy and AI* (April 2025): data centres used about **415 TWh** in 2024 (≈ 1.5 % of global
   electricity), with demand projected to more than double to about **945 TWh by 2030**.
2. Lawrence Berkeley National Laboratory (2024): US data centres used about **4.4 %** of US electricity in
   2023; projected **6.7 %–12 % by 2028**.
> Re-open both reports and copy the exact figures and table numbers into the description before upload.
> If a figure has changed, edit the `props.value` in the project file and re-render.

## Script (landscape cut, time-coded)

| Time | Scene | On-screen | Voiceover (draft) |
|---|---|---|---|
| 0.0–3.0 | hook | THE POWER BILL — "AI is cheap to use. It is not cheap to power." | AI feels weightless. It is not. Every answer runs on a machine that needs electricity. |
| 3.0–6.4 | bigNumber | **415 TWh** — DATA CENTRES · WORLD · 2024 | In 2024, the world's data centres used about 415 terawatt-hours. That is roughly 1.5 % of all the electricity on Earth. |
| 6.4–10.0 | scale | MORE AI vs. THE BILL | Here is the trade. The answers get cheaper. The power behind them gets more expensive. |
| 10.0–13.6 | headline | UP TO 12% OF US POWER | In the United States, data centres used 4.4 % of the power in 2023. By 2028, researchers say, it could be 6.7 — up to 12 %. |
| 13.6–17.0 | bigNumber | **945 TWh** — PROJECTED · 2030 | The IEA expects global data-centre demand to more than double by 2030 — close to 945 terawatt-hours. |
| 17.0–20.4 | trio | THE GRID · THE RACKS · THE BILL | Three limits: the grid takes years to build. Each new rack draws more power. And someone pays for the load. |
| 20.4–22.8 | outro | MUSK MOTION — ENERGY · DATA · MOTION | The next AI race is not only about chips. It is about who can power them. Follow for more. |

Vertical cut (19.6 s): drop the headline beat; the rest of the lines are the same, shortened on screen.

## Storyboard (landscape)

| # | kind | dur | transition in | camera | accent / ground | main motion | job |
|---|---|---|---|---|---|---|---|
| 1 | hook | 3.0 | — | pushIn | orange / paper | title slam, marker wipe, chip sticker bounce | promise |
| 2 | bigNumber | 3.4 | zoomPunch | pushIn | orange / navy | rings expand, counter rolls to 415, bars stagger | size of the problem |
| 3 | scale | 3.6 | whip | hold | red / paperLight | balance pops, beam tips and settles with a spring | the trade |
| 4 | headline | 3.6 | paperWipe | pushIn | red / bone | masthead mask-up, marker behind line 2, building sticker, hook doodle | proof (US figure) |
| 5 | bigNumber | 3.4 | whip | pushIn | lime / ink | counter rolls to 945, rocket sticker, bars | the projection |
| 6 | trio | 3.4 | paperWipe | panRight | red, teal, orange / paper | three blobs + stickers in 280 ms stagger | three limits |
| 7 | outro | 2.4 | flash | pullOut | red / ink | rings, brand slam, CTA chip | brand + action |

## Storyboard (vertical)

| # | kind | dur | transition in | accent / ground | note |
|---|---|---|---|---|---|
| 1 | hook | 3.4 | — | orange / paper | title only — no sub or chip in the bottom zone |
| 2 | bigNumber | 3.4 | zoomPunch | orange / navy | 415 TWh, 6 bars |
| 3 | scale | 3.6 | whipUp | red / paperLight | one-line caption |
| 4 | bigNumber | 3.4 | whipUp | lime / ink | 945 TWh, projection note |
| 5 | trio | 3.4 | paperWipe | red, teal, orange / paper | stacked rows, labels right-aligned |
| 6 | outro | 2.4 | flash | orange / ink | brand + "Save this reel" |

## Publish kit
- **Title (landscape):** The Power Bill: AI's Real Limit Is Electricity
- **Title (vertical):** AI's Real Limit Is Electricity ⚡
- **Description:** Two numbers explain the next AI race: 415 TWh today, about 945 TWh expected by 2030 (IEA).
  Sources: IEA, *Energy and AI* (2025); Lawrence Berkeley National Laboratory (2024).
- **Tags / hashtags:** #AI #Energy #DataCenters #Explainer #Shorts #Reels
- **Cover:** hook frame at ≈ 1.6 s (landscape) / ≈ 1.5 s (vertical)
- **Pinned comment:** Ask: "Should data centres pay for their own power lines?"
- **Disclosure:** no synthetic people or events; figures are attributed on screen.

## Render commands
```bash
node scripts/beat.mjs samples/ep01-power-bill-landscape.cjs
node scripts/render.mjs samples/ep01-power-bill-landscape.cjs --audio samples/renders/h-03-power-bill-beat.wav
node scripts/beat.mjs samples/ep01-power-bill-vertical.cjs
node scripts/render.mjs samples/ep01-power-bill-vertical.cjs --audio samples/renders/v-02-power-bill-beat.wav
```
