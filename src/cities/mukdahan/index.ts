import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {MukdahanLandmarks} from './Landmarks';
import {ACTORS, DUGOUT_PATH, ELE_PATH, FOUND_HOUSES, GIANT_PALM, HAW_HONG, HUNTER_PATH, PARADE_PATH, SIM_AT, TOWER_H, WAITING} from './actors';
import {
  BRIDGE, HALL, LAO_9, LAO_9W, LAO_BRIDGE_RD, LAO_KAYSONE, LAO_LAT, LAO_RIVER, MAIN_ST, MARKET, MUK_MOUTH, OLD_CORE, PALM7,
  PILLAR, R2029, R212, R239, R4040, RIVER_N, RIVER_S, TILE, TOWER, WATER_CLEARINGS, WAT_SMT, inWater,
} from './places';
import {STORY} from './timeline';

// World origin = Wat Si Mongkhon Tai (places.ts), 100 m/unit, +x east, +z south, everything at true scale (the tower is
// drawn x5 tall). The Mekong is ONE flat shape drawn by Landmarks.tsx (the engine knows only path rivers), so it is kept
// clear here: a 2-unit grid of clearings (no tree) and sites (no house, hut or block) over it. No wall: the engine's `city`
// is the old town strip on the west bank from the creek's mouth to the market, filled with houses through the trade beat.
// At the cover the tile is forest on both banks with the legend-scale palm and gem; Laos (Savannakhet) is the east bank.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const line = (pts: P[], r: number, year: number, every = 1.5) =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / every));
    return Array.from({length: n + (i === pts.length - 2 ? 1 : 0)}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as [number, number, number, number]);
  });

/**
 * "ราว" on the counter. The exact years are the held ones (2313, 2321, 2525, 2539, 2549) and today; every other span (the
 * hunter's crossing, the trade years, the district years, the years after the bridge) is approximate. The engine marks
 * "ราว" only *before* one year (`approxBefore`), so, as in Ang Thong, the story's `yearAt` remembers the last year it gave
 * and `approxBefore` is a getter that reads it: the Overlay calls `story.yearAt(t)` and compares `Y < story.approxBefore`
 * in the same synchronous render.
 */
const HELD = [1770, 1778, 1982, 1996, 2006];
let lastY = 0;
const exactYear = (Y: number) => HELD.some((h) => Y >= h - 0.01 && Y < h + 0.6) || Y >= 2025.55;
const yearAtTracked = (t: number) => (lastY = STORY.yearAt(t));

