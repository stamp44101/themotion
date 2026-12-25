// Pure position math for Narathiwat's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  ARM, ARM_W, BANGNARA, CALLBACK_AT, BANGNARA_W, FLAG, HALL, HERO_AT, HERO_S, KHAO_KONG, LANDING, MOSQUE, PALACE, TANYONG_MAT, VILLAGE, armX,
  inSea, spitX,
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
export const fadeAfter = (id: string, t: number) => 1 - smooth((t - STORY.at(id)[1] + 0.1) / 0.9);
/** and grows in over ~0.6 s from shortly before its beat starts */
export const fadeIn = (id: string, t: number, lead = 0.6) => smooth((t - STORY.at(id)[0] + lead) / 0.6);
export const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const segDist = (x: number, z: number, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz);
};
const pathDist = (pts: P[], x: number, z: number) => Math.min(...pts.slice(1).map((b, i) => segDist(x, z, pts[i], b)));
/** dry land: off the sea, the river and its arm (with a margin for the bank) */
export const onLand = (x: number, z: number, m = 0.25) =>
  !inSea(x, z) && pathDist(BANGNARA, x, z) > BANGNARA_W / 2 + m && pathDist(ARM, x, z) > ARM_W / 2 + m;
/** in open water: the river channel or the sea */
export const inWater = (x: number, z: number) => inSea(x, z) || pathDist(BANGNARA, x, z) < BANGNARA_W / 2 - 0.15;

// ------------------------------------------------------------------ the cover: the giant kolek riding the gulf
/** it sails south-east along the coast (~2 units a second at legend scale), rolling on the swell */
export const giantAt = (t: number) => {
  const u = Math.min(t, 4.2);
  return {x: HERO_AT[0] - 7 + u * 1.7, z: HERO_AT[1] - 6 + u * 1.9, rot: Math.atan2(1.7, 1.9), roll: Math.sin(t * 1.9) * 0.07, pitch: Math.sin(t * 1.3 + 1) * 0.04};
};
/** the giant sinks into the gulf as the camera leaves for the mosque (gone by 4.2 s; never in one frame) */
export const heroK = (t: number) => 1 - smooth((t - 3.2) / 1.0);

// ------------------------------------------------------------------ ราว 2160-2180: the villagers raise the mosque
/** the mosque's stages over its beat: posts, floor, walls, the big gable roof, the tiered roof and its pavilion */
export const mosqueK = (t: number, Y: number) => {
  if (Y > 1640) return {posts: 1, floor: 1, walls: 1, roof: 1, tiers: 1, top: 1};
  const k = beatK('mosque', t);
  return {
    posts: smooth((k + 0.05) / 0.25),
    floor: smooth((k - 0.18) / 0.15),
    walls: smooth((k - 0.3) / 0.2),
    roof: smooth((k - 0.45) / 0.2),
    tiers: smooth((k - 0.6) / 0.18),
    top: smooth((k - 0.76) / 0.14),
  };
};
/** the villagers carry timbers in from the forest edge (west, under the hills) and go back for more */
const CARRY: P[] = [[MOSQUE[0] - 3.4, MOSQUE[1] + 0.8], [MOSQUE[0] - 1.6, MOSQUE[1] + 0.9], [MOSQUE[0] - 0.7, MOSQUE[1] + 0.6]];
const CARRY_L = lengthOf(CARRY);
export const CARRIERS = 8;
export const carrierAt = (i: number, t: number) => {
  const k = beatK('mosque', t);
  if (k < -0.1 || k > 1.2) return null;
  // pairs carry one timber between them; each pair walks in and back on its own phase
  const pair = Math.floor(i / 2);
  const ph = ((t * 0.32 + pair * 0.27) % 1 + 1) % 1;
  const inbound = ph < 0.5;
  const d = (inbound ? ph * 2 : (1 - ph) * 2) * CARRY_L - (i % 2) * 0.22;
  const p = along(CARRY, Math.max(0, d));
  const side = (pair % 2 ? 1 : -1) * 0.18;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: inbound ? p.rot : p.rot + Math.PI, load: inbound};
};
/** builders at the frame (standing, hammering pegs) */
export const BUILDERS: P[] = [[0.9, 0.5], [-0.9, 0.6], [0.95, -0.4], [-0.6, -0.65], [0.2, 0.75], [-0.2, -0.75]].map(([dx, dz]) => [MOSQUE[0] + dx, MOSQUE[1] + dz] as P);

