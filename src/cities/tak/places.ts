// Real positions (cloud's map, docs/briefs/tak_onep/README.md and its OSM pull): world units at 100 m/unit, +x east, +z
// south, origin ศาลสมเด็จพระเจ้าตากสินมหาราช (16.88583, 99.12114, OSM node 11515775669) in the old town of บ้านระแหง on the
// Ping's left (east) bank. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The town, the Ping, the
// roads and Nong Luang are at true scale and place; the Bhumibol dam (42 km NNW, 61 km by road) is the one far place, drawn
// where the Ping enters the tile at its north-west corner, on its bearing from the city pillar (places.ts GEO in geo.ts).
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -38, x1: 30, z0: -40, z1: 40};

// ---- the Ping (OSM water relation 1151384, the riverbank polygon): ~300-500 m of water with sand bars. The engine draws one
// width, so the centreline is the real EAST bank (the town's side) offset half the width square to the bank: the town's
// bank is exact, the far bank within ~100 m. In from the north-west corner, south-east past Nong Luang and the old town, out at the south edge.
export const PING_W = 3.6;
/** the Ping below the dam (the river the town knows; it carries the generic boats) */
export const PING: P[] = [
  [-31.3, -27.0], [-28.2, -22.86], [-25.26, -18.82], [-21.17, -14.73], [-17.27, -10.83], [-14.4, -6.76], [-9.59, -2.74],
  [-6.79, 1.01], [-4.49, 4.85], [-2.66, 8.69], [-1.31, 12.56], [-0.14, 16.46], [0.74, 20.36], [1.48, 24.31], [2.14, 28.38],
  [3.24, 32.37], [3.88, 36.52], [5.83, 40.88], [8.61, 45.01],
];
/** the Ping above the dam: from the tile's north-west corner to the dam (under the reservoir from 1958) */
// clipped at the tile's west edge (x -38): past it, the ribbon stood up as a blue slab behind the dam in the night end shot
export const PING_UP: P[] = [[-38.0, -29.7], [-35.0, -28.4], [-31.3, -27.0]];
/** น้ำแม่โต่ (OSM way 337113474 / water 374912769), a small river from the west into the Ping below the town */
export const MAE_TO: P[] = [[-38.6, 30.4], [-33.5, 33.9], [-30.8, 32.1], [-28.5, 28.9], [-24.8, 29.0], [-18.8, 26.0], [-13.3, 27.5], [-10.0, 26.5], [-7.0, 25.0], [-3.9, 22.3], [-1.2, 22.2]];
export const MAE_TO_W = 0.5;

/** หนองหลวง: the town's big pond north of the old town. OSM relation 11371143 gives its extent (16.890-16.902 N,
 *  99.113-99.123 E); its outline here is drawn inside that box (approximate) */
export const NONG_LUANG: P[] = [[-6.8, -15.4], [-3.5, -16.6], [0.6, -14.8], [1.4, -10.5], [0.0, -6.2], [-3.6, -5.4], [-7.0, -7.6], [-7.8, -11.8]];

// ---- the old town of บ้านระแหง on the east bank (the engine's `city`, no wall): between the Ping and ถนนพหลโยธิน
export const OLD_TOWN: P[] = [
  [-3.6, -3.6], [4.0, -4.0], [6.4, 2.0], [6.8, 10.0], [7.0, 20.0], [5.4, 24.0], [4.2, 20.6], [2.8, 16.0], [1.6, 12.4],
  [0.4, 8.8], [-1.6, 5.0], [-4.4, 0.4],
];
/** ศาลสมเด็จพระเจ้าตากสินมหาราช (OSM node 11515775669 at the origin): drawn 160 m north so ถนน 1400 passes clear of it */
export const SHRINE: P = [0.0, -1.6];
/** ศาลหลักเมืองตาก at วัดพระนารายณ์ (OSM way 1473852864): the town's formal heart, the centre for the far-place bearing */
export const PILLAR: P = [0.16, 30.5];
/** ตรอกบ้านจีน (OSM way 323724839): the teak traders' street of wooden shophouses */
export const BAN_CHIN: P = [4.1, 19.6];
/** the landing at the river end of ถนนท่าเรือ (OSM way 284868594) */
export const LANDING: P = [2.9, 17.6];
/** วัดเขาถ้ำ (OSM node 13521849208) on its knoll north-east of the town */
export const WAT_KHAO_THAM: P = [13.7, -18.0];
/** สะพานสมโภชกรุงรัตนโกสินทร์ 200 ปี, the suspension footbridge (OSM way 84514870): west end, east end (the towers on
 *  the bank's edge, the decks landing on the riverside streets) */
export const SUSPENSION: [P, P] = [[-4.3, 10.05], [-0.55, 8.75]];

