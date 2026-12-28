// Pure position math for Samut Sakhon's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CUT, DUSK_AT, HERO_AT, HERO_S, KHOKKHAM_OLD, MARKET, MOUND_R, MOUTH, PIER_MC, PIER_TC, RAIL, RAKER_AT, RD35, SALT_EAST, SALT_WEST,
  STATION, THACHIN, THACHIN_W, inSea,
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
/** the distance along `pts` of the point on it nearest p */
export const projD = (pts: P[], p: P) => {
  let best = Infinity;
  let bestD = 0;
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    const u = clamp01(((p[0] - ax) * (bx - ax) + (p[1] - az) * (bz - az)) / (len * len));
    const dd = Math.hypot(p[0] - ax - u * (bx - ax), p[1] - az - u * (bz - az));
    if (dd < best) {
      best = dd;
      bestD = acc + u * len;
    }
    acc += len;
  }
  return bestD;
};
/** a point `off` to the side of the path at distance d (positive = the left bank looking downstream) */
export const beside = (pts: P[], d: number, off: number) => {
  const p = along(pts, d);
  return {x: p.x + Math.cos(p.rot) * off, z: p.z - Math.sin(p.rot) * off, rot: p.rot};
};
/** everything of a close beat shrinks away over ~0.9 s after its beat ends (never gone in one frame) */
export const fadeAfter = (id: string, t: number) => 1 - smooth((t - STORY.at(id)[1] + 0.1) / 0.9);
/** and grows in over ~0.6 s from shortly before its beat starts */
export const fadeIn = (id: string, t: number, lead = 0.6) => smooth((t - STORY.at(id)[0] + lead) / 0.6);
const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// ------------------------------------------------------------------ the cover: the giant raker and his mound of salt
/** he pulls the rake back and pushes it up the mound's flank, ~1.4 strokes a second */
export const rakeK = (t: number) => Math.sin(t * 4.4);
/** the mound grows a little with every stroke over the opening */
export const moundK = (t: number) => 0.82 + 0.18 * smooth(t / 2.6);
/** both sink into the pans over 1.3 s as the camera leaves for บ้านท่าจีน (the luma rule: never a cut) */
export const heroK = (t: number) => 1 - smooth((t - 2.5) / 1.3);
export const HERO_ROT = -1.95; // he faces west-north-west, toward his mound

// ------------------------------------------------------------------ ราว 2091: บ้านท่าจีน, the junks' landing
const D_MC = projD(THACHIN, PIER_MC);
/** the left bank looking downstream is the town's (north-east) bank here */
const BANK = THACHIN_W * 0.5;
/** the jetty: from the bank at the pier out over the water */
export const JETTY: [P, P] = (() => {
  const a = beside(THACHIN, D_MC, BANK + 0.35);
  const b = beside(THACHIN, D_MC, 0.2);
  return [[a.x, a.z], [b.x, b.z]];
})();
/** junks moored off the town's bank, bows upstream (sails struck) */
export const MOORED: {x: number; z: number; rot: number}[] = [-1.3, 1.1].map((dd) => {
  const p = beside(THACHIN, D_MC + dd, 0.25);
  return {...p, rot: p.rot + Math.PI};
});
/** one junk sails up from the mouth and moors at the jetty during the beat */
export const arrivingJunk = (t: number) => {
  const k = beatK('port', t);
  const u = smooth((k + 0.25) / 0.75);
  const p = beside(THACHIN, D_MC + 0.05 + (1 - u) * 7.0, 0.22);
  return {x: p.x, z: p.z, rot: p.rot + Math.PI, sail: 1 - 0.7 * smooth((k - 0.4) / 0.2)};
};
/** a second junk comes in later in the beat and moors downstream of the others (the trade growing as the town is raised) */
export const secondJunk = (t: number) => {
  const k = beatK('port', t);
  const u = smooth((k - 0.3) / 0.6);
  const p = beside(THACHIN, D_MC + 2.3 + (1 - u) * 6.0, 0.25);
  return {x: p.x, z: p.z, rot: p.rot + Math.PI, sail: 1 - 0.7 * smooth((k - 0.82) / 0.15)};
};
/** ราว 2091 the village is raised as the town of สาครบุรี: a timber stockade goes up round the governor's hall behind the
 *  landing (posts in turn, then the hall), gone long before the railway era */
export const STOCKADE: P = [0.35, -0.75];
export const STOCKADE_R = 0.45;
export const STOCKADE_POSTS = 24;
export const postK = (j: number, Y: number) => smooth((Y - (1546.4 + (j / STOCKADE_POSTS) * 2.6)) / 0.5) * (1 - smooth((Y - 1790) / 20));
export const hallK = (Y: number) => smooth((Y - 1548.6) / 1.4) * (1 - smooth((Y - 1790) / 20));
/** the godown the porters carry the cargo to (a timber store behind the landing, gone with its era) */
export const GODOWN: P = [1.55, -0.95];
// v5: the porters start on the jetty's deck, where the junk lies alongside, and carry the loads up past the stalls
const PORT_PATH: P[] = [JETTY[1], JETTY[0], [0.9, 0.1], GODOWN];
const PORT_L = lengthOf(PORT_PATH);
export const PORTERS = 14;
/** porters carry loads on shoulder poles from the jetty to the godown and walk back empty, strung out along the path */
export const porterAt = (i: number, t: number) => {
  const u = ((t * 0.16 + i / PORTERS) % 1 + 1) % 1;
  const out = u < 0.5;
  const d = out ? smooth(u * 2) * PORT_L : (1 - smooth((u - 0.5) * 2)) * PORT_L;
  const p = along(PORT_PATH, d);
  const side = (i % 2 ? 1 : -1) * 0.09;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: out ? p.rot : p.rot + Math.PI, loaded: out};
};

