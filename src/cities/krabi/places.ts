// Real positions (cloud's map, docs/briefs/krabi_onep/README.md): world units at 150 m/unit, +x east, +z south, origin the
// city pillar shrine (ศาลหลักเมืองกระบี่, 8.05961, 98.91801, OSM node 4666783992). Pure data so actors.ts, timeline.ts, geo.ts
// and Landmarks.tsx share it. The town on the west bank of the Krabi river, เขาขนาบน้ำ 2 km up it, the old town at บ้านตลาดเก่า
// 4.5 km north, the estuary, เกาะกลาง's mangroves and the bay are at true scale, traced from Esri imagery and OSM. Two far
// places are drawn closer on their real bearing: ไร่เลย์ (10 km, 238 deg) at the tile's west edge, หมู่เกาะพีพี (38 km, 205 deg)
// in its south-west corner. The sea and the estuary are ONE flat shape (no repeated or collinear points), never a path river.
export type P = [number, number];
export const M_PER_UNIT = 150;

// the engine plants trees and ground over a square of the tile's width: the tile is square (12 x 12 km)
export const TILE = {x0: -40, x1: 40, z0: -34, z1: 46};

/** the estuary and the bay, traced from imagery (OSM's coastline treats เกาะกลาง's mangroves as sea): the west shore from
 *  อ่าวน้ำเมา to the town's south point, up the town's riverfront to the mouth of the upper river, down เกาะกลาง's west shore
 *  and its sand spit, cut at the tile's south and west edges */
export const SEA: P[] = [
  [-40, 21], [-36, 22.6], [-32.5, 26.3], [-28.5, 26.6], [-25, 23.2], [-21.2, 20.4], [-18, 16.2], [-15, 13.6], [-11.2, 11.6],
  [-7.4, 10.9], [-3.6, 9.4], [-1.3, 6.4], [-0.2, 3.4], [1.0, 0.6], [1.2, -2.4], [2.8, -3.2], [3.7, 1.2], [4.6, 6.8],
  [4.3, 12.2], [3.9, 16.8], [6.6, 21.8], [10.4, 26.8], [14.6, 31.4], [18.2, 35.4], [21.2, 39.2], [23.6, 42.4], [25.8, 46],
  [-40, 46],
];

/** karst islands standing in the bay, cut out of the sea. Both are far places drawn closer on their real bearing. */
export type Island = {id: string; c: P; r: number; h: number; poly: P[]};
const ring = (c: P, rx: number, rz: number, n = 9, rot = 0): P[] =>
  Array.from({length: n}, (_, i) => {
    const a = rot + (i / n) * Math.PI * 2;
    const k = 1 + 0.12 * Math.sin(i * 2.3 + c[0]);
    return [+(c[0] + Math.cos(a) * rx * k).toFixed(2), +(c[1] + Math.sin(a) * rz * k).toFixed(2)] as P;
  });
/** ไร่เลย์'s headland (real 10.2 km at 238 deg; drawn 6.6 km at 238 deg, at the tile's west edge) */
export const RAILAY: P = [-37.4, 23.4];
/** หมู่เกาะพีพี (real 38 km at 205 deg; drawn 7.5 km at 228 deg in the tile's south-west corner: so that it also lies on its
 *  real bearing from ไร่เลย์, 194 deg, within the check's 30) */
