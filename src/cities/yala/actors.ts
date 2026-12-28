// Pure position math for Yala's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  BOAT_LANE, CAVE, COVER_S, KWAN_PARK, LANDING, MINE, MOSQUE, OLD_HOUSES, PILGRIM_PATH, RAIL, RAIL_BRIDGE, SKYWALK, STATION, STATION_STOP,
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

// ------------------------------------------------------------------ the cover: the gilt city pillar and the golden web
/** the pillar's full height at legend scale (a little under half the tile) */
export const PILLAR_H = COVER_S * 2.0;
/** rises out of the ground over 0-1.2 s; sinks back over 2.6-3.8 s (>= 1 s) before the camera closes in on the cave */
export const pillarK = (t: number) => smooth(t / 1.2) * (1 - smooth((t - 2.6) / 1.2));
/** the web: the radials shoot out 0.4-1.5 s, the rings sweep round 1.0-2.6 s, all fade 2.6-3.8 s */
export const radialK = (t: number, i: number) => smooth((t - 0.4 - i * 0.05) / 1.0);
export const ringK = (t: number, i: number) => smooth((t - 1.0 - i * 0.35) / 0.9);
export const webFade = (t: number) => 1 - smooth((t - 2.6) / 1.2);

// ------------------------------------------------------------------ cave (ราว 1300): pilgrims in white walk up to the cave
const PATH_L = lengthOf(PILGRIM_PATH);
export const PILGRIMS = 14;
/** the line walks up the path; the head stops at the cave mouth, the others close up behind and kneel */
export const pilgrimAt = (i: number, t: number) => {
  const k = beatK('cave', t);
  if (k < -0.15 || k > 1.12) return null;
  const head = lerp(0.6, PATH_L + 0.4, smooth((k + 0.1) / 0.85));
  const d = head - i * 0.42;
  if (d < 0) return null;
  const p = along(PILGRIM_PATH, Math.min(d, PATH_L - 0.1 - (i % 3) * 0.05));
  // the line is two abreast only where the path is wide, near its foot; strung out, never stacked
  const s = (i % 2 ? 0.16 : -0.16) * smooth((PATH_L - d) / 2);
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, moving: d < PATH_L - 0.2, arrived: d >= PATH_L - 0.2};
};
export const leadPilgrimAt = (t: number) => pilgrimAt(0, t);
export {CAVE};

// ------------------------------------------------------------------ mueang (ราว 2350s): boats up the Pattani, the first town
const LANE_L = lengthOf(BOAT_LANE);
export const BOATS = 4;
export const boatAt = (i: number, t: number) => {
  const k = beatK('mueang', t);
  if (k < -0.2 || k > 1.3) return null;
  const u = (k + 0.05 - i * 0.07) / 0.5;
  if (u < 0) return null;
  return {...along(BOAT_LANE, smooth(Math.min(1, u)) * (LANE_L - i * 0.7)), landed: u >= 1};
};
export const SETTLERS = 10;
export const settlerAt = (i: number, t: number) => {
  const k = beatK('mueang', t);
  const u = (k - 0.42 - (i % 5) * 0.04) / 0.32;
  if (u < 0 || k > 1.3) return null;
  const dest = OLD_HOUSES[(i * 3) % OLD_HOUSES.length];
  const to: P = [dest[0] + 0.45, dest[1] + 0.5];
  const e = smooth(u);
  return {x: lerp(LANDING[0], to[0], e), z: lerp(LANDING[1], to[1], e), rot: Math.atan2(to[0] - LANDING[0], to[1] - LANDING[1]), moving: u < 1};
};
/** each stilt house goes up as the families come ashore (inside the beat's years), standing from then on */
export const oldHouseK = (j: number, t: number, Y: number) =>
  Y < 1805 ? 0 : Y > 1820 ? 1 : smooth((beatK('mueang', t) - 0.42 - j * 0.035) / 0.22);
export const oldMosqueK = (t: number, Y: number) => (Y < 1805 ? 0 : Y > 1820 ? 1 : smooth((beatK('mueang', t) - 0.7) / 0.2));

