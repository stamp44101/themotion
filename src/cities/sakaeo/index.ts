import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {SakaeoLandmarks} from './Landmarks';
import {ACTORS, HALL} from './actors';
import {
  ARMY_IN, BARAY, CAMP, CART_TRACK, COVER_AT, DISTRICT, GATE, KLONG, KLONG_W, MARKET, OLD_TOWN, PARK, PRASAT, R317, R33, R33_OLD, R3462, RAIL,
  RTOWN, SQUARE, STATION, STATION_HOUSE, TILE, WAT,
} from './places';
import {STORY} from './timeline';

// World origin = the twin ponds สระแก้ว–สระขวัญ (places.ts), 100 m/unit, +x east, +z south; the ponds, the station, the railway,
// Route 33, 3462, 317 and Khlong Phra Sathueng at true scale and place. The engine's `city` is the town between the ponds and the
// station (no wall, no moat): its ground clears and its houses go up in the village beat, the town spreads in the grow beat.
// Prasat Sdok Kok Thom (east edge) and the Rong Kluea market (south-east corner) are the two far places, on their real bearings
// (geo.ts). The giant, the prasat, the army, the diagonal railway and its trains, the flag, the market and the strollers are in
// Landmarks.tsx (the engine rail is axis-aligned only; the real line runs north-west to south-east).
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const alongPath = (pts: P[], step: number, r: number, year: number) => {
  const out: [number, number, number, number][] = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    for (let d = 0; d < len; d += step) out.push([ax + ((bx - ax) * d) / len, az + ((bz - az) * d) / len, r, year]);
  }
  return out;
};
const PARK_C: P = [(PARK.x0 + PARK.x1) / 2, (PARK.z0 + PARK.z1) / 2];
// the market's road: from Route 33 at the east edge down to Rong Kluea (opens with the market, 2537)
const R_MARKET: P[] = [[41.0, 20.0], [40.6, 16.8]];

/** the year the Overlay last asked yearAt for (see story.approxBefore) */
let lastY = 0;

