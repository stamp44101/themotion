// Pure position math for Si Sa Ket's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {coverBuildK} from './Cover';
import {HALL, HERO_AT, HERO_S, LAN_KHUAT, MARKET, PARK_C, SA_KAMPHAENG, STATION} from './places';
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
/** everything of a close beat shrinks away over ~0.9 s after its beat ends (never gone in one frame) */
export const fadeAfter = (id: string, t: number) => 1 - smooth((t - STORY.at(id)[1] + 0.1) / 0.9);

// ------------------------------------------------------------------ the cover: the bottle temple at legend scale
/** the giant temple stands through the cover and folds away as the camera leaves for the west edge (gone by 4.1 s) */
export const heroK = (t: number) => 1 - smooth((t - 3.3) / 0.8);
export const heroBuildK = (t: number) => coverBuildK(t);
export const heroGlint = (t: number) => smooth((t - 1.7) / 0.6);

// ------------------------------------------------------------------ the Khmer builders raise ปราสาทสระกำแพงใหญ่ (พุทธศตวรรษที่ 16)
export const SA = SA_KAMPHAENG;
/** the prang rise course by course through the beat, the gallery after them; then they stand */
export const prasatK = (t: number, Y: number) => (Y < 1031 ? 0 : Y > 1053 ? 1 : smooth((beatK('prasat', t) + 0.12) / 0.8));
export const galleryK = (t: number, Y: number) => (Y < 1031 ? 0 : Y > 1053 ? 1 : smooth((beatK('prasat', t) - 0.35) / 0.55));
/** the prasat ages: by the town's founding it reads as an old ruin (weathered brick, broken tops); eased on the clock across
 *  the cut from the prasat beat to the founding (on the year it would change in the counter's jump, in one frame) */
export const ruinK = (t: number, Y: number) => (Y < 1100 ? 0 : smooth((t - STORY.at('found')[0] + 0.2) / 1.2));
/** the block pile north-east of the base, and the sledge track the elephants drag the stone along */
export const PILE: P = [SA[0] + 2.4, SA[1] + 1.6];
const SLEDGE_PATH: P[] = [[SA[0] + 4.4, SA[1] - 2.6], [SA[0] + 3.8, SA[1] - 0.4], [PILE[0] + 0.6, PILE[1] - 0.2]];
const SLEDGE_L = lengthOf(SLEDGE_PATH);
export const SLEDGES = 2;
export const sledgeAt = (i: number, t: number) => {
  const k = beatK('prasat', t);
  if (k < -0.1 || k > 1.2) return null;
  const u = ((k + 0.1) * 1.3 + i * 0.45) % 1;
  return along(SLEDGE_PATH, smooth(u / 0.9) * SLEDGE_L);
};
/** the masons carry blocks from the pile up to the base and walk back */
export const MASONS = 12;
export const masonAt = (i: number, t: number) => {
  const k = beatK('prasat', t);
  if (k < -0.1 || k > 1.2) return null;
  const u = ((k + 0.1) * 2.2 + i / MASONS) % 1;
  const to: P = [SA[0] + 0.5, SA[1] - 0.8 + (i % 4) * 0.5];
  const go = u < 0.5;
  const v = go ? smooth(u / 0.5) : smooth((1 - u) / 0.5);
  return {x: lerp(PILE[0] - 0.2, to[0], v) + ((i * 0.37) % 0.4) - 0.2, z: lerp(PILE[1], to[1], v), rot: Math.atan2(to[0] - PILE[0], to[1] - PILE[1]) + (go ? 0 : Math.PI), load: go};
};

