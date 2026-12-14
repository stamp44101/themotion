import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {KamphaengPhetLandmarks} from './Landmarks';
import {ACTORS, CALLBACK_AT, RIVER_HOUSES} from './actors';
import {
  BYPASS_N, BYPASS_S, CARRY, CHAROEN, CHUM_LANDING, COVER_AT, COVER_L, NAKHON_CHUM, OLD_CITY, PHOM_PHET, PING, PING_W, PITS, R1,
  R101, RAJ1, RELIC_LANE, ROYAL_LANDING, SUAN_MAK, SUAN_MAK_W, TILE, WAT_AWAT_YAI, WAT_CHANG_ROP, WAT_PHRA_KAEO, WAT_PHRA_NON,
  WAT_PHRA_THAT, WAT_SI_IRIYABOT,
} from './places';
import {STORY} from './timeline';

// World origin = Wat Phra Kaeo (places.ts), 100 m/unit, +x east, +z south, everything at true scale and place. The engine's
// `city` is the walled city on its real outline (OSM moat): moat and laterite wall go up in the wall beat, the town inside is
// left in the 1760s (abandon), the walls crumble and the forest closes over them (decay, regrowCity) until the park is cleared
// and restored in the 1980s. Today's town grows outside the walls to the south-east (urbanBox). Nakhon Chum, the forest
// temples, the boats and the festival are in Landmarks.tsx. At the cover the tile is forest and paddy with the giant elephant.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const alongPath = (pts: P[], step: number, r: number, year: number, off: [number, number] = [0, 0]) => {
  const out: [number, number, number, number][] = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    for (let d = 0; d < len; d += step) out.push([ax + ((bx - ax) * d) / len + off[0], az + ((bz - az) * d) / len + off[1], r, year]);
  }
  return out;
};

