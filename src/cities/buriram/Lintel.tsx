// The Phra Narai reclining lintel (ทับหลังนารายณ์บรรทมสินธุ์) of Phanom Rung, shared by the cover (style frame A1 and the
// city's frame 0) and the callback (2531, set back over the east door). Pink sandstone, carved face toward +z: Vishnu
// reclining on the naga Ananta, whose five-headed hood rises at the left end; a lotus stem rises from his navel and carries
// Brahma; Lakshmi sits at his feet; a band of leaf scrolls runs along the top and the bottom.
// At frame 0 the left half is already carved; the carving front moves right as a carver chisels it out (chips fly at each
// blow); at CARVE_END the face is finished and the lintel is lifted onto two octagonal colonnettes, a giant east door
// standing on the land.
import React from 'react';

export const SANDSTONE = '#cf8f7c';
export const SANDSTONE_DARK = '#a8695a';
const RELIEF = '#f6d2c0';
const FACE = '#a9685a';
const ROUGH = '#b98272';

const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (x: number) => {
  const c = clamp01(x);
  return c * c * (3 - 2 * c);
};

/** the cover's timing (seconds) */
export const CARVE_START = -1; // half the face is done at frame 0
export const CARVE_END = 2.2;
export const RAISE: [number, number] = [2.25, 3.1];
/** the carving front across the face, -0.5 (left end) .. 0.5 (right end); half carved at frame 0 */
export const carveFront = (t: number) => -0.04 + 0.56 * clamp01(t / CARVE_END);
export const raiseK = (t: number) => smooth((t - RAISE[0]) / (RAISE[1] - RAISE[0]));

/** a chip burst, self-lit so it reads at noon */
export const Chips: React.FC<{u: number; seed: number; S: number; color?: string; n?: number}> = ({u, seed, S, color = '#f3c9b8', n = 9}) => {
  if (u < 0 || u > 1) return null;
  return (
    <group>
      {Array.from({length: n}, (_, i) => {
        const a = -0.3 + hash(seed * 17 + i) * 2.2;
        const sp = S * (0.4 + hash(seed * 3 + i) * 0.6);
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * sp * u * 0.6, (0.3 + hash(seed * 7 + i) * 0.8) * sp * u - 0.6 * sp * u * u, Math.abs(Math.sin(a)) * sp * u + 0.1 * S]}
            scale={S * 0.07 * (1 - u * 0.7) * (0.6 + hash(i + seed) * 0.6)}
          >
            <icosahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color={color} toneMapped={false} transparent opacity={1 - u * 0.8} />
          </mesh>
        );
      })}
    </group>
  );
};

type Part = {x: number; el: React.ReactNode};

