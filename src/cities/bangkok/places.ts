// Real positions (cloud's map, docs/briefs/bangkok_onep/README.md and its OSM pulls): world units at 100 m/unit, +x east,
// +z south, origin ศาลหลักเมือง กรุงเทพมหานคร (13.75256, 100.49403). Pure data so actors.ts, timeline.ts, geo.ts and
// Landmarks.tsx share it. The Chao Phraya, the canals, the roads, the BTS and the landmarks are at true place (within
// ~50 m); the landmarks' heights are drawn 2-3x (legend scale, the brief lists each); Suvarnabhumi (29 km on 105.6 deg) is the
// one far place, drawn at the tile's east edge on its bearing from the pillar (geo.ts).
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -26, x1: 66, z0: -32, z1: 44};

// ---- water
/** แม่น้ำเจ้าพระยา (OSM, the centreline): in from the north past Thonburi, round Rattanakosin island, the big bend south-east
 *  past Sampheng, Bang Rak and Sathorn, out at the south edge. ~300 m of water. */
export const RIVER_W = 3.0;
export const RIVER: P[] = [
  [9.1, -31.5], [7.6, -28.0], [6.6, -25.0], [5.6, -22.5], [4.4, -20.1], [1.3, -15.2], [-1.9, -11.5], [-4.2, -9.5], [-5.9, -6.8],
  [-6.8, -3.5], [-7.0, 0.1], [-6.6, 3.3], [-5.8, 6.3], [-3.4, 10.0], [-0.8, 12.6], [1.9, 14.1], [5.6, 15.1], [9.2, 16.0],
  [13.0, 17.2], [16.4, 18.9], [18.3, 21.6], [19.3, 24.1], [20.0, 26.8], [20.3, 29.6], [20.1, 33.4], [19.5, 36.7], [17.4, 41.5],
  [15.6, 44.0],
];
/** คลองคูเมืองเดิม (คลองหลอด): the Thonburi-era moat (dug 2314), there from the start */
const KHU_DOEM_RAW: P[] = [
  [-3.3, -10.3], [-0.8, -7.1], [1.1, -4.9], [1.7, -2.5], [2.2, -0.2], [2.5, 2.7], [2.4, 5.5], [2.6, 8.9], [1.2, 10.7], [-0.4, 13.0],
];
export const KHU_DOEM_W = 0.45;
/** คลองบางกอกน้อย and คลองบางกอกใหญ่ on the Thonburi side (OSM ways; the in-tile reach) */
const BKK_NOI_RAW: P[] = [
  [-25.8, -26.9], [-24.9, -23.2], [-24.2, -20.6], [-23.1, -18.2], [-21.2, -15.7], [-19.2, -13.7], [-17.2, -12.1], [-15.1, -10.6],
  [-12.4, -9.7], [-8.4, -9.5], [-5.2, -8.1],
];
const BKK_YAI_RAW: P[] = [
  [-25.8, 32.4], [-23.7, 33.1], [-20.1, 33.4], [-17.2, 33.0], [-14.6, 32.4], [-11.5, 31.3], [-9.6, 28.6], [-8.5, 23.1], [-7.7, 20.4],
  [-6.7, 17.8], [-5.5, 15.2], [-4.1, 13.0], [-2.3, 11.2],
];
export const CANAL_W = 0.7;
/** คลองรอบกรุง (บางลำพู - โอ่งอ่าง), dug 2326: the new city's moat, drawn by Landmarks.tsx as a ribbon that grows in the
 *  build beat (the engine's moat would ring the whole outline, the river side included) */
export const ROP_KRUNG: P[] = [
  [0.6, -14.3], [2.1, -13.2], [3.6, -12.0], [4.9, -11.2], [6.2, -10.4], [8.3, -9.0], [10.7, -7.4], [11.5, -6.2], [12.2, -4.9],
  [13.0, -3.2], [12.4, -1.3], [12.0, 0.5], [11.4, 3.2], [10.9, 5.4], [10.3, 7.9], [9.3, 9.4], [7.7, 11.8], [6.8, 13.7], [6.3, 15.3],
];
export const ROP_W = 0.6;

