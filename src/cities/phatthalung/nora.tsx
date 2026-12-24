// The hero of the Phatthalung clip: a Nora dancer (มโนราห์), the province's own dance (UNESCO 2564). The costume after
// photographs of the dance: the tall gilt เทริด crown, the beaded vest (red, gold and black ลูกปัด) with its gilt breast
// plate, the silver ปีกนกแอ่น wings at the hips, the หางหงส์ swan tail behind, the red skirt, gilt bracelets and the long
// curved nails. Faceless, like every figure in the series. Facing +z, feet at y = 0, ~2.3 units to the crown's tip.
// The pose is pure numbers (actors.ts): `crouch` 1 = kneeling for the wai khru, `spread` 0 = hands together, 1 = arms out
// with the hands bent back, `phase` drives the dance (the sway, the arms in turn, one knee lifted).
import React, {useMemo} from 'react';
import * as THREE from 'three';

type V = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);
export const GILT = '#e9b748';
const GILT_DK = '#a8741f';
const BEAD_R = '#b8241c';
const BEAD_K = '#1d1a1f';
const SILVER = '#d6dbe0';
const SKIN = '#c79a72';
const SKIRT = '#9c1f2a';

// gilt stays matte (roughness >= 0.5) so it never flashes in the shader look
const Mat: React.FC<{c: string; metal?: boolean; glow?: number}> = ({c, metal, glow = 0}) => (
  <meshStandardMaterial
    color={c}
    flatShading
    roughness={metal ? 0.55 : 0.82}
    metalness={metal ? 0.3 : 0}
    emissive={glow > 0 ? c : '#000000'}
    emissiveIntensity={glow * 0.35}
  />
);
export const Seg: React.FC<{a: V; b: V; r0: number; r1: number; c: string; flat?: number; metal?: boolean; glow?: number}> = ({
  a,
  b,
  r0,
  r1,
  c,
  flat = 1,
  metal,
  glow,
}) => {
  const {pos, quat, len} = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const d = vb.clone().sub(va);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
    return {pos: va.add(vb).multiplyScalar(0.5), quat: q, len: Math.max(1e-3, d.length())};
  }, [a[0], a[1], a[2], b[0], b[1], b[2]]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <group position={pos} quaternion={quat}>
      <mesh scale={[1, 1, flat]} castShadow>
        <cylinderGeometry args={[r1, r0, len, 8]} />
        <Mat c={c} metal={metal} glow={glow} />
      </mesh>
    </group>
  );
};
export const Ball: React.FC<{p: V; s: V; c: string; metal?: boolean; glow?: number}> = ({p, s, c, metal, glow}) => (
  <mesh position={p} scale={s} castShadow>
    <icosahedronGeometry args={[1, 2]} />
    <Mat c={c} metal={metal} glow={glow} />
  </mesh>
);

const mix = (a: V, b: V, u: number): V => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** a two-bone leg from the hip to the foot, the knee pushed out and forward (the Nora stance is deep and wide) */
const knee = (hip: V, foot: V, side: number, len = 0.5): V => {
  const m = mix(hip, foot, 0.5);
  const half = Math.hypot(foot[0] - hip[0], foot[1] - hip[1], foot[2] - hip[2]) / 2;
  const bend = Math.sqrt(Math.max(0, len * len - half * half));
  return [m[0] + side * bend * 0.75, m[1], m[2] + bend * 0.66];
};

export type NoraPose = {crouch: number; spread: number; phase: number; dance: number};

