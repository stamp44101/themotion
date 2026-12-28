import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {SingBuriLandmarks} from './Landmarks';
import {ACTORS, KILN_AT, RACKS, STALLS} from './actors';
import {
  CAMP, CAMP_R, CHAO, CHAO_W, FAIR, FOUNDRY, KILNS, LANDING, LOPBURI, LOPBURI_W, MAE_LA, MAE_LA_FISH, MAE_LA_VILLAGE, MAE_LA_W,
  MONUMENT, NOI, NOI_W, OLD_HALL, SHOPS, HOUSES2, PHIKUN, PHO_KAO_TON, PHRA_NON, R309, R311E, R311W, R32, R3030, R3032, TILE, TOWN, COVER_AT,
  BURMA_FROM, BURMA_FROM_N,
} from './places';
import {STORY} from './timeline';

// World origin = ศาลหลักเมืองสิงห์บุรี (places.ts), 200 m/unit, +x east, +z south. The Chao Phraya, the Noi, the Lopburi,
// the roads and the temples at true place from OSM (docs/briefs/singburi_onep/README.md). The engine's `city` is the town on
// the Chao Phraya's right bank at บางพุทรา (no wall, no moat): its ground clears and its houses go up in the town beat (2439).
// The kilns on the Noi, the camp at วัดโพธิ์เก้าต้น, the Burmese columns, the cannon, the forts, the Mae La fishermen, the
// monument and the fair are in Landmarks.tsx. The plain is flat: no peaks.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const alongPath = (pts: P[], step: number, r: number, year: number) => {
  const out: [number, number, number, number][] = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    for (let d = 0; d < len; d += step) out.push([ax + ((bx - ax) * d) / len, az + ((bz - az) * d) / len, r, year]);
  }
  return out;
};
const segDist = (p: P, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz);
};
const pathDist = (p: P, pts: P[]) => Math.min(...pts.slice(1).map((b, i) => segDist(p, pts[i], b)));
/** the villages of the plain (Bang Rachan, Phrom Buri, In Buri, Tha Chang and the hamlets on the rivers), roughly */
const VILLAGES: P[] = [
  [-56, -10], [-48, 6], [-30, 20], [-22, 40], [-8, 50], [-26, -20], [10, 34], [18, 56], [28, 2], [-60, 22], [-50, 60], [-28, 66], [14, -20],
];
/** the Central Plains: open rice from the start, trees kept along the rivers and round the villages */
const RICE_PLAIN: [number, number, number, number][] = [];
for (let z = TILE.z0 + 3; z < TILE.z1; z += 5.5)
  for (let x = TILE.x0 + 3; x < TILE.x1; x += 5.5) {
    const p: P = [x, z];
    const wet = Math.min(pathDist(p, CHAO), pathDist(p, NOI), pathDist(p, LOPBURI), pathDist(p, MAE_LA));
    if (wet < 3.2 || VILLAGES.some((v) => Math.hypot(v[0] - x, v[1] - z) < 3.4)) continue;
    RICE_PLAIN.push([x, z, 3.6, -1e9]);
  }
const xs = TOWN.map((p) => p[0]);
const zs = TOWN.map((p) => p[1]);

/**
 * "ราว" on the counter (the Ang Thong pattern). Exact years: 2309 (the fall, dated in the chronicle; the cannon beat sits in
 * the same year), 2439 (the new town at บางพุทรา, held), 2519 (the monument opened 29 Jul 2519, held) and today. The kilns'
 * centuries, the camp's seven assaults (2308 to 2309, the length disputed) and the grow, fish and fair spans read "ราว".
 * The story's yearAt remembers the last year it gave; approxBefore is a getter that reads it in the same render.
 */
let lastY = 0;
const exactYear = (Y: number) =>
  (Y >= 1765.5 && Y < 1766.49) || (Y >= 1895.99 && Y < 1896.5) || (Y >= 1975.99 && Y < 1976.5) || Y >= 2025.55;
const yearAtTracked = (t: number) => (lastY = STORY.yearAt(t));

