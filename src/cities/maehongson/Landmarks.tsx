import React from 'react';
import * as THREE from 'three';
import {Elephant, HipRoof} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Walker} from '../nan/figures';
import {
  CALLBACK_AT, CALLBACK_S, CHONG_KHAM, CHONG_KLANG, COVER_S, KONG_MU, MU_CROWD, OXEN, PEN, PEN_R, ROPERS, RUNWAY, SL_BOYS,
  SL_FOLK, SW_L, TAME, TERMINAL, TRUCKS, WALKERS, WILD, beatK, bigChediK, callbackK, clamp01, gateK, governorAt, heroPose,
  mistK, muCrowdAt, oxAt, paraK, penK, planeAt, roperAt, runwayK, slAt, smallChediK, smooth, switchbackK, tameAt, templeK,
  truckAt, walkerAt, wildAt,
} from './actors';
import {JongPara, ShanChedi, ShanTemple, WildElephant} from './hero';
import {LAKE, PARA_SHORE, SWITCHBACK, TILE} from './places';

type P = [number, number];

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
const LAKE_SHAPE = shapeOf(LAKE);
/** Nong Chong Kham: flat, matte water (roughness ≥ 0.5 so the sun's glint never flashes) */
const inLake = (x: number, z: number) => {
  let c = false;
  for (let i = 0, j = LAKE.length - 1; i < LAKE.length; j = i++) {
    const [xi, zi] = LAKE[i];
    const [xj, zj] = LAKE[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};
/** the night ending's camera azimuth: the reflection's dashes lie across its line of sight */
const END_AZ = (235 * Math.PI) / 180;
/** the lit temples' image on the water: a column of gold dashes from the shore below each temple out across the lake
 *  (stylised: the column runs from the temple towards the lake's middle, so it lies on the water from any camera) */
const REFLECT: {x: number; z: number; w: number; o: number}[] = [];
[CHONG_KHAM, CHONG_KLANG].forEach(([tx, tz], j) => {
  const L = Math.hypot(tx, tz);
  for (let d = 0.2; d < L; d += 0.14) {
    const x = tx - (tx / L) * d;
    const z = tz - (tz / L) * d;
    // a reflection only on the water, a little in from the shore; brightest near the temple's own image
    if (inLake(x, z) && inLake(x + 0.12, z) && inLake(x - 0.12, z)) REFLECT.push({x, z, w: j ? 0.22 : 0.3, o: Math.exp(-d * 0.25)});
  }
});
const lakeCol = (night: number) => new THREE.Color('#4f8fb3').lerp(new THREE.Color('#223f58'), Math.min(1, Math.max(0, night)));

const Lake: React.FC<{night: number; glow: number}> = ({night, glow}) => (
  <group>
    <mesh position={[0, 0.12 - 1.2, 0]} rotation-x={-Math.PI / 2} receiveShadow>
      <extrudeGeometry args={[LAKE_SHAPE, {depth: 1.2, bevelEnabled: false}]} />
      <meshStandardMaterial color={lakeCol(night)} roughness={0.55} metalness={0.1} />
    </mesh>
    {/* the lit temples' image on the still water: broken gold streaks towards the camera, only after dark */}
    {night > 0.05 &&
      REFLECT.map((r, i) => (
        <mesh key={i} position={[r.x, 0.135, r.z]} rotation-x={-Math.PI / 2} rotation-z={END_AZ}>
          <planeGeometry args={[r.w * (0.7 + 0.3 * Math.sin(i * 2.3)), 0.11]} />
          <meshBasicMaterial color="#ffc46a" transparent opacity={r.o * 0.75 * night * glow} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
  </group>
);

// ------------------------------------------------------------------ the mist (เมืองสามหมอก)
/** soft drifting layers over the valley floor; lit by the scene (standard material), never depth-writing */
// banks of mist kept inside the tile (their drift included): a disc never hangs past the tile's edge
const MIST = Array.from({length: 22}, (_, i) => {
  const r = 3.2 + (i % 4) * 1.1;
  const m = r * 1.5 + 3;
  return {
    x: TILE.x0 + m + (((i * 37) % 61) / 61) * (TILE.x1 - TILE.x0 - 2 * m),
    z: TILE.z0 + m + (((i * 53) % 59) / 59) * (TILE.z1 - TILE.z0 - 2 * m),
    r,
    y: 0.8 + (i % 3) * 0.6,
    ph: i * 1.7,
  };
});
const Mist: React.FC<{t: number}> = ({t}) => {
  const k = mistK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {MIST.map((m, i) => (
        <mesh key={i} position={[m.x + Math.sin(t * 0.15 + m.ph) * 1.5, m.y, m.z + Math.cos(t * 0.12 + m.ph) * 1.0]} rotation-x={-Math.PI / 2} scale={[m.r * 1.5, m.r, 1]}>
          <circleGeometry args={[1, 24]} />
          <meshStandardMaterial color="#eef1f3" roughness={1} transparent opacity={k * 0.3} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ the cover: the wild tusker at legend scale
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.0) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    <group position={[h.x, -(1 - h.k) * COVER_S * 2.6, h.z]} rotation-y={h.rot} scale={COVER_S}>
      <WildElephant trunk={h.trunk} step={h.step} ears={h.ears} />
    </group>
  );
};

// ------------------------------------------------------------------ the camp (ราว 2374): the pen in the gully
const Mahout: React.FC = () => (
  <group position={[0, 2.05, 0.75]} scale={0.42}>
    <Walker step={0} i={3} still />
  </group>
);
const Camp: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const pk = penK(Y);
  const k = beatK('camp', t);
  return (
    <group>
      {pk > 0.02 && (
        <group position={[PEN[0], 0, PEN[1]]} scale={[1, pk, 1]}>
          {/* the stockade: teak posts in a ring, the gate on the east side */}
          {Array.from({length: 26}, (_, i) => {
            const a = (i / 26) * Math.PI * 2;
            const gate = Math.cos(a) > 0.93;
            if (gate) return null;
            return <Box key={i} p={[Math.cos(a) * PEN_R, 0.42, Math.sin(a) * PEN_R]} s={[0.12, 0.84, 0.12]} c="#6b4a2a" />;
          })}
          {[0.3, 0.65].map((y) => (
            <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2}>
              <torusGeometry args={[PEN_R, 0.035, 4, 40, Math.PI * 1.86]} />
              <meshStandardMaterial color="#7a5a3a" />
            </mesh>
          ))}
          {/* the gate's bars swing shut once the herd is in */}
          <group position={[PEN_R, 0, -0.35]} rotation-y={(1 - gateK(t)) * 1.3}>
            {[0.25, 0.5, 0.75].map((y) => (
              <Box key={y} p={[0, y, 0.35]} s={[0.08, 0.07, 0.72]} c="#7a5a3a" />
            ))}
          </group>
        </group>
      )}
      {k > -0.1 && k < 1.12 && (
        <group>
          {Array.from({length: WILD}, (_, i) => {
            const p = wildAt(i, t);
            return p ? (
              <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.56 - i * 0.04}>
                <WildElephant trunk={p.moving ? 0.15 : 0.4 + 0.3 * Math.sin(t * 2 + i)} step={p.moving ? Math.sin(t * 6 + i) : 0} ears={Math.sin(t * 2.5 + i)} />
              </group>
            ) : null;
          })}
          {Array.from({length: TAME}, (_, i) => {
            const p = tameAt(i, t);
            return p ? (
              <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.5}>
                <Elephant step={p.moving ? Math.sin(t * 6 + i) : 0} color="#76716c" />
                <Mahout />
              </group>
            ) : null;
          })}
          {Array.from({length: ROPERS}, (_, i) => {
            const [x, z] = roperAt(i, t);
            return (
              <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(PEN[0] - x, PEN[1] - z)} scale={0.3}>
                <Walker step={t * 0.8 + i * 0.3} i={i + 2} still={k > 0.85} />
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the Shan families come down the valley
const Ox: React.FC<{step: number}> = ({step}) => (
  <group scale={0.36}>
    <Box p={[0, 0.95, 0]} s={[0.7, 0.6, 1.5]} c="#8a6a48" />
    <Box p={[0, 1.05, 0.95]} s={[0.38, 0.42, 0.5]} c="#7a5a3a" />
    <Box p={[0, 1.4, 0]} s={[0.95, 0.4, 0.7]} c="#c9a46a" />
    {[[0.25, 0.5], [-0.25, 0.5], [0.25, -0.5], [-0.25, -0.5]].map(([x, z], j) => (
      <group key={j} position={[x, 0.65, z]} rotation-x={step * 0.4 * (j % 3 ? 1 : -1)}>
        <Box p={[0, -0.32, 0]} s={[0.14, 0.64, 0.14]} c="#6b4a2a" />
      </group>
    ))}
  </group>
);
const Caravan: React.FC<{t: number}> = ({t}) => {
  const k = beatK('shan', t);
  if (k < -0.1 || k > 1.12) return null;
  return (
    <group>
      {Array.from({length: WALKERS}, (_, i) => {
        const p = walkerAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3}>
            <Walker step={t * 1.5 + i * 0.31} i={i} load={i % 3 === 0} />
          </group>
        ) : null;
      })}
      {Array.from({length: OXEN}, (_, i) => {
        const p = oxAt(i, t);
        return p ? (
          <group key={i} position={[p.x + 0.5, 0, p.z]} rotation-y={p.rot}>
            <Ox step={Math.sin(t * 5 + i)} />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the twin temples and Doi Kong Mu's chedis
const Temples: React.FC<{Y: number; glow: number}> = ({Y, glow}) => (
  <group>
    {[CHONG_KLANG, CHONG_KHAM].map(([x, z], j) => {
      const k = templeK(j, Y);
      if (k < 0.02) return null;
      return (
        <group key={j} position={[x, 0, z]}>
          <group scale={[1, k, 1]}>
            <ShanTemple big={j === 1} glow={glow} />
          </group>
          {/* the floodlights after dark: the gilt and teak tiers glow over the water */}
          {glow > 0.02 && k > 0.98 && <pointLight position={[0.2, 1.8, -1.4]} color="#ffc070" intensity={glow * 7} distance={5} decay={2} />}
        </group>
      );
    })}
    {/* the temples' shared wall along the shore road, once both stand */}
    {templeK(1, Y) > 0.98 && (
      <group>
        <Box p={[-0.1, 0.12, 3.55]} s={[3.4, 0.24, 0.08]} c="#efe9dc" />
        <Box p={[-1.8, 0.12, 2.65]} s={[0.08, 0.24, 1.8]} c="#efe9dc" />
        <Box p={[1.6, 0.12, 2.65]} s={[0.08, 0.24, 1.8]} c="#efe9dc" />
      </group>
    )}
  </group>
);
const KongMu: React.FC<{t: number; Y: number; glow: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, glow, terrainH}) => {
  const bk = bigChediK(Y);
  const sk = smallChediK(t, Y);
  if (bk < 0.02) return null;
  // on the crown: the terrace sits at the summit's height, the chedis on the terrace
  const top = Math.min(terrainH(KONG_MU[0], KONG_MU[1]), terrainH(KONG_MU[0] - 0.7, KONG_MU[1]), terrainH(KONG_MU[0] + 0.9, KONG_MU[1]));
  return (
    <group position={[KONG_MU[0], top, KONG_MU[1]]}>
      <Box p={[0.1, -0.25, 0]} s={[2.8, 0.7, 1.9]} c="#e6dfd0" />
      <group position={[-0.65, 0.1, 0]} scale={[1, bk, 1]}>
        <ShanChedi H={2.8} glow={glow} />
      </group>
      {sk > 0.02 && (
        <group position={[0.85, 0.1, 0]} scale={[1, sk, 1]}>
          <ShanChedi H={2.0} glow={glow} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ 2417: the governor's elephant to the lake
const Mueang: React.FC<{t: number}> = ({t}) => {
  const k = beatK('mueang', t);
  if (k < -0.1 || k > 1.12) return null;
  const g = governorAt(t);
  const fade = smooth((k + 0.1) / 0.12) * (1 - smooth((k - 1.0) / 0.12));
  return (
    <group>
      {g && (
        <group position={[g.x, 0, g.z]} rotation-y={g.rot} scale={0.5}>
          <Elephant step={Math.sin(t * 5)} howdah color="#76716c" />
          {/* the white parasol over the howdah */}
          <mesh position={[0, 3.3, -0.1]} castShadow>
            <coneGeometry args={[0.8, 0.35, 12]} />
            <meshStandardMaterial color="#f4efe4" roughness={0.8} />
          </mesh>
          <Box p={[0, 2.9, -0.1]} s={[0.05, 0.9, 0.05]} c="#d9a640" />
        </group>
      )}
      {Array.from({length: MU_CROWD}, (_, i) => {
        const [x, z] = muCrowdAt(i, t);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={i < 12 ? Math.PI / 2 : -Math.PI / 2} scale={0.3 * fade}>
            <Walker step={0} i={i} still />
          </group>
        );
      })}
      {/* paper flags (ตุงไทใหญ่) on poles along the street */}
      {Array.from({length: 8}, (_, i) => {
        const [x, z] = muCrowdAt(i * 3 + (i % 2 ? 12 : 0), t);
        return (
          <group key={i} position={[x + (i % 2 ? 0.25 : -0.25), 0, z]} scale={[1, fade, 1]}>
            <Box p={[0, 0.6, 0]} s={[0.04, 1.2, 0.04]} c="#7a5a3a" />
            <Box p={[0, 0.95, 0.1]} s={[0.02, 0.4, 0.18]} c={['#d33a2a', '#e8b22a', '#2a8a4a', '#f2f2f2'][i % 4]} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the airport: the strip, the terminal, the airliner
const RW = (() => {
  const [a, b] = RUNWAY;
  return {mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as P, len: Math.hypot(b[0] - a[0], b[1] - a[1]), ang: Math.atan2(b[0] - a[0], b[1] - a[1])};
})();
const Airliner: React.FC<{t: number}> = ({t}) => (
  <group scale={0.75}>
    <mesh rotation-x={Math.PI / 2} castShadow>
      <cylinderGeometry args={[0.32, 0.22, 3.4, 10]} />
      <meshStandardMaterial color="#d9dde2" roughness={0.6} metalness={0.2} />
    </mesh>
    <Box p={[0, -0.05, 0.3]} s={[4.4, 0.07, 0.62]} c="#c9cfd6" />
    <Box p={[0, 0.05, -1.55]} s={[1.6, 0.05, 0.4]} c="#c9cfd6" />
    <Box p={[0, 0.45, -1.55]} s={[0.05, 0.75, 0.5]} c="#2f5aa8" />
    {[-1, 1].map((s) => (
      <group key={s} position={[s * 1.05, -0.05, 0.75]}>
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.14, 0.12, 0.5, 8]} />
          <meshStandardMaterial color="#9aa1a8" />
        </mesh>
        <group position={[0, 0, 0.27]} rotation-z={t * 30 * s}>
          <Box p={[0, 0, 0]} s={[0.9, 0.06, 0.02]} c="#3a3a3a" />
        </group>
      </group>
    ))}
  </group>
);
const Airport: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = runwayK(Y);
  const p = planeAt(t);
  return (
    <group>
      {k > 0.02 && (
        <group position={[RW.mid[0], 0, RW.mid[1]]} rotation-y={RW.ang}>
          {/* the strip is cleared from the west end eastward (grows along its length, never popping in full width) */}
          <mesh position={[0, 0.05, -RW.len / 2 + (RW.len * k) / 2]} rotation-x={-Math.PI / 2} receiveShadow>
            <planeGeometry args={[1.3, RW.len * k]} />
            <meshStandardMaterial color={Y > 1960 ? '#5c5f63' : '#c79a62'} roughness={1} />
          </mesh>
          {/* white edge markers every few hundred metres, laid as the strip is cleared */}
          {Array.from({length: 24}, (_, i) => {
            const z = -RW.len / 2 + (Math.floor(i / 2) + 0.5) * (RW.len / 12);
            if (z > -RW.len / 2 + RW.len * k) return null;
            return (
              <mesh key={`e${i}`} position={[i % 2 ? 0.72 : -0.72, 0.08, z]}>
                <boxGeometry args={[0.14, 0.06, 0.4]} />
                <meshStandardMaterial color="#f4f1e6" roughness={0.8} />
              </mesh>
            );
          })}
          {Y > 1960 &&
            Array.from({length: 10}, (_, i) => (
              <mesh key={i} position={[0, 0.07, -RW.len / 2 + (i + 0.5) * (RW.len / 10)]} rotation-x={-Math.PI / 2}>
                <planeGeometry args={[0.06, 0.8]} />
                <meshBasicMaterial color="#f2f0e8" />
              </mesh>
            ))}
        </group>
      )}
      {k > 0.6 && (
        <group position={[TERMINAL[0], 0, TERMINAL[1]]} rotation-y={RW.ang - Math.PI / 2} scale={[1, smooth((k - 0.6) / 0.4), 1]}>
          <Box p={[0, 0.25, 0]} s={[2.0, 0.5, 0.8]} c="#e8e4da" />
          <HipRoof w={2.2} l={1.0} h={0.3} y={0.5} color="#8f4a33" />
          <Box p={[1.4, 0.6, 0.2]} s={[0.3, 1.2, 0.3]} c="#e8e4da" />
        </group>
      )}
      {p && (
        <group position={[p.x, p.y, p.z]} rotation-y={p.rot}>
          <Airliner t={t} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the mountain road: switchbacks up the ridge
const Switchback: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const k = switchbackK(Y);
  if (k < 0.02) return null;
  const n = SWITCHBACK.length - 1;
  return (
    <group>
      {SWITCHBACK.slice(1).map((b, i) => {
        const a = SWITCHBACK[i];
        const sk = clamp01(k * n - i);
        if (sk < 0.02) return null;
        const steps = 6;
        return Array.from({length: steps}, (_, j) => {
          const u0 = j / steps;
          const u1 = Math.min(sk, (j + 1) / steps);
          if (u1 <= u0) return null;
          const x0 = a[0] + (b[0] - a[0]) * u0;
          const z0 = a[1] + (b[1] - a[1]) * u0;
          const x1 = a[0] + (b[0] - a[0]) * u1;
          const z1 = a[1] + (b[1] - a[1]) * u1;
          const y0 = terrainH(x0, z0) + 0.06;
          const y1 = terrainH(x1, z1) + 0.06;
          const len = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
          return (
            <mesh
              key={`${i}-${j}`}
              position={[(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]}
              rotation-order="YXZ"
              rotation-y={Math.atan2(x1 - x0, z1 - z0)}
              rotation-x={-Math.atan2(y1 - y0, Math.hypot(x1 - x0, z1 - z0))}
              receiveShadow
            >
              <boxGeometry args={[0.8, 0.08, len + 0.05]} />
              <meshStandardMaterial color="#cdb58a" roughness={1} />
            </mesh>
          );
        });
      })}
      {k > 0.98 &&
        Array.from({length: TRUCKS}, (_, i) => {
          const p = truckAt(i, t);
          const y = terrainH(p.x, p.z) + 0.1;
          return (
            <group key={i} position={[p.x, y, p.z]} rotation-y={p.rot + (p.up ? 0 : Math.PI)} scale={1.3}>
              <Box p={[0, 0.35, 0]} s={[0.55, 0.5, 1.2]} c={['#d8402a', '#2f6aa8', '#e8b22a', '#2a8a4a', '#f2f2f2'][i % 5]} />
              <Box p={[0, 0.3, 0.75]} s={[0.5, 0.4, 0.35]} c="#3a3a3a" />
            </group>
          );
        })}
    </group>
  );
};
void SW_L;

// ------------------------------------------------------------------ ปอยส่างลอง: the novices on shoulders, the parasols
const SangLongBoy: React.FC<{t: number; i: number}> = ({t, i}) => (
  <group>
    {/* the carrier */}
    <Walker step={t * 1.3 + i * 0.4} i={i + 4} />
    {/* the boy on his shoulders in pink and gold, the flower headdress */}
    <group position={[0, 1.75, 0]}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <capsuleGeometry args={[0.17, 0.3, 4, 8]} />
        <meshStandardMaterial color={i % 2 ? '#e0569a' : '#d8406a'} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <sphereGeometry args={[0.13, 10, 8]} />
        <meshStandardMaterial color="#d9b08c" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.02, 0]} castShadow>
        <coneGeometry args={[0.17, 0.42, 8]} />
        <meshStandardMaterial color="#e8b22a" roughness={0.6} metalness={0.2} />
      </mesh>
    </group>
    {/* the golden parasol held over him */}
    <Box p={[0.32, 2.4, -0.1]} s={[0.04, 1.6, 0.04]} c="#7a5a3a" />
    <mesh position={[0.32, 3.2, -0.1]} castShadow>
      <coneGeometry args={[0.7, 0.3, 12]} />
      <meshStandardMaterial color="#e8b22a" roughness={0.6} />
    </mesh>
  </group>
);
const SangLong: React.FC<{t: number}> = ({t}) => {
  const k = beatK('sanglong', t);
  if (k < -0.1 || k > 1.12) return null;
  return (
    <group>
      {Array.from({length: SL_BOYS}, (_, i) => {
        const p = slAt(i, t, SL_BOYS, 1.6, 0.8);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.3}>
            <SangLongBoy t={t} i={i} />
          </group>
        ) : null;
      })}
      {Array.from({length: SL_FOLK}, (_, i) => {
        const p = slAt(i, t, SL_FOLK, 0.5, 0.0);
        const s = i % 2 ? 0.3 : -0.3;
        return p ? (
          <group key={i} position={[p.x + Math.cos(p.rot) * s, 0, p.z - Math.sin(p.rot) * s]} rotation-y={p.rot} scale={0.28}>
            <Walker step={t * 1.4 + i * 0.29} i={i} />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: จองพารา on the shore, the callback in the mist
const ChongPara: React.FC<{t: number}> = ({t}) => {
  const k = paraK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {PARA_SHORE.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} scale={[0.9, 0.9 * k, 0.9]}>
          <JongPara glow={k} t={t} i={i} />
        </group>
      ))}
    </group>
  );
};
const Callback: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => {
  const k = callbackK(t);
  if (k < 0.02) return null;
  const y0 = terrainH(CALLBACK_AT[0], CALLBACK_AT[1]);
  return (
    <group>
      {/* the cover's legend giant come back: it rises out of the mist at the valley's edge and stands over the night town */}
      <group position={[CALLBACK_AT[0], y0 - (1 - k) * CALLBACK_S * 2.6, CALLBACK_AT[1]]} rotation-y={Math.PI * 1.2} scale={CALLBACK_S}>
        <WildElephant trunk={0.5 + 0.35 * smooth((t - 55.0) / 1.2)} step={0} ears={Math.sin(t * 1.4)} />
      </group>
      {/* soft moonlight on it (a key from the town side, so it reads against the dark ridge); fades in with it */}
      <pointLight position={[CALLBACK_AT[0] - 4, y0 + 10, CALLBACK_AT[1] - 8]} color="#b9c8ff" intensity={60 * k} distance={40} decay={2} />
    </group>
  );
};

export const MaeHongSonLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => {
  const glow = Math.max(night, paraK(t) * 0.6);
  return (
    <group>
      <Lake night={night} glow={glow} />
      <Hero t={t} />
      <Camp t={t} Y={Y} />
      {t > 8.0 && t < 15.4 && <Caravan t={t} />}
      <Temples Y={Y} glow={glow} />
      <KongMu t={t} Y={Y} glow={glow} terrainH={terrainH} />
      {t > 19.6 && t < 25.8 && <Mueang t={t} />}
      <Airport t={t} Y={Y} />
      <Switchback t={t} Y={Y} terrainH={terrainH} />
      {t > 43.4 && t < 49.8 && <SangLong t={t} />}
      <ChongPara t={t} />
      <Callback t={t} terrainH={terrainH} />
      <Mist t={t} />
    </group>
  );
};
