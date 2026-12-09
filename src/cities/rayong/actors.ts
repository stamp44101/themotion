// Pure position math for Rayong's moving things (src/engine/actors.ts); Landmarks.tsx draws from the same functions.
import type {Actor} from '../../engine/actors';
import {lerp} from '../../lib';
import {COVER} from './Cover';
import {GAS_LANDING, GAS_PLANT, JETTY, MERMAID_AT, MERMAID_S, MERMAID_YAW, MTP, SAI_KAEW, SAMET_PIER, STATUE, WAT_LUM, inSea} from './places';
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

// ------------------------------------------------------------------ the cover: the mermaid carved from the rock
/** the mermaid stands through the cover and folds away as the camera leaves for วัดลุ่ม (gone by 4.2 s) */
export const mermaidK = (t: number) => 1 - smooth((t - 3.4) / 0.8);
/** where the fin lands when it slaps the shallows (world x, z) */
export const FIN_AT: P = [MERMAID_AT[0] + Math.cos(MERMAID_YAW) * MERMAID_S * 0.72, MERMAID_AT[1] - Math.sin(MERMAID_YAW) * MERMAID_S * 0.72];
/** 0..1 the splash after the slap */
export const splashK = (t: number) => clamp01((t - COVER.flick[0] - 0.35) / 1.2);

// ------------------------------------------------------------------ Phraya Tak's camp at วัดลุ่ม (early 1767)
/** the march in from the north-west to the camp by the wat */
const ARMY_PATH: P[] = [[-9.0, -7.0], [-5.0, -3.8], [-1.6, -1.0], [0.6, -0.4]];
const ARMY_L = lengthOf(ARMY_PATH);
export const SOLDIERS = 33;
/** index 0 is Phraya Tak's elephant, then the men in a column of twos */
export const soldierAt = (i: number, t: number) => {
  const k = beatK('taksin', t);
  if (k < -0.1 || k > 1.25) return null;
  const march = smooth((k + 0.06) / 0.55);
  const d = march * ARMY_L - (i === 0 ? 0 : 0.8 + Math.floor((i - 1) / 2) * 0.3);
  if (d < -0.2) return null;
  const p = along(ARMY_PATH, Math.max(0, d));
  const side = i === 0 ? 0 : (i % 2 ? 0.18 : -0.18);
  const walk: P = [p.x + Math.cos(p.rot) * side, p.z - Math.sin(p.rot) * side];
  if (i === 0) return {x: walk[0], z: walk[1], rot: p.rot, drill: 0};
  // the men then fall into ranks on the open ground north of the wat and drill
  const u = smooth((k - 0.58 - (i % 6) * 0.015) / 0.18);
  const j = i - 1;
  const rank: P = [-1.6 + (j % 8) * 0.4, -1.6 - Math.floor(j / 8) * 0.42];
  return {x: lerp(walk[0], rank[0], u), z: lerp(walk[1], rank[1], u), rot: lerp(p.rot, Math.PI, u), drill: u};
};
/** Rayong men come up from the river to join the ranks */
export const JOINERS = 6;
export const joinerAt = (i: number, t: number): P | null => {
  const k = beatK('taksin', t);
  if (k < 0.5 || k > 1.25) return null;
  const u = smooth((k - 0.52 - i * 0.03) / 0.3);
  const from: P = [-4.6 + i * 0.3, 0.6];
  const to: P = [-1.6 + i * 0.4, -3.4];
  return [lerp(from[0], to[0], u), lerp(from[1], to[1], u)];
};
/** the camp's lean-tos go up round the wat as the army arrives; gone once the counter has left 1767 */
export const CAMP: P[] = [[3.6, -0.8], [4.6, 0.2], [3.2, -2.2], [0.4, -3.2], [-1.8, -3.6], [5.0, -1.6]];
export const campK = (j: number, t: number, Y: number) => (Y < 1760 ? 0 : smooth((beatK('taksin', t) - 0.45 - j * 0.04) / 0.15));
/** everything of a close beat shrinks away over ~0.9 s after its beat ends (never gone in one frame) */
export const fadeAfter = (id: string, t: number) => 1 - smooth((t - STORY.at(id)[1] + 0.1) / 0.9);

