// Krabi's models. The cover: a กระบี่, the ancient Thai sword of the province's name and seal, at legend scale: its slightly
// curved single-edged blade, a gilt crossguard (matte: roughness >= 0.5), a grip bound in red cord and a bulb pommel. At frame
// 0 it is half out of the earth and villagers on two ropes haul it up (the shape changes as the blade comes out). The two swords
// crossed as on the seal are the payoff's callback.
import React from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';

export const WHITE = '#f1ede2';
export const INDIGO = '#2e3a6b';
export const UNDYED = '#d8c9a6';
export const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO];
const STEEL = '#aeb4b8';
const STEEL_D = '#7e868c';
const GILT = '#b8913a';
const CORD = '#7a2a22';

export const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number; e?: string; ei?: number}> = ({p, s, c, r = 0, e, ei = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} emissive={e ?? '#000000'} emissiveIntensity={ei} />
  </mesh>
);

// ------------------------------------------------------------------ the sword
const BLADE_N = 12;
/** a กระบี่, point down at y = 0, L long (blade ~0.74 of it). `shine` lifts the blade's edge a little (never glossy). */
export const Sword: React.FC<{L: number; glow?: number; cut?: number}> = ({L, glow = 0, cut = -1e9}) => {
  const blade = L * 0.74;
  const w0 = L * 0.05;
  const th = L * 0.012;
  return (
    <group>
      {Array.from({length: BLADE_N}, (_, i) => {
        // from the point (i = 0) up to the guard; the curve bends the blade's back toward -x, the width swells from the point
        const u0 = i / BLADE_N;
        const u1 = (i + 1) / BLADE_N;
        const um = (u0 + u1) / 2;
        const w = w0 * (0.25 + 0.75 * Math.min(1, um / 0.25)) * (1 - 0.12 * um);
        const bend = (u: number) => -L * 0.035 * Math.sin(u * Math.PI);
        // nothing below `cut` (the ground) is drawn: the tile is only 1.4 deep, a buried blade would hang out under it
        const y1 = blade * u1;
        const y0 = Math.max(blade * u0, cut);
        if (y1 - y0 < 0.01) return null;
        const ang = Math.atan2(bend(u1) - bend(u0), y1 - y0);
        return (
          <group key={i} position={[(bend(u0) + bend(u1)) / 2, (y0 + y1) / 2, 0]} rotation-z={-ang}>
            {/* the blade's flat and its pale edge */}
            <mesh castShadow>
              <boxGeometry args={[w, (y1 - y0) * 1.02, th]} />
              <meshStandardMaterial color={i % 2 ? STEEL : '#b4babe'} roughness={0.5} metalness={0.45} emissive="#fff2d0" emissiveIntensity={glow * 0.25} />
            </mesh>
            <mesh position={[w * 0.5, 0, 0]}>
              <boxGeometry args={[w * 0.12, (y1 - y0) * 1.02, th * 0.6]} />
              <meshStandardMaterial color="#d6dade" roughness={0.5} metalness={0.4} />
            </mesh>
            {/* the fuller groove */}
            <mesh position={[-w * 0.15, 0, th * 0.52]}>
              <boxGeometry args={[w * 0.12, (y1 - y0) * 1.02, th * 0.1]} />
              <meshStandardMaterial color={STEEL_D} roughness={0.7} />
            </mesh>
          </group>
        );
      })}
      {/* the point's last taper */}
      {cut < -L * 0.03 && <mesh position={[0, -L * 0.015, 0]} rotation-z={Math.PI}>
        <coneGeometry args={[w0 * 0.18, L * 0.04, 4]} />
        <meshStandardMaterial color={STEEL} roughness={0.5} metalness={0.45} />
      </mesh>}
      {/* the gilt collar and the crossguard */}
      {cut < blade + L * 0.25 && <group position={[0, blade, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[w0 * 0.7, w0 * 0.75, L * 0.03, 10]} />
          <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.35} emissive="#ffcf7a" emissiveIntensity={glow * 0.3} />
        </mesh>
        <mesh position={[0, L * 0.022, 0]} castShadow>
          <boxGeometry args={[L * 0.2, L * 0.018, L * 0.035]} />
          <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.35} emissive="#ffcf7a" emissiveIntensity={glow * 0.3} />
        </mesh>
        {[-1, 1].map((s) => (
          // the guard's upturned ends
          <mesh key={s} position={[s * L * 0.1, L * 0.04, 0]} rotation-z={-s * 0.5} castShadow>
            <coneGeometry args={[L * 0.016, L * 0.05, 6]} />
            <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.35} />
          </mesh>
        ))}
        {/* the grip bound in red cord, the bands of the binding */}
        <mesh position={[0, L * 0.115, 0]} castShadow>
          <cylinderGeometry args={[L * 0.019, L * 0.022, L * 0.16, 10]} />
          <meshStandardMaterial color={CORD} roughness={0.9} />
        </mesh>
        {Array.from({length: 5}, (_, j) => (
          <mesh key={j} position={[0, L * (0.05 + j * 0.032), 0]}>
            <torusGeometry args={[L * 0.021, L * 0.004, 6, 12]} />
            <meshStandardMaterial color="#5a1a14" roughness={0.9} />
          </mesh>
        ))}
        {/* the bulb pommel */}
        <mesh position={[0, L * 0.215, 0]} castShadow>
          <sphereGeometry args={[L * 0.03, 12, 10]} />
          <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.35} emissive="#ffcf7a" emissiveIntensity={glow * 0.3} />
        </mesh>
        <mesh position={[0, L * 0.25, 0]}>
          <coneGeometry args={[L * 0.012, L * 0.03, 8]} />
          <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.35} />
        </mesh>
      </group>}
    </group>
  );
};

