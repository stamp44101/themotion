// Pure position math for Nonthaburi's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CHAO, CHAO_W, CHEDI, COVER_AT, COVER_H, CUT, DURIAN_LANE, FORT, HALL_LANE, JAR_LANE, KILNS, KO_KRET_PIER, LAT_KRET, LAT_KRET_W,
  MARKET_LANE, MUSEUM, NARAI_LANE, NARAI_TOWN, OM, OM_W, ORCHARD, PIER, PNK, PNK_STATION, PURPLE, TALAT_KHWAN, WAT_CHALOEM,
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
const segDist = (p: P, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz);
};
export const pathDist = (p: P, pts: P[]) => Math.min(...pts.slice(1).map((b, i) => segDist(p, pts[i], b)));
/** distance from p to the nearest water's edge (the Chao Phraya, คลองอ้อม, and Lat Kret once it is dug), bank sand included */
export const dryBy = (p: P, kret = true) =>
  Math.min(
    pathDist(p, CHAO) - CHAO_W / 2 - 0.35,
    pathDist(p, OM) - OM_W / 2 - 0.3,
    kret ? pathDist(p, LAT_KRET) - LAT_KRET_W / 2 - 0.2 : 1e9,
  );
/** a cluster of n points round c (golden angle), kept on dry land at least `margin` from the water */
const cluster = (c: P, n: number, spread: number, margin: number, sx = 1, sz = 1, seed = 0): P[] => {
  const out: P[] = [];
  for (let j = 0; out.length < n && j < n * 6; j++) {
    const a = (j + seed) * 2.39996;
    const r = 0.35 + Math.sqrt(j) * spread;
    const p: P = [c[0] + Math.cos(a) * r * sx, c[1] + Math.sin(a) * r * sz];
    if (dryBy(p) >= margin) out.push(p);
  }
  return out;
};

// ------------------------------------------------------------------ the cover: the giant Mon jar (legend scale)
export const COVER_R = COVER_H * 0.5;
/** the wheel turns from frame 0; the lump is pulled up into the jar over 0.05-1.9 s, the incised bands go round it over
 *  1.75-2.35 s, and the jar sinks away over 2.5-3.5 s (≥ 1 s), gone before the camera closes in at 3.0 s */
export const heroPose = (t: number) => {
  const rise = smooth((t - 0.05) / 1.85);
  const bands = smooth((t - 1.75) / 0.6);
  const spin = t * 2.6 * (1 - 0.5 * smooth((t - 2.2) / 0.8));
  const k = 1 - smooth((t - 2.5) / 1.0);
  // the potter's finger: a wet ring that climbs the wall while it is being pulled up
  const finger = rise < 0.995 ? 0.08 + rise * 0.84 : -1;
  return {rise, bands, spin, k, finger};
};
export {COVER_AT};

// ------------------------------------------------------------------ talatkhwan (2092): the market at Bang Krasor
const MARKET_L = lengthOf(MARKET_LANE);
export const MARKET_BOATS = 5;
export const marketBoatAt = (i: number, t: number) => {
  const k = beatK('talatkhwan', t);
  if (k < -0.1 || k > 1.12) return null;
  const u = (k + 0.08 - i * 0.09) / 0.66;
  if (u < 0) return null;
  const p = along(MARKET_LANE, smooth(Math.min(1, u)) * (MARKET_L - i * 0.75));
  // they pull in to the east bank at the market, side by side
  const side = smooth((u - 0.85) / 0.15) * 0.25;
  return {x: p.x + side, z: p.z, rot: p.rot, landed: u >= 1};
};
/** the market village's stilt houses on the east bank, up in the beat (the counter holds on 2092) */
export const TK_HOUSES: P[] = cluster([TALAT_KHWAN[0] + 0.8, TALAT_KHWAN[1]], 16, 0.42, 0.25, 1.0, 1.4);
export const tkHouseK = (j: number, t: number, Y: number) => {
  const up = Y < 1548.9 ? 0 : Y > 1550 ? 1 : smooth((beatK('talatkhwan', t) - 0.3 - (j % 6) * 0.07) / 0.25);
  return up * (1 - smooth((Y - 1955 - (j % 5) * 2) / 6));
};
/** the stalls and the sellers on the bank by the landing */
export const TK_STALLS: P[] = Array.from({length: 6}, (_, j) => [TALAT_KHWAN[0] - 0.75 + (j % 3) * 0.42, TALAT_KHWAN[1] - 0.7 + Math.floor(j / 3) * 0.9] as P).filter(
  (p) => dryBy(p) > 0.05,
);
export {TALAT_KHWAN};

