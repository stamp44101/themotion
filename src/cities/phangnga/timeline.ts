// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/phangnga.md; the owner delegated the pick, 13 Dec 2569): hero / refuge / found / tin /
// dredge / park / crash / grow / tapu / today. Held years: 2524 (Ao Phang Nga national park, 29 เม.ย. 2524) and 2528 (the tin crash, 24 ต.ค. 2528). The refugees from
// Thalang and the Chinese settlers (Rama II's reign, James Low's note of 2365), the sluice mines, the dredges' heyday
// (1920s-30s) and Ko Panyi's floating pitch (reported 2529) name no year and the counter keeps moving through them.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CHANNEL, HALL, HERO_AT, HERO_H, KHAO_CHANG, LANDING, PANYI, POND, SLUICE, TAPU, THA_DAN} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant nail in the bay at the tile's south-west, the delta and the valley town behind it, seen from the south
export const COVER_AZ = -8;
export const COVER_EL = 36;
const CT: [number, number] = [-6, 50];
const C0: Key = [0, CT[0], 6, CT[1], 300, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, CT[0] - 1, 6, CT[1] + 2, 272, COVER_AZ + 4, COVER_EL - 1, 30];
// the refugees' boats come up คลองพังงา to the landing below the pillar; huts go up; seen from the south-east
const RF_IN: Key = [4.4, LANDING[0] - 1.6, 1, LANDING[1] + 1.8, 26, 24, 42, 30];
const RF_END: Key = [8.8, LANDING[0] - 2.4, 1, LANDING[1] + 0.6, 22, 36, 42, 30];
// 2383: the governor's procession from the canal landing to the new hall under เขาช้าง, seen from the south-east
const FD_IN: Key = [10.6, HALL[0] + 2.6, 1, HALL[1] + 1.2, 22, 26, 42, 30];
const FD_END: Key = [15.2, HALL[0] - 0.2, 1.2, HALL[1] + 0.2, 20, 34, 42, 30];
// the sluice mines west of the ridge, seen from the south
const TN_IN: Key = [16.8, SLUICE[0] + 0.4, 1, SLUICE[1] + 0.6, 18, -6, 41, 30];
const TN_END: Key = [21.2, SLUICE[0] + 0.8, 1, SLUICE[1] + 0.4, 16, 10, 41, 30];
// the dredge in its pond, seen from the south-east, pulling back
const DR_IN: Key = [22.8, POND.c[0] + 0.4, 1, POND.c[1] + 0.6, 26, 20, 40, 30];
const DR_END: Key = [27.4, POND.c[0], 1, POND.c[1] + 0.4, 34, 34, 40, 30];
// 2524: the national park: longtail boats down the tidal channel from ท่าด่าน toward the bay, seen from the south-east
const PK_IN: Key = [29.0, THA_DAN[0] + 2.0, 1, THA_DAN[1] + 6.0, 40, 22, 40, 30];
const PK_END: Key = [33.4, CHANNEL[7][0] + 0.6, 1, CHANNEL[7][1] - 1.0, 40, 12, 40, 30];
// 2528: the dredge stops (back at the pond, from the south-west)
const CR_IN: Key = [35.0, POND.c[0] - 0.4, 1, POND.c[1] + 0.6, 30, -20, 41, 30];
const CR_END: Key = [39.6, POND.c[0] - 0.4, 1, POND.c[1] + 0.2, 24, -30, 41, 30];
// the grow shot: the valley and the delta from the south, wide, swinging east
const GR_IN: Key = [41.2, -4, 1, 30, 170, -16, 37, 30];
const GR_END: Key = [46.8, -4, 1, 36, 196, 14, 37, 30];
// the payoff: เกาะตาปู at golden hour, the boats round it and the crowd on เขาพิงกัน's beach, from the north-west
const TP_IN: Key = [48.6, TAPU[0] + 0.4, 1.2, TAPU[1] + 0.6, 24, 140, 38, 30];
const TP_END: Key = [53.6, TAPU[0] + 0.2, 1.4, TAPU[1] + 0.4, 20, 164, 38, 30];
// the landing: the whole tile again at the cover's distance
const END: Key = [56.4, CT[0] - 1, 6, CT[1] + 2, 300, COVER_AZ, COVER_EL, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1800,
  after: 2026,
  camera: [
    ...between(C1, RF_IN, 4),
    ...between(RF_END, FD_IN, 3),
    ...between(FD_END, TN_IN, 3),
    ...between(TN_END, DR_IN, 3),
    ...between(DR_END, PK_IN, 3),
    ...between(PK_END, CR_IN, 3),
    ...between(CR_END, GR_IN, 3, 0.1),
    ...between(GR_END, TP_IN, 4, 0.1),
    ...between(TP_END, END, 4),
    END,
    [60, CT[0] - 1, 6, CT[1] + 2, 310, COVER_AZ + 6, COVER_EL, 30],
  ],
  beats: [
    {
      // the cover: เกาะตาปู at legend scale, its lower half still a rough block, carved down to the nail's waist by hand;
      // a longtail sweeps round its foot. No caption.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1801, 1804],
      camera: [C0, C1],
    },
    {
      // Rama II's reign: the people of Thalang flee the Burmese to กระพูงา; Chinese settle beside them (James Low, 2365: under a
      // hundred houses). No year on screen; the counter keeps moving.
      id: 'refuge',
      kind: 'arrive',
      t: [3.0, 9.2],
      year: [1805, 1823],
      caption: {t0: 3.2, title: 'ชาวถลางหนีศึกมากระพูงา', sub: 'ชาวจีนตามมาตั้งรกราก บ้านไม่ถึงร้อยหลัง'},
      era: 'รัตนโกสินทร์',
      camera: [RF_IN, RF_END],
    },
    {
      // 2383: Phang Nga put directly under Bangkok, พระยาบริรักษ์ภูธร (แสง ณ นคร) its first governor (two sources)
      id: 'found',
      kind: 'procession',
      t: [9.5, 15.6],
      // 2383 rests on two search snippets only (lead's review): the counter passes ราว 2379-2387 at ~0.76 s a year, no hold
      year: [1836, 1844],
      caption: {t0: 9.6, title: 'พังงาขึ้นตรงกรุงเทพฯ', sub: 'สมัย ร.3 พระยาบริรักษ์ภูธร (แสง) เจ้าเมืองคนแรก'},
      callouts: [{label: 'เขาช้าง', dx: -120, dy: -150, p: [KHAO_CHANG[0] + 0.4, 4.6, KHAO_CHANG[1]], t0: 13.2, t1: 15.3}],
      camera: [FD_IN, FD_END],
    },
    {
      // the 19th century: open pits and sluices (เหมืองหาบ, รางเหมือง), the ore carried down to the boats (no year on screen)
      id: 'tin',
      kind: 'trade',
      t: [15.9, 21.6],
      year: [1850, 1880],
      caption: {t0: 16.0, title: 'ขุดดีบุก ร่อนในรางเหมือง', sub: 'คนจีนและคนไทยหาบดินแร่มาล้างในราง'},
      camera: [TN_IN, TN_END],
    },
    {
      // the dredges' heyday (1920s-30s on the Takua Pa and Kapong rivers): a bucket dredge floats in its own pond (no year)
      id: 'dredge',
      kind: 'build',
      t: [21.9, 27.8],
      year: [1915, 1935],
      caption: {t0: 22.0, title: 'เรือขุดแร่ลอยในบ่อเหมือง', sub: 'ยุคแร่หมื่นล้าน เรือขุดตักทรายแร่ทั้งวันทั้งคืน'},
      callouts: [{label: 'เรือขุดแร่', dx: 120, dy: -150, p: [POND.c[0], 2.4, POND.c[1]], t0: 24.6, t1: 27.5}],
      camera: [DR_IN, DR_END],
    },
    {
      // 29 เม.ย. 2524: Ao Phang Nga national park
      id: 'park',
      kind: 'discover',
      t: [28.1, 33.8],
      year: {hold: 1981},
      caption: {t0: 28.2, title: 'อุทยานแห่งชาติอ่าวพังงา', sub: 'ป่าชายเลนใหญ่สุดของไทย เกาะหินปูนราว 40 เกาะ'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'ท่าด่าน', dx: -120, dy: -150, p: [THA_DAN[0], 0.8, THA_DAN[1]], t0: 30.4, t1: 33.5}],
      camera: [PK_IN, PK_END],
    },
    {
      // 24 ต.ค. 2528: the International Tin Council runs out of money; the tin price falls and the mines close
      id: 'crash',
      kind: 'disaster',
      t: [34.1, 40.0],
      year: {hold: 1985},
      caption: {t0: 34.2, title: 'ราคาดีบุกโลกดิ่ง เหมืองปิด', sub: '24 ต.ค. 2528 สภาดีบุกโลกล้ม เรือขุดหยุดนิ่ง'},
      camera: [CR_IN, CR_END],
    },
    {
      // the grow shot: the town fills its valley; เกาะปันหยี's village spreads over the water on piers (the floating pitch is
      // reported from 2529: no year on screen)
      id: 'grow',
      kind: 'grow',
      t: [40.3, 47.2],
      year: [1986, 2012],
      caption: {t0: 40.4, title: 'เมืองโตเต็มหุบเขา', sub: 'บ้านกลางน้ำเกาะปันหยีขยาย มีสนามฟุตบอลลอยน้ำ'},
      callouts: [{label: 'เกาะปันหยี', dx: 120, dy: -150, p: [PANYI[0] - 0.4, 1.0, PANYI[1] + 1.4], t0: 43.6, t1: 46.9}],
      camera: [GR_IN, GR_END],
    },
    {
      // the payoff: เกาะตาปู at its own size (the cover's giant: the callback), longtails round it, the crowd on the beach
      id: 'tapu',
      kind: 'celebrate',
      t: [47.5, 54.0],
      year: [2013, 2025.5],
      caption: {t0: 47.6, t1: 53.6, title: 'เกาะตาปู ตะปูกลางอ่าว', sub: 'ดังไปทั่วโลกจากหนังเจมส์ บอนด์ เรือมาชมทุกวัน'},
      callouts: [{label: 'เกาะตาปู', dx: 130, dy: -160, p: [TAPU[0], 2.2, TAPU[1]], t0: 50.0, t1: 53.5}],
      camera: [TP_IN, TP_END],
    },
    {id: 'today', kind: 'today', t: [54.2, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
// unused here but kept for the cover's framing notes
void HERO_AT;
void HERO_H;
