// พระมงคลมิ่งเมือง: a seated Buddha subduing Mara (right hand over the right knee), modelled on พระพุทธชินราช as the statue
// was (a school field report quoted in the brief): the pointed flame arch (ซุ้มเรือนแก้ว) round the image with naga heads at
// its feet, the flame finial on the head, the lotus throne. Reinforced concrete in gold mosaic: a matte gilt (roughness ≥ 0.5,
// low metalness) so it never glints to white. Faces +z. Height 1 from the throne's foot to the arch's tip; the lap is 0.55
// across (11 m of 20 m). `glow` (0..1) lifts the gilt a little at night (no bloom sprite).
import React from 'react';
import * as THREE from 'three';

export const GILT = '#e0ac3f';
const GILT_DK = '#a8741e';
const STONE = '#efe7d6';

const BARE = new THREE.Color('#a9a59c');
const tmp = new THREE.Color();
/** `bare` 0..1: the grey concrete before the gold mosaic goes on */
const Gilt: React.FC<{glow: number; dark?: boolean; bare?: number}> = ({glow, dark, bare = 0}) => (
  <meshStandardMaterial
    color={tmp.set(dark ? GILT_DK : GILT).lerp(BARE, bare).getHexString().replace(/^/, '#')}
    roughness={0.62}
    metalness={0.18}
    flatShading
    emissive="#c98a2a"
    emissiveIntensity={(0.05 + glow * 0.32) * (1 - bare)}
  />
);

/** the pointed arch: from one foot up over the head to the tip and down to the other foot */
const archCurve = () => {
  const pts: THREE.Vector3[] = [];
  const N = 24;
  for (let i = 0; i <= N; i++) {
    const u = i / N; // 0 left foot -> 0.5 tip -> 1 right foot
    const s = u < 0.5 ? -1 : 1;
    const v = u < 0.5 ? u / 0.5 : (1 - u) / 0.5; // 0 at a foot, 1 at the tip
    // a bulb round the head that narrows to an ogee point
    const x = s * (0.34 * Math.sin(Math.PI * Math.min(1, v * 1.05)) * (1 - v * 0.55) + 0.02 * (1 - v));
    const y = 0.14 + v * 0.84;
    pts.push(new THREE.Vector3(v > 0.98 ? 0 : x, y, -0.06));
  }
  return new THREE.CatmullRomCurve3(pts);
};

const ARCH = archCurve();
const ARCH_GEO = new THREE.TubeGeometry(ARCH, 48, 0.032, 6, false);
const ARCH_IN = new THREE.TubeGeometry(ARCH, 48, 0.014, 5, false);

type V3 = [number, number, number];
const SHOULDER_R: V3 = [-0.15, 0.44, 0.0];
const ELBOW_R: V3 = [-0.175, 0.28, 0.05];
const HAND_R: V3 = [-0.205, 0.205, 0.15]; // on the right knee's top
const SHOULDER_L: V3 = [0.15, 0.44, 0.0];
const ELBOW_L: V3 = [0.17, 0.28, 0.04];
const HAND_L: V3 = [0.035, 0.225, 0.1]; // palm up in the lap
const ARMS: [V3, V3, number][] = [
  [SHOULDER_R, ELBOW_R, 0.032],
  [ELBOW_R, HAND_R, 0.028],
  [SHOULDER_L, ELBOW_L, 0.032],
  [ELBOW_L, HAND_L, 0.028],
];
const HANDS: V3[] = [HAND_R, HAND_L];
const UP = new THREE.Vector3(0, 1, 0);
/** a capsule from a to b (radius r); the round ends overlap at the joints, so the elbow is closed */
const Limb: React.FC<{a: V3; b: V3; r: number; glow: number; bare: number}> = ({a, b, r, glow, bare}) => {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const d = vb.clone().sub(va);
  const len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize());
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  return (
    <mesh position={mid} quaternion={q} castShadow>
      <capsuleGeometry args={[r, len, 4, 8]} />
      <Gilt glow={glow} bare={bare} />
    </mesh>
  );
};

