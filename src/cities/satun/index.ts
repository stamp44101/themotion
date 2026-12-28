import type {CityConfig} from '../../engine/types';
import {SatunLandmarks} from './Landmarks';
import {ACTORS, CROWD, FOSSIL_PEOPLE, ISTANA, KAMPUNG, LINERS, PARK_PIER, PB_LIGHTS, PILE, SHOPS} from './actors';
import {
  ADANG, FLAG, FOSSIL, ISLANDS, KHAOYAI, KHUANDON, KUDEN, LANDING, LANGU, LIPE, MAMBANG, MAMBANG_W, MARKET, MOSQUE, RAWI, PAKBARA, PARK_HQ, PB_ROOT, RD404, RD406,
  RD4051, RD_TML, SEA_CLEARINGS, TAMMALANG, TILE, TOWN, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the town by คฤหาสน์กูเด็น (places.ts), 600 m/unit, +x east, +z south. The town on คลองมำบัง at the tile's
// east edge, the canal down to the sea at ตำมะลัง; the bay and its karst islets west, เกาะตะรุเตา filling the south-west, ปากบารา
// and เกาะเขาใหญ่ (the geopark) in the north-west, all at true scale and on their real bearings (OSM). เกาะหลีเป๊ะ (47 km out)
// is a far islet at the west edge on its bearing from ปากบารา. No wall: the engine's `city` is the town round the mansion.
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
const ROADS = [RD406, RD404, RD4051, RD_TML];
/** the engine's 4x4 paddy cells and building lots: none may touch the sea */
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
/** the canal's banks: no house in the water */
const CANAL: [number, number, number][] = MAMBANG.slice(1).flatMap((b, i) => {
  const a = MAMBANG[i];
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.6));
  return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, MAMBANG_W * 0.75] as [number, number, number]);
});
/** a land point near `p` (villages are drawn inland of their pier pins) */
const inland = (p: P, dx: number, dz: number): P => {
  let q: P = p;
  for (let k = 0; k < 40 && inSea(q[0], q[1]); k++) q = [q[0] + dx * 0.25, q[1] + dz * 0.25];
  return [q[0] + dx, q[1] + dz];
};

// the counter reads "ราว" everywhere but on the three sourced days (2452, 2517, 2561) and on today: yearAt remembers the last
// year it gave (the overlay reads approxBefore right after it)
const HOLDS = [1909, 1974, 2018];
let lastY = 1780;
const yearAt = (t: number) => (lastY = STORY.yearAt(t));
const exact = (Y: number) => Y >= 2025.5 || HOLDS.some((h) => Y >= h - 0.01 && Y <= h + 0.46);

