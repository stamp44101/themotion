// Real positions (cloud's map, docs/briefs/chumphon.md): world units at 100 m/unit, +x east, +z south, origin the city
// pillar shrine (ศาลหลักเมืองชุมพร, 10.49343, 99.17972, OSM node 10934090706). Pure data so actors.ts, timeline.ts, geo.ts and
// Landmarks.tsx share it. True scale within 34 units (3.4 km) of the pillar: the town, the station, สะพานท่านางสังข์. Beyond it
// every OSM point is drawn closer radially (r' = 34 + 0.45 (r - 34)), so ปากน้ำ and หาดทรายรี keep their real bearings. The sea
// is ONE flat shape from the OSM coastline, cut at the tile's edges, with the islands as holes; the breakwaters at the mouth
// and the khlong-mouth wiggles north of it were taken out by hand. The Tha Taphao is a path river (OSM way 455715936).
export type P = [number, number];
export const M_PER_UNIT = 100;
/** the radial warp (for geo.ts and any new pin) */
export const WARP = {r0: 34, k: 0.45};

export const TILE = {x0: -30, x1: 84, z0: -42, z1: 76};

export const SEA: P[] = [[63.8, -40.4], [64.3, -38.3], [63.6, -37.6], [63.4, -35.1], [62.9, -34.7], [63.0, -33.3], [62.6, -32.9], [61.5, -32.7], [61.3, -31.9], [60.1, -32.6], [58.6, -32.4], [58.1, -32.7], [56.8, -30.5], [56.2, -30.6], [55.7, -31.2], [55.4, -31.0], [54.5, -31.5], [53.4, -32.7], [53.5, -33.3], [53.2, -32.9], [52.8, -33.5], [51.8, -33.6], [51.0, -34.9], [50.9, -34.6], [49.7, -35.1], [49.4, -34.7], [48.9, -34.9], [48.2, -35.5], [47.9, -35.2], [48.6, -34.0], [48.1, -34.7], [46.0, -35.5], [44.9, -34.0], [44.4, -32.5], [44.2, -26.9], [45.7, -20.5], [48.5, -13.4], [49.3, -12.4], [51.4, -11.1], [52.4, -8.9], [52.6, -8.7], [53.3, -11.9], [54.2, -11.0], [55.3, -11.8], [56.2, -13.3], [56.3, -13.0], [56.7, -13.3], [56.7, -11.7], [57.2, -11.4], [58.1, -14.0], [58.1, -13.4], [58.7, -13.1], [60.7, -15.2], [60.8, -16.1], [61.4, -15.5], [60.0, -14.2], [60.2, -13.3], [58.8, -8.6], [58.6, -6.2], [57.6, -4.7], [56.5, -4.5], [54.8, -3.7], [53.1, -2.2], [51.9, -0.5], [50.1, 0.2], [48.9, 0.2], [47.6, -1.2], [45.8, -2.4], [44.4, -0.6], [43.6, 0.8], [42.2, 6.2], [41.6, 12.9], [41.5, 22.1], [42.3, 27.1], [43.9, 31.6], [45.1, 33.4], [47.6, 35.2], [49.4, 35.6], [50.4, 36.4], [52.8, 40.6], [55.6, 43.7], [58.2, 45.4], [60.6, 46.1], [62.6, 45.0], [63.4, 44.0], [62.9, 46.0], [62.1, 46.0], [61.6, 50.1], [62.1, 51.1], [63.6, 51.3], [63.3, 51.9], [64.2, 53.0], [66.0, 52.3], [65.2, 54.3], [65.1, 57.0], [62.7, 60.5], [64.5, 68.9], [63.7, 73.6], [64.4, 73.9], [64.0, 76.0], [84.0, 76.0], [84.0, -42.0], [62.4, -42.0], [62.8, -40.9], [63.6, -40.6]];
export const ISLANDS: {name: string; c: P; r: number; h: number; poly: P[]}[] = [
  {name: 'Ko Samet', c: [73.9, 33.5], r: 3.88, h: 2.0, poly: [[74.0, 37.9], [77.8, 34.2], [77.3, 33.8], [77.3, 32.5], [76.2, 33.9], [75.8, 33.8], [75.6, 31.9], [75.8, 31.4], [76.1, 31.7], [75.8, 30.4], [76.4, 28.0], [76.1, 26.5], [74.2, 28.7], [73.5, 30.3], [73.4, 32.6], [74.4, 32.0], [73.0, 33.2], [72.2, 32.8], [70.9, 33.2], [70.2, 34.6], [70.3, 35.0], [70.5, 34.5], [71.2, 34.9], [70.3, 35.1], [70.1, 36.9], [70.9, 36.8], [71.9, 38.0], [73.9, 36.5], [74.9, 36.7], [74.4, 37.1], [73.9, 36.6]]},
  {name: 'Ko Maphrao', c: [69.9, 63.8], r: 0.79, h: 1.0, poly: [[69.4, 63.3], [69.9, 65.5], [70.5, 63.3], [70.2, 62.5]]},
  {name: 'Ko Mattaphon', c: [52.5, 32.2], r: 0.64, h: 0.7, poly: [[52.5, 31.4], [52.1, 33.0], [51.6, 33.3], [52.4, 33.0], [53.0, 31.6]]},
];
export const THA_TAPHAO: P[] = [[-1.5, -42.0], [-1.3, -41.2], [1.6, -40.4], [1.3, -39.4], [2.8, -37.7], [-0.7, -37.2], [0.0, -35.6], [-1.8, -35.3], [-1.7, -34.8], [2.0, -34.2], [-1.5, -32.1], [-1.1, -31.7], [2.7, -31.3], [3.8, -30.0], [1.8, -27.2], [0.6, -21.6], [-4.5, -23.3], [-7.3, -20.0], [-9.1, -19.3], [-8.4, -18.4], [-7.4, -18.0], [-5.1, -18.8], [-3.6, -18.1], [-5.4, -17.3], [-6.5, -15.3], [-6.7, -14.3], [-5.9, -11.5], [-6.2, -10.9], [-9.0, -11.7], [-11.1, -10.0], [-10.1, -7.3], [-11.0, -4.9], [-10.0, -3.3], [-7.4, -2.0], [-5.6, 0.7], [-2.9, -0.3], [-2.3, -0.1], [-1.8, 1.5], [-0.7, 2.6], [-0.4, 4.9], [2.2, 5.9], [0.0, 8.2], [-2.1, 7.9], [-3.8, 8.5], [-4.1, 9.7], [-3.0, 12.5], [-0.9, 14.4], [4.8, 14.9], [4.9, 15.5], [3.2, 17.2], [3.1, 17.9], [6.2, 19.5], [9.2, 18.3], [9.7, 18.8], [9.8, 20.5], [10.3, 20.3], [12.2, 15.7], [12.8, 15.7], [16.3, 20.0], [12.7, 22.0], [12.2, 23.4], [12.6, 25.4], [18.1, 27.0], [18.1, 28.8], [16.7, 30.9], [18.3, 32.0], [20.2, 32.4], [19.9, 33.7], [20.7, 35.0], [22.4, 34.9], [24.7, 32.9], [25.7, 32.7], [25.4, 34.2], [22.5, 36.3], [22.7, 37.3], [28.2, 34.9], [29.8, 34.8], [30.1, 36.6], [28.4, 39.4], [29.7, 42.3], [33.8, 41.4], [37.6, 42.7], [42.0, 42.0], [47.2, 38.3], [48.7, 35.0], [48.9, 34.2]];
/** the khlong under สะพานท่านางสังข์ (OSM to the bridge and 600 m past it; below that OSM's khlong winds back and forth
 *  across ทล.4001, so it is drawn straight on to the Tha Taphao west of the road) */
