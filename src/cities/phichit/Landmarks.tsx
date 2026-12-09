import React from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {Cart, Walker} from '../nan/figures';
import {
  BANK, BANK_WALKERS, CROC, CROWD, DIGGERS, ESCORTS, KUTI, MOAT_LOOP, MONKS, MOVE_BOATS, MOVE_CARTS, MOVE_HOUSES, MOVE_WALKERS,
  NAN_L, STATUE_L, along, bankWalkerAt, bargeAt, chediK, chumK, crowdAt, crowdK, diggerAt, escortAt, frontAt, heroK, kutiK,
  lengthOf, monkAt, moatK, moveBoatAt, moveCartAt, moveHouseK, moveWalkerAt, nanOpenAt, palanquinAt, railK, salaK, shiftK,
  statueK, trainAt, ubosotK,
} from './actors';
import {Crocodile, Puff, hash} from './hero';
import {
  BUENG, COVER_AT, COVER_L, HALL, LANDING, MAHATHAT, NAKHON_CHUM, NAN, NAN_W, OLD_NAN, OLD_NAN_FULL_W, OLD_NAN_W, RAIL,
  STATION_HOUSE, STATUE, WAT_THA_LUANG,
} from './places';

type P = [number, number];
const WATER = '#3f8fc0';
const GOLD = '#e0ac2a';

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
const shapeOf = (pts: P[]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
const FlatWater: React.FC<{shape: THREE.Shape; y?: number; color?: string}> = ({shape, y = 0, color = WATER}) => (
  <mesh position={[0, -1.3 + y, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth: 1.4, bevelEnabled: false}]} />
    <meshStandardMaterial color={color} roughness={0.12} metalness={0.25} />
  </mesh>
);
/** a strip of boxes along a polyline, the first `k` (0-1) of its length */
const Strip: React.FC<{pts: P[]; k: number; w: number; h: number; y: number; c: string; basic?: boolean}> = ({pts, k, w, h, y, c}) => {
  const total = lengthOf(pts);
  let acc = 0;
  return (
    <group>
      {pts.slice(1).map((b, i) => {
        const a = pts[i];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const s0 = acc;
        acc += len;
        const vis = Math.min(len, k * total - s0);
        if (vis <= 0.01) return null;
        const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
        const u = vis / len;
        const e: P = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
        return (
          <mesh key={i} position={[(a[0] + e[0]) / 2, y, (a[1] + e[1]) / 2]} rotation-y={ang} receiveShadow castShadow>
            <boxGeometry args={[w, h, vis + 0.05]} />
            <meshStandardMaterial color={c} roughness={0.9} />
          </mesh>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the cover: Chalawan carved, then alive
const Hero: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  return (
    <group position={[COVER_AT[0], -(1 - k) * COVER_L * 0.12, COVER_AT[1]]} scale={[1, Math.max(0.03, k), 1]}>
      <Crocodile L={COVER_L} t={t} carve={CROC.carve(t)} alive={CROC.alive(t)} bend={CROC.bend(t)} jaw={CROC.jaw(t)} />
    </group>
  );
};

// ------------------------------------------------------------------ small buildings
const StiltHouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1.2, 1.2 * k, 1.2]}>
      {[-0.3, 0.3].map((x) => [-0.3, 0.3].map((z) => <Box key={`${x}${z}`} p={[x, 0.2, z]} s={[0.08, 0.4, 0.08]} c="#5b3b22" />))}
      {k > 0.35 && <Box p={[0, 0.6, 0]} s={[0.8, 0.4, 0.8]} c={i % 2 ? '#8a6040' : '#7a5236'} />}
      {k > 0.6 && <HipRoof w={0.95} l={0.95} h={0.5} y={0.8} color={i % 3 ? '#5a4636' : '#7a4a30'} />}
    </group>
  );
/** a temple hall: white walls, a red-and-green tiered roof, a gilded finial */
const Hall: React.FC<{k: number; w: number; l: number; h: number}> = ({k, w, l, h}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.08, 0]} s={[w * 1.25, 0.16, l * 1.15]} c="#d9d2c0" />
      <Box p={[0, 0.16 + h / 2, 0]} s={[w, h, l]} c="#f1ece0" />
      <HipRoof w={w * 1.25} l={l * 1.18} h={h * 0.9} y={0.16 + h} color="#a33a26" />
      <HipRoof w={w * 0.9} l={l * 0.85} h={h * 0.75} y={0.16 + h + h * 0.45} color="#2f6a3a" />
      <mesh position={[0, 0.16 + h + h * 1.35, 0]}>
        <coneGeometry args={[0.06, 0.3, 6]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
/** a Sukhothai bell-shaped chedi on a square base (Wat Mahathat); `broken` takes the top off (it fell in 2479) */
const Chedi: React.FC<{k: number; broken: boolean}> = ({k, broken}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      {[0, 1, 2].map((i) => (
        <Box key={i} p={[0, 0.12 + i * 0.24, 0]} s={[1.5 - i * 0.28, 0.24, 1.5 - i * 0.28]} c={i % 2 ? '#e8e2d2' : '#dcd4c0'} />
      ))}
      <mesh position={[0, 1.15, 0]} castShadow>
        <sphereGeometry args={[0.55, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshStandardMaterial color="#efe9da" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.62, 0.2, 14]} />
        <meshStandardMaterial color="#e6dfcc" roughness={0.8} />
      </mesh>
      <Box p={[0, 1.62, 0]} s={[0.34, 0.16, 0.34]} c="#e6dfcc" />
      {!broken && (
        <mesh position={[0, 2.15, 0]} castShadow>
          <coneGeometry args={[0.13, 0.95, 10]} />
          <meshStandardMaterial color="#efe9da" roughness={0.8} />
        </mesh>
      )}
      {broken && (
        <mesh position={[0, 1.85, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.13, 0.3, 8]} />
          <meshStandardMaterial color="#b8a98a" roughness={0.9} />
        </mesh>
      )}
    </group>
  );

// ------------------------------------------------------------------ the old city: moat, earthwork, Wat Mahathat
const OldCity: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const mk = moatK(t, Y);
  if (mk < 0.005) return null;
  // after the move the moat silts and grows over (narrower, greener)
  const silt = Math.min(1, Math.max(0, (Y - 1900) / 60));
  return (
    <group>
      <Strip pts={MOAT_LOOP} k={mk} w={0.85 - 0.4 * silt} h={0.1} y={0.04} c={silt > 0.5 ? '#4e8a8a' : WATER} />
      <Strip pts={BANK} k={mk} w={0.55} h={0.4} y={0.2} c="#9a7a4e" />
      {mk < 0.995 && t < 10 && (() => {
        const p = along(MOAT_LOOP, mk * lengthOf(MOAT_LOOP));
        return (
          <group position={[p.x, 0.2, p.z]}>
            <Puff u={(t * 2.2) % 1} seed={Math.floor(t * 2.2)} S={1.4} color="#c9a57a" n={8} />
          </group>
        );
      })()}
      {t < 10 &&
        Array.from({length: DIGGERS}, (_, i) => {
          const d = diggerAt(i, t, Y);
          return d ? (
            <group key={i} position={[d.x, 0, d.z]} rotation-y={d.rot + (i % 2 ? Math.PI : 0)} scale={0.42}>
              <Walker step={t * 1.4 + i * 0.3} i={i} load={i % 2 === 0} still={i % 3 === 0} />
            </group>
          ) : null;
        })}
      <group position={[MAHATHAT[0], 0, MAHATHAT[1]]}>
        <Chedi k={chediK(t, Y)} broken={Y > 1936} />
        <group position={[-1.6, 0, 0]} rotation-y={Math.PI / 2}>
          <Hall k={chediK(t, Y)} w={0.9} l={1.6} h={0.45} />
        </group>
      </group>
      <group position={[NAKHON_CHUM[0], 0, NAKHON_CHUM[1]]} rotation-y={Math.PI / 2}>
        <Hall k={chumK(t, Y)} w={0.8} l={1.3} h={0.4} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ the barge: Luang Pho Phet down the old Nan
const Boat: React.FC<{len: number; c: string; rowers?: number; t: number; beam?: number}> = ({len, c, rowers = 0, t, beam = 0.3}) => (
  <group>
    <mesh position={[0, 0.16, 0]} scale={[beam, 0.16, len / 2]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.7} side={2} />
    </mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[0, 0.24, s * len * 0.46]} rotation-x={-s * 0.5}>
        <coneGeometry args={[0.07, 0.3, 6]} />
        <meshStandardMaterial color={c} roughness={0.7} />
      </mesh>
    ))}
    {Array.from({length: rowers}, (_, i) => (
      <group key={i} position={[0, 0.12, -len * 0.35 + (i * len * 0.7) / Math.max(1, rowers - 1)]} scale={0.3}>
        <Walker step={0} i={i + 1} still />
        <mesh position={[0.5, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 5 + i) * 0.3}>
          <boxGeometry args={[0.06, 1.4, 0.08]} />
          <meshStandardMaterial color="#c9a46a" />
        </mesh>
      </group>
    ))}
  </group>
);
/** the golden image, seated, under a small tiered canopy */
const Image: React.FC<{s?: number}> = ({s = 1}) => (
  <group scale={s}>
    <mesh position={[0, 0.25, 0]} scale={[0.32, 0.18, 0.26]}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.55, 0]} scale={[0.16, 0.26, 0.13]}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.88, 0]}>
      <sphereGeometry args={[0.1, 10, 8]} />
      <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
    </mesh>
    <mesh position={[0, 1.04, 0]}>
      <coneGeometry args={[0.04, 0.18, 6]} />
      <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
    </mesh>
  </group>
);
const Barge: React.FC<{t: number}> = ({t}) => {
  if (t < 7.8 || t > 15.4) return null;
  const b = bargeAt(t);
  return (
    <group>
      {b && (
        <group position={[b.x, 0, b.z]} rotation-y={b.rot}>
          <Boat len={3.4} c="#a3262a" t={t} rowers={0} beam={0.42} />
          {/* gold trim along the gunwales and the raised bow and stern posts */}
          {[-1, 1].map((s) => (
            <Box key={s} p={[s * 0.4, 0.3, 0]} s={[0.05, 0.05, 2.8]} c={GOLD} />
          ))}
          {[-1, 1].map((s) => (
            <mesh key={`p${s}`} position={[0, 0.5, s * 1.65]} rotation-x={-s * 0.35}>
              <coneGeometry args={[0.09, 0.7, 6]} />
              <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.4} />
            </mesh>
          ))}
          <Box p={[0, 0.2, 0]} s={[0.55, 0.08, 1.0]} c={GOLD} />
          <group position={[0, 0.24, 0]}>
            <Image s={0.75} />
          </group>
          {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.25, 0.6, sz * 0.4]} s={[0.04, 0.75, 0.04]} c="#a3262a" />))}
          <HipRoof w={0.65} l={1.05} h={0.35} y={0.98} color="#a33a26" />
        </group>
      )}
      {Array.from({length: ESCORTS}, (_, i) => {
        const e = escortAt(i, t);
        return e ? (
          <group key={i} position={[e.x, 0, e.z]} rotation-y={e.rot}>
            <Boat len={1.4} c="#6b4325" t={t} rowers={4} />
          </group>
        ) : null;
      })}
      {Array.from({length: BANK_WALKERS}, (_, i) => {
        const w = bankWalkerAt(i, t);
        return w ? (
          <group key={i} position={[w.x, 0, w.z]} rotation-y={w.rot} scale={0.42}>
            <Walker step={t * 1.4 + i * 0.4} i={i} load={i % 4 === 1} />
          </group>
        ) : null;
      })}
      <Box p={[LANDING[0] + 0.7, 0.1, LANDING[1]]} s={[0.6, 0.06, 0.5]} c="#7a5a3a" />
    </group>
  );
};