/** the relief, each part with its x (fraction of the length) so the uncarved right side can leave it out */
const reliefParts = (L: number, H: number): Part[] => {
  const d = H * 0.14; // relief depth
  const m = <meshStandardMaterial color={RELIEF} roughness={0.85} />;
  const parts: Part[] = [];
  // the naga Ananta's body along the lower middle
  for (let i = 0; i < 12; i++) {
    const x = -0.36 + i * 0.062;
    parts.push({
      x,
      el: (
        <mesh key={`n${i}`} position={[x * L, H * (0.3 + 0.02 * Math.sin(i * 1.3)), d * 0.6]} scale={[L * 0.04, H * 0.085, d]}>
          <sphereGeometry args={[1, 10, 8]} />
          {m}
        </mesh>
      ),
    });
  }
  // the five-headed hood at the left end, fanned up
  for (let k = 0; k < 5; k++) {
    const a = (k - 2) * 0.42;
    parts.push({
      x: -0.43,
      el: (
        <group key={`h${k}`} position={[-0.43 * L, H * 0.36, d * 0.7]} rotation-z={-a}>
          <mesh position={[0, H * 0.2, 0]} scale={[L * 0.016, H * 0.2, d * 0.8]}>
            <sphereGeometry args={[1, 8, 6]} />
            {m}
          </mesh>
          <mesh position={[0, H * 0.4, d * 0.2]} scale={[L * 0.022, H * 0.06, d]}>
            <sphereGeometry args={[1, 8, 6]} />
            {m}
          </mesh>
        </group>
      ),
    });
  }
  // Vishnu reclining: legs to the right, torso, the head on his arm by the hood, a tall mitre
  parts.push({
    x: 0.12,
    el: (
      <mesh key="legs" position={[0.12 * L, H * 0.46, d * 1.1]} rotation-z={Math.PI / 2 - 0.06} scale={[1, 1, 0.6]}>
        <capsuleGeometry args={[H * 0.055, L * 0.26, 4, 10]} />
        {m}
      </mesh>
    ),
  });
  parts.push({
    x: -0.12,
    el: (
      <mesh key="torso" position={[-0.12 * L, H * 0.5, d * 1.2]} rotation-z={Math.PI / 2 + 0.12} scale={[1, 1, 0.6]}>
        <capsuleGeometry args={[H * 0.08, L * 0.16, 4, 10]} />
        {m}
      </mesh>
    ),
  });
  parts.push({
    x: -0.3,
    el: (
      <group key="head" position={[-0.31 * L, H * 0.56, d * 1.2]}>
        <mesh scale={[H * 0.09, H * 0.09, d * 0.9]}>
          <sphereGeometry args={[1, 10, 8]} />
          {m}
        </mesh>
        <mesh position={[-H * 0.06, H * 0.08, 0]} rotation-z={0.9}>
          <coneGeometry args={[H * 0.06, H * 0.2, 8]} />
          {m}
        </mesh>
      </group>
    ),
  });
  // four arms: two raised behind, one along the body, one supporting the head
  [[-0.2, 0.62, 0.7], [-0.06, 0.64, 0.5], [0.0, 0.5, 1.45], [-0.26, 0.47, -0.4]].forEach(([x, y, r], j) =>
    parts.push({
      x,
      el: (
        <mesh key={`a${j}`} position={[x * L, H * y, d * 1.3]} rotation-z={r} scale={[1, 1, 0.6]}>
          <capsuleGeometry args={[H * 0.025, H * 0.2, 3, 6]} />
          {m}
        </mesh>
      ),
    }),
  );
  // the lotus stem from the navel, the flower and Brahma on it
  parts.push({
    x: -0.08,
    el: (
      <group key="lotus">
        <mesh position={[-0.08 * L, H * 0.68, d * 1.0]} rotation-z={0.1}>
          <cylinderGeometry args={[H * 0.015, H * 0.015, H * 0.26, 6]} />
          {m}
        </mesh>
        <mesh position={[-0.095 * L, H * 0.82, d * 1.0]} scale={[H * 0.11, H * 0.04, d * 0.8]}>
          <sphereGeometry args={[1, 10, 6]} />
          {m}
        </mesh>
        {[-1, 0, 1].map((s) => (
          <mesh key={s} position={[-0.095 * L + s * H * 0.05, H * 0.9, d * 1.1]} scale={[H * 0.03, H * 0.045, d * 0.7]}>
            <sphereGeometry args={[1, 8, 6]} />
            {m}
          </mesh>
        ))}
      </group>
    ),
  });
  // Lakshmi seated at his feet
  parts.push({
    x: 0.33,
    el: (
      <group key="lakshmi" position={[0.33 * L, H * 0.45, d * 1.1]}>
        <mesh scale={[H * 0.06, H * 0.11, d * 0.8]}>
          <sphereGeometry args={[1, 8, 8]} />
          {m}
        </mesh>
        <mesh position={[0, H * 0.15, 0]} scale={[H * 0.045, H * 0.045, d * 0.8]}>
          <sphereGeometry args={[1, 8, 6]} />
          {m}
        </mesh>
      </group>
    ),
  });
  // leaf scrolls along the top and bottom bands
  for (let i = 0; i < 18; i++) {
    const x = -0.46 + i * 0.054;
    [0.9, 0.1].forEach((y, j) =>
      parts.push({
        x,
        el: (
          <mesh key={`s${i}${j}`} position={[x * L, H * y, d * 0.5]} rotation-z={0.6 * (i % 2 ? 1 : -1)} scale={[L * 0.018, H * 0.05, d * 0.6]}>
            <sphereGeometry args={[1, 6, 5]} />
            {m}
          </mesh>
        ),
      }),
    );
  }
  return parts;
};

/** the carver at legend scale: a sampot, a mallet arm swinging at `blow` (0..1 per strike) */
const Carver: React.FC<{blow: number; h: number}> = ({blow, h}) => {
  const swing = Math.sin(Math.min(1, blow * 1.4) * Math.PI) * 1.2;
  return (
    <group scale={h / 1.8}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.12, 0.42, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.07, 0.84, 6]} />
          <meshStandardMaterial color="#9c6a48" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.26, 0.4, 8]} />
        <meshStandardMaterial color="#7a2f2a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.22, 0]} castShadow>
        <capsuleGeometry args={[0.2, 0.32, 4, 8]} />
        <meshStandardMaterial color="#a8714a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.66, 0]} castShadow>
        <sphereGeometry args={[0.15, 10, 8]} />
        <meshStandardMaterial color="#8a5a3a" roughness={0.9} />
      </mesh>
      {/* the chisel hand, held to the stone (toward -z) */}
      <mesh position={[-0.2, 1.3, -0.28]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.03, 0.03, 0.42, 5]} />
        <meshStandardMaterial color="#d8d8d8" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* the mallet arm */}
      <group position={[0.24, 1.42, -0.05]} rotation-x={-0.4 - swing}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.5, 5]} />
          <meshStandardMaterial color="#a8714a" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.55, 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.1, 0.1, 0.3, 8]} />
          <meshStandardMaterial color="#6b4325" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
};

