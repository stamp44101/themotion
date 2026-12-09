// The Phichit hero pieces, shared by the style frames (src/styleframes/phichit.tsx) and the city (Landmarks.tsx).
// Chalawan (พญาชาละวัน), the crocodile king of the Krai Thong legend (บทละครนอก เรื่องไกรทอง, ร.2), who lived in a cave
// under the old Nan at Mueang Phichit Kao and kept a magic crystal (แก้ววิเศษ) in his mouth. Cover A1: a crocodile carved
// from a giant teak log. At frame 0 the head and the front half are cut (faceted chisel marks), the hind half is still the
// barked log; a chisel and mallet bite the cut back toward the tail, chips flying; when the last of the log is gone the wood
// turns to a living crocodile: olive skin, the body bends from the log's straight line into an S, the jaw opens on the
// glowing crystal and the tail sweeps. A2: the same crocodile modelled in grey clay and finished as a painted statue (the
// Bueng Si Fai statue). B: a long boat (เรือยาว) adzed out of a log.
import React from 'react';
import * as THREE from 'three';

export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const lerpC = (a: string, b: string, k: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp01(k)).getHexString();

/** a puff that bursts out and fades, self-lit so it reads at noon (chips, dust, spray) */
export const Puff: React.FC<{u: number; seed: number; S: number; color: string; n?: number; up?: number}> = ({u, seed, S, color, n = 10, up = 0.5}) => {
  if (u < 0 || u > 1) return null;
  return (
    <group>
      {Array.from({length: n}, (_, i) => {
        const a = hash(seed * 17 + i) * Math.PI * 2;
        const sp = S * (0.3 + hash(seed * 3 + i) * 0.5);
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * sp * u, (up + hash(seed * 7 + i) * 0.5) * sp * u, Math.sin(a) * sp * u]}
            scale={S * 0.08 * (1 - u) * (0.6 + hash(i + seed) * 0.6)}
          >
            <icosahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color={color} toneMapped={false} transparent opacity={1 - u} />
          </mesh>
        );
      })}
    </group>
  );
};

/** the cover's making, seconds from frame 0 */
export const CROC = {
  /** the carved fraction from the snout back (half done at frame 0, the tail cut by 2.0 s) */
  carve: (t: number) => 0.5 + 0.5 * smooth(t / 2.0),
  /** wood to living crocodile, after the last chip */
  alive: (t: number) => smooth((t - 2.0) / 0.55),
  /** the log's straight line bends into an S */
  bend: (t: number) => smooth((t - 2.05) / 0.7),
  jaw: (t: number) => smooth((t - 2.3) / 0.4),
};

const TEAK = '#9a6236';
const TEAK_CUT = '#c48a52';
const BARK = '#5a3a22';
const SKIN = '#5d6b33';
const SKIN_BELLY = '#c7b77a';
const CLAY = '#9c968c';
const STATUE = '#3f7a3a';

/** half-width of the body at u (0 the snout tip, 1 the tail tip), as a fraction of the length */
const halfW = (u: number) => 1.35 * halfW0(u);
const halfW0 = (u: number) => {
  if (u < 0.05) return 0.022 + u * 0.5;
  if (u < 0.17) return 0.047 + (u - 0.05) * 0.12;
  if (u < 0.24) return 0.061 - (u - 0.17) * 0.05;
  if (u < 0.45) return 0.058 + (u - 0.24) * 0.24;
  if (u < 0.6) return 0.108 - (u - 0.45) * 0.25;
  return Math.max(0.006, 0.07 - (u - 0.6) * 0.16);
};
const halfH = (u: number) => halfW(u) * (u < 0.17 ? 0.45 : u < 0.6 ? 0.62 : 0.85);

export type CrocLook = 'wood' | 'clay' | 'statue';

