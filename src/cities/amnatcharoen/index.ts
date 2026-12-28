import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {AmnatCharoenLandmarks} from './Landmarks';
import {ACTORS, BAN_KHO_HOUSES} from './actors';
import {
  BAN_KHO, BUDDHA, COVER_AT, HILL, HILL_H, HILL_R, MEKONG, MEKONG_W, NONG_MEK_C, OFFICE, OLD_TOWN, R202E, R202W, R212, SANDSTONE,
  SETTLE_ROUTE, SQUARE, STREAM, STREAM_W, TILE,
} from './places';
import {HOLDS, STORY} from './timeline';

// World origin = the city pillar of อำนาจเจริญ on ถนนชยางกูร (places.ts), 100 m/unit, +x east, +z south; the town, the roads,
// the streams and Dan Phra Bat at true scale and place. The engine's `city` is บ้านบุ่ง (no wall, no moat): its ground clears
// and its houses go up from the bung beat and through the grow beat. Far places: บ้านค้อ at the south edge (the settle and
// amnat beats) and the Mekong across the NE corner (rivers[0], which carries the generic boats). The giant, the sandstone
// images, the carts, the governor's procession, the office, the statue, the flags and the candles are in Landmarks.tsx.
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

// The counter reads ราว on every year without a sourced exact date, and exact on the held years and on today. The engine has
// only `approxBefore`: the Overlay calls yearAt(t) and then reads approxBefore in the same render, so yearAt remembers the
// last year and approxBefore is a getter: -1e9 (exact) during a hold or the landing, 1e9 (ราว) everywhere else.
let lastY = 0;
const yearAt = (t: number) => (lastY = STORY.yearAt(t));
const exact = (Y: number) => Y >= 2025.55 || HOLDS.some((h) => Y >= h - 1e-6 && Y <= h + 0.46);

export const AMNATCHAROEN: CityConfig = {
  id: 'amnatcharoen',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'อำนาจเจริญ', sub: 'พระมงคลมิ่งเมือง พระใหญ่คู่เมือง'},
    finale: {kicker: 'ราว พ.ศ. 1200 – 2569', title: 'อำนาจเจริญ', sub: 'พระมงคลมิ่งเมือง แหล่งรุ่งเรืองเจ็ดลุ่มน้ำ'},
    get approxBefore() {
      return exact(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // [x, z, height, radius]: Dan Phra Bat, a low laterite rise (drawn ~6x its height so it reads)
    peaks: [[HILL[0], HILL[1], HILL_H, HILL_R]],
    rivers: [
      {path: MEKONG, width: MEKONG_W},
      {path: STREAM, width: STREAM_W},
    ],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 7.5,
      hz: 14.5,
      outline: OLD_TOWN,
      // no wall: these years only clear the town's ground, inside the bung beat (the counter runs 1900-1917 there)
      moat: [1900.3, 1900.4],
      wall: [1900.3, 1900.4],
      gates: [1900.3, 1900.4],
      groundFrom: 1900.2,
    },
    gates: [],
    houses: {
      built: [1900.5, 60],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1966, 45],
      keepOut: [
        [OFFICE[0], OFFICE[1], 1.4],
        [SQUARE[0], SQUARE[1] - 0.5, 2.6],
        [NONG_MEK_C[0], NONG_MEK_C[1], 2.2],
      ],
    },
    villages: {
      // rice villages over the plain, up inside the settle beat (the counter runs 1844-1854 there)
      centers: [[-20, -20], [-22, 18], [20, -14], [-14, -36], [24, 24], [-26, 0], [16, 2]],
      built: [1845, 8],
    },
    forestCity: 1900.2,
    clearings: [
      // the cover's paddy under the giant (open from the start)
      [COVER_AT[0], COVER_AT[1], 12, -1e9],
      // Dan Phra Bat's crown (the carvers' beat) and the pilgrims' path up its south-east side
      [HILL[0], HILL[1], 2.8, 640],
      [HILL[0] + 2.4, HILL[1] + 2.0, 2.0, 640],
      [SANDSTONE[0][0] + 2.6, SANDSTONE[0][1] + 2.8, 1.2, 640],
      // the cart track along the south edge and บ้านค้อ (settle beat)
      ...alongPath(SETTLE_ROUTE, 1.0, 1.4, 1844),
      [BAN_KHO[0], BAN_KHO[1], 4.0, 1844],
      // the office and its square (bung beat)
      [OFFICE[0], OFFICE[1], 1.8, 1900.3],
      [SQUARE[0], SQUARE[1] - 0.5, 2.8, 1900.3],
    ],
    paddies: [1845, 1853],
    sites: [
      [BUDDHA[0], BUDDHA[1], 2.4],
      [BAN_KHO[0], BAN_KHO[1], 3.4],
      [OFFICE[0], OFFICE[1], 1.3],
      [SQUARE[0], SQUARE[1] - 0.5, 2.6],
      [NONG_MEK_C[0], NONG_MEK_C[1], 2.0],
    ],
    footprints: BAN_KHO_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 0.9, 0.9] as [number, number, number, number]}, from: 1849, label: `Ban Kho house ${j}`})),
    openGround: [
      // the statue's park on Dan Phra Bat
      {x0: -7, x1: 3.5, z0: -30, z1: -20.5},
      // the office's square and Nong Mek park
      {x0: -5.5, x1: 0.8, z0: 0, z1: 6.5},
      {x0: 1.0, x1: 5.2, z0: 8.6, z1: 12.8},
    ],
    urban: {from: 1925, rate: 2.0},
    // the town along ถนนชยางกูร only: บ้านค้อ (south edge) and the Mekong corner stay rural
    urbanBox: {x0: -18, x1: 22, z0: -40, z1: 23},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [...segs(R212, 0.7, 1900, 0.1), ...segs(R202W, 0.6, 1950, 0.2), ...segs(R202E, 0.6, 1950, 0.2)],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1845, 2026],
    // the engine's lanterns and fireworks rise over the origin, in the lens of the close end shot on the statue: off (the
    // finale is the lit statue over the town lights)
    finale: 'none' as unknown as 'lanterns',
    life: {
      buffalo: [
        {x: -18, z: -16, r: 3, count: 4, from: 1845, to: 2026},
        {x: 18, z: -18, r: 3, count: 4, from: 1845, to: 2000},
        {x: -20, z: 20, r: 3, count: 3, from: 1845, to: 2026},
      ],
      people: [{x: 6.4, z: 6.5, r: 0.8, count: 6, from: 1930, to: 2026}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: AmnatCharoenLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_amnatcharoen.wav',
  sky: {
    top: [
      [600, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [600, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[600, '#a6a866'], ...GROUND],
  },
  // a forest-and-paddy opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1880) / 80))),
  gloom: () => 0,
};
