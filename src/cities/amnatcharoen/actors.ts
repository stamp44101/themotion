// Pure position math for Amnat Charoen's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  BAN_KHO, BUDDHA, BUDDHA_H, CARVERS_AT, COVER_AT, COVER_S, HILL_H, OFFICE, OFFICIAL_ROUTE, SANDSTONE, SETTLE_ROUTE, SQUARE,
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

// ------------------------------------------------------------------ the cover: the giant gilt Buddha (legend scale)
/** rises out of the paddies over 0-1.9 s; holds; sinks back into the land over 2.6-3.7 s (≥ 1 s), before the camera closes in */
export const heroPose = (t: number) => {
  // frame 0 (the thumbnail) already shows most of it; it finishes rising over the first 1.6 s
  const rise = 0.8 + 0.2 * smooth(t / 1.4);
  const k = 1 - smooth((t - 2.6) / 1.1);
  const y = -(1 - rise) * COVER_S * 1.05 - (1 - k) * COVER_S * 1.05;
  return {y, rise, k, glow: smooth((t - 0.8) / 1.0) * k};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ ราว 1200-1400: the red sandstone images on the rise
/** the images take shape (scale y) through the beat, one after the other; the carvers tap at them */
export const imageK = (i: number, t: number, Y: number) => (Y > 900 ? 1 : smooth((beatK('sandstone', t) - 0.08 - i * 0.22) / 0.42));
export const CARVERS = 6;
export const carverAt = (i: number, t: number) => {
  const k = beatK('sandstone', t);
  if (k < -0.1 || k > 1.1) return null;
  const img = SANDSTONE[i % 2];
  // two kneel at each image, the rest carry stone up from the field below and go back
  if (i < 4) {
    const side = i < 2 ? -1 : 1;
    return {x: img[0] + side * 0.45, z: img[1] + 0.35, rot: side > 0 ? -Math.PI / 2 : Math.PI / 2, tap: Math.sin(t * 9 + i), moving: false};
  }
  const ph = (t * 0.35 + (i - 4) * 0.5) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [CARVERS_AT[0] + 2.6 - (i - 4) * 0.8, CARVERS_AT[1] + 2.6];
  const b: P = [img[0] + 0.2, img[1] + 0.7];
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), tap: 0, moving: true};
};

// ------------------------------------------------------------------ ราว 2393: carts and families come to บ้านค้อ
const SETTLE_L = lengthOf(SETTLE_ROUTE);
export const SETTLE_CARTS = 4;
export const SETTLERS = 12;
// the route starts at the east edge, 6 units before the first cart's old start
const settleHead = (t: number) => 13 + (SETTLE_L - 9) * smooth((beatK('settle', t) + 0.05) / 0.78);
/** a cart (j < SETTLE_CARTS) or a walker in the column, strung out ~1.1 apart */
export const settlerAt = (i: number, t: number) => {
  const k = beatK('settle', t);
  if (k < -0.08 || k > 1.12) return null;
  const d = settleHead(t) - i * 1.05;
  if (d < 0) return null;
  const arrived = d >= SETTLE_L;
  const p = along(SETTLE_ROUTE, Math.min(d, SETTLE_L));
  // once in, each fans out toward where its house goes up
  const a = (i / (SETTLE_CARTS + SETTLERS)) * 4.4 - 2.2;
  const dest: P = [BAN_KHO[0] + Math.cos(a) * 1.7, BAN_KHO[1] + Math.sin(a) * 1.4];
  const over = clamp01((d - SETTLE_L) / 2.2);
  const s = i % 2 ? 0.2 : -0.2;
  return {
    x: lerp(p.x + Math.cos(p.rot) * s, dest[0], smooth(over)),
    z: lerp(p.z - Math.sin(p.rot) * s, dest[1], smooth(over)),
    rot: arrived ? Math.atan2(dest[0] - p.x, dest[1] - p.z) : p.rot,
    moving: over < 1,
  };
};
/** the houses of บ้านค้อ (raised wooden houses on posts), up in the settle beat's second half */
export const BAN_KHO_HOUSES: P[] = Array.from({length: 9}, (_, j) => {
  const a = (j / 9) * Math.PI * 2 + 0.3;
  const r = j % 2 ? 2.7 : 2.2;
  return [BAN_KHO[0] + Math.cos(a) * r * 1.15, BAN_KHO[1] + Math.sin(a) * r * 0.8] as P;
});
export const houseK = (j: number, t: number, Y: number) => (Y > 1857 ? 1 : smooth((beatK('settle', t) - 0.5 - j * 0.04) / 0.18));

