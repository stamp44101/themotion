// Real positions (cloud's map, docs/briefs/chainat_onep/README.md and its OSM pull): world units at 150 m/unit, +x east,
// +z south, origin ศาลากลางจังหวัดชัยนาท (15.18518, 100.12475, OSM relation 13610841) in the town on the Chao Phraya's
// left (east) bank. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. Conversion: x = (lon - 100.12475)
// * 716.2, z = (15.18518 - lat) * 737.3 (110.6 km per degree of latitude, 107.4 km per degree of longitude). Everything on the
// tile is at true scale and place: the Makham Thao fork (10 km NW), Wat Thammamun, the town, the bird park and the Chao Phraya
// Dam (6 km ESE) all fit on one 17 x 15 km tile, so there is no far place. The dam is drawn 2.5x its real size (below).
export type P = [number, number];
export const M_PER_UNIT = 150;

export const TILE = {x0: -62, x1: 50, z0: -70, z1: 32};

// ---- the Chao Phraya (OSM ways 1072622411, 1369162557, 27450077, 677687601, 1369654613), simplified to ~150 m. It comes in
// at the north edge, bends past ปากคลองมะขามเฒ่า and วัดธรรมามูล, runs south past the town's west side, then east to the
// dam at สรรพยา and out at the east edge. ~200-300 m wide here: drawn 1.8 (270 m).
export const CP_W = 1.8;
/** the Chao Phraya above the dam (the river the town knows; it carries the generic boats and ends at the dam) */
export const CHAO_PHRAYA: P[] = [
  [-44.6, -70.0], [-48.1, -66.6], [-49.3, -62.7], [-49.2, -61.0], [-47.7, -57.8], [-44.8, -54.0], [-40.3, -51.0], [-37.4, -50.9],
  [-31.8, -52.6], [-29.2, -52.0], [-28.7, -49.4], [-34.2, -40.6], [-34.5, -34.7], [-32.0, -30.6], [-24.4, -27.2], [-20.4, -23.7],
  [-17.2, -18.7], [-13.3, -13.1], [-10.4, -12.6], [-8.1, -13.3], [-5.4, -12.8], [-4.6, -10.9], [-5.9, -7.8], [-5.8, -5.5],
  [-1.6, 1.7], [0.7, 8.6], [1.1, 13.3], [1.7, 14.8], [3.0, 15.5], [5.2, 15.2], [9.0, 14.4], [14.2, 13.9], [20.4, 16.5],
  [22.9, 18.8], [24.9, 21.0], [28.9, 23.2], [33.9, 22.5], [35.6, 21.5], [39.6, 19.2],
];
/** the Chao Phraya below the dam, out at the east edge */
export const CHAO_PHRAYA_DOWN: P[] = [[39.6, 19.2], [40.8, 18.5], [44.3, 16.0], [50.0, 12.4]];
/** แม่น้ำท่าจีน, called คลองมะขามเฒ่า in Chai Nat (th.wiki แม่น้ำท่าจีน: it leaves the Chao Phraya at ปากคลองมะขามเฒ่า,
 *  อ.วัดสิงห์). OSM way 262795801/262795799 (the canal course), out at the west edge. OSM also names a second, older channel
 *  แม่น้ำท่าจีน from the bend above the town; it is left out (one branch reads; the brief says so). */
export const THA_CHIN: P[] = [
  [-48.5, -57.6], [-50.6, -57.8], [-53.9, -58.3], [-56.2, -58.4], [-57.4, -56.4], [-56.6, -52.8], [-55.3, -49.5], [-54.5, -45.5],
  [-53.4, -41.0], [-52.6, -36.8], [-51.2, -33.6], [-49.0, -32.3], [-46.2, -31.5], [-43.9, -29.0], [-45.4, -26.2], [-48.0, -23.3],
  [-52.8, -20.5], [-56.3, -17.7], [-57.8, -15.6], [-62.0, -8.2],
];
export const THA_CHIN_W = 0.9;
/** แม่น้ำน้อย (OSM ways 201944414, 292501367/8): leaves the Chao Phraya above the dam and runs south off the tile */
export const NOI: P[] = [[23.4, 20.3], [21.2, 20.8], [19.3, 21.7], [16.2, 23.6], [13.8, 27.4], [13.9, 32.0]];
export const NOI_W = 0.8;

// ---- the town on the east bank (the engine's `city`, no wall): between the river and ถนนพหลโยธิน
export const TOWN: P[] = [
  [-3.5, -9.0], [2.0, -9.5], [6.0, -4.5], [10.0, 2.0], [12.5, 8.0], [10.0, 13.0], [4.8, 13.4], [3.0, 12.8], [2.2, 9.0],
  [0.6, 3.0], [-1.6, -2.4], [-3.6, -6.0],
];
/** ศาลหลักเมืองชัยนาท (OSM node 13957840865 ... 13957012305) */
export const PILLAR: P = [-1.36, 0.58];

// ---- the hills (OSM natural=peak): heights are small hills on the plain, drawn a little taller to read
/** เขาท่าพระ (OSM 13741894809), drawn 120 m east so ถนนพหลโยธิน passes its foot, not its slope */
export const KHAO_THA_PHRA: P = [0.2, -17.6];
/** เขาพลอง (OSM 13741894810), the bird park's hill; drawn 600 m north-west so the road runs past its foot */
export const KHAO_PLONG: P = [18.0, -19.8];
/** เขาขยาย (OSM 13741894808) */
export const KHAO_KHAYAI: P = [19.5, -30.4];
/** เขาธรรมามูล, behind the temple on the east bank (the temple stands at its foot) */
export const KHAO_THAMMAMUN: P = [-25.4, -45.4];

