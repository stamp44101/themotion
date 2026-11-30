# Prachuap Khiri Khan (ประจวบคีรีขันธ์, เมืองสามอ่าว): brief

Research and map by cloud alone (no [gemini] / [local] pass), 30 Nov 2569: `prachuap_research.md` (6 parts) and
`prachuap_onep/` (18 pins, OSM, imagery maps, the tile plan; README there).

**The owner delegated every gate in this session** ("ปกติเสนออะไรทึ่สุดผมก็เอาอันนัันแหละ ทำแทนผมทีนะ"; "ให้ตอนจนเหลือแค่
ส่งงานหา local พร้อมให้เรนเดอร์ แล้วเรียกผมแล้วกัน"). Cloud took its own recommendation at the cover pick, storyline v1 and the
v1 stills pass.

## Cover: A, cloud's pick (delegated, 30 Nov)
`prachuap_styleframes.jpg` (0/1/2/3 s), code `src/styleframes/prachuap.tsx` (`PrachuapStyleA`, `B`), cover component
`src/cities/prachuap/Cover.tsx`. Both stand on the whole land tile at legend scale, half made by hand at frame 0, and change shape.
- **A, the telescope and the eclipse (the pick).** Rama IV's brass telescope, 3.4 km long, on the plain west of where the
  town will stand. At frame 0 the rear half sits on its tripod and the last section hangs from a wooden gantry. The front
  sections slide out, the tube swings up onto the sun over the bay, and the moon (already half across at frame 0) turns
  the sun into a black disc in a white corona by ~2.4 s. Big, identity (วันวิทยาศาสตร์, "the King of Siam's eclipse"),
  moving, surprising (a black sun over the gulf). It carries the clip's first event (2411) and comes back in the payoff.
- **B, the pineapple.** A giant pineapple, half peeled; a knife peels the rest, then the fruit opens into rings. The province
  has the most pineapple land and factories, but on the thumbnail it read as a yellow barrel, and it tells no history.
- Fixed before showing: the sun was cut off at the frame's right edge, then sat on the title's sub line (moved below it);
  the moon started too far from the sun to read as an eclipse; the tube was thickened.

## Map in one paragraph
The town lies on the beach of อ่าวประจวบ, between เขาช่องกระจก (94 m, N) and เขาล้อมหมวก (S), with the islands of
เกาะหลัก offshore. อ่าวน้อย is to the N, and อ่าวมะนาว to the S behind the airfield of กองบิน 5. The Southern Line runs
through the town ~300 m inland; ทล.4 runs ~2 km further west. No river. หว้ากอ (the 2411 camp, today's science park) is on
the shore 10.8 km SSW: drawn closer at the tile's south edge on its real bearing. The tile is 100 m/unit, x -40..46,
z -48..56. The sea is one flat shape from the OSM coastline, cut at the tile edges, with the islands as holes.

## Years for the screen
| fact | status | use |
|---|---|---|
| เมืองนารัง / บางนางรม (Ayutthaya, then Rama II) | as a period, no year | not shown |
| Rama IV names the town ประจวบคีรีขันธ์ | 26 มิ.ย. 2398; **which town took the name is disputed** (กุย / นางรม) | not shown |
| **Total eclipse at หว้ากอ, Rama IV's calculation** | **confirmed 18 ส.ค. 2411** | **held 2411** |
| The seat moves to อ่าวเกาะหลัก | 2441, **one source** (th.wiki) | the counter runs 2431-2441, no hold, no year named |
| **Southern Line reaches Prachuap (terminus)** | **confirmed 1 มิ.ย. 2457** | **held 2457** |
| เมืองปราณบุรี renamed เมืองประจวบคีรีขันธ์ | confirmed 22 ส.ค. 2458 (gazette) | sub line "ปีต่อมา…", no year |
| **Japanese landing; กองบินน้อยที่ 5 holds out** | **confirmed 8 ธ.ค. 2484** | **held 2484**; shown as the landing and the airmen standing to, no violence (§3.6a) |
| **Rama IX enshrines the relics on เขาช่องกระจก** | **confirmed 12 มิ.ย. 2501** | **held 2501** |
| National Science Day, 18 Aug | cabinet 16 พ.ค. 2532 | payoff sub (day only, no year) |

Approximate or disputed, for the owner: 2441 (one source); 2398 (which town); the airfield's founding year (unknown: it
appears in the counter's jump before 2484). เขาช่องกระจก is drawn 240 m high for its real 94 m so its crown reads.

## Storyline v1 (cloud's pick; the owner delegated it)
```
Hero (0-3 s): Rama IV's telescope, half put together, swings onto the sun; the sun goes black (A)
  BIG IDENTITY MOVING SURPRISING
Hero sound: brass sliding and clicking, then the hush and a low swell as the sun goes black
Open loop: "why a telescope?" -> the eclipse at หว้ากอ (3 s) and Science Day with the telescope back on the shore (44 s)
```
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0-3.0 | 2409-2410 (under the title) | - | title ประจวบคีรีขันธ์ / sub "สุริยุปราคาหว้ากอ เมืองสามอ่าว" | the telescope on the plain, the black sun over the bay |
| eclipse | procession | 3.0-9.4 | 2411 | **2411** | "สุริยุปราคาที่หว้ากอ" / "ร.4 ทรงคำนวณไว้ล่วงหน้า 2 ปี แม่นยำ" | the camp: royal pavilion, the French party's tents and instruments, courtiers; the King's boat rowed in from the steamer, the party walks up under parasols; at totality the moon's shadow darkens the camp |
| kolak | arrive | 9.7-15.6 | 2431 → 2441 | - | "ย้ายเมืองมาอ่าวเกาะหลัก" / "ที่ว่าการเมืองลงมาอยู่ริมอ่าวประจวบ" | sailing boats beach in front of the town; porters carry loads up; the seat and the first stilt houses rise |
| rail | build | 15.9-22.0 | 2457 | **2457** | "รถไฟสายใต้มาถึงประจวบ" / "ปีต่อมา เมืองปราณบุรีเปลี่ยนชื่อเป็นประจวบคีรีขันธ์" | the track is laid down from the north edge; the station rises; the first train pulls in and parks (a terminus) |
| manao | fight | 22.3-28.6 | 2484 | **2484** | "ญี่ปุ่นขึ้นบกที่อ่าวมะนาว" / "ทหารอากาศกองบินน้อยที่ 5 ยืนหยัดต้านไว้" | transports in อ่าวมะนาว, landing craft come to the beach; the soldiers line up on the sand; the airmen stand to between them and the runway; a Hawk III takes off. No gunfire, no fire |
| relics | procession | 28.9-35.2 | 2501 | **2501** | "พระธาตุบนเขาช่องกระจก" / "ร.9 เสด็จฯ บรรจุพระบรมสารีริกธาตุ" | the white chedi rises on the crown; a procession with the golden urn climbs the stair; the relic glows |
| grow | grow | 35.5-43.6 | 2502 → 2559 | - | "เมืองโตเลียบอ่าวประจวบ" / "ใกล้จุดที่ไทยแคบที่สุด กว้างราว 12 กม." | wide ≥ 175: the town fills the strip along the bay and spreads west to ทล.4; a train runs the line; fishing boats |
| science | celebrate | 44.0-53.9 | 2560 → 2568 | - | "วันวิทยาศาสตร์ที่หว้ากอ" / "18 สิงหาฯ ระลึกถึงพระบิดาแห่งวิทยาศาสตร์ไทย" | the science park on the camp's site: the dome, Rama IV's memorial, stalls, a crowd; the cover's telescope on the shore again (callback, callout "กล้องของ ร.4") |
| today | today | 54.1-56.4 | 2569 ≥ 1 s | 2569 | finale + tagline | the whole tile at the cover's distance, a town along three bays |

Kinds: legend / procession / arrive / build / fight / procession / grow / celebrate / today. No two alike in a row, one
`build`, the spectacle from 3 s. Far places: หว้ากอ only (the eclipse and the payoff). No year is named on screen that the
counter does not hold: 2398, 2441, 2458, 2473, 2532 stay out.
Tagline: "สวยสดหาด เขา ถ้ำ งามล้ำน้ำใจ" (the provincial slogan's second half; Post Today snippet).
Facts with nothing to show: the twin town ประจันตคีรีเขต (2398); helium (found the same day, in India); the legend of
ตาม่องล่าย; the footprint on เขาช่องกระจก (2473).

## v1 build (cloud, 30 Nov)
`src/cities/prachuap/`, 100 m/unit, origin the city pillar. The railway is drawn by hand along its real OSM line
(`places.ts` RAIL); the engine's straight rail is not used. Score `scripts/soundtrack_prachuap.py`. `npm run check`: 0 errors.
Stills: `prachuap_v1_contact.jpg`.
- Captions cut to one line (four were 845-898 px).
- Fixed on the stills before passing: the camp's sun covered the camp and the steamer filled the foreground (sun shrunk,
  steamer moved west); the town's seat and first houses were gated on 2440 while the beat's counter stood at 2429 (the
  beat now runs 2431-2441); the sailing boats read as planks (deeper hulls, broadside sails); เขาช่องกระจก was flattened
  by the engine's level ground round the town (the house grid now starts south of the pillar; the hill drawn 2.4); the
  landing craft read as a grey chain and the soldiers' line stood in the water (craft spread along the real shore with
  troops aboard, the line set 0.5 unit inland); the payoff's telescope stood end-on to the camera (turned broadside).
  Sprawl stood on the park's beach (open ground widened); the south warp ran the railway through the science park (its
  last points drawn ~2 units west: the real line passes ~0.9 km inland of it).
- Lead's review (30 Nov), fixed: the close shots' eclipsed sun hung at ground level in the camp (a camera at 40 degrees sees
  no sky), so the sun now stays in the cover only and the camp goes dark as the moon's shadow (umbra) passes over it at
  totality, eased in ~1.6 s and out 0.9 s; the kolak boats sat on the grass (moored ~2 units out now, porters walk up
  from the waterline); the landing craft read as tanks (now long open hulls with side walls, a bow ramp that drops on the
  sand, troops in the well and a wake under way). Confirmed: 2437 at 13 s is the counter passing (kolak runs 2431-2441,
  no hold); 6.0/8.8 s are one beat (eclipse) and 24.5/27.0 s one beat (manao); the end card "ประจวบคีรีขันธ์ / สวยสดหาด
  เขา ถ้ำ งามล้ำน้ำใจ" is up from 56.4 s and nothing new appears in the last 4 s (fireworks only).
- Left as it is: the grandeur warning (the old town is 0.8% of the tile): the town is a beach strip; today's sprawl fills
  the plain to ทล.4 for the landing (the checker's 20% floor).
