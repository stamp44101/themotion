// Real positions (cloud's trace, docs/briefs/pathumthani.md §2): world units at 100 m/unit, +x east, +z south, origin
// ศาลากลางจังหวัดปทุมธานี (หลังเก่า) on the Chao Phraya's west bank in Bang Prok (14.0196557, 100.5342196, OSM node 891273702).
// Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The river, Khlong Rangsit and the roads are
// OSM centrelines (relation 227317 ways, way 29793288 + 89413959, the named primary roads), simplified to 25-40 m. Sam Khok
// (Wat Singh) is 3.9 km north, the mouth of Khlong Rangsit 6.2 km south at Ban Mai, Rangsit station 7.5 km east-south-east,
// all at true place. Thammasat's Rangsit campus (9.8 km NE) is off the tile: it stands at the north-east corner on its real
// bearing (geo.ts), with fields between it and the town.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -34, x1: 84, z0: -46, z1: 70};

// ---- the Chao Phraya (OSM relation 227317), ~260 m of water: in from the north past Sam Khok, south past the town,
// out at the south toward Nonthaburi
export const CHAO: P[] = [
  [-1.83, -51.91], [2.7, -48.92], [20.8, -34.61], [22.11, -31.71], [22.42, -28.23], [21.94, -24.6], [20.11, -21.96],
  [13.57, -16.93], [8.39, -10.21], [4.61, -6.74], [2.63, -4.03], [2.14, -1.77], [3.29, 5.2], [3.4, 9.49], [5.58, 16.53],
  [6.02, 21.3], [5.62, 22.75], [3.98, 25.26], [-5.09, 32.3], [-6.63, 34.94], [-8.11, 39.89], [-8.14, 44.66], [-5.83, 51.06],
  [-3.2, 55.3], [3.15, 63.7], [4.72, 66.92], [5.57, 70.62], [4.93, 73.82],
];
export const CHAO_W = 2.6;

// ---- Khlong Rangsit Prayurasakdi (OSM ways 29793288, 89413959), ~40 m: from the east bank at Ban Mai east-north-east past
// Rangsit and off the tile toward Nakhon Nayok. Not an engine river: it is dug in the canal beat (Landmarks.tsx), so the
// engine cannot know it; `sites` keep everything generated off it and its bridges are drawn with it.
export const KHLONG: P[] = [[3.3, 61.9], [4.58, 61.37], [10.55, 59.64], [23.25, 56.49], [51.67, 49.13], [68.23, 44.84], [86.0, 40.3]];
export const KHLONG_W = 0.42;
/** the lateral canals (คลองซอย) of the Rangsit field: drawn off the main canal north and south every ~1.6 km east of the
 *  river (the company's pattern; the numbered คลอง 1-14 lie east of the tile) */
export const LATERALS: number[] = [18, 26, 34, 42, 50, 58, 66];

// ---- the town (Bang Prok, today's เทศบาลเมืองปทุมธานี) on the west bank: the engine's `city` (no wall, no moat), kept a
// riverside strip back from the bank for the festival crowd
export const TOWN: P[] = [[-9, -9], [1.0, -9], [1.0, -6.2], [-1.2, -2.2], [-1.0, 3], [-0.6, 7], [-9, 7]];
export const OLD_HALL: P = [0, 0];
/** the town's river landing (ท่าน้ำ) in front of the old provincial hall */
export const TOWN_LANDING: P = [0.4, 1.2];

// ---- Sam Khok (สามโคก, "three mounds"): the Mon settlement 3.9 km north on the west bank, Wat Singh between the mounds
export const WAT_SINGH: P = [6.8, -38.4]; // วัดสิงห์, OSM way 225697159 (14.05417, 100.54048)
export const MOUNDS: [number, number, number][] = [
  [5.2, -41.2, 1.3],
  [8.6, -36.4, 1.2],
  [4.4, -35.2, 1.25],
];
export const KILNS: P[] = [[2.4, -42.4], [1.8, -38.2], [2.2, -33.4]];
/** Sam Khok's river landing on the west bank */
export const SK_LANDING: P = [10.1, -39.6];

// ---- the lotus: the cover's giant rises from a lotus pond (บึงบัว) on the west bank just south of the town; it comes back
// there in the payoff and is the clip's last close shot, lit at night
export const POND: P = [-1.2, 12.2];
export const POND_R = 3.0;
export const COVER_AT: P = POND;
/** the lotus's scale (its petals open to ~0.4 of it across) and its stem as a fraction of it */
export const COVER_H = 210;
export const COVER_STEM = 0.22;
/** the payoff lotus: the same flower at a size the close camera can hold */
export const CALLBACK_H = 24;
export const CALLBACK_STEM = 0.16;

// ---- the railway (the Northern Line, 2439) and Rangsit station; the SRT Red Line on its viaduct beside it (2564)
export const RAIL_X = 73.5;
export const STATION: P = [71.9, 32.2]; // สถานีรังสิต, OSM way 783249092 (13.99082, 100.60212): west of the track
export const VIADUCT_X = 75.0;
export const RED_STATION: P = [75.0, 32.2];
/** where the Northern Line crosses Khlong Rangsit */
export const RAIL_BRIDGE: P = [RAIL_X, 43.5];

// ---- Thammasat University, Rangsit campus (OSM way 174967796, real centroid 78.5, -58.7, off the tile): at the north-east
// corner on its bearing, east of the railway as it really is
export const TU = {x0: 76.0, x1: 83.0, z0: -45.0, z1: -36.0};
export const TU_C: P = [79.5, -40.5];

// ---- roads (OSM)
/** ถนนติวานนท์ from the Pathum Thani bridge (สะพานปทุมธานี 1) south-east down the east bank, over Khlong Rangsit */
export const TIWANON: P[] = [[-1.2, -10.6], [2.85, -9.15], [8.2, -3.6], [16.5, 4.9], [22.1, 16.4], [19.5, 27.3], [17.7, 51.2], [17.6, 56.7], [17.5, 71]];
/** ถนนรังสิต-ปทุมธานี east from Tiwanon to Rangsit, north of the canal */
export const R346: P[] = [[22.25, 16.56], [30.3, 15.15], [32.03, 15.55], [59.75, 38.7], [61.65, 38.99], [70.63, 37.45], [78.8, 36.2], [85, 35.4]];
/** ถนนปทุมธานี-สามโคก north up the west bank */
export const SAMKHOK_RD: P[] = [[-9.6, -9.0], [-9.7, -13.6], [-10.1, -31.5], [-11.1, -43.6], [-11.3, -47]];
/** ถนนปทุมธานี-ลาดหลุมแก้ว west from the town */
export const LATLUM: P[] = [[-9.46, 0.28], [-19.52, -1.65], [-21.67, -2.94], [-25.61, -4.01], [-29.2, -6.41], [-35, -9.3]];
/** ถนนปทุมสัมพันธ์ into the town to the old hall */
export const SAMPHAN: P[] = [[-9.46, 0.28], [-1.6, 1.6]];
/** where Tiwanon crosses the canal */
export const TIWANON_BRIDGE: P = [17.6, 56.6];
