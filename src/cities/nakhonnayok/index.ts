import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {NakhonNayokLandmarks} from './Landmarks';
import {ACTORS, CRMA_BLOCKS, HUTS} from './actors';
import {
  CADET_ROUTE, CALLBACK_AT, COVER_AT, CRMA, DAM, DONG_LAKHON, MARKET, NAYOK_FIELDS, OLD_TOWN, R305, R3049, R33, RIVER, RIVER_W,
  TAKSIN, TILE, TOWN_ST,
} from './places';
import {STORY} from './timeline';

// World origin = ศาลหลักเมืองนครนายก (places.ts), 100 m/unit, +x east, +z south; the town, the Nakhon Nayok river and the
// roads at true scale and place. The engine's `city` is the town on the river's north bank (no wall, no moat): its ground
// clears in the nayok beat and its houses fill through the middle beats (storyline v2: start small). Dong Lakhon, the
// academy and the dam are drawn on the tile's edges on their real bearings (geo.ts). Everything that moves is in actors.ts.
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

// The counter reads ราว everywhere except on the two exact holds (2529, the academy opens; 2569, today). The engine only
// has approxBefore, so the story remembers the last year it gave and approxBefore answers for that year.
const HELD = [1986, 2026];
let lastY = 0;
const yearAt = (t: number) => {
  lastY = STORY.yearAt(t);
  return lastY;
};
const story = {
  captions: STORY.captions,
  eras: STORY.eras,
  yearAt,
  beat: STORY.beat,
  beats: STORY.beats,
  intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'นครนายก', sub: 'เมืองเชิงเขาใหญ่ ริมแม่น้ำนครนายก'},
  finale: {kicker: 'ราว พ.ศ. 1340 – 2569', title: 'นครนายก', sub: 'ภูเขางาม น้ำตกสวย รวยธรรมชาติ'},
  get approxBefore() {
    return HELD.some((h) => lastY >= h - 0.01 && lastY <= h + 0.5) ? -1e9 : 1e9;
  },
  duration: STORY.duration,
};

