// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/krabi.md; the owner delegated the pick, 24 Dec 2569): hero / sword / town / move / rubber /
// park / grow / market / khanap / today. One held year: 2526 (อุทยานแห่งชาติหาดนพรัตน์ธารา-หมู่เกาะพีพี, ราชกิจจานุเบกษา
// เล่ม 100 ตอน 160, 6 ต.ค. 2526). The swords' legend (no year), the town at บ้านตลาดเก่า (ประมาณ 2415; 2418 under Bangkok),
// the move to ปากน้ำ (2443, one wiki page) and the rubber era (a period) name no year and the counter keeps moving through
// them under "ราว" (approxBefore 1960).
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {CHAO_FA, CRAB, DIG, GROVE, KKN_E, KKN_W, OLD_HALL, OLD_LANDING, RACKS, SWORDS_AT} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant sword on เกาะกลาง, the estuary, the town and the river behind it, seen from the south over the bay
export const COVER_AZ = -6;
export const COVER_EL = 36;
const CT: [number, number] = [2, 2];
const C0: Key = [0, CT[0], 6, CT[1], 262, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, CT[0] - 1, 6, CT[1] + 1, 244, COVER_AZ + 4, COVER_EL - 1, 30];
// the legend: villagers dig two ancient swords out of the high ground west of the old town, seen from the south-east
const SW_IN: Key = [4.6, DIG[0] + 1.0, 0.6, DIG[1] + 1.0, 17, 24, 41, 30];
const SW_END: Key = [8.8, DIG[0] + 0.8, 0.6, DIG[1] + 0.4, 14, 38, 41, 30];
// ราว 2415: the first governor's boat comes up the river to the old town; the procession walks to the new hall
const TN_IN: Key = [10.6, OLD_LANDING[0] - 0.6, 0.6, OLD_LANDING[1] + 0.6, 19, 34, 42, 30];
const TN_END: Key = [15.2, OLD_HALL[0] + 0.6, 0.8, OLD_HALL[1] + 0.2, 17, 48, 42, 30];
// ราว 2443: the town moves down to ปากน้ำ: boats come down the river, a coastal steamer comes up to the deep-water landing
const MV_IN: Key = [16.9, CHAO_FA[0] - 0.4, 0.6, CHAO_FA[1] + 1.6, 26, 26, 40, 30];
const MV_END: Key = [21.2, CHAO_FA[0] - 0.6, 0.6, CHAO_FA[1] + 1.2, 21, 40, 40, 30];
// rubber: the groves on the high ground west of the town, tappers at dawn, sheets on the racks, seen from the south-west
const RB_IN: Key = [22.9, RACKS[0] - 0.6, 0.8, RACKS[1] + 0.4, 18, -20, 41, 30];
const RB_END: Key = [27.2, RACKS[0] - 1.6, 0.8, RACKS[1] - 0.2, 16, 30, 41, 30];
// 2526: the national park: longtails cross the bay toward พีพี and ไร่เลย์'s karst at the tile's south-west edge, seen from
// the east over the bay
const PK_IN: Key = [29.3, -16.0, 6.0, 24.0, 52, 112, 32, 30];
const PK_END: Key = [33.0, -22.0, 6.0, 27.0, 50, 124, 32, 30];
// the grow shot: the town fills the west bank, wide from the north over the estuary, swinging east toward เกาะกลาง
const GR_IN: Key = [35.4, -2, 1, -6, 172, 172, 38, 30];
const GR_END: Key = [40.9, -2, 1, -6, 196, 128, 38, 30];
// the night market by the black crab, seen from across the river (the east bank)
const MK_IN: Key = [42.6, CRAB[0] - 0.6, 0.6, CRAB[1] + 0.8, 16, 64, 38, 30];
const MK_END: Key = [46.9, CRAB[0] - 0.8, 0.6, CRAB[1] + 0.4, 14, 82, 37, 30];
// the payoff: เขาขนาบน้ำ at dusk from downriver, longtails between its two peaks, the lit riverfront, the swords behind
const KH_C: [number, number] = [(KKN_W[0] + KKN_E[0]) / 2, (KKN_W[1] + KKN_E[1]) / 2];
const KH_IN: Key = [48.6, KH_C[0] - 0.6, 3.4, KH_C[1] - 2.2, 34, -14, 30, 30];
const KH_END: Key = [53.6, KH_C[0] - 0.6, 3.4, KH_C[1] - 2.2, 32, 6, 30, 30];
// the landing at night: เขาขนาบน้ำ's two peaks over the river, the lit riverfront and longtails below, the crossed swords
// glowing behind, เขาพนมเบญจา the dark mass at the back; the end card on the sky
// close, low and level from the south down the river: the peaks fill the bottom third under the end card, and the sky above
// them is open for the finale's fireworks, which burst ~70 units out behind the peaks (layout.finaleAt), never near the lens
const END: Key = [56.4, KH_C[0] - 0.4, 4.4, KH_C[1] - 1.4, 31, -3, 5, 30];
const END2: Key = [60, KH_C[0] - 0.4, 4.4, KH_C[1] - 1.4, 29, 3, 5, 30];
export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1854,
  after: 2026,
  camera: [
    ...between(C1, SW_IN, 4),
    ...between(SW_END, TN_IN, 3),
    ...between(TN_END, MV_IN, 3, 0.1),
    ...between(MV_END, RB_IN, 3, 0.1),
    ...between(RB_END, PK_IN, 3, 0.1),
    ...between(PK_END, GR_IN, 3, 0.1),
    ...between(GR_END, MK_IN, 4, 0.1),
    ...between(MK_END, KH_IN, 3, 0.1),
    ...between(KH_END, END, 3),
    END,
    END2,
  ],
  beats: [
    {
      // the cover: a giant ancient sword half out of the earth on เกาะกลาง at legend scale, villagers pulling it up on ropes.
      // No caption.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1855, 1857],
      camera: [C0, C1],
    },
    {
      // the legend of the name: two ancient swords found in the land (the provincial seal: "อาวุธโบราณซึ่งมีผู้ค้นพบในท้องที่
      // จังหวัด จำนวน 2 เล่ม"). No year on screen; the counter keeps moving.
      id: 'sword',
      kind: 'discover',
      t: [3.0, 9.2],
      year: [1858, 1870],
      caption: {t0: 3.2, title: 'ขุดพบกระบี่โบราณ 2 เล่ม', sub: 'ตำนานชื่อเมือง ที่มาของตรากระบี่ไขว้'},
      camera: [SW_IN, SW_END],
    },
    {
      // ประมาณ 2415 (Rama V): บ้านปกาสัย raised to a town named เมืองกระบี่, its seat at ตำบลกระบี่ใหญ่ (บ้านตลาดเก่า), หลวงเทพเสนา
      // the first ruler; 2418 a เมืองจัตวา under Bangkok. Approximate: the counter passes ราว 2414-2420 without a hold.
      id: 'town',
      kind: 'procession',
      t: [9.5, 15.6],
      year: [1871, 1877],
      caption: {t0: 9.6, title: 'ตั้งเมืองกระบี่ที่ตลาดเก่า', sub: 'สมัย ร.5 หลวงเทพเสนาเป็นเจ้าเมืองคนแรก'},
      era: 'รัตนโกสินทร์',
      camera: [TN_IN, TN_END],
    },
    {
      // 2443 (th.wikipedia, one source): the seat moves down to ตำบลปากน้ำ, near the river mouth with a deep channel. The
      // counter passes ราว 2440-2446.
      id: 'move',
      kind: 'arrive',
      t: [15.9, 21.6],
      year: [1897, 1903],
      caption: {t0: 16.0, title: 'ย้ายเมืองลงมาที่ปากน้ำ', sub: 'ใกล้ปากอ่าว ร่องน้ำลึก เรือใหญ่เข้าเทียบท่าได้'},
      camera: [MV_IN, MV_END],
    },
    {
      // the rubber era (a period: no year named), the groves on the high ground west of the town
      id: 'rubber',
      kind: 'trade',
      t: [21.9, 27.6],
      year: [1925, 1958],
      caption: {t0: 22.0, title: 'สวนยางพาราเต็มเนินเขา', sub: 'กรีดยางตอนรุ่งสาง ตากแผ่นยาง ส่งออกทางเรือ'},
      callouts: [{label: 'สวนยาง', dx: -120, dy: -150, p: [GROVE.c[0] + 2.4, 1.2, GROVE.c[1] + 1.2], t0: 24.4, t1: 27.3}],
      camera: [RB_IN, RB_END],
    },
    {
      // 6 ต.ค. 2526: อุทยานแห่งชาติหาดนพรัตน์ธารา-หมู่เกาะพีพี (Royal Gazette vol. 100 part 160)
      id: 'park',
      kind: 'discover',
      t: [27.9, 33.8],
      year: {hold: 1983},
      caption: {t0: 28.0, title: 'อุทยานแห่งชาติหมู่เกาะพีพี', sub: '6 ต.ค. 2526 หาดนพรัตน์ธารา-หมู่เกาะพีพี'},
      era: 'ปัจจุบัน',
      camera: [PK_IN, PK_END],
    },
    {
      // the grow shot: the town fills the west bank as the tourists come (no year named)
      id: 'grow',
      kind: 'grow',
      t: [34.1, 41.3],
      year: [1984, 2012],
      caption: {t0: 34.2, title: 'เมืองท่องเที่ยวโตริมแม่น้ำ', sub: 'เรือหางยาวพาไปไร่เลย์ อ่าวนาง พีพี'},
      camera: [GR_IN, GR_END],
    },
    {
      // the night market and the walking street by the black crab (no year named)
      id: 'market',
      kind: 'trade',
      t: [41.6, 47.2],
      year: [2013, 2020],
      caption: {t0: 41.7, title: 'ตลาดปูดำริมแม่น้ำ', sub: 'ถนนคนเดินกระบี่ ข้างประติมากรรมปูดำยักษ์'},
      callouts: [{label: 'ปูดำ', dx: 120, dy: -150, p: [CRAB[0], 1.0, CRAB[1]], t0: 43.6, t1: 46.9}],
      camera: [MK_IN, MK_END],
    },
    {
      // the payoff: เขาขนาบน้ำ at dusk, longtails between its peaks, the lit riverfront; the cover's swords rise behind (callback)
      id: 'khanap',
      kind: 'celebrate',
      t: [47.5, 54.0],
      year: [2021, 2025.5],
      caption: {t0: 47.6, t1: 53.6, title: 'เขาขนาบน้ำ', sub: 'สองภูเขาขนาบแม่น้ำ เรือหางยาวเข้าออกปากน้ำ'},
      callouts: [
        {label: 'เขาขนาบน้ำ', dx: -130, dy: -150, p: [KKN_W[0], 3.2, KKN_W[1]], t0: 49.0, t1: 51.6},
        {label: 'กระบี่คู่ ตำนานชื่อเมือง', dx: 120, dy: -140, p: [SWORDS_AT[0], 2.6, SWORDS_AT[1]], t0: 51.0, t1: 53.5},
      ],
      camera: [KH_IN, KH_END],
    },
    {id: 'today', kind: 'today', t: [54.2, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
