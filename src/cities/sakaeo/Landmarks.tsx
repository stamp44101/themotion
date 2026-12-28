import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Elephant, HipRoof, PRANG, Viharn, lathe} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Cart, Walker} from '../nan/figures';
import {SurinElephant} from '../surin/figures';
import {Dust} from '../suphanburi/warElephant';
import {
  ARMY_ELEPHANTS, ARMY_MEN, CARS, CARTS, CARTS_M, COVER_ROT, COVER_S, CROWD, HALL, MASONS, RAIL_L, SHOPPERS, SLEDGES, TENTS, TRAINS,
  WALKERS, along, armyElephantAt, armyK, armyManAt, beatK, callbackPose, carAt, cartAt, cartK, crewK, crowdAt, crowdK,
  flagK, hallK, heroPose, litK, marketBusyK, marketK, masonAt, platformK, prasatK, pushcartAt, ruinK, shopperAt, sledgeAt,
  smooth, stationK, tentK, trackK, trainHead, trainSteam, walkerAt, walkersK, watK,
} from './actors';
import {BARAY, GATE, MARKET, POND_E, POND_E_C, POND_W, PRASAT, PRASAT_S, RAIL, SQUARE, STATION_HOUSE, WAT} from './places';

type P = [number, number];
const WATER = '#4a86a6';
const LATERITE = '#a0553a';
const SANDSTONE = '#c7a487';
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.88} />
  </mesh>
);
const shapeOf = (pts: P[]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
/** flat water from a polygon, its top at y; matte (roughness >= 0.5) so the glint never blooms */
const FlatWater: React.FC<{shape: THREE.Shape; top: number; depth: number; glow?: number}> = ({shape, top, depth, glow = 0}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={WATER} roughness={0.55} metalness={0.1} emissive="#7fd6e0" emissiveIntensity={glow} />
  </mesh>
);
const PONDS = [shapeOf(POND_E), shapeOf(POND_W)];
const BARAY_SHAPE = shapeOf(BARAY);
const BARAY_C: P = [BARAY.reduce((a, p) => a + p[0], 0) / BARAY.length, BARAY.reduce((a, p) => a + p[1], 0) / BARAY.length];
const Fig: React.FC<{i: number; step?: number; spear?: boolean; load?: boolean; s?: number}> = ({i, step = 0, spear, load, s = 0.3}) => (
  <group scale={s}>
    <Walker step={step} i={i} spear={spear} load={load} still={step === 0} />
  </group>
);
/** a lamp: self-lit, so meshBasic and toneMapped off (CLAUDE.md) */
const Lamp: React.FC<{p: [number, number, number]; k: number; r?: number; c?: string}> = ({p, k, r = 0.05, c = '#ffd27a'}) =>
  k < 0.02 ? null : (
    <mesh position={p} scale={k}>
      <sphereGeometry args={[r, 8, 6]} />
      <meshBasicMaterial color={c} toneMapped={false} />
    </mesh>
  );

// ------------------------------------------------------------------ the giant war elephant (cover and callback)
const GILT = '#d6a443';
const WarGiant: React.FC<{walk: number; stride: number; trunk: number; t: number; glow?: number}> = ({walk, stride, trunk, t, glow = 0}) => (
  <group>
    <SurinElephant walk={walk} stride={stride} trunk={trunk} t={t} />
    {/* the war caparison: a red saddle cloth with a gilt hem, the gilt howdah (สัปคับ) and its tiered red canopy */}
    <mesh position={[0, 2.28, 0.15]} scale={[0.92, 0.5, 0.9]} castShadow>
      <sphereGeometry args={[1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
      <meshStandardMaterial color="#a8261e" roughness={0.85} side={2} />
    </mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[s * 0.86, 1.86, 0.15]} rotation-z={s * 0.18} castShadow>
        <boxGeometry args={[0.05, 0.62, 1.5]} />
        <meshStandardMaterial color="#a8261e" roughness={0.85} />
      </mesh>
    ))}
    {[-1, 1].map((s) => (
      <mesh key={`h${s}`} position={[s * 0.9, 1.56, 0.15]} rotation-z={s * 0.18}>
        <boxGeometry args={[0.06, 0.08, 1.52]} />
        <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.25} emissive="#ffc46a" emissiveIntensity={glow * 0.35} />
      </mesh>
    ))}
    <group position={[0, 2.62, 0.05]}>
      <Box p={[0, 0.14, 0]} s={[0.7, 0.28, 0.8]} c={GILT} />
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.3, 0.55, sz * 0.34]} s={[0.05, 0.6, 0.05]} c={GILT} />),
      )}
      <mesh position={[0, 0.95, 0]} rotation-y={Math.PI / 4} castShadow>
        <coneGeometry args={[0.6, 0.5, 4]} />
        <meshStandardMaterial color="#b8322a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.32, 0]} rotation-y={Math.PI / 4} castShadow>
        <coneGeometry args={[0.3, 0.42, 4]} />
        <meshStandardMaterial color={GILT} roughness={0.55} metalness={0.25} emissive="#ffc46a" emissiveIntensity={glow * 0.35} />
      </mesh>
    </group>
    {/* the mahout on the neck */}
    <group position={[0, 2.5, 0.95]} scale={0.32}>
      <Walker step={0} i={2} still spear />
    </group>
  </group>
);
/** water thrown up from the trunk, in the elephant's frame (it faces +z) */
const Spray: React.FC<{u: number; t: number}> = ({u, t}) =>
  u < 0.02 ? null : (
    <group position={[0, 3.6, 1.9]}>
      {Array.from({length: 14}, (_, i) => {
        const ph = (t * 1.6 + i / 14) % 1;
        const a = i * 2.4;
        return (
          <mesh key={i} position={[Math.cos(a) * ph * 0.7, ph * 1.4 - ph * ph * 1.6, 0.3 + Math.sin(a) * ph * 0.5]} scale={u * (1 - ph) * 0.12 + 0.01}>
            <sphereGeometry args={[1, 6, 5]} />
            <meshStandardMaterial color="#d8f0f4" roughness={0.6} transparent opacity={0.85} />
          </mesh>
        );
      })}
    </group>
  );
