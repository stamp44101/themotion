import React from 'react';
import * as THREE from 'three';
import {HipRoof} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Cart, Walker} from '../nan/figures';
import {
  BAN_KHO_HOUSES, BUDDHA, BUDDHA_H, CARVERS, COVER_AT, COVER_S, CROWD, FLAGS, OFFICE, OFFICIALS, PILGRIMS, PROCESSION,
  PROV_CROWD, SETTLE_CARTS, SETTLERS, SQUARE, WORKERS, beatK, buddhaBuild, carverAt, crowdAt, flagAt, flagK, heroPose,
  houseK, imageK, officeK, officialAt, payoffK, pilgrimAt, processionAt, provCrowdAt, provK, salaK, settlerAt, smooth,
  workerAt,
} from './actors';
import {MongkhonBuddha, SandstoneBuddha} from './buddha';
import {BAN_KHO, BUDDHA_FACE, NONG_MEK, SANDSTONE} from './places';

type P = [number, number];
const WATER = '#4f8fb3';
const S_PERSON = 0.4;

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
const NONG_SHAPE = shapeOf(NONG_MEK);
const FlatWater: React.FC<{shape: THREE.Shape; top: number; depth: number}> = ({shape, top, depth}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={WATER} roughness={0.55} metalness={0.1} />
  </mesh>
);

/** a parasol at people scale */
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

/** an Isan house raised on posts, a grass-thatch hip roof; base on y = 0, ~0.8 wide */
const StiltHouse: React.FC<{c?: string; roof?: string}> = ({c = '#8a6a44', roof = '#a8925c'}) => (
  <group>
    {[-1, 1].map((x) =>
      [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.3, 0.2, z * 0.24]} s={[0.06, 0.4, 0.06]} c="#5a4128" />),
    )}
    <Box p={[0, 0.55, 0]} s={[0.7, 0.32, 0.56]} c={c} />
    <HipRoof w={0.86} l={0.7} h={0.36} y={0.71} color={roof} />
  </group>
);

// ------------------------------------------------------------------ the cover: the giant gilt Buddha rising from the paddies
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.0) return null;
  const h = heroPose(t);
  if (h.k < 0.02 || h.rise < 0.02) return null;
  return (
    <group position={[COVER_AT[0], h.y, COVER_AT[1]]} rotation-y={0.12} scale={COVER_S}>
      <MongkhonBuddha glow={h.glow * 0.5} />
    </group>
  );
};

// ------------------------------------------------------------------ ราว 1200-1400: the red sandstone images
const Sandstone: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  if (Y < 640) return null;
  const k = beatK('sandstone', t);
  return (
    <group>
      {SANDSTONE.map(([x, z], i) => {
        const s = imageK(i, t, Y);
        if (s < 0.02) return null;
        return (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={BUDDHA_FACE} scale={[1.3, 1.3 * s, 1.3]}>
            <SandstoneBuddha />
          </group>
        );
      })}
      {k > -0.1 &&
        k < 1.1 &&
        Array.from({length: CARVERS}, (_, i) => {
          const p = carverAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={S_PERSON}>
              <Walker step={p.moving ? t * 1.4 + i * 0.3 : 0} i={i * 2} still={!p.moving} load={p.moving} />
              {!p.moving && (
                <mesh position={[0.28, 1.05 + p.tap * 0.12, 0.25]} rotation-x={0.4 + p.tap * 0.3}>
                  <boxGeometry args={[0.07, 0.45, 0.07]} />
                  <meshStandardMaterial color="#6b4a2a" />
                </mesh>
              )}
            </group>
          );
        })}
      {/* the stone the carriers bring up: a pile below the rise */}
      {k > -0.1 && k < 1.1 && <Box p={[SANDSTONE[0][0] + 2.6, terrainH(SANDSTONE[0][0] + 2.6, SANDSTONE[0][1] + 2.8) + 0.12, SANDSTONE[0][1] + 2.8]} s={[0.6, 0.24, 0.4]} c="#a4553c" />}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2393: บ้านค้อ; 2401: the governor's procession
