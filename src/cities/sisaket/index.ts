import type {CityConfig} from '../../engine/types';
import {SisaketLandmarks} from './Landmarks';
import {ACTORS, FOUND_HUTS, HEAP, MOVE_HUTS, PILE, STAGE, TEMPLE_S, VILLAGE} from './actors';
import {
  BYPASS, HALL, HERO_AT, KHUKHAN_RD, LAN_KHUAT, MARKET, OLD_TOWN, PARK, PARK_C, RAIL_Z, RESERVOIR, SA_KAMPHAENG, SAMRAN, SAMRAN_W,
  STATION, TILE, UBON_RD, WEST_RD, WAT_PHRA_TO, inPoly, inReservoir,
} from './places';
import {SOUND_EVENTS, STORY} from './timeline';

// World origin = the city pillar (places.ts), 100 m/unit, +x east, +z south. The town in the loop of ห้วยสำราญ at true scale,
// the railway W-E south of the pillar, the reservoir and สวนสมเด็จฯ south and south-west; ปราสาทสระกำแพงใหญ่ drawn at the west
// edge and วัดล้านขวด at the south edge on their real bearings. No wall: the engine's `city` is the town in the stream's loop.
// At the cover the tile is forest and open ground with the giant bottle temple on it; the town is founded at 1782 and fills
// in the market (1880-1927) and grow (1929-1983) beats.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const strip = (pts: P[], r: number, year: number, step = 1.2): [number, number, number, number][] =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as [number, number, number, number]);
  });
const SA = SA_KAMPHAENG;
/** trees never stand in the reservoir: a 1.5-unit grid of clearings over it (cleared before the clip's town years) */
const RES_CELLS: [number, number][] = (() => {
  const out: [number, number][] = [];
  for (let x = 0; x <= 11; x += 1.5) for (let z = 19; z <= 34; z += 1.5) if (inPoly(RESERVOIR, x, z)) out.push([x, z]);
  return out;
})();

