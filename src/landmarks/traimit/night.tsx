// The secret: from inside the plaster as it closes, the torches that saw only plaster, and the
// ring of people who knew, from straight above.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {clamp01, sstep} from '../../lib';
import {IND, RAW, WHT} from './cover';
import {Statue, type Room} from './Image';
import {Halo, Sky, Stage, ease, HASH, hash, move, puff, type V} from './kit';
import {Person, Pole} from './People';
import {when} from './timeline';

const NOISE = /* glsl */ `${HASH}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.1+3.)*.28+vn(p*4.3+7.)*.14+vn(p*9.+1.)*.08;}
`;

/** Trowel strokes that shut the opening: [from x, y, to x, y, second it lands]. */
const DABS: [number, number, number, number, number][] = [
  [-0.4, -0.42, 0.1, -0.36, 12.15], [0.42, 0.34, 0.1, 0.42, 12.95], [-0.42, 0.3, -0.18, 0.1, 13.75], [0.42, -0.3, 0.2, -0.08, 14.55],
  [-0.4, -0.22, -0.14, -0.1, 15.35], [0.4, 0.18, 0.14, 0.2, 16.05], [-0.3, 0.34, 0.0, 0.24, 16.65], [0.3, -0.26, -0.04, -0.2, 17.15], [-0.25, 0.04, 0.2, 0.02, 17.70],
];
const Wall: React.FC<{t: number}> = ({t}) => {
  const m = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {uD: {value: DABS.map((d) => new THREE.Vector4(d[0], d[1], d[2], d[3]))}, uG: {value: DABS.map(() => 0)}, uT: {value: 0}},
        vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: /* glsl */ `varying vec2 p;uniform vec4 uD[9];uniform float uG[9];uniform float uT;${NOISE}
        float cap(vec2 q,vec2 a,vec2 b){vec2 d=b-a;float h=clamp(dot(q-a,d)/dot(d,d),0.,1.);return length(q-a-d*h);}
        // how far inside the plaster: < 0 is the opening
        float field(vec2 q,out float last){float w=(fb(q*9.)-.5)*.11;float d=length(q*vec2(1.,.68))-.285+w;last=9.;
          for(int i=0;i<9;i++){if(uG[i]>0.){vec2 b=mix(uD[i].xy,uD[i].zw,uG[i]);float c=.135*smoothstep(0.,.3,uG[i])-cap(q,uD[i].xy,b)+w*.7;if(c>d){d=c;last=float(i);}}}
          return d+.32*smoothstep(16.7,17.75,uT);} // the last pinholes close with the last stroke
        float relief(vec2 q,float l){vec2 c=vec2(sin(l*2.3),cos(l*1.7))*.6;return fb(q*6.+l)*.55+.18*sin(length(q-c)*120.+fb(q*14.)*5.)*vn(q*7.+l)+vn(q*46.)*.12;}
        void main(){float l;float d=field(p,l);if(d<-.004)discard;
          float a=smoothstep(-.004,.004,d);float n=relief(p,l),e=.004;
          vec2 g=vec2(relief(p+vec2(e,0.),l)-n,relief(p+vec2(0.,e),l)-n)/e*.05;
          vec3 N=normalize(vec3(-g,1.));
          // lit from behind the eye by the gold itself, and by the fire through what is still open
          float gold=.5+.5*dot(N,normalize(vec3(.15+.2*sin(uT*.6),-.75,.62)));
          vec3 c=vec3(1.,.6,.2)*gold*gold*(.34*exp(-dot(p-vec2(0.,-.62),p-vec2(0.,-.62))*1.5)+.05);
          float open=exp(-d*15.);
          c+=vec3(1.,.42,.12)*open*(.55+.45*N.y)*.75;
          c+=vec3(.05,.045,.05)*(.6+.8*n);
          gl_FragColor=vec4(c,a);}`,
      }),
    [],
  );
  m.uniforms.uG.value = DABS.map((d) => ease(d[4] - 0.55, d[4] + 0.05, t));
  m.uniforms.uT.value = t;
  return (
    <mesh material={m} position={[0, 0, 1]} renderOrder={5}>
      <planeGeometry args={[2.4, 2.8]} />
    </mesh>
  );
};

