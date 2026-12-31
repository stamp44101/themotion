// Chumphon's models (people, boats, flags, the deck), copied from Trat's (src/cities/trat/models.tsx) so this city owns them
// (a city touches only its own folder), and the ships, the station, the shrine and the boats of the gulf.
import React from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';
import type {P} from './places';

export const WHITE = '#f1ede2';
export const INDIGO = '#2e3a6b';
export const UNDYED = '#d8c9a6';
export const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO];
export const SEA_C = '#2f7fa6';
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
    {/* matte (the lead's checklist: water glint roughness >= 0.5): Trat's 0.42 still glinted 8.7 luma a frame on [local] */}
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


// ------------------------------------------------------------------ ร.ล.ชุมพร (a Trad-class torpedo boat, 68 x 6.5 m)
/** a matte material that can fade (the cover's giant ship fades out over 1.2 s) */
const M: React.FC<{c: string; op: number}> = ({c, op}) => (
  <meshStandardMaterial color={c} roughness={0.7} metalness={0.05} transparent={op < 0.999} opacity={op} depthWrite={op > 0.6} />
);
const Bx: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; op: number; r?: [number, number, number]}> = ({p, s, c, op, r}) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} castShadow={op > 0.6} receiveShadow>
    <boxGeometry args={s} />
    <M c={c} op={op} />
  </mesh>
);
const Cyl: React.FC<{p: [number, number, number]; r: number; h: number; c: string; op: number; rot?: [number, number, number]; seg?: number}> = ({p, r, h, c, op, rot, seg = 10}) => (
  <mesh position={p} rotation={rot ?? [0, 0, 0]} castShadow={op > 0.6}>
    <cylinderGeometry args={[r, r * 1.05, h, seg]} />
    <M c={c} op={op} />
  </mesh>
);
const GREY = '#8b9396';
const DARK = '#3c4144';
/** the torpedo boat at length L (bow to +z, waterline at y 0): a long low grey hull with a raked bow, a bridge, two
 *  raked funnels, a 76 mm gun fore and aft, the torpedo tubes amidships, a mast and the ensign; `smoke` puffs from the
 *  funnels while it steams; `op` fades the whole ship */
