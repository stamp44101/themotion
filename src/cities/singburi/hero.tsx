// The hero of the Sing Buri clip: the eleven leaders of Bang Rachan in bronze, as the monument in the heroes' park casts them
// (one group of eleven, by the Fine Arts Department, opened 2519). The sources read for the brief do not describe each pose,
// so the figures are generic villager fighters: bare-chested, a cloth knotted at the waist, a headcloth, each with his own
// weapon (a pair of swords, a long-handled glaive, a spear, a staff). Matte bronze (roughness >= 0.55, metalness <= 0.12) so
// the gilt rule holds (no glint to blow the luma). Each figure faces +z, feet at y = 0, ~2.0 units tall.
import React, {useMemo} from 'react';
import * as THREE from 'three';

type V = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);
export const BRONZE = '#6d5634';
const BRONZE_DK = '#4c3d27';
const BRONZE_LT = '#8f7448';

/** at dusk the bronze takes a faint warm glow (floodlit), kept low so it stays matte and the luma steady */
const GlowCtx = React.createContext(0);
export const BronzeGlow = GlowCtx.Provider;
const Mat: React.FC<{c: string}> = ({c}) => {
  const g = React.useContext(GlowCtx);
  return <meshStandardMaterial color={c} roughness={0.58} metalness={0.12} emissive="#6a4422" emissiveIntensity={g} />;
};
const Seg: React.FC<{a: V; b: V; r0: number; r1: number; c?: string}> = ({a, b, r0, r1, c = BRONZE}) => {
  const {pos, quat, len} = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const d = vb.clone().sub(va);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
    return {pos: va.add(vb).multiplyScalar(0.5), quat: q, len: Math.max(1e-3, d.length())};
  }, [a[0], a[1], a[2], b[0], b[1], b[2]]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <group position={pos} quaternion={quat}>
      <mesh castShadow>
        <cylinderGeometry args={[r1, r0, len, 10]} />
        <Mat c={c} />
      </mesh>
    </group>
  );
};
const Ball: React.FC<{p: V; s: V; c?: string}> = ({p, s, c = BRONZE}) => (
  <mesh position={p} scale={s} castShadow>
    <icosahedronGeometry args={[1, 2]} />
    <Mat c={c} />
  </mesh>
);

export type Weapon = 'swords' | 'glaive' | 'spear' | 'staff';
/** one fighter. `raise` 0 = blade low at the side, 1 = up over the head; `lean` tips him forward */
export const Fighter: React.FC<{raise: number; weapon: Weapon; lean?: number; stance?: number}> = ({raise, weapon, lean = 0, stance = 0}) => {
  const sh = 1.42;
  // the right arm swings from hanging forward-down to up over the head; the left from the hip to out front
  const ra = -0.3 + raise * 2.6;
  const la = 0.2 + raise * 0.9;
  const hand = (ang: number, side: number): V => [side * 0.3, sh + Math.cos(ang) * -0.55, Math.sin(ang) * 0.55];
  const rh = hand(ra, -1);
  const lh = hand(la, 1);
  const blade = (h: V, ang: number, len: number): V => [h[0], h[1] + Math.cos(ang) * -len, h[2] + Math.sin(ang) * len];
  return (
    <group rotation-x={lean * 0.25}>
      {/* legs in a fighting stance, the cloth knotted at the waist */}
      <Seg a={[-0.14, 0.82, 0]} b={[-0.2 - stance * 0.1, 0.0, -0.18 - stance * 0.12]} r0={0.085} r1={0.07} />
      <Seg a={[0.14, 0.82, 0]} b={[0.22 + stance * 0.1, 0.0, 0.2 + stance * 0.1]} r0={0.085} r1={0.07} />
      <Seg a={[0, 0.72, 0]} b={[0, 0.98, 0]} r0={0.24} r1={0.22} c={BRONZE_DK} />
      {/* the bare chest and shoulders */}
      <Seg a={[0, 0.96, 0]} b={[0, 1.4, 0.02]} r0={0.15} r1={0.21} />
      <Seg a={[-0.3, 1.42, 0]} b={[0.3, 1.42, 0]} r0={0.085} r1={0.085} />
      <Seg a={[0, 1.42, 0.02]} b={[0, 1.54, 0.03]} r0={0.06} r1={0.055} />
      <Ball p={[0, 1.65, 0.03]} s={[0.115, 0.14, 0.125]} c={BRONZE_LT} />
      {/* the headcloth tied round */}
      <Seg a={[0, 1.69, 0.03]} b={[0, 1.73, 0.03]} r0={0.122} r1={0.118} c={BRONZE_DK} />
      {/* arms */}
      <Seg a={[-0.3, sh, 0]} b={rh} r0={0.07} r1={0.05} />
      <Seg a={[0.3, sh, 0]} b={lh} r0={0.07} r1={0.05} />
      {weapon === 'swords' && (
        <>
          <Seg a={rh} b={blade(rh, ra, 0.75)} r0={0.025} r1={0.012} c={BRONZE_LT} />
          <Seg a={lh} b={blade(lh, la, 0.7)} r0={0.025} r1={0.012} c={BRONZE_LT} />
        </>
      )}
      {weapon === 'glaive' && (
        <>
          <Seg a={blade(rh, ra, -0.6)} b={blade(rh, ra, 0.75)} r0={0.025} r1={0.025} c={BRONZE_DK} />
          <Seg a={blade(rh, ra, 0.75)} b={blade(rh, ra, 1.15)} r0={0.05} r1={0.012} c={BRONZE_LT} />
        </>
      )}
      {weapon === 'spear' && (
        <>
          <Seg a={blade(rh, ra * 0.6, -0.7)} b={blade(rh, ra * 0.6, 1.1)} r0={0.022} r1={0.022} c={BRONZE_DK} />
          <Seg a={blade(rh, ra * 0.6, 1.1)} b={blade(rh, ra * 0.6, 1.35)} r0={0.04} r1={0.005} c={BRONZE_LT} />
        </>
      )}
      {weapon === 'staff' && <Seg a={blade(rh, ra * 0.8, -0.7)} b={blade(rh, ra * 0.8, 0.9)} r0={0.03} r1={0.03} c={BRONZE_DK} />}
    </group>
  );
};

