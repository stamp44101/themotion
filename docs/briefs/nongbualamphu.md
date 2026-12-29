# Nong Bua Lamphu (หนองบัวลำภู, นครเขื่อนขันธ์กาบแก้วบัวบาน): brief

Research and map by cloud alone (no [gemini] / [local] pass), 25 Dec 2569, from free web search and pages read with the free
fetch tool (sources at the end) and OpenStreetMap (Nominatim and Overpass). Built in parallel with ปทุมธานี and นราธิวาส
(three cloud sessions, one city each).

**The owner delegated every gate of this city** (style frames, storyline, contact-sheet picks) through the lead session: the
cover pick, storyline v1 and the stills pass below are cloud's own calls, taken without stopping for approval.

## Cover: A, cloud's pick under the owner's delegation (25 Dec)
> **Superseded in v3 (see the end): the cover is now B, King Naresuan's war elephant; the giant lotus was dropped because Pathum Thani has the stronger claim to it.**
- **A บัวหลวงยักษ์บนหนองบัว (picked).** A pink lotus (บัวหลวง) as wide as the town (radius 24 units = 2.4 km, its heart 1.2 km
  up), rising on its stem out of the Nong Bua pond on the forest plain, three cupped leaves held up on their stalks round it.
  At frame 0 it is a half-open bud; it opens and turns slowly to full bloom by 2.6 s (the petal tips travel well over 30 px a
  second at the cover's distance), then sinks back into the pond over 3.0-4.3 s, before the camera comes down to the settlers.
  Identity: the town is named after the pond (หนองบัว = lotus pond), the lotus is the provincial flower, and the provincial
  seal shows the lotus pond behind the Naresuan shrine. It is the symbol "half-made that changes shape" (§19-20): a bud that
  opens.
- **B ช้างศึกพระนเรศวร.** King Naresuan's war elephant at legend scale. Strong and moving, but it spends the camp beat (8-14 s)
  at frame 0, and a giant king on an elephant over a peaceful plain reads as war, which this town's story is not about.
- Why A: BIG (most of the tile), IDENTITY (the name, the flower, the seal), MOVING (it opens and turns from frame 0),
  SURPRISING (a flower 2 km wide). The open loop ("why a lotus?") closes in the payoff: the lotus opens on the pond again,
  lit, beside the shrine at the fair (callback 47.6-54 s, callout "บัวหลวง ดอกไม้ประจำจังหวัด").

## Ending: the Naresuan shrine and the lotus pond at dusk (cloud's pick)
Two candidates: (1) the shrine by the lotus pond at dusk, lit, with the lotus back on the pond; (2) Tham Erawan's big Buddha
glowing on its cliff. Picked (1): it is the town's own heart at true scale and place (the clip can end close on it), it is
the cover's callback, and it is the first line of the provincial slogan. Tham Erawan is 47 km away (a far place at the tile
edge) and its Buddha has no sourced year, so it gets its own beat (41.4-46.6 s) but not the ending.

## Worksheet (storyline.md §5)
```
Hero (0-3 s): giant lotus opening over the Nong Bua pond   BIG x  IDENTITY x  MOVING x  SURPRISING x
Hero sound: a soft water swell and a bell-like bloom chord on the opening petals
Open loop: "why a lotus?" -> the lotus opens on the pond again at the fair (47.6 s), callout names it
First event (3-9 s, people): the settlers from Vientiane walk down to the pond with ox carts; huts go up
Spectacle (by 12 s): the Ayutthaya army with its elephants and the prince's white parasol camps by the pond (8.4-14 s)
Middle beats, one verb each: stockade raised (build) / the town falls, the people leave (procession) /
                             the Siamese column takes the Lao camp (fight) / the province's centre goes up (build) /
                             pilgrims up Tham Erawan's stair (procession)
Grow shot (28.2-36.2 s, 1828-1991): the town spreads along Highway 210, wide from the south (170 -> 204)
Payoff (46.6-54.4 s, people + hero back): the fair at the Naresuan shrine; the lotus opens on the pond again
Tagline: ศาลสมเด็จพระนเรศวร เด่นสกาวถ้ำเอราวัณ (from the provincial slogan)
Facts with nothing to show (sub lines only): smallpox (camp sub), Phra Ta's death and Don Mot Daeng (fall sub),
                                             amphoe of Udon Thani (grow sub), the legend of นางผมหอม (Erawan sub)
```

