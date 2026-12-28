// Pure position math for Uthai Thani's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  COVER_AT, COVER_FROM, COVER_L, HILL, LANDING, LICK, MARKET, MOVE_PATH, PAVILION, RAFT_FROM, RAFT_TO, RICE_LANE, RIVER,
  RIVER_W, ROYAL_LANE, STAIR, THONGDI_HOME, THONGDI_LAND, UTHAI_KAO,
} from './places';
import {STORY} from './timeline';

type P = [number, number];
export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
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
/** a point `d` along `pts`, pushed `side` units off the line (+ = to the right of the direction of travel) */
export const offsetAlong = (pts: P[], d: number, side: number) => {
  const p = along(pts, d);
  return {x: p.x - Math.cos(p.rot) * side, z: p.z + Math.sin(p.rot) * side, rot: p.rot};
};

// ------------------------------------------------------------------ the cover: the tiger (legend scale)
/** stalks in from the west over 0-2.2 s, plants and roars 2.0-2.8 s; sinks away 2.7-3.7 s (≥ 1 s, before the camera closes) */
export const heroPose = (t: number) => {
  const run = smooth(t / 2.3);
  const x = lerp(COVER_FROM[0], COVER_AT[0], run);
  const z = lerp(COVER_FROM[1], COVER_AT[1], run);
  const roar = smooth((t - 1.9) / 0.5) * (1 - smooth((t - 3.0) / 0.5));
  const step = t * 1.15 * (1 - run * 0.55);
  const walk = 1 - smooth((t - 1.8) / 0.4);
  const k = 1 - smooth((t - 2.7) / 1.0);
  return {x, z, roar, step, walk, k};
};
export {COVER_AT, COVER_L};

// ------------------------------------------------------------------ the old town at บ้านอุทัยเก่า (Sukhothai era)
/** the stockade posts rise round the town site over the beat, the houses go up inside it */
export const STOCKADE_R = 2.4;
export const STOCKADE_N = 36;
export const stockadeK = (i: number, t: number) => smooth((beatK('oldtown', t) - 0.08 - (i / STOCKADE_N) * 0.5) / 0.12);
export const OLD_HOUSES: P[] = [
  [-0.9, -0.6], [0.6, -0.9], [1.2, 0.5], [-0.3, 0.9], [-1.4, 0.6], [0.1, -0.1], [1.5, -0.2], [-0.8, -1.5],
].map(([x, z]) => [UTHAI_KAO[0] + x, UTHAI_KAO[1] + z] as P);
export const oldHouseK = (j: number, t: number, Y: number) =>
  Y > 1300 ? 1 : smooth((beatK('oldtown', t) - 0.3 - j * 0.07) / 0.14);
/** builders carry posts in from the field to the stockade line */
export const BUILDERS = 10;
export const builderAt = (i: number, t: number) => {
  const k = beatK('oldtown', t);
  if (k < -0.1 || k > 1.1) return null;
  const a = (i / BUILDERS) * Math.PI * 2 + 0.4;
  const ph = (t * 0.32 + i * 0.37) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const r = lerp(STOCKADE_R + 1.5, STOCKADE_R - 0.35, smooth(u));
  return {x: UTHAI_KAO[0] + Math.cos(a) * r, z: UTHAI_KAO[1] + Math.sin(a) * r, rot: Math.atan2(-Math.cos(a), -Math.sin(a)) + (ph < 0.5 ? 0 : Math.PI), carry: ph < 0.5};
};

