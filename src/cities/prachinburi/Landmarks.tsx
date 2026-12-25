import React from 'react';
import * as THREE from 'three';
import {Elephant, HipRoof} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Bull, Cart, Walker} from '../nan/figures';
import {
  BUILDERS, CIRCLERS, DIGGERS, HERB_WORKERS, HORNBILLS, MOAT_L, MOVERS, PILGRIMS, TREE_S, WILD_ELEPHANTS, beatK, bodhiK,
  builderAt, callbackK, chapelK, circlerAt, diggerAt, heroPose, herbK, herbWorkerAt, hornbillAt, isCart, mansionK, moatK,
  moatPoint, moverAt, oldCityK, pilgrimAt, rampartK, ruinK, smooth, wildElephantAt,
} from './actors';
import {
  ABHAI, CHAPEL, COVER_S, HERB_GARDEN, MOAT_C, MOAT_HX, MOAT_HZ, MOAT_W, MORAKOT_HX, MORAKOT_HZ, SA_KAEO, SA_MORAKOT, TREE,
} from './places';

type P = [number, number];
// matte water and gilt-free colours: no glint for bloom to blow out (check_render)
const WATER = '#4f8fb3';
const LATERITE = '#a4583a';
const LATERITE_DK = '#7e432c';
const EARTH = '#9b7b4e';
const LEAF = ['#3f7d2c', '#4c8a34', '#36702a', '#5a9a3c'];
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
const Glow: React.FC<{p: [number, number, number]; r: number; o: number; c?: string}> = ({p, r, o, c = '#ffd27a'}) =>
  o < 0.02 ? null : (
    <mesh position={p} scale={r}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshBasicMaterial color={c} toneMapped={false} transparent opacity={o} depthWrite={false} />
    </mesh>
  );
