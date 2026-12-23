// The day the plaster let go, seen as close as a crack and then from the floor where it fell,
// and today: the gold upstairs, and one floor below it the piece that kept the secret.
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {sstep} from '../../lib';
import {Pedestal} from './cover';
import {Statue, type Room} from './Image';
import {Box, Halo, Sky, Stage, ease, flake, hash, move, puff, type V} from './kit';
import {Person, WAI, WAI_KNEEL} from './People';
import {BREAK, SNAP, when} from './timeline';

/** Three-strand hemp. Each strand parts at its own second (`cuts`), and its two ends spring away. */
const Rope: React.FC<{a: V; b: V; r?: number; cuts?: [number, number, number]; at?: number; t: number}> = ({a, b, r = 0.05, cuts, at = 0.5, t}) => {
  const {g, mid} = useMemo(() => {
    const A = new THREE.Vector3(...a);
    const d = new THREE.Vector3(...b).sub(A);
    const len = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    const mid = A.clone().addScaledVector(d, at);
    const half = (k: number, u0: number, u1: number) => {
      const n = Math.max(6, Math.ceil(len * (u1 - u0) * 30));
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= n; i++) {
        const u = u0 + ((u1 - u0) * i) / n;
        const w = ((u * len) / (r * 9)) * Math.PI * 2 + (k * Math.PI * 2) / 3;
        pts.push(new THREE.Vector3(Math.cos(w) * r * 0.55, u * len, Math.sin(w) * r * 0.55).applyQuaternion(q).add(A).sub(mid));
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, r * 0.58, 8);
    };
    return {mid, g: [0, 1, 2].map((k) => [half(k, 0, at), half(k, at, 1)])};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <group position={mid}>
      {g.map((pair, k) => {
        const u = cuts ? Math.max(0, t - cuts[k]) : 0;
        const all = cuts ? Math.max(0, t - Math.max(...cuts)) : 0;
        const spring = 1 - Math.exp(-u * 9);
        return pair.map((x, h) => {
          const s = h ? 1 : -1;
          const z = (k - 1) * 0.5 + 0.25;
          return (
            <mesh key={`${k}${h}`} geometry={x} position={[s * 0.035 * spring * (k - 1), s * (0.09 * spring + 3.4 * all * all + 0.5 * (1 - Math.exp(-all * 12))), 0.05 * spring]} rotation={[0.1 * spring * s, 0, 0.12 * spring * z * s + 0.5 * all * s]} castShadow receiveShadow>
              <meshStandardMaterial color={['#c9a36a', '#b98f56', '#d4b07a'][k]} roughness={0.95} />
            </mesh>
          );
        });
      })}
      {/* fibres thrown off as each strand goes */}
      {cuts &&
        Array.from({length: 42}, (_, i) => {
          const u = t - cuts[i % 3];
          if (u < 0 || u > 1.1) return null;
          const an = hash(i) * 6.28;
          const v = 0.25 + 0.7 * hash(i, 1);
          return (
            <mesh key={i} position={[Math.cos(an) * v * u, 0.2 * (hash(i, 2) - 0.4) + v * u * 0.6 - 0.9 * u * u, Math.abs(Math.sin(an)) * v * u * 0.7]} rotation={[u * 9 * hash(i, 3), 0, an + u * 6]}>
              <capsuleGeometry args={[0.0022, 0.05 + 0.05 * hash(i, 4), 2, 5]} />
              <meshStandardMaterial color="#e2c48e" roughness={0.9} />
            </mesh>
          );
        })}
    </group>
  );
};

/** 38-45 s: the plaster as a landscape under a raking light. The gold line opens, the rope goes
 *  strand by strand, and the shell lets go. */
