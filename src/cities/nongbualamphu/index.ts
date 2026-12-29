import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {NongBuaLamphuLandmarks} from './Landmarks';
import {ACTORS} from './actors';
import {
  ARMY_LANE, ATTACK_LANE, BUDDHA, CAMP_C, ERAWAN, ERAWAN_H, FLEE_LANE, GOV, GOV_ROAD, LAK_MUEANG, OLD_TOWN, PILGRIM_LANE, POND,
  POND_C, R210, R228, RING_E, RING_N, RING_W, SETTLER_LANE, SHRINE, SIAM_LANE, STAIR_FOOT, STOCKADE, TILE, FIRST_HUTS, TOWN_TREES, WAT_MAHACHAI,
  WAT_PHOCHAI, WAT_SIKHUN,
} from './places';
import {STORY} from './timeline';

// World origin = the Naresuan shrine (places.ts), 100 m/unit, +x east, +z south, true scale and place. The engine's `city` is
// the old town's footprint on the pond's north-west shore, never walled (noWall): Phra Wo and Phra Ta's stockade of 2310 is
// Landmarks.tsx's own. The pond is drawn there too (a closed `path` river would be a ring channel), and `sites` keep the
// engine's houses, trees and roads off it. Tham Erawan is a hill at the west edge (a far place on its real bearing).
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
/** the pond's area as sites: a grid of small circles inside its outline, and its rim */
const inPoly = (pts: P[], x: number, z: number) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};
const pondSites: [number, number, number][] = [];
for (let x = 2.0; x <= 7.0; x += 0.35) for (let z = 2.0; z <= 6.0; z += 0.35) if (inPoly(POND, x, z)) pondSites.push([x, z, 0.32]);
for (const [x, z] of [...POND, POND[0]]) pondSites.push([x, z, 0.35]);

// The counter reads ราว everywhere except on the held years and the landing (2370, 2536, 2569). The engine has only
// approxBefore, so the story remembers the last year it gave the overlay and approxBefore follows it (lead's review rule).
let lastY = 0;
const yearAt = (t: number) => (lastY = STORY.yearAt(t));
const exact = (Y: number) => Math.abs(Y - 1827) < 0.5 || Math.abs(Y - 1993) < 0.5 || Y >= 2025.5;

