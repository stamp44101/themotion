# Prachin Buri (ปราจีนบุรี, ศรีมหาโพธิ์คู่บ้าน เมืองโบราณศรีมโหสถ): brief

Research and map by cloud alone (no [gemini] / [local] pass), 25 Dec 2569, with free web search and fetch only. Details and
sources are in `prachinburi_research.md`. Map pull: `prachinburi_onep/` (OSM Overpass JSON and README; no ONEP layer yet,
so [local] should trace the footprint).

**The lead delegated every gate of this city to cloud** (owner's standing delegation): the cover pick, storyline v1 and the
v1 stills pass below are cloud's own calls, made without stopping for approval.

## Cover: the giant Bodhi tree (cloud's pick)
- **A ต้นศรีมหาโพธิ์ (picked).** A legend-scale Bodhi tree (38 units ≈ 5 km tall at 100 m/unit) grows up out of the plain at
  the south edge of the tile in 1.4 s. It has a thick bare trunk wound with the three-colour cloths (ผ้าแพรสามสี) and the
  crutch poles (ไม้ค้ำโพธิ์) leaned under its limbs, which make it a Thai temple Bodhi at a glance; its leaves shiver and
  fall. It sinks into the ground at 2.4–3.6 s, before the camera closes in. Identity: the first line of the provincial
  slogan "**ศรีมหาโพธิ์คู่บ้าน** ไผ่ตงหวานคู่เมือง ผลไม้ลือเลื่อง เขตเมืองทวารวดี". It comes back at the payoff as the
  real tree at Si Mahosot, lit with candles at dusk, and the clip ends close on it.
- **B a Dvaravati stone figure (the Ganesha or Buddha images of Si Mahosot).** Rejected: a statue does not move or grow,
  the attributions are scholarly rather than popular, and it has no natural callback.
- **C ตึกเจ้าพระยาอภัยภูเบศร.** Rejected for the cover: a two-storey house does not read at legend scale, and it already has
  its own beat.

## Map in one paragraph
The town lies on both banks of the **แม่น้ำปราจีนบุรี**, which runs east to west across the tile and turns south-west at
the western edge. The old town (the old ศาลากลาง, the market) is on the **south bank**; ศาลพระหลักเมือง (the origin) is on
the north bank by the water. The railway (the Eastern Line) runs east–west north of the river, with the station 1.9 km north
of the pillar. ตึกเจ้าพระยาอภัยภูเบศร stands on the south bank 2.6 km east of the pillar, with the hospital's herb garden
behind it. Roads: ถนนสุวินทวงศ์ (319) in from the north-west and down to the south-east, ถนนราษฎรดำริ to the station, 320
north, 3079 east, ปจ.2033 through the town, 3481 down the west, the bypass in the east. The tile is 8.4 × 9 km at 100 m/unit,
origin the pillar (14.05259 N, 101.37082 E), x = east and z = south.

**Two far places**, drawn at the tile edges on their real bearings from the old town hall, with open ground between them and
the town (the town's growth is boxed to z < 19, and the plain south of it is `openGround`):
- **เมืองโบราณศรีมโหสถ** (Sa Kaeo pond 13.88979, 101.41119) is really 18 km away at 13.7° east of south; it is drawn at the
  south edge at ~12.5°. Its rampart and moat (a rounded rectangle, 700 × 1,550 m) are drawn at half size. **สระมรกต** is
  really 2.9 km further SSE; drawn at ~16° (real ~15.8°). The Bodhi tree is drawn just west of the old city.
- **The forest of ดงพญาเย็น–เขาใหญ่** (Khao Yai National Park centroid 14.32598, 101.51134, 31 km at 26.6° east of north):
  a line of forested hills along the north edge, centred ~25° east of north. ทับลาน is further east and only named in the sub.

Drawing liberties (all in `places.ts` with comments):
- ตึกเจ้าพระยาอภัยภูเบศร is drawn ~400 m south of its real spot, to clear the river and ถนนปราจีนอนุสรณ์ in front of it.
- The station is drawn 400 m south-east of the OSM node, beside the track and clear of ถนนราษฎรดำริ.
- Streets along the banks are drawn ~80–90 m inland, so cars stay off the water.
- ถนน 319's last leg runs down the east side of the Si Mahosot site, clear of the old city and the tree.
- The real location of the 2,000-year Bodhi tree (วัดต้นโพธิ์ศรีมหาโพธิ, ต.โคกปีบ อ.ศรีมโหสถ) has no coordinate in OSM;
  it is placed by the old city in the same district.

## Years for the screen
| fact | status | use |
|---|---|---|
| เมืองศรีมโหสถ: earth rampart and moat, rounded rectangle 700 × 1,550 m | **ราว** พุทธศตวรรษที่ 11–18 (th.wiki แหล่งโบราณคดีเมืองศรีมโหสถ); "ทวารวดี" (district page) | moat beat, counter ราว 1143→1203, no year named |
| ขอม: อโรคยศาลา of Jayavarman VII (r. 1181–1218) at สระมรกต | **one source** (Silpa-mag) → caption says "สันนิษฐาน" | khmer beat, counter ราว 1727→1753, no year named |
| สระแก้ว, the carved pond (makara, elephants, naga) | ~1,500 years (onep.go.th, Silpa-mag) | drawn inside the old city; not captioned |
| เมืองบางคาง on the river in early Ayutthaya, a road to Cambodia | **ราว** (Silpa-mag on the Lawaek chronicle) | bangkhang beat, counter ราว 2003→2103, no year named |
| มณฑลปราจีนบุรี set up | 2436 (th.wiki; not 2437); its seat moved to Chachoengsao 2445 | not shown (nothing to show) |
| **ตึกเจ้าพระยาอภัยภูเบศร** built by เจ้าพระยาอภัยภูเบศร (ชุ่ม อภัยวงศ์) to receive King Rama V, who died before he used it | **ยืนยัน 2452** (several: th.wiki, travel sites; the firm Howard Erskine) | **held 2452 ≥ 1 s** |
| Eastern Line Chachoengsao–Kabin Buri through Prachin Buri | 1 ม.ค. 2467 old reckoning = 1 Jan 1925 CE (= 2468 new reckoning; en.wiki 1925) | train beat, counter ราว 2465→2471, **not held** |
| The hospital opened in the mansion | 2484 | inside the grow run |
| Renamed โรงพยาบาลเจ้าพระยาอภัยภูเบศร | 2509; the day is **ขัดแย้ง** (24 มิ.ย. th.wiki vs 20 June en.wiki) | not named |
| The herb-medicine programme (สมุนไพรอภัยภูเบศร) | from the 2520s–2530s; no single year | herbs beat, counter ราว 2526→2547, no year named |
| Mansion registered as a monument; restored, reopened | 2533; restored 2563, reopened 23 ต.ค. 2564 | not named |
| **ผืนป่าดงพญาเย็น–เขาใหญ่ inscribed a World Heritage site** (5 areas incl. Khao Yai and Thap Lan) | **ยืนยัน 15 ก.ค. 2548** (UNESCO) | **held 2548 ≥ 1 s** |
| The Bodhi tree at วัดต้นโพธิ์ศรีมหาโพธิ "over 2,000 years old" | **legend / claim** (Matichon, TrueID); no dating, no proof it is the oldest | sub says "ที่เล่ากันว่า" |
| Taksin's route through Prachin / ด่านกบแจะ | a hypothesis outside the chronicle (Silpa-mag); the year 2309/2310 is **ขัดแย้ง** | **dropped** |
| 304 Industrial Park | founding year **ไม่ทราบ** | left out |
| today | 2569 | held at the end |

## Storyline v1 (cloud's call under the delegation)
Worksheet (`docs/storyline.md` §5, §7 v2): **hero** the giant Bodhi tree at 0–2 s, callback the lit tree at 50.6–54 s (84%
of the clip). **Spine**: an ancient moated city → a Khmer healing hall → the town moves to the river → a mansion for a king
→ the railway → the town grows → it becomes the home of Thai herbal medicine → the forest is a world heritage site → the
tree of the slogan, lit at dusk. **One verb per beat**: dig, carry, move, raise, arrive, grow, plant, roam, light.

| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title ปราจีนบุรี / "ศรีมหาโพธิ์คู่บ้าน เมืองโบราณศรีมโหสถ" | the giant Bodhi tree grows up on the plain, leaves shivering, then sinks |
| moat | build | 3.0–8.8 | ราว 1143→1203 | – | "ขุดคูเมืองศรีมโหสถ" / "เมืองทวารวดี คันดินคูน้ำ 700 × 1,550 เมตร" | 14 diggers ring the enclosure; the moat fills behind them, the rampart rises, Sa Kaeo and houses appear inside |
| khmer | procession | 8.8–14.6 | ราว 1727→1753 | – | "ขอมสร้างอโรคยศาลา" / "สันนิษฐานว่าอยู่ที่สระมรกต สมัยชัยวรมันที่ 7" | the laterite chapel rises by Sa Morakot; pilgrims carry the sick in a litter from the old city to the pond; callout สระมรกต |
| bangkhang | arrive | 14.6–20.6 | ราว 2003→2103 | – | "ย้ายเมืองมาริมแม่น้ำ" / "สมัยอยุธยาเรียกเมืองบางคาง ทางผ่านไปกัมพูชา" | families with ox-carts walk north from the old city to the river; houses go up on the south bank |
| mansion | build | 20.6–26.4 | **2452** | **≥ 1 s** | "ตึกรอรับเสด็จรัชกาลที่ 5" / "เจ้าพระยาอภัยภูเบศร สร้าง พ.ศ. 2452" | the two-storey European house rises in scaffolding, builders round it; seen across the river; callout ตึกเจ้าพระยาอภัยภูเบศร |
| train | arrive | 26.4–32.0 | ราว 2465→2471 | – | "รถไฟมาถึงเมืองปราจีน" / "ทางรถไฟสายตะวันออก จากฉะเชิงเทรา" | the track and station are built; the first steam train runs down the line toward the lens, past the station |
| grow | grow | 32.0–39.6 | ราว 2472→2525 | – | "เมืองปราจีนโตสองฝั่งน้ำ" / "ถนนสุวินทวงศ์ สะพานข้ามแม่น้ำ ตลาด" | wide shot 170–195: roads, bridges, the town spreading over both banks |
| herbs | trade | 39.6–44.8 | ราว 2526→2547 | – | "สมุนไพรอภัยภูเบศร" / "โรงพยาบาลในตึกเก่า ต้นแบบการแพทย์แผนไทย" | herb beds planted behind the mansion, drying racks, workers; callout สวนสมุนไพร |
| forest | celebrate | 44.8–49.8 | **2548** | **≥ 1 s** | "ผืนป่ามรดกโลก" / "ดงพญาเย็น–เขาใหญ่ ทับลาน 15 ก.ค. 2548" | wild elephants with calves come out of the forest on the north edge; hornbills cross |
| bodhi | procession | 49.8–54.4 | ราว 2549→2568 | – | "ศรีมหาโพธิ์คู่บ้าน" / "ต้นโพธิ์ที่เล่ากันว่าอายุกว่าสองพันปี" | dusk: people walk round the tree with candles, lamps in its crown, candles on its railing; callout ต้นศรีมหาโพธิ์ (the callback) |
| today | today | 54.6–56.4 | 2569 | 2569 | finale "ปราจีนบุรี" / "ศรีมหาโพธิ์คู่บ้าน เขตเมืองทวารวดี" | close on the lit tree at night, Si Mahosot's moat beside it |

Kinds: legend / build / procession / arrive / build / arrive / grow / trade / celebrate / procession / today (no two in a
row, two `build`). The spectacle starts at 0 s. The clip ends close on something big and lit: the Bodhi tree with its
candles. Tagline: from the provincial slogan. Finale kicker "ราว พ.ศ. 1150 – 2569" (approximate, the old city is dated to
centuries only).

**Approximate years:** `index.ts` wraps `story.yearAt` to remember the last year and makes `approxBefore` a getter: −1e9
during the exact holds (2452, 2548, today), 1e9 everywhere else, so every other span reads "ราว พ.ศ." and keeps moving.

Facts with nothing to show: the มณฑล (2436–2445), the hospital's renaming day (disputed), the 304 industrial estate (no
year), Taksin's route (a hypothesis).

## v1 build (cloud, 25 Dec)
`src/cities/prachinburi/`, 100 m/unit, origin the pillar. No walled city (`noWall`, `noMoat`); the engine's `city` is the
old town on the south bank. Houses from 1480 CE (inside the bangkhang beat); modern sprawl from 1932 CE, low (no towers,
`highRise` 1e9), boxed to the town so the plain to Si Mahosot and the forest stay open. The river is one centreline. Si
Mahosot's moat is laid as short water pieces round the ring up to the head of the cut (no polygon). Stills are in
`prachinburi_v1_contact.jpg`. Sound is `scripts/soundtrack_prachinburi.py`: −16.0 LUFS, the score +2.3 LU over the effects,
ambience −10.5 LU under the score. The cover's zoom-in (frames 96–124 at scale 0.25) steps at most 3.8 in mean luma.

Fixed on the stills before handing them over:
- The cover tree read as a green blob: its crown hid the trunk. The trunk is now taller and bare, the crown is high and
  broken into clumps, and the trunk carries the three cloths and the crutch poles; the tree is 38 units (most of the tile).
- The Khmer shot showed the tile's south edge as a brown cliff. The camera now stands west and looks along the edge.
- The mansion faced the river while the camera looked at its back through trees; the camera now stands over the water.
- The train crossed the narrow portrait frame in a second. The camera now looks down the line and the train comes toward it.
- The town sprawled over Si Mahosot and up to the forest edge by 2550; `urbanBox` now stops it at z −27…19.
- Roads through the mansion, Si Mahosot and the tree; the station on a road: each moved (see the liberties above).
- The end shot cut the tree at the frame's edge and its lamps were too small to read at night; both fixed. At night the
  crown is lit warm from below (a small emissive, tied to the night), and a candle stands on each post of its railing.
- The elephants walked behind the forest's front trees; they now come out on a meadow in front of the forest line, and
  the camera stands higher (38–40°).
- The engine's finale lanterns floated past the lens as blurred dots by the counter; the finale is off from city data
  (`finale: 'off'`), and the lit tree ends the clip.
- A five-storey block stood in the herb shot's foreground; the mansion's park (`openGround`) now covers the garden's
  south-east side.
- Si Mahosot, Sa Morakot and the tree moved 160 m north so the Khmer shot keeps the tile's south edge out of frame.

Notes for the owner:
- Si Mahosot's age is given in centuries only; the moat beat's counter moves and names no year.
- The Khmer healing hall at Sa Morakot rests on one source, so the caption says "สันนิษฐาน".
- The railway reached Prachin Buri on 1 Jan 2467 by the old reckoning (1 Jan 1925 CE). It is not held, because the old and
  new reckonings give different พ.ศ. years.
- The Bodhi tree's 2,000 years is a local claim; the sub says "ที่เล่ากันว่า".
- Taksin's route through Prachin is a hypothesis outside the chronicle, so it was dropped.

## v1.1 (cloud, 25 Dec; lead's review of v1)
- The last ~6 s held one angle on the tree (53.0, 55.3, 59.0 s nearly the same frame). The camera now keeps travelling: it
  swings round the tree as dusk falls (azimuth 30 → −46 by 54.4 s), then comes in low from the north-west (−118 at 57 s,
  −146 at 60 s, elevation 13 → 9). The candle ring is in the foreground, the crown sits under the end card, and the card
  reads on the dusk sky beyond the tile's south edge. Two clearings keep trees out from between the lens and the ring.
- Luma across the move (frames 1625–1715 at scale 0.25): the largest step is 2.65.
- The contact sheet's last two stills are the new 55.0 s and 59.7 s frames.

## v1.2 (cloud, 28 Dec; [local]'s check_render)
- [local]'s first render failed check_render: a 9.6 mean-luma step at 26.86 s (frames 804–807), as the camera crossed
  fast from the mansion's bright field to the dark trees by the station. The crossing now takes 2.8 s instead of 1.8 s
  (the mansion shot ends at 25.4 s, its callout at 25.3 s; the train shot starts at 28.2 s), runs through six eased keys
  instead of three, and is lifted (`between(..., 6, 0.8)`) so it goes over the canopy instead of skimming it. Both ends
  sit at 34° elevation.
- Measured on consecutive stills at scale 0.5: frames 790–820 step at most 3.15, frames 755–791 at most 2.45. Strip:
  `prachinburi_v1_luma_795_815.jpg`. `npm run check`: 0 errors. Merged origin/main.
