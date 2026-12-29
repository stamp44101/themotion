# Samut Sakhon (สมุทรสาคร, มหาชัย เมืองนาเกลือ ปากแม่น้ำท่าจีน): brief

Research, map and build by cloud alone, 25 Dec 2569, in one session on branch `claude/samutsakhon`: `samutsakhon_research.md`
(sources and what is disputed) and `samutsakhon_onep/` (OSM pins and the map; README there). Free web search and the free
Overpass mirror only; no paid tools, no generated audio.

**The owner delegated every gate** (style frames, storyline, contact-sheet picks) through the lead session. Cloud took its
own recommendation at each one and records it here; nothing was asked of the owner.

## Cover: a giant salt raker and his mound of salt (cloud's pick, delegated)
A salt farmer at legend scale (×46: ~49 units tall with his wide straw hat, indigo shirt; v2) stands on the mudflat east of the
Tha Chin's mouth and rakes up a white mound of salt 38 units across (with him, about half the tile) with a long-poled salt rake; the mound grows a little with
every stroke (~1.4 a second). At 2.5–3.8 s both sink into the ground and the mound spreads flat into the pans as the camera
leaves for บ้านท่าจีน (sunk over 1.3 s, never cut).
- **Why salt.** The province's picture of itself is the salt pans along อ่าวมหาชัย and their windmills (นาเกลือ ต.นาโคก /
  ต.โคกขาม, families working them for over a century); a salt farmer raking a heap is the gesture everyone knows. BIG (a third
  of the tile), IDENTITY (the pans), MOVING (raking, the heap growing), SURPRISING (a giant with a rake). A symbol made by hand
  that changes shape (docs/experiments §19–20).
- **Rejected:** the royal barge's prow (it is the clip's big close event at 9–15 s instead; a breaking prow at frame 0 gives
  the legend away); a giant fish or a trawler (the fishing fleet is a beat of its own and has no hand in it).
- **Callback:** at the payoff (49.8 s) a raker at people scale rakes up a row of salt mounds on the pans by the mouth at dusk
  (callout "กองเกลือ") while the lit trawlers head out to sea past him; the pans turn pink-gold.

## Map in one paragraph
200 m/unit, origin the city pillar (ศาลหลักเมืองสมุทรสาคร, OSM node 13469348767, 13.54518 N 100.27420 E), tile x −46..58,
z −40..64 (20.8 km square), all at true scale and on its real bearings. Mahachai sits on the north-east bank of the Tha Chin's
last bend (OSM way 40194986, RDP 0.35), with ท่าฉลอม across it in the loop of the bend and the river's mouth into อ่าวมหาชัย
4 km south. คลองมหาชัย (way 199487497) runs east-north-east from the town, straight for 7 km (the cut), to the old winding
canal at โคกขาม (way 316667430, the barge's legend), and on east off the tile toward คลองด่าน. The Tha Chin line (way
472061647) comes in from the north-east, 0.8–1.8 units north of the canal, to its terminus at Mahachai station beside the
market and the ferry pier. ถนนพระรามที่ 2 (ทล.35) crosses the north of the tile and the Tha Chin north-west of the town (the
engine bridges it). The coast is one sea shape from the OSM coastline. The salt pans (east of the mouth toward โคกขาม and
west toward บางกระเจ้า) are **estimates** from the subdistricts the sources name; OSM maps only a few ponds. The shrine of
พันท้ายนรสิงห์ sits at the tile's east edge on its real bearing (not drawn). Widths drawn wider so the water reads: the
river 1.8 (~350 m, real), the canal 0.8 (~40 m, ×4), the old Khok Kham canal 0.75 (~25 m, ×6).

