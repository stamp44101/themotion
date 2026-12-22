import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {TakLandmarks} from './Landmarks';
import {ACTORS, BAN_CHIN_HOUSES, YARD} from './actors';
import {
  BAN_CHIN, COVER_AT, DAM, DUEL_AT, FEST_BANK, LANDING, MAE_TO, MAE_TO_W, MARCH, MOVE_BANK, NONG_LUANG, OLD_TOWN, PING, PING_UP,
  PING_W, POWER, R1, R104, R1107, R12, R1400, RIVERSIDE, SHRINE, SUSPENSION, THA_RUEA, TILE,
} from './places';
import {STORY} from './timeline';

// World origin = the Taksin shrine in บ้านระแหง (places.ts), 100 m/unit, +x east, +z south, the town, the Ping and the roads
// at true scale and place. The engine's `city` is the old town of บ้านระแหง on the east bank (no wall, no moat): its ground
// clears and its houses go up in the raheng beat, the town spreads in the teak and grow beats. The Bhumibol dam is the far
// place at the north-west corner, where the Ping comes in (rivers[1] above it, rivers[0] below it: no generic boat passes the
// wall). The horseman, the duel, the march, the rafts, the dam, the footbridge and the lamps are in Landmarks.tsx.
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
const NONG_C: P = [-3.2, -11.0];

