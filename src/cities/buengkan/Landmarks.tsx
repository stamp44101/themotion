import React from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {Walker} from '../nan/figures';
import {LongBoat} from '../nongkhai/Boat';
import {Person, PhuTok} from './PhuTok';
import {
  BRIDGE_CARS, BRIDGE_LEN, BURSTS, CANOES, FERRIES, FLOTILLA, FLOTILLA_LEN, FOUND_HOUSES, OFFICIALS, PARADE, PLANTERS,
  PLOT_COLS, PLOT_ROWS, PORTERS, WALKERS, beatK, bridgeCarAt, burstAt, canoeAt, ferryAt, flotillaAt, foundHouseK, monkAt,
  LAO_HOUSES, PIER_STALLS, laoHouseK, officeK, officialAt, paradeAt, pierMarketK, planterAt, porterAt, salaK, seedAt, seedK, smooth, spanK, tokFront, walkerAt,
} from './actors';
import {BRIDGE, CLOCK, FIRST_RUBBER, GARDENS, LAKES, MEKONG, NAM_XAN, OFFICE, PHU_TOK, PIER, TOK_H, TOK_R} from './places';

const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const WATER = '#4f8f9e';

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);

/** a flat shape from a polygon in world x/z */
const shapeOf = (pts: [number, number][]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
const Flat: React.FC<{shape: THREE.Shape; top?: number; depth?: number; color: string; rough?: number; metal?: number}> = ({
  shape,
  top = 0.1,
  depth = 1.4,
  color,
  rough = 0.12,
  metal = 0.25,
}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={color} roughness={rough} metalness={metal} />
  </mesh>
);
const MEKONG_SHAPE = shapeOf(MEKONG);
const LAKE_SHAPES = LAKES.map(shapeOf);

/** the Mekong, the Nam Xan and the lakes: flat water cut at the tile's edges */
export const Waters: React.FC = () => (
  <group>
    <Flat shape={MEKONG_SHAPE} color={WATER} />
    {LAKE_SHAPES.map((s, i) => (
      <Flat key={i} shape={s} top={0.08} depth={1.2} color={i === 1 ? '#4d7f74' : '#4a8794'} rough={0.2} metal={0.15} />
    ))}
  </group>
);

/** the Lao road's bridge over the Nam Xan, a deck on piers (the engine bridges only its own rivers) */
const XAN_X = (() => {
  // where the Lao road (0,-19)-(6,-17) crosses the Nam Xan: the centreline segment (3.3,-15.3)-(3.2,-19.8)
  const z = -19 + (3.25 / 6) * 2;
  return [3.25, z] as [number, number];
})();
const XanBridge: React.FC<{Y: number}> = ({Y}) =>
  Y < 1930 ? null : (
    <group position={[XAN_X[0], 0, XAN_X[1]]} rotation-y={Math.atan2(6, 2)}>
      <Box p={[0, 0.32, 0]} s={[0.7, 0.1, 1.8]} c="#cfc8b8" />
      {[-0.6, 0, 0.6].map((z) => (
        <Box key={z} p={[0, 0.14, z]} s={[0.5, 0.28, 0.12]} c="#a8a294" />
      ))}
    </group>
  );

// ------------------------------------------------------------------ Phu Tok: the cover and the callback
const Tok: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const front = tokFront(t, Y);
  const k = beatK('phutok', t);
  const crew = t < 2.5 || (k > -0.05 && k < 1.0);
  return (
    <group position={[PHU_TOK[0], 0, PHU_TOK[1]]}>
      <PhuTok H={TOK_H} R={TOK_R} front={front} t={t} crew={crew} sala={salaK(t, Y)} />
    </group>
  );
};

// ------------------------------------------------------------------ houses, the district office, the pier
/** a Lao house on stilts with a steep hip roof (drawn x1.4 so it reads in the close shots) */
const StiltHouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1.4, 1.4 * k, 1.4]}>
      {[-0.3, 0.3].map((x) => [-0.3, 0.3].map((z) => <Box key={`${x}${z}`} p={[x, 0.2, z]} s={[0.08, 0.4, 0.08]} c="#5b3b22" />))}
      <Box p={[0, 0.6, 0]} s={[0.8, 0.4, 0.8]} c={i % 2 ? '#8a6040' : '#7a5236'} />
      <HipRoof w={0.95} l={0.95} h={0.5} y={0.8} color="#5a4636" />
    </group>
  );
