// Pure position math for Pathum Thani's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CALLBACK_H, CALLBACK_STEM, CHAO, CHAO_W, COVER_AT, COVER_H, COVER_STEM, KHLONG, KILNS, LATERALS, MOUNDS, POND, R346, RAIL_X, RED_STATION, SK_LANDING, STATION, TIWANON, TOWN_LANDING,
  TILE, TU, TU_C, VIADUCT_X,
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
/** 0 -> 1 -> 0: fades in over `fi` seconds from a, out over `fo` seconds to b */
export const fadeWin = (t: number, a: number, b: number, fi = 1, fo = 1) => smooth((t - a) / fi) * (1 - smooth((t - (b - fo)) / fo));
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
/** distance along a polyline of the point on it nearest p */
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
const hash = (n: number) => {
  const j = Math.sin(n * 12.9898) * 43758.5453;
  return j - Math.floor(j);
};

export const segDist = (pts: P[], x: number, z: number) => {
  let best = Infinity;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const dx = bx - ax;
    const dz = bz - az;
    const u = clamp01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
    best = Math.min(best, Math.hypot(ax + dx * u - x, az + dz * u - z));
  }
  return best;
};

// ------------------------------------------------------------------ the cover: the giant lotus opening at the river's edge
/** the lotus stands through the cover, then sinks into its pond over 3.1-4.3 s, before the camera closes in */
export const heroK = (t: number) => 1 - smooth((t - 3.1) / 1.2);
/** the bud opens: half open at frame 0, full by 2.8 s */
export const openK = (t: number) => 0.25 + 0.75 * smooth(t / 2.8);
export {COVER_AT, COVER_H, CALLBACK_H};

// ------------------------------------------------------------------ mon: the Mon boats down the Chao Phraya to Sam Khok
/** down the river from the north edge, in the channel on the Sam Khok side, to a stop off the landing */
export const BOAT_LANE: P[] = [[0.2, -50.2], [4.0, -47.4], [8.6, -43.8], [11.37, -41.18]];
const BOAT_L = lengthOf(BOAT_LANE);
export const BOATS = 4;
const boatD = (t: number) => (0.1 + 0.9 * smooth((t - 0.6) / 6.6)) * BOAT_L;
export const boatAt = (i: number, t: number) => (t > 10.6 ? null : along(BOAT_LANE, Math.max(0, boatD(t) - i * 1.7)));
/** the boats fade once they are tied up, before the jars beat's camera turns away */
export const boatK = (t: number) => 1 - smooth((t - 9.2) / 1.2);
/** the families walk up from the landing onto the three mounds */
export const PARTY = 15;
export const partyAt = (i: number, t: number) => {
  const k = beatK('mon', t);
  const up = smooth((k - 0.55) / 0.42);
  const m = MOUNDS[i % 3];
  const a = (i / PARTY) * Math.PI * 4.1;
  const from: P = [SK_LANDING[0] - 0.3 - (i % 3) * 0.32, SK_LANDING[1] + (Math.floor(i / 3) - 2) * 0.36];
  const to: P = [m[0] + Math.cos(a) * m[2] * 0.75, m[1] + Math.sin(a) * m[2] * 0.75];
  return {x: lerp(from[0], to[0], up), z: lerp(from[1], to[1], up), rot: Math.atan2(to[0] - from[0], to[1] - from[1]), moving: up > 0.01 && up < 0.99};
};
export const partyK = (t: number) => fadeWin(t, 5.8, 12.6, 1.0, 1.2);
/** the Mon houses on and around the mounds, built through the mon beat (1645-1662) and the jars beat */
export const MON_HOUSES: {x: number; z: number; r: number; built: number}[] = (() => {
  const out: {x: number; z: number; r: number; built: number}[] = [];
  MOUNDS.forEach(([mx, mz, mr], m) => {
    for (let j = 0; j < 6; j++) {
      const a = (j / 6) * Math.PI * 2 + m;
      const r = mr * (j % 2 ? 0.55 : 1.15);
      out.push({x: mx + Math.cos(a) * r, z: mz + Math.sin(a) * r, r: a, built: 1646 + ((m * 6 + j) * 7) % 40});
    }
  });
  return out;
})();
export const houseK = (Y: number, b: number) => smooth((Y - b) / 5);