// ------------------------------------------------------------------ Sunthorn Phu walks through Rayong (ราว 2349)
const WALK_IN: P[] = [[0.0, 2.6], [2.0, 3.4], [4.0, 3.2], [6.0, 2.6], [8.0, 2.0], [9.55, 2.0]];
const WALK_OUT: P[] = [[10.1, 3.4], [12.0, 5.0], [14.6, 6.6], [18.0, 8.0]];
const IN_L = lengthOf(WALK_IN);
const OUT_L = lengthOf(WALK_OUT);
export const FERRY_N: P = [9.71, 2.49];
export const FERRY_S: P = [9.89, 2.89];
/** the river's line at the crossing: the ferry lies along it so it keeps the river's scale */
const FERRY_ROT = Math.atan2(-2.6, 1.2);
export const WALKERS = 4;
/** the poet (0), his two pupils and the guide; walk to the north bank, are ferried over, walk on east toward แกลง */
export const walkerAt = (i: number, t: number) => {
  const k = beatK('sunthorn', t);
  if (k < -0.1 || k > 1.25) return null;
  const lag = i * 0.32;
  if (k < 0.44) {
    const d = clamp01((k + 0.04) / 0.46) * IN_L - lag;
    const p = along(WALK_IN, Math.max(0, d));
    return {x: p.x, z: p.z, rot: p.rot, boat: false};
  }
  if (k < 0.66) {
    const f = ferryAt(t);
    return {x: f.x + Math.sin(f.rot) * (i - 1.5) * 0.2, z: f.z + Math.cos(f.rot) * (i - 1.5) * 0.2, rot: f.rot, boat: true};
  }
  const d = clamp01((k - 0.66) / 0.34) * OUT_L - lag;
  const p = along(WALK_OUT, Math.max(0, d));
  return {x: p.x, z: p.z, rot: p.rot, boat: false};
};
/** the ferry: waits at the north bank, crosses with them, stays at the south bank */
export const ferryAt = (t: number) => {
  const u = smooth((beatK('sunthorn', t) - 0.45) / 0.19);
  return {x: lerp(FERRY_N[0], FERRY_S[0], u), z: lerp(FERRY_N[1], FERRY_S[1], u), rot: FERRY_ROT};
};

// ------------------------------------------------------------------ the river town: ยมจินดา (2440s-2470s)
/** the shophouses go up along the street at the start of the beat, and stay */
/** riverside shophouses on the south side of ยมจินดา, their fronts on the street and their backs on the river */
export const SHOPS: P[] = [[-3.5, 1.92], [-2.6, 2.4], [-1.6, 2.68], [-0.7, 2.8]];
export const shopK = (j: number, t: number, Y: number) => (Y > 1931 ? 1 : Y < 1904 ? 0 : smooth((beatK('oldtown', t) - j * 0.04) / 0.25));
/** cargo boats up the river from the lagoon to the landing below the street */
const BOAT_RIVER: P[] = [[-11.6, 3.0], [-9.4, 5.0], [-7.4, 4.2], [-5.9, 1.6], [-5.0, 2.02]];
const BOAT_L = lengthOf(BOAT_RIVER);
export const TRADE_BOATS = 3;
export const tradeBoatAt = (i: number, t: number) => {
  const k = beatK('oldtown', t);
  if (k < -0.1 || k > 1.3) return null;
  const d = smooth((k + 0.1 - i * 0.12) / 0.55) * BOAT_L - i * 1.3;
  return along(BOAT_RIVER, Math.max(0, d));
};
/** the landing on the north bank where the boats unload */
export const LANDING: P = [-5.0, 1.35];
/** porters carry the jars of fish sauce from the landing up to the shophouses */
export const PORTERS = 8;
export const porterAt = (i: number, t: number) => {
  const k = beatK('oldtown', t);
  if (k < 0.4 || k > 1.25) return null;
  const u = ((k - 0.4) * 2.4 + i * 0.13) % 1;
  const shop = SHOPS[i % SHOPS.length];
  return {x: lerp(LANDING[0], shop[0], u), z: lerp(LANDING[1], shop[1] - 0.45, u), rot: Math.atan2(shop[0] - LANDING[0], shop[1] - LANDING[1])};
};

