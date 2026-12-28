// Real positions (cloud's map, docs/briefs/sakaeo_onep/README.md and its OSM pulls): world units at 100 m/unit, +x east, +z
// south, origin the twin ponds สระแก้ว–สระขวัญ (13.82021 N, 102.05561 E, OSM way 675369765) in สวนสาธารณะสระแก้วสระขวัญ, on
// the west side of the town. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The ponds, the station, the
// railway, Route 33, Route 3462, Route 317 and Khlong Phra Sathueng are at true scale and place. Two far places are pulled onto
// the east side on their real bearings from the ponds (geo.ts): Prasat Sdok Kok Thom (74 km E) and the Rong Kluea market at
// Khlong Luek (56 km ESE). The Pang Sida hills (the Dong Phaya Yen–Khao Yai forest, ~25 km N) stand along the north edge.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -34, x1: 50, z0: -40, z1: 40};

// ---- the twin ponds (OSM way 675369765: one water polygon with two lobes joined by a channel; each drawn on its own). Which
// lobe is Sa Kaeo and which Sa Khwan is not marked in OSM, so the callout names both.
export const POND_E: P[] = [[0.38, -0.95], [1.48, -0.99], [1.5, -0.7], [1.38, -0.45], [1.46, -0.15], [1.32, 0.42], [0.92, 0.74], [0.5, 0.54], [0.34, 0.3]];
export const POND_W: P[] = [[-1.98, 0.62], [-1.95, -1.0], [-0.62, -1.04], [-0.56, -0.1], [-0.9, 0.3], [-1.2, 0.56], [-1.5, 0.64]];
export const POND_E_C: P = [0.95, -0.2];
export const POND_W_C: P = [-1.3, -0.25];
/** สวนสาธารณะสระแก้วสระขวัญ (OSM way 675373156) */
export const PARK = {x0: -2.4, x1: 3.4, z0: -2.5, z1: 1.1};

// ---- คลองพระสะทึง (OSM ways 270411199, 270411180, 270411156, 270411196): from the south edge north-west round the town's west
// side, out at the west edge. ~30-50 m wide; simplified to ~60 m.
export const KLONG: P[] = [
  [17.0, 40.0], [16.4, 39.7], [13.2, 34.8], [10.4, 35.8], [8.4, 33.1], [5.8, 32.0], [6.7, 30.2], [9.4, 31.0], [8.9, 27.4],
  [6.9, 24.6], [8.8, 24.2], [9.9, 23.3], [8.4, 21.6], [5.3, 21.2], [1.4, 23.9], [0.0, 21.0], [-2.7, 21.0], [-0.6, 19.3],
  [0.3, 14.3], [1.7, 13.4], [-3.5, 10.1], [-0.9, 7.7], [-3.5, 7.7], [-8.7, 2.3], [-10.8, 2.7], [-11.8, -0.5], [-12.4, -3.6],
  [-12.3, -6.4], [-13.9, -7.6], [-17.4, -8.1], [-19.0, -12.0], [-19.6, -17.0], [-20.9, -17.4], [-22.9, -19.8], [-25.9, -20.9],
  [-29.9, -20.7], [-30.4, -23.6], [-34.0, -25.0],
];
export const KLONG_W = 0.5;

// ---- the Eastern Line (OSM way 753531111, 853928174, 1132407600): in at the north edge from Kabin Buri, south-east through
// Sa Kaeo station, out at the east edge toward Aranyaprathet. Opened Kabin Buri–Aranyaprathet 8 Nov 2469.
export const RAIL: P[] = [[-16.0, -40.0], [21.0, -8.05], [36.0, 4.9], [48.9, 9.3], [50.0, 9.7]];
/** สถานีสระแก้ว (OSM node 3435041090) */
export const STATION: P = [21.1, -7.8];
/** the platform side: the station building stands south-west of the track */
export const STATION_HOUSE: P = [20.6, -7.4];

