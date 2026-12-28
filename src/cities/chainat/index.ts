import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {ChainatLandmarks} from './Landmarks';
import {ACTORS} from './actors';
import {
  AVIARY, AVIARY_R, BATTLE, BOROMMATHAT, CHAO_PHRAYA, CHAO_PHRAYA_DOWN, COVER_AT, CP_W, CROSS_A, CROSS_B, DAM, KHAO_KHAYAI,
  KHAO_PLONG, KHAO_THA_PHRA, KHAO_THAMMAMUN, NOI, NOI_W, OPENING_BANK, PAK_KHLONG, PARK_GATE, PILLAR, R1, R311, R340, RIVERSIDE,
  THA_CHIN, THA_CHIN_W, THAMMAMUN, TILE, TOWN,
} from './places';
import {STORY} from './timeline';

// World origin = ศาลากลางจังหวัดชัยนาท (places.ts), 150 m/unit, +x east, +z south; the rivers, the town, the hills, the roads,
// the temples, the bird park and the dam at true scale and place (the dam drawn 2.5x). The engine's `city` is the town on
// the Chao Phraya's left bank (no wall, no moat): its ground clears and its houses go up from the suk beat, it spreads in the
// grow beat. rivers[0] is the Chao Phraya above the dam (it carries the generic boats and ends at the crest), rivers[1] the
// river below it, then the Tha Chin (คลองมะขามเฒ่า) and the Noi. No road crosses water, so there are no bridges: ทางหลวง 311
// ends at the dam's north abutment and the crest road is the dam's own deck (Landmarks.tsx).
type P = [number, number];
const segs = (pts: P[], width: number, year: number, step = 0) =>
  pts.slice(1).map((b, i) => ({from: pts[i], to: b, width, year: year + i * step}));

// The engine shows "ราว" while Y < approxBefore. Only two years are exact here: the dam's opening (2500, held in the damopen
// beat) and the landing on today (2569). Everything else keeps "ราว": the getter reads the second the overlay last asked
// the year of (the overlay asks yearAt(t) before it reads approxBefore).
let lastT = 0;
const yearAt = (t: number) => {
  lastT = t;
  return STORY.yearAt(t);
};
const [OPEN0, OPEN1] = STORY.at('damopen');
const story = {
  captions: STORY.captions,
  eras: STORY.eras,
  yearAt,
  beat: STORY.beat,
  beats: STORY.beats,
  intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ชัยนาท', sub: 'เมืองสวนนก ริมเขื่อนเจ้าพระยา'},
  finale: {kicker: 'ราว พ.ศ. 1860 – 2569', title: 'ชัยนาท', sub: 'เขื่อนเจ้าพระยาลือชื่อ นามระบือสวนนก'},
  get approxBefore() {
    if (lastT >= OPEN0 && lastT < OPEN1) return -1e9;
    return STORY.yearAt(lastT) >= 2025.5 ? -1e9 : 1e9;
  },
  duration: STORY.duration,
};

