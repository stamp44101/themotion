// The hall it was made for, then the years nobody knew: the river, where only the reflection tells the truth, and the tin roof
// in a street of gold shops.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {clamp01, mix, sstep} from '../../lib';
import {DAY, Pedestal} from './cover';
import {Statue, type Room} from './Image';
import {Box, Halo, halo, Sky, Stage, ease, hash, move, type V} from './kit';
import {Person, Pole, WAI_KNEEL} from './People';
import {when} from './timeline';

/** 7-12 s: a frame inside a frame inside a frame. Laterite columns, dawn between them, gold at the end. */
export const Hall: React.FC<{t: number}> = ({t}) => {
  const room = {key: '#ffe2ae', keyK: 8, fill: '#8fc0b0', fillK: 1.6, floor: '#b07a3a', sky: '#5a4a38'};
  const image = <Statue room={room} envK={1.35} step={0.022} />;
  const portals = useMemo(
    () =>
      ([[10, 1.3, 2.75, 3.95, '#6a3a2a'], [5, 1.78, 3.4, 4.95, '#8a4e36']] as const).map(([z, w, y, top, c]) => {
        // one outline that walks up and over the doorway: a hole open at the floor will not triangulate
        const s = new THREE.Shape();
        s.moveTo(-9, 0);
        s.lineTo(-w, 0);
        s.lineTo(-w, y);
        s.quadraticCurveTo(-w * 0.92, y + (top - y) * 0.62, 0, top);
        s.quadraticCurveTo(w * 0.92, y + (top - y) * 0.62, w, y);
        s.lineTo(w, 0);
        s.lineTo(9, 0);
        s.lineTo(9, 11);
        s.lineTo(-9, 11);
        s.closePath();
        return {z, c, g: new THREE.ExtrudeGeometry(s, {depth: 0.7, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2})};
      }),
    [],
  );
  const cols = [1.4, 3.6, 7.6];
  return (
    <Stage cam={move(t, [[6.8, {p: [0.5, 1.5, 24], at: [0, 2.9, 0], fov: 26}], [11.9, {p: [-0.25, 1.75, 16.8], at: [0, 2.95, 0], fov: 26}]])} bokeh={2.6} focus={[0, 2, 0]} range={7} bloom={0.55} bloomFrom={0.9} ao={0.6} exposure={1.15}>
      <Sky top="#2c3a34" low="#e8c48a" from={0.2} to={0.95} />
      <hemisphereLight args={['#d8e6d0', '#7a5230', 0.7]} />
      <directionalLight position={[-11, 9, 5]} intensity={3.4} color="#ffdca0" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0006} shadow-normalBias={0.04}>
        <orthographicCamera attach="shadow-camera" args={[-14, 14, 12, -8, 0.5, 40]} />
      </directionalLight>
      <pointLight position={[0, 3.2, 3.2]} intensity={16} distance={9} color="#ffc060" />
      {/* the polished floor holds a second image */}
      <group scale={[1, -1, 1]}>
        <Pedestal />
        <group position={[0, 0.62, 0]}>{image}</group>
      </group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 10]} receiveShadow>
        <planeGeometry args={[26, 46]} />
        <meshStandardMaterial color="#8a5a3c" roughness={0.5} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, -8, 10]}>
        <boxGeometry args={[40, 0.1, 60]} />
        <meshBasicMaterial color="#5a3a26" />
      </mesh>
      {/* the niche: a leaf of gold flame behind the image */}
      <Box at={[0, 4.4, -2.1]} s={[14, 9, 0.4]} c="#7c4a34" r={0.95} />
      <Halo at={[0, 2.9, -1.7]} s={7.5} c="#ffb04a" k={0.6} />
      <Pedestal />
      <group position={[0, 0.62, 0]}>{image}</group>
      {cols.flatMap((z) =>
        [-1, 1].map((s) => (
          <group key={`${s}${z}`} position={[s * 2.75, 0, z]}>
            {Array.from({length: 9}, (_, i) => (
              <mesh key={i} position={[0, 0.42 + i * 0.68, 0]} rotation-y={0.4 * hash(i + z)} castShadow receiveShadow>
                <cylinderGeometry args={[0.43, 0.44, 0.65, 20]} />
                <meshStandardMaterial color={mix('#a0583a', '#7f4430', hash(i * 3 + z, s + 2))} roughness={0.98} />
              </mesh>
            ))}
            <Box at={[0, 6.35, 0]} s={[1.15, 0.32, 1.15]} c="#8a4c34" />
          </group>
        )),
      )}
      {cols.map((z) => (
        <group key={z} position-z={z}>
          <Box at={[0, 6.7, 0]} s={[8, 0.4, 0.42]} c="#4e2f20" />
          <Pole a={[-3.4, 6.8, 0]} b={[0, 9, 0]} r={0.13} c="#4e2f20" />
          <Pole a={[3.4, 6.8, 0]} b={[0, 9, 0]} r={0.13} c="#4e2f20" />
        </group>
      ))}
      {/* the doorways the eye goes through on its way in */}
      {portals.map(({z, g, c}) => (
        <group key={z} position={[0, 0, z]}>
          <mesh geometry={g} castShadow receiveShadow>
            <meshStandardMaterial color={c} roughness={0.98} />
          </mesh>
        </group>
      ))}
      {/* dawn, falling in between the columns */}
      {[1, 3.4, 6.6, 8.6].map((z, i) => (
        <mesh key={z} position={[-1.6, 3, z + 1.5]} rotation={[0, 0.25, -0.86]} renderOrder={6}>
          <planeGeometry args={[9, 1.15]} />
          <meshBasicMaterial map={halo()} color="#ffd890" transparent opacity={0.3 + 0.07 * Math.sin(t * 0.9 + i)} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
      ))}
      {Array.from({length: 46}, (_, i) => (
        <mesh key={i} position={[(hash(i) - 0.5) * 5, 0.4 + 5 * hash(i, 1) + 0.15 * Math.sin(t * 0.7 + i), 2 + 14 * hash(i, 2)]} scale={0.008 + 0.012 * hash(i, 3)}>
          <sphereGeometry args={[1, 6, 5]} />
          <meshBasicMaterial color="#ffe6ae" toneMapped={false} transparent opacity={0.7} />
        </mesh>
      ))}
      {[[-1.25, 3.4], [1.25, 3.4], [-1.5, 5.4], [1.5, 5.4]].map(([x, z], i) => (
        <group key={i}>
          <Person at={[x, 0, z]} yaw={Math.PI + 0.12 * Math.sign(x)} hands={WAI_KNEEL} cloth={i % 2 ? '#34466e' : '#cdb890'} shirt="#efe9dc" i={i} kneel lean={0.12} />
          <mesh position={[x * 0.62, 0.12, z - 0.8]}>
            <cylinderGeometry args={[0.035, 0.04, 0.24, 10]} />
            <meshStandardMaterial color="#fff0cc" emissive="#ffb04a" emissiveIntensity={0.4} />
          </mesh>
          <Halo at={[x * 0.62, 0.31, z - 0.8]} s={0.9} c="#ffb050" k={0.75 + 0.12 * Math.sin(t * 14 + i * 2)} />
        </group>
      ))}
    </Stage>
  );
};