## Years for the screen
| fact | status | use |
|---|---|---|
| บ้านท่าจีน, the junk landing at the Tha Chin's mouth, made the town of **สาครบุรี** | **ราว 2091** (1548), the chronicle year (Thailex; en.wiki); no day | counter 2085 → 2095 (~0.6 s a year), **not held**, "ราว" |
| The legend of **พันท้ายนรสิงห์**: King Sua's barge strikes a bough on the winding canal at โคกขาม and its prow breaks | **ราว 2247** (จ.ศ. 1066, silpa-mag, matichon); historians (Khanchai, Sujit) treat the steersman as a political tale; the office พันท้าย was real | counter 2241 → 2247.3 (~0.95 s a year), **not held**, "ราว"; shown as the legend it is ("ตำนาน") |
| **คลองมหาชัย** dug to cut out the bends | begun **2248** by ~30,000 men (silpa-mag); unfinished when the king died (2251/2252); the name dates from 1704/05 in en sources | counter 2247.4 → 2255 (~0.8 s a year), **not held**, "ราว" |
| The salt pans and their windmills | a period (khaosod, TSRI: families for over a century; no founding year) | counter 2333 → 2423, no year named |
| **The Tha Chin railway** (คลองสาน–มหาชัย) | **29 Dec 2447** (en.wiki, Mahachai station) or **1905** (Kakizaki 2009): **disputed** | counter 2444 → 2451 (~0.7 s a year), **not held**, "ราว พ.ศ. 2447" |
| The motor fishing fleet and the fish landings | a period after the war | counter 2493 → 2511, no year named |
| **ถนนพระรามที่ 2** (ธนบุรี–ปากท่อ) opens | **1 เม.ย. 2516** (1 Apr 1973; built 1970–73; en.wiki, Bangkok Post) | **held 2516**, exact (no "ราว"), the day in the sub |
| The factory town along Rama II | a period | counter 2517 → 2555, no year named |
| Today | 2569 | exact (no "ราว") on the landing |

**One exact year is held: 2516.** Every other era moves (< 1 s a year) and the counter reads "ราว" (index.ts wraps
`story.yearAt` to remember the second and makes `approxBefore` a getter: −1e9 inside the road beat and on the landing, 1e9
everywhere else).

