// Pure position math for Satun's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {
  FLAG, FOSSIL, FOSSIL_SHORE, HERO_AT, HERO_S, KHAOYAI, KUDEN, LANDING, LIPE_ROUTE, MAMBANG, MOSQUE, PAKBARA, PARK_HQ, PB_HEAD,
  PHANTE_HEAD, PHANTE_ROOT, inSea, type P,
} from './places';
import {STORY} from './timeline';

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
export const fadeAfter = (id: string, t: number) => 1 - smooth((t - STORY.at(id)[1] + 0.2) / 1.0);
/** and grows in over ~0.6 s from shortly before its beat starts */
export const fadeIn = (id: string, t: number, lead = 0.6) => smooth((t - STORY.at(id)[0] + lead) / 1.0);

// ------------------------------------------------------------------ the cover: the giant trilobite crawling north
/** it crawls north-north-west through the bay (~1.9 units a second at legend scale), weaving a little */
export const trilobiteAt = (t: number) => {
  const u = Math.min(t, 4.2);
  return {x: HERO_AT[0] + 0.8 * u + 0.6 * Math.sin(u * 1.3), z: HERO_AT[1] + 3.0 - u * 1.9, rot: Math.PI + 0.38 + 0.06 * Math.sin(u * 1.3)};
};
/** it sinks back into the bay as the camera leaves for the town (gone by 4.3 s; never in one frame) */
export const heroK = (t: number) => 1 - smooth((t - 3.2) / 1.1);

// ------------------------------------------------------------------ the canal: คลองมำบัง from the bay up to the town
/** the canal from the bay (south) up to the town (north): the boats' way in */
const UP: P[] = [...MAMBANG].reverse().slice(1, -1) as P[];
const UP_L = lengthOf(UP);
/** where the canal passes the landing (by distance along UP) */
const D_LANDING = (() => {
  let best = 0;
  let bd = 1e9;
  for (let d = 0; d < UP_L; d += 0.05) {
    const p = along(UP, d);
    const e = Math.hypot(p.x - LANDING[0] + 0.45, p.z - LANDING[1]);
    if (e < bd) {
      bd = e;
      best = d;
    }
  }
  return best;
})();
/** a boat that comes up the canal to the landing: k 0..1 brings it from `start` units below the landing to it */
const upTo = (k: number, start: number, stop = D_LANDING) => along(UP, Math.max(0, stop - start * (1 - smooth(k))));

// ------------------------------------------------------------------ ราว 2351: the settlers come up the canal and build
/** the settlers' boats (perahu) come up from the bay, one behind the other, and tie up along the west bank */
export const SETTLER_BOATS = 4;
export const settlerBoatAt = (i: number, t: number) => {
  const k = beatK('settle', t);
  if (k < -0.2 || k > 1.25) return null;
  const p = upTo((k + 0.05 - i * 0.06) / 0.45, 6, D_LANDING - i * 0.75);
  // they hold to the west half of the channel
  return {x: p.x - Math.cos(p.rot) * 0.12, z: p.z + Math.sin(p.rot) * 0.12, rot: p.rot, paddle: k < 0.45 + i * 0.03};
};
/** the west bank's landing and the stilt houses the settlers raise behind it (they stay: the old kampung) */
export const WEST_LANDING: P = [-2.35, 0.4];
export const KAMPUNG: P[] = [
  [-2.9, -0.6], [-3.0, 0.5], [-2.8, 1.6], [-3.7, -0.1], [-3.8, 1.1], [-3.5, 2.3], [-2.75, -1.7], [-3.6, -1.4],
];
/** house j goes up during the beat, one after another */
export const kampungK = (j: number, t: number) => smooth((beatK('settle', t) - 0.3 - j * 0.07) / 0.18);
/** the settlers walk from the landing to the houses, carrying */
export const SETTLERS = 12;
export const settlerAt = (i: number, t: number) => {
  const k = beatK('settle', t);
  if (k < 0.25 || k > 1.25) return null;
  const home = KAMPUNG[i % KAMPUNG.length];
  const u = ((k - 0.28) * 2.2 + i * 0.13) % 2;
  const v = u < 1 ? smooth(u) : smooth(2 - u);
  return {x: lerp(WEST_LANDING[0] - 0.1, home[0] + 0.32, v), z: lerp(WEST_LANDING[1] + (i % 3) * 0.12, home[1] + 0.25, v), rot: Math.atan2(home[0] - WEST_LANDING[0], home[1] - WEST_LANDING[1]) + (u < 1 ? 0 : Math.PI), walking: true, carry: u < 1};
};

