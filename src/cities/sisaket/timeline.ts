// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, the held year and what is approximate are the brief's
// storyline v1 table (docs/briefs/sisaket.md; the owner delegated the pick, 13 Dec 2569): hero / prasat / found / move /
// market / rail / grow / bottles / lamduan / today. One held year: 2471 (the railway reaches Si Sa Ket, 1 Aug 1928). The
// founding is 2325 in Thai sources and 1786 (2329) on en.wiki: disputed, so the counter passes it under ราว. The prasat (dated by style and
// inscription K.374, 1585) runs under ราว and is never held; the move to ห้วยสำราญ (2328, one line of sources), Khukhan's
// hall moving here (2449-2450) and the bottle temple (begun ราว 2527) pass on the counter with no year named.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {HERO_AT, LAN_KHUAT, MARKET, PARK_C, SA_KAMPHAENG, STATION} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the bottle temple on the whole tile from the south, the town's ground and ห้วยสำราญ behind it
export const COVER_AZ = 6;
export const COVER_EL = 36;
export const CT: [number, number] = [HERO_AT[0] + 2, HERO_AT[1] - 22];
const C0: Key = [0, CT[0], 7, CT[1], 320, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, CT[0] - 1, 6, CT[1] - 1, 292, COVER_AZ + 4, COVER_EL - 1, 30];
// Khmer builders raise ปราสาทสระกำแพงใหญ่ (the west edge), seen from the south-east (the prang face east)
const SA = SA_KAMPHAENG;
const PR_IN: Key = [4.6, SA[0] + 1.6, 1.0, SA[1] + 0.2, 24, 34, 41, 30];
const PR_END: Key = [8.6, SA[0] + 1.4, 1.2, SA[1] + 0.2, 21, 54, 41, 30];
// ราว 2325 / 2329: the procession comes in to บ้านโนนสามขาสระกำแพง beside the old prasat and raises the pillar
const FO_IN: Key = [9.8, SA[0] + 2.2, 1.0, SA[1] + 1.2, 28, 8, 41, 30];
const FO_END: Key = [14.4, SA[0] + 2.8, 1.0, SA[1] + 0.8, 26, 22, 41, 30];
// the caravan with its elephants comes in from the south-west to ห้วยสำราญ and builds the new town
const MV_IN: Key = [16.0, -17.0, 1.0, 13.4, 30, -12, 41, 30];
const MV_MID: Key = [18.0, -5.0, 1.0, 7.0, 28, -2, 41, 30];
const MV_END: Key = [20.2, -1.2, 1.0, 1.6, 26, 8, 41, 30];
// the market of the four peoples by the hall, and Khukhan's hall raised beside it
const MK_IN: Key = [21.6, MARKET[0] - 0.6, 1.0, MARKET[1] + 0.6, 22, 18, 42, 30];
const MK_END: Key = [26.4, MARKET[0] - 1.2, 1.0, MARKET[1] + 0.4, 20, 34, 42, 30];
// 2471: the first train pulls in to the station from the west
const RL_IN: Key = [28.0, STATION[0] - 3.0, 1.0, STATION[1] + 1.0, 30, -10, 41, 30];
const RL_END: Key = [32.8, STATION[0] - 0.8, 1.0, STATION[1] + 0.8, 24, 6, 41, 30];
// the grow shot: the whole town from the south, swinging east
const GR_IN: Key = [34.6, 0, 1, 8, 168, -12, 37, 30];
const GR_END: Key = [40.8, 2, 1, 10, 192, 18, 37, 30];
// วัดล้านขวด at the south edge: the hall clad in bottles, the glass glittering (the cover's giant at its real place)
const BT_IN: Key = [42.8, LAN_KHUAT[0] + 0.4, 1.4, LAN_KHUAT[1] - 0.4, 30, -16, 40, 30];
const BT_END: Key = [47.0, LAN_KHUAT[0], 1.6, LAN_KHUAT[1] - 0.6, 25, 8, 40, 30];
// the Lamduan festival in สวนสมเด็จพระศรีนครินทร์ at dusk
const LD_IN: Key = [48.8, PARK_C[0] + 0.4, 1.0, PARK_C[1] + 0.4, 28, -10, 41, 30];
const LD_END: Key = [54.0, PARK_C[0], 1.2, PARK_C[1], 24, 8, 41, 30];
// the landing: the whole tile again at the cover's distance, now a city in the loop of ห้วยสำราญ
const END: Key = [56.4, CT[0] - 1, 6, CT[1] - 1, 320, COVER_AZ, COVER_EL, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1028,
  after: 2026,
  camera: [
    ...between(C1, PR_IN, 4, 0.1),
    ...between(PR_END, FO_IN, 3),
    ...between(FO_END, MV_IN, 4, 0.1),
    ...between(MV_END, MK_IN, 3),
    ...between(MK_END, RL_IN, 3),
    ...between(RL_END, GR_IN, 3, 0.1),
    ...between(GR_END, BT_IN, 4, 0.1),
    ...between(BT_END, LD_IN, 4, 0.1),
    ...between(LD_END, END, 4),
    END,
    [60, CT[0] - 1, 6, CT[1] - 1, 330, COVER_AZ + 6, COVER_EL, 30],
  ],
  beats: [
    {
      // the cover: the bottle temple at legend scale, half clad by hand; the walls fill, the roof tiers and the chedi rise,
      // the glass glitters. No caption.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1028, 1031],
      camera: [C0, C1],
    },
    {
      // พุทธศตวรรษที่ 16 (inscription K.374, 1585): Khmer builders raise the three brick prang of สระกำแพงใหญ่ on their
      // laterite base, the gallery round them (ราว: never held, no year named)
      id: 'prasat',
      kind: 'build',
      t: [3.0, 8.8],
      year: [1032, 1052],
      caption: {t0: 3.2, title: 'ขอมสร้างปราสาทกลางทุ่ง', sub: 'ปราสาทสระกำแพงใหญ่ ราวพันปีก่อน'},
      era: 'ขอมโบราณ',
      callouts: [{label: 'ปราสาทสระกำแพงใหญ่', dx: 120, dy: -150, p: [SA[0], 1.6, SA[1]], t0: 6.4, t1: 8.6}],
      camera: [PR_IN, PR_END],
    },
    {
      // ราว 2325 (th sources) or 2329 (en.wiki: 1786): Rama I raises บ้านโนนสามขาสระกำแพง, by the old prasat, as เมืองศีร์ษะเกษ;
      // ท้าวอุ่น the first governor. Disputed: the counter runs ราว 2324 -> 2330 (each year under 1 s), never held
      id: 'found',
      kind: 'procession',
      t: [9.0, 14.6],
      year: [1781.4, 1787.2],
      caption: {t0: 9.1, title: 'ร.1 ตั้งเมืองศรีสะเกษ', sub: 'ที่บ้านโนนสามขา สระกำแพง ข้างปราสาทเก่า'},
      era: 'รัตนโกสินทร์',
      camera: [FO_IN, FO_END],
    },
    {
      // 2328 by one line of sources (ราว, no year named): short of water, the town moves to ห้วยสำราญ with its elephants
      id: 'move',
      kind: 'arrive',
      t: [14.8, 20.4],
      year: [1787.4, 1793.6],
      caption: {t0: 14.9, title: 'ย้ายเมืองมาริมห้วยสำราญ', sub: 'ที่เดิมขาดน้ำ ครัวเรือนกับช้างมาตั้งเมืองใหม่'},
      callouts: [{label: 'ห้วยสำราญ', dx: -120, dy: -150, p: [-5.4, 0.4, 3.0], t0: 18.0, t1: 19.8}],
      camera: [MV_IN, MV_MID, MV_END],
    },
    {
      // the market town of the four peoples; Khukhan's hall moves here (2449-2450: approximate, no year named)
      id: 'market',
      kind: 'trade',
      t: [20.6, 26.6],
      year: [1880, 1909],
      caption: {t0: 20.7, title: 'สี่เผ่าไทในเมืองเดียว', sub: 'ลาว เขมร กูย เยอ ศาลากลางขุขันธ์ย้ายมาที่นี่'},
      camera: [MK_IN, MK_END],
    },
    {
      // 1 Aug 2471: the Northeastern line opens บุรีรัมย์-ศรีสะเกษ; the town is its end for two years
      id: 'rail',
      kind: 'arrive',
      t: [26.8, 33.0],
      year: {hold: 1928},
      caption: {t0: 26.9, title: 'รถไฟมาถึงศรีสะเกษ', sub: 'สายอีสานจากบุรีรัมย์ ก่อนต่อไปถึงอุบลฯ'},
      era: 'สมัยใหม่',
      callouts: [{label: 'สถานีศรีสะเกษ', dx: 120, dy: -150, p: [STATION[0], 0.8, STATION[1]], t0: 30.0, t1: 32.8}],
      camera: [RL_IN, RL_END],
    },
    {
      // the grow shot: the town fills the loop of ห้วยสำราญ and spreads to the bypass; the province takes the town's name
      id: 'grow',
      kind: 'grow',
      t: [33.2, 41.2],
      year: [1929, 1983],
      caption: {t0: 33.3, t1: 36.4, title: 'จากเมืองขุขันธ์ สู่ศรีสะเกษ', sub: 'จังหวัดขุขันธ์เปลี่ยนชื่อตามเมือง'},
      era: 'ปัจจุบัน',
      camera: [GR_IN, GR_END],
    },
    {
      // ราว 2527 (collecting began 1984; the hall took two years): the monks and villagers of ขุนหาญ clad the hall in
      // bottles (no year named). The cover's giant, now at its own place: the callback.
      id: 'bottles',
      kind: 'build',
      t: [41.4, 47.2],
      year: [1984, 1991],
      caption: {t0: 41.5, title: 'วัดล้านขวดแห่งขุนหาญ', sub: 'พระกับชาวบ้านเก็บขวดเปล่ากว่าล้านใบมาสร้างวัด'},
      callouts: [{label: 'วัดป่ามหาเจดีย์แก้ว', dx: -130, dy: -160, p: [LAN_KHUAT[0], 2.4, LAN_KHUAT[1]], t0: 43.8, t1: 47.0}],
      camera: [BT_IN, BT_END],
    },
    {
      // the payoff: the Lamduan festival in สวนสมเด็จพระศรีนครินทร์ at dusk, the four peoples dancing, the lamduan in bloom
      id: 'lamduan',
      kind: 'celebrate',
      t: [47.4, 54.2],
      year: [1995, 2025.5],
      caption: {t0: 47.5, t1: 53.8, title: 'เทศกาลดอกลำดวนบาน', sub: 'สี่เผ่าไทร่ายรำ ในดงลำดวนนับหมื่นต้น'},
      callouts: [{label: 'สวนสมเด็จพระศรีนครินทร์', dx: 120, dy: -160, p: [PARK_C[0], 1.2, PARK_C[1]], t0: 50.0, t1: 53.8}],
      camera: [LD_IN, LD_END],
    },
    {id: 'today', kind: 'today', t: [54.4, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
/** the first train: from the west edge into the station, where it stays (the line's end in 1928) */
export const rail0 = STORY.at('rail')[0];
export const SOUND_EVENTS = {
  trains: [{t0: rail0 + 0.6, dur: 3.6, dir: -1, modern: false, park: 2.6}] as {t0: number; dur: number; dir: number; modern: boolean; park?: number}[],
};
