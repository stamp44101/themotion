// The cover (style frame A, the pick): Rama IV's telescope at legend scale on the plain west of the town, half put together
// by hand at frame 0. The rear half of the brass tube sits on the tripod; the front sections slide out one by one and the
// last is lowered in from a wooden gantry; the tube swings up onto the sun over the bay, and the moon slides across the sun
// until it is a black disc in a white corona (the eclipse of 18 August 2411 at หว้ากอ). Shared by the clip's cover, the
// eclipse beat's sky, the payoff's callback and src/styleframes/prachuap.tsx.
import React from 'react';
import * as THREE from 'three';

export const BRASS = '#c9a043';
const BRASS_D = '#8a6a22';
const TEAK = '#6b4325';
const IRON = '#3a3a3a';

export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};

/** the cover's timing (seconds) */
export const COVER = {
  /** front sections slide out over these windows */
  slide: [[-1, -0.5], [0.0, 0.7], [0.55, 1.25]] as [number, number][],
  /** the last section is lowered from the gantry, then slides on */
  lower: [0.0, 0.8] as [number, number],
  /** the tube swings up onto the sun */
  aim: [1.0, 2.1] as [number, number],
  /** the moon crosses the sun (first contact to totality) */
  moon: [0.2, 2.5] as [number, number],
};

/** a section of the tube: a brass cylinder along +x from 0 to len, radius r, with a dark ring at its front */
const Section: React.FC<{len: number; r: number; x: number}> = ({len, r, x}) => (
  <group position={[x + len / 2, 0, 0]}>
    <mesh rotation-z={Math.PI / 2} castShadow>
      <cylinderGeometry args={[r, r, len, 20]} />
      <meshStandardMaterial color={BRASS} roughness={0.32} metalness={0.75} />
    </mesh>
    <mesh position={[len / 2 - r * 0.25, 0, 0]} rotation-z={Math.PI / 2}>
      <cylinderGeometry args={[r * 1.08, r * 1.08, r * 0.5, 20]} />
      <meshStandardMaterial color={BRASS_D} roughness={0.4} metalness={0.7} />
    </mesh>
  </group>
);

/**
 * The telescope. S = tube length at full extension. `t` drives the cover's assembly; with `done` the telescope stands
 * finished and aimed (the payoff's callback). `yaw` turns it toward the sun (radians about y, 0 = the tube along +x).
 */
export const Telescope: React.FC<{t: number; S: number; yaw: number; pitch0?: number; pitch1?: number; done?: boolean}> = ({
  t,
  S,
  yaw,
  pitch0 = 0.18,
  pitch1 = 0.5,
  done = false,
}) => {
  const H = S * 0.4; // the mount's height
  const r = S * 0.06;
  const back = S * 0.42; // the tube's rear end behind the pivot
  const sec = S * 0.19; // each front section's length
  const slide = done ? [1, 1, 1] : COVER.slide.map(([a, b]) => smooth((t - a) / (b - a)));
  const lowerK = done ? 1 : smooth((t - COVER.lower[0]) / (COVER.lower[1] - COVER.lower[0]));
  const pitch = done ? pitch1 : pitch0 + (pitch1 - pitch0) * smooth((t - COVER.aim[0]) / (COVER.aim[1] - COVER.aim[0]));
  // the main (rear) tube: from -back to +S*0.0, then three sections telescoping out of each other toward the front
  const x0 = S * 0.0;
  const out = [0, 1, 2].map((i) => slide[i] * sec);
  const xs = [x0, x0 + out[0], x0 + out[0] + out[1]];
  const legs = [0, 1, 2].map((i) => (i / 3) * Math.PI * 2 + 0.5);
  return (
    <group>
      {/* the tripod: three teak legs from the head to the ground */}
      {legs.map((a, i) => {
        const fx = Math.cos(a) * S * 0.3;
        const fz = Math.sin(a) * S * 0.3;
        const dir = new THREE.Vector3(-fx, H, -fz);
        const len = dir.length();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        return (
          <mesh key={i} position={[fx / 2, H / 2, fz / 2]} quaternion={q} castShadow>
            <cylinderGeometry args={[S * 0.012, S * 0.02, len, 8]} />
            <meshStandardMaterial color={TEAK} roughness={0.8} />
          </mesh>
        );
      })}
      {/* the head and its brass fork */}
      <mesh position={[0, H, 0]} castShadow>
        <cylinderGeometry args={[S * 0.05, S * 0.06, S * 0.05, 16]} />
        <meshStandardMaterial color={BRASS_D} roughness={0.4} metalness={0.7} />
      </mesh>
      <group position={[0, H + S * 0.06, 0]} rotation-y={yaw}>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0, 0, s * r * 1.3]} castShadow>
            <boxGeometry args={[S * 0.03, S * 0.1, S * 0.012]} />
            <meshStandardMaterial color={BRASS_D} roughness={0.4} metalness={0.7} />
          </mesh>
        ))}
        <group rotation-z={pitch}>
          {/* the rear tube with the eyepiece */}
          <Section len={back + x0} r={r} x={-back} />
          <mesh position={[-back - S * 0.03, 0, 0]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[r * 0.35, r * 0.5, S * 0.06, 12]} />
            <meshStandardMaterial color={IRON} roughness={0.5} metalness={0.5} />
          </mesh>
          {/* the finder scope on top */}
          <mesh position={[-back * 0.4, r * 1.6, 0]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[r * 0.3, r * 0.3, S * 0.16, 10]} />
            <meshStandardMaterial color={BRASS} roughness={0.32} metalness={0.75} />
          </mesh>
          {/* three front sections, each a little narrower; they slide out in turn */}
          {[0, 1, 2].map((i) =>
            i === 2 && lowerK < 1 && !done ? null : slide[i] > 0.01 || i === 0 ? (
              <Section key={i} len={sec} r={r * (0.94 - i * 0.06)} x={xs[i]} />
            ) : null,
          )}
          {/* the objective's dark glass at the front */}
          {slide[2] > 0.98 && (
            <mesh position={[xs[2] + sec + 0.01, 0, 0]} rotation-z={Math.PI / 2}>
              <cylinderGeometry args={[r * 0.8, r * 0.8, S * 0.004, 20]} />
              <meshStandardMaterial color="#1b2a3a" roughness={0.1} metalness={0.6} />
            </mesh>
          )}
        </group>
      </group>
      {/* the gantry lowering the last section onto the front (cover only) */}
      {!done && lowerK < 1 && t < COVER.lower[1] + 0.3 && (
        <Gantry S={S} H={H} yaw={yaw} pitch={pitch} k={lowerK} r={r * 0.82} sec={sec} at={xs[1] + sec * 0.5} />
      )}
    </group>
  );
};