const BanKho: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y < 1843) return null;
  const sk = beatK('settle', t);
  const ak = beatK('amnat', t);
  const sala = salaK(t, Y);
  return (
    <group>
      {BAN_KHO_HOUSES.map(([x, z], j) => {
        const k = houseK(j, t, Y);
        if (k < 0.02) return null;
        return (
          <group key={j} position={[x, 0, z]} rotation-y={Math.atan2(BAN_KHO[0] - x, BAN_KHO[1] - z)} scale={[1, k, 1]}>
            <StiltHouse c={j % 2 ? '#8a6a44' : '#7a5a3a'} />
          </group>
        );
      })}
      {sk > -0.1 &&
        sk < 1.14 &&
        Array.from({length: SETTLE_CARTS + SETTLERS}, (_, i) => {
          const p = settlerAt(i, t);
          if (!p) return null;
          return i < SETTLE_CARTS ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
              <Cart step={p.moving ? t : 0} />
            </group>
          ) : (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={S_PERSON}>
              <Walker step={p.moving ? t * 1.5 + i * 0.27 : 0} i={i} load={i % 3 === 0} still={!p.moving} />
            </group>
          );
        })}
      {/* the sala in the village's open ground (2401) */}
      {sala > 0.02 && (
        <group position={[BAN_KHO[0], 0, BAN_KHO[1]]} scale={[1, sala, 1]}>
          {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.45, 0.35, z * 0.32]} s={[0.07, 0.7, 0.07]} c="#6b4a2a" />))}
          <Box p={[0, 0.06, 0]} s={[1.05, 0.12, 0.8]} c="#9a7a52" />
          <HipRoof w={1.2} l={0.95} h={0.45} y={0.7} color="#8e4a32" />
        </group>
      )}
      {ak > -0.05 &&
        ak < 1.08 && (
          <group>
            {Array.from({length: PROCESSION}, (_, i) => {
              const p = processionAt(i, t);
              if (!p) return null;
              return (
                <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={S_PERSON}>
                  <Walker step={t * 1.1 + i * 0.3} i={i === 3 ? 4 : i * 2} />
                  {p.parasol && (
                    <group position={[0, 0.6, -0.4]} scale={1.6}>
                      <Parasol c={i === 2 ? '#e8c040' : '#f4efe2'} />
                    </group>
                  )}
                </group>
              );
            })}
            {Array.from({length: CROWD}, (_, i) => {
              const [x, z] = crowdAt(i);
              const k = smooth((ak - (i % 6) * 0.03) / 0.15);
              return (
                <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(BAN_KHO[0] - x, BAN_KHO[1] - z)} scale={S_PERSON * k}>
                  <Walker step={0} i={i} still />
                </group>
              );
            })}
          </group>
        )}
    </group>
  );
};