export const KHLONG_NS: P[] = [[32.5, 6.6], [33.0, 11.2], [31.6, 16.8], [29.9, 18.3], [30.4, 19.4], [31.1, 20.0], [28.9, 24.4], [27.6, 27.6], [26.4, 30.6], [25.7, 32.6]];
export const RAIL: P[] = [[28.1, -42.2], [27.0, -38.3], [25.7, -37.5], [20.1, -36.2], [19.5, -31.9], [16.6, -30.9], [10.9, -25.7], [-13.8, -1.1], [-25.7, 19.5], [-26.9, 23.4], [-27.6, 33.7], [-30.1, 35.5], [-30.6, 36.5], [-30.4, 53.8], [-27.3, 66.8], [-29.0, 69.6], [-29.0, 72.2], [-30.5, 74.2], [-30.7, 76.1]];
export const ROAD_PAKNAM: P[] = [[1.8, 1.2], [13.7, 6.8], [32.1, 18.9], [32.5, 22.7], [31.9, 28.0], [26.6, 38.5], [31.2, 48.9], [34.4, 50.1], [35.7, 50.0], [46.4, 44.3], [47.4, 43.1], [49.5, 43.2], [51.1, 41.0], [51.2, 39.7]];
export const ROAD_SAIRI: P[] = [[51.2, 39.7], [52.0, 39.6], [55.8, 44.4], [61.1, 47.9], [58.2, 54.3], [59.4, 55.2], [60.6, 58.1]];
export const ROAD_NORTH: P[] = [[-2.2, -10.1], [0.9, -15.5], [15.9, -30.2], [19.5, -28.3], [15.5, -30.8], [14.1, -33.5], [10.5, -36.9], [10.4, -40.0]];
export const ROAD_WEST: P[] = [[0.0, 0.3], [3.8, 2.1], [3.1, 3.5], [-7.0, 3.5], [-20.1, -6.0], [-26.2, -8.5], [-29.8, -9.0]];
export const ROAD_SOUTH: P[] = [[0.2, 0.4], [11.1, 5.3], [18.0, 9.5], [5.0, 31.3], [2.8, 33.0], [-0.4, 34.0], [-12.3, 33.8], [-29.6, 31.2]];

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
export const inSea = (x: number, z: number) => inPoly(SEA, x, z) && !ISLANDS.some((i) => inPoly(i.poly, x, z));
/** trees never stand on the sea: a 2-unit grid of clearings over it */
export const SEA_CLEARINGS: [number, number, number, number][] = (() => {
  const out: [number, number, number, number][] = [];
  for (let x = TILE.x0 + 1; x < TILE.x1; x += 2)
    for (let z = TILE.z0 + 1; z < TILE.z1; z += 2) if (inSea(x, z)) out.push([x, z, 1.55, -1e9]);
  return out;
})();

