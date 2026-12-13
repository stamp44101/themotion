import type {CityConfig} from '../../engine/types';
import {PhangngaLandmarks} from './Landmarks';
import {ACTORS, CHINESE, HUTS, PANYI_HOUSES, PIT, PITCH, SLUICE_FOOT} from './actors';
import {
  CHANNEL, CHANNEL_W, EAST, EAST_W, HALL, HERO_AT, HWY4311, ISLANDS, KHAO_CHANG, LANDING, MARKET, PHETKASEM, PHINGKAN, POND, RD4144,
  RIVER, RIVER_W, SEA_CLEARINGS, SLUICE, TAPU, THANONMAI, THA_DAN, THA_DAN_PIER, TILE, TOWN, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 150 m/unit, +x east, +z south. The town in its karst valley at true scale, คลองพังงา
// down the valley's east side and on through the mangrove delta as a tidal channel to the bay at เกาะปันหยี; เขาพิงกัน and เกาะตาปู
// drawn closer at the tile's south edge on their real bearing. No wall: the engine's `city` is the town strip in the valley. At
// the cover the tile is forest, mangrove, the karst and the bay, with the giant nail in the water.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const strip = (pts: P[], r: number, year: number, step = 1.2): [number, number, number, number][] =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as [number, number, number, number]);
  });

