import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {Dredge, Karst, LongTail, NailRock, Rings, hash} from './Cover';
import {
  BEACH, CARRIERS, CHINESE, DIGGERS, DREDGE_AT, DREDGE_CREW, DREDGE_ROT, HUTS, LINERS, LONGTAILS, MARCHERS, PANYI_HOUSES, PIER_PEOPLE,
  PIT, PITCH, REF_BOATS, SAILS, SLUICE_FOOT, SLUICE_HEAD, TAPU_H, TOUR_BOATS, VISITORS, WALKERS, WASHERS, beatK, carrierAt, carveK,
  chainAt, coverBoatAt, crewAt, dredgeK, fadeAfter, govBoatAt, hallK, heroK, hutK, marcherAt, panyiK, parkBoatAt, pitchK, pondK,
  refBoatAt, smokeK, smooth, tailK, tinK, tourBoatAt, visitorAt, walkerAt,
} from './actors';
import {HALL, HERO_AT, HERO_H, ISLANDS, PANYI, PHINGKAN, POND, RIDGE_TOWERS, SEA, TAPU, THA_DAN, THA_DAN_PIER, type P} from './places';

const SEA_C = '#2e8a9a';
const WHITE = '#f1ede2';
const INDIGO = '#2e3a6b';
const UNDYED = '#d8c9a6';
const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO];

export const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);

