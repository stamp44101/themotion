// Real positions (cloud's map, docs/briefs/prachuap_onep/README.md and its geojson): world units at 100 m/unit, +x east,
// +z south, origin the city pillar shrine (ศาลหลักเมือง, 11.81117, 99.79671, OSM node 2401119016). Pure data so actors.ts,
// timeline.ts, geo.ts and Landmarks.tsx share it. Everything from อ่าวน้อย (N) to the south shore of อ่าวมะนาว is at true scale.
// South of z = 36 the map is drawn closer (z' = 36 + 0.22 (z - 36), x shrinking to 0.55 by z = 100) so หว้ากอ (10.8 km SSW)
// stands at the tile's south edge on its real bearing (204 drawn, 202.6 real). The sea is ONE flat shape from the OSM
// coastline, cut at the tile's edges, with the islands as holes (raised as low hills). Never a path river.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -40, x1: 46, z0: -48, z1: 56};

/** the gulf: OSM natural=coastline (mainland), simplified to 0.25 units; the piers at the fish market and อ่าวน้อย removed */
export const SEA: P[] = [
  [28.9, -48.0], [30.1, -44.3], [31.2, -42.9], [31.6, -42.5], [31.8, -42.3], [32.1, -42.1], [32.4, -41.9], [32.7, -41.9],
  [32.9, -42.4], [33.2, -41.7], [38.0, -41.6], [39.7, -38.1], [40.8, -36.4], [41.8, -35.7], [42.3, -34.2], [41.1, -29.6],
  [41.3, -27.7], [40.1, -24.9], [39.9, -22.1], [38.9, -20.5], [38.1, -19.3], [35.7, -18.9], [35.1, -19.4], [34.7, -25.5],
  [36.8, -28.9], [36.7, -29.4], [35.0, -30.6], [33.5, -31.3], [29.8, -31.7], [26.2, -31.6], [22.8, -31.0], [19.3, -29.2],
  [16.7, -27.3], [11.7, -22.2], [6.3, -14.7], [4.6, -11.3], [3.9, -8.5], [2.6, -8.0], [1.9, -7.2], [3.0, -5.5], [3.1, -4.4],
  [2.7, -1.5], [2.8, 3.3], [3.1, 3.5], [2.9, 4.8], [3.6, 9.6], [4.7, 12.7], [6.6, 16.1], [6.3, 16.3], [9.2, 19.5],
  [13.1, 22.5], [14.8, 25.5], [16.3, 26.9], [18.7, 27.4], [20.3, 24.8], [20.7, 24.7], [21.3, 24.6], [22.7, 25.9],
  [23.8, 30.1], [23.1, 33.8], [22.1, 36.0], [17.5, 36.4], [18.2, 36.0], [18.1, 35.0], [19.0, 32.6], [19.0, 30.8],
  [18.4, 29.8], [14.5, 29.4], [10.1, 30.1], [6.8, 32.0], [4.7, 33.9], [3.1, 36.0], [0.2, 37.0], [-1.2, 37.9], [-1.4, 38.5],
  [0.1, 39.4], [5.0, 39.3], [5.7, 40.0], [7.3, 40.3], [6.4, 41.1], [6.7, 41.4], [6.3, 42.0], [5.2, 42.3], [6.4, 42.5],
  [7.1, 43.4], [8.0, 43.6], [8.2, 44.1], [10.4, 44.7], [11.0, 45.1], [10.8, 45.9], [7.0, 46.2], [8.3, 45.5], [6.7, 45.1],
  [3.0, 45.7], [1.7, 45.6], [0.3, 44.1], [-2.0, 44.5], [-3.9, 44.1], [-5.5, 44.4], [-5.9, 44.3], [-11.6, 46.0], [-14.1, 46.9],
  [-35.5, 56.0], [46.0, 56.0], [46.0, -48.0],
];
/** islands (OSM closed coastline): the three of เกาะหลัก in อ่าวประจวบ, and เกาะแอ่น / เกาะเหลื่อม off อ่าวมะนาว */
export const ISLANDS: {c: P; r: number; h: number; poly: P[]}[] = [
  {c: [20.3, 14.8], r: 1.26, h: 0.9, poly: [[19.9, 16.4], [21.3, 15.5], [21.5, 14.6], [20.4, 13.4], [19.7, 13.8], [19.1, 14.6], [19.2, 15.4]]},
  {c: [21.6, 22.0], r: 1.12, h: 0.8, poly: [[21.5, 23.4], [22.5, 22.8], [22.4, 21.4], [21.2, 20.6], [20.8, 20.8], [20.5, 21.4], [21.2, 23.1]]},
  {c: [29.2, 18.3], r: 1.99, h: 1.4, poly: [[27.9, 20.1], [30.3, 20.1], [31.3, 19.2], [30.4, 17.4], [30.4, 16.0], [29.4, 15.9], [28.3, 16.5], [27.6, 17.6], [27.3, 18.9], [27.5, 19.5]]},
  {c: [13.0, 38.9], r: 0.7, h: 0.6, poly: [[11.5, 39.1], [13.6, 39.1], [14.3, 38.9], [13.2, 38.5]]},
  {c: [32.3, 40.5], r: 1.13, h: 1.0, poly: [[31.0, 41.0], [34.4, 40.9], [34.5, 40.4], [32.4, 40.0], [32.6, 39.6], [31.1, 39.7], [31.2, 40.0], [30.2, 40.6]]},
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

// ---- hills (OSM peaks; heights at true scale except เขาช่องกระจก, drawn 2.4 for 94 m: a steep limestone knoll whose crown
// and chedi must read over the town's roofs)
export const CHONG_KRACHOK: P = [1.6, -4.8]; // เขาช่องกระจก, วัดธรรมิการาม on its crown
export const CK_H = 2.4;
export const LOM_MUAK: P = [21.4, 30.0]; // เขาล้อมหมวก (OSM 21.8, 28.6; the peak drawn on the headland's middle)
export const TA_MONG_LAI: P = [35.9, -38.0]; // เขาตาม่องล่าย
export const KHLONG_WAN_HILL: P = [-0.6, 41.6]; // เขาคลองวาฬ, closing อ่าวมะนาว on the south

// ---- the town on อ่าวประจวบ (OSM pins)
export const PILLAR: P = [0, 0]; // ศาลหลักเมือง (origin)
export const HALL: P = [1.0, -1.8]; // ศาลากลางจังหวัด (OSM 1.4, -1.1; drawn 0.7 N, between the long street and the beach road)
/** ที่ว่าการเมือง (2441), by the beach where the town began (estimate: the old seat is not in OSM) */
export const SEAT: P = [0.8, 1.8];
export const STATION: P = [-3.4, 3.8]; // สถานีรถไฟประจวบฯ, the old station (terminus 2457)
export const NIGHT_MARKET: P = [-0.5, 3.2]; // ตลาดโต้รุ่ง
export const FISH_PIER: P = [2.8, 2.6]; // สะพานปลา (its deck runs out into the bay to (6.4, 2.6))
/** the old town between the railway and the beach (imagery; not a legal boundary): the houses fill it */
export const OLD_TOWN: P[] = [
  [-2.4, 1.0], [2.2, 1.0], [2.4, 7.0], [3.0, 11.0], [3.4, 13.6], [-0.4, 14.4], [-1.6, 10.0], [-2.2, 6.0],
];
// (the house grid starts at z = 1: the engine levels the ground ~5 units round it, and เขาช่องกระจก must keep its height;
// the strip north of z = 1, the pillar, the hall and the seat, is drawn by hand in Landmarks.tsx)

// ---- the railway (OSM, the Southern Line): from the north edge down the plain, through the town past the station, then
// south-west inland past the base toward หว้ากอ. Hand-drawn in Landmarks.tsx (the engine's rail is straight only).
export const RAIL: P[] = [
  [11.7, -48.0], [1.2, -32.0], [-8.3, -14.9], [-8.2, -10.1], [-3.4, 3.8], [-2.2, 6.8], [-2.0, 10.2], [-12.1, 33.2],
  [-14.0, 36.5], [-21.5, 41.4], [-26.6, 45.6], [-29.0, 49.6], [-33.0, 56.0],
];
// (south of the base the line is drawn ~2 units west of its warped OSM line: the real line passes ~0.9 km inland of the
// science park, and the south warp would otherwise run it through the park)


// ---- roads (OSM)
/** ทล.4 เพชรเกษม, down the plain west of the town */
export const HWY4: P[] = [[-14.4, -48.0], [-17.0, -34.3], [-16.3, -18.3], [-26.9, 34.0], [-27.3, 37.9], [-26.8, 42.1], [-29.5, 44.4], [-38.0, 47.8]];
/** road 326 west from the town toward ด่านสิงขร */
export const RD326: P[] = [[-1.2, -2.0], [-12.6, -6.8], [-18.2, -8.0], [-40.0, -12.0]];
/** ถนนพิทักษ์ชาติ, the town's long street */
export const OLD_STREET: P[] = [[-1.2, -2.6], [-1.2, 3.0], [-1.3, 8.0], [-1.9, 14.6]];
/** the beach road along the bay */
export const BEACH_RD: P[] = [[1.9, -3.0], [2.3, 1.0], [2.4, 4.8], [2.9, 9.4], [3.8, 12.4], [5.4, 15.4], [7.6, 19.4], [10.4, 22.4]];
/** ถนนเกาะหลัก, south-west out of the town */
export const KOLAK_RD: P[] = [[-1.9, 14.6], [-4.0, 15.4], [-9.2, 15.6], [-13.8, 17.1], [-23.6, 18.7]];

// ---- the airfield of กองบินน้อยที่ 5 (OSM runways) and อ่าวมะนาว
export const RUNWAY: [P, P] = [[-6.6, 28.6], [12.2, 24.4]];
export const RUNWAY2: [P, P] = [[8.8, 30.2], [8.6, 20.6]];
export const HANGARS: P = [11.4, 27.6];
export const MEMORIAL: P = [15.3, 27.1]; // อนุสาวรีย์วีรชน 8 ธันวาคม 2484
export const MANAO_BEACH: P = [8.4, 30.2]; // the landing beach on อ่าวมะนาว's north shore below the airfield (on land)
/** the line the landed soldiers stand on, ~0.5 unit inland of the waterline */
export const BEACH_LINE: [P, P] = [[6.0, 32.2], [10.6, 29.3]];
/** the transports anchored in อ่าวมะนาว (2484) */
export const TRANSPORTS: P[] = [[11.0, 35.4], [14.8, 34.2], [7.0, 36.2]];

// ---- หว้ากอ (far place, drawn at the south edge on its real bearing): the 2411 camp, today's science park
export const WAKO: P = [-23.4, 48.9];
/** the beach in front of the camp, where the King's boat lands */
export const WAKO_BEACH: P = [-21.6, 49.8];
/** the King's steamer anchored off หว้ากอ */
export const STEAMER: P = [-28.0, 54.6];

// ---- the cover: the giant telescope on the plain west of the town (open ground; the town reaches it only in the grow
// beat, after it has gone)
export const SCOPE_AT: P = [-14, 8];
export const SCOPE_S = 34; // tube length in units (3.4 km: legend scale)
/** where the cover's sun stands over the bay (world x, y, z): the telescope points at it */
export const SUN_AT: [number, number, number] = [18, 15, -14];
export const SUN_R = 5;