/** the district office: a long wooden hall on low posts, a tin hip roof, a flagpole with the Thai flag */
const Office: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[1.3, 1.3 * k, 1.3]}>
      <Box p={[0, 0.12, 0]} s={[2.2, 0.24, 1.2]} c="#6b4a2e" />
      <Box p={[0, 0.55, 0]} s={[2.0, 0.62, 1.0]} c="#e8dcc0" />
      {[-0.7, 0, 0.7].map((x) => (
        <Box key={x} p={[x, 0.55, 0.51]} s={[0.3, 0.4, 0.02]} c="#3b6e8f" />
      ))}
      <HipRoof w={2.3} l={1.3} h={0.5} y={0.86} color="#9a4a2a" />
      <group position={[0, 0, 1.1]}>
        <Box p={[0, 0.9, 0]} s={[0.04, 1.8, 0.04]} c="#e6e6e6" />
        {['#c8202a', '#f4f4f4', '#2b3a8c', '#f4f4f4', '#c8202a'].map((c, i) => (
          <Box key={i} p={[0.26, 1.72 - i * 0.05, 0]} s={[0.48, 0.05, 0.02]} c={c} />
        ))}
      </group>
    </group>
  );
/** the customs shed at the pier and a floating landing */
const Pier: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0.6, 0.4, 0.9]} s={[1.4, 0.8, 0.9]} c="#efe6d0" r={0.6} />
      <group position={[0.6, 0, 0.9]} rotation-y={0.6}>
        <HipRoof w={1.6} l={1.1} h={0.4} y={0.8} color="#7b3b22" />
      </group>
    </group>
  );
/** a dugout riding on the water: a dark hull with pale gunwales and pointed ends, its deck above the waterline */
const Dugout: React.FC<{L: number; c?: string}> = ({L, c = '#5e3e22'}) => (
  <group position={[0, 0.06, 0]}>
    <mesh position={[0, 0.02, 0]} castShadow>
      <boxGeometry args={[L * 0.2, L * 0.08, L * 0.72]} />
      <meshStandardMaterial color={c} roughness={0.8} />
    </mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[0, 0.02, s * L * 0.43]} rotation-x={s * Math.PI / 2} castShadow>
        <coneGeometry args={[L * 0.1, L * 0.16, 4]} />
        <meshStandardMaterial color={c} roughness={0.8} />
      </mesh>
    ))}
    {[-1, 1].map((s) => (
      <mesh key={`g${s}`} position={[s * L * 0.1, L * 0.045, 0]}>
        <boxGeometry args={[L * 0.02, L * 0.02, L * 0.72]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
    ))}
  </group>
);
const Wake: React.FC<{L: number; n?: number}> = ({L, n = 3}) => (
  <group>
    {Array.from({length: n}, (_, i) => (
      <mesh key={i} position={[0, 0.02, -L * (0.55 + i * 0.18)]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.12 + i * 0.18, 0.2 + i * 0.2, 16, 1, Math.PI * 1.1, Math.PI * 0.8]} />
        <meshBasicMaterial color="#e9f2f2" transparent opacity={0.7 - i * 0.2} toneMapped={false} />
      </mesh>
    ))}
  </group>
);

const Settle: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {t > 2.6 && t < 9.5 &&
      Array.from({length: CANOES}, (_, i) => {
        const p = canoeAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0.12, p.z]} rotation-y={p.rot}>
            <Dugout L={2.4} />
            <group position={[0, 0.18, 0.2]} scale={0.4}>
              <Person i={i} step={0} still />
            </group>
            <Wake L={0.8} n={2} />
          </group>
        ) : null;
      })}
    {t > 2.6 && t < 9.5 &&
      Array.from({length: WALKERS}, (_, i) => {
        const p = walkerAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
            <Walker step={t * 1.6 + i * 0.3} i={i} load={i % 3 === 0} />
          </group>
        ) : null;
      })}
    {FOUND_HOUSES.map(([x, z], j) => (
      <group key={j} position={[x, 0, z]} rotation-y={hash(j) * 0.6 - 0.3 + 0.7}>
        <StiltHouse k={foundHouseK(j, t, Y)} i={j} />
      </group>
    ))}
  </group>
);

