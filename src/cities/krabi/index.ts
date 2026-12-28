import type {CityConfig} from '../../engine/types';
import {KrabiLandmarks} from './Landmarks';
import {ACTORS, OLD_HUTS, STALLS} from './actors';
import {
  BENCHA, CHAO_FA, CRAB, DIG, EAST, EAST_W, GROVE, HALL, HERO_AT, HWY4, ISLANDS, KKN_E, KKN_R, KKN_W, MARKET, NORTH_RD, OLD_HALL, OLD_LANDING,
  OLD_TOWN, RACKS, RIVER, RIVER_W, SEA_CLEARINGS, SWORDS_AT, TILE, TOWERS, TOWN, TOWN_RD, WEST, WEST_W, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 150 m/unit, +x east, +z south. The town on the west bank of the Krabi river at
// true scale, the estuary and the bay to the south, เกาะกลาง's mangroves east of the estuary, เขาขนาบน้ำ 2 km up the river and
// the old town at บ้านตลาดเก่า 4.5 km up; ไร่เลย์ and หมู่เกาะพีพี drawn closer at the tile's west and south edges on their real
// bearing. No wall: the engine's `city` is the town on the west bank. At the cover the tile is forest, mangrove, the karst and
// the bay, with the giant sword coming out of the earth on เกาะกลาง.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const strip = (pts: P[], r: number, year: number, step = 1.2): [number, number, number, number][] =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as [number, number, number, number]);
  });
/** the grove's ellipse as a few round clearings (open hill fields before the rubber, cleared before the clip starts) */
const GROVE_DISCS: [number, number, number][] = [
  [GROVE.c[0], GROVE.c[1], 3.6],
  [GROVE.c[0] - 3.6, GROVE.c[1], 3.0],
  [GROVE.c[0] + 3.6, GROVE.c[1], 3.0],
  [GROVE.c[0] - 5.6, GROVE.c[1], 1.6],
  [GROVE.c[0] + 5.6, GROVE.c[1], 1.6],
];

