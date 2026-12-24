// Pure position math for Phatthalung's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import type {NoraPose} from './nora';
import {
  BRIDGE, CALLBACK_AT, CALL_H, CHAIBURI, COVER_AT, COVER_H, LAMPAM, STAGE, STAR_FORT, STATION, THA_SAMET, WANG,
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
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ------------------------------------------------------------------ the cover: the giant Nora dancer (legend scale)
/** the dancer is ~2.3 units tall at scale 1 (nora.tsx) */
export const NORA_H = 2.3;
export const COVER_S = COVER_H / NORA_H;
/** kneels in the wai khru, rises 0.5-1.6 s with the arms opening, dances from 1.6 s; sinks away 2.7-3.7 s (>= 1 s) */
export const heroPose = (t: number): NoraPose & {k: number} => ({
  crouch: 1 - smooth((t - 0.45) / 1.1),
  spread: smooth((t - 0.8) / 0.9),
  dance: smooth((t - 1.5) / 0.6),
  phase: t * 3.4,
  k: 1 - smooth((t - 2.7) / 1.0),
});
export {COVER_AT};

// ------------------------------------------------------------------ Chaiburi: the town and the star fort go up
/** the star fort's earth walls rise through the beat (counter 1620-1660); after the town leaves (the lampam beat) they
 *  slump to a ruin */
export const fortK = (Y: number) => smooth((Y - 1623) / 24);
export const chaiGone = (t: number) => smooth((t - 14.8) / 1.4);
export const CHAI_HUTS = 16;
export const chaiHut = (j: number): P => {
  const a = (j / CHAI_HUTS) * Math.PI * 2 + hash(j) * 0.3;
  const r = 1.6 + hash(j + 9) * 1.8;
  return [CHAIBURI[0] + Math.cos(a) * r, CHAIBURI[1] + 0.6 + Math.sin(a) * r * 0.8];
};
export const chaiHutK = (j: number, Y: number) => smooth((Y - 1626 - (j % 8) * 3.2) / 4);
/** builders carry earth from the hill foot to the fort walls and back */
export const BUILDERS = 14;
const QUARRY: P = [CHAIBURI[0] - 4.6, CHAIBURI[1] - 1.4];
export const builderAt = (i: number, t: number) => {
  const k = beatK('chaiburi', t);
  if (k < -0.15 || k > 1.2) return null;
  const ph = (t * 0.32 + i / BUILDERS) % 1;
  const out = ph < 0.5;
  const u = smooth(out ? ph / 0.5 : 1 - (ph - 0.5) / 0.5);
  const a = (i / BUILDERS) * Math.PI * 2;
  const dest: P = [STAR_FORT[0] + Math.cos(a) * 2.3, STAR_FORT[1] + Math.sin(a) * 2.3];
  const src: P = [QUARRY[0] + (i % 3) * 0.5, QUARRY[1] + (i % 4) * 0.45];
  return {
    x: lerp(src[0], dest[0], u),
    z: lerp(src[1], dest[1], u),
    rot: Math.atan2(dest[0] - src[0], dest[1] - src[1]) + (out ? 0 : Math.PI),
    load: out,
  };
};
export {CHAIBURI, STAR_FORT};

// ------------------------------------------------------------------ the stand at Khlong Tha Samet (2328)
/** the Burmese column comes down from the north edge to the canal, halts at the water, and falls back */
export const warAt = (t: number) => {
  const k = beatK('war', t);
  const come = smooth((k + 0.1) / 0.5);
  const back = smooth((k - 0.7) / 0.3);
  return {
    /** the head of the Burmese columns: down the tracks from the north edge to the canal's north bank, then back */
    head: -66.0 + come * 7.0 - back * 4.4,
    back: back > 0.02,
    k,
    fade: smooth((k + 0.15) / 0.12) * (1 - smooth((k - 1.05) / 0.12)),
  };
};
/** three Burmese columns strung out along their tracks (spearmen 1.05 apart, a banner near each head) */
export const WAR_COLS = [-3.0, 0, 3.0];
export const WAR_COL_N = 11;
export const burmaMan = (c: number, j: number, t: number) => {
  const w = warAt(t);
  const z = w.head - j * 1.3 - Math.abs(WAR_COLS[c]) * 0.25;
  if (z < -63.5) return null;
  return {x: THA_SAMET[0] + 0.4 + WAR_COLS[c] + (hash(c * 31 + j) - 0.5) * 0.18, z, rot: w.back ? Math.PI : 0, moving: !(w.k > 0.42 && w.k < 0.72)};
};
/** the townsmen in two strung-out lines behind a stockade on the canal's south bank */
export const SIAM_N = 24;
export const siamMan = (i: number): P => {
  const row = i % 2;
  const n = Math.floor(i / 2);
  return [THA_SAMET[0] - 4.4 + n * 0.78 + row * 0.39 + (hash(i + 5) - 0.5) * 0.12, THA_SAMET[1] + 1.35 + row * 1.1 + (hash(i + 9) - 0.5) * 0.12];
};
export const STOCKADE_Z = THA_SAMET[1] + 0.75;

// ------------------------------------------------------------------ the move to บ้านลำปำ: boats in from the lake
/** from the lake down the shore to the canal mouth; they stop in the water off the mouth */
export const ARRIVE_LANE: P[] = [[65.0, -8.0], [64.4, -3.0], [63.6, 0.6]];
const ARRIVE_L = lengthOf(ARRIVE_LANE);
export const ARRIVE_BOATS = 5;
export const arriveBoatAt = (i: number, t: number) => {
  const k = beatK('lampam', t);
  const u = (k - 0.08 - i * 0.07) / 0.55;
  if (u < 0 || k > 1.15) return null;
  const d = smooth(Math.min(1, u)) * (ARRIVE_L - i * 0.9);
  const p = along(ARRIVE_LANE, d);
  const off = (i % 2 ? 0.5 : -0.5) * smooth(d / 4);
  return {x: p.x + off, z: p.z, rot: p.rot, landed: u >= 1};
};
/** the stilt houses of Lampam go up along the shore and the canal */
export const LAMPAM_HUTS = 14;
export const lampamHut = (j: number): P => [LAMPAM[0] - 2.4 + (j % 7) * 0.9 + hash(j) * 0.3, LAMPAM[1] - 1.6 + Math.floor(j / 7) * 1.4 + hash(j + 3) * 0.3];
export const lampamHutK = (j: number, Y: number) => smooth((Y - 1803 - (j % 7) * 1.4 - Math.floor(j / 7) * 2.2) / 3.5);
export const watWangK = (Y: number) => smooth((Y - 1808) / 6);
/** the families come up from the landing to the houses */
export const SETTLERS = 10;
const LANDING_P: P = [59.6, -1.2];
export const settlerAt = (i: number, t: number) => {
  const k = beatK('lampam', t);
  const u = (k - 0.6 - (i % 4) * 0.05) / 0.32;
  if (u < 0 || k > 1.15) return null;
  const dest = lampamHut(i);
  const e = smooth(u);
  return {
    x: lerp(LANDING_P[0], dest[0], e),
    z: lerp(LANDING_P[1], dest[1] + 0.5, e),
    rot: Math.atan2(dest[0] - LANDING_P[0], dest[1] - LANDING_P[1]),
    moving: u < 1,
  };
};

// ------------------------------------------------------------------ the governors' palaces and the lake trade
export const oldPalaceK = (Y: number) => smooth((Y - 1868) / 4);
export const newPalaceK = (Y: number) => smooth((Y - 1885) / 5);
/** sailing traders up and down the lake off Lampam, a string each way */
export const TRADERS = 6;
export const traderAt = (i: number, t: number) => {
  const k = beatK('wang', t);
  if (k < -0.12 || k > 1.12) return null;
  const north = i % 2 === 0;
  const z0 = north ? 10 : -22;
  const dir = north ? -1 : 1;
  const z = z0 + dir * ((k + 0.12) * 14 + Math.floor(i / 2) * 3.6);
  const x = north ? 66.8 : 64.4;
  return {x, z, rot: north ? Math.PI : 0};
};
/** two canal boats loading at the palace landing */
export const canalBoatAt = (i: number, t: number) => {
  const k = beatK('wang', t);
  if (k < -0.12 || k > 1.12) return null;
  const u = smooth((k - 0.1 - i * 0.25) / 0.45);
  return {x: lerp(62.6, 57.4 - i * 1.2, u), z: lerp(1.3, 0.3 - i * 0.25, u), rot: -Math.PI / 2 - 0.2};
};
export {WANG};

// ------------------------------------------------------------------ the railway and the move to คูหาสวรรค์
export const TRAIN = {t0: 28.0, dur: 4.6, dir: 1 as const, modern: false};
/** the summit chedi of Khao Ok Thalu (2453) is up by the time the line comes */
export const chediK = (Y: number) => smooth((Y - 1911.2) / 1.4);
/** the families walk in from Lampam along the road to the station town */
export const MOVERS = 12;
const MOVE_ROUTE: P[] = [[21.4, -5.4], [17.0, -1.6], [12.0, 1.2], [6.0, 1.4]];
const MOVE_L = lengthOf(MOVE_ROUTE);
export const moverAt = (i: number, t: number) => {
  const k = beatK('rail', t);
  if (k < 0.3 || k > 1.25) return null;
  const d = (k - 0.3) * MOVE_L * 1.25 - i * 0.7;
  if (d < 0) return null;
  const p = along(MOVE_ROUTE, Math.min(MOVE_L, d));
  const s = (i % 2 ? 0.25 : -0.25);
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, moving: d < MOVE_L};
};
export {STATION};

