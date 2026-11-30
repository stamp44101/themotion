// Pure position math for Bueng Kan's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {walkAt} from './PhuTok';
import {
  BRIDGE, CLOCK, FIRST_RUBBER, LANDING, LAO_PIER, OFFICE, PHU_TOK, PIER, THAI_BANK, TOK_H, TOK_R,
} from './places';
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

/** the z of a bank polyline (sorted by x) at x */
const bankZ = (pts: P[], x: number) => {
  const s = [...pts].sort((a, b) => a[0] - b[0]);
  if (x <= s[0][0]) return s[0][1];
  for (let i = 1; i < s.length; i++) if (x <= s[i][0]) return lerp(s[i - 1][1], s[i][1], (x - s[i - 1][0]) / (s[i][0] - s[i - 1][0]));
  return s[s.length - 1][1];
};
const LAO: P[] = [
  [44.0, 16.8], [40.0, 16.2], [36.0, 15.7], [32.0, 14.1], [28.0, 11.7], [22.0, 5.1], [16.0, -0.3], [10.0, -5.4], [5.0, -9.0],
  [0.0, -12.4], [-4.0, -15.8], [-8.0, -19.2], [-14.0, -23.0], [-22.0, -27.6], [-26.0, -30.7], [-30.0, -32.3], [-38.0, -33.9],
  [-48.0, -33.6], [-58.0, -32.9], [-62.0, -33.9], [-66.0, -37.8], [-70.0, -41.0],
];
/** a point in the Mekong at x, a share f of the way from the Thai bank (0) to the Lao bank (1) */
export const inRiver = (x: number, f: number): P => [x, lerp(bankZ(THAI_BANK, x), bankZ(LAO, x), f)];

// ------------------------------------------------------------------ the cover: Phu Tok's walkway built by hand, then rewound
/** the walkway's reach on the cover: half way at frame 0, at the top by 2.4 s */
export const coverFront = (t: number) => 0.5 + 0.5 * smooth(t / 2.4);
/** the walkway (null = not built): the cover's, rewound to nothing as the camera leaves (it is 2512's, a flash forward); built
 *  by hand through the Phu Tok beat; standing after it */
export const tokFront = (t: number, Y: number): number | null => {
  if (t < 3.1) return coverFront(t);
  if (t < 3.9) return 1 - smooth((t - 3.1) / 0.8);
  if (Y < 1964.5) return null;
  const k = beatK('phutok', t);
  if (k > 1.05 || Y > 1973.5) return 1;
  return 0.02 + 0.98 * smooth((k - 0.05) / 0.85);
};
export const salaK = (t: number, Y: number) => {
  if (t < 3.1) return smooth((t - 2.2) / 0.5);
  if (t < 3.9) return 1 - smooth((t - 3.1) / 0.5);
  if (Y > 1973.5 || beatK('phutok', t) > 1.05) return 1;
  return Y < 1964.5 ? 0 : smooth((beatK('phutok', t) - 0.88) / 0.1);
};
/** the walkway's front in world space (the crew works there) */
export const frontAt = (front: number): [number, number, number] => {
  const [x, y, z] = walkAt(Math.max(0.01, front), TOK_H, TOK_R);
  return [PHU_TOK[0] + x, y, PHU_TOK[1] + z];
};

