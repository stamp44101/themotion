// Pure position math for Kamphaeng Phet's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  CARRY, CHUM_LANDING, COVER_AT, COVER_L, NAKHON_CHUM, PHOM_PHET, PITS, RAFT_LANE, RELIC_LANE, RIVERFRONT, ROYAL_LANDING,
  ROYAL_LANE, WAT_CHANG_ROP, WAT_PHRA_KAEO,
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

// ------------------------------------------------------------------ the cover: the laterite elephant (style frame A)
/** the elephant stands through the cover, then sinks into the ground as the camera leaves (gone by 4.3 s) */
export const heroK = (t: number) => 1 - smooth((t - 3.3) / 1.0);
export {COVER_AT, COVER_L};

// ------------------------------------------------------------------ the relic: boats down the Ping to Nakhon Chum (1900)
const RELIC_L = lengthOf(RELIC_LANE);
/** the relic boat's distance along its lane: down the river, slowing to the landing */
const relicD = (t: number) => (0.15 + 0.85 * smooth((beatK('relic', t) + 0.05) / 0.62)) * RELIC_L;
export const relicBoatAt = (i: number, t: number) => {
  const k = beatK('relic', t);
  if (k < -0.1 || k > 1.08) return null;
  return along(RELIC_LANE, Math.max(0, relicD(t) - i * 1.6));
};
export const RELIC_BOATS = 3;
/** walkers on the south-west bank following the boats to the landing, then filing up to the chedi */
export const PILGRIMS = 12;
export const pilgrimAt = (i: number, t: number) => {
  const k = beatK('relic', t);
  if (k < -0.1 || k > 1.08) return null;
  const b = along(RELIC_LANE, Math.max(0, relicD(t) - 1.2 - (i % 4) * 0.5));
  // on the bank: 2.2 units off the lane, to its south-west side (the side Nakhon Chum is on)
  const off = 2.1 + (i % 3) * 0.35;
  const bank = {x: b.x - Math.cos(b.rot) * off, z: b.z + Math.sin(b.rot) * off};
  const up = smooth((k - 0.62) / 0.3);
  const ring = (i / PILGRIMS) * Math.PI * 2;
  const dest = {x: NAKHON_CHUM[0] + Math.cos(ring) * 1.6, z: NAKHON_CHUM[1] + Math.sin(ring) * 1.2};
  return {x: lerp(bank.x, dest.x, up), z: lerp(bank.z, dest.z, up), rot: b.rot};
};
/** the relic chedi at Nakhon Chum rises once the boats land; the bodhi sapling beside it grows */
export const chumChediK = (t: number, Y: number) => (Y > 1358 ? 1 : Y < 1356.5 ? 0 : smooth((beatK('relic', t) - 0.5) / 0.4));
/** the Nakhon Chum chedi rebuilt in the Mon-Burmese style by the teak traders (2414-2449) */
export const burmeseK = (t: number, Y: number) => (Y > 1903 ? 1 : Y < 1859 ? 0 : smooth((beatK('timber', t) - 0.35) / 0.45));
export {CHUM_LANDING, NAKHON_CHUM};

// ------------------------------------------------------------------ the wall: laterite cut on the rise, carried to the wall
const CARRY_L = lengthOf(CARRY);
export const CARRIERS = 12;
/** carriers loop from the pits down to the north wall with a block on the shoulder pole, and walk back empty */
export const carrierAt = (i: number, t: number) => {
  const k = beatK('wall', t);
  if (k < -0.05 || k > 1.05) return null;
  const ph = (t * 0.32 + i / CARRIERS) % 1;
  const out = ph < 0.5;
  const u = out ? ph / 0.5 : 1 - (ph - 0.5) / 0.5;
  const p = along(CARRY, u * CARRY_L);
  const side = out ? 0.35 : -0.35;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: out ? p.rot : p.rot + Math.PI, load: out};
};
export const CUTTERS = 9;
/** the cutters stand at the pits, swinging */
export const cutterAt = (i: number): P => {
  const p = PITS[i % PITS.length];
  const a = (i / CUTTERS) * Math.PI * 2;
  return [p[0] + Math.cos(a) * 0.9, p[1] + Math.sin(a) * 0.6];
};
/** the pits open with the wall and grass over once the walls are done */
export const pitK = (Y: number) => smooth((Y - 1358) / 15) * (1 - smooth((Y - 1560) / 40));
/** Phom Phet, the corner fort on the north wall, goes up with the wall */
export const fortK = (Y: number) => smooth((Y - 1392) / 22);
/** the temples in the walls and on the rise: Wat Phra Kaeo and Wat Phra That with the wall, Wat Chang Rop after it */
export const kaeoK = (Y: number) => smooth((Y - 1400) / 40);
export const changRopK = (Y: number) => smooth((Y - 1478) / 40);
export {PHOM_PHET, WAT_CHANG_ROP, WAT_PHRA_KAEO};

