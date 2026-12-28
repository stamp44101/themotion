import React from 'react';
import {HipRoof, SmallChedi, Viharn, lathe} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Walker} from '../nan/figures';
import {Dust, SIDES, WarElephant} from '../suphanburi/warElephant';
import {
  BANK_PEOPLE, BATTLE, BRICKS, BUILDERS, BUDDHA_HOME, DAM_WORKERS, FLOCK, FOLK, OPEN_CROWD, SAILORS, VISITORS, aviaryK, bankPersonAt,
  bargeAt, beatK, builderAt, buddhaAt, callbackPose, clamp01, craneK, damWorkerAt, flockAt, folkAt, gateK, heroPose, launchAt,
  openCrowdAt, openK, openingK, pierK, sailorAt, smooth, towBoatAt, viharnK, visitorAt, warAt,
} from './actors';
import {AVIARY, AVIARY_R, BOROMMATHAT, CALLBACK_S, COVER_S, CREST, KHAO_THAMMAMUN, OPENING_BANK, PAK_KHLONG, THAMMAMUN} from './places';

type P = [number, number];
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

// ------------------------------------------------------------------ the openbill stork (นกปากห่าง), unit size, facing +z
// white-grey body, black flight feathers and tail, the dark bill with its gap, long grey-pink legs. Standing ~1.6 tall;
// wingspan ~2.6. `flap` -1..1 beats the wings, `legs` 1 standing, 0 tucked back in flight.
const WHITE = '#e9e7df';
const BLACK = '#22211f';
const Wing: React.FC<{s: number; flap: number; fold: number}> = ({s, flap, fold}) => (
  <group position={[s * 0.14, 1.12, 0.04]} rotation-z={s * (0.06 + flap * (flap > 0 ? 0.14 : 0.38))} scale={[1 - 0.7 * fold, 1, 1]}>
    {/* the inner wing white-grey, the outer flight feathers black, a long broad soaring wing */}
    <mesh position={[s * 0.38, 0, 0]} scale={[0.4, 0.03, 0.14]} castShadow>
      <sphereGeometry args={[1, 14, 6]} />
      <meshStandardMaterial color={WHITE} roughness={0.85} />
    </mesh>
    <mesh position={[s * 0.38, -0.005, -0.08]} scale={[0.38, 0.025, 0.07]} castShadow>
      <sphereGeometry args={[1, 12, 6]} />
      <meshStandardMaterial color={BLACK} roughness={0.85} />
    </mesh>
    <group position={[s * 0.74, 0, 0]} rotation-z={s * flap * 0.2}>
      <mesh position={[s * 0.4, 0, -0.02]} scale={[0.44, 0.025, 0.11]} castShadow>
        <sphereGeometry args={[1, 12, 6]} />
        <meshStandardMaterial color={BLACK} roughness={0.85} />
      </mesh>
    </group>
  </group>
);
export const Stork: React.FC<{flap: number; legs: number; fold?: number}> = ({flap, legs, fold = 0}) => (
  <group>
    {/* body */}
    <mesh position={[0, 1.08, 0]} scale={[0.2, 0.18, 0.36]} castShadow>
      <sphereGeometry args={[1, 14, 10]} />
      <meshStandardMaterial color={WHITE} roughness={0.85} />
    </mesh>
    {/* the black tail */}
    <mesh position={[0, 1.06, -0.36]} rotation-x={-0.3} scale={[0.14, 0.05, 0.14]} castShadow>
      <sphereGeometry args={[1, 10, 6]} />
      <meshStandardMaterial color={BLACK} roughness={0.85} />
    </mesh>
    {/* neck, head, the gapped bill (two mandibles bowed apart) */}
    <mesh position={[0, 1.28, 0.32]} rotation-x={0.55 - (1 - legs) * 0.5} castShadow>
      <cylinderGeometry args={[0.05, 0.08, 0.36, 8]} />
      <meshStandardMaterial color={WHITE} roughness={0.85} />
    </mesh>
    <group position={[0, 1.42 - (1 - legs) * 0.12, 0.44 + (1 - legs) * 0.08]}>
      <mesh castShadow>
        <sphereGeometry args={[0.075, 10, 8]} />
        <meshStandardMaterial color="#d8d6cc" roughness={0.85} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, s * 0.02 - 0.03, 0.16]} rotation-x={Math.PI / 2 + s * 0.12} castShadow>
          <coneGeometry args={[0.03, 0.3, 6]} />
          <meshStandardMaterial color="#4a4038" roughness={0.7} />
        </mesh>
      ))}
    </group>
    <Wing s={-1} flap={flap} fold={fold} />
    <Wing s={1} flap={flap} fold={fold} />
    {/* legs: straight down standing, trailed back in flight */}
    {[-1, 1].map((s) => (
      <group key={s} position={[s * 0.07, 0.94, -0.04]} rotation-x={-(1 - legs) * 1.35}>
        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.022, 0.9, 5]} />
          <meshStandardMaterial color="#b79a92" roughness={0.8} />
        </mesh>
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ the cover
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.2) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    <group>
      <group position={[h.x, h.y, h.z]} rotation-y={h.rot} scale={COVER_S * h.k}>
        <Stork flap={h.flap} legs={h.legs} />
      </group>
      {/* its shadow on the plain, darker as it comes down */}
      <mesh position={[h.x, 0.04, h.z]} rotation-x={-Math.PI / 2} scale={[COVER_S * 0.9 * h.k, COVER_S * 0.35 * h.k, 1]}>
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial color="#000" transparent opacity={0.18 * clamp01(1 - h.y / (COVER_S * 1.2))} depthWrite={false} />
      </mesh>
      {/* the dust it raises as it lands and as it lifts off */}
      <group position={[h.x, 0, h.z]}>
        <Dust u={(t - 1.7) / 1.4} r={0.22 * COVER_S} />
      </group>
    </group>
  );
};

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

