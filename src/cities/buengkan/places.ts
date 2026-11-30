// Real positions (cloud's map, docs/briefs/buengkan_onep/README.md and its geojson): world units at 140 m/unit, +x east,
// +z south, origin the clock-tower roundabout (วงเวียนหอนาฬิกา, 18.36586, 103.65115, OSM way 40542225). Pure data shared by
// the style frames, actors, timeline, geo and Landmarks.
// The Mekong runs NW -> SE past the town, 650-850 m wide; both banks from OSM's riverbank (relation 5259108, its ways clipped
// to the tile), drawn as ONE flat shape cut at the tile's edges with the Nam Xan (Pakxan's river) as a notch running north out
// of the tile, never a path river. Laos (Pakxan) is the north-east bank. The 5th Friendship Bridge is on the tile at true
// scale, 9.8 km WNW. Phu Tok (35 km SE) is the one far place: a legend-scale giant at the tile's south-east edge on its real
// bearing (8 deg off), standing on dry ground east of Nong Kut Thing's northern tip.
export type P = [number, number];
export const M_PER_UNIT = 140;

export const TILE = {x0: -70, x1: 46, z0: -50, z1: 66};

/** the Mekong's Thai (south-west) bank, west to east (OSM, smoothed) */
export const THAI_BANK: P[] = [
  [-70.0, -34.8], [-68.0, -32.8], [-64.0, -30.6], [-60.0, -28.8], [-54.0, -28.6], [-48.0, -28.6], [-42.0, -28.9], [-36.0, -28.0],
  [-32.0, -26.9], [-28.0, -24.9], [-24.0, -22.8], [-20.0, -19.8], [-16.0, -16.8], [-12.0, -14.9], [-8.0, -11.3], [-4.0, -8.4],
  [0.0, -6.6], [4.0, -5.0], [8.0, -3.6], [10.0, -1.8], [12.0, 0.6], [14.0, 3.4], [18.0, 8.0], [22.0, 11.4], [24.0, 12.7],
  [26.0, 15.0], [28.0, 16.4], [32.0, 19.6], [36.0, 21.3], [40.0, 21.7], [44.0, 22.0], [46.0, 22.2],
];
/** the Lao (north-east) bank, east to west; the Nam Xan's mouth opens between (5.8, -8.4) and (4.2, -9.6) */
const LAO_EAST: P[] = [[46.0, 16.8], [44.0, 16.8], [40.0, 16.2], [36.0, 15.7], [32.0, 14.1], [28.0, 11.7], [22.0, 5.1], [16.0, -0.3], [10.0, -5.4], [5.8, -8.4]];
const LAO_WEST: P[] = [
  [4.2, -9.6], [0.0, -12.4], [-4.0, -15.6], [-8.0, -19.2], [-14.0, -23.0], [-22.0, -27.6], [-26.0, -30.7], [-30.0, -32.3],
  [-38.0, -33.9], [-48.0, -33.6], [-58.0, -32.9], [-60.0, -33.3], [-62.0, -33.9], [-66.0, -37.8], [-68.0, -38.8], [-70.0, -41.0],
];
/** the Nam Xan's centreline from its mouth north out of the tile (OSM way 160456662, simplified) */
export const NAM_XAN: P[] = [
  [5.0, -9.0], [4.9, -10.5], [3.3, -15.3], [3.2, -19.8], [1.9, -23.8], [4.5, -26.0], [5.7, -30.6], [7.0, -32.6], [11.5, -32.8],
  [14.3, -33.8], [17.0, -37.0], [19.7, -40.4], [20.8, -46.0], [21.6, -50.0],
];
const NAM_XAN_W = 0.42;
const offset = (pts: P[], d: number): P[] =>
  pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const L = Math.hypot(dx, dz) || 1;
    return [p[0] + (-dz / L) * d, p[1] + (dx / L) * d] as P;
  });