// ------------------------------------------------------------------ the sea: one flat shape, the islands cut out of it
export const shapeOf = (pts: P[], holes: P[][] = []) => {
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
/** the island's beach ring (sand round the karst) */
const IslandGround: React.FC<{poly: P[]}> = ({poly}) => {
  const sh = useMemo(() => shapeOf(poly), [poly]);
  return (
    <mesh position={[0, -1.28, 0]} rotation-x={-Math.PI / 2} receiveShadow>
      <extrudeGeometry args={[sh, {depth: 1.33, bevelEnabled: false}]} />
      <meshStandardMaterial color="#d9cfae" roughness={0.95} />
    </mesh>
  );
};
const Islands: React.FC<{Y: number}> = () => (
  <group>
    {ISLANDS.map((isl, i) => (
      <group key={isl.id}>
        <IslandGround poly={isl.poly} />
        {isl.id === 'phingkan' ? (
          // เขาพิงกัน: two blocks leaning on each other, the beach between them facing เกาะตาปู
          <group>
            <group position={[isl.c[0] - 0.75, 0, isl.c[1] + 0.1]}>
              <Karst H={isl.h} R={0.6} seed={11} lean={0.12} />
            </group>
            <group position={[isl.c[0] + 0.75, 0, isl.c[1] + 0.15]}>
              <Karst H={isl.h * 0.85} R={0.55} seed={13} lean={-0.14} />
            </group>
          </group>
        ) : (
          <group position={[isl.c[0], 0, isl.c[1]]}>
            <Karst H={isl.h} R={isl.r * 0.8} seed={i + 2} />
          </group>
        )}
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ people
/** a person, ~1 unit tall at scale 1: legs, a body in `c`, a head; `step` swings the legs */
const Figure: React.FC<{c: string; step?: number; hat?: string; arm?: number; load?: boolean}> = ({c, step = 0, hat, arm, load}) => {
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
          <coneGeometry args={[0.2, 0.1, 10]} />
          <meshStandardMaterial color={hat} roughness={0.8} />
        </mesh>
      )}
      {arm !== undefined && (
        <mesh position={[0.16, 0.8, 0]} rotation-z={-0.3 - arm}>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 5]} />
          <meshStandardMaterial color="#8a5a3a" />
        </mesh>
      )}
      {load && (
        // the shoulder pole (คาน) and two baskets of ore
        <group position={[0, 0.86, 0]}>
          <mesh rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.015, 0.015, 0.7, 4]} />
            <meshStandardMaterial color="#8a6a40" />
          </mesh>
          {[-0.32, 0.32].map((x) => (
            <mesh key={x} position={[x, -0.2, 0]}>
              <cylinderGeometry args={[0.1, 0.08, 0.14, 8]} />
              <meshStandardMaterial color="#a88a5a" roughness={0.9} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};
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
/** a plank boat, bow to +z, length L, at the river's scale */
const PlankBoat: React.FC<{L?: number; c?: string; canopy?: string; crew?: number; step?: number}> = ({L = 1.1, c = '#6b4325', canopy, crew = 1, step = 0}) => {
  const W = L * 0.3;
  return (
    <group>
      {/* the hull: a flat-bottomed midship with pointed, raised bow and stern, a pale gunwale so it reads as a boat */}
      <Box p={[0, 0.06, 0]} s={[W, 0.12, L * 0.62]} c={c} />
      {[1, -1].map((sd) => (
        <mesh key={sd} position={[0, 0.1, sd * L * 0.39]} rotation-x={(sd * Math.PI) / 2} rotation-y={Math.PI / 4} scale={[1, 1, 0.55]}>
          <coneGeometry args={[W * 0.72, L * 0.18, 4]} />
          <meshStandardMaterial color={c} roughness={0.85} />
        </mesh>
      ))}
      {[-1, 1].map((sx) => (
        <Box key={sx} p={[sx * W * 0.48, 0.13, 0]} s={[0.03, 0.03, L * 0.64]} c="#c8a878" />
      ))}
      {canopy && (
        // a curved mat roof over the cargo
        <mesh position={[0, 0.16, -L * 0.04]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[W * 0.48, W * 0.48, L * 0.36, 10, 1, true, -Math.PI / 2, Math.PI]} />
          <meshStandardMaterial color={canopy} side={THREE.DoubleSide} roughness={0.9} />
        </mesh>
      )}
      {Array.from({length: crew}, (_, i) => (
        <group key={i} position={[0, 0.1, (canopy ? -L * 0.34 : -L * 0.3) + i * (canopy ? L * 0.6 : 0.22)]} scale={0.3}>
          <Figure c={CLOTHES[i % 3]} />
          {i === 0 && (
            <mesh position={[0.4, 0.6, 0]} rotation-z={-0.4 + Math.sin(step * 4) * 0.15}>
              <cylinderGeometry args={[0.03, 0.03, 2.6, 4]} />
              <meshStandardMaterial color="#5a3a22" />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
};
/** a deck on piers over the water, from a to b */
const Deck: React.FC<{a: P; b: P; w: number; k?: number; c?: string}> = ({a, b, w, k = 1, c = '#a8916c'}) => {
  if (k < 0.02) return null;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * k;
  const r = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(2, Math.round(len / 0.6));
  return (
    <group position={[a[0], 0, a[1]]} rotation-y={r}>
      <Box p={[0, 0.34, len / 2]} s={[w, 0.06, len]} c={c} />
      {Array.from({length: n + 1}, (_, i) =>
        [-1, 1].map((s) => <Box key={`${i}${s}`} p={[s * w * 0.4, 0.1, (i / n) * len]} s={[0.05, 0.5, 0.05]} c="#5a4632" />),
      )}
    </group>
  );
};
/** a stilt house (บ้านยกพื้น), ~0.6 units, raised on posts; on land or over the water */
const StiltHouse: React.FC<{k: number; i: number; roof?: string}> = ({k, i, roof}) =>
  k < 0.02 ? null : (
    <group scale={k}>
      {[[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]].map(([x, z], j) => (
        <Box key={j} p={[x, 0.17, z]} s={[0.04, 0.34, 0.04]} c="#5a4632" />
      ))}
      <Box p={[0, 0.36, 0]} s={[0.56, 0.04, 0.44]} c="#a8916c" />
      <Box p={[0, 0.5, 0]} s={[0.46, 0.24, 0.36]} c={i % 3 === 0 ? '#c8b088' : i % 3 === 1 ? '#d8d0c0' : '#9ab0b8'} />
      <HipRoof w={0.56} l={0.46} h={0.24} y={0.62} color={roof ?? (i % 2 ? '#8a4a32' : '#4a6a8a')} />
    </group>
  );

// ------------------------------------------------------------------ the cover: เกาะตาปู at legend scale
const CoverNail: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const b = coverBoatAt(t);
  return (
    <group>
      <group position={[HERO_AT[0], -0.2, HERO_AT[1]]} scale={k}>
        <NailRock H={HERO_H} carve={carveK(t)} t={t} tools />
      </group>
      {b.k > 0.02 && (
        <group position={[b.x, 0.02, b.z]} rotation-y={b.rot} scale={2.4 * b.k * k}>
          <LongTail c="#2f6fb0" crew={2} wake={1} />
        </group>
      )}
      <group position={[HERO_AT[0], 0, HERO_AT[1]]}>
        <Rings k={(t * 0.6) % 1} R={HERO_H * 0.3} />
      </group>
    </group>
  );
};
/** เกาะตาปู itself, at the clip's scale (always there; hidden under the giant during the cover) */
const RealTapu: React.FC<{t: number}> = ({t}) =>
  heroK(t) > 0.5 ? null : (
    <group position={[TAPU[0], -0.05, TAPU[1]]}>
      <NailRock H={TAPU_H} />
    </group>
  );

// ------------------------------------------------------------------ the bay's boats
const Sails: React.FC<{t: number; Y: number}> = ({t, Y}) =>
  Y > 1950 ? null : (
    <group>
      {SAILS.map(([x, z], i) => (
        <group key={i} position={[x + Math.sin(t * 0.2 + i) * 0.6, 0.02, z]} rotation-y={0.4 + i} scale={1.3}>
          <PlankBoat L={1.4} c="#7a4a2a" crew={2} />
          <mesh position={[0.03, 0.95, 0]} rotation-y={Math.PI / 2}>
            <planeGeometry args={[0.9, 1.0]} />
            <meshStandardMaterial color={i % 2 ? '#d8c9a6' : '#c86a3a'} side={THREE.DoubleSide} roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );

// ------------------------------------------------------------------ the refugees from Thalang (Rama II's reign)
const Refuge: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const f = fadeAfter('refuge', t);
  return (
    <group>
      {/* the huts they raise stay (the first of the town) */}
      {Y > 1803 &&
        HUTS.map(([x, z], j) => (
          <group key={j} position={[x, 0, z]} rotation-y={j * 0.7}>
            <StiltHouse k={hutK(j, t, Y)} i={j} roof="#b89a64" />
          </group>
        ))}
      {/* the Chinese settlers' row (James Low's note: their houses roomy and in order) */}
      {Y > 1803 &&
        Y < 1870 &&
        CHINESE.map(([x, z], j) =>
          hutK(j, t, Y) < 0.02 ? null : (
          <group key={j} position={[x, 0, z]} rotation-y={-0.4} scale={[1, hutK(j, t, Y), 1]}>
            <Box p={[0, 0.25, 0]} s={[0.8, 0.5, 0.5]} c="#d8d0c0" />
            <HipRoof w={0.9} l={0.6} h={0.26} y={0.5} color="#7a3a2a" />
          </group>
          ),
        )}
      {f > 0.02 &&
        Array.from({length: REF_BOATS}, (_, i) => {
          const p = refBoatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={f}>
              <PlankBoat L={0.8} c="#7a4a2a" crew={2} canopy={i % 2 ? '#b89a64' : undefined} step={t + i} />
            </group>
          );
        })}
      {f > 0.02 &&
        Array.from({length: WALKERS}, (_, i) => {
          const p = walkerAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * f}>
              <Figure c={i % 5 === 4 ? INDIGO : CLOTHES[i % 3]} step={p.walking ? t * 1.6 + i * 0.3 : 0} hat={i % 5 === 4 ? '#b89a64' : undefined} load={i % 3 === 0} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ 2383: the hall under เขาช้าง and the procession
const Hall: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.12, 0]} s={[1.9, 0.24, 1.2]} c="#cfc4ae" />
      {Array.from({length: 6}, (_, i) => (
        <Box key={i} p={[-0.75 + i * 0.3, 0.55, 0.45]} s={[0.06, 0.62, 0.06]} c="#6b4325" />
      ))}
      <Box p={[0, 0.55, -0.1]} s={[1.6, 0.62, 0.8]} c="#a87a4a" />
      <HipRoof w={2.0} l={1.3} h={0.7} y={0.86} color="#8a3a2a" />
      {/* the flagpole */}
      <Box p={[0, 0.9, 1.1]} s={[0.03, 1.8, 0.03]} c="#4a3020" />
      <Box p={[0.2, 1.6, 1.1]} s={[0.4, 0.26, 0.02]} c="#c8102e" />
    </group>
  );
const Found: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const f = fadeAfter('found', t);
  const g = govBoatAt(t);
  return (
    <group>
      {Y > 1838 && (
        <group position={[HALL[0], 0, HALL[1]]} rotation-y={0.25}>
          <Hall k={hallK(t, Y)} />
        </group>
      )}
      {g && f > 0.02 && (
        <group position={[g.x, 0.02, g.z]} rotation-y={g.rot} scale={f}>
          <PlankBoat L={0.95} c="#5a2a1a" canopy="#c8a040" crew={3} step={t} />
        </group>
      )}
      {f > 0.02 &&
        Array.from({length: MARCHERS}, (_, i) => {
          const p = marcherAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * f}>
              <Figure c={i === 0 ? '#e8d8a8' : i < 3 ? '#c8402a' : i % 2 ? WHITE : '#7a2a22'} step={p.moving ? t * 1.5 + i * 0.3 : 0} hat={i === 0 ? '#c8a040' : undefined} />
              {i === 0 && (
                <group position={[0.25, 0, -0.2]}>
                  <Parasol c="#f2c230" h={1.9} />
                </group>
              )}
              {i < 3 && i > 0 && (
                <mesh position={[0, 0.62, 0.2]} rotation-x={Math.PI / 2}>
                  <cylinderGeometry args={[0.14, 0.14, 0.2, 10]} />
                  <meshStandardMaterial color="#8a2a1a" />
                </mesh>
              )}
            </group>
          );
        })}
      {f > 0.02 &&
        beatK('found', t) > 0.2 &&
        LINERS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} rotation-y={i % 2 ? 0 : Math.PI} scale={0.4 * f}>
            <Figure c={CLOTHES[i % 3]} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ tin: the open pit and the sluice (19th century)
const Tin: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = tinK(t, Y) * fadeAfter('tin', t);
  if (k < 0.02) return null;
  const [hx, hz] = SLUICE_HEAD;
  const [fx, fz] = SLUICE_FOOT;
  const len = Math.hypot(fx - hx, fz - hz);
  const rot = Math.atan2(fx - hx, fz - hz);
  return (
    <group>
      {/* the pit: bare red-brown earth, the water at its bottom */}
      <mesh position={[PIT[0], 0.03, PIT[1]]} rotation-x={-Math.PI / 2} scale={[1.2 * k, 0.9 * k, 1]}>
        <circleGeometry args={[1, 24]} />
        <meshStandardMaterial color="#9a6a44" roughness={1} />
      </mesh>
      <mesh position={[PIT[0], 0.05, PIT[1]]} rotation-x={-Math.PI / 2} scale={[0.5 * k, 0.35 * k, 1]}>
        <circleGeometry args={[1, 18]} />
        <meshStandardMaterial color="#6a8a8a" roughness={0.3} />
      </mesh>
      {/* the sluice (รางเหมือง): a long wooden trough on trestles, sloping down; water running through it */}
      <group position={[hx, 0, hz]} rotation-y={rot} scale={k}>
        {Array.from({length: 6}, (_, i) => (
          <Box key={i} p={[0, 0.32 - (i / 5) * 0.18, (i / 5) * len]} s={[0.3, 0.06, 0.04]} c="#5a4632" />
        ))}
        {Array.from({length: 6}, (_, i) =>
          [-0.12, 0.12].map((x) => <Box key={`${i}${x}`} p={[x, 0.16 - (i / 5) * 0.09, (i / 5) * len]} s={[0.03, 0.32 - (i / 5) * 0.18, 0.03]} c="#5a4632" />),
        )}
        <mesh position={[0, 0.38 - 0.09, len / 2]} rotation-x={Math.atan2(0.18, len)}>
          <boxGeometry args={[0.24, 0.08, len]} />
          <meshStandardMaterial color="#8a6a40" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.425 - 0.09, len / 2]} rotation-x={Math.atan2(0.18, len)}>
          <boxGeometry args={[0.16, 0.01, len]} />
          <meshStandardMaterial color="#8ab8c0" roughness={0.2} />
        </mesh>
      </group>
      {/* the tailings fan at the sluice's foot */}
      <mesh position={[fx + 0.3, 0.03, fz + 0.2]} rotation-x={-Math.PI / 2} scale={[0.8 * k, 0.5 * k, 1]}>
        <circleGeometry args={[1, 16]} />
        <meshStandardMaterial color="#d8ccb0" roughness={1} />
      </mesh>
      {/* diggers in the pit */}
      {Array.from({length: DIGGERS}, (_, i) => {
        const a = (i / DIGGERS) * Math.PI * 2;
        return (
          <group key={i} position={[PIT[0] + Math.cos(a) * 0.7, 0, PIT[1] + Math.sin(a) * 0.5]} rotation-y={a + Math.PI / 2} scale={0.42 * k}>
            <Figure c={i % 2 ? INDIGO : UNDYED} hat="#c8b078" arm={Math.abs(Math.sin(t * 4 + i))} />
          </group>
        );
      })}
      {/* carriers with baskets on shoulder poles, pit to sluice head and back */}
      {Array.from({length: CARRIERS}, (_, i) => {
        const p = carrierAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * k}>
            <Figure c={i % 3 === 0 ? UNDYED : INDIGO} hat="#c8b078" step={t * 1.8 + i * 0.4} load={p.loaded} />
          </group>
        );
      })}
      {/* washers raking along the sluice */}
      {Array.from({length: WASHERS}, (_, i) => {
        const u = (i + 0.5) / WASHERS;
        return (
          <group key={i} position={[hx + (fx - hx) * u + 0.3, 0, hz + (fz - hz) * u - 0.25]} rotation-y={rot - Math.PI / 2} scale={0.42 * k}>
            <Figure c={i % 2 ? WHITE : INDIGO} hat="#c8b078" arm={0.4 + 0.5 * Math.abs(Math.sin(t * 3 + i))} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the dredge in its pond
const POND_SHAPE = shapeOf(Array.from({length: 20}, (_, i) => {
  const a = (i / 20) * Math.PI * 2;
  const k = 1 + 0.08 * Math.sin(i * 1.7);
  return [Math.cos(a) * POND.rx * k, Math.sin(a) * POND.rz * k] as P;
}));
const DredgePond: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const pk = pondK(t, Y);
  const dk = dredgeK(t, Y);
  const tk = tailK(t, Y);
  const rust = smooth((Y - 1986) / 6);
  return (
    <group>
      {pk > 0.02 && (
        <group position={[POND.c[0], 0, POND.c[1]]} scale={[pk, 1, pk]}>
          {/* the bare spoil round the pond, then the water */}
          <mesh position={[0, 0.02, 0]} rotation-x={-Math.PI / 2} scale={[POND.rx + 0.8, POND.rz + 0.7, 1]}>
            <circleGeometry args={[1, 28]} />
            <meshStandardMaterial color="#c8b490" roughness={1} />
          </mesh>
          <FlatWater shape={POND_SHAPE} color="#5f9a92" y={-0.03} />
        </group>
      )}
      {/* the tailings heap behind the stern */}
      {tk > 0.02 && (
        <mesh position={[POND.c[0] - 3.4, 0.0, POND.c[1] - 2.4]} scale={[1.4, 0.7 * tk, 1.0]} castShadow>
          <sphereGeometry args={[1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#d6c8a8" roughness={1} />
        </mesh>
      )}
      {dk > 0.02 && (
        <group position={[DREDGE_AT[0], 0.0, DREDGE_AT[1]]} rotation-y={DREDGE_ROT} scale={2.6}>
          <Dredge build={dk} chain={chainAt(t, Y)} smoke={smokeK(t, Y)} t={t} rust={rust} />
        </group>
      )}
      {Array.from({length: DREDGE_CREW}, (_, i) => {
        const p = crewAt(i, t, Y);
        if (!p || p.k < 0.02 || Y > 1990) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42 * p.k}>
            <Figure c={i % 2 ? INDIGO : '#e8e0c8'} hat="#c8b078" step={p.walking ? t * 1.6 + i : 0} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the national park: the pier at ท่าด่าน, longtails
const Park: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {Y > 1975 && <Deck a={THA_DAN_PIER[0]} b={THA_DAN_PIER[1]} w={0.4} />}
    {Y > 1975 && (
      <group position={[THA_DAN[0] - 0.8, 0, THA_DAN[1] + 0.5]} rotation-y={0.3}>
        <Box p={[0, 0.25, 0]} s={[0.9, 0.5, 0.6]} c="#d8d0c0" />
        <HipRoof w={1.0} l={0.7} h={0.3} y={0.5} color="#3a6a4a" />
      </group>
    )}
    {Y > 1979 &&
      Y < 1984 &&
      Array.from({length: LONGTAILS}, (_, i) => {
        const p = parkBoatAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={1.3 * fadeAfter('park', t)}>
            <LongTail c={i === 0 ? '#2f7a4a' : ['#3a6aa0', '#c84a4a', '#e8b030'][i % 3]} crew={i === 0 ? 2 : 4} roof={i > 0} wake={p.wait ? 0 : 1} />
          </group>
        );
      })}
    {Y > 1979 &&
      Y < 1984 &&
      Array.from({length: PIER_PEOPLE}, (_, i) => (
        <group key={i} position={[THA_DAN[0] - 0.6 + (i % 5) * 0.28, 0, THA_DAN[1] + 0.3 + Math.floor(i / 5) * 0.3]} rotation-y={Math.PI / 2} scale={0.36 * fadeAfter('park', t)}>
          <Figure c={['#f2f2f2', '#3a6ab0', '#e8b030', '#c84a4a'][i % 4]} step={Math.sin(t + i) * 0.1} />
        </group>
      ))}
  </group>
);
/** longtails working the channels and the bay from the motor age on (outside the park beat) */
const Channels: React.FC<{t: number; Y: number}> = ({t, Y}) =>
  Y < 1960 ? null : (
    <group>
      {[[-11.5, 58.0, 0.2], [-7.1, 45.0, 0.1], [16.4, 56.0, 0.5], [-21.0, 74.0, 2.0], [3.0, 80.0, 0.6]].map(([x, z, a], i) => (
        <group key={i} position={[x + Math.sin(t * 0.3 + i) * (i < 3 ? 0.1 : 0.5), 0.02, z + Math.cos(t * 0.3 + i) * (i < 3 ? 0.4 : 0.6)]} rotation-y={i < 3 ? a : a + t * 0.05} scale={1.2}>
          <LongTail c={['#3a6aa0', '#c84a4a', '#e8b030'][i % 3]} crew={2} wake={1} />
        </group>
      ))}
    </group>
  );

// ------------------------------------------------------------------ เกาะปันหยี: the village on piers
const Panyi: React.FC<{t: number; Y: number}> = ({Y}) => (
  <group>
    {PANYI_HOUSES.map(([x, z], j) => {
      const k = panyiK(j, PANYI_HOUSES.length, Y);
      if (k < 0.02) return null;
      return (
        <group key={j} position={[x, 0, z]} rotation-y={hash(j) * 0.3}>
          <StiltHouse k={k} i={j} />
        </group>
      );
    })}
    {/* the walkway along the front */}
    {panyiK(0, 1, Y) > 0.02 && <Deck a={[PANYI[0] - 2.6, PANYI[1] + 1.0]} b={[PANYI[0] + 1.6, PANYI[1] + 1.0]} w={0.22} k={smooth((Y - 1830) / 60)} />}
    {/* the mosque with its gold dome */}
    {Y > 1950 && (
      <group position={[PANYI[0] - 0.4, 0, PANYI[1] + 1.6]}>
        <Deck a={[0, -0.4]} b={[0, 0.4]} w={0.8} />
        <Box p={[0, 0.55, 0]} s={[0.6, 0.4, 0.6]} c="#f1ede2" />
        <mesh position={[0, 0.86, 0]}>
          <sphereGeometry args={[0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#d8a830" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
    )}
    {/* the floating football pitch: a deck on floats with its goals */}
    {pitchK(Y) > 0.02 && (
      <group position={[PITCH[0], 0, PITCH[1]]} scale={[pitchK(Y), 1, pitchK(Y)]}>
        <Box p={[0, 0.22, 0]} s={[1.6, 0.06, 1.0]} c="#c8a868" />
        {[-0.7, 0.7].map((x) => (
          <Box key={x} p={[x, 0.32, 0]} s={[0.04, 0.16, 0.3]} c={WHITE} />
        ))}
        {Array.from({length: 6}, (_, i) => (
          <Box key={i} p={[-0.6 + (i % 3) * 0.6, 0.1, -0.35 + Math.floor(i / 3) * 0.7]} s={[0.2, 0.2, 0.2]} c="#3a5a6a" />
        ))}
      </group>
    )}
  </group>
);

// ------------------------------------------------------------------ the payoff: tour boats round เกาะตาปู, the crowd on the beach
const Payoff: React.FC<{t: number; Y: number}> = ({t, Y}) =>
  Y < 1975 ? null : (
    <group>
      {Array.from({length: TOUR_BOATS}, (_, i) => {
        const p = tourBoatAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={0.9}>
            <LongTail c={['#3a6aa0', '#c84a4a', '#e8b030', '#2f9a5a', '#f1ede2'][i % 5]} crew={5} roof wake={1} />
          </group>
        );
      })}
      {Y > 2012 &&
        Array.from({length: VISITORS}, (_, i) => {
          const [x, z] = visitorAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(TAPU[0] - x, TAPU[1] - z)} scale={0.3}>
              <Figure c={['#f2f2f2', '#3a6ab0', '#e8b030', '#c84a4a', '#2f9a5a'][i % 5]} step={Math.sin(t + i) * 0.1} />
            </group>
          );
        })}
      {/* longtails pulled up at the beach */}
      {[[-0.6, -0.1, 2.9], [0.5, -0.05, 3.3]].map(([dx, dz, r], i) => (
        <group key={i} position={[BEACH[0] + dx, 0.02, BEACH[1] + dz - 0.5]} rotation-y={r} scale={0.9}>
          <LongTail c={['#e8b030', '#3a6aa0'][i]} crew={0} roof />
        </group>
      ))}
      <group position={[PHINGKAN[0], 0, PHINGKAN[1]]} />
    </group>
  );

/** the limestone towers on the valley's ridges */
const RidgeTowers: React.FC<{terrainH: LandmarkProps['terrainH']}> = ({terrainH}) => (
  <group>
    {RIDGE_TOWERS.map(([x, z, h, r], i) => (
      <group key={i} position={[x, terrainH(x, z) - 0.6, z]}>
        <Karst H={h + 0.6} R={r} seed={i + 21} />
      </group>
    ))}
  </group>
);

export const PhangngaLandmarks: React.FC<LandmarkProps> = ({Y, t, terrainH}) => (
  <group>
    <FlatWater shape={SEA_SHAPE} />
    <RidgeTowers terrainH={terrainH} />
    <Islands Y={Y} />
    <CoverNail t={t} />
    <RealTapu t={t} />
    <Sails t={t} Y={Y} />
    <Refuge t={t} Y={Y} />
    <Found t={t} Y={Y} />
    <Tin t={t} Y={Y} />
    <DredgePond t={t} Y={Y} />
    <Park t={t} Y={Y} />
    <Channels t={t} Y={Y} />
    <Panyi t={t} Y={Y} />
    <Payoff t={t} Y={Y} />
  </group>
);
