// Mae Hong Son's own figures: the wild tusker of the cover (and its callback), the twin Shan temples on Nong Chong Kham,
// the white-and-gilt Shan chedis of Doi Kong Mu, and the จองพารา (the lit castle frames of ออกพรรษา).
// Silhouettes first (CLAUDE.md "Model a named landmark's silhouette before its icon"): the temples read by their stacked
// pyatthat roofs over a long teak hall, the chedis by a white bell on terraces with a gilt hti.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';

type V = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);
const HIDE = '#6f6a66';
const HIDE_DK = '#5a5551';
const IVORY = '#efe6cf';
export const GILT = '#d9a640';
const WHITE = '#f1ede4';
const TEAK = '#6b3f26';
const ZINC = '#8f4a33';

const Seg: React.FC<{a: V; b: V; r0: number; r1: number; c: string}> = ({a, b, r0, r1, c}) => {
  const {pos, quat, len} = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const d = vb.clone().sub(va);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
    return {pos: va.add(vb).multiplyScalar(0.5), quat: q, len: d.length()};
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat} castShadow>
      <cylinderGeometry args={[r1, r0, len, 8]} />
      <meshStandardMaterial color={c} flatShading roughness={0.9} />
    </mesh>
  );
};
const Ball: React.FC<{p: V; s: V; c: string}> = ({p, s, c}) => (
  <mesh position={p} scale={s} castShadow>
    <icosahedronGeometry args={[1, 1]} />
    <meshStandardMaterial color={c} flatShading roughness={0.92} />
  </mesh>
);

/** the wild tusker facing +z, feet at y 0, ~2.3 tall and ~3 long. `trunk` 0 = hanging, 1 = raised in a trumpet; `step`
 *  swings the legs; `ears` -1..1 fans the ears */
export const WildElephant: React.FC<{trunk: number; step: number; ears: number}> = ({trunk, step, ears}) => {
  // the trunk: four segments from the brow, curling forward and up as it rises
  const tk: V[] = [[0, 1.62, 1.55]];
  let ang = -1.45 + trunk * 0.9;
  let p = tk[0];
  for (let i = 0; i < 4; i++) {
    const len = 0.36 - i * 0.04;
    ang += trunk * 0.62 - (1 - trunk) * 0.06;
    p = [0, p[1] + Math.sin(ang) * len, p[2] + Math.cos(ang) * len];
    tk.push(p);
  }
  return (
    <group>
      <Ball p={[0, 1.42, 0]} s={[0.82, 0.8, 1.3]} c={HIDE} />
      <Ball p={[0, 1.75, 0.55]} s={[0.66, 0.5, 0.7]} c={HIDE} />
      <Ball p={[0, 1.7, 1.28]} s={[0.52, 0.58, 0.5]} c={HIDE} />
      {/* the brow's twin domes */}
      {[-1, 1].map((s) => (
        <Ball key={s} p={[s * 0.18, 2.12, 1.25]} s={[0.22, 0.2, 0.22]} c={HIDE} />
      ))}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.42, 1.78, 1.12]} rotation-y={s * (0.35 + ears * 0.45)}>
          <mesh position={[s * 0.34, -0.12, -0.05]} castShadow>
            <boxGeometry args={[0.66, 0.78, 0.07]} />
            <meshStandardMaterial color={HIDE_DK} flatShading roughness={0.95} />
          </mesh>
        </group>
      ))}
      {tk.slice(1).map((b, i) => (
        <Seg key={i} a={tk[i]} b={b} r0={0.17 - i * 0.03} r1={0.14 - i * 0.03} c={HIDE} />
      ))}
      {/* the tusks, ivory, curving forward from either side of the trunk */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Seg a={[s * 0.17, 1.38, 1.55]} b={[s * 0.24, 1.08, 1.98]} r0={0.07} r1={0.055} c={IVORY} />
          <Seg a={[s * 0.24, 1.08, 1.98]} b={[s * 0.2, 1.12, 2.3]} r0={0.055} r1={0.02} c={IVORY} />
        </group>
      ))}
      {[
        [0.45, 0.72, 1],
        [-0.45, 0.72, -1],
        [0.45, -0.72, -1],
        [-0.45, -0.72, 1],
      ].map(([lx, lz, ph], j) => (
        <group key={j} position={[lx, 1.05, lz]} rotation-x={step * 0.32 * ph}>
          <Seg a={[0, 0, 0]} b={[0, -0.6, 0.03]} r0={0.25} r1={0.22} c={HIDE} />
          <Seg a={[0, -0.6, 0.03]} b={[0, -1.05, 0]} r0={0.21} r1={0.23} c={HIDE} />
        </group>
      ))}
      <Seg a={[0, 1.6, -1.25]} b={[0, 0.85, -1.42]} r0={0.05} r1={0.03} c={HIDE_DK} />
    </group>
  );
};

