// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/yala.md, cloud's call under the owner's delegation, 25 Dec 2569): hero / cave / mueang /
// tin / train / grow / mosque / skywalk / payoff / today. Held years: 2462 (Yala station opens, November 1919) and the landing
// on 2569. The reclining Buddha (ราว 1300, attributed), the town's split from Pattani (no exact year), the tin workings, the
// spider-web plan (ราว 2485), the mosque (ราว 2527) and the skywalk (2563, unofficial opening) are never held: they read
// ราว and keep moving (index.ts makes approxBefore follow the held spans).
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CAVE, LANDING, MINE, MOSQUE, SKYWALK, STATION, KWAN_PARK} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the gilt pillar and the golden web on the whole tile, from the south
const C0: Key = [0, -1, 17, 9, 330, 6, 34, 30];
const C1: Key = [2.8, -1, 17, 9, 318, 10, 35, 30];
// cave: pilgrims file up from the south to the open cave on the limestone crag at the west edge, seen from the south-east
// across the river's reach (open ground in between, no forest in the lens)
const CA_IN: Key = [4.4, -30.4, 1.4, 13.4, 30, 40, 40, 30];
const CA_END: Key = [8.4, -31.8, 1.6, 11.2, 24, 62, 38, 30];
// mueang: boats come up the Pattani to the first town's landing on the north bank, from the south across the river
const MU_IN: Key = [9.8, LANDING[0] + 6.0, 1, LANDING[1] + 1.2, 32, 24, 46, 30];
const MU_END: Key = [14.0, LANDING[0] + 0.8, 1, LANDING[1] - 2.2, 29, -8, 46, 30];
// tin: the pit and the sluice at the foot of the eastern hills, from the west
const TI_IN: Key = [15.6, MINE[0] - 1.2, 1.2, MINE[1] + 0.6, 30, -64, 38, 30];
const TI_END: Key = [19.4, MINE[0] - 0.4, 1.2, MINE[1] + 0.2, 25, -44, 38, 30];
// train: the line crosses the Pattani and pulls in at Yala station, from the south-west
const TR_IN: Key = [20.9, STATION[0] - 2.6, 1, STATION[1] - 5.2, 40, -34, 37, 30];
const TR_END: Key = [24.6, STATION[0] - 0.4, 1, STATION[1] - 1.4, 33, -14, 37, 30];
// grow: the whole town from the south while the web is laid round the pillar
const GR_IN: Key = [26.2, 2, 1, -6, 165, 8, 42, 30];
const GR_END: Key = [33.4, 2, 1, -6, 192, 32, 42, 30];
// mosque: the dome rises north-east of the town, from the south
const MO_IN: Key = [34.9, MOSQUE[0], 1.7, MOSQUE[1], 31, 18, 36, 30];
const MO_END: Key = [38.0, MOSQUE[0], 1.7, MOSQUE[1], 26, 44, 35, 30];
// skywalk: a travelling shot from the town's southern edge, high over 20 units of forest and the sea of mist, pushing in to
// the skywalk on the last hill at the tile's south edge, the sky beyond it: Betong is the far south, not a hill in the city
const SK_IN: Key = [40.6, SKYWALK[0] + 1.6, 2.5, SKYWALK[1] - 9.0, 64, 194, 42, 30];
const SK_END: Key = [43.6, SKYWALK[0] + 0.4, 4.8, SKYWALK[1] - 0.8, 30, 184, 30, 30];
// payoff, one travelling move: close on the people at Suan Khwan Mueang, then up and round over the whole lit web, then
// down onto the pillar shrine where every road meets
const PA_IN: Key = [46.2, KWAN_PARK[0] + 0.4, 0.4, KWAN_PARK[1] - 0.4, 28, 20, 36, 30];
const PA_MID: Key = [50.2, 0, 0.5, -0.6, 118, 70, 62, 30];
const PA_END: Key = [54.2, 0, 0.5, -0.4, 36, 112, 44, 30];
// the end: close on the lit pillar shrine and the converging roads
const END: Key = [56.6, 0, 0.6, 0, 31, 128, 41, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 740,
  camera: [
    ...between(C1, CA_IN, 4),
    ...between(CA_END, MU_IN, 4, 0.3),
    ...between(MU_END, TI_IN, 4, 0.8),
    ...between(TI_END, TR_IN, 4, 0.6),
    ...between(TR_END, GR_IN, 4),
    ...between(GR_END, MO_IN, 4),
    ...between(MO_END, SK_IN, 4, 0.9),
    ...between(SK_END, PA_IN, 4, 0.5),
    ...between(PA_END, END, 4),
    END,
    [60, 0, 0.6, 0, 27, 142, 40, 30],
  ],
  beats: [
    {
      // the cover: the gilt pillar rises and the golden web draws itself over the forest. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [740, 742],
      camera: [C0, C1],
    },
    {
      // the reclining Buddha in the cave of วัดคูหาภิมุข, attributed to the Srivijaya period, ราว พ.ศ. 1300 (never held)
      id: 'cave',
      kind: 'procession',
      t: [3.0, 8.6],
      year: [747, 763],
      caption: {t0: 3.1, title: 'พระนอนในถ้ำ สมัยศรีวิชัย', sub: 'วัดคูหาภิมุข สันนิษฐานว่าสร้างราว พ.ศ. 1300'},
      era: 'ศรีวิชัย',
      callouts: [{label: 'วัดคูหาภิมุข', dx: 110, dy: -150, p: [CAVE[0], 1.4, CAVE[1]], t0: 6.0, t1: 8.4}],
      camera: [CA_IN, CA_END],
    },
    {
      // Yala, one of the seven towns split from Pattani (early Rattanakosin; no exact year found): never held
      id: 'mueang',
      kind: 'arrive',
      t: [8.6, 14.2],
      year: [1805, 1819],
      caption: {t0: 8.7, title: 'ตั้งเมืองยะลาริมแม่น้ำ', sub: 'แยกจากเมืองปัตตานี หนึ่งในเจ็ดหัวเมือง'},
      era: 'รัตนโกสินทร์',
      camera: [MU_IN, MU_END],
    },
    {
      // Chinese tin miners in Yala and Raman, 19th - early 20th century
      id: 'tin',
      kind: 'trade',
      t: [14.2, 19.6],
      year: [1860, 1895],
      caption: {t0: 14.3, title: 'ชาวจีนขุดแร่ดีบุก', sub: 'เหมืองแร่ในเขตยะลาและรามัน'},
      camera: [TI_IN, TI_END],
    },
    {
      // November 1919: Yala station opens on the Khlong Sai - Balo section of the southern line
      id: 'train',
      kind: 'arrive',
      t: [19.6, 24.8],
      year: {hold: 1919},
      caption: {t0: 19.7, title: 'รถไฟสายใต้ถึงยะลา', sub: 'เปิดสถานียะลา พฤศจิกายน 2462'},
      callouts: [{label: 'สถานียะลา', dx: -120, dy: -150, p: [STATION[0], 1.0, STATION[1]], t0: 22.6, t1: 24.6}],
      camera: [TR_IN, TR_END],
    },
    {
      // the grow shot: the ring-and-radial plan laid round the pillar (ราว 2485), the town fills it; 2476 and 2479 pass
      id: 'grow',
      kind: 'grow',
      t: [24.8, 33.6],
      year: [1920, 1957],
      caption: {t0: 24.9, title: 'ผังเมืองใยแมงมุม', sub: 'วงเวียนซ้อนสามชั้น ศูนย์กลางที่หลักเมือง'},
      callouts: [{label: 'หลักเมืองยะลา', dx: 120, dy: -160, p: [0, 0.6, 0], t0: 29.0, t1: 33.2}],
      camera: [GR_IN, GR_END],
    },
    {
      // the central mosque, completed ราว 2527 (travel guides): never held
      id: 'mosque',
      kind: 'build',
      t: [33.6, 38.6],
      year: [1975, 1986],
      caption: {t0: 33.7, title: 'มัสยิดกลางจังหวัดยะลา', sub: 'โดมใหญ่ หออะซานสูง 38 เมตร'},
      era: 'ปัจจุบัน',
      camera: [MO_IN, MO_END],
    },
    {
      // the Aiyoeweng sea of mist and its skywalk (opened 25 Sep 2563, unofficially): the counter passes it
      id: 'skywalk',
      kind: 'discover',
      t: [38.6, 44.4],
      year: [2010, 2021],
      caption: {t0: 38.7, title: 'ทะเลหมอกอัยเยอร์เวง', sub: 'สกายวอล์กเหนือหมอก อ.เบตง ใต้สุดสยาม'},
      callouts: [{label: 'เบตง', dx: 110, dy: -150, p: [SKYWALK[0], 7.0, SKYWALK[1]], t0: 41.2, t1: 43.8}],
      camera: [SK_IN, SK_END],
    },
    {
      // the payoff: the web lit over the real roads, people at Suan Khwan Mueang and the pillar shrine (the callback)
      id: 'payoff',
      kind: 'celebrate',
      t: [44.4, 54.4],
      year: [2021.5, 2025.5],
      caption: {t0: 44.5, t1: 53.8, title: 'ทุกถนนมุ่งสู่หลักเมือง', sub: 'เทศบาลนครยะลา สวนขวัญเมือง'},
      callouts: [{label: 'ศาลหลักเมือง', dx: 120, dy: -150, p: [0, 0.9, 0], t0: 49.0, t1: 53.4}],
      camera: [PA_IN, PA_MID, PA_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
