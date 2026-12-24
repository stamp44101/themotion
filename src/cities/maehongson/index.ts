import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {MaeHongSonLandmarks} from './Landmarks';
import {ACTORS} from './actors';
import {
  AIRPORT_RD, CALLBACK_AT, CARAVAN, CHONG_KHAM, CHONG_KLANG, COVER_AT, KONG_MU, KONG_MU_H, KONG_MU_R, LAKE, MAIN, PARA_SHORE, PEN,
  RIDGE, RUNWAY, SANGLONG, STREAM, STREAM_W, SWITCHBACK, TERMINAL, TILE,
} from './places';
import {STORY} from './timeline';

// World origin = the middle of หนองจองคำ (places.ts), 50 m/unit, +x east, +z south: the lake, the twin temples, Doi Kong Mu,
// the main street, the stream and the runway at true scale and place. The engine's `city` is the Shan town round the lake
// (no wall, no moat): its ground clears and its houses go up from the shan beat on, the town fills the valley in the grow
// beat. The mountains are where they really rise (the east ridge, the Pai side to the west, the valley's ends), lower than
// real so the camera sees over them. Everything that moves or is built for a beat is in Landmarks.tsx.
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
/** the Shan town round the lake by today (approximate, from OSM landuse and the street grid; no ONEP layer yet) */
const TOWN: P[] = [
  [-4.6, -9.6], [2.0, -8.2], [10.0, -5.6], [12.0, 2.0], [9.0, 9.0], [2.0, 11.6], [-5.0, 13.0], [-6.2, 6.0], [-5.4, -2.0],
];
const RW_BOXES = (() => {
  // the runway is diagonal: open ground in boxes along it
  const out: {x0: number; x1: number; z0: number; z1: number}[] = [];
  const [a, b] = RUNWAY;
  for (let i = 0; i < 8; i++) {
    const u0 = i / 8;
    const u1 = (i + 1) / 8;
    const x0 = a[0] + (b[0] - a[0]) * u0;
    const x1 = a[0] + (b[0] - a[0]) * u1;
    const z0 = a[1] + (b[1] - a[1]) * u0;
    const z1 = a[1] + (b[1] - a[1]) * u1;
    out.push({x0: Math.min(x0, x1) - 0.6, x1: Math.max(x0, x1) + 0.6, z0: Math.min(z0, z1) - 1.2, z1: Math.max(z0, z1) + 1.2});
  }
  return out;
})();

/**
 * "ราว" on the counter: only 2417 (the town, held), 2490 (the first flights, held) and today are exact. Every span between
 * them is approximate or disputed. The Overlay calls `story.yearAt(t)` and then compares `Y < story.approxBefore` in the same
 * synchronous render, so `yearAt` remembers its last year and `approxBefore` is a getter that reads it (as Ang Thong does).
 */
let lastY = 0;
const exactYear = (Y: number) => (Y >= 1873.99 && Y < 1874.6) || (Y >= 1946.99 && Y < 1947.6) || Y >= 2025.55;
const yearAtTracked = (t: number) => (lastY = STORY.yearAt(t));