// ---- the rivers: the Tha Taphao narrow through the town, wider below the bridge, widest at the mouth (three engine rivers
// that share their joints); the khlong under สะพานท่านางสังข์ is a fourth. OSM's centreline turns in sharp corners every
// 200-300 m; two rounds of corner cutting (Chaikin, ends kept) draw it as the curving river it is.
const chaikin = (pts: P[], n = 2): P[] => {
  let out = pts;
  for (let k = 0; k < n; k++) {
    const next: P[] = [out[0]];
    for (let i = 0; i < out.length - 1; i++) {
      const [a, b] = [out[i], out[i + 1]];
      next.push([+(0.75 * a[0] + 0.25 * b[0]).toFixed(3), +(0.75 * a[1] + 0.25 * b[1]).toFixed(3)]);
      next.push([+(0.25 * a[0] + 0.75 * b[0]).toFixed(3), +(0.25 * a[1] + 0.75 * b[1]).toFixed(3)]);
    }
    next.push(out[out.length - 1]);
    out = next;
  }
  return out;
};
export const RIVER_UP: P[] = chaikin(THA_TAPHAO.slice(0, 48));
export const RIVER_MID: P[] = chaikin(THA_TAPHAO.slice(47, 80));
export const RIVER_LOW: P[] = chaikin(THA_TAPHAO.slice(79));
export const KHLONG: P[] = chaikin(KHLONG_NS);
/** the whole drawn river, source to mouth */
export const RIVER: P[] = [...RIVER_UP, ...RIVER_MID.slice(1), ...RIVER_LOW.slice(1)];
const nearestIdx = (pts: P[], q: P) => pts.reduce((bi, p, i) => (Math.hypot(p[0] - q[0], p[1] - q[1]) < Math.hypot(pts[bi][0] - q[0], pts[bi][1] - q[1]) ? i : bi), 0);
/** the drawn river between the points nearest a and b (in the order given) */
export const riverBetween = (a: P, b: P): P[] => {
  const [i, j] = [nearestIdx(RIVER, a), nearestIdx(RIVER, b)];
  return i <= j ? RIVER.slice(i, j + 1) : RIVER.slice(j, i + 1).reverse();
};
export const W_UP = 0.6;
export const W_MID = 0.85;
export const W_LOW = 1.4;

