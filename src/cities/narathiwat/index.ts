import type {CityConfig} from '../../engine/types';
import {NarathiwatLandmarks} from './Landmarks';
import {ACTORS, BANK_CROWD, BEACHED, BUILDERS, FAMILIES, LINERS, PINES, RACKS, TOWN_LAMPS, VILLAGERS, VILLAGE_HOUSES} from './actors';
import {
  ARM, ARM_W, BANGNARA, BANGNARA_W, BULO, FLAG, HALL, KHAO_KONG, KOLOK, KONG_HILL, LANDING, MOSQUE, PALACE, PALACE_HILL, RD4055,
  RD4084, RD4136, RD42N, RD42S, SEA_CLEARINGS, TANYONG, TILE, TODAENG, TODAENG_R, TOWN, YONG, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 350 m/unit, +x east, +z south. The town on the west bank of แม่น้ำบางนรา by its
// mouth, the gulf over the tile's north-east, the Budo hills and the mosque at the west edge, เขากง south, เขาตันหยง and the
// palace east by อ่าวมะนาว, สุไหงโก-ลก and the peat swamp at the south edge on their bearing. No wall: the engine's `city` is
// the town round the pillar. At the cover the tile is forest and the gulf, with the giant kolek riding off the mouth.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const disc = (p: P, r: number) => [p[0], p[1], r] as [number, number, number];
const segDist = (x: number, z: number, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz);
};
const ROADS = [RD42N, RD42S, RD4084, RD4055, RD4136];
/** the engine's 4x4 paddy cells: none may touch the sea */
const WET_CELLS: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  for (let x = TILE.x0; x < TILE.x1; x += 4)
    for (let z = TILE.z0; z < TILE.z1; z += 4) {
      const wet = [0, 1, 2, 3, 4].some((i) => [0, 1, 2, 3, 4].some((j) => inSea(x + i, z + j)));
      const onRoad = ROADS.some((r) => r.slice(1).some((b, k) => segDist(x + 2, z + 2, r[k], b) < 0.7));
      if (wet && !onRoad) out.push([x + 2, z + 2, 0.4]);
    }
  return out;
})();

// "ราว" on the counter everywhere except the held exact years (2458, 2512, 2516) and the landing on today: the overlay
// reads approxBefore as the counter is drawn, after yearAt(t) for that frame, so a getter keyed on the last t asked does it
const EXACT: [number, number][] = [
  ...STORY.plan.filter((b) => b.years[1] - b.years[0] <= 0.46).map((b) => b.t),
  [STORY.at('today')[0], 1e9],
];
let lastT = 0;
const story = {
  captions: STORY.captions,
  eras: STORY.eras,
  yearAt: (t: number) => {
    lastT = t;
    return STORY.yearAt(t);
  },
  beat: STORY.beat,
  beats: STORY.beats,
  intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'นราธิวาส', sub: 'ปากน้ำบางนรา บ้านของเรือกอและ'},
  finale: {kicker: 'ราว พ.ศ. 2160 – 2569', title: 'นราธิวาส', sub: 'ทักษิณราชตำหนัก ชนรักศาสนา'},
  get approxBefore() {
    return EXACT.some(([a, b]) => lastT >= a && lastT <= b) ? -1e9 : 1e9;
  },
  duration: STORY.duration,
};

