import React from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof, SmallChedi} from '../../engine/parts';
import {Biplane} from '../nan/figures';
import {EclipseSun, Telescope, sideDir, viewDir} from './Cover';
import {
  AIRMEN, BACK_AT, BACK_S, BARGES, FIRST_HOUSES, FISH_BOATS, KOLAK_BOATS, MONKS, PARKED, PARTY, PORTERS,
  SCOPE_PITCH, SCOPE_YAW, SOLDIERS, STAIR, TRAIN_CARS, VISITORS, airfieldK, airmanAt, backK, bargeAt, campK, carAt, chediK, climberAt, clamp01, coverMoonK, fairK, firstHouseK, firstTrainAt, fishBoatAt, growTrainAt,
  kolakBoatAt, parkK, partyAt, planeAt, porterAt, railLaidTo, relicGlow, royalBoatAt, scopeK, seatK, umbraAt, umbraK, smooth, soldierAt,
  stationK, visitorAt,
} from './actors';
import {
  CHONG_KRACHOK, FISH_PIER, HALL, HANGARS, ISLANDS, MEMORIAL, RAIL, RUNWAY, RUNWAY2, SCOPE_AT, SCOPE_S, SEA, SEAT, STATION,
  STEAMER, SUN_AT, SUN_R, TRANSPORTS, WAKO,
} from './places';
import {COVER_AZ, COVER_EL} from './timeline';

type P = [number, number];
const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const SEA_C = '#2f7fb0';
const WHITE = '#f1ede2';
const INDIGO = '#2e3a6b';
const UNDYED = '#d8c9a6';
const KHAKI = '#8c8a5a';
const AIRBLUE = '#4a6a96';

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
const Figure: React.FC<{c: string; step?: number; hat?: string; arm?: boolean}> = ({c, step = 0, hat, arm}) => {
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
          <cylinderGeometry args={[0.06, 0.15, 0.08, 8]} />
          <meshStandardMaterial color={hat} roughness={0.8} />
        </mesh>
      )}
      {arm && (
        <mesh position={[0.16, 0.88, 0]} rotation-z={-0.3}>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 5]} />
          <meshStandardMaterial color="#8a5a3a" />
        </mesh>
      )}
    </group>
  );
};
const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO];