// ------------------------------------------------------------------ the 80th-birthday bridge across the lake
const BR_L = lengthOf(BRIDGE);
export const BRIDGE_L = BR_L;
/** the deck runs out from both shores in the first part of the beat; drawn on the beat, the counter holds on 2550 */
export const deckK = (t: number, Y: number) => (Y < 2005 ? 0 : Y > 2008 ? 1 : smooth((beatK('bridge', t) + 0.06) / 0.42));
export const BR_CARS = 8;
export const carAt = (i: number, t: number) => {
  const k = beatK('bridge', t);
  if (k < 0.35 && t < 46) return null;
  const east = i % 2 === 0;
  const s = ((t - 42.2) * 3.4 + (i >> 1) * (BR_L / 4)) % BR_L;
  const d = east ? s : BR_L - s;
  const p = along(BRIDGE, Math.max(0, d));
  const lane = east ? 0.18 : -0.18;
  return {x: p.x - Math.sin(p.rot) * 0 , z: p.z + lane, rot: east ? Math.PI / 2 : -Math.PI / 2, fade: smooth(s / 2) * (1 - smooth((s - BR_L + 2) / 2))};
};

// ------------------------------------------------------------------ the payoff: the Nora stage and the giant's return
export const STAGE_DANCERS = 3;
export const stageDancerPose = (i: number, t: number): NoraPose => ({crouch: 0, spread: 1, dance: 1, phase: t * 3.4 + i * 0.9});
export const CROWD = 30;
export const crowdAt = (i: number): P => {
  // an arc on the open, east-north-east side of the stage, toward the camera and clear of ทล.4047
  const a = -1.4 + ((i % 15) / 14) * 1.5 + (hash(i) - 0.5) * 0.06;
  const r = 2.1 + Math.floor(i / 15) * 0.6 + hash(i + 7) * 0.15;
  return [STAGE[0] + Math.cos(a) * r, STAGE[1] + Math.sin(a) * r];
};
export const stageK = (t: number, Y: number) => (Y < 2018 ? 0 : smooth((beatK('nora', t) + 0.08) / 0.12));
export const CALL_S = CALL_H / NORA_H;
/** the giant rises out of the plain beside the mountain (>= 1 s), dances through the payoff and the end */
export const callRise = (t: number) => smooth((t - 46.6) / 1.5);
export const callPose = (t: number): NoraPose => ({
  crouch: 1 - smooth((t - 47.4) / 1.2),
  spread: smooth((t - 47.8) / 1.0),
  dance: smooth((t - 48.6) / 0.8),
  phase: t * 2.6,
});
export {CALLBACK_AT, STAGE};

