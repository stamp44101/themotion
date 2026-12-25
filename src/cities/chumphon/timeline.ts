// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline table (docs/briefs/chumphon.md; the owner delegated the pick, 24 Dec 2569): hero / muster / war / town / rail /
// prince / landing / grow / trade / payoff / today. Held years: 2328 (the Nine Armies' War), 2459 (the Southern Line joined
// at Chumphon), 2466 (the prince dies at หาดทรายรี, 19 May), 2484 (8 Dec, the landing and สะพานท่านางสังข์); the counter
// lands on 2569. Every other year moves and reads ราว (index.ts): the name's origin, the town on the Tha Taphao and the
// monthon (named in a sub without being held), the ship's arrival on the beach and the shrine are never held.
import {between, glide, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CAMP, MONUMENT, PAKNAM, SHIP, SHRINE, STATION} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the whole tile from the east-south-east over the gulf, the giant ship steaming south in front of หาดทรายรี
export const COVER_AZ = 62;
export const COVER_EL = 36;
const C0: Key = [0, 50, 2, 17, 306, COVER_AZ - 1, COVER_EL, 30];
const C1: Key = [2.6, 50, 2, 17, 300, COVER_AZ - 4, COVER_EL, 30];
// muster: the camp on the bank west of the town site, from the south-east
const MU_IN: Key = [4.6, CAMP[0] + 1.6, 0.6, CAMP[1] - 1.0, 24, 24, 42, 30];
const MU_END: Key = [8.4, CAMP[0] + 1.2, 0.6, CAMP[1] - 0.6, 22, 10, 42, 30];
// war: the field between the river landing and the west, from the south
const WA_IN: Key = [9.6, -2.8, 0.6, 0.8, 28, 10, 40, 30];
const WA_MID: Key = [12.2, -11.0, 0.6, -5.6, 34, -8, 40, 30];
const WA_END: Key = [14.0, -11.2, 0.6, -5.9, 32, -16, 40, 30];
// town: the town filling between the river and where the railway will run, medium-wide from the south
const TO_IN: Key = [15.0, -0.8, 0.6, -6.0, 34, 4, 40, 30];
const TO_END: Key = [19.0, -0.4, 0.6, -2.8, 31, 20, 40, 30];
// rail: the line laid in across the frame from the south-east, the station in the middle
const RA_IN: Key = [20.6, STATION[0] + 1.0, 0.6, STATION[1] + 0.8, 50, 40, 40, 30];
const RA_END: Key = [24.4, STATION[0] + 0.4, 0.6, STATION[1] + 0.4, 36, 48, 40, 30];
// the prince: the beach at หาดทรายรี from the sea (east), the launch coming in
const PR_IN: Key = [26.6, SHRINE[0] + 0.8, 0.8, SHRINE[1] + 1.4, 26, 74, 38, 30];
const PR_END: Key = [30.0, SHRINE[0] + 0.3, 0.8, SHRINE[1] + 0.8, 22, 62, 38, 30];
// the landing: สะพานท่านางสังข์ from the north-east, the column coming up the road from the south
const LA_IN: Key = [32.0, MONUMENT[0] + 1.2, 0.6, MONUMENT[1] + 2.2, 26, 64, 40, 30];
const LA_END: Key = [35.6, MONUMENT[0] + 0.8, 0.6, MONUMENT[1] + 1.8, 22, 52, 40, 30];
// the grow shot: the whole town, the river and the railway, swinging from the south to the south-east
const GR_IN: Key = [37.6, 6, 0.6, -2, 170, 14, 38, 30];
const GR_END: Key = [43.0, 10, 0.6, 2, 196, 40, 38, 30];
// trade: the mouth at ปากน้ำ from the south, boats coming in and the ferry heading out east
const TR_IN: Key = [45.0, PAKNAM[0] + 0.2, 0.6, PAKNAM[1] - 1.4, 28, 8, 38, 30];
const TR_END: Key = [47.4, PAKNAM[0] - 0.2, 0.6, PAKNAM[1] - 1.2, 26, 22, 38, 30];
// the payoff: the shrine, the crowd and the ship on the sand, from the land (west) with the gulf behind
// the payoff opens from the sea side (the camera over the gulf, east), then swings round the shrine by the south to the
// land side as dusk falls, and comes down close and low: the shrine and the beached ship fill the lower half, the squid
// boats' lights strung along the horizon behind them (lead review v1)
const PA_IN: Key = [49.4, SHIP[0] + 0.4, 0.8, SHIP[1] - 1.4, 27, 104, 34, 30];
const END: Key = [57.6, SHIP[0] + 0.7, 1.6, SHIP[1] - 1.5, 17, -74, 16, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1755,
  after: 2026,
  camera: [
    ...between(C1, MU_IN, 6),
    ...between(MU_END, WA_IN, 4),
    ...between(WA_END, TO_IN, 4),
    ...between(TO_END, RA_IN, 4),
    ...between(RA_END, PR_IN, 8, 0.6),
    ...between(PR_END, LA_IN, 6, 0.4),
    ...between(LA_END, GR_IN, 6, 0.1),
    ...between(GR_END, TR_IN, 6),
    ...between(TR_END, PA_IN, 6, 0.3),
    [60, SHIP[0] + 0.7, 1.6, SHIP[1] - 1.5, 16.2, -79, 16, 30],
  ],
  beats: [
    {
      // the cover: ร.ล.ชุมพร at legend scale steaming south down the gulf; no counter under the title
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1755, 1756],
      camera: [C0, C1],
    },
    {
      // ชุมนุมพล: soldiers and elephants come into a camp on the Tha Taphao (the name's origin is disputed: เชื่อกันว่า)
      id: 'muster',
      kind: 'procession',
      t: [3.0, 8.8],
      year: [1757, 1777],
      caption: {t0: 3.2, title: 'ชุมนุมพลริมน้ำท่าตะเภา', sub: 'เชื่อกันว่าเป็นที่มาของชื่อ ชุมพร'},
      era: 'อยุธยา – ธนบุรี',
      callouts: [{label: 'แม่น้ำท่าตะเภา', dx: -120, dy: -150, p: [-6.1, 0.2, -11.0], t0: 5.6, t1: 8.4}],
      camera: [MU_IN, MU_END],
    },
    {
      // 2328, the Nine Armies' War: the Burmese come down from the west; the Wang Na's army comes by water and forms up;
      // the Burmese turn back (armies meeting, no fire: §3.6a)
      id: 'war',
      kind: 'fight',
      t: [9.0, 14.4],
      year: {hold: 1785},
      caption: {t0: 9.1, title: 'ศึกพม่าถึงชุมพร', sub: 'สงครามเก้าทัพ ทัพวังหน้ามาทางเรือ ขับพม่าถอยไป'},
      era: 'รัตนโกสินทร์',
      camera: [WA_IN, ...glide(WA_IN, WA_MID, 5), WA_END],
    },
    {
      // the town on the Tha Taphao fills (the move to this site has no year; the monthon of 2439 in the sub)
      id: 'town',
      kind: 'arrive',
      t: [14.6, 19.6],
      year: [1800, 1912],
      caption: {t0: 14.7, title: 'เมืองใหม่ริมน้ำท่าตะเภา', sub: 'ต่อมาเป็นที่ว่าการมณฑลชุมพร'},
      camera: [TO_IN, TO_END],
    },
    {
      // 2459: the Southern Line, built from north and south, is joined at Chumphon; the first through train pulls in
      id: 'rail',
      kind: 'build',
      t: [19.8, 25.0],
      year: {hold: 1916},
      caption: {t0: 19.9, title: 'รถไฟสายใต้บรรจบกัน', sub: 'รางจากเหนือและใต้มาต่อกันที่ชุมพร'},
      callouts: [{label: 'สถานีชุมพร', dx: -120, dy: -150, p: [STATION[0], 0.8, STATION[1]], t0: 22.2, t1: 24.8}],
      camera: [RA_IN, RA_END],
    },
    {
      // 19 May 2466: Krom Luang Chumphon comes to rest at หาดทรายรี and dies there; the flag comes down to half-mast
      id: 'prince',
      kind: 'arrive',
      t: [25.2, 30.4],
      year: {hold: 1923},
      caption: {t0: 25.3, title: 'เสด็จเตี่ยที่หาดทรายรี', sub: 'สิ้นพระชนม์ที่นี่ 19 พ.ค. 2466'},
      callouts: [{label: 'หาดทรายรี', dx: -120, dy: -150, p: [SHRINE[0], 0.6, SHRINE[1]], t0: 27.4, t1: 30.2}],
      camera: [PR_IN, PR_END],
    },
    {
      // 8 Dec 2484: the Japanese land on the coast and march up ทล.4001; the cadets of หน่วยฝึกที่ 52 hold สะพานท่านางสังข์
      // until the ceasefire (the column, the line of cadets and a white flag only: §3.6a)
      id: 'landing',
      kind: 'fight',
      t: [30.6, 36.0],
      year: {hold: 1941},
      caption: {t0: 30.7, title: 'ยุวชนทหารรักษาสะพาน', sub: '8 ธ.ค. 2484 ญี่ปุ่นขึ้นบก สู้กันที่สะพานท่านางสังข์'},
      era: 'สงครามโลกครั้งที่ 2',
      callouts: [{label: 'สะพานท่านางสังข์', dx: -130, dy: -150, p: [MONUMENT[0] + 0.8, 0.5, MONUMENT[1] + 1.3], t0: 33.0, t1: 35.8}],
      camera: [LA_IN, LA_END],
    },
    {
      // the grow shot: the town spreads along the river, the railway and the roads south
      id: 'grow',
      kind: 'grow',
      t: [36.2, 43.4],
      year: [1942, 2012],
      caption: {t0: 36.3, title: 'เมืองโต ประตูสู่ภาคใต้', sub: 'ถนนและรางรถไฟลงใต้ทุกสายผ่านชุมพร'},
      era: 'ปัจจุบัน',
      camera: [GR_IN, GR_END],
    },
    {
      // ปากน้ำชุมพร: the fishing fleet comes in; a ferry leaves for เกาะเต่า (Surat Thani, off the tile on its real bearing)
      id: 'trade',
      kind: 'trade',
      t: [43.6, 47.8],
      year: [2013, 2019],
      caption: {t0: 43.7, title: 'ปากน้ำชุมพร ท่าเรือประมง', sub: 'เรือข้ามฟากออกไปเกาะเต่าทุกวัน'},
      camera: [TR_IN, TR_END],
    },
    {
      // the payoff: ศาลเสด็จเตี่ย with the crowd and its firecrackers; the cover's ship on the sand beside it (the callback)
      id: 'payoff',
      kind: 'celebrate',
      t: [48.0, 54.0],
      year: [2020, 2025.5],
      caption: {t0: 48.1, t1: 53.6, title: 'ศาลเสด็จเตี่ย หาดทรายรี', sub: 'ร.ล.ชุมพร ขึ้นฝั่งเป็นอนุสรณ์'},
      callouts: [{label: 'ร.ล.ชุมพร', dx: 130, dy: -160, p: [SHIP[0], 0.6, SHIP[1]], t0: 50.0, t1: 53.8}],
      camera: [PA_IN, ...glide(PA_IN, END, 12)],
    },
    {id: 'today', kind: 'today', t: [54.2, 56.4], year: [2025.6, 2026]},
  ],
});

/** the beats whose year is held to a sourced year (and the landing on today): the counter shows no ราว there */
export const EXACT: [number, number][] = [STORY.at('war'), STORY.at('rail'), STORY.at('prince'), STORY.at('landing'), [STORY.at('today')[0], 60]];

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