// ------------------------------------------------------------------ 2325: the procession to บ้านโนนสามขาสระกำแพง
/** the governor's elephant leads, two more elephants with the households' goods, the people and the ox carts behind */
const FOUND_PATH: P[] = [[SA[0] + 4.2, SA[1] - 13.5], [SA[0] + 4.0, SA[1] - 7.0], [SA[0] + 3.6, SA[1] - 2.5], [SA[0] + 4.2, SA[1] + 1.4], [SA[0] + 5.0, SA[1] + 3.0]];
const FOUND_L = lengthOf(FOUND_PATH);
export const VILLAGE: P = [SA[0] + 5.0, SA[1] + 3.0];
export const FOUND_N = 26;
/** index 0..2 elephants, 3..5 ox carts, the rest walkers in twos */
export const founderAt = (i: number, t: number) => {
  const k = beatK('found', t);
  if (k < -0.1 || k > 1.3) return null;
  const march = smooth((k + 0.05) / 0.6) * FOUND_L;
  const gap = i < 3 ? i * 1.1 : i < 6 ? 3.3 + (i - 3) * 1.0 : 6.2 + Math.floor((i - 6) / 2) * 0.42;
  const d = march - gap;
  const p = along(FOUND_PATH, Math.max(0, d));
  const side = i < 6 ? 0 : i % 2 ? 0.2 : -0.2;
  const walk: P = [p.x + Math.cos(p.rot) * side, p.z - Math.sin(p.rot) * side];
  // the people then gather in a ring round the pillar
  const u = i < 6 ? 0 : smooth((k - 0.62 - (i % 5) * 0.02) / 0.16);
  const a = ((i - 6) / (FOUND_N - 6)) * Math.PI * 2;
  const ring: P = [VILLAGE[0] + Math.cos(a) * 1.25, VILLAGE[1] + Math.sin(a) * 0.95];
  return {x: lerp(walk[0], ring[0], u), z: lerp(walk[1], ring[1], u), rot: u > 0.5 ? Math.atan2(VILLAGE[0] - ring[0], VILLAGE[1] - ring[1]) : p.rot, moving: d > 0 && d < FOUND_L - 0.2 && u < 0.5};
};
/** the city pillar raised in the ring (ไม้ hauled upright) */
export const pillarK = (t: number, Y: number) => (Y > 1787.4 ? 1 : Y < 1781.2 ? 0 : smooth((beatK('found', t) - 0.62) / 0.22));
/** the first houses of เมืองศรีสะเกษ beside the prasat; the village stays after the move (บ้านสระกำแพง) */
export const FOUND_HUTS: P[] = [[SA[0] + 7.0, SA[1] + 2.2], [SA[0] + 6.8, SA[1] + 4.2], [SA[0] + 3.4, SA[1] + 4.8], [SA[0] + 5.2, SA[1] + 5.2], [SA[0] + 7.4, SA[1] + 0.4], [SA[0] + 3.0, SA[1] + 3.2]];
export const foundHutK = (j: number, t: number, Y: number) => (Y > 1787.4 ? 1 : Y < 1781.2 ? 0 : smooth((beatK('found', t) - 0.5 - j * 0.05) / 0.2));

// ------------------------------------------------------------------ 2328: the town moves to ห้วยสำราญ
/** the caravan comes in from the south-west, south of the stream's loops, to the hall's site on the east bank */
const MOVE_PATH: P[] = [[-30.0, 15.0], [-24.0, 14.6], [-16.0, 13.6], [-8.0, 9.2], [-2.6, 5.4], [-0.6, 2.0]];
const MOVE_L = lengthOf(MOVE_PATH);
export const MOVE_N = 22;
/** 0..2 elephants with loads, 3..5 ox carts, the rest walkers */
export const moverAt = (i: number, t: number) => {
  const k = beatK('move', t);
  if (k < -0.1 || k > 1.3) return null;
  const march = smooth((k + 0.02) / 0.9) * (MOVE_L + 6.0);
  const gap = i < 3 ? i * 1.2 : i < 6 ? 3.6 + (i - 3) * 1.0 : 6.6 + Math.floor((i - 6) / 2) * 0.4;
  const d = Math.min(MOVE_L, march - gap);
  if (d < -0.1) return null;
  const p = along(MOVE_PATH, Math.max(0, d));
  const side = i < 6 ? 0 : i % 2 ? 0.2 : -0.2;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, moving: d > 0 && d < MOVE_L - 0.05};
};
/** the wooden hall (ศาลากลาง) on the stream's bank and the first houses go up as the caravan arrives, and stay */
export const MOVE_HUTS: P[] = [[-3.2, -0.6], [-4.0, -3.0], [-2.8, -6.2], [1.6, 0.8], [3.6, -0.6], [-1.6, -5.0], [3.8, -4.6], [0.2, -6.2]];
export const moveHutK = (j: number, t: number, Y: number) => (Y > 1794.0 ? 1 : Y < 1787.3 ? 0 : smooth((beatK('move', t) - 0.55 - j * 0.04) / 0.18));
export const salaK = (t: number, Y: number) => (Y > 1794.0 ? 1 : Y < 1787.3 ? 0 : smooth((beatK('move', t) - 0.5) / 0.25));