// ------------------------------------------------------------------ cut (ราว 2179): the shortcut dug north to south
const CUT_L = lengthOf(CUT);
/** 0: the land plug is whole; 1: the shortcut is open. On the beat's seconds */
export const cutK = (t: number, Y: number) => (Y < 1631.9 ? 0 : Y > 1640.5 ? 1 : smooth((beatK('cut', t) - 0.1) / 0.72));
export const cutFront = (t: number, Y: number) => along(CUT, cutK(t, Y) * CUT_L);
export {CUT, CUT_L};
export const DIGGERS = 16;
/** the diggers in two lines on the banks at the dig front, carrying baskets of earth up and back */
export const diggerAt = (i: number, t: number, Y: number) => {
  const k = beatK('cut', t);
  if (k < -0.05 || k > 1.05) return null;
  const ck = cutK(t, Y);
  if (ck > 0.995) return null;
  const f = along(CUT, Math.min(CUT_L, ck * CUT_L + 0.3 + Math.floor(i / 2) * 0.32));
  const side = i % 2 ? 1 : -1;
  const ph = (t * 0.9 + hash(i) ) % 1;
  const out = 0.55 + (ph < 0.5 ? ph : 1 - ph) * 0.9;
  return {
    x: f.x + Math.cos(f.rot) * side * out,
    z: f.z - Math.sin(f.rot) * side * out,
    rot: f.rot + (side > 0 ? Math.PI / 2 : -Math.PI / 2) + (ph < 0.5 ? 0 : Math.PI),
    load: ph < 0.5,
  };
};

