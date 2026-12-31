// Pure position math for Chumphon's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CAMP, FERRY_PATH, HERO_L, HERO_ROT, HERO_X, HERO_Z, HOUSE, RAIL, SAIRI_BEACH, SHIP, SHRINE, STATION, inSea, riverBetween, RIVER,
} from './places';
import {STORY} from './timeline';

type P = [number, number];
export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const beatK = (id: string, t: number) => {
  const [a, b] = STORY.at(id);
  return (t - a) / (b - a);
};
export const along = (pts: P[], d: number) => {
  let r = Math.max(0, d);
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    if (r <= len) return {x: lerp(ax, bx, r / len), z: lerp(az, bz, r / len), rot: Math.atan2(bx - ax, bz - az)};
    r -= len;
  }
  const [ax, az] = pts[pts.length - 2];
  const [bx, bz] = pts[pts.length - 1];
  return {x: bx, z: bz, rot: Math.atan2(bx - ax, bz - az)};
};
export const lengthOf = (pts: P[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
/** distance along pts of the point on it nearest p */
export const atAlong = (pts: P[], p: P) => {
  let best = 0;
  let bd = Infinity;
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    const u = clamp01(((p[0] - ax) * (bx - ax) + (p[1] - az) * (bz - az)) / (len * len));
    const d = Math.hypot(ax + (bx - ax) * u - p[0], az + (bz - az) * u - p[1]);
    if (d < bd) {
      bd = d;
      best = acc + u * len;
    }
    acc += len;
  }
  return best;
};
/** a figure walking along a path: d is its distance, so the legs swing with it */
const walker = (pts: P[], d: number) => {
  const p = along(pts, Math.max(0, d));
  return {x: p.x, z: p.z, rot: p.rot, step: d * 1.6};
};

// ------------------------------------------------------------------ the cover: ร.ล.ชุมพร at legend scale
/** the giant ship fades out over 1.2 s as the camera leaves the gulf for the camp (CLAUDE.md: never in one frame) */
export const heroK = (t: number) => 1 - smooth((t - 2.6) / 1.2);
/** steaming south down the gulf east of หาดทรายรี, bow to +z */
// it steams slowly bow-first (bow along (sin HERO_ROT, cos HERO_ROT))
export const heroAt = (t: number) => {
  const d = clamp01(t / 3.8) * 2.4;
  return {x: HERO_X + Math.sin(HERO_ROT) * d, z: HERO_Z[0] + Math.cos(HERO_ROT) * d, rot: HERO_ROT};
};
export const HERO_TOP = HERO_L * 0.2;

// ------------------------------------------------------------------ ชุมนุมพล: the muster on the Tha Taphao
/** a column down the east bank from the north, with the elephants, and one in from the east */
const MU_NORTH: P[] = [[0.2, -19.0], [-1.6, -15.6], [-3.0, -12.6], [-4.4, -9.6], [-5.0, -8.4]];
const MU_EAST: P[] = [[3.4, -3.0], [0.8, -4.4], [-1.8, -5.6], [-3.4, -6.2]];
export const MUSTER_N = 12;
export const MUSTER_E = 9;
export const ELEPHANTS = 3;
/** the tents of the camp, east of where the defenders will stand */
export const TENTS: P[] = [[-4.6, -8.4], [-3.6, -7.8], [-4.9, -5.2], [-3.2, -5.0], [-2.6, -6.6], [-5.6, -9.6]];
/** each soldier's place in the camp (loose, a pace apart) */
const campSlot = (j: number): P => [CAMP[0] + 0.6 + (j % 5) * 0.55, CAMP[1] - 1.2 + Math.floor(j / 5) * 0.55];
/** the camp stands from the muster to the end of the war; it fades out as the camera pulls back for the town */
export const campK = (t: number) => (t < STORY.at('muster')[0] ? 0 : 1 - smooth((t - STORY.at('war')[1]) / 1.2));
export const tentK = (j: number, t: number) => (t > STORY.at('muster')[1] ? 1 : smooth((beatK('muster', t) - 0.25 - j * 0.07) / 0.18)) * campK(t);
const MU_N_L = lengthOf(MU_NORTH);
const MU_E_L = lengthOf(MU_EAST);
/** a soldier of column `col` (0 north, 1 east): walks in along the column, then steps to his place in the camp */
export const musterAt = (col: 0 | 1, i: number, t: number) => {
  const k = beatK('muster', t);
  if (k < -0.05 || campK(t) < 0.02) return null;
  const pts = col ? MU_EAST : MU_NORTH;
  const L = col ? MU_E_L : MU_N_L;
  const gap = col ? 0.5 : 0.62;
  const d = smooth((k + 0.22) / 1.1) * (L + (col ? MUSTER_E : MUSTER_N) * gap) - i * gap;
  if (d <= L) return walker(pts, d);
  const end = along(pts, L);
  const slot = campSlot(col ? MUSTER_N + i : i);
  const u = clamp01((d - L) / 1.2);
  return {x: lerp(end.x, slot[0], u), z: lerp(end.z, slot[1], u), rot: u < 1 ? Math.atan2(slot[0] - end.x, slot[1] - end.z) : -Math.PI / 2, step: d * 1.6};
};
/** the elephants walk at the head of the north column and halt at the camp's north edge */
export const elephantAt = (i: number, t: number) => {
  const k = beatK('muster', t);
  if (k < -0.05 || campK(t) < 0.02) return null;
  const d = Math.min(MU_N_L - 0.4 - i * 1.5, smooth((k + 0.2) / 1.0) * (MU_N_L + 2) - i * 1.5 - 1);
  return walker(MU_NORTH, d);
};

// ------------------------------------------------------------------ 2328: the Nine Armies' War
/** the Burmese come in along the plain from the west edge to the far bank of the Tha Taphao, and turn back */
const BURMA_PATH: P[] = [[-30.5, -7.6], [-22, -7.0], [-16.4, -6.2], [-13.0, -6.0]];
/** a second column down the old road from the Kra side, a little south of the first */
const BURMA_PATH_2: P[] = [[-30.5, -3.2], [-22, -4.0], [-16.4, -4.6], [-13.6, -3.8]];
export const BURMA_PATHS = [BURMA_PATH, BURMA_PATH_2];
const BURMA_L = lengthOf(BURMA_PATH);
const BURMA_L2 = lengthOf(BURMA_PATH_2);
/** two strung-out columns of 14, one man a pace and a half behind the next */
export const BURMESE = 28;
export const burmeseAt = (i: number, t: number) => {
  const k = beatK('war', t);
  if (k < -0.05 || k > 1.25) return null;
  const col = i % 2;
  const j = Math.floor(i / 2);
  const path = col ? BURMA_PATH_2 : BURMA_PATH;
  const L = col ? BURMA_L2 : BURMA_L;
  // in over the first half, halted at the river, back west over the last third
  const front = smooth((k + 0.05 - col * 0.06) / 0.65) * L - smooth((k - 0.76) / 0.3) * 4.5;
  const d = front - j * 0.6;
  if (d < 0) return null;
  const p = along(path, d);
  const back = k > 0.76;
  return {x: p.x, z: p.z + (j % 2 ? 0.14 : -0.14), rot: back ? p.rot + Math.PI : p.rot, step: (back ? -1 : 1) * d * 1.6 + t * (back ? 1.6 : 0)};
};
/** four war elephants, two in each column, walking beside a man of the column */
export const BURMA_ELEPHANTS = 4;
export const burmaElephantAt = (i: number, t: number) => {
  const p = burmeseAt(6 + i * 9, t);
  return p ? {...p, z: p.z + (i % 2 ? 0.7 : -0.7)} : null;
};
/** the Wang Na's boats come up the Tha Taphao from below the town to the landing */
const BOAT_PATH: P[] = riverBetween([-3.0, 12.5], [-2.3, -0.1]);
const BOAT_END = atAlong(BOAT_PATH, [-2.02, 0.8]);
/** the Wang Na's war boats, strung out a boat and a half apart up the river from the gulf */
export const WAR_BOATS = 6;
export const warBoatAt = (i: number, t: number) => {
  const k = beatK('war', t);
  if (k < -0.1 || t > STORY.at('war')[1] + 1.2) return null;
  const d = smooth((k + 0.1) / 0.45) * (BOAT_END - i * 1.6);
  return along(BOAT_PATH, Math.max(0, d));
};
/** the Wang Na's men come ashore on the town side and form a line on the near bank, facing the Burmese */
const SHORE_PATH: P[] = [[-1.3, 0.6], [-2.2, -0.9], [-4.2, -2.4], [-6.4, -4.4]];
const SHORE_L = lengthOf(SHORE_PATH);
/** the men off the boats: two ranks of 10 on the near bank */
export const SIAMESE = 20;
const lineSlot = (i: number): P => [-8.2 + (i % 2) * 0.5, -8.0 + (Math.floor(i / 2) / 9) * 4.0];
export const siameseAt = (i: number, t: number) => {
  const k = beatK('war', t);
  if (k < 0.3 || campK(t) < 0.02) return null;
  const d = smooth((k - 0.28) / 0.45) * (SHORE_L + SIAMESE * 0.42) - i * 0.42;
  if (d < 0) return null;
  if (d <= SHORE_L) return walker(SHORE_PATH, d);
  const end = along(SHORE_PATH, SHORE_L);
  const s = lineSlot(i);
  const u = clamp01((d - SHORE_L) / 2.4);
  return {x: lerp(end.x, s[0], u), z: lerp(end.z, s[1], u), rot: u < 1 ? Math.atan2(s[0] - end.x, s[1] - end.z) : -Math.PI / 2, step: d * 1.6};
};

// ------------------------------------------------------------------ the town on the Tha Taphao
/** boats up and down the river past the town through the town beat */
const TOWN_RIVER: P[] = riverBetween([-5.9, -11.5], [0.0, 8.2]);
const TOWN_RIVER_L = lengthOf(TOWN_RIVER);
export const TOWN_BOATS = 3;
/** the town's landing on the east bank, and where each boat ties up along it (a boat and a bit apart) */
export const TOWN_LANDING: P = [-2.05, 0.5];
const LAND_D = atAlong(TOWN_RIVER, TOWN_LANDING);
const MOOR_D = [LAND_D - 1.3, LAND_D, LAND_D + 1.3];
/** two boats come down the river and one up it, and they tie up at the landing (the town beat's boats) */
export const townBoatAt = (i: number, t: number) => {
  const [a, b] = STORY.at('town');
  if (t < a - 0.6 || t > b + 0.6) return null;
  const k = beatK('town', t);
  const u = smooth((k + 0.05 - (i === 0 ? 0.1 : 0)) / 0.6);
  if (i < 2) return along(TOWN_RIVER, MOOR_D[i === 0 ? 0 : 1] * u);
  const p = along(TOWN_RIVER, TOWN_RIVER_L - (TOWN_RIVER_L - MOOR_D[2]) * u);
  return {...p, rot: p.rot + Math.PI};
};
/** the new town's houses on the bank, each raised in turn through the town beat (stays: footprints keep the sprawl off) */
export const TOWN_HOUSES: [number, number, number][] = [[-1.2, -3.6, 0.3], [-0.8, -5.4, 1.2], [-2.4, -4.6, 0.9], [3.2, -5.2, -0.4], [3.6, -3.4, 0.2]];
export const townHouseK = (j: number, t: number, Y: number) =>
  Y < 1790 ? 0 : t > STORY.at('town')[1] ? 1 : smooth((beatK('town', t) - 0.12 - j * 0.11) / 0.22);
export const landingK = (t: number, Y: number) => (Y < 1790 ? 0 : t > STORY.at('town')[1] ? 1 : smooth((beatK('town', t) - 0.02) / 0.25));
/** settlers come down the road from the north into the town with their loads and ox carts (the town beat's verb) */
const SETTLE_PATH: P[] = [[0.9, -15.5], [-0.4, -11.6], [0.2, -7.4], [1.4, -4.2], [2.0, -1.6]];
const SETTLE_L = lengthOf(SETTLE_PATH);
export const SETTLERS = 12;
export const settlerAt = (i: number, t: number) => {
  const k = beatK('town', t);
  if (k < -0.05 || k > 1.1) return null;
  const d = ((k + 0.05) * 1.15 * (SETTLE_L + SETTLERS * 0.6) - i * 0.6) % (SETTLE_L + 2);
  if (d < 0 || d > SETTLE_L) return null;
  return walker(SETTLE_PATH, d);
};
export const SETTLE_CLEAR = SETTLE_PATH;
/** the ที่ว่าการ (the monthon's seat from 2439) rises near the pillar late in the town beat */
export const SEAT: P = [2.4, -2.2];
export const seatK = (t: number, Y: number) => (Y < 1890 ? 0 : t > STORY.at('town')[1] ? 1 : smooth((beatK('town', t) - 0.78) / 0.18));

// ------------------------------------------------------------------ 2459: the Southern Line joined at Chumphon
const RAIL_L = lengthOf(RAIL);
export const STATION_D = atAlong(RAIL, STATION);
/** laid in from both edges toward the station (north half and south half), the last stretch slowest so the railheads show */
export const railLaid = (t: number, Y: number): [number, number] => {
  if (Y < 1914) return [0, RAIL_L];
  if (t > STORY.at('rail')[1] || Y > 1917) return [STATION_D, STATION_D];
  // quickly out at the tile's edges (off frame), then the last 6.5 units each side across the frame toward the station
  const k = beatK('rail', t);
  const far = smooth(k / 0.25);
  const near = smooth((k - 0.22) / 0.4);
  const n = Math.min(STATION_D, far * (STATION_D - 6.5) + near * 6.5);
  const s = Math.max(STATION_D, RAIL_L - far * (RAIL_L - STATION_D - 6.5) - near * 6.5);
  return [n, s];
};
/** the track is down from 0 to n (north half) and from s to the end (south half) */
export const stationK = (t: number, Y: number) => (Y < 1914 ? 0 : Y > 1917 || t > STORY.at('rail')[1] ? 1 : smooth((beatK('rail', t) - 0.05) / 0.3));
/** the first through train: in from the north edge once the line is joined, pulls in and parks at the platform */
export const firstTrainAt = (t: number) => {
  const k = beatK('rail', t);
  if (k < 0.6 || t > STORY.at('rail')[1] + 1.6) return null;
  // it waits just off frame up the line and rolls in once the rails meet
  return along(RAIL, STATION_D - 0.6 - 7.5 * (1 - smooth((k - 0.58) / 0.27)));
};
/** a train down the whole line in the grow beat */
export const growTrainAt = (t: number) => {
  const k = beatK('grow', t);
  if (k < 0 || k > 1) return null;
  return along(RAIL, k * RAIL_L);
};
export const TRAIN_CARS = 5;
export const carAt = (d: number, j: number) => along(RAIL, Math.max(0, d - (j + 1) * 1.15));
/** where the line bridges the Tha Taphao (the one crossing of RAIL and the drawn river) */
export const RAIL_BRIDGE: P = (() => {
  for (let i = 1; i < RAIL.length; i++)
    for (let j = 1; j < RIVER.length; j++) {
      const [a, b, c, d] = [RAIL[i - 1], RAIL[i], RIVER[j - 1], RIVER[j]];
      const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
      if (Math.abs(den) < 1e-9) continue;
      const u = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
      const v = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
      if (u >= 0 && u <= 1 && v >= 0 && v <= 1) return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u] as P;
    }
  return [-10.6, -4.26] as P;
})();