// ------------------------------------------------------------------ the gas comes ashore at มาบตาพุด (2524)
/** the pipe-laying barge comes in from the gulf to the beach, the floats marking the pipe behind it */
const BARGE_PATH: P[] = [[-46.0, 33.5], [-48.6, 25.0], [-50.6, 19.8]];
const BARGE_L = lengthOf(BARGE_PATH);
export const pipeBargeAt = (t: number, Y: number) => {
  if (Y < 1980 || Y > 1984) return null;
  const k = beatK('gas', t);
  return along(BARGE_PATH, smooth((k + 0.05) / 0.45) * BARGE_L);
};
/** the floats behind the barge (on the line it has laid) */
export const floatsTo = (t: number) => smooth((beatK('gas', t) + 0.05) / 0.45) * BARGE_L;
export const BARGE_LINE = BARGE_PATH;
/** how far the pipe is hauled up the beach to the plant (0..1) */
export const pipeK = (t: number, Y: number) => (Y > 1982 ? 1 : Y < 1980 ? 0 : smooth((beatK('gas', t) - 0.38) / 0.24));
export const PIPE_ON: [P, P] = [[GAS_LANDING[0] + 0.1, GAS_LANDING[1] + 0.2], [GAS_PLANT[0] + 0.6, GAS_PLANT[1] + 1.4]];
/** the separation plant rises in the beat and stays */
export const plantK = (t: number, Y: number) => (Y > 1982 ? 1 : Y < 1980 ? 0 : smooth((beatK('gas', t) - 0.12) / 0.32));
/** the flare lights when the valve is opened */
export const flareK = (t: number, Y: number) => (Y > 1982 ? 1 : Y < 1980 ? 0 : smooth((beatK('gas', t) - 0.72) / 0.1));
/** the crowd at the valve ceremony on the beach */
export const GUESTS = 14;
export const guestK = (t: number, Y: number) => (Y < 1980 || Y > 1986 ? 0 : smooth((beatK('gas', t) - 0.5) / 0.12) * (1 - smooth((beatK('gas', t) - 1.1) / 0.2)));
export const WORKERS = 6;
export const workerAt = (i: number, t: number): P | null => {
  const k = beatK('gas', t);
  if (k < 0.3 || k > 0.86) return null;
  const u = pipeK(t, 1981);
  const [[ax, az], [bx, bz]] = PIPE_ON;
  const v = clamp01(u - i * 0.1);
  return [lerp(ax, bx, v) + (i % 2 ? 0.35 : -0.35), lerp(az, bz, v)];
};
/** the hauling crew walks off up the beach and shrinks away after the pipe is in (no one-frame cut) */
export const workerK = (t: number) => {
  const k = beatK('gas', t);
  return smooth((k - 0.3) / 0.06) * (1 - smooth((k - 0.72) / 0.12));
};

// ------------------------------------------------------------------ the estate (2525-2538)
/** the tanks, columns and stacks rise across the block in the build beat, and stay */
export const TANKS: P[] = (() => {
  const out: P[] = [];
  for (let x = MTP.x0 + 1.2; x < MTP.x1 - 4; x += 1.8) for (let z = MTP.z0 + 1.2; z < MTP.z0 + 6.0; z += 1.8) out.push([x, z]);
  return out;
})();
export const COLUMNS: P[] = [[-58.6, 10.0], [-57.4, 11.2], [-56.0, 10.4], [-59.8, 12.6], [-54.6, 12.8], [-58.2, 13.8]];
export const STACKS: P[] = [[-60.6, 9.2], [-55.2, 9.0], [-53.6, 14.0]];
export const estateK = (j: number, n: number, t: number, Y: number) => (Y > 1996.5 ? 1 : Y < 1982.5 ? 0 : smooth((beatK('estate', t) - (j / n) * 0.55) / 0.25));
export const jettyK = (t: number, Y: number) => (Y > 1996.5 ? 1 : Y < 1982.5 ? 0 : smooth((beatK('estate', t) - 0.15) / 0.3));
/** a tanker comes in from the gulf and moors at the jetty head */
const TANKER_PATH: P[] = [[-46.0, 33.0], [-51.0, 28.4], [JETTY[1][0] + 1.4, JETTY[1][1] - 0.4]];
const TANKER_L = lengthOf(TANKER_PATH);
export const tankerAt = (t: number, Y: number) => {
  if (Y < 1982.5) return null;
  const k = beatK('estate', t);
  if (Y > 1996.5) return along(TANKER_PATH, TANKER_L);
  return along(TANKER_PATH, smooth((k - 0.3) / 0.6) * TANKER_L);
};

// ------------------------------------------------------------------ the bay today: fishing boats out of the mouth
export const FISH_BOATS = 6;
export const fishBoatAt = (i: number, t: number) => {
  const a = t * 0.05 + i * 1.3;
  const x = -10 + i * 6.5 + Math.sin(a) * 2.0;
  const z = 33 + (i % 3) * 3.5 + Math.cos(a) * 1.5;
  return inSea(x, z) ? {x, z, rot: a + Math.PI / 2} : null;
};

