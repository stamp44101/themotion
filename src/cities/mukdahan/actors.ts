// Pure position math for Mukdahan's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {BRIDGE, HALL, LAO_BANK, MAIN_ST, MARKET, PALM7, THAI_BANK, TOWER, bankX} from './places';
import {STORY} from './timeline';

export type P = [number, number];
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
/** x of the Thai (west) and Lao (east) banks at z */
export const thaiX = (z: number) => bankX(THAI_BANK, z);
export const laoX = (z: number) => bankX(LAO_BANK, z);

// ------------------------------------------------------------------ the cover: the seven-crowned palm and the gem
/** the legend-scale palm stands on the bank west of the creek's mouth */
export const GIANT_PALM: P = [-9.0, -3.0];
export const PALM_H = 48;
/** both stand through the cover and sink away over 1.2 s, before the camera closes in on the creek (gone by 3.5 s) */
export const coverK = (t: number) => 1 - smooth((t - 2.3) / 1.2);
export const PEARL_R = 8.5;
/** the gem rises out of the crowns and drifts east over the Mekong (y, the height of its centre) */
export const pearlAt = (t: number): [number, number, number] => {
  const u = smooth(t / 2.6);
  return [lerp(GIANT_PALM[0] + 1, 8.0, u), lerp(PALM_H + 2, PALM_H + 5, u) + Math.sin(t * 2.2) * 0.8, lerp(GIANT_PALM[1], -10.0, u)];
};

// ------------------------------------------------------------------ hunter: the dugout crosses; the hunter finds the palm
export const DUGOUT_PATH: P[] = [[laoX(-9.0) - 0.8, -9.0], [8.0, -7.6], [thaiX(-6.4) + 0.7, -6.4]];
const DUGOUT_L = lengthOf(DUGOUT_PATH);
export const dugoutAt = (t: number) => {
  const k = beatK('hunter', t);
  if (k < -0.1 || t > STORY.at('found')[0] + 1.0) return null;
  return along(DUGOUT_PATH, DUGOUT_L * smooth((k + 0.1) / 0.62));
};
/** the hunter steps ashore and walks to the palm and the ruins */
export const HUNTER_PATH: P[] = [[thaiX(-6.4) - 0.3, -6.4], [PALM7[0] + 0.5, PALM7[1] - 0.2], [-2.2, -3.8]];
const HUNTER_L = lengthOf(HUNTER_PATH);
export const hunterAt = (t: number) => {
  const k = beatK('hunter', t);
  if (k < 0.5 || t > STORY.at('found')[0] + 1.0) return null;
  return along(HUNTER_PATH, HUNTER_L * smooth((k - 0.5) / 0.42));
};
/** the ruined temple of the legend: broken brick stumps west of the bank (it becomes Wat Si Mongkhon Tai's ground) */
export const RUINS: P[] = [[-2.6, -2.6], [-3.4, -3.4], [-2.0, -1.8], [-3.6, -2.2]];

// ------------------------------------------------------------------ found: the boats bring the people across from Laos
export const FOUND_BOATS = 7;
const FB_Z = [-4.6, -3.4, -2.2, -1.0, 0.2, 1.4, -5.8];
export const foundBoatAt = (i: number, t: number) => {
  const k = beatK('found', t);
  const k0 = (i % 4) * 0.06 + (i > 3 ? 0.12 : 0);
  if (k < k0 - 0.02 || k > 1.05) return null;
  const u = smooth((k - k0) / 0.55);
  const z1 = FB_Z[i];
  const z0 = z1 - 3.0; // they set out upstream and drift down with the current as they cross
  const x0 = laoX(z0) - 0.8;
  const x1 = thaiX(z1) + 0.75;
  return {x: lerp(x0, x1, u), z: lerp(z0, z1, u), rot: Math.atan2(x1 - x0, z1 - z0), u};
};
/** the settlers walk up from the landings to the town ground */
export const SETTLERS = 18;
export const settlerAt = (i: number, t: number) => {
  const b = i % FOUND_BOATS;
  const k = beatK('found', t);
  const k0 = (b % 4) * 0.06 + (b > 3 ? 0.12 : 0) + 0.56 + Math.floor(i / FOUND_BOATS) * 0.04;
  if (k < k0 || k > 1.08) return null;
  const u = smooth((k - k0) / 0.34);
  const z = FB_Z[b] + (i % 3) * 0.3;
  const x0 = thaiX(z) - 0.4;
  const x1 = x0 - 3.0 - (i % 4) * 0.5;
  return {x: lerp(x0, x1, u), z: z + u * 0.4, rot: -Math.PI / 2};
};
/** the first stilt houses go up behind the landing */
export const FOUND_HOUSES: P[] = [[-3.8, -1.2], [-4.4, 1.0], [-3.2, -5.2], [-5.6, -3.6], [-2.4, 1.0], [-6.0, 2.0], [-5.2, -6.2], [-1.6, 4.4]];
export const foundHouseK = (j: number, t: number, Y: number) => (Y > 1771 ? 1 : smooth((beatK('found', t) - 0.6 - j * 0.04) / 0.16));
/** the sim of Wat Si Mongkhon Tai, on the ruins (from the founding) */
export const SIM_AT: P = [-2.8, -2.6];
export const SIM_ROT = Math.PI / 2;
export const simK = (t: number, Y: number) => (Y > 1771 ? 1 : smooth((beatK('found', t) - 0.5) / 0.2));

