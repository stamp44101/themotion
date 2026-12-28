// Pure position math for Ang Thong's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {droneCamera} from '../../engine/camera';
import {
  BANG_CHAK, BANK_DIR, BARGE_LANE, CHAI_SONGKHRAM, COVER_AT, COVER_FROM, COVER_R, DRUMS, FAIR, FERRY, HAUL_DIR, HAUL_FROM,
  HAUL_TO, LANDING, MARCH, MOVE_TOWN, CLASH_V, CLASH_B, MOVE_TRACK, NOI_LANE, WAT_MUANG, WISET, WISET_BANK,
  CHAO, NOI, R309N, R309S, R3195, R32, R33,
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

// ------------------------------------------------------------------ the cover: the giant drum (legend scale)
/** rolls in from the east on its belly over 0-1.5 s and settles; the giant beater strikes at 1.7 s and 2.35 s; each strike
 *  sends a ring out over the paddies; the drum sinks away over 2.55-3.55 s (≥ 1 s), gone before the camera closes in */
export const STRIKES = [1.7, 2.35];
export const heroPose = (t: number) => {
  const run = smooth(t / 1.6);
  const x = lerp(COVER_FROM[0], COVER_AT[0], run);
  // rolling west: the drum turns about its own axis (z) by the distance over its radius
  const roll = (COVER_FROM[0] - x) / (COVER_R * 0.92);
  // the beater: drawn back, then down onto the head at each strike
  const beat = STRIKES.reduce((m, s) => Math.max(m, smooth((t - s + 0.32) / 0.3) * (1 - smooth((t - s) / 0.25))), 0);
  const lift = smooth((t - 1.2) / 0.3) * (1 - smooth((t - 2.75) / 0.4));
  // the head shivers after a strike
  const shiver = STRIKES.reduce((m, s) => (t >= s ? Math.max(m, Math.exp(-(t - s) * 6) * Math.sin((t - s) * 70)) : m), 0);
  const k = 1 - smooth((t - 2.55) / 1.0);
  return {x, z: COVER_AT[1], roll, beat, lift, shiver, k};
};
/** the ring a strike sends out over the paddies: radius and fade for strike s at t */
export const ringAt = (s: number, t: number) => {
  const u = (t - s) / 1.4;
  if (u < 0 || u > 1) return null;
  return {r: COVER_R * (1.05 + u * 0.75), o: (1 - u) * 0.7};
};
export {COVER_AT, COVER_R};

// ------------------------------------------------------------------ wiset (2127): boats up the Noi, the town goes up
const NOI_L = lengthOf(NOI_LANE);
export const WISET_BOATS = 4;
export const wisetBoatAt = (i: number, t: number) => {
  const k = beatK('wiset', t);
  if (k < -0.1 || k > 1.12) return null;
  const u = (k + 0.05 - i * 0.1) / 0.62;
  if (u < 0) return null;
  return {...along(NOI_LANE, smooth(Math.min(1, u)) * (NOI_L - i * 0.9)), landed: u >= 1};
};
/** the old town's houses on the Noi's east bank: a cluster round the landing, up in the wiset beat, gone after the move */
export const WISET_HOUSES: P[] = Array.from({length: 18}, (_, j) => {
  const a = j * 2.39996;
  const r = 0.7 + Math.sqrt(j) * 0.5;
  return [WISET[0] + Math.cos(a) * r * 1.1 + 0.6, WISET[1] + Math.sin(a) * r] as P;
});
/** a house of the old town rises inside the wiset beat (on its seconds: the counter holds on 2127); the town empties inside
 *  the move beat (counter 1813-1825) as the carts leave */
export const wisetHouseK = (j: number, t: number, Y: number) => {
  const up = Y < 1583.9 ? 0 : Y > 1585 ? 1 : smooth((beatK('wiset', t) - 0.35 - (j % 6) * 0.06) / 0.25);
  return up * (1 - smooth((Y - 1816.5 - (j % 5) * 1.2) / 3.5));
};
export {WISET, WISET_BANK};

// ------------------------------------------------------------------ pamok (ราว 2269): the reclining image hauled inland
/** 0 at the old site on the eroding bank, 1 at the new place; on the beat's seconds */
export const haulK = (t: number, Y: number) => (Y < 1719 ? 0 : Y > 1733 ? 1 : smooth((beatK('pamok', t) - 0.14) / 0.68));
export const imageAt = (t: number, Y: number) => {
  const u = haulK(t, Y);
  return {x: lerp(HAUL_FROM[0], HAUL_TO[0], u), z: lerp(HAUL_FROM[1], HAUL_TO[1], u), u};
};
/** the bank collapses under the old site through the beat */
export const bankK = (t: number, Y: number) => (Y < 1719 ? 0 : Y > 1733 ? 1 : smooth((beatK('pamok', t) - 0.02) / 0.5));
/** the new open pavilion goes up over the image once it is in place */
export const pavilionK = (t: number, Y: number) => (Y < 1719 ? 0 : Y > 1733 ? 1 : smooth((beatK('pamok', t) - 0.8) / 0.18));
/** the image as drawn since the owner's mid-clip review: 3.0 long along the bank, 0.9 deep across the haul */
export const IMAGE_L = 3.0;
/** four ropes across the image's length, ten men on each, leaning into it while it moves */
export const ROPES = [-1.05, -0.36, 0.36, 1.05];
export const PER_ROPE = 10;
export const HAULERS = ROPES.length * PER_ROPE;
export const ropeStart = 0.95;
export const ROPE_STEP = 0.27;
export const haulerAt = (i: number, t: number, Y: number) => {
  const k = beatK('pamok', t);
  if (k < -0.1 || k > 1.1) return null;
  const im = imageAt(t, Y);
  const line = ROPES[i % ROPES.length];
  const j = Math.floor(i / ROPES.length);
  const d = ropeStart + j * ROPE_STEP;
  // each man a hand's breadth off his rope, alternate sides
  const off = line + (j % 2 ? 0.09 : -0.09);
  return {
    x: im.x + HAUL_DIR[0] * d + BANK_DIR[0] * off,
    z: im.z + HAUL_DIR[1] * d + BANK_DIR[1] * off,
    rot: Math.atan2(HAUL_DIR[0], HAUL_DIR[1]),
    moving: im.u > 0.01 && im.u < 0.99,
  };
};
/** the bank's trees round the haul ([along the bank, inland] from the old site, clear of the image's path and the ropes) and
 *  Wat Pa Mok's chedi behind the new site, in world x, z */
export const PAMOK_TREES_AT: P[] = (
  [[-3.2, 0.3], [-3.6, 1.4], [-2.9, 2.5], [-3.9, 3.4], [3.1, 0.2], [3.6, 1.2], [3.0, 2.6], [4.0, 3.3], [-2.6, 4.6], [2.7, 4.8]] as P[]
).map(([a, c]) => [HAUL_FROM[0] + BANK_DIR[0] * a + HAUL_DIR[0] * c, HAUL_FROM[1] + BANK_DIR[1] * a + HAUL_DIR[1] * c] as P);
export const PAMOK_CHEDI: P = [HAUL_TO[0] + HAUL_DIR[0] * 1.5 - BANK_DIR[0] * 2.4, HAUL_TO[1] + HAUL_DIR[1] * 1.5 - BANK_DIR[1] * 2.4];
/** the monks and villagers watching from the sides of the new site, standing, facing the image */
export const WATCHERS = 14;
export const watcherAt = (i: number) => {
  const side = i % 2 ? 1 : -1;
  const j = Math.floor(i / 2);
  const along = side * (IMAGE_L / 2 + 0.55 + (j % 2) * 0.35);
  const across = 0.2 + j * 0.42;
  const x = HAUL_TO[0] + BANK_DIR[0] * along + HAUL_DIR[0] * across;
  const z = HAUL_TO[1] + BANK_DIR[1] * along + HAUL_DIR[1] * across;
  return {x, z, rot: Math.atan2(-BANK_DIR[0] * side, -BANK_DIR[1] * side), monk: j < 3};
};
export {HAUL_DIR, BANK_DIR, HAUL_FROM, HAUL_TO};

// ------------------------------------------------------------------ palatchu (2302): the volunteers drill, then march
export const PAIRS = 16;
/** the sparring pairs on the field at Bang Chak (กระบี่กระบอง), 4 by 4, each pair facing across 0.5 */
/** where pair i stands on the field once it has walked in, and how far in it is (u) */
const pairHome = (i: number, t: number) => {
  const k = beatK('palatchu', t);
  const row = Math.floor(i / 4);
  const col = i % 4;
  const hx = BANG_CHAK[0] - 2.6 + col * 0.95 + (row % 2) * 0.2;
  const hz = BANG_CHAK[1] - 1.4 + row * 0.85;
  // the muster (lead's review): each pair walks in across the plain, ~3.5 out, to its place round the banner, the last by
  // k 0.2 (15.6 s), then spars
  const arrive = ((i * 5) % 16) * 0.0133;
  const u = smooth((k - (arrive - 0.15)) / 0.15);
  // they come in from the two sides of the frame (the camera looks from az -155, so its right is (-0.906, 0.423)), each
  // from the side its place is on, a little fanned
  const side = (hx - (BANG_CHAK[0] - 1.2)) * -0.906 + (hz - (BANG_CHAK[1] - 0.2)) * 0.423 > 0 ? 1 : -1;
  const a = Math.atan2(0.423 * side, -0.906 * side) + (hash(i + 70) - 0.5) * 0.6;
  const out = 3.5 * (1 - u);
  return {x: hx + Math.cos(a) * out, z: hz + Math.sin(a) * out, u, a, arrive, row, k};
};
/** drill to files ([local]'s review of 4e43213): the pairs do not walk off to the column's tail any more. Each man walks
 *  straight to his own place in the files, the north row first, so no one crosses anyone: row r fills ranks 6-2r and
 *  7-2r (the south row, nearest the head, is the front). `formV` is how far row r is from the field into the files. */
const formV = (row: number, k: number) => smooth((k - 0.345 - row * 0.02) / 0.07);
/** the marcher a drill man becomes: pair i's man on side s (-1 / 1) */
export const pairLook = (i: number, s: number) => (2 * (3 - Math.floor(i / 4)) + (s > 0 ? 1 : 0)) * 4 + (i % 4);
export const pairAt = (i: number, t: number) => {
  const h = pairHome(i, t);
  if (h.k < h.arrive - 0.17 || formV(h.row, h.k) > 0) return null;
  // the sparring stops just before the row falls in, so each man stands at his own place when he sets off
  const swing = h.u >= 1 ? Math.sin(t * 7 + i * 1.3) * (1 - smooth((h.k - 0.345 - h.row * 0.02 + 0.04) / 0.03)) : 0;
  // they fade up as they set out (uniformly)
  const fade = smooth((h.k - (h.arrive - 0.17)) / 0.03);
  return {x: h.x, z: h.z, swing, fade, walking: h.u < 1, heading: Math.atan2(-Math.cos(h.a), -Math.sin(h.a))};
};
const MARCH_L = lengthOf(MARCH);
/** four files of 12 behind Khun Rong Palat Chu (a short, deep column, so it and the Burmese line fit one close frame) */
export const MARCHERS = 48;
const FILES = [-0.39, -0.13, 0.13, 0.39];
const RANK = 0.32;
/** the column's head: forms at the muster (k 0.34), marches south, halts facing the Burmese (k 0.7), and charges home over
 *  the last stretch (k 0.76-0.88), while the camera is still on it */
const marchHead = (t: number) => {
  const k = beatK('palatchu', t);
  return 0.6 + (CLASH_V - 0.6) * smooth((k - 0.34) / 0.36) + 1.4 * smooth((k - 0.76) / 0.12);
};
/** a place d along the march; behind the muster (d < 0) the column stands due north of it, on the open field (the first
 *  leg's own line runs east into the Noi) */
const slotAt = (d: number) => {
  const p = along(MARCH, Math.max(0, d));
  return d >= 0 ? p : {x: MARCH[0][0], z: MARCH[0][1] + d, rot: p.rot};
};
/** the column: ranks 0-7 are the drilling pairs walking in to their places, ranks 8-11 the men who came in with them and
 *  stand behind the banner from the start. Everyone is full size on the ground in every frame (a squashed fade-in sank
 *  the rear rank into the field). */
export const marcherAt = (i: number, t: number) => {
  const k = beatK('palatchu', t);
  if (k > 1.1) return null;
  const rank = Math.floor(i / FILES.length);
  const f = i % FILES.length;
  const d = marchHead(t) - 0.7 - rank * RANK;
  if (d > MARCH_L) return null;
  const p = slotAt(d);
  const sx = p.x + Math.cos(p.rot) * FILES[f];
  const sz = p.z - Math.sin(p.rot) * FILES[f];
  if (rank < 8) {
    const row = 3 - (rank >> 1);
    const v = formV(row, k);
    if (v <= 0) return null;
    const h = pairHome(row * 4 + f, t);
    const hx = h.x + (rank & 1 ? 1 : -1) * 0.75 * 0.34;
    const x = lerp(hx, sx, v);
    const z = lerp(h.z, sz, v);
    // in the files they step all the way, as they always did (the armies, 18-19.5 s, are kept as they were)
    return {x, z, rot: v < 1 ? Math.atan2(sx - hx, sz - h.z) : p.rot, fade: 1, walking: true};
  }
  // the waiting ranks walk up from the north (from the camera's side, out of the bottom of the frame) to their places just
  // before the column forms, and stand there
  const arrive = 0.27 + ((i * 7) % 16) * 0.004;
  if (k < arrive - 0.13) return null;
  const u = smooth((k - (arrive - 0.12)) / 0.12);
  const x = sx;
  const z = sz - 3.2 * (1 - u);
  const fade = smooth((k - (arrive - 0.13)) / 0.01);
  return {x, z, rot: u < 1 ? Math.atan2(sx - x, sz - z) : p.rot, fade, walking: u < 1 || k > 0.345};
};
/** Khun Rong Palat Chu with the banner: at the muster he stands at the field's north edge facing the men; as the column
 *  forms he walks onto the march and leads it */
const MUSTER_SPOT: P = [MARCH[0][0], MARCH[0][1] - 1.2];
export const leaderAt = (t: number) => {
  const k = beatK('palatchu', t);
  if (k < -0.12 || k > 1.1) return null;
  const m = along(MARCH, marchHead(t));
  const u = smooth((k - 0.28) / 0.1);
  return {x: lerp(MUSTER_SPOT[0], m.x, u), z: lerp(MUSTER_SPOT[1], m.z, u), rot: m.rot, moving: u > 0 && u < 1 || k > 0.38};
};
/** the Burmese line: three ranks of 11 and a war elephant. They march in from the west across the field (in from the right of
 *  the frame, below the caption, k 0.42-0.64), turn to face the column at their halt 8.2 down the march, and give ground as it
 *  charges home */
export const BURMESE = 33;
const burmeseIn = (t: number) => smooth((beatK('palatchu', t) - 0.42) / 0.22);
const burmeseBack = (t: number) => 0.9 * smooth((beatK('palatchu', t) - 0.8) / 0.1);
/** how far west of its place the line still is, and how far round it has turned to face the column (0 = facing east) */
const burmeseShift = (t: number) => 7 * (1 - burmeseIn(t));
const burmeseTurn = (t: number) => smooth((burmeseIn(t) - 0.82) / 0.18);
const turnRot = (faceRot: number, u: number) => {
  const east = Math.PI / 2;
  let d = faceRot - east;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  return east + d * u;
};
export const burmeseAt = (i: number, t: number) => {
  const k = beatK('palatchu', t);
  if (k < 0.4 || k > 1.1) return null;
  const rank = Math.floor(i / 11);
  const j = (i % 11) - 5;
  const d = CLASH_B + burmeseBack(t) + rank * 0.36 + (j % 2 ? 0.08 : 0);
  const p = along(MARCH, d);
  const side = j * 0.3;
  const moving = k < 0.7 || k > 0.8;
  return {
    x: p.x + Math.cos(p.rot) * side - burmeseShift(t),
    z: p.z - Math.sin(p.rot) * side,
    rot: turnRot(p.rot + Math.PI, burmeseTurn(t)),
    moving,
  };
};
export const elephantAt = (t: number) => {
  const k = beatK('palatchu', t);
  if (k < 0.4 || k > 1.1) return null;
  // on the line's west flank, level with its second rank, leading it in from the west
  const p = along(MARCH, CLASH_B + burmeseBack(t) + 0.4);
  const side = -2.0;
  return {x: p.x + Math.cos(p.rot) * side - burmeseShift(t), z: p.z - Math.sin(p.rot) * side, rot: turnRot(p.rot + Math.PI, burmeseTurn(t)), moving: k < 0.7 || k > 0.8};
};
/** the men of the villages streaming to the muster at Bang Chak, seen as the camera crosses from Pa Mok (13.5-15.6 s): a
 *  footpath from the villages east of the Noi, through a village of stilt houses, over a bamboo footbridge on the Noi, to the
 *  field. The banner goes ahead of them ([local]'s review of 4e43213: the crossing was flat fields with a tiny group). */
export const MUSTER_ROAD: P[] = [[-17.6, 52.6], [-23.0, 48.0], [-35.0, 38.0], [-43.5, 26.0], [-45.0, 23.2], [-47.8, 22.4]];
const MUSTER_L = lengthOf(MUSTER_ROAD);
/** where the path crosses the Noi (worked out against the river's centreline there), and the path's heading */
export const MUSTER_BRIDGE = {x: -46.26, z: 22.84, rot: Math.atan2(-2.8, -0.8), len: 1.5};
export const MUSTER_MEN = 52;
const musterFront = (t: number) => MUSTER_L - 1.2 + 0.8 * (t - 15.0);
/** the man in front carries the banner; the rest walk behind him in twos, strung out ~1.5 apart, and reach the field's edge at the
 *  path's end, where they fade into the crowd. The last of them fade by 16.4 s, small at the top of the frame, before they would stand behind the caption. */
const musterFade = (t: number, d: number) => (1 - smooth((t - 16.1) / 0.3)) * (1 - smooth((d - (MUSTER_L - 0.5)) / 0.4));
export const musterBannerAt = (t: number) => {
  if (t < 12.6 || t > 17.0) return null;
  const d = musterFront(t);
  const p = along(MUSTER_ROAD, Math.min(d, MUSTER_L));
  return {x: p.x, z: p.z, rot: p.rot, fade: musterFade(t, d)};
};
export const musterManAt = (i: number, t: number) => {
  if (t < 12.6 || t > 17.0) return null;
  const d = musterFront(t) - 0.6 - Math.floor(i / 2) * 1.55 - (i % 2) * 0.3 - hash(i + 380) * 0.3;
  if (d < 0) return null;
  const p = along(MUSTER_ROAD, Math.min(d, MUSTER_L));
  const s = i % 2 ? 0.17 : -0.17;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, fade: musterFade(t, d)};
};
/** a point `off` to the side of `path` at distance d along it, and the heading that faces the path */
const besidePath = (path: P[], d: number, off: number): [number, number, number] => {
  const p = along(path, d);
  const x = p.x + Math.cos(p.rot) * off;
  const z = p.z - Math.sin(p.rot) * off;
  return [x, z, p.rot + (off > 0 ? -Math.PI / 2 : Math.PI / 2)];
};
const segDist = (p: P, a: P, b: P) => {
  const dx = b[0] - a[0], dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz);
};
const lineDist = (p: P, pts: P[]) => Math.min(...pts.slice(1).map((b, i) => segDist(p, pts[i], b)));
/** a farm stands clear of the later roads (they are built over the plain in the 1940s-60s) and of the rivers */
/** the temple grounds a farm keeps off: Wat Muang (the great image's ground, the old viharn and chedi) */
const GROUNDS: [number, number, number][] = [
  [WAT_MUANG[0], WAT_MUANG[1], 6.2],
  [WAT_MUANG[0] + 7.0, WAT_MUANG[1] + 2.8, 1.8],
  [WAT_MUANG[0] + 6.6, WAT_MUANG[1] - 2.6, 1.6],
];
const clearSite = ([x, z]: [number, number, number]) =>
  [R309N, R309S, R3195, R32, R33].every((r) => lineDist([x, z], r) > 1.2) &&
  lineDist([x, z], NOI) > 1.1 &&
  lineDist([x, z], CHAO) > 1.6 &&
  GROUNDS.every(([gx, gz, gr]) => Math.hypot(x - gx, z - gz) > gr);
