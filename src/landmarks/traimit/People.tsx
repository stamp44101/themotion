// The people of the story in metres, posed by where their hands and feet are.
import React, {useMemo} from 'react';
import * as THREE from 'three';

type V = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);
const Limb: React.FC<{a: V; b: V; r: number; c: string}> = ({a, b, r, c}) => {
  const {p, q, l} = useMemo(() => {
    const A = new THREE.Vector3(...a);
    const d = new THREE.Vector3(...b).sub(A);
    return {p: A.clone().addScaledVector(d, 0.5), q: new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize()), l: d.length()};
  }, [a, b]);
  return (
    <mesh position={p} quaternion={q} castShadow>
      <capsuleGeometry args={[r, l, 4, 10]} />
      <meshStandardMaterial color={c} roughness={0.8} />
    </mesh>
  );
};
const SKIN = ['#a86f46', '#b97d52', '#96603c'];

/** Faces +z. `hands`: where each hand is, in the person's own frame; `lean` bends at the hip, `stride` swings the legs. */
export const Person: React.FC<{at: V; yaw?: number; hands: [V, V]; cloth: string; shirt?: string; lean?: number; kneel?: boolean; i?: number; tool?: 'trowel' | 'pail'; monk?: boolean; stride?: number}> = ({
  at, yaw = 0, hands, cloth, shirt, lean = 0, kneel, i = 0, tool, monk, stride = 0,
}) => {
  const sk = SKIN[i % 3];
  const hip = kneel ? 0.42 : 0.82;
  const top: V = [0, hip + 0.5 * Math.cos(lean), 0.5 * Math.sin(lean)];
  const sh = (s: number): V => [s * 0.19, top[1], top[2]];
  const elbow = (s: number, h: V): V => {
    const a = sh(s);
    return [(a[0] + h[0]) / 2 + s * 0.09, (a[1] + h[1]) / 2 - 0.1, (a[2] + h[2]) / 2];
  };
  return (
    <group position={at} rotation-y={yaw}>
      {[-1, 1].map((s) =>
        kneel ? (
          <group key={s}>
            <Limb a={[s * 0.1, hip, 0]} b={[s * 0.13, 0.1, 0.3]} r={0.09} c={cloth} />
            <Limb a={[s * 0.13, 0.08, 0.3]} b={[s * 0.12, 0.07, -0.12]} r={0.055} c={sk} />
          </group>
        ) : (
          <group key={s}>
            <Limb a={[s * 0.09, hip, 0]} b={[s * 0.13, 0.42, 0.04 * s + 0.6 * s * stride]} r={0.1} c={cloth} />
            <Limb a={[s * 0.13, 0.42, 0.04 * s + 0.6 * s * stride]} b={[s * 0.13, 0.05 + 0.12 * Math.max(0, -s * stride), 0.02 * s + s * stride]} r={0.05} c={sk} />
          </group>
        ),
      )}
      {monk && (
        <mesh position={[0, 0.48, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.23, 0.78, 16]} />
          <meshStandardMaterial color={cloth} roughness={0.85} />
        </mesh>
      )}
      <mesh position={[0, hip + 0.02, 0]} scale={[0.17, 0.13, 0.13]} castShadow>
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial color={cloth} roughness={0.85} />
      </mesh>
      <Limb a={[0, hip + 0.1, top[2] * 0.2]} b={[0, top[1] - 0.08, top[2] * 0.9]} r={0.145} c={shirt ?? sk} />
      <Limb a={sh(-1)} b={sh(1)} r={0.07} c={shirt ?? sk} />
      {hands.map((h, j) => {
        const s = j ? 1 : -1;
        const e = elbow(s, h);
        return (
          <group key={j}>
            <Limb a={sh(s)} b={e} r={0.05} c={shirt && !(monk && s < 0) ? shirt : sk} />
            <Limb a={e} b={h} r={0.04} c={sk} />
          </group>
        );
      })}
      <Limb a={[0, top[1], top[2]]} b={[0, top[1] + 0.18, top[2] + 0.015]} r={0.048} c={sk} />
      <mesh position={[0, top[1] + 0.25, top[2] + 0.02]} scale={[0.1, 0.125, 0.115]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color={sk} roughness={0.8} />
      </mesh>
      {!monk && (
        <mesh position={[0, top[1] + 0.3, top[2] - 0.012]} scale={[0.107, 0.1, 0.115]}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color="#1d1714" roughness={0.9} />
        </mesh>
      )}
      {tool === 'trowel' && (
        <mesh position={[hands[1][0], hands[1][1], hands[1][2] + 0.07]} scale={[0.11, 0.07, 0.05]} castShadow>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#f6f2e8" roughness={0.9} />
        </mesh>
      )}
      {tool === 'pail' && <Pail at={[(hands[0][0] + hands[1][0]) / 2, Math.min(hands[0][1], hands[1][1]) - 0.2, hands[0][2] + 0.02]} />}
    </group>
  );
};

export const Pail: React.FC<{at: V; s?: number}> = ({at, s = 1}) => (
  <group position={at} scale={s}>
    <mesh castShadow>
      <cylinderGeometry args={[0.17, 0.12, 0.24, 14]} />
      <meshStandardMaterial color="#8a5f36" roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.12, 0]} scale={[0.155, 0.07, 0.155]}>
      <sphereGeometry args={[1, 14, 8]} />
      <meshStandardMaterial color="#f6f2e8" roughness={0.95} />
    </mesh>
  </group>
);

export const Pole: React.FC<{a: V; b: V; r?: number; c?: string}> = ({a, b, r = 0.035, c = '#c39a55'}) => <Limb a={a} b={b} r={r} c={c} />;

/** hands pressed together at the chest */
export const WAI: [V, V] = [[-0.025, 1.12, 0.24], [0.025, 1.12, 0.24]];
export const WAI_KNEEL: [V, V] = [[-0.025, 0.72, 0.24], [0.025, 0.72, 0.24]];
