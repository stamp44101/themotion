# Bangkok (กรุงเทพมหานคร, กรุงรัตนโกสินทร์): brief

This is the last city of the 77-province series. Cloud did the research and the map alone (no [gemini] or [local] pass) on 25 Dec 2569,
using only the free web search and fetch. The map pull is in `bangkok_onep/`: OSM Overpass JSON for the river, the canals, the
roads and the landmark points, with a README. There is no ONEP layer yet, so [local] should trace the BMA footprint.

**The lead delegated every gate of this city to cloud** (the owner's standing delegation). Cloud made the cover pick, storyline
v1 and the v1 stills pass below on its own, without stopping for approval.

## Cover: the Suphannahong at legend scale (cloud's pick)
- **A. เรือพระที่นั่งสุพรรณหงส์ (picked).**
  - **What is drawn:** a giant golden swan barge (24 units = 2.4 km long, prow ~7 high) rows up the straight N–S reach of the
    Chao Phraya off the palace. Its oars sweep and its raised prow and stern overhang both banks in the air.
  - **Why it wins:** it moves, it is the most recognisable gilt silhouette Bangkok owns, and it is a surprise at 1 s.
  - **Camera and exit:** side-on from the west at ~300. The barge shrinks and sinks into the river over 2.5–3.6 s, before
    the first close shot.
  - **Callback:** it returns in the payoff at the head of the royal barge procession, past the lit palace and Wat Arun.
  - **Liberty:** the present barge was launched on 13 Nov 2454 (44.9 m), after the founding. The cover is legend, not a dated
    event, and the counter reads ราว.
- **B. A legend-scale city pillar.** Rejected: it stands still, and a post reads as a post at 1 s. The pillar keeps its own
  beat (the founding, held).

## Map in one paragraph
- **Origin and scale:** the city pillar, at 100 m/unit, with x east and z south.
- **The river:** the Chao Phraya is a 28-point centreline from OSM, 300 m wide. It runs N–S past Rattanakosin island, bends east
  below Memorial Bridge, and carries on to the south edge.
- **The canals:**
  - คลองคูเมืองเดิม (the old Thonburi-era moat) and คลองรอบกรุง (Rama I's moat, drawn by Landmarks so it can be dug on its
    own years) close the island to the east.
  - คลองบางกอกน้อย and คลองบางกอกใหญ่ cut into the Thonburi bank.
- **On the island:** the walls, Phra Sumen fort (north), Mahakan fort and the Golden Mount (east), the palace with Wat Phra
  Kaew, Wat Pho, Sanam Luang, and the Democracy Monument on Ratchadamnoen Klang.
- **Wat Arun** is on the Thonburi bank opposite Wat Pho.
- **East of the island:** Yaowarat/Sampheng on the bank, Hua Lamphong and the line north, Ratchadamnoen Nok to the Royal
  Plaza and Ananta Samakhom, Siam, Silom/Sathorn and Lumphini.
- **The tile** is 9.2 × 7.6 km.
- **One far place:** สุวรรณภูมิ is really 28 km ESE (bearing 105.6°). It is drawn at the tile's east edge on bearing 106.1°,
  with open ground between it and the city. Its runways and terminal come in 2545–2549 and it is lit at night.

Drawing liberties (all are commented in `places.ts` and `geo.ts`):
- Wat Arun is drawn 220 m west of its OSM pin (10° off bearing), so that its 2.5-unit prang base sits on land, clear of the
  river.
- The Memorial Bridge is drawn as a straight two-pier deck where the real bridge is. Its middle bascule span lifts for boats.
- Rattanakosin's wall follows the inner bank of the moat and the river. It has gaps where the roads cross: the old gates are
  not modelled one by one.
- Fourteen forts are drawn as Phra Sumen, Mahakan and seven small ones. The small ones go with most of the wall (ราว
  2440s–2450s, under Rama V). The reaches by the two surviving forts stand to today.

## Years for the screen
| fact | status | use |
|---|---|---|
| Rama I crosses from Thonburi and raises the city pillar | **ยืนยัน 21 เม.ย. 2325, ฤกษ์ 06.54 น.** (BMA; Silpa-mag: the minute is debated against sunrise, the date is not) | **held 2325 ≥ 1 s** |
| Palace work begins; coronation | 6 พ.ค. 2325; 13 มิ.ย. 2325 | inside the hold and the build run, not named |
| Wat Phra Kaew | **ราว 2325–2328** (completion years differ by source) | build run 2325→2333, not named |
| คลองรอบกรุง dug | **ราว 2326** (one English source says 2328) | build run, not named |
| ป้อมพระสุเมรุ, ป้อมมหากาฬ | **ราว 2326** | build run; the callout names Mahakan only |
| Chinese junk trade at Sampheng (after the Chinese moved from the palace site) | span 2330s–2360s | trade run 2333→2363 |
| Wat Arun's great prang | begun under Rama II; **foundation 2 ก.ย. 2385**; done **ราว 2394**; 82 m (sources give 2385/2390 starts and 79–82 m) | arun run 2363→2409, no year named |
| Golden Mount (ภูเขาทอง) | ราว 2400s (Rama III began it, Rama IV/V finished it) | rises in the arun run |
| เจริญกรุง, the first paved road | 2404–2407 | appears in the arun run |
| **The first state railway, กรุงเทพ–อยุธยา** | **ยืนยัน 26 มี.ค. 2439** (SRT; the private Paknam line ran from 2436) | **held 2439 ≥ 1 s** |
| ถนนราชดำเนิน | 2442–2446 | rama5 run 2440→2460 |
| พระที่นั่งอนันตสมาคม | 2451–2458 | rises in the rama5 run |
| Hua Lamphong's hall | 2459 (opened 25 มิ.ย. 2459) | rises late in the rama5 run |
| **สะพานพระพุทธยอดฟ้า (Memorial Bridge) opened** | **ยืนยัน 6 เม.ย. 2475**, Rattanakosin's 150th year | **held 2475 ≥ 1 s** |
| อนุสาวรีย์ประชาธิปไตย | 24 มิ.ย. 2482 | stands from 2481–2482 inside the grow run. **Neutral, date only:** no caption, no politics on screen |
| Sukhumvit, Phetchaburi, Pinklao bridge (2516), Taksin bridge (2525) | spans | grow run 2476→2541 |
| Baiyoke II, State Tower, MahaNakhon, Iconsiam | 2540, 2544, 2559, 2561 | grow on their years, each declares `tall` |
| **BTS opened, Sukhumvit and Silom lines** | **ยืนยัน 5 ธ.ค. 2542** | **held 2542 ≥ 1 s** |
| สุวรรณภูมิ | opened 28 ก.ย. 2549 | built in the payoff run, named on the today shot |
| today | 2569 | the landing reads exact |

**The ราว rule.** The counter reads exact years only during the four sourced holds (2325, 2439, 2475, 2542) and on the 2569
landing. Every other moment reads "ราว พ.ศ." and keeps moving. `index.ts` remembers the last year asked and makes
`approxBefore` a getter.

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | ราว 2323 | – | title กรุงเทพมหานคร / "กรุงรัตนโกสินทร์ริมแม่น้ำเจ้าพระยา" | the giant swan barge rows up the river, then sinks |
| found | procession | 3.0–8.0 | **2325** | **≥ 1 s** | "ข้ามฟากมาตั้งกรุงใหม่" / "ยกเสาหลักเมือง 21 เม.ย. 2325 เวลา 06.54 น." | close from the east, the river and Thonburi behind: barges cross at dawn; the court walks up and stands strung out in an arc; the pillar is hauled upright under its sala; callout ศาลหลักเมือง |
| build | build | 8.0–13.0 | ราว 2325→2333 | – | "ขุดคูเมือง สร้างกำแพง" / "วังหลวง วัดพระแก้ว และป้อมรอบพระนคร" | close on the palace: its white crenellated walls, Dusit Maha Prasat's spire, the halls and Wat Phra Kaew's ubosot and mondop rise (callout พระบรมมหาราชวัง); then east to the diggers carrying the moat round the island and the walls and forts going up |
| trade | trade | 13.0–17.6 | ราว 2333→2363 | – | "สำเภาจีนเต็มลำน้ำ" / "ย่านสำเพ็ง ท่าค้าของพระนคร" | junks sail up and anchor off Sampheng; shophouses fill the bank |
| arun | build | 17.6–22.4 | ราว 2363→2409 | – | "พระปรางค์วัดอรุณฯ" / "ก่อขึ้นสูงที่สุดริมฝั่งธนบุรี" | the prang rises inside its scaffold; callout วัดอรุณราชวราราม |
| rail | arrive | 22.9–27.0 | **2439** | **≥ 1 s** | "รถไฟหลวงสายแรก" / "26 มี.ค. 2439 กรุงเทพ – อยุธยา" | the track runs out north of Hua Lamphong; a steam train leaves |
| rama5 | procession | 27.4–31.8 | ราว 2440→2460 | – | "ถนนราชดำเนิน" / "ทางเสด็จสู่พระที่นั่งอนันตสมาคม" | low behind the royal carriage up the broad avenue between rows of trees and European-style buildings; the throne hall's dome rises at its end (2451–2458, finishing just past the caption); callout พระที่นั่งอนันตสมาคม |
| bridge | celebrate | 32.2–36.3 | **2475** | **≥ 1 s** | "เปิดสะพานพระพุทธยอดฟ้า" / "6 เม.ย. 2475 ฉลองพระนคร 150 ปี" | crowds and flags on the deck; the bascule lifts and two launches pass under |
| grow | grow | 36.6–43.8 | ราว 2476→2541 | – | "มหานครริมเจ้าพระยา" / "เมืองขยายไปทางตะวันออก ตึกสูงขึ้นทั่วฟ้า" | wide shot ≥ 150: sprawl to the east, towers rise |
| bts | arrive | 44.1–48.1 | **2542** | **≥ 1 s** | "รถไฟฟ้าบีทีเอสเปิดวิ่ง" / "5 ธ.ค. 2542 สายสุขุมวิทและสายสีลม" | the viaducts; two skytrains meet at Siam; callout สยาม |
| payoff | procession | 48.4–54.4 | ราว 2543→2568 | – | "กระบวนเรือพระราชพิธี" / "เรือพระที่นั่งล่องผ่านวังหลวงและวัดอรุณฯ" | dusk to night: the barge procession, led by the Suphannahong (the callback), passes the lit palace and Wat Arun; callout เรือพระที่นั่งสุพรรณหงส์ |
| today | today | 54.6–56.4 | 2569 | 2569 | finale "กรุงเทพมหานคร" / "เมืองฟ้าอมร ศูนย์กลางแห่งสยาม" | low over Sathorn: MahaNakhon's pixel spiral close in front, Baiyoke II's gold bands and mast behind on the left; callout ตึกมหานคร |

**The ending (v2, lead's review):**
- The camera is low on the Thonburi bank south-west of Wat Arun, at night.
- Wat Arun's lit prang stands large in front. Across the river behind it, the palace's floodlit white walls and its spires
  (Dusit Maha Prasat, the three spires of Chakri Maha Prasat) catch floodlight points.
- The lit city sits small behind, and boats with their lamps lit drift on the reach.
- Bloom is matte, and the engine finale is off in the city data (no fireworks, no lanterns).

## v2 (the lead's review, 25 Dec 2569)
1. **The palace and Wat Phra Kaew** are modelled silhouette-first at legend scale (halls ×1.25–1.65):
   - the white crenellated walls with corner towers;
   - Dusit Maha Prasat's tall gilt spire, the Amarin hall and the inner halls;
   - Wat Phra Kaew's gallery, its orange-and-green ubosot and the mondop.
   They rise over ราว 2325–2328, close, at the start of the build beat. The gold chedi (พระศรีรัตนเจดีย์) and the royal pantheon
   are **2398 (Rama IV)**, so they rise in the arun run. Chakri Maha Prasat is **2425** and appears at the rail hold. Neither
   stands before it was built. The island's old houses never rebuild as modern blocks, so the palace stays the heart of
   every wide shot.
2. **The founding** is close: the pillar is drawn 1.5× under its sala, the court stands strung out in an arc open to the
   camera, and the river and Thonburi are behind.
3. **Ratchadamnoen** is a 1.0-wide avenue between two rows of trees, with European-style Rama V buildings set back along
   Ratchadamnoen Nok (2445–2452). It runs through Dusit's new gardens rather than forest, and the throne hall's dome rises at
   its end.
4. **The ending** is as described above.
5. **The cover:** the Suphannahong is now ~7 km long on the tile (COVER_S 27): most of the tile, with the river as its stage.
   It sits below the subtitle and sinks over 1.1 s.
6. **The towers:**
   - Baiyoke Tower II (2540, 304 m): bronze with gold bands, a crown and a mast (enlarged in v3).
   - State Tower (2544, gold dome).
   - MahaNakhon (2559, 314 m): the pixel spiral.
   - Iconsiam's two towers and mall on the Thonburi bank (2561).
   MahaNakhon and Iconsiam are on the today shot, declared tall.
7. The clip stays 60 s.

## v3 (the lead's second review, 25 Dec 2569)
1. **Wat Arun** is modelled silhouette-first:
   - three steep stucco terraces with coloured parapet bands;
   - a slender corncob tower (about 2.8:1 height to base) with porcelain tier rings and the vajra spire;
   - four satellite prangs at the lowest terrace's corners and four mondops on the axes.
   The prang is drawn at 3.4 (×1.35 legend scale). In the finale it is lit warm gold from floodlights at the terrace foot,
   fills the lower frame, and is declared tall (`prang-finale`), with its top below the end card.
2. **Ananta Samakhom** is a long two-storey marble hall with cross wings and a colonnaded portico, the great central dome
   on its drum with a lantern, and six smaller domes. It is drawn ×2.6, so it holds the end of the avenue.
3. **The today shot** is low over Sathorn, looking north-north-east:
   - MahaNakhon is drawn at legend scale (6.4, about 2× the blocks around it), with its pixel ribbon of stepped-out cubes
     spiralling twice round the shaft; a small open corner of Sathorn keeps its line of sight clear.
   - Baiyoke II stands behind on the left, drawn ×1.7, with its gold bands, crown and mast.
   - Both are declared tall and are ≥ 80 px; the counter is exact on พ.ศ. 2569.
   - The Suvarnabhumi callout gives way to ตึกมหานคร.

## v3 fix ([local]'s pre-render review, 28 Dec 2569)
- **The canal banks:** the OSM ways of คลองคูเมืองเดิม, คลองบางกอกน้อย and คลองบางกอกใหญ่ ran on to the Chao Phraya's
  centreline, so the engine drew their bank pieces out across the river (seen at 20.7 s and 34.3 s). `toRiverEdge`
  (places.ts) now cuts every canal end that lies in the river where it meets the bank, and the Rop Krung moat's water
  stops there too.
- **The river glare at 9.7 s:** the engine's water is glossy (roughness 0.12). A matte skin (`MatteRiver`, roughness
  0.75, a shade darker than the engine's water) now lies on the Chao Phraya just over the engine's surface, inside its
  banks and under its flecks, so the low sun no longer throws a white glare behind the palace.
- Stills: docs/briefs/bangkok_v3_fix_stills.jpg (9.7 s, 20.7 s, 34.3 s, 59.8 s). Finale luma: max 2.6 per frame,
  end frame ≈ 61.6.

## The middle (the owner's note via [local], 28 Dec 2569: "the middle is too empty")
- **Rail, 23–27 s (2439):**
  - Bang Rak's paddies either side of the first line are open ground from the start (`RAIL_FIELDS` clearings, -1e9,
    so no tree pops). They are drawn as plots in four shades inside earth dikes (`RailPaddies`); no plot lies over a road,
    and the plots go under the city over 2469–2477.
  - The camera is close and low (12.5 out, 21–25°) and tracks the train side-on from the east. It opens from the
    north-east with Hua Lamphong's shed behind the departing train, and holds on the train to the beat's end (26.95 s).
  - The opening day: 18 figures strung out in loose rows off the shed's east end, and two flagpoles, there only on the
    held year.
- **Ratchadamnoen, 27.5–29 s:**
  - Ratchadamnoen Nok is laid from 2442 (1899, when its construction began), not 2444, so the carriage drives on a built
    road. Its tree rows grow in with it. (Ratchadamnoen Nok was the first of the three, cut from 2442; the set was built
    2442–2446: silpa-mag.com/?p=139418, posttoday.com/smart-city/738138.)
  - The ground on the camera's side of its first reach is kept open (a keep-out for houses and clearings for trees, from
    the start). A few Dusit garden beds (hedged lawns) stand there, from 2442.
  - The camera at 28.2 s is higher (34°), so it looks over the trees to the avenue's start.
