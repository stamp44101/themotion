// Pure position math for Sa Kaeo's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  ARMY_IN, ARMY_OUT, CAMP, CART_TRACK, COVER_AT, COVER_FROM, COVER_S, GATE, MARKET, POND_E_C, POND_W_C, PRASAT, RAIL,
  SQUARE, STATION,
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
/** 1 inside a beat, fading in over `fin` s before it starts and out over `fout` s after it ends (every fade >= 1 s) */
export const during = (id: string, t: number, fin = 1.0, fout = 1.2) => {
  const [a, b] = STORY.at(id);
  return smooth((t - a + fin) / fin) * (1 - smooth((t - b) / fout));
};

// ------------------------------------------------------------------ the cover: a war elephant at legend scale at the ponds
/** walks in from the north 0-1.5 s, drinks 1.5-2.2 s, lifts its trunk and trumpets 2.2-2.9 s, sinks away 2.7-3.7 s */
export const heroPose = (t: number) => {
  const run = smooth(t / 1.6);
  const x = lerp(COVER_FROM[0], COVER_AT[0], run);
  const z = lerp(COVER_FROM[1], COVER_AT[1], run);
  const walk = t * 0.9 * (1 - run * 0.5);
  const stride = 1 - smooth((t - 1.1) / 0.5);
  // trunk: hangs (0.1) as it walks, curls down into the water (0.9) to drink, lifts high (-1) to trumpet
  const drink = smooth((t - 1.3) / 0.4) * (1 - smooth((t - 2.05) / 0.3));
  const lift = smooth((t - 2.05) / 0.4);
  const trunk = 0.1 + drink * 0.8 - lift * 1.1;
  const spray = smooth((t - 2.25) / 0.2) * (1 - smooth((t - 3.0) / 0.4));
  // sinks over 2.7-3.7 s (>= 1 s), gone before the camera reaches the prasat
  const k = 1 - smooth((t - 2.7) / 1.0);
  return {x, z, rot: Math.atan2(COVER_AT[0] - COVER_FROM[0], COVER_AT[1] - COVER_FROM[1]) * (1 - run * 0.6), walk, stride, trunk, drink, spray, k};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ Prasat Sdok Kok Thom (far place)
/** the sanctuary rises through the beat (counter ราว 1046-1058) */
export const prasatK = (t: number, Y: number) => (Y < 1045.5 ? 0 : Y > 1060 ? 1 : smooth((beatK('prasat', t) - 0.04) / 0.78));
/** it falls to ruin over the centuries after Angkor (off screen: the counter jumps), the Fine Arts Department restores it
 *  2539-2553, it is lit as a historical park (2560) */
export const ruinK = (Y: number) => smooth((Y - 1450) / 300) * (1 - smooth((Y - 1996) / 14));
export const litK = (Y: number) => smooth((Y - 2017) / 1.5);
/** the masons and the elephants' sledges, only while it is being raised */
export const crewK = (t: number) => during('prasat', t, 1.0, 1.0);
export const MASONS = 10;
export const masonAt = (i: number, t: number) => {
  const ph = (t * 0.32 + i * 0.137) % 1;
  const a = (i / MASONS) * Math.PI * 2;
  const pile: P = [PRASAT[0] - 3.4, PRASAT[1] + 2.2];
  const dest: P = [PRASAT[0] + Math.cos(a) * 0.9, PRASAT[1] + Math.sin(a) * 0.9];
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const e = smooth(u);
  return {x: lerp(pile[0], dest[0], e), z: lerp(pile[1], dest[1], e), rot: Math.atan2(dest[0] - pile[0], dest[1] - pile[1]) + (ph < 0.5 ? 0 : Math.PI), load: ph < 0.5};
};
export const SLEDGES = 2;
export const sledgeAt = (i: number, t: number) => {
  const ph = (t * 0.18 + i * 0.5) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [PRASAT[0] - 6.8, PRASAT[1] + 3.6 - i * 1.6];
  const b: P = [PRASAT[0] - 3.8, PRASAT[1] + 2.4 - i * 0.6];
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI)};
};