## Map in one paragraph
The origin is the Naresuan shrine (OSM node 13245532262, 17.20509 N 102.44247 E) in สนามนเรศวร, the park at the old town's
heart. The Nong Bua pond (OSM way 383757857, ~450 × 360 m, the old หนองซำซ้าง) lies just south-east of the park, so the pond
is behind the shrine as on the seal. The old temples are north-west of it: Wat Mahachai with Ho Phra Bang 0.5 km WNW, the
city pillar 0.7 km NW, Wat Si Khun Mueang 0.9 km N, Wat Pho Chai Som Sa-at 0.3 km W. Highway 210 (ถนนบุญยาหาร, Loei-Udon)
crosses the town from the WNW to the NE; Highway 228 leaves south-west; the ring road (นภ.3037/3038) loops 2-3 km out. The
provincial government centre is 2.8 km NW (OSM node 4368027699). No river crosses the tile (the streams are off it). All on one
8.4 × 7.6 km tile at 100 m/unit, true scale and place. **One far place:** Tham Erawan (OSM cave entrance node 2483460698 /
Wat Tham Erawan way 310315348, 17.345 N 102.019 E, 47 km at 289 deg) is pulled in to the tile's west edge on its bearing
(model 289 deg), a limestone hill with the Buddha on its east face, forest and fields between it and the town (no village
centre there, `openGround` at its foot). The old town's footprint (`OLD_TOWN`) is cloud's trace of the core round the temples
and the park, kept off the pond; there is no ONEP outline yet ([local] can replace it). Vientiane is due north (12 deg), so the
settlers and the 2314 army come from the north; Ayutthaya is south-west, so the 2117 army comes up from the south-west; Ubon
(Don Mot Daeng) is 130 deg, so the people leave south-east; Korat is south, so the 2370 Siamese column comes up the south road.

## Years for the screen
| fact | status | use |
|---|---|---|
| An older (Khmer-era) town by the lake; the old city "at least 900 years old" | **ประมาณ / ตำนาน** (th.wikipedia, อำเภอเมือง page) | not on screen; the cover year runs ราว 2083 |
| Chaiyachetthathirat moves people from Luang Prabang and Vientiane to the lakeside, names it เวียงจำปานครกาบแก้วบัวบาน, a frontier town of Vientiane | **ประมาณ** "ประมาณ พ.ศ. 2106" (th.wikipedia, province page) | counter runs ราว 2096-2112, no year named, never held |
| Maha Thammaracha's army camps at Nong Bua with the young Naresuan; he falls ill with smallpox | year **2117** in the province page and en.wikipedia (1574); the campaign's purpose **ขัดแย้ง** (helping Burma against Vientiane / gathering troops against Toungoo); the smallpox only in the th page | counter runs ราว 2113-2124, no year named, never held; "ประชวรไข้ทรพิษ" in the sub |
| Phra Wo and Phra Ta leave Vientiane and found นครเขื่อนขันธ์กาบแก้วบัวบาน | **ขัดแย้ง** 2310 (th.wikipedia กบฏเจ้าอนุวงศ์) / about 2302 (province page summary) | counter runs ราว 2300-2312, no year named |
| Vientiane (Siribunsan, with Burmese help) takes the town; Phra Ta killed; Phra Wo to Don Mot Daeng | 2314 (th.wikipedia กบฏเจ้าอนุวงศ์); not cross-checked | counter runs ราว 2313-2322, no year named; no fighting on screen |
| The Chao Anouvong war: the Siamese vanguard takes the Lao camp at Nong Bua Lamphu (Phraya Narin Songkhram) | **2370** (May 1827): th.wikipedia section "การรบที่หนองบัวลำภู", en.wikipedia 1827, Silpa-mag (ทุ่งส้มป่อย, 2370); the war as a whole 2369-2371 | **held 2370** (5.6 s), "พ.ศ. 2370" in the sub; no killing shown (the execution by elephant is left out) |
| Nong Bua Lamphu an amphoe of Udon Thani | amphoe year not verified (a summary says 2450) | grow sub names it, no year |
| The province split from Udon Thani | **ยืนยัน** "ตั้งแต่วันที่ 1 ธันวาคม พ.ศ. 2536" (th.wikipedia อำเภอเมือง page, citing พระราชบัญญัติตั้งจังหวัดหนองบัวลำภู พ.ศ. ๒๕๓๖); en.wikipedia 1993, five amphoe | **held 2536**, "1 ธันวาคม พ.ศ. 2536" in the sub |
| The Naresuan shrine by the pond | built-year **not found** | goes up in the grow beat (ราว 2498-2512 on the counter), no year named |
| Tham Erawan's big Buddha (พระพุทธชัยศรีมหามุนีตรีโลกนาถ), Na Wang | year **not found**; stair counts differ (360 / ~600 steps) | the Buddha appears in the grow beat (ราว 2515-2529); no year or step count on screen |
| The yearly fair at the shrine | 18-27 Jan 2563 reported (trueid); yearly by its name, the month not cross-checked every year | "งานประจำปี" in the sub, no month |
| Today | 2569 | the counter lands on **พ.ศ. 2569**, exact |

