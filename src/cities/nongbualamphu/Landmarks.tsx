import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {Elephant, HipRoof, SmallChedi, Viharn, lathe} from '../../engine/parts';
import {Cart, Walker} from '../nan/figures';
import {
  ARMY_ELEPHANTS, ARMY_SOLDIERS, ATTACKERS, BANNERS, ESCORTS, KING_S, PAVILION, escortAt, hutK, kingAt, kingStride, BUILDERS, DEFENDERS, FEST_CROWD, FLEERS, FLEE_CARTS, GOV_BLOCKS, OFFICIALS,
  CREW_L, PILGRIMS, RING, SETTLERS, SETTLER_CARTS, SIAM_ELEPHANTS, SIAM_SOLDIERS, STALLS, TENTS, anouK, armyAt, armyK, attackerAt,
  buddhaK, builderAt, builderK, callbackK, defenderAt, fallK, festCrowdAt, festK, fleerAt, govK, heroK,
  officialAt, officialK, pilgrimAt, pilgrimK, settlerAt, settlerK, shrineK, siamAt, smokeK, smooth, trunkK, heroStep, stockadeF, stockadeK,
  takenK, templesK, tentK,
} from './actors';
import {
  BUDDHA, GATE_N, GATE_S, GATE_SE, GOV, LAK_MUEANG, HERO_AT, HERO_S, HERO_TOP, PILGRIM_LANE, POND, POND_C, SHRINE,
  FIRST_HUTS, TOWN_TREES, WAT_MAHACHAI, WAT_PHOCHAI, WAT_SIKHUN,
} from './places';

type P = [number, number];
type V3 = [number, number, number];
const GOLD = '#d9aa3a';
const WATER = '#3f8fc0';
const WOOD = '#7a5434';
const PINK = '#ec8fb0';
const PINK_DK = '#d45c8a';
const LEAF = '#3f8a46';

const Box: React.FC<{p: V3; s: V3; c: string; r?: number; e?: string; ei?: number}> = ({p, s, c, r = 0, e, ei = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} emissive={e ?? '#000000'} emissiveIntensity={e ? ei : 0} />
  </mesh>
);
/** a strip from a to b, `w` wide, `h` tall, its base at y */
const Strip: React.FC<{a: P; b: P; w: number; h: number; y: number; c: string}> = ({a, b, w, h, y, c}) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (len < 0.02 || h < 0.005) return null;
  return (
    <mesh position={[(a[0] + b[0]) / 2, y + h / 2, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} castShadow receiveShadow>
      <boxGeometry args={[w, h, len]} />
      <meshStandardMaterial color={c} roughness={0.9} />
    </mesh>
  );
};
/** the pieces of a polyline from distance 0 to d, as [a, b] strips */
const pieces = (pts: P[], d: number): [P, P][] => {
  const out: [P, P][] = [];
  let acc = 0;
  for (let i = 1; i < pts.length && acc < d; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = Math.min(1, (d - acc) / len);
    out.push([a, [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]]);
    acc += len;
  }
  return out;
};
/** a person at people scale: ~0.5 units tall */
const Person: React.FC<{x: number; z: number; rot: number; step: number; i: number; k?: number; y?: number; load?: boolean; spear?: boolean; still?: boolean}> = ({
  x, z, rot, step, i, k = 1, y = 0, load, spear, still,
}) =>
  k < 0.02 ? null : (
    <group position={[x, y, z]} rotation-y={rot} scale={0.3 * k}>
      <Walker step={step} i={i} load={load} spear={spear} still={still} />
    </group>
  );
const Flag: React.FC<{p: V3; h: number; c: string; k?: number}> = ({p, h, c, k = 1}) =>
  k < 0.02 ? null : (
    <group position={p}>
      <mesh position={[0, h / 2, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.03, h, 6]} />
        <meshStandardMaterial color="#d8d4c8" roughness={0.6} />
      </mesh>
      <mesh position={[0.22, h - 0.14 - (1 - k) * (h - 0.4), 0]}>
        <boxGeometry args={[0.42, 0.26, 0.02]} />
        <meshStandardMaterial color={c} roughness={0.8} side={2} />
      </mesh>
    </group>
  );

