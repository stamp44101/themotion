// Pure position math for Tak's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  BAN_CHIN, COVER_AT, COVER_FROM, COVER_S, DUEL_AT, FEST_BANK, KRATHONG_LANE, LANDING, MARCH, MOVE_BANK, MOVE_LANE, RAFT_LANE,
  SHRINE,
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

// ------------------------------------------------------------------ the cover: the gilt horseman (legend scale)
/** gallops in from the east over 0-2.2 s, reining in; rears 2.2-3.0 s with the sword up; sinks away 3.3-4.3 s */
export const heroPose = (t: number) => {
  const run = smooth(t / 2.3);
  const x = lerp(COVER_FROM[0], COVER_AT[0], run);
  const z = lerp(COVER_FROM[1], COVER_AT[1], run);
  const rear = smooth((t - 2.0) / 0.7) * (1 - smooth((t - 3.1) / 0.6));
  const sword = smooth((t - 1.6) / 0.8);
  // the gait slows as it reins in; legs still while it rears
  const step = Math.sin(t * 9.5) * (1 - run * 0.6) * (1 - rear);
  // sinks over 2.7-3.7 s (≥ 1 s), gone before the camera closes in on the duel (a 9.4 luma step at 3.8 s otherwise)
  const k = 1 - smooth((t - 2.7) / 1.0);
  return {x, z, rear, sword, step, k};
};
export {COVER_AT, COVER_S};

// ------------------------------------------------------------------ the duel (ราว 1800): two war elephants on the plain
export const DUEL_S = 0.7;
/** the two elephants' x along the charge (they meet at DUEL_AT), the glaive swing, and Khun Sam Chon's turn to flee */
export const duelAt = (t: number) => {
  const k = beatK('duel', t);
  const meet = smooth((k + 0.05) / 0.42);
  const gap = lerp(12.0, 3.0, meet) * DUEL_S;
  // after the clash Khun Sam Chon's elephant turns and goes back west
  const flee = smooth((k - 0.62) / 0.3);
  const swing = smooth((k - 0.25) / 0.15) * (1 - smooth((k - 0.5) / 0.15));
  return {
    siam: DUEL_AT[0] + gap / 2 - flee * 0.8,
    chot: DUEL_AT[0] - gap / 2 - flee * 4.5,
    turn: flee * Math.PI,
    swing,
    charging: k < 0.42,
    impact: STORY.at('duel')[0] + 0.42 * (STORY.at('duel')[1] - STORY.at('duel')[0]),
    k,
  };
};
export {DUEL_AT};

// ------------------------------------------------------------------ the march (ราว 2308): Phraya Tak's men go south
const MARCH_L = lengthOf(MARCH);
export const MARCHERS = 26;
/** the column's head: the rider; the men file behind him two abreast */
const marchHead = (t: number) => 16 + 18 * clamp01((beatK('march', t) + 0.05) / 1.1);
void MARCH_L;
export const marcherAt = (i: number, t: number) => {
  const k = beatK('march', t);
  if (k < -0.08 || k > 1.08) return null;
  const d = marchHead(t) - 1.6 - Math.floor(i / 2) * 0.55;
  if (d < 0) return null;
  const p = along(MARCH, d);
  const s = i % 2 ? 0.22 : -0.22;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};
export const leaderAt = (t: number) => {
  const k = beatK('march', t);
  if (k < -0.08 || k > 1.08) return null;
  return along(MARCH, marchHead(t));
};

// ------------------------------------------------------------------ the move to บ้านระแหง: boats down to the east bank
const MOVE_L = lengthOf(MOVE_LANE);
export const MOVE_BOATS = 5;
export const moveBoatAt = (i: number, t: number) => {
  const k = beatK('raheng', t);
  const u = (k - 0.22 - i * 0.08) / 0.48;
  if (u < 0 || k > 1.08) return null;
  return {...along(MOVE_LANE, smooth(Math.min(1, u)) * (MOVE_L - i * 0.35)), landed: u >= 1};
};
/** the families walk up from the bank to where the houses go up */
export const SETTLERS = 12;
export const settlerAt = (i: number, t: number) => {
  const k = beatK('raheng', t);
  const u = (k - 0.74 - (i % 4) * 0.04) / 0.3;
  if (u < 0 || k > 1.08) return null;
  const a = (i / SETTLERS) * 2.4 - 0.6;
  const dest: P = [MOVE_BANK[0] + 3.0 + Math.cos(a) * 2.0, MOVE_BANK[1] + Math.sin(a) * 2.6];
  const e = smooth(u);
  return {x: lerp(MOVE_BANK[0], dest[0], e), z: lerp(MOVE_BANK[1], dest[1], e), rot: Math.atan2(dest[0] - MOVE_BANK[0], dest[1] - MOVE_BANK[1]), moving: u < 1};
};
export {MOVE_BANK};

