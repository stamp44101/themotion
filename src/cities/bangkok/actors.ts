// Pure position math for Bangkok's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  ANANTA, ANCHORAGE, BAIYOKE, MAHANAKHON, BTS_SIL, BTS_SUK, COVER_AT, COVER_S, CROSS_LANE, HUA_LAMPHONG, MEMORIAL, PILLAR, PROCESSION_LANE, RAIL,
  RD_NOK, RIVER, ROP_KRUNG, SIAM, WAT_ARUN,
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
const reverse = (pts: P[]) => [...pts].reverse();

// ------------------------------------------------------------------ the cover: the golden swan barge (legend scale)
/** rows north up the river off the palace over 0-3 s (the oars sweep); shrinks into the river 2.5-3.6 s (>= 1 s) */
export const heroPose = (t: number) => {
  const run = smooth(t / 3.4);
  const z = COVER_AT[1] + 1.2 - run * 2.6;
  const k = 1 - smooth((t - 2.5) / 1.1);
  const oar = t * 1.15;
  return {x: COVER_AT[0], z, k, oar};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ found (2325): the barges cross; the pillar goes up
export const CROSS_BARGES = 5;
const CROSS_L = lengthOf(CROSS_LANE);
export const crossBargeAt = (i: number, t: number) => {
  const k = beatK('found', t);
  if (k < -0.1 || k > 1.15) return null;
  const u = (k + 0.1 - i * 0.1) / 0.5;
  if (u < 0) return null;
  const p = along(CROSS_LANE, smooth(Math.min(1, u)) * (CROSS_L - i * 0.55));
  // the barges lie side by side at the landing once in
  return {...p, x: p.x + (u >= 1 ? 0 : 0), landed: u >= 1};
};
/** the pillar is raised on its ground at dawn; the court and Brahmins stand round it */
export const pillarK = (t: number, Y: number) => (Y < 1781.9 ? 0 : Y > 1783 ? 1 : smooth((beatK('found', t) - 0.42) / 0.38));
export const COURT = 18;
export const courtAt = (i: number, t: number): P & {length: 2} => {
  const k = beatK('found', t);
  // strung out in an arc round the pillar, open on the camera's side (east-south-east) so nobody stands in front of it
  const a = ((76 + (i / (COURT - 1)) * 260) * Math.PI) / 180;
  const r = 1.25 + (i % 2) * 0.35;
  // they walk up from the landing to the pillar ground over the first half of the beat
  const u = smooth((k - 0.15 - (i % 6) * 0.03) / 0.35);
  const from: P = [-4.4, 1.0];
  const to: P = [PILLAR[0] + Math.cos(a) * r, PILLAR[1] + Math.sin(a) * r];
  return [lerp(from[0], to[0], u), lerp(from[1], to[1], u)] as P & {length: 2};
};
export const courtMoving = (i: number, t: number) => {
  const k = beatK('found', t) - 0.15 - (i % 6) * 0.03;
  return k > 0 && k < 0.35;
};

// ------------------------------------------------------------------ build (ราว 2325-2328): the moat, the walls, the forts
const ROP_L = lengthOf(ROP_KRUNG);
/** the moat is dug from the river at Bang Lamphu round to the south mouth (2326) */
export const moatK = (Y: number) => clamp01((Y - 1784.4) / 5.2);
export const moatHead = (Y: number) => along(ROP_KRUNG, moatK(Y) * ROP_L);
export const wallK = (Y: number) => smooth((Y - 1785.4) / 2.2);
export const fortK = (Y: number) => smooth((Y - 1786.0) / 2.0);
/** the walls come down under Rama V (the forts Phra Sumen and Mahakan and short reaches by them stay) */
export const wallGone = (Y: number) => smooth((Y - 1899) / 12);
export const palaceK = (Y: number) => smooth((Y - 1782.6) / 3.0);
export const kaewK = (Y: number) => smooth((Y - 1783.1) / 2.8);
export const phoK = (Y: number) => 0.45 + 0.55 * smooth((Y - 1787.5) / 2.5);
export const DIGGERS = 16;
/** the diggers stand in a string along the bank just behind the moat's head */
export const diggerAt = (i: number, Y: number) => {
  const k = moatK(Y);
  if (k <= 0.01 || k >= 0.995) return null;
  const d = k * ROP_L - 0.4 - i * 0.55;
  if (d < 0) return null;
  const p = along(ROP_KRUNG, d);
  const s = i % 2 ? 0.55 : -0.55;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};

// ------------------------------------------------------------------ trade: junks in from the south to Sampheng
const UP_LANE: P[] = reverse(RIVER.slice(14, 26));
const UP_L = lengthOf(UP_LANE);
export const JUNKS = 7;
/** the junks come up the river in a string and drop anchor off Sampheng; anchored ones ride at the bank */
export const junkAt = (i: number, t: number, Y: number) => {
  if (Y < 1785 || Y > 1870) return null;
  const k = beatK('trade', t);
  const goal = UP_L - 10.5 - i * 1.4;
  // before the beat they lie at anchor; in the beat a string comes in
  const u = i < 3 ? 1 : clamp01((k + 0.25 - (i - 3) * 0.18) / 0.62);
  const d = lerp(goal - 16, goal, smooth(u));
  if (d < 0) return null;
  const p = along(UP_LANE, d);
  const side = 0.72 * (i % 2 ? 1 : -1);
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, sailing: u < 1};
};
export {ANCHORAGE};

