// Real positions (cloud's map, docs/briefs/satun_onep/README.md): world units at 600 m/unit, +x east, +z south, origin
// คฤหาสน์กูเด็น (Satun National Museum, OSM node 5535178219, 6.61757 N 100.06618 E). Pure data so actors.ts, timeline.ts,
// geo.ts and Landmarks.tsx share it. Everything is at true scale and on its real bearing: the town in the mangroves at the
// tile's east edge, the coast running north-west to ละงู and ปากบารา, the karst islets of the bay (เกาะยะระโตด and its
// neighbours), เกาะเขาใหญ่ (หมู่เกาะเภตรา) off ปากบารา and the whole of เกาะตะรุเตา in the west. The sea is ONE flat shape from
// the OSM coastline (shapely, simplified 0.35 units, no repeated or collinear points), cut at the tile edges; every island is a
// hole in it (ISLANDS). Never a path river. Langkawi (Malaysia) lies just past the tile's south edge and is not drawn.
export type P = [number, number];
export const M_PER_UNIT = 600;

// the engine plants trees and ground over a square of the tile's width: the tile is square
export const TILE = {x0: -96, x1: 6, z0: -76, z1: 26};

/** the sea: OSM natural=coastline (the mainland chain and every island ring), cut at the tile edges */
export const SEA: P[] = [[6.0, 15.6], [4.3, 12.5], [2.2, 11.2], [1.2, 15.3], [0.7, 15.6], [-0.2, 18.5], [-2.4, 18.2], [-8.5, 13.0], [-11.3, 9.6], [-14.9, 2.0], [-16.4, 2.6], [-17.9, 4.3], [-19.9, 5.0], [-21.2, 6.3], [-21.6, 5.0], [-21.4, 0.2], [-20.7, -0.5], [-19.2, 0.2], [-17.7, -0.6], [-16.9, -2.1], [-18.7, -3.7], [-20.3, -7.5], [-22.2, -8.2], [-24.2, -7.3], [-25.8, -9.2], [-26.9, -10.8], [-26.2, -12.4], [-26.4, -13.4], [-27.9, -15.8], [-29.3, -16.3], [-27.9, -17.8], [-29.9, -19.3], [-34.9, -19.0], [-36.4, -22.0], [-36.0, -23.2], [-41.2, -29.3], [-42.0, -29.7], [-42.7, -29.0], [-44.3, -29.3], [-46.1, -28.1], [-47.7, -28.7], [-49.5, -35.9], [-53.3, -41.0], [-54.6, -41.2], [-54.9, -40.3], [-55.8, -40.0], [-57.0, -40.6], [-57.5, -39.6], [-58.0, -40.9], [-64.4, -44.6], [-67.2, -44.7], [-66.9, -45.4], [-66.2, -45.5], [-66.2, -47.1], [-68.0, -46.4], [-70.2, -51.3], [-71.5, -51.9], [-71.0, -53.3], [-70.0, -52.9], [-69.6, -53.4], [-70.5, -55.2], [-71.0, -59.6], [-69.7, -61.7], [-70.6, -63.2], [-70.6, -65.3], [-69.3, -65.2], [-70.4, -66.4], [-71.6, -66.7], [-73.0, -70.4], [-72.5, -71.8], [-71.6, -71.9], [-71.6, -76.0], [-96.0, -76.0], [-96.0, 26.0], [6.0, 26.0], [6.0, 22.2], [4.0, 22.9], [3.3, 22.3], [4.6, 21.5], [4.9, 19.3], [6.0, 18.5]];
/** the islands, largest first: เกาะตะรุเตา, เกาะยะระโตดใหญ่ (the bay), เกาะเขาใหญ่ (หมู่เกาะเภตรา), then the islets (area in square units) */
export const ISLANDS: P[][] = [
  [[-85.9, 1.2], [-84.2, 0.7], [-83.6, -0.2], [-82.7, -3.4], [-82.5, -5.2], [-83.2, -6.1], [-83.2, -7.8], [-82.4, -8.1], [-82.4, -8.7], [-80.9, -8.3], [-80.5, -9.6], [-80.1, -9.3], [-79.8, -9.8], [-79.1, -9.8], [-77.7, -15.7], [-76.0, -16.3], [-75.5, -15.8], [-75.5, -16.4], [-76.5, -16.4], [-77.7, -15.9], [-78.3, -16.1], [-77.7, -17.8], [-78.2, -18.4], [-77.9, -18.8], [-78.5, -18.9], [-78.4, -21.5], [-78.0, -22.2], [-77.2, -22.5], [-75.4, -20.3], [-74.8, -18.2], [-74.1, -18.2], [-73.8, -15.7], [-72.5, -14.4], [-72.3, -15.0], [-71.6, -15.3], [-71.4, -13.3], [-71.0, -13.4], [-70.3, -12.2], [-70.6, -10.4], [-70.2, -5.0], [-70.7, -4.5], [-70.1, -4.0], [-70.9, -4.3], [-70.8, -2.9], [-71.4, -2.6], [-71.1, -0.3], [-71.5, 0.1], [-70.5, 1.7], [-70.7, 2.3], [-69.8, 4.6], [-68.9, 1.9], [-68.5, 3.0], [-68.4, 3.8], [-68.8, 4.0], [-68.3, 5.2], [-68.3, 6.8], [-68.8, 7.7], [-68.4, 8.1], [-69.1, 8.7], [-69.0, 10.4], [-67.8, 11.0], [-67.6, 13.2], [-69.0, 15.5], [-68.6, 16.4], [-69.3, 16.4], [-70.1, 14.9], [-71.0, 15.2], [-71.7, 14.4], [-73.3, 17.1], [-72.7, 17.5], [-72.6, 17.9], [-73.2, 18.0], [-72.4, 19.5], [-73.6, 19.1], [-74.8, 20.8], [-76.3, 20.8], [-77.8, 18.2], [-78.8, 15.0], [-78.9, 12.8], [-81.0, 9.8], [-83.2, 9.5], [-86.3, 4.4], [-86.6, 3.0]], // 421.3
  [[-41.3, -16.7], [-41.2, -17.9], [-41.8, -18.1], [-42.7, -19.0], [-41.6, -18.1], [-41.0, -18.6], [-40.5, -21.0], [-40.9, -20.8], [-41.0, -22.0], [-37.8, -20.6], [-37.5, -18.2], [-36.7, -16.7], [-37.3, -15.9], [-39.1, -16.6], [-40.2, -15.9]], // 18.2
  [[-68.0, -39.3], [-68.7, -36.4], [-69.1, -36.3], [-70.1, -37.8], [-70.5, -39.5], [-70.1, -40.4], [-70.5, -41.2], [-69.9, -41.6], [-69.4, -42.9], [-68.8, -42.7], [-68.3, -43.5], [-67.8, -42.8], [-68.4, -42.4]], // 12.3
  [[-39.2, -8.1], [-40.9, -6.2], [-41.0, -6.9], [-40.3, -9.1], [-37.2, -9.8], [-37.0, -9.1]], // 5.3
  [[-29.1, -15.7], [-28.2, -15.6], [-27.9, -14.5], [-28.9, -13.0], [-29.3, -13.4], [-29.2, -14.4], [-29.8, -16.2], [-28.3, -17.5], [-29.4, -16.5]], // 3.7
  [[-53.2, -30.3], [-53.6, -29.8], [-54.6, -29.9], [-54.9, -30.4], [-55.1, -32.0], [-54.6, -32.4], [-53.4, -31.4]], // 3.3
  [[-35.6, -15.7], [-34.8, -16.4], [-32.9, -16.8], [-32.8, -16.5], [-34.7, -15.2]], // 2.4
  [[-37.0, -11.5], [-37.5, -10.6], [-38.3, -11.2], [-37.7, -11.9], [-37.2, -13.6], [-36.8, -13.0], [-36.7, -12.0], [-36.7, -11.4]], // 2.3
  [[-71.7, -37.9], [-70.9, -39.7], [-70.6, -39.4], [-70.6, -38.9], [-71.0, -38.9], [-70.6, -38.1], [-70.9, -37.3], [-71.4, -37.1], [-71.1, -36.0], [-71.4, -35.7], [-71.7, -36.3]], // 2.0
  [[-44.4, -18.7], [-47.4, -17.5], [-47.9, -18.1], [-46.8, -18.1], [-46.2, -18.8]], // 1.8
  [[-33.1, -17.5], [-35.4, -17.3], [-35.7, -18.0], [-35.6, -18.4]], // 1.8
  [[-41.6, -14.3], [-42.3, -14.5], [-42.0, -15.2], [-41.5, -15.2], [-41.4, -15.6], [-40.7, -15.5], [-41.2, -14.6]], // 1.1
  [[-55.2, -30.5], [-55.7, -29.6], [-56.3, -29.8], [-56.5, -30.6], [-55.9, -30.8], [-56.3, -31.3], [-55.9, -31.0], [-55.8, -30.4]], // 1.0
  [[-68.8, 16.6], [-68.7, 17.9], [-68.5, 18.2], [-68.7, 18.5], [-69.0, 18.4], [-69.4, 17.5], [-69.3, 16.8]], // 1.0
  [[-67.2, 18.4], [-67.8, 18.1], [-67.8, 17.6], [-67.4, 17.5], [-67.2, 17.8], [-66.6, 17.2], [-66.5, 18.1], [-66.8, 17.8], [-66.8, 18.1], [-67.1, 18.0]], // 0.8
  [[-38.6, -13.8], [-38.6, -14.2], [-39.0, -14.1], [-38.3, -14.5], [-37.7, -14.4], [-37.9, -13.6], [-38.7, -13.3], [-38.4, -13.6], [-39.0, -13.5]], // 0.8
  [[-86.8, -43.9], [-87.2, -43.2], [-87.7, -44.5], [-87.2, -44.5]], // 0.7
  [[-33.8, -18.1], [-32.9, -18.4], [-31.9, -18.1], [-32.6, -17.9]], // 0.7
  [[-87.7, -39.5], [-88.3, -38.9], [-88.7, -39.6], [-87.8, -39.5], [-87.8, -39.9]], // 0.5
  [[-89.2, -66.2], [-90.3, -66.5], [-89.0, -66.3]], // 0.4
  [[-40.3, 9.7], [-39.9, 9.1], [-39.6, 9.1], [-39.9, 9.7]], // 0.3
  [[-29.5, -13.0], [-29.0, -12.8], [-29.5, -12.3], [-29.8, -12.7]], // 0.3
  [[-66.6, -21.2], [-66.4, -21.7], [-66.4, -21.3], [-66.0, -21.1], [-66.4, -20.6]], // 0.3
  [[-69.3, -8.2], [-69.5, -9.4], [-69.2, -9.3], [-69.1, -8.2]], // 0.3
  [[-21.0, -7.3], [-21.1, -6.5], [-21.6, -6.0], [-21.7, -6.1]], // 0.3
  [[-69.2, 0.2], [-69.6, -0.0], [-69.4, -0.8], [-69.2, -0.4]], // 0.3
  [[-74.5, -20.0], [-75.1, -21.2], [-74.2, -19.9]], // 0.3
  [[-72.6, -16.2], [-72.9, -17.0], [-72.6, -17.3], [-72.5, -16.4]], // 0.2
  [[-67.0, 2.1], [-67.5, 1.2], [-67.3, 1.0]], // 0.2
  [[-91.1, -50.8], [-91.6, -51.4], [-91.5, -51.5]], // 0.2
  [[-68.4, -5.0], [-68.7, -4.4], [-68.7, -3.8], [-69.0, -4.4]], // 0.2
  [[-66.1, 12.7], [-66.3, 13.1], [-66.6, 13.0], [-66.4, 12.7]], // 0.2
  [[-66.7, -46.5], [-66.2, -46.4], [-66.2, -46.2], [-66.7, -46.1]], // 0.2
  [[-15.8, 11.1], [-15.8, 10.6], [-15.4, 10.5], [-15.5, 10.9]], // 0.1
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
export const inSea = (x: number, z: number) => inPoly(SEA, x, z) && !ISLANDS.some((i) => inPoly(i, x, z));
/** trees never stand on the sea: a 2-unit grid of clearings over it */
export const SEA_CLEARINGS: [number, number, number, number][] = (() => {
  const out: [number, number, number, number][] = [];
  for (let x = TILE.x0 + 1; x < TILE.x1; x += 2)
    for (let z = TILE.z0 + 1; z < TILE.z1; z += 2) if (inSea(x, z)) out.push([x, z, 1.55, -1e9]);
  return out;
})();

// ---- the town (OSM pins; drawn buildings nudged ≤ 0.5 units apart so they do not overlap at drawing scale)
export const ORIGIN: P = [0, 0];
/** คฤหาสน์กูเด็น (OSM node 5535178219; drawn 0.4 north-east of the pin so it clears the mosque) and its flagpole in front */
export const KUDEN: P = [0.4, -0.5];
export const FLAG: P = [1.3, 0.1];
/** มัสยิดกลางสตูล / มัสยิดมำบัง (OSM node 4628613590, 0.47 south of the museum pin) */
export const MOSQUE: P = [-0.2, 1.0];
/** คลองมำบัง, the town's tidal channel through the mangroves to the bay at ตำมะลัง (hand-traced through the OSM channels,
 *  docs/briefs/satun_onep/README.md); the last point lies in the sea */
export const MAMBANG: P[] = [
  [-1.4, -3.2], [-1.7, -1.0], [-1.6, 1.4], [-1.9, 3.6], [-1.8, 6.2], [-1.2, 9.0], [-0.5, 11.6], [0.4, 13.6], [1.4, 14.6], [2.6, 14.4],
];
export const MAMBANG_W = 0.9;
/** the old town's landing on the canal's east bank, by the mansion */
export const LANDING: P = [-1.05, 0.2];
/** the market hall east of the main street (estimate; the town's fresh market) */
export const MARKET: P = [2.3, 2.9];
/** the town (imagery; not a legal boundary): round the mansion and the canal, growing out along the roads */
export const TOWN: P[] = [
  [-3.0, -3.0], [0.0, -3.6], [2.8, -2.6], [3.6, 0.0], [3.0, 3.0], [0.6, 4.0], [-2.6, 3.6], [-3.6, 1.0],
];
/** ท่าเรือตำมะลัง (OSM node 2508186670), the ferry pier to Langkawi */
export const TAMMALANG: P = [0.5, 15.5];

// ---- the coast to the north-west (OSM)
export const PAKBARA: P = [-63.5, -44.7]; // ท่าเทียบเรือปากบารา (OSM node 5356469821)
export const LANGU: P = [-52.2, -48.7]; // ละงู (OSM node 1179960375)
export const KHUANDON: P = [2.5, -31.6]; // ควนโดน (OSM node 1196313105)

// ---- the islands (OSM)
/** เกาะเขาใหญ่ (หมู่เกาะเภตรา, way 476892539) off ปากบารา: ปราสาทหินพันยอด and the fossil bay, the geopark's best-known
 *  stop; its pole of inaccessibility from the OSM ring (r 1.16) */
export const KHAOYAI: P = [-69.1, -39.7];
export const KHAOYAI_R = 1.16;
/** the bay's karst islets (เกาะยะระโตดใหญ่ 153839044, เกาะคำเป้, เกาะแดง, เกาะแรด and their neighbours): [x, z, r] from each
 *  OSM ring's pole of inaccessibility */
export const BAY_KARSTS: [number, number, number][] = [
  [-46.3, -18.4, 0.3], [-41.7, -14.8, 0.37], [-39.9, -8.5, 0.65], [-39.3, -18.3, 1.71], [-38.2, -14.1, 0.37], [-37.2, -12.5, 0.45],
  [-35.1, -17.7, 0.48], [-34.6, -15.8, 0.59], [-32.8, -18.1, 0.25], [-29.4, -12.7, 0.21], [-28.7, -14.9, 0.64],
  [-54.1, -30.8, 0.79], [-56.0, -30.1, 0.37], [-71.2, -37.9, 0.38],
];
/** เกาะตะรุเตา: อ่าวตะโละพันเตมะละกา, the park's headquarters bay on the north-west (OSM node 12471448684) */
export const PHANTE: P = [-78.4, -14.7];
/** หมู่เกาะอาดัง–ราวี–หลีเป๊ะ, 47–58 km west of the tile (OSM: เกาะหลีเป๊ะ relation 15406584, เกาะอาดัง way 26973058, เกาะราวี
 *  relation 12094685). The speedboats run to them from ปากบารา, so each is drawn as a far island at the tile's west edge on its
 *  true bearing from ปากบารา (the group's centre on the line from the pier, cut at x −90) */
export const LIPE_TRUE: P = [-141.7, 24.0];
export const ADANG_TRUE: P = [-141.3, 13.85];
export const RAWI_TRUE: P = [-157.5, 10.6];
const PAKBARA_PIN: P = [-63.5, -44.7];
// the group's centre on its true bearing from ปากบารา, cut at x −90; the three keep their layout round it at 0.3 scale
const G_TRUE: P = [(LIPE_TRUE[0] + ADANG_TRUE[0] + RAWI_TRUE[0]) / 3, (LIPE_TRUE[1] + ADANG_TRUE[1] + RAWI_TRUE[1]) / 3];
const G_X = -90;
const G: P = [G_X, PAKBARA_PIN[1] + ((G_X - PAKBARA_PIN[0]) / (G_TRUE[0] - PAKBARA_PIN[0])) * (G_TRUE[1] - PAKBARA_PIN[1])];
const inGroup = (p: P): P => [G[0] + (p[0] - G_TRUE[0]) * 0.3, G[1] + (p[1] - G_TRUE[1]) * 0.3];
export const LIPE: P = inGroup(LIPE_TRUE);
export const ADANG: P = inGroup(ADANG_TRUE);
export const RAWI: P = inGroup(RAWI_TRUE);
/** a step toward the sea: the first point from `from` along (dx, dz) that is open water, less `back` units */
const shoreFrom = (from: P, dx: number, dz: number, back: number): P => {
  const n = Math.hypot(dx, dz);
  let d = 0;
  while (d < 8 && !inSea(from[0] + (dx / n) * d, from[1] + (dz / n) * d)) d += 0.05;
  return [from[0] + (dx / n) * (d - back), from[1] + (dz / n) * (d - back)];
};
/** the fossil bay on เกาะเขาใหญ่'s south-east shore: the trilobite in the rock, 0.45 inside the waterline (the payoff) */
export const FOSSIL: P = shoreFrom(KHAOYAI, 1, 0.8, 0.45);
/** the waterline in front of the fossil bay, where the longtails pull in */
export const FOSSIL_SHORE: P = shoreFrom(KHAOYAI, 1, 0.8, -0.25);
/** the park pier at อ่าวพันเตมะละกา: its root on the shore east of the bay's pin, its head in the water */
export const PHANTE_ROOT: P = [PHANTE[0] + 1.0, PHANTE[1]];
export const PHANTE_HEAD: P = [PHANTE[0] - 0.1, PHANTE[1]];
/** the park office a little inland of the pier */
export const PARK_HQ: P = [PHANTE_ROOT[0] + 0.9, PHANTE_ROOT[1] + 0.1];
/** ปากบารา's pier, its root on the shore, its head in the water to the south */
export const PB_ROOT: P = shoreFrom(PAKBARA, 0, 1, 0.3);
export const PB_HEAD: P = [PB_ROOT[0] + 0.1, PB_ROOT[1] + 1.4];
/** the speedboats' route from ปากบารา to เกาะหลีเป๊ะ, round เกาะเขาใหญ่ and north of เกาะตะรุเตา (every point open water) */
export const LIPE_ROUTE: P[] = [PB_HEAD, [-66.5, -43.7], [-69.5, -44.2], [-72.5, -41.0], [-80.0, -32.0], [-84.5, -26.8], [LIPE[0] + 1.0, LIPE[1] - 0.3]];

// ---- roads (OSM, simplified 0.6)
/** ทล.406 north from the town toward ควนโดน and หาดใหญ่ */
export const RD406: P[] = [[1.0, -2.7], [2.0, -7.4], [0.0, -15.7], [0.5, -26.6], [5.3, -35.6], [5.5, -38.8], [6.0, -40.0]];
/** ทล.404 north-west to ละงู, then ทล.4052 to ปากบารา */
export const RD404: P[] = [[0.0, -15.7], [0.1, -19.9], [-21.0, -33.2], [-25.5, -40.2], [-30.5, -43.3], [-41.1, -47.1], [-52.1, -48.3], [-53.3, -45.2], [-57.6, -42.1], [-59.6, -42.1], [-63.0, -44.3]];
/** ทล.4051 (ถนนวิเศษมยุรา) west from the town */
export const RD4051: P[] = [[-0.7, -1.7], [-3.3, -1.4], [-3.6, -3.5], [-5.2, -4.7], [-8.1, -5.5], [-9.9, -7.3], [-11.2, -8.6], [-14.1, -7.4]];
/** ถนนศุลกานุกูล south to ตำมะลัง */
export const RD_TML: P[] = [[0.9, 2.2], [0.6, 4.6], [0.4, 8.0], [1.3, 12.0], [1.7, 13.5], [0.6, 14.6], [0.5, 15.2]];

// ---- the cover: a giant trilobite (the geopark's 470-million-year-old seabed) crawls north through the bay
export const HERO_AT: P = [-46.0, 4.0];
export const HERO_S = 21; // the trilobite model (~3 units long) at ×21: ~63 long, ~42 wide, ~7 high
