// Yala's hand-built parts: the cover (the gilt city pillar and the golden spider web), the cave temple and its reclining
// Buddha, the first town's Malay stilt houses and boats, the tin workings, the southern railway (hand-drawn: it runs on a
// diagonal the engine's axis-aligned rail cannot draw) with its girder bridge over the Pattani and the station, the central
// mosque, the Aiyoeweng skywalk over its sea of mist, and the payoff's lit web round the pillar shrine.
import React from 'react';
import * as THREE from 'three';
import {HipRoof, prism} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {SteamLoco} from '../kanchanaburi/figures';
import {Walker} from '../nan/figures';
import {Puff} from '../trang/Hero';
import {
  BOATS, BRIDGE_D, BRIDGE_HALF, DECK_Y, MINERS, PARK_CROWD, PASSENGERS, PILGRIMS, PILLAR_H, PORTERS, SETTLERS, SLUICE_HEAD, VISITORS, WORSHIPPERS, boatAt,
  litK, mineK, mineWork, minerAt, mistK, mosqueK, oldHouseK, oldMosqueK, parkK, parkWalkerAt, passengerAt, pilgrimAt, pillarK,
  along, pondK, porterAt, radialK, railH, ringK, settlerAt, shrineK, skyK, smooth, stationK, trackK, trainAt, visitorAt, webFade,
  worshipperAt,
} from './actors';
import {
  CAVE, CAVE_HILL, KWAN_PARK, MINE, MOSQUE, OLD_HOUSES, OLD_MOSQUE, RADIALS, RAIL, RAIL_BRIDGE, RAIL_ROT, RINGS, RIVER, RIVER_W, SKYWALK,
  STATION, WEB_SCALE, dirOf,
} from './places';

type P = [number, number];
type V3 = [number, number, number];
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const GILT = '#d4a338';

const Box: React.FC<{p: V3; s: V3; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
/** a flat strip from a to b on the ground (or at y), width w */
const Strip: React.FC<{a: P; b: P; w: number; y: number; children: React.ReactNode}> = ({a, b, w, y, children}) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (len < 0.01) return null;
  return (
    <mesh position={[(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])}>
      <boxGeometry args={[w, 0.06, len + w * 0.5]} />
      {children}
    </mesh>
  );
};

