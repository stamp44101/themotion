// Pure position math for Sing Buri's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  BURMA_FROM, BURMA_FROM_N, CAMP, CAMP_R, COVER_AT, COVER_S, FAIR, FOUNDRY, JAR_LANE, KILNS, LANDING, MAE_LA, MAE_LA_FISH,
  MONUMENT, PHO_KAO_TON,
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
export const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ------------------------------------------------------------------ the cover: the eleven bronze heroes (legend scale)
/** the group stands over the plain; the blades come up over 0.3-1.5 s, the front man steps forward and the line sways; the
 *  whole group sinks away over 2.5-3.5 s (≥ 1 s), gone before the camera closes in on the kilns */
export const heroPose = (t: number) => {
  const raise = smooth((t - 0.2) / 1.2);
  const step = smooth((t - 0.6) / 1.4);
  const sway = Math.sin(t * 3.2) * 0.5;
  const k = 1 - smooth((t - 2.5) / 1.0);
  return {raise, step, sway, k};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ kilns (ราว 16th-17th c.): fired jars go down the Noi
/** the kiln line is worked from the kilns beat's years to the late Ayutthaya era; after that the mounds stand cold */
export const kilnsWorkK = (Y: number) => smooth((Y - 1490) / 8) * (1 - smooth((Y - 1740) / 20));
export const KILN_N = 7;
export const KILN_AT: P[] = Array.from({length: KILN_N}, (_, i) => [KILNS[0] - 1.6 + i * 0.62, KILNS[1] + 0.4 + (i % 2) * 0.58 - i * 0.05] as P);
const JAR_L = lengthOf(JAR_LANE);
export const JAR_BOATS = 4;
export const jarBoatAt = (i: number, t: number) => {
  const k = beatK('kilns', t);
  if (k < -0.15 || k > 1.15) return null;
  const d = (k + 0.15) * 3.6 + 1.4 - i * 1.6;
  if (d < 0 || d > JAR_L) return null;
  return along(JAR_LANE, d);
};
/** potters carry jars from the kilns down to the bank */
export const POTTERS = 6;
export const potterAt = (i: number, t: number) => {
  const ph = (t * 0.4 + i / POTTERS) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [KILNS[0] - 1.2 + i * 0.5, KILNS[1] + 0.5];
  const b: P = [KILNS[0] - 0.9 + i * 0.4, KILNS[1] + 1.25];
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), load: ph < 0.5};
};

// ------------------------------------------------------------------ the camp: the palisade round วัดโพธิ์เก้าต้น
export const POSTS = 72;
/** the palisade goes up at the start of the repel beat (the counter runs ราว 2301-2308 there), stands through the cannon
 *  beat, and its posts lean and sink at the end of the fall (over ≥ 1 s); a replica is built in the park in the monument era */
export const palisadeK = (t: number, Y: number) => {
  if (Y < 1757.9 || Y > 1766.6) return 0;
  const up = Y > 1765.5 ? 1 : smooth((beatK('repel', t) + 0.02) / 0.22);
  const down = smooth((beatK('fall', t) - 0.78) / 0.24);
  return up * (1 - down);
};
/** posts lean as the eighth assault goes over them */
export const breachK = (t: number) => smooth((beatK('fall', t) - 0.6) / 0.2);
export const replicaK = (t: number, Y: number) => (Y < 1975.9 ? 0 : Y > 1977 ? 1 : smooth((beatK('monument', t) - 0.1) / 0.4));
export const postAt = (i: number): P => {
  const a = (i / POSTS) * Math.PI * 2;
  return [CAMP[0] + Math.sin(a) * CAMP_R, CAMP[1] + Math.cos(a) * CAMP_R * 0.85];
};
/** the gate on the north side, where the posts stop */
export const isGate = (i: number) => {
  const a = (i / POSTS) * Math.PI * 2;
  return Math.abs(a - Math.PI) < 0.18;
};
/** the villagers who hold the palisade: a ring just inside it */
export const DEFENDERS = 26;
export const defenderAt = (i: number, t: number) => {
  const a = (i / DEFENDERS) * Math.PI * 2 + 0.1;
  const r = CAMP_R - 0.45 + Math.sin(t * 2.4 + i) * 0.06;
  return {x: CAMP[0] + Math.sin(a) * r, z: CAMP[1] + Math.cos(a) * r * 0.85, rot: a, swing: Math.sin(t * 6 + i * 1.7)};
};
/** the people of the camp gather over the start of the repel beat, coming in from the villages round */
export const GATHER = 14;
export const gatherAt = (i: number, t: number) => {
  const k = beatK('repel', t);
  if (k < -0.05 || k > 0.32) return null;
  const a = (i / GATHER) * Math.PI * 2 + 0.4;
  const from: P = [CAMP[0] + Math.sin(a) * 7.5, CAMP[1] + Math.cos(a) * 6.5];
  const to: P = [CAMP[0] + Math.sin(a) * 1.2, CAMP[1] + Math.cos(a) * 1.0];
  const e = smooth((k + 0.05) / 0.28);
  return {x: lerp(from[0], to[0], e), z: lerp(from[1], to[1], e), rot: Math.atan2(to[0] - from[0], to[1] - from[1]), fade: 1 - smooth((k - 0.26) / 0.06)};
};
export {CAMP, CAMP_R, PHO_KAO_TON};

