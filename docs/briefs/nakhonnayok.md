# Nakhon Nayok (นครนายก, เมืองเชิงเขาใหญ่ ริมแม่น้ำนครนายก): brief

Research and map by cloud alone, 24 Dec 2569, using only free web search and fetch. There was no [gemini] or [local] pass and
no paid tools. The map pull is in `nakhonnayok_onep/` (OSM API extract and Nominatim pins; see its README). There is no ONEP
layer yet, so [local] should trace the real footprint.

**The lead delegated every gate of this city to cloud** (the owner's standing delegation). The cover pick, storyline v1 and
the v1 stills pass below are cloud's own calls, made without stopping for approval.

## Cover: a giant Khao Yai wild elephant (cloud's pick)
- **A. ช้างป่าเขาใหญ่ (picked).** A legend-scale wild bull elephant (COVER_S 10, ~1 km tall at 100 m/unit) walks out of the
  Khao Yai foothills on the north edge onto the plain over 0–2.8 s. It lifts its trunk and trumpets at 1.5–2.6 s, then sinks
  into the land over 2.7–3.7 s as the first beat starts. Why: it is big, it moves and it surprises. It ties to the
  province's slogan ("ภูเขางาม น้ำตกสวย รวยธรรมชาติ") and to Khao Yai, the first thing people know about Nakhon Nayok
  (Sarika, Nang Rong, the wild elephants on the park road).
  **Callback:** a smaller wild elephant walks to the reservoir's edge beside the lit dam at dusk (48–53 s). Its callout reads
  "ช้างป่าเขาใหญ่".
- **B. The farmer of the "นา-ยก" legend** (a giant ploughman with buffalo). Rejected because a farmer reads as ordinary at
  1 s, and the legend is undated and disputed.
- **C. A giant cadet saluting.** Rejected: the academy is an institution placed here in 2529, not the city's identity, and
  it already has two beats.

## Map in one paragraph
The town sits on the **north bank of the Nakhon Nayok river**, which comes out of the Khao Yai hills in the NE, bends at the
east edge and runs west through town. The origin is the ศาลหลักเมือง (14.20242, 101.21551), at 100 m/unit, with x east and
z south. The old town lies between the pillar and the river, with the market just SW. Route 33 (Suwannasorn) crosses
east–west north of the town. Route 305 (Rangsit–Nakhon Nayok) comes in from the SW. Route 3049 runs NE toward the hills and
the dam. The tile is 8 × 8 km. Three far places sit on the tile edges on their real bearings (≤ 30° off):
- **CRMA / เขาชะโงก** (really 10 km NNW, 14.2934, 101.1712) at the NW edge.
- **เขื่อนขุนด่านปราการชล** (really 16 km NE, 14.3077, 101.3206) in the NE corner.
- **เมืองโบราณดงละคร** (really 9 km SW, 14.1595, 101.1670) on the SW edge.

The real river course comes from OSM (`nn_town_osm.xml`). The upstream reach above the bend is compressed so that the
dam can sit on the tile.

Drawing liberties (all in `places.ts` with comments):
- The Khao Yai foothills are compressed onto the north edge. In reality they begin ~8 km north of town.
- The dam crest is drawn 1.8 km long (the real crest is 2.6 km, disputed below), so it fits in the corner. It is 4.2 units
  (420 m) tall, 4.5× too tall, so that it reads on a wide shot.
- The Dong Lakhon oval is drawn 700 × 600 m (the silpa figure) at its bearing, clipped to the tile edge.
- R3049 stops ~800 m short of the dam site so that no road runs through the dam.
- Taksin's column crosses the plain south of the river, west to east. The real route ran from Ayutthaya past บ้านนา toward
  Prachinburi; the exact track is unknown.

## Years for the screen
| fact | status | use |
|---|---|---|
| เมืองโบราณดงละคร: Dvaravati oval moat-and-bank town, 4 gates, ~700 × 600 m (silpa-mag) or 1.8 km perimeter | **ราว / ขัดแย้ง**: dated 6th–7th century in some sources and ~800s CE in others (en.wiki is inconsistent). No sourced year | counter 1333→1423, moving, ราว |
| The name: a king of Ayutthaya waived (ยก) the rice-field tax (ค่านา) to draw people back → "นา-ยก" | **ขัดแย้ง, no year**. Alternative theory: the town was put under the สมุหนายก. The legend is the common one (provincial site, th.wiki) | counter 1923→2013, moving, ราว; the sub says "ตำนาน" |
| พระยาตาก breaks out of Ayutthaya's siege and passes บ้านนา / นครนายก on the way east | **ขัดแย้ง by reckoning**: he left Wat Phichai on 3 Jan 2309 by the old reckoning (≈ 2310 by the new). ~500 men (Sujit Wongthes, Matichon) | counter 2308.6→2311, moving, no year named |
| Pallegoix: ~5,000 people, mostly Lao | 2382–2387 | inside the grow run, not named |
| มณฑลปราจีนบุรี 2437; first governor 2445; merged into Prachinburi 2486 (some say 2485); province re-created 9 May 2489 | sourced, but nothing to show | not on screen (a date with nothing to show) |
| Suwannasorn and Rangsit–Nakhon Nayok roads, the market | span 2470s–2510s | grow beat 2373→2523 |
| จปร. founded | 5 ส.ค. 2430 (Bangkok) | not on screen |
| Foundation stone at Khao Cha-ngok | 5 ส.ค. 2524 | crma beat 2524→2528.5, moving |
| Cadets' foot march from Bangkok | 30 ก.ค. 2529 | inside the cadets hold |
| **CRMA opens at Khao Cha-ngok** | **ยืนยัน 5 ส.ค. 2529** (CRMA history page; th.wiki) | **held 2529 ≥ 1 s** (cadets beat) |
| เขื่อนขุนด่านปราการชล (formerly คลองท่าด่าน), RCC, royal initiative | **ขัดแย้ง**: start 2540 (th.wiki) vs project start Nov 1999 = 2542 (RCC Dams). RCC placed Mar 2001 – Jul 2004; project end Jan 2005 (= 2548). Height 93 m (th) vs 95 m (EGAT / RCC Dams); crest 2,594 / 2,600 / 2,720 m. 224 million m³ | counter 2540→2548, moving. The caption says "สูงราว 93 เมตร ยาวกว่า 2.5 กม.", which is true under every figure |
| Rafting below the dam; น้ำตกสาริกา (9 tiers) and น้ำตกนางรอง | no year (ongoing) | counter 2548.6→2558, moving |
| The dam irrigates the plain and fixes floods, drought and acid soil | stated aim of the project | dusk run 2558.5→2568.5 |
| today | 2569 | held at the end |

Held years: **2529** (CRMA opens) and **2569** (today). Every other era moves under 1 s per named year. `index.ts` makes
the overlay read "ราว" everywhere except during those two holds. It wraps `story.yearAt` to remember the last year, and the
`approxBefore` getter returns -1e9 inside a hold and 1e9 elsewhere.

## Storyline v1 (cloud's call under the delegation)
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | hidden | – | title นครนายก / "เมืองเชิงเขาใหญ่ ริมแม่น้ำนครนายก" | the giant wild elephant walks out of the hills, trumpets, sinks |
| dvaravati | build | 3.0–7.6 | 1333→1423 | – | "ขุดคูเมืองรูปไข่ที่ดงละคร" / "เมืองทวารวดี คูน้ำคันดินยาวราว 700 เมตร" | 18 diggers; the oval moat and bank grow ring by ring; 4 gates; callout เมืองโบราณดงละคร |
| nayok | arrive | 7.6–12.0 | 1923→2013 | – | "ยกค่านา คนกลับมาทำนา" / "ตำนานชื่อเมือง นา-ยก สมัยอยุธยา" | families and buffalo walk back onto the plain; huts go up; paddies green |
| taksin | procession | 12.0–17.8 | 2308.6→2311 | – | "ทัพพระยาตากผ่านบ้านนา" / "ตีฝ่าพม่าจากกรุงศรีฯ ผ่านนครนายกไปตะวันออก" | the gilt horseman leads 32 men, strung out, west to east across the plain |
| grow | grow | 17.8–26.0 | 2373→2523 | – | "เมืองโตริมแม่น้ำนครนายก" / "ถนนสุวรรณศร ถนนรังสิต-นครนายก ตลาด" | wide shot 175–200: roads, the town and villages spread along the river |
| crma | arrive | 26.0–30.4 | 2524→2528.5 | – | "จปร. ย้ายมาเขาชะโงก" / "โรงเรียนนายร้อยจากถนนราชดำเนินนอก กรุงเทพฯ" | the academy blocks rise at the foot of Khao Cha-ngok; flags; callout |
| cadets | procession | 30.4–35.0 | **2529** | **2529 ≥ 1 s** | "เดินเท้ามาที่ตั้งใหม่" / "นักเรียนนายร้อย เปิดที่ตั้งใหม่ 5 ส.ค. 2529" | 40 cadets in two files march up to the parade ground |
| dam | build | 35.6–41.4 | 2540→2548 | – | "สร้างเขื่อนขุนด่านฯ" / "คอนกรีตบดอัด สูงราว 93 เมตร ยาวกว่า 2.5 กม."; callout with the full name | RCC lifts rise layer by layer, rollers on the crest, the reservoir fills |
| raft | celebrate | 41.4–46.4 | 2548.6→2558 | – | "ล่องแก่งแม่น้ำนครนายก" / "ใต้เขื่อน เชิงเขาใหญ่ ใกล้น้ำตกสาริกา นางรอง" | six rafts in helmets paddle down the white water below the spillway |
| dusk | arrive | 46.4–53.6 | 2558.5→2568.5 | – | "เขื่อนกักน้ำให้ทุ่งนครนายก" / "แก้น้ำท่วม น้ำแล้ง และดินเปรี้ยว" | dusk: the crest lights come on; the wild elephant (callback) walks to the reservoir's edge; callout ช้างป่าเขาใหญ่ |
| today | today | 53.8–56.0 | 2569 | 2569 | finale "นครนายก" / "ภูเขางาม น้ำตกสวย รวยธรรมชาติ" | close on the lit dam (distance 40), lanterns |

Kinds: legend / build / arrive / procession / grow / arrive / procession / build / celebrate / arrive / today. No two kinds
repeat back to back, and there are 2 `build` beats. The spectacle starts at 0 s, and the 3–17 s window is all motion
(diggers, families, the column).
- The ending is big and lit: the dam at dusk with the elephant back, then a close shot of the lit crest.
- Tagline: from the provincial slogan ("นครนายก เมืองในฝันที่ใกล้กรุง ภูเขางาม น้ำตกสวย รวยธรรมชาติ ปราศจากมลพิษ").
- Finale kicker: "ราว พ.ศ. 1340 – 2569" (approximate, because Dong Lakhon is undated).
- Facts with nothing to show: the monthon and the province's merger and re-creation, Pallegoix's census, CRMA's 2430
  founding in Bangkok.

## v1 build (cloud, 24 Dec)
- First `check_story` run: 16 errors. Fixes:
  - Five caption titles over 820 px were cut down; the long names moved to the subs and callouts.
  - The 7.9 s camera lurch: Nayok and Taksin moved to the SW plain next to Dong Lakhon (NAYOK_FIELDS [-12,14], the Taksin
    path along z ≈ 17–24), so the camera moves are short. The eases are now `between(..., 8)`.
  - R3049 ended inside the dam site: it now ends at (22.3,-28.0), and the dam site radius is 7.5.
  - Actors out of frame: the families now walk in from the west (x-8) and the Taksin camera follows the column. The rafts are
    slower (d = 9 + (k+0.12)·7 − i·1.6) and the camera sits on them.
  - The callback elephant: CALLBACK_AT is (22.5,-33.5) and CALLBACK_S is 3.2. The dusk camera target was raised to y 7, so
    the elephant stays below the caption band.
- `check_story` now passes with 0 errors and 1 warning (grandeur: the old town is 1% of the tile; the early beats are framed
  tight at el ≥ 34°).
- Soundtrack (`scripts/soundtrack_nakhonnayok.py`, code only): −16.0 LUFS, true peak −1.6 dBTP, score +1.4 LU over the
  effects, ambience −10.8 LU under the score. The elephant's footfalls are the first sound. Every beat has its own sounds
  (hoes, buffalo, feet and hooves, pops, blocks, boots, concrete and rollers, paddles and white water, crest-light plucks,
  frogs and cicadas), with a rising bridge into each beat.
- First stills pass (12 stills, `nakhonnayok_v1_contact.jpg`): fixes made before handing over.
  - The Taksin column was hidden by trees: the corridor clearing is now r 3 and the camera at el 44°.
  - The borrowed white bull read as sheep: replaced by a dark water buffalo (`Buffalo` in Landmarks.tsx).
  - A modern block stood on the river below the dam: `urbanBox` is now limited to the town.
  - The callback elephant filled the frame in front of the dam. It is now CALLBACK_S 2.0, on the reservoir's west shore
    (CALLBACK_AT [20.5,-40]), walking toward the camera side-on, and it fades out over 54.6–55.8 s.
  - The end card had white blurs. They came from the spillway spray (self-lit spheres), not the lanterns. The spray is now
    lit sheets of water plus a flat foam strip. The end camera looks from the SE (az 40), so the town's finale lanterns stay
    out of the lens.
  - The cover elephant is bigger (COVER_S 14) and its top stays below the subtitle.
  - The cadets were small behind trees: the camera is on them at el 44° and the route clearing is r 2.2.
- Lead review of v1: the cover elephant's back and head rose into the intro subtitle at 0.5 s and 2.0 s. The cover camera
  target was raised from y 12 to 28 at the same distance and elephant size, so the whole silhouette now sits below the
  subtitle's last line. The camera's jerk limit still passes.
- [local] render of v1 (check_render passed) flagged two minor faults, now fixed in city data:
  - 45 s (2555): a brown cargo barge passed through the rafts. The generic river boats now end in 2004.5, before rafting.
  - 52–54 s: the elephant's trunk went into the dam's west end. CALLBACK_AT moved to [18.8,-40] and the elephant now walks
    toward the camera, so its trunk points away from the dam.
  - Stills: `nakhonnayok_v1b_fix.jpg` (45, 52, 53, 54 s).
- Finale (owner: show the lanterns in every city; engine `finaleAt` / `finaleSpread` merged from engine/finale-culling).
  The end camera sits SE of the dam looking NW, so the lanterns are centred on its line of sight beyond the dam's far end
  (finaleAt [20,-49], finaleSpread 0.45). Many small lanterns rise behind the crest into the sky; none covers the dam or
  comes near the lens. Stills: `nakhonnayok_finale.jpg` (56.0, 58.0, 59.5 s).