/** the shortest distance from (x, z) to a polyline */
export const distTo = (pts: P[], x: number, z: number) => {
  let best = Infinity;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const dx = bx - ax;
    const dz = bz - az;
    const u = clamp01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
    best = Math.min(best, Math.hypot(x - ax - u * dx, z - az - u * dz));
  }
  return best;
};
/** old Mahachai's shophouse row (the railway era), the market and the station: the village keeps clear of all of them */
const ROW_AT: P[] = Array.from({length: 8}, (_, i) => [1.9 + (i % 4) * 0.58, -0.15 + Math.floor(i / 4) * -0.7 + (i % 4) * 0.3] as P);
const TC_D = projD(THACHIN, PIER_TC);
const freeAt = (x: number, z: number, r: number) =>
  !inSea(x, z) &&
  distTo(THACHIN, x, z) > BANK + 0.22 + r &&
  distTo(CUT, x, z) > 0.95 + r &&
  distTo(RAIL, x, z) > 0.45 + r &&
  distTo(PORT_PATH, x, z) > 0.3 + r &&
  Math.hypot(x - STOCKADE[0], z - STOCKADE[1]) > STOCKADE_R + 0.2 + r &&
  Math.hypot(x - GODOWN[0], z - GODOWN[1]) > 0.6 + r &&
  Math.hypot(x - STATION[0], z - STATION[1]) > 1.0 + r &&
  Math.hypot(x - MARKET[0], z - MARKET[1] + 0.6) > 0.95 + r &&
  Math.hypot(x - FORT_AT[0], z - FORT_AT[1]) > 0.65 + r &&
  ROW_AT.every(([rx, rz]) => Math.hypot(x - rx, z - rz) > 0.42 + r) &&
  [1.3, 2.9].every((dd) => {
    const q = beside(THACHIN, D_MC + dd, BANK + 0.75);
    return Math.hypot(x - q.x, z - q.z) > 0.85 + r;
  }) &&
  (() => {
    const q = beside(THACHIN, TC_D, -(BANK + 0.35));
    return Math.hypot(x - q.x, z - q.z) > 0.5 + r;
  })();
const FORT_AT: P = [-0.6, -0.15];
/** v5 ([local]: "one house and one jetty on bare ground"): บ้านท่าจีน as a riverside village, stilt houses along both banks
 *  facing the water, half of them there before the clip and the rest going up through the port beat; they stay as the old
 *  riverside community of the later town */
export type House = {x: number; z: number; rot: number; s: number; y0: number; i: number};
export const PORT_HOUSES: House[] = (() => {
  const out: House[] = [];
  let n = 0;
  for (const side of [1, -1])
    for (const row of [0, 1])
      for (let dd = -4.2; dd <= 3.6; dd += 0.62) {
        n++;
        const off = side * (BANK + 0.5 + row * 0.62);
        const p = beside(THACHIN, D_MC + dd + row * 0.3, off);
        if (!freeAt(p.x, p.z, 0.24)) continue;
        if (out.some((h) => Math.hypot(h.x - p.x, h.z - p.z) < 0.56)) continue;
        // the house fronts the river (its +z toward the water)
        out.push({x: p.x, z: p.z, rot: p.rot + (side > 0 ? -Math.PI / 2 : Math.PI / 2), s: 0.9 + 0.2 * hash(n * 3), y0: 0, i: n});
      }
  // the nearer half (to the jetty) stood before the clip; the rest go up through the beat, nearest first
  const byD = [...out].sort((a, b) => Math.hypot(a.x - JETTY[0][0], a.z - JETTY[0][1]) - Math.hypot(b.x - JETTY[0][0], b.z - JETTY[0][1]));
  byD.forEach((h, j) => {
    h.y0 = j < byD.length / 2 ? 1530 : 1542.6 + ((j - byD.length / 2) / (byD.length / 2)) * 7.5;
  });
  return out;
})();
/** stalls on the bank either side of the jetty's foot, goods heaped under their awnings */
export const PORT_STALLS: {x: number; z: number; rot: number}[] = [-0.75, -0.45, 0.5, 0.82].map((dd) => {
  const p = beside(THACHIN, D_MC + dd, BANK + 0.42);
  return {x: p.x, z: p.z, rot: p.rot - Math.PI / 2};
});
/** coconut palms and nipa behind and between the houses */
export const PORT_TREES: {x: number; z: number; s: number; nipa: boolean}[] = (() => {
  const out: {x: number; z: number; s: number; nipa: boolean}[] = [];
  let n = 0;
  for (const side of [1, -1])
    for (let dd = -4.6; dd <= 4.0; dd += 0.34) {
      n++;
      const nipa = hash(n * 7) < 0.4;
      const off = side * (nipa ? BANK + 0.26 : BANK + 1.75 + 0.7 * hash(n * 5));
      const p = beside(THACHIN, D_MC + dd + 0.15 * hash(n), off);
      if (!freeAt(p.x, p.z, nipa ? 0.05 : 0.12)) continue;
      if (PORT_HOUSES.some((h) => Math.hypot(h.x - p.x, h.z - p.z) < (nipa ? 0.36 : 0.45))) continue;
      if (PORT_STALLS.some((h) => Math.hypot(h.x - p.x, h.z - p.z) < 0.4)) continue;
      if (out.some((h) => Math.hypot(h.x - p.x, h.z - p.z) < 0.25)) continue;
      out.push({x: p.x, z: p.z, s: 0.8 + 0.4 * hash(n * 11), nipa});
    }
  return out;
})();

/** v5 ([local]: the moves at 9, 21 and 27 s crossed bare ground): hamlets of stilt houses and palms on the land the camera
 *  crosses between beats, from the farmland along the cut's route, the turn from the canal to the pans and the run from the
 *  pans to the town. Picked offline (camera.projectAt over every key of the clip): each is in frame during a move and in no
 *  frame of 14.95-20.55 s or 21.95-26.05 s, so the canal and salt scenes stay as they were; on land, clear of the rivers, the
 *  cut, the line, the roads, the pans, the camps and the town. They stood before the clip and stay. */