/** a parasol (ฉัตร / ร่ม) at people scale */
const Parasol: React.FC<{c?: string}> = ({c = '#e8c040'}) => (
  <group>
    <mesh position={[0, 0.7, 0]}>
      <cylinderGeometry args={[0.015, 0.015, 1.4, 5]} />
      <meshStandardMaterial color="#5a3a22" />
    </mesh>
    <mesh position={[0, 1.38, 0]}>
      <coneGeometry args={[0.32, 0.16, 10]} />
      <meshStandardMaterial color={c} roughness={0.6} />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ boats
/** a rowed boat ~1.6 units long, bow to +z */
const RowBoat: React.FC<{c?: string; canopy?: string; rowers?: number; step?: number}> = ({c = '#6b4325', canopy, rowers = 4, step = 0}) => (
  <group>
    <Box p={[0, 0.08, 0]} s={[0.34, 0.16, 1.6]} c={c} />
    <Box p={[0, 0.12, 0.85]} s={[0.2, 0.22, 0.14]} c={c} />
    {canopy && <Box p={[0, 0.42, -0.2]} s={[0.36, 0.2, 0.5]} c={canopy} />}
    {Array.from({length: rowers}, (_, i) => (
      <group key={i} position={[0, 0.14, 0.5 - i * 0.28]} scale={0.32}>
        <Figure c={CLOTHES[i % 3]} />
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.6, 0.5, 0]} rotation-z={s * (0.9 + Math.sin(step * 6.28 + i) * 0.2)}>
            <cylinderGeometry args={[0.03, 0.03, 1.4, 4]} />
            <meshStandardMaterial color="#5a3a22" />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);
/** a sailing boat (เรือใบ) ~2 units long */
const SailBoat: React.FC<{sail?: string}> = ({sail = '#c86a3a'}) => (
  <group>
    <Box p={[0, 0.16, 0]} s={[0.6, 0.32, 1.7]} c="#8a5a32" />
    <Box p={[0, 0.3, 0.92]} s={[0.4, 0.5, 0.3]} c="#7a4a2a" />
    <Box p={[0, 0.3, -0.92]} s={[0.46, 0.46, 0.26]} c="#7a4a2a" />
    <Box p={[0, 0.33, 0]} s={[0.5, 0.04, 1.4]} c="#c8a878" />
    <mesh position={[0, 1.1, 0.1]}>
      <cylinderGeometry args={[0.04, 0.04, 1.8, 5]} />
      <meshStandardMaterial color="#4a3020" />
    </mesh>
    <mesh position={[0.03, 1.15, -0.15]} rotation-y={Math.PI / 2}>
      <planeGeometry args={[1.2, 1.4]} />
      <meshStandardMaterial color={sail} side={THREE.DoubleSide} roughness={0.9} />
    </mesh>
  </group>
);
/** the King's steamer (เรือพระที่นั่ง), ~5 units long */
const Steamer: React.FC = () => (
  <group>
    <Box p={[0, 0.3, 0]} s={[1.1, 0.6, 5.0]} c="#2a2a30" />
    <Box p={[0, 0.7, 0.2]} s={[0.9, 0.3, 2.6]} c={WHITE} />
    <mesh position={[0, 1.3, 0.2]}>
      <cylinderGeometry args={[0.16, 0.18, 1.0, 10]} />
      <meshStandardMaterial color="#c8a040" />
    </mesh>
    {[1.6, -1.4].map((z) => (
      <mesh key={z} position={[0, 1.6, z]}>
        <cylinderGeometry args={[0.04, 0.04, 2.4, 5]} />
        <meshStandardMaterial color="#4a3020" />
      </mesh>
    ))}
    <Box p={[0, 2.6, -1.4]} s={[0.02, 0.3, 0.45]} c="#c8102e" />
  </group>
);
/** a grey transport ship (2484), ~5 units long */
const Transport: React.FC = () => (
  <group>
    <Box p={[0, 0.35, 0]} s={[1.2, 0.7, 5.2]} c="#6c6f72" />
    <Box p={[0, 0.95, -0.8]} s={[0.9, 0.6, 1.4]} c="#7d8083" />
    <mesh position={[0, 1.55, -0.8]}>
      <cylinderGeometry args={[0.14, 0.16, 0.7, 8]} />
      <meshStandardMaterial color="#4a4a4a" />
    </mesh>
  </group>
);
/** a landing craft, ~1.8 units, bow ramp to +z */
const Barge: React.FC<{ramp: number}> = ({ramp}) => (
  <group>
    {/* the hull: a long, low, open boat with a raked bow */}
    <Box p={[0, 0.1, -0.1]} s={[0.72, 0.2, 1.7]} c="#80857c" />
    {[-1, 1].map((sx) => (
      <Box key={sx} p={[sx * 0.33, 0.28, -0.1]} s={[0.06, 0.24, 1.7]} c="#6e736a" />
    ))}
    <Box p={[0, 0.3, -0.92]} s={[0.72, 0.28, 0.08]} c="#6e736a" />
    {/* the bow ramp: up while under way, down onto the sand when beached */}
    <group position={[0, 0.14, 0.75]} rotation-x={-ramp * 1.2}>
      <Box p={[0, 0.2, 0]} s={[0.66, 0.4, 0.05]} c="#5e635a" />
    </group>
    {/* the coxswain's helm at the stern and the wake */}
    <Box p={[0.2, 0.46, -0.82]} s={[0.18, 0.2, 0.14]} c="#5e635a" />
    <mesh position={[0, 0.02, -1.15]} rotation-x={-Math.PI / 2}>
      <circleGeometry args={[0.32, 12]} />
      <meshBasicMaterial color="#e8f0f4" transparent opacity={0.7 * (1 - ramp)} />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ the cover
const COVER_VIEW = viewDir(COVER_AZ, COVER_EL);
const COVER_SIDE = sideDir(COVER_AZ);
const Cover: React.FC<{t: number}> = ({t}) => {
  const k = scopeK(t);
  if (k < 0.02) return null;
  return (
    <group>
      <group position={[SCOPE_AT[0], 0, SCOPE_AT[1]]} scale={k}>
        <Telescope t={t} S={SCOPE_S} yaw={SCOPE_YAW} pitch0={0.02} pitch1={SCOPE_PITCH} />
      </group>
      <group position={SUN_AT} scale={k}>
        <EclipseSun R={SUN_R} cover={coverMoonK(t)} view={COVER_VIEW} side={COVER_SIDE} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ the eclipse camp at หว้ากอ (2411)
const Pavilion: React.FC<{w: number; l: number; c?: string; roof?: string}> = ({w, l, c = WHITE, roof = '#9a3a2a'}) => (
  <group>
    <Box p={[0, 0.45, 0]} s={[w, 0.9, l]} c={c} />
    <HipRoof w={w * 1.15} l={l * 1.15} h={0.6} y={0.9} color={roof} />
  </group>
);
const Tent: React.FC = () => (
  <mesh position={[0, 0.35, 0]} rotation-y={Math.PI / 4} castShadow>
    <coneGeometry args={[0.55, 0.7, 4]} />
    <meshStandardMaterial color={WHITE} roughness={0.9} />
  </mesh>
);
const Camp: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (campK(Y, t) < 0.5) return null;
  const b = royalBoatAt(t);
  return (
    <group>
      {/* the royal pavilion and the hall of the party, a fence round the camp */}
      <group position={[WAKO[0], 0, WAKO[1] - 0.4]}>
        <Pavilion w={1.6} l={1.0} />
      </group>
      <group position={[WAKO[0] - 1.6, 0, WAKO[1] + 0.2]}>
        <Pavilion w={1.2} l={0.8} roof="#6a4a30" />
      </group>
      {/* the French party's tents and their instruments on stands */}
      {[[1.6, -0.8], [2.2, 0.1], [1.4, 0.9]].map(([dx, dz], i) => (
        <group key={i} position={[WAKO[0] + dx, 0, WAKO[1] + dz]}>
          <Tent />
        </group>
      ))}
      {[[0.9, 1.0], [1.5, 1.6], [0.2, 1.4]].map(([dx, dz], i) => (
        <group key={i} position={[WAKO[0] + dx, 0, WAKO[1] + dz]}>
          <Telescope t={0} S={1.3} yaw={-0.75} pitch1={0.6} done />
        </group>
      ))}
      {/* the flagpole */}
      <Box p={[WAKO[0] + 0.4, 1.0, WAKO[1] + 0.4]} s={[0.04, 2.0, 0.04]} c="#4a3020" />
      <Box p={[WAKO[0] + 0.62, 1.85, WAKO[1] + 0.4]} s={[0.4, 0.26, 0.02]} c="#c8102e" />
      {/* the courtiers waiting in front of the pavilion */}
      {Array.from({length: 10}, (_, i) => (
        <group key={i} position={[WAKO[0] - 0.9 + (i % 5) * 0.45, 0, WAKO[1] + 0.5 + Math.floor(i / 5) * 0.4]} rotation-y={Math.PI} scale={0.42}>
          <Figure c={CLOTHES[i % 3]} />
        </group>
      ))}
      {/* the steamer off the beach, the King's boat rowed in, the party walking up under the parasols */}
      <group position={[STEAMER[0], 0, STEAMER[1]]} rotation-y={1.1}>
        <Steamer />
      </group>
      {b && (
        <group position={[b.x, 0.08, b.z]} rotation-y={b.rot}>
          <RowBoat canopy="#c8a040" rowers={5} step={t} c="#7a2a1a" />
        </group>
      )}
      {Array.from({length: PARTY}, (_, i) => {
        const p = partyAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.45}>
            <Figure c={i === 0 ? '#f2e6c0' : CLOTHES[i % 3]} step={t * 1.6 + i * 0.3} hat={i === 0 ? '#c8a040' : undefined} />
            {i < 2 && <Parasol c={i === 0 ? '#f2c230' : WHITE} />}
          </group>
        );
      })}
    </group>
  );
};

/** the moon's shadow over the camp at totality, drawn apart from the camp so it fades out on its own time (never cut) */
const Umbra: React.FC<{t: number}> = ({t}) => (
  <group>
    {/* the moon's shadow sweeping over the camp at totality (soft-edged: three nested discs) */}
      {umbraK(t) > 0.02 &&
        [30, 24, 19].map((r, j) => {
          const [ux, uz] = umbraAt(t);
          return (
            <mesh key={j} position={[ux, 2.6 + j * 0.01, uz]} rotation-x={-Math.PI / 2}>
              <circleGeometry args={[r, 40]} />
              <meshBasicMaterial color="#0a0e26" transparent opacity={0.2 * umbraK(t)} depthWrite={false} toneMapped={false} />

            </mesh>
          );
        })}
  </group>
);

// ------------------------------------------------------------------ the town on อ่าวเกาะหลัก (2441)
const StiltHouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      {[[-0.3, -0.25], [0.3, -0.25], [-0.3, 0.25], [0.3, 0.25]].map(([x, z], j) => (
        <Box key={j} p={[x, 0.2, z]} s={[0.06, 0.4, 0.06]} c="#5a3a22" />
      ))}
      <Box p={[0, 0.55, 0]} s={[0.8, 0.32, 0.6]} c={i % 2 ? '#8a6040' : '#9a7048'} />
      <HipRoof w={0.95} l={0.75} h={0.35} y={0.7} color="#7a5232" />
    </group>
  );
const Kolak: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {Y >= 1880 && (
      <group position={[SEAT[0], 0, SEAT[1]]} scale={[1, Math.max(0.001, seatK(t, Y)), 1]}>
        {seatK(t, Y) > 0.02 && <Pavilion w={1.4} l={0.9} c="#e8dcc4" roof="#8a3a2a" />}
      </group>
    )}
    {FIRST_HOUSES.map(([x, z], j) => (
      <group key={j} position={[x, 0, z]} rotation-y={0.1 * j}>
        <StiltHouse k={firstHouseK(j, t, Y)} i={j} />
      </group>
    ))}
    {t > 9 && t < 17 &&
      KOLAK_BOATS.map((_, i) => {
        const p = kolakBoatAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.08, p.z]} rotation-y={p.rot}>
            <SailBoat sail={i % 2 ? '#c86a3a' : '#d8c9a6'} />
          </group>
        );
      })}
    {t > 9 &&
      t < 17 &&
      Array.from({length: PORTERS}, (_, i) => {
        const p = porterAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
            <Figure c={CLOTHES[i % 3]} step={t * 1.8 + i} />
            <Box p={[0, 1.08, 0]} s={[0.36, 0.22, 0.3]} c="#b08a5a" />
          </group>
        );
      })}
  </group>
);

