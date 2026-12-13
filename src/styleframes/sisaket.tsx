// Throwaway style frames for Si Sa Ket's cover (13 Dec 2026; docs/briefs/sisaket_research.md part 2). The rules from
// experiments §17-§20: the symbol fills ~1/3 of the frame at second 0 on the whole land tile at legend scale; it is half made
// by hand at frame 0 and changes shape. Both stand on the real map (src/cities/sisaket/places.ts, 100 m/unit).
// A (cloud's pick): วัดล้านขวด. The bottle temple of ขุนหาญ at legend scale south of the town; at frame 0 the white hall has
// its lower rows of bottles and one roof tier; giant monks and villagers press bottles in; the walls fill, the roof tiers
// drop on, the bottle chedi rises ring by ring and the glass glitters (the same component as the clip's cover).
// B: ดอกลำดวน. A giant garland of lamduan flowers threaded by hand on the plain: at frame 0 half the string is threaded; the
// flowers slide on one by one, open their three cream petals, and the garland closes into a ring and lifts.
import React from 'react';
import {SISAKET} from '../cities/sisaket';
import {BottleTemple, coverBuildK, Person, smooth} from '../cities/sisaket/Cover';
import {heroGlint} from '../cities/sisaket/actors';
import {HERO_AT, HERO_S, HERO_YAW} from '../cities/sisaket/places';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';

type P2 = [number, number];
const AZ = 6;
const EL = 36;

// ---------- B: the lamduan garland ----------
const G_AT: P2 = [-2, 18];
const GR = 22; // the garland's radius when closed
const N = 30;
const Flower: React.FC<{open: number}> = ({open}) => (
  <group>
    {[0, 1, 2].map((i) => (
      <mesh key={i} rotation-y={(i / 3) * Math.PI * 2} position={[0, 0, 0]}>
        <group rotation-z={0.25 + (1 - open) * 1.1}>
          <mesh position={[0.55, 0, 0]} scale={[0.6, 0.18, 0.42]}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color="#f3e2a0" roughness={0.6} />
          </mesh>
        </group>
      </mesh>
    ))}
    <mesh position={[0, 0.12, 0]} scale={0.22}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color="#d9b860" roughness={0.6} />
    </mesh>
  </group>
);
const Garland: React.FC<{t: number}> = ({t}) => {
  const threaded = 0.5 + 0.5 * smooth(t / 1.7);
  const close = smooth((t - 1.6) / 0.6);
  const lift = smooth((t - 2.1) / 0.6);
  // the string lies in an open arc and closes into a ring
  const arc = Math.PI * (1.2 + 0.8 * close);
  const pos = (u: number): [number, number, number] => {
    const a = -arc / 2 + u * arc;
    return [Math.sin(a) * GR, 2.4 + lift * 6, -Math.cos(a) * GR * 0.7];
  };
  return (
    <group position={[G_AT[0], 0, G_AT[1]]}>
      {Array.from({length: N}, (_, i) => {
        const u = i / (N - 1);
        const on = u < threaded;
        const p = pos(u);
        const op = smooth((threaded - u) * 4);
        return (
          <group key={i} position={p}>
            {on ? (
              <group scale={3.0}>
                <Flower open={op} />
              </group>
            ) : (
              <mesh rotation-x={Math.PI / 2}>
                <cylinderGeometry args={[0.15, 0.15, 2.2, 6]} />
                <meshStandardMaterial color="#d8d0b8" />
              </mesh>
            )}
          </group>
        );
      })}
      {/* the hands at the threading front: two giant villagers */}
      {threaded < 0.995 &&
        [0, 1].map((i) => {
          const p = pos(threaded);
          return (
            <group key={i} position={[p[0] + (i ? 4 : -4), 0, p[2] + 6]} rotation-y={Math.PI} scale={8}>
              <Person c={i ? '#2e3a6b' : '#f1ede2'} arm={Math.abs(Math.sin(t * 6 + i))} />
            </group>
          );
        })}
      {/* the heap of unthreaded flowers */}
      {Array.from({length: 20}, (_, i) => (
        <group key={i} position={[GR * 0.9 + (i % 5) * 1.6, 0.8, 8 + Math.floor(i / 5) * 1.6]} scale={2.2}>
          <Flower open={0.2} />
        </group>
      ))}
    </group>
  );
};

// ---------- A: the bottle temple ----------
const TempleHero: React.FC<{t: number}> = ({t}) => (
  <group position={[HERO_AT[0], 0, HERO_AT[1]]} rotation-y={HERO_YAW} scale={HERO_S}>
    <BottleTemple k={coverBuildK(t)} glint={heroGlint(t)} t={t} builders />
  </group>
);

const keys = (target: P2) =>
  buildStory({
    duration: 60,
    before: 1000,
    after: 2026,
    camera: [],
    beats: [
      {
        id: 'open',
        t: [0, 8],
        year: [1028, 1028.4],
        camera: [
          [0, target[0], 7, target[1], 320, AZ, EL, 30],
          [3, target[0] - 1, 6, target[1] - 1, 292, AZ + 4, EL - 1, 30],
          [8, target[0] - 2, 6, target[1] - 2, 275, AZ + 10, EL + 1, 30],
        ],
      },
    ],
  });

const base = (id: string, Hero: React.FC<{t: number}>, target: P2): CityConfig => {
  const STORY = keys(target);
  const L: React.FC<LandmarkProps> = ({t}) => <Hero t={t} />;
  return {
    ...SISAKET,
    id,
    story: {...SISAKET.story, captions: [], eras: [], yearAt: STORY.yearAt, beat: STORY.beat, beats: STORY.beats},
    layout: {...SISAKET.layout, cameraKeys: STORY.cameraKeys},
    Landmarks: L,
    callouts: [],
    actors: [],
  };
};

export const SISAKET_A = base('sisaket-a', TempleHero, [HERO_AT[0] + 2, HERO_AT[1] - 22]);
export const SISAKET_B = base('sisaket-b', Garland, [G_AT[0] + 2, G_AT[1] - 6]);
