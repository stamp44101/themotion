// Real positions (cloud's OSM pull, docs/briefs/chaiyaphum_onep/): world units at 100 m/unit, +x east, +z south, origin
// อนุสาวรีย์เจ้าพ่อพญาแล at the roundabout in front of the provincial hall (15.80688, 102.03150, OSM node 3512350591).
// Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The town, หนองปลาเฒ่า, ตาดำ, the streams, the
// roads, the shrine and ปรางค์กู่ are at true scale and place. Two far places sit at the tile's edge on their real bearing
// from the monument: มอหินขาว (29 km NNW, in the Phu Laen Kha hills) and the siam tulip field of ป่าหินงาม (71 km WSW).
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -56, x1: 36, z0: -42, z1: 40};

// ---- water (OSM): หนองปลาเฒ่า, the town's big pond west of the centre (way 737409531; drawn from the park's outer ring,
// relation 5128698, a little inside it, because the water polygon is full of islands); ตาดำ, the reservoir south of the
// centre (way 38750036, outer ring); ลำห้วยเสียว (Siao, way 776127765) north-south through the east of town; ลำชีลอง
// (Chi Rong, way 776126583 + 1447700050/51) along the south.
export const NONG_PLA_THAO: P[] = [
  [-23.9, 8.6], [-25.2, 4.7], [-25.1, 4.0], [-24.3, 3.1], [-23.4, 3.3], [-21.4, 3.15], [-21.2, 3.45], [-21.2, 4.2],
  [-20.0, 4.6], [-19.8, 4.9], [-20.4, 6.3], [-20.4, 7.6], [-21.3, 8.1], [-21.7, 9.6], [-22.2, 9.95], [-22.9, 9.8],
];
export const NONG_C: P = [-22.4, 6.4];
export const TA_DAM: P[] = [
  [-1.0, 29.3], [-0.85, 27.6], [-0.1, 26.85], [2.1, 26.6], [5.3, 25.0], [5.8, 25.15], [6.9, 26.9], [7.0, 28.3], [6.7, 29.3],
  [7.15, 31.1], [5.0, 32.7], [1.9, 32.3],
];
export const TA_DAM_C: P = [3.2, 29.0];
export const SIAO: P[] = [
  [3.0, -42.0], [3.0, -32.2], [3.78, -30.41], [3.54, -27.67], [2.25, -27.19], [5.28, -23.85], [3.95, -19.11], [2.85, -18.53],
  [2.89, -16.43], [3.67, -14.88], [5.07, -14.86], [5.79, -12.63], [7.32, -12.53], [7.54, -10.35], [8.86, -10.09], [9.15, -9.02],
  [8.43, -0.59], [7.1, 0.95], [6.24, 0.9], [4.91, 3.39], [5.41, 4.58], [7.99, 4.71], [7.65, 9.82], [4.37, 11.06], [6.79, 13.8],
  [7.93, 16.99], [10.33, 17.74], [9.99, 19.6], [11.59, 20.22], [12.83, 22.36],
];
export const CHI_RONG: P[] = [
  [-33.9, 40.0], [-33.4, 39.5], [-24.8, 38.0], [-23.3, 36.4], [-22.3, 32.4], [-19.7, 32.6], [-16.0, 32.7], [-14.6, 31.2],
  [-12.7, 31.0], [-9.8, 29.0], [-7.3, 28.6], [-4.7, 25.5], [-2.6, 25.0], [-0.5, 24.6], [1.9, 24.2], [7.5, 24.0], [11.1, 23.2],
  [12.83, 22.36], [17.5, 20.1], [19.3, 19.6], [23.5, 24.1], [31.6, 26.4], [33.3, 24.4], [33.0, 19.6], [36.0, 19.0],
];
export const SIAO_W = 0.35;
export const CHI_RONG_W = 0.5;

// ---- the town
/** ศาลเจ้าพ่อพญาแล on the south shore of หนองปลาเฒ่า (OSM way 737418704 at 15.79776, 102.01077): drawn 120 m south of its
 *  OSM node so the shrine stands on the bank, not in the pond */
export const SHRINE: P = [-22.2, 11.3];
/** the old tamarind beside the shrine (local tradition puts Phraya Lae's death under it; disputed) */
export const TAMARIND: P = [-20.9, 11.0];
/** ปรางค์กู่ (OSM way 1447382976, 15.80669, 102.04452): the Khmer arogyasala in the east of town */
export const PRANG_KU: P = [13.95, 0.0];
/** บ้านหลวง, the village Khun Phakdi Chumphon moved to in 2365, between หนองปลาเฒ่า and หนองหลอด (Nong Lot is not on OSM;
 *  the village is drawn on the east shore of Nong Pla Thao, toward the later centre) */
