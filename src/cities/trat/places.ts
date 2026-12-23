// Real positions (cloud's map, docs/briefs/trat_onep/README.md): world units at 350 m/unit, +x east, +z south, origin the
// city pillar shrine (ศาลเจ้าพ่อหลักเมืองตราด, 12.24320, 102.50839, OSM node 14252013179). Pure data so actors.ts, timeline.ts,
// geo.ts and Landmarks.tsx share it. Everything is at true scale: the town on คลองบางพระ, แม่น้ำตราด to its estuary, the
// Laem Sok peninsula, แหลมงอบ, the strait and the whole of เกาะช้าง (its west coast cut by the tile's west edge). The sea is
// ONE flat shape from the OSM coastline (shapely, simplified 0.35 units, no repeated or collinear points), cut at the tile
// edges; the islets south of เกาะช้าง are holes in it. Never a path river.
export type P = [number, number];
export const M_PER_UNIT = 350;

// the engine plants trees and ground over a square of the tile's width: the tile is square
export const TILE = {x0: -76, x1: 28, z0: -10, z1: 94};

/** the sea: OSM natural=coastline (the mainland chain 1369795559 + 307401385 and เกาะช้าง's ring), cut at the tile edges */
export const SEA: P[] = [
  [28.0, 94.0], [28.0, 12.2], [26.8, 10.8], [25.8, 10.4], [24.2, 11.2], [21.0, 14.2], [19.9, 13.6], [19.7, 14.5],
  [18.8, 14.8], [20.2, 15.5], [20.4, 17.0], [19.6, 16.2], [17.2, 17.3], [16.7, 19.6], [18.2, 20.4], [18.0, 21.9],
  [18.8, 21.9], [20.1, 23.2], [20.2, 24.6], [18.2, 24.2], [15.3, 24.6], [14.5, 25.6], [16.5, 32.0], [14.9, 35.4],
  [16.5, 37.1], [16.6, 38.3], [18.1, 39.9], [16.2, 42.7], [16.9, 44.3], [15.9, 44.9], [15.9, 46.2], [17.7, 48.2],
  [20.5, 49.6], [20.5, 52.3], [23.3, 54.7], [23.8, 56.5], [24.3, 56.6], [23.4, 57.3], [24.5, 56.7], [25.1, 59.8],
  [23.5, 63.2], [23.0, 62.3], [21.2, 61.2], [21.3, 60.9], [19.5, 60.4], [18.3, 61.2], [17.1, 60.0], [15.7, 59.9],
  [15.2, 59.2], [14.8, 59.5], [14.7, 59.1], [14.4, 59.4], [12.3, 58.2], [13.2, 54.7], [12.4, 53.0], [13.3, 51.2],
  [13.1, 49.5], [10.9, 47.2], [8.7, 42.4], [6.1, 40.1], [1.8, 37.5], [-9.3, 33.0], [-12.0, 30.6], [-13.7, 26.2],
  [-15.0, 25.1], [-19.2, 24.8], [-24.0, 23.2], [-30.3, 23.2], [-34.3, 23.8], [-36.1, 23.2], [-37.6, 19.8], [-39.1, 19.5],
  [-43.6, 15.7], [-47.9, 15.7], [-49.8, 14.1], [-50.9, 13.8], [-54.6, 15.0], [-56.2, 16.5], [-56.9, 17.9], [-56.1, 19.0],
  [-56.6, 20.0], [-58.5, 19.3], [-58.4, 18.5], [-60.4, 19.3], [-62.8, 17.1], [-64.5, 17.7], [-64.4, 18.3], [-65.0, 17.4],
  [-66.8, 17.8], [-68.2, 16.5], [-68.0, 15.9], [-69.3, 14.5], [-70.4, 14.5], [-70.4, 13.4], [-71.6, 11.4], [-70.7, 10.9],
  [-71.2, 10.2], [-70.2, 9.2], [-70.9, 7.2], [-71.6, 7.0], [-71.8, 6.4], [-69.2, 6.7], [-68.6, 5.9], [-68.2, 4.2],
  [-68.4, 3.0], [-69.0, 2.7], [-68.9, 1.4], [-71.6, -3.3], [-75.0, -7.6], [-76.0, -8.1], [-76.0, 29.4], [-74.0, 31.3],
  [-71.4, 30.4], [-72.5, 31.3], [-71.5, 32.2], [-69.5, 32.3], [-69.1, 31.6], [-67.2, 31.3], [-63.9, 31.9], [-60.9, 33.0],
  [-60.0, 34.0], [-58.0, 33.8], [-56.6, 34.7], [-55.6, 36.7], [-52.6, 39.1], [-52.5, 39.8], [-50.2, 41.3], [-48.3, 41.2],
  [-48.2, 42.3], [-47.4, 42.8], [-47.5, 45.0], [-46.9, 46.0], [-45.2, 46.8], [-44.2, 50.4], [-43.0, 51.0], [-43.2, 51.9],
  [-41.3, 53.7], [-41.0, 54.8], [-38.9, 55.4], [-39.4, 56.6], [-38.5, 57.9], [-39.4, 58.4], [-39.4, 59.0], [-38.7, 59.5],
  [-37.9, 61.9], [-35.6, 60.5], [-34.3, 61.8], [-34.1, 64.6], [-34.6, 65.4], [-37.0, 65.4], [-37.7, 67.5], [-36.9, 69.3],
  [-38.1, 70.1], [-36.2, 69.7], [-34.6, 67.6], [-34.2, 65.6], [-31.6, 67.2], [-28.3, 71.7], [-27.7, 74.1], [-26.4, 74.8],
  [-26.7, 75.5], [-24.9, 78.3], [-24.6, 80.2], [-22.7, 80.9], [-22.6, 81.6], [-20.9, 82.3], [-20.0, 83.1], [-20.2, 83.6],
  [-19.2, 84.2], [-20.5, 85.1], [-20.2, 86.0], [-22.1, 86.2], [-21.9, 86.8], [-22.5, 88.7], [-23.2, 89.0], [-22.3, 89.9],
  [-22.0, 91.2], [-23.4, 90.8], [-22.4, 91.8], [-22.7, 92.0], [-24.3, 90.8], [-24.0, 90.3], [-24.3, 89.6], [-26.0, 89.6],
  [-26.9, 87.9], [-29.7, 87.2], [-30.8, 85.5], [-33.7, 83.4], [-33.5, 82.1], [-34.7, 81.2], [-36.0, 79.0], [-35.7, 78.5],
  [-36.2, 79.0], [-36.9, 78.4], [-38.1, 78.8], [-38.8, 77.4], [-38.5, 76.3], [-40.0, 75.1], [-41.4, 76.3], [-41.3, 77.3],
  [-42.4, 77.2], [-42.3, 77.8], [-43.4, 79.0], [-43.1, 80.3], [-42.4, 80.4], [-42.0, 81.9], [-40.9, 82.6], [-40.3, 85.8],
  [-40.7, 88.1], [-43.5, 88.8], [-44.5, 88.3], [-45.5, 88.8], [-46.7, 87.7], [-47.5, 88.2], [-49.5, 88.0], [-49.8, 87.1],
  [-54.2, 84.7], [-59.3, 84.9], [-61.4, 86.0], [-61.4, 86.5], [-61.1, 86.3], [-61.2, 87.7], [-58.9, 88.5], [-58.8, 90.1],
  [-59.8, 90.6], [-61.6, 88.3], [-61.5, 87.3], [-62.5, 86.8], [-64.0, 83.2], [-66.7, 82.5], [-67.3, 81.4], [-65.6, 80.9],
  [-65.3, 78.7], [-65.7, 78.3], [-65.4, 77.7], [-66.5, 76.7], [-66.9, 74.6], [-68.5, 72.7], [-67.6, 69.4], [-68.0, 67.9],
  [-67.2, 65.4], [-67.5, 64.8], [-66.6, 64.0], [-66.8, 62.7], [-67.7, 58.5], [-70.3, 55.8], [-70.9, 55.7], [-71.3, 56.6],
  [-72.8, 54.0], [-72.5, 53.0], [-72.0, 53.0], [-72.5, 50.7], [-72.0, 50.1], [-72.2, 47.8], [-73.1, 44.3], [-76.0, 39.7],
  [-76.0, 94.0], [-12.7, 94.0], [-12.0, 91.4], [-9.6, 89.3], [-8.4, 89.6], [-8.0, 90.7], [-9.0, 91.8], [-8.1, 92.3],
  [-8.3, 93.9], [-9.0, 94.0],
];
/** islets cut out of the sea south of เกาะช้าง (เกาะง่าม, เกาะหวาย and others; OSM coastline rings) */
export const ISLETS: P[][] = [
  [[-52.5, 18.3], [-52.8, 17.7], [-52.6, 17.4], [-52.2, 17.9]],
  [[-70.3, 71.2], [-69.4, 71.8], [-69.7, 72.2], [-70.3, 71.7]],
  [[-37.0, 82.7], [-37.4, 83.9], [-37.8, 83.8], [-38.7, 82.1], [-37.6, 80.5], [-37.7, 82.5]],
  [[-36.2, 86.5], [-36.8, 85.2], [-36.0, 84.5], [-35.9, 85.9]],
  [[-6.0, 87.8], [-5.7, 87.3], [-5.0, 87.4], [-5.4, 87.7]],
  [[-2.2, 91.0], [-3.8, 91.7], [-4.6, 91.0], [-5.6, 91.1], [-5.7, 91.5], [-4.8, 92.0], [-5.8, 92.9], [-6.5, 91.7], [-3.6, 89.8], [-2.3, 90.4]],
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
export const inSea = (x: number, z: number) => inPoly(SEA, x, z) && !ISLETS.some((i) => inPoly(i, x, z));
/** trees never stand on the sea: a 2-unit grid of clearings over it */
export const SEA_CLEARINGS: [number, number, number, number][] = (() => {
  const out: [number, number, number, number][] = [];
  for (let x = TILE.x0 + 1; x < TILE.x1; x += 2)
    for (let z = TILE.z0 + 1; z < TILE.z1; z += 2) if (inSea(x, z)) out.push([x, z, 1.55, -1e9]);
  return out;
})();

// ---- the water on land (OSM waterway=river, centrelines, RDP 0.4, kept inside the tile)
/** แม่น้ำตราด (way 965118827) from the tile's north edge past the town's east side to its estuary; the last point lies in the
 *  sea (the estuary east of the Laem Sok peninsula) */
export const TRAT_RIVER: P[] = [
  [5.2, -10.0], [4.4, -8.3], [7.1, -2.7], [8.3, -1.2], [10.2, -0.2], [12.8, 3.0], [13.9, 4.8], [14.7, 10.4],
  [16.1, 14.1], [19.2, 16.3], [20.4, 19.4],
];
export const TRAT_RIVER_W = 1.4;
/** คลองบางพระ (way 211932320), the old town's canal, from the town down to แม่น้ำตราด (its tight meanders smoothed by hand,
 *  ≤ 0.6 units off OSM) */
export const BANGPHRA: P[] = [
  [-1.6, -0.1], [-0.1, 0.1], [0.6, 1.4], [1.8, 2.8], [3.6, 3.4], [5.2, 5.2], [7.6, 5.0], [10.0, 5.9], [11.8, 7.2], [12.2, 9.2],
  [13.4, 10.6], [14.7, 10.4],
];
export const BANGPHRA_W = 0.9;

// ---- the town (OSM pins and estimates)
export const PILLAR: P = [0, 0]; // ศาลเจ้าพ่อหลักเมืองตราด (origin)
/** the old town's landing on คลองบางพระ (the royal landing; estimate on the canal's west bank by the pillar) */
export const LANDING: P = [0.1, 1.5];
/** the governor's hall / the French command (estimate: OSM has no pin for the old hall); its flagpole in front */
export const HALL: P = [-1.7, 2.3];
export const FLAG: P = [-0.9, 1.95];
/** the town (imagery; not a legal boundary): the old town round the pillar and the canal, growing out along the roads */
export const TOWN: P[] = [
  [-3.0, -2.4], [0.0, -3.0], [3.0, -2.2], [4.6, 0.6], [5.0, 3.6], [3.2, 4.6], [0.6, 4.2], [-2.0, 4.6], [-3.6, 2.4], [-3.8, -0.4],
];
/** Pier 112 on คลองบางพระ (OSM node 1651157668): the market reach of the canal, shophouses both banks */
export const MARKET: P = [1.4, 0.8];

// ---- the estuary: ปากน้ำตราด, where Taksin's boats took the Chinese junks (ราว 2310)
export const MOUTH: P = [20.4, 19.4];
export const JUNKS_AT: P = [21.6, 23.0];

// ---- แหลมงอบ and the strait (OSM)
export const LAEM_NGOP: P = [-35.6, 22.5]; // แหลมงอบ (OSM node 369495330)
export const MEMORIAL: P = [-37.1, 20.4]; // อนุสรณ์สถานยุทธนาวีที่เกาะช้าง (OSM node 2510102809)
export const NGOP_PIER: P = [-37.8, 21.4]; // Laem Ngop pier (OSM node 2223926452), its head in the water
export const CENTREPOINT: P = [-43.8, 17.1]; // the mainland car-ferry pier (OSM node 307385609)
export const DAN_KHAO: P = [-62.8, 32.6]; // the ferry pier on เกาะช้าง (OSM node 12566757326)
export const TAN_MAYOM: P = [-47.1, 42.1]; // ท่าเรือธารมะยม on เกาะช้าง's east coast (OSM node 2507794747)
/** น้ำตกธารมะยม up the stream from the pier (estimate, ~1 km inland), on the slope of the hill behind it (FALLS_HILL) */
export const FALLS: P = [-50.5, 44.4];
export const FALLS_HILL: [number, number, number, number] = [-51.4, 45.2, 3.6, 1.6];
/** the park pier: its root on the shore, its head in the water off ท่าเรือธารมะยม */
export const PIER_ROOT: P = [-48.2, 42.5];
export const PIER_HEAD: P = [-46.9, 42.25];

// ---- เกาะช้าง (OSM peaks; heights drawn ×3 for grandeur; every peak's 1.7 r stays on the island)
export const SALAK_PHET: P = [-52.3, 69.6]; // เขาสลักเพชร 744 m (OSM node 2507757432)
export const CHOM_PRASAT: P = [-67.3, 45.1]; // เขาจอมปราสาท 630 m (OSM node 14318240611)
/** หาดทรายขาว (White Sand Beach) on the west coast: the beach strip and the resorts behind it (imagery estimate) */
export const BEACH: P = [-66.9, 60.5];
export const RESORTS: P = [-65.4, 60.5];
/** the beach's waterline (x by z, traced off the sea polygon) from z 58.5 to 64 */
const BEACH_LINE: P[] = [
  [58.5, -67.65], [59.0, -67.55], [59.5, -67.45], [60.0, -67.35], [60.5, -67.25], [61.0, -67.15], [61.5, -67.05], [62.0, -66.9],
  [62.5, -66.8], [63.0, -66.75], [63.5, -66.65], [64.0, -66.55],
];
export const coastX = (z: number) => {
  const c = Math.max(58.5, Math.min(64, z));
  const i = Math.min(BEACH_LINE.length - 2, Math.floor((c - 58.5) / 0.5));
  const [z0, x0] = BEACH_LINE[i];
  const [z1, x1] = BEACH_LINE[i + 1];
  return x0 + ((x1 - x0) * (c - z0)) / (z1 - z0);
};
/** the battle of 17 ม.ค. 2484 south of เกาะช้าง, west of เกาะงาม (OSM relation: 11.9487 N, 102.4411 E = x -20.9, z 93.1, on the
 *  tile's south edge), where the Thai ships lay at anchor; the fleets meet in the open water between เกาะช้าง's south coast and
 *  the tile's south edge */
export const BATTLE: P = [-30.0, 90.8];

// ---- roads (OSM)
/** ทล.3148 ถนนตราด-แหลมงอบ (its first metres moved off the canal landing) */
export const RD3148: P[] = [
  [-0.1, 3.0], [-2.7, 9.1], [-7.4, 11.3], [-11.9, 15.6], [-17.8, 17.7], [-20.5, 19.6], [-25.2, 21.7], [-32.1, 20.3],
  [-33.5, 20.3], [-34.5, 21.3],
];
/** ทล.3156 along the coast north-west of แหลมงอบ */
export const RD3156: P[] = [
  [-63.0, -10.0], [-63.1, -7.2], [-69.0, -4.6], [-67.0, -2.1], [-65.8, 1.6], [-63.2, 3.8], [-62.0, 9.2], [-60.5, 11.1],
  [-53.7, 12.8], [-50.1, 12.8], [-41.0, 15.6], [-38.8, 17.3], [-35.6, 17.7], [-33.8, 20.6],
];
/** ทล.3155 down the Laem Sok peninsula */
export const RD3155: P[] = [
  [-2.2, 7.6], [7.7, 14.5], [11.3, 19.5], [9.6, 23.9], [11.1, 28.7], [10.8, 32.0], [13.1, 36.9], [13.9, 46.6],
  [13.6, 49.3], [14.6, 53.4], [14.3, 57.0], [15.1, 58.1], [18.1, 58.1], [20.9, 59.0], [22.7, 60.7], [23.5, 62.7],
];

// ---- the cover: a giant elephant wading the bay toward เกาะช้าง (it sinks away after the cover)
export const HERO_AT: P = [-24.0, 44.0];
export const HERO_S = 18; // the elephant model (~3.2 units long) at ×18: ~58 units long, ~42 tall
