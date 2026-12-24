// The hero of the Chaiyaphum clip: เจ้าพ่อพระยาแล (พระยาภักดีชุมพล), the town's first governor, as the gilt statue the town
// knows from the monument at the roundabout: a standing man in a jacket and a chong kraben, a sash at the waist, a sword
// in the right hand. Faceless (a revered figure). Unit height, feet at y = 0, facing +z. Gilt is matte (roughness ≥ 0.5):
// bright metal blooms in the look pass and steps the luma (check_render).
import React, {useMemo} from 'react';
import * as THREE from 'three';

type V = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);
export const GILT = '#e2b04a';
const GILT_DK = '#a8762a';

const Mat: React.FC<{c: string}> = ({c}) => <meshStandardMaterial color={c} flatShading roughness={0.55} metalness={0.25} />;
const Seg: React.FC<{a: V; b: V; r0: number; r1: number; c: string}> = ({a, b, r0, r1, c}) => {
  const {pos, quat, len} = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const d = vb.clone().sub(va);
    return {pos: va.add(vb).multiplyScalar(0.5), quat: new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize()), len: d.length()};
  }, [a, b]);
  return (
    <group position={pos} quaternion={quat}>
      <mesh castShadow>
        <cylinderGeometry args={[r1, r0, len, 10]} />
        <Mat c={c} />
      </mesh>
    </group>
  );
};
const Ball: React.FC<{p: V; s: V; c: string}> = ({p, s, c}) => (
  <mesh position={p} scale={s} castShadow>
    <icosahedronGeometry args={[1, 2]} />
    <Mat c={c} />
  </mesh>
);

/** the standing governor. `arm`: the sword arm's angle from hanging (0) forward to overhead (~2.9); `sash`: the sash ends
 *  swing; the sword is held in line with the forearm */
export const LaeFigure: React.FC<{arm: number; sash?: number}> = ({arm, sash = 0}) => {
  const torso = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.105, 0], [0.11, 0.06], [0.1, 0.16], [0.115, 0.25], [0.08, 0.3], [0, 0.3]].map(([r, y]) => new THREE.Vector2(r, y)), 14), []);
  const pants = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.12, 0], [0.13, 0.04], [0.115, 0.1], [0, 0.1]].map(([r, y]) => new THREE.Vector2(r, y)), 14), []);
  return (
    <group>
      {/* legs below the chong kraben, a little apart */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Seg a={[s * 0.055, 0.02, 0]} b={[s * 0.06, 0.34, 0]} r0={0.032} r1={0.04} c={GILT} />
          <Ball p={[s * 0.055, 0.015, 0.025]} s={[0.035, 0.018, 0.06]} c={GILT_DK} />
          {/* the chong kraben, gathered at the knee */}
          <Seg a={[s * 0.06, 0.32, 0]} b={[s * 0.05, 0.46, 0]} r0={0.06} r1={0.075} c={GILT} />
        </group>
      ))}
      <mesh geometry={pants} position={[0, 0.42, 0]} castShadow>
        <Mat c={GILT} />
      </mesh>
      {/* the jacket */}
      <mesh geometry={torso} position={[0, 0.48, 0]} castShadow>
        <Mat c={GILT} />
      </mesh>
      {/* the sash at the waist, its ends hanging at the left hip */}
      <mesh position={[0, 0.505, 0]} castShadow>
        <cylinderGeometry args={[0.112, 0.112, 0.04, 14]} />
        <Mat c={GILT_DK} />
      </mesh>
      <group position={[-0.09, 0.5, 0.05]} rotation-z={0.15 + sash * 0.3} rotation-x={sash * 0.2}>
        <Seg a={[0, 0, 0]} b={[-0.01, -0.16, 0.02]} r0={0.018} r1={0.024} c={GILT_DK} />
      </group>
      {/* shoulders, neck, head, a topknot */}
      <Ball p={[0, 0.76, 0]} s={[0.14, 0.05, 0.08]} c={GILT} />
      <Seg a={[0, 0.77, 0]} b={[0, 0.82, 0]} r0={0.03} r1={0.03} c={GILT} />
      <Ball p={[0, 0.875, 0.005]} s={[0.052, 0.062, 0.055]} c={GILT} />
      <Ball p={[0, 0.94, -0.01]} s={[0.025, 0.022, 0.025]} c={GILT_DK} />
      {/* the left arm, the hand on the hip */}
      <Seg a={[-0.13, 0.75, 0]} b={[-0.17, 0.6, 0.01]} r0={0.03} r1={0.028} c={GILT} />
      <Seg a={[-0.17, 0.6, 0.01]} b={[-0.11, 0.52, 0.03]} r0={0.028} r1={0.024} c={GILT} />
      {/* the sword arm: from the right shoulder, swinging forward and up; the sword carries on the arm's line */}
      <group position={[0.135, 0.75, 0]} rotation-x={-arm}>
        <Seg a={[0, 0, 0]} b={[0.01, -0.27, 0]} r0={0.032} r1={0.026} c={GILT} />
        <Ball p={[0.01, -0.29, 0]} s={[0.026, 0.03, 0.026]} c={GILT} />
        <Seg a={[0.01, -0.27, 0]} b={[0.01, -0.33, 0]} r0={0.012} r1={0.012} c={GILT_DK} />
        <Ball p={[0.01, -0.335, 0]} s={[0.05, 0.008, 0.02]} c={GILT_DK} />
        <Seg a={[0.01, -0.34, 0]} b={[0.01, -0.72, 0]} r0={0.012} r1={0.004} c="#d8d4c8" />
      </group>
    </group>
  );
};

/** the monument: a tall white plinth with a gilt band and the standing statue on top; `drop` lifts the statue on the crane's
 *  hook (0 = set on the plinth); `glow` lights it at night */
export const MonumentStatue: React.FC<{H: number; drop?: number; plinth?: number; glow?: number}> = ({H, drop = 0, plinth = 1, glow = 0}) => {
  const PH = H * 0.55;
  return (
    <group>
      {plinth > 0.02 && (
        <group scale={[1, plinth, 1]}>
          <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.25, 1.35, 0.3, 24]} />
            <meshStandardMaterial color="#e9e4d8" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.3 + PH / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.9, PH, 0.9]} />
            <meshStandardMaterial color="#f1ede4" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.3 + PH - 0.08, 0]}>
            <boxGeometry args={[1.0, 0.14, 1.0]} />
            <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.2} />
          </mesh>
        </group>
      )}
      {drop > -0.5 && (
        <group position={[0, 0.3 + PH + drop * 2, 0]} scale={H}>
          <LaeFigure arm={0.55} />
        </group>
      )}
      {/* floodlights on the statue at night (the end shot closes on it lit) */}
      {glow > 0.02 && (
        <>
          <pointLight position={[0.4, 0.3 + PH + H * 0.55, 2.4]} intensity={60 * glow} distance={12} decay={2} color="#ffd9a0" />
          <pointLight position={[-1.8, 0.3 + PH + H * 0.3, 1.2]} intensity={30 * glow} distance={10} decay={2} color="#ffcf8a" />
        </>
      )}
      {glow > 0.02 &&
        [-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.7, 0.4, 0.75]}>
            <sphereGeometry args={[0.12, 8, 6]} />
            <meshBasicMaterial color="#ffd98a" toneMapped={false} transparent opacity={glow} />
          </mesh>
        ))}
    </group>
  );
};
