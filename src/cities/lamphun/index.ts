import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {LamphunLandmarks} from './Landmarks';
import {ACTORS, CITY_HOUSES, atAlong} from './actors';
import {
  ARMY_LANE, BOAT_LANE, BYPASS, CHAMA, CHAROEN, CMROAD, COVER_AT, COVER_H, GATE_N, GATE_S, KUANG, KUANG_W, KU_KUT, LANDING, MOAT,
  MONUMENT, NRIE, NRIE_GATE, OLD_CITY, PASANG, R11, R114, R116, RAIL, RAIL_BRIDGE, STATION, THA_NANG, TILE, WAT_CHANG_RONG, WAT_MAHAWAN,
  WAT_PHRA_THAT,
} from './places';
import {STORY} from './timeline';

// World origin = Wat Phra That Hariphunchai (places.ts), 100 m/unit, +x east, +z south, true scale and place. The engine's
// `city` is the conch-shaped old city on its real outline: the wall goes up in the city beat. The moat is not the engine's
// (it would follow the wall 1.4 units out and run into the Kuang): Landmarks.tsx digs it round from the Kuang on its real line,
// and `sites` keep everything generated off it. The Kuang is the city's east moat. The rail line, the Kuang rail bridge,
// the station, the estate, the boats and the festival are in Landmarks.tsx. At the cover the plain is forest and paddy, with
// the giant queen on it drawing the city.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const alongPath = (pts: P[], step: number, r: number, year: number, off: [number, number] = [0, 0]) => {
  const out: [number, number, number, number][] = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    for (let d = 0; d < len; d += step) out.push([ax + ((bx - ax) * d) / len + off[0], az + ((bz - az) * d) / len + off[1], r, year]);
  }
  return out;
};
const moatSites = alongPath(MOAT, 0.3, 0.3, 0).map(([x, z, r]) => [x, z, r] as [number, number, number]);
// the rail corridor, with a gap where the line crosses the Kuang on its bridge
const railBands = RAIL.slice(1).flatMap((b, i) => {
  const a = RAIL[i];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const u = ((RAIL_BRIDGE[0] - a[0]) * (b[0] - a[0]) + (RAIL_BRIDGE[1] - a[1]) * (b[1] - a[1])) / (len * len);
  const near = Math.hypot(a[0] + (b[0] - a[0]) * u - RAIL_BRIDGE[0], a[1] + (b[1] - a[1]) * u - RAIL_BRIDGE[1]) < 0.5 && u > 0 && u < 1;
  const at = (v: number): P => [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v];
  const parts: [P, P][] = near ? [[a, at(u - 1.0 / len)], [at(u + 1.0 / len), b]] : [[a, b]];
  return parts.map(([p, q], j) => ({fp: {band: [p, q, 0.5] as [P, P, number]}, from: 1916, label: `rail ${i}.${j}`}));
});

