// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/samutsakhon.md; the owner delegated the pick, 25 Dec 2569): hero / port / barge / canal /
// salt / rail / fleet / road / grow / dusk / today. One exact year is held: 2516 (ถนนพระรามที่ 2 opened 1 Apr 1973). Every
// other era keeps moving and reads "ราว": the founding of สาครบุรี (ราว 2091, one chronicle year), the legend of พันท้ายนรสิงห์
// (ราว 2247, the chronicle; disputed as a person), the dig of คลองมหาชัย (begun 2248, unfinished at 2251/2252), the salt pans
// (a period), the Tha Chin railway (29 Dec 2447 on one page, 1905 in another: disputed) and the fishing fleet (a period). The
// landing year (today) is exact.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {DUSK_AT, KHOKKHAM, PIER_MC, STATION} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant salt raker on the pans by the mouth, the whole tile from the bay in the south (the town at the centre)
export const COVER_AZ = -4;
export const COVER_EL = 36;
const C0: Key = [0, 12, 8, 4, 300, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, 11, 8, 5, 282, COVER_AZ + 3, COVER_EL - 1, 30];
// ราว 2091: junks moored at บ้านท่าจีน, porters carrying their loads up the bank; seen from the south-west across the river
const PT_IN: Key = [4.6, PIER_MC[0] - 0.4, 0.5, PIER_MC[1] + 0.4, 22, -32, 40, 30];
const PT_END: Key = [8.6, PIER_MC[0] - 0.3, 0.5, PIER_MC[1] - 0.7, 16, -4, 42, 30];
// ราว 2247: the royal barge on the winding canal at โคกขาม, seen from the south-east
// (v3: aimed at the barge on the smoothed canal, and higher so the trees south-east of the canal stay below the barge)
const BG_IN: Key = [10.9, KHOKKHAM[0] + 4.7, 0.5, KHOKKHAM[1] + 2.3, 20, 26, 50, 30];
const BG_END: Key = [14.9, KHOKKHAM[0] + 6.1, 0.5, KHOKKHAM[1] + 2.8, 16, 40, 50, 30];
// (the camera aims ~1.2 behind the face, toward the old canal, so the face sits mid-frame with the next gang beyond it)
// ราว 2248: the dig. v4 (owner: "no digger can be seen"): the levy digs in gangs, every stretch at once; the camera stays close
// on the first gang's face (dug west from the old canal at โคกขาม) with the next gangs strung out beyond it along the cut,
// then rises away south to the pans as the stretches join and the water runs through
const CN_IN: Key = [15.9, 36.1, 0.3, -15.35, 11, 72, 48, 30];
const CN_MID: Key = [18.4, 33.8, 0.3, -14.3, 10.5, 80, 46, 30];
const CN_END: Key = [20.6, 31.8, 0.3, -13.4, 13.5, 86, 46, 30];
// the salt pans east of the mouth: the first pans already made, the rakers at work, the fields filling white
const SL_IN: Key = [22.2, 21.2, 0.3, 18.2, 17, -24, 40, 30];
const SL_END: Key = [26.4, 20.2, 0.3, 18.9, 15, -44, 39, 30];
// ราว 2447: the train pulls in to Mahachai; passengers walk to the pier and the ferry crosses to ท่าฉลอม, seen from the
// south-west, looking up the line (the train comes toward the lens and stays in frame)
const RL_IN: Key = [28.4, STATION[0] + 1.4, 0.5, STATION[1] - 0.8, 20, -64, 38, 30];
const RL_END: Key = [31.6, STATION[0] + 0.3, 0.5, STATION[1] - 0.1, 17, -40, 38, 30];
// the fishing fleet comes up the river to the fish landings, seen from the far bank (south-west)
const FL_IN: Key = [33.8, 1.4, 0.5, 2.8, 22, 128, 40, 30];
const FL_END: Key = [37.0, 0.6, 0.5, 1.8, 18, 150, 40, 30];
// 2516: ถนนพระรามที่ 2 open; the first cars cross the Tha Chin on the new bridge, seen from the north
const RD_IN: Key = [39.0, -11.5, 0.5, 0.6, 28, 196, 40, 30];
const RD_END: Key = [42.0, -10.5, 0.5, 0.2, 24, 214, 40, 30];
// the grow shot: the town spreading along Rama II and the river, wide from the north
const GR_IN: Key = [43.8, 4, 1, -6, 170, 192, 46, 30];
const GR_END: Key = [48.8, 5, 1, -2, 166, 172, 45, 30];
// the payoff and the finale: the mouth at dusk from the pans to its east, looking west down the river to the sea: the pans
// pink-gold in the foreground with the raker heaping salt (the cover's callback), the lit fleet strung out heading to sea
const DK_IN: Key = [51.4, DUSK_AT[0] - 3.0, 0.3, DUSK_AT[1] + 1.0, 19, 112, 26, 30];
const DK_END: Key = [54.0, DUSK_AT[0] - 3.3, 0.3, DUSK_AT[1] + 1.2, 15.5, 106, 21, 30];
const END: Key = [56.8, DUSK_AT[0] - 3.6, 0.3, DUSK_AT[1] + 1.3, 13, 101, 17, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1536,
  after: 2026,
  camera: [
    ...between(C1, PT_IN, 4),
    ...between(PT_END, BG_IN, 4, 0.6),
    ...between(BG_END, CN_IN, 4, 0.1),
    ...between(CN_END, SL_IN, 6, 1.1),
    ...between(SL_END, RL_IN, 4, 0.3),
    ...between(RL_END, FL_IN, 4),
    ...between(FL_END, RD_IN, 4, 0.3),
    ...between(RD_END, GR_IN, 4),
    ...between(GR_END, DK_IN, 4),
    ...between(DK_END, END, 4),
    END,
    [60, DUSK_AT[0] - 3.8, 0.3, DUSK_AT[1] + 1.4, 12.2, 98, 16, 30],
  ],
  beats: [
    {
      // the cover: a giant salt farmer rakes a giant mound of salt on the pans by the mouth. No caption.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1536, 1538],
      camera: [C0, C1],
    },
    {
      // ราว 2091 (1548): บ้านท่าจีน, the Chinese junks' landing, made the town of สาครบุรี (Thailex; en.wiki). One chronicle
      // year, no day: not held
      id: 'port',
      kind: 'trade',
      t: [3.0, 9.0],
      year: [1542, 1552],
      caption: {t0: 3.2, t1: 8.8, title: 'บ้านท่าจีน ท่าเรือสำเภา', sub: 'ราว พ.ศ. 2091 ยกขึ้นเป็นเมืองสาครบุรี'},
      era: 'อยุธยา',
      camera: [PT_IN, PT_END],
    },
    {
      // ราว 2247 (จ.ศ. 1066): King Sua's barge runs down the winding canal at โคกขาม, its prow strikes a branch and breaks; the
      // steersman พันท้ายนรสิงห์ asks for the penalty (the chronicle; historians doubt the person). Not held
      id: 'barge',
      kind: 'procession',
      t: [9.3, 15.3],
      year: [1698, 1704.3],
      caption: {t0: 9.4, t1: 15.1, title: 'ตำนานพันท้ายนรสิงห์', sub: 'ราว พ.ศ. 2247 หัวเรือพระที่นั่งหักที่โคกขาม'},
      // anchored on the bend where the prow breaks (bargeAt at BREAK_K on KHOKKHAM_OLD: 42.75, -10.0)
      callouts: [{label: 'โคกขาม', dx: 120, dy: -150, p: [42.75, 0.3, -10.0], t0: 12.4, t1: 15.0}],
      camera: [BG_IN, BG_END],
    },
    {
      // คลองมหาชัย: dug from 2248 by ~30,000 men to cut out the bends (silpa-mag); unfinished when the king died (2251/2252)
      id: 'canal',
      kind: 'build',
      t: [15.6, 21.4],
      year: [1704.4, 1712],
      caption: {t0: 15.7, t1: 21.2, title: 'ขุดคลองมหาชัย', sub: 'ราว พ.ศ. 2248 เกณฑ์คนสามหมื่น ขุดคลองลัดตรง'},
      camera: [CN_IN, CN_MID, CN_END],
    },
    {
      // the salt pans on the coast (a period: families have worked them for over a century, khaosod / TSRI); no year named
      id: 'salt',
      kind: 'trade',
      t: [21.7, 26.7],
      year: [1790, 1880],
      caption: {t0: 21.8, t1: 26.5, title: 'นาเกลือริมทะเล', sub: 'กังหันลมวิดน้ำทะเลเข้านา ตากแดดจนเป็นเกลือ'},
      era: 'รัตนโกสินทร์',
      camera: [SL_IN, SL_END],
    },
    {
      // the Tha Chin railway from คลองสาน to Mahachai: 29 Dec 2447 (en.wiki, Mahachai station) or 1905 (Kakizaki 2009):
      // disputed, not held
      id: 'rail',
      kind: 'arrive',
      t: [27.0, 32.0],
      year: [1901, 1908],
      caption: {t0: 27.1, t1: 31.8, title: 'รถไฟสายท่าจีนถึงมหาชัย', sub: 'ราว พ.ศ. 2447 ต่อเรือข้ามฟากไปท่าฉลอม'},
      camera: [RL_IN, RL_END],
    },
    {
      // the motor fishing fleet and the fish landings on the Tha Chin (a period, after the war); no year named
      id: 'fleet',
      kind: 'trade',
      t: [32.3, 37.3],
      year: [1950, 1968],
      caption: {t0: 32.4, t1: 37.1, title: 'เรือประมงมหาชัย', sub: 'เรือลากอวนขนปลาขึ้นแพปลาริมท่าจีน'},
      camera: [FL_IN, FL_END],
    },
    {
      // 1 เม.ย. 2516 (1 Apr 1973, en.wiki; built 1970-73): ถนนธนบุรี-ปากท่อ, ถนนพระรามที่ 2, opens: held
      id: 'road',
      kind: 'arrive',
      t: [37.6, 42.4],
      year: {hold: 1973},
      caption: {t0: 37.7, t1: 42.2, title: 'ถนนพระรามที่ 2 เปิดใช้', sub: '1 เม.ย. 2516 ถนนสายใต้ข้ามแม่น้ำท่าจีน'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'แม่น้ำท่าจีน', dx: -120, dy: -150, p: [-12.4, 0.3, 4.6], t0: 39.2, t1: 41.5}],
      camera: [RD_IN, RD_END],
    },
    {
      // the grow shot: factories and houses along Rama II and the river (no year named)
      id: 'grow',
      kind: 'grow',
      t: [42.6, 49.5],
      year: [1974, 2012],
      caption: {t0: 42.7, t1: 49.3, title: 'เมืองมหาชัยขยายตัว', sub: 'โรงงานอาหารทะเล บ้านเรือนตามถนนพระราม 2'},
      camera: [GR_IN, GR_END],
    },
    {
      // the payoff: the mouth at dusk, the fleet lit, the salt pans pink-gold with their mounds (the cover's salt: the callback)
      id: 'dusk',
      kind: 'celebrate',
      t: [49.8, 54.4],
      year: [2013, 2025.5],
      caption: {t0: 49.9, t1: 54.2, title: 'ปากอ่าวมหาชัยยามเย็น', sub: 'เรือประมงจุดไฟ กองเกลือเรียงริมนา'},
      callouts: [{label: 'กองเกลือ', dx: 120, dy: -160, p: [DUSK_AT[0], 0.5, DUSK_AT[1]], t0: 51.4, t1: 54.0}],
      camera: [DK_IN, DK_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.8], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