// ------------------------------------------------------------------ the teak rafts and the elephants at the landing
const RAFT_L = lengthOf(RAFT_LANE);
export const RAFTS = 6;
export const raftAt = (i: number, t: number) => {
  const k = beatK('teak', t);
  if (k < -0.1 || k > 1.1) return null;
  // they come down from the north in a string, ~4 units apart, at a drifting pace
  const d = 46 + (k + 0.1) * 12 - i * 3.8;
  if (d < 0 || d > RAFT_L) return null;
  return along(RAFT_LANE, d);
};
/** two working elephants roll logs from the yard down to the landing and back */
export const LOG_ELEPHANTS = 2;
export const logElephantAt = (i: number, t: number) => {
  const ph = (t * 0.22 + i * 0.5) % 1;
  const u = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const a: P = [LANDING[0] + 3.6, LANDING[1] - 2.2 + i * 0.8];
  const b: P = [LANDING[0] + 0.9, LANDING[1] - 1.1 + i * 0.5];
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), push: ph < 0.5};
};
/** the teak era runs from the first rafts to the end of the river trade (roads and the dam) */
export const teakK = (Y: number) => smooth((Y - 1858) / 6) * (1 - smooth((Y - 1955) / 8));
/** the wooden shophouses of Trok Ban Chin */
export const BAN_CHIN_HOUSES: P[] = Array.from({length: 4}, (_, j) => [BAN_CHIN[0] + 0.25, BAN_CHIN[1] - 1.0 + j * 0.8] as P).concat(
  Array.from({length: 4}, (_, j) => [BAN_CHIN[0] + 1.45, BAN_CHIN[1] - 1.0 + j * 0.8] as P),
);
/** the log yard on the bank north of ถนนท่าเรือ */
export const YARD: P = [LANDING[0] + 1.9, LANDING[1] - 1.9];
export const banChinK = (j: number, Y: number) => smooth((Y - 1866 - j * 3.2) / 5);

// ------------------------------------------------------------------ the dam: the arch wall, the reservoir, the power line
/** the wall rises through the dam beat (counter 1957-1963.6) */
export const crestK = (Y: number) => smooth((Y - 1957.8) / 5.2);
/** the reservoir fills behind it once the wall is up */
export const fillK = (Y: number) => smooth((Y - 1962.4) / 1.4);
/** the crane over the wall while it is building */
export const craneK = (Y: number) => smooth((Y - 1957.6) / 0.8) * (1 - smooth((Y - 1963.4) / 0.6));
/** the power line's towers go up across the valley at the opening (the counter holds on 2507: driven by the beat) */
export const powerK = (t: number, Y: number) => (Y < 1963.9 ? 0 : Y > 1965 ? 1 : smooth((beatK('damopen', t) - 0.15) / 0.6));
/** the spillway runs at the opening and in the rains after */
export const spillK = (t: number, Y: number) => (Y < 1963.9 ? 0 : Y > 1965 ? 0.5 : smooth((beatK('damopen', t) - 0.05) / 0.25));
/** the dam's crest lights at night */
export const DAM_TRUCKS = 3;

// ------------------------------------------------------------------ the krathong: lamps in a line down the Ping
const KR_L = lengthOf(KRATHONG_LANE);
export const LAMPS = 64;
/** each lamp is set down at the head of the lane and drifts down; a steady string, so the line is always full */
export const lampAt = (i: number, t: number) => {
  const t0 = STORY.at('krathong')[0];
  const d = (i * (KR_L / LAMPS) + Math.max(0, t - t0) * 0.8) % KR_L;
  const p = along(KRATHONG_LANE, d);
  const s = Math.sin(i * 2.3) * 0.35;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, fade: smooth(d / 1.2) * (1 - smooth((d - KR_L + 1.5) / 1.5))};
};
export const lampsK = (t: number) => smooth((beatK('krathong', t) + 0.02) / 0.12) * (1 - smooth((t - 57.6) / 1.4));
export const FEST_CROWD = 30;
export const festCrowdAt = (i: number, t: number): P => {
  const j = i % 15;
  const row = Math.floor(i / 15);
  return [FEST_BANK[0] - 1.0 + j * 0.25 + Math.sin(t * 0.5 + i) * 0.03, FEST_BANK[1] - 3.0 + j * 0.42 + row * 0.5 - j * 0.0];
};
/** the 200-year footbridge (สะพานสมโภชกรุงรัตนโกสินทร์ 200 ปี, 2525) */
export const footbridgeK = (Y: number) => smooth((Y - 1970) / 11);
/** the shrine (built 2490): the seated gilt statue on its plinth, the callback */
export const shrineK = (Y: number) => smooth((Y - 1946.4) / 1.4);
export const callbackK = (t: number, Y: number) => shrineK(Y) * (1 - smooth((t - 57.6) / 1.2));
export {SHRINE};

export const ACTORS: Actor[] = [
  {
    id: 'horseman',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_S * 0.9,
    tall: COVER_S * 1.6,
    at: (t) => {
      const h = heroPose(t);
      return [h.x, COVER_S * 1.0, h.z];
    },
  },
  {
    id: 'war-elephants',
    during: [3.6, 8.6],
    size: 2.4 * DUEL_S,
    tall: 3.6 * DUEL_S,
    minInFrame: 0.8,
    at: (t) => [duelAt(t).siam - 1.0, 1.4 * DUEL_S, DUEL_AT[1]],
  },
  {
    id: 'march',
    during: [9.4, 14.4],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = leaderAt(t);
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  {
    id: 'move-boats',
    during: [16.8, 19.6],
    size: 1.1,
    minInFrame: 0.7,
    at: (t) => {
      const p = moveBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'raft',
    during: [21.2, 26.4],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = raftAt(1, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {id: 'sprawl', during: [27.6, 35.0], size: 10, at: () => [6, 0.5, 14]},
  {id: 'dam-wall', during: [36.4, 40.0], size: 4.5, tall: 4.8, at: () => [-31.3, 0.5, -27.0]},
  {id: 'spillway', during: [40.6, 44.4], size: 3, at: () => [-30.6, 1.0, -25.8]},
  {
    id: 'lamps',
    during: [49.6, 53.2],
    size: 1.2,
    at: (t) => {
      const p = lampAt(LAMPS / 2, t);
      return p ? [p.x, 0.15, p.z] : null;
    },
  },
  {id: 'bridge', during: [45.6, 48.4], size: 3.6, at: () => [-2.4, 0.7, 9.4]},
  {id: 'shrine', role: 'callback', during: [50.0, 53.0], size: 1.4, tall: 2.8, at: () => [SHRINE[0], 1.2, SHRINE[1]]},
];