/** the Nam Xan's two banks: east (right-hand going north) up, west back down */
// (offset's +d is to the right of the direction of travel, so going north +d is the east bank; a swapped pair made the
// polygon cross itself at the mouth, and its degenerate triangles blacked out the shader render at 4-6 s and 16-18 s)
const XAN_E = offset(NAM_XAN, NAM_XAN_W).slice(1);
const XAN_W = offset(NAM_XAN, -NAM_XAN_W).slice(1).reverse();

/** the river as ONE polygon: the Thai bank west to east, then the Lao bank back with the Nam Xan notch, cut at the edges */
export const MEKONG: P[] = [...THAI_BANK, ...LAO_EAST, ...XAN_E, ...XAN_W, ...LAO_WEST];

/** lakes on the tile (OSM natural=water / wetland), each one flat shape clipped at the tile edge */
export const KUT_THING: P[] = [
  [20.4, 53.8], [17.6, 56.0], [14.8, 52.6], [13.5, 53.6], [10.7, 52.1], [9.1, 54.4], [8.2, 54.4], [6.5, 52.4], [7.3, 48.9],
  [6.5, 47.5], [7.2, 46.1], [6.5, 43.1], [5.5, 42.9], [3.0, 39.6], [1.7, 40.5], [3.0, 40.8], [2.6, 41.6], [0.6, 40.4],
  [-0.1, 37.6], [0.5, 36.2], [1.2, 38.2], [2.5, 37.0], [5.0, 37.2], [7.8, 40.0], [12.3, 41.0], [15.0, 40.6], [15.4, 39.2],
  [17.4, 39.6], [17.8, 42.5], [21.4, 44.3], [22.0, 44.1], [21.2, 42.9], [23.3, 43.5], [21.6, 41.8], [19.9, 36.3], [13.1, 32.7],
  [12.3, 30.9], [13.8, 27.5], [11.6, 25.4], [11.8, 23.8], [10.3, 23.2], [10.6, 22.2], [13.7, 22.4], [14.6, 25.6], [18.8, 31.3],
  [20.4, 31.3], [23.5, 33.5], [25.5, 33.6], [28.8, 36.8], [30.8, 36.8], [32.1, 39.2], [36.7, 42.1], [39.3, 42.9], [40.3, 42.3],
  [40.6, 43.5], [42.1, 44.1], [43.1, 48.5], [44.4, 50.0], [46.0, 49.9], [46.0, 51.6], [42.3, 52.8], [40.8, 49.0], [38.9, 48.3],
  [36.9, 50.6], [36.7, 52.0], [33.9, 54.2], [33.9, 57.0], [32.9, 57.1], [32.5, 56.0], [31.8, 56.6], [32.9, 57.7], [32.7, 59.3],
  [33.9, 61.1], [33.3, 62.7], [31.4, 59.7], [30.1, 59.7], [30.4, 58.3], [28.9, 57.7], [30.3, 57.4], [30.1, 56.0], [31.6, 55.2],
  [32.7, 49.2], [33.5, 49.0], [34.8, 51.8], [35.5, 51.4], [35.5, 48.5], [29.5, 45.5], [25.2, 44.9], [24.8, 47.7], [26.5, 50.8],
  [26.5, 52.6], [23.9, 54.0], [24.2, 54.8],
];
/** the marsh south of the town (OSM way 1578381865) */
export const MARSH: P[] = [
  [2.9, 20.2], [4.3, 22.5], [5.3, 22.9], [10.4, 17.1], [8.3, 15.5], [7.8, 16.1], [6.3, 14.9], [3.2, 11.3], [1.9, 10.6], [0.5, 11.4],
  [-3.1, 9.1], [-2.6, 8.5], [-3.8, 8.1], [-4.4, 7.0], [-4.2, 9.5], [-6.6, 10.7], [-6.1, 14.4], [-1.4, 16.6],
];
/** the two long reservoirs in the town (OSM ways 257174407, 257174600) */
export const POND_A: P[] = [[8.0, 7.4], [8.9, 4.9], [4.9, 2.2], [2.1, 2.3], [4.5, 5.2]];
export const POND_B: P[] = [[8.4, 7.4], [9.4, 5.1], [10.8, 6.8], [10.4, 7.2], [12.8, 8.7], [15.1, 11.8], [14.4, 12.2]];
export const LAKES: P[][] = [KUT_THING, MARSH, POND_A, POND_B];