- Strip: docs/briefs/bangkok_mid_strip.jpg (22–28.5 s, one still a second).

## Round after the 62f1622 render ([local], PR #134 comment 8151230447)
- **City pillar sala, 6.7–7.3 s:** its four posts rise once the pillar is near upright, then the roof grows on them
  (about 0.6 s together). Before, the whole sala appeared in one frame at 6.87 s.
- **Battlements, 9.15–10.1 s:** the merlons on every crenellated wall (the palace, the city wall, Wat Pho) rise as the
  wall tops out, running along the wall from its first point to its last. Each one takes about 0.15 of the wall's
  growth. Before, all of them appeared in one frame at 9.70 s.
- **The town along the new wall, 2328–2331:** a row of wooden houses with fruit trees on both sides of คลองรอบกรุง
  (inside the wall, and beyond the moat). They are never on a road, the river, คูเมืองเดิม or the moat, and they keep
  clear of Ratchadamnoen's ground. Each goes up over about 0.4 s, and they give way to the modern city over 2488–2493
  (footprints to 1950). Wall builders carry bricks and lime along the wall, inside it and on the bank between it and the
  moat, while it goes up.
- **Bang Rak's fields at the first train, 2439:**
  - Nine farmhouses beyond the plots, which go with the paddies.
  - On the held year only: farmers in the rice and buffalo at the plough with a man behind.
  - Also on the held year only: villagers watching along the dike on the far (west) side of the line, so none stands
    between the train and the camera or reads as riding on it. They keep off the roads of 2439 only (Charoen Krung,
    Bamrung Mueang), since the later roads there are not built yet.
