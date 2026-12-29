// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/nongbualamphu.md, cloud's call under the owner's delegation, 25 Dec 2569): hero / found /
// camp / wota / fall / anou / grow / prov / erawan / fest / today. Years are CE (the counter shows CE + 543).
// Held years: 1827 (2370, the battle at Nong Bua Lamphu in the Chao Anouvong war) and 1993 (1 Dec 2536, the province);
// the counter lands on 2026 (2569). The founding (ราว 2106), Naresuan's camp (2117 in most sources; the reason for the
// campaign differs by source), Phra Wo and Phra Ta's town (2310) and its fall (2314) are never held: the counter passes
// through them at under 1 s a year and reads ราว (index.ts makes approxBefore follow the held years).
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {BUDDHA, BUDDHA_Y, ERAWAN, GOV, POND_C, SHRINE} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: King Naresuan's war elephant, a giant over the whole tile by the Nong Bua pond, side-on from the south
const C0: Key = [0, -3, 30, 0, 330, 8, 34, 30];
const C1: Key = [2.6, -3, 30, 0, 318, 11, 35, 30];
// found: close on the pond's north shore from the south-south-west, the pond below, the settlers coming in from the upper
// left and stopping on the shore while the first houses rise and the shade trees stand round
const FD_IN: Key = [4.2, 2.4, 0.4, 1.9, 11.5, -4, 27, 30];
const FD_END: Key = [7.8, 3.4, 0.4, 1.3, 11.5, -4, 33, 30];
// camp: close on the prince's war elephant from the east-south-east (the pond in front), walking in at the head of the
// army and halting in the middle of the camp as the tents and banners go up round him and his escort spreads into a guard
const CM_IN: Key = [9.0, -0.6, 0.7, 2.4, 16, 52, 40, 30];
const CM_END: Key = [12.6, 0.9, 0.7, 1.75, 12.5, 66, 35, 30];
// leaving the camp: the drone rises north over the village and the line of the coming stockade, so the standing camp and
// the marching army slide out of the bottom of the frame before the year jumps
const CM_OUT: Key = [13.9, -1.5, 0.6, -8.5, 20, 20, 46, 30];
// wota: Phra Wo and Phra Ta's stockade raised round the town, from the south-west
const WT_IN: Key = [15.4, -0.4, 0.6, 0.6, 50, -34, 50, 30];
const WT_END: Key = [18.0, -0.6, 0.6, 0.4, 46, -14, 52, 30];
// fall: Vientiane's army at the north gate, the townspeople leave by the south-east gate, from the south
const FL_IN: Key = [19.6, 8.4, 0.6, 2.6, 28, -40, 46, 30];
const FL_END: Key = [22.2, 10.6, 0.6, 4.6, 26, -36, 46, 30];
// anou: the Siamese column up the south road to the Lao camp's south gate, from the south-west
const AN_IN: Key = [24.0, -6.4, 0.6, 15.0, 26, -30, 42, 30];
const AN_END: Key = [27.6, -3.4, 0.6, 9.6, 24, -16, 44, 30];
// grow: the whole town from the south, spreading along Highway 210
const GR_IN: Key = [29.6, -3, 1, 0, 170, 10, 40, 30];
const GR_END: Key = [35.6, -3, 1, 0, 204, 32, 40, 30];
// prov: the provincial government centre goes up north-west of the town, from the south-south-west
const PV_IN: Key = [37.4, GOV[0], 1, GOV[1], 34, -30, 42, 30];
const PV_END: Key = [40.6, GOV[0], 1, GOV[1], 30, -6, 42, 30];
// erawan: the big Buddha on the cliff at the west edge, the pilgrims up the stair, from the east
const ER_IN: Key = [42.8, BUDDHA[0] + 1, BUDDHA_Y, BUDDHA[1], 32, 102, 34, 30];
const ER_END: Key = [46.0, BUDDHA[0] + 1, BUDDHA_Y, BUDDHA[1], 24, 80, 32, 30];
// fest: the Naresuan fair at the shrine, from the north-west as on the seal: the shrine in front, the lotus pond behind
const FE_IN: Key = [48.0, 2.2, 1.2, 2.0, 26, 210, 38, 30];
const FE_END: Key = [53.6, 2.3, 1.4, 2.1, 22, 232, 34, 30];
// the landing: close and low on the lit shrine at dusk, the lotus pond behind, the end card above
const END: Key = [56.4, 0.5, 1.35, 0.5, 9.5, 222, 15, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1500,
  after: 2026,
  camera: [
    ...between(C1, FD_IN, 4),
    ...between(FD_END, CM_IN, 3),
    ...between(CM_END, CM_OUT, 4),
    ...between(CM_OUT, WT_IN, 3),
    ...between(WT_END, FL_IN, 3),
    ...between(FL_END, AN_IN, 3),
    ...between(AN_END, GR_IN, 3),
    ...between(GR_END, PV_IN, 3),
    ...between(PV_END, ER_IN, 3),
    ...between(ER_END, FE_IN, 3, 0.3),
    ...between(FE_END, END, 4),
    END,
    [60, 0.5, 1.45, 0.5, 10.5, 216, 14, 30],
  ],
  beats: [
    {
      // the cover: King Naresuan on his war elephant, trumpeting, on the plain by the pond. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1540, 1540.5],
      camera: [C0, C1],
    },
    {
      // Chaiyachetthathirat moves people from Luang Prabang and Vientiane to the lakeside (ประมาณ 2106; never held)
      id: 'found',
      kind: 'procession',
      t: [3.0, 8.4],
      year: [1553, 1569],
      caption: {t0: 3.1, title: 'ตั้งเมืองริมหนองบัว', sub: 'พระไชยเชษฐาธิราชย้ายผู้คนจากเวียงจันทน์'},
      era: 'ล้านช้าง',
      camera: [FD_IN, FD_END],
    },
    {
      // Maha Thammaracha's army, the young Naresuan with it, camps at Nong Bua (2117 in most sources; never held)
      id: 'camp',
      kind: 'arrive',
      t: [8.4, 14.0],
      year: [1570, 1581],
      caption: {t0: 8.5, title: 'พระนเรศวรพักทัพที่นี่', sub: 'ตามเสด็จพระราชบิดา ประชวรไข้ทรพิษที่นี่'},
      callouts: [{label: 'หนองบัว', dx: -110, dy: -150, p: [3.1, 0.4, 3.5], t0: 11.6, t1: 12.8}], // the pond's north-west lobe, in the close shot
      camera: [CM_IN, CM_END],
    },
    {
      // Phra Wo and Phra Ta leave Vientiane and raise นครเขื่อนขันธ์กาบแก้วบัวบาน (2310 by the chronicle; never held)
      id: 'wota',
      kind: 'build',
      t: [14.0, 18.4],
      year: [1757, 1769],
      caption: {t0: 14.1, title: 'พระวอพระตาสร้างเมือง', sub: 'นครเขื่อนขันธ์กาบแก้วบัวบาน'},
      camera: [WT_IN, WT_END],
    },
    {
      // Vientiane takes the town (2314): Phra Ta dies, Phra Wo leads the people south-east to Don Mot Daeng. No violence.
      id: 'fall',
      kind: 'procession',
      t: [18.4, 22.6],
      year: [1770, 1779],
      caption: {t0: 18.5, title: 'เวียงจันทน์ตีเมืองแตก', sub: 'พระตาสิ้นในศึก พระวอพาผู้คนไปทางอุบลฯ'},
      camera: [FL_IN, FL_END],
    },
    {
      // 2370 (1827): the Siamese army takes the Lao camp at Nong Bua Lamphu in the Chao Anouvong war. Held.
      id: 'anou',
      kind: 'fight',
      t: [22.6, 28.2],
      year: {hold: 1827},
      caption: {t0: 22.7, title: 'ศึกเจ้าอนุวงศ์ที่หนองบัว', sub: 'ทัพสยามตีค่ายลาว พ.ศ. 2370'},
      era: 'รัตนโกสินทร์',
      camera: [AN_IN, AN_END],
    },
    {
      // the grow shot: the town spreads along Highway 210 (Loei-Udon), an amphoe of Udon Thani
      id: 'grow',
      kind: 'grow',
      t: [28.2, 36.2],
      year: [1828, 1991],
      caption: {t0: 28.3, title: 'เมืองโตริมถนนอุดร-เลย', sub: 'เป็นอำเภอหนึ่งของจังหวัดอุดรธานี'},
      camera: [GR_IN, GR_END],
    },
    {
      // 1 ธันวาคม 2536: the province split from Udon Thani; the government centre goes up NW of the town. Held.
      id: 'prov',
      kind: 'build',
      t: [36.2, 41.4],
      year: {hold: 1993},
      caption: {t0: 36.3, title: 'แยกจากอุดรฯ เป็นจังหวัด', sub: '1 ธันวาคม พ.ศ. 2536'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'ศูนย์ราชการจังหวัด', dx: -110, dy: -150, p: [GOV[0], 1.2, GOV[1]], t0: 38.8, t1: 41.2}],
      camera: [PV_IN, PV_END],
    },
    {
      // the far place: Tham Erawan's big Buddha on its cliff, the Songkran pilgrims up the stair (no year claimed)
      id: 'erawan',
      kind: 'procession',
      t: [41.4, 46.6],
      year: [1994, 2006],
      caption: {t0: 41.5, title: 'พระใหญ่หน้าผาถ้ำเอราวัณ', sub: 'อำเภอนาวัง ฉากในตำนานนางผมหอม'},
      // the cave opens in the cliff behind the big Buddha: the anchor sits on that face (below the caption band), the label
      // to the right of the Buddha and lower still, so the leader never crosses the caption
      callouts: [{label: 'ถ้ำเอราวัณ', dx: 130, dy: 70, p: [BUDDHA[0] - 0.7, BUDDHA_Y + 2.4, BUDDHA[1] - 0.4], t0: 43.8, t1: 46.2}],
      camera: [ER_IN, ER_END],
    },
    {
      // the payoff: the annual fair at the Naresuan shrine; the king of the cover comes back as the shrine's floodlit statue (the callback)
      id: 'fest',
      kind: 'celebrate',
      t: [46.6, 54.4],
      year: [2007, 2025.5],
      caption: {t0: 46.7, t1: 53.8, title: 'งานศาลสมเด็จพระนเรศวร', sub: 'งานประจำปี หน้าศาลริมหนองบัว'},
      callouts: [
        {label: 'บัวหลวง ดอกไม้ประจำจังหวัด', dx: 120, dy: -160, p: [POND_C[0], 0.15, POND_C[1]], t0: 49.4, t1: 52.2},
        {label: 'ศาลสมเด็จพระนเรศวรฯ', dx: -120, dy: -150, p: [SHRINE[0], 1.6, SHRINE[1]], t0: 51.6, t1: 54.2},
      ],
      camera: [FE_IN, FE_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
