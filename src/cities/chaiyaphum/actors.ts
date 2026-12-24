// Pure position math for Chaiyaphum's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  ARMY_PATH, BAN_LUANG, COVER_AT, COVER_H, FEST_RING, LAE_STAND, LATERITE_LANE, MIGRATE, MONUMENT, PILLAR, PRANG_KU, SHRINE,
  STATUE_H, TRIBUTE, TULIP, TULIP_R,
} from './places';
import {STORY} from './timeline';

type P = [number, number];
export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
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

// ------------------------------------------------------------------ the cover: the giant Phraya Lae (legend scale)
/** raises the sword forward and up (its tip no higher than his head, under the title) over 0-1.3 s, sweeps it down to point
 *  at the ground ahead (where Ban Luang will stand) at 1.6-2.3 s, turns a little toward it; sinks into the forest over
 *  2.5-3.5 s (≥ 1 s), gone before the camera closes in */
export const heroPose = (t: number) => {
  const up = smooth(t / 1.3);
  const down = smooth((t - 1.6) / 0.7);
  // the arm's angle from hanging (0) through forward to overhead (~2.9)
  const arm = 0.3 + up * 1.75 - down * 1.25;
  const turn = -0.25 + smooth(t / 2.6) * 0.55;
  const sash = Math.sin(t * 3.1) * 0.25;
  const k = 1 - smooth((t - 2.5) / 1.0);
  return {arm, turn, sash, k, glow: down};
};
export {COVER_AT, COVER_H};

// ------------------------------------------------------------------ ปรางค์กู่ (ราว พ.ศ. 1725-1750)
/** the prang rises course by course through the beat's years */
export const prangK = (Y: number) => smooth((Y - 1183) / 19);
const LAT_L = lengthOf(LATERITE_LANE);
export const HAULERS = 4;
/** ox carts with laterite blocks come in from the east to the site, one after another, through the beat */
export const haulerAt = (i: number, t: number) => {
  const k = beatK('khmer', t);
  if (k < -0.15 || k > 1.12) return null;
  const u = (k + 0.15 + i * 0.27) % 1.05;
  const d = Math.min(LAT_L, u * LAT_L * 1.1);
  return {...along(LATERITE_LANE, d), arrived: d >= LAT_L - 0.05};
};
export const BUILDERS = 10;
/** builders on the terrace: they lift blocks up the rising tower */
export const builderAt = (i: number, t: number): P => {
  const a = (i / BUILDERS) * Math.PI * 2 + Math.sin(t * 0.6 + i) * 0.15;
  const r = 1.55 + (i % 2) * 0.35;
  return [PRANG_KU[0] + Math.cos(a) * r, PRANG_KU[1] + Math.sin(a) * r];
};

// ------------------------------------------------------------------ Nai Lae's people come north (ราว 2360)
export const MIGRANTS = 22;
const MIG_L = lengthOf(MIGRATE);
const migHead = (t: number) => 8 + (MIG_L - 6) * clamp01((beatK('migrate', t) + 0.05) / 1.05);
/** the column: Nai Lae on an elephant at its head, people with shoulder poles, three ox carts */
export const migrantAt = (i: number, t: number) => {
  const k = beatK('migrate', t);
  if (k < -0.12 || k > 1.1) return null;
  const d = migHead(t) - 1.8 - i * 0.62;
  if (d < 0) return null;
  const p = along(MIGRATE, d);
  const s = (i % 2 ? 0.22 : -0.22) + Math.sin(i * 1.7) * 0.05;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, cart: i % 7 === 3};
};
export const leadElephantAt = (t: number) => {
  const k = beatK('migrate', t);
  if (k < -0.12 || k > 1.1) return null;
  return along(MIGRATE, migHead(t));
};

