// The cover (style frame A, the pick): วัดป่ามหาเจดีย์แก้ว (วัดล้านขวด) of ขุนหาญ at legend scale on the whole tile. At frame 0
// the white hall stands on its base with the lower rows of bottle bottoms (green and brown) set in its walls and one roof
// tier on; giant monks and villagers press the next bottles in from crates; the bottle front climbs the walls, the next roof
// tiers drop on, and the bottle chedi beside the hall rises ring by ring. Done by ~2 s, the glass catches the sun (the
// shape changes: a bare white hall becomes the glittering bottle temple). Shared by the clip's cover, the payoff beat (the
// temple at its site, being clad in 2527) and src/styleframes/sisaket.tsx. Drawn in the temple's own frame at S = 1 (the
// hall's length), +x along the hall, +z its front.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {prism} from '../../engine/parts';

export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
export const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const GREEN = '#2f8f4a';
export const BROWN = '#7a4416';
const WHITE = '#efebe2';
const GOLD = '#e2b04a';
const SAFFRON = '#e08a2a';
const SKIN = '#9a6a48';

/** the cover's timing (seconds) */
export const COVER = {
  /** share of the build done at frame 0, and when it is done */
  build0: 0.45,
  buildEnd: 2.0,
};
/** 0..1 how far the temple is built at time t on the cover */
export const coverBuildK = (t: number) => COVER.build0 + (1 - COVER.build0) * smooth(t / COVER.buildEnd);

// ---- the hall's proportions (S = 1)
const BASE_H = 0.05;
const HALL_L = 0.86;
const HALL_D = 0.42;
const WALL_H = 0.24;
/** the bottle grid on the walls: rows bottom to top, then along the wall */
type Bottle = {p: [number, number, number]; n: [number, number, number]; green: boolean; order: number};
const BOTTLES: Bottle[] = (() => {
  const out: Bottle[] = [];
  const rows = 9;
  const r = 0.012;
  const add = (cols: number, len: number, along: 'x' | 'z', off: number, sgn: number) => {
    for (let row = 0; row < rows; row++)
      for (let c = 0; c < cols; c++) {
        const u = -len / 2 + ((c + 0.5) / cols) * len;
        const y = BASE_H + 0.02 + (row + 0.5) * ((WALL_H - 0.04) / rows);
        // a diamond pattern of green in brown
        const green = (Math.abs(c - cols / 2) + row) % 5 !== 0;
        const p: [number, number, number] = along === 'x' ? [u, y, off * sgn + sgn * r * 0.6] : [off * sgn + sgn * r * 0.6, y, u];
        const n: [number, number, number] = along === 'x' ? [0, 0, sgn] : [sgn, 0, 0];
        out.push({p, n, green, order: row + c * 0.002 + (along === 'z' ? 0.001 : 0)});
      }
  };
  add(30, HALL_L - 0.04, 'x', HALL_D / 2, 1);
  add(30, HALL_L - 0.04, 'x', HALL_D / 2, -1);
  add(14, HALL_D - 0.04, 'z', HALL_L / 2, 1);
  add(14, HALL_D - 0.04, 'z', HALL_L / 2, -1);
  return out.sort((a, b) => a.order - b.order);
})();
const GREENS = BOTTLES.filter((b) => b.green);
const BROWNS = BOTTLES.filter((b) => !b.green);
/** where the bottle front is at build k (the walls fill over k 0..0.7) */
const wallFill = (k: number) => Math.max(0, Math.min(1, k / 0.96));

const BottleSet: React.FC<{list: Bottle[]; fill: number; color: string}> = ({list, fill, color}) => {
  const ref = React.useRef<THREE.InstancedMesh>(null);
  const n = Math.floor(list.length * fill);
  React.useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    list.forEach((b, i) => {
      o.position.set(...b.p);
      o.rotation.set(b.n[2] !== 0 ? Math.PI / 2 : 0, 0, b.n[0] !== 0 ? Math.PI / 2 : 0);
      o.scale.set(1, 1, 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.count = Math.max(1, n);
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [list, n]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, list.length]} visible={n > 0}>
      <cylinderGeometry args={[0.0128, 0.0128, 0.014, 10]} />
      <meshStandardMaterial color={color} roughness={0.18} metalness={0.35} />
    </instancedMesh>
  );
};

