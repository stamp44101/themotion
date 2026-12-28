import type {CityConfig} from '../../engine/types';
import {RanongLandmarks} from './Landmarks';
import {ACTORS, BATHERS, MANGROVES, POOLS, SHOPS} from './actors';
import {
  CALLBACK_AT, CREEK, CREEK_W, CUSTOMS, FISHPORT, HOTSPRING, ISLANDS, KAWTHAUNG, KAW_JETTY, MINE_TRAIL, MINES_AT, PALACE, RD4, RD_CUSTOMS,
  RD_PORT, RUEANG_RAT, RESIDENCE, SEA_CLEARINGS, TILE, TOMB, TOWN, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 350 m/unit, +x east, +z south. The town in the valley of คลองหาดส้มแป้น under
// its hills (the palace hill, the tomb hill, เขาน้ำร้อน east of the hot spring); the Kra Buri estuary west of it with the fishing
// port at ปากน้ำ, Kawthaung across the water on its real bearing (~283°, 10 km), เกาะช้าง and เกาะพยาม at the south-west edge,
// all at true scale from OSM. No wall: the engine's `city` is the town round the pillar. At the cover the tile is forest, the
// estuary and the islands, with the giant tin miner panning in the valley south of the town.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const disc = (p: P, r: number) => [p[0], p[1], r] as [number, number, number];
const segDist = (x: number, z: number, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz);
};
/** the engine's 4x4 paddy cells that touch the sea (none may: a cell half on the water drew a field over it) */
const WET_CELLS: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  for (let x = TILE.x0; x < TILE.x1; x += 4)
    for (let z = TILE.z0; z < TILE.z1; z += 4) {
      const wet = [0, 1, 2, 3, 4].some((i) => [0, 1, 2, 3, 4].some((j) => inSea(x + i, z + j)));
      const onRoad = [RD4, RD_PORT, RD_CUSTOMS].some((r) => r.slice(1).some((b, k) => segDist(x + 2, z + 2, r[k], b) < 0.7));
      if (wet && !onRoad) out.push([x + 2, z + 2, 0.4]);
    }
  return out;
})();

// The counter reads ราว on every year that is not a sourced exact date: everywhere but the held beats (2387, 2433, 2510, 2540)
// and the landing on today. The overlay reads approxBefore after yearAt for the same frame, so yearAt notes the time.
let lastT = 0;
const EXACT = ['mines', 'royal', 'spring', 'mangrove', 'today'].map((id) => STORY.at(id));
const yearAt = (t: number) => {
  lastT = t;
  return STORY.yearAt(t);
};

