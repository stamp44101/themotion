// The models of the Ang Thong clip.
// - GiantDrum: a กลองทัด (the temple drum the village of บ้านเอกราช makes): a barrel shell of red lacquer, two hide heads
//   pegged on with rows of wooden studs, brass rings on the belly. Axis along local z, belly radius 1.
// - Beater: a plain wooden drumstick, the striking end at local -y.
// - GreatBuddha: the seated image of วัดม่วง in ปางมารวิชัย (the right hand down over the right knee, the left in the lap),
//   Sukhothai-style flame on the ushnisha, on a lotus throne and a stepped base. Faces +z, height 1 to the flame tip.
//   It rises in concrete grey part by part (`rise` 0..1) and turns gilt (`gilt` 0..1).
// - RecliningBuddha: the image of วัดป่าโมก in สีหไสยาสน์ (lying on the right side, head on a pillow and the right hand),
//   gilt, along local +x from the feet (x = 0) to the crown (x = 1), on a low brick base.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lathe} from '../../engine/parts';

export const GILT = '#f0bf45';
const GILT_DK = '#b8852c';
const CONCRETE = '#b9b3a7';
const RED = '#a3261e';
const HIDE = '#e9dbb6';
const STUD = '#3a2616';
const BRASS = '#c9a047';

// ------------------------------------------------------------------ the drum
const SHELL: [number, number][] = [
  [0.0, -0.62], [0.86, -0.62], [0.9, -0.56], [0.97, -0.34], [1.0, 0], [0.97, 0.34], [0.9, 0.56], [0.86, 0.62], [0.0, 0.62],
];
export const GiantDrum: React.FC<{shiver?: number}> = ({shiver = 0}) => {
  const shell = useMemo(() => lathe(SHELL.slice(1, -1), 28), []);
  const studs = useMemo(() => Array.from({length: 26}, (_, i) => (i / 26) * Math.PI * 2), []);
  return (
    <group>
      {/* the lathe turns about y: tip it so the drum's axis runs along z */}
      <group rotation-x={Math.PI / 2}>
        <mesh geometry={shell} castShadow receiveShadow>
          <meshStandardMaterial color={RED} roughness={0.45} metalness={0.05} side={THREE.DoubleSide} />
        </mesh>
        {/* two dark bands where the hide is laced over the rim */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0, s * 0.585, 0]}>
            <cylinderGeometry args={[0.885, 0.885, 0.07, 28, 1, true]} />
            <meshStandardMaterial color="#5a1a14" roughness={0.6} side={THREE.DoubleSide} />
          </mesh>
        ))}
        {/* brass rings on the belly */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 1.0, 0, 0]} rotation-z={Math.PI / 2}>
            <torusGeometry args={[0.09, 0.022, 6, 14]} />
            <meshStandardMaterial color={BRASS} metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
      </group>
      {/* the heads: hide discs at both ends, a darker tanned centre, studs round the rim */}
      {[-1, 1].map((s) => (
        <group key={s} position={[0, 0, s * 0.625]} rotation-y={s > 0 ? 0 : Math.PI}>
          <mesh scale={[1, 1, 1 + shiver * 0.6]}>
            <circleGeometry args={[0.84, 32]} />
            <meshStandardMaterial color={HIDE} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0, 0.004 + Math.max(0, shiver) * 0.02]}>
            <circleGeometry args={[0.26, 24]} />
            <meshStandardMaterial color="#cdb784" roughness={0.85} />
          </mesh>
          {studs.map((a, i) => (
            <mesh key={i} position={[Math.cos(a) * 0.76, Math.sin(a) * 0.76, 0.012]}>
              <sphereGeometry args={[0.03, 6, 4]} />
              <meshStandardMaterial color={STUD} roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

/** the drumstick, 1.6 long, hanging from its grip (y = 0) to the striking end at y = -1.6 */
export const Beater: React.FC = () => (
  <group>
    <mesh position={[0, -0.78, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.065, 1.56, 8]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.8} />
    </mesh>
    <mesh position={[0, -1.56, 0]} castShadow>
      <sphereGeometry args={[0.09, 10, 8]} />
      <meshStandardMaterial color="#6b4325" roughness={0.8} />
    </mesh>
    <mesh position={[0, -0.12, 0]}>
      <cylinderGeometry args={[0.07, 0.07, 0.22, 8]} />
      <meshStandardMaterial color={RED} roughness={0.6} />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ the great seated image of Wat Muang
const mix = (a: string, b: string, u: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString();
/** a part that goes up from its own foot (y0), not squashed onto the ground */
type V3 = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);
/** a capsule from a to b (both ends rounded): one limb segment, so two segments that share a point meet at a joint */
const Seg: React.FC<{a: V3; b: V3; r: number; children: React.ReactNode}> = ({a, b, r, children}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
  return (
    <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} castShadow>
      <capsuleGeometry args={[r, Math.max(0.001, len), 4, 10]} />
      {children}
    </mesh>
  );
};
/** a flat band from a to b, w wide and th thick, its face turned toward +z (the robe's sash) */
const Band: React.FC<{a: V3; b: V3; w: number; th: number; children: React.ReactNode}> = ({a, b, w, th, children}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
  return (
    <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q}>
      <boxGeometry args={[w, d.length(), th]} />
      {children}
    </mesh>
  );
};
/** the sash's path down the front of the torso (shoulder +x to waist -x), each point just proud of the elliptical
 *  surface (cylinder r 0.13 at y 0.12 to 0.18 at y 0.42, z scaled 0.7, centre z -0.03), so the band lies on the chest */
const SASH: V3[] = Array.from({length: 7}, (_, i) => {
  const u = i / 6;
  const x = 0.115 - u * 0.23;
  const y = 0.435 - u * 0.27;
  const r = 0.13 + 0.05 * (Math.min(0.42, y) - 0.12) / 0.3;
  return [x, y, -0.03 + 0.7 * Math.sqrt(Math.max(0, r * r - x * x)) + 0.012] as V3;
});
const Part: React.FC<{k: number; y0?: number; children: React.ReactNode}> = ({k, y0 = 0, children}) =>
  k < 0.02 ? null : (
    <group position={[0, y0, 0]} scale={[1, k, 1]}>
      <group position={[0, -y0, 0]}>{children}</group>
    </group>
  );

export const GreatBuddha: React.FC<{rise: number; gilt: number; flood?: number}> = ({rise, gilt, flood = 0}) => {
  const c = mix(CONCRETE, GILT, gilt);
  const cd = mix('#a49e92', GILT_DK, gilt);
  const M = <meshStandardMaterial color={c} roughness={0.62 - gilt * 0.07} metalness={gilt * 0.12} emissive="#ffb648" emissiveIntensity={flood * 0.18} />;
  const MD = <meshStandardMaterial color={cd} roughness={0.65} metalness={gilt * 0.1} emissive="#ffb648" emissiveIntensity={flood * 0.12} />;
  const BASE = <meshStandardMaterial color={mix('#c9c2b4', '#efe6d2', gilt)} roughness={0.85} />;
  // each part goes up in its turn, bottom to top
  const p = (a: number, b: number) => Math.max(0, Math.min(1, (rise - a) / (b - a)));
  const kBase = p(0, 0.14);
  const kThrone = p(0.12, 0.26);
  const kLegs = p(0.24, 0.42);
  const kBody = p(0.4, 0.66);
  const kArms = p(0.55, 0.75);
  const kHead = p(0.72, 0.92);
  const kFlame = p(0.9, 1);
  const lotus = useMemo(() => lathe([[0.0, 0], [0.34, 0], [0.38, 0.02], [0.36, 0.05], [0.3, 0.07], [0.0, 0.07]], 24), []);
  return (
    <group>
      {/* the stepped base */}
      <Part k={kBase}>
        <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.95, 0.06, 0.8]} />
          {BASE}
        </mesh>
        <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.82, 0.04, 0.68]} />
          {BASE}
        </mesh>
      </Part>
      {/* the lotus throne */}
      <Part k={kThrone} y0={0.1}>
        <group position={[0, 0.1, 0]}>
          <mesh geometry={lotus} scale={[1.05, 1, 0.82]} castShadow>{MD}</mesh>
        </group>
      </Part>
      <group position={[0, 0.17, 0]}>
        {/* the crossed legs and the lap */}
        <Part k={kLegs}>
          <mesh position={[0, 0.06, 0.02]} scale={[0.33, 0.075, 0.22]} castShadow>
            <sphereGeometry args={[1, 18, 10]} />
            {M}
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.15, 0.065, 0.1]} rotation={[0, s * 0.5, Math.PI / 2]} castShadow>
              <capsuleGeometry args={[0.07, 0.26, 4, 12]} />
              {M}
            </mesh>
          ))}
          {/* the robe's fold falling over the throne in front */}
          <mesh position={[0, 0.03, 0.2]} scale={[0.1, 0.05, 0.04]}>
            <sphereGeometry args={[1, 10, 6]} />
            {MD}
          </mesh>
        </Part>
        {/* the torso: broad shoulders, narrow waist, the robe's sash over the left shoulder */}
        <Part k={kBody} y0={0.12}>
          <mesh position={[0, 0.27, -0.03]} scale={[1, 1, 0.7]} castShadow>
            <cylinderGeometry args={[0.18, 0.13, 0.3, 20]} />
            {M}
          </mesh>
          <mesh position={[0, 0.42, -0.03]} scale={[1, 0.55, 0.7]} castShadow>
            <sphereGeometry args={[0.18, 16, 10]} />
            {M}
          </mesh>
          {/* the sash: one band from the left shoulder (+x) across the chest to the right side of the waist (-x) */}
          {SASH.slice(1).map((b, i) => (
            <Band key={i} a={SASH[i]} b={b} w={0.05} th={0.016}>{MD}</Band>
          ))}
        </Part>
        {/* the arms in ปางมารวิชัย. The image faces +z, so its right is -x: the right arm hangs from the shoulder, bends at
            the elbow and lays the hand over the right knee, fingers to the earth; the left forearm comes in to the lap and the
            left hand rests there palm up. Each arm is one chain, shoulder (sunk in the torso) to elbow to wrist. */}
        <Part k={kArms} y0={0.06}>
          <Seg a={[-0.17, 0.42, -0.03]} b={[-0.25, 0.24, 0.02]} r={0.045}>{M}</Seg>
          <Seg a={[-0.25, 0.24, 0.02]} b={[-0.23, 0.14, 0.17]} r={0.038}>{M}</Seg>
          <Seg a={[-0.23, 0.14, 0.17]} b={[-0.222, 0.08, 0.235]} r={0.026}>{M}</Seg>
          <Seg a={[0.17, 0.42, -0.03]} b={[0.25, 0.24, 0.02]} r={0.045}>{M}</Seg>
          <Seg a={[0.25, 0.24, 0.02]} b={[0.07, 0.15, 0.16]} r={0.038}>{M}</Seg>
          <mesh position={[0.025, 0.147, 0.168]} rotation-y={0.25} scale={[0.058, 0.02, 0.042]} castShadow>
            <sphereGeometry args={[1, 12, 8]} />
            {M}
          </mesh>
        </Part>
        {/* the head: long earlobes, the brow, downcast eyes, the curls and the ushnisha */}
        <Part k={kHead} y0={0.47}>
          <mesh position={[0, 0.5, -0.02]} castShadow>
            <cylinderGeometry args={[0.045, 0.055, 0.06, 12]} />
            {M}
          </mesh>
          <mesh position={[0, 0.6, -0.01]} scale={[0.085, 0.1, 0.088]} castShadow>
            <sphereGeometry args={[1, 18, 14]} />
            {M}
          </mesh>
          <mesh position={[0, 0.645, -0.02]} scale={[0.086, 0.06, 0.088]}>
            <sphereGeometry args={[1, 14, 10]} />
            {MD}
          </mesh>
          <mesh position={[0, 0.7, -0.02]} scale={[0.045, 0.04, 0.045]}>
            <sphereGeometry args={[1, 12, 8]} />
            {MD}
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.088, 0.565, -0.01]} scale={[0.014, 0.065, 0.024]}>
              <sphereGeometry args={[1, 8, 6]} />
              {M}
            </mesh>
          ))}
          <mesh position={[0, 0.615, 0.078]} scale={[0.07, 0.006, 0.01]}>
            <boxGeometry args={[1, 1, 1]} />
            {MD}
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.03, 0.598, 0.082]} scale={[0.022, 0.005, 0.006]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#4a3316" roughness={0.6} />
            </mesh>
          ))}
        </Part>
        {/* the flame (rasmi) on the ushnisha, Sukhothai style */}
        <Part k={kFlame} y0={0.71}>
          <mesh position={[0, 0.77, -0.02]} castShadow>
            <coneGeometry args={[0.03, 0.12, 10]} />
            {M}
          </mesh>
        </Part>
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ the reclining image of Wat Pa Mok
export const RecliningBuddha: React.FC<{glow?: number}> = ({glow = 0}) => {
  const M = <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.12} emissive="#ffb648" emissiveIntensity={glow * 0.2} />;
  const MD = <meshStandardMaterial color={GILT_DK} roughness={0.6} metalness={0.1} />;
  return (
    <group>
      {/* the brick base, whitewashed */}
      <mesh position={[0.5, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.08, 0.08, 0.3]} />
        <meshStandardMaterial color="#e9e2d2" roughness={0.9} />
      </mesh>
      <group position={[0, 0.08, 0]}>
        {/* the body on its right side: hip to shoulder, the robe's hem at the feet */}
        <mesh position={[0.46, 0.085, 0]} rotation-z={Math.PI / 2} scale={[1, 1, 0.8]} castShadow>
          <capsuleGeometry args={[0.085, 0.6, 6, 14]} />
          {M}
        </mesh>
        <mesh position={[0.62, 0.12, 0]} scale={[0.12, 0.09, 0.09]} castShadow>
          <sphereGeometry args={[1, 14, 10]} />
          {M}
        </mesh>
        {/* the feet, one laid exactly over the other */}
        <mesh position={[0.06, 0.08, 0.0]} scale={[0.05, 0.08, 0.05]}>
          <sphereGeometry args={[1, 10, 8]} />
          {MD}
        </mesh>
        {/* the left arm along the flank */}
        <mesh position={[0.5, 0.17, 0.02]} rotation-z={Math.PI / 2 + 0.04} castShadow>
          <capsuleGeometry args={[0.03, 0.34, 4, 10]} />
          {M}
        </mesh>
        {/* the pillow and the right hand under the head */}
        <mesh position={[0.86, 0.06, 0]} scale={[0.07, 0.06, 0.1]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#9b2a20" roughness={0.6} />
        </mesh>
        <mesh position={[0.86, 0.12, 0.03]} scale={[0.04, 0.06, 0.03]}>
          <sphereGeometry args={[1, 8, 6]} />
          {M}
        </mesh>
        {/* the head, the curls and the flame, toward +x; the face toward +z */}
        <mesh position={[0.9, 0.18, 0]} scale={[0.075, 0.07, 0.065]} castShadow>
          <sphereGeometry args={[1, 16, 12]} />
          {M}
        </mesh>
        <mesh position={[0.94, 0.19, 0]} scale={[0.05, 0.065, 0.062]}>
          <sphereGeometry args={[1, 12, 8]} />
          {MD}
        </mesh>
        <mesh position={[1.0, 0.19, 0]} rotation-z={-Math.PI / 2}>
          <coneGeometry args={[0.022, 0.08, 8]} />
          {M}
        </mesh>
      </group>
    </group>
  );
};
