// Real positions (cloud's map, docs/briefs/singburi_onep/README.md and its OSM pull): world units at 200 m/unit, +x east, +z
// south, origin ศาลหลักเมืองสิงห์บุรี (14.89659, 100.39554, OSM node 7518778785) in the town on the Chao Phraya's right (west)
// bank. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. Everything is at true scale and place on one
// tile: the Chao Phraya through the town, the Noi to the west with the kilns of บ้านบางปูน on it, the Bang Rachan camp at
// วัดโพธิ์เก้าต้น in the south-west, วัดพระนอนจักรสีห์ south of the town, แม่ลา in the north-west. Conversion: 110.6 km per
// degree of latitude, 107.58 km per degree of longitude at 14.9 N.
export type P = [number, number];
export const M_PER_UNIT = 200;

// The engine's ground is a square of the tile's width, so the tile is square: 22.4 km, from แม่ลา and the kilns in the north-west
// to Bang Rachan and วัดพิกุลทอง in the south
export const TILE = {x0: -76, x1: 36, z0: -34, z1: 78};

// ---- the Chao Phraya (OSM ways 40195071 and the rest of the river, chained and simplified to ~90 m): ~200 m wide. In from the
// north-west, a bend east round the town's north side, south past the town and วัดพระนอน, out at the south edge.
export const CHAO_W = 1.1;
export const CHAO: P[] = [
  [-24.78, -34.0], [-23.34, -30.89], [-20.86, -30.74], [-17.28, -31.78], [-15.53, -29.82], [-14.42, -18.98], [-11.09, -10.41],
  [-5.88, -7.97], [-4.99, -4.87], [-4.01, -3.79], [-3.09, -3.75], [0.94, -6.74], [2.49, -6.7], [3.59, -5.83], [4.27, -4.33],
  [3.41, 0.25], [6.54, 5.18], [7.78, 8.69], [6.92, 16.01], [7.51, 19.94], [11.29, 24.3], [13.73, 25.56], [19.04, 27.32],
  [24.11, 27.26], [25.28, 28.7], [25.22, 30.7], [21.94, 38.7], [22.15, 40.76], [24.92, 43.26], [22.86, 50.12], [25.23, 52.34],
  [30.47, 53.98], [31.37, 56.05], [29.09, 59.82], [23.36, 62.74], [22.62, 63.83], [23.33, 67.27], [25.76, 70.3], [26.71, 72.7],
  [25.0, 78.0],
];
/** แม่น้ำน้อย (OSM way 1080492477 and its pieces): ~60 m wide, drawn 0.5. In at the north-west corner, past the kilns at
 *  บ้านบางปูน and the district town of บางระจัน, south-east past the plain, out at the south edge west of ท่าช้าง */
export const NOI_W = 0.8;
export const NOI: P[] = [
  [-74.31, -34.0], [-72.26, -32.79], [-71.12, -29.42], [-71.11, -28.11], [-73.53, -25.91], [-72.84, -23.26], [-67.71, -22.78],
  [-66.14, -17.88], [-60.23, -14.75], [-58.47, -10.21], [-53.78, -5.28], [-53.08, -3.35], [-51.93, -2.58], [-47.38, -2.1],
  [-46.44, -1.03], [-45.61, 2.91], [-42.82, 2.29], [-40.68, 7.91], [-37.7, 10.21], [-37.31, 13.49], [-30.85, 15.48],
  [-24.29, 16.62], [-22.02, 16.19], [-18.5, 16.82], [-15.83, 18.71], [-15.69, 21.04], [-13.11, 23.65], [-12.98, 27.73],
  [-14.82, 30.4], [-16.26, 34.69], [-19.09, 37.71], [-19.37, 39.78], [-17.85, 43.53], [-16.27, 45.52], [-12.59, 47.67],
  [-13.08, 49.45], [-11.29, 52.24], [-7.24, 53.98], [-4.58, 53.04], [-0.92, 52.9], [0.6, 54.31], [0.91, 56.17], [2.47, 57.56],
  [2.34, 59.89], [3.25, 62.48], [0.06, 68.96], [-2.44, 70.35], [-3.06, 72.39], [-0.82, 72.29], [0.06, 74.5], [2.67, 75.99],
  [4.62, 76.02], [6.09, 78.0],
];
/** แม่น้ำลพบุรี (OSM): out of the Chao Phraya south of the town, east to the tile's edge; ~50 m wide, drawn 0.45 */
export const LOPBURI_W = 0.6;
export const LOPBURI: P[] = [
  [7.89, 10.78], [10.35, 10.88], [13.38, 13.45], [13.13, 15.35], [10.64, 17.16], [12.51, 19.52], [15.46, 20.85], [17.05, 20.56],
  [22.92, 15.41], [25.95, 15.28], [27.13, 16.88], [27.31, 21.25], [33.76, 21.96], [34.37, 24.99], [33.76, 28.13], [36.0, 30.74],
];
/** ลำแม่ลา: the stream of the Mae La snakehead, from the north edge past บ้านแม่ลา (OSM has it only as unnamed pieces and a
 *  canal: drawn approximately along them) */
