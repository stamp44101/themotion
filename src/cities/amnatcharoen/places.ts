// Real positions (cloud's map, docs/briefs/amnatcharoen_onep/README.md and its OSM pull): world units at 100 m/unit, +x east,
// +z south, origin ศาลหลักเมืองอำนาจเจริญ (15.86882, 104.62380, Nominatim) on ถนนชยางกูร in the old town of บ้านบุ่ง.
// x = (lon - 104.62380) * 1071.4, z = -(lat - 15.86882) * 1105.7. Pure data, shared by actors.ts, timeline.ts, geo.ts and
// Landmarks.tsx. The town, the roads, the streams and Dan Phra Bat are at true scale and place. Two far places: บ้านค้อ (the
// 2393 settlement, now อ.ลืออำนาจ, ~20 km SSE) at the south edge, and the Mekong at ชานุมาน (~57 km NE) across the NE corner,
// each on its bearing from the pillar (geo.ts).
export type P = [number, number];
export const M_PER_UNIT = 100;

// the engine draws the ground as a square S = x1 - x0 centred on the tile, so the tile must be square
export const TILE = {x0: -40, x1: 40, z0: -40, z1: 40};

/** ศาลหลักเมือง (Nominatim, 15.86882 N 104.62380 E): the origin and the bearing centre */
export const PILLAR: P = [0, 0];

// ---- Dan Phra Bat (เขาดานพระบาท, ต.บุ่ง): a low laterite rise north of the town. พระมงคลมิ่งเมือง (Nominatim 15.89156 N
// 104.62190 E) on its crown; the two red-sandstone Dvaravati images behind it. The rise is drawn ~6x its height so it reads.
export const HILL: P = [-2.0, -25.2];
export const HILL_H = 1.3;
export const HILL_R = 4.2;
/** the statue faces south-south-east, toward the town (its real facing is not in the sources: drawn so the end shot sees it
 *  over the town) */
export const BUDDHA: P = [-2.0, -25.2];
export const BUDDHA_FACE = Math.PI * 0.08;
/** drawn 12x: 20 m real (ground to the halo's tip), 2.4 units here */
export const BUDDHA_H = 2.4;
/** the old red sandstone images, a little behind (north of) where the big statue will stand */
export const SANDSTONE: [P, P] = [[-2.75, -26.55], [-1.25, -26.55]];

// ---- roads (OSM, one carriageway of each dual road, simplified to ~40 m)
/** ถนนชยางกูร (212): north-south through the town, Ubon to Mukdahan */
export const R212: P[] = [[2.6, -41.0], [1.9, -26.0], [1.4, -14.0], [0.9, -5.2], [4.0, 4.5], [7.3, 14.5], [8.8, 19.7], [7.4, 31.0], [7.6, 41.0]];
/** ถนนอรุณประเสริฐ (202): west toward Yasothon, east toward the Mekong */
export const R202W: P[] = [[-41.0, 7.6], [-30.6, 5.8], [-9.8, 9.6], [4.3, 5.2]];
export const R202E: P[] = [[4.4, 5.3], [8.4, 3.9], [14.4, 0.1], [23.6, -5.7], [34.0, -4.5], [41.0, -3.6]];

// ---- water. The engine draws one width per river: the streams south of the town (OSM, unnamed waterways 708430911/913 and
// stream 484305317) as one centreline from the east edge to the west; the Mekong across the NE corner (far place).
export const STREAM: P[] = [
  [41.0, 9.6], [34.0, 9.4], [31.3, 9.3], [28.8, 10.6], [26.9, 10.5], [22.3, 14.3], [19.3, 16.2], [18.0, 17.8], [16.5, 19.7], [13.6, 21.4],
  [10.0, 21.3], [7.6, 21.6], [5.9, 23.3], [3.0, 24.0], [-2.6, 27.5], [-5.8, 28.3], [-9.1, 30.0], [-13.7, 31.4], [-19.2, 31.9],
  [-26.0, 32.6], [-34.0, 33.2], [-41.0, 33.8],
];
export const STREAM_W = 0.6;
/** the Mekong at ชานุมาน (far place), drawn across the NE corner on its bearing; Laos beyond */
export const MEKONG: P[] = [[12.0, -42.5], [19.0, -40.6], [25.0, -38.6], [30.0, -35.4], [35.0, -32.0], [41.5, -27.8]];
export const MEKONG_W = 4.6;
/** สระหนองเม็ก, the town's park pond (Nominatim 15.85916 N 104.62663 E) */
export const NONG_MEK_C: P = [3.0, 10.7];
export const NONG_MEK: P[] = [[1.6, 9.6], [3.2, 9.2], [4.6, 9.9], [4.6, 11.5], [3.2, 12.2], [1.7, 11.7]];

// ---- the town of บ้านบุ่ง (the engine's `city`, no wall): along ถนนชยางกูร around the pillar and Nong Mek
export const OLD_TOWN: P[] = [[-4.0, -11.0], [4.5, -12.0], [9.0, -2.0], [11.0, 8.0], [10.0, 16.0], [4.0, 16.5], [-1.5, 12.0], [-5.0, 3.0]];
/** the district office, drawn beside the pillar (its first site is not in the sources) */
export const OFFICE: P = [-3.0, 1.6];
/** the square in front of it (the 2536 crowd) */
export const SQUARE: P = [-2.4, 4.4];

// ---- the cover: the giant gilt seated Buddha, rising out of the paddies in the middle of the tile
export const COVER_AT: P = [-1.0, -8.0];
export const COVER_S = 60;

// ---- ราว 1200-1400: carvers set up the red sandstone images on the rise
export const CARVERS_AT: P = [-2.0, -24.2];

// ---- ราว 2393: carts and families come in from the east (from พนานิคม's side) along the south edge to บ้านค้อ
export const BAN_KHO: P = [12.4, 27.6];
export const SETTLE_ROUTE: P[] = [[40.5, 24.8], [34.5, 25.4], [29.0, 26.0], [24.0, 26.8], [19.5, 27.4], [14.8, 27.8]];

// ---- ราว 2443-2459: the district's officials come up the cart road from the south to บ้านบุ่ง
export const OFFICIAL_ROUTE: P[] = [[8.7, 19.0], [7.3, 14.5], [4.0, 4.5], [0.4, 2.4], [-1.6, 2.2]];

// ---- the payoff: people walk up the rise with candles to the statue, round it, and down
export const PILGRIM_PATH: P[] = [[1.2, -20.4], [0.2, -21.6], [-0.4, -22.6], [0.6, -23.6], [0.4, -24.8], [-0.6, -23.0]];
