// Real positions (cloud's map from OSM, docs/briefs/nongbualamphu.md "Map"): world units at 100 m/unit, +x east, +z south,
// origin ศาลสมเด็จพระนเรศวรมหาราช (17.2050894, 102.4424697, OSM node 13245532262) in สนามนเรศวร, the town's old heart by
// the Nong Bua pond. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The town, the pond, the temples,
// the roads and the provincial government centre are at true scale and place. Tham Erawan is 47 km WNW, far off the tile: it
// is pulled in to the west edge on its real bearing (289 deg), with forest and fields between it and the town.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -46, x1: 38, z0: -40, z1: 36};

// ---- the Nong Bua pond (หนองบัว, the old หนองซำซ้าง), OSM way 383757857, south-east of the shrine's park. No repeated or
// collinear points.
export const POND: P[] = [
  [4.32, 5.66], [3.18, 5.09], [2.78, 4.52], [2.22, 4.21], [2.6, 3.44], [3.47, 2.69], [4.01, 2.2], [4.61, 2.35], [4.43, 3.15],
  [5.42, 3.99], [6.69, 4.48], [6.09, 5.79], [5.54, 5.47], [5.48, 5.1], [4.73, 5.33],
];
export const POND_C: P = [4.35, 4.1];

// ---- the old town round the pond's north-west shore: Chaiyachetthathirat's lakeside town, later Phra Wo and Phra Ta's
// นครเขื่อนขันธ์กาบแก้วบัวบาน. No wall survives; the footprint is the old core of the municipality (the temples, the city
// pillar and สนามนเรศวร), kept off the pond.
export const OLD_TOWN: P[] = [
  [-8, -10], [-1, -11], [5, -8], [8, -3.5], [7.5, 1.2], [2, 1.6], [0.6, 5], [-2, 8], [-6, 7.5], [-9, 2],
];
/** the stockade of 2310 (เขื่อนขันธ์), 0.7 outside the town, with its gates (north, south-east, south-west) */
export const STOCKADE: P[] = [
  [-8.6, -10.6], [-1, -11.7], [5.5, -8.6], [8.7, -3.6], [8.2, 1.9], [2.6, 2.3], [1.3, 5.6], [-1.8, 8.8], [-6.4, 8.2], [-9.7, 2],
];
export const GATE_N: P = [-4.8, -11.15];
export const GATE_SE: P = [8.45, -0.85];
export const GATE_S: P = [-0.25, 7.2];

// ---- temples and monuments (OSM)
export const SHRINE: P = [0, 0]; // ศาลสมเด็จพระนเรศวรมหาราช, OSM node 13245532262
export const WAT_MAHACHAI: P = [-4.4, -2.7]; // วัดมหาชัย and หอพระบาง, OSM nodes
export const LAK_MUEANG: P = [-4.05, -6.0]; // ศาลหลักเมือง
export const WAT_SIKHUN: P = [-1.4, -8.8]; // วัดศรีคูณเมือง
export const WAT_PHOCHAI: P = [-3.2, 1.0]; // วัดโพธิ์ชัยสมสะอาด
/** ศูนย์ราชการจังหวัดหนองบัวลำภู (the provincial government centre, OSM node 4368027699), 2.8 km NW */
export const GOV: P = [-17.2, -22.5];

// ---- Tham Erawan (วัดถ้ำเอราวัณ, OSM cave entrance node 2483460698, 17.345 N 102.019 E, 47 km at 289 deg): the
// limestone hill pulled in to the west edge of the tile on its bearing, the big Buddha on its east face
export const ERAWAN: P = [-42.0, -14.5];
export const ERAWAN_H = 7.5;
/** where the Buddha sits on the hill's east face, and the foot of the stair below it */
export const BUDDHA: P = [-39.6, -14.0];
export const BUDDHA_Y = 3.4;
export const STAIR_FOOT: P = [-35.8, -13.2];

// ---- roads (OSM, simplified)
/** ทางหลวง 210 (ถนนบุญยาหาร), Loei in the west to Udon Thani in the north-east, through the town */
export const R210: P[] = [
  [-46, -31.1], [-43, -28], [-33.4, -22.3], [-30.4, -20.5], [-9.2, -7.7], [-6.3, -5.3], [3.6, -3.2], [8.5, -2.4], [10.1, -2.7],
  [14.9, -9.3], [18, -14], [19.1, -19.3], [20.1, -24.5], [23.5, -28.8], [26.3, -27.7], [35, -27.7], [38, -29.6],
];
/** ทางหลวง 228 south-west toward Si Bun Rueang */
export const R228: P[] = [[3.6, -3.2], [-2.4, 6.9], [-4.3, 11.3], [-6.1, 12.7], [-9.4, 20.6], [-12.9, 30.8], [-14, 36]];
/** the ring road (นภ.3037 / นภ.3038) */
export const RING_W: P[] = [[-30.4, -20.5], [-33.2, -17], [-34.2, -11.6], [-31.3, 3], [-29, 9.7], [-22.9, 14.9], [-9.4, 20.6], [11.1, 31.1]];
export const RING_E: P[] = [[11.1, 31.1], [11.6, 22], [13.7, 9.4], [17, -5.9], [16.8, -8.1], [15.1, -9.4]];
export const RING_N: P[] = [[15.1, -9.4], [1, -16], [-14, -29.9], [-20.4, -32.7], [-30.4, -20.5]];
/** the spur from Highway 210 to the government centre */
export const GOV_ROAD: P[] = [[-17.6, -12.6], [-17.3, -19.4]];

