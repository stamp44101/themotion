// Satun's models (people, boats, flags and decks first drawn for Trat), plus the trilobite, the karst spires, คฤหาสน์กูเด็น,
// the mosque, the istana, the stilt houses and the speedboat.
import React from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';
import type {P} from './places';

export const WHITE = '#f1ede2';
export const INDIGO = '#2e3a6b';
export const UNDYED = '#d8c9a6';
export const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO];
export const SEA_C = '#2f8c98';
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
    {/* matte (roughness ≥ 0.5): a sharp sun glint blooms to white as the camera swings (Trat, 8.7 luma a frame on [local]) */}
    <meshStandardMaterial color={color} roughness={0.62} metalness={0.05} />
  </mesh>
);

/** a person, ~1 unit tall at scale 1: legs, a body in `c`, a head; `step` swings the legs */
/** `cap`: a Malay songkok (a short dark cylinder); `scarf`: a woman's tudung over the head and shoulders; `legs`: a sarong's
 *  colour on the legs */
export const Figure: React.FC<{c: string; step?: number; hat?: string; helmet?: boolean; arm?: number; legs?: string; cap?: string; scarf?: string}> = ({c, step = 0, hat, helmet, arm, legs = '#6b4a32', cap, scarf}) => {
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
      {cap && (
        <mesh position={[0, 0.99, 0]}>
          <cylinderGeometry args={[0.085, 0.09, 0.08, 10]} />
          <meshStandardMaterial color={cap} roughness={0.85} />
        </mesh>
      )}
      {scarf && (
        <group>
          <mesh position={[0, 0.93, -0.005]} scale={[1.12, 1.15, 1.12]}>
            <sphereGeometry args={[0.09, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color={scarf} roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <coneGeometry args={[0.16, 0.2, 10, 1, true]} />
            <meshStandardMaterial color={scarf} roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
        </group>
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


// ------------------------------------------------------------------ Satun

/** the cover's giant: a trilobite (~3 long at scale 1, ~2 wide, ~0.35 high), head to +z. The head shield with its two
 *  crescent eyes, ten thorax segments each with a raised axial lobe, the tail shield; legs ripple under the rim (`t`), the
 *  antennae sweep. All matte (roughness 0.9): no glint */
export const Trilobite: React.FC<{t: number; walk?: number}> = ({t, walk = 1}) => {
  const shell = <meshStandardMaterial color="#8a6a4a" flatShading roughness={0.92} />;
  const rim = <meshStandardMaterial color="#c4a27a" flatShading roughness={0.92} />;
  const axial = <meshStandardMaterial color="#5e4630" flatShading roughness={0.92} />;
  const N = 10;
  return (
    <group>
      {/* the body's underplate, so no water shows between the segments */}
      <mesh position={[0, 0.02, 0.15]} scale={[0.9, 0.08, 1.2]}>
        <sphereGeometry args={[1, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        {shell}
      </mesh>
      {/* the head shield (cephalon): a broad flat half disc, its genal spines sweeping back */}
      <mesh position={[0, 0.1, 0.62]} scale={[1.02, 0.2, 0.78]}>
        <sphereGeometry args={[1, 14, 8, 0, Math.PI, 0, Math.PI / 2]} />
        {shell}
      </mesh>
      <mesh position={[0, 0.16, 0.98]} scale={[0.3, 0.2, 0.4]}>
        <sphereGeometry args={[1, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        {axial}
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          {/* the crescent eyes */}
          <mesh position={[s * 0.46, 0.2, 0.95]} rotation-z={s * 0.4} scale={[0.08, 0.06, 0.14]}>
            <sphereGeometry args={[1, 8, 6]} />
            <meshStandardMaterial color="#3a2c20" roughness={0.9} />
          </mesh>
          {/* genal spines */}
          <mesh position={[s * 0.95, 0.06, 0.4]} rotation-x={-Math.PI / 2} rotation-z={s * 0.25}>
            <coneGeometry args={[0.07, 0.9, 6]} />
            {rim}
          </mesh>
          {/* the antennae, sweeping */}
          <group position={[s * 0.22, 0.1, 1.5]} rotation-y={s * (0.35 + 0.25 * Math.sin(t * 2.6 + s))} rotation-x={-0.15}>
            <mesh position={[0, 0, 0.45]} rotation-x={Math.PI / 2}>
              <cylinderGeometry args={[0.012, 0.03, 0.9, 5]} />
              {rim}
            </mesh>
          </group>
        </group>
      ))}
      {/* the thorax: ten segments, a raised axial lobe and two pleural lobes each, rocking a little as it walks */}
      {Array.from({length: N}, (_, i) => {
        const z = 0.55 - i * 0.12;
        const w = 0.92 - i * 0.025;
        const lift = 0.015 * Math.sin(t * 6 * walk - i * 0.7);
        return (
          <group key={i} position={[0, lift, z]}>
            <mesh position={[0, 0.08, 0]} scale={[w, 0.15, 0.085]}>
              <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
              {i % 2 ? rim : shell}
            </mesh>
            <mesh position={[0, 0.14, 0]} scale={[0.22, 0.16, 0.058]}>
              <sphereGeometry args={[1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
              {axial}
            </mesh>
          </group>
        );
      })}
      {/* the tail shield (pygidium) */}
      <mesh position={[0, 0.1, -0.72]} scale={[0.66, 0.16, 0.42]}>
        <sphereGeometry args={[1, 12, 6, Math.PI, Math.PI, 0, Math.PI / 2]} />
        {shell}
      </mesh>
      <mesh position={[0, 0.13, -0.6]} scale={[0.18, 0.14, 0.3]}>
        <sphereGeometry args={[1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        {axial}
      </mesh>
      {/* the legs: a pair under each segment, rippling front to back */}
      {Array.from({length: N + 2}, (_, i) =>
        [-1, 1].map((s) => {
          const z = 0.75 - i * 0.12;
          const ph = Math.sin(t * 7 * walk - i * 0.8 + (s > 0 ? Math.PI : 0));
          return (
            <mesh key={`${i}${s}`} position={[s * (0.78 - i * 0.02), 0.02, z + ph * 0.05]} rotation-z={s * (1.1 + 0.25 * ph)}>
              <cylinderGeometry args={[0.02, 0.012, 0.28, 4]} />
              {rim}
            </mesh>
          );
        }),
      )}
    </group>
  );
};

/** the same trilobite pressed into a slab of grey limestone (the fossil in the rock, the payoff), ~1 x 0.7, face to +z */
export const FossilSlab: React.FC = () => (
  <group>
    <Box p={[0, 0.35, 0]} s={[1.1, 0.7, 0.18]} c="#b9b2a2" />
    <group position={[0, 0.36, 0.1]} rotation-x={Math.PI / 2} scale={0.2}>
      <mesh position={[0, 0.06, 0.95]} scale={[1.0, 0.2, 0.62]}>
        <sphereGeometry args={[1, 12, 6, -Math.PI / 2, Math.PI, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#6e6658" roughness={0.95} flatShading />
      </mesh>
      {Array.from({length: 10}, (_, i) => (
        <mesh key={i} position={[0, 0.05, 0.55 - i * 0.12]} scale={[0.9 - i * 0.025, 0.14, 0.05]}>
          <sphereGeometry args={[1, 10, 4, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={i % 2 ? '#7a7264' : '#625a4e'} roughness={0.95} flatShading />
        </mesh>
      ))}
      <mesh position={[0, 0.05, -0.72]} scale={[0.66, 0.14, 0.42]}>
        <sphereGeometry args={[1, 10, 4, Math.PI / 2, Math.PI, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#6e6658" roughness={0.95} flatShading />
      </mesh>
    </group>
  </group>
);

/** a karst tower of the Andaman limestone: sheer grey-cream walls streaked darker, undercut at the waterline, scrub on top;
 *  `r` its radius, `h` its height, `seed` varies the shape. Matte throughout */
const ROCK = ['#c9c0ae', '#b8ae9a', '#d4cbb8', '#a89e8a'];
export const Karst: React.FC<{r: number; h: number; seed: number}> = ({r, h, seed}) => {
  const tiers = 4;
  return (
    <group>
      {/* the notch the sea cuts at the foot */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[r * 0.82, r * 0.7, 0.24, 9]} />
        <meshStandardMaterial color="#6f6a5e" roughness={0.95} flatShading />
      </mesh>
      {Array.from({length: tiers}, (_, i) => {
        const y0 = 0.24 + (i * (h - 0.24)) / tiers;
        const th = (h - 0.24) / tiers;
        const rb = r * (1 - i * 0.1) * (0.95 + 0.1 * hash(seed + i));
        const rt = r * (1 - (i + 1) * 0.1) * (0.95 + 0.1 * hash(seed + i + 7));
        return (
          <mesh key={i} position={[(hash(seed * 3 + i) - 0.5) * r * 0.12, y0 + th / 2, (hash(seed * 5 + i) - 0.5) * r * 0.12]} rotation-y={hash(seed + i * 11) * 3}>
            <cylinderGeometry args={[rt, rb, th, 8]} />
            <meshStandardMaterial color={ROCK[(seed + i) % 4]} roughness={0.95} flatShading />
          </mesh>
        );
      })}
      {/* the scrub on the crown and on ledges */}
      <mesh position={[0, h + r * 0.08, 0]} scale={[r * 0.72, r * 0.32, r * 0.72]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#3f6e34" roughness={0.95} flatShading />
      </mesh>
      {[0, 1, 2].map((j) => {
        const a = hash(seed * 13 + j) * Math.PI * 2;
        const y = h * (0.35 + 0.2 * j);
        const rr = r * (0.92 - 0.1 * j);
        return (
          <mesh key={j} position={[Math.cos(a) * rr, y, Math.sin(a) * rr]} scale={[r * 0.3, r * 0.14, r * 0.3]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#4d7a3c" roughness={0.95} flatShading />
          </mesh>
        );
      })}
    </group>
  );
};
/** a cluster of thin spires (ปราสาทหินพันยอด, "the castle of a thousand peaks"): n needles round a base */
export const Spires: React.FC<{r: number; h: number; n: number; seed: number}> = ({r, h, n, seed}) => (
  <group>
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2 + hash(seed + i) * 0.8;
      const d = r * (0.2 + 0.7 * hash(seed * 7 + i));
      const hh = h * (0.55 + 0.45 * hash(seed * 3 + i));
      const rr = r * (0.16 + 0.1 * hash(seed + i * 5));
      return (
        <mesh key={i} position={[Math.cos(a) * d, hh / 2, Math.sin(a) * d]} rotation-y={a}>
          <coneGeometry args={[rr, hh, 6]} />
          <meshStandardMaterial color={ROCK[(seed + i) % 4]} roughness={0.95} flatShading />
        </mesh>
      );
    })}
  </group>
);

/** คฤหาสน์กูเด็น: a two-storey colonial mansion (cream walls, arched upper windows with green shutters, a columned porch in
 *  the middle, a red hip roof), ~1.3 wide, front to +z. `k` 0..1 raises it from the ground (the build), with bamboo scaffold
 *  while it goes up */
export const KuDen: React.FC<{k: number; t: number}> = ({k, t}) => {
  if (k < 0.02) return null;
  const W = 1.3;
  const D = 0.75;
  const walls = '#efe6cf';
  const scaff = k > 0.04 && k < 0.97;
  return (
    <group>
      <group scale={[1, Math.max(0.02, k), 1]}>
        <Box p={[0, 0.04, 0]} s={[W + 0.1, 0.08, D + 0.1]} c="#cfc4ae" />
        <Box p={[0, 0.26, 0]} s={[W, 0.36, D]} c={walls} />
        <Box p={[0, 0.45, 0]} s={[W + 0.04, 0.03, D + 0.04]} c="#d8ccb0" />
        <Box p={[0, 0.64, 0]} s={[W, 0.36, D]} c={walls} />
        {/* the porch: columns below, a balcony room above */}
        <Box p={[0, 0.45, D / 2 + 0.16]} s={[0.42, 0.05, 0.34]} c="#d8ccb0" />
        {[-0.18, 0.18].map((x) => (
          <Box key={x} p={[x, 0.24, D / 2 + 0.3]} s={[0.04, 0.4, 0.04]} c="#f6f0e0" />
        ))}
        <Box p={[0, 0.64, D / 2 + 0.16]} s={[0.4, 0.34, 0.3]} c={walls} />
        {/* windows: shuttered, arched above */}
        {[-0.5, -0.3, 0.3, 0.5].map((x) => (
          <group key={x}>
            <Box p={[x, 0.25, D / 2 + 0.005]} s={[0.1, 0.18, 0.01]} c="#3e6a52" />
            <Box p={[x, 0.63, D / 2 + 0.005]} s={[0.1, 0.2, 0.01]} c="#3e6a52" />
            <mesh position={[x, 0.73, D / 2 + 0.006]}>
              <circleGeometry args={[0.05, 10, 0, Math.PI]} />
              <meshStandardMaterial color="#3e6a52" roughness={0.85} />
            </mesh>
          </group>
        ))}
        <Box p={[0, 0.64, D / 2 + 0.315]} s={[0.12, 0.2, 0.01]} c="#3e6a52" />
        <HipRoof w={W + 0.14} l={D + 0.16} h={0.36} y={0.82} color="#a8482e" />
        <group position={[0, 0, D / 2 + 0.16]}>
          <HipRoof w={0.5} l={0.4} h={0.2} y={0.81} color="#a8482e" />
        </group>
      </group>
      {scaff && (
        // bamboo scaffold round the walls while they go up
        <group>
          {[-0.75, -0.25, 0.25, 0.75].flatMap((x) =>
            [-0.48, 0.48].map((z) => <Box key={`${x}${z}`} p={[x, 0.55 * k + 0.1, z]} s={[0.025, 1.1 * k + 0.2, 0.025]} c="#b8a070" />),
          )}
          {[0.3, 0.6].map((y) => (
            <Box key={y} p={[0, y * k + 0.05, 0.48]} s={[1.55, 0.02, 0.02]} c="#b8a070" />
          ))}
        </group>
      )}
      {void t}
    </group>
  );
};

/** มัสยิดกลางสตูล: a white prayer hall under one great dome, a tall minaret at its side, drawn with care; matte (the dome is
 *  not gilt), front to +z. `k` 0..1 raises it */
export const Mosque: React.FC<{k: number}> = ({k}) => {
  if (k < 0.02) return null;
  return (
    <group scale={[1, Math.max(0.02, k), 1]}>
      <Box p={[0, 0.05, 0]} s={[1.5, 0.1, 1.3]} c="#d8d2c4" />
      <Box p={[0, 0.32, 0]} s={[1.1, 0.46, 1.0]} c="#f2efe8" />
      {/* the arcade along the front */}
      {[-0.4, -0.2, 0, 0.2, 0.4].map((x) => (
        <group key={x}>
          <Box p={[x, 0.24, 0.505]} s={[0.1, 0.24, 0.01]} c="#3a5a6a" />
          <mesh position={[x, 0.36, 0.506]}>
            <circleGeometry args={[0.05, 10, 0, Math.PI]} />
            <meshStandardMaterial color="#3a5a6a" roughness={0.85} />
          </mesh>
        </group>
      ))}
      <Box p={[0, 0.58, 0]} s={[0.7, 0.08, 0.7]} c="#e6e0d2" />
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.32, 0.34, 0.12, 16]} />
        <meshStandardMaterial color="#ece8dc" roughness={0.8} />
      </mesh>
      {/* the dome: slightly pointed, a soft dull gold, matte */}
      <mesh position={[0, 0.68, 0]} scale={[1, 1.2, 1]}>
        <sphereGeometry args={[0.33, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#c9a45a" roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, 1.13, 0]}>
        <cylinderGeometry args={[0.008, 0.012, 0.14, 5]} />
        <meshStandardMaterial color="#b8964a" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.22, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.035, 0.008, 5, 10, Math.PI * 1.4]} />
        <meshStandardMaterial color="#b8964a" roughness={0.6} />
      </mesh>
      {/* the minaret */}
      <group position={[0.68, 0, -0.42]}>
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 1.6, 10]} />
          <meshStandardMaterial color="#f2efe8" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.3, 0]}>
          <cylinderGeometry args={[0.12, 0.1, 0.06, 12]} />
          <meshStandardMaterial color="#e2dccc" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.66, 0]}>
          <coneGeometry args={[0.08, 0.22, 10]} />
          <meshStandardMaterial color="#c9a45a" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
};

/** a Malay house on stilts (rumah panggung): plank walls, a steep thatched gable roof; the raja's istana is the same, larger,
 *  with a yellow-ended ridge. Front to +z */
export const StiltHouse: React.FC<{k: number; big?: boolean; i?: number}> = ({k, big, i = 0}) => {
  if (k < 0.02) return null;
  const s = big ? 1.7 : 1;
  const wall = ['#9a7650', '#8a6a46', '#a8845c'][i % 3];
  return (
    <group scale={[s, s * Math.max(0.02, k), s]}>
      {[-0.18, 0.18].flatMap((x) => [-0.14, 0.14].map((z) => <Box key={`${x}${z}`} p={[x, 0.09, z]} s={[0.035, 0.18, 0.035]} c="#5a4430" />))}
      <Box p={[0, 0.19, 0]} s={[0.46, 0.03, 0.36]} c="#7a5a3a" />
      <Box p={[0, 0.3, 0]} s={[0.4, 0.2, 0.3]} c={wall} />
      {/* the gable roof: two sloping planes */}
      {[-1, 1].map((sd) => (
        <mesh key={sd} position={[0, 0.48, sd * 0.1]} rotation-x={sd * 0.85}>
          <boxGeometry args={[0.5, 0.02, 0.3]} />
          <meshStandardMaterial color={big ? '#6a4a2a' : '#8a7448'} roughness={0.95} />
        </mesh>
      ))}
      {big && <Box p={[0, 0.6, 0]} s={[0.54, 0.03, 0.03]} c="#d8b040" />}
      <Box p={[0, 0.3, 0.155]} s={[0.1, 0.14, 0.01]} c="#3a2a1a" />
    </group>
  );
};

/** a speedboat to the islands, bow to +z, ~1.2 long: white hull, a blue stripe, a canopy over the passengers, its wake */
export const Speedboat: React.FC<{wake?: number}> = ({wake = 1}) => (
  <group>
    <Box p={[0, 0.08, 0]} s={[0.36, 0.16, 0.9]} c="#f2f2ee" />
    <mesh position={[0, 0.08, 0.55]} rotation-x={Math.PI / 2}>
      <coneGeometry args={[0.18, 0.3, 4]} />
      <meshStandardMaterial color="#f2f2ee" roughness={0.7} />
    </mesh>
    <Box p={[0, 0.12, 0]} s={[0.37, 0.03, 0.92]} c="#2a64a8" />
    <Box p={[0, 0.32, -0.08]} s={[0.34, 0.02, 0.5]} c="#2a64a8" />
    {[-0.14, 0.14].flatMap((x) => [-0.3, 0.14].map((z) => <Box key={`${x}${z}`} p={[x, 0.25, z]} s={[0.015, 0.14, 0.015]} c="#d8d8d8" />))}
    {[0, 1, 2, 3].map((j) => (
      <group key={j} position={[j % 2 ? 0.08 : -0.08, 0.14, -0.2 + Math.floor(j / 2) * 0.24]} scale={0.22}>
        <Figure c={['#e8b030', '#3a6ab0', '#c84a4a', '#f2f2f2'][j]} />
      </group>
    ))}
    {wake > 0.02 && (
      <mesh position={[0, 0.02, -1.0]} rotation-x={-Math.PI / 2} scale={[0.3 * wake, 0.9 * wake, 1]}>
        <circleGeometry args={[1, 12]} />
        <meshStandardMaterial color="#e8f4f4" transparent opacity={0.55} roughness={0.9} />
      </mesh>
    )}
  </group>
);

/** a small park office on stilts with a green sign board */
export const ParkHut: React.FC = () => (
  <group>
    <StiltHouse k={1} i={1} />
    <group position={[0.4, 0, 0.3]}>
      <Box p={[0, 0.15, 0]} s={[0.025, 0.3, 0.025]} c="#4a3a2a" />
      <Box p={[0, 0.32, 0]} s={[0.3, 0.14, 0.02]} c="#2e6a3e" />
    </group>
  </group>
);

/** a two-storey shophouse (ห้องแถว), front to +z, scaled up by k */
export const Shophouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.3, 0]} s={[0.52, 0.6, 0.5]} c={['#e8dcc0', '#d8c098', '#c8d0c0'][i % 3]} />
      <Box p={[0, 0.18, 0.26]} s={[0.4, 0.3, 0.02]} c="#4a3424" />
      <Box p={[0, 0.46, 0.26]} s={[0.3, 0.12, 0.02]} c="#6a8aa8" />
      <HipRoof w={0.6} l={0.58} h={0.22} y={0.6} color={i % 2 ? '#a8523a' : '#8a5a42'} />
    </group>
  );