- Strip: docs/briefs/bangkok_round2_strip.jpg.

## Liberties in the timing
- **Charoen Krung (2404)** comes in during the arun run, which reaches 2409 on the counter.
- **Chakri Maha Prasat (2425)** appears as the rail hold starts, because the counter jumps over 2409→2439.
- **Memorial Bridge** rises as its beat opens (the counter jumps over 2460→2475).
- **Hua Lamphong's hall (2459)** is in the rama5 run, which runs to 2460.
- **The Democracy Monument** is not captioned (a neutral, date-only landmark).
- **The year** is CE inside the code (BE = CE + 543).

## Sources (free web)
- BMA (bangkok.go.th) on the city pillar; Silpa-mag on the 06.54 ฤกษ์.
- th.wikipedia, on:
  - พระบรมมหาราชวัง, วัดพระศรีรัตนศาสดาราม, คลองรอบกรุง and ป้อมพระสุเมรุ;
  - วัดอรุณราชวราราม, ภูเขาทอง and ถนนเจริญกรุง;
  - สะพานพระพุทธยอดฟ้า, อนุสาวรีย์ประชาธิปไตย, รถไฟฟ้าบีทีเอส and ท่าอากาศยานสุวรรณภูมิ.
- SRT on the first line (26 Mar 2439); the Fine Arts Department on the royal barges (the Suphannahong was launched 2454).
- OSM (Overpass) for every coordinate: see `bangkok_onep/README.md` and `src/cities/bangkok/geo.ts`.

## Disputed or approximate (tell the owner)
- The founding minute (06.54) is the traditional ฤกษ์. The date 21 Apr 2325 is not in dispute.
- Wat Phra Kaew's completion: 2327 or 2328.
- The moat's year: 2326 or 2328.
- Wat Arun's prang: started 2385 or 2390, finished ราว 2394, height 79–82 m.
- The private Paknam railway (2436) came before the first state line (2439): the caption says "รถไฟหลวง" for that reason.