export const HAMLET_HOUSES: P[] = [[2.51, -13.62], [3.21, -13.07], [3.48, -13.92], [3.79, 2.88], [4.22, -13.45], [4.08, -7.23], [4.26, -6.43], [4.13, 3.76], [4.14, 8.62], [4.85, -8.31], [4.76, 4.18], [4.85, 8.6], [5.94, -10.73], [6.03, 1.56], [6.27, -9.5], [6.53, 2.15], [6.4, 5.7], [7, -11.28], [6.83, -10.01], [6.81, -5.82], [7.03, 6.4], [6.77, 7.61], [6.8, 11.66], [7.49, 2.01], [7.32, 5.78], [7.58, 6.94], [7.34, 7.91], [8.06, -11.18], [8.06, -10.08], [8.15, 1.47], [8.13, 5.87], [7.95, 7.43], [8.58, 0.98], [9.58, -12.86], [9.7, -7.9], [9.65, -1.35], [9.53, 3.21], [9.75, 8.75], [9.64, 10.27], [10.08, -12.41], [10.08, -8.52], [10.28, -1.88], [10.22, 3.1], [10.35, 8.49], [10.38, 9.57], [10.34, 10.21], [10.78, -13.28], [10.91, -8.55], [10.95, -0.63], [10.66, 3.58], [10.84, 4.26], [10.83, 9.15], [11.33, -14.07], [11.54, -12.82], [11.55, -8.57], [11.47, -7.94], [11.41, -1.34], [11.44, 2.97], [11.43, 8.66], [11.29, 9.59], [11.26, 10.31], [11.96, -13.58], [11.83, 4.69], [12.06, 8.96], [12.94, -10.52], [13.06, -9.54], [12.91, 0.39], [12.92, 1.52], [13.49, -11.18], [13.65, -10.25], [13.75, 0.7], [13.71, 5.95], [13.54, 6.87], [14.23, -11.42], [14.1, -10.74], [14.01, 1.42], [14.25, 5.64], [14.23, 7.43], [14.54, -10.16], [14.46, -0.11], [14.55, 1.02], [14.83, 1.9], [14.55, 6.16], [15.23, -11.18], [15.3, 1.32], [15.27, 5.86], [15.68, 6.85], [16.41, -13.36], [16.49, 3.51], [16.38, 4.11], [16.33, 9.75], [16.86, -13.92], [16.7, -0.75], [16.87, 2.96], [16.91, 4.8], [17.58, -14.13], [17.26, -13.31], [17.39, -2.88], [17.36, -1.79], [17.31, -1.19], [17.51, 3.11], [17.22, 3.75], [17.49, 4.58], [17.58, 8.72], [17.5, 9.52], [18.13, -2.84], [18.03, -2.09], [17.96, 3.98], [18.33, -14.05], [18.69, -13.38], [18.5, -1.43], [18.47, 3.16], [18.58, 4.22], [18.3, 4.88], [18.44, 8.92], [19.08, -12.7], [18.96, -2.59], [19.13, 3.5], [19.78, -4.58], [20.06, -4.01], [20.73, -4.83], [25.54, -7.25], [28.33, -5.55], [29.36, -5.35], [30.61, -8.14], [30.6, -7.48], [31.32, -7.25], [31.79, -8.49], [31.76, -7.83], [32.63, -7.04], [33.93, -4.69], [33.94, -4.09], [34.32, -5.16], [35.1, -10.55], [35.13, -9.66], [35.09, -5.77], [35.03, -5.07], [35, -4.28], [35.66, -10.29], [35.37, -3.63], [36.25, -9.49], [36, -5.68], [36.57, -4.23], [37.32, -6.85], [37.86, -8.32], [38.16, -7.44], [38.7, -8.64], [38.91, -7.78], [38.8, -6.77], [39.35, -7.24], [39.46, -6.36], [39.88, -7.59], [39.94, -6.95]];
export const HAMLET_TREES: P[] = [[1.83, -13], [1.87, -6.4], [1.88, -5.84], [2.04, -5.18], [2.41, -12.5], [2.39, -11.81], [2.4, -8.96], [3.04, -13.34], [3.22, 2.91], [3.56, -12.73], [4.34, -8.95], [4.03, -7.95], [4.06, 2.55], [4.56, -7.59], [4.65, -6.75], [4.76, -6.21], [4.8, 4.77], [5.28, -13.96], [5.13, -9.58], [5.32, -9.02], [5.25, -7.92], [5.3, -7.55], [5.33, -6.94], [5.19, 2.03], [5.47, 2.61], [5.16, 3.97], [5.46, 9.66], [5.8, -13.89], [5.69, -9.04], [6.04, -8.6], [5.81, -6.9], [5.83, 2.56], [5.85, 3.61], [5.71, 4.34], [5.76, 4.76], [5.71, 5.14], [5.74, 7.37], [5.97, 8.09], [6.02, 10.6], [6.4, -11.84], [6.31, -9.01], [6.28, -6.16], [6.22, 5.05], [6.51, 6.17], [6.83, -10.87], [6.93, -9.11], [7.34, -11.99], [7.37, -9.08], [7.52, 2.58], [7.43, 8.4], [7.41, 12.28], [8.12, -11.79], [7.96, 2.02], [7.92, 8.15], [8.51, -12.38], [8.59, -9.22], [8.51, -8.41], [8.79, 4.28], [8.45, 4.85], [8.78, 8.9], [9.04, -11.96], [9.05, -9.18], [9.1, -8.59], [9.13, 0.45], [9.19, 1.02], [9.04, 2.12], [9.31, 2.86], [9.16, 4.69], [9.31, 6.87], [9.3, 7.26], [9.08, 7.85], [9.12, 8.35], [9, 9.64], [9.11, 10.06], [9.58, -8.94], [9.63, -0.4], [9.85, 3.66], [9.86, 5.4], [9.51, 8.08], [10.23, -11.85], [10.41, 2.49], [10.44, 3.48], [10.43, 5.2], [10.13, 9.17], [10.7, -9.07], [10.79, -2.31], [10.87, 2.67], [10.72, 5.44], [10.86, 8.14], [10.92, 9.82], [11.33, -13.37], [11.52, -12.28], [11.38, -11.85], [11.36, 3.56], [11.38, 9.23], [12, -14.14], [12.04, -11.82], [11.99, -11.22], [12.09, -9.13], [11.92, -0.68], [11.79, 7.85], [12.64, -10.25], [12.36, -9.8], [12.49, -3.12], [12.48, -0.22], [12.47, 0.35], [12.43, 3.09], [12.62, 4.03], [12.55, 4.79], [12.31, 5.07], [12.55, 6.82], [12.61, 7.41], [12.5, 9.02], [13.06, -12.39], [13.01, -11.36], [13.07, -0.34], [12.99, 1.95], [12.92, 3.2], [12.81, 8.51], [13.43, 0.1], [13.56, 2.37], [14.21, -11.68], [14.01, -9.97], [14.09, -0.2], [14.29, 2.58], [14.08, 5.21], [14.11, 6.77], [14, 8.14], [14.29, 8.36], [14.61, -11.68], [14.62, -10.63], [15.24, -11.97], [15.12, 2.49], [15.19, 5.29], [15.75, -13.28], [15.81, -11.61], [15.74, -10.66], [15.88, -2.36], [15.69, -1.88], [15.82, -0.35], [15.64, 0.32], [15.78, 0.92], [15.95, 1.86], [15.72, 3.18], [15.72, 4.16], [15.88, 7.51], [15.65, 7.82], [16.3, -11.61], [16.27, -10.22], [16.34, -2.88], [16.16, -0.84], [16.35, 5.11], [16.22, 5.66], [16.23, 6.87], [16.25, 8.71], [16.26, 9.12], [16.75, -13.07], [16.91, -0.15], [16.81, 7.95], [17.33, -12.78], [17.57, -11.6], [17.34, -3.51], [17.33, 5.25], [17.4, 10.06], [17.76, -1.18], [18.1, 8.69], [18.58, -0.64], [18.44, 5.65], [18.89, -14.09], [19.16, -3.04], [19.14, -2.03], [19.18, -1.23], [19.11, 1.85], [18.91, 2.51], [19.23, 3], [18.96, 5.8], [19.74, -13.5], [19.51, -12.7], [19.54, -6.32], [19.43, -3.97], [19.54, -3.39], [19.67, -0.42], [19.55, 0.9], [19.6, 2.14], [20.22, -4.69], [20.54, -4.27], [23.5, -8.01], [26.18, -9.01], [26.27, -6.32], [26.7, -6.2], [29.12, -6.43], [29.67, -7.78], [30.19, -6.8], [30, -6.18], [30.09, -5.02], [30.54, -9.1], [30.42, -8.66], [30.68, -6.98], [31.32, -8.86], [31.07, -6.78], [31.26, -6.12], [31.54, -9.19], [32.96, -9.19], [32.81, -8.54], [33.26, -8.64], [33.21, -6.94], [33.44, -5.12], [33.17, -4.67], [33.75, -9.57], [33.83, -6.32], [34.48, -4.59], [34.81, -3.74], [35.67, -10.59], [35.72, -9], [35.55, -8.68], [35.9, -8.65], [36.12, -6.4], [36.16, -3.42], [36.77, -10.23], [36.72, -9.45], [36.69, -8.93], [36.74, -8.48], [36.65, -7.9], [36.85, -7], [36.76, -5.67], [36.57, -5.36], [37.29, -5.32], [37.28, -4.06], [37.85, -9.08], [37.71, -7.79], [37.82, -6.71], [38.31, -8.52], [38.16, -6.85], [39.33, -6.82], [40.64, -5.74]];