// ------------------------------------------------------------------ Ban Luang (2365, held): the huts go up on beat
export const HUTS: P[] = Array.from({length: 14}, (_, j) => {
  const a = j * 2.39996;
  const r = 0.9 + Math.sqrt(j) * 1.05;
  return [BAN_LUANG[0] + Math.cos(a) * r * 1.25, BAN_LUANG[1] + Math.sin(a) * r] as P;
});
/** each hut rises on the beat (the counter holds on 2365, so nothing may ride the year) and stays */
export const hutK = (j: number, t: number, Y: number) => (Y > 1822.5 ? 1 : smooth((beatK('banluang', t) - 0.12 - j * 0.045) / 0.18));
/** the forest is cleared first: a tree beside each of the first huts tips over and fades (> 1 s) as a woodcutter works it */
export const FELLED = 8;
export const fellAt = (j: number): P => [HUTS[j + 1][0] + 0.55, HUTS[j + 1][1] + 0.5];
export const fellK = (j: number, t: number, Y: number) => {
  if (Y > 1822.5) return {tilt: 1, fade: 1};
  const k = beatK('banluang', t);
  return {tilt: smooth((k - 0.02 - j * 0.03) / 0.1), fade: smooth((k - 0.1 - j * 0.03) / 0.2)};
};
/** the headman's house (เรือนขุนภักดีชุมพล) rises in the middle of the beat, the village shrine (ศาลปู่ตา) after it */
export const HEADMAN: P = [-13.9, 4.6];
export const PUTA: P = [-12.9, 1.4];
export const headK = (t: number, Y: number) => (Y > 1822.5 ? 1 : smooth((beatK('banluang', t) - 0.3) / 0.3));
export const putaK = (t: number, Y: number) => (Y > 1822.5 ? 1 : smooth((beatK('banluang', t) - 0.62) / 0.2));
export const SETTLERS = 12;
/** settlers walk from the end of the track to their huts */
export const settlerAt = (i: number, t: number) => {
  const k = beatK('banluang', t);
  if (k < -0.05 || k > 1.08) return null;
  const end = MIGRATE[MIGRATE.length - 1];
  const dest = HUTS[i % HUTS.length];
  const u = smooth((k - 0.02 - (i % 5) * 0.05) / 0.45);
  return {x: lerp(end[0], dest[0] + 0.5, u), z: lerp(end[1], dest[1] + 0.4, u), rot: Math.atan2(dest[0] - end[0], dest[1] - end[1]), moving: u > 0 && u < 1};
};

// ------------------------------------------------------------------ the gold tribute (ราว 2367)
/** the town's pillar goes up at the start of the beat and stays */
export const pillarK = (t: number, Y: number) => (Y > 1825.5 ? 1 : smooth((beatK('tribute', t) - 0.02) / 0.25));
const TRI_L = lengthOf(TRIBUTE);
/** how far the procession walks south down the track in the beat (it stays in the shot) */
const TRI_S = TRI_L * 0.36;
void TRI_L;
export const TRIBUTE_ELEPHANTS = 3;
/** the caravan loads at the pillar, then walks south along the track to the tile edge */
export const tributeAt = (i: number, t: number) => {
  const k = beatK('tribute', t);
  if (k < -0.05 || k > 1.1) return null;
  const go = smooth((k - 0.3) / 0.7);
  const d = go * TRI_S + 1.0 - i * 1.5;
  if (d < 0) return {...along(TRIBUTE, 0), x: PILLAR[0] + 0.8 + i * 0.8, z: PILLAR[1] + 0.2, loading: true};
  return {...along(TRIBUTE, d), loading: k < 0.3};
};
/** the procession's head, in front of the elephants: a flag bearer, two drummers, then five pairs carrying gold on poles */
export const BEARERS = 5;
export const processionAt = (slot: number, t: number) => {
  const k = beatK('tribute', t);
  if (k < -0.05 || k > 1.1) return null;
  const go = smooth((k - 0.3) / 0.7);
  return {...along(TRIBUTE, 2.2 + go * TRI_S + slot * 0.7), moving: go > 0.01 && go < 0.99};
};
export const PORTERS = 8;
/** porters carry chests from the pillar to the elephants while they load */
export const porterAt = (i: number, t: number) => {
  const k = beatK('tribute', t);
  if (k < -0.05 || k > 0.45) return null;
  const ph = (t * 0.6 + i / PORTERS) % 1;
  const u = ph < 0.5 ? ph * 2 : 2 - ph * 2;
  const a: P = [PILLAR[0] - 0.4, PILLAR[1] - 0.4 + (i % 3) * 0.3];
  const b: P = [PILLAR[0] + 0.8 + (i % 3) * 0.8, PILLAR[1] + 0.1];
  const e = smooth(u);
  return {x: lerp(a[0], b[0], e), z: lerp(a[1], b[1], e), rot: Math.atan2(b[0] - a[0], b[1] - a[1]) + (ph < 0.5 ? 0 : Math.PI), load: ph < 0.5};
};

