import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {BuengKanLandmarks} from './Landmarks';
import {ACTORS, FOUND_HOUSES, SETTLE_PATH, seedAt, PLOT_COLS, PLOT_ROWS} from './actors';
import {
  BRIDGE, BRIDGE_ROAD, CLOCK, FIRST_RUBBER, GARDENS, LANDING, LAO_PIER, LAO_ROAD, MARKET, OFFICE, OLD_CORE, PHU_TOK, PIER,
  RIVER_ROAD, ROAD_212, ROAD_222, TILE, TOK_R, WAT_BUPPARAT, WATER_CLEARINGS, inWater,
} from './places';
import {STORY} from './timeline';

// World origin = the clock-tower roundabout (places.ts), 140 m/unit, +x east, +z south. The Mekong (with the Nam Xan's notch)
// and the lakes are flat shapes drawn by Landmarks.tsx (the engine knows only path rivers), so they are kept clear here: a
// 2-unit grid of clearings (no tree) and sites (no house, hut or block) over them. No wall: the engine's `city` is the old
// town on the bank round the market, filled with houses through the move and trade beats. At the cover the tile is forest
// and paddy on both banks with Phu Tok at legend scale on the south-east edge; Laos (Pakxan) is the north-east bank.
type P = [number, number];
type C = [number, number, number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const line = (pts: P[], r: number, year: number, every = 1.5) =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / every));
    return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as C);
  });
/** a rubber garden's ground, cleared a few years before its trees go in (trees fade over 2 years) */
const gardenClear = ([x, z, w, d, year]: [number, number, number, number, number]): C[] => {
  const out: C[] = [];
  for (let u = -w / 2 + 1; u <= w / 2 - 0.5; u += 1.6) for (let v = -d / 2 + 1; v <= d / 2 - 0.5; v += 1.6) out.push([x + u, z + v, 1.2, year - 4]);
  return out;
};