// ------------------------------------------------------------------ the ruin: the people leave by boat down the Ping
const EXODUS: P[] = [[-5.6, 4.9], [-2.4, 7.4], [0.6, 10.4], [3.6, 14.6]];
const EXODUS_L = lengthOf(EXODUS);
export const EXODUS_BOATS = 4;
export const exodusAt = (i: number, t: number) => {
  const k = beatK('ruin', t);
  const u = (k - 0.1 - i * 0.1) / 0.75;
  if (u < 0 || u > 1) return null;
  return along(EXODUS, smooth(u) * EXODUS_L);
};
/** the temples lose their spires once the town is empty */
export const brokenK = (Y: number) => smooth((Y - 1775) / 12);

// ------------------------------------------------------------------ the timber: teak rafts down the Ping
const RAFT_L = lengthOf(RAFT_LANE);
export const RAFTS = 5;
export const raftAt = (i: number, t: number) => {
  const k = beatK('timber', t);
  if (k < -0.08 || k > 1.08) return null;
  // they come round from the north in a string, 4.2 units apart, drifting down at a steady pace
  const d = 36 + (k + 0.08) * 16 - i * 3.6;
  if (d < 0 || d > RAFT_L) return null;
  return along(RAFT_LANE, d);
};
/** the riverside houses of the revived town, south of the walls (Rama V era) */
export const RIVER_HOUSES: P[] = [
  [7.2, 11.4], [8.0, 13.0], [8.3, 14.8], [7.2, 9.6], [6.2, 12.6], [8.6, 16.6], [6.0, 9.0], [5.4, 10.6], [9.2, 17.4], [10.6, 19.2],
];
export const riverHouseK = (j: number, Y: number) => smooth((Y - 1858 - j * 3.5) / 6);

// ------------------------------------------------------------------ the royal visit: the barge up the Ping (2449)
const ROYAL_L = lengthOf(ROYAL_LANE);
export const royalAt = (i: number, t: number) => {
  const k = beatK('royal', t);
  if (k < -0.08 || k > 1.08) return null;
  const d = smooth((k + 0.05) / 0.7) * ROYAL_L - i * 1.7;
  return along(ROYAL_LANE, Math.max(0, d));
};
export const ROYAL_BOATS = 4;
export const WELCOME = 16;
/** the crowd on the bank at the town landing */
export const welcomeAt = (i: number, t: number): P => {
  const r = 1.1 + (i % 3) * 0.45;
  const a = -1.2 + (i / WELCOME) * 2.6 + Math.sin(t * 0.8 + i) * 0.04;
  return [ROYAL_LANDING[0] + 0.4 + Math.cos(a) * r, ROYAL_LANDING[1] + Math.sin(a) * r * 0.9];
};
export {ROYAL_LANDING, RIVERFRONT};

// ------------------------------------------------------------------ UNESCO: visitors on the park's lanes
const PARK_LANE: P[] = [[-7.6, -2.6], [-4.4, -2.4], [-1.6, -1.2], [1.2, -0.6], [4.0, 0.0], [7.4, 1.6], [10.4, 3.0]];
const PARK_L = lengthOf(PARK_LANE);
export const VISITORS = 14;
export const visitorAt = (i: number, t: number) => {
  const d = (((t * 0.45 + i * (PARK_L / VISITORS)) % PARK_L) + PARK_L) % PARK_L;
  const p = along(PARK_LANE, i % 2 ? d : PARK_L - d);
  const s = i % 2 ? 0.3 : -0.3;
  return {x: p.x + Math.cos(p.rot) * s, z: p.z - Math.sin(p.rot) * s, rot: i % 2 ? p.rot : p.rot + Math.PI};
};
export const parkK = (Y: number) => smooth((Y - 1986) / 4);

