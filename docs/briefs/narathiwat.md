# Narathiwat (นราธิวาส, ปากน้ำบางนรา บ้านของเรือกอและ): brief

Research, map and build by cloud alone, 25 Dec 2569, in one session on branch `claude/narathiwat`; map sources in
`narathiwat_onep/README.md`. Free web search, free page fetches and the free Overpass mirror only; no paid tools, no generated
audio (the score and every sound are code, `scripts/soundtrack_narathiwat.py`).

**The owner delegated every gate** (style frames, storyline, contact-sheet picks) through the lead session. Cloud took its
own recommendation at each one and records it here; nothing was asked of the owner.

**Tone.** The province's story here is the sea, the boats, the mosque, the Buddha, the palace and the people. Nothing of the
recent unrest is shown or named. Malay Muslim and Thai Buddhist people stand side by side in every crowd (baju and songkok
or kopiah, tudung; Thai dress, monks at เขากง); the mosque is shown being raised by villagers, with no interior and no
worshippers posed for the camera.

## Cover: a giant painted kolek riding the gulf off the Bang Nara mouth (cloud's pick, delegated)
A kolek (เรือกอและ) at legend scale (×44: ~55 units long, about half the tile's width), its red lug sail full, three crew in
songkok and kopiah, sails south-east along the coast past the river mouth at frame 0, rolling on the swell, then settles into
the gulf at 3.2–4.2 s as the camera leaves for the mosque.
- **Why the kolek.** It is Narathiwat's picture: the painted fishing boat of the Bang Nara mouth, its bow board carrying the
  bird-headed lion (สิงห์ปักษี / burong si-ngo). BIG (half the tile), IDENTITY (the boat on every postcard of the province),
  MOVING (sailing, rolling), SURPRISING (a boat the size of the town).
- **Rejected:** a giant mosque (a house of prayer blown up into a toy reads as disrespect); a giant golden Buddha (it is the
  clip's own 2512 beat, and a giant Buddha in a Muslim-majority province's cover tips the balance); a giant palace (royal
  residence as a prop).
- **Callback:** at the payoff the same kolek (paint 0, red sail) lies moored in the river mouth as the town's festival boat,
  strung with lamps, while the fleet comes home lit at dusk (callout "เรือกอและ"); the clip ends in close on it at night.

## Map in one paragraph
350 m/unit, origin the city pillar (ศาลหลักเมืองนราธิวาส, OSM node 14432505497), tile x −56..44, z −40..60 (35 km square),
everything at true scale and on its real bearing. The gulf fills the tile's north-east (one flat shape from the OSM coastline).
The town lies on the west bank of แม่น้ำบางนรา just above its mouth; the river's tidal arm runs north-west behind the sand
spit of หาดนราทัศน์. อ่าวมะนาว and เขาตันหยง (293 m) with พระตำหนักทักษิณราชนิเวศน์ lie 7–8 km east; วัดเขากง 6.5 km south on
the road to ระแงะ; the Budo hills (เขาบูโล 659 m, เขายง 648 m, drawn ×1.2) and มัสยิดตะโละมาเนาะ at the west edge, 17 km WNW.
Roads ทล.42, ทล.4084, ทล.4055 and ทล.4136 from OSM. สุไหงโก-ลก (49 km) and ป่าพรุโต๊ะแดง (43 km) are pulled onto the south
edge on their real bearing (22–24° east of south); To Daeng lies NNW of Sungai Kolok as it really does. Estimates: the 2458
hall (drawn beside the pillar, the present ศาลากลาง's site), the landing, the fishing village (the west bank at the mouth),
the Buddha on the crown of เขากง just off the road (the temple gate is on the road), the residence on the crown of the low
hill behind the palace gate.

## Years for the screen
| fact | status | use |
|---|---|---|
| **มัสยิดตะโละมาเนาะ** (วาดิลฮูเซ็น, "300-year mosque"), ไม้ตะเคียน, pegged without nails | **disputed**: th.wiki "เริ่มสร้าง พ.ศ. 2161 หรือ พ.ศ. 2167"; en.wiki finished 1634 (2177), legend 1624 | the counter runs ราว 2160 → 2180 (~0.3 s a year), **not held**; the caption names no year ("อายุราว 400 ปี") |
| Bang Nara a fishing village at the river mouth (old name เมอนารา) | a period (th.wiki) | the counter runs 2323 → 2448, no year named |
| **The seat moves to บ้านมะนาลอ; Rama VI names the town นราธิวาส** ("ที่อยู่ของคนดี") | **2458** solid; the day is **disputed** (10 มิ.ย. 2458 in th.wiki's text, 8 Aug 1915 in the gazette en.wiki cites) | **held 2458**, the sub names the year only |
| **พระพุทธทักษิณมิ่งมงคล**, วัดเขากง: seated, gold mosaic, lap 17 m | **2512** finished (th.wiki; travel sites give a 2509 start) | **held 2512** |
| **พระตำหนักทักษิณราชนิเวศน์** on เขาตันหยง | **2516** (th.wiki: ordered Feb 2516, built in six months); some sources say 1972/1973 | **held 2516** |
| The town's growth, the road to ตากใบ; ป่าพรุโต๊ะแดง (sanctuary 2534, Ramsar 2544); สุไหงโก-ลก | periods; no year named | the counter runs 2517 → 2551 |
| หาดนราทัศน์ (the slogan's "นราทัศน์เพลินตา") | a place, no date | the counter runs 2552 → 2559 |
| The kolek fleet at the mouth today | a period | the counter runs 2560 → 2568, lands exact on **พ.ศ. 2569** |

Approximate or disputed, for the owner: the **mosque's year** (2161, 2167 or 2177; shown only as "ราว 400 ปี" with the counter
moving); the **day of the naming** (10 June or 8 August 2458; the year is not in doubt); the **palace** (2516 in th.wiki, 1972 in
some sources); the **Buddha** (finished 2512, begun 2509). The counter reads "ราว" everywhere except the three held years and
the landing on 2569 (index.ts wraps `yearAt` and makes `approxBefore` a getter). Not verified and so not shown: a kolek race at
the mouth, the railway's opening year to สุไหงโก-ลก, the To Daeng centre's founding year, the palace's roof colour (drawn a
neutral tile red). The flag on the hall's pole in 2458 is the elephant flag (ธงช้าง; the tricolour came in 2460).

## Storyline v1 (cloud's pick; the owner delegated it)
```
Hero (0-3 s): a giant painted kolek sails the gulf off the Bang Nara mouth                BIG IDENTITY MOVING SURPRISING
Hero sound: the swell, the sail cracking full, a rebana frame drum and a low gong
Open loop: "why is a boat the size of the town?" -> the payoff (48.9 s): the same kolek moored lit in the mouth
First event (3-9 s, people): villagers carry timbers and raise the wooden mosque at ตะโละมาเนาะ, stage by stage
Spectacle (by 12 s): the fishing village fills the west bank; six painted kolek row out through the mouth and set sail
Middle beats: procession (2458: the launch up the river, the officials walk to the new hall, the flag up) / build (2512: the
  golden Buddha rises on เขากง, pilgrims climb) / arrive (2516: the residence goes up, the royal cars drive in)
Grow shot: 34.5-42.6 s, 2517-2551, wide 170-205 from the north over the gulf; the peat swamp and สุไหงโก-ลก at the far edge
Discover: หาดนราทัศน์, casuarinas, families, children running with a wau kite
Payoff (48.9-54.4 s): dusk at the mouth, the fleet comes home with lamps lit, the bank crowded, the cover's kolek lit (callback)
Tagline: "ทักษิณราชตำหนัก ชนรักศาสนา" (the provincial slogan's first line)
Facts with nothing to show: ลองกอง, แร่ทอง (the slogan); the railway; Monthon Pattani (2449); the province (2476)
```

| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0–3.0 | ราว 2153–2157 | – | (title card) | the giant kolek sailing off the mouth; it settles into the gulf by 4.2 s |
| mosque | build | 3.0–9.2 | ราว 2160–2180 | – | มัสยิดไม้ไม่ใช้ตะปู / มัสยิดตะโละมาเนาะ เชิงเขาบูโด อายุราว 400 ปี | posts, floor, walls, the tile gable, the three-tiered roof and its Chinese pavilion go up; four pairs carry timbers, six builders peg |
| fishing | trade | 9.5–15.6 | ราว 2323–2448 | – | หมู่บ้านประมงบางนรา / เรือกอและลายสีสด ออกทะเลหาปลาทุกเช้า | stilt houses and racks fill the west bank; six kolek row out through the mouth and set sail |
| rename | procession | 15.9–22.0 | 2458 | **2458** | บางนรากลายเป็นนราธิวาส / พ.ศ. 2458 ย้ายเมืองมาบ้านมะนาลอ ร.6 พระราชทานชื่อ ที่อยู่ของคนดี | the hall goes up; the launch comes up the river; officials under a white parasol walk to the hall between Malay and Thai townspeople; the flag goes up (callout ศาลาว่าการเมือง) |
| buddha | build | 22.3–28.3 | 2512 | **2512** | พระใหญ่สีทองบนเขากง / พ.ศ. 2512 พระพุทธทักษิณมิ่งมงคล หน้าตักกว้าง 17 เมตร | scaffold, base, body, head, the gold; the scaffold comes down; pilgrims and monks climb |
| palace | arrive | 28.6–34.2 | 2516 | **2516** | พระตำหนักริมอ่าวมะนาว / พ.ศ. 2516 สร้างพระตำหนักทักษิณราชนิเวศน์ บนเขาตันหยง | the residence rises on its hill; five cars drive in along the shore road; people wave (callout) |
| grow | grow | 34.5–42.6 | 2517–2551 | – | เมืองนราธิวาสขยายตัว / ถนนสู่ตากใบ ป่าพรุโต๊ะแดง และด่านชายแดนสุไหงโก-ลก | wide from the north over the gulf, the town spreading; callouts ป่าพรุโต๊ะแดง, สุไหงโก-ลก |
| narathat | discover | 42.9–48.6 | 2552–2559 | – | หาดนราทัศน์เพลินตา / ทิวสนริมทะเล ครอบครัวมาพักผ่อนยามบ่าย | casuarinas on the spit, families, two children running with a wau bulan |
| payoff | celebrate | 48.9–54.4 | 2560–2568 | – | เรือกอและกลับบ้านยามค่ำ / ไฟเรือเรียงปากแม่น้ำบางนรา หน้าเมืองนราธิวาส | dusk; the fleet comes home lit, the bank crowded, the town's lamps; the cover's kolek moored lit (callout เรือกอและ) |
| today | today | 54.6–56.8 | 2568–2569 | – | (end card) ทักษิณราชตำหนัก ชนรักศาสนา | in close on the lit kolek in the mouth at night, the town lit behind |

## v1 build notes
- Code: `src/cities/narathiwat/` (places, timeline, actors, models, Landmarks, index, geo), `scripts/soundtrack_narathiwat.py`.
  The generic parts (Figure, Box, Launch, Flag, Hall) come from Trat's models; the kolek, the mosque, the Buddha, the palace,
  stilt houses, racks, casuarinas, the wau and people's headwear are Narathiwat's own (`models.tsx`).
- The gulf is matte (roughness 0.6) and the Buddha's gold roughness 0.55, so neither flares at the low payoff sun.
- Tracks along the real roads (ทล.42, 4084, 4055) appear at the end of the fishing beat (ราว 2440s) so the town's procession and
  the 2516 cars have a road; ทล.4136 up the coast in the grow beat. Engine bridges where they cross the Bang Nara.
- The town's ground, houses and the inland paddies all come inside the fishing beat (the counter moving 2323–2448); the
  modern town and its blocks inside the grow beat (2518–2548); nothing grows on a counter jump.

## v1 still pass (cloud)

- Contact sheet: `docs/briefs/narathiwat_v1_contact.jpg` (12 stills, 1.0 s … 58.7 s).
- Fixed on stills: the mosque beat wider and higher, with its clearing widened, so the hall stands clear of the forest; the
  Buddha remodelled as a seated figure (lap, torso, shoulders, arms, the raised right hand, head with ushnisha and finial)
  after a first pass read as a gold blob; the palace camera now from the south-east, so the cars come along the shore road
  and up the drive; the grow callouts moved below their anchors, clear of the caption; the beach camera raised to 40°, so the
  families read in front of the casuarinas; the kite string now runs from a child's hand to the wau.
- Khao Kong's crown and the palace hill are cleared in 1880/1890 (inside the fishing beat), and the sprawl starts from
  2000, so no tree falls on a year the counter jumps over.
- Soundtrack: gambus plucks, serunai, rebana and gongs in D; −16.0 LUFS, −2.2 dBTP; score +2.3 LU over the effects,
  ambience −11.4 LU under the score. `npm run check`: 0 errors.
- Lead review (finale too dim): the payoff and finale now look from the sea in the north-east up the river mouth, so the
  village and the town lights stand behind the boat; the callback kolek is broadside, close (dist 8.6→8.2), filling the
  lower half; its painted hull catches warm lamplight (matte emissive + a low warm point light on the camera side; the sail
  kept low so bloom does not blow it out); seven more lit kolek moored along the mouth; bigger bank lamps with lit windows;
  a pale moon rim on the water and a cool fill from the sea. Luma over 56.7–59.7 s: 78.3 → 76.8, no step. The town's
  mosque is not modelled (its riverside site not verified), so its lights are not shown separately.
- [local] pre-render notes: the Bang Nara now ends on the coastline, so the engine's river bank strips no longer jut into
  the gulf in front of the finale kolek, which is moored just off the mouth in open water (`CALLBACK_AT` [9.2, -7.1]); the
  palace shot looks from the land side over the residence to the bay (el 48-52, whole and centred at 33.0 s, no hill in
  front); the subs at 18.7,
  26.7, 33.0 and 41.0 s cut to one line each. Stills: `docs/briefs/narathiwat_fix/`.
- Finale lanterns (owner: show the finale in every city; engine `finaleAt` / `finaleSpread` from engine/finale-culling):
  `finale: 'lanterns'`, `finaleAt` [-8.6, 5.9] (over the town and the hills behind it, ~30 out from the closing camera),
  `finaleSpread` 0.35. The closing camera now tilts up (el 11.5, dist 13.5→13.1) so the sky over the town shows above the
  kolek, which stays in the lower middle in front of the lanterns. Stills: `docs/briefs/narathiwat_fix/finale_f1680.jpg`,
  `finale_f1740.jpg`, `finale_f1785.jpg` (56.0, 58.0, 59.5 s).
- Fact fix ([local]): พระพุทธทักษิณมิ่งมงคล is ปางปฐมเทศนา (cross-legged; sources: travel.trueid.net, gotoknow.org). The model
  was mirrored: the image faces +z, so its right is -x; the raised right forearm and hand now sit at -x, the forearm runs
  from the elbow up to the hand at the chest, and the left forearm runs from the left elbow down to the hand in the lap
  at +x. Close still:
  `docs/briefs/narathiwat_fix/buddha_close_f0830.jpg`.
