// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/prachinburi.md, cloud's call under the owner's delegation, 25 Dec 2569): hero / moat /
// khmer / bangkhang / mansion / train / grow / herbs / forest / bodhi / today. Held years: 2452 (the mansion built for
// Rama V's visit) and 2548 (the forest complex inscribed as World Heritage, 15 July 2005); the counter lands on 2569. Si
// Mahosot's moat (ราวพุทธศตวรรษที่ 11-16), the Khmer healing hall (Jayavarman VII), the move to the river (เมืองบางคาง), the
// railway (1 ม.ค. 2467 in the old reckoning, 1925 CE) and the herb hospital's start are never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {ABHAI, CHAPEL, HERB_GARDEN, MOAT_C, RAIL_Z, SA_MORAKOT, STATION, TREE} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant Bodhi tree at the south edge with the whole tile behind it, from the south
const C0: Key = [0, 3, 8, 4, 330, 4, 34, 30];
const C1: Key = [2.8, 3, 8, 4, 318, 8, 35, 30];
// moat: Dvaravati diggers ring the enclosure with its moat, from the south-west
const MO_IN: Key = [4.4, MOAT_C[0], 0.5, MOAT_C[1], 34, -24, 40, 30];
const MO_END: Key = [8.4, MOAT_C[0], 0.5, MOAT_C[1] + 0.4, 30, 4, 38, 30];
// khmer: pilgrims and the sick carried down to the healing hall at Sa Morakot, from the west, looking along the
// tile's south edge so the edge stays out of the narrow frame
const KH_IN: Key = [10.2, (CHAPEL[0] + MOAT_C[0]) / 2 + 0.6, 0.5, 38.2, 26, -84, 40, 30];
const KH_END: Key = [14.2, CHAPEL[0] - 0.4, 0.5, 39.2, 24, -100, 38, 30];
// bangkhang: families walk north from the old city to the river bank and raise houses, from the south-west
const BK_IN: Key = [16.2, 4.0, 0.5, 18.0, 40, -20, 42, 30];
const BK_END: Key = [20.2, 0.6, 0.5, 7.0, 36, -46, 42, 30];
// mansion: the two-storey European house rises in its park on the south bank; it faces the river, so the camera stands
// over the water to the north-west and looks across it (no trees between)
const MA_IN: Key = [22.2, ABHAI[0], 1.0, ABHAI[1], 12, -150, 30, 30];
const MA_END: Key = [25.4, ABHAI[0], 1.0, ABHAI[1], 10, -125, 34, 30];
// train: the first train runs down the line past the new station, from the west looking east along the track so the
// train comes toward the lens (a portrait frame is narrow across the line)
const TR_IN: Key = [28.2, STATION[0] + 8, 0.5, RAIL_Z, 34, -98, 34, 30];
const TR_END: Key = [30.8, STATION[0] - 3, 0.5, RAIL_Z + 1, 30, -110, 32, 30];
// grow: the whole town from the south, as on the cover
const GR_IN: Key = [33.6, 2, 1, 4, 170, -12, 40, 30];
const GR_END: Key = [39.0, 4, 1, 2, 195, 18, 40, 30];
// herbs: the hospital's herb beds and drying racks behind the mansion, from the south-west
const HE_IN: Key = [40.8, HERB_GARDEN[0], 0.5, HERB_GARDEN[1] - 0.6, 20, -26, 34, 30];
const HE_END: Key = [44.2, HERB_GARDEN[0] + 0.4, 0.5, HERB_GARDEN[1] - 0.8, 22, -58, 34, 30];
// forest: the wild elephants come out of the hills of Dong Phaya Yen-Khao Yai on the north edge, from the south
const FO_IN: Key = [46.0, 15, 1.0, -33.4, 30, -12, 40, 30];
const FO_END: Key = [49.2, 19, 1.0, -33.8, 26, 14, 38, 30];
// bodhi: the Bodhi tree of Si Mahosot at dusk, candles round it, Sa Morakot glowing, from the south
const BO_IN: Key = [51.0, TREE[0] + 1.5, 3.0, TREE[1], 32, 30, 30, 30];
const BO_END: Key = [54.4, TREE[0] + 0.6, 3.4, TREE[1] + 0.2, 28, -46, 24, 30];
// the end: the camera keeps swinging round the tree as dusk falls, then comes in low from the north-west, the candle ring
// in the foreground and the crown under the end card, the sky (beyond the tile's south edge) behind the card
const END: Key = [57.0, TREE[0], 3.2, TREE[1], 21, -118, 13, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 560,
  after: 2026,
  camera: [
    ...between(C1, MO_IN, 4),
    ...between(MO_END, KH_IN, 3),
    ...between(KH_END, BK_IN, 3),
    ...between(BK_END, MA_IN, 3),
    // the mansion-to-station crossing (2 km over the trees): slow, and lifted so it does not skim the canopy; [local]'s
    // first render failed check_render with a 9.6 luma step here at 26.86 s
    ...between(MA_END, TR_IN, 6, 0.8),
    ...between(TR_END, GR_IN, 3),
    ...between(GR_END, HE_IN, 4),
    ...between(HE_END, FO_IN, 3),
    ...between(FO_END, BO_IN, 4),
    ...between(BO_END, END, 3),
    END,
    [60, TREE[0], 3.8, TREE[1], 18, -146, 9, 30],
  ],
  beats: [
    {
      // the cover: the giant Bodhi tree grows up out of the plain at the south edge, its leaves shivering. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [560, 560.5],
      camera: [C0, C1],
    },
    {
      // Si Mahosot: a Dvaravati town ringed by a rampart and moat (th.wiki: ราวพุทธศตวรรษที่ 11-18); never held
      id: 'moat',
      kind: 'build',
      t: [3.0, 8.8],
      year: [600, 660],
      caption: {t0: 3.1, title: 'ขุดคูเมืองศรีมโหสถ', sub: 'เมืองทวารวดี คันดินคูน้ำ 700 × 1,550 เมตร'},
      era: 'ทวารวดี',
      camera: [MO_IN, MO_END],
    },
    {
      // Jayavarman VII's healing halls (r. 1181-1218): the shrine at Sa Morakot (Silpa-mag; one source, so สันนิษฐาน)
      id: 'khmer',
      kind: 'procession',
      t: [8.8, 14.6],
      year: [1184, 1210],
      caption: {t0: 8.9, title: 'ขอมสร้างอโรคยศาลา', sub: 'สันนิษฐานว่าอยู่ที่สระมรกต สมัยชัยวรมันที่ 7'},
      era: 'ขอม',
      callouts: [{label: 'สระมรกต', dx: 110, dy: -150, p: [SA_MORAKOT[0], 0.4, SA_MORAKOT[1]], t0: 12.0, t1: 14.2}],
      camera: [KH_IN, KH_END],
    },
    {
      // the old city empties; the people settle on the river (early Ayutthaya chronicles call it เมืองบางคาง); a span
      id: 'bangkhang',
      kind: 'arrive',
      t: [14.6, 20.6],
      year: [1460, 1560],
      caption: {t0: 14.7, title: 'ย้ายเมืองมาริมแม่น้ำ', sub: 'สมัยอยุธยาเรียกเมืองบางคาง ทางผ่านไปกัมพูชา'},
      era: 'อยุธยา',
      camera: [BK_IN, BK_END],
    },
    {
      // 2452 (1909): Chao Phraya Abhaibhubejhr (ชุ่ม อภัยวงศ์) builds the mansion for Rama V's visit; the king died
      // before he could stay in it. Held through the beat.
      id: 'mansion',
      kind: 'build',
      t: [20.6, 26.4],
      year: {hold: 1909},
      caption: {t0: 20.7, title: 'ตึกรอรับเสด็จรัชกาลที่ 5', sub: 'เจ้าพระยาอภัยภูเบศร สร้าง พ.ศ. 2452'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'ตึกเจ้าพระยาอภัยภูเบศร', dx: 120, dy: -150, p: [ABHAI[0], 1.2, ABHAI[1]], t0: 23.0, t1: 25.3}],
      camera: [MA_IN, MA_END],
    },
    {
      // the Eastern Line from Chachoengsao reaches Prachin Buri: 1 ม.ค. 2467 old reckoning = 1 Jan 1925; never held
      id: 'train',
      kind: 'arrive',
      t: [26.4, 32.0],
      year: [1922, 1928],
      caption: {t0: 26.5, title: 'รถไฟมาถึงเมืองปราจีน', sub: 'ทางรถไฟสายตะวันออก จากฉะเชิงเทรา'},
      camera: [TR_IN, TR_END],
    },
    {
      // the grow shot: Suwinthawong road, the bridge over the river, the market, the town spreading south
      id: 'grow',
      kind: 'grow',
      t: [32.0, 39.6],
      year: [1929, 1982],
      caption: {t0: 32.1, title: 'เมืองปราจีนโตสองฝั่งน้ำ', sub: 'ถนนสุวินทวงศ์ สะพานข้ามแม่น้ำ ตลาด'},
      camera: [GR_IN, GR_END],
    },
    {
      // the mansion became the hospital (2484; named for him 2509); its herb work made Abhaibhubejhr a household name
      id: 'herbs',
      kind: 'trade',
      t: [39.6, 44.8],
      year: [1983, 2004],
      caption: {t0: 39.7, title: 'สมุนไพรอภัยภูเบศร', sub: 'โรงพยาบาลในตึกเก่า ต้นแบบการแพทย์แผนไทย'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'สวนสมุนไพร', dx: -120, dy: -150, p: [HERB_GARDEN[0], 0.4, HERB_GARDEN[1]], t0: 41.6, t1: 44.4}],
      camera: [HE_IN, HE_END],
    },
    {
      // 15 July 2548 (2005): UNESCO inscribes the Dong Phayayen-Khao Yai forest complex (Thap Lan, Khao Yai, Pang Sida...)
      id: 'forest',
      kind: 'celebrate',
      t: [44.8, 49.8],
      year: {hold: 2005},
      caption: {t0: 44.9, title: 'ผืนป่ามรดกโลก', sub: 'ดงพญาเย็น–เขาใหญ่ ทับลาน 15 ก.ค. 2548'},
      camera: [FO_IN, FO_END],
    },
    {
      // the payoff: the old Bodhi tree of Si Mahosot (said to be over 2,000 years old: a legend), candles round it at dusk
      id: 'bodhi',
      kind: 'procession',
      t: [49.8, 54.4],
      year: [2006, 2025.5],
      caption: {t0: 49.9, t1: 54.0, title: 'ศรีมหาโพธิ์คู่บ้าน', sub: 'ต้นโพธิ์ที่เล่ากันว่าอายุกว่าสองพันปี'},
      callouts: [{label: 'ต้นศรีมหาโพธิ์', dx: 120, dy: -170, p: [TREE[0], 3.6, TREE[1]], t0: 51.0, t1: 53.8}],
      camera: [BO_IN, BO_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
