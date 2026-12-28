// The models of the Nonthaburi clip.
// - GiantJar: a Mon storage jar (โอ่งมอญ) of Ko Kret: unglazed red-brown terracotta, a full belly, a short neck and a rolled lip,
//   incised bands of the potters' comb on the shoulder. Height 1, belly radius 0.5, on the ground at y = 0. `rise` (0..1) pulls
//   it up from a squat lump of clay on the wheel; `bands` (0..1) cuts the shoulder bands; `finger` is the height of the wet
//   ring the potter's finger leaves as it climbs (−1: none).
// - Wheel: the potter's kick wheel under it, radius 1, turning (`spin`, radians).
// - MonChedi: the white Mon chedi of Wat Poramai Yikawat (เจดีย์มุเตา, the leaning chedi): a square base, an octagonal
//   stepped plinth, a bell with bands, a slender tiered spire; height 1, leaning by `lean` radians about local x.
// - OldHall: the two-storey timber school building of 2453 at ท่าน้ำนนท์ (the provincial hall 2471-2535, the museum today):
//   a long cream block with a portico; width along x 1, height to the ridge ~0.55.
// - Kiln: a brick bottle kiln of the potters' lanes; height 1.
// - PurpleCar: one car of the Purple Line, length along local z 1.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {HipRoof, lathe} from '../../engine/parts';

const CLAY = '#a85a35';
const CLAY_WET = '#7c3c22';
const CLAY_LUMP = '#9a5232';
const WHITE = '#ece8de';

// the finished jar's profile [r, y]; the lump is a squat dome of the same clay
const JAR: [number, number][] = [
  [0.001, 0], [0.24, 0], [0.33, 0.05], [0.43, 0.16], [0.49, 0.32], [0.5, 0.46], [0.47, 0.6], [0.4, 0.73], [0.3, 0.83],
  [0.22, 0.89], [0.2, 0.93], [0.23, 0.97], [0.25, 1.0], [0.21, 1.0], [0.18, 0.95],
];
const LUMP: [number, number][] = JAR.map(([r, y], i) => {
  const u = i / (JAR.length - 1);
  // a dome 0.34 high and 0.5 wide that every point of the jar's profile grows out of
  const a = Math.min(1, u * 1.15) * (Math.PI / 2);
  return [Math.max(0.001, Math.cos(a) * 0.52 * (i >= JAR.length - 3 ? 0.4 : 1)), Math.sin(a) * 0.34] as [number, number];
});
export const GiantJar: React.FC<{rise: number; bands: number; finger: number}> = ({rise, bands, finger}) => {
  const geo = useMemo(() => lathe(JAR, 40), []);
  // morph the lathe's vertices from the lump to the jar
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const base = useMemo(() => Float32Array.from(pos.array as Float32Array), [pos]);
  useMemo(() => {
    const segs = 41;
    for (let s = 0; s < segs; s++) {
      for (let j = 0; j < JAR.length; j++) {
        const idx = (s * JAR.length + j) * 3;
        if (idx + 2 >= base.length) continue;
        const [rj, yj] = JAR[j];
        const [rl, yl] = LUMP[j];
        const r = rl + (rj - rl) * rise;
        const y = yl + (yj - yl) * rise;
        const bx = base[idx];
        const bz = base[idx + 2];
        const br = Math.hypot(bx, bz) || 1;
        const f = rj > 0 ? r / rj : 0;
        pos.array[idx] = br > 1e-6 ? bx * f : 0;
        pos.array[idx + 1] = y;
        pos.array[idx + 2] = br > 1e-6 ? bz * f : 0;
      }
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  }, [rise, base, pos, geo]);
  const ringR = (y: number) => {
    // the jar's radius at height y (finished shape), for the bands and the finger ring
    for (let i = 1; i < 13; i++) {
      const [r0, y0] = JAR[i - 1];
      const [r1, y1] = JAR[i];
      if (y >= y0 && y <= y1) return r0 + ((r1 - r0) * (y - y0)) / Math.max(1e-6, y1 - y0);
    }
    return 0.25;
  };
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial color={rise < 0.6 ? CLAY_LUMP : CLAY} roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      {/* the incised bands on the shoulder: thin dark grooves, cut one after another as the comb goes round */}
      {rise > 0.98 &&
        [0.62, 0.67, 0.72, 0.36].map((y, i) =>
          bands > i * 0.22 + 0.02 ? (
            <mesh key={i} position={[0, y, 0]} rotation-x={Math.PI / 2}>
              <torusGeometry args={[ringR(y) + 0.002, 0.006, 4, 48, Math.PI * 2 * Math.min(1, (bands - i * 0.22) / 0.34)]} />
              <meshStandardMaterial color="#5a2a18" roughness={0.9} />
            </mesh>
          ) : null,
        )}
      {/* the wavy line the potters run between the bands */}
      {rise > 0.98 && bands > 0.7 && (
        <mesh position={[0, 0.5, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[ringR(0.5) + 0.003, 0.007, 4, 48]} />
          <meshStandardMaterial color="#6a3220" roughness={0.9} />
        </mesh>
      )}
      {/* the potter's wet finger ring climbing the wall */}
      {finger > 0 && (
        <mesh position={[0, finger * (0.34 + 0.66 * rise), 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[Math.max(0.15, ringR(finger) * rise + 0.45 * (1 - rise)) + 0.004, 0.012, 5, 40]} />
          <meshStandardMaterial color={CLAY_WET} roughness={0.4} />
        </mesh>
      )}
    </group>
  );
};

/** the kick wheel: a thick wooden disc with spokes, turning */
export const Wheel: React.FC<{spin: number}> = ({spin}) => (
  <group rotation-y={spin}>
    <mesh position={[0, -0.04, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[1, 1, 0.08, 40]} />
      <meshStandardMaterial color="#7a5232" roughness={0.85} />
    </mesh>
    {Array.from({length: 8}, (_, i) => (
      <mesh key={i} position={[0, 0.004, 0]} rotation-y={(i / 8) * Math.PI}>
        <boxGeometry args={[1.96, 0.012, 0.035]} />
        <meshStandardMaterial color="#4e331e" roughness={0.9} />
      </mesh>
    ))}
    <mesh position={[0, 0.006, 0]} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[0.93, 0.98, 48]} />
      <meshStandardMaterial color="#4e331e" roughness={0.9} />
    </mesh>
  </group>
);

// the Mon chedi: octagonal stepped plinth, bell, tiered spire (lathe, 8 sides so it reads as Mon, not Sukhothai)
const MON: [number, number][] = [
  [0.001, 0.2], [0.27, 0.2], [0.27, 0.25], [0.24, 0.25], [0.24, 0.3], [0.21, 0.3], [0.21, 0.35], [0.2, 0.37], [0.21, 0.44],
  [0.2, 0.5], [0.16, 0.56], [0.1, 0.6], [0.085, 0.62], [0.09, 0.64], [0.06, 0.66], [0.065, 0.69], [0.04, 0.72], [0.045, 0.75],
  [0.025, 0.8], [0.02, 0.9], [0.008, 0.98], [0.001, 1.0],
];
export const MonChedi: React.FC<{lean?: number; glow?: number; k?: number}> = ({lean = 0, glow = 0, k = 1}) => {
  const geo = useMemo(() => lathe(MON, 8), []);
  return (
    <group scale={[1, k, 1]}>
      <group rotation-x={lean}>
        {/* the square base */}
        <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.2, 0.6]} />
          <meshStandardMaterial color={WHITE} roughness={0.8} emissive="#ffcf8a" emissiveIntensity={glow * 0.35} />
        </mesh>
        <mesh geometry={geo} castShadow>
          <meshStandardMaterial color={WHITE} roughness={0.75} emissive="#ffcf8a" emissiveIntensity={glow * 0.35} />
        </mesh>
        {/* the gilt finial */}
        <mesh position={[0, 0.95, 0]}>
          <coneGeometry args={[0.018, 0.1, 6]} />
          <meshStandardMaterial color="#c9a047" roughness={0.55} metalness={0.3} />
        </mesh>
      </group>
    </group>
  );
};

