// Throwaway style frames for Phang Nga's cover (13 Dec 2026; docs/briefs/phangnga_research.md part 2). The rules from
// experiments §17-§20: the symbol on the whole land tile at legend scale, half made by hand at frame 0, changing shape. Both
// stand on the real map (src/cities/phangnga/places.ts, 150 m/unit).
// A (cloud's pick): เกาะตาปู. The nail of Ao Phang Nga carved where it stands; at frame 0 its lower half is a rough block with
// the chisel and mallet at work; the block becomes the undercut waist and a longtail laps its foot (the clip's cover).
// B: เรือขุดแร่. The tin dredge of the provincial seal half built in its pond west of the town ridge: the hull and sheds stand,
// the bucket ladder swings down and is bolted on, then the chain turns and the stack smokes.
import React from 'react';
import {PHANGNGA} from '../cities/phangnga';
import {Dredge, smooth} from '../cities/phangnga/Cover';
import {FlatWater, PhangngaLandmarks, SEA_SHAPE, shapeOf} from '../cities/phangnga/Landmarks';
import {COVER_AZ, COVER_EL} from '../cities/phangnga/timeline';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';

type P2 = [number, number];

// ---------- B: the dredge at legend scale ----------
const DR_AT: P2 = [-18, 14];
const DS = 34; // the dredge at legend scale (hull ~27 units)
const BIG_POND = shapeOf(Array.from({length: 24}, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  return [Math.cos(a) * 20 * (1 + 0.06 * Math.sin(i * 1.9)), Math.sin(a) * 15 * (1 + 0.06 * Math.sin(i * 1.3))] as P2;
}));
const DredgeHero: React.FC<{t: number}> = ({t}) => {
  // at frame 0 the hull and sheds stand; the ladder swings down by ~1.6 s; the chain runs and the stack smokes from ~1.8 s
  const build = 0.55 + 0.45 * smooth(t / 1.6);
  const run = smooth((t - 1.6) / 0.4);
  return (
    <group>
      <group position={[DR_AT[0], 0, DR_AT[1]]}>
        <mesh position={[0, 0.03, 0]} rotation-x={-Math.PI / 2} scale={[22, 17, 1]}>
          <circleGeometry args={[1, 32]} />
          <meshStandardMaterial color="#c8b490" roughness={1} />
        </mesh>
        <FlatWater shape={BIG_POND} color="#5f9a92" y={-0.02} />
      </group>
      <group position={[DR_AT[0] + 2, 0, DR_AT[1] + 1]} rotation-y={-0.5} scale={DS}>
        <Dredge build={build} chain={run * t * 0.25} smoke={run} t={t} />
      </group>
    </group>
  );
};

const keys = (target: P2) =>
  buildStory({
    duration: 60,
    before: 1800,
    after: 2026,
    camera: [],
    beats: [
      {
        id: 'open',
        t: [0, 8],
        year: [1801, 1801.4],
        camera: [
          [0, target[0], 6, target[1], 300, COVER_AZ, COVER_EL, 30],
          [3, target[0] - 1, 6, target[1] + 2, 272, COVER_AZ + 4, COVER_EL - 1, 30],
          [8, target[0] - 2, 6, target[1] + 2, 256, COVER_AZ + 10, COVER_EL + 1, 30],
        ],
      },
    ],
  });

const base = (id: string, L: React.FC<LandmarkProps>, target: P2): CityConfig => {
  const STORY = keys(target);
  return {
    ...PHANGNGA,
    id,
    story: {...PHANGNGA.story, captions: [], eras: [], yearAt: STORY.yearAt, beat: STORY.beat, beats: STORY.beats},
    layout: {...PHANGNGA.layout, cameraKeys: STORY.cameraKeys},
    Landmarks: L,
    callouts: [],
    actors: [],
  };
};

export const PHANGNGA_A = base('phangnga-a', (p) => <PhangngaLandmarks {...p} />, [-6, 50]);
export const PHANGNGA_B = base(
  'phangnga-b',
  ({t}) => (
    <group>
      <FlatWater shape={SEA_SHAPE} />
      <DredgeHero t={t} />
    </group>
  ),
  [-6, 40],
);

// TEMP debug: top-down view of the whole tile
const dbg = buildStory({duration: 60, before: 1800, after: 2026, camera: [], beats: [{id: 'open', t: [0, 60], year: [1801, 2026], camera: [[0, -2, 0, 43, 330, 0, 89, 30], [60, -2, 0, 43, 330, 0, 89, 30]]}]});
export const PHANGNGA_DBG: CityConfig = {...PHANGNGA, id: 'phangnga-dbg', story: {...PHANGNGA.story, captions: [], eras: [], yearAt: dbg.yearAt, beat: dbg.beat, beats: dbg.beats}, layout: {...PHANGNGA.layout, cameraKeys: dbg.cameraKeys}, callouts: [], actors: []};
