import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {Elephant, HipRoof, SmallChedi, Viharn, lathe} from '../../engine/parts';
import {Walker} from '../nan/figures';
import {Smoke, SteamLoco} from '../kanchanaburi/figures';
import {Truck} from '../phetchabun/figures';
import {
  BEARERS, CITY_HOUSES, houseK, modernK, BOATS, CALLBACK_H, CITY_RING, CITY_RING_L, COVER_AT, COVER_H, COVER_W, DIGGERS, FACTORIES, FAITHFUL, FEST_CROWD, PARTY,
  PLATERS, RAIL_N, SHOULDER, TRAIN_CARS, TRUCKS, WORKERS, along, ARMY_ELEPHANTS, ARMY_SOLDIERS, armyAt, armyK, bearerAt, beatK, boatAt, boatK, callbackK,
  callbackT, faithfulAt, faithfulK, festCrowdAt, festK, fingerAt, gateOpenK, glowK, goldK, heroK, kuKutK, lengthOf, moatF, nrieK,
  partyAt, partyK, platerAt, platerK, railK, relicK, smooth, templesK, tilokK, traceAt, traceF, trainAt, trainCarAt, truckAt, workerAt,
} from './actors';
import {
  GATE_N, KU_KUT, MOAT, MOAT_W, MONUMENT, NRIE, RAIL_BRIDGE, STATION, WAT_CHANG_RONG, WAT_MAHAWAN, WAT_PHRA_THAT,
} from './places';

type P = [number, number];
type V3 = [number, number, number];
const GOLD = '#e0ac2a';
const BRICK = '#a8684a';
const BRICK_DK = '#8a5038';
const WATER = '#3f8fc0';
const PLASTER = '#e8e0cc';