type Flat = {x: number; kind: 'palm' | 'prang' | 'chedi' | 'house' | 'roof'; k: number};
/** Cut-paper shapes along the bank. */
const Paper: React.FC<{items: Flat[]; z: number; c: string}> = ({items, z, c}) => {
  const geo = useMemo(() => {
    const poly = (pts: [number, number][]) => new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))));
    const sym = (pts: [number, number][]) => poly([...pts, ...pts.slice().reverse().map(([x, y]) => [-x, y] as [number, number])]);
    return {
      prang: sym([[1.5, 0], [1.4, 0.7], [1.15, 0.8], [1.05, 1.5], [0.85, 1.6], [0.8, 2.6], [0.72, 3.6], [0.5, 4.5], [0.2, 5], [0.07, 5.1], [0.05, 6]]),
      chedi: sym([[1.3, 0], [1.25, 0.5], [1, 0.6], [0.95, 1], [0.8, 1.7], [0.45, 2.1], [0.3, 2.2], [0.24, 2.5], [0.1, 3.4], [0.02, 4.6]]),
      roof: sym([[2.2, 0], [2.2, 1.2], [2.6, 1.25], [1.7, 2.1], [1.8, 2.15], [0.9, 3.2], [0.1, 4.2], [0.04, 4.8]]),
      house: poly([[-1.2, 0], [-1.2, 1.0], [-1.55, 0.95], [-0.7, 2], [0.7, 2], [1.55, 0.95], [1.2, 1.0], [1.2, 0]]),
      palm: (() => {
        const s: [number, number][] = [[-0.09, 0], [0.02, 3]];
        for (let i = 0; i < 9; i++) {
          const a = Math.PI * (1.12 - (i / 8) * 1.24);
          s.push([0.05 + Math.cos(a) * 1.25, 3.1 + Math.sin(a) * 0.85 - 0.3], [0.05 + Math.cos(a - 0.08) * 0.34, 3.12 + Math.sin(a - 0.08) * 0.3]);
        }
        s.push([0.12, 3], [0.09, 0]);
        return poly(s);
      })(),
    };
  }, []);
  return (
    <group position-z={z}>
      <mesh position={[0, -0.05, -0.05]}>
        <planeGeometry args={[90, 0.7]} />
        <meshBasicMaterial color={c} side={THREE.DoubleSide} />
      </mesh>
      {items.map((it, i) => (
        <mesh key={i} position={[it.x, 0.1, 0.01 * (i % 5)]} scale={it.k} geometry={geo[it.kind]}>
          <meshBasicMaterial color={c} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
};
const FAR: Flat[] = [{x: -15, kind: 'chedi', k: 1}, {x: -9.4, kind: 'roof', k: 0.9}, {x: -5.4, kind: 'chedi', k: 0.75}, {x: 3.8, kind: 'prang', k: 1.05}, {x: 6.6, kind: 'prang', k: 0.6}, {x: 1.4, kind: 'prang', k: 0.6}, {x: 10.6, kind: 'roof', k: 1}, {x: 15, kind: 'chedi', k: 1}, {x: 20, kind: 'roof', k: 1}];
const NEAR: Flat[] = [{x: -10, kind: 'palm', k: 1}, {x: -7.4, kind: 'house', k: 0.7}, {x: -6, kind: 'palm', k: 0.8}, {x: -3.9, kind: 'palm', k: 1.05}, {x: 5, kind: 'house', k: 0.75}, {x: 6.8, kind: 'palm', k: 1.1}, {x: 8.3, kind: 'house', k: 0.6}, {x: 11, kind: 'palm', k: 0.9}, {x: 14, kind: 'house', k: 0.8}];

const Boat: React.FC<{t: number; gold: number; room: Room}> = ({t, gold, room}) => {
  const hull = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-4.5, 0.95);
    s.bezierCurveTo(-3.6, 0.1, -2.6, -0.32, -1.6, -0.36);
    s.lineTo(1.6, -0.36);
    s.bezierCurveTo(2.6, -0.32, 3.6, 0.1, 4.5, 0.95);
    s.bezierCurveTo(3.4, 0.45, 2.4, 0.3, 1.6, 0.28);
    s.lineTo(-1.6, 0.28);
    s.bezierCurveTo(-2.4, 0.3, -3.4, 0.45, -4.5, 0.95);
    const g = new THREE.ExtrudeGeometry(s, {depth: 2.2, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.1, bevelSegments: 3, curveSegments: 20});
    g.translate(0, 0, -1.1);
    return g;
  }, []);
  const row = Math.sin(t * 2.2);
  return (
    <group rotation-z={0.012 * Math.sin(t * 1.4)}>
      <mesh geometry={hull}>
        <meshStandardMaterial color="#6b3a26" roughness={0.7} />
      </mesh>
      <Box at={[0, 0.18, 1.2]} s={[5.4, 0.07, 0.06]} c="#c8873c" />
      <Box at={[0, 0.36, 0]} s={[3.5, 0.18, 2]} c="#94503a" />
      <group position={[0, 0.45, 0]} scale={0.98}>
        <Statue room={room} envK={1.3} shell={{mode: 'burst', k: gold * 2.35 - 1, glow: 0.8 * Math.sin(gold * Math.PI)}} step={0.024} />
      </group>
      <Person at={[-3.1, 0.3, 0.2]} yaw={Math.PI / 2} hands={[[-0.2, 1.05, 0.34 + 0.12 * row], [0.2, 0.9, 0.3 + 0.12 * row]]} cloth="#34466e" i={0} lean={0.14 + 0.08 * row} />
      <Pole a={[-2.95 + 0.12 * row, 1.55, 0.45]} b={[-3.75 - 0.3 * row, -0.75, 0.75]} r={0.035} c="#8a5a34" />
      <Person at={[3.0, 0.3, 0.2]} yaw={Math.PI / 2} hands={[[-0.2, 1.05, 0.34 + 0.12 * row], [0.2, 0.9, 0.3 + 0.12 * row]]} cloth="#cdb890" i={1} lean={0.14 + 0.08 * row} />
      <Pole a={[3.15 + 0.12 * row, 1.55, 0.45]} b={[2.35 - 0.3 * row, -0.75, 0.75]} r={0.035} c="#8a5a34" />
    </group>
  );
};

