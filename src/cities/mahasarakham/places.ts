// Real positions (cloud's map: OSM API tiles + Nominatim, docs/briefs/mahasarakham_research.md): world units at 100 m/unit,
// +x east, +z south, origin the city pillar shrine (ศาลหลักเมืองมหาสารคาม, 16.18919, 103.29759, OSM way 1437131664) on
// ถนนนครสวรรค์. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The town, the Chi (OSM way
// 435094294), แก่งเลิงจาน (way 448358524), the two campuses and the roads are OSM run through that transform and simplified
// to ~60-120 m. One far place: Na Dun (Phra That Na Dun and the Dvaravati town of Champa Si, 54.6 km at 188 deg), drawn at
// the tile's south edge on its bearing. Maha Sarakham was never walled: no wall, no moat round the town.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -46, x1: 38, z0: -52, z1: 44};

/** the pillar shrine, drawn 120 m north-east of the pin so ถนนนครสวรรค์ passes clear of it */
export const PILLAR: P = [0.9, -1.3];

// ---- the Chi (แม่น้ำชี): west to east 3-5 km north of the town, meanders kept, ~90 m of water
export const CHI_W = 0.9;
export const CHI: P[] = [
  [-46.6, -30.6], [-42.2, -26.6], [-40.0, -26.0], [-37.3, -32.5], [-32.1, -33.3], [-33.3, -37.2], [-31.3, -41.6],
  [-35.6, -45.1], [-31.5, -47.8], [-24.5, -47.7], [-21.1, -46.4], [-20.3, -38.5], [-23.9, -35.7], [-22.7, -32.7],
  [-19.9, -31.1], [-9.3, -33.2], [-5.4, -38.4], [0.1, -39.2], [2.6, -41.8], [4.6, -40.6], [4.4, -36.4], [6.0, -33.2],
  [8.5, -31.6], [15.4, -32.0], [22.4, -26.1], [25.7, -32.8], [18.4, -33.6], [13.2, -40.3], [13.6, -41.9], [18.9, -45.5],
  [28.0, -42.0], [38.6, -38.2],
];

// ---- แก่งเลิงจาน: the reservoir and wetland 2.3-4 km WSW of the pillar (its inlets smoothed)
export const KLC: P[] = [
  [-33.5, 4.0], [-29.4, 4.1], [-23.0, 11.0], [-27.0, 14.5], [-29.0, 18.5], [-30.0, 22.0], [-29.5, 26.0], [-25.0, 24.5],
  [-27.8, 28.5], [-24.0, 34.5], [-29.0, 32.6], [-34.5, 33.4], [-37.6, 31.6], [-35.6, 28.5], [-36.8, 23.6], [-40.6, 21.0],
  [-37.5, 18.5], [-36.8, 13.5], [-35.6, 10.0], [-34.4, 6.4],
];
/** circles that cover แก่งเลิงจาน, for the clearings, the sites and the keep-outs */
export const KLC_DISCS: [number, number, number][] = [
  [-32.0, 7.5, 3.6], [-28.0, 11.5, 3.4], [-32.4, 13.5, 4.0], [-33.0, 19.0, 3.6], [-37.8, 20.6, 2.6], [-32.8, 24.0, 3.6],
  [-32.0, 29.0, 3.8], [-27.4, 31.8, 2.8], [-26.6, 25.6, 2.0], [-25.6, 11.8, 2.0], [-35.8, 31.0, 2.2],
];

// ---- the kut north-west of the old town (OSM water 546687019, a narrow wetland on the stream to the Chi)
export const KUT: P[] = [[-2.4, -13.8], [-4.2, -14.9], [-7.5, -16.4], [-10.8, -17.6], [-11.3, -16.7], [-7.7, -15.0], [-4.4, -13.2]];

// ---- the town round the pillar (the engine's city, no wall): between the kut and Wat Mahachai, along ถนนนครสวรรค์
export const TOWN: P[] = [[-8.0, -8.5], [-2.0, -8.0], [4.0, -4.0], [10.5, 1.5], [12.5, 7.5], [8.0, 10.5], [2.0, 9.0], [-3.5, 4.5], [-8.5, -1.5]];
/** วัดมหาชัย (OSM way 1442160666) */
export const WAT_MAHACHAI: P = [10.0, 4.6];
/** the clock tower roundabout on ถนนนครสวรรค์ (OSM way 94086895) */
export const CLOCK: P = [5.6, 4.5];

