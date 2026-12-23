// What every shot of the film shares: a stage with its own lens and grade, a sky the depth of
// field can blur, soft puffs, and moves that ease.
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {Bloom, DepthOfField, EffectComposer, N8AO, ToneMapping} from '@react-three/postprocessing';
import {ToneMappingMode} from 'postprocessing';
import React, {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {glowTexture} from '../../engine/parts';
import {H, W, clamp01} from '../../lib';

export type V = [number, number, number];
export type Pose = {p: V; at: V; fov: number; up?: V};

/** 0..1 with no jerk at either end */
export const ease = (a: number, b: number, t: number) => {
  const u = clamp01((t - a) / (b - a));
  return u * u * u * (u * (u * 6 - 15) + 10);
};
/** poses at times, eased from one to the next */
export const move = (t: number, keys: [number, Pose][]): Pose => {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const [t0, a] = keys[i];
  const [t1, b] = keys[i + 1];
  const e = ease(t0, t1, t);
  const l = (x: V, y: V) => x.map((v, k) => v + (y[k] - v) * e) as V;
  return {p: l(a.p, b.p), at: l(a.at, b.at), fov: a.fov + (b.fov - a.fov) * e, up: a.up};
};
/** Noise for the shaders, hashed in whole numbers. The usual fract(sin(dot())) rounds differently on each side of a
 *  cell on a real graphics card (never in the software renderer), which cut the ripples into rectangles. Takes whole-number cells. */
export const HASH = /* glsl */ `
uint hu(uint x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;x^=x>>16;return x;}
uint hc(vec3 p){ivec3 i=ivec3(floor(p+.5));return hu(uint(i.x)+hu(uint(i.y)+hu(uint(i.z)+0x9e3779b9U)));}
float hf(uint x){return float(x>>8)/16777216.;}
float h1(vec3 p){return hf(hc(p));}
float h1(vec2 p){return hf(hc(vec3(p,0.)));}
vec3 h3(vec3 p){uint a=hc(p),b=hu(a+1U);return vec3(hf(a),hf(b),hf(hu(b+1U)));}
`;

export const hash = (i: number, k = 0) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;

let PUFF: THREE.Texture | null = null;
export const puff = () => (PUFF ??= glowTexture('rgba(255,255,255,0.85)', 'rgba(255,255,255,0.75)'));
let GLOW: THREE.Texture | null = null;
/** a light's halo: bright in the middle and falling off long */
export const halo = () => {
  if (GLOW) return GLOW;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (let i = 0; i <= 12; i++) r.addColorStop(i / 12, `rgba(255,255,255,${(1 - i / 12) ** 2.4})`);
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  return (GLOW = new THREE.CanvasTexture(c));
};
export const Halo: React.FC<{at: V; s: number; c: string; k: number}> = ({at, s, c, k}) =>
  k > 0.004 ? (
    <sprite position={at} scale={s}>
      <spriteMaterial map={halo()} color={c} transparent opacity={k} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </sprite>
  ) : null;

/** A sky the lens can blur: with nothing behind the subject the depth of field draws a dark rim
 *  on every edge. The colours run up the frame, not the world. */
export const Sky: React.FC<{top: string; low: string; from?: number; to?: number}> = ({top, low, from = 0.3, to = 1}) => {
  const m = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {a: {value: new THREE.Color()}, b: {value: new THREE.Color()}, r: {value: new THREE.Vector2()}},
        vertexShader: 'varying vec4 p;void main(){p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p;}',
        fragmentShader: 'varying vec4 p;uniform vec3 a,b;uniform vec2 r;void main(){float y=p.y/p.w*.5+.5;gl_FragColor=vec4(mix(b,a,smoothstep(r.x,r.y,y)),1.);}',
      }),
    [],
  );
  m.uniforms.a.value.set(top);
  m.uniforms.b.value.set(low);
  m.uniforms.r.value.set(from, to);
  return (
    <mesh material={m} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[900, 32, 16]} />
    </mesh>
  );
};

const Lens: React.FC<{cam: Pose}> = ({cam}) => {
  const c = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const advance = useThree((s) => s.advance);
  useLayoutEffect(() => {
    c.up.set(...(cam.up ?? [0, 1, 0]));
    c.position.set(...cam.p);
    c.fov = cam.fov;
    c.lookAt(...cam.at);
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
    advance(performance.now());
  });
  return null;
};

export const Stage: React.FC<{cam: Pose; focus?: V; range?: number; bokeh?: number; bloom?: number; bloomFrom?: number; ao?: number; exposure?: number; children: React.ReactNode}> = ({
  cam, focus, range = 3, bokeh = 0, bloom = 0, bloomFrom = 0.8, ao = 0.35, exposure = 1.1, children,
}) => (
  <ThreeCanvas
    width={W}
    height={H}
    frameloop="never"
    shadows
    gl={{antialias: true, alpha: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: exposure}}
    camera={{fov: cam.fov, near: 0.08, far: 2000, position: cam.p}}
  >
    <EffectComposer multisampling={4} frameBufferType={THREE.HalfFloatType}>
      {[
        ...(ao > 0 ? [<N8AO key="ao" aoRadius={ao} intensity={2} distanceFalloff={0.6} quality="medium" halfRes={false} />] : []),
        ...(bokeh > 0 ? [<DepthOfField key="dof" target={focus ?? cam.at} worldFocusRange={range} bokehScale={bokeh} />] : []),
        ...(bloom > 0.02 ? [<Bloom key="bloom" intensity={bloom} luminanceThreshold={bloomFrom} luminanceSmoothing={0.25} mipmapBlur />] : []),
        <ToneMapping key="tone" mode={ToneMappingMode.ACES_FILMIC} />,
      ]}
    </EffectComposer>
    {children}
    <Lens cam={cam} />
  </ThreeCanvas>
);

export const Box: React.FC<{at: V; s: V; c: string; r?: number; m?: number; e?: string; ek?: number; shadow?: boolean}> = ({at, s, c, r = 0.85, m = 0, e = '#000000', ek = 0, shadow = true}) => (
  <mesh position={at} castShadow={shadow} receiveShadow={shadow}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e} emissiveIntensity={ek} />
  </mesh>
);

/** A curved flake of the stucco: the one that tells the story. `n` picks its outline. */
const flakes = new Map<number, THREE.BufferGeometry>();
export const flake = (n: number) => {
  let g = flakes.get(n);
  if (g) return g;
  const k = 7 + (n % 3);
  const s = new THREE.Shape(Array.from({length: k}, (_, i) => {
    const a = ((i + (hash(n * 31 + i) - 0.5) * 0.7) / k) * Math.PI * 2;
    const r = 0.62 + 0.42 * hash(n * 17 + i, 3);
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r * 0.82);
  }));
  g = new THREE.ExtrudeGeometry(s, {depth: 0.12, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.03, bevelSegments: 1, steps: 1});
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - 0.22 * (p.getX(i) ** 2 + p.getY(i) ** 2) + 0.03 * Math.sin(p.getX(i) * 9 + n) * Math.cos(p.getY(i) * 8));
  g.computeVertexNormals();
  flakes.set(n, g);
  return g;
};
