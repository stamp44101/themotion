// Pure data: the hand-placed ground dressing that fills the middle of the clip (owner, via [local] on PR #125: "the middle is
// too empty"). The cover's field (a -1e9 clearing of radius 31.5 round the reliquary) keeps the engine's forest off the whole
// middle of the tile, so the plain the settlers cross, the college's ground and the fields round Na Dun were bare. These trees,
// bushes, villages and the pond are drawn in Landmarks.tsx and claimed in the occupancy map (index.ts footprints), so no house,
// road or modern block is ever placed on them.
import {
  CHAMPA, CHAMPA_RX, CHAMPA_RZ, MAIN, MSU, NADUN, PILLAR, R2040, R213, R23SW, RAJABHAT, SETTLE_LANE, TEACH_LANE, TILE, WAT_MAHACHAI,
} from './places';

type P = [number, number];
const distSeg = (p: P, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz);
};
const distLine = (p: P, pts: P[]) => Math.min(...pts.slice(1).map((b, i) => distSeg(p, pts[i], b)));
/** a small deterministic random (mulberry32) so the dressing is the same in every frame and every render */
const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const ROADS: P[][] = [MAIN, R213, R23SW, R2040];
const offRoad = (p: P, d: number) => ROADS.every((r) => distLine(p, r) > d);

// ---- the founding pond: กุดนางใย, east of the first town (the decree's "บ้านลาดกุดยางใหญ่", later written กุดนางใย; the MSU
// note puts กุดนางใย and หนองกระทุ่ม east of the first town's mound). Drawn as one pond between the settlers' track and the town.
export const POND_C: P = [10.6, -1.6];
export const POND: P[] = [
  [8.4, -1.2], [8.9, -2.6], [10.2, -3.4], [11.9, -3.3], [13.1, -2.3], [13.0, -0.9], [11.8, -0.1], [10.0, 0.1],
];

// ---- villages (Lao stilt houses with their trees): along the settlers' way, round Na Dun, and on the plain between
export type Hut = {x: number; z: number; rot: number; i: number; from: number};
const hutsAt = (cx: number, cz: number, n: number, seed: number, from: number): Hut[] => {
  const r = rng(seed);
  return Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2 + r() * 0.6;
    const d = 0.9 + r() * 1.1;
    return {x: cx + Math.cos(a) * d, z: cz + Math.sin(a) * d, rot: r() * 1.2, i: i + seed, from};
  }).filter((h) => offRoad([h.x, h.z], 1.0));
};
export const VILLAGES: Hut[] = [
  // on the plain the camera crosses from Na Dun to the university
  ...hutsAt(-12.0, 17.0, 6, 11, 1870),
  ...hutsAt(4.5, 17.5, 5, 23, 1870),
  // round Na Dun: the farmers whose rice field held the stupa, and the village by the Phra That's park
  ...hutsAt(4.6, 29.2, 6, 37, 1870),
  ...hutsAt(-15.6, 36.6, 5, 41, 1870),
  ...hutsAt(3.2, 37.6, 4, 53, 1870),
];
export const VILLAGE_C: [number, number][] = [[-12.0, 17.0], [4.5, 17.5], [4.6, 29.2], [-15.6, 36.6], [3.2, 37.6]];

// ---- trees and bushes
export type Tree = {x: number; z: number; s: number; bush: boolean; tint: number; zone: 'plain' | 'town' | 'college' | 'south'};
const inTile = (p: P) => p[0] > TILE.x0 + 1.5 && p[0] < TILE.x1 - 1.5 && p[1] > TILE.z0 + 1.5 && p[1] < TILE.z1 - 2.5;
const inKLC = (p: P) => p[0] < -21 && p[1] > 2;
const nearVillage = (p: P, d: number) => VILLAGE_C.some(([x, z]) => Math.hypot(p[0] - x, p[1] - z) < d);

const scatter = (zone: Tree['zone'], box: [number, number, number, number], n: number, seed: number, ok: (p: P) => boolean, bushShare: number): Tree[] => {
  const r = rng(seed);
  const out: Tree[] = [];
  for (let tries = 0; out.length < n && tries < n * 30; tries++) {
    const p: P = [box[0] + r() * (box[1] - box[0]), box[2] + r() * (box[3] - box[2])];
    if (!inTile(p) || inKLC(p) || !offRoad(p, 1.1) || !ok(p)) continue;
    if (out.some((q) => Math.hypot(q.x - p[0], q.z - p[1]) < 0.75)) continue;
    const bush = r() < bushShare;
    out.push({x: p[0], z: p[1], s: bush ? 0.45 + r() * 0.3 : 0.75 + r() * 0.55, bush, tint: r(), zone});
  }
  return out;
};

