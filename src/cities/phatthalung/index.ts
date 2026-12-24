import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {PhatthalungLandmarks} from './Landmarks';
import {ACTORS, CHAI_HUTS, LAMPAM_HUTS, TRAIN, chaiHut, crowdAt, lampamHut} from './actors';
import {
  BRIDGE, CALLBACK_AT, CHAIBURI, COVER_AT, KHLONG_LAMPAM, KHLONG_W, LAKE_N, LAKE_S, LAKE_W, LAMPAM, OK_THALU, PILLAR, R4047,
  R4048, R41, RAIL_X, RAMET, STAGE, STAR_FORT, STATION, THALE_NOI, THALE_NOI_C, THA_SAMET, TILE, TOWN, WANG, WAT_KHUHA, WAT_WANG,
} from './places';
import {STORY} from './timeline';

// World origin = ศาลากลางจังหวัดพัทลุง (places.ts), 150 m/unit, +x east, +z south. Today's town at คูหาสวรรค์ is the
// engine's `city` (no wall, no moat): its ground clears and its houses go up when the town moves to the railway (2467, the
// rail beat), and it spreads round เขาอกทะลุ in the grow beat. The two older town sites (เขาชัยบุรี in its ring of hills to
// the north, บ้านลำปำ on the lake shore to the east) are hand-built in Landmarks.tsx. The lake is two bands (rivers[0] south
// of the bridge carries the generic boats, rivers[1] north of it); ทะเลน้อย and คลองท่าเสม็ด are flat water in Landmarks.
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));
const HOLDS = [2007, 2021];

// The engine has only `approxBefore` (ราว when Y < it). Every span here is approximate; only the two held years and the
// landing on today are exact, so remember the last year the overlay asked for and answer -1e9 (no ราว) there, 1e9 elsewhere.
let lastY = 1600;
const yearAt = (t: number) => {
  lastY = STORY.yearAt(t);
  return lastY;
};
const story = {
  captions: STORY.captions,
  eras: STORY.eras,
  yearAt,
  beat: STORY.beat,
  beats: STORY.beats,
  intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'พัทลุง', sub: 'เมืองโนรา ริมทะเลสาบสงขลา'},
  finale: {kicker: 'ราว พ.ศ. 2172 – 2569', title: 'พัทลุง', sub: 'เมืองหนังโนรา อู่นาข้าว'},
  get approxBefore() {
    const exact = HOLDS.some((h) => Math.abs(lastY - h) < 0.5) || lastY >= 2025.5;
    return exact ? -1e9 : 1e9;
  },
  duration: STORY.duration,
};

