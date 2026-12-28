// Real positions (cloud's map, docs/briefs/mukdahan_onep/README.md): world units at 100 m/unit, +x east, +z south, origin
// วัดศรีมงคลใต้ (16.54368, 104.73106, OSM way 1452159194), the town's first temple on the bank by the mouth of Huai Bang Muk.
// Pure data shared by the actors, timeline, geo and Landmarks. Everything is at true scale on one 84 x 108 tile (12 units of both banks north of the bridge, so the bridge shots do not look off the tile), the
// Second Friendship Bridge (6.4 km N) included. The Mekong runs north to south here, ~1.4 km wide; Mukdahan is on the west
// bank, Savannakhet (Kaysone Phomvihane, Laos) on the east. Both banks come from OSM's Mekong riverbank (relation 3987015),
// sampled every 3 units of z and simplified to 0.12 units; drawn as ONE flat shape cut at the north and south tile edges.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -46, x1: 56, z0: -72, z1: 30};

/** the Mekong: the Thai (west) bank north to south, then the Lao (east) bank back north; cut at the tile's north and south edges */
export const MEKONG: P[] = [
  [5.45, -72.0], [5.4, -64.0], [4.8, -58.0], [1.2, -37.0], [0.0, -28.0], [-0.7, -19.0], [-0.7, -13.0], [-0.5, -10.0], [1.0, -1.0],
  [3.9, 11.0], [5.0, 14.0], [11.6, 26.0], [13.3, 30.0],
  [27.7, 30.0], [26.0, 26.0], [19.7, 11.0], [18.7, 8.0], [15.7, -4.0], [13.9, -16.0], [13.7, -22.0], [14.3, -31.0], [15.5, -40.0], [18.1, -52.0],
  [18.5, -55.0], [19.1, -64.0], [19.15, -72.0],
];
export const THAI_BANK: P[] = MEKONG.slice(0, 13);
export const LAO_BANK: P[] = MEKONG.slice(13).reverse();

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
export const inWater = (x: number, z: number) => inPoly(MEKONG, x, z);
/** the bank's x at z (bank is a list running in z) */
export const bankX = (bank: P[], z: number) => {
  const b = [...bank].sort((p, q) => p[1] - q[1]);
  if (z <= b[0][1]) return b[0][0];
  for (let i = 1; i < b.length; i++) if (z <= b[i][1]) return b[i - 1][0] + ((b[i][0] - b[i - 1][0]) * (z - b[i - 1][1])) / (b[i][1] - b[i - 1][1]);
  return b[b.length - 1][0];
};
/** trees never stand on the water: a 2-unit grid of clearings over the river */
export const WATER_CLEARINGS: [number, number, number, number][] = (() => {
  const out: [number, number, number, number][] = [];
  for (let x = TILE.x0 + 1; x < TILE.x1; x += 2) for (let z = TILE.z0 + 1; z < TILE.z1; z += 2) if (inWater(x, z)) out.push([x, z, 1.55, -1e9]);
  return out;
})();

// ---- the old town on the west bank (OSM pins)
/** วัดศรีมงคลใต้ (origin): the town's temple by the bank, home of Phra Chao Ong Luang */
export const WAT_SMT: P = [0, 0];
/** the mouth of Huai Bang Muk (OSM คลองมุก, way 243983487): where the town was founded. The creek itself is ~20 m wide
 *  (0.2 units) and is not drawn. */
export const MUK_MOUTH: P = [-1.7, -6.9];
/** the palm with seven crowns of the legend, on the bank by the creek's mouth (legend; no pin) */
export const PALM7: P = [-1.6, -5.4];
/** ศาลหลักเมือง (OSM way 1442313264) */
export const PILLAR: P = [-4.6, 0.3];
/** ศาลากลางจังหวัดมุกดาหาร (OSM way 1452164424) */
export const HALL: P = [-5.4, -2.5];
/** ตลาดอินโดจีน on the bank (OSM way 1442750043): a strip of stalls along the riverside road */
export const MARKET: P = [0.9, 3.0];
/** หอแก้วมุกดาหาร (OSM way 1453436087 is at 2.2, 19.5): drawn 1.4 units nearer the river so road 2034 passes west of it */
export const TOWER_PIN: P = [2.2, 19.5];
export const TOWER: P = [3.6, 19.5];
/** the Second Thai-Lao Friendship Bridge (OSM way 1560876870): the Thai abutment, the Lao abutment (2.05 km with its
 *  approaches; 1,600 m over the water) */