The counter reads **ราว** everywhere except 2370, 2536 and the landing 2569: the engine has only `approxBefore`, so `index.ts`
wraps `yearAt` to remember the last year it gave the overlay and makes `approxBefore` a getter (-1e9 on the held years and
from 2025.5 on, 1e9 elsewhere), per the lead's rule. Every unheld year moves at under 1 s a year.

Not used: the renaming to เมืองกมุทาสัย (a summary gives Rama V, 2417, with inconsistent dates; not verified); Phu Kao-Phu Phan
Kham (318 km², south; a third far place would break §7 rule 3); Luang Pu Khao's temple (slogan); the Ubol Ratana reservoir.

## Storyline v1 (cloud's call under the owner's delegation, 25 Dec)
| s | id | verb | years (CE) | on screen | caption / sub |
|---|---|---|---|---|---|
| 0-3.0 | hero | legend | 1540 | the giant lotus opens over the pond; the forest plain | (intro: หนองบัวลำภู / เมืองริมหนองบัว ดอกบัวหลวงบาน) |
| 3.0-8.4 | found | procession | 1553-1569 (ราว) | 18 settlers and 2 ox carts walk down from the north to the pond; the first huts | ตั้งเมืองริมหนองบัว / พระไชยเชษฐาธิราชย้ายผู้คนจากเวียงจันทน์ |
| 8.4-14.0 | camp | arrive | 1570-1581 (ราว) | the army from the south-west, three elephants, the prince's white parasol; tents and the pavilion go up round the park | พระนเรศวรพักทัพที่นี่ / ตามเสด็จพระราชบิดา ประชวรไข้ทรพิษที่นี่ |
| 14.0-18.4 | wota | build | 1757-1769 (ราว) | the stockade goes up round the town with its three gate towers, builders at its front | พระวอพระตาสร้างเมือง / นครเขื่อนขันธ์กาบแก้วบัวบาน |
| 18.4-22.6 | fall | procession | 1770-1779 (ราว) | Vientiane's column at the north gate, smoke over the town, the people and carts leave by the south-east gate; half the houses empty | เวียงจันทน์ตีเมืองแตก / พระตาสิ้นในศึก พระวอพาผู้คนไปทางอุบลฯ |
| 22.6-28.2 | anou | fight | **1827 held** | the Siamese column with two elephants up the south road; Lao defenders strung along the stockade draw back; the white banner down, the red one up | ศึกเจ้าอนุวงศ์ที่หนองบัว / ทัพสยามตีค่ายลาว พ.ศ. 2370 |
| 28.2-36.2 | grow | grow | 1828-1991 | wide: the stockade rots away, Highway 210 and 228, sprawl, the shrine, the ring road | เมืองโตริมถนนอุดร-เลย / เป็นอำเภอหนึ่งของจังหวัดอุดรธานี |
| 36.2-41.4 | prov | build | **1993 held** | the government centre's hall and offices rise, the flag goes up, the officials gather | แยกจากอุดรฯ เป็นจังหวัด / 1 ธันวาคม พ.ศ. 2536 |
| 41.4-46.6 | erawan | procession | 1994-2006 (ราว) | the far place: pilgrims up the stair to the big Buddha on the hill's east face | พระใหญ่หน้าผาถ้ำเอราวัณ / อำเภอนาวัง ฉากในตำนานนางผมหอม |
| 46.6-54.4 | fest | celebrate | 2007-2025.5 (ราว) | the fair round the shrine, stalls in the park, the lotus opens on the pond again | งานศาลสมเด็จพระนเรศวร / งานประจำปี หน้าศาลริมหนองบัว |
| 54.6-56.4 | today | today | 2026 | the counter lands on 2569 | |
| 56.4-60 | end | | | close on the lit shrine and the glowing lotus at dusk, the end card | นครเขื่อนขันธ์กาบแก้วบัวบาน / หนองบัวลำภู / ศาลสมเด็จพระนเรศวร เด่นสกาวถ้ำเอราวัณ |