const shapeOf = (pts: P[]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
const FlatWater: React.FC<{shape: THREE.Shape; top: number; depth: number}> = ({shape, top, depth}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={WATER} roughness={0.6} metalness={0.05} />
  </mesh>
);
const rect = (c: P, hx: number, hz: number): P[] => [
  [c[0] - hx, c[1] - hz],
  [c[0] + hx, c[1] - hz],
  [c[0] + hx, c[1] + hz],
  [c[0] - hx, c[1] + hz],
];
const MORAKOT_SHAPE = shapeOf(rect(SA_MORAKOT, MORAKOT_HX, MORAKOT_HZ));
const KAEO_SHAPE = shapeOf(rect(SA_KAEO, 0.42, 0.42));

// ------------------------------------------------------------------ the Bodhi tree (ต้นศรีมหาโพธิ์)
// A broad, low-domed crown on a thick buttressed trunk, aerial roots hanging, the heart-shaped leaves as tilted plates that
// shiver. Base at y = 0, ~1.0 tall and ~1.3 wide at scale 1.
const CLUMPS = Array.from({length: 17}, (_, i) => {
  const a = i * 2.399;
  const r = i === 0 ? 0 : 0.26 + 0.46 * hash(i);
  return {x: Math.cos(a) * r, z: Math.sin(a) * r, y: 1.02 + 0.14 * hash(i + 7) - r * 0.24, s: 0.27 - r * 0.09 + 0.04 * hash(i + 3), c: LEAF[i % 4]};
});
const LEAVES = Array.from({length: 44}, (_, i) => {
  const a = i * 2.399;
  const r = 0.22 + 0.56 * hash(i + 11);
  return {x: Math.cos(a) * r, z: Math.sin(a) * r, y: 0.92 + 0.3 * hash(i + 21) - r * 0.2, ph: hash(i + 31) * 6.28};
});
const BARK = '#6e5a44';
/** A Bodhi tree, about 1.3 tall at scale 1: a thick bare trunk (the crown is high, so the trunk reads from above), buttress
 *  roots, four limbs and a broad, broken crown of heart-leaf clumps. `sacred`: the coloured cloths wound round the trunk
 *  (ผ้าแพรสามสี) and the crutch poles (ไม้ค้ำโพธิ์) that people lean under the limbs: what makes it a Thai temple Bodhi. */
const BodhiTree: React.FC<{t: number; sway?: number; lamps?: number; glow?: number; sacred?: boolean}> = ({t, sway = 0, lamps = 0, glow = 0, sacred = false}) => (
  <group rotation-z={sway} rotation-x={sway * 0.4}>
    <mesh position={[0, 0.42, 0]} castShadow>
      <cylinderGeometry args={[0.085, 0.16, 0.84, 10]} />
      <meshStandardMaterial color={BARK} roughness={0.95} />
    </mesh>
    {Array.from({length: 6}, (_, i) => {
      const a = i * 1.047 + 0.3;
      return (
        <mesh key={i} position={[Math.cos(a) * 0.13, 0.06, Math.sin(a) * 0.13]} rotation={[Math.sin(a) * 1.0, 0, -Math.cos(a) * 1.0]} castShadow>
          <coneGeometry args={[0.05, 0.26, 5]} />
          <meshStandardMaterial color={BARK} roughness={0.95} />
        </mesh>
      );
    })}
    {[0.4, 1.97, 3.54, 5.11].map((a) => (
      <mesh key={a} position={[Math.cos(a) * 0.17, 0.9, Math.sin(a) * 0.17]} rotation={[Math.sin(a) * 0.75, 0, -Math.cos(a) * 0.75]} castShadow>
        <cylinderGeometry args={[0.035, 0.065, 0.46, 6]} />
        <meshStandardMaterial color={BARK} roughness={0.95} />
      </mesh>
    ))}
    {Array.from({length: 8}, (_, i) => {
      const a = i * 0.8 + 0.3;
      return (
        <mesh key={i} position={[Math.cos(a) * 0.5, 0.7, Math.sin(a) * 0.5]}>
          <cylinderGeometry args={[0.008, 0.008, 0.36, 3]} />
          <meshStandardMaterial color="#7d6a52" />
        </mesh>
      );
    })}
    {sacred && (
      <>
        {(['#e39a2e', '#d4558a', '#f2cf45'] as const).map((c, i) => (
          <mesh key={c} position={[0, 0.2 + i * 0.07, 0]}>
            <cylinderGeometry args={[0.152 - i * 0.012, 0.156 - i * 0.012, 0.06, 12]} />
            <meshStandardMaterial color={c} roughness={0.7} />
          </mesh>
        ))}
        {Array.from({length: 7}, (_, i) => {
          const a = i * 0.9 + 0.1;
          const [x0, z0, x1, z1] = [Math.cos(a) * 0.62, Math.sin(a) * 0.62, Math.cos(a) * 0.36, Math.sin(a) * 0.36];
          const L = Math.hypot(x1 - x0, 0.78, z1 - z0);
          return (
            <group key={i} position={[(x0 + x1) / 2, 0.39, (z0 + z1) / 2]} rotation={[0, -a, 0]}>
              <mesh rotation={[0, 0, Math.atan2(0.26, 0.78)]}>
                <cylinderGeometry args={[0.012, 0.014, L, 4]} />
                <meshStandardMaterial color={i % 2 ? '#a8865a' : '#9a7a50'} roughness={0.9} />
              </mesh>
            </group>
          );
        })}
      </>
    )}
    {CLUMPS.map((c, i) => (
      <mesh key={i} position={[c.x, c.y, c.z]} scale={[c.s * 1.3, c.s * 0.72, c.s * 1.3]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        {/* lit from below by the lamps at the payoff, so the crown reads at night */}
        <meshStandardMaterial color={c.c} roughness={0.85} flatShading emissive="#ffb347" emissiveIntensity={glow * 0.07} />
      </mesh>
    ))}
    {LEAVES.map((l, i) => (
      <mesh key={i} position={[l.x * 1.12, l.y + 0.1, l.z * 1.12]} rotation={[0.6 + Math.sin(t * 7 + l.ph) * 0.5, l.ph, 0.3]}>
        <coneGeometry args={[0.05, 0.09, 3]} />
        <meshStandardMaterial color={i % 3 ? '#6aae45' : '#8cc35a'} roughness={0.8} side={2} />
      </mesh>
    ))}
    {lamps > 0.02 &&
      Array.from({length: 20}, (_, i) => {
        const a = i * 2.399;
        const r = 0.3 + 0.36 * hash(i + 41);
        const fl = 0.85 + 0.15 * Math.sin(t * 9 + i * 1.3);
        return <Glow key={i} p={[Math.cos(a) * r, 0.74 + 0.12 * hash(i + 51), Math.sin(a) * r]} r={0.04 * fl} o={lamps} />;
      })}
  </group>
);

// ------------------------------------------------------------------ the cover: the tree grows up at legend scale
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 3.8) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  const S = COVER_S * h.grow;
  return (
    <group>
      <group position={[TREE[0], -(1 - h.sink) * COVER_S * 1.35, TREE[1]]} scale={S}>
        <BodhiTree t={t} sway={h.sway} sacred />
      </group>
      {/* leaves drifting down from the crown */}
      {h.sink > 0.4 &&
        Array.from({length: 26}, (_, i) => {
          const u = (t * 0.35 + hash(i)) % 1;
          const a = i * 2.399;
          const r = COVER_S * (0.25 + 0.4 * hash(i + 5));
          return (
            <mesh key={i} position={[TREE[0] + Math.cos(a) * r + Math.sin(t * 2 + i) * 0.6, COVER_S * 0.95 * (1 - u) * h.grow, TREE[1] + Math.sin(a) * r * 0.5]} rotation={[t * 3 + i, i, t * 2]} scale={0.9}>
              <coneGeometry args={[0.35, 0.6, 3]} />
              <meshStandardMaterial color={i % 2 ? '#8cc35a' : '#c9b04a'} side={2} />
            </mesh>
          );
        })}
    </group>
  );
};