export const Crack: React.FC<{t: number}> = ({t}) => {
  const room = {key: '#ffd9a0', keyK: 7, fill: '#6f8ad0', fillK: 1.6, floor: '#8a5a2a', sky: '#2a2220'};
  const a = when('moved', 31.6);
  // nothing opens until the dissolve is over, or the crack would lie across the last shot's face
  const k = 0.05 * ease(38.75, 39.2, t) + 0.1 * ease(a, a + 0.6, t) + 0.09 * ease(SNAP, SNAP + 0.35, t) + 0.34 * ease(SNAP + 0.35, BREAK + 0.1, t);
  const shake = 0.012 * ease(SNAP - 0.02, SNAP + 0.1, t) * Math.exp(-Math.max(0, t - SNAP) * 2) + 0.007 * ease(BREAK - 0.6, BREAK, t);
  const cam = move(t, [
    [38.1, {p: [-1.25, 0.95, 2.5], at: [-0.1, 1.3, 0.3], fov: 33}],
    [SNAP - 0.8, {p: [0.75, 1.62, 2.35], at: [0.27, 1.68, 0.4], fov: 33}],
    [SNAP + 0.2, {p: [0.62, 1.64, 2.3], at: [0.22, 1.7, 0.4], fov: 33}],
    [BREAK + 0.15, {p: [0.12, 1.7, 2.5], at: [0, 1.8, 0.2], fov: 33}],
  ]);
  cam.p = [cam.p[0] + shake * Math.sin(t * 61), cam.p[1] + shake * Math.sin(t * 53 + 1), cam.p[2]];
  const tense = 0.004 * Math.sin(t * 70) * ease(SNAP - 1.4, SNAP, t);
  return (
    <Stage cam={cam} bokeh={3} focus={[0.2, 1.65, 0.5]} range={1.1} bloom={0.5 + 0.9 * ease(BREAK - 0.7, BREAK, t)} bloomFrom={0.8} ao={0.2} exposure={1.15}>
      <Sky top="#2a201c" low="#7a5636" from={0.1} to={0.9} />
      <hemisphereLight args={['#a8b4e0', '#6a4a30', 0.8]} />
      <spotLight position={[-3.4, 3.0, 2.2]} target-position={[0, 1.5, 0]} angle={0.7} penumbra={0.8} intensity={62} color="#ffe2b4" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0006} shadow-normalBias={0.01} />
      <pointLight position={[0, 1.6, 0.9]} intensity={1.6 * sstep(a, BREAK, t)} distance={2.5} color="#ffb040" />
      <Statue room={room} envK={1.1} shell={{mode: 'crack', k, glow: 1.2 + 1.6 * ease(BREAK - 0.6, BREAK, t)}} step={0.014} />
      <group position-x={tense}>
        <Rope t={t} a={[0.52, -0.3, 0.86]} b={[0.36, 3.6, 0.72]} at={0.5} cuts={[SNAP - 0.85, SNAP - 0.38, SNAP]} />
      </group>
      <Rope t={t} a={[-0.72, -0.3, 0.86]} b={[-0.62, 3.6, 0.72]} />
      {Array.from({length: 46}, (_, i) => {
        const u = t - (i < 14 ? a : i < 28 ? SNAP : BREAK - 0.6) - hash(i) * 0.8;
        if (u < 0 || u > 1.6) return null;
        return (
          <mesh key={i} position={[(hash(i, 1) - 0.5) * 0.7, 1.75 - hash(i, 2) * 0.4 - 1.5 * u * u, 0.55 + 0.25 * hash(i, 3) + 0.15 * u]} rotation={[u * 5, u * 7, 0]} scale={0.014 + 0.034 * hash(i, 4) ** 2}>
            <primitive object={flake(1 + (i % 5))} attach="geometry" />
            <meshStandardMaterial color="#f3eee3" roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </Stage>
  );
};

/** Light standing out from the gold: flat rays that turn slowly. */
let RAYS: THREE.Texture | null = null;
const rays = () => {
  if (RAYS) return RAYS;
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const g = c.getContext('2d')!;
  g.translate(512, 512);
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2 + hash(i) * 0.1;
    const w = 0.02 + 0.05 * hash(i, 2);
    const l = 330 + 180 * hash(i, 3);
    const r = g.createRadialGradient(0, 0, 60, 0, 0, l);
    r.addColorStop(0, 'rgba(255,255,255,0.55)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r;
    g.beginPath();
    g.moveTo(0, 0);
    g.arc(0, 0, l, a - w, a + w);
    g.fill();
  }
  return (RAYS = new THREE.CanvasTexture(c));
};

const N = 110;
/** Every flake leaves from where it sat, hangs in slowed time, then lies where it lands. */
const Flakes: React.FC<{u: number}> = ({u}) => {
  const refs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const kinds = [1, 2, 3, 4, 5];
  const s = 0.75 * (1 - Math.exp(-u * 1.5)) + 0.34 * u;
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    kinds.forEach((_, q) => {
      const m = refs.current[q];
      if (!m) return;
      for (let j = 0; j < m.count; j++) {
        const i = j * kinds.length + q;
        const y0 = 0.75 + 3.2 * hash(i, 1) ** 1.2;
        const w = y0 < 1.5 ? 1.35 : y0 < 2.7 ? 0.72 : 0.36;
        const an = (hash(i, 2) - 0.5) * 2.7;
        const x0 = Math.sin(an) * w;
        const z0 = Math.cos(an) * w * 0.7;
        const v = 1.3 + 2.1 * hash(i, 3);
        const vy = 1.2 * hash(i, 4);
        const land = (vy + Math.sqrt(vy * vy + 4 * 2.3 * (y0 - 0.04))) / 4.6;
        const e = Math.min(s, land);
        const k = 0.06 + 0.15 * hash(i, 5) ** 1.5;
        o.position.set(x0 + Math.sin(an) * v * e, Math.max(0.04, y0 + vy * e - 2.3 * e * e), z0 + Math.cos(an) * v * e * 1.25);
        if (s < land) o.rotation.set(e * 5 * (hash(i, 6) - 0.3), an + e * 4 * (hash(i, 7) - 0.5), e * 4 * hash(i, 8));
        else o.rotation.set(-Math.PI / 2 + 0.25 * (hash(i, 6) - 0.5), 0.2 * (hash(i, 7) - 0.5), hash(i, 8) * 6);
        o.scale.setScalar(k);
        o.updateMatrix();
        m.setMatrixAt(j, o.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
      m.computeBoundingSphere();
    });
  });
  return (
    <group>
      {kinds.map((n, q) => (
        <instancedMesh key={n} ref={(m) => void (refs.current[q] = m)} args={[flake(n), undefined, N / kinds.length]} castShadow receiveShadow frustumCulled={false}>
          <meshStandardMaterial color="#efe9dc" map={lime()} roughness={0.9} side={THREE.DoubleSide} />
        </instancedMesh>
      ))}
    </group>
  );
};

/** Trowelled lime: fine pits and a few brush lines, as bump and as a slight stain. */
let LIME: THREE.Texture | null = null;
const lime = () => {
  if (LIME) return LIME;
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e9e4d8';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) {
    const v = hash(i, 1);
    g.fillStyle = v < 0.5 ? `rgba(120,100,78,${0.05 + 0.16 * hash(i, 2)})` : `rgba(255,253,246,${0.08 + 0.2 * hash(i, 2)})`;
    g.beginPath();
    g.ellipse(hash(i, 3) * 512, hash(i, 4) * 512, 1 + 15 * hash(i, 5) ** 4, 1 + 7 * hash(i, 6) ** 4, hash(i, 7) * 3, 0, 7);
    g.fill();
  }
  for (let i = 0; i < 46; i++) {
    g.strokeStyle = `rgba(110,92,72,${0.08 + 0.12 * hash(i, 8)})`;
    g.lineWidth = 1 + 2 * hash(i, 9);
    const y = hash(i, 10) * 512;
    g.beginPath();
    g.moveTo(0, y);
    g.quadraticCurveTo(256, y - 60 + 40 * hash(i, 11), 512, y + 20);
    g.stroke();
  }
  LIME = new THREE.CanvasTexture(c);
  LIME.colorSpace = THREE.SRGBColorSpace;
  LIME.wrapS = LIME.wrapT = THREE.RepeatWrapping;
  LIME.repeat.set(0.55, 0.55);
  return LIME;
};

/** A soft beam from above: bright and narrow at the lamp, gone at its edges. */
let BEAM: THREE.Texture | null = null;
const beam = () => {
  if (BEAM) return BEAM;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 320;
  const g = c.getContext('2d')!;
  const d = g.createImageData(256, 320);
  for (let y = 0; y < 320; y++)
    for (let x = 0; x < 256; x++) {
      const v = y / 319;
      const q = Math.abs(x - 127.5) / 127.5 / (0.12 + 0.74 * v);
      const a = Math.max(0, 1 - q * q) ** 1.6 * (1 - 0.75 * v) * Math.min(1, (1 - v) * 6);
      d.data.set([255, 255, 255, 255 * a], (y * 256 + x) * 4);
    }
  g.putImageData(d, 0, 0);
  return (BEAM = new THREE.CanvasTexture(c));
};

/** The piece that tells the story. It keeps a trace of gold on the side that lay against the image. */
export const Teller: React.FC<{glow?: number}> = ({glow = 0}) => (
  <group>
    <mesh geometry={flake(4)} castShadow receiveShadow>
      <meshStandardMaterial color="#f4eee2" map={lime()} bumpMap={lime()} bumpScale={3} roughness={0.9} side={THREE.DoubleSide} />
    </mesh>
    <mesh geometry={flake(4)} position={[0, 0, -0.035]} scale={[0.985, 0.985, 0.6]}>
      <meshStandardMaterial color="#ffc04a" metalness={0.9} roughness={0.35} emissive="#ff9a1a" emissiveIntensity={0.25 + glow} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

/** 45-51 s: down with the falling piece, to lie on the floor and look up at what it hid. */
export const Burst: React.FC<{t: number}> = ({t}) => {
  const room = {key: '#ffe6bc', keyK: 8, fill: '#ffb070', fillK: 2, floor: '#a8702c', sky: '#4a3020'};
  const u = t - BREAK;
  const open = ease(-0.1, 1.5, u);
  const cam = move(t, [
    [BREAK, {p: [0.12, 1.7, 2.5], at: [0, 1.8, 0.2], fov: 33}],
    [BREAK + 2.5, {p: [0.35, 0.5, 9.4], at: [0, 2.5, 0], fov: 43}],
    [51.1, {p: [0.15, 0.55, 8.3], at: [0, 2.5, 0], fov: 43}],
  ]);
  const rest = ease(0.1, 2.5, u);
  const tell: V = [0.3 + 0.35 * rest, 0.1 + 1.3 * (1 - rest) ** 1.4 + 0.3 * Math.sin(Math.PI * rest), 1.1 + 4.4 * rest];
  const warm = 0.35 + 0.65 * open;
  return (
    <Stage cam={cam} bokeh={2.6} focus={[0, 2, 0.5]} range={4} bloom={0.6 + 0.5 * open} bloomFrom={0.9} ao={0.4} exposure={1.1}>
      <Sky top="#2a1a14" low="#a8682e" from={0.15} to={0.95} />
      <hemisphereLight args={['#ffdca8', '#6a4426', 0.65 * warm + 0.2]} />
      <directionalLight position={[-5, 8, 7]} intensity={1.9} color="#ffe6c0" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005} shadow-normalBias={0.02}>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 7, -4, 0.5, 30]} />
      </directionalLight>
      <pointLight position={[0, 2.4, 2.2]} intensity={24 * open} distance={11} color="#ffb84a" />
      <sprite position={[0, 2.55, -1.6]} scale={13} material-rotation={0.05 * u}>
        <spriteMaterial map={rays()} color="#ffc060" transparent opacity={0.62 * open} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      <Halo at={[0, 2.5, -1.4]} s={9} c="#ff9a3a" k={0.6 * open} />
      {/* the hall: boards underfoot, posts going back into the dark */}
      {Array.from({length: 17}, (_, i) => (
        <Box key={i} at={[-4 + i * 0.5, -0.03, 2]} s={[0.485, 0.06, 18]} c={['#8a5a38', '#7d5030', '#946440'][i % 3]} r={0.6} />
      ))}
      {[-1, 1].flatMap((s) => [-3, -6].map((z) => <Box key={`${s}${z}`} at={[s * 3.1, 4, z]} s={[0.4, 8, 0.4]} c="#5a3624" />))}
      <Pedestal />
      <group position={[0, 0.62, 0]}>
        <Statue room={room} envK={1.15} shell={u < 2.2 ? {mode: 'burst', k: 0.32 + 1.1 * ease(-0.05, 1.7, u), glow: 1.7 * (1 - 0.7 * sstep(0.6, 2, u))} : undefined} step={0.018} />
      </group>
      {/* the movers, on their knees at the edges of the light */}
      {([[-1.16, 3.7], [1.42, 3.0], [-1.62, 2.3], [1.8, 1.9]] as const).map(([x, z], i) => (
        <Person key={i} at={[x, 0, z]} yaw={Math.atan2(-x, -z)} hands={WAI_KNEEL} cloth={['#3b4252', '#5a4a3c', '#34466e'][i % 3]} shirt={['#efe9dc', '#d8cdb6', '#c7d3dd', '#e8dcc0'][i]} i={i} kneel lean={0.1} />
      ))}
      <Flakes u={Math.max(0, u)} />
      <group position={tell} rotation={[-0.25 - 5.6 * (1 - rest), 0.5 * (1 - rest), 0.5 + 3 * (1 - rest)]} scale={0.2}>
        <Teller />
      </group>
      {Array.from({length: 24}, (_, i) => {
        const v = u - hash(i) * 0.5;
        const k = Math.min(1, Math.max(0, v * 3)) * Math.max(0, 1 - v / 3.6);
        return k > 0 ? (
          <sprite key={i} position={[(hash(i, 1) - 0.5) * (2 + v * 1.3), 0.7 + hash(i, 2) * 2.4 + v * 0.12, 0.8 + v * 0.5 + hash(i, 3)]} scale={0.8 + v * 0.7}>
            <spriteMaterial map={puff()} color="#ffe2b0" transparent opacity={0.13 * k} depthWrite={false} />
          </sprite>
        ) : null;
      })}
    </Stage>
  );
};

