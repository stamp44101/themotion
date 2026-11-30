import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {PrachuapLandmarks} from './Landmarks';
import {ACTORS, BACK_AT, FIRST_HOUSES, STAIR} from './actors';
import {
  BEACH_RD, CHONG_KRACHOK, CK_H, FISH_PIER, HALL, HANGARS, HWY4, ISLANDS, KHLONG_WAN_HILL, KOLAK_RD, LOM_MUAK, MEMORIAL, OLD_STREET,
  OLD_TOWN, PILLAR, RAIL, RD326, RUNWAY, RUNWAY2, SCOPE_AT, SCOPE_S, SEA_CLEARINGS, SEAT, STATION, TA_MONG_LAI, TILE, WAKO, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 100 m/unit, +x east, +z south; true scale from อ่าวน้อย to อ่าวมะนาว, หว้ากอ drawn
// closer at the south edge. No wall: the engine's `city` is the old town between the railway and the beach, filled with
// houses from the move to อ่าวเกาะหลัก (2441) on. At the cover the tile is coconut and scrub on the plain, the hills and the
// three bays, with the giant telescope on open ground west of where the town will stand.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const strip = (pts: P[], r: number, year: number, step = 1.2): [number, number, number, number][] =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as [number, number, number, number]);
  });
/** the cover telescope's patch of open ground (it folds away after the cover; the town reaches it in the grow beat) */
const SCOPE_GROUND: [number, number, number, number] = [SCOPE_AT[0] + 3, SCOPE_AT[1] - 1, SCOPE_S * 0.36, -1e9];