// ------------------------------------------------------------------ the market of the four peoples; Khukhan's hall
/** ลาว (indigo), เขมร (maroon), กูย (white, with an elephant), เยอ (undyed): each group walks in from its side */
export const GROUPS: {c: string; from: P; label: string}[] = [
  {c: '#2e3a6b', from: [MARKET[0] + 3.6, MARKET[1] + 0.8], label: 'ลาว'},
  {c: '#7a2a3a', from: [MARKET[0] + 0.8, MARKET[1] + 3.4], label: 'เขมร'},
  {c: '#f1ede2', from: [MARKET[0] + 0.4, MARKET[1] - 3.8], label: 'กูย'},
  {c: '#c9b48a', from: [MARKET[0] - 3.4, MARKET[1] - 1.0], label: 'เยอ'},
];
export const PER_GROUP = 6;
export const STALLS: P[] = Array.from({length: 8}, (_, j) => {
  const a = (j / 8) * Math.PI * 2 + 0.3;
  return [MARKET[0] + Math.cos(a) * 1.0, MARKET[1] + Math.sin(a) * 0.7] as P;
});
export const traderAt = (g: number, i: number, t: number) => {
  const k = beatK('market', t);
  if (k < -0.1 || k > 1.3) return null;
  const grp = GROUPS[g];
  const a = ((g * PER_GROUP + i) / (GROUPS.length * PER_GROUP)) * Math.PI * 2 + Math.sin(t * 0.7 + i) * 0.08;
  const home: P = [MARKET[0] + Math.cos(a) * 1.55, MARKET[1] + Math.sin(a) * 1.15];
  const u = smooth((k + 0.05 - i * 0.04 - g * 0.03) / 0.45);
  const x = lerp(grp.from[0], home[0], u);
  const z = lerp(grp.from[1], home[1], u);
  return {x, z, rot: u < 0.95 ? Math.atan2(home[0] - grp.from[0], home[1] - grp.from[1]) : Math.atan2(MARKET[0] - x, MARKET[1] - z), moving: u > 0.02 && u < 0.98};
};
/** the Kui elephant comes in with its group and stands by the market */
export const kuiElephantAt = (t: number) => {
  const k = beatK('market', t);
  if (k < -0.1 || k > 1.3) return null;
  const to: P = [MARKET[0] - 0.4, MARKET[1] - 2.2];
  const from = GROUPS[2].from;
  const u = smooth((k + 0.02) / 0.5);
  return {x: lerp(from[0], to[0], u), z: lerp(from[1], to[1], u), rot: Math.atan2(to[0] - from[0], to[1] - from[1]), moving: u < 0.98};
};
export const stallK = (t: number, Y: number) => (Y < 1880 ? 0 : Y > 1928 ? 1 : smooth((beatK('market', t) + 0.1) / 0.3));
/** Khukhan's hall replaces the wooden hall of 2328 on the same ground (2449-2450 by the counter) */
export const khukhanHallK = (Y: number) => smooth((Y - 1905.5) / 2.5);

// ------------------------------------------------------------------ 2471: the first train
/** the crowd on the platform waiting for the first train */
export const PLATFORM_N = 14;
export const platformAt = (i: number): P => [STATION[0] - 2.4 + (i % 7) * 0.55, STATION[1] + 0.55 + Math.floor(i / 7) * 0.32];
export const platformK = (t: number) => smooth((beatK('rail', t) - 0.05) / 0.2) * fadeAfter('rail', t);
/** the line on east to Ubon (1 Apr 2473): laid in the grow beat */
export const eastRailK = (Y: number) => smooth((Y - 1929.4) / 1.2);

// ------------------------------------------------------------------ the grow shot
/** อ่างเก็บน้ำห้วยน้ำคำ fills (slowly, in the grow beat) */
export const reservoirK = (Y: number) => smooth((Y - 1950) / 18);
/** the lamduan grove of สวนสมเด็จฯ is planted at the end of the grow beat */
export const groveK = (j: number, Y: number) => smooth((Y - 1974 - (j % 9) * 0.6) / 4);

// ------------------------------------------------------------------ ราว 2527: วัดล้านขวด at ขุนหาญ (the callback)
export const TEMPLE_S = 3.2;
/** the hall goes from bare walls to clad in the beat, and stands after */
export const templeK = (t: number, Y: number) => (Y < 1983.6 ? 0 : Y > 1991.5 ? 1 : 0.25 + 0.75 * smooth((beatK('bottles', t) - 0.05) / 0.8));
/** the hall's white shell appears just before the beat (at the start of the counter's run): grown, not popped */
export const templeShellK = (t: number, Y: number) => (Y < 1983.6 ? 0 : Y > 1984.5 ? 1 : smooth((beatK('bottles', t) + 0.05) / 0.15));
export const templeGlint = (t: number, Y: number) => (Y > 1991.5 ? 1 : smooth((beatK('bottles', t) - 0.7) / 0.2));
/** the heap of bottles beside the hall, and the people carrying crates from it */
export const HEAP: P = [LAN_KHUAT[0] - TEMPLE_S * 0.62, LAN_KHUAT[1] + TEMPLE_S * 0.32];
export const CARRIERS = 10;
export const carrierAt = (i: number, t: number) => {
  const k = beatK('bottles', t);
  if (k < -0.1 || k > 1.25) return null;
  const u = ((k + 0.1) * 2.6 + i / CARRIERS) % 1;
  const to: P = [LAN_KHUAT[0] - TEMPLE_S * 0.36 + (i % 5) * TEMPLE_S * 0.18, LAN_KHUAT[1] + TEMPLE_S * 0.36];
  const go = u < 0.55;
  const v = go ? smooth(u / 0.55) : smooth((1 - u) / 0.45);
  return {x: lerp(HEAP[0], to[0], v), z: lerp(HEAP[1], to[1], v), rot: Math.atan2(to[0] - HEAP[0], to[1] - HEAP[1]) + (go ? 0 : Math.PI), load: go, monk: i % 3 === 0};
};

