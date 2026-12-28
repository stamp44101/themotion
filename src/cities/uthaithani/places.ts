// Real positions (cloud's map, docs/briefs/uthaithani_onep/README.md and its OSM pull): world units at 100 m/unit, +x east,
// +z south, origin วัดอุโปสถาราม (วัดโบสถ์, 15.38377 N, 100.03078 E, OSM node 5463560921) on the Sakae Krang's east bank, facing
// the riverside market. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The town, the river, the roads and
// Khao Sakae Krang are at true scale and place. Two far places are pulled onto the tile's west edge, on their real bearing from the
// city pillar (geo.ts): เมืองอุทัยเก่า (บ้านอุทัยเก่า, อ.หนองฉาง, ~21 km W) and ห้วยขาแข้ง (~86 km W).
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -34, x1: 42, z0: -38, z1: 43};

// ---- the Sakae Krang (OSM way 122224576, centreline; its riverbank polygon way 122224578 gives ~110-140 m at the town):
// down from the north, a long loop east, then west along z ~ -9 to the market, and south-east out of the tile toward the Chao Phraya
export const RIVER_W = 1.3;
export const RIVER: P[] = [
  [24.73, -38.0], [24.79, -35.71], [25.62, -33.52], [27.05, -32.01], [28.27, -29.77], [29.31, -27.96], [31.78, -27.9],
  [33.8, -26.53], [35.81, -26.93], [37.45, -25.4], [36.97, -23.28], [36.29, -21.27], [34.21, -22.47], [31.81, -22.38],
  [31.64, -19.92], [31.46, -17.23], [31.39, -15.2], [32.54, -13.52], [32.87, -11.19], [34.26, -8.81], [36.04, -7.59],
  [37.95, -6.83], [39.04, -4.54], [37.27, -3.22], [35.22, -4.26], [33.27, -5.49], [30.83, -6.19], [28.17, -7.84],
  [26.43, -9.34], [24.18, -9.33], [19.9, -9.04], [17.36, -9.12], [15.06, -9.07], [12.83, -8.78], [9.41, -7.67],
  [4.85, -5.44], [0.72, -4.34], [-1.2, -1.92], [-1.1, 0.08], [1.73, 2.03], [5.88, 6.89], [7.79, 9.1], [9.74, 10.46],
  [13.35, 13.26], [16.36, 15.51], [18.18, 16.39], [20.38, 17.44], [22.19, 18.85], [24.72, 21.2], [25.93, 22.86],
  [27.04, 26.41], [28.86, 31.03], [30.46, 35.09], [31.27, 37.1], [33.52, 40.14], [36.37, 43.0],
];
/** index of the river point at the market bend (-1.1, 0.08) */
export const MARKET_I = 38;

// ---- the town on the west / south bank (the engine's `city`, no wall): between the river, ถนนศรีอุทัย and the south road
export const TOWN: P[] = [
  [-2.9, -3.0], [-2.8, 1.2], [0.2, 3.6], [4.2, 7.9], [8.4, 11.3], [11.6, 14.6], [11.2, 16.0], [4.0, 15.4], [-4.0, 15.0],
  [-8.2, 13.2], [-8.8, 8.0], [-6.4, 1.0],
];

/** วัดอุโปสถาราม (the origin), on the east bank facing the market */
export const UPOSATHARAM: P = [0.0, 0.0];
/** the riverside market (ถนนคนเดินตรอกโรงยา, OSM node 13250885112) on the west bank */
export const MARKET: P = [-2.74, 2.34];
/** ศาลหลักเมืองอุทัยธานี (OSM way 1480135169): the town's formal heart, the centre for the far-place bearings */
export const PILLAR: P = [9.79, 11.69];
/** เขาสะแกกรัง: the crown (the มณฑปพระพุทธบาทจำลอง, OSM node 14483086504) and วัดสังกัสรัตนคีรี at its east foot (OSM way 757929230) */
export const HILL: P = [-14.9, 5.8];
// the real hill rises ~100 m over the plain (a stair of ~450 steps); drawn a little taller so it reads
export const HILL_H = 1.6;
export const HILL_R = 2.7;
export const TEMPLE: P = [-12.2, 6.9];
/** the statue's pavilion, on the crown beside the mondop (the 2522 พลับพลา) */
export const PAVILION: P = [-14.3, 5.1];
/** the stair from the temple yard up the east face to the crown */
export const STAIR: [P, P] = [[-12.75, 6.6], [-14.45, 5.95]];

/** บ้านสะแกกรัง: where จมื่นมหาสนิท's family settled on the west bank, upstream of the market (tradition: ทองดี born here) */
export const THONGDI_HOME: P = [-3.5, -1.2];
/** the landing below it */
export const THONGDI_LAND: P = [-2.1, -1.4];

