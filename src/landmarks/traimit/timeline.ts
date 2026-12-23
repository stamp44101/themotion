import {buildStory} from '../../engine/story';

// หลวงพ่อทองคำ, 60 s with a voice. The voice leads: every shot is cut on the recorded lines
// (public/vo/traimit_alisa_1.mp3), so a retime starts in LINES. Facts, sources and what is
// legend: docs/briefs/traimit.md.
export const DURATION = 60;

/** One spoken line: where it sits in the take, when it starts in the clip, and its phrases
 *  (text, start, end in the take) for the words on screen. */
export type Line = {id: string; src: [number, number]; at: number; words: [string, number, number][]};
export const LINES: Line[] = [
  {id: 'hook', src: [0, 6.56], at: 0.15, words: [['', 0, 3.5], ['จะรอดสายตาข้าศึก', 3.74, 4.94], ['ด้วยปูนขาวชั้นเดียว', 5.25, 6.56]]},
  {id: 'made', src: [7.23, 10.55], at: 7.7, words: [['เชื่อกันว่า', 7.23, 8.19], ['ท่านสร้างตั้งแต่\nสมัยสุโขทัย', 8.49, 10.55]]},
  {id: 'laid', src: [11.17, 16.34], at: 12.2, words: [['เล่ากันว่า', 11.17, 12.1], ['เมื่อสงครามมาถึง', 12.54, 13.78], ['มีคนโบกปูนทับท่านไว้\nทั้งองค์', 14.19, 16.34]]},
  {id: 'lost', src: [17.14, 20.17], at: 22.9, words: [['แล้วความลับนั้น', 17.14, 18.24], ['ก็หายไป\nพร้อมคนที่รู้', 18.64, 20.17]]},
  {id: 'river', src: [20.89, 24.72], at: 27.5, words: [['ท่านถูกย้ายมากรุงเทพฯ', 20.89, 22.5], ['ในฐานะพระปูนธรรมดา', 22.6, 24.72]]},
  {id: 'tin', src: [25.02, 29.22], at: 32.8, words: [['20 ปีที่วัดไตรมิตร', 25.02, 26.5], ['คนเดินผ่าน', 26.92, 27.83], ['โดยไม่มีใครรู้', 28.09, 29.22]]},
  {id: 'moved', src: [29.65, 35.63], at: 39.1, words: [['พฤษภาคม\nพ.ศ. 2498', 29.65, 32.27], ['ระหว่างย้าย', 32.69, 33.49], ['เชือกขาด', 33.72, 34.41], ['ปูนแตกออก', 34.82, 35.63]]},
  {id: 'today', src: [36.36, 40.59], at: 51.2, words: [['ของล้ำค่าที่สุด', 36.36, 37.57], ['บางที…', 38.11, 38.8], ['ก็อยู่ตรงหน้าเรามาตลอด', 39.14, 40.59]]},
];
const line = (id: string) => LINES.find((l) => l.id === id)!;
/** a moment of the take, in clip seconds */
export const when = (id: string, src: number) => line(id).at + src - line(id).src[0];
export const WORDS = LINES.flatMap((l) => l.words.filter(([w]) => w).map(([w, a, b]) => ({text: w, t0: when(l.id, a), t1: when(l.id, b)})));
/** the rope parts on "ขาด", the shell on "แตก" */
export const SNAP = when('moved', 34.0);
export const BREAK = when('moved', 35.1);

/** Shots: [from, to] in seconds; neighbours overlap where one dissolves into the next. */
export const SHOTS = {
  cover: [0, 7.5],
  hall: [6.8, 11.75],
  inside: [11.65, 18.65],
  torch: [17.85, 22.6],
  lamps: [22.0, 27.3],
  river: [26.15, 32.4],
  tin: [31.7, 38.7],
  crack: [38.1, BREAK + 0.5],
  burst: [BREAK, 51.1],
  today: [50.3, DURATION],
} as const;

const span = (id: keyof typeof SHOTS, next?: keyof typeof SHOTS): [number, number] => [SHOTS[id][0], next ? SHOTS[next][0] : SHOTS[id][1]];
export const STORY = buildStory({
  duration: DURATION,
  beats: [
    {id: 'cover', kind: 'build', t: span('cover', 'hall'), year: [1300, 1301]},
    {id: 'hall', kind: 'legend', t: span('hall', 'inside'), year: [1302, 1400]},
    {id: 'inside', kind: 'build', t: span('inside', 'torch'), year: [1702, 1703]},
    {id: 'torch', kind: 'fight', t: span('torch', 'lamps'), year: [1704, 1705]},
    {id: 'lamps', kind: 'legend', t: span('lamps', 'river'), year: [1706, 1800]},
    {id: 'river', kind: 'arrive', t: span('river', 'tin'), year: [1830, 1840]},
    {id: 'tin', kind: 'grow', t: span('tin', 'crack'), year: [1935, 1954]},
    {id: 'crack', kind: 'discover', t: span('crack', 'burst'), year: {hold: 1955}},
    {id: 'burst', kind: 'celebrate', t: [SHOTS.burst[0], SHOTS.today[0]], year: [1956, 1957]},
    {id: 'today', kind: 'today', t: [SHOTS.today[0], DURATION], year: {hold: 2026}},
  ],
});
export const yearAt = STORY.yearAt;
/** what the soundtrack needs: the lines and the cuts */
export const SOUND_EVENTS = {snap: SNAP, break: BREAK, lines: LINES.map((l) => ({id: l.id, src: l.src, at: l.at})), shots: SHOTS};