Respect: the armies are strung-out columns; no one is shown killed; the 2314 fall is smoke and people leaving; the 2370
battle is the column, the defenders drawing back and the banners changing.

## Sources
- th.wikipedia: จังหวัดหนองบัวลำภู (Lan Xang, ประมาณ 2106, 2117, seal, slogan, flower); อำเภอเมืองหนองบัวลำภู (1 Dec 2536,
  the act, the amphoe dates); กบฏเจ้าอนุวงศ์ (2310 / 2314 / 2320, the war 2369-2371, the battle at Nong Bua Lamphu 2370).
- en.wikipedia: Nong Bua Lamphu province (1574 visit, 1827, 1993, symbols, Phu Kao-Phu Phan Kham 318 km²).
- Silpa-mag: ศึกส้มป่อย / ทำไมเจ้าอนุวงศ์จึงต้องปราชัย (the decisive fighting at ทุ่งส้มป่อย, Nong Bua Lamphu, 2370).
- Matichon / Dailynews / tripniceday: Tham Erawan (Na Wang, the stair, the Buddha's name, the legend of นางผมหอม).
- trueid travel: the Naresuan shrine fair, 18-27 Jan 2563.
- OpenStreetMap (ODbL): every pin and road above (node and way ids in `places.ts` and `geo.ts`).

## v1 build and the stills pass (cloud, 25 Dec)
- `npm run check`: 0 errors, 0 warnings for nongbualamphu; soundtrack -16.0 LUFS, -2.3 dBTP, the score +2.3 LU over the
  effects, the ambience -11 LU under the score (khaen, phin, pong lang, klong and ching; a sound for every thing that moves).
- Contact sheet: [nongbualamphu_v1_contact.jpg](nongbualamphu_v1_contact.jpg) (12 stills, 1.5-59 s).
- Fixed on the stills: the processions were filmed from 36-50 units and read as dots; they now run their last 10-14 units of
  road inside a 21-28 unit shot (the settlers' lane ends at the pond's west bank). The stockade is raised by four crews at once
  (one in each quarter of the ring), so a crew is always in the shot. The fleers are filmed side-on from the south-west. The
  Erawan Buddha was a bell shape; it is now a seated Buddha (crossed legs, hands in the lap, sash, long ears, usnisa, flame
  finial) on a terrace against a limestone face. The payoff and ending are filmed from the north-west as on the provincial seal:
  the shrine in front, the pond and the lotus (callback cut to radius 1.5) behind; the king's bronze and the pavilion are lit at
  dusk. The modern blocks were laying their slabs over the pond: the pond and its banks are now `openGround`.
- For [local]: the full render and `check_render` (luma step, light snap). The cover lotus sinks over 3.0-4.3 s (1.3 s) before
  the camera comes down; the engine finale is `lanterns`. The old-town outline is cloud's trace (no ONEP outline in the
  container): replace it if ONEP has one.

