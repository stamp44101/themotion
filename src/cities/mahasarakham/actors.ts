// Pure position math for Maha Sarakham's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CHAMPA, COVER_AT, COVER_S, MAIN, MSU, NADUN, PILLAR, R213, R23SW, RAJABHAT, SETTLE_LANE, STUPA, TEACH_LANE, THAT_S,
  WAT_MAHACHAI,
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
const distSeg = (p: P, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = clamp01(((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz));
  return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz);
};
export const distLine = (p: P, pts: P[]) => Math.min(...pts.slice(1).map((b, i) => distSeg(p, pts[i], b)));

// ------------------------------------------------------------------ the cover: the bronze reliquary at legend scale
/** already half out of the earth at frame 0, it rises to full height by 1.3 s, the relic glows in its bell 1.0-2.6 s, and it
 *  sinks a little and shrinks into the ground over 2.5-3.6 s (a deep sink showed under the tile) (>= 1 s), gone before the camera closes in on Champa Si */
export const heroPose = (t: number) => {
  const rise = 0.8 + 0.2 * smooth(t / 1.3);
  const sink = 1 - smooth((t - 2.5) / 1.1);
  const v = sink;
  const glow = smooth((t - 1.0) / 0.6) * (1 - smooth((t - 2.4) / 0.6));
  return {x: COVER_AT[0], z: COVER_AT[1], v, rise, glow, rot: t * 0.18, k: sink};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ the relic beat (ราว พ.ศ. 1300-1500): monks at Champa Si
/** the brick stupa goes up at the start of the beat; it decays to a mound over the next centuries */
export const stupaK = (t: number, Y: number) => (Y > 1000 ? 1 : smooth((beatK('relic', t) + 0.1) / 0.35));
/** the stupa falls to a mound as the counter leaves Champa Si (driven by time: the years 960-1865 are jumped over) */
export const ruinK = (t: number) => smooth((t - 8.6) / 1.4);
export const MONKS = 10;
export const FOLK = 8;
const R_WALK = 1.75;
/** monks and the faithful walk round the stupa (sunwise, three times in the chronicle; drawn once and a half), the leader
 *  carrying the reliquary on a tray; at 0.78 of the beat he sets it at the stupa's foot */
export const circlerAt = (i: number, t: number) => {
  const k = beatK('relic', t);
  if (k < -0.08 || k > 1.08) return null;
  const lead = -1.6 + smooth((k + 0.05) / 0.78) * 5.2;
  const a = lead - i * 0.3;
  if (a < -1.6) return null;
  return {x: STUPA[0] + Math.cos(a) * R_WALK, z: STUPA[1] + Math.sin(a) * R_WALK, rot: -a, monk: i < MONKS, moving: k < 0.82};
};
/** the reliquary on the leader's tray, then set at the stupa's foot, glowing */
export const relicCasketAt = (t: number) => {
  const k = beatK('relic', t);
  const set = smooth((k - 0.76) / 0.1);
  const lead = circlerAt(0, t);
  const foot: P = [STUPA[0] + 0.9, STUPA[1] + 0.2];
  if (!lead) return null;
  return {x: lerp(lead.x, foot[0], set), z: lerp(lead.z, foot[1], set), y: lerp(1.25 * 0.3, 0.05, set), glow: set * (1 - smooth((k - 1.0) / 0.08))};
};
export {CHAMPA, STUPA};

// ------------------------------------------------------------------ found (22 ส.ค. 2408): carts and families from Roi Et
const SETTLE_L = lengthOf(SETTLE_LANE);
export const SETTLERS = 14;
export const CARTS = 3;
const settleHead = (t: number) => {
  const k = beatK('found', t);
  return lerp(SETTLE_L * 0.6, SETTLE_L + 0.2, smooth((k + 0.05) / 0.85));
};
/** walker i (carts are every fifth slot): strung out ~0.7 apart, each stopping at its own place on the track */
export const settlerAt = (i: number, t: number) => {
  const k = beatK('found', t);
  if (k < -0.1 || k > 1.12) return null;
  const d = Math.min(settleHead(t), SETTLE_L - 0.2) - i * 0.72;
  if (d < 0) return null;
  const p = along(SETTLE_LANE, d);
  const s = (i % 2 ? 1 : -1) * 0.18;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, moving: settleHead(t) < SETTLE_L - 0.25, cart: i % 5 === 2};
};
export const settlerFade = (t: number) => 1 - smooth((beatK('found', t) - 1.0) / 0.18);

