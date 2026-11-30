// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/buengkan.md, cloud's own pick under the owner's delegation, 30 Nov 2569): hero / settle /
// move / trade / rubber / phutok / grow / province / bridge / today. Held years: 2554 (the province, 23 Mar 2554) and 2568
// (the 5th Friendship Bridge opens, Dec 2568); the counter lands on 2569. The district's move (2459 or 2460 by count), the
// rename (2482), the first rubber (~2503, one source) and Phu Tok's walkway (2512) are named with no year.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {BRIDGE, CLOCK, FIRST_RUBBER, LANDING, LAO_PIER, PHU_TOK, PIER} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: Phu Tok in front on the south-east edge, the town, the Mekong and Laos behind, from the south-east
const C0: Key = [0, 4, 3, 2, 330, 50, 36, 30];
const C1: Key = [2.8, 6, 3, 4, 300, 54, 35, 30];
// settle: down to the bank below the old town, from the south-south-west across the river to Laos
const SE_IN: Key = [4.6, -2.6, 1, -4.6, 30, 30, 41, 30];
const SE_END: Key = [7.8, -1.4, 1, -4.8, 26, 10, 41, 30];
// move: the boats come up the river from the south-east; the camera follows them from the Thai side
const MO_IN: Key = [10.2, 9.6, 1, -1.2, 40, 345, 40, 30];
const MO_END: Key = [13.8, -0.2, 1, -3.6, 32, 332, 41, 30];
// trade: the ferry between the pier and the Lao landing, from the south-west
const TR_IN: Key = [15.8, -10.6, 1, -16.6, 34, 315, 40, 30];
const TR_END: Key = [19.2, -10.0, 1, -16.8, 29, 296, 41, 30];
// rubber: the first plot at the south-west edge, from the south-east
const RU_IN: Key = [22.0, FIRST_RUBBER[0] + 0.6, 1, FIRST_RUBBER[1] - 0.6, 24, 320, 42, 30];
const RU_END: Key = [24.8, FIRST_RUBBER[0] + 0.8, 1, FIRST_RUBBER[1] - 0.4, 21, 300, 42, 30];
// phutok: the tower from the north-west, the walkway winding up its cliffs (callback)
const PT_IN: Key = [27.6, PHU_TOK[0], 12, PHU_TOK[1], 74, 230, 24, 30];
const PT_END: Key = [31.8, PHU_TOK[0], 15, PHU_TOK[1], 68, 205, 26, 30];
// the grow shot: the whole south of the tile from the south, rubber gardens spreading, the town filling
const GR_IN: Key = [33.6, -20, 1, 14, 175, 180 + 160, 38, 30];
const GR_END: Key = [39.2, -16, 1, 12, 200, 180 + 190, 37, 30];
// province: the parade along Chayangkun road into the clock-tower roundabout, from the south-west
const PR_IN: Key = [40.8, CLOCK[0] - 4.6, 1, CLOCK[1] - 1.6, 38, 360 + 40, 42, 30];
const PR_END: Key = [45.2, CLOCK[0] - 0.8, 1, CLOCK[1] + 0.4, 30, 360 + 60, 42, 30];
// bridge: the spans across the river side-on, from the west-south-west, the town and Phu Tok far behind
const BMID: [number, number] = [(BRIDGE[0][0] + BRIDGE[1][0]) / 2, (BRIDGE[0][1] + BRIDGE[1][1]) / 2];
const BR_IN: Key = [46.8, BMID[0], 1, BMID[1], 60, 360 + 80, 33, 30];
const BR_END: Key = [54.2, BMID[0] + 1, 1, BMID[1] + 1, 50, 360 + 104, 33, 30];
// the landing: the whole tile again at the cover's distance, now a town on the river, the bridge, rubber all over the land
const END: Key = [56.4, 6, 3, 4, 300, 360 + 54, 35, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1897,
  after: 2026,
  camera: [
    ...between(C1, SE_IN, 4),
    ...between(SE_END, MO_IN, 3),
    ...between(MO_END, TR_IN, 3),
    ...between(TR_END, RU_IN, 5, 0.8),
    ...between(RU_END, PT_IN, 5, 0.9),
    ...between(PT_END, GR_IN, 4, 0.1),
    ...between(GR_END, PR_IN, 4, 0.1),
    ...between(PR_END, BR_IN, 3),
    ...between(BR_END, END, 4),
    END,
    [60, 6, 3, 4, 310, 360 + 58, 35, 30],
  ],
  beats: [
    {
      // the cover (cloud's pick A1): Phu Tok at legend scale, its wooden walkway half built at frame 0 and finished round and
      // up the cliffs by hand by 2.4 s, a sala on the top. No counter and no year under the title.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1897, 1897.5],
      camera: [C0, C1],
    },
    {
      // Ban Bueng Kan (บ้านบึงกาญจน์), a village on the Mekong under Phon Phisai, across from Pakxan (the years are not named)
      id: 'settle',
      kind: 'arrive',
      t: [3.0, 8.5],
      year: [1897.6, 1912.2],
      caption: {t0: 3.2, title: 'บ้านริมโขงตรงข้ามปากซัน', sub: 'บ้านบึงกาญจน์ ขึ้นกับเมืองโพนพิสัย'},
      era: 'รัตนโกสินทร์',
      camera: [SE_IN, SE_END],
    },
    {
      // the district office of Chaiyaburi moves up from Pak Nam Songkhram to Ban Bueng Kan, and the district passes to Nong
      // Khai (25 Mar 2459 in the document = 2460 by today's count): no year held
      id: 'move',
      kind: 'procession',
      t: [8.5, 14.5],
      year: [1912.5, 1919.5],
      caption: {t0: 8.6, title: 'อำเภอไชยบุรีย้ายมาบึงกาฬ', sub: 'จากปากน้ำสงคราม แล้วโอนขึ้นหนองคาย'},
      callouts: [{label: 'ที่ว่าการอำเภอ', dx: 130, dy: -160, p: [-1.6, 1.6, -3.2], t0: 13.2, t1: 14.4}],
      camera: [MO_IN, MO_END],
    },
    {
      // the ferry and the market at the pier; the district is renamed Bueng Kan (2482, not held)
      id: 'trade',
      kind: 'trade',
      t: [14.5, 20.0],
      year: [1919.7, 1955],
      caption: {t0: 14.6, title: 'เรือข้ามฟากไปปากซัน', sub: 'ค้าขายสองฝั่งโขง อำเภอได้ชื่อบึงกาฬ'},
      callouts: [{label: 'ฝั่งปากซัน (ลาว)', dx: -120, dy: -150, p: [LAO_PIER[0], 1.0, LAO_PIER[1] - 1.6], t0: 16.4, t1: 19.2}],
      camera: [TR_IN, TR_END],
    },
    {
      // the province's first rubber: seed a monk brought back from Phatthalung, planted at So Phisai (~2503, one source)
      id: 'rubber',
      kind: 'arrive',
      t: [20.0, 25.5],
      year: [1956, 1964],
      caption: {t0: 20.1, title: 'ยางต้นแรกของบึงกาฬ', sub: 'เมล็ดจากพัทลุง ปลูกที่โซ่พิสัย'},
      callouts: [{label: 'ยางต้นแรก', dx: 120, dy: -150, p: [FIRST_RUBBER[0], 1.4, FIRST_RUBBER[1]], t0: 22.6, t1: 24.8}],
      camera: [RU_IN, RU_END],
    },
    {
      // the villagers of Na Kham Khaen build the wooden walkway round Phu Tok for Phra Ajahn Juan Kulachettho (2512, not held);
      // the cover's walkway comes back (callback)
      id: 'phutok',
      kind: 'build',
      t: [25.5, 32.0],
      year: [1965, 1973],
      caption: {t0: 25.6, title: 'สร้างสะพานไม้รอบภูทอก', sub: 'ชาวบ้านกับพระอาจารย์จวน กุลเชฏโฐ'},
      callouts: [{label: 'ภูทอก', dx: -130, dy: -160, p: [PHU_TOK[0], 22, PHU_TOK[1]], t0: 29.4, t1: 31.8}],
      camera: [PT_IN, PT_END],
    },
    {
      // the grow shot: rubber gardens spread over the land, the town fills along the river and the roads
      id: 'grow',
      kind: 'grow',
      t: [32.0, 39.5],
      year: [1974, 2010.5],
      caption: {t0: 32.1, title: 'ยางพาราเต็มแผ่นดิน', sub: 'แหล่งปลูกยางใหญ่ของภาคอีสาน'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'สวนยางพารา', dx: 120, dy: -150, p: [-34, 1.2, 9], t0: 36.0, t1: 39.2}],
      camera: [GR_IN, GR_END],
    },
    {
      // 23 Mar 2554: the province of Bueng Kan is set up, the newest in Thailand; the town parades to the clock tower
      id: 'province',
      kind: 'celebrate',
      t: [39.5, 45.5],
      year: {hold: 2011},
      caption: {t0: 39.6, title: 'จังหวัดน้องใหม่ล่าสุด', sub: 'ตั้งจังหวัดบึงกาฬ 23 มี.ค. 2554'},
      callouts: [{label: 'หอนาฬิกา', dx: 120, dy: -160, p: [CLOCK[0], 1.6, CLOCK[1]], t0: 42.6, t1: 45.2}],
      camera: [PR_IN, PR_END],
    },
    {
      // Dec 2568: the 5th Thai-Lao Friendship Bridge (Bueng Kan - Bolikhamxai) opens; the spans meet and the cars cross
      id: 'bridge',
      kind: 'build',
      t: [45.5, 54.6],
      year: {hold: 2025},
      caption: {t0: 45.6, t1: 54.4, title: 'สะพานมิตรภาพแห่งที่ 5', sub: 'ไทย–ลาว บึงกาฬ–บอลิคำไซ เปิด ธ.ค. 2568'},
      callouts: [{label: 'สะพานมิตรภาพ 5', dx: -120, dy: -160, p: [BMID[0], 1.4, BMID[1]], t0: 49.6, t1: 54.2}],
      camera: [BR_IN, BR_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
export {LANDING, PIER};
