# Sa Kaeo (สระแก้ว, สระน้ำคู่กลางเมืองชายแดนบูรพา): brief

Research and map by cloud alone (no [gemini] / [local] pass), 24 Dec 2569, with free web search and fetch only (no paid or
credit tool). Map pull: `sakaeo_onep/` (OSM Overpass JSON and README; no ONEP layer yet, so [local] should trace the
footprint and pin the provincial hall).

**The lead delegated every gate of this city to cloud** (owner's standing delegation): the cover pick, storyline v1 and the
v1 stills pass below are cloud's own calls, made without stopping for approval.

## Cover: the giant war elephant at the twin ponds (cloud's pick)
- **A ช้างศึกยักษ์ดื่มน้ำที่สระคู่ (picked).** A legend-scale war elephant (red caparison, gilt howdah and tiered canopy, a
  mahout on the neck; ~35 units to the finial) walks in from the north through the forest. It dips its trunk into the east
  pond (ripples), lifts it and trumpets with a spray at 2.1 s, then sinks into the ground over 2.7–3.7 s. Why: it is big,
  it moves, it surprises, and it carries the town's identity: the twin ponds are where the Siamese army camped and drew water
  (the army beat). It comes back at the payoff (the callback): it rises north of the ponds at dusk, drinks again and trumpets.
- **B สระน้ำคู่เรืองแสง.** The twin ponds glowing in a dark forest. Rejected: two ponds are ~200 m across, a speck at the cover's
  distance; nothing moves, and a glow in a forest-only frame breaks the luma rule.

## Map in one paragraph
Origin = the twin ponds สระแก้ว–สระขวัญ in สวนสาธารณะสระแก้วสระขวัญ (OSM way 675369765), 100 m/unit, x = east, z = south.
The town lies east and north-east of the ponds, between the park, the station and ถนนสุวรรณศร (33). The Eastern Line comes in
from Kabin Buri at the north edge, runs south-east through Sa Kaeo station (2.3 km ENE of the ponds) and leaves at the east
edge toward Aranyaprathet. Route 33 crosses the tile from the north-west corner to the east edge; 3462 goes north from the
station to the Pang Sida hills; 317 goes south to Chanthaburi. คลองพระสะทึง winds round the town's west side. The tile is
8.4 × 8 km. **Two far places**, pulled in along their real bearings from the ponds (geo.ts, checked ≤ 30°):
- ปราสาทสด๊กก๊อกธม (74 km E, real 88°, drawn 94°) on the east side, drawn 4× its real size.
- ตลาดโรงเกลือ at บ้านคลองลึก (56 km ESE, real 108°, drawn 108°), between the railway and Route 33, which both really end
  there (Aranyaprathet, Khlong Luek).
The market lies 226° from the sanctuary in reality and 204° in the model. The Pang Sida hills (ดงพญาเย็น–เขาใหญ่) stand along
the north edge.

Drawing liberties (all in `places.ts` with comments):
- The two far places are much closer than in reality (above), and the sanctuary is 4× its real size. Its baray really lies
  ~200 m east of the east gopura. The tile ends there, so the baray is drawn north of the sanctuary.
- The province's proclamation is drawn on a square beside the district office. The provincial hall really stands ~5 km
  further east, off the tile (its OSM pin could not be pulled; [local] to pin it).
- The engine's railway is axis-aligned only. The real line runs north-west to south-east, so the track, the station and both
  trains are drawn in `Landmarks.tsx` along the OSM line.
- Which pond is สระแก้ว and which is สระขวัญ is not marked in OSM, so the callout names both.

## Years for the screen
| fact | status | source | use |
|---|---|---|---|
| ปราสาทสด๊กก๊อกธม built under Udayadityavarman II; its stele (K.235) tells the line of royal priests | **ขัดแย้ง**: the stele is dated 1052 CE (Bangkok Post; th.wiki จังหวัดสระแก้ว) or 8 Feb 1053 (en.wiki Sdok Kok Thom) | en.wikipedia.org/wiki/Sdok_Kok_Thom; th.wikipedia.org/wiki/จังหวัดสระแก้ว | counter runs ราว 1589→1601 BE, no year named |
| Outer laterite wall 126 × 120 m, gallery 42 × 36 m, moats, two libraries, baray 200 × 370 m; the largest Khmer sanctuary in eastern Thailand | layout | en.wiki Sdok Kok Thom; Fine Arts Dept. park pages (via search) | drawn 4× |
| Restored by the Fine Arts Department 2539–2553; declared a historical park 2560 | span | th.wiki ปราสาทสด๊กก๊อกธม (summary) | the ruin is restored over 1996–2010 CE and lit from 2017 CE; never named |
| สมเด็จเจ้าพระยามหากษัตริย์ศึก (later Rama I) leads the army to Cambodia, camps at the two ponds, uses their water for พิธีถือน้ำพิพัฒน์สัตยา | **ราว 2323** (th.wiki). A local version has him bathing there on the way back from Siem Reap in 2325: **ขัดแย้ง** | th.wikipedia.org/wiki/จังหวัดสระแก้ว | counter runs ราว 2320→2327, no year named |
| The village becomes กิ่งอำเภอสระแก้ว under เมืองกบินทร์บุรี | **2452, one source** (th.wiki อำเภอเมืองสระแก้ว) | th.wikipedia.org/wiki/อำเภอเมืองสระแก้ว | counter runs ราว 2431→2468, no year named |
| **The Kabin Buri–Aranyaprathet section of the Eastern Line opens through Sa Kaeo** | **ยืนยัน 8 พ.ย. 2469** (1926) | en.wikipedia.org/wiki/Sa_Kaeo_railway_station | **held 2469 ≥ 1 s** |
| อำเภอสระแก้ว | 23 Jul 2501 | th.wiki อำเภอเมืองสระแก้ว | inside the grow run, not named (a named year would need a hold) |
| Sa Kaeo holding centre for refugees from Cambodia | Oct 1979 (2522) | en.wiki Sa Kaeo (refugee camp history) | a respectful sub line only, no year |
| **Sa Kaeo becomes Thailand's 74th province, split from Prachin Buri** | **ยืนยัน 1 ธ.ค. 2536** | th.wikipedia.org/wiki/จังหวัดสระแก้ว | **held 2536 ≥ 1 s** |
| ตลาดโรงเกลือ (Rong Kluea), the border market at บ้านคลองลึก | first year **ไม่ทราบ** | search (no dated source found) | span 2537→2561, no year named |
| Dong Phaya Yen–Khao Yai forest complex (incl. ปางสีดา, ตาพระยา) on the World Heritage list | 2548 (14 or 15 July by source) | en.wiki Dong Phayayen–Khao Yai Forest Complex | callout "ป่าปางสีดา มรดกโลก" in the grow beat, no year |
| today | 2569 | – | held at the end |

Left out on purpose:
- The 2568 Thai–Cambodian border fighting (border closures, shelling near Rong Kluea, the ceasefire of 27 Dec 2568). It is
  recent, painful and still moving (§3.6a). This is also why the end is not Rong Kluea at night with the gate and a train:
  the gate is closed and the train is cut today.
- The Poipet cross-border rail link (22 Apr 2562, suspended 2563): off tile, and no longer running.
- The claim that the ponds supplied water for the 2562 coronation could not be confirmed, so it is dropped. No elephant
  statue was found at the park; the giant is the cover's invention, tied to the army story.

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title สระแก้ว / "สระน้ำคู่ที่ทัพสยามแวะพัก" | the giant war elephant walks in, drinks from the east pond, trumpets, sinks |
| prasat | build | 3.0–8.8 | ราว 1589→1601 | – | "ขอมสร้างปราสาทหินใหญ่" / "สด๊กก๊อกธม จารึกเล่าตระกูลราชครูของกษัตริย์ขอม" | the sanctuary rises part by part (wall, moats, gallery, libraries, tower); masons and elephant sledges; callout ปราสาทสด๊กก๊อกธม |
| army | procession | 8.8–14.6 | ราว 2320→2327 | – | "ทัพสยามพักที่สระน้ำคู่" / "ทัพไปตีเขมร ใช้น้ำสระนี้ถือน้ำพิพัฒน์สัตยา" (v3: shortened to one line for [local]) | war elephants and spearmen march down from the north-west; the elephants halt at the ponds and drink; tents go up |
| village | build | 14.6–20.4 | ราว 2431→2468 | – | "ชุมชนรอบสระแก้ว" / "ยกเป็นกิ่งอำเภอสระแก้ว ขึ้นกับเมืองกบินทร์บุรี" | ox carts come in; houses go up; the wat's hall rises; callout วัดสระแก้ว |
| rail | arrive | 20.4–26.4 | **2469** | **2469 ≥ 1 s** | "รถไฟมาถึงสระแก้ว" / "8 พ.ย. 2469 เปิดทางรถไฟถึงอรัญประเทศ" | the track is laid; the first steam train pulls into the station; the crowd on the platform; callout สถานีสระแก้ว |
| grow | grow | 26.4–35.0 | 2470→2535 | – | "เมืองโตตามทางรถไฟ" / "ยกเป็นอำเภอ แล้วเปิดค่ายพักพิงผู้หนีภัยสงครามจากกัมพูชา" | wide shot 165→190: the town spreads along the line and Route 33; a second train; callout ป่าปางสีดา มรดกโลก |
| province | celebrate | 35.0–40.4 | **2536** | **2536 ≥ 1 s** | "สระแก้วเป็นจังหวัดที่ 74" / "1 ธ.ค. 2536 แยกออกจากปราจีนบุรี" | the flag goes up on the square, a crowd, bunting, the new hall |
| market | trade | 40.4–46.8 | 2537→2561 | – | "ค้าขายที่ตลาดโรงเกลือ" / "รถเข็นขนสินค้าผ่านด่านบ้านคลองลึก" | pushcarts shuttle between the border gate and the sheds; shoppers; callout ตลาดโรงเกลือ |
| ponds | procession | 46.8–53.6 | 2562→2568 | – | "สระน้ำคู่ที่มาของชื่อเมือง" / "ถือกันว่าเป็นสระน้ำศักดิ์สิทธิ์ ใจกลางเมืองสระแก้ว" | dusk: strollers round the ponds; the giant rises north of them, drinks and trumpets (callback); callout สระแก้ว สระขวัญ |
| today | today | 53.8–56.4 | 2569 | 2569 | finale "สระแก้ว" / "ชายแดนบูรพา อารยธรรมโบราณ" | close on Prasat Sdok Kok Thom lit at night |

Kinds: legend / build / procession / build / arrive / grow / celebrate / trade / procession / today. No two kinds repeat back
to back, two builds, the spectacle from 0 s. The clip ends close on the lit sanctuary, a callback to beat 2. The tagline is
from the provincial slogan ("ชายแดนเบื้องบูรพา … มากด้วยรอยอารยธรรมโบราณ"). The finale kicker reads "ราว พ.ศ. 1595 – 2569"
because the stele's year is disputed. `approxBefore` is 1926 CE, so every span before the railway reads ราว.
Facts with nothing to show: Aranyaprathet's founding as a เมือง (2393, under Rama III), the refugee years beyond the one sub
line, the Poipet link.

## v1 build (cloud, 24 Dec)
`src/cities/sakaeo/`, 100 m/unit, origin the ponds. No walled city (`noWall`, `noMoat`); the town's ground clears inside the
village beat (1892 CE). Houses from 1890; modern sprawl from 1927 with towers held back (`highRise` 1e9). คลองพระสะทึง is a
centreline. `boats` never come (1e9): there is no navigable river. The finale is `lanterns` over the town; the camera ends on
the sanctuary, away from them. Stills: `sakaeo_v1_contact.jpg`. Sound: `scripts/soundtrack_sakaeo.py`, −16.0 LUFS, the score
+1.0 LU over the effects, ambience −11.7 LU under the score.

Fixed on the stills and checks before handing them over:
- Two caption titles wrapped (891 and 852 px). They are now "ขอมสร้างปราสาทหินใหญ่" (769) and "ค้าขายที่ตลาดโรงเกลือ" (687).
- The grow sub named 2501 and 2522 while the counter ran past them in 0.27 s. The years are out of the sub.
- The market lay due south of the sanctuary (the real bearing is SW, 45° off). Both far places moved along their real
  bearings, the market between the railway and Route 33.
- The army, the carts and the first train started off-frame. Their paths are shortened (the column starts at the forest
  edge, the carts at the town's east side, the train ~1.6 km up the line) and the cameras lead them.
- The giant's top was declared at 2.8 of its units; the gilt finial is at 4.15. With the true height, the callback camera
  pulled back to 165 and swings in from the east, so the finial stays under the caption.
- The cover giant is 8.5× (legend scale), its trunk reaching the east pond.
- The rail and market shots looked through trees; both cameras are higher (44° and 46°).
- The end camera is closer (9–10 out, 21°), and the tower is 1.4× its true height so the sanctuary reads as big.

Notes for the owner:
- The stele's year is 1052 or 1053 by source, so the counter only passes ราว 1595.
- The army at the ponds is ราว 2323 (another local telling: 2325). It only passes on the counter.
- กิ่งอำเภอ 2452 has one source only; the counter only passes it.
- Held, sourced years: 2469 (the railway) and 2536 (the province).
- Rong Kluea's first year is unknown, so it is a span. The 2568 border conflict is left out.

## v2 (cloud, 24 Dec; lead's review of v1)
Stills: `sakaeo_v2_contact.jpg`. Soundtrack re-synthesised: −16.0 LUFS, score +1.0 LU over the effects, ambience −11.7 LU under.
- **Cover at legend scale.** The giant is 12× (its body ~41 units long, half the tile; ~50 to the finial). It stands
  north-west of the ponds at three-quarters to the camera, facing south-east, with its trunk in the east pond. It sits
  under the title and still sinks over 2.7–3.7 s. Frames 78–118 at scale 0.5: largest mean-luma step 4.8, minimum 55.5.
- **The grow sub.** The refugee-camp line is out; it did not match a counter at ~2505. The sub is now "ยกเป็นอำเภอสระแก้ว
  ถนนสุวรรณศรตัดผ่านเมือง", with no year. The counter's 2505 at 31 s is unsourced; it only passes (2470→2535 over 26.4–35 s).
  The camps are not on screen at all now: no beat covers 2522 with something to show, so the line is dropped rather than
  moved.
- **The prasat stays at the east edge on its real bearing** (drawn 94°, real 88°; the site is ~74 km from the ponds by its
  coordinates). Its historical park is now open ground 13.5 × 19.5 units, so the town grid stays well west of it. The
  finale camera looks down at 40° from the east, so the background is the park, not the town lights.
- **The callback reads as the legend returning.** The giant is the same 12× figure on the same meadow beside the ponds; the
  meadow is open ground, never built on. It rises over 1.2 s with a warm light on its howdah and flank and a soft pool of
  light at its feet. The camera comes from the south-west, so the giant and the ponds stand side by side, and the finial
  stays under the caption.

## Finale lanterns (28 Dec; owner via #136, engine/finale-culling merged)
The steep close end shot (dist 10, 40° down) never showed the sky, so the last camera key now drops to 12° with fov 40 and
dist 15 (55.6→60 s, eased; check_story passes). `finaleAt` [26, -2] puts the lanterns over the historical park ~20 units
west of the prasat, behind it from the closing camera; `finaleSpread` 0.55 keeps them in the park and the frame. They read
as many small lanterns rising behind the prasat, none over it or near the lens. Stills (56.0, 58.0, 59.5 s):
`sakaeo_finale_lanterns.jpg`.
