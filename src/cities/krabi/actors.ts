// Pure position math for Krabi's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CHAO_FA, CHAO_FA_PIER, CRAB, DIG, GROVE, HALL, HERO_AT, HERO_L, HERO_TILT, KKN_E, KKN_W, NIGHT_MARKET, OLD_HALL, OLD_LANDING, RACKS, RIVER,
  SWORDS_AT, SWORDS_H, inSea,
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
/** everything of a close beat shrinks away over ~1 s after its beat ends (never gone in one frame) */
export const fadeAfter = (id: string, t: number) => 1 - smooth((t - STORY.at(id)[1] + 0.1) / 1.0);
/** and grows in over ~0.8 s as its beat starts */
export const fadeIn = (id: string, t: number) => smooth((t - STORY.at(id)[0] + 0.6) / 0.8);

// ------------------------------------------------------------------ the cover: the giant sword pulled out of the earth
export const COVER = {
  /** how much of the blade is out of the ground at frame 0, and when it is all out */
  rise0: 0.5,
  /** the share out at the end of the pull (the hilt stays under the intro title's lines) */
  rise1: 0.74,
  riseEnd: 2.5,
};
/** share of the sword above the ground */
export const riseK = (t: number) => COVER.rise0 + (COVER.rise1 - COVER.rise0) * smooth(t / COVER.riseEnd);
/** the giant stands through the cover and slides back into the earth over 1.3 s as the camera leaves (gone by 4.1 s) */
export const heroK = (t: number) => 1 - smooth((t - 2.8) / 1.3);
/** the pullers at legend scale: six villagers on two ropes, leaning back, stepping back as the sword comes up */
export const PULLERS = 6;
export const PULLER_S = 7.0;
export const pullerAt = (i: number, t: number) => {
  // two ropes from the guard down to the west bank's dry ground, the way the blade leans (never in the estuary)
  const j = i % 3;
  const x = HERO_AT[0] - (31 + j * 3.6 + 2 * smooth(t / COVER.riseEnd));
  const z = HERO_AT[1] + (i < 3 ? -2.6 : 2.6) + j * 0.4;
  return {x, z, rot: Math.atan2(HERO_AT[0] - x, HERO_AT[1] - z), step: t * 0.9 + i * 0.3};
};

// ------------------------------------------------------------------ the legend: the two swords dug up at people scale
export const DIGGERS = 7;
/** the swords come out of the pit at this share of the beat and are carried off toward the old town */
export const SWORD_UP = 0.42;
export const digSwordAt = (n: number, t: number) => {
  const k = beatK('sword', t);
  if (k < -0.1 || k > 1.3) return null;
  const up = smooth((k - SWORD_UP - n * 0.05) / 0.12);
  const go = smooth((k - 0.62 - n * 0.04) / 0.36);
  const from: P = [DIG[0] + (n ? 0.22 : -0.22), DIG[1]];
  const to: P = [DIG[0] + 2.6 + n * 0.3, DIG[1] - 1.0 - n * 0.2];
  return {x: lerp(from[0], to[0], go), z: lerp(from[1], to[1], go), up, rot: Math.atan2(to[0] - from[0], to[1] - from[1]), walking: go > 0.02 && go < 0.98};
};
/** the diggers round the pit; two of them become the bearers and walk with the swords, the rest follow */
export const diggerAt = (i: number, t: number) => {
  const k = beatK('sword', t);
  if (k < -0.15 || k > 1.3) return null;
  const a = (i / DIGGERS) * Math.PI * 2 + 0.3;
  const home: P = [DIG[0] + Math.cos(a) * 0.75, DIG[1] + Math.sin(a) * 0.55];
  const follow = i < 2 ? 0 : smooth((k - 0.66 - i * 0.025) / 0.36);
  const to: P = [DIG[0] + 2.2 + (i % 3) * 0.35, DIG[1] - 0.6 + (i % 2) * 0.4];
  const x = lerp(home[0], to[0], follow);
  const z = lerp(home[1], to[1], follow);
  const rot = follow > 0.02 ? Math.atan2(to[0] - home[0], to[1] - home[1]) : a + Math.PI / 2 + Math.PI;
  return {x, z, rot, dig: k < SWORD_UP + 0.04, walking: follow > 0.02 && follow < 0.98};
};
/** the pit and its spoil heap */
export const pitK = (t: number) => smooth((beatK('sword', t) + 0.1) / 0.3) * fadeAfter('sword', t);
export const LOOKERS: P[] = Array.from({length: 8}, (_, i) => [DIG[0] - 1.4 + (i % 4) * 0.5, DIG[1] + 1.2 + Math.floor(i / 4) * 0.4]);

