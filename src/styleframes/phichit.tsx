// Throwaway style frames for Phichit's cover (docs/briefs/phichit.md). The rules from experiments §17-§20: the symbol fills
// ~1/3 of the frame at second 0 on the whole land tile at legend scale; it is half made by hand at frame 0 (no blank canvas)
// and changes shape, not only colour.
// A1 (cloud's pick): ชาละวัน carved from a teak log. Head and front half cut at frame 0, the hind half still barked log; the
// chisel works back to the tail by 2 s; the wood turns to a living crocodile that bends from the log's straight line into an
// S, opens its jaw on the glowing crystal and sweeps its tail.
// A2: the same crocodile modelled in grey clay, a raw lump behind the cut; finished, it is painted green as a statue (the
// Bueng Si Fai statue).
// B: เรือยาว. A long boat adzed out of a log, hollowed from the bow back; painted, the rowers sit in and paddle.
// The land is the real tile (src/cities/phichit/places.ts): the Nan, the old Nan round the old city, Bueng Si Fai.
import React from 'react';
import * as THREE from 'three';
import {KORAT} from '../cities/korat';
import {CROC, Crocodile, LongBoat, clamp01, smooth} from '../cities/phichit/hero';
import {BUENG, NAN, NAN_W, OLD_NAN, OLD_NAN_W, TILE} from '../cities/phichit/places';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';

type P2 = [number, number];
const FIELD: P2 = [-21.5, 3];
const AZ = 14;

const shapeOf = (pts: P2[]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
const BUENG_SHAPE = shapeOf(BUENG);

const WoodCroc: React.FC<{t: number}> = ({t}) => (
  <Crocodile L={38} t={t} carve={CROC.carve(t)} alive={CROC.alive(t)} bend={CROC.bend(t)} jaw={CROC.jaw(t)} look="wood" />
);
const ClayCroc: React.FC<{t: number}> = ({t}) => {
  const paint = smooth((t - 2.0) / 0.6);
  return <Crocodile L={38} t={paint > 0.5 ? 0 : t} carve={CROC.carve(t)} alive={paint} bend={0.6 * paint} jaw={CROC.jaw(t)} look={paint > 0.5 ? 'statue' : 'clay'} />;
};
const Boat: React.FC<{t: number}> = ({t}) => (
  <LongBoat L={40} t={t} carve={0.5 + 0.5 * smooth(t / 2.0)} paint={smooth((t - 2.0) / 0.5)} rowers={smooth((t - 2.4) / 0.5)} />
);

const keys = (target: number, d: [number, number, number], el: number) =>
  buildStory({
    duration: 60,
    before: 1300,
    after: 2026,
    camera: [],
    beats: [
      {
        id: 'open',
        t: [0, 8],
        year: [1700, 1700.4],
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
    <group>
      <mesh position={[0, -1.2, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <extrudeGeometry args={[BUENG_SHAPE, {depth: 1.3, bevelEnabled: false}]} />
        <meshStandardMaterial color="#3f8fc0" roughness={0.12} metalness={0.25} />
      </mesh>
      <group position={[FIELD[0], 0, FIELD[1]]}>
        <Hero t={t} />
      </group>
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
      intro: {kicker: 'ไทม์แลปส์ประวัติศาสตร์', title: 'พิจิตร', sub: 'ถิ่นชาละวัน ริมแม่น้ำน่าน'},
      finale: KORAT.story.finale,
      approxBefore: 1700,
    },
    layout: {
      ...KORAT.layout,
      tile: TILE,
      peaks: [],
      rivers: [
        {path: NAN, width: NAN_W},
        {path: OLD_NAN, width: OLD_NAN_W * 2},
      ],
      bridges: [],
      noMoat: true,
      noWall: true,
      rail: undefined,
      trains: [],
      clearings: [
        [FIELD[0], FIELD[1], clear, -1e9],
        [FIELD[0] - 10, FIELD[1], clear * 0.8, -1e9],
        [FIELD[0] + 10, FIELD[1], clear * 0.8, -1e9],
        ...BUENG.map(([x, z]) => [x, z, 2.5, -1e9] as [number, number, number, number]),
        [-18.5, 26, 9, -1e9],
        [-18, 18, 8, -1e9],
        [-20, 34, 7, -1e9],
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
void clamp01;

// legend scale: the crocodile 34 units (~4 km) long across the land between the old Nan and the Nan
export const PHICHIT_A1 = base('phichit-a1', WoodCroc, 3, [270, 280, 300], 36, 12);
export const PHICHIT_A2 = base('phichit-a2', ClayCroc, 3, [270, 280, 300], 36, 12);
// B: the boat ~40 units long
export const PHICHIT_B = base('phichit-b', Boat, 3, [270, 280, 300], 36, 12);
