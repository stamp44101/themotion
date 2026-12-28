# Ang Thong (อ่างทอง, ถิ่นฐานทำกลอง ริมเจ้าพระยา): brief

Research and map by cloud alone (no [gemini] / [local] pass), 24 Dec 2569, with free web search and fetch only. Details are in
`angthong_research.md`. Map pull: `angthong_onep/` (OSM Overpass JSON and README; no ONEP layer yet, so [local] should trace
the footprint and pin the drum village).

**The lead delegated every gate of this city to cloud** (owner's standing delegation). The cover pick, storyline v1 and the v1
stills pass below are cloud's own calls, made without stopping for approval.

## Cover: the giant drum (cloud's pick)
- **A. กลองยักษ์ (picked).** A giant red-lacquered drum (legend scale, ~16 units across the tile) rolls in over the golden rice
  plain. A beater strikes it twice (1.7 s, 2.35 s); each strike sends a ring out over the fields and shakes the hide. It
  sinks into the ground over 2.7–3.7 s, before the first close shot. Identity: the province's slogan opens with "ถิ่นฐานทำกลอง",
  and บ้านเอกราช (อ.ป่าโมก) is the drum-making village of the central plains. It comes back at the payoff as the festival drum
  among the drum shells. Sound: the drum is the strongest hook in the series (a boom at frame 0).
- **B. นายดอก / นายทองแก้ว (บางระจัน).** Rejected: Bang Rachan is in Sing Buri, off the tile, and the heroes would need their
  own beat.
- **C. อ่างทองคำ (the golden bowl in the name).** Rejected: static and silent. It stays as a sub line in the rice beat.

## Map in one paragraph
The town is on the **west bank of the Chao Phraya** at บางแก้ว. The city pillar is the origin; ศาลากลาง stands just SE and
วัดไชยสงคราม just S. The **แม่น้ำน้อย** runs parallel ~9 km to the west, past **วิเศษไชยชาญ**, the old seat before the move.
**วัดม่วง** (the great seated Buddha) stands between the two rivers, NW of the old Wiset town. **วัดขุนอินทประมูล** (the
brick reclining image) lies 6 km NNW. **วัดป่าโมก** (the reclining image that was hauled back from the eroding bank) and the
drum village are 12 km S near Pa Mok. The **Khun Rong Palat Chu monument** (14.5539 N, 100.3644 E) is drawn at
บ้านบางจัก on the Noi. Routes 309 (along the river), 3195 (west across to Wiset), 32 (ถนนสายเอเชีย, east of town) and 33 cross
the plain. The tile is 22.4 × 22.4 km at 200 m/unit, origin the pillar, x = east and z = south. Every place is on the tile:
there are no far places.

Drawing liberties (all in `places.ts` with comments):
- Wat Muang's image is drawn ~20× life (10.5 units ≈ 2.1 km), so that a 92 m statue reads on a 22 km tile. Its base is
  moved 360 m north of OSM so it clears ถนน 3195.
- The Pa Mok image is hauled 400 m in the clip. The sources say ~150–168 m (the old viharn to the new one).
- The Khun In image is enlarged (scale 4.6) so the grow beat's callout has something to point at.
- The drum village is not in OSM. It is drawn west of Pa Mok on the Route 33 side (approximate; [local] to pin).
- The town ribbon (`urbanBox` x −22..26) stands for the continuous settlement along the Chao Phraya, Route 309 and Route 32.
- The new Pa Mok viharn gets its roof at the end of the beat, so the image is seen arriving.
- The tile is square: the engine's ground is a square of the tile's width. It runs 2 km past Pa Mok to the south and 7 km
  east of Route 32 over the plain.

## Years for the screen
| fact | status | use |
|---|---|---|
| วิเศษไชยชาญ first named in the royal chronicle (Naresuan's campaigns) | **ยืนยัน 2127** (th.wiki อำเภอวิเศษชัยชาญ; จังหวัดอ่างทอง) | **held 2127 ≥ 1 s**, named in the sub |
| วัดป่าโมก: the reclining image hauled away from the eroding bank | **ขัดแย้ง**: 2269 in some sources; the king (ท้ายสระ or บรมโกศ) differs by source | counter runs 2263→2275, sub says "สมัยอยุธยาตอนปลาย", no year named |
| ขุนรองปลัดชู and the อาทมาต volunteers of Wiset Chai Chan fight the Burmese at Wa Khao (Tha Wa Khao) | **ราว 2302**; 400 men or "5,000" by chronicle version (**ขัดแย้ง**) | counter runs 2298→2305, no year and no number named |
| The town moves from the Noi to บางแก้ว on the Chao Phraya | **ไม่ทราบปี**: after Rama II's 2356 attempt to dam the Noi; "สมัยรัชกาลที่ 2–3" | counter runs 2356→2368, no year named |
| Rice barges down the Chao Phraya; "อ่างทอง" (golden bowl) for the yellow fields | span ~2400–2460; the name origin has **three theories** | counter runs 2403→2458, the sub names the image, not a theory |
| The town grows: bridges, ถนนสายเอเชีย, the riverside market | span 2460s–2530 | grow beat 2459→2530 |
| วัดม่วง great seated Buddha (ปางมารวิชัย) | **ราว 2533–2551** (travel sources); height **92 m or 95 m** (**ขัดแย้ง**) | counter runs 2533→2551, the sub says "สูงราว 92 เมตร" |
| หมู่บ้านทำกลองเอกราช, drums for temples across the country; the drum festival | festival start **ราว 2555** (news) | counter runs 2552→2568, no start year named |
| today | 2569 | held at the end |

Excluded: the 2554 flood (within living memory; nothing to build); the San Chao Rong Thong / 2420 province claim (unverified);
Khun In as "the longest reclining image in Thailand" (disputed, not said).

## Worksheet (storyline §5, v2)
```
Hero (0-3 s): the giant drum rolls in and is struck      BIG ✓  IDENTITY ✓  MOVING ✓  SURPRISING ✓
Hero sound: rolling rumble, two deep booms with a hide buzz, a ring sweep
Open loop: why a drum? -> the drum village festival, 45.4-53.4 s
First event (3-9 s, people): boats on the Noi; Wiset Chai Chan's houses go up
Spectacle (by 12 s): a gilt reclining image hauled on rollers by two rope teams, the old viharn tilting into the river
Middle beats, one verb each: fight (Palat Chu's volunteers) / arrive (carts, ferry: the move to Bang Kaeo) / trade (rice barges) / build (Wat Muang's image rises)
Grow shot (31.8-39.6 s, 2459-2530 at distance 165-190): the town spreads along the Chao Phraya; bridges, Route 32
Payoff (45.4-53.4 s, people + hero back): drummers and a crowd round the festival drum among the drum shells
Tagline: ถิ่นฐานทำกลอง เมืองสองพระนอน
Facts with nothing to show (sub lines only): the golden-bowl name; the volunteers' hometown; the shallowing Noi
```
v2 rules: 1. Start small: at the cover the tile is rice plain with tree lines and villages; the town's houses start at 2364.
2. The middle beats stand at the old town (Wiset), at the new town (the move, the rice landing) and at its edge (Wat Muang).
3. There are no far places (every place is on the tile). 4. Wide shots come back: the cover (~400), the grow beat (165–190),
the landing (~380), all from the south. 5. The landing is the whole tile at night from the cover's side. 6. The grow beat is
7.8 s at 165–190.

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title อ่างทอง / "ถิ่นฐานทำกลอง ริมเจ้าพระยา" | the giant drum rolls in over the rice and is struck twice; rings sweep the plain |
| wiset | arrive | 3.0–8.6 | **2127** | **2127 ≥ 1 s** | "วิเศษไชยชาญริมแม่น้ำน้อย" / "พงศาวดารกล่าวถึงครั้งแรก พ.ศ. 2127" | boats on the Noi; houses, a chedi and a viharn rise on the bank; callout เมืองวิเศษไชยชาญ |
| pamok | procession | 8.6–14.4 | 2263→2275 | – | "ชะลอพระนอนหนีตลิ่งพัง" / "พระนอนวัดป่าโมก สมัยอยุธยาตอนปลาย" | two rope teams haul the gilt reclining image on rollers inland; the old viharn tilts at the bank |
| palatchu | fight | 14.4–20.2 | 2298→2305 | – | "กองอาทมาตออกสู้พม่า" / "ขุนรองปลัดชู ชาววิเศษไชยชาญ" | pairs sparring with swords, then the column marches out behind its leader |
| move | arrive | 20.2–26.0 | 2356→2368 | – | "ย้ายเมืองมาริมเจ้าพระยา" / "แม่น้ำน้อยตื้นเขิน ตั้งเมืองอ่างทองที่บางแก้ว" | ox carts east along the track, a ferry across, settlers at Bang Kaeo; the town's first houses; callout บางแก้ว |
| rice | trade | 26.0–31.8 | 2403→2458 | – | "เรือข้าวล่องเจ้าพระยา" / "ท้องทุ่งเหลืองอร่ามดั่งอ่างทองคำ" | rice barges in a line down the river; porters carry sacks to the store at the landing |
| grow | grow | 31.8–39.6 | 2459→2530 | – | "อ่างทองโตริมเจ้าพระยา" / "สะพานข้ามแม่น้ำ ถนนสายเอเชีย ตลาดริมน้ำ" | wide: roads, bridges, the town ribbon along the river; callout วัดขุนอินทประมูล |
| buddha | build | 39.6–45.4 | 2533→2551 | – | "สร้างพระใหญ่วัดม่วง" / "ปางมารวิชัย สูงราว 92 เมตร" | the seated image rises in grey concrete inside scaffolding under a crane, then turns gilt |
| fair | celebrate | 45.4–53.4 | 2552→2568 | – | "จังหวะกลอง จังหวะโลก" / "หมู่บ้านทำกลองเอกราช อำเภอป่าโมก" | the drum village: shells drying, drummers round the festival drum, the crowd (callback) |
| today | today | 53.6–56.4 | 2569 | 2569 | finale "อ่างทอง" / "ถิ่นฐานทำกลอง เมืองสองพระนอน" | (v2) close on Wat Muang's great image at night, a drum troupe, pilgrims and stalls tiny at its feet |

Kinds: legend / arrive / procession / fight / arrive / trade / grow / build / celebrate / today. No two kinds repeat back to
back, and the spectacle comes by 12 s. The clip ends on something big: the 92 m image, then the whole tile full of town at
night. Tagline: from the province slogan and the two reclining images. Finale kicker "พ.ศ. 2127 – 2569" (both exact).

## v1 build (cloud, 24 Dec)
`src/cities/angthong/`, 200 m/unit, origin the city pillar. No walled city (`noWall`, `noMoat`). The rivers are traced as
centrelines from OSM (Chao Phraya, Noi, Khlong Bang Kaeo). Houses from 2364 (`houses.built` [1821, 140]). Modern sprawl from
1925 (`urban.rate` 0.6, `urbanBox` x −22..26), towers held back (`highRise` 1e9). Roads open on their real decades: 309N 1940,
309S 1942, 3195 1955, 32 1962, 33 1965. The rice plain is open from the start (a grid of `clearings` away from the rivers and
villages), so the cover reads golden and green, not forest. Stills: `angthong_v1_contact.jpg` (v2: `angthong_v2_contact.jpg`). Sound:
`scripts/soundtrack_angthong.py`: −16 LUFS, the score +0.8 LU over the effects, ambience −10.5 LU under the score.

Fixed on the stills before handing them over:
- The cover showed forest, and the drum was too far for the title. The plain is now open rice with tree lines along the rivers
  and clumps round the villages. The camera sits ~400 out with the whole tile under the title.
- The Pa Mok close shot looked off the tile's south edge into the void. The tile now runs 2 km past Pa Mok and the camera
  looks south-west over land.
- The engine's ground is a square of the tile's width, so a non-square tile left bare strips at the edges. The tile is
  square now (x −64..48, z −38..74).
- Callouts and actors out of frame, cars on water and roads through sites were fixed in city data. See
  `angthong_research.md` §Layout audit.
- Wiset's town sat off the frame's right edge behind riverside trees. The shot now runs SW→NE, so the boats on the
  Noi (near) and the town (far) line up along the camera's depth. The bank is cleared, and the drill field at Bang Chak is
  cleared too.
- The landing was a close shot of the Buddha. It is now the whole tile from the cover's side (standard v2 rule 5).

Notes for the owner:
- 2127 (Wiset first named) is the one held year. Pa Mok, Palat Chu, the move and Wat Muang only pass on the counter.
- Disputed: the Pa Mok haul (2269 or not, which king); Palat Chu's numbers (400 or 5,000) and year (~2302); the move to Bang
  Kaeo (no year at all); Wat Muang's height (92 or 95 m) and years (from travel sources); the name's origin (three theories);
  the drum festival's start (~2555).
- Drawn larger than life: Wat Muang's image (~20×), the Pa Mok haul distance, the Khun In image.

## v2 (cloud, 24 Dec; lead's review of v1)
- **"ราว" on every approximate year.** Only 2127 (held, 3.0–8.6 s) and 2569 read exact. Pa Mok, Palat Chu, the move, the
  rice era, the grow shot, Wat Muang (2533–2551) and the festival all read "ราว พ.ศ." and keep moving.
  - The engine has only `approxBefore`, which cannot leave an exact year *before* approximate ones, and it has no per-beat
    flag. So the city's story wraps `yearAt` to remember the last year it gave, and `approxBefore` is a getter that returns
    −1e9 at the exact years and 1e9 elsewhere (`index.ts`, `exactYear`).
  - It relies on the Overlay calling `story.yearAt(t)` just before it reads `approxBefore`. A per-beat `approx` flag in
    the engine would be cleaner (proposed to the lead).
- **Palat Chu is one beat** (fight, 14.4–20.2 s, one caption). The volunteers drill at Bang Chak, then march out behind
  ขุนรองปลัดชู. The 16.8 s and 18.7 s stills are its two halves.
- **The ending is close on Wat Muang's great seated image at night** (distance 46–50, elevation 24, from the east, which
  it faces), with the end card in the sky above its head. A drum troupe of five (the cover's drum, one last time), 30
  pilgrims and 10 stalls with lanterns stand tiny at its feet. They rise over 53.4–54.6 s, before the last 4 s, and the
  stalls are in the occupancy map. The v1 whole-tile landing (standard v2 rule 5) gave way to the lead's "end on something
  big": the tile's growth already shows at the grow shot and in the dusk pull-in.
- **Luma.** The gilt is matte: roughness 0.55–0.65, metalness ≤ 0.12, floodlight emission halved. The cover's sink and
  camera move measured a max mean-luma step of 4.96 over frames 75–130 (scale 0.25); the move into the finale and the night
  fall measured 3.67 over frames 1590–1799 (at 55.4 s, as the dusk falls). Both are well under 8.
- **The cover drum is at legend scale:** radius 30 (a 60-unit face on the 112-unit tile), centred under the title, its top
  below the caption line. It sinks over 2.55–3.55 s; the camera starts moving at 3.0 s. The strike rings are scaled to it.
- Wat Muang: the counter reads ราว through 2533–2551. The image rises over 2533–2548 and is gilt by 2551, inside the beat's
  own years.

## [local]'s pre-render note (28 Dec)
- 29.0 s, the rice barges: the hulls (0.9 wide, 2.8 long, 0.18 off the centreline) were wider than the river on the bend, so
  the banks cut them and only their dark rims showed above the water. They now ride the centreline at scale 0.9 (0.6 wide,
  1.9 long, inside the 0.85 of open channel between the banks), sit on the water (y 0.1, the water's top), and have a plank
  deck and the arched rattan roof (its half-cylinder was facing down). Stills: `angthong_fix/rice_840.png`, `rice_870.png`,
  `rice_915.png`.
- Lead's follow-up (same still): Wat Chai Songkhram's viharn, drawn at the OSM pin 1.0 from the Chao Phraya's centreline,
  straddled the bank strip and reached into the water. It is now drawn at `CHAI_SONGKHRAM_SITE` [-4.31, 7.84], 0.9 inland
  square off the river (~180 m, a drawing liberty); its clearing and site moved with it. The pin itself (geo audit) is unchanged.
- Finale lanterns (owner via #136, engine `finaleAt`/`finaleSpread` merged from `engine/finale-culling`): the closing
  camera looks at Wat Muang from the east (az 76 to 66), so the lanterns rise from 20 units west-south-west of the image
  (`finaleAt` [-58.7, -7.7]) at spread 0.8: a field of small lanterns over the town behind the Buddha and the title, none
  on the statue or near the lens. Luma 1640-1720: max step 3.63. Stills: `angthong_fix/finale_1680/1740/1785.png`.
- Wat Muang's great Buddha ([local], comment 8142762906): the arms are now connected chains (`Seg`, a capsule between two
  points): shoulder sunk in the torso, elbow, wrist. The pose is ปางมารวิชัย the right way round (the image faces +z, so
  its right is -x): the right hand over the right knee, fingers to the earth; the left hand palm up in the lap. The sash
  is one band from the left shoulder to the right of the waist, laid on the chest's curve (`SASH`). Close stills:
  `angthong_fix/buddha_1320_close.jpg` (44 s, concrete), `buddha_1740_close.jpg` (58 s, gilt).

## The middle, 10-20 s (owner via [local] comment 8146755445: "the middle is too empty")
Kept: the cover, story, captions, years, beat times, soundtrack, finale and the fixed Buddha. City data only.
- **Pa Mok, 10-14 s.** The image is 3.0 long (was 1.3) and 0.9 deep, a drawing liberty like the rest of the haul. The
  haul's drawn ends sit 0.45 inland of the pins so the bigger image stays on the bank. Forty haulers (4 ropes x 10, was
  2 x 10), monks and villagers watching, the old viharn wall and the eroded earth behind, and Wat Pa Mok's chedi and the
  bank's trees round it. The camera arrives by 10.3 s, 13.5 to 12.5 out. It looks from inland across the haul (az -8 to
  -40), so the image shows its full length, the crowd and ropes fill the foreground, and the river sits behind.
- **Palat Chu, 15-19.4 s.**
  - Men stream to the muster across the plain as the camera crosses from Pa Mok (15 s).
  - The drill is 16 pairs (was 7), then 48 men in three files behind Khun Rong Palat Chu's banner (was 24).
  - The Burmese line: 33 men in indigo with white headcloths and shields, plus a war elephant. They march in from the
    side of the frame (from the west, below the caption), turn to face the column 8.2 down the march, and give ground
    as it charges home (18.8-19.5 s).
  - The camera is closer (15 to 18 out) and swings from az -160 to -138; a middle key at 17.5 s keeps both sides below
    the caption. A site on the battlefield keeps the nearby village's huts off it.
- **The move, from 20.2 s.** It opens on the carts: the camera arrives on the convoy at 21.0 s (was 21.8), the carts
  are in frame from 20.6 s (actor), and the families walk beside them with their loads. 19.4-20.6 s is the camera's
  crossing from the battlefield (44 units; a faster one lurches past 700).
- Camera azimuths are kept on the short way round (Palat Chu written as -160/-138, not 200/222): a 240-322 degree swing
  had tripped the lurch check.
- Strip: `angthong_mid_strip.jpg` (one still a second over 10-20 s).

### Lead's framing review of the middle (Palat Chu and the crossing)
- **The muster, 15 s.** The drill men walk in from both sides of the frame to their places round Khun Rong's banner
  (14.4-15.6 s), then spar. Khun Rong stands with the banner at the field's north edge until the column forms. The camera
  is on the muster by 15.0 s (d 14.5, az -155). To get there it leaves Pa Mok at 13.0 s (was 13.6); a later departure
  lurches past 700. The crossing rises (lift 2.0): low and fast, it swept off a village onto bright paddies and the light
  stepped 8.2 a frame at 14.0 s; the wider view spreads it (max 5.2).
- **The column, 17 s.** Four files of 12, 0.32 apart (was three of 16, 0.36), so the column is short and deep and fits
  one close frame with the Burmese. The drill men walk to the column's tail and shrink into it there. Their old fade
  squashed them in y and left flat discs on the field.
- **Both lines, 18-19.4 s.**
  - The Burmese ranks are 0.3 apart, 0.36 deep, with the elephant on their west flank (was behind the line).
  - They come in from the right edge (k 0.42-0.64), never through the caption band.
  - The camera (az -168, el 33, d 20 to 18.5) was fitted per key so every man of both lines sits at screen x
    115-995, y 740-1860. The Thai files are low and left, the Burmese line and elephant above and right.
- **The crossing, 19.4-21 s.**
  - The migration is already under way on a field path east of the Noi (it runs ~2 west of the path), from
    (-44, 23) south-east to the cart track: seven family groups of six and two ox-carts, from 19.8 s.
  - The path runs slightly camera-side of the crossing's line, so one to three groups are in frame at every moment.
    The `migrants` actor follows whichever group the camera is over.
  - The crossing now has no lift (it rose to ~30 out; now ~20).
- Strip: `angthong_mid_strip2.jpg` (14.5-21 s, two stills a second).

### [local]'s review of 4e43213 (PR #112 comment 8151139457): three short spots
The reclining Buddha and its haulers (10-13 s) and the two armies (18-19.5 s) are kept exactly as they were.
- **14.0-14.5 s, the crossing to Wiset Chai Chan.**
  - The muster path now starts at the villages east of the crossing ((-17.6, 52.6), on the camera's line at 13.75 s).
  - It runs through a village of stilt houses with trees round them. Houses and trees stand beside the path, off
    every later road and river, and are registered in the occupancy map as farm footprints.
  - It crosses the Noi on a bamboo footbridge at (-46.26, 22.84), where it meets the river's centreline, and ends
    at the field.
  - 52 men walk it in twos, ~1.5 apart, with a banner bearer ahead of them (0.8 a second). They fade into the
    crowd at the path's end, and are all gone by 17 s, when the camera has left the path.
  - Houses and men sit below the caption on the camera's line. Further up the frame the path recedes behind the
    caption as landscape. The last men fade at the path's end by 16.4 s, before they would stand behind the caption.
- **16.5-17.5 s, drill to files.**
  - The drill men no longer walk off to the column's tail. Each walks straight to his own place in the files.
  - The north row moves first, and row r fills ranks 6-2r and 7-2r, so no one crosses anyone, and the field is
    empty before the head of the column reaches it.
  - Ranks 8-11 walk up from the camera's side (out of the bottom of the frame) just before the column forms, and
    stand behind the banner. Behind the muster point the column stands due north of it. The first leg's own line
    would run into the Noi.
  - The drill men spar with spears, lunging in and back, and each wears the look he has in the files, so nothing
    changes when he falls in. The sparring stops just before his row sets off.
  - Every man is full size on the ground in every frame. The old fade squashed the rear rank into the field.
  - Every figure in Palat Chu and the move stands at `terrainH`.
  - The 17.0 s key is wider (d 11 to 15.5, target 1.0 north) so all 12 ranks and the banner fit the frame. Jerk is
    within limits.
- **20.0-20.5 s, the start of the move.**
  - The camera is close and fast here and sees only ~6 units of the path at a time. So the convoy is 30 ox-carts
    two abreast across the dry field, ~1.2 apart, each with its family: two beside the cart, two behind.
  - Five to eight carts are in frame at every moment from 19.9 to 20.75 s.
  - Stilt houses and trees stand by the path (the same farm footprints, clear of roads and rivers).
- Light steps over the three spots: max 5.10 (frames 400-452), 1.24 (488-540), 5.03 (580-636). The camera from 18.0 s
  on is unchanged.
- Strip: `angthong_spots_strip.jpg` (the three spots at four stills a second, all from b2594c9).
- **Buffalo (lead's review of b2594c9).**
  - The black beasts in mid-frame at 20.27 s were the engine's `life.buffalo` herd at (-30, 10). The engine draws
    each one as an elephant at scale 0.45 (~3x the carts' oxen) and always at y = 0.
  - The three herds are now drawn by the city (`Herds`): same places, years and seeds, a water buffalo the size of
    the oxen (the carts' scale, 0.38), standing on `terrainH`. `life` is gone from the layout.
- **The old wat at Wat Muang, found while checking 20.4 s.**
  - The large red-roofed building in the convoy's path is Wat Muang's old viharn, at (-34.1, 1.9). The first
    migrants' path ran 0.5 from it, so the carts drove through it.
  - The path now bends round its north-east; the nearest cart or walker passes 1.37 from its centre.
  - Neither the viharn nor the old chedi (-34.5, -3.5) was covered by a site disc (each stands 2.6-2.8 off the
    one at +6.8). Both are now in `sites`, and the farms keep off the wat's grounds.
- Strip: `angthong_buffalo_strip.jpg` (19.9-20.8 s at four stills a second, from 6fbe10a). Light steps over frames
  580-636: max 4.92.