export const KAMPHAENGPHET: CityConfig = {
  id: 'kamphaengphet',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'กำแพงเพชร', sub: 'เมืองศิลาแลง ริมแม่น้ำปิง'},
    finale: {kicker: 'พ.ศ. 1900 – 2569', title: 'กำแพงเพชร', sub: 'ศิลาแลงใหญ่ กล้วยไข่หวาน เลื่องลือมรดกโลก'},
    approxBefore: 1357,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [],
    rivers: [
      {path: PING, width: PING_W},
      {path: SUAN_MAK, width: SUAN_MAK_W},
    ],
    bridges: [],
    trains: [],
    city: {
      hx: 13.4,
      hz: 6.7,
      outline: OLD_CITY,
      moat: [1372, 1400],
      wall: [1378, 1470],
      gates: [1440, 1470],
      decay: [1766, 1796, 1984, 1992],
      ruinStrength: 0.55,
      groundFrom: 1370,
    },
    gates: [
      {x: -0.8, z: -4.08, rot: Math.PI / 2 - 0.2, width: 1.4},
      {x: 6.0, z: 5.15, rot: Math.PI / 2 - 0.49, width: 1.4},
    ],
    houses: {
      built: [1385, 90],
      abandon: {prob: 0.97, from: 1762, spread: 16, rebuild: 9999, rebuildSpread: 0},
      modern: [9999, 0],
      keepOut: [
        [WAT_PHRA_KAEO[0] - 0.8, WAT_PHRA_KAEO[1], 2.8],
        [WAT_PHRA_THAT[0] - 0.6, WAT_PHRA_THAT[1], 2.0],
        [PHOM_PHET[0], PHOM_PHET[1], 1.2],
        [3.0, 1.9, 1.6],
        [-1.6, -1.8, 1.4],
      ],
    },
    villages: {
      centers: [[-11, 14], [-20, 26], [16, -22], [-26, -22], [22, 36], [-14, 32], [20, -4], [-26, 32]],
      built: [1360, 180],
    },
    forestCity: 1368,
    regrowCity: [1764, 1984],
    clearings: [
      // the open plain the cover's elephant stands on, and the pile in front of it
      [COVER_AT[0], COVER_AT[1], COVER_L * 0.3, -1e9],
      [COVER_AT[0] - COVER_L * 0.32, COVER_AT[1], COVER_L * 0.18, -1e9],
      [COVER_AT[0] + COVER_L * 0.32, COVER_AT[1], COVER_L * 0.18, -1e9],
      [COVER_AT[0] - 3, COVER_AT[1] + COVER_L * 0.5, COVER_L * 0.16, -1e9],
      // Nakhon Chum and its landing (an older town than the walls: open from the start)
      [NAKHON_CHUM[0], NAKHON_CHUM[1], 5.0, -1e9],
      [CHUM_LANDING[0], CHUM_LANDING[1], 1.8, -1e9],
      // the pilgrims' path on the Ping's south-west bank
      ...alongPath(RELIC_LANE, 1.0, 1.9, -1e9, [-1.8, 1.6]),
      ...alongPath(RELIC_LANE.slice(3), 1.0, 1.6, -1e9, [-3.4, 3.0]),
      // the laterite pits and the carrying path to the north wall
      ...PITS.map(([x, z]) => [x, z, 2.0, -1e9] as [number, number, number, number]),
      ...alongPath(CARRY, 0.9, 1.2, -1e9),
      // the forest temples' grounds
      [WAT_CHANG_ROP[0], WAT_CHANG_ROP[1], 2.6, 1470],
      ...[WAT_SI_IRIYABOT, WAT_PHRA_NON, WAT_AWAT_YAI].map(([x, z]) => [x, z - 0.8, 2.2, 1470] as [number, number, number, number]),
      // the riverside town and the royal landing (Rama V era)
      ...RIVER_HOUSES.map(([x, z]) => [x, z, 1.1, 1850] as [number, number, number, number]),
      [ROYAL_LANDING[0] + 0.6, ROYAL_LANDING[1], 2.6, 1850],
      // the callback's ground north of the wall
      [CALLBACK_AT[0], CALLBACK_AT[1], 4.6, 1985],
    ],
    paddies: [1360, 1600],
    sites: [
      [WAT_PHRA_KAEO[0] - 0.6, WAT_PHRA_KAEO[1], 2.6],
      [WAT_PHRA_THAT[0] - 0.6, WAT_PHRA_THAT[1], 1.8],
      [NAKHON_CHUM[0] + 0.6, NAKHON_CHUM[1] + 0.3, 2.4],
      [WAT_CHANG_ROP[0], WAT_CHANG_ROP[1], 2.0],
      ...[WAT_SI_IRIYABOT, WAT_PHRA_NON, WAT_AWAT_YAI].map(([x, z]) => [x, z - 0.8, 1.6] as [number, number, number]),
      [PHOM_PHET[0], PHOM_PHET[1], 1.0],
      [CALLBACK_AT[0], CALLBACK_AT[1], 3.4],
    ],
    footprints: [
      ...RIVER_HOUSES.map(([x, z], j) => ({fp: {rect: [x, z, 1.1, 1.1] as [number, number, number, number]}, from: 1855, to: 1965, label: `river house ${j}`})),
      ...PITS.map(([x, z], j) => ({fp: {rect: [x + 0.4, z, 2.4, 1.4] as [number, number, number, number]}, from: 1355, label: `laterite pit ${j}`})),
      {fp: {rect: [ROYAL_LANDING[0] + 0.2, ROYAL_LANDING[1] + 0.3, 1.0, 0.8] as [number, number, number, number]}, from: 1900, label: 'royal landing'},
    ],
    openGround: [
      // the aranyik and the callback's field north of the walls
      {x0: -14, x1: 8.5, z0: -26, z1: -6.5},
      // the walled city (a historical park) and its moat
      {x0: -10.5, x1: 14.5, z0: -6.5, z1: 7.8},
      // the cover's field stays paddy north-east of the rise
      // Nakhon Chum's temple ground
      {x0: -11, x1: -5, z0: 8.5, z1: 13},
    ],
    urban: {from: 1915, rate: 0.55},
    urbanBox: {x0: -32, x1: 30, z0: -32, z1: 44},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(RAJ1, 0.6, 1912, 0.4),
      ...segs(CHAROEN, 0.6, 1930, 0.4),
      ...segs(R101, 0.7, 1955, 0.2),
      ...segs(R1, 0.8, 1950, 0.2),
      ...segs(BYPASS_S, 0.8, 1985, 0.2),
      ...segs(BYPASS_N, 0.8, 1985, 0.2),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1860, 2026],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: 16, z: -16, r: 3, count: 4, from: 1350, to: 1990},
        {x: -20, z: 30, r: 3, count: 4, from: 1350, to: 2026},
        {x: 20, z: 30, r: 3, count: 3, from: 1350, to: 1960},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: KamphaengPhetLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_kamphaengphet.wav',
  sky: {
    top: [
      [1300, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1300, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1300, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the walls are up (CLAUDE.md)
  ambient: (Y) => 0.35 * (1 - Math.min(1, Math.max(0, (Y - 1360) / 140))),
  gloom: () => 0,
};
