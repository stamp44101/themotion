// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/pathumthani.md §3, cloud's call under the owner's delegation): hero / mon / jars / wave /
// rename / canal / grow / tu / redline / fest / today. Held years (exact, sourced): 1815 (2358, Rama II renames the town),
// 1890 (2433, Khlong Rangsit begun), 1985 (2528, Thammasat Rangsit's first students), 2021 (2564, the Red Line in service);
// the counter lands on 2569. The Mon settlement at Sam Khok (ราว 2193 / 2203 by source) and the Thonburi wave (ราว 2317) are
// never held and never named as a พ.ศ.: the counter only passes through them, with ราว (index.ts makes everything outside
// the holds read ราว).
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {COVER_AT, POND, RED_STATION, SK_LANDING, TU_C, WAT_SINGH} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant lotus opening at the river's edge on the whole tile, from the south
const C0: Key = [0, 5, 64, 2, 340, 4, 34, 32];
const C1: Key = [2.8, 5, 64, 2, 326, 7, 35, 32];
// mon: the Mon boats come down the Chao Phraya to Sam Khok's three mounds, from the east across the river
const MN_IN: Key = [4.8, 6.0, 0.6, -45.0, 34, -30, 42, 30];
const MN_END: Key = [8.0, 8.4, 0.6, -40.4, 30, -14, 44, 30];
// jars: the kilns smoke, the jars come out, a jar boat leaves downstream, from the south-east
const JR_IN: Key = [9.4, 7.0, 0.6, -39.4, 32, 40, 44, 30];
const JR_END: Key = [13.0, 11.0, 0.6, -37.6, 38, 50, 44, 30];
// wave: the Thonburi-era Mon families settle down the west bank toward the town, medium-wide from the east
const WV_IN: Key = [14.6, 3.0, 1, -26, 50, 10, 44, 30];
const WV_END: Key = [17.6, 0.0, 1, -14, 46, 16, 44, 30];
// rename: Rama II's barge at Sam Khok, the lotus offering, from the east across the river
const RN_IN: Key = [19.2, 17.0, 0.6, -33.0, 36, 24, 42, 30];
const RN_END: Key = [22.4, 11.6, 0.6, -39.0, 26, 40, 44, 30];
// canal: Khlong Rangsit dug east from the Chao Phraya at Ban Mai, from the south
const KL_IN: Key = [25.8, 9.0, 0.6, 60.0, 24, -64, 42, 30];
const KL_END: Key = [30.0, 35.0, 0.6, 53.4, 28, -56, 42, 30];
const KL_ARR: Key = [24.7, 11.6, 0.6, 60.4, 30, -45, 44, 30];
const KL_MID: Key = [28.0, 25.0, 0.6, 56.4, 26, -60, 42, 30];
// grow: the Rangsit field: the laterals, the paddies, the rail, the towns spreading; wide from the south-south-west
// 31-33 s: close over the new paddies by the canal (farmhouses, buffalo, farmers, boats) before the grid pulls wide
const FD_A: Key = [31.8, 31.0, 0.6, 54.0, 26, -40, 40, 30];
const FD_B: Key = [33.2, 37.0, 0.6, 53.0, 30, -22, 40, 30];
const GR_IN: Key = [34.4, 40, 1, 46, 118, 16, 41, 30];
const GR_END: Key = [37.4, 46, 1, 26, 204, 30, 42, 30];
// tu: Thammasat Rangsit's buildings rise at the north-east corner, from the south-west
const TU_IN: Key = [39.2, TU_C[0] - 1, 1, TU_C[1] + 1, 36, -42, 44, 30];
const TU_END: Key = [42.4, TU_C[0], 1, TU_C[1], 32, -18, 44, 30];
// redline: the red train on its viaduct into Rangsit, from the west
const RL_IN: Key = [44.2, RED_STATION[0], 2, RED_STATION[1] + 16, 42, 12, 34, 30];
const RL_END: Key = [47.8, RED_STATION[0], 2, RED_STATION[1] + 4, 32, 28, 34, 30];
// fest: the lotus offering by boat at the town's riverside, the giant lotus back at its pond, from the east over the river
const FE_IN: Key = [49.6, 2.6, 0.6, 1.0, 22, 64, 38, 30];
const FE_MID: Key = [51.2, 0.0, 6, 7.0, 46, 84, 30, 30];
const FE_END: Key = [54.0, -1.2, 8, 9.0, 52, 96, 28, 30];
// the landing: close on the lotus lit at night beside the river, the end card above it (the clip ends on something big)
const END: Key = [56.4, POND[0] + 2.8, 5.0, POND[1], 36, 94, 16, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1640,
  after: 2026,
  camera: [
    ...between(C1, MN_IN, 5),
    ...between(MN_END, JR_IN, 3),
    ...between(JR_END, WV_IN, 3),
    ...between(WV_END, RN_IN, 3),
    ...between(RN_END, KL_ARR, 6, 1.4),
    ...between(KL_ARR, KL_IN, 3),
    ...between(KL_END, FD_A, 2),
    ...between(GR_END, TU_IN, 4),
    ...between(TU_END, RL_IN, 3, 0.9),
    ...between(RL_END, FE_IN, 4, 0.2),
    ...between(FE_END, END, 4),
    END,
    [60, POND[0] + 2.8, 5.0, POND[1], 39, 88, 15, 30],
  ],
  beats: [
    {
      // the cover: a lotus as tall as the land is wide opens at the edge of the Chao Phraya. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1640, 1640.5],
      camera: [C0, C1],
    },
    {
      // Mon from Martaban settle on the three mounds of Sam Khok (ราว 1650 / 1660 by source; never held)
      id: 'mon',
      kind: 'procession',
      t: [3.0, 8.6],
      year: [1641, 1662],
      caption: {t0: 3.1, title: 'มอญมาตั้งบ้านที่สามโคก', sub: 'บนเนินดินสามลูก ริมแม่น้ำเจ้าพระยา สมัยอยุธยา'},
      era: 'อยุธยา',
      callouts: [{label: 'สามโคก', dx: -110, dy: -150, p: [WAT_SINGH[0], 1.4, WAT_SINGH[1]], t0: 6.2, t1: 8.4}],
      camera: [MN_IN, MN_END],
    },
    {
      // Sam Khok's Mon potters: the big earthenware jars, fired by the river and sold down it
      id: 'jars',
      kind: 'trade',
      t: [8.6, 13.6],
      year: [1663, 1765],
      caption: {t0: 8.7, title: 'ตุ่มสามโคก ฝีมือช่างมอญ', sub: 'เผาริมน้ำ บรรทุกเรือล่องไปขายทั้งลุ่มน้ำ'},
      camera: [JR_IN, JR_END],
    },
    {
      // the Thonburi-era Mon wave (ราว 1774 by source; never held) settles down the west bank toward today's town
      id: 'wave',
      kind: 'arrive',
      t: [13.6, 18.6],
      year: [1766, 1812],
      caption: {t0: 13.7, title: 'มอญระลอกใหม่ สมัยธนบุรี', sub: 'บ้านเรือนเรียงรายลงมาตามฝั่งเจ้าพระยา'},
      era: 'ธนบุรี',
      camera: [WV_IN, WV_END],
    },
    {
      // 1815 (2358): Rama II visits; the people offer him lotuses and he names the town ประทุมธานี
      id: 'rename',
      kind: 'celebrate',
      t: [18.6, 24.4],
      year: {hold: 1815},
      caption: {t0: 18.7, title: 'ชาวมอญถวายบัวแด่ ร.2', sub: 'พระราชทานนามเมืองว่า ประทุมธานี พ.ศ. 2358'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'เรือพระที่นั่ง', dx: 110, dy: -150, p: [SK_LANDING[0] + 1.4, 0.8, SK_LANDING[1] + 0.6], t0: 20.6, t1: 23.0}],
      camera: [RN_IN, RN_END],
    },
    {
      // 4 Mar 1890 (2433): the Siam Canals company begins Khlong Rangsit at Ban Mai
      id: 'canal',
      kind: 'build',
      t: [24.4, 31.0],
      year: {hold: 1890},
      caption: {t0: 24.5, title: 'ขุดคลองรังสิต เปิดทุ่งนา', sub: 'บริษัทขุดคลองแลคูนาสยาม เริ่มขุด พ.ศ. 2433'},
      camera: [KL_IN, KL_MID, KL_END],
    },
    {
      // the grow shot: the laterals, the Rangsit field turning to rice, the Northern Line (2439), the towns spreading
      id: 'grow',
      kind: 'grow',
      t: [31.0, 38.6],
      year: [1891, 1980],
      caption: {t0: 31.1, title: 'ทุ่งรังสิต อู่ข้าวสยาม', sub: 'คลองซอยแบ่งนาเป็นตาราง มีรถไฟสายเหนือ'},
      camera: [FD_A, FD_B, GR_IN, GR_END],
    },
    {
      // 1985 (2528): Thammasat's Rangsit campus takes its first students
      id: 'tu',
      kind: 'build',
      t: [38.6, 43.4],
      year: {hold: 1985},
      caption: {t0: 38.7, title: 'ธรรมศาสตร์ ศูนย์รังสิต', sub: 'รับนักศึกษารุ่นแรก พ.ศ. 2528'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'มธ. ศูนย์รังสิต', dx: -110, dy: -150, p: [TU_C[0], 2.4, TU_C[1]], t0: 40.6, t1: 43.0}],
      camera: [TU_IN, TU_END],
    },
    {
      // 2021 (2564): the SRT Red Line in commercial service to Rangsit (trial from 2 Aug, full service 29 Nov)
      id: 'redline',
      kind: 'arrive',
      t: [43.4, 48.6],
      year: {hold: 2021},
      caption: {t0: 43.5, title: 'รถไฟฟ้าสายสีแดงถึงรังสิต', sub: 'เปิดให้บริการ พ.ศ. 2564'},
      callouts: [{label: 'สถานีรังสิต', dx: 110, dy: -150, p: [RED_STATION[0], 2.0, RED_STATION[1]], t0: 45.6, t1: 48.0}],
      camera: [RL_IN, RL_END],
    },
    {
      // the payoff: ตักบาตรดอกบัวทางเรือ on ออกพรรษา, people in Mon dress at the town's riverside, the giant lotus back
      id: 'fest',
      kind: 'celebrate',
      t: [48.6, 54.4],
      year: [2022, 2025.4],
      caption: {t0: 48.7, t1: 53.8, title: 'ตักบาตรดอกบัวทางเรือ', sub: 'ประเพณีมอญริมเจ้าพระยา วันออกพรรษา'},
      callouts: [{label: 'บัวหลวง เมืองปทุม', dx: -120, dy: -150, p: [COVER_AT[0], 9, COVER_AT[1]], t0: 52.2, t1: 54.2}],
      camera: [FE_IN, FE_MID, FE_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

/** the years the counter holds on an exact, sourced year (index.ts: no ราว there) */
export const HELD = [1815, 1890, 1985, 2021];

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