/** the buffalo herds grazing on the plain (were the engine's `life.buffalo`, same places and years): [x, z, r, count,
 *  from, to]. Each beast's place in its herd is seeded as the engine seeded it. */
export const HERDS: [number, number, number, number, number, number][] = [
  [-30, 10, 3, 4, 1400, 1990],
  [-18, 34, 3, 4, 1400, 2026],
  [-36, -18, 3, 3, 1400, 1980],
];
export const buffaloAt = (g: number, i: number, t: number, rnd: (seed: string) => number) => {
  const [hx, hz, hr] = HERDS[g];
  const a = rnd(`bu${g}-${i}`) * Math.PI * 2;
  const r = Math.sqrt(rnd(`bur${g}-${i}`)) * hr;
  const x = hx + Math.cos(a) * r;
  const z = hz + Math.sin(a) * r;
  // never in the water
  if (lineDist([x, z], NOI) < 0.9 || lineDist([x, z], CHAO) < 1.3) return null;
  return {x: x + Math.sin(t * 0.3 + i) * 0.4, z, rot: a};
};
/** the village the muster path runs through: eleven stilt houses facing the path, and the trees round them */
export const MUSTER_HOUSES: [number, number, number][] = [1.6, 3.4, 5.4, 7.4, 9.4, 11.4, 13.6, 15.8, 18.6, 21.6, 24.6].map((d, j) =>
  besidePath(MUSTER_ROAD, d, (j % 2 ? 1 : -1) * (1.2 + hash(j + 300) * 0.4)),
).filter(clearSite);
export const MUSTER_TREES: [number, number, number][] = [0.6, 2.4, 4.4, 6.4, 8.4, 10.4, 12.5, 14.7, 17.2, 20.2, 23.0, 26.0, 28.8].map((d, j) =>
  besidePath(MUSTER_ROAD, d, (j % 2 ? -1 : 1) * (2.1 + hash(j + 320) * 0.6)),
).filter(clearSite);
export {BANG_CHAK};

