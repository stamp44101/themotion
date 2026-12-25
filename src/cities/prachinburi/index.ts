import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {PrachinburiLandmarks} from './Landmarks';
import {ACTORS} from './actors';
import {
  ABHAI, BYPASS, CHAPEL, HERB_GARDEN, HILLS, LANDING, MOAT_C, MOAT_HX, MOAT_HZ, OLD_TOWN, R2033, R3079, R319, R320, R3481,
  R_ANUSORN, R_PRACHANTAKHAM, R_STATION, RAIL_Z, RIVER, RIVER_W, SA_MORAKOT, STATION, TILE, TREE,
} from './places';
import {STORY} from './timeline';

// World origin = ศาลพระหลักเมือง on the north bank of the แม่น้ำปราจีนบุรี (places.ts), 100 m/unit, +x east, +z south: the
// town, the river, the railway and the roads at true scale and place. The engine's `city` is the town on the south bank
// (no wall, no moat): its ground clears and its houses go up in the bangkhang beat (the move from Si Mahosot to the river),
// and it spreads in the grow beat. Two far places, each at the tile edge on its real bearing with open ground between it
// and the town: เมืองโบราณศรีมโหสถ (its moat, สระมรกต and the Bodhi tree, in Landmarks.tsx) at the south edge, and the hills
// of ดงพญาเย็น–เขาใหญ่ on the north edge.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));

// The counter reads ราว on every year except the exact ones: the two held years (2452, 2548) and today. The engine only
// has `approxBefore`, so the wrapped yearAt remembers the last year asked for (the Overlay asks yearAt(t) and then reads
// approxBefore in the same render) and approxBefore answers -1e9 (nothing approximate) on an exact year, 1e9 elsewhere.
const EXACT: [number, number][] = [
  [1909, 1909.46],
  [2005, 2005.46],
  [2025.55, 1e9],
];
let lastYear = 0;
const yearAt = (t: number) => {
  lastYear = STORY.yearAt(t);
  return lastYear;
};