// ------------------------------------------------------------------ Wat Tha Luang
const ThaLuang: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const ub = ubosotK(Y);
  return (
    <group>
      {KUTI.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} rotation-y={hash(j + 3) * 0.6}>
          <StiltHouse k={kutiK(j, t, Y) * (1 - ub)} i={j + 1} />
        </group>
      ))}
      <group position={[WAT_THA_LUANG[0], 0, WAT_THA_LUANG[1]]} rotation-y={Math.PI / 2}>
        {ub < 0.98 && <Hall k={salaK(t, Y) * (1 - ub)} w={0.8} l={1.2} h={0.35} />}
        <Hall k={ub} w={1.3} l={2.4} h={0.6} />
      </group>
      {t > 14 && t < 21 &&
        Array.from({length: MONKS}, (_, i) => {
          const [x, z] = monkAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={t * 0.45 + i} scale={0.4}>
              <mesh position={[0, 0.7, 0]} castShadow>
                <cylinderGeometry args={[0.22, 0.3, 1.4, 10]} />
                <meshStandardMaterial color="#e08a1e" roughness={0.8} />
              </mesh>
              <mesh position={[0, 1.55, 0]}>
                <sphereGeometry args={[0.18, 10, 8]} />
                <meshStandardMaterial color="#c68e5f" roughness={0.9} />
              </mesh>
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the shift: the Nan widens, the old Nan dries
const NAN_COVER = '#86924f';
/** before the shift the Nan's course is a narrow channel: two strips of land cover its sides, then pull back to the banks */
const NanChannel: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (nanOpenAt(0, t, Y) >= 0.999 && nanOpenAt(NAN_L, t, Y) >= 0.999) return null;
  const narrow = 0.3;
  const full = NAN_W + 0.75;
  let acc = 0;
  return (
    <group>
      {NAN.slice(1).map((b, i) => {
        const a = NAN[i];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const mid = acc + len / 2;
        acc += len;
        const open = nanOpenAt(mid, t, Y);
        if (open > 0.995) return null;
        const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
        const sw = ((full - narrow) / 2) * (1 - open);
        const off = full / 2 - sw / 2;
        const nx = Math.cos(ang);
        const nz = -Math.sin(ang);
        return (
          <group key={i}>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[(a[0] + b[0]) / 2 + nx * off * s, 0.07, (a[1] + b[1]) / 2 + nz * off * s]} rotation-y={ang} receiveShadow>
                <boxGeometry args={[sw, 0.16, len + 0.9]} />
                <meshStandardMaterial color={NAN_COVER} roughness={1} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};
const OldNanFull: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = shiftK(t, Y);
  const w = OLD_NAN_FULL_W + (OLD_NAN_W - OLD_NAN_FULL_W) * k;
  if (w <= OLD_NAN_W + 0.01) return null;
  return (
    <group>
      <Strip pts={OLD_NAN} k={1} w={w} h={0.2} y={0.045} c={WATER} />
      {OLD_NAN.slice(1, -1).map(([x, z], i) => (
        <mesh key={i} position={[x, 0.045, z]}>
          <cylinderGeometry args={[w / 2, w / 2, 0.2, 10]} />
          <meshStandardMaterial color={WATER} roughness={0.12} metalness={0.25} />
        </mesh>
      ))}
    </group>
  );
};
/** sand bars along the old Nan once it shrinks */
const SandBars: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = shiftK(t, Y);
  if (k < 0.3) return null;
  const s = Math.min(1, (k - 0.3) / 0.5) * (Y > 2000 ? 0.6 : 1);
  return (
    <group>
      {OLD_NAN.slice(2, -2).filter((_, i) => i % 3 === 0).map(([x, z], i) => (
        <mesh key={i} position={[x + (hash(i) - 0.5) * 0.3, 0.15, z + (hash(i + 9) - 0.5) * 0.3]} scale={[0.5 * s, 0.05, 0.5 * s]}>
          <sphereGeometry args={[1, 10, 6]} />
          <meshStandardMaterial color="#d8c79a" roughness={1} />
        </mesh>
      ))}
    </group>
  );
};
const Front: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const f = frontAt(t, Y);
  if (!f) return null;
  return (
    <group position={[f.x, 0.15, f.z]}>
      <Puff u={(t * 2) % 1} seed={Math.floor(t * 2)} S={3.0} color="#ffffff" n={10} up={0.2} />
      <Puff u={(t * 2 + 0.5) % 1} seed={Math.floor(t * 2 + 0.5) + 50} S={2.4} color="#d9f0ff" n={8} up={0.2} />
    </group>
  );
};
void NAN_L;

// ------------------------------------------------------------------ the move
const Move: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {t > 25 && t < 33 &&
      Array.from({length: MOVE_CARTS}, (_, i) => {
        const p = moveCartAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.75}>
            <Cart step={t * 1.4 + i} />
          </group>
        ) : null;
      })}
    {t > 25 && t < 33 &&
      Array.from({length: MOVE_WALKERS}, (_, i) => {
        const p = moveWalkerAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
            <Walker step={t * 1.6 + i * 0.3} i={i} load={i % 3 === 0} />
          </group>
        ) : null;
      })}
    {t > 25 && t < 33 &&
      Array.from({length: MOVE_BOATS}, (_, i) => {
        const p = moveBoatAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
            <Boat len={1.5} c="#6b4325" t={t} rowers={2} />
            {/* a covered boat: a curved thatch canopy over the household's goods */}
            <mesh position={[0, 0.22, 0]} rotation-x={Math.PI / 2} scale={[0.22, 0.6, 0.2]} castShadow>
              <cylinderGeometry args={[1, 1, 1, 10, 1, true, -Math.PI / 2, Math.PI]} />
              <meshStandardMaterial color={i % 2 ? '#a88a52' : '#8f7444'} side={2} roughness={1} />
            </mesh>
          </group>
        ) : null;
      })}
    {(() => {
      const p = palanquinAt(t);
      return p ? (
        <group position={[p.x, 0, p.z]} rotation-y={p.rot}>
          <Box p={[0, 0.55, 0]} s={[0.5, 0.06, 0.9]} c={GOLD} />
          <group position={[0, 0.6, 0]}>
            <Image s={0.55} />
          </group>
          {Array.from({length: 4}, (_, i) => (
            <group key={i} position={[i % 2 ? 0.3 : -0.3, 0, i < 2 ? -0.4 : 0.4]} scale={0.38}>
              <Walker step={t * 1.6 + i * 0.5} i={i + 2} />
            </group>
          ))}
        </group>
      ) : null;
    })()}
    {MOVE_HOUSES.map(([x, z], j) => (
      <group key={j} position={[x, 0, z]} rotation-y={hash(j + 11) * 0.5}>
        <StiltHouse k={moveHouseK(j, t, Y) * (Y > 1975 ? 0 : 1)} i={j} />
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ the railway, the station, the train
const Rail: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = railK(Y);
  if (k < 0.01) return null;
  const sleepers: [number, number, number][] = [];
  const total = lengthOf(RAIL);
  for (let d = 0.2; d < total * k; d += 0.55) {
    const p = along(RAIL, d);
    sleepers.push([p.x, p.z, p.rot]);
  }
  const tr = trainAt(t);
  return (
    <group>
      <Strip pts={RAIL} k={k} w={0.7} h={0.08} y={0.03} c="#9a8d7a" />
      {sleepers.map(([x, z, r], i) => (
        <mesh key={i} position={[x, 0.09, z]} rotation-y={r}>
          <boxGeometry args={[0.6, 0.04, 0.12]} />
          <meshStandardMaterial color="#5a4128" roughness={1} />
        </mesh>
      ))}
      {[-0.17, 0.17].map((o) => (
        <Strip key={o} pts={RAIL.map(([x, z], i) => {
          const a = RAIL[Math.max(0, i - 1)];
          const b = RAIL[Math.min(RAIL.length - 1, i + 1)];
          const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
          return [x + Math.cos(ang) * o, z - Math.sin(ang) * o] as P;
        })} k={k} w={0.05} h={0.05} y={0.13} c="#6f6f6f" />
      ))}
      {/* Phichit station (1907): a two-storey white building beside the track */}
      <group position={[STATION_HOUSE[0], 0, STATION_HOUSE[1]]} rotation-y={-0.75} scale={[1, k, 1]}>
        <Box p={[0, 0.45, 0]} s={[2.2, 0.9, 0.8]} c="#f2ede0" />
        <Box p={[0, 1.05, 0]} s={[1.0, 0.3, 0.7]} c="#ece4d0" />
        <HipRoof w={2.4} l={1.0} h={0.35} y={0.9} color="#8a3b2a" />
        <HipRoof w={1.15} l={0.85} h={0.3} y={1.2} color="#8a3b2a" />
      </group>
      {tr && (
        <group>
          {[0, 1.25, 2.4, 3.55].map((back, i) => {
            const p = trainAt(t, back);
            if (!p) return null;
            return (
              <group key={i} position={[p.x, 0.15, p.z]} rotation-y={p.rot}>
                {i === 0 ? (
                  <group>
                    <mesh position={[0, 0.42, 0.1]} rotation-x={Math.PI / 2} castShadow>
                      <cylinderGeometry args={[0.24, 0.24, 0.85, 12]} />
                      <meshStandardMaterial color="#1e1e22" roughness={0.6} />
                    </mesh>
                    <Box p={[0, 0.48, -0.42]} s={[0.55, 0.62, 0.4]} c="#7a1e1e" />
                    <mesh position={[0, 0.78, 0.38]}>
                      <cylinderGeometry args={[0.07, 0.09, 0.3, 8]} />
                      <meshStandardMaterial color="#1e1e22" />
                    </mesh>
                    <group position={[0, 1.0, 0.38]}>
                      <Puff u={(t * 1.8) % 1} seed={Math.floor(t * 1.8)} S={1.4} color="#e8e8e4" n={6} up={0.9} />
                    </group>
                  </group>
                ) : (
                  <group>
                    <Box p={[0, 0.4, 0]} s={[0.5, 0.48, 1.05]} c={i % 2 ? '#8a4a2a' : '#6a3a22'} />
                    <Box p={[0, 0.68, 0]} s={[0.55, 0.06, 1.1]} c="#3a3a3a" />
                  </group>
                )}
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the provincial hall
const ProvHall: React.FC<{Y: number}> = ({Y}) => {
  const k = Math.min(1, Math.max(0, (Y - 1958) / 6));
  if (k < 0.02) return null;
  return (
    <group position={[HALL[0], 0, HALL[1]]} scale={[1.2, 1.2 * k, 1.2]}>
      <Box p={[0, 0.6, 0]} s={[3.2, 1.2, 1.4]} c="#f1ecdf" />
      <HipRoof w={3.4} l={1.6} h={0.5} y={1.2} color="#8a3b2a" />
      <Box p={[0, 1.0, 0.8]} s={[1.0, 0.8, 0.3]} c="#e8e0cc" />
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: the Chalawan statue on the park
const Statue: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = statueK(t, Y);
  const ck = crowdK(t, Y);
  return (
    <group>
      {Y > 1984 && (
        <mesh position={[STATUE[0] + 0.4, 0.04, STATUE[1]]} receiveShadow>
          <boxGeometry args={[6.4, 0.06, 4.0]} />
          <meshStandardMaterial color="#6f9a4a" roughness={1} />
        </mesh>
      )}
      {k > 0.02 && (
        <group position={[STATUE[0], 0.08, STATUE[1]]} rotation-y={Math.PI} scale={[1, k, 1]}>
          <mesh position={[0, 0.06, 0]} receiveShadow>
            <boxGeometry args={[STATUE_L * 1.08, 0.12, STATUE_L * 0.3]} />
            <meshStandardMaterial color="#c9c2b0" roughness={0.9} />
          </mesh>
          <group position={[0, 0.12, 0]}>
            <Crocodile L={STATUE_L} t={0} carve={1} alive={1} bend={0.55} jaw={0.7} look="statue" tool={false} />
          </group>
        </group>
      )}
      {ck > 0.02 &&
        Array.from({length: CROWD}, (_, i) => {
          const [x, z] = crowdAt(i, t);
          return (
            <group key={i} position={[x, 0.07, z]} rotation-y={i * 1.3 + t * 0.2} scale={0.32 * ck}>
              <Walker step={t * 1.2 + i * 0.37} i={i} still={i % 3 === 0} />
            </group>
          );
        })}
    </group>
  );
};

const BUENG_SHAPE = shapeOf(BUENG);

export const PhichitLandmarks: React.FC<LandmarkProps> = ({Y, t}) => (
  <group>
    <FlatWater shape={BUENG_SHAPE} />
    <Hero t={t} />
    <NanChannel t={t} Y={Y} />
    <OldNanFull t={t} Y={Y} />
    <SandBars t={t} Y={Y} />
    <Front t={t} Y={Y} />
    <OldCity t={t} Y={Y} />
    <Barge t={t} />
    <ThaLuang t={t} Y={Y} />
    <Move t={t} Y={Y} />
    <Rail t={t} Y={Y} />
    <ProvHall Y={Y} />
    <Statue t={t} Y={Y} />
  </group>
);
