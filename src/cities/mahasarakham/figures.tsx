// Maha Sarakham's figures: the Na Dun bronze reliquary (the cover's giant and the find of 2522), Phra That Na Dun (the
// stupa built on its shape), a Dvaravati brick stupa, monks, students (white shirts, navy skirts and trousers: they read
// as people against the ground), and small Isan buildings. Pure three.js parts; positions come from actors.ts.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {HipRoof, lathe} from '../../engine/parts';

type V3 = [number, number, number];
export const BRONZE = '#b8893a';
const BRONZE_DK = '#8a6428';
export const WHITE = '#f1ede2';
export const GILT = '#d9a73c';

export const Box: React.FC<{p: V3; s: V3; c: string; r?: number; rough?: number}> = ({p, s, c, r = 0, rough = 0.85}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={rough} />
  </mesh>
);

// ------------------------------------------------------------------ the bronze reliquary (unit: ~3.0 tall, base r 0.75)
// The casket found at Na Dun is a bronze model stupa: a round stepped base, a bell-shaped dome, a square harmika and a
// spire of rings; inside it a silver and a gold casket held the relic. Drawn as one lathe for the body and stacked rings.
const BODY = lathe(
  [
    [0, 0], [0.75, 0], [0.75, 0.1], [0.66, 0.12], [0.66, 0.22], [0.58, 0.24], [0.58, 0.33], [0.5, 0.36], [0.56, 0.5],
    [0.58, 0.68], [0.55, 0.86], [0.46, 1.02], [0.32, 1.14], [0.18, 1.2], [0, 1.21],
  ],
  20,
);
/** `glow` 0..1 lights the bell from inside (the relic). Matte bronze: roughness >= 0.5 so it never glints into bloom */
export const Reliquary: React.FC<{glow?: number; color?: string}> = ({glow = 0, color = BRONZE}) => (
  <group>
    <mesh geometry={BODY} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.6} metalness={0.35} flatShading />
    </mesh>
    {/* the harmika: a square box on the dome */}
    <mesh position={[0, 1.28, 0]} castShadow>
      <boxGeometry args={[0.3, 0.16, 0.3]} />
      <meshStandardMaterial color={BRONZE_DK} roughness={0.65} metalness={0.3} />
    </mesh>
    {/* the spire: seven rings, tapering */}
    {Array.from({length: 7}, (_, i) => (
      <mesh key={i} position={[0, 1.42 + i * 0.17, 0]} castShadow>
        <cylinderGeometry args={[0.15 - i * 0.017, 0.17 - i * 0.017, 0.12, 14]} />
        <meshStandardMaterial color={i % 2 ? BRONZE_DK : color} roughness={0.6} metalness={0.3} />
      </mesh>
    ))}
    <mesh position={[0, 2.72, 0]} castShadow>
      <coneGeometry args={[0.05, 0.42, 10]} />
      <meshStandardMaterial color={color} roughness={0.6} metalness={0.3} />
    </mesh>
    {glow > 0.02 && (
      <mesh position={[0, 0.75, 0]}>
        <sphereGeometry args={[0.62, 18, 12]} />
        <meshBasicMaterial color="#ffd987" toneMapped={false} transparent opacity={0.45 * glow} depthWrite={false} />
      </mesh>
    )}
  </group>
);