// ------------------------------------------------------------------ the pond (OSM outline)
const pondShape = (() => {
  const sh = new THREE.Shape();
  POND.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
})();
const Pond: React.FC = () => (
  <group>
    <mesh position={[0, 0.03, 0]} rotation-x={-Math.PI / 2} receiveShadow>
      <shapeGeometry args={[pondShape, 12]} />
      <meshStandardMaterial color={WATER} roughness={0.55} metalness={0.05} />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ the pond's lotus plants (stylised at figure scale)
const LILIES: [number, number, number][] = (() => {
  // scattered over the pond's open water, kept inside its outline
  const out: [number, number, number][] = [];
  const inside = (x: number, z: number) => {
    let c = false;
    for (let i = 0, j = POND.length - 1; i < POND.length; j = i++) {
      const [xi, zi] = POND[i];
      const [xj, zj] = POND[j];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
    }
    return c;
  };
  for (let k = 0; out.length < 34 && k < 400; k++) {
    const h = (v: number) => v - Math.floor(v);
    const x = 2.4 + h(Math.sin(k * 12.9898) * 43758.5453) * 4.2;
    const z = 2.3 + h(Math.sin(k * 78.233 + 1.7) * 24634.6345) * 3.4;
    if (inside(x, z) && inside(x + 0.15, z) && inside(x - 0.15, z) && inside(x, z + 0.15) && inside(x, z - 0.15)) out.push([x, z, k]);
  }
  return out;
})();
const PondLotus: React.FC<{glow: number}> = ({glow}) => (
  <group>
    {LILIES.map(([x, z, k]) => (
      <group key={k} position={[x, 0.05, z]}>
        <mesh rotation-x={-Math.PI / 2} scale={0.1 + (k % 3) * 0.025}>
          <circleGeometry args={[1, 10, 0.3, Math.PI * 1.85]} />
          <meshStandardMaterial color={LEAF} roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
        {k % 3 === 0 && (
          <group position={[0.04, 0.1, 0.03]}>
            <mesh position={[0, -0.05, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.1, 4]} />
              <meshStandardMaterial color={LEAF} />
            </mesh>
            <mesh scale={[0.05, 0.06, 0.05]}>
              <sphereGeometry args={[1, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
              <meshStandardMaterial color={PINK} roughness={0.6} emissive={PINK_DK} emissiveIntensity={0.1 + glow * 0.6} side={THREE.DoubleSide} />
            </mesh>
          </group>
        )}
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ the cover: King Naresuan on his war elephant (facing +z, unit scale)
const ELE = '#8a857e';
const RED = '#a8312a';
/** the trunk: six segments hanging down from the base, curling forward and up as `raise` goes to 1 */
const Trunk: React.FC<{raise: number; m: React.ReactNode}> = ({raise, m}) => {
  const n = 6;
  const L = 0.27;
  const seg = (i: number): React.ReactNode => {
    const r = 0.17 - i * 0.018;
    const a = i === 0 ? -(0.25 + raise * 0.5) : -(0.05 + raise * 0.48);
    return (
      <group rotation-x={a} position={[0, i === 0 ? 0 : -L, 0]}>
        <mesh position={[0, -L / 2, 0]} castShadow>
          <cylinderGeometry args={[r - 0.018, r, L + 0.02, 7]} />
          {m}
        </mesh>
        {i < n - 1 && seg(i + 1)}
      </group>
    );
  };
  return <>{seg(0)}</>;
};
const WarElephant: React.FC<{step: number; raise: number}> = ({step, raise}) => {
  const m = <meshStandardMaterial color={ELE} flatShading roughness={0.92} />;
  const gilt = <meshStandardMaterial color={GOLD} roughness={0.55} metalness={0.3} />;
  const ivory = <meshStandardMaterial color="#efe6cf" roughness={0.6} />;
  const flap = 0.25 + 0.2 * Math.sin(step * 2.1);
  return (
    <group>
      {/* body, rump and the four legs walking in place */}
      <mesh position={[0, 1.5, 0]} scale={[0.85, 0.82, 1.3]} castShadow>
        <icosahedronGeometry args={[1, 2]} />
        {m}
      </mesh>
      {[
        [0.45, 0.75, 1],
        [-0.45, 0.75, -1],
        [0.45, -0.75, -1],
        [-0.45, -0.75, 1],
      ].map(([lx, lz, sgn], j) => (
        <group key={j} position={[lx, 1.0, lz]} rotation-x={step * 0.28 * sgn}>
          <mesh position={[0, -0.5, 0]} castShadow>
            <cylinderGeometry args={[0.23, 0.21, 1.05, 8]} />
            {m}
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.55, -1.3]} rotation-x={0.35}>
        <cylinderGeometry args={[0.03, 0.04, 0.8, 5]} />
        {m}
      </mesh>
      {/* the war cloth: red with a gilt hem, and the gilt saddle */}
      <mesh position={[0, 1.62, -0.05]} scale={[0.9, 0.62, 1.1]}>
        <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        <meshStandardMaterial color={RED} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.82, -0.05]} scale={[0.92, 0.06, 1.12]}>
        <cylinderGeometry args={[1, 1, 1, 16, 1, true]} />
        {gilt}
      </mesh>
      <Box p={[0, 2.38, -0.25]} s={[0.62, 0.16, 0.7]} c={GOLD} />
      {/* head, domed brow, flapping ears, gilt headdress */}
      <group position={[0, 1.8, 1.25]}>
        <mesh scale={[0.6, 0.62, 0.55]} castShadow>
          <icosahedronGeometry args={[1, 1]} />
          {m}
        </mesh>
        <mesh position={[0, 0.38, 0.08]} scale={[0.42, 0.3, 0.36]}>
          <icosahedronGeometry args={[1, 1]} />
          {m}
        </mesh>
        {[-1, 1].map((sx) => (
          <group key={sx} position={[sx * 0.5, 0.05, -0.1]} rotation-y={sx * flap}>
            <mesh position={[sx * 0.04, 0, -0.32]} scale={[0.06, 0.55, 0.42]} castShadow>
              <sphereGeometry args={[1, 10, 8]} />
              {m}
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.6, 0.12]} rotation-x={0.3}>
          <coneGeometry args={[0.16, 0.42, 8]} />
          {gilt}
        </mesh>
        <mesh position={[0, 0.3, 0.42]} rotation-x={0.6} scale={[0.36, 0.3, 0.04]}>
          <boxGeometry args={[1, 1, 1]} />
          {gilt}
        </mesh>
        {/* tusks and the trunk */}
        {[-1, 1].map((sx) => (
          <mesh key={sx} position={[sx * 0.22, -0.35, 0.42]} rotation-x={-2.0} rotation-z={sx * 0.12}>
            <coneGeometry args={[0.06, 0.6, 7]} />
            {ivory}
          </mesh>
        ))}
        <group position={[0, -0.15, 0.5]}>
          <Trunk raise={raise} m={m} />
        </group>
      </group>
      {/* the king on the neck: armour, crown (chada), the glaive (ngao) lifted with the trunk */}
      <group position={[0, 2.3, 0.75]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.14, 0.46, 10]} />
          <meshStandardMaterial color="#6e2a22" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.44, 0]} scale={[0.16, 0.05, 0.12]}>
          <sphereGeometry args={[1, 10, 6]} />
          {gilt}
        </mesh>
        <mesh position={[0, 0.58, 0]}>
          <sphereGeometry args={[0.11, 12, 10]} />
          <meshStandardMaterial color="#c9956a" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.8, 0]}>
          <coneGeometry args={[0.09, 0.32, 10]} />
          {gilt}
        </mesh>
        <group position={[0.18, 0.35, 0.05]} rotation-x={0.95 - raise * 0.6}>
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 1.3, 5]} />
            <meshStandardMaterial color="#5a3a22" />
          </mesh>
          <mesh position={[0, 1.3, 0]} scale={[0.05, 0.28, 0.015]}>
            <boxGeometry args={[1, 1, 1]} />
            {gilt}
          </mesh>
        </group>
      </group>
      {/* the royal parasol behind him, three tiers */}
      <group position={[0, 2.46, -0.45]}>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.9, 5]} />
          {gilt}
        </mesh>
        {[0, 1, 2].map((k) => (
          <mesh key={k} position={[0, 0.55 + k * 0.17, 0]}>
            <cylinderGeometry args={[0.3 - k * 0.07, 0.34 - k * 0.07, 0.1, 14]} />
            <meshStandardMaterial color="#f4efe2" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 1.08, 0]}>
          <coneGeometry args={[0.04, 0.18, 8]} />
          {gilt}
        </mesh>
      </group>
    </group>
  );
};
const Hero: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const drop = -(1 - k) * HERO_S * 4.8;
  // side-on to the cover camera (it looks north), walking east
  return (
    <group position={[HERO_AT[0], drop, HERO_AT[1]]} rotation-y={Math.PI / 2} scale={HERO_S}>
      <WarElephant step={heroStep(t)} raise={trunkK(t)} />
    </group>
  );
};

