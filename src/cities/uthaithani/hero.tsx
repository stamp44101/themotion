// Uthai Thani's models: the tiger (cover hero and the callback), the raft house, the hilltop mondop, the statue pavilion,
// the stilt house, the royal barge, the gaur. Everything faces +z unless said; sizes in world units at scale 1.
import React from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';
import {Box, CLOTHES, Figure} from '../trat/models';

export const TIGER = '#d9822b';
export const TIGER_DK = '#1e1612';
export const CREAM = '#efe4cc';
// matte gilt (roughness >= 0.5: a glossy gilt figure flashes past the camera)
export const GILT = '#d7a848';

const Mat: React.FC<{c: string; r?: number; m?: number}> = ({c, r = 0.8, m = 0}) => <meshStandardMaterial color={c} roughness={r} metalness={m} />;
const Ball: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0.85}) => (
  <mesh position={p} scale={s} castShadow>
    <sphereGeometry args={[1, 16, 12]} />
    <Mat c={c} r={r} />
  </mesh>
);
/** a limb between two points, radius r0 at a, r1 at b */
const Seg: React.FC<{a: [number, number, number]; b: [number, number, number]; r0: number; r1: number; c: string}> = ({a, b, r0, r1, c}) => {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const dir = vb.clone().sub(va);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  return (
    <mesh position={mid} quaternion={q} castShadow>
      <cylinderGeometry args={[r1, r0, dir.length(), 10]} />
      <Mat c={c} />
    </mesh>
  );
};

/** a tiger 1 long (nose to rump) facing +z, shoulder ~0.42 high. `step` cycles the gait, `walk` 0..1 its stride,
 *  `roar` 0..1 lifts the head and opens the jaw */
export const Tiger: React.FC<{step: number; walk: number; roar: number}> = ({step, walk, roar}) => {
  const ph = step * Math.PI * 2;
  const legs: [number, number, number][] = [
    [0.1, 0.3, 0],
    [-0.1, 0.3, Math.PI],
    [0.1, -0.28, Math.PI],
    [-0.1, -0.28, 0],
  ];
  const head = roar * 0.55;
  return (
    <group>
      {/* body: a long, low barrel with the belly lighter */}
      <Ball p={[0, 0.42, 0]} s={[0.17, 0.17, 0.42]} c={TIGER} />
      <Ball p={[0, 0.37, 0.02]} s={[0.15, 0.13, 0.38]} c={CREAM} />
      <Ball p={[0, 0.45, 0.24]} s={[0.18, 0.19, 0.2]} c={TIGER} />
      {/* stripes: dark bands over the back and flanks */}
      {Array.from({length: 9}, (_, i) => {
        const z = -0.34 + i * 0.08;
        const w = 0.175 - Math.abs(z) * 0.08;
        return (
          <mesh key={i} position={[0, 0.43, z]} rotation-z={Math.PI / 2} rotation-y={(i % 2 ? 0.25 : -0.25)} scale={[1, 1, 1]}>
            <torusGeometry args={[w, 0.012, 4, 16, Math.PI * 1.15]} />
            <meshStandardMaterial color={TIGER_DK} roughness={0.9} />
          </mesh>
        );
      })}
      {/* legs: shoulders and hips swing; the far pair half a cycle behind */}
      {legs.map(([x, z, o], i) => {
        const a = Math.sin(ph + o) * 0.5 * walk;
        return (
          <group key={i} position={[x, 0.4, z]} rotation-x={a}>
            <Seg a={[0, 0, 0]} b={[0, -0.22, 0.02]} r0={0.06} r1={0.045} c={TIGER} />
            <Seg a={[0, -0.22, 0.02]} b={[0, -0.38, -0.01]} r0={0.045} r1={0.04} c={TIGER} />
            <Ball p={[0, -0.39, 0.03]} s={[0.05, 0.025, 0.06]} c={CREAM} />
            {[0, 1].map((s) => (
              <mesh key={s} position={[0, -0.12 - s * 0.12, 0]} rotation-x={Math.PI / 2}>
                <torusGeometry args={[0.05, 0.008, 4, 10]} />
                <meshStandardMaterial color={TIGER_DK} />
              </mesh>
            ))}
          </group>
        );
      })}
      {/* head: lifts and the jaw drops on the roar */}
      <group position={[0, 0.52, 0.44]} rotation-x={-head}>
        <Ball p={[0, 0.02, 0.06]} s={[0.12, 0.11, 0.12]} c={TIGER} />
        <Ball p={[0, -0.02, 0.15]} s={[0.07, 0.05, 0.06]} c={CREAM} />
        <group position={[0, -0.04, 0.1]} rotation-x={roar * 0.6}>
          <Ball p={[0, -0.03, 0.05]} s={[0.06, 0.025, 0.06]} c={CREAM} />
        </group>
        {roar > 0.05 && <Ball p={[0, -0.05, 0.13]} s={[0.04, 0.03 * roar, 0.03]} c="#7a1e1e" />}
        <Ball p={[0, 0.01, 0.2]} s={[0.025, 0.02, 0.015]} c={TIGER_DK} />
        {[-1, 1].map((s) => (
          <group key={s}>
            <Ball p={[s * 0.08, 0.11, 0.02]} s={[0.035, 0.04, 0.02]} c={TIGER} />
            <Ball p={[s * 0.045, 0.06, 0.155]} s={[0.018, 0.012, 0.01]} c="#d8c23a" />
            <Ball p={[s * 0.1, -0.02, 0.06]} s={[0.04, 0.06, 0.06]} c={CREAM} />
            <mesh position={[s * 0.06, 0.08, 0.1]} rotation-z={s * 0.4}>
              <boxGeometry args={[0.03, 0.006, 0.006]} />
              <meshStandardMaterial color={TIGER_DK} />
            </mesh>
          </group>
        ))}
      </group>
      {/* tail: a lifted curve with dark rings and a black tip */}
      {Array.from({length: 6}, (_, i) => {
        const u0 = i / 6;
        const u1 = (i + 1) / 6;
        const sw = Math.sin(ph * 0.5 + u0 * 2) * 0.08;
        const pt = (u: number): [number, number, number] => [sw * u, 0.44 + Math.sin(u * 2.4) * 0.16 - u * 0.12, -0.4 - u * 0.38];
        return <Seg key={i} a={pt(u0)} b={pt(u1)} r0={0.028} r1={0.024} c={i === 5 || i % 2 ? TIGER_DK : TIGER} />;
      })}
    </group>
  );
};

