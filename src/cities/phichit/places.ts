// Real positions (cloud's map, docs/briefs/phichit_onep/README.md and its geojson): world units at 120 m/unit, +x east,
// +z south, origin วัดท่าหลวง (16.44086, 100.35194, OSM relation 17657740), on the Nan's south bank in today's town. Pure
// data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. Everything is at true scale and true place: the old
// city (Mueang Phichit Kao) 6.0 km WSW on the old Nan (แม่น้ำพิจิตร, OSM 37633114 + 1493613950 + 406915802), Bueng Si
// Fai 3.4 km SW, the Nan (OSM 40137453) and the northern line through today's town, the provincial hall 2.3 km SSE.
export type P = [number, number];
export const M_PER_UNIT = 120;

export const TILE = {x0: -67, x1: 20, z0: -31, z1: 56};

// ---- the Nan today (OSM way 40137453, ~100-120 m wide by the town): in from the north edge, past the station (on its
// north-east bank) and Wat Tha Luang (south bank), then south past the hall, out at the east edge
export const NAN: P[] = [
  [-19.5, -31.0], [-17.17, -22.84], [-16.31, -22.39], [-13.48, -23.88], [-11.94, -23.1], [-11.29, -18.53], [-12.47, -14.69],
  [-8.49, -9.43], [-7.97, -4.68], [-7.26, -4.21], [-4.02, -4.63], [-2.7, -4.15], [1.06, -0.27], [6.1, 0.53], [7.78, 2.05],
  [9.44, 10.76], [14.37, 14.8], [17.73, 20.27], [18.11, 21.52], [17.75, 24.26], [18.99, 27.43], [18.27, 29.47], [18.43, 31.04],
  [19.4, 33.4], [20.0, 33.8],
];
export const NAN_W = 1.0;
/** the old Nan (แม่น้ำพิจิตร / น่านเก่า), ~25-40 m wide today: in from the north edge, round the old city's west and south,
 *  out at the south edge. Before the river moved it carried the whole Nan (drawn wider in Landmarks until the shift). */
export const OLD_NAN: P[] = [
  [-61.5, -31.0], [-62.47, -26.77], [-61.78, -22.87], [-62.05, -20.58], [-62.96, -18.56], [-65.88, -16.13], [-65.96, -15.38],
  [-64.34, -15.36], [-63.35, -16.32], [-59.82, -17.79], [-57.01, -20.05], [-52.72, -20.85], [-49.71, -23.28], [-48.94, -21.44],
  [-49.71, -17.86], [-48.35, -15.12], [-45.88, -13.64], [-40.96, -12.93], [-36.8, -9.35], [-31.88, -8.35], [-30.2, -6.75],
  [-30.89, -4.17], [-32.86, -2.97], [-35.59, -2.27], [-37.63, -3.24], [-37.51, -6.86], [-38.15, -7.94], [-39.77, -8.01],
  [-43.6, -6.76], [-45.59, -8.66], [-46.44, -8.8], [-46.12, -5.65], [-46.57, -2.45], [-45.55, 1.38], [-42.86, 3.65],
  [-39.82, 4.49], [-39.68, 5.14], [-45.43, 7.73], [-49.2, 6.93], [-51.99, 5.37], [-54.04, 5.54], [-55.96, 7.55], [-58.02, 14.8],
  [-54.7, 19.58], [-55.41, 22.17], [-57.3, 24.23], [-56.74, 26.24], [-55.07, 27.97], [-47.65, 32.36], [-45.38, 34.34],
  [-43.58, 36.73], [-43.07, 39.46], [-44.39, 47.18], [-48.41, 51.81], [-50.6, 53.3], [-51.2, 56.0],
];
export const OLD_NAN_W = 0.4;
/** how wide the old Nan is drawn while it is still the main river (Landmarks.tsx overlays it) */
export const OLD_NAN_FULL_W = 1.05;

/** บึงสีไฟ (OSM relation 17457651), ~2.3 x 3.7 km: one flat shape. Its north-east corner is pulled back ~150 m so the park
 *  where the Chalawan statue stands (สวนสมเด็จพระศรีนครินทร์, OSM 1493613942) is land, as it is on the imagery. */
export const BUENG: P[] = [
  [-12.2, 18.98], [-12.02, 19.83], [-10.14, 21.14], [-8.79, 23.96], [-8.01, 24.6], [-8.0, 27.12], [-6.68, 28.87], [-8.08, 32.81],
  [-10.02, 35.52], [-14.27, 38.09], [-16.43, 39.5], [-19.61, 43.56], [-23.62, 43.25],
  [-25.05, 37.59], [-29.34, 27.31], [-29.35, 26.31], [-28.68, 26.06], [-29.03, 22.71], [-28.46, 14.03], [-26.75, 13.56],
  [-16.01, 12.76], [-13.75, 13.34], [-11.87, 12.18], [-10.2, 12.5], [-10.0, 14.4], [-10.4, 16.3], [-11.57, 16.82],
];
export const BUENG_C: P = [-18.5, 26.0];

// ---- the old city, Mueang Phichit Kao (อุทยานเมืองเก่าพิจิตร): the forest block east of the old Nan on the imagery
export const OLD_CITY_C: P = [-51.6, 24.6];
/** the old city's earthwork (imagery: the forest block, ~0.8 x 1.2 km, its west and south sides on the old Nan) */
export const OLD_CITY: P[] = [[-53.8, 18.8], [-50.2, 20.4], [-47.1, 25.4], [-48.6, 28.6], [-51.0, 29.4], [-54.2, 27.2], [-55.2, 23.0]];
export const OLD_PILLAR: P = [-52.97, 26.55]; // ศาลหลักเมืองพิจิตร (old city), OSM node 13688336318
export const MAHATHAT: P = [-50.75, 26.33]; // วัดมหาธาตุ (ruins), OSM node 13688336316
export const CAVE: P = [-50.86, 26.82]; // ถ้ำชาละวัน, OSM node 13688336317