// ------------------------------------------------------------------ 2369: Chao Anouvong's army and Phraya Lae's stand
const ARMY_L = lengthOf(ARMY_PATH);
export const SOLDIERS = 30;
/** the column comes down from the north and halts before the town (no fighting is shown) */
const armyHead = (t: number) => ARMY_L * (0.8 + 0.2 * smooth((beatK('anouvong', t) + 0.05) / 0.6));
export const soldierAt = (i: number, t: number) => {
  const k = beatK('anouvong', t);
  if (k < -0.1 || k > 1.1) return null;
  const d = armyHead(t) - 1.6 - Math.floor(i / 3) * 0.55;
  if (d < 0) return null;
  const p = along(ARMY_PATH, d);
  const s = ((i % 3) - 1) * 0.3;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot, moving: k < 0.62};
};
export const armyElephantAt = (t: number) => {
  const k = beatK('anouvong', t);
  if (k < -0.1 || k > 1.1) return null;
  return {...along(ARMY_PATH, armyHead(t) - 0.4), moving: k < 0.62};
};
export const LAE_MEN = 7;
/** Phraya Lae (in white, gilt sash) and his men stand on the east shore facing north */
export const laeManAt = (i: number): P => [LAE_STAND[0] - 0.9 + (i % 4) * 0.55, LAE_STAND[1] + 0.4 + Math.floor(i / 4) * 0.5];
/** the shrine by the pond appears at the end of the beat, in his memory */
export const memorialK = (t: number, Y: number) => (Y > 1826.6 ? 1 : smooth((beatK('anouvong', t) - 0.66) / 0.28));
/** dusk comes down over the stand (the counter holds, so this rides the beat) */
export const duskK = (t: number) => smooth((beatK('anouvong', t) - 0.55) / 0.3) * (1 - smooth((beatK('anouvong', t) - 1.0) / 0.25));
export {SHRINE};

// ------------------------------------------------------------------ the monument (ราว 2518): the statue set on its plinth
export const plinthK = (Y: number) => (Y < 1973.6 ? 0 : Y > 1975 ? 1 : smooth((Y - 1973.6) / 0.6));
/** the statue's drop from the crane's hook onto the plinth, over the beat's middle */
export const statueDrop = (t: number, Y: number) => {
  if (Y > 1977.2) return 0;
  if (Y < 1973.6) return -1;
  return 1 - smooth((beatK('monument', t) - 0.25) / 0.5);
};
export const craneK = (t: number, Y: number) => (Y < 1973.5 || Y > 1977.3 ? 0 : smooth((beatK('monument', t) + 0.05) / 0.15) * (1 - smooth((beatK('monument', t) - 0.85) / 0.15)));
export const WATCHERS = 18;
export const watcherAt = (i: number): P => {
  const a = -0.4 + (i / WATCHERS) * 2.6;
  const r = 3.0 + (i % 3) * 0.35;
  return [MONUMENT[0] + Math.sin(a) * r, MONUMENT[1] + Math.cos(a) * r];
};
export {STATUE_H};