// ------------------------------------------------------------------ settle: canoes fish off the bank, walkers come to it
export const CANOES = 4;
export const canoeAt = (i: number, t: number) => {
  const k = beatK('settle', t);
  if (k < -0.2 || k > 1.15) return null;
  const x = -5.0 + i * 2.6 + Math.sin(t * 0.5 + i) * 0.8 - k * 1.2;
  const [px, pz] = inRiver(x, 0.25 + (i % 2) * 0.3);
  return {x: px, z: pz, rot: Math.PI / 2 + 0.6 + Math.sin(t * 0.4 + i) * 0.2};
};
export const SETTLE_PATH: P[] = [[-14.0, 3.0], [-11.0, 1.4], [-8.0, -0.6], [-5.6, -2.4], [-3.4, -3.4], [-1.2, -3.9]];
const SETTLE_L = lengthOf(SETTLE_PATH);
export const WALKERS = 9;
export const walkerAt = (i: number, t: number) => {
  const k = beatK('settle', t);
  if (k < -0.15 || t > STORY.at('move')[0] + 0.6) return null;
  const d = lerp(SETTLE_L * 0.2, SETTLE_L - 0.3, smooth((k + 0.1) / 0.85)) - i * 0.75;
  if (d < 0) return null;
  const p = along(SETTLE_PATH, d);
  const s = i % 2 ? 1 : -1;
  return {x: p.x + s * 0.3, z: p.z + s * 0.2, rot: p.rot};
};
/** the first stilt houses on the bank, going up as the walkers arrive */
export const FOUND_HOUSES: P[] = [[-6.6, -4.6], [-4.2, -3.6], [2.6, -2.0], [4.6, -1.6], [-2.8, -1.2], [6.6, -0.6]];
export const foundHouseK = (j: number, t: number, Y: number) =>
  Y > 1976 ? 0 : Y > 1972 ? 1 - smooth((Y - 1972) / 4) : Y > 1913 ? 1 : smooth((beatK('settle', t) - 0.4 - j * 0.07) / 0.18);
/** the houses at the Lao landing across the river (Pakxan's riverside), up with the ferry */
export const LAO_HOUSES: P[] = [[-5.6, -20.2], [-8.6, -21.0], [-4.2, -19.2], [-2.6, -18.0]];
export const laoHouseK = (Y: number) => smooth((Y - 1906) / 6);
/** the small stalls at the pier (people scale: a table and a parasol) */
export const PIER_STALLS: P[] = [[PIER[0] + 1.6, PIER[1] + 1.8], [PIER[0] + 2.4, PIER[1] + 1.4], [PIER[0] + 2.0, PIER[1] + 2.6], [PIER[0] + 3.0, PIER[1] + 2.2]];

