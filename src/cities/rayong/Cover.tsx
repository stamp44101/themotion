// The cover (style frame A, the pick): the mermaid of Sunthorn Phu's พระอภัยมณี at legend scale, carved from the rock behind
// the beach east of the Rayong river's mouth. At frame 0 her upper body and the top of her tail are finished stone; the rest
// of the tail is still a rough block of rock, with a giant chisel and mallet working at the carve front and the chips flying.
// The carve front runs down the tail to the fin (the block turns into a scaled tail: the shape changes), and the finished
// tail lifts its fin and slaps the shallows. Shared by the clip's cover, the payoff's callback and src/styleframes/rayong.tsx.
import React from 'react';
import * as THREE from 'three';

export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const SKIN = '#e6d2b4';
const HAIR = '#3a2a22';
const SCALE = '#3f9a8c';
const SCALE_D = '#2c7268';
const FIN = '#6cc0b0';
const ROCK = '#8d877c';
const ROCK_D = '#6f6a61';
const TEAK = '#6b4325';
const IRON = '#4a4a4e';

/** the cover's timing (seconds) */
export const COVER = {
  /** the carve front's share of the tail at frame 0 and when it reaches the fin */
  carve0: 0.42,
  carveEnd: 1.9,
  /** the fin lifts and slaps the shallows */
  flick: [1.95, 2.75] as [number, number],
};
/** 0..1 how much of the tail is carved at time t */
export const carveK = (t: number) => COVER.carve0 + (1 - COVER.carve0) * smooth(t / COVER.carveEnd);

const N = 16;
/** a point on the tail's spine at u (0 hips .. 1 fin), in the mermaid's own frame (+x along the tail, +z her front) */
const spine = (S: number, u: number, lift: number): [number, number, number] => {
  const L = S * 0.7;
  const x = u * L;
  // the tail lies low along the rock, rising a little at the end; the flick lifts the last third
  const y = S * (0.09 - 0.06 * u + 0.05 * u * u) + lift * S * 0.16 * smooth((u - 0.55) / 0.45);
  const z = -S * 0.06 * Math.sin(u * Math.PI);
  return [x, y, z];
};
const radius = (S: number, u: number) => S * 0.07 * (1 - 0.78 * u);

/**
 * The mermaid. S = body length. `t` drives the cover's carving; with `done` she stands finished (the payoff's callback).
 */