// ------------------------------------------------------------------ the gilt city pillar (a lotus-bud post on a plinth)
const Pillar: React.FC<{H: number; glow?: number}> = ({H, glow = 0}) => {
  const mat = <meshStandardMaterial color={GILT} metalness={0.45} roughness={0.55} emissive="#b07a1c" emissiveIntensity={0.12 + glow} />;
  return (
    <group>
      <mesh position={[0, H * 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[H * 0.34, H * 0.04, H * 0.34]} />
        <meshStandardMaterial color="#e9e1cf" roughness={0.8} />
      </mesh>
      <mesh position={[0, H * 0.06, 0]} castShadow>
        <boxGeometry args={[H * 0.25, H * 0.04, H * 0.25]} />
        <meshStandardMaterial color="#c9302c" roughness={0.75} />
      </mesh>
      {/* the lotus base, the post, the collars and the lotus-bud crown */}
      <mesh position={[0, H * 0.11, 0]} castShadow>
        <cylinderGeometry args={[H * 0.07, H * 0.11, H * 0.06, 16]} />
        {mat}
      </mesh>
      <mesh position={[0, H * 0.45, 0]} castShadow>
        <cylinderGeometry args={[H * 0.05, H * 0.06, H * 0.62, 16]} />
        {mat}
      </mesh>
      {[0.2, 0.74, 0.79].map((y) => (
        <mesh key={y} position={[0, H * y, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[H * 0.06, H * 0.012, 6, 18]} />
          {mat}
        </mesh>
      ))}
      <mesh position={[0, H * 0.86, 0]} scale={[1, 1.45, 1]} castShadow>
        <sphereGeometry args={[H * 0.07, 16, 12]} />
        {mat}
      </mesh>
      <mesh position={[0, H * 0.97, 0]} castShadow>
        <coneGeometry args={[H * 0.025, H * 0.08, 10]} />
        {mat}
      </mesh>
    </group>
  );
};

/** the cover's web: eight radials and three rings in gold, drawn above the forest canopy */
const WEB_Y = 2.6;
const COVER_RADIALS = RADIALS.map(([deg, len]) => ({d: dirOf(deg), len: Math.min(31, len * WEB_SCALE)}));
const COVER_RINGS = RINGS.map((r) => r * WEB_SCALE).concat([31]);
const RING_N = 48;
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.0) return null;
  const k = pillarK(t);
  const fade = webFade(t);
  const H = PILLAR_H;
  const gold = (o: number) => (
    <meshStandardMaterial color="#f0c24a" emissive="#d08a18" emissiveIntensity={0.5} roughness={0.6} transparent opacity={o} depthWrite={false} />
  );
  return (
    <group>
      {k > 0.02 && (
        <group position={[0, -(1 - k) * H * 1.02, 0]}>
          <Pillar H={H} />
        </group>
      )}
      {fade > 0.02 &&
        COVER_RADIALS.map(({d, len}, i) => {
          const r0 = H * 0.17;
          const r1 = r0 + (len - r0) * radialK(t, i);
          if (r1 - r0 < 0.1) return null;
          return (
            <Strip key={`r${i}`} a={[d[0] * r0, d[1] * r0]} b={[d[0] * r1, d[1] * r1]} w={1.5} y={WEB_Y}>
              {gold(fade)}
            </Strip>
          );
        })}
      {fade > 0.02 &&
        COVER_RINGS.map((r, i) => {
          const n = Math.floor(ringK(t, i) * RING_N + 0.001);
          return Array.from({length: n}, (_, j) => {
            const a0 = (j / RING_N) * Math.PI * 2 - Math.PI / 2;
            const a1 = ((j + 1) / RING_N) * Math.PI * 2 - Math.PI / 2;
            return (
              <Strip key={`c${i}-${j}`} a={[Math.cos(a0) * r, Math.sin(a0) * r]} b={[Math.cos(a1) * r, Math.sin(a1) * r]} w={1.3} y={WEB_Y}>
                {gold(fade)}
              </Strip>
            );
          });
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the cave temple: the crag, the open cave, the Buddha
const ROCK = '#a7a296';
const CRAG: [number, number, number, number][] = [
  // [dx, dz, height, radius] round CAVE_HILL: a limestone crag with sheer faces
  [0, 0, 6.2, 2.4],
  [-1.6, 1.4, 4.8, 2.0],
  [0.8, -1.8, 5.2, 1.9],
  [-1.2, -2.2, 3.6, 1.6],
  [1.4, 1.6, 3.4, 1.5],
];
const Crag: React.FC<{terrainH: LandmarkProps['terrainH']}> = ({terrainH}) => {
  const g = terrainH(CAVE_HILL[0], CAVE_HILL[1]);
  return (
    <group>
      {CRAG.map(([dx, dz, h, r], i) => (
        <mesh key={i} position={[CAVE_HILL[0] + dx, g + h / 2 - 0.3, CAVE_HILL[1] + dz]} rotation-y={i * 1.3} scale={[r, h / 2, r * 0.9]} castShadow receiveShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={ROCK} roughness={0.95} flatShading />
        </mesh>
      ))}
      {/* green caps of the forest that clings to the top */}
      {CRAG.slice(0, 3).map(([dx, dz, h, r], i) => (
        <mesh key={`g${i}`} position={[CAVE_HILL[0] + dx, g + h - 0.5, CAVE_HILL[1] + dz]} scale={[r * 0.7, 0.6, r * 0.6]}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#4f7a3a" roughness={1} flatShading />
        </mesh>
      ))}
    </group>
  );
};
/** the reclining Buddha, lying with its head to the north on its right side, facing east (out of the cave mouth) */
const ReclBuddha: React.FC<{L: number}> = ({L}) => {
  const robe = <meshStandardMaterial color="#d9a93f" metalness={0.3} roughness={0.6} />;
  return (
    <group>
      <Box p={[0, L * 0.05, 0]} s={[L * 0.3, L * 0.1, L * 1.08]} c="#cfc6b2" />
      {/* the body along z, the head at -z (north) propped on the right hand */}
      <mesh position={[0, L * 0.2, L * 0.08]} rotation-x={Math.PI / 2} scale={[1, 1, 0.75]} castShadow>
        <capsuleGeometry args={[L * 0.1, L * 0.62, 6, 12]} />
        {robe}
      </mesh>
      <mesh position={[0, L * 0.28, -L * 0.4]} castShadow>
        <sphereGeometry args={[L * 0.085, 14, 10]} />
        {robe}
      </mesh>
      <mesh position={[0, L * 0.38, -L * 0.42]}>
        <coneGeometry args={[L * 0.03, L * 0.1, 8]} />
        {robe}
      </mesh>
      <mesh position={[-L * 0.02, L * 0.18, -L * 0.36]} rotation-x={0.3}>
        <boxGeometry args={[L * 0.07, L * 0.16, L * 0.06]} />
        {robe}
      </mesh>
    </group>
  );
};
const Cave: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => {
  const g = terrainH(CAVE[0], CAVE[1]);
  return (
    <group>
      <Crag terrainH={terrainH} />
      {/* the open cave: a dark recess under an overhang on the crag's east face, the Buddha lying inside its mouth */}
      <group position={[CAVE[0], g, CAVE[1]]}>
        <mesh position={[-0.9, 1.1, 0]} scale={[0.9, 1.1, 2.0]}>
          <sphereGeometry args={[1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#3a352e" roughness={1} side={THREE.BackSide} />
        </mesh>
        <mesh position={[-0.5, 2.2, 0]} rotation-z={0.25} scale={[1.6, 0.45, 2.6]} castShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={ROCK} roughness={0.95} flatShading />
        </mesh>
        <mesh position={[0, 0.03, 0]} rotation-x={-Math.PI / 2} scale={[1.8, 2.4, 1]} receiveShadow>
          <circleGeometry args={[1, 24]} />
          <meshStandardMaterial color="#b9ae94" roughness={1} />
        </mesh>
        <group position={[-0.35, 0.02, 0]}>
          <ReclBuddha L={2.4} />
        </group>
        {/* candles and offerings at its feet */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0.55, 0.15, 0.7 - i * 0.35]}>
            <cylinderGeometry args={[0.03, 0.03, 0.16, 5]} />
            <meshBasicMaterial color={i === 1 ? '#ffe3a0' : '#f4efe2'} toneMapped={false} />
          </mesh>
        ))}
      </group>
      {/* the pilgrims in white, offerings of lotus in their hands */}
      {t > 2.6 &&
        t < 9.8 &&
        Array.from({length: PILGRIMS}, (_, i) => {
          const p = pilgrimAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.4}>
              <group position={[0, p.arrived ? -0.5 : 0, 0]}>
                <Walker step={p.moving ? t * 1.3 + i * 0.3 : 0} i={i % 2 ? 0 : 4} still={!p.moving} />
              </group>
              {i % 3 === 0 && (
                <mesh position={[0, p.arrived ? 0.75 : 1.25, 0.25]}>
                  <sphereGeometry args={[0.12, 8, 6]} />
                  <meshStandardMaterial color="#f2a6b8" roughness={0.8} />
                </mesh>
              )}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the first town: Malay stilt houses, a wooden mosque
const StiltHouse: React.FC<{k: number; j: number}> = ({k, j}) => {
  if (k < 0.02) return null;
  const w = 0.7 + hash(j) * 0.2;
  const l = 0.9 + hash(j + 7) * 0.25;
  return (
    <group rotation-y={(hash(j + 3) - 0.5) * 0.3} scale={[1, k, 1]}>
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * w * 0.4, 0.17, sz * l * 0.4]} s={[0.06, 0.34, 0.06]} c="#5a3e28" />),
      )}
      <Box p={[0, 0.5, 0]} s={[w, 0.36, l]} c={j % 3 ? '#8a6040' : '#9a7048'} />
      {/* a steep gable roof (bumbung panjang), its ridge along the house */}
      <mesh position={[0, 0.68, 0]} geometry={prism(w * 1.25, 0.55, l * 1.12)} castShadow>
        <meshStandardMaterial color={j % 2 ? '#6a4a30' : '#7b5a3a'} roughness={0.9} flatShading side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};
const OldMosque: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.55, 0.15, sz * 0.55]} s={[0.07, 0.3, 0.07]} c="#5a3e28" />),
      )}
      <Box p={[0, 0.55, 0]} s={[1.3, 0.5, 1.3]} c="#8a6a44" />
      {/* the three-tiered roof of the old wooden mosques of the south */}
      <HipRoof w={1.7} l={1.7} h={0.36} y={0.8} color="#5e3f28" />
      <HipRoof w={1.1} l={1.1} h={0.34} y={1.08} color="#5e3f28" />
      <HipRoof w={0.6} l={0.6} h={0.4} y={1.36} color="#5e3f28" />
    </group>
  );