// ------------------------------------------------------------------ ราว 2247: the royal barge at โคกขาม
const OLD_L = lengthOf(KHOKKHAM_OLD);
/** the barge comes down the winding canal and stops where the prow broke (at ~60% of the beat) */
export const BREAK_K = 0.58;
const bargeD = (k: number) => {
  const s = clamp01((k + 0.12) / 0.8);
  return OLD_L * (0.08 + 0.52 * (1 - (1 - s) * (1 - s)));
};
export const bargeAt = (t: number) => {
  const k = beatK('barge', t);
  if (k < -0.2 || k > 1.25) return null;
  const p = along(KHOKKHAM_OLD, bargeD(k));
  return {...p, broken: smooth((k - BREAK_K) / 0.1), paddle: k < BREAK_K + 0.05};
};
/** the bough that overhangs the bend where the prow strikes (a little ahead of where the barge stops, on the outer bank) */
export const BOUGH = (() => {
  const d = bargeD(BREAK_K) + 0.8;
  const p = beside(KHOKKHAM_OLD, d, 0.85);
  return {x: p.x, z: p.z, rot: p.rot};
})();
/** the escort boats paddle behind the barge */
export const ESCORTS = 3;
export const escortAt = (i: number, t: number) => {
  const k = beatK('barge', t);
  if (k < -0.2 || k > 1.25) return null;
  const d = bargeD(k) - 0.85 - i * 0.65;
  if (d < 0) return null;
  return {...along(KHOKKHAM_OLD, d), paddle: k < BREAK_K + 0.1};
};

// ------------------------------------------------------------------ ราว 2248: digging คลองมหาชัย
export const CUT_L = lengthOf(CUT);
/** the levy (~30,000 men) dug the cut in gangs, each its own stretch at the same time; every gang's face runs west across
 *  the beat and the stretches join into one canal at DIG_T1 (v4: one front racing the whole 7.7 km left the camera behind
 *  it, with no digger readable) */