// ------------------------------------------------------------------ ราว 2386: the raja's barge procession and the istana
/** the istana, the raja's raised wooden house, east of the canal (estimate: no pin) */
export const ISTANA: P = [2.4, -1.9];
/** the royal barge comes up the canal to the landing */
export const bargeAt = (t: number) => {
  const k = beatK('raja', t);
  if (k < -0.2 || k > 1.25) return null;
  const p = upTo((k + 0.18) / 0.5, 8);
  return {...p, rowing: k < 0.3};
};
/** the escort boats behind it */
export const ESCORTS = 3;
export const escortAt = (i: number, t: number) => {
  const k = beatK('raja', t);
  if (k < -0.2 || k > 1.25) return null;
  return {...upTo((k + 0.1 - i * 0.05) / 0.5, 8 + i, D_LANDING + 0.9 + i * 0.8), rowing: k < 0.4 + i * 0.04};
};
/** then the raja under a yellow parasol and his retinue walk from the landing to the istana */
const TO_ISTANA: P[] = [[LANDING[0] + 0.1, LANDING[1]], [-0.2, -0.7], [1.1, -1.6], [ISTANA[0] - 0.2, ISTANA[1] + 0.55]];
const TO_ISTANA_L = lengthOf(TO_ISTANA);
export const RETINUE = 12;
export const retinueAt = (i: number, t: number) => {
  const k = beatK('raja', t);
  if (k < 0.32 || k > 1.25) return null;
  const d = smooth((k - 0.35) / 0.5) * TO_ISTANA_L - i * 0.2;
  if (d < 0) return null;
  const p = along(TO_ISTANA, Math.min(d, TO_ISTANA_L - (i % 4) * 0.1));
  const side = i === 0 ? 0 : i % 2 ? 0.1 : -0.1;
  return {x: p.x + Math.cos(p.rot) * side, z: p.z - Math.sin(p.rot) * side, rot: p.rot, walking: d < TO_ISTANA_L - 0.05};
};
/** townspeople line the way (from the kampung across the canal and the new houses), waving */
export const LINERS: P[] = Array.from({length: 12}, (_, i) => {
  const p = along(TO_ISTANA, 0.5 + Math.floor(i / 2) * 0.38);
  const side = i % 2 ? 0.34 : -0.34;
  return [p.x + Math.cos(p.rot) * side, p.z - Math.sin(p.rot) * side] as P;
});
/** the istana stands from the raja's beat (it rises as the barge comes in) */
export const istanaK = (t: number) => smooth((beatK('raja', t) + 0.1) / 0.4);

// ------------------------------------------------------------------ ราว 2441: คฤหาสน์กูเด็น goes up
export const kudenK = (t: number) => smooth((beatK('kuden', t) - 0.05) / 0.65);
/** the builders carry timber and tiles from the pile by the road to the walls */
export const PILE: P = [KUDEN[0] + 1.3, KUDEN[1] - 0.2];
export const BUILDERS = 8;
export const builderAt = (i: number, t: number) => {
  const k = beatK('kuden', t);
  if (k < -0.05 || k > 1.2) return null;
  const wall: P = [KUDEN[0] + (i % 4) * 0.35 - 0.5, KUDEN[1] + (i < 4 ? 0.55 : -0.55)];
  const u = ((t * 0.32 + i * 0.27) % 1 + 1) % 1;
  const v = u < 0.5 ? smooth(u * 2) : smooth((1 - u) * 2);
  return {x: lerp(PILE[0], wall[0], v), z: lerp(PILE[1], wall[1], v), rot: Math.atan2(wall[0] - PILE[0], wall[1] - PILE[1]) + (u < 0.5 ? 0 : Math.PI), carry: u < 0.5};
};