/** rings spreading on the pond where the trunk drinks */
const Ripples: React.FC<{at: P; u: number; t: number; r?: number}> = ({at, u, t, r = 0.6}) =>
  u < 0.02 ? null : (
    <group position={[at[0], 0.13, at[1]]}>
      {[0, 0.33, 0.66].map((o) => {
        const ph = (t * 0.9 + o) % 1;
        return (
          <mesh key={o} rotation-x={-Math.PI / 2} scale={0.1 + ph * r}>
            <ringGeometry args={[0.9, 1, 28]} />
            <meshBasicMaterial color="#e8f6f8" transparent opacity={u * (1 - ph) * 0.8} />
          </mesh>
        );
      })}
    </group>
  );

const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.0) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    <group>
      <group position={[h.x, -(1 - h.k) * COVER_S * 3.4, h.z]} rotation-y={h.rot} scale={COVER_S}>
        <WarGiant walk={h.walk} stride={h.stride} trunk={h.trunk} t={t} />
        <Spray u={h.spray * h.k} t={t} />
      </group>
      <Ripples at={POND_E_C} u={h.drink * h.k} t={t} r={1.2} />
      {/* dust from the feet while it walks */}
      {Array.from({length: 6}, (_, i) => {
        const u = ((t * 1.2 + i * 0.17) % 1) * (t < 1.6 ? 1 : 0);
        return (
          <group key={i} position={[h.x + (i % 2 ? 1 : -1) * COVER_S * 0.45, 0, h.z + ((i % 3) - 1) * COVER_S * 0.6]}>
            <Dust u={u} r={0.1 * COVER_S} />
          </group>
        );
      })}
    </group>
  );
};

const Callback: React.FC<{t: number}> = ({t}) => {
  if (t < 46 || t > 54.2) return null;
  const c = callbackPose(t);
  if (c.k < 0.02) return null;
  return (
    <group>
      <group position={[c.x, -(1 - c.k) * COVER_S * 3.4, c.z]} rotation-y={COVER_ROT} scale={COVER_S}>
        <WarGiant walk={0} stride={0} trunk={c.trunk} t={t} glow={c.k} />
        {/* the legend returns softly lit: a warm light over the howdah and one on its flank */}
        <pointLight position={[0, 5.2, 1.2]} intensity={c.k * 1.6} distance={9} color="#ffd59a" />
        <pointLight position={[2.4, 2.6, 2.0]} intensity={c.k * 0.9} distance={7} color="#ffcf8a" />
        <Spray u={c.spray * c.k} t={t} />
      </group>
      {/* a soft warm pool of light on the meadow round its feet. It stays on the ground and fades with k (1.2 s) while the
          giant sinks: inside the sinking group it dropped under the terrain in one frame at 52.6 s */}
      <group position={[c.x, 0.24, c.z]} rotation-y={COVER_ROT} scale={COVER_S}>
        <mesh position={[0, 0, 0.2]} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[2.2, 40]} />
          <meshBasicMaterial color="#ffd89a" transparent opacity={c.k * 0.22} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
      <Ripples at={POND_E_C} u={c.k * smooth((c.trunk - 0.4) / 0.4)} t={t} r={1.2} />
    </group>
  );
};