export const GANGS = 7;
export const GANG_L = CUT_L / GANGS;
// the dig begins as the barge beat closes (its shot looks east of โคกขาม, away from the cut), so the first face is under way
// when the canal caption lands (lead, v4)
export const DIG_T0 = 15.0;
export const DIG_T1 = 20.3;
export const digP = (t: number) => clamp01((t - DIG_T0) / (DIG_T1 - DIG_T0));
/** distance along CUT of gang g's face */
export const faceD = (g: number, t: number) => GANG_L * (g + digP(t));
/** how far the water lags behind each face (seep water in the trench); it closes as the stretches join */
export const wetLag = (t: number) => 0.75 * (1 - smooth((t - (DIG_T1 - 0.4)) / 0.6));
/** kept for the soundtrack and older callers: the dug length of the cut */
export const digFront = (t: number) => CUT_L * digP(t);
export const waterTo = (t: number) => Math.max(0, digFront(t) - wetLag(t));
/** per gang (v4c, [local]: "thirty thousand" needs a mass): FACE_N hoeing packed across the face in two ranks, BANK_N on the
 *  banks behind it (diggers on the lip, carriers taking baskets out to the line), CHAIN_N in a basket line along each bank
 *  passing the earth back hand to hand to the spoil ridge; 36 a gang, 252 on the cut */
export const FACE_N = 10;
export const BANK_N = 14;
export const CHAIN_N = 12;
export const PER_GANG = FACE_N + BANK_N + CHAIN_N;
export const DIGGERS = GANGS * PER_GANG;
/** how far out the basket line stands, and the spoil ridge beyond it */
export const CHAIN_OFF = 1.05;
export const SPOIL_OFF = 1.38;
export type Digger = {x: number; z: number; y: number; rot: number; dig: boolean; carry: boolean; loaded: boolean; step: number; pass?: number};
const CUT_ROT = Math.atan2(CUT[1][0] - CUT[0][0], CUT[1][1] - CUT[0][1]);
export const diggerAt = (i: number, t: number): Digger | null => {
  const g = Math.floor(i / PER_GANG);
  const j = i % PER_GANG;
  if (g >= GANGS) return null;
  const start = g * GANG_L;
  const f = faceD(g, t);
  if (f - start < 0.2) return null;
  const done = digP(t) >= 1;
  const len = f - start;
  if (j < FACE_N) {
    // in the trench, two ranks of five hoeing the face (they trim the banks once the stretches join)
    const rank = Math.floor(j / 5);
    const d = Math.max(start + 0.08, f - 0.12 - rank * 0.2);
    const p = beside(CUT, d, ((j % 5) - 2) * 0.15 + (rank ? 0.07 : 0));
    return {x: p.x, z: p.z, y: -0.06, rot: CUT_ROT, dig: true, carry: false, loaded: false, step: 0};
  }
  if (j < FACE_N + BANK_N) {
    const b = j - FACE_N;
    const side = b % 2 ? 1 : -1;
    const row = b >> 1;
    // the rows close up while the stretch is short, so the whole gang is at work from the first second
    const gap = Math.max(0.16, Math.min(0.5, (len - 0.3) / 6));
    const d = Math.max(start + 0.1, f - 0.35 - row * gap);
    if (row % 2 === 0) {
      const p = beside(CUT, d, side * 0.5);
      return {x: p.x, z: p.z, y: 0, rot: CUT_ROT + (side > 0 ? -Math.PI / 2 : Math.PI / 2), dig: !done, carry: false, loaded: false, step: 0};
    }
    // a carrier with two baskets on a shoulder pole, from the trench out to the basket line and back
    const ph = (t * 0.55 + g * 0.31 + b * 0.17) % 1;
    const out = ph < 0.5;
    const u = out ? ph * 2 : 2 - ph * 2;
    const p = beside(CUT, d + 0.06, side * (0.45 + (CHAIN_OFF - 0.6) * smooth(u)));
    const rot = CUT_ROT + (side > 0 ? -Math.PI / 2 : Math.PI / 2) + (out ? Math.PI : 0);
    return {x: p.x, z: p.z, y: 0, rot, dig: false, carry: true, loaded: out, step: t * 1.8 + b * 0.3};
  }
  // the basket line: six a side standing along the bank, passing a basket back toward the spoil ridge
  const c = j - FACE_N - BANK_N;
  const side = c % 2 ? 1 : -1;
  const k = c >> 1;
  const gap = Math.max(0.15, Math.min(0.32, (len - 0.2) / 6));
  const d = Math.max(start + 0.08, f - 0.25 - k * gap);
  const p = beside(CUT, d, side * CHAIN_OFF);
  return {x: p.x, z: p.z, y: 0, rot: CUT_ROT + (side > 0 ? -Math.PI / 2 : Math.PI / 2), dig: false, carry: false, loaded: true, step: 0, pass: Math.sin(t * 3.2 + k * Math.PI)};
};
/** an earth boat per gang in the flooded stretch behind the face, poled back and forth with baskets of spoil */
export const earthBoatAt = (g: number, t: number) => {
  const start = g * GANG_L;
  const wetEnd = faceD(g, t) - wetLag(t) - 0.5;
  if (wetEnd - start < 0.9) return null;
  const ph = (t * 0.18 + g * 0.37) % 1;
  const u = ph < 0.5 ? ph * 2 : 2 - ph * 2;
  const d = start + 0.45 + (wetEnd - start - 0.45) * smooth(u);
  const p = beside(CUT, d, g % 2 ? 0.12 : -0.12);
  return {x: p.x, z: p.z, rot: CUT_ROT + (ph < 0.5 ? 0 : Math.PI)};
};
export const digK = (t: number) => fadeIn('canal', t, 0.8) * fadeAfter('canal', t);
/** each gang's camp beside its stretch: two thatched shelters, a cooking fire, men resting (v4: no bare grass by the face) */
export const campAt = (g: number) => {
  // the last gang's camp is on the far side (Rama II runs on the near one there)
  const p = beside(CUT, g * GANG_L + 0.05, (g === GANGS - 1 ? -CAMP_SIDE : CAMP_SIDE) * 2.35);
  return {x: p.x, z: p.z, rot: p.rot};
};
export const CAMP_SIDE = -1;