// ------------------------------------------------------------------ 2401: the new governor's procession, the crowd
export const PROCESSION = 10;
/** the governor's party walks a slow arc into the village's open ground, under two parasols */
export const processionAt = (i: number, t: number) => {
  const k = beatK('amnat', t);
  if (k < -0.05 || k > 1.08) return null;
  const head = 0.2 + 3.4 * smooth((k + 0.02) / 0.75);
  const th = head - i * 0.32;
  if (th < 0) return null;
  // an arc round the north side of the sala, from the west
  const a = Math.PI * 1.05 - th * 0.55;
  return {x: BAN_KHO[0] + Math.cos(a) * 1.25, z: BAN_KHO[1] + Math.sin(a) * 1.0 - 0.1, rot: -a, parasol: i === 2 || i === 4};
};
export const CROWD = 18;
export const crowdAt = (i: number): P => {
  const a = Math.PI * 0.15 + (i / CROWD) * Math.PI * 0.8;
  const r = 2.0 + (i % 2) * 0.35;
  return [BAN_KHO[0] + Math.cos(a) * r, BAN_KHO[1] + Math.sin(a) * r * 0.8];
};
export const salaK = (t: number, Y: number) => (Y > 1859 ? 1 : smooth((beatK('amnat', t) + 0.05) / 0.3));

// ------------------------------------------------------------------ บ้านบุ่ง: the district's officials come up the road
const OFF_L = lengthOf(OFFICIAL_ROUTE);
export const OFFICIALS = 8;
export const officialAt = (i: number, t: number) => {
  const k = beatK('bung', t);
  if (k < -0.05 || k > 1.1) return null;
  const d = (OFF_L - 0.6) * smooth((k - 0.05) / 0.9) + 1.2 - i * 1.0;
  if (d < 0) return null;
  const p = along(OFFICIAL_ROUTE, Math.min(OFF_L, d));
  return {...p, cart: i < 2, moving: d < OFF_L};
};
/** the district office goes up beside the pillar (its first site is not in the sources) */
export const officeK = (t: number, Y: number) => (Y > 1917.45 ? 1 : smooth((beatK('bung', t) - 0.15) / 0.6));

// ------------------------------------------------------------------ 2508: the statue goes up on the crown
/** the bamboo scaffold up first, the concrete image inside it, then the gold mosaic, then the scaffold comes down */
export const buddhaBuild = (t: number, Y: number) => {
  if (Y < 1964.9) return {scaffold: 0, rise: 0, gilt: 0};
  if (Y > 1966) return {scaffold: 0, rise: 1, gilt: 1};
  const k = beatK('buddha', t);
  return {
    scaffold: smooth(k / 0.18) * (1 - smooth((k - 0.82) / 0.16)),
    rise: smooth((k - 0.1) / 0.55),
    gilt: smooth((k - 0.62) / 0.24),
  };
};
export const WORKERS = 8;
export const workerAt = (i: number, t: number) => {
  const k = beatK('buddha', t);
  if (k < -0.05 || k > 1.05) return null;
  // up and down the scaffold's ramp on the south side, and round its foot
  const ph = (t * 0.3 + i / WORKERS) % 1;
  const a = ph * Math.PI * 2;
  const r = 1.35;
  return {x: BUDDHA[0] + Math.cos(a) * r, z: BUDDHA[1] + Math.sin(a) * r * 0.8, rot: -a, lift: i % 2 ? 0.3 + 0.9 * Math.abs(Math.sin(a)) : 0};
};