const Move: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {t > 8.0 && t < 15.5 &&
      Array.from({length: FLOTILLA}, (_, i) => {
        const p = flotillaAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot}>
            <LongBoat L={FLOTILLA_LEN} t={t} rowers={7} stroke={t * 1.7 + i * 0.3} color={i === 1 ? '#6a2a1a' : '#5e3e22'} band="#d9b24a" />
            {/* the district officer under a white parasol at the stern */}
            <group position={[0, FLOTILLA_LEN * 0.03, -FLOTILLA_LEN * 0.38]}>
              <Box p={[0, 0.2, 0]} s={[0.025, 0.4, 0.025]} c="#d9c9a0" />
              <mesh position={[0, 0.42, 0]}>
                <coneGeometry args={[0.22, 0.08, 12, 1, true]} />
                <meshStandardMaterial color={i === 1 ? '#f4f0e4' : '#c0302a'} side={2} />
              </mesh>
            </group>
            <Wake L={FLOTILLA_LEN} />
          </group>
        );
      })}
    {t > 8.0 && t < 15.5 &&
      Array.from({length: OFFICIALS}, (_, i) => {
        const p = officialAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
            <Walker step={t * 1.6 + i * 0.4} i={i % 2 ? 0 : 4} />
          </group>
        ) : null;
      })}
    <group position={[OFFICE[0], 0, OFFICE[1]]} rotation-y={-0.42}>
      <Office k={officeK(t, Y)} />
    </group>
  </group>
);

const Trade: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = pierMarketK(t, Y);
  return (
    <group>
      <group position={[PIER[0], 0, PIER[1]]}>
        <Pier k={k} />
      </group>
      {k > 0.02 &&
        PIER_STALLS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} scale={[1, k, 1]}>
            <Box p={[0, 0.2, 0]} s={[0.5, 0.06, 0.32]} c="#8a6a44" />
            <Box p={[0, 0.3, 0]} s={[0.03, 0.6, 0.03]} c="#d9c9a0" />
            <mesh position={[0, 0.6, 0]}>
              <coneGeometry args={[0.36, 0.14, 10, 1, true]} />
              <meshStandardMaterial color={['#c0302a', '#e8dcc0', '#2f5f8a', '#d9a521'][i % 4]} side={2} />
            </mesh>
          </group>
        ))}
      {LAO_HOUSES.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} rotation-y={0.5 + j}>
          <StiltHouse k={laoHouseK(Y)} i={j + 1} />
        </group>
      ))}
      {Array.from({length: FERRIES}, (_, i) => {
        const p = ferryAt(i, t, Y);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.1, p.z]} rotation-y={p.rot}>
            <Dugout L={2.2} c={i % 2 ? '#3f5f7a' : '#6a4a2a'} />
            {/* a roof and the goods */}
            <Box p={[0, 0.22, -0.1]} s={[0.36, 0.2, 0.6]} c={['#d8c28a', '#c9763a', '#9bb06a'][i % 3]} />
            <Box p={[0, 0.42, -0.1]} s={[0.42, 0.03, 0.7]} c="#7b5a3a" />
            <group position={[0, 0.02, 0.6]} scale={0.36}>
              <Person i={i + 1} step={0} still />
            </group>
            <Wake L={1.1} n={2} />
          </group>
        );
      })}
      {beatK('trade', t) > -0.1 && beatK('trade', t) < 1.1 &&
        Array.from({length: PORTERS}, (_, i) => {
          const p = porterAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
              <Walker step={t * 1.8 + i * 0.3} i={i + 2} load={p.load} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ rubber: the first plot, the monk, the planters, the gardens
const Seedling: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={k * 1.9}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 0.9, 5]} />
        <meshStandardMaterial color="#7d786c" />
      </mesh>
      <mesh position={[0, 1.0, 0]} scale={[0.38, 0.3, 0.38]} castShadow>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={i % 2 ? '#4f9140' : '#3f7f35'} flatShading />
      </mesh>
    </group>
  );