// ------------------------------------------------------------------ move: carts east to บ้านแห, boats over to บางแก้ว
const TRACK_L = lengthOf(MOVE_TRACK);
export const CARTS = 7;
/** the carts are strung out ~3 units apart along the track; the head reaches the west bank at k ≈ 0.62 */
export const cartAt = (i: number, t: number) => {
  const k = beatK('move', t);
  if (k < -0.1 || k > 1.1) return null;
  // only the last stretch to the west bank is on screen: the carts come in along it in a string 2.2 apart
  const d = TRACK_L - 17 + 17 * smooth((k + 0.08) / 0.7) - i * 2.2;
  if (d < 0) return null;
  const end = d >= TRACK_L - 0.05;
  return {...along(MOVE_TRACK, Math.min(d, TRACK_L - 0.4 - i * 0.05)), moving: !end};
};
/** the migration already under way across the plain as the camera crosses from Palat Chu to the convoy (lead's review:
 *  every frame of 19.4-21 s has people moving). Families on foot and two ox-carts on a field path east of the Noi, heading
 *  south-east to join the carts on the track; the path runs a little camera-side of the crossing's line so they sit below
 *  the caption. Footpaths only: no road is built here until 1955 */
/** the migrants' field path, east of the Noi to the cart track. It bends round the north-east of the old wat at Wat Muang
 *  (its viharn stands at (-34.1, 1.9)): the first line ran 0.5 from the viharn and the carts drove through it */
