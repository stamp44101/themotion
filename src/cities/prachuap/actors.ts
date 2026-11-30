// Pure position math for Prachuap's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  BEACH_LINE, CHONG_KRACHOK, FISH_PIER, HANGARS, RAIL, RUNWAY, SCOPE_AT, SCOPE_S, SEAT, STATION, STEAMER, SUN_AT, TRANSPORTS,
  WAKO, WAKO_BEACH, inSea,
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
/** distance along pts of the point on it nearest p */
export const atAlong = (pts: P[], p: P) => {
  let best = 0;
  let bd = Infinity;
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    const u = clamp01(((p[0] - ax) * (bx - ax) + (p[1] - az) * (bz - az)) / (len * len));
    const d = Math.hypot(ax + (bx - ax) * u - p[0], az + (bz - az) * u - p[1]);
    if (d < bd) {
      bd = d;
      best = acc + u * len;
    }
    acc += len;
  }
  return best;
};

// ------------------------------------------------------------------ the cover: the telescope and the sun over the bay
/** the telescope stands through the cover and folds away as the camera leaves for หว้ากอ (gone by 4.2 s) */
export const scopeK = (t: number) => 1 - smooth((t - 3.4) / 0.8);
const SCOPE_H = SCOPE_S * 0.46;
/** the tube's yaw (about y, 0 = along +x) and its final pitch, from the mount to the sun */
export const SCOPE_YAW = Math.atan2(-(SUN_AT[2] - SCOPE_AT[1]), SUN_AT[0] - SCOPE_AT[0]);
export const SCOPE_PITCH = Math.atan2(SUN_AT[1] - SCOPE_H, Math.hypot(SUN_AT[0] - SCOPE_AT[0], SUN_AT[2] - SCOPE_AT[1]));
/** 0..1 the moon across the sun in the cover (1 = total) */
export const coverMoonK = (t: number) => 0.45 + 0.55 * smooth(t / 2.4);

// ------------------------------------------------------------------ the eclipse at หว้ากอ (2411)
/** the camp (the royal pavilion, the French party's tents and instruments) stands for the eclipse only */
/** the camp stands for the eclipse only, and is gone once the camera has left หว้ากอ (t 11.5): it never vanishes in frame
 *  while the counter runs through 2412-2430 (a [local] render caught the camp and its umbra dropping out at 9.47 s) */
export const campK = (Y: number, t: number) => (Y >= 1867.5 && (Y < 1870 || t < 11.5) && Y < 1900 ? 1 : 0);
/** the King's boat: rowed from the steamer to the beach in the first half of the beat */
const BOAT_PATH: P[] = [[STEAMER[0] + 0.8, STEAMER[1] - 0.6], [-24.5, 52.4], [WAKO_BEACH[0] + 0.3, WAKO_BEACH[1] + 0.9]];
const BOAT_L = lengthOf(BOAT_PATH);
export const royalBoatAt = (t: number) => {
  const k = beatK('eclipse', t);
  if (k < -0.1 || k > 1.05) return null;
  return along(BOAT_PATH, smooth((k + 0.1) / 0.5) * BOAT_L);
};
/** the King's party walks from the beach up to the pavilion */
const PARTY_PATH: P[] = [[WAKO_BEACH[0] + 0.1, WAKO_BEACH[1] + 0.3], [WAKO_BEACH[0] - 0.6, WAKO_BEACH[1] - 0.4], [WAKO[0] + 0.6, WAKO[1] + 0.2]];
const PARTY_L = lengthOf(PARTY_PATH);
export const PARTY = 8;
export const partyAt = (i: number, t: number) => {
  const k = beatK('eclipse', t);
  if (k < 0.32 || k > 1.05) return null;
  const d = smooth((k - 0.34) / 0.36) * PARTY_L - i * 0.28;
  if (d < -0.1) return null;
  const p = along(PARTY_PATH, Math.max(0, d));
  return {x: p.x + (i % 2 ? 0.14 : -0.14), z: p.z, rot: p.rot};
};
/** the moon's shadow (the umbra) sweeping over the camp at totality: the close shots look down at 40 degrees and see no
 *  sky, so the eclipse shows as the light going (the sun stays out of frame; the cover shows it). 0..1 dark, eased in
 *  over ~1.6 s and out after the beat so the light never snaps */
