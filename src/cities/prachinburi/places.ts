// Real positions (cloud's map, docs/briefs/prachinburi_onep/README.md and its OSM pull): world units at 100 m/unit, +x east,
// +z south, origin ศาลพระหลักเมืองปราจีนบุรี (14.05259, 101.37082, OSM node 6183136402) on the north bank of the แม่น้ำ
// ปราจีนบุรี. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The town, the river, the railway and the
// roads are at true scale and place (the railway straightened onto one line, ≤ 8 units off at the tile's ends). Two far
// places, each on its real bearing from the old town hall: เมืองโบราณศรีมโหสถ (18 km SSE) at the south edge, and the forest
// of ดงพญาเย็น–เขาใหญ่ (30+ km NNE) as hills along the north edge.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -40, x1: 44, z0: -44, z1: 46};

// ---- แม่น้ำปราจีนบุรี (OSM ways 738260932 + 739092274, simplified to ~50 m): ~120 m of water. In from the east edge, west
// past the town along its north side, then south-west down the west edge and out at the south-west corner.
export const RIVER_W = 1.4;
export const RIVER: P[] = [
  [44.0, 15.0], [41.0, 13.8], [39.1, 12.2], [36.8, 6.1], [32.5, 1.4], [30.8, -2.9], [29.5, -4.2], [28.1, -4.3], [23.9, -1.9],
  [-3.7, 1.2], [-7.4, 0.5], [-19.1, -6.0], [-21.9, -6.3], [-25.5, -5.0], [-29.8, -1.8], [-36.2, 0.4], [-37.5, 1.9], [-37.0, 10.1],
  [-38.2, 16.4], [-37.6, 19.1], [-33.0, 26.3], [-31.8, 29.8], [-32.5, 33.3], [-37.4, 42.9], [-38.2, 45.6],
];

// ---- the town on the south bank (the engine's `city`, no wall): between the river and ปจ.2033, around the old town hall
export const OLD_TOWN: P[] = [
  [-11.0, 1.0], [-4.0, 2.6], [4.0, 2.0], [14.0, 0.8], [20.0, 0.8], [21.0, 6.0], [16.0, 11.0], [6.0, 12.5], [-4.0, 11.0], [-10.0, 7.0],
];
/** ศาลากลางจังหวัดหลังเก่า (OSM way 660412676): the bearing centre for the far places */
export const TOWN_HALL: P = [1.8, 5.4];
/** ศาลพระหลักเมือง (the origin, on the north bank by the water) */
export const PILLAR: P = [0, 0];
/** ตึกเจ้าพระยาอภัยภูเบศร (OSM way 242744876, 14.05423, 101.39484): drawn ~400 m south of its real spot (the mansion
 *  stands in a park back from the bank; the one-width river would otherwise reach its steps) */
export const ABHAI: P = [25.9, 2.2];
/** the hospital's herb garden south of the mansion (the payoff of the herb beat) */
export const HERB_GARDEN: P = [26.6, 5.6];
/** สถานีรถไฟปราจีนบุรี (OSM node 12161630661, 14.07086, 101.3737): drawn 400 m south-east of the node so it
 *  stands beside the track and clear of ถนนราษฎรดำริ */
export const STATION: P = [6.4, -17.9];
/** the railway (OSM, the Eastern Line from Chachoengsao to Kabin Buri): one straight line through the station */
export const RAIL_Z = -20.4;

// ---- roads (OSM, simplified to ~60 m). Streets along the bank are drawn ~80 m inland so cars never ride the water.
/** ถนนสุวินทวงศ์ (319): in from the north-west, over the river west of the town, south-east to the tile edge; its last
 *  leg runs down the east side of the far site of Si Mahosot drawn at the south edge, clear of the old city and the Bodhi
 *  tree west of it */
export const R319: P[] = [
  [-31.9, -44.0], [-27.3, -38.9], [-18.1, -29.0], [-17.7, -26.1], [-19.0, -19.0], [-17.3, -14.8], [-13.4, -8.3], [-14.1, -4.4],
  [-15.9, 0.8], [-15.6, 2.6], [-0.9, 19.8], [1.6, 29.1], [12.6, 29.0], [14.6, 35.0], [16.5, 46.0],
];
/** ถนนราษฎรดำริ: north from the pillar to the station */
export const R_STATION: P[] = [[1.7, -1.2], [2.2, -14.9], [1.8, -19.6]];
/** ทางหลวง 320 (ถนนปราจีนธานี) north from the station toward the hills */
export const R320: P[] = [[1.6, -21.2], [-1.4, -25.2], [-3.4, -28.6], [-2.6, -32.0], [0.6, -35.1], [0.3, -37.7], [-0.4, -44.0]];
/** ถนนปราจีนอนุสรณ์ along the south bank (drawn ~90 m inland of the OSM line) */
export const R_ANUSORN: P[] = [[-14.6, -1.5], [-6.0, 2.6], [1.7, 2.8], [8.0, 2.3], [20.3, 0.9], [27.0, -0.9], [28.4, -1.4]];
/** ถนนปราจีนตคาม along the north bank, east of the pillar (drawn inland where the bank bends) */
export const R_PRACHANTAKHAM: P[] = [[1.9, -3.4], [4.5, -3.4], [16.4, -4.6], [19.3, -5.0], [26.0, -6.4], [28.6, -6.8]];
/** ทางหลวง 3079 down the south bank to the east */
export const R3079: P[] = [[28.4, -1.4], [33.6, 6.2], [37.4, 14.6], [42.0, 18.2], [44.0, 19.6]];
/** ปจ.2033: from the riverside south-west through the town */
export const R2033: P[] = [[17.5, 1.0], [17.4, 4.9], [8.5, 10.3], [2.7, 13.6], [-2.7, 17.8]];
/** ทางหลวง 3481 down the east bank of the river's western reach */
export const R3481: P[] = [[-15.1, -1.9], [-20.7, -4.0], [-33.0, 1.2], [-34.7, 3.6], [-35.9, 14.0], [-35.2, 16.8], [-30.6, 26.8], [-30.2, 31.5], [-30.7, 35.6], [-32.2, 38.0], [-34.6, 43.4]];
/** ถนนเลี่ยงเมือง (ปจ.5050), the bypass east of the town (recent) */
export const BYPASS: P[] = [[44.0, 17.2], [34.6, 31.6], [25.1, 46.0]];

