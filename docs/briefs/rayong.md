# Rayong (ระยอง, เมืองพระเจ้าตาก นางเงือกพระอภัยมณี): brief

Research and map by cloud alone (no [gemini] / [local] pass), 9 Dec 2569: `rayong_research.md` (6 parts) and
`rayong_onep/` (19 pins, OSM, the imagery map; README there).

**The owner delegated every gate in this session** ("ปกติเสนออะไรทึ่สุดผมก็เอาอันนัันแหละ ทำแทนผมทีนะ"; "ให้ตอนจนเหลือแค่
ส่งงานหา local พร้อมให้เรนเดอร์ แล้วเรียกผมแล้วกัน"). Cloud took its own recommendation at the cover pick, storyline v1 and the
v1 stills pass.

## Cover: A, cloud's pick (delegated, 9 Dec)
`rayong_styleframes.jpg` (0/1/2/3 s), code `src/styleframes/rayong.tsx` (`RayongStyleA`, `B`), cover component
`src/cities/rayong/Cover.tsx`. Both stand on the whole land tile at legend scale, half made by hand at frame 0, and change shape.
- **A, the mermaid of พระอภัยมณี (the pick).** A 5.8 km mermaid lies on the shore east of the river's mouth. At frame 0 her
  upper body and the top of her tail are finished; the rest is a rough block of rock, a giant chisel and mallet working at
  the carve front, chips flying. The block becomes a scaled tail by 1.9 s and the fin slaps the shallows (rings of
  splash). Big, identity (the mermaid statues at หาดทรายแก้ว and at the Sunthorn Phu memorial), moving, surprising. She comes
  back in the payoff as the statue on หาดทรายแก้ว.
- **B, Phra Aphai Mani's pipe.** A giant ปี่ turned on a lathe, its holes bored, then raised and played (rings of sound over
  the gulf). On the thumbnail it read as a log.
- Fixed before showing: the mermaid first stood at ~1/10 of the frame (scaled from 30 to 58 units and the camera re-aimed);
  the rock she lay on read as a grey boat (cut to a low dark slab); her upper body was too small to read (×1.35).

## Map in one paragraph
The town stands on the north bank of the Rayong river (OSM "คลองใหญ่") ~3 km from the sea, round วัดลุ่ม and ถนนยมจินดา.
The river meanders west along the town's south edge, turns at แสงจันทร์ and runs back east behind the beach as a lagoon
(ปากน้ำ, the fishing quarter, on its north bank) to its mouth at แหลมเจริญ. ถนนสุขุมวิท crosses the town; ทล.36 loops round
the north. Far places, both on their real bearings: มาบตาพุด (15 km W) at the west edge, เกาะเสม็ด (23.7 km SE) at the
south-east corner. 100 m/unit, tile x -62..56, z -38..66. The sea is one flat shape from the OSM coastline, cut at the
tile edges, with เกาะเสม็ด as a hole.

## Years for the screen
| fact | status | use |
|---|---|---|
| วัดลุ่ม founded | 2234, local history | not shown |
| **Phraya Tak camps at วัดลุ่ม** (out of Ayutthaya 3 Jan 1767 CE) | early 1767 CE; **the Thai year is 2309 (old reckoning) or 2310 (modern)**; month not found; whether the governor welcomed or fought him is told both ways | the counter runs 2304 → 2313 at ~0.64 s a year, prefixed ราว, **no hold, no year named** |
| Sunthorn Phu walks through Rayong to แกลง (นิราศเมืองแกลง) | **ราว 2349**; the father's home at บ้านกร่ำ is disputed | the counter runs 2345-2353, no year named |
| ยมจินดา, the river as the town's road | Rama VI's reign, as a period | the counter runs 2448-2473, no year named |
| **The Erawan gas comes ashore at มาบตาพุด** | **confirmed 2524** (valve opened 12 ก.ย. 2524, several sources) | **held 2524** |
| Ko Samet national park | 1 ต.ค. 2524 | not shown |
| The estate opens | **ขัดแย้ง 2532 / 2533** | the counter runs 2526-2539, no year named |
| Sunthorn Phu memorial with the mermaid (แกลง) | 25 พ.ค. 2513 | not shown (a third far place) |

