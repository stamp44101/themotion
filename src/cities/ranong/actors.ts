// Pure position math for Ranong's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CALLBACK_AT, CALLBACK_S, CROSSING, CUSTOMS_HEAD, FISHPORT, HERO_AT, HERO_S, HOTSPRING, MANGROVE_PATH, MINE_TRAIL, MINES_AT, PALACE,
  RESIDENCE, RUEANG_RAT, TRAWLER_PATH, inSea,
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
/** everything of a close beat shrinks away over ~0.9 s after its beat ends (never gone in one frame) */
export const fadeAfter = (id: string, t: number, lag = 0.1) => 1 - smooth((t - STORY.at(id)[1] + lag) / 0.9);
/** and grows in over ~0.6 s from shortly before its beat starts */
export const fadeIn = (id: string, t: number, lead = 0.6) => smooth((t - STORY.at(id)[0] + lead) / 0.6);

// ------------------------------------------------------------------ the cover: the giant tin miner panning ore
/** the pan swirls round (two turns a second at first, slowing) and tips as the water runs off; he sways with it */
export const panSwirl = (t: number) => t * 2.2 * Math.PI * 1.6;
/** the giant faces the cover camera (south-south-west) */
export const GIANT_ROT = 0.3;
/** he sinks into the valley as the camera leaves for the mines (3.2-4.4 s; never in one frame) */
export const heroK = (t: number) => 1 - smooth((t - 3.2) / 1.2);
/** the pan's centre in world units (for the actor and the sound): it circles ±0.12 model units at his waist */
export const panAt = (t: number, at: P, s: number) => {
  const a = panSwirl(t);
  const lx = Math.cos(a) * 0.07;
  const lz = 0.42 + Math.sin(a) * 0.05;
  const c = Math.cos(GIANT_ROT);
  const sn = Math.sin(GIANT_ROT);
  return [at[0] + (lx * c + lz * sn) * s, 0.6 * s, at[1] + (-lx * sn + lz * c) * s] as [number, number, number];
};

// ------------------------------------------------------------------ 2387: the miners come up the creek valley
export const MINERS = 16;
/** they walk in single file along the trail with poles and baskets; the first ones reach the pits and start digging */
export const minerAt = (i: number, t: number) => {
  const k = beatK('mines', t);
  if (k < -0.1 || k > 1.25) return null;
  const L = lengthOf(MINE_TRAIL);
  const d = smooth((k + 0.05) / 0.75) * (L + MINERS * 0.32) - i * 0.32;
  if (d < 0) return null;
  if (d < L) return {...along(MINE_TRAIL, d), walking: true, dig: false};
  // at the end each takes a spot round the pits (a ring south of the creek)
  const e = MINE_TRAIL[MINE_TRAIL.length - 1];
  const [tx, tz] = DIG_SPOTS[i % DIG_SPOTS.length];
  const u = smooth((d - L) / 0.5);
  return {x: lerp(e[0], tx, u), z: lerp(e[1], tz, u), rot: Math.atan2(MINES_AT[0] - tx, MINES_AT[1] - tz), walking: u < 0.98, dig: u >= 0.98};
};
/** the open pits: brown earth growing on the bank from the beat's start; they stay (tin pits and tailings until the 1980s),
 *  then grass over */
export const PITS: P[] = [[7.4, 2.15], [8.2, 2.3], [8.9, 2.05], [7.8, 2.7]];
export const pitK = (j: number, t: number, Y: number) =>
  Y > 1849 ? 1 - smooth((Y - 1975) / 15) : smooth((beatK('mines', t) - 0.3 - j * 0.08) / 0.25);
/** the creek's centreline z at x, between (10.5, 0.2) and (5.9, 1.3) */
const creekZ = (x: number) => 0.2 + (10.5 - x) * (1.1 / 4.6);
/** the open-pit terraces of red-ochre earth stepping down the slope south of the creek: [x, z, w, d, step] (the step is the
 *  terrace's height below the ground, so they read as cut in) */