// ---- the town (OSM pins)
export const PILLAR: P = [0, 0]; // ศาลหลักเมือง (origin)
export const STATION: P = [-3.2, -10.4]; // สถานีรถไฟชุมพร, beside the track (OSM 10.50338, 99.17628 is on the line: -3.8, -11.0)
export const NIGHT_MARKET: P = [-0.5, -8.9]; // ตลาดกลางคืน
/** the old town between the river and the railway (imagery; not a legal boundary): the houses fill it */
export const OLD_TOWN: P[] = [
  [-4.6, -2.6], [-1.4, -2.2], [1.8, 0.4], [6.0, -1.0], [8.0, -6.5], [4.4, -12.5], [-1.0, -13.2], [-5.0, -8.0],
];
/** the landing on the river below the town, where the Wang Na's boats tie up (2328) */
export const LANDING: P = [-1.9, 1.2];
/** the muster camp on the open bank west of where the town will stand */
export const CAMP: P = [-6.4, -6.6];

// ---- สะพานท่านางสังข์ and the ยุวชนทหาร monument (OSM 10.47778, 99.20795), on ทล.4001 where it crosses the khlong
export const MONUMENT: P = [30.0, 16.4]; // drawn 50 m south-west of the OSM pin (30.2, 16.9), off the road

// ---- ปากน้ำชุมพร: the town at the mouth and its fishing piers on the south bank
export const PAKNAM: P = [48.1, 37.9];
export const PIERS: P[] = [[43.2, 42.9], [45.0, 41.9], [46.6, 40.6]];
/** where a ferry for เกาะเต่า heads out: east-south-east, the real bearing of เกาะเต่า (off the tile) */
export const FERRY_PATH: P[] = [[45.2, 39.8], [47.2, 38.3], [48.7, 35.0], [49.6, 33.6], [53.0, 34.2], [57.0, 36.0], [66.0, 40.6], [84.0, 47.0]];

// ---- หาดทรายรี: ศาลเสด็จเตี่ย on its knoll at the north end of the beach, ร.ล.ชุมพร on the sand beside it, bow to the sea
export const SHRINE: P = [61.4, 58.4];
export const SHIP: P = [60.2, 61.2];
/** 68 m long; drawn 4.2 units (people scale: the figures are drawn ~40 m tall, so a true 0.68 would be two people long) */
export const SHIP_L = 4.2;
/** the ship's heading on the sand: bow to the gulf (east-south-east) */
export const SHIP_ROT = 1.9;
/** the house where the prince stayed (2466), on the shrine's site */
export const HOUSE: P = SHRINE;
/** the beach in front of the shrine, where the launch lands */
export const SAIRI_BEACH: P = [62.2, 60.0];

// ---- the cover: the giant ship, steaming south down the gulf east of หาดทรายรี
export const HERO_X = 71.4;
export const HERO_L = 50; // 4.4 km: legend scale (the real ship is 68 m), across the bay
export const HERO_Z: [number, number] = [19, 17];
/** the cover ship lies across the frame (bow to the north-west, the camera at azimuth 62) */
export const HERO_ROT = -0.49 + Math.PI;

// ---- far places (geo.ts): หาดทรายรี is warped 15.2 km -> 8.7 km on its real bearing; ปากน้ำ 9.4 km -> 6.1 km