export const LAMPHUN: CityConfig = {
  id: 'lamphun',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt: STORY.yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ลำพูน', sub: 'นครหริภุญชัย ของพระนางจามเทวี'},
    finale: {kicker: 'นครหริภุญชัย ริมแม่น้ำกวง', title: 'ลำพูน', sub: 'พระธาตุเด่น พระรอดขลัง ลำไยดัง'},
    approxBefore: 1924,
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    peaks: [],
    rivers: [{path: KUANG, width: KUANG_W}],
    bridges: [
      {at: atAlong(KUANG, [2.1, 4.46]), year: 1940, modernYear: 1975},
      {at: atAlong(KUANG, [38.19, -35.37]), year: 1965, modernYear: 1990},
    ],
    trains: [],
    noMoat: true,
    city: {
      // the engine stands its four corner bastions at (+-hx, +-hz): on this conch outline the only places they land on the
      // wall are the middle of the north and south walls, so the two pairs merge into one bastion on each
      hx: 0.05,
      hz: 4.85,
      outline: OLD_CITY,
      moat: [669, 760],
      wall: [770, 880],
      gates: [850, 900],
      groundFrom: 669,
    },
    gates: [
      {x: GATE_N[0], z: GATE_N[1], rot: Math.PI / 2 - 0.1, width: 0.7},
      {x: GATE_S[0], z: GATE_S[1], rot: Math.PI / 2 + 0.3, width: 0.7},
      {x: THA_NANG[0], z: THA_NANG[1], rot: 0, width: 0.7},
      {x: -3.2, z: -1.45, rot: 0.15, width: 0.7},
    ],
    houses: {
      // the town inside the wall is Landmarks.tsx's own (CITY_HOUSES): the engine's grid needs a rectangle
      built: [1e9, 0],
      modern: [1955, 60],
      keepOut: [
        [WAT_PHRA_THAT[0] + 0.2, WAT_PHRA_THAT[1], 1.5],
        [WAT_CHANG_RONG[0], WAT_CHANG_RONG[1], 0.6],
        [MONUMENT[0], MONUMENT[1], 0.8],
      ],
    },
    villages: {
      centers: [[-22, -12], [-26, 18], [10, 22], [26, -30], [-12, 30], [28, 8], [-28, -32], [4, 36], [-4, -24], [32, 34]],
      built: [720, 300],
    },
    forestCity: 669,
    clearings: [
      // the plain the cover's queen stands on, and her side of the Kuang
      [COVER_AT[0], COVER_AT[1], COVER_H * 0.2, -1e9],
      [COVER_AT[0] + 4, COVER_AT[1] + 3, 3.2, -1e9],
      // the city site and the landing below it, open before the founding (the queen draws it on bare ground)
      [-1, 0, 6.5, -1e9],
      [LANDING[0] - 0.6, LANDING[1], 1.4, -1e9],
      // both banks of the Kuang where the boats come up
      ...alongPath(BOAT_LANE, 0.9, 1.5, -1e9),
      // the Lanna army's road down to the north gate
      ...alongPath(ARMY_LANE, 0.9, 2.6, 1200),
      // Ku Kut's ground and Wat Mahawan
      [KU_KUT[0] - 0.6, KU_KUT[1] + 0.3, 2.6, 760],
      [WAT_MAHAWAN[0] + 0.3, WAT_MAHAWAN[1], 1.2, 760],
      // the rail corridor and the station yard
      ...alongPath(RAIL, 1.0, 0.8, 1916),
      [STATION[0], STATION[1], 1.6, 1916],
      // the estate's ground
      [NRIE.x0 + 5.7, NRIE.z0 + 8.5, 9.5, 1980],
    ],
    paddies: [700, 1300],
    sites: [
      [WAT_PHRA_THAT[0] - 0.1, WAT_PHRA_THAT[1], 1.4],
      [WAT_PHRA_THAT[0] + 1.05, WAT_PHRA_THAT[1], 0.6],
      [KU_KUT[0], KU_KUT[1] + 0.1, 1.05],
      [KU_KUT[0] - 1.31, KU_KUT[1] + 0.74, 0.5],
      [WAT_CHANG_RONG[0], WAT_CHANG_RONG[1], 0.45],
      [WAT_MAHAWAN[0] + 0.35, WAT_MAHAWAN[1] - 0.1, 0.6],
      [MONUMENT[0], MONUMENT[1], 0.6],
      [STATION[0], STATION[1], 1.4],
      ...moatSites,
    ],
    footprints: [
      ...railBands,
      ...CITY_HOUSES.map((h, j) => ({fp: {rect: [h.x, h.z, 0.5, 0.46] as [number, number, number, number]}, from: h.built, label: `town house ${j}`})),
    ],
    openGround: [
      // the estate's ground is the estate's own factories (Landmarks.tsx), not generated sprawl
      NRIE,
      // the station yard
      {x0: STATION[0] - 1, x1: STATION[0] + 1.6, z0: STATION[1] - 1.6, z1: STATION[1] + 1.6},
      // Ku Kut's temple ground
      {x0: -14, x1: -8.5, z0: -6, z1: -1.5},
    ],
    urban: {from: 1925, rate: 1.4},
    // a low provincial town: no towers
    sprawl: {height: 0.55, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(CHAROEN, 0.5, 1926, 0.5),
      ...segs(CMROAD, 0.6, 1928, 0.5),
      ...segs(CHAMA, 0.6, 1934, 0.5),
      ...segs(R114, 0.6, 1940, 0.5),
      ...segs(PASANG, 0.6, 1946, 0.5),
      ...segs(R116, 0.6, 1955, 0),
      ...segs(R11, 0.8, 1965, 0.3),
      ...segs(BYPASS, 0.7, 1978, 0.3),
      ...segs(NRIE_GATE.slice(0, 2), 0.5, 1983),
    ],
    ringRoadYear: 1e9,
    cars: [1935, 2026],
    boats: [1e9, 1e9],
    finale: 'lanterns',
    life: {
      buffalo: [
        {x: -20, z: 10, r: 3, count: 4, from: 700, to: 1990},
        {x: 20, z: 18, r: 3, count: 3, from: 700, to: 1970},
        {x: -16, z: -30, r: 3, count: 4, from: 700, to: 2026},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: LamphunLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_lamphun.wav',
  sky: {
    top: [
      [600, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [600, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[600, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.35 * (1 - Math.min(1, Math.max(0, (Y - 669) / 200))),
  gloom: () => 0,
};