export const PRACHINBURI: CityConfig = {
  id: 'prachinburi',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ปราจีนบุรี', sub: 'ศรีมหาโพธิ์คู่บ้าน เมืองโบราณศรีมโหสถ'},
    finale: {kicker: 'ราว พ.ศ. 1150 – 2569', title: 'ปราจีนบุรี', sub: 'ศรีมหาโพธิ์คู่บ้าน เขตเมืองทวารวดี'},
    get approxBefore() {
      return EXACT.some(([a, b]) => lastYear >= a - 0.01 && lastYear <= b) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // [x, z, height, radius]: the foothills of Dong Phaya Yen-Khao Yai along the north edge
    peaks: HILLS,
    rivers: [{path: RIVER, width: RIVER_W}],
    bridges: [],
    rail: {axis: 'x', pos: RAIL_Z, open: [1923.2, 1924.6], station: STATION, stationYear: 1924.2},
    // the first train pulls in during the train beat (counter 1922-1928: the line opened 1 Jan 1925 CE); it runs east to west, toward a camera that looks down the line
    trains: [
      {t0: 27.0, dur: 6.2, dir: 1, modern: false},
    ],
    noMoat: true,
    noWall: true,
    city: {
      hx: 16,
      hz: 6,
      outline: OLD_TOWN,
      // no wall: these years only clear the town's ground, inside the bangkhang beat (the counter runs 1460-1560 there)
      moat: [1478.3, 1478.4],
      wall: [1478.3, 1478.4],
      gates: [1478.3, 1478.4],
      groundFrom: 1478.2,
    },
    gates: [],
    houses: {
      built: [1480, 260],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1935, 45],
      keepOut: [
        [ABHAI[0], ABHAI[1], 1.6],
        [HERB_GARDEN[0], HERB_GARDEN[1], 2.0],
        [LANDING[0] + 1.2, LANDING[1] + 1.8, 1.4],
      ],
    },
    villages: {
      // a few hamlets on the plain between the old city and the river from the start (open fields, not a town)
      centers: [[-20, 18], [22, 22], [-24, -16], [26, -14], [-8, 28], [34, 30]],
      built: [560, 10],
    },
    forestCity: 1478.2,
    clearings: [
      // the old city of Si Mahosot and its fields (open from the start), Sa Morakot, the Bodhi tree's ground
      [MOAT_C[0], MOAT_C[1], 5.8, -1e9],
      [MOAT_C[0] + 3.5, MOAT_C[1] - 3.0, 3.0, -1e9],
      [SA_MORAKOT[0], SA_MORAKOT[1] - 0.8, 2.8, -1e9],
      [TREE[0], TREE[1], 3.6, -1e9],
      // the low end shot looks in from the north-west: no tree between the lens and the candle ring
      [TREE[0] - 3.2, TREE[1] - 2.4, 3.2, -1e9],
      [TREE[0] - 6.0, TREE[1] - 4.4, 3.0, -1e9],
      // the cover's plain under the tree
      [TREE[0] + 1, TREE[1] - 4, 4.5, -1e9],
      // the families' track north to the river (bangkhang)
      [5.6, 26.0, 2.2, 1462],
      [2.6, 18.0, 2.2, 1462],
      [0.2, 10.0, 2.2, 1462],
      // the mansion's park (built inside the mansion beat: the counter holds 1909) and its herb garden
      [ABHAI[0], ABHAI[1] + 0.8, 2.4, 1908.6],
      [HERB_GARDEN[0], HERB_GARDEN[1], 2.4, 1983.1],
      // the station yard
      [STATION[0], STATION[1], 2.4, 1923.4],
      // the forest edge where the elephants walk (open grass)
      [12, -33.4, 2.4, -1e9],
      [20, -34.0, 2.4, -1e9],
      [28, -33.2, 2.4, -1e9],
      // the meadow in front of it, so the camera sees the herd over open grass, not through trees
      [10, -30.6, 3.0, -1e9],
      [16, -30.4, 3.0, -1e9],
      [22, -30.6, 3.0, -1e9],
      [28, -30.4, 3.0, -1e9],
    ],
    paddies: [700, 1300],
    sites: [
      [MOAT_C[0], MOAT_C[1], 4.6],
      [SA_MORAKOT[0], SA_MORAKOT[1], 1.6],
      [CHAPEL[0], CHAPEL[1], 1.0],
      [TREE[0], TREE[1], 3.0],
      [ABHAI[0], ABHAI[1], 1.4],
      [HERB_GARDEN[0], HERB_GARDEN[1], 1.9],
    ],
    footprints: [],
    openGround: [
      // Si Mahosot's site: the old city, the ponds and the Bodhi tree stay among fields (18 km from the town in reality)
      {x0: -3, x1: 22, z0: 27, z1: 46},
      // the forest complex on the north edge
      {x0: 0, x1: 44, z0: -44, z1: -31},
      // the mansion's park and the herb garden
      {x0: 23, x1: 32, z0: -1, z1: 11},
    ],
    urban: {from: 1932, rate: 2.0},
    // the town grows round the old town and the station only: the plain between it and Si Mahosot (18 km in reality) and
    // the forest on the north edge stay open
    urbanBox: {x0: -40, x1: 44, z0: -24, z1: 19},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(R_ANUSORN, 0.5, 1890),
      ...segs(R_PRACHANTAKHAM, 0.5, 1900),
      ...segs(R_STATION, 0.55, 1923.5),
      ...segs(R320, 0.6, 1945, 0.3),
      ...segs(R319, 0.75, 1940, 0.2),
      ...segs(R2033, 0.55, 1950, 0.3),
      ...segs(R3079, 0.55, 1955, 0.3),
      ...segs(R3481, 0.55, 1960, 0.3),
      ...segs(BYPASS, 0.7, 2010, 0.3),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1480, 2026],
    // the engine's finale sprites (lanterns) float past the lens as blurred dots in the close end shot: switched off from
    // city data (any value outside the union draws neither lanterns nor fireworks); the lit tree and its candles end the clip
    finale: 'off' as unknown as 'lanterns',
    life: {
      buffalo: [
        {x: -22, z: 22, r: 3, count: 4, from: 600, to: 1990},
        {x: 24, z: 24, r: 3, count: 4, from: 600, to: 2026},
        {x: -16, z: 34, r: 3, count: 3, from: 600, to: 2026},
      ],
      people: [{x: 2, z: 8, r: 2.5, count: 10, from: 1930, to: 2026}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: PrachinburiLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_prachinburi.wav',
  sky: {
    top: [
      [560, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [560, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[560, '#a6a866'], ...GROUND],
  },
  // a forest-and-field opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1480) / 200))),
  gloom: () => 0,
};
void MOAT_HX;
void MOAT_HZ;
