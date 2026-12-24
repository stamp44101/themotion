// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/satun.md; the owner delegated the pick, 24 Dec 2569): hero / settle / raja / kuden / treaty /
// tarutao / grow / islands / geopark / today. Held years (sourced to the day): 2452 (the Anglo-Siamese treaty of 10 มี.ค. 2452,
// modern count), 2517 (อุทยานแห่งชาติตะรุเตา, 19 เม.ย. 2517) and 2561 (the UNESCO Global Geopark, เม.ย. 2561). The founding
// (ราว 2351; the governor list starts 2356), the raja's installation (ราว 2386; 1839 in one source) and the mansion (ราว 2441;
// 2445 in another) are disputed or approximate: their counters keep moving and read "ราว" (index.ts).
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {FOSSIL, KHAOYAI, KUDEN, LANDING, LIPE, MOSQUE, PAKBARA, PHANTE} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant trilobite crawling north through the bay, the whole tile from the south (เกาะตะรุเตา left, the town right)
export const COVER_AZ = 6;
export const COVER_EL = 46;
const CT: [number, number] = [-42, -20];
const C0: Key = [0, CT[0], 4, CT[1], 320, COVER_AZ, COVER_EL, 30];
const C1: Key = [2.8, CT[0] + 1, 4, CT[1] + 2, 300, COVER_AZ + 4, COVER_EL - 1, 30];
// ราว 2351: the settlers' boats come up คลองมำบัง to the west bank and raise the kampung, seen from the south-west
const SE_IN: Key = [4.6, LANDING[0] - 0.9, 0.5, LANDING[1] + 2.0, 18, -28, 42, 30];
const SE_END: Key = [8.8, LANDING[0] - 1.6, 0.5, LANDING[1] + 0.4, 16, -14, 40, 30];
// ราว 2386: the raja's barge procession up the canal and on to the istana, seen from the south-east
const RJ_IN: Key = [10.6, LANDING[0] + 1.0, 0.5, LANDING[1] + 0.6, 15, 24, 41, 30];
const RJ_END: Key = [15.0, 1.0, 0.5, -0.8, 13, 40, 41, 30];
// ราว 2441: คฤหาสน์กูเด็น goes up, seen from the south-east
const KD_IN: Key = [16.6, KUDEN[0] + 0.2, 0.6, KUDEN[1] + 0.4, 11, 28, 38, 30];
const KD_END: Key = [21.0, KUDEN[0], 0.8, KUDEN[1] + 0.2, 9.5, 44, 36, 30];
// 2452: the Siamese launch lands its officials and the flag goes up in front of the mansion, seen from the south-west
const TR_IN: Key = [22.8, 0.0, 0.6, 0.3, 13, -30, 40, 30];
const TR_END: Key = [27.0, 0.8, 0.8, -0.1, 11, -14, 38, 30];
// 2517: the park boat lands at อ่าวพันเตมะละกา on เกาะตะรุเตา, seen from the north-west over the sea
const TT_IN: Key = [29.4, PHANTE[0] + 0.6, 0.5, PHANTE[1], 22, -128, 36, 30];
const TT_END: Key = [33.2, PHANTE[0] + 1.6, 0.8, PHANTE[1] + 0.2, 19, -112, 34, 30];
// the grow shot: close over the town from the south-west, the shophouses and the market going up down the main street and
// the mosque's dome rising, then pulling back and round to the south-east as it spreads out along its roads
const GR_IN: Key = [35.2, 0.4, 0.5, 1.4, 30, -32, 44, 30];
const GR_END: Key = [40.8, -1.5, 0.5, -1.0, 102, 20, 44, 30];
// the boats to เกาะหลีเป๊ะ: out of ปากบารา past เกาะเขาใหญ่ toward the tile's west edge, seen from behind the pier (north-east): the pier at the bottom, the boats strung out
// away from it toward หมู่เกาะอาดัง–ราวี–หลีเป๊ะ on the horizon
const IS_IN: Key = [42.8, -69.0, 0.5, -39.5, 26, 128, 22, 30];
const IS_END: Key = [45.8, -83.0, 0.5, -28.5, 26, 124, 16, 30];
// the payoff: เกาะเขาใหญ่'s spires at golden hour, seen head-on into the fossil bay (it faces south-east), the longtails and the
// visitors at the trilobite
const GP_IN: Key = [47.8, KHAOYAI[0] + 0.4, 1.0, KHAOYAI[1] + 0.6, 17, 40, 30, 30];
const GP_END: Key = [52.4, KHAOYAI[0] + 0.6, 1.2, KHAOYAI[1] + 0.4, 15, 58, 28, 30];
// the landing and the finale: round to the south-west of the spires so ปากบารา's lights stand behind them at dusk, close
// enough that the spires stand big
const END: Key = [56.8, KHAOYAI[0] + 1.2, 1.6, KHAOYAI[1] - 0.6, 30, -38, 24, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1780,
  after: 2026,
  camera: [
    ...between(C1, SE_IN, 6),
    ...between(SE_END, RJ_IN, 3),
    ...between(RJ_END, KD_IN, 3),
    ...between(KD_END, TR_IN, 3),
    ...between(TR_END, TT_IN, 6, 0.8),
    ...between(TT_END, GR_IN, 4, 0.6),
    ...between(GR_END, IS_IN, 4, 0.5),
    ...between(IS_END, GP_IN, 4, 0.2),
    ...between(GP_END, END, 4),
    END,
    [60, KHAOYAI[0] + 1.4, 1.6, KHAOYAI[1] - 0.8, 27, -44, 23, 30],
  ],
  beats: [
    {
      // the cover: a giant trilobite, the seabed of 470 million years ago that the geopark's limestone keeps, crawls north
      // through the bay between เกาะตะรุเตา and the mainland. No caption.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1796, 1799],
      camera: [C0, C1],
    },
    {
      // ราว 2351 (1808, en.wiki; the governor list on th.wiki starts at 2356): Malay settlers found the town on คลองมำบัง under
      // ไทรบุรี (Kedah). No year held; the caption ends at 6.5 s as the counter passes 2351
      id: 'settle',
      kind: 'build',
      t: [3.0, 9.0],
      year: [1803, 1813],
      caption: {t0: 3.2, t1: 6.5, title: 'กำเนิดเมืองมำบังสาครา', sub: 'ราว พ.ศ. 2351 ชาวมลายูตั้งบ้านริมคลองมำบัง'},
      era: 'รัตนโกสินทร์',
      camera: [SE_IN, SE_END],
    },
    {
      // ราว 2386 (1843; 1839 in Royal Ark): Rama III installs ตนกูมูฮัมหมัดอาเก็บ as raja of Setul; the barge procession up the
      // canal to his istana. Disputed: the counter keeps moving
      id: 'raja',
      kind: 'procession',
      t: [9.3, 15.2],
      year: [1839, 1848],
      caption: {t0: 9.4, title: 'ขบวนแห่เจ้าเมืองสตูล', sub: 'ราว พ.ศ. 2386 ร.3 ตั้งตนกูมูฮัมหมัดอาเก็บครองเมือง'},
      camera: [RJ_IN, RJ_END],
    },
    {
      // ราว 2441 (ASA conservation award; 2445 elsewhere): พระยาภูมินารถภักดี (ตนกูบาฮารุดดิน) builds the mansion for Rama V's
      // visit, which never came. Approximate: the counter keeps moving
      id: 'kuden',
      kind: 'build',
      t: [15.5, 21.3],
      year: [1895, 1903],
      caption: {t0: 15.6, title: 'คฤหาสน์รอรับเสด็จ ร.5', sub: 'ราว พ.ศ. 2441 เจ้าเมืองสร้างไว้ แต่ไม่ได้เสด็จมาประทับ'},
      callouts: [{label: 'คฤหาสน์กูเด็น', dx: 120, dy: -150, p: [KUDEN[0], 1.4, KUDEN[1]], t0: 18.6, t1: 21.2}],
      camera: [KD_IN, KD_END],
    },
    {
      // 10 มี.ค. 2452 (10 Mar 1909; ร.ศ. 127, 2451 by the old count): the Anglo-Siamese treaty gives ไทรบุรี and ปะลิส to Britain,
      // and Satun stays with Siam. Held 2452 (the modern count the counter uses throughout)
      id: 'treaty',
      kind: 'arrive',
      t: [21.6, 27.4],
      year: {hold: 1909},
      caption: {t0: 21.7, title: 'สตูลอยู่กับสยาม', sub: '10 มี.ค. 2452 ไทรบุรีไปเป็นของอังกฤษ สตูลยังเป็นของไทย'},
      camera: [TR_IN, TR_END],
    },
    {
      // 19 เม.ย. 2517 (19 Apr 1974): อุทยานแห่งชาติตะรุเตา, the old penal island (a sub line only)
      id: 'tarutao',
      kind: 'discover',
      t: [27.7, 33.4],
      year: {hold: 1974},
      caption: {t0: 27.8, title: 'อุทยานแห่งชาติตะรุเตา', sub: '19 เม.ย. 2517 เกาะที่เคยเป็นทัณฑสถาน กลายเป็นอุทยานทะเล'},
      era: 'ปัจจุบัน',
      camera: [TT_IN, TT_END],
    },
    {
      // the grow shot: the town spreads out from the canal along its roads (no year named)
      id: 'grow',
      kind: 'grow',
      t: [33.7, 41.0],
      year: [1975, 1997],
      caption: {t0: 33.8, title: 'เมืองสตูลขยายตัว', sub: 'บ้านเรือนแผ่จากคลองมำบัง ตามถนนสู่ทุกทิศ'},
      callouts: [{label: 'มัสยิดกลางสตูล', dx: 120, dy: -170, p: [MOSQUE[0], 1.2, MOSQUE[1]], t0: 38.2, t1: 40.8}],
      camera: [GR_IN, GR_END],
    },
    {
      // the speedboats from ปากบารา to the far islands (a period, no year named); เกาะหลีเป๊ะ at the tile's west edge on its bearing
      id: 'islands',
      kind: 'arrive',
      t: [41.3, 46.0],
      year: [1998, 2016],
      caption: {t0: 41.4, title: 'เรือเร็วสู่เกาะหลีเป๊ะ', sub: 'จากท่าเรือปากบารา สู่ทะเลอันดามัน'},
      callouts: [{label: 'เกาะหลีเป๊ะ', dx: 110, dy: -140, p: [LIPE[0], 0.6, LIPE[1]], t0: 44.2, t1: 46.0}],
      camera: [IS_IN, IS_END],
    },
    {
      // เม.ย. 2561 (17 Apr 2018): UNESCO names Satun Thailand's first Global Geopark. The payoff: the longtails at เกาะเขาใหญ่'s
      // spires, and the visitors at the trilobite in the rock (the cover's giant: the callback)
      id: 'geopark',
      kind: 'celebrate',
      t: [46.3, 52.6],
      year: {hold: 2018},
      caption: {t0: 46.4, t1: 52.4, title: 'อุทยานธรณีโลกสตูล', sub: 'เม.ย. 2561 ยูเนสโกรับรอง เป็นแห่งแรกของไทย'},
      callouts: [{label: 'ไทรโลไบต์ 470 ล้านปี', dx: 110, dy: -160, p: [FOSSIL[0], 0.9, FOSSIL[1]], t0: 48.6, t1: 52.4}],
      camera: [GP_IN, GP_END],
    },
    {id: 'today', kind: 'today', t: [52.9, 56.8], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