// ------------------------------------------------------------------ jars: the kilns, the jars, the jar boat
export const kilnK = (Y: number) => smooth((Y - 1662) / 5);
/** smoke from the kilns while they fire (the jars beat), thinning after */
export const smokeK = (t: number) => fadeWin(t, 8.4, 14.6, 1.0, 1.2);
/** the jars set out to cool by the kilns, one after another through the beat; each grows in over 0.6 s */
export const JARS = 27;
export const jarPos = (i: number): P => {
  const kz = KILNS[i % 3];
  const row = Math.floor(i / 3);
  return [kz[0] + 1.0 + (row % 3) * 0.42, kz[1] - 0.6 + Math.floor(row / 3) * 0.42];
};
export const jarK = (i: number, t: number, Y: number) => (Y > 1765 && t > 14 ? 1 : smooth((beatK('jars', t) * 1.25 - i / JARS) / 0.12));
/** the potters carry jars from the kilns down to the jar boat at the landing */
export const POTTERS = 8;
export const potterAt = (i: number, t: number) => {
  const kz = KILNS[i % 3];
  const ph = (t * 0.22 + i * 0.37) % 1;
  const u = ph < 0.5 ? smooth(ph * 2) : 1 - smooth((ph - 0.5) * 2);
  const to: P = [SK_LANDING[0] - 0.4, SK_LANDING[1] + (i % 3) * 0.35 - 0.3];
  return {x: lerp(kz[0] + 0.7, to[0], u), z: lerp(kz[1], to[1], u), rot: ph < 0.5 ? Math.atan2(to[0] - kz[0], to[1] - kz[1]) : Math.atan2(kz[0] - to[0], kz[1] - to[1]), load: ph < 0.5};
};
export const potterK = (t: number) => fadeWin(t, 8.6, 13.8, 0.9, 1.0);
/** the jar boat leaves the landing loaded and goes off downstream, in the channel */
export const JAR_LANE: P[] = [[11.37, -41.18], [14.6, -38.6], [18.0, -36.0], [20.4, -33.4]];
const JAR_L = lengthOf(JAR_LANE);
export const jarBoatAt = (t: number) => along(JAR_LANE, smooth((beatK('jars', t) - 0.3) / 0.7) * JAR_L);
export const jarBoatK = (t: number) => fadeWin(t, 8.8, 14.4, 1.0, 1.0);

// ------------------------------------------------------------------ wave: the Thonburi Mon wave down the west bank
export const WAVE_LANE: P[] = [[3.4, -33.2], [3.0, -27], [5.0, -21], [2.6, -15], [-2.4, -11.4], [-4.0, -9.8]];
const WAVE_L = lengthOf(WAVE_LANE);
export const SETTLERS = 18;
/** the families strung out down the bank path, the head reaching the town's north edge by the end of the beat */
export const settlerAt = (i: number, t: number) => {
  const d = smooth((beatK('wave', t) + 0.05) / 0.95) * (WAVE_L - 1) - i * 0.85;
  if (d < 0) return null;
  const p = along(WAVE_LANE, d);
  const side = i % 2 ? 0.22 : -0.22;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot};
};
export const settlerK = (t: number) => fadeWin(t, 13.4, 19.2, 0.9, 1.1);
/** the houses that go up along the bank path as they pass (1768-1810) */
export const WAVE_HOUSES: {x: number; z: number; r: number; built: number}[] = (() => {
  const out: {x: number; z: number; r: number; built: number}[] = [];
  for (let d = 1.5, j = 0; d < WAVE_L - 2; d += 1.5, j++) {
    const p = along(WAVE_LANE, d);
    const s = j % 2 ? 1.1 : -1.1;
    const x = p.x + Math.cos(p.rot) * s;
    const z = p.z - Math.sin(p.rot) * s;
    // none on the line Tiwanon's bridge later takes across the river
    if (segDist(TIWANON, x, z) < 1.0) continue;
    out.push({x, z, r: p.rot, built: 1768 + (d / WAVE_L) * 40});
  }
  return out;
})();

// ------------------------------------------------------------------ rename: Rama II's barge up the river to Sam Khok
export const ROYAL_LANE: P[] = [[19.4, -20.8], [21.6, -24.6], [21.9, -28.2], [21.4, -31.4], [19.4, -34.6], [15.4, -37.6], [12.2, -40.2]];
const ROYAL_L = lengthOf(ROYAL_LANE);
export const royalAt = (t: number) => along(ROYAL_LANE, (0.25 + 0.75 * smooth((beatK('rename', t) + 0.1) / 0.62)) * ROYAL_L);
export const royalK = (t: number) => fadeWin(t, 18.0, 24.8, 1.0, 1.2);
/** the villagers' small boats come out round the barge with their lotuses */
export const OFFER_BOATS = 6;
export const offerAt = (i: number, t: number) => {
  const k = smooth((beatK('rename', t) - 0.45) / 0.45);
  const b = royalAt(t);
  const a = -0.9 + (i / (OFFER_BOATS - 1)) * 1.8;
  // they set out strung along the channel off the Sam Khok landing, and fan in behind the barge (staying in the channel)
  const from: P = [12.2 + (i - 2.5) * 0.45 * 0.784, -40.2 + (i - 2.5) * 0.45 * 0.62];
  const to: P = [b.x - Math.sin(b.rot + a * 0.55) * 1.2, b.z - Math.cos(b.rot + a * 0.55) * 1.2];
  return {x: lerp(from[0], to[0], k), z: lerp(from[1], to[1], k), rot: b.rot};
};
export const offerK = (t: number) => fadeWin(t, 20.6, 24.6, 1.0, 1.0);
/** the people on the bank at the landing, holding up lotuses */
export const BANK_CROWD = 14;
export const bankAt = (i: number): P => [SK_LANDING[0] - 0.5 - (i % 3) * 0.36, SK_LANDING[1] - 1.6 + Math.floor(i / 3) * 0.6 + (i % 2) * 0.12];
export const bankK = (t: number) => fadeWin(t, 18.6, 24.8, 1.0, 1.2);

