// Pure position math for Mae Hong Son's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CALLBACK_AT, CALLBACK_S, CARAVAN, CHONG_KHAM, CHONG_KLANG, COVER_AT, COVER_FROM, COVER_S, KONG_MU, PEN, PEN_R, RUNWAY,
  SANGLONG, SWITCHBACK, TERMINAL,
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

// ------------------------------------------------------------------ the cover: the wild elephant (legend scale)
/** walks in from the south-east over 0-2.4 s, raises its trunk and trumpets at 1.5-2.6 s, sinks into the mist 2.6-3.7 s */
export const heroPose = (t: number) => {
  const run = smooth(t / 2.6);
  const x = lerp(COVER_FROM[0], COVER_AT[0], run);
  const z = lerp(COVER_FROM[1], COVER_AT[1], run);
  const trunk = smooth((t - 1.4) / 0.7) * (1 - smooth((t - 2.9) / 0.6));
  const step = Math.sin(t * 5.5) * (1 - smooth((t - 2.2) / 0.5));
  const ears = Math.sin(t * 3.1) * 0.5 + trunk * 0.5;
  // sinks over 2.6-3.7 s (≥ 1 s), gone before the camera closes in on the camp
  const k = 1 - smooth((t - 2.6) / 1.1);
  return {x, z, rot: Math.atan2(COVER_AT[0] - COVER_FROM[0], COVER_AT[1] - COVER_FROM[1]), trunk, step, ears, k};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ the camp (ราว 2374): wild elephants driven into the pen
export const WILD = 3;
export const TAME = 2;
/** the wild elephants come down the gully from the east and are driven into the pen; the tame ones flank them */
export const wildAt = (i: number, t: number) => {
  const k = beatK('camp', t);
  if (k < -0.1 || k > 1.12) return null;
  const u = smooth((k + 0.05 - i * 0.06) / 0.72);
  // up the gully from the south-east, toward the camera's side, so the drive stays in frame
  const from: P = [PEN[0] + 3.6 + i * 0.9, PEN[1] + 3.4 + i * 0.7];
  const to: P = [PEN[0] + (i - 1) * 0.9, PEN[1] + (i % 2 ? 0.5 : -0.4)];
  const x = lerp(from[0], to[0], u);
  const z = lerp(from[1], to[1], u);
  const moving = u < 0.99;
  return {x, z, rot: moving ? Math.atan2(to[0] - from[0], to[1] - from[1]) : Math.sin(t + i) * 0.6, moving, k};
};
export const tameAt = (i: number, t: number) => {
  const w = wildAt(i === 0 ? 0 : 2, t);
  if (!w) return null;
  const side = i === 0 ? -1.6 : 1.6;
  // they stop outside the pen's gate
  const x = Math.max(w.x + 1.8, PEN[0] + PEN_R + 0.9);
  return {x, z: w.z + side, rot: w.moving ? w.rot : -Math.PI / 2, moving: w.moving};
};
/** the gate of the pen closes once they are in */
export const gateK = (t: number) => smooth((beatK('camp', t) - 0.8) / 0.12);
export const penK = (Y: number) => smooth((Y - 1826.5) / 1.2) * (1 - smooth((Y - 1850) / 6));
export const ROPERS = 6;
export const roperAt = (i: number, t: number): P => {
  const a = (i / ROPERS) * Math.PI * 1.4 - 0.2;
  return [PEN[0] + Math.cos(a) * (PEN_R + 0.55) + Math.sin(t * 1.3 + i) * 0.05, PEN[1] + Math.sin(a) * (PEN_R + 0.55)];
};
export {PEN, PEN_R};

// ------------------------------------------------------------------ the Shan families come down the valley
const CARAVAN_L = lengthOf(CARAVAN);
export const WALKERS = 22;
export const OXEN = 5;
// the head walks the last ~22 units of the track (the valley floor north of the lake) through the beat
const caravanHead = (t: number) => CARAVAN_L - 24 + 22 * clamp01((beatK('shan', t) + 0.06) / 1.06);
export const walkerAt = (i: number, t: number) => {
  const k = beatK('shan', t);
  if (k < -0.08 || k > 1.1) return null;
  const d = caravanHead(t) - i * 0.62;
  if (d < 0) return null;
  const p = along(CARAVAN, d);
  const s = i % 2 ? 0.25 : -0.25;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};
export const oxAt = (i: number, t: number) => {
  const k = beatK('shan', t);
  if (k < -0.08 || k > 1.1) return null;
  const d = caravanHead(t) - 1.4 - i * 2.6;
  if (d < 0) return null;
  return along(CARAVAN, d);
};

// ------------------------------------------------------------------ the twin temples and the hill's chedis
/** Wat Chong Klang and Wat Chong Kham rise through the temples beat (counter 1865-1873.4) */
export const templeK = (j: number, Y: number) => smooth((Y - 1865.6 - j * 1.6) / 4.2);
/** the big chedi on Doi Kong Mu (2403 = 1860), inside the shan beat's run */
export const bigChediK = (Y: number) => smooth((Y - 1857.5) / 4.0);
/** the small chedi (2417 = 1874): the counter holds on 2417, so it is driven by the beat */
export const smallChediK = (t: number, Y: number) => (Y < 1873.9 ? 0 : Y > 1875 ? 1 : smooth((beatK('mueang', t) - 0.15) / 0.5));
export {KONG_MU};

// ------------------------------------------------------------------ the town (2417): the governor's elephant and the crowd
export const MU_PATH: P[] = [[-5.3, -9.0], [-4.83, -6.39], [-4.5, -2.0], [-3.0, -0.4]];
const MU_L = lengthOf(MU_PATH);
export const governorAt = (t: number) => {
  const k = beatK('mueang', t);
  if (k < -0.1 || k > 1.1) return null;
  return along(MU_PATH, MU_L * smooth((k + 0.05) / 0.85));
};
export const MU_CROWD = 24;
export const muCrowdAt = (i: number, t: number): P => {
  const j = i % 12;
  const side = i < 12 ? -1 : 1;
  const z = -7.6 + j * 0.55;
  // the main street's x at z (it runs from -4.83 at z -6.39 to -4.37 at z 0.16)
  const rx = -4.83 + ((z + 6.39) / 6.55) * 0.46;
  return [rx + side * 0.95 + Math.sin(t * 0.8 + i) * 0.03, z];
};

// ------------------------------------------------------------------ the airport (2482 field, 2490 first flights)
const RW_L = Math.hypot(RUNWAY[1][0] - RUNWAY[0][0], RUNWAY[1][1] - RUNWAY[0][1]);
const RW_DIR: P = [(RUNWAY[0][0] - RUNWAY[1][0]) / RW_L, (RUNWAY[0][1] - RUNWAY[1][1]) / RW_L];
/** the grass strip is cleared ราว 2482 inside the grow beat's run */
export const runwayK = (Y: number) => smooth((Y - 1939.2) / 5.5);
/** the first airliner lands from the east, rolls out and turns in to the terminal (the counter holds on 2490) */
export const planeAt = (t: number) => {
  const k = beatK('airport', t);
  if (k < -0.05 || k > 1.08) return null;
  // the approach: 16 units out past the east end, 4 up, down to the threshold at k 0.4 at a steady speed; then the
  // roll-out decelerates from that same speed to a stop 10.3 units down the runway at k 0.85 (no jump in speed)
  let d: number;
  let y = 0.35;
  if (k < 0.4) {
    const u = (k - 0.4) / 0.35;
    d = 16 * u;
    y = 0.35 + 3.8 * Math.pow(Math.min(1, -u), 1.4);
  } else {
    const u = Math.min(1, (k - 0.4) / 0.45);
    d = 20.6 * u - 10.3 * u * u;
  }
  const x = RUNWAY[1][0] + RW_DIR[0] * d;
  const z = RUNWAY[1][1] + RW_DIR[1] * d;
  return {x, y, z, rot: Math.atan2(RW_DIR[0], RW_DIR[1]), props: t};
};
/** where the camera follows the airliner: its position at beat progress k */
export const planeTrack = (k: number) => {
  const d = k < 0.4 ? 16 * ((k - 0.4) / 0.35) : 20.6 * Math.min(1, (k - 0.4) / 0.45) - 10.3 * Math.min(1, (k - 0.4) / 0.45) ** 2;
  return [RUNWAY[1][0] + RW_DIR[0] * d, RUNWAY[1][1] + RW_DIR[1] * d] as P;
};
export {RUNWAY, TERMINAL};

// ------------------------------------------------------------------ the mountain road: switchbacks up the ridge
export const SW_L = lengthOf(SWITCHBACK);
/** the road is cut up the ridge inside the road beat's run (counter 1948-2004) */
export const switchbackK = (Y: number) => smooth((Y - 1950) / 8);
export const TRUCKS = 5;
/** buses and trucks crawl up and down the bends */
export const truckAt = (i: number, t: number) => {
  const up = i % 2 === 0;
  const u = (t * 0.07 + i * 0.2) % 1;
  return {...along(SWITCHBACK, (up ? u : 1 - u) * SW_L), up};
};

// ------------------------------------------------------------------ ปอยส่างลอง: the novices on shoulders round the lake
const SL_L = lengthOf(SANGLONG);
export const SL_BOYS = 5;
export const SL_FOLK = 16;
export const slAt = (i: number, t: number, n: number, gap: number, lead: number) => {
  const k = beatK('sanglong', t);
  if (k < -0.08 || k > 1.1) return null;
  const d = 2.0 + (SL_L - 2.0) * smooth((k + 0.02) / 1.0) - lead - i * gap;
  if (d < 0) return null;
  void n;
  return along(SANGLONG, d);
};

// ------------------------------------------------------------------ the payoff: จองพารา lights, the temples lit, the callback
/** the lights come up through the payoff; the night is the engine's cycle and the finale */
export const paraK = (t: number) => smooth((beatK('chongpara', t) + 0.02) / 0.25) * (1 - smooth((t - 58.0) / 1.4));
/** the wild elephant comes back in the mist on the ridge behind the hill (≥ 1 s fades) */
export const callbackK = (t: number) => smooth((t - 50.4) / 1.2) * (1 - smooth((t - 57.6) / 1.4));
export {CALLBACK_AT, CALLBACK_S, CHONG_KHAM, CHONG_KLANG};

// ------------------------------------------------------------------ the mist (เมืองสามหมอก)
/** valley mist: thick at the cover, thin in the day beats, a sea of mist at the payoff and the landing (fades ≥ 1 s) */
export const mistK = (t: number) =>
  Math.max(0.85 * (1 - smooth((t - 3.0) / 1.6)), 0.25 * smooth((t - 25.5) / 1.5) * (1 - smooth((t - 33.0) / 1.2)), 0.45 * smooth((t - 54.2) / 2.0));

export const ACTORS: Actor[] = [
  {
    id: 'wild-elephant',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_S * 2.4,
    tall: COVER_S * 2.3,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, COVER_S * 1.1, h.z];
    },
  },
  {
    id: 'wild-elephants',
    during: [3.6, 8.4],
    size: 1.6,
    minInFrame: 0.8,
    at: (t) => {
      const p = wildAt(1, t);
      return p ? [p.x, 0.9, p.z] : null;
    },
  },
  {
    id: 'caravan',
    during: [9.4, 14.2],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = walkerAt(2, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'temples', during: [15.0, 20.0], size: 1.6, tall: 2.4, at: () => [-0.1, 0.9, 2.65]},
  {
    id: 'governor',
    during: [20.8, 24.6],
    size: 1.4,
    at: (t) => {
      const p = governorAt(t);
      return p ? [p.x, 0.9, p.z] : null;
    },
  },
  {id: 'small-chedi', during: [21.6, 24.8], size: 1.3, tall: 1.4, at: () => [KONG_MU[0] + 0.9, 5.6, KONG_MU[1]]},
  {id: 'sprawl', during: [26.0, 33.4], size: 10, at: () => [2, 0.5, 2]},
  {
    id: 'airliner',
    during: [34.0, 38.4],
    size: 1.8,
    minInFrame: 0.7,
    at: (t) => {
      const p = planeAt(t);
      return p ? [p.x, p.y, p.z] : null;
    },
  },
  {
    id: 'truck',
    during: [39.4, 43.8],
    size: 0.8,
    // whichever truck is nearest the ridge's middle bends, where the camera looks
    at: (t) => {
      let best = truckAt(0, t);
      for (let i = 1; i < TRUCKS; i++) {
        const p = truckAt(i, t);
        if (Math.hypot(p.x - 22, p.z + 25) < Math.hypot(best.x - 22, best.z + 25)) best = p;
      }
      return [best.x, 2.5, best.z];
    },
  },
  {
    id: 'sanglong',
    during: [44.6, 48.8],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = slAt(2, t, SL_BOYS, 1.6, 0.8);
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  {id: 'para-lights', during: [49.6, 54.2], size: 2.0, at: () => [-0.1, 1.0, 2.6]},
  {
    id: 'elephant-callback',
    role: 'callback',
    during: [51.0, 54.2],
    size: CALLBACK_S * 2.4,
    tall: CALLBACK_S * 2.3,
    at: () => [CALLBACK_AT[0], CALLBACK_S * 1.1, CALLBACK_AT[1]],
  },
];