// ------------------------------------------------------------------ the fishing village at the mouth (a period)
/** the village's stilt houses on the west bank, in the order they go up (1780-1890), all on dry land */
export const VILLAGE_HOUSES: P[] = (() => {
  const out: P[] = [];
  for (let z = -1.2; z >= -5.2; z -= 0.5)
    for (let x = 7.4; x >= 4.6; x -= 0.55) {
      const jx = x + (hash(out.length * 3 + 1) - 0.5) * 0.18;
      const jz = z + (hash(out.length * 5 + 2) - 0.5) * 0.18;
      if (onLand(jx, jz, 0.35) && Math.hypot(jx - LANDING[0], jz - LANDING[1]) > 0.8) out.push([jx, jz]);
    }
  return out.slice(0, 26);
})();
export const villageK = (j: number, n: number, Y: number) => smooth((Y - (1770 + (j / n) * 110)) / 6);
/** the boats' moorings along the village bank (in the channel, a boat-width off the bank) */
const MOORINGS: P[] = [[8.0, -1.4], [8.15, -2.2], [8.3, -2.9], [8.5, -3.6], [8.7, -4.3], [8.9, -4.9]];
/** where each boat heads out at sea (all open water, north-east of the mouth) */
const OFFSHORE: P[] = [[12.0, -9.0], [14.6, -8.2], [10.6, -11.4], [16.4, -11.0], [13.2, -13.6], [18.0, -7.4]];
export const FLEET = 6;
/** kolek boats leave the moorings, run down the channel through the mouth and fan out to sea (fishing beat) */
export const outboundAt = (i: number, t: number) => {
  const k = beatK('fishing', t);
  if (k < -0.15 || k > 1.3) return null;
  const m = MOORINGS[i];
  const route: P[] = [m, [9.05, -5.3], [9.35, -6.4], OFFSHORE[i]];
  const L = lengthOf(route);
  const u = smooth((k - 0.08 - i * 0.07) / 0.6);
  const p = along(route, u * L);
  return {...p, sail: smooth((u - 0.35) / 0.2), rowing: u > 0.02 && u < 0.4};
};
/** fishermen launching at the moorings and women at the drying racks on the bank */
export const VILLAGERS: P[] = [[7.45, -1.6], [7.5, -2.4], [7.6, -3.1], [6.8, -2.1], [6.6, -2.8], [7.0, -1.2], [6.4, -1.6], [6.9, -3.5]].filter(([x, z]) => onLand(x, z, 0.12)) as P[];
/** fish-drying racks on the bank */
export const RACKS: P[] = [[6.2, -2.4], [5.9, -1.8], [6.5, -3.2]].filter(([x, z]) => onLand(x, z, 0.3)) as P[];

// ------------------------------------------------------------------ 2458: the launch to the landing, the procession to the hall
/** the government launch comes in from the sea through the mouth and up the river to the town landing */
const LAUNCH_IN: P[] = [[9.6, -7.4], [9.35, -6.4], [9.05, -5.3], [8.2, -3.0], [7.65, -0.9], [7.35, 0.05]];
const LAUNCH_L = lengthOf(LAUNCH_IN);
export const launchAt = (t: number) => {
  const k = beatK('rename', t);
  if (k < -0.2 || k > 1.25) return null;
  return {...along(LAUNCH_IN, smooth((k + 0.2) / 0.45) * LAUNCH_L), moving: k < 0.25};
};
/** the procession: officials in white under a white parasol from the landing to the hall */
const PROC: P[] = [[LANDING[0] - 0.1, LANDING[1] + 0.05], [5.0, 0.7], [3.0, 1.2], [1.4, 1.5], [FLAG[0] + 0.4, FLAG[1] + 0.35]];
const PROC_L = lengthOf(PROC);
export const MARCHERS = 14;
export const marcherAt = (i: number, t: number) => {
  const k = beatK('rename', t);
  if (k < 0.18 || k > 1.25) return null;
  const d = smooth((k - 0.2) / 0.55) * PROC_L - (i === 0 ? 0 : 0.28 + Math.floor((i - 1) / 2) * 0.22);
  if (d < 0) return null;
  const p = along(PROC, Math.min(d, PROC_L));
  const side = i === 0 ? 0 : i % 2 ? 0.12 : -0.12;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, walking: d < PROC_L - 0.02};
};
/** townspeople, Malay and Thai, lining the way from the landing to the hall (the naming was a festival day) */
export const LINERS: P[] = Array.from({length: 16}, (_, i) => {
  const p = along(PROC, 0.9 + Math.floor(i / 2) * 0.62);
  const s = i % 2 ? 0.42 : -0.42;
  return [p.x + Math.cos(p.rot) * s, p.z - Math.sin(p.rot) * s] as P;
});
/** the flag goes up the pole in front of the hall as the procession arrives */
export const flagK = (t: number, Y: number) => (Y > 1916 ? 1 : Y < 1914 ? 0 : smooth((beatK('rename', t) - 0.7) / 0.2));
/** the hall stands from the year of the move (it is built just before the naming) */
export const hallK = (Y: number) => smooth((Y - 1913.5) / 1.4);
/** the governor's party arrives overland from ระแงะ the year before (the road from ตันหยงมัส, seen only in passing) */
export const OLD_SEAT = TANYONG_MAT;

