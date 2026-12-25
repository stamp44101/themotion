// The Suphannahong (เรือพระที่นั่งสุพรรณหงส์): the cover at legend scale and the callback at the head of the payoff's
// procession, and the escort barges. Local space: bow to +z, length ~2.6 at scale 1, waterline at y = 0.
// The real barge (launched 2454) is 44.9 m long and ~3.1 m in the beam with 50 oarsmen; drawn slimmer than a river boat,
// with the swan's neck rising from the bow, the tail from the stern, and the gilt pavilion (บุษบก) amidships.
import React from 'react';
import * as THREE from 'three';

type V = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);
export const GILT = '#d9a93a';
export const GILT_DARK = '#a8741e';
export const BARGE_RED = '#9e2a22';
export const OAR_RED = '#b8322a';

/** gilt, matte enough (roughness >= 0.5) that the sun never flashes off it in the lens */
const Gilt: React.FC<{c?: string}> = ({c = GILT}) => <meshStandardMaterial color={c} roughness={0.55} metalness={0.35} flatShading />;

const Rod: React.FC<{a: V; b: V; r0: number; r1: number; c?: string; red?: boolean}> = ({a, b, r0, r1, c, red}) => {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const d = vb.clone().sub(va);
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
  return (
    <group position={va.add(vb).multiplyScalar(0.5)} quaternion={q}>
      <mesh castShadow>
        <cylinderGeometry args={[r1, r0, Math.max(1e-4, d.length()), 8]} />
        {red ? <meshStandardMaterial color={c ?? BARGE_RED} roughness={0.7} /> : <Gilt c={c} />}
      </mesh>
    </group>
  );
};

// the swan's neck: an S from the bow up to the head, then the beak forward
const NECK: V[] = [
  [0, 0.12, 1.05], [0, 0.26, 1.2], [0, 0.42, 1.3], [0, 0.58, 1.33], [0, 0.72, 1.3], [0, 0.84, 1.24], [0, 0.93, 1.25],
];
const TAIL: V[] = [[0, 0.1, -1.0], [0, 0.22, -1.14], [0, 0.36, -1.22], [0, 0.48, -1.24], [0, 0.56, -1.2]];

