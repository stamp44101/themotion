import {STORY} from './timeline';

// The reel is ten stages with a camera each (night/journey/gold.tsx), so there is no one camera
// track to declare: these keys only tell the checks that the picture is covered end to end.
/** What scripts/check_story.mjs reads for a landmark reel (no city layout). The spoken words are
 *  the captions; they live in WORDS (timeline.ts), not in the story. */
export const WAT_TRAIMIT = {
  landmark: true as const,
  /** stage sets, not a map: no place stands in a compass direction from another */
  stages: true as const,
  story: {
    ...STORY,
    intro: {kicker: 'ตำนานใน 1 นาที', title: 'หลวงพ่อทองคำ', sub: 'ใครจะไปเชื่อ ว่ารอดเพราะปูนขาว'},
    finale: {kicker: 'วัดไตรมิตรวิทยาราม เยาวราช', title: 'หลวงพ่อทองคำ', sub: 'ทอง 5.5 ตัน ที่เคยซ่อนอยู่ในปูนขาว'},
  },
  callouts: STORY.callouts,
  cameraKeys: [[0, 0, 0, 0, 10, 0, 10, 30], [60, 0, 0, 0, 10, 0, 10, 30]] as [number, number, number, number, number, number, number, number][],
  soundtrack: 'soundtrack_traimit.wav',
};
