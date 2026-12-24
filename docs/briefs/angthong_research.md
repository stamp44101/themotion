# Ang Thong: research notes (cloud, 24 Dec 2569)

Free web search and fetch only (no paid tools). Every date on screen was checked against at least one source below. Status
words follow the brief: **ยืนยัน** (sourced), **ราว** (approximate), **ขัดแย้ง** (sources disagree), **ไม่ทราบ** (no source
gives it).

## 1. Story facts
### วิเศษไชยชาญ, the old seat on the Noi
- The royal chronicle first names เมืองวิเศษไชยชาญ in **2127**, during Naresuan's wars with Burma. **ยืนยัน** (th.wiki
  อำเภอวิเศษชัยชาญ; th.wiki จังหวัดอ่างทอง). This is the clip's one held year.
- The town stood on the Noi, the main waterway of the western plain in the Ayutthaya period.

### วัดป่าโมก: the reclining image moved from the eroding bank
- The Chao Phraya ate the bank under the old viharn. The image (~22 m, gilt) was moved inland on rollers, by royal command,
  in the late Ayutthaya period. Several sources give **2269**. Some name ท้ายสระ and others บรมโกศ (who led the work as
  Uparat). **ขัดแย้ง.** Distance moved: ~150–168 m (**ราว**). (th.wiki วัดป่าโมกวรวิหาร; ayutthaya-history; thaiholidayguide.)
- On screen: the counter passes 2263→2275 and the sub says "สมัยอยุธยาตอนปลาย". No year is named.

### ขุนรองปลัดชู and the อาทมาต volunteers
- ขุนรองปลัดชู, an official of Wiset Chai Chan, led a volunteer company of skilled swordsmen against the Burmese at the
  Wa Khao beach (หาดหว้าขาว), in the Alaungpaya war, **ราว 2302**. The force is 400 men in one chronicle version and larger
  in others. **ขัดแย้ง.** They were overwhelmed, and the leader was trampled by elephants (not shown). (naewna; silpa-mag.)
- His monument stands at วัดสี่ร้อย / บางจัก (OSM 14.5539, 100.3644). It is drawn there as the beat's place.

### The move to บางแก้ว
- The Noi shallowed. Rama II tried to dam and divert it (**2356**). The provincial seat was then moved to บางแก้ว on the
  Chao Phraya. **No source gives the year of the move (ไม่ทราบ).** Sources say "สมัยรัชกาลที่ 2" or "ต้นรัตนโกสินทร์".
  On screen the counter passes 2356→2368 and no year is named.

### Rice and the name
- The name อ่างทอง has three explanations: the golden fields like a golden bowl; the gold-washing basins of the old trade;
  and a pond or bowl named in a legend. **ขัดแย้ง.** The sub uses the image only ("ท้องทุ่งเหลืองอร่ามดั่งอ่างทองคำ") and
  claims no origin.

### วัดขุนอินทประมูล
- A brick-and-stucco reclining image (~50 m) from the Sukhothai/Ayutthaya period, standing open after its viharn fell. It is
  often called the longest in Thailand; **that claim is disputed**, so the caption does not say it. Shown in the grow beat
  with a callout.

### วัดม่วง: the great seated Buddha
- พระพุทธมหานวมินทร์ศากยมุนีศรีวิเศษชัยชาญ: ปางมารวิชัย, gilt, ~63 m across the lap. Height **92 m** (th.wiki, most travel
  sources) or **95 m** (some). **ขัดแย้ง**; the sub says "สูงราว 92 เมตร". Built ~2533–2551 (travel sources). **ราว.**
  (th.wiki วัดม่วง; en.wiki Great Buddha of Thailand; thaiholidayguide; traveldojo.)

### The drum village
- บ้านเอกราช, ต.เอกราช, อ.ป่าโมก: generations of drum makers (กลองยาว, กลองทัด, temple drums) supplying temples across the
  country. The province slogan opens with "ถิ่นฐานทำกลอง". A drum festival / fair has been held since **ราว 2555**
  (news). The village has a drum museum (museumthailand: Klong Agekaratch). (wongnai; thaipost; lovethailand.)

