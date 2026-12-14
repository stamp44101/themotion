// Pure position math for Phang Nga's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CHANNEL, HALL, HERO_AT, HERO_H, ISLANDS, LANDING, PANYI, PHINGKAN, POND, RIVER, SLUICE, TAPU, THA_DAN, THA_DAN_PIER, inPoly, inSea,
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

// ------------------------------------------------------------------ the cover: เกาะตาปู carved at legend scale
export const COVER = {
  /** the carve front's share of the height (from the top) at frame 0, and when it reaches the waterline */
  carve0: 0.5,
  carveEnd: 1.9,
  /** the longtail's lap round the foot */
  boat: [1.6, 3.2] as [number, number],
};
export const carveK = (t: number) => COVER.carve0 + (1 - COVER.carve0) * smooth(t / COVER.carveEnd);
/** the giant stands through the cover and folds away as the camera leaves for the valley (gone by 4.2 s) */
export const heroK = (t: number) => 1 - smooth((t - 3.4) / 0.8);
/** the longtail laps the giant's foot during the cover */
export const coverBoatAt = (t: number) => {
  const u = clamp01((t - COVER.boat[0]) / (COVER.boat[1] - COVER.boat[0]));
  const a = -0.6 + u * Math.PI * 1.4;
  const r = HERO_H * 0.2;
  return {x: HERO_AT[0] + Math.sin(a) * r, z: HERO_AT[1] + Math.cos(a) * r, rot: a + Math.PI / 2, k: smooth((t - COVER.boat[0] + 0.3) / 0.3)};
};

// ------------------------------------------------------------------ the refugees from Thalang come up คลองพังงา (Rama II)
/** up the river from the south to the landing below the pillar (the boats stop in the channel) */
const UP_RIVER: P[] = [[3.5, 16.4], [3.8, 13.0], [5.8, 9.8], [5.9, 9.1], [4.2, 3.9], [3.25, 1.3], [3.05, 0.8]];
const UP_L = lengthOf(UP_RIVER);
export const REF_BOATS = 4;
export const refBoatAt = (i: number, t: number) => {
  const k = beatK('refuge', t);
  if (k < -0.15 || k > 1.25) return null;
  const d = smooth((k + 0.12 - i * 0.07) / 0.5) * UP_L - i * 1.6;
  return along(UP_RIVER, Math.max(0, d));
};
/** the people walk up the bank from the boats to the huts they raise */
export const HUTS: P[] = [[-0.4, 0.8], [-1.2, 1.6], [-0.6, 2.4], [-1.6, 0.4], [-0.2, 3.2], [-1.4, 3.0], [-0.9, -0.4]];
/** they go up in the beat and give way to the town's own houses while the counter runs slowly through the tin beat */
export const hutK = (j: number, t: number, Y: number) => (Y > 1824 ? 1 - smooth((Y - 1856) / 16) : Y < 1804 ? 0 : smooth((beatK('refuge', t) - 0.45 - j * 0.05) / 0.2));
export const WALKERS = 16;
export const walkerAt = (i: number, t: number) => {
  const k = beatK('refuge', t);
  if (k < 0.3 || k > 1.25) return null;
  const from: P = [2.6 + (i % 3) * 0.08, 0.8 + (i % 4) * 0.1];
  const hut = HUTS[i % HUTS.length];
  const to: P = [hut[0] + ((i * 0.37) % 0.8) - 0.4, hut[1] + 0.6 + ((i * 0.53) % 0.4)];
  const u = smooth((k - 0.32 - (i % 8) * 0.03) / 0.25);
  return {x: lerp(from[0], to[0], u), z: lerp(from[1], to[1], u), rot: Math.atan2(to[0] - from[0], to[1] - from[1]), walking: u > 0.02 && u < 0.98};
};
/** the Chinese settlers' row by the landing (the few houses James Low counted) */
export const CHINESE: P[] = [[1.9, 2.2], [2.1, 3.4]];

