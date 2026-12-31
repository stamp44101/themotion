import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {ChumphonLandmarks} from './Landmarks';
import {TOWN_HOUSES, ACTORS, BANK_N, MOORINGS, RAIL_BRIDGE, SEAT, SETTLE_CLEAR, TENTS, along, atAlong, lengthOf} from './actors';
import {
  CAMP, ISLANDS, MONUMENT, NIGHT_MARKET, OLD_TOWN, PAKNAM, PILLAR, RAIL, RIVER_LOW, RIVER_MID, RIVER_UP, ROAD_NORTH,
  ROAD_PAKNAM, ROAD_SAIRI, ROAD_SOUTH, SEA_CLEARINGS, SHIP, SHRINE, STATION, TILE, KHLONG, riverBetween, W_LOW, W_MID, W_UP, inSea,
} from './places';
import {EXACT, STORY} from './timeline';

// World origin = the city pillar (places.ts), 100 m/unit, +x east, +z south; true scale to 3.4 km, drawn closer beyond it on
// the real bearings (ปากน้ำ, หาดทรายรี). No wall: the engine's `city` is the old town between the Tha Taphao and the
// railway, filled with houses through the town beat. The gulf is one flat shape (Landmarks.tsx).
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const strip = (pts: P[], r: number, year: number, step = 1.2): [number, number, number, number][] =>
  pts.slice(1).flatMap((b, i) => {
    const a = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    return Array.from({length: n}, (_, j) => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, r, year] as [number, number, number, number]);
  });
/** the old road north: OSM's back-and-forth at the junction taken out, and moved 0.8 off the railway it runs beside */
const ROAD_N: P[] = [[-1.5, -10.6], ROAD_NORTH[1], ...ROAD_NORTH.slice(4).map(([x, z]) => [x + 0.57, z + 0.57] as P)];
/** the railway in bands, broken where it bridges the Tha Taphao (a footprint on water fails occupancy) */
const RAIL_L = lengthOf(RAIL);
const BR_D = atAlong(RAIL, RAIL_BRIDGE);
const railPt = (d: number): P => {
  const p = along(RAIL, d);
  return [p.x, p.z];
};
const RAIL_BANDS: [P, P][] = (() => {
  const cuts = [0, ...RAIL.slice(1, -1).map((p) => atAlong(RAIL, p)), RAIL_L];
  const out: [P, P][] = [];
  for (let i = 1; i < cuts.length; i++) {
    const [a, b] = [cuts[i - 1], cuts[i]];
    if (b <= BR_D - 1.3 || a >= BR_D + 1.3) out.push([railPt(a), railPt(b)]);
    else {
      if (a < BR_D - 1.3) out.push([railPt(a), railPt(BR_D - 1.3)]);
      if (b > BR_D + 1.3) out.push([railPt(BR_D + 1.3), railPt(b)]);
    }
  }
  return out;
})();
const ROAD_W: P[] = [[3.1, 3.5], [-7.0, 3.5], [-20.1, -6.0], [-29.8, -9.0]];

// The counter reads ราว except on the four sourced holds and the landing on today (the engine has only `approxBefore`, a
// year: the story remembers the second its counter was last asked for, and the getter answers for that second).
let lastT = 0;
const yearAt = (t: number) => {
  lastT = t;
  return STORY.yearAt(t);
};
// once the counter shows today's year (it rounds 2025.5 up to 2569 just before the today beat), it is exact too
const exactAt = (t: number) => EXACT.some(([a, b]) => t >= a - 1e-6 && t <= b + 1e-6) || STORY.yearAt(t) >= 2025.5;