// ------------------------------------------------------------------ 2512: the golden Buddha rises on เขากง
/** the Buddha's stages: the scaffold, the base, the body, the head, then the gold and the scaffold coming down */
export const buddhaK = (t: number, Y: number) => {
  if (Y < 1966) return {scaffold: 0, base: 0, body: 0, head: 0, gold: 0};
  if (Y > 1970) return {scaffold: 0, base: 1, body: 1, head: 1, gold: 1};
  const k = beatK('buddha', t);
  return {
    scaffold: smooth((k + 0.1) / 0.15) * (1 - smooth((k - 0.62) / 0.18)),
    base: smooth((k - 0.0) / 0.18),
    body: smooth((k - 0.14) / 0.24),
    head: smooth((k - 0.34) / 0.16),
    gold: smooth((k - 0.5) / 0.2),
  };
};
/** the Buddha faces east, toward the road and the sea */
export const BUDDHA_ROT = Math.PI / 2;
/** pilgrims climb from the road to the Buddha's feet once it is finished */
const CLIMB: P[] = [[-4.1, 17.8], [-4.5, 17.3], [-4.8, 16.9], [KHAO_KONG[0] + 0.62, KHAO_KONG[1] + 0.05]];
const CLIMB_L = lengthOf(CLIMB);
export const PILGRIMS = 10;
export const pilgrimAt = (i: number, t: number) => {
  const k = beatK('buddha', t);
  if (k < 0.45 || k > 1.25) return null;
  const d = smooth((k - 0.48) / 0.45) * (CLIMB_L + 0.2) - i * 0.17;
  if (d < 0) return null;
  const p = along(CLIMB, Math.min(d, CLIMB_L - (i % 3) * 0.08));
  const s = (i % 2 ? 1 : -1) * 0.09 * (i % 3);
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, walking: d < CLIMB_L - 0.1};
};

// ------------------------------------------------------------------ 2516: the palace on its hill; the royal cars
/** the residence goes up over the first part of the palace beat (and stays) */
export const palaceK = (t: number, Y: number) => (Y > 1974 ? 1 : Y < 1972 ? 0 : smooth((beatK('palace', t) + 0.05) / 0.35));
/** the cars come along the shore road from the town and up the drive to the residence */
const MOTORCADE: P[] = [[17.5, 5.5], [18.6, 6.6], [21.2, 7.2], [22.5, 5.6], [22.7, 4.2], [PALACE[0] + 0.2, PALACE[1] + 1.0]];
const MOTORCADE_L = lengthOf(MOTORCADE);
export const CARS = 5;
export const carAt = (i: number, t: number) => {
  const k = beatK('palace', t);
  if (k < 0.15 || k > 1.25) return null;
  const d = smooth((k - 0.2) / 0.65) * MOTORCADE_L - i * 0.42;
  if (d < 0) return null;
  return {...along(MOTORCADE, Math.min(d, MOTORCADE_L - i * 0.3)), moving: d < MOTORCADE_L - i * 0.3 - 0.02};
};
/** people waving along the drive */
export const PALACE_WAVERS: P[] = [[19.4, 6.4], [19.9, 6.4], [20.4, 6.55], [17.3, 4.9], [17.7, 5.1]];

// ------------------------------------------------------------------ หาดนราทัศน์: families under the casuarinas, a kite
/** the spit between the arm and the sea, z -12.6 .. -9.4: a point across it (0 = the arm's bank, 1 = the waterline) */
export const spitAt = (z: number, u: number): P => {
  const a = armX(z) + ARM_W / 2 + 0.22;
  const b = spitX(z) - 0.12;
  return [a + (b - a) * u, z];
};
/** casuarina trees along the spit's crest */
export const PINES: P[] = Array.from({length: 14}, (_, i) => spitAt(-12.6 + i * 0.24, 0.25 + (i % 2) * 0.12));
/** families on the sand */
export const FAMILIES: P[] = Array.from({length: 16}, (_, i) => spitAt(-12.2 + i * 0.17, 0.62 + ((i * 0.37) % 0.25)));
export const familyStep = (i: number, t: number) => Math.sin(t * 1.6 + i) * 0.06;
/** two children run along the waterline with a kite flying above them */
export const kiteRunnerAt = (t: number) => {
  const k = clamp01((beatK('narathat', t) + 0.1) / 1.2);
  const z = -12.0 + k * 2.2;
  const [x] = spitAt(z, 0.85);
  return {x, z, rot: 0};
};
/** kolek boats pulled up on the sand, bows to the sea */
export const BEACHED: P[] = [-12.4, -11.6, -10.8, -10.0].map((z) => spitAt(z, 0.96));

