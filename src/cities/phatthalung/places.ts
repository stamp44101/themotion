// Real positions (cloud's map, docs/briefs/phatthalung_onep/README.md and its OSM pulls): world units at 150 m/unit, +x east,
// +z south, origin ศาลากลางจังหวัดพัทลุง (7.61661, 100.07291, OSM way 1310828461) in today's town at ตำบลคูหาสวรรค์.
// Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. The three town sites (เขาชัยบุรี 7 km north,
// ลำปำ 8 km east on the lake shore, คูหาสวรรค์ today), เขาอกทะลุ, the railway and the lake shore are at true place
// (scale noted where drawn larger). Two far places sit at the tile's north edge on their bearings (geo.ts): the Nine
// Armies' stand at คลองท่าเสม็ด (~40 km NNW) and ทะเลน้อย with the 80th-birthday bridge (~19 km NNE).
// Conversion: 110.32 km per degree of longitude, 110.6 km per degree of latitude, 150 m per unit.
export type P = [number, number];
export const M_PER_UNIT = 150;

export const TILE = {x0: -30, x1: 75, z0: -64, z1: 24};

// ---- ทะเลหลวง (Songkhla lake, OSM relation 1116383): its west shore runs almost due north past ลำปำ (x 58-62). The
// engine draws one width, so the lake is a 12-unit band whose west edge is the real shore and whose east edge is the
// tile's (x 75): the real shore wanders 58.6-64.6, the drawn one 61-63 (within ~450 m). It carries the generic boats.
export const LAKE_W = 12;
export const LAKE: P[] = [
  [67.6, -64.0], [67.0, -48.0], [67.2, -36.0], [67.4, -24.0], [68.0, -14.0], [68.4, -7.0], [68.0, 0.0], [68.4, 8.0],
  [69.0, 16.0], [69.0, 24.0],
];
/** the lake is drawn as two bands: the generic boats keep to the southern one (rivers[0]) and never pass under the
 *  80th-birthday bridge at z -57; the northern one (rivers[1]) runs from the tile edge past the bridge */
export const LAKE_SPLIT = -38;
export const LAKE_S: P[] = [[67.0, LAKE_SPLIT], ...LAKE.filter(([, z]) => z > LAKE_SPLIT)];
export const LAKE_N: P[] = [...LAKE.filter(([, z]) => z < LAKE_SPLIT), [67.0, LAKE_SPLIT + 1.5]];
/** the shore line itself (the lake band's west edge), for checks and the shore props */
export const SHORE_X = (z: number) => {
  for (let i = 1; i < LAKE.length; i++) {
    const [ax, az] = LAKE[i - 1];
    const [bx, bz] = LAKE[i];
    if (z <= bz) return ax + ((bx - ax) * (z - az)) / (bz - az) - LAKE_W / 2;
  }
  return LAKE[LAKE.length - 1][0] - LAKE_W / 2;
};

/** คลองลำปำ (OSM way 777818509 and its mouth, ways 27167223-4): from the paddies east of the town to the lake at บ้านลำปำ */
export const KHLONG_LAMPAM: P[] = [[24.0, -8.4], [32.0, -10.2], [40.0, -10.6], [46.0, -7.4], [51.0, -2.4], [56.0, -0.2], [62.0, 1.2]];
export const KHLONG_W = 0.9;

// ---- the town sites
/** เมืองเก่าชัยบุรี (วนอุทยานเมืองเก่าชัยบุรี, OSM way 888242242 / node 1583925218): the Ayutthaya-era town in its ring of hills */
export const CHAIBURI: P = [-10.6, -45.0];
/** the star fort (ป้อมปืนรูปดาว at วัดเขาเมือง, OSM node 14380208183 ~ the temple) on the town's north side */
export const STAR_FORT: P = [-8.6, -48.4];
/** บ้านลำปำ (OSM node 9521823826), the shore town of the early Bangkok era */
export const LAMPAM: P = [56.0, -4.6];
/** วัดวัง (OSM node 1643214066) */
export const WAT_WANG: P = [50.6, -4.8];
/** วังเจ้าเมืองพัทลุง (OSM node 14377459583): the old and new palaces side by side, backing onto คลองลำปำ */
export const WANG: P = [53.8, -4.4];
/** the landing at the canal's mouth where the trade boats tie up */
export const LAMPAM_LANDING: P = [59.2, 0.4];
/** today's town at คูหาสวรรค์ (the engine's `city`, no wall): between the small hills of วัดคูหาสวรรค์ and the city pillar */
export const TOWN: P[] = [
  [-8.0, -3.0], [-2.6, -4.2], [3.6, -4.4], [6.4, -2.0], [6.6, 3.6], [3.4, 8.6], [-2.6, 12.0], [-8.4, 11.0], [-10.6, 5.0],
];
/** วัดคูหาสวรรค์ (OSM node 1643213557) under its small hill */
export const WAT_KHUHA: P = [5.0, -2.6];
/** ศาลหลักเมืองพัทลุง (OSM node 14377459566) */
export const PILLAR: P = [-9.2, 12.4];

