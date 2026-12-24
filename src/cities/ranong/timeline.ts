// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's storyline
// table (docs/briefs/ranong.md; the owner delegated the pick, 24 Dec 2569): hero / mines / governor / trade / royal / spring /
// grow / mangrove / rain / today. Held years: 2387 (1844, Khaw Soo Cheang's tin concession), 2433 (Rama V in Ranong, 23-26 April
// 1890), 2510 (the hot spring named รักษะวาริน) and 2540 (UNESCO's Ranong biosphere reserve). The governorship (2397, or 2405 in
// other sources) keeps moving and reads ราว; the tin town, the growth and the rain beat are periods and name no year held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {FISHPORT, HOTSPRING, MANGROVE_AT, MINES_AT, PALACE, RESIDENCE, CALLBACK_AT} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant tin miner panning in the valley south of the town, the whole tile from the south-west
export const COVER_AZ = 18;
export const COVER_EL = 36;
const C0: Key = [0, -15, 10, 21, 330, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, -15, 10, 22, 305, COVER_AZ + 3, COVER_EL - 1, 30];
// 2387: miners walk up the creek valley east of the town and dig and pan for tin, seen from the south-west
const MN_IN: Key = [4.4, MINES_AT[0] - 0.6, 0.6, MINES_AT[1] + 0.8, 30, -30, 48, 30];
const MN_END: Key = [9.0, MINES_AT[0] - 1.6, 0.6, MINES_AT[1] + 0.6, 26, -14, 48, 30];
// ราว 2397: the procession up ถนนเรืองราษฎร์ to the governor's residence, seen from the south-east
const GV_IN: Key = [10.5, -2.0, 0.6, -1.2, 24, 28, 44, 30];
const GV_END: Key = [15.2, RESIDENCE[0] - 0.2, 0.6, RESIDENCE[1] + 1.4, 21, 40, 43, 30];
// the tin town: shophouses go up along the street, coolies carry ingots down to the creek, seen from the south-west
const TR_IN: Key = [16.7, -1.9, 0.6, -2.0, 22, -34, 42, 30];
const TR_END: Key = [21.2, -2.0, 0.6, -0.2, 20, -20, 42, 30];
// 2433: Rama V's procession from the west road up to the pavilion on its hill, seen from the south
const RY_IN: Key = [22.7, PALACE[0] - 1.4, 0.8, PALACE[1] + 1.2, 19, 8, 41, 30];
const RY_END: Key = [27.4, PALACE[0] - 0.4, 1.0, PALACE[1] + 0.3, 16, 20, 40, 30];
// 2510: the hot spring, steam over the pools and bathers, seen from the south-west
const SP_IN: Key = [28.9, HOTSPRING[0] - 0.2, 0.6, HOTSPRING[1] + 0.2, 14, -40, 38, 30];
const SP_END: Key = [33.2, HOTSPRING[0] + 0.1, 0.6, HOTSPRING[1] + 0.1, 11, -26, 37, 30];
// the grow shot: the town spreading and the port filling, wide from the south-west, the estuary and Kawthaung behind
const GR_IN: Key = [34.8, -6, 1, 1, 165, -20, 42, 30];
const GR_END: Key = [41.2, -8, 1, 0, 150, -32, 40, 30];
// 2540: the mangrove channels south of the town, a longtail of visitors, seen from the south
const MG_IN: Key = [42.8, MANGROVE_AT[0] + 0.4, 0.5, MANGROVE_AT[1] + 0.4, 16, 10, 38, 30];
const MG_END: Key = [46.7, MANGROVE_AT[0] - 1.0, 0.5, MANGROVE_AT[1] + 0.4, 14, 24, 37, 30];
// the payoff: dusk and rain over the fishing port, the trawlers' lights going out down the channel
const RN_IN: Key = [48.2, FISHPORT[0] - 0.4, 0.6, FISHPORT[1] + 0.8, 18, -48, 34, 30];
const RN_MID: Key = [50.6, FISHPORT[0] - 0.6, 0.6, FISHPORT[1] + 1.2, 22, -38, 33, 30];
// then east over the town to the giant miner standing again behind the hot spring's steam; the clip ends close on him
const GI_IN: Key = [53.6, CALLBACK_AT[0] - 4, 12, CALLBACK_AT[1] + 2, 58, -50, 22, 30];
const END: Key = [56.8, CALLBACK_AT[0] - 3, 12.5, CALLBACK_AT[1] + 1.5, 50, -42, 20, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1830,
  after: 2026,
  camera: [
    ...between(C1, MN_IN, 4),
    ...between(MN_END, GV_IN, 3),
    ...between(GV_END, TR_IN, 3),
    ...between(TR_END, RY_IN, 3),
    ...between(RY_END, SP_IN, 3),
    ...between(SP_END, GR_IN, 4, 0.3),
    ...between(GR_END, MG_IN, 4, 0.3),
    ...between(MG_END, RN_IN, 3),
    ...between(RN_MID, GI_IN, 5, 0.3),
    END,
    [60, CALLBACK_AT[0] - 3, 12.5, CALLBACK_AT[1] + 1.5, 46, -38, 20, 30],
  ],
  beats: [
    {
      // the cover: a giant Hokkien tin miner pans ore in the valley south of the town (แร่นอง: "ore in abundance", one account
      // of the town's name). No caption.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1836, 1841],
      camera: [C0, C1],
    },
    {
      // 2387 (1844): Khaw Soo Cheang wins the tin-royalty concession of Ranong (ranongtravelguide, th.wiki); Hokkien miners come
      // up the creek valley, dig pits and pan the ore. Held.
      id: 'mines',
      kind: 'arrive',
      t: [3.0, 9.2],
      year: {hold: 1844},
      caption: {t0: 3.2, t1: 8.9, title: 'คอซู้เจียงประมูลอากรดีบุก', sub: 'พ.ศ. 2387 คนจีนฮกเกี้ยนมาขุดแร่ที่ระนอง'},
      era: 'รัตนโกสินทร์',
      camera: [MN_IN, MN_END],
    },
    {
      // ราว 2397 (1854; 2405 in th.wiki's history section): he becomes governor (พระรัตนเศรษฐี); a procession under a parasol up
      // ถนนเรืองราษฎร์ to the governor's residence. Disputed: the counter keeps moving (~0.7 s a year).
      id: 'governor',
      kind: 'procession',
      t: [9.5, 15.4],
      year: [1851, 1859],
      caption: {t0: 9.6, t1: 13.6, title: 'คอซู้เจียงเป็นเจ้าเมือง', sub: 'ราว พ.ศ. 2397 เป็นพระรัตนเศรษฐี เจ้าเมืองระนอง'},
      camera: [GV_IN, GV_END],
    },
    {
      // the tin town of the 1860s-80s: shophouses along ถนนเรืองราษฎร์, coolies carrying ingots to the creek boats (a period)
      id: 'trade',
      kind: 'trade',
      t: [15.7, 21.4],
      year: [1860, 1888],
      caption: {t0: 15.8, t1: 21.2, title: 'ห้องแถวจีนเรืองราษฎร์', sub: 'เมืองแร่รุ่งเรือง ขนดีบุกลงเรือออกทะเล'},
      camera: [TR_IN, TR_END],
    },
    {
      // 23-26 เม.ย. 2433 (1890): Rama V stays three nights at the pavilion built for him on the hill (named รัตนรังสรรค์); held
      id: 'royal',
      kind: 'arrive',
      t: [21.7, 27.6],
      year: {hold: 1890},
      caption: {t0: 21.8, t1: 27.4, title: 'รัชกาลที่ 5 เสด็จระนอง', sub: '23 เม.ย. 2433 ประทับพลับพลารัตนรังสรรค์'},
      callouts: [{label: 'พระราชวังรัตนรังสรรค์', dx: 120, dy: -170, p: [PALACE[0], 2.2, PALACE[1]], t0: 24.6, t1: 27.3}],
      camera: [RY_IN, RY_END],
    },
    {
      // 2510 (1967): the hot spring park named รักษะวาริน by the Princess Mother; ~65 °C at the hottest pool; held
      id: 'spring',
      kind: 'discover',
      t: [27.9, 33.4],
      year: {hold: 1967},
      caption: {t0: 28.0, t1: 33.2, title: 'บ่อน้ำร้อนรักษะวาริน', sub: 'น้ำแร่ร้อนราว 65 องศา ได้ชื่อพระราชทาน พ.ศ. 2510'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'บ่อน้ำร้อน 65°C', dx: -120, dy: -160, p: [HOTSPRING[0], 0.9, HOTSPRING[1]], t0: 30.0, t1: 33.1}],
      camera: [SP_IN, SP_END],
    },
    {
      // the grow shot: the town spreads along its roads, the fishing port fills, longtails cross to Kawthaung (a period)
      id: 'grow',
      kind: 'grow',
      t: [33.7, 41.4],
      year: [1968, 1996],
      caption: {t0: 33.8, t1: 41.2, title: 'ระนองโตเป็นเมืองท่าประมง', sub: 'เรือประมงเต็มสะพานปลา หางยาวข้ามไปเกาะสอง'},
      callouts: [{label: 'เกาะสอง (เมียนมา)', dx: -110, dy: -150, p: [-28.6, 0.8, -6.4], t0: 37.0, t1: 39.2}],
      camera: [GR_IN, GR_END],
    },
    {
      // 2540 (1997): UNESCO's Ranong biosphere reserve, Thailand's largest continuous mangrove; visitors by longtail; held
      id: 'mangrove',
      kind: 'discover',
      t: [41.7, 46.9],
      year: {hold: 1997},
      caption: {t0: 41.8, t1: 46.7, title: 'ป่าชายเลนระนอง', sub: 'พ.ศ. 2540 ยูเนสโกประกาศเขตสงวนชีวมณฑล'},
      camera: [MG_IN, MG_END],
    },
    {
      // the payoff: dusk and rain (ฝนแปดแดดสี่; ~4,180 mm a year at the Ranong station), the trawlers' lights leaving the port,
      // umbrellas at the hot spring, and the giant miner standing again in the steam (the callback)
      id: 'rain',
      kind: 'celebrate',
      t: [47.2, 54.4],
      year: [1998, 2025.5],
      caption: {t0: 47.3, t1: 52.6, title: 'เมืองฝนแปดแดดสี่', sub: 'ฝนตกปีละกว่า 4,000 มม. เรือประมงออกทะเลยามค่ำ'},
      callouts: [{label: 'ดีบุกสร้างเมืองระนอง', dx: 120, dy: -170, p: [CALLBACK_AT[0], 9, CALLBACK_AT[1]], t0: 53.2, t1: 55.6}],
      camera: [RN_IN, RN_MID],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.8], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
