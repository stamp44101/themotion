# Yala (ยะลา, ใต้สุดสยาม เมืองงามชายแดน): brief

Research and map by cloud alone (no [gemini] / [local] pass), 25 Dec 2569, with free web search and fetch only (no paid
tools). Map pull: `yala_onep/` (OSM Overpass JSON from public mirrors; no ONEP layer, so [local] may trace a footprint later).

**The lead delegated every gate of this city to cloud** (owner's standing delegation): the cover pick, storyline v1 and the v1
stills pass below are cloud's own calls, made without stopping for approval. The story stays historical and respectful: no
recent violence, no insurgency, no war scenes; the mosque and the cave temple are shown with care; figures are dressed for
place and era (Malay Muslim and Thai Buddhist communities, Chinese miners).

## Cover: the city pillar and its spider web (cloud's pick)
- **A เสาหลักเมืองกับผังใยแมงมุม (picked).** A giant gilt city pillar (legend scale, 40 units tall on a 74 × 78-unit tile; v1 raised it from 20) rises
  out of the forest where Yala's Lak Mueang stands today, and from its foot a golden web draws itself across the whole tile:
  three rings and eight radial lines, the city plan before there is a city. At 2.6–3.8 s the pillar sinks and the web fades
  (≥ 1 s), and the camera goes to the cave. The web comes back in the payoff as the real ring-and-radial roads lit at night,
  converging on the real pillar shrine (the callback), and the clip ends close on it.
  Scorecard: BIG (spans most of the tile), IDENTITY (Yala's best-known feature is its ring-and-radial plan round the Lak
  Mueang), MOVING (the web's rings draw outward ~30+ px per second; the pillar rises), SURPRISING (a city plan drawn on a
  forest). Why not B: the cover asks "why is a city plan on the forest?" and the payoff answers it with the real city.
- **B the Wat Na Tham reclining Buddha as a giant.** Rejected: a giant Buddha image that rises and then sinks into the ground
  to clear the frame is not respectful, and lying still it does not move.

## Map in one paragraph
Origin ศาลหลักเมืองยะลา (OSM node 2814747825, 6.54117 N 101.28040 E), 100 m/unit, x = east, z = south. The **Pattani
river** (OSM way 37273091) comes in from the south-west, loops west of the centre, swings north and east round the town and
leaves at the north edge. The **southern railway** runs NW→SE across the north-east, crossing the Pattani once (10.05, −27.85) on a girder bridge;
**Yala station** (OSM node 3107851976) is 2.6 km NNE of the pillar, the **central mosque** (OSM node 14245553136) 3.2 km NNE.
The ring-and-radial streets (วงเวียน 1 round the pillar, ถนนวงเวียน 3 at ~400 m, radials ถนนสิโรรส / พิพิธภักดี / สุขยางค์ /
ผังเมือง 4 / เทศบาล 1) are drawn from OSM, stylised to three rings (r 0.7, 2.1, 4.0) and eight radials.
**Two far places** (storyline §7 rule 3), each on its real bearing from the pillar with open ground between it and the town:
- **วัดคูหาภิมุข (วัดหน้าถ้ำ)**, really 6.5 km W (bearing 257°), drawn on a limestone hill at the tile's west edge (bearing ~255°).
- **เบตง and อัยเยอร์เวง**, really ~88 km SSW in a straight line (≈140 km by road; bearing 195° from the pillar, 191° from
  the cave), drawn on the last hill at the tile's south edge, 1.6 units from it, at (−28.5, 36.4): 218° from the pillar and 170°
  from the cave, both inside check_story's 30° limit (due SSW of the pillar it read 133° from the cave, 58° off). Malaysia
  beyond the edge. v2: the town stops at z 18 (`urbanBox`) and a hand-drawn forest belt (`SouthForest`) fills the land
  between the town and the mist, so the skywalk shot opens high over that forest and pushes in to the edge, sky beyond.

Drawing liberties (in `places.ts`): the first town (ราว 2350s) is drawn on the river's north bank west of the centre, toward
where th.wiki puts the old town (near ภูเขายะลา, ~12 km W); the tin workings stand in the eastern hills at the tile edge
(Raman is ESE of Yala) without a named pin; the rings are drawn evenly.

## Years for the screen
| fact | status | use |
|---|---|---|
| The reclining Buddha in the cave of วัดคูหาภิมุข (clay on a bamboo frame, 81 ft) | **ราว พ.ศ. 1300, สมัยศรีวิชัย, สันนิษฐาน** (th.wiki วัดคูหาภิมุข; travel guides; the image's original form is argued) | counter runs ราว 1290→1306, no year named; sub says สันนิษฐาน |
| The temple founded at บ้านหน้าถ้ำ | 2390 (th.wiki) | not shown |
| Yala one of the seven towns split from Pattani | **ขัดแย้ง**: usually given as early Rattanakosin (2351 / Rama II); no exact year found online | counter runs ราว 2348→2362, no year named |
| Chinese tin miners in Yala and Raman | 19th–early 20th c. (Piyada Chonlaworn, วารสารประวัติศาสตร์ ธรรมศาสตร์; en.wiki "Yala was originally a mining town") | counter runs ราว 2403→2438, no year named |
| **Yala station opens on the southern line (Khlong Sai–Balo section)** | **November 1919 = พ.ย. 2462** (en.wiki Yala railway station) | **held 2462 ≥ 1 s** |
| Yala becomes a จังหวัด | 2476 (th.wiki จังหวัดยะลา) | passes inside the grow beat, sub only |
| เทศบาลเมืองยะลา | 2479 (th.wiki; the page gives 11 and 14 Feb) | passes |
| The spider-web plan (พระรัฐกิจวิจารณ์ สวาสดิ์ ณ นคร) | **ราว 2485** (Post Today; th.wiki gives only his term as mayor 2480–2488) | grow beat ราว 2463→2500, no year named |
| Central mosque (มัสยิดกลางประจำจังหวัดยะลา) completed | **ราว 2527** (travel guides only; no official source) | build beat ราว 2518→2529, no year named |
| Betong: first Chinese (Guangxi) settlers 2443; the old mailbox 2467 or 2482 (**ขัดแย้ง**) | th.wiki อำเภอเบตง / travel sites | not named on screen |
| สกายวอล์กอัยเยอร์เวง opens (free, unofficial) | 25 ก.ย. 2563 (MGR Online) | skywalk beat ราว 2553→2564, no year named; the walk rises as the counter passes 2559–2563 |
| เขื่อนบางลาง opened | 27 Sep 1981 = 2524 (en.wiki) | not shown (a third far place) |
| today | 2569 | held at the end, exact |

Held exact: **2462** and **2569**. Everything else reads ราว and keeps moving (`approxBefore` getter in `index.ts`).

## Storyline worksheet (docs/storyline.md §5)
```
Hero (0-3 s): giant gilt city pillar rises; the golden spider-web plan draws across the forest tile   BIG ✓ IDENTITY ✓ MOVING ✓ SURPRISING ✓
Hero sound: a deep gong-like swell under a bright "drawing" shimmer as each ring closes
Open loop: why is a city plan drawn on the forest? -> the web returns as the lit roads of today's city (46-56 s)
First event (3-8.6 s, people): pilgrims in white walk up to the cave and its reclining Buddha (ราว 1300)
Spectacle (by 12 s): the procession to the cave (3 s), then boats bringing the first town (8.6 s)
Middle beats, one verb each: arrive (the town) / trade (tin) / arrive (the train, 2462 held) / grow / build (the mosque) / discover (the sea of mist)
Grow shot (24.8-33.6 s, ราว 2463-2500): the rings and radials are laid round the pillar and the town fills them, distance >= 160
Payoff (44.4-54.4 s, people + hero back): night, the lit web over the real roads, people at Suan Khwan Mueang and the pillar shrine
Tagline: ใต้สุดสยาม เมืองงามชายแดน (the provincial slogan)
Facts with nothing to show (sub lines only): Yala a province 2476; the municipality 2479; Bang Lang dam 2524
```

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title ยะลา / "เมืองผังใยแมงมุม ริมแม่น้ำปัตตานี" | the gilt pillar rises; the golden web draws across the tile |
| cave | procession | 3.0–8.6 | ราว 1290→1306 | – | "พระนอนในถ้ำ สมัยศรีวิชัย" / "วัดคูหาภิมุข สันนิษฐานว่าสร้างราว พ.ศ. 1300" | pilgrims in white with offerings file up to the open cave; the reclining Buddha inside the mouth |
| mueang | arrive | 8.6–14.2 | ราว 2348→2362 | – | "ตั้งเมืองยะลาริมแม่น้ำ" / "แยกจากเมืองปัตตานี หนึ่งในเจ็ดหัวเมือง" | boats row up the Pattani; families come ashore; Malay stilt houses go up |
| tin | trade | 14.2–19.6 | ราว 2403→2438 | – | "ชาวจีนขุดแร่ดีบุก" / "เหมืองแร่ในเขตยะลาและรามัน" | miners in a pit by a stream, sluice, baskets carried down to the river boats |
| train | arrive | 19.6–24.8 | **2462** | **2462 ≥ 1 s** | "รถไฟสายใต้ถึงยะลา" / "เปิดสถานียะลา พฤศจิกายน 2462" | the steam train crosses the Pattani bridge and pulls in; people on the platform |
| grow | grow | 24.8–33.6 | ราว 2463→2500 | – | "ผังเมืองใยแมงมุม" / "วงเวียนซ้อนสามชั้น ศูนย์กลางที่หลักเมือง" | wide: rings and radials laid out round the pillar shrine, the town fills them; callout หลักเมืองยะลา |
| mosque | build | 33.6–38.6 | ราว 2518→2529 | – | "มัสยิดกลางจังหวัดยะลา" / "โดมใหญ่ หออะซานสูง 38 เมตร" | the mosque rises; people arrive for prayer |
| skywalk | discover | 38.6–44.4 | ราว 2553→2564 | – | "ทะเลหมอกอัยเยอร์เวง" / "สกายวอล์กเหนือหมอก อ.เบตง ใต้สุดสยาม" | dawn: the mist rolls through the southern hills; the skywalk tower; visitors on the glass walk |
| payoff | celebrate | 44.4–54.4 | ราว 2564→2568 | – | "ทุกถนนมุ่งสู่หลักเมือง" / "เทศบาลนครยะลา สวนขวัญเมือง" | night: the web lit over the real roads, people at the park and the pillar shrine (callback) |
| today | today | 54.6–56.4 | 2568.6→**2569** (exact from 2568.5) | **2569** | finale "ยะลา" / "ใต้สุดสยาม เมืองงามชายแดน" | close on the lit pillar shrine and the converging roads |

Kinds: legend / procession / arrive / trade / arrive / grow / build / discover / celebrate / today: no two in a row, 8 kinds,
one build. Finale kicker "ราว พ.ศ. 1300 – 2569".

## v1 build notes (cloud, 25 Dec 2569)
- **Contact sheet:** `yala_v1_contact.jpg` (12 stills, `--scale=0.5`, 2.5 s to 59 s). `npm run check`: 0 errors; the only Yala
  warning is the old town's share of the tile (1.3%), framed close instead (el ≥ 38° on the cave and mueang beats).
- **ราว:** `index.ts` wraps `STORY.yearAt` to remember the year last asked for, and `approxBefore` is a getter: −1e9 (exact) on
  the 2462 hold (1919–1919.46) and from 2025.5 on (the landing), 1e9 (ราว) everywhere else. The today beat runs 2025.6→2026
  (a `{hold}` there ran the year curve backwards against the clip's end).
- **Railway:** hand-drawn in `Landmarks.tsx` (the engine's rail is axis-aligned; the real line runs NW–SE): the track is laid
  NW→SE over the first 35% of the train beat, climbs a 2-unit embankment to a girder bridge 0.95 up over the Pattani (higher
  than any boat), the first train comes in from the north-west edge, stops at the platform and leaves south-east. The line's
  forest cut is made late in the tin beat (2436, a year the counter shows): trees take two years to fade, so a cut inside the
  held 2462 never finished.
- **Cover sink:** the pillar sinks and the web fades over 2.6–3.8 s; mean luma steps between consecutive frames at 2.8, 3.3 and
  3.7 s measured −0.3, −4.1 and −1.0 (limit 8).
- **The callback** is the web itself, lit over the real three rings and eight radials (`lit-web` actor, role callback), with the
  gilt pillar in its small shrine at the centre; the shrine alone was 72 px at best (check_story needs 80).
- **Liberties:** the reclining Buddha lies under an overhang open to the east (the real image is inside the cave; drawn so it
  can be seen); its head to the north is a guess. The first town's eleven Malay stilt houses and its three-tiered wooden mosque
  are illustrative, not a survey. The tin pit becomes a pond after the 1960s (as many of the south's worked-out pits did). The
  pillar shrine stands from the grow beat (no build year found). Engine finale: fireworks (bursts stay above and behind the
  close end shot in the stills at 56 and 59 s).
- **Sound:** `scripts/soundtrack_yala.py` → `public/soundtrack_yala.wav`: -16.0 LUFS, true peak -1.6 dBTP, score +2.1 LU over
  the effects, ambience -10.6 LU under the score. Rebana, gambus and a serunai-like reed for the river town, the ranat for the
  grow shot; no bells at the mosque.

## v2 (lead review of PR #130, cloud, 25 Dec 2569)
1. **Payoff, one beat, one travelling move** (no two look-alike frames): 46.2 s close on the people and lamps at Suan Khwan
   Mueang (dist 28, el 36) → 50.2 s up and round over the whole lit web (dist 118, el 62, azimuth +50°) → 54.2 s down onto the
   pillar shrine (dist 36) → the close end. The callout ศาลหลักเมือง waits until 49 s, when the centre is in frame.
2. **Betong at the south edge** (above): skywalk moved to (−28.5, 36.4), the southern hills to the edge, a forest belt between
   town and mist, and the camera turned round: from high over the forest at the town's southern edge, pushing in to the skywalk
   standing above a soft sea of mist (smooth soft-edged sheets, not spheres), sky beyond the edge.
3. **Engine finale off** from city data (`finale: 'none'`, a mode the engine does not draw): the lit web is the finale. The
   firework pops in the score became soft shimmers. Consecutive stills (scale 0.25) at 54.0, 54.7, 55.0, 55.3, 55.8, 56.3, 57,
   58, 59 and 59.8 s: max mean-luma step 1.8 (limit 8).
4. **The landing reads "พ.ศ. 2569"** with no ราว from 2568.5 on (checked in full-size crops at 55.0, 55.4, 55.7 and 56.0 s).
- Contact sheet `yala_v2_contact.jpg`; `npm run check` 0 errors; soundtrack -16.0 LUFS, -1.6 dBTP.

## v3 ([local] render notes, cloud, 28 Dec 2569)
- **Frame 1159 (38.63 s):** the counter jumped 2529→2553 in one frame at the mosque/skywalk boundary, so the modern town
  appeared at once. The mosque beat now runs ราว 2518→2548 and the skywalk beat 2549→2564, so the town grows steadily round the
  mosque (the skywalk still rises as the counter passes 2559–2563). Consecutive stills 1152–1166: max mean-luma step 2.1.
- **Frame 1050 (35.0 s):** the mosque's base popped in at full width. The whole building and its pool now grow outward as well
  as up (from 15% width), over ราว 2521–2528; the clearing is cut at the beat's first year. Consecutive stills 1044–1056: max
  step 1.4.
- Stills: `yala_v3_fix_stills.jpg` (34.9, 35.1, 35.4, 38.3, 38.6, 39.1 s). `npm run check` 0 errors.
- **Worshippers off the pool** (lead, v3 stills at 2546/2549): they walked up across the reflecting pool. Their path is now
  set in the mosque's own frame, on the paving east of the pool (the west side is the railway embankment). Still:
  `yala_v3_worshippers.jpg` (37.7, 38.3, 38.6 s).
