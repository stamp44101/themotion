import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {YalaLandmarks} from './Landmarks';
import {ACTORS} from './actors';
import {
  BETONG_HILLS, CAVE, CAVE_HILL, KWAN_PARK, LANDING, MINE, MOSQUE, OLD_HOUSES, OLD_MOSQUE, OLD_TOWN_C, PILGRIM_PATH, RADIALS, RAIL,
  RAIL_BRIDGE, RINGS, RIVER, RIVER_W, SKYWALK, STATION, TILE, dirOf, ringPts,
} from './places';
import {STORY} from './timeline';

// World origin = ศาลหลักเมืองยะลา (places.ts), 100 m/unit, +x east, +z south; the Pattani, the railway, the station, the
// mosque and the ring-and-radial streets at true place. The engine's `city` is the spider-web town round the pillar (no wall,
// no moat): its ground clears and its houses go up in the grow beat, while the three rings and eight radials are laid there
// centre-first. The first town (Malay stilt houses on the north bank), the cave temple, the tin workings, the railway (hand-drawn:
// the real line runs NW-SE on a diagonal), the mosque, the skywalk and the lit web are in Landmarks.tsx.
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
/** the town round the pillar: a disc a little wider than the outer ring */
const TOWN: P[] = Array.from({length: 18}, (_, i) => {
  const a = (i / 18) * Math.PI * 2;
  return [Math.sin(a) * 5.0, -Math.cos(a) * 4.8] as P;
});
// the rail bed's pieces: up to 1.6 short of the bridge, the bridge span itself (skipped), and on from 1.6 past it
const BED_U = (d: number): P => {
  const [a, b] = RAIL;
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [a[0] + ((b[0] - a[0]) * d) / L, a[1] + ((b[1] - a[1]) * d) / L];
};
const BRIDGE_D = Math.hypot(RAIL_BRIDGE[0] - RAIL[0][0], RAIL_BRIDGE[1] - RAIL[0][1]);
const RAIL_BED: P[] = [RAIL[0], BED_U(BRIDGE_D - 1.6), BED_U(BRIDGE_D + 1.6), RAIL[1], RAIL[2]];
const rect = (x: number, z: number, w: number, d: number) => ({rect: [x, z, w, d] as [number, number, number, number]});

// The counter shows ราว everywhere except on the two held spans (Yala station's opening, 2462, and the landing on 2569): the
// overlay reads yearAt(t) and then approxBefore, so the getter follows the year it was last asked for.
let lastY = 0;
const yearAt = (t: number) => {
  lastY = STORY.yearAt(t);
  return lastY;
};
const held = (Y: number) => (Y >= 1919 && Y <= 1919.46) || Y >= 2025.5;