// ---- geometry helpers (pure)
export const segLen = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export const pathLen = (pts: P[]) => pts.slice(1).reduce((s, p, i) => s + segLen(pts[i], p), 0);
/** the path offset sideways by d (positive to the right of the direction of travel, looking down with +z south) */
export const offsetPath = (pts: P[], d: number): P[] =>
  pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const l = Math.hypot(dx, dz) || 1;
    // right of travel on the x/z map (x east, z south): (-dz, dx)
    return [p[0] - (dz / l) * d, p[1] + (dx / l) * d] as P;
  });
/** nearest point on a path, with its distance along it */
export const nearestOn = (pts: P[], x: number, z: number) => {
  let best = {d: Infinity, at: 0, p: pts[0]};
  let run = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const dx = bx - ax;
    const dz = bz - az;
    const L = Math.hypot(dx, dz);
    const u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (L * L || 1)));
    const q: P = [ax + u * dx, az + u * dz];
    const d = Math.hypot(q[0] - x, q[1] - z);
    if (d < best.d) best = {d, at: run + u * L, p: q};
    run += L;
  }
  return best;
};

/** a canal stops at the river's edge: the OSM ways run on to the river's centreline, and the engine draws the canal's bank
 *  pieces as far as its path goes, out across the Chao Phraya. Cut each end that lies in the river where it meets the bank. */
export const toRiverEdge = (pts: P[]): P[] => {
  const edge = RIVER_W / 2;
  const inRiver = (p: P) => nearestOn(RIVER, p[0], p[1]).d < edge;
  const cut = (a: P, b: P): P => {
    // a is on land, b in the river: bisect to the bank
    let [lo, hi] = [0, 1];
    for (let i = 0; i < 30; i++) {
      const m = (lo + hi) / 2;
      if (inRiver([a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m])) hi = m;
      else lo = m;
    }
    return [a[0] + (b[0] - a[0]) * lo, a[1] + (b[1] - a[1]) * lo];
  };
  let out = [...pts];
  while (out.length > 2 && inRiver(out[out.length - 1]) && inRiver(out[out.length - 2])) out.pop();
  if (inRiver(out[out.length - 1])) out[out.length - 1] = cut(out[out.length - 2], out[out.length - 1]);
  while (out.length > 2 && inRiver(out[0]) && inRiver(out[1])) out.shift();
  if (inRiver(out[0])) out[0] = cut(out[1], out[0]);
  return out;
};
export const KHU_DOEM: P[] = toRiverEdge(KHU_DOEM_RAW);
export const BKK_NOI: P[] = toRiverEdge(BKK_NOI_RAW);
export const BKK_YAI: P[] = toRiverEdge(BKK_YAI_RAW);

// ---- Rattanakosin island: the river's east bank from the north mouth of คลองรอบกรุง to its south mouth, then the canal's
// inner bank back north. The engine's `city` (ground, the house grid) follows it; the wall runs on it (Landmarks.tsx).
const RIVER_ISLAND = RIVER.slice(5, 17); // (1.3,-15.2) .. (5.6,15.1)
/** the east bank (the island's side) of the river: the left of the river's southward travel */
export const RIVER_BANK_E: P[] = offsetPath(RIVER_ISLAND, -(RIVER_W / 2 + 0.25));
/** the inner bank of the canal, the island's side (the right of the canal's southward travel) */
export const ROP_INNER: P[] = offsetPath(ROP_KRUNG, ROP_W / 2 + 0.25);
export const ISLAND: P[] = [...RIVER_BANK_E.slice(1, -1), ...ROP_INNER.slice(1, -1).reverse()];
/** the wall: along the river bank and the canal's inner bank (drawn by Landmarks.tsx, with gaps where roads pass) */
export const WALL_RIVER: P[] = offsetPath(RIVER_ISLAND, -(RIVER_W / 2 + 0.55)).slice(1, -1);
export const WALL_CANAL: P[] = offsetPath(ROP_KRUNG, ROP_W / 2 + 0.5).slice(1, -1);