// ------------------------------------------------------------------ tin (ราว 2403-2438): the pit, the sluice, the miners
/** the workings open with the beat and close in the 1960s; the abandoned pit fills with water (as Yala's old pits did) */
export const mineK = (t: number, Y: number) => (Y < 1859 ? 0 : Y > 1896 ? 1 : smooth((beatK('tin', t) + 0.02) / 0.25));
export const mineWork = (Y: number) => 1 - smooth((Y - 1962) / 6);
export const pondK = (Y: number) => smooth((Y - 1966) / 6);
export const MINERS = 8;
export const minerAt = (i: number, t: number): {x: number; z: number; rot: number; dig: number} => {
  const a = (i / MINERS) * Math.PI * 2 + 0.3;
  const r = 0.55 + (i % 3) * 0.32;
  return {x: MINE[0] + Math.cos(a) * r, z: MINE[1] + Math.sin(a) * r * 0.8, rot: a + Math.PI / 2, dig: Math.sin(t * 5 + i * 1.3)};
};
/** porters carry baskets of ore from the pit up the ramp to the sluice head and back */
export const SLUICE_HEAD: P = [MINE[0] - 2.6, MINE[1] - 1.6];
export const PORTERS = 5;
export const porterAt = (i: number, t: number) => {
  const ph = (t * 0.25 + i / PORTERS) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [MINE[0] - 1.3, MINE[1] - 0.5];
  const b = SLUICE_HEAD;
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), load: ph < 0.5};
};

// ------------------------------------------------------------------ train (November 2462): the line, the bridge, the station
export const RAIL_L = lengthOf(RAIL);
export const STOP_D = Math.hypot(STATION_STOP[0] - RAIL[0][0], STATION_STOP[1] - RAIL[0][1]);
/** the track is laid NW -> SE over the first 35% of the train beat (the counter holds 2462 there: driven by the beat) */
export const trackK = (t: number, Y: number) => (Y < 1918.9 ? 0 : Y > 1919.6 ? 1 : smooth(beatK('train', t) / 0.35));
export const stationK = (t: number, Y: number) => (Y < 1918.9 ? 0 : Y > 1919.6 ? 1 : smooth((beatK('train', t) - 0.06) / 0.25));
/** the first train comes in from the north-west edge, crosses the bridge, pulls in and stops; leaves south-east at the end */
export const trainAt = (t: number) => {
  const k = beatK('train', t);
  if (k < 0.16 || k > 1.08) return null;
  const arrive = smooth((k - 0.16) / 0.5);
  const leave = smooth((k - 0.86) / 0.22);
  const d = lerp(lerp(0.4, STOP_D, arrive), STOP_D + 9, leave);
  return {...along(RAIL, d), d};
};
/** the line climbs an embankment to the girder bridge over the Pattani (deck 0.95 up over +-1.5, ramps 2.0 each side) */
export const BRIDGE_D = Math.hypot(RAIL_BRIDGE[0] - RAIL[0][0], RAIL_BRIDGE[1] - RAIL[0][1]);
export const BRIDGE_HALF = 1.5;
export const DECK_Y = 0.95;
export const railH = (d: number) => DECK_Y * smooth(1 - (Math.abs(d - BRIDGE_D) - BRIDGE_HALF) / 2.0);
export const PASSENGERS = 9;
/** people waiting on the platform: they step up to the train once it stops */
export const passengerAt = (i: number, t: number): P => {
  const k = beatK('train', t);
  const step = smooth((k - 0.66) / 0.15) * 0.35;
  const off = (i - (PASSENGERS - 1) / 2) * 0.38;
  // along the line's direction (dx, dz) = (15, 23.5)/27.88, toward the town side (-dz, dx)
  const ax = 15 / 27.88;
  const az = 23.5 / 27.88;
  const side = 0.95 - step;
  return [STATION_STOP[0] + ax * off - az * side, STATION_STOP[1] + az * off + ax * side];
};
export {STATION};

