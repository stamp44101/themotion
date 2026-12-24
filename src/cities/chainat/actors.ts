// Pure position math for Chai Nat's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  AVIARY, AVIARY_R, BATTLE, CALLBACK_AT, KHAO_PLONG, CALLBACK_S, COVER_AT, COVER_FROM, COVER_S, CREST, DAM, FLOAT_LANE, LAUNCH_LANDING,
  LAUNCH_LANE, OPENING_BANK, PAK_KHLONG, PARK_GATE, SWIRL, THAMMAMUN, THAMMAMUN_BANK,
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

// ------------------------------------------------------------------ the cover: the giant openbill stork (legend scale)
const LIFT_TO: P = [-30.0, -48.0];
/** glides in from the north (toward the camera, wings across the frame) over 0-2.0 s, wings beating, lands; stands with the wings half open; lifts off up the river at
 *  2.5 s and shrinks away over 2.6-3.8 s (>= 1 s), gone before the camera closes in on the temple */
export const heroPose = (t: number) => {
  const land = smooth(t / 2.0);
  const off = smooth((t - 2.5) / 1.4);
  const x = lerp(lerp(COVER_FROM[0], COVER_AT[0], land), LIFT_TO[0], off * 0.35);
  const z = lerp(lerp(COVER_FROM[1], COVER_AT[1], land), LIFT_TO[1], off * 0.35);
  const air = (1 - land) * 0.22 + off * 0.5;
  // big wing beats in the air, slower and smaller as it lands, a last spread on the ground, beating again to lift off
  const beatAmp = t < 2.0 ? 1 - land * 0.55 : t < 2.5 ? 0.2 : 0.9;
  const flap = Math.sin(t * 7.2) * beatAmp;
  const legs = smooth((t - 1.3) / 0.6) * (1 - smooth((t - 2.6) / 0.4));
  const k = 1 - smooth((t - 2.6) / 1.2);
  // the flight height stays at the v1 value (17): only the bird grows, so it still flies under the title
  return {x, z, y: air * 17, flap, legs, k, rot: off * Math.PI * 0.85};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ thammamun (ราว, Sukhothai): the vihara goes up
/** the vihara's walls and roof go up across the beat; it stands for the rest of the clip */
export const viharnK = (t: number, Y: number) => (Y > 1346 ? 1 : smooth((beatK('thammamun', t) - 0.12) / 0.62));
export const BUILDERS = 10;
/** the builders carry bricks and timber from the bank up to the hall and walk back */
export const BRICKS: P = [THAMMAMUN[0] + 1.6, THAMMAMUN[1] - 3.0];
export const builderAt = (i: number, t: number) => {
  const k = beatK('thammamun', t);
  if (k < -0.1 || k > 1.1) return null;
  const ph = (t * 0.22 + i / BUILDERS) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const side = (i % 2 ? 1 : -1) * 0.18;
  const a: P = [BRICKS[0] + side, BRICKS[1]];
  const b: P = [THAMMAMUN[0] + 0.9 + side, THAMMAMUN[1] - 0.9];
  return {x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), load: ph < 0.5};
};

// ------------------------------------------------------------------ the war (ราว, undated): the armies meet on the plain
/** Siam comes up from the south, the Burmese down from the north; they meet; the Burmese turn and go back north */
export const warAt = (t: number) => {
  const k = beatK('war', t);
  const meet = smooth((k + 0.05) / 0.45);
  const flee = smooth((k - 0.6) / 0.32);
  const gap = lerp(10.0, 3.6, meet);
  return {
    siamZ: BATTLE[1] + gap / 2 - flee * 1.2,
    burmaZ: BATTLE[1] - gap / 2 - flee * 6.0,
    turn: flee * Math.PI,
    swing: smooth((k - 0.3) / 0.15) * (1 - smooth((k - 0.55) / 0.15)),
    charging: k < 0.45,
    k,
  };
};
export {BATTLE};

// ------------------------------------------------------------------ thammachak (legend, ราว 2112-2133)
const FLOAT_L = lengthOf(FLOAT_LANE);
/** the image drifts down to the temple (0-0.42), circles in the channel (0.42-0.62), the boats tow it to the bank
 *  (0.62-0.76) and the villagers carry it up to the vihara (0.76-0.94); then it stands there for good */
