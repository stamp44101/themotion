// Pure position math for Phichit's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {CROC} from './hero';
import {
  BARGE_PATH, BOAT_LANE, CART_TRACK, COVER_AT, COVER_L, LANDING, MAHATHAT, NAKHON_CHUM, NAN, OLD_CITY, OLD_CITY_C, RAIL, STATION,
  STATUE, WAT_THA_LUANG,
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
/** distance along pts of the point on it nearest p */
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

// ------------------------------------------------------------------ the cover: Chalawan carved (style frame A1)
/** the crocodile stands through the cover, then slides down into the ground as the camera leaves (gone by 4.3 s) */
export const heroK = (t: number) => 1 - smooth((t - 3.3) / 1.0);
export {CROC, COVER_AT, COVER_L};

// ------------------------------------------------------------------ the old city: moat dug, earthwork raised, chedi up
/** the moat's ring: the old city's outline pushed out 0.9 */
const ringOut = (d: number): P[] =>
  OLD_CITY.map(([x, z]) => {
    const dx = x - OLD_CITY_C[0];
    const dz = z - OLD_CITY_C[1];
    const r = Math.hypot(dx, dz);
    return [x + (dx / r) * d, z + (dz / r) * d];
  });
const RING = ringOut(0.9);
const RING_BANK = ringOut(0.2);
/** the moat on the north, east and south sides, from the old Nan at the north-west corner round to the old Nan below the
 *  south corner (the river is the west moat) */
export const MOAT_LOOP: P[] = [[-54.9, 18.3], RING[0], RING[1], RING[2], RING[3], RING[4], [-49.6, 31.4]];
export const BANK: P[] = [RING_BANK[0], RING_BANK[1], RING_BANK[2], RING_BANK[3], RING_BANK[4]];
const MOAT_L = lengthOf(MOAT_LOOP);
/** how far round the ring the moat is dug (0-1); the earthwork follows it */
export const moatK = (t: number, Y: number) => (Y > 1425 ? 1 : Y < 1299.5 ? 0 : smooth((beatK('oldcity', t) + 0.15) / 0.85));
export const chediK = (t: number, Y: number) => (Y > 1425 ? 1 : Y < 1299.5 ? 0 : smooth((beatK('oldcity', t) - 0.35) / 0.5));
export const DIGGERS = 14;
/** the diggers stand along the ring just behind the digging front */
export const diggerAt = (i: number, t: number, Y: number) => {
  const k = moatK(t, Y);
  if (k <= 0.01 || k >= 0.995 || t > 10) return null;
  const d = Math.max(0, k * MOAT_L - (i % 7) * 0.55);
  const p = along(MOAT_LOOP, d);
  const side = i < 7 ? 0.7 : -0.7;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot};
};
export {MAHATHAT, NAKHON_CHUM};

// ------------------------------------------------------------------ the barge: Luang Pho Phet down the old Nan
const BARGE_L = lengthOf(BARGE_PATH);
export const bargeAt = (t: number) => {
  const k = beatK('raft', t);
  if (k < -0.1 || k > 1.05) return null;
  return along(BARGE_PATH, smooth((k + 0.1) / 0.8) * BARGE_L);
};
export const ESCORTS = 3;
export const escortAt = (i: number, t: number) => {
  const k = beatK('raft', t);
  if (k < -0.1 || k > 1.05) return null;
  return along(BARGE_PATH, Math.max(0, smooth((k + 0.1) / 0.8) * BARGE_L - 2.2 - i * 2.2));
};
/** walkers following on the east bank (on land beside the river) */
export const BANK_WALKERS = 10;
export const bankWalkerAt = (i: number, t: number) => {
  const p = escortAt(Math.floor(i / 4), t);
  if (!p) return null;
  const off = 1.25 + (i % 2) * 0.35;
  return {x: p.x + Math.cos(p.rot) * off, z: p.z - Math.sin(p.rot) * off - (i % 4) * 0.3, rot: p.rot};
};
/** Wat Nakhon Chum's hall rises as the barge lands */
export const chumK = (t: number, Y: number) => (Y > 1705 ? 1 : smooth((beatK('raft', t) - 0.6) / 0.3));
export {LANDING};