// ------------------------------------------------------------------ thonburi: the elephants bring the appointment
export const ELE_PATH: P[] = [[-30.0, -0.3], [-25.1, -0.3], [-22.6, 1.9], [-19.5, 5.4], [-12.0, 4.2], [-6.4, 3.3]];
const ELE_L = lengthOf(ELE_PATH);
export const ELEPHANTS = 4;
export const elephantAt = (i: number, t: number) => {
  const k = beatK('thonburi', t);
  if (k < -0.1 || k > 1.1) return null;
  const d = lerp(ELE_L * 0.45, ELE_L - 0.4, smooth((k + 0.1) / 0.85)) - i * 1.5;
  return along(ELE_PATH, d);
};
/** the walkers with the parasols beside the elephants */
export const ESCORT = 8;
export const escortAt = (i: number, t: number) => {
  const p = elephantAt(Math.floor(i / 2), t);
  if (!p) return null;
  const s = i % 2 ? 1 : -1;
  return {x: p.x + Math.cos(p.rot) * s * 0.75, z: p.z - Math.sin(p.rot) * s * 0.75, rot: p.rot};
};
/** the ruler's hall (หอโฮง) by the street, where they stop: up from the founding */
export const HAW_HONG: P = [-5.4, 5.0];
/** the town people waiting at the hall */
export const WAITING: P[] = Array.from({length: 10}, (_, i) => [-9.6 + (i % 5) * 0.55, 2.2 - Math.floor(i / 5) * 0.6] as P);

// ------------------------------------------------------------------ trade: ferries between the two banks
export const FERRIES = 4;
const FERRY_Z: [number, number][] = [
  [2.0, -1.0],
  [3.6, 0.4],
  [-1.6, -3.4],
  [5.2, 2.2],
];
export const ferryAt = (i: number, t: number, live = false) => {
  const k = beatK('trade', t);
  if (!live && (k < -0.1 || k > 1.1)) return null;
  const [zt, zl] = FERRY_Z[i];
  const ph = (t * 0.16 + i * 0.27) % 1;
  // there and back: u 0 at the Thai landing, 1 at the Lao landing
  const u = smooth(ph < 0.5 ? ph * 2 : 2 - ph * 2);
  const x0 = thaiX(zt) + 0.8;
  const x1 = laoX(zl) - 0.8;
  const dir = ph < 0.5 ? 1 : -1;
  return {x: lerp(x0, x1, u), z: lerp(zt, zl, u), rot: Math.atan2((x1 - x0) * dir, (zl - zt) * dir)};
};

// ------------------------------------------------------------------ province: the parade to the provincial hall
export const PARADE_PATH: P[] = [[-16.0, -7.9], [-13.6, -8.1], [-8.4, -6.9], [-7.2, -5.2], [-6.6, -3.6]];
const PARADE_L = lengthOf(PARADE_PATH);
export const PARADE = 24;
export const paradeAt = (i: number, t: number) => {
  const k = beatK('province', t);
  if (k < -0.1 || k > 1.1) return null;
  const row = Math.floor(i / 3);
  const col = (i % 3) - 1;
  const d = lerp(PARADE_L * 0.5, PARADE_L - 0.4, smooth((k + 0.1) / 0.8)) - row * 0.7;
  if (d < 0) return null;
  const p = along(PARADE_PATH, d);
  return {x: p.x + Math.cos(p.rot) * col * 0.45, z: p.z - Math.sin(p.rot) * col * 0.45, rot: p.rot};
};
/** the hall stands from the province (it goes up as the parade comes in) */
export const hallK = (t: number, Y: number) => (Y > 1983 ? 1 : Y < 1981 ? 0 : smooth((beatK('province', t) + 0.3) / 0.5));
export const HALL_ROT = 0;

// ------------------------------------------------------------------ tower: Ho Kaeo rises; the gem comes back to its top
/** drawn x5 (65.5 m true is 0.66 units, a speck on the wide shots): 3.3 units to the top of its gem */
export const TOWER_H = 3.3;
export const towerK = (t: number, Y: number) => (Y > 1997 ? 1 : Y < 1995 ? 0 : smooth((beatK('tower', t) + 0.25) / 0.6));
/** the gem's flight: from over the river at legend size down onto the tower's top */
export const towerPearlAt = (t: number, Y: number) => {
  if (Y < 1995) return null;
  const top: [number, number, number] = [TOWER[0], TOWER_H - 0.3, TOWER[1]];
  if (Y > 1997) return {p: top, r: 0.34};
  const k = beatK('tower', t);
  if (k < 0.2) return null;
  const u = smooth((k - 0.2) / 0.55);
  return {
    p: [lerp(TOWER[0] + 7, top[0], u), lerp(TOWER_H + 7, top[1], u) + Math.sin(t * 2.4) * 0.3 * (1 - u), lerp(TOWER[1] - 5, top[2], u)] as [number, number, number],
    r: lerp(1.6, 0.34, u),
    u,
  };
};

