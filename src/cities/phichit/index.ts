import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {PhichitLandmarks} from './Landmarks';
import {ACTORS, MOVE_HOUSES, RAIL_L, along} from './actors';
import {
  BUENG, BUENG_C, BUSSABA, COVER_AT, COVER_L, HALL, MAHATHAT, NAKHON_CHUM, NAN, NAN_W, OLD_CITY, OLD_CITY_C, OLD_NAN, OLD_NAN_W,
  OLD_PILLAR, R111, R113, R115, R1068, RAIL, SALUANG, STATION_HOUSE, STATUE, TILE, TOWN, WAT_THA_LUANG,
} from './places';
import {STORY} from './timeline';

// World origin = Wat Tha Luang (places.ts), 120 m/unit, +x east, +z south, everything at true scale and place. No wall: the
// engine's `city` is today's town on the Nan's west bank, filled with houses from the move (2434-2449) and the grow shot.
// The old city on the old Nan (moat, earthwork, Wat Mahathat), the two rivers' shift, the hand-drawn railway and the lake
// are in Landmarks.tsx. At the cover the tile is forest and paddy with the carved crocodile between the rivers.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));

/** points inside a polygon on a grid (for clearing trees off the lake) */
const inPoly = (pts: P[], x: number, z: number) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};
const grid = (pts: P[], step: number, r: number, year: number) => {
  const out: [number, number, number, number][] = [];
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  for (let x = Math.min(...xs) - 1; x <= Math.max(...xs) + 1; x += step)
    for (let z = Math.min(...zs) - 1; z <= Math.max(...zs) + 1; z += step) if (inPoly(pts, x, z)) out.push([x, z, r, year]);
  return out;
};
const alongPath = (pts: P[], step: number, r: number, year: number) => {
  const out: [number, number, number, number][] = [];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    for (let d = 0; d < len; d += step) out.push([ax + ((bx - ax) * d) / len, az + ((bz - az) * d) / len, r, year]);
    acc += len;
  }
  void acc;
  return out;
};
const railBands = () => {
  const out: CityConfig['layout']['footprints'] = [];
  for (let i = 1; i < RAIL.length; i++) out.push({fp: {band: [RAIL[i - 1], RAIL[i], 0.8]}, from: 1906, label: `railway ${i}`});
  return out;
};
void RAIL_L;
void along;