/** one pyatthat: `tiers` stacked square roofs shrinking upward over a small square base, a gilt hti on top; w the base */
const Pyatthat: React.FC<{w: number; tiers: number; c: string}> = ({w, tiers, c}) => (
  <group>
    {Array.from({length: tiers}, (_, i) => {
      const s = w * (1 - i * (0.62 / tiers));
      return (
        <group key={i}>
          <mesh position={[0, i * 0.24 * w + 0.08 * w, 0]} castShadow>
            <boxGeometry args={[s * 0.55, 0.16 * w, s * 0.55]} />
            <meshStandardMaterial color={WHITE} roughness={0.85} />
          </mesh>
          <HipRoof w={s} l={s} h={0.16 * w} y={i * 0.24 * w + 0.16 * w} color={i % 2 ? c : ZINC} />
        </group>
      );
    })}
    <mesh position={[0, tiers * 0.24 * w + 0.22 * w, 0]} castShadow>
      <coneGeometry args={[0.07 * w, 0.5 * w, 8]} />
      <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.25} />
    </mesh>
  </group>
);

/** a Shan temple on the shore: a long raised teak hall facing the lake (+z = the shore side), its pyatthat over the
 *  shrine end. `big` gives Wat Chong Kham's wider hall with two spires; otherwise Wat Chong Klang's tall seven-tier one.
 *  ~1.1 x 0.8 footprint, ~2.4 tall at scale 1. `glow` lights the windows at night. */
export const ShanTemple: React.FC<{big?: boolean; glow: number}> = ({big, glow}) => {
  const w = big ? 1.15 : 0.95;
  const d = big ? 0.8 : 0.7;
  return (
    <group>
      {/* the white stucco base and the stilts */}
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.1, 0.18, d + 0.1]} />
        <meshStandardMaterial color={WHITE} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.36, 0]} castShadow>
        <boxGeometry args={[w, 0.36, d]} />
        <meshStandardMaterial color={TEAK} roughness={0.85} emissive="#ffb35a" emissiveIntensity={glow * 0.6} />
      </mesh>
      {/* the long hall's two layered roofs */}
      <group position={[0, 0.54, 0]}>
        <HipRoof w={w + 0.16} l={d + 0.16} h={0.2} y={0} color={ZINC} />
        <HipRoof w={w * 0.7} l={d * 0.7} h={0.18} y={0.16} color="#a35a3c" />
      </group>
      {/* the pyatthat over the shrine end */}
      <group position={[big ? -w * 0.22 : -w * 0.18, 0.78, 0]}>
        <Pyatthat w={big ? 0.5 : 0.56} tiers={big ? 5 : 7} c="#b8683f" />
      </group>
      {big && (
        <group position={[w * 0.28, 0.78, 0]}>
          <Pyatthat w={0.4} tiers={4} c="#b8683f" />
        </group>
      )}
      {glow > 0.02 &&
        [-1, 1].map((s) => (
          <mesh key={s} position={[s * w * 0.3, 0.36, d / 2 + 0.01]}>
            <planeGeometry args={[0.18, 0.12]} />
            <meshBasicMaterial color="#ffd38a" toneMapped={false} transparent opacity={glow} />
          </mesh>
        ))}
    </group>
  );
};

/** a Shan chedi: square terraces, an octagonal drum, a white bell, the gilt hti; ~H tall. `glow` floodlights it */
export const ShanChedi: React.FC<{H: number; glow: number}> = ({H, glow}) => {
  const s = H / 3;
  const e = 0.15 + glow * 0.9;
  const m = <meshStandardMaterial color={WHITE} roughness={0.8} emissive="#ffe0a0" emissiveIntensity={e * 0.5} />;
  return (
    <group scale={s}>
      {[1.3, 1.05, 0.82].map((w, i) => (
        <mesh key={i} position={[0, 0.12 + i * 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[w, 0.24, w]} />
          {m}
        </mesh>
      ))}
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.36, 0.44, 0.34, 8]} />
        {m}
      </mesh>
      <mesh position={[0, 1.38, 0]} scale={[1, 0.9, 1]} castShadow>
        <sphereGeometry args={[0.42, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        {m}
      </mesh>
      <mesh position={[0, 2.05, 0]} castShadow>
        <coneGeometry args={[0.2, 1.1, 10]} />
        <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.25} emissive="#ffc060" emissiveIntensity={e * 0.6} />
      </mesh>
      <mesh position={[0, 2.68, 0]}>
        <coneGeometry args={[0.12, 0.25, 8]} />
        <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.25} />
      </mesh>
    </group>
  );
};

/** จองพารา: a light castle frame of split bamboo and coloured paper, three tiers, lit from inside */
export const JongPara: React.FC<{glow: number; t: number; i: number}> = ({glow, t, i}) => {
  const flick = 0.85 + 0.15 * Math.sin(t * 9 + i * 1.9);
  return (
    <group>
      {[0.5, 0.36, 0.22].map((w, k) => (
        <group key={k}>
          <mesh position={[0, 0.2 + k * 0.28, 0]}>
            <boxGeometry args={[w, 0.24, w]} />
            <meshStandardMaterial color={['#f3d9a2', '#e9b35a', '#f0e4c0'][k]} roughness={0.7} emissive="#ffb040" emissiveIntensity={glow * 1.1 * flick} />
          </mesh>
          <HipRoof w={w + 0.08} l={w + 0.08} h={0.1} y={0.32 + k * 0.28} color="#c0392b" castShadow={false} />
        </group>
      ))}
    </group>
  );
};
