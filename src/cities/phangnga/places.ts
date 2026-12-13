// Real positions (cloud's map, docs/briefs/phangnga_onep/README.md and its geojson): world units at 200 m/unit, +x east,
// +z south, origin the city pillar shrine (ศาลหลักเมืองพังงา, 8.47070, 98.52920, OSM node 3974839923). Pure data so actors.ts,
// timeline.ts, geo.ts and Landmarks.tsx share it. The town in its karst valley, คลองพังงา and the tidal channels through the
// mangroves, the bay head and เกาะปันหยี are at true scale. One far place is drawn closer on its real bearing: เขาพิงกัน and
// เกาะตาปู (21.9 km S, 188°) at the tile's south edge, due south of เกาะปันหยี as they really are. The sea is ONE flat shape
// from the OSM coastline (simplified by hand, every corner turning > 1 degree), cut at the tile edges. Never a path river.
export type P = [number, number];
export const M_PER_UNIT = 200;

// the engine plants trees and ground over a square of the tile's width: the tile is square
export const TILE = {x0: -52, x1: 52, z0: -20, z1: 84};

/** the bay: OSM natural=coastline at the mangrove fringe (ways 260431593, 1369795540, 1376702287, 260431592, 1369795541,
 *  153657090), RDP 0.4 units, cut at the tile's south and east edges */
export const SEA: P[] = [
  [-30.8, 84.0], [-30.1, 82.1], [-31.2, 79.3], [-30.7, 76.8], [-29.5, 75.4], [-29.4, 73.2], [-30.2, 69.9], [-26.8, 67.9],
  [-22.2, 69.2], [-20.1, 70.6], [-20.0, 71.6], [-18.0, 71.8], [-14.1, 70.6], [-12.2, 71.2], [-11.8, 73.8], [-9.7, 79.1],
  [-7.4, 80.4], [-5.7, 79.5], [-2.8, 76.3], [0.0, 76.6], [4.2, 74.4], [4.8, 71.8], [5.9, 71.0], [8.7, 72.2],
  [11.1, 72.2], [15.9, 66.8], [20.1, 63.9], [21.8, 63.7], [22.5, 62.5], [27.1, 61.7], [29.4, 62.2], [36.1, 59.8],
  [37.6, 58.3], [39.1, 54.6], [38.3, 53.3], [35.6, 51.5], [35.5, 49.6], [36.4, 47.8], [40.1, 46.7], [42.2, 44.5],
  [50.6, 47.8], [50.9, 49.0], [52.0, 49.8], [52.0, 84.0],
];

/** karst islands standing in the bay. `poly` is the island's footprint cut out of the sea (its beach); `h` its height.
 *  เกาะปันหยี is at its true place (OSM); เขาพิงกัน is drawn closer (far place). The rest are the bay's many towers, placed by
 *  hand where the imagery shows islands (approximate). */
export type Island = {id: string; c: P; r: number; h: number; poly: P[]};
const ring = (c: P, rx: number, rz: number, n = 9, rot = 0): P[] =>
  Array.from({length: n}, (_, i) => {
    const a = rot + (i / n) * Math.PI * 2;
    const k = 1 + 0.12 * Math.sin(i * 2.3 + c[0]);
    return [+(c[0] + Math.cos(a) * rx * k).toFixed(2), +(c[1] + Math.sin(a) * rz * k).toFixed(2)] as P;
  });