// ------------------------------------------------------------------ found: the settlers come down from the north
const Settlers: React.FC<{t: number}> = ({t}) => {
  const k = settlerK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {Array.from({length: SETTLERS}, (_, i) => {
        const p = settlerAt(i, t);
        if (!p) return null;
        if (SETTLER_CARTS.includes(i))
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.32 * k}>
              <Cart step={p.still ? 0 : t * 0.8} />
            </group>
          );
        return <Person key={i} x={p.x} z={p.z} rot={p.rot} step={t * 1.3 + i * 0.31} i={i} k={k} load={i % 3 === 1} still={p.still} />;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the temples of the old town
const Temples: React.FC<{Y: number; night: number}> = ({Y, night}) => {
  const k = templesK(Y);
  if (k < 0.02) return null;
  return (
    <group>
      <Viharn pos={[WAT_MAHACHAI[0], 0, WAT_MAHACHAI[1]]} k={k} rot={Math.PI / 2} scale={0.42} />
      <SmallChedi pos={[WAT_MAHACHAI[0] - 0.75, 0, WAT_MAHACHAI[1] + 0.2]} scale={0.32} k={k} color="#efe6cf" glow={night * 0.3} />
      <Viharn pos={[WAT_SIKHUN[0], 0, WAT_SIKHUN[1]]} k={smooth((Y - 1573) / 7)} rot={Math.PI / 2} scale={0.36} />
      <Viharn pos={[WAT_PHOCHAI[0], 0, WAT_PHOCHAI[1]]} k={smooth((Y - 1574) / 6)} rot={0} scale={0.32} />
      {/* the city pillar's small shrine */}
      {k > 0.02 && (
        <group position={[LAK_MUEANG[0], 0, LAK_MUEANG[1]]} scale={[1, k, 1]}>
          <Box p={[0, 0.12, 0]} s={[0.4, 0.24, 0.4]} c="#efe6cf" />
          <HipRoof w={0.5} l={0.5} h={0.26} y={0.24} color="#b0362a" />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ camp: the prince on his war elephant, his escort, the army and the camp
const Camp: React.FC<{t: number}> = ({t}) => {
  const k = armyK(t);
  const tk = tentK(t, 99);
  const kp = kingAt(t);
  const stride = kingStride(t);
  return (
    <group>
      {k > 0.02 && (
        // the cover's war elephant, at camp scale: the king with his glaive under the tiered parasol
        <group position={[kp.x, 0, kp.z]} rotation-y={kp.rot} scale={KING_S * k}>
          <WarElephant step={Math.sin(t * 4.2) * stride} raise={0} />
        </group>
      )}
      {k > 0.02 &&
        Array.from({length: ESCORTS}, (_, i) => {
          const p = escortAt(i, t);
          return <Person key={`e${i}`} x={p.x} z={p.z} rot={p.rot} step={t * 1.5 + i * 0.4} i={i + 3} k={k} spear still={p.still} />;
        })}
      {k > 0.02 &&
        ARMY_SOLDIERS.map((o, i) => {
          const p = armyAt(o, t);
          return p ? <Person key={i} x={p.x} z={p.z} rot={p.rot} step={t * 1.4 + i * 0.27} i={i} k={k} spear={i % 2 === 0} still={stride < 0.02} /> : null;
        })}
      {k > 0.02 &&
        ARMY_ELEPHANTS.map((o, i) => {
          const p = armyAt(o, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3 * k}>
              <Elephant step={Math.sin(t * 4 + i) * stride} howdah={false} />
            </group>
          ) : null;
        })}
      {TENTS.map(([x, z], i) => {
        const ti = tentK(t, i);
        return ti < 0.02 ? null : (
          <group key={i} position={[x, 0, z]} scale={[1, ti, 1]}>
            <mesh position={[0, 0.25, 0]} castShadow>
              <coneGeometry args={[0.42, 0.5, 4]} />
              <meshStandardMaterial color={i % 3 ? '#e8dcc0' : '#c9a46a'} roughness={0.9} flatShading />
            </mesh>
          </group>
        );
      })}
      {BANNERS.map(([x, z], i) => {
        const bi = tentK(t, i + 40);
        return bi < 0.02 ? null : (
          <group key={`b${i}`} scale={[1, bi, 1]}>
            <Flag p={[x, 0, z]} h={1.25} c={i % 2 ? '#f1ece0' : '#b8322a'} />
          </group>
        );
      })}
      {tk > 0.02 && (
        // the prince's pavilion beyond him
        <group position={[PAVILION[0], 0, PAVILION[1]]} rotation-y={0.6} scale={[1, tk, 1]}>
          <Box p={[0, 0.22, 0]} s={[0.9, 0.44, 0.7]} c="#f4f0e4" />
          <HipRoof w={1.1} l={0.9} h={0.42} y={0.44} color="#b0362a" />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the settlers' first stilt houses on the north shore
const FirstHuts: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {FIRST_HUTS.map(([x, z, r], i) => {
      const k = hutK(i, t, Y);
      return k < 0.02 ? null : (
        <group key={i} position={[x, 0, z]} rotation-y={r} scale={[1, k, 1]}>
          {[[-0.26, -0.2], [0.26, -0.2], [-0.26, 0.2], [0.26, 0.2]].map(([px, pz], j) => (
            <Box key={j} p={[px, 0.13, pz]} s={[0.05, 0.26, 0.05]} c={WOOD} />
          ))}
          <Box p={[0, 0.38, 0]} s={[0.66, 0.26, 0.5]} c="#a07a52" />
          <HipRoof w={0.82} l={0.66} h={0.32} y={0.51} color="#b89a5e" />
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ the old town's shade trees (founding to the modern town)
const TownTrees: React.FC<{Y: number}> = ({Y}) => {
  const k = 1 - smooth((Y - 1912) / 16);
  if (k < 0.02) return null;
  return (
    <group>
      {TOWN_TREES.map(([x, z, s], i) => (
        <group key={i} position={[x, 0, z]} scale={s * k} rotation-y={i * 1.7}>
          <mesh position={[0, 0.35, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.09, 0.7, 6]} />
            <meshStandardMaterial color="#6b4a2e" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.95, 0]} scale={[1, 0.82, 1]} castShadow>
            <icosahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial color={i % 3 ? '#3f7d3c' : '#4a8a3f'} roughness={0.9} flatShading />
          </mesh>
          <mesh position={[0.28, 0.78, 0.12]} scale={[1, 0.8, 1]} castShadow>
            <icosahedronGeometry args={[0.36, 0]} />
            <meshStandardMaterial color="#3a7238" roughness={0.9} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ the stockade of 2310 (เขื่อนขันธ์)
/** gaps in the stockade where its gates stand */
const GATES: P[] = [GATE_N, GATE_SE, GATE_S];
const nearGate = (a: P, b: P) => GATES.some((g) => Math.hypot((a[0] + b[0]) / 2 - g[0], (a[1] + b[1]) / 2 - g[1]) < 0.45);
/** the ring cut into 0.6 pieces so the gates can stand in gaps */
const RING_PIECES: [P, P][] = (() => {
  const out: [P, P][] = [];
  for (let i = 1; i < RING.length; i++) {
    const a = RING[i - 1];
    const b = RING[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.round(len / 0.6));
    for (let j = 0; j < n; j++) {
      const p: P = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n];
      const q: P = [a[0] + ((b[0] - a[0]) * (j + 1)) / n, a[1] + ((b[1] - a[1]) * (j + 1)) / n];
      if (!nearGate(p, q)) out.push([p, q]);
    }
  }
  return out;
})();
const pieceStart = (() => {
  // distance along the ring where each piece starts
  const out: number[] = [];
  let acc = 0;
  let pi = 0;
  for (let i = 1; i < RING.length; i++) {
    const a = RING[i - 1];
    const b = RING[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.round(len / 0.6));
    for (let j = 0; j < n; j++) {
      const p: P = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n];
      const q: P = [a[0] + ((b[0] - a[0]) * (j + 1)) / n, a[1] + ((b[1] - a[1]) * (j + 1)) / n];
      if (!nearGate(p, q)) out[pi++] = acc + (len * j) / n;
    }
    acc += len;
  }
  return out;
})();
const Stockade: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const f = stockadeF(t, Y);
  const k = stockadeK(Y);
  if (f < 0.01 || k < 0.02) return null;
  const d = f * CREW_L;
  const bk = builderK(t);
  return (
    <group>
      {RING_PIECES.map(([a, b], i) => {
        // each piece rises over 0.6 units of the builders' progress, then stands; it sinks as it rots
        const h = 0.42 * smooth((d - (pieceStart[i] % CREW_L)) / 0.6) * k;
        return <Strip key={i} a={a} b={b} w={0.12} h={h} y={0} c={WOOD} />;
      })}
      {/* the gate towers */}
      {GATES.map(([x, z], i) => {
        const g = smooth((f - 0.2 - i * 0.25) / 0.2) * k;
        return g > 0.02 ? (
          <group key={i} position={[x, 0, z]} scale={[1, g, 1]}>
            {[-1, 1].map((s) => (
              <Box key={s} p={[s * 0.34, 0.35, 0]} s={[0.12, 0.7, 0.12]} c={WOOD} />
            ))}
            <HipRoof w={0.9} l={0.5} h={0.3} y={0.7} color="#6b4a2c" />
          </group>
        ) : null;
      })}
      {bk > 0.02 &&
        f < 0.995 &&
        Array.from({length: BUILDERS}, (_, i) => {
          const p = builderAt(i, t, Y);
          return <Person key={i} x={p.x} z={p.z} rot={p.rot} step={t * 1.6 + i * 0.4} i={i + 2} k={bk} load={i % 2 === 0} />;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ fall: Vientiane takes the town, the people leave
const Puff: React.FC<{p: V3; t: number; k: number}> = ({p, t, k}) => (
  <group position={p}>
    {Array.from({length: 7}, (_, i) => {
      const age = (t * 0.45 + i / 7) % 1;
      return (
        <mesh key={i} position={[age * 0.8, 0.3 + age * 2.2, Math.sin(i * 2.3) * 0.25]} scale={0.18 + age * 0.45}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#8a8680" roughness={1} transparent opacity={k * (1 - age) * 0.7} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);
const Fall: React.FC<{t: number}> = ({t}) => {
  const k = fallK(t);
  const sk = smokeK(t);
  if (k < 0.02 && sk < 0.02) return null;
  return (
    <group>
      {Array.from({length: ATTACKERS}, (_, i) => {
        const p = attackerAt(i, t);
        return p ? <Person key={i} x={p.x} z={p.z} rot={p.rot} step={t * 1.4 + i * 0.3} i={i} k={k} spear /> : null;
      })}
      {(() => {
        const p = attackerAt(0, t);
        return p ? <Flag p={[p.x + 0.2, 0, p.z]} h={1.1} c="#2f3f8e" k={k} /> : null;
      })()}
      {Array.from({length: FLEERS}, (_, i) => {
        const p = fleerAt(i, t);
        if (!p) return null;
        if (FLEE_CARTS.includes(i))
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.32 * k}>
              <Cart step={t * 0.8} />
            </group>
          );
        return <Person key={i} x={p.x} z={p.z} rot={p.rot} step={t * 1.3 + i * 0.33} i={i + 1} k={k} load={i % 2 === 0} />;
      })}
      {sk > 0.02 && <Puff p={[-1.5, 0.4, -4.5]} t={t} k={sk} />}
    </group>
  );
};

// ------------------------------------------------------------------ anou: the Siamese column takes the Lao camp
const Anou: React.FC<{t: number}> = ({t}) => {
  const k = anouK(t);
  if (k < 0.02) return null;
  const tk = takenK(t);
  return (
    <group>
      {SIAM_SOLDIERS.map((o, i) => {
        const p = siamAt(o, t);
        return p ? <Person key={i} x={p.x} z={p.z} rot={p.rot} step={t * 1.4 + i * 0.29} i={i} k={k} spear /> : null;
      })}
      {SIAM_ELEPHANTS.map((o, i) => {
        const p = siamAt(o, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3 * k}>
            <Elephant step={Math.sin(t * 4 + i)} howdah={i === 0} />
          </group>
        ) : null;
      })}
      {Array.from({length: DEFENDERS}, (_, i) => {
        const [x, z] = defenderAt(i);
        // the defenders stand along the stockade and draw back into the town as the gate is taken
        return <Person key={i} x={x + tk * 0.4} z={z - tk * 1.4} rot={Math.PI} step={0} i={i + 3} k={k * (1 - tk * 0.85)} spear still />;
      })}
      {/* the Lao banner over the south gate comes down; the Siamese red banner goes up */}
      <Flag p={[GATE_S[0] - 0.5, 0, GATE_S[1] - 0.2]} h={1.4} c="#f2efe4" k={k * (1 - tk)} />
      <Flag p={[GATE_S[0] + 0.5, 0, GATE_S[1] - 0.2]} h={1.4} c="#b8322a" k={k * tk} />
    </group>
  );
};

// ------------------------------------------------------------------ the Naresuan shrine by the pond
/** the king standing (unit height, facing +z), in dark bronze with a little gold */
const King: React.FC<{lit?: number}> = ({lit = 0}) => {
  const robe = useMemo(() => lathe([[0, 0], [0.085, 0], [0.08, 0.2], [0.07, 0.45], [0.066, 0.5], [0, 0.5]], 14), []);
  const crown = useMemo(() => lathe([[0, 0], [0.05, 0], [0.04, 0.05], [0.028, 0.1], [0.012, 0.18], [0, 0.22]], 12), []);
  // floodlit at night: the bronze picks up a warm glow
  const bronze = <meshStandardMaterial color="#5a4a36" metalness={0.35} roughness={0.55} emissive="#d0904a" emissiveIntensity={lit * 0.55} />;
  return (
    <group>
      <mesh geometry={robe} castShadow>
        {bronze}
      </mesh>
      <mesh position={[0, 0.6, 0]} scale={[1, 1.1, 0.8]} castShadow>
        <sphereGeometry args={[0.085, 12, 10]} />
        {bronze}
      </mesh>
      <mesh position={[0, 0.76, 0]} castShadow>
        <sphereGeometry args={[0.05, 12, 10]} />
        {bronze}
      </mesh>
      <mesh geometry={crown} position={[0, 0.79, 0]} castShadow>
        <meshStandardMaterial color={GOLD} metalness={0.3} roughness={0.55} />
      </mesh>
      {/* the sword held point-down before him */}
      <mesh position={[0, 0.3, 0.1]}>
        <boxGeometry args={[0.02, 0.5, 0.01]} />
        <meshStandardMaterial color={GOLD} metalness={0.3} roughness={0.55} />
      </mesh>
    </group>
  );
};
// the terrace lamps and the lamps hung at the pavilion's eaves (shrine-local)
const LAMPS: [number, number, number][] = [
  [-0.8, 0.42, 0.8], [0.8, 0.42, 0.8], [-0.8, 0.42, -0.8], [0.8, 0.42, -0.8],
  ...[-1, 1].flatMap((sx) => [-1, 1].map((sz) => [sx * 0.62, 0.78, -0.35 + sz * 0.52] as [number, number, number])),
];
const Shrine: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const k = shrineK(Y);
  if (k < 0.02) return null;
  // the callback: the king of the cover is floodlit as the fair gathers, then the dusk lamps take over
  const lit = Math.max(night * 0.9, callbackK(t, Y) * 0.5);
  return (
    <group position={[SHRINE[0], 0, SHRINE[1]]} rotation-y={-Math.PI * 0.75} scale={[1, k, 1]}>
      {/* the terrace, the pavilion behind (toward the pond) and the king before it */}
      <Box p={[0, 0.08, 0]} s={[1.9, 0.16, 1.9]} c="#e9e3d2" />
      <group position={[0, 0.16, -0.35]}>
        {[-1, 1].map((sx) =>
          [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.48, 0.32, sz * 0.4]} s={[0.08, 0.64, 0.08]} c="#f2ead8" />),
        )}
        <Box p={[0, 0.12, 0]} s={[1.0, 0.24, 0.84]} c="#f2ead8" e="#ffcf7a" ei={lit * 0.6} />
        <HipRoof w={1.3} l={1.1} h={0.42} y={0.64} color="#b0362a" />
        <HipRoof w={0.8} l={0.7} h={0.36} y={0.98} color="#c4452f" />
        <mesh position={[0, 1.42, 0]}>
          <coneGeometry args={[0.06, 0.34, 8]} />
          <meshStandardMaterial color={GOLD} metalness={0.3} roughness={0.55} />
        </mesh>
      </group>
      <group position={[0, 0.16, 0.45]} scale={1.3}>
        <King lit={lit} />
      </group>
      {/* the lamps along the terrace at night */}
      {lit > 0.02 &&
        LAMPS.map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.06, 8, 6]} />
            <meshBasicMaterial color="#ffd78a" toneMapped={false} transparent opacity={lit} />
          </mesh>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ prov: the provincial government centre
const Gov: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = govK(t, Y);
  const ok = officialK(t);
  return (
    <group>
      {k > 0.02 &&
        GOV_BLOCKS.map(([x, z, w, l, h], i) => {
          const ki = smooth(k * 1.6 - i * 0.12);
          return ki > 0.02 ? (
            <group key={i} position={[x, 0, z]} scale={[1, ki, 1]}>
              <Box p={[0, h / 2, 0]} s={[w, h, l]} c={i === 0 ? '#f1ebdd' : '#e6e0d0'} />
              <HipRoof w={w * 1.05} l={l * 1.05} h={0.45} y={h} color={i === 0 ? '#b0362a' : '#8a5a3a'} />
            </group>
          ) : null;
        })}
      {k > 0.02 && <Flag p={[GOV[0], 0, GOV[1] + 1.4]} h={2.0} c="#c8202a" k={smooth(k * 1.4 - 0.4)} />}
      {ok > 0.02 &&
        Array.from({length: OFFICIALS}, (_, i) => {
          const [x, z] = officialAt(i, t);
          return <Person key={i} x={x} z={z} rot={Math.atan2(GOV[0] - x, GOV[1] - z)} step={t * 1.2 + i * 0.3} i={i % 2 ? 4 : 0} k={ok} still={i % 3 === 0} />;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ Tham Erawan: the big Buddha on the cliff
const Buddha: React.FC = () => {
  // a seated Buddha in meditation, facing local +z: pedestal, crossed legs, hands in the lap, robe over the left shoulder,
  // the head with its long ears and usnisa; the robe's hem and the finial gilt
  const mat = <meshStandardMaterial color="#efe8d6" roughness={0.65} />;
  const gilt = <meshStandardMaterial color={GOLD} roughness={0.6} metalness={0.2} />;
  return (
    <group>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.66, 0.6, 0.1, 20]} />
        {gilt}
      </mesh>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.66, 0.08, 20]} />
        {mat}
      </mesh>
      {/* the crossed legs and the knees */}
      <mesh position={[0, 0.27, 0.04]} scale={[0.6, 0.15, 0.4]} castShadow>
        <sphereGeometry args={[1, 18, 12]} />
        {mat}
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * 0.42, 0.25, 0.16]} scale={[0.2, 0.12, 0.2]} castShadow>
          <sphereGeometry args={[1, 12, 10]} />
          {mat}
        </mesh>
      ))}
      {/* the body, tapering to the shoulders */}
      <mesh position={[0, 0.62, -0.02]} scale={[1, 1, 0.68]} castShadow>
        <cylinderGeometry args={[0.25, 0.33, 0.56, 16]} />
        {mat}
      </mesh>
      <mesh position={[0, 0.88, -0.02]} scale={[0.34, 0.11, 0.22]} castShadow>
        <sphereGeometry args={[1, 14, 10]} />
        {mat}
      </mesh>
      {/* the arms down the sides to the hands folded in the lap */}
      {[-1, 1].map((sx) => (
        <group key={sx}>
          <mesh position={[sx * 0.33, 0.68, 0.0]} rotation-z={sx * 0.22} rotation-x={0.25} castShadow>
            <capsuleGeometry args={[0.075, 0.3, 4, 8]} />
            {mat}
          </mesh>
          <mesh position={[sx * 0.2, 0.44, 0.16]} rotation-z={sx * 1.25} castShadow>
            <capsuleGeometry args={[0.065, 0.22, 4, 8]} />
            {mat}
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.42, 0.22]} scale={[0.13, 0.05, 0.08]}>
        <sphereGeometry args={[1, 10, 8]} />
        {mat}
      </mesh>
      {/* the robe's sash over the left shoulder */}
      <mesh position={[0.1, 0.7, 0.2]} rotation-z={-0.55} scale={[0.06, 0.34, 0.02]}>
        <boxGeometry args={[1, 1, 1]} />
        {gilt}
      </mesh>
      {/* the neck, the head, the ears, the usnisa and the flame finial */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.075, 0.085, 0.1, 10]} />
        {mat}
      </mesh>
      <mesh position={[0, 1.09, 0.01]} scale={[1, 1.14, 1]} castShadow>
        <sphereGeometry args={[0.15, 16, 12]} />
        {mat}
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * 0.15, 1.04, 0]} scale={[0.03, 0.12, 0.05]}>
          <sphereGeometry args={[1, 8, 6]} />
          {mat}
        </mesh>
      ))}
      <mesh position={[0, 1.25, 0]}>
        <sphereGeometry args={[0.085, 12, 8]} />
        {mat}
      </mesh>
      <mesh position={[0, 1.38, 0]}>
        <coneGeometry args={[0.045, 0.18, 10]} />
        {gilt}
      </mesh>
    </group>
  );
};
const CLIFF: [number, number, number][] = [[-1.5, -1.4, 0.9], [-1.8, 0.1, 1.1], [-1.4, 1.5, 0.8], [-2.5, -0.7, 1.0], [-2.3, 1.0, 0.9]];
const Erawan: React.FC<{t: number; Y: number; terrainH: (x: number, z: number) => number}> = ({t, Y, terrainH}) => {
  const k = buddhaK(Y);
  const pk = pilgrimK(t);
  const base = terrainH(BUDDHA[0], BUDDHA[1]);
  return (
    <group>
      {k > 0.02 && (
        <group position={[BUDDHA[0], base, BUDDHA[1]]} rotation-y={Math.PI / 2} scale={[2.2, 2.2 * k, 2.2]}>
          {/* the terrace cut into the hill face */}
          <Box p={[0, -0.1, 0.2]} s={[1.8, 0.4, 1.4]} c="#d9d2c0" />
          <Buddha />
        </group>
      )}
      {/* the limestone cliff behind the Buddha (the hill's east face) */}
      {CLIFF.map(([dx, dz, r], i) => {
        const x = BUDDHA[0] + dx;
        const z = BUDDHA[1] + dz;
        return (
          <mesh key={i} position={[x, terrainH(x, z) + r * 0.15, z]} rotation={[i * 0.7, i * 1.3, 0]} scale={[r * 0.8, r, r * 0.9]} castShadow>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#cbc6b9" roughness={0.9} flatShading />
          </mesh>
        );
      })}
      {/* the stair up the hill (flights between the lane's turns) */}
      {k > 0.02 &&
        PILGRIM_LANE.slice(1).map((b, i) => {
          const a = PILGRIM_LANE[i];
          const n = 6;
          return Array.from({length: n}, (_, j) => {
            const u = (j + 0.5) / n;
            const x = a[0] + (b[0] - a[0]) * u;
            const z = a[1] + (b[1] - a[1]) * u;
            return <Box key={`${i}-${j}`} p={[x, terrainH(x, z) + 0.03, z]} s={[0.3, 0.06, 0.3]} c="#e6dcc4" r={Math.atan2(b[0] - a[0], b[1] - a[1])} />;
          });
        })}
      {pk > 0.02 &&
        Array.from({length: PILGRIMS}, (_, i) => {
          const p = pilgrimAt(i, t);
          return <Person key={i} x={p.x} z={p.z} y={terrainH(p.x, p.z)} rot={p.rot} step={t * 1.2 + i * 0.4} i={i % 2 ? 4 : 0} k={pk} />;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ fest: the fair at the shrine
const Fest: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const k = festK(t, Y);
  return (
    <group>
      {k > 0.02 &&
        Array.from({length: FEST_CROWD}, (_, i) => {
          const [x, z] = festCrowdAt(i, t);
          return <Person key={i} x={x} z={z} rot={Math.atan2(SHRINE[0] - x, SHRINE[1] - z)} step={t * 1.2 + i * 0.37} i={i} k={k} still={i % 3 === 0} />;
        })}
      {k > 0.02 &&
        STALLS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} scale={[1, k, 1]}>
            {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.22, 0.17, sz * 0.18]} s={[0.04, 0.34, 0.04]} c="#d8d4c8" />))}
            <Box p={[0, 0.12, 0]} s={[0.44, 0.06, 0.34]} c="#c9a46a" />
            <HipRoof w={0.56} l={0.46} h={0.18} y={0.34} color={i % 2 ? '#d8402e' : '#2f6fb0'} />
            {night > 0.05 && (
              <mesh position={[0, 0.3, 0.2]}>
                <sphereGeometry args={[0.05, 8, 6]} />
                <meshBasicMaterial color="#ffd78a" toneMapped={false} transparent opacity={night} />
              </mesh>
            )}
          </group>
        ))}
    </group>
  );
};

export const NongBuaLamphuLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <Pond />
    <PondLotus glow={night} />
    <Hero t={t} />
    <Settlers t={t} />
    <Temples Y={Y} night={night} />
    <TownTrees Y={Y} />
    <FirstHuts t={t} Y={Y} />
    <Camp t={t} />
    <Stockade t={t} Y={Y} />
    <Fall t={t} />
    <Anou t={t} />
    <Shrine t={t} Y={Y} night={night} />
    <Gov t={t} Y={Y} />
    <Erawan t={t} Y={Y} terrainH={terrainH} />
    <Fest t={t} Y={Y} night={night} />
  </group>
);