// ------------------------------------------------------------------ the salt pans (นาเกลือ)
export type Pan = {x: number; z: number; w: number; d: number; year: number; phase: number; early: boolean};
/** v4 (owner: the salt beat opened on bare ground): the pans round the salt camera are made before the beat opens, while the
 *  camera is still on the canal (on time, not on the year the counter jumps over), so the beat opens on worked pans */
export const SALT_FOCUS: P = [21.2, 18.4];
export const EARLY_R = 7.5;
export const EARLY_T = 20.9;
export const earlyK = (t: number) => smooth((t - EARLY_T) / 0.5);
const isEarly = (x: number, z: number) => Math.hypot(x - SALT_FOCUS[0], z - SALT_FOCUS[1]) < EARLY_R;
const panGrid = (b: {x0: number; x1: number; z0: number; z1: number}, seed: number): Pan[] => {
  const out: Pan[] = [];
  const W = 2.3;
  const Dp = 1.7;
  let k = seed;
  for (let x = b.x0 + W / 2; x < b.x1; x += W + 0.18)
    for (let z = b.z0 + Dp / 2; z < b.z1; z += Dp + 0.18) {
      k++;
      // the whole pan and a margin on land, clear of the river and its mouth
      const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]].map(([a, c]) => [x + (a * (W + 1.2)) / 2, z + (c * (Dp + 1.2)) / 2] as P);
      if (corners.some(([cx, cz]) => inSea(cx, cz))) continue;
      const nearRiver = Math.min(...[[x, z] as P].map((p) => {
        const d = projD(THACHIN, p);
        const q = along(THACHIN, d);
        return Math.hypot(q.x - p[0], q.z - p[1]);
      }));
      if (nearRiver < THACHIN_W / 2 + 2.2) continue;
      // the pans fill outward from the mouth across the salt beat (the counter runs 1790-1880)
      const dist = Math.hypot(x - MOUTH[0], z - MOUTH[1]);
      const early = isEarly(x, z);
      // an early pan's year is the canal beat's last (its clearing falls inside years the counter shows)
      out.push({x, z, w: W, d: Dp, year: early ? 1711.6 : 1791 + Math.min(80, dist * 1.6 + hash(k) * 10), phase: hash(k * 3 + 1), early});
    }
  return out;
};
export const PANS: Pan[] = [...panGrid(SALT_EAST, 0), ...panGrid(SALT_WEST, 1000)];
/** a pan's brine dries to salt and is raked up, round and round (0 brine, 1 white crust) */
export const crustK = (p: Pan, t: number) => 0.5 + 0.5 * Math.sin(t * 0.35 + p.phase * 6.28);
/** the windmills that lift the sea water into the pans (on the dikes nearest the camera's salt beat, and along the coast) */
export const WINDMILLS: P[] = ([[17.2, 17.0], [21.5, 15.4], [24.6, 19.0], [19.4, 21.6], [27.8, 16.6], [14.2, 20.6], [30.5, 21.0], [36, 18], [42, 22], [-14, 30], [-22, 32], [-30, 34]] as P[]).filter(([x, z]) => !inSea(x, z + 1.5));
/** the rakers working the pans in the salt beat */
export const SALT_RAKERS: {x: number; z: number; rot: number}[] = ([[18.4, 18.2], [20.2, 18.6], [22.8, 17.4], [19.2, 20.2], [23.6, 20.4], [21.2, 16.4], [25.8, 18.4], [21.0, 17.6], [22.0, 19.4], [20.4, 20.0], [23.2, 18.6], [19.8, 17.0]] as P[]).map(([x, z], i) => ({x, z, rot: -Math.PI / 2 + (i % 2 ? 0.4 : -0.5)}));
/** small salt heaps in the pans near the camera, raked up through the salt beat; they stay */
export const HEAPS: P[] = ([[18.9, 17.6], [20.8, 17.9], [22.2, 16.9], [19.8, 19.6], [23.0, 19.9], [24.4, 18.0], [21.6, 20.6], [17.6, 19.3]] as P[]);
export const heapK = (j: number, Y: number) => smooth((Y - (1796 + j * 9)) / 6);
/** salt boats carry the harvest up the Tha Chin from the mouth (the salt beat), loaded white */
export const SALT_BOATS = 3;
const MOUTH_D = projD(THACHIN, MOUTH);
export const saltBoatAt = (i: number, t: number) => {
  const k = beatK('salt', t);
  if (k < -0.2 || k > 1.25) return null;
  const d = MOUTH_D - 1.0 - (k + 0.2) * 5.0 - i * 1.3;
  const p = beside(THACHIN, d, i % 2 ? 0.25 : -0.22);
  return {x: p.x, z: p.z, rot: p.rot + Math.PI};
};
export const saltK = (t: number) => fadeIn('salt', t, 0.8) * fadeAfter('salt', t);

