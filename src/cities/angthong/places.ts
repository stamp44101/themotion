// Real positions (cloud's map, docs/briefs/angthong_onep/README.md and its OSM pull): world units at 200 m/unit, +x east, +z
// south, origin ศาลหลักเมืองอ่างทอง (14.58823, 100.45396, OSM node 8856722886) in the town on the Chao Phraya's east bank, at
// the mouth of คลองบางแก้ว. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. Everything is at true
// scale and place on one tile: the Chao Phraya through the town, the Noi 10 km west with the old town of วิเศษไชยชาญ on it,
// วัดม่วง between the two, วัดขุนอินทประมูล to the north and วัดป่าโมก to the south. Conversion: 110.6 km per degree of
// latitude, 107.73 km per degree of longitude at 14.6 N.
export type P = [number, number];
export const M_PER_UNIT = 200;

// The engine's ground is a square of the tile's width, so the tile is square: the south edge runs 2 km past Pa Mok (the close
// shots there look over land, not off the tile) and the east edge 7 km out over the plain beyond ถนนสายเอเชีย
export const TILE = {x0: -64, x1: 48, z0: -38, z1: 74};

// ---- the Chao Phraya (OSM way 40195070, centreline simplified to ~100 m): ~200-250 m wide. In from the north, a loop east
// round the town's north side at บางแก้ว, south past วัดไชยสงคราม and ป่าโมก, out at the south edge.
export const CHAO_W = 1.2;
export const CHAO: P[] = [
  [6.43, -38.0], [4.36, -36.52], [2.7, -33.54], [3.77, -28.09], [3.5, -22.76], [0.79, -20.25], [0.22, -18.74], [2.34, -14.14],
  [5.3, -10.47], [5.3, -8.7], [3.3, -6.0], [3.63, -3.76], [4.34, -2.16], [4.44, -1.19], [4.17, -0.37], [3.45, -0.1], [2.7, -0.46],
  [2.33, -1.24], [1.88, -1.74], [1.04, -1.83], [0.45, -1.7], [-0.55, -1.24], [-1.19, -0.73], [-3.11, 2.0], [-3.5, 4.78],
  [-3.03, 6.36], [-1.89, 7.85], [-1.09, 10.06], [-5.08, 15.21], [-3.54, 19.16], [-3.92, 22.8], [-1.15, 28.26], [-1.51, 32.72],
  [-0.84, 33.59], [3.43, 34.06], [5.24, 35.84], [4.8, 39.01], [2.55, 41.52], [2.39, 46.5], [-2.11, 48.31], [-3.89, 55.0],
  [-3.35, 56.97], [-0.38, 59.74], [1.94, 64.0], [3.2, 68.0], [3.0, 74.0],
];
/** แม่น้ำน้อย (OSM, chained and simplified): ~60-80 m wide, drawn 0.5. In from the north, past วิเศษไชยชาญ, out at the south */
export const NOI_W = 0.5;
export const NOI: P[] = [
  [-24.46, -38.0], [-28.37, -37.9], [-29.79, -37.66], [-39.98, -33.93], [-38.46, -33.13], [-37.46, -27.81], [-39.67, -26.43],
  [-39.41, -23.47], [-40.98, -18.71], [-43.91, -17.88], [-47.98, -19.46], [-50.75, -18.71], [-51.63, -16.68], [-53.6, -16.06],
  [-51.51, -12.41], [-54.53, -11.55], [-54.51, -8.34], [-52.18, -7.69], [-51.9, -3.46], [-55.44, -1.46], [-54.98, -0.04],
  [-56.26, 1.72], [-56.58, 3.91], [-54.87, 5.61], [-53.15, 10.58], [-51.62, 10.66], [-47.92, 15.71], [-46.73, 18.91],
  [-45.81, 26.58], [-44.83, 28.46], [-45.48, 31.21], [-48.38, 33.12], [-48.23, 34.4], [-44.59, 37.16], [-47.56, 45.42],
  [-45.05, 53.89], [-48.5, 56.46], [-49.29, 57.9], [-48.38, 59.74], [-44.4, 61.9], [-44.9, 64.0], [-45.6, 69.0], [-45.0, 74.0],
];
/** คลองบางแก้ว (OSM): the canal the town is named for, east from its mouth on the Chao Phraya; drawn 0.35 */
export const BANG_KAEO_W = 0.35;
export const BANG_KAEO: P[] = [[4.6, -1.3], [7.55, -2.25], [11.2, -5.99], [14.0, -4.8], [22.0, -4.0]];

