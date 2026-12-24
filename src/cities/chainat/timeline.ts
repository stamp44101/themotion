// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/chainat.md, cloud's call under the owner's delegation, 24 Dec 2569): hero / thammamun / war /
// thammachak / suk / grow / dam / damopen / birdpark / today. Held years: 2500 (the Chao Phraya Dam opened by King Bhumibol,
// 7 Feb 1957); the counter lands on 2569. Wat Thammamun's founding (Sukhothai, no year), the frontier battles that named the
// town (no year), the floating Buddha (a legend set in Maha Thammaracha's reign), Luang Pu Suk and the prince (no single year),
// the town's growth, the dam's construction (2494/2495 start) and the bird park (2526 in tourism sources) are never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {AVIARY, BATTLE, COVER_AT, DAM, OPENING_BANK, PAK_KHLONG, SWIRL, THAMMAMUN, THAMMAMUN_BANK} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant stork on the whole tile, from the south
const C0: Key = [0, COVER_AT[0] + 1, 24, COVER_AT[1] + 9, 330, 4, 37, 30];
const C1: Key = [2.9, COVER_AT[0] + 1, 21, COVER_AT[1] + 9, 318, 7, 38, 30];
// thammamun: the vihara goes up at the foot of the hill on the east bank, from across the river (west-south-west)
const TM_IN: Key = [4.8, THAMMAMUN[0] - 0.6, 0.8, THAMMAMUN[1] + 0.2, 20, -68, 30, 30];
const TM_END: Key = [8.4, THAMMAMUN[0] - 0.4, 0.8, THAMMAMUN[1] + 0.5, 18, -50, 30, 30];
// war: the two armies meet on the plain north of the town, from the south-east
const WA_IN: Key = [10.2, BATTLE[0], 0.8, BATTLE[1], 30, 22, 34, 30];
const WA_END: Key = [14.4, BATTLE[0] - 0.4, 0.8, BATTLE[1] - 1.0, 27, 38, 33, 30];
// thammachak: the image circles in the channel and is brought ashore, from across the river
const SW_IN: Key = [16.2, (SWIRL[0] + THAMMAMUN_BANK[0]) / 2, 0.5, SWIRL[1], 16, -66, 30, 30];
const SW_END: Key = [20.4, (THAMMAMUN_BANK[0] + THAMMAMUN[0]) / 2, 0.6, THAMMAMUN[1], 15, -88, 28, 30];
// suk: the prince's launch moors off วัดปากคลองมะขามเฒ่า, in the fork, from the south-east
const SU_IN: Key = [22.4, PAK_KHLONG[0] + 3.4, 0.5, PAK_KHLONG[1] + 1.2, 22, 42, 33, 30];
const SU_END: Key = [26.4, PAK_KHLONG[0] + 1.6, 0.5, PAK_KHLONG[1] + 0.4, 18, 22, 32, 30];
// grow: the whole town from the south-south-west, the river and the hills behind
const GR_IN: Key = [28.6, 1, 1, -2, 160, 12, 40, 30];
const GR_END: Key = [35.0, 2, 1, -2, 178, 30, 41, 30];
// dam: the gates go up across the river at สรรพยา, from downstream (north-east)
const DA_IN: Key = [36.8, DAM[0], 0.4, DAM[1], 15, 118, 27, 30];
const DA_END: Key = [40.0, DAM[0] - 0.2, 0.4, DAM[1] - 0.2, 13.5, 138, 26, 30];
// damopen: the gates open, the crowd on the left bank, from downstream
const DO_IN: Key = [41.6, (DAM[0] + OPENING_BANK[0]) / 2, 0.5, (DAM[1] + OPENING_BANK[1]) / 2, 16, 110, 30, 30];
const DO_END: Key = [44.6, (DAM[0] + OPENING_BANK[0]) / 2 - 0.3, 0.5, (DAM[1] + OPENING_BANK[1]) / 2 - 0.2, 19, 85, 31, 30];
// birdpark: the giant aviary at the foot of เขาพลอง, the visitors, the stork down from the hill onto its top, from the east-south-east
const BP_IN: Key = [46.6, AVIARY[0] - 0.6, 2.6, AVIARY[1] + 0.5, 22, 104, 30, 30];
const BP_END: Key = [50.6, AVIARY[0] - 0.3, 2.5, AVIARY[1] + 0.3, 20, 126, 30, 30];
// the end: back at the dam at dusk, close, the lit gates over the river, the town's lights behind
const END: Key = [55.0, DAM[0] - 0.2, 0.5, DAM[1] - 0.1, 14, 124, 22, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1300,
  after: 2026,
  camera: [
    ...between(C1, TM_IN, 4),
    ...between(TM_END, WA_IN, 3),
    ...between(WA_END, SW_IN, 3),
    ...between(SW_END, SU_IN, 3),
    ...between(SU_END, GR_IN, 4),
    ...between(GR_END, DA_IN, 4),
    ...between(DA_END, DO_IN, 3),
    ...between(DO_END, BP_IN, 4, 0.4),
    ...between(BP_END, END, 6, 0.5),
    END,
    [60, DAM[0] - 0.3, 0.5, DAM[1] - 0.15, 12.5, 132, 21, 30],
  ],
  beats: [
    {
      // the cover: the giant openbill stork glides in and lands on the plain, wings beating; no counter
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1300, 1300.5],
      camera: [C0, C1],
    },
    {
      // Wat Thammamun: built at the foot of its hill on the river by a Sukhothai king (th.wiki; no year): a span, ราว
      id: 'thammamun',
      kind: 'build',
      t: [3.0, 8.6],
      year: [1320, 1345],
      caption: {t0: 3.1, title: 'วัดเก่าเชิงเขาธรรมามูล', sub: 'สร้างแต่สมัยสุโขทัย ริมแม่น้ำเจ้าพระยา'},
      era: 'สุโขทัย',
      camera: [TM_IN, TM_END],
    },
    {
      // the name: a base against the Burmese armies, won every time (th.wiki จังหวัดชัยนาท); no year: a span, ราว
      id: 'war',
      kind: 'fight',
      t: [8.6, 14.6],
      year: [1545, 1568],
      caption: {t0: 8.7, title: 'ชัยนาท เมืองแห่งชัยชนะ', sub: 'ตั้งทัพรับศึกพม่า มีชัยทุกครั้ง'},
      era: 'อยุธยา',
      camera: [WA_IN, WA_END],
    },
    {
      // หลวงพ่อธรรมจักร: the legend says the bronze image floated down and circled in front of the temple (told of the
      // reign of สมเด็จพระมหาธรรมราชาธิราช, 2112-2133): inside that reign, ราว, never held
      id: 'thammachak',
      kind: 'discover',
      t: [14.6, 20.6],
      year: [1569, 1590],
      caption: {t0: 14.7, title: 'หลวงพ่อธรรมจักรลอยมา', sub: 'ตำนานเล่าว่าลอยวนหน้าวัด ชาวบ้านอัญเชิญขึ้นฝั่ง'},
      callouts: [{label: 'หลวงพ่อธรรมจักร', dx: 110, dy: -150, p: [THAMMAMUN[0] - 0.75, 1.3, THAMMAMUN[1]], t0: 19.0, t1: 20.5}],
      camera: [SW_IN, SW_END],
    },
    {
      // หลวงปู่ศุข (b. 2390) at วัดปากคลองมะขามเฒ่า, where the Tha Chin leaves the Chao Phraya; กรมหลวงชุมพรฯ came to him as a
      // disciple (Silpa-Mag): no single year, a span inside his abbacy, ราว
      id: 'suk',
      kind: 'arrive',
      t: [20.6, 26.6],
      year: [1895, 1915],
      caption: {t0: 20.7, title: 'เสด็จหาหลวงปู่ศุข', sub: 'กรมหลวงชุมพรฯ มาฝากตัวเป็นศิษย์'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'ปากคลองมะขามเฒ่า', dx: -120, dy: -150, p: [-50.4, 0.3, -57.8], t0: 24.4, t1: 26.4}],
      camera: [SU_IN, SU_END],
    },
    {
      // the grow shot: the town on the east bank, the market landing, Phahonyothin
      id: 'grow',
      kind: 'grow',
      t: [26.6, 35.2],
      year: [1916, 1950],
      caption: {t0: 26.7, title: 'ชัยนาทโตริมเจ้าพระยา', sub: 'ตลาดริมน้ำ ถนนพหลโยธินผ่านเมือง'},
      camera: [GR_IN, GR_END],
    },
    {
      // the Chao Phraya Dam goes up at สรรพยา (2494 site work, 2495 construction; th.wiki เขื่อนเจ้าพระยา): never held
      id: 'dam',
      kind: 'build',
      t: [35.2, 40.0],
      year: [1951.5, 1956.9],
      caption: {t0: 35.3, title: 'สร้างเขื่อนเจ้าพระยา', sub: 'เขื่อนทดน้ำใหญ่แห่งแรกของไทย 16 ช่องประตู'},
      era: 'ปัจจุบัน',
      camera: [DA_IN, DA_END],
    },
    {
      // 7 Feb 2500 (1957): King Bhumibol and Queen Sirikit open the dam (th.wiki เขื่อนเจ้าพระยา; en.wiki Chao Phraya Dam)
      id: 'damopen',
      kind: 'celebrate',
      t: [40.0, 44.8],
      year: {hold: 1957},
      caption: {t0: 40.1, title: 'เปิดเขื่อนเจ้าพระยา', sub: '7 ก.พ. 2500 ส่งน้ำเข้าทุ่งเจ้าพระยาใหญ่'},
      callouts: [{label: 'เขื่อนเจ้าพระยา', dx: 120, dy: -150, p: [DAM[0], 1.0, DAM[1]], t0: 41.0, t1: 44.4}],
      camera: [DO_IN, DO_END],
    },
    {
      // the payoff: the bird park at เขาพลอง (built 2526 in Thai tourism sources and en.wiki; passed, never named or held),
      // its giant aviary, the visitors, and the stork of the cover back on the hill (the callback)
      id: 'birdpark',
      kind: 'arrive',
      t: [44.8, 50.6],
      year: [1957.6, 2025.4],
      caption: {t0: 44.9, title: 'กรงนกยักษ์แห่งชัยนาท', sub: 'สวนนกชัยนาท เชิงเขาพลอง'},
      callouts: [{label: 'สวนนกชัยนาท', dx: -120, dy: -150, p: [AVIARY[0], 1.6, AVIARY[1]], t0: 46.6, t1: 50.2}],
      camera: [BP_IN, BP_END],
    },
    {id: 'today', kind: 'today', t: [50.8, 56.4], year: [2025.5, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