export const SAKAEO: CityConfig = {
  id: 'sakaeo',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    // yearAt is STORY.yearAt; it also notes the year last asked for, so approxBefore below can tell the held
    // railway year (exact) from the grow span after it (no sourced year: ราว) -- the Overlay asks yearAt(t) first
    yearAt: (t: number) => (lastY = STORY.yearAt(t)),
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'สระแก้ว', sub: 'สระน้ำคู่ที่ทัพสยามแวะพัก'},
    finale: {kicker: 'ราว พ.ศ. 1595 – 2569', title: 'สระแก้ว', sub: 'ชายแดนบูรพา อารยธรรมโบราณ'},
    // ราว on every span without a sourced exact year: all before the railway (held, 8 Nov 2469: the inscription year, the
    // army and the กิ่งอำเภอ are not held) and the grow span after it (2470-2535) up to the province hold (1 Dec 2536)
    get approxBefore() {
      return lastY >= 1926 && lastY < 1927 ? 1926 : 1993;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // [x, z, height, radius]: the Pang Sida hills (Dong Phaya Yen–Khao Yai forest) along the north edge
    peaks: [
      [2, -43, 5, 5.5],
      [14, -44, 6, 5],
      [26, -45, 4.5, 4.5],
      [42, -43.5, 4.5, 4.5],
    ],
    rivers: [{path: KLONG, width: KLONG_W}],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 10,
      hz: 10,
      outline: OLD_TOWN,
      // no wall: these years only clear the town's ground, inside the village beat (the counter runs 1888-1915 there)
      moat: [1892.3, 1892.4],
      wall: [1892.3, 1892.4],
      gates: [1892.3, 1892.4],
      groundFrom: 1892.2,
    },
    gates: [],
    houses: {
      built: [1890, 35],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1960, 40],
      keepOut: [
        [WAT[0], WAT[1], 0.9],
        [SQUARE[0], SQUARE[1], 2.2],
        [HALL[0], HALL[1], 1.0],
        [STATION_HOUSE[0], STATION_HOUSE[1], 1.2],
        [DISTRICT[0], DISTRICT[1], 0.6],
      ],
    },
    villages: {
      centers: [[-18, 14], [-26, 4], [30, -26], [8, 26], [26, 30], [-10, 32]],
      built: [1890, 20],
    },
    forestCity: 1892.2,
    clearings: [
      // the cover's ground under the giant and the ponds' shore (open from the start)
      // the meadow under the giant, north-west of the ponds (open from the start; the callback stands on it again)
      [COVER_AT[0], COVER_AT[1], 11, -1e9],
      [COVER_AT[0] + 7, COVER_AT[1] + 8, 6, -1e9],
      [PARK_C[0], PARK_C[1], 3.6, -1e9],
      // the old track the army comes down, and its camp
      ...alongPath(ARMY_IN, 1.0, 1.6, -1e9),
      [CAMP[0], CAMP[1], 2.4, -1e9],
      // the sanctuary's ground and its baray (prasat beat, the counter runs 1046-1058)
      [PRASAT[0], PRASAT[1], 4.2, 1046],
      [(BARAY[0][0] + BARAY[2][0]) / 2, (BARAY[0][1] + BARAY[2][1]) / 2, 3.2, 1046],
      // the cart track into the village
      ...alongPath(CART_TRACK, 1.0, 1.0, 1888),
      // the railway (cleared on the held year), the station
      ...alongPath(RAIL, 1.0, 0.9, 1926),
      [STATION[0], STATION[1], 1.6, 1926],
      // the square (province beat) and Rong Kluea and its gate (market beat)
      [SQUARE[0], SQUARE[1], 2.4, 1993],
      [MARKET[0], MARKET[1], 3.6, 1994],
      [GATE[0], GATE[1], 1.6, 1994],
    ],
    paddies: [1895, 1940],
    sites: [
      [PARK_C[0], PARK_C[1], 3.2],
      [PRASAT[0], PRASAT[1], 3.4],
      [(BARAY[0][0] + BARAY[2][0]) / 2, (BARAY[0][1] + BARAY[2][1]) / 2, 2.6],
      [WAT[0], WAT[1], 0.8],
      [SQUARE[0], SQUARE[1], 1.9],
      [HALL[0], HALL[1], 0.9],
      [STATION_HOUSE[0], STATION_HOUSE[1], 0.9],
      [MARKET[0], MARKET[1], 2.8],
      [GATE[0], GATE[1], 1.2],
    ],
    footprints: [
      ...RAIL.slice(1).map((b, i) => ({fp: {band: [RAIL[i], b, 0.7] as [P, P, number]}, label: `railway ${i}`})),
    ],
    openGround: [
      // the meadow north-west of the ponds where the giant stands (cover and callback): never built over
      {x0: COVER_AT[0] - 12, x1: COVER_AT[0] + 13, z0: COVER_AT[1] - 13, z1: COVER_AT[1] + 12},
      // the park round the ponds
      {x0: PARK.x0 - 0.6, x1: PARK.x1 + 0.6, z0: PARK.z0 - 0.6, z1: PARK.z1 + 0.6},
      // the historical park round Prasat Sdok Kok Thom and its baray, wide, so the town's grid stays well west of it (the real
      // site is in the fields of อ.โคกสูง, far from any town)
      {x0: 36.5, x1: 50, z0: -16, z1: 3.5},
      // Rong Kluea and the border gate
      {x0: 36.5, x1: 47.5, z0: 9.6, z1: 16.6},
      // the square by the district office
      {x0: SQUARE[0] - 2.4, x1: SQUARE[0] + 2.4, z0: SQUARE[1] - 2.4, z1: SQUARE[1] + 2.4},
    ],
    urban: {from: 1927, rate: 2.0},
    // the whole tile: outside the box the engine gives paddies urban = Infinity and ramp() a NaN colour (white squares)
    urbanBox: {x0: -34, x1: 50, z0: -40, z1: 40},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(R33_OLD, 0.5, 1900),
      ...segs(RTOWN, 0.5, 1927),
      ...segs(R33, 0.8, 1950, 0.4),
      ...segs(R3462, 0.6, 1962, 0.3),
      ...segs(R317, 0.6, 1966, 0.3),
      ...segs(R_MARKET, 0.55, 1994),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1e9, 1e9],
    finale: 'lanterns',
    // lanterns rise over the historical park ~20 units west of (behind) the prasat, as the closing camera sees it, and stay
    // clear of the subject; spread 0.55 keeps them inside the park and the frame
    finaleAt: [26, -2],
    finaleSpread: 0.55,
    life: {
      buffalo: [
        {x: -18, z: 16, r: 3, count: 4, from: 1895, to: 1990},
        {x: 8, z: 28, r: 3, count: 3, from: 1895, to: 2026},
      ],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: SakaeoLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_sakaeo.wav',
  sky: {
    top: [
      [1000, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1000, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1000, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1880) / 60))),
  gloom: () => 0,
};