export const PRACHUAP: CityConfig = {
  id: 'prachuap',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ประจวบคีรีขันธ์', sub: 'สุริยุปราคาหว้ากอ เมืองสามอ่าว'},
    finale: {kicker: 'พ.ศ. 2411 – 2569', title: 'ประจวบคีรีขันธ์', sub: 'สวยสดหาด เขา ถ้ำ งามล้ำน้ำใจ'},
    approxBefore: 1868,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [
      // [x, z, height, radius]: เขาช่องกระจก, เขาล้อมหมวก, เขาตาม่องล่าย, เขาคลองวาฬ, the islands, the border hills (W edge)
      [CHONG_KRACHOK[0], CHONG_KRACHOK[1], CK_H, 1.2],
      [LOM_MUAK[0], LOM_MUAK[1], 2.4, 2.4],
      [TA_MONG_LAI[0], TA_MONG_LAI[1], 2.4, 3.0],
      [KHLONG_WAN_HILL[0], KHLONG_WAN_HILL[1], 1.5, 2.2],
      ...ISLANDS.map((i) => [i.c[0], i.c[1], i.h, i.r * 0.9] as [number, number, number, number]),
      [-38, -30, 4.5, 7],
      [-37, -10, 3.6, 6],
      [-38, 14, 4.2, 7],
      [-37, 36, 3.4, 6],
    ],
    rivers: [],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 3,
      hz: 9,
      outline: OLD_TOWN,
      // no wall is drawn (noWall); these years only clear the old town's ground with the move to อ่าวเกาะหลัก
      moat: [1888.3, 1888.4],
      wall: [1888.3, 1888.4],
      gates: [1888.3, 1888.4],
      groundFrom: 1888.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the old town fills through the kolak and rail beats (the counter runs 2412-2457)
      built: [1893, 45],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN, which hides it
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1960, 45],
      keepOut: [
        [PILLAR[0], PILLAR[1], 0.6],
        [SEAT[0], SEAT[1], 1.0],
        [HALL[0] - 0.4, HALL[1], 1.1],
        [STATION[0] - 0.7, STATION[1], 1.4],
        [FISH_PIER[0], FISH_PIER[1], 0.6],
        ...FIRST_HOUSES.map(([x, z]) => [x, z, 0.6] as [number, number, number]),
        ...RAIL.slice(3, 7).map(([x, z]) => [x, z, 0.8] as [number, number, number]),
      ],
    },
    villages: {
      // fishing and coconut villages round the bays and on the plain
      centers: [[-6, -18], [6, -24], [28, -40], [-20, 4], [-8, 30], [-4, 38], [-24, 26], [-28, -36]],
      built: [1700, 1800],
    },
    forestCity: 1888,
    clearings: [
      ...SEA_CLEARINGS,
      SCOPE_GROUND,
      // the camp at หว้ากอ and its beach (cleared for the camp; today's science park)
      [WAKO[0], WAKO[1], 3.6, -1e9],
      [WAKO[0] + 2.4, WAKO[1] + 0.6, 2.0, -1e9],
      // the old town's strip along the beach, cleared before the move (so trees are gone by the kolak beat)
      ...Array.from({length: 9}, (_, k) => [0.4, -3 + k * 2.0, 1.8, 1885] as [number, number, number, number]),
      // the railway's corridor, cleared before the line is laid in the rail beat
      ...strip(RAIL.slice(0, 5), 0.9, 1910),
      ...strip(RAIL.slice(4), 0.9, 1936),
      // the airfield, cleared before the counter's jump to 2484
      ...strip([RUNWAY[0], RUNWAY[1]], 1.6, 1934),
      ...strip([RUNWAY2[0], RUNWAY2[1]], 1.4, 1934),
      [HANGARS[0] + 1, HANGARS[1] + 0.5, 2.6, 1934],
      [MEMORIAL[0], MEMORIAL[1], 1.4, 1934],
      // the landing beach and the line the soldiers and airmen stand on
      [8.0, 30.6, 3.0, 1934],
      [5.0, 31.6, 2.0, 1934],
      // the hill's crown and stair
      ...STAIR.map(([x, z]) => [x, z, 0.6, 1928] as [number, number, number, number]),
      [CHONG_KRACHOK[0], CHONG_KRACHOK[1], 1.0, 1928],
      [HALL[0], HALL[1], 1.2, 1945],
    ],
    paddies: [1700, 1800],
    sites: [
      // the sea (no hut or block on it)
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      [PILLAR[0], PILLAR[1], 0.5],
      [SEAT[0], SEAT[1], 0.9],
      [CHONG_KRACHOK[0], CHONG_KRACHOK[1], 1.4],
      [HALL[0] - 0.4, HALL[1], 1.0],
      [STATION[0] - 0.7, STATION[1], 1.4],
      [MEMORIAL[0], MEMORIAL[1], 0.8],
      [WAKO[0] - 1, WAKO[1] - 0.4, 3.0],
      [BACK_AT[0], BACK_AT[1] + 0.6, 2.6],
      [LOM_MUAK[0], LOM_MUAK[1], 2.2],
      [SCOPE_GROUND[0], SCOPE_GROUND[1], 2],
    ],
    footprints: [
      ...FIRST_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 1.0, 0.8] as [number, number, number, number]}, from: 1897, label: `first house ${j}`})),
      ...RAIL.slice(1).map((b, i) => ({fp: {band: [RAIL[i], b, 0.9] as [[number, number], [number, number], number]}, from: i < 4 ? 1913 : 1940, label: `railway ${i}`})),
      {fp: {band: [RUNWAY[0], RUNWAY[1], 1.0] as [[number, number], [number, number], number]}, from: 1936, label: 'runway 08/26'},
      {fp: {band: [RUNWAY2[0], RUNWAY2[1], 0.8] as [[number, number], [number, number], number]}, from: 1936, label: 'runway N-S'},
      {fp: {rect: [HANGARS[0] + 1.3, HANGARS[1] + 0.6, 4.2, 1.2] as [number, number, number, number]}, from: 1936, label: 'hangars'},
      {fp: {band: [[FISH_PIER[0], FISH_PIER[1]], [FISH_PIER[0] + 3.6, FISH_PIER[1]], 0.5] as [[number, number], [number, number], number]}, from: 1962, label: 'fish pier'},
    ],
    openGround: [
      // the airfield of กองบิน 5 and the base round it
      {x0: -7.5, x1: 16.5, z0: 19.5, z1: 31.5},
      // the science park at หว้ากอ
      {x0: WAKO[0] - 4.5, x1: WAKO[0] + 8.0, z0: WAKO[1] - 3.5, z1: WAKO[1] + 4.0},
      // เขาช่องกระจก
      {x0: CHONG_KRACHOK[0] - 1.4, x1: CHONG_KRACHOK[0] + 1.4, z0: CHONG_KRACHOK[1] - 1.4, z1: CHONG_KRACHOK[1] + 1.4},
    ],
    urban: {from: 1960, rate: 0.2},
    // the built-up land today: the town and อ่าวน้อย, the plain out to ทล.4 and the ribbon south to คลองวาฬ (the base and
    // the hills stay open: openGround, sites)
    urbanBox: {x0: -36, x1: 12, z0: -46, z1: 48},
    // a low provincial town: no towers
    sprawl: {height: 0.45, tall: 0.02},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(OLD_STREET, 0.5, 1900),
      ...segs(BEACH_RD, 0.5, 1925),
      ...segs(RD326, 0.6, 1950, 0.3),
      ...segs(KOLAK_RD, 0.5, 1955),
      ...segs(HWY4, 0.8, 1955, 0.2),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1700, 2026],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: -24, z: 0, r: 3, count: 4, from: 1700, to: 1980},
        {x: -10, z: 34, r: 3, count: 3, from: 1700, to: 1990},
      ],
      people: [{x: -1.0, z: 4.0, r: 1.4, count: 16, from: 1990, to: 2027}],
      stalls: [{x: -0.6, z: 3.4, r: 1.0, count: 8, from: 1990, to: 2027}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: PrachuapLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_prachuap.wav',
  sky: {
    top: [
      [1866, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1866, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1866, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.32 * (1 - Math.min(1, Math.max(0, (Y - 1897) / 60))),
  gloom: () => 0,
};
