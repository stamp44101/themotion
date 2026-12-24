// Real positions (cloud's map, docs/briefs/nakhonnayok_onep/README.md and its OSM pull): world units at 100 m/unit, +x east,
// +z south, origin ศาลหลักเมืองนครนายก (14.20242, 101.21551, OSM, Nominatim). Pure data so actors.ts, timeline.ts, geo.ts and
// Landmarks.tsx share it. The town, the Nakhon Nayok river through it and the roads are at true scale and place (OSM ways
// 739475778, 40195565, 740877454 for the river; 744813704/941171070/52588759 for ถนนสุวรรณศร 33; 547565597 for 305; 3049).
// The tile is 8 x 8 km. Three places lie past it and are drawn on its edges on their real bearings from the pillar
// (≤ 5° off; brief "Map"): the Khun Dan Prakan Chon dam (16 km NE) at the north-east corner, the Chulachomklao academy at
// Khao Cha-ngok (11 km NNW) on the north edge, Mueang Boran Dong Lakhon (7 km SW) at the south-west. The foot of Khao Yai's
// south face (really ~8 km north) is drawn as the hills along the north edge.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -40, x1: 40, z0: -44, z1: 36};

// ---- แม่น้ำนครนายก: out of the dam at the north-east corner, south to the bend east of the town (compressed: really it
// winds ~10 km down from Tha Dan), then the real course west past the town and out at the west edge toward Ongkharak.
export const RIVER_W = 0.9;
export const RIVER: P[] = [
  [31.0, -33.4], [30.4, -28.0], [29.5, -22.0], [29.6, -17.5], [29.13, -14.04], [27.37, -12.57], [25.47, -11.93], [25.06, -9.92],
  [23.51, -8.34], [21.41, -8.26], [19.53, -7.48], [17.53, -7.83], [15.47, -7.48], [13.15, -7.34], [11.57, -8.94], [9.32, -8.22],
  [8.23, -6.48], [8.64, -4.21], [6.84, -2.26], [4.67, -2.13], [4.96, 0.13], [4.16, 2.14], [2.57, 3.54], [0.95, 2.04],
  [-0.26, 0.41], [-2.58, 1.74], [-3.94, 0.21], [-5.8, -0.62], [-7.47, 0.51], [-7.86, 2.47], [-10.85, 2.38], [-12.86, 1.53],
  [-13.68, 4.35], [-16.1, 4.15], [-17.4, 5.99], [-19.09, 7.14], [-21.08, 8.04], [-22.93, 6.92], [-25.01, 7.13], [-27.14, 7.13],
  [-30.28, 7.19], [-32.26, 8.3], [-34.35, 9.39], [-36.62, 9.51], [-38.96, 9.98], [-40.94, 10.62], [-41.66, 12.78],
];

// ---- the town on the river's north bank around the pillar (the engine's `city`, no wall)
export const OLD_TOWN: P[] = [
  [-7.2, -2.4], [-6.0, -6.2], [-1.0, -7.4], [3.2, -6.4], [5.4, -4.0], [3.6, -0.9], [2.4, 0.6], [0.6, -0.9],
  [-1.6, -0.6], [-3.2, -1.4], [-5.2, -2.0],
];
export const PILLAR: P = [0, 0];
/** the town market by the river (ตลาดนครนายก, by ถนนพาณิชย์เจริญ), where the rafting crowd stands today */
export const MARKET: P = [-1.6, -2.6];

