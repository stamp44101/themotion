import {GROUND} from '../../Scene';
import type {Story} from '../../Overlay';
import type {CityConfig} from '../../engine/types';
import {PathumThaniLandmarks} from './Landmarks';
import {ACTORS, FARMS, PHAHON_X, PHAHON_Z, RIBBON, KILN_SITES, LATERAL_AT, LATERAL_N, LATERAL_S, MON_HOUSES, RANGSIT_BLOCKS, WAVE_HOUSES, WAVE_LANE} from './actors';
import {
  CHAO, CHAO_W, KHLONG, KHLONG_W, LATLUM, MOUNDS, POND, POND_R, R346, RAIL_X, SAMKHOK_RD, SAMPHAN, STATION, TILE, TIWANON, TOWN,
  TIWANON_BRIDGE, TU, VIADUCT_X, RED_STATION, WAT_SINGH,
} from './places';
import {HELD, STORY} from './timeline';

// World origin = the old Pathum Thani provincial hall in Bang Prok (places.ts), 100 m/unit, +x east, +z south, the river, the
// canal, the roads and the places at true scale and place (Thammasat at the north-east corner on its bearing). The engine's
// `city` is the town on the west bank (no wall, no moat): its ground clears and its houses go up in the wave beat. Sam Khok's
// mounds, kilns and Mon houses, the royal barge, Khlong Rangsit and its laterals, the Rangsit blocks, Thammasat, the Red Line
// and the lotus are in Landmarks.tsx. At the cover the land is forest along the river and the open ทุ่งหลวง east of it.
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
const bands = (pts: P[], w: number, from: number, label: string) =>
  pts.slice(1).map((b, i) => ({fp: {band: [pts[i], b, w] as [P, P, number]}, from, label: `${label} ${i}`}));

// the counter reads ราว everywhere but on the four sourced, held years and on today (lead review: approximate years keep
// moving under ราว; the engine has only approxBefore, so it follows the last year the overlay asked for)
let lastY = 1640;
const story: Story = {
  captions: STORY.captions,
  eras: STORY.eras,
  yearAt: (t: number) => (lastY = STORY.yearAt(t)),
  beat: STORY.beat,
  beats: STORY.beats,
  intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ปทุมธานี', sub: 'เมืองดอกบัว ริมแม่น้ำเจ้าพระยา'},
  finale: {kicker: 'ราว พ.ศ. 2190 – 2569', title: 'ปทุมธานี', sub: 'ถิ่นบัวหลวง เมืองรวงข้าว เชื้อชาวมอญ'},
  approxBefore: 1e9,
  duration: STORY.duration,
};
Object.defineProperty(story, 'approxBefore', {
  get: () => (lastY >= 2025.5 || HELD.some((h) => Math.round(lastY) === h) ? -1e9 : 1e9),
  enumerable: true,
});

// the open ทุ่งหลวง east of the river (the plain the canal company turned to rice): no forest on it from the start
const PLAIN: [number, number, number, number][] = [];
for (let x = 30; x <= 86; x += 9) for (let z = -46; z <= 72; z += 9) PLAIN.push([x, z, 7.4, -1e9]);
for (let x = 8; x < 30; x += 9) for (let z = 38; z <= 72; z += 9) PLAIN.push([x, z, 7.4, -1e9]);