export const NARATHIWAT: CityConfig = {
  id: 'narathiwat',
  look: 'shader',
  story,
  layout: {
    tile: TILE,
    forest: '#4a8638',
    peaks: [
      // เทือกเขาบูโด at the west edge (เขาบูโล 659 m, เขายง 648 m; ×~1.2 so the range reads behind the mosque), the mosque on level
      // ground below them (1.7 r clear of it); the low hills of เขากง, the palace hill and เขาตันหยง (293 m)
      [BULO[0], BULO[1], 8.0, 4.0],
      [YONG[0], YONG[1], 7.5, 4.0],
      [-54.5, -21.5, 6.0, 3.6],
      [-53.0, -2.0, 5.0, 3.6],
      KONG_HILL,
      PALACE_HILL,
      [TANYONG[0], TANYONG[1], 2.8, 1.35],
    ],
    rivers: [
      // the first river carries the engine's generic boats: แม่น้ำบางนรา, then its arm behind หาดนราทัศน์
      {path: BANGNARA, width: BANGNARA_W},
      {path: ARM, width: ARM_W},
    ],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 5,
      hz: 5,
      outline: TOWN,
      // no wall is drawn (noWall); these years only clear the town's ground, inside the fishing beat (1780-1905)
      moat: [1792.3, 1792.4],
      wall: [1792.3, 1792.4],
      gates: [1792.3, 1792.4],
      groundFrom: 1792,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // บ้านมะนาลอ fills through the fishing beat (the counter runs 1780-1905)
      built: [1795, 100],
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      // the modern town inside the grow beat (1974-2008)
      modern: [1975, 30],
      keepOut: [
        [HALL[0], HALL[1], 1.2],
        [FLAG[0], FLAG[1], 0.5],
        [LANDING[0], LANDING[1], 0.7],
        ...VILLAGE_HOUSES.map(([x, z]) => [x, z, 0.4] as [number, number, number]),
        ...RACKS.map(([x, z]) => [x, z, 0.45] as [number, number, number]),
        ...LINERS.map(([x, z]) => [x, z, 0.25] as [number, number, number]),
        ...VILLAGERS.map(([x, z]) => [x, z, 0.2] as [number, number, number]),
        ...BANK_CROWD.map(([x, z]) => [x, z, 0.2] as [number, number, number]),
        ...TOWN_LAMPS.map(([x, z]) => [x, z, 0.2] as [number, number, number]),
        // the procession's way from the landing to the hall
        ...[[5.6, 0.5], [4.2, 0.9], [3.0, 1.2], [1.8, 1.4]].map(([x, z]) => [x, z, 0.5] as [number, number, number]),
      ],
    },
    villages: {
      // kampongs along the roads and the coast: ตะโละมาเนาะ by the mosque comes with it; the rest through the fishing beat
      centers: [[-31.0, 4.4], [-14.0, 8.6], [4.0, 19.5], [10.6, 27.2], [-14.6, 31.0], [-25.0, 43.6], [30.0, 22.5], [-44.0, -22.0], [-20.0, -24.0], [-36.0, 20.0], [24.0, 32.0]],
      built: [1790, 1890],
    },
    forestCity: 1790,
    clearings: [
      ...SEA_CLEARINGS,
      // the mosque's ground, cleared in its own beat; the hall, the landing, the procession's way (before the naming)
      [MOSQUE[0] - 0.6, MOSQUE[1] + 0.3, 3.4, 1618],
      [MOSQUE[0] + 2.4, MOSQUE[1] + 0.6, 2.4, 1618],
      [MOSQUE[0] - 3.0, MOSQUE[1] + 0.8, 1.4, 1618],
      [HALL[0], HALL[1], 1.4, 1795],
      [LANDING[0], LANDING[1], 1.0, 1795],
      ...[[5.6, 0.5], [4.2, 0.9], [3.0, 1.2], [1.8, 1.4]].map(([x, z]) => [x, z, 0.8, 1795] as [number, number, number, number]),
      // the village bank at the mouth
      ...VILLAGE_HOUSES.map(([x, z]) => [x, z, 0.5, 1785] as [number, number, number, number]),
      ...RACKS.map(([x, z]) => [x, z, 0.5, 1785] as [number, number, number, number]),
      // เขากง's crown and its path (the temple there dates from ราว 2421) and the palace hill, cleared in the fishing beat so no
      // tree falls on a counter jump
      [KHAO_KONG[0], KHAO_KONG[1], 1.9, 1880],
      [KHAO_KONG[0] + 1.6, KHAO_KONG[1] + 0.4, 1.2, 1880],
      [-4.4, 17.4, 0.6, 1880],
      [-4.8, 16.9, 0.6, 1880],
      [PALACE[0], PALACE[1], 2.0, 1890],
      [22.6, 4.6, 0.8, 1890],
      // หาดนราทัศน์'s sand and its casuarinas (open sand, always)
      ...PINES.map(([x, z]) => [x, z, 0.35, -1e9] as [number, number, number, number]),
      ...FAMILIES.map(([x, z]) => [x, z, 0.3, -1e9] as [number, number, number, number]),
      ...BEACHED.map(([x, z]) => [x, z, 0.4, -1e9] as [number, number, number, number]),
      // the far places at the south edge: สุไหงโก-ลก's roofs come in the grow beat; the peat swamp stays forest
      [KOLOK[0], KOLOK[1], 2.2, 1980],
    ],
    paddies: [1850, 1880],
    sites: [
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      ...WET_CELLS,
      [MOSQUE[0] - 0.5, MOSQUE[1], 2.0],
      ...BUILDERS.map((p) => disc(p, 0.2)),
      disc(HALL, 1.1),
      disc(KHAO_KONG, 1.2),
      disc(PALACE, 1.4),
      disc(TODAENG, TODAENG_R),
      ...VILLAGE_HOUSES.map((p) => disc(p, 0.3)),
      ...RACKS.map((p) => disc(p, 0.4)),
      ...PINES.map((p) => disc(p, 0.25)),
      ...FAMILIES.map((p) => disc(p, 0.15)),
      ...BEACHED.map((p) => disc(p, 0.4)),
      ...BANK_CROWD.map((p) => disc(p, 0.12)),
    ],
    footprints: [],
    openGround: [
      {x0: HALL[0] - 1.2, x1: HALL[0] + 1.6, z0: HALL[1] - 0.8, z1: HALL[1] + 0.8},
      // the peat swamp: never built over
      {x0: TODAENG[0] - TODAENG_R, x1: TODAENG[0] + TODAENG_R, z0: TODAENG[1] - TODAENG_R, z1: TODAENG[1] + TODAENG_R},
    ],
    // late, so the forest the sprawl clears (from urban.from - 25) falls inside the grow beat and after, never on a counter jump
    urban: {from: 2000, rate: 1.0},
    urbanBox: {x0: -5, x1: 8, z0: -5, z1: 9},
    sprawl: {height: 0.45, tall: 0.02},
    highRise: 2000,
    towers: [],
    roads: [
      // the old tracks to ระแงะ and บาเจาะ, laid out at the end of the fishing beat; ทล.4136 up the coast in the grow beat
      ...segs(RD42N, 0.45, 1898),
      ...segs(RD42S, 0.45, 1898),
      ...segs(RD4084, 0.45, 1898),
      ...segs(RD4055, 0.4, 1898),
      ...segs(RD4136, 0.4, 1985, 1.5),
    ],
    ringRoadYear: 1e9,
    cars: [1976, 2026],
    boats: [1790, 2026],
    // the finale: many small lanterns rising over the town and the hills behind it, ~30 out from the closing camera, so they
    // stay small, never near the lens, and the kolek (8 out) stands in front of them
    finale: 'lanterns',
    finaleAt: [-8.6, 5.9],
    finaleSpread: 0.35,
    life: {
      buffalo: [
        {x: -14, z: 8.6, r: 2.5, count: 4, from: 1850, to: 1990},
        {x: -31, z: 4.4, r: 2.5, count: 3, from: 1850, to: 1990},
      ],
      people: [],
      stalls: [],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: NarathiwatLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_narathiwat.wav',
  // light changes run inside moving beats only: the gulf's clear morning through the fishing beat, the town's warm noon in the
  // grow beat (1974-2008), dusk inside the payoff (2017-2025.5)
  sky: {
    top: [
      [1610, '#5f9fcf'],
      [2017, '#5f9fcf'],
      [2025.5, '#5f74b0'],
    ],
    bottom: [
      [1610, '#e6e2c4'],
      [1780, '#e6e2c4'],
      [1905, '#e2eed9'],
      [1974, '#e2eed9'],
      [2008, '#d3e8f7'],
      [2017, '#d3e8f7'],
      [2025.5, '#f6b886'],
    ],
    ground: [
      [1610, '#a2a866'],
      [1780, '#a2a866'],
      [1905, '#98a462'],
      [1974, '#98a462'],
      [2008, '#8f9a7f'],
    ],
  },
  // a forest-and-sea opening reads dark: extra sky fill until the town is up, eased out in the fishing beat
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1780) / 120))),
  gloom: () => 0,
};
