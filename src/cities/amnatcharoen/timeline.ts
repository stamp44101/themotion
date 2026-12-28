// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/amnatcharoen.md, cloud's call under the owner's delegation, 25 Dec 2569):
// hero / sandstone / settle / amnat / bung / grow / buddha / province / payoff / today.
// Held years (exact, sourced): 2401 (named เมืองอำนาจเจริญ, Rama IV), 2508 (พระมงคลมิ่งเมือง built), 2536 (the province).
// Never held (ราว, keeps moving): the Dvaravati images, the move to บ้านค้อ (2393, one source), the district at บ้านบุ่ง.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {BAN_KHO, BUDDHA, COVER_AT, HILL_H, OFFICE, SQUARE} from './places';

type Key = CameraKey;
const [BX, BZ] = BUDDHA;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant gilt Buddha on the whole tile, from the south
const C0: Key = [0, COVER_AT[0], 34, COVER_AT[1] + 8, 330, 8, 34, 30];
const C1: Key = [2.8, COVER_AT[0], 34, COVER_AT[1] + 8, 316, 12, 35, 30];
// sandstone: carvers set up the two red images on Dan Phra Bat, from the south-east
const SA_IN: Key = [4.4, BX + 0.8, HILL_H + 0.3, BZ + 1.4, 20, 30, 36, 30];
const SA_END: Key = [7.4, BX + 0.8, HILL_H + 0.3, BZ + 1.0, 18, 55, 36, 30];
// settle: carts and families into บ้านค้อ, seen from the north so the tile's south edge stays behind them
const SE_IN: Key = [10.0, BAN_KHO[0] + 8.5, 0.6, BAN_KHO[1] - 0.6, 38, 150, 52, 30];
const SE_MID: Key = [12.0, BAN_KHO[0] + 2.5, 0.6, BAN_KHO[1] - 0.4, 32, 165, 52, 30];
const SE_END: Key = [14.4, BAN_KHO[0] - 0.2, 0.6, BAN_KHO[1] - 1.0, 28, 180, 52, 30];
// amnat: the new governor's procession and the crowd at บ้านค้อ, from the north-west
const AM_IN: Key = [15.8, BAN_KHO[0], 0.6, BAN_KHO[1] - 1.0, 22, 195, 52, 30];
const AM_END: Key = [20.0, BAN_KHO[0] - 0.2, 0.6, BAN_KHO[1] - 1.2, 24, 218, 52, 30];
// bung: the officials' carts up the road into บ้านบุ่ง, the office goes up; from the south-west
const BU_IN: Key = [21.8, 6.8, 0.8, 12.6, 30, 340, 42, 30];
const BU_MID: Key = [23.6, 2.6, 0.8, 5.6, 30, 328, 42, 30];
const BU_END: Key = [26.0, -2.2, 0.8, 2.2, 26, 315, 42, 30];
// grow: the whole town from the south-east, wide
const GR_IN: Key = [27.8, 6, 1, -12, 172, 348, 40, 30];
const GR_END: Key = [33.6, 6, 1, -14, 192, 374, 40, 30];
// buddha: the statue goes up on the crown, from the south-west
const BD_IN: Key = [36.8, BX, HILL_H + 1.2, BZ, 20, 325, 26, 30];
const BD_END: Key = [40.4, BX, HILL_H + 1.2, BZ, 18, 350, 24, 30];
// province: the crowd and the flags at the district office, from the south-east
const PR_IN: Key = [42.0, SQUARE[0] + 0.4, 0.8, SQUARE[1] - 1.2, 22, 400, 36, 30];
const PR_END: Key = [45.8, SQUARE[0], 0.8, SQUARE[1] - 1.6, 26, 430, 36, 30];
// payoff: candles up the rise and round the statue at dusk; the camera swings round the crown from the east to the south-west
const PA_IN: Key = [47.8, BX + 0.6, HILL_H + 0.8, BZ + 1.0, 30, 450, 30, 30];
const PA_END: Key = [53.2, BX + 0.2, HILL_H + 1.0, BZ + 0.4, 24, 330, 24, 30];
// today: the camera comes down the slope to the statue's front
const TD: Key = [55.6, BX, HILL_H + 1.8, BZ, 15, 365, 13, 30];
// the end: close and low on the lit statue on its crown, filling the lower half; the sky above for the end card
const END: Key = [57.8, BX + 0.7, HILL_H + 2.5, BZ, 16, 388, 9, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 600,
  after: 2026,
  camera: [
    ...between(C1, SA_IN, 4),
    ...between(SA_END, SE_IN, 6, 1.2),
    SE_MID,
    ...between(SE_END, AM_IN, 2),
    ...between(AM_END, BU_IN, 3),
    BU_MID,
    ...between(BU_END, GR_IN, 3),
    ...between(GR_END, BD_IN, 4),
    ...between(BD_END, PR_IN, 3),
    ...between(PR_END, PA_IN, 3),
    ...between(PA_END, TD, 3),
    ...between(TD, END, 3),
    END,
    [60, BX + 0.7, HILL_H + 2.55, BZ, 15.2, 394, 9, 30],
  ],
  beats: [
    {
      // the cover: the giant gilt seated Buddha rises out of the paddies in a light, then sinks back (≥ 1 s). No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [600, 600.5],
      camera: [C0, C1],
    },
    {
      // th.wiki พระมงคลมิ่งเมือง: two red sandstone Buddha images, Dvaravati style, now behind the statue (ราว, no year)
      id: 'sandstone',
      kind: 'build',
      t: [3.0, 8.6],
      year: [660, 860],
      caption: {t0: 3.1, title: 'พระหินทรายแดงทวารวดี', sub: 'พระพุทธรูป 2 องค์บนเขาดานพระบาท'},
      era: 'ทวารวดี',
      camera: [SA_IN, SA_END],
    },
    {
      // th.wiki อ.เมืองอำนาจเจริญ: "ครั้น พ.ศ. 2393 ย้ายไปแหล่งใหม่ที่บ้านค้อ ที่ต่อไปเรียกเป็น บ้านค้อใหญ่คอนไชย" (one source: never held)
      id: 'settle',
      kind: 'procession',
      t: [8.6, 14.6],
      year: [1844, 1854],
      caption: {t0: 8.7, title: 'ผู้คนย้ายมาตั้งบ้านค้อ', sub: 'ต่อมาเรียกบ้านค้อใหญ่คอนไชย'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'บ้านค้อ', dx: 110, dy: -150, p: [BAN_KHO[0], 1.2, BAN_KHO[1]], t0: 12.6, t1: 14.4}],
      camera: [SE_IN, SE_END],
    },
    {
      // th.wiki: "ชื่อ อํานาจเจริญ แรกมีขึ้นเมื่อ พ.ศ. 2401 ในแผ่นดินรัชกาลที่ 4 ... จากราชทินนามเจ้าเมืองคนแรกว่า พระอมรอํานาจ"
      id: 'amnat',
      kind: 'celebrate',
      t: [14.6, 20.4],
      year: {hold: 1858},
      caption: {t0: 14.7, title: 'ตั้งเป็นเมืองอำนาจเจริญ', sub: 'พ.ศ. 2401 ตามราชทินนามเจ้าเมือง พระอมรอำนาจ'},
      camera: [AM_IN, AM_END],
    },
    {
      // the district at บ้านบุ่ง: named อำเภอบุ่ง after the tambon (29 Apr 2460, th.wiki); the move's year is not in the sources
      id: 'bung',
      kind: 'arrive',
      t: [20.4, 26.6],
      year: [1900, 1917.4],
      caption: {t0: 20.5, title: 'ที่ว่าการมาอยู่บ้านบุ่ง', sub: 'ลดเป็นอำเภอ ตั้งชื่อตามตำบลบุ่ง'},
      callouts: [{label: 'บ้านบุ่ง', dx: 110, dy: -150, p: [OFFICE[0], 1.0, OFFICE[1]], t0: 24.8, t1: 26.4}],
      camera: [BU_IN, BU_END],
    },
    {
      // the grow shot: the town along ถนนชยางกูร; อำเภอบุ่ง back to อำเภออำนาจเจริญ (17 Apr 2482, passed, not named)
      id: 'grow',
      kind: 'grow',
      t: [26.6, 34.8],
      year: [1917.5, 1963],
      caption: {t0: 26.7, title: 'เมืองโตกลางทุ่งข้าวหอม', sub: 'อำเภอบุ่งกลับมาใช้ชื่ออำนาจเจริญ'},
      callouts: [{label: 'แม่น้ำโขง', dx: -120, dy: -150, p: [25.0, 0.4, -38.6], t0: 30.0, t1: 33.4}],
      camera: [GR_IN, GR_END],
    },
    {
      // th.wiki พระมงคลมิ่งเมือง: "สร้างขึ้นใน พ.ศ. 2508", 11 m across the lap, 20 m from the ground to the halo, reinforced
      // concrete in gold mosaic (held)
      id: 'buddha',
      kind: 'build',
      t: [34.8, 40.8],
      year: {hold: 1965},
      caption: {t0: 34.9, title: 'สร้างพระมงคลมิ่งเมือง', sub: 'พ.ศ. 2508 สูง 20 เมตร ประดับโมเสกทองทั้งองค์'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'พระมงคลมิ่งเมือง', dx: 120, dy: -170, p: [BX, HILL_H + 2.6, BZ], t0: 37.6, t1: 40.6}],
      camera: [BD_IN, BD_END],
    },
    {
      // พ.ร.บ.ตั้งจังหวัดอำนาจเจริญ พ.ศ. 2536 (Royal Gazette 110/125 ก, 2 Sep 2536; th.wiki gives 1 Dec 2536 for the province, en.wiki
      // 12 Jan 1993: the day is disputed, the year is not; held)
      id: 'province',
      kind: 'celebrate',
      t: [40.8, 46.4],
      year: {hold: 1993},
      caption: {t0: 40.9, title: 'ตั้งจังหวัดอำนาจเจริญ', sub: 'พ.ศ. 2536 แยกจากอุบลราชธานี'},
      camera: [PR_IN, PR_END],
    },
    {
      // the payoff: people walk up the rise with candles and round the statue (the callback); the district's slogan
      id: 'payoff',
      kind: 'procession',
      t: [46.4, 54.4],
      year: [1994, 2025.5],
      caption: {t0: 46.5, t1: 53.8, title: 'พระใหญ่คู่เมือง', sub: 'ผู้คนเดินถือเทียนขึ้นไหว้พระประจำจังหวัด'},
      callouts: [{label: 'พระมงคลมิ่งเมือง', dx: 120, dy: -170, p: [BX, HILL_H + 2.6, BZ], t0: 49.0, t1: 53.0}],
      camera: [PA_IN, PA_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

/** the held years (exact): the counter reads them without ราว; every other year before today reads ราว */
export const HOLDS = [1858, 1965, 1993];

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
