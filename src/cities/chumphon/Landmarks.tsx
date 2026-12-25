import React from 'react';
import type {LandmarkProps} from '../../engine/types';
import {Elephant} from '../../engine/parts';
import {
  BANK_N, BURMA_ELEPHANTS, BURMESE, CADETS, TOWN_HOUSES, TOWN_LANDING, landingK, townHouseK, DOCKED, ELEPHANTS, JAPANESE, MOORINGS, MUSTER_E, MUSTER_N, PARTY, RAIL_BRIDGE, SEAT, SIAMESE,
  SQUID, STATION_D, TENTS, TOWN_BOATS, TRAIN_CARS, TRAWLERS, VISITORS, WAR_BOATS, WHITE_FLAG, atAlong, burmaElephantAt,
  burmeseAt, cadetAt, campK, carAt, crackerK, crowdK, elephantAt, ferryAt, firstTrainAt, flagHalf, growTrainAt, heroAt,
  heroK, japaneseAt, launchAt, lengthOf, monumentK, musterAt, partyAt, railLaid, seatK, shipK, siameseAt, stationK, tentK,
  townBoatAt, trawlerAt, SETTLERS, settlerAt, visitorAt, warBoatAt, whiteFlagK, along,
} from './actors';
import {
  Box, CLOTHES, CadetMonument, Ferry, Figure, Firecrackers, Flag, FlatWater, Hall, Launch, Loco, Parasol, PlankBoat,
  RailCar, Shrine, SquidBoat, Station, Tent, TorpedoBoat, BeachHouse, WHITE, INDIGO, Deck, shapeOf,
} from './models';
import {HERO_L, HOUSE, ISLANDS, MONUMENT, RAIL, SEA, SHIP, SHIP_L, SHIP_ROT, SHRINE, STATION} from './places';
import {STORY} from './timeline';

type P = [number, number];
const SEA_SHAPE = shapeOf(
  SEA,
  ISLANDS.map((i) => i.poly),
);
const BURMESE_C = '#7a2e22';
const SIAM_C = '#b8322a';
const KHAKI = '#8c8a5a';
const CADET_C = '#5e6a48';
const NAVY_WHITE = '#f6f4ee';

// ------------------------------------------------------------------ the cover
const Cover: React.FC<{t: number}> = ({t}) => {
  const op = heroK(t);
  if (op < 0.02) return null;
  const p = heroAt(t);
  return (
    <group position={[p.x, 0, p.z]} rotation-y={p.rot}>
      <TorpedoBoat L={HERO_L} t={t} op={op} />
      {/* the bow wave and the wake on the gulf */}
      <mesh position={[0, 0.03, -HERO_L * 0.6]} rotation-x={-Math.PI / 2} scale={[HERO_L * 0.05, HERO_L * 0.22, 1]}>
        <circleGeometry args={[1, 16]} />
        <meshStandardMaterial color="#eef6f6" transparent opacity={0.5 * op} roughness={0.9} depthWrite={false} />
      </mesh>
    </group>
  );
};