// ------------------------------------------------------------------ ราว 2415: the governor's boat and the procession
const GOV_BOAT: P[] = [[0.3, -22.6], [-0.4, -24.6], [-1.0, -27.0], [-1.9, -28.2]];
const GOV_L = lengthOf(GOV_BOAT);
export const govBoatAt = (t: number) => {
  const k = beatK('town', t);
  if (k < -0.15 || k > 1.3) return null;
  return along(GOV_BOAT, smooth((k + 0.12) / 0.34) * GOV_L);
};
const PROC: P[] = [[OLD_LANDING[0] + 0.3, OLD_LANDING[1] + 0.1], [OLD_LANDING[0] - 1.0, OLD_LANDING[1] - 0.2], [OLD_HALL[0] + 1.2, OLD_HALL[1] + 0.1], [OLD_HALL[0] + 0.7, OLD_HALL[1] + 0.2]];
const PROC_L = lengthOf(PROC);
export const MARCHERS = 20;
/** index 0 the governor under his parasol, 1-2 the drummers, the rest in pairs */
export const marcherAt = (i: number, t: number) => {
  const k = beatK('town', t);
  if (k < 0.26 || k > 1.3) return null;
  const head = smooth((k - 0.28) / 0.56) * PROC_L;
  const d = head - (i === 0 ? 1.0 : i < 3 ? 0.2 : 0.5 + Math.floor((i - 3) / 2) * 0.22);
  if (d < -0.05) return null;
  const p = along(PROC, Math.max(0, d));
  const side = i < 3 ? (i === 1 ? 0.13 : i === 2 ? -0.13 : 0) : i % 2 ? 0.12 : -0.12;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, moving: d < PROC_L - 0.05};
};
/** the first hall rises at the beat's start; it stands until the seat moves to ปากน้ำ, then fades as the town's houses take over */
export const oldHallK = (t: number, Y: number) => (Y > 1904 ? 1 - smooth((Y - 1906) / 6) : Y > 1874 ? 1 : Y < 1870 ? 0 : smooth((beatK('town', t) - 0.02) / 0.28));
export const LINERS: P[] = Array.from({length: 10}, (_, i) => [OLD_LANDING[0] - 0.6 - i * 0.3, OLD_LANDING[1] + (i % 2 ? 0.45 : -0.55) - i * 0.03]);
/** the old town's huts round the market (they stay as the village it is today) */
export const OLD_HUTS: P[] = [[-8.8, -30.8], [-7.2, -27.2], [-5.2, -30.2], [-7.6, -30.6], [-5.0, -29.4], [-5.4, -31.0], [-8.4, -29.8]];
export const oldHutK = (j: number, Y: number) => smooth((Y - 1858 - j * 1.6) / 4);

// ------------------------------------------------------------------ ราว 2443: the move to ปากน้ำ
/** a line of plank boats down the river from the old town to the landing at ปากน้ำ (they stop in the channel off the pier) */
const DOWN: P[] = [...RIVER.slice(3, 6).reverse(), [0.6, -5.6], [1.3, -3.4], [1.9, -2.5]];
const DOWN_L = lengthOf(DOWN);
export const MOVE_BOATS = 4;
export const moveBoatAt = (i: number, t: number) => {
  const k = beatK('move', t);
  if (k < -0.15 || k > 1.3) return null;
  const d = smooth((k + 0.15 - i * 0.06) / 0.62) * DOWN_L - i * 1.3;
  return along(DOWN, Math.max(0, d));
};
/** the coastal steamer comes up the estuary from the bay to the deep-water landing */
const STEAM: P[] = [[3.0, 12.0], [2.6, 6.0], [2.3, 1.6], [2.3, -0.9]];
const STEAM_L = lengthOf(STEAM);
export const steamerAt = (t: number) => {
  const k = beatK('move', t);
  if (k < -0.1 || k > 1.3) return null;
  return {...along(STEAM, smooth((k + 0.05) / 0.75) * STEAM_L), k: fadeIn('move', t) * fadeAfter('move', t)};
};
/** the hall at ปากน้ำ (on the site of today's provincial hall) rises in the beat and stays */
export const hallK = (t: number, Y: number) => (Y > 1904 ? 1 : Y < 1895 ? 0 : smooth((beatK('move', t) - 0.3) / 0.3));
/** the town pier: a deck out into the river from the move on */
export const pierK = (t: number, Y: number) => (Y > 1904 ? 1 : Y < 1895 ? 0 : smooth((beatK('move', t) - 0.05) / 0.3));
/** people carry their goods up from the boats to the new hall */
export const CARRIERS = 10;
export const carrierAt = (i: number, t: number) => {
  const k = beatK('move', t);
  if (k < 0.4 || k > 1.3) return null;
  const u = (t * 0.28 + i / CARRIERS) % 1;
  const go = u < 0.5;
  const v = go ? u * 2 : (1 - u) * 2;
  const a: P = [CHAO_FA[0] - 0.1, CHAO_FA[1] + ((i % 3) - 1) * 0.2];
  const b: P = [HALL[0] + 0.5, HALL[1] - 0.9 + ((i % 2) - 0.5) * 0.25];
  return {x: lerp(a[0], b[0], v), z: lerp(a[1], b[1], v), rot: go ? Math.atan2(b[0] - a[0], b[1] - a[1]) : Math.atan2(a[0] - b[0], a[1] - b[1]), loaded: go};
};

