import React from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {Elephant} from '../kanchanaburi/figures';
import {Walker} from '../nan/figures';
import {LongBoat} from '../nongkhai/Boat';
import {
  BRIDGE_LEN, DECK_Y, ELEPHANTS, ESCORT, FERRIES, FOUND_BOATS, FOUND_HOUSES, GIANT_PALM, HAW_HONG, HALL_ROT, LIGHTS, PALM_H,
  PARADE, PEARL_R, RUINS, SETTLERS, SIM_AT, SIM_ROT, STROLLERS, TOWER_H, TRUCKS, WAITING, beatK, coverK, dugoutAt, elephantAt,
  escortAt, ferryAt, foundBoatAt, foundHouseK, hallK, hunterAt, laoX, paradeAt, pearlAt, settlerAt, simK, smooth, spanK,
  strollerAt, thaiX, towerK, towerPearlAt, truckAt,
} from './actors';
import {BRIDGE, HALL, MEKONG, PALM7, TOWER} from './places';

const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const WATER = '#5a8f96';
const PEARL = '#f2ecdc';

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
const MEKONG_SHAPE = shapeOf(MEKONG);
/** the Mekong: one flat shape, matte so the sun's glint cannot bloom (roughness >= 0.5) */
const River: React.FC = () => (
  <mesh position={[0, 0.1 - 1.4, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[MEKONG_SHAPE, {depth: 1.4, bevelEnabled: false}]} />
    <meshStandardMaterial color={WATER} roughness={0.55} metalness={0.1} />
  </mesh>
);

// ------------------------------------------------------------------ the sugar palm with seven crowns (ตาลเจ็ดยอด)
/** one fan crown of a sugar palm: a ball of stiff fan leaves */
const Crown: React.FC<{r: number}> = ({r}) => (
  <group>
    {Array.from({length: 9}, (_, i) => {
      const a = (i / 9) * Math.PI * 2;
      return (
        <mesh key={i} position={[Math.cos(a) * r * 0.45, r * 0.15 + (i % 3) * r * 0.08, Math.sin(a) * r * 0.45]} rotation={[Math.sin(a) * 0.9, -a, Math.cos(a) * 0.9]} castShadow>
          <circleGeometry args={[r * 0.6, 7, 0, Math.PI]} />
          <meshStandardMaterial color={i % 2 ? '#3f6e2a' : '#4d7f33'} side={2} roughness={0.9} />
        </mesh>
      );
    })}
    <mesh position={[0, r * 0.1, 0]}>
      <sphereGeometry args={[r * 0.32, 8, 6]} />
      <meshStandardMaterial color="#5a4a2a" roughness={1} />
    </mesh>
  </group>
);
/** the palm: a trunk that splits near the top into seven, each with its crown. H = height to the crowns */
const Palm7: React.FC<{H: number}> = ({H}) => {
  const fork = H * 0.6;
  return (
    <group>
      <mesh position={[0, fork / 2, 0]} castShadow>
        <cylinderGeometry args={[H * 0.03, H * 0.042, fork, 10]} />
        <meshStandardMaterial color="#6b5a44" roughness={1} />
      </mesh>
      {Array.from({length: 7}, (_, i) => {
        const a = (i / 7) * Math.PI * 2 + 0.3;
        const lean = i === 0 ? 0 : 0.72;
        const len = H * (i === 0 ? 0.36 : 0.34);
        const dx = Math.cos(a) * Math.sin(lean) * len;
        const dz = Math.sin(a) * Math.sin(lean) * len;
        const dy = Math.cos(lean) * len;
        return (
          <group key={i}>
            <mesh position={[dx / 2, fork + dy / 2, dz / 2]} rotation={[Math.sin(a) * lean, 0, -Math.cos(a) * lean]} castShadow>
              <cylinderGeometry args={[H * 0.018, H * 0.026, len, 8]} />
              <meshStandardMaterial color="#6b5a44" roughness={1} />
            </mesh>
            <group position={[dx, fork + dy, dz]}>
              <Crown r={H * 0.17} />
            </group>
          </group>
        );
      })}
    </group>
  );
};

/** the gem of Mukdahan: a pearl, matte, with a faint halo */
const Pearl: React.FC<{r: number; glow?: number}> = ({r, glow = 0}) => (
  <group>
    <mesh>
      <sphereGeometry args={[r, 32, 24]} />
      <meshStandardMaterial color={PEARL} roughness={0.5} metalness={0.05} emissive="#fff1d2" emissiveIntensity={0.28 + glow} />
    </mesh>
    <mesh scale={1.22}>
      <sphereGeometry args={[r, 24, 18]} />
      <meshBasicMaterial color="#fff6e0" transparent opacity={0.12 + glow * 0.1} depthWrite={false} />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ the cover
const Cover: React.FC<{t: number}> = ({t}) => {
  const k = coverK(t);
  if (k < 0.02) return null;
  const [px, py, pz] = pearlAt(t);
  return (
    <group>
      <group position={[GIANT_PALM[0], 0, GIANT_PALM[1]]} scale={[k, k, k]}>
        <Palm7 H={PALM_H} />
      </group>
      <group position={[px, py * k, pz]} scale={k}>
        <Pearl r={PEARL_R} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ houses and temples
/** a Lao house on stilts with a steep hip roof (drawn x1.4 so it reads in the close shots) */
const StiltHouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1.4, 1.4 * k, 1.4]}>
      {[-0.3, 0.3].map((x) => [-0.3, 0.3].map((z) => <Box key={`${x}${z}`} p={[x, 0.2, z]} s={[0.08, 0.4, 0.08]} c="#5b3b22" />))}
      <Box p={[0, 0.6, 0]} s={[0.8, 0.4, 0.8]} c={i % 2 ? '#8a6040' : '#7a5236'} />
      <HipRoof w={0.95} l={0.95} h={0.5} y={0.8} color="#5a4636" />
    </group>
  );
/** a Lan Xang sim: white walls, a low sweeping two-tier roof, a gilded finial; drawn x1.4 */
const Sim: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[1.4, 1.4 * k, 1.4]}>
      <Box p={[0, 0.1, 0]} s={[1.3, 0.2, 2.1]} c="#e7e0cf" />
      <Box p={[0, 0.45, 0]} s={[0.95, 0.5, 1.8]} c="#f4efe2" />
      <HipRoof w={1.3} l={2.1} h={0.42} y={0.7} color="#a8401e" />
      <HipRoof w={0.9} l={1.5} h={0.4} y={1.02} color="#c25a26" />
      <mesh position={[0, 1.55, 0]}>
        <coneGeometry args={[0.06, 0.3, 6]} />
        <meshStandardMaterial color="#c99a2e" metalness={0.3} roughness={0.55} />
      </mesh>
    </group>
  );