/** the old school / provincial hall at ท่าน้ำนนท์ (the museum): long, two storeys, a portico facing the river (−x) */
export const OldHall: React.FC<{k?: number}> = ({k = 1}) => (
  <group scale={[1, k, 1]}>
    <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.32, 0.34, 1]} />
      <meshStandardMaterial color="#efe2bd" roughness={0.85} />
    </mesh>
    {/* the band between the storeys and the window rows */}
    <mesh position={[0, 0.17, 0]}>
      <boxGeometry args={[0.326, 0.02, 1.006]} />
      <meshStandardMaterial color="#8a6a48" roughness={0.9} />
    </mesh>
    {[0.09, 0.26].map((y) =>
      Array.from({length: 9}, (_, i) => (
        <mesh key={`${y}${i}`} position={[-0.162, y, -0.42 + i * 0.105]}>
          <boxGeometry args={[0.006, 0.07, 0.045]} />
          <meshStandardMaterial color="#5d6b52" roughness={0.8} />
        </mesh>
      )),
    )}
    <HipRoof w={0.4} l={1.08} h={0.2} y={0.34} color="#8a4a34" />
    {/* the portico on the river side with its own gable */}
    <mesh position={[-0.22, 0.17, 0]} castShadow>
      <boxGeometry args={[0.14, 0.34, 0.26]} />
      <meshStandardMaterial color="#f2e7c8" roughness={0.85} />
    </mesh>
    <group position={[-0.22, 0, 0]}>
      <HipRoof w={0.18} l={0.3} h={0.14} y={0.34} color="#8a4a34" />
    </group>
  </group>
);

/** a brick bottle kiln, height 1 */
const KILN: [number, number][] = [[0.001, 0], [0.42, 0], [0.45, 0.2], [0.42, 0.45], [0.3, 0.65], [0.15, 0.8], [0.12, 1.0], [0.08, 1.0], [0.06, 0.85]];
export const Kiln: React.FC<{glow?: number}> = ({glow = 0}) => {
  const geo = useMemo(() => lathe(KILN, 14), []);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial color="#9a4a30" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      {/* the fire mouth */}
      <mesh position={[0, 0.1, 0.44]}>
        <boxGeometry args={[0.16, 0.14, 0.04]} />
        <meshBasicMaterial color="#ff9a3c" toneMapped={false} transparent opacity={0.5 + glow * 0.5} />
      </mesh>
    </group>
  );
};

/** one car of the Purple Line: white body, a purple band, along local z */
export const PurpleCar: React.FC<{lit?: number}> = ({lit = 0}) => (
  <group>
    <mesh position={[0, 0.13, 0]} castShadow>
      <boxGeometry args={[0.26, 0.24, 0.96]} />
      <meshStandardMaterial color="#f1f0f4" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.1, 0]}>
      <boxGeometry args={[0.266, 0.06, 0.97]} />
      <meshStandardMaterial color="#7b3fa0" roughness={0.6} />
    </mesh>
    {/* the window band, lit at night */}
    <mesh position={[0, 0.19, 0]}>
      <boxGeometry args={[0.268, 0.06, 0.86]} />
      <meshStandardMaterial color="#2c3440" roughness={0.5} emissive="#fff1c8" emissiveIntensity={lit * 1.2} />
    </mesh>
  </group>
);
