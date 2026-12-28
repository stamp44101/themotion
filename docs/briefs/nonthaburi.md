# Nonthaburi (นนทบุรี, เมืองสวนริมเจ้าพระยา ถิ่นมอญเกาะเกร็ด): brief

Research and map by cloud alone (no [gemini] / [local] pass), 24 Dec 2569, with free web search and fetch only. Map pull:
`nonthaburi_onep/` (OSM Overpass JSON for the rivers and roads, and README; no ONEP layer yet, so [local] should trace the
province footprint and check the pins below).

**The lead delegated every gate of this city to cloud** (owner's standing delegation). The cover pick, storyline v1 and the
v1 stills pass below are cloud's own calls, made without stopping for approval.

## Cover: the giant Mon jar (cloud's pick)
- **A. โอ่งมอญยักษ์ (picked).** A giant Mon jar is thrown on a turning kick wheel at legend scale. It covers most of the tile,
  standing on the land inside the old river's loop. From frame 0 a squat lump of clay is pulled up into a jar, with the
  potter's wet finger ring climbing the wall (0.05–1.9 s). The comb then cuts the shoulder bands round it (1.75–2.35 s). Over
  2.5–3.5 s (≥ 1 s) it shrinks down into its wheel, gone before the first close shot. Why the jar:
  - It is made by hand and changes shape on screen, which the §19–20 reads favour ("a symbol half-made by hand that changes
    shape").
  - It is the identity of Ko Kret's Mon potters, the thing Nonthaburi is known for besides durian.
  - It brings its own sound: the wheel's whirr, the clay's squelch, the comb's scratch.
- **B. เจดีย์เอียง (Wat Poramai Yikawat's leaning chedi).** Kept for the callback. It is static (nothing to do at frame 0),
  but white, lit and leaning, so it carries the ending, with candle jars at its foot as the jar's callback.
- **C. ทุเรียนนนท์.** Rejected as the cover: a fruit on a plain reads as an advert. It has its own beat (the boats down คลองอ้อม).

## Map in one paragraph
The old provincial hall at **ท่าน้ำนนท์** (now the Nonthaburi museum, OSM way 377171256) is the origin. It is on the **east
bank of the Chao Phraya**. Upstream:
- **ปากคลองอ้อม** and **บางศรีเมือง** with **วัดเฉลิมพระเกียรติ** are on the west bank, 1.4 km NW.
- **บ้านตลาดขวัญ** (บางกระสอ) is on the east bank above them.
- The **Phra Nang Klao bridge** carries ถนนรัตนาธิเบศร์, with the **Purple Line** crossing beside it (3.2 km N).
- Further north the river loops west round **Ko Kret**. The island was cut off by **คลองลัดเกร็ด** on its east side.
  **Pak Kret** is on the east bank and the leaning chedi stands on the island's north-east point (7.8 km N).

The **old river** (คลองอ้อมนนท์ and คลองบางกรวย) leaves at Pak Khlong Om, loops west round Bang Yai and Bang Kruai, and rejoins
the river at Wat Khema. The straight reach between those two mouths is the Ayutthaya-era shortcut. The **Rama V bridge**
(ถนนนครอินทร์) crosses 1.1 km S of the hall. The government complex at **Chaeng Watthana** is 9 km ENE: the one far place, drawn
at the tile's east edge on its real 59° bearing. The tile is 15.2 × 15.2 km at 200 m/unit, origin the hall, x = east and z = south.

Drawing liberties (all in `places.ts` / `actors.ts` with comments):
- The cover jar is legend scale (46 units ≈ 9 km). The leaning chedi is drawn ~3 units tall (life ≈ 20 m), so it reads in the
  mon beat and carries the close finale. The hall building is drawn at 2× (≈ 400 m long) so the hall beat has something to see.
- The museum is drawn 0.55 units inland of the OSM pin. The new provincial hall is drawn 0.8 south of its pin, off
  ถนนรัตนาธิเบศร์. The Purple Line's river crossing is drawn ~0.9 units north of the road bridge, so the viaduct and the
  station clear the road.
- บ้านตลาดขวัญ is not in OSM as the old village. It is drawn on the east bank above Pak Khlong Om, at ต.ตลาดขวัญ / บางกระสอ
  (the thesis puts the 2092 town there).
- Narai's walled town is drawn as a small brick-walled block round Wat Chaloem Phra Kiat on the west bank, with ป้อมทับทิม by the
  river. It falls to ruin and is gone by ~2330 (no remains today).
- Before the cut beat, the shortcut reach is covered with a green land plug, so the river flows only round คลองอ้อม. Before the
  kret beat, Lat Kret is dry land.
- The rice plain is open from the start. The trees stay in belts along the water (the orchards are on the levees).

## Years for the screen
| fact | status | use |
|---|---|---|
| บ้านตลาดขวัญ raised to เมืองนนทบุรี under สมเด็จพระมหาจักรพรรดิ | **ยืนยัน 2092** (Chula thesis on Nonthaburi's towns, ch. 3; TrueID province history); the town at ต.บางกระสอ | **held 2092 ≥ 1 s**, named in the sub |
| Chakkraphat's earlier cut north of Wat Chalo to Wat Mulek | 2091 (thailex) | not used (off the tile's story) |
| Prasat Thong's shortcut; the old bed becomes คลองอ้อม | **ราว 2179**, a single source (Naewna history column) | counter runs ราว 2175→2183, no year named |
| Narai moves the town to ปากคลองอ้อม (บางศรีเมือง) to guard the new reach; walls and ป้อมทับทิม at today's วัดเฉลิมพระเกียรติ | **ราว 2208**, a single source (Naewna; thailex for the fort) | counter runs ราว 2204→2212, no year named |
| คลองลัดเกร็ด dug under พระเจ้าท้ายสระ; Ko Kret becomes an island | **2265 "ตามที่กล่าวไว้"** (Post Today and travel sources; tradition, not a dated record) | counter runs ราว 2262→2268, no year named |
| The Mon settle Ko Kret: Phraya Choeng's group (Thonburi, 2317) and ~40,000 Mon under Rama II (2358) at Pak Kret, Sam Khok and Phra Pradaeng | approximate: two waves | counter runs ราว 2318→2403, no year named |
| The leaning chedi (เจดีย์มุเตา, Wat Poramai Yikawat), built by the Mon in late Ayutthaya | late Ayutthaya (travel sources). It leans from bank erosion **ราว 2434**, which Silpa-mag **disputes**; registered 2478 | goes up at the end of the kret beat; leans in the durian years; no year named |
| วัดเฉลิมพระเกียรติ built by Rama III for his mother สมเด็จพระศรีสุลาลัย | 2390 | rises in the mon beat's years; not captioned |
| Durian orchards on raised beds along คลองอ้อม | "200+ years" (orchard blog); lost to the floods from 2538 and in 2554 (43 rai left), then revived | durian beat ราว 2420→2470; the orchards fade over 2538–2552 |
| The timber building at ท่าน้ำนนท์ | **ขัดแย้ง**: 2453 (Ministry of Justice) or 2454 (ราชวิทยาลัย school) | rises 2449–2456 in the durian beat; the sub says "อาคารไม้ริมน้ำ" |
| The provincial hall moves into it (from Bang Khwang); hall there 2471–2535; Mahadthai college to 2551; museum now | **ยืนยัน 2471** (thesis; TrueID 2471–2535) | **held 2471 ≥ 1 s** |
| Phra Nang Klao bridge opens | 23 Jul 2528 | engine road bridge with R302 in 2528 (grow beat); callout |
| Rama V bridge opens | 21 Jun 2545 | engine road bridge with Nakhon In in 2545 (grow beat) |
| Government complex, Chaeng Watthana | completed 2551 (named for 5 Dec 2550); exact opening date not confirmed | rises 2548–2551 at the east edge, named in the grow sub |
| Purple Line commercial opening, Khlong Bang Phai–Tao Poon | **ยืนยัน 6 Aug 2559** (Thansettakij, Prachachat) | **held 2559 ≥ 1 s**, date in the sub |
| today | 2569 | the counter lands on 2569 (53.6–56.4 s) |

Disputed / approximate, as told to the owner: every year except 2092, 2471, 2559 and 2569 reads "ราว" on the counter and
keeps moving (never held). Two items are disputed outright: the school building's year (2453 or 2454), and the cause and
year of the chedi's lean. The shortcut and Narai's move each rest on one source.

Excluded: Nonthaburi as a Pegu/Mon "เมืองหน้าด่าน" before 2092 (no source for a date). The 2554 flood (living memory;
nothing to build). The Sukhothai-era "เมืองนนท์" claims (unsourced).

## Worksheet (storyline §5, v2)
```
Hero (0-3 s): a giant Mon jar pulled up on a turning wheel, banded, shrunk away     BIG ✓  IDENTITY ✓  MOVING ✓  SURPRISING ✓
Hero sound: the wheel's whirr, wet clay squelches, the comb's scratch, a whoosh as it shrinks
Open loop: whose jar? -> the Mon potters of Ko Kret (25.4-31 s) and the candle jars at the leaning chedi (finale)
First event (3-9 s, people): market boats come down to Talat Khwan; the village's houses go up (2092 held)
Spectacle (by 12 s): the diggers open the shortcut north to south and the river rushes through the land plug
Middle beats, one verb each: arrive (Narai's boats; wall and fort) / build (Lat Kret, the island) / trade (the Mon kilns, jars to the boats) / procession (durian boats down คลองอ้อม) / arrive (officials to the hall, 2471 held)
Grow shot (40.8-47.6 s, 2472-2558 at distance 118-132): the city over the orchards; the PNK and Rama V bridges; towers
Payoff (47.6-53.4 s, people): the first Purple Line train over the Chao Phraya; the first-day crowd on the platform (2559 held)
Landing (53.6-60 s): close on the leaning chedi lit at night, candle jars at its foot, Pak Kret's lights and the lit Rama IV bridge behind
Tagline: เกาะเกร็ด ทุเรียนนนท์ ริมเจ้าพระยา
Facts with nothing to show (sub lines only): Chakkraphat's 2091 cut; the 2554 flood; the hall's Bang Khwang years
```
v2 rules:
1. Start small: at the cover the tile is open rice with tree belts along the water. The first houses are the market village
   in 2092, and the town round the pier clears in 2448.
2. The beats move up and down the river: Talat Khwan, the shortcut, Narai's town, Lat Kret / Ko Kret, the orchards on
   คลองอ้อม, the pier, the bridge.
3. One far place (the government complex) sits at the tile's east edge on its real bearing.
4. Wide shots come back: the cover (~330, from the south) and the grow beat (118–132, from the south-west).
5. The landing is close and lit (the chedi at night).
6. The grow beat is 6.8 s.

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title นนทบุรี / "เมืองสวนริมเจ้าพระยา ถิ่นมอญเกาะเกร็ด" | the giant jar is pulled up on its wheel, banded, and shrinks away |
| talatkhwan | trade | 3.0–8.6 | **2092** | **2092 ≥ 1 s** | "ตั้งเมืองนนทบุรี" / "ยกบ้านตลาดขวัญเป็นเมือง พ.ศ. 2092" | market boats come down to the east bank; stilt houses and stalls rise; callout บ้านตลาดขวัญ |
| cut | build | 8.6–14.2 | ราว 2175→2183 | – | "ขุดคลองลัดเมืองนนท์" / "พระเจ้าปราสาททอง สายเดิมเป็นคลองอ้อม" | two lines of diggers carry baskets at the front; the land plug opens north to south; white water rushes in behind |
| fort | arrive | 14.2–19.8 | ราว 2204→2212 | – | "ย้ายเมืองมาปากคลองอ้อม" / "สมเด็จพระนารายณ์ สร้างกำแพงและป้อมริมน้ำ" | five boats bring the town; settlers walk in; the brick wall, the fort and its cannon go up on the west bank |
| kret | build | 19.8–25.4 | ราว 2262→2268 | – | "ขุดคลองลัดเกร็ด" / "เกิดเกาะเกร็ด สมัยพระเจ้าท้ายสระ" | diggers cut across the neck of the loop; the water follows; the white chedi goes up on the point; callout เกาะเกร็ด |
| mon | trade | 25.4–31.0 | ราว 2318→2403 | – | "มอญเกาะเกร็ดปั้นหม้อ" / "ชาวมอญตั้งรกราก โอ่งและหม้อดินล่องเรือไปขาย" | the Mon lanes fill in; three kilns smoke; jars in rows; porters carry jars to the pier; jar boats leave |
| durian | procession | 31.0–36.0 | ราว 2420→2470 | – | "ทุเรียนนนท์ล่องเรือไปขาย" / "สวนยกร่องริมคลองอ้อม" | raised beds of durian trees along คลองอ้อม; six loaded boats paddle down to Pak Khlong Om |
| hall | arrive | 36.0–40.8 | **2471** | **2471 ≥ 1 s** | "ศาลากลางมาท่าน้ำนนท์" / "อาคารไม้ริมน้ำ ปัจจุบันพิพิธภัณฑ์นนทบุรี" | the officials' launch comes down to the pier; they walk up to the cream timber hall; the flag goes up; callout ศาลากลางหลังเก่า |
| grow | grow | 40.8–47.6 | ราว 2472→2558 | – | "เมืองโตทับสวนผลไม้" / "สะพานพระนั่งเกล้า สะพานพระราม 5 ศูนย์ราชการ" | wide: the city spreads over the orchards; the two bridges; towers from 2533; the viaduct 2552–2558; callout สะพานพระนั่งเกล้า |
| purple | celebrate | 47.6–53.4 | **2559** | **2559 ≥ 1 s** | "สายสีม่วงข้ามเจ้าพระยา" / "รถไฟฟ้าเปิดให้บริการ 6 สิงหาคม 2559" | the first train crosses the river on its viaduct beside the PNK bridge, stops at the station, the crowd waves |
| today | today | 53.6–56.4 | 2569 | lands | – | the camera flies up the river to Ko Kret; night falls; the candle jars come out |
| (finale) | – | 56.4–60 | – | – | kicker "พ.ศ. 2092 – 2569", title นนทบุรี, sub "เกาะเกร็ด ทุเรียนนนท์ ริมเจ้าพระยา" | close on the leaning chedi lit at night, candle jars at its foot, Pak Kret's lights and the lit bridge behind |

## v1 build notes
- `index.ts` wraps `yearAt` to remember the last year; `approxBefore` is a getter (−1e9 during the exact holds 2092 / 2471 /
  2559 and from 2025.55 on, 1e9 elsewhere), so every other year reads "ราว".
- Engine boats only from 2184 (after the plug opens); their river 0 is the Chao Phraya.
- The custom water (Lat Kret) is drawn at y 0.095 with roughness 0.55. The plug and the dig fronts are matte.
- Every hand-placed point was audited against the water (with a scratch script, not committed): the
  houses, stalls, wall, fort and beds keep ≥ 0.25 from the water's edge, and the lanes stay in the channel.
- The cover jar is gated on its shrink (k > 0.02) and shrinks over 1.0 s before the camera moves at 3.0 s.

## v2 (lead review of PR #126)
- **The chedi leans.** A world-space tilt of 0.16 rad (≈ 9°) toward the river: east, the Lat Kret side of the point. It eases in over 1886–1896 (ราว 2434, during the durian beat), so it never pops; it stands upright before then (the mon beat). The facade's turn sits inside the tilt, so the lean reads in profile from the finale camera.
- **The finale is lit.**
  - Camera: it moves to the north of the chedi (az 164, dist 15→16.5, el 13→14), so the chedi fills the lower half under the end card and the city down the river lies behind it.
  - Lights: three warm point lights at the chedi's foot uplight it.
  - Candles: 17 candle jars in two rings at the base and 28 more along the island's shore, as small sharp points.
  - Far bank: lamps along both banks of the Chao Phraya from Ko Kret to the PNK bridge, with the lit towers of Pak Kret and the city behind.
- **Ko Kret stays a village.** `openGround` now covers the whole island inside the river loop, so the post-1955 sprawl no longer puts towers on it.
- **Luma across the dusk move** (stills every 15 frames, 53.3–56.7 s): the mean moves by at most 2.3 per frame.
- Contact sheet: `nonthaburi_v2_contact.jpg`.
