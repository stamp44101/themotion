// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/chaiyaphum.md, cloud's call under the owner's delegation, 24 Dec 2569): hero / khmer /
// migrate / banluang / tribute / anouvong / grow / monument / tulip / festival / today. Held years: 2365 (Ban Luang, both
// Thai Wikipedia pages), 2369 (Chao Anouvong's war; every source) and 2537 (Pa Hin Ngam national park, 19 Sep 1994); the
// counter lands on 2569. ปรางค์กู่ (พุทธศตวรรษที่ 18), the crossing from Vientiane (ราว 2360), Ban Luang raised to a mueang
// (ราว 2367, Rama II or III) and the monument (2518, one source) only pass on the counter, with ราว.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {COVER_AT, FORD, LAE_STAND, MONUMENT, NONG_C, PRANG_KU, SHRINE, TULIP} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant Phraya Lae on the whole tile, from the south
const C0: Key = [0, COVER_AT[0] - 4, 22, COVER_AT[1] + 2, 330, 6, 34, 30];
const C1: Key = [2.8, COVER_AT[0] - 4, 22, COVER_AT[1] + 2, 316, 9, 35, 30];
// khmer: ปรางค์กู่ rises; the builders haul laterite in from the east; from the south-east
const KH_IN: Key = [4.4, PRANG_KU[0] + 1.6, 1.4, PRANG_KU[1] + 0.4, 28, 28, 42, 30];
const KH_END: Key = [7.6, PRANG_KU[0] + 0.8, 1.4, PRANG_KU[1] + 0.2, 24, 46, 40, 30];
// migrate: the column comes north up the cart track over the log bridge; from the south-west
const MI_IN: Key = [9.0, FORD[0] - 0.6, 0.8, FORD[1] - 2.0, 30, -24, 40, 30];
const MI_END: Key = [13.0, -10.8, 0.8, 17.0, 32, -12, 40, 30];
// banluang: houses go up on the east shore of หนองปลาเฒ่า; from the south-east
const BL_IN: Key = [14.4, -16.4, 0.8, 6.2, 32, 30, 42, 30];
const BL_END: Key = [18.6, -16.6, 0.8, 5.8, 36, 12, 42, 30];
// tribute: the pillar, the gold chests loaded onto elephants, the caravan sets off south; from the south-west
const TR_IN: Key = [20.0, -11.2, 0.8, 8.0, 30, -22, 40, 30];
const TR_END: Key = [23.8, -10.6, 0.8, 14.0, 34, -36, 40, 30];
// anouvong: the army comes down from the north and halts before Phraya Lae's men; from the south-east, across the pond
const AN_IN: Key = [25.2, LAE_STAND[0] + 0.2, 0.8, LAE_STAND[1] - 5.0, 38, -6, 40, 30];
const AN_END: Key = [29.6, SHRINE[0] + 1.6, 0.8, SHRINE[1] - 3.0, 34, 10, 38, 30];
// grow: the whole town from the south
const GR_IN: Key = [31.4, -6, 1, 6, 168, 8, 40, 30];
const GR_END: Key = [37.2, -6, 1, 6, 192, 30, 40, 30];
// monument: the statue set on its plinth at the roundabout; from the south-south-east
const MO_IN: Key = [38.6, MONUMENT[0], 5.6, MONUMENT[1], 30, 22, 24, 30];
const MO_END: Key = [41.4, MONUMENT[0], 5.2, MONUMENT[1], 28, 36, 24, 30];
// tulip: the pink field blooms at the west edge, the rock garden behind it; from the south-east, the town behind
const TU_IN: Key = [43.0, TULIP[0] + 1.0, 0.6, TULIP[1] + 0.6, 34, 40, 34, 30];
const TU_END: Key = [46.4, TULIP[0] + 0.4, 0.6, TULIP[1] + 0.2, 28, 62, 32, 30];
// festival: elephants round the monument, the crowd, the lights; from the south-east
const FE_IN: Key = [48.0, MONUMENT[0], 4.6, MONUMENT[1] + 0.6, 36, 30, 30, 30];
const FE_END: Key = [54.2, MONUMENT[0], 4.6, MONUMENT[1] + 0.4, 40, 10, 30, 30];
// the landing: the lit town round the monument; the end: close on the lit statue
const LA: Key = [56.2, MONUMENT[0] - 1.0, 3.6, MONUMENT[1] + 1.0, 54, 16, 32, 30];
void NONG_C;

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1150,
  after: 2026,
  camera: [
    ...between(C1, KH_IN, 4),
    ...between(KH_END, MI_IN, 3),
    ...between(MI_END, BL_IN, 3),
    ...between(BL_END, TR_IN, 3),
    ...between(TR_END, AN_IN, 3),
    ...between(AN_END, GR_IN, 4),
    ...between(GR_END, MO_IN, 4),
    ...between(MO_END, TU_IN, 3),
    ...between(TU_END, FE_IN, 3),
    ...between(FE_END, LA, 3),
    LA,
    [60, MONUMENT[0] - 0.6, 4.0, MONUMENT[1] + 0.6, 38, 26, 28, 30],
  ],
  beats: [
    {
      // the cover: the giant Phraya Lae stands on the forest, raises his sword and points it down where Ban Luang will be. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1150, 1150.5],
      camera: [C0, C1],
    },
    {
      // ปรางค์กู่: a Khmer arogyasala of Jayavarman VII's reign (พุทธศตวรรษที่ 18): never held, ราว
      id: 'khmer',
      kind: 'build',
      t: [3.0, 7.8],
      year: [1182, 1205],
      caption: {t0: 3.1, title: 'ปรางค์กู่ ศิลปะขอม', sub: 'อโรคยาศาลสมัยพระเจ้าชัยวรมันที่ 7'},
      era: 'ขอม',
      camera: [KH_IN, KH_END],
    },
    {
      // Nai Lae, an official of Chao Anouvong's court, crosses the Mekong with his people (ราว 2360) and settles at Nong I Chan
      id: 'migrate',
      kind: 'procession',
      t: [7.8, 13.6],
      year: [1814, 1820],
      caption: {t0: 7.9, title: 'นายแลพาครัวข้ามโขงมา', sub: 'จากเวียงจันทน์ มาตั้งบ้านในป่าดง'},
      era: 'รัตนโกสินทร์',
      camera: [MI_IN, MI_END],
    },
    {
      // 2365: Khun Phakdi Chumphon (Lae) moves to Ban Luang between หนองปลาเฒ่า and หนองหลอด (both Thai pages): held
      id: 'banluang',
      kind: 'arrive',
      t: [13.6, 19.2],
      year: {hold: 1822},
      caption: {t0: 13.7, title: 'ตั้งบ้านหลวงขึ้นใหม่', sub: 'ขุนภักดีชุมพล (แล) ย้ายมาอยู่ริมหนองปลาเฒ่า'},
      callouts: [{label: 'หนองปลาเฒ่า', dx: -120, dy: -150, p: [-20.6, 0.4, 6.0], t0: 16.6, t1: 19.0}],
      camera: [BL_IN, BL_END],
    },
    {
      // ราว 2367: Ban Luang raised to Mueang Chaiyaphum (Rama III per the Siamese record; month unknown), gold tribute to Bangkok
      id: 'tribute',
      kind: 'trade',
      t: [19.2, 24.4],
      year: [1823.2, 1825.4],
      caption: {t0: 19.3, title: 'ส่งส่วยทองคำถึงบางกอก', sub: 'บ้านหลวงได้เป็นเมืองชัยภูมิ ราว พ.ศ. 2367'},
      camera: [TR_IN, TR_END],
    },
    {
      // 2369: Chao Anouvong's army comes; Phraya Phakdi Chumphon refuses to join it and is put to death (place disputed)
      id: 'anouvong',
      kind: 'fight',
      t: [24.4, 30.4],
      year: {hold: 1826},
      caption: {t0: 24.5, title: 'ไม่ยอมร่วมทัพเจ้าอนุวงศ์', sub: 'พระยาภักดีชุมพลยอมสละชีวิต เพื่อเมืองชัยภูมิ'},
      callouts: [{label: 'ศาลเจ้าพ่อพญาแล', dx: -110, dy: -160, p: [SHRINE[0], 1.4, SHRINE[1]], t0: 28.6, t1: 30.2}],
      camera: [AN_IN, AN_END],
    },
    {
      // the grow shot: the town spreads from Ban Luang east to the provincial hall and along 201
      id: 'grow',
      kind: 'grow',
      t: [30.4, 37.8],
      year: [1828, 1972],
      caption: {t0: 30.5, title: 'จากบ้านหลวงสู่เมืองชัยภูมิ', sub: 'ตลาด ศาลากลาง ถนนสาย 201 ผ้าไหมบ้านเขว้า'},
      callouts: [{label: 'มอหินขาว', dx: 100, dy: -150, p: [-16.0, 3.4, -36.5], t0: 33.4, t1: 37.0}],
      camera: [GR_IN, GR_END],
    },
    {
      // the monument at the roundabout (2518 on th.wiki citing TAT; one source): never held
      id: 'monument',
      kind: 'build',
      t: [37.8, 42.0],
      year: [1973.4, 1977],
      caption: {t0: 37.9, title: 'อนุสาวรีย์เจ้าพ่อพญาแล', sub: 'กลางวงเวียนหน้าศาลากลาง ราว พ.ศ. 2518'},
      era: 'ปัจจุบัน',
      camera: [MO_IN, MO_END],
    },
    {
      // 19 Sep 2537: Pa Hin Ngam national park; the siam tulip (ดอกกระเจียว, the provincial flower) fields bloom in the rains
      id: 'tulip',
      kind: 'discover',
      t: [42.0, 47.2],
      year: {hold: 1994},
      caption: {t0: 42.1, title: 'ทุ่งดอกกระเจียวป่าหินงาม', sub: 'อุทยานแห่งชาติ พ.ศ. 2537 บานหน้าฝน'},
      callouts: [{label: 'ป่าหินงาม', dx: 110, dy: -150, p: [TULIP[0], 1.2, TULIP[1]], t0: 44.4, t1: 47.0}],
      camera: [TU_IN, TU_END],
    },
    {
      // the payoff: the yearly Chao Pho Phraya Lae fair (12-20 Jan per Thairath): elephants and baisri for the statue
      id: 'festival',
      kind: 'celebrate',
      t: [47.2, 54.4],
      year: [1995, 2025.5],
      caption: {t0: 47.3, t1: 53.8, title: 'งานประจำปีเจ้าพ่อพญาแล', sub: 'ขบวนช้างและบายศรีถวายเจ้าพ่อทุกเดือนมกราคม'},
      callouts: [{label: 'อนุสาวรีย์เจ้าพ่อพญาแล', dx: 120, dy: -150, p: [MONUMENT[0], 4.6, MONUMENT[1]], t0: 49.4, t1: 53.2}],
      camera: [FE_IN, FE_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