/** the eleven in one group: the front man forward, the others in two arcs behind him, each his own weapon and turn */
const SLOTS: {x: number; z: number; s: number; w: Weapon; r: number; d: number}[] = [
  {x: 0, z: 0.75, s: 1.12, w: 'swords', r: 0, d: 0},
  {x: -0.75, z: 0.35, s: 1.0, w: 'glaive', r: 0.25, d: 0.1},
  {x: 0.75, z: 0.35, s: 1.0, w: 'spear', r: -0.25, d: 0.15},
  {x: -1.4, z: -0.05, s: 0.97, w: 'swords', r: 0.45, d: 0.2},
  {x: 1.4, z: -0.05, s: 0.97, w: 'staff', r: -0.45, d: 0.25},
  {x: -0.4, z: -0.35, s: 1.02, w: 'spear', r: 0.1, d: 0.05},
  {x: 0.4, z: -0.35, s: 1.02, w: 'swords', r: -0.1, d: 0.12},
  {x: -1.0, z: -0.75, s: 0.98, w: 'staff', r: 0.3, d: 0.3},
  {x: 1.0, z: -0.75, s: 0.98, w: 'glaive', r: -0.3, d: 0.18},
  {x: -0.15, z: -1.05, s: 1.05, w: 'glaive', r: 0.05, d: 0.08},
  {x: 0.55, z: -1.15, s: 0.95, w: 'spear', r: -0.15, d: 0.22},
];
/** `fig` scales each figure's height without spreading the group (the cover's giants stand taller on the same footprint) */
export const HeroGroup: React.FC<{raise: number; step?: number; sway?: number; fig?: number}> = ({raise, step = 0, sway = 0, fig = 1}) => (
  <group>
    {SLOTS.map((s, i) => {
      const r = Math.max(0, Math.min(1, (raise - s.d) / (1 - s.d + 1e-3)));
      return (
        <group key={i} position={[s.x, 0, s.z + (i === 0 ? step * 0.35 : 0)]} rotation-y={s.r + sway * 0.06 * (i % 2 ? 1 : -1)} scale={s.s * fig}>
          <Fighter raise={r} weapon={s.w} lean={i === 0 ? step : 0.2} stance={(i % 3) * 0.5} />
        </group>
      );
    })}
  </group>
);

/** the monument: the group on a rough stepped base of laterite-coloured stone */
export const Monument: React.FC<{base: number; rise: number}> = ({base, rise}) => (
  <group>
    {base > 0.02 && (
      <group scale={[1, base, 1]}>
        <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.3, 2.5, 0.5, 9]} />
          <meshStandardMaterial color="#b8a88e" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.7, -0.1]} castShadow receiveShadow>
          <cylinderGeometry args={[1.8, 2.05, 0.45, 9]} />
          <meshStandardMaterial color="#8f7a60" roughness={0.95} flatShading />
        </mesh>
      </group>
    )}
    {rise > 0.02 && (
      <group position={[0, 0.92, -0.1]} scale={[1.25, 1.25 * rise, 1.25]}>
        <HeroGroup raise={0.85} />
      </group>
    )}
  </group>
);
