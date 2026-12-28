// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's storyline
// v1 table (docs/briefs/sakaeo.md, cloud's call under the owner's delegation, 24 Dec 2569): hero / prasat / army / village /
// rail / grow / province / market / ponds / today. Held years: 2469 (the railway opened to Aranyaprathet, 8 Nov 1926) and 2536
// (the province, 1 Dec 1993); the counter lands on 2569. Prasat Sdok Kok Thom (the inscription is dated 1052 or 1053 by source),
// the army at the ponds (ราว 2323), the กิ่งอำเภอ (2452, one source) and the market's first year are never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {COVER_AT, MARKET, PANG_SIDA, POND_E_C, PRASAT, SQUARE, STATION, WAT} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant war elephant (legend scale) at the ponds on the whole tile, from the south, under the title
const C0: Key = [0, -5, 24, -14, 310, 4, 36, 30];
const C1: Key = [2.8, -5, 24, -14, 298, 8, 37, 30];
// prasat: the Khmer sanctuary rises at the east edge, from the east (its gopura faces east)
const PR_IN: Key = [4.6, PRASAT[0] - 0.4, 0.8, PRASAT[1], 22, 78, 34, 30];
const PR_END: Key = [8.0, PRASAT[0] - 0.6, 0.8, PRASAT[1] + 0.2, 19, 108, 32, 30];
// army: the column comes down from the north-west to the ponds, from the south-west
const AR_IN: Key = [10.0, -4.0, 0.8, -11.0, 34, -28, 40, 30];
const AR_END: Key = [14.2, 0.0, 0.8, -3.2, 30, -12, 40, 30];
// village: houses go up round the ponds and the wat, the carts come in from the south-east
const VI_IN: Key = [16.2, 9.5, 0.6, 3.6, 34, 20, 42, 30];
const VI_END: Key = [20.0, 7.8, 0.6, 1.8, 40, 36, 42, 30];
// rail: the first train comes down from the north-west into Sa Kaeo station, from the south-west
const RA_IN: Key = [21.8, STATION[0] - 4.0, 0.6, STATION[1] - 3.0, 30, -48, 44, 30];
const RA_END: Key = [26.0, STATION[0] + 1.0, 0.6, STATION[1] + 0.6, 28, -30, 44, 30];
// grow: the whole town along the railway and Route 33, from the south
const GR_IN: Key = [28.0, 9, 1, 0, 165, 8, 40, 30];
const GR_END: Key = [34.6, 9, 1, 0, 190, 28, 40, 30];
// province: the flag goes up on the square by the district office
const PV_IN: Key = [36.6, SQUARE[0], 0.8, SQUARE[1], 24, 35, 34, 30];
const PV_END: Key = [40.0, SQUARE[0] + 0.3, 0.8, SQUARE[1] - 0.2, 22, 55, 34, 30];
// market: Rong Kluea at the south-east corner, the carts through the border gate, from the south-west
const MK_IN: Key = [42.2, MARKET[0] + 1.0, 0.5, MARKET[1], 24, -30, 46, 30];
const MK_END: Key = [46.4, MARKET[0] + 2.4, 0.5, MARKET[1] - 0.4, 21, -10, 46, 30];
// ponds: the town at dusk round the twin ponds, from the south-west; the giant (legend scale, softly lit) comes back beside them
const PO_IN: Key = [48.6, -7, 27, -9, 190, -58, 30, 30];
const PO_END: Key = [53.0, -7, 27, -9, 186, -48, 30, 30];
// the end: CLOSE on Prasat Sdok Kok Thom lit at night, the sanctuary from the east over the gopura
const END: Key = [55.6, PRASAT[0] - 0.4, 0.6, PRASAT[1], 10.0, 96, 40, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1000,
  after: 2026,
  camera: [
    ...between(C1, PR_IN, 4),
    ...between(PR_END, AR_IN, 4),
    ...between(AR_END, VI_IN, 3),
    ...between(VI_END, RA_IN, 3),
    ...between(RA_END, GR_IN, 4),
    ...between(GR_END, PV_IN, 4),
    ...between(PV_END, MK_IN, 4),
    ...between(MK_END, PO_IN, 4),
    ...between(PO_END, END, 4),
    END,
    // the last seconds drop low and widen (12 deg, fov 40) so the sky over the park shows the finale lanterns behind the prasat
    [60, PRASAT[0] - 0.4, 1.6, PRASAT[1], 15.0, 102, 12, 40],
  ],
  beats: [
    {
      // the cover: a giant war elephant walks in and drinks from the twin ponds, then lifts its trunk. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1000, 1000.5],
      camera: [C0, C1],
    },
    {
      // Prasat Sdok Kok Thom (far place): its Sanskrit-Khmer stele (K.235) is dated 1052 or 1053 by source; under ราว, never held
      id: 'prasat',
      kind: 'build',
      t: [3.0, 8.8],
      year: [1046, 1058],
      caption: {t0: 3.1, title: 'ขอมสร้างปราสาทหินใหญ่', sub: 'สด๊กก๊อกธม จารึกเล่าตระกูลราชครูของกษัตริย์ขอม'},
      era: 'ขอม',
      callouts: [{label: 'ปราสาทสด๊กก๊อกธม', dx: -120, dy: -150, p: [PRASAT[0], 1.2, PRASAT[1]], t0: 6.4, t1: 8.6}],
      camera: [PR_IN, PR_END],
    },
    {
      // ราว 2323: Chao Phraya Mahakasatsuek (later Rama I) takes the army to Cambodia and camps at the two ponds; never held
      id: 'army',
      kind: 'procession',
      t: [8.8, 14.6],
      year: [1777, 1784],
      caption: {t0: 8.9, title: 'ทัพสยามพักที่สระน้ำคู่', sub: 'ทัพไปตีเขมร ใช้น้ำสระนี้ถือน้ำพิพัฒน์สัตยา'},
      era: 'ธนบุรี',
      camera: [AR_IN, AR_END],
    },
    {
      // the village round the ponds becomes กิ่งอำเภอสระแก้ว under Kabin Buri (2452 in th.wiki): a span under ราว, never held
      id: 'village',
      kind: 'build',
      t: [14.6, 20.4],
      // runs on to 1925 so the counter meets the railway hold (1926) without a jump: what grows in 1916-1925 grows on screen
      year: [1888, 1925],
      caption: {t0: 14.7, title: 'ชุมชนรอบสระแก้ว', sub: 'ยกเป็นกิ่งอำเภอสระแก้ว ขึ้นกับเมืองกบินทร์บุรี'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'วัดสระแก้ว', dx: 110, dy: -150, p: [WAT[0], 0.9, WAT[1]], t0: 18.0, t1: 20.2}],
      camera: [VI_IN, VI_END],
    },
    {
      // 8 Nov 2469 (1926): the Kabin Buri–Aranyaprathet section of the Eastern Line opens through Sa Kaeo station (held)
      id: 'rail',
      kind: 'arrive',
      t: [20.4, 26.4],
      year: {hold: 1926},
      caption: {t0: 20.5, title: 'รถไฟมาถึงสระแก้ว', sub: '8 พ.ย. 2469 เปิดทางรถไฟถึงอรัญประเทศ'},
      callouts: [{label: 'สถานีสระแก้ว', dx: 110, dy: -150, p: [STATION[0] - 0.9, 0.9, STATION[1] + 1.2], t0: 24.0, t1: 26.2}],
      camera: [RA_IN, RA_END],
    },
    {
      // the grow shot: the town spreads along the line and Route 33 (อำเภอ 23 Jul 2501, not named: the counter only passes it)
      id: 'grow',
      kind: 'grow',
      t: [26.4, 35.0],
      year: [1927, 1992],
      caption: {t0: 26.5, title: 'เมืองโตตามทางรถไฟ', sub: 'ยกเป็นอำเภอสระแก้ว ถนนสุวรรณศรตัดผ่านเมือง'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'ป่าปางสีดา มรดกโลก', dx: -110, dy: -140, p: [PANG_SIDA[0], 2.6, PANG_SIDA[1]], t0: 31.0, t1: 34.6}],
      camera: [GR_IN, GR_END],
    },
    {
      // 1 Dec 2536 (1993): Sa Kaeo, split from Prachin Buri, becomes Thailand's 74th province (held)
      id: 'province',
      kind: 'celebrate',
      t: [35.0, 40.4],
      year: {hold: 1993},
      caption: {t0: 35.1, title: 'สระแก้วเป็นจังหวัดที่ 74', sub: '1 ธ.ค. 2536 แยกออกจากปราจีนบุรี'},
      camera: [PV_IN, PV_END],
    },
    {
      // Rong Kluea at Khlong Luek (far place): the border market's carts and stalls; no first year found, a span
      id: 'market',
      kind: 'trade',
      t: [40.4, 46.8],
      year: [1994, 2018],
      caption: {t0: 40.5, title: 'ค้าขายที่ตลาดโรงเกลือ', sub: 'รถเข็นขนสินค้าผ่านด่านบ้านคลองลึก'},
      callouts: [{label: 'ตลาดโรงเกลือ', dx: -110, dy: -150, p: [MARKET[0], 0.9, MARKET[1]], t0: 44.2, t1: 46.4}],
      camera: [MK_IN, MK_END],
    },
    {
      // the payoff: the town round the ponds at dusk, people on the banks; the giant comes back to drink (the callback)
      id: 'ponds',
      kind: 'procession',
      t: [46.8, 53.6],
      year: [2019, 2025.5],
      caption: {t0: 46.9, t1: 53.0, title: 'สระน้ำคู่ที่มาของชื่อเมือง', sub: 'ถือกันว่าเป็นสระน้ำศักดิ์สิทธิ์ ใจกลางเมืองสระแก้ว'},
      callouts: [{label: 'สระแก้ว สระขวัญ', dx: 120, dy: -140, p: [POND_E_C[0], 0.4, POND_E_C[1]], t0: 49.0, t1: 52.8}],
      camera: [PO_IN, PO_END],
    },
    {id: 'today', kind: 'today', t: [53.8, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
