import React from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {Walker} from '../nan/figures';
import {
  CALLBACK_AT, CALLBACK_L, CARRIERS, CUTTERS, EXODUS_BOATS, FEST_CROWD, FLOATS, PILGRIMS, RAFTS, RELIC_BOATS, RIVER_HOUSES,
  ROYAL_BOATS, VISITORS, WELCOME, brokenK, burmeseK, callbackK, callbackT, carrierAt, changRopK, chumChediK, cutterAt,
  exodusAt, festCrowdAt, festK, floatAt, fortK, heroK, kaeoK, parkK, pilgrimAt, pitK, raftAt, relicBoatAt, riverHouseK,
  royalAt, smooth, visitorAt, welcomeAt,
} from './actors';
import {ELE, LATERITE, LATERITE_DK, LateriteElephant, Puff, STUCCO, hash} from './hero';
import {
  ARANYIK, CARRY, CHUM_LANDING, PLANKS, COVER_AT, COVER_L, NAKHON_CHUM, PHOM_PHET, PITS, ROYAL_LANDING, WAT_AWAT_YAI, WAT_CHANG_ROP,
  WAT_PHRA_KAEO, WAT_PHRA_NON, WAT_PHRA_THAT, WAT_SI_IRIYABOT,
} from './places';

type P = [number, number];
const GOLD = '#e0ac2a';
const LAT_RUIN = '#8a5536';

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
const inPoly = (pts: P[], x: number, z: number) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};

// ------------------------------------------------------------------ the cover: the laterite elephant, then the callback
const Hero: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  return (
    <group position={[COVER_AT[0], -(1 - k) * COVER_L * 0.4, COVER_AT[1]]} rotation-y={Math.PI}>
      <LateriteElephant L={COVER_L} t={t} laid={ELE.laid(t)} alive={ELE.alive(t)} trunk={ELE.trunk(t)} step={ELE.step(t)} />
    </group>
  );
};
const Callback: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = callbackK(t, Y);
  if (k < 0.02) return null;
  const u = callbackT(t);
  // laid from a third, the blocks fly in over 2 s, then it closes into the stucco elephant and lifts its trunk
  const laid = 0.35 + 0.65 * smooth(u / 2.0);
  return (
    <group position={[CALLBACK_AT[0], 0, CALLBACK_AT[1]]} rotation-y={Math.PI} scale={[1, k, 1]}>
      <LateriteElephant L={CALLBACK_L} t={u} laid={u < 0 ? 0.35 : laid} alive={ELE.alive(u)} trunk={ELE.trunk(u)} step={ELE.step(u)} />
    </group>
  );
};