// ------------------------------------------------------------------ the siam tulip field (2537, held): blooms on beat
/** the bloom spreads out from the middle of the field over the beat, and stays (it is shown again in the end shot only far off) */
export const bloomK = (t: number, Y: number) => (Y > 1994.6 ? 1 : smooth((beatK('tulip', t) + 0.02) / 0.55));
export const VISITORS = 12;
const TRAIL: P[] = [[TULIP[0] + TULIP_R + 1.5, TULIP[1] + 2.4], [TULIP[0] + 2.0, TULIP[1] + 0.8], [TULIP[0] - 1.2, TULIP[1] - 0.2], [TULIP[0] - 3.4, TULIP[1] - 1.6]];
const TRAIL_L = lengthOf(TRAIL);
/** visitors walk the trail into the field */
export const visitorAt = (i: number, t: number) => {
  const k = beatK('tulip', t);
  if (k < -0.05 || k > 1.1) return null;
  const d = (clamp01((k - 0.15) / 0.85) * TRAIL_L * 0.9 + TRAIL_L - i * 0.55) % TRAIL_L;
  const p = along(TRAIL, d);
  const s = (i % 2 ? 0.25 : -0.25);
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot};
};

// ------------------------------------------------------------------ the festival: elephants round the monument, the crowd
export const FEST_ELEPHANTS = 6;
/** the elephants walk round the roundabout, steady through the festival and the end */
export const festElephantAt = (i: number, t: number) => {
  const t0 = STORY.at('festival')[0];
  const a = (i / FEST_ELEPHANTS) * Math.PI * 2 + Math.max(0, t - t0) * 0.16;
  return {x: MONUMENT[0] + Math.cos(a) * FEST_RING, z: MONUMENT[1] + Math.sin(a) * FEST_RING, rot: -a};
};
export const festK = (t: number) => smooth((beatK('festival', t) + 0.04) / 0.14);
export const FEST_CROWD = 44;
export const festCrowdAt = (i: number, t: number): P => {
  const a = (i / FEST_CROWD) * Math.PI * 2 + (i % 2) * 0.07;
  const r = FEST_RING + 1.6 + (i % 3) * 0.45 + Math.sin(t * 0.8 + i) * 0.04;
  return [MONUMENT[0] + Math.cos(a) * r, MONUMENT[1] + Math.sin(a) * r];
};
export const callbackK = (t: number, Y: number) => (Y < 1977 ? 0 : 1) * (t > 46 ? 1 : 1);

export const ACTORS: Actor[] = [
  {
    id: 'phraya-lae',
    role: 'hero',
    during: [0, 3.0],
    size: COVER_H * 0.2,
    tall: COVER_H * 0.55,
    at: (t) => {
      const h = heroPose(t);
      return [COVER_AT[0], COVER_H * 0.45 * h.k, COVER_AT[1]];
    },
  },
  {
    id: 'laterite-carts',
    during: [4.0, 7.6],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = haulerAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'migration',
    during: [8.6, 13.4],
    size: 1.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = leadElephantAt(t);
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  {
    id: 'settlers',
    during: [14.2, 18.4],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = settlerAt(4, t);
      return p ? [p.x, 0.4, p.z] : [BAN_LUANG[0], 0.4, BAN_LUANG[1]];
    },
  },
  {
    id: 'gold-caravan',
    during: [19.8, 24.2],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = tributeAt(0, t);
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  {
    id: 'anouvong-army',
    during: [25.0, 29.0],
    size: 1.4,
    minInFrame: 0.7,
    at: (t) => {
      const p = armyElephantAt(t);
      return p ? [p.x, 0.6, p.z] : null;
    },
  },
  {id: 'sprawl', during: [31.2, 37.4], size: 12, at: () => [-4, 0.5, 4]},
  {
    id: 'statue',
    during: [38.4, 41.6],
    size: 1.2,
    tall: STATUE_H * 1.53 + 0.1,
    at: (t, {Y}) => [MONUMENT[0], 0.2 + Math.max(0, statueDrop(t, Y)) * 2, MONUMENT[1]],
  },
  {
    id: 'visitors',
    during: [42.8, 46.8],
    size: 1.6,
    minInFrame: 0.7,
    at: (t) => {
      const p = visitorAt(3, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'festival-elephants',
    during: [47.8, 53.8],
    size: 1.4,
    at: (t) => {
      const p = festElephantAt(1, t);
      return [p.x, 0.7, p.z];
    },
  },
  {id: 'statue-callback', role: 'callback', during: [49.4, 53.4], size: 1.4, tall: STATUE_H * 1.53 + 0.1, at: () => [MONUMENT[0], 0.2, MONUMENT[1]]},
];
void TULIP_R;