// ------------------------------------------------------------------ ชุมนุมพล: the camp on the Tha Taphao, and the war of 2328
const Muster: React.FC<{t: number}> = ({t}) => {
  if (campK(t) < 0.02) return null;
  const ck = campK(t);
  return (
    <group>
      {TENTS.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} rotation-y={j * 0.7}>
          <Tent k={tentK(j, t)} c={j % 2 ? WHITE : undefined} />
        </group>
      ))}
      {/* the camp's red banners */}
      {[[-4.2, -9.0], [-2.8, -5.6]].map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} scale={ck}>
          <Box p={[0, 0.8, 0]} s={[0.03, 1.6, 0.03]} c="#4a3020" />
          <Flag kind="red" w={0.4} h={0.26} y={1.4} wave={t * 3 + j} />
        </group>
      ))}
      {[0, 1].flatMap((col) =>
        Array.from({length: col ? MUSTER_E : MUSTER_N}, (_, i) => {
          const p = musterAt(col as 0 | 1, i, t);
          if (!p) return null;
          return (
            <group key={`${col}-${i}`} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * ck}>
              <Figure c={i % 4 === 0 ? SIAM_C : CLOTHES[i % 3]} step={p.step} />
              {i % 3 === 0 && <Box p={[0.18, 0.9, 0]} s={[0.03, 1.2, 0.03]} c="#5a3a22" />}
            </group>
          );
        }),
      )}
      {Array.from({length: ELEPHANTS}, (_, i) => {
        const p = elephantAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * ck}>
            <Elephant step={Math.sin(p.step * 2)} howdah={i === 0} />
            <group position={[0, 2.0, 1.0]} scale={0.6}>
              <Figure c={INDIGO} />
            </group>
          </group>
        );
      })}
    </group>
  );
};
const War: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: BURMESE}, (_, i) => {
      const p = burmeseAt(i, t);
      if (!p) return null;
      return (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
          <Figure c={BURMESE_C} hat="#3a2a20" step={p.step} />
          {i % 2 === 0 && <Box p={[0.18, 0.95, 0]} s={[0.03, 1.3, 0.03]} c="#4a3020" />}
        </group>
      );
    })}
    {Array.from({length: BURMA_ELEPHANTS}, (_, i) => {
      const p = burmaElephantAt(i, t);
      if (!p) return null;
      return (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
          <Elephant step={Math.sin(p.step * 2)} color="#6e6a66" />
        </group>
      );
    })}
    {Array.from({length: WAR_BOATS}, (_, i) => {
      const p = warBoatAt(i, t);
      if (!p) return null;
      return (
        <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot}>
          <PlankBoat L={1.3} c="#5a3a22" crew={4} paddle={t} canopy={i === 0 ? '#b8322a' : undefined} />
        </group>
      );
    })}
    {Array.from({length: SIAMESE}, (_, i) => {
      const p = siameseAt(i, t);
      if (!p) return null;
      return (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * campK(t)}>
          <Figure c={SIAM_C} hat="#c8a040" step={p.step} />
          <Box p={[0.18, 0.95, 0]} s={[0.03, 1.3, 0.03]} c="#5a3a22" />
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ the town on the Tha Taphao
/** an ox cart (เกวียน) at people scale, the ox ahead to +z */
const OxCart: React.FC<{step: number}> = ({step}) => (
  <group>
    <Box p={[0, 0.42, -0.35]} s={[0.46, 0.22, 0.8]} c="#8a6a48" />
    <Box p={[0, 0.62, -0.4]} s={[0.4, 0.2, 0.6]} c="#c8b088" />
    {[-0.27, 0.27].map((x) => (
      <mesh key={x} position={[x, 0.3, -0.35]} rotation-z={Math.PI / 2} rotation-x={step}>
        <cylinderGeometry args={[0.28, 0.28, 0.05, 10]} />
        <meshStandardMaterial color="#5a3a22" roughness={0.9} />
      </mesh>
    ))}
    <Box p={[0, 0.4, 0.42]} s={[0.04, 0.04, 0.7]} c="#5a3a22" />
    <group position={[0, 0, 0.9]}>
      <Box p={[0, 0.42, 0]} s={[0.26, 0.26, 0.6]} c="#b8a48a" />
      <Box p={[0, 0.5, 0.36]} s={[0.16, 0.18, 0.2]} c="#a8947a" />
      {[[-0.09, -0.2], [0.09, -0.2], [-0.09, 0.2], [0.09, 0.2]].map(([x, z], j) => (
        <Box key={j} p={[x, 0.15, z]} s={[0.06, 0.3, 0.06]} c="#8a7a64" />
      ))}
    </group>
  </group>
);
/** the landing's deck, from the bank out over the water's edge */
const LANDING_A: [number, number] = [-1.1, 0.55];
const LANDING_B: [number, number] = [TOWN_LANDING[0] + 0.15, TOWN_LANDING[1]];
const Town: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const sk = seatK(t, Y);
  const lk = landingK(t, Y);
  const [ta, tb] = [STORY.at('town')[0], STORY.at('town')[1]];
  return (
    <group>
      {/* the landing on the east bank: a plank deck on posts, the boats tie up along it */}
      {lk > 0.02 && Y < 1990 && <Deck a={LANDING_A} b={LANDING_B} w={0.42} k={lk} c="#8a6a48" />}
      {/* the houses raised in turn; two men at each while it goes up */}
      {TOWN_HOUSES.map(([x, z, r], j) => {
        const k = townHouseK(j, t, Y);
        if (k < 0.02) return null;
        const working = t > ta && t < tb && k < 0.98;
        return (
          <group key={j} position={[x, 0, z]} rotation-y={r}>
            <group scale={[0.8, 0.8 * k, 0.8]}>
              <BeachHouse />
            </group>
            {working &&
              [[-0.75, 0.2], [0.7, -0.3]].map(([dx, dz], w) => (
                <group key={w} position={[dx, 0, dz]} rotation-y={dx < 0 ? Math.PI / 2 : -Math.PI / 2} scale={0.42}>
                  <Figure c={CLOTHES[(j + w) % 5]} arm={Math.sin(t * 9 + w * 2) * 0.8} />
                </group>
              ))}
          </group>
        );
      })}
      {Array.from({length: SETTLERS}, (_, i) => {
        const p = settlerAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
            {i % 4 === 2 ? (
              <group scale={0.8}>
                <OxCart step={p.step} />
              </group>
            ) : (
              <group scale={0.42}>
                <Figure c={CLOTHES[i % 5]} step={p.step} />
                {i % 2 === 0 && <Box p={[0, 1.08, 0]} s={[0.36, 0.22, 0.3]} c="#b08a5a" />}
              </group>
            )}
          </group>
        );
      })}
      {sk > 0.02 && (
        <group position={[SEAT[0], 0, SEAT[1]]} scale={[0.7, 0.7 * sk, 0.7]}>
          <Hall />
        </group>
      )}
      {Y > 1790 &&
        Y < 1990 &&
        Array.from({length: TOWN_BOATS}, (_, i) => {
          const p = townBoatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot}>
              <PlankBoat L={1.1} crew={i === 1 ? 1 : 2} paddle={t} canopy={i === 2 ? '#8a6a48' : undefined} load={i === 0 ? '#c8a040' : undefined} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the railway: laid from north and south, joined here
const RAIL_SEGS = RAIL.slice(1).map((b, i) => [RAIL[i], b] as const);
const RAIL_L = lengthOf(RAIL);
const BRIDGE_D = atAlong(RAIL, RAIL_BRIDGE);
/** the track from distance d0 to d1 along the line */
const Track: React.FC<{d0: number; d1: number}> = ({d0, d1}) => {
  if (d1 - d0 < 0.05) return null;
  let acc = 0;
  return (
    <group>
      {RAIL_SEGS.map(([a, b], i) => {
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const s0 = Math.max(acc, d0);
        const s1 = Math.min(acc + len, d1);
        const from = acc;
        acc += len;
        if (s1 - s0 < 0.05) return null;
        const u0 = (s0 - from) / len;
        const u1 = (s1 - from) / len;
        const cx = a[0] + (b[0] - a[0]) * (u0 + u1) * 0.5;
        const cz = a[1] + (b[1] - a[1]) * (u0 + u1) * 0.5;
        const l = s1 - s0;
        return (
          <group key={i} position={[cx, 0, cz]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])}>
            <mesh position={[0, 0.05, 0]} receiveShadow>
              <boxGeometry args={[0.5, 0.1, l]} />
              <meshStandardMaterial color="#8a7f6e" roughness={1} />
            </mesh>
            {[-0.12, 0.12].map((x) => (
              <mesh key={x} position={[x, 0.13, 0]}>
                <boxGeometry args={[0.04, 0.05, l]} />
                <meshStandardMaterial color="#4a4a4a" metalness={0.3} roughness={0.6} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};
const RailBridge: React.FC = () => {
  const a = along(RAIL, BRIDGE_D - 1.1);
  const b = along(RAIL, BRIDGE_D + 1.1);
  const len = Math.hypot(b.x - a.x, b.z - a.z);
  return (
    <group position={[(a.x + b.x) / 2, 0, (a.z + b.z) / 2]} rotation-y={Math.atan2(b.x - a.x, b.z - a.z)}>
      <Box p={[0, 0.12, 0]} s={[0.62, 0.1, len]} c="#5a5f62" />
      {[-0.3, 0.3].map((x) => (
        <Box key={x} p={[x, 0.3, 0]} s={[0.04, 0.3, len]} c="#4a4f52" />
      ))}
      {[-0.55, 0, 0.55].map((z) => (
        <Box key={z} p={[0, -0.15, z * len * 0.5]} s={[0.5, 0.5, 0.14]} c="#9a948a" />
      ))}
    </group>
  );
};
const Train: React.FC<{d: number; modern?: boolean; t: number}> = ({d, modern, t}) => {
  const h = along(RAIL, d);
  return (
    <group>
      <group position={[h.x, 0.05, h.z]} rotation-y={h.rot}>
        <Loco modern={modern} t={t} />
      </group>
      {Array.from({length: TRAIN_CARS}, (_, j) => {
        const c = carAt(d, j);
        return (
          <group key={j} position={[c.x, 0.05, c.z]} rotation-y={c.rot}>
            <RailCar modern={modern} />
          </group>
        );
      })}
    </group>
  );
};
const Railway: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y < 1914) return null;
  const [n, s] = railLaid(t, Y);
  const sk = stationK(t, Y);
  const f = firstTrainAt(t);
  const g = growTrainAt(t);
  const bridged = s <= BRIDGE_D + 1.1;
  return (
    <group>
      <Track d0={0} d1={n} />
      <Track d0={s} d1={RAIL_L} />
      {bridged && <RailBridge />}
      {sk > 0.02 && (
        <group position={[STATION[0] - 0.2, 0, STATION[1]]} rotation-y={Math.atan2(-0.708, 0.706)} scale={[1, sk, 1]}>
          <group rotation-y={Math.PI / 2}>
            <Station />
          </group>
        </group>
      )}
      {f && <Train d={atAlong(RAIL, [f.x, f.z])} t={t} />}
      {g && <Train d={atAlong(RAIL, [g.x, g.z])} t={t} modern />}
    </group>
  );
};

// ------------------------------------------------------------------ หาดทรายรี: the prince (2466), the shrine and the ship
const Sairi: React.FC<{t: number; Y: number; night: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, night, terrainH}) => {
  const hy = terrainH(HOUSE[0], HOUSE[1]);
  const l = launchAt(t);
  const half = flagHalf(t);
  const sk = shipK(Y);
  const ck = crowdK(t, Y);
  const crack = crackerK(t);
  return (
    <group>
      {/* the house of 2466 until the shrine takes its place */}
      {Y > 1900 && Y < 1960 && (
        <group position={[HOUSE[0], hy - 0.05, HOUSE[1]]}>
          <BeachHouse />
          <group position={[0.95, 0, -0.7]}>
            <Box p={[0, 0.85, 0]} s={[0.03, 1.7, 0.03]} c="#e8e4da" />
            <Flag kind="thai" w={0.4} h={0.26} y={1.55 - half * 0.6} wave={t * 2} />
          </group>
        </group>
      )}
      {Y >= 1960 && (
        <group position={[SHRINE[0], hy - 0.05, SHRINE[1]]} rotation-y={0.15}>
          <Shrine night={night} />
        </group>
      )}
      {l && (
        <group position={[l.x, 0.04, l.z]} rotation-y={l.rot}>
          <Launch t={t} flag="th" />
        </group>
      )}
      {Array.from({length: PARTY}, (_, i) => {
        const p = partyAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.42}>
            <Figure c={NAVY_WHITE} hat={NAVY_WHITE} legs={i === 0 ? NAVY_WHITE : '#2a2a3a'} step={p.step} />
            {i === 0 && <Parasol c={WHITE} />}
          </group>
        );
      })}
      {/* ร.ล.ชุมพร on the sand, the cover's ship come ashore */}
      {sk > 0.02 && (
        <group position={[SHIP[0], terrainH(SHIP[0], SHIP[1]) + 0.12, SHIP[1]]} rotation-y={SHIP_ROT} scale={[1, sk, 1]}>
          <TorpedoBoat L={SHIP_L} t={t} smoke={0} />
          <Box p={[0, 0.06, 0]} s={[0.5, 0.18, SHIP_L * 0.7]} c="#c8c0ae" />
        </group>
      )}
      {ck > 0.02 &&
        Array.from({length: VISITORS}, (_, i) => {
          const [x, z] = visitorAt(i, t);
          return (
            <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.atan2(SHRINE[0] - x, SHRINE[1] - z)} scale={0.42 * ck}>
              <Figure c={['#f2f2f2', '#e8b030', '#c84a4a', '#3a6ab0', NAVY_WHITE][i % 5]} step={Math.sin(t * 0.8 + i) * 0.1} />
            </group>
          );
        })}
      {ck > 0.02 &&
        [[1.6, -0.9], [1.7, 1.0]].map(([dx, dz], j) => (
          <group key={j} position={[SHRINE[0] + dx, terrainH(SHRINE[0] + dx, SHRINE[1] + dz), SHRINE[1] + dz]} scale={ck}>
            <Firecrackers k={crack} t={t} seed={j} />
          </group>
        ))}
    </group>
  );
};

/** the finale's lights at the shrine: a warm uplight on the shrine and its flags, the beached ship's deck and outline
 *  softly lit, a small sharp candle in each worshipper's hands. All gated on the night (bloom only at night), so they come
 *  up with the engine's dusk and never snap. */
const SHIP_LAMPS: [number, number][] = Array.from({length: 9}, (_, i) => [((i % 2) * 2 - 1) * 0.055, -0.36 + i * 0.09]);
const WARM = '#ffc27a';
const SairiNight: React.FC<{t: number; Y: number; night: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, night, terrainH}) => {
  if (night < 0.02 || Y < 2015) return null;
  const hy = terrainH(SHRINE[0], SHRINE[1]);
  const sy = terrainH(SHIP[0], SHIP[1]) + 0.12;
  const ck = crowdK(t, Y);
  return (
    <group>
      {/* the uplight: lamps at the foot of the terrace, thrown up the white columns, the roof's underside and the flags */}
      <pointLight position={[SHRINE[0] + 1.6, hy + 0.35, SHRINE[1] + 0.2]} color={WARM} intensity={7 * night} distance={5.5} decay={2} />
      <pointLight position={[SHRINE[0] - 1.4, hy + 0.35, SHRINE[1] + 0.5]} color={WARM} intensity={4 * night} distance={4.5} decay={2} />
      <pointLight position={[SHIP[0] + 0.4, sy + 1.2, SHIP[1]]} color="#ffe6c0" intensity={3 * night} distance={6} decay={2} />
      {/* a pool of lamplight on the terrace */}
      <mesh position={[SHRINE[0] - 0.2, hy + 0.02, SHRINE[1] + 0.3]} rotation-x={-Math.PI / 2} scale={[1.3, 1.1, 1]}>
        <circleGeometry args={[1, 24]} />
        <meshBasicMaterial color={WARM} transparent opacity={0.1 * night} toneMapped={false} depthWrite={false} />
      </mesh>
      {/* lamps on the flagpoles' feet and tops */}
      {[-0.6, 0.6].map((z) => {
        const [cx, cz] = [Math.cos(0.15), Math.sin(0.15)];
        const [x, zz] = [SHRINE[0] + 1.2 * cx + z * cz, SHRINE[1] - 1.2 * cz + z * cx];
        return (
          <group key={z}>
            <mesh position={[x, hy + 1.22, zz]} scale={0.035 * night}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshBasicMaterial color="#fff0d0" toneMapped={false} />
            </mesh>
            <mesh position={[x, hy + 0.08, zz]} scale={0.05 * night}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshBasicMaterial color={WARM} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
      {/* the ship's deck lights and her outline: a dressing of small lamps along both rails */}
      <group position={[SHIP[0], sy, SHIP[1]]} rotation-y={SHIP_ROT}>
        {SHIP_LAMPS.map(([x, z], i) => (
          <mesh key={i} position={[x * SHIP_L, 0.06 * SHIP_L, z * SHIP_L]} scale={0.03 * night}>
            <sphereGeometry args={[1, 6, 5]} />
            <meshBasicMaterial color="#fff2d8" toneMapped={false} />
          </mesh>
        ))}
        {/* the dressing line from the stem over the mast to the stern */}
        {Array.from({length: 11}, (_, i) => {
          const u = i / 10;
          const z = (-0.42 + u * 0.92) * SHIP_L;
          const y = (0.07 + 0.14 * Math.sin(Math.PI * u)) * SHIP_L;
          return (
            <mesh key={'d' + i} position={[0, y, z]} scale={0.025 * night}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshBasicMaterial color={i % 2 ? '#ffd890' : '#fff2d8'} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
      {/* a candle in each worshipper's hands */}
      {ck > 0.02 &&
        Array.from({length: VISITORS}, (_, i) => {
          const [x, z] = visitorAt(i, t);
          const a = Math.atan2(SHRINE[0] - x, SHRINE[1] - z);
          const flick = 0.85 + 0.15 * Math.sin(t * 13 + i * 2.7);
          return (
            <mesh key={i} position={[x + Math.sin(a) * 0.12, terrainH(x, z) + 0.36, z + Math.cos(a) * 0.12]} scale={0.022 * night * ck * flick}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshBasicMaterial color="#ffd27a" toneMapped={false} />
            </mesh>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ สะพานท่านางสังข์ (2484) and the monument
const Bridge2484: React.FC<{t: number}> = ({t}) => {
  const wk = whiteFlagK(t);
  return (
    <group>
      {Array.from({length: JAPANESE}, (_, i) => {
        const p = japaneseAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
            <Figure c={KHAKI} hat={KHAKI} step={p.step} />
            <Box p={[0.16, 0.85, 0]} s={[0.03, 0.8, 0.03]} c="#3a3a3a" />
          </group>
        );
      })}
      {Array.from({length: CADETS}, (_, i) => {
        const p = cadetAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
            <Figure c={CADET_C} hat={CADET_C} step={p.step} />
            <Box p={[0.16, 0.85, 0]} s={[0.03, 0.8, 0.03]} c="#3a3a3a" />
          </group>
        );
      })}
      {wk > 0.02 && (
        <group position={[WHITE_FLAG[0], 0, WHITE_FLAG[1]]}>
          <Box p={[0, 0.7, 0]} s={[0.03, 1.4, 0.03]} c="#5a3a22" />
          <group position={[0, -0.6 + wk * 0.6, 0]}>
            <Box p={[0.2, 1.2, 0]} s={[0.4, 0.26, 0.01]} c="#f6f4ee" />
          </group>
        </group>
      )}
    </group>
  );
};
const Monument: React.FC<{Y: number}> = ({Y}) => {
  const k = monumentK(Y);
  if (k < 0.02) return null;
  return (
    <group position={[MONUMENT[0], 0, MONUMENT[1]]} scale={[1, k, 1]}>
      <CadetMonument />
    </group>
  );
};

// ------------------------------------------------------------------ ปากน้ำชุมพร: the piers, the fleet, the ferry to เกาะเต่า
const PakNam: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  if (Y < 1950) return null;
  const f = ferryAt(t);
  return (
    <group>
      {MOORINGS.map(([x, z], i) => {
        const a: P = [x + BANK_N[0] * 1.7, z + BANK_N[1] * 1.7];
        const b: P = [x + BANK_N[0] * 0.25, z + BANK_N[1] * 0.25];
        return <Deck key={i} a={a} b={b} w={0.42} />;
      })}
      {DOCKED.map(([x, z], i) => (
        <group key={i} position={[x, 0.04, z]} rotation-y={Math.atan2(0.815, -0.58)}>
          <SquidBoat c={['#2f5f9a', '#2f8a6a', '#a8402a'][i]} lamps={night} />
        </group>
      ))}
      {Y > 2000 &&
        Array.from({length: TRAWLERS}, (_, i) => {
          const p = trawlerAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot}>
              <SquidBoat c={['#2f5f9a', '#c84a2a', '#2f7a9a'][i]} />
            </group>
          );
        })}
      {Y > 2000 && f && (
        <group position={[f.x, 0.04, f.z]} rotation-y={f.rot}>
          <Ferry />
        </group>
      )}
    </group>
  );
};

/** the squid boats' lamps out on the gulf at dusk: the finale's lights (gated on the night, so no bloom by day) */
const GulfLights: React.FC<{night: number; t: number}> = ({night, t}) =>
  night < 0.02 ? null : (
    <group>
      {/* the fleet strung along the horizon, a boat every two and a half units down the tile's sea edge */}
      {Array.from({length: 13}, (_, i) => (
        <group key={'h' + i} position={[82.2 - (i % 2) * 0.8, 0.04, 44 + i * 2.5 + Math.sin(t * 0.1 + i) * 0.3]} rotation-y={i * 0.7} scale={1.2}>
          <SquidBoat lamps={night} />
        </group>
      ))}
      {SQUID.map(([x, z], i) => (
        <group key={i} position={[x + Math.sin(t * 0.1 + i) * 0.3, 0.04, z]} rotation-y={i * 1.3} scale={1.3}>
          <SquidBoat lamps={night} />
        </group>
      ))}
    </group>
  );

export const ChumphonLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <FlatWater shape={SEA_SHAPE} />
    <Cover t={t} />
    <Muster t={t} />
    <War t={t} />
    <Town t={t} Y={Y} />
    <Railway t={t} Y={Y} />
    <Sairi t={t} Y={Y} night={night} terrainH={terrainH} />
    <SairiNight t={t} Y={Y} night={night} terrainH={terrainH} />
    <Bridge2484 t={t} />
    <Monument Y={Y} />
    <PakNam t={t} Y={Y} night={night} />
    <GulfLights night={night} t={t} />
  </group>
);