export const PHICHIT: CityConfig = {
  id: 'phichit',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'พิจิตร', sub: 'เมืองชาละวัน ริมแม่น้ำน่าน'},
    finale: {kicker: 'พ.ศ. 2388 – 2569', title: 'พิจิตร', sub: 'เพลิดเพลินบึงสีไฟ ตำนานเมืองชาละวัน'},
    approxBefore: 1845,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [],
    rivers: [
      {path: NAN, width: NAN_W},
      {path: OLD_NAN, width: OLD_NAN_W},
    ],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 8,
      hz: 8,
      outline: TOWN,
      // no wall is drawn (noWall); these years only clear the town's ground with the move
      moat: [1890.3, 1890.4],
      wall: [1890.3, 1890.4],
      gates: [1890.3, 1890.4],
      groundFrom: 1890.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the town fills from the move (2434) through the rail beat and the grow shot
      built: [1893, 40],
      modern: [1965, 40],
      keepOut: [
        [WAT_THA_LUANG[0], WAT_THA_LUANG[1] + 0.6, 2.4],
        [STATION_HOUSE[0], STATION_HOUSE[1], 1.6],
        ...MOVE_HOUSES.map(([x, z]) => [x, z, 0.8] as [number, number, number]),
      ],
    },
    villages: {
      // rice villages on the plain and along the old Nan
      centers: [[-40, -20], [-30, 16], [-44, 44], [4, 40], [12, -14], [-24, -22], [-60, 40], [-36, 30]],
      built: [1700, 80],
    },
    forestCity: 1889.5,
    clearings: [
      // the open plain the cover's crocodile lies on (paddies; the cart track runs over it later)
      [COVER_AT[0], COVER_AT[1], COVER_L * 0.24, -1e9],
      [COVER_AT[0] - COVER_L * 0.3, COVER_AT[1], COVER_L * 0.16, -1e9],
      [COVER_AT[0] + COVER_L * 0.3, COVER_AT[1], COVER_L * 0.16, -1e9],
      // Bueng Si Fai (drawn in Landmarks.tsx): no trees on it
      ...grid(BUENG, 1.6, 1.3, -1e9),
      // the old Nan is drawn wider until the shift: no trees in its full width
      ...alongPath(OLD_NAN, 0.9, 0.85, -1e9),
      // the old city cleared as the moat is dug (the oldcity beat, 1300-1420)
      ...OLD_CITY.map(([x, z]) => [x, z, 2.4, 1299.6] as [number, number, number, number]),
      [OLD_CITY_C[0], OLD_CITY_C[1], 3.6, 1299.6],
      // the barge's course and landing, the bank walkers' path
      ...alongPath([[-55.2, 6.6], [-56.0, 10.4], [-56.8, 14.8], [-55.0, 17.6], [-53.6, 19.6]], 1.2, 1.3, -1e9),
      // Wat Tha Luang's bank (the monastery of 2388): cleared a few years before the held year
      [WAT_THA_LUANG[0], WAT_THA_LUANG[1] + 0.6, 3.0, 1838],
      [-1.4, -1.6, 1.6, 1838],
      // the cart track from the west (the move) and the town's ground
      ...alongPath([[-36.0, 2.6], [-30.0, 3.4], [-24.0, 4.6], [-18.0, 5.2], [-12.4, 4.4], [-7.0, 3.0], [-3.2, 2.6]], 1.4, 1.4, -1e9),
      // the railway's corridor down the north-east bank (cleared before the held 2450)
      ...alongPath(RAIL, 1.2, 1.4, 1900),
      // the old Nan's east loop, paddy (the shift's second shot looks at it)
      [-33.5, -5.5, 3.6, -1e9],
      [-30.0, -2.0, 2.4, -1e9],
      // the hall
      [HALL[0], HALL[1], 3.0, 1955],
      // the park at the lake's north-east corner
      [STATUE[0] + 0.4, STATUE[1], 3.8, 1980],
    ],
    paddies: [1500, 1700],
    sites: [
      [MAHATHAT[0] - 0.8, MAHATHAT[1], 2.0],
      [NAKHON_CHUM[0], NAKHON_CHUM[1], 1.0],
      [OLD_PILLAR[0], OLD_PILLAR[1], 0.6],
      [WAT_THA_LUANG[0], WAT_THA_LUANG[1] + 0.6, 1.6],
      [STATION_HOUSE[0], STATION_HOUSE[1], 0.9],
      [HALL[0], HALL[1], 2.6],
      [STATUE[0] + 0.2, STATUE[1], 2.8],
    ],
    footprints: [
      ...MOVE_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 1.2, 1.2] as [number, number, number, number]}, from: 1890, to: 1975, label: `stilt house ${j}`})),
      ...railBands(),
    ],
    openGround: [
      // Bueng Si Fai and its park
      {x0: -29.5, x1: -6.6, z0: 11.0, z1: 44.0},
      // the old city (a historical park)
      {x0: -56, x1: -46, z0: 18, z1: 31},
    ],
    urban: {from: 1950, rate: 0.7},
    urbanBox: {x0: -40, x1: 20, z0: -31, z1: 48},
    // a low provincial town: no towers
    sprawl: {height: 0.45, tall: 0.02},
    highRise: 1e9,
    towers: [],
    roads: [
      // the town's old streets (after the move), then the highways and the bypass
      ...segs(BUSSABA, 0.6, 1910, 0.5),
      ...segs(SALUANG, 0.6, 1925, 0.5),
      ...segs(R113, 0.7, 1950, 0.3),
      ...segs(R115, 0.7, 1955, 0.3),
      ...segs(R1068, 0.6, 1960, 0.2),
      ...segs(R111, 0.8, 1985, 0.3),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1892, 2026],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: -30, z: 10, r: 3, count: 4, from: 1300, to: 1990},
        {x: 6, z: 32, r: 3, count: 4, from: 1300, to: 1990},
        {x: -40, z: 36, r: 3, count: 3, from: 1300, to: 2026},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: PhichitLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_phichit.wav',
  sky: {
    top: [
      [1299, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1299, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1299, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.35 * (1 - Math.min(1, Math.max(0, (Y - 1700) / 200))),
  gloom: () => 0,
};
void BUENG_C;