export const MAEHONGSON: CityConfig = {
  id: 'maehongson',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: yearAtTracked,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'แม่ฮ่องสอน', sub: 'จากปางจับช้าง สู่เมืองสามหมอก'},
    finale: {kicker: 'ราว พ.ศ. 2374 – 2569', title: 'แม่ฮ่องสอน', sub: 'เมืองสามหมอก ภูพระธาตุ'},
    get approxBefore() {
      return exactYear(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // [x, z, height, radius]: Doi Kong Mu on the town's west side; the ridges round the valley (lower than real)
    peaks: [
      [KONG_MU[0], KONG_MU[1], KONG_MU_H, KONG_MU_R],
      // the east ridge (the switchbacks climb the middle one), the Pai side to the west, the valley's north and south ends
      [36, -15, 9, 6],
      [RIDGE[0] + 5, RIDGE[1] + 6, 10, 7],
      [33, 24, 9, 6],
      [-32, -20, 10, 7],
      [-33, -2, 9, 6],
      [-30, 32, 9, 7],
      [6, -33, 8, 6],
      [-22, -32, 9, 7],
      [6, 34, 8, 6],
    ],
    rivers: [{path: STREAM, width: STREAM_W}],
    // the main street crosses the stream south of the town (OSM: a culvert bridge)
    bridges: [{at: 51.3, year: 1874, modernYear: 1965}],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 8.5,
      hz: 11.5,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the shan beat (the counter runs 1836-1864 there)
      moat: [1838.3, 1838.4],
      wall: [1838.3, 1838.4],
      gates: [1838.3, 1838.4],
      groundFrom: 1838.2,
    },
    gates: [],
    houses: {
      built: [1838, 108],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1968, 45],
      keepOut: [
        [CHONG_KHAM[0], CHONG_KHAM[1], 1.0],
        [CHONG_KLANG[0], CHONG_KLANG[1], 0.9],
        [-0.1, 3.4, 0.6],
        [TERMINAL[0], TERMINAL[1], 1.4],
        [PEN[0], PEN[1], 2.6],
      ],
    },
    villages: {
      centers: [[-20, 26], [18, 22], [-24, -22], [22, -14], [10, 28]],
      built: [1850, 60],
    },
    forestCity: 1838.2,
    clearings: [
      // the cover's ground under the tusker (open valley floor, the mist on it)
      [COVER_AT[0] + 3, COVER_AT[1] + 3, 7, -1e9],
      // the elephant pen in the gully and the herd's approach up the stream
      [PEN[0], PEN[1], 3.0, -1e9],
      [PEN[0] + 6, PEN[1] - 1, 3.2, -1e9],
      // the valley track the Shan families take down to the lake
      ...alongPath(CARAVAN, 1.0, 1.4, -1e9),
      // the lake's shore and the temple ground
      [0, 0, 3.4, -1e9],
      [-0.1, 2.7, 2.2, 1864],
      // the crown of Doi Kong Mu (the big chedi, 2403)
      [KONG_MU[0], KONG_MU[1], 2.0, 1857],
      // the airfield (ราว 2482) and the terminal
      ...alongPath([RUNWAY[0], [RUNWAY[1][0] + (RUNWAY[1][0] - RUNWAY[0][0]) * 0.2, RUNWAY[1][1] + (RUNWAY[1][1] - RUNWAY[0][1]) * 0.2]], 1.0, 2.4, 1938.6),
      [TERMINAL[0], TERMINAL[1], 1.6, 1942],
      // the switchbacks up the ridge (road beat)
      ...alongPath(SWITCHBACK, 0.8, 1.1, 1949.5),
      // the procession's path and the payoff's shore
      ...alongPath(SANGLONG, 0.8, 0.8, 1874),
      ...PARA_SHORE.map(([x, z]) => [x, z, 0.7, 1874] as [number, number, number, number]),
      // the callback tusker's meadow west of the lake
      [CALLBACK_AT[0], CALLBACK_AT[1], 4.0, -1e9],
    ],
    paddies: [1845, 1900],
    sites: [
      [0, 0, 2.2],
      [CHONG_KHAM[0], CHONG_KHAM[1], 0.9],
      [CHONG_KLANG[0], CHONG_KLANG[1], 0.8],
      [KONG_MU[0], KONG_MU[1], 1.8],
      [TERMINAL[0], TERMINAL[1], 1.3],
      [PEN[0], PEN[1], 2.3],
      // the callback elephant's meadow: no village, no house, no sprawl on it
      [CALLBACK_AT[0], CALLBACK_AT[1], 3.6],
    ],
    footprints: PARA_SHORE.map(([x, z], j) => ({fp: {rect: [x, z, 0.6, 0.6] as [number, number, number, number]}, from: 2015, label: `jong para ${j}`})),
    openGround: [
      ...RW_BOXES,
      // the lake's shore park and the temples' ground
      {x0: -3.0, x1: 3.0, z0: -2.4, z1: 3.8},
      // the legend giant's meadow at the town's south edge
      {x0: 0, x1: 6.5, z0: 9.5, z1: 15.5},
    ],
    urban: {from: 1955, rate: 2.0},
    // the whole tile: outside the box the engine gives paddies urban = Infinity (white squares, Tak)
    urbanBox: {x0: -36, x1: 34, z0: -36, z1: 36},
    // a low mountain town: no towers
    sprawl: {height: 0.45, tall: 0.02},
    highRise: 1e9,
    towers: [],
    roads: [...segs(MAIN, 0.6, 1874), ...segs(AIRPORT_RD, 0.45, 1946)],
    ringRoadYear: 1e9,
    cars: [1962, 2026],
    // the stream is too small for boats
    boats: [1e9, 1e9],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: -20, z: 24, r: 3, count: 4, from: 1850, to: 2026},
        {x: 18, z: 20, r: 3, count: 3, from: 1850, to: 1990},
      ],
      people: [{x: -2.6, z: -3.0, r: 0.6, count: 5, from: 1880, to: 2026}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: MaeHongSonLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_maehongson.wav',
  sky: {
    top: [
      [1820, '#7fa8c8'],
      [2026, '#5f9ad0'],
    ],
    bottom: [
      [1820, '#e6ebe8'],
      [2026, '#dbe8f2'],
    ],
    ground: [[1820, '#8f9a5e'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1840) / 60))),
  gloom: () => 0,
};
void LAKE;
