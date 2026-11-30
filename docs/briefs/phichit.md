# Phichit (พิจิตร, เมืองชาละวัน): brief

Research and map by cloud alone (no [gemini] / [local] pass), 30 Nov 2569: `phichit_research.md` (6 parts) and
`phichit_onep/` (17 pins, OSM, imagery maps; README there).

**The owner delegated every gate of this city to cloud** ("ปกติเสนออะไรทึ่สุดผมก็เอาอันนัันแหละ ทำแทนผมทีนะ" / "ให้ตอนจน
เหลือแค่ส่งงานหา local พร้อมให้เรนเดอร์ แล้วเรียกผมแล้วกัน"): the cover pick, storyline v1 and the v1 stills pass below are
cloud's own calls, taken without stopping for approval.

## Cover: A1, cloud's pick under the owner's delegation (30 Nov)
`phichit_styleframes.jpg` (0/1/2/3 s), code `src/styleframes/phichit.tsx` (`PhichitStyleA1`, `A2`, `B`), hero pieces in
`src/cities/phichit/hero.tsx`. All three lie on the real tile (the Nan, the old Nan round the old city, Bueng Si Fai) at
legend scale, half made by hand at frame 0 and changing shape (experiments §17-§20).
- **A1 ชาละวันไม้แกะ (picked).** A crocodile ~4.5 km long carved from a teak log: at frame 0 the head and front half are cut
  (faceted chisel marks), the hind half is still barked log; a chisel and mallet bite back to the tail by 2 s, chips flying;
  then the wood turns to living skin, the straight log bends into an S, the jaw opens on the glowing crystal (แก้ววิเศษ of
  the ร.2 play) and the tail sweeps. Identity: the province's nickname (เมืองชาละวัน), its slogan's last line and its
  aquatic animal; it comes back at the payoff as the 38 m statue at Bueng Si Fai.
- **A2 ชาละวันปั้นดิน.** The same crocodile modelled in grey clay from a lump, finished as a green statue. Reads less: grey
  on the green plain, and the change at 2 s is only a colour.
- **B เรือยาว.** A long boat adzed from a log, painted, rowers sit in. Thin at thumbnail size; no giant.
- Why A1: the creature is the strongest item on the hero menu; wood-to-flesh plus the bend is a change of shape you can see
  at 1 s; the open loop ("why a crocodile?") is paid by the statue.

## Map in one paragraph
Two rivers 6 km apart: the old Nan (แม่น้ำพิจิตร, ~30 m today) wraps the old city's west and south at the tile's south-west;
the Nan (~110 m) runs through today's town in the east. The town and Wat Tha Luang are on the Nan's south-west bank; the
railway and Phichit station are on the north-east bank, across the river. Bueng Si Fai (~2.3 × 3.7 km) lies between them,
the Chalawan statue on its north-east shore 1.8 km SW of Wat Tha Luang; the provincial hall is 2.5 km SSE. Flat paddy, no
hills. Everything is on one 10.4 km tile at true scale: no far places.

## Years for the screen
| fact | status | use |
|---|---|---|
| Phraya Khotabong founds the city ("พ.ศ. 1601") | **ตำนาน**, the province's own page says the date is unknown | sub line, no year |
| Inner chedi of Wat Mahathat, Khmer-script brick | 18th c. BE (letter style), confirmed | not shown |
| Sukhothai-era town (เมืองสระหลวง?) | era confirmed; สระหลวง = Phichit is **disputed** | era label สุโขทัย, no name on screen |
| Luang Pho Phet brought to Wat Nakhon Chum (old city) | Ayutthaya era, temple history, **no year** | sub line, no year |
| Wat Tha Luang founded at Ban Tha Luang | **ยืนยัน 2388** (th.wiki, en.wiki, provincial office) | **held 2388** |
| The Nan changes course, the old Nan silts; the town moves to the new river | reign of Rama V, **no confirmed year** (2424 from snippets only) | sub "สมัย ร.5", no year |
| Luang Pho Phet comes to Wat Tha Luang | Rama V era, **ราว**, no year | sub line, no year |
| Northern line Pak Nam Pho–Phitsanulok and Phichit station open | **ยืนยัน 24 ม.ค. 2450** (old count; = Jan 1908, 2451 in today's count) | **held 2450** |
| Long-boat races in front of Wat Tha Luang begin | ราว 2450 | not shown |
| Phichit municipality, 1.88 km² → 12.017 km² | ยืนยัน 29 พ.ย. 2479 / 2512 | sub line (areas only) |
| Princess Mother park at Bueng Si Fai | ยืนยัน 2527 | not shown |
| Chalawan statue, 38 × 6 × 5 m | size confirmed, **year not found** | callout, no year |

Do not show: the floods (2554 drownings), Chalawan eating anyone, Krai Thong killing him.

## Storyline v1 (cloud's call under the owner's delegation)
```
Hero (0-3 s): Chalawan carved from a teak log, half cut at frame 0, turns to a living crocodile (A1)
  BIG IDENTITY MOVING SURPRISING
Hero sound: the mallet on the chisel, chips; then a deep croak and water
Open loop: "why a crocodile?" -> the payoff: the 38 m statue at Bueng Si Fai (46-54 s)
```
| id | kind | t (s) | counter | held | caption / sub | on screen |
|---|---|---|---|---|---|---|
| hero | legend | 0-3.0 | hidden under the title | - | title พิจิตร / sub "เมืองชาละวัน ริมแม่น้ำน่าน" | the carved crocodile on the plain between the two rivers |
| oldcity | build | 3.0-8.6 | ราว 1843 → 1963 | - | "เมืองเก่าริมน่านสายเดิม" / "ตำนานว่าพระยาโคตรบองสร้างเมือง" | people dig the moat and pile the earthwork round the old city on the old Nan; the chedi rises |
| raft | procession | 8.6-14.6 | ราว 1963 → 2243 | - | "แห่หลวงพ่อเพชรเข้าเมืองเก่า" / "พระเชียงแสนจากเหนือ มาอยู่วัดนครชุม" | a decorated barge carries the golden image down the old Nan, boats and walkers on the banks |
| thaluang | build | 14.6-20.2 | **2388** | **2388 ≥ 1 s** | "ตั้งวัดท่าหลวง" / "สำนักสงฆ์เล็กริมน้ำ บ้านท่าหลวง" | monks' huts and a small sala rise on the bank of the narrow eastern channel |
| shift | disaster | 20.2-26.0 | 2413 → 2433 | - | "แม่น้ำน่านเปลี่ยนทางเดิน" / "น่านหน้าเมืองเก่าตื้นเขิน สมัย ร.5" | wide: the eastern channel widens into the Nan, the old Nan shrinks to a stream with sand bars |
| move | procession | 26.0-32.0 | 2434 → 2449 | - | "ย้ายเมืองตามน้ำมาท่าหลวง" / "หลวงพ่อเพชรตามมาอยู่วัดท่าหลวง" | boats and carts carry the town east; houses go up round Wat Tha Luang |
| rail | arrive | 32.0-38.0 | **2450** | **2450 ≥ 1 s** | "รถไฟสายเหนือถึงพิจิตร" / "สถานีอยู่ฝั่งตรงข้ามเมือง" | a steam train runs down the north-east bank and stops at the station across from the town |
| grow | grow | 38.0-46.0 | 2451 → 2559 | - | "เมืองโตเต็มฝั่งแม่น้ำน่าน" / "เทศบาลขยายจาก 1.9 เป็น 12 ตร.กม." | wide ≥ 160: the town spreads between the Nan and Bueng Si Fai, roads, the hall |
| statue | celebrate | 46.0-54.4 | 2560 → 2568 | - | "พญาชาละวันริมบึงสีไฟ" / "รูปปั้นจระเข้ยาว 38 เมตร" | crowds on the park at the lake's north-east corner; the crocodile statue rises (callback, callout พญาชาละวัน) |
| today | today | 54.6-56.4 | 2569 ≥ 1 s | 2569 | finale + tagline | the whole tile at the cover's distance |

Kinds: legend / build / procession / build / disaster / procession / arrive / grow / celebrate / today: no two alike in a
row, two `build`, the spectacle by 12 s (the barge from 8.6 s). No far places. Every year before 2388 is shown as ราว.
No year is named on screen that the counter does not hold: 1601, 2424, the Luang Pho Phet years, 2479/2512 stay out.
Tagline: "เพลิดเพลินบึงสีไฟ ตำนานเมืองชาละวัน" (the provincial slogan's last lines).
Facts with nothing to show: Monthon Phitsanulok (2435), the district called อำเภอท่าหลวง (2460–2481), Wat Pho Prathap Chang
and King Suea's birthplace (16 km S, off the tile), the long-boat races (~2450 on).
Note for the owner: the station opened on 24 ม.ค. 2450 in the old count (the year then began in April), which is Jan 1908
(2451 in today's count); the counter shows 2450 as the documents do.

## v1 build (cloud, 30 Nov; stills pass taken by cloud under the owner's delegation)
`src/cities/phichit/`, 120 m/unit, origin Wat Tha Luang, everything at true place. Score `scripts/soundtrack_phichit.py`
(ranat, khlui, pi reed, klong and ching; chisel strikes and a croak for the hero), -16.0 LUFS, score +1.6 LU over the
effects, ambience -11.3 LU under the score. `npm run check`: 0 errors, Phichit 0 warnings. Stills: `phichit_v1_contact.jpg`.
- Captions shortened to one line: "แห่หลวงพ่อเพชรเข้าเมือง"; the shift's sub reads "น่านสายเดิมตื้นเขิน สมัย ร.5" because
  the shot of the old Nan drying is its east loop (3.7 km N of the old city), where the two rivers come closest.
- The Nan before the shift is drawn as a narrow channel (land strips over its sides) that opens downstream during the shift;
  the old Nan is drawn at the Nan's width until then and shrinks to today's stream with sand bars.
- The old city: the moat on its north, east and south sides; the old Nan is its west moat (the first ring overlapped it).
  ทล.1068 is drawn ~150 m east of the river and stops at the old city's north end (OSM's river centreline runs over it).
- The railway is hand-drawn on its real line (the engine's rail is axis-aligned; the real line bends 40° at the station).
- Wat Tha Luang is drawn 110 m inland and ถนนบุษบา stops at its gate; the statue is drawn ~5 km of tile-scale long (legend
  scale, 38 m real) on the park at the lake's north-east corner, off ทล.111, facing the lake.
- Fixed on the stills before passing them: the escort boats read as one strip (now pointed hulls, 260 m apart); the barge
  shot was crowded by foreground trees (elevation 47); the shift's wide shot showed neither river clearly (now two medium
  shots); the old Nan's own banks poked through the wider water as a tan "road"; the town's first street showed as asphalt
  in 2443 (now 2453); half-built stilt houses showed as flat roofs on the ground.
- Left as it is: the old city is a small part of the tile on the wide shots (its true size); the lake keeps today's outline.

## v1b (lead's review, 30 Nov)
- The cover's crocodile is now legend scale across most of the tile: 56 units (~6.7 km) long, between the old Nan's east
  loop and the Nan, its tail over the old Nan (the local telling: it lay across the channel, head on one bank and tail on the
  other). The camera is pulled back to 330 so the whole tile is in frame with the top third clear for the title.
- The legendary founding is never held: the counter runs ราว 1843→1963 through the old-city beat and ราว 1963→2243 through
  the barge beat; 1907 and 2099 on the stills are just where it passes.
- 21.5 s and 24.5 s are one beat (`shift`) with one caption, in two shots: the Nan opening, then the old Nan silting.
- The barge is a long red hull with gold gunwales, bow and stern posts and a small pavilion; the move's boats are covered
  boats (curved thatch) instead of houses on hulls; the carts stay on the track on land.