// ---- the landmarks (OSM pins; `S` = the height exaggeration)
/** ศาลหลักเมือง (origin): the city pillar, raised 21 Apr 2325 at 06.54 */
export const PILLAR: P = [0, 0];
/** พระบรมมหาราชวัง: the walled compound (real extent, ~460 x 520 m) */
export const PALACE = {x0: -4.6, x1: -0.55, z0: 0.6, z1: 5.4};
/** วัดพระศรีรัตนศาสดาราม (วัดพระแก้ว): the north-east corner of the compound */
export const WAT_PHRA_KAEW: P = [-1.6, 1.7];
/** พระที่นั่งจักรีมหาปราสาท and พระที่นั่งดุสิตมหาปราสาท inside the palace */
export const CHAKRI: P = [-2.95, 3.0];
export const DUSIT: P = [-3.7, 4.2];
/** วัดพระเชตุพนฯ (วัดโพธิ์), south of the palace */
export const WAT_PHO = {x0: -2.5, x1: -0.45, z0: 6.3, z1: 8.9};
/** วัดอรุณราชวราราม on the Thonburi bank (OSM pin -5.76, 9.8): the prang drawn 1 unit inland so its terraces stay on land */
export const WAT_ARUN: P = [-6.6, 9.4];
/** ท่าเตียน / the palace landing, where the barges come in (2325) */
export const LANDING: P = [-5.3, 1.6];
/** สนามหลวง (ทุ่งพระเมรุ): open ground north of the palace */
export const SANAM_LUANG = {x0: -2.4, x1: 0.1, z0: -5.6, z1: -0.9};
/** ป้อมพระสุเมรุ (บางลำพู) and ป้อมมหากาฬ (ผ่านฟ้า): the two forts that stand of the fourteen */
export const PHRA_SUMEN: P = [1.6, -12.2];
export const MAHAKAN: P = [12.0, -2.6];
/** ภูเขาทอง (วัดสระเกศ) */
export const GOLDEN_MOUNT: P = [14.0, -0.9];
/** อนุสาวรีย์ประชาธิปไตย (2482), on its roundabout on ราชดำเนินกลาง */
export const DEMOCRACY: P = [8.44, -4.57];
/** พระที่นั่งอนันตสมาคม (2451-2458) at the north end of ราชดำเนินนอก, the Royal Plaza in front */
export const ANANTA: P = [20.6, -21.2];
export const ROYAL_PLAZA: P = [19.6, -18.6];
/** สำเพ็ง: the Chinese traders' quarter (moved here from the palace site in 2325) */
export const SAMPHENG: P = [12.4, 12.6];
/** where the junks lie at anchor off Sampheng */
export const ANCHORAGE: P = [11.6, 17.0];
/** สถานีหัวลำโพง (the line opened 2439; the domed hall 2459) */
export const HUA_LAMPHONG: P = [24.9, 9.9];
/** สะพานพระพุทธยอดฟ้า (6 Apr 2475): the north (Bangkok) end, the south (Thonburi) end */
export const MEMORIAL: [P, P] = [[4.45, 13.0], [3.1, 16.85]];
/** สยาม: the BTS interchange */
export const SIAM: P = [43.5, 7.6];
/** มหานคร (314 m), ไอคอนสยาม (west bank), ใบหยก 2 */
export const MAHANAKHON: P = [37.1, 32.1];
export const ICONSIAM: P = [16.6, 28.8];
export const BAIYOKE: P = [50.3, -2.2];
/** สวนลุมพินี (2468): open ground */
export const LUMPHINI = {x0: 48.2, x1: 55.6, z0: 20.0, z1: 27.4};
/** สนามบินสุวรรณภูมิ (28 Sep 2549): the far place at the east edge, on its bearing from the pillar (105.6 deg real) */
export const SUVARNABHUMI: P = [61.0, 17.6];
export const AIRPORT = {x0: 57.2, x1: 65.4, z0: 12.6, z1: 23.0};

// ---- roads (OSM, simplified to ~250 m); the roundabout round the monument keeps ราชดำเนินกลาง clear of it
const ring = (c: P, r: number, a0: number, a1: number, n: number): P[] =>
  Array.from({length: n + 1}, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r] as P;
  });
