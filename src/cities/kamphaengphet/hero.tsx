// The Kamphaeng Phet hero pieces, shared by the style frames (src/styleframes/kamphaengphet.tsx) and the city (Landmarks.tsx).
// A: ช้างศิลาแลง. A giant elephant built from laterite blocks (the town's stone: its walls, its forts and the forest temples
// are laterite; Wat Chang Rop's base is ringed by elephants). At frame 0 the legs and the lower body are laid, block on block;
// the rest of the blocks arc up from a pile and drop into place, course by course, until the stepped block elephant stands
// (2.0 s). Then the blocks close into a smooth stucco elephant (the Wat Chang Rop elephants are stucco over laterite) with a
// gold neck band and a red cloth, which lifts its trunk, flaps its ears and raises a foreleg.
// B: กล้วยไข่. A giant banana plant whose bunch is hung hand by hand; the green bunch ripens to yellow and one banana peels.
import React from 'react';
import * as THREE from 'three';

export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/** a puff that bursts out and fades, self-lit so it reads at noon (dust, chips) */
export const Puff: React.FC<{u: number; seed: number; S: number; color: string; n?: number; up?: number}> = ({u, seed, S, color, n = 10, up = 0.5}) => {
  if (u < 0 || u > 1) return null;
  return (
    <group>
      {Array.from({length: n}, (_, i) => {
        const a = hash(seed * 17 + i) * Math.PI * 2;
        const sp = S * (0.3 + hash(seed * 3 + i) * 0.5);
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * sp * u, (up + hash(seed * 7 + i) * 0.5) * sp * u, Math.sin(a) * sp * u]}
            scale={S * 0.08 * (1 - u) * (0.6 + hash(i + seed) * 0.6)}
          >
            <icosahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color={color} toneMapped={false} transparent opacity={1 - u} />
          </mesh>
        );
      })}
    </group>
  );
};

/** the cover's making, seconds from frame 0 */
export const ELE = {
  /** share of the blocks laid (half at frame 0, all by 2.0 s) */
  laid: (t: number) => 0.5 + 0.5 * smooth(t / 2.0),
  /** blocks close into the smooth stucco elephant */
  alive: (t: number) => smooth((t - 2.0) / 0.55),
  /** the trunk lifts */
  trunk: (t: number) => smooth((t - 2.25) / 0.6),
  /** a foreleg rises and falls (a step) */
  step: (t: number) => Math.max(0, Math.sin(clamp01((t - 2.4) / 0.9) * Math.PI)),
};

export const LATERITE = '#a85a34';
export const LATERITE_DK = '#7f3f24';
export const STUCCO = '#ddcfb4';

// ------------------------------------------------------------------ the elephant's shape (length 1, head toward +x)
type V3 = [number, number, number];
const inEll = (p: V3, c: V3, r: V3) => ((p[0] - c[0]) / r[0]) ** 2 + ((p[1] - c[1]) / r[1]) ** 2 + ((p[2] - c[2]) / r[2]) ** 2 <= 1;
const LEGS: [number, number][] = [
  [0.22, 0.11],
  [0.22, -0.11],
  [-0.22, 0.11],
  [-0.22, -0.11],
];
const inside = (p: V3) => {
  if (inEll(p, [0, 0.52, 0], [0.37, 0.24, 0.2])) return true; // body
  if (inEll(p, [0.38, 0.64, 0], [0.15, 0.16, 0.14])) return true; // head
  if (inEll(p, [0.3, 0.64, 0.15], [0.09, 0.15, 0.04]) || inEll(p, [0.3, 0.64, -0.15], [0.09, 0.15, 0.04])) return true; // ears
  for (const [lx, lz] of LEGS) if (Math.hypot(p[0] - lx, p[2] - lz) < 0.075 && p[1] >= 0 && p[1] < 0.42) return true;
  // the trunk hanging down from the face
  if (p[0] > 0.44 && p[0] < 0.6 && Math.abs(p[2]) < 0.05) {
    const cx = 0.5 + (0.6 - p[1]) * 0.12;
    if (Math.abs(p[0] - cx) < 0.05 && p[1] > 0.1 && p[1] < 0.62) return true;
  }
  return false;
};