/** the colonnette: an octagonal sandstone column with rings */
const Colonnette: React.FC<{h: number; r: number}> = ({h, r}) => (
  <group>
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[r, r * 1.05, h, 8]} />
      <meshStandardMaterial color={SANDSTONE} roughness={0.9} />
    </mesh>
    {[0.12, 0.35, 0.65, 0.88].map((f) => (
      <mesh key={f} position={[0, h * f, 0]}>
        <cylinderGeometry args={[r * 1.18, r * 1.18, h * 0.04, 8]} />
        <meshStandardMaterial color={SANDSTONE_DARK} roughness={0.9} />
      </mesh>
    ))}
  </group>
);

/**
 * The lintel, L long, its bottom at y = 0 before the lift. `front` is the carving front (-0.5..0.5); `lift` 0..1 raises it
 * onto the colonnettes (`colH` tall, growing as it rises). `carver` draws the carver and the chips.
 */
export const Lintel: React.FC<{L: number; front: number; lift: number; t: number; carver?: boolean; colH?: number}> = ({
  L,
  front,
  lift,
  t,
  carver = true,
  colH,
}) => {
  const H = L * 0.27;
  const D = L * 0.1;
  const CH = colH ?? L * 0.42;
  const parts = React.useMemo(() => reliefParts(L, H), [L, H]);
  const done = front >= 0.5;
  const fx = Math.min(front, 0.5);
  // three blows a second while carving
  const blows = t * 3;
  const blow = blows - Math.floor(blows);
  const y = lift * CH;
  return (
    <group>
      {/* the colonnettes, growing under the lintel as it is lifted */}
      {lift > 0.02 &&
        [-0.4, 0.4].map((s) => (
          <group key={s} position={[s * L, 0, 0]} scale={[1, lift, 1]}>
            <Colonnette h={CH} r={L * 0.05} />
          </group>
        ))}
      <group position={[0, y, 0]}>
        {/* the block */}
        <mesh position={[0, H / 2, -D / 2]} castShadow receiveShadow>
          <boxGeometry args={[L, H, D]} />
          <meshStandardMaterial color={SANDSTONE} roughness={0.9} />
        </mesh>
        {/* the carved field, cut back and in shadow, so the relief reads at thumbnail size */}
        <mesh position={[(Math.min(fx, 0.5) - 0.5) * L * 0.5, H / 2, 0.002]}>
          <boxGeometry args={[(Math.min(fx, 0.5) + 0.5) * L * 0.97, H * 0.9, 0.01]} />
          <meshStandardMaterial color={FACE} roughness={1} />
        </mesh>
        {/* the carved relief left of the front */}
        {parts.filter((p) => p.x <= fx || done).map((p) => p.el)}
        {/* the uncarved stone right of the front: a rough proud slab with the chisel's guide lines */}
        {!done && (
          <group>
            <mesh position={[((fx + 0.5) / 2) * L, H / 2, H * 0.05]} castShadow>
              <boxGeometry args={[(0.5 - fx) * L, H * 0.96, H * 0.12]} />
              <meshStandardMaterial color={ROUGH} roughness={1} />
            </mesh>
            {[0.3, 0.5, 0.7].map((g) => (
              <mesh key={g} position={[((fx + 0.5) / 2) * L, H * g, H * 0.115]}>
                <boxGeometry args={[(0.5 - fx) * L, H * 0.008, H * 0.005]} />
                <meshStandardMaterial color="#8f5e50" roughness={1} />
              </mesh>
            ))}
          </group>
        )}
        {/* the carver at the front, chips flying at each blow */}
        {carver && !done && (
          <group position={[fx * L + H * 0.15, -y, H * 0.55]} rotation-y={Math.PI}>
            <Carver blow={blow} h={H * 1.05} />
          </group>
        )}
        {carver && !done && (
          <group position={[fx * L, H * 0.5, H * 0.1]}>
            <Chips u={blow} seed={Math.floor(blows)} S={H * 0.45} />
          </group>
        )}
      </group>
      {/* the wooden rests it was carved on, left behind as it rises */}
      {lift < 0.98 &&
        [-0.3, 0.3].map((s) => (
          <mesh key={s} position={[s * L, -H * 0.04, -D / 2]} castShadow>
            <boxGeometry args={[L * 0.06, H * 0.08, D * 1.3]} />
            <meshStandardMaterial color="#6b4325" roughness={0.9} />
          </mesh>
        ))}
    </group>
  );
};