export const SINGBURI: CityConfig = {
  id: 'singburi',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: yearAtTracked,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'สิงห์บุรี', sub: 'ถิ่นวีรชนค่ายบางระจัน'},
    finale: {kicker: 'ราว พ.ศ. 2043 – 2569', title: 'สิงห์บุรี', sub: 'ถิ่นวีรชนคนกล้า คู่หล้าพระนอน'},
    get approxBefore() {
      return exactYear(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [],
    rivers: [
      {path: CHAO, width: CHAO_W},
      {path: NOI, width: NOI_W},
      {path: LOPBURI, width: LOPBURI_W},
      {path: MAE_LA, width: MAE_LA_W},
    ],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: (Math.max(...xs) - Math.min(...xs)) / 2,
      hz: (Math.max(...zs) - Math.min(...zs)) / 2,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the town beat (the counter holds on 2439)
      moat: [1896.15, 1896.2],
      wall: [1896.15, 1896.2],
      gates: [1896.15, 1896.2],
      groundFrom: 1896.05,
    },
    gates: [],
    houses: {
      built: [1896.2, 80],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1966, 45],
      keepOut: [
        [LANDING[0] + 1.1, LANDING[1], 1.0],
        [OLD_HALL[0] - 1.0, OLD_HALL[1] - 0.2, 1.3],
      ],
    },
    villages: {
      centers: VILLAGES,
      built: [1480, 60],
    },
    // the town's trees fade over 2 years from their clearing year; cleared from 1894 (inside the 2309 -> 2439 jump at the
    // 25.8 s cut, while the camera flies in from the camp) so the bank is open when the town beat holds 2439
    forestCity: 1894,
    clearings: [
      ...RICE_PLAIN,
      // the cover's field, the camp and its approaches, the kiln yard, Mae La, the temples (open from the start)
      [COVER_AT[0], COVER_AT[1], 9, -1e9],
      [CAMP[0], CAMP[1] - 1.5, 8.5, -1e9],
      [KILNS[0], KILNS[1] + 0.6, 3.4, -1e9],
      [MAE_LA_FISH[0] + 2, MAE_LA_FISH[1] + 0.4, 2.8, -1e9],
      [MAE_LA_VILLAGE[0], MAE_LA_VILLAGE[1], 2.0, -1e9],
      [PHRA_NON[0], PHRA_NON[1], 3.0, -1e9],
      [PHIKUN[0], PHIKUN[1], 2.0, -1e9],
      [FAIR[0] + 1.4, FAIR[1] - 0.9, 3.0, -1e9],
      ...alongPath(BURMA_FROM, 1.0, 1.4, -1e9),
      ...alongPath(BURMA_FROM_N, 1.0, 1.4, -1e9),
      // the landing and the town's ground (town beat)
      [LANDING[0] + 1.0, LANDING[1], 1.8, 1894],
      [OLD_HALL[0] - 1.0, OLD_HALL[1], 1.6, 1894],
      // the town's ground on the bank, from the hall down past the landing and the shophouses
      [2.6, 3.6, 4.4, 1894],
      [5.2, 9.6, 2.2, 1894],
    ],
    paddies: [1400, 1480],
    sites: [
      [PHRA_NON[0], PHRA_NON[1], 2.2],
      [PHO_KAO_TON[0], PHO_KAO_TON[1], 1.4],
      [CAMP[0], CAMP[1], CAMP_R + 0.4],
      [MONUMENT[0], MONUMENT[1], 3.0],
      [FOUNDRY[0], FOUNDRY[1], 1.2],
      [KILNS[0], KILNS[1] + 0.6, 2.6],
      [OLD_HALL[0] - 1.0, OLD_HALL[1] - 0.2, 1.3],
      [FAIR[0] + 1.4, FAIR[1] - 0.9, 1.8],
    ],
    footprints: [
      ...KILN_AT.map(([x, z], j) => ({fp: {disc: [x, z, 0.4] as [number, number, number]}, from: -1e9, label: `kiln ${j}`})),
      ...RACKS.map(([x, z], j) => ({fp: {disc: [x, z, 0.3] as [number, number, number]}, from: 1950, label: `fish rack ${j}`})),
      ...STALLS.map(([x, z], j) => ({fp: {disc: [x, z, 0.4] as [number, number, number]}, from: 1977, label: `fair stall ${j}`})),
      {fp: {disc: [6.15, LANDING[1], 0.6] as [number, number, number]}, from: 1896, label: 'landing'},
      ...SHOPS.map(([x, z], j) => ({fp: {disc: [x, z, 0.35] as [number, number, number]}, from: 1896, label: `shophouse ${j}`})),
      ...HOUSES2.map(([x, z], j) => ({fp: {disc: [x, z, 0.33] as [number, number, number]}, from: 1896, label: `town house ${j}`})),
    ],
    openGround: [
      // the memorial park: the monument, the replica camp, the fair ground
      {x0: -44.0, x1: -33.4, z0: 44.6, z1: 57.0},
    ],
    urban: {from: 1925, rate: 0.9},
    // the town spreads as a ribbon along the Chao Phraya, ถนน 309 and ถนนสายเอเชีย, from In Buri's side to Phrom Buri and
    // Tha Chang (the real settlement is continuous along the river); the plain to the west (Bang Rachan, Mae La, the kilns)
    // stays rice and villages
    urbanBox: {x0: -22, x1: 30, z0: TILE.z0, z1: TILE.z1},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(R309, 0.7, 1938, 0.3),
      ...segs(R311W, 0.7, 1945, 0.3),
      ...segs(R311E, 0.7, 1948, 0.3),
      ...segs(R3030, 0.55, 1952, 0.3),
      ...segs(R3032, 0.55, 1955, 0.3),
      ...segs(R32, 0.85, 1958, 0.3),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1896, 2026],
    finale: 'lanterns',
    // the lanterns rise from the paddies north of the park, behind the heroes as the closing camera (south, el 21) sees them;
    // far enough back (~16 units past the monument) that each reads small and none comes near the lens or over the figures
    finaleAt: [MONUMENT[0] - 2.0, MONUMENT[1] - 16.0],
    finaleSpread: 0.35,
    life: {
      buffalo: [
        {x: -30, z: 34, r: 3, count: 4, from: 1400, to: 2026},
        {x: -54, z: 12, r: 3, count: 4, from: 1400, to: 1990},
        {x: -20, z: -24, r: 3, count: 3, from: 1400, to: 1980},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: SingBuriLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_singburi.wav',
  sky: {
    top: [
      [1480, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1480, '#ece2bc'],
      [1900, '#e8ecd2'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1480, '#b4ad62'], ...GROUND],
  },
  ambient: (Y) => 0.2 * (1 - Math.min(1, Math.max(0, (Y - 1800) / 80))),
  gloom: () => 0,
};