// ------------------------------------------------------------------ repel: the Burmese columns break on the palisade
const COLS = [BURMA_FROM, BURMA_FROM_N];
const COL_L = COLS.map(lengthOf);
export const COLUMN_MEN = 16;
/** three assaults in the beat (of the seven won): each column comes up to the palisade, is held, and falls back */
const assault = (k: number) => {
  const u = clamp01((k - 0.18) / 0.8) * 3;
  const f = u % 1;
  if (u >= 3) return 0;
  return f < 0.55 ? smooth(f / 0.55) : 1 - smooth((f - 0.55) / 0.45);
};
export const burmeseAt = (c: number, i: number, t: number) => {
  const k = beatK('repel', t);
  if (k < 0.1 || k > 1.04) return null;
  const push = assault(k);
  const L = COL_L[c];
  // the north column halts a man's length short of the gate, where the sally meets it
  const head = L - (c === 1 ? 1.5 : 0.5) - (1 - push) * 5.5;
  const d = head - i * 0.42;
  if (d < 0) return null;
  const p = along(COLS[c], d);
  const back = k > 0.18 && ((clamp01((k - 0.18) / 0.8) * 3) % 1) >= 0.55;
  const s = (i % 2 ? 1 : -1) * 0.14;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot + (back ? Math.PI : 0), push};
};
/** the villagers sally out of the north gate to meet each assault at its height, then fall back inside as the column turns */
export const SALLY = 9;
export const sallyAt = (i: number, t: number) => {
  const k = beatK('repel', t);
  const u = clamp01((k - 0.18) / 0.8) * 3;
  if (k < 0.18 || u >= 3) return null;
  const f = u % 1;
  const d = f < 0.35 ? 0 : f < 0.6 ? smooth((f - 0.35) / 0.25) : 1 - smooth((f - 0.62) / 0.3);
  if (d < 0.02) return null;
  const gate: P = [CAMP[0], CAMP[1] - CAMP_R];
  const side = (i - (SALLY - 1) / 2) * 0.16;
  const out = 0.25 + d * (0.55 + (i % 3) * 0.12);
  const back = f >= 0.62;
  return {x: gate[0] + side * (0.4 + d), z: gate[1] - out, rot: back ? 0 : Math.PI, d};
};
/** the column's head, for the actor */
export const columnHeadAt = (t: number) => {
  const p = burmeseAt(0, 0, t);
  return p;
};

// ------------------------------------------------------------------ cannon: cast in the yard, the barrel cracks
/** the pour runs over the first half of the beat; the barrel lies cooling; it cracks at 0.72 */
export const cannonK = (t: number) => beatK('cannon', t);
export const crackK = (t: number) => smooth((cannonK(t) - 0.7) / 0.12);
export const CASTERS = 8;
export const casterAt = (i: number, t: number) => {
  const a = (i / CASTERS) * Math.PI * 2;
  const r = 0.85 + (i % 2) * 0.25;
  return {x: FOUNDRY[0] + Math.cos(a) * r, z: FOUNDRY[1] + Math.sin(a) * r * 0.8, rot: Math.atan2(-Math.cos(a), -Math.sin(a)), work: Math.sin(t * 5 + i)};
};
export {FOUNDRY};

