// Real positions (cloud's OSM pull, docs/briefs/yala_onep/): world units at 100 m/unit, +x east, +z south, origin
// ศาลหลักเมืองยะลา (6.54117 N, 101.28040 E, OSM node 2814747825). Pure data so actors.ts, timeline.ts, geo.ts and
// Landmarks.tsx share it. The Pattani river, the railway, the station, the mosque and the ring-and-radial streets are at true
// place; the cave temple (6.5 km W) and Betong / Aiyoeweng (~88 km SSW) are the two far places, drawn at the tile's west and
// south edges on their real bearings from the pillar, with open ground between them and the town.
export type P = [number, number];
export const M_PER_UNIT = 100;

export const TILE = {x0: -40, x1: 34, z0: -40, z1: 38};

/** the city pillar shrine (origin) */
export const PILLAR: P = [0, 0];

// ---- the Pattani river (OSM way 37273091 + 482772754, simplified to 50 m): in from the south-west, a loop west of the
// centre, north round the town, out at the north edge. Clipped at the tile edges.
export const RIVER_W = 0.9;
export const RIVER: P[] = [
  [-40.0, 33.6], [-36.8, 31.3], [-33.6, 20.8], [-25.0, 19.8], [-22.7, 18.9], [-21.0, 16.8], [-21.6, 13.0], [-27.0, 11.0],
  [-29.1, 5.0], [-33.4, 2.6], [-33.6, 0.1], [-32.2, -0.7], [-25.2, 0.1], [-18.6, 3.7], [-17.1, 3.7], [-14.7, 2.0],
  [-14.0, -0.2], [-15.3, -4.5], [-15.6, -13.7], [-14.5, -18.1], [-12.5, -20.1], [-8.5, -20.4], [-6.7, -21.5], [-6.2, -24.1],
  [-7.1, -26.8], [-5.7, -28.9], [-3.0, -28.8], [-0.6, -27.0], [-0.7, -24.8], [-2.8, -22.5], [-0.9, -20.5], [0.6, -21.2],
  [2.5, -24.6], [3.2, -31.0], [5.8, -30.5], [9.1, -27.6], [10.6, -28.0], [13.8, -33.3], [16.2, -35.4], [16.5, -37.6],
  [15.5, -39.2], [14.6, -40.0],
];

// ---- the southern railway (OSM ทางรถไฟสายใต้), NW -> SE; the station (OSM node 3107851976) on its south-west side
export const RAIL: P[] = [[2.3, -40.0], [17.3, -16.5], [34.0, -7.95]];
/** where the line crosses the Pattani (a girder bridge) */
export const RAIL_BRIDGE: P = [10.05, -27.85];
/** the platform point on the line, and the station hall 1.3 units off it toward the town */
export const STATION_STOP: P = [14.16, -21.4];
export const STATION: P = [13.07, -20.7];
/** the line's heading at the station (rotation about y, as atan2(dx, dz) of the NW->SE direction) */
export const RAIL_ROT = Math.atan2(15.0, 23.5);

/** มัสยิดกลางประจำจังหวัดยะลา (OSM node 14245553136) */
export const MOSQUE: P = [15.8, -27.5];
/** ศาลากลางจังหวัดยะลา (OSM way 1571059213), in the inner ring */
export const HALL: P = [1.0, 1.2];
/** สวนขวัญเมือง (OSM way 1544864915) west of the pillar */
export const KWAN_PARK: P = [-5.8, 0.1];

// ---- the spider web: three rings round the pillar and eight radials (OSM: วงเวียน 1, ถนนวงเวียน 3, สิโรรส, พิพิธภักดี,
// สุขยางค์, ผังเมือง 4, เทศบาล 1), stylised to even rings
export const RINGS = [0.75, 2.1, 4.0];
/** radial bearings in degrees from north toward east, and how far each runs (units) */
export const RADIALS: [number, number][] = [
  [0, 12.5], [32, 22], [90, 13], [135, 12], [180, 15], [225, 11.5], [270, 11.5], [315, 12],
];
export const dirOf = (deg: number): P => [Math.sin((deg * Math.PI) / 180), -Math.cos((deg * Math.PI) / 180)];
/** the ring polygon (n sides) at radius r, closed */
export const ringPts = (r: number, n = 20): P[] =>
  Array.from({length: n + 1}, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [Math.sin(a) * r, -Math.cos(a) * r] as P;
  });

// ---- the cover: the gilt city pillar at legend scale and the golden web at 5x the real plan
export const COVER_S = 20;
export const WEB_SCALE = 5;

// ---- far place 1: วัดคูหาภิมุข (วัดหน้าถ้ำ), really 6.5 km W (bearing 257); a limestone hill at the west edge
export const CAVE_HILL: P = [-37.4, 10.2];
/** the open cave mouth on the hill's east face, where the reclining Buddha lies (facing east) */
export const CAVE: P = [-33.2, 10.0];
/** the pilgrims' path from the south up to the cave, west of the river's reach (it never crosses the water) */
export const PILGRIM_PATH: P[] = [[-29.4, 17.0], [-29.8, 15.0], [-30.6, 12.8], [-31.4, 11.2], [-32.0, 10.4]];

// ---- the first town (ราว 2350s): on the north bank where the river runs west, toward the old town near ภูเขายะลา
export const OLD_TOWN_C: P = [-24.0, -4.4];
export const LANDING: P = [-23.8, -0.3];
/** boats come up the river (from Pattani, downstream to the north) on its centreline and stop in the channel at the landing */
export const BOAT_LANE: P[] = [[-15.3, -4.5], [-14.0, -0.2], [-14.7, 2.0], [-17.1, 3.7], [-18.6, 3.7], [-22.5, 1.57], [-23.6, 0.97]];
/** the first town's Malay stilt houses on the north bank (hand-placed, with footprints) */
export const OLD_HOUSES: P[] = [
  [-26.6, -1.6], [-25.0, -1.9], [-22.4, -1.4], [-21.0, -1.9], [-26.0, -3.6], [-24.4, -3.9], [-22.6, -3.4], [-20.8, -3.8],
  [-25.4, -5.8], [-23.2, -5.6], [-21.4, -5.9],
];
/** its wooden mosque with a tiered roof, at the back of the town */
export const OLD_MOSQUE: P = [-24.0, -7.6];

// ---- the tin workings in the eastern hills (Raman lies ESE of Yala); no named pin
export const MINE: P = [25.2, 12.4];

// ---- far place 2: Betong and the Aiyoeweng skywalk, really ~88 km SSW (bearing 195); hills along the south edge
// The skywalk stands 1.6 units from the south edge: 218 deg from the pillar (real 195) and 170 deg from the cave (real 191),
// as far south as the tile goes inside check_story's 30 deg; 30 units of forest lie between it and the town.
export const SKYWALK: P = [-28.5, 36.4];
export const BETONG_HILLS: [number, number, number, number][] = [
  [-28.5, 37.2, 6.0, 3.4],
  [-34.5, 37.6, 4.4, 2.6],
  [-22.0, 37.6, 5.0, 3.0],
  [-16.0, 37.8, 3.8, 2.4],
];

// ---- the payoff: the hero comes back as the lit web over the real roads
export const CALLBACK_AT: P = [0, 0];
