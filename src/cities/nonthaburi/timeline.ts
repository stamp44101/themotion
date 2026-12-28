// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/nonthaburi.md, cloud's call under the owner's delegation): hero / talatkhwan / cut / fort /
// kret / mon / durian / hall / grow / purple / today. Held years: 2092 (บ้านตลาดขวัญ raised to เมืองนนทบุรี), 2471 (the
// provincial hall moves into the old school at ท่าน้ำนนท์) and 2559 (the Purple Line opens, 6 Aug 2016); the counter lands on
// 2569. The shortcut (ราว 2179, one source), Narai's move (ราว 2208, one source), Khlong Lat Kret (2265 "by tradition"), the
// Mon potters (2317 and 2358 waves) and the durian era are never held and read "ราว".
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CHEDI, CUT, KILNS, LAT_KRET, MUSEUM, ORCHARD, PNK, TALAT_KHWAN} from './places';

type P = [number, number];
const sm = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
const lenOf = (pts: P[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
const at = (pts: P[], d: number): P => {
  let r = Math.max(0, d);
  for (let i = 1; i < pts.length; i++) {
    const len = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (r <= len) return [pts[i - 1][0] + ((pts[i][0] - pts[i - 1][0]) * r) / len, pts[i - 1][1] + ((pts[i][1] - pts[i - 1][1]) * r) / len];
    r -= len;
  }
  return pts[pts.length - 1];
};
/** where the dig front stands at t (the same curves as actors.ts cutK / kretK, on the beats' seconds) */
const cutAt = (t: number) => at(CUT, sm(((t - 8.6) / 5.6 - 0.1) / 0.72) * lenOf(CUT));
const kretAt = (t: number) => at(LAT_KRET, sm(((t - 19.8) / 5.6 - 0.1) / 0.68) * lenOf(LAT_KRET));

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant Mon jar thrown on its wheel on the land inside the old river's loop; the whole tile from the south
const C0: Key = [0, -9, 19, 0, 330, 8, 33, 30];
const C1: Key = [3.0, -9, 19, 0, 318, 12, 34, 30];
// talatkhwan (2092): market boats come down to the east bank at บางกระสอ, the houses go up; from the east across the bank
const TK_IN: Key = [4.6, TALAT_KHWAN[0] - 1.0, 0.5, TALAT_KHWAN[1] - 0.6, 26, 62, 40, 30];
const TK_END: Key = [8.2, TALAT_KHWAN[0] - 1.2, 0.5, TALAT_KHWAN[1] - 0.2, 23, 42, 39, 30];
// cut (ราว 2179): the diggers open the shortcut north to south and the river runs through; following the dig front
const CT_IN: Key = [9.8, cutAt(9.8)[0] + 0.6, 0.4, cutAt(9.8)[1] + 0.8, 32, -40, 48, 30];
const CT_MID: Key = [11.8, cutAt(11.8)[0] + 0.6, 0.4, cutAt(11.8)[1] + 0.8, 33, -32, 48, 30];
const CT_END: Key = [14.0, cutAt(13.8)[0] + 0.4, 0.4, cutAt(13.8)[1] + 0.4, 34, -24, 48, 30];
// fort (ราว 2208): boats bring the town to ปากคลองอ้อม, the wall and ป้อมทับทิม go up; from the south-west over the town
const FT_IN: Key = [15.6, -6.2, 0.5, -5.6, 28, -45, 42, 30];
const FT_END: Key = [19.6, -5.2, 0.5, -3.6, 24, -75, 40, 30];
// kret (2265): the diggers cut across the neck of the loop and Ko Kret is an island; from the east over ปากเกร็ด
const KR_IN: Key = [21.2, kretAt(21.2)[0] - 0.6, 0.4, kretAt(21.2)[1] + 0.6, 28, 72, 46, 30];
const KR_MID: Key = [23.0, kretAt(23.0)[0] - 0.6, 0.4, kretAt(23.0)[1] + 0.4, 28, 86, 45, 30];
const KR_END: Key = [25.2, kretAt(24.8)[0] - 0.8, 0.4, kretAt(24.8)[1] - 1.0, 28, 100, 44, 30];
// mon: the potters' kilns smoke, the jars go down to the boats, the white chedi goes up on the island's point
const MN_IN: Key = [27.0, KILNS[0] + 1.4, 0.5, KILNS[1] - 0.8, 23, 65, 40, 30];
const MN_END: Key = [30.8, CHEDI[0] - 0.6, 0.6, CHEDI[1] + 0.2, 19, 98, 36, 30];
// durian: the raised-bed orchards along คลองอ้อม and the boats of durian going down to the market at the pier
const DU_IN: Key = [32.4, ORCHARD[0] - 3.0, 0.5, ORCHARD[1] - 4.6, 21, 15, 42, 30];
const DU_END: Key = [35.8, ORCHARD[0] + 4.2, 0.5, ORCHARD[1] - 4.4, 21, 0, 42, 30];
// hall (2471): the officials land at ท่าน้ำนนท์ and the flag goes up on the old school; from across the river, low over water
const HL_IN: Key = [37.4, MUSEUM[0] - 0.3, 0.6, MUSEUM[1], 15, -78, 32, 30];
const HL_END: Key = [40.6, MUSEUM[0], 0.6, MUSEUM[1] + 0.1, 13, -100, 30, 30];
// grow: the city spreads over the orchards, the two bridges go over the river, the towers come; the whole east half
const GR_IN: Key = [42.2, -3, 1, -8, 118, -30, 44, 30];
const GR_END: Key = [47.4, -2, 1, -12, 132, -62, 42, 30];
// purple (2559): the train crosses the Chao Phraya on its viaduct beside the Phra Nang Klao bridge; from downstream
const PU_IN: Key = [49.4, PNK[0] + 0.4, 1.0, PNK[1] + 0.5, 16, 24, 28, 30];
const PU_END: Key = [53.2, PNK[0] + 1.2, 1.0, PNK[1] + 0.8, 14, 22, 27, 30];
// the landing: close on Ko Kret's leaning chedi at night from upstream (north, az 164), low over the river, so its lean
// toward the river reads in profile and the city down the river (Pak Kret, the bridges, the Purple Line) lies behind it
// as small lights; the target sits near the spire so the chedi fills the lower half under the end card
const END: Key = [56.6, CHEDI[0], 2.2, CHEDI[1], 15, 164, 13, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1540,
  after: 2026,
  camera: [
    ...between(C1, TK_IN, 5),
    ...between(TK_END, CT_IN, 5),
    ...between(CT_END, FT_IN, 4),
    ...between(FT_END, KR_IN, 6, 0.9),
    ...between(KR_END, MN_IN, 4),
    ...between(MN_END, DU_IN, 6, 0.9),
    ...between(DU_END, HL_IN, 5, 0.6),
    ...between(HL_END, GR_IN, 4),
    ...between(GR_END, PU_IN, 4),
    ...between(PU_END, END, 6, 0.6),
    END,
    [60, CHEDI[0], 2.3, CHEDI[1], 16.5, 170, 14, 30],
  ],
  beats: [
    {
      // the cover: a giant Mon jar is thrown on a turning wheel, its walls pulled up and banded, then it sinks. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1540, 1540.5],
      camera: [C0, C1],
    },
    {
      // สมเด็จพระมหาจักรพรรดิ raises บ้านตลาดขวัญ to a town, เมืองนนทบุรี, in 2092 (held)
      id: 'talatkhwan',
      kind: 'trade',
      t: [3.0, 8.6],
      year: {hold: 1549},
      caption: {t0: 3.1, title: 'ตั้งเมืองนนทบุรี', sub: 'ยกบ้านตลาดขวัญเป็นเมือง พ.ศ. 2092'},
      era: 'อยุธยา',
      callouts: [{label: 'บ้านตลาดขวัญ', dx: 110, dy: -150, p: [TALAT_KHWAN[0] + 0.3, 0.8, TALAT_KHWAN[1]], t0: 7.2, t1: 8.5}],
      camera: [TK_IN, TK_END],
    },
    {
      // Prasat Thong's shortcut: the old bed round the west becomes คลองอ้อม (ราว 2179; one source; never held)
      id: 'cut',
      kind: 'build',
      t: [8.6, 14.2],
      year: [1632, 1640],
      caption: {t0: 8.7, title: 'ขุดคลองลัดเมืองนนท์', sub: 'พระเจ้าปราสาททอง สายเดิมเป็นคลองอ้อม'},
      camera: [CT_IN, CT_MID, CT_END],
    },
    {
      // Narai moves the town to the mouth of คลองอ้อม to guard the new reach: a wall and ป้อมทับทิม (ราว 2208; one source)
      id: 'fort',
      kind: 'arrive',
      t: [14.2, 19.8],
      year: [1661, 1669],
      caption: {t0: 14.3, title: 'ย้ายเมืองมาปากคลองอ้อม', sub: 'สมเด็จพระนารายณ์ สร้างกำแพงและป้อมริมน้ำ'},
      camera: [FT_IN, FT_END],
    },
    {
      // Khlong Lat Kret dug across the neck of the loop under พระเจ้าท้ายสระ (2265 by tradition): Ko Kret becomes an island
      id: 'kret',
      kind: 'build',
      t: [19.8, 25.4],
      year: [1719, 1725],
      caption: {t0: 19.9, title: 'ขุดคลองลัดเกร็ด', sub: 'เกิดเกาะเกร็ด สมัยพระเจ้าท้ายสระ'},
      callouts: [{label: 'เกาะเกร็ด', dx: -120, dy: -150, p: [-2.9, 0.6, -35.2], t0: 23.6, t1: 25.2}],
      camera: [KR_IN, KR_MID, KR_END],
    },
    {
      // the Mon settle Ko Kret (the Thonburi and Rama II waves) and fire their jars; the white chedi on the point
      id: 'mon',
      kind: 'trade',
      t: [25.4, 31.0],
      year: [1775, 1860],
      caption: {t0: 25.5, title: 'มอญเกาะเกร็ดปั้นหม้อ', sub: 'ชาวมอญตั้งรกราก โอ่งและหม้อดินล่องเรือไปขาย'},
      era: 'รัตนโกสินทร์',
      camera: [MN_IN, MN_END],
    },
    {
      // the durian of the raised-bed orchards along คลองอ้อม goes down by boat to the market at the pier
      id: 'durian',
      kind: 'procession',
      t: [31.0, 36.0],
      year: [1877, 1927],
      caption: {t0: 31.1, title: 'ทุเรียนนนท์ล่องเรือไปขาย', sub: 'สวนยกร่องริมคลองอ้อม'},
      camera: [DU_IN, DU_END],
    },
    {
      // the provincial hall moves into the old ราชวิทยาลัย school building at ท่าน้ำนนท์ in 2471 (held); the museum today
      id: 'hall',
      kind: 'arrive',
      t: [36.0, 40.8],
      year: {hold: 1928},
      caption: {t0: 36.1, title: 'ศาลากลางมาท่าน้ำนนท์', sub: 'อาคารไม้ริมน้ำ ปัจจุบันพิพิธภัณฑ์นนทบุรี'},
      callouts: [{label: 'ศาลากลางหลังเก่า', dx: 120, dy: -160, p: [MUSEUM[0] + 0.2, 0.9, MUSEUM[1]], t0: 39.0, t1: 40.6}],
      camera: [HL_IN, HL_END],
    },
    {
      // the grow shot: the city over the orchards, the Phra Nang Klao (2528) and Rama V (2545) bridges, the towers
      id: 'grow',
      kind: 'grow',
      t: [40.8, 47.6],
      year: [1929, 2015.5],
      caption: {t0: 40.9, title: 'เมืองโตทับสวนผลไม้', sub: 'สะพานพระนั่งเกล้า สะพานพระราม 5 ศูนย์ราชการ'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'สะพานพระนั่งเกล้า', dx: 110, dy: -150, p: [PNK[0], 0.8, PNK[1]], t0: 44.2, t1: 47.2}],
      camera: [GR_IN, GR_END],
    },
    {
      // the Purple Line opens on 6 August 2016 (2559, held): the first train over the Chao Phraya
      id: 'purple',
      kind: 'celebrate',
      t: [47.6, 53.4],
      year: {hold: 2016},
      caption: {t0: 47.7, t1: 53.0, title: 'สายสีม่วงข้ามเจ้าพระยา', sub: 'รถไฟฟ้าเปิดให้บริการ 6 สิงหาคม 2559'},
      camera: [PU_IN, PU_END],
    },
    {id: 'today', kind: 'today', t: [53.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