// ------------------------------------------------------------------ Wat Tha Luang: a small monastery on the bank (2388)
export const KUTI: P[] = [
  [WAT_THA_LUANG[0] - 1.4, WAT_THA_LUANG[1] + 0.6],
  [WAT_THA_LUANG[0] + 1.4, WAT_THA_LUANG[1] + 0.7],
  [WAT_THA_LUANG[0] - 0.2, WAT_THA_LUANG[1] + 1.7],
];
export const kutiK = (j: number, t: number, Y: number) => (Y > 1846 ? 1 : Y < 1844 ? 0 : smooth((beatK('thaluang', t) - 0.05 - j * 0.15) / 0.25));
export const salaK = (t: number, Y: number) => (Y > 1846 ? 1 : Y < 1844 ? 0 : smooth((beatK('thaluang', t) - 0.45) / 0.3));
/** the big ordination hall of 2492 replaces the small sala */
export const ubosotK = (Y: number) => smooth((Y - 1946) / 4);
export const MONKS = 5;
export const monkAt = (i: number, t: number): P => {
  const a = (i / MONKS) * Math.PI * 2 + t * 0.45;
  return [WAT_THA_LUANG[0] + Math.cos(a) * 1.0, WAT_THA_LUANG[1] + 0.8 + Math.sin(a) * 0.5];
};

// ------------------------------------------------------------------ the shift: the Nan takes the eastern channel
/** 0 before (the Nan a narrow channel, the old Nan full), 1 after */
export const shiftK = (t: number, Y: number) => (Y > 1891 ? 1 : Y < 1869 ? 0 : smooth((beatK('shift', t) - 0.5) / 0.45));
/** the Nan's eastern channel opens in the beat's first half, when the camera is on it */
export const openK = (t: number, Y: number) => (Y > 1891 ? 1 : Y < 1869 ? 0 : smooth((beatK('shift', t) + 0.02) / 0.45));
export const NAN_L = lengthOf(NAN);
/** the widening front runs down the Nan from the north edge */
export const nanOpenAt = (d: number, t: number, Y: number) => (Y > 1891 ? 1 : smooth((frontD(t, Y) - d) / 5));
/** the opening front runs down the stretch the camera holds (north of the town) in the beat's first half, then on to
 *  the tile's edge while the camera is on the old Nan */
const frontD = (t: number, Y: number) => {
  const k = openK(t, Y);
  if (k <= 0) return -10;
  return 10 + k * 26 + smooth((beatK('shift', t) - 0.5) / 0.45) * 90;
};
export const frontAt = (t: number, Y: number) => {
  const k = openK(t, Y);
  if (k <= 0.01 || k >= 0.99) return null;
  return along(NAN, Math.min(NAN_L, frontD(t, Y) - 2));
};

// ------------------------------------------------------------------ the move: carts and boats to Tha Luang
const CART_L = lengthOf(CART_TRACK);
export const MOVE_CARTS = 4;
export const moveCartAt = (i: number, t: number) => {
  const k = beatK('move', t);
  if (k < -0.15 || k > 1.05) return null;
  const d = lerp(CART_L * 0.62, CART_L - 0.6, smooth((k + 0.1) / 0.75)) - i * 2.2;
  if (d < 0) return null;
  return along(CART_TRACK, d);
};
export const MOVE_WALKERS = 10;
export const moveWalkerAt = (i: number, t: number) => {
  const p = moveCartAt(Math.floor(i / 3), t);
  if (!p) return null;
  const s = i % 2 ? 1 : -1;
  return {x: p.x - Math.sin(p.rot) * 0.9 + Math.cos(p.rot) * s * 0.5, z: p.z - Math.cos(p.rot) * 0.9 - Math.sin(p.rot) * s * 0.5, rot: p.rot};
};
const BOAT_L = lengthOf(BOAT_LANE);
export const MOVE_BOATS = 3;
export const moveBoatAt = (i: number, t: number) => {
  const k = beatK('move', t);
  if (k < -0.15 || k > 1.05) return null;
  const d = lerp(0, BOAT_L - 0.3, smooth((k + 0.05) / 0.7)) - i * 1.8;
  if (d < 0) return null;
  return along(BOAT_LANE, d);
};
/** Luang Pho Phet carried on a palanquin from the landing into Wat Tha Luang */
const PALANQUIN_PATH: P[] = [[-1.2, -1.6], [-0.9, -0.6], [-0.3, 0.2], [WAT_THA_LUANG[0], WAT_THA_LUANG[1] - 0.2]];
const PAL_L = lengthOf(PALANQUIN_PATH);
export const palanquinAt = (t: number) => {
  const k = beatK('move', t);
  if (k < 0.5 || k > 1.0) return null;
  return along(PALANQUIN_PATH, smooth((k - 0.5) / 0.4) * PAL_L);
};
/** the first town's stilt houses go up round the temple as the carts arrive */
export const MOVE_HOUSES: P[] = [[-3.0, 2.4], [-4.4, 1.0], [-2.2, 4.0], [1.8, 3.0], [-5.6, 3.2], [-4.0, 5.0], [0.2, 4.6], [-6.8, 1.6]];
export const moveHouseK = (j: number, t: number, Y: number) => (Y > 1907 ? 1 : Y < 1890 ? 0 : smooth((beatK('move', t) - 0.3 - j * 0.05) / 0.18));

