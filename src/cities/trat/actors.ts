// Pure position math for Trat's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  BANGPHRA, BATTLE, BEACH, CENTREPOINT, DAN_KHAO, FALLS, FLAG, HALL, HERO_AT, HERO_S, JUNKS_AT, LANDING, MARKET, MOUTH, PIER_HEAD,
  PIER_ROOT, TAN_MAYOM, coastX, TRAT_RIVER, inSea,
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
/** everything of a close beat shrinks away over ~0.9 s after its beat ends (never gone in one frame) */
export const fadeAfter = (id: string, t: number) => 1 - smooth((t - STORY.at(id)[1] + 0.1) / 0.9);
/** and grows in over ~0.6 s from shortly before its beat starts */
export const fadeIn = (id: string, t: number, lead = 0.6) => smooth((t - STORY.at(id)[0] + lead) / 0.6);

// ------------------------------------------------------------------ the cover: the giant elephant wading toward เกาะช้าง
/** it walks west through the bay (~2.4 units a second at legend scale), raising its trunk and spraying */
export const giantAt = (t: number) => {
  const u = Math.min(t, 4.2);
  return {x: HERO_AT[0] + 2.5 - u * 2.4, z: HERO_AT[1] - 0.2 * u, rot: -Math.PI / 2 - 0.08, step: Math.sin(t * 3.2)};
};
/** the trunk lifts from 0.3 s and sprays at ~1.2 s and ~2.4 s */
export const trunkK = (t: number) => smooth((t - 0.3) / 0.8) * (1 - 0.3 * smooth((t - 1.8) / 0.4)) + 0.3 * smooth((t - 2.2) / 0.4);
export const sprayK = (t: number) => Math.max(smooth((t - 1.0) / 0.25) * (1 - smooth((t - 1.6) / 0.4)), smooth((t - 2.3) / 0.25) * (1 - smooth((t - 2.9) / 0.4)));
/** the giant sinks into the bay as the camera leaves for the estuary (gone by 4.2 s; never in one frame) */
export const heroK = (t: number) => 1 - smooth((t - 3.3) / 0.9);

// ------------------------------------------------------------------ ราว 2310: Taksin's boats take the junks at ปากน้ำตราด
/** the junks at anchor in the estuary off the river mouth (all in the sea) */
export const JUNKS: P[] = ([[-1.2, 0.2], [0.4, -0.8], [1.4, 0.8], [-0.2, 1.6]] as P[]).map(([dx, dz]) => [JUNKS_AT[0] + dx, JUNKS_AT[1] + dz] as P);
/** the war boats come down แม่น้ำตราด from the canal's mouth and fan out round the junks */
const DOWN: P[] = [[14.7, 10.4], [16.1, 14.1], [19.2, 16.3], [MOUTH[0], MOUTH[1]]];
const DOWN_L = lengthOf(DOWN);
export const WAR_BOATS = 6;
/** where each boat ends: a ring round the junks */
const RING: P[] = Array.from({length: WAR_BOATS}, (_, i) => {
  const a = -2.4 + (i / (WAR_BOATS - 1)) * 3.6;
  return [JUNKS_AT[0] + Math.sin(a) * 2.6, JUNKS_AT[1] + 0.3 - Math.cos(a) * 2.2] as P;
});
export const warBoatAt = (i: number, t: number) => {
  const k = beatK('taksin', t);
  if (k < -0.15 || k > 1.25) return null;
  const d = smooth((k + 0.1 - i * 0.03) / 0.45) * (DOWN_L + WAR_BOATS * 2.1) - i * 2.1;
  if (d < DOWN_L) {
    const p = along(DOWN, Math.max(0, d));
    return {...p, paddle: true};
  }
  const u = smooth((k - 0.42 - i * 0.03) / 0.3);
  const from = MOUTH;
  const to = RING[i];
  return {x: lerp(from[0], to[0], u), z: lerp(from[1], to[1], u), rot: Math.atan2(to[0] - from[0], to[1] - from[1]), paddle: u < 0.98};
};
/** the junks strike their sails once they are surrounded (they give in; shown as no more than that) */
export const sailK = (t: number) => 1 - smooth((beatK('taksin', t) - 0.72) / 0.2);
/** after the beat the junks sail off with the fleet (west, out of the estuary), shrinking away */
export const junkAt = (j: number, t: number) => {
  const [jx, jz] = JUNKS[j];
  const u = smooth((beatK('taksin', t) - 0.9) / 0.6);
  return {x: jx - u * 1.5, z: jz + u * 2.5, rot: Math.PI * 0.85 + j * 0.2 * (1 - u)};
};