/** the earth mound the giant comes out of, with clods thrown up while it rises */
export const Mound: React.FC<{R: number; t: number; rising: number}> = ({R, t, rising}) => (
  <group>
    <mesh position={[0, -R * 0.08, 0]} scale={[R, R * 0.32, R * 0.8]} castShadow receiveShadow>
      <sphereGeometry args={[1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#8a6440" roughness={1} />
    </mesh>
    {Array.from({length: 12}, (_, i) => {
      const ph = (t * 0.9 + i / 12) % 1;
      const a = i * 2.4;
      const r = R * (0.3 + ph * 0.9);
      const y = R * 0.9 * Math.sin(ph * Math.PI) * rising;
      return rising < 0.02 ? null : (
        <mesh key={i} position={[Math.cos(a) * r, y, Math.sin(a) * r * 0.8]} rotation={[a, a * 2, 0]} scale={R * 0.07 * (1 - ph * 0.5)}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={i % 3 ? '#7a5634' : '#5f7a3a'} roughness={1} />
        </mesh>
      );
    })}
  </group>
);

/** a rope from a to b (world positions), sagging a little */
export const Rope: React.FC<{a: [number, number, number]; b: [number, number, number]; r: number}> = ({a, b, r}) => {
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(...a),
    new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[2] - a[2]) * 0.06, (a[2] + b[2]) / 2),
    new THREE.Vector3(...b),
  );
  return (
    <mesh>
      <tubeGeometry args={[curve, 16, r, 5, false]} />
      <meshStandardMaterial color="#c8a868" roughness={0.95} />
    </mesh>
  );
};

