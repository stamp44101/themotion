// Real positions (cloud's map, docs/briefs/maehongson_onep/README.md and its OSM pull): world units at 50 m/unit, +x east,
// +z south, origin the middle of หนองจองคำ (Nong Chong Kham, OSM way 50078915: 19.29911 N, 97.96774 E). Conversion: 110.6 km
// per degree of latitude, 105.06 km per degree of longitude. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx
// share it. The lake, the twin temples, Doi Kong Mu, the main street, the stream and the runway are at true scale and place;
// the mountains round the valley are drawn where they really rise (east ridge, the Pai side to the west), lower than real.
export type P = [number, number];
export const M_PER_UNIT = 50;

export const TILE = {x0: -36, x1: 34, z0: -36, z1: 36};

// ---- หนองจองคำ (OSM way 50078915), every third vertex: ~190 x 140 m of water in the town's middle
export const LAKE: P[] = [
  [-1.42, -1.04], [-1.1, -1.16], [-0.4, -1.18], [-0.1, -1.38], [0.08, -1.14], [0.1, -0.74], [0.46, -0.6], [0.82, -0.78],
  [1.42, -0.62], [1.8, -0.14], [1.92, 0.26], [1.84, 0.7], [1.48, 0.92], [1.04, 1.12], [0.32, 1.16], [-1.34, 1.38],
  [-1.64, 1.08], [-1.9, 0.54], [-1.78, 0.18],
];

// ---- the twin temples on the lake's south shore (OSM ways 761317482 / 761317483), inside one wall
export const CHONG_KHAM: P = [0.75, 2.75];
export const CHONG_KLANG: P = [-0.95, 2.55];
/** the shore the temples are seen across: a camera north of the lake looks south over the water at both */
export const LAKE_N: P = [0.0, -1.2];

// ---- วัดพระธาตุดอยกองมู on the crown of the hill west of the town (OSM way 547006036)
export const KONG_MU: P = [-15.57, -2.06];
export const KONG_MU_H = 4.6;
export const KONG_MU_R = 4.2;

// ---- ศาลเจ้าแก้วเมืองมา (OSM node 8011880485, "San Jao Chang Muang Ma"): the founder's shrine north of the town
export const FOUNDER_SHRINE: P = [-6.79, -15.2];

// ---- แม่น้ำแม่ฮ่องสอน (OSM way 281984841), the stream south of the lake: in from the east, out to the Pai at the west
export const STREAM: P[] = [
  [34.0, 10.7], [30.07, 9.86], [23.44, 6.23], [20.74, 6.91], [17.62, 5.43], [16.99, 4.09], [14.2, 4.18], [11.61, 3.1],
  [4.82, 4.92], [1.08, 4.23], [-1.43, 8.08], [-3.13, 14.56], [-5.8, 16.68], [-10.29, 16.8], [-13.15, 18.11], [-17.14, 21.97],
  [-19.05, 21.49], [-21.67, 19.32], [-26.18, 20.85], [-28.64, 17.9], [-30.46, 16.46], [-34.61, 17.31], [-36.0, 16.4],
];
export const STREAM_W = 0.5;

// ---- ถนนขุนลุมประพาส (OSM, the main street, route 108 south, 1095 north) through the town between the lake and the hill
export const MAIN: P[] = [
  [-4.9, -36.0], [-7.45, -32.89], [-9.04, -29.13], [-6.9, -17.8], [-4.83, -6.39], [-4.37, 0.16], [-5.66, 4.09], [-7.65, 7.04],
  [-6.94, 10.99], [-6.62, 16.27], [-7.51, 21.67], [-11.76, 28.24], [-14.9, 35.3],
];
/** the airport road from the main street round the runway's west end to the terminal (drawn: OSM has the apron, not a
 *  named street) */
export const AIRPORT_RD: P[] = [[-5.1, -8.0], [-3.8, -12.8], [4.2, -11.6]];

// ---- ท่าอากาศยานแม่ฮ่องสอน, runway 11/29 (OSM way 27460359), clipped at x 28 (it runs on 600 m off the tile's east edge)
export const RUNWAY: [P, P] = [[-1.66, -11.49], [28.0, -1.9]];
export const RUNWAY_W = 1.0;
export const TERMINAL: P = [6.0, -10.6];

// ---- the cover: the wild elephant at legend scale, walking out of the mist over the valley floor east of the lake
export const COVER_FROM: P = [13.0, -3.0];
export const COVER_AT: P = [7.5, 2.5];
export const COVER_S = 11;

// ---- the elephant camp (ราว 2374): the pen in the stream's gully east of the lake ("ตั้งคอกสอนช้างในร่องห้วย")
export const PEN: P = [14.5, 7.2];
export const PEN_R = 2.0;

// ---- the Shan families come down the valley from the north, past the founder's shrine, to the lake
export const CARAVAN: P[] = [[-3.0, -35.0], [-5.2, -26.0], [-5.6, -18.0], [-3.6, -11.0], [-1.0, -5.0], [3.0, -3.2], [6.0, -1.0]];

// ---- the switchbacks: route 1095 climbs the ridge north-east of the valley toward Pai (drawn: the real road leaves the
// tile north of town and climbs out of sight; its 1,864-curve legend is not a measured number, so no count is named)
export const RIDGE: P = [26.0, -30.0];
export const SWITCHBACK: P[] = [
  [10.0, -15.0], [15.0, -18.5], [19.0, -21.5], [26.0, -21.0], [20.5, -23.8], [27.0, -24.2], [21.5, -26.8], [27.6, -27.4],
  [22.6, -29.8], [28.0, -30.6], [25.0, -33.5],
];

// ---- ปอยส่างลอง: the novices in their finery ride on shoulders round the lake to the temples
export const SANGLONG: P[] = [[-3.2, -3.6], [-2.6, -2.2], [-2.8, 0.2], [-2.8, 2.0], [-1.9, 3.6], [0.0, 4.0], [1.6, 3.6]];

// ---- the payoff: จองพารา on the shore, the temples lit, the hill's chedis glowing; the hero comes back in the mist
export const PARA_SHORE: P[] = [[2.6, -1.6], [3.0, 0.4], [2.6, 1.8], [-2.6, -1.8], [-2.8, -0.2]];
// the callback: the cover's legend giant come back, standing in the mist at the town's south edge (its site keeps the
// houses off its meadow); the night ending's camera, from the lake's north-west shore, sees it beyond the lit temples
export const CALLBACK_AT: P = [3.2, 12.4];
export const CALLBACK_S = 3.0;
