# Tak (ตาก, เมืองพระเจ้าตาก ริมแม่น้ำปิง): brief

Research and map by cloud alone (no [gemini] / [local] pass), 22 Dec 2569, with free web search and fetch only. Details are in
`tak_research.md`. Map pull: `tak_onep/` (OSM Overpass JSON and README; no ONEP layer yet, so [local] should trace the footprint).

**The lead delegated every gate of this city to cloud** (owner's standing delegation): the cover pick, storyline v1 and the v1
stills pass below are cloud's own calls, made without stopping for approval.

## Cover: the gilt horseman (cloud's pick)
- **A พระเจ้าตากทรงม้า (picked).** A giant gilt horseman (legend scale, ~1.6 km tall at 100 m/unit) gallops in from the
  east edge of the tile across a red-earth clearing. He reins in and rears with his sword raised at 2.0–2.7 s, then sinks
  into the ground at 3.3–4.3 s as the first beat starts. Identity: the province's name and slogan ("พระเจ้าตากเกรียงไกร") and
  the gilt, sword-bearing statues at the shrine. He comes back at the payoff as the seated statue in ศาลพระเจ้าตาก, on the
  krathong night.
- **B ชนช้าง.** Two giant war elephants locked tusk to tusk. Rejected because the duel's site is disputed and the duel already
  has its own beat; a single horseman reads faster at 1 s.

## Map in one paragraph
The town is a long strip on the **east (left) bank of the Ping**. The old Raheng quarter (ตรอกบ้านจีน, the riverside teak
shophouses) runs south of the footbridge, and ศาลพระเจ้าตาก stands on the bank north of it. หนองหลวง (the town lake, now a park)
lies NW of the shrine. The Mae To stream joins from the west at the south end. Route 1 (Phahonyothin) runs along the east.
The tile is 6.8 × 8 km at 100 m/unit, origin the shrine, x = east and z = south. **One far place:** เขื่อนภูมิพล (Bhumibol
dam, อ.สามเงา) is really 41 km NNW. It is drawn at the tile's NW corner, on its real bearing (≤ 30° off), where the Ping enters.
It is drawn 2.5× too large so that a 154 m arch reads; its reservoir fills the corner.

Drawing liberties (all in `places.ts` with comments):
- The shrine is drawn 160 m north of its real spot, to clear the riverside road.
- The riverside road is drawn ~40 m inland of the real one, so cars stay off the water.
- The duel field and the march track sit in the forested NW quarter. The real duel site is **unknown and disputed**, so
  nothing on screen names it.

## Years for the screen
| fact | status | use |
|---|---|---|
| พ่อขุนรามคำแหง wins the elephant duel against ขุนสามชน of เมืองฉอด, aged 19 | **ราว**: Inscription 1 tells the duel but gives no year. Secondary sources say ~1800 (th.wiki uncited); the site of ฉอด and of the duel is **ขัดแย้ง** | counter runs 1795→1815, no year named |
| พระยาตาก (governor of Tak) marches south to defend Ayutthaya | **ราว 2308** (the year varies by source between 2307 and 2309) | counter runs 2298→2310, no year named |
| The town moves to บ้านระแหง, on the Ping's east bank | **ขัดแย้ง / ไม่ทราบปี**: "สมัยรัชกาลที่ 2" with no year | counter runs 2343→2398, sub names only the reign |
| Teak rafts down the Ping from Raheng to Paknampho; ตรอกบ้านจีน | span ~2400–2460 (the teak concessions era) | counter runs 2399→2458 |
| Phahonyothin through Tak, the market, bridges | span 2470s–2490s | grow beat 2459→2499 |
| Yanhee dam construction starts | **ขัดแย้ง 2500 / 2501** | counter runs 2500→2506, no start year named |
| **เขื่อนภูมิพล opened by King Bhumibol** | **ยืนยัน 17 พ.ค. 2507** (EGAT; th.wiki เขื่อนภูมิพล). 154 m concrete arch, 486 m crest; Thailand's first multipurpose dam | **held 2507 ≥ 1 s** |
| ศาลพระเจ้าตาก (seated statue, sword across the lap) | 2490 (th.wiki summary; moderate confidence) | rises inside the krathong run, no year named |
| สะพานแขวนสมโภชกรุงรัตนโกสินทร์ 200 ปี (footbridge) | 2525 | appears inside the krathong run |
| ลอยกระทงสาย (coconut-shell lamps in strings down the Ping) | origin year **ไม่ทราบ** | counter runs 2508→2568, no year named |
| today | 2569 | held at the end |

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title ตาก / "เมืองพระเจ้าตาก ริมแม่น้ำปิง" | the gilt horseman gallops in and rears with his sword up |
| duel | fight | 3.0–8.8 | 1795→1815 | – | "ชนช้างชนะขุนสามชน" / "พ่อขุนรามคำแหง พระชนม์ 19 ปี ศิลาจารึกหลักที่ 1" | two war elephants charge and lock; Chot's elephant turns and its army flees |
| march | procession | 8.8–14.6 | 2298→2310 | – | "พระยาตากยกทัพลงใต้" / "ลงไปช่วยรักษากรุงศรีอยุธยา" | the gilt leader on horseback, spearmen in pairs, down the forest track |
| raheng | build | 14.6–20.6 | 2343→2398 | – | "ย้ายเมืองมาบ้านระแหง" / "สมัยรัชกาลที่ 2 ฝั่งซ้ายแม่น้ำปิง" | covered boats row down the Ping to the east bank; settlers; houses go up; callout บ้านระแหง |
| teak | trade | 20.6–26.8 | 2399→2458 | – | "แพซุงสักล่องแม่น้ำปิง" / "จากระแหงลงไปปากน้ำโพ" | teak rafts with huts; elephants at the log yard; the Ban Chin shophouses; callout ตรอกบ้านจีน |
| grow | grow | 26.8–35.4 | 2459→2499 | – | "เมืองตากโตริมแม่น้ำปิง" / "ถนนพหลโยธิน ตลาด สะพานข้ามปิง" | wide shot ≥ 170: roads, bridges and town spread along the bank |
| dam | build | 35.4–40.0 | 2500→2506 | – | "สร้างเขื่อนยันฮี" / "คอนกรีตโค้ง สูง 154 เมตร" | the arch rises block by block under a crane; the reservoir fills |
| damopen | celebrate | 40.0–44.8 | **2507** | **2507 ≥ 1 s** | "เปิดเขื่อนภูมิพล" / "17 พ.ค. 2507 เขื่อนอเนกประสงค์แห่งแรก" | the spillway opens; flags; power-line towers march to town; callout เขื่อนภูมิพล |
| krathong | procession | 44.8–54.4 | 2508→2568 | – | "ลอยกระทงสาย" / "ประทีปกะลานับพันลอยเป็นสายกลางแม่น้ำปิง" | night: strings of lamps down the Ping under the footbridge; the crowd on the bank; the shrine's statue (callback); callout ศาลพระเจ้าตาก |
| today | today | 54.6–56.4 | 2569 | 2569 | finale "ตาก" / "ภูมิพลเขื่อนใหญ่ พระเจ้าตากเกรียงไกร" | the whole tile at the cover's distance, lamps on the river |

Kinds: legend / fight / procession / build / trade / grow / build / celebrate / procession / today. No two kinds repeat back
to back, and the spectacle starts by 3 s. The clip ends on something big: the 154 m dam and its reservoir, then the
lamp-strung river across the whole tile. Tagline: from the provincial slogan. Finale kicker "ราว พ.ศ. 1800 – 2569"
(approximate, because the duel is undated).
Facts with nothing to show: the province's creation, the Moei/Mae Sot border (off tile), Taksin's later reign.

## v1 build (cloud, 22 Dec)
`src/cities/tak/`, 100 m/unit, origin the shrine. No walled city (`noWall`, `noMoat`). Houses from 1805; modern sprawl from
1925 with towers held back (`highRise` 1e9: Tak has no high-rise). The rivers are traced as centrelines: the Ping (offset
square to the real east bank), the Ping above the dam, and the Mae To. Stills are in `tak_v1_contact.jpg`. Sound is
`scripts/soundtrack_tak.py`: −16 LUFS, the score +1.2 LU over the effects, ambience −11 LU under the score.

Fixed on the stills before handing them over:
- The cover horse was thin and brown and read as a llama. The body and legs are thicker, the gilt is brighter, and the hero
  is 16 units tall so it spans most of the tile.
- The duel, march and move shots were too far for their figures. The cameras now sit at 26–36 out, the duel elephants are
  larger, and the armies stand closer.
- The dam shot showed only a wall corner, so the camera was pulled back and lowered. The opening shot now frames the dam with
  the river running to town, instead of a town view with the dam a speck at the top.
- Cars on open water along the riverside road and R1107 (the centreline offset was not square to the bank). Fixed by
  re-tracing and verifying every road against the river test.
- Roads through landmarks (Ban Chin, the log yard, the festival bank, the shrine). Each was moved off the road.
- White squares in the duel and march shots: paddies outside `urbanBox` get a NaN colour from the engine (`ramp(Y, Infinity, …)`).
  Worked around in city data: the box covers the whole tile and `urban.rate` is 2.2, so the town stays compact.

Notes for the owner:
- The duel's year and place are not known. The counter only passes through ~1800 and nothing names the site.
- Taksin's march (~2308) and the Rama II move (no year) only pass on the counter.
- The dam's start is 2500 or 2501 depending on the source, so it only passes. 2507 (the opening) is the one held year.
- The dam is drawn closer (41 km → the tile corner) and larger.

## v2 (cloud, 22 Dec; lead's review of v1)
Stills: `tak_v2_contact.jpg`. Soundtrack re-synthesised: −16.0 LUFS, score +0.8 LU over the effects, ambience −11.6 LU under.
- The march's counter now passes through ราว 2303→2313, so it shows ~2307–2308 under the caption.
- Raheng's counter runs inside Rama II's reign (2352→2367), shown with ราว and never held. Its kind is now `arrive` (the
  boats bring the town). The town's ground, houses and boats start at 1810 CE, inside the beat, so nothing grows on a year
  the counter jumps over.
- `approxBefore` is now 1964 CE. Every span before the dam's opening (the teak era, the town's growth and the dam's
  construction) reads ราว. 2507 stays exact and held.
