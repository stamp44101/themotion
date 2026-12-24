// Pure data (no React/three) so scripts/export_timeline.mjs can import it for the soundtrack.
// Beats own their seconds (src/engine/story.ts); the beats, verbs, held years and what is approximate are the brief's
// storyline v1 table (docs/briefs/phatthalung.md, cloud's call under the owner's delegation, 24 Dec 2569): hero / chaiburi /
// war / lampam / wang / rail / grow / bridge / nora / today. Held years: 2550 (the 80th-birthday bridge opened, 9 Jan 2007)
// and 2564 (Nora on UNESCO's list, 15 Dec 2021); the counter lands on 2569. The Chaiburi founding (2172 or ราว 2223), the
// Tha Samet stand (2328), the move to Lampam (no sourced year), the palaces (2412-2434), the railway (2456) and the move to
// คูหาสวรรค์ (2467) are spans shown with ราว and never held.
import {between, type CameraKey} from '../../engine/glide';
import {buildStory} from '../../engine/story';
import {BRIDGE_Z, CALLBACK_AT, CHAIBURI, COVER_AT, LAMPAM, OK_THALU, STAGE, STATION, THALE_NOI_C, THA_SAMET, WANG} from './places';

type Key = CameraKey;
// [t, target x, y, z, distance, azimuth, elevation, fov]; azimuth from +z (south) toward +x (east)
// the cover: the giant Nora dancer on the plain, the whole tile from the south
const C0: Key = [0, COVER_AT[0] - 6, 33, COVER_AT[1] + 4, 330, 8, 32, 30];
const C1: Key = [2.8, COVER_AT[0] - 6, 33, COVER_AT[1] + 4, 318, 11, 33, 30];
// chaiburi: the star fort and the town going up in the ring of hills, from the south-east
const CH_IN: Key = [4.4, CHAIBURI[0] + 0.6, 0.8, CHAIBURI[1] - 0.8, 34, 30, 40, 30];
const CH_END: Key = [8.4, CHAIBURI[0] + 0.4, 0.8, CHAIBURI[1] - 1.4, 30, 8, 40, 30];
// war: the stand at Khlong Tha Samet at the north edge, from the south across the defenders
const WA_IN: Key = [9.8, THA_SAMET[0], 0.6, THA_SAMET[1] - 0.8, 30, -14, 36, 30];
const WA_END: Key = [14.2, THA_SAMET[0] + 0.6, 0.6, THA_SAMET[1] - 1.0, 27, 12, 36, 30];
// lampam: the boats come in from the lake to the canal mouth, from the land (west-south-west) out over the water
const LA_IN: Key = [16.2, LAMPAM[0] + 1.4, 0.4, LAMPAM[1] + 1.0, 30, -104, 40, 30];
const LA_END: Key = [20.4, LAMPAM[0] + 1.0, 0.4, LAMPAM[1] + 1.0, 27, -86, 40, 30];
// wang: the governor's palaces on the canal, the trade boats on the lake, from the south
const WG_IN: Key = [22.2, WANG[0] + 2.6, 0.6, WANG[1] + 2.4, 34, -62, 46, 30];
const WG_END: Key = [26.4, WANG[0] + 3.4, 0.6, WANG[1] + 3.2, 36, -40, 46, 30];
// rail: the train pulls in under Khao Ok Thalu and the town moves to the station, from the south-east
const RA_IN: Key = [28.0, STATION[0] + 3.0, 2.0, STATION[1] - 1.4, 48, 80, 32, 30];
const RA_END: Key = [32.2, STATION[0] + 2.2, 2.0, STATION[1] - 1.8, 46, 66, 32, 30];
// grow: the town round the mountain, the paddies to the lake, wide from the south
const GR_IN: Key = [34.2, 8, 1, -4, 166, -6, 40, 30];
const GR_END: Key = [40.2, 10, 1, -6, 182, 22, 40, 30];
// bridge: the 5.45 km road across the lake from Thale Noi, from the south-west
const BR_IN: Key = [42.0, 50, 0.8, BRIDGE_Z + 0.6, 40, 104, 30, 30];
const BR_END: Key = [45.0, 47, 0.8, BRIDGE_Z + 0.4, 36, 86, 30, 30];
void THALE_NOI_C;
// nora: the stage at the foot of the mountain, the giant dancer rising beside the ridge, from the south-east
const NO_IN: Key = [46.8, 16.4, 5.4, -11.0, 60, 82, 28, 30];
const NO_END: Key = [54.0, 16.4, 5.8, -11.2, 58, 62, 26, 30];
// the end: close on Khao Ok Thalu lit at night with the giant beside it
const END: Key = [56.6, 16.7, 5.2, -12.4, 46, 70, 22, 30];

