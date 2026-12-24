// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/mukdahan.md, cloud's own pick under the owner's delegation, 24 Dec 2569): hero / hunter /
// found / thonburi / trade / grow / province / tower / bridge / night / today. Held years: 2313 (เมืองมุกดาหาร founded, both
// Wikipedias; one travel source says 2331), 2321 (Taksin names Chao Kinnari its first ruler), 2525 (the 73rd province,
// 27 Sep 2525), 2539 (Ho Kaeo Mukdahan, opened 18 Jul 2539), 2549 (the Second Friendship Bridge, 20 Dec 2549 by
// thailand.go.th, 19 Dec by Wikipedia: the day is left off). The counter lands on 2569. Every other span reads "ราว"
// (index.ts) and keeps moving: the hunter's crossing (~2310), the trade years, the district years.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {BRIDGE, HALL, MARKET, TOWER, WAT_SMT} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the whole tile from the south-south-west, the Mekong running up the frame, the town on its left bank
const C0: Key = [0, 4, 15, -20, 345, -12, 40, 30];
const C1: Key = [2.8, 4, 13, -19, 320, -10, 40, 30];
// hunter: the dugout crosses from the Lao bank to the creek's mouth, from the south-west over the town's bank
const HU_IN: Key = [4.6, 1.6, 1, -6.4, 40, -30, 40, 30];
const HU_END: Key = [8.0, -0.8, 1, -5.0, 32, -18, 40, 30];
// found: the boats cross the Mekong and land below the creek, from the south-west
const FO_IN: Key = [9.4, 6.4, 1, -3.0, 46, -42, 38, 30];
const FO_END: Key = [14.0, 1.6, 1, -2.0, 36, -24, 38, 30];
// thonburi: the elephants come in from the west along the main street, from the south
const TB_IN: Key = [15.6, -11.0, 1, 2.6, 36, -8, 40, 30];
const TB_END: Key = [19.4, -5.4, 1, 1.4, 30, 10, 40, 30];
// trade: the ferries between the two banks, from over the river on the south-east (the Thai town to the north-west)
const TR_IN: Key = [21.2, 6.0, 1, 1.0, 44, 56, 40, 30];
const TR_END: Key = [25.4, 3.0, 1, 2.0, 36, 74, 40, 30];
// the grow shot: the whole town from the south-west, swinging round to the south
const GR_IN: Key = [27.4, 0, 1, -10, 178, -26, 40, 30];
const GR_END: Key = [32.6, 0, 1, -12, 205, 2, 40, 30];
// province: the parade up to the provincial hall, from the west-south-west
const PR_IN: Key = [34.4, HALL[0] - 1.0, 1, HALL[1] + 0.6, 34, -62, 40, 30];
const PR_END: Key = [38.0, HALL[0] - 0.4, 1, HALL[1] + 0.2, 28, -44, 40, 30];
// tower: the tower rises by the river south of the town; the pearl comes back to its top. From the south-west, the river behind.
const TW_IN: Key = [39.6, TOWER[0] + 0.6, 2.4, TOWER[1] + 1.0, 28, -42, 32, 30];
const TW_END: Key = [43.4, TOWER[0] + 0.4, 2.6, TOWER[1] + 0.4, 25, -28, 32, 30];
// bridge: low over the Thai bank from the south-west, the deck and piers receding to the Lao bank, trucks crossing
const BM: [number, number] = [(BRIDGE[0][0] + BRIDGE[1][0]) / 2, (BRIDGE[0][1] + BRIDGE[1][1]) / 2];
const BR_IN: Key = [45.8, BM[0] - 5.5, 0.8, BM[1], 30, -58, 20, 30];
const BR_END: Key = [48.6, BM[0] - 2.5, 0.8, BM[1] + 0.2, 26, -40, 18, 30];
// night: the riverside market at dusk, from the south, the lit bridge far up the river
const NI_IN: Key = [51.2, MARKET[0] + 2.0, 1, MARKET[1] - 1.0, 44, 12, 36, 30];
const NI_END: Key = [54.4, MARKET[0] + 2.0, 1, MARKET[1] - 1.0, 38, 24, 36, 30];
// the landing: close on the lit bridge from up the river (north), the Mekong running south past it to the lit town and Ho
// Kaeo's gem on the Thai (right) bank, Savannakhet's lights on the left; the sky above for the end card
const END: Key = [57.2, 11.0, 2.5, -58, 40, 164, 10, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1765,
  after: 2026,
  camera: [
    ...between(C1, HU_IN, 4),
    ...between(HU_END, FO_IN, 3),
    ...between(FO_END, TB_IN, 3),
    ...between(TB_END, TR_IN, 3),
    ...between(TR_END, GR_IN, 4, 0.1),
    ...between(GR_END, PR_IN, 4, 0.1),
    ...between(PR_END, TW_IN, 3, 0.3),
    ...between(TW_END, BR_IN, 5, 0.5),
    ...between(BR_END, NI_IN, 5, 0.3),
    ...between(NI_END, END, 5, 0.3),
    END,
    [60, 11.4, 2.5, -58, 43, 168, 10, 30],
  ],
  beats: [
    {
      // the cover (cloud's pick): the seven-crowned palm of the legend at legend scale on the bank, and the gem of Mukdahan
      // rising from its crowns and drifting out over the Mekong. No counter and no year under the title.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1765, 1766],
      camera: [C0, C1],
    },
    {
      // a hunter of Chao Kinnari's crosses from the Lao bank and finds a ruined town and temple, and the seven-crowned
      // palm, at the mouth of Huai Bang Muk (legend; ราว 2310)
      id: 'hunter',
      kind: 'discover',
      t: [3.0, 8.4],
      year: [1766.2, 1769.4],
      caption: {t0: 3.2, title: 'พรานพบต้นตาลเจ็ดยอด', sub: 'ข้ามโขงมาเจอเมืองร้างที่ปากห้วยบังมุก'},
      era: 'ธนบุรี',
      camera: [HU_IN, HU_END],
    },
    {
      // 2313: Chao Kinnari brings the people across from Luang Phonsim and founds เมืองมุกดาหาร
      id: 'found',
      kind: 'procession',
      t: [8.4, 14.4],
      year: {hold: 1770},
      caption: {t0: 8.5, title: 'เจ้ากินรีข้ามโขงมาตั้งเมือง', sub: 'ตั้งชื่อตามดวงแก้วที่เห็นยามค่ำ'},
      callouts: [{label: 'วัดศรีมงคลใต้', dx: -130, dy: -150, p: [WAT_SMT[0] - 1.2, 1.2, WAT_SMT[1]], t0: 11.4, t1: 14.0}],
      camera: [FO_IN, FO_END],
    },
    {
      // 2321: under Thonburi; Taksin names Chao Kinnari the town's first ruler (the elephants bring the appointment)
      id: 'thonburi',
      kind: 'arrive',
      t: [14.4, 19.8],
      year: {hold: 1778},
      caption: {t0: 14.5, title: 'ขึ้นกับกรุงธนบุรี', sub: 'พระเจ้าตากตั้งเจ้ากินรีเป็นเจ้าเมืองคนแรก'},
      camera: [TB_IN, TB_END],
    },
    {
      // the trade years: ferries and cargo boats between the two banks (no exact year)
      id: 'trade',
      kind: 'trade',
      t: [19.8, 25.8],
      year: [1779, 1905],
      caption: {t0: 19.9, title: 'เรือค้าขายข้ามสองฝั่งโขง', sub: 'เมืองท่าริมน้ำ ตรงข้ามสะหวันนะเขต'},
      era: 'รัตนโกสินทร์',
      camera: [TR_IN, TR_END],
    },
    {
      // the grow shot: an amphoe of Nakhon Phanom from 2450 for 75 years (no year named); the town spreads on both banks
      id: 'grow',
      kind: 'grow',
      t: [25.8, 33.0],
      year: [1906, 1981],
      caption: {t0: 25.9, title: 'อำเภอริมโขงค่อย ๆ โต', sub: 'ขึ้นกับจังหวัดนครพนมอยู่ 75 ปี'},
      camera: [GR_IN, GR_END],
    },
    {
      // 27 Sep 2525: the Mukdahan Province Act; the 73rd province
      id: 'province',
      kind: 'celebrate',
      t: [33.0, 38.4],
      year: {hold: 1982},
      caption: {t0: 33.1, title: 'ยกฐานะเป็นจังหวัดที่ 73', sub: 'แยกจากนครพนม 27 ก.ย. 2525'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'ศาลากลางจังหวัด', dx: 120, dy: -150, p: [HALL[0], 1.4, HALL[1]], t0: 35.8, t1: 38.2}],
      camera: [PR_IN, PR_END],
    },
    {
      // 18 Jul 2539: Ho Kaeo Mukdahan, 65.5 m to the top of its gem; the cover's pearl comes back to its top (callback)
      id: 'tower',
      kind: 'build',
      t: [38.4, 44.0],
      year: {hold: 1996},
      caption: {t0: 38.5, title: 'หอแก้วสูง 65.5 เมตร', sub: 'ยอดคือลูกแก้วมุกดาหาร เปิด 18 ก.ค. 2539'},
      callouts: [{label: 'ลูกแก้วมุกดาหาร', dx: -130, dy: -140, p: [TOWER[0], 3.0, TOWER[1]], t0: 41.6, t1: 43.8}],
      camera: [TW_IN, TW_END],
    },
    {
      // Dec 2549: the Second Thai-Lao Friendship Bridge, 1,600 m over the water; the trucks cross to Savannakhet
      id: 'bridge',
      kind: 'trade',
      t: [44.0, 49.6],
      year: {hold: 2006},
      caption: {t0: 44.1, title: 'สะพานมิตรภาพแห่งที่ 2', sub: 'มุกดาหาร–สะหวันนะเขต เปิด ธ.ค. 2549'},
      callouts: [{label: 'สะพานมิตรภาพ 2', dx: 120, dy: -160, p: [BM[0] - 3, 1.2, BM[1] - 0.6], t0: 46.8, t1: 49.4}],
      camera: [BR_IN, BR_END],
    },
    {
      // the payoff: the riverside market at dusk, the eight peoples of the province, the tower's pearl lit
      id: 'night',
      kind: 'celebrate',
      t: [49.6, 54.6],
      year: [2007, 2025.5],
      caption: {t0: 49.7, t1: 54.4, title: 'ตลาดอินโดจีนริมโขง', sub: 'แปดเผ่าชนพื้นเมือง ตระการตาชายโขง'},
      callouts: [{label: 'ตลาดอินโดจีน', dx: 120, dy: -150, p: [MARKET[0], 1.0, MARKET[1]], t0: 51.4, t1: 54.2}],
      camera: [NI_IN, NI_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