export const umbraK = (t: number) => smooth((beatK('eclipse', t) - 0.6) / 0.25) * (1 - smooth((t - STORY.at('eclipse')[1] + 0.5) / 1.0));
/** the umbra's centre slides in from the west as it darkens */
export const umbraAt = (t: number): P => [WAKO[0] - 6 * (1 - smooth((beatK('eclipse', t) - 0.55) / 0.35)), WAKO[1] + 0.6];

// ------------------------------------------------------------------ the move to อ่าวเกาะหลัก (2441)
/** boats sail in from the bay to the beach in front of the town and are drawn up */
export const KOLAK_BOATS: P[][] = [
  [[10.0, 2.6], [7.4, 2.2], [5.0, 1.8]],
  [[9.6, -1.6], [7.2, -1.0], [4.9, -0.5]],
  [[8.0, 4.0], [6.4, 3.6], [5.0, 3.2]],
];
export const kolakBoatAt = (i: number, t: number) => {
  const k = beatK('kolak', t);
  if (k < -0.1 || k > 1.1) return null;
  const path = KOLAK_BOATS[i];
  return along(path, smooth((k + 0.05 - i * 0.08) / 0.5) * lengthOf(path));
};
/** porters carry loads up from the boats to the seat */
export const PORTERS = 9;
export const porterAt = (i: number, t: number) => {
  const k = beatK('kolak', t);
  if (k < 0.45 || k > 1.05) return null;
  const b = KOLAK_BOATS[i % 3][2];
  const u = ((k - 0.45) * 2.2 + i * 0.13) % 1;
  // from the waterline in front of each moored boat (they lie ~2 units out) up to the seat
  return {x: lerp(3.0, SEAT[0] + 0.6, u), z: lerp(b[1], SEAT[1] + (i % 3) * 0.3 - 0.3, u), rot: -Math.PI / 2};
};
/** the seat (ที่ว่าการ) rises in the second half of the beat */
export const seatK = (t: number, Y: number) => (Y > 1899 ? 1 : Y < 1880 ? 0 : smooth((beatK('kolak', t) - 0.3) / 0.35));
/** the first houses along the beach go up behind it */
export const FIRST_HOUSES: P[] = [[1.3, -0.5], [0.0, 3.4], [1.2, 3.9], [0.2, 5.2], [1.4, 6.4], [0.6, 8.0], [1.6, 9.6], [0.4, 10.8]];
export const firstHouseK = (j: number, t: number, Y: number) => (Y > 1899 ? 1 : Y < 1880 ? 0 : smooth((beatK('kolak', t) - 0.4 - j * 0.05) / 0.2));

// ------------------------------------------------------------------ the railway (2457)
const RAIL_L = lengthOf(RAIL);
export const STATION_D = atAlong(RAIL, STATION);
/** how much of the line is laid: down from the north edge to the station in the rail beat (a terminus); the line on south
 *  past the base is laid at the start of the manao beat (it ran on to บ้านกรูด in Dec 2458, inside the counter's jump) */
export const railLaidTo = (t: number, Y: number) => {
  if (Y < 1913) return 0;
  const north = Y > 1915 ? STATION_D : smooth((beatK('rail', t) + 0.05) / 0.4) * STATION_D;
  if (Y < 1940) return north;
  const south = Y > 1942 ? 1 : smooth(beatK('manao', t) / 0.14);
  return STATION_D + south * (RAIL_L - STATION_D);
};
export const stationK = (t: number, Y: number) => (Y > 1915 ? 1 : smooth((beatK('rail', t) - 0.15) / 0.25));
/** the first train: in from the north edge once the line is laid, pulls in and parks at the platform */
export const firstTrainAt = (t: number) => {
  const k = beatK('rail', t);
  if (k < 0.42 || k > 1.02) return null;
  return along(RAIL, smooth((k - 0.42) / 0.4) * (STATION_D - 0.6));
};
/** a train down the whole line in the grow beat (for motion in the wide shot) */
export const growTrainAt = (t: number) => {
  const k = beatK('grow', t);
  if (k < 0 || k > 1) return null;
  return along(RAIL, k * RAIL_L);
};
export const TRAIN_CARS = 5;
/** the cars behind a locomotive at distance d */
export const carAt = (d: number, j: number) => along(RAIL, Math.max(0, d - (j + 1) * 1.15));