// ------------------------------------------------------------------ the canal port on คลองบางพระ (19th century)
/** shophouses along both banks of the canal's town reach, in the order they go up (the counter runs 1830-1890) */
const REACH: P[] = BANGPHRA.slice(1, 6);
export const SHOPS: {x: number; z: number; rot: number}[] = (() => {
  const out: {x: number; z: number; rot: number}[] = [];
  const L = lengthOf(REACH);
  for (let d = 0.5; d < L - 0.3; d += 0.62)
    for (const side of [1, -1]) {
      const p = along(REACH, d);
      const off = 1.0;
      out.push({x: p.x + Math.cos(p.rot) * off * side, z: p.z - Math.sin(p.rot) * off * side, rot: p.rot + (side > 0 ? -Math.PI / 2 : Math.PI / 2)});
    }
  return out.filter((s) => Math.hypot(s.x - HALL[0], s.z - HALL[1]) > 1.4 && Math.hypot(s.x - LANDING[0], s.z - LANDING[1]) > 0.7);
})();
/** shophouse j stands from its year on (a few before the beat, most during it); they stay */
export const shopK = (j: number, n: number, Y: number) => smooth((Y - (1826 + (j / n) * 60)) / 5);
/** canal boats paddling both ways along the town reach, loaded with fruit */
const REACH_L = lengthOf(REACH);
export const CANAL_BOATS = 6;
export const canalBoatAt = (i: number, t: number) => {
  const dir = i % 2 ? -1 : 1;
  const u = ((t * 0.18 + i * 0.37) % 1 + 1) % 1;
  const d = dir > 0 ? u * REACH_L : (1 - u) * REACH_L;
  const p = along(REACH, d);
  const side = dir * 0.1;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: dir > 0 ? p.rot : p.rot + Math.PI};
};
/** people at the market landing (Pier 112's reach) */
export const MARKET_PEOPLE: P[] = Array.from({length: 12}, (_, i) => [MARKET[0] - 0.9 + (i % 4) * 0.22 - 0.4, MARKET[1] + 0.5 + Math.floor(i / 4) * 0.22] as P);

// ------------------------------------------------------------------ 2447: the French land and march to the hall
/** the French steam launch comes up the canal from the river to the landing */
const LAUNCH_IN: P[] = [[5.2, 5.2], [3.6, 3.4], [1.8, 2.8], [0.6, 1.4], [0.45, 1.15]];
const LAUNCH_L = lengthOf(LAUNCH_IN);
export const launchAt = (t: number) => {
  const k = beatK('french', t);
  const h = beatK('handover', t);
  if (k < -0.15) return null;
  if (h < 0.55) return {...along(LAUNCH_IN, smooth((k + 0.15) / 0.35) * LAUNCH_L), moving: k < 0.25};
  // at the handover they leave by it, back down the canal
  if (h > 1.25) return null;
  const back = [...LAUNCH_IN].reverse() as P[];
  return {...along(back, smooth((h - 0.6) / 0.5) * LAUNCH_L), moving: true};
};
/** the march from the landing to the hall; soldiers form two lines before the flagpole */
const MARCH: P[] = [[LANDING[0] - 0.1, LANDING[1] + 0.1], [-0.4, 1.9], [FLAG[0] + 0.1, FLAG[1] + 0.15]];
const MARCH_L = lengthOf(MARCH);
export const SOLDIERS = 12;
const formation = (i: number): P => [FLAG[0] + 0.3 + (i % 6) * 0.2 - 0.5, FLAG[1] + 0.45 + Math.floor(i / 6) * 0.24];
export const soldierAt = (i: number, t: number) => {
  const k = beatK('french', t);
  const h = beatK('handover', t);
  if (k < 0.2) return null;
  if (h < 0.3) {
    const d = smooth((k - 0.25) / 0.45) * (MARCH_L + 0.6) - i * 0.18;
    if (d < 0) return null;
    if (d < MARCH_L) return {...along(MARCH, d), walking: true};
    const f = formation(i);
    const u = smooth((d - MARCH_L) / 0.6);
    const e = MARCH[MARCH.length - 1];
    return {x: lerp(e[0], f[0], u), z: lerp(e[1], f[1], u), rot: Math.PI, walking: u < 0.98};
  }
  // they march back to the landing and board (gone by h 0.62)
  const back = [formation(i), ...[...MARCH].reverse()] as P[];
  const d = smooth((h - 0.3 - (i % 6) * 0.01) / 0.28) * lengthOf(back);
  if (h > 0.64) return null;
  return {...along(back, d), walking: true};
};
/** the flags on the pole: the Siamese elephant flag comes down when the French come and goes back up at the handover;
 *  the tricolour the reverse. 0 = at the foot (hidden), 1 = at the top */