// ------------------------------------------------------------------ arun: the prang rises (from ราว 2385, done ราว 2394)
/** the old Ayutthaya-era prang (~16 m) stands from the start; Rama III's builds round it to 82 m */
export const prangK = (Y: number) => 0.22 + 0.78 * smooth((Y - 1838) / 13);
export const scaffoldK = (Y: number) => smooth((Y - 1838.5) / 1.5) * (1 - smooth((Y - 1850.5) / 1.5));
export const goldenMountK = (Y: number) => smooth((Y - 1861) / 4);
export {WAT_ARUN};

// ------------------------------------------------------------------ rail (2439): the first train north from Hua Lamphong
/** the track is laid in before the hold (it runs across the jump, so it is drawn on the beat) */
export const trackK = (t: number, Y: number) => (Y < 1895.9 ? 0 : Y > 1897 ? 1 : smooth((beatK('rail', t) + 0.15) / 0.3));
export const stationK = (t: number, Y: number) => trackK(t, Y);
/** the domed station hall (2459) */
export const hallK = (Y: number) => smooth((Y - 1913.5) / 2.5);
export const trainAt = (t: number) => {
  const k = beatK('rail', t);
  if (k < 0.08 || k > 1.1) return null;
  const d = smooth((k - 0.08) / 0.95) * 9.5;
  // the line runs north from the platform: the engine leads
  return {...along(RAIL, d + 1.6), tail: along(RAIL, d), k};
};
export {HUA_LAMPHONG};

// ------------------------------------------------------------------ rama5 (2442-2458): Ratchadamnoen and the throne hall
const NOK_L = lengthOf(RD_NOK);
/** the royal carriage and its escort ride up Ratchadamnoen Nok to the throne hall */
export const ESCORT = 10;
export const carriageAt = (i: number, t: number) => {
  const k = beatK('rama5', t);
  if (k < -0.05 || k > 1.08) return null;
  const head = lerp(0.4, NOK_L - 1.0, smooth((k + 0.05) / 1.0));
  const d = head - i * 0.42;
  if (d < 0) return null;
  const p = along(RD_NOK, d);
  const s = i === 0 ? 0 : i % 2 ? 0.16 : -0.16;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};
export const anantaK = (Y: number) => smooth((Y - 1907.6) / 5.0);
export const ratchadamnoenK = (Y: number) => smooth((Y - 1899) / 2);
export {ANANTA};

// ------------------------------------------------------------------ bridge (6 Apr 2475): the bascule lifts at the opening
/** the bridge stands from the beat's start (built 2472-2475, inside the counter's jump: drawn up as the beat opens) */
export const memorialK = (t: number, Y: number) => (Y < 1931.9 ? 0 : Y > 1933 ? 1 : smooth((beatK('bridge', t) + 0.35) / 0.4));
/** the two leaves lift in the middle of the beat and come down at its end */
export const bascule = (t: number, Y: number) => (Y < 1931.9 || Y > 1933 ? 0 : smooth((beatK('bridge', t) - 0.25) / 0.25) * (1 - smooth((beatK('bridge', t) - 0.82) / 0.16)));
export const CROWD = 26;
export const crowdAt = (i: number): P => {
  const [a, b] = MEMORIAL;
  const side = i % 2 ? 1 : -1;
  const u = (Math.floor(i / 2) / (CROWD / 2)) * 0.32 + (side > 0 ? 0 : 0.68);
  const x = lerp(a[0], b[0], u);
  const z = lerp(a[1], b[1], u);
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const l = Math.hypot(dx, dz);
  const o = ((i % 4) - 1.5) * 0.12;
  return [x + (-dz / l) * o, z + (dx / l) * o];
};
/** a launch and a rice barge go up through the open span */
export const throughBoatAt = (i: number, t: number) => {
  const k = beatK('bridge', t);
  const u = (k - 0.42 - i * 0.12) / 0.4;
  if (u < -0.2 || u > 1.2) return null;
  const lane = reverse(RIVER.slice(13, 19));
  const L = lengthOf(lane);
  const mid = 7.2;
  return along(lane, mid - 3.4 + u * 6.8 + (L - L));
};