export const SISAKET: CityConfig = {
  id: 'sisaket',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ศรีสะเกษ', sub: 'วัดล้านขวด แดนปราสาทขอม'},
    finale: {kicker: 'พ.ศ. 2325 – 2569', title: 'ศรีสะเกษ', sub: 'แดนปราสาทขอม เขตดงลำดวน'},
    approxBefore: 1794,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    forest: '#4f8a3a',
    peaks: [
      // [x, z, height, radius]: the first rises of the uplands toward the Dangrek at the south edge (Khun Han), clear of the wat
      [-34, 64, 2.2, 9],
      [42, 63, 2.4, 9],
      [-12, 68, 1.6, 6],
    ],
    rivers: [{path: SAMRAN, width: SAMRAN_W}],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 6,
      hz: 7,
      outline: OLD_TOWN,
      // no wall is drawn (noWall); these years only clear the town's ground. Every clearing sits at 1036, inside the prasat
      // beat where the counter moves ~0.3 s a year, so a tree fades over ~0.6 s; at 1700 they fell in the counter's jump at
      // 8.9 s and popped out in one frame in view of the prasat ([local]'s render: a 17.5 luma step)
      moat: [1036.3, 1036.4],
      wall: [1036.3, 1036.4],
      gates: [1036.3, 1036.4],
      groundFrom: 1036.2,
    },
    gates: [],
    // the Northeastern line reached Si Sa Ket on 1 Aug 1928 and ended here until 1930: a terminus at the station; the line
    // on east to Ubon is drawn by Landmarks.tsx in the grow beat
    rail: {axis: 'x', pos: RAIL_Z, open: [1927.25, 1927.7], station: STATION, stationYear: 1927.6, span: [TILE.x0, STATION[0] + 3]},
    trains: SOUND_EVENTS.trains.map((tr) => ({...tr, dir: tr.dir as 1 | -1})),
    houses: {
      // the town fills in the market beat and the grow beat (the counter runs 1880-1983 there), never in a counter jump
      built: [1880, 95],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN, which hides it
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1950, 40],
      keepOut: [
        [HALL[0], HALL[1], 1.2],
        [MARKET[0], MARKET[1], 2.0],
        [WAT_PHRA_TO[0], WAT_PHRA_TO[1], 0.6],
        ...MOVE_HUTS.map(([x, z]) => [x, z, 0.5] as [number, number, number]),
        // the railway's corridor west of the station: the town's houses were built before the line opened and stood on the
        // track ([local]'s render at 30.6 s), so they keep a clear strip either side of it from the start
        ...Array.from({length: 34}, (_, i) => [TILE.x0 + 1 + i * 2, RAIL_Z, 1.3] as [number, number, number]).filter(([x]) => x < STATION[0] + 3),
        // the platform's crowd
        [STATION[0] - 0.8, STATION[1] + 0.7, 1.4],
      ],
    },
    villages: {
      // paddy villages on the plain, there before the clip starts (1028): nothing of them changes on screen
      centers: [[-30, -26], [24, -30], [-36, 38], [36, 30], [46, -8], [-38, 52], [44, 46], [-6, -34]],
      built: [980, 10],
    },
    forestCity: 1036,
    clearings: [
      // the cover's temple stands on open ground south of the town (it folds away after the cover)
      ...[-24, -14, -4, 6, 16].flatMap((dx) => [12, 22].map((z) => [HERO_AT[0] + dx, z, 6, -1e9] as [number, number, number, number])),
      // ปราสาทสระกำแพงใหญ่, the block pile and the elephants' sledge track (cleared before the Khmer builders)
      [SA[0], SA[1], 3.0, -1e9],
      [PILE[0], PILE[1], 1.4, -1e9],
      ...strip([[SA[0] + 4.4, SA[1] - 2.6], [SA[0] + 3.8, SA[1] - 0.4], [PILE[0] + 0.6, PILE[1] - 0.2]], 1.2, -1e9),
      // the procession's way from the north and บ้านโนนสามขาสระกำแพง (cleared in the jump before 1782)
      ...strip([[SA[0] + 4.2, SA[1] - 13.5], [SA[0] + 4.0, SA[1] - 7.0], [SA[0] + 3.6, SA[1] - 2.5], [SA[0] + 4.2, SA[1] + 1.4]], 1.3, 1036),
      [VILLAGE[0], VILLAGE[1], 2.8, 1036],
      ...FOUND_HUTS.map(([x, z]) => [x, z, 0.9, 1036] as [number, number, number, number]),
      // the caravan's way from the south-west to ห้วยสำราญ, and the new town's ground
      ...strip([[-30.0, 15.0], [-24.0, 14.6], [-16.0, 13.6], [-8.0, 9.2], [-2.6, 5.4], [-0.6, 2.0]], 1.4, 1036),
      [0, -1.5, 4.6, 1036],
      [MARKET[0], MARKET[1], 2.6, 1036],
      ...MOVE_HUTS.map(([x, z]) => [x, z, 0.9, 1036] as [number, number, number, number]),
      // the station and the line west of it (the train must be seen coming in)
      ...strip([[TILE.x0, RAIL_Z], [STATION[0] + 3, RAIL_Z]], 1.2, 1036, 2),
      [STATION[0] - 0.8, STATION[1] + 0.7, 2.0, 1036],
      // the reservoir (marsh before it is filled) and สวนสมเด็จฯ (the grove is planted in the grow beat)
      ...RES_CELLS.map(([x, z]) => [x, z, 1.2, 1036] as [number, number, number, number]),
      ...[-22, -19, -16].flatMap((x) => [16, 19, 21].map((z) => [x, z, 2.2, 1036] as [number, number, number, number])),
      // วัดล้านขวด: a wat pa, its hall in a clearing in the forest (cleared before the clip's town years)
      [LAN_KHUAT[0], LAN_KHUAT[1], TEMPLE_S * 0.75, 1036],
      [LAN_KHUAT[0] + TEMPLE_S * 0.6, LAN_KHUAT[1], TEMPLE_S * 0.4, 1036],
      [HEAP[0], HEAP[1], 0.9, 1036],
      [LAN_KHUAT[0], LAN_KHUAT[1] + TEMPLE_S * 0.5, TEMPLE_S * 0.5, 1036],
    ],
    paddies: [980, 990],
    // the forest round วัดล้านขวด stays (a wat pa): no paddy or village is cut there
    sites: [
      [SA[0], SA[1], 2.2],
      [VILLAGE[0], VILLAGE[1], 1.5],
      ...FOUND_HUTS.map(([x, z]) => [x, z, 0.5] as [number, number, number]),
      ...MOVE_HUTS.map(([x, z]) => [x, z, 0.5] as [number, number, number]),
      [HALL[0], HALL[1], 1.1],
      [MARKET[0], MARKET[1], 1.9],
      ...RES_CELLS.filter(([x, z]) => inReservoir(x, z)).map(([x, z]) => [x, z, 0.8] as [number, number, number]),
      [LAN_KHUAT[0] + TEMPLE_S * 0.1, LAN_KHUAT[1], TEMPLE_S * 0.7],
      [HEAP[0], HEAP[1], 0.6],
      [STAGE[0], STAGE[1], 1.2],
    ],
    footprints: [
      // the line on east to Ubon (laid in the grow beat)
      {fp: {band: [[STATION[0] + 3, RAIL_Z], [TILE.x1, RAIL_Z], 0.8] as [[number, number], [number, number], number]}, from: 1929, label: 'railway east to Ubon'},
    ],
    openGround: [
      // สวนสมเด็จฯ (the grove and the festival lawn)
      {x0: -24.4, x1: -12.4, z0: 13.6, z1: 25.0},
      // the hall's ground and the market
      {x0: HALL[0] - 1.2, x1: MARKET[0] + 1.6, z0: MARKET[1] - 1.6, z1: HALL[1] + 0.8},
      // the reservoir
      {x0: 1.0, x1: 10.6, z0: 19.8, z1: 33.2},
    ],
    urban: {from: 1950, rate: 0.4},
    // the built-up land today: the town within the bypass, ribbons along the roads
    urbanBox: {x0: -50, x1: 44, z0: -30, z1: 44},
    // a provincial town: few towers
    sprawl: {height: 0.55, tall: 0.03},
    highRise: 2000,
    towers: [],
    roads: [
      ...segs(KHUKHAN_RD, 0.5, 1910, 0.5),
      ...segs(WEST_RD, 0.6, 1935, 0.3),
      ...segs(UBON_RD, 0.6, 1936, 0.3),
      ...segs(BYPASS, 0.8, 1972, 0.4),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    // ห้วยสำราญ is a stream ~20-40 m wide: no generic boats on it
    boats: [1e9, 1e9],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: -18, z: -20, r: 3, count: 4, from: 1782, to: 1960},
        {x: 22, z: 20, r: 3, count: 3, from: 1782, to: 1965},
      ],
      people: [{x: STATION[0] - 1.0, z: STATION[1] + 1.4, r: 1.0, count: 8, from: 1935, to: 2027}],
      stalls: [{x: MARKET[0], z: MARKET[1], r: 1.0, count: 6, from: 1940, to: 2027}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: SisaketLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_sisaket.wav',
  // every light and colour change runs inside a beat whose counter moves slowly (market 1880-1927, grow 1929-1983,
  // lamduan 1995-2025), never across a counter jump; the keys are sorted
  sky: {
    top: [
      [1000, '#5f9fcf'],
      [2008, '#5f9fcf'],
      [2024, '#5a72a8'],
    ],
    bottom: [
      [1000, '#e6e2c4'],
      [1880, '#e6e2c4'],
      [1927, '#e2eed9'],
      [2008, '#e2eed9'],
      [2024, '#f0caa0'],
    ],
    ground: [
      [1000, '#a6a866'],
      [1880, '#a6a866'],
      [1927, '#9aa462'],
      [1929, '#9aa462'],
      [1983, '#8f9a7f'],
    ],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md), eased out in the market beat
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1880) / 47))),
  gloom: () => 0,
};

void PARK;
void PARK_C;