const Ripples: React.FC<{t: number; z: number; opacity: number; c: string; c2: string}> = ({t, z, opacity, c, c2}) => {
  const m = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {uT: {value: 0}, uO: {value: 1}, a: {value: new THREE.Color(c)}, b: {value: new THREE.Color(c2)}},
        vertexShader: 'varying vec2 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xy;gl_Position=projectionMatrix*viewMatrix*w;}',
        fragmentShader: /* glsl */ `varying vec2 p;uniform float uT,uO;uniform vec3 a,b;
        float h1(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
        float vn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
        void main(){float d=-p.y;float s=mix(16.,4.5,smoothstep(0.,6.,d));
          float n=vn(vec2(p.x*.55+uT*.35,p.y*s+uT*.5))*.6+vn(vec2(p.x*1.5-uT*.5,p.y*s*1.7-uT*.3))*.4;
          float l=smoothstep(.56,.72,n);
          gl_FragColor=vec4(mix(a,b,l),uO*(.16+.05*d+.62*l*(.35+.1*d)));}`,
      }),
    [c, c2],
  );
  m.uniforms.uT.value = t;
  m.uniforms.uO.value = opacity;
  return (
    <mesh material={m} position={[0, -5, z]} renderOrder={20}>
      <planeGeometry args={[40, 10]} />
    </mesh>
  );
};