// ------------------------------------------------------------------ 19 May 2466: เสด็จเตี่ย at หาดทรายรี
const LAUNCH_PATH: P[] = [[69.5, 61.4], [66.4, 60.9], [63.7, 60.3]];
const LAUNCH_L = lengthOf(LAUNCH_PATH);
export const launchAt = (t: number) => {
  const k = beatK('prince', t);
  if (k < -0.15 || t > STORY.at('prince')[1] + 1.4) return null;
  return along(LAUNCH_PATH, smooth((k - 0.2) / 0.4) * LAUNCH_L);
};
/** the prince's party walks up the beach to the house (index 0 the prince, under a white parasol) */
const PARTY_PATH: P[] = [[SAIRI_BEACH[0] + 0.7, SAIRI_BEACH[1] + 0.1], [SAIRI_BEACH[0], SAIRI_BEACH[1] - 0.4], [HOUSE[0] + 0.3, HOUSE[1] + 0.7]];
const PARTY_L = lengthOf(PARTY_PATH);
export const PARTY = 6;
export const partyAt = (i: number, t: number) => {
  const k = beatK('prince', t);
  if (k < 0.55 || t > STORY.at('prince')[1] + 1.4) return null;
  const d = smooth((k - 0.55) / 0.3) * PARTY_L - i * 0.34;
  if (d < -0.05) return null;
  const p = walker(PARTY_PATH, d);
  return {...p, x: p.x + (i % 2 ? 0.12 : -0.12)};
};
/** the flag at the house comes down to half-mast at the end of the beat (he died there; nothing else is shown) */
export const flagHalf = (t: number) => smooth((beatK('prince', t) - 0.8) / 0.18);