export const Mermaid: React.FC<{t: number; S: number; done?: boolean; tools?: boolean}> = ({t, S, done = false, tools = true}) => {
  const carve = done ? 1 : carveK(t);
  const fl = done ? 0.4 + 0.25 * Math.sin(t * 1.6) : smooth((t - COVER.flick[0]) / ((COVER.flick[1] - COVER.flick[0]) * 0.45)) * (1 - smooth((t - COVER.flick[0] - 0.45) / 0.35)) * 1.0;
  const segs = Array.from({length: N}, (_, i) => (i + 0.5) / N);
  const front = spine(S, carve, fl);
  const strike = Math.abs(Math.sin(t * 9));
  const hipY = spine(S, 0, 0)[1];
  return (
    <group>
      {/* the rock she lies on */}
      <mesh position={[S * 0.12, S * 0.01, -S * 0.02]} scale={[S * 0.2, S * 0.035, S * 0.09]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={ROCK_D} roughness={0.95} flatShading />
      </mesh>
      {/* the tail: carved segments up to the carve front, the rough block beyond it */}
      {segs.map((u, i) => {
        const [x, y, z] = spine(S, u, fl);
        const [x2, y2, z2] = spine(S, Math.min(1, u + 1 / N), fl);
        const r = radius(S, u);
        const dir = new THREE.Vector3(x2 - x, y2 - y, z2 - z).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
        if (u <= carve)
          return (
            <group key={i} position={[x, y, z]} quaternion={q}>
              <mesh rotation-z={Math.PI / 2} castShadow>
                <cylinderGeometry args={[r * 0.92, r, (S * 0.7) / N + r * 0.3, 18]} />
                <meshStandardMaterial color={i % 2 ? SCALE : SCALE_D} roughness={0.45} metalness={0.25} />
              </mesh>
              {/* a ring of scales */}
              <mesh rotation-z={Math.PI / 2}>
                <torusGeometry args={[r * 0.96, r * 0.08, 6, 18]} />
                <meshStandardMaterial color={FIN} roughness={0.4} metalness={0.3} />
              </mesh>
            </group>
          );
        return (
          <mesh key={i} position={[x, spine(S, u, 0)[1] + r * 0.2, z]} rotation={[hash(i) * 2, hash(i + 9) * 2, hash(i + 4)]} scale={[r * 1.7, r * 1.9, r * 1.8]} castShadow>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={i % 2 ? ROCK : ROCK_D} roughness={0.95} flatShading />
          </mesh>
        );
      })}
      {/* the fin: two broad lobes, carved last */}
      {carve > 0.97 &&
        (() => {
          const [x, y, z] = spine(S, 1, fl);
          const k = smooth((carve - 0.97) / 0.03);
          return (
            <group position={[x, y, z]} rotation-z={0.5 + fl * 0.9} scale={k}>
              {[-1, 1].map((s) => (
                <mesh key={s} position={[S * 0.05, s * S * 0.04, 0]} rotation-z={s * 0.7} scale={[S * 0.075, S * 0.028, S * 0.012]}>
                  <sphereGeometry args={[1, 14, 8]} />
                  <meshStandardMaterial color={FIN} roughness={0.4} metalness={0.3} side={THREE.DoubleSide} />
                </mesh>
              ))}
            </group>
          );
        })()}
      {/* the upper body: hips, torso leaning back, the head turned to the sea, the long hair */}
      <group position={[0, hipY, 0]} rotation-z={0.12} scale={1.35}>
        <mesh position={[0, 0, 0]} scale={[S * 0.075, S * 0.06, S * 0.065]} castShadow>
          <sphereGeometry args={[1, 18, 12]} />
          <meshStandardMaterial color={SCALE_D} roughness={0.45} metalness={0.25} />
        </mesh>
        <mesh position={[0, S * 0.11, 0]} scale={[S * 0.058, S * 0.12, S * 0.05]} castShadow>
          <sphereGeometry args={[1, 18, 14]} />
          <meshStandardMaterial color={SKIN} roughness={0.6} />
        </mesh>
        {/* the bodice of shells */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * S * 0.022, S * 0.16, S * 0.042]} scale={S * 0.022}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color="#e8b84a" roughness={0.4} metalness={0.4} />
          </mesh>
        ))}
        {/* neck and head */}
        <mesh position={[0, S * 0.245, 0]}>
          <cylinderGeometry args={[S * 0.013, S * 0.016, S * 0.03, 10]} />
          <meshStandardMaterial color={SKIN} roughness={0.6} />
        </mesh>
        <group position={[0, S * 0.285, 0]} rotation-y={-0.35}>
          <mesh scale={[S * 0.033, S * 0.04, S * 0.034]} castShadow>
            <sphereGeometry args={[1, 18, 14]} />
            <meshStandardMaterial color={SKIN} roughness={0.6} />
          </mesh>
          {/* the crown of the sea princess */}
          <mesh position={[0, S * 0.038, 0]}>
            <coneGeometry args={[S * 0.018, S * 0.035, 8]} />
            <meshStandardMaterial color="#e8b84a" roughness={0.35} metalness={0.5} />
          </mesh>
          {/* the hair, long down her back */}
          <mesh position={[-S * 0.02, -S * 0.07, -S * 0.015]} rotation-z={0.25} scale={[S * 0.03, S * 0.11, S * 0.038]} castShadow>
            <sphereGeometry args={[1, 14, 12]} />
            <meshStandardMaterial color={HAIR} roughness={0.8} />
          </mesh>
        </group>
        {/* arms: the near one props her on the rock, the far one raised to her hair */}
        <mesh position={[S * 0.055, S * 0.08, S * 0.03]} rotation-z={-0.55}>
          <capsuleGeometry args={[S * 0.012, S * 0.13, 4, 8]} />
          <meshStandardMaterial color={SKIN} roughness={0.6} />
        </mesh>
        <mesh position={[-S * 0.05, S * 0.22, -S * 0.01]} rotation-z={0.9}>
          <capsuleGeometry args={[S * 0.011, S * 0.1, 4, 8]} />
          <meshStandardMaterial color={SKIN} roughness={0.6} />
        </mesh>
      </group>
      {/* the giant chisel and mallet at the carve front, the scaffold, the chips (made by hand) */}
      {tools && !done && carve < 0.995 && (
        <group position={[front[0], front[1], front[2]]}>
          <group position={[0, radius(S, carve) * 1.2, 0]} rotation-z={0.5}>
            <mesh position={[0, S * 0.06, 0]}>
              <cylinderGeometry args={[S * 0.008, S * 0.006, S * 0.12, 8]} />
              <meshStandardMaterial color={IRON} metalness={0.7} roughness={0.35} />
            </mesh>
            <mesh position={[0, S * 0.13, 0]}>
              <cylinderGeometry args={[S * 0.013, S * 0.013, S * 0.03, 10]} />
              <meshStandardMaterial color={TEAK} roughness={0.8} />
            </mesh>
          </group>
          <group position={[-S * 0.04, radius(S, carve) * 1.2 + S * 0.2 + strike * S * 0.05, 0]} rotation-z={0.9 - strike * 0.4}>
            <mesh>
              <boxGeometry args={[S * 0.05, S * 0.03, S * 0.03]} />
              <meshStandardMaterial color={TEAK} roughness={0.8} />
            </mesh>
            <mesh position={[S * 0.03, -S * 0.04, 0]} rotation-z={0.3}>
              <cylinderGeometry args={[S * 0.004, S * 0.004, S * 0.09, 6]} />
              <meshStandardMaterial color={TEAK} roughness={0.8} />
            </mesh>
          </group>
          {Array.from({length: 10}, (_, i) => {
            const ph = (t * 1.8 + i / 10) % 1;
            const a = hash(i) * Math.PI * 2;
            return (
              <mesh key={i} position={[Math.cos(a) * ph * S * 0.08, radius(S, carve) * 1.2 + Math.sin(ph * Math.PI) * S * 0.06, Math.sin(a) * ph * S * 0.08]} scale={S * 0.008 * (1 - ph * 0.6)}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="#cfc6b6" roughness={0.9} />
              </mesh>
            );
          })}
          {/* the wooden scaffold beside the block */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[S * 0.03, S * 0.06, s * S * 0.08]}>
              <boxGeometry args={[S * 0.006, S * 0.14, S * 0.006]} />
              <meshStandardMaterial color={TEAK} roughness={0.85} />
            </mesh>
          ))}
          <mesh position={[S * 0.03, S * 0.12, 0]}>
            <boxGeometry args={[S * 0.006, S * 0.006, S * 0.17]} />
            <meshStandardMaterial color={TEAK} roughness={0.85} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** the splash where the fin slaps the shallows: rings spreading on the water, 0..1 over the slap */
export const Splash: React.FC<{k: number; R: number}> = ({k, R}) =>
  k <= 0.02 || k >= 0.98 ? null : (
    <group>
      {[0, 0.25, 0.5].map((d, i) => {
        const kk = Math.max(0, Math.min(1, (k - d) / (1 - d)));
        if (kk <= 0.02) return null;
        return (
          <mesh key={i} position={[0, 0.12 + i * 0.01, 0]} rotation-x={-Math.PI / 2} scale={0.2 + kk * R}>
            <ringGeometry args={[0.85, 1, 40]} />
            <meshBasicMaterial color="#f4fbff" transparent opacity={0.8 * (1 - kk)} toneMapped={false} depthWrite={false} />
          </mesh>
        );
      })}
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const h = Math.sin(Math.min(1, k * 1.6) * Math.PI) * R * 0.25;
        return h < 0.02 ? null : (
          <mesh key={i} position={[Math.cos(a) * R * 0.15, h, Math.sin(a) * R * 0.15]} scale={R * 0.03}>
            <sphereGeometry args={[1, 6, 4]} />
            <meshBasicMaterial color="#f4fbff" toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