// ------------------------------------------------------------------ canal: Khlong Rangsit dug east from the river
export const KHLONG_L = lengthOf(KHLONG);
/** how much of the canal is dug (units from the river), driven by the canal and grow beats' seconds */
export const canalD = (t: number) => {
  if (t < STORY.at('canal')[0]) return 0;
  const kc = clamp01(beatK('canal', t));
  const kg = clamp01(beatK('grow', t));
  return (0.13 * smooth((t - STORY.at('canal')[0] + 0.3) / 0.6) + 0.33 * smooth(kc / 0.95)) * KHLONG_L + 0.55 * KHLONG_L * smooth(kg / 0.45);
};
export const canalHead = (t: number) => along(KHLONG, Math.max(0.5, canalD(t)));
/** the crews: 22 strung out in pairs along the last ~10 units of the cut (hoes at the head, basket carriers to the spoil
 *  banks behind), and 6 at the heads of the first three cross-canals */
export const DIGGERS = 40;
const MAIN_CREW = 34;
export const diggerAt = (i: number, t: number) => {
  if (i >= MAIN_CREW) {
    const j = (i - MAIN_CREW) >> 1;
    const k = lateralK(j, t);
    const q = LATERAL_AT[j];
    const north = (i - MAIN_CREW) % 2 === 0;
    const hz = q.z + (north ? -LATERAL_N : LATERAL_S) * k;
    return {rot: 0, side: 0.32, px: q.x + 0.32, pz: hz + (north ? 0.3 : -0.3), on: k > 0.03 && k < 0.97, lat: true};
  }
  const h = canalD(t);
  const back = 0.4 + (i >> 1) * 0.72 + hash(i + 3) * 0.3;
  const on = h - back > 0.3;
  const p = along(KHLONG, Math.max(0.2, h - back));
  const side = (i % 2 ? 1 : -1) * (0.5 + hash(i) * 0.45);
  return {rot: p.rot, side, px: p.x + Math.cos(p.rot) * side, pz: p.z - Math.sin(p.rot) * side, on, lat: false};
};
export const diggerK = (t: number) => fadeWin(t, 24.4, 33.2, 0.9, 1.2);
/** the cross-canals (คลองซอย) branch off at right angles as the head passes them in the canal beat (half dug), and the rest
 *  are dug north and south in turn through the grow beat */
export const lateralK = (i: number, t: number) =>
  Math.max(0.5 * smooth((canalD(t) - LATERALS[i] - 1.0) / 9), smooth((beatK('grow', t) - 0.12 - i * 0.07) / 0.18));
export const LATERAL_AT = LATERALS.map((d) => along(KHLONG, d));
/** the company's boats follow the cut in, bringing tools and rice to the crews */
export const CANAL_BOATS = 6;
export const canalBoatAt = (i: number, t: number) => {
  const d = canalD(t) - 2.4 - i * 1.7;
  if (d < 1.0) return null;
  const p = along(KHLONG, d);
  return {x: p.x, z: p.z, rot: p.rot};
};
export const canalBoatK = (t: number) => fadeWin(t, 25.0, 32.0, 1.0, 1.2);
/** the laterals run 6 north (short of the Rangsit road) and 12 south (to the tile edge) */
export const LATERAL_N = 6;
export const LATERAL_S = 12;
/** the rice barges going down the canal to the river through the grow beat */
export const BARGES = 3;
export const bargeAt = (i: number, t: number) => {
  const k = beatK('grow', t);
  const d = KHLONG_L * (0.62 - 0.5 * smooth((k - 0.1) / 0.9)) - i * 3.2;
  const p = along(KHLONG, Math.max(1.6, d));
  return {x: p.x, z: p.z, rot: p.rot + Math.PI};
};
export const bargeK = (t: number) => fadeWin(t, 31.0, 39.0, 1.0, 1.2);

/** the kilns' ground, kept clear of generated houses */
export const KILN_SITES: [number, number, number][] = KILNS.map(([x, z]) => [x + 0.5, z, 1.0]);
/** the Rangsit end (the market by the canal and the station): shophouse blocks built 1946-1978 through the grow beat, kept
 *  off the track, the viaduct, the station yards, the canal, the Rangsit road and the last lateral */