export const TERRACES: [number, number, number, number, number][] = [
  [6.9, 2.0, 0.7, 0.45, 0], [7.7, 1.95, 0.8, 0.45, 0], [8.6, 1.8, 0.8, 0.45, 0], [9.4, 1.65, 0.7, 0.4, 0],
  [7.2, 2.55, 0.8, 0.5, 0.1], [8.1, 2.55, 0.9, 0.5, 0.1], [9.0, 2.4, 0.8, 0.5, 0.1],
  [7.6, 3.1, 0.9, 0.45, 0.2], [8.5, 3.05, 0.9, 0.45, 0.2],
];
export const terraceK = (j: number, t: number, Y: number) =>
  Y > 1849 ? 1 - smooth((Y - 1975) / 15) : smooth((beatK('mines', t) - 0.15 - j * 0.06) / 0.22);
/** tailings heaps (washed gravel) beside the terraces */
export const TAILINGS: P[] = [[6.4, 2.6], [6.6, 3.2], [9.8, 2.2], [9.9, 2.8], [7.1, 3.6], [8.9, 3.6]];
/** where the miners dig: spots on the terraces */
const DIG_SPOTS: P[] = TERRACES.flatMap(([x, z, w]) => [[x - w * 0.25, z], [x + w * 0.25, z + 0.05]] as P[]);
/** the flume: a plank trough on trestles bringing water down from the hill to the terraces, ending at the creek bank;
 *  a water wheel at its head lifts the water */
export const FLUME: P[] = [[10.2, 3.4], [9.6, 2.95], [8.4, 2.75], [7.0, 2.3], [6.5, 1.75]];
export const WHEEL_AT: P = [10.45, 3.55];
/** panners crouched at the creek's edge, swirling their pans (on the south bank, clear of the water) */
export const PANNERS: P[] = [6.8, 7.3, 7.8, 8.3, 8.8, 9.3, 9.8].map((x, i) => [x, creekZ(x) + 0.5 + (i % 2) * 0.12] as P);
/** porters carrying baskets of ore back down the trail toward the town */
export const PORTERS = 5;
export const porterAt = (i: number, t: number) => {
  const k = beatK('mines', t);
  if (k < 0.35 || k > 1.2) return null;
  const L = lengthOf(MINE_TRAIL);
  const d = L - (((k - 0.35) * 2.2 * L + i * (L / PORTERS)) % L);
  const p = along(MINE_TRAIL, d);
  return {x: p.x - Math.sin(p.rot) * 0.15, z: p.z + Math.cos(p.rot) * 0.15, rot: p.rot + Math.PI};
};

// ------------------------------------------------------------------ ราว 2397: the procession to the governor's residence
const PROC: P[] = [[-2.25, 1.2], [-2.0, -0.6], [-2.2, -2.2], [-1.95, -2.9], [RESIDENCE[0] + 0.05, RESIDENCE[1] + 0.55]];
const PROC_L = lengthOf(PROC);
export const MARCHERS = 14;
export const marcherAt = (i: number, t: number) => {
  const h = beatK('governor', t);
  if (h < -0.1 || h > 1.2) return null;
  const d = smooth((h + 0.05) / 0.8) * PROC_L - (i === 0 ? 0 : 0.28 + Math.floor((i - 1) / 2) * 0.2);
  if (d < 0) return null;
  const p = along(PROC, Math.min(d, PROC_L));
  const side = i === 0 ? 0 : i % 2 ? 0.1 : -0.1;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, walking: d < PROC_L - 0.02};
};
/** the residence: a Chinese-style mansion; it stands from the governor beat on (rising as the procession starts) */
export const residenceK = (t: number, Y: number) => (Y > 1860 ? 1 : smooth((beatK('governor', t) + 0.25) / 0.3));
/** the governor's flag goes up the pole in the residence's court as the procession arrives (and stays) */
export const flagK = (t: number, Y: number) => (Y > 1860 ? 1 : smooth((beatK('governor', t) - 0.55) / 0.3));
/** the jetty at the creek landing where the tin boats load, from the first years of the town */
export const LANDING: [P, P] = [[-2.3, 1.55], [-2.25, 1.95]];

