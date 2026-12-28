import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {BangkokLandmarks} from './Landmarks';
import {ACTORS} from './actors';
import {
  AIRPORT, ANANTA, ARUN_AMARIN, AVENUE_TREES, DUSIT_BEDS, RAIL_HOUSES, WALL_TOWN, EURO_BLOCKS, BAIYOKE, BAMRUNG_MUEANG, BKK_NOI, BKK_YAI, CANAL_W, CHAROEN_KRUNG, DEMOCRACY, GOLDEN_MOUNT,
  HUA_LAMPHONG, ICONSIAM, ISLAND, KHU_DOEM, KHU_DOEM_W, KRUNG_KASEM, LUMPHINI, MAHAKAN, MAHANAKHON, PALACE, PHAYA_THAI,
  PHETCHABURI, PHLOEN_CHIT, PHRA_SUMEN, PILLAR, PINKLAO_ROAD, RAIL, RAIL_FIELDS, RAMA1, RAMA4, RATCHADAMRI, RATCHADAMRI_S, RD_KLANG,
  RD_NAI, RD_NOK, RIVER, RIVER_W, ROYAL_PLAZA, SAMPHENG, SANAM_LUANG, SATHORN, SILOM, SUVARNABHUMI, TAKSIN_ROAD, TILE,
  WAT_ARUN, WAT_PHO, WAT_PHRA_KAEW, YAOWARAT, type P,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 100 m/unit, +x east, +z south: the Chao Phraya, the canals, the roads and the
// landmarks at true place. The engine's `city` is Rattanakosin island inside คลองรอบกรุง (no engine wall or moat: the
// moat and the wall, with its gaps where the roads pass, are Landmarks.tsx's, so they can be dug and pulled down on their
// own years). The engine draws the river, คลองคูเมืองเดิม and the two Thonburi canals, the houses, the sprawl and the roads,
// and bridges every road over every engine river where they cross (autoBridges below).
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));

const ROADS = [
  // the first paved roads (Rama IV, 2404-2407): inside the arun beat
  ...segs(CHAROEN_KRUNG, 0.5, 1862.4, 0.1),
  ...segs(BAMRUNG_MUEANG, 0.45, 1863.4, 0.1),
  // Rama V's city (2435-2446): inside the rama5 beat
  ...segs(YAOWARAT, 0.45, 1898.2),
  ...segs(RD_NAI, 0.6, 1899.4),
  ...segs(RD_KLANG, 1.0, 1900.2, 0.05),
  ...segs(RD_NOK, 1.0, 1899.2, 0.12),
  ...segs(KRUNG_KASEM, 0.45, 1903),
  ...segs(RAMA4, 0.55, 1904, 0.2),
  ...segs(RAMA1, 0.5, 1905, 0.2),
  ...segs(SILOM, 0.5, 1906),
  ...segs(SATHORN, 0.5, 1907),
  ...segs(PHAYA_THAI, 0.5, 1909),
  ...segs(RATCHADAMRI, 0.45, 1910),
  ...segs(RATCHADAMRI_S, 0.45, 1910),
  // the modern city: inside the grow beat (1933-1998)
  ...segs(PHLOEN_CHIT, 0.55, 1936, 0.5),
  ...segs(PHETCHABURI, 0.6, 1950, 0.5),
  ...segs(ARUN_AMARIN, 0.5, 1958),
  ...segs(PINKLAO_ROAD, 0.6, 1973),
  ...segs(TAKSIN_ROAD, 0.6, 1982),
];

/** every road that crosses an engine river gets a bridge there (Pinklao 2516, Taksin 2525, the canal bridges) */
const RIVERS = [
  {path: RIVER, width: RIVER_W},
  {path: KHU_DOEM, width: KHU_DOEM_W},
  {path: BKK_NOI, width: CANAL_W},
  {path: BKK_YAI, width: CANAL_W},
];
const autoBridges = () => {
  const out: {at: number; year: number; modernYear: number; river: number}[] = [];
  RIVERS.forEach((r, ri) => {
    let run = 0;
    for (let i = 1; i < r.path.length; i++) {
      const [p, q] = [r.path[i - 1], r.path[i]];
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      for (const rd of ROADS) {
        const [a, b] = [rd.from, rd.to];
        const d = (q[0] - p[0]) * (b[1] - a[1]) - (q[1] - p[1]) * (b[0] - a[0]);
        if (Math.abs(d) < 1e-9) continue;
        const u = ((a[0] - p[0]) * (b[1] - a[1]) - (a[1] - p[1]) * (b[0] - a[0])) / d;
        const v = ((a[0] - p[0]) * (q[1] - p[1]) - (a[1] - p[1]) * (q[0] - p[0])) / d;
        if (u >= 0 && u <= 1 && v >= 0 && v <= 1) out.push({at: run + u * L, year: rd.year - 0.05, modernYear: rd.year + 30, river: ri});
      }
      run += L;
    }
  });
  return out;
};

