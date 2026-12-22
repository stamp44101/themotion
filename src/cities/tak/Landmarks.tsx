import React from 'react';
import * as THREE from 'three';
import {Army} from '../../engine/army';
import {Elephant, HipRoof} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Walker} from '../nan/figures';
import {Dust, Flash, SIDES, WarElephant} from '../suphanburi/warElephant';
import {
  BAN_CHIN_HOUSES, COVER_S, DUEL_AT, DUEL_S, FEST_CROWD, LAMPS, LOG_ELEPHANTS, MARCHERS, MOVE_BOATS, RAFTS, SETTLERS, banChinK,
  beatK, callbackK, clamp01, craneK, crestK, duelAt, festCrowdAt, fillK, footbridgeK, heroPose, lampAt, lampsK, leaderAt,
  YARD, logElephantAt, marcherAt, moveBoatAt, powerK, raftAt, settlerAt, smooth, spillK, teakK,
} from './actors';
import {GILT, GiltHorseman, ShrineStatue} from './hero';
import {CREST, DAM_H, LANDING, NONG_LUANG, POWER, RESERVOIR, SHRINE, SUSPENSION} from './places';

type P = [number, number];
const WATER = '#4f8fb3';
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
/** a flat water shape from a polygon in world x/z, its top at y (the rivers' surface is ~0.1) */
const shapeOf = (pts: P[]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
const FlatWater: React.FC<{shape: THREE.Shape; top: number; depth: number; color?: string}> = ({shape, top, depth, color = WATER}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={color} roughness={0.12} metalness={0.25} />
  </mesh>
);
const NONG_SHAPE = shapeOf(NONG_LUANG);
const RES_SHAPE = shapeOf(RESERVOIR);

/** a small boat facing +z: a hull, an awning, `rowers` seated walkers */
const Boat: React.FC<{len: number; c: string; rowers?: number; t: number; roof?: boolean}> = ({len, c, rowers = 0, t, roof}) => (
  <group>
    <mesh position={[0, 0.12, 0]} scale={[0.3, 0.14, len / 2]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.7} side={2} />
    </mesh>
    {roof && <Box p={[0, 0.42, -len * 0.08]} s={[0.5, 0.06, len * 0.42]} c="#c9a46a" />}
    {Array.from({length: rowers}, (_, i) => (
      <group key={i} position={[0, 0.06, -len * 0.32 + (i * len * 0.64) / Math.max(1, rowers - 1)]} scale={0.3}>
        <Walker step={0} i={i + 1} still />
        <mesh position={[0.5, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 5 + i) * 0.3}>
          <boxGeometry args={[0.06, 1.4, 0.08]} />
          <meshStandardMaterial color="#c9a46a" />
        </mesh>
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ the cover: the gilt horseman over the plain
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.4) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    <group>
      <group position={[h.x, -(1 - h.k) * COVER_S * 2.4, h.z]} rotation-y={Math.PI} scale={COVER_S}>
        <GiltHorseman step={h.step} rear={h.rear} sword={h.sword} />
      </group>
      {/* dust kicked up behind the hooves while it gallops, and a burst where it plants to rear */}
      {Array.from({length: 8}, (_, i) => {
        const u = ((t * 1.3 + i * 0.13) % 1) * (t < 2.4 ? 1 : 0);
        return (
          <group key={i} position={[h.x + COVER_S * (0.4 + (i % 4) * 0.25), 0, h.z + (i % 3 - 1) * COVER_S * 0.25]}>
            <Dust u={u} r={0.12 * COVER_S} />
          </group>
        );
      })}
      <group position={[h.x + COVER_S * 0.5, 0, h.z]}>
        <Dust u={(t - 2.2) / 1.4} r={0.3 * COVER_S} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ the duel (ราว 1800)
const CHOT = {cloth: '#2f4a7a', trim: '#c9a54a', rider: '#3a5a8a'};
const Duel: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => {
  const d = duelAt(t);
  if (d.k < -0.12 || d.k > 1.12) return null;
  const S = DUEL_S;
  const gait = t * (d.charging ? 1.5 : 0.7);
  const stride = d.charging ? 1 : d.k > 0.62 ? 0.9 : 0.25;
  const fade = smooth((d.k + 0.12) / 0.1) * (1 - smooth((d.k - 1.02) / 0.1));
  const z = DUEL_AT[1];
  return (
    <group scale={[1, fade, 1]}>
      <mesh position={[DUEL_AT[0], 0.03, z]} rotation-x={-Math.PI / 2} scale={[12, 6.5, 1]} receiveShadow>
        <circleGeometry args={[1, 40]} />
        <meshStandardMaterial color="#b9a06a" roughness={1} />
      </mesh>
      <group position={[d.siam, 0, z]} rotation-y={-Math.PI / 2} scale={S}>
        <WarElephant walk={gait} stride={stride} t={t} side={SIDES.siam} swing={d.swing} trunk={-0.7} />
      </group>
      <group position={[d.chot, 0, z]} rotation-y={Math.PI / 2 + d.turn} scale={S}>
        <WarElephant walk={gait + 0.5} stride={stride} t={t + 0.7} side={CHOT} swing={d.swing * 0.8} trunk={-0.5} />
      </group>
      <Army f={{at: [DUEL_AT[0] + 6.2, z - 0.4], face: [DUEL_AT[0], z]}} color="#9d2a22" terrainH={terrainH} />
      <Army f={{at: [DUEL_AT[0] - 6.2 - smooth((d.k - 0.65) / 0.3) * 3, z + 0.4], face: [DUEL_AT[0], z]}} color="#2f4a7a" terrainH={terrainH} />
      {Array.from({length: 8}, (_, i) => {
        const u = ((t + i * 0.16) % 1.2) / 1.2;
        const x = i % 2 ? d.siam + 1.4 * S : d.chot - 1.4 * S;
        return (
          <group key={i} position={[x, 0, z + (i % 3 - 1) * 0.6]}>
            <Dust u={d.charging ? u : 0} r={0.5 * S} />
          </group>
        );
      })}
      <group position={[(d.siam + d.chot) / 2, 3.4 * S, z]}>
        <Flash u={(t - d.impact + 0.05) / 0.85} r={0.9 * S} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ the march (ราว 2308)
const March: React.FC<{t: number}> = ({t}) => {
  const lead = leaderAt(t);
  if (!lead) return null;
  return (
    <group>
      <group position={[lead.x, 0, lead.z]} rotation-y={lead.rot - Math.PI / 2} scale={0.62}>
        <GiltHorseman step={Math.sin(t * 6)} rear={0} sword={0.15} />
      </group>
      {Array.from({length: MARCHERS}, (_, i) => {
        const p = marcherAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
            <Walker step={t * 1.6 + i * 0.27} i={i} spear />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the move to บ้านระแหง
const Move: React.FC<{t: number}> = ({t}) => {
  const k = beatK('raheng', t);
  if (k < -0.1 || k > 1.1) return null;
  return (
    <group>
      {Array.from({length: MOVE_BOATS}, (_, i) => {
        const p = moveBoatAt(i, t);
        return p ? (
          <group key={i} position={[p.x + (i % 2 ? 0.45 : -0.45), 0.05, p.z]} rotation-y={p.rot}>
            <Boat len={2.2} c={i % 2 ? '#6b4325' : '#7d5530'} t={t} rowers={p.landed ? 0 : 3} roof />
          </group>
        ) : null;
      })}
      {Array.from({length: SETTLERS}, (_, i) => {
        const p = settlerAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
            <Walker step={t * 1.4 + i * 0.3} i={i} load={i % 3 === 0} still={!p.moving} />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ teak: the rafts, the log yard, Trok Ban Chin
const Raft: React.FC<{t: number; i: number}> = ({t, i}) => (
  <group>
    {Array.from({length: 6}, (_, j) => (
      <mesh key={j} position={[(j - 2.5) * 0.16, 0.12, 0]} rotation-x={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 2.6, 6]} />
        <meshStandardMaterial color={j % 2 ? '#8a5a32' : '#7a4c2a'} roughness={0.9} />
      </mesh>
    ))}
    <Box p={[0, 0.36, -0.7]} s={[0.5, 0.32, 0.5]} c="#c9a46a" />
    <group position={[0, 0.2, -0.7]}>
      <HipRoof w={0.62} l={0.62} h={0.25} y={0.34} color="#a88a52" />
    </group>
    <group position={[0.18, 0.2, 0.9]} scale={0.4}>
      <Walker step={0} i={i + 2} still />
      <mesh position={[0.4, 1.0, 0]} rotation-z={0.35 + Math.sin(t * 2 + i) * 0.15}>
        <cylinderGeometry args={[0.03, 0.03, 3.4, 5]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
    </group>
  </group>
);
const Teak: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = teakK(Y);
  return (
    <group>
      {Array.from({length: RAFTS}, (_, i) => {
        const p = raftAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
            <Raft t={t} i={i} />
          </group>
        ) : null;
      })}
      {k > 0.02 && (
        <group>
          {/* the landing's log yard: stacked teak on the bank east of the landing */}
          <group position={[YARD[0], 0, YARD[1]]} scale={[1, k, 1]}>
            {Array.from({length: 9}, (_, j) => {
              const row = j < 4 ? 0 : j < 7 ? 1 : 2;
              const col = j < 4 ? j : j < 7 ? j - 4 : j - 7;
              return (
                <mesh key={j} position={[0, 0.1 + row * 0.17, (col - (row === 0 ? 1.5 : row === 1 ? 1 : 0.5)) * 0.19]} rotation-z={Math.PI / 2} castShadow>
                  <cylinderGeometry args={[0.09, 0.09, 1.6, 6]} />
                  <meshStandardMaterial color="#8a5a32" roughness={0.9} />
                </mesh>
              );
            })}
          </group>
          <Box p={[LANDING[0] - 0.1, 0.1, LANDING[1]]} s={[1.0, 0.08, 0.7]} c="#7a5a3a" />
          {Y < 1945 &&
            Array.from({length: LOG_ELEPHANTS}, (_, i) => {
              const p = logElephantAt(i, t);
              return (
                <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.36 * k}>
                  <Elephant step={Math.sin(t * 4 + i)} color="#6f6a66" />
                  {p.push && (
                    <mesh position={[0, 0.35, 2.3]} rotation-z={Math.PI / 2} rotation-y={Math.PI / 2}>
                      <cylinderGeometry args={[0.22, 0.22, 3.2, 6]} />
                      <meshStandardMaterial color="#8a5a32" roughness={0.9} />
                    </mesh>
                  )}
                </group>
              );
            })}
        </group>
      )}
      {/* Trok Ban Chin: two rows of two-storey teak shophouses facing the lane */}
      {BAN_CHIN_HOUSES.map(([x, z], j) => {
        const hk = banChinK(j, Y);
        if (hk < 0.02) return null;
        const side = j < 4 ? -1 : 1;
        return (
          <group key={j} position={[x, 0, z]} scale={[1, hk, 1]}>
            <Box p={[side * 0.05, 0.38, 0]} s={[0.7, 0.76, 0.74]} c={j % 3 ? '#7a4c2a' : '#6b4325'} />
            <Box p={[-side * 0.33, 0.3, 0]} s={[0.06, 0.12, 0.74]} c="#3f2a18" />
            <HipRoof w={0.82} l={0.8} h={0.3} y={0.76} color={j % 2 ? '#8e4a32' : '#7a3e2a'} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the Bhumibol dam: the arch, the reservoir, the line
const SEG = 12;
const U: P = (() => {
  const dx = CREST[1][0] - CREST[0][0];
  const dz = CREST[1][1] - CREST[0][1];
  const n = Math.hypot(dx, dz);
  return [dz / n, -dx / n] as P;
})();
/** a point on the arch: u 0..1 from the south-west abutment to the north-east one, bowed 1.4 upstream */
const archAt = (u: number): P => {
  const bow = Math.sin(u * Math.PI) * 1.4;
  return [CREST[0][0] + (CREST[1][0] - CREST[0][0]) * u + U[0] * bow, CREST[0][1] + (CREST[1][1] - CREST[0][1]) * u + U[1] * bow];
};
const RES_TOP = 1.7;
const Dam: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const ck = crestK(Y);
  const fk = fillK(Y);
  const crane = craneK(Y);
  const sp = spillK(t, Y);
  const pk = powerK(t, Y);
  return (
    <group>
      {fk > 0.01 && <FlatWater shape={RES_SHAPE} top={0.05 + (RES_TOP - 0.05) * fk} depth={3.2} color="#3a7fae" />}
      {/* the wall, poured in monolith blocks that rise unevenly to the crest */}
      {ck > 0.01 &&
        Array.from({length: SEG}, (_, i) => {
          const a = archAt(i / SEG);
          const b = archAt((i + 1) / SEG);
          const mid = (i + 0.5) / SEG;
          // the middle blocks (in the riverbed) start first; the abutments sit on the hill flanks
          const hk = clamp01(ck * 1.35 - Math.abs(mid - 0.5) * 0.5 - hash(i) * 0.15);
          if (hk < 0.02) return null;
          const len = Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.04;
          const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
          const H = DAM_H * hk;
          return (
            <group key={i} position={[(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2]} rotation-y={ang}>
              {/* the downstream face batters out at the foot */}
              <mesh position={[0, H / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.7, H, len]} />
                <meshStandardMaterial color="#d9d6cf" roughness={0.8} />
              </mesh>
              <mesh position={[-0.55, H * 0.22, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.6, H * 0.44, len]} />
                <meshStandardMaterial color="#cbc7be" roughness={0.85} />
              </mesh>
              {hk > 0.98 && <Box p={[0, H + 0.05, 0]} s={[0.8, 0.1, len]} c="#a9a59c" />}
            </group>
          );
        })}
      {/* the crane over the riverbed blocks while it builds */}
      {crane > 0.02 && (
        <group position={[archAt(0.5)[0] - U[0] * 1.6, 0, archAt(0.5)[1] - U[1] * 1.6]} scale={[1, crane, 1]}>
          <Box p={[0, 3.6, 0]} s={[0.22, 7.2, 0.22]} c="#e0a52a" />
          <group position={[0, 7.2, 0]} rotation-y={t * 0.6}>
            <Box p={[1.6, 0, 0]} s={[4.6, 0.16, 0.16]} c="#e0a52a" />
            <Box p={[-0.9, -0.1, 0]} s={[0.6, 0.4, 0.4]} c="#6f6a60" />
            <Box p={[2.6, -1.4 - Math.sin(t * 1.4) * 0.6, 0]} s={[0.04, 2.6, 0.04]} c="#2b2b2b" />
            <Box p={[2.6, -2.8 - Math.sin(t * 1.4) * 0.6, 0]} s={[0.4, 0.3, 0.4]} c="#8a8478" />
          </group>
        </group>
      )}
      {/* the spillway: white water down the face into the riverbed */}
      {sp > 0.02 &&
        Array.from({length: 14}, (_, i) => {
          const u = (t * 0.9 + i / 14) % 1;
          const a = archAt(0.42 + (i % 4) * 0.05);
          const x = a[0] - U[0] * (0.6 + u * 3.2);
          const z = a[1] - U[1] * (0.6 + u * 3.2);
          return (
            <mesh key={i} position={[x, DAM_H * (1 - u) * 0.9 + 0.2, z]} scale={0.35 + u * 0.7}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshBasicMaterial color="#f4f8fb" toneMapped={false} transparent opacity={sp * 0.6 * (1 - u * 0.7)} depthWrite={false} />
            </mesh>
          );
        })}
      {/* the opening: flags along the crest */}
      {Y > 1963.9 && Y < 1966 &&
        Array.from({length: 11}, (_, i) => {
          const a = archAt((i + 0.5) / 11);
          return <Box key={i} p={[a[0], DAM_H + 0.45, a[1]]} s={[0.12, 0.5, 0.36]} c={['#b0261c', '#f2f2f2', '#2a3f8a'][i % 3]} />;
        })}
      {/* the crest lights at night */}
      {ck > 0.98 && night > 0.1 &&
        Array.from({length: 9}, (_, i) => {
          const a = archAt((i + 0.5) / 9);
          return (
            <mesh key={i} position={[a[0], DAM_H + 0.3, a[1]]}>
              <sphereGeometry args={[0.12, 8, 6]} />
              <meshBasicMaterial color="#ffe2a0" toneMapped={false} transparent opacity={night} />
            </mesh>
          );
        })}
      {/* the power line from the switchyard down the valley to the town */}
      {pk > 0.02 &&
        POWER.map(([x, z], i) => {
          const tk = clamp01(pk * POWER.length - i);
          if (tk < 0.02) return null;
          const next = POWER[i + 1];
          const nk = next ? clamp01(pk * POWER.length - i - 1) : 0;
          return (
            <group key={i}>
              <group position={[x, 0, z]} scale={[1, tk, 1]}>
                <mesh position={[0, 1.2, 0]} castShadow>
                  <cylinderGeometry args={[0.05, 0.22, 2.4, 4]} />
                  <meshStandardMaterial color="#8d939a" roughness={0.6} metalness={0.4} />
                </mesh>
                <Box p={[0, 2.3, 0]} s={[1.0, 0.06, 0.08]} c="#8d939a" />
              </group>
              {next && nk > 0.98 && (
                <mesh
                  position={[(x + next[0]) / 2, 2.25, (z + next[1]) / 2]}
                  rotation-y={Math.atan2(next[0] - x, next[1] - z)}
                  rotation-order="YXZ"
                  rotation-x={Math.PI / 2}
                >
                  <cylinderGeometry args={[0.025, 0.025, Math.hypot(next[0] - x, next[1] - z), 4]} />
                  <meshStandardMaterial color="#3b3f44" />
                </mesh>
              )}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the krathong: the footbridge, the lamps, the shrine
const Footbridge: React.FC<{Y: number; night: number}> = ({Y, night}) => {
  const k = footbridgeK(Y);
  if (k < 0.02) return null;
  const [a, b] = SUSPENSION;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
  return (
    <group position={[(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2]} rotation-y={ang} scale={[1, k, 1]}>
      <Box p={[0, 0.7, 0]} s={[0.32, 0.08, len + 0.4]} c="#c9c4ba" />
      {[-1, 1].map((e) => (
        <group key={e} position={[0, 0, e * (len / 2 - 0.1)]}>
          {[-1, 1].map((s) => (
            <Box key={s} p={[s * 0.2, 1.2, 0]} s={[0.1, 2.4, 0.1]} c="#e8e2d6" />
          ))}
          <Box p={[0, 2.35, 0]} s={[0.5, 0.12, 0.12]} c="#c0392b" />
        </group>
      ))}
      {/* the two main cables, sagging to the deck at mid-span */}
      {[-1, 1].map((s) =>
        Array.from({length: 10}, (_, i) => {
          const u0 = i / 10;
          const u1 = (i + 1) / 10;
          const zA = (u0 - 0.5) * (len - 0.2);
          const zB = (u1 - 0.5) * (len - 0.2);
          const yA = 0.85 + 1.5 * (2 * u0 - 1) ** 2;
          const yB = 0.85 + 1.5 * (2 * u1 - 1) ** 2;
          return (
            <mesh key={`${s}${i}`} position={[s * 0.2, (yA + yB) / 2, (zA + zB) / 2]} rotation-x={Math.atan2(zB - zA, yB - yA)}>
              <cylinderGeometry args={[0.02, 0.02, Math.hypot(zB - zA, yB - yA), 4]} />
              <meshStandardMaterial color="#4a4a4a" />
            </mesh>
          );
        }),
      )}
      {night > 0.1 &&
        Array.from({length: 8}, (_, i) => (
          <mesh key={i} position={[0.2 * (i % 2 ? 1 : -1), 0.95, (i / 7 - 0.5) * len]}>
            <sphereGeometry args={[0.07, 6, 5]} />
            <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={night} />
          </mesh>
        ))}
    </group>
  );
};
const Krathong: React.FC<{t: number; Y: number; night: number}> = ({t, Y}) => {
  const k = lampsK(t);
  if (k < 0.02 || Y < 1964.5) return null;
  return (
    <group>
      {Array.from({length: LAMPS}, (_, i) => {
        const p = lampAt(i, t);
        const o = k * p.fade;
        if (o < 0.02) return null;
        const flick = 0.85 + 0.15 * Math.sin(t * 11 + i * 1.7);
        return (
          <group key={i} position={[p.x, 0.12, p.z]}>
            <mesh scale={[0.16, 0.06, 0.16]}>
              <sphereGeometry args={[1, 8, 4, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
              <meshStandardMaterial color="#6b4a2a" roughness={0.9} side={2} />
            </mesh>
            <mesh position={[0, 0.12, 0]} scale={0.1 * flick}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshBasicMaterial color="#ffd36a" toneMapped={false} transparent opacity={o} />
            </mesh>
            <mesh position={[0, 0.12, 0]} scale={0.26 * flick}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshBasicMaterial color="#ff9a3a" toneMapped={false} transparent opacity={o * 0.35} depthWrite={false} />
            </mesh>
          </group>
        );
      })}
      {Array.from({length: FEST_CROWD}, (_, i) => {
        const [x, z] = festCrowdAt(i, t);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={-Math.PI / 2 - 0.4} scale={k * 0.4}>
            <Walker step={0} i={i} still />
          </group>
        );
      })}
    </group>
  );
};
const Shrine: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const k = callbackK(t, Y);
  if (k < 0.02) return null;
  return (
    <group position={[SHRINE[0], 0, SHRINE[1]]} rotation-y={Math.PI} scale={[1, k, 1]}>
      <ShrineStatue H={2.6} glow={night * 0.9} />
    </group>
  );
};
void GILT;

export const TakLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <FlatWater shape={NONG_SHAPE} top={0.1} depth={1.4} />
    <Hero t={t} />
    {t > 2.4 && t < 9.6 && <Duel t={t} terrainH={terrainH} />}
    {t > 8.2 && t < 15.4 && <March t={t} />}
    {t > 13.8 && t < 21.4 && <Move t={t} />}
    <Teak t={t} Y={Y} />
    <Shrine t={t} Y={Y} night={night} />
    <Dam t={t} Y={Y} night={night} />
    <Footbridge Y={Y} night={night} />
    <Krathong t={t} Y={Y} night={night} />
    {/* the cover's ground: a red-earth field under the horseman */}
    {t < 4.6 && (
      <mesh position={[17.5, 0.02, -11.5]} rotation-x={-Math.PI / 2} scale={[14, 7.5, 1]} receiveShadow>
        <circleGeometry args={[1, 40]} />
        <meshStandardMaterial color="#b89a62" roughness={1} transparent opacity={1 - smooth((t - 3.4) / 1.0)} depthWrite={false} />
      </mesh>
    )}
  </group>
);
