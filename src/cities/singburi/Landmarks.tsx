import React from 'react';
import {HipRoof} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Walker} from '../nan/figures';
import {
  CARRIERS, CASTERS, COLUMN_MEN, DEFENDERS, FAIR_CROWD, FISH_BOATS, FORTS, GATHER, JAR_BOATS, KILN_AT, POSTS, POTTERS, RACKS,
  STALLS, STORMERS, TOWN_BOATS, baseK, beatK, breachK, buffaloAt, burmeseAt, cannonK, carrierAt, casterAt, crackK, defenderAt,
  fairCrowdAt, festK, fishBoatAt, fishK, fortAt, gatherAt, hash, heroPose, isGate, jarBoatAt, kilnsWorkK, monumentK, palisadeK,
  postAt, potterAt, replicaK, SALLY, sallyAt, smooth, stormerAt, townBoatAt, townBuildK, townHallK,
} from './actors';
import {BronzeGlow, HeroGroup, Monument} from './hero';
import {HOUSES2, SHOPS} from './places';
import {CAMP, CAMP_R, COVER_AT, COVER_S, FOUNDRY, KILNS, LANDING, MAE_LA_FISH, MONUMENT, OLD_HALL, PHO_KAO_TON, PHRA_NON} from './places';

const GILT = '#c9a046';
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
/** a person at the clip's people scale (Nan's walker, ~0.55 units tall) */
const Person: React.FC<{x: number; z: number; rot: number; i: number; step?: number; load?: boolean; spear?: boolean; s?: number}> = ({
  x, z, rot, i, step = 0, load, spear, s = 0.33,
}) => (
  <group position={[x, 0, z]} rotation-y={rot} scale={s}>
    <Walker step={step} i={i} load={load} spear={spear} still={step === 0} />
  </group>
);
/** grey smoke that rises and thins (standard material: it never blooms) */
const Smoke: React.FC<{u: number; r: number; c?: string}> = ({u, r, c = '#9a948a'}) =>
  u > 0.02 && u < 0.98 ? (
    <mesh position={[0, r * (0.6 + 3.2 * u), 0]} scale={r * (0.5 + 1.4 * u)}>
      <sphereGeometry args={[1, 9, 7]} />
      <meshStandardMaterial color={c} roughness={1} transparent opacity={0.5 * (1 - u)} depthWrite={false} />
    </mesh>
  ) : null;
/** a small wooden boat facing +z */
const Boat: React.FC<{len?: number; c?: string; load?: 'jars' | 'people' | 'none'; t: number; i: number}> = ({len = 1.1, c = '#6a4a2a', load = 'none', t, i}) => (
  <group>
    <mesh position={[0, 0.1, 0]} scale={[0.26, 0.12, len / 2]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.8} side={2} />
    </mesh>
    {load === 'jars' &&
      [-0.25, 0, 0.25].map((dz) => (
        <mesh key={dz} position={[0, 0.2, dz]} castShadow>
          <sphereGeometry args={[0.11, 8, 6]} />
          <meshStandardMaterial color="#6b4a2c" roughness={0.75} />
        </mesh>
      ))}
    {load === 'people' && <Box p={[0, 0.3, -0.1]} s={[0.36, 0.06, 0.5]} c="#c9a46a" />}
    <group position={[0, 0.06, -len * 0.38]} scale={0.26}>
      <Walker step={0} i={i + 2} still />
      <mesh position={[0.45, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 4 + i) * 0.3}>
        <boxGeometry args={[0.06, 1.5, 0.08]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
    </group>
  </group>
);

// ------------------------------------------------------------------ the cover: the eleven heroes at legend scale
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.0) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    // it shrinks into the plain over 2.5-3.5 s (a deep sink would show below the tile's slab)
    <group position={[COVER_AT[0], -(1 - h.k) * COVER_S * 0.4, COVER_AT[1]]} scale={COVER_S * h.k}>
      <HeroGroup raise={h.raise} step={h.step} sway={h.sway} fig={1.5} />
    </group>
  );
};