/** a raft house (เรือนแพ) ~0.5 wide facing +z: a bamboo raft, a teak house with a gable roof and a front porch; `lit` at dusk */
export const RaftHouse: React.FC<{i: number; lit: number; k?: number}> = ({i, lit, k = 1}) => {
  const wall = ['#8a5a36', '#9a6a42', '#7a4e2e', '#a8794c'][i % 4];
  const roof = ['#8e4a32', '#6e5a48', '#9a5838', '#5e6a72'][i % 4];
  const on = lit > 0.05;
  const win = on ? '#ffc864' : '#3e2a1a';
  return (
    <group scale={[k, k, k]}>
      {/* the bamboo pontoon: bundles of bamboo riding on the water, wider than the deck, so it reads as a raft */}
      {[-0.25, -0.15, -0.05, 0.05, 0.15, 0.25].map((x) => (
        <mesh key={x} position={[x, 0.03, 0]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.055, 0.055, 0.74, 7]} />
          <meshStandardMaterial color="#c2ab6a" roughness={0.95} />
        </mesh>
      ))}
      {/* cross-ties over the bamboo */}
      {[-0.3, 0, 0.3].map((z) => (
        <Box key={z} p={[0, 0.085, z]} s={[0.6, 0.025, 0.04]} c="#6b4a2a" />
      ))}
      <Box p={[0, 0.11, 0]} s={[0.5, 0.03, 0.68]} c="#8a6a44" />
      <Box p={[0, 0.26, -0.08]} s={[0.4, 0.26, 0.4]} c={wall} />
      <Box p={[0, 0.23, 0.125]} s={[0.12, 0.2, 0.01]} c={on ? '#e0a050' : '#3e2a1a'} glow={on} />
      {[-1, 1].map((s) => (
        <Box key={s} p={[s * 0.12, 0.29, 0.125]} s={[0.08, 0.08, 0.01]} c={win} glow={on} />
      ))}
      {/* side windows */}
      {[-1, 1].map((s) => (
        <Box key={`w${s}`} p={[s * 0.205, 0.29, -0.08]} s={[0.01, 0.08, 0.14]} c={win} glow={on} />
      ))}
      <HipRoof w={0.5} l={0.52} h={0.2} y={0.39} color={roof} />
      {/* the porch rail, and the gangway plank ashore (the house faces the bank it is moored to) */}
      <Box p={[0, 0.17, 0.32]} s={[0.48, 0.03, 0.02]} c="#6b4a2a" />
      <Box p={[0.12, 0.14, 0.5]} s={[0.09, 0.02, 0.36]} c="#7a5a3a" />
      {on && (
        <>
          <mesh position={[0.2, 0.31, 0.3]}>
            <sphereGeometry args={[0.04, 8, 6]} />
            <meshBasicMaterial color="#ffcf6a" toneMapped={false} transparent opacity={lit} />
          </mesh>
          {/* the lamplight on the water round the raft: a soft matte pool, not a mirror */}
          <mesh position={[0, 0.012, 0]} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.55, 24]} />
            <meshBasicMaterial color="#ffb85a" toneMapped={false} transparent opacity={lit * 0.22} depthWrite={false} />
          </mesh>
        </>
      )}
    </group>
  );
};