/**
 * The crocodile at length L, head toward +x, lying on y = 0. `carve` (0-1) is how much is cut, from the snout back; past it
 * the log (wood) or the lump (clay) still stands. `alive` (0-1) turns it to skin; `bend` curves it into an S; `jaw` opens the
 * mouth on the crystal; `t` drives the tail's sweep once alive.
 */
export const Crocodile: React.FC<{
  L: number;
  t: number;
  carve: number;
  alive: number;
  bend: number;
  jaw: number;
  look?: CrocLook;
  tool?: boolean;
}> = ({L, t, carve, alive, bend, jaw, look = 'wood', tool = true}) => {
  const N = 34;
  const raw = look === 'wood' ? TEAK : look === 'clay' ? CLAY : STATUE;
  const cut = look === 'wood' ? TEAK_CUT : CLAY;
  const live = look === 'statue' ? STATUE : SKIN;
  const body = lerpC(raw, live, alive);
  const belly = lerpC(cut, look === 'statue' ? '#d8c98a' : SKIN_BELLY, alive);
  const sweep = alive * Math.sin(t * 2.6) * 0.5;
  // the spine: along -x from the snout, bent sideways (z) into an S when alive, the tail sweeping
  const spine = (u: number): [number, number] => {
    const x = L * (0.5 - u);
    const z = L * (bend * 0.09 * Math.sin(u * Math.PI * 1.6 - 0.4) + (u > 0.55 ? sweep * 0.12 * Math.pow((u - 0.55) / 0.45, 2) : 0));
    return [x, z];
  };
  const ang = (u: number) => {
    const a = spine(Math.max(0, u - 0.01));
    const b = spine(Math.min(1, u + 0.01));
    return Math.atan2(-(b[1] - a[1]), -(b[0] - a[0]));
  };
  const segs = Array.from({length: N}, (_, i) => (i + 0.5) / N);
  const hinge = 0.17;
  const front = clamp01(carve);
  const chipT = t * 6;
  const strike = Math.pow(Math.max(0, Math.sin(t * 10)), 6);
  const facet = look !== 'statue';
  return (
    <group>
      {/* the carved body: faceted lumps along the spine (the chisel marks), the head's lower jaw apart */}
      {segs.map((u, i) => {
        if (u > front || u < hinge) return null;
        const [x, z] = spine(u);
        const w = halfW(u) * L;
        const h = halfH(u) * L;
        const sl = (L / N) * 1.5;
        return (
          <group key={i} position={[x, h * 0.95, z]} rotation-y={ang(u)}>
            <mesh scale={[sl, h, w]} castShadow receiveShadow>
              <icosahedronGeometry args={[1, facet ? 1 : 2]} />
              <meshStandardMaterial color={body} roughness={0.75} flatShading={facet} />
            </mesh>
            <mesh position={[0, -h * 0.45, 0]} scale={[sl * 0.95, h * 0.5, w * 0.85]}>
              <icosahedronGeometry args={[1, 1]} />
              <meshStandardMaterial color={belly} roughness={0.8} flatShading={facet} />
            </mesh>
            {/* the scutes: two rows on the back, one crest down the tail */}
            {u > 0.24 &&
              (u < 0.62 ? [-0.35, 0.35] : [0]).map((s) => (
                <mesh key={s} position={[0, h * 0.92, s * w]} scale={[sl * 0.22, h * (u < 0.62 ? 0.22 : 0.4), w * 0.1]}>
                  <coneGeometry args={[1, 1, 4]} />
                  <meshStandardMaterial color={lerpC(look === 'wood' ? '#7a4a26' : '#7c766c', look === 'statue' ? '#2d5a2a' : '#3e4a22', alive)} roughness={0.7} flatShading />
                </mesh>
              ))}
          </group>
        );
      })}
      {/* the head: upper snout and skull, the lower jaw hinged under the eyes */}
      {front > 0.02 &&
        (() => {
          const [hx, hz] = spine(hinge);
          const a = ang(0.08);
          const hl = L * 0.21;
          const hw = halfW(0.1) * L * 1.2;
          const hh = halfH(0.1) * L * 1.25;
          return (
            <group position={[hx, hh * 1.4, hz]} rotation-y={a}>
              {/* upper jaw */}
              <group rotation-z={jaw * 0.16}>
                <mesh position={[hl * 0.5, hh * 0.25, 0]} scale={[hl * 0.55, hh * 0.75, hw]} castShadow>
                  <icosahedronGeometry args={[1, facet ? 1 : 2]} />
                  <meshStandardMaterial color={body} roughness={0.75} flatShading={facet} />
                </mesh>
                {/* the eyes on top of the skull */}
                {[-1, 1].map((s) => (
                  <group key={s} position={[hl * 0.12, hh * 0.95, s * hw * 0.55]}>
                    <mesh scale={[hh * 0.55, hh * 0.45, hh * 0.45]}>
                      <icosahedronGeometry args={[1, 1]} />
                      <meshStandardMaterial color={body} roughness={0.7} flatShading={facet} />
                    </mesh>
                    {alive > 0.05 && (
                      <mesh position={[hh * 0.25, hh * 0.15, s * hh * 0.18]} scale={hh * 0.28 * alive}>
                        <sphereGeometry args={[1, 8, 6]} />
                        <meshBasicMaterial color={look === 'statue' ? '#f2e6b0' : '#f2c230'} toneMapped={false} />
                      </mesh>
                    )}
                  </group>
                ))}
                {/* upper teeth */}
                {jaw > 0.05 &&
                  Array.from({length: 7}, (_, k) => (
                    <mesh key={k} position={[hl * (0.25 + k * 0.11), -hh * 0.35, (k % 2 ? 1 : -1) * hw * 0.7]} rotation-z={Math.PI}>
                      <coneGeometry args={[hh * 0.12, hh * 0.35, 4]} />
                      <meshStandardMaterial color="#f4efe0" roughness={0.5} />
                    </mesh>
                  ))}
              </group>
              {/* lower jaw, swinging down */}
              <group rotation-z={-jaw * 0.42}>
                <mesh position={[hl * 0.48, -hh * 0.45, 0]} scale={[hl * 0.52, hh * 0.35, hw * 0.9]} castShadow>
                  <icosahedronGeometry args={[1, 1]} />
                  <meshStandardMaterial color={belly} roughness={0.75} flatShading={facet} />
                </mesh>
                {jaw > 0.05 && (
                  <mesh position={[hl * 0.45, -hh * 0.2, 0]} scale={[hl * 0.4, hh * 0.08, hw * 0.65]}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="#b4434a" roughness={0.8} />
                  </mesh>
                )}
              </group>
              {/* the magic crystal (แก้ววิเศษ), glowing in the open mouth */}
              {jaw > 0.1 && (
                <mesh position={[hl * 0.45, -hh * 0.02, 0]} scale={hh * 0.42 * jaw}>
                  <octahedronGeometry args={[1, 0]} />
                  <meshBasicMaterial color="#bff3ff" toneMapped={false} />
                </mesh>
              )}
            </group>
          );
        })()}
      {/* four splayed legs */}
      {[0.27, 0.56].map((u) =>
        u <= front
          ? [-1, 1].map((s) => {
              const [x, z] = spine(u);
              const w = halfW(u) * L;
              const walk = alive * Math.sin(t * 2.6 + (u > 0.4 ? Math.PI : 0) + (s > 0 ? Math.PI : 0)) * 0.25;
              return (
                <group key={`${u}${s}`} position={[x, 0, z]} rotation-y={ang(u) + walk}>
                  <mesh position={[0, w * 0.35, s * w * 1.05]} rotation-x={s * 0.9} scale={[w * 0.32, w * 0.6, w * 0.3]} castShadow>
                    <icosahedronGeometry args={[1, 1]} />
                    <meshStandardMaterial color={body} roughness={0.75} flatShading={facet} />
                  </mesh>
                  <mesh position={[w * 0.12, w * 0.06, s * w * 1.45]} scale={[w * 0.4, w * 0.08, w * 0.3]}>
                    <icosahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color={body} roughness={0.75} flatShading />
                  </mesh>
                </group>
              );
            })
          : null,
      )}
      {/* what is still uncut: the barked log (wood) or the raw lump (clay), from the cut back to the tail's end */}
      {front < 0.995 &&
        (() => {
          const u0 = front;
          const len = L * (1 - u0) + L * 0.02;
          const r = L * (look === 'wood' ? 0.085 : 0.1);
          const cx = L * (0.5 - u0) - len / 2;
          return (
            <group>
              {look === 'wood' ? (
                <group position={[cx, r, 0]} rotation-z={Math.PI / 2}>
                  <mesh castShadow receiveShadow>
                    <cylinderGeometry args={[r, r * 1.05, len, 14]} />
                    <meshStandardMaterial color={BARK} roughness={0.95} />
                  </mesh>
                  {/* the fresh cut face at the carving front */}
                  <mesh position={[0, len / 2 + 0.001, 0]}>
                    <cylinderGeometry args={[r * 0.98, r * 0.98, L * 0.004, 14]} />
                    <meshStandardMaterial color={TEAK_CUT} roughness={0.8} />
                  </mesh>
                  {/* growth rings on the far end */}
                  <mesh position={[0, -len / 2 - 0.001, 0]}>
                    <cylinderGeometry args={[r * 1.03, r * 1.03, L * 0.004, 14]} />
                    <meshStandardMaterial color="#d6a46a" roughness={0.8} />
                  </mesh>
                </group>
              ) : (
                <mesh position={[cx, r * 0.8, 0]} scale={[len / 2, r * 0.9, r * 1.1]} castShadow receiveShadow>
                  <icosahedronGeometry args={[1, 2]} />
                  <meshStandardMaterial color={CLAY} roughness={0.95} flatShading />
                </mesh>
              )}
              {tool && (
                <group position={[L * (0.5 - u0) + L * 0.01, r * 1.4, r * 0.4]}>
                  {/* the chisel bites the front; the mallet strikes it */}
                  <group rotation-z={-0.7}>
                    <mesh position={[0, L * 0.05, 0]} castShadow>
                      <boxGeometry args={[L * 0.012, L * 0.1, L * 0.02]} />
                      <meshStandardMaterial color="#cfd3d6" metalness={0.7} roughness={0.3} />
                    </mesh>
                    <mesh position={[0, L * 0.13, 0]} castShadow>
                      <cylinderGeometry args={[L * 0.012, L * 0.012, L * 0.07, 8]} />
                      <meshStandardMaterial color="#7a4a26" roughness={0.6} />
                    </mesh>
                    <group position={[0, L * 0.2 + (1 - strike) * L * 0.06, 0]} rotation-x={(1 - strike) * 0.5}>
                      <mesh rotation-x={Math.PI / 2} castShadow>
                        <cylinderGeometry args={[L * 0.025, L * 0.025, L * 0.07, 10]} />
                        <meshStandardMaterial color="#6b4325" roughness={0.6} />
                      </mesh>
                      <mesh position={[0, L * 0.06, -L * 0.02]} rotation-x={-0.3}>
                        <cylinderGeometry args={[L * 0.006, L * 0.006, L * 0.12, 6]} />
                        <meshStandardMaterial color="#8a5a32" roughness={0.6} />
                      </mesh>
                    </group>
                  </group>
                  <Puff u={chipT % 1} seed={Math.floor(chipT)} S={L * 0.12} color={look === 'wood' ? '#f0c88a' : '#d8d2c6'} n={9} />
                </group>
              )}
            </group>
          );
        })()}
    </group>
  );
};