const Ruins: React.FC<{Y: number}> = ({Y}) =>
  Y > 1771 ? null : (
    <group>
      {RUINS.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation-y={hash(i) * 2}>
          <Box p={[0, 0.18 + hash(i + 3) * 0.1, 0]} s={[0.6, 0.36 + hash(i + 3) * 0.2, 0.5]} c="#9a5a3a" />
          <Box p={[0.3, 0.06, 0.3]} s={[0.3, 0.12, 0.24]} c="#8a4e32" />
        </group>
      ))}
    </group>
  );

// ------------------------------------------------------------------ hunter
const Hunter: React.FC<{t: number}> = ({t}) => {
  const d = dugoutAt(t);
  const h = hunterAt(t);
  return (
    <group>
      {d && (
        <group position={[d.x, 0.06, d.z]} rotation-y={d.rot}>
          <LongBoat L={1.6} head={0} rowers={1} stroke={h ? 0 : t * 1.4} color="#4b3a2a" band="#6b5a44" />
        </group>
      )}
      {h && (
        <group position={[h.x, 0, h.z]} rotation-y={h.rot} scale={0.5}>
          <Walker step={t * 1.5} i={2} spear />
        </group>
      )}
      {/* the palm of the legend at people scale (a sugar palm is ~20 m; drawn x7 so its crowns read) */}
      {t < 16 && (
        <group position={[PALM7[0], 0, PALM7[1]]}>
          <Palm7 H={1.5} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ found
const Found: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const on = t > 8.0 && t < 15.0;
  return (
    <group>
      {on &&
        Array.from({length: FOUND_BOATS}, (_, i) => {
          const p = foundBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.06, p.z]} rotation-y={p.rot}>
              <LongBoat L={2.2} head={0} rowers={3} stroke={p.u < 0.98 ? t * 1.5 + i * 0.3 : 0} color="#4b3a2a" band="#8a6a44" />
              {/* families and their baskets amidships */}
              {[-0.3, 0.1, 0.5].map((z, j) => (
                <Box key={j} p={[0, 0.16, z]} s={[0.16, 0.14, 0.18]} c={j % 2 ? '#b89a5e' : '#e8dcc0'} />
              ))}
            </group>
          ) : null;
        })}
      {on &&
        Array.from({length: SETTLERS}, (_, i) => {
          const p = settlerAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
              <Walker step={t * 1.6 + i * 0.3} i={i} load={i % 3 === 0} />
            </group>
          ) : null;
        })}
      {FOUND_HOUSES.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} rotation-y={hash(j) * 0.6 - 0.3}>
          <StiltHouse k={foundHouseK(j, t, Y)} i={j} />
        </group>
      ))}
      <group position={[SIM_AT[0], 0, SIM_AT[1]]} rotation-y={SIM_ROT}>
        <Sim k={simK(t, Y)} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ thonburi: the elephants and the ruler's hall