// ------------------------------------------------------------------ the railway
const RAIL_SEGS = RAIL.slice(1).map((b, i) => [RAIL[i], b] as const);
const Track: React.FC<{to: number}> = ({to}) => {
  if (to < 0.05) return null;
  let acc = 0;
  return (
    <group>
      {RAIL_SEGS.map(([a, b], i) => {
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const l = Math.min(len, to - acc);
        acc += len;
        if (l < 0.05) return null;
        const u = l / len;
        const cx = a[0] + (b[0] - a[0]) * u * 0.5;
        const cz = a[1] + (b[1] - a[1]) * u * 0.5;
        const r = Math.atan2(b[0] - a[0], b[1] - a[1]);
        return (
          <group key={i} position={[cx, 0, cz]} rotation-y={r}>
            <mesh position={[0, 0.05, 0]} receiveShadow>
              <boxGeometry args={[0.5, 0.1, l]} />
              <meshStandardMaterial color="#8a7f6e" roughness={1} />
            </mesh>
            {[-0.12, 0.12].map((x) => (
              <mesh key={x} position={[x, 0.13, 0]}>
                <boxGeometry args={[0.04, 0.05, l]} />
                <meshStandardMaterial color="#4a4a4a" metalness={0.6} roughness={0.4} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};
const Loco: React.FC<{modern?: boolean}> = ({modern}) => (
  <group>
    <Box p={[0, 0.45, 0]} s={[0.5, 0.6, 1.1]} c={modern ? '#c8502a' : '#2a2a2a'} />
    {!modern && (
      <mesh position={[0, 0.85, 0.35]}>
        <cylinderGeometry args={[0.08, 0.1, 0.3, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    )}
    <Box p={[0, 0.85, -0.3]} s={[0.5, 0.3, 0.4]} c={modern ? '#e8e0d0' : '#3a2a1a'} />
  </group>
);
const Car: React.FC<{modern?: boolean}> = ({modern}) => (
  <group>
    <Box p={[0, 0.45, 0]} s={[0.46, 0.5, 1.0]} c={modern ? '#e8e0d0' : '#7a3a22'} />
    <Box p={[0, 0.74, 0]} s={[0.5, 0.06, 1.04]} c={modern ? '#3a5a8a' : '#4a2a1a'} />
  </group>
);
const Train: React.FC<{d: {x: number; z: number; rot: number}; dist: number; modern?: boolean}> = ({d, dist, modern}) => (
  <group>
    <group position={[d.x, 0.05, d.z]} rotation-y={d.rot}>
      <Loco modern={modern} />
    </group>
    {Array.from({length: TRAIN_CARS}, (_, j) => {
      const c = carAt(dist, j);
      return (
        <group key={j} position={[c.x, 0.05, c.z]} rotation-y={c.rot}>
          <Car modern={modern} />
        </group>
      );
    })}
  </group>
);
const distOf = (p: {x: number; z: number}) => {
  // distance along RAIL of a point on it (for the cars behind the engine)
  let acc = 0;
  let best = 0;
  let bd = Infinity;
  for (const [a, b] of RAIL_SEGS) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = clamp01(((p.x - a[0]) * (b[0] - a[0]) + (p.z - a[1]) * (b[1] - a[1])) / (len * len));
    const d = Math.hypot(a[0] + (b[0] - a[0]) * u - p.x, a[1] + (b[1] - a[1]) * u - p.z);
    if (d < bd) {
      bd = d;
      best = acc + u * len;
    }
    acc += len;
  }
  return best;
};
const Railway: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const to = railLaidTo(t, Y);
  const sk = Y < 1913 ? 0 : stationK(t, Y);
  const f = firstTrainAt(t);
  const g = growTrainAt(t);
  return (
    <group>
      <Track to={to} />
      {sk > 0.02 && (
        <group position={[STATION[0] - 0.7, 0, STATION[1]]} rotation-y={-0.32} scale={[1, sk, 1]}>
          <Box p={[0, 0.35, 0]} s={[0.8, 0.7, 2.2]} c="#e6d6b0" />
          <HipRoof w={1.0} l={2.5} h={0.4} y={0.7} color="#8a3a2a" />
          <Box p={[0.55, 0.08, 0]} s={[0.35, 0.16, 3.0]} c="#b8ab90" />
        </group>
      )}
      {f && <Train d={f} dist={distOf(f)} />}
      {g && <Train d={g} dist={distOf(g)} modern />}
    </group>
  );
};

// ------------------------------------------------------------------ the airfield and อ่าวมะนาว (2484)
const Strip: React.FC<{a: P; b: P; w: number; k: number}> = ({a, b, w, k}) => {
  if (k < 0.02) return null;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return (
    <mesh position={[(a[0] + b[0]) / 2, 0.06, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} scale={[k, 1, k]} receiveShadow>
      <boxGeometry args={[w, 0.06, len]} />
      <meshStandardMaterial color="#9a9284" roughness={1} />
    </mesh>
  );
};
const Airfield: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = airfieldK(Y);
  if (k < 0.02) return null;
  const pl = planeAt(t);
  return (
    <group>
      <Strip a={RUNWAY[0]} b={RUNWAY[1]} w={0.6} k={k} />
      <Strip a={RUNWAY2[0]} b={RUNWAY2[1]} w={0.4} k={k} />
      {[0, 1, 2].map((i) => (
        <group key={i} position={[HANGARS[0] + i * 1.3, 0, HANGARS[1] + 0.6]} scale={[1, k, 1]}>
          <Box p={[0, 0.4, 0]} s={[1.1, 0.8, 0.9]} c="#a8a49a" />
          <mesh position={[0, 0.8, 0]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.45, 0.45, 0.9, 12, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#8c8a84" side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      {Y < 1990 &&
        PARKED.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} rotation-y={Math.PI * 0.6} scale={0.9}>
            <Biplane prop={t * 30} pitch={0} />
          </group>
        ))}
      {pl && (
        <group position={[pl.x, pl.y, pl.z]} rotation-y={pl.rot} scale={1.1}>
          <Biplane prop={t * 30} pitch={pl.climb * 0.35} />
        </group>
      )}
    </group>
  );
};
const Landing: React.FC<{t: number}> = ({t}) => {
  if (t < 21.8 || t > 29.2) return null;
  return (
    <group>
      {TRANSPORTS.map(([x, z], i) => (
        <group key={i} position={[x, 0.05, z]} rotation-y={1.35 + i * 0.12} scale={0.62}>
          <Transport />
        </group>
      ))}
      {Array.from({length: BARGES}, (_, i) => {
        const p = bargeAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.06, p.z]} rotation-y={p.rot} scale={1.15}>
            <Barge ramp={clamp01((t - 24.4 - i * 0.25) / 0.5)} />
            {t < 25.0 &&
              [-0.5, -0.1, 0.3].map((z, j) => (
                <group key={j} position={[(j - 1) * 0.15, 0.2, z]} scale={0.3}>
                  <Figure c={KHAKI} hat={KHAKI} />
                </group>
              ))}
          </group>
        );
      })}
      {Array.from({length: SOLDIERS}, (_, i) => {
        const p = soldierAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p[0], 0, p[1]]} rotation-y={Math.PI} scale={0.42}>
            <Figure c={KHAKI} hat={KHAKI} step={t * 1.4 + i * 0.37} />
          </group>
        );
      })}
      {Array.from({length: AIRMEN}, (_, i) => {
        const p = airmanAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p[0], 0, p[1]]} scale={0.42}>
            <Figure c={AIRBLUE} hat={AIRBLUE} step={t * 1.4 + i * 0.29} />
          </group>
        );
      })}
    </group>
  );
};
/** the memorial to the heroes of 8 ธ.ค. 2484 (finished 6 พ.ย. 2493): an airman on a propeller, on a white base */
const Memorial: React.FC<{Y: number}> = ({Y}) =>
  Y < 1950.8 ? null : (
    <group position={[MEMORIAL[0], 0, MEMORIAL[1]]}>
      <Box p={[0, 0.3, 0]} s={[0.9, 0.6, 0.9]} c={WHITE} />
      <Box p={[0, 0.75, 0]} s={[0.9, 0.06, 0.12]} c="#6a6a6a" />
      <group position={[0, 0.8, 0]} scale={0.6}>
        <Figure c="#7a6a4a" />
      </group>
    </group>
  );

