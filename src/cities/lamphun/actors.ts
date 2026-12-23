// Pure position math for Lamphun's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  ARMY_LANE, BOAT_LANE, COVER_AT, KU_KUT, COVER_H, COVER_W, GATE_N, LANDING, MONUMENT, WAT_CHANG_RONG, NRIE, NRIE_GATE, OLD_CITY, RAIL, STATION, THA_NANG, TRUCK_LANE, WAT_PHRA_THAT,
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
/** distance along a polyline of the point on it nearest p */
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

// ------------------------------------------------------------------ the cover: the giant queen tracing the conch city
/** the queen stands through the cover, then sinks and shrinks as the camera leaves (gone by 4.3 s) */
export const heroK = (t: number) => 1 - smooth((t - 3.2) / 1.0);
/** how much of the conch outline her finger has drawn: a third at frame 0, closed by 2.6 s */
export const traceF = (t: number) => 0.32 + 0.68 * smooth(t / 2.6);
const CITY_RING: P[] = [...OLD_CITY, OLD_CITY[0]];
export const CITY_RING_L = lengthOf(CITY_RING);
/** the point on the conch outline the beam is drawing at */
export const traceAt = (t: number) => along(CITY_RING, traceF(t) * CITY_RING_L);
export {CITY_RING, COVER_AT, COVER_H, COVER_W};
/** the queen's right shoulder (she faces east, +x; her right is +z) */
export const SHOULDER: [number, number, number] = [COVER_AT[0] + 0.01 * COVER_H * COVER_W, 0.69 * COVER_H, COVER_AT[1] + 0.08 * COVER_H * COVER_W];
export const ARM_L = 0.32 * COVER_H;
/** her fingertip: the arm points from the shoulder at the drawing point */
export const fingerAt = (t: number): [number, number, number] => {
  const p = traceAt(t);
  const d = [p.x - SHOULDER[0], -SHOULDER[1], p.z - SHOULDER[2]];
  const n = Math.hypot(d[0], d[1], d[2]);
  return [SHOULDER[0] + (d[0] / n) * ARM_L, SHOULDER[1] + (d[1] / n) * ARM_L, SHOULDER[2] + (d[2] / n) * ARM_L];
};

// ------------------------------------------------------------------ queen: Chamadevi's boats up the Kuang (from frame 0)
const BOAT_L = lengthOf(BOAT_LANE);
/** the boats come up the Kuang from the south-west edge of the shot and slow to the landing below the city site */
const boatD = (t: number) => (0.05 + 0.95 * smooth((t - 0.5) / 7.6)) * BOAT_L;
export const BOATS = 4;
export const boatAt = (i: number, t: number) => {
  if (t > 10.2) return null;
  return along(BOAT_LANE, Math.max(0, boatD(t) - i * 2.0));
};
/** the boats fade once they have landed, before the city beat's camera leaves */
export const boatK = (t: number) => 1 - smooth((t - 9.0) / 1.1);
/** the party walks up from the landing to the city site; the people of the plain wait there */
export const PARTY = 14;
export const partyAt = (i: number, t: number) => {
  const k = beatK('queen', t);
  const up = smooth((k - 0.7) / 0.3);
  const a = (i / PARTY) * Math.PI * 1.6 - 0.8;
  const r = 0.7 + (i % 3) * 0.3;
  const from: P = [LANDING[0] - 0.55 - (i % 4) * 0.22, LANDING[1] - 0.6 + Math.floor(i / 4) * 0.4];
  const to: P = [-0.6 + Math.cos(a) * r, 0.6 + Math.sin(a) * r];
  return {x: lerp(from[0], to[0], up), z: lerp(from[1], to[1], up), rot: Math.atan2(to[0] - from[0], to[1] - from[1])};
};
export const partyK = (t: number) => (t < 6.6 || t > 11.4 ? 0 : smooth((t - 6.6) / 1.0) * (1 - smooth((t - 10.4) / 1.0)));

