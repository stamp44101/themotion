import React from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Walker} from '../nan/figures';
import {GiltHorseman} from '../tak/hero';
import {
  BUFFALO, CADETS, CALLBACK_S, COVER_S, CRMA_BLOCKS, DIGGERS, FAMILIES, HUTS, MARCHERS, RAFTS, ROLLERS, buffaloAt, cadetAt,
  callbackPose, clamp01, crmaK, diggerAt, familyAt, fillK, flagsK, heroPose, hutK, leaderAt, marcherAt, moatDone, ovalAt,
  raftAt, rollerU, smooth, spillK, wallK, workK,
} from './actors';
import {CREST, CRMA, DAM_H, DL_RX, DL_RZ, DONG_LAKHON, KHAO_CHANGOK, RESERVOIR} from './places';

type P = [number, number];
const WATER = '#4a86a8';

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
/** flat water, matte (roughness ≥ 0.5: no sun glint blooming to white) */
const FlatWater: React.FC<{shape: THREE.Shape; top: number; depth: number; color?: string}> = ({shape, top, depth, color = WATER}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
  </mesh>
);
const RES_SHAPE = shapeOf(RESERVOIR);

// ------------------------------------------------------------------ a wild elephant of Khao Yai, facing +z, ~2.3 tall
const ELE = '#7a756f';
const WildElephant: React.FC<{step: number; trunk: number; color?: string}> = ({step, trunk, color = ELE}) => {
  const m = <meshStandardMaterial color={color} flatShading roughness={0.95} />;
  return (
    <group>
      <mesh position={[0, 1.4, 0]} scale={[0.8, 0.78, 1.3]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        {m}
      </mesh>
      <mesh position={[0, 1.72, 1.3]} scale={[0.58, 0.6, 0.52]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        {m}
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.55, 1.75, 1.15]} rotation-y={s * 0.5} scale={[0.08, 0.62, 0.5]} castShadow>
          <sphereGeometry args={[1, 8, 6]} />
          {m}
        </mesh>
      ))}
      {/* the trunk: two segments that curl up and forward as it lifts */}
      <group position={[0, 1.45, 1.75]} rotation-x={0.2 - trunk * 1.9}>
        <mesh position={[0, -0.35, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.2, 0.7, 7]} />
          {m}
        </mesh>
        <group position={[0, -0.68, 0]} rotation-x={-trunk * 0.9}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.14, 0.6, 7]} />
            {m}
          </mesh>
        </group>
      </group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.24, 1.25, 1.85]} rotation-x={1.2} castShadow>
          <coneGeometry args={[0.06, 0.55, 6]} />
          <meshStandardMaterial color="#efe8d6" roughness={0.6} />
        </mesh>
      ))}
      {[
        [0.44, 0.75],
        [-0.44, 0.75],
        [0.44, -0.75],
        [-0.44, -0.75],
      ].map(([lx, lz], j) => (
        <group key={j} position={[lx, 0.95, lz]} rotation-x={Math.sin(step * Math.PI * 2 + (j % 3 === 0 ? 0 : Math.PI)) * 0.32}>
          <mesh position={[0, -0.47, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.2, 0.95, 7]} />
            {m}
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.4, -1.32]} rotation-x={-0.4}>
        <cylinderGeometry args={[0.03, 0.05, 0.7, 5]} />
        {m}
      </mesh>
    </group>
  );
};

// ------------------------------------------------------------------ the cover: the giant elephant over the plain
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.2) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    <group position={[h.x, -(1 - h.k) * COVER_S * 2.6, h.z]} rotation-y={h.rot} scale={COVER_S}>
      <WildElephant step={h.step} trunk={h.trunk} />
    </group>
  );
};

