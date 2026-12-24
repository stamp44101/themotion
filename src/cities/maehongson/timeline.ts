// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/maehongson.md, cloud's call under the owner's delegation, 24 Dec 2569): hero / camp / shan /
// temples / mueang / grow / airport / road / sanglong / chongpara / today. Held years: 2417 (Mae Hong Son made a town,
// th.wiki) and 2490 (the first scheduled flights, 1 Mar 2490); the counter lands on 2569. The elephant camp (ราว 2374), the
// Shan settlement, the twin temples (2370 or 2410 by source), the roads and the festivals are spans, never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CALLBACK_AT, CALLBACK_S, CHONG_KHAM, CHONG_KLANG, COVER_AT, KONG_MU, PEN, TERMINAL} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the wild elephant over the whole valley, from the south
const C0: Key = [0, COVER_AT[0] - 3, 11, COVER_AT[1] + 2, 300, 12, 34, 30];
const C1: Key = [2.8, COVER_AT[0] - 3, 11, COVER_AT[1] + 2, 290, 15, 35, 30];
// camp: the pen in the stream's gully, from the south-south-east
const CA_IN: Key = [4.4, PEN[0] + 2.0, 1, PEN[1] + 2.0, 28, 18, 36, 30];
const CA_END: Key = [8.2, PEN[0] + 0.6, 1, PEN[1] + 0.6, 24, 34, 34, 30];
// shan: the families come down the valley from the north, from the east side of the track
const SH_IN: Key = [10.2, -4.8, 1, -15, 34, 60, 38, 30];
const SH_END: Key = [14.0, 0.6, 1, -5.0, 34, 45, 38, 30];
// temples: across the lake from the north, low, the twin temples on the far shore
const TE_MID: [number, number] = [(CHONG_KHAM[0] + CHONG_KLANG[0]) / 2, (CHONG_KHAM[1] + CHONG_KLANG[1]) / 2];
const TE_IN: Key = [16.0, TE_MID[0], 1.6, TE_MID[1] - 0.4, 17, 168, 24, 30];
const TE_END: Key = [19.8, TE_MID[0], 1.6, TE_MID[1] - 0.2, 16, 194, 22, 30];
// mueang: the town on the lake and the chedi on the hill, from the north-east
const MU_IN: Key = [21.8, -8.5, 4.8, -4.5, 50, 88, 26, 30];
const MU_END: Key = [24.8, -11.0, 5.4, -3.2, 44, 100, 26, 30];
// grow: the whole valley from the south
const GR_IN: Key = [26.6, 2, 1, 0, 165, 10, 40, 30];
const GR_END: Key = [33.4, 2, 1, 0, 185, 34, 40, 30];
// airport: the runway north-east of the lake, from the south
const AI_IN: Key = [35.2, 27.0, 1.0, -2.5, 34, -12, 50, 30];
const AI_END: Key = [38.4, 19.0, 0.6, -5.0, 32, 6, 50, 30];
// road: the switchbacks on the ridge north-east of the valley, from the south
const RO_IN: Key = [40.2, 22, 4, -25, 38, 22, 58, 30];
const RO_END: Key = [43.2, 22, 4, -25, 40, 4, 58, 30];
// sanglong: the procession round the lake's west shore to the temples, from the north-west
const SA_IN: Key = [46.0, -1.6, 0.6, 1.2, 15, 222, 30, 30];
const SA_END: Key = [48.8, -0.6, 0.6, 2.6, 13, 200, 28, 30];
// chongpara: night, from the east across the lake to the lit temples and the hill glowing behind
const CP_IN: Key = [50.6, -7, 5.0, 2.3, 40, 96, 22, 30];
const CP_END: Key = [54.0, -8, 5.0, 2.3, 42, 88, 24, 30];
// the landing (night): from over the lake's north-west shore, the twin temples lit and mirrored in Nong Chong Kham, Doi Kong
// Mu's chedi glowing on the hill to the right, the mist band in the valley and the legend giant standing beyond the town
const END: Key = [56.6, -2.5, 3.6, 2.0, 46, 235, 20, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1820,
  after: 2026,
  camera: [
    ...between(C1, CA_IN, 4),
    ...between(CA_END, SH_IN, 3),
    ...between(SH_END, TE_IN, 3),
    ...between(TE_END, MU_IN, 3),
    ...between(MU_END, GR_IN, 3),
    ...between(GR_END, AI_IN, 3),
    ...between(AI_END, RO_IN, 3),
    ...between(RO_END, SA_IN, 3),
    ...between(SA_END, CP_IN, 3),
    ...between(CP_END, END, 4),
    END,
    [60, -2.5, 3.8, 2.0, 48, 231, 21, 30],
  ],
  beats: [
    {
      // the cover: the wild elephant walks out of the valley mist and raises its trunk. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1820, 1820.5],
      camera: [C0, C1],
    },
    {
      // ราว 2374 (th.wiki จังหวัดแม่ฮ่องสอน): Chiang Mai's ruler sends เจ้าแก้วเมืองมา with tame elephants and mahouts to catch
      // wild ones; they set up a pen to train them in a stream gully (ร่องห้วย, the name's ฮ่อง)
      id: 'camp',
      kind: 'arrive',
      t: [3.0, 8.6],
      year: [1828, 1834],
      caption: {t0: 3.1, title: 'ตั้งคอกสอนช้างในร่องห้วย', sub: 'เจ้าแก้วเมืองมา มาจับช้างป่าให้เชียงใหม่'},
      era: 'ล้านนา',
      camera: [CA_IN, CA_END],
    },
    {
      // Shan (ไทใหญ่) families settle round the lake; the big chedi on Doi Kong Mu (2403, th.wiki) rises inside this run
      id: 'shan',
      kind: 'procession',
      t: [8.6, 14.4],
      year: [1836, 1864],
      caption: {t0: 8.7, title: 'ชาวไทใหญ่มาตั้งบ้านเรือน', sub: 'ข้ามดอยมาอยู่ริมหนองจองคำ'},
      camera: [SH_IN, SH_END],
    },
    {
      // the twin Shan temples on the south shore: Wat Chong Kham (2370 by th.wiki, before the camp: disputed) and Wat Chong
      // Klang (2410): no year named
      id: 'temples',
      kind: 'build',
      t: [14.4, 20.2],
      year: [1865, 1873.4],
      caption: {t0: 14.5, title: 'วัดแฝดริมหนองจองคำ', sub: 'วัดจองคำ วัดจองกลาง ศิลปะไทใหญ่'},
      callouts: [{label: 'วัดจองคำ', dx: 110, dy: -150, p: [CHONG_KHAM[0], 2.2, CHONG_KHAM[1]], t0: 18.2, t1: 20.0}],
      camera: [TE_IN, TE_END],
    },
    {
      // 2417 (1874): made a town by พระเจ้าอินทวิชยานนท์ of Chiang Mai, พญาสิงหนาทราชา its first ruler; the same year he
      // builds the small chedi beside the big one on Doi Kong Mu (th.wiki วัดพระธาตุดอยกองมู)
      id: 'mueang',
      kind: 'celebrate',
      t: [20.2, 25.0],
      year: {hold: 1874},
      caption: {t0: 20.3, title: 'ตั้งเป็นเมืองแม่ฮ่องสอน', sub: 'พญาสิงหนาทราชา เจ้าเมืองคนแรก'},
      era: 'สยาม',
      callouts: [{label: 'พระธาตุดอยกองมู', dx: 110, dy: -150, p: [KONG_MU[0], 7.4, KONG_MU[1]], t0: 22.0, t1: 24.8}],
      camera: [MU_IN, MU_END],
    },
    {
      // the grow shot: the Shan town fills the valley floor round the lake
      id: 'grow',
      kind: 'grow',
      t: [25.0, 33.6],
      year: [1875, 1946],
      caption: {t0: 25.1, title: 'เมืองในหุบเขาสามหมอก', sub: 'บ้านไม้หลังคาตองตึงล้อมหนองน้ำ'},
      camera: [GR_IN, GR_END],
    },
    {
      // 1 Mar 2490 (1947): the first scheduled flights land (th.wiki ท่าอากาศยานแม่ฮ่องสอน); the field dates from ราว 2482
      id: 'airport',
      kind: 'arrive',
      t: [33.6, 38.6],
      year: {hold: 1947},
      caption: {t0: 33.7, title: 'เครื่องบินลงหุบเขา', sub: '1 มี.ค. 2490 เที่ยวบินประจำเที่ยวแรก'},
      // anchored on the strip where the airliner stops (the terminal is off this shot's side)
      callouts: [{label: 'สนามบินแม่ฮ่องสอน', dx: -120, dy: -150, p: [18.0, 0.6, -5.3], t0: 37.4, t1: 38.6}],
      era: 'ปัจจุบัน',
      camera: [AI_IN, AI_END],
    },
    {
      // the mountain roads (108 by Mae Sariang, 1095 by Pai): no opening year found, no curve count named
      id: 'road',
      kind: 'trade',
      t: [38.6, 44.0],
      year: [1948, 2004],
      caption: {t0: 38.7, title: 'ถนนพันโค้งข้ามดอย', sub: 'ทางหลวง 1095 ผ่านปายไปเชียงใหม่'},
      camera: [RO_IN, RO_END],
    },
    {
      // ปอยส่างลอง: the Shan novices' ordination, the boys in finery carried on shoulders (first year not known)
      id: 'sanglong',
      kind: 'procession',
      t: [44.0, 49.0],
      year: [2005, 2014],
      caption: {t0: 44.1, title: 'ปอยส่างลอง', sub: 'แห่ลูกแก้วบนบ่ารอบหนองจองคำ'},
      camera: [SA_IN, SA_END],
    },
    {
      // the payoff: จองพารา at ออกพรรษา, the temples lit on the lake, the chedis glowing on the hill; the elephant in the mist
      id: 'chongpara',
      kind: 'celebrate',
      t: [49.0, 54.4],
      year: [2015, 2025.5],
      caption: {t0: 49.1, t1: 53.8, title: 'จองพาราริมหนองจองคำ', sub: 'ปราสาทไม้รับเสด็จวันออกพรรษา'},
      camera: [CP_IN, CP_END],
    },
    {
      id: 'today',
      kind: 'today',
      t: [54.6, 56.4],
      year: [2025.6, 2026],
      // the cover's legend giant stands again at the valley's edge, over the lit lake temples (no label: the finale title
      // is up, and the cover already named it)
    },
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