const FirstPlot: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y < 1956) return null;
  const m = monkAt(t);
  return (
    <group>
      {Array.from({length: PLOT_ROWS * PLOT_COLS}, (_, n) => {
        const r = Math.floor(n / PLOT_COLS);
        const c = n % PLOT_COLS;
        const [x, z] = seedAt(r, c);
        // the middle one is the first tree: it grows on to a full rubber tree
        const first = r === 1 && c === 2;
        const k = seedK(r, c, t, Y);
        return (
          <group key={n} position={[x, 0, z]} scale={first ? 1 + smooth((Y - 1958) / 6) * 0.6 : 1}>
            <Seedling k={k} i={n} />
          </group>
        );
      })}
      {m && (
        <group position={[m.x, 0, m.z]} rotation-y={m.rot} scale={0.44}>
          <Person monk step={beatK('rubber', t) < 0.3 ? t * 1.4 : 0} still={beatK('rubber', t) > 0.3} i={0} />
          {/* the cloth bag of seed on his shoulder */}
          <mesh position={[0.28, 1.0, 0]}>
            <sphereGeometry args={[0.2, 8, 6]} />
            <meshStandardMaterial color="#c79a52" roughness={0.9} />
          </mesh>
        </group>
      )}
      {Array.from({length: PLANTERS}, (_, i) => {
        const p = planterAt(i, t);
        return p ? (
          <group key={i} position={[p[0], 0, p[1]]} rotation-y={Math.PI + i} scale={0.42}>
            <Walker step={t * 1.2 + i} i={i} load={i % 2 === 0} />
          </group>
        ) : null;
      })}
    </group>
  );
};
const GARDEN_TREES = GARDENS.flatMap(([cx, cz, w, d, year], g) => {
  const out: [number, number, number, number][] = [];
  for (let x = -w / 2 + 0.4; x <= w / 2 - 0.3; x += 0.9) for (let z = -d / 2 + 0.4; z <= d / 2 - 0.3; z += 0.9) out.push([cx + x, cz + z, year + g * 0.01, hash(out.length + g * 31)]);
  return out;
}).sort((a, b) => a[2] - b[2]);
const Gardens: React.FC<{Y: number}> = ({Y}) => {
  const trunk = React.useRef<THREE.InstancedMesh>(null);
  const crown = React.useRef<THREE.InstancedMesh>(null);
  React.useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    // only trees already past scale 0.02 are drawn (a zero-scale mesh blacks out the bloom): the list is sorted by year
    let n = 0;
    GARDEN_TREES.forEach(([x, z, year, h], i) => {
      const k = smooth((Y - year) / 6);
      if (k > 0.02) n = i + 1;
      const s = Math.max(0.02, k) * (0.85 + h * 0.3);
      m.compose(new THREE.Vector3(x, 0.55 * s, z), q, new THREE.Vector3(s, s, s));
      trunk.current!.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(x, 1.25 * s, z), q, new THREE.Vector3(0.48 * s, 0.4 * s, 0.48 * s));
      crown.current!.setMatrixAt(i, m);
    });
    trunk.current!.count = n;
    crown.current!.count = n;
    trunk.current!.instanceMatrix.needsUpdate = true;
    crown.current!.instanceMatrix.needsUpdate = true;
  }, [Y]);
  return (
    <group visible={Y > GARDENS[0][4] + 0.2}>
      <instancedMesh ref={trunk} args={[undefined, undefined, GARDEN_TREES.length]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 1.1, 5]} />
        <meshStandardMaterial color="#7d786c" />
      </instancedMesh>
      <instancedMesh ref={crown} args={[undefined, undefined, GARDEN_TREES.length]} castShadow>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#4a8a3c" flatShading />
      </instancedMesh>
    </group>
  );
};

