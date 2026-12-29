// Samut Sakhon's models (people, boats, junks, decks, shophouses from Trat's set) and its own: the giant salt raker and his
// mound, the royal barge, the salt-pan windmills, the Tha Chin line's train, the trawlers, the fish-landing sheds.
import React from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';
import type {P} from './places';

export const WHITE = '#f1ede2';
export const INDIGO = '#2e3a6b';
export const UNDYED = '#d8c9a6';
export const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO];
export const SEA_C = '#4a8a8e';
export const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number; glow?: boolean}> = ({p, s, c, r = 0, glow}) => (
  <mesh position={p} rotation-y={r} castShadow={!glow} receiveShadow={!glow}>
    <boxGeometry args={s} />
    {glow ? <meshBasicMaterial color={c} toneMapped={false} /> : <meshStandardMaterial color={c} roughness={0.85} />}
  </mesh>
);

export const shapeOf = (pts: P[], holes: P[][] = []) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  holes.forEach((h) => {
    const path = new THREE.Path();
    h.forEach(([x, z], i) => (i === 0 ? path.moveTo(x, -z) : path.lineTo(x, -z)));
    path.closePath();
    sh.holes.push(path);
  });
  return sh;
};
export const FlatWater: React.FC<{shape: THREE.Shape; y?: number; color?: string}> = ({shape, y = 0, color = SEA_C}) => (
  <mesh position={[0, -1.3 + y, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth: 1.4, bevelEnabled: false}]} />
    {/* matte (>= 0.5, the lead's rule): at 0.12 Trat's sea bloomed to white as the camera swung (8.7 luma a frame on [local]) */}
    <meshStandardMaterial color={color} roughness={0.62} metalness={0.05} />
  </mesh>
);

/** a person, ~1 unit tall at scale 1: legs, a body in `c`, a head; `step` swings the legs */
export const Figure: React.FC<{c: string; step?: number; hat?: string; helmet?: boolean; arm?: number; legs?: string}> = ({c, step = 0, hat, helmet, arm, legs = '#6b4a32'}) => {
  const a = Math.sin(step * Math.PI * 2) * 0.45;
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.07, 0.45, 0]} rotation-x={a * s}>
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.05, 0.045, 0.45, 5]} />
            <meshStandardMaterial color={legs} roughness={0.9} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.62, 0]} castShadow>
        <capsuleGeometry args={[0.12, 0.26, 4, 8]} />
        <meshStandardMaterial color={c} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <sphereGeometry args={[0.09, 8, 6]} />
        <meshStandardMaterial color="#8a5a3a" roughness={0.9} />
      </mesh>
      {hat && (
        <mesh position={[0, 1.0, 0]}>
          <coneGeometry args={[0.2, 0.1, 10]} />
          <meshStandardMaterial color={hat} roughness={0.8} />
        </mesh>
      )}
      {helmet && (
        // a sun helmet (the colonial troops' white topi)
        <mesh position={[0, 0.99, 0]}>
          <sphereGeometry args={[0.13, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={WHITE} roughness={0.7} />
        </mesh>
      )}
      {arm !== undefined && (
        <mesh position={[0.16, 0.8, 0]} rotation-z={-0.3 - arm}>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 5]} />
          <meshStandardMaterial color="#8a5a3a" />
        </mesh>
      )}
    </group>
  );
};
export const Parasol: React.FC<{c?: string; h?: number}> = ({c = '#e8c040', h = 1.4}) => (
  <group>
    <mesh position={[0, h / 2, 0]}>
      <cylinderGeometry args={[0.015, 0.015, h, 5]} />
      <meshStandardMaterial color="#5a3a22" />
    </mesh>
    <mesh position={[0, h - 0.02, 0]}>
      <coneGeometry args={[0.32, 0.16, 10]} />
      <meshStandardMaterial color={c} roughness={0.6} />
    </mesh>
  </group>
);

