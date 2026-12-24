// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/uthaithani.md, cloud's call under the owner's delegation, 24 Dec 2569): hero / oldtown / thongdi /
// market / visit / grow / statue / heritage / rafts / today. Held years: 2376 (the Sakae Krang rice market, th.wiki), 2449
// (King Chulalongkorn at เมืองอุไทยธานี, ร.ศ. 125), 2522 (the statue unveiled, 5 Apr 1979) and 2534 (World Heritage, 9 Dec 1991);
// the counter lands on 2569. The old town's founding (Sukhothai era, no year), ทองดี's birth at บ้านสะแกกรัง (Thai Sa's reign,
// 2251-2275, no year) and the town's growth are spans: they keep moving and read ราว (index.ts).
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {COVER_AT, HILL, LICK, PAVILION, THONGDI_HOME, UTHAI_KAO} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the tiger on the whole tile, from the south
const C0: Key = [0, COVER_AT[0] + 4, 12, COVER_AT[1] - 12, 320, 4, 34, 30];
const C1: Key = [2.8, COVER_AT[0] + 4, 12, COVER_AT[1] - 12, 308, 8, 35, 30];
// oldtown: the stockade and the first houses at บ้านอุทัยเก่า on the west edge, from the south-east
const OT_IN: Key = [4.3, UTHAI_KAO[0], 0.6, UTHAI_KAO[1], 30, 34, 38, 30];
const OT_END: Key = [8.0, UTHAI_KAO[0] + 0.4, 0.6, UTHAI_KAO[1] - 0.2, 25, 58, 36, 30];
// thongdi: the family's boat comes down to บ้านสะแกกรัง on the west bank; from across the river (east)
const TD_IN: Key = [10.0, THONGDI_HOME[0] + 0.6, 0.5, THONGDI_HOME[1], 28, 118, 38, 30];
const TD_END: Key = [13.2, THONGDI_HOME[0] + 0.3, 0.5, THONGDI_HOME[1] + 0.2, 23, 92, 36, 30];
// market: rice boats crowd the west bank, people come in from the old town; from the south-east across the river
const MK_IN: Key = [15.8, -2.4, 0.5, 1.6, 30, 140, 40, 30];
const MK_END: Key = [19.4, -2.8, 0.5, 2.4, 34, 165, 40, 30];
// visit: the royal boats come up the river past the raft houses to the market; from the town side (south-west)
const VS_IN: Key = [21.6, 2.0, 0.5, 4.4, 27, -40, 38, 30];
const VS_END: Key = [25.0, -0.4, 0.5, 2.0, 23, -14, 36, 30];
// grow: the whole town from the south-east along the river
const GR_IN: Key = [27.0, 2, 1, 4, 170, 20, 42, 30];
const GR_END: Key = [32.6, 2, 1, 4, 192, 48, 42, 30];
// statue: the pavilion and the statue on the crown of Khao Sakae Krang, the stair up from the temple; from the east
const ST_IN: Key = [35.0, PAVILION[0], 2.0, PAVILION[1], 16, 36, 40, 30];
const ST_END: Key = [38.8, PAVILION[0] - 0.2, 2.0, PAVILION[1] + 0.2, 12, 14, 42, 30];
// heritage: the tigers and the herds at the salt lick on the forest edge; from the east, over open ground
const HE_IN: Key = [41.4, LICK[0], 0.6, LICK[1], 22, 74, 36, 30];
const HE_END: Key = [45.0, LICK[0] + 0.2, 0.6, LICK[1] + 0.2, 18, 52, 34, 30];
// rafts: dusk on the river, the raft houses lit, longtails passing, the hill and Wat Sangkat behind; from the east across the water
const RF_IN: Key = [46.8, -1.5, 0.7, 1.0, 22, 115, 16, 30];
const RF_END: Key = [53.8, -3.0, 1.0, 2.0, 18, 104, 8, 30];
// the end: low over the Sakae Krang up-river of the market, looking down the raft-lined channel, which points straight at Khao
// Sakae Krang: the lit rafts on both banks fill the lower half, Wat Sangkat and the mondop glow above, the end card on the sky
const END: Key = [56.6, -2.97, 1.18, -0.88, 12.0, 119, 2.0, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1240,
  after: 2026,
  camera: [
    ...between(C1, OT_IN, 4),
    ...between(OT_END, TD_IN, 4),
    ...between(TD_END, MK_IN, 3),
    ...between(MK_END, VS_IN, 3),
    ...between(VS_END, GR_IN, 4),
    ...between(GR_END, ST_IN, 4),
    ...between(ST_END, HE_IN, 3),
    ...between(HE_END, RF_IN, 3),
    ...between(RF_END, END, 3),
    END,
    [60, -2.97, 1.18, -0.88, 11.5, 120, 2.0, 30],
  ],
  beats: [
    {
      // the cover: a giant tiger of Huai Kha Khaeng stalks over the fields and roars. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1240, 1240.5],
      camera: [C0, C1],
    },
    {
      // ท้าวมหาพรหม founds the town at บ้านอุทัยเก่า (Sukhothai era, no year: a span with ราว)
      id: 'oldtown',
      kind: 'build',
      t: [3.0, 8.4],
      year: [1255, 1280],
      caption: {t0: 3.1, title: 'ตั้งเมืองที่อุทัยเก่า', sub: 'ท้าวมหาพรหมสร้างเมืองอุไทย สมัยสุโขทัย'},
      era: 'สุโขทัย',
      callouts: [{label: 'เมืองอุทัยเก่า', dx: 110, dy: -150, p: [UTHAI_KAO[0], 1.0, UTHAI_KAO[1]], t0: 6.2, t1: 8.2}],
      camera: [OT_IN, OT_END],
    },
    {
      // จมื่นมหาสนิท (ทองคำ) moves to บ้านสะแกกรัง; his son ทองดี, Rama I's father, is born there (Thai Sa's reign 2251-2275)
      id: 'thongdi',
      kind: 'arrive',
      t: [8.4, 13.4],
      year: [1709, 1731],
      caption: {t0: 8.5, title: 'บ้านเกิดพระชนกจักรี', sub: 'ทองดี บิดารัชกาลที่ 1 เกิดที่บ้านสะแกกรัง'},
      era: 'อยุธยา',
      callouts: [{label: 'บ้านสะแกกรัง', dx: 110, dy: -150, p: [THONGDI_HOME[0], 1.0, THONGDI_HOME[1]], t0: 11.2, t1: 13.2}],
      camera: [TD_IN, TD_END],
    },
    {
      // พ.ศ. 2376: บ้านสะแกกรัง is the big rice market; people leave the malarial old town for the river (th.wiki)
      id: 'market',
      kind: 'trade',
      t: [14.4, 19.2],
      year: {hold: 1833},
      caption: {t0: 14.5, title: 'ตลาดข้าวริมสะแกกรัง', sub: 'พ.ศ. 2376 ผู้คนย้ายจากเมืองเก่ามาอยู่ริมน้ำ'},
      era: 'รัตนโกสินทร์',
      camera: [MK_IN, MK_END],
    },
    {
      // ร.ศ. 125 (พ.ศ. 2449): King Chulalongkorn comes up the Sakae Krang to เมืองอุไทยธานี; the raft houses line the banks
      id: 'visit',
      kind: 'celebrate',
      t: [20.2, 25.4],
      year: {hold: 1906},
      caption: {t0: 20.3, title: 'ร.5 เสด็จเมืองอุไทยธานี', sub: 'พ.ศ. 2449 เรือนแพเรียงสองฝั่งแม่น้ำ'},
      callouts: [{label: 'เรือนแพ', dx: 110, dy: -150, p: [1.2, 0.5, 2.2], t0: 22.4, t1: 24.4}],
      camera: [VS_IN, VS_END],
    },
    {
      // the grow shot: the town spreads along the river, roads and the bridge east
      id: 'grow',
      kind: 'grow',
      t: [25.4, 32.8],
      year: [1907, 1977],
      caption: {t0: 25.5, title: 'เมืองโตริมแม่น้ำสะแกกรัง', sub: 'ตลาด ถนน สะพาน บ้านเรือนขยาย'},
      era: 'ปัจจุบัน',
      camera: [GR_IN, GR_END],
    },
    {
      // 5 เม.ย. 2522: King Bhumibol unveils the statue of สมเด็จพระปฐมบรมมหาชนก in its pavilion on Khao Sakae Krang
      id: 'statue',
      kind: 'build',
      t: [33.4, 38.8],
      year: {hold: 1979},
      caption: {t0: 33.5, title: 'พระบรมรูปบนเขาสะแกกรัง', sub: '5 เม.ย. 2522 สมเด็จพระปฐมบรมมหาชนก'},
      callouts: [{label: 'เขาสะแกกรัง', dx: -150, dy: -150, p: [HILL[0], 2.2, HILL[1]], t0: 36.4, t1: 38.6}],
      camera: [ST_IN, ST_END],
    },
    {
      // 9 ธ.ค. 2534: Thungyai-Huai Kha Khaeng, Thailand's first natural World Heritage site, a year after Seub Nakhasathien's death
      id: 'heritage',
      kind: 'discover',
      t: [39.8, 45.0],
      year: {hold: 1991},
      caption: {t0: 39.9, title: 'ห้วยขาแข้งเป็นมรดกโลก', sub: '9 ธ.ค. 2534 หนึ่งปีหลังสืบ นาคะเสถียรจากไป'},
      callouts: [{label: 'ห้วยขาแข้ง', dx: 110, dy: -150, p: [LICK[0] - 1.4, 1.2, LICK[1] - 0.6], t0: 42.4, t1: 44.8}],
      camera: [HE_IN, HE_END],
    },
    {
      // the payoff: the raft-house town on the river at dusk, Wat Sangkat lit on its hill
      id: 'rafts',
      kind: 'procession',
      t: [45.2, 54.4],
      year: [1992, 2025.5],
      caption: {t0: 45.3, t1: 53.8, title: 'ชุมชนเรือนแพสะแกกรัง', sub: 'บ้านลอยน้ำ ใต้วัดบนเขาสะแกกรัง'},
      callouts: [{label: 'วัดสังกัสรัตนคีรี', dx: -170, dy: -140, p: [HILL[0], 2.4, HILL[1]], t0: 48.6, t1: 53.4}],
      camera: [RF_IN, RF_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