// ------------------------------------------------------------------ bridge: the spans reach out from both banks; the trucks cross
export const BRIDGE_LEN = Math.hypot(BRIDGE[1][0] - BRIDGE[0][0], BRIDGE[1][1] - BRIDGE[0][1]);
export const DECK_Y = 0.9;
export const spanK = (t: number, Y: number) => (Y > 2007 ? 1 : Y < 2005 ? 0 : smooth((beatK('bridge', t) + 0.2) / 0.62));
export const TRUCKS = 8;
export const truckAt = (i: number, t: number, Y: number) => {
  if (spanK(t, Y) < 1) return null;
  const live = Y > 2007;
  const k = live ? (t * 0.06 + i / TRUCKS) % 1 : (beatK('bridge', t) - 0.42) * 1.5 + i / TRUCKS - 0.55;
  if (!live && (k < 0 || k > 1)) return null;
  const dir = i % 2 ? 1 : -1;
  const u = dir > 0 ? k : 1 - k;
  const [a, b] = BRIDGE;
  // Laos drives on the right, Thailand on the left: the bridge has a crossover on the Lao side; keep each truck in its lane
  const side = dir * 0.16;
  const nx = -(b[1] - a[1]) / BRIDGE_LEN;
  const nz = (b[0] - a[0]) / BRIDGE_LEN;
  return {x: lerp(a[0], b[0], u) + nx * side, z: lerp(a[1], b[1], u) + nz * side, rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (dir > 0 ? 0 : Math.PI)};
};

// ------------------------------------------------------------------ night: the riverside market crowd
/** the walkers along the riverside street by the market (on land, between the street and the bank) */
export const STROLLERS = 22;
export const strollerAt = (i: number, t: number) => {
  const k = beatK('night', t);
  if (k < -0.15 || k > 1.15) return null;
  const z0 = MARKET[1] - 3.6 + (i % 11) * 0.66;
  const dz = (i % 2 ? 1 : -1) * 0.5 * ((t * 0.12 + i * 0.13) % 1);
  const z = z0 + dz;
  const x = thaiX(z) - 1.0 - (i % 3) * 0.28;
  return {x, z, rot: i % 2 ? 0 : Math.PI};
};
/** the string of lights along the bank */
export const LIGHTS: P[] = Array.from({length: 16}, (_, i) => {
  const z = MARKET[1] - 5 + i * 0.7;
  return [thaiX(z) - 0.45, z] as P;
});

export const ACTORS: Actor[] = [
  // the hero is the seven-crowned palm with the gem over it (the crowns spread ~0.6 of its height)
  {id: 'palm', role: 'hero', during: [0, 3.0], size: PALM_H * 0.6, at: () => [GIANT_PALM[0], PALM_H * 0.5, GIANT_PALM[1]]},
  {
    id: 'dugout',
    during: [3.6, 7.0],
    size: 0.9,
    minInFrame: 0.6,
    at: (t) => {
      const p = dugoutAt(t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'boats',
    during: [8.8, 13.6],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const p = foundBoatAt(2, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'elephants',
    during: [14.8, 19.4],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = elephantAt(1, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'ferry',
    during: [20.2, 25.4],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      // whichever ferry is nearest the shot's centre (the camera holds on the Thai half of the crossing)
      const ps = [0, 1, 2, 3].map((i) => ferryAt(i, t)).filter((p): p is NonNullable<typeof p> => !!p);
      if (!ps.length) return null;
      const p = ps.reduce((a, b) => (Math.hypot(a.x - 5, a.z - 1) < Math.hypot(b.x - 5, b.z - 1) ? a : b));
      return [p.x, 0.3, p.z];
    },
  },
  // the grow shot: the town spreads on both banks (the sprawl, registered as what is being built)
  {id: 'sprawl', during: [26.2, 32.8], size: 14, at: () => [2, 0.5, -8]},
  {
    id: 'parade',
    during: [33.4, 38.0],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const p = paradeAt(4, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'pearl-back',
    role: 'callback',
    during: [40.4, 43.8],
    size: 1.0,
    tall: 0.6,
    at: (t, ctx) => {
      const q = towerPearlAt(t, ctx.Y);
      return q ? q.p : null;
    },
  },
  {id: 'tower', during: [38.8, 43.8], size: 1.0, tall: TOWER_H, at: () => [TOWER[0], 0, TOWER[1]]},
  {id: 'spans', during: [44.4, 49.4], size: 3.0, at: () => [(BRIDGE[0][0] + BRIDGE[1][0]) / 2, DECK_Y, (BRIDGE[0][1] + BRIDGE[1][1]) / 2]},
  {
    id: 'crowd',
    during: [50.0, 54.4],
    size: 1.6,
    at: (t) => {
      const p = strollerAt(5, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
];
export {HALL, MAIN_ST, PALM7};