const MIGRANT_PATH: P[] = [[-44.0, 23.0], [-44.3, 20.4], [-43.4, 14.2], [-38.6, 7.8], [-34.5, 5.2], [-31.0, 2.6], [-27.6, -3.6], [-24.2, -5.2]];
const MIGRANT_L = lengthOf(MIGRANT_PATH);
/** the convoy ([local]'s review of 4e43213): 30 ox-carts two abreast across the dry field, ~1.2 apart down the path, each
 *  with its family, two walking beside the cart and two behind it, so every frame from 20.0 s has five or more carts and
 *  their people in it (the camera is close and fast here and sees only ~6 of the path at a time) */
export const MIGRANT_GROUPS = 30;
export const PER_GROUP = 4;
export const MIGRANT_CARTS = Array.from({length: MIGRANT_GROUPS}, (_, g) => g);
const migrantFade = (t: number) => smooth((t - 19.8) / 0.25);
const GROUP_GAP = (MIGRANT_L - 2.4) / (MIGRANT_GROUPS - 1);
/** the two lanes, either side of the path */
const laneOff = (g: number) => (g % 2 ? 0.65 : -0.65);
/** the head of group g: walking at 0.5 a second from 19.8 s, halting in column where the path meets the track */
const groupStop = (g: number) => MIGRANT_L - 0.3 - (MIGRANT_GROUPS - 1 - g) * GROUP_GAP;
const groupHead = (g: number, t: number) => Math.min(groupStop(g), 1.0 + g * GROUP_GAP + 0.5 * Math.max(0, t - 19.8));
const onLane = (g: number, d: number) => {
  const p = along(MIGRANT_PATH, d);
  const o = laneOff(g);
  return {x: p.x + Math.cos(p.rot) * o, z: p.z - Math.sin(p.rot) * o, rot: p.rot};
};
export const migrantAt = (j: number, t: number) => {
  if (t < 19.8 || beatK('move', t) > 1.1) return null;
  const g = Math.floor(j / PER_GROUP);
  const m = j % PER_GROUP;
  const head = groupHead(g, t);
  const moving = head < groupStop(g);
  const c = onLane(g, head - 0.35);
  if (m < 2) {
    // beside the cart, a little behind the ox
    const s = m ? 0.42 : -0.42;
    const back = 0.35 + m * 0.3;
    return {x: c.x + Math.cos(c.rot) * s - Math.sin(c.rot) * back, z: c.z - Math.sin(c.rot) * s - Math.cos(c.rot) * back, rot: c.rot, fade: migrantFade(t), moving};
  }
  const p = onLane(g, head - 1.5);
  const s = m % 2 ? 0.16 : -0.16;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, fade: migrantFade(t), moving};
};
export const migrantCartAt = (c: number, t: number) => {
  if (t < 19.8 || beatK('move', t) > 1.1) return null;
  const head = groupHead(c, t);
  return {...onLane(c, head - 0.35), fade: migrantFade(t), moving: head < groupStop(c)};
};
/** the farms along the way: stilt houses facing the path and trees round them */
export const MIGRANT_HOUSES: [number, number, number][] = [9.0, 13.0, 17.5, 22.0, 26.5, 31.0].map((d, j) =>
  besidePath(MIGRANT_PATH, d, (j % 2 ? 1 : -1) * (1.5 + hash(j + 340) * 0.4)),
).filter(clearSite);
export const MIGRANT_TREES: [number, number, number][] = [7.5, 11.0, 15.0, 19.5, 24.0, 28.5, 33.0].map((d, j) =>
  besidePath(MIGRANT_PATH, d, (j % 2 ? -1 : 1) * (2.2 + hash(j + 360) * 0.6)),
).filter(clearSite);
export const FERRIES = 2;
export const ferryAt = (i: number, t: number) => {
  const k = beatK('move', t);
  const u = (k - 0.55 - i * 0.12) / 0.2;
  if (u < -0.1 || k > 1.1) return null;
  const e = smooth(((Math.max(0, u) % 1) + 1) % 1);
  const [a, b] = FERRY;
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1])};
};
/** the families walk up from the east-bank landing to where the town goes up */
export const SETTLERS = 12;
export const settlerAt = (i: number, t: number) => {
  const k = beatK('move', t);
  const u = (k - 0.72 - (i % 4) * 0.04) / 0.26;
  if (u < 0 || k > 1.1) return null;
  const from: P = [FERRY[1][0] + 0.7, FERRY[1][1]];
  const a = (i / SETTLERS) * 2.6 - 1.3;
  const dest: P = [MOVE_TOWN[0] + Math.cos(a) * 1.4, MOVE_TOWN[1] + Math.sin(a) * 1.6];
  const e = smooth(u);
  return {x: lerp(from[0], dest[0], e), z: lerp(from[1], dest[1], e), rot: Math.atan2(dest[0] - from[0], dest[1] - from[1]), moving: u < 1};
};
export {CHAI_SONGKHRAM, MOVE_TOWN};

