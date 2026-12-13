// Real positions (cloud's map, docs/briefs/kamphaengphet_onep/README.md and its geojson): world units at 100 m/unit, +x
// east, +z south, origin วัดพระแก้ว (16.48839, 99.51775, OSM node 12784783296), the royal temple at the middle of the walled
// old city on the Ping's north-east bank. Pure data so actors.ts, timeline.ts, geo.ts and Landmarks.tsx share it. Everything
// is at true scale and true place: the walled city (OSM moat relation 3396694), the forest temples (อรัญญิก) on the laterite
// rise north of it, Nakhon Chum across the Ping (south-west bank), today's town south-east of the walls.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -32, x1: 30, z0: -32, z1: 44};

// ---- the Ping (OSM way 40138034), ~200-250 m of water here: in from the north edge, south-east past the walls (on its
// north-east bank) and Nakhon Chum (south-west bank), then south through today's town, out at the south edge
export const PING: P[] = [
  [-23.19, -32.0], [-22.96, -29.99], [-24.22, -14.14], [-23.93, -12.26], [-20.25, -8.29], [-17.06, -6.12], [-13.89, -3.1],
  [-10.54, 2.27], [-4.61, 5.96], [-0.95, 9.07], [5.79, 17.49], [6.42, 18.83], [7.7, 25.98], [7.64, 27.92], [7.29, 29.95],
  [3.66, 39.87], [4.17, 44.0],
];
export const PING_W = 2.3;
/** คลองสวนหมาก (OSM ways 253349883 + 198596403), ~40 m: in from the west edge, through Nakhon Chum, into the Ping */
export const SUAN_MAK: P[] = [
  [-32.0, 16.77], [-31.39, 16.88], [-30.98, 15.35], [-30.11, 14.29], [-29.27, 13.89], [-28.19, 14.5], [-27.31, 14.31],
  [-24.66, 11.29], [-25.28, 10.42], [-27.76, 9.2], [-25.72, 6.78], [-26.01, 3.77], [-23.49, 1.14], [-22.84, 1.24], [-21.31, 2.33],
  [-21.14, 2.83], [-21.23, 3.27], [-22.63, 4.07], [-22.84, 5.43], [-20.71, 4.73], [-19.99, 4.79], [-19.8, 5.49], [-20.15, 6.48],
  [-19.75, 7.36], [-16.17, 7.26], [-12.19, 9.03], [-9.7, 8.71], [-8.74, 7.41], [-8.34, 7.38], [-6.4, 9.0], [-3.4, 10.9],
  [-1.2, 11.2],
];
export const SUAN_MAK_W = 0.42;

// ---- the walled city (OSM moat relation 3396694; the imagery): a long wedge ~2.4 km along the Ping, 0.4-0.8 km wide
export const OLD_CITY: P[] = [
  [-9.2, -5.5], [-5.2, -5.3], [-0.9, -4.1], [1.5, -3.6], [4.8, -3.3], [7.4, -1.8], [9.5, -0.6], [12.6, 2.6], [13.4, 3.0],
  [8.9, 6.7], [-0.1, 1.9], [-2.8, 0.5], [-7.0, -1.9], [-10.0, -3.5],
];
/** the moat outside the north and east walls (OSM), from the west corner round to the south-east corner */
export const MOAT: P[] = [
  [-10.9, -3.7], [-10.0, -6.2], [-5.2, -6.1], [-0.9, -4.9], [1.5, -4.4], [4.8, -4.1], [7.8, -2.5], [10.0, -1.2], [13.1, 2.0],
  [14.3, 2.9], [9.4, 7.6],
];
export const WAT_PHRA_KAEO: P = [0.0, 0.0]; // OSM node 12784783296
export const WAT_PHRA_THAT: P = [2.75, 0.97]; // วัดพระธาตุ (in the walls), OSM node 4133355890
export const SA_MON: P = [-0.23, -2.36]; // สระมน, the palace site, OSM node 14045689884
export const PHOM_PHET: P = [-4.4, -4.7]; // ป้อมเพชร on the north wall, OSM node 12787055640
export const PILLAR: P = [-1.62, -1.56]; // ศาลหลักเมือง, OSM node 6452321280
export const ISUAN: P = [7.14, 1.71]; // ศาลพระอิศวร, OSM node 6452287262

// ---- the forest temples (อรัญญิก) on the laterite rise north of the walls
export const WAT_CHANG_ROP: P = [-8.52, -16.05]; // OSM node 739820312
export const WAT_SI_IRIYABOT: P = [-3.4, -14.21]; // OSM node 739818593
export const WAT_PHRA_NON: P = [-3.13, -11.76]; // OSM node 4133352491
export const WAT_SINGH: P = [-4.2, -15.45]; // OSM node 4133352089
export const WAT_AWAT_YAI: P = [0.73, -21.85]; // OSM node 4133342790
/** the aranyik forest (imagery: the wooded block north of the walls, ~1.5 x 1.6 km) */
export const ARANYIK: P[] = [[-12.6, -9.6], [-4.0, -8.6], [2.0, -11.0], [3.4, -22.0], [-2.0, -25.0], [-11.0, -22.0], [-13.6, -14.0]];