/** the plain the settlers cross from Roi Et (east of the town): open dipterocarp woodland and scrub, kept off the track,
 *  the pond, the first houses round the pillar and Wat Mahachai. Gone as the modern town spreads (1945-1958). */
const PLAIN = scatter('plain', [3, 36, -9, 19], 210, 7, (p) =>
  distLine(p, SETTLE_LANE) > 1.25 &&
  Math.hypot(p[0] - POND_C[0], p[1] - POND_C[1]) > 3.1 &&
  Math.hypot(p[0] - 1.5, p[1] - 1.0) > 9.0 &&
  Math.hypot(p[0] - PILLAR[0], p[1] - PILLAR[1]) > 2.5 &&
  Math.hypot(p[0] - WAT_MAHACHAI[0], p[1] - WAT_MAHACHAI[1]) > 3.0 &&
  !nearVillage(p, 2.6), 0.4);
/** scrub and a few trees on the ground round the pillar where the town will stand: cleared as the stilt houses fill in
 *  (1866-1885, ~1.2 s at the start of the name beat) */
const TOWN = scatter('town', [-8, 11, -8, 10], 70, 17, (p) => {
  const r = Math.hypot(p[0] - 1.5, p[1] - 1.0);
  return r > 3.2 && r < 9.0 && distLine(p, SETTLE_LANE) > 1.2 &&
    Math.hypot(p[0] - PILLAR[0], p[1] - PILLAR[1]) > 2.4 &&
    Math.hypot(p[0] - WAT_MAHACHAI[0], p[1] - WAT_MAHACHAI[1]) > 2.8 &&
    Math.hypot(p[0] - POND_C[0], p[1] - POND_C[1]) > 3.1;
}, 0.55);
/** the college's ground: shade trees round the yard and along the lane in (they stay: a campus keeps its trees) */
const COLLEGE = scatter('college', [RAJABHAT[0] - 10, RAJABHAT[0] + 10, RAJABHAT[1] - 9, RAJABHAT[1] + 9], 90, 13, (p) => {
  const dx = Math.abs(p[0] - RAJABHAT[0]);
  const dz = Math.abs(p[1] - RAJABHAT[1]);
  // clear of the old campus and its lawn to the north-east (the univ beat's students stand there)
  const msu = p[0] > MSU[0] - 4.5 && p[0] < MSU[0] + 4.5 && p[1] > MSU[1] - 3.5 && p[1] < MSU[1] + 6.5;
  return (dx > 4.6 || dz > 4.4) && distLine(p, TEACH_LANE) > 1.2 && !msu;
}, 0.3);
/** the rice plain south of the town, round Champa Si and Na Dun: tree clumps on the paddy bunds and round the villages,
 *  clear of the moat and its bank, the stupa's park and the Phra That's candle path */
const SOUTH = scatter('south', [-21, 14, 12, 41.5], 230, 29, (p) => {
  const ex = (p[0] - CHAMPA[0]) / (CHAMPA_RX + 1.6);
  const ez = (p[1] - CHAMPA[1]) / (CHAMPA_RZ + 1.6);
  return ex * ex + ez * ez > 1 && Math.hypot(p[0] - NADUN[0], p[1] - NADUN[1]) > 5.4 && !nearVillage(p, 2.3) && p[1] > 13.5;
}, 0.35);
export const TREES: Tree[] = [...PLAIN, ...TOWN, ...COLLEGE, ...SOUTH];

/** a tree's life in the clip: they come up as the cover's red-earth field fades (3.0-4.1 s, a 1.1 s fade, the camera still
 *  wide), and the plain's go as the modern town spreads (1945-1958, ~1 s of the name beat) */
export const PLAIN_GONE: [number, number] = [1945, 1958];
export const TOWN_GONE: [number, number] = [1866, 1885];
export const treeK = (tr: Tree, t: number, Y: number) => {
  const up = Math.max(0, Math.min(1, (t - 3.0) / 1.1));
  const span = tr.zone === 'plain' ? PLAIN_GONE : tr.zone === 'town' ? TOWN_GONE : null;
  const gone = span ? Math.max(0, Math.min(1, (Y - span[0]) / (span[1] - span[0]))) : 0;
  const k = up * (1 - gone);
  return k * k * (3 - 2 * k);
};