export const BUENGKAN: CityConfig = {
  id: 'buengkan',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'บึงกาฬ', sub: 'ภูทอก สะพานไม้วนรอบผาหิน'},
    finale: {kicker: 'ริมฝั่งโขง ตรงข้ามปากซัน', title: 'บึงกาฬ', sub: 'ภูทอก ยางพารา สะพานข้ามโขง'},
    approxBefore: 1913,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [],
    rivers: [],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 11,
      hz: 6,
      outline: OLD_CORE,
      // no wall is drawn (noWall); these years only clear the old town's ground with the settling
      moat: [1895.5, 1895.6],
      wall: [1895.5, 1895.6],
      gates: [1895.5, 1895.6],
      groundFrom: 1896,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the old town fills through the move and trade beats (the counter runs 2456-2498)
      built: [1914, 40],
      modern: [1975, 32],
      keepOut: [
        [OFFICE[0], OFFICE[1], 1.2],
        [CLOCK[0], CLOCK[1], 1.4],
        [MARKET[0], MARKET[1], 0.8],
        [LANDING[0], LANDING[1], 1.2],
        [WAT_BUPPARAT[0], WAT_BUPPARAT[1], 0.8],
      ],
    },
    villages: {
      // rice villages on both banks (Laos on the north-east)
      centers: [[-24, -6], [-38, 4], [-54, -14], [-20, 24], [-8, 16], [20, 14], [30, 8], [-36, -40], [-14, -32], [24, -20], [34, -2], [-56, 12], [6, -20], [-24, 40], [-4, 60]],
      built: [1905, 1960],
    },
    forestCity: 1896,
    clearings: [
      ...WATER_CLEARINGS,
      // Phu Tok's foot (its talus skirt is drawn; no tree grows through the rock)
      [PHU_TOK[0], PHU_TOK[1], TOK_R * 1.3, -1e9],
      // the bank below the old town and the walkers' track to it, cleared before they come (trees fade over 2 years)
      ...line(SETTLE_PATH, 1.6, -1e9),
      [LANDING[0], LANDING[1] + 1.0, 3.4, -1e9],
      [-2.0, -2.6, 3.6, 1893],
      // the pier and its market
      [PIER[0] + 1.0, PIER[1] + 1.0, 2.6, 1914],
      [LAO_PIER[0], LAO_PIER[1] - 1.0, 2.2, 1914],
      // the first rubber plot and the monk's path in from the west
      [FIRST_RUBBER[0], FIRST_RUBBER[1], 3.6, 1953],
      ...line([[FIRST_RUBBER[0] - 7.5, FIRST_RUBBER[1] - 0.4], [FIRST_RUBBER[0] - 2.4, FIRST_RUBBER[1] - 1.6]], 1.4, 1953),
      // the rubber gardens
      ...GARDENS.flatMap(gardenClear),
      // the parade route and the roundabout
      [CLOCK[0], CLOCK[1], 2.4, 1990],
      // the bridge's landings and its road
      [BRIDGE[0][0], BRIDGE[0][1] + 0.8, 2.2, 2016],
      [BRIDGE[1][0], BRIDGE[1][1] - 0.8, 2.2, 2016],
      ...line(BRIDGE_ROAD, 1.0, 2016),
    ],
    paddies: [1900, 1950],
    sites: [
      // over the water; a smaller disc at the shore so the bank roads stay clear of it
      ...WATER_CLEARINGS.filter((c) => c[2] > 1).flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inWater(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      [PHU_TOK[0], PHU_TOK[1], TOK_R * 1.25],
      [OFFICE[0], OFFICE[1], 0.9],
      [CLOCK[0], CLOCK[1], 1.0],
      [PIER[0] + 1.4, PIER[1] + 1.2, 1.6],
      [LAO_PIER[0], LAO_PIER[1] - 1.0, 1.2],
      [LANDING[0], LANDING[1] + 0.6, 1.0],
      [FIRST_RUBBER[0], FIRST_RUBBER[1], 3.0],
      [BRIDGE[0][0], BRIDGE[0][1] + 0.6, 1.4],
      [BRIDGE[1][0], BRIDGE[1][1] - 0.6, 1.4],
    ],
    footprints: [
      ...FOUND_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 1.2, 1.2] as [number, number, number, number]}, from: 1896, label: `stilt house ${j}`})),
      ...GARDENS.map(([x, z, w, d, year], g) => ({fp: {rect: [x, z, w, d] as [number, number, number, number]}, from: year - 4, label: `rubber garden ${g}`})),
      ...Array.from({length: PLOT_ROWS * PLOT_COLS}, (_, n) => seedAt(Math.floor(n / PLOT_COLS), n % PLOT_COLS)).map(([x, z], j) => ({
        fp: {rect: [x, z, 0.8, 0.8] as [number, number, number, number]},
        from: 1953,
        label: `first rubber ${j}`,
      })),
    ],
    openGround: [
      // the roundabout's crowd
      {x0: CLOCK[0] - 2.6, x1: CLOCK[0] + 2.6, z0: CLOCK[1] - 2.0, z1: CLOCK[1] + 2.0},
    ],
    urban: {from: 1975, rate: 0.7},
    urbanBox: {x0: -30, x1: 30, z0: -14, z1: 20},
    // a low riverside town: a few mid-rise blocks only
    sprawl: {height: 0.45, tall: 0.02},
    highRise: 2000,
    towers: [],
    roads: [
      ...segs(RIVER_ROAD, 0.5, 1915, 0.5),
      ...segs(ROAD_222, 0.6, 1935, 0.4),
      ...segs(ROAD_212, 0.7, 1960, 0.3),
      ...segs(LAO_ROAD, 0.6, 1930, 0.5),
      ...segs(BRIDGE_ROAD, 0.8, 2019, 0.2),
    ],
    ringRoadYear: 1e9,
    cars: [1965, 2026],
    boats: [1895, 2026],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: -20, z: 22, r: 3, count: 4, from: 1900, to: 1990},
        {x: 22, z: 12, r: 3, count: 4, from: 1900, to: 1990},
      ],
      people: [{x: CLOCK[0] + 1.2, z: CLOCK[1] - 0.4, r: 1.8, count: 26, from: 2011.0, to: 2011.5}],
      stalls: [{x: PIER[0] + 1.6, z: PIER[1] + 1.4, r: 1.2, count: 5, from: 1920, to: 2027}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: BuengKanLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_buengkan.wav',
  sky: {
    top: [
      [1895, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1895, '#e6e2c4'],
      [1960, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1895, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.35 * (1 - Math.min(1, Math.max(0, (Y - 1900) / 60))),
  gloom: () => 0,
};