// ------------------------------------------------------------------ the province: the clock tower, the parade, the bursts
const ClockTower: React.FC<{Y: number}> = ({Y}) => {
  const k = smooth((Y - 1985) / 3);
  if (k < 0.02) return null;
  return (
    <group position={[CLOCK[0], 0, CLOCK[1]]} scale={[1, k, 1]}>
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <cylinderGeometry args={[1.1, 1.1, 0.12, 24]} />
        <meshStandardMaterial color="#7fa85a" />
      </mesh>
      <Box p={[0, 0.9, 0]} s={[0.5, 1.7, 0.5]} c="#f2eee4" />
      {[0, Math.PI / 2, Math.PI, -Math.PI / 2].map((a) => (
        <mesh key={a} position={[Math.sin(a) * 0.26, 1.55, Math.cos(a) * 0.26]} rotation-y={a}>
          <circleGeometry args={[0.17, 16]} />
          <meshStandardMaterial color="#fbfbf6" />
        </mesh>
      ))}
      <mesh position={[0, 1.95, 0]} rotation-y={Math.PI / 4}>
        <coneGeometry args={[0.42, 0.4, 4]} />
        <meshStandardMaterial color="#b8401f" flatShading />
      </mesh>
    </group>
  );
};
const FLAG_COLORS = ['#c8202a', '#f4f4f4', '#2b3a8c', '#f2c230'];
const Province: React.FC<{t: number}> = ({t}) => {
  const k = beatK('province', t);
  if (k < -0.15 || k > 1.1) return null;
  return (
    <group>
      {Array.from({length: PARADE}, (_, i) => {
        const p = paradeAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.44}>
            <Walker step={t * 1.8 + i * 0.37} i={i} />
            {i % 2 === 0 && (
              <group position={[0.3, 1.6, 0]}>
                <Box p={[0, 0.6, 0]} s={[0.04, 1.4, 0.04]} c="#dddddd" />
                <Box p={[0, 1.15, 0.3]} s={[0.03, 0.45, 0.6]} c={FLAG_COLORS[(i / 2) % 4]} />
              </group>
            )}
          </group>
        );
      })}
      {Array.from({length: BURSTS}, (_, i) => {
        const b = burstAt(i, t);
        if (!b) return null;
        return (
          <group key={i} position={[b.x, b.y, b.z]}>
            {Array.from({length: 14}, (_, j) => {
              const a = hash(i * 31 + j) * Math.PI * 2;
              const e = hash(i * 7 + j * 3) * 1.2 - 0.2;
              const r = 0.5 + b.u * 2.0;
              return (
                <mesh key={j} position={[Math.cos(a) * r, e * r * 0.6 - b.u * b.u * 0.6, Math.sin(a) * r]} scale={0.15 * (1 - b.u * 0.5)}>
                  <icosahedronGeometry args={[1, 0]} />
                  <meshBasicMaterial color={['#ffd34d', '#ff6a4d', '#f6f2e6', '#7fd0ff'][(i + j) % 4]} toneMapped={false} />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the 5th Friendship Bridge
const Bridge: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = spanK(t, Y);
  if (k < 0.01) return null;
  const [a, b] = BRIDGE;
  const rot = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const half = BRIDGE_LEN / 2;
  const reach = half * k;
  const PIERS = 9;
  return (
    <group position={[a[0], 0, a[1]]} rotation-y={rot}>
      {/* the two halves reaching from the banks, the deck 1.0 above the river */}
      {[0, 1].map((side) => {
        const z0 = side === 0 ? 0 : BRIDGE_LEN - reach;
        return (
          <group key={side} position={[0, 0, z0 + reach / 2]}>
            <Box p={[0, 1.0, 0]} s={[0.8, 0.18, reach]} c="#d6d1c4" />
            {[-1, 1].map((s) => (
              <Box key={s} p={[s * 0.38, 1.16, 0]} s={[0.04, 0.14, reach]} c="#eae6dc" />
            ))}
            <Box p={[0, 1.1, 0]} s={[0.14, 0.03, reach]} c="#6d6458" />
          </group>
        );
      })}
      {Array.from({length: PIERS}, (_, i) => {
        const z = ((i + 0.5) / PIERS) * BRIDGE_LEN;
        const built = z < reach + 0.3 || z > BRIDGE_LEN - reach - 0.3;
        return built ? <Box key={i} p={[0, 0.5, z]} s={[0.55, 1.0, 0.32]} c="#bdb7a8" /> : null;
      })}
      {/* the flags of the two countries at the middle once it meets */}
      {k > 0.98 &&
        [-1, 1].map((s) => (
          <group key={s} position={[s * 0.44, 1.1, half]}>
            <Box p={[0, 0.45, 0]} s={[0.03, 0.9, 0.03]} c="#dddddd" />
            <Box p={[0, 0.8, 0.14 * s]} s={[0.02, 0.18, 0.28]} c={s > 0 ? '#2b3a8c' : '#c8202a'} />
          </group>
        ))}
      {Array.from({length: BRIDGE_CARS}, (_, i) => {
        const p = bridgeCarAt(i, t, Y);
        if (!p) return null;
        const dx = p.x - a[0];
        const dz = p.z - a[1];
        const lz = dx * Math.sin(rot) + dz * Math.cos(rot);
        const lx = dx * Math.cos(rot) - dz * Math.sin(rot);
        return (
          <group key={i} position={[lx, 1.15, lz]} rotation-y={i % 2 ? 0 : Math.PI}>
            <Box p={[0, 0.1, 0]} s={[0.24, 0.17, 0.44]} c={['#d8d8d8', '#c0392b', '#2c3e50', '#f1c40f', '#ecf0f1', '#2980b9'][i % 6]} />
          </group>
        );
      })}
    </group>
  );
};

export const BuengKanLandmarks: React.FC<LandmarkProps> = ({t, Y}) => (
  <group>
    <Waters />
    <XanBridge Y={Y} />
    <Tok t={t} Y={Y} />
    <Settle t={t} Y={Y} />
    <Move t={t} Y={Y} />
    <Trade t={t} Y={Y} />
    <FirstPlot t={t} Y={Y} />
    <Gardens Y={Y} />
    <ClockTower Y={Y} />
    <Province t={t} />
    <Bridge t={t} Y={Y} />
  </group>
);
export {FIRST_RUBBER, NAM_XAN};
