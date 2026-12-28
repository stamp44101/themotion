// Pathum Thani's hand-built things: the giant lotus (cover + payoff), Sam Khok's mounds, Mon houses, kilns and jars, the
// boats on the Chao Phraya, Khlong Rangsit and its laterals, Rangsit, Thammasat, the Red Line and the lotus festival.
// Every moving thing takes its position from actors.ts, so check_story sees what is drawn.
import React, {useLayoutEffect, useRef} from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof, SmallChedi, Viharn, lathe} from '../../engine/parts';
import {Walker} from '../nan/figures';
import {Smoke} from '../kanchanaburi/figures';
import {Monk} from '../saraburi/figures';
import {
  BANK_CROWD, BARGES, DECK_Y, DIGGERS, FEST_CROWD, JARS, KHLONG_L, LATERAL_AT, LATERAL_N, LATERAL_S, MONK_BOATS, MON_HOUSES,
  OFFER_BOATS, PARTY, POTTERS, RANGSIT_BLOCKS, RED_CARS, SETTLERS, STUDENTS, TU_BLOCKS, TU_GROUPS, TU_TREES, TU_WALKS, tuBlockK, tuLawnK, WAVE_HOUSES, BOATS, atAlong, bankAt, bankK,
  bargeAt, bargeK, beatK, PHAHON_X, PHAHON_Z, phahonK, RIBBON, trainK, trainZ, CAMPS, campK, EARLY_PLOTS, FIELD_BOATS, fieldBoatAt, fieldBoatK, fieldLifeK, PLANTERS, PLOUGHS, ploughAt, earlyFarmK, FARMS, farmK, plotK, SPOIL, spoilK, TUFTS, tuftK, CANAL_BOATS, canalBoatAt, canalBoatK, LAMPS, LIGHT_BOATS, lightBoatK, boatAt, boatK, callbackK, callbackOpen, canalD, diggerAt, diggerK, festAt, festK, heroK, houseK, jarBoatAt,
  jarBoatK, jarK, jarPos, kilnK, lateralK, monkAt, monkK, offerAt, offerK, openK, partyAt, partyK, potterAt, potterK, redAt, redK,
  royalAt, royalK, settlerAt, settlerK, smokeK, smooth, studentAt, studentK, tuK, viaductK,
} from './actors';
import {
  CALLBACK_H, CALLBACK_STEM, COVER_AT, COVER_H, COVER_STEM, KHLONG, KHLONG_W, KILNS, LATERALS, MOUNDS, POND, POND_R, RAIL_BRIDGE, RAIL_X, RED_STATION, STATION, TILE,
  TIWANON_BRIDGE, TU, TU_C, VIADUCT_X, WAT_SINGH,
} from './places';

type P = [number, number];
type V3 = [number, number, number];
const WATER = '#4a8fb0';
const EARTH = '#8d6a44';
const PINK = '#ee8fae';
const PINK_LT = '#f9d3de';
const LEAF = '#4f8a3c';
const TEAK = '#7a5637';
const ROOF = '#5b4130';
const JAR = '#7a3f22';
/** boats float with their hulls above the engine's water surface (y 0.1) */
const BOAT_Y = 0.12;

const Box: React.FC<{p: V3; s: V3; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
/** a flat strip from a to b, `w` wide, `h` thick, centred at height y */
const Strip: React.FC<{a: P; b: P; w: number; h: number; y: number; c: string}> = ({a, b, w, h, y, c}) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (len < 0.02) return null;
  return (
    <mesh position={[(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} receiveShadow>
      <boxGeometry args={[w, h, len]} />
      <meshStandardMaterial color={c} roughness={0.6} />
    </mesh>
  );
};
/** the pieces of a polyline from distance 0 to d, as [a, b] strips */
const pieces = (pts: P[], d: number): [P, P][] => {
  const out: [P, P][] = [];
  let acc = 0;
  for (let i = 1; i < pts.length && acc < d; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = Math.min(1, (d - acc) / len);
    out.push([a, [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]]);
    acc += len;
  }
  return out;
};

// ------------------------------------------------------------------ the lotus (unit height, base at the water)
const PETAL = new THREE.SphereGeometry(1, 14, 10);
PETAL.translate(0, 1, 0);
const POD = lathe([[0, 0], [0.032, 0], [0.046, 0.018], [0.05, 0.032], [0, 0.034]], 16);
/** a pink sacred lotus (บัวหลวง): a stem `stem` tall from the pond, three rings of petals cupped round the seed pod that open
 *  with `open`, broad leaves on the water; `glow` lights it from inside at night */
const RINGS = [
  {n: 8, len: 0.115, t0: 0.3, t1: 0.75, c: PINK, off: 0},
  {n: 8, len: 0.1, t0: 0.18, t1: 0.5, c: '#f3a9c1', off: Math.PI / 8},
  {n: 6, len: 0.075, t0: 0.08, t1: 0.26, c: PINK_LT, off: 0.3},
];
const Lotus: React.FC<{open: number; glow: number; stem: number; leaves?: boolean}> = ({open, glow, stem, leaves = true}) => (
  <group>
    <mesh position={[0, stem / 2, 0]} castShadow>
      <cylinderGeometry args={[0.012, 0.018, stem, 8]} />
      <meshStandardMaterial color={LEAF} roughness={0.8} />
    </mesh>
    <group position={[0, stem, 0]}>
      <mesh position={[0, -0.006, 0]} scale={[0.034, 0.026, 0.034]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color={LEAF} roughness={0.8} />
      </mesh>
      {RINGS.map((r, ring) =>
        Array.from({length: r.n}, (_, i) => (
          <group key={`${ring}${i}`} rotation-y={(i / r.n) * Math.PI * 2 + r.off}>
            <group rotation-x={r.t0 + open * r.t1}>
              <mesh geometry={PETAL} scale={[r.len * 0.45, r.len, r.len * 0.16]} castShadow>
                <meshStandardMaterial color={r.c} roughness={0.6} emissive={PINK} emissiveIntensity={glow * 0.35} />
              </mesh>
            </group>
          </group>
        )),
      )}
      <mesh geometry={POD} position={[0, 0.01, 0]}>
        <meshStandardMaterial color="#d8c85a" roughness={0.7} />
      </mesh>
      {glow > 0.02 && (
        <mesh position={[0, 0.07, 0]}>
          <sphereGeometry args={[0.04, 12, 10]} />
          <meshBasicMaterial color="#ffe6a8" toneMapped={false} transparent opacity={0.85 * glow} />
        </mesh>
      )}
    </group>
    {leaves &&
      [0, 1, 2, 3].map((i) => {
        const a = i * 1.7 + 0.4;
        const r = 0.16 + (i % 2) * 0.06;
        return (
          <group key={i} position={[Math.cos(a) * r, 0.002 + i * 0.001, Math.sin(a) * r]}>
            <mesh rotation-x={-Math.PI / 2}>
              <circleGeometry args={[0.11 - (i % 2) * 0.03, 20, 0.35, Math.PI * 2 - 0.35]} />
              <meshStandardMaterial color={i % 2 ? '#5b9a46' : LEAF} roughness={0.75} side={2} />
            </mesh>
          </group>
        );
      })}
  </group>
);
/** the pond the lotus stands in, on the west bank south of the town */
const Pond: React.FC = () => (
  <group position={[POND[0], 0, POND[1]]}>
    <mesh position={[0, 0.04, 0]} receiveShadow>
      <cylinderGeometry args={[POND_R + 0.25, POND_R + 0.25, 0.06, 32]} />
      <meshStandardMaterial color={EARTH} roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.08, 0]} receiveShadow>
      <cylinderGeometry args={[POND_R, POND_R, 0.04, 32]} />
      <meshStandardMaterial color={WATER} roughness={0.55} />
    </mesh>
    {Array.from({length: 16}, (_, i) => {
      const a = i * 2.39;
      const r = 0.9 + (i % 4) * 0.5;
      return (
        <mesh key={i} position={[Math.cos(a) * r, 0.11, Math.sin(a) * r]} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[0.22, 14, 0.3, Math.PI * 2 - 0.3]} />
          <meshStandardMaterial color={LEAF} roughness={0.75} />
        </mesh>
      );
    })}
  </group>
);
const Hero: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const drop = -(1 - k) * COVER_H * (COVER_STEM + 0.25);
  return (
    <group position={[COVER_AT[0], 0.1 + drop, COVER_AT[1]]} scale={COVER_H}>
      <Lotus open={openK(t)} glow={0} stem={COVER_STEM} />
    </group>
  );
};
const Callback: React.FC<{t: number; night: number}> = ({t, night}) => {
  const k = callbackK(t);
  if (k < 0.02) return null;
  return (
    <group position={[POND[0], 0.1, POND[1]]} scale={[CALLBACK_H, CALLBACK_H * k, CALLBACK_H]}>
      <Lotus open={callbackOpen(t)} glow={smooth(night * 1.4)} stem={CALLBACK_STEM} leaves={false} />
    </group>
  );
};