// ---- the town of Ang Thong (the engine's `city`, no wall): the east bank inside the Chao Phraya's bend, between the river,
// คลองบางแก้ว and ถนน 309
export const TOWN: P[] = [
  [-0.4, 0.6], [1.6, -0.3], [3.0, 1.0], [5.2, 0.8], [6.4, 2.6], [6.0, 6.4], [2.2, 7.4], [-0.6, 6.8], [-1.6, 4.6], [-1.5, 2.4],
];
/** ศาลหลักเมืองอ่างทอง (origin) and ศาลากลางจังหวัด (OSM relation 7102431) */
export const PILLAR: P = [0, 0];
export const CITY_HALL: P = [0.53, -0.42];
/** วัดไชยสงคราม (OSM node 7505681806), west bank: บ้านแห, where the town first stood after leaving the Noi */
export const CHAI_SONGKHRAM: P = [-3.25, 7.29];
/** where the viharn is drawn: 0.9 inland of the OSM pin, square off the river, so the hall stands clear of the bank strip
 *  ([local]/lead, 29 s: at the pin it straddled the bank and reached into the water) */
export const CHAI_SONGKHRAM_SITE: P = [-4.31, 7.84];
/** the town's landing on the bank south of the bend, where the rice boats load */
export const LANDING: P = [-1.4, 3.4];

// ---- the old town of วิเศษไชยชาญ on the Noi's east bank (บ้านจวน near วัดขุมทอง: not in OSM; drawn on the east bank across
// from today's district town, OSM way 864298806 at (-57.1, -4.9))
export const WISET: P = [-48.4, -5.2];
/** บ้านบางจัก on the Noi, where ขุนรองปลัดชู raised his men (the monument, OSM node 13949181554, is at (-48.2, 19.0)) */
export const BANG_CHAK: P = [-48.6, 19.6];
/** พระพุทธมหานวมินทรศากยมุนีศรีวิเศษชัยชาญ at วัดม่วง (OSM way 1314582895 at (-41.1, -2.7)): drawn 1.8 units (360 m) north,
 *  because the image is drawn ~20x life (10.5 units for 92 m) and its base would otherwise cover ถนน 3195 to the south */
export const WAT_MUANG: P = [-41.1, -0.9];
/** พระศรีเมืองทอง, the open-air reclining Buddha at วัดขุนอินทประมูล (OSM way 1312486091) */
export const KHUN_IN: P = [-14.1, -30.3];
/** วัดป่าโมกวรวิหาร (OSM node 3636087966 at (-3.0, 58.6)), right (west) bank: the image's new place, drawn 2.0 units (400 m)
 *  inland of the old site, square to the bank, where the sources give 150-168 m: the haul has to read at this scale */
export const PA_MOK: P = [-4.38, 59.97];
/** the old site at the top of the eroding bank the image was hauled from, 0.95 off the drawn centreline */
export const PA_MOK_OLD: P = [-3.05, 58.55];
/** the haul's direction, square to the bank (unit vector, away from the river) and the bank's own direction */
export const HAUL_DIR: P = [-0.682, 0.731];
export const BANK_DIR: P = [0.731, 0.682];
/** บ้านบางแพ, ต.เอกราช, the drum-making village "behind Pa Mok market" (not in OSM: approximate, west bank) */
export const DRUMS: P = [-11.6, 59.2];