// ---- Nakhon Chum, across the Ping
export const NAKHON_CHUM: P = [-8.0, 10.63]; // วัดพระบรมธาตุ นครชุม, OSM way 530434055
export const THUNG_SETTHI: P = [-16.0, 16.4]; // ป้อมทุ่งเศรษฐี, OSM way 558615260
/** the landing below Nakhon Chum on the Ping's south-west bank */
export const CHUM_LANDING: P = [-6.9, 6.3];

// ---- today's town on the east bank, south of the walls (imagery)
export const TOWN: P[] = [
  [4.0, 8.5], [9.5, 7.5], [13.5, 5.5], [18.0, 7.0], [23.0, 10.0], [24.0, 20.0], [22.0, 28.0], [16.0, 32.0], [10.5, 31.0],
  [9.5, 24.0], [9.0, 18.0], [7.6, 12.0],
];
/** the river front of the town (the market, the festival's parade street) */
export const RIVERFRONT: P = [9.6, 16.0];

// ---- roads (OSM)
/** ถนนกำแพงเพชร (101): from Phahonyothin over the Ping bridge to the walls' south gate */
export const R101: P[] = [[-22.88, 15.23], [-3.75, 15.86], [-1.36, 13.41], [1.83, 9.91], [5.14, 6.18], [6.0, 5.7]];
/** ถนนราชดำเนิน 1: south from the walls through the town */
export const RAJ1: P[] = [[7.6, 6.4], [8.66, 7.44], [8.7, 7.99], [9.84, 11.68], [10.38, 13.52], [11.5, 17.55], [11.83, 18.94], [12.12, 29.13], [12.7, 31.72], [14.66, 34.37]];
/** ถนนเจริญสุข (115): east from the town */
export const CHAROEN: P[] = [[11.5, 17.55], [14.01, 16.98], [18.95, 16.63], [21.25, 16.47], [30.0, 15.7]];
/** the bypass (112), south: over the Ping */
export const BYPASS_S: P[] = [[16.26, 34.4], [12.93, 36.37], [5.11, 38.81], [1.22, 40.03], [-0.27, 40.52], [-7.76, 42.89], [-11.2, 44.0]];
/** the bypass (112), north and east */
export const BYPASS_N: P[] = [[1.81, -32.0], [12.19, -23.6], [19.49, -12.75], [22.24, -8.44], [24.47, -5.38], [30.0, 3.06]];
/** ถนนพหลโยธิน (1) down the west side */
export const R1: P[] = [[-19.4, 44.0], [-20.0, 41.75], [-23.6, 27.67], [-23.24, 22.03], [-22.89, 15.37], [-22.75, 11.95], [-25.18, 8.17], [-27.6, 6.5], [-31.83, 2.97], [-32.0, 2.5]];

// ---- the cover: the laterite elephant at legend scale on the plain north-east of the walls, head to the west (the Ping)
export const COVER_AT: P = [5.5, -14.5];
export const COVER_L = 34;

// ---- the relic: the boats bring the relics down the Ping to Nakhon Chum's landing (1900 BE)
export const RELIC_LANE: P[] = [[-17.4, -6.4], [-14.2, -3.4], [-11.6, 0.8], [-9.6, 3.0], [-7.2, 4.9]];

// ---- the wall: the laterite pits on the rise north of the walls, the carrying path down to the north wall
export const PITS: P[] = [[-6.6, -10.6], [-3.6, -9.8], [-8.6, -9.0]];
export const CARRY: P[] = [[-6.6, -10.6], [-6.0, -8.8], [-5.4, -7.8]];
/** the plank bridge over the moat from the carriers' drop to the wall */
export const PLANKS: [P, P] = [[-5.4, -7.9], [-4.75, -5.0]];

// ---- the timber: teak rafts down the Ping past the walls and Nakhon Chum
export const RAFT_LANE: P[] = [[-23.0, -32.0], [-23.0, -28.0], [-24.0, -14.4], [-20.4, -8.5], [-14.0, -3.3], [-10.6, 2.0], [-4.7, 5.8], [-0.9, 8.9], [5.6, 17.3], [7.5, 26.0], [7.2, 29.8], [3.8, 39.6], [4.1, 44.0]];

// ---- the royal boats (2449): up the Ping from the south to the town's landing
export const ROYAL_LANE: P[] = [[7.3, 29.4], [7.6, 26.0], [6.4, 19.0], [5.0, 16.4]];
export const ROYAL_LANDING: P = [6.6, 15.5];