// ------------------------------------------------------------------ วัดพระนอนจักรสีห์: the 47 m reclining image (drawn ~9x)
const PhraNon: React.FC = () => (
  <group position={[PHRA_NON[0], 0, PHRA_NON[1]]}>
    <Box p={[0, 0.08, 0]} s={[3.2, 0.16, 1.5]} c="#d9d0bf" />
    {/* the image lies head to the east, facing north: a long body on its right side, the head on the right hand */}
    <mesh position={[-0.15, 0.42, 0.05]} rotation-z={Math.PI / 2} scale={[0.34, 2.3, 0.3]} castShadow>
      <capsuleGeometry args={[0.5, 0.8, 4, 10]} />
      <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.1} />
    </mesh>
    <mesh position={[1.15, 0.55, 0.0]} scale={[0.2, 0.22, 0.2]} castShadow>
      <sphereGeometry args={[1, 12, 10]} />
      <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.1} />
    </mesh>
    <mesh position={[1.15, 0.82, 0.0]} castShadow>
      <coneGeometry args={[0.07, 0.2, 8]} />
      <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.1} />
    </mesh>
    {/* the viharn: white posts and a long red-and-green roof over the image, open at the sides */}
    {[-1.4, -0.7, 0, 0.7, 1.4].map((x) =>
      [-0.62, 0.62].map((z) => <Box key={`${x}${z}`} p={[x, 0.55, z]} s={[0.1, 0.95, 0.1]} c="#f1ece2" />),
    )}
    <group position={[0, 1.02, 0]}>
      <HipRoof w={3.3} l={1.5} h={0.6} color="#9b3a2a" />
    </group>
  </group>
);

