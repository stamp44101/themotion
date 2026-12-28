# Uthai Thani (อุทัยธานี, เมืองพระชนกจักรี ริมแม่น้ำสะแกกรัง): brief

Research and map by cloud alone (no [gemini] / [local] pass), 24 Dec 2569, with free web search and fetch only (no paid
tool). Details and sources are in `uthaithani_research.md`. Map pull: `uthaithani_onep/` (OSM Overpass JSON and README; no
ONEP layer, so [local] should trace the town footprint and check the river polygon).

**The lead delegated every gate of this city to cloud** (owner's standing delegation): the cover pick, storyline v1 and the
v1 stills pass below are cloud's own calls, made without stopping for approval.

## Cover: the tiger of Huai Kha Khaeng (cloud's pick)
- **A Tiger (picked).** A giant tiger (legend scale, ~3.6 km long at 100 m/unit) stalks in from the west over the fields south
  of the town and roars at 2.0–2.8 s. It sinks into the ground over 2.7–3.7 s, before the camera closes in. Why: it is on
  land, it reads at once at 1 s, and it says "ห้วยขาแข้ง", the province's best-known place. Its callback is the tigress at the
  salt lick in the heritage beat (actor role `callback`).
- **B Raft house.** A legend-scale เรือนแพ. Rejected: a raft house the size of the tile cannot float on a 130 m river, so it
  would sit on dry land, which breaks "nothing on open water / boats keep the river's scale". The raft houses get the payoff
  instead, lit at dusk at true scale.

## Map in one paragraph
The town lies on the **west and south bank of the แม่น้ำสะแกกรัง**, which comes down from the north, loops east and turns
west along z ≈ −9 to the market, then runs south-east out of the tile toward the Chao Phraya. Origin: **วัดอุโปสถาราม
(วัดโบสถ์)** on the east bank, facing the riverside market (ตรอกโรงยา) across the water. **เขาสะแกกรัง** stands ~1.5 km west
of the market, with วัดสังกัสรัตนคีรี at its east foot and the มณฑปพระพุทธบาทจำลอง and the 2522 pavilion of the statue on its
crown. The tile is 7.6 × 8.1 km at 100 m/unit, x = east, z = south; the town, river, roads and hill are at true place.
**Two far places**, both really due west: **บ้านอุทัยเก่า** (อ.หนองฉาง, ~21 km) and **ห้วยขาแข้ง** (~86 km), drawn on the
west edge on their real bearing from the city pillar (geo.ts: 267° drawn vs 276° real; 271° vs 273°).

Drawing liberties (comments in `places.ts` / `index.ts`):
- The Huai Kha Khaeng hills (one 800 m peak for the grandeur rule, three lower) stand on the tile's west edge, ~80 km
  closer than they are. The salt lick is a generic โป่ง at their foot.
- บ้านอุทัยเก่า's pin is approximate (the village of อ.หนองฉาง); its stockade and houses are a generic early town.
- ถนนศรีอุทัย is drawn ~60 m inland of the bank so cars stay off the water; ถนนท่าช้าง starts at the bypass, clear of the temple.
- ทองดี's home is a generic stilt house on the west bank upstream of the market (tradition places his birth at บ้านสะแกกรัง;
  the exact spot is unknown).