// ------------------------------------------------------------------ ราว 2447: the Tha Chin line reaches Mahachai
export const RAIL_L = lengthOf(RAIL);
/** the track is laid from the north-east toward the terminus through the beat's first years (1901-1904.6) */
// v5 ([local]: the caption is up over an empty canal): the line is laid on the clock from 25.9 s, north-east to south-west, so it
// reaches the terminus at 27.6 s as the camera arrives (the north-east stretches are off every frame before then)
export const TRACK_T: [number, number] = [25.9, 27.6];
export const trackTo = (t: number) => RAIL_L * smooth((t - TRACK_T[0]) / (TRACK_T[1] - TRACK_T[0]));
export const stationK = (t: number) => smooth((t - 27.0) / 0.7);
/** passengers waiting on the platform for the first train (they are there before it comes in) */
export const WAITING = 9;
export const waitK = (t: number) => smooth((t - 27.3) / 0.5) * (1 - smooth((t - 30.4) / 0.6));
/** the first train pulls in once the track reaches the station, and parks */
export const CARS = 4;
export const trainAt = (t: number, Y: number) => {
  if (Y < 1904.3) return null;
  const k = beatK('rail', t);
  const u = clamp01((k - 0.47) / 0.4);
  const head = RAIL_L - 0.45 - (1 - u) * (1 - u) * 7;
  return {head, moving: u < 0.999};
};
export const carAt = (j: number, head: number) => {
  const d = head - 0.48 - j * 0.86;
  const a = along(RAIL, d - 0.35);
  const b = along(RAIL, d + 0.35);
  return {x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, rot: Math.atan2(b.x - a.x, b.z - a.z)};
};
/** passengers leave the train for the pier and the ferry to ท่าฉลอม */
const TO_PIER: P[] = [[STATION[0] + 0.1, STATION[1] + 0.25], [MARKET[0] - 0.1, MARKET[1] + 0.3], JETTY[0]];
const TO_PIER_L = lengthOf(TO_PIER);
export const PASSENGERS = 8;
export const passengerAt = (i: number, t: number) => {
  const k = beatK('rail', t);
  if (k < 0.82 || k > 1.25) return null;
  const d = smooth((k - 0.84) / 0.3) * TO_PIER_L - i * 0.16;
  if (d < 0) return null;
  return {...along(TO_PIER, Math.min(d, TO_PIER_L - 0.05 * (i % 3))), walking: d < TO_PIER_L - 0.1};
};
/** the ferry to ท่าฉลอม crosses back and forth from the railway's time on */
const D_TC = projD(THACHIN, PIER_TC);
export const TC_JETTY: [P, P] = (() => {
  const a = beside(THACHIN, D_TC, -(BANK + 0.35));
  const b = beside(THACHIN, D_TC, -0.2);
  return [[a.x, a.z], [b.x, b.z]];
})();
export const ferryAt = (t: number) => {
  const u = (((t - 29.0) / 7) % 1 + 1) % 1;
  const v = u < 0.5 ? smooth(u * 2) : smooth((1 - u) * 2);
  const a = JETTY[1];
  const b = TC_JETTY[1];
  const rot = Math.atan2(b[0] - a[0], b[1] - a[1]) + (u < 0.5 ? 0 : Math.PI);
  return {x: lerp(a[0], b[0], v), z: lerp(a[1], b[1], v), rot, moving: v > 0.02 && v < 0.98};
};
export const ferryK = (Y: number) => smooth((Y - 1904) / 1.5);

// ------------------------------------------------------------------ the fishing fleet and the fish landings
/** the landing reach: the town's bank downstream of the pier */
export const BERTHS: {x: number; z: number; rot: number}[] = [0.9, 1.7, 2.5, 3.3, 4.1].map((dd) => {
  const p = beside(THACHIN, D_MC + dd, 0.3);
  return {...p, rot: p.rot + Math.PI};
});
/** the sheds on the bank behind the berths */
export const SHEDS: {x: number; z: number; rot: number}[] = [1.3, 2.9].map((dd) => {
  const p = beside(THACHIN, D_MC + dd, BANK + 0.75);
  return {...p, rot: p.rot};
});
/** trawler i comes up from the mouth to its berth in the fleet beat; afterwards it lies there */
export const trawlerAt = (i: number, t: number) => {
  const berth = D_MC + [0.9, 1.7, 2.5, 3.3, 4.1][i];
  const k = beatK('fleet', t);
  const u = smooth((k + 0.2 - i * 0.12) / 0.6);
  const p = beside(THACHIN, berth + (1 - u) * 9, 0.3);
  return {x: p.x, z: p.z, rot: p.rot + Math.PI, moving: u < 0.99};
};
export const fleetK = (Y: number) => smooth((Y - 1949) / 2);
/** porters carry baskets of fish from the berths up to the sheds */
export const FISH_PORTERS = 10;
export const fishPorterAt = (i: number, t: number) => {
  const b = BERTHS[i % BERTHS.length];
  const s = SHEDS[(i >> 1) % SHEDS.length];
  const a = beside(THACHIN, projD(THACHIN, [b.x, b.z]), BANK + 0.1);
  const u = ((t * 0.3 + hash(i) ) % 1 + 1) % 1;
  const out = u < 0.5;
  const v = out ? smooth(u * 2) : 1 - smooth((u - 0.5) * 2);
  return {x: lerp(a.x, s.x, v), z: lerp(a.z, s.z, v), rot: Math.atan2(s.x - a.x, s.z - a.z) + (out ? 0 : Math.PI), loaded: out};
};

// ------------------------------------------------------------------ 2516: ถนนพระรามที่ 2: the first cars over the Tha Chin
const RD_L = lengthOf(RD35);
const RD_CROSS = projD(RD35, [-12.9, 0.6]);
export const ROAD_CARS = 6;
export const roadCarAt = (i: number, t: number) => {
  const k = beatK('road', t);
  if (k < -0.1 || k > 1.3) return null;
  const dir = i % 2 ? -1 : 1;
  const d = RD_CROSS + dir * (-6 + (k + 0.1) * 11) - dir * Math.floor(i / 2) * 1.4;
  if (d < 0 || d > RD_L) return null;
  const p = along(RD35, d);
  const lane = dir * 0.12;
  return {x: p.x + Math.cos(p.rot) * lane, z: p.z - Math.sin(p.rot) * lane, rot: dir > 0 ? p.rot : p.rot + Math.PI};
};

