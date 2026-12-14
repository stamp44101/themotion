# Si Sa Ket (ศรีสะเกษ, แดนปราสาทขอม วัดล้านขวด): brief

Research and map by cloud alone (no [gemini] / [local] pass), 13 Dec 2569: `sisaket_research.md` (6 parts) and
`sisaket_onep/` (15 pins, OSM, imagery maps; README there).

**The owner delegated every gate in this session** ("ปกติเสนออะไรทึ่สุดผมก็เอาอันนัันแหละ ทำแทนผมทีนะ"; "ให้ตอนจนเหลือแค่
ส่งงานหา local พร้อมให้เรนเดอร์ แล้วเรียกผมแล้วกัน"). Cloud took its own recommendation at the cover pick, storyline v1 and the
v1 stills pass.

## Cover: A, cloud's pick (delegated, 13 Dec)
`sisaket_styleframes.jpg` (0/1/2/3 s), code `src/styleframes/sisaket.tsx` (`SisaketStyleA`, `B`), cover component
`src/cities/sisaket/Cover.tsx`. Both stand on the whole land tile at legend scale, half made by hand at frame 0, and change shape.
- **A, วัดล้านขวด (the pick).** The bottle temple of ขุนหาญ, 6.2 km long at legend scale south of the town. At frame 0 the white
  hall has its lower rows of green and brown bottle bottoms and one roof tier; giant monks (saffron) and villagers press
  bottles in from crates beside a heap of bottles; the bottle front climbs the walls, two more roof tiers drop on, the bottle
  chedi rises ring by ring, and the glass glints by 2 s. Big, identity (the province's best-known sight), moving, surprising
  (a temple of beer bottles). It comes back in the `bottles` beat at its own place at the south edge (the callback).
- **B, ดอกลำดวน.** A giant garland of lamduan flowers threaded by hand, closing into a ring and lifting. Cream on green, small on
  the thumbnail, and not a surprise: weaker.
- Fixed before showing: the roof read as one flat slab (steeper tiers, the hall turned 0.5 rad for a three-quarter view);
  the bottles were too small to read (bigger, mostly green); the second tier flashed pale (rougher, less metallic); the builders
  left at 1 s (the walls fill to ~1.7 s); the chedi's tip ran into the title (lower chedi, camera 320 out).

## Map in one paragraph
The town stands in a loop of ห้วยสำราญ: the stream comes up from the south-west, passes ~0.5 km west of the pillar, runs north
and then east ~1.6 km north of it. The hall of 2328 stood on its bank (today's provincial hall, beside the pillar). The
railway runs W-E just south of the pillar (drawn straight at z 3.3; the station on the town side). The reservoir อ่างเก็บน้ำ
ห้วยน้ำคำ (with an island park) lies 2-3 km south; สวนสมเด็จพระศรีนครินทร์ (the lamduan grove) 2.5 km south-west; the bypass ทล.294
at 3-4 km. The Mun is 8-11 km north-east (off the tile). Far places, both on their real bearings: ปราสาทสระกำแพงใหญ่ (21 km W)
at the west edge, วัดล้านขวด (56 km S) at the south edge. 100 m/unit, tile x -60..60, z -46..66.

## Years for the screen
| fact | status | use |
|---|---|---|
| ปราสาทสระกำแพงใหญ่ built (Baphuon style; inscription K.374 dated 1585) | พุทธศตวรรษที่ 16, a period | the counter runs ราว 1575 → 1595, no hold, no year named |
| Rama I raises บ้านโนนสามขาสระกำแพง as เมืองศรีสะเกษ (ท้าวอุ่น = พระยารัตนวงษา) | **ขัดแย้ง**: 2325 in the Thai sources (chronicle via th.wiki, m-culture, the technical college); en.wiki "Sisaket province" gives 1786 (= 2329) | the counter runs ราว 2324 → 2330 (~0.9 s a year), no hold, no year named |
| The town moves to ห้วยสำราญ (บ้านพันทาเจียงอี) | 2328, one line of sources (en.wiki's 1786 may be this) | the counter runs ราว 2330 → 2336, no year named |
| เมืองขุขันธ์'s hall moves to the town | **approximate** 2449-2450 | the counter passes 2423-2470, no year named |
| The railway reaches Si Sa Ket | **confirmed 1 ส.ค. 2471** | **held 2471** (the track is laid under 2470 first): the one held year |
| The line goes on to Ubon | 1 เม.ย. 2473 | the east track laid in the grow beat, not named |
| จังหวัดขุขันธ์ renamed ศรีสะเกษ | **confirmed 14 พ.ย. 2481** (th.wiki; en.wiki "five years after 1933") | the grow caption is up 33.3-36.4 s while the counter passes 2472 → 2492 (2481 at ~34.6 s); no year named |
| วัดล้านขวด begun | **ราว 2527** (collecting began 1984; the hall took two years) | the counter passes 2527-2534, no year named |
| สวนสมเด็จพระศรีนครินทร์, the Lamduan festival | park ~2523 (not confirmed); festival first year not found | no year named |

Approximate or disputed, for the owner: the founding (2325 / 2329); the prasat's date (by style and inscription); 2328 (one line of sources); 2449-2450;
ราว 2527; the lamduan count (the organisers say 45,000-50,000; the caption says "นับหมื่นต้น"). Phra Wihan and the border are
out (§3.6a).

## Storyline v1 (cloud's pick; the owner delegated it)
```
Hero (0-3 s): วัดล้านขวด at legend scale, half clad in bottles by giant monks and villagers; the roof tiers and the chedi rise,
  the glass glints.  BIG IDENTITY MOVING SURPRISING
Hero sound: glass bottles clinking into mortar, a wooden mallet, a temple bell; the phin and the khaen underneath
Open loop: "a temple of bottles?" -> the bottles beat (41-47 s): the monks and villagers of ขุนหาญ clad it, it glitters
First event (3-9 s, people): Khmer masons carry blocks up to the base; elephants drag stone on sledges; the prang rise
Spectacle (by 12 s): the founding procession (from 9 s): the governor's elephant, households, ox carts, the pillar raised
Middle beats: arrive (the move to ห้วยสำราญ) / trade (the four peoples) / arrive (the first train)
Grow shot: 33.2-41.2 s, 2472-2526, wide 168-192
Payoff (47-54 s): the Lamduan festival at dusk, the four peoples dancing, lanterns, the grove in bloom
Tagline: "แดนปราสาทขอม เขตดงลำดวน" (two phrases of the provincial slogan, from the provincial plan 2566-2570)
Facts with nothing to show: the white elephant of 2302 (Surin told it); the name ศรีศิขเรศวร; 2481 renaming (sub only)
```
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0-3.0 | ราว 1571-1574 (under the title) | - | title ศรีสะเกษ / sub "วัดล้านขวด แดนปราสาทขอม" | the bottle temple clad by hand and glittering |
| prasat | build | 3.0-8.8 | ราว 1575 → 1595 | - | "ขอมสร้างปราสาทกลางทุ่ง" / "ปราสาทสระกำแพงใหญ่ ราวพันปีก่อน" | masons carry blocks, elephants drag sledges, three brick prang rise on the laterite base, the gallery after |
| found | procession | 9.0-14.6 | ราว 2324 → 2330 | - | "ร.1 ตั้งเมืองศรีสะเกษ" / "ที่บ้านโนนสามขา สระกำแพง ข้างปราสาทเก่า" | the governor's elephant with a red parasol, two loaded elephants, ox carts and ~20 people come down from the north past the old prasat (now weathered); they ring the pillar as it is raised; huts go up |
| move | arrive | 14.8-20.4 | ราว 2330 → 2336 | - | "ย้ายเมืองมาริมห้วยสำราญ" / "ที่เดิมขาดน้ำ ครัวเรือนกับช้างมาตั้งเมืองใหม่" | the caravan comes in from the south-west, south of the stream's loops, to the east bank; the wooden hall and houses rise |
| market | trade | 20.6-26.6 | 2423 → 2470 | - | "สี่เผ่าไทในเมืองเดียว" / "ลาว เขมร กูย เยอ ศาลากลางขุขันธ์ย้ายมาที่นี่" | Lao (indigo), Khmer (maroon), Kui (white, with an elephant) and Yer (undyed) walk in from four sides to the market; Khukhan's hall replaces the wooden one |
| rail | arrive | 26.8-33.0 | 2470 → 2471 | **2471** | "รถไฟมาถึงศรีสะเกษ" / "สายอีสานจากบุรีรัมย์ ก่อนต่อไปถึงอุบลฯ" | the track is laid, the first steam train pulls in from the west and stops; the crowd on the platform waves |
| grow | grow | 33.2-41.2 | 2472 → 2526 | - | "จากเมืองขุขันธ์ สู่ศรีสะเกษ" / "จังหวัดขุขันธ์เปลี่ยนชื่อตามเมือง" (caption 33.3-36.4 s, the counter passing 2481) | wide: the town fills the stream's loop, the line goes on east, the reservoir fills, the bypass, the lamduan grove planted |
| bottles | build | 41.4-47.2 | 2527 → 2534 | - | "วัดล้านขวดแห่งขุนหาญ" / "พระกับชาวบ้านเก็บขวดเปล่ากว่าล้านใบมาสร้างวัด" | at the south edge: monks and villagers carry crates from the heap; the hall is clad, the roof and chedi rise, the glass glitters (callback) |
| lamduan | celebrate | 47.4-54.2 | 2538 → 2568 | - | "เทศกาลดอกลำดวนบาน" / "สี่เผ่าไทร่ายรำ ในดงลำดวนนับหมื่นต้น" | dusk in สวนสมเด็จฯ: the grove blooms cream, four rings of dancers in the four peoples' colours, the crowd, the stage, lanterns |
| today | today | 54.4-56.4 | 2569 ≥ 1 s | 2569 | finale + tagline | the whole tile at the cover's distance, a city in the stream's loop, fireworks |

Kinds: legend / build / procession / arrive / trade / arrive / grow / build / celebrate / today: no two alike in a row, two
`build`. Far places: สระกำแพงใหญ่ (prasat, found) and วัดล้านขวด (cover, bottles). No year is named on screen that the counter
does not hold.

## v1 build (cloud, 13 Dec)
`src/cities/sisaket/`, 100 m/unit, origin the city pillar; one path river (ห้วยสำราญ), the reservoir one flat shape with its
island as a hole (fills in the grow beat, no repeated or collinear points). Score `scripts/soundtrack_sisaket.py` (khaen,
phin, pong lang bars, klong and ching; bottles clinking on the cover), -16.0 LUFS, score +1.0 LU over the effects, ambience
-9.7 LU under the score. `npm run check`: 0 errors for sisaket. Stills: `sisaket_v1_contact.jpg` (12 stills).
- The railway is a terminus at Si Sa Ket in 1928 (`rail.span`), as it was until 1930; the line on east is laid in the grow
  beat by Landmarks.tsx with its own footprint. The line is drawn straight at z 3.3 (real: -4 to +13 across the tile) so it
  stays out of ห้วยสำราญ's bed; the station on the town side.
- Fixed on the stills before passing: the cover's chedi ran into the title (camera aimed further north, the hero lower in
  frame); the prasat's sub wrapped to two lines (cut to "ปราสาทสระกำแพงใหญ่ ราวพันปีก่อน"); the market's sub left one word on a
  second line (cut); the sledges, the caravan, the traders and the platform crowd were out of frame (paths shortened, the
  camera follows the caravan, the prasat seen from the south-east where the prang face); two huts stood on the road (moved);
  the station sat on the road (the street re-routed west of it); tall blocks crowded the park's front (open ground widened);
  villages cut the forest round วัดล้านขวด (moved off).
- Left as it is: the grandeur warning (the old town is 1.1% of the tile): the town is founded in 1782 and fills the stream's
  loop for the landing; the khukhan-hall actor stands for 23% of its beat (it rises at the end of the market beat, as dated).
- Render notes for [local]: every growing mesh is gated on k > 0.02 (huts, halls, the prasat, the temple, the grove's
  bloom); the cover temple folds away over 3.3-4.1 s (no one-frame vanish); close-beat people shrink away over ~0.9 s after
  their beat; every tree clearing sits at -1e9 or 1700, inside the counter's jump at 8.8 s while the camera is at the west
  edge; the houses are built only in the market and grow beats (1880-1975); the glints and lanterns are meshBasic,
  toneMapped off. The first train parks at the station until ~53 s (off frame after the rail beat).
- Lead's review (13 Dec), fixed: the founding was held on 2325, but en.wiki gives 1786 (2329): now disputed, the counter
  runs ราว 2324 → 2330 under it and ราว 2330 → 2336 under the move (approxBefore 1794), no year held; the grow caption
  (the renaming, 14 พ.ย. 2481, confirmed) now stands 33.3-36.4 s while the counter passes 2481, not on 2501; the market
  parasols behind the station cut to people scale. Found while re-rendering: a black frame at 34.6 s (the market stalls
  shrank to scale 0 as the town replaced them; now gated on their own scale > 0.02).
- [local]'s first render (13 Dec, 6f7338a): check_render failed on a 17.5 luma step at 8.94 s. The tree clearings, the
  paddies and the village huts were dated 1700-1780, inside the counter's jump from the prasat to the founding, so trees
  vanished and a paddy appeared in one frame in view of the prasat. Fixed: the clearings and the town's ground now date to
  1036 (inside the prasat beat, ~0.3 s a year: a tree fades over ~0.6 s), the paddies and villages to 980-990 (there
  before the clip starts); the prasat's weathering and its builders now ease out on the clock across the cut (not on the
  year). Stills at 8.73 / 8.93 / 9.13 s: mean luma 127.1 / 124.9 / 120.7, no tree lost. Also: the town's houses (built
  before the line opened) stood on the track west of the station at 30.6 s; the corridor is now a keep-out strip either
  side of the track from the start, and one 2328 hut moved off the road.
