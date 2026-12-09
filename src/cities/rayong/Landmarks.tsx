import React from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {Elephant, HipRoof, SmallChedi} from '../../engine/parts';
import {Mermaid, Splash} from './Cover';
import {
  BARGE_LINE, CAMP, COLUMNS, FISH_BOATS, GUESTS, JOINERS, LANDING, PIPE_ON, PORTERS, SHOPS, SOLDIERS, STACKS, STATUE_S, TANKS,
  TRADE_BOATS, VISITORS, WALKERS, WORKERS, along, campK, fadeAfter, workerK, clamp01, estateK, ferryAt, fishBoatAt, flareK, floatsTo, guestK, jettyK, mermaidK,
  FIN_AT, pipeBargeAt, pipeK, plantK, porterAt, sametFerryAt, shopK, smooth, soldierAt, splashK, statueK, tankerAt, tradeBoatAt, visitorAt,
  walkerAt, workerAt, joinerAt,
} from './actors';
import {
  GAS_LANDING, GAS_PLANT, ISLANDS, JETTY, MERMAID_AT, MERMAID_S, MERMAID_YAW, MTP, SAI_KAEW, SAMET_PIER, SEA, STATUE, TAKSIN_SHRINE, WAT_LUM,
} from './places';

type P = [number, number];
const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const SEA_C = '#2f86b0';
const WHITE = '#f1ede2';
const INDIGO = '#2e3a6b';
const UNDYED = '#d8c9a6';
const SAFFRON = '#d98a2a';
const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO];

export const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number; e?: string; ei?: number}> = ({
  p,
  s,
  c,
  r = 0,
  e,
  ei = 0.6,
}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} emissive={e ?? '#000000'} emissiveIntensity={e ? ei : 0} />
  </mesh>
);

// ------------------------------------------------------------------ the sea: one flat shape, เกาะเสม็ด cut out of it
const shapeOf = (pts: P[], holes: P[][] = []) => {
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
export const SEA_SHAPE = shapeOf(
  SEA,
  ISLANDS.map((i) => i.poly),
);
export const FlatWater: React.FC<{shape: THREE.Shape; y?: number; color?: string}> = ({shape, y = 0, color = SEA_C}) => (
  <mesh position={[0, -1.3 + y, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth: 1.4, bevelEnabled: false}]} />
    <meshStandardMaterial color={color} roughness={0.12} metalness={0.25} />
  </mesh>
);