export const RANGSIT_BLOCKS: {x: number; z: number; w: number; d: number; h: number; built: number}[] = (() => {
  const out: {x: number; z: number; w: number; d: number; h: number; built: number}[] = [];
  let n = 0;
  for (let z = 26.4; z <= 50; z += 1.7)
    for (let x = 64.2; x <= 83; x += 1.7) {
      n++;
      const bx = x + (hash(n) - 0.5) * 0.3;
      const bz = z + (hash(n + 50) - 0.5) * 0.3;
      if (Math.abs(bx - RAIL_X) < 1.4 || Math.abs(bx - VIADUCT_X) < 1.0) continue;
      if (Math.hypot(bx - STATION[0], bz - STATION[1]) < 2.0 || Math.hypot(bx - RED_STATION[0], bz - RED_STATION[1]) < 2.0) continue;
      if (segDist(KHLONG, bx, bz) < 1.3 || segDist(R346, bx, bz) < 1.2) continue;
      const lat = LATERAL_AT[LATERAL_AT.length - 1];
      if (Math.abs(bx - lat.x) < 1.2 && bz > lat.z - LATERAL_N - 0.5 && bz < lat.z + LATERAL_S + 0.5) continue;
      const far = Math.hypot(bx - 76.5, bz - 38) / 14;
      if (hash(n + 99) < far * 0.9 - 0.15) continue;
      out.push({x: bx, z: bz, w: 1.0 + hash(n + 7) * 0.4, d: 1.0 + hash(n + 9) * 0.4, h: 0.6 + hash(n + 3) * 0.9, built: 1946 + Math.min(32, far * 26 + hash(n + 5) * 8)});
    }
  return out;
})();

// ------------------------------------------------------------------ the ทุ่ง before and while it is dug: reeds, scrub, camps
const onLateral = (x: number, z: number, m: number) =>
  LATERAL_AT.some((q) => Math.abs(x - q.x) < m && z > q.z - LATERAL_N - m && z < q.z + LATERAL_S + m);
const fieldFree = (x: number, z: number, m: number) =>
  segDist(KHLONG, x, z) > 0.9 + m &&
  !onLateral(x, z, 0.5 + m) &&
  segDist(TIWANON, x, z) > 0.7 + m &&
  segDist(R346, x, z) > 0.7 + m &&
  segDist(CHAO, x, z) > CHAO_W / 2 + 0.7 + m &&
  Math.abs(x - RAIL_X) > 1.0 + m &&
  !RANGSIT_BLOCKS.some((b) => Math.abs(x - b.x) < b.w / 2 + 0.2 + m && Math.abs(z - b.z) < b.d / 2 + 0.2 + m);
/** reed clumps (kind 0) and scrub (kind 1) over the Rangsit plain east of the river: they come in while the camera is away
 *  at Sam Khok and go as the paddies take the ground in the grow beat */
export const TUFTS: {x: number; z: number; kind: number; s: number; ph: number}[] = (() => {
  const out: {x: number; z: number; kind: number; s: number; ph: number}[] = [];
  for (let n = 0; out.length < 1400 && n < 9000; n++) {
    const x = 6 + hash(n * 3 + 1) * 66;
    const z = 34 + hash(n * 3 + 2) * 35.5;
    if (!fieldFree(x, z, 0.1)) continue;
    out.push({x, z, kind: hash(n * 7 + 5) < 0.62 ? 0 : 1, s: 0.7 + hash(n * 5 + 3) * 0.6, ph: hash(n * 11 + 7)});
  }
  return out;
})();
export const tuftK = (t: number, ph: number) => smooth((t - 21.6) / 1.4) * (1 - smooth((t - 30.4 - ph * 1.3) / 1.0));
/** the diggers' camps beside the cut: thatched huts put up ahead of the head, three to a camp, gone as the field is farmed */
export const CAMPS: {x: number; z: number; rot: number; d: number; i: number}[] = (() => {
  const out: {x: number; z: number; rot: number; d: number; i: number}[] = [];
  [4, 13, 22.5, 31, 40].forEach((d, c) => {
    const side = c % 2 ? 1 : -1;
    for (let j = 0; j < 3; j++) {
      const p = along(KHLONG, d + j * 0.9);
      const off = side * (1.7 + (j % 2) * 0.6);
      out.push({x: p.x + Math.cos(p.rot) * off, z: p.z - Math.sin(p.rot) * off, rot: p.rot + j * 0.4, d, i: c * 3 + j});
    }
  });
  return out;
})();
export const campK = (t: number, d: number) =>
  smooth((t - Math.max(22.4, STORY.at('canal')[0] + (d - 10) / 7)) / 1.2) * (1 - smooth((t - 35.4) / 1.3));
/** spoil heaps thrown up beside the cut as the head passes, flattened into the dykes as the field is farmed */
export const SPOIL: {x: number; z: number; d: number; s: number}[] = (() => {
  const out: {x: number; z: number; d: number; s: number}[] = [];
  for (let d = 1.5, n = 0; d < KHLONG_L * 0.47; d += 1.25, n++) {
    const p = along(KHLONG, d);
    const side = n % 2 ? 1 : -1;
    const off = side * (1.05 + hash(n + 40) * 0.2);
    out.push({x: p.x + Math.cos(p.rot) * off, z: p.z - Math.sin(p.rot) * off, d, s: 0.8 + hash(n + 70) * 0.5});
  }
  return out;
})();
export const spoilK = (t: number, d: number) => smooth((canalD(t) - d - 0.8) / 5) * (1 - smooth((t - 35.6) / 1.4));
/** farmhouses on posts along the laterals and the main canal, each with its granary, built as the field is farmed (the
 *  company sold the land in plots along the canals) */