// ------------------------------------------------------------------ the army (ราว 2323): to the ponds and camp
const IN_L = lengthOf(ARMY_IN);
export const ARMY_ELEPHANTS = 5;
export const ARMY_MEN = 28;
/** the column's head runs down ARMY_IN to the ponds and halts there (k 0-0.6), then the camp stands */
const armyHead = (t: number) => (IN_L + 0.4) * smooth((beatK('army', t) + 0.12) / 0.72);
export const armyK = (t: number) => during('army', t, 0.6, 1.2);
/** the elephants walk at the head; at the halt each steps to its place on the ponds' north bank and drinks */
export const BANK: P[] = [
  [POND_E_C[0] - 0.3, POND_E_C[1] - 1.4], [POND_E_C[0] + 0.6, POND_E_C[1] - 1.35], [POND_W_C[0] + 0.3, POND_W_C[1] - 1.4],
  [POND_W_C[0] - 0.6, POND_W_C[1] - 1.35], [-0.3, -1.6],
];
export const armyElephantAt = (i: number, t: number) => {
  const k = beatK('army', t);
  if (k < -0.15 || k > 1.25) return null;
  const d = armyHead(t) - i * 1.3;
  if (d < 0) return null;
  const p = along(ARMY_IN, Math.min(d, IN_L));
  const halt = smooth((k - 0.6) / 0.22);
  const [bx, bz] = BANK[i];
  const x = lerp(p.x, bx, halt);
  const z = lerp(p.z, bz, halt);
  return {x, z, rot: lerp(p.rot, Math.PI * 0.02 * i, halt), walking: halt < 0.95 && d < IN_L + 0.3, drink: smooth((k - 0.8) / 0.12)};
};
/** the men file two abreast behind the elephants, then fan out into the camp south-west of the ponds */
export const armyManAt = (i: number, t: number) => {
  const k = beatK('army', t);
  if (k < -0.15 || k > 1.25) return null;
  const d = armyHead(t) - ARMY_ELEPHANTS * 1.3 - 0.6 - Math.floor(i / 2) * 0.5;
  if (d < 0) return null;
  const p = along(ARMY_IN, Math.min(d, IN_L - 0.6));
  const s = i % 2 ? 0.2 : -0.2;
  const camp = smooth((k - 0.66) / 0.25);
  const a = (i / ARMY_MEN) * Math.PI * 2;
  const c: P = [CAMP[0] + Math.cos(a) * (1.0 + (i % 3) * 0.45), CAMP[1] + Math.sin(a) * (0.9 + (i % 3) * 0.35)];
  return {
    x: lerp(p.x + Math.cos(p.rot) * s, c[0], camp),
    z: lerp(p.z - Math.sin(p.rot) * s, c[1], camp),
    rot: p.rot,
    walking: camp < 0.95,
  };
};
/** the camp's tents go up at the halt (>= 1 s) */
export const tentK = (t: number) => smooth((beatK('army', t) - 0.62) / 0.24) * armyK(t);
export const TENTS: P[] = [[-4.6, -5.4], [-3.2, -5.9], [-5.4, -3.8], [-2.4, -3.0], [-4.2, -2.6], [-6.0, -5.2]];
void ARMY_OUT;

// ------------------------------------------------------------------ the village: ox carts come in, houses go up
const CART_L = lengthOf(CART_TRACK);
export const CARTS = 4;
export const cartAt = (i: number, t: number) => {
  const k = beatK('village', t);
  if (k < -0.1 || k > 1.2) return null;
  const u = (k + 0.05 - i * 0.16) / 0.62;
  if (u < 0) return null;
  const p = along(CART_TRACK, smooth(Math.min(1, u)) * (CART_L - i * 0.9));
  return {...p, moving: u < 1};
};
export const cartK = (t: number) => during('village', t, 0.8, 1.2);
/** วัดสระแก้ว's hall goes up inside the beat (counter 1888-1915) */
export const watK = (Y: number) => smooth((Y - 1896) / 8);