export const MongkhonBuddha: React.FC<{glow?: number; bare?: number}> = ({glow = 0, bare = 0}) => {
  const arch = ARCH_GEO;
  const archIn = ARCH_IN;
  return (
    <group>
      {/* the throne: a white plinth, a gilt lotus band */}
      <mesh position={[0, 0.035, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.07, 0.46]} />
        <meshStandardMaterial color={STONE} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.09, 0.0]} scale={[1, 1, 0.66]} castShadow>
        <cylinderGeometry args={[0.31, 0.34, 0.05, 20]} />
        <Gilt glow={glow} bare={bare} dark />
      </mesh>
      {Array.from({length: 14}, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.33, 0.1, Math.cos(a) * 0.22]} rotation-y={a} rotation-x={-0.35} castShadow>
            <coneGeometry args={[0.035, 0.07, 4]} />
            <Gilt glow={glow} bare={bare} />
          </mesh>
        );
      })}
      {/* the image itself, a little larger than the plain proportions so it reads at the cover's distance */}
      <group position={[0, 0.12, 0.02]} scale={1.22}>
        <group position={[0, -0.12, 0]}>
      {/* crossed legs: the lap, the knees wide */}
      <mesh position={[0, 0.155, 0.04]} scale={[0.28, 0.06, 0.15]} castShadow>
        <sphereGeometry args={[1, 18, 10]} />
        <Gilt glow={glow} bare={bare} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.21, 0.15, 0.08]} scale={[0.075, 0.055, 0.085]} castShadow>
          <sphereGeometry args={[1, 12, 8]} />
          <Gilt glow={glow} bare={bare} />
        </mesh>
      ))}
      {/* the torso: broad shoulders, narrow waist, the robe's sash over the left shoulder */}
      <mesh position={[0, 0.33, 0]} scale={[1, 1, 0.72]} castShadow>
        <cylinderGeometry args={[0.13, 0.105, 0.3, 14]} />
        <Gilt glow={glow} bare={bare} />
      </mesh>
      <mesh position={[0, 0.46, 0]} scale={[0.15, 0.06, 0.1]} castShadow>
        <sphereGeometry args={[1, 14, 8]} />
        <Gilt glow={glow} bare={bare} />
      </mesh>
      {/* the sash (สังฆาฏิ) hangs from the image's LEFT shoulder: it faces +z, so its left is +x */}
      <mesh position={[0.05, 0.34, 0.075]} rotation-z={-0.5} scale={[0.03, 0.17, 0.01]}>
        <boxGeometry args={[1, 1, 1]} />
        <Gilt glow={glow} bare={bare} dark />
      </mesh>
      {/* the arms, subduing Mara (ปางมารวิชัย): the RIGHT hand (-x) down over the right knee, the LEFT hand (+x) in the lap.
          Each arm is shoulder -> elbow -> hand, joined at the elbow */}
      {ARMS.map((seg, i) => (
        <Limb key={i} a={seg[0]} b={seg[1]} r={seg[2]} glow={glow} bare={bare} />
      ))}
      {HANDS.map((h, i) => (
        <mesh key={i} position={h} scale={[0.032, 0.022, 0.036]} castShadow>
          <sphereGeometry args={[1, 10, 8]} />
          <Gilt glow={glow} bare={bare} />
        </mesh>
      ))}
      {/* the neck and head, the long earlobes, the curls' cap and the flame finial (เปลวรัศมี) */}
      <mesh position={[0, 0.505, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.035, 0.04, 10]} />
        <Gilt glow={glow} bare={bare} />
      </mesh>
      <mesh position={[0, 0.575, 0.005]} scale={[0.062, 0.075, 0.066]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <Gilt glow={glow} bare={bare} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.064, 0.56, -0.005]} scale={[0.012, 0.04, 0.018]}>
          <sphereGeometry args={[1, 8, 6]} />
          <Gilt glow={glow} bare={bare} />
        </mesh>
      ))}
      <mesh position={[0, 0.635, 0]} scale={[0.058, 0.035, 0.06]} castShadow>
        <sphereGeometry args={[1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Gilt glow={glow} bare={bare} dark />
      </mesh>
      <mesh position={[0, 0.7, 0]} castShadow>
        <coneGeometry args={[0.022, 0.1, 8]} />
        <Gilt glow={glow} bare={bare} />
      </mesh>
        </group>
      </group>
      {/* the flame arch with its inner rib, and the naga heads curling up at its feet */}
      <mesh geometry={arch} scale={[1.25, 1, 1]} castShadow>
        <Gilt glow={glow} bare={bare} dark />
      </mesh>
      <mesh geometry={archIn} position={[0, 0, 0.02]} scale={[1.08, 0.95, 1]}>
        <Gilt glow={glow} bare={bare} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.45, 0.16, -0.04]}>
          <mesh rotation-z={-s * 0.5} castShadow>
            <capsuleGeometry args={[0.03, 0.07, 4, 8]} />
            <Gilt glow={glow} bare={bare} />
          </mesh>
          <mesh position={[s * 0.04, 0.06, 0.03]} rotation-x={-0.6} castShadow>
            <coneGeometry args={[0.03, 0.08, 6]} />
            <Gilt glow={glow} bare={bare} dark />
          </mesh>
        </group>
      ))}
      {/* flame tongues along the arch's outer edge */}
      {Array.from({length: 13}, (_, i) => {
        const c = ARCH;
        const u = 0.06 + (i / 12) * 0.88;
        const p = c.getPoint(u);
        const tg = c.getTangent(u);
        const ang = Math.atan2(tg.y, tg.x) + Math.PI / 2;
        return (
          <mesh key={i} position={[p.x * 1.25 + Math.cos(ang) * 0.03, p.y + Math.sin(ang) * 0.03, p.z]} rotation-z={ang - Math.PI / 2}>
            <coneGeometry args={[0.018, 0.06, 4]} />
            <Gilt glow={glow} bare={bare} />
          </mesh>
        );
      })}
    </group>
  );
};

/** one of the two red sandstone Dvaravati images: a small seated figure on a square base. Height 1. */
export const SandstoneBuddha: React.FC = () => {
  const m = <meshStandardMaterial color="#a4553c" roughness={0.95} flatShading />;
  return (
    <group>
      <mesh position={[0, 0.08, 0]} castShadow>
        <boxGeometry args={[0.6, 0.16, 0.42]} />
        {m}
      </mesh>
      <mesh position={[0, 0.24, 0.02]} scale={[0.27, 0.09, 0.16]} castShadow>
        <sphereGeometry args={[1, 12, 8]} />
        {m}
      </mesh>
      <mesh position={[0, 0.47, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.15, 0.36, 10]} />
        {m}
      </mesh>
      <mesh position={[0, 0.74, 0]} castShadow>
        <sphereGeometry args={[0.1, 12, 10]} />
        {m}
      </mesh>
      <mesh position={[0, 0.88, 0]} castShadow>
        <coneGeometry args={[0.05, 0.12, 8]} />
        {m}
      </mesh>
    </group>
  );
};
