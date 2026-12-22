// The hero of the Tak clip: พระเจ้าตากสิน on horseback, gilt like a shrine statue (the shrine in Tak town has the king on
// horseback in its painting; the statue itself sits, sword across the lap: that is the callback). The horse is Lampang's
// carriage horse (src/cities/lampang/Horse.tsx) rebuilt in gilt, with a gallop and a rear; the rider is faceless (a royal
// figure), red with a gilt crown, the sword raised. Facing +x, hooves at y = 0, ~2.1 units nose to tail.
import React, {useMemo} from 'react';
import * as THREE from 'three';

type V = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);
export const GILT = '#f0bf45';
const GILT_DK = '#b07a22';
const ROBE = '#a8231c';

const Mat: React.FC<{c: string; metal?: boolean}> = ({c, metal}) => (
  <meshStandardMaterial color={c} flatShading roughness={metal ? 0.42 : 0.8} metalness={metal ? 0.3 : 0} />
);
const Seg: React.FC<{a: V; b: V; r0: number; r1: number; c: string; flat?: number; metal?: boolean}> = ({a, b, r0, r1, c, flat = 1, metal = true}) => {
  const {pos, quat, len} = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const d = vb.clone().sub(va);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
    return {pos: va.add(vb).multiplyScalar(0.5), quat: q, len: d.length()};
  }, [a, b]);
  return (
    <group position={pos} quaternion={quat}>
      <mesh scale={[1, 1, flat]} castShadow>
        <cylinderGeometry args={[r1, r0, len, 8]} />
        <Mat c={c} metal={metal} />
      </mesh>
    </group>
  );
};
const Ball: React.FC<{p: V; s: V; c: string; metal?: boolean}> = ({p, s, c, metal = true}) => (
  <mesh position={p} scale={s} castShadow>
    <icosahedronGeometry args={[1, 2]} />
    <Mat c={c} metal={metal} />
  </mesh>
);

const WITHERS: V = [0.48, 1.18, 0];
const POLL: V = [0.92, 1.72, 0];
const MUZZLE: V = [1.22, 1.38, 0];
const HIND: V = [-0.52, 0, 0];

/** the rider: seated over the withers; `sword` 0 = sheathed at the side, 1 = raised high */
const Rider: React.FC<{sword: number}> = ({sword}) => (
  <group position={[0.18, 1.28, 0]}>
    {/* legs down the horse's sides */}
    {[-1, 1].map((s) => (
      <Seg key={s} a={[0.02, 0.02, s * 0.2]} b={[0.12, -0.38, s * 0.27]} r0={0.07} r1={0.05} c={ROBE} metal={false} />
    ))}
    <Seg a={[0, 0, 0]} b={[0.05, 0.55, 0]} r0={0.17} r1={0.13} c={ROBE} metal={false} />
    <Ball p={[0.06, 0.68, 0]} s={[0.1, 0.11, 0.1]} c="#c99a72" metal={false} />
    {/* the war crown: a tall gilt cone, no face modelled */}
    <mesh position={[0.06, 0.86, 0]} castShadow>
      <coneGeometry args={[0.085, 0.32, 8]} />
      <Mat c={GILT} metal />
    </mesh>
    {/* the reins hand */}
    <Seg a={[0.05, 0.45, -0.14]} b={[0.32, 0.25, -0.08]} r0={0.04} r1={0.035} c={ROBE} metal={false} />
    {/* the sword arm: from the shoulder, swinging up from the side to straight overhead */}
    <group position={[0.05, 0.48, 0.16]} rotation-z={-1.2 + sword * 2.5}>
      <Seg a={[0, 0, 0]} b={[0.32, 0, 0]} r0={0.045} r1={0.04} c={ROBE} metal={false} />
      <Seg a={[0.3, 0, 0]} b={[0.42, 0, 0]} r0={0.03} r1={0.03} c={GILT_DK} />
      <Seg a={[0.42, 0, 0]} b={[1.05, 0.05, 0]} r0={0.03} r1={0.012} c="#eef0f2" flat={0.35} />
    </group>
  </group>
);

