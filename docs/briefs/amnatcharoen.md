# Amnat Charoen (อำนาจเจริญ, พระมงคลมิ่งเมือง พระใหญ่คู่เมือง): brief

Research and map by cloud alone (no [gemini] / [local] pass), 25 Dec 2569, with free web search and fetch only. The map pull
is in `amnatcharoen_onep/`: the OSM Overpass JSON and a README. There is no ONEP layer yet, so [local] should trace the
footprint.

**The lead delegated every gate of this city to cloud** (owner's standing delegation). The cover pick, storyline v1 and the
v1 stills pass below are cloud's own calls, made without stopping for approval.

## Sources
- th.wiki จังหวัดอำนาจเจริญ: history section; the move to บ้านค้อ in 2393; the naming in 2401; the district renames.
- th.wiki อำเภอเมืองอำนาจเจริญ: อำเภออำนาจเจริญ became อำเภอบุ่ง on 29 เม.ย. 2460, and was renamed back on 17 เม.ย. 2482.
- th.wiki พระมงคลมิ่งเมือง (พระใหญ่): built 2508 on เขาดานพระบาท (ภูสิงห์/ภูโมก, ต.บุ่ง); 20 m tall, 11 m across the lap,
  reinforced concrete in gold mosaic; two red sandstone Dvaravati images behind it.
- wongnai and gotoknow (secondary): 2508; gotoknow says the image follows พระพุทธชินราช and gives 9 m lap and ~11 m height.
- Royal Gazette reference: พ.ร.บ.ตั้งจังหวัดอำนาจเจริญ พ.ศ. 2536, ราชกิจจานุเบกษา เล่ม 110 ตอน 125 ก, 2 ก.ย. 2536.
- silpa-mag (search snippet only; the page returned 403): the 2401 naming after the governor's title พระอมรอำนาจ.
- en.wiki Amnat Charoen province: Rama III for the naming (uncited); 12 Jan 1993 for the province; the district reduced ~1900.
- Nominatim/OSM positions: the statue 15.89156 N 104.62190 E; the city pillar 15.86882 N 104.62380 E; หนองเม็ก
  15.85916 N 104.62663 E; ศาลากลาง 15.90148 N 104.62308 E; Chanuman 16.22767 N 105.00454 E; Lue Amnat district centroid
  15.6975 N 104.6985 E.

## Years for the screen
| fact | status | use |
|---|---|---|
| Two red sandstone Dvaravati images on เขาดานพระบาท; a sacred site "more than 2,000 years" | **ราว**: no dated source; Dvaravati style puts them around พ.ศ. 1200–1400 | counter runs พ.ศ. 1203→1403 under "ราว", no year named |
| People move to บ้านค้อ (later บ้านค้อใหญ่คอนไชย, now อ.ลืออำนาจ) | **ราว 2393**: th.wiki only, no primary source | counter runs 2387→2397 under "ราว", no year named |
| **Named เมืองอำนาจเจริญ, after the first governor's title พระอมรอำนาจ** | **ยืนยัน 2401** (th.wiki verbatim and silpa-mag). The reign is **ขัดแย้ง**: 2401 falls under Rama IV and th.wiki says Rama IV, while en.wiki (uncited) says Rama III. The parent town เขมราฐ is in th.wiki's summary only | **held 2401 ≥ 1 s**; the sub names the year and the title, not the reign |
| The office moves to บ้านบุ่ง and the town is reduced to a district | **ราว 2443** (en.wiki only); the move's year is not sourced | counter runs 2443→2460 under "ราว", no year named |
| อำเภออำนาจเจริญ renamed อำเภอบุ่ง | 29 เม.ย. 2460 (th.wiki) | the bung beat ends on 2460; the sub says it, no year named |
| Renamed back to อำเภออำนาจเจริญ | 17 เม.ย. 2482 (th.wiki) | passed inside the grow run (2460→2506), no year named |
| **พระมงคลมิ่งเมือง built on เขาดานพระบาท** | **ยืนยัน 2508** (th.wiki, wongnai). The size is **ขัดแย้ง**: 20 m tall and 11 m lap (th.wiki) against ~11 m and 9 m lap (gotoknow) | **held 2508 ≥ 1 s**; the sub uses th.wiki's 20 m |
| **The province, split from อุบลราชธานี** | **ยืนยัน 2536** (Act in the Royal Gazette, 2 ก.ย. 2536). The day it took effect is **ขัดแย้ง**: 1 ธ.ค. 2536 (th.wiki) or 12 Jan 1993 (en.wiki, which cannot be right for an Act gazetted in Sep 2536 = 1993) | **held 2536 ≥ 1 s**; no day named |
| today | 2569 | the counter lands on "พ.ศ. 2569" exactly, without ราว |

"ราว" on the counter comes from a getter on `approxBefore` in `index.ts`. `yearAt` remembers the last year asked for. The
getter returns -1e9 (no ราว) during the three exact holds and from 2025.55 on, and 1e9 (ราว) everywhere else, so every era
without a sourced exact year reads "ราว พ.ศ." and keeps moving.

## Cover: the gilt Buddha in the paddies (cloud's pick)
- **A พระมงคลมิ่งเมือง rising (picked).** A giant gilt seated Buddha subduing Mara, on a lotus throne with the Chinnarat-style
  flame arch and naga heads. It is legend scale: 60 units, ~6 km at 100 m/unit, spanning most of the tile, standing on the jasmine-rice paddies in the
  middle of the tile. At frame 0 it is already 80% up, so the thumbnail shows it, and its tip stays below the intro subtitle; it finishes rising by 1.4 s,
  then sinks into the paddies over 2.6–3.7 s, before the camera closes in. It is the province's emblem and slogan
  ("พระมงคลมิ่งเมือง แหล่งรุ่งเรืองเจ็ดลุ่มน้ำ"). The callback is the same statue at real scale on the hill's crown: built in the
  buddha beat, and lit with candles in the payoff and the close.
- **B the settlers' carts into บ้านค้อ.** Rejected: smaller, and not iconic at 1 s.

## Map in one paragraph
The town is on flat paddy land with one low laterite hill, เขาดานพระบาท (ภูสิงห์–ภูโมก), 2.5 km north of the city pillar,
where the statue sits on the crown. The old town lies around the pillar, with the district office drawn beside it and
หนองเม็ก (the town pond, now a park) just south. Route 212 (Ubon–Mukdahan) runs north–south through the east of the town and
Route 202 east–west. A stream runs east–west across the south of the tile. The tile is 8 × 8 km at 100 m/unit (the engine draws the ground as a square, so the tile is square): origin the
pillar, x = east, z = south.

**Two far places**, each drawn at the tile edge on its real bearing (≤ 30° off), with open paddy between it and the town:
- **บ้านค้อ** (now อ.ลืออำนาจ) is really ~19 km SSE, at a bearing of 157°. It is drawn at [12.4, 27.6] (bearing 156°), and the
  settlers come in along the south edge from the east. The village itself is not in OSM; it is pinned at the district centroid.
- **The Mekong at ชานุมาน** is really ~55 km NE, at 46°. It is drawn as a strip across the NE corner, at 33°, and the grow
  shot's callout แม่น้ำโขง points at it.

Drawing liberties (all in `places.ts` with comments):
- The district office's first site at บ้านบุ่ง is not in the sources. It is drawn beside the pillar, and the province beat
  shows flags and a crowd on the square there, not the ศาลากลาง (its build date is unknown).
- The statue faces SSE, toward the town. This is an assumption: no source gives its facing.
- The hill is 130 m high in the drawing. The real hill is a low rise (its height is not in the sources), raised here so that the
  statue reads on wide shots.

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title อำนาจเจริญ / "พระมงคลมิ่งเมือง พระใหญ่คู่เมือง" | the giant gilt Buddha in the paddies, then it sinks |
| sandstone | build | 3.0–8.6 | ราว 1203→1403 | – | "พระหินทรายแดงทวารวดี" / "พระพุทธรูป 2 องค์บนเขาดานพระบาท" | carvers on the hill's crown; the two red images rise from the stone |
| settle | procession | 8.6–14.6 | ราว 2387→2397 | – | "ผู้คนย้ายมาตั้งบ้านค้อ" / "ต่อมาเรียกบ้านค้อใหญ่คอนไชย" | ox carts and families in a column along the south edge; the stilt houses go up; callout บ้านค้อ |
| amnat | celebrate | 14.6–20.4 | **2401** | **2401 ≥ 1 s** | "ตั้งเป็นเมืองอำนาจเจริญ" / "พ.ศ. 2401 ตามราชทินนามเจ้าเมือง พระอมรอำนาจ" | the new governor's procession under parasols; the crowd at the sala |
| bung | arrive | 20.4–26.6 | ราว 2443→2460 | – | "ที่ว่าการมาอยู่บ้านบุ่ง" / "ลดเป็นอำเภอ ตั้งชื่อตามตำบลบุ่ง" | the officials' carts up R212 to the pillar; the office goes up; houses spread; callout บ้านบุ่ง |
| grow | grow | 26.6–34.8 | 2460→2506 | – | "เมืองโตกลางทุ่งข้าวหอม" / "อำเภอบุ่งกลับมาใช้ชื่ออำนาจเจริญ" | wide shot ≥ 170: roads, paddies and the town spreading; callout แม่น้ำโขง at the NE corner |
| buddha | build | 34.8–40.8 | **2508** | **2508 ≥ 1 s** | "สร้างพระมงคลมิ่งเมือง" / "พ.ศ. 2508 สูง 20 เมตร ประดับโมเสกทองทั้งองค์" | bamboo scaffold on the crown; the grey concrete image rises; the gold mosaic; the scaffold comes down; callout |
| province | celebrate | 40.8–46.4 | **2536** | **2536 ≥ 1 s** | "ตั้งจังหวัดอำนาจเจริญ" / "พ.ศ. 2536 แยกจากอุบลราชธานี" | seven flagpoles go up on the square; a crowd in a loose arc |
| payoff | procession | 46.4–54.4 | 2537→2568 | – | "พระใหญ่คู่เมือง" / "ผู้คนเดินถือเทียนขึ้นไหว้พระประจำจังหวัด" | dusk to night: pilgrims with candles walk up and circle the lit statue (callback); callout พระมงคลมิ่งเมือง |
| today | today | 54.6–56.4 | 2569 | 2569 | finale "อำนาจเจริญ" / "พระมงคลมิ่งเมือง แหล่งรุ่งเรืองเจ็ดลุ่มน้ำ" | the camera comes down the slope to the statue's front; the end holds close and low on the lit statue on its crown, filling the lower half, with the town lights behind and the end card on the night sky |

Kinds: legend / build / procession / celebrate / arrive / grow / build / celebrate / procession / today. No kind repeats
back to back; motion starts at 3.6 s. The clip ends close on something big and lit: the gold statue at night. The finale
kicker is "ราว พ.ศ. 1200 – 2569" (approximate, because the sandstone images are undated). The engine's lantern and firework
finale is turned off: it renders at the origin, in the lens of the closing shot.
Facts with nothing to show: the earlier settlements at บ้านช่องนาง and เมืองพนานิคม; the parent town เขมราฐ.

## v1 build (cloud, 25 Dec)
`src/cities/amnatcharoen/`, 100 m/unit, origin the city pillar. No walled city (`noWall`, `noMoat`). Villages and paddies
from 1845; houses from 1900; modern sprawl from 1925, with no towers (`highRise` 1e9). The rivers are traced as
centrelines: the stream and the Mekong corner. Stills are in `amnatcharoen_v1_contact.jpg`. The sound is
`scripts/soundtrack_amnatcharoen.py`, an Isan palette (khaen, a phin-like pluck, pong lang bars, klong and ching): −16 LUFS,
the score +2.9 LU over the effects, ambience −11.7 LU under the score, every event with its own small sound, a rising bridge
into each beat, and nothing sharp above ~2.4 kHz.

Fixed on the first stills before handing them over:
- The settle shot looked north from beyond the south edge into a white void. Ban Kho sits 5 units further from the tile's south edge, and the camera looks from the north as it
  follows the column in from the east, at 38 → 32 → 28 out.
- The province crowd stood in a dense grid. It is now 14 people in a loose arc facing the flags, ~0.6 apart.
- The officials reached the office in 1.5 s. They now walk the whole beat, with the camera following them up R212.
- The amnat sub wrapped to two lines. It is shortened, and the reign is dropped because it is disputed.
- The bung beat's counter stopped at 2459 while the sub named the 2460 rename. It now runs to 2460.

## Asks for [local]
- Trace the ONEP municipal footprint (`city.outline`); new camera keys after that.
- Pin บ้านค้อใหญ่คอนไชย (OSM lacks it; it is drawn at the Lue Amnat district centroid).
- Confirm the statue's facing from aerial imagery.

## v2 (cloud, 25 Dec): the lead's review of v1
Stills: `amnatcharoen_v2_contact.jpg`.
1. **Cover.** The statue was about a quarter of the tile. It is now 60 units (most of the tile) and starts 80% risen. The cover camera looks a little higher, so the arch's tip stays below the intro subtitle's last line. It sinks over 2.6–3.7 s (1.1 s), before the camera closes in. Gilt stays matte (roughness 0.62).
2. **Ending.** The statue was small among the town lights. The payoff now swings round the crown from the east to the south-west (110° over 5.4 s). `today` comes down the slope to the statue's front, and the end holds close and low (16 out, 9°) on the lit statue on its crown. It fills the lower half, with the town lights behind and the end card on the night sky. Luma across the dusk move, sampled every 5 frames from 1640 to 1680 and in consecutive pairs: the largest step is 2.8 per frame (limit 8), and the lowest level before the finale is 47 (floor 35).
3. **2551 and 2569 were nearly the same frame.** 2551 is now a high three-quarter view from the east as the camera swings; 2569 is low in front of the statue, on the way down the slope.
4. **1239 and 1334 share a caption on purpose.** They are one beat (sandstone): the counter runs ราว 1203→1403 while the carvers work and the two images take shape one after the other.

## v2.1 (cloud, 28 Dec): [local]'s pre-render note
- **2401: field patches floated in the sky past the tile's top-right edge.** Cause: the engine draws the ground as a square
  as wide as the tile (S = x1 − x0, centred), but the tile was 68 × 92. Paddies, roads and the Mekong past z ±34 were drawn
  with no ground under them. The tile is now a true 80 × 80 square (x, z −40..40). R212, R202, the stream and the Mekong
  run out to the new edges, and the settlers' route starts at the east edge, with the column's timing unchanged. The far
  places keep their bearings (`check_story` geo check passes). Stills: `amnatcharoen_v2_1_contact.jpg`.

## v2.2 (cloud, 28 Dec): check_render on [local]'s render
- **Light step 11.6 at 8.57 s (limit 8).** The camera flew low from the hill over the cover's big bright clearing and
  straight into dark forest on its way to Ban Kho. The move is now lifted (`between(SA_END, SE_IN, 6, 1.2)`, the drone
  rising to ~2.2× its distance mid-move), so each frame takes in clearing and forest together. Measured on consecutive
  stills across frames 222–300: max step 4.9. Jerk stays within `check_story`. Strip: `amnatcharoen_v2_2_luma.jpg`
  (frames 230, 250, 265, 285).

## v2.3: the image was mirrored (fixed)
[local] found พระมงคลมิ่งเมือง mirrored (PR #128, comment 8142901428). The image faces +z, so its own right is -x. Fixed in
`buddha.tsx`: in ปางมารวิชัย the RIGHT hand (-x) now lies over the right knee and the LEFT hand (+x) rests in the lap. The
sash hangs from the LEFT shoulder (+x). Each arm is now two capsules, shoulder to elbow and elbow to hand, built from joint
points (`Limb`), so the elbows meet with no gap. Stills: `amnatcharoen_v2_3_f45.png` (cover, 1.5 s) and
`amnatcharoen_v2_3_f1740.png` (close, 58 s).