/** a plank boat, bow to +z, length L; `crew` sit along it, `paddle` swings their paddles */
export const PlankBoat: React.FC<{L?: number; c?: string; canopy?: string; crew?: number; paddle?: number; load?: string}> = ({L = 1.1, c = '#6b4325', canopy, crew = 1, paddle, load}) => {
  const W = L * 0.26;
  return (
    <group>
      <Box p={[0, 0.06, 0]} s={[W, 0.12, L * 0.62]} c={c} />
      {[1, -1].map((sd) => (
        <group key={sd}>
          <Box p={[0, 0.08, sd * L * 0.36]} s={[W * 0.62, 0.13, L * 0.1]} c={c} />
          <Box p={[0, 0.11, sd * L * 0.44]} s={[W * 0.3, 0.16, L * 0.08]} c={c} />
        </group>
      ))}
      {[-1, 1].map((sx) => (
        <Box key={sx} p={[sx * W * 0.48, 0.13, 0]} s={[0.03, 0.03, L * 0.64]} c="#c8a878" />
      ))}
      {canopy && (
        <mesh position={[0, 0.16, -L * 0.04]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[W * 0.48, W * 0.48, L * 0.36, 10, 1, true, -Math.PI / 2, Math.PI]} />
          <meshStandardMaterial color={canopy} side={THREE.DoubleSide} roughness={0.9} />
        </mesh>
      )}
      {load && (
        // fruit heaped amidships
        <mesh position={[0, 0.14, L * 0.05]} scale={[W * 0.4, 0.08, L * 0.18]}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial color={load} roughness={0.8} />
        </mesh>
      )}
      {Array.from({length: crew}, (_, i) => {
        const z = crew === 1 ? -L * 0.3 : -L * 0.32 + (i / (crew - 1)) * L * 0.6;
        return (
          <group key={i} position={[0, 0.1, z]} scale={0.28}>
            <Figure c={CLOTHES[i % 3]} />
            {paddle !== undefined && (
              <mesh position={[(i % 2 ? -1 : 1) * 0.45, 0.4, 0]} rotation-x={Math.sin(paddle * 6 + i) * 0.6} rotation-z={(i % 2 ? 1 : -1) * 0.5}>
                <cylinderGeometry args={[0.03, 0.03, 1.4, 4]} />
                <meshStandardMaterial color="#5a3a22" />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};

/** a Chinese junk, bow to +z, ~1.8 long: high stern, two masts, batten sails (`sail` 0 = struck, 1 = set) */
export const Junk: React.FC<{sail?: number; c?: string; sailC?: string}> = ({sail = 1, c = '#6a3a22', sailC = '#b8582e'}) => (
  <group>
    <Box p={[0, 0.12, 0]} s={[0.5, 0.24, 1.3]} c={c} />
    <Box p={[0, 0.2, 0.75]} s={[0.36, 0.2, 0.3]} c={c} />
    <Box p={[0, 0.3, -0.7]} s={[0.52, 0.4, 0.36]} c={c} />
    <Box p={[0, 0.52, -0.72]} s={[0.4, 0.06, 0.3]} c="#c8a040" />
    {/* the eye on the bow */}
    {[-1, 1].map((s) => (
      <Box key={s} p={[s * 0.19, 0.24, 0.82]} s={[0.02, 0.07, 0.07]} c={WHITE} />
    ))}
    {[
      [0.25, 1.5],
      [-0.25, 1.2],
    ].map(([z, h], i) => (
      <group key={i} position={[0, 0.24, z]}>
        <mesh position={[0, h / 2, 0]}>
          <cylinderGeometry args={[0.025, 0.03, h, 5]} />
          <meshStandardMaterial color="#4a3020" />
        </mesh>
        {sail > 0.02 && (
          <group position={[0, h * (1 - 0.45 * sail), 0]} scale={[1, sail, 1]}>
            <mesh position={[0, -h * 0.22, 0]} rotation-y={Math.PI / 2}>
              <planeGeometry args={[0.7, h * 0.85]} />
              <meshStandardMaterial color={sailC} side={THREE.DoubleSide} roughness={0.9} />
            </mesh>
            {[0.1, 0.3, 0.5, 0.7].map((f) => (
              <Box key={f} p={[0, -h * f + h * 0.18, 0]} s={[0.03, 0.02, 0.72]} c="#3a2a1a" />
            ))}
          </group>
        )}
      </group>
    ))}
  </group>
);

export const Flag: React.FC<{kind: 'th' | 'fr' | 'thai' | 'red'; w: number; h: number; y: number; wave?: number}> = ({kind, w, h, y, wave = 0}) => (
  <group position={[0, y, w / 2]} rotation-y={Math.PI / 2 + Math.sin(wave) * 0.15}>
    {kind === 'fr' &&
      ['#2a4aa0', '#f4f2ec', '#d02a2a'].map((c, i) => (
        <Box key={c} p={[-w / 3 + (i * w) / 3, 0, 0]} s={[w / 3, h, 0.01]} c={c} />
      ))}
    {kind === 'red' && <Box p={[0, 0, 0]} s={[w, h, 0.01]} c="#c8102e" />}
    {kind === 'th' && (
      <group>
        <Box p={[0, 0, 0]} s={[w, h, 0.01]} c="#c8102e" />
        {/* the white elephant, both faces */}
        <Box p={[0, -h * 0.02, 0]} s={[w * 0.42, h * 0.32, 0.02]} c="#f8f6f0" />
        <Box p={[w * 0.24, -h * 0.02, 0]} s={[w * 0.14, h * 0.2, 0.02]} c="#f8f6f0" />
        <Box p={[w * 0.3, -h * 0.2, 0]} s={[w * 0.05, h * 0.22, 0.02]} c="#f8f6f0" />
        {[-0.14, -0.02, 0.1].map((x) => (
          <Box key={x} p={[w * x, -h * 0.24, 0]} s={[w * 0.06, h * 0.2, 0.02]} c="#f8f6f0" />
        ))}
      </group>
    )}
    {kind === 'thai' &&
      ['#c8102e', '#f4f2ec', '#2a2a7a', '#f4f2ec', '#c8102e'].map((c, i) => (
        <Box key={i} p={[0, h / 2 - ((i === 2 ? 2 : i < 2 ? i : i + 1) + (i === 2 ? 1 : 0.5)) * (h / 6), 0]} s={[w, (i === 2 ? 2 : 1) * (h / 6), 0.01]} c={c} />
      ))}
  </group>
);

/** a longtail boat, bow to +z, ~1 long, painted hull and a roof over the passengers */
export const LongTail: React.FC<{c?: string; crew?: number; roof?: boolean; wake?: number}> = ({c = '#3a6aa0', crew = 2, roof, wake = 0}) => (
  <group>
    <Box p={[0, 0.06, 0]} s={[0.22, 0.12, 0.8]} c={c} />
    <Box p={[0, 0.12, 0.48]} s={[0.12, 0.16, 0.2]} c={c} />
    <Box p={[0, 0.06, -0.46]} s={[0.18, 0.1, 0.14]} c={c} />
    <Box p={[0, 0.14, 0]} s={[0.23, 0.02, 0.82]} c="#e8e0c8" />
    {roof && <Box p={[0, 0.36, -0.02]} s={[0.26, 0.02, 0.5]} c="#2a5a8a" />}
    {Array.from({length: crew}, (_, i) => (
      <group key={i} position={[0, 0.1, -0.34 + i * (0.6 / Math.max(1, crew - 1))]} scale={0.26}>
        <Figure c={['#f2f2f2', '#e8b030', '#3a6ab0', '#c84a4a', '#2f9a5a'][i % 5]} />
      </group>
    ))}
    {wake > 0.02 && (
      <mesh position={[0, 0.03, -0.9]} rotation-x={-Math.PI / 2} scale={[0.25 * wake, 0.6 * wake, 1]}>
        <circleGeometry args={[1, 10]} />
        <meshStandardMaterial color="#e8f4f4" transparent opacity={0.6} />
      </mesh>
    )}
  </group>
);

/** a deck on piers over the water, from a to b */
export const Deck: React.FC<{a: P; b: P; w: number; k?: number; c?: string}> = ({a, b, w, k = 1, c = '#a8916c'}) => {
  if (k < 0.02) return null;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * k;
  const r = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(2, Math.round(len / 0.6));
  return (
    <group position={[a[0], 0, a[1]]} rotation-y={r}>
      <Box p={[0, 0.3, len / 2]} s={[w, 0.06, len]} c={c} />
      {Array.from({length: n + 1}, (_, i) =>
        [-1, 1].map((s) => <Box key={`${i}${s}`} p={[s * w * 0.4, 0.1, (i / n) * len]} s={[0.05, 0.42, 0.05]} c="#5a4632" />),
      )}
    </group>
  );
};

/** a two-storey wooden shophouse on the canal (ห้องแถวไม้), ~0.55 wide, front to +z */
export const Shophouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.3, 0]} s={[0.52, 0.6, 0.5]} c={['#a8825a', '#8a6a48', '#b89470'][i % 3]} />
      <Box p={[0, 0.18, 0.26]} s={[0.4, 0.3, 0.02]} c="#4a3424" />
      <Box p={[0, 0.46, 0.26]} s={[0.3, 0.12, 0.02]} c="#e8dcc0" />
      <HipRoof w={0.6} l={0.58} h={0.24} y={0.6} color={i % 2 ? '#8a4a32' : '#7a5a42'} />
    </group>
  );


// ------------------------------------------------------------------ Samut Sakhon's own models
export const SALT = '#f4f1ea';
export const GILT = '#c8a040';
export const ROYAL_RED = '#a8282a';
/** the salt raker (ชาวนาเกลือ), ~1 unit tall at scale 1, facing +z: indigo shirt, a wide straw hat, a long-poled salt rake
 *  (คฑารุนเกลือ) whose board scrapes the ground in front of him; `rake` -1..1 pulls it back and pushes it out */
export const Raker: React.FC<{rake?: number; c?: string; step?: number; reach?: number}> = ({rake = 0, c = INDIGO, step = 0, reach = 0.95}) => {
  const lean = 0.12 + 0.08 * rake;
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.075, 0.45, s * 0.04]} rotation-x={s * (0.18 + Math.sin(step * Math.PI * 2) * 0.3)}>
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.05, 0.045, 0.45, 6]} />
            <meshStandardMaterial color="#6b4a32" roughness={0.9} />
          </mesh>
        </group>
      ))}
      <group position={[0, 0.45, 0]} rotation-x={lean}>
        <mesh position={[0, 0.18, 0]} castShadow>
          <capsuleGeometry args={[0.12, 0.26, 4, 8]} />
          <meshStandardMaterial color={c} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.48, 0.02]}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshStandardMaterial color="#8a5a3a" roughness={0.9} />
        </mesh>
        {/* the wide straw hat (งอบ) */}
        <mesh position={[0, 0.58, 0.02]}>
          <coneGeometry args={[0.26, 0.13, 14]} />
          <meshStandardMaterial color="#d8c08a" roughness={0.9} />
        </mesh>
        {/* the rake: arms on a long pole down to the board on the ground ahead */}
        <group position={[0, 0.3, 0.1]} rotation-x={-(reach + 0.22 * rake)}>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.1, -0.1, 0]} rotation-z={s * 0.35}>
              <cylinderGeometry args={[0.03, 0.03, 0.3, 5]} />
              <meshStandardMaterial color="#8a5a3a" />
            </mesh>
          ))}
          <mesh position={[0, -0.55, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 1.1, 5]} />
            <meshStandardMaterial color="#9a7a50" roughness={0.9} />
          </mesh>
          <mesh position={[0, -1.08, 0]}>
            <boxGeometry args={[0.36, 0.04, 0.1]} />
            <meshStandardMaterial color="#7a5a38" roughness={0.9} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/** a heap of salt (กองเกลือ), radius 1 and ~0.7 tall at scale 1; matte so it never glints */