// ------------------------------------------------------------------ boats
const Boat: React.FC<{len: number; beam: number; c: string; rowers?: number; t: number}> = ({len, beam, c, rowers = 0, t}) => (
  <group>
    <mesh position={[0, 0.1, 0]} scale={[beam, 0.12, len / 2]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.75} side={2} />
    </mesh>
    {Array.from({length: rowers}, (_, i) => (
      <group key={i} position={[0, 0.06, -len * 0.3 + (i * len * 0.6) / Math.max(1, rowers - 1)]} scale={0.2}>
        <Walker step={0} i={i + 1} still />
        <mesh position={[0.5, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 5 + i) * 0.3}>
          <boxGeometry args={[0.06, 1.4, 0.08]} />
          <meshStandardMaterial color="#c9a46a" roughness={0.8} />
        </mesh>
      </group>
    ))}
  </group>
);
const JAR_GEO = lathe([[0, 0], [0.5, 0], [0.85, 0.35], [0.9, 0.6], [0.7, 0.95], [0.42, 1.05], [0.45, 1.15], [0.0, 1.15]], 10);
/** a ตุ่มสามโคก: a squat red-brown earthenware jar */
const JarShape: React.FC<{s: number}> = ({s}) => (
  <mesh geometry={JAR_GEO} scale={s} castShadow>
    <meshStandardMaterial color={JAR} roughness={0.6} />
  </mesh>
);

