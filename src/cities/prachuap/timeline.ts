// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/prachuap.md; the owner delegated the pick, 30 Nov 2569): hero / eclipse / kolak / rail /
// manao / relics / grow / science / today. Held years: 2411 (the eclipse at หว้ากอ, 18 Aug), 2457 (the Southern Line
// reaches Prachuap, 1 Jun), 2484 (the Japanese landing, 8 Dec), 2501 (the relics on เขาช่องกระจก, 12 Jun); the counter lands
// on 2569. The move to อ่าวเกาะหลัก (2441, one source), the naming of 2398 (which town is disputed) and the renaming of 2458
// are named in no caption with a year: the counter does not hold them.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CHONG_KRACHOK, FISH_PIER, MANAO_BEACH, MEMORIAL, SCOPE_AT, STATION, WAKO} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the telescope on the whole tile from the south, the bay and its sun to the right
export const COVER_AZ = 12;
export const COVER_EL = 36;
const C0: Key = [0, SCOPE_AT[0] + 14, 7, SCOPE_AT[1] - 2, 300, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, SCOPE_AT[0] + 13, 6, SCOPE_AT[1] - 1, 268, COVER_AZ + 4, COVER_EL - 1, 30];
// the eclipse: the camp at หว้ากอ from the sea (south-east), the King's boat coming in to the beach
const EC_IN: Key = [4.6, WAKO[0] + 0.8, 1, WAKO[1] + 0.2, 34, 52, 41, 30];
const EC_END: Key = [9.0, WAKO[0] + 0.4, 1.4, WAKO[1] - 0.2, 28, 34, 40, 30];
// the move to อ่าวเกาะหลัก: the beach in front of the town from over the bay (east)
const KO_IN: Key = [10.6, 1.0, 1, 1.8, 36, 112, 41, 30];
const KO_END: Key = [15.2, 0.4, 1, 1.4, 30, 96, 41, 30];
// the railway: the line down from the north to the station, seen from the south-west
const RA_IN: Key = [16.8, -5.0, 1, -4.0, 44, -24, 41, 30];
const RA_END: Key = [21.6, STATION[0], 1, STATION[1] - 1.2, 34, -12, 41, 30];
// อ่าวมะนาว: the bay from the south, the airfield behind the landing beach
const MA_IN: Key = [23.4, MANAO_BEACH[0] + 2.0, 1, MANAO_BEACH[1] + 0.8, 52, 8, 41, 30];
const MA_END: Key = [28.0, MANAO_BEACH[0] + 1.0, 1, MANAO_BEACH[1] - 0.6, 42, 22, 41, 30];
// the relics: the procession up เขาช่องกระจก to the chedi on its crown, from over the bay (south-east)
const RE_IN: Key = [29.8, CHONG_KRACHOK[0] - 0.4, 1.0, CHONG_KRACHOK[1] + 0.8, 30, 128, 41, 30];
const RE_END: Key = [34.4, CHONG_KRACHOK[0], 1.2, CHONG_KRACHOK[1] + 0.2, 24, 150, 41, 30];
// the grow shot: the whole town along the bay, swinging from the south to the south-east
const GR_IN: Key = [36.4, 0, 1, 8, 175, 6, 37, 30];
const GR_END: Key = [43.0, 2, 1, 6, 200, 36, 37, 30];
// the payoff: Science Day at หว้ากอ, the telescope back on the shore, from the sea (east-south-east)
const SC_IN: Key = [44.6, WAKO[0] + 0.6, 1.2, WAKO[1] - 0.4, 34, 64, 38, 30];
const SC_END: Key = [54.0, WAKO[0] + 0.2, 1.6, WAKO[1] - 0.8, 28, 40, 36, 30];
// the landing: the whole tile again at the cover's distance, now a town along the bay
const END: Key = [56.4, SCOPE_AT[0] + 13, 6, SCOPE_AT[1] - 1, 300, COVER_AZ, COVER_EL, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1866,
  after: 2026,
  camera: [
    ...between(C1, EC_IN, 4),
    ...between(EC_END, KO_IN, 3),
    ...between(KO_END, RA_IN, 3),
    ...between(RA_END, MA_IN, 3),
    ...between(MA_END, RE_IN, 3),
    ...between(RE_END, GR_IN, 3, 0.1),
    ...between(GR_END, SC_IN, 4, 0.1),
    ...between(SC_END, END, 4),
    END,
    [60, SCOPE_AT[0] + 13, 6, SCOPE_AT[1] - 1, 310, COVER_AZ + 6, COVER_EL, 30],
  ],
  beats: [
    {
      // the cover: Rama IV's telescope at legend scale, put together by hand and aimed at the sun over the bay; the moon
      // covers the sun. No counter and no year under the title.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1866, 1867.4],
      camera: [C0, C1],
    },
    {
      // 18 Aug 2411: Rama IV comes by sea to the camp at หว้ากอ and sees the total eclipse he calculated two years before,
      // with Sir Harry Ord and the French party (Stephan, Rayet)
      id: 'eclipse',
      kind: 'procession',
      t: [3.0, 9.4],
      year: {hold: 1868},
      caption: {t0: 3.2, title: 'ร.4 ทอดพระเนตรสุริยุปราคา', sub: 'ทรงคำนวณไว้ล่วงหน้า 2 ปี ที่หว้ากอ'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'ค่ายหลวงหว้ากอ', dx: -120, dy: -150, p: [WAKO[0], 1.2, WAKO[1]], t0: 6.6, t1: 9.2}],
      camera: [EC_IN, EC_END],
    },
    {
      // the seat moves down to อ่าวเกาะหลัก, today's town (2441, one source: no year on screen)
      id: 'kolak',
      kind: 'arrive',
      t: [9.7, 15.6],
      year: [1869, 1898.6],
      caption: {t0: 9.8, title: 'ย้ายเมืองมาตั้งที่อ่าวเกาะหลัก', sub: 'ที่ว่าการเมืองลงมาอยู่ริมอ่าวประจวบ'},
      camera: [KO_IN, KO_END],
    },
    {
      // 1 Jun 2457: the Southern Line reaches Prachuap; the station is the terminus. The next year (22 Aug 2458) เมืองปราณบุรี
      // is renamed เมืองประจวบคีรีขันธ์ (named without its year)
      id: 'rail',
      kind: 'build',
      t: [15.9, 22.0],
      year: {hold: 1914},
      caption: {t0: 16.0, title: 'รถไฟสายใต้มาถึงประจวบ', sub: 'ปีต่อมา เมืองปราณบุรีเปลี่ยนชื่อเป็นประจวบคีรีขันธ์'},
      callouts: [{label: 'สถานีประจวบฯ', dx: 120, dy: -150, p: [STATION[0], 1.0, STATION[1]], t0: 19.4, t1: 21.8}],
      camera: [RA_IN, RA_END],
    },
    {
      // 8 Dec 2484: the Japanese land at อ่าวมะนาว; the airmen of กองบินน้อยที่ 5 stand to (shown as the landing and the line
      // of airmen only: §3.6a)
      id: 'manao',
      kind: 'fight',
      t: [22.3, 28.6],
      year: {hold: 1941},
      caption: {t0: 22.4, title: 'ญี่ปุ่นยกพลขึ้นบกที่อ่าวมะนาว', sub: 'ทหารอากาศกองบินน้อยที่ 5 ยืนหยัดต้านไว้'},
      era: 'สงครามโลกครั้งที่ 2',
      callouts: [{label: 'กองบินน้อยที่ 5', dx: -120, dy: -150, p: [MEMORIAL[0] - 4, 1.0, MEMORIAL[1]], t0: 25.6, t1: 28.4}],
      camera: [MA_IN, MA_END],
    },
    {
      // 12 Jun 2501: Rama IX enshrines the relics in the chedi on the crown of เขาช่องกระจก
      id: 'relics',
      kind: 'procession',
      t: [28.9, 35.2],
      year: {hold: 1958},
      caption: {t0: 29.0, title: 'พระธาตุบนยอดเขาช่องกระจก', sub: 'ร.9 เสด็จฯ บรรจุพระบรมสารีริกธาตุ'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'วัดธรรมิการาม', dx: 120, dy: -150, p: [CHONG_KRACHOK[0], 1.8, CHONG_KRACHOK[1]], t0: 32.4, t1: 35.0}],
      camera: [RE_IN, RE_END],
    },
    {
      // the grow shot: the town fills the strip between the railway and the bay and spreads west to ทล.4
      id: 'grow',
      kind: 'grow',
      t: [35.5, 43.6],
      year: [1959, 2016],
      caption: {t0: 35.6, title: 'เมืองโตเลียบอ่าวประจวบ', sub: 'ใกล้จุดที่ไทยแคบที่สุด จากทะเลถึงชายแดนราว 12 กม.'},
      callouts: [{label: 'สะพานปลา', dx: 120, dy: -150, p: [FISH_PIER[0] + 1.6, 0.6, FISH_PIER[1]], t0: 40.4, t1: 43.2}],
      camera: [GR_IN, GR_END],
    },
    {
      // the payoff: National Science Day (18 Aug) at the science park on the camp's site; the cover's telescope stands on
      // the shore again and the sun goes black over it
      id: 'science',
      kind: 'celebrate',
      t: [43.9, 54.4],
      year: [2017, 2025.5],
      caption: {t0: 44.0, t1: 53.8, title: 'วันวิทยาศาสตร์ที่หว้ากอ', sub: '18 สิงหาฯ ระลึกถึงพระบิดาแห่งวิทยาศาสตร์ไทย'},
      callouts: [{label: 'กล้องของ ร.4', dx: 130, dy: -160, p: [WAKO[0] + 0.6, 3.0, WAKO[1] - 1.4], t0: 46.8, t1: 53.6}],
      camera: [SC_IN, SC_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
