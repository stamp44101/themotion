// Real positions (cloud's map, docs/briefs/nonthaburi_onep/README.md and its OSM pull): world units at 200 m/unit, +x east,
// +z south, origin the old provincial hall at ท่าน้ำนนท์, now the Nonthaburi museum (13.84169, 100.49229, OSM way 377171256),
// on the Chao Phraya's east bank. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. Everything is at true
// scale and place on one tile: the Chao Phraya from Pak Kret past Ko Kret, Bang Si Mueang and ท่าน้ำนนท์ to Wat Khema; the old
// river (คลองอ้อมนนท์ and คลองบางกรวย) looping west; the roads and the Purple Line. The government complex at Chaeng Watthana
// is the one far place (drawn at the tile's east edge on its real bearing). Conversion: 110.6 km per degree of latitude,
// 108.08 km per degree of longitude at 13.85 N.
export type P = [number, number];
export const M_PER_UNIT = 200;

// The engine's ground is a square of the tile's width, so the tile is square: Pak Kret and Ko Kret at the north, the loop of the
// old river at the west, Wat Khema and the river's bend at the south, the Chaeng Watthana side at the east
export const TILE = {x0: -40, x1: 36, z0: -48, z1: 28};

// ---- the Chao Phraya (OSM ways named แม่น้ำเจ้าพระยา, chained north to south and simplified to ~60 m): ~280 m wide. In from
// the north past Pak Kret, the loop west round Ko Kret, south past the Phra Nang Klao bridge, Pak Khlong Om, Bang Si Mueang
// and ท่าน้ำนนท์, the Rama V bridge and Wat Khema, out at the south edge
export const CHAO_W = 1.4;
export const CHAO: P[] = [
  [3.82, -48.0], [3.82, -46.14], [2.48, -42.32], [0.35, -40.59], [-1.33, -40.12], [-3.56, -40.3], [-11.13, -42.62], [-13.35, -41.57],
  [-14.04, -39.53], [-12.94, -36.33], [-10.47, -33.84], [-7.91, -32.83], [-3.04, -32.28], [-1.24, -31.08], [-0.88, -29.11],
  [-2.31, -26.26], [-6.46, -21.91], [-8.37, -18.68], [-8.61, -16.31], [-7.36, -8.21], [-6.29, -6.41], [-1.93, -3.31], [-0.21, 2.46],
  [3.51, 7.95], [5.72, 12.78], [7.2, 13.8], [11.44, 15.15], [13.15, 16.76], [13.67, 19.08], [13.49, 21.46], [12.4, 24.45],
  [10.0, 28.0],
];
/** คลองอ้อมนนท์ and คลองบางกรวย (OSM, chained): the Chao Phraya's own bed before the Ayutthaya shortcut; ~60-80 m wide,
 *  drawn 0.55. From Pak Khlong Om at Bang Si Mueang west round Bang Yai and back east to the river at Wat Khema */
export const OM_W = 0.55;
export const OM: P[] = [
  [-6.92, -7.2], [-11.68, -3.85], [-14.15, -3.74], [-17.39, -4.72], [-21.5, -7.3], [-23.27, -10.72], [-24.07, -14.54],
  [-25.09, -15.99], [-27.02, -16.7], [-29.37, -16.48], [-31.82, -15.34], [-33.25, -13.93], [-36.51, -7.65], [-37.42, -1.69],
  [-36.38, 2.41], [-34.18, 4.95], [-28.17, 7.66], [-20.31, 5.91], [-17.87, 6.45], [-13.27, 10.06], [-10.5, 15.68], [-8.51, 18.79],
  [-7.55, 19.3], [-4.58, 19.65], [-2.0, 19.14], [3.04, 13.93], [5.32, 12.26],
];
/** แม่น้ำลัดเกร็ด (OSM): the shortcut dug in 2265 across the neck of the loop; Ko Kret is the land it cut off. Not an engine river:
 *  it is dry ground until the kret beat and is drawn as water in Landmarks.tsx from then on */
export const LAT_KRET_W = 1.1;
export const LAT_KRET: P[] = [[-0.76, -40.18], [-0.34, -38.09], [-0.72, -34.5], [-1.87, -31.79]];