// ------------------------------------------------------------------ the town's stilt houses (found + name beats)
const ROADS = [MAIN, R213, R23SW];
/** hand-placed Lao stilt houses round the pillar, clear of the later roads, the pillar and Wat Mahachai */
export const TOWN_HOUSES: {x: number; z: number; built: number; i: number}[] = (() => {
  const out: {x: number; z: number; built: number; i: number}[] = [];
  let n = 0;
  for (let gz = -6.5; gz <= 8.5; gz += 1.7)
    for (let gx = -7; gx <= 11; gx += 1.7) {
      const p: P = [gx + ((Math.round(gz * 10) % 3) - 1) * 0.3, gz];
      const r = Math.hypot(p[0] - 1.5, p[1] - 1.0);
      if (r > 8.2) continue;
      if (distLine(p, ROADS[0]) < 1.2 || distLine(p, ROADS[1]) < 1.2 || distLine(p, ROADS[2]) < 1.2) continue;
      if (Math.hypot(p[0] - PILLAR[0], p[1] - PILLAR[1]) < 1.8) continue;
      // clear of the settlers' track and its end, so the carts pull up in front of the houses, not inside them ([local], PR #125)
      if (distLine(p, SETTLE_LANE) < 1.5 || Math.hypot(p[0] - SETTLE_LANE[SETTLE_LANE.length - 1][0], p[1] - SETTLE_LANE[SETTLE_LANE.length - 1][1]) < 2.0) continue;
      if (Math.hypot(p[0] - WAT_MAHACHAI[0], p[1] - WAT_MAHACHAI[1]) < 2.4) continue;
      out.push({x: p[0], z: p[1], built: 0, i: n++});
    }
  // the nearest ten to the pillar go up first (the founding), the rest through the name beat outward
  out.sort((a, b) => Math.hypot(a.x - 1.5, a.z - 1) - Math.hypot(b.x - 1.5, b.z - 1));
  return out.map((h, j) => ({...h, built: j < 10 ? 1865 : 1866.5 + (j - 10) * 1.25}));
})();
export const houseK = (j: number, t: number, Y: number) => {
  const h = TOWN_HOUSES[j];
  // the first ten go up round the pillar as the column comes in (owner: the first houses going up round the settlers)
  if (j < 10) return Y > 1865.6 ? 1 : smooth((beatK('found', t) - 0.3 - j * 0.055) / 0.2);
  return smooth((Y - h.built) / 2.5);
};
/** the stilt houses give way to the engine's modern town as it grows */
export const houseGone = (j: number, Y: number) => smooth((Y - 1964 - (j % 7) * 1.5) / 3);
export const pillarK = (t: number, Y: number) => (Y > 1865.6 ? 1 : smooth((beatK('found', t) - 0.5) / 0.2));
export const simK = (Y: number) => smooth((Y - 1878) / 4);
export {PILLAR, WAT_MAHACHAI};