// ------------------------------------------------------------------ rubber: the groves, the tappers, the racks
/** the rubber trees in rows over the grove (planted from the beat on; they stay) */
export const RUBBER_TREES: P[] = (() => {
  const out: P[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 17; c++) {
      const x = GROVE.c[0] - GROVE.rx + c * ((GROVE.rx * 2) / 16);
      const z = GROVE.c[1] - GROVE.rz + r * ((GROVE.rz * 2) / 8);
      const dx = (x - GROVE.c[0]) / GROVE.rx;
      const dz = (z - GROVE.c[1]) / GROVE.rz;
      if (dx * dx + dz * dz <= 1.05) out.push([x, z]);
    }
  return out;
})();
/** a tree goes in while the counter runs through the rubber beat (1925-1958), never on a year the counter jumps over */
export const treeK = (j: number, n: number, Y: number) => smooth((Y - 1925 - (j / n) * 16) / 5);
export const TAPPERS = 8;
/** tappers walk down the rows from tree to tree with their pails */
export const tapperAt = (i: number, t: number) => {
  const k = beatK('rubber', t);
  if (k < -0.1 || k > 1.3) return null;
  const row = GROVE.c[1] - 1.4 + (i % 4) * 0.9 + 0.2;
  const x0 = GROVE.c[0] + 4.6 - Math.floor(i / 4) * 2.4;
  const u = (t * 0.14 + i * 0.37) % 1;
  return {x: x0 - u * 1.8, z: row, rot: -Math.PI / 2, tap: Math.sin(t * 5 + i) > 0.4};
};
/** the drying racks and the sheets on them */
export const rackK = (t: number, Y: number) => (Y > 1960 ? 1 : Y < 1920 ? 0 : smooth((beatK('rubber', t) - 0.05) / 0.25));
export const sheetK = (t: number, Y: number) => (Y > 1960 ? 1 : Y < 1920 ? 0 : smooth((beatK('rubber', t) - 0.3) / 0.4));
export const RACK_HANDS = 4;
/** an oxcart takes the sheets down the road toward the town */
const CART_PATH: P[] = [[RACKS[0] + 0.8, RACKS[1] + 0.4], [RACKS[0] + 3.4, RACKS[1] + 1.4], [-6.0, -20.2]];
const CART_L = lengthOf(CART_PATH);
export const cartAt = (t: number) => {
  const k = beatK('rubber', t);
  if (k < 0.2 || k > 1.25) return null;
  return along(CART_PATH, smooth((k - 0.25) / 0.7) * CART_L);
};

// ------------------------------------------------------------------ 2526: the national park, longtails out to the islands
const OUT: P[] = [CHAO_FA_PIER[1], [2.6, 2.0], [2.4, 7.0], [1.6, 12.0], [-1.0, 17.0], [-6.0, 21.0], [-14.0, 25.0], [-24.0, 29.0], [-33.4, 31.4]];
const OUT_L = lengthOf(OUT);
export const LONGTAILS = 5;
export const parkBoatAt = (i: number, t: number) => {
  const k = beatK('park', t);
  if (k < -0.1 || k > 1.3) return null;
  const d = smooth((k + 0.25 - i * 0.07) / 1.0) * OUT_L * 0.92 - i * 1.4;
  if (d < 0) return {...along(OUT, 0), wait: true};
  return {...along(OUT, d), wait: false};
};
export const PIER_PEOPLE = 10;