export const SaltMound: React.FC<{c?: string; glow?: number; base?: boolean}> = ({c = SALT, glow = 0, base = true}) => (
  <group>
    <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
      <coneGeometry args={[1, 0.62, 18]} />
      <meshStandardMaterial color={c} roughness={0.95} emissive="#f4a878" emissiveIntensity={glow} />
    </mesh>
    {base && (
    <mesh position={[0, 0.0, 0]} scale={[1, 0.08, 1]}>
      <sphereGeometry args={[1.02, 18, 6]} />
      <meshStandardMaterial color={c} roughness={0.95} emissive="#f4a878" emissiveIntensity={glow} />
    </mesh>
    )}
  </group>
);

/** the royal barge, bow to +z, ~2.4 long at scale 1: a long gilt-and-red hull, a rising prow figure, a pavilion amidships,
 *  oarsmen in red, the steersman (พันท้าย) at the stern. `broken` 0..1 snaps the prow and drops it into the water; `paddle`
 *  swings the oars. Gilt at roughness 0.6 (the lead's rule: no glint) */
export const RoyalBarge: React.FC<{paddle?: number; broken?: number}> = ({paddle, broken = 0}) => {
  const ROWS = 8;
  return (
    <group>
      <Box p={[0, 0.06, 0]} s={[0.24, 0.12, 2.0]} c={ROYAL_RED} />
      <mesh position={[0, 0.125, 0]}>
        <boxGeometry args={[0.25, 0.02, 2.02]} />
        <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.2} />
      </mesh>
      {/* the stern rises in a gilt tail */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.1 + i * 0.07, -1.02 - i * 0.07]} rotation-x={0.5}>
          <boxGeometry args={[0.12 - i * 0.03, 0.1, 0.12]} />
          <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.2} />
        </mesh>
      ))}
      {/* the prow: a rising neck and head; when it breaks it tips forward and falls into the water */}
      <group position={[0, 0.12 - 0.3 * broken * broken, 1.0 + 0.15 * broken]} rotation-x={1.3 * broken} rotation-z={0.5 * broken}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, 0.06 + i * 0.1, 0.04 + i * 0.05]} rotation-x={-0.35}>
            <boxGeometry args={[0.14 - i * 0.02, 0.12, 0.12]} />
            <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.2} />
          </mesh>
        ))}
        <mesh position={[0, 0.46, 0.24]}>
          <coneGeometry args={[0.07, 0.18, 8]} />
          <meshStandardMaterial color={ROYAL_RED} roughness={0.7} />
        </mesh>
      </group>
      {/* the pavilion (บุษบก) amidships: red posts, a tiered gilt roof */}
      <group position={[0, 0.13, -0.15]}>
        <Box p={[0, 0.16, 0]} s={[0.2, 0.32, 0.34]} c="#8a1e22" />
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, 0.36 + i * 0.09, 0]}>
            <coneGeometry args={[0.22 - i * 0.06, 0.12, 4]} />
            <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.2} />
          </mesh>
        ))}
        <mesh position={[0, 0.66, 0]}>
          <coneGeometry args={[0.025, 0.16, 6]} />
          <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.2} />
        </mesh>
      </group>
      {/* the oarsmen in red, in two files */}
      {Array.from({length: ROWS * 2}, (_, i) => {
        const row = Math.floor(i / 2);
        const s = i % 2 ? 1 : -1;
        const z = 0.85 - row * 0.2 - (row > 3 ? 0.35 : 0);
        return (
          <group key={i} position={[s * 0.06, 0.1, z]} scale={0.22}>
            <Figure c={ROYAL_RED} legs="#8a1e22" />
            {paddle !== undefined && (
              <mesh position={[s * 0.5, 0.35, 0]} rotation-x={Math.sin(paddle * 6) * 0.7} rotation-z={-s * 0.55}>
                <cylinderGeometry args={[0.035, 0.035, 1.5, 4]} />
                <meshStandardMaterial color={GILT} roughness={0.7} />
              </mesh>
            )}
          </group>
        );
      })}
      {/* the steersman at the stern with his long steering oar */}
      <group position={[0, 0.12, -0.92]} scale={0.24}>
        <Figure c={WHITE} legs="#3a2a2a" />
        <mesh position={[0.3, 0.2, -0.8]} rotation-x={-0.9}>
          <cylinderGeometry args={[0.04, 0.04, 2.0, 4]} />
          <meshStandardMaterial color="#5a3a22" />
        </mesh>
      </group>
    </group>
  );
};

