// Real positions (cloud's map, docs/briefs/samutsakhon_onep/README.md): world units at 200 m/unit, +x east, +z south, origin
// the city pillar shrine (ศาลหลักเมืองสมุทรสาคร, 13.54518, 100.27420, OSM node 13469348767). Pure data so actors.ts,
// timeline.ts, geo.ts and Landmarks.tsx share it. Everything is at true scale: Mahachai on the north-east bank of the Tha Chin's
// last bend, ท่าฉลอม across it, the river's mouth into อ่าวมหาชัย 4 km south, คลองมหาชัย running east-north-east from the town
// past the old Khok Kham loop (โคกขาม, 7.7 km out), the Tha Chin railway, ถนนพระรามที่ 2 and the coast. The sea is ONE flat
// shape from the OSM coastline (shapely, simplified 0.45 units, no repeated or collinear points), cut at the tile edges.
export type P = [number, number];
export const M_PER_UNIT = 200;

// the engine plants trees and ground over a square of the tile's width: the tile is square
export const TILE = {x0: -46, x1: 58, z0: -40, z1: 64};

/** the sea: OSM natural=coastline (the chain 884143920 ... 255391977 through the river mouth), cut at the tile edges */
export const SEA: P[] = [
  [-46.0, 64.0], [58.0, 64.0], [58.0, 30.0], [57.3, 30.8], [55.6, 31.0], [54.3, 29.9], [51.9, 30.1], [50.9, 29.4], [50.4, 30.6],
  [48.0, 31.8], [46.5, 31.6], [46.3, 31.0], [45.5, 31.9], [44.6, 31.0], [44.6, 32.0], [44.0, 32.2], [41.7, 31.3], [41.4, 32.3],
  [40.5, 32.4], [39.8, 31.3], [38.5, 31.8], [38.5, 32.5], [37.3, 31.4], [33.4, 32.0], [31.5, 31.4], [30.5, 31.6], [30.3, 32.5],
  [29.1, 32.4], [27.9, 31.5], [16.9, 29.0], [4.0, 21.3], [1.3, 21.5], [-1.1, 28.0], [-4.2, 33.2], [-12.5, 38.5], [-46.0, 47.9],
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
export const inSea = (x: number, z: number) => inPoly(SEA, x, z);
/** trees never stand on the sea: a 2-unit grid of clearings over it */
export const SEA_CLEARINGS: [number, number, number, number][] = (() => {
  const out: [number, number, number, number][] = [];
  for (let x = TILE.x0 + 1; x < TILE.x1; x += 2)
    for (let z = TILE.z0 + 1; z < TILE.z1; z += 2) if (inSea(x, z)) out.push([x, z, 1.55, -1e9]);
  return out;
})();
/** the coast's z at x (the first land north of the sea, scanning up from the tile's south edge) */
export const coastZ = (x: number) => {
  let z = TILE.z1 - 0.05;
  while (z > TILE.z0 && inSea(x, z)) z -= 0.1;
  return z;
};

// ---- the water on land (OSM waterway=river / canal, centrelines, RDP 0.35, kept inside the tile)
/** แม่น้ำท่าจีน (way 40194986) from the tile's north edge round Mahachai's bend to its mouth; the last point lies in the sea */
export const THACHIN: P[] = [
  [-25.0, -40.0], [-25.0, -32.5], [-27.5, -28.0], [-26.4, -26.9], [-24.5, -26.4], [-23.2, -24.7], [-24.8, -20.1], [-24.7, -18.8],
  [-21.9, -16.2], [-18.9, -14.7], [-17.7, -10.3], [-16.9, -9.4], [-13.1, -8.4], [-12.2, -7.4], [-11.4, -3.7], [-12.9, 0.1],
  [-13.3, 3.8], [-12.5, 5.5], [-11.0, 6.9], [-8.0, 7.6], [-6.2, 6.9], [-5.1, 5.1], [-4.2, 2.1], [-2.4, 0.8], [0.2, 1.2],
  [1.8, 2.9], [2.1, 5.0], [1.7, 5.8], [-3.9, 8.0], [-4.9, 9.4], [-4.9, 10.3], [-3.2, 13.1], [1.3, 17.9], [2.7, 22.4],
];
/** ~350 m across at Mahachai; the engine draws 0.35-unit banks over each edge, so 1.1 of water shows */
export const THACHIN_W = 1.8;
/** คลองมหาชัย (way 199487497), dug from ราว 2248: from the tile's east edge past Khok Kham, straight to the Tha Chin at the town */
export const MAHACHAI_CANAL: P[] = [[58.0, -23.5], [46.4, -19.3], [44.5, -18.1], [41.2, -17.3], [38.8, -15.9], [36.0, -15.3], [1.0, 0.3]];
/** the cut the dig beat shows: from the Khok Kham loop to the town (the straight reach) */
export const CUT: P[] = [[36.0, -15.3], [1.0, 0.3]];
export const CANAL_W = 0.8; // ~40 m, drawn 4x
/** the old winding canal at Khok Kham (คลองโคกขาม สายเก่า, way 316667430), where the legend puts the royal barge's accident */
export const KHOKKHAM_OLD: P[] = [
  [38.5, -15.8], [39.0, -15.1], [38.3, -14.6], [37.9, -13.3], [38.3, -12.2], [38.9, -12.2], [38.9, -11.3], [39.2, -11.2],
  [39.3, -11.7], [40.5, -11.8], [40.1, -10.9], [41.5, -10.3], [41.9, -10.9], [42.0, -10.3], [42.7, -10.5], [42.6, -9.1],
  [43.7, -9.7], [43.9, -9.2], [43.5, -9.0], [43.6, -8.2], [44.4, -8.7], [45.3, -8.0], [44.6, -7.5], [46.1, -7.0], [47.2, -7.6],
];
export const OLD_W = 0.75; // ~25 m, drawn 6x so the barge reads on it

// ---- the town (OSM pins)
export const PILLAR: P = [0, 0]; // ศาลหลักเมืองสมุทรสาคร (origin)
export const STATION: P = [1.3, -0.6]; // สถานีรถไฟมหาชัย (OSM node 674670262), the terminus
export const MARKET: P = [1.1, -0.1]; // ตลาดมหาชัย (OSM node 1102897666), the fish landing behind it on the river
export const PIER_MC: P = [0.45, 0.45]; // ท่าเรือมหาชัย (OSM node 1183546146), the ferry to ท่าฉลอม
export const PIER_TC: P = [0.2, 1.95]; // ท่าเรือท่าฉลอม (OSM node 1183545590)
/** ป้อมวิเชียรโชฎก (OSM way 1519446307, 13.54471, 100.27319), on the river's edge west of the pillar (moved 0.35 inland of
 *  the engine's bank) */
export const FORT: P = [-0.6, -0.15];
export const TALAY_THAI: P = [-10.1, -2.5]; // ตลาดทะเลไทย (OSM way 1207412717), on the west bank north of the town
export const BAN_LAEM: P = [-2.3, 1.8]; // สถานีบ้านแหลม (OSM node 1183545603), the far bank's terminus
export const KHOKKHAM: P = [36.5, -12.9]; // วัดโคกขาม (OSM way 591311242)
export const SHRINE: P = [57.1, 7.4]; // ศาลพันท้ายนรสิงห์ (วัดศาลเจ้าพันท้ายนรสิงห์, OSM way 1475547207)
/** the town (imagery; not a legal boundary): old Mahachai on the north-east bank round the pillar, the market and the station */
export const TOWN: P[] = [[-3.4, -2.8], [-0.6, -3.6], [2.8, -3.2], [4.6, -1.0], [3.4, 0.4], [1.5, -0.2], [-0.8, -0.6], [-3.0, -0.4]];
/** ท่าฉลอม on the south-west bank (a village centre for the engine's huts) */
export const THACHALOM: P = [-1.4, 3.6];

// ---- the railway: the Tha Chin line from คลองสาน, in from the tile's north-east to its terminus at Mahachai (OSM way 472061647
// and its continuation), kept 0.7+ north of the canal it runs beside
export const RAIL: P[] = [[54.1, -40.0], [20.9, -10.3], [8.0, -4.6], [2.6, -1.3], [1.75, -0.85]]; // the last stub runs in beside the station

// ---- ถนนพระรามที่ 2 (ทล.35, OSM ways ref 35), across the tile from the north-east to the west, over the Tha Chin north of town
export const RD35: P[] = [[58.0, -38.0], [46.9, -26.7], [44.8, -26.1], [35.0, -26.4], [23.2, -21.9], [3.6, -11.5], [-9.4, 0.1], [-20.4, 1.8], [-46.0, 10.6]];
/** the old road along the east bank from the town to the market's back (estimate) */
export const RD_TOWN: P[] = [[3.6, -11.5], [3.0, -6.0], [2.6, -2.4]];

// ---- the salt pans (นาเกลือ): ต.นาโคก / ต.โคกขาม east of the mouth, and the coast west of it toward บางกระเจ้า (estimates
// from the subdistricts the sources name; OSM maps only a few ponds near บางกระเจ้า). Each field is [x0, z0, x1, z1].
export const SALT_EAST = {x0: 8, x1: 50, z0: 11, z1: 28};
export const SALT_WEST = {x0: -40, x1: -9, z0: 20, z1: 40};
/** the cover: the giant salt mound on the east pans by the mouth (radius MOUND_R, kept off the river and the sea) and its
 *  giant raker east of it, facing west, his rake on the mound's flank */
export const HERO_AT: P = [22, 11];
export const MOUND_R = 12; // north-south radius; the mound is 40 across east-west (MOUND_RX), clear of the river, canal and sea
export const MOUND_RX = 19;
export const RAKER_AT: P = [36, 23]; // south-east of the mound, facing it (west-north-west), low in the frame below the titles
export const HERO_S = 46; // the raker (~1.07 units tall with his hat at scale 1) at x46: ~49 units tall; with his mound ~half the tile

/** the payoff's salt mounds and their raker on the pans east of the mouth (the cover's callback) */
export const DUSK_AT: P = [11.0, 18.4];

// ---- the mouth and the bay
export const MOUTH: P = [2.6, 21.8];
export const BAY: P = [4, 30];