export const PANYI: P = [-14.3, 74.6]; // เกาะปันหยี's karst (OSM relation 5886070; the coastline ring 37840026)
export const PHINGKAN: P = [-14.6, 81.2]; // เขาพิงกัน, drawn closer due south of เกาะปันหยี (real 21.9 km, 188°; drawn 16.5 km, 190°)
export const TAPU: P = [-14.9, 79.7]; // เกาะตาปู, just north-north-west of เขาพิงกัน's beach, standing in the water
export const ISLANDS: Island[] = [
  {id: 'panyi', c: PANYI, r: 0.9, h: 2.6, poly: [
    [-13.9, 72.8], [-14.2, 72.6], [-14.8, 73.8], [-15.1, 74.2], [-15.0, 74.7], [-14.4, 75.3], [-14.2, 76.6], [-13.5, 75.9],
    [-13.5, 74.9], [-13.8, 74.9], [-14.1, 73.7],
  ]},
  {id: 'phingkan', c: PHINGKAN, r: 1.0, h: 2.2, poly: ring(PHINGKAN, 1.3, 0.8, 9, 0.1)},
  // the islands OSM maps in the bay's east (ways 1312659955, 1312660680, 23492393, 23492394)
  {id: 'o1', c: [26.8, 62.9], r: 0.7, h: 2.4, poly: [[26.7, 63.5], [27.4, 63.2], [26.5, 62.0], [26.1, 62.7]]},
  {id: 'o2', c: [43.0, 61.7], r: 0.7, h: 2.6, poly: [[42.7, 61.7], [42.7, 62.5], [43.2, 62.5], [43.6, 61.0], [42.7, 61.0]]},
  {id: 'o3', c: [45.8, 64.7], r: 0.7, h: 2.4, poly: [[44.8, 64.7], [46.3, 65.4], [46.4, 63.8], [45.0, 64.3]]},
  {id: 'o4', c: [48.6, 66.1], r: 0.7, h: 2.8, poly: [[48.0, 65.3], [48.2, 66.5], [49.3, 66.7], [48.8, 65.4]]},
  // the bay's other towers, placed by hand where the imagery shows islands (approximate)
  {id: 'k1', c: [-24.0, 76.0], r: 1.2, h: 3.6, poly: ring([-24.0, 76.0], 1.3, 1.0, 9, 0.5)},
  {id: 'k2', c: [-22.0, 82.0], r: 0.9, h: 2.8, poly: ring([-22.0, 82.0], 0.9, 0.8, 8, 0.2)},
  {id: 'k3', c: [-3.0, 82.0], r: 0.8, h: 2.4, poly: ring([-3.0, 82.0], 0.8, 0.7, 8, 0.7)},
  {id: 'k4', c: [8.0, 78.0], r: 1.4, h: 4.0, poly: ring([8.0, 78.0], 1.5, 1.2, 10, 0.1)},
  {id: 'k5', c: [20.0, 74.0], r: 1.0, h: 3.0, poly: ring([20.0, 74.0], 1.0, 0.9, 8, 0.4)},
  {id: 'k6', c: [31.0, 68.0], r: 1.1, h: 3.2, poly: ring([31.0, 68.0], 1.2, 1.0, 9, 0.9)},
  {id: 'k7', c: [14.0, 81.0], r: 0.8, h: 2.6, poly: ring([14.0, 81.0], 0.8, 0.7, 8, 0.6)},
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

// ---- the water on land (OSM waterway=river, centrelines, RDP 0.35, kept inside the tile)
/** คลองพังงา (way 766776111) from the north-west edge down the valley's east side past the town, to ท่าด่าน */
export const RIVER: P[] = [
  [-11.5, -19.0], [-12.5, -17.0], [-10.1, -16.1], [-9.4, -8.6], [-6.5, -7.4], [-3.8, -4.3], [-1.0, -4.1], [0.2, -2.6],
  [1.4, -2.1], [2.8, 0.2], [5.9, 9.1], [5.8, 9.8], [3.8, 13.0], [3.4, 17.8], [2.8, 19.3], [0.0, 22.7], [-0.8, 24.2],
  [-2.1, 25.2], [-1.7, 26.3], [-1.7, 30.6], [-0.8, 31.5], [-2.2, 32.7], [-3.5, 33.6], [-3.8, 35.8], [-5.6, 36.6],
];
export const RIVER_W = 0.7;
/** the tidal channel of คลองพังงา from above ท่าด่าน through the mangroves to the bay at เกาะปันหยี; its last point lies in the sea */
export const CHANNEL: P[] = [
  [-3.8, 35.8], [-5.6, 36.6], [-5.4, 37.5], [-4.1, 38.5], [-6.4, 39.2], [-7.6, 40.3], [-7.0, 44.3], [-9.4, 50.6],
  [-10.5, 55.2], [-12.3, 60.1], [-12.9, 66.0], [-13.3, 72.0],
];
export const CHANNEL_W = 1.4;
/** the east channel (way 228547948), a tidal arm from the massif's foot to the bay */
export const EAST: P[] = [
  [10.9, 16.4], [9.8, 18.7], [8.9, 19.6], [9.2, 21.5], [8.5, 23.2], [9.1, 25.4], [7.9, 26.8], [8.0, 29.6], [10.5, 32.9],
  [10.0, 36.2], [11.8, 38.2], [13.0, 38.2], [14.1, 36.9], [15.8, 37.0], [16.6, 38.5], [16.8, 41.1], [20.0, 43.6], [21.5, 45.8],
  [21.7, 47.5], [21.3, 49.6], [18.1, 53.0], [16.6, 55.4], [15.3, 59.7], [15.8, 62.3], [17.7, 66.0],
];
export const EAST_W = 1.1;
/** คลองถนนใหม่ (ways 105494931 + 223987755): from the town's south end down to the main channel at ท่าด่าน */
export const THANONMAI: P[] = [
  [3.8, 13.6], [2.6, 14.0], [1.1, 15.5], [-0.2, 16.2], [-2.6, 17.9], [-3.0, 20.2], [-3.6, 21.4], [-3.2, 23.3], [-4.4, 30.8],
  [-6.7, 31.7], [-8.8, 33.2], [-9.6, 35.1], [-7.8, 40.0],
];

// ---- the town (OSM pins)
export const PILLAR: P = [0, 0]; // ศาลหลักเมืองพังงา (origin)
export const KHAO_CHANG: P = [-8.8, 15.0]; // เขาช้าง, the hill on the provincial seal (OSM node 14376890110)
export const MARKET: P = [-3.6, 14.3]; // the market on ถนนเพชรเกษม (OSM node 4643738190)
export const HOSPITAL: P = [-2.1, 12.2];
/** the governor's hall of 2383 at the foot of เขาช้าง by the market (estimate: OSM has no pin for the old hall) */
export const HALL: P = [-6.3, 14.4];
/** the landing on คลองพังงา where the refugees' boats come in, opposite the pillar */
export const LANDING: P = [2.3, 0.9];
/** ท่าด่าน, the pier on the tidal channel (OSM node 5503285952); the pier itself is a deck on piers into the channel */
export const THA_DAN: P = [-9.4, 38.4];
export const THA_DAN_PIER: [P, P] = [[-9.0, 38.4], [-6.8, 38.9]];
/** the town strip in the valley (imagery; not a legal boundary): the houses fill it */
export const TOWN: P[] = [
  [-2.0, -1.7], [0.3, -0.9], [1.7, 0.9], [2.4, 3.0], [2.7, 6.8], [2.4, 11.2], [0.8, 14.5], [-1.5, 16.5], [-4.5, 19.2], [-6.8, 19.8],
  [-6.9, 17.7], [-4.8, 16.2], [-2.2, 12.8], [-0.8, 9.0], [-0.6, 3.8], [-1.5, 0.0],
];

// ---- roads (OSM)
/** ถนนเพชรเกษม: the old ทล.4 down the valley through the town, then west toward ตะกั่วทุ่ง */
export const PHETKASEM: P[] = [
  [-7.6, -19.2], [-7.7, -12.3], [-5.6, -8.7], [-3.4, -6.0], [-2.4, -3.0], [-0.7, -1.5], [1.0, 0.7], [1.2, 5.6], [0.9, 10.9], [-4.3, 14.9],
  [-6.6, 18.9], [-9.8, 20.1], [-10.6, 22.2], [-12.0, 23.1], [-14.8, 27.2], [-17.0, 28.4], [-19.4, 28.1], [-22.4, 27.4],
  [-25.3, 25.6], [-29.0, 25.0], [-33.0, 26.2],
];
/** ทล.4311, the bypass round the town's south end and east to กระบี่ */
export const HWY4311: P[] = [
  [-7.8, 19.7], [-5.8, 21.4], [-1.4, 23.1], [1.7, 24.7], [2.4, 30.1], [7.9, 31.1], [12.7, 29.5], [16.0, 27.0], [18.1, 26.2],
  [23.8, 18.3], [29.2, 14.9], [30.0, 12.4],
];
/** ทล.4144 to ท่าด่าน */
export const RD4144: P[] = [
  [-14.9, 27.2], [-14.7, 30.6], [-15.8, 32.4], [-15.6, 35.0], [-14.5, 36.2], [-9.7, 37.3], [-9.3, 38.2],
];

// ---- the mine west of the ridge (imagery: terraced tailings and ponds, ~3 km WSW, unnamed)
export const MINE: P = [-14.2, 8.2];
/** the dredge's pond in the valley floor west of the ridge (world units) */
export const POND = {c: [-14.2, 9.0] as P, rx: 3.2, rz: 2.3};
/** the 19th-century open pit and sluices (เหมืองหาบ / รางเหมือง) on the stream north of the dredge's pond */
export const SLUICE: P = [-13.0, 4.0];

// ---- the cover: เกาะตาปู at legend scale, carved by hand where the real one stands (it folds away after the cover)
export const HERO_AT: P = [-19.0, 78.6];
export const HERO_H = 62; // the nail's height in units at legend scale (12 km: a giant spike spanning much of the frame)

/** limestone towers standing out of the forest on the massif east of the valley and the ridge west of the town (the valley's
 *  karst silhouette; placed on the hills of index.ts peaks) [x, z, height, radius] */
export const RIDGE_TOWERS: [number, number, number, number][] = [
  [13.2, -12.0, 3.2, 1.0], [14.6, -4.0, 3.8, 1.1], [13.6, 3.6, 3.4, 1.0], [14.2, 10.6, 2.8, 0.9], [19.2, -10.4, 2.6, 0.9],
  [20.4, 0.6, 3.0, 1.0], [-9.0, 10.4, 2.4, 0.6], [-8.8, 15.0, 2.6, 0.7], [-8.6, 6.8, 2.0, 0.6], [22.8, -16.6, 2.4, 0.9],
];