// ------------------------------------------------------------------ 2452: the Siamese officials land; the flag goes up
export const launchAt = (t: number) => {
  const k = beatK('treaty', t);
  if (k < -0.2 || k > 1.25) return null;
  return {...upTo((k + 0.2) / 0.42, 8), moving: k < 0.22};
};
const TO_FLAG: P[] = [[LANDING[0] + 0.1, LANDING[1] + 0.05], [-0.4, 0.55], [FLAG[0] - 0.4, FLAG[1] + 0.45]];
const TO_FLAG_L = lengthOf(TO_FLAG);
export const OFFICIALS = 6;
export const officialAt = (i: number, t: number) => {
  const k = beatK('treaty', t);
  if (k < 0.2 || k > 1.25) return null;
  const d = smooth((k - 0.22) / 0.35) * TO_FLAG_L - i * 0.18;
  if (d < 0) return null;
  if (d < TO_FLAG_L) return {...along(TO_FLAG, d), walking: true};
  const e = TO_FLAG[TO_FLAG.length - 1];
  return {x: e[0] + (i % 3) * 0.2, z: e[1] + Math.floor(i / 3) * 0.2, rot: Math.PI * 0.8, walking: false};
};
/** the flag on the mansion's pole goes up at the treaty and stays (0 = at the foot, 1 = at the top) */
export const flagUpK = (t: number) => smooth((beatK('treaty', t) - 0.6) / 0.18);
/** the town gathers in front of the mansion */
export const CROWD: P[] = Array.from({length: 16}, (_, i) => [FLAG[0] - 0.9 + (i % 6) * 0.26 + (Math.floor(i / 6) % 2) * 0.12, FLAG[1] + 0.95 + Math.floor(i / 6) * 0.26] as P);
export const crowdK = (t: number) => smooth((beatK('treaty', t) - 0.15) / 0.3) * fadeAfter('treaty', t);

// ------------------------------------------------------------------ 2517: the park boat lands at อ่าวพันเตมะละกา
const PK_BOAT: P[] = [[PHANTE_HEAD[0] - 1.0, PHANTE_HEAD[1] - 6.0], [PHANTE_HEAD[0] - 1.4, PHANTE_HEAD[1] - 2.0], [PHANTE_HEAD[0] - 0.25, PHANTE_HEAD[1] - 0.25]];
const PK_BOAT_L = lengthOf(PK_BOAT);
export const parkBoatAt = (t: number) => {
  const k = beatK('tarutao', t);
  if (k < -0.2 || k > 1.25) return null;
  return {...along(PK_BOAT, smooth((k + 0.2) / 0.42) * PK_BOAT_L), moving: k < 0.2};
};
export const PARK_PIER: [P, P] = [PHANTE_ROOT, PHANTE_HEAD];
const TRAIL: P[] = [PHANTE_HEAD, PHANTE_ROOT, [PARK_HQ[0] - 0.3, PARK_HQ[1] + 0.35]];
const TRAIL_L = lengthOf(TRAIL);
export const VISITORS = 9;
export const visitorAt = (i: number, t: number) => {
  const k = beatK('tarutao', t);
  if (k < 0.24 || k > 1.25) return null;
  const d = smooth((k - 0.26) / 0.55) * TRAIL_L - i * 0.2;
  if (d < 0) return null;
  return {...along(TRAIL, Math.min(d, TRAIL_L - (i % 3) * 0.12)), walking: d < TRAIL_L - 0.12};
};

