// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/rayong.md; the owner delegated the pick, 9 Dec 2569): hero / taksin / sunthorn / oldtown /
// gas / estate / grow / samet / today. One held year: 2524 (the gas comes ashore at มาบตาพุด; the valve opened 12 Sep 2524).
// Phraya Tak's camp at วัดลุ่ม is early 1767 CE, which old Thai reckoning writes 2309 and modern writing 2310: the counter
// runs 2309 -> 2310 and holds neither, and no caption names the year. Sunthorn Phu's walk to เมืองแกลง (ราว 2349) and the
// estate's opening (2532 / 2533 in different sources) are named with no year; the counter lands on 2569.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {GAS_LANDING, MERMAID_AT, MTP_C, PAKNAM, STATUE, WAT_LUM} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the mermaid on the whole tile from over the sea (south), the town and the river behind her
export const COVER_AZ = 8;
export const COVER_EL = 36;
const CT: [number, number] = [MERMAID_AT[0] + 14, MERMAID_AT[1] + 2];
const C0: Key = [0, CT[0], 6, CT[1], 300, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, CT[0] - 1, 5, CT[1] - 2, 268, COVER_AZ + 5, COVER_EL - 1, 30];
// Phraya Tak's army comes in from the north-west to วัดลุ่ม and makes camp, seen from the south-west
const TK_IN: Key = [4.6, WAT_LUM[0] - 4.6, 1, WAT_LUM[1] - 4.2, 28, -30, 42, 30];
const TK_END: Key = [9.0, WAT_LUM[0] - 0.8, 1, WAT_LUM[1] - 1.2, 26, -14, 42, 30];
// Sunthorn Phu walks east through the town and is ferried over the river, seen from the south
const SU_IN: Key = [10.6, 4.0, 1, 3.2, 17, 2, 43, 30];
const SU_MID: Key = [12.2, 9.2, 1, 2.6, 16, 8, 43, 30];
const SU_END: Key = [15.2, 14.0, 1, 5.8, 18, 16, 43, 30];
// the old trading street on the river's north bank, from over the river (south)
const OT_IN: Key = [16.8, -5.4, 1, 2.6, 30, -14, 41, 30];
const OT_END: Key = [21.6, -3.6, 1, 1.4, 26, 4, 41, 30];
// the gas comes ashore at มาบตาพุด: the beach and the plant from over the sea (south-east)
const GA_IN: Key = [23.4, GAS_LANDING[0] - 1.0, 1, GAS_LANDING[1] + 1.4, 40, 30, 41, 30];
const GA_END: Key = [28.0, GAS_LANDING[0] - 1.6, 1.4, GAS_LANDING[1] - 0.6, 34, 40, 40, 30];
// the estate rises: มาบตาพุด from the south-east, wider
const ES_IN: Key = [29.8, MTP_C[0] + 4, 1.5, MTP_C[1] + 14, 58, 16, 39, 30];
const ES_END: Key = [34.4, MTP_C[0] + 4, 1.5, MTP_C[1] + 13, 68, 30, 38, 30];
// the grow shot: the whole town from the south, swinging east
const GR_IN: Key = [36.4, -6, 1, 4, 178, -14, 37, 30];
const GR_END: Key = [42.6, -2, 1, 6, 202, 22, 37, 30];
// the payoff: หาดทรายแก้ว on เกาะเสม็ด from over the strait (north-north-east), the mermaid on her rock
const SA_IN: Key = [45.2, STATUE[0] + 2.6, 1, STATUE[1] + 0.8, 34, 166, 40, 30];
const SA_END: Key = [53.6, STATUE[0] + 1.0, 1.2, STATUE[1] + 0.4, 27, 140, 40, 30];
// the landing: the whole tile again at the cover's distance, now a city on the river with the estate at the west edge
const END: Key = [56.4, CT[0] - 1, 5, CT[1] - 2, 300, COVER_AZ, COVER_EL, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1764,
  after: 2026,
  camera: [
    ...between(C1, TK_IN, 4),
    ...between(TK_END, SU_IN, 3),
    ...between(SU_END, OT_IN, 3),
    ...between(OT_END, GA_IN, 3),
    ...between(GA_END, ES_IN, 3),
    ...between(ES_END, GR_IN, 3, 0.1),
    ...between(GR_END, SA_IN, 4, 0.1),
    ...between(SA_END, END, 4),
    END,
    [60, CT[0] - 1, 5, CT[1] - 2, 310, COVER_AZ + 6, COVER_EL, 30],
  ],
  beats: [
    {
      // the cover: the mermaid of พระอภัยมณี at legend scale, the last of her tail carved out of the rock by hand; the fin
      // lifts and slaps the shallows. No caption.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1764, 1765.4],
      camera: [C0, C1],
    },
    {
      // early 1767 CE (2309 old reckoning / 2310 modern): Phraya Tak, out of the siege of Ayutthaya, comes to Rayong and makes
      // camp at วัดลุ่ม; Rayong men join him and drill before the march on Chanthaburi
      id: 'taksin',
      kind: 'procession',
      t: [3.0, 9.4],
      year: [1766.25, 1767.75],
      caption: {t0: 3.2, title: 'พระยาตากตั้งทัพที่วัดลุ่ม', sub: 'ฝ่าวงล้อมอยุธยามาพักพลที่ระยอง ก่อนตีจันทบุรี'},
      era: 'ปลายอยุธยา',
      callouts: [{label: 'วัดลุ่มมหาชัยชุมพล', dx: 120, dy: -150, p: [WAT_LUM[0], 1.0, WAT_LUM[1]], t0: 7.4, t1: 9.2}],
      camera: [TK_IN, TK_END],
    },
    {
      // ราว 2349: Sunthorn Phu walks from บางปลาสร้อย through Rayong toward เมืองแกลง to see his father (no year on screen)
      id: 'sunthorn',
      kind: 'arrive',
      t: [9.7, 15.6],
      year: [1802, 1810],
      caption: {t0: 9.8, title: 'สุนทรภู่เดินผ่านระยอง', sub: 'ไปหาบิดาที่เมืองแกลง เกิดเป็นนิราศเมืองแกลง'},
      era: 'รัตนโกสินทร์',
      camera: [SU_IN, SU_MID, SU_END],
    },
    {
      // the river town: boats bring goods and the fish sauce of ปากน้ำ up to the shophouses of ยมจินดา (no year on screen)
      id: 'oldtown',
      kind: 'trade',
      t: [15.9, 22.0],
      year: [1905, 1930],
      caption: {t0: 16.0, title: 'ย่านการค้าริมแม่น้ำระยอง', sub: 'ถนนยมจินดา เรือสินค้า และน้ำปลาระยอง'},
      callouts: [{label: 'ถนนยมจินดา', dx: -120, dy: -150, p: [-3.2, 0.8, 1.4], t0: 19.0, t1: 21.8}],
      camera: [OT_IN, OT_END],
    },
    {
      // 2524: the pipe from the Erawan field comes ashore at มาบตาพุด; the valve opened on 12 Sep 2524
      id: 'gas',
      kind: 'discover',
      t: [22.3, 28.6],
      year: {hold: 1981},
      caption: {t0: 22.4, title: 'ท่อก๊าซขึ้นฝั่งที่มาบตาพุด', sub: 'ก๊าซจากแหล่งเอราวัณ ท่อใต้ทะเลราว 425 กม.'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'มาบตาพุด', dx: -120, dy: -150, p: [GAS_LANDING[0] - 1, 1.0, GAS_LANDING[1] - 4], t0: 25.6, t1: 28.4}],
      camera: [GA_IN, GA_END],
    },
    {
      // the estate and its deep-sea port go up (opened 2532 or 2533 by different sources: no year on screen)
      id: 'estate',
      kind: 'build',
      t: [28.9, 35.2],
      year: [1983, 1996],
      caption: {t0: 29.0, title: 'นิคมมาบตาพุดผุดขึ้น', sub: 'หัวใจอีสเทิร์นซีบอร์ด ศูนย์ปิโตรเคมีใหญ่สุดของไทย'},
      camera: [ES_IN, ES_END],
    },
    {
      // the grow shot: the town fills the plain between the bypass and the river
      id: 'grow',
      kind: 'grow',
      t: [35.5, 43.6],
      year: [1997, 2016],
      caption: {t0: 35.6, title: 'ระยองโตเป็นเมืองโรงงาน', sub: 'จากเมืองน้ำปลา สู่เมืองท่าและโรงงาน'},
      callouts: [{label: 'ปากน้ำระยอง', dx: 120, dy: -150, p: [PAKNAM[0], 0.6, PAKNAM[1]], t0: 40.4, t1: 43.2}],
      camera: [GR_IN, GR_END],
    },
    {
      // the payoff: หาดทรายแก้ว on เกาะเสม็ด, the ferries in from บ้านเพ, the crowd on the sand, and the mermaid on her rock
      // (the cover's giant, now at the statue's size: the callback)
      id: 'samet',
      kind: 'celebrate',
      t: [44.0, 53.9],
      year: [2017, 2025.5],
      caption: {t0: 44.1, t1: 53.5, title: 'นางเงือกแห่งเกาะเสม็ด', sub: 'รูปปั้นพระอภัยมณีกับนางเงือกที่หาดทรายแก้ว'},
      callouts: [{label: 'หาดทรายแก้ว', dx: -130, dy: -160, p: [STATUE[0], 1.6, STATUE[1]], t0: 46.8, t1: 53.4}],
      camera: [SA_IN, SA_END],
    },
    {id: 'today', kind: 'today', t: [54.1, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
