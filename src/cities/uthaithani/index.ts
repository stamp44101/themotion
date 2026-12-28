import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {UthaiThaniLandmarks} from './Landmarks';
import {ACTORS, OLD_HOUSES, STALLS, VILLAGE_HOUSES} from './actors';
import {
  COVER_AT, HILL, HILL_H, HILL_R, STAIR, HKK, LICK, MARKET, PAVILION, R_EAST, R_NORTH, R_NORTH2, R_S, R_SE, R_SOUTH, R_WEST, R_WEST_333, RIVER, RIVER_W,
  SI_UTHAI, TEMPLE, THA_CHANG, THONGDI_HOME, TILE, TOWN, UPOSATHARAM, UTHAI_KAO,
} from './places';
import {STORY} from './timeline';

// World origin = Wat Uposatharam on the Sakae Krang's east bank (places.ts), 100 m/unit, +x east, +z south; the town, the river,
// the roads and Khao Sakae Krang at true scale and place. The engine's `city` is the town on the west bank (no wall, no moat):
// its ground clears and its first houses go up with บ้านสะแกกรัง in the thongdi beat, and it fills out in the rolls to the
// market and the visit and in the grow beat. บ้านอุทัยเก่า and ห้วยขาแข้ง are the far places on the west edge (geo.ts). The
// tiger, the stockade, the boats, the raft houses, the mondop, the pavilion and the salt lick are in Landmarks.tsx.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));

// The counter reads ราว on every span and drops it on the four held years and on today (the Overlay calls yearAt before it
// reads approxBefore, so the getter sees the frame's own year). The engine has only one threshold, so it is a getter.
const HELD = [1833, 1906, 1979, 1991];
let lastY = -1e9;
const yearAt = (t: number) => {
  lastY = STORY.yearAt(t);
  return lastY;
};
const exact = (Y: number) => Y >= 2025.55 || HELD.some((h) => Y >= h - 0.01 && Y <= h + 0.46);

