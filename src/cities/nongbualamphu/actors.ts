// Pure position math for Nong Bua Lamphu's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  ARMY_LANE, ATTACK_LANE, BUDDHA, BUDDHA_Y, CAMP_C, FLEE_LANE, GATE_S, GOV, HERO_AT, HERO_S, HERO_TOP, PILGRIM_LANE, POND_C,
  SETTLER_LANE, SHRINE, SIAM_LANE, STOCKADE,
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
/** fade in over the first `a` of a beat and out over `b` after its end (in beat fractions) */
const fadeWin = (k: number, a = 0.15, b = 0.2) => (k < -a || k > 1 + b ? 0 : smooth((k + a) / a) * (1 - smooth((k - 1) / b)));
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

/** a strung-out column on a lane: the head at `head` units along it, each member `gap` behind the one before */
const column = (lane: P[], head: number, back: number) => {
  const d = head - back;
  return d < 0 ? null : along(lane, d);
};

// ------------------------------------------------------------------ the cover: King Naresuan's war elephant
/** the giant stands through the cover, then sinks into the plain over 1.1 s as the camera leaves (gone by 4.0 s) */
export const heroK = (t: number) => 1 - smooth((t - 2.9) / 1.1);
/** the elephant raises its trunk to trumpet (up by 1.4 s, down again by 2.8 s); the king lifts his glaive with it */
export const trunkK = (t: number) => smooth(t / 1.2) * (1 - 0.6 * smooth((t - 2.0) / 0.8));
/** the walk in place: the legs swing, the ears flap */
export const heroStep = (t: number) => Math.sin(t * 3.2);
export {HERO_AT, HERO_S, HERO_TOP};

// ------------------------------------------------------------------ found: the settlers from Vientiane (from frame 0)
const SETTLER_L = lengthOf(SETTLER_LANE);
export const SETTLERS = 18;
/** two ox carts in the column, at these places in it */
export const SETTLER_CARTS = [4, 11];
const settlerHead = (t: number) => SETTLER_L - 14 + 13.7 * smooth((t - 2.6) / 5.6);
export const settlerAt = (i: number, t: number) => column(SETTLER_LANE, settlerHead(t), i * 0.62);
export const settlerK = (t: number) => fadeWin(beatK('found', t), 0.1, 0.22);

// ------------------------------------------------------------------ camp: the Ayutthaya army and the prince camp by the pond
const ARMY_L = lengthOf(ARMY_LANE);
export const armyHead = (t: number) => ARMY_L - 10 + 9.8 * smooth((beatK('camp', t) + 0.1) / 0.7);
/** the column, strung out: soldiers every 0.5, the three elephants (the prince's with a howdah first) among them */
export const ARMY_ELEPHANTS = [2.2, 4.6, 7.0];
export const ARMY_SOLDIERS: number[] = (() => {
  const out: number[] = [];
  for (let o = 0.6; out.length < 22; o += 0.5) if (!ARMY_ELEPHANTS.some((e) => Math.abs(o - e) < 0.8)) out.push(o);
  return out;
})();
export const armyAt = (off: number, t: number) => column(ARMY_LANE, armyHead(t), off);
/** the army and its camp are struck over the beat's last second (k 0.82 -> 1): gone before the year jumps to 2300 */
const campOut = (k: number) => 1 - smooth((k - 0.82) / 0.18);
export const armyK = (t: number) => {
  const k = beatK('camp', t);
  return k > 1 ? 0 : fadeWin(k, 0.15, 0.2) * campOut(k);
};
/** the tents go up round the camp as the column halts; the prince's tent with its white parasol at the middle */
export const TENTS: P[] = Array.from({length: 14}, (_, i) => {
  const a = (i / 14) * Math.PI * 2;
  const r = 1.9 + (i % 2) * 0.5;
  return [CAMP_C[0] + Math.cos(a) * r * 1.1, CAMP_C[1] + Math.sin(a) * r * 0.9] as P;
}).filter(([x]) => x < -0.3);
export const tentK = (t: number) => {
  const k = beatK('camp', t);
  return k < 0.45 || k > 1 ? 0 : smooth((k - 0.45) / 0.2) * campOut(k);
};
export {CAMP_C};

// ------------------------------------------------------------------ wota: the stockade raised round the town
const RING: P[] = [...STOCKADE, STOCKADE[0]];
export const RING_L = lengthOf(RING);
export {RING};
/** how far round the stockade the builders have got (0..1) */
export const stockadeF = (t: number, Y: number) => (Y > 1769 ? 1 : Y < 1757 ? 0 : smooth((beatK('wota', t) - 0.04) / 0.8));
/** the stockade rots away once the town has grown past it (through the grow beat) */
export const stockadeK = (Y: number) => 1 - smooth((Y - 1836) / 40);
/** four crews raise the stockade at once, each from its own start round the ring, each working a quarter of it */
export const CREWS = 4;
export const CREW_L = RING_L / CREWS;
export const BUILDERS = 12;
export const builderAt = (i: number, t: number, Y: number) => {
  const f = stockadeF(t, Y);
  const c = i % CREWS;
  const j = Math.floor(i / CREWS);
  const p = along(RING, c * CREW_L + Math.max(0, f * CREW_L - 0.3 - j * 0.45));
  const s = i % 2 ? 0.45 : -0.45;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: p.rot + Math.PI / 2};
};
export const builderK = (t: number) => fadeWin(beatK('wota', t), 0.15, 0.15);