const Box: React.FC<{p: V3; s: V3; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
/** a flat strip from a to b (ground level), `w` wide, `h` thick */
const Strip: React.FC<{a: P; b: P; w: number; h: number; y: number; c: string; basic?: boolean; opacity?: number}> = ({a, b, w, h, y, c, basic, opacity = 1}) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (len < 0.02) return null;
  return (
    <mesh position={[(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} receiveShadow={!basic}>
      <boxGeometry args={[w, h, len]} />
      {basic ? (
        <meshBasicMaterial color={c} toneMapped={false} transparent={opacity < 1} opacity={opacity} />
      ) : (
        <meshStandardMaterial color={c} roughness={0.5} />
      )}
    </mesh>
  );
};
/** a round rod between two points in space */
const Rod: React.FC<{a: V3; b: V3; r0: number; r1?: number; c: string; basic?: boolean; opacity?: number}> = ({a, b, r0, r1, c, basic, opacity = 1}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return (
    <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} castShadow={!basic}>
      <cylinderGeometry args={[r1 ?? r0, r0, len, 10]} />
      {basic ? (
        <meshBasicMaterial color={c} toneMapped={false} transparent={opacity < 1} opacity={opacity} />
      ) : (
        <meshStandardMaterial color={c} roughness={0.6} />
      )}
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

// ------------------------------------------------------------------ Queen Chamadevi (unit height, facing +z)
/** a Lanna lady in an ankle-length pha sin, a shawl over one shoulder and a tall gold chada; `bronze` makes the statue */
const QueenBody: React.FC<{bronze?: boolean}> = ({bronze}) => {
  const skirt = useMemo(() => lathe([[0, 0], [0.088, 0], [0.09, 0.03], [0.078, 0.2], [0.07, 0.42], [0.064, 0.47], [0, 0.47]], 18), []);
  const torso = useMemo(() => lathe([[0, 0], [0.064, 0], [0.056, 0.08], [0.06, 0.16], [0.075, 0.22], [0.05, 0.25], [0, 0.25]], 16), []);
  const crown = useMemo(
    () => lathe([[0, 0], [0.05, 0], [0.052, 0.025], [0.04, 0.045], [0.044, 0.06], [0.03, 0.085], [0.032, 0.1], [0.016, 0.16], [0.006, 0.22], [0, 0.24]], 14),
    [],
  );
  const metal = <meshStandardMaterial color="#e0b84a" metalness={0.3} roughness={0.4} emissive={GOLD} emissiveIntensity={0.18} />;
  const mat = (c: string, rough = 0.7) => (bronze ? metal : <meshStandardMaterial color={c} roughness={rough} />);
  const gold = bronze ? metal : <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.3} />;
  return (
    <group>
      <mesh geometry={skirt} castShadow>
        {mat('#8a2430')}
      </mesh>
      {/* the woven teen chok border at the hem, and the gold belt */}
      <mesh position={[0, 0.045, 0]} castShadow>
        <cylinderGeometry args={[0.088, 0.09, 0.07, 18]} />
        {gold}
      </mesh>
      <mesh position={[0, 0.455, 0]} castShadow>
        <cylinderGeometry args={[0.068, 0.07, 0.03, 16]} />
        {gold}
      </mesh>
      <mesh geometry={torso} position={[0, 0.46, 0]} castShadow>
        {mat('#efe2c0')}
      </mesh>
      {/* the sabai shawl, from the left shoulder across the breast */}
      <mesh position={[0, 0.6, 0.012]} rotation-z={-0.55} castShadow>
        <boxGeometry args={[0.05, 0.26, 0.135]} />
        {gold}
      </mesh>
      {/* neck, head and the chada */}
      <mesh position={[0, 0.73, 0]}>
        <cylinderGeometry args={[0.02, 0.024, 0.05, 10]} />
        {mat('#c99a72')}
      </mesh>
      <mesh position={[0, 0.79, 0]} scale={[1, 1.18, 1.05]} castShadow>
        <sphereGeometry args={[0.048, 16, 12]} />
        {mat('#c99a72')}
      </mesh>
      <mesh geometry={crown} position={[0, 0.815, 0]} castShadow>
        {gold}
      </mesh>
      {/* the left arm hangs at her side */}
      <mesh position={[-0.082, 0.58, 0]} rotation-z={-0.1} castShadow>
        <cylinderGeometry args={[0.016, 0.021, 0.25, 10]} />
        {mat('#c99a72')}
      </mesh>
      <mesh position={[-0.072, 0.69, 0]} castShadow>
        <sphereGeometry args={[0.024, 10, 8]} />
        {mat('#efe2c0')}
      </mesh>
    </group>
  );
};
/** the cover: the queen as tall as the plain is wide, drawing the conch-shaped city with a ray of gold from her hand */
const Hero: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const drop = -(1 - k) * COVER_H * 0.95;
  const f = fingerAt(t);
  const p = traceAt(t);
  const shoulder: V3 = [SHOULDER[0], SHOULDER[1] + drop, SHOULDER[2]];
  const finger: V3 = [f[0], f[1] + drop, f[2]];
  const drawn = traceF(t) * CITY_RING_L;
  const glow = smooth((k - 0.2) / 0.5);
  return (
    <group>
      <group position={[COVER_AT[0], drop, COVER_AT[1]]} rotation-y={Math.PI / 2} scale={[COVER_H * COVER_W, COVER_H, COVER_H * COVER_W]}>
        <QueenBody />
      </group>
      <Rod a={shoulder} b={finger} r0={0.019 * COVER_H * COVER_W} r1={0.015 * COVER_H * COVER_W} c="#c99a72" />
      {glow > 0.02 && (
        <>
          <Rod a={finger} b={[p.x, 0.2, p.z]} r0={0.55} r1={0.2} c="#ffd76a" basic opacity={0.8 * glow} />
          <mesh position={[p.x, 0.22, p.z]}>
            <cylinderGeometry args={[1.5, 1.5, 0.06, 20]} />
            <meshBasicMaterial color="#ffe08a" toneMapped={false} transparent opacity={0.6 * glow} />
          </mesh>
          <mesh position={finger}>
            <sphereGeometry args={[0.9, 12, 10]} />
            <meshBasicMaterial color="#ffe08a" toneMapped={false} transparent opacity={0.85 * glow} />
          </mesh>
          {pieces(CITY_RING, drawn).map(([a, b], i) => (
            <Strip key={i} a={a} b={b} w={1.0} h={0.12} y={0.18} c="#ffcf4a" basic opacity={glow} />
          ))}
        </>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the queen's boats up the Kuang
const Boat: React.FC<{len: number; c: string; rowers?: number; t: number; beam: number}> = ({len, c, rowers = 0, t, beam}) => (
  <group>
    <mesh position={[0, 0.1, 0]} scale={[beam, 0.12, len / 2]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.7} side={2} />
    </mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[0, 0.2, s * len * 0.47]} rotation-x={-s * 0.5}>
        <coneGeometry args={[0.05, 0.26, 6]} />
        <meshStandardMaterial color={c === '#a3262a' ? GOLD : c} roughness={0.6} />
      </mesh>
    ))}
    {Array.from({length: rowers}, (_, i) => (
      <group key={i} position={[0, 0.08, -len * 0.32 + (i * len * 0.64) / Math.max(1, rowers - 1)]} scale={0.2}>
        <Walker step={0} i={i + 1} still />
        <mesh position={[0.5, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 5 + i) * 0.3}>
          <boxGeometry args={[0.06, 1.4, 0.08]} />
          <meshStandardMaterial color="#c9a46a" />
        </mesh>
      </group>
    ))}
  </group>
);
const Pavilion: React.FC<{s: number}> = ({s}) => (
  <group scale={s}>
    {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.2, 0.35, sz * 0.25]} s={[0.04, 0.7, 0.04]} c={GOLD} />))}
    <Box p={[0, 0.14, 0]} s={[0.36, 0.1, 0.46]} c={GOLD} />
    <HipRoof w={0.55} l={0.7} h={0.3} y={0.7} color={GOLD} />
  </group>
);
const Arrival: React.FC<{t: number}> = ({t}) => {
  const bk = boatK(t);
  const pk = partyK(t);
  return (
    <group>
      {bk > 0.02 &&
        Array.from({length: BOATS}, (_, i) => {
          const p = boatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={[bk, bk, bk]}>
              <Boat len={i === 0 ? 1.8 : 1.4} beam={i === 0 ? 0.21 : 0.16} c={i === 0 ? '#a3262a' : '#6b4325'} t={t} rowers={i === 0 ? 0 : 4} />
              {i === 0 && (
                <group position={[0, 0.16, 0]}>
                  <Pavilion s={0.75} />
                </group>
              )}
            </group>
          ) : null;
        })}
      {pk > 0.02 &&
        Array.from({length: PARTY}, (_, i) => {
          const p = partyAt(i, t);
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3 * pk}>
              <Walker step={t * 1.3 + i * 0.29} i={i} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the conch moat, dug round from the Kuang
const MOAT_L = lengthOf(MOAT);
const Moat: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const f = moatF(t, Y);
  const d = f * MOAT_L;
  if (d < 0.05) return null;
  const front = along(MOAT, d);
  const digging = f > 0.01 && f < 0.995;
  // the inner bank: the side of the channel toward the city
  const nx = Math.cos(front.rot);
  const nz = -Math.sin(front.rot);
  const sgn = (front.x + nx * 0.3 - -1) ** 2 + (front.z + nz * 0.3) ** 2 < (front.x - nx * 0.3 - -1) ** 2 + (front.z - nz * 0.3) ** 2 ? 1 : -1;
  return (
    <group>
      {pieces(MOAT, d).map(([a, b], i) => (
        <React.Fragment key={i}>
          <Strip a={a} b={b} w={MOAT_W} h={0.05} y={0.015} c={WATER} />
          <mesh position={[b[0], 0.015, b[1]]}>
            <cylinderGeometry args={[MOAT_W / 2, MOAT_W / 2, 0.05, 12]} />
            <meshStandardMaterial color={WATER} roughness={0.5} />
          </mesh>
        </React.Fragment>
      ))}
      {digging &&
        Array.from({length: DIGGERS}, (_, i) => {
          const p = along(MOAT, Math.max(0, d - 0.15 - (i >> 1) * 0.45));
          const s = sgn * (0.34 + (i % 2) * 0.16);
          return (
            <group key={i} position={[p.x + Math.cos(p.rot) * s, 0, p.z - Math.sin(p.rot) * s]} rotation-y={p.rot + (i % 2 ? 0.8 : -0.8)} scale={0.28}>
              <Walker step={t * 1.6 + i * 0.37} i={i} load={i % 3 === 0} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ Ku Kut, the stepped chedi of Wat Chamathewi
const KuKut: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group position={[KU_KUT[0], 0, KU_KUT[1]]} scale={[0.82, 0.9 * k, 0.82]}>
      <Box p={[0, 0.15, 0]} s={[1.9, 0.3, 1.9]} c={BRICK_DK} />
      {[0, 1, 2, 3, 4].map((i) => {
        const w = 1.55 - i * 0.24;
        const y = 0.3 + i * 0.36;
        return (
          <group key={i}>
            <Box p={[0, y + 0.18, 0]} s={[w, 0.36, w]} c={i % 2 ? BRICK : '#b57656'} />
            {/* three Buddha niches a side */}
            {[0, 1, 2, 3].map((q) =>
              [-1, 0, 1].map((o) => {
                const a = (q * Math.PI) / 2;
                const r = w / 2 + 0.01;
                const off = o * w * 0.28;
                return (
                  <mesh key={`${q}${o}`} position={[Math.sin(a) * r + Math.cos(a) * off, y + 0.19, Math.cos(a) * r - Math.sin(a) * off]} rotation-y={a}>
                    <boxGeometry args={[0.1, 0.2, 0.04]} />
                    <meshStandardMaterial color="#5a3424" roughness={0.9} />
                  </mesh>
                );
              }),
            )}
          </group>
        );
      })}
      {/* the broken top that gave it its name */}
      <Box p={[0, 2.18, 0]} s={[0.4, 0.2, 0.4]} c={BRICK_DK} />
      {/* the octagonal Ratana chedi beside it */}
      <group position={[-1.6, 0, 0.9]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, 0.25 + i * 0.45, 0]} castShadow>
            <cylinderGeometry args={[0.36 - i * 0.08, 0.42 - i * 0.08, 0.45, 8]} />
            <meshStandardMaterial color={i % 2 ? BRICK : '#b57656'} roughness={0.9} flatShading />
          </mesh>
        ))}
        <mesh position={[0, 1.6, 0]} castShadow>
          <coneGeometry args={[0.18, 0.5, 8]} />
          <meshStandardMaterial color={BRICK_DK} roughness={0.9} flatShading />
        </mesh>
      </group>
    </group>
  );

// ------------------------------------------------------------------ Phra That Hariphunchai: raised, then gilded and lit
const CHEDI = lathe(
  [
    [0, 0], [0.62, 0], [0.62, 0.18], [0.54, 0.18], [0.54, 0.34], [0.46, 0.34], [0.46, 0.5], [0.4, 0.52], [0.42, 0.62], [0.36, 0.66],
    [0.4, 0.95], [0.34, 1.15], [0.24, 1.3], [0.2, 1.4], [0.15, 1.42], [0.12, 1.6], [0.09, 1.62], [0.06, 2.1], [0.035, 2.4], [0, 2.55],
  ],
  12,
);
const Chedi: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const rk = relicK(t, Y);
  const tk = tilokK(t, Y);
  const gk = goldK(t, Y);
  const gl = glowK(t);
  const col = new THREE.Color(PLASTER).lerp(new THREE.Color(GOLD), gk);
  const h = 1.35 * (0.66 + 0.34 * tk);
  return (
    <group position={[WAT_PHRA_THAT[0], 0, WAT_PHRA_THAT[1]]}>
      {gl > 0.02 && (
        <mesh position={[0, 0.3 + gl * 0.3, 0]}>
          <sphereGeometry args={[0.3 * gl, 14, 10]} />
          <meshBasicMaterial color="#ffe08a" toneMapped={false} transparent opacity={0.9 * gl} />
        </mesh>
      )}
      {rk > 0.02 && (
        <group scale={[1.25, h * rk, 1.25]}>
          <mesh geometry={CHEDI} castShadow receiveShadow>
            <meshStandardMaterial color={col} metalness={0.55 * gk} roughness={0.75 - 0.45 * gk} flatShading emissive={GOLD} emissiveIntensity={night * gk * 0.55} />
          </mesh>
          {/* the nine-tier umbrella on the finial, gilded with the rest */}
          {gk > 0.02 &&
            Array.from({length: 9}, (_, i) => (
              <mesh key={i} position={[0, 2.05 + i * 0.05, 0]} scale={[1, 0.4, 1]}>
                <cylinderGeometry args={[0.11 - i * 0.009, 0.11 - i * 0.009, 0.05, 10]} />
                <meshBasicMaterial color="#ffd76a" toneMapped={false} transparent opacity={gk} />
              </mesh>
            ))}
        </group>
      )}
      {/* the viharn east of the chedi, facing the Kuang, and the cloister wall */}
      <Viharn pos={[1.05, 0, 0]} k={rk} rot={Math.PI / 2} scale={0.3} />
      {rk > 0.02 &&
        [
          [[-0.95, -0.95], [0.6, -0.95]],
          [[-0.95, 0.95], [0.6, 0.95]],
          [[-0.95, -0.95], [-0.95, 0.95]],
        ].map(([a, b], i) => (
          <group key={i} scale={[1, rk, 1]}>
            <Strip a={a as P} b={b as P} w={0.07} h={0.18} y={0.09} c="#f1ece0" />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the town inside the wall
const Houses: React.FC<{Y: number}> = ({Y}) => (
  <group>
    {CITY_HOUSES.map((h, i) => {
      const k = houseK(Y, h.built);
      if (k < 0.02) return null;
      const m = modernK(Y, h.modern);
      const tall = 0.26 + 0.2 * m;
      return (
        <group key={i} position={[h.x, 0, h.z]} rotation-y={h.r * 0.15} scale={[1, k, 1]}>
          {/* a wooden Lanna house on posts; from the 1950s a two-storey concrete shophouse */}
          <Box p={[0, tall / 2 + 0.04 * (1 - m), 0]} s={[0.44, tall, 0.4]} c={m > 0.5 ? (i % 3 ? '#e9e2d2' : '#d8cdb5') : '#8a6a4a'} />
          <HipRoof w={0.5} l={0.46} h={0.2 - 0.1 * m} y={tall + 0.04 * (1 - m)} color={m > 0.5 ? (i % 2 ? '#8e8e8e' : '#a45a3c') : '#5f4530'} />
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ the city's other temples, the relic crowd, the gold carriers
const Temples: React.FC<{Y: number}> = ({Y}) => {
  const k = templesK(Y);
  return (
    <group>
      <SmallChedi pos={[WAT_CHANG_RONG[0], 0, WAT_CHANG_RONG[1]]} scale={0.32} k={k} color="#e6dfcc" />
      <SmallChedi pos={[WAT_MAHAWAN[0], 0, WAT_MAHAWAN[1]]} scale={0.3} k={k} color="#e6dfcc" />
      <Viharn pos={[WAT_MAHAWAN[0] + 0.65, 0, WAT_MAHAWAN[1]]} k={k} rot={Math.PI / 2} scale={0.2} />
    </group>
  );
};
const Faithful: React.FC<{t: number}> = ({t}) => {
  const k = faithfulK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {Array.from({length: FAITHFUL}, (_, i) => {
        const [x, z] = faithfulAt(i, t);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(-x, -z)} scale={0.3 * k}>
            <Walker step={t * 1.1 + i * 0.3} i={i} still={beatK('relic', t) > 0.4} />
          </group>
        );
      })}
    </group>
  );
};
const Platers: React.FC<{t: number}> = ({t}) => {
  const k = platerK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {Array.from({length: PLATERS}, (_, i) => {
        const p = platerAt(i, t);
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.28 * k}>
            <Walker step={t * 1.5 + i * 0.4} i={i} load={p.load} />
            {p.load && <Box p={[0, 1.95, 0]} s={[0.5, 0.08, 0.5]} c={GOLD} />}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ Mangrai's army at the north gate
const Mangrai: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const ak = armyK(t);
  const moving = Math.max(0, 1 - beatK('mangrai', t) / 0.5);
  const banner = gateOpenK(t, Y) * (1 - smooth((beatK('mangrai', t) - 1.0) / 0.2));
  return (
    <group>
      {ak > 0.02 && (
        <group scale={[1, ak, 1]}>
          {ARMY_SOLDIERS.map((off, i) => {
            const p = armyAt(off, t);
            if (!p) return null;
            const side = i % 2 ? 1 : -1;
            return (
              <group key={i} position={[p.x + Math.cos(p.rot) * side * 0.17, 0, p.z - Math.sin(p.rot) * side * 0.17]} rotation-y={p.rot} scale={0.3}>
                <Walker step={t * 1.4 + i * 0.23} i={i} still={moving < 0.02} />
              </group>
            );
          })}
          {ARMY_ELEPHANTS.map((off, s) => {
            const p = armyAt(off, t);
            if (!p) return null;
            return (
              <group key={s} position={[p.x, 0, p.z]} rotation-y={p.rot - Math.PI / 2} scale={0.42}>
                <Elephant step={t * 1.2 * (moving > 0.02 ? 1 : 0) + s} howdah />
              </group>
            );
          })}
        </group>
      )}
      {banner > 0.02 &&
        [-0.5, 0.5].map((o) => (
          <group key={o} position={[GATE_N[0] + o, 0, GATE_N[1] - 0.15]} scale={[1, banner, 1]}>
            <Box p={[0, 0.7, 0]} s={[0.04, 1.4, 0.04]} c="#5a3a24" />
            <Box p={[0.16, 1.18, 0]} s={[0.3, 0.42, 0.02]} c="#b8282a" />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the northern line: track, Kuang bridge, station, train
const RAIL_L = lengthOf(RAIL_N);
const D_BRIDGE = (() => {
  let best = 0;
  let bd = Infinity;
  for (let d = 0; d < RAIL_L; d += 0.05) {
    const p = along(RAIL_N, d);
    const e = Math.hypot(p.x - RAIL_BRIDGE[0], p.z - RAIL_BRIDGE[1]);
    if (e < bd) {
      bd = e;
      best = d;
    }
  }
  return best;
})();
const Rail: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = railK(t, Y);
  if (k < 0.01) return null;
  const d = k * RAIL_L;
  const b = along(RAIL_N, D_BRIDGE);
  const tr = trainAt(t);
  const runs = !!tr;
  return (
    <group>
      {pieces(RAIL_N, d).map(([a, c], i) => {
        // keep the bank out of the river: the track stops either side of the bridge
        const da = Math.hypot(a[0] - b.x, a[1] - b.z);
        const dc = Math.hypot(c[0] - b.x, c[1] - b.z);
        const len = Math.hypot(c[0] - a[0], c[1] - a[1]);
        const parts: [P, P][] = [];
        if (da + dc > len + 0.01) parts.push([a, c]);
        else {
          const ua = Math.max(0, (da - 0.8) / len);
          const uc = Math.min(1, 1 - (dc - 0.8) / len);
          parts.push([a, [a[0] + (c[0] - a[0]) * ua, a[1] + (c[1] - a[1]) * ua]]);
          if (uc < 1) parts.push([[a[0] + (c[0] - a[0]) * uc, a[1] + (c[1] - a[1]) * uc], c]);
        }
        return parts.map(([p0, p1], j) => (
          <React.Fragment key={`${i}-${j}`}>
            <Strip a={p0} b={p1} w={0.34} h={0.06} y={0.03} c="#8e8274" />
            <Strip a={p0} b={p1} w={0.2} h={0.04} y={0.08} c="#4a4036" />
          </React.Fragment>
        ));
      })}
      {d > D_BRIDGE + 0.8 && (
        <group position={[b.x, 0, b.z]} rotation-y={b.rot}>
          <Box p={[0, 0.3, 0]} s={[0.3, 0.06, 1.7]} c="#3c3e44" />
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.16, 0, 0]}>
              <Box p={[0, 0.62, 0]} s={[0.03, 0.03, 1.5]} c="#2e3036" />
              {[-0.75, -0.25, 0.25, 0.75].map((z, j) => (
                <Box key={j} p={[0, 0.47, z]} s={[0.03, 0.32, 0.03]} c="#2e3036" r={0} />
              ))}
            </group>
          ))}
          {[-0.85, 0.85].map((z) => (
            <Box key={z} p={[0, 0.14, z]} s={[0.36, 0.3, 0.14]} c="#9a948a" />
          ))}
        </group>
      )}
      {/* Lamphun station: a long tiled hall beside the line, the platform between */}
      <group position={[STATION[0], 0, STATION[1]]} scale={[1, smooth(k * 1.5 - 0.3), 1]}>
        {smooth(k * 1.5 - 0.3) > 0.02 && (
          <>
            <Box p={[0.55, 0.06, 0]} s={[0.3, 0.12, 2.4]} c="#b9b2a4" />
            <Box p={[0, 0.25, 0]} s={[0.55, 0.5, 1.6]} c="#e8d9b4" />
            <HipRoof w={0.75} l={1.8} h={0.3} y={0.5} color="#9c3b2a" />
          </>
        )}
      </group>
      {runs && tr && (
        <group position={[tr.x, 0.1, tr.z]} rotation-y={tr.rot - Math.PI / 2} scale={1.5}>
          <group position={[-0.5, 0, 0]}>
            <SteamLoco wagons={0} t={t} />
            <group position={[0.62, 0.35, 0]}>
              <Smoke t={t} speed={1} />
            </group>
          </group>
        </group>
      )}
      {runs &&
        Array.from({length: TRAIN_CARS}, (_, j) => {
          const c = trainCarAt(j, t);
          return c ? (
            <group key={j} position={[c.x, 0.1, c.z]} rotation-y={c.rot}>
              <Box p={[0, 0.22, 0]} s={[0.3, 0.28, 0.72]} c={j % 2 ? '#5a3b26' : '#7a2e24'} />
              <Box p={[0, 0.38, 0]} s={[0.34, 0.04, 0.76]} c="#3a3a3a" />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the Northern Region Industrial Estate
const Estate: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = nrieK(t, Y);
  if (k < 0.01) return null;
  return (
    <group>
      {FACTORIES.map(([x, z, w, l, h], i) => {
        const ki = smooth(k * 1.6 - (i / FACTORIES.length) * 0.6);
        if (ki < 0.02) return null;
        return (
          <group key={i} position={[x, 0, z]} scale={[1, ki, 1]}>
            <Box p={[0, h / 2, 0]} s={[w, h, l]} c={i % 3 ? '#d9dcdf' : '#c7ccd2'} />
            {/* a shallow pitched roof: three sawtooth ridges */}
            {[-1, 0, 1].map((o) => (
              <mesh key={o} position={[0, h + 0.08, o * l * 0.3]} rotation-z={Math.PI / 2}>
                <cylinderGeometry args={[0.1, 0.1, w * 0.96, 3]} />
                <meshStandardMaterial color={i % 2 ? '#5d7f9c' : '#7a8c9a'} roughness={0.6} flatShading />
              </mesh>
            ))}
          </group>
        );
      })}
      {/* the estate's own grid of roads */}
      {[0, 1, 2, 3, 4].map((i) => (
        <Strip key={i} a={[NRIE.x0 + 0.2 + i * 2.7, NRIE.z0 + 0.6]} b={[NRIE.x0 + 0.2 + i * 2.7, NRIE.z1 - 0.4]} w={0.32 * smooth(k * 2)} h={0.02} y={0.02} c="#55565a" />
      ))}
      {Array.from({length: WORKERS}, (_, i) => {
        const p = workerAt(i, t);
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.28 * smooth(k * 2 - 0.5)}>
            <Walker step={t * 1.4 + i * 0.3} i={i + 2} />
          </group>
        );
      })}
      {Array.from({length: TRUCKS}, (_, i) => {
        const p = truckAt(i, t);
        return (
          <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={0.6 * smooth(k * 2)}>
            <Truck />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ สรงน้ำพระธาตุ and the queen's statue
const Fest: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = festK(t, Y);
  const ck = callbackK(t, Y);
  return (
    <group>
      {k > 0.02 &&
        Array.from({length: FEST_CROWD}, (_, i) => {
          const [x, z] = festCrowdAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(-x, -z)} scale={0.28 * k}>
              <Walker step={t * 1.2 + i * 0.37} i={i} still={i % 3 === 0} />
            </group>
          );
        })}
      {k > 0.02 &&
        Array.from({length: BEARERS}, (_, i) => {
          const p = bearerAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3 * k}>
              <Walker step={t * 1.4 + i * 0.5} i={1} load />
              <mesh position={[0, 1.98, 0]}>
                <cylinderGeometry args={[0.24, 0.16, 0.14, 12]} />
                <meshStandardMaterial color="#d8d8dc" metalness={0.8} roughness={0.25} />
              </mesh>
            </group>
          ) : null;
        })}
      {ck > 0.02 && (
        <group position={[MONUMENT[0], 0, MONUMENT[1]]}>
          <Box p={[0, 0.25 * ck, 0]} s={[0.9, 0.5 * ck, 0.9]} c="#efe9da" />
          <group position={[0, 0.5 * ck, 0]} rotation-y={Math.PI / 2} scale={[CALLBACK_H, CALLBACK_H * ck, CALLBACK_H]}>
            <QueenBody bronze />
            {/* the sword she holds point-down before her */}
            <mesh position={[0.07, 0.42, 0.08]} rotation-x={0.15}>
              <boxGeometry args={[0.012, 0.36, 0.006]} />
              <meshStandardMaterial color="#e0b84a" metalness={0.3} roughness={0.4} />
            </mesh>
            <mesh position={[0.06, 0.62, 0.05]} rotation-z={0.3} castShadow>
              <cylinderGeometry args={[0.018, 0.022, 0.24, 8]} />
              <meshStandardMaterial color="#e0b84a" metalness={0.3} roughness={0.4} emissive={GOLD} emissiveIntensity={0.18} />
            </mesh>
          </group>
          {callbackT(t) > 0 && callbackT(t) < 2.2 && (
            <mesh position={[0, CALLBACK_H * 0.5, 0]}>
              <sphereGeometry args={[CALLBACK_H * 0.45 * (0.6 + callbackT(t) * 0.3), 16, 12]} />
              <meshBasicMaterial color="#ffe08a" toneMapped={false} transparent opacity={0.22 * (1 - callbackT(t) / 2.2)} depthWrite={false} />
            </mesh>
          )}
        </group>
      )}
    </group>
  );
};

export const LamphunLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <Hero t={t} />
    <Arrival t={t} />
    <Moat t={t} Y={Y} />
    <KuKut k={kuKutK(Y)} />
    <Temples Y={Y} />
    <Houses Y={Y} />
    <Chedi t={t} Y={Y} night={night} />
    <Faithful t={t} />
    <Mangrai t={t} Y={Y} terrainH={terrainH} />
    <Platers t={t} />
    <Rail t={t} Y={Y} />
    <Estate t={t} Y={Y} />
    <Fest t={t} Y={Y} />
  </group>
);
