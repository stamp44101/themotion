// Pure position math for Nong Bua Lamphu's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  ARMY_LANE, ATTACK_LANE, BUDDHA, BUDDHA_Y, CAMP_C, CAMP_CAM_AZ, FLEE_LANE, GATE_S, GOV, HERO_AT, HERO_S, HERO_TOP, PILGRIM_LANE,
  POND_C, SETTLER_LANE, SETTLER_SLOTS, SHRINE, SIAM_LANE, STOCKADE, WAT_MAHACHAI, WAT_PHOCHAI,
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
/** the giant stands through the cover, then sinks into the plain over 0.55 s as the camera dives to the shore (gone by ~3.45 s) */
export const heroK = (t: number) => 1 - smooth((t - 2.9) / 0.55);
/** the elephant raises its trunk to trumpet (up by 1.4 s, down again by 2.8 s); the king lifts his glaive with it */
export const trunkK = (t: number) => smooth(t / 1.2) * (1 - 0.6 * smooth((t - 2.0) / 0.8));
/** the walk in place: the legs swing, the ears flap */
export const heroStep = (t: number) => Math.sin(t * 3.2);
export {HERO_AT, HERO_S, HERO_TOP};

// ------------------------------------------------------------------ found: the settlers from Vientiane (from frame 0)
const SETTLER_L = lengthOf(SETTLER_LANE);
export const SETTLERS = SETTLER_SLOTS.length;
/** two ox carts in the column, at these places in it */
export const SETTLER_CARTS = [3, 9];
const SET_GAP = 0.55;
const SET_V = 1.7;
/** distance walked at a steady pace that eases in over 0.8 s from `t0` */
const walked = (t: number, t0: number, v: number) => {
  const x = t - t0;
  return x <= 0 ? 0 : x < 0.8 ? (v * x * x) / 1.6 : v * (x - 0.4);
};
/** the column's head keeps a steady pace; each settler leaves the lane at its end and walks to its own place on the shore */
const settlerHead = (t: number) => SETTLER_L - 3.6 + walked(t, 2.7, SET_V);
export const settlerAt = (i: number, t: number) => {
  const d = settlerHead(t) - i * SET_GAP;
  if (d < 0) return null;
  if (d <= SETTLER_L) return {...along(SETTLER_LANE, d), still: false};
  const [ex, ez] = SETTLER_LANE[SETTLER_LANE.length - 1];
  const [sx, sz] = SETTLER_SLOTS[i];
  const len = Math.hypot(sx - ex, sz - ez);
  const e = (d - SETTLER_L) * 0.75;
  if (e < len) return {x: lerp(ex, sx, e / len), z: lerp(ez, sz, e / len), rot: Math.atan2(sx - ex, sz - ez), still: false};
  // arrived: stands facing the pond
  return {x: sx, z: sz, rot: Math.atan2(POND_C[0] - sx, POND_C[1] - sz), still: true};
};
export const settlerK = (t: number) => fadeWin(beatK('found', t), 0.1, 0.22);
/** the first huts go up one after another as the settlers reach the shore (5.2-8.0 s), and are left when the town falls */
export const hutK = (i: number, t: number, Y: number) =>
  Y > 1769 ? 1 - smooth((Y - 1771) / 3) : smooth((beatK('found', t) - 0.36 - i * 0.07) / 0.2);

// ------------------------------------------------------------------ camp: the prince on his war elephant leads the army in
const ARMY_L = lengthOf(ARMY_LANE);
/** how far the prince's elephant walks into the shot up the lane's last stretch; he halts at the camp's middle by ~10 s */
export const KING_WALK = 3.2;
const walkX = (t: number) => clamp01((beatK('camp', t) + 0.06) / 0.34);
/** the army breaks camp and marches off back down the lane (screen-left, away from the camera) before the year jumps:
 * he turns round over 11.4-11.9 s and walks out of the shot, so nothing vanishes in view */