// ------------------------------------------------------------------ the payoff: the Lamduan festival
/** the dancers of the four peoples, each group a ring turning on the lawn before the stage */
export const RINGS: P[] = [[PARK_C[0] - 1.6, PARK_C[1] + 0.2], [PARK_C[0] - 0.2, PARK_C[1] + 0.9], [PARK_C[0] + 1.3, PARK_C[1] + 0.3], [PARK_C[0] - 0.4, PARK_C[1] - 0.8]];
export const DANCERS = 8;
export const dancerAt = (g: number, i: number, t: number) => {
  const k = beatK('lamduan', t);
  if (k < -0.1 || k > 1.3) return null;
  const a = (i / DANCERS) * Math.PI * 2 + t * (g % 2 ? 0.5 : -0.5);
  const r = 0.5 * smooth((k + 0.1) / 0.25);
  const c = RINGS[g];
  return {x: c[0] + Math.cos(a) * r, z: c[1] + Math.sin(a) * r * 0.8, rot: a + Math.PI / 2};
};
export const bloomK = (t: number, Y: number) => (Y < 1994 ? 0 : Y > 2025.6 ? 1 : smooth((beatK('lamduan', t) + 0.05) / 0.5));
export const lanternK = (t: number, Y: number) => (Y < 1994 ? 0 : Y > 2025.6 ? 1 : smooth((beatK('lamduan', t) - 0.35) / 0.3));
export const STAGE: P = [PARK_C[0] + 0.2, PARK_C[1] - 2.0];
/** the crowd round the lawn */
export const WATCHERS = 22;
export const watcherAt = (i: number): P => {
  const a = (i / WATCHERS) * Math.PI * 1.6 + 0.9;
  return [PARK_C[0] + Math.cos(a) * 2.6, PARK_C[1] + Math.sin(a) * 1.9];
};

export const ACTORS: Actor[] = [
  {id: 'bottle-temple', role: 'hero', during: [0, 3.0], size: HERO_S * 0.35, tall: HERO_S * 0.7, at: () => [HERO_AT[0], HERO_S * 0.15, HERO_AT[1]]},
  {
    id: 'sledge',
    during: [4.8, 8.6],
    size: 0.9,
    minInFrame: 0.6,
    at: (t) => {
      const p = sledgeAt(0, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {id: 'prang', during: [4.4, 8.6], size: 1.2, at: (t, c) => (prasatK(t, c.Y) > 0.05 ? [SA[0], 0.6, SA[1]] : null)},
  {
    id: 'governor',
    during: [9.6, 13.0],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = founderAt(0, t);
      return p ? [p.x, 0.8, p.z] : null;
    },
  },
  {id: 'pillar', during: [12.6, 14.4], size: 1.4, at: () => [VILLAGE[0], 0.5, VILLAGE[1]]},
  {
    id: 'caravan',
    during: [16.4, 19.8],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = moverAt(0, t);
      return p ? [p.x, 0.8, p.z] : null;
    },
  },
  {
    id: 'traders',
    during: [22.0, 24.4],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = traderAt(0, 2, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'khukhan-hall', during: [24.4, 26.4], size: 1.0, at: (t, c) => (khukhanHallK(c.Y) > 0.05 ? [HALL[0], 0.5, HALL[1]] : null)},
  {id: 'platform', during: [29.0, 32.6], size: 1.4, at: (t) => (platformK(t) > 0.05 ? [STATION[0] - 0.8, 0.4, STATION[1] + 0.5] : null)},
  // the grow shot: the town fills the stream's loop (the sprawl, registered as what is being built)
  {id: 'sprawl', during: [34.0, 41.0], size: 12, at: () => [0, 0.5, 4]},
  {
    id: 'carriers',
    during: [42.4, 47.0],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = carrierAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'temple', role: 'callback', during: [42.6, 47.0], size: 1.6, at: () => [LAN_KHUAT[0], 0.8, LAN_KHUAT[1]]},
  {
    id: 'dancers',
    during: [48.4, 54.0],
    size: 1.4,
    at: (t) => {
      const p = dancerAt(1, 0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
];