/** ราชดำเนินใน (from the pillar's north side past Sanam Luang), กลาง (to ผ่านฟ้า), นอก (to the Royal Plaza): 2442-2446 */
export const RD_NAI: P[] = [[0.6, -1.1], [0.5, -4.2], [2.0, -5.9]];
export const RD_KLANG: P[] = [[2.0, -5.9], [4.5, -5.5], [7.3, -5.05], ...ring(DEMOCRACY, 1.15, Math.PI * 0.98, Math.PI * 2.03, 5), [12.7, -4.2]];
export const RD_NOK: P[] = [[12.7, -4.2], [13.8, -6.1], [14.6, -7.9], [15.5, -9.9], [16.4, -11.9], [17.3, -13.8], [18.3, -16.0], [18.8, -17.3]];
/** ถนนเจริญกรุง (2404-2407), the first paved road: from สนามไชย by Wat Pho east and down the river to Bang Rak */
export const CHAROEN_KRUNG: P[] = [
  [0.6, 5.75], [3.0, 5.8], [6.1, 6.0], [8.7, 6.1], [11.2, 6.6], [13.5, 8.4], [15.5, 10.0], [17.5, 11.6], [19.6, 13.3], [20.4, 15.9],
  [21.4, 18.4], [22.4, 21.0], [23.1, 23.1], [23.5, 25.7], [23.8, 28.3], [24.1, 30.9], [24.4, 33.6], [23.5, 35.9], [22.5, 38.2],
  [21.5, 40.6], [20.6, 43.0],
];
/** ถนนเยาวราช (2435) */
export const YAOWARAT: P[] = [[20.7, 17.0], [19.7, 15.3], [17.8, 13.9], [16.0, 12.9], [14.3, 11.6], [12.7, 10.0], [11.6, 9.0]];
/** ถนนบำรุงเมือง (2406) east from the Giant Swing */
export const BAMRUNG_MUEANG: P[] = [[2.9, 1.4], [5.1, 1.1], [8.6, 0.9], [11.2, 0.5], [14.7, 0.6], [17.3, 1.2], [19.9, 2.2], [22.6, 3.1], [24.5, 3.8]];
export const RAMA1: P[] = [[24.5, 3.8], [28.5, 5.0], [32.6, 5.7], [37.0, 6.6], [41.0, 7.3], [45.1, 8.0], [49.9, 8.8]];
export const PHLOEN_CHIT: P[] = [[49.9, 8.8], [54.8, 9.6], [59.1, 10.4], [61.3, 10.9], [63.7, 11.6], [65.8, 13.0]];
export const RAMA4: P[] = [[19.7, 13.4], [22.3, 15.5], [26.2, 17.2], [30.6, 19.0], [34.5, 20.6], [39.0, 22.5], [43.7, 24.5], [47.6, 26.2], [51.2, 27.8], [56.1, 29.9], [62.0, 32.4], [65.8, 34.0]];
export const SILOM: P[] = [[24.4, 33.6], [30.7, 31.3], [35.4, 29.6], [39.5, 28.2], [43.8, 26.5], [46.0, 25.5]];
export const SATHORN: P[] = [[21.9, 37.6], [25.9, 37.8], [32.8, 35.7], [39.3, 33.8], [46.0, 31.8], [52.0, 29.9]];
export const PHETCHABURI: P[] = [[28.4, -5.0], [32.4, -3.8], [38.8, -1.4], [44.8, 0.7], [50.3, 2.8], [56.8, 3.3], [65.8, 3.6]];
export const PHAYA_THAI: P[] = [[48.0, -13.1], [45.2, -8.6], [43.2, -4.9], [41.0, -1.1], [40.6, 1.4], [41.0, 7.3]];
export const RATCHADAMRI: P[] = [[49.9, 8.8], [50.1, 7.2], [50.8, 3.0], [51.6, -4.0]];
export const RATCHADAMRI_S: P[] = [[49.9, 8.8], [49.5, 11.5], [48.7, 16.5], [47.6, 21.0], [47.2, 22.4], [46.0, 25.5]];
export const KRUNG_KASEM: P[] = [[16.9, -11.6], [19.3, -9.1], [21.5, -7.0], [23.7, -4.7], [24.9, -1.8], [24.8, 1.8], [24.2, 5.9], [23.6, 9.2], [23.2, 12.4], [23.2, 15.6]];
/** สะพานพระปิ่นเกล้า (2516) and its approach roads; สะพานสาทร (2525) */
export const PINKLAO_ROAD: P[] = [[0.6, -8.2], [-1.8, -9.9], [-5.6, -12.8], [-9.0, -13.6], [-14.0, -14.4], [-20.0, -15.4], [-25.8, -15.6]];
export const TAKSIN_ROAD: P[] = [[21.9, 37.6], [17.8, 37.6], [14.0, 36.6], [8.0, 35.8], [2.0, 36.6], [-6.0, 37.0], [-14.0, 37.4], [-25.8, 38.0]];
/** ถนนอรุณอมรินทร์ up the Thonburi bank (kept north of Wat Arun) */
export const ARUN_AMARIN: P[] = [[-9.6, 5.2], [-11.1, 2.7], [-11.4, -1.9], [-11.9, -6.0], [-12.4, -9.0], [-12.8, -13.9]];