// ---- roads (OSM, simplified to ~40 m)
/** ถนนพหลโยธิน (1): in from the north, past the east side of the old town, south-west over the Ping */
export const R1: P[] = [
  [-5.3, -40.0], [-5.85, -37.4], [-5.25, -35.03], [-0.43, -26.19], [5.96, -16.75], [8.29, -9.15], [8.31, -6.72], [6.02, 1.72],
  [6.25, 4.81], [18.32, 24.63], [-7.5, 38.26], [-9.1, 39.3], [-9.6, 40.0],
];
/** ทางหลวง 1400: from ถนนพหลโยธิน west past the shrine, over the Ping, south down the west bank */
export const R1400: P[] = [[6.27, 0.58], [2.56, -0.31], [-1.87, 0.86], [-11.58, 6.73], [-11.7, 8.8], [-8.2, 17.16], [-7.87, 23.6], [-3.9, 35.52], [-4.26, 36.33]];
/** ทางหลวง 1107 up the west bank toward บ้านตาก (it comes out of the hills by the dam) */
export const R1107: P[] = [[-33.5, -20.4], [-26.63, -14.18], [-22.51, -8.9], [-20.6, -8.0], [-18.6, -7.2], [-16.6, -4.6], [-12.3, -0.9], [-7.84, 4.5], [-2.97, 15.82]];
/** ถนนจรดวิถีถ่อง (12) east from the town */
export const R12: P[] = [[6.54, 0.65], [13.77, 2.86], [25.53, 8.4], [28.52, 8.1], [30.0, 7.3]];
/** ถนนพหลโยธินสายเก่า (104) south-east */
export const R104: P[] = [[18.87, 25.75], [28.0, 40.0]];
/** the east-bank riverside street of the old town (OSM secondary) */
// (the street runs on the very edge of the bank: drawn ~40 m inland so the one-width river does not take its kerb)
export const RIVERSIDE: P[] = [[-10.8, -7.5], [-7.5, -4.5], [-3.3, 1.6], [-1.05, 5.85], [2.1, 15.0], [3.8, 22.0], [4.9, 26.0], [5.9, 30.5]];
/** ถนนท่าเรือ (1049): from the landing east */
export const THA_RUEA: P[] = [[2.42, 17.83], [12.34, 15.08]];

// ---- the cover: the gilt horseman at legend scale on the plain north-east of the old town, galloping west toward the Ping
export const COVER_FROM: P = [22.0, -12.0];
export const COVER_AT: P = [12.5, -11.0];
export const COVER_S = 24;

// ---- the duel (inscription 1, ราว 1805): on the plain north of the town, upriver toward บ้านตาก. The inscription names
// เมืองตาก; where the old town stood is argued (บ้านตาก, 17 km NNW), so no place is named on screen.
export const DUEL_AT: P = [-13.0, -29.0];

// ---- พระยาตาก's men march south down the east bank toward Ayutthaya (ราว 2308)
export const MARCH: P[] = [[-10.0, -36.0], [-12.0, -24.0], [-12.4, -14.0], [-10.6, -7.6], [-6.4, -2.8], [-3.2, 2.4], [0.0, 8.0], [1.8, 13.5], [3.6, 19.0], [5.2, 26.0]];

// ---- the move to บ้านระแหง (Rama II): families come down the Ping by boat to the east bank
export const MOVE_LANE: P[] = [...PING.slice(3, 7), [-5.4, 2.4], [-4.4, 3.4]];
export const MOVE_BANK: P = [-2.6, 3.4];

// ---- the teak rafts: down the Ping past the town to the south edge
export const RAFT_LANE: P[] = [[-31.0, -26.6], ...PING.slice(1)];

// ---- the Bhumibol dam (far place): the crest across the Ping where it enters the tile, the reservoir behind it
export const DAM: P = [-31.3, -27.0];
/** the crest line, south-west end to north-east end (12 units drawn: the real crest is 486 m, drawn 2.5x) */
export const CREST: [P, P] = [[-35.76, -22.99], [-26.84, -31.01]];
export const DAM_H = 4.4;
/** the reservoir on the tile: the corner upstream of the crest, cut at the tile's edges */
// inset 1.2 from the tile's edges: the lake stands 1.7 above the ground, so at the edge its side read as a blue wall
export const RESERVOIR: P[] = [[-35.76, -22.99], [-26.84, -31.01], [-26.2, -34.0], [-28.6, -37.0], [-31.4, -38.8], [-36.8, -38.8], [-36.8, -25.0]];
/** the power line from the dam's switchyard to the town's substation (drawn in the opening) */
export const POWER: P[] = [[-27.6, -25.8], [-20.0, -24.5], [-12.0, -22.0], [-4.0, -19.5], [4.0, -17.0], [9.6, -12.0], [10.6, -4.0], [9.4, 3.0]];

// ---- Loi Krathong Sai: the coconut-shell lamps drift in a line down the Ping past the footbridge; the crowd on the east bank
export const KRATHONG_LANE: P[] = PING.slice(4, 13);
export const FEST_BANK: P = [-0.6, 4.4];
/** the hero comes back on the square east of the shrine (the callback) */
export const CALLBACK_AT: P = [2.8, 3.4];
export const CALLBACK_S = 2.4;