// ------------------------------------------------------------------ city: the moat dug round the conch, the wall raised
/** how far round the moat the diggers have got (0..1 of its length) */
export const moatF = (t: number, Y: number) => (Y > 894 ? 1 : Y < 669 ? 0 : smooth((beatK('city', t) - 0.04) / 0.8));
export const DIGGERS = 10;
/** Ku Kut (Wat Chamathewi), the stepped chedi west of the city */
export const kuKutK = (Y: number) => smooth((Y - 780) / 60);
/** the city's temples go up after the wall: Wat Chang Rong, Wat Chang Si, Wat Mahawan */
export const templesK = (Y: number) => smooth((Y - 760) / 90);
/** the town inside the wall: wooden Lanna houses built through the city beat, concrete shophouses from the 1950s.
 *  A grid inside the wall with the temple grounds, the monument and the two cross streets left open. */
const inPoly = (pts: P[], x: number, z: number) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};
const edgeDist = (pts: P[], x: number, z: number) => {
  let best = Infinity;
  for (let i = 0; i < pts.length; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[(i + 1) % pts.length];
    const dx = bx - ax;
    const dz = bz - az;
    const u = clamp01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
    best = Math.min(best, Math.hypot(ax + dx * u - x, az + dz * u - z));
  }
  return best;
};
const OPEN: [number, number, number][] = [
  [WAT_CHANG_RONG[0], WAT_CHANG_RONG[1], 0.75],
  [MONUMENT[0], MONUMENT[1], 0.85],
  [0, -4.85, 1.3], // the north bastion
  [0, 4.85, 1.3], // the south bastion
];
export const CITY_HOUSES: {x: number; z: number; built: number; modern: number; r: number}[] = (() => {
  const out: {x: number; z: number; built: number; modern: number; r: number}[] = [];
  let n = 0;
  for (let z = -4.4; z <= 4.8; z += 0.72)
    for (let x = -3.6; x <= 1.4; x += 0.72) {
      const j = Math.sin(n * 12.9898) * 43758.5453;
      const jx = (j - Math.floor(j) - 0.5) * 0.16;
      const hx = x + jx;
      const hz = z - jx * 0.7;
      n++;
      if (!inPoly(OLD_CITY, hx, hz) || edgeDist(OLD_CITY, hx, hz) < 0.7) continue;
      // the chedi's cloister and viharn, the street east to Tha Nang gate, the street north-south
      if (hx > -1.25 && hx < 1.75 && Math.abs(hz) < 1.25) continue;
      if (Math.abs(hz - 0.2) < 0.32 || Math.abs(hx + 1.55) < 0.28) continue;
      if (OPEN.some(([ox, oz, r]) => Math.hypot(hx - ox, hz - oz) < r)) continue;
      const k = out.length;
      out.push({x: hx, z: hz, built: 780 + ((k * 37) % 100), modern: 1950 + ((k * 13) % 30), r: (k * 1.7) % Math.PI});
    }
  return out;
})();
export const houseK = (Y: number, b: number) => smooth((Y - b) / 12);
export const modernK = (Y: number, m: number) => smooth((Y - m) / 4);

// ------------------------------------------------------------------ relic: the relic found, the first chedi raised
export const relicK = (t: number, Y: number) => (Y > 1100 ? 1 : Y < 895 ? 0 : smooth((beatK('relic', t) - 0.3) / 0.5));
/** the glow where the relic is found (before the chedi covers it) */
export const glowK = (t: number) => {
  const k = beatK('relic', t);
  return k < -0.05 || k > 1 ? 0 : smooth((k + 0.05) / 0.2) * (1 - smooth((k - 0.45) / 0.25));
};
export const FAITHFUL = 16;
export const faithfulAt = (i: number, t: number): P => {
  const k = beatK('relic', t);
  const a = (i / FAITHFUL) * Math.PI * 2;
  const r = lerp(3.2, 1.5 + (i % 2) * 0.3, smooth(k / 0.4));
  return [WAT_PHRA_THAT[0] + Math.cos(a) * r, WAT_PHRA_THAT[1] + Math.sin(a) * r];
};
export const faithfulK = (t: number) => {
  const k = beatK('relic', t);
  return k < -0.05 || k > 1.15 ? 0 : smooth((k + 0.05) / 0.15) * (1 - smooth((k - 0.95) / 0.18));
};