// ------------------------------------------------------------------ fort (ราว 2208): Narai's town at ปากคลองอ้อม
const NARAI_L = lengthOf(NARAI_LANE);
export const NARAI_BOATS = 5;
export const naraiBoatAt = (i: number, t: number) => {
  const k = beatK('fort', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = (k + 0.1 - i * 0.08) / 0.55;
  if (u < 0) return null;
  const p = along(NARAI_LANE, smooth(Math.min(1, u)) * (NARAI_L - i * 0.7));
  return {...p, landed: u >= 1};
};
/** the families walk up from the landing into the new town */
export const SETTLERS = 12;
const LANDING: P = [-5.3, -4.3];
export const settlerAt = (i: number, t: number) => {
  const k = beatK('fort', t);
  const u = (k - 0.42 - (i % 4) * 0.05) / 0.3;
  if (u < 0 || k > 1.1) return null;
  const c: P = [(NARAI_TOWN[0][0] + NARAI_TOWN[2][0]) / 2, (NARAI_TOWN[0][1] + NARAI_TOWN[2][1]) / 2];
  const a = (i / SETTLERS) * Math.PI * 2;
  const dest: P = [c[0] + Math.cos(a) * 0.9, c[1] + Math.sin(a) * 0.7];
  const e = smooth(u);
  return {x: lerp(LANDING[0], dest[0], e), z: lerp(LANDING[1], dest[1], e), rot: Math.atan2(dest[0] - LANDING[0], dest[1] - LANDING[1]), moving: u < 1};
};
/** the wall and the fort go up in the second half of the beat; the town's wall falls to ruin long after (gone by 2330) */
export const wallK = (t: number, Y: number) => {
  const up = Y < 1660.9 ? 0 : Y > 1670 ? 1 : smooth((beatK('fort', t) - 0.5) / 0.35);
  return up * (1 - smooth((Y - 1770) / 18));
};
export const fortK = (t: number, Y: number) => {
  const up = Y < 1660.9 ? 0 : Y > 1670 ? 1 : smooth((beatK('fort', t) - 0.3) / 0.3);
  return up * (1 - smooth((Y - 1780) / 20));
};
export const NARAI_HOUSES: P[] = cluster([-5.4, -3.4], 10, 0.3, 0.3, 1.1, 0.8, 3);
export const naraiHouseK = (j: number, t: number, Y: number) => {
  const up = Y < 1660.9 ? 0 : Y > 1670 ? 1 : smooth((beatK('fort', t) - 0.62 - (j % 5) * 0.06) / 0.2);
  return up * (1 - smooth((Y - 1940 - (j % 4) * 3) / 8));
};
export {NARAI_TOWN, FORT, WAT_CHALOEM};
/** วัดเฉลิมพระเกียรติ, built by Rama III for his mother in 2390 */
export const chaloemK = (Y: number) => smooth((Y - 1846.5) / 2.5);

// ------------------------------------------------------------------ kret (2265): the cut across the neck of the loop
const KRET_L = lengthOf(LAT_KRET);
export const kretK = (t: number, Y: number) => (Y < 1718.9 ? 0 : Y > 1725.5 ? 1 : smooth((beatK('kret', t) - 0.1) / 0.68));
export {LAT_KRET, KRET_L};
export const kretDiggerAt = (i: number, t: number, Y: number) => {
  const k = beatK('kret', t);
  if (k < -0.05 || k > 1.05) return null;
  const kk = kretK(t, Y);
  if (kk > 0.995) return null;
  const f = along(LAT_KRET, Math.min(KRET_L, kk * KRET_L + 0.3 + Math.floor(i / 2) * 0.3));
  const side = i % 2 ? 1 : -1;
  const ph = (t * 0.9 + hash(i + 40)) % 1;
  const out = 0.5 + (ph < 0.5 ? ph : 1 - ph) * 0.8;
  return {
    x: f.x + Math.cos(f.rot) * side * out,
    z: f.z - Math.sin(f.rot) * side * out,
    rot: f.rot + (side > 0 ? Math.PI / 2 : -Math.PI / 2) + (ph < 0.5 ? 0 : Math.PI),
    load: ph < 0.5,
  };
};

// ------------------------------------------------------------------ mon: the potters of Ko Kret
/** the white Mon chedi on the island's point goes up as the cut is finished (late Ayutthaya, by the island's own account);
 *  it leans from the bank's erosion (ราว 2434, disputed) and leans ever after */
export const chediK = (t: number, Y: number) => (Y < 1718.9 ? 0 : Y > 1726 ? 1 : smooth((beatK('kret', t) - 0.74) / 0.22));
export const leanK = (Y: number) => smooth((Y - 1886) / 10);
/** the leaning chedi is drawn this tall (≈ 3 units): legend-enlarged so it reads in the wide shots and the finale */
export const CHEDI_H = 3.0;
export {CHEDI, KO_KRET_PIER};
/** the Mon arrive (the Thonburi and Rama II waves) and the potters' lanes fill in through the mon beat */
export const MON_HOUSES: P[] = cluster([KILNS[0] + 1.2, KILNS[1] - 0.3], 22, 0.36, 0.3, 1.4, 1.0, 7);
export const monHouseK = (j: number, t: number, Y: number) =>
  Y < 1774 ? 0 : Y > 1862 ? 1 : smooth((beatK('mon', t) - 0.05 - (j % 7) * 0.05) / 0.22);
export const KILN_AT: P[] = [
  [KILNS[0] - 0.6, KILNS[1] + 0.9],
  [KILNS[0] + 0.7, KILNS[1] + 1.1],
  [KILNS[0] + 2.0, KILNS[1] + 0.6],
];
export const kilnK = (t: number, Y: number) => (Y < 1774 ? 0 : Y > 1862 ? 1 : smooth((beatK('mon', t) - 0.12) / 0.2));
/** the smoke a kiln breathes, puff p of n at t: rise and fade */
export const puffAt = (kiln: number, p: number, t: number) => {
  const u = (t * 0.45 + p / 5 + kiln * 0.13) % 1;
  return {y: 0.6 + u * 2.4, s: 0.25 + u * 0.6, o: (1 - u) * 0.55, dx: u * 0.6};
};
/** the jars dried in rows before the kilns (the potters made them long after the first wave): stacked by the lanes */
export const JARS: P[] = Array.from({length: 18}, (_, j) => [KILNS[0] - 0.9 + (j % 6) * 0.34, KILNS[1] - 0.45 + Math.floor(j / 6) * 0.3] as P);
export const PORTERS = 6;
/** porters carry jars from the kilns down to the pier and walk back */
export const porterAt = (i: number, t: number) => {
  const ph = (t * 0.3 + i / PORTERS) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [KILNS[0] + 1.6, KILNS[1] - 0.6 + (i % 3) * 0.25];
  const b: P = [KO_KRET_PIER[0] - 0.3, KO_KRET_PIER[1] + 0.25 + (i % 3) * 0.15];
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), load: ph < 0.5};
};
const JAR_L = lengthOf(JAR_LANE);
export const JAR_BOATS = 3;
export const jarBoatAt = (i: number, t: number) => {
  const k = beatK('mon', t);
  if (k < 0.15 || k > 1.12) return null;
  const d = (k - 0.4 - i * 0.14) * 6.5;
  if (d < 0 || d > JAR_L) return null;
  return along(JAR_LANE, d);
};