// ------------------------------------------------------------------ 8 Dec 2484: the cadets at สะพานท่านางสังข์
/** the Japanese column comes north up ทล.4001 from the landing beaches and halts short of the bridge */
const JAPAN_PATH: P[] = [[33.0, 28.6], [32.5, 22.7], [32.1, 18.9], [31.5, 18.5]];
const JAPAN_L = lengthOf(JAPAN_PATH);
export const JAPANESE = 14;
export const japaneseAt = (i: number, t: number) => {
  const k = beatK('landing', t);
  if (k < -0.05 || t > STORY.at('landing')[1] + 1.4) return null;
  const d = smooth((k - 0.15) / 0.55) * JAPAN_L - i * 0.5;
  if (d < 0) return null;
  return walker(JAPAN_PATH, d);
};
/** the cadets of หน่วยฝึกยุวชนทหารที่ 52 in a line across the road on the town side, facing the bridge */
const CADET_C: P = [29.5, 17.2];
const CADET_DIR: P = [-0.55, 0.836];
export const CADETS = 10;
const cadetSlot = (i: number): P => {
  const s = (i - (CADETS - 1) / 2) * 0.4;
  return [CADET_C[0] + CADET_DIR[0] * s, CADET_C[1] + CADET_DIR[1] * s];
};
/** they run up from the town along the road to their line in the first third */
export const cadetAt = (i: number, t: number) => {
  const k = beatK('landing', t);
  if (k < -0.05 || t > STORY.at('landing')[1] + 1.4) return null;
  const s = cadetSlot(i);
  const from: P = [s[0] - 3.2 * 0.836, s[1] - 3.2 * 0.55];
  const u = smooth((k - 0.1 - (i % 3) * 0.03) / 0.35);
  const face = Math.atan2(0.836, 0.55);
  return {x: lerp(from[0], s[0], u), z: lerp(from[1], s[1], u), rot: face, step: u * 6};
};
/** the white flag of the ceasefire, raised between the lines late in the beat */
export const WHITE_FLAG: P = [30.4, 16.9];
export const whiteFlagK = (t: number) => (t > STORY.at('landing')[1] + 1.4 ? 0 : smooth((beatK('landing', t) - 0.7) / 0.2));
/** the ยุวชนทหาร monument at the bridge foot (built after the war; shown from the grow beat) */
export const monumentK = (Y: number) => smooth((Y - 1960) / 4);