export const PHIPHI: P = [-37.2, 33.5];
export const ISLANDS: Island[] = [
  {id: 'railay', c: RAILAY, r: 1.6, h: 5.0, poly: ring(RAILAY, 2.0, 1.7, 10, 0.3)},
  {id: 'phiphi', c: PHIPHI, r: 1.4, h: 5.2, poly: ring(PHIPHI, 2.2, 1.4, 10, 0.1)},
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

// ---- the water on land (centrelines traced from imagery and OSM's riverbanks)
/** แม่น้ำกระบี่ above the town: from the estuary up past the town's riverfront, between the two peaks of เขาขนาบน้ำ and on
 *  north past บ้านตลาดเก่า to the tile's north edge. Its first point lies in the estuary. */
export const RIVER: P[] = [
  [1.9, 0.4], [1.2, -2.6], [0.6, -5.6], [0.5, -8.8], [0.9, -11.2], [1.8, -13.8], [2.4, -16.4], [3.2, -18.8], [2.2, -20.8],
  [0.4, -22.4], [-0.4, -24.6], [-1.0, -27.0], [-2.4, -28.8], [-3.4, -31.2], [-4.0, -34],
];
export const RIVER_W = 1.3;
/** the wide tidal channel that joins the river opposite the town and loops east and south round เกาะกลาง to the sea */
export const EAST: P[] = [
  [2.6, -2.6], [6, -4.2], [9.5, -3.6], [12.5, -5.2], [15, -8.2], [18.4, -9.2], [21.6, -7.2], [23.8, -3.6], [26.4, 1.2],
  [28.4, 5.4], [30.2, 10.6], [31.6, 16.4], [31, 22.4], [30.4, 28.4], [31.6, 34.6], [33.6, 40.4], [35, 46],
];
export const EAST_W = 1.2;
/** คลองจิหลาด and the mangrove channel west of the town, into the estuary at the town's south-west */
export const WEST: P[] = [
  [-40, -1.6], [-34.6, -3.4], [-29.4, -1.0], [-25.4, 3.4], [-21.2, 5.8], [-17.0, 7.2], [-13.6, 9.4], [-11.6, 12.4],
];
export const WEST_W = 1.0;

// ---- the town of today (ปากน้ำ, OSM pins)
export const PILLAR: P = [0, 0]; // ศาลหลักเมืองกระบี่ (origin)
/** ศาลากลางจังหวัดกระบี่ (OSM way 278488831): the seat moved here to ปากน้ำ in 2443 */
export const HALL: P = [-0.6, 0.5];
/** ท่าเรือเจ้าฟ้า, the town pier on the river; the pier deck runs out into the water */
export const CHAO_FA: P = [0.9, -2.4];
export const CHAO_FA_PIER: [P, P] = [[0.9, -2.3], [2.3, -2.0]];
/** ประติมากรรมปูดำ, the black crab on the riverfront (OSM node 3371474387) */
export const CRAB: P = [-0.6, -5.6];
/** ตลาดสดมหาราช (OSM way 242999436) */
export const MARKET: P = [-3.4, -7.0];
/** the walking street and the night market by the crab (OSM ways 1106284467, 1106273693) */
export const NIGHT_MARKET: P = [-1.6, -4.2];
/** the town on the west bank (imagery; not a legal boundary): the houses fill it */
export const TOWN: P[] = [
  [-2.2, 6.6], [-1.0, 4.4], [-0.4, 1.6], [0.2, -2.4], [-0.6, -5.0], [-0.8, -9.0], [-1.0, -13.0], [-3.4, -16.0], [-6.0, -14.0],
  [-7.4, -8.0], [-8.0, -2.0], [-7.6, 4.0], [-5.4, 9.0],
];

// ---- เขาขนาบน้ำ: two limestone hills either side of the river (the cave pin, OSM node 4467179689, on the east one)
export const KKN_W: P = [0.2, -14.5];
export const KKN_E: P = [3.4, -13.3];
/** ~100 m real, drawn ~4x (as a landmark is drawn up to read) */
export const KKN_H = 3.2;
export const KKN_R = 0.85;

// ---- the old town at บ้านตลาดเก่า, ตำบลกระบี่ใหญ่ (OSM: the fresh market, way 1109965287)
export const OLD_TOWN: P = [-6.4, -29.6];
/** the first governor's hall (ราว 2415; no pin: drawn by the old market) */
export const OLD_HALL: P = [-7.6, -28.6];
/** the landing on the river's west bank below the old town */
export const OLD_LANDING: P = [-3.4, -28.2];
/** where the legend's swords are dug up, on the high ground west of the old town (the legend names no place) */
export const DIG: P = [-9.4, -26.4];

// ---- roads (OSM, simplified)
/** ถนนอุตรกิจ: from บ้านตลาดเก่า down the west bank to the town */
export const TOWN_RD: P[] = [
  [-6.6, -34], [-6.4, -29.8], [-5.6, -26.0], [-4.4, -20.4], [-3.0, -14.6], [-1.8, -9.4], [-1.3, -4.4], [-1.6, -0.2], [-2.4, 6.2],
];
/** ทล.4, west from the town toward อ่าวลึก and อ่าวนาง */
export const HWY4: P[] = [[-4.3, -19.6], [-12.4, -19.4], [-20.4, -17.2], [-28.6, -18.4], [-40, -20.6]];
/** the old road west from บ้านตลาดเก่า */
export const NORTH_RD: P[] = [[-6.5, -32.2], [-15.0, -31.8], [-26.0, -29.4], [-40, -31.2]];

// ---- the rubber and oil-palm groves on the higher ground west of the town
export const GROVE = {c: [-19.0, -24.0] as P, rx: 6.5, rz: 3.6};
/** the drying racks for the rubber sheets by the grove */
export const RACKS: P = [-14.2, -22.6];

// ---- the cover: a giant ancient sword (กระบี่) pulled out of the earth on เกาะกลาง by hand, at legend scale
export const HERO_AT: P = [9.0, 12.0];
export const HERO_L = 84; // the blade and hilt, in units (legend scale: ~13 km, most of the tile)
/** the sword comes out leaning west over the estuary and the town (radians from upright): it spans the tile and stays under
 *  the intro title */
export const HERO_TILT = 0.72;

// ---- the payoff's callback: the two ancient swords, crossed as on the provincial seal, rise on the west bank behind เขาขนาบน้ำ
export const SWORDS_AT: P = [-1.2, -17.6];
export const SWORDS_H = 6.5;

// ---- the limestone towers standing out of the plain round the town ([x, z, height, radius]; off every road and channel)
export const TOWERS: [number, number, number, number][] = [
  [-24, -12, 3.0, 1.0],
  [-28, -14.5, 2.4, 0.9],
  [22, -22, 3.4, 1.1],
  [26, -17.5, 2.6, 0.9],
  [-30, 6, 2.8, 1.0],
  [16, -28, 2.6, 0.9],
];

// ---- เขาพนมเบญจา (1,397 m, the province's highest peak; summit 8.2792, 98.9342: real 24 km at 4 deg), drawn 4.8 km north at
// the tile's north edge (bearing 11 deg, within 30 of the real 4), at its true height (9.3 units): the big thing behind the
// swords at the end. Its skirt reaches 1.7 r (6.1 units): x 6.0 keeps it ≥ 8 units from the river and the old landing (at
// x 2.4 the slope rose 0.9 over the river bed at the old market)
export const BENCHA: [number, number, number, number] = [6.0, -31.5, 9.3, 3.6];