// ------------------------------------------------------------------ the railway: the track is laid, the first train comes in
/** the track is laid from the north-west to the station and on east, on the beat (the counter holds on 2469) */
export const RAIL_L = lengthOf(RAIL);
export const trackK = (t: number, Y: number) => (Y < 1925.9 ? 0 : Y > 1927 ? 1 : smooth((beatK('rail', t) + 0.02) / 0.32));
export const stationK = (t: number, Y: number) => (Y < 1925.9 ? 0 : Y > 1927 ? 1 : smooth((beatK('rail', t) - 0.04) / 0.3));
/** distance along RAIL of the station */
export const STATION_D = Math.hypot(STATION[0] - RAIL[0][0], STATION[1] - RAIL[0][1]);
/** the trains: [t0, t1, d0, d1, stop at the station from ts to te] */
type Run = {t0: number; t1: number; steam: boolean};
const RUNS: Run[] = [
  // the first train: in from Kabin Buri, stops at Sa Kaeo, goes on east toward Aranyaprathet
  {t0: STORY.at('rail')[0] + 1.0, t1: STORY.at('rail')[1] + 4.0, steam: true},
  // a later train through the growing town
  {t0: 29.0, t1: 34.4, steam: true},
];
/** the head of train j, as a distance along RAIL, or null; it brakes into the station, waits, and pulls out */
export const trainHead = (j: number, t: number) => {
  const r = RUNS[j];
  if (t < r.t0 || t > r.t1) return null;
  const T = r.t1 - r.t0;
  const u = (t - r.t0) / T;
  // first run: arrive by u 0.36, stand until 0.62, then leave; the later one just passes (with a short stop)
  const ua = j === 0 ? 0.36 : 0.3;
  const ul = j === 0 ? 0.62 : 0.42;
  const stop = STATION_D + 0.9;
  if (u < ua) return lerp(j === 0 ? stop - 16 : -0.5, stop, 1 - (1 - u / ua) ** 2);
  if (u < ul) return stop;
  const v = (u - ul) / (1 - ul);
  return lerp(stop, RAIL_L + 3.0, v * v);
};
export const TRAINS = RUNS.length;
export const trainSteam = (j: number) => RUNS[j].steam;
/** one car's spacing along the rail (drawn ~1.6x real so the train reads) */
export const CAR_GAP = 0.62;
export const CARS = 4;
export const carAt = (j: number, c: number, t: number) => {
  const h = trainHead(j, t);
  if (h === null) return null;
  const d = h - c * CAR_GAP;
  if (d < 0.05 || d > RAIL_L - 0.05) return null;
  return along(RAIL, d);
};
/** the crowd on the platform for the first train */
export const platformK = (t: number) => during('rail', t, 0.4, 1.2) * smooth((beatK('rail', t) - 0.2) / 0.2);

// ------------------------------------------------------------------ the province: the flag goes up on the square
export const flagK = (t: number, Y: number) => (Y < 1992.9 ? 0 : Y > 1994 ? 1 : smooth((beatK('province', t) - 0.18) / 0.5));
export const crowdK = (t: number) => during('province', t, 0.8, 1.2);
export const HALL: P = [SQUARE[0] - 1.6, SQUARE[1] - 1.2];
export const hallK = (Y: number) => smooth((Y - 1993) / 0.4);
export const CROWD = 36;
export const crowdAt = (i: number, t: number): P => {
  const a = (i / CROWD) * Math.PI * 1.6 + 0.6;
  const r = 1.0 + (i % 3) * 0.25;
  return [SQUARE[0] + Math.cos(a) * r + Math.sin(t * 0.7 + i) * 0.03, SQUARE[1] + Math.sin(a) * r * 0.8];
};