export const BUDDHA_HOME: P = [THAMMAMUN[0] - 0.75, THAMMAMUN[1]];
export const buddhaAt = (t: number, Y: number) => {
  const k = beatK('thammachak', t);
  if (Y > 1591 || k >= 0.94) return {x: BUDDHA_HOME[0], z: BUDDHA_HOME[1], water: false, k: 1};
  if (k < -0.1) return null;
  if (k < 0.42) {
    const p = along(FLOAT_LANE, smooth(Math.max(0, k + 0.1) / 0.52) * FLOAT_L);
    return {x: p.x, z: p.z, water: true, k: 0};
  }
  if (k < 0.62) {
    const a = ((k - 0.42) / 0.2) * Math.PI * 3;
    const r = 0.32 * Math.sin(((k - 0.42) / 0.2) * Math.PI);
    return {x: SWIRL[0] + Math.sin(a) * r, z: SWIRL[1] - Math.cos(a) * r + r, water: true, k: 0};
  }
  if (k < 0.76) {
    const e = smooth((k - 0.62) / 0.14);
    return {x: lerp(SWIRL[0], THAMMAMUN_BANK[0] - 0.35, e), z: lerp(SWIRL[1], THAMMAMUN_BANK[1], e), water: true, k: 0};
  }
  const e = smooth((k - 0.76) / 0.18);
  return {x: lerp(THAMMAMUN_BANK[0] + 0.1, BUDDHA_HOME[0], e), z: lerp(THAMMAMUN_BANK[1], BUDDHA_HOME[1], e), water: false, k: 0};
};
/** the three boats with their ropes come out to the image while it circles, and tow it in */
export const towBoatAt = (i: number, t: number) => {
  const k = beatK('thammachak', t);
  if (k < 0.3 || k > 0.82) return null;
  const b = buddhaAt(t, 0);
  if (!b) return null;
  const out = smooth((k - 0.3) / 0.14);
  const a = (i / 3) * Math.PI * 2 + 0.6;
  const home: P = [THAMMAMUN_BANK[0] - 0.3, THAMMAMUN_BANK[1] - 0.9 + i * 0.9];
  const r = 0.55;
  const tx = k < 0.62 ? SWIRL[0] + Math.cos(a) * r * 0.5 - 0.35 : b.x - 0.45 + i * 0.05;
  const tz = k < 0.62 ? SWIRL[1] + Math.sin(a) * r : b.z + (i - 1) * 0.45;
  return {x: lerp(home[0], tx, out), z: lerp(home[1], tz, out), rot: Math.PI / 2 + (i - 1) * 0.3};
};
/** villagers waiting on the bank, then walking up with the image */
export const BANK_PEOPLE = 14;
export const bankPersonAt = (i: number, t: number): P | null => {
  const k = beatK('thammachak', t);
  if (k < -0.1 || k > 1.1) return null;
  const b = buddhaAt(t, 0);
  const row = i % 7;
  const col = Math.floor(i / 7);
  const wait: P = [THAMMAMUN_BANK[0] + 0.35 + col * 0.3, THAMMAMUN_BANK[1] - 1.1 + row * 0.36];
  if (!b || k < 0.76) return wait;
  const e = smooth((k - 0.76) / 0.18);
  return [lerp(wait[0], b.x + 0.3 + col * 0.25, e), lerp(wait[1], b.z - 0.7 + row * 0.22, e)];
};