// ------------------------------------------------------------------ chedis and halls (landmark scale)
/** a Sukhothai bell chedi on a stepped square base; `broken` takes the spire off; `lat` = bare laterite instead of stucco */
const BellChedi: React.FC<{k: number; s: number; broken: number; lat?: boolean; lions?: boolean}> = ({k, s, broken, lat, lions}) =>
  k < 0.02 ? null : (
    <group scale={[s, s * k, s]}>
      {[0, 1, 2].map((i) => (
        <Box key={i} p={[0, 0.12 + i * 0.24, 0]} s={[1.6 - i * 0.3, 0.24, 1.6 - i * 0.3]} c={lat ? (i % 2 ? LATERITE : LATERITE_DK) : i % 2 ? '#e6dfcc' : '#d8cfb8'} />
      ))}
      {lions &&
        [0, 1, 2, 3].map((q) =>
          [-0.45, 0, 0.45].map((o) => {
            const a = (q * Math.PI) / 2;
            return (
              <mesh key={`${q}${o}`} position={[Math.cos(a) * 0.82 - Math.sin(a) * o, 0.2, Math.sin(a) * 0.82 + Math.cos(a) * o]} scale={[0.12, 0.2, 0.12]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="#cfc6ae" roughness={0.9} />
              </mesh>
            );
          }),
        )}
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.64, 0.2, 16]} />
        <meshStandardMaterial color={lat ? LATERITE : '#e6dfcc'} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.15, 0]} castShadow>
        <sphereGeometry args={[0.55, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshStandardMaterial color={lat ? '#9a5a36' : '#efe9da'} roughness={0.85} />
      </mesh>
      <Box p={[0, 1.62, 0]} s={[0.34, 0.16, 0.34]} c={lat ? LATERITE : '#e6dfcc'} />
      {broken < 0.98 && (
        <mesh position={[0, 2.15 - broken * 0.4, 0]} scale={[1, 1 - broken, 1]} castShadow>
          <coneGeometry args={[0.13, 0.95, 10]} />
          <meshStandardMaterial color={lat ? '#9a5a36' : '#efe9da'} roughness={0.8} />
        </mesh>
      )}
    </group>
  );
/** the Mon-Burmese chedi of 2414-2449 at Nakhon Chum: octagonal terraces, a tall bell, a gold umbrella spire */
const BurmeseChedi: React.FC<{k: number; s: number}> = ({k, s}) =>
  k < 0.02 ? null : (
    <group scale={[s, s * k, s]}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 0.11 + i * 0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.95 - i * 0.17, 1.0 - i * 0.17, 0.22, 8]} />
          <meshStandardMaterial color={i % 2 ? '#f2eee4' : '#e8e2d4'} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.5, 0.7, 16]} />
        <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.85, 0]} castShadow>
        <coneGeometry args={[0.18, 0.9, 12]} />
        <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 2.35, 0]}>
        <coneGeometry args={[0.12, 0.12, 10]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
const Viharn: React.FC<{k: number; w: number; l: number; h: number; ruin?: number}> = ({k, w, l, h, ruin = 0}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.08, 0]} s={[w * 1.2, 0.16, l * 1.1]} c={LATERITE_DK} />
      {/* laterite columns; the roof falls with the ruin */}
      {[-1, 1].map((sx) =>
        [-0.4, -0.13, 0.13, 0.4].map((oz) => <Box key={`${sx}${oz}`} p={[sx * w * 0.42, 0.16 + h / 2, oz * l]} s={[0.1, h, 0.1]} c={LATERITE} />),
      )}
      {ruin < 0.95 && <HipRoof w={w * 1.2} l={l * 1.12} h={h * 0.9 * (1 - ruin)} y={0.16 + h} color="#8a3b2a" />}
    </group>
  );
const Bodhi: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={k}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 1.0, 8]} />
        <meshStandardMaterial color="#6b4a2a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.2, 0]} scale={[0.9, 0.6, 0.9]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#3f7a2a" roughness={0.8} flatShading />
      </mesh>
    </group>
  );

// ------------------------------------------------------------------ boats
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
/** a gilded pavilion (busabok) on a boat: the relics, or the king */
const Pavilion: React.FC<{s?: number; red?: boolean}> = ({s = 1, red}) => (
  <group scale={s}>
    {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.2, 0.35, sz * 0.25]} s={[0.04, 0.7, 0.04]} c={red ? '#a3262a' : GOLD} />))}
    <Box p={[0, 0.14, 0]} s={[0.36, 0.1, 0.46]} c={GOLD} />
    <HipRoof w={0.55} l={0.7} h={0.3} y={0.7} color={red ? '#a33a26' : GOLD} />
    <mesh position={[0, 1.08, 0]}>
      <coneGeometry args={[0.05, 0.3, 6]} />
      <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.3} />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ the relic beat