/** a stilt house on land (เรือนไทย), ~0.7 wide facing +z */
export const StiltHouse: React.FC<{c?: string; roof?: string}> = ({c = '#8a5a36', roof = '#7a5a3a'}) => (
  <group>
    {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.26, 0.15, z * 0.22]} s={[0.05, 0.3, 0.05]} c="#5a3e26" />))}
    <Box p={[0, 0.32, 0]} s={[0.62, 0.04, 0.54]} c="#7a5a3a" />
    <Box p={[0, 0.48, -0.04]} s={[0.54, 0.28, 0.42]} c={c} />
    <HipRoof w={0.66} l={0.56} h={0.28} y={0.62} color={roof} />
  </group>
);

/** the hilltop mondop of the Buddha footprint (Thai-style, a square hall under a tiered spire), ~H tall, white with a gilt finial */
export const Mondop: React.FC<{H: number; glow: number}> = ({H, glow}) => {
  const s = H / 2.4;
  return (
    <group scale={s}>
      <Box p={[0, 0.12, 0]} s={[1.1, 0.24, 1.1]} c="#e9e3d6" />
      <Box p={[0, 0.6, 0]} s={[0.8, 0.72, 0.8]} c="#f2ede2" />
      {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.38, 0.6, z * 0.38]} s={[0.08, 0.74, 0.08]} c="#e2d8c2" />))}
      <Box p={[0, 0.5, 0.405]} s={[0.24, 0.5, 0.02]} c={glow > 0.05 ? '#ffcf6a' : '#5a3a22'} glow={glow > 0.05} />
      {/* the tiered spire */}
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} p={[0, 1.0 + i * 0.16, 0]} s={[0.9 - i * 0.18, 0.12, 0.9 - i * 0.18]} c={i % 2 ? '#a8402e' : '#f2ede2'} />
      ))}
      <mesh position={[0, 1.88, 0]} castShadow>
        <coneGeometry args={[0.16, 0.9, 12]} />
        <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.3} />
      </mesh>
      {glow > 0.05 && (
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.65, 16, 12]} />
          <meshBasicMaterial color="#ffc85a" toneMapped={false} transparent opacity={glow * 0.32} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

/** the 2522 pavilion (พลับพลา) and the seated statue of สมเด็จพระปฐมบรมมหาชนก, H tall, front to +z. `k` builds the pavilion up,
 *  `unveil` drops the white curtain off the statue */
export const Pavilion: React.FC<{H: number; k: number; unveil: number; glow: number}> = ({H, k, unveil, glow}) => {
  const s = H / 2.6;
  return (
    <group scale={s}>
      <group scale={[1, Math.max(0.02, k), 1]}>
        <Box p={[0, 0.12, 0]} s={[1.6, 0.24, 1.4]} c="#ece6d8" />
        {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.7, 1.1, z * 0.6]} s={[0.1, 1.8, 0.1]} c="#f2ede2" />))}
        {[0, 1, 2].map((i) => (
          <Box key={i} p={[0, 2.05 + i * 0.15, 0]} s={[1.8 - i * 0.45, 0.12, 1.6 - i * 0.4]} c={i === 1 ? '#a8402e' : '#d9cfb8'} />
        ))}
        <mesh position={[0, 2.62, 0]}>
          <coneGeometry args={[0.12, 0.5, 10]} />
          <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.3} />
        </mesh>
      </group>
      {k > 0.6 && (
        <group position={[0, 0.24, 0]}>
          {/* the plinth and the seated figure in court dress, dark bronze, the hands on the knees */}
          <Box p={[0, 0.22, -0.1]} s={[0.7, 0.44, 0.6]} c="#d9cfb8" />
          <group position={[0, 0.44, -0.12]}>
            <Ball p={[0, 0.1, 0.12]} s={[0.22, 0.1, 0.2]} c="#4a3a2a" r={0.6} />
            <Seg a={[0, 0.12, -0.02]} b={[0, 0.58, -0.04]} r0={0.17} r1={0.13} c="#4a3a2a" />
            <Ball p={[0, 0.7, -0.03]} s={[0.1, 0.11, 0.1]} c="#4a3a2a" r={0.6} />
            <mesh position={[0, 0.84, -0.03]}>
              <coneGeometry args={[0.08, 0.2, 10]} />
              <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.3} />
            </mesh>
          </group>
          {/* the curtain: a white cone over the statue that lifts away on the unveiling */}
          {unveil < 0.98 && (
            <mesh position={[0, 0.85 + unveil * 1.2, -0.1]} scale={[1, 1 - unveil * 0.8, 1]}>
              <cylinderGeometry args={[0.18, 0.34, 0.9, 12]} />
              <meshStandardMaterial color="#f6f4ee" roughness={0.9} transparent opacity={1 - unveil} />
            </mesh>
          )}
        </group>
      )}
      {glow > 0.05 && (
        <mesh position={[0, 1.0, 0]}>
          <sphereGeometry args={[0.24, 10, 8]} />
          <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={glow} />
        </mesh>
      )}
    </group>
  );
};