// ------------------------------------------------------------------ durian: the raised-bed orchards and the boats
/** the orchards: from before the counter starts until the floods and the city take them (2538-2554) */
export const orchardK = (Y: number) => 1 - smooth((Y - 1995) / 14);
/** the raised beds (ร่องสวน): long ridges and ditches, in blocks off the old river on both its banks */
export const BEDS: {x: number; z: number; rot: number; len: number}[] = (() => {
  const out: {x: number; z: number; rot: number; len: number}[] = [];
  const blocks: [number, number, number][] = [
    [ORCHARD[0], ORCHARD[1], 0.15],
    [ORCHARD[0] + 4.4, ORCHARD[1] - 1.8, -0.4],
    [ORCHARD[0] - 2.4, ORCHARD[1] - 4.6, 0.6],
    [ORCHARD[0] + 1.6, ORCHARD[1] + 3.6, 0.0],
    [ORCHARD[0] - 5.6, ORCHARD[1] + 1.4, 0.3],
  ];
  blocks.forEach(([bx, bz, rot], b) => {
    for (let r = 0; r < 7; r++) {
      const off = (r - 3) * 0.42;
      const p: P = [bx + Math.cos(rot) * off, bz - Math.sin(rot) * off];
      const len = 2.6 + hash(b * 9 + r) * 0.6;
      const ends: P[] = [-1, 1].map((s) => [p[0] + Math.sin(rot) * (len / 2) * s, p[1] + Math.cos(rot) * (len / 2) * s] as P);
      if (dryBy(p) > 0.4 && ends.every((e) => dryBy(e) > 0.25)) out.push({x: p[0], z: p[1], rot, len});
    }
  });
  return out;
})();
const DURIAN_L = lengthOf(DURIAN_LANE);
export const DURIAN_BOATS = 6;
/** the boats strung down คลองอ้อม 1.4 apart; the head comes out at Pak Khlong Om and down the river toward the pier */
export const durianBoatAt = (i: number, t: number) => {
  const k = beatK('durian', t);
  if (k < -0.1 || k > 1.1) return null;
  const d = 6 + (k + 0.1) * 12 - i * 1.4;
  if (d < 0 || d > DURIAN_L) return null;
  return along(DURIAN_LANE, d);
};
export {ORCHARD};
/** the school building of ราชวิทยาลัย at ท่าน้ำนนท์ (2453 or 2454), the hall's building from 2471 */
export const schoolK = (Y: number) => smooth((Y - 1906) / 7);