export const YALA: CityConfig = {
  id: 'yala',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ยะลา', sub: 'เมืองผังใยแมงมุม ริมแม่น้ำปัตตานี'},
    finale: {kicker: 'ราว พ.ศ. 1300 – 2569', title: 'ยะลา', sub: 'ใต้สุดสยาม เมืองงามชายแดน'},
    get approxBefore() {
      return held(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // [x, z, height, radius]: the cave temple's limestone crag at the west edge (its rock faces are Landmarks.tsx), the
    // hills of Betong along the south edge, the low tin hills in the east
    peaks: [
      [CAVE_HILL[0] - 0.4, CAVE_HILL[1] + 0.2, 2.6, 3.0],
      ...BETONG_HILLS,
      [29.5, 13.5, 3.6, 3.0],
      [31.0, 6.0, 3.2, 2.6],
    ],
    rivers: [{path: RIVER, width: RIVER_W}],
    rail: undefined,
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 5.0,
      hz: 4.8,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the grow beat (the counter runs 1920-1957 there)
      moat: [1920.6, 1920.7],
      wall: [1920.6, 1920.7],
      gates: [1920.6, 1920.7],
      groundFrom: 1920.5,
    },
    gates: [],
    houses: {
      built: [1921, 32],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1976, 40],
      keepOut: [
        [0, 0, 0.9],
        [KWAN_PARK[0], KWAN_PARK[1], 2.0],
      ],
    },
    villages: {
      centers: [[-8, 14], [10, 22], [20, -2], [-26, -16], [4, -10], [-18, 24]],
      built: [1806, 10],
    },
    forestCity: 1920.5,
    clearings: [
      // the pilgrims' path and the cave's foot (open from the start)
      ...alongPath(PILGRIM_PATH, 0.8, 1.0, -1e9),
      [CAVE[0] + 0.8, CAVE[1], 2.0, -1e9],
      // the meadow between the path and the river's reach, so the camera looks across open ground at the pilgrims
      [-27.4, 15.6, 2.8, -1e9],
      [-27.6, 12.4, 2.0, -1e9],
      [-25.2, 17.4, 2.0, -1e9],
      // the open south bank opposite the landing, the camera's side of the river in the mueang beat
      ...alongPath([[-25.5, 2.2], [-21.5, 4.6], [-17.5, 5.8], [-13.6, 4.2]], 1.0, 1.7, -1e9),
      // the first town on the north bank and its landing (mueang beat)
      [OLD_TOWN_C[0], OLD_TOWN_C[1], 4.2, 1806],
      [LANDING[0], LANDING[1] - 0.4, 1.2, 1806],
      // the tin workings (tin beat)
      [MINE[0] - 0.8, MINE[1] - 0.6, 3.6, 1861],
      // the line's survey cut and the station ground: trees take 2 years to fade, so the cut is made late in the tin beat
      // (a year the counter shows, 2436) and is open when the track is laid on 2462
      ...alongPath(RAIL, 0.8, 1.7, 1893),
      [STATION[0], STATION[1], 2.8, 1893],
      [STATION[0] - 2.0, STATION[1] + 2.6, 2.4, 1893],
      // the mosque's compound (mosque beat), the skywalk's crown (skywalk beat), the park (grow beat)
      [MOSQUE[0], MOSQUE[1] + 1.0, 3.4, 1975.2],
      [SKYWALK[0], SKYWALK[1], 1.6, 2015],
      [KWAN_PARK[0], KWAN_PARK[1], 2.2, 1950],
    ],
    paddies: [1806, 1900],
    sites: [
      [0, 0, 0.45],
      [STATION[0], STATION[1], 1.8],
      [MOSQUE[0], MOSQUE[1] + 0.8, 3.4],
      [CAVE[0], CAVE[1], 2.0],
      [CAVE_HILL[0], CAVE_HILL[1], 3.6],
      [SKYWALK[0], SKYWALK[1], 1.8],
      [MINE[0] - 0.8, MINE[1] - 0.6, 3.4],
      [OLD_MOSQUE[0], OLD_MOSQUE[1], 1.1],
    ],
    footprints: [
      // the line's bed, cut where the girder bridge spans the Pattani (the bridge is on water by design)
      ...RAIL_BED.slice(1).map((b, i) => ({fp: {band: [RAIL_BED[i], b, 1.0] as [P, P, number]}, from: 1919, label: `railway ${i}`})).filter((_, i) => i !== 1),
      ...OLD_HOUSES.map(([x, z], j) => ({fp: rect(x, z, 1.0, 1.2), from: 1806, label: `stilt house ${j}`})),
    ],
    openGround: [
      // the cave temple's pocket at the west edge (the real cave is 6.5 km W, across open fields)
      {x0: -40, x1: -27, z0: 4, z1: 19},
      // the hills of Betong along the south edge (88 km SSW in reality) and the open land before them
      {x0: -40, x1: -8, z0: 24, z1: 38},
      // the tin hills in the east
      {x0: 21, x1: 34, z0: 5, z1: 18},
      // Suan Khwan Mueang
      {x0: KWAN_PARK[0] - 1.6, x1: KWAN_PARK[0] + 1.6, z0: KWAN_PARK[1] - 1.4, z1: KWAN_PARK[1] + 1.4},
    ],
    urban: {from: 1930, rate: 1.9},
    // the whole tile: outside the box the engine gives paddies urban = Infinity and ramp() a NaN colour (white squares)
    // the town spreads north, east and west; the south stays forest toward Betong (SouthForest in Landmarks.tsx)
    urbanBox: {x0: -40, x1: 34, z0: -40, z1: 18},
    // a low provincial town: no towers
    sprawl: {height: 0.55, tall: 0.05},
    highRise: 1e9,
    towers: [],
    roads: [
      // the old track from the first town east to the river crossing and on toward where the centre will be
      ...segs([[-19.8, -2.8], [-16.5, -1.4], [-11.5, 0]], 0.4, 1880, 0.5),
      // the web: the inner ring round the pillar first, then the eight radials, then the second and third rings
      ...segs(ringPts(RINGS[0], 12), 0.3, 1921),
      ...RADIALS.map(([deg, len], i) => {
        const d = dirOf(deg);
        return {from: [d[0] * RINGS[0], d[1] * RINGS[0]] as P, to: [d[0] * len, d[1] * len] as P, width: 0.45, year: 1922 + i * 0.6};
      }),
      ...segs(ringPts(RINGS[1], 20), 0.35, 1930),
      ...segs(ringPts(RINGS[2], 28), 0.4, 1940),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1806, 2026],
    // no engine finale: the lit web is the finale (fireworks or lanterns under bloom over the glowing lines are a luma-step risk
    // and land in the lens); a mode the engine does not know draws nothing
    finale: 'none' as unknown as CityConfig['layout']['finale'],
    life: {
      buffalo: [
        {x: -8, z: 16, r: 3, count: 4, from: 1806, to: 1990},
        {x: 12, z: 24, r: 3, count: 3, from: 1806, to: 2026},
        {x: 20, z: -4, r: 2.5, count: 3, from: 1806, to: 1950},
      ],
      people: [{x: OLD_TOWN_C[0] + 1.0, z: OLD_TOWN_C[1] + 0.6, r: 1.2, count: 5, from: 1820, to: 2026}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: YalaLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_yala.wav',
  sky: {
    top: [
      [740, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [740, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[740, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1800) / 130))),
  gloom: () => 0,
};