export const flagK = (t: number, Y: number) => {
  const fr = smooth((beatK('french', t) - 0.45) / 0.17);
  const hd = smooth((beatK('handover', t) - 0.3) / 0.2);
  const siam = Y < 1899 ? 1 : Y > 1908 ? 1 : 1 - fr + hd;
  const france = Y < 1899 || Y > 1908 ? 0 : fr * (1 - smooth((beatK('handover', t) - 0.08) / 0.18));
  return {siam: clamp01(siam), france: clamp01(france)};
};
/** the Siamese procession at the handover: officials in white under a parasol, then soldiers, in from the road */
const PROC: P[] = [[-2.2, 6.0], [-1.7, 4.2], [-1.2, 3.0], [FLAG[0] - 0.1, FLAG[1] + 0.5]];
const PROC_L = lengthOf(PROC);
export const MARCHERS = 16;
export const marcherAt = (i: number, t: number) => {
  const h = beatK('handover', t);
  if (h < -0.1 || h > 1.25) return null;
  const d = smooth((h + 0.05) / 0.5) * PROC_L - (i === 0 ? 0 : 0.3 + Math.floor((i - 1) / 2) * 0.22);
  if (d < 0) return null;
  const p = along(PROC, Math.min(d, PROC_L));
  const side = i === 0 ? 0 : i % 2 ? 0.12 : -0.12;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, walking: d < PROC_L - 0.02};
};
/** townspeople lining the street to the hall (the handover was a festival) */
export const LINERS: P[] = Array.from({length: 14}, (_, i) => [(i % 2 ? -2.3 : -0.9) + (i % 4 < 2 ? 0 : 0.1), 3.0 + Math.floor(i / 2) * 0.42] as P);

// ------------------------------------------------------------------ 2484: the fleets meet off เกาะช้าง
/** the ships steam on arcs round the battle point: the Thai ships from the north, the French from the west */
export const SHIPS: {id: string; side: 'th' | 'fr'; L: number}[] = [
  {id: 'thonburi', side: 'th', L: 2.4},
  {id: 'chonburi', side: 'th', L: 1.4},
  {id: 'songkhla', side: 'th', L: 1.4},
  {id: 'lamotte', side: 'fr', L: 3.0},
  {id: 'sloop1', side: 'fr', L: 1.8},
  {id: 'sloop2', side: 'fr', L: 1.8},
];
export const shipAt = (i: number, t: number) => {
  const k = beatK('battle', t);
  if (k < -0.2 || k > 1.3) return null;
  const s = SHIPS[i];
  const j = i % 3;
  const u = clamp01(k + 0.15);
  // the Thai line weighs anchor off เกาะช้าง's south coast and steams west; the French line comes in from the west along the
  // tile's south edge heading east; the lines pass ~1.8 units apart (every point checked in the open sea)
  const x = s.side === 'th' ? BATTLE[0] + 2.5 - u * 3.0 - j * 0.7 : BATTLE[0] - 5.0 + u * 3.5 + j * 1.0;
  const z = s.side === 'th' ? BATTLE[1] - 0.4 + u * 0.3 - j * 0.35 : BATTLE[1] + 1.4 + j * 0.25;
  const rot = s.side === 'th' ? Math.atan2(-3.0, 0.3) : Math.atan2(3.5, 0);
  return inSea(x, z) ? {x, z, rot} : null;
};
/** the guns' smoke: soft puffs drifting off each line, no hits, no fire */
export const puffK = (i: number, t: number) => {
  const k = beatK('battle', t);
  const ph = ((k * 4 + i * 0.37) % 1 + 1) % 1;
  return k > 0.15 && k < 1.0 ? ph : -1;
};