// ------------------------------------------------------------------ fall: the forts close in, the eighth assault
export const FORTS = 6;
/** Suki's forts: built step by step closer to the camp (the chronicle's ค่ายประชิด) */
export const fortAt = (i: number, t: number) => {
  const k = beatK('fall', t);
  if (k < -0.1 || k > 1.15) return null;
  const a = -1.9 + (i / (FORTS - 1)) * 3.0 + Math.PI;
  const r = lerp(8.5, 4.6, smooth(k / 0.6));
  const up = smooth((k + 0.05 - i * 0.04) / 0.18) * (1 - smooth((k - 1.02) / 0.12));
  return {x: CAMP[0] + Math.sin(a) * r, z: CAMP[1] + Math.cos(a) * r * 0.9, up};
};
/** the eighth assault: a column from the north through the gate, strung out */
const STORM: P[] = [[-39.6, 42.0], [-39.9, 46.5], [CAMP[0], CAMP[1] - CAMP_R * 0.85], [CAMP[0], CAMP[1] - 0.4]];
const STORM_L = lengthOf(STORM);
export const STORMERS = 18;
export const stormerAt = (i: number, t: number) => {
  const k = beatK('fall', t);
  if (k < 0.4 || k > 1.1) return null;
  const head = lerp(4.5, STORM_L, smooth((k - 0.4) / 0.5));
  const d = head - i * 0.42;
  if (d < 0) return null;
  const p = along(STORM, d);
  const s = (i % 2 ? 1 : -1) * 0.14;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};
/** นายทองเหม็น charges out of the gate on his buffalo toward the forts, and is lost among them */
const CHARGE: P[] = [[CAMP[0], CAMP[1] - CAMP_R * 0.6], [CAMP[0] - 0.8, CAMP[1] - CAMP_R - 1.2], [CAMP[0] - 2.4, CAMP[1] - 4.8]];
const CHARGE_L = lengthOf(CHARGE);
export const buffaloAt = (t: number) => {
  const k = beatK('fall', t);
  if (k < 0.05 || k > 0.5) return null;
  const p = along(CHARGE, smooth((k - 0.05) / 0.4) * CHARGE_L);
  return {...p, fade: smooth((k - 0.05) / 0.06) * (1 - smooth((k - 0.42) / 0.08))};
};

// ------------------------------------------------------------------ town (2439): boats bring the town to บางพุทรา
const TOWN_LANE: P[] = [[3.9, -2.2], [3.85, 1.0], [6.1, 4.6], [7.2, 7.2]];
const TOWN_L = lengthOf(TOWN_LANE);
export const TOWN_BOATS = 5;
export const townBoatAt = (i: number, t: number) => {
  const k = beatK('town', t);
  if (k < -0.1 || k > 1.12) return null;
  const u = (k + 0.05 - i * 0.1) / 0.85;
  if (u < 0) return null;
  return {...along(TOWN_LANE, smooth(Math.min(1, u)) * (TOWN_L - i * 0.8)), landed: u >= 1};
};
/** the first government houses go up on the bank round the landing in the town beat (the counter holds on 2439) */
export const townBuildK = (t: number, Y: number, start: number, len: number) =>
  Y < 1895.9 ? 0 : Y > 1897 ? 1 : smooth((beatK('town', t) - start) / len);
export const townHallK = (t: number, Y: number) => townBuildK(t, Y, 0.08, 0.4);
export {LANDING};