/** 12-18 s: from behind the plaster. Hands, faces against the burning town, and the last gap shuts. */
export const Inside: React.FC<{t: number}> = ({t}) => {
  const near = (i: number) => {
    const next = DABS.findIndex((d) => d[4] > t - 0.1);
    return next % 3 === i ? 1 - Math.abs(clamp01((t - DABS[next][4] + 0.7) / 0.7) * 2 - 1) : 0;
  };
  const reach = (i: number, x: number): [V, V] => [[-0.2, 1.08, 0.4], [x, 1.22 + 0.1 * Math.sin(t * 3 + i), 0.5 + 0.22 * near(i)]];
  return (
    <Stage cam={{p: [0.02 * Math.sin(t * 0.9), 0.012 * Math.sin(t * 1.3), 0], at: [0.01 * Math.sin(t * 0.7), 0.1, 1], fov: 62}} bokeh={2.5} focus={[0, 0, 1.6]} range={1.5} bloom={0.7} bloomFrom={0.75} ao={0}>
      <Sky top="#4a2036" low="#ff9a42" from={0.35} to={0.75} />
      <directionalLight position={[2, 4, 9]} intensity={5} color="#ff8a3a" />
      <directionalLight position={[-5, 2, 4]} intensity={2} color="#ff5a2a" />
      <pointLight position={[0, -0.3, 0.6]} intensity={0.5} color="#ffb450" />
      <ambientLight intensity={0.22} color="#b06a60" />
      {/* the town: spires and palms black against the fire */}
      {[[-3.6, 1], [2.6, 1.35], [0.4, 0.7]].map(([x, k], i) => (
        <group key={i} position={[x, -1.9, 13]} scale={k}>
          {[[0, 1.1, 0.9], [1.1, 0.8, 0.8], [1.7, 0.5, 0.75], [2.1, 0.28, 0.5], [2.6, 0.12, 1.1]].map(([y, r, h], j) => (
            <mesh key={j} position={[0, y + h / 2, 0]}>
              <cylinderGeometry args={[r * 0.7, r, h, 14]} />
              <meshBasicMaterial color="#2a0f12" />
            </mesh>
          ))}
        </group>
      ))}
      {Array.from({length: 34}, (_, j) => {
        const u = (hash(j) + t * 0.11) % 1;
        const x = (hash(j, 1) - 0.5) * 8;
        return (
          <sprite key={j} position={[x + u, -1.6 + u * 5.5, 11 + hash(j, 2) * 3]} scale={1.1 + u * 2.6}>
            <spriteMaterial map={puff()} color={u < 0.22 ? '#ff8a2c' : '#4a2428'} transparent opacity={0.55 * (1 - u) * Math.min(1, u * 9)} depthWrite={false} />
          </sprite>
        );
      })}
      {Array.from({length: 40}, (_, j) => {
        const u = (hash(j, 5) + t * (0.12 + 0.1 * hash(j, 6))) % 1;
        return (
          <mesh key={j} position={[(hash(j, 7) - 0.5) * 3 + 0.2 * Math.sin(t * 2 + j), -1 + u * 2.6, 2.4 + hash(j, 8) * 3]} scale={0.007 + 0.009 * hash(j, 9)}>
            <sphereGeometry args={[1, 6, 5]} />
            <meshBasicMaterial color="#ffc060" toneMapped={false} />
          </mesh>
        );
      })}
      <Person at={[-0.3, -1.36, 1.82]} yaw={Math.PI - 0.12} hands={reach(0, 0.02)} cloth={IND} tool="trowel" i={0} lean={0.12} />
      <Person at={[0.42, -1.5, 2.15]} yaw={Math.PI + 0.22} hands={reach(1, 0.16)} cloth={RAW} tool="trowel" i={1} lean={0.16} />
      <Person at={[0.02, -1.25, 3.2]} yaw={Math.PI} hands={reach(2, 0.1)} cloth={WHT} tool="pail" i={2} />
      <Wall t={t} />
    </Stage>
  );
};