export const BAN_LUANG: P = [-13.5, 5.0];
/** the town's first pillar (drawn in Ban Luang; the present ศาลหลักเมือง is not on OSM) */
export const PILLAR: P = [-11.0, 3.6];
/** the monument (origin) */
export const MONUMENT: P = [0, 0];
/** the old town on the east shore of the pond and round the later centre (the engine's `city`, no wall) */
export const OLD_TOWN: P[] = [
  [-19.0, 0.0], [-14.0, -3.5], [-6.0, -5.0], [2.0, -5.5], [8.0, -3.0], [9.5, 3.0], [7.0, 10.0], [2.0, 15.0], [-4.0, 14.5],
  [-10.0, 13.0], [-16.0, 11.0], [-19.0, 9.6],
];

// ---- roads (OSM, simplified to ~60 m; each stops 1.8 short of the monument's roundabout and short of ปรางค์กู่)
/** ถนนชัยภูมิ-สีคิ้ว (201 south, toward Korat): in from the south edge to the roundabout */
export const R201S: P[] = [[-4.2, 40.0], [-3.6, 22.6], [-3.1, 21.4], [-1.0, 15.2], [-0.4, 5.8], [-0.15, 1.8]];
/** ถนนหฤทัย north from the roundabout, then ถนนนิเวศรัตน์ (202) north-east toward Chumphae */
export const NIWET: P[] = [[0.1, -1.8], [0.53, -6.35], [3.1, -7.1], [7.3, -10.0], [18.0, -17.0], [29.7, -20.1], [32.1, -20.5], [36.0, -20.8]];
/** ถนนชัยภูมิ-ตาดโตน north toward the Phu Laen Kha hills (and มอหินขาว) */
export const TATTON: P[] = [[0.53, -6.35], [-2.25, -6.43], [-2.55, -12.6], [-7.9, -25.4], [-9.8, -37.0], [-10.5, -42.0]];
/** ถนนชัยภูมิ-บ้านเขว้า west, past the south of หนองปลาเฒ่า toward Ban Khwao */
export const BANKHWAO: P[] = [[-0.4, 5.0], [-9.1, 11.3], [-17.2, 12.1], [-29.7, 15.0], [-56.0, 21.2]];
/** ถนนบรรณาการ west and east of the roundabout (the east end stops short of ปรางค์กู่) */
export const BANNAKAN_W: P[] = [[-1.8, -0.2], [-7.4, -0.7], [-12.0, -1.6]];
export const BANNAKAN_E: P[] = [[1.8, 0.1], [11.4, 0.2]];
/** ถนนเลี่ยงเมือง 201 (the bypass) round the south and east, to ถนนชัยภูมิ-ชุมแพ in the north-east */
export const BYPASS: P[] = [[-3.6, 22.6], [0.4, 23.3], [15.5, 16.8], [31.3, 3.6], [31.6, -1.8], [29.7, -20.1], [29.1, -31.0], [34.6, -41.5]];

// ---- the cover: Chao Pho Phraya Lae at legend scale, standing on the forest where Ban Luang will be
export const COVER_AT: P = [-6.0, 4.0];
export const COVER_H = 40;

// ---- the Khmer era: ปรางค์กู่ (ราว พ.ศ. 18th century), builders haul laterite in from the east
export const LATERITE_LANE: P[] = [[22.0, 2.4], [19.0, 1.2], [15.6, 0.4]];

// ---- Nai Lae's people come up from the south (from Nong I Chan in Sung Noen, ราว 2360) on a cart track through the forest
export const MIGRATE: P[] = [[-6.0, 40.0], [-7.6, 31.0], [-10.0, 22.0], [-11.6, 14.0], [-12.6, 8.4]];

// ---- the gold tribute (ราว 2367): elephants with the chests leave the new town south for Bangkok
export const TRIBUTE: P[] = [[-11.0, 4.6], [-11.8, 9.4], [-11.6, 14.0], [-10.0, 22.0], [-7.6, 31.0], [-6.0, 40.0]];
/** the one log footbridge over ลำชีลอง where the cart track crosses (the migration and the tribute both use it) */
export const FORD: P = [-8.1, 28.8];

// ---- 2369: Chao Anouvong's army comes down from the north toward the town; Phraya Lae's men stand on the pond's east shore
export const ARMY_PATH: P[] = [[-8.0, -42.0], [-9.0, -30.0], [-12.0, -18.0], [-15.6, -8.0], [-17.4, -2.6]];
export const LAE_STAND: P = [-17.0, 2.0];

// ---- มอหินขาว (far place): the five white sandstone pillars on the hills at the north edge, on the real bearing (346 deg
// real from the monument, 337 deg drawn, moved west so ถนนตาดโตน passes clear of it)
export const MO_HIN: P = [-16.0, -36.5];
// ---- the siam tulip field of ป่าหินงาม (far place): at the west edge on its bearing (255 deg real, 257 deg drawn)
export const TULIP: P = [-47.0, 11.0];
export const TULIP_R = 5.2;

// ---- the festival: elephants walk round the monument; the crowd on the square
export const FEST_RING = 4.2;
/** the monument statue (the callback): the bronze-gilt governor standing on a tall plinth */
export const STATUE_H = 3.6;