/** point in polygon (even-odd) */
export const inPoly = (pts: P[], x: number, z: number) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};
export const inMekong = (x: number, z: number) => inPoly(MEKONG, x, z);
export const inWater = (x: number, z: number) => inMekong(x, z) || LAKES.some((l) => inPoly(l, x, z));
/** trees never stand on the water: a 2-unit grid of clearings over the river and the lakes, plus the Nam Xan's line */
export const WATER_CLEARINGS: [number, number, number, number][] = (() => {
  const out: [number, number, number, number][] = [];
  for (let x = TILE.x0 + 1; x < TILE.x1; x += 2) for (let z = TILE.z0 + 1; z < TILE.z1; z += 2) if (inWater(x, z)) out.push([x, z, 1.55, -1e9]);
  NAM_XAN.slice(1).forEach((b, i) => {
    const a = NAM_XAN[i];
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.8);
    for (let j = 0; j < n; j++) out.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, 0.9, -1e9]);
  });
  return out;
})();

// ---- the town on the bank (OSM pins)
export const CLOCK: P = [0, 0]; // วงเวียนหอนาฬิกา (origin)
/** วัดบุพพราชสโมสร (OSM node 11415718110), the old wat by the river */
export const WAT_BUPPARAT: P = [2.7, -1.35];
/** ตลาดสดบึงกาฬ (OSM way 1528963987) */
export const MARKET: P = [1.55, 0.31];
/** the riverfront in front of the old town, where the boats land (the bank at the walking street) */
export const LANDING: P = [1.6, -5.2];
/** the old district office (ที่ว่าการอำเภอไชยบุรี at Ban Bueng Kan): its site is not pinned; assumed on the riverfront road */
export const OFFICE: P = [-1.6, -3.2];
/** the passenger pier and customs (OSM node 912500722) and the Lao landing across (OSM node 912500518) */
export const PIER: P = [-13.1, -15.1];
export const LAO_PIER: P = [-7.1, -19.2];
/** Pakxan (OSM node 122511459), on the Nam Xan's east bank */
export const PAKXAN: P = [6.1, -21.0];
/** the 5th Friendship Bridge (OSM way 1560872253, the deck's outline): the Thai end, the Lao end */
export const BRIDGE: [P, P] = [[-65.1, -26.0], [-61.1, -36.1]];
/** Nong Kut Thing's northern tip (the lake runs on south-east, off the tile) */
export const KUT_THING_TIP: P = [13.0, 27.0];
/** Phu Tok (35 km SE, bearing 136 deg): the far place, drawn at the tile's east edge on bearing 129 deg, in the pocket between the river and Nong Kut Thing */
export const PHU_TOK: P = [39.5, 31.8];
/** Phu Tok at legend scale: the sandstone tower's height and radius (the real one ~ 360 m over the plain, 800 m round its 6th
 *  level) */
export const TOK_H = 32;
export const TOK_R = 5.4;