const Parasol: React.FC<{c?: string; h?: number}> = ({c = '#f6f2e6', h = 1.0}) => (
  <group>
    <mesh position={[0, h / 2, 0]}>
      <cylinderGeometry args={[0.015, 0.015, h, 5]} />
      <meshStandardMaterial color="#d9c9a0" />
    </mesh>
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[0, h + i * 0.1, 0]}>
        <coneGeometry args={[0.32 - i * 0.08, 0.08, 14, 1, true]} />
        <meshStandardMaterial color={c} side={2} roughness={0.8} />
      </mesh>
    ))}
  </group>
);
const Thonburi: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const on = t > 14.0 && t < 20.4;
  return (
    <group>
      {/* the ruler's hall: a big wooden house on posts, from the founding */}
      {Y > 1771 && (
        <group position={[HAW_HONG[0], 0, HAW_HONG[1]]} rotation-y={0.1}>
          <group scale={1.4}>
            {[-0.6, 0, 0.6].map((x) => [-0.4, 0.4].map((z) => <Box key={`${x}${z}`} p={[x, 0.22, z]} s={[0.09, 0.44, 0.09]} c="#5b3b22" />))}
            <Box p={[0, 0.66, 0]} s={[1.5, 0.46, 1.0]} c="#7a5236" />
            <HipRoof w={1.7} l={1.2} h={0.62} y={0.89} color="#4f3e30" />
          </group>
        </group>
      )}
      {on &&
        Array.from({length: ELEPHANTS}, (_, i) => {
          const p = elephantAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot - Math.PI / 2} scale={1.5}>
              <Elephant step={t * 3 + i} />
              {i === 0 && (
                <group position={[0, 0.9, 0]} scale={0.6}>
                  <Parasol c="#e3b23c" />
                </group>
              )}
            </group>
          ) : null;
        })}
      {on &&
        Array.from({length: ESCORT}, (_, i) => {
          const p = escortAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
              <Walker step={t * 1.8 + i * 0.4} i={i + 1} spear={i % 2 === 0} />
              {i % 2 === 1 && (
                <group position={[0.25, 1.0, 0]}>
                  <Parasol h={1.4} />
                </group>
              )}
            </group>
          ) : null;
        })}
      {on &&
        WAITING.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} rotation-y={Math.PI * 1.5} scale={0.42}>
            <Walker step={0} i={i + 3} still />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ trade: ferries with cargo
