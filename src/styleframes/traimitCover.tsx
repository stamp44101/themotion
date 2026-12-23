// Style frames for the Wat Traimit trial reel's cover (docs/briefs/traimit.md). The rules of
// experiments §17-§20: the whole land tile, the symbol at legend scale, half made by hand at
// frame 0 and changing shape through the title. The river is provisional until the geo pass.
// LAY: villagers on bamboo plaster over the gold as the town burns behind.
// CRACK: the plaster image, a crack running out from the chest with the gold behind it.
// FALL: 2498, people on the ropes, the shell coming away from one side.
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {KORAT} from '../cities/korat';
import {glowTexture} from '../engine/parts';
import {buildStory} from '../engine/story';
import type {CityConfig, LandmarkProps} from '../engine/types';
import {sstep} from '../lib';
import {Image, useRoom, type Shell} from '../landmarks/traimit/Image';
import {Pail, Person, Pole} from '../landmarks/traimit/People';

type V = [number, number, number];
let PUFF: THREE.Texture | null = null;
const puff = () => (PUFF ??= glowTexture('rgba(255,255,255,0.85)', 'rgba(255,255,255,0.75)'));
/** A sky the lens can blur: with nothing behind the tile the depth of field draws a dark rim on every edge. */
const Sky: React.FC<{top: string; low: string}> = ({top, low}) => {
  const m = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {a: {value: new THREE.Color(top)}, b: {value: new THREE.Color(low)}},
        vertexShader: 'varying vec4 p;void main(){p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p;}',
        fragmentShader: 'varying vec4 p;uniform vec3 a,b;void main(){float y=p.y/p.w*.5+.5;gl_FragColor=vec4(mix(b,a,smoothstep(.3,1.,y)),1.);}',
      }),
    [top, low],
  );
  return (
    <mesh material={m} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[900, 32, 16]} />
    </mesh>
  );
};
const AT: [number, number] = [5, -4];
const S = 12.2;
const BASE = 0.62; // the pedestal's height, metres
const DAY = {key: '#fff0d2', keyK: 7, fill: '#a9ccff', fillK: 2.2, floor: '#c9a868', sky: '#6d86a8'};