## v2 (lead's review of v1, 25 Dec)
- Cover: the lotus is now legend scale, radius 34 (was 24) with its heart 16 up, which is most of the tile. Its petal tips stay below the
  intro subtitle's last line, and it still sinks into the pond over 3.0-4.3 s (1.3 s) before the camera comes down.
- Ending: the camera is close and low on the lit shrine (9.5-10.5 units, 14-15 deg), so the shrine fills the lower half. The
  callback lotus floats lower on the pond behind it, glowing under the end card, with the town's lights small behind. Luma across the dusk move:
  frames 1700/1701 at 85.3/86.8 and 1760/1761 at 74.3/73.6 (mean luma, a step of at most 1.5).
- Tham Erawan stays at model (-42, -14.5), 4.5 units from the tile's west edge (x -46), on its real bearing from the shrine (289
  deg; Na Wang is 47 km away). Its stair foot is at x -35.8. The only peaks on the tile are its two hills, so no hill stands
  beside the town. Between it and the town (x -34 to -16) there is an open plain of fields (a cleared band) and forest, and
  `villages` keeps village centres off that side.
- Contact sheet v2: [nongbualamphu_v2_contact.jpg](nongbualamphu_v2_contact.jpg).

## v3: the cover is changed to King Naresuan's war elephant (lead, 25 Dec)
**This replaces the lotus cover above.** Pathum Thani (#133, the same batch) opens on a giant lotus and has the stronger claim
to it ("city of lotus"), so the lead moved this city's hero to King Naresuan's war elephant, the second candidate in the cover
pick.
- Cover: the king on his war elephant, a giant over most of the tile (scale 17, standing on the plain by the pond, side-on to
  the camera). It walks in place, its ears flap, it raises its trunk to trumpet by 1.2 s and the king lifts his glaive with it.
  The war cloth is red with a gilt hem, there is a gilt headdress, and a three-tier white parasol stands behind him. The top of
  the parasol stays below the intro subtitle's last line. The elephant sinks into the plain over 2.9-4.0 s (1.1 s), and the luma
  step across the sink is at most 3 per frame (frames 95/96 and 105/106). The intro subtitle now reads 'ช้างศึกพระนเรศวร ริมหนองบัว'.
- The giant lotus is gone from the cover and the finale. The pond keeps ordinary lotus plants at figure scale: leaves and pink
  flowers scattered on the water, the flowers glowing softly at dusk. The callout 'บัวหลวง ดอกไม้ประจำจังหวัด' points at them.
- Callback: the king of the cover comes back as the shrine's statue, floodlit as the fair gathers (47.4-49 s) and lit by the
  dusk lamps to the end. I did not add an elephant statue at the shrine, because no source here says the shrine has one.
- Sound: the cover is the elephant's heavy footfalls on its stride, its trumpet, a gong and a rumble as it sinks. The callback is
  a shimmer and a far trumpet. Still -16.0 LUFS, with the score +1.7 LU over the effects.
- Contact sheet v3: [nongbualamphu_v3_contact.jpg](nongbualamphu_v3_contact.jpg).

## v3.1 — frame 421 fix ([local] render, 2026-12-28)
[local] found that at frame 421 (14.03 s) the counter jumps 2124 → 2300 (CE 1581 → 1757) and houses popped in among Naresuan's camp, which was still standing.
- The camp (tents, pavilion, army) is now struck over the beat's last second (camp k 0.82 → 1.0) and is gone by frame 419. Before, the tents faded from k 1.05 to 1.25, past the cut.
- Nothing grows on a year the counter jumps over (1581 → 1757 and 1779 → 1827):
  - houses `built [1556,24]` (the town is up by 1580); rebuild after 1771 now from 1830 over 60 years, inside the grow beat;
  - outlying houses `[1558,22]`; temples 1571–1580;
  - camp-lane clearings 1770, stockade-line clearing 1758;
  - paddies from 1830; the gov road at 1990; the opening's forest ambient clears by 1580.
- Stills 405–435 and 678–679: docs/briefs/nongbualamphu_v3_f421_stills.jpg. Frames 420 and 421 differ only in the counter, and so do 678 and 679.

## v3.2 — finale lanterns behind the statue (owner via #136, 2026-12-28)
- Merged `engine/finale-culling`.
- City data: `finaleAt [8.5, 11.5]`, `finaleSpread 0.4`. The closing camera looks SE at the statue (az 216–222). The lanterns' centre is ~14 units past the statue along that view, and the spread is x ±6, z ±4.4. Even the nearest lantern starts ~7 units behind the statue, so none crosses in front of it or comes near the lens.
- Stills at 56.0, 58.0 and 59.5 s: docs/briefs/nongbualamphu_v3_finale_stills.jpg.

## v4 — a fuller middle (owner via the lead, [local] comment 8146754892, 2026-12-28)
The owner compared the clip with Ubon and Lopburi: the covers are fine, the middle is too empty. The cover, story, captions, years, beat times, soundtrack and finale are unchanged; this pass changes city data and landmarks only.
- **Camp (8.4–14 s), the subject is the prince on his war elephant:**
  - The cover's WarElephant at camp scale (`KING_S 0.43`, ~1.8 long and ~1.9 tall with the parasol, about three soldiers high) leads the army up the lane's last 3.2 units. He halts by ~10 s in สนามนเรศวร (`CAMP_C [0.2, 1.4]`).
  - An eight-man escort walks round him and spreads into a guard as he halts. The column and two baggage elephants halt on the lane behind him.
  - Tents, banners and the pavilion go up round him, kept clear of the lane, the pond, the temples, the cone toward the camera and the caption band behind him.
  - Houses keep 4.0 units off the camp.
  - Close camera from the ESE: dist 16 → 12.5, az 52 → 66, with the pond in front. The "หนองบัว" callout points at the pond's north-west lobe, which is in that shot.
- **Founding (3–8.4 s):**
  - Closer on the pond's north shore from the SSW: dist 15 → 13.
  - The settlers' column is shorter and walks at a steady pace. Each settler leaves the lane at its end and stops at its own place on the shore, facing the pond.
  - Four stilt huts (`FIRST_HUTS`) rise one after another as the settlers arrive (5–8 s); they are left in 2314 (Y 1771–1774).
  - Hand-placed shade trees (`TOWN_TREES`) stand round the pond, along the way in and behind the camp, until 1912–1928, before the modern roads.
- **Light:** the engine's 6 s day cycle puts a night at 4.9 s and 10.9 s. A city `ambient` fill over each (Y 1558.7 ± 4.4 and 1575.0 ± 4.0, both inside their beats' years, as Chanthaburi does) keeps the landing and the prince lit. The low point is luma 85.6 against 100–120 around it, and steps are at most ~1 luma per frame (measured on consecutive frames 120/121, 150/151, 270/271, 300/301, 316/317, 330/331, 360/361, 390/391).
- No new pops: the huts, tents, banners and pavilion grow, the trees shrink inside the grow beat, and the camp is gone before the 2124 → 2300 jump.
- Strip, one still per second over 4–14 s: docs/briefs/nongbualamphu_v4_mid_strip.jpg. `npm run check`: 0 errors.