// ------------------------------------------------------------------ rice: barges down the Chao Phraya, sacks at the landing
const BARGE_L = lengthOf(BARGE_LANE);
export const BARGES = 5;
export const bargeAt = (i: number, t: number) => {
  const k = beatK('rice', t);
  if (k < -0.1 || k > 1.1) return null;
  // they come round the bend from the north in a string, 3.4 apart, at a drifting pace
  const d = BARGE_L - 26 + (k + 0.1) * 11 - i * 3.0;
  if (d < 0 || d > BARGE_L) return null;
  return along(BARGE_LANE, d);
};
/** the rice era: barges and the stacked sacks at the landing from the 1860s to the roads */
export const riceK = (Y: number) => smooth((Y - 1860.5) / 6) * (1 - smooth((Y - 1965) / 8));
export const PORTERS = 6;
export const porterAt = (i: number, t: number) => {
  const ph = (t * 0.35 + i / PORTERS) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [LANDING[0] + 1.6, LANDING[1] - 0.5 + (i % 3) * 0.35];
  const b: P = [LANDING[0] + 0.25, LANDING[1] - 0.3 + (i % 3) * 0.3];
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), load: ph < 0.5};
};
export {LANDING};

// ------------------------------------------------------------------ buddha: the great seated image at Wat Muang
export const BUDDHA_H = 10.5;
/** the concrete goes up through the beat's years (1990-2007), the gold goes on at the end (2005-2008) */
export const riseK = (Y: number) => smooth((Y - 1990.4) / 15.5);
export const giltK = (Y: number) => smooth((Y - 2004.6) / 3.2);
export const scaffoldK = (Y: number) => smooth((Y - 1990.2) / 1.2) * (1 - smooth((Y - 2006.8) / 1.2));
/** the floodlights at night (the image is lit after dark) */
export const floodK = (Y: number, night: number) => giltK(Y) * clamp01((night - 0.05) / 0.4);
export {WAT_MUANG};