// ------------------------------------------------------------------ 2383: the governor's procession to the hall
/** the governor's boat comes down คลองถนนใหม่'s town reach to a landing; the procession walks west to the hall */
const GOV_BOAT: P[] = [[2.6, 14.0], [1.1, 15.5], [-0.2, 16.2], [-1.8, 17.3]];
const GOV_L = lengthOf(GOV_BOAT);
export const govBoatAt = (t: number) => {
  const k = beatK('found', t);
  if (k < -0.1 || k > 1.25) return null;
  return along(GOV_BOAT, smooth((k + 0.1) / 0.32) * GOV_L);
};
const PROC: P[] = [[-2.1, 16.9], [-3.2, 16.2], [-4.4, 15.6], [HALL[0] + 0.7, HALL[1] + 0.9]];
const PROC_L = lengthOf(PROC);
export const MARCHERS = 22;
/** index 0 the governor under his parasol, 1-2 the drummers, the rest in pairs */
export const marcherAt = (i: number, t: number) => {
  const k = beatK('found', t);
  if (k < 0.25 || k > 1.25) return null;
  const head = smooth((k - 0.28) / 0.55) * PROC_L;
  const d = head - (i === 0 ? 1.2 : i < 3 ? 0.2 : 0.6 + Math.floor((i - 3) / 2) * 0.24);
  if (d < -0.05) return null;
  const p = along(PROC, Math.max(0, d));
  const side = i < 3 ? (i === 1 ? 0.14 : i === 2 ? -0.14 : 0) : i % 2 ? 0.13 : -0.13;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, moving: d < PROC_L - 0.05};
};
/** the hall rises at the beat's start and stays */
export const hallK = (t: number, Y: number) => (Y > 1841 ? 1 : Y < 1839 ? 0 : smooth((beatK('found', t) - 0.02) / 0.28));
/** townspeople line the way */
export const LINERS: P[] = Array.from({length: 12}, (_, i) => [-2.4 - i * 0.3, (i % 2 ? 16.9 : 15.7) - i * 0.07]);

// ------------------------------------------------------------------ tin: the pits and sluices (19th century)
/** the pit beside the sluice; diggers in it, carriers with baskets on shoulder poles up to the sluice head */
export const PIT: P = [SLUICE[0] - 1.6, SLUICE[1] - 0.4];
export const SLUICE_HEAD: P = [SLUICE[0] - 0.4, SLUICE[1] - 1.0];
export const SLUICE_FOOT: P = [SLUICE[0] + 1.6, SLUICE[1] + 0.9];
export const tinK = (t: number, Y: number) => (Y < 1845 ? 0 : Y > 1882 ? 0 : smooth((beatK('tin', t) + 0.1) / 0.15));
export const DIGGERS = 6;
export const CARRIERS = 8;
export const carrierAt = (i: number, t: number) => {
  const k = beatK('tin', t);
  if (k < -0.1 || k > 1.25) return null;
  const u = (t * 0.32 + i / CARRIERS) % 1;
  const go = u < 0.5;
  const v = go ? u * 2 : (1 - u) * 2;
  const a: P = [PIT[0] + 0.3, PIT[1] + ((i % 3) - 1) * 0.25];
  const b: P = [SLUICE_HEAD[0] - 0.2, SLUICE_HEAD[1] + ((i % 2) - 0.5) * 0.2];
  return {x: lerp(a[0], b[0], v), z: lerp(a[1], b[1], v), rot: go ? Math.atan2(b[0] - a[0], b[1] - a[1]) : Math.atan2(a[0] - b[0], a[1] - b[1]), loaded: go};
};
/** washers along the sluice raking the sand */
export const WASHERS = 5;

