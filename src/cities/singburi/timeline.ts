// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline table (docs/briefs/singburi.md, cloud's call under the owner's delegation): hero / kilns / repel / cannon / fall /
// town / grow / fish / monument / fair / today. Exact years on the counter: 2309 (the chronicle dates the camp's fall to
// วันจันทร์ แรม 2 ค่ำ เดือน 8 ปีจอ 2309; the cannon is cast in that year too), 2439 (the new town at บางพุทรา), 2519 (the
// monument opened 29 July) and 2569. The kilns (ราว 2043-2243), the camp's start and its seven won battles (เดือน 3 ปีระกา 2308
// by the chronicle; historians doubt the five months) and the Mae La fish are never held and read ราว.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CAMP, COVER_AT, FAIR, FOUNDRY, KILNS, MAE_LA_FISH, MONUMENT, PHRA_NON} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant bronze heroes over the plain of Bang Rachan, the whole tile from the south
const C0: Key = [0, -21, 40, 21, 425, 2, 36, 30];
const C1: Key = [3.0, -22, 38, 21, 408, 7, 37, 30];
// kilns: the kilns smoke on the Noi's left bank, the jar boats go down the river; from the south across the water
const KI_IN: Key = [4.6, KILNS[0] + 1.2, 0.8, KILNS[1] - 0.4, 30, 8, 40, 30];
const KI_END: Key = [7.4, KILNS[0] + 3.2, 0.8, KILNS[1] + 0.8, 28, 24, 40, 30];
// repel: the Burmese columns come over the plain from the north-west and the north and break on the palisade; from the south-east
const RE_IN: Key = [9.6, CAMP[0] - 1.2, 0.6, CAMP[1] - 2.2, 22, 26, 32, 30];
const RE_END: Key = [15.4, CAMP[0] - 1.0, 0.6, CAMP[1] - 2.4, 20, 42, 30, 30];
// cannon: the villagers cast their cannon in the camp's yard; the barrel cracks; close, from the east
const CA_IN: Key = [16.8, FOUNDRY[0], 0.4, FOUNDRY[1], 12, 70, 32, 30];
const CA_END: Key = [20.2, FOUNDRY[0] + 0.2, 0.4, FOUNDRY[1] - 0.1, 11, 88, 30, 30];
// fall: the Burmese forts close in on the camp from every side, the eighth assault goes over the palisade; from the south
const FA_IN: Key = [21.6, CAMP[0] - 1.2, 0.8, CAMP[1] - 1.4, 34, 20, 42, 30];
const FA_END: Key = [25.6, CAMP[0] - 1.2, 0.8, CAMP[1] - 1.6, 40, 0, 42, 30];
// town: the boats bring the new town to บางพุทรา on the Chao Phraya's right bank; from across the fields to the south-west
const TO_IN: Key = [27.2, 4.6, 0.6, 5.0, 22, -22, 38, 30];
const TO_END: Key = [30.6, 5.4, 0.6, 7.6, 20, -6, 38, 30];
// grow: the town spreads along the river and the roads, วัดพระนอน to the south; the wide shot, from the south-west
const GR_IN: Key = [32.2, -6, 1, 10, 165, -20, 42, 30];
const GR_END: Key = [38.4, -8, 1, 10, 190, -45, 40, 30];
// fish: the fishermen of Mae La set their traps on the stream and the catch goes to the town; from the south-east
const FI_IN: Key = [40.0, MAE_LA_FISH[0], 0.6, MAE_LA_FISH[1], 26, 30, 40, 30];
const FI_END: Key = [43.2, MAE_LA_FISH[0] - 0.6, 0.6, MAE_LA_FISH[1] - 1.6, 24, 10, 40, 30];
// monument: the eleven bronze heroes rise on their base in the park; from the south-south-east, low enough that they tower
const MO_IN: Key = [45.0, MONUMENT[0], 2.6, MONUMENT[1], 30, 20, 30, 30];
const MO_END: Key = [48.2, MONUMENT[0], 2.8, MONUMENT[1], 27, 40, 28, 30];
// fair: the commemoration fair round the monument and the replica camp; from the south-east
const FR_IN: Key = [49.8, FAIR[0] - 1.0, 2.6, FAIR[1] + 0.6, 38, 30, 34, 30];
const FR_END: Key = [53.8, FAIR[0] - 1.4, 2.8, FAIR[1] + 0.4, 38, 10, 32, 30];
// the landing: close on the bronze heroes at dusk, from the south, low enough that they tower; the end card sits in the sky
const END: Key = [56.6, MONUMENT[0], 3.6, MONUMENT[1], 19, 14, 21, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1480,
  after: 2026,
  camera: [
    ...between(C1, KI_IN, 5),
    ...between(KI_END, RE_IN, 6, 0.8),
    ...between(RE_END, CA_IN, 4),
    ...between(CA_END, FA_IN, 4),
    ...between(FA_END, TO_IN, 6, 0.8),
    ...between(TO_END, GR_IN, 4),
    ...between(GR_END, FI_IN, 5),
    ...between(FI_END, MO_IN, 6, 0.8),
    ...between(MO_END, FR_IN, 4),
    ...between(FR_END, END, 5),
    END,
    [60, MONUMENT[0], 3.8, MONUMENT[1], 21, 6, 21, 30],
  ],
  beats: [
    {
      // the cover: the eleven heroes of Bang Rachan stand over the plain in bronze; they raise their blades. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1480, 1480.5],
      camera: [C0, C1],
    },
    {
      // the Mae Nam Noi kilns: storage jars (ไหสี่หู) fired on the Noi and shipped down it (ราว 16th-17th c.; never held)
      id: 'kilns',
      kind: 'trade',
      t: [3.0, 7.4],
      year: [1500, 1700],
      caption: {t0: 3.1, title: 'ไหจากเตาแม่น้ำน้อย', sub: 'ไหสี่หูสมัยอยุธยา ล่องเรือไปขายถึงต่างแดน'},
      era: 'อยุธยา',
      camera: [KI_IN, KI_END],
    },
    {
      // the villagers gather at วัดโพธิ์เก้าต้น under พระอาจารย์ธรรมโชติ, raise the palisade and beat back seven assaults
      // (the chronicle: from เดือน 3 ปีระกา 2308; never held, the counter ends just short of 2309)
      id: 'repel',
      kind: 'fight',
      t: [7.4, 15.6],
      year: [1758, 1765.45],
      caption: {t0: 7.5, title: 'ค่ายบางระจันชนะ 7 ครั้ง', sub: 'ชาวบ้านตั้งค่ายที่วัดโพธิ์เก้าต้น ทัพพม่ายกมาตีไม่แตก'},
      callouts: [{label: 'วัดโพธิ์เก้าต้น', dx: 110, dy: -150, p: [CAMP[0], 1.0, CAMP[1] + 1.2], t0: 13.4, t1: 15.4}],
      camera: [RE_IN, RE_END],
    },
    {
      // Ayutthaya refuses them cannon; พระยารัตนาธิเบศร์ casts two from the villagers' brass, and both crack (2309)
      id: 'cannon',
      kind: 'build',
      t: [15.6, 20.4],
      year: [1765.55, 1765.8],
      caption: {t0: 15.7, title: 'หล่อปืนใหญ่ไว้สู้ศึก', sub: 'กรุงศรีฯ ไม่ให้ปืน ปืนที่หล่อเองร้าวใช้ไม่ได้'},
      camera: [CA_IN, CA_END],
    },
    {
      // the eighth assault: Suki's forts close in, the camp falls (วันจันทร์ แรม 2 ค่ำ เดือน 8 ปีจอ 2309: held)
      id: 'fall',
      kind: 'fight',
      t: [20.4, 25.8],
      year: [1765.85, 1766.3],
      caption: {t0: 20.5, title: 'ค่ายบางระจันแตก', sub: 'ศึกครั้งที่ 8 แรม 2 ค่ำ เดือน 8 ปีจอ 2309'},
      camera: [FA_IN, FA_END],
    },
    {
      // 2439: the new town of Sing Buri is set up at บางพุทรา on the Chao Phraya (มณฑลกรุงเก่า)
      id: 'town',
      kind: 'arrive',
      t: [25.8, 30.8],
      year: {hold: 1896},
      caption: {t0: 25.9, title: 'ตั้งเมืองใหม่ที่บางพุทรา', sub: 'ริมแม่น้ำเจ้าพระยา พ.ศ. 2439'},
      era: 'รัตนโกสินทร์',
      camera: [TO_IN, TO_END],
    },
    {
      // the grow shot: the town along the river, the bridge, ถนนสายเอเชีย; the reclining Buddha south of town
      id: 'grow',
      kind: 'grow',
      t: [30.8, 38.6],
      year: [1897, 1965],
      caption: {t0: 30.9, title: 'สิงห์บุรีโตริมเจ้าพระยา', sub: 'ตลาดริมน้ำ สะพานข้ามแม่น้ำ ถนนสายเอเชีย'},
      callouts: [{label: 'พระนอนจักรสีห์ ยาว 47 ม.', dx: 110, dy: -150, p: [PHRA_NON[0], 1.0, PHRA_NON[1]], t0: 34.6, t1: 38.2}],
      camera: [GR_IN, GR_END],
    },
    {
      // the snakehead of Mae La: traps and nets on the stream, the catch dried on racks (no year: a span)
      id: 'fish',
      kind: 'trade',
      t: [38.6, 43.4],
      year: [1966, 1975.3],
      caption: {t0: 38.7, title: 'ปลาช่อนแม่ลา', sub: 'ตัวโต มันมาก จนมีเทศกาลกินปลาประจำปี'},
      camera: [FI_IN, FI_END],
    },
    {
      // the monument of the Bang Rachan heroes: cast 2509-2512, opened by King Bhumibol on 29 July 2519 (held)
      id: 'monument',
      kind: 'build',
      t: [43.4, 48.4],
      year: {hold: 1976},
      caption: {t0: 43.5, title: 'อนุสาวรีย์วีรชนบางระจัน', sub: 'วีรชน 11 คน หล่อสำริด เปิด 29 ก.ค. 2519'},
      era: 'ปัจจุบัน',
      camera: [MO_IN, MO_END],
    },
    {
      // the payoff: the yearly fair at the heroes' park; the bronze heroes are the callback
      id: 'fair',
      kind: 'celebrate',
      t: [48.4, 54.2],
      year: [1977, 2025.5],
      caption: {t0: 48.5, t1: 53.6, title: 'งานรำลึกวีรชนบางระจัน', sub: 'งานประจำปีที่อุทยานค่ายบางระจัน'},
      callouts: [{label: 'วีรชนค่ายบางระจัน', dx: 120, dy: -150, p: [MONUMENT[0], 4.6, MONUMENT[1]], t0: 49.6, t1: 53.4}],
      camera: [FR_IN, FR_END],
    },
    {id: 'today', kind: 'today', t: [54.4, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
