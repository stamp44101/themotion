// Krabi's landmarks and every hand-drawn moving thing of its beats (positions from actors.ts, places from places.ts).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {Karst, LongTail, hash} from '../phangnga/Cover';
import {Cart} from '../nan/figures';
import {
  CARRIERS, DIGGERS, LAMPS, LINERS, LONGTAILS, MARCHERS, MARKET_PEOPLE, MOVE_BOATS, OLD_HUTS, PIER_PEOPLE, PULLERS, PULLER_S, RACK_HANDS,
  RIVER_BOATS, RUBBER_TREES, STALLS, TAPPERS, LOOKERS, beatK, carrierAt, cartAt, crabK, diggerAt, digSwordAt, fadeAfter, fadeIn,
  govBoatAt, hallK, heroK, marcherAt, moveBoatAt, oldHallK, oldHutK, parkBoatAt, pierK, pitK, pullerAt, rackK, riseK, riverBoatAt,
  sheetK, smooth, steamerAt, strollerAt, swordsK, tapperAt, treeK,
} from './actors';
import {
  CHAO_FA, CHAO_FA_PIER, CRAB, DIG, HALL, HERO_AT, HERO_L, HERO_TILT, ISLANDS, KKN_E, KKN_H, KKN_R, KKN_W, NIGHT_MARKET, OLD_HALL, OLD_LANDING,
  RACKS, SEA, SWORDS_AT, SWORDS_H, TOWERS, type P,
} from './places';
import {
  Box, CLOTHES, Crab, Deck, Figure, Hall, INDIGO, Mound, Parasol, PlankBoat, Rack, Rope, RubberTree, Stall, Steamer, StiltHouse,
  Sword, UNDYED, WHITE,
} from './models';

const SEA_C = '#2f8796';
const BOAT_C = ['#3a6aa0', '#c84a4a', '#e8b030', '#2f9a5a', '#f1ede2'];

