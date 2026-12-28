import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {MahasarakhamLandmarks} from './Landmarks';
import {ACTORS, LAWN, RAJ_BLOCKS, MSU_BLOCKS, TOWN_HOUSES} from './actors';
import {
  CHAMPA, CHI, CHI_BRIDGE_AT, CHI_W, COVER_AT, COVER_S, KLC_DISCS, KUT, MAIN, MSU, NADUN, PILLAR, R2040, R213, R23SW,
  RAJABHAT, SETTLE_LANE, THAT_S, TILE, TOWN, WAT_MAHACHAI,
} from './places';
import {STORY} from './timeline';
import {PLAIN_GONE, POND_C, TOWN_GONE, TREES, VILLAGES} from './dress';

// World origin = the city pillar shrine of Maha Sarakham (places.ts), 100 m/unit, +x east, +z south: the town, the Chi,
// แก่งเลิงจาน, the campuses and the roads at true scale and place. The engine's `city` is the old town round the pillar
// (never walled: no wall, no moat); its ground clears in the found beat and the modern town spreads from the 1960s. The one
// far place is Na Dun at the tile's south edge: the oval moat of Champa Si (rivers[1]) and Phra That Na Dun east of it.
// The reliquary, the monks, the settlers, the stilt houses, the campuses, the find, the Phra That and the candles are in
// Landmarks.tsx.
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

// The counter reads "ราว" on every span with no sourced exact year and drops it on the four held years and the landing.
// The engine has only `approxBefore`, so the overlay's own yearAt(t) call is remembered and approxBefore answers for it:
// -1e9 (exact) inside a held beat and from the today beat on, 1e9 (ราว) everywhere else.
const EXACT = ['found', 'teach', 'nadun', 'univ'];
let lastT = 0;
const exactAt = (t: number) => t >= STORY.at('today')[0] || EXACT.some((id) => t >= STORY.at(id)[0] && t <= STORY.at(id)[1]);
const yearAt = (t: number) => {
  lastT = t;
  return STORY.yearAt(t);
};

