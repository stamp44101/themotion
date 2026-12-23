// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/tak.md, cloud's call under the owner's delegation, 22 Dec 2569): hero / duel / march /
// raheng / teak / grow / dam / damopen / krathong / today. Held years: 2507 (the Bhumibol dam opened, 17 May 1964); the counter
// lands on 2569. The elephant duel (ราว 1800, inscription 1 gives no year), Phraya Tak's march to Ayutthaya (ราว 2308), the
// move to บ้านระแหง (Rama II, no year found), the dam's start (2500 or 2501) and the krathong festival's first year are never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {COVER_AT, DAM, DUEL_AT, LANDING, OLD_TOWN, SHRINE, SUSPENSION} from './places';

type Key = CameraKey;
void OLD_TOWN;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the gilt horseman on the whole tile, from the south
const C0: Key = [0, COVER_AT[0] - 1, 22, COVER_AT[1] + 12, 330, 6, 34, 30];
const C1: Key = [2.8, COVER_AT[0] - 1, 22, COVER_AT[1] + 12, 318, 9, 35, 30];
// duel: the two war elephants on the plain north of the town, from the south-south-east
const DU_IN: Key = [4.2, DUEL_AT[0], 1.2, DUEL_AT[1], 30, 12, 36, 30];
const DU_END: Key = [8.4, DUEL_AT[0] - 0.8, 1.2, DUEL_AT[1] - 0.3, 26, 34, 34, 30];
// march: Phraya Tak's column south down the east bank, from the south-west across the river
const MA_IN: Key = [10.2, -12.6, 1, -18.5, 32, -30, 40, 30];
const MA_END: Key = [14.2, -8.6, 1, -6.5, 32, -10, 40, 30];
// raheng: boats bring the town down the Ping to the east bank; houses go up; from across the river
const RA_IN: Key = [16.2, -16.4, 1, -9.6, 30, -40, 46, 30];
const RA_END: Key = [20.2, -3.6, 1, 3.0, 36, -60, 44, 30];
// teak: rafts down the Ping past the landing; elephants stack logs; from the west bank
const TE_IN: Key = [22.2, -1.0, 1, 11.5, 40, -70, 44, 30];
const TE_END: Key = [26.4, 1.2, 1, 18.0, 36, -95, 44, 30];
// grow: the whole town from the south along the Ping
const GR_IN: Key = [28.2, 2, 1, 6, 170, 10, 40, 30];
const GR_END: Key = [35.0, 2, 1, 6, 195, 30, 40, 30];
// dam: the arch wall rises across the Ping at the north-west corner, from the south-east (downstream)
const DA_IN: Key = [36.8, DAM[0] + 1.0, 2.4, DAM[1] + 0.6, 42, 40, 30, 30];
const DA_END: Key = [40.0, DAM[0] + 0.8, 2.4, DAM[1] + 0.4, 38, 55, 30, 30];
// damopen: from the dam down the valley to the town
const DO_IN: Key = [41.8, DAM[0] + 5.0, 2, DAM[1] + 6.0, 62, 35, 36, 30];
const DO_END: Key = [44.4, DAM[0] + 7.0, 2, DAM[1] + 9.0, 74, 22, 36, 30];
// krathong: the lamps down the Ping past the footbridge, the shrine on the bank, from the east-south-east
// bridge: the bicentenary footbridge goes up across the Ping, from the south-east
const BRIDGE_MID: [number, number] = [(SUSPENSION[0][0] + SUSPENSION[1][0]) / 2, (SUSPENSION[0][1] + SUSPENSION[1][1]) / 2];
const BR_IN: Key = [46.0, BRIDGE_MID[0], 1, BRIDGE_MID[1], 30, 70, 32, 30];
const BR_END: Key = [48.2, BRIDGE_MID[0] + 0.4, 1, BRIDGE_MID[1] - 0.6, 34, 55, 34, 30];
const KR_IN: Key = [49.6, (SHRINE[0] + SUSPENSION[1][0]) / 2 - 1.3, 1, 3.6, 40, 60, 36, 30];
const KR_END: Key = [53.2, (SHRINE[0] + SUSPENSION[1][0]) / 2 - 0.8, 1, 3.4, 48, 30, 38, 30];
// the landing: the whole tile again at the cover's distance, now a town on the Ping with the dam in the corner
// the end: back to Bhumibol at night, the lit crest and the reservoir, at the scale of the opening shot
const END: Key = [56.6, DAM[0] + 3.0, 8, DAM[1] + 4.0, 62, 32, 34, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1240,
  after: 2026,
  camera: [
    ...between(C1, DU_IN, 4),
    ...between(DU_END, MA_IN, 3),
    ...between(MA_END, RA_IN, 3),
    ...between(RA_END, TE_IN, 3),
    ...between(TE_END, GR_IN, 4),
    ...between(GR_END, DA_IN, 4),
    ...between(DA_END, DO_IN, 3),
    ...between(DO_END, BR_IN, 3),
    ...between(BR_END, KR_IN, 2),
    ...between(KR_END, END, 4),
    END,
    [60, DAM[0] + 3.4, 8, DAM[1] + 4.5, 68, 22, 34, 30],
  ],
  beats: [
    {
      // the cover: the giant gilt horseman gallops in over the plain and rears with the sword raised. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1240, 1240.5],
      camera: [C0, C1],
    },
    {
      // inscription 1: Ramkhamhaeng, aged 19, beats Khun Sam Chon of Mueang Chot on elephant-back at เมืองตาก (ราว 1800)
      id: 'duel',
      kind: 'fight',
      t: [3.0, 8.8],
      year: [1252, 1272],
      caption: {t0: 3.1, title: 'ชนช้างชนะขุนสามชน', sub: 'พ่อขุนรามคำแหง พระชนม์ 19 ปี ศิลาจารึกหลักที่ 1'},
      era: 'สุโขทัย',
      camera: [DU_IN, DU_END],
    },
    {
      // Phraya Tak (later King Taksin) takes Tak's men south to defend Ayutthaya (ราว 2308); never held
      id: 'march',
      kind: 'procession',
      t: [8.8, 14.6],
      year: [1760, 1770],
      caption: {t0: 8.9, title: 'พระยาตากยกทัพลงใต้', sub: 'ลงไปช่วยรักษากรุงศรีอยุธยา'},
      era: 'อยุธยา',
      camera: [MA_IN, MA_END],
    },
    {
      // Rama II moves the town from the west bank to บ้านระแหง on the east bank (year not found: a span)
      id: 'raheng',
      kind: 'arrive',
      t: [14.6, 20.6],
      // inside Rama II's reign (2352-2367), shown with ราว and never held
      year: [1809, 1824],
      caption: {t0: 14.7, title: 'ย้ายเมืองมาบ้านระแหง', sub: 'สมัยรัชกาลที่ 2 ฝั่งซ้ายแม่น้ำปิง'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'บ้านระแหง', dx: 110, dy: -150, p: [-2.2, 1.2, 2.2], t0: 19.2, t1: 20.6}],
      camera: [RA_IN, RA_END],
    },
    {
      // the teak trade: log rafts from Raheng down the Ping to Paknampho; Chinese traders' shophouses at Trok Ban Chin
      id: 'teak',
      kind: 'trade',
      t: [20.6, 26.8],
      year: [1856, 1915],
      caption: {t0: 20.7, title: 'แพซุงสักล่องแม่น้ำปิง', sub: 'จากระแหงลงไปปากน้ำโพ'},
      callouts: [{label: 'ตรอกบ้านจีน', dx: 110, dy: -150, p: [4.95, 1.0, 20.2], t0: 25.0, t1: 26.6}],
      camera: [TE_IN, TE_END],
    },
    {
      // the grow shot: Phahonyothin, the market, the town along the Ping
      id: 'grow',
      kind: 'grow',
      t: [26.8, 35.4],
      year: [1916, 1956],
      caption: {t0: 26.9, title: 'เมืองตากโตริมแม่น้ำปิง', sub: 'ถนนพหลโยธิน ตลาด สะพานข้ามปิง'},
      camera: [GR_IN, GR_END],
    },
    {
      // the Yanhee dam goes up across the Ping (start 2500 or 2501: never held); drawn at the tile's north-west corner
      id: 'dam',
      kind: 'build',
      t: [35.4, 40.0],
      year: [1957, 1963.6],
      caption: {t0: 35.5, title: 'สร้างเขื่อนยันฮี', sub: 'คอนกรีตโค้ง สูง 154 เมตร'},
      era: 'ปัจจุบัน',
      camera: [DA_IN, DA_END],
    },
    {
      // 17 May 2507 (1964): the dam opens, renamed for King Bhumibol; the spillway, the power line to the town
      id: 'damopen',
      kind: 'celebrate',
      t: [40.0, 44.8],
      year: {hold: 1964},
      caption: {t0: 40.1, title: 'เปิดเขื่อนภูมิพล', sub: '17 พ.ค. 2507 เขื่อนอเนกประสงค์แห่งแรก'},
      callouts: [{label: 'เขื่อนภูมิพล', dx: 120, dy: -150, p: [DAM[0], 4.6, DAM[1]], t0: 41.0, t1: 44.4}],
      camera: [DO_IN, DO_END],
    },
    {
      // the payoff: ลอยกระทงสาย, a thousand coconut-shell lamps in a line down the Ping (first year not named)
      // the bicentenary footbridge (สะพานสมโภชกรุงรัตนโกสินทร์ 200 ปี, 2525): the counter passes it, no year named
      id: 'bridge',
      kind: 'build',
      t: [44.8, 48.8],
      year: [1965, 1983],
      caption: {t0: 44.9, title: 'สะพานแขวนข้ามแม่น้ำปิง', sub: 'สร้างฉลองกรุงรัตนโกสินทร์ครบ 200 ปี'},
      camera: [BR_IN, BR_END],
    },
    {
      id: 'krathong',
      kind: 'procession',
      t: [48.8, 54.4],
      year: [1983.5, 2025.5],
      caption: {t0: 48.9, t1: 53.8, title: 'ลอยกระทงสาย', sub: 'ประทีปกะลานับพันลอยเป็นสายกลางแม่น้ำปิง'},
      callouts: [{label: 'ศาลพระเจ้าตาก', dx: 120, dy: -150, p: [SHRINE[0], 2.6, SHRINE[1]], t0: 50.0, t1: 53.0}],
      camera: [KR_IN, KR_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