// ------------------------------------------------------------------ people
/** a person, ~1 unit tall at scale 1: legs, a body in `c`, a head; `step` swings the legs */
const Figure: React.FC<{c: string; step?: number; hat?: string; arm?: number; spear?: boolean}> = ({c, step = 0, hat, arm, spear}) => {
  const a = Math.sin(step * Math.PI * 2) * 0.45;
  return (
    <group>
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
          <coneGeometry args={[0.16, 0.1, 8]} />
          <meshStandardMaterial color={hat} roughness={0.8} />
        </mesh>
      )}
      {arm !== undefined && (
        <mesh position={[0.16, 0.8, 0]} rotation-z={-0.3 - arm}>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 5]} />
          <meshStandardMaterial color="#8a5a3a" />
        </mesh>
      )}
      {spear && (
        <mesh position={[0.2, 0.75 + (arm ?? 0) * 0.3, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 1.5, 4]} />
          <meshStandardMaterial color="#5a3a22" />
        </mesh>
      )}
    </group>
  );
};
/** a parasol at people scale */
const Parasol: React.FC<{c?: string; h?: number}> = ({c = '#e8c040', h = 1.4}) => (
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

// ------------------------------------------------------------------ boats (at the river's scale: 80 m wide river, boats ~1 unit)
/** a plank boat, bow to +z, length L */
const PlankBoat: React.FC<{L?: number; c?: string; canopy?: string; crew?: number; step?: number; pole?: boolean}> = ({
  L = 1.1,
  c = '#6b4325',
  canopy,
  crew = 1,
  step = 0,
  pole,
}) => (
  <group>
    <Box p={[0, 0.07, 0]} s={[L * 0.3, 0.14, L]} c={c} />
    <Box p={[0, 0.1, L * 0.52]} s={[L * 0.16, 0.18, L * 0.1]} c={c} />
    <Box p={[0, 0.1, -L * 0.52]} s={[L * 0.16, 0.18, L * 0.1]} c={c} />
    {canopy && <Box p={[0, 0.34, -L * 0.08]} s={[L * 0.32, 0.18, L * 0.42]} c={canopy} />}
    {Array.from({length: crew}, (_, i) => (
      <group key={i} position={[0, 0.12, -L * 0.38 + i * 0.25]} scale={0.32}>
        <Figure c={CLOTHES[i % 3]} />
        {pole && i === 0 && (
          <mesh position={[0.4, 0.6, 0]} rotation-z={-0.4 + Math.sin(step * 4) * 0.15}>
            <cylinderGeometry args={[0.03, 0.03, 2.6, 4]} />
            <meshStandardMaterial color="#5a3a22" />
          </mesh>
        )}
      </group>
    ))}
  </group>
);
/** a cargo boat with a matting roof (เรือแจว / เรือสินค้า), ~1.2 units */
const CargoBoat: React.FC<{load?: number; step?: number}> = ({load = 1, step = 0}) => (
  <group>
    <PlankBoat L={1.25} c="#5a3a22" crew={1} pole step={step} />
    <mesh position={[0, 0.3, 0.05]} rotation-z={Math.PI / 2}>
      <cylinderGeometry args={[0.2, 0.2, 0.36, 10, 1, false, 0, Math.PI]} />
      <meshStandardMaterial color="#b89a64" side={THREE.DoubleSide} roughness={0.9} />
    </mesh>
    {load > 0.5 &&
      [0.3, 0.44].map((z) => (
        <mesh key={z} position={[0, 0.22, z]}>
          <cylinderGeometry args={[0.07, 0.06, 0.14, 8]} />
          <meshStandardMaterial color="#7a4a2a" roughness={0.6} />
        </mesh>
      ))}
  </group>
);
/** a fishing boat of the gulf (เรือประมง), ~1.6 units, with its wheelhouse */
const FishBoat: React.FC<{c?: string}> = ({c = '#2f6fb0'}) => (
  <group>
    <Box p={[0, 0.12, 0]} s={[0.46, 0.24, 1.6]} c={c} />
    <Box p={[0, 0.18, 0.78]} s={[0.3, 0.3, 0.12]} c={c} />
    <Box p={[0, 0.4, -0.3]} s={[0.34, 0.28, 0.4]} c={WHITE} />
    <mesh position={[0, 0.7, 0.2]}>
      <cylinderGeometry args={[0.02, 0.02, 0.8, 4]} />
      <meshStandardMaterial color="#4a3020" />
    </mesh>
  </group>
);
/** a ferry to เกาะเสม็ด, ~2 units, a roofed deck */
const Ferry: React.FC = () => (
  <group>
    <Box p={[0, 0.16, 0]} s={[0.7, 0.32, 2.1]} c="#e8e0d0" />
    <Box p={[0, 0.2, 1.05]} s={[0.4, 0.3, 0.14]} c="#e8e0d0" />
    <Box p={[0, 0.5, -0.1]} s={[0.66, 0.06, 1.5]} c="#2f6fb0" />
    {[-0.3, 0.3].map((x) =>
      [-0.7, 0.5].map((z) => <Box key={`${x}${z}`} p={[x, 0.38, z]} s={[0.04, 0.2, 0.04]} c="#4a4a4a" />),
    )}
    {Array.from({length: 6}, (_, i) => (
      <group key={i} position={[(i % 2 ? 0.15 : -0.15), 0.32, -0.6 + Math.floor(i / 2) * 0.45]} scale={0.24}>
        <Figure c={['#f2f2f2', '#3a6ab0', '#e8b030', '#c84a4a'][i % 4]} />
      </group>
    ))}
  </group>
);
/** a deck on piers over the water, from a to b */
const Deck: React.FC<{a: P; b: P; w: number; k?: number; c?: string}> = ({a, b, w, k = 1, c = '#b8ad98'}) => {
  if (k < 0.02) return null;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * k;
  const r = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(2, Math.round(len / 1.2));
  return (
    <group position={[a[0], 0, a[1]]} rotation-y={r}>
      <Box p={[0, 0.42, len / 2]} s={[w, 0.1, len]} c={c} />
      {Array.from({length: n + 1}, (_, i) =>
        [-1, 1].map((s) => <Box key={`${i}${s}`} p={[s * w * 0.4, 0.1, (i / n) * len]} s={[0.1, 0.65, 0.1]} c="#6e665a" />),
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the cover: the mermaid at legend scale
const CoverMermaid: React.FC<{t: number}> = ({t}) => {
  const k = mermaidK(t);
  if (k < 0.02) return null;
  return (
    <group>
      <group position={[MERMAID_AT[0], 0, MERMAID_AT[1]]} rotation-y={MERMAID_YAW} scale={k}>
        <Mermaid t={t} S={MERMAID_S} />
      </group>
      <group position={[FIN_AT[0], 0, FIN_AT[1]]}>
        <Splash k={splashK(t)} R={MERMAID_S * 0.3} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ วัดลุ่ม and Phraya Tak's camp (early 1767)
const Ubosot: React.FC<{w: number; l: number; c?: string; roof?: string}> = ({w, l, c = WHITE, roof = '#9a3a2a'}) => (
  <group>
    <Box p={[0, 0.1, 0]} s={[w * 1.2, 0.2, l * 1.15]} c="#d8cfc0" />
    <Box p={[0, 0.55, 0]} s={[w, 0.7, l]} c={c} />
    <HipRoof w={w * 1.15} l={l * 1.12} h={0.65} y={0.9} color={roof} />
  </group>
);
const WatLum: React.FC<{Y: number}> = ({Y}) => (
  <group>
    <group position={[WAT_LUM[0], 0, WAT_LUM[1]]} rotation-y={0.1}>
      <Ubosot w={0.9} l={1.6} />
    </group>
    <SmallChedi pos={[WAT_LUM[0] - 1.0, 0, WAT_LUM[1] + 0.4]} scale={0.5} k={1} color="#ece6d8" />
    {/* the shrine of King Taksin in the wat's grounds (modern) */}
    {Y > 1960 && (
      <group position={[TAKSIN_SHRINE[0], 0, TAKSIN_SHRINE[1]]}>
        <Ubosot w={0.5} l={0.6} c="#f2e6c0" roof="#c8402a" />
      </group>
    )}
  </group>
);
const LeanTo: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={k}>
      {[[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.2], [0.3, 0.2]].map(([x, z], j) => (
        <Box key={j} p={[x, 0.22, z]} s={[0.05, 0.44, 0.05]} c="#5a3a22" />
      ))}
      <mesh position={[0, 0.5, 0]} rotation-y={Math.PI / 4}>
        <coneGeometry args={[0.55, 0.32, 4]} />
        <meshStandardMaterial color="#b89a64" roughness={0.95} />
      </mesh>
    </group>
  );
const TaksinCamp: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const f = fadeAfter('taksin', t);
  if (Y < 1760 || Y > 1790 || f < 0.02) return null;
  return (
    <group>
      {CAMP.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} rotation-y={j * 0.4}>
          <LeanTo k={campK(j, t, Y) * f} />
        </group>
      ))}
      {Array.from({length: SOLDIERS}, (_, i) => {
        const p = soldierAt(i, t);
        if (!p) return null;
        if (i === 0)
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.38 * f}>
              <Elephant step={t * 1.2} howdah color="#76726d" />
              <group position={[0, 2.1, -0.1]} scale={1.1}>
                <Figure c="#e8d8a8" hat="#c8a040" />
              </group>
              <group position={[0.3, 2.1, -0.4]}>
                <Parasol c="#f2c230" h={2.4} />
              </group>
            </group>
          );
        const lift = p.drill > 0.5 ? Math.abs(Math.sin(t * 3 + (i % 2) * 1.2)) : 0;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * f}>
            <Figure c={i % 3 === 0 ? '#7a2a22' : i % 3 === 1 ? INDIGO : UNDYED} step={p.drill > 0.5 ? 0 : t * 1.6 + i * 0.3} arm={lift} spear />
          </group>
        );
      })}
      {Array.from({length: JOINERS}, (_, i) => {
        const p = joinerAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p[0], 0, p[1]]} rotation-y={Math.PI} scale={0.42 * f}>
            <Figure c={CLOTHES[i % 3]} step={t * 1.6 + i} />
          </group>
        );
      })}
      {/* the camp's banner by the wat */}
      <group position={[1.0, 0, -1.0]} scale={f}>
        <Box p={[0, 0.9, 0]} s={[0.03, 1.8, 0.03]} c="#4a3020" />
        <Box p={[0.2, 1.6, 0]} s={[0.4, 0.3, 0.02]} c="#c8102e" />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ Sunthorn Phu walks through (ราว 2349)