// ------------------------------------------------------------------ the sea: one flat shape, the islands cut out of it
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
const SEA_SHAPE = shapeOf(
  SEA,
  ISLANDS.map((i) => i.poly),
);
/** the water stays matte (roughness 0.5): no glint snaps the frame's light */
const FlatWater: React.FC<{shape: THREE.Shape}> = ({shape}) => (
  <mesh position={[0, -1.3, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth: 1.4, bevelEnabled: false}]} />
    <meshStandardMaterial color={SEA_C} roughness={0.5} metalness={0.15} />
  </mesh>
);
const IslandGround: React.FC<{poly: P[]}> = ({poly}) => {
  const sh = useMemo(() => shapeOf(poly), [poly]);
  return (
    <mesh position={[0, -1.28, 0]} rotation-x={-Math.PI / 2} receiveShadow>
      <extrudeGeometry args={[sh, {depth: 1.33, bevelEnabled: false}]} />
      <meshStandardMaterial color="#d9cfae" roughness={0.95} />
    </mesh>
  );
};
/** ไร่เลย์'s headland of cliffs and พีพีดอน's two karst halves joined by the sand bar */
const Islands: React.FC = () => (
  <group>
    {ISLANDS.map((isl) => (
      <group key={isl.id}>
        <IslandGround poly={isl.poly} />
        {isl.id === 'railay' ? (
          <group>
            {[[-0.6, -0.3, 1, 0.7], [0.7, 0.2, 0.85, 0.6], [0.0, 0.7, 0.7, 0.5], [-0.9, 0.6, 0.6, 0.45]].map(([dx, dz, h, r], j) => (
              <group key={j} position={[isl.c[0] + dx, 0, isl.c[1] + dz]}>
                <Karst H={isl.h * h} R={r} seed={j + 31} lean={(j - 1.5) * 0.05} />
              </group>
            ))}
          </group>
        ) : (
          <group>
            {[[-0.95, -0.1, 1, 0.6], [0.95, 0.15, 0.8, 0.55]].map(([dx, dz, h, r], j) => (
              <group key={j} position={[isl.c[0] + dx, 0, isl.c[1] + dz]}>
                <Karst H={isl.h * h} R={r} seed={j + 41} />
              </group>
            ))}
          </group>
        )}
      </group>
    ))}
  </group>
);
/** เขาขนาบน้ำ, the two hills either side of the river, and the karst towers out on the plain */
const Hills: React.FC<{terrainH: LandmarkProps['terrainH']}> = ({terrainH}) => (
  <group>
    {[KKN_W, KKN_E].map(([x, z], i) => (
      <group key={i} position={[x, terrainH(x, z) - 0.3, z]}>
        <Karst H={KKN_H * (i ? 1.05 : 0.95) + 0.3} R={KKN_R * 0.76} seed={i + 51} lean={i ? -0.06 : 0.06} />
      </group>
    ))}
    {TOWERS.map(([x, z, h, r], i) => (
      <group key={i} position={[x, terrainH(x, z) - 0.4, z]}>
        <Karst H={h + 0.4} R={r * 0.78} seed={i + 61} />
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ the cover: the giant sword hauled out of the earth
const CoverSword: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const L = HERO_L;
  const rise = riseK(t);
  const ground = terrainH(HERO_AT[0], HERO_AT[1]);
  // the blade slides out of the earth along its lean as the villagers haul; as the camera leaves it slides back in over 1.3 s.
  // Nothing under the ground is drawn (cut): the tile is only 1.4 deep.
  const slide = -(1 - rise) * L * 0.97 - (1 - k) * L * rise * 1.02;
  const tilt = HERO_TILT - 0.06 * (1 - smooth(t / 2.5));
  const out = L * 0.76 + slide; // the guard's distance out along the blade
  const guard: [number, number, number] = [HERO_AT[0] - Math.sin(tilt) * out, ground + Math.cos(tilt) * out, HERO_AT[1]];
  const pulling = (1 - smooth((t - 2.5) / 0.4)) * k;
  return (
    <group>
      <group position={[HERO_AT[0], ground, HERO_AT[1]]} rotation-z={tilt}>
        <group position={[0, slide, 0]}>
          <Sword L={L} cut={-slide - 0.3} />
        </group>
      </group>
      <group position={[HERO_AT[0] + 0.5, ground, HERO_AT[1]]}>
        <Mound R={4.2 * Math.min(1, k * 1.5)} t={t} rising={pulling} />
      </group>
      {/* the pullers on two ropes from the guard, leaning back */}
      {Array.from({length: PULLERS}, (_, i) => {
        const p = pullerAt(i, t);
        const gy = terrainH(p.x, p.z);
        const s = PULLER_S * Math.min(1, k * 1.5);
        if (s < 0.05) return null;
        return (
          <group key={i}>
            <group position={[p.x, gy, p.z]} rotation-y={p.rot} scale={s}>
              <Figure c={CLOTHES[i % 5]} hat={i % 2 ? '#c8b078' : undefined} lean={0.35 * pulling} hold step={pulling > 0.02 ? Math.sin(p.step) * 0.08 : 0} />
            </group>
            {i % 3 === 2 && out > 2 && pulling > 0.02 && (
              <Rope a={[guard[0], guard[1], guard[2] + (i < 3 ? -0.8 : 0.8)]} b={[p.x, gy + s * 0.72, p.z]} r={0.35} />
            )}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the legend: two swords dug out of the high ground
const Dig: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => {
  const k = pitK(t);
  if (k < 0.02) return null;
  const g = terrainH(DIG[0], DIG[1]);
  const fade = fadeAfter('sword', t) * fadeIn('sword', t);
  return (
    <group>
      <group position={[DIG[0], g, DIG[1]]}>
        <mesh position={[0, 0.02, 0]} rotation-x={-Math.PI / 2} scale={[0.75 * k, 0.55 * k, 1]}>
          <circleGeometry args={[1, 20]} />
          <meshStandardMaterial color="#6e4c30" roughness={1} />
        </mesh>
        <mesh position={[-0.95, 0, 0.35]} scale={[0.5 * k, 0.22 * k, 0.32 * k]} castShadow>
          <sphereGeometry args={[1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#8a6440" roughness={1} />
        </mesh>
      </group>
      {Array.from({length: DIGGERS}, (_, i) => {
        const p = diggerAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.42 * fade}>
            <Figure c={i % 3 === 0 ? UNDYED : i % 3 === 1 ? INDIGO : WHITE} hat="#c8b078" step={p.walking ? t * 1.7 + i : 0} arm={p.dig ? Math.abs(Math.sin(t * 4 + i)) : undefined} />
          </group>
        );
      })}
      {[0, 1].map((n) => {
        const s = digSwordAt(n, t);
        if (!s || s.up < 0.02) return null;
        // each sword comes up point first out of the pit, then a bearer carries it upright before him
        return (
          <group key={n} position={[s.x, terrainH(s.x, s.z) - 0.32 * (1 - s.up) + 0.08, s.z]} rotation-y={s.rot} scale={fade}>
            <group position={[0, 0, 0.16]} rotation-x={s.walking ? 0.25 : 0}>
              <Sword L={0.34} glow={0.6 * s.up} />
            </group>
          </group>
        );
      })}
      {LOOKERS.map(([x, z], i) => (
        <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.atan2(DIG[0] - x, DIG[1] - z)} scale={0.4 * fade}>
          <Figure c={CLOTHES[(i + 2) % 5]} step={Math.sin(t * 2 + i) * 0.05} />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2415: the town at บ้านตลาดเก่า
const OldTown: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const fade = fadeAfter('town', t) * fadeIn('town', t);
  const boat = govBoatAt(t);
  const hk = oldHallK(t, Y);
  return (
    <group>
      {OLD_HUTS.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} rotation-y={hash(j + 5) * 0.6}>
          <StiltHouse k={oldHutK(j, Y)} i={j} roof="#8a6a44" />
        </group>
      ))}
      {Y > 1860 && <Deck a={[OLD_LANDING[0] + 0.1, OLD_LANDING[1] + 0.05]} b={[OLD_LANDING[0] + 0.9, OLD_LANDING[1] + 0.3]} w={0.36} k={smooth((Y - 1860) / 6)} />}
      {hk > 0.02 && (
        <group position={[OLD_HALL[0], 0, OLD_HALL[1]]} rotation-y={-0.2}>
          <Hall k={hk} w={1.5} roof="#6a4a32" />
        </group>
      )}
      {boat && fade > 0.02 && (
        <group position={[boat.x, 0.02, boat.z]} rotation-y={boat.rot} scale={0.95 * fade}>
          <PlankBoat L={1.3} c="#5a3a22" canopy="#b8402a" crew={4} step={t} />
          <group position={[0, 0.12, 0.05]} scale={0.3}>
            <Parasol c={WHITE} h={1.6} />
          </group>
        </group>
      )}
      {Array.from({length: MARCHERS}, (_, i) => {
        const p = marcherAt(i, t);
        if (!p || fade < 0.02) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * fade}>
            <Figure c={i === 0 ? WHITE : i < 3 ? '#b8402a' : CLOTHES[i % 5]} step={p.moving ? t * 1.6 + i * 0.5 : 0} />
            {i === 0 && <Parasol c={WHITE} h={1.5} />}
            {(i === 1 || i === 2) && <Box p={[0, 0.62, 0.2]} s={[0.22, 0.2, 0.22]} c="#a8323a" />}
          </group>
        );
      })}
      {fade > 0.02 &&
        beatK('town', t) > 0.2 &&
        LINERS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} rotation-y={i % 2 ? Math.PI : 0} scale={0.4 * fade}>
            <Figure c={CLOTHES[(i + 1) % 5]} step={Math.sin(t * 2 + i) * 0.05} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2443: the move to ปากน้ำ, the hall and the pier
const NewTown: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const fade = fadeAfter('move', t) * fadeIn('move', t);
  const hk = hallK(t, Y);
  const pk = pierK(t, Y);
  const st = steamerAt(t);
  const lit = smooth(night / 0.3);
  return (
    <group>
      {hk > 0.02 && (
        <group position={[HALL[0], 0, HALL[1]]} rotation-y={Math.PI / 2}>
          <Hall k={hk} w={1.3} roof={Y > 1975 ? '#c8502a' : '#8a3a2a'} />
        </group>
      )}
      <Deck a={CHAO_FA_PIER[0]} b={CHAO_FA_PIER[1]} w={0.5} k={pk} lit={lit * (Y > 1990 ? 1 : 0)} />
      {Array.from({length: MOVE_BOATS}, (_, i) => {
        const p = moveBoatAt(i, t);
        if (!p || fade < 0.02) return null;
        return (
          <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={0.9 * fade}>
            <PlankBoat L={1.2} canopy={i % 2 ? '#c8a868' : '#a88a5a'} crew={2} step={t + i} />
          </group>
        );
      })}
      {st && st.k > 0.02 && (
        <group position={[st.x, 0.0, st.z]} rotation-y={st.rot} scale={st.k}>
          <Steamer t={t} />
        </group>
      )}
      {Array.from({length: CARRIERS}, (_, i) => {
        const p = carrierAt(i, t);
        if (!p || fade < 0.02) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * fade}>
            <Figure c={CLOTHES[i % 5]} hat="#c8b078" step={t * 1.8 + i * 0.4} load={p.loaded} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ rubber
const Rubber: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const fade = fadeAfter('rubber', t) * fadeIn('rubber', t);
  const rk = rackK(t, Y);
  const sk = sheetK(t, Y);
  const cart = cartAt(t);
  const n = RUBBER_TREES.length;
  return (
    <group>
      {Y > 1924 &&
        RUBBER_TREES.map(([x, z], j) => {
          const k = treeK(j, n, Y);
          if (k < 0.02) return null;
          return (
            <group key={j} position={[x, terrainH(x, z), z]} scale={0.78}>
              <RubberTree k={k} seed={j} />
            </group>
          );
        })}
      {rk > 0.02 &&
        [0, 1, 2].map((r) => {
          const x = RACKS[0] + (r - 1) * 0.15;
          const z = RACKS[1] + (r - 1) * 0.75;
          return (
            <group key={r} position={[x, terrainH(x, z), z]} rotation-y={0.1} scale={0.55}>
              <Rack k={rk} sheets={sk} />
            </group>
          );
        })}
      {Array.from({length: TAPPERS}, (_, i) => {
        const p = tapperAt(i, t);
        if (!p || fade < 0.02) return null;
        return (
          <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.42 * fade}>
            <Figure c={i % 2 ? INDIGO : UNDYED} hat="#c8b078" step={p.tap ? 0 : t * 1.4 + i} arm={p.tap ? 0.9 : undefined} pail />
          </group>
        );
      })}
      {fade > 0.02 &&
        Array.from({length: RACK_HANDS}, (_, i) => {
          const x = RACKS[0] + 0.55;
          const z = RACKS[1] - 0.9 + i * 0.6;
          return (
            <group key={i} position={[x, terrainH(x, z), z]} rotation-y={-Math.PI / 2} scale={0.42 * fade}>
              <Figure c={i % 2 ? WHITE : INDIGO} arm={0.5 + 0.4 * Math.abs(Math.sin(t * 2.2 + i))} />
            </group>
          );
        })}
      {cart && fade > 0.02 && (
        <group position={[cart.x, terrainH(cart.x, cart.z), cart.z]} rotation-y={cart.rot} scale={0.3 * fade}>
          <Cart step={t} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ 2526: longtails from the pier out to the islands
const Park: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const fade = fadeAfter('park', t) * fadeIn('park', t);
  if (fade < 0.02 || Y < 1975 || Y > 1990) return null;
  return (
    <group>
      {Array.from({length: LONGTAILS}, (_, i) => {
        const p = parkBoatAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={1.5 * fade}>
            <LongTail c={BOAT_C[i % 5]} crew={4} roof={i > 0} wake={p.wait ? 0 : 1} />
          </group>
        );
      })}
      {Array.from({length: PIER_PEOPLE}, (_, i) => {
        // visitors waiting on the pier deck (it runs east into the river)
        const u = (i % 5) / 4;
        const x = CHAO_FA_PIER[0][0] + (CHAO_FA_PIER[1][0] - CHAO_FA_PIER[0][0]) * (0.15 + u * 0.7);
        const z = CHAO_FA_PIER[0][1] + (CHAO_FA_PIER[1][1] - CHAO_FA_PIER[0][1]) * (0.15 + u * 0.7) + (i < 5 ? -0.1 : 0.1);
        return (
          <group key={i} position={[x, 0.37, z]} rotation-y={Math.PI / 2} scale={0.3 * fade}>
            <Figure c={CLOTHES[i % 5]} step={Math.sin(t + i) * 0.1} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the riverfront: the black crab and the night market
const Riverfront: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const ck = crabK(Y);
  const lit = smooth(night / 0.3);
  const crowd = smooth((Y - 2012.5) / 1.2);
  return (
    <group>
      {ck > 0.02 && (
        <group position={[CRAB[0], 0, CRAB[1]]} rotation-y={Math.PI / 2} scale={0.8}>
          <Crab k={ck} lit={lit} />
        </group>
      )}
      {crowd > 0.02 &&
        STALLS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} scale={crowd}>
            <Stall i={i} lit={lit} />
          </group>
        ))}
      {crowd > 0.02 &&
        Array.from({length: MARKET_PEOPLE}, (_, i) => {
          const p = strollerAt(i, t);
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.27 * crowd}>
              <Figure c={CLOTHES[i % 5]} step={t * 1.2 + i * 0.4} hat={i % 4 === 0 ? '#c8b078' : undefined} />
            </group>
          );
        })}
      {/* the lamps along the riverfront: posts from the tourist era, lit at dusk and through the night */}
      {Y > 1995 &&
        LAMPS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <Box p={[0, 0.25, 0]} s={[0.03, 0.5, 0.03]} c="#4a4a4a" />
            {lit > 0.02 && (
              <mesh position={[0, 0.52, 0]}>
                <sphereGeometry args={[0.07, 8, 6]} />
                <meshBasicMaterial color="#ffd890" toneMapped={false} transparent opacity={lit} />
              </mesh>
            )}
          </group>
        ))}
      {/* moored longtails off the pier from the motor age on */}
      {Y > 1960 &&
        [[1.9, -1.6, 0.3], [2.0, -3.0, 0.1], [1.4, -4.4, -0.1]].map(([x, z, a], i) => (
          <group key={i} position={[x + Math.sin(t * 0.5 + i) * 0.03, 0.02, z]} rotation-y={a} scale={0.9}>
            <LongTail c={BOAT_C[(i + 2) % 5]} crew={0} roof={i !== 1} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: longtails between the peaks, the swords rise
const Payoff: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']; night: number}> = ({t, Y, terrainH, night}) => {
  const sk = swordsK(t);
  const g = terrainH(SWORDS_AT[0], SWORDS_AT[1]);
  // the swords and the boats' lamps glow with the night (soft: the blades stay matte)
  const glow = smooth(night / 0.4);
  return (
    <group>
      {Y > 2020 &&
        Array.from({length: RIVER_BOATS}, (_, i) => {
          const p = riverBoatAt(i, t);
          return (
            <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={0.95}>
              <LongTail c={BOAT_C[i % 5]} crew={3} roof={i % 2 === 0} wake={1} />
              {glow > 0.02 && (
                <mesh position={[0, 0.5, 0.45]}>
                  <sphereGeometry args={[0.05, 6, 4]} />
                  <meshBasicMaterial color="#ffd890" toneMapped={false} transparent opacity={glow} />
                </mesh>
              )}
            </group>
          );
        })}
      {sk > 0.02 && (
        // the two ancient swords of the seal, crossed, rising slowly out of the ground behind เขาขนาบน้ำ
        <group position={[SWORDS_AT[0], g - (1 - sk) * SWORDS_H * 1.1, SWORDS_AT[1]]}>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.9, 0, 0]} rotation-z={s * 0.42}>
              <Sword L={SWORDS_H} glow={0.4 * glow} cut={(1 - sk) * SWORDS_H * 1.1 - 0.3} />
            </group>
          ))}
        </group>
      )}
    </group>
  );
};

export const KrabiLandmarks: React.FC<LandmarkProps> = ({Y, t, terrainH, night}) => (
  <group>
    <FlatWater shape={SEA_SHAPE} />
    <Islands />
    <Hills terrainH={terrainH} />
    <CoverSword t={t} terrainH={terrainH} />
    <Dig t={t} terrainH={terrainH} />
    <OldTown t={t} Y={Y} />
    <NewTown t={t} Y={Y} night={night} />
    <Rubber t={t} Y={Y} terrainH={terrainH} />
    <Park t={t} Y={Y} />
    <Riverfront t={t} Y={Y} night={night} />
    <Payoff t={t} Y={Y} terrainH={terrainH} night={night} />
    {/* moonlight from high in the west-north-west: rims the limestone peaks' west faces against the night sky, and stays out
        of the river's reflection toward the camera */}
    {night > 0.02 && (
      <directionalLight position={[KKN_W[0] - 40, 34, KKN_W[1] - 14]} intensity={1.1 * smooth(night / 0.6)} color="#b8c8ff" target-position={[KKN_W[0], 0, KKN_W[1]]} />
    )}
  </group>
);
void CHAO_FA;
void NIGHT_MARKET;