// ------------------------------------------------------------------ people
/** a person, ~1 unit tall at scale 1: legs, a body in `c`, a head; `step` swings the legs; `lean` tips the body back */
export const Figure: React.FC<{c: string; step?: number; hat?: string; arm?: number; load?: boolean; pail?: boolean; lean?: number; hold?: boolean}> = ({
  c,
  step = 0,
  hat,
  arm,
  load,
  pail,
  lean = 0,
  hold,
}) => {
  const a = Math.sin(step * Math.PI * 2) * 0.45;
  return (
    <group rotation-x={-lean}>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.07, 0.45, 0]} rotation-x={a * s}>
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.05, 0.045, 0.45, 5]} />
            <meshStandardMaterial color="#6b4a32" roughness={0.9} />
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
      {arm !== undefined && (
        // a hoe or a tapping knife swung by the right arm
        <group position={[0.16, 0.8, 0]} rotation-x={-0.4 - arm}>
          <mesh position={[0, 0, 0.2]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.025, 0.025, 0.5, 5]} />
            <meshStandardMaterial color="#6b4a2a" />
          </mesh>
          <mesh position={[0, -0.06, 0.44]}>
            <boxGeometry args={[0.12, 0.14, 0.03]} />
            <meshStandardMaterial color="#5a5a5e" roughness={0.6} />
          </mesh>
        </group>
      )}
      {hold && (
        // both arms forward, holding a rope or a sword
        <mesh position={[0, 0.72, 0.18]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.03, 0.03, 0.34, 5]} />
          <meshStandardMaterial color="#8a5a3a" />
        </mesh>
      )}
      {load && (
        // the shoulder pole (คาน) and two baskets
        <group position={[0, 0.86, 0]}>
          <mesh rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.015, 0.015, 0.7, 4]} />
            <meshStandardMaterial color="#8a6a40" />
          </mesh>
          {[-0.32, 0.32].map((x) => (
            <mesh key={x} position={[x, -0.2, 0]}>
              <cylinderGeometry args={[0.1, 0.08, 0.14, 8]} />
              <meshStandardMaterial color="#a88a5a" roughness={0.9} />
            </mesh>
          ))}
        </group>
      )}
      {pail && (
        <mesh position={[-0.18, 0.4, 0.05]}>
          <cylinderGeometry args={[0.07, 0.06, 0.12, 8]} />
          <meshStandardMaterial color="#c8c4b8" roughness={0.8} />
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
      <coneGeometry args={[0.3, 0.15, 10]} />
      <meshStandardMaterial color={c} roughness={0.6} />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ boats, decks, houses
/** a plank boat, bow to +z, length L, at the river's scale */
export const PlankBoat: React.FC<{L?: number; c?: string; canopy?: string; crew?: number; step?: number}> = ({L = 1.1, c = '#6b4325', canopy, crew = 1, step = 0}) => {
  const W = L * 0.3;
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
      {Array.from({length: crew}, (_, i) => (
        // the crew sit in the hull, spread evenly from stern to bow (never past the ends, where they would stand in the water)
        <group key={i} position={[0, 0.1, crew > 1 ? -L * 0.3 + (i * L * 0.6) / (crew - 1) : 0]} scale={0.3}>
          <Figure c={CLOTHES[i % 3]} />
          {i === 0 && (
            <mesh position={[0.4, 0.6, 0]} rotation-z={-0.4 + Math.sin(step * 4) * 0.15}>
              <cylinderGeometry args={[0.03, 0.03, 2.6, 4]} />
              <meshStandardMaterial color="#5a3a22" />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
};
/** a small coastal steamer (เรือกลไฟ), bow to +z, ~1.6 units: hull, deckhouse, funnel and its smoke */
export const Steamer: React.FC<{t: number}> = ({t}) => (
  <group>
    <Box p={[0, 0.12, 0]} s={[0.42, 0.24, 1.3]} c="#2a2a2e" />
    <mesh position={[0, 0.12, 0.72]} rotation-y={Math.PI / 4}>
      <boxGeometry args={[0.3, 0.24, 0.3]} />
      <meshStandardMaterial color="#2a2a2e" roughness={0.8} />
    </mesh>
    <Box p={[0, 0.25, 0]} s={[0.44, 0.03, 1.34]} c="#a8916c" />
    <Box p={[0, 0.38, -0.15]} s={[0.32, 0.24, 0.56]} c={WHITE} />
    <Box p={[0, 0.52, -0.15]} s={[0.36, 0.03, 0.62]} c="#6b4325" />
    <mesh position={[0, 0.72, 0.05]}>
      <cylinderGeometry args={[0.06, 0.07, 0.42, 10]} />
      <meshStandardMaterial color="#b8402a" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.56, 0.5]}>
      <cylinderGeometry args={[0.015, 0.015, 0.7, 4]} />
      <meshStandardMaterial color="#4a3020" />
    </mesh>
    {Array.from({length: 5}, (_, i) => {
      const ph = (t * 0.6 + i / 5) % 1;
      return (
        <mesh key={i} position={[0, 0.95 + ph * 0.8, 0.05 - ph * 0.6]} scale={0.08 + ph * 0.14}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial color="#d8d4cc" transparent opacity={0.7 * (1 - ph)} roughness={1} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);
/** a deck on piers over the water, from a to b */
export const Deck: React.FC<{a: [number, number]; b: [number, number]; w: number; k?: number; c?: string; lit?: number}> = ({a, b, w, k = 1, c = '#a8916c', lit = 0}) => {
  if (k < 0.02) return null;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * k;
  const r = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(2, Math.round(len / 0.6));
  return (
    <group position={[a[0], 0, a[1]]} rotation-y={r}>
      <Box p={[0, 0.34, len / 2]} s={[w, 0.06, len]} c={c} />
      {Array.from({length: n + 1}, (_, i) =>
        [-1, 1].map((s) => <Box key={`${i}${s}`} p={[s * w * 0.4, 0.1, (i / n) * len]} s={[0.05, 0.5, 0.05]} c="#5a4632" />),
      )}
      {lit > 0.02 &&
        Array.from({length: n}, (_, i) => (
          <mesh key={i} position={[w * 0.45, 0.55, ((i + 0.5) / n) * len]}>
            <sphereGeometry args={[0.04, 6, 4]} />
            <meshBasicMaterial color="#ffd890" toneMapped={false} transparent opacity={lit} />
          </mesh>
        ))}
    </group>
  );
};
/** a stilt house (บ้านยกพื้น), ~0.6 units, raised on posts */
export const StiltHouse: React.FC<{k: number; i: number; roof?: string}> = ({k, i, roof}) =>
  k < 0.02 ? null : (
    <group scale={k}>
      {[[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]].map(([x, z], j) => (
        <Box key={j} p={[x, 0.17, z]} s={[0.04, 0.34, 0.04]} c="#5a4632" />
      ))}
      <Box p={[0, 0.36, 0]} s={[0.56, 0.04, 0.44]} c="#a8916c" />
      <Box p={[0, 0.5, 0]} s={[0.46, 0.24, 0.36]} c={i % 3 === 0 ? '#c8b088' : i % 3 === 1 ? '#d8d0c0' : '#9ab0b8'} />
      <HipRoof w={0.56} l={0.46} h={0.24} y={0.62} color={roof ?? (i % 2 ? '#8a4a32' : '#4a6a8a')} />
    </group>
  );
/** a governor's hall: a raised timber hall on a plinth, its hip roof, a flag */
export const Hall: React.FC<{k: number; w?: number; roof?: string; flag?: boolean}> = ({k, w = 1.7, roof = '#8a3a2a', flag = true}) =>
  k < 0.02 ? null : (
    <group scale={k}>
      <Box p={[0, 0.12, 0]} s={[w, 0.24, w * 0.62]} c="#cfc4ae" />
      {Array.from({length: 6}, (_, i) => (
        <Box key={i} p={[-w * 0.4 + i * w * 0.16, 0.55, w * 0.24]} s={[0.06, 0.62, 0.06]} c="#6b4325" />
      ))}
      <Box p={[0, 0.55, -0.08]} s={[w * 0.84, 0.62, w * 0.42]} c="#a87a4a" />
      <HipRoof w={w * 1.05} l={w * 0.68} h={0.66} y={0.86} color={roof} />
      {flag && (
        <group>
          <Box p={[0, 0.9, w * 0.62]} s={[0.03, 1.8, 0.03]} c="#4a3020" />
          <Box p={[0.2, 1.6, w * 0.62]} s={[0.4, 0.26, 0.02]} c="#c8102e" />
        </group>
      )}
    </group>
  );

// ------------------------------------------------------------------ rubber
/** a rubber tree: a straight pale trunk and a light, open crown (~1 unit at k = 1); `cut` shows the tapping scar and cup */
export const RubberTree: React.FC<{k: number; seed: number}> = ({k, seed}) =>
  k < 0.02 ? null : (
    <group scale={k}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.04, 0.055, 0.8, 6]} />
        <meshStandardMaterial color="#9a9282" roughness={0.9} />
      </mesh>
      <mesh position={[0.05, 0.28, 0.0]} rotation-z={0.5}>
        <boxGeometry args={[0.02, 0.14, 0.09]} />
        <meshStandardMaterial color="#e8e4da" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.98, 0]} scale={[0.34, 0.3, 0.34]} rotation-y={seed}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={seed % 2 ? '#4f8a3c' : '#5c9440'} roughness={0.9} flatShading />
      </mesh>
    </group>
  );
/** a bamboo drying rack with rubber sheets hung over its rails */
export const Rack: React.FC<{k: number; sheets: number}> = ({k, sheets}) =>
  k < 0.02 ? null : (
    <group scale={k}>
      {[-0.8, 0, 0.8].map((x) =>
        [-0.25, 0.25].map((z) => <Box key={`${x}${z}`} p={[x, 0.3, z]} s={[0.04, 0.6, 0.04]} c="#a08a5a" />),
      )}
      {[-0.25, 0.25].map((z) => (
        <Box key={z} p={[0, 0.6, z]} s={[1.7, 0.03, 0.03]} c="#a08a5a" />
      ))}
      {sheets > 0.02 &&
        Array.from({length: 7}, (_, i) =>
          [-0.25, 0.25].map((z) => (
            <mesh key={`${i}${z}`} position={[-0.72 + i * 0.24, 0.6 - 0.16 * sheets, z]} scale={[1, sheets, 1]}>
              <boxGeometry args={[0.18, 0.32, 0.015]} />
              <meshStandardMaterial color={i % 2 ? '#d8c69a' : '#c8b07a'} roughness={0.9} />
            </mesh>
          )),
        )}
    </group>
  );

// ------------------------------------------------------------------ the riverfront
/** the black crab sculpture: one big mud crab raising its claws with small ones round it, on a plinth (~0.5 units, as
 *  a landmark is drawn up to read) */
export const Crab: React.FC<{k: number; lit?: number}> = ({k, lit = 0}) => {
  if (k < 0.02) return null;
  const Body: React.FC<{s: number}> = ({s}) => (
    <group scale={s}>
      <mesh position={[0, 0.16, 0]} scale={[0.34, 0.12, 0.26]} castShadow>
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial color="#1e2226" roughness={0.6} metalness={0.2} />
      </mesh>
      {[-1, 1].map((sd) => (
        <group key={sd}>
          {/* the claws, raised */}
          <mesh position={[sd * 0.3, 0.32, 0.18]} rotation-z={sd * -0.6} scale={[0.09, 0.16, 0.08]} castShadow>
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color="#22262a" roughness={0.6} metalness={0.2} />
          </mesh>
          <mesh position={[sd * 0.38, 0.47, 0.2]} rotation-z={sd * -0.3} scale={[0.07, 0.1, 0.06]}>
            <sphereGeometry args={[1, 8, 6]} />
            <meshStandardMaterial color="#2a2e32" roughness={0.6} />
          </mesh>
          {/* three legs a side */}
          {[0, 1, 2].map((j) => (
            <mesh key={j} position={[sd * 0.36, 0.1, -0.12 + j * 0.1]} rotation-z={sd * 0.9}>
              <cylinderGeometry args={[0.018, 0.014, 0.24, 5]} />
              <meshStandardMaterial color="#1e2226" roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
  return (
    <group scale={k}>
      <Box p={[0, 0.06, 0]} s={[1.3, 0.12, 0.9]} c="#c8c0b0" />
      <group position={[0, 0.12, 0]}>
        <Body s={1.2} />
      </group>
      {[[-0.45, 0.25], [0.45, 0.28], [-0.35, -0.3], [0.4, -0.28]].map(([x, z], i) => (
        <group key={i} position={[x, 0.12, z]} rotation-y={i * 1.3}>
          <Body s={0.42} />
        </group>
      ))}
      {lit > 0.02 && (
        <mesh position={[0, 0.13, 0.5]}>
          <boxGeometry args={[1.0, 0.02, 0.02]} />
          <meshBasicMaterial color="#ffd890" toneMapped={false} transparent opacity={lit} />
        </mesh>
      )}
    </group>
  );
};
/** a market stall: an awning on four posts, a lamp that lights at dusk */
export const Stall: React.FC<{i: number; lit: number}> = ({i, lit}) => (
  <group>
    {[[-0.22, -0.16], [0.22, -0.16], [-0.22, 0.16], [0.22, 0.16]].map(([x, z], j) => (
      <Box key={j} p={[x, 0.22, z]} s={[0.025, 0.44, 0.025]} c="#6a6a6a" />
    ))}
    <Box p={[0, 0.2, 0]} s={[0.46, 0.04, 0.32]} c="#b89a6a" />
    <Box p={[0, 0.46, 0]} s={[0.54, 0.03, 0.4]} c={['#c84a4a', '#3a6aa0', '#e8b030', '#2f9a5a', WHITE][i % 5]} />
    {lit > 0.02 && (
      <mesh position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.04, 6, 4]} />
        <meshBasicMaterial color="#ffd890" toneMapped={false} transparent opacity={lit} />
      </mesh>
    )}
  </group>
);