// ------------------------------------------------------------------ the tin town: shophouses along ถนนเรืองราษฎร์
export const SHOPS: {x: number; z: number; rot: number}[] = (() => {
  const out: {x: number; z: number; rot: number}[] = [];
  const L = lengthOf(RUEANG_RAT);
  for (let d = 0.3; d < L - 0.2; d += 0.6)
    for (const side of [1, -1]) {
      const p = along(RUEANG_RAT, d);
      const off = 0.55;
      out.push({x: p.x + Math.cos(p.rot) * off * side, z: p.z - Math.sin(p.rot) * off * side, rot: p.rot + (side > 0 ? -Math.PI / 2 : Math.PI / 2)});
    }
  // keep the palace hill, the residence and the creek clear
  return out.filter(
    (s) => Math.hypot(s.x - PALACE[0], s.z - PALACE[1]) > 0.85 && Math.hypot(s.x - RESIDENCE[0], s.z - RESIDENCE[1]) > 0.8 && s.z < 0.2,
  );
})();
/** shophouse j stands from its year (the counter runs 1860-1888 through the trade beat); they stay */
export const shopK = (j: number, n: number, Y: number) => smooth((Y - (1847 + (j / n) * 34)) / 4);
/** coolies with ingots on carrying poles, down the street to the creek landing and back */
const CARRY: P[] = [[-1.5, -4.3], [-1.65, -3.5], [-2.2, -2.2], [-2.0, -0.6], [-2.25, 1.2], [-2.2, 1.6]];
const CARRY_L = lengthOf(CARRY);
export const COOLIES = 12;
export const coolieAt = (i: number, t: number) => {
  const k = beatK('trade', t);
  if (k < -0.1 || k > 1.2) return null;
  const u = ((t * 0.16 + i / COOLIES) % 1 + 1) % 1;
  const down = u < 0.5;
  const v = down ? u * 2 : (1 - u) * 2;
  const p = along(CARRY, v * CARRY_L);
  const side = down ? 0.12 : -0.12;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: down ? p.rot : p.rot + Math.PI, loaded: down};
};
/** the tin boats at the creek landing south of the street, loading ingots */
export const TIN_BOATS: P[] = [[-1.7, 2.05], [-2.6, 2.2]];

// ------------------------------------------------------------------ 2433: Rama V's procession to the pavilion on the hill
const RPROC: P[] = [[-4.4, 0.6], [-2.3, 1.4], [-1.9, 0.6], [PALACE[0] - 0.35, PALACE[1] + 0.35]];
const RPROC_L = lengthOf(RPROC);
export const ROYALS = 16;
export const royalAt = (i: number, t: number) => {
  const h = beatK('royal', t);
  if (h < -0.1 || h > 1.2) return null;
  const d = smooth((h + 0.05) / 0.8) * RPROC_L - (i === 0 ? 0 : 0.3 + Math.floor((i - 1) / 2) * 0.2);
  if (d < 0) return null;
  const p = along(RPROC, Math.min(d, RPROC_L));
  const side = i === 0 ? 0 : i % 2 ? 0.1 : -0.1;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, walking: d < RPROC_L - 0.02};
};
/** the townspeople lining the road to the hill */
export const ROAD_LINERS: P[] = Array.from({length: 12}, (_, i) => {
  const p = along(RPROC, 0.6 + (i >> 1) * 0.42);
  const s = i % 2 ? 0.28 : -0.28;
  return [p.x + Math.cos(p.rot) * s, p.z - Math.sin(p.rot) * s] as P;
});
/** the wooden pavilion built for the visit: it rises as the royal beat starts and stands from then on */
export const pavilionK = (t: number, Y: number) => (Y > 1891 ? 1 : smooth((beatK('royal', t) + 0.12) / 0.25));