// ------------------------------------------------------------------ ปากน้ำชุมพร: the fishing fleet and the ferry
/** the river's south bank at the piers: moorings just off it, each pier a deck from the bank out to its mooring */
export const MOORINGS: P[] = [[46.2, 39.43], [44.8, 40.44], [43.4, 41.44]];
export const BANK_N: P = [0.58, 0.815];
/** the piers reach from 1.7 inland of each mooring out to 0.25 short of it; their land part (0.7 on) is a footprint */
const IN_PATH = (i: number): P[] => [[51.4 + i * 1.0, 30.6 - i * 0.8], [50.0, 32.4], [49.0, 34.0], [48.4, 35.8], [47.2, 38.3], MOORINGS[i]];
export const TRAWLERS = 3;
export const trawlerAt = (i: number, t: number) => {
  const k = beatK('trade', t);
  if (k < -0.15 || t > STORY.at('trade')[1] + 1.6) return null;
  const p = IN_PATH(i);
  return along(p, smooth((k - 0.12 - i * 0.1) / 0.66) * lengthOf(p));
};
const FERRY_L = lengthOf(FERRY_PATH);
export const ferryAt = (t: number) => {
  const k = beatK('trade', t);
  if (k < -0.1 || t > STORY.at('trade')[1] + 1.6) return null;
  return along(FERRY_PATH, smooth((k - 0.25) / 0.85) * Math.min(FERRY_L, 12));
};
/** boats tied up at the piers from the town's growth on (not moving) */
export const DOCKED: P[] = [[45.5, 39.7], [44.1, 40.75], [42.7, 41.7]];