// ------------------------------------------------------------------ B: a long boat adzed out of a log
const BOAT_RED = '#b8262c';
/** the long boat at length L along x: carve 0-1 hollows it from the bow back; paint 0-1 colours it; rowers 0-1 sit in */
export const LongBoat: React.FC<{L: number; t: number; carve: number; paint: number; rowers: number}> = ({L, t, carve, paint, rowers}) => {
  const N = 30;
  const hullC = lerpC(TEAK, '#7a3a1e', paint);
  return (
    <group>
      {Array.from({length: N}, (_, i) => {
        const u = (i + 0.5) / N;
        const x = L * (0.5 - u);
        const w = L * 0.045 * Math.sin(Math.PI * (0.08 + 0.84 * u)) + L * 0.004;
        const cut = u <= carve;
        const rise = L * 0.03 * Math.pow(Math.abs(u - 0.5) * 2, 4);
        return (
          <group key={i} position={[x, rise, 0]}>
            {cut ? (
              <>
                <mesh position={[0, L * 0.012, 0]} scale={[L / N, L * 0.01, w]} castShadow>
                  <boxGeometry args={[1.02, 1, 2]} />
                  <meshStandardMaterial color={hullC} roughness={0.7} />
                </mesh>
                {[-1, 1].map((s) => (
                  <mesh key={s} position={[0, L * 0.022, s * w]} scale={[L / N, L * 0.022, L * 0.004]}>
                    <boxGeometry args={[1.02, 1, 1]} />
                    <meshStandardMaterial color={i % 4 === 0 && paint > 0.5 ? '#f2c230' : hullC} roughness={0.7} />
                  </mesh>
                ))}
              </>
            ) : (
              <mesh position={[0, L * 0.04, 0]} rotation-z={Math.PI / 2}>
                <cylinderGeometry args={[L * 0.05, L * 0.05, L / N + 0.01, 12]} />
                <meshStandardMaterial color={BARK} roughness={0.95} />
              </mesh>
            )}
            {cut && rowers > 0.05 && i % 2 === 0 && i > 2 && i < N - 3 && (
              <group position={[0, L * 0.02, 0]} scale={rowers}>
                <mesh position={[0, L * 0.02, 0]}>
                  <cylinderGeometry args={[L * 0.006, L * 0.008, L * 0.03, 6]} />
                  <meshStandardMaterial color={i % 4 ? '#f2c230' : BOAT_RED} roughness={0.8} />
                </mesh>
                <mesh position={[0, L * 0.04, 0]}>
                  <sphereGeometry args={[L * 0.006, 6, 5]} />
                  <meshStandardMaterial color="#6b4a32" roughness={0.9} />
                </mesh>
                {[-1, 1].map((s) => (
                  <mesh key={s} position={[Math.sin(t * 6 + i * 0.2) * L * 0.01, L * 0.02, s * L * 0.035]} rotation-x={s * 0.8}>
                    <boxGeometry args={[L * 0.004, L * 0.05, L * 0.006]} />
                    <meshStandardMaterial color="#d8b27a" roughness={0.7} />
                  </mesh>
                ))}
              </group>
            )}
          </group>
        );
      })}
      {/* the bow's carved head rising at +x */}
      {carve > 0.05 && (
        <mesh position={[L * 0.5, L * 0.06, 0]} rotation-z={-0.5} castShadow>
          <coneGeometry args={[L * 0.012, L * 0.08, 6]} />
          <meshStandardMaterial color={paint > 0.5 ? BOAT_RED : TEAK} roughness={0.6} />
        </mesh>
      )}
      {carve < 0.99 && (
        <group position={[L * (0.5 - carve), L * 0.1, 0]}>
          <Puff u={(t * 6) % 1} seed={Math.floor(t * 6)} S={L * 0.12} color="#f0c88a" n={9} />
        </group>
      )}
    </group>
  );
};