// ---- roads (OSM, simplified to ~200 m)
/** the west bypass (primary 551917600/551917603) past the foot of the hill */
export const R_WEST: P[] = [[-13.44, 14.14], [-11.96, 12.77], [-10.51, 11.38], [-9.85, 8.55], [-10.19, 6.54], [-11.27, 4.04], [-12.31, 1.61], [-13.51, -1.23]];
/** north to ทางหลวง 333 (primary 160076533) */
export const R_NORTH: P[] = [[-13.51, -1.23], [-10.61, -4.99], [-7.96, -8.4], [-5.62, -12.48], [-3.39, -16.78], [-2.35, -18.77], [-0.39, -20.18], [3.8, -21.58]];
/** north again (secondary 1144668913) */
export const R_NORTH2: P[] = [[-2.35, -18.77], [-7.32, -26.68], [-6.47, -31.56], [-6.42, -38.0]];
/** west to หนองฉาง and the old town (primary 551886911, ทางหลวง 333), clipped at the tile edge */
export const R_WEST_333: P[] = [[-13.44, 14.14], [-16.68, 16.74], [-20.27, 18.93], [-25.23, 18.88], [-29.44, 18.77], [-34.0, 19.06]];
/** ถนนศรีอุทัย, the old town's main street along the west bank (tertiary 59646287) */
export const SI_UTHAI: P[] = ([[10.27, 12.31], [7.33, 10.1], [4.75, 7.96], [2.29, 5.37], [0.54, 3.85], [-1.71, 2.1]] as P[]).map(
  ([x, z], i) => (i < 5 ? [x - 0.4, z + 0.45] : [x, z]) as P,
);
/** ถนนท่าช้าง from the hill's foot to the market (tertiary 1135444482 / 1102573301) */
export const THA_CHANG: P[] = [[-10.39, 6.15], [-8.78, 5.33], [-7.43, 4.65], [-5.08, 3.49], [-3.46, 2.86], [-1.87, 2.09]];
/** the south road (secondary 1371979705) */
export const R_SOUTH: P[] = [[-9.69, 13.3], [-7.74, 14.31], [-5.43, 15.44], [-3.31, 15.83], [2.29, 16.08], [10.08, 16.44], [12.25, 16.5]];
/** from the town over the river east (tertiary 80676096; the crossing gets the engine's bridge) */
export const R_EAST: P[] = [[11.0, 14.9], [15.13, 13.44], [16.53, 11.46], [18.59, 10.5], [21.45, 9.77], [23.68, 9.32], [26.02, 9.55], [28.4, 8.96], [32.29, 7.23], [38.45, 6.0], [42.0, 5.4]];
/** south-east toward มโนรมย์ (secondary 660661782 / 241582176), down the west bank */
export const R_SE: P[] = [[12.25, 16.5], [15.5, 20.0], [19.03, 24.33], [21.13, 25.63], [22.23, 26.64], [24.87, 29.46], [26.5, 31.99], [28.28, 34.75], [29.48, 37.84], [31.4, 40.52], [33.4, 43.0]];
/** the south road on to the south (660661782, the branch down the middle) */
export const R_S: P[] = [[19.03, 24.33], [16.61, 26.32], [12.67, 28.36], [8.21, 30.75], [6.07, 33.34], [5.18, 38.51], [4.6, 43.0]];

// ---- the two far places on the west edge, on their real bearings from the pillar (geo.ts)
/** เมืองอุทัยเก่า (บ้านอุทัยเก่า, อ.หนองฉาง): ท้าวมหาพรหม's town of the Sukhothai era */
export const UTHAI_KAO: P = [-22.0, 13.4];
/** ห้วยขาแข้ง: the forest hills at the tile's west edge, and the salt lick (โป่ง) where the animals come out */
export const HKK: P = [-30.0, 11.0];
export const LICK: P = [-26.6, 7.4];

// ---- the cover: a tiger of Huai Kha Khaeng at legend scale, stalking east over the fields south of the town toward the river
export const COVER_FROM: P = [-15.0, 27.0];
export const COVER_AT: P = [-2.0, 27.0];
export const COVER_L = 36;

// ---- the market of 2376: rice boats come down the river to the west bank
export const RICE_LANE: P[] = RIVER.slice(33, 39);
/** the people moving from the old town walk in along the west road and ถนนท่าช้าง to the market */
export const MOVE_PATH: P[] = [[-20.27, 18.93], [-16.68, 16.74], [-13.44, 14.14], [-10.51, 11.38], [-9.85, 8.55], [-10.39, 6.15], [-7.43, 4.65], [-4.2, 3.1]];

// ---- 2449: the royal boats come up from the south-east to the market landing
export const ROYAL_LANE: P[] = RIVER.slice(38, 47).reverse();
export const LANDING: P = [-1.9, 1.3];

/** the raft houses (เรือนแพ) moored along both banks from upstream of Wat Uposatharam down past the market: river indices */
export const RAFT_FROM = 34;
export const RAFT_TO = 42;