// ------------------------------------------------------------------ the rail: down the north-east bank to the station
const RAIL_L = lengthOf(RAIL);
export const STATION_D = atAlong(RAIL, STATION);
/** the train's distance along the line: in from the north edge, braking to a stop at the platform */
export const trainD = (t: number) => {
  const k = beatK('rail', t);
  if (k < -0.05) return null;
  if (k > 1.6) return null;
  return lerp(0, STATION_D, 1 - Math.pow(1 - smooth(clamp01((k + 0.05) / 0.7)), 1.5));
};
export const trainAt = (t: number, back = 0) => {
  const d = trainD(t);
  if (d === null) return null;
  return along(RAIL, Math.max(0, d - back));
};
export const railK = (Y: number) => smooth((Y - 1905.5) / 1.2);
export {RAIL_L};

// ------------------------------------------------------------------ the payoff: the Chalawan statue at Bueng Si Fai
/** the statue rises out of the park; standing from then on */
export const statueK = (t: number, Y: number) => (Y > 2026.5 ? 1 : Y < 2016 ? 0 : smooth((beatK('statue', t) + 0.1) / 0.45));
export const STATUE_L = 5.2;
export const crowdK = (t: number, Y: number) => (Y < 2016 ? 0 : smooth((beatK('statue', t) + 0.15) / 0.25));
export const CROWD = 22;
export const crowdAt = (i: number, t: number): P => {
  const a = (i / CROWD) * Math.PI * 2 + t * 0.12 * (i % 2 ? 1 : -1);
  const r = 3.3 + (i % 3) * 0.45;
  return [STATUE[0] + 0.6 + Math.cos(a) * r * 0.55, STATUE[1] - 0.2 + Math.sin(a) * r * 0.42];
};

export const ACTORS: Actor[] = [
  {id: 'chalawan', role: 'hero', during: [0, 3.0], size: COVER_L * 0.32, at: () => [COVER_AT[0], COVER_L * 0.06, COVER_AT[1]]},
  {
    id: 'diggers',
    during: [4.4, 8.4],
    size: 1.2,
    minInFrame: 0.7,
    at: (t, c) => {
      const p = diggerAt(3, t, c.Y);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {id: 'chedi', during: [6.2, 8.4], size: 1.0, at: (t, c) => (chediK(t, c.Y) > 0.05 ? [MAHATHAT[0], 1.0, MAHATHAT[1]] : null)},
  {
    id: 'barge',
    during: [9.0, 14.4],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = bargeAt(t);
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  ...KUTI.map((p, j): Actor => ({id: `kuti${j}`, during: [15.4 + j * 0.8, 19.8], size: 0.8, at: (t, c) => (kutiK(j, t, c.Y) > 0.05 ? [p[0], 0.5, p[1]] : null)})),
  // the shift, seen wide: the Nan opening by the town and the old Nan drying west of the lake
  {id: 'dry', during: [24.4, 25.6], size: 3.0, at: (t, c) => (shiftK(t, c.Y) > 0.02 && shiftK(t, c.Y) < 0.999 ? [-31.2, 0.3, -5.6] : null)},
  {
    id: 'widen',
    during: [21.0, 22.6],
    size: 2.4,
    minInFrame: 0.6,
    at: (t, c) => {
      const p = frontAt(t, c.Y);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  ...Array.from({length: 2}, (_, i): Actor => ({
    id: `movecart${i}`,
    during: [27.0, 31.4],
    size: 0.9,
    minInFrame: 0.6,
    at: (t) => {
      const p = moveCartAt(i, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  })),
  {
    id: 'train',
    during: [32.6, 37.8],
    size: 1.6,
    minInFrame: 0.6,
    at: (t) => {
      const p = trainAt(t);
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  // the grow shot: the town builds out over the paddies between the Nan and the lake (the sprawl)
  {id: 'sprawl', during: [39.2, 45.6], size: 14, at: () => [-4, 0.5, 4]},
  {id: 'statue-back', role: 'callback', during: [46.6, 54.0], size: 2.6, at: () => [STATUE[0], 1.0, STATUE[1]]},
  {id: 'crowd', during: [46.6, 54.0], size: 2.0, at: () => [STATUE[0] + 0.6, 0.5, STATUE[1] - 0.2]},
];
