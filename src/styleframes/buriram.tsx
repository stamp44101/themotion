// Throwaway style frames for Buriram's cover (30 Nov 2026; docs/briefs/buriram_research.md). The rules from experiments
// §17-§20: the symbol fills ~1/3 of the frame at second 0 on the whole land tile at legend scale; it is half made by hand at
// frame 0 (no blank canvas) and changes shape, not only colour.
// A1 (cloud's pick): ทับหลังนารายณ์บรรทมสินธุ์. A giant pink sandstone lintel; at frame 0 its left half is carved (the
// naga's five heads, Vishnu reclining, the lotus and Brahma); a carver chisels the rest out, chips flying, until 2.2 s; then
// it is lifted onto two colonnettes, a giant east door standing on the land.
// A2: นาคห้าเศียร. A giant five-headed naga from the naga bridge, three heads carved at frame 0; the carver frees the other
// two, then the naga's body runs out along the ground as the balustrade.
// The land: ห้วยจระเข้มาก and Khao Kradong from the real map (100 m/unit, origin ~2 km S of the city pillar).
import React from 'react';
import {KORAT} from '../cities/korat';
import {CARVE_END, Chips, Lintel, SANDSTONE, carveFront, raiseK} from '../cities/buriram/Lintel';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';

type P2 = [number, number];
const FIELD: P2 = [-4, 6];
const CREEK: P2[] = [
  [-50, 4.1], [-44.3, 1.9], [-38.2, -1.4], [-31.2, -5.1], [-28.6, -7.6], [-24.5, -6.3], [-20.9, -8.9], [-16.7, -7.2],
  [-12.1, -7.4], [-7.1, -7.8], [-3.5, -10.7], [-1.1, -13.2], [2.3, -12.4], [7.1, -14.8], [11.0, -18.3], [13.0, -21.4],
  [15.5, -23.9], [20, -30], [26, -40], [30, -50],
];
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => {
  const c = clamp01(x);
  return c * c * (3 - 2 * c);
};
const AZ = 16;

// ---------- A1: the lintel ----------
const LintelHero: React.FC<{t: number; S: number}> = ({t, S}) => (
  <Lintel L={S} front={carveFront(t)} lift={raiseK(t)} t={t} />
);

// ---------- A2: the five-headed naga ----------
const NagaHero: React.FC<{t: number; S: number}> = ({t, S}) => {
  const freed = 3 + Math.floor(clamp01(t / CARVE_END) * 2.01);
  const body = smooth((t - CARVE_END - 0.1) / 1.0);
  const blows = t * 3;
  const blow = blows - Math.floor(blows);
  const m = <meshStandardMaterial color={SANDSTONE} roughness={0.9} />;
  return (
    <group>
      {/* the hood's fan of five heads on a raised neck, facing +z */}
      <mesh position={[0, S * 0.18, 0]} castShadow>
        <cylinderGeometry args={[S * 0.07, S * 0.09, S * 0.36, 10]} />
        {m}
      </mesh>
      {Array.from({length: 5}, (_, k) => {
        const a = (k - 2) * 0.38;
        const carved = k < freed;
        return (
          <group key={k} position={[0, S * 0.34, 0]} rotation-z={-a}>
            {carved ? (
              <>
                <mesh position={[0, S * 0.14, 0]} scale={[S * 0.035, S * 0.14, S * 0.04]} castShadow>
                  <sphereGeometry args={[1, 10, 8]} />
                  {m}
                </mesh>
                <mesh position={[0, S * 0.28, S * 0.04]} scale={[S * 0.05, S * 0.045, S * 0.08]} castShadow>
                  <sphereGeometry args={[1, 10, 8]} />
                  {m}
                </mesh>
              </>
            ) : (
              <mesh position={[0, S * 0.18, 0]} castShadow>
                <boxGeometry args={[S * 0.1, S * 0.34, S * 0.1]} />
                <meshStandardMaterial color="#b98272" roughness={1} />
              </mesh>
            )}
          </group>
        );
      })}
      {t < CARVE_END && (
        <group position={[S * 0.22, 0, S * 0.12]} rotation-y={-2.2}>
          <mesh position={[0, S * 0.12, 0]} castShadow>
            <capsuleGeometry args={[S * 0.03, S * 0.12, 4, 8]} />
            <meshStandardMaterial color="#a8714a" roughness={0.9} />
          </mesh>
          <group position={[0, S * 0.3, -S * 0.05]}>
            <Chips u={blow} seed={Math.floor(blows)} S={S * 0.1} />
          </group>
        </group>
      )}
      {/* the body running out along the ground as the balustrade */}
      {body > 0.02 && (
        <mesh position={[0, S * 0.06, S * 0.05 + body * S * 0.45]} rotation-x={Math.PI / 2} castShadow>
          <cylinderGeometry args={[S * 0.05, S * 0.05, body * S * 0.9, 10]} />
          {m}
        </mesh>
      )}
    </group>
  );
};

const keys = (target: number, d: [number, number, number], el: number) =>
  buildStory({
    duration: 60,
    before: 1100,
    after: 2026,
    camera: [],
    beats: [
      {
        id: 'open',
        t: [0, 8],
        year: [1100, 1100.4],
        camera: [
          [0, FIELD[0], target, FIELD[1], d[0], AZ, el, 30],
          [3, FIELD[0], target * 1.06, FIELD[1], d[1], AZ + 8, el + 2, 30],
          [8, FIELD[0], target * 1.12, FIELD[1], d[2], AZ + 18, el + 5, 30],
        ],
      },
    ],
  });

const base = (id: string, Hero: React.FC<{t: number}>, target: number, d: [number, number, number], el: number, clear: number): CityConfig => {
  const STORY = keys(target, d, el);
  const L: React.FC<LandmarkProps> = ({t}) => (
    <group position={[FIELD[0], 0, FIELD[1]]}>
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
      intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'บุรีรัมย์', sub: 'เมืองปราสาทหิน ถิ่นภูเขาไฟ'},
      finale: KORAT.story.finale,
      approxBefore: 1800,
    },
    layout: {
      ...KORAT.layout,
      peaks: [[-17, 40, 4.2, 6]],
      rivers: [{path: CREEK, width: 0.8}],
      bridges: [],
      noMoat: true,
      noWall: true,
      rail: undefined,
      trains: [],
      clearings: [[FIELD[0], FIELD[1], clear, -1e9]],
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

// legend scale: the lintel ~48 units long (a 14-unit door at true size would be a speck)
export const BURIRAM_A1 = base('buriram-a1', ({t}) => <LintelHero t={t} S={48} />, 9, [300, 310, 330], 34, 30);
// A2: the naga ~40 units tall
export const BURIRAM_A2 = base('buriram-a2', ({t}) => <NagaHero t={t} S={44} />, 10, [300, 310, 330], 34, 30);