// ---- roads (OSM, simplified to ~80 m)
/** ถนนสุวรรณศร (33): the bypass from Kabin Buri past the town to Aranyaprathet */
export const R33: P[] = [[-31.6, -40.0], [-27.9, -38.1], [-17.7, -27.4], [1.6, -13.0], [15.0, 2.3], [29.3, 14.2], [42.1, 20.6], [50.0, 20.9]];
/** the old line of ถนนสุวรรณศร into the town from the north-west (OSM way 1593588254) */
export const R33_OLD: P[] = [[-9.5, -21.0], [7.5, -6.6]];
/** ถนนสระแก้ว–แซร์ออ (3462): north from the station to the Pang Sida hills */
export const R3462: P[] = [[19.1, -10.0], [22.7, -11.5], [26.4, -19.8], [28.9, -36.9], [29.7, -40.0]];
/** ถนนจันทบุรี–สระแก้ว (317): south */
export const R317: P[] = [[35.5, 17.7], [33.3, 27.3], [35.4, 36.5], [36.3, 40.0]];
/** ถนนเทศบาล 17: the station road into the town */
export const RTOWN: P[] = [[18.7, -9.4], [14.9, -1.2], [13.7, 0.5]];

// ---- the town of Sa Kaeo (the engine's `city`, no wall): between the ponds, the station and Route 33
export const OLD_TOWN: P[] = [[4.0, -3.0], [9.0, -7.0], [14.0, -11.0], [18.0, -11.5], [24.0, -6.5], [26.0, -1.0], [22.0, 4.0], [17.0, 8.0], [10.0, 8.5], [5.0, 4.0]];
/** วัดสระแก้ว (OSM node 6799801357) */
export const WAT: P = [12.1, 1.8];
/** ที่ว่าการอำเภอเมืองสระแก้ว (OSM node 6799810292): the square where the province is proclaimed is drawn beside it. The
 *  provincial hall itself stands ~5 km further east, off the tile, near the city pillar (OSM node 6884909393). */
export const DISTRICT: P = [15.9, 4.6];
export const SQUARE: P = [17.0, 7.4];

// ---- the cover: a war elephant at legend scale (12x: its body ~41 units long, half the tile) drinking from the east pond. It
// stands north-west of the ponds at three-quarters to the camera, facing south-east, so its trunk (~2.1 of its own units
// ahead) reaches the water. The callback stands on the same spot; the ground under it is kept open (index.ts).
export const COVER_S = 12;
export const COVER_ROT = 0.7;
const REACH = 2.1 * COVER_S;
export const COVER_AT: P = [1.0 - REACH * Math.sin(COVER_ROT), -0.95 - REACH * Math.cos(COVER_ROT)];
/** it walks in along its heading from the north-west */
export const COVER_FROM: P = [COVER_AT[0] - 9 * Math.sin(COVER_ROT), COVER_AT[1] - 9 * Math.cos(COVER_ROT)];

// ---- the Khmer era: Prasat Sdok Kok Thom (far place, OSM way 461264826, 13.84353 N 102.73734 E: 74 km E). Drawn 4x its real
// size (outer laterite wall 126 x 120 m -> 5.0 x 4.8 units) at the east edge on its bearing (drawn 94 deg, real 88). Both far
// places are pulled in along their real bearings so that the market still lies south-west of the sanctuary (real 226 deg).
export const PRASAT: P = [47.0, -3.0];
export const PRASAT_S = 4;
/** the baray: really ~200 m east of the east gopura; the tile ends there, so it is drawn north of the sanctuary (brief) */
export const BARAY: P[] = [[45.2, -10.8], [48.8, -10.8], [48.8, -7.2], [45.2, -7.2]];

// ---- the army (ราว 2323): the column comes down the old road line from the north-west, halts at the ponds, and goes on east
export const ARMY_IN: P[] = [[-13.0, -25.0], [-6.0, -15.0], [-1.2, -4.0]];
export const ARMY_OUT: P[] = [[3.2, -3.0], [10.0, -9.0], [20.0, -12.5]];
export const CAMP: P = [-3.6, -4.2];

// ---- the village: ox carts come in from the south-east along the cart track to the ponds
export const CART_TRACK: P[] = [[15.0, 6.6], [10.0, 4.0], [6.0, 2.4], [3.4, 1.4]];

// ---- the province (1 Dec 2536): the flag on the square by the district office

// ---- Rong Kluea market at Khlong Luek (far place, OSM way 650378553, 13.66767 N 102.55036 E: 56 km ESE). Drawn between the
// railway and Route 33 (both really end there, at Aranyaprathet and Khlong Luek) on its real bearing (108 deg); the border gate
// east of it, Cambodia beyond.
export const MARKET: P = [40.0, 13.0];
export const GATE: P = [45.6, 13.0];

// ---- the Pang Sida hills (Dong Phaya Yen–Khao Yai forest complex, UNESCO 2548) along the north edge
export const PANG_SIDA: P = [12.0, -38.5];