// ------------------------------------------------------------------ fair: the drum festival, the callback
export const FAIR_DRUM_R = 1.25;
/** the drum workshops of บ้านเอกราช: shells drying in rows (the village made drums long before the festival) */
export const SHELLS: P[] = Array.from({length: 14}, (_, j) => [DRUMS[0] - 1.2 + (j % 7) * 0.4, DRUMS[1] - 0.4 + Math.floor(j / 7) * 0.55] as P);
export const workshopK = (Y: number) => smooth((Y - 1940) / 12);
/** the festival: the giant drum on its frame in the field, drummers round it, a crowd on three sides */
export const festK = (t: number, Y: number) => (Y < 2008.9 ? 0 : smooth((beatK('fair', t) + 0.04) / 0.18));
/** the callback drum stays to the end of the clip but leaves before the last 4 s */
export const callbackK = (t: number, Y: number) => festK(t, Y) * (1 - smooth((t - 55.2) / 1.2));
export const DRUMMERS = 10;
export const drummerAt = (i: number, t: number) => {
  const a = (i / DRUMMERS) * Math.PI * 2;
  const r = FAIR_DRUM_R * 1.8;
  const hit = Math.max(0, Math.sin(t * 9 + (i % 2) * Math.PI));
  return {x: FAIR[0] + Math.cos(a) * r, z: FAIR[1] + Math.sin(a) * r * 0.8, rot: Math.atan2(-Math.cos(a), -Math.sin(a)), hit};
};
/** the big drum's own beats in the fair (the sound follows these) */
export const fairBoom = (t: number) => {
  const t0 = STORY.at('fair')[0] + 0.6;
  const p = 0.75;
  if (t < t0) return 0;
  const u = ((t - t0) % p) / p;
  return Math.exp(-u * 8);
};
export const FAIR_CROWD = 36;
export const fairCrowdAt = (i: number, t: number): P => {
  const a = (i / FAIR_CROWD) * Math.PI * 1.5 + Math.PI * 0.25;
  const r = 3.6 + (i % 3) * 0.35;
  return [FAIR[0] + Math.cos(a) * r + Math.sin(t * 0.6 + i) * 0.03, FAIR[1] + Math.sin(a) * r * 0.75];
};
export {FAIR, DRUMS};