const Pedestal: React.FC = () => (
  <group>
    {[[2.25, 1.55, 0.16, 0, '#a4573a'], [2.05, 1.38, 0.14, 0.16, '#b8694a'], [1.86, 1.22, 0.32, 0.3, '#a4573a']].map(([x, z, h, y, c], i) => (
      <mesh key={i} position={[0, (y as number) + (h as number) / 2, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[(x as number) * 2, h as number, (z as number) * 2]} />
        <meshStandardMaterial color={c as string} roughness={0.85} />
      </mesh>
    ))}
    {/* lotus petals round the top step */}
    {Array.from({length: 26}, (_, i) => {
      const x = -1.8 + (i / 25) * 3.6;
      return (
        <mesh key={i} position={[x, 0.47, 1.25]} scale={[0.085, 0.14, 0.05]} castShadow>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#d9a63c" metalness={0.5} roughness={0.4} />
        </mesh>
      );
    })}
  </group>
);

const Scaffold: React.FC = () => (
  <group>
    {[-1, 1].map((s) => (
      <group key={s}>
        {[1.95, 2.68].flatMap((x) => [-0.75, 0.75].map((z) => <Pole key={`${x}${z}`} a={[s * x, x < 2 ? 0.3 : 0, z]} b={[s * x + s * 0.03, 2.95, z]} r={0.045} />))}
        {[1.3].map((y) => (
          <group key={y}>
            <mesh position={[s * 2.15, y, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.12, 0.06, 1.8]} />
              <meshStandardMaterial color="#a87f45" roughness={0.9} />
            </mesh>
            {[-0.75, 0.75].map((z) => <Pole key={z} a={[s * 1.58, y - 0.06, z]} b={[s * 2.95, y - 0.06, z]} />)}
          </group>
        ))}
        {[-0.75, 0.75].map((z) => <Pole key={z} a={[s * 1.9, 2.45, z]} b={[s * 2.85, 2.45, z]} />)}
        <Pole a={[s * 1.97, 0.4, 0.78]} b={[s * 2.68, 1.25, 0.78]} r={0.03} />
        <Pole a={[s * 2.68, 1.35, 0.78]} b={[s * 1.97, 2.85, 0.78]} r={0.03} />
      </group>
    ))}
  </group>
);

const IND = '#34466e';
const RAW = '#cdb890';
const WHT = '#efe9dc';

const Builders: React.FC<{t: number}> = ({t}) => {
  const w = (p: number) => Math.sin(t * 5 + p) * 0.09;
  // the plasterers face the image: hands go up and down its arms and knees
  const reach = (p: number): [V, V] => [[-0.2, 1.0, 0.5], [0.14, 1.16 + w(p), 0.76]];
  return (
    <group>
      <Person at={[-1.72, 1.33, 0.0]} yaw={Math.PI / 2 - 0.1} hands={reach(0)} cloth={IND} tool="trowel" lean={0.32} i={0} />
      <Person at={[1.7, 1.33, 0.0]} yaw={-Math.PI / 2 + 0.1} hands={reach(1.7)} cloth={RAW} tool="trowel" lean={0.32} i={1} />
      <Person at={[-2.42, 1.33, 0.45]} yaw={Math.PI / 2 + 0.5} hands={[[-0.16, 0.85, 0.3], [0.16, 0.85, 0.3]]} cloth={WHT} tool="pail" i={2} />
      <Person at={[2.44, 1.33, -0.4]} yaw={-Math.PI / 2} hands={[[-0.16, 0.85, 0.3], [0.16, 0.85, 0.3]]} cloth={IND} tool="pail" i={0} />
      {/* on the ground: carrying, mixing, passing up */}
      <Person at={[-0.95, 0.16, 1.47]} yaw={Math.PI - 0.15} hands={reach(2.2)} cloth={RAW} tool="trowel" lean={0.12} i={1} />
      <Person at={[1.1, 0.16, 1.47]} yaw={Math.PI + 0.2} hands={reach(4.1)} cloth={IND} shirt={WHT} tool="trowel" lean={0.12} i={2} />
      <Person at={[2.75, 0, 1.75 + 0.12 * Math.sin(t)]} yaw={-2.2} hands={[[-0.16, 0.86, 0.3], [0.16, 0.86, 0.3]]} cloth={WHT} tool="pail" i={1} />
      <Person at={[-2.95, 0, 1.9]} yaw={1.9} hands={[[-0.16, 0.86, 0.3], [0.16, 0.86, 0.3]]} cloth={IND} tool="pail" i={2} />
      <Person at={[0.75, 0, 3.1]} yaw={-1.9} hands={[[-0.12, 0.42, 0.55 + w(0)], [0.12, 0.42, 0.5 + w(0)]]} cloth={IND} lean={0.55} i={0} kneel />
      <mesh position={[0.05, 0.02, 3.0]} scale={[0.62, 0.34, 0.5]} castShadow>
        <sphereGeometry args={[1, 20, 10]} />
        <meshStandardMaterial color="#f7f3ea" roughness={0.95} />
      </mesh>
      {([[-0.8, 0.12, 2.9], [-1.15, 0.12, 3.15], [1.75, 0.12, 2.75], [-2.45, 1.45, -0.55], [2.4, 1.45, 0.5]] as V[]).map((p, i) => <Pail key={i} at={p} />)}
    </group>
  );
};

/** Smoke and fire on the horizon: the war coming, at the far edge of the land. */
const War: React.FC<{t: number; terrainH: LandmarkProps['terrainH']}> = ({t, terrainH}) => (
  <group>
    {[[-40, -34, 1.1], [-24, -45, 1.2], [18, -46, 1.1], [34, -44, 1.3], [44, -30, 0.9]].map(([x, z, k], i) => (
      <group key={i} position={[x, terrainH(x, z), z]} scale={k}>
        {Array.from({length: 22}, (_, j) => {
          const u = (j / 22 + t * 0.045) % 1;
          return (
            <sprite key={j} position={[u * u * 13 + Math.sin(j * 2.4 + t) * 0.6, 1 + u * 30, Math.cos(j * 1.7) * 0.8]} scale={5 + u * 15}>
              <spriteMaterial map={puff()} color={u < 0.12 ? '#c2622c' : '#2b2524'} transparent opacity={0.95 * (1 - u) ** 0.8 * Math.min(1, u * 12)} depthWrite={false} />
            </sprite>
          );
        })}
        {Array.from({length: 9}, (_, j) => {
          const f = 0.7 + 0.3 * Math.sin(t * 11 + j * 2.1);
          return (
            <mesh key={j} position={[Math.sin(j * 2.4) * 2.4, 1.2 * f, Math.cos(j * 2.4) * 1.8]} scale={[0.75, 2.3 * f, 0.75]}>
              <coneGeometry args={[1, 1.6, 7]} />
              <meshBasicMaterial color={j % 2 ? '#ffb13d' : '#ff6a1f'} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    ))}
  </group>
);

/** Pieces of stucco coming off the gold side, one after another, and lying where they land. */
const Pieces: React.FC<{t: number; n: number; side: boolean}> = ({t, n, side}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const r = (k: number) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
      const age = t + 1.6 - r(0) * 3.4;
      const x0 = side ? 0.1 + r(1) * 1.1 : (r(1) - 0.5) * 1.3;
      const y0 = 1.1 + r(2) * (side ? 1.9 : 0.9);
      const vx = (side ? 0.55 : 0) + (r(3) - 0.5) * 1.6;
      const a = Math.max(0, age);
      const floor = 0.05;
      const y = y0 + BASE + 0.5 * a - 2.6 * a * a;
      const land = (0.5 + Math.sqrt(0.25 + 10.4 * (y0 + BASE - floor))) / 5.2;
      const b = Math.min(a, land);
      o.position.set(x0 + vx * b, Math.max(floor, y), 0.55 + (1.1 + r(4) * 1.5) * b);
      o.rotation.set(b * 4 * r(5), b * 5 * r(6), b * 4 * r(7));
      if (a >= land) o.rotation.set(0.15 * r(5), r(6) * 6, 0.15 * r(7));
      const k = age <= 0 ? 0 : 0.05 + 0.1 * r(8);
      o.scale.set(k * 1.5, k * 0.32, k * 1.1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, n]} castShadow frustumCulled={false}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#f1ece1" roughness={0.9} flatShading />
    </instancedMesh>
  );
};

/** 2498: two teams on ropes tied round the pedestal. */
const Movers: React.FC<{t: number}> = ({t}) => (
  <group>
    {[-1, 1].flatMap((s) => {
      const z0 = 1.4;
      const dir = new THREE.Vector3(s * 0.36, 0, 0.93);
      const team = Array.from({length: 3}, (_, i) => {
        const d = 0.5 + i * 0.58;
        const p: V = [s * 1.75 + dir.x * d, 0, z0 + dir.z * d];
        const pull = 0.05 * Math.sin(t * 4 + i * 0.4);
        return (
          <Person key={`${s}${i}`} at={p} yaw={Math.atan2(-dir.x, -dir.z)} hands={[[-0.05, 0.98, 0.42 + pull], [0.05, 0.98, 0.26 + pull]]} cloth={[IND, '#5a5148', '#6b6f78'][i % 3]} shirt={[WHT, '#d8cdb6', '#c7d3dd'][(i + (s > 0 ? 1 : 0)) % 3]} lean={-0.3} i={i} />
        );
      });
      return [<Pole key={`r${s}`} a={[s * 1.75, 0.4, z0]} b={[s * 1.75 + dir.x * 2.1, 1.0, z0 + dir.z * 2.1]} r={0.03} c="#d9c28c" />, ...team];
    })}
  </group>
);

const cover = (kind: 'lay' | 'crack' | 'fall'): CityConfig => {
  const camera: [number, number, number, number, number, number, number, number][] = [
    [0, 4, 27, 0, 322, kind === 'fall' ? 12 : -12, 24, 30],
    [3, 4, 28, 0, 282, kind === 'fall' ? 5 : -5, 22, 30],
    [6, 4, 28, 0, 170, 0, 18, 30],
  ];
  const STORY = buildStory({duration: 60, before: 400, after: 2026, camera: [], beats: [{id: 'open', t: [0, 8], year: [500, 501], camera}]});
  const Landmarks: React.FC<LandmarkProps> = ({t, terrainH}) => {
    const env = useRoom(DAY);
    const go = sstep(0, 3, t);
    const shell: Shell =
      kind === 'lay' ? {mode: 'lay', k: 0.3 + 0.3 * go, glow: 0} : kind === 'crack' ? {mode: 'crack', k: 0.34 + 0.42 * go, glow: 1.3} : {mode: 'split', k: 0.44 + 0.2 * go, glow: 0.7};
    return (
      <group>
        {kind === 'lay' ? <Sky top="#2f2a48" low="#f29a4e" /> : kind === 'crack' ? <Sky top="#1f4a78" low="#ffdca0" /> : <Sky top="#2f86cf" low="#bfe4ff" />}
        {kind === 'lay' && <War t={t} terrainH={terrainH} />}
        <group position={[AT[0], terrainH(...AT), AT[1]]} scale={S}>
          <mesh position={[0, 0.012, 0.35]} rotation-x={-Math.PI / 2} receiveShadow>
            <circleGeometry args={[3.2, 64]} />
            <meshStandardMaterial color="#d3bd8f" roughness={0.95} />
          </mesh>
          <Pedestal />
          <group position={[0, BASE, 0]}>
            <Image env={env} envK={1.15} shell={shell} step={0.02} />
          </group>
          {kind === 'lay' && <Scaffold />}
          {kind === 'lay' && <Builders t={t} />}
          {kind === 'fall' && <Movers t={t} />}
          {/* one monk with a lamp, alone with what the crack shows */}
          {kind === 'crack' && <Person at={[-1.25, 0, 2.55]} yaw={Math.PI - 0.45} hands={[[-0.2, 0.86, 0.2], [0.22, 1.25, 0.42]]} cloth="#d9791f" shirt="#d9791f" i={1} monk />}
          {kind !== 'lay' && <Pieces t={t} n={kind === 'fall' ? 70 : 30} side={kind === 'fall'} />}
        </group>
      </group>
    );
  };
  return {
    ...KORAT,
    id: `traimit-${kind}`,
    look: 'shader',
    story: {
      captions: [],
      eras: [],
      yearAt: STORY.yearAt,
      beat: STORY.beat,
      beats: STORY.beats,
      intro: {kicker: 'ตำนานใน 1 นาที', title: 'หลวงพ่อทองคำ', sub: 'ใครจะไปเชื่อ ว่ารอดเพราะปูนขาว'},
      finale: KORAT.story.finale,
      approxBefore: 1650,
    },
    layout: {
      ...KORAT.layout,
      peaks: [],
      // the Chao Phraya round Rattanakosin and past Sampheng, provisional (~100 m/unit)
      rivers: [{path: [[-34, -50], [-40, -32], [-43, -10], [-41, 12], [-34, 28], [-20, 37], [0, 41], [20, 41], [46, 38]], width: 3.8}],
      bridges: [],
      rail: undefined,
      trains: [],
      noWall: true,
      noMoat: true,
      gates: [],
      city: {...KORAT.layout.city, hx: 1, hz: 1, groundFrom: 1e9},
      villages: {centers: [[-34, -22], [-30, -40], [40, 28], [42, -20], [-12, -44], [16, -46], [40, -40]], built: [300, 60]},
      paddies: [250, 420],
      clearings: [[AT[0], AT[1] + 3, 42, -1e9]],
      sites: [[AT[0], AT[1] + 3, 38]],
      openGround: [],
      roads: [],
      towers: [],
      cameraKeys: STORY.cameraKeys,
    },
    Landmarks,
    callouts: [],
    actors: [],
    gloom: () => 0,
  };
};

export const TRAIMIT_LAY = cover('lay');
export const TRAIMIT_CRACK = cover('crack');
export const TRAIMIT_FALL = cover('fall');