export const NAKHONNAYOK: CityConfig = {
  id: 'nakhonnayok',
  look: 'shader',
  story,
  layout: {
    tile: TILE,
    // [x, z, height, radius]: the foot of Khao Yai's south face along the north edge, and the hills either side of the
    // dam's valley at the north-east corner (the plain south of them is flat paddy, as it really is)
    peaks: [
      [-34, -47, 6, 6],
      [-22, -48, 7, 6],
      [-8, -48, 7.5, 6],
      [6, -48, 8, 6],
      [16, -46.5, 7, 4.5],
      [44.5, -24, 6, 4.5],
    ],
    rivers: [{path: RIVER, width: RIVER_W}],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 6.5,
      hz: 4,
      outline: OLD_TOWN,
      // no wall: these years only clear the town's ground, inside the nayok beat (the counter runs 1380-1470 there)
      moat: [1400.3, 1400.4],
      wall: [1400.3, 1400.4],
      gates: [1400.3, 1400.4],
      groundFrom: 1400.2,
    },
    gates: [],
    houses: {
      built: [1405, 560],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1955, 45],
      keepOut: [[MARKET[0], MARKET[1], 0.8]],
    },
    villages: {
      centers: [[NAYOK_FIELDS[0] + 3, NAYOK_FIELDS[1] - 4.5], [22, 14], [-6, 30], [20, 32], [26, -2], [-30, -12], [12, -16]],
      built: [1420, 200],
    },
    forestCity: 1400.2,
    clearings: [
      // the cover's plain under the giant elephant (open from the start)
      [COVER_AT[0] - 4, COVER_AT[1] - 1, 9, -1e9],
      // Dong Lakhon's oval and its moat (dvaravati beat)
      [DONG_LAKHON[0], DONG_LAKHON[1], 5.0, 792],
      // the fields the families come back to (nayok beat)
      [NAYOK_FIELDS[0] + 2, NAYOK_FIELDS[1], 5.5, 1382],
      [NAYOK_FIELDS[0] - 8, NAYOK_FIELDS[1], 3.5, 1382],
      // the track along the foot of the hills Phraya Tak's men take (open from the start)
      ...alongPath(TAKSIN, 1.0, 3.0, -1e9),
      // the academy and its road (crma beat)
      [CRMA[0], CRMA[1], 6.2, 1981.2],
      ...alongPath(CADET_ROUTE, 1.0, 2.2, 1981.2),
      // the dam's floor and the reservoir basin (dam beat), the shore where the elephant comes down
      [DAM[0] - 1.5, DAM[1] + 1.5, 5.0, 1997.4],
      [31.0, -38.5, 4.2, 2003.6],
      [35.5, -38.0, 3.2, 2003.6],
      [27.0, -41.0, 2.6, 2003.6],
      [CALLBACK_AT[0] - 1.5, CALLBACK_AT[1] - 1.5, 4.2, 1997.4],
      // the rafting bank below the dam
      [27.0, -18.0, 2.4, 2004.0],
    ],
    paddies: [1384, 1470],
    sites: [
      [DONG_LAKHON[0], DONG_LAKHON[1], 4.6],
      [CRMA[0], CRMA[1] + 0.4, 5.6],
      [DAM[0], DAM[1], 7.5],
      [CALLBACK_AT[0] - 1.5, CALLBACK_AT[1] - 1.5, 3.0],
      [MARKET[0], MARKET[1], 0.8],
    ],
    footprints: [
      ...CRMA_BLOCKS.map((b, j) => ({fp: {rect: [b.x, b.z, b.w, b.l] as [number, number, number, number]}, from: 1981, label: `academy block ${j}`})),
      ...HUTS.map(([x, z], j) => ({fp: {rect: [x, z, 0.9, 0.8] as [number, number, number, number]}, from: 1400, to: 1900, label: `hut ${j}`})),
    ],
    openGround: [
      // Dong Lakhon (an ancient site), the academy's grounds, the dam's valley
      {x0: -32.5, x1: -23.5, z0: 21.5, z1: 29.5},
      {x0: -22, x1: -8, z0: -36, z1: -26},
      {x0: 18, x1: 40, z0: -44, z1: -26},
    ],
    urban: {from: 1950, rate: 2.0},
    // the modern town spreads round the old one, not into the forest below the dam
    urbanBox: {x0: -18, x1: 16, z0: -14, z1: 14},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(TOWN_ST, 0.5, 1880),
      ...segs(R33, 0.8, 1930, 0.1),
      ...segs(R305, 0.7, 1940, 0.2),
      ...segs(R3049, 0.6, 1960, 0.3),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    // generic river boats end before the rafting beat (2548.6+): a cargo barge passed through the rafts below the dam
    boats: [1400, 2004.5],
    finale: 'lanterns',
    // behind the closing subject as the end camera (SE of the dam, looking NW) sees it: over the reservoir and the hills
    finaleAt: [20, -49],
    finaleSpread: 0.45,
    life: {
      buffalo: [
        {x: NAYOK_FIELDS[0] + 4, z: NAYOK_FIELDS[1] + 2, r: 2.5, count: 4, from: 1470, to: 1990},
        {x: -18, z: 14, r: 3, count: 4, from: 1500, to: 2026},
        {x: 18, z: 26, r: 3, count: 3, from: 1500, to: 1990},
      ],
      people: [
        {x: MARKET[0], z: MARKET[1], r: 0.7, count: 8, from: 1900, to: 2026},
        {x: 26.6, z: -18.6, r: 0.8, count: 8, from: 2005, to: 2026},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: NakhonNayokLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_nakhonnayok.wav',
  sky: {
    top: [
      [760, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [760, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[760, '#9fa863'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1400) / 300))),
  gloom: () => 0,
};