export const MAE_LA_W = 0.6;
export const MAE_LA: P[] = [[-39.2, -34.0], [-38.0, -31.2], [-36.4, -28.4], [-35.2, -24.8], [-34.2, -20.6], [-32.0, -16.6], [-29.4, -12.6], [-24.6, -9.6], [-18.4, -11.8], [-12.9, -14.2]];

// ---- the town of Sing Buri (the engine's `city`, no wall): the right bank inside the Chao Phraya's bend round the city pillar
export const TOWN: P[] = [
  [-5.2, -1.4], [-1.4, -3.0], [1.6, -3.4], [2.2, 0.4], [4.4, 5.0], [5.4, 9.0], [4.6, 12.4], [1.4, 11.2], [-1.6, 8.2],
  [-4.2, 4.6], [-5.6, 1.4],
];
/** ศาลหลักเมืองสิงห์บุรี (origin) */
export const PILLAR: P = [0, 0];
/** the old provincial hall (OSM node 11212240102) on the bank; the new one (OSM way 201283469) across the river */
export const OLD_HALL: P = [4.86, 4.28];
export const CITY_HALL: P = [8.44, 0.01];
/** the town's landing on the bank south of the bend, where the rice and fish boats tie up */
export const LANDING: P = [5.0, 7.4];
/** the first row of wooden shophouses on the bank south of the landing (town beat); ≥ 1.2 from the channel's centre */
export const SHOPS: P[] = Array.from({length: 6}, (_, i) => [6.35 - i * 0.05, 8.3 + i * 0.5] as P);
/** a second row of houses behind the shophouses (town beat) */
export const HOUSES2: P[] = Array.from({length: 6}, (_, i) => [5.25 - i * 0.05, 8.45 + i * 0.5] as P);
/** วัดพระนอนจักรสีห์วรวิหาร (OSM node 5046424423), right bank south of the town */
export const PHRA_NON: P = [-3.76, 25.49];
/** วัดพิกุลทอง (OSM relation 22333837) on the Noi at ท่าช้าง, the tile's south edge */
export const PHIKUN: P = [4.24, 63.45];

// ---- Bang Rachan: the camp at วัดโพธิ์เก้าต้น (OSM node 5568335123) and the memorial park north of it (OSM way 1017273449)
export const PHO_KAO_TON: P = [-40.07, 52.6];
/** the stockade: drawn round the temple ground, south of the park (the real camp's line is not known) */
export const CAMP: P = [-40.1, 53.2];
export const CAMP_R = 2.4;
/** the heroes' monument in the park (drawn 400 m north of the park's centre, clear of the camp's ring) */
export const MONUMENT: P = [-40.12, 48.4];
/** the Burmese came from the north and the west (the chronicles: from Wiset Chai Chan's side, the camps along the plain) */
export const BURMA_CAMP: P = [-49.0, 44.0];
export const BURMA_FROM: P[] = [[-62.0, 34.0], [-55.0, 39.0], [-49.0, 44.0], [-45.0, 49.0], [-42.3, 51.3]];
/** the second column, from the north */
export const BURMA_FROM_N: P[] = [[-38.5, 30.0], [-39.0, 38.0], [-39.6, 45.0], [-39.9, 47.8], [-40.0, 50.5]];
/** where the villagers cast their cannon: in the camp's yard */
export const FOUNDRY: P = [-40.9, 53.9];