// ---- วัดธรรมามูลวรวิหาร (OSM node 13951338011 at (-29.7, -46.6), on the river's edge): the vihara drawn 1.6 inland so it
// stands on the bank, facing the river (west)
export const THAMMAMUN: P = [-27.9, -46.6];
/** where the floating Buddha circles in front of the temple, in the channel (legend of หลวงพ่อธรรมจักร) */
export const SWIRL: P = [-30.35, -46.9];
/** the landing on the bank below the vihara, where the villagers bring the image ashore */
export const THAMMAMUN_BANK: P = [-29.15, -46.7];
/** the floating image comes down the Chao Phraya from upstream to the swirl */
export const FLOAT_LANE: P[] = [[-37.4, -50.9], [-31.8, -52.6], [-29.2, -52.0], [-28.9, -49.6], [-29.8, -47.8], SWIRL];

// ---- the frontier battle (ราว, undated): on the plain on the east bank north of the town; the Burmese come down from the north
export const BATTLE: P = [-18.0, -37.0];

// ---- วัดปากคลองมะขามเฒ่า (OSM way 1335587864 at (-48.6, -56.5)), in the fork on the right bank, south of the Tha Chin's mouth:
// drawn 0.8 south-west so it clears the canal
export const PAK_KHLONG: P = [-49.4, -55.6];
/** the launch comes up the Chao Phraya from the town and moors in the channel off the temple */
export const LAUNCH_LANE: P[] = [[-29.6, -51.9], [-31.8, -52.6], [-37.4, -50.9], [-40.3, -51.0], [-44.8, -54.0], [-46.4, -55.9]];
export const LAUNCH_LANDING: P = [-47.75, -55.55];

// ---- Wat Phra Borommathat (OSM node 5139596377), between the Chao Phraya and the Noi above the dam: an old chedi
export const BOROMMATHAT: P = [19.6, 18.9];

// ---- the bird park (OSM way 1011733970, (19.6, -15.4)) at the foot of เขาพลอง. ถนนพหลโยธิน runs through the real park; the
// giant aviary is drawn 600 m north-east of the road so no road runs through it
export const AVIARY: P = [22.2, -21.8];
export const AVIARY_R = 1.8;
/** the car park by the road and the walk up to the aviary */
export const PARK_GATE: P = [20.4, -18.0];

// ---- เขื่อนเจ้าพระยา (OSM way 80938821): the crest across the river at สรรพยา. Real: 237.5 m long, 16 gates of 12.5 m,
// 16.5 m high, a navigation lock on the right bank. Drawn 2.5x (crest 4 units), the gates 0.8 high, so it reads.
export const DAM: P = [39.6, 19.2];
/** crest ends: north (left bank, the town's side) and south (right bank, the lock) */
export const CREST: [P, P] = [[38.5, 17.55], [40.7, 20.85]];
/** the crowd and the royal pavilion at the opening, on the left bank north-west of the crest */
export const OPENING_BANK: P = [37.2, 17.0];

// ---- roads (OSM, simplified)
/** ถนนพหลโยธิน (1): from the north down the east bank, past the town, east past the bird park and out */
export const R1: P[] = [
  [-21.0, -70.0], [-22.9, -59.2], [-7.0, -23.9], [4.1, -3.0], [8.7, -6.1], [13.6, -9.7], [17.4, -12.4], [21.9, -17.4], [34.3, -27.4],
  [40.4, -31.9], [50.0, -34.2],
];
/** ทางหลวง 311 (ลพบุรี-ชัยนาท): from the town south-east along the left bank to the dam's north abutment */
export const R311: P[] = [[8.7, -6.1], [11.6, -3.2], [14.3, -1.2], [19.6, 2.5], [25.3, 6.5], [30.3, 11.2], [34.5, 16.6], [37.6, 17.2]];
/** ทางหลวง 340 into the town from Phahonyothin, to the market landing */
export const R340: P[] = [[4.1, -2.9], [7.4, 1.5], [12.4, 7.0], [13.6, 10.6]];
/** the riverside street of the old town (drawn ~2 units inland so the one-width river does not take its kerb) */
export const RIVERSIDE: P[] = [[-3.2, -7.0], [-1.0, -2.0], [1.6, 3.0], [2.9, 8.0], [3.6, 12.2]];
export const CROSS_A: P[] = [[-1.0, -2.0], [4.1, -3.0]];
export const CROSS_B: P[] = [[2.9, 8.0], [9.2, 3.8]];

// ---- the cover: the giant openbill stork (นกปากห่าง) glides down from the north toward the camera, wings spread across the
// frame, lands on the plain north of the town, then lifts off and turns away up the river
export const COVER_FROM: P = [-6.0, -40.0];
export const COVER_AT: P = [-7.0, -27.0];
export const COVER_S = 17;
/** the bird comes back at the bird park: down from เขาพลอง onto the top of the giant aviary (the callback) */
export const CALLBACK_AT: P = AVIARY;
export const CALLBACK_S = 1.5;
