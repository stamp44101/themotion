// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/angthong.md, cloud's call under the owner's delegation): hero / wiset / pamok / palatchu /
// move / rice / grow / buddha / fair / today. Held years: 2127 (the royal chronicle first names วิเศษไชยชาญ); the counter
// lands on 2569. The haul of the Pa Mok image (ราว 2269, king and year differ between sources), Khun Rong Palat Chu's
// volunteers (2302, 400 or 5,000 men by chronicle version), the move to บางแก้ว (no year in any source: after the 2356 dam
// attempt) and the Wat Muang image (built ราว 2533-2551, 92 or 95 m) are never held and never named in a caption.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {BANG_CHAK, CHAI_SONGKHRAM, COVER_AT, FAIR, HAUL_TO, KHUN_IN, LANDING, MOVE_TOWN, PILLAR, WAT_MUANG, WISET} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant drum on the rice plain, the whole tile from the south
const C0: Key = [0, -9, 21, 22, 430, 4, 36, 30];
const C1: Key = [3.0, -9, 21, 22, 412, 8, 37, 30];
// wiset: boats come up the Noi to the east-bank landing, the town goes up; from the east across the fields
const WI_IN: Key = [4.6, WISET[0] - 5.1, 1, WISET[1] + 7.7, 30, -30, 40, 30];
const WI_END: Key = [8.2, WISET[0] - 2.4, 1, WISET[1] + 1.2, 26, -40, 40, 30];
// pamok: the crowd hauls the reclining image inland from the eroding bank. Close, from inland and across the haul (the
// image's length lies along the bank, az ~47, so the camera swings round from az -8 to -40 to see it side-on), the four
// ropes and the haulers in front, the river and the far bank behind (owner's mid-clip review: it was tiny and end-on)
const PM_IN: Key = [10.3, HAUL_TO[0] + 0.15, 0.4, HAUL_TO[1] + 0.25, 13.5, -8, 38, 30];
const PM_END: Key = [13.0, HAUL_TO[0] - 0.55, 0.4, HAUL_TO[1] + 0.75, 12.5, -40, 36, 30];
// palatchu: the men walk in to Khun Rong's banner at Bang Chak, drill, file out south behind the banner and meet the
// Burmese line coming in across the field. Close and from the north (az -155 to -168), so the march runs up the frame:
// on the muster by 15.0 s with the men streaming in from both sides (lead's review), the drill, the column forming, then
// both lines, the Thai files low and the Burmese and the elephant above them, all below the caption (fitted per key)
const PC_IN: Key = [15.0, BANG_CHAK[0] - 1.1, 0.5, BANG_CHAK[1] - 0.4, 14.5, -155, 38, 30];
const PC_DRILL: Key = [16.3, BANG_CHAK[0] - 1.2, 0.5, BANG_CHAK[1] - 0.1, 13.5, -162, 37, 30];
const PC_FORM: Key = [17.0, BANG_CHAK[0] - 1.1, 0.5, BANG_CHAK[1] - 0.3, 15.5, -168, 34, 30];
const PC_MID: Key = [18.0, BANG_CHAK[0] - 1.45, 0.5, BANG_CHAK[1] + 4.4, 20, -168, 33, 30];
const PC_END: Key = [19.4, BANG_CHAK[0] - 1.45, 0.5, BANG_CHAK[1] + 5.35, 18.5, -168, 33, 30];
// move: the carts go east across the plain to บ้านแห; the boats ferry the town over to บางแก้ว
// the move opens on the carts (owner's review): the convoy strung out on the track east, from behind it
const MV_IN: Key = [21.0, -22.5, 0.5, -5.4, 26, -100, 40, 30];
const MV_END: Key = [25.6, -3.4, 1, 1.8, 30, -95, 42, 30];
// rice: the barges come down the Chao Phraya round the town's bend past the landing; from across the river
const RI_IN: Key = [27.4, -1.5, 1, 1.0, 34, -25, 44, 30];
const RI_END: Key = [31.4, -2.6, 1, 5.0, 36, -10, 44, 30];
// grow: the town spreads along the river and the roads; the whole east half from the south-west
const GR_IN: Key = [33.0, -7, 1, -2, 165, -30, 42, 30];
const GR_END: Key = [39.2, -9, 1, -4, 190, -60, 40, 30];
// buddha: the great image rises at Wat Muang under scaffolding and is gilded; from the east, the face toward us
const BU_IN: Key = [41.2, WAT_MUANG[0], 6.5, WAT_MUANG[1], 60, 70, 30, 30];
const BU_END: Key = [45.0, WAT_MUANG[0], 7.0, WAT_MUANG[1], 56, 98, 30, 30];
// fair: the drum festival at the drum village, the giant drum back among the drummers; from the south-east
const FA_IN: Key = [47.4, FAIR[0], 1, FAIR[1], 30, 30, 38, 30];
const FA_END: Key = [53.0, FAIR[0] + 0.3, 1, FAIR[1] + 0.2, 36, 4, 37, 30];
// the landing (lead's review of v1): close on the great seated image at night, facing it from the east, low enough that it
// towers; the drum troupe, pilgrims and stalls at its feet are tiny beside it; the end card sits in the sky above its head
const END: Key = [56.6, WAT_MUANG[0] + 1.2, 6.2, WAT_MUANG[1], 46, 76, 24, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1570,
  after: 2026,
  camera: [
    ...between(C1, WI_IN, 5),
    ...between(WI_END, PM_IN, 5, 0.9),
    ...between(PM_END, PC_IN, 8, 2.0),
    ...between(PC_END, MV_IN, 6, 0),
    ...between(MV_END, RI_IN, 4),
    ...between(RI_END, GR_IN, 4),
    ...between(GR_END, BU_IN, 4),
    ...between(BU_END, FA_IN, 5, 0.6),
    ...between(FA_END, END, 6, 0.5),
    END,
    [60, WAT_MUANG[0] + 1.2, 6.4, WAT_MUANG[1], 50, 66, 24, 30],
  ],
  beats: [
    {
      // the cover: a giant red drum rolls over the golden rice plain, stops, and a giant beater strikes it. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1570, 1570.5],
      camera: [C0, C1],
    },
    {
      // the royal chronicle first names เมืองวิเศษไชยชาญ in 2127, on the แม่น้ำน้อย (the old town at บ้านจวน)
      id: 'wiset',
      kind: 'arrive',
      t: [3.0, 8.6],
      year: {hold: 1584},
      caption: {t0: 3.1, title: 'วิเศษไชยชาญริมแม่น้ำน้อย', sub: 'พงศาวดารกล่าวถึงครั้งแรก พ.ศ. 2127'},
      era: 'อยุธยา',
      callouts: [{label: 'เมืองวิเศษไชยชาญ', dx: 110, dy: -150, p: [WISET[0] + 0.6, 1.4, WISET[1] - 0.4], t0: 7.6, t1: 8.5}],
      camera: [WI_IN, WI_END],
    },
    {
      // the river eats the bank under the old viharn; the image is hauled inland on rollers (ราว 2269, never held)
      id: 'pamok',
      kind: 'procession',
      t: [8.6, 14.4],
      year: [1720, 1732],
      caption: {t0: 8.7, title: 'ชะลอพระนอนหนีตลิ่งพัง', sub: 'พระนอนวัดป่าโมก สมัยอยุธยาตอนปลาย'},
      camera: [PM_IN, PM_END],
    },
    {
      // ขุนรองปลัดชู raises the men of Wiset Chai Chan (กองอาทมาต) at บางจัก and takes them south against the Burmese (2302)
      id: 'palatchu',
      kind: 'fight',
      t: [14.4, 20.2],
      year: [1755, 1762],
      caption: {t0: 14.5, title: 'กองอาทมาตออกสู้พม่า', sub: 'ขุนรองปลัดชู ชาววิเศษไชยชาญ'},
      camera: [PC_IN, PC_DRILL, PC_FORM, PC_MID, PC_END],
    },
    {
      // the Noi silts up; the town moves to the Chao Phraya, first to บ้านแห, then over to the mouth of คลองบางแก้ว
      id: 'move',
      kind: 'arrive',
      t: [20.2, 26.0],
      year: [1813, 1825],
      caption: {t0: 20.3, title: 'ย้ายเมืองมาริมเจ้าพระยา', sub: 'แม่น้ำน้อยตื้นเขิน ตั้งเมืองอ่างทองที่บางแก้ว'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'บางแก้ว', dx: 110, dy: -150, p: [MOVE_TOWN[0], 0.6, MOVE_TOWN[1]], t0: 24.6, t1: 25.9}],
      camera: [MV_IN, MV_END],
    },
    {
      // the rice trade: barges of paddy down the Chao Phraya to Bangkok past the landing
      id: 'rice',
      kind: 'trade',
      t: [26.0, 31.8],
      year: [1860, 1915],
      caption: {t0: 26.1, title: 'เรือข้าวล่องเจ้าพระยา', sub: 'ท้องทุ่งเหลืองอร่ามดั่งอ่างทองคำ'},
      camera: [RI_IN, RI_END],
    },
    {
      // the grow shot: the town along the river, the bridges, ถนนสายเอเชีย
      id: 'grow',
      kind: 'grow',
      t: [31.8, 39.6],
      year: [1916, 1987],
      caption: {t0: 31.9, title: 'อ่างทองโตริมเจ้าพระยา', sub: 'สะพานข้ามแม่น้ำ ถนนสายเอเชีย ตลาดริมน้ำ'},
      callouts: [{label: 'วัดขุนอินทประมูล', dx: 110, dy: -150, p: [KHUN_IN[0], 0.6, KHUN_IN[1]], t0: 35.0, t1: 38.6}],
      camera: [GR_IN, GR_END],
    },
    {
      // the great seated image at วัดม่วง goes up in concrete and is gilded (ราว 2533-2551; never held, no year named)
      id: 'buddha',
      kind: 'build',
      t: [39.6, 45.4],
      year: [1990, 2008],
      caption: {t0: 39.7, title: 'สร้างพระใหญ่วัดม่วง', sub: 'ปางมารวิชัย สูงราว 92 เมตร'},
      era: 'ปัจจุบัน',
      camera: [BU_IN, BU_END],
    },
    {
      // the payoff: the drum village of บ้านเอกราช beats its drums for the world; the giant drum is back
      id: 'fair',
      kind: 'celebrate',
      t: [45.4, 53.4],
      year: [2009, 2025.5],
      caption: {t0: 45.5, t1: 52.8, title: 'จังหวะกลอง จังหวะโลก', sub: 'หมู่บ้านทำกลองเอกราช อำเภอป่าโมก'},
      camera: [FA_IN, FA_END],
    },
    {id: 'today', kind: 'today', t: [53.6, 56.4], year: [2025.6, 2026]},
  ],
});
void PILLAR;

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