// ------------------------------------------------------------------ teach (1 พ.ค. 2505): the teachers' college
export const RAJ_BLOCKS: [number, number, number, number, number][] = [
  // x, z, w (x), l (z), floors: a U of three blocks round the yard, open to the south (the camera's side)
  [RAJABHAT[0] - 2.6, RAJABHAT[1] + 0.7, 1.0, 3.2, 2],
  [RAJABHAT[0] + 2.6, RAJABHAT[1] + 0.7, 1.0, 3.2, 2],
  [RAJABHAT[0] - 0.6, RAJABHAT[1] - 2.2, 3.2, 1.0, 3],
  // the hall at the yard's south-west corner
  [RAJABHAT[0] - 2.4, RAJABHAT[1] + 2.9, 1.2, 0.8, 1],
  // later blocks (the grow beat)
  [RAJABHAT[0] + 4.0, RAJABHAT[1] - 0.6, 0.8, 1.6, 3],
  [RAJABHAT[0] + 3.4, RAJABHAT[1] + 3.0, 1.4, 0.8, 4],
];
/** the college opens: its blocks go up at the start of the teach beat (1 พ.ค. 2505, held), staggered */
export const rajK = (j: number, t: number, Y: number) => {
  if (j >= 4) return smooth((Y - 1966 - (j - 4) * 4) / 2.5);
  return Y > 1962.6 ? 1 : smooth((beatK('teach', t) + 0.1 - j * 0.04) / 0.26);
};
/** the trainee teachers walk in along ถนนนครสวรรค์, turn in at the gap by the north block, and line up in the yard */
const TEACH_PATH: P[] = [...TEACH_LANE, [RAJABHAT[0] + 2.2, RAJABHAT[1] - 2.1], [RAJABHAT[0] + 1.2, RAJABHAT[1] - 1.0]];
const TEACH_L = lengthOf(TEACH_PATH);
export const TRAINEES = 24;
const YARD_COLS = 6;
export const traineeAt = (i: number, t: number) => {
  const k = beatK('teach', t);
  if (k < -0.1 || k > 1.12) return null;
  const head = lerp(TEACH_L - 4.5, TEACH_L + 9, smooth((k + 0.05) / 0.8));
  const d = head - i * 0.6;
  if (d < 0) return null;
  const fade = 1 - smooth((k - 1.0) / 0.16);
  // past the gate: on to a place in the yard rows (6 across, 4 deep), facing the north block
  const slot: P = [RAJABHAT[0] - 1.4 + (i % YARD_COLS) * 0.56, RAJABHAT[1] - 0.3 + Math.floor(i / YARD_COLS) * 0.55];
  if (d > TEACH_L) {
    const gate: P = TEACH_PATH[TEACH_PATH.length - 1];
    const len = Math.hypot(slot[0] - gate[0], slot[1] - gate[1]);
    const u = Math.min(1, (d - TEACH_L) / Math.max(len, 0.01));
    return {x: lerp(gate[0], slot[0], u), z: lerp(gate[1], slot[1], u), rot: u < 1 ? Math.atan2(slot[0] - gate[0], slot[1] - gate[1]) : Math.PI, moving: u < 1, fade};
  }
  const p = along(TEACH_PATH, d);
  const s = (i % 2 ? 1 : -1) * 0.2;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, moving: true, fade};
};
export {RAJABHAT};

// ------------------------------------------------------------------ grow: the old campus (2511 college -> MSU)
export const MSU_BLOCKS: [number, number, number, number, number][] = [
  [MSU[0] - 1.8, MSU[1] + 1.2, 2.2, 0.8, 3],
  [MSU[0] + 1.6, MSU[1] + 1.2, 2.2, 0.8, 3],
  [MSU[0] - 2.4, MSU[1] - 1.6, 1.6, 0.8, 4],
  [MSU[0] + 0.2, MSU[1] - 2.2, 2.4, 0.9, 4],
  [MSU[0] - 4.0, MSU[1] + 1.4, 1.4, 0.8, 3],
];
export const msuK = (j: number, Y: number) => smooth((Y - 1968.2 - j * 1.8) / 2.2);
export {MSU};

// ------------------------------------------------------------------ nadun (2522): the find in the rice field
export const DIGGERS = 7;
/** where the casket comes up: at the mound's foot on the camera's side (the mound would hide it at its centre) */
export const FIND: P = [STUPA[0] + 1.1, STUPA[1] + 1.0];
export const diggerAt = (i: number, t: number) => {
  const k = beatK('nadun', t);
  if (k < -0.15 || k > 1.15) return null;
  const a = (i / DIGGERS) * Math.PI * 2 + 0.4;
  // they walk in to the mound, dig, and step back as the casket comes up
  const r = 0.9 + 1.4 * (1 - smooth((k + 0.1) / 0.3)) + 0.45 * smooth((k - 0.45) / 0.15);
  return {x: FIND[0] + Math.cos(a) * r, z: FIND[1] + Math.sin(a) * r, rot: Math.atan2(-Math.cos(a), -Math.sin(a)), digging: k > 0.18 && k < 0.5, fade: smooth((k + 0.15) / 0.12) * (1 - smooth((k - 1.0) / 0.14))};
};
/** the reliquary comes up out of the ground (the cover's casket, at its real small size), glows, is carried away */
export const findK = (t: number) => {
  const k = beatK('nadun', t);
  return {up: smooth((k - 0.38) / 0.25), glow: smooth((k - 0.55) / 0.12), gone: smooth((k - 0.86) / 0.22)};
};

