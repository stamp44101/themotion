import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {NonthaburiLandmarks} from './Landmarks';
import {ACTORS, BEDS, CANDLE_JARS, JARS, KILN_AT, MON_HOUSES, NARAI_HOUSES, TK_HOUSES, TK_STALLS} from './actors';
import {
  BKK_ROAD, CHAENG, CHAIYAPHRUEK, CHAO, CHAO_W, CHEDI, FORT, GOV, KILNS, LAT_KRET, MUSEUM, NAKHON_IN, NARAI_TOWN, NEW_HALL, NGAM,
  OM, OM_W, ORCHARD, PURPLE, PAK_KRET, PIBUN, PIER, PNK_STATION, R302, RATCHAPHRUEK, TALAT_KHWAN, TILE, TIWANON, TOWN, TOWN_ST, WAT_CHALOEM,
} from './places';
import {STORY} from './timeline';

// World origin = the old provincial hall at ท่าน้ำนนท์ (places.ts), 200 m/unit, +x east, +z south; the Chao Phraya, คลองอ้อม,
// Lat Kret, the roads and the Purple Line at true scale and place. The engine's `city` is the town round the pier and the old
// hall on the east bank (no wall, no moat): its ground clears and its houses go up as the hall comes. The cover jar, the market
// of 2092, the shortcut's land plug, Narai's town and fort, Lat Kret's water, the Mon potters and the chedi, the orchards, the
// hall, the bridges' lamps, the Purple Line and the government complex are in Landmarks.tsx. The delta is flat: no peaks.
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
const VILLAGES: P[] = [
  [-14, -9], [-20, 3], [-28, 11], [-30, -9], [-9, 17], [7, -24], [-18, -28], [-3, -22], [8, 19], [15, -30], [20, 2], [-34, 21],
  [-26, -36], [12, -42], [26, -16], [28, 20],
];
const segDist = (p: P, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz);
};
const pathDist = (p: P, pts: P[]) => Math.min(...pts.slice(1).map((b, i) => segDist(p, pts[i], b)));
/** the delta: rice open from the start away from the water; the orchards and the trees kept in belts along the Chao Phraya,
 *  คลองอ้อม and Lat Kret and in clumps round the villages (the สวน of Nonthaburi are on the river levees) */
const RICE_PLAIN: [number, number, number, number][] = [];
for (let z = TILE.z0 + 3; z < TILE.z1; z += 5.0)
  for (let x = TILE.x0 + 3; x < TILE.x1; x += 5.0) {
    const p: P = [x, z];
    const wet = Math.min(pathDist(p, CHAO), pathDist(p, OM), pathDist(p, LAT_KRET));
    if (wet < 4.2 || VILLAGES.some((v) => Math.hypot(v[0] - x, v[1] - z) < 3.0)) continue;
    RICE_PLAIN.push([x, z, 3.4, -1e9]);
  }
const xs = TOWN.map((p) => p[0]);
const zs = TOWN.map((p) => p[1]);
const disc = (p: P, r: number) => ({disc: [p[0], p[1], r] as [number, number, number]});

/**
 * "ราว" on the counter. Three years are sourced exactly and held: 2092 (บ้านตลาดขวัญ raised to เมืองนนทบุรี), 2471 (the
 * hall moves to ท่าน้ำนนท์) and 2559 (the Purple Line opens), and the counter lands on today. Every span between them is
 * approximate or disputed: the shortcut, Narai's move, Lat Kret, the Mon waves, the durian era and the growth years. The
 * engine marks "ราว" only *before* one year (`approxBefore`), so the story's `yearAt` remembers the last year it gave and
 * `approxBefore` is a getter that reads it (the Overlay calls `story.yearAt(t)` and then compares `Y < story.approxBefore`
 * in the same synchronous render). The exact years read without "ราว", every other year reads "ราว".
 */
let lastY = 0;
const exactYear = (Y: number) =>
  (Y >= 1548.99 && Y < 1549.6) || (Y >= 1927.99 && Y < 1928.6) || (Y >= 2015.99 && Y < 2016.6) || Y >= 2025.55;
const yearAtTracked = (t: number) => (lastY = STORY.yearAt(t));

