// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/lamphun.md, cloud's call under the owner's delegation, 22 Dec 2569): hero / queen / city /
// relic / mangrai / tilok / rail / grow / nrie / fest / today. Held year: 1985 (2528, the Northern Region Industrial Estate
// opens); the counter lands on 2569. Chamadevi's arrival (ราว 1200 by the chronicles: 1202 / 1204 / 1205), the conch-shaped
// city, Ku Kut, the chedi (1440 / 1527 / 1607 by source), Mangrai's capture (1824 or 1835), Tilokarat's raising of the
// chedi (1990 by the chronicle) and the railway reaching Lamphun (ราว 2464) are never held and never named as a พ.ศ. on
// screen: the counter only passes through them, with ราว (approxBefore).
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {KU_KUT, MONUMENT, NRIE_C, STATION, WAT_PHRA_THAT} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant queen tracing the conch-shaped city on the whole tile, from the south
const C0: Key = [0, 4, 6, 3, 330, 8, 34, 30];
const C1: Key = [2.8, 4, 6, 3, 316, 10, 35, 30];
// queen: Chamadevi's boats come up the Kuang to the landing below the city site, from the south
const PR_IN: Key = [4.2, 2.6, 0.6, 9.6, 21, 14, 44, 30];
const PR_END: Key = [8.4, 1.6, 0.6, 3.4, 20, 34, 46, 30];
// city: the moat dug round the conch shape, the wall up; then west to Ku Kut, from the south-west
const BU_IN: Key = [10.2, -1.2, 1, 0.6, 40, -24, 48, 30];
const BU_END: Key = [14.4, -8.6, 1, -2.4, 46, -40, 46, 30];
// relic: the relic found and the chedi raised at the middle of the city, close
const DI_IN: Key = [16.0, 0, 1.4, 0, 30, 18, 54, 30];
const DI_END: Key = [20.0, 0, 1.8, 0, 26, 44, 48, 30];
// mangrai: the Lanna army down from the north to the north gate, from the north
const FI_IN: Key = [21.8, 0.8, 1, -8.4, 40, -152, 44, 30];
const FI_END: Key = [25.4, 0.0, 1, -4.8, 36, -170, 44, 30];
// tilok: the chedi raised and plated in gold, close from the west
const TL_IN: Key = [27.2, 0, 2.0, 0, 26, -122, 50, 30];
const TL_END: Key = [30.4, 0, 2.4, 0, 24, -92, 46, 30];
// rail: the steam train over the Kuang bridge into Lamphun station, from the east-south-east
const RA_IN: Key = [32.2, 16.0, 1, -6.4, 44, 118, 42, 30];
const RA_END: Key = [36.0, 13.6, 1, -15.6, 40, 100, 42, 30];
// grow: the whole town from the south, spreading out of the walls
const GR_IN: Key = [37.8, 6, 1, 2, 172, 10, 40, 30];
const GR_END: Key = [43.6, 6, 1, 2, 200, 30, 40, 30];
// nrie: the estate's factories by the superhighway, from the east-north-east... from the south-east
const TR_IN: Key = [45.2, NRIE_C[0] - 4, 1, NRIE_C[1] + 1, 44, 58, 42, 30];
const TR_END: Key = [48.2, NRIE_C[0] - 4, 1, NRIE_C[1] + 1, 38, 78, 42, 30];
// fest: the golden chedi with the crowd and the queen's statue back at the monument, from the south
const CE_IN: Key = [50.0, -1.2, 3.2, 1.4, 34, 10, 36, 30];
const CE_END: Key = [54.0, -1.2, 3.2, 1.4, 30, 24, 34, 30];
// the landing: the whole tile again at the cover's distance, now a town on the Kuang
const END: Key = [56.4, 4, 6, 3, 330, 8, 34, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 600,
  after: 2026,
  camera: [
    ...between(C1, PR_IN, 4),
    ...between(PR_END, BU_IN, 3, 0.2),
    ...between(BU_END, DI_IN, 3),
    ...between(DI_END, FI_IN, 3),
    ...between(FI_END, TL_IN, 3, 0.2),
    ...between(TL_END, RA_IN, 3),
    ...between(RA_END, GR_IN, 4),
    ...between(GR_END, TR_IN, 3),
    ...between(TR_END, CE_IN, 3),
    ...between(CE_END, END, 4),
    END,
    [60, 4, 6, 3, 345, 14, 34, 30],
  ],
  beats: [
    {
      // the cover: the giant queen on the plain, her hand tracing the conch-shaped city in gold. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [655, 655.5],
      camera: [C0, C1],
    },
    {
      // Chamadevi comes from Lavo up the Ping (the chronicles: ราว 1200-1205; never held, no พ.ศ. on screen)
      id: 'queen',
      kind: 'procession',
      t: [3.0, 8.8],
      year: [656, 668],
      caption: {t0: 3.1, title: 'จามเทวีเสด็จจากละโว้', sub: 'ขบวนเรือทวนแม่น้ำปิง ตามตำนานจามเทวีวงศ์'},
      era: 'หริภุญชัย',
      camera: [PR_IN, PR_END],
    },
    {
      // the conch-shaped city: the moat dug, the wall up on the Kuang; Ku Kut (Wat Chamathewi) rises to the west
      id: 'city',
      kind: 'build',
      t: [8.8, 14.8],
      year: [669, 894],
      caption: {t0: 8.9, title: 'เมืองรูปหอยสังข์', sub: 'ขุดคูเมือง ก่อกำแพงริมแม่น้ำกวง'},
      callouts: [{label: 'กู่กุด วัดจามเทวี', dx: -110, dy: -150, p: [KU_KUT[0], 2.6, KU_KUT[1]], t0: 12.8, t1: 14.6}],
      camera: [BU_IN, BU_END],
    },
    {
      // King Athitayarat finds the relic and raises the first chedi (dates by source: 1440 / 1527 / 1607)
      id: 'relic',
      kind: 'discover',
      t: [14.8, 20.4],
      year: [895, 1100],
      caption: {t0: 14.9, title: 'อาทิตยราชพบพระธาตุ', sub: 'สร้างพระธาตุหริภุญชัย กลางเมือง'},
      callouts: [{label: 'พระธาตุหริภุญชัย', dx: 110, dy: -150, p: [WAT_PHRA_THAT[0], 2.4, WAT_PHRA_THAT[1]], t0: 17.4, t1: 20.2}],
      camera: [DI_IN, DI_END],
    },
    {
      // Mangrai takes Hariphunchai (1824 or 1835 by source); armies meet, no violence; Yi Ba leaves south
      id: 'mangrai',
      kind: 'fight',
      t: [20.4, 25.8],
      year: [1270, 1300],
      caption: {t0: 20.5, title: 'พญามังรายยึดหริภุญชัย', sub: 'หริภุญชัยเข้ารวมกับอาณาจักรล้านนา'},
      era: 'ล้านนา',
      camera: [FI_IN, FI_END],
    },
    {
      // Tilokarat raises the chedi to 23 wa and plates it in gold (the chronicle: 1990); Muang Kaeo gilds it (2055)
      id: 'tilok',
      kind: 'build',
      t: [25.8, 30.8],
      year: [1440, 1525],
      caption: {t0: 25.9, title: 'ติโลกราชเสริมพระธาตุ', sub: 'สูง 23 วา หุ้มแผ่นทองจังโก'},
      camera: [TL_IN, TL_END],
    },
    {
      // the Northern Line through the Khun Tan tunnel reaches Lamphun (ราว 2464), weeks before Chiang Mai (1 Jan 1922)
      id: 'rail',
      kind: 'arrive',
      t: [30.8, 36.4],
      year: [1915, 1923],
      caption: {t0: 30.9, title: 'รถไฟลอดอุโมงค์ขุนตาน', sub: 'ข้ามน้ำกวง เข้าสถานีลำพูน'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'สถานีลำพูน', dx: -110, dy: -150, p: [STATION[0], 1.0, STATION[1]], t0: 34.4, t1: 36.2}],
      camera: [RA_IN, RA_END],
    },
    {
      // the grow shot: the town spreads out of the walls, the roads and the bridges over the Kuang
      id: 'grow',
      kind: 'grow',
      t: [36.4, 44.0],
      year: [1924, 1984],
      caption: {t0: 36.5, title: 'เมืองโตออกนอกกำแพง', sub: 'ถนน สะพานข้ามน้ำกวง ตลาด รอบเมืองเก่า'},
      era: 'ปัจจุบัน',
      camera: [GR_IN, GR_END],
    },
    {
      // 2528 (1985): the Northern Region Industrial Estate opens beside Superhighway 11
      id: 'nrie',
      kind: 'trade',
      t: [44.0, 48.6],
      year: {hold: 1985},
      caption: {t0: 44.1, title: 'นิคมอุตสาหกรรมภาคเหนือ', sub: 'เปิด พ.ศ. 2528 ริมทางหลวงสาย 11'},
      camera: [TR_IN, TR_END],
    },
    {
      // the payoff: สรงน้ำพระธาตุหริภุญชัย (full moon of the 8th northern month), the queen's statue rises at the monument
      id: 'fest',
      kind: 'celebrate',
      t: [48.6, 54.4],
      year: [1986, 2025.5],
      caption: {t0: 48.7, t1: 53.8, title: 'สรงน้ำพระธาตุหริภุญชัย', sub: 'ประเพณีแปดเป็ง ขบวนน้ำสรงรอบองค์พระธาตุ'},
      callouts: [{label: 'อนุสาวรีย์พระนางจามเทวี', dx: -120, dy: -150, p: [MONUMENT[0], 3.6, MONUMENT[1]], t0: 51.0, t1: 54.0}],
      camera: [CE_IN, CE_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