// ------------------------------------------------------------------ the riverfront from the grow beat on
/** the black crab: it goes up while the counter runs through the grow shot (no date known: no year is named for it) */
export const crabK = (Y: number) => smooth((Y - 2004) / 4);
export const MARKET_PEOPLE = 22;
/** strollers along the walking street by the river, to and fro */
export const strollerAt = (i: number, t: number): {x: number; z: number; rot: number} => {
  const lane = -0.5 - (i % 3) * 0.35;
  const u = (t * (0.05 + (i % 5) * 0.012) + i * 0.137) % 1;
  const dir = i % 2 ? 1 : -1;
  const v = dir > 0 ? u : 1 - u;
  const z = NIGHT_MARKET[1] + 1.6 - v * 4.4;
  const x = CRAB[0] + lane - (z - CRAB[1]) * 0.08;
  return {x, z, rot: dir > 0 ? Math.PI : 0};
};
/** the lamps along the riverfront promenade, on the west bank from the town's south point up to just short of the crab */
export const LAMPS: P[] = Array.from({length: 11}, (_, i) => {
  const z = 3.0 - i * 0.75;
  const x = z > 0.6 ? -0.2 - (z - 0.6) * 0.55 : z > -2.4 ? 0.05 + (0.6 - z) * 0.05 : 0.15 - (-2.4 - z) * 0.2;
  return [x, z];
});
export const STALLS: P[] = Array.from({length: 10}, (_, i) => [NIGHT_MARKET[0] - 0.65 - (i % 2) * 0.6, NIGHT_MARKET[1] - 1.8 + Math.floor(i / 2) * 0.75]);

// ------------------------------------------------------------------ the payoff: longtails between the peaks, the swords rise
/** longtails on the river through เขาขนาบน้ำ: up and down past the peaks (they stay in the channel) */
const KHANAP_LANE: P[] = [[1.1, -9.6], [1.3, -11.6], [1.9, -13.8], [2.4, -16.0]];
const KHANAP_L = lengthOf(KHANAP_LANE);
export const RIVER_BOATS = 4;
export const riverBoatAt = (i: number, t: number) => {
  const u = (t * 0.07 + i / RIVER_BOATS) % 1;
  const up = i % 2 === 0;
  const p = along(KHANAP_LANE, (up ? u : 1 - u) * KHANAP_L);
  const off = up ? -0.22 : 0.22;
  return {x: p.x + Math.cos(p.rot) * off, z: p.z - Math.sin(p.rot) * off, rot: up ? p.rot + Math.PI : p.rot};
};
/** the swords rise slowly out of the ground in the payoff (callback) and stay through the landing */
export const swordsK = (t: number) => smooth((t - STORY.at('khanap')[0] - 1.6) / 2.2);

export const ACTORS: Actor[] = [
  {
    id: 'giant-sword',
    role: 'hero',
    during: [0, 2.8],
    size: HERO_L * 0.3,
    // the middle of the blade out of the ground, along its lean
    at: (t) => [HERO_AT[0] - Math.sin(HERO_TILT) * HERO_L * riseK(t) * 0.45, Math.cos(HERO_TILT) * HERO_L * riseK(t) * 0.45, HERO_AT[1]],
  },
  {
    id: 'diggers',
    during: [3.4, 6.4],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = diggerAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'sword-bearers',
    during: [6.4, 9.0],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = digSwordAt(0, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'gov-boat',
    during: [9.8, 11.6],
    size: 0.9,
    minInFrame: 0.6,
    at: (t) => {
      const p = govBoatAt(t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'procession',
    during: [11.8, 15.4],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = marcherAt(3, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'move-boats',
    during: [16.3, 19.0],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = moveBoatAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'carriers',
    during: [19.0, 21.4],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = carrierAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'tappers',
    during: [22.2, 27.4],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = tapperAt(1, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'longtails',
    during: [28.4, 33.6],
    size: 1.5,
    minInFrame: 0.5,
    at: (t) => {
      const p = parkBoatAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  // the grow shot: the town fills the west bank (the sprawl, registered as what is being built)
  {id: 'sprawl', during: [34.8, 40.9], size: 10, at: () => [-3.5, 0.5, -4]},
  {
    id: 'strollers',
    during: [42.2, 47.0],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = strollerAt(1, t);
      return [p.x, 0.4, p.z];
    },
  },
  {
    id: 'river-boats',
    during: [48.0, 53.8],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const p = riverBoatAt(0, t);
      return [p.x, 0.3, p.z];
    },
  },
  {
    id: 'swords',
    role: 'callback',
    during: [50.0, 54.0],
    size: 1.4,
    tall: SWORDS_H,
    at: (t) => (swordsK(t) > 0.05 ? [SWORDS_AT[0], 0.4, SWORDS_AT[1]] : null),
  },
];
// shared positions the Landmarks import through here
export {KKN_E, KKN_W, inSea};