// ------------------------------------------------------------------ the grow shot: the mosque goes up in the growing town
export const mosqueK = (Y: number) => smooth((Y - 1975) / 5);
/** the shophouse rows down both sides of the main street south of the mansion (ถนนสตูลธานี), going up through the grow beat */
export const SHOPS: {x: number; z: number; rot: number}[] = [0, 1, 2, 3, 4].flatMap((j) => {
  const z = 2.5 + j * 0.62;
  const x = 0.9 - (z - 2.2) * 0.12;
  return [
    {x: x - 0.55, z, rot: Math.PI / 2},
    {x: x + 0.55, z, rot: -Math.PI / 2},
  ];
});
export const shopK = (j: number, t: number) => smooth((beatK('grow', t) - 0.08 - j * 0.05) / 0.16);
export const marketK = (t: number) => smooth((beatK('grow', t) - 0.3) / 0.16);

// ------------------------------------------------------------------ the speedboats out of ปากบารา toward เกาะหลีเป๊ะ
const ROUTE_L = lengthOf(LIPE_ROUTE);
export const SPEEDBOATS = 5;
export const speedboatAt = (i: number, t: number) => {
  const k = beatK('islands', t);
  if (k < -0.25 || k > 1.3) return null;
  // they leave the pier one after another and run strung out along the route
  const d = smooth((k + 0.12 - i * 0.13) / 1.05) * ROUTE_L;
  const p = along(LIPE_ROUTE, d);
  const off = ((i % 3) - 1) * 0.22;
  return {...p, x: p.x + off * Math.cos(p.rot), z: p.z - off * Math.sin(p.rot), moving: d > 0.05 && d < ROUTE_L - 0.05};
};
export const PB_PIER: [P, P] = [[PB_HEAD[0] - 0.1, PB_HEAD[1] - 1.4], PB_HEAD];
/** longtails moored off the pier and waiting (they stay; the fishing town) */
export const PB_BOATS: P[] = ([[0.7, 0.3], [-0.6, 0.5], [0.9, 1.1], [-0.8, 1.3]] as P[]).map(([dx, dz]) => [PB_HEAD[0] + dx, PB_HEAD[1] + dz] as P).filter(([x, z]) => inSea(x, z));

// ------------------------------------------------------------------ the payoff: เกาะเขาใหญ่, the longtails, the fossil
/** the longtails ply round the island's south-east face; two pull in at the fossil bay */
export const GP_BOATS = 5;
export const gpBoatAt = (i: number, t: number) => {
  const k = beatK('geopark', t);
  if (i < 2) {
    // pulled in at the bay, bows to the shore
    const a = 0.6 + i * 0.9;
    return {x: FOSSIL_SHORE[0] + Math.cos(a) * 0.35, z: FOSSIL_SHORE[1] + Math.sin(a) * 0.35, rot: Math.atan2(FOSSIL[0] - FOSSIL_SHORE[0], FOSSIL[1] - FOSSIL_SHORE[1]) + (i - 0.5) * 0.4, moving: false};
  }
  // the others circle the island at a distance, on the open water
  const c: P = [KHAOYAI[0] + 0.3, KHAOYAI[1]];
  const a = -0.6 + (i - 2) * 1.5 + (t - 46) * 0.12;
  const rx = 2.4 + (i - 2) * 0.5;
  const rz = 4.4 + (i - 2) * 0.4;
  const x = c[0] + Math.cos(a) * rx;
  const z = c[1] + Math.sin(a) * rz;
  void k;
  return {x, z, rot: Math.atan2(-Math.sin(a) * rx, Math.cos(a) * rz), moving: true};
};
/** the visitors at the fossil, a guide among them */
export const FOSSIL_PEOPLE: P[] = Array.from({length: 9}, (_, i) => {
  const a = -0.9 + (i / 8) * 1.8;
  const dx = FOSSIL_SHORE[0] - FOSSIL[0];
  const dz = FOSSIL_SHORE[1] - FOSSIL[1];
  const base = Math.atan2(dx, dz);
  const r = 0.32 + (i % 2) * 0.12;
  return [FOSSIL[0] + Math.sin(base + a) * r * 0.9, FOSSIL[1] + Math.cos(base + a) * r * 0.9] as P;
}).filter(([x, z]) => !inSea(x, z));
/** dusk over the payoff and the finale: 0 before the geopark beat, 1 by its end */
export const duskK = (t: number) => smooth((t - STORY.at('geopark')[0] + 0.4) / 5.5);
/** the lights of ปากบารา along its shore (the fishing town), from the 1990s and at dusk */
export const PB_LIGHTS: P[] = (() => {
  const out: P[] = [];
  for (let x = PAKBARA[0] - 4; x <= PAKBARA[0] + 5; x += 0.55) {
    let z = PAKBARA[1] + 3;
    while (z > PAKBARA[1] - 4 && inSea(x, z)) z -= 0.1;
    if (z <= PAKBARA[1] - 4 || z >= PAKBARA[1] + 3) continue;
    for (const d of [0.4, 1.1]) if (!inSea(x, z - d)) out.push([x + (d > 1 ? 0.2 : 0), z - d]);
  }
  return out;
})();
export const litK = (Y: number) => smooth((Y - 1990) / 12);