// ---- the railway: Hua Lamphong north toward Bang Sue (drawn by Landmarks.tsx; the engine's rail is a straight axis line)
export const RAIL: P[] = [[25.4, 9.0], [26.2, 4.5], [27.0, 1.0], [27.9, -2.5], [29.3, -5.6], [31.5, -10.5], [33.1, -15.0], [34.6, -20.0], [36.5, -26.0], [38.3, -32.0]];
/** the open fields either side of the first line, from Hua Lamphong to Bang Sue's first reach, the rail shot's foreground */
export const RAIL_FIELDS: [number, number][] = RAIL.slice(0, 5).flatMap((p, i, a) => {
  if (i === a.length - 1) return [];
  const q = a[i + 1];
  // three stations a segment, discs across the line from 3 units west to 7 east
  return [0, 1 / 3, 2 / 3].flatMap((u) => {
    const [x, z] = [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
    return [-3.0, -1.3, 1.6, 3.4, 5.2, 7.0].map((dx) => [x + dx, z] as [number, number]);
  });
});
/** the paddy plots on those fields, aligned with the line: [x, z, rotation, shade]; none on the line itself */
export const RAIL_PADDIES: [number, number, number, number][] = RAIL.slice(0, 5).flatMap((p, i, a) => {
  if (i === a.length - 1) return [];
  const q = a[i + 1];
  const rot = Math.atan2(q[0] - p[0], q[1] - p[1]);
  return [0, 1 / 3, 2 / 3].flatMap((u, j) => {
    const [x, z] = [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
    return [-3.0, -1.4, 1.5, 3.1, 4.7, 6.3].map((dx, k) => [x + dx, z, rot, (i * 7 + j * 3 + k * 5) % 4] as [number, number, number, number]);
  });
});

// ---- BTS (5 Dec 2542): the Sukhumvit line in from the north down Phaya Thai to Siam and east; the Silom line from the
// National Stadium through Siam, down Ratchadamri and Silom to Saphan Taksin
export const BTS_SUK: P[] = [
  [51.6, -21.6], [48.6, -14.7], [46.5, -11.3], [43.7, -6.0], [40.9, -0.4], [40.3, 2.7], [40.4, 5.3], [41.4, 7.3], [43.5, 7.7],
  [49.7, 8.7], [52.4, 9.3], [56.2, 9.9], [60.0, 10.6], [63.8, 11.9],
];
export const BTS_SIL: P[] = [
  [37.9, 6.4], [41.4, 7.2], [43.5, 7.9], [49.4, 9.9], [49.1, 14.5], [48.6, 17.9], [47.2, 22.5], [46.3, 24.7], [44.6, 26.2],
  [38.1, 28.5], [37.4, 30.5], [38.1, 32.6], [37.6, 34.6], [33.1, 35.8], [28.2, 37.3], [23.4, 37.7],
];

// ---- the cover: the Suphannahong barge at legend scale on the Chao Phraya off the palace, bow north, rowing upstream
export const COVER_AT: P = [-6.75, 0.6];
export const COVER_S = 27;

// ---- the founding procession (2325): barges cross from the Thonburi bank to the palace landing
export const CROSS_FROM: P = [-9.4, 6.8];
export const CROSS_LANE: P[] = [[-9.0, 7.0], [-7.6, 5.2], [-6.6, 3.2], [-5.9, 1.9]];

// ---- the royal barge procession (the payoff): down the river from Bangkok Noi past the palace to Wat Arun
export const PROCESSION_LANE: P[] = RIVER.slice(6, 15);

// ------------------------------------------------------------------ Ratchadamnoen (2442-2446): the tree-lined avenue and its European-style buildings
/** points every `step` along a polyline, with the travel heading */
export const stations = (pts: P[], step: number, from = 0.3): {p: P; rot: number}[] => {
  const out: {p: P; rot: number}[] = [];
  let carry = from;
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1], pts[i]];
    const L = segLen(a, b);
    const rot = Math.atan2(b[0] - a[0], b[1] - a[1]);
    for (let d = carry; d < L; d += step) out.push({p: [a[0] + ((b[0] - a[0]) * d) / L, a[1] + ((b[1] - a[1]) * d) / L], rot});
    carry = ((carry - L) % step + step) % step;
  }
  return out;
};
const ALL_ROADS: P[][] = [CHAROEN_KRUNG, BAMRUNG_MUEANG, YAOWARAT, RD_NAI, RD_KLANG, RD_NOK, KRUNG_KASEM, RAMA4, RAMA1, SILOM, SATHORN, PHAYA_THAI, RATCHADAMRI, RATCHADAMRI_S, PHLOEN_CHIT, PHETCHABURI, ARUN_AMARIN, PINKLAO_ROAD, TAKSIN_ROAD];
const segDist = (p: P, a: P, b: P) => {
  const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
  const u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz);
};
/** the distance from a point to the nearest road centreline */
export const roadDist = (p: P) => Math.min(...ALL_ROADS.flatMap((r) => r.slice(1).map((b, i) => segDist(p, r[i], b))));
/** the rows of trees either side of Ratchadamnoen Nok and Klang, 0.8 off the centreline (the road is 1.0 wide) */
export const AVENUE_TREES: P[] = [RD_NOK, RD_KLANG.slice(0, 3)].flatMap((line) =>
  [-0.8, 0.8].flatMap((d) => stations(offsetPath(line, d), 0.55).map((s) => s.p)),
).filter((p) => roadDist(p) > 0.76);
/** European-style buildings of the Rama V city set back from Ratchadamnoen Nok, alternating sides; [x, z, rot, year] */
export const EURO_BLOCKS: [number, number, number, number][] = stations(RD_NOK, 1.9, 0.9).map((s, i) => {
  const side = i % 2 ? 1 : -1;
  const [dx, dz] = [Math.cos(s.rot) * side * 1.55, -Math.sin(s.rot) * side * 1.55];
  return [s.p[0] + dx, s.p[1] + dz, s.rot, 1902.5 + i * 0.9] as [number, number, number, number];
}).filter(([x, z]) => roadDist([x, z]) > 1.3);
/** the garden beds, two a block along the first reach of Ratchadamnoen Nok, set back on its south side */
export const DUSIT_BEDS: [number, number, number][] = RD_NOK.slice(0, 5).flatMap(([x, z], i, a) => {
  const q = a[Math.min(i + 1, a.length - 1)];
  const [dx, dz] = [q[0] - x, q[1] - z];
  const l = Math.hypot(dx, dz) || 1;
  const rot = Math.atan2(dx, dz) + Math.PI / 2;
  // across the road's south side (its right, travelling north-east... the +z side here) at 1.6 and 2.9, half a block apart
  const [nx, nz] = [-dz / l, dx / l];
  const side = nz > 0 ? 1 : -1;
  return [1.6, 2.9].flatMap((off) =>
    [0.25, 0.75].map((u) => [x + dx * u + nx * side * off, z + dz * u + nz * side * off, rot] as [number, number, number]),
  );
}).filter(([x, z]) => roadDist([x, z]) > 1.1 && nearestOn(ROP_KRUNG, x, z).d > 1.4 && EURO_BLOCKS.every(([ex, ez]) => Math.hypot(ex - x, ez - z) > 1.4));