// ------------------------------------------------------------------ 2536: the flags go up, the crowd at the office
export const FLAGS = 7;
/** each flag climbs its pole in turn */
export const flagK = (i: number, t: number, Y: number) => (Y > 1994 ? 1 : smooth((beatK('province', t) - 0.1 - i * 0.07) / 0.22));
export const flagAt = (i: number): P => [SQUARE[0] - 2.4 + i * 0.8, SQUARE[1] - 1.0];
export const PROV_CROWD = 14;
/** a loose arc facing the office and the flags, ~0.6 apart */
export const provCrowdAt = (i: number, t: number): P => {
  const a = Math.PI * 0.18 + (i / (PROV_CROWD - 1)) * Math.PI * 0.64;
  const r = 2.6 + (i % 3) * 0.35;
  return [SQUARE[0] - Math.cos(a) * r * 1.2 + Math.sin(t * 0.7 + i) * 0.03, SQUARE[1] - 1.6 + Math.sin(a) * r * 0.75];
};
export const provK = (t: number) => smooth((beatK('province', t) + 0.06) / 0.14) * (1 - smooth((beatK('province', t) - 0.98) / 0.1));

// ------------------------------------------------------------------ the payoff: candles up the rise and round the statue
export const PILGRIMS = 22;
/** walkers come up the path from the road on the south-east, go round the statue clockwise, and down; strung out */
export const pilgrimAt = (i: number, t: number) => {
  const [t0] = STORY.at('payoff');
  const s = (t - t0) * 0.55 - i * 0.9;
  if (s < 0) return null;
  const up = 3.6;
  if (s < up) {
    const u = s / up;
    const a: P = [BUDDHA[0] + 3.8, BUDDHA[1] + 3.0];
    const b: P = [BUDDHA[0] + 1.25, BUDDHA[1] + 1.0];
    return {x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), rot: Math.atan2(b[0] - a[0], b[1] - a[1])};
  }
  const a0 = Math.atan2(1.0, 1.25);
  const a = a0 - (s - up) * 0.55;
  return {x: BUDDHA[0] + Math.cos(a) * 1.6, z: BUDDHA[1] + Math.sin(a) * 1.6, rot: -a};
};
export const payoffK = (t: number) => smooth((beatK('payoff', t) + 0.03) / 0.08) * (1 - smooth((t - 57.4) / 1.4));
export {BUDDHA, BUDDHA_H, HILL_H, OFFICE, SQUARE};

export const ACTORS: Actor[] = [
  {
    id: 'buddha-giant',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_S * 0.5,
    tall: COVER_S,
    at: (t) => [COVER_AT[0], Math.max(0, heroPose(t).y + COVER_S * 0.55), COVER_AT[1]],
  },
  {
    id: 'carvers',
    during: [3.6, 8.6],
    size: 1.2,
    minInFrame: 0.8,
    at: (t, c) => {
      const p = carverAt(4, t);
      return p ? [p.x, (c.ground?.(p.x, p.z) ?? 0) + 0.4, p.z] : null;
    },
  },
  {
    id: 'settlers',
    during: [9.4, 14.4],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = settlerAt(1, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'governor',
    during: [14.8, 20.2],
    size: 1.2,
    minInFrame: 0.8,
    at: (t) => {
      const p = processionAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'officials',
    during: [22.2, 26.2],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = officialAt(0, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {id: 'sprawl', during: [27.6, 34.6], size: 9, at: () => [3, 0.5, 0]},
  {
    id: 'statue',
    role: 'callback',
    during: [36.0, 40.6],
    size: 1.6,
    tall: BUDDHA_H,
    at: (t, c) => [BUDDHA[0], (c.ground?.(BUDDHA[0], BUDDHA[1]) ?? HILL_H) + 0.8, BUDDHA[1]],
  },
  {id: 'flags', during: [42.0, 46.2], size: 2.4, at: () => [SQUARE[0], 0.8, SQUARE[1] - 0.6]},
  {
    id: 'pilgrims',
    during: [48.4, 53.6],
    size: 1.2,
    at: (t, c) => {
      const p = pilgrimAt(2, t);
      return p ? [p.x, (c.ground?.(p.x, p.z) ?? 0) + 0.4, p.z] : null;
    },
  },
  {
    id: 'statue-lit',
    role: 'callback',
    during: [49.0, 53.4],
    size: 1.6,
    tall: BUDDHA_H,
    at: (t, c) => [BUDDHA[0], (c.ground?.(BUDDHA[0], BUDDHA[1]) ?? HILL_H) + 0.8, BUDDHA[1]],
  },
];