// ---- far place 1: เมืองโบราณศรีมโหสถ (OSM archaeological nodes around 13.890, 101.410; 18 km SSE, drawn at the south
// edge on its bearing: 13.7° E of S real, 12.5° drawn). The real enclosure is a rounded rectangle 700 × 1,550 m with an earth
// rampart and moat (th.wikipedia แหล่งโบราณคดีเมืองศรีมโหสถ); it is drawn at half size, long axis north-south.
export const MOAT_C: P = [8.0, 34.4];
export const MOAT_HX = 1.9;
export const MOAT_HZ = 3.6;
export const MOAT_W = 0.45;
/** the moat ring: a rounded rectangle just outside the rampart, no repeated or collinear points */
export const MOAT: P[] = (() => {
  const out: P[] = [];
  const r = 0.9;
  const cx = MOAT_HX + 0.3 - r;
  const cz = MOAT_HZ + 0.3 - r;
  const corners: [number, number, number][] = [[cx, cz, 0], [-cx, cz, 90], [-cx, -cz, 180], [cx, -cz, 270]];
  for (const [ox, oz, a0] of corners)
    for (const da of [0, 45, 90]) {
      const a = ((a0 + da) * Math.PI) / 180;
      out.push([+(MOAT_C[0] + ox + r * Math.cos(a)).toFixed(3), +(MOAT_C[1] + oz + r * Math.sin(a)).toFixed(3)]);
    }
  return out;
})();
/** สระแก้ว, the sacred pond with carved edges, inside the enclosure (OSM node 14430156693) */
export const SA_KAEO: P = [MOAT_C[0] + 0.5, MOAT_C[1] - 0.6];
/** สระมรกต (OSM node 14430156694, 2.9 km SSE of Sa Kaeo; drawn 0.85 of the way, on its bearing): the pond and the
 *  laterite chapel of the Khmer healing hall (อโรคยศาล) north of it */
export const SA_MORAKOT: P = [11.6, 41.6];
export const MORAKOT_HX = 1.1;
export const MORAKOT_HZ = 0.75;
export const CHAPEL: P = [11.6, 39.8];
/** the ancient Bodhi tree (ต้นศรีมหาโพธิ์, วัดต้นโพธิ์ศรีมหาโพธิ, ต.โคกปีบ; no coordinate found): west of the enclosure */
export const TREE: P = [3.4, 35.0];

// ---- the cover: the Bodhi tree at legend scale over the south edge (its crown spans most of the tile's width)
export const COVER_S = 38;

// ---- the move to the river (Ayutthaya, เมืองบางคาง): families walk north from Si Mahosot to the south bank
export const MOVE_ROUTE: P[] = [[7.6, 30.0], [6.4, 26.0], [4.4, 22.0], [2.2, 17.0], [0.4, 12.0], [-1.0, 7.4], [-1.6, 4.4]];
/** where the first river houses go up, on the bank by the landing */
export const LANDING: P = [-1.6, 3.6];

// ---- the Khmer procession: from the enclosure's south gate down to the healing hall at Sa Morakot
export const PILGRIM_ROUTE: P[] = [[8.0, 38.2], [8.8, 39.0], [9.8, 39.3], [10.8, 39.6], [11.0, 40.4]];

// ---- far place 2: the forest of ดงพญาเย็น–เขาใหญ่ along the north edge (Khao Yai NP centroid 26.6° E of N from the town
// hall, drawn ~26°). The elephants come out of it on the forest edge.
export const FOREST_EDGE: P[] = [[4.0, -33.0], [12.0, -34.5], [20.0, -35.0], [28.0, -34.0], [36.0, -33.0]];
export const HILLS: [number, number, number, number][] = [
  [10, -42.5, 3.4, 4.5],
  [19, -42, 5.2, 5.2],
  [28, -42.5, 4.4, 4.6],
  [37, -42, 3.6, 4.2],
];