/** a salt-pan windmill (กังหันลมวิดน้ำ): a timber frame ~1.1 tall with a six-sailed wheel on a level axle, facing +z;
 *  `spin` is the wheel's angle */
export const Windmill: React.FC<{spin: number}> = ({spin}) => (
  <group>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[s * 0.12, 0.42, 0]} rotation-z={-s * 0.12}>
        <boxGeometry args={[0.04, 0.86, 0.04]} />
        <meshStandardMaterial color="#6a4a30" roughness={0.9} />
      </mesh>
    ))}
    <Box p={[0, 0.82, 0]} s={[0.3, 0.05, 0.08]} c="#6a4a30" />
    <Box p={[0, 0.84, 0.1]} s={[0.04, 0.04, 0.24]} c="#4a3420" />
    <group position={[0, 0.84, 0.22]} rotation-z={spin}>
      {Array.from({length: 6}, (_, i) => (
        <group key={i} rotation-z={(i * Math.PI) / 3}>
          <Box p={[0, 0.25, 0]} s={[0.02, 0.5, 0.02]} c="#5a4028" />
          <mesh position={[0.06, 0.3, 0.005]}>
            <planeGeometry args={[0.11, 0.38]} />
            <meshStandardMaterial color="#efe8d8" side={THREE.DoubleSide} roughness={0.95} />
          </mesh>
        </group>
      ))}
    </group>
    {/* the wooden trough it lifts the water through */}
    <Box p={[0, 0.06, 0.45]} s={[0.1, 0.06, 0.7]} c="#7a5a38" />
  </group>
);

