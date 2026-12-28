// Real positions (docs/briefs/narathiwat_onep/README.md): world units at 350 m/unit, +x east, +z south, origin the city
// pillar shrine (ศาลหลักเมืองนราธิวาส, 6.42898, 101.80250, OSM node 14432505497) beside the provincial hall. Pure data so
// actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. Everything on the tile is at true scale and on its real bearing:
// the town on the west bank of แม่น้ำบางนรา near its mouth, the river's arm behind หาดนราทัศน์, อ่าวมะนาว and เขาตันหยง with the
// palace to the east, วัดเขากง to the south, the เทือกเขาบูโด and มัสยิดตะโละมาเนาะ at the west edge. The sea is ONE flat shape from
// the OSM coastline (shapely, simplified 0.3, the river mouth's sand squiggles cleaned by hand; no repeated or collinear
// points), cut at the tile edges. สุไหงโก-ลก and ป่าพรุโต๊ะแดง lie 40 km out: drawn at the tile's south edge on their real bearing.
export type P = [number, number];
export const M_PER_UNIT = 350;

// the engine plants trees and ground over a square of the tile's width: the tile is square (35 km)
export const TILE = {x0: -56, x1: 44, z0: -40, z1: 60};

/** the Gulf of Thailand: OSM natural=coastline (one merged chain), the north-east corner of the tile */
export const SEA: P[] = [
  [44.0, 25.8], [44.0, -40.0], [-20.0, -40.0], [-14.2, -31.1], [3.9, -7.7], [6.0, -7.0], [8.2, -6.3], [8.9, -5.7], [9.6, -5.7],
  [10.2, -6.2], [11.9, -3.7], [15.0, -0.8], [17.2, 0.5], [18.2, 0.0], [22.6, 1.3],
];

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
export const inSea = (x: number, z: number) => inPoly(SEA, x, z);
/** trees never stand on the sea: a 2-unit grid of clearings over it */
export const SEA_CLEARINGS: [number, number, number, number][] = (() => {
  const out: [number, number, number, number][] = [];
  for (let x = TILE.x0 + 1; x < TILE.x1; x += 2)
    for (let z = TILE.z0 + 1; z < TILE.z1; z += 2) if (inSea(x, z)) out.push([x, z, 1.55, -1e9]);
  return out;
})();

// ---- the water on land (OSM waterway=river, centrelines, RDP 0.4, kept inside the tile)
/** แม่น้ำบางนรา (way 37272546 + 1334170870) from the tile's east edge, west and north past the town's east side to its mouth;
 *  the last point lies in the sea */
export const BANGNARA: P[] = [
  [44.0, 53.5], [37.6, 51.4], [36.3, 49.8], [36.1, 46.2], [31.4, 42.0], [30.0, 42.0], [29.1, 40.5], [27.7, 40.3], [24.6, 41.6],
  [19.1, 41.0], [16.4, 41.5], [14.7, 40.5], [11.5, 36.3], [11.0, 32.8], [12.0, 29.6], [12.1, 25.8], [8.1, 20.4], [8.4, 17.7],
  [7.0, 11.8], [9.7, 7.9], [9.5, 5.8], [12.6, 3.2], [13.0, 1.7], [11.5, 1.0], [9.4, 1.2], [7.5, -0.2], [8.2, -3.0], [9.1, -5.2],
  // ends on the coastline (the sea's notch at z -5.7), so the engine's bank strips stop at the shore, not out in the gulf
  [9.22, -5.72],
];
export const BANGNARA_W = 1.2;
/** the river's tidal arm behind หาดนราทัศน์ (way 173559322), from its head north-west of the town to the river by the mouth */
export const ARM: P[] = [[-1.6, -13.6], [0.5, -10.6], [2.6, -7.6], [5.6, -6.1], [8.1, -3.8]];
export const ARM_W = 0.6;

// ---- the town (OSM pins and estimates)
export const PILLAR: P = [0, 0]; // ศาลหลักเมืองนราธิวาส (origin)
/** the provincial hall of 2458 at บ้านมะนาลอ (estimate: the present ศาลากลางจังหวัด, OSM node 3180925594, stands at [-0.4, 0]);
 *  drawn a little south so the pillar shrine keeps its own ground; its flagpole in front */
export const HALL: P = [-0.6, 1.6];
export const FLAG: P = [0.4, 1.4];
/** the town (imagery; not a legal boundary): west of the river, from the pillar to the river bank */
export const TOWN: P[] = [
  [-2.4, -2.6], [1.0, -4.0], [5.0, -4.4], [6.4, -2.4], [6.3, 0.4], [7.0, 2.6], [5.6, 4.4], [2.0, 4.8], [-2.0, 4.0], [-3.0, 1.0],
];
/** the town's landing on the river's west bank (where the royal launch comes in, 2458) */
export const LANDING: P = [6.65, 0.15];
/** the fishing village at the river mouth (บ้านบางนรา, "a village on the river by the sea"): its houses on the west bank */
export const VILLAGE: P = [6.2, -3.4];
/** หาดนราทัศน์: the sand spit between the arm and the sea, where kolek boats are pulled up (OSM way 532714340 at [3.1, -8.8]) */
export const NARATHAT: P = [3.1, -8.8];
/** the waterline of the spit (x by z), traced off the sea polygon: the line from [-14.2, -31.1] to [3.9, -7.7] */
export const spitX = (z: number) => 3.9 - ((3.9 + 14.2) * (-7.7 - z)) / (-7.7 + 31.1);
/** the arm's centre (x by z) on the same reach */
export const armX = (z: number) => {
  if (z <= -10.6) return -1.6 + ((0.5 + 1.6) * (z + 13.6)) / 3.0;
  return 0.5 + ((2.6 - 0.5) * (z + 10.6)) / 3.0;
};
export const AO_MANAO: P = [13.45, -2.84]; // อ่าวมะนาว (OSM way 532716177)