/** a royal barge, bow to +z, L long: a raised prow, a canopied throne pavilion amidships, rowers in red */
export const RoyalBarge: React.FC<{L: number; t: number; lead?: boolean}> = ({L, t, lead}) => (
  <group>
    <Box p={[0, 0.07, 0]} s={[L * 0.18, 0.12, L * 0.82]} c="#6a2a1e" />
    <Box p={[0, 0.2, L * 0.46]} s={[L * 0.08, 0.36, L * 0.08]} c={GILT} />
    <Box p={[0, 0.14, -L * 0.44]} s={[L * 0.08, 0.2, L * 0.08]} c={GILT} />
    {lead && (
      <group position={[0, 0.14, -L * 0.08]}>
        {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * L * 0.06, 0.12, z * L * 0.08]} s={[0.025, 0.24, 0.025]} c={GILT} />))}
        <mesh position={[0, 0.3, 0]} rotation-y={Math.PI / 4}>
          <coneGeometry args={[L * 0.12, 0.16, 4]} />
          <meshStandardMaterial color="#a8402e" roughness={0.7} />
        </mesh>
      </group>
    )}
    {Array.from({length: 6}, (_, i) => (
      <group key={i} position={[(i % 2 ? 1 : -1) * L * 0.05, 0.1, -L * 0.34 + (i >> 1) * L * 0.12 + (lead ? 0 : L * 0.08)]} scale={0.24}>
        <Figure c="#b0261c" />
        <mesh position={[(i % 2 ? 1 : -1) * 0.5, 0.4, 0]} rotation-x={Math.sin(t * 6 + i) * 0.6} rotation-z={(i % 2 ? 1 : -1) * 0.6}>
          <cylinderGeometry args={[0.03, 0.03, 1.4, 4]} />
          <meshStandardMaterial color="#5a3a22" />
        </mesh>
      </group>
    ))}
  </group>
);

/** a gaur (กระทิง), ~0.5 long facing +z: dark body, white stockings */
export const Gaur: React.FC<{step: number}> = ({step}) => (
  <group>
    <Ball p={[0, 0.26, 0]} s={[0.11, 0.12, 0.22]} c="#2e2420" />
    <Ball p={[0, 0.32, 0.1]} s={[0.1, 0.1, 0.1]} c="#2e2420" />
    <Ball p={[0, 0.24, 0.28]} s={[0.06, 0.06, 0.08]} c="#2e2420" />
    {[-1, 1].map((s) => (
      <Seg key={s} a={[s * 0.04, 0.3, 0.3]} b={[s * 0.1, 0.36, 0.28]} r0={0.012} r1={0.006} c="#d8cfb8" />
    ))}
    {[
      [0.06, 0.12],
      [-0.06, 0.12],
      [0.06, -0.14],
      [-0.06, -0.14],
    ].map(([x, z], i) => (
      <group key={i} position={[x, 0.2, z]} rotation-x={Math.sin(step * 6 + i * Math.PI) * 0.3}>
        <Seg a={[0, 0, 0]} b={[0, -0.12, 0]} r0={0.025} r1={0.022} c="#2e2420" />
        <Seg a={[0, -0.12, 0]} b={[0, -0.2, 0]} r0={0.02} r1={0.02} c="#e8e0cc" />
      </group>
    ))}
  </group>
);

/** a villager (white / indigo / undyed: Thai village cloth), ~1 tall at scale 1 */
export const Villager: React.FC<{i: number; step?: number; load?: boolean}> = ({i, step = 0, load}) => (
  <group>
    <Figure c={CLOTHES[i % 3]} step={step} hat={i % 4 === 1 ? '#c9b07a' : undefined} />
    {load && <Box p={[0, 1.08, 0]} s={[0.24, 0.12, 0.24]} c="#c9a46a" />}
  </group>
);