const Spear: React.FC<{x: number; h: number; z: number}> = ({x, h, z}) => (
  <group position={[x, h, z]}>
    <Pole a={[0, -1.6, 0]} b={[0.03, 0, 0]} r={0.011} c="#1a100c" />
    <mesh position={[0.032, 0.085, 0]} scale={[0.026, 0.1, 0.01]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#8d8f98" metalness={0.8} roughness={0.35} />
    </mesh>
  </group>
);

/** 18-22 s, no words: one face, one moving light. The spears never rise above the chin. */
export const Torch: React.FC<{t: number}> = ({t}) => {
  const room = {key: '#8fa6d8', keyK: 1.4, fill: '#5a74b8', fillK: 1, floor: '#20284a', sky: '#161c34'};
  const look = 20.0;
  // the leading torch comes in, stops on the face for the line, and goes
  const x = -2.3 + 2.0 * ease(18.2, look, t) + 0.25 * sstep(look, look + 1.4, t) + 2.9 * ease(look + 1.0, 22.5, t);
  const f = 0.88 + 0.07 * Math.sin(t * 17) + 0.05 * Math.sin(t * 29 + 1);
  const torches: [number, number, number][] = [[x, 1.98, 1.9], [x - 0.95, 1.86, 2.4]];
  return (
    <Stage cam={move(t, [[18.2, {p: [0.9, 2.35, 5.9], at: [0, 2.62, 0], fov: 31}], [22.6, {p: [-0.5, 2.4, 5.5], at: [0, 2.62, 0], fov: 31}]])} bokeh={3} focus={[0, 2.7, 0.3]} range={1.6} bloom={0.9} bloomFrom={0.85} exposure={1.25}>
      <Sky top="#141a36" low="#2a3158" from={0.1} to={0.9} />
      <directionalLight position={[-4, 7, 2]} intensity={1.5} color="#7f97e0" />
      <hemisphereLight args={['#5a6cb0', '#1a1c34', 0.75]} />
      <Statue room={room} envK={0.6} shell={{mode: 'lay', k: 2.2, glow: 0}} step={0.016} />
      {torches.map((p, i) => (
        <group key={i}>
          <pointLight position={[p[0], p[1] + 0.35, p[2] - 0.35]} intensity={(i ? 1.6 : 4.6) * f} decay={2} color="#ff9440" />
          <Pole a={[p[0] - 0.02, 0.4, p[2]]} b={p} r={0.022} c="#2a170c" />
          {Array.from({length: 7}, (_, j) => {
            const u = (j / 7 + t * 1.9) % 1;
            return (
              <sprite key={j} position={[p[0] + Math.sin(j * 2.4 + t * 9) * 0.02 - u * 0.05, p[1] + 0.03 + u * 0.26, p[2]]} scale={0.24 * (1 - u * 0.75)}>
                <spriteMaterial map={puff()} color={u < 0.4 ? '#ffd98a' : '#ff7a22'} transparent opacity={0.75 * (1 - u)} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
              </sprite>
            );
          })}
          <Halo at={[p[0], p[1] + 0.12, p[2]]} s={1.7} c="#ff8a34" k={0.4 * f} />
        </group>
      ))}
      {Array.from({length: 15}, (_, i) => (
        <Spear key={i} x={x + 0.7 - i * 0.15 + 0.07 * hash(i)} h={1.82 + 0.16 * hash(i, 2) + 0.018 * Math.sin(t * 6 + i * 1.7)} z={2.35 + 0.5 * hash(i, 3)} />
      ))}
    </Stage>
  );
};

/** A tiled hall floor: rings of lotus petals round the image. */
const floorTexture = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 2048;
  const g = c.getContext('2d')!;
  g.fillStyle = '#5b3a30';
  g.fillRect(0, 0, 2048, 2048);
  g.translate(1024, 1024);
  const ring = (r: number, h: number, n: number, fill: string, line: string) => {
    for (let i = 0; i < n; i++) {
      g.save();
      g.rotate((i / n) * Math.PI * 2);
      const w = (Math.PI * r) / n;
      g.beginPath();
      g.moveTo(-w, -r);
      g.bezierCurveTo(-w * 1.05, -r - h * 0.6, -w * 0.3, -r - h * 0.85, 0, -r - h);
      g.bezierCurveTo(w * 0.3, -r - h * 0.85, w * 1.05, -r - h * 0.6, w, -r);
      g.closePath();
      g.fillStyle = fill;
      g.fill();
      g.lineWidth = 4;
      g.strokeStyle = line;
      g.stroke();
      g.restore();
    }
  };
  ring(800, 170, 40, '#6a4336', '#a8764f');
  ring(640, 150, 32, '#7a4d3a', '#b98457');
  ring(500, 130, 24, '#6a4336', '#a8764f');
  ring(360, 120, 20, '#7a4d3a', '#c89060');
  g.strokeStyle = '#a8764f';
  g.lineWidth = 6;
  [350, 492, 632, 790, 985].forEach((r) => {
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.stroke();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
};

const KEEPERS = 14;
/** 22-27 s: straight down on the ring of people who knew; the lamps go out round the circle. */
export const Lamps: React.FC<{t: number}> = ({t}) => {
  const room = {key: '#cfdcff', keyK: 2.4, fill: '#7f95d8', fillK: 1.2, floor: '#3a2a30', sky: '#20284a'};
  const floor = useMemo(floorTexture, []);
  const a0 = when('lost', 18.1);
  const a1 = when('lost', 20.4);
  const lit = (i: number) => 1 - sstep(a0 + ((a1 - a0) * i) / KEEPERS, a0 + ((a1 - a0) * i) / KEEPERS + 0.34, t);
  const R = 3.35;
  // the moon takes over as the lamps go, so the empty ring still reads on a phone
  const moon = ease(a0, a1 + 0.3, t);
  const turn = 0.06 * (t - 22);
  return (
    <Stage cam={move(t, [[22, {p: [0, 27, 0.9], at: [0, 0, -1.7], fov: 30, up: [0, 0, -1]}], [27.1, {p: [0, 22, 0.5], at: [0, 0, -1.35], fov: 30, up: [0, 0, -1]}]])} bloom={0.8} bloomFrom={0.8} ao={0.5} exposure={1.3}>
      <Sky top="#1b2140" low="#1b2140" />
      <hemisphereLight args={['#6f82c8', '#2a2438', 0.95 + 1.5 * moon]} />
      <spotLight position={[-5, 14, -4]} target-position={[0, 1, 0]} angle={0.3} penumbra={0.9} intensity={420 + 260 * moon} color="#a9bdff" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0005} />
      <group rotation-y={turn}>
        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <circleGeometry args={[9, 96]} />
          <meshStandardMaterial map={floor} roughness={0.7} />
        </mesh>
        {Array.from({length: KEEPERS}, (_, i) => {
          const a = Math.PI / 2 - (i / KEEPERS) * Math.PI * 2;
          const k = lit(i);
          const f = k * (0.9 + 0.1 * Math.sin(t * 13 + i * 3));
          const at = (r: number, y = 0): V => [Math.cos(a) * r, y, Math.sin(a) * r];
          return (
            <group key={i}>
              {k > 0.03 && <Person at={at(R)} yaw={Math.atan2(-Math.cos(a), -Math.sin(a))} hands={[[-0.13, 0.62, 0.42], [0.13, 0.62, 0.42]]} cloth={[IND, RAW, '#7a3b2e'][i % 3]} shirt={i % 2 ? WHT : undefined} i={i} kneel />}
              {k > 0.03 && <pointLight position={at(R - 0.62, 0.75)} intensity={2.6 * f} distance={3.2} decay={1.6} color="#ffa348" />}
              <mesh position={at(R - 0.55, 0.05)} castShadow>
                <cylinderGeometry args={[0.13, 0.09, 0.1, 14]} />
                <meshStandardMaterial color="#7a4a2c" roughness={0.8} />
              </mesh>
              {k > 0.03 && (
                <mesh position={at(R - 0.55, 0.15)} scale={0.055 * (0.4 + 0.6 * k)}>
                  <sphereGeometry args={[1, 8, 6]} />
                  <meshBasicMaterial color="#fff0b8" toneMapped={false} />
                </mesh>
              )}
              <Halo at={at(R - 0.55, 0.5)} s={2.3} c="#ff9a3c" k={0.6 * f} />
              {/* a breath of smoke where each lamp was */}
              {k < 0.9 &&
                [0, 1, 2].map((j) => {
                  const u = clamp01((t - a0 - ((a1 - a0) * i) / KEEPERS - 0.15 - j * 0.12) / 1.5);
                  return u > 0 && u < 1 ? (
                    <sprite key={j} position={at(R - 0.55 + 0.25 * u * (j - 1), 0.4 + u * 2)} scale={0.3 + u * 0.9}>
                      <spriteMaterial map={puff()} color="#a9b4d8" transparent opacity={0.28 * (1 - u) * Math.min(1, u * 6)} depthWrite={false} />
                    </sprite>
                  ) : null;
                })}
            </group>
          );
        })}
      </group>
      <mesh position={[0, 0.12, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.95, 2.05, 0.24, 48]} />
        <meshStandardMaterial color="#8a5242" roughness={0.85} />
      </mesh>
      <group position={[0, 0.24, 0]}>
        <Statue room={room} envK={0.5} shell={{mode: 'lay', k: 2.2, glow: 0}} step={0.022} />
      </group>
    </Stage>
  );
};
