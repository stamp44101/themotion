// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/narathiwat.md; the owner delegated the pick, 25 Dec 2569): hero / mosque / fishing / rename /
// buddha / palace / grow / narathat / payoff / today. Held years: 2458 (the seat moves to บ้านมะนาลอ and Rama VI names the town
// นราธิวาส), 2512 (พระพุทธทักษิณมิ่งมงคล finished on เขากง) and 2516 (พระตำหนักทักษิณราชนิเวศน์ built on เขาตันหยง). The mosque's
// year is disputed (2161, 2167 or 2177): its counter keeps moving through ราว 2160-2180 and its caption names no year. The
// fishing village, the town's growth, หาดนราทัศน์ and the payoff are periods: no year named, the counter moving.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CALLBACK_AT, HALL, KHAO_KONG, KOLOK, LANDING, MOSQUE, PALACE, TODAENG} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant kolek riding the gulf off the river mouth, the whole tile seen from over the sea in the north-east
export const COVER_AZ = 138;
export const COVER_EL = 36;
const CT: [number, number] = [-4, 6];
const C0: Key = [0, CT[0], 4, CT[1], 340, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, CT[0] + 1, 4, CT[1] - 1, 318, COVER_AZ - 4, COVER_EL - 1, 30];
// ราว 2160-2180: the villagers raise the wooden mosque at ตะโละมาเนาะ, the Budo hills behind it, seen from the east
const MQ_IN: Key = [4.4, MOSQUE[0] - 0.4, 0.7, MOSQUE[1] + 0.3, 19, 104, 42, 30];
const MQ_END: Key = [8.8, MOSQUE[0] - 0.6, 0.8, MOSQUE[1] + 0.2, 16, 128, 40, 30];
// the fishing village at the river mouth: kolek boats run out past the spit, seen from the sea in the north-north-east
const FI_IN: Key = [11.2, 8.8, 0.4, -3.8, 18, 214, 34, 30];
const FI_MID: Key = [13.0, 10.8, 0.4, -6.6, 20, 220, 34, 30];
const FI_END: Key = [15.2, 13.8, 0.4, -8.2, 22, 228, 34, 30];
// 2458: the launch comes up the river to the landing and the procession walks to the new hall at มะนาลอ, seen from the east
const RN_IN: Key = [16.8, LANDING[0] - 0.6, 0.5, LANDING[1] + 0.3, 15, 98, 36, 30];
const RN_MID: Key = [19.2, 3.4, 0.5, 1.1, 14, 104, 35, 30];
const RN_END: Key = [21.6, HALL[0] + 1.4, 0.6, HALL[1], 13, 112, 34, 30];
// 2512: the golden Buddha rises on เขากง, pilgrims climb to it, seen from the east-south-east
const BU_IN: Key = [23.8, KHAO_KONG[0] + 0.3, 1.9, KHAO_KONG[1], 15, 66, 28, 30];
const BU_END: Key = [27.9, KHAO_KONG[0] + 0.1, 2.0, KHAO_KONG[1], 12, 86, 24, 30];
// 2516: the palace goes up on its hill above อ่าวมะนาว and the royal cars drive in along the shore road, seen from the sea
// from the south-east over the shore road: the cars come along it from the west and turn up the drive to the residence, the
// gulf behind it
const PL_IN: Key = [30.2, 19.2, 1.0, 6.2, 17, 70, 36, 30];
const PL_MID: Key = [31.9, PALACE[0] - 0.2, 1.3, PALACE[1] - 0.6, 19, 46, 48, 30];
const PL_END: Key = [33.9, PALACE[0], 1.5, PALACE[1] - 1.4, 17, 30, 52, 30];
// the grow shot: the town spreading along its roads, wide from over the sea, swinging south (สุไหงโก-ลก and the peat swamp
// at the far edge)
const GR_IN: Key = [35.8, 6, 1, 20, 170, 176, 40, 30];
const GR_END: Key = [42.0, 10, 1, 28, 205, 152, 42, 30];
// หาดนราทัศน์: families under the casuarinas on the spit, kites, seen from the sea in the east
const NT_IN: Key = [44.2, 0.6, 0.4, -11.6, 15, 124, 42, 30];
const NT_END: Key = [47.8, 1.6, 0.4, -10.4, 12, 106, 40, 30];
// the payoff: the river mouth at dusk from the sea in the north-east, looking south-west up the river: the kolek fleet coming
// home lit, the moored boats strung along the mouth, the village and the town lights on the bank behind
const PY_IN: Key = [49.6, CALLBACK_AT[0] - 0.4, 0.6, CALLBACK_AT[1] + 0.6, 16, 100, 28, 30];
const PY_END: Key = [54.2, CALLBACK_AT[0] - 0.3, 0.7, CALLBACK_AT[1] + 0.5, 11, 116, 24, 30];
// the finale: in close on the lit callback kolek, so it fills the lower half, the town lit behind it
// tilted up (el 11.5): the kolek stays in the lower half while the sky over the town shows above it for the finale lanterns.
// The camera stands ~8 out from the boat; the target is ~3.9 beyond it, toward the town (az 126: looking south-west)
const END: Key = [56.8, CALLBACK_AT[0] - 2.2, 1.0, CALLBACK_AT[1] + 1.6, 13.5, 126, 11.5, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1610,
  after: 2026,
  camera: [
    ...between(C1, MQ_IN, 4),
    ...between(MQ_END, FI_IN, 4, 0.6),
    ...between(FI_END, RN_IN, 3),
    ...between(RN_END, BU_IN, 4, 0.4),
    ...between(BU_END, PL_IN, 4, 0.6),
    ...between(PL_END, GR_IN, 4, 0.4),
    ...between(GR_END, NT_IN, 4, 0.3),
    ...between(NT_END, PY_IN, 4),
    ...between(PY_END, END, 4),
    END,
    [60, CALLBACK_AT[0] - 2.1, 1.0, CALLBACK_AT[1] + 1.8, 13.1, 130, 11.5, 30],
  ],
  beats: [
    {
      // the cover: a giant painted kolek rides the gulf off the Bang Nara mouth, its sail full, the bird-lion at its bow
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1610, 1614],
      camera: [C0, C1],
    },
    {
      // ราว 2161 / 2167 / 2177 (th.wiki, en.wiki and local accounts disagree): the villagers of ตะโละมาเนาะ raise a mosque of
      // ไม้ตะเคียน joined with wooden pegs, no nails; a Malay gable and a Chinese-style pavilion on its smaller roof
      id: 'mosque',
      kind: 'build',
      t: [3.0, 9.2],
      year: [1617, 1637],
      caption: {t0: 3.2, t1: 9.0, title: 'มัสยิดไม้ไม่ใช้ตะปู', sub: 'มัสยิดตะโละมาเนาะ เชิงเขาบูโด อายุราว 400 ปี'},
      era: 'มัสยิดตะโละมาเนาะ',
      camera: [MQ_IN, MQ_END],
    },
    {
      // the fishing village at the mouth ("Ban Bang Nara or Manalo was just a village on the bank of the Bang Nara River next
      // to the sea"); the kolek boats run out through the mouth (a period: no year named)
      id: 'fishing',
      kind: 'trade',
      t: [9.5, 15.6],
      year: [1780, 1905],
      caption: {t0: 9.6, title: 'หมู่บ้านประมงบางนรา', sub: 'เรือกอและลายสีสด ออกทะเลหาปลาทุกเช้า'},
      era: 'บ้านบางนรา',
      camera: [FI_IN, FI_MID, FI_END],
    },
    {
      // 2458 (1915): the seat moves from ระแงะ (ตันหยงมัส) to บ้านมะนาลอ, Bang Nara becomes a เมือง, and Rama VI names it นราธิวาส,
      // "the home of good people" (th.wiki; the day is given as 10 มิ.ย. in its text and 8 Aug in the gazette en.wiki cites,
      // so the sub names the year only)
      id: 'rename',
      kind: 'procession',
      t: [15.9, 22.0],
      year: {hold: 1915},
      caption: {t0: 16.0, title: 'บางนรากลายเป็นนราธิวาส', sub: 'ร.6 พระราชทานชื่อ แปลว่าที่อยู่ของคนดี'},
      era: 'เมืองนราธิวาส',
      callouts: [{label: 'ศาลาว่าการเมือง', dx: -120, dy: -150, p: [HALL[0], 1.2, HALL[1]], t0: 20.2, t1: 21.8}],
      camera: [RN_IN, RN_MID, RN_END],
    },
    {
      // 2512 (1969): พระพุทธทักษิณมิ่งมงคล finished on the hilltop at วัดเขากง: 17 m across the lap, gold mosaic (th.wiki)
      id: 'buddha',
      kind: 'build',
      t: [22.3, 28.3],
      year: {hold: 1969},
      caption: {t0: 22.4, title: 'พระใหญ่สีทองบนเขากง', sub: 'พระพุทธทักษิณมิ่งมงคล หน้าตัก 17 เมตร'},
      camera: [BU_IN, BU_END],
    },
    {
      // 2516 (1973): พระตำหนักทักษิณราชนิเวศน์ built on เขาตันหยง (ordered Feb 2516, six months' work, th.wiki): the royal
      // family's residence in the south. It rises at the start of the beat, then the cars come in along the shore road
      id: 'palace',
      kind: 'arrive',
      t: [28.6, 34.2],
      year: {hold: 1973},
      caption: {t0: 28.7, title: 'พระตำหนักริมอ่าวมะนาว', sub: 'พระตำหนักทักษิณราชนิเวศน์ เขาตันหยง'},
      callouts: [{label: 'พระตำหนักทักษิณราชนิเวศน์', dx: -140, dy: -160, p: [PALACE[0], 2.4, PALACE[1]], t0: 33.0, t1: 34.0}],
      camera: [PL_IN, PL_MID, PL_END],
    },
    {
      // the grow shot: the town spreads along its roads; สุไหงโก-ลก and ป่าพรุโต๊ะแดง at the tile's far edge on their bearing
      id: 'grow',
      kind: 'grow',
      t: [34.5, 42.6],
      year: [1974, 2008],
      caption: {t0: 34.6, title: 'เมืองนราธิวาสขยายตัว', sub: 'ถนนสู่ตากใบ ป่าพรุ และสุไหงโก-ลก'},
      era: 'ปัจจุบัน',
      callouts: [
        {label: 'ป่าพรุโต๊ะแดง', dx: 170, dy: 120, p: [TODAENG[0], 1.0, TODAENG[1]], t0: 38.2, t1: 42.4},
        {label: 'สุไหงโก-ลก', dx: 170, dy: -50, p: [KOLOK[0], 0.8, KOLOK[1]], t0: 38.6, t1: 41.8},
      ],
      camera: [GR_IN, GR_END],
    },
    {
      // หาดนราทัศน์ (the slogan's "นราทัศน์เพลินตา"): families under the casuarinas on the spit, a kite (a period)
      id: 'narathat',
      kind: 'discover',
      t: [42.9, 48.6],
      year: [2009, 2016],
      caption: {t0: 43.0, title: 'หาดนราทัศน์เพลินตา', sub: 'ทิวสนริมทะเล ครอบครัวมาพักผ่อนยามบ่าย'},
      camera: [NT_IN, NT_END],
    },
    {
      // the payoff: the river mouth at dusk, the kolek fleet coming home lit, the village bank crowded; the cover's kolek at
      // the mouth (the callback)
      id: 'payoff',
      kind: 'celebrate',
      t: [48.9, 54.4],
      year: [2017, 2025.5],
      caption: {t0: 49.0, t1: 54.2, title: 'เรือกอและกลับบ้านยามค่ำ', sub: 'ไฟเรือเรียงปากแม่น้ำบางนรา หน้าเมืองนราธิวาส'},
      callouts: [{label: 'เรือกอและ', dx: 120, dy: -160, p: [CALLBACK_AT[0], 1.2, CALLBACK_AT[1]], t0: 50.4, t1: 54.0}],
      camera: [PY_IN, PY_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.8], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