export const NoraDancer: React.FC<NoraPose & {glow?: number}> = ({crouch, spread, phase, dance, glow = 0}) => {
  const sway = Math.sin(phase) * 0.07 * dance;
  const hipY = 0.98 - 0.5 * crouch - 0.08 * dance + Math.abs(Math.sin(phase * 2)) * 0.03 * dance;
  // one knee lifts in turn while she dances (the Nora step)
  const liftL = Math.max(0, Math.sin(phase)) * 0.22 * dance;
  const liftR = Math.max(0, -Math.sin(phase)) * 0.22 * dance;
  const hip: V = [sway, hipY, 0];
  const chest: V = [sway * 1.6, hipY + 0.55, 0.02];
  const neck: V = add(chest, [0, 0.12, 0]);
  const head: V = add(chest, [0, 0.25, 0.01]);
  const crownBase: V = add(head, [0, 0.1, 0]);
  const legs = [-1, 1].map((s) => {
    const h: V = [hip[0] + s * 0.11, hip[1], 0];
    // kneeling: the knees down in front, the feet tucked under; standing: wide, toes out
    const footStand: V = [s * 0.34, (s < 0 ? liftL : liftR), 0.04];
    const footKneel: V = [s * 0.2, 0.02, -0.28];
    const f = mix(footStand, footKneel, crouch);
    return {h, k: knee(h, f, s), f, s};
  });
  const arms = [-1, 1].map((s) => {
    const sh: V = [chest[0] + s * 0.19, chest[1] - 0.02, chest[2]];
    const wave = Math.sin(phase + (s > 0 ? Math.PI : 0)) * 0.14 * dance;
    // wai: palms together before the chest, the fingers up
    const eW: V = [chest[0] + s * 0.15, chest[1] - 0.22, 0.14];
    const wW: V = [chest[0] + s * 0.03, chest[1] - 0.04, 0.24];
    const tW: V = [chest[0] + s * 0.01, chest[1] + 0.14, 0.25];
    // spread: the arms out and up, the hands bent sharply back, the nails curving up and outward
    const eS: V = [chest[0] + s * 0.46, chest[1] + 0.06 + wave, 0.06];
    const wS: V = [chest[0] + s * 0.7, chest[1] + 0.2 + wave * 1.6, 0.04];
    const tS: V = [chest[0] + s * 0.8, chest[1] + 0.36 + wave * 1.6, -0.06];
    const e = mix(eW, eS, spread);
    const w = mix(wW, wS, spread);
    const t = mix(tW, tS, spread);
    const nail: V = add(t, [s * 0.1 * spread, 0.14 - 0.04 * spread, -0.05 * spread]);
    return {sh, e, w, t, nail, s};
  });
  return (
    <group>
      {/* legs: bare from the knee, red cloth above */}
      {legs.map(({h, k, f, s}) => (
        <group key={s}>
          <Seg a={h} b={k} r0={0.085} r1={0.075} c={SKIRT} />
          <Seg a={k} b={f} r0={0.06} r1={0.045} c={SKIN} />
          <mesh position={add(f, [0, 0.06, 0])} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.055, 0.016, 5, 10]} />
            <Mat c={GILT} metal glow={glow} />
          </mesh>
          <Ball p={add(f, [s * 0.02, 0.02, 0.05])} s={[0.05, 0.03, 0.09]} c={SKIN} />
        </group>
      ))}
      {/* the skirt and the sash */}
      <Seg a={add(hip, [0, -0.32, 0])} b={add(hip, [0, 0.1, 0])} r0={0.25} r1={0.17} c={SKIRT} />
      <Seg a={add(hip, [0, 0.06, 0])} b={add(hip, [0, 0.14, 0])} r0={0.18} r1={0.17} c={GILT} metal glow={glow} />
      {/* ปีกนกแอ่น: the silver wings swept out and up from the hips */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Seg a={add(hip, [s * 0.15, 0.08, -0.06])} b={add(hip, [s * 0.4, 0.2, -0.14])} r0={0.07} r1={0.035} c={SILVER} flat={0.25} metal />
          <Seg a={add(hip, [s * 0.38, 0.19, -0.13])} b={add(hip, [s * 0.5, 0.42, -0.16])} r0={0.035} r1={0.01} c={SILVER} flat={0.3} metal />
        </group>
      ))}
      {/* หางหงส์: the swan tail arching up behind */}
      <Seg a={add(hip, [0, 0.02, -0.15])} b={add(hip, [0, 0.16, -0.42])} r0={0.07} r1={0.06} c={GILT_DK} flat={0.4} metal />
      <Seg a={add(hip, [0, 0.16, -0.42])} b={add(hip, [0, 0.46, -0.6])} r0={0.06} r1={0.04} c={BEAD_R} flat={0.4} />
      <Seg a={add(hip, [0, 0.46, -0.6])} b={add(hip, [0, 0.76, -0.56])} r0={0.04} r1={0.01} c={GILT} flat={0.4} metal glow={glow} />
      {/* the torso in the beaded vest: red with a black yoke and gold bead lozenges */}
      <Seg a={add(hip, [0, 0.1, 0])} b={chest} r0={0.15} r1={0.19} c={BEAD_R} />
      <Seg a={add(chest, [0, -0.08, 0])} b={add(chest, [0, 0.06, 0])} r0={0.2} r1={0.17} c={BEAD_K} />
      {[0, 1, 2].map((r) =>
        [-1, 0, 1].map((c) => (
          <Ball key={`${r}${c}`} p={add(hip, [c * 0.08, 0.2 + r * 0.11, 0.16 + (r === 2 ? 0.02 : 0)])} s={[0.028, 0.028, 0.012]} c={GILT} metal glow={glow} />
        )),
      )}
      {/* the gilt breast plate (ทับทรวง) and the collar */}
      <mesh position={add(chest, [0, -0.1, 0.18])} rotation-z={Math.PI / 4}>
        <boxGeometry args={[0.09, 0.09, 0.02]} />
        <Mat c={GILT} metal glow={glow} />
      </mesh>
      <mesh position={add(chest, [0, 0.04, 0])} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.15, 0.025, 6, 14]} />
        <Mat c={GILT} metal glow={glow} />
      </mesh>
      <Seg a={chest} b={neck} r0={0.06} r1={0.055} c={SKIN} />
      <Ball p={head} s={[0.1, 0.115, 0.1]} c={SKIN} />
      {/* the เทริด: a gilt band, two tiers and the tall spire */}
      <Seg a={crownBase} b={add(crownBase, [0, 0.07, 0])} r0={0.11} r1={0.1} c={GILT} metal glow={glow} />
      <Seg a={add(crownBase, [0, 0.07, 0])} b={add(crownBase, [0, 0.16, 0])} r0={0.085} r1={0.06} c={GILT_DK} metal />
      <Seg a={add(crownBase, [0, 0.16, 0])} b={add(crownBase, [0, 0.22, 0])} r0={0.065} r1={0.05} c={GILT} metal glow={glow} />
      <Seg a={add(crownBase, [0, 0.22, 0])} b={add(crownBase, [0, 0.52, 0])} r0={0.045} r1={0.004} c={GILT} metal glow={glow} />
      {/* the ear flaps of the crown */}
      {[-1, 1].map((s) => (
        <Seg key={s} a={add(crownBase, [s * 0.1, 0.02, 0])} b={add(crownBase, [s * 0.13, -0.14, -0.02])} r0={0.03} r1={0.015} c={GILT} flat={0.4} metal />
      ))}
      {/* arms: the bead-sleeved shoulder, bare forearms, gilt bracelets, the long nails */}
      {arms.map(({sh, e, w, t, nail, s}) => (
        <group key={s}>
          <Ball p={sh} s={[0.075, 0.07, 0.07]} c={BEAD_R} />
          <Seg a={sh} b={e} r0={0.055} r1={0.045} c={BEAD_R} />
          <Seg a={e} b={w} r0={0.042} r1={0.034} c={SKIN} />
          <Seg a={add(w, [0, 0, 0])} b={mix(w, e, 0.18)} r0={0.045} r1={0.045} c={GILT} metal glow={glow} />
          <Seg a={w} b={t} r0={0.034} r1={0.022} c={SKIN} flat={0.5} />
          <Seg a={t} b={nail} r0={0.014} r1={0.003} c={GILT} metal glow={glow} />
        </group>
      ))}
    </group>
  );
};
