// Real positions (cloud's map, docs/briefs/lamphun_onep/README.md): world units at 100 m/unit, +x east, +z south, origin
// วัดพระธาตุหริภุญชัย (18.57737, 99.00782, OSM way 361393589), the golden chedi at the middle of the conch-shaped old city on
// the Kuang's west bank. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. Everything is at true
// scale and true place: the walled city (OSM moat fragments, the inner ring road, imagery), the Kuang (OSM way 104276387),
// Wat Chamathewi (Ku Kut) 1.3 km WNW, the station 2.2 km NNE, the Northern Region Industrial Estate 4.8 km ENE. The Ping
// is ~5 km west, off the tile: the Kuang leaves the tile at the south-west toward it.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -38, x1: 54, z0: -40, z1: 42};

// ---- the Kuang (OSM way 104276387), ~50 m of water: in from the north-east, south past the old city's east wall, then
// south-west out of the tile toward the Ping
export const KUANG: P[] = [
  [41.12, -40.0], [41.42, -38.73], [41.31, -38.21], [39.88, -37.17], [39.07, -35.07], [37.29, -35.67], [36.2, -35.72],
  [35.37, -35.34], [34.54, -33.97], [34.09, -33.7], [31.77, -33.45], [29.94, -34.0], [29.21, -33.74], [28.86, -32.89],
  [29.09, -31.08], [28.19, -29.91], [26.4, -28.48], [26.34, -25.75], [24.96, -23.03], [24.05, -22.0], [24.0, -19.74],
  [21.52, -17.32], [20.25, -15.08], [18.88, -13.83], [17.93, -11.24], [16.55, -10.56], [15.53, -8.88], [14.56, -8.45],
  [12.7, -8.17], [8.75, -4.87], [4.8, -4.2], [3.76, -4.38], [2.78, -3.63], [2.06, -1.94], [2.1, 5.32], [2.26, 6.04],
  [4.31, 10.01], [4.11, 10.95], [2.88, 12.48], [1.07, 12.72], [-2.43, 11.73], [-2.94, 11.91], [-3.66, 12.56], [-4.99, 15.16],
  [-5.8, 16.24], [-6.21, 17.9], [-7.72, 18.82], [-10.06, 18.94], [-10.99, 19.3], [-13.37, 20.97], [-13.74, 21.48],
  [-14.34, 24.68], [-14.91, 25.37], [-17.46, 26.59], [-18.45, 27.57], [-19.34, 27.45], [-20.48, 26.63], [-22.42, 24.11],
  [-23.14, 23.9], [-24.8, 24.16], [-26.57, 26.44], [-27.76, 30.48], [-28.26, 30.76], [-32.0, 31.34], [-33.36, 31.94],
  [-35.21, 34.85], [-35.68, 36.56], [-36.69, 37.34], [-38.0, 37.88],
];
export const KUANG_W = 0.6;

// ---- the old city (เวียงหริภุญชัย), the conch-shell (หอยสังข์) outline: a narrow north tip, a broad south, the Kuang
// along the east wall (OSM: the moat fragments 1133480xx and ponds, the inner ring road ถนนรอบเมืองใน; imagery)
export const OLD_CITY: P[] = [
  [-1.15, -4.75], [0.35, -4.6], [1.2, -4.0], [1.6, -3.1], [1.6, -1.5], [1.6, 1.6], [1.5, 2.8], [0.85, 2.95], [0.5, 4.7],
  [0.05, 5.05], [-0.35, 5.15], [-2.55, 4.4], [-3.5, 3.75], [-4.0, 3.15], [-3.15, -1.5], [-2.8, -2.2],
];
/** the moat outside the north, west and south walls: from the Kuang at the north-east, round the north tip and the west
 *  side, to the Kuang again at the south-east (the east side is the river itself) */
export const MOAT: P[] = [
  [2.62, -3.95], [1.75, -4.55], [0.45, -5.15], [-1.4, -5.3], [-3.2, -2.5], [-3.6, -1.6], [-4.5, 3.3], [-3.85, 4.15],
  [-2.75, 4.95], [-0.35, 5.75], [0.35, 5.45], [0.8, 5.0], [1.2, 3.45], [2.08, 3.4],
];
export const MOAT_W = 0.32;
/** ประตูท่านาง, the river gate on the east wall facing the Kuang (the old boat landing), and its landing on the bank */
export const THA_NANG: P = [1.6, 0.2];
export const LANDING: P = [1.85, 0.2];
/** ประตูช้างสี (north), ประตูลี้ (south) */
export const GATE_N: P = [-1.0, -4.74];
export const GATE_S: P = [-1.4, 4.82];