// ------------------------------------------------------------------ บ้านสะแกกรัง: ทองดี's family comes down by boat and builds
const TD_LANE: P[] = [...RIVER.slice(32, 37), [0.2, -2.6], THONGDI_LAND];
const TD_L = lengthOf(TD_LANE);
export const familyBoatAt = (t: number) => {
  const k = beatK('thongdi', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = smooth((k + 0.05) / 0.55);
  return {...along(TD_LANE, u * TD_L), landed: u >= 0.999};
};
/** the family's stilt house goes up after they land */
export const homeK = (t: number, Y: number) => (Y > 1740 ? 1 : smooth((beatK('thongdi', t) - 0.52) / 0.3));
/** บ้านสะแกกรัง grows west of the family's house: three houses rise on the roll from the thongdi beat to the market (2274 to
 *  2376 runs 100 years in a second, so they grow by the clock over 1.2 s each, not on the engine's 6-year ramp, which pops) */
export const VILLAGE_HOUSES: [number, number][] = [[-5.42, 1.99], [-6.55, 2.45], [-5.0, 4.62]];
export const VILLAGE_T0 = STORY.at('thongdi')[1] + 0.1;
export const villageK = (i: number, t: number) => smooth((t - VILLAGE_T0 - i * 0.35) / 1.2);
export const FAMILY = 4;
export const familyAt = (i: number, t: number) => {
  const k = beatK('thongdi', t);
  const u = (k - 0.5 - i * 0.04) / 0.22;
  if (u < 0 || k > 1.1) return null;
  const dest: P = [THONGDI_HOME[0] + 0.5 - (i % 2) * 1.0, THONGDI_HOME[1] + 0.8 + (i >> 1) * 0.3];
  const e = smooth(u);
  return {x: lerp(THONGDI_LAND[0] - 0.4, dest[0], e), z: lerp(THONGDI_LAND[1], dest[1], e), rot: Math.atan2(dest[0] - THONGDI_LAND[0], dest[1] - THONGDI_LAND[1]), moving: u < 1};
};

// ------------------------------------------------------------------ 2376: the rice market
const RICE_L = lengthOf(RICE_LANE);
export const RICE_BOATS = 7;
/** loaded rice boats come down the river and tie up along the market bank in a line */
export const riceBoatAt = (i: number, t: number) => {
  const k = beatK('market', t);
  if (k < -0.1) return null;
  const u = clamp01((k + 0.1 - i * 0.07) / 0.55);
  const stop = RICE_L - 0.3 - i * 0.55;
  const p = offsetAlong(RICE_LANE, smooth(u) * stop, -0.34);
  return {...p, moored: u >= 1};
};
/** people from the old town walk the west road in to the market, strung out */
const MOVE_L = lengthOf(MOVE_PATH);
export const MOVERS = 14;
export const moverAt = (i: number, t: number) => {
  const k = beatK('market', t);
  if (k < -0.05 || k > 1.05) return null;
  const d = (k * 1.25 - i * 0.07) * MOVE_L;
  if (d < 0 || d > MOVE_L) return null;
  const p = along(MOVE_PATH, d);
  const s = (i % 2 ? 1 : -1) * 0.22;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};
/** the market's stalls on the west bank, behind the landing, and their sellers */
export const STALLS: P[] = Array.from({length: 7}, (_, j) => [MARKET[0] - 0.7 + (j % 4) * 0.45, MARKET[1] - 2.6 + Math.floor(j / 4) * 0.6 + (j % 4) * 0.3] as P);
export const stallK = (j: number, t: number, Y: number) => (Y > 1834 ? 1 : smooth((beatK('market', t) - 0.15 - j * 0.05) / 0.15));

// ------------------------------------------------------------------ the raft houses (เรือนแพ) along both banks
const RAFT_LANE: P[] = RIVER.slice(RAFT_FROM, RAFT_TO + 1);
const RAFT_L = lengthOf(RAFT_LANE);
export const RAFT_N = 36;
/** the raft houses' scale: two rows (one per bank) must leave the channel open on a 130 m river */
export const RAFT_S = 0.72;
/** each raft house: its spot (alternating banks, moored 0.33 off the centreline with a gangway ashore, so the channel stays open), its year */
export const RAFTS = Array.from({length: RAFT_N}, (_, i) => {
  const side = i % 2 ? 1 : -1;
  const d = 0.8 + (i * (RAFT_L - 1.6)) / (RAFT_N - 1) + (hash(i) - 0.5) * 0.3;
  const p = offsetAlong(RAFT_LANE, d, side * (RIVER_W / 2 - 0.32));
  // the first ten tie up in the 2376 market (on the beat), the next ten in the 2449 visit (on the beat), the rest in the
  // grow beat (the counter runs 2450-2520 there, so none appears on a year the counter jumps over)
  const wave = i < 10 ? 0 : i < 20 ? 1 : 2;
  return {x: p.x, z: p.z, rot: p.rot, side, wave, i};
});
export const raftK = (r: (typeof RAFTS)[number], t: number, Y: number) => {
  if (r.wave === 0) return Y > 1834 ? 1 : smooth((beatK('market', t) - 0.3 - r.i * 0.04) / 0.16);
  if (r.wave === 1) return Y > 1907 ? 1 : Y < 1834 ? 0 : smooth((beatK('visit', t) - 0.02 - (r.i - 10) * 0.03) / 0.12);
  return smooth((Y - 1912 - (r.i - 20) * 3) / 3);
};

// ------------------------------------------------------------------ 2449: the royal boats come up to the landing
const ROYAL_L = lengthOf(ROYAL_LANE);
export const ROYAL_BOATS = 5;
export const royalBoatAt = (i: number, t: number) => {
  const k = beatK('visit', t);
  if (k < -0.1 || k > 1.15) return null;
  const u = smooth((k + 0.08) / 0.62);
  const d = u * (ROYAL_L - 0.6) - i * 1.25;
  if (d < 0) return null;
  return {...along(ROYAL_LANE, d), moored: u >= 0.999};
};
/** the crowd waiting on the bank by the landing */
export const BANK_CROWD = 16;
export const bankCrowdAt = (i: number): P => {
  const j = i % 8;
  const row = i >> 3;
  return [LANDING[0] - 1.3 - row * 0.38 - (j % 2) * 0.1, LANDING[1] - 1.2 + j * 0.36];
};
/** the hilltop mondop of the Buddha footprint (พ.ศ. 2448) and the bell (2443): they stand from the visit on */
export const mondopK = (t: number, Y: number) => (Y > 1907 ? 1 : Y < 1834 ? 0 : smooth((beatK('visit', t) - 0.4) / 0.25));

// ------------------------------------------------------------------ 2522: the pavilion and the statue on the crown
/** the pavilion rises over the first part of the beat (the counter holds on 2522: driven by the beat) */
export const pavilionK = (t: number, Y: number) => (Y > 1980 ? 1 : Y < 1978 ? 0 : smooth((beatK('statue', t) + 0.02) / 0.32));
/** the curtain over the statue drops (the unveiling) */
export const unveilK = (t: number, Y: number) => (Y > 1980 ? 1 : Y < 1978 ? 0 : smooth((beatK('statue', t) - 0.5) / 0.16));
/** people climb the stair from the temple yard to the crown, strung out */
export const CLIMBERS = 12;
export const climberAt = (i: number, t: number) => {
  const k = beatK('statue', t);
  if (k < -0.05 || k > 1.1) return null;
  const u = ((k * 0.9 + i * 0.083) % 1);
  return {x: lerp(STAIR[0][0], STAIR[1][0], u), z: lerp(STAIR[0][1], STAIR[1][1], u), u, rot: Math.atan2(STAIR[1][0] - STAIR[0][0], STAIR[1][1] - STAIR[0][1])};
};
export {PAVILION, HILL};

// ------------------------------------------------------------------ 2534: the animals at the salt lick of Huai Kha Khaeng
/** a tigress and two cubs walk out of the forest to the lick (the cover's tiger, at life scale: the callback) */
export const TIGER_S = 0.9;
export const tigerAt = (i: number, t: number) => {
  const k = beatK('heritage', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = smooth((k + 0.02) / 0.7);
  const from: P = [LICK[0] - 3.0, LICK[1] - 1.6];
  const to: P = [LICK[0] + 0.4, LICK[1] + 0.2];
  const off = i === 0 ? [0, 0] : [-0.7 * i, 0.5 * (i % 2 ? 1 : -1)];
  return {
    x: lerp(from[0], to[0], u) + off[0],
    z: lerp(from[1], to[1], u) + off[1],
    rot: Math.atan2(to[0] - from[0], to[1] - from[1]),
    step: t * 1.6 + i * 0.3,
    walk: u < 0.999 ? 1 : 0,
  };
};
/** wild elephants and gaur graze across the far side of the lick */
export const HERD = 7;
export const herdAt = (i: number, t: number) => {
  const k = beatK('heritage', t);
  if (k < -0.1 || k > 1.1) return null;
  const ele = i < 3;
  const u = k * 0.5 + i * 0.05;
  const x = LICK[0] - 1.6 + u * 3.4 + (ele ? 0 : 0.6);
  const z = LICK[1] + (ele ? 1.6 : 2.6) + Math.sin(i * 2.1) * 0.3;
  return {x, z, rot: Math.PI / 2, ele, step: t * 0.8 + i};
};

// ------------------------------------------------------------------ the payoff: longtail boats at dusk past the raft houses
const DUSK_LANE: P[] = RIVER.slice(35, 42);
const DUSK_L = lengthOf(DUSK_LANE);
export const LONGTAILS = 4;
export const longtailAt = (i: number, t: number) => {
  const t0 = STORY.at('rafts')[0] - 0.6;
  if (t < t0 || t > 60) return null;
  const dir = i % 2 ? 1 : -1;
  const v = 0.9;
  const d0 = (i * DUSK_L) / LONGTAILS;
  let d = (d0 + (t - t0) * v) % DUSK_L;
  if (dir < 0) d = DUSK_L - d;
  const p = offsetAlong(DUSK_LANE, d, dir * 0.04);
  return {x: p.x, z: p.z, rot: p.rot + (dir < 0 ? Math.PI : 0), fade: smooth(Math.min(d, DUSK_L - d) / 1.2)};
};
/** the raft lamps and the hill's lights come on with the night, and by the payoff whatever the hour */
export const dusk = (t: number, night: number) => Math.max(night, smooth((t - STORY.at('rafts')[0]) / 3.0) * 0.6);

/** an actor's window: from when the camera has arrived in the beat to just before it leaves */
const win = (id: string, lead = 1.6, tail = 0.4): [number, number] => {
  const [a, b] = STORY.at(id);
  return [a + lead, b - tail];
};

export const ACTORS: Actor[] = [
  {
    id: 'tiger',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_L * 0.55,
    tall: COVER_L * 0.62,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, COVER_L * 0.25, h.z];
    },
  },
  {
    id: 'builders',
    during: win('oldtown', 0.6),
    size: 2.6,
    minInFrame: 0.8,
    at: () => [UTHAI_KAO[0], 0.4, UTHAI_KAO[1]],
  },
  {
    id: 'family-boat',
    during: win('thongdi', 0.6, 0),
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = familyBoatAt(t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {
    id: 'rice-boats',
    during: win('market', 1.0),
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = riceBoatAt(2, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {
    id: 'royal-boats',
    during: win('visit'),
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = royalBoatAt(0, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {id: 'sprawl', during: win('grow'), size: 10, at: () => [2, 0.5, 8]},
  {
    id: 'climbers',
    during: win('statue'),
    size: 1.2,
    minInFrame: 0.7,
    at: (t, ctx) => {
      const p = climberAt(5, t);
      return p ? [p.x, (ctx.ground ? ctx.ground(p.x, p.z) : 0) + 0.3, p.z] : null;
    },
  },
  {
    id: 'tigress',
    role: 'callback',
    during: win('heritage'),
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = tigerAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'longtails',
    during: win('rafts'),
    size: 1.2,
    minInFrame: 0.5,
    // the group: whichever longtail is nearest the market landing, where the shot looks
    at: (t) => {
      let best: [number, number, number] | null = null;
      let bd = Infinity;
      for (let i = 0; i < LONGTAILS; i++) {
        const p = longtailAt(i, t);
        if (!p || p.fade < 0.5) continue;
        const d = Math.hypot(p.x - LANDING[0], p.z - LANDING[1]);
        if (d < bd) {
          bd = d;
          best = [p.x, 0.2, p.z];
        }
      }
      return best;
    },
  },
];
void MARKET;
void HILL;