/** 26-32 s: a flat, straight-on picture cut in half by the water. Above it a plaster image; below it, gold. */
export const River: React.FC<{t: number}> = ({t}) => {
  const room = {key: '#ffd9a0', keyK: 6, fill: '#ff9a86', fillK: 2, floor: '#d98a5a', sky: '#8a6a86'};
  const truth = ease(when('river', 22.7), when('river', 24.3), t);
  const drift = (t - 29.4) * 0.42;
  const sun = 3.4 + 0.35 * (t - 26.4) * 0.3;
  const world = (gold: number, y: number) => (
    <>
      <mesh position={[0, sun + 0.35, -50]}>
        <circleGeometry args={[4.6, 96]} />
        <meshBasicMaterial color="#fff2cf" side={THREE.DoubleSide} />
      </mesh>
      <group position-x={-drift * 0.35}>
        <Paper items={FAR} z={-30} c="#eb9a78" />
      </group>
      <group position-x={-drift}>
        <Paper items={NEAR} z={-14} c="#b9606a" />
      </group>
      <group position={[-0.25 + 0.09 * (t - 29.4), y, 0]} scale={0.84}>
        <Boat t={t} gold={gold} room={room} />
      </group>
    </>
  );
  const bob = 0.05 * Math.sin(t * 1.7);
  return (
    <Stage cam={{p: [0, 1.35, 60], at: [0, 1.35, 0], fov: 13.6 - 0.25 * ease(26.4, 32.4, t)}} ao={0.3} bloom={0.35} bloomFrom={0.95} exposure={1.05}>
      <Sky top="#e2806f" low="#ffd3a2" from={0.38} to={1} />
      <hemisphereLight args={['#ffe2c0', '#c86a5c', 1.7]} />
      <directionalLight position={[-6, 7, 9]} intensity={1.9} color="#ffe9cc" />
      <directionalLight position={[3, 5, -9]} intensity={2.4} color="#ffcf90" />
      <mesh position={[0, -10, -70]}>
        <planeGeometry args={[160, 20]} />
        <meshBasicMaterial color="#e79a86" />
      </mesh>
      {world(0, bob)}
      <group scale={[1, -1, 1]}>{world(truth, bob - 0.02)}</group>
      <Ripples t={t} z={4} opacity={1} c="#5b4a78" c2="#ffe0b8" />
    </Stage>
  );
};