// ---- the kilns of แม่น้ำน้อย at บ้านบางปูน (the museum: OSM node 14429125270), on the Noi's left bank
export const KILNS: P = [-66.4, -15.4];
/** the jar boats' lane down the Noi from the kilns */
export const JAR_LANE: P[] = [[-66.9, -17.4], [-60.23, -14.75], [-58.47, -10.21], [-53.78, -5.28], [-53.08, -3.35], [-51.93, -2.58], [-47.38, -2.1]];

// ---- Mae La: บ้านแม่ลา (OSM node 3710566671) and อุทยานแม่ลามหาราชานุสรณ์ (OSM node 3712071275), on the stream
export const MAE_LA_VILLAGE: P = [-36.07, -26.04];
export const MAE_LA_FISH: P = [-34.6, -22.6];

// ---- roads (OSM, simplified to ~160 m and clipped to the tile)
/** ถนนสายเอเชีย (32): north to south past the town's east side */
export const R32: P[] = [
  [-7.79, -30.25], [-1.66, -22.07], [6.18, -6.89], [14.62, 0.55], [23.35, 14.86], [27.86, 30.64], [27.9, 45.44], [33.71, 56.42],
  [33.34, 60.5], [29.84, 69.27], [30.98, 77.33],
];
/** ถนน 311: from the bridge west through the town and north-west up the right bank toward ชัยนาท */
export const R311W: P[] = [[6.21, -0.55], [1.08, -1.45], [-1.78, -1.85], [-5.46, -2.6], [-8.46, -7.37], [-13.55, -10.21], [-18.5, -29.59], [-25.4, -29.16], [-26.97, -33.56]];
/** ถนน 311 east, from the bridge to ถนนสายเอเชีย and on toward ลพบุรี */
export const R311E: P[] = [[6.21, -0.55], [9.85, 6.85], [20.2, 11.54], [21.67, 11.16], [26.89, 14.76], [29.26, 19.43], [34.7, 21.12], [35.9, 22.7]];
/** ถนน 309 south down the right bank toward อ่างทอง */
export const R309: P[] = [[1.8, 9.6], [5.16, 14.53], [5.47, 19.15], [10.25, 25.35], [19.44, 30.24], [20.94, 32.64], [17.88, 41.37], [21.4, 46.02], [21.2, 51.77], [26.11, 56.51], [25.5, 58.99], [20.78, 63.5], [24.11, 72.15], [23.22, 74.78], [21.02, 75.59], [21.73, 77.93]];
/** ถนน 3030 west across the plain to บางระจัน */
export const R3030: P[] = [[-1.4, 4.0], [-3.97, 6.16], [-9.2, 6.71], [-12.79, 5.55], [-21.1, 8.28], [-35.91, 7.75]];
/** the road south from 3030 to the camp (ถนน 3032: not in the OSM pull, drawn approximately) */
export const R3032: P[] = [[-30.0, 7.9], [-31.6, 18.0], [-34.6, 30.0], [-37.4, 40.0], [-36.2, 43.6]];

// ---- the cover: the heroes at legend scale over the camp's plain
export const COVER_AT: P = [-33.0, 25.0];
export const COVER_S = 21;
/** the callback: the bronze heroes on their base in the park (drawn ~6x life so they read on the tile) */
export const HERO_S = 1.0;
/** the commemoration fair's ground east of the monument */
export const FAIR: P = [-37.2, 48.6];
