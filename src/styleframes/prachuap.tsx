// Throwaway style frames for Prachuap's cover (30 Nov 2026; docs/briefs/prachuap_research.md part 2). The rules from
// experiments §17-§20: the symbol fills ~1/3 of the frame at second 0 on the whole land tile at legend scale; it is half made
// by hand at frame 0 and changes shape. Both stand on the real map (src/cities/prachuap/places.ts, 100 m/unit).
// A (cloud's pick): สุริยุปราคาหว้ากอ. Rama IV's telescope at legend scale on the plain west of the town; at frame 0 the rear
// half of the brass tube sits on its tripod; the front sections slide out, the last is lowered from a gantry, the tube
// swings up onto the sun over the bay, and the moon covers the sun (the same component as the clip's cover).
// B: สับปะรด. A giant pineapple on the plain; at frame 0 the lower half is peeled (yellow flesh, the eyes cut out in a
// spiral); a knife peels the rest round and up to the crown, then the fruit opens into rings that fan out on the land.
import React from 'react';
import {PRACHUAP} from '../cities/prachuap';
import {EclipseSun, Telescope, smooth, sideDir, viewDir} from '../cities/prachuap/Cover';
import {FlatWater, SEA_SHAPE} from '../cities/prachuap/Landmarks';
import {SCOPE_PITCH, SCOPE_YAW, coverMoonK} from '../cities/prachuap/actors';
import {SCOPE_AT, SCOPE_S, SUN_AT, SUN_R} from '../cities/prachuap/places';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';

type P2 = [number, number];
const AZ = 12;
const EL = 36;

// ---------- B: the pineapple ----------
const PINE_AT: P2 = [-12, 8];
const PS = 26; // the fruit's height
const RINGS = 12;
const PEEL_END = 2.0;
const OPEN = [2.2, 3.4];
const Pineapple: React.FC<{t: number}> = ({t}) => {
  const S = PS;
  const R = S * 0.26;
  const peel = 0.5 + 0.5 * smooth(t / PEEL_END); // share of the height peeled, from the bottom
  const open = smooth((t - OPEN[0]) / (OPEN[1] - OPEN[0]));
  const h = (S * 0.8) / RINGS;
  const knifeY = peel * S * 0.8;
  const ka = t * 7;
  return (
    <group position={[PINE_AT[0], 0, PINE_AT[1]]}>
      {Array.from({length: RINGS}, (_, i) => {
        const y = (i + 0.5) * h;
        const r = R * (0.82 + 0.18 * Math.sin((i / (RINGS - 1)) * Math.PI));
        const peeled = y < knifeY;
        // the rings fan out along +x once the fruit is open
        const fx = open * (i - RINGS / 2) * R * 0.75;
        const fy = y * (1 - open) + open * h * 0.5;
        const tilt = open * (Math.PI / 2);
        return (
          <group key={i} position={[fx, fy, open * Math.sin(i) * R * 0.3]} rotation-z={tilt}>
            <mesh castShadow>
              <cylinderGeometry args={[r, r, h * 0.98, 24]} />
              <meshStandardMaterial color={peeled ? '#f3cf4a' : '#9a7a2a'} roughness={0.7} />
            </mesh>
            {peeled ? (
              <mesh>
                <cylinderGeometry args={[r * 0.22, r * 0.22, h * 1.0, 12]} />
                <meshStandardMaterial color="#e9b830" roughness={0.6} />
              </mesh>
            ) : (
              Array.from({length: 10}, (_, j) => {
                const a = (j / 10) * Math.PI * 2 + (i % 2) * 0.3;
                return (
                  <mesh key={j} position={[Math.cos(a) * r, 0, Math.sin(a) * r]} rotation-y={-a}>
                    <boxGeometry args={[r * 0.12, h * 0.6, r * 0.42]} />
                    <meshStandardMaterial color="#6a8a2a" roughness={0.8} />
                  </mesh>
                );
              })
            )}
          </group>
        );
      })}
      {/* the crown: spiky leaves; it lifts off as the fruit opens */}
      <group position={[0, S * 0.8 + open * S * 0.2, 0]} scale={1 - open * 0.3}>
        {Array.from({length: 14}, (_, j) => {
          const a = (j / 14) * Math.PI * 2;
          return (
            <mesh key={j} position={[Math.cos(a) * R * 0.2, S * 0.12, Math.sin(a) * R * 0.2]} rotation={[Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]}>
              <coneGeometry args={[R * 0.08, S * 0.3, 4]} />
              <meshStandardMaterial color="#3f7a32" roughness={0.8} />
            </mesh>
          );
        })}
      </group>
      {/* the knife going round at the peel line */}
      {t < PEEL_END + 0.1 && (
        <group position={[Math.cos(ka) * R * 1.15, knifeY, Math.sin(ka) * R * 1.15]} rotation-y={-ka}>
          <mesh>
            <boxGeometry args={[S * 0.02, S * 0.05, S * 0.32]} />
            <meshStandardMaterial color="#d8dde2" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// ---------- A: the telescope and the eclipse ----------
const VIEW = viewDir(AZ, EL);
const SIDE = sideDir(AZ);
const Scope: React.FC<{t: number}> = ({t}) => (
  <group>
    <group position={[SCOPE_AT[0], 0, SCOPE_AT[1]]}>
      <Telescope t={t} S={SCOPE_S} yaw={SCOPE_YAW} pitch0={0.02} pitch1={SCOPE_PITCH} />
    </group>
    <group position={SUN_AT}>
      <EclipseSun R={SUN_R} cover={coverMoonK(t)} view={VIEW} side={SIDE} />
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
        year: [1866, 1866.4],
        camera: [
          [0, target[0], 7, target[1], 300, AZ, EL, 30],
          [3, target[0] - 1, 6, target[1] + 1, 268, AZ + 4, EL - 1, 30],
          [8, target[0] - 2, 6, target[1] + 2, 250, AZ + 12, EL + 1, 30],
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
    ...PRACHUAP,
    id,
    story: {...PRACHUAP.story, captions: [], eras: [], yearAt: STORY.yearAt, beat: STORY.beat, beats: STORY.beats},
    layout: {...PRACHUAP.layout, cameraKeys: STORY.cameraKeys},
    Landmarks: L,
    callouts: [],
    actors: [],
  };
};

export const PRACHUAP_A = base('prachuap-a', ({t}) => <Scope t={t} />, [SCOPE_AT[0] + 14, SCOPE_AT[1] - 2]);
export const PRACHUAP_B = base('prachuap-b', ({t}) => <Pineapple t={t} />, [PINE_AT[0] + 10, PINE_AT[1] - 2]);