/** a wooden A-frame beside the tube; the last section hangs from it on a rope and comes down onto the front */
const Gantry: React.FC<{S: number; H: number; yaw: number; pitch: number; k: number; r: number; sec: number; at: number}> = ({S, H, yaw, pitch, k, r, sec, at}) => {
  const top = H + S * 0.55;
  const hx = Math.cos(pitch) * at;
  const hy = H + S * 0.06 + Math.sin(pitch) * at;
  const y = hy + (1 - k) * S * 0.32;
  return (
    <group rotation-y={yaw}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[hx, top / 2, s * S * 0.14]} rotation-x={s * 0.22} castShadow>
          <boxGeometry args={[S * 0.02, top, S * 0.02]} />
          <meshStandardMaterial color={TEAK} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[hx, top, 0]}>
        <boxGeometry args={[S * 0.03, S * 0.03, S * 0.34]} />
        <meshStandardMaterial color={TEAK} roughness={0.8} />
      </mesh>
      <mesh position={[hx, (top + y) / 2, 0]}>
        <cylinderGeometry args={[S * 0.004, S * 0.004, Math.max(0.01, top - y), 6]} />
        <meshStandardMaterial color="#d8c8a0" roughness={0.9} />
      </mesh>
      <group position={[hx - sec / 2, y, 0]} rotation-z={pitch}>
        <mesh position={[sec / 2, 0, 0]} rotation-z={Math.PI / 2} castShadow>
          <cylinderGeometry args={[r, r, sec, 20]} />
          <meshStandardMaterial color={BRASS} roughness={0.32} metalness={0.75} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * The sun over the bay and the moon crossing it. `cover` 0..1 is how far the moon has come across (1 = total). `view` is
 * the unit vector from the sun toward the camera, so the moon passes in front of the sun as seen from the camera.
 */
export const EclipseSun: React.FC<{R: number; cover: number; view: [number, number, number]; side: [number, number, number]}> = ({R, cover, view, side}) => {
  const off = (1 - cover) * 2.2 * R;
  const m: [number, number, number] = [view[0] * R * 1.6 + side[0] * off, view[1] * R * 1.6 + side[1] * off, view[2] * R * 1.6 + side[2] * off];
  const total = smooth((cover - 0.9) / 0.1);
  return (
    <group>
      {/* the sun: self-lit (it dims as the moon covers it) */}
      <mesh>
        <sphereGeometry args={[R, 32, 24]} />
        <meshBasicMaterial color={total > 0.5 ? '#f6f1e2' : '#ffd25a'} toneMapped={false} />
      </mesh>
      {/* the corona: a pale halo that shows round the black moon at totality */}
      {total > 0.02 && (
        <mesh scale={1 + 0.55 * total}>
          <sphereGeometry args={[R, 32, 24]} />
          <meshBasicMaterial color="#fffbe8" toneMapped={false} transparent opacity={0.35 * total} depthWrite={false} />
        </mesh>
      )}
      {/* the moon: a black disc a little bigger than the sun, passing in front of it */}
      <mesh position={m}>
        <sphereGeometry args={[R * 1.04, 32, 24]} />
        <meshBasicMaterial color="#0d0d14" toneMapped={false} />
      </mesh>
    </group>
  );
};

/** the unit vector from a point toward a camera at azimuth az (deg, from +z toward +x) and elevation el (deg) */
export const viewDir = (az: number, el: number): [number, number, number] => {
  const a = (az * Math.PI) / 180;
  const e = (el * Math.PI) / 180;
  return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)];
};
/** a horizontal unit vector across the view (camera right) */
export const sideDir = (az: number): [number, number, number] => {
  const a = (az * Math.PI) / 180;
  return [Math.cos(a), 0, -Math.sin(a)];
};