export const TorpedoBoat: React.FC<{L: number; t: number; op?: number; smoke?: number; ensign?: number}> = ({L, t, op = 1, smoke = 1, ensign = 1}) => {
  if (op < 0.02) return null;
  const W = 0.1;
  return (
    <group scale={L}>
      {/* the hull: the boot-topping red at the waterline, the grey sides, the bow rising to a sharp stem */}
      <Bx p={[0, 0.004, -0.02]} s={[W * 1.01, 0.012, 0.76]} c="#7a2e26" op={op} />
      <Bx p={[0, 0.03, -0.02]} s={[W, 0.045, 0.76]} c={GREY} op={op} />
      <Bx p={[0, 0.036, 0.4]} s={[W * 0.62, 0.058, 0.12]} c={GREY} op={op} />
      <Bx p={[0, 0.042, 0.48]} s={[W * 0.26, 0.066, 0.06]} c={GREY} op={op} />
      <Bx p={[0, 0.028, -0.42]} s={[W * 0.78, 0.04, 0.06]} c={GREY} op={op} />
      <Bx p={[0, 0.054, 0.02]} s={[W * 1.0, 0.004, 0.86]} c="#6c7276" op={op} />
      {/* the bridge and the forecastle deckhouse */}
      <Bx p={[0, 0.075, 0.15]} s={[W * 0.62, 0.04, 0.13]} c={GREY} op={op} />
      <Bx p={[0, 0.103, 0.17]} s={[W * 0.52, 0.022, 0.07]} c="#c9cfd1" op={op} />
      <Bx p={[0, 0.117, 0.175]} s={[W * 0.56, 0.004, 0.08]} c={DARK} op={op} />
      {/* two raked funnels with black caps */}
      {[0.03, -0.07].map((z) => (
        <group key={z} position={[0, 0.1, z]} rotation-x={-0.12}>
          <Cyl p={[0, 0, 0]} r={0.018} h={0.075} c={GREY} op={op} />
          <Cyl p={[0, 0.04, 0]} r={0.0185} h={0.01} c={DARK} op={op} />
        </group>
      ))}
      {/* the mast and its yard */}
      <Cyl p={[0, 0.135, 0.12]} r={0.0025} h={0.14} c={DARK} op={op} seg={5} />
      <Bx p={[0, 0.175, 0.12]} s={[0.05, 0.003, 0.003]} c={DARK} op={op} />
      {/* the guns: a shielded mount on the forecastle and one aft */}
      {[
        [0.3, 0],
        [-0.31, Math.PI],
      ].map(([z, ry]) => (
        <group key={z} position={[0, 0.06, z]} rotation-y={ry}>
          <Cyl p={[0, 0.008, 0]} r={0.02} h={0.016} c={GREY} op={op} />
          <Bx p={[0, 0.018, 0.012]} s={[0.026, 0.018, 0.02]} c={GREY} op={op} />
          <Bx p={[0, 0.02, 0.045]} s={[0.005, 0.005, 0.05]} c={DARK} op={op} />
        </group>
      ))}
      {/* the torpedo tubes, twin mounts each side amidships */}
      {[-1, 1].map((sx) => (
        <group key={sx} position={[sx * 0.026, 0.066, -0.17]} rotation-y={sx * 0.5}>
          {[-0.006, 0.006].map((dx) => (
            <Cyl key={dx} p={[dx, 0, 0]} r={0.0045} h={0.07} c={DARK} op={op} rot={[Math.PI / 2, 0, 0]} seg={6} />
          ))}
        </group>
      ))}
      {/* the ensign at the stern staff: the Thai flag (white, red, blue stripes) */}
      {ensign > 0.02 && (
        <group position={[0, 0.06, -0.44]}>
          <Cyl p={[0, 0.035, 0]} r={0.0018} h={0.07} c={DARK} op={op} seg={4} />
          <group position={[0, 0.055, -0.02]} rotation-y={Math.sin(t * 2.2) * 0.15}>
            {['#c8102e', '#f4f2ec', '#2a2a7a', '#2a2a7a', '#f4f2ec', '#c8102e'].map((c, i) => (
              <Bx key={i} p={[0, 0.015 - i * 0.006, 0]} s={[0.002, 0.006, 0.04]} c={c} op={op} />
            ))}
          </group>
        </group>
      )}
      {smoke > 0.02 &&
        [0, 1, 2, 3].map((j) => {
          const u = (t * 0.45 + j / 4) % 1;
          return (
            <mesh key={j} position={[0, 0.15 + u * 0.06, -0.02 - u * 0.16]} scale={(0.012 + u * 0.03) * smoke}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshStandardMaterial color="#9a9a96" transparent opacity={0.55 * (1 - u) * op} depthWrite={false} />
            </mesh>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the camp, the station, the trains
/** a camp tent (เพิง / กระโจม) at people scale */
export const Tent: React.FC<{k: number; c?: string}> = ({k, c = UNDYED}) =>
  k < 0.02 ? null : (
    <group scale={[k, k, k]}>
      <mesh position={[0, 0.32, 0]} rotation-y={Math.PI / 4} castShadow>
        <coneGeometry args={[0.5, 0.64, 4]} />
        <meshStandardMaterial color={c} roughness={0.9} />
      </mesh>
      <Box p={[0, 0.7, 0]} s={[0.02, 0.2, 0.02]} c="#4a3020" />
    </group>
  );
/** the first station: a long single-storey hall with a hip roof and a platform along the track (front to +x) */
export const Station: React.FC = () => (
  <group>
    <Box p={[0, 0.3, 0]} s={[0.7, 0.6, 2.0]} c="#e6d6b0" />
    <HipRoof w={0.95} l={2.3} h={0.42} y={0.6} color="#8a3a2a" />
    <Box p={[-0.6, 0.08, 0]} s={[0.4, 0.16, 2.8]} c="#b8ab90" />
    {[-1.0, -0.33, 0.33, 1.0].map((z) => (
      <Box key={z} p={[-0.42, 0.38, z]} s={[0.05, 0.44, 0.05]} c="#efe8d8" />
    ))}
  </group>
);
export const Loco: React.FC<{modern?: boolean; t?: number}> = ({modern, t = 0}) => (
  <group>
    <Box p={[0, 0.42, 0]} s={[0.46, 0.5, 1.1]} c={modern ? '#c8502a' : '#2a2a2a'} />
    {!modern && (
      <>
        <mesh position={[0, 0.78, 0.34]}>
          <cylinderGeometry args={[0.07, 0.09, 0.26, 8]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        {[0, 1, 2].map((j) => {
          const u = (t * 0.9 + j / 3) % 1;
          return (
            <mesh key={j} position={[0, 0.95 + u * 0.6, 0.34 - u * 0.5]} scale={0.08 + u * 0.16}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshStandardMaterial color="#b4b0a8" transparent opacity={0.6 * (1 - u)} depthWrite={false} />
            </mesh>
          );
        })}
      </>
    )}
    <Box p={[0, 0.8, -0.32]} s={[0.46, 0.28, 0.38]} c={modern ? '#e8e0d0' : '#3a2a1a'} />
  </group>
);
export const RailCar: React.FC<{modern?: boolean}> = ({modern}) => (
  <group>
    <Box p={[0, 0.42, 0]} s={[0.44, 0.48, 1.0]} c={modern ? '#e8e0d0' : '#7a3a22'} />
    <Box p={[0, 0.69, 0]} s={[0.48, 0.06, 1.04]} c={modern ? '#3a5a8a' : '#4a2a1a'} />
  </group>
);

// ------------------------------------------------------------------ boats of the gulf
/** a squid boat (เรือไดหมึก): blue hull, a white wheelhouse aft, the lamp rack over the deck lit at dusk; bow to +z */
export const SquidBoat: React.FC<{lamps?: number; c?: string}> = ({lamps = 0, c = '#2f5f9a'}) => (
  <group>
    <Box p={[0, 0.1, 0]} s={[0.36, 0.2, 1.1]} c={c} />
    <Box p={[0, 0.12, 0.6]} s={[0.22, 0.22, 0.16]} c={c} />
    <Box p={[0, 0.205, 0]} s={[0.37, 0.02, 1.12]} c="#d8d2c2" />
    <Box p={[0, 0.34, -0.32]} s={[0.3, 0.26, 0.32]} c="#efece4" />
    <Box p={[0, 0.48, -0.32]} s={[0.34, 0.03, 0.36]} c="#c8402a" />
    {[-0.3, 0.05, 0.4].map((z) => (
      <Box key={z} p={[0, 0.5, z]} s={[0.5, 0.02, 0.02]} c="#5a5a5a" />
    ))}
    {lamps > 0.02 &&
      [-0.3, 0.05, 0.4].flatMap((z) =>
        [-0.2, 0, 0.2].map((x) => (
          <mesh key={`${x}${z}`} position={[x, 0.47, z]} scale={0.045 * lamps}>
            <sphereGeometry args={[1, 6, 5]} />
            <meshBasicMaterial color="#eaffd8" toneMapped={false} />
          </mesh>
        )),
      )}
  </group>
);
/** the fast ferry to เกาะเต่า: a white catamaran with two decks and a blue stripe; bow to +z */
export const Ferry: React.FC<{wake?: number}> = ({wake = 1}) => (
  <group>
    {[-0.16, 0.16].map((x) => (
      <Box key={x} p={[x, 0.08, 0]} s={[0.12, 0.16, 1.4]} c="#f2f2ee" />
    ))}
    <Box p={[0, 0.22, -0.05]} s={[0.46, 0.14, 1.2]} c="#f2f2ee" />
    <Box p={[0, 0.25, -0.05]} s={[0.47, 0.04, 1.21]} c="#2a5aa0" />
    <Box p={[0, 0.36, -0.15]} s={[0.36, 0.12, 0.7]} c="#f2f2ee" />
    <Box p={[0, 0.37, 0.21]} s={[0.34, 0.08, 0.04]} c="#22303c" />
    {wake > 0.02 && (
      <mesh position={[0, 0.02, -1.0]} rotation-x={-Math.PI / 2} scale={[0.32 * wake, 0.8 * wake, 1]}>
        <circleGeometry args={[1, 12]} />
        <meshStandardMaterial color="#eef6f6" transparent opacity={0.6} roughness={0.9} depthWrite={false} />
      </mesh>
    )}
  </group>
);

// ------------------------------------------------------------------ หาดทรายรี: the house (2466) and ศาลเสด็จเตี่ย
/** the wooden beach house where the prince stayed: raised on posts, a hip roof, a veranda to the sea (+x) */
export const BeachHouse: React.FC = () => (
  <group>
    {[[-0.45, -0.35], [0.45, -0.35], [-0.45, 0.35], [0.45, 0.35]].map(([x, z], j) => (
      <Box key={j} p={[x, 0.2, z]} s={[0.07, 0.4, 0.07]} c="#5a3a22" />
    ))}
    <Box p={[0, 0.58, 0]} s={[1.1, 0.36, 0.85]} c="#9a7048" />
    <Box p={[0.66, 0.42, 0]} s={[0.24, 0.04, 0.85]} c="#7a5232" />
    <HipRoof w={1.3} l={1.05} h={0.42} y={0.76} color="#6a4a32" />
  </group>
);
/** ศาลเสด็จเตี่ย: a white terrace with steps to the sea, an open sala on posts with a two-tier red roof and a gold
 *  finial (matte), the prince's statue in white naval dress on a pedestal under it; lamps lit at dusk */
export const Shrine: React.FC<{night: number}> = ({night}) => (
  <group>
    <Box p={[0, 0.14, 0]} s={[2.0, 0.28, 1.7]} c="#f1ede2" />
    <Box p={[1.15, 0.07, 0]} s={[0.4, 0.14, 0.8]} c="#e4ddcc" />
    {[[-0.7, -0.55], [0.7, -0.55], [-0.7, 0.55], [0.7, 0.55]].map(([x, z], j) => (
      <Box key={j} p={[x, 0.62, z]} s={[0.09, 0.68, 0.09]} c="#f4efe2" />
    ))}
    <HipRoof w={1.75} l={1.45} h={0.36} y={0.96} color="#a8322a" />
    <HipRoof w={1.15} l={0.9} h={0.32} y={1.2} color="#b8402e" />
    <mesh position={[0, 1.62, 0]}>
      <coneGeometry args={[0.06, 0.26, 6]} />
      <meshStandardMaterial color="#c8a04a" roughness={0.6} metalness={0.2} />
    </mesh>
    {/* the statue on its pedestal */}
    <Box p={[0, 0.4, 0]} s={[0.3, 0.24, 0.3]} c="#d8cfbc" />
    <group position={[0, 0.52, 0]} rotation-y={Math.PI / 2} scale={0.48}>
      <Figure c="#f6f4ee" hat="#f6f4ee" legs="#f6f4ee" />
    </group>
    {/* the naval flags either side of the steps */}
    {[-0.6, 0.6].map((z) => (
      <group key={z} position={[1.2, 0, z]}>
        <Box p={[0, 0.6, 0]} s={[0.025, 1.2, 0.025]} c="#e8e4da" />
        <Flag kind="thai" w={0.36} h={0.24} y={1.05} />
      </group>
    ))}
    {night > 0.02 &&
      [[0.75, -0.6], [0.75, 0.6], [-0.75, -0.6], [-0.75, 0.6]].map(([x, z], j) => (
        <mesh key={j} position={[x, 0.98, z]} scale={0.05 * night}>
          <sphereGeometry args={[1, 6, 5]} />
          <meshBasicMaterial color="#ffd89a" toneMapped={false} />
        </mesh>
      ))}
  </group>
);
/** a string of firecrackers hung from a pole, popping: red paper, flashes and smoke while `k` is on */
export const Firecrackers: React.FC<{k: number; t: number; seed: number}> = ({k, t, seed}) => (
  <group>
    <Box p={[0, 0.7, 0]} s={[0.03, 1.4, 0.03]} c="#5a3a22" />
    <Box p={[0.16, 1.38, 0]} s={[0.34, 0.02, 0.02]} c="#5a3a22" />
    <Box p={[0.32, 1.0, 0]} s={[0.05, 0.75, 0.05]} c="#c8102e" />
    {k > 0.02 &&
      [0, 1, 2, 3, 4].map((j) => {
        const u = (t * 2.3 + j / 5 + seed * 0.37) % 1;
        return (
          <group key={j}>
            <mesh position={[0.32 + Math.sin(j * 2.1 + seed) * 0.1, 0.62 - u * 0.1, Math.cos(j * 1.7 + seed) * 0.1]} scale={0.05 + 0.05 * (1 - u)}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshStandardMaterial color="#ffe2a0" emissive="#ffb040" emissiveIntensity={0.8 * (1 - u)} />
            </mesh>
            <mesh position={[0.32 + (j - 2) * 0.12, 0.5 + u * 0.9, (j % 2) * 0.1]} scale={0.1 + u * 0.18}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshStandardMaterial color="#cfc6c0" transparent opacity={0.45 * (1 - u)} depthWrite={false} />
            </mesh>
          </group>
        );
      })}
  </group>
);
/** the ยุวชนทหาร monument at สะพานท่านางสังข์: a cadet with his rifle on a stepped base */
export const CadetMonument: React.FC = () => (
  <group>
    <Box p={[0, 0.12, 0]} s={[0.8, 0.24, 0.8]} c="#d8d2c4" />
    <Box p={[0, 0.4, 0]} s={[0.42, 0.32, 0.42]} c="#cfc8b8" />
    <group position={[0, 0.56, 0]} scale={0.6}>
      <Figure c="#6a6a52" hat="#6a6a52" legs="#6a6a52" />
      <Box p={[0.16, 0.7, 0]} s={[0.03, 0.8, 0.03]} c="#3a3a3a" />
    </group>
  </group>
);