// ---- เขาตันหยง and the palace (OSM)
/** พระตำหนักทักษิณราชนิเวศน์ (OSM node 14404982838 at [22.0, 1.8], the gate by the shore road): the residence drawn on the crown
 *  of the low hill just behind it (it stands on the hill above อ่าวมะนาว) */
export const PALACE: P = [22.2, 2.6];
export const PALACE_HILL: [number, number, number, number] = [22.2, 2.6, 1.5, 1.1];
export const TANYONG: P = [20.6, 4.6]; // เขาตันหยง 293 m (OSM node 8269122046)

// ---- วัดเขากง (OSM node 2418080332 at [-4.4, 18.3], the temple gate on the Narathiwat - Ra-ngae road): the Buddha on the hill
// just north-west of it, off the road
export const KHAO_KONG: P = [-5.6, 16.6];
export const KONG_HILL: [number, number, number, number] = [-5.6, 16.6, 1.1, 1.3];

// ---- the west edge: เทือกเขาบูโด and มัสยิดตะโละมาเนาะ (OSM)
export const MOSQUE: P = [-46.1, -17.5]; // มัสยิดตะโละมาเนาะ (OSM node 4421842494)
export const BULO: P = [-52.1, -13.5]; // เขาบูโล 659 m (OSM node 14432653186)
export const YONG: P = [-52.6, -8.9]; // เขายง 648 m (OSM node 14432653187)

// ---- far places at the tile's south edge on their real bearing (22-25° east of south from the pillar), open ground between
/** สุไหงโก-ลก (6.0275 N, 101.9667 E, 49 km at 22° E of S): the border town, a cluster of roofs at the edge */
export const KOLOK: P = [26.0, 57.6];
/** ป่าพรุโต๊ะแดง (เขตรักษาพันธุ์สัตว์ป่าเฉลิมพระเกียรติฯ, the Sirindhorn centre at 6.0737 N, 101.9583 E, 43 km at 23.5° E of S): on
 *  the same bearing as สุไหงโก-ลก and nearer, so drawn short of it (north-north-west of it, as it really lies) */
export const TODAENG: P = [20.0, 46.5];
export const TODAENG_R = 3.6;
/** ระแงะ (ตันหยงมัส, OSM node 9838166580): the old seat the governor's party leaves in 2458 */
export const TANYONG_MAT: P = [-28.5, 43.4];

// ---- roads (OSM, RDP 0.5)
/** ทล.42 from บาเจาะ in the north-west into the town */
export const RD42N: P[] = [[-50.7, -40.0], [-48.3, -29.7], [-31.8, 5.1], [-26.3, 8.0], [-13.9, 7.8], [-5.4, 6.8], [-2.6, 5.4]];
/** ทล.42 south of the town toward ตากใบ (it crosses the Bang Nara) */
export const RD42S: P[] = [[-5.4, 7.0], [-4.4, 11.0], [4.3, 18.0], [8.9, 25.4], [10.3, 26.1], [23.5, 26.4], [36.2, 21.4], [44.0, 30.2]];
/** ทล.4084 from the town across the river to อ่าวมะนาว and the palace gate, then south along the coast */
export const RD4084: P[] = [[-2.6, 5.4], [-0.5, 6.0], [2.5, 4.3], [7.0, 3.2], [12.7, 3.6], [16.4, 4.4], [18.6, 6.6], [21.2, 7.2], [23.1, 7.6], [26.9, 8.6], [36.3, 21.4]];
/** ทล.4055 ถนนระแงะมรรคา, the Narathiwat - Ra-ngae road past วัดเขากง to ตันหยงมัส */
export const RD4055: P[] = [[7.0, 3.2], [6.4, 6.0], [6.0, 9.1], [5.0, 11.4], [0.3, 15.3], [-7.6, 20.9], [-13.9, 32.6], [-18.3, 37.1], [-20.3, 40.5], [-24.0, 42.0], [-28.0, 43.0]];
/** ทล.4136 north along the coast behind หาดนราทัศน์ */
export const RD4136: P[] = [[1.6, -4.2], [1.0, -7.0], [-2.2, -10.7], [-2.5, -12.8], [-8.3, -19.0], [-16.4, -30.3], [-22.0, -37.6]];

// ---- the cover: a giant kolek riding the gulf off the river mouth (it sinks away after the cover)
export const HERO_AT: P = [21.0, -17.0];
export const HERO_S = 44; // the kolek model (~1.25 units long) at ×44: ~55 units long

/** the payoff's callback: the cover's kolek, moored in the river mouth as the town's festival boat (in the channel) */
/** the festival kolek moored just off the river mouth, in open water clear of the banks */
export const CALLBACK_AT: P = [9.2, -7.1];