// ---- today's town on the Nan
export const WAT_THA_LUANG: P = [0.0, 0.9]; // วัดท่าหลวง (origin pin on the bank; drawn 110 m inland so the compound is off the water)
export const STATION: P = [-4.8, -6.4]; // สถานีรถไฟพิจิตร, OSM way 886692073 (north-east bank)
/** the northern line (OSM 103020221 and on): in at the north edge, past the station, out at the east edge */
export const RAIL: P[] = [
  [-12.2, -31.0], [-9.27, -22.67], [-9.43, -15.39], [-8.8, -12.11], [-5.79, -7.5], [-1.6, -4.6], [0.5, -3.6], [4.87, -2.64],
  [7.64, -1.88], [9.72, 0.0], [20.0, 15.8],
];
/** the town on the Nan's south-west bank (imagery), between the river and the bypass */
export const TOWN: P[] = [[-14.6, -9.6], [-8.2, -6.2], [-6.6, -3.0], [1.2, 1.2], [7.2, 2.6], [8.0, 9.6], [-4.0, 10.2], [-12.4, 9.0], [-15.6, 2.0]];
export const HALL: P = [8.96, 19.2]; // ศาลากลางจังหวัดพิจิตร, OSM node 13648937188
/** the Chalawan statue (รูปปั้นพญาชาละวัน, OSM node 13686486804) on the park at Bueng Si Fai's north-east corner */
export const STATUE: P = [-7.4, 14.2];

// ---- roads (OSM)
/** ทล.115 across the north, over both rivers and the line */
export const R115: P[] = [[-67.0, -21.0], [-62.5, -19.6], [-48.6, -13.2], [-38.0, -9.2], [-33.7, -6.5], [-28.6, -7.4], [-14.5, -10.4], [-11.8, -12.4], [-9.9, -14.3], [-6.1, -17.8], [-0.1, -17.9], [6.97, -19.0], [14.0, -20.5], [20.0, -20.2]];
/** ทล.111, the bypass south of the town, over the Nan */
export const R111: P[] = [[-46.4, -11.1], [-42.3, -6.75], [-35.5, 0.2], [-33.8, 2.0], [-27.5, 7.2], [-12.4, 9.7], [-7.0, 10.4], [4.2, 12.0], [8.5, 10.1], [13.4, 7.1], [20.0, 2.9]];
/** ทล.113 south from the town past the hall */
export const R113: P[] = [[4.6, 4.2], [5.6, 6.1], [7.6, 10.6], [15.1, 22.8], [17.4, 32.0], [15.6, 40.0], [13.8, 56.0]];
/** ทล.1068 down the old Nan to the old city's north end (drawn ~150 m east of the river, which OSM's centreline runs over;
 *  its stretch past the old city is left out, where it runs between the moat and the river) */
export const R1068: P[] = [[-35.24, 0.21], [-39.0, 6.2], [-44.9, 9.1], [-48.0, 9.0], [-51.6, 7.6], [-54.0, 9.6], [-55.6, 14.6], [-53.4, 17.4]];
/** ถนนบุษบา / ถนนสระหลวง: the town's old streets */
export const BUSSABA: P[] = [[-1.2, -0.4], [-5.64, -2.7], [-8.96, -3.2], [-14.39, -10.37]];
export const SALUANG: P[] = [[-15.57, -10.24], [-7.13, 7.05], [-3.07, 7.14], [4.59, 4.23]];

// ---- the cover: the carved crocodile at legend scale across most of the tile, between the old Nan's east loop and the Nan,
// north of the lake (the local telling: it lay across the channel, head on one bank and tail on the other)
export const COVER_AT: P = [-25, 0.5];
export const COVER_L = 56;

// ---- the old city's parts
/** วัดนครชุม (Luang Pho Phet's first home in the old city): its site is not pinned; drawn inside the old city's west side,
 *  by the landing on the old Nan */
export const NAKHON_CHUM: P = [-53.4, 22.9];
/** the landing on the old Nan below วัดนครชุม */
export const LANDING: P = [-56.2, 23.0];
/** the barge's course down the old Nan to the landing */
export const BARGE_PATH: P[] = [[-56.4, 6.6], [-57.2, 10.4], [-58.0, 14.8], [-56.2, 17.6], [-54.75, 19.6], [-55.3, 21.8], [-56.2, 23.0]];

// ---- the move: the cart track from the old city east to Tha Luang (along today's ทล.115 corridor south of the lake's
// north end), and the boats down the Nan to the landing below the temple
export const CART_TRACK: P[] = [[-36.0, 2.6], [-30.0, 3.4], [-24.0, 4.6], [-18.0, 5.2], [-12.4, 4.4], [-7.0, 3.0], [-3.2, 2.6]];
export const BOAT_LANE: P[] = [[-11.4, -19.0], [-12.0, -15.0], [-9.6, -11.0], [-8.2, -7.2], [-6.2, -4.5], [-3.4, -4.2], [-1.4, -2.6]];
export const TOWN_LANDING: P = [-1.4, -2.6];

// ---- the rail's station building, beside the track on the river side
export const STATION_HOUSE: P = [-5.3, -5.8];
