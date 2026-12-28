// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/mahasarakham.md, cloud's call under the owner's delegation): hero / relic / found / name /
// teach / grow / nadun / that / univ / wian / today. Held years: 2408 (the town founded, 22 ส.ค. 2408), 2505 (the teachers'
// college opened, 1 พ.ค. 2505), 2522 (the reliquary found at Na Dun), 2537 (the university act, 9 ธ.ค. 2537); the counter
// lands on 2569. Champa Si (ราว 1300-1500), the town's growth, the Phra That's build (2528 or 2530: disputed) and the
// candle procession are spans shown with ราว and never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CHAMPA, COVER_AT, MSU, NADUN, PILLAR, RAJABHAT} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant bronze reliquary on the whole tile, from the south
const C0: Key = [0, COVER_AT[0] + 1, 44, COVER_AT[1] - 4, 420, 8, 34, 30];
const C1: Key = [3.6, COVER_AT[0] + 1, 44, COVER_AT[1] - 4, 405, 11, 35, 30];
// relic: monks circle the brick stupa of Champa Si inside its oval moat, from the south
const RE_IN: Key = [5.4, CHAMPA[0], 0.8, CHAMPA[1] - 0.2, 24, 10, 42, 30];
const RE_END: Key = [7.6, CHAMPA[0], 0.8, CHAMPA[1], 22, 40, 44, 30];
// found: carts and families come in from Roi Et (east) to the pillar, from the south-east
const FO_IN: Key = [8.9, 20.5, 0.8, 8.3, 22, 40, 38, 30];
const FO_MID: Key = [11.6, 11.8, 0.8, 4.3, 23, 31, 39, 30];
const FO_END: Key = [14.2, 3.6, 0.8, 0.2, 25, 24, 40, 30];
// name: the stilt houses fill out round the pillar, the sim of Wat Mahachai goes up
const NA_IN: Key = [15.8, 2.2, 0.8, 1.2, 56, -6, 44, 30];
const NA_END: Key = [19.0, 2.6, 0.8, 1.4, 66, -28, 44, 30];
// teach: the new college is the subject: its blocks round the yard, the trainee teachers walking in and lining up, from the south
const TE_IN: Key = [20.4, RAJABHAT[0] + 0.9, 1.0, RAJABHAT[1] - 0.6, 19, 28, 42, 30];
const TE_END: Key = [25.2, RAJABHAT[0], 1.0, RAJABHAT[1] + 0.2, 17, 8, 44, 30];
// grow: the whole town, the campuses, the Chi to the north and แก่งเลิงจาน to the west
const GR_IN: Key = [27.0, -6, 1, -4, 170, 10, 40, 30];
const GR_END: Key = [33.4, -6, 1, -4, 195, 35, 40, 30];
// nadun: the rice field over the ruined stupa, the casket comes up, close
const ND_IN: Key = [35.2, CHAMPA[0], 0.6, CHAMPA[1], 18, 20, 40, 30];
const ND_END: Key = [38.4, CHAMPA[0], 0.6, CHAMPA[1], 16, 45, 38, 30];
// that: Phra That Na Dun rises on its terrace, from the south, low
const TH_IN: Key = [40.0, NADUN[0], 3, NADUN[1], 30, 20, 46, 30];
const TH_END: Key = [42.3, NADUN[0], 3.4, NADUN[1], 32, 0, 44, 30];
// univ: the students fill the lawn of the old campus, from the south-west
const UN_IN: Key = [44.0, MSU[0], 0.8, MSU[1] + 1.6, 30, -20, 42, 30];
const UN_END: Key = [48.0, MSU[0], 0.8, MSU[1] + 1.8, 26, -40, 42, 30];
// wian: the candles circle the Phra That at dusk
const WI_IN: Key = [50.0, NADUN[0], 2.6, NADUN[1], 26, 30, 44, 30];
const WI_END: Key = [53.8, NADUN[0], 3.0, NADUN[1], 30, 10, 36, 34];
// the end: close on the lit Phra That at night, big and gilt
const END: Key = [56.6, NADUN[0], 3.8, NADUN[1], 17, 0, 12, 42];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 700,
  after: 2026,
  camera: [
    ...between(C1, RE_IN, 5),
    ...between(RE_END, FO_IN, 4),
    FO_MID,
    ...between(FO_END, NA_IN, 3),
    ...between(NA_END, TE_IN, 3),
    ...between(TE_END, GR_IN, 4),
    ...between(GR_END, ND_IN, 4),
    ...between(ND_END, TH_IN, 3),
    ...between(TH_END, UN_IN, 4),
    ...between(UN_END, WI_IN, 4),
    ...between(WI_END, END, 4),
    END,
    [60, NADUN[0], 4.0, NADUN[1], 18.5, -8, 12, 42],
  ],
  beats: [
    {
      // the cover: the giant bronze reliquary of Na Dun rises out of the plain, glows, and sinks back. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [700, 700.5],
      camera: [C0, C1],
    },
    {
      // Champa Si, a Dvaravati town (ราว พ.ศ. 1300-1500): the relic is enshrined in a brick stupa (never held)
      id: 'relic',
      kind: 'procession',
      t: [3.0, 8.8],
      year: [760, 960],
      caption: {t0: 3.1, title: 'นครจำปาศรี เมืองทวารวดี', sub: 'สันนิษฐานว่าบรรจุผอบพระธาตุไว้ในสถูป'},
      era: 'ทวารวดี',
      camera: [RE_IN, RE_END],
    },
    {
      // 22 Aug 1865 (22 ส.ค. 2408): Rama IV's decree; Thao Mahachai (Kuat) brings families from Roi Et to บ้านลาดกุดยางใหญ่
      id: 'found',
      kind: 'arrive',
      t: [8.8, 14.6],
      year: {hold: 1865},
      caption: {t0: 8.9, title: 'ตั้งเมืองมหาสารคาม', sub: '22 ส.ค. 2408 ท้าวมหาชัย (กวด) จากเมืองร้อยเอ็ด'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'ศาลหลักเมือง', dx: 110, dy: -150, p: [PILLAR[0], 1.0, PILLAR[1]], t0: 13.0, t1: 14.5}],
      camera: [FO_IN, FO_END],
    },
    {
      // the name from กุดยางใหญ่: ใหญ่ = มหา, ยาง = สาร, กุด = คาม; the town fills out (a span, ราว)
      id: 'name',
      kind: 'build',
      t: [14.6, 20.2],
      year: [1866, 1958],
      caption: {t0: 14.7, title: 'นามเมืองจากกุดยางใหญ่', sub: 'ใหญ่เป็นมหา ยางเป็นสาร กุดเป็นคาม'},
      camera: [NA_IN, NA_END],
    },
    {
      // 1 May 1962 (1 พ.ค. 2505): วิทยาลัยครูมหาสารคาม opens, today the Rajabhat
      id: 'teach',
      kind: 'arrive',
      t: [20.2, 25.6],
      year: {hold: 1962},
      caption: {t0: 20.3, title: 'เปิดวิทยาลัยครู', sub: '1 พ.ค. 2505 วิทยาลัยครูมหาสารคาม วันนี้คือราชภัฏ'},
      era: 'ปัจจุบัน',
      camera: [TE_IN, TE_END],
    },
    {
      // the grow shot: the college of education (2511) beside the old town, the town spreads; no year named
      id: 'grow',
      kind: 'grow',
      t: [25.6, 33.8],
      year: [1962.6, 1978.4],
      caption: {t0: 25.7, title: 'ตักสิลานคร', sub: 'เมืองแห่งการศึกษา วิทยาลัยวิชาการศึกษาเปิดเพิ่ม'},
      callouts: [
        {label: 'แม่น้ำชี', dx: 100, dy: -140, p: [-9.3, 0.4, -33.2], t0: 27.6, t1: 30.4},
        {label: 'ม.มหาสารคาม', dx: -120, dy: -140, p: [MSU[0], 1.2, MSU[1]], t0: 30.0, t1: 33.2},
      ],
      camera: [GR_IN, GR_END],
    },
    {
      // 2522 (1979): the reliquary, three nested caskets in a miniature stupa, is found under the ruined stupa in a rice field
      id: 'nadun',
      kind: 'discover',
      t: [33.8, 38.8],
      year: {hold: 1979},
      caption: {t0: 33.9, title: 'พบผอบพระธาตุกลางนา', sub: 'พ.ศ. 2522 ใต้ซากสถูปเมืองจำปาศรี อ.นาดูน'},
      camera: [ND_IN, ND_END],
    },
    {
      // Phra That Na Dun goes up on the find's shape (finished 2530, or 2528: disputed, never held)
      id: 'that',
      kind: 'build',
      t: [38.8, 43.2],
      year: [1983, 1988],
      caption: {t0: 38.9, title: 'สร้างพระธาตุนาดูน', sub: 'สูง 50.5 เมตร จำลองรูปสถูปที่ขุดพบ'},
      callouts: [{label: 'พระธาตุนาดูน', dx: 120, dy: -150, p: [NADUN[0], 4.6, NADUN[1]], t0: 40.9, t1: 42.4}],
      camera: [TH_IN, TH_END],
    },
    {
      // 9 Dec 1994 (9 ธ.ค. 2537): the act that makes Mahasarakham University, split from Srinakharinwirot
      id: 'univ',
      kind: 'celebrate',
      t: [43.2, 48.4],
      year: {hold: 1994},
      caption: {t0: 43.3, title: 'กำเนิด ม.มหาสารคาม', sub: '9 ธ.ค. 2537 พ.ร.บ. แยกจาก มศว'},
      camera: [UN_IN, UN_END],
    },
    {
      // the payoff: a candle procession (เวียนเทียน, held there on the Buddhist holy days) round Phra That Na Dun, the province's
      // พุทธมณฑลอีสาน (no first year: a span; no festival named)
      id: 'wian',
      kind: 'procession',
      t: [48.4, 54.2],
      year: [1995, 2025.5],
      caption: {t0: 48.5, t1: 53.8, title: 'เวียนเทียนรอบพระธาตุ', sub: 'พุทธมณฑลอีสาน ตามคำขวัญจังหวัด'},
      camera: [WI_IN, WI_END],
    },
    {id: 'today', kind: 'today', t: [54.4, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