// ------------------------------------------------------------------ อ่าวมะนาว (2484): the landing and the airmen
export const airfieldK = (Y: number) => smooth((Y - 1936) / 2);
/** the landing craft: from the transports to the beach in the first half, then held at the waterline */
export const BARGES = 4;
/** where each landing craft grounds, ~0.9 unit off the waterline */
const BARGE_ENDS: P[] = [[5.6, 34.0], [7.4, 32.6], [9.2, 31.6], [11.0, 30.9]];
export const bargePath = (i: number): P[] => {
  const t0 = TRANSPORTS[i % TRANSPORTS.length];
  const s: P = [t0[0] + (i - 1.5) * 0.9, t0[1] - 0.8];
  const end = BARGE_ENDS[i];
  return [s, [lerp(s[0], end[0], 0.5), lerp(s[1], end[1], 0.5) + 0.4], end];
};
export const bargeAt = (i: number, t: number) => {
  const k = beatK('manao', t);
  if (k < -0.1 || k > 1.1) return null;
  const p = bargePath(i);
  return along(p, smooth((k + 0.1 - i * 0.1) / 0.45) * lengthOf(p));
};
/** the soldiers come up off the barges and stand in a line on the beach */
export const SOLDIERS = 16;
export const soldierAt = (i: number, t: number): P | null => {
  const k = beatK('manao', t);
  if (k < 0.42 || k > 1.05) return null;
  const j = i % BARGES;
  const b = bargePath(j)[2];
  const u = smooth((k - 0.42 - (i % 4) * 0.03) / 0.3);
  const v = i / (SOLDIERS - 1);
  const [[l0x, l0z], [l1x, l1z]] = BEACH_LINE;
  const line: P = [lerp(l0x, l1x, v), lerp(l0z, l1z, v)];
  return [lerp(b[0], line[0], u), lerp(b[1] - 1.0, line[1], u)];
};
/** the airmen of กองบินน้อยที่ 5 stand to in a line south of the runway, facing the beach */
export const AIRMEN = 12;
export const airmanAt = (i: number, t: number): P | null => {
  const k = beatK('manao', t);
  if (k < 0.05 || k > 1.05) return null;
  const u = smooth((k - 0.05) / 0.3);
  const home: P = [HANGARS[0] - 1.0 + (i % 4) * 0.4, HANGARS[1] - 1.2];
  const v = i / (AIRMEN - 1);
  const [[l0x, l0z], [l1x, l1z]] = BEACH_LINE;
  const line: P = [lerp(l0x, l1x, v) - 0.3, lerp(l0z, l1z, v) - 1.8];
  return [lerp(home[0], line[0], u), lerp(home[1], line[1], u)];
};
/** the Hawk III that got away: it runs down the runway and climbs out over the bay */
export const planeAt = (t: number) => {
  const k = beatK('manao', t);
  if (k < 0.45 || k > 1.0) return null;
  const [[ax, az], [bx, bz]] = RUNWAY;
  const u = (k - 0.45) / 0.55;
  const run = smooth(u / 0.6);
  const climb = smooth((u - 0.45) / 0.55);
  // down the runway from its west half toward the east, then up and round to the south over the bay
  const x = lerp(lerp(ax, bx, 0.25), lerp(ax, bx, 0.62), run) + climb * 2.0;
  const z = lerp(lerp(az, bz, 0.25), lerp(az, bz, 0.62), run) + climb * 6.0;
  const rot = lerp(Math.atan2(bx - ax, bz - az), 0.25, climb);
  return {x, y: 0.3 + climb * 3.2, z, rot, climb};
};
export const PARKED: P[] = [[HANGARS[0] - 2.6, HANGARS[1] - 0.2], [HANGARS[0] - 4.0, HANGARS[1]], [HANGARS[0] - 5.4, HANGARS[1] + 0.2]];

// ------------------------------------------------------------------ the relics on เขาช่องกระจก (2501)
/** the stair up the hill's south-west face, from its foot by the town to the crown */
export const STAIR: P[] = [[0.0, -2.6], [0.5, -3.3], [0.3, -3.9], [0.9, -4.3], [1.3, -4.7], [CHONG_KRACHOK[0], CHONG_KRACHOK[1]]];
const STAIR_L = lengthOf(STAIR);
export const chediK = (t: number, Y: number) => (Y > 1959 ? 1 : smooth(beatK('relics', t) / 0.22));
export const MONKS = 12;
/** the procession up the stair with the relic urn on a palanquin (index 0) */
export const climberAt = (i: number, t: number) => {
  const k = beatK('relics', t);
  if (k < 0.12 || k > 1.05) return null;
  const d = smooth((k - 0.14) / 0.6) * (STAIR_L - 0.4) - i * 0.32;
  if (d < -0.05) return null;
  return along(STAIR, Math.max(0, d));
};
/** the relic's glow once it is in the chedi */
export const relicGlow = (t: number, Y: number) => (Y > 1959 ? 0 : smooth((beatK('relics', t) - 0.78) / 0.1) * (1 - smooth((beatK('relics', t) - 1.0) / 0.1)));

