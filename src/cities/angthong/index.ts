import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {AngThongLandmarks} from './Landmarks';
import {ACTORS, FINALE_STALLS, PAMOK_CHEDI, PAMOK_TREES_AT, SHELLS, WISET_HOUSES, MUSTER_HOUSES, MUSTER_TREES, MIGRANT_HOUSES, MIGRANT_TREES, along} from './actors';
import {
  BANG_CHAK, BANG_KAEO, BANG_KAEO_W, CLASH_B, CHAI_SONGKHRAM, CHAI_SONGKHRAM_SITE, CHAO, CHAO_W, DRUMS, FAIR, HAUL_FROM, HAUL_TO, KHUN_IN, LANDING, MARCH,
  MOVE_TOWN, MOVE_TRACK, NOI, NOI_W, R309N, R309S, R32, R33, R3195, TILE, TOWN, WAT_MUANG, WISET,
} from './places';
import {STORY} from './timeline';

// World origin = ศาลหลักเมืองอ่างทอง (places.ts), 200 m/unit, +x east, +z south; the Chao Phraya, the Noi, the roads and the
// temples at true scale and place (Wat Muang 360 m north and Wat Pa Mok's image 400 m inland: see places.ts). The engine's
// `city` is the town at the mouth of คลองบางแก้ว on the Chao Phraya's east bank (no wall, no moat): its ground clears and its
// houses go up in the move beat. The old town of วิเศษไชยชาญ on the Noi, the haul at Pa Mok, the volunteers, the carts, the
// rice barges, the great image at Wat Muang and the drum village are in Landmarks.tsx. The plain is flat: no peaks.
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
const segDist = (p: P, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz);
};
const pathDist = (p: P, pts: P[]) => Math.min(...pts.slice(1).map((b, i) => segDist(p, pts[i], b)));
const VILLAGES: P[] = [[-20, -18], [-30, 30], [-12, 30], [-34, -24], [-24, 50], [8, -24], [10, 22], [-56, 30], [24, -22], [30, 8], [36, 34], [24, 62], [40, -10]];
/** the Central Plains: open rice from the start, the trees kept in lines along the rivers and in clumps round the villages */
const RICE_PLAIN: [number, number, number, number][] = [];
for (let z = TILE.z0 + 3; z < TILE.z1; z += 5.5)
  for (let x = TILE.x0 + 3; x < TILE.x1; x += 5.5) {
    const p: P = [x, z];
    const wet = Math.min(pathDist(p, CHAO), pathDist(p, NOI));
    if (wet < 3.2 || VILLAGES.some((v) => Math.hypot(v[0] - x, v[1] - z) < 3.4)) continue;
    RICE_PLAIN.push([x, z, 3.6, -1e9]);
  }
const xs = TOWN.map((p) => p[0]);
const zs = TOWN.map((p) => p[1]);
/** a point along the Palat Chu march, d units from the muster */
const MARCH_AT = (d: number): P => {
  const p = along(MARCH, d);
  return [p.x, p.z];
};
const PA_MOK_MID: P = [(HAUL_FROM[0] + HAUL_TO[0]) / 2, (HAUL_FROM[1] + HAUL_TO[1]) / 2];

/**
 * "ราว" on the counter. Only two years are sourced exactly: 2127 (the chronicle first names Wiset Chai Chan; held) and
 * today. Every span between them is approximate or disputed: Pa Mok, Palat Chu, the move (no year at all), the rice era,
 * Wat Muang and the drum festival. The engine marks "ราว" only *before* one year (`approxBefore`), which cannot leave an
 * exact year in front of approximate ones. So the story's `yearAt` remembers the last year it gave, and `approxBefore` is a
 * getter that reads it. The Overlay calls `story.yearAt(t)` and then compares `Y < story.approxBefore` in the same
 * synchronous render, with no yearAt call in between. The result: the exact years read without "ราว" and every other year
 * reads "ราว".
 */