/** the tree as it stands at Si Mahosot after the cover: grows in through the moat beat, lit at the payoff */
const StandingTree: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  if (t < 3.4) return null;
  const k = smooth((Y - 604) / 40);
  if (k < 0.02) return null;
  const lit = callbackK(t);
  return (
    <group position={[TREE[0], 0, TREE[1]]}>
      {/* the round brick terrace and its red-and-white railing (the temple's) once there is a temple: the payoff */}
      {Y > 1990 && (
        <>
          <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[1.9, 2.0, 0.16, 24]} />
            <meshStandardMaterial color="#cfc6b4" roughness={0.9} />
          </mesh>
          {Array.from({length: 24}, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return (
              <React.Fragment key={i}>
                <Box p={[Math.sin(a) * 1.85, 0.28, Math.cos(a) * 1.85]} s={[0.06, 0.24, 0.06]} c={i % 2 ? '#b8322a' : '#f1ece0'} />
                {/* a candle on each post at the payoff */}
                <Glow p={[Math.sin(a) * 1.85, 0.46, Math.cos(a) * 1.85]} r={0.07 * (0.85 + 0.15 * Math.sin(t * 10 + i * 1.7))} o={lit} />
              </React.Fragment>
            );
          })}
        </>
      )}
      <group scale={TREE_S * k}>
        <BodhiTree t={t} sway={Math.sin(t * 1.3) * 0.012} lamps={lit} glow={lit * night} sacred={Y > 1900} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ Si Mahosot: the moat, the rampart, the old city
