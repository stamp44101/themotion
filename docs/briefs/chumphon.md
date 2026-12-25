# Chumphon (ชุมพร, ประตูสู่ภาคใต้): brief

Research and map by cloud alone (free web search and fetch, OSM through Overpass; no paid tool, no [gemini] / [local]
pass), 24 Dec 2569. **The owner delegated every gate in this round** (style frames, storyline, contact-sheet picks): cloud
took its own pick at each and records it here. Lead: the parent session (three cities in parallel: นนทบุรี, มหาสารคาม,
ชุมพร).

## Cover: the giant ร.ล.ชุมพร (cloud's pick, delegated)
Two candidates from the lead's hooks:
- **A, the ship (the pick).** ร.ล.ชุมพร, the Trad-class torpedo boat that stands on the beach at หาดทรายรี, at legend scale
  (~2.6 km long) steaming north up the gulf in front of the coast, bow wave, funnel smoke and the ensign flying. BIG (it
  spans most of the tile's width), IDENTITY (the ship and ศาลเสด็จเตี่ย are the province's best-known sight, and
  "เสด็จเตี่ย", father of the Thai navy, is in the slogan), MOVING (it sails ≥ 30 px a second from frame 0), SURPRISING (a
  warship the size of the town). It comes back in the payoff, on the sand beside the shrine (the open loop: why a warship?).
  Its low silhouette stays well below the subtitle's last line.
- **B, Prince Chumphon at legend scale looking out to sea.** Rejected: a giant figure of a royal person in a toy diorama is
  a risk of seeming disrespectful (and a figure made of primitives reads poorly at that size); a statue standing still
  is not MOVING either.

The ship sinks into a haze and fades over 2.6–3.8 s while the camera is still wide (luma step), before the first close shot.

## Map in one paragraph
Chumphon town lies on the แม่น้ำท่าตะเภา, about 8 km inland. The river meanders south-east past the town to the gulf at
ปากน้ำชุมพร, where two breakwaters and a sand spit close a lagoon. The Southern Line runs NE–SW through the town, with the
station 1.1 km N of the city pillar. Highway 4001 goes from the town east past the ยุวชนทหาร monument (สะพานท่านางสังข์ over a
khlong, 3.5 km ESE) to ปากน้ำ, and the coast road runs on south to แหลมเทียน and หาดทรายรี (15 km SE), where the shrine and the
ship stand on the beach. Islands: เกาะมัตโพน off the mouth, เกาะเสม็ด, เกาะมะพร้าว off หาดทรายรี. เกาะเต่า (Surat Thani) is off the
tile (only a ferry heading out east toward it). **Tile:** origin the city pillar (OSM node 10934090706, 10.49343,
99.17972), 100 m/unit, +x east, +z south, x -30..84, z -42..76. True scale within 3.4 km of the pillar (the town, the
station, the bridge); beyond that the map is drawn closer radially (r' = 34 + 0.45 (r − 34)), so every place keeps its real
bearing: ปากน้ำ 9.4 km → 6.1 km drawn, หาดทรายรี 15.2 km → 8.7 km drawn at the SE of the tile. Coast, river, khlong, rail and
roads are OSM run through that transform (`src/cities/chumphon/places.ts`). The sea is one flat shape cut at the tile edges,
islands as holes; the breakwaters and khlong-mouth wiggles were removed by hand (no collinear or repeated points).

## Years for the screen
| fact | status | source | use |
|---|---|---|---|
| Name from "ชุมนุมพล" (a mustering point of armies going south) vs the มะเดื่อชุมพร tree | **disputed**, both in th.wiki | th.wikipedia จังหวัดชุมพร | caption with "เชื่อกันว่า"; counter moving with ราว, no year named |
| "ปรากฏตั้งแต่ พ.ศ. 1098" | unreliable | th.wiki | not used |
| Burmese take Chumphon chasing Tavoy's ruler, beaten by Phraya Tak's men | ≈ 2307 | th.wiki | not shown |
| **Nine Armies' War: the Burmese sack Chumphon and Chaiya; the Wang Na's army comes by sea, stops at Chumphon** | **2328** (1785–86) sourced; "burnt" not sourced | en.wiki Burmese–Siamese War (1785–1786) | **held 2328**; armies meet, no fire |
| Old town rebuilt at ท่ายาง; the move to the Tha Taphao | no year (blog-level) | — | not shown; houses go up during the counter's run |
| มณฑลชุมพร founded, seat at Chumphon | 2439 | en.wiki Monthon Surat (Royal Gazette) | not shown (fact with nothing to show) |
| **The Southern Line joined at Chumphon** | **17 ก.ย. 2459** (en.wiki); th.wiki says the station opened 1 ม.ค. 2459 | en.wiki / th.wiki สถานีรถไฟชุมพร | **held 2459**, no day in the caption |
| **Krom Luang Chumphon dies at หาดทรายรี** | **19 พ.ค. 2466** | silpa-mag ?p=295, thaipbs | **held 2466**, day in the sub |
| **Japanese landing (บ้านคอสน, บ้านแหลมดิน); ยุวชนทหาร (หน่วยฝึกที่ 52) and police hold สะพานท่านางสังข์ under ร.อ.ถวิล นิยมเสน until the ceasefire** | **8 ธ.ค. 2484** | th.wiki ยุวชนทหาร, naewna 577154 | **held 2484**; landing craft, a column on the road, the cadets in a line at the bridge, a white flag. No gunfire, no fallen (§3.6a) |
| ร.ล.ชุมพร: built at Monfalcone, launched 18 ม.ค. 2480 (modern count) | sourced | en.wiki Trad-class torpedo boat | not shown with a year |
| The ship given to หาดทรายรี as a memorial | ≈ 2522 (tourism sites) | snippets | payoff, no year |
| ศาลเสด็จเตี่ย built | unknown | — | payoff, no year |
| Typhoon Gay, 4 พ.ย. 2532 (ท่าแซะ–ปะทิว) | sourced | silpa-mag ?p=3913, th.wiki | **left out**: within living memory with hundreds dead (storyline §3.6a overrides the lead's "sub line" hook) |
| แก้มลิงหนองใหญ่ after the 2540 flood | 2540–2542 | khaosod | not shown (flood within living memory) |
| Slogan | "ประตูสู่ภาคใต้ ไหว้เสด็จในกรม ชมไร่กาแฟ แลหาดทรายรี ดีกล้วยเล็บมือ ขึ้นชื่อรังนก" | th.wiki | finale kicker and sub |

**Approximate or disputed, for the owner:** the name's origin (ชุมนุมพล or the fig tree); every year before 2328 (shown
with ราว, never held); the move of the town to its present site (no year); whether the town was burnt in 2328 (not shown);
the railway's day (1 Jan or 17 Sep 2459: the year is the same); the ship's arrival on the beach (≈ 2522, not named); the
shrine's year (not named). Every year that is not held reads ราว on the counter (index.ts wraps `yearAt`; `approxBefore` is
−1e9 during the four holds and the landing, 1e9 elsewhere).