const Relic: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const ck = chumChediK(t, Y);
  const bk = burmeseK(t, Y);
  return (
    <group>
      {t > 2.6 && t < 9.6 &&
        Array.from({length: RELIC_BOATS}, (_, i) => {
          const p = relicBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
              <Boat len={i === 0 ? 2.2 : 1.5} c={i === 0 ? '#a3262a' : '#6b4325'} t={t} rowers={i === 0 ? 0 : 4} beam={i === 0 ? 0.38 : 0.3} />
              {i === 0 && (
                <group position={[0, 0.22, 0]}>
                  <Pavilion s={0.95} />
                </group>
              )}
              {i === 1 && (
                <group position={[0, 0.22, 0.2]} scale={0.5}>
                  <Bodhi k={1} />
                </group>
              )}
            </group>
          ) : null;
        })}
      {t > 2.6 && t < 9.6 &&
        Array.from({length: PILGRIMS}, (_, i) => {
          const p = pilgrimAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
              <Walker step={t * 1.4 + i * 0.3} i={i} load={i % 4 === 1} />
            </group>
          ) : null;
        })}
      <Box p={[CHUM_LANDING[0], 0.08, CHUM_LANDING[1]]} s={[0.8, 0.06, 0.6]} c="#7a5a3a" />
      <group position={[NAKHON_CHUM[0], 0, NAKHON_CHUM[1]]}>
        {bk < 0.98 && <BellChedi k={ck * (1 - bk)} s={1.35} broken={Math.min(brokenK(Y), 1 - bk) * 0.9} />}
        <BurmeseChedi k={bk} s={1.45} />
        <group position={[1.9, 0, 0.9]}>
          <Bodhi k={ck} />
        </group>
        {bk > 0.05 && bk < 0.95 && (
          <group position={[0, 2.2, 0]}>
            <Puff u={(t * 1.5) % 1} seed={Math.floor(t * 1.5)} S={2.2} color="#f3e9cf" n={8} />
          </group>
        )}
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ the wall beat: pits, cutters, carriers, the fort, temples
const WallWork: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const pk = pitK(Y);
  const working = Y > 1357.5 && Y < 1545 && t > 8 && t < 15.6;
  return (
    <group>
      {pk > 0.02 &&
        PITS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} rotation-y={i * 0.5}>
            <Box p={[0, 0.03, 0]} s={[1.6 * pk, 0.06, 1.1 * pk]} c="#6e3a22" />
            {/* cut blocks stacked by the pit */}
            {Array.from({length: 6}, (_, j) => (
              <Box key={j} p={[0.95 + (j % 3) * 0.22, 0.1 + Math.floor(j / 3) * 0.16, -0.3 + (j % 2) * 0.24]} s={[0.2, 0.15, 0.2]} c={j % 2 ? LATERITE : LATERITE_DK} />
            ))}
          </group>
        ))}
      {working &&
        Array.from({length: CUTTERS}, (_, i) => {
          const [x, z] = cutterAt(i);
          const swing = Math.sin(t * 7 + i) * 0.6;
          return (
            <group key={i} position={[x, 0, z]} rotation-y={i * 1.7} scale={0.4}>
              <Walker step={0} i={i} still />
              <mesh position={[0.35, 1.3, 0.2]} rotation-x={swing} castShadow>
                <boxGeometry args={[0.08, 1.1, 0.08]} />
                <meshStandardMaterial color="#6b4a2a" />
              </mesh>
            </group>
          );
        })}
      {working &&
        Array.from({length: CARRIERS}, (_, i) => {
          const p = carrierAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
              <Walker step={t * 1.6 + i * 0.3} i={i} />
              {p.load && <Box p={[0, 1.95, 0]} s={[0.5, 0.36, 0.5]} c={LATERITE} />}
            </group>
          ) : null;
        })}
      {/* a plank bridge over the moat: the blocks go across it on carts and shoulders to the wall */}
      {pk > 0.02 && Y < 1600 && (() => {
        const [[ax, az], [bx, bz]] = PLANKS;
        return (
          <group position={[(ax + bx) / 2, 0.18, (az + bz) / 2]} rotation-y={Math.atan2(bx - ax, bz - az)}>
            <Box p={[0, 0, 0]} s={[0.6, 0.08, Math.hypot(bx - ax, bz - az)]} c="#8a6a44" />
            {[-0.27, 0.27].map((x) => (
              <Box key={x} p={[x, 0.12, 0]} s={[0.05, 0.16, Math.hypot(bx - ax, bz - az)]} c="#6a4a2a" />
            ))}
          </group>
        );
      })()}
      {working && (
        <group position={[CARRY[CARRY.length - 1][0], 0.2, CARRY[CARRY.length - 1][1]]}>
          <Puff u={(t * 1.6) % 1} seed={Math.floor(t * 1.6)} S={1.6} color="#d9a27a" n={8} />
        </group>
      )}
      {/* Phom Phet: a square laterite bastion on the north wall */}
      {fortK(Y) > 0.02 && (
        <group position={[PHOM_PHET[0], 0, PHOM_PHET[1]]} rotation-y={0.05} scale={[1, fortK(Y), 1]}>
          <Box p={[0, 0.7, 0]} s={[1.6, 1.4, 1.6]} c={LATERITE} />
          {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.65, 1.52, sz * 0.65]} s={[0.3, 0.26, 0.3]} c={LATERITE_DK} />))}
        </group>
      )}
    </group>
  );
};