export const SATUN: CityConfig = {
  id: 'satun',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'สตูล', sub: 'ทะเลอันดามัน หินอายุ 470 ล้านปี'},
    finale: {kicker: 'ราว พ.ศ. 2351 – 2569', title: 'สตูล', sub: 'สงบ สะอาด ธรรมชาติบริสุทธิ์'},
    get approxBefore() {
      return exact(lastY) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    forest: '#4a8638',
    peaks: [
      // เกาะตะรุเตา's ridge (เขาหัวกาหมาก, 708 m, the highest, ×7 so it stands 8.2 high), each peak's 1.7 r inside the island
      [-78.1, 3.5, 8.2, 4.0],
      [-77.1, -2.5, 6.2, 3.2],
      [-75.1, 8.5, 6.4, 3.4],
      [-75.6, -7.5, 5.0, 2.5],
      [-74.8, 11.5, 4.8, 2.6],
      [-75.1, -11.8, 3.4, 1.7],
      [-75.6, 16.5, 3.6, 1.5],
    ],
    rivers: [{path: MAMBANG, width: MAMBANG_W}],
    // ถนนศุลกานุกูล crosses คลองมำบัง above its mouth on the way to ตำมะลัง (17.9 units along the canal from its head)
    bridges: [{at: 17.9, year: 1983, modernYear: 1992}],
    noMoat: true,
    noWall: true,
    city: {
      hx: 4,
      hz: 4,
      outline: TOWN,
      // no wall is drawn (noWall); these years only clear the town's ground, all before the clip starts
      moat: [1700.3, 1700.4],
      wall: [1700.3, 1700.4],
      gates: [1700.3, 1700.4],
      groundFrom: 1700.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the town fills from the founding through the mansion's years (the counter runs 1803-1903)
      built: [1806, 110],
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1965, 40],
      keepOut: [
        ...CANAL,
        [KUDEN[0], KUDEN[1], 1.2],
        [MOSQUE[0], MOSQUE[1], 1.0],
        [FLAG[0], FLAG[1], 0.5],
        [LANDING[0], LANDING[1], 0.6],
        [ISTANA[0], ISTANA[1], 0.9],
        [PILE[0], PILE[1], 0.4],
        ...KAMPUNG.map(([x, z]) => [x, z, 0.4] as [number, number, number]),
        ...LINERS.map(([x, z]) => [x, z, 0.25] as [number, number, number]),
        ...CROWD.map(([x, z]) => [x, z, 0.2] as [number, number, number]),
        ...SHOPS.map((h) => [h.x, h.z, 0.36] as [number, number, number]),
        [MARKET[0], MARKET[1], 1.0],
      ],
    },
    villages: {
      // fishing villages on the coast (ปากบารา, ละงู, ตำมะลัง) and the rubber-country towns inland (ควนโดน)
      centers: [inland(PAKBARA, 0, -1), LANGU, inland(TAMMALANG, 0.3, -1), KHUANDON, [-20, -33], [-8, -10]],
      built: [1700, 1800],
    },
    forestCity: 1700,
    clearings: [
      ...SEA_CLEARINGS,
      [KUDEN[0], KUDEN[1], 1.3, 1700],
      [MOSQUE[0], MOSQUE[1], 1.1, 1700],
      [FLAG[0], FLAG[1] + 0.6, 1.2, 1700],
      [LANDING[0], LANDING[1], 0.9, 1700],
      [ISTANA[0], ISTANA[1], 1.0, 1700],
      [MARKET[0], MARKET[1], 1.1, 1700],
      ...SHOPS.map((h) => [h.x, h.z, 0.4, 1700] as [number, number, number, number]),
      ...KAMPUNG.map(([x, z]) => [x, z, 0.5, 1700] as [number, number, number, number]),
      // the park's pier and office on เกาะตะรุเตา, the geopark's fossil bay, ปากบารา's pier and its lights
      [PARK_PIER[0][0], PARK_PIER[0][1], 0.7, 1700],
      [PARK_HQ[0], PARK_HQ[1], 0.7, 1700],
      [FOSSIL[0], FOSSIL[1], 0.7, -1e9],
      [PB_ROOT[0], PB_ROOT[1], 0.8, 1700],
      ...PB_LIGHTS.map(([x, z]) => [x, z, 0.4, 1985] as [number, number, number, number]),
    ],
    // Satun is rubber, oil-palm and fishing country; no paddy squares on this tile
    paddies: [2100, 2101],
    sites: [
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      ...WET_CELLS,
      // the small islands (no hut on a rock); เกาะตะรุเตา is a national park and stays forest
      ...ISLANDS.slice(1).map((i) => {
        const cx = i.reduce((s, p) => s + p[0], 0) / i.length;
        const cz = i.reduce((s, p) => s + p[1], 0) / i.length;
        return [cx, cz, 0.6] as [number, number, number];
      }),
      disc(KUDEN, 1.0),
      disc(MOSQUE, 0.9),
      disc(KHAOYAI, 1.2),
      disc(FOSSIL, 0.5),
      disc(PARK_HQ, 0.5),
      disc(MARKET, 0.9),
      ...SHOPS.map((h) => disc([h.x, h.z], 0.25)),
      disc(LIPE, 1.1),
      disc(ADANG, 1.9),
      disc(RAWI, 1.5),
      ...FOSSIL_PEOPLE.map((p) => disc(p, 0.1)),
    ],
    footprints: [],
    openGround: [
      // the mansion's lawn and the flag
      {x0: KUDEN[0] - 1.0, x1: FLAG[0] + 0.8, z0: KUDEN[1] - 0.9, z1: FLAG[1] + 1.8},
    ],
    // the mainland round the town builds up; the islands stay forest (Tarutao national park since 2517)
    urban: {from: 1965, rate: 2.5},
    urbanBox: {x0: -5, x1: 5, z0: -6, z1: 6},
    sprawl: {height: 0.4, tall: 0.01},
    highRise: 2005,
    towers: [],
    roads: [
      ...segs(RD406, 0.5, 1977),
      ...segs(RD404, 0.45, 1980),
      ...segs(RD4051, 0.4, 1982),
      ...segs(RD_TML, 0.4, 1983),
    ],
    ringRoadYear: 1e9,
    cars: [1978, 2026],
    boats: [1780, 2026],
    // many small lanterns rise behind เกาะเขาใหญ่'s spires, as seen from the closing camera (az ≈ -40: behind is north-east)
    finale: 'lanterns',
    finaleAt: [KHAOYAI[0] + 1.3 + 0.64 * 12 - 2.4, KHAOYAI[1] - 0.7 - 0.77 * 12],
    finaleSpread: 0.42,
    life: {
      buffalo: [{x: KHUANDON[0] - 1, z: KHUANDON[1] + 2, r: 2.0, count: 3, from: 1780, to: 1985}],
      people: [],
      stalls: [],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: SatunLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_satun.wav',
  // every colour change runs inside a beat whose counter moves slowly: the town's beats (1803-1903), the grow beat (1975-1997)
  // and the landing (2025.6-2026), which warms toward dusk
  sky: {
    top: [
      [1780, '#5f9fcf'],
      [1975, '#5f9fcf'],
      [1997, '#4a8ed6'],
      [2025.6, '#4a8ed6'],
      [2026, '#5a72b0'],
    ],
    bottom: [
      [1780, '#e6e2c4'],
      [1803, '#e6e2c4'],
      [1903, '#e2eed9'],
      [1975, '#e2eed9'],
      [1997, '#d3e8f7'],
      [2025.6, '#e8d8c0'],
      [2026, '#f4b884'],
    ],
    ground: [
      [1780, '#a2a866'],
      [1803, '#a2a866'],
      [1903, '#98a462'],
      [1975, '#98a462'],
      [1997, '#8f9a7f'],
    ],
  },
  // a forest-and-sea opening reads dark: extra sky fill until the town is up, eased out across the town's beats
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1803) / 90))),
  gloom: () => 0,
};