export const PATHUMTHANI: CityConfig = {
  id: 'pathumthani',
  look: 'shader',
  story,
  layout: {
    tile: TILE,
    peaks: [],
    rivers: [{path: CHAO, width: CHAO_W}],
    bridges: [],
    // the Northern Line and Rangsit station are drawn at the town's scale in Landmarks.tsx (Track, Station); their ground is
    // kept here as footprints, the engine's own rail corridor and station plot
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 9,
      hz: 9,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the wave beat (the counter runs 1766-1812 there)
      moat: [1768.3, 1768.4],
      wall: [1768.3, 1768.4],
      gates: [1768.3, 1768.4],
      groundFrom: 1768.2,
    },
    gates: [],
    houses: {
      built: [1768, 40],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1950, 28],
      keepOut: [],
    },
    villages: {
      centers: [[-6, -22], [14, -8], [-14, 22], [10, 30], [-16, -30], [-18, 40]],
      built: [1700, 100],
    },
    forestCity: 1768,
    clearings: [
      // the lotus pond and its bank, open from the cover
      [POND[0], POND[1], 4.2, -1e9],
      // Sam Khok: the mounds, the kilns and the landing, cleared as the Mon arrive
      [6.4, -38.4, 6.2, 1642],
      // the bank path the Thonburi wave comes down
      ...alongPath(WAVE_LANE, 1.0, 2.2, 1767),
      ...PLAIN,
    ],
    // the Rangsit field farmed fast once the laterals are dug (the 1890s-1900s land rush): most plots by ~1910
    paddies: [1890, 1902],
    sites: [
      [POND[0], POND[1], POND_R + 1.0],
      [WAT_SINGH[0], WAT_SINGH[1], 0.8],
      ...MOUNDS.map(([x, z, r]) => [x, z, r + 0.2] as [number, number, number]),
      ...KILN_SITES,
      // the canal and its laterals: nothing generated is built on them, in any era
      ...alongPath(KHLONG, 0.5, 0.55, 0)
        // Tiwanon crosses on its own bridge (Landmarks.tsx)
        .filter(([x, z]) => Math.hypot(x - TIWANON_BRIDGE[0], z - TIWANON_BRIDGE[1]) > 2.2)
        .map(([x, z, r]) => [x, z, r] as [number, number, number]),
      ...LATERAL_AT.flatMap((p) => [
        ...alongPath([[p.x, p.z], [p.x, p.z - LATERAL_N]], 0.6, 0.35, 0),
        ...alongPath([[p.x, p.z], [p.x, p.z + LATERAL_S]], 0.6, 0.35, 0),
      ]).map(([x, z, r]) => [x, z, r] as [number, number, number]),
      [STATION[0], STATION[1], 1.0],
    ],
    footprints: [
      ...MON_HOUSES.map((h, j) => ({fp: {rect: [h.x, h.z, 0.5, 0.46] as [number, number, number, number]}, from: h.built, label: `mon house ${j}`})),
      ...WAVE_HOUSES.map((h, j) => ({fp: {rect: [h.x, h.z, 0.5, 0.46] as [number, number, number, number]}, from: h.built, label: `bank house ${j}`})),
      ...RIBBON.map((b, j) => ({fp: {rect: [b.x, b.z, b.w, b.d] as [number, number, number, number]}, from: b.built, label: `phahon house ${j}`})),
      ...bands([[PHAHON_X, PHAHON_Z[0]], [PHAHON_X, PHAHON_Z[1]]], 0.7, 1951, 'phahonyothin'),
      ...FARMS.map((f, j) => ({fp: {rect: [f.x, f.z, 0.9, 0.9] as [number, number, number, number]}, from: f.early ? 1890 : f.built, label: `farmhouse ${j}`})),
      ...RANGSIT_BLOCKS.map((b, j) => ({fp: {rect: [b.x, b.z, b.w, b.d] as [number, number, number, number]}, from: b.built, label: `rangsit block ${j}`})),
      ...bands([[VIADUCT_X, 72], [VIADUCT_X, RED_STATION[1] - 1.2]], 0.7, 2019, 'red line viaduct'),
      ...bands([[RAIL_X, TILE.z0], [RAIL_X, TILE.z1]], 4.0, 1894, 'northern line'),
      {fp: {rect: [RAIL_X - 2.6, STATION[1], 4.4, 6.0] as [number, number, number, number]}, from: 1896, label: 'rangsit station'},
      {fp: {rect: [(TU.x0 + TU.x1) / 2, (TU.z0 + TU.z1) / 2, TU.x1 - TU.x0, TU.z1 - TU.z0] as [number, number, number, number]}, from: 1984, label: 'thammasat rangsit'},
    ],
    openGround: [
      // the campus is Thammasat's own buildings (Landmarks.tsx), not generated sprawl
      TU,
    ],
    urban: {from: 1915, rate: 0.22},
    // the sprawl stays in the river corridor and the town; the Rangsit end is its own blocks (Landmarks.tsx) and the field
    urbanBox: {x0: -26, x1: 30, z0: -46, z1: 70},
    sprawl: {height: 0.7, tall: 0.04},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(SAMPHAN, 0.5, 1930),
      ...segs(R346, 0.6, 1950, 0.4),
      ...segs(SAMKHOK_RD, 0.6, 1955, 0.5),
      ...segs(LATLUM, 0.6, 1958, 0.4),
      ...segs(TIWANON, 0.8, 1962, 0.4),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1e9, 1e9],
    finale: 'lanterns',
    life: {
      buffalo: [
        {x: 40, z: 60, r: 3, count: 4, from: 1900, to: 1975},
        {x: 58, z: 30, r: 3, count: 3, from: 1905, to: 1975},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: PathumThaniLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_pathumthani.wav',
  sky: {
    top: [
      [1640, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1640, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1640, '#8e9c52'], ...GROUND.filter(([y]) => y > 1700)],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.35 * (1 - Math.min(1, Math.max(0, (Y - 1768) / 200))),
  gloom: () => 0,
};