const PoetWalk: React.FC<{t: number}> = ({t}) => {
  const fd = fadeAfter('sunthorn', t);
  if (t < 9.4 || fd < 0.02) return null;
  const f = ferryAt(t);
  return (
    <group>
      <group position={[f.x, 0.02, f.z]} rotation-y={f.rot} scale={fd}>
        <PlankBoat L={1.0} c="#6b4325" crew={1} pole step={t} />
      </group>
      {Array.from({length: WALKERS}, (_, i) => {
        const p = walkerAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, p.boat ? 0.12 : 0, p.z]} rotation-y={p.rot} scale={(p.boat ? 0.34 : 0.48) * fd}>
            <Figure c={i === 3 ? INDIGO : WHITE} step={p.boat ? 0 : t * 1.6 + i * 0.3} hat={i === 3 ? '#b89a64' : undefined} />
            {/* the poet's bundle on a shoulder pole, the pupils' baskets */}
            {i < 3 && <Box p={[0.14, 0.95, -0.1]} s={[0.2, 0.22, 0.2]} c={i === 0 ? '#c8402a' : '#b89a64'} />}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the river town: the shophouses of ยมจินดา
const Shophouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.3, 0]} s={[0.7, 0.6, 0.5]} c={i % 2 ? '#8a6040' : '#9a7048'} />
      <Box p={[0, 0.7, 0]} s={[0.7, 0.2, 0.5]} c={i % 3 ? '#e6dcc6' : '#d8c4a0'} />
      <HipRoof w={0.76} l={0.56} h={0.3} y={0.8} color="#8a4a32" />
      <Box p={[0, 0.22, 0.26]} s={[0.44, 0.4, 0.02]} c="#3a2a1a" />
    </group>
  );