// ------------------------------------------------------------------ 2510: the hot spring
/** the pools by the creek and the bathers round them (on the bank, never in the creek) */
export const POOLS: P[] = [[HOTSPRING[0] - 0.25, HOTSPRING[1] + 0.45], [HOTSPRING[0] + 0.35, HOTSPRING[1] + 0.5], [HOTSPRING[0] + 0.05, HOTSPRING[1] + 0.85]];
export const BATHERS: P[] = Array.from({length: 14}, (_, i) => {
  const c = POOLS[i % 3];
  const a = (i / 14) * Math.PI * 2 * 3 + i;
  return [c[0] + Math.cos(a) * 0.3, c[1] + Math.sin(a) * 0.22] as P;
});
/** a walking line of visitors from the road to the pools */
const VISIT: P[] = [[HOTSPRING[0] - 1.6, HOTSPRING[1] + 1.4], [HOTSPRING[0] - 0.7, HOTSPRING[1] + 1.0], [HOTSPRING[0] - 0.1, HOTSPRING[1] + 1.05]];
export const VISITORS = 6;
export const visitorAt = (i: number, t: number) => {
  const k = beatK('spring', t);
  if (k < -0.1 || k > 1.2) return null;
  const d = smooth((k + 0.05) / 0.8) * lengthOf(VISIT) - i * 0.22;
  if (d < 0) return null;
  return {...along(VISIT, Math.min(d, lengthOf(VISIT))), walking: d < lengthOf(VISIT)};
};
/** the springs steam from the cover on; the steam thickens in the evening rain */
export const steamK = (t: number) => 0.7 + 0.3 * smooth((t - STORY.at('rain')[0]) / 2);

// ------------------------------------------------------------------ the fishing port and the crossing to Kawthaung
const TR_L = lengthOf(TRAWLER_PATH);
export const TRAWLERS = 4;
/** the trawlers go out down the channel and come back, staggered (from the 1960s on) */
export const trawlerAt = (i: number, t: number) => {
  const u = (((t - 33) / 9 + i / TRAWLERS) % 1 + 1) % 1;
  const out = u < 0.5;
  const v = out ? smooth(u * 2) : smooth((1 - u) * 2);
  const p = along(TRAWLER_PATH, v * TR_L);
  return {...p, rot: out ? p.rot : p.rot + Math.PI, moving: v > 0.02 && v < 0.98};
};
/** at dusk in the rain beat they all leave in a line, their lights on */
export const nightTrawlerAt = (i: number, t: number) => {
  const k = beatK('rain', t);
  const d = smooth((k + 0.1 - i * 0.07) / 0.9) * (TR_L + 3) - 0.6 - i * 0.2;
  const p = along(TRAWLER_PATH, Math.max(0, Math.min(TR_L, d)));
  return {...p, moving: d > 0 && d < TR_L};
};
export const trawlerK = (Y: number) => smooth((Y - 1966) / 4);
/** trawlers moored along the quay */
export const MOORED: P[] = [[-14.5, 4.45], [-14.52, 4.95], [-14.6, 5.45]];
const CR_L = lengthOf(CROSSING);
export const CROSSERS = 3;
/** longtails crossing to Kawthaung and back (from the grow beat on) */
export const crosserAt = (i: number, t: number) => {
  const u = (((t - 34) / 7 + i / CROSSERS) % 1 + 1) % 1;
  const out = u < 0.5;
  const v = out ? smooth(u * 2) : smooth((1 - u) * 2);
  const p = along(CROSSING, v * CR_L);
  return {...p, rot: out ? p.rot : p.rot + Math.PI};
};
export const crossK = (Y: number) => smooth((Y - 1970) / 4);

// ------------------------------------------------------------------ 2540: the mangroves
/** a longtail of visitors along the mangrove channel */
const MG_L = lengthOf(MANGROVE_PATH);
export const mangroveBoatAt = (t: number) => {
  const k = beatK('mangrove', t);
  if (k < -0.15 || k > 1.2) return null;
  return along(MANGROVE_PATH, smooth((k + 0.15) / 1.2) * MG_L);
};
/** mangrove trees on the land at the water's edge round the creek mouths and the port channel (scanned from the water shape) */
export const MANGROVES: P[] = (() => {
  const out: P[] = [];
  for (let x = -18; x <= -7; x += 0.32)
    for (let z = 4; z <= 11; z += 0.32) {
      if (inSea(x, z)) continue;
      const edge = inSea(x + 0.32, z) || inSea(x - 0.32, z) || inSea(x, z + 0.32) || inSea(x, z - 0.32);
      // the port's quay and the road stay clear
      if (edge && Math.hypot(x - FISHPORT[0], z - FISHPORT[1]) > 1.2 && Math.hypot(x + 13.45, z - 3.85) > 0.9) out.push([x, z]);
    }
  return out;
})();