export const UTHAITHANI: CityConfig = {
  id: 'uthaithani',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'อุทัยธานี', sub: 'เรือนแพสะแกกรัง ถึงป่ามรดกโลก'},
    finale: {kicker: 'ราว พ.ศ. 1800 – 2569', title: 'อุทัยธานี', sub: 'เมืองพระชนกจักรี ริมแม่น้ำสะแกกรัง'},
    get approxBefore() {
      return exact(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // [x, z, height, radius]: Khao Sakae Krang west of the market, and the forest hills of Huai Kha Khaeng along the west edge
    peaks: [
      [HILL[0], HILL[1], HILL_H, HILL_R],
      [-31.8, 3.0, 8, 3.6],
      [-31.5, 12.5, 5.5, 3.2],
      [-30.5, -6.0, 4.5, 3.4],
      [-31.0, 26.0, 4.0, 3.0],
    ],
    rivers: [{path: RIVER, width: RIVER_W}],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 10.2,
      hz: 9.5,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the thongdi beat (the counter runs 1709-1731 there)
      moat: [1712.3, 1712.4],
      wall: [1712.3, 1712.4],
      gates: [1712.3, 1712.4],
      groundFrom: 1712.2,
    },
    gates: [],
    houses: {
      built: [1712, 260],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      // the riverside town stays wooden and low: few houses turn modern, and late
      modern: [1985, 90],
      keepOut: [
        [MARKET[0] + 0.1, MARKET[1] - 1.9, 1.0],
        [THONGDI_HOME[0], THONGDI_HOME[1] + 0.4, 1.2],
        [TEMPLE[0], TEMPLE[1], 1.2],
        // the village houses west of ทองดี's house are hand-placed (Landmarks), so they grow in rather than pop on the roll
        [-5.35, 3.2, 1.6],
        [UPOSATHARAM[0] + 0.9, UPOSATHARAM[1], 0.9],
      ],
    },
    villages: {
      centers: [[20, -20], [24, 30], [-18, 30], [-20, -14], [30, 0], [8, -28], [12, 36]],
      built: [1100, 10],
    },
    forestCity: 1712,
    clearings: [
      // the cover's field under the tiger (open from the start)
      [COVER_AT[0] - 6, COVER_AT[1], 12, -1e9],
      // บ้านอุทัยเก่า's town ground (inside the oldtown beat, 1255-1280)
      [UTHAI_KAO[0], UTHAI_KAO[1], 3.6, 1256],
      // the salt lick on the forest edge (always open)
      [LICK[0], LICK[1], 3.4, -1e9],
      // บ้านสะแกกรัง's landing and the family's house (thongdi beat)
      [THONGDI_HOME[0] + 0.6, THONGDI_HOME[1], 1.6, 1712],
      // the crown of Khao Sakae Krang (the mondop and the pavilion stand in the open) and the temple yard at its foot
      [HILL[0], HILL[1], 1.8, -1e9],
      [PAVILION[0], PAVILION[1], 1.4, -1e9],
      [(STAIR[0][0] + STAIR[1][0]) / 2, (STAIR[0][1] + STAIR[1][1]) / 2, 1.1, -1e9],
      [TEMPLE[0], TEMPLE[1], 1.3, 1712],
      // the east bank opposite the market (Wat Uposatharam's side), so the end shot looks across open ground to the rafts
      [2.4, 0.6, 2.6, 1712],
      [5.8, 0.6, 2.6, 1712],
      [9.2, 0.4, 2.6, 1712],
      [12.6, 0.2, 2.6, 1712],
      [11.6, -2.2, 2.4, 1712],
      [15.0, -2.0, 2.4, 1712],
      // both banks of the reach up-river of the market, under the end camera
      [5.5, -3.5, 2.0, 1712],
      ...RIVER.slice(34, 38).map(([x, z]) => [x, z, 2.2, 1712] as [number, number, number, number]),
    ],
    paddies: [1100, 1200],
    sites: [
      [UTHAI_KAO[0], UTHAI_KAO[1], 3.0],
      [LICK[0], LICK[1], 2.8],
      [HILL[0], HILL[1], 1.0],
      [PAVILION[0], PAVILION[1], 0.6],
      [TEMPLE[0], TEMPLE[1], 1.0],
      [THONGDI_HOME[0], THONGDI_HOME[1] + 0.4, 0.9],
      [COVER_AT[0] - 6, COVER_AT[1], 2.0],
    ],
    footprints: [
      ...STALLS.map(([x, z], j) => ({fp: {rect: [x, z, 0.5, 0.4] as [number, number, number, number]}, from: 1833, label: `market stall ${j}`})),
      ...VILLAGE_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 0.8, 0.8] as [number, number, number, number]}, from: 1731, label: `village house ${j}`})),
      ...OLD_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 0.8, 0.8] as [number, number, number, number]}, from: 1256, to: 1840, label: `old-town house ${j}`})),
    ],
    openGround: [
      // the forest of Huai Kha Khaeng and the old town's fields along the west edge
      {x0: -34, x1: -19, z0: -38, z1: 43},
      // the hill and its temple
      {x0: -17.8, x1: -11.2, z0: 2.6, z1: 9.0},
      // the raft-house waterfront: the market bank and Wat Uposatharam's bank stay low and open
      {x0: -4.4, x1: 22, z0: -8.6, z1: 4.6},
    ],
    urban: {from: 1945, rate: 3.0},
    // the whole tile: outside the box the engine gives paddies urban = Infinity and ramp() a NaN colour (white squares)
    urbanBox: {x0: -34, x1: 42, z0: -38, z1: 43},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(THA_CHANG, 0.45, 1840),
      ...segs(SI_UTHAI, 0.5, 1880, 0.5),
      ...segs(R_WEST_333, 0.6, 1925, 0.4),
      ...segs(R_SOUTH, 0.55, 1930, 0.4),
      ...segs(R_WEST, 0.6, 1940, 0.4),
      ...segs(R_NORTH, 0.6, 1945, 0.4),
      ...segs(R_NORTH2, 0.5, 1955, 0.4),
      ...segs(R_EAST, 0.55, 1950, 0.4),
      ...segs(R_SE, 0.55, 1955, 0.4),
      ...segs(R_S, 0.5, 1962, 0.4),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1712, 2026],
    // the engine's lanterns and fireworks would fill the lens of the close end shot (check_render's luma step): none here.
    // Its Finale draws only for the three named modes.
    finale: 'none' as never,
    life: {
      buffalo: [
        {x: 22, z: -24, r: 3, count: 4, from: 1100, to: 1980},
        {x: -12, z: 38, r: 3, count: 4, from: 1100, to: 2026},
        {x: 26, z: 32, r: 3, count: 3, from: 1100, to: 1990},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: UthaiThaniLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_uthaithani.wav',
  sky: {
    top: [
      [1240, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1240, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1240, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  // and the dim mid-cycle frames of the market and the visit get the same fill, eased off over the grow beat
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1930) / 60))),
  gloom: () => 0,
};
void HKK;
