import type {CityConfig} from '../../engine/types';
import {TratLandmarks} from './Landmarks';
import {ACTORS, BEACH_PEOPLE, LINERS, MARKET_PEOPLE, PARK_PIER, RESORT_LOTS, SHOPS, WEST_LIGHTS} from './actors';
import {
  BANGPHRA, BANGPHRA_W, CENTREPOINT, CHOM_PRASAT, DAN_KHAO, FALLS, FALLS_HILL, FLAG, HALL, ISLETS, LAEM_NGOP, LANDING, MARKET,
  MEMORIAL, NGOP_PIER, PIER_ROOT, RD3148, RD3155, RD3156, SALAK_PHET, SEA_CLEARINGS, TILE, TOWN, TRAT_RIVER, TRAT_RIVER_W, coastX, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 350 m/unit, +x east, +z south. The town on คลองบางพระ at the tile's north-east,
// แม่น้ำตราด down its east side to the estuary; the bay south-west to แหลมงอบ, the strait and เกาะช้าง filling the south-west
// quarter, all at true scale and on their real bearings (OSM). No wall: the engine's `city` is the town round the pillar. At the
// cover the tile is forest, the bay and เกาะช้าง, with the giant elephant wading toward the island.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const strip = (pts: P[], r: number, year: number, step = 1.2): [number, number, number, number][] =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as [number, number, number, number]);
  });
const BEACH_STRIP: P[] = [58.5, 60, 61.5, 63, 64].map((z) => [coastX(z) + 1.1, z] as P);
const disc = (p: P, r: number) => [p[0], p[1], r] as [number, number, number];
const segDist = (x: number, z: number, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz);
};
/** the engine's 4x4 paddy cells: none may touch the sea (a cell half on the water drew a field over the strait) */
const WET_CELLS: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  for (let x = TILE.x0; x < TILE.x1; x += 4)
    for (let z = TILE.z0; z < TILE.z1; z += 4) {
      const wet = [0, 1, 2, 3, 4].some((i) => [0, 1, 2, 3, 4].some((j) => inSea(x + i, z + j)));
      // a cell a road crosses is the road's (the engine keeps paddies off it)
      const onRoad = [RD3148, RD3155, RD3156].some((r) => r.slice(1).some((b, k) => segDist(x + 2, z + 2, r[k], b) < 0.7));
      if (wet && !onRoad) out.push([x + 2, z + 2, 0.4]);
    }
  return out;
})();