// ---- the town along the new wall (build beat, 2328-2331): wooden houses and orchards either side of คลองรอบกรุง
/** points every `step` along a path, with the path's heading there */
const resample = (pts: P[], step: number): [number, number, number][] => {
  const out: [number, number, number][] = [];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const L = Math.hypot(bx - ax, bz - az);
    for (let d = carry; d < L; d += step) out.push([ax + ((bx - ax) * d) / L, az + ((bz - az) * d) / L, Math.atan2(bx - ax, bz - az)]);
    carry = (carry - L) % step;
    if (carry < 0) carry += step;
  }
  return out;
};
/** [x, z, rotation, year, kind]: kind 0 a house, 1 a fruit tree. Inside the wall (west, + offsets) and beyond the moat
 *  (east, - offsets), from Phra Sumen's reach south to Mahakan's; never on a road, the river, the moat or the wall */
export const WALL_TOWN: [number, number, number, number, number][] = resample(ROP_KRUNG.slice(9), 1.05).flatMap(
  ([x, z, h], i) => {
    const side = [2.0, 3.1, 4.3, 5.5, -1.75, -2.85];
    return side.map((off, j) => {
      const jit = (((i * 7 + j * 3) % 5) - 2) * 0.12;
      const px = x - Math.cos(h) * (off + jit);
      const pz = z + Math.sin(h) * (off + jit);
      const kind = (i + j) % 3 === 2 ? 1 : 0;
      return [px, pz, h + (((i + j) % 2) * Math.PI) / 2, 1785.6 + ((i * 3 + j * 5) % 9) * 0.25, kind] as [number, number, number, number, number];
    });
  },
).filter(
  ([x, z]) =>
    roadDist([x, z]) > 0.75 &&
    nearestOn(RIVER, x, z).d > RIVER_W / 2 + 0.7 &&
    nearestOn(ROP_KRUNG, x, z).d > 1.2 &&
    nearestOn(KHU_DOEM, x, z).d > KHU_DOEM_W / 2 + 0.6 &&
    // Dusit's avenue and gardens (2442 on) keep their ground
    nearestOn(RD_NOK, x, z).d > 3.0,
);
/** the wall builders: [x, z, heading, side] strung along the wall's eastern reach, inside it and on the bank between it
 *  and the moat, never in the water */
