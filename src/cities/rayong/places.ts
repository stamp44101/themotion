// Real positions (cloud's map, docs/briefs/rayong_onep/README.md and its geojson): world units at 100 m/unit, +x east,
// +z south, origin the city pillar shrine (ศาลหลักเมืองระยอง, 12.68092, 101.28076, OSM node 11693615069). Pure data so
// actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The town, the Rayong river (OSM คลองใหญ่) and its lagoon behind
// the beach, and the coast from แสงจันทร์ to the east of ปากน้ำ are at true scale. Two far places are drawn closer on their
// real bearings: มาบตาพุด (15 km W) at the tile's west edge, เกาะเสม็ด (23 km SE) at its south-east corner. The sea is ONE
// flat shape from the OSM coastline, cut at the tile's edges, with เกาะเสม็ด as a hole. Never a path river.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -62, x1: 56, z0: -38, z1: 66};

/** the gulf: OSM natural=coastline simplified to 0.35 units by hand (the groynes off แสงจันทร์, the jetties east of the mouth
 *  and the river-mouth breakwaters removed); no collinear or repeated points: a collinear point at (-54, 16.9) blacked
 *  out frames 688-698 on [local]'s GPU (the Bueng Kan lesson), so every corner turns by more than ~1 degree */
export const SEA: P[] = [
  [-62.0, 15.9], [-58.0, 16.3], [-50.0, 17.5], [-45.0, 18.4], [-41.0, 19.4], [-37.0, 20.3], [-33.0, 21.1],
  [-29.0, 22.1], [-25.0, 22.9], [-21.0, 23.8], [-17.0, 24.6], [-13.5, 25.6], [-10.0, 26.5], [-6.5, 27.7], [-4.7, 28.6],
  [-2.4, 28.8], [0.0, 28.6], [4.0, 29.2], [10.0, 31.2], [16.2, 33.6], [22.0, 36.2], [29.5, 38.6],
  [43.4, 44.3], [56.0, 50.2], [56.0, 66.0], [-62.0, 66.0],
];
/** เกาะเสม็ด, drawn closer (real 6.8 km long, 6.5 km offshore): the broad north end faces the mainland; หาดทรายแก้ว is its
 *  north-east shore */
export const ISLANDS: {c: P; r: number; h: number; poly: P[]}[] = [
  {
    c: [43.0, 58.6],
    r: 3.2,
    h: 1.4,
    poly: [
      [40.5, 53.8], [42.5, 53.0], [45.0, 53.4], [46.6, 54.6], [46.4, 56.6], [45.3, 58.2], [45.6, 60.4], [45.0, 62.6],
      [43.4, 65.2], [42.2, 65.4], [41.8, 63.0], [40.6, 60.6], [39.6, 58.2], [39.4, 55.8],
    ],
  },
];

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

// ---- the water on land (OSM waterway=river "คลองใหญ่", the Rayong river): down from the north, east of the town, then west
// through the town's south edge past วัดลุ่ม and ยมจินดา in meanders, round to the lagoon behind the beach, and east along
// the lagoon to the mouth at แหลมเจริญ. Centrelines, kept inside the tile; the last point lies in the sea.
export const RIVER: P[] = [
  [21.2, -37.5], [21.5, -29.5], [23.6, -28.1], [24.0, -22.0], [23.1, -15.0], [17.5, -13.0], [16.1, -9.6], [13.5, -5.5],
  [12.8, -1.5], [11.3, 2.0], [8.7, 3.2], [5.6, 3.9], [3.5, 4.6], [1.7, 6.6], [-0.6, 5.0], [-2.4, 3.2], [-5.9, 1.6],
  [-7.4, 4.2], [-9.4, 5.0], [-11.0, 2.4], [-13.4, 4.8], [-17.0, 7.2], [-20.1, 7.4], [-23.0, 3.8], [-26.0, 4.4],
  [-29.6, 8.4], [-32.2, 6.8], [-33.6, 4.0], [-35.6, 5.4], [-37.4, 7.8], [-40.0, 9.3], [-43.6, 9.8], [-45.2, 12.6],
  [-43.4, 16.2], [-39.6, 18.0], [-34.0, 18.8], [-29.7, 18.9], [-23.0, 20.3], [-17.1, 21.8], [-12.0, 23.4], [-6.9, 25.3],
  [-4.4, 27.0], [-3.6, 28.6], [-3.6, 30.4],
];
export const RIVER_W = 0.8;
/** คลองคา: the lagoon's east arm behind หาดแหลมเจริญ, into the mouth */
export const KHLONG_KHA: P[] = [[21.0, 33.4], [2.8, 27.1], [-1.5, 26.0], [-3.9, 26.7]];
/** the straight channel from the town down to the lagoon (imagery; OSM natural=water) */
export const CANAL: P[] = [[5.6, 4.2], [3.6, 10.0], [0.8, 17.0], [-1.6, 23.5], [-2.6, 25.6]];
export const MOUTH: P = [-3.6, 28.6];