// ------------------------------------------------------------------ the payoff at dusk
/** dusk over the payoff: 0 before the dusk beat, 1 near its end */
export const duskK = (t: number) => smooth((t - STORY.at('dusk')[0] + 0.4) / 3.5);
/** the callback: a raker at dusk rakes up a mound like the cover's, the mounds in a row behind him */
export const DUSK_MOUNDS: P[] = [0, 1, 2, 3, 4].map((j) => [DUSK_AT[0] - 1.6 + j * 1.05, DUSK_AT[1] - 0.6 + (j % 2) * 0.35] as P);
export const DUSK_RAKER: P = [DUSK_AT[0] + 0.5, DUSK_AT[1] + 0.55];
/** the trawlers head out of the mouth at dusk, lit */
export const OUTBOUND = 4;
export const outboundAt = (i: number, t: number) => {
  // strung out down the river, the lead boat reaching the mouth as the clip ends (moving steadily to the last frame)
  const d = MOUTH_D + 0.6 - (OUTBOUND - 1 - i) * 1.15 - (60 - t) * 0.42;
  if (d < MOUTH_D) {
    const p = beside(THACHIN, d, i % 2 ? 0.22 : -0.2);
    return {x: p.x, z: p.z, rot: p.rot};
  }
  // past the mouth, out into the bay toward the south
  const e = along(THACHIN, MOUTH_D);
  const r = d - MOUTH_D;
  return {x: e.x + r * 0.35 + (i % 2 ? 0.4 : -0.3), z: e.z + r * 0.94, rot: Math.atan2(0.35, 0.94)};
};

/** junks and sails on the bay before the motor age, so the sea is not empty in the early beats */
export const SAILS: P[] = ([[8, 36], [-12, 46], [24, 44], [-30, 52], [40, 40], [-4, 56]] as P[]).filter(([x, z]) => inSea(x, z));

export const ACTORS: Actor[] = [
  {
    id: 'giant-raker',
    role: 'hero',
    during: [0, 3.0],
    size: HERO_S * 0.3,
    tall: HERO_S * 0.55,
    at: () => [RAKER_AT[0] - 3, HERO_S * 0.5, RAKER_AT[1] - 2],
  },
  {
    id: 'junks-porters',
    during: [3.6, 9.0],
    size: 0.6,
    minInFrame: 0.6,
    at: (t) => {
      const j = arrivingJunk(t);
      return [j.x, 0.3, j.z];
    },
  },
  {
    id: 'royal-barge',
    during: [9.6, 15.3],
    size: 0.7,
    minInFrame: 0.6,
    at: (t) => {
      const b = bargeAt(t);
      return b ? [b.x, 0.3, b.z] : null;
    },
  },
  {
    id: 'diggers',
    during: [16.2, 20.8],
    size: 0.8,
    minInFrame: 0.6,
    // gang 0's face, the one the camera stays on
    at: (t) => {
      const p = beside(CUT, faceD(0, t) - 0.3, 0);
      return [p.x, 0.3, p.z];
    },
  },
  {
    id: 'salt-rakers',
    during: [21.8, 26.7],
    size: 0.6,
    minInFrame: 0.6,
    at: () => [SALT_RAKERS[2].x, 0.3, SALT_RAKERS[2].z],
  },
  {
    id: 'first-train',
    during: [29.5, 32.0],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const tr = trainAt(t, STORY.yearAt(t));
      if (!tr) return null;
      const c = carAt(0, tr.head);
      return [c.x, 0.4, c.z];
    },
  },
  {
    id: 'trawlers',
    during: [32.6, 37.3],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = trawlerAt(1, t);
      return [p.x, 0.3, p.z];
    },
  },
  {
    id: 'first-cars',
    during: [37.8, 42.4],
    size: 0.6,
    minInFrame: 0.5,
    at: (t) => {
      const p = roadCarAt(0, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  // the grow shot: the town spreads along Rama II (registered as what is being built)
  {id: 'sprawl', during: [42.6, 49.5], size: 14, at: () => [4, 0.5, -10]},
  {
    id: 'dusk-raker',
    role: 'callback',
    during: [49.9, 54.4],
    size: 0.8,
    at: () => [DUSK_RAKER[0] - 0.6, 0.4, DUSK_RAKER[1] - 0.3],
  },
];
export {MOUND_R, RAKER_AT};

/** a windmill near the salt camera is up before the beat (with the early pans); the rest rise in the salt beat's years */
export const millK = (i: number, t: number, Y: number) =>
  isEarly(WINDMILLS[i][0], WINDMILLS[i][1]) ? earlyK(t) : smooth((Y - 1792) / 6);

/** nipa palms and mangrove scrub on the banks of the cut, seen only in the canal scenes (they come in while the camera is on
 *  the barge and go while it is on the pans, so they never meet the houses of later eras) */
export type Plant = {x: number; z: number; s: number; rot: number; nipa: boolean};
export const BANK_PLANTS: Plant[] = (() => {
  const out: Plant[] = [];
  let n = 0;
  for (let d = 0.3; d < CUT_L - 0.3; d += 0.3)
    for (const side of [-1, 1]) {
      n++;
      const off = side * (1.8 + 1.2 * hash(n * 7 + 3));
      const p = beside(CUT, d + 0.2 * hash(n * 5), off);
      // clear of each gang's camp and its guards
      if (Array.from({length: GANGS}, (_, g) => campAt(g)).some((c) => Math.hypot(c.x - p.x, c.z - p.z) < 1.35)) continue;
      out.push({x: p.x, z: p.z, s: 0.75 + 0.5 * hash(n * 11), rot: hash(n * 13) * 6.28, nipa: hash(n * 17) < 0.55});
    }
  return out;
})();
export const plantK = (t: number) => smooth((t - 14.0) / 0.6) * (1 - smooth((t - 22.0) / 0.6));