/** the gilt horse and rider. `step` -1..1 swings the legs (the gallop), `rear` 0..1 lifts the forehand about the hind hooves */
export const GiltHorseman: React.FC<{step: number; rear: number; sword: number}> = ({step, rear, sword}) => {
  const legs: {hip: V; knee: V; foot: V; phase: number; front: boolean}[] = [
    {hip: [0.5, 0.86, 0.15], knee: [0.52, 0.42, 0.15], foot: [0.5, 0.06, 0.15], phase: 1, front: true},
    {hip: [0.5, 0.86, -0.15], knee: [0.52, 0.42, -0.15], foot: [0.5, 0.06, -0.15], phase: 0.6, front: true},
    {hip: [-0.5, 0.9, 0.15], knee: [-0.58, 0.45, 0.15], foot: [-0.52, 0.06, 0.15], phase: -1, front: false},
    {hip: [-0.5, 0.9, -0.15], knee: [-0.58, 0.45, -0.15], foot: [-0.52, 0.06, -0.15], phase: -0.6, front: false},
  ];
  return (
    <group position={HIND} rotation-z={rear * 0.72}>
      <group position={[-HIND[0], 0, 0]}>
        <Ball p={[0, 1.0, 0]} s={[0.64, 0.36, 0.31]} c={GILT} />
        <Ball p={[0.46, 1.03, 0]} s={[0.3, 0.36, 0.3]} c={GILT} />
        <Ball p={[-0.48, 1.05, 0]} s={[0.32, 0.36, 0.31]} c={GILT} />
        <Seg a={[0.42, 1.0, 0]} b={WITHERS} r0={0.24} r1={0.22} c={GILT} flat={0.8} />
        <Seg a={WITHERS} b={POLL} r0={0.22} r1={0.13} c={GILT} flat={0.75} />
        <Seg a={[0.88, 1.76, 0]} b={MUZZLE} r0={0.14} r1={0.09} c={GILT} flat={0.8} />
        <Ball p={[1.23, 1.36, 0]} s={[0.085, 0.07, 0.07]} c={GILT_DK} />
        {[-0.075, 0.075].map((z) => (
          <Ball key={z} p={[0.98, 1.64, z]} s={[0.025, 0.025, 0.02]} c="#2b1d16" metal={false} />
        ))}
        {[-0.05, 0.05].map((z) => (
          <Seg key={z} a={[0.88, 1.78, z]} b={[0.9, 1.92, z * 1.4]} r0={0.035} r1={0.005} c={GILT} />
        ))}
        {/* the red saddle cloth with a gilt hem: the rider reads against the gilt horse */}
        <Ball p={[0.12, 1.22, 0]} s={[0.3, 0.06, 0.3]} c={ROBE} metal={false} />
        {/* mane and a flying tail, darker gilt */}
        <Seg a={[0.42, 1.24, 0]} b={[0.86, 1.82, 0]} r0={0.06} r1={0.04} c={GILT_DK} flat={0.6} />
        <Seg a={[-0.74, 1.12, 0]} b={[-1.08, 0.86 + 0.18 * (1 - rear), 0]} r0={0.07} r1={0.03} c={GILT_DK} />
        {legs.map((l, i) => {
          // rearing: the forelegs fold up, the hind legs plant
          const swing = l.front ? step * 0.45 * l.phase + rear * 1.1 : step * 0.4 * l.phase - rear * 0.35;
          return (
            <group key={i} position={l.hip} rotation-z={swing}>
              <group position={[-l.hip[0], -l.hip[1], -l.hip[2]]}>
                <Seg a={l.hip} b={l.knee} r0={0.12} r1={0.07} c={GILT} />
                <group position={l.knee} rotation-z={l.front ? -rear * 1.4 : 0}>
                  <group position={[-l.knee[0], -l.knee[1], -l.knee[2]]}>
                    <Seg a={l.knee} b={l.foot} r0={0.065} r1={0.055} c={GILT} />
                    <Seg a={[l.foot[0], 0.14, l.foot[2]]} b={[l.foot[0], 0.0, l.foot[2]]} r0={0.07} r1={0.08} c={GILT_DK} />
                  </group>
                </group>
              </group>
            </group>
          );
        })}
        <Rider sword={sword} />
      </group>
    </group>
  );
};

/** the callback: the shrine's statue, seated, the sword across the lap, gilt, on a plinth under an open pavilion (H tall) */
export const ShrineStatue: React.FC<{H: number; glow: number}> = ({H, glow}) => {
  const s = H / 2.8;
  return (
    <group scale={s}>
      {/* the plinth */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.3, 0.7, 1.1]} />
        <meshStandardMaterial color="#efe9dc" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.74, 0]}>
        <boxGeometry args={[1.38, 0.08, 1.18]} />
        <meshStandardMaterial color={GILT} metalness={0.5} roughness={0.4} />
      </mesh>
      {/* the seated king facing +x: lap, torso, head, crown, the sword across the knees */}
      <group position={[0, 0.78, 0]} scale={1.35}>
        <Ball p={[0.12, 0.18, 0]} s={[0.34, 0.16, 0.36]} c={GILT} />
        <Seg a={[-0.06, 0.2, 0]} b={[-0.02, 0.82, 0]} r0={0.26} r1={0.2} c={GILT} />
        <Ball p={[-0.01, 0.98, 0]} s={[0.15, 0.16, 0.15]} c={GILT} />
        <mesh position={[-0.01, 1.24, 0]} castShadow>
          <coneGeometry args={[0.12, 0.42, 10]} />
          <Mat c={GILT} metal />
        </mesh>
        <Seg a={[0.3, 0.36, -0.42]} b={[0.3, 0.36, 0.42]} r0={0.035} r1={0.03} c="#eef0f2" />
        {[-1, 1].map((z) => (
          <Seg key={z} a={[-0.02, 0.7, z * 0.22]} b={[0.3, 0.38, z * 0.16]} r0={0.07} r1={0.05} c={GILT} />
        ))}
      </group>
      {/* the pavilion: four red posts and a tiered roof */}
      {[-1, 1].map((x) =>
        [-1, 1].map((z) => (
          <mesh key={`${x}${z}`} position={[x * 0.85, 1.35, z * 0.75]} castShadow>
            <boxGeometry args={[0.1, 2.7, 0.1]} />
            <meshStandardMaterial color="#9d2a22" roughness={0.8} />
          </mesh>
        )),
      )}
      {[0, 1].map((i) => (
        <mesh key={i} position={[0, 2.85 + i * 0.36, 0]} rotation-y={Math.PI / 4} castShadow>
          <coneGeometry args={[1.55 - i * 0.55, 0.5, 4]} />
          <meshStandardMaterial color={i ? GILT : '#8a3b2a'} roughness={0.7} metalness={i ? 0.4 : 0} />
        </mesh>
      ))}
      {glow > 0.02 && (
        <mesh position={[0.7, 1.2, 0]}>
          <sphereGeometry args={[0.16, 10, 8]} />
          <meshBasicMaterial color="#ffcf6a" toneMapped={false} transparent opacity={glow} />
        </mesh>
      )}
    </group>
  );
};