// ------------------------------------------------------------------ mangrai: the Lanna army to the north gate
const ARMY_L = lengthOf(ARMY_LANE);
/** the head of the Lanna column: down the west bank of the Kuang, halting before the north gate */
export const armyD = (t: number) => smooth((beatK('mangrai', t) + 0.1) / 0.6) * (ARMY_L - 0.6);
export const armyFront = (t: number) => along(ARMY_LANE, armyD(t));
/** the column strung out behind the front, two abreast on the lane (figures strung out, not stacked: lead review v1); the
 * two war elephants walk in it. Offsets back from the front, in units. */
export const ARMY_SOLDIERS: number[] = [];
export const ARMY_ELEPHANTS = [1.7, 5.3];
for (let o = 0, n = 0; n < 40; o += 0.42) {
  if (ARMY_ELEPHANTS.some((e) => Math.abs(o - e) < 0.7)) continue;
  ARMY_SOLDIERS.push(o, o);
  n += 2;
}
export const armyAt = (off: number, t: number) => {
  const d = armyD(t) - off;
  return d < 0 ? null : along(ARMY_LANE, d);
};
export const armyK = (t: number) => {
  const k = beatK('mangrai', t);
  return k < -0.15 || k > 1.2 ? 0 : smooth((k + 0.15) / 0.2) * (1 - smooth((k - 1.0) / 0.2));
};
/** the gate opens and the Lanna banners go up (the city taken by stratagem: no battle on screen) */
export const gateOpenK = (t: number, Y: number) => (Y > 1300 ? 1 : Y < 1270 ? 0 : smooth((beatK('mangrai', t) - 0.6) / 0.25));
export {GATE_N};

// ------------------------------------------------------------------ tilok: the chedi raised to 23 wa and plated in gold
export const tilokK = (t: number, Y: number) => (Y > 1525 ? 1 : Y < 1440 ? 0 : smooth((beatK('tilok', t) - 0.05) / 0.6));
export const goldK = (t: number, Y: number) => (Y > 1525 ? 1 : Y < 1440 ? 0 : smooth((beatK('tilok', t) - 0.45) / 0.4));
export const PLATERS = 12;
/** carriers bring the gold plates from the east gate to the chedi and walk back */
export const platerAt = (i: number, t: number) => {
  const ph = (t * 0.28 + i / PLATERS) % 1;
  const out = ph < 0.5;
  const u = smooth(out ? ph / 0.5 : 1 - (ph - 0.5) / 0.5);
  const side = ((i % 3) - 1) * 0.25;
  const from: P = [THA_NANG[0] - 0.4, THA_NANG[1] + side];
  const to: P = [WAT_PHRA_THAT[0] + 1.0, WAT_PHRA_THAT[1] + side];
  return {x: lerp(from[0], to[0], u), z: lerp(from[1], to[1], u), rot: out ? -Math.PI / 2 : Math.PI / 2, load: out};
};
export const platerK = (t: number) => {
  const k = beatK('tilok', t);
  return k < -0.1 || k > 1.1 ? 0 : smooth((k + 0.1) / 0.15) * (1 - smooth((k - 0.92) / 0.18));
};

