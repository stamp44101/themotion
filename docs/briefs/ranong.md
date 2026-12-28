# Ranong (ระนอง, เมืองแร่ดีบุก ฝนแปดแดดสี่): brief

Research, map and build by cloud alone, 24 Dec 2569, in one session on branch `claude/ranong`: `ranong_research.md` (sources
and what is disputed) and `ranong_onep/` (OSM pins and the map; README there). Free web search and the free Overpass mirror
only; no paid tools.

**The owner delegated every gate** (style frames, storyline, contact-sheet picks) through the lead session. Cloud took its
own recommendation at each one and records it here; nothing was asked of the owner.

## Cover: a giant Hokkien tin miner panning ore (cloud's pick, delegated)
A low-poly labourer at legend scale (×52: ~73 units tall, most of the tile's height on screen) stands in the valley south of
the town in a loose white shirt, indigo trousers rolled to the knee, a conical bamboo hat pushed back and a queue, and swirls a
wide wooden tin pan (ดูหลัก/dulang) at his hips; water slops over its rim. He sinks into the valley at 3.2–4.4 s (scale and
height eased over 1.2 s, never in one frame) as the camera leaves for the creek valley.
- **Why the miner, not Khaw Soo Cheang or an ingot.** Tin made Ranong: the town's name is told as แร่นอง ("ore in
  abundance"), the Khaw family rose on the tin concession, and the province's own nickname is the tin town's. A giant portrait of
  Khaw Soo Cheang would put a real man's face at legend scale (and no portrait reliable enough to model exists); a giant
  ingot is static. The panning labourer is the anonymous Hokkien miner the whole story rests on. BIG (most of the tile),
  IDENTITY (tin, the Chinese town), MOVING (the pan swirls ~3.5 times a second, the body sways), SURPRISING (a man taller
  than the hills).
- **Rejected:** a giant Khaw Soo Cheang (a real person's likeness, no portrait); a tin ingot (no motion); a giant hot
  spring (the spring is the payoff's place, not the town's origin).
- **Callback:** at 51.4–53 s he rises again (×9, ~13 tall) on the crown of เขาน้ำร้อน above the hot spring's steam, at dusk
  in the rain, swirling his pan; callout "ดีบุกสร้างเมืองระนอง" (53.2–55.6 s). The clip ends close on him under the end card.

## Map in one paragraph
350 m/unit, origin the city pillar (ศาลหลักเมืองระนอง, OSM way 1424557213), tile x −80..24, z −28..76 (36 km square). The
town lies in the valley of the creek (OSM waterways 109913464 + 109913379) that runs from the hills east past the hot spring
(รักษะวาริน, OSM node 1173289903) and the pillar to the Kra Buri estuary's channels south-west of the town. ถนนเรืองราษฎร์
from OSM (ways 1026588357, 110291983, 1217572180, 1177924042, 1148150069); the palace hill (พระราชวังรัตนรังสรรค์, way
761933868) east of it, the governor's residence (way 1582227713) on it, the Khaw tomb (way 1446412527) on its hill to the
north-west. The fishing port at ปากน้ำ (way 1546773966) on a narrow channel 14 units west; the customs pier (node 4778098456)
north-west; Kawthaung (node 301202792) across the estuary at ~283°, 10 km, on its real bearing. เกาะช้าง and เกาะพยาม's pier
(node 775508788) at the south-west edge, true scale. The sea and its 23 islands are the OSM coastline cut to the tile with
the river areas of the Kra Buri (relation 228111) and its creeks unioned in. Roads: ทล.4 (south of z 38.7 an estimate off the
map), the port road and the customs road from OSM, routed off the landmark hills. Peaks from OSM summits drawn ×3.75 like
Trat's: เขานมสาว (1,007 m, pulled 1.3 units in from the tile's east edge) and Khao Nom Sao (898 m) are the big ones; เขาน้ำร้อน,
เขาจอมแหลม, เขาสามแหลม, เขาหินช้าง (364 m), เขาเมืองสูง, เขาปากน้ำ and เกาะช้าง's summits at estimated heights where OSM gives no
`ele`.

## Years for the screen
| fact | status | use |
|---|---|---|
| Khaw Soo Cheang wins Ranong's tin-royalty concession | **2387 (1844)** (ranongtravelguide, th.wikipedia "คอซู้เจียง") | **held 2387** (6.2 s), named in the sub |
| He becomes governor (พระรัตนเศรษฐี) | **disputed: 2397 (1854) or 2405 (1862)** in different accounts | counter runs ราว 2394 → 2402 (~0.7 s a year), **not held**; sub reads "ราว พ.ศ. 2397" |
| The tin town: shophouses on ถนนเรืองราษฎร์, ingots down to the boats | 1860s–80s, a period | counter runs ราว 2403 → 2431, no year named |
| Rama V in Ranong, stays at the pavilion named รัตนรังสรรค์ | **23–26 เม.ย. 2433 (1890)** | **held 2433**, the day named in the sub |
| Khaw Soo Cheang dies; tomb built | 2425 (1882); tomb 2426 (1883) | the tomb stands from 1883 (the counter crosses it in the trade beat); not captioned |
| Hot spring named รักษะวาริน by the Princess Mother | **2510 (1967)**, Thai news snippets only (single source); ~65 °C | **held 2510**; sub says "ราว 65 องศา" |
| The town grows into a fishing port; longtails to Kawthaung | 1968–96, a period; the fishing port's opening year is unsourced | counter runs ราว 2511 → 2539, no year named |
| UNESCO Ranong Biosphere Reserve | **2540 (1997)** | **held 2540**, named in the sub |
| Rain: ฝนแปดแดดสี่ | Ranong station normal 4,183 mm/yr (TMD 1991–2020); "wettest province" is shared with Trat, not claimed | sub says "กว่า 4,000 มม."; the counter runs ราว 2541 → 2568 |

**The counter reads ราว on every year that is not a held, sourced date** (a per-frame getter: `approxBefore` is 0 inside the
held beats and today, 1e9 elsewhere), so the cover, the governor, the tin town, the growth and the rain read "ราว พ.ศ.".

**Approximate or disputed (tell the owner):** the governorship year (2397 vs 2405); Khaw Soo Cheang's arrival in Siam (1810,
1822 or 1844 in different accounts; not shown); the hot spring's naming year (single source); the 65 °C figure (round);
the etymology แร่นอง (a folk account); ทล.4 south of z 38.7 and the heights of unnamed hills. **Left out:** the 2547 tsunami
(living memory, storyline §3.6a) and WWII at Victoria Point (date disputed, off the tile's story).

## Storyline worksheet (§7 v2, cloud's pick)
- **Hero at frame 0:** the giant miner, centred, swirling the pan (actor `giant-miner`).
- **Callback ≥ 40%:** the giant again on เขาน้ำร้อน at 51.4 s (actor `giant-callback`).
- **Motion through 3–17 s:** miners walking the creek trail and digging (3.6–9 s), the governor's procession (9.8–15.2 s),
  coolies carrying ingots (16–21 s).
- **Spectacle by 12 s:** the governor's procession (kind `procession`) from 9.5 s.
- **Grow shot:** 33.7–41.4 s at distance 165→150, the town spreading and the port filling.
- **The counter lands on today** (2569) at 54.6–56.8 s and holds ≥ 1 s.
- **Ends close on something big:** the giant on the hill in the rain at dusk, distance 46–50, under the end card.

| # | id | kind (verb) | s | counter | caption |
|---|---|---|---|---|---|
| 0 | hero | legend | 0–3.0 | ราว 2379–2384 | (title card) เมืองแร่ดีบุก ฝนแปดแดดสี่ |
| 1 | mines | arrive | 3.0–9.2 | **2387 held** | คอซู้เจียงประมูลอากรดีบุก / พ.ศ. 2387 คนจีนฮกเกี้ยนมาขุดแร่ที่ระนอง |
| 2 | governor | procession | 9.5–15.4 | ราว 2394–2402 | คอซู้เจียงเป็นเจ้าเมือง / ราว พ.ศ. 2397 เป็นพระรัตนเศรษฐี เจ้าเมืองระนอง |
| 3 | trade | trade | 15.7–21.4 | ราว 2403–2431 | ห้องแถวจีนเรืองราษฎร์ / เมืองแร่รุ่งเรือง ขนดีบุกลงเรือออกทะเล |
| 4 | royal | arrive | 21.7–27.6 | **2433 held** | รัชกาลที่ 5 เสด็จระนอง / 23 เม.ย. 2433 ประทับพลับพลารัตนรังสรรค์ |
| 5 | spring | discover | 27.9–33.4 | **2510 held** | บ่อน้ำร้อนรักษะวาริน / น้ำแร่ร้อนราว 65 องศา ได้ชื่อพระราชทาน พ.ศ. 2510 |
| 6 | grow | grow | 33.7–41.4 | ราว 2511–2539 | ระนองโตเป็นเมืองท่าประมง / เรือประมงเต็มสะพานปลา หางยาวข้ามไปเกาะสอง |
| 7 | mangrove | discover | 41.7–46.9 | **2540 held** | ป่าชายเลนระนอง / พ.ศ. 2540 ยูเนสโกประกาศเขตสงวนชีวมณฑล |
| 8 | rain | celebrate | 47.2–54.4 | ราว 2541–2568 | เมืองฝนแปดแดดสี่ / ฝนตกปีละกว่า 4,000 มม. เรือประมงออกทะเลยามค่ำ |
| 9 | today | today | 54.6–56.8 | 2568–2569 | (end card) ธารน้ำแร่ บ่อแร่ดีบุก |

## v1 build notes
- **No engine finale.** The engine's fireworks burst over the town at y 16–26, right in the lens of the close end shot on the
  giant (and a luma jump for check_render). `layout.finale` is set to a value the engine does not draw (city data only, no
  engine change); the end's spectacle is the rain, the lit trawlers and the giant.
- **Rain** is the engine's streak overlay (`rain: [[47.5, 56.5]]`, fades in over 0.8 s); the sky darkens toward a wet dusk
  inside the rain beat only (1998–2025.5), so light never snaps across a counter jump.
- **Water stays matte:** the sea is `FlatWater` (roughness ≥ 0.5); the trawlers' lamps are self-lit `meshBasicMaterial`.
- **Nothing on open water** but boats and the two piers (customs and Kawthaung jetties are decks on posts); the mangrove trees
  are scanned onto land cells at the water's edge; bathers and umbrellas stand on the spring's bank.
- **Sound:** `scripts/soundtrack_ranong.py`, -16 LUFS; score +2.8 LU over the effects, ambience -8.6 LU under the score.
  A plucked-zither line (the Hokkien colour) with ranat, khlui, pi and klong; every appearance has a sound (pan slosh, picks,
  procession drums, post knocks, ingot clinks, spring bubbles, longtails, crabs' clicks, rain drops, far thunder).

## v2 (the lead's review of v1, PR #116)
- **The tin rush reads now (4–9 s).** Nine open-pit terraces of red-ochre earth step down the slope south of the creek
  (grown in turn on the beat), six tailings heaps, a plank flume on trestles with water in it running from a turning water
  wheel at its head down to the creek bank, 16 miners walking the trail with poles and baskets and then digging on the
  terraces, 7 panners on the bank, 5 porters carrying ore back down toward the town. The camera pulls out from 20→16 to
  30→26 so the whole working shows.
- **The governorship (9.5–15 s)** shows the residence compound rising at the beat's start, a red banner going up the pole in
  its court as the procession arrives, and the first shophouses already standing along ถนนเรืองราษฎร์ (the row now starts in
  2390 and fills to 2424). A jetty at the creek landing from 2390. Camera 15→12 became 24→21.
- **Trade and royal** camera pulled out (22→20, 19→16); 12 coolies instead of 8.
- **54 s (no caption):** the counter runs 2541→2568 linearly through the rain beat (~0.26 s a year), so 2567 shows for
  about a quarter of a second before today; nothing is held there.
- Sound: the flume's water, a creak per turn of the wheel, the porters' steps, the flag rope. Score +3.0 LU over the effects,
  ambience −8.9 LU under, −16.0 LUFS.
- Stills of the early half: `ranong_v2_early.jpg` (5.3, 8.3, 11.0, 14.0, 18.7, 23.3 s).