Approximate or disputed, for the owner: 2309/2310 (Taksin; same CE year, two reckonings), ราว 2349 (the walk), 2532/2533
(the estate); "เกาะแก้วพิสดาร = เกาะเสม็ด" (Silpa disputes it: not claimed on screen). มาบตาพุด's accidents (2543, 2555) are
within living memory and out (§3.6a). เกาะเสม็ด is drawn ~13 units long for its real 6.8 km and ~9 units off the coast
for 6.5 km.

## Storyline v1 (cloud's pick; the owner delegated it)
```
Hero (0-3 s): the mermaid of พระอภัยมณี carved out of the rock on the shore; the block becomes a tail; the fin slaps the sea
  BIG IDENTITY MOVING SURPRISING
Hero sound: mallet on chisel, chips, a grinding stone, a whoosh and a splash, a low gong; the pi reed underneath
Open loop: "why a mermaid?" -> Sunthorn Phu walks through Rayong (10 s) and the mermaid on หาดทรายแก้ว (44 s)
First event (3-9 s, people): Phraya Tak's elephant and men march in to วัดลุ่ม, make camp, drill; Rayong men join
Spectacle (by 12 s): the march (procession)
Middle beats: arrive (the poet) / trade (the river town) / discover (the gas) / build (the estate)
Grow shot: 35.5-43.6 s, 2540-2559, wide 178-202
Payoff (44-54 s): ferries to หาดทรายแก้ว, the crowd, the mermaid statue (callback)
Tagline: "เกาะเสม็ดสวยงาม ล้ำเลิศน้ำปลา" (two phrases of the provincial slogan as commonly quoted; its full official wording
  was not confirmed by a search)
Facts with nothing to show: the name from the ประดู่ tree (Chong); the national park (2524); the memorial at แกลง (2513)
```
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0-3.0 | ราว 2299-2302 (under the title) | - | title ระยอง / sub "นางเงือกพระอภัยมณี เมืองพระเจ้าตาก" | the mermaid carved and slapping the sea |
| taksin | procession | 3.0-9.4 | ราว 2304 → 2313 (0.64 s a year) | - | "พระยาตากตั้งทัพที่วัดลุ่ม" / "ฝ่าวงล้อมอยุธยามาพักพลที่ระยอง ก่อนตีจันทบุรี" | the elephant with the parasol and ~32 men march in from the NW; lean-tos go up round the wat; the men fall into ranks and drill; Rayong men join |
| sunthorn | arrive | 9.7-15.6 | 2345 → 2353 (0.73 s a year) | - | "สุนทรภู่เดินผ่านระยอง" / "ไปหาบิดาที่เมืองแกลง เกิดเป็นนิราศเมืองแกลง" | the poet, two pupils and a guide walk the north bank past วัดลุ่ม, are poled over the river, walk on east |
| oldtown | trade | 15.9-22.0 | 2448 → 2473 (passing, ~0.25 s a year) | - | "ย่านการค้าริมแม่น้ำระยอง" / "ถนนยมจินดา เรือสินค้า และน้ำปลาระยอง" | riverside shophouses go up on ยมจินดา; cargo boats pole up to the landing; porters carry jars of fish sauce |
| gas | discover | 22.3-28.6 | 2524 | **2524** | "ท่อก๊าซขึ้นฝั่งที่มาบตาพุด" / "ก๊าซจากแหล่งเอราวัณ ท่อใต้ทะเลราว 425 กม." | the pipe barge comes in with a line of floats; the pipe is hauled up the beach; the plant rises; guests at the valve; the flare lights |
| estate | build | 28.9-35.2 | 2526 → 2539 | - | "นิคมมาบตาพุดผุดขึ้น" / "หัวใจอีสเทิร์นซีบอร์ด ศูนย์ปิโตรเคมีใหญ่สุดของไทย" | tanks, columns and stacks rise across the block; the jetty runs out on piers; a tanker comes in |
| grow | grow | 35.5-43.6 | 2540 → 2556 | - | "ระยองโตเป็นเมืองโรงงาน" / "จากเมืองน้ำปลา สู่เมืองท่าและโรงงาน" | wide: the town fills the plain between ทล.36 and the beach; fishing boats off the mouth |
| samet | celebrate | 44.0-53.9 | 2557 → 2568 (0.87 s a year) | - | "นางเงือกแห่งเกาะเสม็ด" / "รูปปั้นพระอภัยมณีกับนางเงือกที่หาดทรายแก้ว" | ferries in from the east to the pier; the crowd under umbrellas; the mermaid and Phra Aphai Mani statues (callback) |
| today | today | 54.1-56.4 | 2569 ≥ 1 s | 2569 | finale + tagline | the whole tile at the cover's distance, a city on the river, fireworks |