export const PHANGNGA: CityConfig = {
  id: 'phangnga',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'พังงา', sub: 'เขาตะปูกลางอ่าว เมืองแร่หมื่นล้าน'},
    finale: {kicker: 'ราว พ.ศ. 2350 – 2569', title: 'พังงา', sub: 'แร่หมื่นล้าน บ้านกลางน้ำ'},
    approxBefore: 1838,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    forest: '#4a8638',
    peaks: [
      // [x, z, height, radius]: the limestone massif east of the valley, the ridge west of the town with เขาช้าง at its south
      // end, and the hills north-west (kept ≥ 1.7 radii off the river and the town: a peak fades to 0 there)
      [14, -14, 6.0, 3.4],
      [14.5, -5, 7.0, 3.4],
      [14, 3, 6.5, 3.4],
      [14, 10.5, 5.5, 3.0],
      [19, -11, 5.0, 3.8],
      [20, 0, 5.5, 3.8],
      [19, 9, 4.5, 3.4],
      [23, -17, 4.0, 3.8],
      [KHAO_CHANG[0], KHAO_CHANG[1], 4.0, 1.35],
      [-9.0, 10.5, 4.2, 1.35],
      [-8.6, 6.8, 3.4, 1.2],
      [-23, -10, 3.5, 3.8],
      [-26, 6, 3.0, 3.8],
      [-24, 16, 2.4, 3.0],
    ],
    rivers: [
      {path: RIVER, width: RIVER_W},
      {path: CHANNEL, width: CHANNEL_W},
      {path: EAST, width: EAST_W},
      {path: THANONMAI, width: 0.4},
    ],
    // every road that crosses water is bridged (computed against the paths: docs/briefs/phangnga.md)
    bridges: [
      {at: 20.7, year: 1915, modernYear: 1970, river: 0},
      {at: 54.0, year: 1975, modernYear: 1995, river: 0},
      {at: 16.2, year: 1975, modernYear: 1995, river: 2},
      {at: 12.6, year: 1975, modernYear: 1995, river: 3},
    ],
    noMoat: true,
    noWall: true,
    city: {
      hx: 5,
      hz: 11,
      outline: TOWN,
      // no wall is drawn (noWall); these years only clear the town's ground. Every clearing year sits before the clip starts
      // (1700): a tree cleared on a year the counter jumps over pops out in one frame
      moat: [1700.3, 1700.4],
      wall: [1700.3, 1700.4],
      gates: [1700.3, 1700.4],
      groundFrom: 1700.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the town fills from the refugees' huts through the dredge era (the counter runs 1805-1935)
      built: [1815, 130],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN, which hides it
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1965, 45],
      keepOut: [
        [HALL[0], HALL[1], 1.4],
        [LANDING[0], LANDING[1], 0.8],
        ...HUTS.map(([x, z]) => [x, z, 0.5] as [number, number, number]),
        ...CHINESE.map(([x, z]) => [x, z, 0.6] as [number, number, number]),
        // the procession's way from the canal landing to the hall
        ...[[-2.1, 16.9], [-3.2, 16.2], [-4.4, 15.6]].map(([x, z]) => [x, z, 0.6] as [number, number, number]),
      ],
    },
    villages: {
      // villages on the valley floor, along the channels and on the delta's dry ground
      centers: [[-4.5, -10.5], [6, -13.5], [-16.5, 22.5], [-19.5, 3], [4.5, 25.5], [22.5, 22.5], [-22.5, 33], [15, 33], [-38, 20], [36, 8]],
      built: [1700, 1800],
    },
    forestCity: 1700,
    clearings: [
      ...SEA_CLEARINGS,
      // the cover's giant stands in the water (nothing to clear but the shore under its foot)
      [HERO_AT[0], HERO_AT[1], 2, -1e9],
      // the landing and the first huts below the pillar (cleared well before the clip)
      [0.6, 1.0, 2.2, 1700],
      [-0.8, 2.6, 1.4, 1700],
      // the canal landing, the procession's way and the hall under เขาช้าง
      ...strip([[-1.8, 17.2], [-3.2, 16.2], [-4.4, 15.6], [HALL[0], HALL[1]]], 1.1, 1700),
      [MARKET[0], MARKET[1], 1.4, 1700],
      // the mine west of the ridge: the pit and the sluice, then the dredge's pond and its tailings
      [SLUICE[0], SLUICE[1], 2.6, 1700],
      [PIT[0], PIT[1], 1.8, 1700],
      [SLUICE_FOOT[0], SLUICE_FOOT[1], 1.4, 1700],
      [POND.c[0], POND.c[1], 4.0, 1700],
      [POND.c[0] - 2.6, POND.c[1] - 1.8, 1.6, 1700],
      ...strip([[POND.c[0] - 2.4, POND.c[1] + 2.6], [POND.c[0] + 2.4, POND.c[1] + 3.4]], 1.0, 1700),
      // ท่าด่าน
      [THA_DAN[0], THA_DAN[1], 1.6, 1700],
      // the beach on เขาพิงกัน
      [PHINGKAN[0], PHINGKAN[1], 1.6, -1e9],
    ],
    paddies: [1860, 1960],
    sites: [
      // the sea (no hut or block on it)
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      ...ISLANDS.map((i) => [i.c[0], i.c[1], i.r * 1.2] as [number, number, number]),
      [HALL[0], HALL[1], 1.3],
      [SLUICE[0], SLUICE[1], 2.4],
      [POND.c[0], POND.c[1], 3.6],
      [POND.c[0] - 2.6, POND.c[1] - 1.8, 1.2],
      [THA_DAN[0], THA_DAN[1], 1.0],
      [TAPU[0], TAPU[1], 0.8],
    ],
    footprints: [
      {fp: {band: [THA_DAN_PIER[0], THA_DAN_PIER[1], 0.5] as [[number, number], [number, number], number]}, from: 1975, label: 'Tha Dan pier'},
      ...PANYI_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 0.56, 0.44] as [number, number, number, number]}, from: 1800, label: `Ko Panyi house ${j}`})),
      {fp: {rect: [PITCH[0], PITCH[1], 1.6, 1.0] as [number, number, number, number]}, from: 1986, label: 'floating pitch'},
    ],
    openGround: [
      // the mine (its own pond and heaps)
      {x0: POND.c[0] - 4.5, x1: POND.c[0] + 4, z0: SLUICE[1] - 2.4, z1: POND.c[1] + 3.6},
      // the hall's ground under เขาช้าง
      {x0: HALL[0] - 1.6, x1: HALL[0] + 1.6, z0: HALL[1] - 1.2, z1: HALL[1] + 1.2},
    ],
    urban: {from: 1965, rate: 0.35},
    // the built-up land today: the valley strip and its ribbons south along the roads
    urbanBox: {x0: -11, x1: 4.5, z0: -8, z1: 26},
    // a small provincial town: few towers
    sprawl: {height: 0.5, tall: 0.02},
    highRise: 2000,
    towers: [],
    roads: [
      ...segs(PHETKASEM, 0.6, 1915),
      ...segs(HWY4311, 0.6, 1975),
      ...segs(RD4144, 0.4, 1975),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1700, 2026],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: -4.5, z: -10.5, r: 2.5, count: 4, from: 1700, to: 1975},
        {x: -18, z: 22, r: 2.5, count: 3, from: 1700, to: 1985},
      ],
      people: [{x: MARKET[0], z: MARKET[1], r: 1.2, count: 14, from: 1990, to: 2027}],
      stalls: [{x: MARKET[0] + 0.4, z: MARKET[1] - 0.6, r: 0.9, count: 8, from: 1990, to: 2027}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: PhangngaLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_phangnga.wav',
  // every light and colour change runs inside a beat whose counter moves slowly (tin 1850-1880, grow 1986-2012), never across
  // a counter jump or a key out of order; the payoff warms toward golden hour inside its own beat (2013-2025)
  sky: {
    top: [
      [1700, '#5f9fcf'],
      [1986, '#5f9fcf'],
      [2012, '#4a8ed6'],
      [2016, '#4a8ed6'],
      [2025, '#6a8ec0'],
    ],
    bottom: [
      [1700, '#e6e2c4'],
      [1850, '#e6e2c4'],
      [1880, '#e2eed9'],
      [1986, '#e2eed9'],
      [2012, '#d3e8f7'],
      [2016, '#d3e8f7'],
      [2025, '#f4d6a6'],
    ],
    ground: [
      [1700, '#a2a866'],
      [1850, '#a2a866'],
      [1880, '#98a462'],
      [1986, '#98a462'],
      [2012, '#8f9a7f'],
    ],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md), eased out in the tin beat
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1850) / 30))),
  gloom: () => 0,
};
void PHINGKAN;
void RD4144;
