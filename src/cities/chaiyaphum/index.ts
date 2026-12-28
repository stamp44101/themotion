import {GROUND} from '../../Scene';
import type {CityConfig} from '../../engine/types';
import {ChaiyaphumLandmarks} from './Landmarks';
import {ACTORS, HEADMAN, HUTS, PUTA} from './actors';
import {
  ARMY_PATH, BAN_LUANG, BANKHWAO, BANNAKAN_E, BANNAKAN_W, BYPASS, CHI_RONG, CHI_RONG_W, COVER_AT, FORD, LAE_STAND, LATERITE_LANE,
  MIGRATE, MO_HIN, MONUMENT, NIWET, NONG_C, NONG_PLA_THAO, OLD_TOWN, PILLAR, PRANG_KU, R201S, SHRINE, SIAO, SIAO_W, TA_DAM,
  TA_DAM_C, TAMARIND, TATTON, TILE, TULIP, TULIP_R,
} from './places';
import {STORY} from './timeline';

// World origin = the Phraya Lae monument at the roundabout before the old provincial hall (places.ts), 100 m/unit, +x east,
// +z south. Nong Pla Thao and the Ta Dam reservoir, the Siao stream, Chi Rong and the roads are traced from OSM at true scale
// and place. The engine's `city` is Ban Luang / the old town by Nong Pla Thao (no wall, no moat): its ground clears inside the
// banluang beat, the town spreads in the grow beat. Mo Hin Khao (NNW) and the Pa Hin Ngam tulip field (WSW) are the two far
// places, drawn at the tile edge on their real bearings (geo.ts). The giant, the prang, the columns, the huts, the caravan,
// the army, the shrine, the statue, the field and the festival are in Landmarks.tsx.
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
const bbox = (pts: P[], pad: number) => ({
  x0: Math.min(...pts.map((p) => p[0])) - pad,
  x1: Math.max(...pts.map((p) => p[0])) + pad,
  z0: Math.min(...pts.map((p) => p[1])) - pad,
  z1: Math.max(...pts.map((p) => p[1])) + pad,
});

// The counter reads ราว on every moving span: only the four sourced, held years read bare (Ban Luang 2365, the stand 2369,
// the national park 2537, today). The Overlay reads approxBefore right after yearAt, so yearAt remembers the last year.
const HELD: [number, number][] = [
  [1822, 1822.45],
  [1826, 1826.45],
  [1994, 1994.45],
  [2025.55, 1e9],
];
let lastY = -1e9;
const yearAt = (t: number) => {
  lastY = STORY.yearAt(t);
  return lastY;
};