// ------------------------------------------------------------------ วัดธรรมามูล: the vihara at the foot of the hill
const Thammamun: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const k = viharnK(t, Y);
  const g = terrainH(THAMMAMUN[0], THAMMAMUN[1]);
  return (
    <group>
      <Viharn pos={[THAMMAMUN[0], g, THAMMAMUN[1]]} k={k} rot={Math.PI / 2} scale={0.5} />
      <SmallChedi pos={[THAMMAMUN[0] + 1.3, g, THAMMAMUN[1] + 0.7]} scale={0.32} k={smooth((k - 0.5) / 0.5)} color="#d9d0bc" />
      {/* the shrine on the hilltop behind (the hill is the temple's name) */}
      <SmallChedi
        pos={[KHAO_THAMMAMUN[0], terrainH(KHAO_THAMMAMUN[0], KHAO_THAMMAMUN[1]), KHAO_THAMMAMUN[1]]}
        scale={0.28}
        k={smooth((k - 0.7) / 0.3)}
        color="#e4dccb"
      />
      {/* brick stacks and timber by the hall while it goes up */}
      {k > 0.02 && k < 0.999 && (
        <group>
          <Box p={[BRICKS[0], terrainH(BRICKS[0], BRICKS[1]) + 0.12, BRICKS[1] - 0.4]} s={[0.5, 0.24, 0.4]} c="#a5543a" />
          <Box p={[THAMMAMUN[0] + 1.1, g + 0.1, THAMMAMUN[1] - 1.3]} s={[0.25, 0.2, 0.7]} c="#8a6a42" />
        </group>
      )}
      {Array.from({length: BUILDERS}, (_, i) => {
        const p = builderAt(i, t);
        return p ? (
          <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.4}>
            <Walker step={t * 1.5 + i * 0.3} i={i} load={p.load} />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the war on the plain (ราว)
const BURMA = {cloth: '#2d3f6e', trim: '#c9a54a', rider: '#3a4f86'};
const RANKS = 12;
/** a column of spearmen two abreast, strung out along the track from z0 in direction dir; every third rank carries banners */
const Column: React.FC<{x: number; z0: number; dir: number; face: number; t: number; moving: boolean; cloth: string; flag: string}> = ({
  x, z0, dir, face, t, moving, cloth, flag,
}) => (
  <group>
    {Array.from({length: RANKS * 2}, (_, i) => {
      const rank = Math.floor(i / 2);
      const side = i % 2 ? 0.3 : -0.3;
      const z = z0 + dir * (rank * 0.85 + (i % 2) * 0.12);
      const banner = rank % 3 === 1;
      return (
        <group key={i} position={[x + side, 0, z]} rotation-y={face} scale={0.4}>
          <Walker step={moving ? t * 1.6 + rank * 0.21 : 0} i={i} spear={!banner} still={!moving} />
          {banner && (
            <group position={[0.35, 0, 0]}>
              <mesh position={[0, 1.9, 0]} castShadow>
                <cylinderGeometry args={[0.03, 0.03, 3.0, 5]} />
                <meshStandardMaterial color="#6b4a2a" roughness={0.9} />
              </mesh>
              <mesh position={[0, 3.0, -0.38 - Math.sin(t * 3 + i) * 0.04]} castShadow>
                <boxGeometry args={[0.04, 0.6, 0.75]} />
                <meshStandardMaterial color={flag} roughness={0.9} />
              </mesh>
              <mesh position={[0, 2.62, -0.38]} castShadow>
                <boxGeometry args={[0.045, 0.16, 0.75]} />
                <meshStandardMaterial color={cloth} roughness={0.9} />
              </mesh>
            </group>
          )}
        </group>
      );
    })}
  </group>
);
const War: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => {
  const d = warAt(t);
  if (d.k < -0.15 || d.k > 1.12) return null;
  const S = 0.7;
  const fade = smooth((d.k + 0.15) / 0.15) * (1 - smooth((d.k - 1.0) / 0.12));
  if (fade < 0.02) return null;
  const x = BATTLE[0];
  const gait = t * (d.charging ? 1.5 : 0.8);
  const stride = d.charging ? 1 : 0.6;
  return (
    <group scale={[1, fade, 1]}>
      <mesh position={[x, 0.03, BATTLE[1]]} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[1.6, 30]} />
        <meshStandardMaterial color="#b9a06a" roughness={1} />
      </mesh>
      {/* Siam (south, facing north) holds; the Burmese (north) come on, meet, turn and go */}
      <group position={[x, 0, d.siamZ]} rotation-y={Math.PI} scale={S}>
        <WarElephant walk={gait} stride={stride} t={t} side={SIDES.siam} swing={d.swing} trunk={-0.7} />
      </group>
      <group position={[x, 0, d.burmaZ]} rotation-y={d.turn} scale={S}>
        <WarElephant walk={gait + 0.5} stride={stride} t={t + 0.7} side={BURMA} swing={d.swing * 0.8} trunk={-0.5} />
      </group>
      {/* each army a column two abreast on the track behind its elephant, banners every few ranks */}
      <Column x={x} z0={d.siamZ + 1.7} dir={1} face={Math.PI} t={t} moving={d.charging} cloth="#9d2a22" flag="#c9a54a" />
      <Column x={x} z0={d.burmaZ - 1.7} dir={-1} face={d.turn > Math.PI / 2 ? Math.PI : 0} t={t} moving={d.charging || d.turn > 0.3} cloth="#2f4a7a" flag="#e8e2d6" />
      {Array.from({length: 8}, (_, i) => {
        const u = ((t + i * 0.16) % 1.2) / 1.2;
        const z = i % 2 ? d.siamZ + 1.4 * S : d.burmaZ - 1.4 * S;
        return (
          <group key={i} position={[x + (i % 3 - 1) * 0.6, 0, z]}>
            <Dust u={d.charging || d.turn > 0.3 ? u : 0} r={0.5 * S} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ หลวงพ่อธรรมจักร: a standing image, the right hand raised
const GOLD = '#c9a54a';
const gold = <meshStandardMaterial color={GOLD} metalness={0.4} roughness={0.55} />;
// the robe's outline, feet to neck (a lathe): narrow at the hem, broad at the shoulders
const ROBE: [number, number][] = [[0, 0], [0.1, 0], [0.13, 0.06], [0.11, 0.3], [0.1, 0.5], [0.13, 0.68], [0.15, 0.76], [0.08, 0.82], [0, 0.83]];
const Buddha: React.FC<{H: number}> = ({H}) => {
  const robe = React.useMemo(() => lathe(ROBE, 14), []);
  return (
    <group scale={H}>
      {/* the lotus pedestal */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.18, 0.1, 14]} />
        {gold}
      </mesh>
      <mesh geometry={robe} position={[0, 0.1, 0]} castShadow>
        {gold}
      </mesh>
      {/* head, the curls' crown and the flame */}
      <mesh position={[0, 1.0, 0]} castShadow>
        <sphereGeometry args={[0.085, 12, 10]} />
        {gold}
      </mesh>
      <mesh position={[0, 1.09, 0]} castShadow>
        <sphereGeometry args={[0.05, 10, 8]} />
        {gold}
      </mesh>
      <mesh position={[0, 1.18, 0]} castShadow>
        <coneGeometry args={[0.03, 0.14, 8]} />
        {gold}
      </mesh>
      {/* the image faces +z, so its own right is -x: the left arm down the side at +x, the RIGHT forearm raised at -x, palm out (ปางห้ามญาติ) */}
      <mesh position={[0.15, 0.62, 0]} rotation-z={0.08} castShadow>
        <cylinderGeometry args={[0.03, 0.035, 0.36, 6]} />
        {gold}
      </mesh>
      <mesh position={[-0.17, 0.8, 0.04]} rotation-z={-0.25} castShadow>
        <cylinderGeometry args={[0.03, 0.035, 0.2, 6]} />
        {gold}
      </mesh>
      <mesh position={[-0.17, 0.82, 0.12]} rotation-x={-1.1} castShadow>
        <cylinderGeometry args={[0.028, 0.03, 0.18, 6]} />
        {gold}
      </mesh>
      <mesh position={[-0.17, 0.92, 0.2]} castShadow>
        <boxGeometry args={[0.06, 0.09, 0.02]} />
        {gold}
      </mesh>
    </group>
  );
};
const BUDDHA_H = 1.2;
const Thammachak: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const b = buddhaAt(t, Y);
  const k = beatK('thammachak', t);
  return (
    <group>
      {b && (
        <group position={[b.x, b.water ? 0.1 : terrainH(b.x, b.z), b.z]} rotation-y={-Math.PI / 2}>
          {b.water && (
            <>
              {/* a bamboo raft under it, and ripples */}
              <Box p={[0, 0.04, 0]} s={[0.7, 0.08, 0.5]} c="#b59a5e" />
              {Array.from({length: 3}, (_, i) => {
                const u = (t * 0.6 + i / 3) % 1;
                return (
                  <mesh key={i} position={[0, 0.02, 0]} rotation-x={-Math.PI / 2} scale={0.4 + u * 0.9}>
                    <ringGeometry args={[0.92, 1, 32]} />
                    <meshBasicMaterial color="#e6f0f4" transparent opacity={0.35 * (1 - u)} depthWrite={false} />
                  </mesh>
                );
              })}
            </>
          )}
          <group position={[0, b.water ? 0.08 : 0, 0]}>
            <Buddha H={BUDDHA_H} />
          </group>
        </group>
      )}
      {k > -0.1 && k < 1.1 && (
        <group>
          {Array.from({length: 3}, (_, i) => {
            const p = towBoatAt(i, t);
            return p ? (
              <group key={i} position={[p.x, 0.14, p.z]} rotation-y={p.rot}>
                <Boat len={1.8} c={i % 2 ? '#6b4325' : '#7d5530'} t={t} rowers={2} />
              </group>
            ) : null;
          })}
          {Array.from({length: BANK_PEOPLE}, (_, i) => {
            const p = bankPersonAt(i, t);
            return p ? (
              <group key={i} position={[p[0], terrainH(p[0], p[1]), p[1]]} rotation-y={-Math.PI / 2} scale={0.4}>
                <Walker step={t * 1.2 + i * 0.3} i={i} still={k < 0.76 || k > 0.94} />
              </group>
            ) : null;
          })}
        </group>
      )}
    </group>
  );
};
void BUDDHA_HOME;

// ------------------------------------------------------------------ วัดปากคลองมะขามเฒ่า: หลวงปู่ศุข and the prince's launch
const Monk: React.FC = () => (
  <group>
    <mesh position={[0, 0.55, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.24, 1.1, 8]} />
      <meshStandardMaterial color="#c8742a" roughness={0.9} />
    </mesh>
    <mesh position={[0, 1.24, 0]} castShadow>
      <sphereGeometry args={[0.14, 10, 8]} />
      <meshStandardMaterial color="#b98a66" roughness={0.9} />
    </mesh>
  </group>
);
const Launch: React.FC<{t: number}> = ({t}) => (
  <group>
    <mesh position={[0, 0.14, 0]} scale={[0.38, 0.18, 1.5]} castShadow>
      <sphereGeometry args={[1, 14, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color="#eeeae0" roughness={0.6} side={2} />
    </mesh>
    <Box p={[0, 0.36, -0.2]} s={[0.5, 0.3, 1.2]} c="#f4f1ea" />
    <Box p={[0, 0.53, -0.2]} s={[0.62, 0.04, 1.4]} c="#7a3e2a" />
    <mesh position={[0, 0.8, 0.25]} castShadow>
      <cylinderGeometry args={[0.07, 0.07, 0.5, 8]} />
      <meshStandardMaterial color="#2b2b2b" roughness={0.6} />
    </mesh>
    {/* smoke from the funnel */}
    {Array.from({length: 5}, (_, i) => {
      const u = (t * 0.7 + i / 5) % 1;
      return (
        <mesh key={i} position={[0, 1.1 + u * 0.9, 0.25 - u * 0.8]} scale={0.1 + u * 0.22}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial color="#9a9690" roughness={1} transparent opacity={0.5 * (1 - u)} depthWrite={false} />
        </mesh>
      );
    })}
    {/* the royal flag at the stern */}
    <Box p={[0, 0.75, -1.25]} s={[0.03, 0.5, 0.03]} c="#5a4a3a" />
    <Box p={[0, 0.92, -1.42]} s={[0.02, 0.16, 0.3]} c="#c9a54a" />
  </group>
);
const PakKhlong: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const k = beatK('suk', t);
  const g = terrainH(PAK_KHLONG[0], PAK_KHLONG[1]);
  const L = launchAt(t);
  return (
    <group>
      {/* the temple at the fork stands from the suk beat on (the counter enters 1895 at its start) */}
      <Viharn pos={[PAK_KHLONG[0] - 0.9, g, PAK_KHLONG[1] + 0.9]} k={smooth((Y - 1894.6) / 0.5)} rot={Math.PI / 4} scale={0.42} />
      {L && (
        <group position={[L.x, 0.06, L.z]} rotation-y={L.rot}>
          <Launch t={t} />
        </group>
      )}
      {k > -0.1 && k < 1.1 && (
        <group>
          <group position={[PAK_KHLONG[0] + 1.4, g, PAK_KHLONG[1] + 0.9]} rotation-y={-Math.PI / 2} scale={0.4}>
            <Monk />
          </group>
          {Array.from({length: SAILORS}, (_, i) => {
            const p = sailorAt(i, t);
            return p ? (
              <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.4}>
                <Walker step={t * 1.6 + i * 0.3} i={i + 3} still={!p.moving} />
              </group>
            ) : null;
          })}
          {Array.from({length: FOLK}, (_, i) => {
            const [x, z] = folkAt(i, t);
            return (
              <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.PI / 2} scale={0.4}>
                <Walker step={0} i={i} still />
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ เขื่อนเจ้าพระยา: 16 gates between 17 piers, the lock
const GATES = 16;
const DAM_H = 0.85;
const crestAt = (u: number): P => [CREST[0][0] + (CREST[1][0] - CREST[0][0]) * u, CREST[0][1] + (CREST[1][1] - CREST[0][1]) * u];
const CREST_LEN = Math.hypot(CREST[1][0] - CREST[0][0], CREST[1][1] - CREST[0][1]);
const CREST_ANG = Math.atan2(CREST[1][0] - CREST[0][0], CREST[1][1] - CREST[0][1]);
/** downstream unit vector, square to the crest (the river runs east-south-east through the gates) */
const DOWN: P = (() => {
  const dx = CREST[1][0] - CREST[0][0];
  const dz = CREST[1][1] - CREST[0][1];
  return [dz / CREST_LEN, -dx / CREST_LEN] as P;
})();
const Dam: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const gk = gateK(Y);
  /** the deck runs out across the crest over the gate years (1955.6-1956.6), ~1.4 s of clip */
  const deck = Math.max(0.001, gk);
  const deckAt = (i: number) => smooth((gk - (i / GATES) * 0.85) / 0.15);
  const crane = craneK(Y);
  const ok = openK(t, Y);
  const fk = openingK(t);
  const anyPier = pierK(0, GATES + 1, Y);
  if (anyPier < 0.02 && crane < 0.02) return null;
  const mid = crestAt(0.5);
  const gw = CREST_LEN / GATES;
  return (
    <group>
      {/* the concrete sill across the riverbed, poured first */}
      {anyPier > 0.02 && (
        <group position={[mid[0], 0, mid[1]]} rotation-y={CREST_ANG} scale={[1, smooth(anyPier * 3), 1]}>
          <Box p={[0, 0.1, 0]} s={[0.9, 0.2, CREST_LEN + 0.2]} c="#bdb8ab" />
        </group>
      )}
      {/* the piers rise from the north bank out */}
      {Array.from({length: GATES + 1}, (_, i) => {
        const pk = pierK(i, GATES + 1, Y);
        if (pk < 0.02) return null;
        const [x, z] = crestAt(i / GATES);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={CREST_ANG} scale={[1, pk, 1]}>
            <Box p={[0, DAM_H / 2, 0]} s={[0.55, DAM_H, 0.09]} c="#d4d0c6" />
            {/* the pier noses, upstream and down */}
            <mesh position={[-0.3, DAM_H / 2, 0]} rotation-y={Math.PI / 4} castShadow>
              <boxGeometry args={[0.07, DAM_H, 0.07]} />
              <meshStandardMaterial color="#cbc7bc" roughness={0.85} />
            </mesh>
          </group>
        );
      })}
      {/* the gates, the deck and the hoist houses on top */}
      {gk > 0.02 && (
        <group>
          {Array.from({length: GATES}, (_, i) => {
            const [x, z] = crestAt((i + 0.5) / GATES);
            const lift = ok * (0.35 + 0.15 * (i % 2));
            return (
              <group key={i} position={[x, 0, z]} rotation-y={CREST_ANG}>
                <group scale={[1, gk, 1]}>
                  <Box p={[-0.05, DAM_H * 0.42 + lift, 0]} s={[0.08, DAM_H * 0.72, gw - 0.1]} c="#5c6e78" />
                </group>
                {/* each hoist house goes up once the deck has reached its gate */}
                {deckAt(i) > 0.02 && (
                  <group position={[0.05, DAM_H + 0.08, 0]} scale={[1, deckAt(i), 1]}>
                    <Box p={[0, 0.1, 0]} s={[0.28, 0.2, gw - 0.12]} c={i % 2 ? '#e8e2d4' : '#ddd6c6'} />
                  </group>
                )}
              </group>
            );
          })}
          {/* the deck and the hoist beam are laid out from the north abutment across the river (never all at once) */}
          <group position={[CREST[0][0], 0, CREST[0][1]]} rotation-y={CREST_ANG} scale={[1, 1, deck]}>
            <Box p={[0.32, DAM_H + 0.04, CREST_LEN / 2]} s={[0.36, 0.08, CREST_LEN + 0.2]} c="#a9a59c" />
            {/* the hoist beam the gates hang from */}
            <Box p={[0.05, DAM_H + 0.32, CREST_LEN / 2]} s={[0.2, 0.08, CREST_LEN]} c="#c9c3b4" />
          </group>
          {/* the navigation lock on the right (south) bank: two walls running with the river */}
          {[-1, 1].map((s) => {
            const a = crestAt(1.06 + s * 0.03);
            return (
              <group key={s} position={[a[0] + DOWN[0] * 0.3, 0, a[1] + DOWN[1] * 0.3]} rotation-y={CREST_ANG + Math.PI / 2}>
                <group scale={[1, gk, 1]}>
                  <Box p={[0, 0.35, 0]} s={[0.12, 0.7, 2.6]} c="#cfcabd" />
                </group>
              </group>
            );
          })}
        </group>
      )}
      {/* the white water through the open gates */}
      {ok > 0.02 &&
        Array.from({length: 40}, (_, i) => {
          const u = (t * 0.8 + hash(i)) % 1;
          const [x, z] = crestAt((i % GATES + 0.5) / GATES);
          return (
            <mesh key={i} position={[x + DOWN[0] * (0.35 + u * 1.8), 0.12, z + DOWN[1] * (0.35 + u * 1.8)]} scale={[0.12 + u * 0.2, 0.03, 0.12 + u * 0.2]}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshStandardMaterial color="#f1f5f7" roughness={0.7} transparent opacity={ok * 0.75 * (1 - u)} depthWrite={false} />
            </mesh>
          );
        })}
      {/* the crane over the works while it builds */}
      {crane > 0.02 && (
        <group position={[CREST[0][0] - DOWN[0] * 1.2 - 0.5, 0, CREST[0][1] - DOWN[1] * 1.2 - 0.3]} scale={[1, crane, 1]}>
          <Box p={[0, 1.3, 0]} s={[0.12, 2.6, 0.12]} c="#e0a52a" />
          <group position={[0, 2.6, 0]} rotation-y={0.9 + Math.sin(t * 0.5) * 0.6}>
            <Box p={[0.9, 0, 0]} s={[2.6, 0.1, 0.1]} c="#e0a52a" />
            <Box p={[-0.5, -0.06, 0]} s={[0.4, 0.26, 0.26]} c="#6f6a60" />
            <Box p={[1.6, -0.7 - Math.sin(t * 1.4) * 0.3, 0]} s={[0.03, 1.3, 0.03]} c="#2b2b2b" />
            <Box p={[1.6, -1.4 - Math.sin(t * 1.4) * 0.3, 0]} s={[0.24, 0.18, 0.24]} c="#8a8478" />
          </group>
        </group>
      )}
      {/* flags along the deck at the opening */}
      {fk > 0.02 &&
        Array.from({length: 9}, (_, i) => {
          const [x, z] = crestAt((i + 0.5) / 9);
          return (
            <group key={i} position={[x, DAM_H + 0.4, z]} scale={[1, fk, 1]}>
              <Box p={[0, 0.25, 0]} s={[0.03, 0.5, 0.03]} c="#6a6a6a" />
              <Box p={[0, 0.42, 0.12]} s={[0.02, 0.16, 0.24]} c={['#b0261c', '#f2f2f2', '#2a3f8a'][i % 3]} />
            </group>
          );
        })}
      {/* the deck lights and the lit gate houses at night */}
      {gk > 0.98 && night > 0.1 &&
        Array.from({length: GATES + 1}, (_, i) => {
          const [x, z] = crestAt(i / GATES);
          return (
            <mesh key={i} position={[x, DAM_H + 0.5, z]}>
              <sphereGeometry args={[0.04, 8, 6]} />
              <meshBasicMaterial color="#ffe2a0" toneMapped={false} transparent opacity={night} />
            </mesh>
          );
        })}
      {gk > 0.98 && night > 0.1 &&
        Array.from({length: GATES}, (_, i) => {
          const [x, z] = crestAt((i + 0.5) / GATES);
          return (
            <mesh key={i} position={[x + DOWN[0] * 0.2, DAM_H + 0.18, z + DOWN[1] * 0.2]} rotation-y={CREST_ANG}>
              <boxGeometry args={[0.02, 0.1, gw * 0.7]} />
              <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={night * 0.9} />
            </mesh>
          );
        })}
    </group>
  );
};
const DamPeople: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const fk = openingK(t);
  const building = Y > 1952.2 && Y < 1956.6;
  return (
    <group>
      {building &&
        Array.from({length: DAM_WORKERS}, (_, i) => {
          const [x, z] = damWorkerAt(i, t);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={0.6} scale={0.4}>
              <Walker step={t * 1.5 + i * 0.3} i={i} load={i % 2 === 0} />
            </group>
          );
        })}
      {fk > 0.02 && (
        <group>
          {/* the royal pavilion and the crowd on the bank */}
          <group position={[OPENING_BANK[0] + 0.3, 0, OPENING_BANK[1] + 0.2]} scale={[1, fk, 1]}>
            {[-1, 1].map((sx) =>
              [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.35, 0.3, sz * 0.25]} s={[0.05, 0.6, 0.05]} c="#e8e2d6" />),
            )}
            <HipRoof w={0.9} l={0.7} h={0.3} y={0.6} color="#c9a54a" />
          </group>
          {Array.from({length: OPEN_CROWD}, (_, i) => {
            const [x, z] = openCrowdAt(i, t);
            return (
              <group key={i} position={[x, 0, z]} rotation-y={0.8} scale={0.38 * fk}>
                <Walker step={0} i={i} still />
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the tug and the rice barges coming to the lock
const Barges: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: 3}, (_, j) => {
      const p = bargeAt(j, t);
      return p ? (
        <group key={j} position={[p.x, 0.06, p.z]} rotation-y={p.rot}>
          {j === 0 ? (
            <group>
              <Box p={[0, 0.12, 0]} s={[0.32, 0.2, 0.7]} c="#2f4a6a" />
              <Box p={[0, 0.3, -0.1]} s={[0.24, 0.18, 0.3]} c="#efe9dc" />
            </group>
          ) : (
            <group>
              <Box p={[0, 0.1, 0]} s={[0.42, 0.18, 0.7]} c="#5a3a22" />
              <mesh position={[0, 0.22, 0]} scale={[0.2, 0.12, 0.32]} castShadow>
                <sphereGeometry args={[1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#7a5a3a" roughness={0.9} />
              </mesh>
            </group>
          )}
        </group>
      ) : null;
    })}
  </group>
);

// ------------------------------------------------------------------ สวนนกชัยนาท: the giant aviary and the stork come back
const Aviary: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const k = aviaryK(Y);
  if (k < 0.02) return null;
  const g = terrainH(AVIARY[0], AVIARY[1]);
  const H = AVIARY_R * 0.75;
  return (
    <group position={[AVIARY[0], g, AVIARY[1]]}>
      <group scale={[1, k, 1]}>
        {/* the net dome on its ring of masts */}
        <mesh scale={[AVIARY_R, H, AVIARY_R]}>
          <sphereGeometry args={[1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#cfd6cc" roughness={0.9} transparent opacity={0.22} side={2} depthWrite={false} />
        </mesh>
        <mesh scale={[AVIARY_R, H, AVIARY_R]}>
          <sphereGeometry args={[1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#6f7a72" roughness={0.9} wireframe />
        </mesh>
        <Box p={[0, H / 2, 0]} s={[0.08, H, 0.08]} c="#6f7a72" />
        {Array.from({length: 10}, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <Box key={i} p={[Math.cos(a) * AVIARY_R, 0.25, Math.sin(a) * AVIARY_R]} s={[0.06, 0.5, 0.06]} c="#6f7a72" />;
        })}
        {/* the pond and the trees inside */}
        <mesh position={[0.3, 0.04, 0.2]} rotation-x={-Math.PI / 2} scale={[0.7, 0.5, 1]}>
          <circleGeometry args={[1, 24]} />
          <meshStandardMaterial color="#4f8fb3" roughness={0.6} />
        </mesh>
        {Array.from({length: 5}, (_, i) => {
          const a = i * 1.3 + 0.4;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.0, 0.35, Math.sin(a) * 1.0]} castShadow>
              <sphereGeometry args={[0.3, 8, 6]} />
              <meshStandardMaterial color="#4c7a3a" roughness={0.9} />
            </mesh>
          );
        })}
      </group>
      {k > 0.9 &&
        Array.from({length: FLOCK}, (_, i) => {
          const [x, y, z] = flockAt(i, t);
          return (
            <group key={i} position={[x - AVIARY[0], y * H, z - AVIARY[1]]} rotation-y={t * 0.8 + i} scale={0.14}>
              <Stork flap={Math.sin(t * 9 + i)} legs={0} />
            </group>
          );
        })}
    </group>
  );
};
const BirdPark: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => {
  const c = callbackPose(t);
  return (
    <group>
      {Array.from({length: VISITORS}, (_, i) => {
        const p = visitorAt(i, t);
        return p ? (
          <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.36}>
            <Walker step={t * 1.4 + i * 0.3} i={i + 2} />
          </group>
        ) : null;
      })}
      {c.k > 0.02 && (
        <group position={[c.x, c.y, c.z]} rotation-y={Math.PI / 2 + 0.3} scale={CALLBACK_S * c.k}>
          <Stork flap={c.flap} legs={c.legs} fold={c.legs * 0.55} />
        </group>
      )}
    </group>
  );
};

/** water laid over the main river's bank strip across a branch's mouth (the engine's bank box runs on unbroken; its top is
 *  0.13, the water's 0.1): the same colour and finish as the engine's rivers */
const Mouth: React.FC<{a: P; b: P; w: number}> = ({a, b, w}) => (
  <mesh position={[(a[0] + b[0]) / 2, 0.11, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])}>
    <boxGeometry args={[w, 0.05, Math.hypot(b[0] - a[0], b[1] - a[1])]} />
    <meshStandardMaterial color="#3f8fc0" roughness={0.5} metalness={0.25} />
  </mesh>
);

export const ChainatLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <Mouth a={[-47.5, -57.55]} b={[-49.1, -57.65]} w={0.55} />
    <Mouth a={[24.2, 19.95]} b={[22.7, 20.45]} w={0.45} />
    <Hero t={t} />
    <Thammamun t={t} Y={Y} terrainH={terrainH} />
    {t > 8.0 && t < 15.4 && <War t={t} terrainH={terrainH} />}
    <Thammachak t={t} Y={Y} terrainH={terrainH} />
    <PakKhlong t={t} Y={Y} terrainH={terrainH} />
    {/* Wat Phra Borommathat's old chedi between the two rivers, there from the start */}
    <SmallChedi pos={[BOROMMATHAT[0], terrainH(BOROMMATHAT[0], BOROMMATHAT[1]), BOROMMATHAT[1]]} scale={0.42} k={1} color="#cdbfa6" />
    <Dam t={t} Y={Y} night={night} />
    <DamPeople t={t} Y={Y} />
    <Barges t={t} />
    <Aviary t={t} Y={Y} terrainH={terrainH} />
    {t > 45 && t < 54 && <BirdPark t={t} terrainH={terrainH} />}
  </group>
);