export const BRIDGE: [P, P] = [[1.7, -63.5], [22.3, -61.8]];
/** Savannakhet's old town on the far bank (the Kaysone memorial, OSM node 2467919145, 16.56122 104.74676) */
export const SAVAN: P = [16.8, -19.4];

/** the old town along the bank, from the creek's mouth to the market (imagery; not a legal boundary): its houses fill it */
export const OLD_CORE: P[] = [
  [-2.6, -10.4], [-1.6, -7.8], [-1.2, -4.4], [-0.4, -1.2], [0.1, 2.0], [0.9, 5.4], [1.6, 9.0],
  [-2.8, 9.8], [-6.6, 6.0], [-8.2, 0.4], [-7.6, -5.2], [-5.4, -9.4],
];

// ---- roads (OSM, chained and simplified to 0.5 units)
/** ทล.212 (ชยางกูร): north-south through the west of the town */
export const R212: P[] = [[-46.0, 20.5], [-40.0, 15.6], [-13.6, -5.9], [-13.6, -15.2], [-11.6, -20.7], [-11.8, -34.9], [-12.7, -63.9], [-12.6, -72.0]];
/** ทล.239: from 212 east to the bridge */
export const R239: P[] = [[-12.6, -64.1], [-4.0, -63.8], [1.7, -63.5]];
/** ถนนสำราญชายโขงเหนือ: the riverside road north to the bridge (kept ~1.3 units inland of the bank) */
export const RIVER_N: P[] = [[-1.1, -3.5], [-1.9, -13.4], [-1.6, -24.7], [0.6, -44.0], [1.5, -56.0], [-0.1, -60.4], [-2.4, -63.7]];
/** ถนนสมุทรศักดารักษ์ and ทล.2034: the old town's street along the bank, south past the tower */
export const RIVER_S: P[] = [[-1.1, -3.5], [-0.9, 2.3], [-0.1, 7.0], [1.5, 15.9], [0.5, 23.3], [1.2, 26.0], [1.8, 30.0]];
/** ถนนพิทักษ์พนมเขต: the main street from the west to the river */
export const MAIN_ST: P[] = [[-46.0, 1.7], [-40.0, 1.1], [-25.1, -0.3], [-22.6, 1.9], [-19.5, 5.4], [-2.2, 2.5], [-0.9, 2.3]];
/** มห.2029 */
export const R2029: P[] = [[-13.6, -8.1], [-8.4, -6.9], [-7.2, -5.5]];
/** มห.4040, the loop south-west */
export const R4040: P[] = [[0.5, 23.3], [-3.8, 23.9], [-10.3, 16.4], [-14.6, 16.6], [-22.2, 12.5], [-30.2, 5.0], [-30.6, -2.2], [-29.6, -3.9], [-25.8, -6.3], [-20.9, -7.7], [-13.6, -8.1]];
// Laos
/** the riverside road of Savannakhet (ทาง 9 ตะวันตก / ถนนท่าเมือง) */
export const LAO_RIVER: P[] = [[17.0, -7.9], [16.8, -25.6], [16.6, -34.1], [18.4, -46.6], [20.1, -53.6], [20.8, -72.0]];
/** ทาง 9: east out of the old town */
export const LAO_9: P[] = [[17.0, -7.9], [31.7, 1.6], [37.0, 2.1], [44.0, 4.6], [56.0, 8.9]];
/** ถนนลาดสะวงเสิก */
export const LAO_LAT: P[] = [[18.6, -29.2], [21.0, -5.5]];
/** ถนนไกสอนพมวิหาน */
export const LAO_KAYSONE: P[] = [[37.1, 2.1], [40.3, -31.4], [44.0, -43.0], [53.4, -72.0]];
/** ทาง 9 from the bridge into Savannakhet */
export const LAO_BRIDGE_RD: P[] = [[22.3, -61.8], [26.2, -62.5], [30.4, -61.7], [38.0, -61.7], [44.0, -60.9]];
export const LAO_9W: P[] = [[26.0, -36.6], [35.4, -50.9], [44.0, -56.0]];