export const ACTORS: Actor[] = [
  {
    id: 'giant-drum',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_R * 1.1,
    tall: COVER_R * 2.1,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, COVER_R * 0.2, h.z];
    },
  },
  {
    id: 'wiset-boats',
    during: [3.6, 8.4],
    size: 1.1,
    minInFrame: 0.7,
    at: (t) => {
      const p = wisetBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'reclining-image',
    during: [10.0, 13.6],
    size: IMAGE_L,
    at: (t) => {
      const p = imageAt(t, STORY.yearAt(t));
      return [p.x, 0.4, p.z];
    },
  },
  {id: 'drill', during: [15.8, 16.8], size: 3.2, at: () => [BANG_CHAK[0] - 1.3, 0.5, BANG_CHAK[1] - 0.2]},
  {
    id: 'march',
    during: [17.0, 19.4],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = leaderAt(t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    // the Burmese line across the field from the column (owner's review: their side must be in view)
    id: 'burmese',
    during: [17.6, 19.4],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = burmeseAt(16, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    // the move opens on the carts (owner's review), not on empty fields
    // the migration as a whole: the group the crossing camera is passing over (each group is in frame ~0.3 s, the next
    // already coming in)
    id: 'migrants',
    during: [19.9, 20.8],
    size: 1.0,
    minInFrame: 0.8,
    at: (t) => {
      const c = droneCamera(STORY.cameraKeys)(t).target;
      let best: [number, number, number] | null = null;
      let bd = Infinity;
      for (let g = 0; g < MIGRANT_GROUPS; g++) {
        const p = migrantAt(g * PER_GROUP, t);
        if (!p) continue;
        const dd = Math.hypot(p.x - c[0], p.z - c[2]);
        if (dd < bd) [bd, best] = [dd, [p.x, 0.5, p.z]];
      }
      return best;
    },
  },
  {
    id: 'carts',
    during: [20.6, 25.2],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = cartAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'barges',
    during: [27.0, 31.4],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = bargeAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'sprawl', during: [32.2, 39.2], size: 10, at: () => [0, 0.5, 4]},
  {id: 'great-buddha', during: [41.0, 45.2], size: 4.5, tall: BUDDHA_H, at: () => [WAT_MUANG[0], 0.5, WAT_MUANG[1]]},
  {id: 'drum', role: 'callback', during: [47.4, 52.8], size: 1.6, tall: FAIR_DRUM_R * 2.4, at: () => [FAIR[0], FAIR_DRUM_R, FAIR[1]]},
];

// ------------------------------------------------------------------ the finale at Wat Muang (lead's review of v1)
/** the stalls round the image's plaza in the finale, relative to WAT_MUANG: on the south arc only, clear of ถนน 3195 to the
 *  north and of the old viharn and chedi to the east */
export const FINALE_STALLS: P[] = Array.from({length: 10}, (_, i) => {
  const a = 0.5 + (i / 9) * 1.4;
  return [Math.cos(a) * 6.4, Math.sin(a) * 6.4] as P;
});