export const KRABI: CityConfig = {
  id: 'krabi',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'กระบี่', sub: 'เมืองกระบี่คู่ ปากน้ำ เขาขนาบน้ำ'},
    finale: {kicker: 'ราว พ.ศ. 2400 – 2569', title: 'กระบี่', sub: 'กระบี่เมืองน่าอยู่ ผู้คนน่ารัก'},
    approxBefore: 1960,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    forest: '#4a8638',
    peaks: [
      // [x, z, height, radius]: the gentle high ground west of the old town (the dig and the grove), and the hills far out at
      // the tile's corners (kept off the river, the town and the channels)
      // เขาพนมเบญจา drawn closer at the north edge on its real bearing, at its true height (places.ts)
      BENCHA,
      [GROVE.c[0], GROVE.c[1] - 1.5, 1.6, 4.5],
      [DIG[0] - 2.0, DIG[1] + 0.6, 1.2, 2.4],
      [-33, -26, 3.2, 5.0],
      [-34, -7, 2.6, 4.0],
      [29, -28, 3.0, 5.0],
      [34, -12, 2.4, 4.0],
    ],
    rivers: [
      // the first river carries the engine's generic boats
      {path: RIVER, width: RIVER_W},
      {path: EAST, width: EAST_W},
      {path: WEST, width: WEST_W},
    ],
    // no road crosses the water in the drawn part of the tile (checked against the paths: docs/briefs/krabi_onep/README.md)
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 8,
      hz: 16,
      outline: TOWN,
      // no wall is drawn (noWall); these years only clear the town's ground, all before the clip starts (1700)
      moat: [1700.3, 1700.4],
      wall: [1700.3, 1700.4],
      gates: [1700.3, 1700.4],
      groundFrom: 1700.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // ปากน้ำ was a fishing village before the seat moved down in ราว 2443; the town fills from then through the tourist era
      built: [1880, 130],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN, which hides it
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1975, 40],
      keepOut: [
        [HALL[0], HALL[1], 1.4],
        [CHAO_FA[0] - 0.3, CHAO_FA[1], 0.8],
        [CRAB[0], CRAB[1], 0.8],
        [MARKET[0], MARKET[1], 0.9],
        // the carriers' way from the pier to the hall
        ...[[0.6, -2.0], [0.2, -1.2], [-0.2, -0.4]].map(([x, z]) => [x, z, 0.5] as [number, number, number]),
        ...STALLS.map(([x, z]) => [x, z, 0.45] as [number, number, number]),
      ],
    },
    villages: {
      // fishing villages on เกาะกลาง and along the channels, hamlets on the west bank's dry ground
      centers: [[7, 4], [12, 18], [16, -14], [-14, -10], [-22, -6], [-12, 4], [-34, 14]],
      built: [1700, 1800],
    },
    forestCity: 1700,
    clearings: [
      ...SEA_CLEARINGS,
      // the cover's mound on เกาะกลาง
      [HERO_AT[0] + 0.5, HERO_AT[1], 4.4, -1e9],
      // the dig, the old town, its landing and the procession's way, the hall at ปากน้ำ, the pier (all before the clip)
      [DIG[0], DIG[1], 3.4, 1700],
      // open slope south-east of the dig, between it and the camera
      [DIG[0] + 2.2, DIG[1] + 2.0, 2.4, 1700],
      [OLD_TOWN[0], OLD_TOWN[1], 2.6, 1700],
      ...strip([[OLD_LANDING[0], OLD_LANDING[1]], [OLD_HALL[0] + 0.7, OLD_HALL[1] + 0.2]], 1.0, 1700),
      // open ground between the landing and the river, so the camera over the river sees the procession
      [OLD_LANDING[0] - 1.2, OLD_LANDING[1] + 0.9, 1.8, 1700],
      [OLD_LANDING[0] - 0.2, OLD_LANDING[1] + 1.6, 1.4, 1700],
      [HALL[0], HALL[1], 1.5, 1700],
      [CHAO_FA[0], CHAO_FA[1], 1.0, 1700],
      // the open hill fields that become the rubber grove, and the racks
      ...GROVE_DISCS.map(([x, z, r]) => [x, z, r, 1700] as [number, number, number, number]),
      [RACKS[0], RACKS[1], 1.6, 1700],
      // the open ground behind เขาขนาบน้ำ where the swords rise in the payoff
      [SWORDS_AT[0], SWORDS_AT[1], 2.4, 1700],
    ],
    paddies: [1880, 1990],
    sites: [
      // the sea (no hut or block on it)
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      ...ISLANDS.map((i) => [i.c[0], i.c[1], i.r * 1.3] as [number, number, number]),
      [KKN_W[0], KKN_W[1], KKN_R * 1.1],
      [KKN_E[0], KKN_E[1], KKN_R * 1.1],
      ...TOWERS.map(([x, z, , r]) => [x, z, r * 1.1] as [number, number, number]),
      [HERO_AT[0], HERO_AT[1], 4.0],
      [HALL[0], HALL[1], 0.7],
      [CRAB[0], CRAB[1], 0.5],
      [OLD_HALL[0], OLD_HALL[1], 0.9],
      [DIG[0], DIG[1], 1.4],
      [RACKS[0], RACKS[1], 1.3],
      [SWORDS_AT[0], SWORDS_AT[1], 1.4],
      ...GROVE_DISCS,
    ],
    footprints: [
      ...OLD_HUTS.map(([x, z], j) => ({fp: {rect: [x, z, 0.56, 0.44] as [number, number, number, number]}, from: 1858, label: `old town hut ${j}`})),
      ...STALLS.map(([x, z], j) => ({fp: {rect: [x, z, 0.54, 0.4] as [number, number, number, number]}, from: 2012, label: `night market stall ${j}`})),
    ],
    openGround: [
      // the hall's lawn, and the riverfront promenade with the crab and the night market
      {x0: HALL[0] - 1.4, x1: HALL[0] + 1.2, z0: HALL[1] - 1.0, z1: HALL[1] + 1.0},
      {x0: CRAB[0] - 2.4, x1: CRAB[0] + 0.5, z0: CRAB[1] - 1.0, z1: CRAB[1] + 3.6},
    ],
    urban: {from: 1975, rate: 0.35},
    // the built-up land today: the town on the west bank and its ribbon up the road
    urbanBox: {x0: -9, x1: 0.4, z0: -18, z1: 7},
    // a small provincial town: few towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 2000,
    towers: [],
    roads: [
      ...segs(TOWN_RD, 0.6, 1900),
      ...segs(NORTH_RD, 0.4, 1900),
      ...segs(HWY4, 0.6, 1950),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1700, 2026],
    finale: 'fireworks',
    // the bursts open in the sky behind เขาขนาบน้ำ as the closing camera sees it: ~70 units north of the camera, past the
    // tile's north edge, centred on its line of sight; spread kept inside the frame's width at that distance (±10 units)
    finaleAt: [1.4, -64],
    finaleSpread: 0.7,
    life: {
      buffalo: [
        {x: -14, z: -10, r: 2.0, count: 3, from: 1700, to: 1975},
        {x: -22, z: -6, r: 2.0, count: 3, from: 1700, to: 1985},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: KrabiLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_krabi.wav',
  // every light and colour change runs inside a beat whose counter moves slowly (rubber 1925-1958, grow 1984-2012), never
  // across a counter jump; the payoff warms toward dusk inside its own beat (2021-2025.5)
  sky: {
    top: [
      [1700, '#5f9fcf'],
      [1984, '#5f9fcf'],
      [2012, '#4a8ed6'],
      [2021, '#4a8ed6'],
      [2025.5, '#6a8ec0'],
    ],
    bottom: [
      [1700, '#e6e2c4'],
      [1925, '#e6e2c4'],
      [1958, '#e2eed9'],
      [1984, '#e2eed9'],
      [2012, '#d3e8f7'],
      [2021, '#d3e8f7'],
      [2025.5, '#f4d6a6'],
    ],
    ground: [
      [1700, '#a2a866'],
      [1925, '#a2a866'],
      [1958, '#98a462'],
      [1984, '#98a462'],
      [2012, '#8f9a7f'],
    ],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md), eased out in the rubber beat
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1925) / 33))),
  gloom: () => 0,
};