/** the temples in the walls (Wat Phra Kaeo, Wat Phra That) and on the rise (Wat Chang Rop with its elephants, the others) */
const Temples: React.FC<{Y: number}> = ({Y}) => {
  const kk = kaeoK(Y);
  const br = brokenK(Y) * 0.85;
  const cr = changRopK(Y);
  const ruin = brokenK(Y);
  return (
    <group>
      <group position={[WAT_PHRA_KAEO[0], 0, WAT_PHRA_KAEO[1]]} rotation-y={0.2}>
        <BellChedi k={kk} s={1.25} broken={br} lions />
        <group position={[-2.0, 0, 0]} rotation-y={Math.PI / 2}>
          <Viharn k={kk} w={1.0} l={2.0} h={0.5} ruin={ruin} />
        </group>
        <group position={[1.6, 0, 0.8]}>
          <BellChedi k={kk} s={0.55} broken={br} />
        </group>
      </group>
      <group position={[WAT_PHRA_THAT[0], 0, WAT_PHRA_THAT[1]]}>
        <BellChedi k={kk} s={1.0} broken={br} />
        <group position={[-1.5, 0, 0]} rotation-y={Math.PI / 2}>
          <Viharn k={kk} w={0.8} l={1.4} h={0.45} ruin={ruin} />
        </group>
      </group>
      {/* Wat Chang Rop: a laterite bell chedi on a high square base, its walls ringed with elephant fronts */}
      {cr > 0.02 && (
        <group position={[WAT_CHANG_ROP[0], 0, WAT_CHANG_ROP[1]]} scale={[1, cr, 1]}>
          <Box p={[0, 0.4, 0]} s={[2.6, 0.8, 2.6]} c={LATERITE} />
          {[0, 1, 2, 3].map((q) =>
            Array.from({length: 7}, (_, j) => {
              const a = (q * Math.PI) / 2;
              const o = -1.08 + j * 0.36;
              return (
                <group key={`${q}${j}`} position={[Math.cos(a) * 1.36 - Math.sin(a) * o, 0.3, Math.sin(a) * 1.36 + Math.cos(a) * o]} rotation-y={-a}>
                  <mesh position={[0.06, 0.12, 0]} scale={[0.14, 0.17, 0.13]} castShadow>
                    <sphereGeometry args={[1, 8, 6]} />
                    <meshStandardMaterial color={STUCCO} roughness={0.85} />
                  </mesh>
                  {[-1, 1].map((s) => (
                    <Box key={s} p={[0.1, -0.12, s * 0.07]} s={[0.07, 0.22, 0.07]} c={STUCCO} />
                  ))}
                  <Box p={[0.2, 0.02, 0]} s={[0.05, 0.24, 0.05]} c={STUCCO} />
                </group>
              );
            }),
          )}
          <group position={[0, 0.8, 0]}>
            <BellChedi k={1} s={1.0} broken={br} lat />
          </group>
        </group>
      )}
      {[WAT_SI_IRIYABOT, WAT_PHRA_NON, WAT_AWAT_YAI].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation-y={i * 0.4}>
          <Viharn k={cr} w={0.9} l={1.6} h={0.5} ruin={ruin} />
          <group position={[0, 0, -1.6]}>
            <BellChedi k={cr} s={0.6} broken={br} lat />
          </group>
        </group>
      ))}
    </group>
  );
};