// ------------------------------------------------------------------ hall (2471): the officials come down by boat
const HALL_L = lengthOf(HALL_LANE);
export const hallBoatAt = (t: number) => {
  const k = beatK('hall', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = smooth((k + 0.05) / 0.42);
  return {...along(HALL_LANE, u * HALL_L), landed: u > 0.995};
};
export const OFFICIALS = 8;
export const officialAt = (i: number, t: number) => {
  const k = beatK('hall', t);
  const u = (k - 0.42 - i * 0.025) / 0.3;
  if (u < 0 || k > 1.1) return null;
  const from: P = [PIER[0] + 0.25, PIER[1] + 0.1];
  const dest: P = [MUSEUM[0] - 0.55 + (i % 4) * 0.12, MUSEUM[1] - 0.45 + Math.floor(i / 4) * 0.9];
  const e = smooth(u);
  return {x: lerp(from[0], dest[0], e), z: lerp(from[1], dest[1], e), rot: Math.atan2(dest[0] - from[0], dest[1] - from[1]), moving: u < 1};
};
/** the flag goes up the pole before the hall at the end of the beat */
export const flagK = (t: number, Y: number) => (Y < 1927.9 ? 0 : Y > 1930 ? 1 : smooth((beatK('hall', t) - 0.66) / 0.24));
export {MUSEUM, PIER};

// ------------------------------------------------------------------ grow and purple: the bridges and the Purple Line
/** the viaduct goes up over 2552-2558 (the grow beat runs 1929-2015.5) */
export const viaductK = (Y: number) => smooth((Y - 2009) / 6);
export const VIADUCT_H = 0.85;
const PURPLE_L = lengthOf(PURPLE);
/** where along the line the crossing is (the river at the Phra Nang Klao bridge) */
const CROSS_D = (() => {
  let best = 0;
  let bd = 1e9;
  for (let d = 0; d < PURPLE_L; d += 0.1) {
    const p = along(PURPLE, d);
    const dd = Math.hypot(p.x - PNK[0], p.z - PNK[1]);
    if (dd < bd) {
      bd = dd;
      best = d;
    }
  }
  return best;
})();
export const TRAIN_L = 2.4;
/** the first train: from the west, over the river, into the station on the east bank, where it stops; then on */
export const trainAt = (t: number) => {
  const k = beatK('purple', t);
  if (k < -0.05 || k > 1.08) return null;
  const st = (() => {
    let best = 0;
    let bd = 1e9;
    for (let d = 0; d < PURPLE_L; d += 0.1) {
      const p = along(PURPLE, d);
      const dd = Math.hypot(p.x - PNK_STATION[0], p.z - PNK_STATION[1]);
      if (dd < bd) {
        bd = dd;
        best = d;
      }
    }
    return best;
  })();
  const d = lerp(CROSS_D - 6, st, smooth((k + 0.05) / 0.62)) + smooth((k - 0.82) / 0.3) * 4;
  return {d, ...along(PURPLE, d)};
};
export const carAtD = (d: number) => along(PURPLE, d);
export {PURPLE, PNK, PNK_STATION, PURPLE_L, DURIAN_L};
export const PLATFORM = 14;
/** the crowd on the station platform for the first day, waving */
export const platformAt = (i: number, t: number) => {
  const s = along(PURPLE, 0);
  void s;
  const wave = Math.max(0, Math.sin(t * 6 + i * 1.7));
  return {i, wave};
};

// ------------------------------------------------------------------ the finale at the leaning chedi
/** the candle jars at the chedi's foot come out before the last 4 s; lit at night */
export const candleK = (t: number) => smooth((t - 53.6) / 1.2);
export const CANDLE_JARS: P[] = [
  // two rings round the chedi's base
  ...Array.from({length: 16}, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return [CHEDI[0] + Math.cos(a) * 0.95, CHEDI[1] + Math.sin(a) * 0.95] as P;
  }),
  ...Array.from({length: 22}, (_, i) => {
    const a = (i / 22) * Math.PI * 2 + 0.14;
    return [CHEDI[0] + Math.cos(a) * 1.35, CHEDI[1] + Math.sin(a) * 1.35] as P;
  }),
].filter((p) => dryBy(p) > 0.12);
/** and a line of them along the island's shore near the point: a strip 0.15-0.4 inland of the water, on Ko Kret's side */
export const SHORE_JARS: P[] = (() => {
  const out: P[] = [];
  for (let z = CHEDI[1] - 3.2; z < CHEDI[1] + 3.5; z += 0.22)
    for (let x = CHEDI[0] - 5; x < -0.9; x += 0.22) {
      const d = dryBy([x, z]);
      if (d > 0.15 && d < 0.37 && Math.hypot(x - CHEDI[0], z - CHEDI[1]) > 1.6 && hash(x * 7.1 + z * 3.3) > 0.35) out.push([x, z]);
    }
  return out;
})();
/** the chedi's lean: a few degrees toward the river (east, +x, the Lat Kret side), eased in over the 1880s-90s (ราว 2434) */
export const LEAN_MAX = 0.16;