export const CHAINAT: CityConfig = {
  id: 'chainat',
  look: 'shader',
  story,
  layout: {
    tile: TILE,
    // [x, z, height, radius]: the small hills on the plain east of the river (heights drawn a little up so they read)
    peaks: [
      [KHAO_THA_PHRA[0], KHAO_THA_PHRA[1], 2.4, 2.6],
      [8.9, -19.4, 1.6, 2.0],
      [KHAO_PLONG[0], KHAO_PLONG[1], 2.6, 2.8],
      [KHAO_KHAYAI[0], KHAO_KHAYAI[1], 2.2, 2.6],
      [KHAO_THAMMAMUN[0], KHAO_THAMMAMUN[1], 2.0, 2.2],
    ],
    rivers: [
      {path: CHAO_PHRAYA, width: CP_W},
      {path: CHAO_PHRAYA_DOWN, width: CP_W},
      {path: THA_CHIN, width: THA_CHIN_W},
      {path: NOI, width: NOI_W},
    ],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      hx: 8,
      hz: 11.5,
      outline: TOWN,
      // no wall: these years only clear the town's ground, inside the suk beat (the counter runs 1895-1915 there)
      moat: [1896.2, 1896.3],
      wall: [1896.2, 1896.3],
      gates: [1896.2, 1896.3],
      groundFrom: 1896.1,
    },
    gates: [],
    houses: {
      built: [1896, 120],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1962, 45],
      keepOut: [
        [PILLAR[0], PILLAR[1], 0.8],
        [OPENING_BANK[0], OPENING_BANK[1], 2.0],
      ],
    },
    villages: {
      centers: [[10, -40], [-12, -52], [30, -8], [-40, -12], [-20, 10], [30, 28], [-5, 25], [44, 2]],
      built: [1321, 10],
    },
    forestCity: 1896.1,
    clearings: [
      // the cover's plain under the stork and the battle plain (open from the start)
      [COVER_AT[0], COVER_AT[1], 10, -1e9],
      [BATTLE[0], BATTLE[1], 7, -1e9],
      [BATTLE[0], BATTLE[1] - 7, 4, -1e9],
      // the temple ground at the foot of เขาธรรมามูล (thammamun beat) and its landing
      [THAMMAMUN[0], THAMMAMUN[1], 2.4, 1321],
      [THAMMAMUN[0] - 1.0, THAMMAMUN[1] - 0.3, 1.6, 1321],
      // วัดปากคลองมะขามเฒ่า and its landing (suk beat)
      [PAK_KHLONG[0], PAK_KHLONG[1], 2.6, 1895.2],
      // the dam's works and the opening bank (dam beat)
      [DAM[0], DAM[1], 3.2, 1951.8],
      [OPENING_BANK[0], OPENING_BANK[1], 2.4, 1951.8],
      // the bird park (birdpark beat: the counter passes 1981 about 2 s in)
      [AVIARY[0], AVIARY[1], AVIARY_R + 0.8, 1980],
      [PARK_GATE[0], PARK_GATE[1], 1.6, 1980],
      [BOROMMATHAT[0], BOROMMATHAT[1], 1.2, -1e9],
    ],
    paddies: [1321, 1340],
    sites: [
      [THAMMAMUN[0], THAMMAMUN[1], 1.4],
      [PAK_KHLONG[0] - 0.4, PAK_KHLONG[1] + 0.4, 1.3],
      [BOROMMATHAT[0], BOROMMATHAT[1], 0.8],
      [DAM[0], DAM[1], 2.4],
      [AVIARY[0], AVIARY[1], AVIARY_R + 0.3],
    ],
    openGround: [
      // the bird park, the dam's banks, the temple grounds
      {x0: 15.5, x1: 27, z0: -26, z1: -14.5},
      {x0: 33, x1: 44, z0: 13, z1: 24},
      {x0: -31, x1: -24, z0: -49, z1: -43},
    ],
    urban: {from: 1925, rate: 1.2},
    // the town and its spread along the river, Phahonyothin and the road to the dam
    urbanBox: {x0: -20, x1: 46, z0: -32, z1: 30},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(RIVERSIDE, 0.55, 1916.5, 0.3),
      ...segs(CROSS_A, 0.45, 1918),
      ...segs(CROSS_B, 0.45, 1919),
      ...segs(R1, 0.8, 1930, 0.8),
      ...segs(R340, 0.6, 1946),
      ...segs(R311, 0.6, 1952.0, 0.25),
    ],
    ringRoadYear: 1e9,
    cars: [1940, 2026],
    boats: [1321, 2026],
    finale: 'lanterns',
    // behind the dam as the closing camera sees it (it looks from the east-north-east, az ~130°): over the town's west bank
    finaleAt: [30.4, 26.9],
    finaleSpread: 0.45,
    life: {
      buffalo: [
        {x: 10, z: -36, r: 3, count: 4, from: 1321, to: 1990},
        {x: -18, z: 12, r: 3, count: 4, from: 1321, to: 2026},
        {x: 30, z: -4, r: 3, count: 3, from: 1321, to: 1980},
      ],
      people: [{x: 4.2, z: 10.8, r: 0.8, count: 6, from: 1917, to: 2026}],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: ChainatLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_chainat.wav',
  sky: {
    top: [
      [1300, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1300, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1300, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1880) / 80))),
  gloom: () => 0,
};