export const PHATTHALUNG: CityConfig = {
  id: 'phatthalung',
  look: 'shader',
  story,
  layout: {
    tile: TILE,
    // [x, z, height, radius]: the ring of hills round เมืองชัยบุรี (OSM peaks; เขาชัยบุรี 360 m), and the two small hills of
    // วัดคูหาสวรรค์ north of today's town. เขาอกทะลุ itself is hand-modelled (Landmarks.tsx): its arch is not a gaussian.
    peaks: [
      [-15.5, -37.0, 4.6, 3.0],
      [-22.0, -31.0, 3.8, 3.4],
      [-24.0, -43.0, 4.4, 3.4],
      [-18.6, -50.4, 4.0, 2.8],
      [-12.4, -54.6, 3.2, 2.4],
      [-1.4, -6.6, 1.0, 0.8],
      [1.4, -6.8, 0.9, 0.7],
    ],
    rivers: [
      {path: LAKE_S, width: LAKE_W},
      {path: LAKE_N, width: LAKE_W},
      {path: KHLONG_LAMPAM, width: KHLONG_W},
    ],
    bridges: [],
    rail: {axis: 'z', pos: RAIL_X, open: [1911.4, 1912.8], station: STATION, stationYear: 1913},
    trains: [TRAIN],
    noMoat: true,
    noWall: true,
    city: {
      hx: 8.6,
      hz: 8.2,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the rail beat (counter 1911-1925)
      moat: [1923.4, 1923.5],
      wall: [1923.4, 1923.5],
      gates: [1923.4, 1923.5],
      groundFrom: 1923.2,
    },
    gates: [],
    houses: {
      built: [1923.6, 60],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1962, 45],
      keepOut: [
        [WAT_KHUHA[0], WAT_KHUHA[1], 1.0],
        [PILLAR[0], PILLAR[1], 0.8],
        [STATION[0], STATION[1], 1.2],
      ],
    },
    villages: {
      centers: [[-20, 8], [-22, -16], [36, 6], [44, -22], [30, 14], [48, 14], [-4, 20], [6, -30], [44, -30]],
      built: [1700, 60],
    },
    forestCity: 1923.2,
    clearings: [
      // the cover's plain under the giant (open from the start)
      [COVER_AT[0], COVER_AT[1], 9, -1e9],
      // the Chaiburi town ground, the fort and the builders' track to the hill foot
      [CHAIBURI[0], CHAIBURI[1], 4.6, -1e9],
      [STAR_FORT[0], STAR_FORT[1], 3.2, -1e9],
      [CHAIBURI[0] - 3.4, CHAIBURI[1] - 1.2, 2.4, -1e9],
      // the stand at the canal
      [THA_SAMET[0], THA_SAMET[1] - 2.6, 4.6, -1e9],
      [THA_SAMET[0], THA_SAMET[1] + 3.2, 4.6, -1e9],
      [THA_SAMET[0] + 4, THA_SAMET[1] + 4.8, 2.2, -1e9],
      // the Lampam shore (lampam beat), the palaces (wang beat)
      [LAMPAM[0], LAMPAM[1], 3.8, 1800.5],
      [WAT_WANG[0], WAT_WANG[1], 1.6, 1800.5],
      [WANG[0], WANG[1], 2.6, 1867],
      [60.2, -1.2, 1.4, 1800.5],
      [59.4, 1.6, 2.4, 1800.5],
      [57.0, -1.4, 2.0, 1800.5],
      // the lower canal's banks, where the trade boats tie up
      ...KHLONG_LAMPAM.slice(3).flatMap(([x, z], i, a) => {
        const n = a[i + 1];
        return n ? [0, 0.5].map((u) => [x + (n[0] - x) * u, z + (n[1] - z) * u, 2.2, 1800.5] as [number, number, number, number]) : [];
      }),
      // the mountain's foot, the stage and the giant's ground, Thale Noi's shore and the bridgehead
      [OK_THALU[0], OK_THALU[1], 6.2, -1e9],
      [STAGE[0], STAGE[1] + 1.2, 4.4, -1e9],
      [CALLBACK_AT[0], CALLBACK_AT[1], 4.6, -1e9],
      [THALE_NOI_C[0], THALE_NOI_C[1], 8.4, -1e9],
      [BRIDGE[0][0] + 1, BRIDGE[0][1], 2.0, -1e9],
      // the lake's northern reach under the bridge
      ...[34, 38, 42, 46, 50, 54, 58, 61].flatMap((x) => [-58, -54.5, -51, -47.5, -44, -40.5].map((z) => [x, z, 2.9, -1e9] as [number, number, number, number])),
      [LAMPAM[0] - 2, LAMPAM[1] + 1.4, 4.4, 1800.5],
    ],
    paddies: [1650, 1900],
    sites: [
      [OK_THALU[0], OK_THALU[1], 5.4],
      [STAGE[0], STAGE[1], 1.9],
      [CALLBACK_AT[0], CALLBACK_AT[1], 3.6],
      [COVER_AT[0], COVER_AT[1], 7.5],
      [CHAIBURI[0], CHAIBURI[1] + 0.6, 3.6],
      [STAR_FORT[0], STAR_FORT[1], 2.6],
      [LAMPAM[0] + 0.3, LAMPAM[1] - 0.3, 3.4],
      [WAT_WANG[0], WAT_WANG[1], 1.2],
      [WANG[0] - 0.4, WANG[1] - 0.2, 2.3],
      [THALE_NOI_C[0], THALE_NOI_C[1], 7.4],
      [THA_SAMET[0], THA_SAMET[1], 6.0],
      ...[34, 38, 42, 46, 50, 54, 58, 61].flatMap((x) => [-58, -54.5, -51, -47.5, -44, -40.5].map((z) => [x, z, 2.9] as [number, number, number])),
    ],
    footprints: [
      ...Array.from({length: CHAI_HUTS}, (_, j) => ({fp: {rect: [...chaiHut(j), 0.7, 0.9] as [number, number, number, number]}, from: 1626, label: `Chaiburi hut ${j}`})),
      ...Array.from({length: LAMPAM_HUTS}, (_, j) => ({fp: {rect: [...lampamHut(j), 0.7, 0.9] as [number, number, number, number]}, from: 1803, label: `Lampam house ${j}`})),
      ...Array.from({length: 30}, (_, i) => ({fp: {rect: [...crowdAt(i), 0.3, 0.3] as [number, number, number, number]}, from: 2020, label: `Nora crowd ${i}`})),
    ],
    openGround: [
      // the mountain and the stage below it, the giant's plain
      {x0: 8, x1: 24, z0: -24, z1: -4},
      // the cover's plain
      {x0: 22, x1: 38, z0: -27, z1: -13},
      // Chaiburi's ring of hills and the Tha Samet stand: no town there today
      {x0: -30, x1: 4, z0: -64, z1: -30},
      // Thale Noi and the bridge's shore
      {x0: 14, x1: 75, z0: -62, z1: -34},
      // the Lampam shore and the palaces
      {x0: 48, x1: 62, z0: -8, z1: 2},
    ],
    urban: {from: 1926, rate: 2.0},
    urbanBox: {x0: -30, x1: 75, z0: -64, z1: 24},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(R4047, 0.6, 1895, 0.3),
      ...segs(R41, 0.8, 1940, 0.2),
      ...segs(R4048, 0.55, 1950, 0.2),
      ...segs(RAMET, 0.5, 1926, 0.2),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1800, 2026],
    finale: 'lanterns',
    life: {
      buffalo: [
        {x: 34, z: -4, r: 3, count: 4, from: 1650, to: 2026},
        {x: -20, z: 12, r: 3, count: 4, from: 1650, to: 1990},
        {x: 42, z: 10, r: 3, count: 3, from: 1700, to: 2026},
      ],
      people: [{x: STATION[0] + 1.4, z: STATION[1] + 0.4, r: 0.8, count: 5, from: 1914, to: 2026}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: PhatthalungLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_phatthalung.wav',
  sky: {
    top: [
      [1600, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1600, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1600, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the paddies are out (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1700) / 120))),
  gloom: () => 0,
};
void THALE_NOI;
void THA_SAMET;