// ------------------------------------------------------------------ Sam Khok: the three mounds, Wat Singh, the Mon village
const MoundGeo = new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
const SamKhok: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const wk = smooth((Y - 1664) / 6);
  return (
    <group>
      {MOUNDS.map(([x, z, r], i) => (
        <mesh key={i} geometry={MoundGeo} position={[x, 0, z]} scale={[r * 1.35, 0.42, r * 1.35]} receiveShadow>
          <meshStandardMaterial color={i === 1 ? '#7f8c4a' : '#86924f'} roughness={0.95} />
        </mesh>
      ))}
      <SmallChedi pos={[WAT_SINGH[0] - 0.5, 0, WAT_SINGH[1] - 0.2]} scale={0.34} k={wk} color="#ece4d2" />
      <Viharn pos={[WAT_SINGH[0] + 0.5, 0, WAT_SINGH[1] + 0.2]} k={wk} rot={0.9} scale={0.24} />
      {[...MON_HOUSES, ...WAVE_HOUSES].map((h, i) => {
        const k = houseK(Y, h.built);
        if (k < 0.02) return null;
        const onMound = i < MON_HOUSES.length;
        const y = onMound ? 0.3 : 0;
        return (
          <group key={i} position={[h.x, y, h.z]} rotation-y={h.r} scale={[1, k, 1]}>
            {/* a Mon teak house raised on posts, a steep thatch-and-tile roof */}
            {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.18, 0.13, sz * 0.15]} s={[0.04, 0.26, 0.04]} c={TEAK} />))}
            <Box p={[0, 0.38, 0]} s={[0.46, 0.24, 0.38]} c={i % 3 ? TEAK : '#8a6644'} />
            <HipRoof w={0.54} l={0.46} h={0.26} y={0.5} color={ROOF} />
          </group>
        );
      })}
      <Kilns t={t} Y={Y} />
    </group>
  );
};
const KilnGeo = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
const Kilns: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = kilnK(Y);
  const sk = smokeK(t);
  return (
    <group>
      {k > 0.02 &&
        KILNS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} scale={[1, k, 1]}>
            {/* a long brick-and-earth climbing kiln, its chimney at the up end */}
            <mesh geometry={KilnGeo} scale={[0.4, 0.42, 0.8]} castShadow>
              <meshStandardMaterial color="#a0603e" roughness={0.9} />
            </mesh>
            <Box p={[0, 0.5, -0.75]} s={[0.18, 0.55, 0.18]} c="#8a4e34" />
            {sk > 0.02 && (
              <group position={[0, 0.85, -0.75]} scale={3.2 * sk}>
                <Smoke t={t + i * 0.3} speed={0} count={6} />
              </group>
            )}
          </group>
        ))}
      {Array.from({length: JARS}, (_, i) => {
        const jk = jarK(i, t, Y);
        if (jk < 0.02 || k < 0.5) return null;
        const [x, z] = jarPos(i);
        return (
          <group key={i} position={[x, 0, z]}>
            <JarShape s={0.17 * jk} />
          </group>
        );
      })}
    </group>
  );
};
const MonArrival: React.FC<{t: number}> = ({t}) => {
  const bk = boatK(t);
  const pk = partyK(t);
  return (
    <group>
      {bk > 0.02 &&
        Array.from({length: BOATS}, (_, i) => {
          const p = boatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, BOAT_Y, p.z]} rotation-y={p.rot} scale={bk}>
              <Boat len={1.5} beam={0.2} c="#5f4129" t={t} rowers={3} />
              {/* the families' bundles under a rattan hood */}
              <mesh position={[0, 0.22, 0.1]} rotation-x={Math.PI / 2} rotation-z={Math.PI / 2} scale={[0.17, 0.4, 0.17]}>
                <cylinderGeometry args={[1, 1, 1, 10, 1, true, 0, Math.PI]} />
                <meshStandardMaterial color="#b89a64" roughness={0.9} side={2} />
              </mesh>
            </group>
          ) : null;
        })}
      {pk > 0.02 &&
        Array.from({length: PARTY}, (_, i) => {
          const p = partyAt(i, t);
          return (
            <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot} scale={0.26 * pk}>
              <Walker step={t * 1.3 + i * 0.29} i={i} still={!p.moving} load={i % 4 === 0} />
            </group>
          );
        })}
    </group>
  );
};
const JarTrade: React.FC<{t: number}> = ({t}) => {
  const pk = potterK(t);
  const jk = jarBoatK(t);
  const b = jarBoatAt(t);
  return (
    <group>
      {pk > 0.02 &&
        Array.from({length: POTTERS}, (_, i) => {
          const p = potterAt(i, t);
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.26 * pk}>
              <Walker step={t * 1.5 + i * 0.4} i={i} load={p.load} />
              {p.load && (
                <group position={[0, 1.75, 0]}>
                  <JarShape s={0.5} />
                </group>
              )}
            </group>
          );
        })}
      {jk > 0.02 && (
        <group position={[b.x, BOAT_Y, b.z]} rotation-y={b.rot} scale={jk}>
          <Boat len={2.0} beam={0.32} c="#4e3522" t={t} rowers={2} />
          {Array.from({length: 8}, (_, i) => (
            <group key={i} position={[(i % 2 ? 0.1 : -0.1), 0.12, -0.45 + Math.floor(i / 2) * 0.28]}>
              <JarShape s={0.12} />
            </group>
          ))}
        </group>
      )}
    </group>
  );
};
const Wave: React.FC<{t: number}> = ({t}) => {
  const k = settlerK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {Array.from({length: SETTLERS}, (_, i) => {
        const p = settlerAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={0.26 * k}>
            <Walker step={t * 1.4 + i * 0.31} i={i} load={i % 3 === 0} />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the rename: Rama II's barge, the lotus offering
const Rename: React.FC<{t: number}> = ({t}) => {
  const rk = royalK(t);
  const ok = offerK(t);
  const bk = bankK(t);
  const b = royalAt(t);
  return (
    <group>
      {rk > 0.02 && (
        <group position={[b.x, BOAT_Y, b.z]} rotation-y={b.rot} scale={rk}>
          <Boat len={3.0} beam={0.26} c="#8e1f22" t={t} rowers={8} />
          {/* the gilt prow and the royal pavilion (บุษบก) amidships */}
          <mesh position={[0, 0.38, 1.4]} rotation-x={-0.35}>
            <coneGeometry args={[0.07, 0.6, 8]} />
            <meshStandardMaterial color="#d4a63a" roughness={0.5} />
          </mesh>
          <group position={[0, 0.16, -0.1]}>
            {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.12, 0.22, sz * 0.16]} s={[0.03, 0.44, 0.03]} c="#d4a63a" />))}
            <Box p={[0, 0.06, 0]} s={[0.3, 0.08, 0.38]} c="#b8302c" />
            <HipRoof w={0.34} l={0.42} h={0.36} y={0.44} color="#d4a63a" />
          </group>
        </group>
      )}
      {ok > 0.02 &&
        Array.from({length: OFFER_BOATS}, (_, i) => {
          const p = offerAt(i, t);
          return (
            <group key={i} position={[p.x, BOAT_Y, p.z]} rotation-y={p.rot} scale={ok}>
              <Boat len={0.9} beam={0.13} c="#5f4129" t={t} rowers={1} />
              <mesh position={[0, 0.34, 0.2]}>
                <sphereGeometry args={[0.07, 10, 8]} />
                <meshStandardMaterial color={PINK} roughness={0.6} />
              </mesh>
            </group>
          );
        })}
      {bk > 0.02 &&
        Array.from({length: BANK_CROWD}, (_, i) => {
          const [x, z] = bankAt(i);
          return (
            <group key={i} position={[x, 0.02, z]} rotation-y={Math.atan2(b.x - x, b.z - z)} scale={0.26 * bk}>
              <Walker step={0} i={i} still />
              <mesh position={[0.05, 2.0, 0.2]}>
                <sphereGeometry args={[0.16, 10, 8]} />
                <meshStandardMaterial color={PINK} roughness={0.6} />
              </mesh>
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ Khlong Rangsit, its laterals, the diggers and the rice barges
const D_TIWANON = atAlong(KHLONG, TIWANON_BRIDGE);
const D_RAIL = atAlong(KHLONG, RAIL_BRIDGE);
const Canal: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const d = canalD(t);
  const dk = diggerK(t);
  const bk = bargeK(t);
  if (d < 0.05) return null;
  return (
    <group>
      {pieces(KHLONG, d).map(([a, b], i) => (
        <group key={i}>
          <Strip a={a} b={b} w={KHLONG_W + 0.5} h={0.05} y={0.03} c={EARTH} />
          <Strip a={a} b={b} w={KHLONG_W} h={0.05} y={0.06} c={WATER} />
        </group>
      ))}
      {/* the spoil banks: the dug earth heaped along both sides of the cut (they became the canal's dykes) */}
      {pieces(KHLONG, d).map(([a, b], i) => {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const nx = -(b[1] - a[1]) / L;
        const nz = (b[0] - a[0]) / L;
        return [-1, 1].map((s) => (
          <Strip key={`${i}${s}`} a={[a[0] + nx * s * 0.62, a[1] + nz * s * 0.62]} b={[b[0] + nx * s * 0.62, b[1] + nz * s * 0.62]} w={0.32} h={0.14} y={0.07} c="#8a6a45" />
        ));
      })}
      {LATERAL_AT.map((p, i) => {
        const k = lateralK(i, t);
        if (k < 0.02 || d < LATERALS[i] + 0.6) return null;
        return (
          <group key={i}>
            <Strip a={[p.x, p.z]} b={[p.x, p.z - LATERAL_N * k]} w={0.36} h={0.04} y={0.03} c={EARTH} />
            <Strip a={[p.x, p.z]} b={[p.x, p.z - LATERAL_N * k]} w={0.2} h={0.04} y={0.055} c={WATER} />
            <Strip a={[p.x, p.z]} b={[p.x, Math.min(TILE.z1 - 0.5, p.z + LATERAL_S * k)]} w={0.36} h={0.04} y={0.03} c={EARTH} />
            <Strip a={[p.x, p.z]} b={[p.x, Math.min(TILE.z1 - 0.5, p.z + LATERAL_S * k)]} w={0.2} h={0.04} y={0.055} c={WATER} />
          </group>
        );
      })}
      {/* the Northern Line's bridge over the canal (2439) and Tiwanon's (2505) */}
      {d > D_RAIL + 0.6 && Y >= 1895 && <Box p={[RAIL_X, 0.07, RAIL_BRIDGE[1]]} s={[0.56, 0.05, 1.5]} c="#5e5a55" />}
      {d > D_TIWANON + 0.6 && Y >= 1962 && (
        <group position={[TIWANON_BRIDGE[0], 0, TIWANON_BRIDGE[1]]}>
          <Box p={[0, 0.17, 0]} s={[0.62, 0.1, 1.3]} c="#b9b4aa" />
          {[-1, 1].map((s) => (
            <Box key={s} p={[s * 0.3, 0.26, 0]} s={[0.04, 0.08, 1.3]} c="#e2ddd2" />
          ))}
        </group>
      )}
      {dk > 0.02 &&
        Array.from({length: DIGGERS}, (_, i) => {
          const p = diggerAt(i, t);
          if (!p.on) return null;
          const swing = Math.sin(t * 6 + i * 1.3);
          return (
            <group key={i} position={[p.px, 0.03, p.pz]} rotation-y={p.rot + (p.side > 0 ? -Math.PI / 2 : Math.PI / 2)} scale={0.32 * dk}>
              <Walker step={0} i={i} still load={i % 4 === 3} />
              {i % 4 !== 3 && (
                <group position={[0, 1.3, 0.25]} rotation-x={0.4 + swing * 0.6}>
                  <mesh position={[0, 0, 0.5]} rotation-x={Math.PI / 2}>
                    <cylinderGeometry args={[0.03, 0.03, 1.1, 5]} />
                    <meshStandardMaterial color="#6b4a2a" roughness={0.8} />
                  </mesh>
                  <Box p={[0, -0.12, 1.05]} s={[0.24, 0.26, 0.04]} c="#77736c" />
                </group>
              )}
            </group>
          );
        })}
      {canalBoatK(t) > 0.02 &&
        Array.from({length: CANAL_BOATS}, (_, i) => {
          const p = canalBoatAt(i, t);
          if (!p) return null;
          const k = canalBoatK(t);
          return (
            <group key={`cb${i}`} position={[p.x, BOAT_Y, p.z]} rotation-y={p.rot} scale={[0.75 * k, k, k]}>
              <Boat len={1.2} beam={0.18} c="#5b3d24" t={t} rowers={1} />
              <Box p={[0, 0.16, 0.25]} s={[0.16, 0.1, 0.3]} c="#d8c9a0" />
            </group>
          );
        })}
      {fieldBoatK(t) > 0.02 &&
        Array.from({length: FIELD_BOATS}, (_, i) => {
          const p = fieldBoatAt(i, t);
          const k = fieldBoatK(t);
          return (
            <group key={`fb${i}`} position={[p.x, BOAT_Y, p.z]} rotation-y={p.rot} scale={[0.75 * k, k, k]}>
              <Boat len={1.2} beam={0.18} c={i % 3 ? '#5b3d24' : '#6a4a2c'} t={t} rowers={1} />
              {i % 2 === 0 && <Box p={[0, 0.17, -0.1]} s={[0.17, 0.12, 0.42]} c="#d8c9a0" />}
            </group>
          );
        })}
      {bk > 0.02 &&
        Array.from({length: BARGES}, (_, i) => {
          const p = bargeAt(i, t);
          return (
            <group key={i} position={[p.x, BOAT_Y, p.z]} rotation-y={p.rot} scale={[0.75 * bk, bk, bk]}>
              <Boat len={1.4} beam={0.2} c="#4e3522" t={t} rowers={1} />
              {/* rice sacks under the barge's curved roof */}
              <mesh position={[0, 0.2, -0.1]} rotation-x={Math.PI / 2} rotation-z={Math.PI / 2} scale={[0.16, 0.55, 0.16]}>
                <cylinderGeometry args={[1, 1, 1, 10, 1, true, 0, Math.PI]} />
                <meshStandardMaterial color="#6e5233" roughness={0.9} side={2} />
              </mesh>
              <Box p={[0, 0.15, -0.1]} s={[0.22, 0.1, 0.5]} c="#e2d6b0" />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the ทุ่ง: reeds and scrub, the diggers' camps, spoil heaps,
// then the farmhouses and granaries along the canals as the field is farmed
const TUFT_GEO = [new THREE.ConeGeometry(0.11, 0.5, 5), new THREE.IcosahedronGeometry(0.2, 0)];
TUFT_GEO[0].translate(0, 0.25, 0);
TUFT_GEO[1].translate(0, 0.12, 0);
const TUFT_IDX = [0, 1].map((kd) => TUFTS.map((u, i) => (u.kind === kd ? i : -1)).filter((i) => i >= 0));
const TUFT_COL = ['#a3a95c', '#5f7a3b'];
const _o = new THREE.Object3D();
const Tufts: React.FC<{t: number; kind: number}> = ({t, kind}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const idx = TUFT_IDX[kind];
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    let n = 0;
    for (const i of idx) {
      const u = TUFTS[i];
      const k = tuftK(t, u.ph);
      if (k < 0.02) continue;
      _o.position.set(u.x, 0.03, u.z);
      _o.rotation.set(0, u.ph * 6, Math.sin(t * 1.3 + u.ph * 9) * 0.06 * (1 - kind));
      const sc = u.s * k;
      _o.scale.set(sc * (kind ? 1.3 : 1), sc * (kind ? 0.9 : 1 + u.ph * 0.5), sc * (kind ? 1.1 : 1));
      _o.updateMatrix();
      m.setMatrixAt(n++, _o.matrix);
    }
    m.count = n;
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[TUFT_GEO[kind], undefined, idx.length]} frustumCulled={false}>
      <meshStandardMaterial color={TUFT_COL[kind]} roughness={0.95} />
    </instancedMesh>
  );
};
const HUT_ROOF = new THREE.ConeGeometry(0.42, 0.34, 4);
const PLOT_GEO = new THREE.BoxGeometry(1, 0.05, 1);
const PLOT_COL = EARLY_PLOTS.map((p) => new THREE.Color(p.tone < 0.45 ? '#8fbf4a' : p.tone < 0.75 ? '#a9c95a' : p.tone < 0.9 ? '#cfc36a' : '#7fae5a'));
/** the first rice plots, one instanced mesh */
const Plots: React.FC<{t: number}> = ({t}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    let n = 0;
    EARLY_PLOTS.forEach((p, i) => {
      const k = plotK(t, i);
      if (k < 0.02) return;
      _o.position.set(p.x, 0.05, p.z);
      _o.rotation.set(0, p.rot, 0);
      _o.scale.set(p.w * k, 1, p.d * k);
      _o.updateMatrix();
      m.setMatrixAt(n, _o.matrix);
      m.setColorAt(n, PLOT_COL[i]);
      n++;
    });
    m.count = n;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[PLOT_GEO, undefined, EARLY_PLOTS.length]} frustumCulled={false} receiveShadow>
      <meshStandardMaterial roughness={1} />
    </instancedMesh>
  );
};
/** a water buffalo, ~1 unit long: barrel body, low head, swept-back horns */
const BUF = '#4a4644';
const Buffalo: React.FC<{step: number}> = ({step}) => {
  const a = Math.sin(step * Math.PI * 2) * 0.35;
  return (
    <group>
      <Box p={[0, 0.34, 0]} s={[0.3, 0.26, 0.6]} c={BUF} />
      <Box p={[0, 0.3, 0.38]} s={[0.18, 0.18, 0.22]} c={BUF} />
      <Box p={[0, 0.41, 0.36]} s={[0.46, 0.04, 0.06]} c="#cfc6b4" />
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <group key={`${sx}${sz}`} position={[sx * 0.1, 0.22, sz * 0.2]} rotation-x={a * sx * sz}>
            <Box p={[0, -0.1, 0]} s={[0.07, 0.22, 0.07]} c={BUF} />
          </group>
        )),
      )}
    </group>
  );
};
const Field: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    <Tufts t={t} kind={0} />
    <Tufts t={t} kind={1} />
    {SPOIL.map((h, i) => {
      const k = spoilK(t, h.d);
      if (k < 0.02) return null;
      return (
        <mesh key={`s${i}`} geometry={MoundGeo} position={[h.x, 0.03, h.z]} scale={[0.36 * h.s * k, 0.24 * h.s * k, 0.3 * h.s * k]}>
          <meshStandardMaterial color="#8a6a45" roughness={1} />
        </mesh>
      );
    })}
    {CAMPS.map((c) => {
      const k = campK(t, c.d);
      if (k < 0.02) return null;
      return (
        <group key={`c${c.i}`} position={[c.x, 0, c.z]} rotation-y={c.rot} scale={k}>
          {/* a diggers' hut: a low bamboo frame under a steep thatch, a cook fire and two of the crew */}
          <Box p={[0, 0.16, 0]} s={[0.5, 0.26, 0.42]} c="#9b7b4e" />
          <mesh geometry={HUT_ROOF} position={[0, 0.45, 0]} rotation-y={Math.PI / 4} scale={[1, 1, 0.85]}>
            <meshStandardMaterial color="#c4a764" roughness={1} />
          </mesh>
          {c.i % 3 === 1 && (
            <group position={[0.55, 0, 0.3]}>
              <Box p={[0, 0.04, 0]} s={[0.16, 0.06, 0.16]} c="#4b3a2a" />
              <group position={[0, 0.1, 0]} scale={0.6}>
                <Smoke t={t + c.i * 0.2} speed={0} count={5} />
              </group>
            </group>
          )}
          {c.i % 3 !== 2 &&
            [0, 1].map((j) => (
              <group key={j} position={[-0.5 + j * 0.25, 0.03, 0.42 - j * 0.12]} rotation-y={j * 2 + c.i} scale={0.32}>
                <Walker step={0} i={c.i + j} still load={j === 1} />
              </group>
            ))}
        </group>
      );
    })}
    <Plots t={t} />
    {PLOUGHS.map((_, i) => {
      const k = fieldLifeK(t, i);
      if (k < 0.02) return null;
      const p = ploughAt(i, t);
      return (
        <group key={`pl${i}`} position={[p.x, 0.05, p.z]} rotation-y={p.rot} scale={k}>
          <Buffalo step={t * 2.2 + i} />
          {/* the plough's beam and the farmer walking behind it */}
          <Box p={[0, 0.1, -0.42]} s={[0.03, 0.03, 0.4]} c={TEAK} />
          <group position={[0, 0, -0.72]} scale={0.3}>
            <Walker step={t * 1.1 + i * 0.3} i={i % 2 ? 1 : 3} />
          </group>
        </group>
      );
    })}
    {PLANTERS.map((p, i) => {
      const k = fieldLifeK(t, i + 3);
      if (k < 0.02) return null;
      return [-1, 1].map((s) => (
        <group key={`pt${i}${s}`} position={[p.x + Math.sin(p.rot) * s * 0.35, 0.05, p.z + Math.cos(p.rot) * s * 0.35]} rotation-y={p.rot + i} scale={0.3 * k}>
          {/* bent over the seedlings */}
          <group rotation-x={0.32}>
            <Walker step={0} i={(i + (s > 0 ? 1 : 0)) % 2 ? 1 : 3} still />
          </group>
        </group>
      ));
    })}
    {FARMS.map((f, i) => {
      const k = Math.max(farmK(Y, f.built), f.early ? earlyFarmK(t, i) : 0);
      if (k < 0.02) return null;
      return (
        <group key={`f${i}`} position={[f.x, 0, f.z]} rotation-y={f.rot} scale={k}>
          {/* a farmhouse on posts facing the canal, and a granary (ยุ้งข้าว) beside it */}
          {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.2, 0.14, sz * 0.16]} s={[0.05, 0.28, 0.05]} c={TEAK} />))}
          <Box p={[0, 0.42, 0]} s={[0.52, 0.26, 0.42]} c={i % 3 ? TEAK : '#9a7650'} />
          <HipRoof w={0.6} l={0.5} h={0.28} y={0.55} color={i % 4 ? ROOF : '#8b8f8c'} />
          {f.barn && (
            <group position={[0.62, 0, -0.1]}>
              <Box p={[0, 0.25, 0]} s={[0.3, 0.3, 0.3]} c="#a1814f" />
              <HipRoof w={0.38} l={0.38} h={0.2} y={0.4} color="#b49558" />
            </group>
          )}
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ a Northern Line train (State Railway red and cream)
const Train: React.FC<{t: number}> = ({t}) => {
  const k = trainK(t);
  if (k < 0.02) return null;
  const z = trainZ(t);
  return (
    <group position={[RAIL_X, 0.05, z]} scale={k}>
      {/* the diesel leads south (+z), five coaches behind it to the north */}
      <Box p={[0, 0.3, 0]} s={[0.46, 0.42, 1.5]} c="#b23a2a" />
      <Box p={[0, 0.54, 0.55]} s={[0.4, 0.12, 0.3]} c="#e9e1cc" />
      {[1, 2, 3, 4, 5].map((j) => (
        <group key={j} position={[0, 0, -j * 1.62]}>
          <Box p={[0, 0.28, 0]} s={[0.44, 0.38, 1.5]} c="#e6dcc4" />
          <Box p={[0, 0.2, 0]} s={[0.45, 0.12, 1.51]} c="#b23a2a" />
          <Box p={[0, 0.49, 0]} s={[0.4, 0.04, 1.46]} c="#8e8a82" />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ Rangsit: the market town at the canal and the station
const Rangsit: React.FC<{Y: number}> = ({Y}) => (
  <group>
    {RANGSIT_BLOCKS.map((b, i) => {
      const k = smooth((Y - b.built) / 4);
      if (k < 0.02) return null;
      const h = b.h * (Y > 1990 ? 1.3 : 1);
      return (
        <group key={i} position={[b.x, 0, b.z]} scale={k}>
          <Box p={[0, h / 2, 0]} s={[b.w, h, b.d]} c={i % 4 ? '#e4ddcf' : '#cfc3ad'} />
          <Box p={[0, h + 0.03, 0]} s={[b.w + 0.06, 0.06, b.d + 0.06]} c={i % 3 ? '#8f8a84' : '#a4553a'} />
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ Thammasat, Rangsit campus
const WIN = '#6d7c8c';
/** the order the campus rises in: the dome first, then the blocks nearest it */
const TU_ORDER = [3, 4, 2, 1, 0, 5, 6];
const TU_TREE_GEO = new THREE.IcosahedronGeometry(0.2, 0);
const TU_TRUNK_GEO = new THREE.CylinderGeometry(0.025, 0.03, 0.22, 5);
const TuTrees: React.FC<{k: number}> = ({k}) => {
  const crown = useRef<THREE.InstancedMesh>(null);
  const trunk = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    TU_TREES.forEach((tr, i) => {
      const sc = tr.s * k;
      _o.rotation.set(0, i, 0);
      _o.position.set(tr.x, 0.05 + 0.33 * sc, tr.z);
      _o.scale.set(sc, sc * 1.1, sc);
      _o.updateMatrix();
      crown.current?.setMatrixAt(i, _o.matrix);
      _o.position.set(tr.x, 0.05 + 0.11 * sc, tr.z);
      _o.updateMatrix();
      trunk.current?.setMatrixAt(i, _o.matrix);
    });
    if (crown.current) crown.current.instanceMatrix.needsUpdate = true;
    if (trunk.current) trunk.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={crown} args={[TU_TREE_GEO, undefined, TU_TREES.length]} frustumCulled={false} castShadow>
        <meshStandardMaterial color="#4f7f3a" flatShading roughness={0.95} />
      </instancedMesh>
      <instancedMesh ref={trunk} args={[TU_TRUNK_GEO, undefined, TU_TREES.length]} frustumCulled={false}>
        <meshStandardMaterial color="#6b4e33" roughness={0.95} />
      </instancedMesh>
    </>
  );
};
const Thammasat: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const lk = tuLawnK(t, Y);
  const sk = studentK(t);
  if (lk < 0.02) return null;
  return (
    <group>
      <mesh position={[(TU.x0 + TU.x1) / 2, 0.03, (TU.z0 + TU.z1) / 2]} scale={[lk, 1, lk]} receiveShadow>
        <boxGeometry args={[TU.x1 - TU.x0, 0.04, TU.z1 - TU.z0]} />
        <meshStandardMaterial color="#8fa86a" roughness={0.95} />
      </mesh>
      {/* the walks, pale concrete, laid with the lawn */}
      {lk > 0.6 &&
        TU_WALKS.map(([a, b], i) => <Strip key={`w${i}`} a={a} b={[a[0] + (b[0] - a[0]) * lk, a[1] + (b[1] - a[1]) * lk]} w={i === 0 ? 0.7 : 0.26} h={0.02} y={0.06} c="#ddd6c6" />)}
      <TuTrees k={smooth((lk - 0.3) / 0.7)} />
      {TU_BLOCKS.map((b, i) => {
        const bk = tuBlockK(t, Y, 1 + TU_ORDER.indexOf(i));
        if (bk < 0.02) return null;
        const floors = Math.max(2, Math.round(b.h / 0.36));
        return (
          // the whole building grows from its footprint centre, walls, window bands and roof together
          <group key={i} position={[b.x, 0, b.z]} scale={bk}>
            <Box p={[0, b.h / 2, 0]} s={[b.w, b.h, b.d]} c="#f0ebe0" />
            {Array.from({length: floors}, (_, f) => (
              <Box key={f} p={[0, ((f + 0.55) * b.h) / floors, 0]} s={[b.w + 0.02, Math.min(0.12, (b.h / floors) * 0.38), b.d + 0.02]} c={WIN} />
            ))}
            {/* a plinth and the red roof */}
            <Box p={[0, 0.04, 0]} s={[b.w + 0.06, 0.08, b.d + 0.06]} c="#cfc7b6" />
            <Box p={[0, b.h + 0.04, 0]} s={[b.w + 0.08, 0.08, b.d + 0.08]} c="#b8302c" />
          </group>
        );
      })}
      {/* the dome at the campus's heart, its yellow-red */}
      {(() => {
        const dk = tuBlockK(t, Y, 0);
        if (dk < 0.02) return null;
        return (
          <group position={[TU_C[0], 0, TU_C[1]]} scale={dk}>
            <Box p={[0, 0.5, 0]} s={[1.6, 1.0, 1.6]} c="#f3eee2" />
            <Box p={[0, 0.62, 0]} s={[1.62, 0.12, 1.62]} c={WIN} />
            <Box p={[0, 0.06, 0.95]} s={[0.9, 0.12, 0.3]} c="#d9d2c2" />
            <mesh position={[0, 1.0, 0]} castShadow>
              <sphereGeometry args={[0.6, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#d8a83a" roughness={0.6} />
            </mesh>
          </group>
        );
      })()}
      {sk > 0.02 &&
        Array.from({length: STUDENTS}, (_, i) => {
          const p = studentAt(i, t);
          return (
            <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot} scale={0.26 * sk}>
              <Walker step={t * 1.5 + i * 0.33} i={i % 2 ? 0 : 4} still={!p.moving} />
            </group>
          );
        })}
      {sk > 0.02 &&
        TU_GROUPS.map((g, i) => (
          // students in white shirts talking in groups
          <group key={`g${i}`} position={[g.x, 0.05, g.z]} rotation-y={g.rot} scale={0.26 * sk}>
            <Walker step={0} i={i % 2 ? 6 : 10} still />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the Northern Line (2439): metre gauge, to the scale of the town
const RAIL_SLEEPERS = Math.ceil((TILE.z1 - TILE.z0) / 0.42);
const SLEEPER_GEO = new THREE.BoxGeometry(0.44, 0.035, 0.1);
const railK = (Y: number) => smooth((Y - 1894) / 2);
const Track: React.FC<{Y: number}> = ({Y}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const k = railK(Y);
  const zEnd = TILE.z0 + (TILE.z1 - TILE.z0) * k;
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    let n = 0;
    for (let i = 0; i < RAIL_SLEEPERS; i++) {
      const z = TILE.z0 + 0.2 + i * 0.42;
      if (z > zEnd || Math.abs(z - RAIL_BRIDGE[1]) < 0.7) continue;
      _o.position.set(RAIL_X, 0.05, z);
      _o.rotation.set(0, 0, 0);
      _o.scale.set(1, 1, 1);
      _o.updateMatrix();
      m.setMatrixAt(n++, _o.matrix);
    }
    m.count = n;
    m.instanceMatrix.needsUpdate = true;
  });
  if (k < 0.02) return null;
  return (
    <group>
      {/* ballast, then the sleepers and the two rails */}
      <Strip a={[RAIL_X, TILE.z0]} b={[RAIL_X, zEnd]} w={0.62} h={0.04} y={0.03} c="#8a8478" />
      <instancedMesh ref={ref} args={[SLEEPER_GEO, undefined, RAIL_SLEEPERS]} frustumCulled={false} receiveShadow>
        <meshStandardMaterial color="#5a4632" roughness={0.9} />
      </instancedMesh>
      {[-0.14, 0.14].map((dx) => (
        <mesh key={dx} position={[RAIL_X + dx, 0.1, (TILE.z0 + zEnd) / 2]}>
          <boxGeometry args={[0.035, 0.035, zEnd - TILE.z0]} />
          <meshStandardMaterial color="#8b8f96" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
};
/** Rangsit station (2439), west of the track: a timber hall, its platform and a hip roof */
const STATION_X = RAIL_X - 1.1;
const Station: React.FC<{Y: number}> = ({Y}) => {
  const k = smooth((Y - 1896) / 2);
  if (k < 0.02) return null;
  return (
    <group position={[STATION_X, 0, STATION[1]]} scale={k}>
      <Box p={[0.55, 0.06, 0]} s={[0.4, 0.12, 3.0]} c="#bdb5a5" />
      <Box p={[-0.15, 0.34, 0]} s={[0.9, 0.56, 1.9]} c="#ece4d0" />
      <Box p={[-0.15, 0.3, 0]} s={[0.92, 0.12, 1.92]} c="#8f6a44" />
      <HipRoof w={1.15} l={2.2} h={0.4} y={0.62} color="#8a3b2a" />
    </group>
  );
};

// ------------------------------------------------------------------ the Red Line: the viaduct, Rangsit station, the train
const V_Z0 = TILE.z1;
const V_Z1 = RED_STATION[1] - 3.2;
const RedLine: React.FC<{t: number}> = ({t}) => {
  const k = viaductK(t);
  const tk = redK(t);
  if (k < 0.02) return null;
  const zEnd = V_Z0 + (V_Z1 - V_Z0) * k;
  const cols = [];
  for (let z = V_Z0 - 1; z > V_Z1; z -= 2.2) {
    const ck = smooth((V_Z0 - z) / (V_Z0 - V_Z1) < k ? (k - (V_Z0 - z) / (V_Z0 - V_Z1)) * 6 : 0);
    if (ck > 0.02) cols.push(<Box key={z} p={[VIADUCT_X, (DECK_Y * ck) / 2, z]} s={[0.22, DECK_Y * ck, 0.22]} c="#c9c5bd" />);
  }
  return (
    <group>
      {cols}
      <Box p={[VIADUCT_X, DECK_Y + 0.06, (V_Z0 + zEnd) / 2]} s={[0.9, 0.14, Math.max(0.05, V_Z0 - zEnd)]} c="#d6d2ca" />
      {smooth((k - 0.8) / 0.2) > 0.02 && (
        <group position={[RED_STATION[0], DECK_Y, RED_STATION[1]]} scale={[1, smooth((k - 0.8) / 0.2), 1]}>
          <Box p={[0, 0.12, 0]} s={[2.0, 0.1, 4.6]} c="#d9d4cb" />
          <mesh position={[0, 0.85, 0]} castShadow>
            <cylinderGeometry args={[1.25, 1.25, 4.8, 16, 1, true, -Math.PI / 2, Math.PI]} />
            <meshStandardMaterial color="#e9e5dc" roughness={0.6} side={2} />
          </mesh>
          {[-1, 1].map((s) => (
            <Box key={s} p={[s * 1.15, -DECK_Y / 2, 0]} s={[0.3, DECK_Y, 3.8]} c="#c9c5bd" />
          ))}
        </group>
      )}
      {tk > 0.02 &&
        Array.from({length: RED_CARS}, (_, c) => {
          const p = redAt(t, c);
          if (p.z < V_Z1 || p.z > V_Z0) return null;
          return (
            <group key={c} position={[p.x, DECK_Y + 0.14, p.z]} scale={tk}>
              <Box p={[0, 0.28, 0]} s={[0.5, 0.5, 0.98]} c="#f2f0ea" />
              <Box p={[0, 0.2, 0]} s={[0.52, 0.1, 0.99]} c="#c8202a" />
              <Box p={[0, 0.38, 0]} s={[0.52, 0.12, 0.9]} c="#3a4452" />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the festival: the lotus offering by boat
const Fest: React.FC<{t: number; night: number}> = ({t, night}) => {
  const mk = monkK(t);
  const fk = festK(t);
  return (
    <group>
      {mk > 0.02 &&
        Array.from({length: MONK_BOATS}, (_, i) => {
          const p = monkAt(i, t);
          return (
            <group key={i} position={[p.x, BOAT_Y, p.z]} rotation-y={p.rot} scale={mk}>
              <Boat len={1.05} beam={0.2} c="#5f4129" t={t} rowers={0} />
              <group position={[0, 0.08, 0.15]} rotation-y={Math.PI / 2} scale={0.32}>
                <Monk step={0} />
              </group>
              <group position={[0, 0.06, -0.3]} scale={0.2}>
                <Walker step={0} i={i} still />
              </group>
            </group>
          );
        })}
      {fk > 0.02 &&
        Array.from({length: FEST_CROWD}, (_, i) => {
          const [x, z] = festAt(i);
          return (
            <group key={i} position={[x, 0.02, z]} rotation-y={Math.PI / 2} scale={0.26 * fk}>
              <Walker step={t + i} i={i % 2 ? 5 : 4} still />
              <mesh position={[0.25, 1.5, 0.35]}>
                <sphereGeometry args={[0.16, 10, 8]} />
                <meshStandardMaterial color={PINK} roughness={0.6} emissive={PINK} emissiveIntensity={night * 0.3} />
              </mesh>
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the riverside at night: lamps on the walk, lantern boats
const Riverside: React.FC<{t: number; night: number}> = ({t, night}) => {
  const k = lightBoatK(t);
  if (k < 0.02) return null;
  const lit = smooth(night * 1.6) * k;
  return (
    <group>
      {LAMPS.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} scale={[1, k, 1]}>
          <Box p={[0, 0.3, 0]} s={[0.05, 0.6, 0.05]} c="#3c3a38" />
          {lit > 0.02 && (
            <mesh position={[0, 0.64, 0]}>
              <sphereGeometry args={[0.09, 8, 6]} />
              <meshBasicMaterial color="#ffd89a" toneMapped={false} transparent opacity={lit} />
            </mesh>
          )}
        </group>
      ))}
      {LIGHT_BOATS.map((b, i) => (
        <group key={`b${i}`} position={[b.x, BOAT_Y, b.z]} rotation-y={b.rot} scale={k}>
          <Boat len={1.3} beam={0.2} c="#5a3c25" t={t} rowers={0} />
          <Box p={[0, 0.3, 0]} s={[0.24, 0.16, 0.5]} c="#7a2f22" />
          {lit > 0.02 && (
            <mesh position={[0, 0.5, 0.3]}>
              <sphereGeometry args={[0.07, 8, 6]} />
              <meshBasicMaterial color="#ffb860" toneMapped={false} transparent opacity={lit} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
};

export const PathumThaniLandmarks: React.FC<LandmarkProps> = ({Y, t, night}) => (
  <group>
    <Pond />
    <Hero t={t} />
    <SamKhok t={t} Y={Y} />
    <MonArrival t={t} />
    <JarTrade t={t} />
    <Wave t={t} />
    <Rename t={t} />
    <Canal t={t} Y={Y} />
    <Field t={t} Y={Y} />
    <Train t={t} />
    {phahonK(Y) > 0.02 && (
      <group>
        <Box p={[PHAHON_X, 0.07, (PHAHON_Z[0] + PHAHON_Z[1]) / 2]} s={[0.7 * phahonK(Y), 0.04, PHAHON_Z[1] - PHAHON_Z[0]]} c="#77736c" />
        {RIBBON.map((b, i) => {
          const k = smooth((Y - b.built) / 12);
          if (k < 0.02) return null;
          return (
            <group key={i} position={[b.x, 0, b.z]} scale={k}>
              <Box p={[0, b.h / 2, 0]} s={[b.w, b.h, b.d]} c={i % 3 ? '#e2dacb' : '#cdbfa6'} />
              {b.tile ? (
                <HipRoof w={b.w + 0.1} l={b.d + 0.1} h={0.22} y={b.h} color={i % 2 ? '#b5553a' : '#8b8f8c'} />
              ) : (
                <Box p={[0, b.h + 0.03, 0]} s={[b.w + 0.05, 0.06, b.d + 0.05]} c="#9a958d" />
              )}
            </group>
          );
        })}
      </group>
    )}
    <Rangsit Y={Y} />
    <Thammasat t={t} Y={Y} />
    <Track Y={Y} />
    <Station Y={Y} />
    <RedLine t={t} />
    <Fest t={t} night={night} />
    <Callback t={t} night={night} />
    <Riverside t={t} night={night} />
  </group>
);