### v4.1 — the founding opens on the pond (lead, 2026-12-28)
The lead passed the camp. At 4–5 s the camera was still diving from the cover, so the founding opened on bare green with a thin column and no pond.
- **Camera:** the cover's last key moves 2.8 → 2.6 s; the cover frame holds and only starts easing in. The founding key lands at 4.2 s (dist 11.5, az −4, el 27, target [2.4, 0.4, 1.9]). By 4.0 s the dive is ~98% done: low on the north shore, the lotus pond in the lower right, the first trees round it, the settlers at phone size below the caption. The founding's end key is now dist 11.5, el 33.
- **Jerk:** the dive passes `check_story` (≤ 700 deg/s²). Earlier landings and other key counts lurched.
- **The cover's giant sinks over 0.55 s instead of 1.1 s:** it still starts at 2.9 s on its rumble and is gone by ~3.45 s, so the earlier dive never passes through it.
- **Light:** steps on consecutive frames 90/91, 100/101, 110/111, 120/121, 150/151, 180/181 and 210/211 are at most 3.2 luma.
- Strip, 4–7.5 s at two stills per second: docs/briefs/nongbualamphu_v4_found_strip.jpg.

### v4.2 — the army marches off instead of vanishing (lead / [local], PR #132 comment 8148507875, 2026-12-28)
At 13 s the king, his guard and the tents filled the frame; by 14 s all of it was gone while the camera still looked at the same spot. The camp can't stand past 14 s, because the year jumps to 2300 there.
- **The army marches off:**
  - He turns round over 11.4–11.9 s; his guard walks from their posts into marching order round him.
  - The whole army then walks back down the lane it came by (screen-left, away from the camera) at 2.6 units/s, easing in over 0.8 s.
  - By ~13.6 s the army has walked out of the shot. The last fade (13.65–13.95 s) is only for whatever is still out of frame.