// ------------------------------------------------------------------ move: the district comes up the Mekong to Ban Bueng Kan
export const FLOTILLA = 3;
export const FLOTILLA_LEN = 3.4;
/** boat i comes upstream (north-west) from the south-east edge along the Thai side and lands below the old town */
export const flotillaAt = (i: number, t: number) => {
  const k = beatK('move', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = smooth(clamp01((k + 0.05) / 0.62));
  const x = lerp(16.0 + i * 4.2, LANDING[0] + 1.2 + i * 4.2, u);
  const [px, pz] = inRiver(x, 0.22 + (i % 2) * 0.16);
  const dx = 1;
  const dz = bankZ(THAI_BANK, x + 0.5) - bankZ(THAI_BANK, x - 0.5);
  return {x: px, z: pz, rot: Math.atan2(-dx, -dz)};
};
export const OFFICIALS = 6;
/** the officials walk up from the landing to the new district office */
export const officialAt = (i: number, t: number) => {
  const k = beatK('move', t);
  if (k < 0.55 || k > 1.1) return null;
  const u = smooth((k - 0.55 - i * 0.03) / 0.3);
  const from: P = [LANDING[0] + 0.4 + (i % 3) * 0.5, LANDING[1] + 0.7];
  const to: P = [OFFICE[0] + 1.2 + (i % 3) * 0.4, OFFICE[1] - 0.9 - Math.floor(i / 3) * 0.4];
  return {x: lerp(from[0], to[0], u), z: lerp(from[1], to[1], u), rot: Math.atan2(to[0] - from[0], to[1] - from[1])};
};
/** the district office (ที่ว่าการอำเภอ) goes up as they land */
export const officeK = (t: number, Y: number) => (Y > 1918 ? 1 : Y < 1914 ? 0 : smooth((beatK('move', t) - 0.45) / 0.35));

// ------------------------------------------------------------------ trade: the ferry to Pakxan, the market at the pier
export const FERRIES = 3;
const FERRY_A: P = [PIER[0] + 0.3, PIER[1] - 0.9];
const FERRY_B: P = [LAO_PIER[0] - 0.2, LAO_PIER[1] + 1.0];
export const ferryAt = (i: number, t: number, Y: number) => {
  if (Y < 1915) return null;
  const ph = ((t - STORY.at('trade')[0]) * 0.16 + i / FERRIES) % 2;
  const p = ph < 0 ? ph + 2 : ph;
  const u = smooth(p < 1 ? p : 2 - p);
  return {x: lerp(FERRY_A[0], FERRY_B[0], u) + (i - 1) * 0.5, z: lerp(FERRY_A[1], FERRY_B[1], u) + (i - 1) * 0.3, rot: Math.atan2(FERRY_B[0] - FERRY_A[0], FERRY_B[1] - FERRY_A[1]) + (p < 1 ? 0 : Math.PI)};
};
/** the market at the pier stands from the trade beat */
export const pierMarketK = (t: number, Y: number) => (Y > 1930 ? 1 : Y < 1918 ? 0 : smooth((beatK('trade', t) + 0.2) / 0.4));
export const PORTERS = 6;
export const porterAt = (i: number, t: number) => {
  const k = beatK('trade', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = ((k * 1.6 + i / PORTERS) % 1 + 1) % 1;
  const a: P = [PIER[0] + 0.2, PIER[1] - 0.2];
  const b: P = [PIER[0] + 2.4 + (i % 2) * 0.6, PIER[1] + 1.8];
  const back = i % 2 === 0;
  const v = back ? 1 - u : u;
  return {x: lerp(a[0], b[0], v), z: lerp(a[1], b[1], v), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (back ? Math.PI : 0), load: !back};
};

// ------------------------------------------------------------------ rubber: the first rubber of the province, from southern seed
export const PLOT_ROWS = 3;
export const PLOT_COLS = 5;
export const seedAt = (r: number, c: number): P => [FIRST_RUBBER[0] + (c - (PLOT_COLS - 1) / 2) * 1.3, FIRST_RUBBER[1] + (r - 1) * 1.3];
/** each seed goes in through the first half of the beat; then they sprout and the first tree grows tall */
export const seedK = (r: number, c: number, t: number, Y: number) => {
  if (Y > 1964) return 0.75;
  if (Y < 1956) return 0;
  const k = beatK('rubber', t);
  const n = r * PLOT_COLS + c;
  const planted = smooth((k - 0.12 - (n / (PLOT_ROWS * PLOT_COLS)) * 0.4) / 0.05);
  return planted * (0.3 + 0.45 * smooth((k - 0.5) / 0.4));
};
/** the monk walks in from the west with the seed bag; then he stands by the plot */
export const monkAt = (t: number) => {
  const k = beatK('rubber', t);
  if (k < -0.1 || k > 1.1) return null;
  const u = smooth(clamp01((k + 0.1) / 0.3));
  return {x: lerp(FIRST_RUBBER[0] + 5.0, FIRST_RUBBER[0] + 2.8, u), z: lerp(FIRST_RUBBER[1] - 0.6, FIRST_RUBBER[1] - 1.4, u), rot: -Math.PI / 2};
};
export const PLANTERS = 5;
export const planterAt = (i: number, t: number): P | null => {
  const k = beatK('rubber', t);
  if (k < 0.05 || k > 0.7) return null;
  const n = Math.min(PLOT_ROWS * PLOT_COLS - 1, Math.floor(clamp01((k - 0.12) / 0.4) * PLOT_ROWS * PLOT_COLS) + i * 3);
  const [x, z] = seedAt(Math.floor(n / PLOT_COLS) % PLOT_ROWS, n % PLOT_COLS);
  return [x + 0.35, z + 0.3];
};

// ------------------------------------------------------------------ province: the crowd and the parade at the clock tower
export const PARADE = 14;
export const PARADE_PATH: P[] = [[-13.1, -6.5], [-9.8, -2.9], [-6.5, 0.7], [-3.6, 3.9], [-1.4, 1.6], [CLOCK[0] - 0.6, CLOCK[1] + 0.6]];
const PARADE_L = lengthOf(PARADE_PATH);
export const paradeAt = (i: number, t: number) => {
  const k = beatK('province', t);
  if (k < -0.1 || k > 1.1) return null;
  const d = lerp(PARADE_L * 0.05, PARADE_L - 0.8, smooth((k + 0.05) / 0.85)) - i * 0.55;
  if (d < 0) return null;
  const p = along(PARADE_PATH, d);
  const s = i % 2 ? 0.25 : -0.25;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};
/** confetti / fireworks bursts over the roundabout, self-lit */
export const BURSTS = 6;
export const burstAt = (i: number, t: number) => {
  const k = beatK('province', t);
  const k0 = 0.45 + i * 0.08;
  if (k < k0 || k > k0 + 0.3) return null;
  const u = (k - k0) / 0.3;
  const a = i * 2.1;
  return {x: CLOCK[0] + Math.cos(a) * 3.2, y: 2.5 + u * 1.5 + (i % 3) * 0.8, z: CLOCK[1] + Math.sin(a) * 2.4 - 1.2, u};
};

// ------------------------------------------------------------------ bridge: the spans reach out from both banks, cars cross
export const BRIDGE_LEN = Math.hypot(BRIDGE[1][0] - BRIDGE[0][0], BRIDGE[1][1] - BRIDGE[0][1]);
/** how far each half has reached, 0..1 (they meet at 1); the beat holds 2568, when the spans met and it opened */
export const spanK = (t: number, Y: number) => (Y > 2025.6 ? 1 : Y < 2019 ? 0 : smooth((beatK('bridge', t) + 0.12) / 0.5));
export const BRIDGE_CARS = 8;
export const bridgeCarAt = (i: number, t: number, Y: number) => {
  if (spanK(t, Y) < 1) return null;
  const k = Y > 2025.6 ? (t * 0.06 + i / BRIDGE_CARS) % 1 : (beatK('bridge', t) - 0.55) * 1.5 + i / BRIDGE_CARS - 0.35;
  if (k < 0 || k > 1) return null;
  const dir = i % 2 ? 1 : -1;
  const u = dir > 0 ? k : 1 - k;
  const [a, b] = BRIDGE;
  const side = dir * 0.16;
  const nx = -(b[1] - a[1]) / BRIDGE_LEN;
  const nz = (b[0] - a[0]) / BRIDGE_LEN;
  return {x: lerp(a[0], b[0], u) + nx * side, z: lerp(a[1], b[1], u) + nz * side, rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (dir > 0 ? 0 : Math.PI)};
};

export const ACTORS: Actor[] = [
  {id: 'phutok', role: 'hero', during: [0, 3.0], size: TOK_R * 1.2, tall: TOK_H * 0.6, at: () => [PHU_TOK[0], TOK_H * 0.4, PHU_TOK[1]]},
  ...Array.from({length: 2}, (_, i): Actor => ({
    id: `canoe${i}`,
    during: [4.4, 8.4],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = canoeAt(i + 1, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  })),
  {
    id: 'walkers',
    during: [4.4, 8.4],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = walkerAt(2, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'flotilla',
    during: [8.8, 14.2],
    size: FLOTILLA_LEN,
    minInFrame: 0.7,
    at: (t) => {
      const p = flotillaAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'ferry',
    during: [14.8, 19.8],
    size: 1.2,
    minInFrame: 0.7,
    at: (t, {Y}) => {
      const p = ferryAt(1, t, Y);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {
    id: 'monk',
    during: [22.0, 24.8],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = monkAt(t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'walkway-back',
    role: 'callback',
    during: [27.8, 31.6],
    size: 1.6,
    at: (t, {Y}) => {
      const f = tokFront(t, Y);
      return f === null ? null : frontAt(f);
    },
  },
  // the grow shot: rubber gardens spread over the land and the town fills (registered as what is being built)
  {id: 'gardens', during: [34.0, 39.2], size: 8, at: () => [-30, 0.6, 24]},
  {
    id: 'parade',
    during: [40.0, 45.2],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = paradeAt(4, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {id: 'spans', during: [46.0, 54.2], size: 3.0, at: () => [(BRIDGE[0][0] + BRIDGE[1][0]) / 2, 1.0, (BRIDGE[0][1] + BRIDGE[1][1]) / 2]},
];