/** the Tha Chin line's train, cars facing +z: a small tank engine (smoke 0..1) and wooden coaches */
export const Loco: React.FC<{t: number; smoke?: number}> = ({t, smoke = 1}) => (
  <group>
    <Box p={[0, 0.08, 0]} s={[0.3, 0.08, 0.86]} c="#2a2a2a" />
    <mesh position={[0, 0.25, 0.1]} rotation-x={Math.PI / 2}>
      <cylinderGeometry args={[0.13, 0.13, 0.55, 12]} />
      <meshStandardMaterial color="#1e1e22" roughness={0.6} />
    </mesh>
    <Box p={[0, 0.3, -0.3]} s={[0.3, 0.34, 0.24]} c="#3a2a24" />
    <Box p={[0, 0.49, -0.3]} s={[0.34, 0.03, 0.3]} c="#1a1a1a" />
    <mesh position={[0, 0.45, 0.32]}>
      <cylinderGeometry args={[0.04, 0.05, 0.16, 8]} />
      <meshStandardMaterial color="#1a1a1a" />
    </mesh>
    <Box p={[0, 0.1, 0.45]} s={[0.32, 0.06, 0.04]} c="#a82a2a" />
    {smoke > 0.02 &&
      [0, 1, 2, 3].map((j) => {
        const u = (t * 0.9 + j / 4) % 1;
        return (
          <mesh key={j} position={[0, 0.56 + u * 0.6, 0.32 - u * 0.5]} scale={(0.06 + u * 0.16) * smoke}>
            <sphereGeometry args={[1, 7, 5]} />
            <meshStandardMaterial color="#d8d4cc" transparent opacity={0.65 * (1 - u)} />
          </mesh>
        );
      })}
  </group>
);
export const Coach: React.FC<{c?: string}> = ({c = '#8a4a2a'}) => (
  <group>
    <Box p={[0, 0.08, 0]} s={[0.3, 0.06, 0.78]} c="#2a2a2a" />
    <Box p={[0, 0.23, 0]} s={[0.3, 0.24, 0.74]} c={c} />
    <Box p={[0, 0.25, 0]} s={[0.31, 0.06, 0.6]} c="#e8dcc0" />
    <Box p={[0, 0.37, 0]} s={[0.34, 0.04, 0.78]} c="#4a3a30" />
  </group>
);