// ---- roads (OSM, simplified)
/** ถนนชยางกูร (212): from the west edge along the river past the bridge road, through the town, east */
export const ROAD_212: P[] = [
  [-70.0, -29.2], [-61.6, -27.2], [-44.9, -18.6], [-23.1, -7.9], [-13.1, -6.5], [-6.5, 0.7], [-3.6, 3.9], [-1.8, 5.4], [27.5, 22.5],
  [43.4, 25.1], [46.0, 25.5],
];
/** 222 south from the clock tower (to Phon Charoen) */
export const ROAD_222: P[] = [
  [-1.6, 1.7], [-3.6, 3.9], [-4.6, 5.2], [-6.3, 7.5], [-10.5, 9.5], [-10.9, 12.2], [-8.7, 16.8], [-10.1, 19.4], [-15.1, 23.1],
  [-14.6, 32.2], [-7.7, 44.4], [8.4, 56.9], [10.1, 57.2], [18.1, 59.9], [22.5, 63.8], [23.7, 66.0],
];
/** the 5th Friendship Bridge's access road, from 222 north-west to the bridge (built 2563-2568) */
export const BRIDGE_ROAD: P[] = [
  [-14.6, 31.5], [-28.4, 25.9], [-30.4, 24.3], [-39.3, 16.4], [-48.0, 8.9], [-49.6, 7.6], [-59.3, -0.7], [-62.0, -10.0],
  [-63.6, -18.0], [-64.6, -24.0], [-65.1, -26.0],
];
/** the riverfront road in town, along the bank */
export const RIVER_ROAD: P[] = [[-10.4, -11.4], [-8.6, -9.4], [-4.6, -6.6], [-0.4, -4.6], [4.0, -3.6], [8.0, -2.9], [11.0, 0.6]];
/** the Lao road along the north bank (Route 13 south), through Pakxan */
export const LAO_ROAD: P[] = [
  [-70.0, -44.0], [-62.0, -37.6], [-50.0, -36.2], [-38.0, -36.4], [-28.0, -34.8], [-20.0, -30.4], [-10.0, -24.6], [0.0, -19.0],
  [6.0, -17.0], [12.0, -12.6], [20.0, -4.4], [28.0, 3.2], [36.0, 8.8], [44.0, 10.2],
];

// ---- the cover: Phu Tok at legend scale on the south-east edge (cloud's pick A1); the payoff is the bridge
export const HERO_AT: P = PHU_TOK;

/** the old town on the bank round the market and the clock tower (imagery; not a legal boundary): the town's houses fill it */
export const OLD_CORE: P[] = [
  [-10.0, -9.6], [-6.0, -7.8], [-2.0, -6.2], [2.0, -5.0], [6.0, -3.6], [9.0, -2.0], [10.4, 0.0], [8.6, 1.6], [4.0, 1.4],
  [0.6, 2.6], [-3.0, 2.8], [-6.4, 0.6], [-9.0, -2.6], [-11.2, -6.0],
];

/** the first rubber tree of the province (บ้านหนองแวง, โซ่พิสัย, ~33 km SW, bearing ~223 deg): drawn at the tile's south-west
 *  edge on its bearing, the second far place */
export const FIRST_RUBBER: P = [-56.0, 60.0];

/** the rubber gardens spreading over the land in the grow beat: [x, z, w, d, year]; each is cleared a few years before */
export const GARDENS: [number, number, number, number, number][] = [
  [-30.0, 19.0, 6.0, 4.0, 1972],
  [-40.0, 22.0, 8.0, 6.0, 1976],
  [-22.0, 16.0, 6.0, 5.0, 1979],
  [-51.0, 16.0, 6.0, 5.0, 1982],
  [-34.0, 9.0, 7.0, 5.0, 1984],
  [-4.0, 27.0, 7.0, 6.0, 1986],
  [-56.0, 22.0, 7.0, 6.0, 1988],
  [-24.0, 2.0, 6.0, 4.0, 1990],
  [25.0, 27.0, 4.0, 3.0, 1991],
  [-42.0, 0.0, 7.0, 5.0, 1993],
  [6.0, 30.0, 5.0, 4.0, 1995],
  [-62.0, 6.0, 5.0, 6.0, 1997],
  [-22.0, 37.0, 5.0, 4.0, 1999],
  [29.0, 29.0, 4.0, 3.0, 2001],
  [-52.0, 30.0, 8.0, 5.0, 2003],
  [-38.0, 33.0, 6.0, 4.0, 2005],
  [-28.0, 46.0, 7.0, 5.0, 1992],
  [-48.0, 40.0, 7.0, 6.0, 1996],
  [-44.0, 50.0, 7.0, 5.0, 2000],
  [-36.0, 58.0, 8.0, 5.0, 2002],
  [-12.0, 58.0, 6.0, 4.0, 2004],
];