// ---- เขาอกทะลุ (OSM peaks 1641043404 / 12066990087): a limestone ridge ~2 km long, its long axis NNW, the hole ~10 m
// across near the top. Drawn at true place and length, 3.4x its height so the hole reads.
export const OK_THALU: P = [12.4, -9.2];
/** the ridge's long axis (radians from +z toward +x): NNW-SSE */
export const OK_THALU_ROT = -0.36;
export const OK_THALU_H = 5.6;
/** the hole: its centre height and its axis (ENE-WSW, across the ridge) */
export const HOLE_Y = 6.1;
/** the ridge is drawn 1.6x taller and 1.25x wider than its blobs' unit sizes (Landmarks.tsx) */
export const OK_THALU_SY = 1.6;
export const OK_THALU_TOP = 9.0;
/** half the ridge's length along its axis (~1.35 km whole) and its half-width */
export const OK_THALU_L = 4.5;
export const OK_THALU_W = 1.5;

// ---- the railway (OSM ทางรถไฟสายใต้): ~N-S past the town's east side. The engine's rail is straight: drawn at x 8.2 (the
// real line runs 4.6-15 over the tile, through พัทลุง station at 9.4, -3.2)
export const RAIL_X = 8.2;
export const STATION: P = [9.7, -3.4];

// ---- the payoff: a โนรา stage at the foot of เขาอกทะลุ, on its east side, and the giant's return beside the ridge
export const STAGE: P = [16.8, -8.2];
export const CALLBACK_AT: P = [17.6, -14.4];
export const CALL_H = 9;
/** the cover: the giant dancer on the plain between the town and the lake */
export const COVER_AT: P = [30.0, -20.0];
export const COVER_H = 72;

// ---- the far places (geo.ts)
/** คลองท่าเสม็ด (อ.ชะอวด): ~40 km NNW. The stand is drawn on the open ground at the tile's north edge */
export const THA_SAMET: P = [-2.0, -57.6];
/** the canal the defenders held: a strip of water across the stand, west to east (drawn ~300 m long) */
export const THA_SAMET_KHLONG: P[] = [[-9.0, -57.3], [-3.0, -57.8], [4.0, -57.4]];
/** ทะเลน้อย: ~19 km NNE. Drawn as a small lake at the north edge; its bridge east across ทะเลหลวง */
export const THALE_NOI_C: P = [22.0, -42.0];
const NOI_RAW: P[] = [
  [21.6, -53.0], [22.6, -57.4], [26.4, -59.8], [31.4, -59.6], [35.2, -57.0], [35.8, -52.8], [33.0, -49.4], [27.6, -48.4], [23.6, -49.8],
];
/** drawn 12 units south of the edge so the two far places keep their bearing to each other (Thale Noi to Tha Samet 325 deg) */
export const THALE_NOI: P[] = NOI_RAW.map(([x, z]) => [x - 6, z + 12] as P);
/** สะพานเฉลิมพระเกียรติ 80 พรรษา: from the shore east of ทะเลน้อย across the lake to the tile's east edge */
export const BRIDGE_Z = -45.0;
export const BRIDGE: P[] = [[30.6, -44.0], [42.0, -44.6], [52.0, -45.0], [74.6, -45.0]];
/** ทะเลหลวง's wide northern reach between ทะเลน้อย and the lake band, which the bridge crosses (open water to the frame edges) */
export const BAY: P[] = [[31.6, -52.0], [36.0, -56.4], [44.0, -58.6], [54.0, -59.6], [62.6, -61.0], [62.8, -38.6], [54.0, -38.4], [44.0, -39.4], [36.0, -40.0], [31.6, -42.0]];

// ---- roads (OSM, simplified to ~100 m; moved where noted so no road runs through a landmark)
/** ถนนอภัยบริรักษ์ / ทล.4047: the town to ลำปำ (kept north of คลองลำปำ all the way, ~400 m north of the palaces) */
export const R4047: P[] = [[-12.0, 5.0], [-4.0, 2.6], [4.0, 1.8], [12.0, 1.6], [20.0, -4.6], [23.0, -9.6], [30.0, -11.2], [40.0, -11.8], [46.0, -9.8], [52.0, -8.8], [56.0, -8.6], [59.6, -8.6]];
/** ทล.4 / 41 (เพชรเกษม, สายเอเชีย): from the north-west, past the town's west side, south */
export const R41: P[] = [[-30.0, -33.0], [-26.0, -26.0], [-19.0, -12.0], [-14.0, 4.0], [-11.6, 14.0], [-14.0, 24.0]];
/** ทล.4048: the town north-west to the highway, past the foot of the Chaiburi hills */
export const R4048: P[] = [[-6.0, 1.0], [-5.4, -10.0], [-7.6, -19.0], [-12.0, -23.0], [-20.0, -22.6]];
/** ถนนราเมศวร์: the town south */
export const RAMET: P[] = [[-8.6, 6.0], [-9.6, 13.0], [-12.6, 21.0], [-13.4, 24.0]];