// ------------------------------------------------------------------ fall: Vientiane at the north gate, the people leave
const ATTACK_L = lengthOf(ATTACK_LANE);
export const attackHead = (t: number) => smooth((beatK('fall', t) + 0.2) / 0.6) * (ATTACK_L - 0.2);
export const ATTACKERS = 18;
export const attackerAt = (i: number, t: number) => column(ATTACK_LANE, attackHead(t), i * 0.55);
const FLEE_L = lengthOf(FLEE_LANE);
export const FLEERS = 20;
export const FLEE_CARTS = [3, 9, 15];
const fleeHead = (t: number) => smooth((beatK('fall', t) + 0.05) / 0.95) * (FLEE_L * 0.24);
export const fleerAt = (i: number, t: number) => column(FLEE_LANE, fleeHead(t), i * 0.58);
export const fallK = (t: number) => fadeWin(beatK('fall', t), 0.12, 0.22);
/** smoke over the north gate as it is taken */
export const smokeK = (t: number) => {
  const k = beatK('fall', t);
  return k < 0.35 || k > 1.3 ? 0 : smooth((k - 0.35) / 0.2) * (1 - smooth((k - 1.0) / 0.3));
};

// ------------------------------------------------------------------ anou: the Siamese column to the Lao camp's south gate
const SIAM_L = lengthOf(SIAM_LANE);
export const siamHead = (t: number) => SIAM_L - 14.4 + 14 * smooth((beatK('anou', t) + 0.15) / 0.65);
export const SIAM_ELEPHANTS = [1.8, 5.2];
export const SIAM_SOLDIERS: number[] = (() => {
  const out: number[] = [];
  for (let o = 0.5; out.length < 22; o += 0.48) if (!SIAM_ELEPHANTS.some((e) => Math.abs(o - e) < 0.8)) out.push(o);
  return out;
})();
export const siamAt = (off: number, t: number) => column(SIAM_LANE, siamHead(t), off);
export const anouK = (t: number) => fadeWin(beatK('anou', t), 0.15, 0.2);
/** the Lao defenders strung along the inside of the stockade's south side */
export const DEFENDERS = 10;
export const defenderAt = (i: number): P => {
  const a: P = [-6.0, 7.3];
  const b: P = [1.0, 4.9];
  const u = (i + 0.5) / DEFENDERS;
  return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
};
/** the gate is taken: the Lao banner comes down, the Siamese one goes up (no fighting shown) */
export const takenK = (t: number) => smooth((beatK('anou', t) - 0.62) / 0.22);
export {GATE_S};

// ------------------------------------------------------------------ town: the shrine, the temples
/** the Naresuan shrine by the pond: its year is not sourced, so it goes up in the grow beat (brief) */
export const shrineK = (Y: number) => smooth((Y - 1955) / 14);
/** the big Buddha on Tham Erawan's cliff: no year found, shown from the grow beat */
export const buddhaK = (Y: number) => smooth((Y - 1972) / 14);
export const templesK = (Y: number) => smooth((Y - 1571) / 9);

// ------------------------------------------------------------------ prov: the provincial government centre
export const govK = (t: number, Y: number) => (Y < 1992.5 ? 0 : Y > 1994 ? 1 : smooth((beatK('prov', t) + 0.04) / 0.6));
/** the hall, offices round the forecourt (x, z, w, l, h) */
export const GOV_BLOCKS: [number, number, number, number, number][] = [
  [GOV[0], GOV[1] - 0.9, 3.2, 1.4, 1.0],
  [GOV[0] - 2.4, GOV[1] + 0.6, 1.2, 2.0, 0.6],
  [GOV[0] + 2.4, GOV[1] + 0.6, 1.2, 2.0, 0.6],
  [GOV[0] - 2.4, GOV[1] - 2.6, 1.2, 1.4, 0.5],
  [GOV[0] + 2.4, GOV[1] - 2.6, 1.2, 1.4, 0.5],
];
export const OFFICIALS = 18;
export const officialAt = (i: number, t: number): P => {
  const k = beatK('prov', t);
  const a = (i / OFFICIALS) * Math.PI - Math.PI;
  const r = lerp(3.4, 1.6 + (i % 2) * 0.35, smooth(k / 0.6));
  return [GOV[0] + Math.cos(a) * r * 0.9, GOV[1] + 1.6 - Math.sin(a) * r * 0.6];
};
export const officialK = (t: number) => fadeWin(beatK('prov', t), 0.1, 0.2);
export {GOV};