const TURN = [11.4, 11.9];
const LEAVE_V = 2.6;
export const turnF = (t: number) => smooth((t - TURN[0]) / (TURN[1] - TURN[0]));
const leftBy = (t: number) => walked(t, TURN[1], LEAVE_V);
const leaveStride = (t: number) => (t < TURN[1] ? 0 : clamp01((t - TURN[1]) / 0.8));
export const armyHead = (t: number) => ARMY_L - KING_WALK + KING_WALK * smooth(walkX(t)) - leftBy(t);
/** 0 standing, 1 at full stride (for the legs) */
export const kingStride = (t: number) => {
  const x = walkX(t);
  return Math.max(4 * x * (1 - x), leaveStride(t));
};
export const kingAt = (t: number) => {
  const p = along(ARMY_LANE, armyHead(t));
  return {...p, laneRot: p.rot, rot: p.rot + Math.PI * turnF(t)};
};
/** the war elephant model at this scale is ~1.8 long and ~1.4 tall to the king's crown, ~1.9 with the parasol: three soldiers high */
export const KING_S = 0.43;
/** the escort round the elephant: where each walks (ahead, right of the heading) and where it stands guard once he halts */
const ESCORT_WALK: P[] = [[1.35, 0.45], [1.35, -0.45], [0.45, 0.85], [0.45, -0.85], [-0.45, 0.85], [-0.45, -0.85], [-1.3, 0.4], [-1.3, -0.4]];
const ESCORT_CAMP: P[] = [[2.05, 0.85], [2.05, -0.85], [0.6, 1.55], [0.6, -1.55], [-0.75, 1.55], [-0.75, -1.55], [-1.95, 1.05], [-1.95, -1.05]];
export const ESCORTS = ESCORT_WALK.length;
const escortSettle = (t: number) => smooth((beatK('camp', t) - 0.3) / 0.14);
/** as he turns, each guard walks from his post to his place in the marching order of the way out */
const escortForm = (t: number) => smooth((t - TURN[0]) / 0.7);
const inFrame = (k: {x: number; z: number}, rot: number, [a, b]: P) => {
  const hx = Math.sin(rot);
  const hz = Math.cos(rot);
  return [k.x + a * hx + b * hz, k.z + a * hz - b * hx];
};
export const escortAt = (i: number, t: number) => {
  const k = kingAt(t);
  const f = escortSettle(t);
  const post: P = [lerp(ESCORT_WALK[i][0], ESCORT_CAMP[i][0], f), lerp(ESCORT_WALK[i][1], ESCORT_CAMP[i][1], f)];
  const [px, pz] = inFrame(k, k.laneRot, post);
  const [wx, wz] = inFrame(k, k.laneRot + Math.PI, ESCORT_WALK[i]);
  const g = escortForm(t);
  const moving = g > 0.001 && g < 0.999;
  return {
    x: lerp(px, wx, g),
    z: lerp(pz, wz, g),
    rot: moving ? Math.atan2(wx - px, wz - pz) : g >= 0.999 ? k.rot : k.laneRot,
    still: !moving && f > 0.999 && kingStride(t) < 0.02,
  };
};
/** the column behind him: soldiers every 0.5 from 2.4 back, the two baggage elephants among them; it halts when he does */
export const ARMY_ELEPHANTS = [4.2, 6.6];
export const ARMY_SOLDIERS: number[] = (() => {
  const out: number[] = [];
  for (let o = 2.4; out.length < 14; o += 0.5) if (!ARMY_ELEPHANTS.some((e) => Math.abs(o - e) < 0.7)) out.push(o);
  return out;
})();
export const armyAt = (off: number, t: number) => {
  const p = column(ARMY_LANE, armyHead(t), off);
  return p && {...p, rot: p.rot + Math.PI * turnF(t)};
};
/** the marching army is out of the shot by ~13.6 s; what is left fades over the last 0.3 s before the year jumps to 2300 */
export const armyK = (t: number) => {
  const k = beatK('camp', t);
  return k > 1 ? 0 : fadeWin(k, 0.15, 0.2) * (1 - smooth((t - 13.65) / 0.3));
};
/** the camp round him: tents on a ring, none between him and the camera, none on the lane the column stands on, none near the pond */
const HEAD: P = (() => {
  const [ax, az] = ARMY_LANE[ARMY_LANE.length - 2];
  const [bx, bz] = ARMY_LANE[ARMY_LANE.length - 1];
  const l = Math.hypot(bx - ax, bz - az);
  return [(bx - ax) / l, (bz - az) / l];
})();
const CAMV: P = [Math.sin((CAMP_CAM_AZ * Math.PI) / 180), Math.cos((CAMP_CAM_AZ * Math.PI) / 180)];
/** a ring round him, minus a cone toward the camera, the lane behind him, and anything farther than `back` beyond him as the
 * camera sees it (that would stand up in the caption band) */
const ringAt = (r: number, n: number, off: number, camCos: number, laneCos: number, back = 1.5) =>
  Array.from({length: n}, (_, i) => {
    const a = ((i + off) / n) * Math.PI * 2;
    return [Math.sin(a), Math.cos(a)] as P;
  })
    .filter(([vx, vz]) => vx * CAMV[0] + vz * CAMV[1] < camCos && -(vx * HEAD[0] + vz * HEAD[1]) < laneCos)
    .filter(([vx, vz]) => -(vx * CAMV[0] + vz * CAMV[1]) * r < back)
    .map(([vx, vz]) => [CAMP_C[0] + vx * r, CAMP_C[1] + vz * r] as P)
    .filter(([x, z]) => Math.hypot(x - POND_C[0], z - POND_C[1]) > 3.0)
    // and clear of the temples rising in these years
    .filter(([x, z]) => [WAT_PHOCHAI, WAT_MAHACHAI].every(([wx, wz]) => Math.hypot(x - wx, z - wz) > 1.0));
/** the prince's pavilion: in front of him and to the right as the camera sees it (the side he faces), clear of him and of
 * the lane behind him where the column stands */
export const PAVILION: P = (() => {
  const right: P = [CAMV[1], -CAMV[0]];
  return [CAMP_C[0] + right[0] * 1.9 + CAMV[0] * 0.8, CAMP_C[1] + right[1] * 1.9 + CAMV[1] * 0.8];
})();
const offPavilion = ([x, z]: P) => Math.hypot(x - PAVILION[0], z - PAVILION[1]) > 0.95;
export const TENTS: P[] = [...ringAt(2.6, 18, 0, 0.9, 0.9), ...ringAt(3.3, 22, 0.5, 0.86, 0.9, 1.2)].filter(offPavilion);
/** the banners round him */
export const BANNERS: P[] = ringAt(2.15, 12, 0.25, 0.3, 0.85, 1.3).filter(offPavilion);
/** the camp goes up round him and stays standing while the drone rises north off it (12.6-13.9 s): it is out of the
 * bottom of the frame by ~13.4 s and only then taken away (13.75-13.9 s), before the year jumps to 2300 */
export const tentK = (t: number, _i = 0) => {
  const k = beatK('camp', t);
  return k < 0.28 || k > 1 ? 0 : smooth((k - 0.28) / 0.2) * (1 - smooth((t - 13.75) / 0.15));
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
    // the prince on his war elephant, the subject of the camp beat (~1.8 long, ~1.9 tall with the parasol)
    id: 'king',
    during: [9.0, 12.9],
    size: 1.8,
    minInFrame: 0.8,
    at: (t) => {
      const p = kingAt(t);
      return armyK(t) > 0.05 ? [p.x, 0.8, p.z] : null;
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