// ------------------------------------------------------------------ the festival: banana floats into Wat Phra Kaeo
const PARADE: P[] = [[6.0, 5.2], [5.0, 3.6], [3.6, 2.4], [2.0, 1.6], [0.6, 1.3]];
const PARADE_L = lengthOf(PARADE);
export const FLOATS = 4;
export const floatAt = (i: number, t: number) => {
  const k = beatK('fest', t);
  if (k < -0.05 || k > 1.05) return null;
  const d = smooth((k + 0.05) / 0.8) * (PARADE_L + 3 * 1.5) - i * 1.5;
  if (d < 0) return null;
  return along(PARADE, Math.min(PARADE_L, d));
};
export const FEST_CROWD = 26;
export const festCrowdAt = (i: number, t: number): P => {
  const a = (i / FEST_CROWD) * Math.PI * 2 + t * 0.1 * (i % 2 ? 1 : -1);
  const r = 2.0 + (i % 3) * 0.4;
  return [WAT_PHRA_KAEO[0] - 0.4 + Math.cos(a) * r, WAT_PHRA_KAEO[1] - 0.6 + Math.sin(a) * r * 0.55];
};
export const festK = (t: number, Y: number) => (Y < 1991.5 ? 0 : smooth((beatK('fest', t) + 0.1) / 0.2));
/** the callback: the laterite elephant laid again north of the wall, then alive (seconds into the beat) */
export const CALLBACK_AT: P = [4.4, -7.2];
export const CALLBACK_L = 6.0;
export const callbackT = (t: number) => t - STORY.at('fest')[0] - 0.6;
/** after the beat the elephant stands on (a statue) and fades by the finale card */
export const callbackK = (t: number, Y: number) => (Y < 1991.5 ? 0 : 1 - smooth((t - 57.0) / 1.2));

export const ACTORS: Actor[] = [
  {id: 'elephant', role: 'hero', during: [0, 3.0], size: COVER_L * 0.3, tall: COVER_L * 0.75, at: () => [COVER_AT[0], COVER_L * 0.3, COVER_AT[1]]},
  ...Array.from({length: 2}, (_, i): Actor => ({
    id: `relicboat${i}`,
    during: [3.6, 8.6],
    size: 0.9,
    minInFrame: 0.7,
    at: (t) => {
      const p = relicBoatAt(i, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  })),
  {
    id: 'carriers',
    during: [9.4, 14.8],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = carrierAt(2, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'exodus',
    during: [16.6, 19.4],
    size: 0.9,
    minInFrame: 0.6,
    at: (t) => {
      const p = exodusAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'raft',
    during: [21.0, 26.0],
    size: 1.15,
    minInFrame: 0.7,
    at: (t) => {
      const p = raftAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'royalbarge',
    during: [26.8, 31.8],
    size: 1.2,
    minInFrame: 0.7,
    at: (t) => {
      const p = royalAt(0, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  {id: 'forest', during: [17.0, 20.6], size: 5, at: (_t, c) => (c.Y > 1764 && c.Y < 1810 ? [0, 0.8, 0] : null)},
  {id: 'sprawl', during: [33.2, 40.2], size: 10, at: () => [14, 0.5, 18]},
  {
    id: 'visitors',
    during: [41.0, 46.2],
    size: 1.0,
    at: (t) => {
      const p = visitorAt(3, t);
      return [p.x, 0.4, p.z];
    },
  },
  {id: 'elephant-back', role: 'callback', during: [47.4, 54.0], size: CALLBACK_L * 0.3, tall: CALLBACK_L * 0.7, at: () => [CALLBACK_AT[0], CALLBACK_L * 0.3, CALLBACK_AT[1]]},
  {
    id: 'floats',
    during: [47.0, 52.0],
    size: 0.9,
    at: (t) => {
      const p = floatAt(0, t);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
];