// ------------------------------------------------------------------ rail: the line laid, the train into Lamphun station
/** the line is laid inside the beat (the counter jumps from 1525 to 1915: nothing pops) */
export const railK = (t: number, Y: number) => (Y > 1923 ? 1 : Y < 1915 ? 0 : smooth((beatK('rail', t) + 0.02) / 0.3));
/** the train's run: in from the south-east, over the Kuang, stopping at the station, then on north off the tile */
const RAIL_N: P[] = [...RAIL].reverse();
const RAIL_LEN = lengthOf(RAIL_N);
const STOP_D = atAlong(RAIL_N, [14.14, -18.2]);
const START_D = atAlong(RAIL_N, [24.0, 7.3]);
export const trainD = (t: number) => {
  const [a] = STORY.at('rail');
  const u = t - a;
  if (u < 1.2) return -1;
  if (u < 4.4) return lerp(START_D, STOP_D, smooth((u - 1.2) / 3.2));
  if (u < 5.0) return STOP_D;
  return STOP_D + (u - 5.0) ** 2 * 3;
};
export const trainAt = (t: number) => {
  const d = trainD(t);
  if (d < 0 || d > RAIL_LEN - 0.5) return null;
  return along(RAIL_N, d);
};
export const TRAIN_CARS = 4;
/** the cars follow the engine along the line */
export const trainCarAt = (j: number, t: number) => {
  const d = trainD(t);
  if (d < 0) return null;
  const dc = d - 1.15 - j * 0.85;
  if (dc < 0 || dc > RAIL_LEN - 0.5) return null;
  return along(RAIL_N, dc);
};
export {RAIL_N, STATION};

// ------------------------------------------------------------------ nrie: the estate's factories, trucks on Highway 11
export const nrieK = (t: number, Y: number) => (Y > 1986 ? 1 : Y < 1984.9 ? 0 : smooth((beatK('nrie', t) + 0.1) / 0.5));
/** factory blocks inside the estate (x, z, w, l, h) */
export const FACTORIES: [number, number, number, number, number][] = (() => {
  const out: [number, number, number, number, number][] = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 5; j++) {
      const x = NRIE.x0 + 1.6 + i * 2.7;
      const z = NRIE.z0 + 1.8 + j * 3.2;
      out.push([x, z, 2.0, 2.4, 0.5 + ((i * 7 + j * 3) % 4) * 0.12]);
    }
  return out;
})();
const LANE_L = lengthOf(TRUCK_LANE);
const GATE_L = lengthOf(NRIE_GATE);
export const TRUCKS = 6;
/** trucks run both ways on Highway 11 past the estate; the last two shuttle in and out of its gate */
export const truckAt = (i: number, t: number) => {
  if (i >= TRUCKS - 2) {
    const ph = ((t - 44) * 0.16 + (i - (TRUCKS - 2)) * 0.5) % 1;
    const inb = ph < 0.5;
    const u = smooth(inb ? ph / 0.5 : 1 - (ph - 0.5) / 0.5);
    const p = along(NRIE_GATE, u * (GATE_L - 0.6) + 0.3);
    const off = inb ? 0.18 : -0.18;
    return {x: p.x + Math.cos(p.rot) * off, z: p.z - Math.sin(p.rot) * off, rot: inb ? p.rot : p.rot + Math.PI};
  }
  const dir = i % 2;
  const base = (t * 2.0 + i * (LANE_L / 4)) % LANE_L;
  const d = dir ? base : LANE_L - base;
  const p = along(TRUCK_LANE, d);
  const off = dir ? 0.2 : -0.2;
  return {x: p.x + Math.cos(p.rot) * off, z: p.z - Math.sin(p.rot) * off, rot: dir ? p.rot : p.rot + Math.PI};
};
export const WORKERS = 18;
export const workerAt = (i: number, t: number) => {
  const lane: P[] = [[NRIE.x0 + 0.6, NRIE.z1 - 1.0], [NRIE.x0 + 0.6, NRIE.z0 + 1.0]];
  const L = lengthOf(lane);
  const d = (t * 0.5 + i * (L / WORKERS)) % L;
  const p = along(lane, i % 2 ? d : L - d);
  return {x: p.x + (i % 3) * 0.18, z: p.z, rot: i % 2 ? p.rot : p.rot + Math.PI};
};