// ------------------------------------------------------------------ the payoff: หาดทรายแก้ว
export const STATUE_S = 5;
export const statueK = (Y: number) => smooth((Y - 2000) / 3);
/** two ferries in from บ้านเพ (the east edge) to the pier */
const FERRY_PATH: P[] = [[55.0, 53.0], [52.0, 54.6], [SAMET_PIER[1][0] + 0.5, SAMET_PIER[1][1]]];
const FERRY_L = lengthOf(FERRY_PATH);
export const sametFerryAt = (i: number, t: number) => {
  const k = beatK('samet', t);
  if (k < -0.1 || k > 1.1) return null;
  return along(FERRY_PATH, smooth((k + 0.1 - i * 0.35) / 0.4) * FERRY_L);
};
/** the crowd on the sand: they walk up from the pier and gather round the statue and along the beach */
export const VISITORS = 26;
export const visitorAt = (i: number, t: number): P => {
  const k = beatK('samet', t);
  const a = (i / VISITORS) * Math.PI * 1.2 - 0.2 + Math.sin(t * 0.3 + i) * 0.06;
  const r = 1.1 + (i % 3) * 0.3;
  const home: P = i % 2 ? [STATUE[0] + Math.cos(a) * r * 0.9, STATUE[1] + 0.5 + Math.sin(a) * r * 0.5] : [SAI_KAEW[0] - 0.4 + ((i * 0.37) % 1.6) - 0.8, SAI_KAEW[1] + 0.3 + ((i * 0.53) % 1.4)];
  const from: P = [SAMET_PIER[0][0] - 0.3, SAMET_PIER[0][1]];
  const u = smooth((k - 0.25 - (i % 8) * 0.03) / 0.3);
  return i < 10 ? [lerp(from[0], home[0], u), lerp(from[1], home[1], u)] : home;
};

export const ACTORS: Actor[] = [
  {id: 'mermaid', role: 'hero', during: [0, 3.0], size: MERMAID_S * 0.3, at: () => [MERMAID_AT[0] + 4, MERMAID_S * 0.12, MERMAID_AT[1] + 1]},
  {
    id: 'army',
    during: [3.6, 6.8],
    size: 1.0,
    minInFrame: 0.6,
    at: (t) => {
      const p = soldierAt(0, t);
      return p ? [p.x, 0.8, p.z] : null;
    },
  },
  {
    id: 'ranks',
    during: [6.8, 9.2],
    size: 1.2,
    minInFrame: 0.6,
    at: (t) => {
      const p = soldierAt(9, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'poet',
    during: [10.0, 15.4],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = walkerAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'trade-boat',
    during: [16.2, 19.6],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = tradeBoatAt(0, t);
      return p ? [p.x, 0.3, p.z] : null;
    },
  },
  {
    id: 'porters',
    during: [19.6, 21.8],
    size: 0.8,
    minInFrame: 0.6,
    at: (t) => {
      const p = porterAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {
    id: 'pipe-barge',
    during: [22.6, 25.2],
    size: 1.4,
    minInFrame: 0.6,
    at: (t, c) => {
      const p = pipeBargeAt(t, c.Y);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'flare', during: [27.0, 28.6], size: 1.4, at: (t, c) => (flareK(t, c.Y) > 0.05 ? [GAS_PLANT[0] - 1.4, 2.6, GAS_PLANT[1] - 0.6] : null)},
  {
    id: 'tanker',
    during: [30.8, 35.0],
    size: 2.0,
    minInFrame: 0.6,
    at: (t, c) => {
      const p = tankerAt(t, c.Y);
      return p ? [p.x, 0.5, p.z] : null;
    },
  },
  // the grow shot: the town fills the plain (the sprawl, registered as what is being built)
  {id: 'sprawl', during: [36.2, 43.0], size: 14, at: () => [-4, 0.5, 2]},
  {
    id: 'samet-ferry',
    during: [44.4, 48.4],
    size: 1.2,
    minInFrame: 0.5,
    at: (t) => {
      const p = sametFerryAt(0, t);
      return p ? [p.x, 0.4, p.z] : null;
    },
  },
  {id: 'statue', role: 'callback', during: [45.0, 54.0], size: 1.6, at: () => [STATUE[0], 1.0, STATUE[1]]},
  {id: 'visitors', during: [48.0, 54.0], size: 2.0, at: () => [SAI_KAEW[0], 0.4, SAI_KAEW[1] + 0.6]},
];