export const RANONG: CityConfig = {
  id: 'ranong',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ระนอง', sub: 'เมืองแร่ดีบุก ฝนแปดแดดสี่'},
    finale: {kicker: 'ราว พ.ศ. 2379 – 2569', title: 'ระนอง', sub: 'ธารน้ำแร่ บ่อแร่ดีบุก'},
    get approxBefore() {
      return EXACT.some(([a, b]) => lastT >= a && lastT <= b) ? 0 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    forest: '#3f7f3a',
    peaks: [
      // OSM summits (natural=peak), heights ×3.75 like Trat's: เขานมสาว (1,007 m) on the tile's east edge (pulled 1.3 in) and
      // Khao Nom Sao (898 m) south of the valley are the big ones; เขาน้ำร้อน east of the hot spring is the callback's crown;
      // the town's own knolls (the palace hill เขานิเวศน์, the tomb hill); เขาจอมแหลม, เขาสามแหลม, เขาหินช้าง (364 m) and
      // เขาเมืองสูง north of the town; เขาปากน้ำ by the port; เกาะช้าง's summits; heights without an OSM `ele` are estimates
      [22.0, 32.2, 10.0, 6.0],
      [1.0, 54.2, 9.6, 6.5],
      [CALLBACK_AT[0], CALLBACK_AT[1], 3.2, 2.6],
      [PALACE[0], PALACE[1], 0.9, 0.9],
      [TOMB[0], TOMB[1], 1.1, 1.0],
      [16.3, -7.1, 4.5, 4.5],
      [5.8, -5.9, 1.6, 1.8],
      [-3.4, -15.8, 3.0, 3.0],
      [-1.6, -19.9, 3.9, 3.0],
      [12.0, -25.5, 5.0, 4.5],
      [-12.8, -2.5, 1.5, 1.6],
      [-59.9, 42.7, 3.0, 2.6],
      [-60.9, 46.1, 2.8, 2.4],
      [-62.2, 49.0, 2.6, 2.4],
      [-38.7, 14.0, 2.0, 2.2],
      [-22.9, -24.5, 2.5, 3.0],
    ],
    rivers: [{path: CREEK, width: CREEK_W}],
    // ทล.4 over the creek north-east of the pillar
    bridges: [{at: 11.65, year: 1955, modernYear: 1985}],
    noMoat: true,
    noWall: true,
    city: {
      hx: 4,
      hz: 4,
      outline: TOWN,
      moat: [1700.3, 1700.4],
      wall: [1700.3, 1700.4],
      gates: [1700.3, 1700.4],
      groundFrom: 1700.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the tin town fills from the concession through the 1880s; modern blocks from the port years
      built: [1846, 60],
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1968, 40],
      keepOut: [
        [PALACE[0], PALACE[1], 1.0],
        [RESIDENCE[0], RESIDENCE[1], 0.9],
        [TOMB[0], TOMB[1], 0.9],
        [HOTSPRING[0], HOTSPRING[1] + 0.5, 1.3],
        ...SHOPS.map((s) => [s.x, s.z, 0.38] as [number, number, number]),
        // ถนนเรืองราษฎร์ (the processions' street)
        ...RUEANG_RAT.map(([x, z]) => [x, z, 0.45] as [number, number, number]),
      ],
    },
    villages: {
      // fishing hamlets on the estuary shore and orchard hamlets in the valleys; Kawthaung across the water
      centers: [[-11.5, 3.0], [-9.5, -5.0], [-3, 16], [-6, 30], [6, -12], KAWTHAUNG, [-56, 44]],
      built: [1700, 1800],
    },
    forestCity: 1700,
    clearings: [
      ...SEA_CLEARINGS,
      // the mines in the creek valley (opened in the mines beat), the hot spring's ground, the landmarks' hilltops
      [MINES_AT[0] + 0.2, MINES_AT[1] + 0.9, 2.8, 1843],
      // the miners' trail up the creek valley (a footpath long before the concession)
      ...MINE_TRAIL.map(([x, z]) => [x, z, 0.9, 1700] as [number, number, number, number]),
      [HOTSPRING[0], HOTSPRING[1] + 0.5, 1.1, 1700],
      [PALACE[0], PALACE[1], 0.8, 1700],
      [RESIDENCE[0], RESIDENCE[1], 0.8, 1700],
      [TOMB[0], TOMB[1], 0.7, 1700],
      [FISHPORT[0] + 0.6, FISHPORT[1], 0.9, 1700],
      [CUSTOMS[0] + 0.4, CUSTOMS[1], 0.7, 1700],
      [KAW_JETTY[0] - 0.5, KAW_JETTY[1] - 0.5, 0.8, 1700],
      // the bank by the fishing port: a tall forest tree there stood right under the caption and hid the pier in the
      // mangrove shot (44 s, [local]'s note on PR #116)
      [-14.96, 6.25, 0.45, 1700],
    ],
    // a tin and orchard valley under the hills: no paddy squares
    paddies: [2100, 2101],
    sites: [
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      ...WET_CELLS,
      ...ISLANDS.filter((i) => i.length < 40).map((i) => {
        const cx = i.reduce((s, p) => s + p[0], 0) / i.length;
        const cz = i.reduce((s, p) => s + p[1], 0) / i.length;
        return [cx, cz, 0.5] as [number, number, number];
      }),
      disc(PALACE, 0.8),
      disc(RESIDENCE, 0.7),
      disc(TOMB, 0.6),
      disc(CALLBACK_AT, 1.2),
      ...POOLS.map((p) => disc(p, 0.3)),
      ...BATHERS.map((p) => disc(p, 0.1)),
      ...MANGROVES.map((p) => disc(p, 0.25)),
      disc(FISHPORT, 0.6),
    ],
    footprints: [],
    openGround: [
      // the hot spring park
      {x0: HOTSPRING[0] - 0.8, x1: HOTSPRING[0] + 0.9, z0: HOTSPRING[1] - 0.2, z1: HOTSPRING[1] + 1.3},
    ],
    urban: {from: 1968, rate: 2.0},
    urbanBox: {x0: -5, x1: 3, z0: -8, z1: 4},
    sprawl: {height: 0.45, tall: 0.02},
    highRise: 2000,
    towers: [],
    roads: [...segs(RD4, 0.5, 1955), ...segs(RD_PORT, 0.45, 1960), ...segs(RD_CUSTOMS, 0.4, 1970)],
    ringRoadYear: 1e9,
    cars: [1960, 2026],
    boats: [1700, 2026],
    // no engine finale: its fireworks burst over the town at y 16-26, right in the lens of the close end shot on the giant (and
    // a luma jump for check_render); the end's spectacle is the rain, the lit trawlers and the giant. Any other value draws none.
    finale: 'none' as unknown as CityConfig['layout']['finale'],
    life: {buffalo: [], people: [], stalls: []},
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: RanongLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_ranong.wav',
  // every light change runs inside a beat whose counter moves slowly; the rain payoff darkens toward a wet dusk inside its own
  // beat (1998-2025.5)
  sky: {
    top: [
      [1700, '#6a9cc4'],
      [1998, '#6a9cc4'],
      [2012, '#5a7fa6'],
      [2025.5, '#3e5478'],
    ],
    bottom: [
      [1700, '#dfe3cf'],
      [1998, '#dfe3cf'],
      [2012, '#c9cdc6'],
      [2025.5, '#e0a27c'],
    ],
    ground: [
      [1700, '#94a062'],
      [1998, '#94a062'],
      [2025.5, '#7a8664'],
    ],
  },
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1860) / 28))),
  gloom: () => 0,
  rain: [[47.5, 56.5]],
};