export const TAK: CityConfig = {
  id: 'tak',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ตาก', sub: 'เมืองพระเจ้าตาก ริมแม่น้ำปิง'},
    finale: {kicker: 'ราว พ.ศ. 1800 – 2569', title: 'ตาก', sub: 'ภูมิพลเขื่อนใหญ่ พระเจ้าตากเกรียงไกร'},
    // every span before the dam's opening is shown with ราว: none of those years is held or sourced to the year
    approxBefore: 1964,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // [x, z, height, radius]: the hills the Ping comes out of at the north-west corner; the dam is built between the first two
    peaks: [
      [-24, -36.5, 6, 4],
      [-37.5, -18.5, 5.5, 3.6],
      [-31, -39, 7, 4],
    ],
    rivers: [
      {path: PING, width: PING_W},
      {path: PING_UP, width: PING_W},
      {path: MAE_TO, width: MAE_TO_W},
    ],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 5.6,
      hz: 14,
      outline: OLD_TOWN,
      // no wall: these years only clear the town's ground, inside the raheng beat (the counter runs 1809-1824 there)
      moat: [1810.3, 1810.4],
      wall: [1810.3, 1810.4],
      gates: [1810.3, 1810.4],
      groundFrom: 1810.2,
    },
    gates: [],
    houses: {
      built: [1810, 150],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1966, 45],
      keepOut: [
        [SHRINE[0], SHRINE[1], 1.1],
        [FEST_BANK[0] + 1.2, FEST_BANK[1] - 1.2, 1.4],
        [FEST_BANK[0] + 2.0, FEST_BANK[1] + 2.0, 1.4],
        [BAN_CHIN[0] + 0.85, BAN_CHIN[1] + 0.2, 1.2],
        [BAN_CHIN[0] + 0.85, BAN_CHIN[1] + 1.8, 1.0],
        [YARD[0], YARD[1], 0.9],
        [MOVE_BANK[0] + 2.6, MOVE_BANK[1], 1.6],
        [SUSPENSION[1][0] + 0.6, SUSPENSION[1][1], 0.9],
      ],
    },
    villages: {
      centers: [[24, -28], [22, 14], [-22, 12], [-24, 32], [16, 34], [-20, -6], [26, 0]],
      built: [1100, 10],
    },
    forestCity: 1810.2,
    clearings: [
      // the cover's field under the horseman, and the duel's plain (open from the start)
      [COVER_AT[0] + 5, COVER_AT[1] - 0.5, 11, -1e9],
      [DUEL_AT[0], DUEL_AT[1], 5, -1e9],
      [DUEL_AT[0] + 7, DUEL_AT[1], 4, -1e9],
      [DUEL_AT[0] - 8, DUEL_AT[1], 4, -1e9],
      // the cart track down the east bank the march takes
      ...alongPath(MARCH, 1.0, 1.7, -1e9),
      // Nong Luang's shore
      [NONG_C[0], NONG_C[1], 5.6, -1e9],
      // the landing where the families come ashore at บ้านระแหง (inside the raheng beat)
      [MOVE_BANK[0] + 1.5, MOVE_BANK[1], 3.0, 1810],
      // the landing and Trok Ban Chin (teak beat)
      [LANDING[0] + 0.6, LANDING[1], 1.4, 1858],
      [YARD[0], YARD[1], 1.4, 1858],
      [BAN_CHIN[0] + 0.85, BAN_CHIN[1] + 0.6, 2.6, 1862],
      // the dam's floor and the reservoir basin (dam beat), the switchyard and the power line (the opening)
      [DAM[0] + 0.6, DAM[1] + 0.6, 4.4, 1958.2],
      [-34.5, -32.5, 3.4, 1960.5],
      [-29.5, -33.5, 2.4, 1960.5],
      [-35.5, -37.5, 2.2, 1960.5],
      [-36.4, -26.5, 2.2, 1960.5],
      [-32.0, -29.5, 2.4, 1960.5],
      ...alongPath(POWER, 1.2, 0.8, 1964.05),
      // the shrine (2490, grow beat) and the festival bank (krathong beat)
      [SHRINE[0], SHRINE[1], 1.6, 1946.2],
      [FEST_BANK[0] + 0.6, FEST_BANK[1], 3.0, 1966],
    ],
    paddies: [1100, 1200],
    sites: [
      [DAM[0], DAM[1], 6.2],
      [SHRINE[0], SHRINE[1], 1.1],
      [FEST_BANK[0] + 1.4, FEST_BANK[1] + 0.2, 1.4],
      [YARD[0], YARD[1], 0.8],
      [NONG_C[0], NONG_C[1], 5.4],
    ],
    footprints: [
      ...BAN_CHIN_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 0.8, 0.8] as [number, number, number, number]}, from: 1866, label: `Ban Chin house ${j}`})),
    ],
    openGround: [
      // the dam's valley (the real dam stands in the hills of อ.สามเงา, 41 km from any town) and the forest north of town
      {x0: -40, x1: -14, z0: -42, z1: -14},
      // Nong Luang and its park
      {x0: -8.5, x1: 2.5, z0: -17.5, z1: -4.6},
      // the shrine's square and the festival bank
      {x0: -2, x1: 3, z0: -2.6, z1: 8},
    ],
    urban: {from: 1925, rate: 2.2},
    // the whole tile: outside the box the engine gives paddies urban = Infinity and ramp() a NaN colour (white squares);
    // the steeper rate keeps the town compact instead
    urbanBox: {x0: -40, x1: 32, z0: -42, z1: 42},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(THA_RUEA, 0.5, 1880),
      ...segs(RIVERSIDE, 0.55, 1900, 0.3),
      ...segs(R104, 0.6, 1940),
      ...segs(R1, 0.8, 1945, 0.2),
      ...segs(R1107, 0.6, 1950, 0.2),
      ...segs(R12, 0.7, 1952, 0.2),
      ...segs(R1400, 0.7, 1970, 0.2),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1810, 2026],
    finale: 'loykrathong',
    krathongPonds: [[NONG_C[0], NONG_C[1], 2.6]],
    life: {
      buffalo: [
        {x: 22, z: -24, r: 3, count: 4, from: 1100, to: 1960},
        {x: -24, z: 16, r: 3, count: 4, from: 1100, to: 2026},
        {x: 20, z: 30, r: 3, count: 3, from: 1100, to: 1950},
      ],
      people: [{x: YARD[0] + 0.4, z: YARD[1] - 1.0, r: 0.7, count: 5, from: 1860, to: 1950}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: TakLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_tak.wav',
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
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1790) / 80))),
  gloom: () => 0,
};
void NONG_LUANG;