// ------------------------------------------------------------------ suk (ราว 2438-2458): the prince's launch at the fork
const LAUNCH_L = lengthOf(LAUNCH_LANE);
export const launchAt = (t: number) => {
  const k = beatK('suk', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = smooth((k + 0.05) / 0.6);
  return {...along(LAUNCH_LANE, u * LAUNCH_L), moored: u >= 1};
};
/** the sailors walk from the landing to the temple, two by two */
export const SAILORS = 8;
export const sailorAt = (i: number, t: number) => {
  const k = beatK('suk', t);
  const u = (k - 0.58 - (i >> 1) * 0.04) / 0.3;
  if (u < 0 || k > 1.1) return null;
  const e = smooth(u);
  const dest: P = [PAK_KHLONG[0] + 0.9 + (i % 2) * 0.3, PAK_KHLONG[1] + 0.2 + (i >> 1) * 0.28];
  return {x: lerp(LAUNCH_LANDING[0], dest[0], e), z: lerp(LAUNCH_LANDING[1], dest[1], e), rot: Math.atan2(dest[0] - LAUNCH_LANDING[0], dest[1] - LAUNCH_LANDING[1]), moving: u < 1};
};
export const FOLK = 12;
export const folkAt = (i: number, t: number): P => {
  const a = (i / FOLK) * Math.PI * 1.3 + 0.2;
  return [PAK_KHLONG[0] + Math.cos(a) * 1.3 + Math.sin(t * 0.7 + i) * 0.04, PAK_KHLONG[1] + 0.4 + Math.sin(a) * 0.9];
};

// ------------------------------------------------------------------ the dam (2494/2495-2500)
/** the piers rise across the beat from the north bank out (counter 1951.5-1956.9) */
export const pierK = (i: number, n: number, Y: number) => smooth((Y - 1952.0 - (i / n) * 2.4) / 1.6);
/** the gates and the deck go in once the piers stand */
export const gateK = (Y: number) => smooth((Y - 1955.6) / 1.0);
export const craneK = (Y: number) => smooth((Y - 1951.8) / 0.6) * (1 - smooth((Y - 1956.4) / 0.5));
/** the gates lift at the opening (the counter holds on 2500: driven by the beat), and stay part-open after */
export const openK = (t: number, Y: number) => (Y < 1956.95 ? 0 : Y > 1958 ? 0.55 : smooth((beatK('damopen', t) - 0.12) / 0.4));
/** flags and the crowd at the opening */
export const openingK = (t: number) => smooth((beatK('damopen', t) + 0.15) / 0.15) * (1 - smooth((beatK('damopen', t) - 1.08) / 0.12));
export const DAM_WORKERS = 10;
export const damWorkerAt = (i: number, t: number): P => {
  const ph = (t * 0.3 + i / DAM_WORKERS) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [OPENING_BANK[0] - 0.4 + (i % 3) * 0.3, OPENING_BANK[1] - 0.2];
  const b: P = [CREST[0][0] + 0.15 + (i % 3) * 0.15, CREST[0][1] - 0.3];
  const e = smooth(u);
  return [lerp(a[0], b[0], e), lerp(a[1], b[1], e)];
};
export const OPEN_CROWD = 28;
export const openCrowdAt = (i: number, t: number): P => {
  const j = i % 14;
  const row = Math.floor(i / 14);
  return [OPENING_BANK[0] - 1.6 + j * 0.2 + Math.sin(t * 0.6 + i) * 0.02, OPENING_BANK[1] - 0.3 - row * 0.32 + j * 0.06];
};
/** a tug with rice barges comes down to the lock at the end */
export const BARGE_LANE: P[] = [[33.9, 22.5], [35.6, 21.5], [38.0, 20.4], [39.5, 20.15]];
const BARGE_L = lengthOf(BARGE_LANE);
export const bargeAt = (j: number, t: number) => {
  const k = beatK('today', t);
  if (k < -0.05) return null;
  const d = (0.35 + 0.65 * smooth(k / 0.85)) * BARGE_L - j * 0.75;
  if (d < 0) return null;
  return along(BARGE_LANE, d);
};

// ------------------------------------------------------------------ the bird park (built ราว 2526)
/** the aviary's net rises inside the birdpark beat (the counter passes 1983 at about 2 s in) */
export const aviaryK = (Y: number) => smooth((Y - 1981.0) / 4.0);
export const FLOCK = 16;
/** small birds wheeling inside the net */
export const flockAt = (i: number, t: number) => {
  const a = t * (0.6 + (i % 4) * 0.15) + i * 1.9;
  const r = AVIARY_R * (0.35 + (i % 5) * 0.11);
  return [AVIARY[0] + Math.cos(a) * r, 0.35 + (i % 3) * 0.22 + Math.sin(t * 2 + i) * 0.05, AVIARY[1] + Math.sin(a) * r] as [number, number, number];
};
export const VISITORS = 16;
/** visitors walk from the car park by the road up to the aviary's door, in a strung-out line */
export const visitorAt = (i: number, t: number) => {
  const k = beatK('birdpark', t);
  if (k < 0.15 || k > 1.2) return null;
  const door: P = [AVIARY[0] - AVIARY_R * 0.75, AVIARY[1] + AVIARY_R * 0.6];
  const u = ((t * 0.12 + i / VISITORS) % 1);
  return {x: lerp(PARK_GATE[0], door[0], u), z: lerp(PARK_GATE[1], door[1], u), rot: Math.atan2(door[0] - PARK_GATE[0], door[1] - PARK_GATE[1])};
};
/** the stork of the cover comes back: it glides down from เขาพลอง onto the top of the giant aviary and stands, wings half open.
 *  `y` is absolute (the hill's crown at the start, the dome's top at the end) */
export const DOME_TOP = AVIARY_R * 0.75;
export const callbackPose = (t: number, ground: (x: number, z: number) => number = () => 0) => {
  const k = beatK('birdpark', t);
  const land = smooth((k - 0.05) / 0.35);
  const gone = smooth((t - 52.0) / 1.4);
  const from: P = [KHAO_PLONG[0], KHAO_PLONG[1]];
  const y0 = ground(from[0], from[1]) + 2.2;
  const y1 = ground(CALLBACK_AT[0], CALLBACK_AT[1]) + DOME_TOP - 0.02;
  return {
    x: lerp(from[0], CALLBACK_AT[0], land),
    z: lerp(from[1], CALLBACK_AT[1], land),
    y: lerp(y0, y1, land) + Math.sin(land * Math.PI) * 0.8,
    flap: Math.sin(t * 6) * (1 - land * 0.75),
    legs: smooth((k - 0.25) / 0.15),
    k: smooth((k - 0.0) / 0.1) * (1 - gone),
  };
};

export const ACTORS: Actor[] = [
  {
    id: 'stork',
    role: 'hero',
    during: [0, 2.6],
    size: COVER_S * 0.9,
    tall: COVER_S * 1.4,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, h.y + COVER_S * 0.3, h.z];
    },
  },
  {
    id: 'builders',
    during: [4.4, 8.6],
    size: 1.0,
    minInFrame: 0.8,
    at: (t) => {
      const p = builderAt(2, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'armies',
    during: [10.0, 14.4],
    size: 2.0,
    minInFrame: 0.8,
    at: (t) => [BATTLE[0], 0.6, warAt(t).burmaZ + 1.0],
  },
  {
    id: 'thammachak',
    during: [16.0, 20.4],
    size: 0.8,
    minInFrame: 0.8,
    at: (t, ctx) => {
      const b = buddhaAt(t, ctx.Y);
      return b ? [b.x, 0.5, b.z] : null;
    },
  },
  {
    id: 'launch',
    during: [22.2, 26.4],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = launchAt(t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'sprawl', during: [28.6, 35.0], size: 8, at: () => [3, 0.4, 2]},
  {id: 'dam-piers', during: [36.6, 40.0], size: 2.2, at: () => [DAM[0], 0.4, DAM[1]]},
  {id: 'dam-gates', during: [41.4, 44.6], size: 2.2, at: () => [DAM[0], 0.5, DAM[1]]},
  {
    id: 'visitors',
    during: [46.6, 50.4],
    size: 0.8,
    minInFrame: 0.7,
    at: (t) => {
      const p = visitorAt(4, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'stork-back',
    role: 'callback',
    during: [47.0, 50.4],
    size: CALLBACK_S * 0.8,
    tall: CALLBACK_S * 1.05,
    at: (t, ctx) => {
      const c = callbackPose(t, ctx.ground);
      return [c.x, c.y + CALLBACK_S * 0.6, c.z];
    },
  },
  {
    id: 'barges',
    during: [54.0, 56.2],
    size: 0.8,
    minInFrame: 0.7,
    at: (t) => {
      const p = bargeAt(0, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
];