export const WALL_BUILDERS: [number, number, number, number][] = resample(ROP_KRUNG.slice(10, 17), 0.9).flatMap(([x, z, h], i) =>
  [1.35, 0.55].map((off, j) => [x - Math.cos(h) * off, z + Math.sin(h) * off, h, j] as [number, number, number, number]).filter((_, j) => (i + j) % 2 === 0 || j === 0),
);

// ---- life on Bang Rak's fields at the first train (2439): farmers, buffalo, villagers watching, a few farmhouses
/** the people are there only on the held year, so they keep off the roads of 2439 (Charoen Krung, Bamrung Mueang), not
 *  the later ones */
const road1896 = (p: P) => Math.min(...[CHAROEN_KRUNG, BAMRUNG_MUEANG].flatMap((r) => r.slice(1).map((b, i) => segDist(p, r[i], b))));
const railStations = (fn: (x: number, z: number, rot: number, i: number, j: number) => [number, number, number][]) =>
  RAIL.slice(0, 5).flatMap((p, i, a) => {
    if (i === a.length - 1) return [];
    const q = a[i + 1];
    const rot = Math.atan2(q[0] - p[0], q[1] - p[1]);
    return [1 / 6, 1 / 2, 5 / 6].flatMap((u, j) => fn(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, rot, i, j));
  });
/** farmhouses beyond the plots, east and west: [x, z, rotation] */
export const RAIL_HOUSES: [number, number, number][] = railStations((x, z, rot, i, j) =>
  (i + j) % 2 === 0 ? [[x + 7.9, z, rot]] : [[x - 4.4, z, rot + Math.PI / 2]],
).filter(([x, z]) => roadDist([x, z]) > 0.8 && Math.hypot(x - HUA_LAMPHONG[0], z - HUA_LAMPHONG[1]) > 2.5);
/** farmers bent over the rice, in the plots: [x, z, facing] */
export const RAIL_FARMERS: [number, number, number][] = railStations((x, z, rot, i, j) =>
  [1.5, 3.1, 4.7].filter((_, k) => (i * 3 + j + k) % 3 !== 0).map((dx, k) => [x + dx + 0.25 - k * 0.1, z + ((k % 2) - 0.5) * 0.4, rot + k * 1.9] as [number, number, number]),
).filter(([x, z]) => road1896([x, z]) > 0.6);
/** buffalo ploughing a plot: [x, z, heading] */
export const RAIL_BUFFALO: [number, number, number][] = railStations((x, z, rot, i, j) =>
  (i + j) % 2 === 1 ? [[x + (j % 2 ? 3.1 : 4.7), z - 0.2, rot]] : [],
).filter(([x, z]) => road1896([x, z]) > 0.7);
/** villagers come out to watch the first train, along the dike on the far (west) side of the line, so none stands
 *  between it and the camera and none reads as riding on it: [x, z, i] */
export const RAIL_WATCHERS: [number, number, number][] = railStations((x, z, rot, i, j) =>
  [0, 1, 2].map((n) => [x - 2.2 - ((n + i + j) % 3) * 0.12, z + (n - 1) * 0.32, i * 9 + j * 3 + n] as [number, number, number]),
).filter(([x, z]) => road1896([x, z]) > 0.5 && Math.hypot(x - HUA_LAMPHONG[0], z - HUA_LAMPHONG[1]) > 1.6);