## Storyline (v2 spine, cloud's pick)
```
Hero (0-3 s): ร.ล.ชุมพร at legend scale steaming up the gulf off the coast  BIG IDENTITY MOVING SURPRISING
Hero sound: the ship's horn and engine thrum, the bow wave
Open loop: "why a warship?" -> the prince at หาดทรายรี (21.7 s) and the ship on the sand by his shrine (46.8 s)
First event (3-9 s, people): troops and elephants muster on the Tha Taphao (ชุมนุมพล)
Spectacle (by 12 s): 2328, the Burmese come down from the west, the Wang Na's boats come up the river; the armies meet
Middle: rail (build) / the prince at หาดทรายรี (arrive) / 8 ธ.ค. 2484 at the bridge (fight)
Grow shot: 33.9-41.4 s, ราว 2485 -> 2555, the town spreading along the river, the rail and the roads (wide, dist ~190)
Trade: ปากน้ำ, the fishing fleet comes in, a ferry leaves for เกาะเต่า
Payoff (46.8-54 s): ศาลเสด็จเตี่ย, the crowd, firecrackers, the ship on the sand (callback)
Tagline: ไหว้เสด็จในกรม ชมไร่กาแฟ แลหาดทรายรี (kicker ประตูสู่ภาคใต้)
Facts with nothing to show (sub lines only): the name's origin, the monthon (2439), the ship's origin
```
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | (under the title) | – | ชุมพร / "ประตูสู่ภาคใต้ เมืองเสด็จเตี่ย" | the giant ship (4.4 km, legend scale) across the bay, steaming north-west; fades 2.6–3.8 s |
| muster | procession | 3.0–8.8 | ราว 2300 → 2320 | – | "ชุมนุมพลริมน้ำท่าตะเภา" / "เชื่อกันว่าเป็นที่มาของชื่อ ชุมพร" | columns from the north and east and three elephants walk into a riverside camp; tents, banners |
| war | fight | 9.0–14.4 | 2328 | **2328** | "ศึกพม่าถึงชุมพร" / "สงครามเก้าทัพ ทัพวังหน้ามาทางเรือ ขับพม่าถอยไป" | the Wang Na's boats come up the river and their men form a line; a Burmese column with elephants comes in from the west and turns back |
| town | build | 14.6–19.6 | ราว 2343 → 2455 | – | "เมืองใหม่ริมน้ำท่าตะเภา" / "ต่อมาเป็นที่ว่าการมณฑลชุมพร" | settlers and ox carts come down the road; the houses and the seat go up |
| rail | build | 19.8–25.0 | 2459 | **2459** | "รถไฟสายใต้บรรจบกัน" / "รางจากเหนือและใต้มาต่อกันที่ชุมพร" | track laid from both frame edges toward the station; the station rises; the first train rolls in |
| prince | arrive | 25.2–30.4 | 2466 | **2466** | "เสด็จเตี่ยที่หาดทรายรี" / "สิ้นพระชนม์ที่นี่ 19 พ.ค. 2466" | a navy launch comes in to the beach; the party walks up to the wooden house; the flag lowers to half-mast |
| landing | fight | 30.6–36.0 | 2484 | **2484** | "ยุวชนทหารรักษาสะพาน" / "8 ธ.ค. 2484 ญี่ปุ่นขึ้นบก สู้กันที่สะพานท่านางสังข์" | a Japanese column on the road from the south; the cadets in a line at the bridge; a white flag (no gunfire, no fallen) |
| grow | grow | 36.2–43.4 | ราว 2485 → 2555 | – | "เมืองโต ประตูสู่ภาคใต้" / "ถนนและรางรถไฟลงใต้ทุกสายผ่านชุมพร" | wide: the town spreads along the river, the railway and the roads |
| trade | trade | 43.6–47.8 | ราว 2556 → 2562 | – | "ปากน้ำชุมพร ท่าเรือประมง" / "เรือข้ามฟากออกไปเกาะเต่าทุกวัน" | three trawlers come in to the piers; the ferry heads out east (Ko Tao is off the tile, on its bearing) |
| payoff | celebrate | 48.0–54.0 | ราว 2563 → 2568 | – | "ศาลเสด็จเตี่ย หาดทรายรี" / "ร.ล.ชุมพร ขึ้นฝั่งเป็นอนุสรณ์" | the ship on its cradle on the sand (callback, callout), the crowd at the shrine, firecrackers |
| today | today | 54.2–56.4 | 2569 | (today) | – | the shrine and the ship at dusk, squid boats' lights on the gulf, close |
Verbs: legend, procession, fight, build, build, arrive, fight, grow, trade, celebrate, today (the town beat was added so the houses
do not pop on a year the counter jumps over; its `build` is settlers arriving, the rail's is track being laid).
Far places: ปากน้ำ and หาดทรายรี (two). Wide shots of the town: the cover, the rail beat's opening, the grow shot. The ending
is close on the lit shrine and ship (the lead's checklist: the clip ends close on something big and lit).

## Decisions log
- 24 Dec: cover A (ship), storyline above, tile and warp above. Typhoon Gay left out (§3.6a).
- The engine finale is `lanterns` (lanterns rise over the shore at night; the firecrackers in the payoff are Landmarks).
- 24 Dec (build): four caption titles shortened to fit 820 px (war, rail, prince, landing; table above). The exact years held
  are 2328, 2459, 2466, 2484 and today; every other era reads "ราว พ.ศ." and keeps moving: index.ts wraps `story.yearAt`
  to remember the frame's time and `approxBefore` is a getter that returns -1e9 inside an exact hold and 1e9 elsewhere.
- The memorial ship at people scale (SHIP_L 4.2, on a cradle on the sand beside the shrine); the cover ship at legend
  scale (HERO_L 50) in the bay, faded before the camera closes in.
- The Tha Taphao is OSM's centreline with two rounds of corner cutting (Chaikin), so it curves; the khlong under
  สะพานท่านางสังข์ follows OSM to 600 m past the bridge, then runs straight to the river west of ทล.4001 (OSM's khlong winds
  back and forth across the road). The rail bridge point is computed from the drawn river.
- MONUMENT drawn 50 m south-west of its OSM pin so the road does not run through it; the beach road stops short of the
  shrine's grounds.
- urbanBox widened to (-22..60, -30..52) at rate 0.18: the city covers > 20% of the tile at the end (grandeur check).
- Soundtrack: a southern palette (pi, klong thap, ching, mong) over code effects; score +1.4 LU over effects, ambience
  -9.9 LU under the score, master -16.0 LUFS / -1.9 dBTP.
- Contact sheet v1: docs/briefs/chumphon_v1_contact.jpg (12 stills). `npm run check` 0 errors.
- 25 Dec, v2 (lead review of v1):
  - Cover: HERO_L 60 at (68.2, 13), lying across the bay (about two thirds of the tile), still under the subtitle; fades over 1.2 s.
  - 2328: two strung-out Burmese columns of 14 with four elephants come in by land from the west (the Kra side); six Wang Na
    war boats come up the river from the gulf and land 20 men in two ranks. Burmese "by sea" at Chumphon is not sourced
    (their navy struck Thalang on the Andaman side), so the sea arrival here is the Wang Na's.
  - 2404: five houses raised in turn with two men at each, a plank landing on the east bank, three boats come in and tie
    up along it; the town camera framed to include the landing.
  - 49.4-60 s: one eased swing (glide, 12 keys) from the sea side (az 104) round by the south to the land side (az -79),
    down to 16 units at 16 degrees over a cleared lawn west of the shrine; the shrine and the beached ship fill the lower half.
  - Ending lights (gated on night): warm uplight on the shrine and its flags, flagpole lamps, the ship's rail lamps and a
    dressing line over her mast, a candle in each worshipper's hands, 13 squid boats strung along the horizon.
    Luma per frame across the dusk ramp, from consecutive stills: max 2.2 (frames 1662-1663).
  - Sound: hull knocks and ropes at the landing, hammers at the houses. Still -16.0 LUFS; `npm run check` 0 errors.
  - Contact sheet v2: docs/briefs/chumphon_v2_contact.jpg.