// ------------------------------------------------------------------ the central mosque (ราว 2527)
export const mosqueK = (Y: number) => smooth((Y - 1978) / 7);
export const WORSHIPPERS = 12;
/** a point in the mosque's frame (Landmarks: position MOSQUE, rotation-y -0.4, scale 1.6) in world x, z */
const mosqueLocal = (lx: number, lz: number): P => {
  const r = -0.4, s = 1.6;
  return [MOSQUE[0] + s * (lx * Math.cos(r) + lz * Math.sin(r)), MOSQUE[1] + s * (-lx * Math.sin(r) + lz * Math.cos(r))];
};
/** men in white walk up from the south to the mosque for prayer once it stands */
export const worshipperAt = (i: number, t: number) => {
  const k = beatK('mosque', t);
  const u = (k - 0.55 - (i % 6) * 0.05) / 0.4;
  if (u < 0 || k > 1.25) return null;
  // in the mosque's own frame (rotated -0.4, scale 1.6 in Landmarks): they walk up on the paving east of the reflecting
  // pool (local x -0.4..0.4, z 1.35..2.65) and gather in front of the facade beside it: never on the water, and clear of
  // the railway embankment that runs west of the mosque
  const from = mosqueLocal(0.75 + (i % 4) * 0.18, 3.7 + Math.floor(i / 4) * 0.3);
  const to = mosqueLocal(0.65 + (i % 4) * 0.18, 1.75 + Math.floor(i / 4) * 0.28);
  const e = smooth(u);
  return {x: lerp(from[0], to[0], e), z: lerp(from[1], to[1], e), rot: Math.atan2(to[0] - from[0], to[1] - from[1]), moving: u < 1};
};
export {MOSQUE};

// ------------------------------------------------------------------ the skywalk and the sea of mist (2563)
/** the mist rolls in and out through the beat (fades over >= 1 s) */
export const mistK = (t: number) => smooth((beatK('skywalk', t) + 0.05) / 0.25) * (1 - smooth((beatK('skywalk', t) - 1.0) / 0.25));
/** the tower and the glass walk go up as the counter passes 2559-2563 (visibility on the year) */
export const skyK = (Y: number) => smooth((Y - 2016.4) / 3.6);
export const VISITORS = 10;
export const visitorAt = (i: number, t: number) => {
  const a = -0.9 + (i / VISITORS) * 1.8 + Math.sin(t * 0.3 + i) * 0.04;
  return {a, r: 1.45};
};
export {SKYWALK};

// ------------------------------------------------------------------ the payoff: the lit web over the real roads
export const litK = (t: number) => smooth((t - 44.6) / 2.2);
/** the gilt pillar in its shrine, the callback (the shrine stands from the grow beat on) */
export const shrineK = (Y: number) => smooth((Y - 1935) / 4);
export const PARK_CROWD = 26;
export const parkWalkerAt = (i: number, t: number) => {
  const a = (i / PARK_CROWD) * Math.PI * 2 + t * 0.06 * (i % 2 ? 1 : -1);
  const r = 0.9 + (i % 3) * 0.35;
  return {x: KWAN_PARK[0] + Math.cos(a) * r, z: KWAN_PARK[1] + Math.sin(a) * r * 0.75, rot: a + (i % 2 ? Math.PI : 0)};
};
export const parkK = (t: number) => smooth((beatK('payoff', t) + 0.02) / 0.15);

export const ACTORS: Actor[] = [
  {id: 'pillar', role: 'hero', during: [0, 2.6], size: COVER_S * 0.5, tall: PILLAR_H, at: () => [0, 0, 0]},
  {
    id: 'pilgrims',
    during: [4.4, 8.4],
    size: 0.8,
    minInFrame: 0.8,
    at: (t) => {
      const p = leadPilgrimAt(t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'boats',
    during: [9.6, 13.6],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = boatAt(1, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {id: 'miners', during: [15.4, 19.4], size: 1.4, at: () => [MINE[0], 0.4, MINE[1]]},
  {
    id: 'first-train',
    during: [21.2, 24.2],
    size: 1.6,
    minInFrame: 0.6,
    at: (t) => {
      const p = trainAt(t);
      return p ? [p.x, 0.5 + railH(p.d), p.z] : null;
    },
  },
  {id: 'web-roads', during: [26.0, 33.4], size: 6, at: () => [0, 0.3, 0]},
  {id: 'mosque', during: [35.0, 38.4], size: 2.4, tall: 4.6, at: () => [MOSQUE[0], 0.5, MOSQUE[1]]},
  {id: 'skywalk', during: [42.8, 44.2], size: 1.6, at: (_t, ctx) => [SKYWALK[0], (ctx.ground?.(SKYWALK[0], SKYWALK[1]) ?? 5) + 0.6, SKYWALK[1]]},
  {id: 'park-crowd', during: [45.8, 48.0], size: 1.6, at: () => [KWAN_PARK[0], 0.4, KWAN_PARK[1]]},
  // the callback: the hero's web comes back lit over the real rings and radials, the gilt pillar in its shrine at its centre
  {id: 'lit-web', role: 'callback', during: [48.6, 54.2], size: 4.0, at: () => [0, 0.2, 0]},
];
