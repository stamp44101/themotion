// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/trat.md; the owner delegated the pick, 22 Dec 2569): hero / taksin / port / french /
// handover / battle / park / grow / ferry / beach / today. Held years: 2447 (22 ม.ค. 2447 by the modern count, the French
// take Trat), 2450 (the handover at Trat, 6 ก.ค. 2450), 2484 (the naval battle off เกาะช้าง, 17 ม.ค. 2484) and 2525 (Mu Ko
// Chang national park). Taksin at ปากน้ำตราด (ราว 2310, a chronicle's account; its caption ends before the counter passes
// 2311), the canal port, the town's growth and the ferries (periods) name no year the counter holds.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {BATTLE, BEACH, FALLS, FLAG, HALL, JUNKS_AT, LANDING, MARKET, MOUTH, TAN_MAYOM, coastX} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant elephant wading the bay toward เกาะช้าง, the whole tile from the south (the town top right)
export const COVER_AZ = 10;
export const COVER_EL = 36;
const CT: [number, number] = [-24, 42];
const C0: Key = [0, CT[0], 6, CT[1], 345, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, CT[0] - 1, 6, CT[1] + 2, 318, COVER_AZ + 4, COVER_EL - 1, 30];
// ราว 2310: Taksin's boats come down แม่น้ำตราด to the junks in the estuary, seen from the south-west
const TK_IN: Key = [4.4, MOUTH[0] + 0.2, 0.6, MOUTH[1] + 1.6, 30, -24, 40, 30];
const TK_END: Key = [8.8, JUNKS_AT[0] - 0.4, 0.6, JUNKS_AT[1] - 0.8, 27, -8, 40, 30];
// the canal port: boats and shophouses on คลองบางพระ, seen from the south-east
const PT_IN: Key = [10.6, MARKET[0] + 1.2, 0.6, MARKET[1] + 2.0, 18, 30, 42, 30];
const PT_END: Key = [15.2, MARKET[0] + 0.6, 0.6, MARKET[1] + 1.4, 14, 44, 42, 30];
// 2447: the French land at the canal landing and march to the hall, seen from the south-west
const FR_IN: Key = [16.8, LANDING[0] - 0.2, 0.6, LANDING[1] + 0.5, 16, 48, 42, 30];
const FR_END: Key = [21.2, HALL[0] + 1.1, 0.8, HALL[1] - 0.1, 13, 60, 41, 30];
// 2450: the handover at the hall, the tricolour down and the elephant flag up, seen from the south-east
const HD_IN: Key = [22.8, FLAG[0] - 0.2, 0.8, FLAG[1] + 0.2, 14, 22, 40, 30];
const HD_END: Key = [26.9, FLAG[0] - 0.4, 1.0, FLAG[1], 11, 36, 38, 30];
// 2484: the fleets meet off เกาะช้าง's south-east headland, seen from the open sea in the east (the island behind them)
const BT_IN: Key = [29.8, BATTLE[0] - 0.8, 0.6, BATTLE[1] + 0.3, 30, 158, 40, 30];
const BT_END: Key = [33.8, BATTLE[0] - 0.6, 1.0, BATTLE[1] + 0.4, 34, 172, 38, 30];
// 2525: the national park, visitors land at ธารมะยม and walk up to the falls, seen from the east
const PK_IN: Key = [35.6, TAN_MAYOM[0] - 1.5, 0.8, TAN_MAYOM[1] + 0.9, 18, 62, 38, 30];
const PK_END: Key = [39.3, TAN_MAYOM[0] - 2.8, 1.4, TAN_MAYOM[1] + 1.8, 16, 78, 36, 30];
// the grow shot: the town spreading, wide from the south, then west along the road to แหลมงอบ and out over the strait to a
// car ferry crossing to เกาะช้าง
const GR_IN: Key = [41.6, -3, 1, 6, 120, 14, 42, 30];
const GR_MID: Key = [43.8, -11, 1, 9.5, 110, 12, 41, 30];
const FY_IN: Key = [44.8, -21, 1, 13.5, 100, 10, 40.5, 30];
const GR_END: Key = [47.8, -58, 1, 28, 66, 4, 38, 30];
// the payoff: หาดทรายขาว at dusk, the resorts lit, the elephant on the beach, seen from the sea in the west
const BC_IN: Key = [49.4, BEACH[0] + 0.6, 0.8, BEACH[1] + 0.6, 22, -76, 26, 30];
const BC_END: Key = [54.0, BEACH[0] + 0.8, 1.0, BEACH[1] - 0.2, 18, -100, 24, 30];
// the landing: the whole tile again at the cover's distance
// the finale: in close over เกาะช้าง from the south-west, its mountains against the sky and the west coast lit end to end
const END: Key = [56.8, -50, 2, 58, 150, -32, 28, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1750,
  after: 2026,
  camera: [
    ...between(C1, TK_IN, 4),
    ...between(TK_END, PT_IN, 3),
    ...between(PT_END, FR_IN, 3),
    ...between(FR_END, HD_IN, 3),
    ...between(HD_END, BT_IN, 6, 0.8),
    ...between(BT_END, PK_IN, 3, 0.1),
    ...between(PK_END, GR_IN, 4, 0.6),
    ...between(GR_END, BC_IN, 4, 0.3),
    ...between(BC_END, END, 4),
    END,
    [60, -49, 2, 58, 138, -26, 27, 30],
  ],
  beats: [
    {
      // the cover: a giant elephant wades the bay toward เกาะช้าง, the island named for elephants. No caption.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1758, 1761],
      camera: [C0, C1],
    },
    {
      // ราว 2310 (June 1767 Chanthaburi, then Trat): Taksin's boats surround the Chinese junks at ปากน้ำตราด; they fight half a
      // day and the junks are taken for his fleet (the Thonburi chronicle as the Trat museum tells it). No year held.
      id: 'taksin',
      kind: 'fight',
      t: [3.0, 9.2],
      year: [1764, 1771],
      caption: {t0: 3.2, t1: 6.5, title: 'พระเจ้าตากยึดสำเภาจีน', sub: 'ราว พ.ศ. 2310 ที่ปากน้ำตราด ได้เรือมาต่อทัพกู้ชาติ'},
      era: 'ธนบุรี',
      camera: [TK_IN, TK_END],
    },
    {
      // the canal port of the 19th century: the old town on คลองบางพระ, the royal landing, growers paddling in to sell
      id: 'port',
      kind: 'trade',
      t: [9.5, 15.6],
      year: [1830, 1890],
      caption: {t0: 9.6, title: 'ท่าค้าขายคลองบางพระ', sub: 'ชาวสวนพายเรือมาขายของ ท่าเรือหลวงของเมือง'},
      era: 'รัตนโกสินทร์',
      camera: [PT_IN, PT_END],
    },
    {
      // 22 ม.ค. 2447 (22 Jan 1904, silpa-mag): France leaves Chanthaburi and takes Trat instead. 2447 by the modern count
      // (the one the counter uses throughout; 2446 in the documents of the time, when the year began in April): held
      id: 'french',
      kind: 'arrive',
      t: [15.9, 21.6],
      year: {hold: 1904},
      caption: {t0: 16.0, title: 'ฝรั่งเศสยึดเมืองตราด', sub: '22 ม.ค. 2447 ถอนจากจันทบุรี มายึดตราดแทน'},
      camera: [FR_IN, FR_END],
    },
    {
      // 6 ก.ค. 2450: the handover at Trat under the treaty of 23 มี.ค. ร.ศ. 125 (วันตราดรำลึก)
      id: 'handover',
      kind: 'procession',
      t: [21.9, 28.0],
      year: {hold: 1907},
      caption: {t0: 22.0, title: 'ฝรั่งเศสคืนเมืองตราด', sub: '6 ก.ค. 2450 สยามชักธงช้างเผือกขึ้นแทน'},
      callouts: [{label: 'ธงช้างเผือก', dx: 120, dy: -150, p: [FLAG[0], 2.2, FLAG[1]], t0: 24.4, t1: 26.7}],
      camera: [HD_IN, HD_END],
    },
    {
      // 17 ม.ค. 2484: the naval battle off เกาะช้าง (เรือหลวงธนบุรี, ชลบุรี, สงขลา against the French squadron). Shown as the
      // fleets meeting and manoeuvring, never as violence (storyline §3.6a)
      id: 'battle',
      kind: 'fight',
      t: [28.3, 34.2],
      year: {hold: 1941},
      caption: {t0: 28.4, title: 'ยุทธนาวีเกาะช้าง', sub: '17 ม.ค. 2484 ราชนาวีไทยสู้กองเรือฝรั่งเศส'},
      callouts: [{label: 'เกาะช้าง', dx: -120, dy: -150, p: [-28, 0.6, 85.5], t0: 31.0, t1: 34.0}],
      camera: [BT_IN, BT_END],
    },
    {
      // 2525 (1982): หมู่เกาะช้าง becomes a national park; visitors land at ธารมะยม and walk up to the falls
      id: 'park',
      kind: 'discover',
      t: [34.5, 39.6],
      year: {hold: 1982},
      caption: {t0: 34.6, title: 'อุทยานแห่งชาติหมู่เกาะช้าง', sub: 'ป่าดิบชื้น น้ำตก แนวปะการัง รวม 52 เกาะ'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'น้ำตกธารมะยม', dx: -120, dy: -150, p: [FALLS[0], 2.4, FALLS[1]], t0: 37.0, t1: 39.6}],
      camera: [PK_IN, PK_END],
    },
    {
      // the grow shot: the town spreads along its roads among the orchards (no year named)
      id: 'grow',
      kind: 'grow',
      t: [39.9, 44.1],
      year: [1983, 1996],
      caption: {t0: 40.0, title: 'เมืองตราดขยายตัว', sub: 'บ้านเรือนตามถนน รายล้อมด้วยสวนผลไม้'},
      camera: [GR_IN, GR_MID],
    },
    {
      // the car ferries from แหลมงอบ to เกาะช้าง (no year named: a period); the camera follows the strait west to the island
      id: 'ferry',
      kind: 'arrive',
      t: [44.4, 48.5],
      year: [1997, 2012],
      caption: {t0: 44.5, title: 'เรือข้ามฟากสู่เกาะช้าง', sub: 'แพขนานยนต์จากแหลมงอบ พาคนขึ้นเกาะ'},
      camera: [FY_IN, GR_END],
    },
    {
      // the payoff: หาดทรายขาว at dusk, the resorts lit, the visitors, and an elephant on the beach (the cover's giant: the
      // callback)
      id: 'beach',
      kind: 'celebrate',
      t: [48.8, 54.4],
      year: [2013, 2025.5],
      caption: {t0: 48.9, t1: 54.2, title: 'หาดทรายขาว เกาะช้าง', sub: 'เกาะใหญ่อันดับสองของไทย ไฟรีสอร์ตเรียงริมหาด'},
      callouts: [{label: 'ช้างแห่งเกาะช้าง', dx: 120, dy: -160, p: [coastX(61.2) + 0.85, 0.9, 61.2], t0: 50.6, t1: 54.0}],
      camera: [BC_IN, BC_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.8], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