// ------------------------------------------------------------------ erawan: the pilgrims up the stair
const PILGRIM_L = lengthOf(PILGRIM_LANE);
export const PILGRIMS = 14;
export const pilgrimAt = (i: number, t: number) => along(PILGRIM_LANE, (t * 0.32 + i * (PILGRIM_L / PILGRIMS)) % PILGRIM_L);
/** the stair climbs: its height along the lane (the foot on the plain, the top at the Buddha's terrace) */
export const pilgrimY = (d: P, foot: number) => {
  const u = clamp01((d[0] - -35.8) / (BUDDHA[0] + 0.6 - -35.8));
  return foot + u * (BUDDHA_Y - 0.4);
};
export const pilgrimK = (t: number) => fadeWin(beatK('erawan', t), 0.12, 0.2);
export {BUDDHA, BUDDHA_Y};

// ------------------------------------------------------------------ fest: the fair at the shrine, the lotus comes back
export const festK = (t: number, Y: number) => (Y < 2006 ? 0 : smooth((beatK('fest', t) + 0.08) / 0.18));
export const FEST_CROWD = 30;
export const festCrowdAt = (i: number, t: number): P => {
  const a = -2.2 + (i / FEST_CROWD) * Math.PI * 1.25 + t * 0.05 * (i % 2 ? 1 : -1);
  const r = 2.0 + (i % 3) * 0.45;
  return [SHRINE[0] + Math.cos(a) * r, SHRINE[1] + Math.sin(a) * r];
};
/** the fair's stalls in สนามนเรศวร, north-west of the shrine (on land) */
export const STALLS: P[] = [[-2.6, -2.6], [-1.6, -3.2], [-0.5, -3.4], [-3.2, -1.4], [-3.3, -0.2], [0.6, -2.7]];
/** the callback: the king of the cover comes back as the shrine's statue, floodlit as the fair gathers (seconds into the beat) */
export const callbackT = (t: number) => t - STORY.at('fest')[0] - 0.8;
export const callbackK = (t: number, Y: number) => (Y < 2006 ? 0 : smooth(callbackT(t) / 1.8));
export {POND_C, SHRINE};

export const ACTORS: Actor[] = [
  // the flower is 30 units across and its petal tips stand ~20 above the pond
  {id: 'elephant', role: 'hero', during: [0, 3.0], size: HERO_S * 2, tall: HERO_S * HERO_TOP * 0.5, at: () => [HERO_AT[0], HERO_S * HERO_TOP * 0.5, HERO_AT[1]]},
  {
    id: 'settlers',
    during: [3.6, 8.2],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = settlerAt(0, t);
      return p && settlerK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'army',
    during: [9.0, 13.6],
    size: 1.6,
    minInFrame: 0.6,
    at: (t) => {
      const p = armyAt(ARMY_ELEPHANTS[0], t);
      return p && armyK(t) > 0.05 ? [p.x, 0.6, p.z] : null;
    },
  },
  {
    id: 'builders',
    during: [14.6, 18.0],
    size: 1.4,
    minInFrame: 0.6,
    at: (t, c) => {
      const f = stockadeF(t, c.Y);
      if (f < 0.02 || f > 0.99) return null;
      const p = builderAt(2, t, c.Y); // the crew on the south side, facing the camera
      return [p.x, 0.4, p.z];
    },
  },
  {
    id: 'fleers',
    during: [19.0, 22.2],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = fleerAt(0, t);
      return p && fallK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'siam',
    during: [23.2, 27.8],
    size: 1.6,
    minInFrame: 0.6,
    at: (t) => {
      const p = siamAt(SIAM_ELEPHANTS[0], t);
      return p && anouK(t) > 0.05 ? [p.x, 0.6, p.z] : null;
    },
  },
  {id: 'sprawl', during: [29.0, 35.8], size: 10, at: () => [-3, 0.5, 0]},
  {
    id: 'officials',
    during: [36.8, 41.0],
    size: 1.2,
    at: (t) => {
      const [x, z] = officialAt(0, t);
      return officialK(t) > 0.05 ? [x, 0.4, z] : null;
    },
  },
  {
    id: 'pilgrims',
    during: [42.0, 46.2],
    size: 1.0,
    at: (t) => {
      const p = pilgrimAt(3, t);
      return pilgrimK(t) > 0.05 ? [p.x, pilgrimY([p.x, p.z], 0.3) + 0.3, p.z] : null;
    },
  },
  // the king of the cover, back as the shrine's floodlit statue (~1.2 tall with its terrace)
  {id: 'king-back', role: 'callback', during: [47.6, 54.0], size: 1.0, tall: 1.2, at: () => [SHRINE[0], 0.6, SHRINE[1]]},
  {
    id: 'fair',
    during: [47.2, 53.8],
    size: 1.0,
    at: (t, c) => {
      const [x, z] = festCrowdAt(0, t);
      return festK(t, c.Y) > 0.05 ? [x, 0.4, z] : null;
    },
  },
];