Kinds: legend / procession / arrive / trade / discover / build / grow / celebrate / today. No two alike in a row, one
`build`. Far places: มาบตาพุด (gas, estate) and เกาะเสม็ด (cover's sea, payoff). No year is named on screen that the counter
does not hold.

## v1 build (cloud, 9 Dec)
`src/cities/rayong/`, 100 m/unit, origin the city pillar. Three path rivers (the Rayong river with its lagoon and mouth,
คลองคา, the straight channel). Score `scripts/soundtrack_rayong.py` (-16.0 LUFS, score +2.1 LU over the effects, ambience
-11.2 LU under the score). `npm run check`: 0 errors. Stills: `rayong_v1_contact.jpg`.
- Captions cut to one line (four were 860-924 px).
- Fixed on the stills before passing: the march was behind trees (wider clearings along the track; the column denser; the
  camera aimed at it); the lean-tos popped in as flat squares (now grown whole); the poet's party was lost in the field
  (walks the river bank, white clothes and bundles, the camera follows at 16-18); the shophouses stood on ยมจินดา and
  ถนนสุขุมวิท (moved to the strip between the street and the river, the street's end shortened off วัดลุ่ม); a side road
  ran through them (ถนนตากสินมหาราช's line re-routed west of the old town); the tanker came in off frame (shorter path);
  the ferries came in off frame (camera turned east); เกาะเสม็ด was a bare pale blob (a forest tint and hand-placed trees);
  the statue's tail lay in the sea (moved south on the beach and turned to face the camera, the tail on the sand).
- Left as it is: the grandeur warning (the old town is 0.7% of the tile): the old town is a strip on the river; today's
  sprawl fills the plain for the landing.
- Render notes for [local]: every growing mesh is gated on k > 0.02; the flare and the splash are meshBasic,
  toneMapped off; the sea polygon has no repeated or collinear points; the cover mermaid folds away over 3.4-4.2 s (no
  one-frame vanish); the camp's lean-tos fade out with the counter's jump (scale, not a cut).
- Lead's review (9 Dec), fixed: the counter sat on 2310 from 5 to 8 s (a disputed year held ~3 s; "ราว" at 5 s but not
  at 8 s): the Taksin beat now runs ราว 2304 → 2313, each year 0.64 s, "ราว" on the whole beat (approxBefore 1775); the
  payoff's years now pass at 0.87 s each; the beach umbrellas at หาดทรายแก้ว were as big as the statue (now people scale).
  Confirmed: 2349 at 12.5 s is the counter passing (0.73 s a year, no year ≥ 1 s from 2345 to 2352); 2459 at 18.5 s is
  passing (the oldtown beat runs 2448-2473, nothing dated 2459); 25 s and 28 s are one beat (gas, held 2524).
- [local]'s render (9 Dec): frames 688-698 (22.9-23.3 s) went black on the GPU as the west coast came into frame. Cause:
  an exactly collinear point at (-54, 16.9) in the sea polygon (the Bueng Kan lesson: a zero-length normal becomes NaN on
  the GPU; the cloud's software renderer did not show it). Fixed: that point and three near-collinear ones removed or
  nudged (sea, island, คลองคา); every corner now turns by more than ~1 degree.
- [local]'s second render: the light jumped 12.8 at 4.9 s. The ground's colour keys were out of order (1764 before the
  engine's GROUND keys from 400), so it snapped when the counter crossed 1764. Fixed: sky, ground and ambient keys are
  sorted and change only inside beats whose counter moves slowly (oldtown 1905-1930, grow 1997-2013); frames 146/147 now
  read 75.0/75.1.
- [local]'s third render: at 9.58 s the camp, the elephant and a tree clump vanished in one frame as the counter jumped
  2332 → 2337. Fixed: the camp fades on time after its beat (no year gate), and every clearing year (the old town, the
  poet's way, ปากน้ำ, มาบตาพุด) now sits at 1700, before the clip starts, so no tree is cut on a year the counter jumps over.
