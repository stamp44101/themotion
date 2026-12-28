// Pure position math for Prachin Buri's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  ABHAI, COVER_S, FOREST_EDGE, HERB_GARDEN, LANDING, MOAT, MOAT_C, MOVE_ROUTE, PILGRIM_ROUTE, SA_MORAKOT, TREE,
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

// ------------------------------------------------------------------ the cover: the Bodhi tree at legend scale
/** grows up out of the plain over 0-1.4 s (from a third of its height), its crown shivering; sinks back into the ground
 *  over 2.4-3.6 s (≥ 1 s), gone before the camera closes in on the moat */
export const heroPose = (t: number) => {
  const grow = 0.32 + 0.68 * smooth(t / 1.4);
  const sink = 1 - smooth((t - 2.4) / 1.2);
  const sway = Math.sin(t * 3.1) * 0.05 * grow;
  return {grow, sink, sway, k: grow * sink};
};
export {COVER_S, TREE};

// ------------------------------------------------------------------ Si Mahosot: the moat is dug round the enclosure
const MOAT_RING: P[] = [...MOAT, MOAT[0]];
export const MOAT_L = lengthOf(MOAT_RING);
/** share of the ring dug (water in it): runs through the moat beat on the year (600 -> 655), then stays */
export const moatK = (Y: number) => smooth((Y - 602) / 50);
export const moatPoint = (d: number) => along(MOAT_RING, ((d % MOAT_L) + MOAT_L) % MOAT_L);
export const MOAT_RING_PTS = MOAT_RING;
/** the diggers walk the head of the cut round the ring, baskets on poles */
export const DIGGERS = 14;
export const diggerAt = (i: number, t: number, Y: number) => {
  const k = beatK('moat', t);
  if (k < -0.05 || k > 1.08) return null;
  const head = moatK(Y) * MOAT_L;
  // strung out behind the head of the cut, each ~0.45 apart, a little inside the ring (on the rampart side)
  const d = head - 0.3 - i * 0.42;
  const p = moatPoint(d);
  const toC = Math.atan2(MOAT_C[0] - p.x, MOAT_C[1] - p.z);
  const inset = 0.42 + (i % 2) * 0.18;
  return {x: p.x + Math.sin(toC) * inset, z: p.z + Math.cos(toC) * inset, rot: p.rot + (i % 2 ? Math.PI : 0), step: t * 1.6 + i * 0.37};
};
/** the earth rampart rises inside the moat as it is dug */
export const rampartK = (Y: number) => smooth((Y - 606) / 46);
/** the town inside: laterite bases of shrines, a few houses (they stand until the old city empties, then are ruins) */
export const oldCityK = (Y: number) => smooth((Y - 630) / 30);
export const ruinK = (Y: number) => smooth((Y - 1470) / 80);

// ------------------------------------------------------------------ the Khmer healing hall at Sa Morakot
/** the laterite chapel rises at the start of the khmer beat (on the year: 1184 -> 1196) */
export const chapelK = (Y: number) => smooth((Y - 1184.4) / 10);
const PILGRIM_L = lengthOf(PILGRIM_ROUTE);
export const PILGRIMS = 16;
/** a file of pilgrims, monks and a litter with the sick walks from the south gate down to the hall */
export const pilgrimAt = (i: number, t: number) => {
  const k = beatK('khmer', t);
  if (k < -0.05 || k > 1.1) return null;
  const head = lerp(-1.0, PILGRIM_L + 0.6, smooth((k + 0.02) / 0.95));
  const d = head - i * 0.36;
  if (d < 0) return null;
  const p = along(PILGRIM_ROUTE, Math.min(d, PILGRIM_L));
  const arrived = d >= PILGRIM_L;
  // those who have arrived wait in a loose arc in front of the hall, on land north of the pond
  if (arrived) {
    const a = (i / PILGRIMS) * Math.PI * 0.9 - 0.45 * Math.PI;
    return {x: SA_MORAKOT[0] - 0.2 + Math.sin(a) * 1.2, z: SA_MORAKOT[1] - 1.25 - Math.cos(a) * 0.25, rot: Math.PI, moving: false, step: 0};
  }
  return {x: p.x, z: p.z, rot: p.rot, moving: true, step: t * 1.5 + i * 0.31};
};

// ------------------------------------------------------------------ the move to the river (เมืองบางคาง)
const MOVE_L = lengthOf(MOVE_ROUTE);
export const MOVERS = 18;
/** families walk north from the old city to the bank: people with shoulder poles and two ox carts in the file */
export const moverAt = (i: number, t: number) => {
  const k = beatK('bangkhang', t);
  if (k < -0.05 || k > 1.08) return null;
  const head = lerp(0.5, MOVE_L + 1.5, smooth((k + 0.05) / 0.9));
  const d = head - i * 0.62;
  if (d < 0) return null;
  if (d > MOVE_L) {
    // at the bank they spread out where the houses go up
    const a = i * 2.39;
    return {x: LANDING[0] + Math.cos(a) * (0.8 + (i % 3) * 0.4) + 1.2, z: LANDING[1] + 1.8 + Math.sin(a) * 0.7, rot: Math.PI, moving: false, step: 0};
  }
  const p = along(MOVE_ROUTE, d);
  return {x: p.x, z: p.z, rot: p.rot, moving: true, step: t * 1.4 + i * 0.29};
};
export const isCart = (i: number) => i === 4 || i === 11;