// ------------------------------------------------------------------ เขาช่องกระจก: the chedi on the crown (2501)
const Hill: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const top = terrainH(CHONG_KRACHOK[0], CHONG_KRACHOK[1]);
  const ck = Y < 1957 ? 0 : chediK(t, Y);
  const glow = relicGlow(t, Y);
  return (
    <group>
      {/* the stair (from 2473, the footprint's year) */}
      {Y >= 1930 &&
        STAIR.slice(1).map((b, i) => {
          const a = STAIR[i];
          const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
          const ya = terrainH(a[0], a[1]);
          const yb = terrainH(b[0], b[1]);
          return (
            <mesh
              key={i}
              position={[(a[0] + b[0]) / 2, (ya + yb) / 2 + 0.05, (a[1] + b[1]) / 2]}
              rotation={[0, Math.atan2(b[0] - a[0], b[1] - a[1]), 0]}
            >
              <boxGeometry args={[0.22, 0.06, len]} />
              <meshStandardMaterial color="#d8d0c0" roughness={0.9} />
            </mesh>
          );
        })}
      {/* the footprint's pavilion on the crown (2473) and, from 2501, the white chedi beside it */}
      {Y >= 1930 && (
        <group position={[CHONG_KRACHOK[0] - 0.5, top - 0.05, CHONG_KRACHOK[1] + 0.3]}>
          <Pavilion w={0.6} l={0.5} c={WHITE} roof="#b0402a" />
        </group>
      )}
      {ck > 0.02 && (
        <SmallChedi pos={[CHONG_KRACHOK[0] + 0.25, top - 0.05, CHONG_KRACHOK[1] - 0.1]} scale={0.55} k={ck} color="#f4efe2" glow={glow} />
      )}
      {Array.from({length: MONKS}, (_, i) => {
        const p = climberAt(i, t);
        if (!p) return null;
        const y = terrainH(p.x, p.z);
        return (
          <group key={i} position={[p.x, y, p.z]} rotation-y={p.rot} scale={0.4}>
            <Figure c={i === 0 ? '#f2e6c0' : i < 5 ? '#d98a2a' : WHITE} step={t * 1.5 + i * 0.3} />
            {i === 1 && <Box p={[0, 1.15, 0]} s={[0.5, 0.36, 0.5]} c="#e0b030" e="#a07010" ei={0.3} />}
            {i === 2 && <Parasol c="#f4efe2" />}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the bay front today: the fish pier and the boats
const Pier: React.FC<{Y: number; t: number}> = ({Y, t}) =>
  Y < 1962 ? null : (
    <group>
      <group position={[FISH_PIER[0] + 1.8, 0, FISH_PIER[1]]}>
        <Box p={[0, 0.35, 0]} s={[3.6, 0.1, 0.4]} c="#b8ad98" />
        {[-1.6, -0.6, 0.4, 1.4].map((x) => (
          <Box key={x} p={[x, 0.15, 0]} s={[0.1, 0.4, 0.1]} c="#7a7060" />
        ))}
      </group>
      {Y > 1975 &&
        Array.from({length: FISH_BOATS}, (_, i) => {
          const p = fishBoatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.06, p.z]} rotation-y={p.rot} scale={0.8}>
              <RowBoat c={['#2f6fb0', '#c8402a', '#2f9a5a'][i % 3]} canopy="#e8e0d0" rowers={1} />
            </group>
          );
        })}
    </group>
  );
/** the provincial hall at the foot of the hill */
const ProvHall: React.FC<{Y: number}> = ({Y}) =>
  Y < 1950 ? null : (
    <group position={[HALL[0] - 0.4, 0, HALL[1]]}>
      <Box p={[0, 0.4, 0]} s={[1.6, 0.8, 0.8]} c="#efe8d8" />
      <HipRoof w={1.8} l={1.0} h={0.4} y={0.8} color="#7a3a2a" />
    </group>
  );

// ------------------------------------------------------------------ the payoff: Science Day at หว้ากอ
const SciencePark: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const pk = parkK(Y);
  if (pk < 0.02) return null;
  const fk = fairK(t, Y);
  const bk = backK(t, Y);
  return (
    <group>
      {/* the astronomy hall (a dome) and the memorial of Rama IV on the camp's site */}
      <group position={[WAKO[0] - 1.8, 0, WAKO[1] - 1.2]} scale={[pk, pk, pk]}>
        <Box p={[0, 0.4, 0]} s={[1.6, 0.8, 1.4]} c="#e8e4dc" />
        <mesh position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.6, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#d8dce4" metalness={0.4} roughness={0.3} />
        </mesh>
      </group>
      <group position={[WAKO[0] - 0.2, 0, WAKO[1] + 0.2]} scale={[pk, pk, pk]}>
        <Box p={[0, 0.25, 0]} s={[0.6, 0.5, 0.6]} c="#d8d0c0" />
        <group position={[0, 0.5, 0]} scale={0.55}>
          <Figure c="#c8a040" />
        </group>
      </group>
      {/* the cover's telescope back on the shore, aimed at the sun (the callback) */}
      {bk > 0.02 && (
        <group position={[BACK_AT[0], 0, BACK_AT[1]]} scale={bk}>
          <Telescope t={10} S={BACK_S} yaw={0.9} pitch1={0.55} done />
        </group>
      )}
      {/* the crowd round it, small telescopes on stands, stalls */}
      {fk > 0.02 &&
        Array.from({length: VISITORS}, (_, i) => {
          const [x, z] = visitorAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(BACK_AT[0] - x, BACK_AT[1] - z)} scale={0.42 * fk}>
              <Figure c={['#f2f2f2', '#3a6ab0', '#e8b030', '#c84a4a', '#2f9a5a'][i % 5]} step={Math.sin(t + i) * 0.1} />
            </group>
          );
        })}
      {fk > 0.02 &&
        [[-1.6, 1.8], [1.8, 1.4], [0.4, 2.6]].map(([dx, dz], i) => (
          <group key={i} position={[BACK_AT[0] + dx, 0, BACK_AT[1] + dz]} scale={fk}>
            <Telescope t={0} S={0.9} yaw={2.3} pitch1={0.8} done />
          </group>
        ))}
      {fk > 0.02 &&
        Array.from({length: 6}, (_, i) => (
          <group key={i} position={[WAKO[0] - 3.4 + i * 0.7, 0, WAKO[1] + 1.0 + (i % 2) * 0.3]} scale={fk}>
            <Box p={[0, 0.3, 0]} s={[0.5, 0.06, 0.4]} c={['#c8402a', '#2f6fb0', '#e8b030'][i % 3]} />
            {[-0.2, 0.2].map((x) => (
              <Box key={x} p={[x, 0.15, 0]} s={[0.04, 0.3, 0.04]} c="#5a4a3a" />
            ))}
          </group>
        ))}
    </group>
  );
};