// ------------------------------------------------------------------ 2525: the national park, ธารมะยม
/** a longtail brings visitors to the pier from the east; they walk up the stream to the falls */
const PK_BOAT: P[] = [[TAN_MAYOM[0] + 5.0, TAN_MAYOM[1] + 0.6], [TAN_MAYOM[0] + 1.2, TAN_MAYOM[1] + 0.3], [PIER_HEAD[0] + 0.25, PIER_HEAD[1] - 0.12]];
const PK_BOAT_L = lengthOf(PK_BOAT);
export const parkBoatAt = (t: number) => {
  const k = beatK('park', t);
  if (k < -0.15 || k > 1.25) return null;
  return {...along(PK_BOAT, smooth((k + 0.15) / 0.35) * PK_BOAT_L), moving: k < 0.2};
};
/** the pier: a deck on piers from the shore out to the boat */
export const PARK_PIER: [P, P] = [PIER_ROOT, PIER_HEAD];
const TRAIL: P[] = [PIER_HEAD, PIER_ROOT, [-49.2, 43.4], [FALLS[0] + 0.9, FALLS[1] - 0.1], [FALLS[0] + 0.55, FALLS[1] + 0.25]];
const TRAIL_L = lengthOf(TRAIL);
export const VISITORS = 9;
export const visitorAt = (i: number, t: number) => {
  const k = beatK('park', t);
  if (k < 0.22 || k > 1.25) return null;
  const d = smooth((k - 0.25) / 0.6) * TRAIL_L - i * 0.22;
  if (d < 0) return null;
  return {...along(TRAIL, Math.min(d, TRAIL_L - 0.05 * (i % 3))), walking: d < TRAIL_L - 0.1};
};

// ------------------------------------------------------------------ the strait: the car ferries (from the grow beat on)
const FERRY: P[] = [[CENTREPOINT[0] - 0.4, CENTREPOINT[1] + 0.6], [-50.0, 24.0], [-58.0, 30.0], [DAN_KHAO[0] + 0.6, DAN_KHAO[1] - 0.6]];
const FERRY_L = lengthOf(FERRY);
export const FERRIES = 2;
export const ferryAt = (i: number, t: number) => {
  // a crossing every ~11 s of clip, the two ferries in opposite directions; ferry 0 leaves the mainland at ~42.5 s so it is
  // mid-strait as the grow shot arrives over it
  const u = (((t - 42.5) / 11 + i * 0.5) % 1 + 1) % 1;
  const v = u < 0.5 ? smooth(u * 2) : smooth((1 - u) * 2);
  const p = along(FERRY, v * FERRY_L);
  return {...p, rot: p.rot + (u < 0.5 ? 0 : Math.PI)};
};
export const ferryK = (Y: number) => smooth((Y - 1984) / 3);