// ------------------------------------------------------------------ Prasat Sdok Kok Thom (drawn PRASAT_S x real)
const M = PRASAT_S / 100; // world units per real metre
const Prasat: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const tower = useMemo(() => lathe(PRANG, 4), []);
  const k = prasatK(t, Y);
  if (k < 0.02) return null;
  const ruin = ruinK(Y);
  const lit = litK(Y);
  const crew = crewK(t);
  const lat = new THREE.Color(LATERITE).lerp(new THREE.Color('#5d4a3e'), ruin * 0.55).getStyle();
  const sand = new THREE.Color(SANDSTONE).lerp(new THREE.Color('#6d655c'), ruin * 0.55).getStyle();
  // the parts go up in order: the outer wall, the moats, the gallery, the libraries, the tower
  const part = (a: number, b: number) => clamp((k - a) / (b - a));
  const wallK = part(0.0, 0.35) * (1 - ruin * 0.5);
  const galK = part(0.2, 0.55) * (1 - ruin * 0.6);
  const libK = part(0.35, 0.65) * (1 - ruin * 0.5);
  const towK = part(0.45, 1.0) * (1 - ruin * 0.4);
  const moatK = part(0.1, 0.4);
  const OW = 126 * M;
  const OD = 120 * M;
  const CW = 42 * M;
  const CD = 36 * M;
  const glow = lit * night;
  return (
    <group position={[PRASAT[0], 0, PRASAT[1]]}>
      {/* the outer laterite wall (126 x 120 m, 2.5 m high drawn 2x), the east gopura on its axis */}
      {wallK > 0.02 && (
        <group scale={[1, wallK, 1]}>
          <Box p={[0, 0.1, -OD / 2]} s={[OW, 0.2, 0.09]} c={lat} />
          <Box p={[0, 0.1, OD / 2]} s={[OW, 0.2, 0.09]} c={lat} />
          <Box p={[-OW / 2, 0.1, 0]} s={[0.09, 0.2, OD]} c={lat} />
          <Box p={[OW / 2, 0.1, -OD / 4 - 0.2]} s={[0.09, 0.2, OD / 2 - 0.4]} c={lat} />
          <Box p={[OW / 2, 0.1, OD / 4 + 0.2]} s={[0.09, 0.2, OD / 2 - 0.4]} c={lat} />
          <group position={[OW / 2, 0, 0]}>
            <Box p={[0, 0.18, 0]} s={[0.36, 0.36, 0.7]} c={lat} />
            <HipRoof w={0.4} l={0.74} h={0.22} y={0.36} color={sand} />
          </group>
        </group>
      )}
      {/* the laterite causeway east from the gopura toward the baray */}
      {wallK > 0.02 && <Box p={[OW / 2 + 0.9, 0.03, 0]} s={[1.6, 0.06 * wallK, 0.16]} c={lat} />}
      {/* the moats on the four sides of the court (four bars, the east one cut by the path to the gopura) */}
      {moatK > 0.02 && (
        <group scale={[moatK, 1, moatK]}>
          <Box p={[0, 0.03, -CD / 2 - 0.42]} s={[CW + 0.9, 0.06, 0.3]} c={WATER} />
          <Box p={[0, 0.03, CD / 2 + 0.42]} s={[CW + 0.9, 0.06, 0.3]} c={WATER} />
          <Box p={[-CW / 2 - 0.42, 0.03, 0]} s={[0.3, 0.06, CD + 0.3]} c={WATER} />
          <Box p={[CW / 2 + 0.42, 0.03, -CD / 4 - 0.12]} s={[0.3, 0.06, CD / 2 - 0.1]} c={WATER} />
          <Box p={[CW / 2 + 0.42, 0.03, CD / 4 + 0.12]} s={[0.3, 0.06, CD / 2 - 0.1]} c={WATER} />
        </group>
      )}
      {/* the gallery round the court (42 x 36 m) and its east gopura */}
      {galK > 0.02 && (
        <group scale={[1, galK, 1]}>
          {[
            [0, -CD / 2, CW, 0.13],
            [0, CD / 2, CW, 0.13],
          ].map(([x, z, w, d], i) => (
            <group key={i}>
              <Box p={[x, 0.11, z]} s={[w, 0.22, d]} c={sand} />
              <HipRoof w={w} l={d + 0.06} h={0.08} y={0.22} color={lat} />
            </group>
          ))}
          {[-CW / 2, CW / 2].map((x) => (
            <group key={x}>
              <Box p={[x, 0.11, 0]} s={[0.13, 0.22, CD]} c={sand} />
              <HipRoof w={0.19} l={CD} h={0.08} y={0.22} color={lat} />
            </group>
          ))}
          <group position={[CW / 2, 0, 0]}>
            <Box p={[0, 0.17, 0]} s={[0.3, 0.34, 0.44]} c={sand} />
            <HipRoof w={0.34} l={0.48} h={0.2} y={0.34} color={sand} />
          </group>
        </group>
      )}
      {/* the two sandstone libraries east of the tower, on laterite bases */}
      {libK > 0.02 &&
        [-1, 1].map((s) => (
          <group key={s} position={[CW * 0.22, 0, s * CD * 0.3]} scale={[1, libK, 1]}>
            <Box p={[0, 0.04, 0]} s={[0.34, 0.08, 0.22]} c={lat} />
            <Box p={[0, 0.17, 0]} s={[0.28, 0.2, 0.16]} c={sand} />
            <HipRoof w={0.3} l={0.2} h={0.14} y={0.27} color={sand} />
          </group>
        ))}
      {/* the central sanctuary tower (sandstone; its east door, false doors on the other three sides) */}
      {towK > 0.02 && (
        <group position={[-CW * 0.08, 0, 0]}>
          <Box p={[0, 0.06 * towK, 0]} s={[0.5, 0.12 * towK, 0.5]} c={lat} />
          <mesh geometry={tower} position={[0, 0.12, 0]} rotation-y={Math.PI / 4} scale={[0.22, 0.3 * towK, 0.22]} castShadow>
            <meshStandardMaterial color={sand} roughness={0.9} flatShading emissive="#ffb070" emissiveIntensity={glow * 0.35} />
          </mesh>
          <Box p={[0.2, 0.28 * towK, 0]} s={[0.06, 0.24 * towK, 0.12]} c="#3b2a20" />
        </group>
      )}
      {/* fallen blocks while it is a ruin */}
      {ruin > 0.05 &&
        Array.from({length: 14}, (_, i) => (
          <Box key={i} p={[(hash(i) - 0.5) * CW * 1.2, 0.03, (hash(i + 40) - 0.5) * CD * 1.2]} s={[0.1, 0.06 * ruin, 0.07]} c={sand} r={hash(i + 9) * 3} />
        ))}
      {/* the stele (K.235) north-east of the tower */}
      {libK > 0.02 && <Box p={[CW * 0.32, 0.08 * libK, -CD * 0.42]} s={[0.05, 0.16 * libK, 0.03]} c="#7d7870" />}
      {/* the historical park (2560): lamps along the causeway and round the gallery at night */}
      {glow > 0.02 &&
        Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <Lamp key={i} p={[Math.cos(a) * (CW / 2 + 0.75), 0.06, Math.sin(a) * (CD / 2 + 0.75)]} k={glow} r={0.045} />;
        })}
      {glow > 0.02 && [0.3, 0.8, 1.3].map((d, i) => <Lamp key={`c${i}`} p={[OW / 2 + d + 0.2, 0.08, 0.14]} k={glow} r={0.04} />)}
      {glow > 0.02 && <pointLight position={[-CW * 0.08 + 0.9, 0.5, 0]} intensity={glow * 2.2} distance={4} color="#ffc27a" />}
      {/* the builders: the block pile, the masons and the elephants' sledges (only while it is being raised) */}
      {crew > 0.02 && (
        <group position={[-PRASAT[0], 0, -PRASAT[1]]}>
          <group position={[PRASAT[0] - 3.4, 0, PRASAT[1] + 2.2]} scale={crew}>
            {Array.from({length: 12}, (_, i) => (
              <Box key={i} p={[(i % 4) * 0.2 - 0.3, 0.06 + Math.floor(i / 4) * 0.12, ((i * 3) % 4) * 0.14 - 0.2]} s={[0.18, 0.11, 0.12]} c={i % 3 ? LATERITE : SANDSTONE} />
            ))}
          </group>
          {Array.from({length: MASONS}, (_, i) => {
            const m = masonAt(i, t);
            return (
              <group key={i} position={[m.x, 0, m.z]} rotation-y={m.rot} scale={crew}>
                <Fig i={i} step={t * 1.4 + i * 0.3} load={m.load} />
              </group>
            );
          })}
          {Array.from({length: SLEDGES}, (_, i) => {
            const p = sledgeAt(i, t);
            return (
              <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={crew}>
                <group scale={0.32}>
                  <Elephant step={Math.sin(t * 5 + i)} />
                </group>
                <Box p={[0, 0.08, -0.8]} s={[0.3, 0.08, 0.5]} c="#7a5230" />
                <Box p={[0, 0.2, -0.8]} s={[0.24, 0.16, 0.3]} c={SANDSTONE} />
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// ------------------------------------------------------------------ the army at the ponds (ราว 2323)
const Army: React.FC<{t: number}> = ({t}) => {
  const k = armyK(t);
  if (k < 0.02) return null;
  const tk = tentK(t);
  return (
    <group>
      {Array.from({length: ARMY_ELEPHANTS}, (_, i) => {
        const p = armyElephantAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.34 * k}>
            <Elephant step={p.walking ? Math.sin(t * 6 + i) : 0} howdah />
          </group>
        );
      })}
      {Array.from({length: ARMY_MEN}, (_, i) => {
        const p = armyManAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={k}>
            <Fig i={i} step={p.walking ? t * 1.6 + i * 0.25 : 0} spear={i % 3 !== 0} />
          </group>
        );
      })}
      {/* the camp: white tents and a banner by the ponds */}
      {tk > 0.02 &&
        TENTS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} scale={[1, tk, 1]}>
            <mesh position={[0, 0.2, 0]} rotation-y={Math.PI / 4 + i * 0.3} castShadow>
              <coneGeometry args={[0.36, 0.4, 4]} />
              <meshStandardMaterial color={i % 2 ? '#ede6d3' : '#d9cfb8'} roughness={0.9} />
            </mesh>
          </group>
        ))}
      {tk > 0.02 && (
        <group position={[-3.6, 0, -4.2]} scale={[1, tk, 1]}>
          <Box p={[0, 0.55, 0]} s={[0.03, 1.1, 0.03]} c="#6b4a2a" />
          <Box p={[0.18, 0.95, 0]} s={[0.34, 0.2, 0.01]} c="#b0261c" />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the village: ox carts in, Wat Sa Kaeo goes up
const Village: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const ck = cartK(t);
  return (
    <group>
      <Viharn pos={[WAT[0], 0, WAT[1]]} k={watK(Y)} rot={Math.PI / 2} scale={0.5} />
      {ck > 0.02 &&
        Array.from({length: CARTS}, (_, i) => {
          const p = cartAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3 * ck}>
              <Cart step={p.moving ? t * 1.2 : 0} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the railway, the station and the trains
const SLEEPERS = 260;
const Railway: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const tk = trackK(t, Y);
  const sk = stationK(t, Y);
  const segs = useMemo(() => {
    const out: {x: number; z: number; rot: number; d: number}[] = [];
    for (let i = 0; i < SLEEPERS; i++) {
      const d = (i + 0.5) * (RAIL_L / SLEEPERS);
      const p = along(RAIL, d);
      out.push({...p, d});
    }
    return out;
  }, []);
  const railSegs = useMemo(
    () =>
      RAIL.slice(1).map((b, i) => {
        const a = RAIL[i];
        return {x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, len: Math.hypot(b[0] - a[0], b[1] - a[1]), rot: Math.atan2(b[0] - a[0], b[1] - a[1]), d0: i};
      }),
    [],
  );
  if (tk < 0.005) return null;
  const laid = tk * RAIL_L;
  // the rails of each straight run, cut to the laid length
  let acc = 0;
  return (
    <group>
      {/* the ballast bed and the two rails along each run, as far as the track is laid */}
      {railSegs.map((s, i) => {
        const a = RAIL[i];
        const b = RAIL[i + 1];
        const len = Math.max(0, Math.min(s.len, laid - acc));
        acc += s.len;
        if (len < 0.05) return null;
        const ux = (b[0] - a[0]) / s.len;
        const uz = (b[1] - a[1]) / s.len;
        const cx = a[0] + ux * len * 0.5;
        const cz = a[1] + uz * len * 0.5;
        return (
          <group key={i} position={[cx, 0, cz]} rotation-y={s.rot}>
            <Box p={[0, 0.025, 0]} s={[0.34, 0.05, len]} c="#8c8273" />
            {[-0.07, 0.07].map((o) => (
              <Box key={o} p={[o, 0.075, 0]} s={[0.025, 0.03, len]} c="#4e4b48" />
            ))}
          </group>
        );
      })}
      {segs.map((s, i) =>
        s.d < laid ? <Box key={i} p={[s.x, 0.055, s.z]} s={[0.24, 0.02, 0.05]} c="#5a4632" r={s.rot} /> : null,
      )}
      {/* Sa Kaeo station: a wooden station house with a hip roof and the platform, south-west of the track */}
      {sk > 0.02 && (
        <group position={[STATION_HOUSE[0], 0, STATION_HOUSE[1]]} rotation-y={Math.atan2(RAIL[1][0] - RAIL[0][0], RAIL[1][1] - RAIL[0][1])} scale={[1, sk, 1]}>
          <Box p={[0.32, 0.04, 0]} s={[0.3, 0.08, 2.0]} c="#b8ab95" />
          <Box p={[-0.05, 0.2, 0]} s={[0.4, 0.4, 0.9]} c="#e6d6b2" />
          <HipRoof w={0.6} l={1.2} h={0.24} y={0.4} color="#9a3a2a" />
          <Box p={[0.05, 0.62, 0]} s={[0.01, 0.06, 0.4]} c="#f4f0e4" />
          {/* the crowd on the platform for the first train, facing the track */}
          {platformK(t) > 0.02 &&
            Array.from({length: 12}, (_, i) => (
              <group key={i} position={[0.26 + (i % 2) * 0.1, 0.08, -0.85 + i * 0.15]} rotation-y={Math.PI / 2} scale={platformK(t)}>
                <Fig i={i} s={0.26} />
              </group>
            ))}
        </group>
      )}
      {Array.from({length: TRAINS}, (_, j) => {
        const h = trainHead(j, t);
        if (h === null) return null;
        const steam = trainSteam(j);
        return (
          <group key={j}>
            {Array.from({length: CARS + 1}, (_, c) => {
              const p = carAt(j, c, t);
              if (!p) return null;
              return (
                <group key={c} position={[p.x, 0.09, p.z]} rotation-y={p.rot}>
                  {c === 0 ? (
                    <group>
                      <mesh position={[0, 0.17, 0.05]} rotation-x={Math.PI / 2} castShadow>
                        <cylinderGeometry args={[0.1, 0.1, 0.42, 10]} />
                        <meshStandardMaterial color="#2a2a2c" roughness={0.6} />
                      </mesh>
                      <Box p={[0, 0.2, -0.2]} s={[0.22, 0.26, 0.16]} c="#2a2a2c" />
                      <Box p={[0, 0.05, 0]} s={[0.2, 0.08, 0.56]} c="#7a1e18" />
                      <mesh position={[0, 0.33, 0.18]} castShadow>
                        <cylinderGeometry args={[0.035, 0.03, 0.12, 6]} />
                        <meshStandardMaterial color="#2a2a2c" />
                      </mesh>
                    </group>
                  ) : (
                    <group>
                      <Box p={[0, 0.16, 0]} s={[0.22, 0.24, 0.54]} c={c % 2 ? '#8a3a22' : '#7a3320'} />
                      <Box p={[0, 0.3, 0]} s={[0.24, 0.03, 0.56]} c="#4a3a30" />
                    </group>
                  )}
                </group>
              );
            })}
            {/* steam: puffs rise from the chimney and drift back along the train */}
            {steam &&
              Array.from({length: 8}, (_, i) => {
                const ph = (t * 1.1 + i / 8) % 1;
                const p = along(RAIL, Math.max(0, h + 0.18 - ph * 1.4));
                return (
                  <mesh key={i} position={[p.x, 0.48 + ph * 0.6, p.z]} scale={0.06 + ph * 0.16}>
                    <sphereGeometry args={[1, 8, 6]} />
                    <meshStandardMaterial color="#efefea" roughness={1} transparent opacity={0.75 * (1 - ph)} />
                  </mesh>
                );
              })}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the province (1 Dec 2536): the flag on the square
const Province: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const fk = flagK(t, Y);
  const hk = hallK(Y);
  const ck = crowdK(t);
  return (
    <group>
      {hk > 0.02 && (
        <group position={[HALL[0], 0, HALL[1]]} scale={[1, hk, 1]}>
          <Box p={[0, 0.06, 0]} s={[1.5, 0.12, 0.9]} c="#d8d0c0" />
          <Box p={[0, 0.34, 0]} s={[1.3, 0.44, 0.7]} c="#efe8d8" />
          <HipRoof w={1.42} l={0.82} h={0.34} y={0.56} color="#b5442e" />
          <HipRoof w={0.9} l={0.5} h={0.28} y={0.74} color="#c8553a" />
        </group>
      )}
      {fk > 0.0 && Y > 1992.9 && (
        <group position={[SQUARE[0], 0, SQUARE[1]]}>
          <Box p={[0, 0.05, 0]} s={[0.5, 0.1, 0.5]} c="#d8d0c0" />
          <Box p={[0, 1.0, 0]} s={[0.035, 1.9, 0.035]} c="#e8e8e8" />
          {/* the national flag, run up the pole over the beat and waving */}
          <group position={[0.02, 0.35 + fk * 1.45, 0]}>
            {[0, 1, 2, 3, 4].map((b) => (
              <mesh key={b} position={[0.24, 0.12 - b * 0.06, 0]} rotation-y={Math.sin(t * 4 + b * 0.2) * 0.12}>
                <boxGeometry args={[0.46, 0.06, 0.01]} />
                <meshStandardMaterial color={b === 2 ? '#2b3a8f' : b === 1 || b === 3 ? '#f4f4f4' : '#c8202a'} roughness={0.8} side={2} />
              </mesh>
            ))}
          </group>
        </group>
      )}
      {ck > 0.02 &&
        Array.from({length: CROWD}, (_, i) => {
          const [x, z] = crowdAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(SQUARE[0] - x, SQUARE[1] - z)} scale={ck}>
              <Fig i={i} s={0.28} />
            </group>
          );
        })}
      {/* bunting round the square */}
      {ck > 0.02 &&
        Array.from({length: 10}, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <Box key={`b${i}`} p={[SQUARE[0] + Math.cos(a) * 1.7, 0.35 * ck, SQUARE[1] + Math.sin(a) * 1.4]} s={[0.12, 0.12, 0.01]} c={i % 2 ? '#e9c443' : '#c8202a'} r={a} />;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ Rong Kluea at Khlong Luek: the market and the border gate
const Market: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const mk = marketK(Y);
  if (mk < 0.02) return null;
  const busy = marketBusyK(t);
  return (
    <group>
      {/* the market sheds: long roofs over the stalls, in rows */}
      <group position={[MARKET[0], 0, MARKET[1]]} scale={mk}>
        {[-1.2, -0.4, 0.4, 1.2].map((z, r) => (
          <group key={z} position={[0, 0, z]}>
            {[-1, 0, 1].map((x) => (
              <Box key={x} p={[x * 1.15, 0.12, 0]} s={[1.0, 0.24, 0.5]} c={['#d4c3a0', '#c9b48c', '#dccbaa'][(r + x + 3) % 3]} />
            ))}
            <mesh position={[0, 0.34, 0]} castShadow>
              <boxGeometry args={[3.5, 0.04, 0.62]} />
              <meshStandardMaterial color={['#3f7fb0', '#c24a35', '#e0a83a', '#4f9a62'][r]} roughness={0.8} />
            </mesh>
          </group>
        ))}
        <Box p={[0, 0.01, 0]} s={[4.2, 0.02, 3.2]} c="#9a948a" />
      </group>
      {/* the lane from the gate to the market */}
      <Box p={[(GATE[0] + MARKET[0] + 1.8) / 2, 0.012, GATE[1]]} s={[(GATE[0] - MARKET[0] - 1.8 + 0.4) * mk, 0.02, 0.6 * mk]} c="#8f877c" />
      {/* the border gate at Ban Khlong Luek: twin piers and a tiered Thai roof over the lane */}
      <group position={[GATE[0], 0, GATE[1]]} scale={[1, mk, 1]}>
        {[-0.42, 0.42].map((z) => (
          <Box key={z} p={[0, 0.3, z]} s={[0.16, 0.6, 0.16]} c="#efe8d8" />
        ))}
        <Box p={[0, 0.64, 0]} s={[0.22, 0.08, 1.0]} c="#efe8d8" />
        <HipRoof w={0.3} l={1.1} h={0.26} y={0.68} color="#b5442e" />
        <Box p={[0, 1.02, 0]} s={[0.04, 0.12, 0.04]} c="#d6a443" />
      </group>
      {busy > 0.02 &&
        Array.from({length: CARTS_M}, (_, i) => {
          const p = pushcartAt(i, t);
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={busy}>
              <Box p={[0, 0.08, 0.12]} s={[0.18, 0.04, 0.3]} c="#6d6d70" />
              {p.full && <Box p={[0, 0.18, 0.12]} s={[0.17, 0.16, 0.28]} c={['#d9c27a', '#7aa0c9', '#c97a6a'][i % 3]} />}
              <mesh position={[0, 0.05, 0.26]} rotation-z={Math.PI / 2}>
                <cylinderGeometry args={[0.05, 0.05, 0.2, 8]} />
                <meshStandardMaterial color="#2a2a2a" />
              </mesh>
              <group position={[0, 0, -0.12]}>
                <Fig i={i + 3} step={t * 1.5 + i} s={0.26} />
              </group>
            </group>
          );
        })}
      {busy > 0.02 &&
        Array.from({length: SHOPPERS}, (_, i) => {
          const p = shopperAt(i, t);
          return (
            <group key={`s${i}`} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={busy}>
              <Fig i={i} step={t * 1.1 + i * 0.4} s={0.26} />
            </group>
          );
        })}
      {night > 0.05 && [-1.2, -0.4, 0.4, 1.2].map((z) => <Lamp key={z} p={[MARKET[0], 0.3, MARKET[1] + z]} k={night * mk} r={0.05} />)}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: the people round the ponds at dusk
const Strollers: React.FC<{t: number; night: number}> = ({t, night}) => {
  const k = walkersK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {Array.from({length: WALKERS}, (_, i) => {
        const p = walkerAt(i, t);
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={k}>
            <Fig i={i} step={t * 1.2 + i * 0.3} s={0.3} />
          </group>
        );
      })}
      {Array.from({length: 16}, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <Lamp key={`l${i}`} p={[-0.25 + Math.cos(a) * 2.9, 0.3, -0.2 + Math.sin(a) * 2.0]} k={k * Math.max(0.3, night)} r={0.07} />;
      })}
    </group>
  );
};

export const SakaeoLandmarks: React.FC<LandmarkProps> = ({Y, t, night}) => {
  // the ponds shine faintly at the cover and the payoff ("แก้ว", a jewel)
  const glow = 0.25 * (1 - smooth((t - 3.2) / 1.2)) + 0.3 * smooth((t - 47.2) / 1.4) * (1 - smooth((t - 54.0) / 1.2));
  void beatK;
  const barayK = clamp((prasatK(t, Y) - 0.1) / 0.3);
  return (
    <group>
      {PONDS.map((s, i) => (
        <FlatWater key={i} shape={s} top={0.12} depth={0.3} glow={glow} />
      ))}
      {barayK > 0.02 && (
        <group position={[BARAY_C[0], 0, BARAY_C[1]]} scale={[barayK, 1, barayK]}>
          <group position={[-BARAY_C[0], 0, -BARAY_C[1]]}>
            <FlatWater shape={BARAY_SHAPE} top={0.1} depth={0.3} />
          </group>
        </group>
      )}
      <Hero t={t} />
      <Prasat t={t} Y={Y} night={night} />
      <Army t={t} />
      <Village t={t} Y={Y} />
      <Railway t={t} Y={Y} />
      <Province t={t} Y={Y} />
      <Market t={t} Y={Y} night={night} />
      <Strollers t={t} night={night} />
      <Callback t={t} />
    </group>
  );
};