// ------------------------------------------------------------------ bts (5 Dec 2542): the skytrain crosses Siam
const SUK_L = lengthOf(BTS_SUK);
const SIL_L = lengthOf(BTS_SIL);
/** the viaduct goes up through the last years of the grow beat (built 2537-2542) */
export const viaductK = (Y: number) => smooth((Y - 1994.5) / 4);
export const skytrainAt = (line: 0 | 1, t: number) => {
  const pts = line === 0 ? BTS_SUK : BTS_SIL;
  const L = line === 0 ? SUK_L : SIL_L;
  const k = beatK('bts', t);
  if (t < STORY.at('bts')[0] + 0.3) return null;
  // after the opening the trains keep running (a slow loop), so later shots see the line alive
  const d = line === 0 ? ((lengthOf(BTS_SUK.slice(0, 9)) - 7) + (t - STORY.at('bts')[0] - 0.3) * 2.6) % L : (2 + (t - STORY.at('bts')[0]) * 2.2) % L;
  void k;
  return along(pts, d);
};
export {SIAM};

// ------------------------------------------------------------------ the payoff: the royal barge procession
const PRO_L = lengthOf(PROCESSION_LANE);
export const PROCESSION = 11;
/** index 0 is the Suphannahong (the callback); escorts ahead and behind in a single file down the river's middle */
export const processionAt = (i: number, t: number) => {
  const k = beatK('payoff', t);
  if (k < -0.08 || k > 1.25) return null;
  const head = lerp(13.6, PRO_L + 0.2, (k + 0.08) / 1.1);
  const order = i === 0 ? 4 : i <= 4 ? i - 1 : i;
  const d = head - order * 1.45;
  if (d < 0 || d > PRO_L) return null;
  return along(PROCESSION_LANE, d);
};
export const PROCESSION_S = 1.0;

// ------------------------------------------------------------------ the city at night
export const nightLightK = (Y: number) => smooth((Y - 1985) / 10);

export const ACTORS: Actor[] = [
  {
    id: 'suphannahong',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_S * 1.25,
    tall: COVER_S * 0.85,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, COVER_S * 0.35, h.z];
    },
  },
  {
    id: 'crossing-barges',
    during: [4.4, 5.6],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = crossBargeAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'city-pillar', during: [6.0, 7.8], size: 1.0, tall: 1.25, at: () => [PILLAR[0], 0.6, PILLAR[1]]},
  {
    id: 'moat-diggers',
    during: [11.7, 12.8],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const h = moatHead(STORY.yearAt(t));
      return [h.x, 0.3, h.z];
    },
  },
  {id: 'grand-palace', during: [8.4, 9.9], size: 3.0, tall: 2.4, at: () => [-2.6, 0.6, 3.0]},
  {
    id: 'junks',
    during: [14.4, 17.2],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = junkAt(4, t, STORY.yearAt(t));
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  {id: 'prang', during: [18.4, 22.2], size: 2.2, tall: 3.4, at: () => [WAT_ARUN[0], 1.2, WAT_ARUN[1]]},
  {
    id: 'first-train',
    during: [23.6, 26.8],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = trainAt(t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'royal-carriage',
    during: [27.8, 30.4],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = carriageAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {id: 'throne-hall', during: [30.9, 31.6], size: 3.4, tall: 2.3, at: () => [ANANTA[0], 1.0, ANANTA[1]]},
  {id: 'bascule', during: [33.0, 35.6], size: 1.6, tall: 1.4, at: () => [(MEMORIAL[0][0] + MEMORIAL[1][0]) / 2, 0.8, (MEMORIAL[0][1] + MEMORIAL[1][1]) / 2]},
  {id: 'skyline', during: [37.6, 43.6], size: 10, tall: 4, at: () => [34, 1, 14]},
  {
    id: 'skytrain',
    during: [44.8, 47.8],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = skytrainAt(0, t);
      return p ? [p.x, 1.1, p.z] : null;
    },
  },
  {id: 'prang-finale', during: [58.5, 59.6], size: 2.2, tall: 3.5, at: () => [WAT_ARUN[0], 1.0, WAT_ARUN[1]]},
  {id: 'mahanakhon-2569', during: [54.8, 56.2], size: 1.0, tall: 6.4, at: () => [MAHANAKHON[0], 0.5, MAHANAKHON[1]]},
  {id: 'baiyoke-2569', during: [54.8, 56.2], size: 1.45, tall: 3.3, at: () => [BAIYOKE[0], 3.5, BAIYOKE[1]]},
  {
    id: 'suphannahong-callback',
    role: 'callback',
    during: [49.9, 53.4],
    size: 1.4,
    tall: 1.0,
    at: (t) => {
      const p = processionAt(0, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
];
