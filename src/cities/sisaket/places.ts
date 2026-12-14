// Real positions (cloud's map, docs/briefs/sisaket_onep/README.md and its geojson): world units at 100 m/unit, +x east,
// +z south, origin the city pillar (ศาลหลักเมือง จังหวัดศรีสะเกษ, 15.11904, 104.32323, OSM node 5428300948). Pure data so
// actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The town in the loop of ห้วยสำราญ, the railway, the reservoir,
// the park and the bypass are at true scale. Two far places are drawn at the tile's edge on their real bearings:
// ปราสาทสระกำแพงใหญ่ (21 km W, bearing 265) at the west edge, วัดล้านขวด (56 km S, bearing 169) at the south edge.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -60, x1: 60, z0: -46, z1: 66};

/** point in polygon (even-odd) */
export const inPoly = (pts: P[], x: number, z: number) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};

// ---- ห้วยสำราญ (OSM ways 37339080, 1296441319/20/27/28, 759665898/9): up from the south-west, past the west edge of the
// town, north, then east 1.6 km north of the pillar and on north-east toward the Mun. A centreline simplified to ~0.6 units,
// clipped to the tile.
export const SAMRAN: P[] = [
  [-59.8, 13.8], [-58.4, 13.0], [-55.7, 17.5], [-54.4, 18.0], [-53.5, 21.0], [-51.8, 22.1], [-49.9, 21.0], [-49.9, 18.6],
  [-49.1, 18.1], [-44.5, 18.0], [-41.3, 20.9], [-39.0, 21.3], [-36.6, 17.8], [-32.8, 16.0], [-30.5, 6.3], [-29.5, 6.8],
  [-28.5, 10.8], [-25.3, 10.1], [-18.0, 11.6], [-17.7, 7.4], [-21.7, 8.8], [-20.8, 6.1], [-22.7, 3.7], [-22.3, 2.3],
  [-17.1, 2.7], [-13.8, 1.7], [-13.9, 3.0], [-16.8, 4.0], [-17.0, 5.5], [-13.7, 5.5], [-12.2, 6.9], [-10.4, 4.4], [-6.1, 5.7],
  [-4.9, 0.7], [-6.7, -4.4], [-10.0, -8.9], [-13.2, -10.7], [-15.1, -13.8], [-14.2, -15.4], [-12.5, -16.2], [1.1, -16.5],
  [10.0, -11.9], [14.1, -15.4], [14.3, -17.8], [16.9, -17.5], [19.3, -15.3], [19.6, -11.8], [21.9, -14.6], [25.8, -11.6],
  [26.8, -9.1], [28.7, -7.8], [27.3, -5.3], [28.3, -4.2], [31.7, -4.3], [34.5, -3.0], [40.5, -9.4], [41.9, -9.7], [42.5, -7.5],
  [40.2, -5.2], [41.1, -3.0], [45.7, 1.2], [48.7, 1.7], [50.5, -2.1], [55.9, -7.2], [57.2, -13.2], [59.6, -17.5],
];
export const SAMRAN_W = 0.4;

/** อ่างเก็บน้ำห้วยน้ำคำ (OSM rel 7101972): one flat shape with its island park as a hole; it fills in the grow beat */
export const RESERVOIR: P[] = [[7.5, 30.6], [9.9, 27.9], [10.6, 24.4], [7.9, 19.9], [5.9, 19.8], [2.7, 28.6], [1.3, 30.1], [1.0, 31.2], [3.6, 33.2], [4.9, 33.2]];
export const RES_ISLAND: P[] = [[3.4, 32.3], [2.6, 31.9], [2.5, 31.0], [5.5, 28.8], [7.2, 25.9], [8.3, 26.0], [8.6, 28.0], [5.2, 31.9]];
export const inReservoir = (x: number, z: number) => inPoly(RESERVOIR, x, z) && !inPoly(RES_ISLAND, x, z);

// ---- the town (OSM pins)
export const PILLAR: P = [0, 0];
/** the hall on ห้วยสำราญ of 2328, where เมืองขุขันธ์'s hall moved in 2449-2450 (today's provincial hall) */
export const HALL: P = [-1.8, -1.5];
/** the station (OSM node 9218290523), drawn 1.4 units north of the line, on the town side (the line drawn straight at z 3.3) */
export const RAIL_Z = 3.3;
export const STATION: P = [4.4, 1.9];
/** วัดมหาพุทธาราม (วัดพระโต) */
export const WAT_PHRA_TO: P = [5.7, 1.1];
/** บ้านเจียงอี, where the sick elephants were kept by a pond */
export const CHIANG_I: P = [10.1, 12.4];
/** the old town in the stream's loop (imagery; not a legal boundary): the houses fill it */
export const OLD_TOWN: P[] = [[-4.0, -7.0], [4.5, -7.5], [8.5, -3.0], [8.5, 5.0], [2.0, 5.5], [-3.8, 4.2]];
/** the market by the hall (the four peoples) */
export const MARKET: P = [1.6, -3.0];

/** สวนสมเด็จพระศรีนครินทร์ (OSM way 558784330), simplified */
export const PARK: P[] = [[-23.2, 14.7], [-18.6, 14.9], [-17.2, 16.0], [-16.0, 18.3], [-13.3, 21.8], [-17.1, 20.8], [-21.2, 21.1], [-23.2, 20.8]];
export const PARK_C: P = [-19.4, 18.2];

// ---- roads (OSM)
/** ถนนอุบล (ทล.226) east out of the town */
export const UBON_RD: P[] = [[7.1, 5.2], [19.3, 5.5], [28.9, 8.1], [52.3, 12.6], [60.0, 14.0]];
/** ทล.226 west (to อุทุมพรพิสัย, the way to สระกำแพง) */
export const WEST_RD: P[] = [[-60.0, -19.1], [-56.5, -16.2], [-44.3, -8.8], [-15.9, -3.1], [-5.5, 1.1], [-1.0, 1.4], [0.6, 1.5], [1.1, 5.0], [7.1, 5.2]];
/** ถนนขุขันธ์ (ทล.221) south */
export const KHUKHAN_RD: P[] = [[7.1, 5.2], [6.9, 16.2], [12.4, 24.6], [21.0, 36.1], [23.0, 46.6], [25.3, 66.0]];
/** the bypass (ทล.294), round the south and west */
export const BYPASS: P[] = [
  [22.0, 6.4], [16.9, 15.3], [15.0, 22.8], [13.6, 25.0], [11.6, 29.6], [6.0, 35.6], [-3.3, 36.9], [-14.2, 31.0], [-20.7, 28.1],
  [-36.6, 19.2], [-38.5, 18.0], [-41.9, 8.4], [-42.2, -8.1],
];

// ---- far places, drawn at the tile's edge on their real bearings
/** ปราสาทสระกำแพงใหญ่ and บ้านโนนสามขาสระกำแพง (real 21.1 km W, bearing 265) */
export const SA_KAMPHAENG: P = [-51.0, 4.6];
/** วัดป่ามหาเจดีย์แก้ว (วัดล้านขวด), ขุนหาญ (real 56.3 km S, bearing 169) */
export const LAN_KHUAT: P = [10.5, 57.5];

// ---- the cover: the bottle temple at legend scale on the open ground south of the town; it folds away after the cover
export const HERO_AT: P = [-2.0, 20.0];
export const HERO_S = 62; // the hall's length in units (5.6 km: legend scale)
export const HERO_YAW = 0.5;