const Trade: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const live = Y > 1779 && Y < 1990;
  return (
    <group>
      {Array.from({length: FERRIES}, (_, i) => {
        const p = ferryAt(i, t, live);
        return p ? (
          <group key={i} position={[p.x, 0.06, p.z]} rotation-y={p.rot}>
            <LongBoat L={2.4} head={0} rowers={2} stroke={t * 1.3 + i} color="#4b3a2a" band="#8a6a44" />
            {/* a palm-thatch cabin and sacks */}
            <mesh position={[0, 0.3, -0.2]} rotation-z={Math.PI / 2} castShadow>
              <cylinderGeometry args={[0.22, 0.22, 0.24, 10, 1, true, 0, Math.PI]} />
              <meshStandardMaterial color="#a88a5a" side={2} roughness={1} />
            </mesh>
            <Box p={[0, 0.16, 0.45]} s={[0.22, 0.14, 0.3]} c="#d8c8a0" />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ province: the hall and the parade
const FLAG = ['#c8202a', '#f4f2ee', '#2b3a8c', '#e3b23c'];
const Province: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = hallK(t, Y);
  const on = t > 32.4 && t < 39.0;
  return (
    <group>
      {k > 0.02 && (
        <group position={[HALL[0], 0, HALL[1]]} rotation-y={HALL_ROT} scale={[1, k, 1]}>
          {/* a three-storey white hall with a Thai gable roof over the porch (drawn x2) */}
          <Box p={[0, 0.55, 0]} s={[3.2, 1.1, 1.3]} c="#f1ece0" />
          <Box p={[0, 1.15, 0]} s={[3.4, 0.08, 1.45]} c="#d8d2c4" />
          <HipRoof w={3.3} l={1.4} h={0.55} y={1.19} color="#8a3a22" />
          <Box p={[0, 0.5, 0.85]} s={[0.9, 1.0, 0.45]} c="#f6f2e8" />
          <HipRoof w={1.0} l={0.6} h={0.5} y={1.0} color="#b24a24" />
          {/* the flagpole in front */}
          <Box p={[0, 1.0, 2.0]} s={[0.05, 2.0, 0.05]} c="#e8e8e8" />
          <Box p={[0.25, 1.8, 2.0]} s={[0.46, 0.3, 0.02]} c="#2b3a8c" />
        </group>
      )}
      {on &&
        Array.from({length: PARADE}, (_, i) => {
          const p = paradeAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
              <Walker step={t * 1.8 + i * 0.3} i={i % 3 === 1 ? 4 : 0} />
              {i % 3 !== 1 && (
                <group position={[0.3, 1.2, 0]}>
                  <Box p={[0, 0.6, 0]} s={[0.04, 1.2, 0.04]} c="#e8e8e8" />
                  <Box p={[0, 1.1, 0.3]} s={[0.02, 0.4, 0.6]} c={FLAG[i % 4]} />
                </group>
              )}
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ Ho Kaeo Mukdahan
/** the tower, drawn x5: a nine-sided two-storey base, a slim shaft, the round observation deck, the gem on top */
const Tower: React.FC<{k: number; night: number}> = ({k, night}) => {
  if (k < 0.02) return null;
  const s = TOWER_H / 3.3;
  return (
    <group scale={[s, s * k, s]}>
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.0, 1.05, 0.4, 9]} />
        <meshStandardMaterial color="#efe8d6" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.8, 0.95, 0.16, 9]} />
        <meshStandardMaterial color="#c9a14a" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[0, 1.55, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.3, 2.0, 12]} />
        <meshStandardMaterial color="#f4f0e4" roughness={0.75} />
      </mesh>
      <mesh position={[0, 2.62, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.36, 0.2, 18]} />
        <meshStandardMaterial color="#e8e1cf" roughness={0.7} emissive="#ffd890" emissiveIntensity={night * 0.6} />
      </mesh>
      <mesh position={[0, 2.78, 0]}>
        <cylinderGeometry args={[0.2, 0.3, 0.14, 12]} />
        <meshStandardMaterial color="#c9a14a" roughness={0.6} metalness={0.2} />
      </mesh>
    </group>
  );
};
const HoKaeo: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const q = towerPearlAt(t, Y);
  return (
    <group>
      <group position={[TOWER[0], 0, TOWER[1]]}>
        <Tower k={towerK(t, Y)} night={night} />
      </group>
      {q && (
        <group position={q.p}>
          <Pearl r={q.r} glow={night * 1.2} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the Second Friendship Bridge
const Bridge: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const k = spanK(t, Y);
  if (k < 0.01) return null;
  const [a, b] = BRIDGE;
  const rot = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const half = BRIDGE_LEN / 2;
  const reach = half * k;
  // piers only in the water: the deck runs over land at both ends
  const piers = Array.from({length: 13}, (_, i) => ((i + 0.5) / 13) * BRIDGE_LEN).filter((z) => {
    const u = z / BRIDGE_LEN;
    const x = a[0] + (b[0] - a[0]) * u;
    const wz = a[1] + (b[1] - a[1]) * u;
    return x > thaiX(wz) - 0.4 && x < laoX(wz) + 0.4;
  });
  return (
    <group position={[a[0], 0, a[1]]} rotation-y={rot}>
      {[0, 1].map((side) => {
        const z0 = side === 0 ? 0 : BRIDGE_LEN - reach;
        return (
          <group key={side} position={[0, 0, z0 + reach / 2]}>
            <Box p={[0, DECK_Y, 0]} s={[0.8, 0.18, reach]} c="#d6d1c4" />
            {[-1, 1].map((s) => (
              <Box key={s} p={[s * 0.38, DECK_Y + 0.15, 0]} s={[0.04, 0.12, reach]} c="#eae6dc" />
            ))}
            <Box p={[0, DECK_Y + 0.1, 0]} s={[0.04, 0.03, reach]} c="#e3c23c" />
          </group>
        );
      })}
      {piers.map((z, i) => {
        const built = z < reach + 0.3 || z > BRIDGE_LEN - reach - 0.3;
        return built ? <Box key={i} p={[0, DECK_Y / 2, z]} s={[0.55, DECK_Y, 0.32]} c="#bdb7a8" /> : null;
      })}
      {/* the lamps along both rails, lit as night falls */}
      {k > 0.98 &&
        night > 0.02 &&
        Array.from({length: 24}, (_, i) =>
          [-1, 1].map((s) => (
            <mesh key={`${i}${s}`} position={[s * 0.42, DECK_Y + 0.34, ((i + 0.5) / 24) * BRIDGE_LEN]}>
              <sphereGeometry args={[0.07, 6, 5]} />
              <meshBasicMaterial color={new THREE.Color('#ffd27a').multiplyScalar(0.25 + night)} toneMapped={false} />
            </mesh>
          )),
        )}
      {Array.from({length: TRUCKS}, (_, i) => {
        const p = truckAt(i, t, Y);
        if (!p) return null;
        const dx = p.x - a[0];
        const dz = p.z - a[1];
        const lz = dx * Math.sin(rot) + dz * Math.cos(rot);
        const lx = dx * Math.cos(rot) - dz * Math.sin(rot);
        const c = ['#d8d8d8', '#c0392b', '#2c3e50', '#f1c40f', '#ecf0f1', '#2980b9'][i % 6];
        return (
          <group key={i} position={[lx, DECK_Y + 0.09, lz]} rotation-y={i % 2 ? 0 : Math.PI}>
            <Box p={[0, 0.14, -0.08]} s={[0.24, 0.24, 0.5]} c={c} />
            <Box p={[0, 0.11, 0.26]} s={[0.22, 0.18, 0.16]} c="#e8e8e8" />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ night: the riverside market
const Night: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const on = t > 48.8 && t < 55.4;
  return (
    <group>
      {on &&
        Array.from({length: STROLLERS}, (_, i) => {
          const p = strollerAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
              <Walker step={t * 1.2 + i * 0.37} i={i} still={i % 4 === 0} />
            </group>
          ) : null;
        })}
      {/* the string of lights along the bank, from the walking-street years */}
      {Y > 2005 &&
        LIGHTS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <Box p={[0, 0.45, 0]} s={[0.04, 0.9, 0.04]} c="#5a5a5a" />
            <mesh position={[0, 0.95, 0]}>
              <sphereGeometry args={[0.09, 8, 6]} />
              <meshBasicMaterial color={new THREE.Color(i % 2 ? '#ffd27a' : '#ff9a5a').multiplyScalar(0.35 + night * 0.9)} toneMapped={false} />
            </mesh>
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ fishing boats on the Mekong through the years
const FISHERS: [number, number, number][] = [
  // x, z, drift phase: in the channel, clear of the bridge and of the ferry lanes
  [8.0, -20, 0],
  [10.0, -34, 1.7],
  [9.6, 10, 3.1],
  [12.0, -48, 4.2],
  [7.0, -14, 2.4],
];
const Fishers: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {Y > 1771 &&
      FISHERS.map(([x, z, ph], i) => {
        const d = Math.sin(t * 0.25 + ph) * 1.2;
        return (
          <group key={i} position={[x + d * 0.3, 0.06, z + d]} rotation-y={0.1}>
            <LongBoat L={1.3} head={0} rowers={1} stroke={t * 0.8 + ph} color="#4b3a2a" band="#6b5a44" />
          </group>
        );
      })}
  </group>
);

export const MukdahanLandmarks: React.FC<LandmarkProps> = ({Y, t, night}) => (
  <group>
    <River />
    <Fishers t={t} Y={Y} />
    <Cover t={t} />
    <Ruins Y={Y} />
    <Hunter t={t} />
    <Found t={t} Y={Y} />
    <Thonburi t={t} Y={Y} />
    <Trade t={t} Y={Y} />
    <Province t={t} Y={Y} />
    <HoKaeo t={t} Y={Y} night={night} />
    <Bridge t={t} Y={Y} night={night} />
    <Night t={t} Y={Y} night={night} />
  </group>
);
export {beatK, smooth};