export const CHAIYAPHUM: CityConfig = {
  id: 'chaiyaphum',
  look: 'shader',
  story: {
    captions: STORY.captions,
    eras: STORY.eras,
    yearAt,
    beat: STORY.beat,
    beats: STORY.beats,
    intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'ชัยภูมิ', sub: 'เมืองผู้กล้า พญาแล'},
    finale: {kicker: 'ราว พ.ศ. 1725 – 2569', title: 'ชัยภูมิ', sub: 'เมืองผู้กล้า พญาแล ทุ่งกระเจียวงาม'},
    get approxBefore() {
      return HELD.some(([a, b]) => lastY >= a - 1e-6 && lastY <= b + 1e-6) ? -1e9 : 1e9;
    },
    duration: STORY.duration,
  },
  layout: {
    tile: TILE,
    // [x, z, height, radius]: Phu Laen Kha's ridge at the NNW corner (Mo Hin Khao on its crown) and the low Phang Hoei
    // hills at the west edge behind the tulip field; the town's plain is flat
    peaks: [
      [MO_HIN[0], MO_HIN[1] - 0.5, 4.2, 5],
      [MO_HIN[0] - 9, MO_HIN[1] - 2.5, 5, 5],
      [MO_HIN[0] - 4, MO_HIN[1] - 4.5, 3.6, 3.2],
      [-55, 4, 3.6, 4],
      [-55.5, 15, 4.2, 4.5],
      [-54, 24, 3, 3.5],
    ],
    rivers: [
      {path: SIAO, width: SIAO_W},
      {path: CHI_RONG, width: CHI_RONG_W},
    ],
    bridges: [],
    trains: [],
    noMoat: true,
    noWall: true,
    city: {
      // the house grid spans the whole old town (the engine lays it round the origin, the monument): with 6 x 5 the
      // monument's clear zone took nearly all of it and the town centre stayed empty through the grow beat
      hx: 19.5,
      hz: 15.5,
      outline: OLD_TOWN,
      // no wall: these years only clear the town's ground, inside the banluang beat (the counter holds on 1822)
      moat: [1822.3, 1822.35],
      wall: [1822.3, 1822.35],
      gates: [1822.3, 1822.35],
      groundFrom: 1822.2,
    },
    gates: [],
    houses: {
      built: [1828, 80],
      // engine work-around (Pattani): a house never abandoned gets gone = Infinity and its fade turns NaN
      abandon: {prob: 1, from: 1e8, spread: 1, rebuild: 1e9, rebuildSpread: 1},
      modern: [1960, 50],
      keepOut: [
        [SHRINE[0], SHRINE[1], 1.2],
        [TAMARIND[0], TAMARIND[1], 1.0],
        [PILLAR[0], PILLAR[1], 1.0],
        [MONUMENT[0], MONUMENT[1], 6.2],
        [-1.6, -3.6, 1.2],
        [HEADMAN[0], HEADMAN[1], 0.9],
        [PUTA[0], PUTA[1], 0.5],
        ...HUTS.map(([x, z]) => [x, z, 0.55] as [number, number, number]),
      ],
    },
    villages: {
      centers: [[22, 26], [-30, 30], [20, -30], [-34, -10], [26, 12], [-26, 24]],
      built: [1830, 30],
    },
    forestCity: 1822.2,
    clearings: [
      // the cover's ground under the giant and the ring his sword points at
      [COVER_AT[0], COVER_AT[1], 6, -1e9],
      [COVER_AT[0] - 7.5, COVER_AT[1] + 2, 4, -1e9],
      // Prang Ku's terrace and the laterite lane (open from the start)
      [PRANG_KU[0], PRANG_KU[1], 2.6, -1e9],
      ...alongPath(LATERITE_LANE, 0.8, 2.2, -1e9),
      [PRANG_KU[0] + 4, PRANG_KU[1] + 2, 3.2, -1e9],
      // the old cart track up from the south (the migration and the tribute caravan) and the ford
      ...alongPath(MIGRATE, 1.0, 1.4, -1e9),
      [FORD[0], FORD[1], 1.4, -1e9],
      // the army's road in from the north and the stand by the pond
      ...alongPath(ARMY_PATH, 1.0, 1.4, -1e9),
      [LAE_STAND[0], LAE_STAND[1], 2.2, -1e9],
      // the ponds' shores
      [NONG_C[0], NONG_C[1], 6.4, -1e9],
      [TA_DAM_C[0], TA_DAM_C[1], 4.6, -1e9],
      // Ban Luang (inside the banluang beat), the pillar (tribute beat)
      [BAN_LUANG[0], BAN_LUANG[1], 5.4, 1822.05],
      [PILLAR[0], PILLAR[1], 1.4, 1822.05],
      // the shrine (end of the anouvong beat) and the monument's square
      [SHRINE[0], SHRINE[1], 1.8, 1822.05],
      [MONUMENT[0], MONUMENT[1], 6.2, 1960],
      // the far places: the tulip field's open grassland and Mo Hin Khao's rock garden
      [TULIP[0], TULIP[1], TULIP_R * 1.5, -1e9],
      [MO_HIN[0], MO_HIN[1], 4.0, -1e9],
    ],
    paddies: [1830, 1900],
    sites: [
      [NONG_C[0], NONG_C[1], 5.6],
      [TA_DAM_C[0], TA_DAM_C[1], 4.0],
      [PRANG_KU[0], PRANG_KU[1], 1.8],
      [SHRINE[0], SHRINE[1], 1.1],
      [TAMARIND[0], TAMARIND[1], 0.9],
      [PILLAR[0], PILLAR[1], 0.8],
      [MONUMENT[0], MONUMENT[1], 1.4],
      [TULIP[0], TULIP[1], TULIP_R * 1.35],
      [MO_HIN[0], MO_HIN[1], 3.4],
    ],
    footprints: [
      {fp: {rect: [HEADMAN[0], HEADMAN[1], 1.4, 1.1] as [number, number, number, number]}, from: 1822.05, to: 1905, label: 'headman house'},
      {fp: {rect: [PUTA[0], PUTA[1], 0.6, 0.6] as [number, number, number, number]}, from: 1822.05, to: 1905, label: 'village shrine'},
      ...HUTS.map(([x, z], j) => ({
      fp: {rect: [x, z, 0.8, 0.7] as [number, number, number, number]},
      from: 1822.05,
      to: 1905,
      label: `Ban Luang hut ${j}`,
      })),
    ],
    openGround: [
      bbox(NONG_PLA_THAO, 0.8),
      bbox(TA_DAM, 0.8),
      // the monument's square and the festival ring
      {x0: -6.2, x1: 6.2, z0: -6.2, z1: 6.2},
      // the tulip field and Mo Hin Khao: national-park land, never built over
      {x0: -56, x1: -38, z0: 0, z1: 24},
      {x0: -26, x1: -6, z0: -42, z1: -30},
    ],
    urban: {from: 1940, rate: 2.0},
    // the whole tile: outside the box the engine gives paddies urban = Infinity and ramp() a NaN colour (white squares)
    urbanBox: {x0: -56, x1: 36, z0: -42, z1: 40},
    // a low provincial town: no towers
    sprawl: {height: 0.5, tall: 0.03},
    highRise: 1e9,
    towers: [],
    roads: [
      ...segs(R201S, 0.7, 1935, 0.2),
      ...segs(NIWET, 0.6, 1930, 0.2),
      ...segs(TATTON, 0.6, 1940, 0.2),
      ...segs(BANKHWAO, 0.55, 1945, 0.2),
      ...segs(BANNAKAN_W, 0.5, 1900),
      ...segs(BANNAKAN_E, 0.5, 1900),
      ...segs(BYPASS, 0.7, 1985, 0.3),
    ],
    ringRoadYear: 1e9,
    cars: [1950, 2026],
    boats: [1e9, 1e9],
    // the lanterns are drawn in Landmarks.tsx (small and sharp, kept out of the close end lens): the engine's finale is off for
    // this city. Diorama's Finale draws only the three named modes, so any other value draws nothing.
    finale: 'none' as unknown as 'lanterns',
    krathongPonds: [],
    life: {
      buffalo: [
        {x: 22, z: 26, r: 3, count: 4, from: 1830, to: 1990},
        {x: -30, z: 30, r: 3, count: 4, from: 1830, to: 2026},
        {x: 20, z: -30, r: 3, count: 3, from: 1830, to: 2026},
      ],
      people: [],
    },
    cameraKeys: STORY.cameraKeys,
  },
  Landmarks: ChaiyaphumLandmarks,
  callouts: STORY.callouts,
  actors: ACTORS,
  soundtrack: 'soundtrack_chaiyaphum.wav',
  sky: {
    top: [
      [1150, '#5f9fcf'],
      [2026, '#4a8ed6'],
    ],
    bottom: [
      [1150, '#e6e2c4'],
      [1900, '#e2eed9'],
      [2026, '#d3e8f7'],
    ],
    ground: [[1150, '#a6a866'], ...GROUND],
  },
  // a forest-only opening reads dark: extra sky fill until the town is up (CLAUDE.md)
  ambient: (Y) => 0.3 * (1 - Math.min(1, Math.max(0, (Y - 1800) / 80))),
  gloom: () => 0,
};
void TA_DAM;
