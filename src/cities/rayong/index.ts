import type {CityConfig} from '../../engine/types';
import {RayongLandmarks} from './Landmarks';
import {ACTORS, CAMP, LANDING, SHOPS, STATUE_S} from './actors';
import {
  CANAL, GAS_LANDING, GAS_PLANT, HWY36, ISLANDS, JETTY, KHLONG_KHA, MERMAID_AT, MTP, OLD_TOWN, PAKNAM, PAKNAM_RD, RD3574,
  RIVER, RIVER_W, SAI_KAEW, SAMET_PIER, SEA_CLEARINGS, STATUE, SUKHUMVIT, TAKSIN_SHRINE, TILE, WAT_LUM, YOMJINDA, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 100 m/unit, +x east, +z south. The town on the Rayong river at true scale,
// the river's lagoon behind the beach and its mouth at แหลมเจริญ; มาบตาพุด drawn at the west edge and เกาะเสม็ด at the
// south-east corner on their real bearings. No wall: the engine's `city` is the old town on the river's north bank. At the
// cover the tile is orchards and forest on the plain, the river and the gulf, with the giant mermaid on the shore.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const strip = (pts: P[], r: number, year: number, step = 1.2): [number, number, number, number][] =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as [number, number, number, number]);
  });

export const RAYONG: CityConfig = {
  id: 'rayong',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ระยอง', sub: 'นางเงือกพระอภัยมณี เมืองพระเจ้าตาก'},
    finale: {kicker: 'ราว พ.ศ. 2310 – 2569', title: 'ระยอง', sub: 'เกาะเสม็ดสวยงาม ล้ำเลิศน้ำปลา'},
    approxBefore: 1775,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    forest: '#4f8a3a',
    peaks: [
      // [x, z, height, radius]: เกาะเสม็ด's hills; low hills on the plain north of the town (the edge of the ระยอง uplands)
      ...ISLANDS.map((i) => [i.c[0], i.c[1], i.h, i.r * 0.9] as [number, number, number, number]),
      [-30, -34, 1.6, 6],
      [38, -33, 1.8, 6],
    ],
    rivers: [
      {path: RIVER, width: RIVER_W},
      {path: KHLONG_KHA, width: 0.7},
      {path: CANAL, width: 0.5},
    ],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 6,
      hz: 3,
      outline: OLD_TOWN,
      // no wall is drawn (noWall); these years only clear the old town's ground. Every clearing year sits before the clip
      // starts (1700): a tree cleared on a year the counter jumps over pops out in one frame ([local], 9.58 s)
      moat: [1700.3, 1700.4],
      wall: [1700.3, 1700.4],
      gates: [1700.3, 1700.4],
      groundFrom: 1700.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the old town fills from the poet's walk to the river-trade beat (the counter runs 1802-1930)
      built: [1795, 120],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN, which hides it
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1965, 45],
      keepOut: [
        [WAT_LUM[0] - 0.4, WAT_LUM[1], 1.4],
        [TAKSIN_SHRINE[0], TAKSIN_SHRINE[1], 0.6],
        [LANDING[0], LANDING[1], 0.8],
        ...SHOPS.map(([x, z]) => [x, z, 0.6] as [number, number, number]),
        ...CAMP.map(([x, z]) => [x, z, 0.6] as [number, number, number]),
        // the poet's way through the old town (kept open so the walkers are not lost behind houses)
        ...[[-4.6, 1.3], [-2.4, 2.1], [0.0, 2.6], [2.0, 3.4], [4.0, 3.2], [6.0, 2.6], [8.0, 2.0], [9.0, 2.0]].map(([x, z]) => [x, z, 0.6] as [number, number, number]),
      ],
    },
    villages: {
      // orchard and fishing villages on the plain and along the river and the lagoon
      centers: [[-14, -10], [10, -20], [-30, -6], [28, -2], [-24, 14], [30, 26], [-40, 0], [14, 12]],
      built: [1700, 1800],
    },
    forestCity: 1700,
    clearings: [
      ...SEA_CLEARINGS,
      // the cover's mermaid lies on open ground behind the beach (she folds away after the cover)
      [MERMAID_AT[0] + 6, MERMAID_AT[1] + 3, 5, -1e9],
      [MERMAID_AT[0] + 14, MERMAID_AT[1] + 8, 4, -1e9],
      // วัดลุ่ม and the open ground north of it where Phraya Tak's men camp and drill (cleared well before 1767)
      [WAT_LUM[0], WAT_LUM[1], 1.8, 1700],
      [0.4, -1.8, 3.2, 1700],
      [-2.4, -3.4, 2.6, 1700],
      [4.0, -0.8, 1.8, 1700],
      // the army's track in from the north-west
      ...strip([[-9.0, -7.0], [-5.0, -3.8], [-1.6, -1.0]], 1.6, 1700),
      // the poet's way along the north bank and on to the east
      ...strip([[0.0, 2.6], [2.0, 3.4], [4.0, 3.2], [6.0, 2.6], [8.0, 2.0], [9.55, 2.0]], 0.8, 1700),
      ...strip([[10.1, 3.4], [12.0, 5.0], [14.6, 6.6], [18.0, 8.0]], 0.8, 1700),
      // ปากน้ำ and the beach strip behind the lagoon
      [PAKNAM[0], PAKNAM[1], 2.0, 1700],
      // มาบตาพุด: the plant and the landing (cleared before the counter's jump to 2524), then the estate's block
      [GAS_PLANT[0], GAS_PLANT[1], 2.6, 1700],
      [GAS_LANDING[0], GAS_LANDING[1] - 1.2, 2.0, 1700],
      ...Array.from({length: 4}, (_, i) => Array.from({length: 4}, (_, j) => [MTP.x0 + 1.5 + i * 3.4, MTP.z0 + 1.5 + j * 3.6, 2.2, 1700] as [number, number, number, number])).flat(),
      // หาดทรายแก้ว
      [SAI_KAEW[0], SAI_KAEW[1], 1.4, -1e9],
      [STATUE[0], STATUE[1], 1.2, -1e9],
    ],
    paddies: [1700, 1800],
    sites: [
      // the sea (no hut or block on it)
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      [WAT_LUM[0] - 0.4, WAT_LUM[1], 1.3],
      [TAKSIN_SHRINE[0], TAKSIN_SHRINE[1], 0.5],
      [GAS_PLANT[0], GAS_PLANT[1], 2.2],
      [GAS_LANDING[0] - 1.6, GAS_LANDING[1] - 1.6, 1.2],
      [STATUE[0] - 0.4, STATUE[1] + 0.3, STATUE_S * 0.18],
      [SAI_KAEW[0], SAI_KAEW[1] + 0.4, 1.2],
    ],
    footprints: [
      ...SHOPS.map(([x, z], j) => ({fp: {rect: [x, z, 0.7, 0.5] as [number, number, number, number]}, from: 1904, label: `shophouse ${j}`})),
      {fp: {rect: [(MTP.x0 + MTP.x1) / 2, (MTP.z0 + MTP.z1) / 2, MTP.x1 - MTP.x0, MTP.z1 - MTP.z0] as [number, number, number, number]}, from: 1980, label: 'Map Ta Phut estate'},
      {fp: {band: [JETTY[0], JETTY[1], 0.6] as [[number, number], [number, number], number]}, from: 1983, label: 'industrial port jetty'},
      {fp: {band: [SAMET_PIER[0], SAMET_PIER[1], 0.6] as [[number, number], [number, number], number]}, from: 1985, label: 'Sai Kaew pier'},
    ],
    openGround: [
      // มาบตาพุด's block (the estate draws its own plant)
      {x0: MTP.x0 - 0.5, x1: MTP.x1 + 0.5, z0: MTP.z0 - 0.5, z1: MTP.z1 + 3.0},
      // วัดลุ่ม's grounds
      {x0: WAT_LUM[0] - 1.8, x1: WAT_LUM[0] + 1.8, z0: WAT_LUM[1] - 1.2, z1: WAT_LUM[1] + 1.0},
      // หาดทรายแก้ว
      {x0: SAI_KAEW[0] - 2.0, x1: SAI_KAEW[0] + 1.5, z0: SAI_KAEW[1] - 1.6, z1: SAI_KAEW[1] + 2.4},
    ],
    urban: {from: 1965, rate: 0.35},
    // the built-up land today: the town between the bypass and the beach, ribbons west to มาบตาพุด and east along ทล.3
    urbanBox: {x0: -48, x1: 40, z0: -26, z1: 30},
    // a provincial city: few towers
    sprawl: {height: 0.55, tall: 0.03},
    highRise: 2000,
    towers: [],
    roads: [
      ...segs(YOMJINDA, 0.3, 1880),
      ...segs(SUKHUMVIT, 0.8, 1938, 0.4),
      ...segs(RD3574, 0.6, 1955, 0.3),
      ...segs(PAKNAM_RD, 0.5, 1950),
      ...segs(HWY36, 0.9, 1990, 0.2),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1700, 2026],
    finale: 'fireworks',
    life: {
      buffalo: [
        {x: -20, z: -12, r: 3, count: 4, from: 1700, to: 1975},
        {x: 20, z: -20, r: 3, count: 3, from: 1700, to: 1985},
      ],
      people: [{x: -2.0, z: -1.2, r: 1.4, count: 14, from: 1990, to: 2027}],
      stalls: [{x: -1.2, z: -1.4, r: 1.0, count: 8, from: 1990, to: 2027}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: RayongLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_rayong.wav',
  // every light and colour change runs inside a beat whose counter moves slowly (oldtown 1905-1930, grow 1997-2013), never
  // across a counter jump or a key out of order: [local]'s render caught the ground snapping at 4.9 s when it crossed an
  // unsorted key (1764 before GROUND's 400)
  sky: {
    top: [
      [1700, '#5f9fcf'],
      [1997, '#5f9fcf'],
      [2013, '#4a8ed6'],
    ],
    bottom: [
      [1700, '#e6e2c4'],
      [1905, '#e6e2c4'],
      [1930, '#e2eed9'],
      [1997, '#e2eed9'],
      [2013, '#d3e8f7'],
    ],
    ground: [
      [1700, '#a6a866'],
      [1905, '#a6a866'],
      [1930, '#9aa462'],
      [1997, '#9aa462'],
      [2013, '#8f9a7f'],
    ],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md), eased out in the oldtown beat
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1905) / 25))),
  gloom: () => 0,
};