/** the laterite blocks, laid course by course from the ground up */
export const BLOCK = 0.036;
export const BLOCKS: {p: V3; c: number}[] = (() => {
  const out: {p: V3; c: number}[] = [];
  for (let y = BLOCK / 2; y < 0.82; y += BLOCK)
    for (let x = -0.46; x < 0.66; x += BLOCK)
      for (let z = -0.22; z < 0.22; z += BLOCK) {
        const p: V3 = [x, y, z];
        if (inside(p)) out.push({p, c: 0});
      }
  // a little jitter in the order inside a course so it is laid like masonry, not scanned
  out.forEach((b, i) => (b.c = b.p[1] + hash(i) * BLOCK * 0.9));
  out.sort((a, b) => a.c - b.c);
  return out;
})();

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _v = new THREE.Vector3();
const _e = new THREE.Euler();
const _col = new THREE.Color();

/** the blocks, laid up to `laid` (0-1), each flying in from the pile in front (+z) over its last stretch; `shrink` (0-1)
 *  closes them into the smooth body */
const Blocks: React.FC<{L: number; laid: number; shrink: number; pile: V3}> = ({L, laid, shrink, pile}) => {
  const ref = React.useRef<THREE.InstancedMesh>(null);
  const N = BLOCKS.length;
  const FLY = 0.07;
  React.useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    for (let i = 0; i < N; i++) {
      const r = i / N;
      const b = BLOCKS[i];
      const u = (laid - (r - FLY)) / FLY;
      let x = b.p[0] * L;
      let y = b.p[1] * L;
      let z = b.p[2] * L;
      let s = BLOCK * L * 0.94 * (1 - shrink);
      if (u <= 0) s = 0;
      else if (u < 1) {
        // the arc from the pile to its place
        const k = smooth(u);
        x = lerp(pile[0], x, k);
        z = lerp(pile[2], z, k);
        y = lerp(pile[1], y, k) + Math.sin(u * Math.PI) * L * 0.35;
      }
      _e.set(u < 1 ? u * 4 : 0, hash(i) * 0.12 - 0.06, u < 1 ? u * 3 : 0);
      _q.setFromEuler(_e);
      _s.set(s, s * 0.82, s);
      _v.set(x, y, z);
      _m.compose(_v, _q, _s);
      m.setMatrixAt(i, _m);
      const h = hash(i * 3 + 1);
      _col.set(h < 0.3 ? LATERITE_DK : h < 0.75 ? LATERITE : '#b8693e');
      m.setColorAt(i, _col);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} castShadow receiveShadow frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.95} />
    </instancedMesh>
  );
};

/** the smooth elephant (stucco over laterite) at length L; `k` (0-1) grows it out of the blocks; `trunk` lifts the trunk;
 *  `step` raises the near foreleg; `t` drives the ears */