// ------------------------------------------------------------------ the payoff: the fleet comes home lit at dusk
/** dusk over the payoff: 0 before the payoff beat, 1 at its end */
export const duskK = (t: number) => smooth((t - STORY.at('payoff')[0] + 0.4) / 3.5);
/** the boats come in from sea through the mouth to the moorings, lamps lit */
export const inboundAt = (i: number, t: number) => {
  const k = beatK('payoff', t);
  if (k < -0.2) return null;
  const m = MOORINGS[i];
  const route: P[] = [OFFSHORE[(i + 2) % FLEET], [9.35, -6.4], [9.05, -5.3], m];
  const L = lengthOf(route);
  const u = smooth((k + 0.15 - i * 0.08) / 0.75);
  return {...along(route, u * L), sail: 1 - smooth((u - 0.55) / 0.2), moving: u < 0.98};
};
/** the crowd on the village bank meeting the boats */
export const BANK_CROWD: P[] = Array.from({length: 18}, (_, i) => [6.9 + (hash(i * 9) - 0.5) * 0.7, -1.3 - i * 0.2] as P).filter(([x, z]) => onLand(x, z, 0.12));
/** the callback: the cover's kolek, moored in the mouth as the town's festival boat, strung with lamps */
export {CALLBACK_AT};
export const CALLBACK_S = 1.4;
export const callbackK = (t: number) => smooth((t - STORY.at('payoff')[0] + 0.6) / 1.2);
/** the town's lights come on with dusk (and in the finale) */
export const TOWN_LAMPS: P[] = Array.from({length: 22}, (_, i) => [0.5 + (i % 6) * 1.0 + (hash(i) - 0.5) * 0.4, -3.2 + Math.floor(i / 6) * 1.6 + (hash(i + 7) - 0.5) * 0.4] as P).filter(([x, z]) => onLand(x, z, 0.3));

/** more kolek moored along the mouth for the evening, each strung with lamps (only where the river is water) */
export const LAMP_BOATS: {x: number; z: number; rot: number}[] = (
  [[9.55, -5.9, 0.3], [8.35, -5.0, -0.2], [9.3, -4.4, -0.5], [7.75, -3.2, 0.1], [8.95, -2.6, -0.3], [7.6, -1.9, 0.2], [8.6, -1.0, -0.1]] as [number, number, number][]
)
  .filter(([x, z]) => inWater(x, z) && Math.hypot(x - CALLBACK_AT[0], z - CALLBACK_AT[1]) > 1.1)
  .map(([x, z, rot]) => ({x, z, rot}));

/** sails in the gulf before the motor age, so the sea is not empty in the cover and the early beats */
export const SAILS: P[] = ([[14, -24], [26, -30], [4, -22], [30, -12], [34, -4], [20, -32]] as P[]).filter(([x, z]) => inSea(x, z));

export const ACTORS: Actor[] = [
  {id: 'giant-kolek', role: 'hero', during: [0, 3.0], size: HERO_S * 0.6, at: (t) => {
    const g = giantAt(t);
    return [g.x, HERO_S * 0.35, g.z];
  }},
  {
    id: 'mosque-builders',
    during: [4.4, 9.0],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const p = carrierAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'kolek-fleet',
    during: [11.2, 15.4],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const p = outboundAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'naming-procession',
    during: [16.2, 21.8],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const p = marcherAt(0, t);
      if (p) return [p.x, 0.4, p.z];
      const l = launchAt(t);
      return l ? [l.x, 0.3, l.z] : null;
    },
  },
  {
    id: 'golden-buddha',
    during: [23.6, 28.1],
    size: 1.4,
    minInFrame: 0.6,
    at: () => [KHAO_KONG[0], 2.2, KHAO_KONG[1]],
  },
  {
    id: 'royal-cars',
    during: [30.4, 34.0],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const c = carAt(0, t);
      return c ? [c.x, 0.4, c.z] : [PALACE[0], 1.8, PALACE[1]];
    },
  },
  // the grow shot: the town spreads (registered as what is being built)
  {id: 'sprawl', during: [35.0, 42.4], size: 12, at: () => [2, 0.5, 2]},
  {
    id: 'beach-families',
    during: [43.2, 48.4],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const r = kiteRunnerAt(t);
      return [r.x, 0.5, r.z];
    },
  },
  // the callback: the cover's kolek, moored lit in the mouth
  {id: 'kolek-home', role: 'callback', during: [49.2, 54.4], size: 1.2, at: () => [CALLBACK_AT[0], 0.8, CALLBACK_AT[1]]},
];
export {BANGNARA, FLAG, HALL, MOSQUE};