// ------------------------------------------------------------------ the kilns of แม่น้ำน้อย
const Kilns: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const work = kilnsWorkK(Y);
  const near = t < 9;
  // the year jumps 2243 -> 2301 at the 7.4 s cut, which would drop the working kiln's people, jars, boats and smoke in one
  // frame; they shrink away over the beat's last second instead (tied to the clip time, not the year)
  const out = 1 - smooth((t - 6.4) / 1.0);
  const live = near ? out : 1;
  return (
    <group>
      {KILN_AT.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation-y={0.4 + Math.PI / 2}>
          {/* a long brick cross-draught kiln, a low humped mound with its chimney at the back */}
          <mesh position={[0, 0.0, 0]} scale={[0.24, 0.14, 0.5]} castShadow receiveShadow>
            <sphereGeometry args={[1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={work > 0.5 || near ? '#86553d' : '#7d6a52'} roughness={1} flatShading />
          </mesh>
          {/* the firing mouth at the front, dark */}
          <Box p={[0, 0.05, 0.49]} s={[0.12, 0.08, 0.04]} c="#2a1c14" />
          <Box p={[0, 0.14, -0.47]} s={[0.12, 0.28, 0.12]} c="#7a4630" />
          {near && work > 0.5 && live > 0.02 && (
            <group position={[0, 0.28, -0.47]} scale={live}>
              {[0, 1, 2].map((j) => (
                <Smoke key={j} u={((t * 0.45 + i * 0.17 + j / 3) % 1)} r={0.12} />
              ))}
            </group>
          )}
        </group>
      ))}
      {/* the jars stacked on the bank, waiting for the boats */}
      {work > 0.3 &&
        live > 0.02 &&
        Array.from({length: 14}, (_, j) => (
          <mesh key={j} position={[KILNS[0] - 1.0 + (j % 7) * 0.3, 0.12 * live, KILNS[1] + 1.4 + Math.floor(j / 7) * 0.28]} scale={live} castShadow>
            <sphereGeometry args={[0.12, 8, 6]} />
            <meshStandardMaterial color={j % 3 ? '#6b4a2c' : '#86603a'} roughness={0.75} />
          </mesh>
        ))}
      {near &&
        work > 0.5 &&
        live > 0.02 &&
        Array.from({length: POTTERS}, (_, i) => {
          const p = potterAt(i, t);
          return <Person key={i} x={p.x} z={p.z} rot={p.rot} i={i} step={t * 1.6 + i * 0.3} load={p.load} s={0.33 * live} />;
        })}
      {near &&
        live > 0.02 &&
        Array.from({length: JAR_BOATS}, (_, i) => {
          const p = jarBoatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot} scale={live}>
              <Boat t={t} i={i} load="jars" len={1.2} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the camp of Bang Rachan
const Temple: React.FC = () => (
  <group position={[PHO_KAO_TON[0], 0, PHO_KAO_TON[1]]}>
    <Box p={[0, 0.25, 0]} s={[0.7, 0.5, 1.1]} c="#e9e1d0" />
    <group position={[0, 0.5, 0]}>
      <HipRoof w={0.8} l={1.2} h={0.4} color="#8a3a2a" />
    </group>
    {/* the bodhi trees of the temple's name */}
    {[[-0.9, -0.5], [0.9, -0.4], [-0.8, 0.8], [0.85, 0.75]].map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <Box p={[0, 0.2, 0]} s={[0.08, 0.4, 0.08]} c="#5a4030" />
        <mesh position={[0, 0.55, 0]} castShadow>
          <icosahedronGeometry args={[0.36, 0]} />
          <meshStandardMaterial color="#2f6a3a" roughness={1} flatShading />
        </mesh>
      </group>
    ))}
  </group>
);
const Palisade: React.FC<{k: number; lean: number}> = ({k, lean}) => {
  if (k < 0.02) return null;
  return (
    <group>
      {Array.from({length: POSTS}, (_, i) => {
        if (isGate(i)) return null;
        const [x, z] = postAt(i);
        const a = (i / POSTS) * Math.PI * 2;
        // the posts on the north side, where the eighth assault goes over, lean inward
        const north = Math.max(0, -Math.cos(a));
        const tip = lean * north * 0.9;
        return (
          <group key={i} position={[x, 0, z]} rotation-y={a} rotation-x={-tip}>
            <mesh position={[0, 0.32 * k, 0]} scale={[1, k, 1]} castShadow>
              <cylinderGeometry args={[0.05, 0.065, 0.64, 5]} />
              <meshStandardMaterial color="#7a5a34" roughness={1} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
const Camp: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = palisadeK(t, Y);
  const active = t > 6.6 && t < 26.6;
  return (
    <group>
      <Palisade k={k} lean={breachK(t) * (t < 26.6 ? 1 : 0)} />
      {active &&
        k > 0.3 &&
        Array.from({length: DEFENDERS}, (_, i) => {
          const d = defenderAt(i, t);
          const fall = beatK('fall', t);
          const hide = smooth((fall - 0.72) / 0.12);
          if (hide > 0.98) return null;
          return <Person key={i} x={d.x} z={d.z} rot={d.rot + Math.PI} i={i} spear={i % 3 === 0} s={0.33 * (1 - hide)} />;
        })}
      {t > 7 && t < 16 &&
        Array.from({length: SALLY}, (_, i) => {
          const p = sallyAt(i, t);
          if (!p) return null;
          return <Person key={`s${i}`} x={p.x} z={p.z} rot={p.rot} i={i + 5} step={t * 2.4 + i * 0.5} spear={i % 2 === 0} />;
        })}
      {active &&
        Array.from({length: GATHER}, (_, i) => {
          const g = gatherAt(i, t);
          if (!g || g.fade < 0.02) return null;
          return <Person key={i} x={g.x} z={g.z} rot={g.rot} i={i + 3} step={t * 1.8 + i * 0.4} load={i % 3 === 0} s={0.33 * g.fade} />;
        })}
    </group>
  );
};
const Columns: React.FC<{t: number}> = ({t}) => {
  if (t < 7.4 || t > 16.2) return null;
  return (
    <group>
      {[0, 1].map((c) =>
        Array.from({length: COLUMN_MEN}, (_, i) => {
          const p = burmeseAt(c, i, t);
          if (!p) return null;
          return (
            <group key={`${c}${i}`}>
              <Person x={p.x} z={p.z} rot={p.rot} i={i} step={t * 2 + i * 0.37} spear />
              {/* every fourth man carries the column's banner (a tall pole, a red cloth that streams in the wind) */}
              {i % 4 === 1 && (
                <group position={[p.x, 0, p.z]} rotation-y={p.rot}>
                  <mesh position={[0.1, 0.5, 0]}>
                    <cylinderGeometry args={[0.012, 0.012, 1.0, 5]} />
                    <meshStandardMaterial color="#5a3a22" />
                  </mesh>
                  <mesh position={[0.1, 0.88, -0.13]} rotation-y={Math.sin(t * 5 + i) * 0.25}>
                    <boxGeometry args={[0.01, 0.2, 0.26]} />
                    <meshStandardMaterial color={c ? '#b8322a' : '#c9a23a'} roughness={0.9} side={2} />
                  </mesh>
                </group>
              )}
            </group>
          );
        }),
      )}
      {/* dust where the assault meets the palisade */}
      {[0, 1].map((c) => {
        const p = burmeseAt(c, 0, t);
        if (!p || p.push < 0.85) return null;
        return (
          <group key={c} position={[p.x, 0, p.z]}>
            <Smoke u={(t * 0.8 + c * 0.4) % 1} r={0.35} c="#c8b48a" />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ cannon: cast in the yard, and it cracks
const Cannon: React.FC<{t: number}> = ({t}) => {
  const k = cannonK(t);
  if (k < -0.1 || k > 1.08) return null;
  const pour = smooth(k / 0.12) * (1 - smooth((k - 0.45) / 0.1));
  const barrel = smooth((k - 0.4) / 0.12);
  const crack = crackK(t);
  return (
    <group position={[FOUNDRY[0], 0, FOUNDRY[1]]}>
      {/* the clay furnace and its crucible */}
      <mesh position={[-0.55, 0.22, -0.2]} castShadow>
        <cylinderGeometry args={[0.2, 0.28, 0.45, 10]} />
        <meshStandardMaterial color="#8a5a3a" roughness={1} emissive="#ff7a2a" emissiveIntensity={0.35 * pour} />
      </mesh>
      <group position={[-0.55, 0.45, -0.2]}>
        {[0, 1].map((j) => (
          <Smoke key={j} u={(t * 0.5 + j * 0.5) % 1} r={0.12} />
        ))}
      </group>
      {/* the fire under the crucible (self-lit, small) and the metal running down into the mould */}
      {pour > 0.02 && (
        <mesh position={[-0.55, 0.06, -0.2]} scale={[0.32, 0.1 + 0.06 * Math.sin(t * 9), 0.32]}>
          <sphereGeometry args={[1, 10, 6]} />
          <meshBasicMaterial color="#ff8a2a" toneMapped={false} transparent opacity={0.85 * pour} />
        </mesh>
      )}
      {pour > 0.1 && (
        <mesh position={[-0.25, 0.32, -0.08]} rotation-z={-0.9} scale={[1, pour, 1]}>
          <cylinderGeometry args={[0.03, 0.03, 0.62, 6]} />
          <meshBasicMaterial color="#ffa040" toneMapped={false} />
        </mesh>
      )}
      {/* the mould in its pit */}
      <mesh position={[0.1, 0.05, 0.05]} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.16, 0.2, 1.0, 10]} />
        <meshStandardMaterial color="#6a4a32" roughness={1} emissive="#ff8a3a" emissiveIntensity={0.3 * pour} />
      </mesh>
      {/* the barrel out of the mould, bronze; a dark split opens along it and it sags apart */}
      {barrel > 0.02 &&
        [-1, 1].map((s) => (
          <mesh key={s} position={[0.1 + s * 0.25 + s * crack * 0.06, 0.2, 0.6]} rotation-z={Math.PI / 2 + s * crack * 0.12} scale={[1, barrel, 1]} castShadow>
            <cylinderGeometry args={[0.1 + (s < 0 ? 0.02 : 0), 0.12, 0.5, 10]} />
            <meshStandardMaterial color="#8a6a42" roughness={0.6} metalness={0.1} />
          </mesh>
        ))}
      {crack > 0.02 && crack < 0.99 && (
        <group position={[0.1, 0.25, 0.6]}>
          <Smoke u={crack} r={0.25} />
        </group>
      )}
      {Array.from({length: CASTERS}, (_, i) => {
        const c = casterAt(i, t);
        return <Person key={i} x={c.x - FOUNDRY[0]} z={c.z - FOUNDRY[1]} rot={c.rot} i={i} step={c.work * 0.15} />;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ fall: Suki's forts, the eighth assault, นายทองเหม็น
const Fall: React.FC<{t: number}> = ({t}) => {
  if (t < 19.6 || t > 27.2) return null;
  const b = buffaloAt(t);
  return (
    <group>
      {Array.from({length: FORTS}, (_, i) => {
        const f = fortAt(i, t);
        if (!f || f.up < 0.02) return null;
        return (
          <group key={i} position={[f.x, 0, f.z]} scale={[1, f.up, 1]}>
            {Array.from({length: 16}, (_, j) => {
              const a = (j / 16) * Math.PI * 2;
              return (
                <mesh key={j} position={[Math.sin(a) * 0.7, 0.3, Math.cos(a) * 0.7]} castShadow>
                  <cylinderGeometry args={[0.04, 0.05, 0.6, 5]} />
                  <meshStandardMaterial color="#6a4a2e" roughness={1} />
                </mesh>
              );
            })}
            <Box p={[0, 0.35, 0]} s={[0.4, 0.7, 0.4]} c="#7a5a3a" />
            <mesh position={[0, 0.85, 0]} rotation-y={Math.PI / 4}>
              <coneGeometry args={[0.4, 0.3, 4]} />
              <meshStandardMaterial color="#5a3a24" />
            </mesh>
          </group>
        );
      })}
      {Array.from({length: STORMERS}, (_, i) => {
        const p = stormerAt(i, t);
        if (!p) return null;
        return <Person key={i} x={p.x} z={p.z} rot={p.rot} i={i} step={t * 2.2 + i * 0.4} spear />;
      })}
      {b && b.fade > 0.02 && (
        <group position={[b.x, 0, b.z]} rotation-y={b.rot - Math.PI / 2} scale={0.42 * b.fade}>
          {/* the buffalo, nose to +x, at a charge; the rider astride with two swords up */}
          <mesh position={[0, 0.65, 0]} scale={[1.0, 0.52, 0.58]} castShadow>
            <sphereGeometry args={[0.75, 8, 6]} />
            <meshStandardMaterial color="#39302b" roughness={1} />
          </mesh>
          <mesh position={[0.75, 0.75, 0]} scale={[0.45, 0.42, 0.42]} castShadow>
            <sphereGeometry args={[0.62, 8, 6]} />
            <meshStandardMaterial color="#332a25" />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.95, 1.0, s * 0.32]} rotation-x={s * 0.6} rotation-z={-0.65}>
              <coneGeometry args={[0.08, 0.58, 6]} />
              <meshStandardMaterial color="#ded2b2" />
            </mesh>
          ))}
          {[-0.48, 0.48].flatMap((lx) =>
            [-0.28, 0.28].map((lz, i) => {
              const leg = Math.sin(t * 12 + i * 1.6 + lx) * 0.4;
              return (
                <mesh key={`${lx}${lz}`} position={[lx, 0.26, lz]} rotation-z={leg} castShadow>
                  <cylinderGeometry args={[0.08, 0.1, 0.55, 6]} />
                  <meshStandardMaterial color="#2d2723" />
                </mesh>
              );
            }),
          )}
          <group position={[0, 0.95, 0]} rotation-y={Math.PI / 2} scale={0.6}>
            <Walker step={0} i={1} still />
          </group>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.1, 2.0, s * 0.25]} rotation-x={s * 0.3}>
              <boxGeometry args={[0.04, 0.7, 0.04]} />
              <meshStandardMaterial color="#d8d8d0" roughness={0.6} />
            </mesh>
          ))}
        </group>
      )}
      {/* dust over the breach as the eighth assault goes in */}
      {[0, 1, 2].map((j) => {
        const u = (beatK('fall', t) - 0.58 - j * 0.08) / 0.35;
        return (
          <group key={j} position={[CAMP[0] + (j - 1) * 0.8, 0, CAMP[1] - CAMP_R * 0.8]}>
            <Smoke u={u} r={0.5} c="#c8b48a" />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ town (2439): the boats come to บางพุทรา

const Town: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const hk = townHallK(t, Y);
  return (
    <group>
      {t > 25 && t < 31.6 &&
        Array.from({length: TOWN_BOATS}, (_, i) => {
          const p = townBoatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot}>
              <Boat t={t} i={i} load="people" len={1.3} c={i % 2 ? '#7a5030' : '#5e4028'} />
            </group>
          );
        })}
      {/* the government's first buildings on the bank: the old provincial hall, a long wooden building, and the landing */}
      {hk > 0.02 && (
        <group position={[OLD_HALL[0] - 1.0, 0, OLD_HALL[1] - 0.2]} scale={[1, hk, 1]}>
          {/* the provincial office: a long two-storey timber building, white, on posts, its veranda to the river */}
          <Box p={[0, 0.4, 0]} s={[2.0, 0.8, 0.8]} c="#f1eadb" />
          <Box p={[0, 0.42, 0.46]} s={[2.0, 0.04, 0.14]} c="#c9b28a" />
          <group position={[0, 0.8, 0]}>
            <HipRoof w={2.2} l={1.0} h={0.45} color="#9b3a2a" />
          </group>
          <mesh position={[1.3, 0.75, 0.6]}>
            <cylinderGeometry args={[0.015, 0.015, 1.5, 5]} />
            <meshStandardMaterial color="#e8e4dc" />
          </mesh>
          <Box p={[1.42, 1.38, 0.6]} s={[0.24, 0.15, 0.01]} c="#b8322a" />
        </group>
      )}
      {townBuildK(t, Y, 0.0, 0.25) > 0.02 && (
        <group scale={[townBuildK(t, Y, 0.0, 0.25), 1, 1]} position={[6.15, 0, LANDING[1]]}>
          <Box p={[0, 0.06, 0]} s={[1.1, 0.06, 0.45]} c="#8a6a44" />
        </group>
      )}
      {HOUSES2.map(([x, z], i) => {
        const u = townBuildK(t, Y, 0.4 + i * 0.07, 0.22);
        if (u < 0.02) return null;
        return (
          <group key={`h${i}`} position={[x, 0, z]} scale={[1, u, 1]}>
            <Box p={[0, 0.2, 0]} s={[0.5, 0.26, 0.42]} c="#9a7552" />
            <Box p={[0, 0.03, 0]} s={[0.54, 0.06, 0.46]} c="#6a5038" />
            <group position={[0, 0.33, 0]}>
              <HipRoof w={0.6} l={0.5} h={0.26} color={i % 2 ? '#5e4430' : '#7a5438'} />
            </group>
          </group>
        );
      })}
      {/* the first row of wooden shophouses on the bank above the landing, going up one after another */}
      {SHOPS.map(([x, z], i) => {
        const u = townBuildK(t, Y, 0.22 + i * 0.07, 0.22);
        if (u < 0.02) return null;
        return (
          <group key={i} position={[x, 0, z]} scale={[1, u, 1]}>
            <Box p={[0, 0.17, 0]} s={[0.55, 0.34, 0.45]} c={i % 2 ? '#a07850' : '#8c6a48'} />
            <group position={[0, 0.34, 0]}>
              <HipRoof w={0.62} l={0.52} h={0.22} color={i % 3 ? '#6b4a34' : '#7a3a2a'} />
            </group>
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ fish: the snakehead of Mae La
const Fish: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = fishK(Y);
  if (k < 0.02) return null;
  const close = t > 37 && t < 45;
  return (
    <group>
      {RACKS.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} scale={[1, k, 1]}>
          {[-0.2, 0.2].map((dx) => (
            <Box key={dx} p={[dx, 0.18, 0]} s={[0.04, 0.36, 0.04]} c="#7a5a34" />
          ))}
          <Box p={[0, 0.34, 0]} s={[0.46, 0.03, 0.3]} c="#8a6a44" />
          {[-0.12, 0, 0.12].map((dx) => (
            <Box key={dx} p={[dx, 0.37, 0]} s={[0.08, 0.02, 0.22]} c="#b07a4a" />
          ))}
        </group>
      ))}
      {close &&
        Array.from({length: FISH_BOATS}, (_, i) => {
          const p = fishBoatAt(i, t);
          return (
            <group key={i} position={[p.x, 0.02, p.z]} rotation-y={p.rot}>
              <Boat t={t} i={i} len={0.9} />
              {/* the cast net spreading over the water beside the boat */}
              {p.cast > 0.1 && (
                <mesh position={[0.5, 0.06, 0.1]} rotation-x={-Math.PI / 2} scale={0.1 + p.cast * 0.28}>
                  <circleGeometry args={[1, 12]} />
                  <meshStandardMaterial color="#d8d2c0" roughness={1} transparent opacity={0.55} depthWrite={false} />
                </mesh>
              )}
            </group>
          );
        })}
      {close &&
        Array.from({length: CARRIERS}, (_, i) => {
          const p = carrierAt(i, t);
          return <Person key={i} x={p.x} z={p.z} rot={p.rot} i={i} step={t * 1.6 + i * 0.5} load={p.load} />;
        })}
      {close && <Box p={[MAE_LA_FISH[0] + 3.6, 0.1, MAE_LA_FISH[1] + 1.2]} s={[0.6, 0.2, 0.5]} c="#9a7a4a" />}
    </group>
  );
};

// ------------------------------------------------------------------ the monument, the replica camp, the fair
const Park: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const rise = monumentK(t, Y);
  const base = baseK(t, Y);
  const rep = replicaK(t, Y);
  const fest = festK(t, Y);
  const stay = festK(t, Y, true);
  const n = Math.min(1, night);
  return (
    <group>
      <group position={[MONUMENT[0], 0, MONUMENT[1]]}>
        <BronzeGlow value={0.7 * n}>
          <Monument base={base} rise={rise} />
        </BronzeGlow>
        {/* dusk: warm floodlights from the base onto the figures (front, the camera's side) and a cool rim from the sky behind;
            both ramp with the engine's night, so the light never snaps */}
        {rise > 0.98 && n > 0.01 && (
          <>
            <pointLight position={[-1.2, 0.5, 3.2]} color="#ffb36b" intensity={9 * n} distance={9} decay={1.6} />
            <pointLight position={[1.4, 0.5, 3.0]} color="#ffb36b" intensity={7 * n} distance={9} decay={1.6} />
            <pointLight position={[0, 5.5, -3.5]} color="#a9bcff" intensity={4 * n} distance={10} decay={1.6} />
          </>
        )}
        {/* the park's lamp posts round the base */}
        {rise > 0.98 &&
          Array.from({length: 8}, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + 0.2;
            return (
              <group key={i} position={[Math.cos(a) * 3.0, 0, Math.sin(a) * 3.0]}>
                <mesh position={[0, 0.25, 0]}>
                  <cylinderGeometry args={[0.015, 0.02, 0.5, 5]} />
                  <meshStandardMaterial color="#3a3a3a" />
                </mesh>
                <mesh position={[0, 0.52, 0]}>
                  <sphereGeometry args={[0.055, 8, 6]} />
                  <meshBasicMaterial color={n > 0.05 ? '#ffd39a' : '#e8e2d2'} toneMapped={false} />
                </mesh>
              </group>
            );
          })}
      </group>
      {/* the replica stockade in front of the temple, built in the park */}
      <Palisade k={rep} lean={0} />
      {stay > 0.02 &&
        Array.from({length: FAIR_CROWD}, (_, i) => {
          // a few people stay at the base after the fair thins out (the end card's people scale)
          const k = i % 3 === 0 ? stay : fest;
          if (k < 0.02) return null;
          const [x, z] = fairCrowdAt(i, t);
          return <Person key={i} x={x} z={z} rot={Math.atan2(MONUMENT[0] - x, MONUMENT[1] - z)} i={i} s={0.33 * k} />;
        })}
      {fest > 0.02 &&
        STALLS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} scale={fest}>
            <Box p={[0, 0.16, 0]} s={[0.5, 0.32, 0.4]} c="#d9c8a0" />
            <Box p={[0, 0.42, 0]} s={[0.62, 0.05, 0.52]} c={i % 2 ? '#c0392b' : '#e8b33a'} />
          </group>
        ))}
    </group>
  );
};
void hash;

export const SingBuriLandmarks: React.FC<LandmarkProps> = ({Y, t, night}) => (
  <group>
    <Hero t={t} />
    <PhraNon />
    <Kilns t={t} Y={Y} />
    <Temple />
    <Camp t={t} Y={Y} />
    <Columns t={t} />
    <Cannon t={t} />
    <Fall t={t} />
    <Town t={t} Y={Y} />
    <Fish t={t} Y={Y} />
    <Park t={t} Y={Y} night={night} />
  </group>
);
