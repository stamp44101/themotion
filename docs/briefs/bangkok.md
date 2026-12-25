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
| found | procession | 3.0–8.0 | **2325** | **≥ 1 s** | "ข้ามฟากมาตั้งกรุงใหม่" / "ยกเสาหลักเมือง 21 เม.ย. 2325 เวลา 06.54 น." | barges cross from Thonburi at dawn; the court walks up; the pillar is hauled upright; callout ศาลหลักเมือง |
| build | build | 8.0–13.0 | ราว 2325→2333 | – | "ขุดคูเมือง สร้างกำแพง" / "วังหลวง วัดพระแก้ว และป้อมรอบพระนคร" | diggers carry the moat round the island; the wall and forts rise; the palace and Wat Phra Kaew go up; callout ป้อมมหากาฬ |
| trade | trade | 13.0–17.6 | ราว 2333→2363 | – | "สำเภาจีนเต็มลำน้ำ" / "ย่านสำเพ็ง ท่าค้าของพระนคร" | junks sail up and anchor off Sampheng; shophouses fill the bank |
| arun | build | 17.6–22.4 | ราว 2363→2409 | – | "พระปรางค์วัดอรุณฯ" / "ก่อขึ้นสูงที่สุดริมฝั่งธนบุรี" | the prang rises inside its scaffold; callout วัดอรุณราชวราราม |
| rail | arrive | 22.9–27.0 | **2439** | **≥ 1 s** | "รถไฟหลวงสายแรก" / "26 มี.ค. 2439 กรุงเทพ – อยุธยา" | the track runs out north of Hua Lamphong; a steam train leaves |
| rama5 | procession | 27.4–31.8 | ราว 2440→2460 | – | "ถนนราชดำเนิน" / "ทางเสด็จสู่พระที่นั่งอนันตสมาคม" | the royal carriage and escort drive up Ratchadamnoen; the throne hall's dome rises; callout พระที่นั่งอนันตสมาคม |
| bridge | celebrate | 32.2–36.3 | **2475** | **≥ 1 s** | "เปิดสะพานพระพุทธยอดฟ้า" / "6 เม.ย. 2475 ฉลองพระนคร 150 ปี" | crowds and flags on the deck; the bascule lifts and two launches pass under |
| grow | grow | 36.6–43.8 | ราว 2476→2541 | – | "มหานครริมเจ้าพระยา" / "เมืองขยายไปทางตะวันออก ตึกสูงขึ้นทั่วฟ้า" | wide shot ≥ 150: sprawl to the east, towers rise |
| bts | arrive | 44.1–48.1 | **2542** | **≥ 1 s** | "รถไฟฟ้าบีทีเอสเปิดวิ่ง" / "5 ธ.ค. 2542 สายสุขุมวิทและสายสีลม" | the viaducts; two skytrains meet at Siam; callout สยาม |
| payoff | procession | 48.4–54.4 | ราว 2543→2568 | – | "กระบวนเรือพระราชพิธี" / "เรือพระที่นั่งล่องผ่านวังหลวงและวัดอรุณฯ" | dusk to night: the barge procession, led by the Suphannahong (the callback), passes the lit palace and Wat Arun; callout เรือพระที่นั่งสุพรรณหงส์ |
| today | today | 54.6–56.4 | 2569 | 2569 | finale "กรุงเทพมหานคร" / "เมืองฟ้าอมร ศูนย์กลางแห่งสยาม" | the whole lit city; callout สุวรรณภูมิ at the east edge; the camera then closes on Wat Arun and the palace across the river |

**The ending:** close on Rattanakosin at night, from the cover's side (the west). Wat Arun's prang and the palace are lit.
Bloom is matte, and the engine finale is off in the city data (no fireworks, no lanterns).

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