// ------------------------------------------------------------------ the mansion (2452)
/** rises through the mansion beat (the counter holds on 2452, so on the beat): walls, then the roof */
export const mansionK = (t: number, Y: number) => (Y < 1908.5 ? 0 : Y > 1910 ? 1 : smooth((beatK('mansion', t) - 0.05) / 0.6));
/** scaffolding and builders while it goes up */
export const BUILDERS = 8;
export const builderAt = (i: number, t: number, Y: number) => {
  const k = mansionK(t, Y);
  if (k <= 0 || k >= 1 || Y > 1910) return null;
  const a = (i / BUILDERS) * Math.PI * 2 + t * 0.4;
  return {x: ABHAI[0] + Math.cos(a) * 1.25, z: ABHAI[1] + 0.3 + Math.sin(a) * 0.85, rot: a + Math.PI / 2, step: t * 1.5 + i};
};

// ------------------------------------------------------------------ the herb garden behind the mansion (hospital era)
/** the beds and racks are laid out over the herbs beat (years 1983 -> 1990) and stay */
export const herbK = (Y: number) => smooth((Y - 1983.2) / 6);
export const HERB_WORKERS = 10;
/** gardeners walk up and down the beds; two carry trays to the drying racks */
export const herbWorkerAt = (i: number, t: number) => {
  const row = i % 5;
  const ph = (t * 0.18 + i * 0.37) % 1;
  const u = ph < 0.5 ? ph * 2 : 2 - ph * 2;
  const x = HERB_GARDEN[0] - 1.5 + u * 3.0;
  const z = HERB_GARDEN[1] - 0.9 + row * 0.45 + 0.22;
  return {x, z, rot: ph < 0.5 ? Math.PI / 2 : -Math.PI / 2, step: t * 1.4 + i * 0.5};
};

// ------------------------------------------------------------------ the forest on the north edge: wild elephants
const EDGE_L = lengthOf(FOREST_EDGE);
export const WILD_ELEPHANTS = 6;
export const wildElephantAt = (i: number, t: number) => {
  const k = beatK('forest', t);
  if (k < -0.1 || k > 1.15) return null;
  const head = lerp(6, 20, (k + 0.1) / 1.25);
  const d = head - i * 0.95 - (i % 2) * 0.3;
  if (d < 0 || d > EDGE_L) return null;
  const p = along(FOREST_EDGE, d);
  const calf = i === 2 || i === 5;
  // out on the meadow in front of the trees (2.6 south of the forest line), where the camera sees them
  return {x: p.x, z: p.z + 2.6 + (i % 2 ? 0.35 : -0.2), rot: p.rot, step: t * 1.2 + i * 0.4, calf};
};
/** hornbills crossing over the canopy */
export const HORNBILLS = 4;
export const hornbillAt = (i: number, t: number) => {
  const k = beatK('forest', t);
  if (k < -0.05 || k > 1.1) return null;
  const u = (k + 0.05 + i * 0.12) / 1.2;
  return {x: lerp(8, 34, u) + i * 0.6, y: 6.5 + Math.sin(i * 1.7) * 0.8 + Math.sin(t * 2 + i) * 0.15, z: -38.5 + i * 0.7, flap: Math.sin(t * 9 + i * 2)};
};

// ------------------------------------------------------------------ the payoff: candles round the Bodhi tree at dusk
/** the tree as it stands (drawn far larger than life so it reads: the legend of Si Mahosot) */
export const TREE_S = 4.2;
/** the procession (เวียนเทียน) circles the tree's platform, candles in hand */
export const CIRCLERS = 26;
export const circlerAt = (i: number, t: number) => {
  const a = (i / CIRCLERS) * Math.PI * 2 + t * 0.22;
  const r = 2.35 + (i % 2) * 0.32;
  return {x: TREE[0] + Math.sin(a) * r, z: TREE[1] + Math.cos(a) * r, rot: a + Math.PI / 2, step: t * 1.1 + i * 0.4};
};
export const bodhiK = (t: number) => smooth((beatK('bodhi', t) + 0.04) / 0.12);
/** the callback: the tree's lamps and the candle ring from the bodhi beat to the end */
export const callbackK = (t: number) => (t < STORY.at('bodhi')[0] - 0.4 ? 0 : bodhiK(t));

export const ACTORS: Actor[] = [
  {
    id: 'bodhi-giant',
    role: 'hero',
    during: [0, 2.4],
    size: COVER_S * 0.35,
    tall: COVER_S * 1.2,
    at: (t) => {
      const h = heroPose(t);
      return h.k < 0.05 ? null : [TREE[0], COVER_S * 0.6 * h.k, TREE[1]];
    },
  },
  {
    id: 'diggers',
    during: [3.6, 8.6],
    size: 1.0,
    minInFrame: 0.8,
    at: (t) => {
      const p = diggerAt(2, t, STORY.yearAt(t));
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'pilgrims',
    during: [9.4, 14.2],
    size: 0.9,
    minInFrame: 0.8,
    at: (t) => {
      const p = pilgrimAt(4, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'movers',
    during: [15.4, 20.2],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = moverAt(3, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {id: 'mansion', during: [21.2, 26.0], size: 1.2, tall: 1.2, at: () => [ABHAI[0], 0.6, ABHAI[1]]},
  {id: 'sprawl', during: [32.8, 39.2], size: 10, at: () => [4, 0.5, 8]},
  {
    id: 'herb-workers',
    during: [40.4, 44.4],
    size: 1.2,
    at: (t) => {
      const p = herbWorkerAt(1, t);
      return [p.x, 0.4, p.z];
    },
  },
  {
    id: 'wild-elephants',
    during: [45.6, 49.4],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const p = wildElephantAt(2, t);
      return p ? [p.x, 0.7, p.z] : null;
    },
  },
  {
    id: 'candles',
    role: 'callback',
    during: [50.6, 54.0],
    size: 2.6,
    tall: TREE_S * 1.35,
    at: () => [TREE[0], 1.2, TREE[1]],
  },
];