/** the stretch of the Chao Phraya dug as a shortcut in Prasat Thong's reign (ราว 2179), from just below Pak Khlong Om to just
 *  above the mouth of คลองบางกรวย at Wat Khema: dry land in Landmarks.tsx until the cut beat opens it */
export const CUT: P[] = [[-5.92, -6.14], [-1.93, -3.31], [-0.21, 2.46], [3.51, 7.95], [5.1, 11.4]];

// ---- places (OSM pins; see geo.ts)
/** the old provincial hall (ราชวิทยาลัย's school building, the hall 2471-2535, the museum today), drawn 0.55 inland of OSM */
export const MUSEUM: P = [0.55, 0.15];
export const PIER: P = [-0.6, -0.3];
/** วัดเฉลิมพระเกียรติ (OSM way 376377640): the old town of Narai's reign at บางศรีเมือง stood here, ป้อมทับทิม by the river */
export const WAT_CHALOEM: P = [-4.31, -3.47];
/** ศาลเจ้าพ่อหลักเมือง ปากคลองอ้อม (OSM node 6179951716) */
export const PAK_OM: P = [-7.33, -6.16];
/** บ้านตลาดขวัญ at บางกระสอ on the east bank above Pak Khlong Om (the thesis puts the 2092 town at ต.บางกระสอ; not in OSM) */
export const TALAT_KHWAN: P = [-5.6, -10.6];
/** Ko Kret: วัดปรมัยยิกาวาส pier (OSM node 1388321883) and the leaning chedi on the island's north-east point */
export const KO_KRET_PIER: P = [-1.17, -39.32];
export const CHEDI: P = [-2.05, -38.7];
/** the Mon potters' lanes inside the island, west of the temple */
export const KILNS: P = [-5.4, -37.0];
/** ปากเกร็ด market on the east bank across from the chedi (OSM way 207797226) */
export const PAK_KRET: P = [2.6, -39.6];
/** the durian orchards on the raised beds along คลองอ้อม (บางกรวย, บางสีทอง) */
export const ORCHARD: P = [-15.5, 1.0];
/** สะพานพระนั่งเกล้า (OSM way 965046085, 2528) where ถนนรัตนาธิเบศร์ crosses, and the Purple Line beside it */
export const PNK: P = [-8.45, -16.05];
/** สะพานพระราม 5 (2545) where ถนนนครอินทร์ crosses */
export const RAMA5: P = [1.25, 5.6];
/** the Purple Line's สถานีสะพานพระนั่งเกล้า (OSM way 341608547) */
export const PNK_STATION: P = [-6.6, -14.95];
/** the new provincial hall (2535, OSM node 954774609 at (12.0, -11.5) on ถนนรัตนาธิเบศร์): drawn 0.8 south, off the road */
export const NEW_HALL: P = [12.0, -12.3];
/** ศูนย์ราชการเฉลิมพระเกียรติ แจ้งวัฒนะ (OSM relation 14372814 at (40.6, -23.6)): off the tile, drawn at its east edge on the
 *  real bearing from the origin (59 degrees) */
export const GOV: P = [32.6, -19.2];