/** the open sea the cover looks out on: a few sails far out, so the bay is not empty at frame 0 */
const OffingSails: React.FC<{t: number}> = ({t}) => (
  <group>
    {[[24, -6], [30, 6], [14, -20], [34, 26]].map(([x, z], i) => (
      <group key={i} position={[x + Math.sin(t * 0.2 + i) * 0.6, 0.06, z]} rotation-y={0.4 + i} scale={1.2}>
        <SailBoat sail={i % 2 ? '#d8c9a6' : '#c86a3a'} />
      </group>
    ))}
  </group>
);

export const PrachuapLandmarks: React.FC<LandmarkProps> = ({Y, t, terrainH}) => (
  <group>
    <FlatWater shape={SEA_SHAPE} />
    <Cover t={t} />
    {Y < 1960 && <OffingSails t={t} />}
    <Camp t={t} Y={Y} />
    <Umbra t={t} />
    <Kolak t={t} Y={Y} />
    <Railway t={t} Y={Y} />
    <Airfield t={t} Y={Y} />
    <Landing t={t} />
    <Memorial Y={Y} />
    <Hill t={t} Y={Y} terrainH={terrainH} />
    <ProvHall Y={Y} />
    <Pier Y={Y} t={t} />
    <SciencePark t={t} Y={Y} />
  </group>
);