// ------------------------------------------------------------------ Mueang Boran Dong Lakhon: the oval moat and rampart
const RING = 48;
const DongLakhon: React.FC<{t: number}> = ({t}) => {
  const dug = moatDone(t);
  if (dug < 0.01) return null;
  const n = Math.max(1, Math.round(RING * dug));
  return (
    <group>
      {Array.from({length: n}, (_, i) => {
        const a0 = Math.PI * 0.5 + (i / RING) * Math.PI * 2;
        const a1 = Math.PI * 0.5 + ((i + 1) / RING) * Math.PI * 2;
        const [ax, az] = ovalAt(a0, 1);
        const [bx, bz] = ovalAt(a1, 1);
        const [cx, cz] = ovalAt((a0 + a1) / 2, 0.86);
        const [ox, oz] = ovalAt((a0 + a1) / 2, 1.13);
        const len = Math.hypot(bx - ax, bz - az) + 0.05;
        const ang = Math.atan2(bx - ax, bz - az);
        // the last dug pieces rise over ~0.4 s, not in one frame
        const grow = clamp01((dug * RING - i) / 1.5);
        // four gates: gaps at the cardinal points
        const gate = [0, 12, 24, 36].includes(i);
        if (grow < 0.02) return null;
        return (
          <group key={i}>
            <mesh position={[(ax + bx) / 2, 0.05, (az + bz) / 2]} rotation-y={ang} scale={[grow, 1, 1]} receiveShadow>
              <boxGeometry args={[0.55, 0.06, len]} />
              <meshStandardMaterial color={grow > 0.6 ? WATER : '#8a6a42'} roughness={0.7} />
            </mesh>
            {!gate && (
              <mesh position={[cx, 0.22 * grow, cz]} rotation-y={ang} castShadow receiveShadow>
                <boxGeometry args={[0.5, 0.44 * grow + 0.01, len]} />
                <meshStandardMaterial color="#9a8458" roughness={1} />
              </mesh>
            )}
            {!gate && (
              <mesh position={[ox, 0.08 * grow, oz]} rotation-y={ang} castShadow receiveShadow>
                <boxGeometry args={[0.3, 0.16 * grow + 0.01, len]} />
                <meshStandardMaterial color="#a08a5c" roughness={1} />
              </mesh>
            )}
          </group>
        );
      })}
      {/* the town inside: a laterite mound and a few thatched halls */}
      <mesh position={[DONG_LAKHON[0], 0.04, DONG_LAKHON[1]]} rotation-x={-Math.PI / 2} scale={[DL_RX * 0.8, DL_RZ * 0.8, 1]} receiveShadow>
        <circleGeometry args={[1, 32]} />
        <meshStandardMaterial color="#a99a62" roughness={1} />
      </mesh>
      {[[-1.2, -0.6], [0.8, -0.9], [0.2, 0.9], [-0.6, 0.4]].map(([x, z], j) => {
        const k = clamp01(dug * 1.6 - 0.4 - j * 0.12);
        return k > 0.02 ? (
          <group key={j} position={[DONG_LAKHON[0] + x, 0, DONG_LAKHON[1] + z]} scale={[1, k, 1]}>
            <Box p={[0, 0.2, 0]} s={[0.7, 0.4, 0.5]} c="#b59a6a" />
            <HipRoof w={0.9} l={0.7} h={0.35} y={0.4} color="#9b8350" />
          </group>
        ) : null;
      })}
      {/* the brick mound of a stupa base in the middle */}
      <mesh position={[DONG_LAKHON[0] + 0.3, 0.22, DONG_LAKHON[1] - 0.1]} castShadow>
        <cylinderGeometry args={[0.35, 0.5, 0.44 * dug, 8]} />
        <meshStandardMaterial color="#a0553a" roughness={0.95} />
      </mesh>
    </group>
  );
};
const Diggers: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: DIGGERS}, (_, i) => {
      const p = diggerAt(i, t);
      return p ? (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.34}>
          <Walker step={p.step} i={i} load={i % 2 === 0} />
        </group>
      ) : null;
    })}
  </group>
);

// ------------------------------------------------------------------ the name legend: families, buffalo and huts

/** a dark water buffalo (ควาย): low heavy body, swept-back horns, no hump; faces +z */
const Buffalo: React.FC<{walk: number; moving: boolean}> = ({walk, moving}) => {
  const C = '#4a4643';
  const L = '#3a3633';
  const legs: [number, number, number][] = [
    [-0.34, 0.7, 0],
    [0.34, 0.7, 0.5],
    [-0.34, -0.7, 0.5],
    [0.34, -0.7, 0],
  ];
  return (
    <group>
      {legs.map(([x, z, ph], j) => (
        <group key={j} position={[x, 0.85, z]} rotation-x={moving ? Math.sin((walk + ph) * Math.PI * 2) * 0.4 : 0}>
          <mesh position={[0, -0.42, 0]} castShadow>
            <cylinderGeometry args={[0.13, 0.1, 0.85, 6]} />
            <meshStandardMaterial color={L} roughness={0.9} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.15, 0]} scale={[0.62, 0.55, 1.15]} castShadow>
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial color={C} roughness={0.9} />
      </mesh>
      <group position={[0, 1.25, 1.2]} rotation-x={0.25}>
        <mesh position={[0, 0, 0.25]} scale={[0.28, 0.28, 0.45]} castShadow>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color={C} roughness={0.9} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.42, 0.22, 0.05]} rotation-z={-s * 1.25} rotation-x={-0.5} castShadow>
            <coneGeometry args={[0.08, 0.75, 6]} />
            <meshStandardMaterial color="#8a8070" roughness={0.7} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 1.0, -1.12]} rotation-x={0.25 + (moving ? Math.sin(walk * 6) * 0.15 : 0)}>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 5]} />
        <meshStandardMaterial color={L} />
      </mesh>
    </group>
  );
};