export const NONTHABURI: CityConfig = {
  id: 'nonthaburi',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: yearAtTracked,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'นนทบุรี', sub: 'เมืองสวนริมเจ้าพระยา ถิ่นมอญเกาะเกร็ด'},
    finale: {kicker: 'พ.ศ. 2092 – 2569', title: 'นนทบุรี', sub: 'เกาะเกร็ด ทุเรียนนนท์ ริมเจ้าพระยา'},
    get approxBefore() {
      return exactYear(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [],
    rivers: [
      {path: CHAO, width: CHAO_W},
      {path: OM, width: OM_W},
    ],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: (Math.max(...xs) - Math.min(...xs)) / 2,
      hz: (Math.max(...zs) - Math.min(...zs)) / 2,
      outline: TOWN,
      // no wall: these years only clear the town's ground, in the durian beat (the counter runs 1877-1927 there)
      moat: [1905.3, 1905.4],
      wall: [1905.3, 1905.4],
      gates: [1905.3, 1905.4],
      groundFrom: 1905.2,
    },
    gates: [],
    houses: {
      built: [1906, 40],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1965, 40],
      keepOut: [
        [MUSEUM[0], MUSEUM[1], 1.5],
        [PIER[0] + 0.6, PIER[1], 0.7],
      ],
    },
    villages: {
      centers: VILLAGES,
      built: [1500, 80],
    },
    forestCity: 1905.2,
    clearings: [
      ...RICE_PLAIN,
      // the ground every beat plays on (open from the start)
      [TALAT_KHWAN[0] + 0.8, TALAT_KHWAN[1], 2.8, -1e9],
      [-5.4, -3.4, 2.8, -1e9],
      [FORT[0], FORT[1], 0.8, -1e9],
      [WAT_CHALOEM[0] - 0.5, WAT_CHALOEM[1] + 0.7, 1.4, -1e9],
      ...alongPath(LAT_KRET, 0.8, 1.6, -1e9),
      [KILNS[0] + 1.0, KILNS[1], 3.6, -1e9],
      [CHEDI[0] - 0.6, CHEDI[1] + 0.3, 1.8, -1e9],
      [ORCHARD[0], ORCHARD[1], 3.2, -1e9],
      [ORCHARD[0] + 4.4, ORCHARD[1] - 1.8, 2.4, -1e9],
      [ORCHARD[0] - 2.4, ORCHARD[1] - 4.6, 2.4, -1e9],
      [ORCHARD[0] + 1.6, ORCHARD[1] + 3.6, 2.4, -1e9],
      [ORCHARD[0] - 5.6, ORCHARD[1] + 1.4, 2.4, -1e9],
      [MUSEUM[0], MUSEUM[1], 3.4, -1e9],
      // the west bank between the hall beat's low camera and the pier (az -78..-100)
      [MUSEUM[0] - 3.6, MUSEUM[1] + 0.2, 2.0, 1900],
      [MUSEUM[0] - 6.4, MUSEUM[1] + 0.6, 2.2, 1900],
      [PAK_KRET[0], PAK_KRET[1] + 1.0, 2.4, 1880],
      [PNK_STATION[0], PNK_STATION[1], 2.4, 1980],
      [NEW_HALL[0], NEW_HALL[1], 1.8, 1985],
      [GOV[0], GOV[1], 3.6, 2000],
      // the Purple Line's corridor: clear of trees once the viaduct goes up
      ...alongPath(PURPLE, 1.0, 0.9, 2008),
    ],
    // the rice of the delta: there from the start
    paddies: [1400, 1500],
    sites: [
      [CHEDI[0], CHEDI[1], 0.9],
      [CHEDI[0] - 1.3, CHEDI[1] + 0.5, 0.9],
      [MUSEUM[0], MUSEUM[1], 1.05],
      [WAT_CHALOEM[0] - 0.5, WAT_CHALOEM[1] + 0.7, 1.2],
      [FORT[0], FORT[1], 0.6],
      [PNK_STATION[0], PNK_STATION[1], 0.45],
      [GOV[0], GOV[1], 3.2],
      [NEW_HALL[0], NEW_HALL[1], 0.85],
      ...KILN_AT.map(([x, z]) => [x, z, 0.45] as [number, number, number]),
    ],
    footprints: [
      ...TK_HOUSES.map((p, j) => ({fp: disc(p, 0.45), from: 1549, to: 1970, label: `Talat Khwan house ${j}`})),
      ...TK_STALLS.map((p, j) => ({fp: disc(p, 0.3), from: 1549, to: 1700, label: `Talat Khwan stall ${j}`})),
      ...NARAI_HOUSES.map((p, j) => ({fp: disc(p, 0.42), from: 1661, to: 1960, label: `Narai house ${j}`})),
      ...NARAI_TOWN.map((a, i) => ({
        fp: {band: [a, NARAI_TOWN[(i + 1) % NARAI_TOWN.length], 0.2] as [[number, number], [number, number], number]},
        from: 1661,
        to: 1790,
        label: `Narai wall ${i}`,
      })),
      ...MON_HOUSES.map((p, j) => ({fp: disc(p, 0.42), from: 1775, label: `Mon house ${j}`})),
      ...JARS.map((p, j) => ({fp: disc(p, 0.12), from: 1775, label: `jar ${j}`})),
      ...BEDS.map((b, j) => ({
        fp: {
          band: [
            [b.x - Math.sin(b.rot) * (b.len / 2), b.z - Math.cos(b.rot) * (b.len / 2)],
            [b.x + Math.sin(b.rot) * (b.len / 2), b.z + Math.cos(b.rot) * (b.len / 2)],
            0.45,
          ] as [[number, number], [number, number], number],
        },
        to: 2009,
        label: `orchard bed ${j}`,
      })),
      ...CANDLE_JARS.map((p, j) => ({fp: disc(p, 0.12), from: 2017, label: `candle jar ${j}`})),
    ],
    openGround: [
      // Lat Kret's water and banks (drawn in Landmarks.tsx from the kret beat on)
      {x0: -2.6, x1: 0.7, z0: -40.6, z1: -31.4},
      // the pier and the lawn before the old hall
      {x0: -0.6, x1: 1.7, z0: -1.0, z1: 1.3},
      // the chedi's point on Ko Kret
      {x0: -3.6, x1: -1.2, z0: -39.6, z1: -37.6},
      // the whole of Ko Kret inside the river's loop: the island is still a Mon village of potters, never a block of towers
      {x0: -13.4, x1: -0.6, z0: -41.8, z1: -32.6},
    ],
    urban: {from: 1955, rate: 0.9},
    // the city spreads over the orchards from the pier and the roads; Ko Kret stays a village (see openGround and sites)
    urbanBox: {x0: -30, x1: 36, z0: -48, z1: 28},
    sprawl: {height: 0.75, tall: 0.12},
    highRise: 1990,
    towers: [
      // the condominiums along Rattanathibet and Tiwanon round the Phra Nang Klao bridge and แคราย
      {x0: -5, x1: 8, z0: -18, z1: -12, extra: 6},
      {x0: 10, x1: 18, z0: -12, z1: -6, extra: 5},
      {x0: 2, x1: 8, z0: -4, z1: 4, extra: 3},
    ],
    roads: [
      ...segs(TOWN_ST, 0.5, 1925, 0.4),
      ...segs(PIBUN, 0.6, 1942, 0.4),
      ...segs(BKK_ROAD, 0.7, 1950, 0.4),
      ...segs(TIWANON, 0.7, 1955, 0.4),
      ...segs(NGAM, 0.75, 1960, 0.4),
      ...segs(CHAENG, 0.75, 1965, 0.4),
      ...segs(R302, 0.8, 1985, 0),
      ...segs(RATCHAPHRUEK, 0.75, 1998, 0.3),
      ...segs(NAKHON_IN, 0.75, 2002, 0),
      ...segs(CHAIYAPHRUEK, 0.75, 2006, 0),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1641, 2026],
    finale: 'lanterns',
    life: {
      houseboats: [{river: 1, count: 4, from: 1700, to: 1990}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: NonthaburiLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_nonthaburi.wav',
  sky: {
    top: [
      [1540, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1540, '#e6e6c8'],
      [1900, '#e8ecd2'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1540, '#6f9a4c'], ...GROUND],
  },
  ambient: (Y) => 0.22 * (1 - Math.min(1, Math.max(0, (Y - 1800) / 80))),
  gloom: () => 0,
};
void OM_W;