// ---- temples and monuments (OSM)
export const WAT_PHRA_THAT: P = [0.0, 0.0]; // วัดพระธาตุหริภุญชัย, OSM way 361393589
export const WAT_CHANG_RONG: P = [0.8, -2.5]; // OSM node 1628628259
export const WAT_MAHAWAN: P = [-4.9, -2.25]; // วัดมหาวัน (พระรอด), OSM node 1628628258 (real -4.94, -1.53, on the node of ถนนจามเทวี: drawn 0.7 south of the road)
/** วัดจามเทวี (กู่กุด), OSM way 205183275 (real -12.42, -4.75: drawn 1.25 south so ถนนจามเทวี does not run through it) */
export const KU_KUT: P = [-12.4, -3.5];
/** อนุสาวรีย์พระนางจามเทวี, OSM node 3418499668 (real -3.79, 2.92 on the wall line: drawn just inside the south-west wall) */
export const MONUMENT: P = [-2.75, 2.75];

// ---- the railway (OSM, the Northern Line) and Lamphun station
export const RAIL: P[] = [[21.82, -40.0], [13.87, -22.8], [14.96, -4.54], [17.21, -0.36], [39.25, 23.41], [40.21, 25.52], [44.21, 42.0]];
export const STATION: P = [12.9, -18.2]; // สถานีลำพูน, OSM node 674670481 (real 14.0, -18.2: drawn beside the track, west side)
/** where the line crosses the Kuang (rail bridge) */
export const RAIL_BRIDGE: P = [14.75, -8.6];

// ---- the Northern Region Industrial Estate (OSM way 477111621, east of Superhighway 11)
export const NRIE = {x0: 40.6, x1: 52.0, z0: -23.4, z1: -6.4};
export const NRIE_C: P = [46.3, -14.9];

// ---- roads (OSM)
/** ทางหลวง 11 (ซุปเปอร์ไฮเวย์) down the east side, past the estate */
export const R11: P[] = [[54.0, 35.3], [43.49, 28.16], [41.23, 24.87], [40.25, 21.85], [36.16, -9.32], [37.5, -32.12], [39.17, -40.0]];
/** ถนนเลี่ยงเมืองลำพูน, the bypass round the west */
export const BYPASS: P[] = [
  [14.74, -40.0], [10.93, -39.27], [8.87, -38.02], [1.32, -27.4], [-9.42, -16.6], [-17.88, -3.54], [-18.22, 2.13], [-19.23, 4.27],
  [-25.3, 11.11], [-29.08, 13.59], [-34.8, 20.27], [-38.0, 22.43],
];
/** ทางหลวง 114 (ถนนวังขวา): east from the south gate over the Kuang */
export const R114: P[] = [[1.7, 4.4], [10.79, 6.64], [18.19, 9.98], [41.74, 27.23], [43.0, 27.46]];
/** ถนนลำพูน-ป่าซาง (106) south-west */
export const PASANG: P[] = [[-5.1, 3.6], [-6.0, 3.95], [-12.73, 9.83], [-17.63, 16.57], [-27.26, 23.11], [-31.48, 27.51], [-34.76, 32.46], [-38.0, 35.49]];
/** ถนนจามเทวี (1015) west past Ku Kut */
export const CHAMA: P[] = [[-4.4, -1.25], [-10.43, -3.99], [-38.0, -20.03]];
/** ถนนเจริญราษฎร์ from the north tip to the station, and ถนนเชียงใหม่-ลำพูน (106) north-east from it */
export const CHAROEN: P[] = [[0.62, -6.1], [3.0, -12.04], [6.56, -16.98], [9.03, -21.72], [11.2, -24.03]];
export const CMROAD: P[] = [[11.2, -24.03], [16.51, -30.6], [18.63, -36.51], [20.98, -40.0]];
/** ทางหลวง 116 at the south-east */
export const R116: P[] = [[35.6, 22.8], [20.7, 42.0]];

// ---- the cover: the giant queen on the plain west of the city site, tracing the conch-shaped city with her hand
export const COVER_AT: P = [-12.0, 5.0];
export const COVER_H = 52;
/** her width over her height's scale: a stout giant reads at phone size, a thin one does not (lead review v1) */
export const COVER_W = 1.5;

// ---- Chamadevi's boats: up the Kuang from the south-west to the landing below the east wall
export const BOAT_LANE: P[] = [[-5.8, 16.24], [-3.66, 12.56], [-2.43, 11.73], [1.07, 12.72], [2.88, 12.48], [4.11, 10.95], [4.31, 10.01], [2.26, 6.04], [2.1, 3.9], [2.08, 1.0]];

// ---- Mangrai's army: down from the north along the Kuang's west bank to the north gate
export const ARMY_LANE: P[] = [[2.6, -16.0], [1.4, -11.5], [0.4, -8.0], [-0.4, -6.6]];

/** the estate's gate road off Highway 11, and the stretch of Highway 11 the estate's trucks run on */
export const NRIE_GATE: P[] = [[36.3, -14.4], [40.6, -14.4], [45.0, -14.4]];
export const TRUCK_LANE: P[] = [[37.18, -1.5], [36.16, -9.32], [36.79, -20.0], [37.38, -30.0]];