/** a person at legend scale (~1 unit tall at scale 1, before the group scale): a monk in saffron or a villager */
export const Person: React.FC<{c: string; step?: number; arm?: number; robe?: boolean; load?: boolean}> = ({c, step = 0, arm = 0, robe, load}) => {
  const a = Math.sin(step * Math.PI * 2) * 0.4;
  return (
    <group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.07, 0.24, 0]} rotation-x={a * s}>
          <cylinderGeometry args={[0.05, 0.045, 0.46, 6]} />
          <meshStandardMaterial color={robe ? c : '#5a3e2a'} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.62, 0]} castShadow>
        <capsuleGeometry args={[0.13, 0.28, 4, 10]} />
        <meshStandardMaterial color={c} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.93, 0]}>
        <sphereGeometry args={[0.095, 10, 8]} />
        <meshStandardMaterial color={SKIN} roughness={0.85} />
      </mesh>
      {/* the arms reach forward (pressing a bottle in, or holding a crate) */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.15, 0.72, 0.1]} rotation-x={-1.0 - arm * 0.5}>
          <cylinderGeometry args={[0.032, 0.03, 0.36, 5]} />
          <meshStandardMaterial color={robe ? c : SKIN} roughness={0.85} />
        </mesh>
      ))}
      {load && (
        <group position={[0, 0.74, 0.3]}>
          <mesh>
            <boxGeometry args={[0.32, 0.12, 0.2]} />
            <meshStandardMaterial color="#c8a46a" roughness={0.9} />
          </mesh>
          {[-0.1, 0, 0.1].map((x, i) => (
            <mesh key={x} position={[x, 0.1, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.12, 8]} />
              <meshStandardMaterial color={i === 1 ? BROWN : GREEN} roughness={0.2} metalness={0.3} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/**
 * The bottle temple. `k` 0..1 how far it is built; `glint` 0..1 the glass catching the sun; `builders` the giant monks and
 * villagers at the bottle front (the cover only); `t` drives their motion.
 */
export const BottleTemple: React.FC<{k: number; glint: number; t: number; builders?: boolean}> = ({k, glint, t, builders = false}) => {
  const fill = wallFill(k);
  const tiers = [0, 1, 2].map((i) => smooth((k - 0.3 - i * 0.2) / 0.16));
  const chediK = smooth((k - 0.25) / 0.65);
  const roofs = useMemo(() => [prism(HALL_D + 0.12, 0.24, HALL_L + 0.06), prism(HALL_D - 0.04, 0.22, HALL_L - 0.18), prism(HALL_D - 0.18, 0.19, HALL_L - 0.4)], []);
  const frontY = BASE_H + 0.02 + fill * (WALL_H - 0.04);
  const strike = Math.abs(Math.sin(t * 8));
  return (
    <group>
      {/* the base, its steps and the white hall */}
      <mesh position={[0, BASE_H / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[HALL_L + 0.16, BASE_H, HALL_D + 0.16]} />
        <meshStandardMaterial color={WHITE} roughness={0.85} />
      </mesh>
      <mesh position={[0, BASE_H / 3, HALL_D / 2 + 0.12]} castShadow receiveShadow>
        <boxGeometry args={[0.16, BASE_H * 0.66, 0.1]} />
        <meshStandardMaterial color={WHITE} roughness={0.85} />
      </mesh>
      <mesh position={[0, BASE_H + WALL_H / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[HALL_L, WALL_H, HALL_D]} />
        <meshStandardMaterial color={WHITE} roughness={0.8} />
      </mesh>
      {/* the bottles: green and brown bottoms set in the walls row by row */}
      <BottleSet list={GREENS} fill={fill} color={GREEN} />
      <BottleSet list={BROWNS} fill={fill} color={BROWN} />
      {/* the veranda's pillars, clad in bottles as the front passes them */}
      {Array.from({length: 8}, (_, i) => {
        const x = -HALL_L / 2 + 0.05 + (i / 7) * (HALL_L - 0.1);
        return (
          <mesh key={i} position={[x, BASE_H + WALL_H / 2, HALL_D / 2 + 0.06]} castShadow>
            <cylinderGeometry args={[0.011, 0.011, WALL_H, 8]} />
            <meshStandardMaterial color={fill > (i % 4) / 4 + 0.15 ? GREEN : WHITE} roughness={0.25} metalness={0.25} />
          </mesh>
        );
      })}
      {/* the roof tiers: each drops on in turn; glass-green with gold ridge finials */}
      {roofs.map((g, i) =>
        tiers[i] > 0.02 ? (
          <group key={i} position={[0, BASE_H + WALL_H + i * 0.1 + (1 - tiers[i]) * 0.35, 0]} rotation-y={Math.PI / 2} scale={[1, Math.max(0.05, tiers[i]), 1]}>
            <mesh geometry={g} castShadow>
              <meshStandardMaterial color={i % 2 ? BROWN : GREEN} roughness={0.5} metalness={0.08} side={THREE.DoubleSide} flatShading />
            </mesh>
            {/* chofa at both gable peaks */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[0, [0.24, 0.22, 0.19][i] + 0.03, s * ([HALL_L + 0.06, HALL_L - 0.18, HALL_L - 0.4][i] / 2)]} rotation-x={s * 0.6}>
                <coneGeometry args={[0.016, 0.1, 6]} />
                <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.3} />
              </mesh>
            ))}
          </group>
        ) : null,
      )}
      {/* the bottle chedi beside the hall: rings of green and brown stacked one by one, a gold tip */}
      <group position={[HALL_L / 2 + 0.2, 0, -0.06]}>
        <mesh position={[0, 0.03, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.15, 0.17, 0.06, 20]} />
          <meshStandardMaterial color={WHITE} roughness={0.85} />
        </mesh>
        {Array.from({length: 12}, (_, i) => {
          const u = i / 12;
          if (chediK < u + 0.02) return null;
          const r = 0.15 * (u < 0.15 ? 1 : u < 0.5 ? 1.08 - (u - 0.15) * 1.6 : 0.52 - (u - 0.5) * 0.9);
          const drop = smooth((chediK - u) / 0.08);
          return (
            <mesh key={i} position={[0, 0.07 + u * 0.5 + (1 - drop) * 0.12, 0]} castShadow>
              <cylinderGeometry args={[r * 0.92, r, 0.046, 18]} />
              <meshStandardMaterial color={i % 2 ? BROWN : GREEN} roughness={0.2} metalness={0.35} />
            </mesh>
          );
        })}
        {chediK > 0.97 && (
          <mesh position={[0, 0.62, 0]}>
            <coneGeometry args={[0.02, 0.12, 8]} />
            <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.25} />
          </mesh>
        )}
      </group>
      {/* the glass catching the sun: small bright glints over the walls and the chedi (meshBasic, not tone-mapped) */}
      {glint > 0.02 &&
        Array.from({length: 26}, (_, i) => {
          const b = BOTTLES[Math.floor(hash(i + 3) * BOTTLES.length)];
          const ph = Math.max(0, Math.sin(t * 5 + i * 1.7));
          const s = 0.022 * glint * ph * ph;
          if (s < 0.002) return null;
          const p: [number, number, number] = i % 5 === 0 ? [HALL_L / 2 + 0.2 + (hash(i) - 0.5) * 0.12, 0.15 + hash(i + 7) * 0.4, -0.06 + 0.1] : [b.p[0] + b.n[0] * 0.01, b.p[1], b.p[2] + b.n[2] * 0.01];
          return (
            <mesh key={i} position={p} scale={s} rotation-z={Math.PI / 4}>
              <octahedronGeometry args={[1, 0]} />
              <meshBasicMaterial color="#fffbe6" toneMapped={false} />
            </mesh>
          );
        })}
      {/* the builders: two monks and two villagers at the bottle front, a heap of bottles and crates by the hall */}
      {builders && k < 0.985 && (
        <group>
          {[
            [-0.22, 0.34, SAFFRON, true],
            [0.16, 0.34, WHITE, false],
            [0.42, 0.3, SAFFRON, true],
            [-0.5, 0.28, '#2e3a6b', false],
          ].map(([x, z, c, robe], i) => (
            <group key={i} position={[x as number, BASE_H, z as number]} rotation-y={Math.PI} scale={0.2}>
              <group position={[0, (i % 2) * 0.04 * strike, 0]}>
                <Person c={c as string} robe={robe as boolean} arm={i % 2 ? strike : 1 - strike} load={i === 3} step={i === 3 ? t * 0.8 : 0} />
              </group>
            </group>
          ))}
          {/* the bottle the first monk is pressing in, at the front */}
          <mesh position={[-0.22, frontY, HALL_D / 2 + 0.03 - strike * 0.02]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.012, 0.012, 0.05, 10]} />
            <meshStandardMaterial color={GREEN} roughness={0.2} metalness={0.35} />
          </mesh>
          {/* the heap of empty bottles */}
          {Array.from({length: 40}, (_, i) => {
            const a = hash(i) * Math.PI * 2;
            const r = Math.sqrt(hash(i + 50)) * 0.12;
            const y = 0.012 + (0.12 - r) * 0.5 * hash(i + 90);
            return (
              <mesh key={i} position={[-HALL_L / 2 - 0.18 + Math.cos(a) * r, y, 0.28 + Math.sin(a) * r * 0.7]} rotation={[hash(i + 5) * 3, hash(i + 6) * 3, Math.PI / 2]}>
                <cylinderGeometry args={[0.011, 0.011, 0.045, 8]} />
                <meshStandardMaterial color={i % 3 ? GREEN : BROWN} roughness={0.2} metalness={0.3} />
              </mesh>
            );
          })}
          {/* bamboo scaffold at the bottle front */}
          {[-0.32, -0.1, 0.1, 0.3].map((x) => (
            <mesh key={x} position={[x, BASE_H + WALL_H * 0.6, HALL_D / 2 + 0.08]}>
              <cylinderGeometry args={[0.004, 0.004, WALL_H * 1.2, 5]} />
              <meshStandardMaterial color="#b89a5a" roughness={0.9} />
            </mesh>
          ))}
          <mesh position={[0, frontY + 0.02, HALL_D / 2 + 0.08]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.004, 0.004, 0.7, 5]} />
            <meshStandardMaterial color="#b89a5a" roughness={0.9} />
          </mesh>
        </group>
      )}
    </group>
  );
};
