// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/phichit.md, cloud's call under the owner's delegation, 30 Nov 2569): hero / oldcity / raft
// / thaluang / shift / move / rail / grow / statue / today. Held years: 2388 (Wat Tha Luang founded) and 2450 (the northern
// line and Phichit station open, 24 Jan 2450 in the old count = Jan 1908); the counter lands on 2569. The founding by Phraya
// Khotabong ("1601", legend), Luang Pho Phet's journeys (no year), the Nan's change of course and the move (reign of Rama V,
// 2424 only in snippets), the municipality (2479/2512) and the statue (year not found) are named in no sub with a year.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {COVER_AT, MAHATHAT, OLD_CITY_C, STATION, STATUE, WAT_THA_LUANG} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the carved crocodile on the whole tile, from the south-south-east, the lake below it and both rivers in view
const C0: Key = [0, COVER_AT[0] + 3, 3, COVER_AT[1] + 11, 330, 12, 36, 30];
const C1: Key = [2.8, COVER_AT[0] + 3, 3, COVER_AT[1] + 11, 300, 8, 36, 30];
// oldcity: down to the old city on the old Nan, the moat being dug round it, from the south-east
const OC_IN: Key = [4.6, OLD_CITY_C[0] + 0.5, 1, OLD_CITY_C[1] + 1.0, 40, 32, 42, 30];
const OC_END: Key = [8.4, OLD_CITY_C[0], 1, OLD_CITY_C[1] + 0.5, 34, 48, 42, 30];
// raft: the barge comes down the old Nan to the old city's landing, from the east
const RA_IN: Key = [9.4, -55.6, 1, 17.0, 34, 72, 47, 30];
const RA_END: Key = [13.4, -54.4, 1, 23.0, 30, 96, 47, 30];
// thaluang: the small monastery on the eastern channel's bank, from the south-south-west
const TL_IN: Key = [16.4, WAT_THA_LUANG[0] - 0.5, 1, WAT_THA_LUANG[1] - 0.5, 32, -12, 41, 30];
const TL_END: Key = [19.4, WAT_THA_LUANG[0], 1, WAT_THA_LUANG[1] - 0.8, 27, 4, 41, 30];
// shift: first the Nan above the town, its narrow channel opening to full width, then a glide west to the old Nan's east
// loop shrinking to a stream with sand bars
const SH_IN: Key = [20.9, -12.0, 1, -17.0, 46, 10, 44, 30];
const SH_MID: Key = [22.8, -11.8, 1, -14.5, 42, 16, 44, 30];
const SH_END: Key = [25.4, -31.5, 1, -5.5, 40, 26, 44, 30];
// move: the carts and boats reach Tha Luang, houses go up round the temple; from the south-west
const MO_IN: Key = [27.4, -5.0, 1, 2.0, 44, -24, 41, 30];
const MO_END: Key = [31.8, -2.5, 1, 1.8, 36, -10, 41, 30];
// rail: from the town across the river to the station; the train comes down the north-east bank toward us
const RL_IN: Key = [33.0, STATION[0] - 1.5, 1, STATION[1] - 3.0, 44, -14, 38, 30];
const RL_END: Key = [37.8, STATION[0], 1, STATION[1] + 0.5, 36, -4, 38, 30];
// grow: the whole town from the south, spreading between the Nan and the lake, swinging east
const GR_IN: Key = [39.4, -8, 1, 4, 170, 6, 40, 30];
const GR_END: Key = [45.6, -6, 1, 6, 195, 30, 40, 30];
// statue: the park at the lake's north-east corner, from the east; the lake behind
const ST_IN: Key = [47.0, STATUE[0] - 1.0, 1, STATUE[1], 36, 70, 36, 30];
const ST_END: Key = [54.0, STATUE[0] - 1.0, 1, STATUE[1] + 0.3, 29, 92, 35, 30];
// the landing: the whole tile again at the cover's distance, now a town on the Nan
const END: Key = [56.4, COVER_AT[0] + 3, 3, COVER_AT[1] + 11, 330, 12, 36, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1299,
  after: 2026,
  camera: [
    ...between(C1, OC_IN, 4),
    ...between(OC_END, RA_IN, 3),
    ...between(RA_END, TL_IN, 4, 0.2),
    ...between(TL_END, SH_IN, 4),
    ...between(SH_END, MO_IN, 4),
    ...between(MO_END, RL_IN, 3),
    ...between(RL_END, GR_IN, 4),
    ...between(GR_END, ST_IN, 4, 0.1),
    ...between(ST_END, END, 4),
    END,
    [60, COVER_AT[0] + 3, 3, COVER_AT[1] + 11, 345, 18, 36, 30],
  ],
  beats: [
    {
      // the cover (A1): Chalawan carved from a teak log, half cut at frame 0, alive by 2.6 s. No counter under the title.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1299, 1300],
      camera: [C0, C1],
    },
    {
      // the old city on the old Nan: Sukhothai era by its chedi; its founding by Phraya Khotabong is legend ("1601")
      id: 'oldcity',
      kind: 'build',
      t: [3.0, 8.6],
      year: [1300, 1420],
      caption: {t0: 3.2, title: 'เมืองเก่าริมน่านสายเดิม', sub: 'ตำนานว่าพระยาโคตรบองสร้างเมือง'},
      era: 'สุโขทัย',
      callouts: [{label: 'วัดมหาธาตุ', dx: 120, dy: -150, p: [MAHATHAT[0], 2.4, MAHATHAT[1]], t0: 6.4, t1: 8.4}],
      camera: [OC_IN, OC_END],
    },
    {
      // Luang Pho Phet comes to Wat Nakhon Chum in the old city (Ayutthaya era, no year)
      id: 'raft',
      kind: 'procession',
      t: [8.6, 14.6],
      year: [1421, 1700],
      caption: {t0: 8.7, title: 'แห่หลวงพ่อเพชรเข้าเมือง', sub: 'พระเชียงแสนจากเหนือ มาอยู่วัดนครชุม'},
      era: 'อยุธยา',
      camera: [RA_IN, RA_END],
    },
    {
      // 2388: Wat Tha Luang founded as a small monastery at Ban Tha Luang, before the town moved there
      id: 'thaluang',
      kind: 'build',
      t: [14.6, 20.2],
      year: {hold: 1845},
      caption: {t0: 14.7, title: 'ตั้งวัดท่าหลวง', sub: 'สำนักสงฆ์เล็กริมน้ำ บ้านท่าหลวง'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'วัดท่าหลวง', dx: -120, dy: -150, p: [WAT_THA_LUANG[0], 1.2, WAT_THA_LUANG[1]], t0: 17.2, t1: 19.4}],
      camera: [TL_IN, TL_END],
    },
    {
      // reign of Rama V: the Nan takes the eastern channel; the old Nan in front of the old city silts up (no year)
      id: 'shift',
      kind: 'disaster',
      t: [20.2, 26.0],
      year: [1870, 1890],
      caption: {t0: 20.3, title: 'แม่น้ำน่านเปลี่ยนทางเดิน', sub: 'น่านสายเดิมตื้นเขิน สมัย ร.5'},
      camera: [SH_IN, ...between(SH_MID, SH_END, 3, 0.3)],
    },
    {
      // the town follows the water to Tha Luang; Luang Pho Phet comes to Wat Tha Luang (Rama V era, no year)
      id: 'move',
      kind: 'procession',
      t: [26.0, 32.0],
      year: [1891, 1906],
      caption: {t0: 26.1, title: 'ย้ายเมืองตามน้ำมาท่าหลวง', sub: 'หลวงพ่อเพชรตามมาอยู่วัดท่าหลวง'},
      camera: [MO_IN, MO_END],
    },
    {
      // 24 Jan 2450 (old count; Jan 1908): the northern line Pak Nam Pho-Phitsanulok opens with Phichit station
      id: 'rail',
      kind: 'arrive',
      t: [32.0, 38.0],
      year: {hold: 1907},
      caption: {t0: 32.1, title: 'รถไฟสายเหนือถึงพิจิตร', sub: 'สถานีอยู่ฝั่งตรงข้ามตัวเมือง'},
      callouts: [{label: 'สถานีรถไฟพิจิตร', dx: 120, dy: -150, p: [STATION[0], 1.2, STATION[1]], t0: 35.4, t1: 37.8}],
      camera: [RL_IN, RL_END],
    },
    {
      // the grow shot: the municipality 1.88 km2 (2479) to 12 km2 (2512); the town fills the Nan's west bank
      id: 'grow',
      kind: 'grow',
      t: [38.0, 46.0],
      year: [1908, 2016],
      caption: {t0: 38.1, title: 'เมืองโตเต็มฝั่งแม่น้ำน่าน', sub: 'เทศบาลขยายจาก 1.9 เป็น 12 ตร.กม.'},
      era: 'ปัจจุบัน',
      camera: [GR_IN, GR_END],
    },
    {
      // the payoff: the park at Bueng Si Fai and the Chalawan statue (38 x 6 x 5 m; year not found) with the crowds
      id: 'statue',
      kind: 'celebrate',
      t: [46.0, 54.4],
      year: [2017, 2025.5],
      caption: {t0: 46.1, t1: 53.8, title: 'พญาชาละวันริมบึงสีไฟ', sub: 'รูปปั้นจระเข้ยาว 38 เมตร'},
      callouts: [{label: 'พญาชาละวัน', dx: -130, dy: -160, p: [STATUE[0], 1.6, STATUE[1]], t0: 48.6, t1: 53.6}],
      camera: [ST_IN, ST_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