export const FARMS: {x: number; z: number; rot: number; built: number; barn: boolean; early: boolean}[] = (() => {
  const out: {x: number; z: number; rot: number; built: number; barn: boolean; early: boolean}[] = [];
  let n = 0;
  LATERAL_AT.forEach((q, i) => {
    for (const off of [-4.4, -1.8, 1.8, 4.6, 7.6, 10.6]) {
      n++;
      const side = n % 2 ? 1 : -1;
      const x = q.x + side * 0.85;
      const z = q.z + off;
      if (!fieldFree(x, z, -0.3) || z > 69.5) continue;
      out.push({x, z, rot: side > 0 ? Math.PI / 2 : -Math.PI / 2, built: 1893 + i * 1.6 + Math.abs(off) * 0.8 + hash(n) * 3, barn: hash(n + 30) < 0.6, early: i <= 2 && Math.abs(off) < 2});
    }
  });
  for (let d = 9, m = 0; d < KHLONG_L * 0.72; d += 3.4, m++) {
    n++;
    const p = along(KHLONG, d);
    const side = m % 2 ? 1 : -1;
    const x = p.x + Math.cos(p.rot) * side * 1.35;
    const z = p.z - Math.sin(p.rot) * side * 1.35;
    if (!fieldFree(x, z, -0.45)) continue;
    out.push({x, z, rot: p.rot + (side > 0 ? 0 : Math.PI), built: 1891 + d * 0.12 + hash(n) * 3, barn: hash(n + 30) < 0.5, early: d < 34});
  }
  return out;
})();
export const farmK = (Y: number, b: number) => smooth((Y - b) / 12);
/** the first farmsteads by the canal and the first laterals go up as the dig ends (still 2433 on the counter) */
export const earlyFarmK = (t: number, i: number) => smooth((t - 29.4 - (i % 5) * 0.08) / 1.2);
/** the first rice plots, ploughed and planted beside the canal and the first laterals as the dig ends; they hand over to the
 *  engine's paddies as those fill the grid in the grow beat */
export const EARLY_PLOTS: {x: number; z: number; w: number; d: number; rot: number; tone: number}[] = (() => {
  const out: {x: number; z: number; w: number; d: number; rot: number; tone: number}[] = [];
  let n = 0;
  const ok = (x: number, z: number) =>
    fieldFree(x, z, 0.45) &&
    z < TILE.z1 - 0.8 &&
    !CAMPS.some((c) => Math.hypot(x - c.x, z - c.z) < 1.3) &&
    !FARMS.some((f) => Math.hypot(x - f.x, z - f.z) < 1.1);
  // a close grid of plots on both sides of the canal, each 1.7 x 0.85 with a bund between, out to ~10 units
  for (let d = 5.5; d < 46; d += 1.9) {
    const p = along(KHLONG, d);
    for (let off = 1.7; off < 10.5; off += 1.0) {
      for (const side of [-1, 1]) {
        n++;
        const x = p.x + Math.cos(p.rot) * off * side;
        const z = p.z - Math.sin(p.rot) * off * side;
        if (!ok(x, z) || hash(n + 900) < 0.06) continue;
        out.push({x, z, w: 1.7, d: 0.85, rot: p.rot, tone: hash(n + 910)});
      }
    }
  }
  LATERAL_AT.slice(0, 4).forEach((q) => {
    for (let dz = -5.4; dz <= 11; dz += 1.0) {
      for (const dx of [-3.6, -2.4, -1.2, 1.2, 2.4, 3.6]) {
        n++;
        const x = q.x + dx;
        const z = q.z + dz;
        if (!ok(x, z) || out.some((o) => Math.abs(o.x - x) < 1.0 && Math.abs(o.z - z) < 0.7) || hash(n + 920) < 0.08) continue;
        out.push({x, z, w: 1.1, d: 0.85, rot: 0, tone: hash(n + 930)});
      }
    }
  });
  return out;
})();
/** ploughing teams in the new plots: a buffalo with a farmer behind it, up and down a plot (on the plot, never the water) */
export const PLOUGHS = EARLY_PLOTS.filter((_, i) => hash(i + 1300) < 0.09).slice(0, 22);
export const ploughAt = (i: number, t: number) => {
  const p = PLOUGHS[i];
  const u = Math.sin(t * 0.55 + i * 1.7);
  const ax = Math.sin(p.rot);
  const az = Math.cos(p.rot);
  const dir = Math.cos(t * 0.55 + i * 1.7) >= 0 ? 1 : -1;
  return {x: p.x + ax * u * 0.55, z: p.z + az * u * 0.55, rot: p.rot + (dir > 0 ? 0 : Math.PI), ax, az, dir};
};
/** farmers bent over the young rice, transplanting, on other plots */
export const PLANTERS = EARLY_PLOTS.filter((_, i) => hash(i + 1500) < 0.12).slice(0, 30);
export const fieldLifeK = (t: number, i: number) => smooth((t - 29.6 - (i % 6) * 0.1) / 0.9) * (1 - smooth((t - 34.0 - (i % 4) * 0.15) / 0.9));
/** rice and passenger boats ply the finished canal in both directions (mid-channel) */
export const FIELD_BOATS = 9;
export const fieldBoatAt = (i: number, t: number) => {
  const dir = i % 2 ? -1 : 1;
  const d = 8 + ((i * 5.3 + dir * (t - 29) * 1.1) % 44 + 44) % 44;
  const p = along(KHLONG, d);
  return {x: p.x, z: p.z, rot: p.rot + (dir > 0 ? 0 : Math.PI)};
};
export const fieldBoatK = (t: number) => fadeWin(t, 29.8, 35.0, 0.8, 0.9);
export const plotK = (t: number, i: number) => smooth((t - 29.2 - (i % 7) * 0.05) / 1.2) * (1 - smooth((t - 34.0 - (i % 5) * 0.15) / 1.2));