- The krathong beat is split in two. `bridge` (44.8–48.8 s, 2508→2526): "สะพานแขวนข้ามแม่น้ำปิง" / "สร้างฉลองกรุงรัตนโกสินทร์ครบ
  200 ปี"; the footbridge goes up over the beat, and the counter passes 2525 without naming it. `krathong` (48.8–54.4 s,
  2526→2568): the lamps and the shrine callback. The first year of ลอยกระทงสาย is still not named.
- The white impact flash between the war elephants is removed; the dust stays.
- The end goes back to Bhumibol at night (the lit crest and the reservoir) at the scale of the opening shot. The dam's
  valley is open ground, so no town sprawls next to it.
- The cover hero is 24 units tall (legend scale, most of the tile), and the camera sits it under the title.
- Lead's second pass: the end shot had a blue slab above the crest. It was the upstream Ping running off the tile's NW
  corner, seen end-on. That river is now clipped at the tile edge, and the reservoir is inset 1.2 from the edges so its
  raised side never shows. Merged origin/main (the engine's paddy fix, PR #111); the whole-tile `urbanBox` stays because
  the town reads better with the steeper rate.
- [local]'s first render failed check_render by a hair: a 9.4 luma step at 3.80 s, as the camera swooped past the half-sunk gilt horseman. He now sinks over 2.7–3.7 s, gone before the camera closes in. Frames 105–130 at scale 0.5: the largest mean-luma step is 3.2.