export const STORY = buildStory({
  duration: 60,
  standard: 1,
  before: 1600,
  after: 2026,
  camera: [
    ...between(C1, CH_IN, 4),
    ...between(CH_END, WA_IN, 3),
    ...between(WA_END, LA_IN, 4),
    ...between(LA_END, WG_IN, 3),
    ...between(WG_END, RA_IN, 3),
    ...between(RA_END, GR_IN, 4),
    ...between(GR_END, BR_IN, 4),
    ...between(BR_END, NO_IN, 3),
    ...between(NO_END, END, 4),
    END,
    [60, 16.6, 5.2, -12.2, 43, 64, 22, 30],
  ],
  beats: [
    {
      // the cover: a giant Nora dancer kneels in the wai khru, rises, spreads her arms and dances. No counter.
      id: 'hero',
      kind: 'legend',
      t: [0, 3.0],
      year: [1600, 1600.5],
      camera: [C0, C1],
    },
    {
      // Farisi (ฟ้าริสี), Sultan Sulaiman's brother, builds the town at Khao Chaiburi; the star fort is Narai's era.
      // Founding year disputed (2172 per the province, ราว 2223 per another source): a span, never held
      id: 'chaiburi',
      kind: 'build',
      t: [3.0, 8.6],
      year: [1620, 1660],
      caption: {t0: 3.1, title: 'ตั้งเมืองที่เขาชัยบุรี', sub: 'ป้อมรูปดาวในวงล้อมภูเขา สมัยอยุธยา'},
      era: 'อยุธยา',
      camera: [CH_IN, CH_END],
    },
    {
      // the Nine Armies' war (2328): Phraya Phatthalung and ~1,000 townsmen stand against the Burmese at Khlong Tha Samet
      id: 'war',
      kind: 'fight',
      t: [8.6, 14.6],
      year: [1783, 1788],
      caption: {t0: 8.7, title: 'ต้านทัพพม่าที่ท่าเสม็ด', sub: 'สงครามเก้าทัพ ชาวเมืองราวพันคนตั้งรับ'},
      era: 'รัตนโกสินทร์',
      camera: [WA_IN, WA_END],
    },
    {
      // the town moves to บ้านลำปำ on the lake shore (the town moved several times; no sourced year): a span
      id: 'lampam',
      kind: 'arrive',
      t: [14.6, 20.6],
      year: [1800, 1818],
      caption: {t0: 14.7, title: 'ย้ายเมืองมาริมทะเลสาบ', sub: 'บ้านลำปำ ปากคลองลำปำ'},
      callouts: [{label: 'วัดวัง', dx: -110, dy: -150, p: [50.6, 2.4, -4.8], t0: 18.6, t1: 20.4}],
      camera: [LA_IN, LA_END],
    },
    {
      // the governors' palaces (old 2412-2431, new 2434) beside the canal; the lake trade
      id: 'wang',
      kind: 'trade',
      t: [20.6, 26.6],
      year: [1866, 1892],
      caption: {t0: 20.7, title: 'วังเจ้าเมืองริมคลองลำปำ', sub: 'เรือสินค้าเข้าออกทะเลสาบสงขลา'},
      callouts: [{label: 'วังเจ้าเมืองพัทลุง', dx: 110, dy: -150, p: [WANG[0], 1.6, WANG[1]], t0: 23.2, t1: 26.2}],
      camera: [WG_IN, WG_END],
    },
    {
      // the southern line reaches Phatthalung (station 2456); the town moves to the station at คูหาสวรรค์ (2467)
      id: 'rail',
      kind: 'arrive',
      t: [26.6, 32.4],
      year: [1911, 1925],
      caption: {t0: 26.7, title: 'รถไฟมา เมืองย้ายตาม', sub: 'จากลำปำมาคูหาสวรรค์ ใต้เขาอกทะลุ'},
      callouts: [{label: 'เขาอกทะลุ', dx: 110, dy: -160, p: [OK_THALU[0], 9.6, OK_THALU[1]], t0: 29.4, t1: 32.2}],
      camera: [RA_IN, RA_END],
    },
    {
      // the grow shot: the town round the mountain, the rice plain out to the lake
      id: 'grow',
      kind: 'grow',
      t: [32.4, 40.4],
      year: [1926, 2002],
      caption: {t0: 32.5, title: 'อู่ข้าวของภาคใต้', sub: 'เมืองพัทลุงโตรอบเขาอกทะลุ'},
      camera: [GR_IN, GR_END],
    },
    {
      // 9 Jan 2550 (2007): the 80th-birthday bridge (สะพานเอกชัย) opens across the lake beside Thale Noi
      id: 'bridge',
      kind: 'build',
      t: [40.4, 45.4],
      year: {hold: 2007},
      caption: {t0: 40.5, title: 'สะพานข้ามทะเลสาบ', sub: 'เปิด 9 ม.ค. 2550 ยาว 5.45 กม. ยาวที่สุดในไทย'},
      era: 'ปัจจุบัน',
      callouts: [{label: 'ทะเลน้อย', dx: -110, dy: -150, p: [THALE_NOI_C[0] + 2, 0.6, THALE_NOI_C[1] - 1], t0: 42.4, t1: 45.2}],
      camera: [BR_IN, BR_END],
    },
    {
      // the payoff: 15 Dec 2564 (2021) Nora goes on UNESCO's list; a Nora stage under the mountain, the giant returns
      id: 'nora',
      kind: 'celebrate',
      t: [45.4, 54.4],
      year: {hold: 2021},
      caption: {t0: 45.5, t1: 53.8, title: 'โนรา มรดกโลก', sub: 'ยูเนสโกขึ้นทะเบียน 15 ธ.ค. 2564'},
      callouts: [{label: 'โรงโนรา', dx: 120, dy: -140, p: [STAGE[0], 1.6, STAGE[1]], t0: 48.0, t1: 51.2}],
      camera: [NO_IN, NO_END],
    },
    {id: 'today', kind: 'today', t: [54.6, 56.4], year: [2025.6, 2026]},
  ],
});

export const DURATION = STORY.duration;
export const yearAt = STORY.yearAt;
export const CAPTIONS = STORY.captions;
export const ERAS = STORY.eras;