/** ถนนพหลโยธิน between the railway and Thammasat, from the campus gate south to Rangsit, and the houses and shophouses that
 *  lined it from the 1950s-70s (the corridor the camera follows from Thammasat to Rangsit) */
export const PHAHON_X = 75.4;
export const PHAHON_Z: [number, number] = [-35.6, 25.6];
export const phahonK = (Y: number) => smooth((Y - 1951) / 14);
export const RIBBON: {x: number; z: number; w: number; d: number; h: number; built: number; tile: boolean}[] = (() => {
  const out: {x: number; z: number; w: number; d: number; h: number; built: number; tile: boolean}[] = [];
  let n = 0;
  for (let z = -34.4; z < 24.6; z += 1.25) {
    for (const x of [76.4, 77.6, 71.9]) {
      n++;
      if (hash(n + 500) < (x < 73 ? 0.55 : 0.25)) continue;
      const bx = x + (hash(n + 510) - 0.5) * 0.2;
      const bz = z + (hash(n + 520) - 0.5) * 0.3;
      if (segDist(R346, bx, bz) < 1.2 || segDist(KHLONG, bx, bz) < 1.3) continue;
      if (bx > TU.x0 - 0.6 && bz < TU.z1 + 0.8) continue;
      const near = Math.abs(bz - 25) / 60;
      out.push({x: bx, z: bz, w: 0.8 + hash(n + 530) * 0.3, d: 0.8 + hash(n + 540) * 0.3, h: 0.45 + hash(n + 550) * 0.5, built: 1955 + near * 18 + hash(n + 560) * 6, tile: hash(n + 570) < 0.5});
    }
  }
  return out;
})();

/** a Northern Line train running south down the line from the Thammasat end to Rangsit as the camera leaves the campus; it
 *  stops at Rangsit station and fades out there */
export const trainZ = (t: number) => -14 + (STATION[1] - 0.6 + 14) * smooth((t - 41.6) / 3.4);
export const trainK = (t: number) => smooth((t - 40.6) / 1.2) * (1 - smooth((t - 46.4) / 1.3));

// ------------------------------------------------------------------ tu: Thammasat Rangsit's buildings and students
export const tuK = (t: number, Y: number) => (Y < 1984 ? 0 : t > STORY.at('tu')[1] ? 1 : smooth((beatK('tu', t) + 0.12) / 0.6));
export const TU_BLOCKS: {x: number; z: number; w: number; d: number; h: number; k0: number}[] = [
  {x: TU.x0 + 1.4, z: TU.z0 + 1.6, w: 1.8, d: 1.0, h: 1.3, k0: 0},
  {x: TU.x0 + 3.6, z: TU.z0 + 1.6, w: 1.8, d: 1.0, h: 1.6, k0: 0.1},
  {x: TU.x0 + 5.8, z: TU.z0 + 1.8, w: 1.4, d: 1.4, h: 1.1, k0: 0.2},
  {x: TU.x0 + 1.4, z: TU.z0 + 4.4, w: 1.2, d: 2.0, h: 1.0, k0: 0.15},
  {x: TU.x0 + 5.8, z: TU.z0 + 4.6, w: 1.6, d: 1.6, h: 2.2, k0: 0.3},
  {x: TU.x0 + 1.6, z: TU.z0 + 7.4, w: 2.0, d: 1.0, h: 1.4, k0: 0.25},
  {x: TU.x0 + 5.0, z: TU.z0 + 7.6, w: 2.2, d: 1.2, h: 1.2, k0: 0.35},
];
/** each campus building grows whole, in turn, from the moment the counter lands on 2528: five are up by 39.0 s */
export const TU_T0 = 38.68;
export const tuBlockK = (t: number, Y: number, order: number) => (Y < 1984 ? 0 : t > STORY.at('tu')[1] ? 1 : smooth((t - TU_T0 - order * 0.05) / 0.3));
export const tuLawnK = (t: number, Y: number) => (Y < 1984 ? 0 : t > STORY.at('tu')[1] ? 1 : smooth((t - TU_T0 + 0.06) / 0.28));
/** the campus walks: the middle path from the south gate to the dome, and one from the dome to each building */
export const TU_PATH_X = TU_C[0] - 0.3;
export const TU_WALKS: [P, P][] = [
  [[TU_PATH_X, TU.z1 - 0.05], [TU_PATH_X, TU_C[1]]],
  ...TU_BLOCKS.map((b): [P, P] => [[TU_C[0], TU_C[1]], [b.x, b.z]]),
  // a walk round the lawn just inside the campus edge
  [[TU.x0 + 0.6, TU.z0 + 0.6], [TU.x1 - 0.6, TU.z0 + 0.6]],
  [[TU.x1 - 0.6, TU.z0 + 0.6], [TU.x1 - 0.6, TU.z1 - 0.6]],
  [[TU.x1 - 0.6, TU.z1 - 0.6], [TU.x0 + 0.6, TU.z1 - 0.6]],
  [[TU.x0 + 0.6, TU.z1 - 0.6], [TU.x0 + 0.6, TU.z0 + 0.6]],
];
const segD = (x: number, z: number, [a, b]: [P, P]) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz);
};
const inBlock = (x: number, z: number, m: number) =>
  TU_BLOCKS.some((b) => Math.abs(x - b.x) < b.w / 2 + m && Math.abs(z - b.z) < b.d / 2 + m) || Math.hypot(x - TU_C[0], z - TU_C[1]) < 1.1 + m;
