// Pure position math for Nakhon Nayok's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CADET_ROUTE, CALLBACK_AT, CALLBACK_S, COVER_AT, COVER_FROM, COVER_S, CRMA, DAM, DONG_LAKHON, DL_RX, DL_RZ, NAYOK_FIELDS,
  RAFT_LANE, TAKSIN,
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

// ------------------------------------------------------------------ the cover: the giant elephant (legend scale)
/** walks east down onto the plain over 0-2.6 s, lifts its trunk at 1.6-2.6 s; sinks away 2.7-3.7 s (≥ 1 s) */
export const heroPose = (t: number) => {
  const run = smooth(t / 2.8);
  const x = lerp(COVER_FROM[0], COVER_AT[0], run);
  const z = lerp(COVER_FROM[1], COVER_AT[1], run);
  const step = t * 2.2;
  const trunk = smooth((t - 1.5) / 0.6) * (1 - smooth((t - 2.6) / 0.5));
  const k = 1 - smooth((t - 2.7) / 1.0);
  return {x, z, step, trunk, k, rot: Math.atan2(COVER_AT[0] - COVER_FROM[0], COVER_AT[1] - COVER_FROM[1])};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ Dong Lakhon: the diggers round the oval
export const DIGGERS = 18;
/** the moat is dug round the oval over the beat (fraction of the ring dug) */
export const moatK = (t: number) => smooth((beatK('dvaravati', t) + 0.05) / 0.85);
/** the moat and rampart stay once dug (the ruin is still there) */
export const moatDone = (t: number) => (t > STORY.at('dvaravati')[1] ? 1 : moatK(t));
export const ovalAt = (a: number, s = 1): P => [DONG_LAKHON[0] + Math.cos(a) * DL_RX * s, DONG_LAKHON[1] + Math.sin(a) * DL_RZ * s];
/** a digger works at the moving head of the dug ring, the others strung behind along the dug moat */
export const diggerAt = (i: number, t: number) => {
  const k = beatK('dvaravati', t);
  if (k < -0.1 || k > 1.1) return null;
  const head = moatK(t) * Math.PI * 2;
  const a = head - (i / DIGGERS) * Math.max(0.6, head) - 0.3 + Math.PI * 0.5;
  // they stand on the inner bank, just inside the moat, carrying baskets of earth to the rampart
  const s = 0.86 + 0.06 * Math.sin(t * 2.4 + i * 1.7);
  const [x, z] = ovalAt(a, s);
  return {x, z, rot: a + Math.PI, step: t * 1.6 + i * 0.4};
};

// ------------------------------------------------------------------ the name legend: the families come back to the fields
export const FAMILIES = 14;
export const familyAt = (i: number, t: number) => {
  const k = beatK('nayok', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = clamp01((k + 0.05 - (i % 7) * 0.035) / 0.75);
  const lane = Math.floor(i / 7);
  const from: P = [NAYOK_FIELDS[0] - 8, NAYOK_FIELDS[1] - 1.5 + lane * 1.2];
  const to: P = [NAYOK_FIELDS[0] - 1.5 + (i % 7) * 0.7, NAYOK_FIELDS[1] - 0.6 + lane * 1.4];
  const e = smooth(u);
  const gap = (i % 7) * 0.65;
  return {x: lerp(from[0] - gap, to[0], e), z: lerp(from[1], to[1], e), rot: Math.atan2(to[0] - from[0], to[1] - from[1]), moving: u < 1, step: t * 1.5 + i * 0.3};
};
/** the buffalo walk with them, then pull the ploughs */
export const BUFFALO = 4;
export const buffaloAt = (i: number, t: number) => {
  const k = beatK('nayok', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = clamp01((k + 0.02 - i * 0.05) / 0.6);
  const from: P = [NAYOK_FIELDS[0] - 9 - i * 0.9, NAYOK_FIELDS[1] + 0.2 + (i % 2) * 0.8];
  const to: P = [NAYOK_FIELDS[0] + 0.5 + i * 1.6, NAYOK_FIELDS[1] + 1.4 + (i % 2) * 0.9];
  const e = smooth(u);
  // once there, they plough back and forth along the furrow
  const pl = u >= 1 ? Math.sin((t - STORY.at('nayok')[0]) * 1.2 + i) * 0.8 : 0;
  return {x: lerp(from[0], to[0], e) + pl, z: lerp(from[1], to[1], e), rot: u < 1 ? Math.PI / 2 : Math.cos((t - STORY.at('nayok')[0]) * 1.2 + i) > 0 ? Math.PI / 2 : -Math.PI / 2, moving: true};
};
/** the huts the families put up at the field edge (on beat: the counter runs 2-3 centuries here) */
export const hutK = (j: number, t: number) => (t > STORY.at('nayok')[1] ? 1 : smooth((beatK('nayok', t) - 0.45 - j * 0.07) / 0.25));
export const HUTS: P[] = [[NAYOK_FIELDS[0] - 2.6, NAYOK_FIELDS[1] - 2.0], [NAYOK_FIELDS[0] - 1.2, NAYOK_FIELDS[1] - 2.6], [NAYOK_FIELDS[0] + 0.6, NAYOK_FIELDS[1] - 2.4], [NAYOK_FIELDS[0] + 2.2, NAYOK_FIELDS[1] - 2.8]];

// ------------------------------------------------------------------ Phraya Tak's column east along the hills
export const MARCHERS = 32;
const marchHead = (t: number) => 14 + 30 * clamp01((beatK('taksin', t) + 0.05) / 1.1);
export const marcherAt = (i: number, t: number) => {
  const k = beatK('taksin', t);
  if (k < -0.08 || k > 1.08) return null;
  const d = marchHead(t) - 1.6 - Math.floor(i / 2) * 0.6;
  if (d < 0) return null;
  const p = along(TAKSIN, d);
  const s = i % 2 ? 0.22 : -0.22;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};
export const leaderAt = (t: number) => {
  const k = beatK('taksin', t);
  if (k < -0.08 || k > 1.08) return null;
  return along(TAKSIN, marchHead(t));
};

// ------------------------------------------------------------------ the academy at Khao Cha-ngok and the cadets' march
/** the buildings go up across the crma beat (the counter runs 2524-2528) */
export const crmaK = (j: number, t: number, Y: number) => (Y > 1986.6 ? 1 : t > STORY.at('crma')[1] ? 1 : smooth((beatK('crma', t) - 0.05 - j * 0.08) / 0.4));
export const CRMA_BLOCKS: {x: number; z: number; w: number; l: number; h: number; main?: boolean}[] = [
  {x: CRMA[0], z: CRMA[1] - 2.4, w: 4.2, l: 1.2, h: 1.1, main: true},
  {x: CRMA[0] - 3.4, z: CRMA[1] - 0.4, w: 1.0, l: 3.0, h: 0.8},
  {x: CRMA[0] + 3.4, z: CRMA[1] - 0.4, w: 1.0, l: 3.0, h: 0.8},
  {x: CRMA[0] - 4.4, z: CRMA[1] + 2.8, w: 2.6, l: 0.9, h: 0.6},
  {x: CRMA[0] + 4.4, z: CRMA[1] + 2.8, w: 2.6, l: 0.9, h: 0.6},
];
const CADET_L = lengthOf(CADET_ROUTE);
export const CADETS = 40;
/** two files, ~1 m apart in each file (0.6 units drawn: strung out, not a block), arriving on the parade ground */
export const cadetAt = (i: number, t: number) => {
  const k = beatK('cadets', t);
  if (k < -0.1 || k > 1.12) return null;
  const head = 10 + (CADET_L - 10) * clamp01((k + 0.05) / 0.95);
  const d = head - Math.floor(i / 2) * 0.6;
  if (d < 0) return null;
  const p = along(CADET_ROUTE, Math.min(CADET_L, d));
  const s = i % 2 ? 0.2 : -0.2;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, step: t * 2.2 + (i % 2) * Math.PI};
};
export const flagsK = (t: number, Y: number) => (Y < 1985.9 || Y > 1987 ? 0 : smooth((beatK('cadets', t) - 0.1) / 0.3));

// ------------------------------------------------------------------ the dam: RCC lifts, rollers, the reservoir
/** the wall rises in horizontal lifts over the dam beat (counter 1997-2005) */
export const wallK = (Y: number) => smooth((Y - 1998.0) / 6.2);
export const fillK = (Y: number) => smooth((Y - 2004.0) / 1.6);
/** the rollers and trucks on the lift while it builds */
export const workK = (Y: number) => smooth((Y - 1997.6) / 0.6) * (1 - smooth((Y - 2004.3) / 0.8));
export const spillK = (Y: number) => smooth((Y - 2005.2) / 1.0);
export const ROLLERS = 4;
export const rollerU = (i: number, t: number) => {
  const ph = (t * 0.12 + i * 0.27) % 1;
  return 0.08 + 0.84 * (ph < 0.5 ? ph * 2 : 2 - ph * 2);
};

// ------------------------------------------------------------------ rafting below the dam
const RAFT_L = lengthOf(RAFT_LANE);
export const RAFTS = 6;
export const raftAt = (i: number, t: number) => {
  const k = beatK('raft', t);
  if (k < -0.12 || k > 1.12) return null;
  const d = 9 + (k + 0.12) * 7 - i * 1.6;
  if (d < 0 || d > RAFT_L) return null;
  const p = along(RAFT_LANE, d);
  const wob = Math.sin(t * 3 + i * 1.3) * 0.12;
  return {x: p.x + wob, z: p.z, rot: p.rot + Math.sin(t * 2 + i) * 0.25};
};

// ------------------------------------------------------------------ dusk: the elephant comes back to the shore by the dam
export const callbackPose = (t: number) => {
  const [a, b] = STORY.at('dusk');
  const u = clamp01((t - a - 0.3) / (b - a - 1.5));
  // it comes out of the forest north of the shore, walking toward the camera (trunk and tusks to the camera, away from
  // the dam's west end at x 23.6, which its trunk used to reach into at 52-54 s)
  const from: P = [CALLBACK_AT[0] - 1.0, CALLBACK_AT[1] - 3.5];
  const e = smooth(u);
  const k = smooth((t - a + 0.2) / 1.2) * (1 - smooth((t - 54.6) / 1.2));
  const trunk = smooth((u - 0.85) / 0.15);
  return {x: lerp(from[0], CALLBACK_AT[0], e), z: lerp(from[1], CALLBACK_AT[1], e), rot: Math.atan2(CALLBACK_AT[0] - from[0], CALLBACK_AT[1] - from[1]), step: u < 1 ? t * 2 : 0, k, trunk};
};
export {CALLBACK_S, DAM};

export const ACTORS: Actor[] = [
  {
    id: 'giant-elephant',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_S * 1.4,
    tall: COVER_S * 2.6,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, COVER_S * 1.2, h.z];
    },
  },
  {
    id: 'diggers',
    during: [3.6, 7.4],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = diggerAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'families',
    during: [8.4, 11.8],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = familyAt(3, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'taksin-column',
    during: [12.6, 17.6],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = leaderAt(t);
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  {id: 'sprawl', during: [18.6, 25.8], size: 10, at: () => [0, 0.5, -3]},
  {id: 'academy', during: [26.6, 30.2], size: 3.5, at: () => [CRMA[0], 0.6, CRMA[1]]},
  {
    id: 'cadets',
    during: [31.0, 34.8],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = cadetAt(6, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'dam-wall', during: [37.0, 41.2], size: 5, tall: 4.6, at: () => [DAM[0], 1.0, DAM[1]]},
  {
    id: 'rafts',
    during: [42.0, 46.2],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = raftAt(2, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {
    id: 'elephant-back',
    role: 'callback',
    during: [48.0, 53.2],
    size: CALLBACK_S * 1.2,
    tall: CALLBACK_S * 2.6,
    at: (t) => {
      const p = callbackPose(t);
      return [p.x, CALLBACK_S, p.z];
    },
  },
];