const Prahu: React.FC<{t: number; i: number}> = ({t, i}) => (
  <group>
    <mesh position={[0, 0.1, 0]} scale={[0.26, 0.13, 0.75]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={i % 2 ? '#6b4a2a' : '#7a5232'} roughness={0.8} side={2} />
    </mesh>
    <Box p={[0, 0.3, -0.12]} s={[0.4, 0.05, 0.5]} c="#c9a46a" />
    {[0, 1].map((r) => (
      <group key={r} position={[0, 0.05, -0.4 + r * 0.7]} scale={0.3}>
        <Walker step={0} i={r ? 2 : 1} still />
        <mesh position={[0.5, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 5 + i + r) * 0.3}>
          <boxGeometry args={[0.06, 1.4, 0.08]} />
          <meshStandardMaterial color="#c9a46a" />
        </mesh>
      </group>
    ))}
  </group>
);
const OldTown: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => (
  <group>
    {OLD_HOUSES.map(([x, z], j) => (
      <group key={j} position={[x, terrainH(x, z), z]}>
        <StiltHouse k={oldHouseK(j, t, Y)} j={j} />
      </group>
    ))}
    <group position={[OLD_MOSQUE[0], terrainH(OLD_MOSQUE[0], OLD_MOSQUE[1]), OLD_MOSQUE[1]]}>
      <OldMosque k={oldMosqueK(t, Y)} />
    </group>
    {t > 7.8 && t < 15.6 && (
      <>
        {Array.from({length: BOATS}, (_, i) => {
          const p = boatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={1.3}>
              <Prahu t={p.landed ? 0 : t} i={i} />
            </group>
          ) : null;
        })}
        {Array.from({length: SETTLERS}, (_, i) => {
          const p = settlerAt(i, t);
          return p ? (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.4}>
              <Walker step={p.moving ? t * 1.4 + i * 0.4 : 0} i={i} load={i % 3 === 0} still={!p.moving} />
            </group>
          ) : null;
        })}
      </>
    )}
  </group>
);