// the ราว rule (lead's review): the counter reads exact years only during the four sourced holds and on today's landing;
// every other year reads ราว. Overlay shows ราว while Y < approxBefore, so approxBefore is a getter on the last year asked.
const HOLDS = STORY.plan.filter((b) => Math.abs(b.years[1] - b.years[0] - 0.45) < 1e-6).map((b) => b.years[0]);
let lastY = 1780;
const yearAt = (t: number) => {
  lastY = STORY.yearAt(t);
  return lastY;
};
const exact = (Y: number) => HOLDS.some((h) => Y >= h - 1e-6 && Y <= h + 0.46) || Y >= 2025.55;

export const BANGKOK: CityConfig = {
  id: 'bangkok',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'กรุงเทพมหานคร', sub: 'กรุงรัตนโกสินทร์ริมแม่น้ำเจ้าพระยา'},
    finale: {kicker: 'พ.ศ. 2325 – 2569', title: 'กรุงเทพมหานคร', sub: 'เมืองฟ้าอมร ศูนย์กลางแห่งสยาม'},
    get approxBefore() {
      return exact(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [],
    rivers: RIVERS,
    bridges: autoBridges(),
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 14,
      hz: 16,
      outline: ISLAND,
      // no engine wall: these years only clear the island's ground, inside the build beat
      moat: [1783.0, 1783.1],
      wall: [1783.0, 1783.1],
      gates: [1783.0, 1783.1],
      groundFrom: 1782.7,
    },
    gates: [],
    houses: {
      built: [1783.4, 40],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1e9, 1],
      // the ground south of Ratchadamnoen Nok's first reach stays open (the rama5 shot looks across it at the avenue)
      keepOut: RD_NOK.slice(0, 4).map(([x, z]) => [x + 0.4, z + 2.5, 1.3] as [number, number, number]),
    },
    villages: {
      // Thonburi's orchards and the river villages (there before the founding), and Bang Kapi to the east
      centers: [[-14, -4], [-16, 12], [-12, 24], [-20, -22], [-8, 32], [18, -6], [22, 22], [30, -18], [36, 14], [-20, 6]],
      built: [1700, 30],
    },
    forestCity: 1782.75,
    clearings: [
      // the pillar ground and the palace site were the Chinese community's (open from the start); the landing
      [PILLAR[0], PILLAR[1], 1.8, -1e9],
      [-2.6, 3.0, 3.4, -1e9],
      [-5.2, 1.6, 1.2, -1e9],
      // the Thonburi bank opposite (Wat Arun, the old palace)
      [WAT_ARUN[0], WAT_ARUN[1], 2.6, -1e9],
      [-8.4, 6.0, 2.0, -1e9],
      // the Thonburi bank opposite the palace stays open, so nothing stands between the camera and the procession
      [-8.9, 0.0, 1.8, -1e9],
      [-8.9, 3.2, 1.8, -1e9],
      [-8.6, -3.0, 1.6, -1e9],
      // the today shot's line of sight to MahaNakhon (Sathorn's low corner south-west of it) kept clear of blocks
      [35.7, 34.6, 1.6, -1e9],
      [38.9, 32.6, 1.3, -1e9],
      [34.0, 37.5, 1.8, -1e9],
      [32.3, 40.4, 2.0, -1e9],
      // the end shot's ground on the Thonburi bank south-west of Wat Arun
      [-8.6, 14.6, 2.2, -1e9],
      // Sampheng
      [SAMPHENG[0], SAMPHENG[1], 2.6, 1782.8],
      // the line and Hua Lamphong (laid on the rail beat), Ratchadamnoen's plaza, the airport
      ...RAIL.map(([x, z]) => [x, z, 1.0, 1895.95] as [number, number, number, number]),
      // the paddies either side of the line (Bang Rak's fields, open long before it): the rail shot looks across them at the train
      ...RAIL_FIELDS.map(([x, z]) => [x, z, 1.5, -1e9] as [number, number, number, number]),
      [HUA_LAMPHONG[0], HUA_LAMPHONG[1], 1.4, 1895.95],
      [ANANTA[0], ANANTA[1], 2.6, 1907.5],
      [ROYAL_PLAZA[0], ROYAL_PLAZA[1], 1.4, 1907.5],
      // Ratchadamnoen Nok runs through Dusit's new gardens, not forest
      ...RD_NOK.map(([x, z], i) => [x, z, 2.4, 1899.1 + i * 0.12] as [number, number, number, number]),
      // and the open ground south of its first reach (the camera's side at 28 s), so no tree stands before the avenue's start
      ...RD_NOK.slice(0, 4).map(([x, z]) => [x + 0.4, z + 2.7, 1.7, -1e9] as [number, number, number, number]),
      // open ground east of the pillar (สนามไชย), so the close founding shot looks across it to the river
      [2.2, 1.0, 2.2, -1e9],
      [1.4, -1.6, 1.6, -1e9],
      [SUVARNABHUMI[0], SUVARNABHUMI[1], 6, 2001.5],
    ],
    paddies: [1700, 1760],
    sites: [
      [PILLAR[0], PILLAR[1], 0.8],
      [(PALACE.x0 + PALACE.x1) / 2, (PALACE.z0 + PALACE.z1) / 2, 2.9],
      [WAT_PHRA_KAEW[0], WAT_PHRA_KAEW[1], 1.0],
      [(WAT_PHO.x0 + WAT_PHO.x1) / 2, (WAT_PHO.z0 + WAT_PHO.z1) / 2, 1.5],
      [WAT_ARUN[0], WAT_ARUN[1], 2.0],
      [PHRA_SUMEN[0], PHRA_SUMEN[1], 0.8],
      [MAHAKAN[0], MAHAKAN[1], 0.6],
      [GOLDEN_MOUNT[0], GOLDEN_MOUNT[1], 1.1],
      [DEMOCRACY[0], DEMOCRACY[1], 0.55],
      [ANANTA[0], ANANTA[1], 2.1],
      [ROYAL_PLAZA[0], ROYAL_PLAZA[1], 0.8],
      [HUA_LAMPHONG[0], HUA_LAMPHONG[1], 1.0],
      [SAMPHENG[0], SAMPHENG[1], 1.6],
      [BAIYOKE[0], BAIYOKE[1], 0.6],
      [MAHANAKHON[0], MAHANAKHON[1], 0.6],
      [ICONSIAM[0] - 0.6, ICONSIAM[1] + 0.2, 1.2],
      [25.9, 35.6, 0.6],
    ],
    footprints: [
      ...RAIL_HOUSES.map(([x, z], j) => ({fp: {disc: [x, z, 0.4] as [number, number, number]}, from: 1700, to: 1934, label: `Bang Rak farmhouse ${j}`})),
      ...WALL_TOWN.map(([x, z, , y0, kind], j) => ({fp: {disc: [x, z, kind ? 0.3 : 0.4] as [number, number, number]}, from: y0, to: 1950, label: `wall town ${kind ? 'tree' : 'house'} ${j}`})),
      ...DUSIT_BEDS.map(([x, z], j) => ({fp: {disc: [x, z, 0.75] as [number, number, number]}, from: 1899.3, label: `Dusit garden bed ${j}`})),
      ...EURO_BLOCKS.map(([x, z, , year], j) => ({fp: {disc: [x, z, 0.75] as [number, number, number]}, from: year, label: `Ratchadamnoen building ${j}`})),
      ...AVENUE_TREES.map(([x, z], j) => ({fp: {disc: [x, z, 0.12] as [number, number, number]}, from: 1901.6, label: `avenue tree ${j}`})),
    ],
    openGround: [
      SANAM_LUANG,
      LUMPHINI,
      // the airport (the far place)
      AIRPORT,
      // Wat Pho, the palace and the Thonburi bank's temple ground stay open of sprawl
      {x0: PALACE.x0 - 0.2, x1: PALACE.x1 + 0.2, z0: PALACE.z0 - 0.2, z1: WAT_PHO.z1 + 0.2},
    ],
    urban: {from: 1905, rate: 1.4},
    urbanBox: {x0: -26, x1: 57, z0: -32, z1: 44},
    sprawl: {height: 0.9, tall: 0.05},
    highRise: 1965,
    towers: [
      // Silom - Sathorn, Siam - Ratchaprasong - Sukhumvit, Phaya Thai, the west bank by Iconsiam
      {x0: 26, x1: 47, z0: 26, z1: 39, extra: 3.0},
      {x0: 38, x1: 56, z0: 1, z1: 14, extra: 3.0},
      {x0: 40, x1: 50, z0: -12, z1: 0, extra: 2.2},
      {x0: 12, x1: 18, z0: 24, z1: 33, extra: 2.0},
    ],
    roads: ROADS,
    ringRoadYear: 1e9,
    cars: [1905, 2026],
    boats: [1782, 2026],
    // no engine fireworks or lanterns in the lens (lead's review): a value Finale does not draw
    finale: 'none' as unknown as 'lanterns',
    life: {
      people: [
        {x: SAMPHENG[0], z: SAMPHENG[1] - 1.4, r: 0.8, count: 6, from: 1784, to: 2026},
        {x: -0.9, z: -3.0, r: 1.0, count: 6, from: 1790, to: 2026},
      ],
      stalls: [{x: SAMPHENG[0] + 1.6, z: SAMPHENG[1] - 1.6, r: 0.8, count: 5, from: 1790, to: 2026}],
      ships: [{river: 0, count: 3, from: 1860, to: 2026}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: BangkokLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_bangkok.wav',
  sky: {
    top: [
      [1780, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1780, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1780, '#a6a866'], ...GROUND],
  },
  // a green opening reads dark: extra sky fill until the city is up (CLAUDE.md)
  ambient: (Y) => 0.25 * (1 - Math.min(1, Math.max(0, (Y - 1782) / 60))),
  gloom: () => 0,
};
void ICONSIAM;