// ------------------------------------------------------------------ Phra That Na Dun (unit: ~3.4 tall over its terrace)
// The 2530 stupa copies the reliquary's shape in white plaster with a gilt spire, on a square terrace with a low wall.
export const PhraThat: React.FC<{k: number; night: number}> = ({k, night}) => {
  if (k < 0.02) return null;
  const lit = night;
  return (
    <group scale={[1, k, 1]}>
      {/* the terrace and its wall */}
      <Box p={[0, 0.12, 0]} s={[3.2, 0.24, 3.2]} c="#e6dfcd" />
      {[[0, 1.55, 3.2, 0.1], [0, -1.55, 3.2, 0.1], [1.55, 0, 0.1, 3.2], [-1.55, 0, 0.1, 3.2]].map(([x, z, w, l], i) => (
        <Box key={i} p={[x, 0.38, z]} s={[w, 0.28, l]} c="#f3eee2" />
      ))}
      {/* four corner stupas (small) */}
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z], i) => (
        <group key={i} position={[x * 1.3, 0.24, z * 1.3]} scale={0.22}>
          <mesh geometry={BODY} castShadow>
            <meshStandardMaterial color={WHITE} roughness={0.8} />
          </mesh>
        </group>
      ))}
      <group position={[0, 0.24, 0]} scale={1.25}>
        <mesh geometry={BODY} castShadow receiveShadow>
          <meshStandardMaterial color={WHITE} roughness={0.8} emissive="#ffcf7a" emissiveIntensity={lit * 0.25} />
        </mesh>
        <mesh position={[0, 1.28, 0]} castShadow>
          <boxGeometry args={[0.3, 0.16, 0.3]} />
          <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.3} emissive={GILT} emissiveIntensity={lit * 0.35} />
        </mesh>
        {Array.from({length: 7}, (_, i) => (
          <mesh key={i} position={[0, 1.42 + i * 0.17, 0]} castShadow>
            <cylinderGeometry args={[0.15 - i * 0.017, 0.17 - i * 0.017, 0.12, 14]} />
            <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.3} emissive={GILT} emissiveIntensity={lit * 0.35} />
          </mesh>
        ))}
        <mesh position={[0, 2.72, 0]}>
          <coneGeometry args={[0.05, 0.42, 10]} />
          <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.3} emissive={GILT} emissiveIntensity={lit * 0.4} />
        </mesh>
      </group>
      {/* floodlights round the terrace at night: small warm dots, never a big sprite in the lens */}
      {lit > 0.05 &&
        Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.75, 0.3, Math.sin(a) * 1.75]}>
              <sphereGeometry args={[0.05, 6, 5]} />
              <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={lit} />
            </mesh>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ a Dvaravati brick stupa (unit ~1.6 tall)
const BRICK_BODY = lathe(
  [
    [0, 0], [0.7, 0], [0.7, 0.22], [0.6, 0.22], [0.6, 0.4], [0.5, 0.42], [0.54, 0.6], [0.5, 0.82], [0.38, 0.98], [0.2, 1.06],
    [0.12, 1.1], [0.1, 1.3], [0.05, 1.55], [0, 1.62],
  ],
  10,
);
export const BrickStupa: React.FC<{k: number; ruin?: number}> = ({k, ruin = 0}) =>
  k < 0.02 ? null : (
    <group scale={[1, k * (1 - 0.55 * ruin), 1]}>
      <mesh geometry={BRICK_BODY} castShadow receiveShadow>
        <meshStandardMaterial color={ruin > 0.5 ? '#8f6a4c' : '#a8684a'} roughness={0.95} flatShading />
      </mesh>
    </group>
  );

// ------------------------------------------------------------------ people (~1.7 units tall at scale 1)
const SKIN = ['#c68e5f', '#a8714a', '#d9a47a'];
const Legs: React.FC<{a: number; c: string}> = ({a, c}) => (
  <>
    {[-1, 1].map((s) => (
      <group key={s} position={[s * 0.1, 0.85, 0]} rotation-x={a * s}>
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.065, 0.84, 6]} />
          <meshStandardMaterial color={c} roughness={0.9} />
        </mesh>
      </group>
    ))}
  </>
);
/** a monk in a saffron robe, the right shoulder bare; `bowl` carries an alms bowl or the casket on a tray */
export const Monk: React.FC<{step: number; i: number; still?: boolean}> = ({step, i, still}) => {
  const a = still ? 0 : Math.sin(step * Math.PI * 2) * 0.35;
  return (
    <group>
      <Legs a={a} c={SKIN[i % 3]} />
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.26, 0.75, 8]} />
        <meshStandardMaterial color="#d9822b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.36, 0]} castShadow>
        <capsuleGeometry args={[0.17, 0.2, 4, 8]} />
        <meshStandardMaterial color="#cf7424" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.66, 0.02]} castShadow>
        <sphereGeometry args={[0.14, 10, 8]} />
        <meshStandardMaterial color={SKIN[(i + 1) % 3]} roughness={0.9} />
      </mesh>
    </group>
  );
};
/** a student: white shirt, navy skirt or trousers, a book bag on alternate figures */
export const Student: React.FC<{step: number; i: number; still?: boolean}> = ({step, i, still}) => {
  const a = still ? 0 : Math.sin(step * Math.PI * 2) * 0.45;
  const skirt = i % 2 === 0;
  return (
    <group>
      <Legs a={skirt ? a * 0.5 : a} c={skirt ? SKIN[i % 3] : '#1f2a4a'} />
      {skirt && (
        <mesh position={[0, 0.66, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.25, 0.42, 8]} />
          <meshStandardMaterial color="#1f2a4a" roughness={0.9} />
        </mesh>
      )}
      <mesh position={[0, 1.12, 0]} castShadow>
        <capsuleGeometry args={[0.18, 0.38, 4, 8]} />
        <meshStandardMaterial color="#f6f4ee" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.6, 0.02]} castShadow>
        <sphereGeometry args={[0.14, 10, 8]} />
        <meshStandardMaterial color={SKIN[(i + 2) % 3]} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.66, -0.03]} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[0.15, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#1b1b1b" roughness={0.9} />
      </mesh>
      {i % 3 === 1 && <Box p={[0.22, 1.0, -0.05]} s={[0.08, 0.32, 0.26]} c="#7a2f2a" />}
    </group>
  );
};