export const SmoothElephant: React.FC<{L: number; k: number; trunk: number; step: number; t: number; color?: string; dress?: boolean}> = ({
  L,
  k,
  trunk,
  step,
  t,
  color = STUCCO,
  dress = true,
}) => {
  if (k < 0.02) return null;
  const s = lerp(0.9, 1, k);
  const flap = Math.sin(t * 3.2) * 0.25 * k;
  const segs = 9;
  // the trunk: a chain bending from hanging (down, curling in) to raised (up, curling back)
  let px = 0.5;
  let py = 0.62;
  const trunkPts: [number, number, number][] = [];
  for (let i = 0; i < segs; i++) {
    const u = i / (segs - 1);
    const down = -Math.PI / 2 + 0.15 + u * 0.35;
    const up = 0.9 + u * 1.5;
    const a = lerp(down, up, trunk);
    const len = 0.055;
    px += Math.cos(a) * len;
    py += Math.sin(a) * len;
    trunkPts.push([px, py, 0.05 - u * 0.025]);
  }
  const mat = <meshStandardMaterial color={color} roughness={0.8} />;
  return (
    <group scale={[L * s, L * s, L * s]}>
      <mesh position={[0, 0.52, 0]} scale={[0.37, 0.24, 0.2]} castShadow receiveShadow>
        <sphereGeometry args={[1, 24, 16]} />
        {mat}
      </mesh>
      <mesh position={[0.38, 0.64, 0]} scale={[0.15, 0.16, 0.14]} castShadow>
        <sphereGeometry args={[1, 20, 14]} />
        {mat}
      </mesh>
      {/* ears */}
      {[-1, 1].map((sd) => (
        <group key={sd} position={[0.31, 0.66, sd * 0.12]} rotation-y={sd * (0.25 + flap)}>
          <mesh position={[-0.03, -0.02, sd * 0.04]} scale={[0.1, 0.16, 0.025]} castShadow>
            <sphereGeometry args={[1, 16, 10]} />
            {mat}
          </mesh>
        </group>
      ))}
      {/* the eyes */}
      {[-1, 1].map((sd) => (
        <mesh key={`e${sd}`} position={[0.47, 0.7, sd * 0.085]} scale={0.014}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial color="#2a1a10" roughness={0.4} />
        </mesh>
      ))}
      {/* legs: the near foreleg (+z, front) lifts and bends */}
      {LEGS.map(([lx, lz], i) => {
        const lift = i === 0 ? step : 0;
        return (
          <group key={i} position={[lx, 0.42 + lift * 0.06, lz]} rotation-z={lift * 0.7}>
            <mesh position={[0, -0.21, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.078, 0.068, 0.42, 14]} />
              {mat}
            </mesh>
            <mesh position={[0, -0.415, 0]}>
              <cylinderGeometry args={[0.082, 0.082, 0.02, 14]} />
              <meshStandardMaterial color="#cfc3aa" roughness={0.9} />
            </mesh>
          </group>
        );
      })}
      {/* trunk */}
      {trunkPts.map(([x, y, z], i) => (
        <mesh key={`t${i}`} position={[x, y, z * 0]} scale={0.05 - i * 0.0035} castShadow>
          <sphereGeometry args={[1, 12, 8]} />
          {mat}
        </mesh>
      ))}
      {/* tusks */}
      {[-1, 1].map((sd) => (
        <mesh key={`k${sd}`} position={[0.5, 0.53, sd * 0.06]} rotation-z={-1.1 + trunk * 0.3} castShadow>
          <coneGeometry args={[0.018, 0.16, 8]} />
          <meshStandardMaterial color="#f7f1df" roughness={0.4} />
        </mesh>
      ))}
      {/* tail */}
      <mesh position={[-0.37, 0.48, 0]} rotation-z={-0.25 + Math.sin(t * 2.4) * 0.2 * k} castShadow>
        <cylinderGeometry args={[0.008, 0.014, 0.24, 6]} />
        {mat}
      </mesh>
      {dress && (
        <group>
          {/* the red cloth over the back and down both flanks, with a gold border, and a gold neck band */}
          <mesh position={[0.0, 0.765, 0]} scale={[0.27, 0.02, 0.2]} castShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#a8262a" roughness={0.7} />
          </mesh>
          {[-1, 1].map((sd) => (
            <group key={sd}>
              <mesh position={[0.0, 0.69, sd * 0.165]} rotation-x={sd * 0.85} scale={[0.27, 0.02, 0.17]} castShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="#a8262a" roughness={0.7} />
              </mesh>
              <mesh position={[0.0, 0.625, sd * 0.222]} rotation-x={sd * 1.1} scale={[0.28, 0.024, 0.03]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="#e0ac2a" metalness={0.5} roughness={0.35} />
              </mesh>
            </group>
          ))}
          <mesh position={[0.27, 0.6, 0]} rotation-z={0.5} scale={[1, 1, 1.25]}>
            <torusGeometry args={[0.135, 0.016, 8, 24]} />
            <meshStandardMaterial color="#e0ac2a" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** the pile of laterite blocks the stones fly from (cut blocks, stacked) */
const Pile: React.FC<{L: number; at: V3; k: number}> = ({L, at, k}) =>
  k < 0.02 ? null : (
    <group position={at} scale={[1, k, 1]}>
      {Array.from({length: 14}, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const r = (i % 3) * 0.022 * L;
        const s = BLOCK * L * 0.94;
        return (
          <mesh key={i} position={[Math.cos(a) * r, s * 0.4 + Math.floor(i / 7) * s * 0.82, Math.sin(a) * r]} rotation-y={hash(i) * 2} castShadow>
            <boxGeometry args={[s, s * 0.82, s]} />
            <meshStandardMaterial color={i % 2 ? LATERITE : LATERITE_DK} roughness={0.95} />
          </mesh>
        );
      })}
    </group>
  );

/** the cover elephant: blocks laid to `laid`, then the smooth one; length L, head toward +x, standing on y = 0 */
export const LateriteElephant: React.FC<{L: number; t: number; laid: number; alive: number; trunk: number; step: number}> = ({L, t, laid, alive, trunk, step}) => {
  const pile: V3 = [0.1 * L, 0, 0.55 * L];
  const shrink = smooth((alive - 0.3) / 0.7);
  return (
    <group>
      {shrink < 0.99 && <Blocks L={L} laid={laid} shrink={shrink} pile={pile} />}
      <SmoothElephant L={L} k={smooth(alive / 0.8)} trunk={trunk} step={step} t={t} />
      <Pile L={L} at={pile} k={1 - smooth((laid - 0.9) / 0.1)} />
      {laid < 0.995 && (
        <group position={[pile[0], L * 0.02, pile[2]]}>
          <Puff u={(t * 3) % 1} seed={Math.floor(t * 3)} S={L * 0.12} color="#e0a274" n={9} up={0.6} />
        </group>
      )}
      {alive > 0.05 && alive < 0.98 && (
        <group position={[0, L * 0.4, 0]}>
          <Puff u={alive} seed={7} S={L * 0.5} color="#f0e2c8" n={16} up={0.3} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ B: กล้วยไข่, a giant banana plant
const BANANA_G = '#6f9a2a';
const BANANA_Y = '#f2c532';
/** the plant at height H: a trunk, broad leaves, the bunch (`hands` 0-1 hung), ripening 0-1, one banana peeling 0-1 */
export const BananaPlant: React.FC<{H: number; t: number; hands: number; ripe: number; peel: number}> = ({H, t, hands, ripe, peel}) => {
  const fruit = '#' + new THREE.Color(BANANA_G).lerp(new THREE.Color(BANANA_Y), clamp01(ripe)).getHexString();
  const HANDS = 8;
  return (
    <group>
      <mesh position={[0, H * 0.3, 0]} castShadow>
        <cylinderGeometry args={[H * 0.05, H * 0.07, H * 0.6, 14]} />
        <meshStandardMaterial color="#7a8a3a" roughness={0.9} />
      </mesh>
      {Array.from({length: 7}, (_, i) => {
        const a = (i / 7) * Math.PI * 2 + 0.3;
        const sway = Math.sin(t * 1.6 + i) * 0.06;
        return (
          <group key={i} position={[0, H * 0.6, 0]} rotation-y={a}>
            <group rotation-z={-0.5 - (i % 2) * 0.35 + sway}>
              <mesh position={[H * 0.3, 0, 0]} scale={[H * 0.32, H * 0.008, H * 0.09]} castShadow>
                <sphereGeometry args={[1, 16, 6]} />
                <meshStandardMaterial color={i % 2 ? '#3f8a2a' : '#4f9a32'} roughness={0.8} side={2} />
              </mesh>
            </group>
          </group>
        );
      })}
      {/* the stalk arching down, the bunch along it */}
      <group position={[H * 0.14, H * 0.6, H * 0.12]} rotation-z={-0.4} scale={2.2}>
        <mesh position={[H * 0.0, -H * 0.15, 0]}>
          <cylinderGeometry args={[H * 0.012, H * 0.014, H * 0.32, 8]} />
          <meshStandardMaterial color="#6f7a2a" roughness={0.9} />
        </mesh>
        {Array.from({length: HANDS}, (_, h) => {
          const k = smooth((hands * HANDS - h) / 1);
          if (k < 0.02) return null;
          const y = -H * 0.02 - h * H * 0.035;
          return (
            <group key={h} position={[0, y, 0]} rotation-y={h * 0.8} scale={k}>
              {Array.from({length: 9}, (_, f) => {
                const a = (f / 9) * Math.PI * 1.4 - 0.7;
                const peeling = h === 0 && f === 4 ? peel : 0;
                return (
                  <group key={f} rotation-y={a}>
                    <group position={[H * 0.03, 0, 0]} rotation-z={0.9}>
                      <mesh position={[0, H * 0.04, 0]} scale={[H * 0.016, H * 0.045, H * 0.016]} castShadow>
                        <sphereGeometry args={[1, 10, 8]} />
                        <meshStandardMaterial color={peeling > 0.3 ? '#f6eccc' : fruit} roughness={0.6} />
                      </mesh>
                      {peeling > 0.05 &&
                        [0, 1, 2].map((p) => (
                          <group key={p} position={[0, H * 0.06, 0]} rotation-y={(p / 3) * Math.PI * 2}>
                            <mesh position={[H * 0.01 * peeling, -H * 0.02 * peeling, 0]} rotation-z={peeling * 2.2} scale={[H * 0.008, H * 0.03, H * 0.012]}>
                              <sphereGeometry args={[1, 8, 6]} />
                              <meshStandardMaterial color={BANANA_Y} roughness={0.6} side={2} />
                            </mesh>
                          </group>
                        ))}
                    </group>
                  </group>
                );
              })}
            </group>
          );
        })}
        {/* the purple flower at the end */}
        <mesh position={[0, -H * 0.33, 0]} scale={[H * 0.03, H * 0.05, H * 0.03]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#7a2a4a" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
};