// ---- roads (OSM, simplified to ~100 m; one carriageway)
/** ถนนรัตนาธิเบศร์ (302) over the Phra Nang Klao bridge (2528), on to แยกแคราย */
export const R302: P[] = [[-40.0, -18.3], [-22.44, -19.41], [-14.36, -16.11], [-4.1, -16.0], [5.75, -11.38], [15.9, -9.6]];
/** ถนนงามวงศ์วาน east from แยกแคราย */
export const NGAM: P[] = [[15.9, -9.6], [27.47, -8.24], [36.0, -4.1]];
/** ถนนติวานนท์ (306): from the Bangkok road north past แคราย to ปากเกร็ด */
export const TIWANON: P[] = [[9.99, -0.73], [15.82, -10.0], [6.35, -36.19], [3.43, -38.15], [1.6, -40.2]];
/** ถนนแจ้งวัฒนะ (304) east from ปากเกร็ด */
export const CHAENG: P[] = [[6.35, -36.19], [17.87, -35.22], [36.0, -28.72]];
/** ถนนกรุงเทพ-นนทบุรี from แยกติวานนท์ south-east toward Bangkok */
export const BKK_ROAD: P[] = [[9.99, -0.73], [19.54, 7.47], [28.0, 14.7]];
/** ถนนพิบูลสงคราม down the east bank from the town to Wat Khema */
export const PIBUN: P[] = [[3.0, 1.4], [3.93, 3.81], [6.32, 10.41], [12.28, 13.07], [13.4, 15.2]];
/** the town street from the pier east to Tiwanon (ถนนประชาราษฎร์ side; drawn straight) */
export const TOWN_ST: P[] = [[2.0, 0.6], [5.0, -0.3], [9.99, -0.73]];
/** ถนนนครอินทร์ over the Rama V bridge (2545), west across the orchards */
export const NAKHON_IN: P[] = [[-40.0, 10.65], [-21.48, 9.41], [-16.4, 9.4], [-14.8, 7.2], [-9.75, 10.33], [2.37, 4.69], [6.9, 3.1], [9.37, 0.37]];
/** ถนนราชพฤกษ์, north-south across the old river's loop */
export const RATCHAPHRUEK: P[] = [[-21.0, -48.0], [-23.05, -34.98], [-21.88, -12.16], [-24.41, 2.43], [-22.75, 23.02], [-23.6, 28.0]];
/** ถนนชัยพฤกษ์ over the Rama IV bridge to ปากเกร็ด */
export const CHAIYAPHRUEK: P[] = [[-21.16, -47.67], [-2.49, -43.7], [0.48, -41.43], [1.6, -40.2]];

/** the Purple Line (OSM, railway=subway รถไฟฟ้ามหานคร สายสีม่วง): along Rattanathibet over the river beside the Phra Nang
 *  Klao bridge, then south down Tiwanon toward เตาปูน */
export const PURPLE: P[] = [
  [-40.0, -18.23], [-22.6, -19.4], [-12.06, -14.9], [-3.77, -14.95], [4.98, -11.59], [13.08, -9.83], [14.22, -7.04], [10.79, -1.58],
  [10.68, -0.5], [21.75, 9.58], [20.9, 18.0],
];

// ---- the cover: the giant Mon jar thrown on its wheel at legend scale, on the land inside the old river's loop
export const COVER_AT: P = [-10.0, 2.0];
/** the jar's height when finished */
export const COVER_H = 46;

// ---- the town of Nonthaburi at ท่าน้ำนนท์ (the engine's `city`, no wall): the east bank round the hall and the market
export const TOWN: P[] = [[0.2, -2.4], [3.6, -2.8], [6.4, -1.6], [6.6, 2.2], [4.6, 4.4], [2.5, 4.0], [1.0, 1.9]];

// ---- ตลาดขวัญ (2092): market boats come down the river to the bank at Bang Krasor
export const MARKET_LANE: P[] = [[-8.5, -17.6], [-8.4, -15.0], [-7.95, -12.4], [-7.55, -10.6]];
// ---- Narai's town at บางศรีเมือง (ราว 2208): boats bring the people across; a brick wall and ป้อมทับทิม go up
export const NARAI_TOWN: P[] = [[-6.62, -5.04], [-3.82, -3.04], [-4.6, -1.8], [-7.2, -3.6]];
export const FORT: P = [-5.95, -4.55];
export const NARAI_LANE: P[] = [[-7.7, -10.4], [-7.25, -8.0], [-6.5, -6.6], [-5.3, -5.4], [-4.7, -4.75]];
// ---- the durian boats: down คลองอ้อม from the orchards, out at Pak Khlong Om and down the river to the market at the pier
export const DURIAN_LANE: P[] = [
  [-23.27, -10.72], [-21.5, -7.3], [-17.39, -4.72], [-14.15, -3.74], [-11.68, -3.85], [-6.92, -7.2], [-5.9, -6.0], [-2.6, -3.7],
  [-1.35, -0.9],
];
// ---- the hall (2471): the officials' boat comes down from Pak Khlong Om to the pier at ท่าน้ำนนท์
export const HALL_LANE: P[] = [[-6.8, -7.0], [-3.6, -4.6], [-1.9, -2.7], [-1.15, -0.9], [-0.95, -0.35]];
// ---- the Mon jar boats: from the pier at Wat Poramai down the cut of Lat Kret and on down the river
export const JAR_LANE: P[] = [[-0.75, -39.3], [-0.42, -38.0], [-0.7, -34.6], [-1.55, -32.4], [-1.15, -30.4], [-1.15, -28.6]];