/** the aranyik forest stays wooded to this day: a stand of trees on the rise, off the temples' ground */
const ARANYIK_TREES: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  const temples: P[] = [WAT_CHANG_ROP, WAT_SI_IRIYABOT, WAT_PHRA_NON, WAT_AWAT_YAI, ...PITS];
  for (let i = 0; out.length < 170 && i < 3000; i++) {
    const x = -14 + hash(i) * 18;
    const z = -25.5 + hash(i + 999) * 17;
    if (!inPoly(ARANYIK, x, z)) continue;
    if (temples.some(([tx, tz]) => Math.hypot(x - tx, z - tz) < 2.4)) continue;
    out.push([x, z, 0.7 + hash(i + 7) * 0.5]);
  }
  return out;
})();
const AranyikWood: React.FC<{Y: number}> = ({Y}) => {
  const ref = React.useRef<THREE.InstancedMesh>(null);
  // the old stand is there from the start; it is thinned while the temples are kept (1480-1760) and thick again after
  const k = 0.75 + 0.25 * smooth((Y - 1760) / 30);
  React.useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    ARANYIK_TREES.forEach(([x, z, s], i) => {
      o.position.set(x, s * 0.9, z);
      o.scale.set(s * 0.9 * k, s * 1.1 * k, s * 0.9 * k);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, new THREE.Color(hash(i + 3) < 0.5 ? '#3f7a32' : '#4d8a3a'));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, ARANYIK_TREES.length]} castShadow frustumCulled={false}>
      <icosahedronGeometry args={[0.8, 1]} />
      <meshStandardMaterial roughness={0.85} flatShading />
    </instancedMesh>
  );
};

// ------------------------------------------------------------------ the ruin: boats leaving
const Exodus: React.FC<{t: number}> = ({t}) =>
  t < 14.6 || t > 21 ? null : (
    <group>
      {Array.from({length: EXODUS_BOATS}, (_, i) => {
        const p = exodusAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
            <Boat len={2.1} c="#6b4325" t={t} rowers={3} beam={0.36} />
            <mesh position={[0, 0.24, 0]} rotation-x={Math.PI / 2} scale={[0.28, 0.8, 0.26]} castShadow>
              <cylinderGeometry args={[1, 1, 1, 10, 1, true, -Math.PI / 2, Math.PI]} />
              <meshStandardMaterial color={i % 2 ? '#a88a52' : '#8f7444'} side={2} roughness={1} />
            </mesh>
          </group>
        ) : null;
      })}
    </group>
  );

// ------------------------------------------------------------------ the timber: teak rafts with a hut and a pole man
const Rafts: React.FC<{t: number}> = ({t}) =>
  t < 20 || t > 27 ? null : (
    <group>
      {Array.from({length: RAFTS}, (_, i) => {
        const p = raftAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0.08, p.z]} rotation-y={p.rot}>
            {Array.from({length: 6}, (_, j) => (
              <mesh key={j} position={[-0.5 + j * 0.2, 0.05, 0]} rotation-x={Math.PI / 2} castShadow>
                <cylinderGeometry args={[0.105, 0.105, 2.2, 8]} />
                <meshStandardMaterial color={j % 2 ? '#8a5a32' : '#7a4a28'} roughness={0.9} />
              </mesh>
            ))}
            {/* rattan lashings tying the logs side by side */}
            {[-0.8, 0, 0.8].map((z) => (
              <Box key={z} p={[0, 0.12, z]} s={[1.32, 0.05, 0.08]} c="#3a2a18" />
            ))}
            {/* the raftsman's hut at the stern, and the man with the pole at the bow */}
            <group position={[0, 0.12, -0.6]}>
              <mesh position={[0, 0.2, 0]} rotation-x={Math.PI / 2} scale={[0.4, 0.5, 0.34]} castShadow>
                <cylinderGeometry args={[1, 1, 1, 10, 1, true, -Math.PI / 2, Math.PI]} />
                <meshStandardMaterial color="#a88a52" side={2} roughness={1} />
              </mesh>
            </group>
            <group position={[0.2, 0.12, 0.8]} scale={0.38}>
              <Walker step={0} i={i + 2} still />
              <mesh position={[0.4, 1.0, 0.3]} rotation-x={0.5 + Math.sin(t * 2 + i) * 0.2}>
                <cylinderGeometry args={[0.03, 0.03, 3.2, 5]} />
                <meshStandardMaterial color="#c9a46a" />
              </mesh>
            </group>
          </group>
        ) : null;
      })}
    </group>
  );

const StiltHouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[1.1, 1.1 * k, 1.1]}>
      {[-0.3, 0.3].map((x) => [-0.3, 0.3].map((z) => <Box key={`${x}${z}`} p={[x, 0.2, z]} s={[0.08, 0.4, 0.08]} c="#5b3b22" />))}
      <Box p={[0, 0.6, 0]} s={[0.8, 0.4, 0.8]} c={i % 2 ? '#8a6040' : '#7a5236'} />
      <HipRoof w={0.95} l={0.95} h={0.5} y={0.8} color={i % 3 ? '#5a4636' : '#7a4a30'} />
    </group>
  );
const RiverHouses: React.FC<{Y: number}> = ({Y}) => (
  <group>
    {RIVER_HOUSES.map(([x, z], j) => (
      <group key={j} position={[x, 0, z]} rotation-y={hash(j + 11) * 0.5 - 0.6}>
        {/* the wooden riverside houses give way to the modern town's blocks (faded over 6 years) */}
        <StiltHouse k={riverHouseK(j, Y) * (1 - smooth((Y - 1955 - j) / 6))} i={j} />
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ the royal visit
const Royal: React.FC<{t: number}> = ({t}) =>
  t < 25.8 || t > 33 ? null : (
    <group>
      {Array.from({length: ROYAL_BOATS}, (_, i) => {
        const p = royalAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
            <Boat len={i === 0 ? 2.6 : 1.5} c={i === 0 ? '#2a2a3a' : '#6b4325'} t={t} rowers={i === 0 ? 6 : 4} beam={i === 0 ? 0.4 : 0.3} />
            {i === 0 && (
              <>
                {[-1, 1].map((s) => (
                  <Box key={s} p={[s * 0.38, 0.3, 0]} s={[0.05, 0.05, 2.2]} c={GOLD} />
                ))}
                <group position={[0, 0.24, 0.1]}>
                  <Pavilion s={0.9} red />
                </group>
              </>
            )}
          </group>
        ) : null;
      })}
      {Array.from({length: WELCOME}, (_, i) => {
        const [x, z] = welcomeAt(i, t);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={-Math.PI / 2 + Math.sin(i) * 0.4} scale={0.38}>
            <Walker step={t * 1.2 + i * 0.4} i={i} still={i % 3 !== 0} />
          </group>
        );
      })}
      <Box p={[ROYAL_LANDING[0] + 0.2, 0.08, ROYAL_LANDING[1] + 0.3]} s={[1.0, 0.06, 0.8]} c="#7a5a3a" />
    </group>
  );

// ------------------------------------------------------------------ the park (UNESCO) and the festival
const Park: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = parkK(Y);
  if (k < 0.02) return null;
  const FLAGS = ['#d9302a', '#2f5fae', '#f1ece0', '#e0ac2a'];
  return (
    <group>
      {t > 40 &&
        Array.from({length: VISITORS}, (_, i) => {
          const p = visitorAt(i, t);
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.44 * k}>
              <Walker step={t * 1.3 + i * 0.37} i={i} />
            </group>
          );
        })}
      {/* flags along the lane to Wat Phra Kaeo */}
      {Array.from({length: 8}, (_, i) => {
        const x = -5.5 + i * 1.6;
        const z = -2.0 + i * 0.2;
        return (
          <group key={i} position={[x, 0, z]} scale={[1, k, 1]}>
            <Box p={[0, 0.7, 0]} s={[0.05, 1.4, 0.05]} c="#d8d2c4" />
            <mesh position={[0.22, 1.25, 0]} rotation-y={Math.sin(t * 3 + i) * 0.3}>
              <boxGeometry args={[0.4, 0.26, 0.02]} />
              <meshStandardMaterial color={FLAGS[i % FLAGS.length]} roughness={0.8} side={2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
const Fest: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = festK(t, Y);
  return (
    <group>
      {k > 0.02 &&
        Array.from({length: FEST_CROWD}, (_, i) => {
          const [x, z] = festCrowdAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={i * 1.3 + t * 0.2} scale={0.36 * k}>
              <Walker step={t * 1.2 + i * 0.37} i={i} still={i % 3 === 0} />
            </group>
          );
        })}
      {/* banana stalls: tables under white awnings, bunches of yellow kluai khai */}
      {k > 0.02 &&
        Array.from({length: 6}, (_, i) => {
          const x = WAT_PHRA_KAEO[0] - 3.2 + i * 1.0;
          const z = WAT_PHRA_KAEO[1] + 2.0;
          return (
            <group key={i} position={[x, 0, z]} scale={[0.9, 0.9 * k, 0.9]}>
              <Box p={[0, 0.25, 0]} s={[0.6, 0.06, 0.4]} c="#8a6040" />
              <Box p={[0, 0.6, 0]} s={[0.7, 0.04, 0.5]} c="#f2efe6" />
              {[-0.15, 0.12].map((o) => (
                <mesh key={o} position={[o, 0.36, 0]} scale={[0.12, 0.08, 0.12]}>
                  <sphereGeometry args={[1, 8, 6]} />
                  <meshStandardMaterial color="#f2c532" roughness={0.6} />
                </mesh>
              ))}
            </group>
          );
        })}
      {t > 46 && t < 55 &&
        Array.from({length: FLOATS}, (_, i) => {
          const p = floatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
              <Box p={[0, 0.22, 0]} s={[0.55, 0.3, 1.1]} c={i % 2 ? '#2f6a3a' : '#a3262a'} />
              {/* a giant bunch of kluai khai on the float, hands stacked round the stalk */}
              {Array.from({length: 4}, (_, h) => (
                <mesh key={h} position={[0, 0.5 + h * 0.15, 0]} scale={[0.32 - h * 0.05, 0.1, 0.32 - h * 0.05]} castShadow>
                  <sphereGeometry args={[1, 10, 6]} />
                  <meshStandardMaterial color="#f2c532" roughness={0.55} />
                </mesh>
              ))}
              <Box p={[0, 1.05, 0]} s={[0.05, 0.25, 0.05]} c="#6f7a2a" />
              {[-1, 1].map((s) => (
                <group key={s} position={[s * 0.45, 0, 0.3]} scale={0.34}>
                  <Walker step={t * 1.5 + i + s} i={i * 2 + (s > 0 ? 1 : 0)} />
                </group>
              ))}
            </group>
          ) : null;
        })}
    </group>
  );
};

export const KamphaengPhetLandmarks: React.FC<LandmarkProps> = ({Y, t}) => (
  <group>
    <Hero t={t} />
    <AranyikWood Y={Y} />
    <Relic t={t} Y={Y} />
    <WallWork t={t} Y={Y} />
    <Temples Y={Y} />
    <Exodus t={t} />
    <Rafts t={t} />
    <RiverHouses Y={Y} />
    <Royal t={t} />
    <Park t={t} Y={Y} />
    <Fest t={t} Y={Y} />
    <Callback t={t} Y={Y} />
  </group>
);