- **The camp is struck tent by tent:** each tent and banner folds down over 0.45 s, staggered over 12.5–13.9 s.
- **The camera's pull-out starts earlier:** its close key ends at 13.0 s instead of 13.6 s, so the camera is already rising toward the stockade shot as the army leaves. The "หนองบัว" callout stays in frame, and `check_story` (jerk, callouts, actors) passes. The king actor's window now ends at 12.9 s.
- **Light:** the largest step over frames 380–470 (every frame) is 1.47 luma, at 468→469; luma ranges 75–120.
- Strip, 13–15.5 s at two stills per second: docs/briefs/nongbualamphu_v4_camp_exit_strip.jpg.

### v4.3 — the camp stays standing until the camera has left it (lead review of 7fb2b2b, 2026-12-28)
At 7fb2b2b the tents folded down in view as flat shapes on the grass, and the 14 s frame was still the empty spot where the camp had stood.
- **The camp stays up:** tents, banners and the pavilion no longer fold. The army still turns and marches off screen-left down the lane (unchanged since v4.2).
- **The camera leaves the camp:**
  - The close shot now ends at 12.6 s.
  - A new key `CM_OUT` (13.9 s: target [-1.5, -8.5], dist 20, az 20, el 46) carries the drone north over the village. A projection check (`out/proj.ts`) puts every camp part and soldier out of frame at that key.
  - The camp slides out of the bottom of the frame by ~13.4 s. It is removed at 13.75–13.9 s and the army fades at 13.65–13.95 s, both out of frame.
  - By 14.0 s the lower two thirds show the village houses and trees, and the pull-out then carries on to the stockade shot.
- **Checks:** the "หนองบัว" callout now runs 11.6–12.8 s, while the pond is in frame. `check_story` passes the jerk limit with four eased keys over 12.6–13.9 s.
- **Light:** the largest step over frames 370–455 (every frame) is 1.61 luma; luma ranges 91–114.
- Strip, 12.5–15 s at two stills per second: docs/briefs/nongbualamphu_v4_camp_exit_strip.jpg.

### v4.4 — the Erawan callout clears the caption ([local] render of 7d64664, PR #132 comment 8173957395, 2026-12-29)
At ~44.5 s the "ถ้ำเอราวัณ" leader ran up through the caption to an anchor on the hill's crown.
- **New anchor:** the cliff face just behind and above the big Buddha (`BUDDHA - 0.7 x, BUDDHA_Y + 2.4, BUDDHA - 0.4 z`), where the cave opens. The model has no separate cave mouth, and the real cave entrance (OSM node 2483460698) opens behind the Buddha's terrace.
- **New label position:** to the right of the anchor and lower still (dx 130, dy 70).
- **Result:** anchor, leader and label all sit below the caption's last line (~37% of frame height) from 43.8 to 46.2 s, and `check_story` keeps the anchor in frame.
- Nothing else changed.
- Strip at 43.5 / 44.0 / 44.5 / 45.0 / 45.5 s: docs/briefs/nongbualamphu_v4_erawan_callout_strip.jpg.
