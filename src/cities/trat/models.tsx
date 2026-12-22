// Trat's models, shared by Landmarks.tsx and styleframes.tsx: people, boats, junks, warships, the giant elephant.
import React from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';
import type {P} from './places';

export const WHITE = '#f1ede2';
export const INDIGO = '#2e3a6b';
export const UNDYED = '#d8c9a6';
export const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO];
export const SEA_C = '#2e8a9a';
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
    {/* rough enough that the sun glint spreads wide and dim: at 0.12 it bloomed to white as the camera swung off the battle (34.9 s, 8.7 luma a frame on [local]) */}
    <meshStandardMaterial color={color} roughness={0.42} metalness={0.1} />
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

/** a steam launch, bow to +z, ~1.1 long: white hull, an awning, a funnel; `smoke` 0..1 */
export const Launch: React.FC<{t: number; smoke?: number; flag?: 'fr' | 'th'}> = ({t, smoke = 1, flag}) => (
  <group>
    <Box p={[0, 0.07, 0]} s={[0.3, 0.14, 1.0]} c="#e8e4da" />
    <Box p={[0, 0.07, 0.56]} s={[0.16, 0.12, 0.14]} c="#e8e4da" />
    <Box p={[0, 0.24, -0.15]} s={[0.26, 0.2, 0.45]} c="#c8b898" />
    <Box p={[0, 0.36, -0.15]} s={[0.32, 0.03, 0.55]} c="#7a2a22" />
    <mesh position={[0, 0.42, 0.12]}>
      <cylinderGeometry args={[0.04, 0.05, 0.36, 8]} />
      <meshStandardMaterial color="#2a2a2a" />
    </mesh>
    {smoke > 0.02 &&
      [0, 1, 2].map((j) => {
        const u = (t * 0.8 + j / 3) % 1;
        return (
          <mesh key={j} position={[0, 0.62 + u * 0.5, 0.12 - u * 0.5]} scale={(0.06 + u * 0.12) * smoke}>
            <sphereGeometry args={[1, 6, 5]} />
            <meshStandardMaterial color="#9a9a9a" transparent opacity={0.7 * (1 - u)} />
          </mesh>
        );
      })}
    {flag && (
      <group position={[0, 0.3, -0.5]}>
        <Box p={[0, 0.2, 0]} s={[0.015, 0.4, 0.015]} c="#4a3020" />
        <Flag kind={flag} w={0.2} h={0.13} y={0.34} />
      </group>
    )}
  </group>
);

/** a flag hanging off a pole at height y: the Siamese white-elephant flag (ธงช้างเผือก, red with a white elephant) or the
 *  French tricolour; it flies toward +z */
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

/** a steel warship, bow to +z, length L: grey hull, a bridge, funnels, turrets fore and aft; smoke from the funnels */
export const Warship: React.FC<{L: number; side: 'th' | 'fr'; t: number; big?: boolean}> = ({L, side, t, big}) => {
  const grey = side === 'th' ? '#7f8a8c' : '#5f666c';
  const W = L * 0.16;
  return (
    <group>
      <Box p={[0, 0.08, 0]} s={[W, 0.16, L * 0.8]} c={grey} />
      <Box p={[0, 0.08, L * 0.44]} s={[W * 0.6, 0.14, L * 0.12]} c={grey} />
      <Box p={[0, 0.06, -L * 0.43]} s={[W * 0.8, 0.12, L * 0.1]} c={grey} />
      <Box p={[0, 0.17, 0]} s={[W * 1.02, 0.02, L * 0.82]} c="#a0907a" />
      <Box p={[0, 0.3, L * 0.08]} s={[W * 0.6, 0.24, L * 0.2]} c={grey} />
      <Box p={[0, 0.48, L * 0.12]} s={[W * 0.45, 0.12, L * 0.08]} c="#cfd4d6" />
      {(big ? [-0.06, -0.16] : [-0.08]).map((z, i) => (
        <mesh key={i} position={[0, 0.42, L * z]}>
          <cylinderGeometry args={[W * 0.16, W * 0.18, 0.44, 8]} />
          <meshStandardMaterial color="#3a3a3a" />
        </mesh>
      ))}
      {[L * 0.28, -L * 0.3].map((z, i) => (
        <group key={i} position={[0, 0.24, z]} rotation-y={i ? Math.PI : 0}>
          <mesh>
            <cylinderGeometry args={[W * 0.32, W * 0.36, 0.12, 10]} />
            <meshStandardMaterial color={grey} />
          </mesh>
          <Box p={[0, 0.03, W * 0.6]} s={[0.04, 0.04, W * 0.9]} c="#3a3a3a" />
        </group>
      ))}
      <mesh position={[0, 0.7, -L * 0.02]}>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 4]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>
      <group position={[0, 0.2, -L * 0.42]}>
        <Box p={[0, 0.2, 0]} s={[0.015, 0.4, 0.015]} c="#3a3a3a" />
        <Flag kind={side === 'fr' ? 'fr' : 'thai'} w={0.26} h={0.17} y={0.34} wave={t * 3} />
      </group>
      {[0, 1, 2, 3].map((j) => {
        const u = (t * 0.5 + j / 4) % 1;
        return (
          <mesh key={j} position={[0, 0.7 + u * 0.8, -L * 0.08 - u * 1.4]} scale={0.1 + u * 0.3}>
            <sphereGeometry args={[1, 6, 5]} />
            <meshStandardMaterial color={side === 'th' ? '#8a8a8a' : '#6a6a6a'} transparent opacity={0.65 * (1 - u)} />
          </mesh>
        );
      })}
    </group>
  );
};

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