// ---- roads (OSM, simplified to ~300 m)
/** ถนนสุวรรณศร (33): in from Prachinburi in the south-east, north through the town, out north-west toward Saraburi */
export const R33: P[] = [
  [43.5, 35.7], [37.38, 31.73], [31.28, 27.65], [25.39, 23.65], [19.66, 18.84], [13.53, 13.71], [9.7, 10.7], [7.8, 7.91],
  [6.12, 5.35], [4.36, 2.62], [2.87, -0.54], [1.33, -4.19], [0.47, -6.45], [-3.06, -5.43], [-6.19, -6.0], [-9.05, -7.26],
  [-11.44, -9.37], [-13.79, -11.48], [-16.1, -13.4], [-21.39, -16.44], [-28.08, -19.63], [-34.98, -23.03], [-41.0, -26.0],
];
/** ถนนรังสิต-นครนายก (305): from the town west toward Rangsit */
export const R305: P[] = [[-4.7, -3.34], [-6.02, -2.58], [-9.19, -1.48], [-12.09, -0.43], [-15.36, 0.71], [-18.23, 1.72], [-21.63, 2.93], [-24.1, 3.8], [-27.55, -0.48], [-30.73, -3.69], [-38.72, -8.32], [-42.0, -10.22]];
/** ถนนนครนายก-สาริกา (3049): north from the town toward Sarika and the dam */
export const R3049: P[] = [[0.59, -6.5], [4.16, -7.83], [6.47, -8.6], [9.17, -11.12], [11.88, -15.85], [12.75, -17.38], [16.05, -20.97], [19.96, -25.37], [22.3, -28.0]];
/** ถนนเสนาพินิจ / พาณิชย์เจริญ: the old town's riverside streets */
export const TOWN_ST: P[] = [[-4.68, -3.23], [-2.65, -0.79], [-1.9, -0.55], [0.0, -1.2], [1.6, -1.4]];

// ---- the cover: a giant wild elephant of Khao Yai stepping down from the hills onto the plain north of the town
export const COVER_FROM: P = [-12.0, -21.0];
export const COVER_AT: P = [4.0, -17.0];
export const COVER_S = 14;

// ---- Mueang Boran Dong Lakhon (far place, 7 km SW, really 14.15947, 101.16704): the oval moat city, ~700 x 600 m, drawn at
// true size on the south-west of the tile on its real bearing (228°)
export const DONG_LAKHON: P = [-28.0, 25.4];
export const DL_RX = 3.5;
export const DL_RZ = 3.0;

// ---- the name legend (Ayutthaya era): families come back to the fields north of the river when the rice tax is waived
export const NAYOK_FIELDS: P = [-12.0, 14.0];

// ---- Phraya Tak's men (ราว 2309-2310) come in from the west (from Ayutthaya) past บ้านนา and go on east toward Prachinburi,
// over the plain south of the river
export const TAKSIN: P[] = [[-42.0, 17.0], [-34.0, 17.2], [-26.0, 17.6], [-18.0, 19.2], [-10.0, 20.5], [-2.0, 21.5], [6.0, 23.0], [14.0, 24.5]];

// ---- the Chulachomklao Royal Military Academy at Khao Cha-ngok (far place, 11 km NNW, real 14.29336, 101.17121)
export const CRMA: P = [-15.0, -31.0];
export const KHAO_CHANGOK: P = [-21.0, -37.5];
/** the 2529 march: the cadets come up ถนน 33 from the town side and turn in to the parade ground */
export const CADET_ROUTE: P[] = [[-4.0, -7.0], [-9.05, -7.6], [-11.44, -9.7], [-12.4, -14.0], [-13.4, -19.0], [-14.2, -24.0], [-15.0, -28.4]];

// ---- เขื่อนขุนด่านปราการชล (far place, 16 km NE, real 14.30768, 101.32058): the RCC wall across the valley at the north-east
// corner (crest really ~2.6 km: drawn 18 units, 1.8 km, across the corner), the reservoir behind it
export const DAM: P = [31.3, -34.6];
export const CREST: [P, P] = [[23.6, -40.6], [38.6, -28.6]];
export const DAM_H = 4.2;
/** the reservoir: the corner upstream of the crest, inset 1.2 from the tile's edges (its raised side never shows) */
export const RESERVOIR: P[] = [[23.6, -40.6], [38.6, -28.6], [38.8, -35.0], [38.8, -42.8], [24.5, -42.8]];
/** rafting below the dam: the rapids reach of the river (the real rafting runs below the dam, in อ.เมือง) */
export const RAFT_LANE: P[] = RIVER.slice(0, 12);
/** the elephants come down to the reservoir's shore by the dam at dusk (the callback) */
export const CALLBACK_AT: P = [20.5, -40.0];
export const CALLBACK_S = 2.0;