const OldTown: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const fd = fadeAfter('oldtown', t);
  const show = t > 15.4 && fd > 0.02;
  return (
    <group>
      {Y > 1903 &&
        SHOPS.map(([x, z], j) => (
          <group key={j} position={[x, 0, z]} rotation-y={Math.PI - 0.38}>
            <Shophouse k={shopK(j, t, Y)} i={j} />
          </group>
        ))}
      {/* the landing below the street: a deck on piers into the river, the jars of fish sauce stacked by it */}
      {Y > 1903 && Y < 1990 && (
        <group>
          <Deck a={[LANDING[0], LANDING[1] - 0.1]} b={[LANDING[0] + 0.05, LANDING[1] + 0.5]} w={0.4} />
          {Array.from({length: 8}, (_, i) => (
            <mesh key={i} position={[LANDING[0] - 0.75 + (i % 4) * 0.16, 0.08, LANDING[1] - 0.15 - Math.floor(i / 4) * 0.16]}>
              <cylinderGeometry args={[0.07, 0.06, 0.16, 8]} />
              <meshStandardMaterial color="#7a4a2a" roughness={0.6} />
            </mesh>
          ))}
        </group>
      )}
      {show &&
        Array.from({length: TRADE_BOATS}, (_, i) => {
          const p = tradeBoatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={fd}>
              <CargoBoat step={t + i} />
            </group>
          );
        })}
      {show &&
        Array.from({length: PORTERS}, (_, i) => {
          const p = porterAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * fd}>
              <Figure c={CLOTHES[i % 3]} step={t * 1.8 + i} />
              <mesh position={[0, 1.12, 0]}>
                <cylinderGeometry args={[0.16, 0.13, 0.3, 8]} />
                <meshStandardMaterial color="#7a4a2a" roughness={0.6} />
              </mesh>
            </group>
          );
        })}
      {show &&
        Y < 1935 &&
        Array.from({length: 10}, (_, i) => (
          <group key={i} position={[-4.8 + i * 0.5, 0, 0.75 + i * 0.16 + (i % 2) * 0.12]} rotation-y={i * 1.3} scale={0.4 * fd}>
            <Figure c={CLOTHES[i % 3]} step={Math.sin(t + i) * 0.1} hat={i % 4 === 0 ? '#b89a64' : undefined} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ มาบตาพุด: the gas comes ashore (2524), the estate rises
const PipeBarge: React.FC = () => (
  <group>
    <Box p={[0, 0.25, 0]} s={[1.4, 0.5, 3.6]} c="#6c6f72" />
    <Box p={[0.3, 0.75, -1.0]} s={[0.8, 0.5, 0.9]} c="#e8e4dc" />
    {/* the crane and the stinger at the stern that lowers the pipe to the seabed */}
    <mesh position={[-0.4, 1.3, 0.4]} rotation-z={0.5}>
      <cylinderGeometry args={[0.05, 0.05, 2.0, 5]} />
      <meshStandardMaterial color="#e8b030" />
    </mesh>
    <mesh position={[0, 0.2, -2.2]} rotation-x={-0.4}>
      <boxGeometry args={[0.2, 0.12, 1.2]} />
      <meshStandardMaterial color="#e8b030" />
    </mesh>
    {Array.from({length: 5}, (_, i) => (
      <mesh key={i} position={[-0.3, 0.56, -0.2 + i * 0.3]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.07, 0.07, 1.4, 8]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>
    ))}
  </group>
);
const Tank: React.FC<{k: number; r?: number; h?: number}> = ({k, r = 0.65, h = 0.7}) =>
  k < 0.02 ? null : (
    <mesh position={[0, (h * k) / 2, 0]} scale={[1, k, 1]} castShadow>
      <cylinderGeometry args={[r, r, h, 20]} />
      <meshStandardMaterial color="#e6e8e6" roughness={0.5} metalness={0.2} />
    </mesh>
  );
const Column: React.FC<{k: number; h?: number}> = ({k, h = 2.6}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <mesh position={[0, h / 2, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.2, h, 10]} />
        <meshStandardMaterial color="#c8ccd0" metalness={0.5} roughness={0.35} />
      </mesh>
      <Box p={[0.35, h * 0.35, 0]} s={[0.5, h * 0.7, 0.5]} c="#9aa0a6" />
    </group>
  );
const Stack: React.FC<{k: number; h?: number}> = ({k, h = 3.4}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.08, 0.12, h, 8]} />
        <meshStandardMaterial color="#d8d8d8" />
      </mesh>
      {[0.25, 0.75].map((f) => (
        <mesh key={f} position={[0, h * f, 0]}>
          <cylinderGeometry args={[0.09, 0.13, 0.18, 8]} />
          <meshStandardMaterial color="#c8402a" />
        </mesh>
      ))}
    </group>
  );
const Tanker: React.FC = () => (
  <group>
    <Box p={[0, 0.3, 0]} s={[1.1, 0.6, 5.4]} c="#8a2a22" />
    <Box p={[0, 0.65, 0.2]} s={[0.9, 0.1, 4.2]} c="#3a5a3a" />
    <Box p={[0, 1.0, -2.2]} s={[1.0, 0.8, 0.8]} c={WHITE} />
    <mesh position={[0, 1.6, -2.3]}>
      <cylinderGeometry args={[0.12, 0.14, 0.5, 8]} />
      <meshStandardMaterial color="#2a2a2a" />
    </mesh>
  </group>
);
const MapTaPhut: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y < 1979) return null;
  const b = pipeBargeAt(t, Y);
  const pk = pipeK(t, Y);
  const plk = plantK(t, Y);
  const fk = flareK(t, Y);
  const gk = guestK(t, Y);
  const jk = jettyK(t, Y);
  const tk = tankerAt(t, Y);
  const [[ax, az], [bx, bz]] = PIPE_ON;
  const plen = Math.hypot(bx - ax, bz - az) * pk;
  const flick = 0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 7.3);
  const gf = fadeAfter('gas', t);
  return (
    <group>
      {/* the pipe-laying barge and the line of floats behind it */}
      {b && gf > 0.02 && (
        <group position={[b.x, 0.02, b.z]} rotation-y={b.rot} scale={gf}>
          <PipeBarge />
        </group>
      )}
      {Y < 1984 &&
        gf > 0.02 &&
        Array.from({length: 14}, (_, i) => {
          const d = floatsTo(t) - 2.4 - i * 1.1;
          if (d < 0) return null;
          const p = along(BARGE_LINE, d);
          return (
            <mesh key={i} position={[p.x, 0.12, p.z]} scale={gf}>
              <sphereGeometry args={[0.16, 8, 6]} />
              <meshStandardMaterial color="#e8702a" roughness={0.5} />
            </mesh>
          );
        })}
      {/* the pipe hauled up the beach to the plant */}
      {pk > 0.02 && (
        <mesh position={[ax + ((bx - ax) * pk) / 2, 0.14, az + ((bz - az) * pk) / 2]} rotation-y={Math.atan2(bx - ax, bz - az)} rotation-order="YXZ">
          <boxGeometry args={[0.22, 0.22, Math.max(0.05, plen)]} />
          <meshStandardMaterial color="#3a3a3a" roughness={0.6} />
        </mesh>
      )}
      {/* the workers hauling it */}
      {Array.from({length: WORKERS}, (_, i) => {
        const p = workerAt(i, t);
        if (!p || workerK(t) < 0.02) return null;
        return (
          <group key={i} position={[p[0], 0, p[1]]} rotation-y={Math.PI} scale={0.42 * workerK(t)}>
            <Figure c="#e8702a" hat="#f2f2f2" step={t * 1.6 + i} />
          </group>
        );
      })}
      {/* the separation plant: tanks, a column, the flare stack (lit when the valve opens) */}
      <group position={[GAS_PLANT[0], 0, GAS_PLANT[1]]}>
        {[[0, 0], [1.5, 0.2], [0.8, -1.4]].map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <Tank k={plk} r={0.55} />
          </group>
        ))}
        <group position={[-1.4, 0, 0.6]}>
          <Column k={plk} h={2.2} />
        </group>
        <group position={[-1.4, 0, -0.6]}>
          <Stack k={plk} h={2.4} />
          {fk > 0.02 && (
            <mesh position={[0, 2.4 + 0.35 * fk, 0]} scale={[fk, fk * flick, fk]}>
              <coneGeometry args={[0.18, 0.7, 10]} />
              <meshBasicMaterial color="#ffb040" toneMapped={false} />
            </mesh>
          )}
        </group>
      </group>
      {/* the valve ceremony on the beach: a white tent, the guests */}
      {gk > 0.02 && (
        <group position={[GAS_LANDING[0] - 1.6, 0, GAS_LANDING[1] - 1.6]} scale={gk}>
          <Box p={[0, 0.5, 0]} s={[1.6, 0.06, 1.0]} c={WHITE} />
          {[[-0.7, -0.4], [0.7, -0.4], [-0.7, 0.4], [0.7, 0.4]].map(([x, z], j) => (
            <Box key={j} p={[x, 0.25, z]} s={[0.04, 0.5, 0.04]} c="#9a9a9a" />
          ))}
          {Array.from({length: GUESTS}, (_, i) => (
            <group key={i} position={[-0.9 + (i % 7) * 0.3, 0, 0.8 + Math.floor(i / 7) * 0.35]} rotation-y={Math.PI} scale={0.4}>
              <Figure c={['#f2f2f2', '#3a4a6a', '#e8e0c8'][i % 3]} />
            </group>
          ))}
        </group>
      )}
      {/* the estate: tanks, columns and stacks across the block; the jetty and a tanker at its head */}
      {TANKS.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]}>
          <Tank k={estateK(j, TANKS.length, t, Y)} />
        </group>
      ))}
      {COLUMNS.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]}>
          <Column k={estateK(j + 4, COLUMNS.length + 4, t, Y)} />
        </group>
      ))}
      {STACKS.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]}>
          <Stack k={estateK(j + 2, STACKS.length + 2, t, Y)} />
        </group>
      ))}
      {Y > 1982.5 && estateK(0, 1, t, Y) > 0.02 && (
        <Box p={[(MTP.x0 + MTP.x1) / 2, 0.02, (MTP.z0 + MTP.z1) / 2]} s={[MTP.x1 - MTP.x0, 0.04, MTP.z1 - MTP.z0]} c="#9a978e" />
      )}
      <Deck a={JETTY[0]} b={JETTY[1]} w={0.5} k={jk} />
      {jk > 0.98 && <Deck a={[JETTY[1][0] - 2.4, JETTY[1][1]]} b={[JETTY[1][0] + 2.4, JETTY[1][1]]} w={0.6} />}
      {tk && (
        <group position={[tk.x, 0.02, tk.z]} rotation-y={tk.rot}>
          <Tanker />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the gulf today: the fishing boats out of the mouth
const Fleet: React.FC<{t: number; Y: number}> = ({t, Y}) =>
  Y < 1960 ? null : (
    <group>
      {Array.from({length: FISH_BOATS}, (_, i) => {
        const p = fishBoatAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot}>
            <FishBoat c={['#2f6fb0', '#c8402a', '#2f9a5a'][i % 3]} />
          </group>
        );
      })}
    </group>
  );