const Moat: React.FC<{t: number; Y: number; night: number}> = ({t, Y}) => {
  const dug = moatK(Y) * MOAT_L;
  const rk = rampartK(Y);
  const ck = oldCityK(Y);
  const ruin = ruinK(Y);
  const n = 64;
  const step = MOAT_L / n;
  return (
    <group>
      {/* the moat: short water pieces laid round the ring up to the head of the cut (no polygon: no collinear points) */}
      {Array.from({length: n}, (_, i) => {
        const d0 = i * step;
        if (d0 >= dug) return null;
        const len = Math.min(step, dug - d0);
        const p = moatPoint(d0 + len / 2);
        return (
          <group key={i} position={[p.x, 0.07, p.z]} rotation-y={p.rot}>
            <mesh receiveShadow>
              <boxGeometry args={[MOAT_W, 0.08, len + 0.04]} />
              <meshStandardMaterial color={WATER} roughness={0.6} metalness={0.05} />
            </mesh>
          </group>
        );
      })}
      {/* the fresh earth heaped at the head of the cut while it is being dug */}
      {dug > 0.05 && dug < MOAT_L - 0.05 && (
        <group position={[moatPoint(dug).x, 0, moatPoint(dug).z]}>
          <mesh position={[0, 0.06, 0]} scale={[0.4, 0.16, 0.4]}>
            <sphereGeometry args={[1, 8, 5]} />
            <meshStandardMaterial color={EARTH} roughness={1} />
          </mesh>
        </group>
      )}
      {/* the earth rampart inside the moat */}
      {rk > 0.02 && (
        <group position={[MOAT_C[0], 0, MOAT_C[1]]} scale={[1, rk, 1]}>
          {[-1, 1].map((s) => (
            <React.Fragment key={s}>
              <Box p={[s * (MOAT_HX - 0.1), 0.12, 0]} s={[0.3, 0.24, MOAT_HZ * 2 - 0.6]} c="#8f8a52" />
              <Box p={[0, 0.12, s * (MOAT_HZ - 0.1)]} s={[MOAT_HX * 2 - 0.6, 0.24, 0.3]} c="#8f8a52" />
            </React.Fragment>
          ))}
        </group>
      )}
      {/* inside: laterite shrine bases, wooden houses (gone to ruins once the town moves to the river), Sa Kaeo */}
      {ck > 0.02 && (
        <group>
          <FlatWater shape={KAEO_SHAPE} top={0.09} depth={0.3} />
          {[-1, 1].map((s) => (
            <React.Fragment key={s}>
              <Box p={[SA_KAEO[0] + s * 0.47, 0.05, SA_KAEO[1]]} s={[0.08, 0.1, 0.98]} c={LATERITE} />
              <Box p={[SA_KAEO[0], 0.05, SA_KAEO[1] + s * 0.47]} s={[0.98, 0.1, 0.08]} c={LATERITE} />
            </React.Fragment>
          ))}
          {[[-0.7, 1.3], [0.6, 1.9], [-0.6, -1.9], [0.9, 0.8]].map(([dx, dz], i) => (
            <group key={i} position={[MOAT_C[0] + dx, 0, MOAT_C[1] + dz]} scale={[1, ck, 1]}>
              <Box p={[0, 0.08, 0]} s={[0.5, 0.16, 0.5]} c={LATERITE_DK} />
              {ruin < 0.95 && <Box p={[0, 0.16 + 0.22 * (1 - ruin), 0]} s={[0.3, 0.44 * (1 - ruin), 0.3]} c={LATERITE} />}
            </group>
          ))}
          {Array.from({length: 9}, (_, i) => {
            const dx = (hash(i + 60) - 0.5) * 2.4;
            const dz = (hash(i + 70) - 0.5) * 5.6;
            if (Math.abs(dx - 0.5) < 0.7 && Math.abs(dz + 0.6) < 0.7) return null;
            const h = (1 - ruin) * ck;
            if (h < 0.02) return null;
            return (
              <group key={i} position={[MOAT_C[0] + dx, 0, MOAT_C[1] + dz]} rotation-y={hash(i) * 0.5} scale={[1, h, 1]}>
                <Box p={[0, 0.12, 0]} s={[0.32, 0.24, 0.24]} c="#a8875a" />
                <HipRoof w={0.4} l={0.32} h={0.18} y={0.24} color="#7a5a34" />
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};
const Diggers: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (beatK('moat', t) < -0.06 || beatK('moat', t) > 1.1) return null;
  return (
    <group>
      {Array.from({length: DIGGERS}, (_, i) => {
        const d = diggerAt(i, t, Y);
        if (!d) return null;
        return (
          <group key={i} position={[d.x, 0, d.z]} rotation-y={d.rot} scale={0.3}>
            <Walker step={d.step} i={i} load={i % 3 !== 0} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ Sa Morakot and the Khmer healing hall
const Morakot: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const pk = smooth((Y - 610) / 30);
  if (pk < 0.02) return null;
  const ck = chapelK(Y);
  const glow = callbackK(t) * Math.max(0.35, night);
  const [cx, cz] = SA_MORAKOT;
  return (
    <group>
      <FlatWater shape={MORAKOT_SHAPE} top={0.09} depth={0.35} />
      {/* the laterite steps round the pond */}
      {[-1, 1].map((s) => (
        <React.Fragment key={s}>
          <Box p={[cx + s * (MORAKOT_HX + 0.07), 0.05, cz]} s={[0.14, 0.1, MORAKOT_HZ * 2 + 0.28]} c={LATERITE} />
          <Box p={[cx, 0.05, cz + s * (MORAKOT_HZ + 0.07)]} s={[MORAKOT_HX * 2 + 0.28, 0.1, 0.14]} c={LATERITE} />
        </React.Fragment>
      ))}
      {/* the pair of Buddha footprints carved in the rock by the pond (the old cult of the place) */}
      <Box p={[cx - MORAKOT_HX - 0.42, 0.04, cz]} s={[0.36, 0.08, 0.5]} c="#8c8a80" />
      {/* the healing hall's chapel: a laterite sanctuary tower in a walled court, the gopura toward the pond */}
      {ck > 0.02 && (
        <group position={[CHAPEL[0], 0, CHAPEL[1]]} scale={[1, ck, 1]}>
          <Box p={[0, 0.06, 0]} s={[1.3, 0.12, 0.9]} c={LATERITE_DK} />
          {[-1, 1].map((s) => (
            <React.Fragment key={s}>
              <Box p={[s * 0.62, 0.2, 0]} s={[0.06, 0.2, 0.86]} c={LATERITE} />
              <Box p={[0, 0.2, s * 0.42]} s={[1.24, 0.2, 0.06]} c={LATERITE} />
            </React.Fragment>
          ))}
          <Box p={[0, 0.34, 0]} s={[0.36, 0.44, 0.36]} c={LATERITE} />
          <mesh position={[0, 0.74, 0]} castShadow>
            <coneGeometry args={[0.2, 0.42, 8]} />
            <meshStandardMaterial color={LATERITE} roughness={0.9} />
          </mesh>
          <Box p={[0, 0.24, 0.44]} s={[0.24, 0.3, 0.12]} c={LATERITE} />
        </group>
      )}
      {/* candles round the pond at the payoff */}
      {glow > 0.02 &&
        Array.from({length: 20}, (_, i) => {
          const u = i / 20;
          const per = 2 * (MORAKOT_HX + MORAKOT_HZ) * 2;
          let d = u * per;
          const W = 2 * (MORAKOT_HX + 0.16);
          const H = 2 * (MORAKOT_HZ + 0.16);
          let x = cx - W / 2;
          let z = cz - H / 2;
          if (d < W) x += d;
          else if ((d -= W) < H) (x += W), (z += d);
          else if ((d -= H) < W) (x += W - d), (z += H);
          else (d -= W), (z += H - d);
          return <Glow key={i} p={[x, 0.16, z]} r={0.05 * (0.85 + 0.15 * Math.sin(t * 10 + i))} o={glow} />;
        })}
    </group>
  );
};
const Pilgrims: React.FC<{t: number}> = ({t}) => {
  const k = beatK('khmer', t);
  if (k < -0.06 || k > 1.12) return null;
  return (
    <group>
      {Array.from({length: PILGRIMS}, (_, i) => {
        const p = pilgrimAt(i, t);
        if (!p) return null;
        // a litter with the sick, carried by two
        if (i === 5) {
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3}>
              <group position={[0, 0, 0.7]}>
                <Walker step={p.step} i={1} still={!p.moving} />
              </group>
              <group position={[0, 0, -0.7]}>
                <Walker step={p.step + 0.5} i={3} still={!p.moving} />
              </group>
              <Box p={[0, 1.25, 0]} s={[0.55, 0.12, 1.7]} c="#d8c9a3" />
              <Box p={[0, 1.4, 0]} s={[0.4, 0.18, 1.0]} c="#f1ece0" />
            </group>
          );
        }
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3}>
            <Walker step={p.step} i={i % 3 === 0 ? 4 : i} still={!p.moving} load={i % 4 === 2} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the move to the river
const Movers: React.FC<{t: number}> = ({t}) => {
  const k = beatK('bangkhang', t);
  if (k < -0.06 || k > 1.1) return null;
  return (
    <group>
      {Array.from({length: MOVERS}, (_, i) => {
        const m = moverAt(i, t);
        if (!m) return null;
        if (isCart(i))
          return (
            <group key={i} position={[m.x, 0, m.z]} rotation-y={m.rot} scale={0.28}>
              <group position={[0, 0, 2.0]}>
                <Bull walk={m.step} moving={m.moving} />
              </group>
              <Cart step={m.moving ? m.step : 0} />
            </group>
          );
        return (
          <group key={i} position={[m.x, 0, m.z]} rotation-y={m.rot} scale={0.3}>
            <Walker step={m.step} i={i} load={i % 2 === 0} still={!m.moving} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the mansion (ตึกเจ้าพระยาอภัยภูเบศร, 2452)
// A two-storey European house: cream walls, white arcades on both floors along the front, a central porch with a balcony,
// a hip roof of red tiles. Drawn ~2.5x real (1.8 wide) so it reads; front toward the river (-z).
const Mansion: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const k = mansionK(t, Y);
  if (k < 0.02) return null;
  const walls = smooth(k / 0.7);
  const roof = smooth((k - 0.65) / 0.3);
  const W = 1.8;
  const D = 0.9;
  const H = 0.7;
  const CREAM = '#f0dca0';
  const lit = night > 0.25 && Y > 1940 ? night : 0;
  return (
    <group position={[ABHAI[0], 0, ABHAI[1]]}>
      <group scale={[1, walls, 1]}>
        <Box p={[0, 0.05, 0]} s={[W + 0.2, 0.1, D + 0.2]} c="#d8d2c4" />
        <Box p={[0, 0.1 + H / 2, 0.05]} s={[W, H, D - 0.1]} c={CREAM} />
        {/* the floor band and the arcades: white piers along the front, both storeys */}
        <Box p={[0, 0.1 + H / 2, -D / 2 + 0.02]} s={[W + 0.02, 0.04, 0.06]} c="#ffffff" />
        {Array.from({length: 9}, (_, i) => (
          <React.Fragment key={i}>
            <Box p={[-W / 2 + 0.1 + i * ((W - 0.2) / 8), 0.1 + H / 4, -D / 2 + 0.02]} s={[0.05, H / 2 - 0.04, 0.05]} c="#ffffff" />
            <Box p={[-W / 2 + 0.1 + i * ((W - 0.2) / 8), 0.1 + (3 * H) / 4, -D / 2 + 0.02]} s={[0.05, H / 2 - 0.04, 0.05]} c="#ffffff" />
          </React.Fragment>
        ))}
        {/* the porch in the middle, a step forward */}
        <Box p={[0, 0.1 + H / 2, -D / 2 - 0.14]} s={[0.46, H, 0.28]} c={CREAM} />
        <Box p={[0, 0.1 + H + 0.06, -D / 2 - 0.14]} s={[0.5, 0.12, 0.32]} c="#ffffff" />
        {/* shuttered windows on the side walls */}
        {[-1, 1].map((s) =>
          [0.27, 0.62].map((y) => <Box key={`${s}${y}`} p={[s * (W / 2 + 0.005), y, 0.05]} s={[0.02, 0.16, 0.22]} c="#4f7a5a" />),
        )}
      </group>
      {roof > 0.02 && (
        <group scale={[1, roof, 1]}>
          <HipRoof w={W + 0.1} l={D + 0.02} h={0.34} y={0.1 + H} color="#b4553a" />
          <group position={[0, 0, -D / 2 - 0.14]}>
            <HipRoof w={0.56} l={0.36} h={0.2} y={0.1 + H + 0.12} color="#b4553a" />
          </group>
        </group>
      )}
      {/* scaffolding poles while it goes up */}
      {k > 0.02 && k < 0.95 &&
        [-1, 1].map((sx) =>
          [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * (W / 2 + 0.12), 0.5, sz * (D / 2 + 0.12)]} s={[0.03, 1.0, 0.03]} c="#a88a5a" />),
        )}
      {lit > 0.02 &&
        Array.from({length: 8}, (_, i) => (
          <Glow key={i} p={[-W / 2 + 0.2 + i * ((W - 0.4) / 7), 0.32 + (i % 2) * 0.36, -D / 2 - 0.02]} r={0.04} o={lit * 0.8} />
        ))}
      {Array.from({length: BUILDERS}, (_, i) => {
        const b = builderAt(i, t, Y);
        if (!b) return null;
        return (
          <group key={i} position={[b.x - ABHAI[0], 0, b.z - ABHAI[1]]} rotation-y={b.rot} scale={0.28}>
            <Walker step={b.step} i={i} load={i % 2 === 0} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the herb garden (the hospital era)
const Herbs: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = herbK(Y);
  if (k < 0.02) return null;
  const [gx, gz] = HERB_GARDEN;
  const HERB = ['#6fae4a', '#9cc455', '#4f8f3a', '#b8c860', '#5aa04a'];
  return (
    <group>
      {/* five beds of different herbs, laid out row by row */}
      {Array.from({length: 5}, (_, r) => {
        const rk = smooth((k - r * 0.12) / 0.4);
        if (rk < 0.02) return null;
        return (
          <group key={r} position={[gx, 0, gz - 0.9 + r * 0.45]} scale={[rk, 1, 1]}>
            <Box p={[0, 0.03, 0]} s={[3.0, 0.06, 0.3]} c="#7a5a3a" />
            {Array.from({length: 12}, (_, j) => (
              <mesh key={j} position={[-1.38 + j * 0.25, 0.1, 0]} scale={[0.1, 0.08 + 0.03 * hash(r * 12 + j), 0.1]} castShadow>
                <icosahedronGeometry args={[1, 0]} />
                <meshStandardMaterial color={HERB[r]} roughness={0.85} flatShading />
              </mesh>
            ))}
          </group>
        );
      })}
      {/* the drying racks: trays of yellow turmeric and green leaves on frames, east of the beds */}
      {[0, 1, 2].map((i) => (
        <group key={i} position={[gx + 2.0, 0, gz - 0.7 + i * 0.6]} scale={[1, k, 1]}>
          {[-1, 1].map((s) => (
            <Box key={s} p={[s * 0.25, 0.14, 0]} s={[0.03, 0.28, 0.03]} c="#8a6a3a" />
          ))}
          <Box p={[0, 0.28, 0]} s={[0.6, 0.03, 0.34]} c={i === 1 ? '#e0b030' : '#7aa84a'} />
          <Box p={[0, 0.16, 0]} s={[0.6, 0.03, 0.34]} c={i === 0 ? '#c9a24a' : '#5f9a3a'} />
        </group>
      ))}
      {Array.from({length: HERB_WORKERS}, (_, i) => {
        const w = herbWorkerAt(i, t);
        return (
          <group key={i} position={[w.x, 0, w.z]} rotation-y={w.rot} scale={0.26 * k}>
            <Walker step={w.step} i={i % 2 ? 0 : 1} load={i % 3 === 0} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the forest on the north edge: elephants, hornbills
const Forest: React.FC<{t: number}> = ({t}) => {
  const k = beatK('forest', t);
  if (k < -0.12 || k > 1.2) return null;
  return (
    <group>
      {Array.from({length: WILD_ELEPHANTS}, (_, i) => {
        const e = wildElephantAt(i, t);
        if (!e) return null;
        return (
          <group key={i} position={[e.x, 0, e.z]} rotation-y={e.rot} scale={e.calf ? 0.32 : 0.5}>
            <Elephant step={Math.sin(e.step * 3)} color="#6f6a64" />
          </group>
        );
      })}
      {Array.from({length: HORNBILLS}, (_, i) => {
        const h = hornbillAt(i, t);
        if (!h) return null;
        return (
          <group key={i} position={[h.x, h.y, h.z]} rotation-y={Math.PI / 2} scale={0.5}>
            <mesh scale={[0.25, 0.25, 0.7]}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshStandardMaterial color="#1e1e1e" />
            </mesh>
            <mesh position={[0, 0.08, 0.75]} rotation-x={Math.PI / 2}>
              <coneGeometry args={[0.1, 0.5, 6]} />
              <meshStandardMaterial color="#e8c030" />
            </mesh>
            <Box p={[0, 0, -0.85]} s={[0.3, 0.06, 0.5]} c="#f1ece0" />
            {[-1, 1].map((s) => (
              <group key={s} position={[s * 0.2, 0.05, 0]} rotation-z={s * h.flap * 0.6}>
                <Box p={[s * 0.6, 0, 0]} s={[1.1, 0.04, 0.5]} c="#1e1e1e" />
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: candles round the Bodhi tree
const Candles: React.FC<{t: number; night: number}> = ({t, night}) => {
  const k = bodhiK(t) * (t > 59.4 ? 0 : 1);
  if (k < 0.02) return null;
  const o = k * Math.max(0.5, night);
  return (
    <group>
      {Array.from({length: CIRCLERS}, (_, i) => {
        const c = circlerAt(i, t);
        return (
          <group key={i} position={[c.x, 0.16, c.z]} rotation-y={c.rot}>
            <group scale={0.26 * k}>
              <Walker step={c.step} i={i % 2 ? 0 : 2} />
            </group>
            <Glow p={[0.12, 0.34, 0.05]} r={0.06 * (0.85 + 0.15 * Math.sin(t * 11 + i))} o={o} />
          </group>
        );
      })}
    </group>
  );
};

export const PrachinburiLandmarks: React.FC<LandmarkProps> = ({Y, t, night}) => (
  <group>
    <Hero t={t} />
    <StandingTree t={t} Y={Y} night={night} />
    <Moat t={t} Y={Y} night={night} />
    <Diggers t={t} Y={Y} />
    <Morakot t={t} Y={Y} night={night} />
    <Pilgrims t={t} />
    <Movers t={t} />
    <Mansion t={t} Y={Y} night={night} />
    <Herbs t={t} Y={Y} />
    <Forest t={t} />
    <Candles t={t} night={night} />
    {/* the cover's ground: a pale field under the tree, fading as it sinks */}
    {t < 4.2 && (
      <mesh position={[TREE[0] + 0.5, 0.02, TREE[1] - 2.5]} rotation-x={-Math.PI / 2} scale={[13, 7, 1]} receiveShadow>
        <circleGeometry args={[1, 40]} />
        <meshStandardMaterial color="#b9a874" roughness={1} transparent opacity={1 - smooth((t - 2.8) / 1.2)} depthWrite={false} />
      </mesh>
    )}
  </group>
);
