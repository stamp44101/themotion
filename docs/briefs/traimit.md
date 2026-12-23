# Landmark brief: หลวงพ่อทองคำ, Wat Traimit (experiment episode with a voice-over)

60 s, 9:16, Thai voice-over, posted as an Instagram **trial reel** (non-followers first, share-on set to manual).
A landmark reel, not a province clip: the province series stays code only, with no generated voice.
Status: style frames sent; the owner picks the cover and the voice take. Nothing else is built yet.

## Decisions (owner)
- Chiang Mai's own story was dropped (repeats the old clip); หลวงพ่อขาว was dropped (no source for the white paint).
- "เลือกจากที่ตามตำนานได้": Wat Traimit was picked over วัดพะเยาว์ (Saraburi, kept for a second episode) and พระแก้วมรกต.
- Voice: a woman's voice. Alisa (`WSrFXLNqqWiHEmjFIAR7`, eleven_v4), two takes: `public/vo/traimit_alisa_1.mp3`
  (40.8 s) and `_2.mp3` (41.9 s). Six takes in three voices cost ~1,623 of the 5,000 ElevenLabs credits approved.
- Cover text: yellow line "ตำนานใน 1 นาที", the legend's name big (หลวงพ่อทองคำ), the hook small under it.

## Script (as recorded)
| s | picture | voice |
|---|---|---|
| 0-4 | cover | ใครจะไปเชื่อว่า พระทองคำหนักห้าตันครึ่ง จะรอดสายตาข้าศึก ด้วยปูนขาวชั้นเดียว |
| 4-10 | the gold image in its old hall | เชื่อกันว่า ท่านสร้างตั้งแต่สมัยสุโขทัย |
| 10-20 | war on the horizon, people plastering | เล่ากันว่า เมื่อสงครามมาถึง มีคนโบกปูนทับท่านไว้ทั้งองค์ |
| 20-27 | torchlight passes over the face, the score stops | (3 s silent) แล้วความลับนั้น ก็หายไปพร้อมคนที่รู้ |
| 27-35 | by boat to Bangkok | ท่านถูกย้ายมากรุงเทพฯ ในฐานะพระปูนธรรมดา |
| 35-42 | Yaowarat grows round the image | ยี่สิบปีที่วัดไตรมิตร คนเดินผ่าน โดยไม่มีใครรู้ |
| 42-50 | the rope parts, the plaster breaks, gold | จนพฤษภาคม 2498 ระหว่างย้าย เชือกขาด ปูนแตกออก |
| 50-56 | the mondop today | ของล้ำค่าที่สุด บางทีก็อยู่ตรงหน้าเรามาตลอด |
| 56-60 | end card | (none) |

The hook runs ~6.6 s in Alisa's takes, not 4: time the beats on the chosen take, not on this table.

## Facts (search summaries only; check against the temple's own text before the script is locked)
| fact | use | confidence |
|---|---|---|
| Moved to วัดสามจีน (ไตรมิตร) 2478 | caption | consistent |
| Gold found 2498, during a move | caption, "พฤษภาคม" only | year consistent; day is 25 or 26 May |
| The rope parted | voice | English sources only; Thai search did not confirm |
| ~5.5 tonnes | hook | "กว่า 5 ตัน" in Silpa-Mag, 5.5 elsewhere |
| Sukhothai period | "เชื่อกันว่า" | dated by style |
| Plastered to hide it in war | "เล่ากันว่า" | usual explanation, no record |
| Came to Bangkok (วัดพระยาไกร) | no year | 2344 or Rama III's reign |
| In the present มณฑป 2551 | caption | consistent |

Not used: gold purity, "nine parts".
Sources: silpa-mag.com/history/article_42491, silpa-mag.com/culture/article_134422, en.wikipedia.org/wiki/Golden_Buddha_(statue),
en.wikipedia.org/wiki/Wat_Traimit

## Respect
Fire never touches the image; cracks stay off the face; nobody stands above its head; the fall itself is not shown.

## Style frames (`src/styleframes/traimitCover.tsx`, compositions TraimitLay / TraimitCrack / TraimitFall)
- **A, Lay (pick):** villagers on bamboo plaster over the gold as smoke rises behind. Half made by hand at frame 0 and
  changing shape, the cover rule that gave the best skip rates (experiments §17-§20).
- **B, Crack:** the plaster image, the crack opening from the chest, one monk.
- **C, Fall:** 2498, two teams on ropes, the shell coming away.

Representative, not surveyed: the river and the land round the temple are provisional until a geo pass; the image is
modelled from its general form (Sukhothai, มารวิชัย, ~3 m across the lap), not from photographs. Ask the owner for photos.

## Model (`src/landmarks/traimit/`)
`buddha.ts` is one signed-distance form meshed with surface nets (gold skin and a plaster skin); `Image.tsx` holds the
materials and the shell shader (`crack` / `split` / `lay`, `k` 0..1); `People.tsx` the posed figures.