// ------------------------------------------------------------------ บ้านบุ่ง: the officials, the district office
const Bung: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const ok = officeK(t, Y);
  const k = beatK('bung', t);
  return (
    <group>
      {ok > 0.02 && (
        <group position={[OFFICE[0], 0, OFFICE[1]]} scale={[1, ok, 1]}>
          {/* a long wooden office on a low white base, a red hip roof */}
          <Box p={[0, 0.12, 0]} s={[2.1, 0.24, 1.1]} c="#e9e3d4" />
          <Box p={[0, 0.55, 0]} s={[1.9, 0.62, 0.92]} c="#c9a978" />
          <HipRoof w={2.2} l={1.2} h={0.55} y={0.86} color="#9a3a2a" />
          <Box p={[0, 0.45, 0.48]} s={[0.4, 0.4, 0.04]} c="#5a3a22" />
        </group>
      )}
      {k > -0.05 &&
        k < 1.1 &&
        Array.from({length: OFFICIALS}, (_, i) => {
          const p = officialAt(i, t);
          if (!p) return null;
          return p.cart ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.42}>
              <Cart step={p.moving ? t : 0} />
            </group>
          ) : (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={S_PERSON}>
              <Walker step={p.moving ? t * 1.5 + i * 0.3 : 0} i={i % 2 ? 0 : 4} still={!p.moving} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the statue on Dan Phra Bat (2508), lit at night
const Statue: React.FC<{t: number; Y: number; night: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, night, terrainH}) => {
  const b = buddhaBuild(t, Y);
  const g = terrainH(BUDDHA[0], BUDDHA[1]);
  const k = beatK('buddha', t);
  const H = BUDDHA_H;
  return (
    <group position={[BUDDHA[0], g, BUDDHA[1]]}>
      {/* the terrace on the crown: a white stepped platform, down to the ground on the slope */}
      {Y > 1964.9 && (
        <group>
          <mesh position={[0, -0.3, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[1.25, 1.4, 0.7, 24]} />
            <meshStandardMaterial color="#e9e2d2" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[1.0, 1.1, 0.2, 24]} />
            <meshStandardMaterial color="#f1ebdd" roughness={0.9} />
          </mesh>
        </group>
      )}
      {b.rise > 0.02 && (
        <group position={[0, 0.2, 0]} rotation-y={BUDDHA_FACE} scale={[H, H * b.rise, H]}>
          <MongkhonBuddha glow={night * 1.0} bare={1 - b.gilt} />
        </group>
      )}
      {/* the bamboo scaffold round it while it builds */}
      {b.scaffold > 0.02 && (
        <group scale={[1, b.scaffold, 1]}>
          {Array.from({length: 10}, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <Box key={i} p={[Math.cos(a) * 0.95, H * 0.55, Math.sin(a) * 0.7]} s={[0.04, H * 1.1, 0.04]} c="#b89a5e" />;
          })}
          {[0.3, 0.6, 0.9].map((f) => (
            <mesh key={f} position={[0, H * f, 0]} scale={[0.95, 1, 0.7]}>
              <torusGeometry args={[1, 0.02, 4, 20]} />
              <meshStandardMaterial color="#b89a5e" />
            </mesh>
          ))}
        </group>
      )}
      {k > -0.05 &&
        k < 1.05 &&
        Array.from({length: WORKERS}, (_, i) => {
          const p = workerAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x - BUDDHA[0], 0.2 + p.lift * b.scaffold, p.z - BUDDHA[1]]} rotation-y={p.rot} scale={S_PERSON * 0.8}>
              <Walker step={t * 1.4 + i * 0.4} i={i % 2 ? 0 : 2} load={i % 3 === 0} />
            </group>
          );
        })}
      {/* floodlights at the terrace's edge, aimed up at the image (only at night) */}
      {Y > 1966 &&
        night > 0.05 &&
        [-0.75, 0.75].map((x) => (
          <mesh key={x} position={[x, 0.25, 0.85]}>
            <sphereGeometry args={[0.07, 8, 6]} />
            <meshBasicMaterial color="#fff0c8" toneMapped={false} transparent opacity={night} />
          </mesh>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ 2536: the flags and the crowd at the office
const Province: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const ck = provK(t);
  return (
    <group>
      {Y > 1992.9 &&
        Array.from({length: FLAGS}, (_, i) => {
          const [x, z] = flagAt(i);
          const f = flagK(i, t, Y);
          return (
            <group key={i} position={[x, 0, z]}>
              <Box p={[0, 0.7, 0]} s={[0.035, 1.4, 0.035]} c="#dcdcdc" />
              {f > 0.02 && (
                <group position={[0.16, 0.25 + f * 1.05, 0]} rotation-y={Math.sin(t * 3 + i) * 0.2}>
                  {/* the tricolour: red, white, blue, white, red */}
                  {['#b0261c', '#f2f2f2', '#2a3f8a', '#f2f2f2', '#b0261c'].map((c, j) => (
                    <Box key={j} p={[0, [0.1, 0.06, 0, -0.06, -0.1][j], 0]} s={[0.3, j === 2 ? 0.08 : 0.04, 0.01]} c={c} />
                  ))}
                </group>
              )}
            </group>
          );
        })}
      {ck > 0.02 &&
        Array.from({length: PROV_CROWD}, (_, i) => {
          const [x, z] = provCrowdAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(SQUARE[0] - x, SQUARE[1] - 1.6 - z)} scale={S_PERSON * ck}>
              <Walker step={0} i={i} still />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: the candles round the statue
const Pilgrims: React.FC<{t: number; night: number; terrainH: LandmarkProps['terrainH']}> = ({t, night, terrainH}) => {
  const k = payoffK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {Array.from({length: PILGRIMS}, (_, i) => {
        const p = pilgrimAt(i, t);
        if (!p) return null;
        const y = terrainH(p.x, p.z);
        return (
          <group key={i} position={[p.x, y, p.z]} rotation-y={p.rot} scale={S_PERSON * 0.8 * k}>
            <Walker step={t * 1.2 + i * 0.35} i={i % 2 ? 0 : 4} />
            <mesh position={[0.0, 1.25, 0.32]}>
              <sphereGeometry args={[0.09, 6, 5]} />
              <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={0.4 + night * 0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const AmnatCharoenLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <FlatWater shape={NONG_SHAPE} top={0.1} depth={1.2} />
    <Hero t={t} />
    <Sandstone t={t} Y={Y} terrainH={terrainH} />
    <BanKho t={t} Y={Y} />
    <Bung t={t} Y={Y} />
    <Statue t={t} Y={Y} night={night} terrainH={terrainH} />
    <Province t={t} Y={Y} />
    <Pilgrims t={t} night={night} terrainH={terrainH} />
    {/* the cover's ground: a green paddy field under the giant */}
    {t < 4.2 && (
      <mesh position={[COVER_AT[0], 0.02, COVER_AT[1]]} rotation-x={-Math.PI / 2} scale={[13, 9, 1]} receiveShadow>
        <circleGeometry args={[1, 40]} />
        <meshStandardMaterial color="#9fb062" roughness={1} transparent opacity={1 - smooth((t - 3.0) / 1.0)} depthWrite={false} />
      </mesh>
    )}
  </group>
);
void SQUARE;