export const MAHASARAKHAM: CityConfig = {
  id: 'mahasarakham',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'มหาสารคาม', sub: 'ตักสิลานคร เมืองการศึกษาแห่งอีสาน'},
    finale: {kicker: 'ราว พ.ศ. 1300 – 2569', title: 'มหาสารคาม', sub: 'ตักสิลานคร พุทธมณฑลอีสาน'},
    get approxBefore() {
      return exactAt(lastT) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // the Khorat plateau: flat paddy land, no hills
    peaks: [],
    // Champa Si's oval moat is a flat water ring in Landmarks.tsx (a closed river is cut as a deep channel with stone-coloured
    // banks and read as a stadium at close range); its ring is kept clear by the clearing and the open ground below
    rivers: [
      {path: CHI, width: CHI_W},
    ],
    // ถนนถีนานนท์ over the Chi: a timber bridge with the road, a concrete one as the town grows
    bridges: [{at: CHI_BRIDGE_AT, year: 1908, modernYear: 1966, river: 0}],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 6,
      hz: 6,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the found beat (held at 1865)
      moat: [1865.2, 1865.3],
      wall: [1865.2, 1865.3],
      gates: [1865.2, 1865.3],
      groundFrom: 1865.1,
    },
    gates: [],
    houses: {
      built: [1890, 80],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1962, 50],
      keepOut: [
        [PILLAR[0], PILLAR[1], 1.2],
        [WAT_MAHACHAI[0], WAT_MAHACHAI[1], 1.8],
        ...TOWN_HOUSES.map((h) => [h.x, h.z, 0.75] as [number, number, number]),
      ],
    },
    villages: {
      centers: [[-30, -18], [20, -18], [24, 16], [-16, 30], [30, 36], [-40, -36], [30, -8], [16, 30]],
      built: [1870, 40],
    },
    forestCity: 1865.3,
    clearings: [
      // the cover's field under the reliquary, Champa Si and the Na Dun park (open from the start)
      [COVER_AT[0], COVER_AT[1], COVER_S * 1.05, -1e9],
      [CHAMPA[0], CHAMPA[1], 5.5, -1e9],
      [NADUN[0], NADUN[1], 4.2, -1e9],
      // แก่งเลิงจาน and the kut
      ...KLC_DISCS.map(([x, z, r]) => [x, z, r + 0.6, -1e9] as [number, number, number, number]),
      ...alongPath(KUT, 1.2, 1.4, -1e9),
      // the settlers' track from Roi Et, inside the found beat
      ...alongPath(SETTLE_LANE, 1.2, 1.3, 1865.0),
      // the two campuses (teach beat, grow beat)
      [RAJABHAT[0], RAJABHAT[1], 4.6, 1961.8],
      [MSU[0], MSU[1], 4.4, 1967.8],
      [LAWN[0], LAWN[1], 2.6, 1967.8],
    ],
    paddies: [1868, 1900],
    sites: [
      [PILLAR[0], PILLAR[1], 0.8],
      [WAT_MAHACHAI[0], WAT_MAHACHAI[1], 1.4],
      [CHAMPA[0], CHAMPA[1], 1.4],
      [POND_C[0], POND_C[1], 2.6],
      [NADUN[0], NADUN[1], 2.6 * THAT_S],
      ...KLC_DISCS.map(([x, z, r]) => [x, z, r] as [number, number, number]),
    ],
    footprints: [
      // the ground dressing (dress.ts): the plain's trees until the modern town comes, the rest for good
      ...TREES.map((tr, j) => ({fp: {disc: [tr.x, tr.z, 0.35] as [number, number, number]}, ...(tr.zone === 'plain' ? {to: PLAIN_GONE[1]} : tr.zone === 'town' ? {to: TOWN_GONE[1]} : {}), label: `tree ${j}`})),
      ...VILLAGES.map((h, j) => ({fp: {disc: [h.x, h.z, 0.55] as [number, number, number]}, from: h.from, label: `village hut ${j}`})),
      ...RAJ_BLOCKS.map(([x, z, w, l], j) => ({fp: {rect: [x, z, w, l] as [number, number, number, number]}, from: 1962, label: `Rajabhat block ${j}`})),
      ...MSU_BLOCKS.map(([x, z, w, l], j) => ({fp: {rect: [x, z, w, l] as [number, number, number, number]}, from: 1968, label: `MSU block ${j}`})),
    ],
    openGround: [
      // แก่งเลิงจาน and its shore park
      {x0: -41, x1: -22, z0: 3, z1: 36},
      // the kut north-west of the town
      {x0: -12, x1: -2, z0: -18.5, z1: -12.5},
      // the far place: Na Dun is 55 km out, rice fields round Champa Si and the stupa's park; no sprawl south of the town
      {x0: TILE.x0, x1: TILE.x1, z0: 14, z1: TILE.z1},
      // the founding pond (กุดนางใย) east of the first town
      {x0: POND_C[0] - 2.8, x1: POND_C[0] + 2.8, z0: POND_C[1] - 2.2, z1: POND_C[1] + 2.0},
      // the campuses' lawns
      {x0: RAJABHAT[0] - 4, x1: RAJABHAT[0] + 4, z0: RAJABHAT[1] - 3.5, z1: RAJABHAT[1] + 3},
      {x0: MSU[0] - 3.4, x1: MSU[0] + 3.4, z0: MSU[1] - 3, z1: MSU[1] + 5},
    ],
    urban: {from: 1955, rate: 2.0},
    // the whole tile: outside the box the engine gives paddies urban = Infinity and ramp() a NaN colour (white squares)
    urbanBox: {x0: TILE.x0, x1: TILE.x1, z0: TILE.z0, z1: TILE.z1},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      // no build years were found: all inside the name beat (the counter runs 1866-1958 there) or the grow beat
      ...segs(MAIN, 0.7, 1900, 0.3),
      ...segs(R213, 0.6, 1907, 0.3),
      ...segs(R23SW, 0.6, 1915, 0.3),
      ...segs(R2040, 0.55, 1964, 0.3),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1866, 2026],
    finale: 'lanterns',
    life: {
      buffalo: [
        {x: 22, z: -20, r: 3, count: 4, from: 700, to: 2026},
        {x: -18, z: 28, r: 3, count: 4, from: 700, to: 2026},
        {x: 26, z: 34, r: 3, count: 3, from: 700, to: 2026},
      ],
      people: [],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: MahasarakhamLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_mahasarakham.wav',
  sky: {
    top: [
      [700, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [700, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[700, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1850) / 80))),
  gloom: () => 0,
};
