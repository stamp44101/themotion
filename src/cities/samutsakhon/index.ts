import type {CityConfig} from '../../engine/types';
import {ROW_SITES, SamutSakhonLandmarks} from './Landmarks';
import {ACTORS, BERTHS, HAMLET_HOUSES, HAMLET_TREES, PORT_HOUSES, PORT_STALLS, PORT_TREES, TRACK_T, campAt, DIG_T0, DIG_T1, GANGS, DUSK_MOUNDS, GODOWN, STOCKADE, STOCKADE_R, JETTY, PANS, RAIL_L, SHEDS, TC_JETTY, WINDMILLS, along, lengthOf} from './actors';
import {
  BAN_LAEM, CANAL_W, CUT, FORT, HERO_AT, KHOKKHAM, KHOKKHAM_OLD, MAHACHAI_CANAL, MARKET, MOUND_R, OLD_W, PIER_MC, RAIL, RAKER_AT, RD35,
  RD_TOWN, SALT_EAST, SALT_WEST, SEA_CLEARINGS, STATION, TALAY_THAI, THACHALOM, THACHIN, THACHIN_W, TILE, TOWN, inSea,
} from './places';
import {STORY} from './timeline';

// World origin = the city pillar (places.ts), 200 m/unit, +x east, +z south. Mahachai on the north-east bank of the Tha Chin's
// last bend with ท่าฉลอม across it, the mouth and อ่าวมหาชัย to the south, คลองมหาชัย east-north-east to the old โคกขาม loop,
// the Tha Chin line in from the north-east, ถนนพระรามที่ 2 across the north, the salt pans along the coast either side of the
// mouth; all at true scale and on their real bearings (OSM). No wall: the engine's `city` is the old town round the pillar.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
/** discs along a path, every `step`; `year` may vary along it (0..1 of the path) */
const strip = (pts: P[], r: number, year: (u: number) => number, step = 0.9): [number, number, number, number][] => {
  const L = lengthOf(pts);
  const n = Math.max(1, Math.ceil(L / step));
  return Array.from({length: n + 1}, (_, j) => {
    const p = along(pts, (j / n) * L);
    return [p.x, p.z, r, year(j / n)] as [number, number, number, number];
  });
};
const disc = (p: P | {x: number; z: number}, r: number) => (Array.isArray(p) ? [p[0], p[1], r] : [p.x, p.z, r]) as [number, number, number];
const segDist = (x: number, z: number, a: P, b: P) => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz);
};
/** the engine's 4x4 paddy cells: none may touch the sea */
const WET_CELLS: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  for (let x = TILE.x0; x < TILE.x1; x += 4)
    for (let z = TILE.z0; z < TILE.z1; z += 4) {
      const wet = [0, 1, 2, 3, 4].some((i) => [0, 1, 2, 3, 4].some((j) => inSea(x + i, z + j)));
      const onRoad = [RD35, RD_TOWN].some((r) => r.slice(1).some((b, k) => segDist(x + 2, z + 2, r[k], b) < 0.7));
      if (wet && !onRoad) out.push([x + 2, z + 2, 0.4]);
    }
  return out;
})();
/** the canal east of the cut was there before the dig (the old route toward คลองด่าน): an engine river; the cut is drawn by
 *  Landmarks as it is dug */
const CANAL_EAST: P[] = MAHACHAI_CANAL.slice(0, MAHACHAI_CANAL.length - 1);
const CUT_L = lengthOf(CUT);
const RAIL_ALL = RAIL_L;

// "ราว" on the counter for every era without a sourced exact date; the exact year only in the Rama II hold (1 Apr 2516) and on
// the landing (today). Overlay reads story.yearAt(t) before story.approxBefore, so the getter knows which second it is.
let lastT = 0;
const yearAt = (t: number) => {
  lastT = t;
  return STORY.yearAt(t);
};
const exact = () => {
  const [r0, r1] = STORY.at('road');
  return (lastT >= r0 && lastT <= r1) || lastT >= STORY.at('today')[0];
};