// ------------------------------------------------------------------ that (ราว 2528-2530): Phra That Na Dun rises
export const thatK = (Y: number) => smooth((Y - 1983.2) / 3.4);
export const thatH = (0.24 + 1.25 * 3.14) * THAT_S;
export const BUILDERS = 14;
export {NADUN, THAT_S};

// ------------------------------------------------------------------ univ (9 ธ.ค. 2537): students fill the old campus lawn
export const STUDENTS = 32;
const LAWN: P = [MSU[0] + 0.2, MSU[1] + 3.2];
export const studentAt = (i: number, t: number) => {
  const k = beatK('univ', t);
  if (k < -0.1 || k > 1.15) return null;
  const row = Math.floor(i / 8);
  const col = i % 8;
  const dest: P = [LAWN[0] - 2.3 + col * 0.66, LAWN[1] - 0.6 + row * 0.55];
  const from: P = [i % 2 ? LAWN[0] + 7 : LAWN[0] - 7, dest[1] + 0.8];
  const u = smooth((k + 0.05 - (col % 4) * 0.05 - row * 0.04) / 0.55);
  return {x: lerp(from[0], dest[0], u), z: lerp(from[1], dest[1], u), rot: u < 1 ? (i % 2 ? -Math.PI / 2 : Math.PI / 2) : Math.PI, moving: u < 1, fade: 1 - smooth((k - 1.0) / 0.15)};
};
export const flagK = (t: number) => smooth((beatK('univ', t) - 0.35) / 0.35);
export {LAWN};

// ------------------------------------------------------------------ wian (payoff): candles round Phra That Na Dun
export const CANDLERS = 36;
const R_WIAN = 1.6 * THAT_S + 0.65;
export const candlerAt = (i: number, t: number) => {
  const a = (i / CANDLERS) * Math.PI * 2 + (t - STORY.at('wian')[0]) * 0.16;
  return {x: NADUN[0] + Math.cos(a) * R_WIAN, z: NADUN[1] + Math.sin(a) * R_WIAN, rot: -a};
};
export const wianK = (t: number) => smooth((beatK('wian', t) + 0.02) / 0.2);

export const ACTORS: Actor[] = [
  {
    id: 'reliquary',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_S * 0.8,
    tall: COVER_S * 3.1,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, COVER_S * 1.4, h.z];
    },
  },
  {
    id: 'monks',
    during: [5.4, 7.6],
    size: 1.2,
    minInFrame: 0.8,
    at: (t) => {
      const p = circlerAt(3, t);
      return p ? [p.x, 0.3, p.z] : [STUPA[0], 0.3, STUPA[1]];
    },
  },
  {
    id: 'settlers',
    during: [8.8, 14.2],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = settlerAt(2, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'stilt-houses', during: [15.4, 19.8], size: 3.5, at: () => [2.0, 0.5, 1.5]},
  {
    id: 'trainees',
    during: [20.6, 25.4],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = traineeAt(4, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'sprawl', during: [26.4, 33.4], size: 12, at: () => [-4, 0.5, -3]},
  {id: 'casket-found', role: 'callback', during: [35.0, 38.4], size: 1.2, at: () => [FIND[0], 0.5, FIND[1]]},
  {id: 'phra-that', during: [39.4, 42.3], size: 2.6, tall: thatH - 1.0, at: () => [NADUN[0], 1.0, NADUN[1]]},
  {
    id: 'students',
    during: [44.0, 48.0],
    size: 1.6,
    at: (t) => {
      const p = studentAt(12, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'candles',
    during: [49.2, 54.0],
    size: 1.6,
    at: (t) => {
      const p = candlerAt(CANDLERS / 4, t);
      return [p.x, 0.3, p.z];
    },
  },
];
void CHAMPA;