// ---- the campuses
/** วิทยาลัยครูมหาสารคาม (2505), now the Rajabhat (OSM relation 20049689), south of ถนนนครสวรรค์ */
export const RAJABHAT: P = [-25.8, -9.2];
/** วิทยาลัยวิชาการศึกษา (2511) -> มศว -> มหาวิทยาลัยมหาสารคาม (2537), the old campus (OSM relation 20049386), drawn 160 m
 *  west of its pin so ถนนถีนานนท์ passes clear of its blocks */
export const MSU: P = [-17.0, -19.6];

// ---- roads (OSM, simplified); no build years were found (research): drawn from the 1930s
/** ถนนนครสวรรค์: in from the west as 208, through the town past the pillar and the clock tower, out east as 23 (แจ้งสนิท) */
export const MAIN: P[] = [
  [-46.0, -11.4], [-38.7, -12.1], [-35.1, -13.4], [-17.5, -14.0], [-11.4, -9.0], [-3.8, -2.9], [1.3, 1.2], [5.6, 4.5],
  [15.9, 11.9], [27.0, 18.6], [38.0, 25.6],
];
/** ถนนถีนานนท์ (213) north to Kalasin, over the Chi once (its meander west of the road is left to the river) */
export const R213: P[] = [[-3.8, -2.9], [-4.95, -10.6], [-11.3, -17.4], [-17.0, -24.5], [-17.2, -36.0], [-17.6, -52.0]];
/** where ถนนถีนานนท์ crosses the Chi: distance along CHI from its first point */
export const CHI_BRIDGE_AT = 72.32;
/** ถนนผดุงวิถี and ถนนค้อใหญ่ south-west, out as 23 to Borabue */
export const R23SW: P[] = [[5.6, 4.5], [3.0, 7.9], [-4.5, 19.0], [-9.2, 23.4], [-14.0, 27.5], [-24.8, 35.7], [-35.6, 44.0]];
/** ถนนสารคาม-วาปีปทุม (2040) south toward Na Dun */
export const R2040: P[] = [[15.9, 11.9], [10.1, 25.7], [6.7, 35.6], [7.6, 39.2], [8.4, 44.0]];

// ---- the cover: the bronze reliquary at legend scale, rising out of the plain in the middle of the tile
export const COVER_AT: P = [0.0, 2.0];
export const COVER_S = 18;

// ---- Na Dun (far place, 54.6 km at 188 deg): the Dvaravati moat of Champa Si and Phra That Na Dun east of it
export const CHAMPA: P = [-10.4, 35.5];
export const CHAMPA_RX = 3.4;
export const CHAMPA_RZ = 2.7;
export const MOAT_W = 0.45;
export const CHAMPA_MOAT: P[] = Array.from({length: 28}, (_, i) => {
  const a = (i / 28) * Math.PI * 2;
  return [Math.round((CHAMPA[0] + Math.cos(a) * CHAMPA_RX) * 100) / 100, Math.round((CHAMPA[1] + Math.sin(a) * CHAMPA_RZ) * 100) / 100] as P;
});
/** the brick stupa at the middle of Champa Si, where the reliquary was found in 2522 */
export const STUPA: P = CHAMPA;
/** พระบรมธาตุนาดูน (2530), in the park east of the old town */
export const NADUN: P = [-2.2, 35.5];
export const THAT_S = 1.35;

// ---- the settlers' track from Roi Et (east) to the town site
export const SETTLE_LANE: P[] = [[38.0, 15.0], [30.0, 12.6], [22.0, 9.0], [14.0, 5.0], [8.0, 2.2], [3.4, 0.6]];
/** the trainee teachers walk out along ถนนนครสวรรค์ to the new college */
export const TEACH_LANE: P[] = [[-11.4, -9.0], [-17.5, -14.0], [-24.0, -13.8]];