export const NONGBUALAMPHU: CityConfig = {
  id: 'nongbualamphu',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'หนองบัวลำภู', sub: 'ช้างศึกพระนเรศวร ริมหนองบัว'},
    finale: {kicker: 'นครเขื่อนขันธ์กาบแก้วบัวบาน', title: 'หนองบัวลำภู', sub: 'ศาลสมเด็จพระนเรศวร เด่นสกาวถ้ำเอราวัณ'},
    get approxBefore() {
      return exact(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // Tham Erawan's limestone hill at the west edge, a far place on its bearing
    peaks: [
      [ERAWAN[0], ERAWAN[1], ERAWAN_H, 2.6],
      [ERAWAN[0] - 1.6, ERAWAN[1] + 2.4, 4.2, 2.0],
    ],
    rivers: [],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 9,
      hz: 11,
      outline: OLD_TOWN,
      moat: [1e9, 1e9],
      wall: [1e9, 1e9],
      gates: [1e9, 1e9],
      groundFrom: 1556,
    },
    gates: [],
    houses: {
      // a few huts with the settlers, filling through the middle beats; most deserted when Vientiane takes the town
      // every year that grows something is one the counter runs through (it jumps 2124 -> 2300 and 2322 -> 2370):
      // the town is built by 1580, half abandoned in 1771-74, rebuilt through the grow beat
      built: [1556, 24],
      abandon: {prob: 0.55, from: 1771, spread: 3, rebuild: 1830, rebuildSpread: 60},
      modern: [1950, 50],
      keepOut: [
        [SHRINE[0], SHRINE[1], 1.3],
        // the camp ground (สนามนเรศวร) and the settlers' landing on the north shore stay open
        [CAMP_C[0], CAMP_C[1], 4.0],
        [4.6, 1.0, 1.5],
        [WAT_MAHACHAI[0], WAT_MAHACHAI[1], 0.8],
        [LAK_MUEANG[0], LAK_MUEANG[1], 0.4],
        [WAT_SIKHUN[0], WAT_SIKHUN[1], 0.6],
        [WAT_PHOCHAI[0], WAT_PHOCHAI[1], 0.5],
      ],
    },
    villages: {
      // no village between the town and Tham Erawan (open ground and forest there)
      centers: [[-24, 6], [16, 20], [24, -14], [-14, 26], [28, 8], [-26, -30], [6, -30], [-2, 28], [30, -32], [-12, -20]],
      built: [1558, 22],
    },
    forestCity: 1556,
    clearings: [
      // the cover's pond and its shore open, and the plain the settlers come down
      [POND_C[0], POND_C[1], 4.5, -1e9],
      [-1, -2, 7, -1e9],
      ...alongPath(SETTLER_LANE, 1.0, 1.6, -1e9),
      // the Ayutthaya army's way up from the south-west
      ...alongPath(ARMY_LANE, 1.0, 1.8, 1500),
      // Vientiane's road down from the north, the way out to the south-east, the Siamese road from the south
      ...alongPath(ATTACK_LANE, 1.0, 1.5, 1770),
      ...alongPath(FLEE_LANE, 1.0, 1.6, 1770),
      ...alongPath(SIAM_LANE, 1.0, 1.8, 1770),
      // the ground round the stockade
      ...alongPath([...STOCKADE, STOCKADE[0]], 0.8, 1.0, 1758),
      // Tham Erawan's foot and stair
      [STAIR_FOOT[0], STAIR_FOOT[1], 1.6, -1e9],
      ...alongPath(PILGRIM_LANE, 0.6, 0.9, -1e9),
      // the open plain of fields between the town and Tham Erawan (47 km in life, the tile's west edge here)
      ...alongPath([[STAIR_FOOT[0] + 1.5, STAIR_FOOT[1]], [-26, -11.5], [-16, -9.5]], 1.4, 2.6, -1e9),
      // the government centre's ground
      [GOV[0], GOV[1], 4.2, 1980],
    ],
    paddies: [1830, 1900],
    sites: [
      ...pondSites,
      [SHRINE[0], SHRINE[1], 1.0],
      [WAT_MAHACHAI[0], WAT_MAHACHAI[1], 0.7],
      [LAK_MUEANG[0], LAK_MUEANG[1], 0.35],
      [WAT_SIKHUN[0], WAT_SIKHUN[1], 0.55],
      [WAT_PHOCHAI[0], WAT_PHOCHAI[1], 0.45],
      [BUDDHA[0], BUDDHA[1], 1.4],
      ...TOWN_TREES.map(([x, z, s]) => [x, z, 0.55 * s] as [number, number, number]),
      ...FIRST_HUTS.map(([x, z]) => [x, z, 0.45] as [number, number, number]),
    ],
    footprints: [
      {fp: {rect: [GOV[0], GOV[1] - 1.0, 7.0, 5.4]}, from: 1990, label: 'government centre'},
    ],
    openGround: [
      // สนามนเรศวร, the shrine's park (the fair's ground)
      {x0: -3.9, x1: 2.3, z0: -4.4, z1: 1.8},
      // the Nong Bua pond and its banks (the public park round it): no block's slab over the water
      {x0: 1.6, x1: 7.3, z0: 1.6, z1: 6.4},
      // the government centre's forecourt
      {x0: GOV[0] - 3.6, x1: GOV[0] + 3.6, z0: GOV[1] - 4, z1: GOV[1] + 2.8},
      // Tham Erawan's foot
      {x0: -46, x1: -34, z0: -20, z1: -8},
    ],
    urban: {from: 1940, rate: 1.4},
    urbanBox: {x0: -34, x1: 20, z0: -32, z1: 30},
    // a low provincial town: no towers
    sprawl: {height: 0.55, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(R210, 0.7, 1930, 0.4),
      ...segs(R228, 0.6, 1940, 0.5),
      ...segs(RING_W, 0.6, 1985, 0.3),
      ...segs(RING_E, 0.6, 1986, 0.3),
      ...segs(RING_N, 0.6, 1987, 0.3),
      ...segs(GOV_ROAD, 0.5, 1990),
    ],
    ringRoadYear: 1e9,
    cars: [1945, 2026],
    boats: [1e9, 1e9],
    finale: 'lanterns',
    // the closing camera looks SE at the statue (az 216-222): the lanterns rise ~14 units behind it, over the pond side, as many small lights
    finaleAt: [8.5, 11.5],
    finaleSpread: 0.4,
    life: {
      buffalo: [
        {x: -20, z: 12, r: 3, count: 4, from: 1580, to: 1990},
        {x: 18, z: 16, r: 3, count: 3, from: 1580, to: 1980},
        {x: -14, z: -30, r: 3, count: 4, from: 1580, to: 2026},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: NongBuaLamphuLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_nongbualamphu.wav',
  sky: {
    top: [
      [1500, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1500, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1500, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md); plus a fill over the engine's two
  // nights in these beats (4.9 s, Y ~1558.7, and 10.9 s, Y ~1575.0), so the settlers' landing and the prince in his camp stay in
  // steady light (as Chanthaburi does; the sky still follows the 6 s day cycle). Both bumps end inside their beats' years.
  ambient: (Y) => {
    const base = 0.35 * (1 - Math.min(1, Math.max(0, (Y - 1556) / 24)));
    const bump = (c: number, half: number, a: number) => {
      const d = Math.abs(Y - c) / half;
      return d < 1 ? a * 0.5 * (1 + Math.cos(Math.PI * d)) : 0;
    };
    return base + bump(1558.7, 4.4, 0.8) + bump(1575.0, 4.0, 1.5);
  },
  gloom: () => 0,
};