let lastY = 0;
const exactYear = (Y: number) => (Y >= 1583.99 && Y < 1584.6) || Y >= 2025.55;
const yearAtTracked = (t: number) => (lastY = STORY.yearAt(t));

export const ANGTHONG: CityConfig = {
  id: 'angthong',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: yearAtTracked,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'อ่างทอง', sub: 'ถิ่นฐานทำกลอง ริมเจ้าพระยา'},
    finale: {kicker: 'พ.ศ. 2127 – 2569', title: 'อ่างทอง', sub: 'ถิ่นฐานทำกลอง เมืองสองพระนอน'},
    // exact only at the held 2127 and today; "ราว" everywhere else (see exactYear above)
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
      {path: NOI, width: NOI_W},
      {path: BANG_KAEO, width: BANG_KAEO_W},
    ],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: (Math.max(...xs) - Math.min(...xs)) / 2,
      hz: (Math.max(...zs) - Math.min(...zs)) / 2,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the move beat (the counter runs 1813-1825 there)
      moat: [1820.3, 1820.4],
      wall: [1820.3, 1820.4],
      gates: [1820.3, 1820.4],
      groundFrom: 1820.2,
    },
    gates: [],
    houses: {
      built: [1821, 140],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1966, 45],
      keepOut: [
        [LANDING[0] + 0.4, LANDING[1], 1.1],
        [LANDING[0] + 1.9, LANDING[1] - 0.2, 1.0],
      ],
    },
    villages: {
      centers: VILLAGES,
      built: [1500, 60],
    },
    forestCity: 1820.2,
    clearings: [
      ...RICE_PLAIN,
      // the cover's rice field, the temples, the old town and the ground every beat plays on (open from the start)
      [-12, 18, 16, -1e9],
      [WAT_MUANG[0], WAT_MUANG[1], 7.2, -1e9],
      [KHUN_IN[0], KHUN_IN[1], 3.4, -1e9],
      [PA_MOK_MID[0], PA_MOK_MID[1], 3.4, -1e9],
      // the Palat Chu field: the drill, the column's road south and the clash with the Burmese line
      [BANG_CHAK[0] - 0.6, BANG_CHAK[1] + 3.0, 4.2, -1e9],
      [MARCH_AT(CLASH_B)[0], MARCH_AT(CLASH_B)[1], 3.2, -1e9],
      [WISET[0] + 0.4, WISET[1] + 1.0, 6.4, -1e9],
      [BANG_CHAK[0] + 0.8, BANG_CHAK[1] - 0.4, 5.6, -1e9],
      [CHAI_SONGKHRAM_SITE[0], CHAI_SONGKHRAM_SITE[1], 0.9, -1e9],
      [FAIR[0], FAIR[1], 5.2, -1e9],
      [DRUMS[0], DRUMS[1] + 0.6, 2.0, -1e9],
      ...alongPath(MARCH, 1.0, 1.2, -1e9),
      ...alongPath(MOVE_TRACK, 1.0, 1.3, -1e9),
      // the landing and the new town's ground (move beat)
      [LANDING[0] + 1.0, LANDING[1], 2.0, 1820.2],
      [MOVE_TOWN[0], MOVE_TOWN[1], 2.0, 1820.2],
    ],
    // a rice plain: the paddies are there from the start
    paddies: [1400, 1500],
    sites: [
      [WAT_MUANG[0], WAT_MUANG[1], 5.6],
      [WAT_MUANG[0] + 6.8, WAT_MUANG[1], 1.6],
      // the old wat's viharn and chedi (Landmarks.tsx, WatMuang), 2.8 and 2.6 off that disc: neither was covered
      [WAT_MUANG[0] + 7.0, WAT_MUANG[1] + 2.8, 1.0],
      [WAT_MUANG[0] + 6.6, WAT_MUANG[1] - 2.6, 0.6],
      [KHUN_IN[0], KHUN_IN[1], 3.0],
      [PA_MOK_MID[0], PA_MOK_MID[1], 2.4],
      [BANG_CHAK[0], BANG_CHAK[1], 2.2],
      // the Palat Chu battlefield, so the village's huts stay off it
      [MARCH_AT(6.4)[0], MARCH_AT(6.4)[1], 4.6],
      [CHAI_SONGKHRAM_SITE[0], CHAI_SONGKHRAM_SITE[1], 0.6],
      [FAIR[0], FAIR[1], 4.0],
      [DRUMS[0], DRUMS[1] + 0.6, 1.6],
    ],
    footprints: [
      ...PAMOK_TREES_AT.map(([x, z], j) => ({fp: {disc: [x, z, 0.4] as [number, number, number]}, label: `Pa Mok tree ${j}`})),
      {fp: {disc: [...PAMOK_CHEDI, 0.5] as [number, number, number]}, label: 'Wat Pa Mok chedi'},
      ...WISET_HOUSES.map(([x, z], j) => ({fp: {disc: [x, z, 0.5] as [number, number, number]}, from: 1584, to: 1826, label: `Wiset house ${j}`})),
      ...[...MUSTER_HOUSES, ...MIGRANT_HOUSES].map(([x, z], j) => ({fp: {disc: [x, z, 0.5] as [number, number, number]}, label: `farm house ${j}`})),
      ...[...MUSTER_TREES, ...MIGRANT_TREES].map(([x, z], j) => ({fp: {disc: [x, z, 0.45] as [number, number, number]}, label: `farm tree ${j}`})),
      ...SHELLS.map(([x, z], j) => ({fp: {disc: [x, z, 0.2] as [number, number, number]}, from: 1940, label: `drum shell ${j}`})),
      ...FINALE_STALLS.map(([x, z], j) => ({fp: {disc: [WAT_MUANG[0] + x, WAT_MUANG[1] + z, 0.4] as [number, number, number]}, from: 2025, label: `Wat Muang stall ${j}`})),
    ],
    openGround: [
      // the festival field and the drum village
      {x0: -14.2, x1: -4.6, z0: 50.2, z1: 61.0},
      // the landing and the rice store
      {x0: -2.2, x1: 1.2, z0: 2.4, z1: 4.4},
    ],
    urban: {from: 1925, rate: 0.6},
    // the town spreads as a ribbon down the Chao Phraya and ถนน 309, from Chaiyo's side to Pa Mok (the real settlement is
    // continuous along the river); the plain between the rivers stays rice
    urbanBox: {x0: -22, x1: 26, z0: -38, z1: 74},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(R309N, 0.7, 1940, 0.3),
      ...segs(R309S, 0.7, 1942, 0.3),
      ...segs(R3195, 0.55, 1955, 0.3),
      ...segs(R32, 0.85, 1962, 0.3),
      ...segs(R33, 0.75, 1965, 0.3),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1820, 2026],
    finale: 'lanterns',
    // the lanterns rise behind the reclining Buddha at Wat Muang, as the closing camera (az 76 to 66, from the east) sees it:
    // 20 west-south-west of the image, spread 0.8 so the field fills the frame behind it and none comes near the lens
    finaleAt: [WAT_MUANG[0] + 1.2 - 18.8, WAT_MUANG[1] - 6.8],
    finaleSpread: 0.8,
    // the buffalo herds are drawn by the city (Landmarks.tsx, `Herds`) at the scale of the carts' oxen: the engine's herd
    // draws each one as an elephant at 0.45, ~3x an ox, and read as giants beside the convoy (lead's review of b2594c9)
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: AngThongLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_angthong.wav',
  sky: {
    top: [
      [1570, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1570, '#ece2bc'],
      [1900, '#e8ecd2'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1570, '#b4ad62'], ...GROUND],
  },
  ambient: (Y) => 0.2 * (1 - Math.min(1, Math.max(0, (Y - 1800) / 80))),
  gloom: () => 0,
};