// ------------------------------------------------------------------ the payoff and the finale at หาดทรายรี
/** ร.ล.ชุมพร on the sand beside the shrine (given as a memorial ~2522; drawn from 1979) */
export const shipK = (Y: number) => smooth((Y - 1978) / 2);
export const VISITORS = 22;
export const visitorAt = (i: number, t: number): P => {
  const a = (i / VISITORS) * Math.PI * 2 + Math.sin(t * 0.25 + i) * 0.12;
  const r = 1.3 + (i % 3) * 0.4;
  return [SHRINE[0] - 0.3 + Math.cos(a) * r, SHRINE[1] + 0.4 + Math.sin(a) * r * 0.75];
};
export const crowdK = (t: number, Y: number) => (Y < 2015 ? 0 : smooth((beatK('payoff', t) + 0.15) / 0.2));
/** the strings of firecrackers lit in front of the shrine (a vow kept) */
export const crackerK = (t: number) => {
  const k = beatK('payoff', t);
  return k < 0.25 || k > 0.95 ? 0 : 1;
};
/** the squid boats' lamps out on the gulf at dusk (sea positions only) */
export const SQUID: P[] = [[67, 52], [71, 56], [75, 50], [78, 60], [69, 68], [74, 70], [80, 66], [72, 46]].filter(([x, z]) => inSea(x, z)) as P[];