// ---- roads (OSM, simplified to ~100 m; a few vertices eased inland so the one-width rivers do not take the kerb)
/** ถนน 309 north: from the bridge at the bend up the west bank toward สิงห์บุรี */
export const R309N: P[] = [[-1.0, -2.9], [1.08, -4.5], [2.0, -5.9], [0.4, -10.0], [-1.6, -18.3], [-0.6, -20.6], [1.2, -22.9], [2.3, -26.4], [0.15, -38.0]];
/** ถนน 309 south: over the bend into the town and down the east bank to ป่าโมก */
export const R309S: P[] = [
  [-1.0, -2.9], [0.87, 1.63], [-0.2, 3.0], [0.5, 9.63], [-1.9, 14.68], [-1.6, 21.37], [0.7, 28.65], [6.4, 34.6], [7.0, 38.0],
  [6.6, 43.69], [-0.9, 54.9], [3.6, 64.0], [6.8, 74.0],
];
/** ถนน 3064 from the bridge west, then 3195 out past วัดม่วง to วิเศษไชยชาญ over the Noi */
export const R3195: P[] = [[-1.0, -2.9], [-4.86, -2.46], [-5.75, -5.35], [-16.13, -8.47], [-17.0, -9.77], [-47.96, -6.53], [-64.0, -3.5]];
/** ถนนสายเอเชีย (32), east of the town: in from the north, south-east toward Ayutthaya (east of x = 14, past the OSM pull,
 *  it is drawn on its general bearing) */
export const R32: P[] = [[10.15, -38.0], [11.21, -29.41], [8.31, -10.25], [9.29, -6.99], [14.0, 0.4], [24.0, 16.0], [38.0, 40.0], [48.0, 56.0]];
/** ถนน 33 over the Chao Phraya at สะพานป่าโมก and west over the Noi */
export const R33: P[] = [[48.0, 55.0], [14.0, 53.9], [5.55, 53.54], [-1.49, 49.99], [-19.37, 47.34], [-35.0, 48.5], [-50.7, 50.3], [-64.0, 58.7]];

// ---- the cover: the giant drum (กลองทัด) at legend scale on the rice plain between the two rivers
export const COVER_FROM: P = [6.0, 18.0];
export const COVER_AT: P = [-12.0, 18.0];
/** the drum's radius (its heads face south, toward the cover's camera) */
export const COVER_R = 30;

// ---- วิเศษไชยชาญ (2127): boats come up the Noi to the east-bank landing, houses go up
export const NOI_LANE: P[] = [[-51.62, 10.66], [-53.15, 10.58], [-54.87, 5.61], [-56.58, 3.91], [-56.26, 1.72], [-54.98, -0.04], [-55.44, -1.46], [-53.2, -2.73]];
export const WISET_BANK: P = [-51.0, -3.9];

// ---- ป่าโมก (ราว 2269): the reclining image is hauled on rollers inland, away from the eroding bank
/** the haul as drawn: both ends 0.45 inland of the pins, so the image (3.0 long, 0.9 deep since the owner's mid-clip
 *  review) stands on the bank at the old site instead of reaching over the water */
export const HAUL_FROM: P = [PA_MOK_OLD[0] - 0.682 * 0.45, PA_MOK_OLD[1] + 0.731 * 0.45];
export const HAUL_TO: P = [PA_MOK[0] - 0.682 * 0.45, PA_MOK[1] + 0.731 * 0.45];
/** the Palat Chu clash: where the volunteers' column halts and where the Burmese line stands across the field (along MARCH) */
export const CLASH_V = 5.2;
export const CLASH_B = 8.2;

// ---- ขุนรองปลัดชู's volunteers (ราว 2302): they drill at Bang Chak, then march south down the Noi's west bank
export const MUSTER: P = BANG_CHAK;
export const MARCH: P[] = [[-49.6, 18.6], [-50.6, 24.0], [-49.6, 30.0], [-50.8, 36.0], [-51.0, 44.0], [-52.0, 52.0], [-54.0, 62.0]];

// ---- the move (early Rattanakosin): carts east from the silting Noi across the plain to บางแก้ว on the Chao Phraya
export const MOVE_TRACK: P[] = [[-49.0, -4.2], [-40.0, -5.8], [-30.0, -6.0], [-20.0, -5.6], [-11.0, -2.6], [-6.4, 0.4], [-4.8, 1.8]];
/** the boats that ferry the families over to บางแก้ว on the east bank */
export const FERRY: [P, P] = [[-3.75, 2.75], [-2.6, 3.05]];
export const MOVE_TOWN: P = [2.2, 3.6];

// ---- the rice trade: barges down the Chao Phraya past the landing
export const BARGE_LANE: P[] = CHAO.slice(0, 31);

// ---- the drum festival at the drum village (the callback)
export const FAIR: P = [-9.4, 53.9];
