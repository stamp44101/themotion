// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/nakhonnayok.md, cloud's call under the owner's delegation, 24 Dec 2569): hero / dvaravati /
// nayok / taksin / grow / crma / cadets / dam / raft / dusk / today. Held years: 2529 (the academy opens at Khao Cha-ngok,
// 5 Aug 1986); the counter lands on 2569. Dong Lakhon (ทวารวดี, no year), the name legend (สมัยอยุธยา, no year), Phraya Tak's
// march east (ราว 2309/2310, reckonings differ), the town's growth and the dam's building (2540-2548 by source) are never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CALLBACK_AT, COVER_AT, CRMA, DAM, DONG_LAKHON, NAYOK_FIELDS} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant elephant stepping down onto the plain, the whole tile, from the south
const C0: Key = [0, COVER_AT[0] - 2, 12, COVER_AT[1] + 14, 300, 4, 34, 30];
const C1: Key = [2.8, COVER_AT[0] - 2, 12, COVER_AT[1] + 14, 290, 8, 35, 30];
// dvaravati: the oval moat dug at Dong Lakhon, from the south-east
const DV_IN: Key = [4.2, DONG_LAKHON[0], 0.6, DONG_LAKHON[1], 30, 20, 40, 30];
const DV_END: Key = [7.0, DONG_LAKHON[0] + 0.4, 0.6, DONG_LAKHON[1] - 0.2, 27, 40, 38, 30];
// nayok: the families and buffalo come back to the fields north of the river, from the south-west
const NA_IN: Key = [8.4, NAYOK_FIELDS[0] - 3, 0.6, NAYOK_FIELDS[1] + 0.5, 30, 20, 38, 30];
const NA_END: Key = [11.6, NAYOK_FIELDS[0] - 0.5, 0.6, NAYOK_FIELDS[1] + 0.5, 28, 5, 38, 30];
// taksin: Phraya Tak's column east along the foot of the hills, from the south
const TA_IN: Key = [12.8, -23.5, 0.6, 18.4, 32, -5, 44, 30];
const TA_END: Key = [17.6, -1.5, 0.6, 21.6, 32, 10, 44, 30];
// grow: the whole town along the river from the south-west
const GR_IN: Key = [19.6, 0, 1, -4, 175, -20, 40, 30];
const GR_END: Key = [25.8, 0, 1, -4, 200, 5, 40, 30];
// crma: the academy rises at the foot of Khao Cha-ngok, from the south-east
const CR_IN: Key = [27.4, CRMA[0], 1, CRMA[1] + 1, 34, 35, 34, 30];
const CR_END: Key = [30.2, CRMA[0] + 0.6, 1, CRMA[1] + 2.0, 36, 15, 36, 30];
// cadets: the column up the road and on to the parade ground
const CA_IN: Key = [31.4, -13.2, 0.6, -20.0, 28, -25, 44, 30];
const CA_END: Key = [34.8, -14.6, 0.6, -25.5, 28, -5, 44, 30];
// dam: the long RCC wall rises across the valley at the north-east corner, from downstream (south-west)
const DA_IN: Key = [37.2, DAM[0] - 1.5, 2.0, DAM[1] + 2.0, 46, -40, 30, 30];
const DA_END: Key = [41.2, DAM[0] - 1.0, 2.0, DAM[1] + 1.5, 42, -20, 30, 30];
// raft: the rafts down the rapids below the dam, from the west bank
const RA_IN: Key = [42.4, 30.2, 0.4, -26.0, 30, -55, 36, 30];
const RA_END: Key = [46.0, 29.6, 0.4, -20.4, 30, -70, 36, 30];
// dusk: the elephants come down to the shore by the lit dam (the callback)
const DU_IN: Key = [47.8, CALLBACK_AT[0] + 3.5, 9.0, CALLBACK_AT[1] + 2.0, 52, -10, 30, 30];
const DU_END: Key = [53.4, CALLBACK_AT[0] + 4.5, 9.0, CALLBACK_AT[1] + 2.5, 50, 15, 30, 30];
// the end: close on the lit dam at night, the mountains behind
const END: Key = [56.4, DAM[0] - 1.0, 3.0, DAM[1] + 1.0, 40, 40, 28, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 760,
  after: 2026,
  camera: [
    ...between(C1, DV_IN, 8),
    ...between(DV_END, NA_IN, 8),
    ...between(NA_END, TA_IN, 8),
    ...between(TA_END, GR_IN, 8),
    ...between(GR_END, CR_IN, 8),
    ...between(CR_END, CA_IN, 8),
    ...between(CA_END, DA_IN, 8),
    ...between(DA_END, RA_IN, 8),
    ...between(RA_END, DU_IN, 8),
    ...between(DU_END, END, 8),
    END,
    [60, DAM[0] - 1.2, 3.0, DAM[1] + 1.2, 44, 46, 28, 30],
  ],
  beats: [
    {
      // the cover: a giant wild elephant of Khao Yai walks down from the hills onto the plain. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [760, 760.5],
      camera: [C0, C1],
    },
    {
      // Mueang Boran Dong Lakhon: an oval Dvaravati town with moat and earth ramparts (no year: ราว, a span)
      id: 'dvaravati',
      kind: 'build',
      t: [3.0, 7.6],
      year: [790, 880],
      caption: {t0: 3.1, title: 'ขุดคูเมืองรูปไข่ที่ดงละคร', sub: 'เมืองทวารวดี คูน้ำคันดินยาวราว 700 เมตร'},
      era: 'ทวารวดี',
      callouts: [{label: 'เมืองโบราณดงละคร', dx: 110, dy: -150, p: [DONG_LAKHON[0], 0.8, DONG_LAKHON[1] - 3.0], t0: 5.6, t1: 7.4}],
      camera: [DV_IN, DV_END],
    },
    {
      // the name legend: the king waives the rice-field tax and the families come back (สมัยอยุธยา, no year)
      id: 'nayok',
      kind: 'arrive',
      t: [7.6, 12.0],
      year: [1380, 1470],
      caption: {t0: 7.7, title: 'ยกค่านา คนกลับมาทำนา', sub: 'ตำนานชื่อเมือง นา-ยก สมัยอยุธยา'},
      era: 'อยุธยา',
      camera: [NA_IN, NA_END],
    },
    {
      // Phraya Tak breaks out of besieged Ayutthaya and leads his men east past บ้านนา, นครนายก (ราว 2309/2310: never held)
      id: 'taksin',
      kind: 'procession',
      t: [12.0, 17.8],
      year: [1765.6, 1768],
      caption: {t0: 12.1, title: 'ทัพพระยาตากผ่านบ้านนา', sub: 'ตีฝ่าพม่าจากกรุงศรีฯ ผ่านนครนายกไปตะวันออก'},
      camera: [TA_IN, TA_END],
    },
    {
      // the grow shot: the town spreads along the river; ถนนสุวรรณศร, ถนนรังสิต-นครนายก, the market (a span)
      id: 'grow',
      kind: 'grow',
      t: [17.8, 26.0],
      year: [1830, 1980],
      caption: {t0: 17.9, title: 'เมืองโตริมแม่น้ำนครนายก', sub: 'ถนนสุวรรณศร ถนนรังสิต-นครนายก ตลาด'},
      era: 'รัตนโกสินทร์',
      camera: [GR_IN, GR_END],
    },
    {
      // the academy is built at Khao Cha-ngok (foundation stone 2524): the counter runs 2524-2528, no year named
      id: 'crma',
      kind: 'arrive',
      t: [26.0, 30.4],
      year: [1981, 1985.5],
      caption: {t0: 26.1, title: 'จปร. ย้ายมาเขาชะโงก', sub: 'โรงเรียนนายร้อยจากถนนราชดำเนินนอก กรุงเทพฯ'},
      callouts: [{label: 'โรงเรียนนายร้อยพระจุลจอมเกล้า', dx: 120, dy: -150, p: [CRMA[0], 1.6, CRMA[1]], t0: 28.0, t1: 30.2}],
      camera: [CR_IN, CR_END],
    },
    {
      // 30 Jul 2529 the cadets march out from Bangkok; 5 Aug 2529 the new academy opens (held)
      id: 'cadets',
      kind: 'procession',
      t: [30.4, 35.0],
      year: {hold: 1986},
      caption: {t0: 30.5, title: 'เดินเท้ามาที่ตั้งใหม่', sub: 'นักเรียนนายร้อย เปิดที่ตั้งใหม่ 5 ส.ค. 2529'},
      camera: [CA_IN, CA_END],
    },
    {
      // the Khlong Tha Dan dam, renamed ขุนด่านปราการชล: RCC, built ราว 2540-2548 (sources differ): never held
      id: 'dam',
      kind: 'build',
      t: [35.6, 41.4],
      year: [1997, 2005],
      caption: {t0: 35.7, title: 'สร้างเขื่อนขุนด่านฯ', sub: 'คอนกรีตบดอัด สูงราว 93 เมตร ยาวกว่า 2.5 กม.'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'เขื่อนขุนด่านปราการชล', dx: 120, dy: -150, p: [DAM[0], 4.6, DAM[1]], t0: 38.6, t1: 41.2}],
      camera: [DA_IN, DA_END],
    },
    {
      // today's identity: rafting the rapids below the dam (first year not named)
      id: 'raft',
      kind: 'celebrate',
      t: [41.4, 46.4],
      year: [2005.6, 2015],
      caption: {t0: 41.5, title: 'ล่องแก่งแม่น้ำนครนายก', sub: 'ใต้เขื่อน เชิงเขาใหญ่ ใกล้น้ำตกสาริกา นางรอง'},
      camera: [RA_IN, RA_END],
    },
    {
      // the payoff: dusk at the dam, its crest lit; the giant elephant comes back down to the shore (the callback)
      id: 'dusk',
      kind: 'arrive',
      t: [46.4, 53.6],
      year: [2015.5, 2025.5],
      caption: {t0: 46.5, t1: 53.0, title: 'เขื่อนกักน้ำให้ทุ่งนครนายก', sub: 'แก้น้ำท่วม น้ำแล้ง และดินเปรี้ยว'},
      callouts: [{label: 'ช้างป่าเขาใหญ่', dx: -140, dy: -150, p: [CALLBACK_AT[0], 6.0, CALLBACK_AT[1]], t0: 48.6, t1: 52.6}],
      camera: [DU_IN, DU_END],
    },
    {id: 'today', kind: 'today', t: [53.8, 56.0], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