/** the governor's hall (a raised wooden hall with a wide hip roof), front to +z */
export const Hall: React.FC = () => (
  <group>
    <Box p={[0, 0.1, 0]} s={[1.8, 0.2, 1.1]} c="#cfc4ae" />
    {Array.from({length: 6}, (_, i) => (
      <Box key={i} p={[-0.75 + i * 0.3, 0.5, 0.42]} s={[0.06, 0.6, 0.06]} c="#e8e2d2" />
    ))}
    <Box p={[0, 0.5, -0.1]} s={[1.6, 0.6, 0.75]} c="#e8dcc0" />
    <HipRoof w={2.0} l={1.25} h={0.62} y={0.8} color="#8a3a2a" />
  </group>
);

/** the giant elephant of the cover: the engine's low-poly elephant redrawn with a trunk in segments that lifts (`trunk`
 *  0..1) and a mahout's cloth on its back; ~2.6 units long at scale 1, faces +z */
export const GiantElephant: React.FC<{step: number; trunk: number; spray: number; t: number}> = ({step, trunk, spray, t}) => {
  const m = <meshStandardMaterial color="#8a8580" flatShading roughness={0.95} />;
  const segs = 6;
  // the trunk curls from hanging (0) to raised forward and up (1)
  const bend = 0.12 + trunk * 0.42;
  return (
    <group>
      <mesh position={[0, 1.35, 0]} scale={[0.8, 0.78, 1.25]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        {m}
      </mesh>
      <mesh position={[0, 1.7, 1.2]} scale={[0.58, 0.6, 0.52]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        {m}
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.55, 1.7, 1.05]} rotation-y={s * (0.5 + 0.1 * Math.sin(t * 2))} scale={[0.07, 0.62, 0.48]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          {m}
        </mesh>
      ))}
      {/* tusks */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.2, 1.3, 1.55]} rotation-x={1.1}>
          <coneGeometry args={[0.05, 0.45, 6]} />
          <meshStandardMaterial color="#f2ead8" />
        </mesh>
      ))}
      {/* the trunk: segments, each turned a little more */}
      <group position={[0, 1.45, 1.6]}>
        {(() => {
          let g: React.ReactNode = null;
          for (let i = segs - 1; i >= 0; i--) {
            const r = 0.16 - i * 0.017;
            g = (
              <group rotation-x={i === 0 ? Math.PI - 0.3 + 0.1 : 0} key={i}>
                <group rotation-x={-bend * (i === 0 ? 0.6 : 1)}>
                  <mesh position={[0, 0.11, 0]}>
                    <cylinderGeometry args={[r * 0.9, r, 0.24, 7]} />
                    {m}
                  </mesh>
                  <group position={[0, 0.22, 0]}>{g}</group>
                </group>
              </group>
            );
          }
          return g;
        })()}
      </group>
      {[
        [0.42, 0.7],
        [-0.42, 0.7],
        [0.42, -0.7],
        [-0.42, -0.7],
      ].map(([lx, lz], j) => (
        <mesh key={j} position={[lx, 0.45, lz]} rotation-x={step * 0.3 * (j % 3 === 0 ? 1 : -1)} castShadow>
          <cylinderGeometry args={[0.2, 0.18, 0.9, 6]} />
          {m}
        </mesh>
      ))}
      <mesh position={[0, 1.35, -1.25]} rotation-x={0.4}>
        <cylinderGeometry args={[0.03, 0.02, 0.6, 4]} />
        {m}
      </mesh>
      {/* a red cloth with a gold edge on its back */}
      <Box p={[0, 2.12, 0.1]} s={[1.1, 0.06, 1.0]} c="#b8322a" />
      <Box p={[0, 2.1, 0.1]} s={[1.16, 0.04, 1.06]} c="#d9a43a" />
      {spray > 0.02 &&
        // the spray from the raised trunk
        Array.from({length: 7}, (_, j) => {
          const u = (t * 1.4 + j / 7) % 1;
          return (
            <mesh key={j} position={[Math.sin(j * 2.1) * 0.3 * u, 2.9 + u * 0.9 - u * u * 1.2, 2.5 + u * 0.9]} scale={(0.08 + u * 0.18) * spray}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshStandardMaterial color="#e8f6fa" transparent opacity={0.8 * (1 - u)} />
            </mesh>
          );
        })}
    </group>
  );
};