/** the golden swan barge; `oar` is the stroke phase (turns), `crew` the oarsmen a side, `glow` its night lamps (0..1) */
export const SwanBarge: React.FC<{oar: number; crew?: number; glow?: number; hull?: string; neck?: boolean}> = ({oar, crew = 14, glow = 0, hull = GILT, neck = true}) => {
  const sweep = Math.sin(oar * Math.PI * 2);
  const lift = Math.max(0, Math.cos(oar * Math.PI * 2));
  return (
    <group>
      {/* the hull: a long half-spindle, gilt above a red waterline band */}
      <mesh position={[0, 0.06, 0]} scale={[0.15, 0.13, 1.12]} castShadow>
        <sphereGeometry args={[1, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial color={BARGE_RED} roughness={0.7} side={2} />
      </mesh>
      <mesh position={[0, 0.1, 0]} scale={[0.155, 0.05, 1.1]} castShadow>
        <cylinderGeometry args={[1, 1, 1, 18]} />
        <Gilt c={hull} />
      </mesh>
      {neck && NECK.slice(1).map((p, i) => <Rod key={i} a={NECK[i]} b={p} r0={0.07 - i * 0.006} r1={0.064 - i * 0.006} c={hull} />)}
      {neck && (
        <>
          {/* the head, the beak, the crest and the red tassel (พู่) hanging from the beak */}
          <mesh position={[0, 0.96, 1.27]} scale={[0.05, 0.05, 0.07]} castShadow>
            <icosahedronGeometry args={[1, 1]} />
            <Gilt c={hull} />
          </mesh>
          <Rod a={[0, 0.95, 1.31]} b={[0, 0.93, 1.42]} r0={0.025} r1={0.006} c={hull} />
          <Rod a={[0, 0.99, 1.24]} b={[0, 1.1, 1.18]} r0={0.018} r1={0.004} c={GILT_DARK} />
          <Rod a={[0, 0.92, 1.4]} b={[0, 0.66, 1.43]} r0={0.012} r1={0.03} c={OAR_RED} red />
          {/* the swan's spread wing-panels at the bow */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.1, 0.26, 1.0]} rotation={[0.4, s * 0.25, s * 0.2]} castShadow>
              <boxGeometry args={[0.02, 0.22, 0.3]} />
              <Gilt c={GILT_DARK} />
            </mesh>
          ))}
        </>
      )}
      {TAIL.slice(1).map((p, i) => <Rod key={i} a={TAIL[i]} b={p} r0={0.05 - i * 0.008} r1={0.045 - i * 0.008} c={hull} />)}
      {/* the pavilion (บุษบก): a dais, four posts, a tiered spire */}
      <group position={[0, 0.14, 0.15]}>
        <mesh position={[0, 0.03, 0]} castShadow>
          <boxGeometry args={[0.24, 0.06, 0.34]} />
          <meshStandardMaterial color={BARGE_RED} roughness={0.7} />
        </mesh>
        {[[-0.09, -0.13], [0.09, -0.13], [-0.09, 0.13], [0.09, 0.13]].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.15, z]} castShadow>
            <boxGeometry args={[0.02, 0.2, 0.02]} />
            <Gilt />
          </mesh>
        ))}
        {[0, 1, 2, 3].map((j) => (
          <mesh key={j} position={[0, 0.27 + j * 0.06, 0]} castShadow>
            <cylinderGeometry args={[0.13 - j * 0.03, 0.15 - j * 0.03, 0.05, 4]} />
            <Gilt />
          </mesh>
        ))}
        <mesh position={[0, 0.58, 0]} castShadow>
          <coneGeometry args={[0.04, 0.22, 8]} />
          <Gilt />
        </mesh>
        {glow > 0.02 && (
          <mesh position={[0, 0.18, 0]} scale={0.14}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshBasicMaterial color="#ffd890" toneMapped={false} transparent opacity={0.55 * glow} depthWrite={false} />
          </mesh>
        )}
      </group>
      {/* the oarsmen in red, two files; the gilt oars sweep in time */}
      {Array.from({length: crew * 2}, (_, n) => {
        const s = n % 2 ? 1 : -1;
        const j = Math.floor(n / 2);
        const z = -0.85 + (j / Math.max(1, crew - 1)) * 1.65;
        if (Math.abs(z - 0.15) < 0.2) return null;
        return (
          <group key={n} position={[s * 0.085, 0.13, z]}>
            <mesh position={[0, 0.05, 0]} castShadow>
              <capsuleGeometry args={[0.022, 0.04, 2, 6]} />
              <meshStandardMaterial color={OAR_RED} roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.1, 0]}>
              <sphereGeometry args={[0.018, 6, 5]} />
              <meshStandardMaterial color="#c99a78" roughness={0.9} />
            </mesh>
            <group position={[s * 0.02, 0.06, 0]} rotation={[sweep * 0.55, 0, s * (0.75 - lift * 0.25)]}>
              <mesh position={[0, -0.14, 0]}>
                <boxGeometry args={[0.008, 0.28, 0.008]} />
                <Gilt />
              </mesh>
              <mesh position={[0, -0.27, 0]}>
                <boxGeometry args={[0.012, 0.06, 0.03]} />
                <Gilt />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
};

/** an escort barge: the same hull, plainer (red or black-and-gold), a smaller canopy, no swan */
export const EscortBarge: React.FC<{oar: number; hull?: string; glow?: number}> = ({oar, hull = '#3c2a20', glow = 0}) => (
  <SwanBarge oar={oar} crew={10} glow={glow} hull={hull} neck={false} />
);
