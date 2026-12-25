// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline table (docs/briefs/bangkok.md, cloud's call under the owner's delegation): hero / found / build / trade / arun /
// rail / rama5 / bridge / grow / bts / payoff / today. Held years: 2325 (the city pillar, 21 Apr 2325 06.54), 2439 (the
// first state railway, 26 Mar 2439), 2475 (Memorial Bridge, 6 Apr 2475), 2542 (the BTS, 5 Dec 2542); the counter lands on
// 2569. The palace and Wat Phra Kaew (2325-2328), the moat and walls (2326), Sampheng's junk trade, Wat Arun's prang (begun
// under Rama II, raised from 2385, done ราว 2394), Ratchadamnoen (2442-2446) and Ananta Samakhom (2451-2458), the city's
// growth and the barge processions are spans, never held, and read ราว.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {ANANTA, COVER_AT, HUA_LAMPHONG, MEMORIAL, PILLAR, SIAM, WAT_ARUN} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the golden barge on the Chao Phraya off the palace, side-on from the west across Thonburi, the whole tile behind
const C0: Key = [0, COVER_AT[0] + 14, 3, COVER_AT[1] - 2, 300, -84, 33, 30];
const C1: Key = [2.8, COVER_AT[0] + 14, 3, COVER_AT[1] - 2, 288, -80, 34, 30];
// found: the barges cross from the Thonburi bank to the palace landing; the pillar goes up; from the south-west over the river
const FO_IN: Key = [4.4, -4.6, 0.6, 2.4, 30, -62, 30, 30];
const FO_END: Key = [7.8, 0.6, 0.6, -0.6, 24, -10, 30, 30];
// build: the moat runs round the island, the walls and forts go up, the palace rises; from the north-east, travelling south
const BU_IN: Key = [8.8, 6.0, 0.3, -10.0, 32, 50, 44, 30];
const BU_MID: Key = [9.9, 12.0, 0.3, -2.4, 32, 75, 44, 30];
const BU_MID2: Key = [11.0, 9.4, 0.3, 9.0, 34, 95, 44, 30];
const BU_END: Key = [12.8, 8.0, 0.5, -1.0, 52, 105, 46, 30];
// trade: the junks off Sampheng, the Chinese quarter on the bank; from the south across the river
const TR_IN: Key = [14.2, 15.0, 0.4, 20.0, 31, 10, 33, 30];
const TR_END: Key = [17.4, 14.0, 0.4, 18.4, 28, 8, 32, 30];
// arun: the prang rises on the Thonburi bank; from the east across the river, low over the water
const AR_IN: Key = [18.6, WAT_ARUN[0], 1.4, WAT_ARUN[1], 24, 104, 22, 30];
const AR_END: Key = [22.2, WAT_ARUN[0], 1.8, WAT_ARUN[1], 19, 74, 20, 30];
// rail: the first train pulls out of Hua Lamphong and runs north; from the south-east
const RA_IN: Key = [23.6, 26.0, 0.5, 6.5, 22, 50, 38, 30];
const RA_END: Key = [26.6, 27.3, 0.5, -0.4, 23, 60, 38, 30];
// rama5: down Ratchadamnoen Nok to the throne hall rising at its end; from behind the procession (south-south-west)
const R5_IN: Key = [28.2, 14.2, 0.6, -7.4, 27, 8, 30, 30];
const R5_END: Key = [31.6, 20.0, 1.4, -19.6, 32, -14, 28, 30];
// bridge: the bascule spans lift for the opening, the crowds on the decks; from the south-west across the river
const BRIDGE_MID: [number, number] = [(MEMORIAL[0][0] + MEMORIAL[1][0]) / 2, (MEMORIAL[0][1] + MEMORIAL[1][1]) / 2];
const BR_IN: Key = [33.3, BRIDGE_MID[0], 0.6, BRIDGE_MID[1], 21, -104, 24, 30];
const BR_END: Key = [36.0, BRIDGE_MID[0], 0.6, BRIDGE_MID[1], 23, -146, 26, 30];
// grow: the whole city from the south-west, the skyline rising east of the river
const GR_IN: Key = [37.6, 20, 1, 6, 150, -20, 40, 30];
const GR_END: Key = [43.6, 22, 1, 8, 176, 18, 38, 30];
// bts: the viaduct runs in and the first train crosses Siam; from the south-east
const BT_IN: Key = [45.0, SIAM[0] - 1.0, 1.4, SIAM[1] + 0.6, 24, 34, 26, 30];
const BT_END: Key = [47.2, SIAM[0] + 3.0, 1.4, SIAM[1] + 1.0, 24, 0, 28, 30];
// payoff: the royal barge procession down the Chao Phraya past the palace at dusk; from the Thonburi bank
const PA_IN: Key = [49.9, -6.8, 0.5, -2.6, 25, -66, 22, 30];
const PA_MID: Key = [51.2, -6.9, 0.5, 1.6, 25, -82, 22, 30];
const PA_END: Key = [53.0, -6.0, 0.6, 5.6, 30, -95, 22, 30];
// today: the whole tile at night, Suvarnabhumi lit at the east edge
const TO: Key = [54.8, 30, 2, 8, 240, -4, 42, 30];
const TO_END: Key = [56.0, 30, 2, 8, 232, -10, 42, 30];
// the end: close on Wat Arun and the palace across the river, lit at night (the callback to the cover's view from the west)
const END: Key = [58.8, (WAT_ARUN[0] - 3.0) / 2, 1.6, (WAT_ARUN[1] + 4.0) / 2, 30, -66, 18, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1780,
  after: 2026,
  camera: [
    ...between(C1, FO_IN, 6),
    ...between(FO_END, BU_IN, 6),
    ...between(BU_END, TR_IN, 6),
    ...between(TR_END, AR_IN, 6),
    ...between(AR_END, RA_IN, 6),
    ...between(RA_END, R5_IN, 8),
    ...between(R5_END, BR_IN, 6),
    ...between(BR_END, GR_IN, 6),
    ...between(GR_END, BT_IN, 6),
    ...between(BT_END, PA_IN, 12, 3.0),
    ...between(PA_END, TO, 6),
    ...between(TO_END, END, 6),
    END,
    [60, END[1] + 0.4, END[2], END[3] + 0.2, 28, -62, 18, 30],
  ],
  beats: [
    {
      // the cover: the golden swan barge, giant, rowing up the Chao Phraya off the empty east bank. The counter reads ราว 2323.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1780, 1780.5],
      camera: [C0, C1],
    },
    {
      // 21 Apr 2325 (1782) at 06.54: Rama I crosses from Thonburi and the city pillar goes up at dawn
      id: 'found',
      kind: 'procession',
      t: [3.0, 8.0],
      year: {hold: 1782},
      caption: {t0: 3.1, title: 'ข้ามฟากมาตั้งกรุงใหม่', sub: 'ยกเสาหลักเมือง 21 เม.ย. 2325 เวลา 06.54 น.'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'ศาลหลักเมือง', dx: 120, dy: -150, p: [PILLAR[0], 1.6, PILLAR[1]], t0: 6.2, t1: 7.8}],
      camera: [FO_IN, FO_END],
    },
    {
      // the moat (คลองรอบกรุง, 2326), the walls and the fourteen forts, the palace and Wat Phra Kaew (ราว 2325-2328)
      id: 'build',
      kind: 'build',
      t: [8.0, 13.0],
      year: [1782.46, 1790],
      caption: {t0: 8.1, title: 'ขุดคูเมือง สร้างกำแพง', sub: 'วังหลวง วัดพระแก้ว และป้อมรอบพระนคร'},
      callouts: [{label: 'ป้อมมหากาฬ', dx: -150, dy: -140, p: [12.0, 0.8, -2.6], t0: 12.0, t1: 12.9}],
      camera: [BU_IN, BU_MID, BU_MID2, BU_END],
    },
    {
      // Sampheng: the Chinese moved off the palace site in 2325; the junk trade of the early reigns
      id: 'trade',
      kind: 'trade',
      t: [13.0, 17.6],
      year: [1790, 1820],
      caption: {t0: 13.1, title: 'สำเภาจีนเต็มลำน้ำ', sub: 'ย่านสำเพ็ง ท่าค้าของพระนคร'},
      camera: [TR_IN, TR_END],
    },
    {
      // Wat Arun's prang: begun under Rama II, raised by Rama III from 2385, finished ราว 2394
      id: 'arun',
      kind: 'build',
      t: [17.6, 22.4],
      year: [1820, 1866],
      caption: {t0: 17.7, title: 'พระปรางค์วัดอรุณฯ', sub: 'ก่อขึ้นสูงที่สุดริมฝั่งธนบุรี'},
      callouts: [{label: 'วัดอรุณราชวราราม', dx: 130, dy: -150, p: [WAT_ARUN[0], 2.6, WAT_ARUN[1]], t0: 20.4, t1: 22.2}],
      camera: [AR_IN, AR_END],
    },
    {
      // 26 Mar 2439 (1896): the first state railway, Bangkok - Ayutthaya, opened by King Chulalongkorn
      id: 'rail',
      kind: 'arrive',
      t: [22.9, 27.0],
      year: {hold: 1896},
      caption: {t0: 23.0, title: 'รถไฟหลวงสายแรก', sub: '26 มี.ค. 2439 กรุงเทพ – อยุธยา'},
      era: 'สยามใหม่',
      camera: [RA_IN, RA_END],
    },
    {
      // Ratchadamnoen (2442-2446) and Ananta Samakhom (2451-2458); the walls come down
      id: 'rama5',
      kind: 'procession',
      t: [27.4, 31.8],
      year: [1897, 1917],
      caption: {t0: 27.5, title: 'ถนนราชดำเนิน', sub: 'ทางเสด็จสู่พระที่นั่งอนันตสมาคม'},
      callouts: [{label: 'พระที่นั่งอนันตสมาคม', dx: -150, dy: -150, p: [ANANTA[0], 2.4, ANANTA[1]], t0: 29.8, t1: 31.6}],
      camera: [R5_IN, R5_END],
    },
    {
      // 6 Apr 2475 (1932): Rama VII opens the Memorial Bridge for the city's 150th year
      id: 'bridge',
      kind: 'celebrate',
      t: [32.2, 36.3],
      year: {hold: 1932},
      caption: {t0: 32.4, title: 'เปิดสะพานพระพุทธยอดฟ้า', sub: '6 เม.ย. 2475 ฉลองพระนคร 150 ปี'},
      camera: [BR_IN, BR_END],
    },
    {
      // the grow shot: the city spreads east, the skyline rises from the 1960s
      id: 'grow',
      kind: 'grow',
      t: [36.6, 43.8],
      year: [1933, 1998.5],
      caption: {t0: 36.7, title: 'มหานครริมเจ้าพระยา', sub: 'เมืองขยายไปทางตะวันออก ตึกสูงขึ้นทั่วฟ้า'},
      era: 'ปัจจุบัน',
      camera: [GR_IN, GR_END],
    },
    {
      // 5 Dec 2542 (1999): the BTS Skytrain opens, the Sukhumvit and Silom lines
      id: 'bts',
      kind: 'arrive',
      t: [44.1, 48.1],
      year: {hold: 1999},
      caption: {t0: 44.3, title: 'รถไฟฟ้าบีทีเอสเปิดวิ่ง', sub: '5 ธ.ค. 2542 สายสุขุมวิทและสายสีลม'},
      callouts: [{label: 'สยาม', dx: 120, dy: -150, p: [SIAM[0], 1.6, SIAM[1]], t0: 45.6, t1: 47.6}],
      camera: [BT_IN, BT_END],
    },
    {
      // the payoff: the royal barge procession down the Chao Phraya; the Suphannahong at its head (the callback)
      id: 'payoff',
      kind: 'procession',
      t: [48.4, 54.4],
      year: [2000, 2025.5],
      caption: {t0: 48.5, t1: 53.8, title: 'กระบวนเรือพระราชพิธี', sub: 'เรือพระที่นั่งล่องผ่านวังหลวงและวัดอรุณฯ'},
      callouts: [{label: 'เรือพระที่นั่งสุพรรณหงส์', dx: 120, dy: -150, p: [-6.9, 0.6, 1.3], t0: 50.4, t1: 52.0}],
      camera: [PA_IN, PA_MID, PA_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026], callouts: [{label: 'สุวรรณภูมิ', dx: -120, dy: -150, p: [61.0, 0.8, 17.6], t0: 55.0, t1: 55.9}], camera: [TO, TO_END]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