export const ACTORS: Actor[] = [
  {
    id: 'nora-giant',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_H * 0.25,
    tall: COVER_H * 0.5,
    at: () => [COVER_AT[0], COVER_H * 0.5, COVER_AT[1]],
  },
  {
    id: 'builders',
    during: [3.4, 8.4],
    size: 1.6,
    minInFrame: 0.8,
    at: (t) => {
      const p = builderAt(3, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'stand',
    during: [9.0, 14.4],
    size: 2.4,
    minInFrame: 0.8,
    at: (t) => {
      const w = warAt(t);
      return [THA_SAMET[0] + 0.4, 0.4, Math.max(-63, w.head) + 0.8];
    },
  },
  {
    id: 'arrive-boats',
    during: [15.4, 20.2],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = arriveBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'traders',
    during: [21.0, 26.2],
    size: 1.4,
    minInFrame: 0.6,
    at: (t) => {
      const p = canalBoatAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'movers',
    during: [29.4, 32.2],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = moverAt(4, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'sprawl', during: [33.2, 40.0], size: 6, at: () => [0, 0.5, 3]},
  {
    id: 'bridge-cars',
    during: [43.0, 45.2],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      // the car nearest the middle of the shot
      let best: [number, number, number] | null = null;
      for (let i = 0; i < BR_CARS; i++) {
        const p = carAt(i, t);
        if (p && p.fade > 0.5 && (!best || Math.abs(p.x - 48) < Math.abs(best[0] - 48))) best = [p.x, 1.0, p.z];
      }
      return best;
    },
  },
  {id: 'stage', during: [46.4, 53.8], size: 1.6, at: () => [STAGE[0], 0.8, STAGE[1]]},
  {
    id: 'giant-return',
    role: 'callback',
    during: [48.2, 56.4],
    size: CALL_H * 0.25,
    tall: CALL_H * 0.5,
    at: () => [CALLBACK_AT[0], CALL_H * 0.5, CALLBACK_AT[1]],
  },
];