export const ACTORS: Actor[] = [
  {
    id: 'htms-chumphon',
    role: 'hero',
    during: [0, 3.0],
    size: HERO_L * 0.3,
    tall: HERO_TOP,
    at: (t) => {
      if (heroK(t) < 0.05) return null;
      const p = heroAt(t);
      return [p.x, HERO_L * 0.03, p.z];
    },
  },
  {
    id: 'muster-north',
    during: [3.0, 9.0],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = musterAt(0, 3, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'elephants',
    during: [3.0, 9.0],
    size: 0.9,
    minInFrame: 0.6,
    at: (t) => {
      const p = elephantAt(0, t);
      return p ? [p.x, 0.7, p.z] : null;
    },
  },
  {
    id: 'burmese',
    during: [11.6, 14.0],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = burmeseAt(2, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'wangna-boats',
    during: [9.8, 11.0],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = warBoatAt(0, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {
    id: 'siamese',
    during: [10.8, 14.4],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = siameseAt(4, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'settlers',
    during: [15.0, 19.4],
    size: 0.9,
    minInFrame: 0.6,
    at: (t) => {
      const p = settlerAt(5, t) ?? settlerAt(0, t) ?? settlerAt(10, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'town-houses', during: 'town', size: 4, at: () => [1.0, 0.4, -6.0]},
  {
    id: 'railhead',
    during: [21.0, 22.8],
    size: 1.0,
    minInFrame: 0.5,
    at: (t, c) => {
      const [n] = railLaid(t, c.Y);
      if (n < 0.5 || n >= STATION_D - 0.05) return null;
      const p = along(RAIL, n);
      return [p.x, 0.3, p.z];
    },
  },
  {
    id: 'first-train',
    during: [23.3, 24.4],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = firstTrainAt(t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'launch',
    during: [26.6, 28.4],
    size: 0.7,
    minInFrame: 0.6,
    at: (t) => {
      const p = launchAt(t);
      return p ? [p.x, 0.25, p.z] : null;
    },
  },
  {
    id: 'party',
    during: [28.3, 30.0],
    size: 0.7,
    minInFrame: 0.6,
    at: (t) => {
      const p = partyAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'japanese',
    during: [32.0, 35.6],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = japaneseAt(3, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'cadets',
    during: [32.0, 35.6],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = cadetAt(4, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  // the grow shot: the town spreads along the river and the railway (the sprawl, registered as what is being built)
  {id: 'sprawl', during: [36.4, 43.2], size: 12, at: () => [4, 0.5, -2]},
  {
    id: 'trawler',
    during: [45.0, 47.4],
    size: 0.7,
    minInFrame: 0.6,
    at: (t) => {
      const p = trawlerAt(0, t);
      return p ? [p.x, 0.25, p.z] : null;
    },
  },
  {
    id: 'ferry',
    during: [45.4, 47.4],
    size: 0.8,
    minInFrame: 0.4,
    at: (t) => {
      const p = ferryAt(t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'ship-callback', role: 'callback', during: [48.2, 58.0], size: 2.0, at: () => [SHIP[0], 0.8, SHIP[1]]},
  {id: 'visitors', during: [49.4, 53.8], size: 1.6, at: () => [SHRINE[0] - 0.3, 0.4, SHRINE[1] + 0.4]},
];