### Province slogan (verbatim, th.wiki จังหวัดอ่างทอง)
"พระสมเด็จเกษไชโย พระพุทธรูปใหญ่โตวัดม่วง หลวงพ่อสดเหลือหลาย ถิ่นฐานทำกลอง" (the opening words are paraphrased per
edition). The clip uses only "ถิ่นฐานทำกลอง".

### Excluded
- The 2554 flood (within living memory; nothing to build); the San Chao Rong Thong market claim; the "province since 2420"
  claim (unverified).
- Bang Rachan (Sing Buri, off the tile).

## 2. Story places per era (pinned in `geo.ts`)
| era | place | OSM | drawn at |
|---|---|---|---|
| Ayutthaya | วิเศษไชยชาญ (old seat) | amphoe seat on the Noi | WISET [-48.4, -5.2] (**[local]: pin the old site**) |
| Ayutthaya | วัดป่าโมก (old and new viharn) | 14.4822, 100.44838 | PA_MOK [-4.38, 59.97] (drawn 400 m inland) |
| Ayutthaya | ขุนรองปลัดชู memorial | 14.5539, 100.3644 | BANG_CHAK [-48.6, 19.6] |
| Ayutthaya | วัดขุนอินทประมูล | 14.64266, 100.42775 | KHUN_IN [-14.1, -30.3] |
| Rattanakosin | บางแก้ว / city pillar | 14.58823, 100.45396 | origin [0, 0] |
| Rattanakosin | ศาลากลาง, วัดไชยสงคราม | OSM | CITY_HALL, CHAI_SONGKHRAM |
| Today | วัดม่วง | 14.5932, 100.3776 | WAT_MUANG [-41.1, -0.9] (360 m north of OSM, clear of 3195) |
| Today | บ้านเอกราช drum village | **not in OSM** | DRUMS [-11.6, 59.2] (**[local]: pin**) |

## 3. Layout audit (v1)
Every hand-placed coordinate was checked by `npm run check` (`check_story`):
- The roads were rerouted off the Chao Phraya in three places: 309N at z −18..−23, and 309S at z ≈ 10 and at z 34–38.
- Wiset's houses were moved east, off the Noi. The Wiset site was removed so 3195 can run through the old town.
- Wat Muang's site was cut to r 5.6 and the image moved north, so 3195 passes south of it.
- The fair and the drum village were moved off Route 33.
- The occupancy map holds the Wiset houses (2127–2369) and the drum shells (from 2483).
- Barges and ferries stay in the channel. The haul, the carts, the marchers and the porters are all on land.

## 4. Sources
- th.wikipedia.org/wiki/จังหวัดอ่างทอง · อำเภอวิเศษชัยชาญ · วัดป่าโมกวรวิหาร · วัดขุนอินทประมูล · วัดม่วง_(จังหวัดอ่างทอง)
- en.wikipedia: Great Buddha of Thailand; Ang Thong Province (wikiwand)
- www.naewna.com/likesara/676988 · www.silpa-mag.com/?p=10712 · www.silpa-mag.com/?p=10171 (Khun Rong Palat Chu)
- www.thaiholidayguide.com/attraction/wat-pa-mok-worawihan/ · /attraction/wat-muang/ · www.traveldojo.com/great-buddha-of-thailand
- www.wongnai.com/attractions/324531Pc · www.thaipost.net/district-news/363078/ · www.thaipost.net/district-news/611889/
- www.museumthailand.com/en/museum/Klong-Agekaratch · www.lovethailand.org (หมู่บ้านทำกลอง; วัดป่าโมกวรวิหาร)
- www.sanook.com/travel/1405073/ · travel.trueid.net (Ang Thong temples) · www.khaosod.co.th/lifestyle/news_9416587
- OSM via overpass.private.coffee (see `angthong_onep/README.md`)