// ------------------------------------------------------------------ Rong Kluea: carts through the border gate, the stalls
export const marketK = (Y: number) => smooth((Y - 1994) / 1.2);
export const CARTS_M = 8;
/** the pushcarts (รถเข็น) come in from the gate, along the lane to the market, and back */
export const pushcartAt = (i: number, t: number) => {
  const ph = (t * 0.16 + i * 0.125) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [GATE[0] - 0.4, GATE[1] + (i % 2 ? 0.2 : -0.2)];
  const b: P = [MARKET[0] + 1.8, MARKET[1] + (i % 4) * 0.35 - 0.5];
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), full: ph < 0.5};
};
export const SHOPPERS = 36;
export const shopperAt = (i: number, t: number) => {
  const lane = i % 4;
  const ph = (t * 0.05 + i * 0.173) % 1;
  const x = MARKET[0] - 2.6 + ph * 4.2;
  const z = MARKET[1] - 1.2 + lane * 0.8 + 0.4;
  return {x, z, rot: Math.PI / 2};
};
export const marketBusyK = (t: number) => during('market', t, 1.0, 1.4);

// ------------------------------------------------------------------ the payoff: the town round the ponds at dusk; the giant
export const WALKERS = 30;
export const walkerAt = (i: number, t: number) => {
  // round the park's path (an ellipse round both ponds)
  const ph = (t * 0.02 * (i % 2 ? 1 : -1) + i / WALKERS) % 1;
  const a = ph * Math.PI * 2;
  return {x: -0.25 + Math.cos(a) * 2.5, z: -0.2 + Math.sin(a) * 1.65, rot: a + (i % 2 ? Math.PI / 2 : -Math.PI / 2)};
};
export const walkersK = (t: number) => during('ponds', t, 1.0, 1.4);
/** the giant comes back: rises out of the ground north of the ponds over 1.2 s, drinks, lifts its trunk; sinks before the end */
export const callbackPose = (t: number) => {
  const [a] = STORY.at('ponds');
  const k = smooth((t - a - 0.4) / 1.2) * (1 - smooth((t - 52.6) / 1.2));
  const drink = smooth((t - a - 1.8) / 0.6) * (1 - smooth((t - a - 4.0) / 0.5));
  const lift = smooth((t - a - 4.0) / 0.6);
  return {k, trunk: 0.1 + drink * 0.8 - lift * 1.0, spray: lift * (1 - smooth((t - 52.4) / 0.6)), x: COVER_AT[0], z: COVER_AT[1]};
};

export const ACTORS: Actor[] = [
  {
    id: 'war-elephant',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_S * 1.4,
    // the canopy's gilt finial tops out at ~4.15 of the elephant's own units
    tall: COVER_S * 2.8,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, COVER_S * 1.4, h.z + COVER_S * 0.3];
    },
  },
  {id: 'masons', during: [3.6, 8.6], size: 2.4, minInFrame: 0.8, at: (t) => (crewK(t) > 0.05 ? [PRASAT[0] - 2.6, 0.4, PRASAT[1] + 1.4] : null)},
  {
    id: 'army',
    during: [10.2, 14.4],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = armyElephantAt(0, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'carts',
    during: [16.0, 20.0],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = cartAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'first-train',
    during: [22.6, 26.2],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const p = carAt(0, 0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'sprawl', during: [27.4, 34.6], size: 10, at: () => [12, 0.5, 0]},
  {id: 'flag', during: [36.0, 40.0], size: 1.4, tall: 2.4, at: () => [SQUARE[0], 0.6, SQUARE[1]]},
  {
    id: 'pushcarts',
    during: [41.4, 46.4],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const p = pushcartAt(2, t);
      return [p.x, 0.3, p.z];
    },
  },
  {
    id: 'giant-returns',
    role: 'callback',
    during: [48.4, 52.6],
    size: COVER_S * 1.2,
    tall: COVER_S * 2.8,
    at: (t) => (callbackPose(t).k > 0.05 ? [COVER_AT[0], COVER_S * 1.4, COVER_AT[1] + COVER_S * 0.3] : null),
  },
];