/** fishing boats in the bay before the motor age, so the sea is not empty in the cover and the early beats */
export const SAILS: P[] = ([[-20, 6], [-58, -22], [-30, -28], [-62, 14], [-12, 12], [-46, -36]] as P[]).filter(([x, z]) => inSea(x, z));

export const ACTORS: Actor[] = [
  {id: 'giant-trilobite', role: 'hero', during: [0, 3.0], size: HERO_S * 1.6, at: (t) => {
    const g = trilobiteAt(t);
    return [g.x, HERO_S * 0.3, g.z];
  }},
  {
    id: 'settler-boats',
    during: [3.8, 8.9],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const s = settlerAt(0, t);
      if (s) return [s.x, 0.4, s.z];
      const p = settlerBoatAt(0, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {
    id: 'royal-barge',
    during: [9.6, 15.0],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const r = retinueAt(0, t);
      if (r) return [r.x, 0.4, r.z];
      const b = bargeAt(t);
      return b ? [b.x, 0.2, b.z] : null;
    },
  },
  {
    id: 'kuden-builders',
    during: [15.8, 21.2],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const b = builderAt(1, t);
      return b ? [b.x, 0.4, b.z] : null;
    },
  },
  {
    id: 'siam-officials',
    during: [22.0, 27.2],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const o = officialAt(0, t);
      if (o) return [o.x, 0.4, o.z];
      const l = launchAt(t);
      return l ? [l.x, 0.2, l.z] : null;
    },
  },
  {
    id: 'park-boat',
    during: [28.6, 33.3],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const v = visitorAt(0, t);
      if (v) return [v.x, 0.4, v.z];
      const p = parkBoatAt(t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  // the grow shot: the town spreads (registered as what is being built)
  {id: 'sprawl', during: [35.2, 40.9], size: 14, at: () => [-0.5, 0.5, 0.5]},
  {
    id: 'speedboats',
    during: [42.6, 45.9],
    size: 1.6,
    minInFrame: 0.6,
    at: (t) => {
      const p = speedboatAt(1, t);
      return p ? [p.x, 0.2, p.z] : null;
    },
  },
  {id: 'fossil-trilobite', role: 'callback', during: [47.6, 52.6], size: 1.0, at: () => [FOSSIL[0], 0.5, FOSSIL[1]]},
  {
    id: 'longtails',
    during: [52.9, 56.8],
    size: 1.2,
    minInFrame: 0.5,
    at: (t) => {
      const p = gpBoatAt(2, t);
      return [p.x, 0.2, p.z];
    },
  },
];
export {KUDEN, MOSQUE};