// ---- the town on the river (OSM pins)
export const PILLAR: P = [0, 0]; // ศาลหลักเมืองระยอง (origin)
export const WAT_LUM: P = [2.0, 1.8]; // วัดลุ่มมหาชัยชุมพล (OSM way 168899998)
export const TAKSIN_SHRINE: P = [2.9, 1.0]; // ศาลสมเด็จพระเจ้าตากสิน (OSM way 1571239114; drawn 0.7 E of the wat's hall)
/** ถนนยมจินดา along the river's north bank (OSM way 168854999) */
export const YOMJINDA: P[] = [[-6.4, 0.2], [-4.2, 0.9], [-2.2, 1.9], [-1.0, 2.09]];
/** ปากน้ำ: the fishing quarter on the lagoon's north bank west of the mouth (fish sauce works) */
export const PAKNAM: P = [-14.0, 20.6];
/** the old town north of the river (imagery; not a legal boundary): the houses fill it */
export const OLD_TOWN: P[] = [[-6.8, -4.6], [6.0, -4.6], [7.0, 1.6], [4.6, 2.4], [3.0, 3.2], [0.8, 3.0], [-2.0, 1.6], [-4.6, 0.4], [-6.8, -0.6]];

// ---- roads (OSM)
/** ถนนสุขุมวิท (ทล.3), west to east through the town */
export const SUKHUMVIT: P[] = [[-62.0, -2.9], [-46.8, -2.6], [-20.0, -1.5], [3.1, -0.2], [9.0, 6.2], [16.0, 13.8], [19.9, 17.7], [30.0, 20.0], [40.5, 22.1], [56.0, 27.7]];
/** ทล.36, the Pattaya–Rayong bypass, round the north of the town */
export const HWY36: P[] = [
  [-56.5, -37.6], [-42.2, -26.6], [-34.0, -22.9], [-26.0, -20.0], [-13.6, -18.6], [-2.6, -17.3], [3.4, -17.0], [14.5, -12.1],
  [17.6, -8.7], [22.8, 2.1], [31.2, 19.2], [35.8, 21.2],
];
/** ทล.3574 north out of the town */
export const RD3574: P[] = [[-5.1, -0.8], [-6.7, -7.6], [-8.5, -22.4], [-3.8, -37.6]];
/** ถนนตากสินมหาราช, down to ปากน้ำ along the canal */
export const PAKNAM_RD: P[] = [[-8.6, -1.2], [-8.4, 6.5], [-6.0, 12.0], [-5.0, 15.0], [-10.0, 20.4], [-20.0, 19.6]];

// ---- มาบตาพุด (far place, drawn at the west edge on its real bearing; real 15 km W)
/** the estate's block on land (drawn: x -62..-49, z 1..15) */
export const MTP: {x0: number; x1: number; z0: number; z1: number} = {x0: -61.5, x1: -49.5, z0: 1.5, z1: 15.0};
export const MTP_C: P = [-55.5, 8.2];
/** where the pipe from the Erawan field comes ashore (หนองแฟบ, มาบตาพุด) */
export const GAS_LANDING: P = [-51.0, 17.2];
/** the first gas separation plant behind the landing */
export const GAS_PLANT: P = [-52.0, 12.0];
/** the industrial port's jetty, out over the sea on piers */
export const JETTY: [P, P] = [[-56.0, 16.6], [-56.0, 25.5]];

// ---- เกาะเสม็ด (far place, drawn at the south-east corner on its real bearing; real 23 km SE)
export const SAMET: P = [43.0, 58.6];
/** หาดทรายแก้ว, the north-east beach facing the mainland */
export const SAI_KAEW: P = [45.4, 54.6];
/** the statue of the mermaid (and Phra Aphai Mani) on the rocks at the north end of the beach (on land) */
export const STATUE: P = [45.4, 56.0];
/** the ferry pier at หาดทรายแก้ว (a deck on piers) */
export const SAMET_PIER: [P, P] = [[46.4, 55.4], [48.6, 55.4]];

// ---- the cover: the giant mermaid carved from the rock behind the beach east of the mouth (legend scale), her tail
// sweeping east along the shore; she folds away after the cover
export const MERMAID_AT: P = [2.0, 20.0];
export const MERMAID_S = 58; // body length in units (5.8 km: legend scale)
export const MERMAID_YAW = -0.6; // the body's line, along the shore toward the south-east, the fin in the shallows