## Years for the screen
| fact | status | use |
|---|---|---|
| ท้าวมหาพรหม founds เมืองอุไทย at บ้านอุทัยเก่า (Sukhothai era) | **ราว / ไม่ทราบปี** (th.wiki: Sukhothai era, no year) | counter runs 1255→1280 (พ.ศ. 1798→1823), **ราว**, no year named |
| จมื่นมหาสนิท (ทองคำ) settles at บ้านสะแกกรัง; ทองดี (Rama I's father) born there | **ราว**: Thai Sa's reign (2251–2275), no birth year (th.wiki; tradition) | counter runs 1709→1731 (2252→2274), **ราว** |
| บ้านสะแกกรัง is the big rice market; people move from the malarial old town to the river | **2376** (th.wiki; the 2566 "190 ปี บ้านสะแกกรัง" events agree). The year the seat moved and the king who moved it are **ไม่ชัด / ขัดแย้ง** | **held 2376 ≥ 1 s**; sub names the market, not a seat move |
| King Chulalongkorn visits เมืองอุไทยธานี | **ร.ศ. 125 = 2449** (10 Aug per trueid; photo of the raft houses 2449, Thai Post) | **held 2449 ≥ 1 s** |
| มณฑปพระพุทธบาทจำลอง on Khao Sakae Krang | 2448 (touronthai only; moderate) | rises inside the visit beat, no year named |
| Joined Monthon Nakhon Sawan; name spelling อุไทย → อุทัย | 2435/2441; Rama VI, no year | not shown |
| Town growth: roads, bridge east, market | span 2450s–2520s | grow beat 1907→1977 (2450→2520), **ราว** |
| **Statue of สมเด็จพระปฐมบรมมหาชนก unveiled by King Bhumibol on Khao Sakae Krang** | **5 เม.ย. 2522** (touronthai: work began 6 Oct 2519, cast 10 Jul 2521, installed 28 Jan 2522) | **held 2522 ≥ 1 s** |
| **Thungyai–Huai Kha Khaeng inscribed as World Heritage** (Thailand's first natural site) | **9 ธ.ค. 2534** (th.wiki, ONEP); sanctuary declared 2515 | **held 2534 ≥ 1 s** |
| สืบ นาคะเสถียร dies | 1 ก.ย. 2533 | named only in the heritage sub, respectfully ("หนึ่งปีหลังสืบ นาคะเสถียรจากไป"); nothing drawn |
| Raft-house community today | span | rafts beat 1992→2025.5, **ราว** |
| today | 2569 | the counter lands on 2569, no ราว |

The engine's counter has one `approxBefore` threshold; `index.ts` makes it a getter that reads the frame's own year (the
Overlay calls `yearAt` first): no ราว on the four held years and today, ราว everywhere else.

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen (verb) |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title อุทัยธานี / "เรือนแพสะแกกรัง ถึงป่ามรดกโลก" | the giant tiger stalks over the fields and **roars** |
| oldtown | build | 3.0–8.4 | ราว 1798→1823 | – | "ตั้งเมืองที่อุทัยเก่า" / "ท้าวมหาพรหมสร้างเมืองอุไทย สมัยสุโขทัย" | builders carry posts; the stockade and the first houses **go up**; callout เมืองอุทัยเก่า |
| thongdi | arrive | 8.4–13.4 | ราว 2252→2274 | – | "บ้านเกิดพระชนกจักรี" / "ทองดี บิดารัชกาลที่ 1 เกิดที่บ้านสะแกกรัง" | the family's boat comes down the Sakae Krang and **lands**; they walk up; their house goes up; callout บ้านสะแกกรัง |
| (roll) | – | 13.4–14.4 | 2274→2376 | – | – | the town fills in |
| market | trade | 14.4–19.2 | **2376** | ≥ 1 s | "ตลาดข้าวริมสะแกกรัง" / "พ.ศ. 2376 ผู้คนย้ายจากเมืองเก่ามาอยู่ริมน้ำ" | rice boats **tie up** along the market bank; people walk in from the old town; stalls open; the old town empties |
| (roll) | – | 19.2–20.2 | 2376→2449 | – | – | |
| visit | celebrate | 20.2–25.4 | **2449** | ≥ 1 s | "ร.5 เสด็จเมืองอุไทยธานี" / "พ.ศ. 2449 เรือนแพเรียงสองฝั่งแม่น้ำ" | the royal barges **row up** past the raft houses to the landing; the crowd on the bank; the mondop rises on the hill; callout เรือนแพ |
| grow | grow | 25.4–32.8 | ราว 2450→2520 | – | "เมืองโตริมแม่น้ำสะแกกรัง" / "ตลาด ถนน สะพาน บ้านเรือนขยาย" | wide shot 170→192: roads, the bridge east and the town **spread** |
| statue | build | 33.4–38.8 | **2522** | ≥ 1 s | "พระบรมรูปบนเขาสะแกกรัง" / "5 เม.ย. 2522 สมเด็จพระปฐมบรมมหาชนก" | the pavilion rises on the crown, the curtain **lifts** off the seated statue; people climb the stair; callout เขาสะแกกรัง |
| heritage | discover | 39.8–45.0 | **2534** | ≥ 1 s | "ห้วยขาแข้งเป็นมรดกโลก" / "9 ธ.ค. 2534 หนึ่งปีหลังสืบ นาคะเสถียรจากไป" | the tigress (cover callback) and her cubs **come out** at the salt lick; elephants and gaur graze; callout ห้วยขาแข้ง |
| rafts | procession | 45.2–54.4 | ราว 2535→2568 | – | "ชุมชนเรือนแพสะแกกรัง" / "บ้านลอยน้ำ ใต้วัดบนเขาสะแกกรัง" | dusk: longtails **pass** the lit raft houses, Wat Sangkat and the mondop glow on the hill; callout วัดสังกัสรัตนคีรี |
| today | today | 54.6–56.4 | 2569 | 2569 | finale "อุทัยธานี" / "เมืองพระชนกจักรี ริมแม่น้ำสะแกกรัง" | close on the lit raft houses with the hill glowing behind |

Kinds: legend / build / arrive / trade / celebrate / grow / build / discover / procession / today; no two kinds back to back.
check_story warns that no fight/disaster/procession/celebrate starts by 12 s: the chronology does not allow one (the first
big event is the 2449 royal visit); the old town going up and the family's boat carry 3–17 s instead (motion ≥ 70%).
Grandeur: the clip ends close on the lit raft-house town under the glowing hill, and the 800 m Huai Kha Khaeng peak meets the
scale rule. The engine's lantern/firework finale is off (`finale: 'none'`), so no sprite fills the lens of the close end shot.
Finale kicker "ราว พ.ศ. 1800 – 2569" (approximate, because the old town is undated). The finale sub is cloud's line, not
the official slogan (unverified).
Facts with nothing to show: the 2391 boundary, the monthon years, the name's spelling change, the 2554 flood.

## v1 build (cloud, 24 Dec)
Contact sheet: `uthaithani_v1_contact.jpg` (12 stills at 1.0, 2.7, 6.7, 12, 17, 23, 30, 37, 43, 50, 55, 59 s; `--scale=0.5`).
`npm run check`: 0 errors (one warning, above). Soundtrack: −16.0 LUFS, score +2.1 LU over the effects, ambience −10 LU under
the score.
Fixed during the stills pass:
- The hill: drawn at 260 m at first; the real hill is ~100 m, so it is now 160 m. The crown and the stair are cleared of trees
  so the pavilion, the statue and the climbers show; the mondop and the pavilion are scaled to the hill.
- The payoff and the end: modern blocks crowded the waterfront. The town now turns modern late and sparsely (`modern: [1985, 90]`),
  the waterfront and the east bank are `openGround`, and the east bank is cleared. The end camera sits low (5°) on the east
  bank, on the line from the market's raft houses to Khao Sakae Krang, so the lit rafts, Wat Sangkat, the lit stair and the
  glowing mondop stack in one frame under the finale title.
- 36 raft houses (10 on the market beat, 10 on the visit beat, 16 inside the grow beat: none on a year the counter jumps over).
- Gaps of 0.6–1 s between beats at the big year jumps (2274→2376, 2376→2449, 2520→2522, 2522→2534), so the town fills in on a
  smooth roll rather than in one frame.
- ถนนศรีอุทัย moved inland (cars were on the water); ถนนท่าช้าง starts clear of the temple; the market stalls stand off the road.

## v2 (cloud, 24 Dec; lead's review of v1)
Contact sheet: `uthaithani_v2_contact.jpg`. `npm run check`: 0 errors; soundtrack unchanged (−16.0 LUFS).
1. **The ending, big and lit.** The end camera sits low over the Sakae Krang up-river of the market (fov 30, 2° down). From
   there the raft-lined reach points straight at Khao Sakae Krang, so the lit raft houses on both banks fill the lower part,
   and Wat Sangkat, the lit stair, the mondop and the pavilion glow above them under the end card, which reads on the night sky.
   The mondop and the temple are floodlit (warm point lights) with stronger halos. A soft moonlight from behind the hill (cool,
   west, high) and a cool fill follow the smooth night ramp, so the hill's silhouette reads. Each raft casts a soft matte pool
   of lamplight on the water (an opacity disc, no mirror). Luma on consecutive frames (`--scale=0.25`): dusk onset 45.2–46.5 s
   max step 1.9; night and end move 53.3–57.3 s max step 3.1 (limit 8); the darkest of those frames is 54 luma.
2. **Raft houses float.** Each raft sits on the water (not under its surface) on a wider bamboo pontoon with cross-ties. A
   gangway plank runs ashore; side windows are lit. The rafts are scaled to 0.72 and moored 0.33 off the centreline, so two rows
   leave the channel open; the longtails run the middle.

## Fix after [local]'s render (28 Dec)
Frame 420 (14.0 s): two engine houses west of ทองดี's house (built ค.ศ. 1792) popped up in one frame. The roll from 2274 to
2376 runs 100 years in a second, and the engine raises a house over 6 years. The engine now keeps out of that spot
(`keepOut` at (−5.35, 3.2), r 1.6). Three hand-placed houses (`VILLAGE_HOUSES` in actors.ts) grow there by the clock, 1.2 s
each from 13.5 s, staggered 0.35 s. They scale on all axes, so no flat slab shows from the high camera; they sit clear of
ถนนท่าช้าง and are in the occupancy map from 1731. Each gets a thud and knocks in the soundtrack (still −16.0 LUFS).
Stills: `uthaithani_fix_f418-422.jpg`.