// ------------------------------------------------------------------ fest: สรงน้ำพระธาตุ, the queen's statue returns
export const festK = (t: number, Y: number) => (Y < 1986 ? 0 : smooth((beatK('fest', t) + 0.1) / 0.2));
export const FEST_CROWD = 30;
export const festCrowdAt = (i: number, t: number): P => {
  const a = (i / FEST_CROWD) * Math.PI * 2 + t * 0.08 * (i % 2 ? 1 : -1);
  const r = 2.2 + (i % 3) * 0.35;
  return [WAT_PHRA_THAT[0] + Math.cos(a) * r, WAT_PHRA_THAT[1] + Math.sin(a) * r];
};
/** the water procession in from the east gate, round the chedi */
export const BEARERS = 10;
const WATER_LANE: P[] = [[THA_NANG[0] - 0.3, THA_NANG[1]], [1.0, 0.25], [0.0, 1.35], [-1.35, 0.0], [0.0, -1.35], [1.35, 0.0]];
const WATER_L = lengthOf(WATER_LANE);
export const bearerAt = (i: number, t: number) => {
  const k = beatK('fest', t);
  const d = smooth((k + 0.05) / 0.85) * (WATER_L + BEARERS * 0.45) - i * 0.45;
  if (d < 0) return null;
  return along(WATER_LANE, Math.min(WATER_L, d));
};
/** the callback: the queen's statue rises at the monument (seconds into the beat) */
export const callbackT = (t: number) => t - STORY.at('fest')[0] - 0.4;
export const CALLBACK_H = 4.0;
export const callbackK = (t: number, Y: number) => (Y < 1986 ? 0 : smooth(callbackT(t) / 1.6));
export {MONUMENT};

export const ACTORS: Actor[] = [
  // she is 26 units tall and about 7 across: the half-size is taken across her robe and raised arm
  {id: 'queen', role: 'hero', during: [0, 3.0], size: COVER_H * 0.28, tall: COVER_H * 0.48, at: () => [COVER_AT[0], COVER_H * 0.5, COVER_AT[1]]},
  ...Array.from({length: 2}, (_, i): Actor => ({
    id: `boat${i}`,
    during: [3.4, 8.2],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = boatAt(i, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  })),
  {
    id: 'diggers',
    during: [8.8, 11.6],
    size: 1.0,
    minInFrame: 0.6,
    at: (t, c) => {
      const f = moatF(t, c.Y);
      return f > 0.02 && f < 0.99 ? [0, 0.4, 0] : null;
    },
  },
  {id: 'kukut', during: [12.8, 16.2], size: 1.4, at: (_t, c) => (kuKutK(c.Y) > 0.02 ? [KU_KUT[0], 1.0, KU_KUT[1]] : null)},
  {
    id: 'faithful',
    during: [17.0, 20.6],
    size: 1.2,
    at: (t) => {
      const [x, z] = faithfulAt(0, t);
      return faithfulK(t) > 0.05 ? [x, 0.4, z] : null;
    },
  },
  {
    id: 'army',
    during: [21.2, 25.4],
    size: 2.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = armyFront(t);
      return armyK(t) > 0.05 ? [p.x, 0.6, p.z] : null;
    },
  },
  {
    id: 'platers',
    during: [26.2, 30.4],
    size: 1.0,
    at: (t) => {
      const p = platerAt(2, t);
      return platerK(t) > 0.05 ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'train',
    during: [32.2, 36.2],
    size: 1.4,
    minInFrame: 0.6,
    at: (t) => {
      const p = trainAt(t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'sprawl', during: [37.0, 43.6], size: 10, at: () => [6, 0.5, 8]},
  {
    id: 'trucks',
    during: [44.6, 48.2],
    size: 1.2,
    at: (t) => {
      const p = truckAt(TRUCKS - 1, t);
      return [p.x, 0.4, p.z];
    },
  },
  {id: 'queen-back', role: 'callback', during: [49.2, 54.0], size: CALLBACK_H * 0.25, tall: CALLBACK_H, at: () => [MONUMENT[0], CALLBACK_H * 0.5, MONUMENT[1]]},
  {
    id: 'bearers',
    during: [49.0, 53.6],
    size: 1.0,
    at: (t) => {
      const p = bearerAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
];