Approximate or disputed, for the owner: **ราว 2091** is one chronicle year; **ราว 2247** is a legend (the steersman may never
have lived); the **canal** was begun in 2248 and finished later (the caption says only that the dig began); the **railway**
is 2447 on one source and 1905 (2448) on another; the **salt pans** and the **fleet** are periods with no year; the rename
สาครบุรี → สมุทรสาคร under Rama IV has no year found (not used). Left out on purpose (the lead's instruction): the disease and
labour controversies of the 2010s–2020s. The slogan "เมืองประมง ดงโรงงาน ลานเกษตร เขตประวัติศาสตร์" (NSO document, naewna);
the end card uses its first three phrases.

## Storyline v1 (cloud's pick; the owner delegated it)
```
Hero (0-3 s): a giant salt raker rakes up a giant mound of salt by the Tha Chin's mouth   BIG IDENTITY MOVING SURPRISING
Hero sound: the rake's scrape on every stroke, the salt hissing down the heap, a low gong; it sinks away
Open loop: "why is a giant raking salt by the sea?" -> the payoff (49.8 s): a raker heaping salt at the mouth at dusk
First event (3-9 s, people): a junk sails up to บ้านท่าจีน and strikes its sail; porters carry its cargo to the godown
Spectacle (by 12 s): the royal barge on the winding canal at โคกขาม, oarsmen in red, the prow breaks on a bough (9.3 s)
Middle beats: build (the dig of คลองมหาชัย, water following the diggers west) / trade (the pans, windmills, rakers) /
  arrive (the track laid, the first train pulls in, the ferry to ท่าฉลอม) / trade (the trawlers come up to the landing) /
  arrive (2516: Rama II opens, the first cars over the Tha Chin)
Grow shot: 42.6-49.5 s, 2517-2555, wide 170 over the town and the factory belt along Rama II
Payoff (49.8-54.4 s): the mouth at dusk, the pans pink-gold, the raker and his mounds (callback), the lit fleet heading out
Landing (54.6-56.8 s): 2569; the end card over the lit landing, the fleet at its berths and old Mahachai lit behind
Tagline: "เมืองประมง ดงโรงงาน ลานเกษตร" (the provincial slogan's first three phrases)
Facts with nothing to show: the rename to สมุทรสาคร (no year); the province act of 9 May 2489 (paper)
```

| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | 2079–2081 | – | (title card) | the giant raker and his mound; both sink at 2.5–3.8 s |
| port | trade | 3.0–9.0 | 2085–2095 | – | บ้านท่าจีน ท่าเรือสำเภา / ราว พ.ศ. 2091 ยกขึ้นเป็นเมืองสาครบุรี | a junk sails up and strikes its sail; two moored; 9 porters with shoulder poles to the godown; then the town is raised: a stockade's posts go up in turn round the governor's hall and a second junk comes in (v2) |
| barge | procession | 9.3–15.3 | 2241–2247.3 | – | ตำนานพันท้ายนรสิงห์ / ราว พ.ศ. 2247 หัวเรือพระที่นั่งหักที่โคกขาม | the royal barge and escorts down the old loop; the prow strikes the bough and falls (~12.8 s); callout โคกขาม |
| canal | build | 15.6–21.4 | 2247.4–2255 | – | ขุดคลองมหาชัย / ราว พ.ศ. 2248 เกณฑ์คนสามหมื่น ขุดคลองลัดตรง | 16 diggers along the front, spoil banks, the water running in behind; the camera runs west with the front |
| salt | trade | 21.7–26.7 | 2333–2423 | – | นาเกลือริมทะเล / กังหันลมวิดน้ำทะเลเข้านา ตากแดดจนเป็นเกลือ | pans fill out from the mouth; windmills turn; 7 rakers; heaps grow; salt boats on the river |
| rail | arrive | 27.0–32.0 | 2444–2451 | – | รถไฟสายท่าจีนถึงมหาชัย / ราว พ.ศ. 2447 ต่อเรือข้ามฟากไปท่าฉลอม | the track laid to the station; the first train pulls in and parks; passengers to the pier; the ferry crosses |
| fleet | trade | 32.3–37.3 | 2493–2511 | – | เรือประมงมหาชัย / เรือลากอวนขนปลาขึ้นแพปลาริมท่าจีน | five trawlers come up to their berths; porters carry fish to the landing sheds |
| road | arrive | 37.6–42.4 | 2516 | **2516** | ถนนพระรามที่ 2 เปิดใช้ / 1 เม.ย. 2516 ถนนสายใต้ข้ามแม่น้ำท่าจีน | the road and its bridge appear; the first cars and a bus cross; callout แม่น้ำท่าจีน |
| grow | grow | 42.6–49.5 | 2517–2555 | – | เมืองมหาชัยขยายตัว / โรงงานอาหารทะเล บ้านเรือนตามถนนพระราม 2 | wide from the north: the town and the factory belt fill the north of the tile |
| dusk | celebrate | 49.8–54.4 | 2556–2568.5 | – | ปากอ่าวมหาชัยยามเย็น / เรือประมงจุดไฟ กองเกลือเรียงริมนา | the pans pink-gold, the raker heaping salt (callback), four lit trawlers heading out; callout กองเกลือ |
| today | today | 54.6–56.8 | 2568.6–2569 | – | (end card) เมืองประมง ดงโรงงาน ลานเกษตร | (v2) close and low over the pans east of the mouth, looking west: the pans glowing pink-gold, the salt heaps and the raker in the lower half, the lit fleet strung out down the river to the sea |

## v1 build notes
- Code: `src/cities/samutsakhon/` (places, timeline, actors, models, Landmarks, index, geo), `scripts/soundtrack_samutsakhon.py`
  (-16.0 LUFS, score +2.5 LU over the effects, ambience 11.0 LU under).
- Rivers: the Tha Chin, the canal east of the cut and the old Khok Kham loop are engine rivers; **the cut** is drawn by
  Landmarks as it is dug (it did not exist before 2248), with trees cleared along it as the front passes and open farmland
  either side from before the clip.
- The Tha Chin line runs on a diagonal, which the engine's axis rail cannot draw: `rail: undefined`, and Landmarks draws the
  track (laid from the north-east to the station through 2444–2447.6), the station beside it and the train (an actor). It
  crosses Rama II on the level north of โคกขาม (as the real line does); the track's sites stop short of the road there.
- The engine finale is off (`finale: 'none'`, cast): the payoff is the lit fleet and the pans; lanterns or fireworks would
  fill the close end shot.
- Gilt (the barge) at roughness 0.6, the water (sea, canal) at 0.62 (the lead's ≥ 0.5 rule).
- Samut Sakhon is delta orchards, coconut, shrimp ponds and salt, not paddy squares: `paddies: [2100, 2101]`. No 4×4 field
  cell touches the sea. The salt pans are `openGround` (sprawl never builds on them) and every pan has a site.
- Figures at people scale (0.28; the rakers 0.34); boats keep to the river, the canals and the sea; the cover's mound stays
  off the river and the sea.
- Light, measured from consecutive stills (mean luma, full range): the cover sink (frames 72–118, every frame) max step
  **1.9** a frame; the dusk payoff and the landing (frames 1490–1740 every third frame, then 1658–1670 every frame round the
  largest) max step **3.8** a frame, at ~55.5 s as night comes in; the darkest frame before the finale stays above 35. Limit 8.
- The canal shot looks down at 54–56° so the trees beside the cut do not hide the diggers; the land along the cut's route is
  open farmland from before the clip.
- Contact sheets: `samutsakhon_v1_contact.jpg`, and v2 `samutsakhon_v2_contact.jpg` (frames 0, 150, 250, 390, 560, 720, 915, 1050, 1200, 1380, 1560, 1700).

## v2 (the lead's review of v1, PR #135)
1. **Ending:** the clip now ends at dusk on the river mouth, not on the dark landing. The camera comes down and in over the
   pans east of the mouth (dist 19 → 12, el 26 → 16) looking west: the pans glow pink-gold (self-lit, a warm emissive that
   grows as the engine's finale darkens the scene), the conical heaps and the raker (scale 0.42) heap salt in the lower half,
   and the four lit trawlers run strung out down the river to the mouth, moving to the last frame. The end card reads over
   the dark trees beyond the river.
2. **Cover:** the giant is ×46 (~49 tall) and his mound 38 × 24 across, about half the tile together, kept off the river,
   the canal and the sea; he stands south-east of the mound so his hat stays below the subtitle; both sink over 1.3 s.
3. **Port:** the second half of the beat has its own verb, the town raised as สาครบุรี: a timber stockade's 24 posts go up
   in turn round the governor's hall (2089.4–2092), the hall is roofed, a second junk comes in and strikes its sail; the
   camera moves north from the landing to the stockade. The stockade is gone by the salt era (faded 2333–2353, off camera).
4. **Dusk light:** the sky, the ground and the fill light warm and dim across the dusk beat's first two seconds
   (2556 → 2561): sky bottom #ffb27a, top #6a6aa8, ground #b08a6a, fill −0.3; the engine's own dusk peaks at ~52 s.
- Sound: post knocks for the stockade, a gong for the new town, the second junk's halyards; the dusk rake strokes and the
  fleet's engines run to the end. -16.0 LUFS, score +1.8 LU over the effects, ambience 10.8 LU under.
- Light, v2, measured from consecutive stills: the cover sink (frames 70–120, every frame) max **1.9** a frame; the dusk move
  and the finale (1488–1797 every third frame, then 1660–1670 every frame) max **1.9** a frame; darkest finale frame 89.7.

## v3 ([local]'s pre-render note on PR #135)
- **Khok Kham canal (2245):** the old canal's OSM line zig-zags every ~0.5 units, so with a 0.75-wide canal and 0.35 banks the
  engine's bank pieces overlapped on the tight bends, covered the water and lay across the boats. `KHOKKHAM_OLD` is now its
  course smoothed (Gaussian, max 0.9 off the OSM line) with gentle meanders, every bend radius ≥ 1.08 (the bank needs ≥ 0.73),
  no near-collinear points. The trees stand back 1.5 from its banks (orchards, not forest), and the barge camera is re-aimed
  at the barge on the new line and raised to 50° so the trees south-east of the canal stay below it.
- Stills: `samutsakhon_v3_khokkham.jpg` (frames 340, 375, 400, 445).
- **v3b (the lead):** the barge was wider than the water that shows between the banks (the engine draws 0.35 banks over the
  water's edges, and the long hull cuts across a bend), so it lay across the bank strip. The old canal is now 1.15 wide (~9×),
  the barge drawn at 0.52 and the escorts at 0.45 (closer behind it); the bough moved out to the wider outer bank. The โคกขาม
  callout is anchored on the bend where the prow breaks (42.75, −10.0). The still was replaced with the new frames.

## v4 (owner via the lead, [local] comment 8146754363: "the middle is too empty")
- **Canal (16–21 s):** one dig front raced the whole 7.7 km cut in 5.5 s, so the camera trailed it and no digger read. The
  levy now digs in **7 gangs, every stretch at once** (each face runs west across its own 1.1 km, 15.7 → 20.3 s, and the
  stretches join into one canal). Per gang: 3 hoeing in the trench at the face, 8 on the banks (diggers on the lip, carriers
  with two baskets of earth on a shoulder pole walking to the spoil bank and back), and an earth boat poled in the seep water
  behind the face; spoil banks heap on both sides. 77 figures, drawn at 0.3. The camera stays 12–13.5 out on the first gang's
  face (dug west from the old canal at โคกขาม), face centred, with the next gangs strung out up the cut, then turns south to
  the pans (lift 1.1 so the trees stay small).
- **Salt (from 21.7 s):** the 30-odd pans within 7.5 of the salt camera, their windmills and the rakers (now 12) are made on
  time at 20.9–21.4 s while the camera is still on the canal (not on the year the counter jumps over; their clearings sit
  inside the canal beat's years), so the beat opens on worked pans. The salt camera arrives by 22.2 s, 17 out (was 25 at 23 s).
- The wood south of the first stretch (x 26–36, z −10…−2) is cleared mid-dig (18.5 s, ~33° off the frame then; frame diffs
  show no pop): as the drone turned south it filled the lens and stepped the light 11–12 a frame. The barge shot is unchanged
  (frame 300 identical to v3b).
- Light, v4, frames 444–720 every third frame and 622–668 every frame: max **3.4** a frame (636), darkest 91.9.
- Not changed: the cover, story, captions, years, beat times, soundtrack and finale.
- Stills: `samutsakhon_v4_mid_strip.jpg` (one a second, 15–23 s).
- **v4b (the lead's review of v4):** at 16 s the frame was mostly bare grass with the first gang small at the right. The dig
  now starts at 15.0 s (as the barge beat closes; its shot looks east of โคกขาม, away from the cut), the bank rows close up
  while a stretch is short so the whole gang works from the first second, and each gang has a camp beside its stretch (two
  thatched shelters, a cooking fire, three men; reserved in the occupancy map). The camera is 12.5 out on the face by 15.9 s,
  aimed ~1.2 behind it so the face sits mid-frame with the camp beyond. The salt heaps were flat white discs while small (the
  cone sat under the pan's surface and only its flat base showed): they are now steep cones on the pan floor that grow whole,
  cast shadows and are gated at k > 0.05. Light over 440–520 every second frame: max **2.3** a frame. Stills:
  `samutsakhon_v4b_strip.jpg` (15–17 s at 2 a second, and 23 s).
- **v4c ([local]'s PR #135 comment 8148507199, via the lead):** the caption says thirty thousand, so the canal needed a mass.
  Each gang is now 36 (10 hoeing in two ranks across the face, 14 on the banks, and a basket line of 6 a side passing earth
  back to the spoil): 252 on the cut, every gang at its own face up the line, all at work from the beat's first frame (the
  rows close up while a stretch is short). Figures are drawn at 0.36 and the camera comes to 10.5–11 out, so a near figure is
  ≥ 80 px. The spoil is one low rounded ridge along each side (the octagon heaps read as boulders). The banks get nipa palms
  and mangrove scrub (on land, 1.8–3 off the cut, clear of the camps; they come in while the camera is on the barge and go
  while it is on the pans, so they never meet later houses); each camp has cooking smoke and two guards with red flags
  (Ayutthaya's plain red ensign); the last gang's camp is on the far bank (Rama II runs on the near one). The engine's glossy
  water flared white at the old canal's mouth in the low sun: through the canal beat a matte skin is laid over the old canals
  within 6.5 of the junction (fading in and out over 0.5 s), and the cut's own water is matte.
  Light over 440–700 (every third frame, every frame over 626–646): max **2.6** a frame. Stills: `samutsakhon_v4c_strip.jpg`
  (15–23 s a second, plus 15.5 and 16.5).
- **v5 ([local]'s render review, PR #135 comment 8151322667, via the lead; 15–20.5 s and 22–26 s locked):**
  - 4–8 s: บ้านท่าจีน is a riverside village. There are 20 stilt houses along both banks facing the water: 10 stood before
    the clip and 10 go up through the port beat. There are 4 stalls with goods at the jetty's foot, 14 porters walking from
    the jetty's deck where the junk lies alongside, and coconut palms and nipa behind. All of it is on land and clear of
    the cut, the line, the station, the market, the fort, the shophouse row and the fish sheds. The houses stay as the old
    riverside community.
  - The moves at 9, 21 and 27 s: hamlets of stilt houses (185) with palms (286), footpaths and people on the land the drone
    crosses. They were picked offline with `projectAt` over the clip's keys: each one is in frame during a move and in no
    frame of 14.95–20.55 s or 21.95–26.05 s. Stills at 15, 16.5, 18, 20, 20.5, 22, 23, 26 s are pixel-identical to 6aab0be
    (max channel difference 3). The ground the turn crosses at 21.5 s is the top of every salt shot, so nothing can stand
    there; egrets rise off it instead and fly off west, out of frame before 22 s.
  - 27.5–29.5 s: the line is laid on the clock from 25.9 s. It reaches the terminus at 27.6 s, as the camera arrives. The
    station goes up 27.0–27.7 s, passengers wait on its platform from 27.3 s, and the shophouses go up 27.4–29.3 s. The
    line crosses no water: it runs 0.5+ clear of the canal into the terminus.
  - ~32–33 s: a matte skin over the Tha Chin through the town from 30.6 s to 43.8 s (fading over 0.8 s), as at the canal
    mouth.
  - The 7.8 light step at 32.16 s came from the old east-bank road: its year was 1930, which the counter jumps over between
    the rail and fleet beats, so the road and its tree clearing popped in. It is now laid at 26.3 s, while the camera is out
    on the pans; frame by frame, the step at 32.1–32.2 s is 0.5.
  - Strip `samutsakhon_v5_strip.jpg`: 4–9.5, 20.5–22, 26.5–30 and 31.5–34 s, two stills a second, all from d8f8935. Light
    over 100–1030, every third frame: max 4.3 a frame at 27.5 s. Frame by frame over 26.6–27.6 s it is 4.7 at 27.47 s: the
    drone leaving the bright pans for the hamlets, a camera move. Frame by frame at every counter jump: 2.5 (9.3 s), 2.5
    (15.6 s), 1.8 (21.5 s), 0.5 (32.2 s).
- **v5b ([local], PR #135 comment 8153879562): the coconut palms read as green letter Ts.** Each frond had its turn round the
  trunk and its droop as two rotations on one mesh. three.js applies the tilt after the turn, so every frond tilted the same
  way and the crown read as a single bar. Each palm now has 7 fronds, each in its own group: turned evenly round the top,
  rising out of the crown in an inner half and drooping outward in an outer half. A cluster of 3 coconuts hangs under the
  crown. Height (0.72–1.04), lean and turn vary per tree. The canal and salt stills (18 s, 24 s) are pixel-identical to
  816cc3c. Light at 27.2–27.6 s frame by frame: max 4.9 a frame (4.7 before; the camera move off the pans). Full-size
  stills: `samutsakhon_v5b_f225.jpg` (7.5 s), `_f825.jpg` (27.5 s), `_f990.jpg` (33.0 s).
- **v5c ([local], PR #135 comment 8173956484): at ~41.5 s a generic boat passed through the Rama II deck.** The engine's boats
  loop the whole first river (the Tha Chin), so they crossed the bridge's line. Engine boats are off (`boats: [1e9, 1e9]`) and
  Landmarks draws the same six boats (the engine's seeds, speeds, lanes, size and fade-in) on the Tha Chin below the bridge
  only: from 1.6 past the deck's crossing (51.1 along the river, the one place RD35 crosses it) to 2 short of the mouth.
  They turn back at each end instead of wrapping (a boat box is the same either way round). Stills at 18 s and 24 s are
  pixel-identical to dbccd32. Light over 1200–1290, every frame: max 1.8 a frame. Strip `samutsakhon_v5c_bridge.jpg`
  (40.5–42.5 s, from 51169b4).