// ------------------------------------------------------------------ หาดทรายขาว: the resorts, the visitors, the elephant
/** resort bungalows behind the beach, in the order they go up (the grow beat), lit at dusk */
export const RESORT_LOTS: P[] = Array.from({length: 18}, (_, i) => {
  const z = 58.7 + Math.floor(i / 3) * 1.0 + (i % 3) * 0.25;
  return [coastX(z) + 2.0 + (i % 3) * 0.55, z] as P;
});
export const resortK = (j: number, n: number, Y: number) => smooth((Y - (1986 + (j / n) * 24)) / 3);
/** dusk over the payoff: 0 before the beach beat, 1 at its end */
export const duskK = (t: number) => smooth((t - STORY.at('beach')[0] + 0.4) / 3.5);
/** the callback: an elephant with its mahout walks the beach at the water's edge, north to south */
export const beachElephantAt = (t: number) => {
  const k = beatK('beach', t);
  const u = clamp01((k + 0.1) / 1.2);
  const z = 58.8 + u * 3.8;
  return {x: coastX(z) + 0.85, z, rot: Math.atan2(coastX(z + 0.5) - coastX(z), 0.5), step: Math.sin(t * 3.4)};
};
export const BEACH_PEOPLE: P[] = Array.from({length: 18}, (_, i) => {
  const z = 58.7 + i * 0.29;
  return [coastX(z) + 1.15 + ((i * 0.37) % 0.3), z] as P;
});
/** longtails pulled up at the water's edge, bows on the sand */
export const BEACH_BOATS: P[] = [59.2, 61.2, 63.1].map((z) => [coastX(z) - 0.45, z] as P);
/** the lamps along the top of the beach */
export const BEACH_LAMPS: P[] = Array.from({length: 7}, (_, i) => {
  const z = 58.8 + i * 0.85;
  return [coastX(z) + 1.55, z] as P;
});
/** the finale: the lights of the resorts and villages strung along เกาะช้าง's west coast (หาดทรายขาว, คลองพร้าว, ไก่แบ้, บางเบ้า
 *  are all on it), each a little inland of the waterline; found by scanning the sea polygon east from the tile's west edge */
export const WEST_LIGHTS: P[] = (() => {
  const out: P[] = [];
  for (let z = 37; z <= 85; z += 1.1) {
    let x = -75.8;
    while (x < -55 && inSea(x, z)) x += 0.1;
    if (x < -75.5 || x >= -55) continue;
    if (z > 57.6 && z < 65.2) continue; // หาดทรายขาว has its own resorts and lamps (the payoff)
    for (const d of [0.7, 1.6]) if (!inSea(x + d, z)) out.push([x + d, z + (d > 1 ? 0.45 : 0)]);
  }
  return out;
})();
/** the coast lights come on with the resorts (from the 1990s) and at night */
export const coastLitK = (Y: number) => smooth((Y - 1995) / 12);

/** junks and sails in the bay before the motor age, so the sea is not empty in the cover and the early beats */
export const SAILS: P[] = ([[-14, 34], [-30, 58], [-6, 66], [-40, 76], [4, 80], [-26, 28]] as P[]).filter(([x, z]) => inSea(x, z));

export const ACTORS: Actor[] = [
  {id: 'giant-elephant', role: 'hero', during: [0, 3.0], size: HERO_S * 1.2, at: (t) => {
    const g = giantAt(t);
    return [g.x, HERO_S * 1.2, g.z];
  }},
  {
    id: 'war-boats',
    during: [3.6, 9.0],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = warBoatAt(1, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'canal-boats',
    during: [9.8, 15.4],
    size: 0.8,
    minInFrame: 0.5,
    at: (t) => {
      const p = canalBoatAt(0, t);
      return [p.x, 0.2, p.z];
    },
  },
  {
    id: 'french-troops',
    during: [17.2, 21.4],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const p = soldierAt(2, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'siam-procession',
    during: [22.2, 27.8],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const p = marcherAt(3, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'fleets',
    during: [29.9, 34.0],
    size: 2.6,
    minInFrame: 0.6,
    at: (t) => {
      const p = shipAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'park-visitors',
    during: [34.8, 39.8],
    size: 1.0,
    minInFrame: 0.5,
    at: (t) => {
      const v = visitorAt(0, t);
      if (v) return [v.x, 0.6, v.z];
      const p = parkBoatAt(t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  // the grow shot: the town spreads (registered as what is being built), the ferries cross
  {id: 'sprawl', during: [41.6, 43.0], size: 12, at: () => [-1, 0.5, 2]},
  {
    id: 'ferry',
    during: [46.9, 48.4],
    size: 2.0,
    minInFrame: 0.7,
    at: (t) => {
      const p = ferryAt(0, t);
      return [p.x, 0.3, p.z];
    },
  },
  {id: 'beach-elephant', role: 'callback', during: [49.4, 54.4], size: 0.8, at: (t) => {
    const e = beachElephantAt(t);
    return [e.x, 1.2, e.z];
  }},
];
export {BANGPHRA, TRAT_RIVER, FLAG, HALL};
