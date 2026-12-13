// Throwaway style frames for Rayong's cover (9 Dec 2026; docs/briefs/rayong_research.md part 2). The rules from
// experiments §17-§20: the symbol fills ~1/3 of the frame at second 0 on the whole land tile at legend scale; it is half made
// by hand at frame 0 and changes shape. Both stand on the real map (src/cities/rayong/places.ts, 100 m/unit).
// A (cloud's pick): นางเงือก. The mermaid of พระอภัยมณี carved from the rock behind the beach east of the river's mouth; at
// frame 0 the tail is half a rough block with the chisel and mallet at work; the block becomes a scaled tail and the fin
// slaps the shallows (the same component as the clip's cover).
// B: ปี่พระอภัย. Phra Aphai Mani's pipe at legend scale on the plain; at frame 0 half of it is still a rough log on a giant
// lathe; the gouge runs to the end, the finger holes are bored, the pipe rises and plays: rings of sound roll out over the gulf.
import React from 'react';
import {RAYONG} from '../cities/rayong';
import {Mermaid, Splash, smooth} from '../cities/rayong/Cover';
import {FlatWater, SEA_SHAPE} from '../cities/rayong/Landmarks';
import {FIN_AT, splashK} from '../cities/rayong/actors';
import {MERMAID_AT, MERMAID_S, MERMAID_YAW} from '../cities/rayong/places';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';

type P2 = [number, number];
const AZ = 8;
const EL = 36;

// ---------- B: the pipe ----------
const PIPE_AT: P2 = [-6, 8];
const PL = 56; // the pipe's length
const Pipe: React.FC<{t: number}> = ({t}) => {
  const turned = 0.5 + 0.5 * smooth(t / 1.6); // share of the length turned, from the mouthpiece end
  const holes = smooth((t - 1.2) / 0.6);
  const rise = smooth((t - 1.8) / 0.7);
  const r0 = PL * 0.05;
  const N = 18;
  return (
    <group position={[PIPE_AT[0], 0, PIPE_AT[1]]} rotation-y={-0.2}>
      {/* the lathe's two heads at the ends */}
      {rise < 0.5 &&
        [-1, 1].map((s) => (
          <mesh key={s} position={[(s * PL) / 2 + s * 1.2, r0 * 1.6, 0]}>
            <boxGeometry args={[1.4, r0 * 3.2, 2.4]} />
            <meshStandardMaterial color="#6b4325" roughness={0.85} />
          </mesh>
        ))}
      <group position={[0, r0 * 1.6 + rise * PL * 0.18, 0]} rotation-z={rise * 0.5}>
        {Array.from({length: N}, (_, i) => {
          const u = (i + 0.5) / N;
          const done = u < turned;
          // the pipe swells in the middle and flares at the bell (a ปี่ใน)
          const r = done ? r0 * (0.55 + 0.35 * Math.sin(u * Math.PI) + (u > 0.9 ? (u - 0.9) * 6 : 0)) : r0 * 1.5;
          return (
            <mesh key={i} position={[-PL / 2 + u * PL, 0, 0]} rotation-z={Math.PI / 2} rotation-x={done ? 0 : t * 6}>
              <cylinderGeometry args={[r, r, PL / N + 0.02, done ? 18 : 6]} />
              <meshStandardMaterial color={done ? '#8a4a22' : '#a88a62'} roughness={done ? 0.4 : 0.95} flatShading={!done} />
            </mesh>
          );
        })}
        {/* the finger holes, bored in turn */}
        {Array.from({length: 6}, (_, i) =>
          holes > i / 6 ? (
            <mesh key={i} position={[-PL * 0.2 + i * PL * 0.08, r0 * 0.85, 0]}>
              <cylinderGeometry args={[r0 * 0.18, r0 * 0.18, r0 * 0.1, 10]} />
              <meshStandardMaterial color="#1a1008" />
            </mesh>
          ) : null,
        )}
        {/* the gouge at the turning front */}
        {turned < 0.99 && (
          <mesh position={[-PL / 2 + turned * PL, r0 * 1.8, 0]} rotation-z={0.6}>
            <boxGeometry args={[0.4, r0 * 2.4, 0.4]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.7} roughness={0.3} />
          </mesh>
        )}
      </group>
      {/* the sound: rings rolling out from the bell over the gulf */}
      {rise > 0.6 &&
        [0, 0.33, 0.66].map((d, i) => {
          const k = ((t - 2.3) * 0.6 + d) % 1;
          return k < 0.02 ? null : (
            <mesh key={i} position={[PL * 0.4, PL * 0.3, PL * 0.2]} rotation-x={-Math.PI / 2.4} scale={2 + k * 30}>
              <ringGeometry args={[0.9, 1, 48]} />
              <meshBasicMaterial color="#fff4c8" transparent opacity={0.6 * (1 - k)} toneMapped={false} depthWrite={false} />
            </mesh>
          );
        })}
    </group>
  );
};

// ---------- A: the mermaid ----------
const MermaidHero: React.FC<{t: number}> = ({t}) => (
  <group>
    <group position={[MERMAID_AT[0], 0, MERMAID_AT[1]]} rotation-y={MERMAID_YAW}>
      <Mermaid t={t} S={MERMAID_S} />
    </group>
    <group position={[FIN_AT[0], 0, FIN_AT[1]]}>
      <Splash k={splashK(t)} R={MERMAID_S * 0.3} />
    </group>
  </group>
);

const keys = (target: P2) =>
  buildStory({
    duration: 60,
    before: 1700,
    after: 2026,
    camera: [],
    beats: [
      {
        id: 'open',
        t: [0, 8],
        year: [1764, 1764.4],
        camera: [
          [0, target[0], 6, target[1], 300, AZ, EL, 30],
          [3, target[0] - 1, 5, target[1] - 2, 268, AZ + 5, EL - 1, 30],
          [8, target[0] - 2, 5, target[1] - 2, 250, AZ + 12, EL + 1, 30],
        ],
      },
    ],
  });

const base = (id: string, Hero: React.FC<{t: number}>, target: P2): CityConfig => {
  const STORY = keys(target);
  const L: React.FC<LandmarkProps> = ({t}) => (
    <group>
      <FlatWater shape={SEA_SHAPE} />
      <Hero t={t} />
    </group>
  );
  return {
    ...RAYONG,
    id,
    story: {...RAYONG.story, captions: [], eras: [], yearAt: STORY.yearAt, beat: STORY.beat, beats: STORY.beats},
    layout: {...RAYONG.layout, cameraKeys: STORY.cameraKeys},
    Landmarks: L,
    callouts: [],
    actors: [],
  };
};

export const RAYONG_A = base('rayong-a', ({t}) => <MermaidHero t={t} />, [MERMAID_AT[0] + 14, MERMAID_AT[1] + 2]);
export const RAYONG_B = base('rayong-b', ({t}) => <Pipe t={t} />, [PIPE_AT[0] + 4, PIPE_AT[1] + 4]);