/** the sails of the gulf before the town grows, so the sea is not empty in the cover and the early beats */
const OffingSails: React.FC<{t: number}> = ({t}) => (
  <group>
    {[[-24, 34], [-6, 40], [14, 42], [30, 50], [-40, 30]].map(([x, z], i) => (
      <group key={i} position={[x + Math.sin(t * 0.2 + i) * 0.6, 0.02, z]} rotation-y={0.4 + i} scale={1.2}>
        <PlankBoat L={1.6} c="#7a4a2a" crew={2} />
        <mesh position={[0.03, 1.05, 0]} rotation-y={Math.PI / 2}>
          <planeGeometry args={[1.1, 1.2]} />
          <meshStandardMaterial color={i % 2 ? '#d8c9a6' : '#c86a3a'} side={THREE.DoubleSide} roughness={0.9} />
        </mesh>
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ the payoff: หาดทรายแก้ว on เกาะเสม็ด
/** เกาะเสม็ด's forested hills (the engine's random trees fall mostly in the sea's clearings on so narrow an island) */
const SAMET_TREES: P[] = [
  [41.2, 55.0], [42.6, 55.6], [41.4, 57.0], [42.8, 57.6], [44.0, 57.0], [40.8, 58.8], [42.2, 59.4], [43.8, 59.6], [41.8, 61.2],
  [43.2, 61.6], [42.6, 63.4], [44.4, 61.0], [43.6, 56.2], [40.6, 56.4],
];
const IslandTrees: React.FC<{terrainH: LandmarkProps['terrainH']}> = ({terrainH}) => (
  <group>
    {SAMET_TREES.map(([x, z], i) => {
      const y = terrainH(x, z);
      const s = 0.8 + hash(i + 40) * 0.5;
      return (
        <group key={i} position={[x, y, z]} scale={s}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 0.6, 5]} />
            <meshStandardMaterial color="#5a3a22" />
          </mesh>
          <mesh position={[0, 0.95, 0]} castShadow>
            <icosahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial color={i % 3 ? '#3f8a3a' : '#2f7a36'} flatShading roughness={0.9} />
          </mesh>
        </group>
      );
    })}
  </group>
);
const SaiKaew: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const sk = statueK(Y);
  return (
    <group>
      {Y > 1985 && <Deck a={SAMET_PIER[0]} b={SAMET_PIER[1]} w={0.5} />}
      {/* the mermaid on her rock (the cover's giant at a statue's size: the callback) and Phra Aphai Mani with his pipe */}
      {sk > 0.02 && (
        <group position={[STATUE[0], 0, STATUE[1]]} rotation-y={2.62} scale={sk}>
          <Mermaid t={t} S={STATUE_S} done tools={false} />
        </group>
      )}
      {sk > 0.02 && (
        <group position={[STATUE[0] - 0.9, 0, STATUE[1] + 0.6]} rotation-y={2.6} scale={sk * 0.9}>
          <Box p={[0, 0.15, 0]} s={[0.5, 0.3, 0.5]} c="#8d877c" />
          <group position={[0, 0.3, 0]}>
            <Figure c="#c8a040" hat="#c8a040" arm={1.1} />
          </group>
        </group>
      )}
      {Y > 1990 &&
        Array.from({length: 2}, (_, i) => {
          const p = sametFerryAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot}>
              <Ferry />
            </group>
          );
        })}
      {Y > 2012 &&
        Array.from({length: VISITORS}, (_, i) => {
          const [x, z] = visitorAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(STATUE[0] - x, STATUE[1] - z)} scale={0.36}>
              <Figure c={['#f2f2f2', '#3a6ab0', '#e8b030', '#c84a4a', '#2f9a5a'][i % 5]} step={Math.sin(t + i) * 0.1} />
            </group>
          );
        })}
      {/* beach umbrellas along the sand */}
      {Y > 1995 &&
        Array.from({length: 7}, (_, i) => (
          <group key={i} position={[SAI_KAEW[0] - 0.2 + (i % 2) * 0.4, 0, SAI_KAEW[1] - 0.8 + i * 0.32]} scale={0.3}>
            <Parasol c={['#e8402a', '#2f6fb0', '#f2c230'][i % 3]} h={1.1} />
          </group>
        ))}
    </group>
  );
};

export const RayongLandmarks: React.FC<LandmarkProps> = ({Y, t, terrainH}) => (
  <group>
    <FlatWater shape={SEA_SHAPE} />
    <IslandTrees terrainH={terrainH} />
    <CoverMermaid t={t} />
    {Y < 1960 && <OffingSails t={t} />}
    <WatLum Y={Y} />
    <TaksinCamp t={t} Y={Y} />
    <PoetWalk t={t} />
    <OldTown t={t} Y={Y} />
    <MapTaPhut t={t} Y={Y} />
    <Fleet t={t} Y={Y} />
    <SaiKaew t={t} Y={Y} />
  </group>
);

// keep tree-shaking quiet about helpers used only in some eras
void SAFFRON;
void smooth;
void clamp01;
