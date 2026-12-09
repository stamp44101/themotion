// Throwaway style frames for Bueng Kan's cover (30 Nov 2026; docs/briefs/buengkan.md). The rules from experiments §17-§20:
// the symbol fills ~1/3 of the frame at second 0 on the whole land tile at legend scale; it is half made by hand at frame 0
// (no blank canvas) and changes shape, not only colour. Both stand on the real map (the Mekong and Laos behind).
// A1 (cloud's pick): ภูทอก. The sandstone tower at legend scale on the south-east edge (its real bearing); at frame 0 its
// wooden walkway winds half way up, villagers carry planks up behind the front and a monk walks ahead; the planks run on
// round and up the cliffs to the top by 2.4 s and a sala goes up on the summit.
// A2: ยางพารา. A giant rubber tree tapped (Trang's hero), the province's living; but Trang opened on the same tree.
import React from 'react';
import {BUENGKAN} from '../cities/buengkan';
import {Waters} from '../cities/buengkan/Landmarks';
import {Person, PhuTok} from '../cities/buengkan/PhuTok';
import {coverFront} from '../cities/buengkan/actors';
import {PHU_TOK, TOK_H, TOK_R} from '../cities/buengkan/places';
import {RubberTree} from '../cities/trang/Hero';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';

const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};

const keys = buildStory({
  duration: 60,
  before: 1895,
  after: 2026,
  camera: [],
  beats: [
    {
      id: 'open',
      t: [0, 8],
      year: [1897, 1897.4],
      camera: [
        [0, 14, 6, 14, 250, 52, 33, 30],
        [3, 15, 6, 15, 230, 56, 32, 30],
        [8, 15, 6, 15, 220, 62, 33, 30],
      ],
    },
  ],
});

const base = (id: string, Hero: React.FC<{t: number}>): CityConfig => {
  const L: React.FC<LandmarkProps> = ({t}) => (
    <group>
      <Waters />
      <Hero t={t} />
    </group>
  );
  return {
    ...BUENGKAN,
    id,
    story: {...BUENGKAN.story, captions: [], eras: [], yearAt: keys.yearAt, beat: keys.beat, beats: keys.beats},
    layout: {...BUENGKAN.layout, cameraKeys: keys.cameraKeys},
    Landmarks: L,
    callouts: [],
    actors: [],
  };
};

export const BUENGKAN_A1 = base('buengkan-a1', ({t}) => (
  <group position={[PHU_TOK[0], 0, PHU_TOK[1]]}>
    <PhuTok H={TOK_H} R={TOK_R} front={coverFront(t)} t={t} crew={t < 2.5} sala={smooth((t - 2.2) / 0.5)} />
  </group>
));
const RUBBER_AT: [number, number] = [14, 18];
export const BUENGKAN_A2 = base('buengkan-a2', ({t}) => (
  <group position={[RUBBER_AT[0], 0, RUBBER_AT[1]]}>
    <RubberTree t={t} S={30} />
    <group position={[2.2, 0, 2.6]} scale={0.5}>
      <Person i={1} step={0} still />
    </group>
  </group>
));