// ------------------------------------------------------------------ Isan buildings
/** a Lao house on stilts with a steep hip roof */
export const StiltHouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1.3, 1.3 * k, 1.3]}>
      {[-0.3, 0.3].map((x) => [-0.3, 0.3].map((z) => <Box key={`${x}${z}`} p={[x, 0.2, z]} s={[0.08, 0.4, 0.08]} c="#5b3b22" />))}
      <Box p={[0, 0.6, 0]} s={[0.8, 0.4, 0.8]} c={i % 2 ? '#8a6040' : '#7a5236'} />
      <HipRoof w={0.95} l={0.95} h={0.5} y={0.8} color={i % 3 ? '#5a4636' : '#6a5038'} />
    </group>
  );
/** a sim (ordination hall): white walls, red hip roof, a gilt finial */
export const Sim: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[1.3, 1.3 * k, 1.3]}>
      <Box p={[0, 0.08, 0]} s={[1.3, 0.16, 2.1]} c="#d9d2c0" />
      <Box p={[0, 0.45, 0]} s={[1.0, 0.6, 1.8]} c="#efe8d8" />
      <HipRoof w={1.25} l={2.1} h={0.6} y={0.75} color="#9a3a24" />
      <mesh position={[0, 1.45, 0]}>
        <coneGeometry args={[0.07, 0.3, 6]} />
        <meshStandardMaterial color={GILT} metalness={0.3} roughness={0.55} />
      </mesh>
    </group>
  );
/** the city pillar shrine: white base, red tiered roof */
export const PillarShrine: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.15, 0]} s={[1.0, 0.3, 1.0]} c="#efe8d8" />
      <Box p={[0, 0.55, 0]} s={[0.7, 0.5, 0.7]} c="#f4efe2" />
      <HipRoof w={0.95} l={0.95} h={0.5} y={0.8} color="#b0382a" />
      <mesh position={[0, 1.42, 0]}>
        <coneGeometry args={[0.06, 0.3, 6]} />
        <meshStandardMaterial color={GILT} metalness={0.3} roughness={0.55} />
      </mesh>
    </group>
  );
/** a teaching block: `floors` storeys of white concrete with window bands and an orange hip roof, `w` x `l` */
export const Block: React.FC<{k: number; w: number; l: number; floors: number; roof?: string; night?: number}> = ({k, w, l, floors, roof = '#c8642e', night = 0}) => {
  const h = floors * 0.42;
  const mats = useMemo(() => new THREE.MeshStandardMaterial({color: '#f0ebe0', roughness: 0.85}), []);
  if (k < 0.02) return null;
  return (
    <group scale={[1, k, 1]}>
      <mesh position={[0, h / 2, 0]} material={mats} castShadow receiveShadow>
        <boxGeometry args={[w, h, l]} />
      </mesh>
      {Array.from({length: floors}, (_, f) => (
        <mesh key={f} position={[0, 0.24 + f * 0.42, 0]}>
          <boxGeometry args={[w + 0.02, 0.12, l + 0.02]} />
          {night > 0.1 ? (
            <meshBasicMaterial color="#ffd894" toneMapped={false} transparent opacity={0.35 + 0.5 * night} />
          ) : (
            <meshStandardMaterial color="#5f7486" roughness={0.6} />
          )}
        </mesh>
      ))}
      <HipRoof w={w + 0.2} l={l + 0.2} h={0.35} y={h} color={roof} />
    </group>
  );
};
