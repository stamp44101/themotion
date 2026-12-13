// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/kamphaengphet.md, cloud's call under the owner's delegation, 13 Dec 2569): hero / relic /
// wall / ruin / timber / royal / grow / unesco / fest / today. Held years: 1900 (the Nakhon Chum inscription: Lithai enshrines
// the relics), 2449 (Rama V's ประพาสต้น reaches Kamphaeng Phet by boat, 1906) and 2534 (World Heritage, 12 Dec 1991); the
// counter lands on 2569. The walls' date (disputed), the forest temples (พุทธศตวรรษที่ 21, ราว), the abandonment (ราว
// 2308-2319), the teak traders' chedi (2414-2449 as a span) and the festival's first year (2524 or 2526) are never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {COVER_AT, NAKHON_CHUM, PHOM_PHET, ROYAL_LANDING, WAT_CHANG_ROP, WAT_PHRA_KAEO} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the laterite elephant on the whole tile, from the south
const C0: Key = [0, COVER_AT[0] - 4, 6, COVER_AT[1] + 10, 305, 8, 34, 30];
const C1: Key = [2.8, COVER_AT[0] - 4, 6, COVER_AT[1] + 10, 292, 10, 35, 30];
// relic: the boats come down the Ping to Nakhon Chum's landing, from the south-west bank
const RL_IN: Key = [4.2, -11.0, 1, 2.6, 40, -40, 46, 30];
const RL_END: Key = [8.4, -8.2, 1, 7.8, 36, -26, 46, 30];
// wall: the pits on the rise and the carriers to the north wall, from the north-west; then up to see Wat Chang Rop rise
const WL_IN: Key = [10.2, -5.4, 1, -7.0, 36, -150, 42, 30];
const WL_END: Key = [14.6, -6.4, 1, -10.6, 52, -168, 44, 30];
// ruin: the walled city empties and the forest closes over it; boats leave down the Ping; from the south
const RU_IN: Key = [16.2, -1.0, 1, 3.0, 48, 18, 44, 30];
const RU_END: Key = [20.2, 0.0, 1, 4.5, 44, 30, 44, 30];
// timber: rafts down the Ping past the walls; the Nakhon Chum chedi turns Burmese; from the west
const TI_IN: Key = [21.8, -7.6, 1, 5.6, 50, -100, 42, 30];
const TI_END: Key = [26.0, -7.2, 1, 7.0, 44, -86, 42, 30];
// royal: the barge comes up the Ping to the town's landing, from the south-east bank
const RY_IN: Key = [27.6, ROYAL_LANDING[0] + 0.5, 1, ROYAL_LANDING[1] + 5.5, 40, 30, 41, 30];
const RY_END: Key = [32.0, ROYAL_LANDING[0], 1, ROYAL_LANDING[1] + 1.5, 32, 14, 41, 30];
// grow: the whole town from the south, spreading along the Ping
const GR_IN: Key = [33.8, 6, 1, 12, 170, 6, 40, 30];
const GR_END: Key = [40.4, 6, 1, 12, 195, 26, 40, 30];
// unesco: the restored walls and the forest temples, from the south-west
const UN_IN: Key = [41.8, -1.5, 1, -2.5, 48, -24, 44, 30];
const UN_END: Key = [46.2, -0.5, 1, -2.0, 42, -8, 44, 30];
// fest: Wat Phra Kaeo with the stalls and the floats; the laterite elephant laid again north of the wall; from the south
const FE_IN: Key = [47.6, WAT_PHRA_KAEO[0] + 2.4, 3.0, WAT_PHRA_KAEO[1] - 5.4, 46, 6, 38, 30];
const FE_END: Key = [54.2, WAT_PHRA_KAEO[0] + 2.6, 3.0, WAT_PHRA_KAEO[1] - 5.4, 40, 18, 37, 30];
// the landing: the whole tile again at the cover's distance, now a town on the Ping
const END: Key = [56.4, COVER_AT[0] - 4, 6, COVER_AT[1] + 10, 305, 8, 34, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1300,
  after: 2026,
  camera: [
    ...between(C1, RL_IN, 4),
    ...between(RL_END, WL_IN, 4, 0.2),
    ...between(WL_END, RU_IN, 3),
    ...between(RU_END, TI_IN, 3),
    ...between(TI_END, RY_IN, 3, 0.2),
    ...between(RY_END, GR_IN, 4),
    ...between(GR_END, UN_IN, 3),
    ...between(UN_END, FE_IN, 3),
    ...between(FE_END, END, 4),
    END,
    [60, COVER_AT[0] - 4, 6, COVER_AT[1] + 10, 320, 14, 34, 30],
  ],
  beats: [
    {
      // the cover (A): the laterite elephant, half laid at frame 0, a stucco elephant lifting its trunk by 2.6 s. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1300, 1300.5],
      camera: [C0, C1],
    },
    {
      // พ.ศ. 1900: the Nakhon Chum inscription; Lithai brings relics and a bodhi sapling from Lanka to Nakhon Chum
      id: 'relic',
      kind: 'procession',
      t: [3.0, 8.8],
      year: {hold: 1357},
      caption: {t0: 3.1, title: 'พระยาลิไทอัญเชิญพระธาตุ', sub: 'สู่เมืองนครชุม จารึกนครชุม พ.ศ. 1900'},
      era: 'สุโขทัย',
      callouts: [{label: 'นครชุม', dx: -110, dy: -150, p: [NAKHON_CHUM[0], 1.6, NAKHON_CHUM[1]], t0: 6.4, t1: 8.6}],
      camera: [RL_IN, RL_END],
    },
    {
      // the laterite walls of Kamphaeng Phet across the river (date disputed: never held); the forest temples after them
      id: 'wall',
      kind: 'build',
      t: [8.8, 15.0],
      year: [1358, 1540],
      caption: {t0: 8.9, title: 'ก่อกำแพงศิลาแลง', sub: 'ตัดศิลาแลงจากเนิน ขนมาก่อเมืองหน้าด่าน'},
      callouts: [
        {label: 'ป้อมเพชร', dx: 110, dy: -140, p: [PHOM_PHET[0], 1.2, PHOM_PHET[1]], t0: 11.2, t1: 13.0},
        {label: 'วัดช้างรอบ', dx: -110, dy: -150, p: [WAT_CHANG_ROP[0], 2.2, WAT_CHANG_ROP[1]], t0: 13.0, t1: 14.8},
      ],
      camera: [WL_IN, WL_END],
    },
    {
      // the Burmese wars of the 1760s: the town is left; the forest closes over the walls (no violence on screen)
      id: 'ruin',
      kind: 'disaster',
      t: [15.0, 20.6],
      year: [1740, 1800],
      caption: {t0: 15.1, title: 'ศึกพม่า เมืองถูกทิ้งร้าง', sub: 'ป่าขึ้นคลุมกำแพงศิลาแลง'},
      era: 'อยุธยา',
      camera: [RU_IN, RU_END],
    },
    {
      // the teak trade on the Ping; Karen timber traders rebuild the Nakhon Chum chedi in the Mon-Burmese style (2414-2449)
      id: 'timber',
      kind: 'trade',
      t: [20.6, 26.4],
      year: [1860, 1902],
      caption: {t0: 20.7, title: 'ซุงสักล่องแม่น้ำปิง', sub: 'พ่อค้าไม้สร้างพระธาตุทรงพม่าที่นครชุม'},
      era: 'รัตนโกสินทร์',
      callouts: [{label: 'พระบรมธาตุนครชุม', dx: -120, dy: -150, p: [NAKHON_CHUM[0], 2.6, NAKHON_CHUM[1]], t0: 23.4, t1: 26.2}],
      camera: [TI_IN, TI_END],
    },
    {
      // 2449 (1906): Rama V's informal journey (เสด็จประพาสต้น) reaches Kamphaeng Phet up the Ping
      id: 'royal',
      kind: 'arrive',
      t: [26.4, 32.4],
      year: {hold: 1906},
      caption: {t0: 26.5, title: 'ร.5 เสด็จประพาสต้น', sub: 'ขบวนเรือทวนแม่น้ำปิงถึงกำแพงเพชร'},
      camera: [RY_IN, RY_END],
    },
    {
      // the grow shot: the new town spreads south of the walls along the Ping; the bridge, the roads
      id: 'grow',
      kind: 'grow',
      t: [32.4, 40.6],
      year: [1907, 1990],
      caption: {t0: 32.5, title: 'เมืองใหม่โตเลียบแม่น้ำปิง', sub: 'ถนน สะพาน ตลาด ทางใต้ของกำแพงเมือง'},
      era: 'ปัจจุบัน',
      camera: [GR_IN, GR_END],
    },
    {
      // 12 Dec 2534 (1991): World Heritage with Sukhothai and Si Satchanalai
      id: 'unesco',
      kind: 'celebrate',
      t: [40.6, 46.6],
      year: {hold: 1991},
      caption: {t0: 40.7, title: 'มรดกโลกคู่กับสุโขทัย', sub: 'ร่วมกับศรีสัชนาลัย 12 ธ.ค. 2534'},
      callouts: [{label: 'อุทยานประวัติศาสตร์', dx: 110, dy: -150, p: [WAT_PHRA_KAEO[0], 1.6, WAT_PHRA_KAEO[1]], t0: 42.6, t1: 46.2}],
      camera: [UN_IN, UN_END],
    },
    {
      // the payoff: งานสารทไทยกล้วยไข่ at Wat Phra Kaeo (first year 2524 or 2526: not named); the laterite elephant returns
      id: 'fest',
      kind: 'procession',
      t: [46.6, 54.4],
      year: [1992, 2025.5],
      caption: {t0: 46.7, t1: 53.8, title: 'งานกล้วยไข่เมืองกำแพง', sub: 'สารทไทย ขบวนรถกล้วยไข่เข้าวัดพระแก้ว'},
      callouts: [{label: 'ช้างศิลาแลง', dx: 120, dy: -150, p: [4.4, 3.4, -7.2], t0: 49.8, t1: 54.0}],
      camera: [FE_IN, FE_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
