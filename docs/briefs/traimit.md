# Landmark brief: หลวงพ่อทองคำ, Wat Traimit (experiment episode with a voice-over)

60 s, 9:16, Thai voice-over, posted as an Instagram **trial reel** (non-followers first, share-on set to manual).
A landmark reel, not a province clip: the province series stays code only, with no generated voice.
Status: stills passed (owner, 23 Dec: "render"); rendered on a rented L40S (25.11 credits: a first render to review, then the fixes). Two upload files, same picture:
`out/traimit_social.mp4` (voice) and `out/traimit_novoice_social.mp4`. Not posted yet.
Their sound is muxed from the wavs at AAC 320k: at `encode`'s 192k the codec pushed the no-voice drums (18-22 s) to -0.1 dBTP.

## Decisions (owner)
- Chiang Mai's own story was dropped (repeats the old clip); หลวงพ่อขาว was dropped (no source for the white paint).
- "เลือกจากที่ตามตำนานได้": Wat Traimit was picked over วัดพะเยาว์ (Saraburi, kept for a second episode) and พระแก้วมรกต.
- Voice: a woman's voice. Alisa (`WSrFXLNqqWiHEmjFIAR7`, eleven_v4), two takes: `public/vo/traimit_alisa_1.mp3`
  (40.8 s) and `_2.mp3` (41.9 s). Six takes in three voices cost ~1,623 of the 5,000 ElevenLabs credits approved.
- Cover A. Any take of the woman's voice: take 1 is used (the tighter one).
- "เส้นเรื่องมุมมองการเล่าและองค์ประกอบจะต้องแปลกใหม่ หลากหลายและสวยงาม" is about the **pictures, not the script**
  (owner). A rewrite told by the plaster was recorded (~583 credits) and thrown away: the script below stands.
- A legend may be told where it cannot all be confirmed, "เพราะคือตำนาน" (owner, 23 Dec): the rope stays in the script.
  Dates and names stated as fact are still checked, and the legend keeps its "เล่ากันว่า / เชื่อกันว่า".
- The render may go on a rented Higgsfield GPU (owner, 23 Dec). This container needs ~20 s a frame.
- Cover text: yellow line "ตำนานใน 1 นาที", the legend's name big (หลวงพ่อทองคำ), the hook small under it.

## Script (as recorded) and the ten shots
Seconds live in `timeline.ts` (LINES, SHOTS), cut on take 1. Every shot is a different kind of picture.
| s | shot | composition | voice |
|---|---|---|---|
| 0-7 | cover | a miniature land tile, villagers plastering the giant image | ใครจะไปเชื่อว่า พระทองคำหนักห้าตันครึ่ง จะรอดสายตาข้าศึก ด้วยปูนขาวชั้นเดียว |
| 7-12 | hall | a frame in a frame in a frame, gold at the end, its double in the floor | เชื่อกันว่า ท่านสร้างตั้งแต่สมัยสุโขทัย |
| 12-18 | inside | from behind the plaster, looking out as it closes stroke by stroke | เล่ากันว่า เมื่อสงครามมาถึง มีคนโบกปูนทับท่านไว้ทั้งองค์ |
| 18-22 | torch | one face, one moving light, spear tips along the bottom | (silent) |
| 22-27 | lamps | straight down: a ring of keepers, their lamps going out round the circle | แล้วความลับนั้น ก็หายไปพร้อมคนที่รู้ |
| 27-32 | river | flat paper cut-out; white above the water, gold in the reflection | ท่านถูกย้ายมากรุงเทพฯ ในฐานะพระปูนธรรมดา |
| 32-38 | tin | locked symmetrical frame, the gold shops grow, people hurry by, then rain | ยี่สิบปีที่วัดไตรมิตร คนเดินผ่าน โดยไม่มีใครรู้ |
| 38-45 | crack | macro: the plaster as a landscape, the rope going strand by strand | จนพฤษภาคม 2498 ระหว่างย้าย เชือกขาด ปูนแตกออก |
| 45-51 | burst | from the floor, the flakes round the lens, gold with rays | (none) |
| 51-60 | today | the building cut open: one flake under glass, then up through the floor to the gold | ของล้ำค่าที่สุด บางทีก็อยู่ตรงหน้าเรามาตลอด |

Two mixes from `scripts/soundtrack_traimit.py`: `soundtrack_traimit.wav` (voice 4-7 LU over a score that is never
ducked) and `soundtrack_traimit_novoice.wav`. Compositions `Traimit` and `TraimitNoVoice`; the picture is the same,
so render once and swap the sound.

## Facts (search summaries only; check against the temple's own text before the script is locked)
| fact | use | confidence |
|---|---|---|
| Moved to วัดสามจีน (ไตรมิตร) 2478 | caption | consistent |
| Gold found 2498, during a move | caption, "พฤษภาคม" only | year consistent; day is 25 or 26 May |
| The rope parted | voice | English sources only; a second Thai search (23 Dec) did not confirm. "เชือกขาด" can be cut from the take without re-recording |
| ~5.5 tonnes | hook | "กว่า 5 ตัน" in Silpa-Mag, 5.5 elsewhere |
| Sukhothai period | "เชื่อกันว่า" | dated by style |
| Plastered to hide it in war | "เล่ากันว่า" | usual explanation, no record |
| Came to Bangkok (วัดพระยาไกร) | no year | 2344 or Rama III's reign |
| In the present มณฑป 2551 | not used | consistent |
| Kept ~20 years under a plain tin roof | picture | English sources |
| Pieces of the plaster are shown in the มณฑป's exhibition | picture (today) | MGR Online 2552 and English guides; the floor varies, the exhibit may have changed |

Not used: gold purity, "nine parts".
Sources: mgronline.com/qol/detail/9520000010841, silpa-mag.com/history/article_42491, silpa-mag.com/culture/article_134422, en.wikipedia.org/wiki/Golden_Buddha_(statue),
en.wikipedia.org/wiki/Wat_Traimit

Artistic, no source: the boat to Bangkok, the ring of lamp keepers, the soldiers with torches, the hall's look, one
flake in one case. The มณฑป is a cut-away stage set, not a survey.

## Respect
Fire never touches the image; cracks stay off the face; nobody stands above its head; the fall itself is not shown.

## Style frames (`src/landmarks/traimit/cover.tsx`, compositions TraimitLay / TraimitCrack / TraimitFall)
- **A, Lay (pick):** villagers on bamboo plaster over the gold as smoke rises behind. Half made by hand at frame 0 and
  changing shape, the cover rule that gave the best skip rates (experiments §17-§20).
- **B, Crack:** the plaster image, the crack opening from the chest, one monk.
- **C, Fall:** 2498, two teams on ropes, the shell coming away.

Representative, not surveyed: the river and the land round the temple are provisional until a geo pass; the image is
modelled from its general form (Sukhothai, มารวิชัย, ~3 m across the lap), not from photographs. Ask the owner for photos.

## Model (`src/landmarks/traimit/`)
`buddha.ts` is one signed-distance form meshed with surface nets (gold skin and a plaster skin); `Image.tsx` holds the
materials and the shell shader (`crack` / `split` / `lay` / `burst`); `People.tsx` the posed figures; `kit.tsx` a stage
with its own camera and lens; `cover` / `night` / `journey` / `gold.tsx` the shots; `Film.tsx` the cut and the words.