// ------------------------------------------------------------------ the tin workings
const Mine: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const k = mineK(t, Y);
  if (k < 0.02) return null;
  const work = mineWork(Y);
  const pond = pondK(Y);
  const g = terrainH(MINE[0], MINE[1]);
  const dir = Math.atan2(SLUICE_HEAD[0] - MINE[0], SLUICE_HEAD[1] - MINE[1]);
  return (
    <group>
      {/* the bare red earth of the pit and its spoil, the pit floor darker; a pond once the mine is worked out */}
      <mesh position={[MINE[0] - 0.6, g + 0.03, MINE[1] - 0.3]} rotation-x={-Math.PI / 2} scale={[3.4 * k, 2.6 * k, 1]} receiveShadow>
        <circleGeometry args={[1, 32]} />
        <meshStandardMaterial color="#b9784a" roughness={1} />
      </mesh>
      <mesh position={[MINE[0], g + 0.05, MINE[1]]} rotation-x={-Math.PI / 2} scale={[1.6 * k, 1.3 * k, 1]}>
        <circleGeometry args={[1, 28]} />
        <meshStandardMaterial color={pond > 0.5 ? '#4f8fb3' : '#8a5634'} roughness={pond > 0.5 ? 0.3 : 1} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[MINE[0] + 1.4 + i * 0.5, g + 0.2, MINE[1] + 1.1 - i * 0.6]} scale={[0.5 * k, 0.35 * k, 0.45 * k]}>
          <sphereGeometry args={[1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#c08a5a" roughness={1} />
        </mesh>
      ))}
      {work > 0.02 && (
        <group>
          {/* the wooden sluice (lanchute) on trestles, sloping from its head down toward the pit */}
          <group position={[(MINE[0] + SLUICE_HEAD[0]) / 2, g, (MINE[1] + SLUICE_HEAD[1]) / 2]} rotation-y={dir} scale={[1, work, 1]}>
            <mesh position={[0, 0.55, 0]} rotation-x={0.12}>
              <boxGeometry args={[0.22, 0.12, 2.9]} />
              <meshStandardMaterial color="#8a6040" roughness={0.9} />
            </mesh>
            {[-1.2, -0.4, 0.4, 1.2].map((z) => (
              <Box key={z} p={[0, (0.55 + z * 0.12) / 2, z]} s={[0.06, 0.55 + z * 0.12, 0.06]} c="#5a3e28" />
            ))}
          </group>
          {Array.from({length: MINERS}, (_, i) => {
            const m = minerAt(i, t);
            return (
              <group key={i} position={[m.x, g - 0.05 + Math.max(0, m.dig) * 0.03, m.z]} rotation-y={m.rot} scale={0.4 * k}>
                <Walker step={0} i={i % 2 ? 1 : 3} still />
                {/* the conical hat and the hoe */}
                <mesh position={[0, 1.78, 0]}>
                  <coneGeometry args={[0.32, 0.18, 10]} />
                  <meshStandardMaterial color="#d8c08a" roughness={0.9} />
                </mesh>
                <mesh position={[0.3, 1.0, 0.25]} rotation-x={0.9 + m.dig * 0.5}>
                  <boxGeometry args={[0.05, 0.05, 1.0]} />
                  <meshStandardMaterial color="#6b4a2a" />
                </mesh>
              </group>
            );
          })}
          {Array.from({length: PORTERS}, (_, i) => {
            const p = porterAt(i, t);
            return (
              <group key={`p${i}`} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.4 * k}>
                <Walker step={t * 1.4 + i} i={i % 2 ? 3 : 1} load={p.load} />
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the southern railway, the bridge, the station, the train
const SEGS = RAIL.slice(1).map((b, i) => [RAIL[i], b] as const);
const RAIL_LEN = SEGS.reduce((s, [a, b]) => s + Math.hypot(b[0] - a[0], b[1] - a[1]), 0);
const STEP = 0.5;
/** the track in short pieces along the line, each at the embankment's height there (the bridge span carries its own deck) */
const PIECES = Array.from({length: Math.ceil(RAIL_LEN / STEP)}, (_, i) => {
  const d0 = i * STEP;
  const d1 = Math.min(RAIL_LEN, d0 + STEP);
  const a = along(RAIL, d0 + 0.001);
  const b = along(RAIL, d1 - 0.001);
  return {d0, d1, a: [a.x, a.z] as P, b: [b.x, b.z] as P, h: railH((d0 + d1) / 2)};
});
const Railway: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = trackK(t, Y);
  if (k < 0.002) return null;
  const end = k * RAIL_LEN;
  return (
    <group>
      {PIECES.map(({d0, d1, a, b, h}, i) => {
        if (d0 >= end) return null;
        const u = Math.min(1, (end - d0) / (d1 - d0));
        const e: P = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
        const onDeck = Math.abs((d0 + d1) / 2 - BRIDGE_D) < BRIDGE_HALF;
        return (
          <group key={i}>
            {!onDeck && (
              <Strip a={a} b={e} w={0.55} y={h + 0.05}>
                <meshStandardMaterial color="#7a6e62" roughness={0.95} />
              </Strip>
            )}
            {!onDeck && h > 0.05 && (
              <mesh position={[(a[0] + e[0]) / 2, h / 2, (a[1] + e[1]) / 2]} rotation-y={RAIL_ROT}>
                <boxGeometry args={[0.7, h, Math.hypot(e[0] - a[0], e[1] - a[1]) + 0.02]} />
                <meshStandardMaterial color="#8a7a62" roughness={1} />
              </mesh>
            )}
            <Strip a={a} b={e} w={0.3} y={h + 0.1}>
              <meshStandardMaterial color="#4a4038" roughness={0.8} />
            </Strip>
          </group>
        );
      })}
    </group>
  );
};
/** the girder bridge where the line crosses the Pattani: deck 0.95 up, clear of any boat; piers on both banks */
const RailBridge: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = trackK(t, Y);
  // the bridge goes in as the track reaches the river
  const b = smooth((k * RAIL_LEN - (BRIDGE_D - BRIDGE_HALF - 0.5)) / 1.5);
  if (b < 0.02) return null;
  const L = BRIDGE_HALF * 2;
  return (
    <group position={[RAIL_BRIDGE[0], 0, RAIL_BRIDGE[1]]} rotation-y={RAIL_ROT} scale={[1, b, 1]}>
      {[-1, 1].map((s) => (
        <Box key={s} p={[0, DECK_Y / 2, s * (L / 2 - 0.2)]} s={[0.7, DECK_Y, 0.4]} c="#9a948a" />
      ))}
      <Box p={[0, DECK_Y, 0]} s={[0.6, 0.1, L]} c="#4a4a4a" />
      {[-1, 1].map((s) => (
        <group key={`g${s}`}>
          <Box p={[s * 0.3, DECK_Y + 0.34, 0]} s={[0.05, 0.05, L]} c="#3e4a52" />
          {Array.from({length: 7}, (_, i) => (
            <mesh key={i} position={[s * 0.3, DECK_Y + 0.18, -L / 2 + 0.2 + i * ((L - 0.4) / 6)]} rotation-x={i % 2 ? 0.7 : -0.7}>
              <boxGeometry args={[0.04, 0.42, 0.04]} />
              <meshStandardMaterial color="#3e4a52" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};
const StationHall: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group rotation-y={RAIL_ROT} scale={[1, k, 1]}>
      <Box p={[0, 0.4, 0]} s={[1.1, 0.8, 3.2]} c="#e8d9a8" />
      <Box p={[0.56, 0.4, 0]} s={[0.04, 0.55, 2.8]} c="#7a4a26" />
      <HipRoof w={1.5} l={3.6} h={0.55} y={0.8} color="#9a3a24" />
      {/* the platform along the line */}
      <Box p={[0.95, 0.08, 0]} s={[0.7, 0.16, 4.4]} c="#b8b0a2" />
    </group>
  );
const Trains: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const p = trainAt(t);
  const sk = stationK(t, Y);
  return (
    <group>
      <group position={[STATION[0], 0, STATION[1]]}>
        <StationHall k={sk} />
      </group>
      {p && (
        <group position={[p.x, railH(p.d) + 0.12, p.z]} rotation-y={p.rot - Math.PI / 2} scale={2.4}>
          <SteamLoco wagons={4} t={t * 3} />
          <group position={[0.62, 0.45, 0]}>
            <Puff u={(t * 1.6) % 1} seed={Math.floor(t * 1.6)} S={0.6} color="#e8e4dc" n={6} rise={0.6} />
          </group>
        </group>
      )}
      {sk > 0.5 &&
        t > 19 &&
        t < 26 &&
        Array.from({length: PASSENGERS}, (_, i) => {
          const [x, z] = passengerAt(i, t);
          return (
            <group key={i} position={[x, 0.16, z]} rotation-y={RAIL_ROT + Math.PI / 2} scale={0.4}>
              <Walker step={0} i={i} still load={i % 4 === 1} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the central mosque: the great dome and the minaret
const Dome: React.FC<{r: number; c: string; glow: number}> = ({r, c, glow}) => (
  <group>
    <mesh scale={[1, 1.12, 1]} castShadow>
      <sphereGeometry args={[r, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.55} metalness={0.15} emissive={glow > 0.02 ? '#ffe9b0' : '#000000'} emissiveIntensity={glow * 0.25} />
    </mesh>
    <mesh position={[0, r * 1.2, 0]}>
      <coneGeometry args={[r * 0.07, r * 0.36, 6]} />
      <meshStandardMaterial color="#d9a521" metalness={0.4} roughness={0.55} />
    </mesh>
  </group>
);
const CentralMosque: React.FC<{Y: number; night: number}> = ({Y, night}) => {
  const k = mosqueK(Y);
  if (k < 0.02) return null;
  const glow = night > 0.3 ? night : 0;
  return (
    <group position={[MOSQUE[0], 0, MOSQUE[1]]} rotation-y={-0.4} scale={1.6}>
      {/* the whole building grows outward as well as up (a slab grown by its height alone pops in at full width) */}
      <group scale={[0.15 + 0.85 * k, k, 0.15 + 0.85 * k]}>
        <Box p={[0, 0.08, 0]} s={[3.2, 0.16, 2.8]} c="#e8e2d2" />
        <Box p={[0, 0.62, 0]} s={[2.2, 0.95, 2.0]} c="#f4efe2" />
        {[-1, 1].map((s) =>
          [-0.6, -0.2, 0.2, 0.6].map((x) => (
            <mesh key={`${s}${x}`} position={[x, 0.62, s * 1.005]}>
              <planeGeometry args={[0.18, 0.44]} />
              {glow > 0.05 ? <meshBasicMaterial color="#ffe3a0" toneMapped={false} side={THREE.DoubleSide} /> : <meshStandardMaterial color="#3a5a5a" side={THREE.DoubleSide} />}
            </mesh>
          )),
        )}
        {/* the great white-and-gold dome over the prayer hall, four small domes at its corners */}
        <group position={[0, 1.1, 0]}>
          <Dome r={0.9} c="#f2ead6" glow={glow} />
        </group>
        {[-1, 1].map((sx) =>
          [-1, 1].map((sz) => (
            <group key={`${sx}${sz}`} position={[sx * 0.9, 1.1, sz * 0.8]}>
              <Dome r={0.22} c="#e2c46a" glow={glow} />
            </group>
          )),
        )}
        {/* the 38 m minaret (drawn ~3x the hall's height, like the real one) */}
        <group position={[1.6, 0, 1.3]}>
          <mesh position={[0, 1.6, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.16, 3.2, 10]} />
            <meshStandardMaterial color="#f1ece0" roughness={0.6} />
          </mesh>
          <mesh position={[0, 2.6, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.07, 12]} />
            <meshStandardMaterial color="#e2dccc" />
          </mesh>
          {glow > 0.05 && (
            <mesh position={[0, 2.75, 0]}>
              <cylinderGeometry args={[0.125, 0.125, 0.14, 10]} />
              <meshBasicMaterial color="#fff2c0" toneMapped={false} />
            </mesh>
          )}
          <group position={[0, 3.2, 0]}>
            <Dome r={0.14} c="#e2c46a" glow={glow} />
          </group>
        </group>
      </group>
      {/* the long reflecting pool in front (south) of the facade */}
      <mesh position={[0, 0.04, 2.0]} scale={[k, 1, k]} receiveShadow>
        <boxGeometry args={[0.8, 0.05, 1.3]} />
        <meshStandardMaterial color="#3f8fc0" roughness={0.5} metalness={0.1} />
      </mesh>
    </group>
  );
};
const Worshippers: React.FC<{t: number}> = ({t}) =>
  t < 33 || t > 40 ? null : (
    <group>
      {Array.from({length: WORSHIPPERS}, (_, i) => {
        const p = worshipperAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
            <Walker step={p.moving ? t * 1.3 + i * 0.4 : 0} i={i % 2 ? 0 : 4} still={!p.moving} />
            {/* the white kopiah */}
            <mesh position={[0, 1.74, 0.02]}>
              <cylinderGeometry args={[0.12, 0.13, 0.1, 10]} />
              <meshStandardMaterial color="#f4f1ea" />
            </mesh>
          </group>
        ) : null;
      })}
    </group>
  );

// ------------------------------------------------------------------ the Aiyoeweng skywalk and its sea of mist
const Skywalk: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const k = skyK(Y);
  const g = terrainH(SKYWALK[0], SKYWALK[1]);
  const mist = mistK(t);
  return (
    <group>
      {k > 0.02 && (
        <group position={[SKYWALK[0], g, SKYWALK[1]]} rotation-y={Math.PI}>
          <group scale={[1, k, 1]}>
            {/* the tower: a steel frame on the crown */}
            {[-1, 1].map((sx) =>
              [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.3, 0.7, sz * 0.3]} s={[0.07, 1.4, 0.07]} c="#5a6068" />),
            )}
            <Box p={[0, 1.42, 0]} s={[0.8, 0.08, 0.8]} c="#6a7078" />
            {/* the round glass walk cantilevered out over the valley (north, toward the camera) */}
            {Array.from({length: 16}, (_, i) => {
              const a0 = -1.2 + (i / 16) * 2.4;
              const a1 = -1.2 + ((i + 1) / 16) * 2.4;
              const r = 1.45;
              return (
                <group key={i}>
                  <Strip a={[Math.sin(a0) * r, Math.cos(a0) * r]} b={[Math.sin(a1) * r, Math.cos(a1) * r]} w={0.42} y={1.42}>
                    <meshStandardMaterial color="#bfe0ee" roughness={0.5} metalness={0.2} transparent opacity={0.85} />
                  </Strip>
                  <Strip a={[Math.sin(a0) * (r + 0.2), Math.cos(a0) * (r + 0.2)]} b={[Math.sin(a1) * (r + 0.2), Math.cos(a1) * (r + 0.2)]} w={0.03} y={1.62}>
                    <meshStandardMaterial color="#d8dde2" />
                  </Strip>
                </group>
              );
            })}
            {[-1.2, 0, 1.2].map((a) => (
              <Strip key={a} a={[Math.sin(a) * 0.3, Math.cos(a) * 0.3]} b={[Math.sin(a) * 1.3, Math.cos(a) * 1.3]} w={0.3} y={1.42}>
                <meshStandardMaterial color="#8a9098" />
              </Strip>
            ))}
            {k > 0.95 &&
              Array.from({length: VISITORS}, (_, i) => {
                const v = visitorAt(i, t);
                return (
                  <group key={i} position={[Math.sin(v.a) * v.r, 1.45, Math.cos(v.a) * v.r]} rotation-y={v.a} scale={0.3}>
                    <Walker step={0} i={i} still />
                  </group>
                );
              })}
          </group>
        </group>
      )}
      {/* the sea of mist: smooth soft-edged sheets lying over the forest in the valleys north of the crown; the canopy goes
          under them and the hilltops stand out of them as islands, drifting slowly */}
      {mist > 0.02 &&
        MIST_SHEETS.map((m, i) => (
          <mesh
            key={i}
            position={[SKYWALK[0] + m.dx + Math.sin(t * 0.18 + i * 2) * 0.9, m.y, SKYWALK[1] + m.dz]}
            rotation={[-Math.PI / 2, 0, m.rot]}
          >
            <planeGeometry args={[m.w, m.l]} />
            <meshBasicMaterial map={mistTex()} color="#eef2f6" transparent opacity={mist * m.a} depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the pillar shrine, the lit web and the park
const PillarShrine: React.FC<{Y: number; night: number}> = ({Y, night}) => {
  const k = shrineK(Y);
  if (k < 0.02) return null;
  return (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.06, 0]} s={[0.62, 0.12, 0.62]} c="#e9e1cf" />
      {/* the open pavilion with its red-and-gold roof and spire; the gilt pillar inside, seen through the open sides */}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.24, 0.42, sz * 0.24]} s={[0.05, 0.6, 0.05]} c="#f1ece0" />),
      )}
      <HipRoof w={0.66} l={0.66} h={0.28} y={0.72} color="#b3302a" />
      <mesh position={[0, 1.3, 0]}>
        <coneGeometry args={[0.08, 0.6, 8]} />
        <meshStandardMaterial color={GILT} metalness={0.4} roughness={0.55} />
      </mesh>
      <group position={[0, 0.12, 0]}>
        <Pillar H={0.56} glow={night * 0.8} />
      </group>
    </group>
  );
};
const LitWeb: React.FC<{t: number; night: number}> = ({t, night}) => {
  const k = litK(t);
  if (k < 0.02) return null;
  const mat = <meshStandardMaterial color="#f2c45a" emissive="#ffb640" emissiveIntensity={0.35 + night * 1.4} roughness={0.6} toneMapped={false} />;
  return (
    <group>
      {RADIALS.map(([deg, len], i) => {
        const d = dirOf(deg);
        const r0 = RINGS[0];
        const r1 = r0 + (len - r0) * smooth((k - i * 0.02) * 1.3);
        return r1 - r0 < 0.1 ? null : (
          <Strip key={i} a={[d[0] * r0, d[1] * r0]} b={[d[0] * r1, d[1] * r1]} w={0.14} y={0.12}>
            {mat}
          </Strip>
        );
      })}
      {RINGS.map((r, i) => {
        const n = Math.floor(smooth((k - 0.2 - i * 0.1) * 1.6) * RING_N);
        return Array.from({length: n}, (_, j) => {
          const a0 = (j / RING_N) * Math.PI * 2;
          const a1 = ((j + 1) / RING_N) * Math.PI * 2;
          return (
            <Strip key={`${i}-${j}`} a={[Math.sin(a0) * r, -Math.cos(a0) * r]} b={[Math.sin(a1) * r, -Math.cos(a1) * r]} w={0.14} y={0.12}>
              {mat}
            </Strip>
          );
        });
      })}
    </group>
  );
};
const Park: React.FC<{t: number; night: number}> = ({t, night}) => {
  const k = parkK(t);
  if (k < 0.02 || t < 43) return null;
  return (
    <group>
      {Array.from({length: PARK_CROWD}, (_, i) => {
        const p = parkWalkerAt(i, t);
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4 * k}>
            <Walker step={t * 1.1 + i * 0.37} i={i} />
          </group>
        );
      })}
      {/* the park's lamps */}
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <group key={`l${i}`} position={[KWAN_PARK[0] + Math.cos(a) * 2.2, 0, KWAN_PARK[1] + Math.sin(a) * 1.7]} scale={[1, k, 1]}>
            <Box p={[0, 0.3, 0]} s={[0.04, 0.6, 0.04]} c="#4a4a4a" />
            <mesh position={[0, 0.64, 0]}>
              <sphereGeometry args={[0.07, 8, 6]} />
              {night > 0.1 ? <meshBasicMaterial color="#ffe2a0" toneMapped={false} /> : <meshStandardMaterial color="#f4efe2" />}
            </mesh>
          </group>
        );
      })}
    </group>
  );
};


// soft round alpha for the mist sheets (one texture, made on first use)
let MIST_TEX: THREE.Texture | null = null;
const mistTex = () => {
  if (MIST_TEX) return MIST_TEX;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const g = cv.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 6, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.6, 'rgba(255,255,255,1)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  MIST_TEX = new THREE.CanvasTexture(cv);
  return MIST_TEX;
};
const MIST_SHEETS = [
  {dx: -4.0, dz: -5.0, y: 4.1, w: 16, l: 8, rot: 0.2, a: 0.97},
  {dx: 5.0, dz: -4.0, y: 4.2, w: 15, l: 7, rot: -0.3, a: 0.97},
  {dx: 0.5, dz: -8.5, y: 3.9, w: 20, l: 7, rot: 0.05, a: 0.93},
  {dx: -9.0, dz: -1.5, y: 4.3, w: 9, l: 6, rot: 0.5, a: 0.7},
  {dx: 9.5, dz: -0.5, y: 4.3, w: 9, l: 6, rot: -0.6, a: 0.7},
];

// ------------------------------------------------------------------ the forest toward Betong
// The south of the tile stays forest: Betong is 88 km away in reality, and the engine's forest is cleared there by the
// city's spread. A static belt of trees on the land between the town and the southern hills (off the river, off the hills,
// clear of the skywalk) keeps that distance readable from the skywalk shot.
const SOUTH_TREES = (() => {
  const out: {x: number; z: number; s: number; tint: number}[] = [];
  const nearRiver = (x: number, z: number) => {
    for (let i = 0; i < RIVER.length - 1; i++) {
      const [ax, az] = RIVER[i];
      const [bx, bz] = RIVER[i + 1];
      const dx = bx - ax, dz = bz - az;
      const k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      if (Math.hypot(x - ax - dx * k, z - az - dz * k) < RIVER_W / 2 + 1.0) return true;
    }
    return false;
  };
  for (let i = 0; i < 900 && out.length < 420; i++) {
    const x = -39.2 + hash(i + 500) * 36;
    const z = 19.5 + hash(i + 1500) * 17.8;
    if (Math.hypot(x - SKYWALK[0], z - SKYWALK[1]) < 2.6 || nearRiver(x, z)) continue;
    // none under the mist sheets: the mist hides the forest there, and crowns under a sheet read as white lumps
    if (Math.abs(x - SKYWALK[0]) < 17 && z > SKYWALK[1] - 13.5) continue;
    if (out.some((o) => Math.hypot(o.x - x, o.z - z) < 0.75)) continue;
    out.push({x, z, s: 0.75 + hash(i + 2500) * 0.6, tint: hash(i + 3500)});
  }
  return out;
})();
const CROWN_COLS = ['#3f7d3a', '#4f8f3f', '#2f6a36'];
const SouthForest: React.FC<{terrainH: LandmarkProps['terrainH']}> = ({terrainH}) => {
  const trunk = React.useRef<THREE.InstancedMesh>(null);
  const crowns = [React.useRef<THREE.InstancedMesh>(null), React.useRef<THREE.InstancedMesh>(null), React.useRef<THREE.InstancedMesh>(null)];
  const items = React.useMemo(() => SOUTH_TREES.map((tr) => ({...tr, y: terrainH(tr.x, tr.z)})).filter((tr) => tr.y < 1.2), [terrainH]);
  // one crown mesh per colour (a per-instance colour set after the material compiles is ignored and reads white)
  const groups = React.useMemo(() => [0, 1, 2].map((g) => items.filter((tr) => Math.min(2, Math.floor(tr.tint * 3)) === g)), [items]);
  React.useLayoutEffect(() => {
    const o = new THREE.Object3D();
    items.forEach((tr, i) => {
      o.position.set(tr.x, tr.y + 0.35 * tr.s, tr.z);
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(tr.s);
      o.updateMatrix();
      trunk.current?.setMatrixAt(i, o.matrix);
    });
    if (trunk.current) trunk.current.instanceMatrix.needsUpdate = true;
    groups.forEach((list, g) => {
      const m = crowns[g].current;
      if (!m) return;
      list.forEach((tr, i) => {
        o.position.set(tr.x, tr.y + 1.15 * tr.s, tr.z);
        o.rotation.set(tr.tint * 3, tr.tint * 7, 0);
        o.scale.set(tr.s, tr.s * 1.1, tr.s);
        o.updateMatrix();
        m.setMatrixAt(i, o.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
    });
  });
  return (
    <>
      <instancedMesh ref={trunk} args={[undefined, undefined, items.length]} castShadow>
        <cylinderGeometry args={[0.09, 0.13, 0.7, 5]} />
        <meshStandardMaterial color="#6b4a32" flatShading roughness={1} />
      </instancedMesh>
      {groups.map((list, g) => (
        <instancedMesh key={g} ref={crowns[g]} args={[undefined, undefined, list.length]} castShadow receiveShadow>
          <icosahedronGeometry args={[0.75, 0]} />
          <meshStandardMaterial color={CROWN_COLS[g]} flatShading roughness={0.95} />
        </instancedMesh>
      ))}
    </>
  );
};

export const YalaLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <Hero t={t} />
    <Cave t={t} terrainH={terrainH} />
    <OldTown t={t} Y={Y} terrainH={terrainH} />
    <Mine t={t} Y={Y} terrainH={terrainH} />
    <Railway t={t} Y={Y} />
    <RailBridge t={t} Y={Y} />
    <Trains t={t} Y={Y} />
    <CentralMosque Y={Y} night={night} />
    <Worshippers t={t} />
    <Skywalk t={t} Y={Y} terrainH={terrainH} />
    <SouthForest terrainH={terrainH} />
    <PillarShrine Y={Y} night={night} />
    <LitWeb t={t} night={night} />
    <Park t={t} night={night} />
  </group>
);
