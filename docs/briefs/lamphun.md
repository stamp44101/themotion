# Lamphun (ลำพูน, นครหริภุญชัย ริมแม่น้ำกวง): brief

Research and map by cloud alone (no [gemini] / [local] pass), 22 Dec 2569: `lamphun_research.md` (6 parts) and
`lamphun_onep/` (OSM pins and maps; README there). Built in parallel with ตาก and ตราด (three cloud sessions, one city each).

**The owner delegated every gate of this city** (style frames, storyline, contact-sheet picks) through the lead session: the
cover pick, storyline v1 and the stills pass below are cloud's own calls, taken without stopping for approval.

## Cover: A, cloud's pick under the owner's delegation (22 Dec)
- **A พระนางจามเทวีวาดเมือง (picked).** Queen Chamadevi as a legend-scale giant (52 units = 5.2 km tall, 1.5× stout so she reads at phone size) standing on the plain
  west of the city site, in a red pha sin with a gold teen chok, a gold sabai and a tall gold chada. Her right arm points and a
  ray of gold from her hand draws the conch-shaped outline of Hariphunchai on the bare ground east of her: a third is drawn at
  frame 0, the shape closes by 2.6 s. Her real-size boats are already on the Kuang. She sinks and fades 3.2-4.2 s as the camera
  drops to the boats. Identity: the founding queen (the province's name and its monument) and the conch-shaped city.
- **B ลำไย.** A giant longan bunch on the plain, peeling. Reads as a ball on the tile; the city is not in it.
- **C พระธาตุทอง.** The golden chedi building itself. Strong, but it is the ending: using it at frame 0 spends the payoff.
- Why A: a giant person is the strongest item on the hero menu, the gold line makes the move at 1 s, and the open loop
  ("who is she?") closes when her gold statue rises at the monument in the festival beat (callback, 49-54 s).

## Map in one paragraph
The old city is a conch shape about 0.6 × 1.0 km (OSM moat fragments, the inner ring road and the old-city plot) on the
Kuang's west bank: a moat on the north, west and south, the Kuang itself as the east moat, Tha Nang gate on the river
(the boat landing). Wat Phra That Hariphunchai is in the middle (the origin); Ku Kut (Wat Chamathewi) 1.3 km WNW; Wat Mahawan
just outside the west moat; the station 2.2 km NNE, where the line crosses the Kuang just south of it; the Northern Region
Industrial Estate 4.8 km ENE, east of Superhighway 11. The Ping is 4-6 km west, off the tile; the Kuang leaves the tile at the
south-west toward it. Everything is on one 9.2 × 8.2 km tile at 100 m/unit, true scale and place, no far places.

Placement changes (each with its reason in `places.ts`): Ku Kut drawn 1.25 south so ถนนจามเทวี does not run through it
(legend-scale chedi); Wat Mahawan drawn 0.7 south of the road for the same reason; the monument drawn just inside the
south-west wall (it stands on the wall line); the station drawn 1.1 west so it stands beside the track.

## Years for the screen
| fact | status | use |
|---|---|---|
| Chamadevi comes from Lavo up the Ping and founds Hariphunchai | **ตำนาน** (Chamadevivamsa, Jinakalamali: reign 1202 / 1204 / 1205) | counter runs ราว 1199-1211, no year named, never held |
| The conch-shaped city, moat and wall | shape **ยืนยัน** (OSM, Fine Arts registration 7 Mar 2478); the build date is legend | counter runs 1212-1437, no year named |
| Ku Kut (Wat Chamathewi) | **ประมาณ** 13th-16th BE c.; a Mon inscription records a restoration in 1761 | rises inside the city run, no year |
| King Athitayarat finds the relic and builds Phra That Hariphunchai | **ขัดแย้ง** 1440 (Chamadevivamsa) / 1527 (Yonok) / 1607 (Jinakalamali) | counter runs 1438-1643, no year named |
| Mangrai takes Hariphunchai | **ขัดแย้ง** 1824 (1281) / 1834 (1291) / 1835 (1292) | counter runs 1813-1843, no year named; no battle on screen (the city falls by stratagem) |
| Tilokarat raises the chedi to 23 wa and plates it with 84,844 thong changko plates | chronicle 1990 (1447) | counter runs 1983-2068, no year named; "23 วา" in the sub |
| The northern line reaches Lamphun through the Khun Tan tunnel | tunnel 2450-2461 **ยืนยัน**; Chiang Mai opened 1 Jan 2464 (old count); Lamphun's own date **ประมาณ** | counter runs 2458-2466, no year named |
| **Northern Region Industrial Estate opens** | **2528** (Matichon; DIW reports) | **held 2528 ≥ 1 s**, named in the sub |
| สรงน้ำพระธาตุหริภุญชัย (แปดเป็ง) | yearly, Visakha full moon (เดือน 8 เหนือ) | counter runs 2529-2568 |
| The revival under Kawila's brother (ราว 2348) | not confirmed | not used |
| The hermit Vasuthep drawing the city with a conch | not confirmed (only the shape is) | not used; the cover's line is the queen's |
| "First industrial estate in the north" | not confirmed | not claimed |
Approximate years (before 2467) show ราว on the counter (`approxBefore: 1924`).

## Storyline v1 (cloud's call under the owner's delegation)
```
Hero (0-3 s): the giant queen draws the conch-shaped city on the plain with a ray of gold from her hand (A)
  BIG IDENTITY MOVING SURPRISING
Hero sound: a gold shimmer running up the scale as the line closes; a khong; a whoosh as she sinks
Open loop: "who is the woman who drew the city?" -> the payoff: her gold statue rises at the monument at the festival (49-54 s)
```
| id | kind | t (s) | counter (BE) | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0-3.0 | hidden | - | title ลำพูน / "นครหริภุญชัย ของพระนางจามเทวี" | the giant queen drawing the conch city in gold |
| queen | procession | 3.0-8.4 | ราว 1199-1211 | - | "จามเทวีเสด็จจากละโว้" / "ขบวนเรือทวนแม่น้ำปิง ตามตำนานจามเทวีวงศ์" | the red barge with a gold pavilion and three rowing boats up the Kuang to the landing; her party walks up to the city site |
| city | build | 8.4-12.4 | 1212-1313 | - | "ขุดคูเมืองรูปหอยสังข์" / "แม่น้ำกวงเป็นคูเมืองด้านตะวันออก" | diggers round the conch moat from the Kuang, the wall begun |
| kukut | legend | 12.4-16.6 | 1314-1437 | - | "กู่กุด วัดจามเทวี" / "เจดีย์ซ้อนชั้น พระพุทธรูปในซุ้มรอบองค์" | the wall and gates finished, wooden houses inside; Ku Kut rises tier by tier west of the walls (callout) |
| relic | discover | 16.6-20.8 | 1438-1643 | - | "อาทิตยราชพบพระธาตุ" / "สร้างพระธาตุหริภุญชัย กลางเมือง" | a glow in the middle of the city, the faithful gather, the white chedi and viharn rise (callout) |
| mangrai | fight | 20.8-25.8 | 1813-1843 | - | "พญามังรายยึดหริภุญชัย" / "หริภุญชัยเข้ารวมกับอาณาจักรล้านนา" | the Lanna army as a column two abreast on the lane, two war elephants in it, down to the north gate; the gate opens, red banners go up |
| tilok | build | 25.8-30.8 | 1983-2068 | - | "ติโลกราชเสริมพระธาตุ" / "สูง 23 วา หุ้มแผ่นทองจังโก" | carriers bring gold plates from Tha Nang; the chedi grows taller and turns gold, the nine-tier umbrella |
| rail | arrive | 30.8-36.4 | ราว 2458-2466 | - | "รถไฟลอดอุโมงค์ขุนตาน" / "ข้ามน้ำกวง เข้าสถานีลำพูน" | the line laid, the steam train over the Kuang truss bridge into Lamphun station (callout), on north |
| grow | grow | 36.4-44.0 | 2467-2527 | - | "เมืองโตออกนอกกำแพง" / "ถนน สะพานข้ามน้ำกวง ตลาด รอบเมืองเก่า" | wide 172-200: the town spreads round the walls, roads and the Kuang bridges, shophouses inside |
| nrie | trade | 44.0-48.6 | **2528** | **2528** | "นิคมอุตสาหกรรมภาคเหนือ" / "เปิด พ.ศ. 2528 ริมทางหลวงสาย 11" | factory sheds rise in the estate, workers, trucks on Highway 11 and in at the gate |
| fest | celebrate | 48.6-54.4 | 2529-2568 | - | "สรงน้ำพระธาตุหริภุญชัย" / "ประเพณีแปดเป็ง ขบวนน้ำสรงรอบองค์พระธาตุ" | the water procession round the golden chedi, the crowd; the queen's gold statue rises at the monument (callback, callout) |
| today | today | 54.6-56.4 | 2569 | 2569 | finale "ลำพูน" / "พระธาตุเด่น พระรอดขลัง ลำไยดัง" | close on the golden chedi lit at night, the queen's gold statue beside it, lanterns; the end card above |

Grow beat: 7.6 s, 172 → 200 out. The landing closes on the lit golden chedi and the queen's statue (34-38 out, night, lanterns). The tagline is the first half of the provincial slogan.

## v1 build (cloud, 22 Dec; stills pass taken by cloud under the owner's delegation)
- Engine: `noMoat` with the moat dug in Landmarks.tsx on its real line (the engine's moat follows the wall 1.4 out and would
  run into the Kuang); `sites` along the moat keep everything generated off it. `hx/hz` are set so the engine's four corner
  bastions land as one bastion mid-north wall and one mid-south wall (the only places a box at (±hx, ±hz) touches this
  outline); the in-city houses are Landmarks.tsx's own grid (`CITY_HOUSES`), wooden until the 1950s, shophouses after.
- The rail line is a polyline (the engine's rail is a straight axis): track, the Kuang truss bridge and the station are in
  Landmarks.tsx, with `footprints` bands along it (a gap over the river).
- Soundtrack `scripts/soundtrack_lamphun.py`: -16.0 LUFS, score +2.7 LU over the effects, ambience -11.1 LU under the score.
- `npm run check` for lamphun: 0 errors; one warning (the old town is 0.6% of the tile: the early beats are framed close).

## v2 (lead review of v1, 22 Dec)
1. Cover: the queen 34 → 52 units tall and 1.5× wider, moved to the west edge of the city site; the gold ray and the trace are
   thicker. The camera drops her under the title (target y 24, 306-320 out) so she spans most of the tile below it.
2. The city beat was one 6 s beat seen in two places: split into **city** (the moat dug, build) and **kukut** (Ku Kut rises,
   legend), each with its own caption.
3. Mangrai's army is a column two abreast strung along the lane (40 figures, the two elephants in it), not a block.
4. 2503 (41 s) and 2556 (52.5 s) are mid-run frames of the grow (2467-2527, ~8 years/s) and fest (2529-2568, ~7 years/s)
   beats: the counter never holds there and no sub names a year. Only 2528 and 2569 are held.
5. The ending closes on the golden chedi lit at night with the queen's statue and the lanterns, the end card above it.
6. Rail: the line reached Chiang Mai on 1 Jan 2464 (old count; Jan 1922 CE; en.wiki Chiang Mai station), Lamphun being on the
   last section past the Khun Tan tunnel (2450-2461). The train pulls into Lamphun station at ราว 2464 on the counter (v2 sheet
   34.7 s), and the sub names no year. The station's own opening date is not found; it stays approximate.
7. End card (lead polish): the landing camera is lower (elevation 19 → 18) and aimed higher, so the kicker, title and
   tagline sit on the dark night sky above the town, with the lit chedi and the statue below.
Contact sheet: `lamphun_v2_contact.jpg`. Soundtrack re-cut for the split beat: -16.0 LUFS, score +2.4 LU over the effects.