export const SAMUTSAKHON: CityConfig = {
  id: 'samutsakhon',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'สมุทรสาคร', sub: 'มหาชัย เมืองนาเกลือ ปากแม่น้ำท่าจีน'},
    finale: {kicker: 'ราว พ.ศ. 2091 – 2569', title: 'สมุทรสาคร', sub: 'เมืองประมง ดงโรงงาน ลานเกษตร'},
    get approxBefore() {
      return exact() ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    forest: '#4a8638',
    // the delta is flat: no hills
    peaks: [],
    rivers: [
      // the first river carries the engine's generic boats: แม่น้ำท่าจีน
      {path: THACHIN, width: THACHIN_W},
      {path: CANAL_EAST, width: CANAL_W},
      {path: KHOKKHAM_OLD, width: OLD_W},
    ],
    bridges: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 3,
      hz: 2,
      outline: TOWN,
      // no wall is drawn (noWall); these years only clear the town's ground, before the clip starts
      moat: [1530.3, 1530.4],
      wall: [1530.3, 1530.4],
      gates: [1530.3, 1530.4],
      groundFrom: 1530.2,
    },
    gates: [],
    // the Tha Chin line runs on a diagonal, which the engine's axis rail cannot draw: Landmarks draws it and its train
    rail: undefined,
    trains: [],
    houses: {
      // บ้านท่าจีน from the port's time on, filling through the canal and salt centuries
      built: [1544, 340],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN, which hides it
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1975, 45],
      keepOut: [
        ...strip([JETTY[0], [0.9, 0.1], GODOWN], 0.35, () => 0).map(([x, z, r]) => [x, z, r] as [number, number, number]),
        [STATION[0], STATION[1], 0.9],
        [MARKET[0], MARKET[1] - 0.6, 0.9],
        [FORT[0], FORT[1], 0.6],
        ...ROW_SITES.map((s) => [s.x, s.z, 0.38] as [number, number, number]),
        ...SHEDS.map((s) => [s.x, s.z, 0.8] as [number, number, number]),
        ...strip(CUT, 0.75, () => 0, 0.8).map(([x, z, r]) => [x, z, r] as [number, number, number]),
        ...strip(RAIL, 0.4, () => 0, 0.8).map(([x, z, r]) => [x, z, r] as [number, number, number]),
      ],
    },
    villages: {
      // ท่าฉลอม across the river, ตลาดทะเลไทย, the hamlets along the river and the canal, โคกขาม
      centers: [THACHALOM, BAN_LAEM, TALAY_THAI, [-18, -14], [-24, -26], [KHOKKHAM[0] - 1.5, KHOKKHAM[1] + 1.8], [20, -5], [46, -16], [-20, 8], [-30, 14]],
      built: [1545, 1880],
    },
    forestCity: 1530,
    clearings: [
      ...SEA_CLEARINGS,
      // the cover's mound and raker stand on open mudflat by the mouth
      [HERO_AT[0] - 10, HERO_AT[1], MOUND_R - 1, -1e9],
      [HERO_AT[0], HERO_AT[1], MOUND_R + 1, -1e9],
      [HERO_AT[0] + 10, HERO_AT[1], MOUND_R - 1, -1e9],
      [RAKER_AT[0], RAKER_AT[1], 6, -1e9],
      // บ้านท่าจีน's landing on both banks was open ground before the clip (the junks' port)
      [0.6, 0.2, 2.0, 1530],
      [-0.6, 2.6, 2.3, 1530],
      // the landing, the jetty and the godown path (the port beat's years)
      ...strip([JETTY[0], [0.9, 0.1], GODOWN], 0.6, () => 1541),
      // the banks of the old Khok Kham canal were orchards and gardens, not forest: the trees stand back from the water so the
      // barge reads (the bough it strikes is drawn by Landmarks)
      ...strip(KHOKKHAM_OLD, 1.5, () => 1530, 0.8),
      // the land along the cut's route was farmed and settled before the dig (open ground either side)
      ...strip(CUT, 3.6, () => 1530, 1.6),
      // v4: the farmland south of the first gang's stretch, which the camera rises over toward the pans (no wood in the lens)
      // v4: the levy's camp ground south of the first stretch, cleared mid-dig while the camera looks west along the cut (the
      // wood is ~33 degrees off the frame then); it would fill the lens as the drone turns south to the pans (a 11-luma step)
      ...[-9.5, -7, -4.5, -2].flatMap((z) => [26, 28.5, 31, 33.5, 36].map((x) => [x, z, 1.9, STORY.yearAt(18.5)] as [number, number, number, number])),
      // the cut: the trees go as each gang's face passes (every stretch east to west at once, inside the canal beat's years)
      ...strip(CUT, 1.1, (u) => {
        const g = Math.min(GANGS - 1, Math.floor(u * GANGS));
        return STORY.yearAt(DIG_T0 + (u * GANGS - g) * (DIG_T1 - DIG_T0) - 0.1);
      }, 0.8),
      // v5: the hamlets' houses stand in their own yards (picked out of every canal and salt frame)
      ...HAMLET_HOUSES.map(([x, z]) => [x, z, 0.5, -1e9] as [number, number, number, number]),
      // the pans, each cleared just before it is made (the salt beat's years)
      ...PANS.map((p) => [p.x, p.z, 1.55, p.year - 0.5] as [number, number, number, number]),
      ...WINDMILLS.map(([x, z]) => [x, z, 0.8, 1791] as [number, number, number, number]),
      // the track and the station, as the line is laid (inside the rail beat's years)
      // v5: the line is laid on the clock (TRACK_T), the trees going just ahead of it; the station's and the market's ground
      // as they go up (27.0 s, 27.3 s)
      ...strip(RAIL, 0.6, (u) => STORY.yearAt(TRACK_T[0] - 0.1 + u * (TRACK_T[1] - TRACK_T[0])), 0.9),
      [STATION[0], STATION[1], 1.0, STORY.yearAt(26.9)],
      [MARKET[0], MARKET[1] - 0.6, 0.9, STORY.yearAt(27.3)],
      [FORT[0], FORT[1], 0.7, 1826],
      ...SHEDS.map((s) => [s.x, s.z, 0.9, 1950.2] as [number, number, number, number]),
      [TC_JETTY[0][0], TC_JETTY[0][1], 0.5, 1903.5],
    ],
    // the delta's rice gave way to orchards, coconut, shrimp ponds and salt: no paddy squares
    paddies: [2100, 2101],
    sites: [
      // the sea (no hut or block on it)
      ...SEA_CLEARINGS.flatMap(([x, z]) => {
        const ring = (r: number) => [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]].every(([dx, dz]) => inSea(x + dx, z + dz));
        return ring(1.5) ? [[x, z, 1.45] as [number, number, number]] : ring(0.9) ? [[x, z, 0.8] as [number, number, number]] : [];
      }),
      ...WET_CELLS,
      ...PANS.map((p) => disc(p, 1.35)),
      ...WINDMILLS.map((p) => disc(p, 0.5)),
      ...strip(CUT, 0.7, () => 0, 0.7).map(([x, z, r]) => [x, z, r] as [number, number, number]),
      // the track (not where Rama II crosses it on the level)
      ...strip(RAIL, 0.3, () => 0, 0.6).filter(([x, z]) => RD35.slice(1).every((b, k) => segDist(x, z, RD35[k], b) > 0.9)).map(([x, z, r]) => [x, z, r] as [number, number, number]),
      disc(STATION, 0.8),
      disc(GODOWN, 0.5),
      disc(STOCKADE, STOCKADE_R + 0.1),
      // the levy's camps beside the cut (v4)
      ...Array.from({length: GANGS}, (_, g) => disc(campAt(g), 1.0)),
      disc(FORT, 0.55),
      disc(JETTY[0], 0.3),
      ...SHEDS.map((s) => disc(s, 0.75)),
      ...ROW_SITES.map((s) => disc(s, 0.32)),
      // บ้านท่าจีน's stilt houses, stalls and palms (v5)
      ...PORT_HOUSES.map((h) => disc(h, 0.3 * h.s)),
      ...PORT_STALLS.map((h) => disc(h, 0.22)),
      ...PORT_TREES.map((h) => disc(h, 0.12)),
      ...HAMLET_HOUSES.map((h) => disc(h, 0.32)),
      ...HAMLET_TREES.map((h) => disc(h, 0.12)),
      ...DUSK_MOUNDS.map((p) => disc(p, 0.5)),
      ...BERTHS.map((b) => disc(b, 0.3)),
    ],
    footprints: [],
    openGround: [
      // the salt pans along the coast: modern sprawl never builds over them
      SALT_EAST,
      SALT_WEST,
    ],
    // today's Mueang Samut Sakhon is built up along Rama II and the river: the factory belt fills the north of the tile
    urban: {from: 1974, rate: 0.55},
    urbanBox: {x0: -46, x1: 58, z0: -40, z1: 9},
    sprawl: {height: 0.5, tall: 0.04},
    highRise: 2000,
    towers: [],
    roads: [
      // v5: the old east-bank road was 1930, a year the counter jumps over between the rail and fleet beats (it popped in with
      // its clearing at 32.16 s, a 7.8 light step on [local]'s render); it is laid while the camera is out on the pans (26.3 s)
      ...segs(RD_TOWN, 0.35, STORY.yearAt(26.3)),
      ...segs(RD35, 0.6, 1973),
    ],
    ringRoadYear: 1e9,
    cars: [1973.05, 2026],
    // v5c: the engine's boats loop the whole first river, under the Rama II deck; Landmarks draws them (RiverBoats), kept below it
    boats: [1e9, 1e9],
    // no engine lanterns or fireworks: the payoff is the lit fleet and the pans at dusk (their glow would fill the close lens)
    finale: 'none' as unknown as 'lanterns',
    life: {
      buffalo: [
        {x: 20, z: -5, r: 2.5, count: 3, from: 1600, to: 1965},
        {x: -20, z: 8, r: 2.5, count: 3, from: 1600, to: 1965},
      ],
      people: [{x: MARKET[0] + 0.6, z: MARKET[1] - 0.9, r: 0.6, count: 10, from: 1990, to: 2027}],
      stalls: [],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: SamutSakhonLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_samutsakhon.wav',
  // every light and colour change runs inside a beat whose counter moves slowly; the payoff warms toward golden hour inside its
  // own beat (2013-2025.5)
  sky: {
    // the payoff is evening: the sky and the ground warm across the dusk beat's first two seconds (2013 -> 2018)
    top: [
      [1530, '#5f9fcf'],
      [2013, '#5f9fcf'],
      [2018, '#6a6aa8'],
      [2025.5, '#5a5a9a'],
    ],
    bottom: [
      [1530, '#e4e8d0'],
      [2013, '#e4e8d0'],
      [2018, '#ffb27a'],
      [2025.5, '#ff9a62'],
    ],
    ground: [
      [1530, '#a2a866'],
      [1974, '#a2a866'],
      [2012, '#949a7a'],
      [2013, '#949a7a'],
      [2018, '#b08a6a'],
    ],
  },
  // a forest-and-sea opening reads dark: extra sky fill, eased out across the port beat
  // and the evening dims a little across the same two seconds (the pans and the fleet are self-lit)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1542) / 10))) - 0.3 * Math.min(1, Math.max(0, (Y - 2013) / 5)),
  gloom: () => 0,
};
void PIER_MC;
void CUT_L;
void RAIL_ALL;