/** students standing in groups: round the dome's steps, on the lawn and by the buildings (all in white shirts) */
export const TU_GROUPS: {x: number; z: number; rot: number}[] = (() => {
  const out: {x: number; z: number; rot: number}[] = [];
  const spots: [number, number, number][] = [
    [TU_C[0] - 1.2, TU_C[1] + 1.25, 5], [TU_C[0] + 1.25, TU_C[1] + 1.2, 5], [TU_C[0] + 1.45, TU_C[1] - 0.3, 4], [TU_C[0] - 1.45, TU_C[1] - 0.5, 4],
    [TU.x0 + 2.5, TU.z0 + 3.0, 4], [TU.x0 + 4.6, TU.z0 + 5.9, 4], [TU.x0 + 3.0, TU.z0 + 6.0, 3], [TU.x0 + 4.7, TU.z0 + 3.2, 4], [TU.x0 + 2.4, TU.z0 + 8.4, 3],
  ];
  spots.forEach(([cx, cz, n], g) => {
    for (let j = 0; j < n; j++) {
      const a = (j / n) * Math.PI * 2 + g;
      const x = cx + Math.cos(a) * 0.3;
      const z = cz + Math.sin(a) * 0.3;
      if (inBlock(x, z, 0.12)) continue;
      out.push({x, z, rot: Math.atan2(cx - x, cz - z)});
    }
  });
  return out;
})();
/** trees round the lawn and along the walks (never on a walk, a building or a group) */
export const TU_TREES: {x: number; z: number; s: number}[] = (() => {
  const out: {x: number; z: number; s: number}[] = [];
  let n = 0;
  for (let x = TU.x0 + 0.15; x < TU.x1; x += 0.42)
    for (let z = TU.z0 + 0.15; z < TU.z1; z += 0.42) {
      n++;
      const jx = x + (hash(n + 1700) - 0.5) * 0.16;
      const jz = z + (hash(n + 1710) - 0.5) * 0.16;
      const dw = Math.min(...TU_WALKS.map((w) => segD(jx, jz, w)));
      const edge = Math.min(jx - TU.x0, TU.x1 - jx, jz - TU.z0, TU.z1 - jz);
      if (dw < 0.22 || inBlock(jx, jz, 0.2) || edge < 0.12 || TU_GROUPS.some((g) => Math.hypot(jx - g.x, jz - g.z) < 0.45)) continue;
      // a row each side of the walks, and the ring round the lawn
      if (!(dw < 0.56 || edge < 0.42) || hash(n + 1720) < 0.12) continue;
      out.push({x: jx, z: jz, s: 0.8 + hash(n + 1730) * 0.4});
    }
  return out;
})();
export const STUDENTS = 18;
/** the first students walk up the campus's middle path to the dome at its centre */
export const studentAt = (i: number, t: number) => {
  const k = beatK('tu', t);
  const u = smooth((k - 0.2 - (i % 8) * 0.03) / 0.7);
  const lane = (i % 2 ? 1 : -1) * 0.25;
  const z0 = TU.z1 + 0.4 + Math.floor(i / 2) * 0.5;
  return {x: TU_C[0] - 0.3 + lane, z: lerp(z0, TU_C[1] + 1.6 + Math.floor(i / 2) * 0.32, u), rot: Math.PI, moving: u > 0.01 && u < 0.99};
};
export const studentK = (t: number) => fadeWin(t, 38.6, 44.0, 0.9, 1.0);