// ---- the cover: King Naresuan on his war elephant, a giant on the plain by the Nong Bua pond (he camped here in 2117)
export const HERO_AT: P = [-3, -1];
/** the elephant model is ~4.2 long with its trunk and ~3.3 tall to the king's crown: this scale makes it most of the tile */
export const HERO_S = 17;
export const HERO_TOP = 3.3;

// ---- lanes for the moving things
/** ราว 2106: the settlers from Vientiane come down from the north to the pond */
export const SETTLER_LANE: P[] = [[-2.5, -38], [-3.2, -26], [-3.8, -16], [-3.4, -10.5], [-2.2, -6], [-0.2, -2.6], [2.0, -0.4], [3.4, 0.7]];
/** where each settler stops on the pond's north shore (land, off the water); members 3 and 9 are the ox carts, at the back */
export const SETTLER_SLOTS: P[] = [
  [3.0, 1.25], [3.6, 1.65], [4.2, 1.75], [4.4, 0.05], [4.85, 1.6], [5.35, 2.25], [3.4, 0.45], [4.0, 0.95], [4.7, 0.9], [5.65, 0.55],
  [5.4, 1.35], [6.05, 1.95], [5.1, 0.25], [6.2, 1.1],
];
/** 2117: Maha Thammaracha's army with the prince comes up from the south-west to camp by the pond */
export const ARMY_LANE: P[] = [[-36, 31], [-26, 22], [-16, 13.5], [-8.5, 8.6], [-4.5, 5.4], [0.2, 1.4]];
/** the camp in สนามนเรศวร, west of the pond: the prince's war elephant halts at its middle (the lane's end) */
export const CAMP_C: P = [0.2, 1.4];
/** the camp shot looks at the prince from this azimuth (the camera east-south-east, the pond between it and him) */
export const CAMP_CAM_AZ = 64;
/** the settlers' first stilt houses, behind where they stop on the north shore (raised as they arrive, left in 2314) */
export const FIRST_HUTS: [number, number, number][] = [[3.2, -0.5, 0.3], [5.3, -0.45, -0.2], [6.3, 0.35, 0.5], [6.8, 2.5, 1.1]];
/** shade trees of the old lakeside town (mango, tamarind, bo): standing from the founding until the modern town replaces them */
export const TOWN_TREES: [number, number, number][] = [
  // round the pond's flanks and the north shore where the settlers stop
  [1.0, 5.3, 1.15], [1.6, 6.5, 0.9], [7.3, 5.5, 1.2], [7.7, 3.0, 1.0], [7.2, 1.3, 0.85], [6.9, -0.6, 1.1], [5.6, -1.2, 0.9],
  [4.6, -1.0, 1.0],
  // along the settlers' way in
  [0.9, -5.6, 1.05], [-3.6, -3.2, 0.9], [-3.2, -6.6, 1.1], [-0.6, -6.9, 0.85],
  // behind the camp as the camp shot sees it (west and north-west of สนามนเรศวร)
  [-4.9, -0.4, 1.2], [-4.2, -2.3, 1.0], [-5.4, 1.6, 0.95], [-2.7, -3.4, 0.9], [-5.0, 3.6, 1.05],
];
/** 2314: Vientiane's army comes down from the north to the north gate */
export const ATTACK_LANE: P[] = [[-4.2, -36], [-4.6, -26], [-4.8, -18], [-4.8, -12.6]];
/** the townspeople leave by the south-east gate toward Don Mot Daeng (Ubon, 130 deg) */
export const FLEE_LANE: P[] = [[7.2, -0.6], [9.6, 1.8], [14, 6.2], [20.5, 12], [28, 18.4], [36, 24.6]];
/** 2370: the Siamese army up from the south (Korat) along the old road to the south gate */
export const SIAM_LANE: P[] = [[-13.8, 36], [-11.6, 27], [-8.6, 19], [-5.2, 12.6], [-1.8, 9.4]];
/** the Songkran pilgrims up the stair to the Buddha */
export const PILGRIM_LANE: P[] = [[-33.6, -13.0], [STAIR_FOOT[0], STAIR_FOOT[1]], [-37.0, -13.9], [-37.8, -13.2], [-38.6, -13.9], [-39.1, -13.9]];