export const MUKDAHAN: CityConfig = {
  id: 'mukdahan',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: yearAtTracked,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'มุกดาหาร', sub: 'เมืองแห่งดวงแก้ว ริมฝั่งโขง'},
    finale: {kicker: 'พ.ศ. 2313 – 2569', title: 'มุกดาหาร', sub: 'ตระการตาชายโขง เชื่อมโยงอินโดจีน'},
    get approxBefore() {
      return exactYear(lastY) ? -1e9 : 1e9;
    },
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
      hx: 4,
      hz: 10,
      outline: OLD_CORE,
      // no wall is drawn (noWall); these years only clear the old town's ground with the founding
      moat: [1769.5, 1769.6],
      wall: [1769.5, 1769.6],
      gates: [1769.5, 1769.6],
      groundFrom: 1769,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the old town fills through the trade years (the counter runs 2322-2448)
      built: [1780, 110],
      modern: [1965, 36],
      keepOut: [
        [SIM_AT[0], SIM_AT[1], 1.6],
        [HAW_HONG[0], HAW_HONG[1], 1.6],
        [HALL[0], HALL[1], 2.4],
        [PILLAR[0], PILLAR[1], 0.6],
        [MARKET[0], MARKET[1], 1.2],
        [WAT_SMT[0], WAT_SMT[1], 0.8],
        ...FOUND_HOUSES.map(([x, z]) => [x, z, 0.8] as [number, number, number]),
      ],
    },
    villages: {
      // rice villages on both banks (Laos on the east)
      centers: [[-22, -18], [-26, 14], [-28, -46], [-20, -66], [-8, -40], [-18, 20], [28, -8], [32, -42], [30, 12], [36, -64], [26, -26], [-40, -30], [46, -20], [48, 18]],
      built: [1785, 1905],
    },
    forestCity: 1768,
    clearings: [
      ...WATER_CLEARINGS,
      // the cover palm's ground
      [GIANT_PALM[0], GIANT_PALM[1], 3.2, -1e9],
      // the creek's mouth, the hunter's path and the palm of the legend
      [MUK_MOUTH[0], MUK_MOUTH[1], 1.6, -1e9],
      ...line(HUNTER_PATH, 1.2, -1e9),
      [PALM7[0], PALM7[1], 1.4, -1e9],
      [-2.8, -2.8, 2.0, -1e9],
      ...line(DUGOUT_PATH, 0.1, -1e9),
      // the landing and the town ground behind it, cleared as the boats come
      [-2.0, -1.6, 4.2, 1768.6],
      [-3.4, 3.0, 3.0, 1768.6],
      // the elephants' track in from the west, and the ruler's hall
      ...line(ELE_PATH, 1.6, 1776),
      [HAW_HONG[0], HAW_HONG[1] - 0.6, 2.4, 1771],
      // the parade's road and the hall's plaza
      ...line(PARADE_PATH, 1.6, 1960),
      [HALL[0], HALL[1], 3.2, 1979],
      // the tower's ground
      [TOWER[0], TOWER[1], 2.2, 1993],
      // the bridge's landings on both banks
      ...line([BRIDGE[0], [5.6, -63.3]], 1.2, 2003),
      ...line([[18.9, -62.0], BRIDGE[1]], 1.2, 2003),
      // the riverside market
      [MARKET[0] - 0.4, MARKET[1], 2.6, 1780],
    ],
    paddies: [1780, 1860],
    sites: [
      // over the water; a smaller disc at the shore so the bank roads stay clear of it
      ...WATER_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inWater(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      [SIM_AT[0], SIM_AT[1], 1.4],
      [HAW_HONG[0], HAW_HONG[1], 1.4],
      [HALL[0], HALL[1], 2.2],
      [HALL[0], HALL[1] + 2.0, 0.6],
      [TOWER[0], TOWER[1], 1.3],
      [PILLAR[0], PILLAR[1], 0.5],
      [WAT_SMT[0], WAT_SMT[1], 0.6],
      [GIANT_PALM[0], GIANT_PALM[1], 1.0],
      ...WAITING.map(([x, z]) => [x, z, 0.3] as [number, number, number]),
    ],
    footprints: [
      ...FOUND_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 1.2, 1.2] as [number, number, number, number]}, from: 1770, label: `stilt house ${j}`})),
      {fp: {band: [BRIDGE[0], [5.8, -63.2], 0.6] as [P, P, number]}, from: 2005, label: 'bridge deck, Thai bank'},
      {fp: {band: [[18.8, -62.0], BRIDGE[1], 0.6] as [P, P, number]}, from: 2005, label: 'bridge deck, Lao bank'},
    ],
    openGround: [
      // the riverside market and its strollers, between the street and the bank
      {x0: -0.2, x1: 2.2, z0: MARKET[1] - 4.4, z1: MARKET[1] + 4.6},
      // the hall's plaza
      {x0: HALL[0] - 2.6, x1: HALL[0] + 2.6, z0: HALL[1] - 1.4, z1: HALL[1] + 2.6},
      // the parade's last stretch to the plaza
      {x0: -9.0, x1: -6.0, z0: -7.6, z1: -3.6},
    ],
    urban: {from: 1965, rate: 0.55},
    urbanBox: {x0: TILE.x0, x1: TILE.x1, z0: TILE.z0, z1: TILE.z1},
    // a low border town: a few mid-rise blocks only
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1990,
    towers: [],
    roads: [
      ...segs(RIVER_S, 0.6, 1790, 0.5),
      ...segs(MAIN_ST, 0.6, 1850, 0.5),
      ...segs(R212, 0.8, 1935, 0.3),
      ...segs(RIVER_N, 0.6, 1960, 0.3),
      ...segs(R2029, 0.6, 1962, 0.3),
      ...segs(R4040, 0.6, 1975, 0.3),
      ...segs(R239, 0.8, 2005, 0.2),
      ...segs(LAO_RIVER, 0.6, 1900, 0.4),
      ...segs(LAO_9, 0.7, 1910, 0.4),
      ...segs(LAO_LAT, 0.6, 1930, 0.4),
      ...segs(LAO_KAYSONE, 0.7, 1965, 0.4),
      ...segs(LAO_9W, 0.6, 1975, 0.4),
      ...segs(LAO_BRIDGE_RD, 0.8, 2005, 0.2),
    ],
    ringRoadYear: 1e9,
    cars: [1962, 2026],
    boats: [1770, 2026],
    finale: 'lanterns',
    life: {
      buffalo: [
        {x: -24, z: -14, r: 3, count: 4, from: 1790, to: 1990},
        {x: 30, z: -36, r: 3, count: 4, from: 1790, to: 1990},
      ],
      // the market strip between the riverside street and the bank (the bank is ~1.0 east of MARKET here): on land only
      people: [
        {x: MARKET[0] - 0.3, z: MARKET[1] - 1.4, r: 0.6, count: 10, from: 2000, to: 2027},
        {x: MARKET[0] - 0.1, z: MARKET[1] + 1.4, r: 0.6, count: 10, from: 2000, to: 2027},
      ],
      stalls: [
        {x: MARKET[0] - 0.6, z: MARKET[1] - 0.4, r: 0.45, count: 4, from: 1790, to: 2027},
        {x: MARKET[0] - 0.4, z: MARKET[1] + 2.4, r: 0.45, count: 4, from: 1790, to: 2027},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: MukdahanLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_mukdahan.wav',
  sky: {
    top: [
      [1765, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1765, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1765, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.35 * (1 - Math.min(1, Math.max(0, (Y - 1770) / 60))),
  gloom: () => 0,
};
export {TOWER_H};