export const TRAT: CityConfig = {
  id: 'trat',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ตราด', sub: 'เมืองเกาะครึ่งร้อย ช้างเดินลุยทะเล'},
    finale: {kicker: 'ราว พ.ศ. 2300 – 2569', title: 'ตราด', sub: 'เมืองเกาะครึ่งร้อย สุดทางบูรพา'},
    approxBefore: 1800,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    forest: '#4a8638',
    peaks: [
      // เกาะช้าง's mountains from OSM summits (heights ×3.75 so เขาสลักเพชร, 744 m, stands 8 high; each peak's 1.7 r inside the island) and the falls' hill above ธารมะยม
      [SALAK_PHET[0], SALAK_PHET[1], 8.0, 6.5],
      [-54.6, 57.4, 6.2, 6.5],
      [CHOM_PRASAT[0], CHOM_PRASAT[1], 6.7, 3.0],
      [-61.5, 77.9, 5.0, 2.1],
      [-61.7, 74.6, 5.1, 2.6],
      [-52.4, 80.0, 5.0, 2.8],
      [-52.9, 52.7, 4.9, 4.8],
      [-50.2, 51.6, 4.1, 3.3],
      [-60.0, 40.0, 4.3, 3.0],
      [-58.0, 62.0, 5.4, 4.8],
      [-62.0, 50.0, 4.8, 5.4],
      FALLS_HILL,
    ],
    rivers: [
      // the first river carries the engine's generic boats: แม่น้ำตราด, then คลองบางพระ through the old town
      {path: TRAT_RIVER, width: TRAT_RIVER_W},
      {path: BANGPHRA, width: BANGPHRA_W},
    ],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 4,
      hz: 4,
      outline: TOWN,
      // no wall is drawn (noWall); these years only clear the town's ground, all before the clip starts
      moat: [1700.3, 1700.4],
      wall: [1700.3, 1700.4],
      gates: [1700.3, 1700.4],
      groundFrom: 1700.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the town fills from Taksin's time through the canal-port century (the counter runs 1758-1890)
      built: [1765, 120],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN, which hides it
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1960, 50],
      keepOut: [
        [HALL[0], HALL[1], 1.2],
        [FLAG[0], FLAG[1], 0.5],
        [LANDING[0], LANDING[1], 0.6],
        [MARKET[0] - 0.8, MARKET[1] + 0.7, 0.6],
        ...SHOPS.map((s) => [s.x, s.z, 0.38] as [number, number, number]),
        ...LINERS.map(([x, z]) => [x, z, 0.25] as [number, number, number]),
        // the procession's road from the north to the hall
        ...[[-2.2, 6.0], [-1.9, 5.0], [-1.6, 4.0], [-1.2, 3.0]].map(([x, z]) => [x, z, 0.45] as [number, number, number]),
      ],
    },
    villages: {
      // fishing villages and orchard hamlets on the coast and along the roads; on เกาะช้าง the east-coast villages
      centers: [LAEM_NGOP, [-20.5, 19.6], [-12, 15.6], [11, 28.7], [13.9, 46.6], [-45, 10], [-25, 10], [-63, 66], [-48, 80], [10, -6], [-10, -5]],
      built: [1700, 1800],
    },
    forestCity: 1700,
    clearings: [
      ...SEA_CLEARINGS,
      // the hall, the landing and the procession's road (cleared well before the clip)
      [HALL[0], HALL[1], 1.4, 1700],
      [LANDING[0], LANDING[1], 1.0, 1700],
      [MARKET[0] - 0.6, MARKET[1] + 0.8, 1.2, 1700],
      ...strip([[-2.2, 6.0], [-1.7, 4.2], [-1.2, 3.0], [FLAG[0], FLAG[1]]], 0.9, 1700),
      // the falls and the park's pier and trail (the falls are always open water and rock)
      [FALLS[0], FALLS[1], 0.9, -1e9],
      ...strip([PARK_PIER[0], [-49.2, 43.4], [FALLS[0] + 0.9, FALLS[1]]], 0.6, 1700),
      [PIER_ROOT[0], PIER_ROOT[1], 0.8, 1700],
      // หาดทรายขาว: the sand is always open; the resorts' lots are cleared before the grow beat
      ...strip(BEACH_STRIP, 0.9, -1e9, 0.8),
      ...RESORT_LOTS.map(([x, z]) => [x, z, 0.55, 1700] as [number, number, number, number]),
      // the resort and village lots along เกาะช้าง's west coast, cleared as the resorts go up (lit in the finale)
      ...WEST_LIGHTS.map(([x, z]) => [x, z, 0.5, 1990] as [number, number, number, number]),
      // the ferry piers and the memorial at แหลมงอบ
      [CENTREPOINT[0], CENTREPOINT[1], 1.0, 1700],
      [DAN_KHAO[0], DAN_KHAO[1], 1.0, 1700],
      [NGOP_PIER[0] + 0.5, NGOP_PIER[1] - 0.6, 0.8, 1700],
      [MEMORIAL[0], MEMORIAL[1], 0.8, 1700],
    ],
    // Trat is orchard country (durian, rambutan, mangosteen), not rice: no paddy squares; the orchard trees stay
    paddies: [2100, 2101],
    sites: [
      // the sea (no hut or block on it)
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      ...WET_CELLS,
      ...ISLETS.map((i) => {
        const cx = i.reduce((s, p) => s + p[0], 0) / i.length;
        const cz = i.reduce((s, p) => s + p[1], 0) / i.length;
        return [cx, cz, 0.6] as [number, number, number];
      }),
      disc(HALL, 1.1),
      disc(FALLS, 0.8),
      disc(PIER_ROOT, 0.6),
      ...BEACH_STRIP.map((p) => disc(p, 0.7)),
      ...RESORT_LOTS.map((p) => disc(p, 0.3)),
      ...BEACH_PEOPLE.map((p) => disc(p, 0.15)),
      ...MARKET_PEOPLE.map((p) => disc(p, 0.1)),
    ],
    footprints: [],
    openGround: [
      // the hall's ground
      {x0: HALL[0] - 1.2, x1: HALL[0] + 1.6, z0: HALL[1] - 0.8, z1: HALL[1] + 0.8},
      // the beach and its resorts
      {x0: coastX(61) - 0.2, x1: coastX(61) + 3.7, z0: 58.4, z1: 64.2},
    ],
    // a high rate keeps the engine's late forest clearing to the mainland round the town: เกาะช้าง stays forest (a national
    // park since 2525)
    urban: {from: 1960, rate: 2.5},
    // the built-up town today round the pillar and out along the roads
    urbanBox: {x0: -6, x1: 6, z0: -5, z1: 9},
    // a small provincial town: few towers
    sprawl: {height: 0.45, tall: 0.02},
    highRise: 2000,
    towers: [],
    roads: [
      ...segs(RD3148, 0.5, 1930),
      ...segs(RD3156, 0.45, 1970),
      ...segs(RD3155, 0.45, 1970),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1700, 2026],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: -12, z: 15.6, r: 2.5, count: 4, from: 1700, to: 1975},
        {x: 11, z: 28.7, r: 2.5, count: 3, from: 1700, to: 1985},
      ],
      people: [{x: MARKET[0], z: MARKET[1] - 1.2, r: 1.0, count: 12, from: 1990, to: 2027}],
      stalls: [],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: TratLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_trat.wav',
  // every light and colour change runs inside a beat whose counter moves slowly (port 1830-1890, grow 1983-2012), never across a
  // counter jump; the payoff warms toward golden hour inside its own beat (2013-2025.5)
  sky: {
    top: [
      [1700, '#5f9fcf'],
      [1983, '#5f9fcf'],
      [2012, '#4a8ed6'],
      [2016, '#4a8ed6'],
      [2025.5, '#5f7cb8'],
    ],
    bottom: [
      [1700, '#e6e2c4'],
      [1830, '#e6e2c4'],
      [1890, '#e2eed9'],
      [1983, '#e2eed9'],
      [2012, '#d3e8f7'],
      [2016, '#d3e8f7'],
      [2025.5, '#f6c896'],
    ],
    ground: [
      [1700, '#a2a866'],
      [1830, '#a2a866'],
      [1890, '#98a462'],
      [1983, '#98a462'],
      [2012, '#8f9a7f'],
    ],
  },
  // a forest-and-sea opening reads dark: extra sky fill until the town is up, eased out in the port beat
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1830) / 60))),
  gloom: () => 0,
};