/** A shophouse front: shutters, a balcony line and a painted wall. */
const FRONTS = ['#e8c98a', '#a9c3a4', '#e2a98a', '#c9d3d6', '#d9b7a0', '#e9dcc0'];
const front = (n: number) => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = FRONTS[n % FRONTS.length];
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(60,40,30,0.25)';
  g.fillRect(0, 236, 256, 20);
  g.fillStyle = 'rgba(255,255,255,0.45)';
  g.fillRect(0, 228, 256, 8);
  for (let i = 0; i < 3; i++) {
    const x = 24 + i * 76;
    g.fillStyle = '#fff6e2';
    g.fillRect(x - 6, 44, 68, 150);
    g.fillStyle = ['#3f6b5e', '#7a4632', '#44607a'][n % 3];
    g.fillRect(x, 50, 26, 138);
    g.fillRect(x + 30, 50, 26, 138);
    g.fillStyle = 'rgba(0,0,0,0.2)';
    for (let y = 56; y < 184; y += 9) g.fillRect(x + 3, y, 50, 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
/** Yaowarat's own joke on the story: every sign in the street says gold. */
const sign = (text: string, bg: string) => {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 160, 640);
  g.strokeStyle = '#ffd877';
  g.lineWidth = 10;
  g.strokeRect(10, 10, 140, 620);
  g.fillStyle = '#ffe08a';
  g.font = '700 118px Kanit';
  g.textAlign = 'center';
  g.translate(80, 320);
  g.rotate(-Math.PI / 2);
  g.fillText(text, 0, 40);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const Tin: React.FC = () => {
  const g = useMemo(() => {
    const p = new THREE.PlaneGeometry(3.35, 4.6, 1, 120);
    const a = p.attributes.position;
    for (let i = 0; i < a.count; i++) a.setZ(i, 0.045 * Math.sin(a.getY(i) * 26));
    p.computeVertexNormals();
    return p;
  }, []);
  return (
    <group>
      {[-1, 1].map((s) => (
        <mesh key={s} geometry={g} position={[s * 1.5, 5.62, 0]} rotation={[-Math.PI / 2, 0, -s * 0.44, 'ZXY']} castShadow receiveShadow>
          <meshStandardMaterial color={s < 0 ? '#a98a78' : '#9a7a68'} metalness={0.45} roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {[-1, 1].flatMap((s) => [-1.9, 1.9].map((z) => <Pole key={`${s}${z}`} a={[s * 2.45, 0, z]} b={[s * 2.45, 5.1, z]} r={0.08} c="#7a5236" />))}
      {[-1.9, 1.9].map((z) => <Pole key={z} a={[-2.7, 5.02, z]} b={[2.7, 5.02, z]} r={0.07} c="#6a452d" />)}
      {[-1, 1].map((s) => <Pole key={s} a={[0, 6.2, 2]} b={[s * 2.85, 4.98, 2]} r={0.06} c="#6a452d" />)}
    </group>
  );
};

const Dog: React.FC<{t: number}> = ({t}) => {
  const c = '#b98a5a';
  const b = 1 + 0.03 * Math.sin(t * 2.4);
  const ball = (p: V, s: V, k = c) => (
    <mesh position={p} scale={s} castShadow>
      <sphereGeometry args={[1, 16, 12]} />
      <meshStandardMaterial color={k} roughness={0.9} />
    </mesh>
  );
  return (
    <group>
      {ball([0, 0.15, 0], [0.34, 0.16 * b, 0.2])}
      {ball([0.2, 0.15, 0.03], [0.17, 0.15, 0.17])}
      {ball([-0.32, 0.12, 0.13], [0.13, 0.1, 0.1])}
      {ball([-0.41, 0.09, 0.19], [0.07, 0.05, 0.055], '#8a6038')}
      {ball([-0.29, 0.2, 0.18], [0.05, 0.07, 0.03], '#8a6038')}
      {ball([0.2, 0.06, 0.2], [0.2, 0.045, 0.05])}
    </group>
  );
};

/** Three days for twenty years: 0 noon, 1 night. */
const nightAt = (t: number) => {
  const c = (at: number) => sstep(at - 0.75, at, t) * (1 - sstep(at + 0.1, at + 0.85, t));
  return Math.max(c(30.9), c(32.8), sstep(34.1, 35, t)) * 0.86;
};
/** 32-39 s: a locked, dead-centre frame. The street grows and hurries by; the middle does not move. */
export const TinRoof: React.FC<{t: number}> = ({t: clip}) => {
  const t = clip - 2.2; // the shot's own clock runs 29.5-36.5
  const room = DAY;
  const fronts = useMemo(() => FRONTS.map((_, i) => front(i)), []);
  const signs = useMemo(() => [sign('ห้างทอง', '#b3231d'), sign('ร้านทอง', '#8f1a1a'), sign('ทองแท้', '#c23a1c')], []);
  const n = nightAt(t);
  const day = ((t - 29) * 0.52) % 1;
  const sx = Math.cos(day * Math.PI) * 9;
  const rain = sstep(34.3, 35, t);
  const people = Array.from({length: 26}, (_, i) => {
    const t0 = 29.3 + (i / 26) * 4.6;
    const dur = 1.15 + 0.7 * hash(i, 1);
    const u = (t - t0) / dur;
    if (u <= 0 || u >= 1) return null;
    const dir = hash(i, 2) < 0.5 ? 1 : -1;
    const z = i % 3 ? 2.9 + 2.2 * hash(i, 3) : -2.7;
    const late = i > 13;
    return (
      <Person key={i} at={[dir * (-5 + u * 10), 0, z]} yaw={(dir * Math.PI) / 2} stride={0.3 * Math.sin(u * dur * 13)} hands={[[-0.24, 0.8, 0.2 * Math.sin(u * dur * 13)], [0.24, 0.8, -0.2 * Math.sin(u * dur * 13)]]}
        cloth={late ? ['#3b4252', '#5a4a3c', '#7a2f3a'][i % 3] : ['#34466e', '#2f3b33', '#6a3a2c'][i % 3]} shirt={late ? ['#e8e2d2', '#9fc0c8', '#e2b8a0', '#f0e6b0'][i % 4] : ['#efe9dc', '#d8cdb6', '#c9b38a'][i % 3]} i={i} />
    );
  });
  return (
    <Stage cam={move(t, [[28.9, {p: [0, 2.7, 23], at: [0, 3.75, 0], fov: 27}], [35.4, {p: [0, 2.6, 21.5], at: [0, 3.7, 0], fov: 27}], [36.6, {p: [0.15, 2.4, 9.5], at: [0, 2.7, 0], fov: 27}]])} bokeh={1.6} focus={[0, 2, 0.6]} range={9} bloom={1.0 * n} bloomFrom={0.7} ao={0.6} exposure={1.12}>
      <Sky top={mix('#4f9bd6', '#141b3c', n)} low={mix('#ffeccb', '#5a3a62', n)} from={0.42} to={1} />
      <hemisphereLight args={[mix('#dcecff', '#5a68a8', n), mix('#b89a70', '#4a3348', n), 1.1 - 0.35 * n]} />
      <directionalLight position={[sx, 9, 7]} intensity={2.6 * (1 - n) + 0.25} color={mix('#fff0d2', '#8ea2e8', n)} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-9, 9, 9, -9, 0.5, 40]} />
      </directionalLight>
      {/* one bulb under the roof */}
      <pointLight position={[0, 4.75, 1.3]} intensity={16 * n} distance={9} color="#ffc37a" />
      <mesh position={[0, 4.85, 1.3]} scale={0.07}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshBasicMaterial color={mix('#d8d0c0', '#fff2c0', n)} toneMapped={false} />
      </mesh>
      <Halo at={[0, 4.85, 1.4]} s={1.8} c="#ffb45a" k={0.55 * n} />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -20]} receiveShadow>
        <planeGeometry args={[60, 80]} />
        <meshStandardMaterial color={mix('#c9b190', '#6a6470', 0.8 * rain)} roughness={0.95 - 0.55 * rain} metalness={0.1 * rain} />
      </mesh>
      {[-1, 1].flatMap((s) =>
        Array.from({length: 8}, (_, i) => {
          const g = ease(29.3 + i * 0.32 + (s > 0 ? 0.25 : 0), 31.6 + i * 0.32, t);
          const floors = 1 + g * (2 + Math.floor(hash(i + (s > 0 ? 9 : 0), 4) * 2.99));
          const h = floors * 2.7;
          const tex = fronts[(i * 2 + (s > 0 ? 1 : 0)) % fronts.length];
          const z = -5.5 - i * 4.6;
          const show = ease(29.5 + i * 0.3, 30.5 + i * 0.3, t);
          return (
            <group key={`${s}${i}`} position={[s * 7.0, 0, z]}>
              <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[4.8, h, 4.5]} />
                <meshStandardMaterial map={tex} map-repeat={[1, Math.max(1, Math.round(floors))]} roughness={0.9} emissive="#ffb765" emissiveMap={tex} emissiveIntensity={0.2 * n} />
              </mesh>
              <Box at={[0, h + 0.08, 0]} s={[5.1, 0.18, 4.7]} c="#8a4a38" />
              {/* awning and the sign that hangs over the street */}
              <Box at={[-s * 2.75, 2.45, 0]} s={[0.9, 0.07, 4.2]} c={['#c9483a', '#e2c15a', '#4f8f7a'][i % 3]} />
              {show > 0.02 && (
                <mesh position={[-s * 2.95, 4.35, 2]} scale={[1, show, 1]}>
                  <boxGeometry args={[0.95, 3.1, 0.14]} />
                  <meshStandardMaterial map={signs[(i + (s > 0 ? 1 : 0)) % 3]} emissive="#ffffff" emissiveMap={signs[(i + (s > 0 ? 1 : 0)) % 3]} emissiveIntensity={0.12 + 1.5 * n} roughness={0.6} />
                </mesh>
              )}
              <Halo at={[-s * 2.95, 4.3, 2.3]} s={4} c="#ff5a3a" k={0.42 * n * show} />
            </group>
          );
        }),
      )}
      <Pedestal />
      <group position={[0, 0.62, 0]}>
        <Statue room={room} envK={1} shell={{mode: 'lay', k: 2.2, glow: 0}} step={0.022} tint={mix('#e9e2d3', '#cfc4b0', clamp01((t - 29) / 6))} />
      </group>
      <Tin />
      <group position={[1.55, 0.02, 2.35]}>
        <Dog t={t} />
      </group>
      {people}
      {rain > 0.01 &&
        Array.from({length: 150}, (_, i) => {
          const z = 3 + 9 * hash(i, 2);
          const y = 9 - ((hash(i, 3) * 11 + t * (13 + 4 * hash(i, 4))) % 11);
          return (
            <mesh key={i} position={[(hash(i, 5) - 0.5) * 9, y, z]} rotation-z={0.05}>
              <boxGeometry args={[0.009, 0.5, 0.009]} />
              <meshBasicMaterial color="#cfdcff" transparent opacity={0.42 * rain} />
            </mesh>
          );
        })}
    </Stage>
  );
};