// ------------------------------------------------------------------ the payoff: Science Day at หว้ากอ
export const parkK = (Y: number) => smooth((Y - 2005) / 3);
export const fairK = (t: number, Y: number) => (Y < 2016 ? 0 : smooth((beatK('science', t) + 0.15) / 0.2));
/** the cover's telescope on the shore again: it is wheeled up and aimed (the callback) */
export const BACK_AT: P = [WAKO[0] + 0.6, WAKO[1] - 1.4];
export const BACK_S = 4.2;
export const backK = (t: number, Y: number) => (Y < 2016 ? 0 : smooth((beatK('science', t) - 0.05) / 0.2));
export const VISITORS = 22;
export const visitorAt = (i: number, t: number): P => {
  const a = (i / VISITORS) * Math.PI * 2 + Math.sin(t * 0.3 + i) * 0.15;
  const r = 1.6 + (i % 3) * 0.35;
  return [BACK_AT[0] + Math.cos(a) * r, BACK_AT[1] + 0.4 + Math.sin(a) * r * 0.7];
};
/** the fishing boats on the bay in the grow beat and after */
export const FISH_BOATS = 5;
export const fishBoatAt = (i: number, t: number) => {
  const a = t * 0.05 + i * 1.3;
  const x = FISH_PIER[0] + 6 + i * 2.6 + Math.sin(a) * 2.0;
  const z = FISH_PIER[1] - 6 + i * 3.2 + Math.cos(a) * 2.0;
  return inSea(x, z) ? {x, z, rot: a + Math.PI / 2} : null;
};

export const ACTORS: Actor[] = [
  {id: 'telescope', role: 'hero', during: [0, 3.0], size: SCOPE_S * 0.35, at: () => [SCOPE_AT[0] + 4, SCOPE_S * 0.35, SCOPE_AT[1] - 2]},
  {
    id: 'royal-boat',
    during: [3.6, 6.4],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = royalBoatAt(t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'party',
    during: [6.4, 9.2],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = partyAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  ...KOLAK_BOATS.map((_, i): Actor => ({
    id: `kolak-boat${i}`,
    during: [10.0, 12.6],
    size: 0.8,
    minInFrame: 0.5,
    at: (t) => {
      const p = kolakBoatAt(i, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  })),
  {id: 'seat', during: [12.4, 15.0], size: 0.8, at: (t, c) => (seatK(t, c.Y) > 0.05 ? [SEAT[0], 0.5, SEAT[1]] : null)},
  {
    id: 'porters',
    during: [12.6, 15.4],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = porterAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'railhead',
    during: [16.2, 18.8],
    size: 1.0,
    minInFrame: 0.6,
    at: (t, c) => {
      const d = railLaidTo(t, c.Y);
      if (d < 0.5 || d >= STATION_D - 0.01) return null;
      const p = along(RAIL, d);
      return [p.x, 0.3, p.z];
    },
  },
  {
    id: 'first-train',
    during: [18.8, 21.6],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = firstTrainAt(t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {
    id: 'barge0',
    during: [22.8, 25.4],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = bargeAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'hawk',
    during: [25.4, 27.6],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const p = planeAt(t);
      return p ? [p.x, p.y, p.z] : null;
    },
  },
  {
    id: 'climbers',
    during: [30.4, 33.8],
    size: 0.8,
    minInFrame: 0.6,
    at: (t, c) => {
      const p = climberAt(0, t);
      return p ? [p.x, (c.ground ? c.ground(p.x, p.z) : 0.6) + 0.3, p.z] : null;
    },
  },
  // the grow shot: the town fills the strip along the bay and spreads west (the sprawl, registered as what is being built)
  {id: 'sprawl', during: [36.2, 43.0], size: 12, at: () => [-4, 0.5, 6]},
  {id: 'scope-back', role: 'callback', during: [45.0, 54.0], size: 1.6, at: () => [BACK_AT[0], 1.6, BACK_AT[1]]},
  {id: 'visitors', during: [45.0, 54.0], size: 2.0, at: () => [BACK_AT[0], 0.5, BACK_AT[1] + 0.4]},
];
