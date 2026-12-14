// Throwaway style frames for Kamphaeng Phet's cover (docs/briefs/kamphaengphet.md). The rules from experiments §17-§20: the
// symbol on the whole land tile at legend scale, half made by hand at frame 0 (no blank canvas), and it changes shape.
// A (cloud's pick): ช้างศิลาแลง. A giant elephant laid from laterite blocks, half laid at frame 0; the blocks fly up from a
// pile and drop into place course by course; at 2 s the stepped block elephant closes into a smooth stucco elephant (red cloth,
// gold band) that lifts its trunk and raises a foreleg.
// B: กล้วยไข่. A giant banana plant; its bunch is hung hand by hand, ripens green to yellow, and one banana peels.
// The land is the real tile (src/cities/kamphaengphet/places.ts): the Ping, Khlong Suan Mak, the forest north of the walls.
import React from 'react';
import {KORAT} from '../cities/korat';
import {BananaPlant, ELE, LateriteElephant, smooth} from '../cities/kamphaengphet/hero';
import {COVER_AT, COVER_L, PING, PING_W, SUAN_MAK, SUAN_MAK_W, TILE} from '../cities/kamphaengphet/places';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';

const AZ = 8;

const Elephant: React.FC<{t: number}> = ({t}) => (
  <group rotation-y={Math.PI}>
    <LateriteElephant L={COVER_L} t={t} laid={ELE.laid(t)} alive={ELE.alive(t)} trunk={ELE.trunk(t)} step={ELE.step(t)} />
  </group>
);
const Banana: React.FC<{t: number}> = ({t}) => (
  <BananaPlant H={30} t={t} hands={0.5 + 0.5 * smooth(t / 2.0)} ripe={smooth((t - 2.0) / 0.5)} peel={smooth((t - 2.4) / 0.5)} />
);

const keys = (at: [number, number], target: number, d: [number, number, number], el: number) =>
  buildStory({
    duration: 60,
    before: 1300,
    after: 2026,
    camera: [],
    beats: [
      {
        id: 'open',
        t: [0, 8],
        year: [1300, 1300.4],
        camera: [
          [0, at[0], target, at[1] + 10, d[0], AZ, el, 30],
          [3, at[0], target, at[1] + 10, d[1], AZ + 5, el + 1, 30],
          [8, at[0], target, at[1] + 10, d[2], AZ + 14, el + 4, 30],
        ],
      },
    ],
  });

const base = (id: string, Hero: React.FC<{t: number}>, at: [number, number], target: number, d: [number, number, number], el: number, clear: number): CityConfig => {
  const STORY = keys(at, target, d, el);
  const L: React.FC<LandmarkProps> = ({t}) => (
    <group position={[at[0], 0, at[1]]}>
      <Hero t={t} />
    </group>
  );
  return {
    ...KORAT,
    id,
    look: 'shader',
    story: {
      captions: [],
      eras: [],
      yearAt: STORY.yearAt,
      beat: STORY.beat,
      beats: STORY.beats,
      intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'กำแพงเพชร', sub: 'เมืองศิลาแลง ริมแม่น้ำปิง'},
      finale: KORAT.story.finale,
      approxBefore: 1300,
    },
    layout: {
      ...KORAT.layout,
      tile: TILE,
      peaks: [],
      rivers: [
        {path: PING, width: PING_W},
        {path: SUAN_MAK, width: SUAN_MAK_W},
      ],
      bridges: [],
      noMoat: true,
      noWall: true,
      rail: undefined,
      trains: [],
      clearings: [
        [at[0], at[1], clear, -1e9],
        [at[0] - clear, at[1], clear * 0.8, -1e9],
        [at[0] + clear, at[1], clear * 0.8, -1e9],
        [at[0], at[1] + clear * 0.9, clear * 0.7, -1e9],
      ],
      sites: [],
      openGround: [],
      roads: [],
      towers: [],
      cameraKeys: STORY.cameraKeys,
    },
    Landmarks: L,
    callouts: [],
    actors: [],
    gloom: () => 0,
  };
};

export const KAMPHAENGPHET_A = base('kamphaengphet-a', Elephant, COVER_AT, 6, [300, 290, 300], 34, 14);
export const KAMPHAENGPHET_B = base('kamphaengphet-b', Banana, COVER_AT, 8, [300, 290, 300], 34, 10);