const arch = (() => {
  let g: THREE.BufferGeometry | null = null;
  return () => {
    if (g) return g;
    const out = new THREE.Shape();
    out.moveTo(-0.62, 0);
    out.lineTo(-0.62, 2.5);
    out.quadraticCurveTo(-0.5, 3.2, 0, 3.75);
    out.quadraticCurveTo(0.5, 3.2, 0.62, 2.5);
    out.lineTo(0.62, 0);
    const h = new THREE.Path();
    h.moveTo(-0.48, 0);
    h.lineTo(-0.48, 2.45);
    h.quadraticCurveTo(-0.4, 3.05, 0, 3.48);
    h.quadraticCurveTo(0.4, 3.05, 0.48, 2.45);
    h.lineTo(0.48, 0);
    out.holes.push(h);
    return (g = new THREE.ExtrudeGeometry(out, {depth: 0.08, bevelEnabled: false}));
  };
})();

const GOLD = {color: '#e0aa3e', metalness: 0.85, roughness: 0.35};
/** 50-60 s: the building cut open. One flake of plaster under glass in the quiet room; the camera
 *  climbs through the floor and the gold is right above it, with everyone. */
export const Today: React.FC<{t: number}> = ({t}) => {
  const room = {key: '#fff3dc', keyK: 6, fill: '#dfe8ff', fillK: 2.4, floor: '#c9a868', sky: '#9a8a78'};
  const go = when('today', 37.3);
  const there = when('today', 39.5);
  const cam = move(t, [
    [50.3, {p: [0, -2.62, 5.2], at: [0, -2.45, 0], fov: 34}],
    [go, {p: [0, -2.58, 4.9], at: [0, -2.45, 0], fov: 34}],
    [there, {p: [0, 2.2, 12], at: [0, 3.3, 0], fov: 34}],
    [55.7, {p: [0, 2.2, 11.8], at: [0, 3.3, 0], fov: 34}],
    [58.6, {p: [0, 1.6, 35.4], at: [0, 2.7, 0], fov: 34}],
    [60, {p: [0, 1.6, 36], at: [0, 2.7, 0], fov: 34}],
  ]);
  const me = 1 - sstep(go, there, t);
  const FL = -4.7;
  return (
    <Stage cam={cam} bokeh={t < 57.5 ? 2 : 1} focus={cam.at} range={t > 56 ? 14 : 4.5} bloom={0.6} bloomFrom={0.9} ao={0.5} exposure={1.05}>
      <Sky top="#10183a" low="#4a3a6a" from={0.1} to={1} />
      <hemisphereLight args={['#fff0dc', '#8a6a5a', 0.85]} />
      <directionalLight position={[-4, 9, 12]} intensity={1.35} color="#fff0d8" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 9, -7, 0.5, 40]} />
      </directionalLight>
      <pointLight position={[0, 5.2, 2.5]} intensity={16} distance={10} color="#ffdca0" />
      {/* upstairs: white marble, red cloth, gold arches */}
      <Box at={[0, 3, -2.6]} s={[9.2, 6, 0.3]} c="#f3ece0" r={0.5} />
      <Box at={[0, 2.8, -2.4]} s={[3.3, 5.6, 0.08]} c="#8f1f24" r={0.8} />
      {[-2.55, -3.85, 2.55, 3.85].map((x) => (
        <mesh key={x} geometry={arch()} position={[x, 0.9, -2.44]}>
          <meshStandardMaterial {...GOLD} />
        </mesh>
      ))}
      <Halo at={[0, 3, -2.1]} s={6.5} c="#ffb44a" k={0.55} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Box at={[s * 4.6, 3, 0]} s={[0.4, 6, 5.4]} c="#e9e0d2" r={0.5} />
          {[-1.6, 1.9].map((z) => (
            <group key={z} position={[s * 4.12, 0, z]}>
              <mesh position={[0, 3, 0]} castShadow>
                <cylinderGeometry args={[0.2, 0.24, 6, 20]} />
                <meshStandardMaterial color="#f7f1e6" roughness={0.45} />
              </mesh>
              {[0.35, 5.6].map((y) => (
                <mesh key={y} position={[0, y, 0]}>
                  <cylinderGeometry args={[0.3, 0.3, 0.28, 20]} />
                  <meshStandardMaterial {...GOLD} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}
      <Box at={[0, 0.012, 1.4]} s={[2.1, 0.03, 2.6]} c="#a3262a" />
      <group scale={1.0}>
        <Pedestal />
        <group position={[0, 0.62, 0]}>
          <Statue room={room} envK={1.25} step={0.02} />
        </group>
      </group>
      {/* everyone looks at the gold */}
      {Array.from({length: 12}, (_, i) => {
        const s = i % 2 ? 1 : -1;
        const j = Math.floor(i / 2);
        const at: V = [s * (2.15 + (j % 3) * 0.62 + 0.1 * hash(i)), 0, 1.35 - (j > 2 ? 0.9 : 0) + 0.25 * hash(i, 2)];
        const kneel = j % 3 === 0;
        const sway = 0.03 * Math.sin(t * 1.6 + i * 2);
        return <Person key={i} at={at} yaw={Math.atan2(-at[0], -at[2] - 0.4) + sway} hands={kneel ? WAI_KNEEL : i % 5 === 2 ? [[-0.09, 1.42, 0.34], [0.09, 1.42, 0.34]] : WAI} cloth={['#2f3a56', '#6a5a4c', '#7a3040', '#40584c'][i % 4]} shirt={['#f4f0e6', '#a9cbd6', '#f0c8b0', '#f2e3a0', '#d6c6e6'][i % 5]} i={i} kneel={kneel} lean={0.06} />;
      })}
      {/* the floor between them, cut through */}
      <Box at={[0, -0.28, 0]} s={[9.6, 0.5, 5.6]} c="#d8cab6" r={0.6} />
      <Box at={[0, -0.05, 2.82]} s={[9.6, 0.09, 0.06]} c="#e0aa3e" m={0.85} r={0.35} />
      <Box at={[0, -0.5, 2.82]} s={[9.6, 0.06, 0.06]} c="#e0aa3e" m={0.85} r={0.35} />
      {/* below: a dark blue room, one lamp, one case */}
      <Box at={[0, FL / 2 - 0.27, -2.6]} s={[9.2, -FL - 0.5, 0.3]} c="#2f3a66" r={0.8} />
      {[-1, 1].map((s) => <Box key={s} at={[s * 4.6, FL / 2 - 0.27, 0]} s={[0.4, -FL - 0.5, 5.4]} c="#39457a" r={0.8} />)}
      <Box at={[0, FL - 0.15, 0]} s={[9.6, 0.3, 5.6]} c="#4a4a6c" r={0.35} />
      {[-3.2, -2.05, 2.05, 3.2].map((x, i) => (
        <group key={x} position={[x, -2.35, -2.42]}>
          <Box at={[0, 0, 0]} s={[0.92, 1.2, 0.05]} c="#c79a4a" m={0.6} r={0.4} />
          <Box at={[0, 0, 0.03]} s={[0.8, 1.08, 0.03]} c={['#cbbd9e', '#b8ab90', '#c4b698', '#b3a588'][i]} r={0.95} />
          <mesh position={[0, -0.1, 0.05]} scale={[0.24, 0.34, 0.01]}>
            <coneGeometry args={[1, 2, 24]} />
            <meshStandardMaterial color="#7d705a" roughness={1} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -1.95, -0.05]} renderOrder={6}>
        <planeGeometry args={[2.6, 3.1]} />
        <meshBasicMaterial map={beam()} color="#ffd488" transparent opacity={0.4 + 0.2 * me} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <spotLight position={[0, -0.7, 1.1]} target-position={[0, -3, 0]} angle={0.55} penumbra={0.8} intensity={34 + 20 * me} color="#ffdf9e" />
      <pointLight position={[0, -2.2, 1.6]} intensity={3} distance={6} color="#ffcf90" />
      <Box at={[0, FL + 0.62, 0]} s={[1.02, 1.24, 1.02]} c="#6a3a2e" r={0.55} />
      <Box at={[0, FL + 1.27, 0]} s={[1.14, 0.07, 1.14]} c="#e0aa3e" m={0.85} r={0.35} />
      <Box at={[0, FL + 1.35, 0]} s={[0.9, 0.09, 0.9]} c="#23305a" r={0.95} />
      <group position={[0, FL + 1.87, 0]} rotation={[-0.12, 0.35 * Math.sin((t - 51) * 0.55), 0.35]} scale={0.38}>
        <Teller glow={0.5 * me} />
      </group>
      <Halo at={[0, FL + 1.87, -0.3]} s={2.2} c="#ffc266" k={0.22 + 0.3 * me} />
      <mesh position={[0, FL + 1.9, 0]} renderOrder={8}>
        <boxGeometry args={[1.02, 1.12, 1.02]} />
        <meshStandardMaterial color="#cfe0ff" transparent opacity={0.09} roughness={0.05} metalness={0} depthWrite={false} />
      </mesh>
      {[-1, 1].flatMap((s) => [-1, 1].map((z) => <Box key={`${s}${z}`} at={[s * 0.51, FL + 1.9, z * 0.51]} s={[0.022, 1.14, 0.022]} c="#e0aa3e" m={0.8} r={0.3} />))}
      {/* one child who looked down here */}
      <group position={[-1.18, FL, 0.75]} scale={0.72}>
        <Person at={[0, 0, 0]} yaw={2.15} hands={[[-0.16, 0.78, 0.12], [0.2, 1.1, 0.4]]} cloth="#34466e" shirt="#f2e3a0" i={1} lean={0.12} />
      </group>
      {/* the street it stands in: dark roofs, red signs, and the ground under it all */}
      <Box at={[0, FL - 6.3, -2]} s={[80, 12, 12]} c="#14122a" r={1} shadow={false} />
      {t > 54.5 &&
        [-1, 1].flatMap((s) =>
          Array.from({length: 4}, (_, i) => {
            const h = 3.6 + 3 * hash(i, s + 5);
            return (
              <group key={`${s}${i}`} position={[s * (6.6 + i * 2.5), FL, -5 - i]}>
                <Box at={[0, h / 2, 0]} s={[2.4, h, 3]} c={['#2b2850', '#332b54', '#262446'][i % 3]} shadow={false} />
                {[0, 1, 2, 3].map((j) => (
                  <mesh key={j} position={[-0.55 + (j % 2) * 1.1, 1.5 + Math.floor(j / 2) * 1.5, 1.52]}>
                    <planeGeometry args={[0.5, 0.75]} />
                    <meshBasicMaterial color={hash(i * 4 + j, s + 3) < 0.6 ? '#ffc274' : '#3d3a68'} />
                  </mesh>
                ))}
                <Box at={[-s * 1.05, 2.6, 1.8]} s={[0.4, 1.8, 0.1]} c="#c9281e" e="#ff3a22" ek={1.1} shadow={false} />
                <Halo at={[-s * 1.05, 2.6, 2]} s={3} c="#ff4a2c" k={0.4} />
              </group>
            );
          }),
        )}
      {/* the roof over both, far back in the evening */}
      {[[0, 6.25, 10.4, 0.5], [0, 6.75, 8.2, 0.5], [0, 7.3, 6, 0.6]].map(([x, y, w, h], i) => (
        <group key={i}>
          <Box at={[x, y, 0]} s={[w, h, 5.8 - i]} c={['#e6dccb', '#a8432f', '#a8432f'][i]} r={0.7} shadow={false} />
          <Box at={[x, y + h / 2, 2.92 - i / 2]} s={[w + 0.1, 0.09, 0.08]} c="#e0aa3e" m={0.85} r={0.35} shadow={false} />
        </group>
      ))}
      <mesh position={[0, 9.1, 0]}>
        <coneGeometry args={[1.7, 3.2, 4]} />
        <meshStandardMaterial {...GOLD} />
      </mesh>
      <mesh position={[0, 12, 0]}>
        <coneGeometry args={[0.22, 3.4, 10]} />
        <meshStandardMaterial {...GOLD} />
      </mesh>
    </Stage>
  );
};