// ------------------------------------------------------------------ the dredge in its pond (the heyday, 1920s-30s)
/** the pond is dug out over the beat's first part and stays until the crash; it is left as a pond after */
export const pondK = (t: number, Y: number) => (Y > 1936 ? 1 : Y < 1914 ? 0 : smooth((beatK('dredge', t) + 0.05) / 0.3));
export const DREDGE_AT: P = [POND.c[0] + 0.6, POND.c[1] + 0.2];
export const DREDGE_ROT = -0.5;
/** the dredge's hull is floated and its works go up in the beat; it stands until the counter passes 2005 (scrapped) */
export const dredgeK = (t: number, Y: number) => (Y > 2004 ? 1 - smooth((Y - 2004) / 3) : Y > 1936 ? 1 : Y < 1914 ? 0 : smooth((beatK('dredge', t) - 0.2) / 0.3));
/** the bucket chain's travel (0..1 per lap): it runs from the dredge beat and stops at the crash */
export const chainAt = (t: number, Y: number) => {
  if (Y < 1914) return 0;
  const [c0] = STORY.at('crash');
  const run = (tt: number) => tt * 0.22;
  if (t < c0 + 0.2) return run(t);
  // after the crash the chain coasts to a stop over ~1.2 s
  const s = Math.min(t - c0 - 0.2, 1.2);
  return run(c0 + 0.2) + 0.22 * (s - (s * s) / 2.4);
};
/** smoke from the stack while it works (fades out at the crash) */
export const smokeK = (t: number, Y: number) => (Y < 1914 ? 0 : (Y < 1936 ? smooth((beatK('dredge', t) - 0.4) / 0.2) : 1) * (1 - smooth((t - STORY.at('crash')[0] - 0.4) / 1.0)));
/** the tailings heap behind the stern */
export const tailK = (t: number, Y: number) => (Y > 1936 ? 1 : Y < 1914 ? 0 : smooth((beatK('dredge', t) - 0.45) / 0.5));
export const DREDGE_CREW = 6;
/** the crew on the banks; after the crash they walk off east along the track and shrink away */
export const crewAt = (i: number, t: number, Y: number) => {
  if (Y < 1914) return null;
  const [c0] = STORY.at('crash');
  const home: P = [POND.c[0] - 2.4 + (i % 3) * 0.5, POND.c[1] + 2.5 + Math.floor(i / 3) * 0.4];
  if (t < c0 + 1.5) return {x: home[0], z: home[1], rot: Math.PI * 0.8, k: Y < 1936 ? smooth((beatK('dredge', t) - 0.3) / 0.15) : 1, walking: false};
  const u = smooth((t - c0 - 1.5 - i * 0.15) / 2.6);
  const to: P = [home[0] + 4.6, home[1] + 0.8];
  return {x: lerp(home[0], to[0], u), z: lerp(home[1], to[1], u), rot: Math.atan2(to[0] - home[0], to[1] - home[1]), k: 1 - smooth((t - c0 - 3.6 - i * 0.15) / 0.8), walking: true};
};

// ------------------------------------------------------------------ 2524: the national park, longtails down the channel
const CH_DOWN: P[] = [THA_DAN_PIER[1], [-7.3, 40.0], ...CHANNEL.slice(6)];
const CH_L = lengthOf(CH_DOWN);
export const LONGTAILS = 5;
export const parkBoatAt = (i: number, t: number) => {
  const k = beatK('park', t);
  if (k < -0.1 || k > 1.3) return null;
  // they run ~14 units down the channel in the beat, so the camera keeps them
  const d = smooth((k + 0.05 - i * 0.08) / 0.9) * Math.min(CH_L, 14) - i * 0.5;
  if (d < 0) return {...along(CH_DOWN, 0), wait: true};
  return {...along(CH_DOWN, d), wait: false};
};
/** visitors on the pier at ท่าด่าน */
export const PIER_PEOPLE = 10;

// ------------------------------------------------------------------ เกาะปันหยี: the village on piers grows (to 2012)
/** stilt houses on piers south and west of the karst, in the order they go up */
export const PANYI_HOUSES: P[] = (() => {
  const out: P[] = [];
  const isl = ISLANDS[0].poly;
  // rows off the karst's west side, then a row along its south end
  for (let r = 0; r < 7; r++) for (let c = 0; c < 3; c++) out.push([PANYI[0] - 1.25 - c * 0.6 - (r % 2) * 0.2, PANYI[1] - 1.4 + r * 0.5]);
  for (let c = 0; c < 5; c++) out.push([PANYI[0] - 1.6 + c * 0.55, PANYI[1] + 2.5]);
  return out.filter(([x, z]) => inSea(x, z) && !inPoly(isl, x + 0.3, z) && !inPoly(isl, x, z - 0.3));
})();
/** how many stand: a few from the start of the clip, the rest through the grow beat */
export const panyiK = (j: number, n: number, Y: number) => smooth((Y - (1800 + (j / n) * 200)) / 6);
export const PITCH: P = [PANYI[0] - 3.6, PANYI[1] + 1.2];
export const pitchK = (Y: number) => smooth((Y - 1986) / 3);