// ------------------------------------------------------------------ fish: the snakehead of Mae La
const LA_L = lengthOf(MAE_LA);
export const FISH_BOATS = 4;
export const fishBoatAt = (i: number, t: number) => {
  // strung along the reach past the fish village (MAE_LA_FISH is ~12.3 units down the stream)
  const base = Math.min(LA_L, 12.3 + (i - 1.5) * 1.3);
  const p = along(MAE_LA, base + Math.sin(t * 0.5 + i * 1.7) * 0.5);
  return {...p, cast: Math.max(0, Math.sin(t * 1.6 + i * 2.1))};
};
/** the fishing era: Mae La's snakehead are known from the old days to today */
export const fishK = (Y: number) => smooth((Y - 1950) / 10);
/** the racks of split, salted fish drying on the bank */
export const RACKS: P[] = Array.from({length: 6}, (_, i) => [MAE_LA_FISH[0] + 0.9 + (i % 3) * 0.55, MAE_LA_FISH[1] - 0.6 + Math.floor(i / 3) * 0.6] as P);
export const CARRIERS = 4;
export const carrierAt = (i: number, t: number) => {
  const ph = (t * 0.3 + i / CARRIERS) % 1;
  const a: P = [MAE_LA_FISH[0] + 0.5, MAE_LA_FISH[1] + 0.2 + i * 0.2];
  const b: P = [MAE_LA_FISH[0] + 3.4, MAE_LA_FISH[1] + 1.0 + i * 0.2];
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), load: ph < 0.5};
};
export {MAE_LA_FISH};

// ------------------------------------------------------------------ the monument: the eleven heroes in bronze
export const MON_S = 1.25;
/** the figures rise onto the base through the monument beat (the counter holds on 2519) */
export const monumentK = (t: number, Y: number) => (Y < 1975.9 ? 0 : Y > 1977 ? 1 : smooth((beatK('monument', t) - 0.04) / 0.56));
/** the base goes down first */
export const baseK = (t: number, Y: number) => (Y < 1975.9 ? 0 : Y > 1977 ? 1 : smooth((beatK('monument', t) + 0.02) / 0.2));
export {MONUMENT};

// ------------------------------------------------------------------ fair: the yearly fair at the park, the callback
export const festK = (t: number, Y: number, stays = false) =>
  Y < 1976.9 ? 0 : smooth((beatK('fair', t) + 0.04) / 0.18) * (stays ? 1 : 1 - smooth((t - 54.6) / 1.2));
export const FAIR_CROWD = 40;
export const fairCrowdAt = (i: number, t: number): P => {
  const a = (i / FAIR_CROWD) * Math.PI * 1.3 - Math.PI * 0.15;
  const r = 2.4 + (i % 3) * 0.32;
  return [MONUMENT[0] + Math.cos(a) * r + Math.sin(t * 0.6 + i) * 0.04, MONUMENT[1] + Math.sin(a) * r * 0.8 + 0.6];
};
export const STALLS: P[] = Array.from({length: 8}, (_, i) => [FAIR[0] + 0.8 + (i % 4) * 0.7, FAIR[1] - 1.4 + Math.floor(i / 4) * 1.0] as P);

export const ACTORS: Actor[] = [
  {
    id: 'bronze-heroes',
    role: 'hero',
    during: [0, 3.0],
    // a framing size, not its true span (the frame margin grows 12 px per unit of size)
    size: 16,
    tall: COVER_S * 2.2,
    at: () => [COVER_AT[0], COVER_S * 1.6, COVER_AT[1]],
  },
  {
    id: 'jar-boats',
    during: [3.8, 7.2],
    size: 1.1,
    minInFrame: 0.7,
    at: (t) => {
      const p = jarBoatAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'burmese-column',
    during: [9.4, 15.0],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = columnHeadAt(t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {id: 'casting', during: [16.4, 20.2], size: 1.6, at: () => [FOUNDRY[0], 0.5, FOUNDRY[1]]},
  {
    id: 'forts',
    during: [21.8, 25.4],
    size: 2.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = fortAt(3, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'town-boats',
    during: [27.6, 30.4],
    size: 1.1,
    minInFrame: 0.7,
    at: (t) => {
      const p = townBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'sprawl', during: [31.6, 38.4], size: 10, at: () => [1, 0.5, 6]},
  {
    id: 'fish-boats',
    during: [39.4, 43.2],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = fishBoatAt(1, t);
      return [p.x, 0.3, p.z];
    },
  },
  {id: 'monument-rises', during: [44.8, 48.2], size: 3.0, tall: 2.6, at: () => [MONUMENT[0], 1.6, MONUMENT[1]]},
  {id: 'bronze-heroes-park', role: 'callback', during: [49.2, 53.8], size: 3.0, tall: 2.6, at: () => [MONUMENT[0], 1.6, MONUMENT[1]]},
];