const Nayok: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: FAMILIES}, (_, i) => {
      const p = familyAt(i, t);
      return p ? (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.36}>
          <Walker step={p.step} i={i} load={i % 3 === 0} still={!p.moving} />
        </group>
      ) : null;
    })}
    {Array.from({length: BUFFALO}, (_, i) => {
      const p = buffaloAt(i, t);
      return p ? (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3}>
          <Buffalo walk={t * 1.4 + i} moving={p.moving} />
        </group>
      ) : null;
    })}
  </group>
);
const Huts: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y > 1900) return null;
  return (
    <group>
      {HUTS.map(([x, z], j) => {
        const k = hutK(j, t) * (1 - smooth((Y - 1860) / 30));
        return k > 0.02 ? (
          <group key={j} position={[x, 0, z]} scale={[1, k, 1]}>
            {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.3, 0.2, sz * 0.25]} s={[0.05, 0.4, 0.05]} c="#6b4a2a" />))}
            <Box p={[0, 0.42, 0]} s={[0.7, 0.32, 0.6]} c="#b59a6a" />
            <HipRoof w={0.95} l={0.8} h={0.4} y={0.58} color="#a88a52" />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ Phraya Tak's column (ราว 2309/2310)
const Taksin: React.FC<{t: number}> = ({t}) => {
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
            <Walker step={t * 1.6 + i * 0.27} i={i} spear={i % 3 !== 1} load={i % 3 === 1} />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the academy at Khao Cha-ngok, the cadets
const Academy: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  if (Y < 1980.5) return null;
  const fk = flagsK(t, Y);
  return (
    <group>
      {/* the parade ground */}
      {crmaK(0, t, Y) > 0.02 && (
        <mesh position={[CRMA[0], 0.04, CRMA[1] + 0.6]} rotation-x={-Math.PI / 2} scale={[1, 1, 1]} receiveShadow>
          <planeGeometry args={[6.4 * crmaK(0, t, Y), 4.0 * crmaK(0, t, Y)]} />
          <meshStandardMaterial color="#7fa35a" roughness={1} />
        </mesh>
      )}
      {CRMA_BLOCKS.map((b, j) => {
        const k = crmaK(j, t, Y);
        if (k < 0.02) return null;
        return (
          <group key={j} position={[b.x, 0, b.z]} scale={[1, k, 1]}>
            <Box p={[0, b.h / 2, 0]} s={[b.w, b.h, b.l]} c={b.main ? '#efe6cf' : '#e6dcc4'} />
            <HipRoof w={b.w + 0.2} l={b.l + 0.2} h={b.main ? 0.7 : 0.4} y={b.h} color={b.main ? '#b0412c' : '#9c4a34'} />
            {b.main && (
              <group position={[0, b.h + 0.6, 0]}>
                <HipRoof w={1.4} l={0.9} h={0.7} y={0} color="#c9a24a" />
              </group>
            )}
            {night > 0.15 && (
              <mesh position={[0, b.h * 0.5, b.l / 2 + 0.01]}>
                <planeGeometry args={[b.w * 0.8, b.h * 0.3]} />
                <meshBasicMaterial color="#ffd894" toneMapped={false} transparent opacity={night * 0.8} />
              </mesh>
            )}
          </group>
        );
      })}
      {/* the opening: flags round the parade ground */}
      {fk > 0.02 &&
        Array.from({length: 10}, (_, i) => {
          const x = CRMA[0] - 3 + (i % 5) * 1.5;
          const z = CRMA[1] + (i < 5 ? -1.2 : 2.6);
          return (
            <group key={i} position={[x, 0, z]} scale={[1, fk, 1]}>
              <Box p={[0, 0.6, 0]} s={[0.04, 1.2, 0.04]} c="#dcdcdc" />
              <Box p={[0.16, 1.05, 0]} s={[0.3, 0.2, 0.02]} c={['#b0261c', '#f2f2f2', '#2a3f8a'][i % 3]} r={Math.sin(t * 3 + i) * 0.2} />
            </group>
          );
        })}
    </group>
  );
};
const Cadets: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: CADETS}, (_, i) => {
      const p = cadetAt(i, t);
      return p ? (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.38}>
          <Walker step={p.step / (Math.PI * 2)} i={i % 2 ? 0 : 4} spear={i === 0} />
        </group>
      ) : null;
    })}
  </group>
);
/** Khao Cha-ngok: a small forested hill behind the academy (the engine's peaks would raise its parade ground) */
const ChaNgok: React.FC = () => (
  <mesh position={[KHAO_CHANGOK[0], 0, KHAO_CHANGOK[1]]} scale={[3.6, 2.6, 2.8]} castShadow receiveShadow>
    <sphereGeometry args={[1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
    <meshStandardMaterial color="#4f7a3a" flatShading roughness={1} />
  </mesh>
);

// ------------------------------------------------------------------ เขื่อนขุนด่านปราการชล: the long RCC wall
const LIFTS = 14;
const SEGS = 16;
const RES_TOP = 1.6;
const Dam: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const wk = wallK(Y);
  const fk = fillK(Y);
  const work = workK(Y);
  const sp = spillK(Y);
  const [a, b] = CREST;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const mid: P = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (wk < 0.01) return null;
  const H = DAM_H * wk;
  const lifts = Math.max(1, Math.ceil(LIFTS * wk));
  return (
    <group>
      {fk > 0.01 && <FlatWater shape={RES_SHAPE} top={0.05 + (RES_TOP - 0.05) * fk} depth={3.0} color="#3f7ea2" />}
      <group position={[mid[0], 0, mid[1]]} rotation-y={ang}>
        {/* the wall: horizontal lifts, each stepped back on the downstream face (local -x is downstream) */}
        {Array.from({length: lifts}, (_, i) => {
          const h0 = (i / LIFTS) * DAM_H;
          const top = Math.min(H, ((i + 1) / LIFTS) * DAM_H);
          if (top - h0 < 0.01) return null;
          const back = 1.9 * (1 - i / LIFTS) + 0.6;
          return (
            <mesh key={i} position={[-back / 2 + 0.3, (h0 + top) / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[back, top - h0, len]} />
              <meshStandardMaterial color={i % 2 ? '#d6d2c8' : '#cbc6bb'} roughness={0.85} />
            </mesh>
          );
        })}
        {wk > 0.98 && <Box p={[0.1, DAM_H + 0.06, 0]} s={[0.8, 0.12, len]} c="#a9a59c" />}
        {/* the spillway gates in the middle */}
        {wk > 0.98 &&
          Array.from({length: 5}, (_, i) => <Box key={i} p={[0.1, DAM_H + 0.4, (i - 2) * 0.9]} s={[0.5, 0.7, 0.12]} c="#8f8a80" />)}
        {/* the rollers working the fresh lift */}
        {work > 0.02 &&
          Array.from({length: ROLLERS}, (_, i) => (
            <group key={i} position={[-0.2, H + 0.12, (rollerU(i, t) - 0.5) * len]} scale={work}>
              <Box p={[0, 0.12, 0]} s={[0.45, 0.24, 0.7]} c={i % 2 ? '#e0a52a' : '#d38b22'} />
              <mesh position={[0, 0.06, 0.42]} rotation-z={Math.PI / 2}>
                <cylinderGeometry args={[0.14, 0.14, 0.45, 8]} />
                <meshStandardMaterial color="#5a5650" roughness={0.6} />
              </mesh>
            </group>
          ))}
        {/* the spillway: lit (not self-lit) sheets of white water down the stepped face, so night darkens them; foam at the toe */}
        {sp > 0.02 &&
          Array.from({length: 5}, (_, i) => (
            <mesh key={i} position={[-1.35, DAM_H * 0.5 + 0.05, (i - 2) * 0.9]} rotation-z={-Math.atan2(DAM_H, 2.5)}>
              <boxGeometry args={[Math.hypot(DAM_H, 2.5), 0.06, 0.55]} />
              <meshStandardMaterial color="#e6eef0" roughness={0.6} transparent opacity={sp * (0.55 + 0.15 * Math.sin(t * 9 + i))} depthWrite={false} />
            </mesh>
          ))}
        {sp > 0.02 && (
          <mesh position={[-2.9, 0.06, 0]} scale={[0.45, 0.04, 2.2]}>
            <sphereGeometry args={[1, 12, 6]} />
            <meshStandardMaterial color="#e6eef0" roughness={0.7} transparent opacity={sp * 0.4} depthWrite={false} />
          </mesh>
        )}
        {/* the crest lights at night */}
        {wk > 0.98 &&
          night > 0.1 &&
          Array.from({length: SEGS}, (_, i) => (
            <mesh key={i} position={[0.1, DAM_H + 0.32, ((i + 0.5) / SEGS - 0.5) * len]}>
              <sphereGeometry args={[0.11, 8, 6]} />
              <meshBasicMaterial color="#ffe2a0" toneMapped={false} transparent opacity={night} />
            </mesh>
          ))}
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ rafting below the dam
const Raft: React.FC<{t: number; i: number}> = ({t, i}) => (
  <group>
    <mesh position={[0, 0.12, 0]} scale={[0.42, 0.14, 0.95]} castShadow>
      <sphereGeometry args={[1, 12, 8]} />
      <meshStandardMaterial color={i % 2 ? '#e8742a' : '#e0b02a'} roughness={0.7} />
    </mesh>
    {Array.from({length: 6}, (_, j) => (
      <group key={j} position={[(j % 2 ? 0.2 : -0.2), 0.12, -0.55 + Math.floor(j / 2) * 0.5]} scale={0.26}>
        <Walker step={0} i={j + i} still />
        <mesh position={[0, 1.78, 0]}>
          <sphereGeometry args={[0.17, 8, 6]} />
          <meshStandardMaterial color={j % 2 ? '#c0392b' : '#2a5aa8'} roughness={0.6} />
        </mesh>
        <mesh position={[(j % 2 ? 0.55 : -0.55), 0.9, 0]} rotation-x={Math.sin(t * 5 + j) * 0.6}>
          <boxGeometry args={[0.06, 1.6, 0.1]} />
          <meshStandardMaterial color="#3a3a3a" />
        </mesh>
      </group>
    ))}
  </group>
);
const Rafts: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: RAFTS}, (_, i) => {
      const p = raftAt(i, t);
      return p ? (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
          <Raft t={t} i={i} />
          {/* white water round the raft */}
          {[0, 1, 2].map((j) => (
            <mesh key={j} position={[Math.sin(t * 4 + j * 2 + i) * 0.35, 0.1, 0.6 - j * 0.6]} scale={[0.25, 0.05, 0.25]}>
              <sphereGeometry args={[1, 8, 4]} />
              <meshBasicMaterial color="#eef4f6" transparent opacity={0.6} depthWrite={false} />
            </mesh>
          ))}
        </group>
      ) : null;
    })}
  </group>
);

// ------------------------------------------------------------------ dusk: the elephant comes back to the shore
const Callback: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => {
  if (t < 45.8) return null;
  const p = callbackPose(t);
  if (p.k < 0.02) return null;
  return (
    <group position={[p.x, terrainH(p.x, p.z) - (1 - p.k) * CALLBACK_S * 2.6, p.z]} rotation-y={p.rot} scale={CALLBACK_S}>
      <WildElephant step={p.step} trunk={p.trunk} />
    </group>
  );
};

export const NakhonNayokLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <Hero t={t} />
    <DongLakhon t={t} />
    {t > 2.6 && t < 8.4 && <Diggers t={t} />}
    {t > 7.0 && t < 12.8 && <Nayok t={t} />}
    <Huts t={t} Y={Y} />
    {t > 11.4 && t < 18.6 && <Taksin t={t} />}
    <ChaNgok />
    <Academy t={t} Y={Y} night={night} />
    {t > 29.8 && t < 35.8 && <Cadets t={t} />}
    <Dam t={t} Y={Y} night={night} />
    {t > 40.6 && t < 47.2 && <Rafts t={t} />}
    <Callback t={t} terrainH={terrainH} />
  </group>
);