/** a trawler (เรือประมงอวนลาก), bow to +z, ~1.4 long at scale 1: a high-bowed hull in `c`, a wheelhouse aft, a mast with
 *  its two outrigger booms; `lit` strings its work lights at dusk */
export const Trawler: React.FC<{c?: string; lit?: number; flag?: boolean}> = ({c = '#2a5a9a', lit = 0, flag}) => (
  <group>
    <Box p={[0, 0.09, 0]} s={[0.42, 0.18, 1.1]} c={c} />
    <Box p={[0, 0.14, 0.62]} s={[0.3, 0.24, 0.2]} c={c} />
    <Box p={[0, 0.19, 0.0]} s={[0.43, 0.03, 1.12]} c="#e8e4d8" />
    <Box p={[0, 0.34, -0.3]} s={[0.32, 0.28, 0.34]} c="#f2f0ea" />
    <Box p={[0, 0.49, -0.3]} s={[0.36, 0.03, 0.38]} c="#c83a2a" />
    <Box p={[0, 0.34, -0.12]} s={[0.26, 0.08, 0.01]} c="#2a3a4a" />
    <Box p={[0, 0.6, 0.18]} s={[0.03, 0.8, 0.03]} c="#3a3a3a" />
    {[-1, 1].map((s) => (
      <mesh key={s} position={[s * 0.3, 0.55, 0.18]} rotation-z={s * 1.05}>
        <boxGeometry args={[0.02, 0.62, 0.02]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>
    ))}
    {flag && <Flag kind="thai" w={0.16} h={0.1} y={0.95} wave={0} />}
    {lit > 0.02 &&
      [0.3, 0.5, 0.7, 0.9].map((y, i) => (
        <mesh key={i} position={[0, 0.2 + y * 0.8, 0.18]} scale={0.03 * (0.5 + 0.5 * lit)}>
          <sphereGeometry args={[1, 6, 5]} />
          <meshBasicMaterial color={i % 2 ? '#ffe0a0' : '#fff4d0'} toneMapped={false} />
        </mesh>
      ))}
    {lit > 0.02 && <Box p={[0, 0.34, -0.47]} s={[0.2, 0.08, 0.01]} c="#ffd890" glow />}
  </group>
);

/** an open landing shed (แพปลา / โรงคัดปลา) on posts, w x l, front to +z */
export const Shed: React.FC<{w: number; l: number; c?: string; k?: number}> = ({w, l, c = '#8a8478', k = 1}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      {[-1, 1].flatMap((sx) =>
        [-1, 0, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * w * 0.45, 0.2, sz * l * 0.45]} s={[0.04, 0.4, 0.04]} c="#5a4a3a" />),
      )}
      <HipRoof w={w} l={l} h={0.18} y={0.4} color={c} />
    </group>
  );