// ------------------------------------------------------------------ the payoff: dusk, rain, the giant again
export const duskK = (t: number) => smooth((t - STORY.at('rain')[0] + 0.4) / 3.5);
/** the giant stands up again on เขาน้ำร้อน above the steam, rising over 1.6 s */
export const callbackK = (t: number) => smooth((t - 51.4) / 1.6);
/** umbrellas at the hot spring in the rain */
export const UMBRELLAS: P[] = Array.from({length: 8}, (_, i) => {
  const c = POOLS[i % 3];
  const a = i * 2.3;
  return [c[0] + Math.cos(a) * 0.34, c[1] + Math.sin(a) * 0.26] as P;
});

/** junks and sails in the estuary before the motor age, so the water is not empty early on */
export const SAILS: P[] = ([[-20, 2], [-24, 14], [-34, 22], [-30, 4], [-44, 30], [-18, 20]] as P[]).filter(([x, z]) => inSea(x, z));

export const ACTORS: Actor[] = [
  {id: 'giant-miner', role: 'hero', during: [0, 3.0], size: 8, tall: 1.45 * HERO_S - 0.62 * HERO_S, at: (t) => panAt(t, HERO_AT, HERO_S)},
  {
    id: 'miners',
    during: [3.6, 9.0],
    size: 1.0,
    minInFrame: 0.6,
    at: (t, ctx) => {
      const p = minerAt(2, t);
      return p ? [p.x, (ctx.ground?.(p.x, p.z) ?? 0) + 0.4, p.z] : null;
    },
  },
  {
    id: 'governor-procession',
    during: [9.8, 15.2],
    size: 1.0,
    minInFrame: 0.5,
    at: (t, ctx) => {
      const p = marcherAt(3, t);
      return p ? [p.x, (ctx.ground?.(p.x, p.z) ?? 0) + 0.4, p.z] : null;
    },
  },
  {
    id: 'coolies',
    during: [16.0, 21.2],
    size: 0.8,
    minInFrame: 0.5,
    at: (t, ctx) => {
      const p = coolieAt(1, t);
      return p ? [p.x, (ctx.ground?.(p.x, p.z) ?? 0) + 0.4, p.z] : null;
    },
  },
  {
    id: 'royal-procession',
    during: [22.0, 27.4],
    size: 1.0,
    minInFrame: 0.5,
    at: (t, ctx) => {
      const p = royalAt(3, t);
      return p ? [p.x, (ctx.ground?.(p.x, p.z) ?? 0) + 0.5, p.z] : null;
    },
  },
  {
    id: 'spring-visitors',
    during: [28.2, 33.2],
    size: 0.8,
    minInFrame: 0.5,
    at: (t, ctx) => {
      const p = visitorAt(0, t);
      return p ? [p.x, (ctx.ground?.(p.x, p.z) ?? 0) + 0.4, p.z] : null;
    },
  },
  // the grow shot: the town spreads (registered as what is being built), the trawlers and longtails move
  {id: 'sprawl', during: [34.6, 41.2], size: 12, at: () => [-2, 0.5, 0]},
  {
    id: 'mangrove-boat',
    during: [42.2, 46.7],
    size: 0.9,
    minInFrame: 0.6,
    at: (t, ctx) => {
      const p = mangroveBoatAt(t);
      return p ? [p.x, (ctx.ground?.(p.x, p.z) ?? 0) + 0.3, p.z] : null;
    },
  },
  {
    id: 'night-trawlers',
    during: [47.6, 51.0],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = nightTrawlerAt(0, t);
      return [p.x, 0.3, p.z];
    },
  },
  {id: 'giant-callback', role: 'callback', during: [53.0, 54.4], size: 4, tall: 0.9 * CALLBACK_S, at: (t, ctx) => {
    const p = panAt(t, CALLBACK_AT, CALLBACK_S);
    const g = ctx.ground?.(CALLBACK_AT[0], CALLBACK_AT[1]) ?? 0;
    return callbackK(t) > 0.5 ? ([p[0], p[1] + g, p[2]] as [number, number, number]) : null;
  }},
];
export {CUSTOMS_HEAD};