// ------------------------------------------------------------------ redline: the viaduct and the red train into Rangsit
/** the viaduct is already up when the beat opens (built 2556-2563): it rises in the jump from 2528, between the beats */
export const viaductK = (t: number) => smooth((t - 42.6) / 1.4);
export const RED_CARS = 4;
const RED_Z0 = 72;
const RED_STOP = RED_STATION[1] + 1.6;
/** the train runs north up the viaduct and slows into Rangsit's platform */
export const redAt = (t: number, car = 0) => {
  const k = beatK('redline', t);
  const z = lerp(RED_Z0, RED_STOP, 1 - (1 - smooth((k + 0.05) / 0.9)) ** 1.6) + car * 1.05;
  return {x: VIADUCT_X, z, rot: Math.PI};
};
export const redK = (t: number) => fadeWin(t, 43.6, 49.4, 0.8, 1.2);
export const DECK_Y = 1.25;

// ------------------------------------------------------------------ fest: the lotus offering by boat at the town's riverside
/** the monks' boats come down the river past the town's landing */
export const MONK_LANE: P[] = [[3.9, -6.0], [2.6, -2.6], [2.6, 2.6], [3.3, 8.0], [4.3, 12.4]];
const MONK_L = lengthOf(MONK_LANE);
export const MONK_BOATS = 6;
export const monkAt = (i: number, t: number) => along(MONK_LANE, clamp01(0.08 + 0.55 * smooth((beatK('fest', t) + 0.1) / 1.0)) * MONK_L + (MONK_BOATS - 1 - i) * 1.25);
export const monkK = (t: number) => fadeWin(t, 48.4, 55.4, 1.0, 1.2);
/** the people in Mon dress along the riverside strip, strung out, offering lotuses into the bowls */
export const FEST_CROWD = 22;
export const festAt = (i: number): P => [-0.35 + (i % 2) * 0.3, -1.6 + i * 0.5];
export const festK = (t: number) => fadeWin(t, 48.4, 56.0, 1.0, 1.2);
/** the giant lotus rises again at its pond and opens (the open loop closes), and stays lit into the night */
export const callbackK = (t: number) => smooth((t - 50.8) / 1.6);
export const callbackOpen = (t: number) => 0.2 + 0.8 * smooth((t - 51.2) / 2.6);

/** the riverside walk's lamps along the town's bank, lit at dusk */
const D_POND = atAlong(CHAO, POND);
export const LAMPS: P[] = (() => {
  const out: P[] = [];
  for (let d = D_POND - 16; d <= D_POND + 3.5; d += 1.4) {
    const p = along(CHAO, d);
    const off = CHAO_W / 2 + 0.55;
    out.push([p.x - Math.cos(p.rot) * off, p.z + Math.sin(p.rot) * off]);
  }
  return out;
})();
/** the boats moored in the channel off the pond for the night, lanterns lit, there before the last 4 s */
export const LIGHT_BOATS = Array.from({length: 6}, (_, i) => {
  const p = along(CHAO, D_POND - 5 + i * 1.9);
  const off = (i % 2 ? 0.45 : -0.2) - 0.1;
  return {x: p.x + Math.cos(p.rot) * off, z: p.z - Math.sin(p.rot) * off, rot: p.rot + (i % 2 ? 0.15 : -0.1)};
});
export const lightBoatK = (t: number) => smooth((t - 53.4) / 1.4);

// ------------------------------------------------------------------ actors
export const ACTORS: Actor[] = [
  {id: 'lotus', role: 'hero', during: [0, 3.0], size: 12, tall: COVER_H * 0.16, at: () => [COVER_AT[0], COVER_H * COVER_STEM, COVER_AT[1]]},
  ...Array.from({length: 2}, (_, i): Actor => ({
    id: `monboat${i}`,
    during: [4.8, 8.4],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = boatAt(i, t);
      return p && boatK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  })),
  {
    id: 'potters',
    during: [9.2, 13.4],
    size: 1.0,
    at: (t) => {
      const p = potterAt(1, t);
      return potterK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'jarboat',
    during: [11.0, 13.4],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = jarBoatAt(t);
      return jarBoatK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'settlers',
    during: [14.4, 18.0],
    size: 2.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = settlerAt(4, t);
      return p && settlerK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'barge',
    during: [19.2, 22.4],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const p = royalAt(t);
      return royalK(t) > 0.05 ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'diggers',
    during: [26.2, 30.8],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const p = diggerAt(0, t);
      return diggerK(t) > 0.05 ? [p.px, 0.4, p.pz] : null;
    },
  },
  {id: 'field', during: [31.8, 38.4], size: 12, at: () => [40, 0.5, 46]},
  {
    id: 'students',
    during: [39.4, 42.8],
    size: 1.2,
    at: (t) => {
      const p = studentAt(4, t);
      return studentK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'redtrain',
    during: [44.6, 48.0],
    size: 1.6,
    minInFrame: 0.7,
    at: (t) => {
      const p = redAt(t, 1);
      return redK(t) > 0.05 ? [p.x, DECK_Y + 0.5, p.z] : null;
    },
  },
  {
    id: 'monks',
    during: [49.8, 54.2],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = monkAt(2, t);
      return monkK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'lotus-back', role: 'callback', during: [51.8, 54.2], size: CALLBACK_H * 0.2, tall: CALLBACK_H * 0.16, at: () => [POND[0], CALLBACK_H * CALLBACK_STEM, POND[1]]},
];
export {TOWN_LANDING};