export const CHUMPHON: CityConfig = {
  id: 'chumphon',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ชุมพร', sub: 'ประตูสู่ภาคใต้ เมืองเสด็จเตี่ย'},
    finale: {kicker: 'ราว พ.ศ. 2300 – 2569', title: 'ชุมพร', sub: 'ไหว้เสด็จในกรม แลหาดทรายรี'},
    get approxBefore() {
      return exactAt(lastT) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [
      // [x, z, height, radius]: the islands, the knoll of the shrine at หาดทรายรี, the hills of the west edge (the ranges
      // toward Ranong) and the low hills behind the coast
      ...ISLANDS.map((i) => [i.c[0], i.c[1], i.h, i.r * 0.9] as [number, number, number, number]),
      [SHRINE[0] - 0.2, SHRINE[1] - 0.3, 0.55, 1.0],
      [-34, -30, 4.2, 7],
      [-35, -8, 3.4, 6],
      [-34, 18, 3.8, 7],
      [-34, 46, 4.4, 7],
      [-30, 70, 3.6, 6],
      [40, 60, 1.6, 4],
      [52, 70, 1.2, 3.5],
    ],
    rivers: [
      {path: RIVER_UP, width: W_UP},
      {path: RIVER_MID, width: W_MID},
      {path: RIVER_LOW, width: W_LOW},
      // drawn 90 m wide (the real khlong is ~35 m): at 0.35 the engine's bank strips met over it and the bridge read dry
      {path: KHLONG, width: 0.9},
    ],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 7,
      hz: 7,
      outline: OLD_TOWN,
      // no wall is drawn (noWall); these years only clear the old town's ground for the town beat
      moat: [1799.3, 1799.4],
      wall: [1799.3, 1799.4],
      gates: [1799.3, 1799.4],
      groundFrom: 1799.2,
    },
    gates: [],
    rail: undefined,
    trains: [],
    houses: {
      // the town fills through the town beat (the counter runs 2343-2455)
      built: [1801, 110],
      // engine work-around (Pattani, Prachuap): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1950, 60],
      keepOut: [
        [PILLAR[0], PILLAR[1], 0.6],
        [SEAT[0], SEAT[1], 1.2],
        [STATION[0] - 0.2, STATION[1], 1.6],
        [NIGHT_MARKET[0], NIGHT_MARKET[1], 0.6],
        ...TENTS.map(([x, z]) => [x, z, 0.5] as [number, number, number]),
      ],
    },
    villages: {
      // fishing and orchard villages along the river, the coast and the plain
      centers: [[-14, -22], [8, -34], [-18, 12], [6, 24], [22, 40], [36, 8], [-20, 44], [14, 56], [46, 52]],
      built: [1700, 1800],
    },
    forestCity: 1799,
    clearings: [
      ...SEA_CLEARINGS,
      // the muster camp and the field of 2328 (open bank between the river and the town site)
      [CAMP[0] + 1.0, CAMP[1], 3.4, -1e9],
      [-8.0, -6.0, 2.6, -1e9],
      [-14.5, -6.4, 3.2, -1e9],
      [-20.5, -7.0, 2.4, -1e9],
      [-26.0, -7.4, 2.4, -1e9],
      // the Burmese road in from the west, and the river through the town (so its boats are not behind the trees)
      ...strip([[-30.5, -7.6], [-22, -7.0], [-16.4, -6.2], [-12.4, -6.0]], 1.6, -1e9),
      ...strip([[-30.5, -3.2], [-22, -4.0], [-16.4, -4.6], [-13.6, -3.8]], 1.6, -1e9),
      // the payoff's last, low look east across the beach park to the shrine and the ship (no trees in the lens)
      ...strip([[SHRINE[0] - 1.5, SHRINE[1] + 1.2], [SHRINE[0] - 15, SHRINE[1] + 4.0]], 2.6, -1e9),
      ...strip(riverBetween([-6.5, -15.3], [2.2, 5.9]), 1.1, -1e9),
      ...strip(SETTLE_CLEAR, 1.2, -1e9),
      // the river landing and the walk up from it
      [-2.6, -1.4, 1.6, -1e9],
      [-4.6, -3.0, 1.4, -1e9],
      // the railway's corridor, cleared in the town beat before the line is laid (2459)
      ...strip(RAIL, 0.9, 1905),
      // the beach and knoll at หาดทรายรี, the road to the bridge and the bridge itself
      [SHRINE[0] - 0.3, SHRINE[1] + 0.6, 2.4, -1e9],
      [SHIP[0], SHIP[1], 2.6, -1e9],
      [MONUMENT[0], MONUMENT[1] + 0.6, 2.4, 1930],
      [32.5, 22.0, 1.8, 1930],
      [32.8, 26.0, 1.6, 1930],
      // ปากน้ำ's waterfront
      [PAKNAM[0] - 2.4, PAKNAM[1] + 2.4, 2.6, 1950],
    ],
    paddies: [1700, 1800],
    sites: [
      // the sea (no hut or block on it)
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      [SEAT[0], SEAT[1], 1.0],
      [STATION[0] - 0.2, STATION[1], 0.9],
      [SHRINE[0], SHRINE[1], 1.6],
      [SHIP[0], SHIP[1], 2.4],
      [MONUMENT[0], MONUMENT[1], 0.6],
      [CAMP[0] + 1.0, CAMP[1], 2.6],
    ],
    footprints: [
      // the new town's houses of the town beat (Landmarks), and the land end of its landing
      ...TOWN_HOUSES.map(([x, z]) => ({fp: {rect: [x, z, 1.0, 0.9] as [number, number, number, number]}, from: 1800, label: 'town house'})),
      {fp: {band: [[-0.9, 0.55], [-1.5, 0.52], 0.5] as [[number, number], [number, number], number]}, from: 1800, label: 'town landing'},
      // the railway's corridor, kept free of houses from the town's start; it leaves a gap where it bridges the Tha Taphao
      ...RAIL_BANDS.map(([a, b], i) => ({fp: {band: [a, b, 0.9] as [[number, number], [number, number], number]}, from: 1800, label: `railway ${i}`})),
      {fp: {rect: [STATION[0] - 0.2, STATION[1], 0.9, 1.6] as [number, number, number, number]}, from: 1916, label: 'station'},
      {fp: {rect: [SEAT[0], SEAT[1], 1.4, 0.9] as [number, number, number, number]}, from: 1895, label: 'the monthon seat'},
      ...MOORINGS.map(([x, z], i) => ({
        fp: {band: [[x + BANK_N[0] * 1.7, z + BANK_N[1] * 1.7], [x + BANK_N[0] * 0.75, z + BANK_N[1] * 0.75], 0.5] as [[number, number], [number, number], number]},
        from: 1950,
        label: `pier ${i}`,
      })),
    ],
    openGround: [
      // the beach and the shrine's grounds at หาดทรายรี
      {x0: SHRINE[0] - 3.0, x1: SHRINE[0] + 2.0, z0: SHRINE[1] - 2.0, z1: SHIP[1] + 2.2},
      // the lawn west of the shrine, the finale's foreground
      {x0: SHRINE[0] - 15, x1: SHRINE[0] - 3.0, z0: SHRINE[1] - 1.2, z1: SHRINE[1] + 6.0},
      // the field below the town where the armies met (today a park and the river front)
      {x0: -9.6, x1: -6.4, z0: -8.6, z1: -3.6},
    ],
    urban: {from: 1950, rate: 0.18},
    // the built-up land today: the town between the river and the railway, the plain round it and out along the roads
    // east to ปากน้ำ and หาดทรายรี (the sea and the shrine's grounds stay open: sites, openGround)
    urbanBox: {x0: -22, x1: 60, z0: -30, z1: 52},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.02},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(ROAD_N, 0.6, 1905),
      ...segs(ROAD_W, 0.5, 1930),
      ...segs(ROAD_SOUTH, 0.6, 1930, 0.3),
      ...segs(ROAD_PAKNAM, 0.6, 1930, 0.3),
      // to the beach road behind หาดทรายรี, stopping short of the shrine's grounds
      ...segs([...ROAD_SAIRI.slice(0, -1), [59.6, 56.6]], 0.5, 1950),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1700, 2026],
    finale: 'lanterns',
    // the lanterns rise over the gulf behind the shrine and the ship, as the closing camera (west of the shrine, looking
    // east) sees them: centred ~15 units out to sea, spread narrowed to stay over the water and off the subject
    finaleAt: [80, 58],
    finaleSpread: 0.6,
    life: {
      buffalo: [
        {x: -18, z: 8, r: 3, count: 4, from: 1700, to: 1980},
        {x: 8, z: 26, r: 3, count: 3, from: 1700, to: 1990},
      ],
      people: [{x: NIGHT_MARKET[0], z: NIGHT_MARKET[1], r: 1.2, count: 14, from: 1990, to: 2027}],
      stalls: [{x: NIGHT_MARKET[0], z: NIGHT_MARKET[1] + 0.3, r: 0.9, count: 8, from: 1990, to: 2027}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: ChumphonLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_chumphon.wav',
  sky: {
    top: [
      [1750, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1750, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1750, '#9aa864'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1840) / 80))),
  gloom: () => 0,
};