// ------------------------------------------------------------------ the payoff: เกาะตาปู, the tour boats and the crowd
export const TAPU_H = 2.0; // the real one at clip scale (20 m drawn as 300 m: a landmark is drawn up to read)
export const TOUR_BOATS = 5;
export const tourBoatAt = (i: number, t: number) => {
  const a = t * 0.18 + (i / TOUR_BOATS) * Math.PI * 2;
  const r = 2.4 + (i % 2) * 0.8;
  const x = TAPU[0] + Math.sin(a) * r * 1.2;
  const z = TAPU[1] - 1.0 + Math.cos(a) * r * 0.8;
  return inSea(x, z) ? {x, z, rot: a + Math.PI / 2} : null;
};
/** the beach between เขาพิงกัน's two blocks, facing เกาะตาปู */
export const BEACH: P = [PHINGKAN[0] - 0.1, PHINGKAN[1] - 0.55];
export const VISITORS = 22;
export const visitorAt = (i: number, t: number): P => {
  const k = beatK('tapu', t);
  const home: P = [BEACH[0] - 0.9 + ((i * 0.41) % 1.8), BEACH[1] - 0.1 + ((i * 0.29) % 0.45)];
  const from: P = [BEACH[0] + 0.2, BEACH[1] - 0.25];
  const u = smooth((k - 0.1 - (i % 8) * 0.03) / 0.3);
  return i < 10 ? [lerp(from[0], home[0], u), lerp(from[1], home[1], u)] : home;
};
/** the bay's sails before the motor age, so the sea is not empty in the cover and the early beats */
export const SAILS: P[] = ([[-24, 80], [-6, 80], [10, 76], [24, 70], [-27, 72], [2, 82]] as P[]).filter(([x, z]) => inSea(x, z));

export const ACTORS: Actor[] = [
  {id: 'tapu-giant', role: 'hero', during: [0, 3.0], size: HERO_H * 0.35, at: () => [HERO_AT[0], HERO_H * 0.45, HERO_AT[1]]},
  {
    id: 'refugee-boat',
    during: [3.4, 6.2],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = refBoatAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'settlers',
    during: [6.2, 9.0],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = walkerAt(2, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'gov-boat',
    during: [9.8, 11.4],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = govBoatAt(t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'procession',
    during: [11.6, 15.4],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = marcherAt(3, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'miners',
    during: [16.2, 21.4],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = carrierAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'dredge', during: [23.2, 27.6], size: 2.4, at: (t, c) => (dredgeK(t, c.Y) > 0.05 ? [DREDGE_AT[0], 0.8, DREDGE_AT[1]] : null)},
  {
    id: 'longtails',
    during: [28.6, 33.8],
    size: 1.2,
    minInFrame: 0.5,
    at: (t) => {
      const p = parkBoatAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  // the crash: the bucket chain coasts to a stop, the smoke dies
  {id: 'dredge-stops', during: [34.2, 36.2], size: 2.4, at: (t, c) => (dredgeK(t, c.Y) > 0.05 ? [DREDGE_AT[0], 0.8, DREDGE_AT[1]] : null)},
  {
    id: 'crew-leaves',
    during: [35.6, 39.0],
    size: 1.0,
    minInFrame: 0.5,
    at: (t, c) => {
      const p = crewAt(0, t, c.Y);
      return p && p.k > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  // the grow shot: the town fills its valley (the sprawl, registered as what is being built)
  {id: 'sprawl', during: [41.0, 46.8], size: 14, at: () => [-2, 0.5, 12]},
  {id: 'tapu', role: 'callback', during: [48.0, 54.0], size: 1.6, at: () => [TAPU[0], 1.0, TAPU[1]]},
  {
    id: 'tour-boat',
    during: [48.0, 53.8],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const p = tourBoatAt(0, t) ?? tourBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
];
// shared positions the Landmarks import through here
export {ISLANDS, LANDING, RIVER};