export const ACTORS: Actor[] = [
  {
    id: 'giant-jar',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_R * 1.2,
    tall: COVER_H,
    at: () => [COVER_AT[0], COVER_H * 0.45, COVER_AT[1]],
  },
  {
    id: 'market-boats',
    during: [3.6, 8.2],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = marketBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'dig-front',
    during: [9.4, 13.6],
    size: 1.6,
    at: (t) => {
      const f = cutFront(t, STORY.yearAt(t));
      return [f.x, 0.3, f.z];
    },
  },
  {
    id: 'narai-boats',
    during: [14.8, 18.0],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = naraiBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'wall', during: [17.6, 19.6], size: 2.4, at: () => [-5.3, 0.4, -3.6]},
  {
    id: 'kret-front',
    during: [20.6, 24.4],
    size: 1.6,
    at: (t) => {
      const f = along(LAT_KRET, kretK(t, STORY.yearAt(t)) * KRET_L);
      return [f.x, 0.3, f.z];
    },
  },
  {id: 'kilns', during: [26.2, 29.0], size: 1.6, at: () => [KILNS[0] + 0.6, 0.6, KILNS[1] + 0.8]},
  {
    id: 'jar-boat',
    during: [28.4, 30.6],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = jarBoatAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'durian-boats',
    during: [31.6, 35.6],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = durianBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'officials',
    during: [37.0, 40.4],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const b = hallBoatAt(t);
      const o = officialAt(0, t);
      if (o) return [o.x, 0.3, o.z];
      return b ? [b.x, 0.3, b.z] : null;
    },
  },
  {id: 'sprawl', during: [41.2, 47.2], size: 10, at: () => [0, 0.5, -6]},
  {
    id: 'purple-train',
    during: [48.0, 53.0],
    size: 1.4,
    at: (t) => {
      const p = trainAt(t);
      return p ? [p.x, VIADUCT_H + 0.2, p.z] : null;
    },
  },
  {id: 'leaning-chedi', role: 'callback', during: [56.6, 60], size: 1.4, tall: CHEDI_H, at: () => [CHEDI[0], CHEDI_H * 0.5, CHEDI[1]]},
];
