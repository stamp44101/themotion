// The image and its plaster: one gold body, one stucco shell that cracks, breaks away or climbs.
import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {curls, imageGeometry} from './buddha';

/** A small lit room, baked to an environment map: gold has nothing to show without one.
 *  `key`/`fill` colour the soft boxes, `floor` the light from below. */
export type Room = {key: string; keyK: number; fill: string; fillK: number; floor: string; sky: string};
export const useRoom = (r: Room) => {
  const gl = useThree((s) => s.gl);
  const tag = JSON.stringify(r);
  return useMemo(() => {
    const s = new THREE.Scene();
    const box = (c: string, k: number, p: [number, number, number], w: number, h: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide}));
      m.position.set(...p);
      m.lookAt(0, 0, 0);
      s.add(m);
    };
    s.background = new THREE.Color(r.sky);
    box(r.key, r.keyK, [-6, 5, 5], 5, 7);
    box(r.key, r.keyK * 0.5, [-2, 8, 1], 6, 3);
    box(r.fill, r.fillK, [7, 2, 3], 3, 8);
    box(r.fill, r.fillK * 0.7, [4, 4, -7], 5, 6);
    box(r.floor, 1, [0, -5, 2], 16, 12);
    const p = new THREE.PMREMGenerator(gl);
    const t = p.fromScene(s, 0.03).texture;
    p.dispose();
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, tag]);
};

const VORONOI = /* glsl */ `
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float h1(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
// distance to the nearest cell wall, and that cell's own centre
float vor(vec3 x,out vec3 cc){vec3 n=floor(x),f=fract(x),mr,mg;float md=8.;
 for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 g=vec3(i,j,k);vec3 r=g+h3(n+g)-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}
 cc=x+mr;md=8.;
 for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 g=mg+vec3(i,j,k);vec3 r=g+h3(n+g)-f;if(dot(mr-r,mr-r)>1e-5)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}
 return md;}
`;

/** How the shell goes: `crack` spreads from the chest, `split` breaks away from one side,
 *  `lay` is the plaster climbing up the gold, `burst` lets go outward from the chest until none is left. `k` 0..1 in each. */
export type Shell = {mode: 'crack' | 'split' | 'lay' | 'burst'; k: number; glow: number};
const MODES = {crack: 0, split: 1, lay: 2, burst: 3};

export const Image: React.FC<{shell?: Shell; env: THREE.Texture; envK?: number; step?: number; tint?: string}> = ({shell, env, envK = 1, step, tint = '#e9e2d3'}) => {
  const gold = useMemo(() => imageGeometry('gold', step), [step]);
  const plaster = useMemo(() => (shell ? imageGeometry('plaster', step) : null), [step, !shell]); // eslint-disable-line react-hooks/exhaustive-deps
  const u = useRef({uMode: {value: 0}, uK: {value: 0}, uGlow: {value: 0}});
  const seats = useMemo(curls, []);
  const inst = useRef<THREE.InstancedMesh>(null);
  if (shell) {
    u.current.uMode.value = MODES[shell.mode];
    u.current.uK.value = shell.k;
    u.current.uGlow.value = shell.glow;
  }
  useLayoutEffect(() => {
    const m = inst.current;
    if (!m) return;
    const o = new THREE.Object3D();
    seats.forEach((p, i) => {
      o.position.set(...p);
      o.scale.setScalar(p[1] > 3.12 ? 0.028 : 0.031);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [seats]);
  const mat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({color: tint, roughness: 0.86, side: THREE.DoubleSide});
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u.current);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vP;uniform float uMode,uK,uGlow;${VORONOI}`)
        .replace(
          '#include <map_fragment>',
          /* glsl */ `#include <map_fragment>
          float gHot=0.;
          float grain=vn(vP*38.)*.5+vn(vP*9.)*.5;
          diffuseColor.rgb*=.86+.2*grain;
          if(uMode<1.5||uMode>2.5){
            const float S=3.1;
            vec3 q=vP*S+.35*(vec3(vn(vP*5.),vn(vP*5.+7.),vn(vP*5.+13.))-.5);
            vec3 cc;float e=vor(q,cc);vec3 c=cc/S;
            float near;bool gone;
            if(uMode<.5){
              vec3 o=vec3(.02,1.6,.22);float R=uK*2.6;
              near=(1.-smoothstep(R*.35,R,length(vP-o)))*(1.-smoothstep(2.12,2.3,vP.y));
              gone=length(c-o)<R*.42&&h1(floor(cc*7.))<.8&&c.y<2.1;
            }else if(uMode>2.5){
              vec3 o=vec3(.02,1.6,.22);float edge=uK*3.4;
              gone=length(c-o)+.5*(h1(floor(cc*7.))-.5)<edge;
              near=1.-smoothstep(edge,edge+1.1,length(vP-o));
            }else{
              float side=c.x*.92+(c.y-1.9)*.34+.16*(h1(floor(cc*7.))-.5);
              float cut=mix(1.9,-1.9,uK);
              gone=side>cut;
              near=1.-smoothstep(0.,1.15,cut-(vP.x*.92+(vP.y-1.9)*.34));
            }
            float w=.075*near*near*(.45+.9*vn(vP*4.+3.));
            if(gone||e<w)discard;
            // the broken edge shows the thickness of the stucco, then the gold's light on it
            float lip=1.-smoothstep(w,w+.05,e);
            diffuseColor.rgb*=mix(1.,.62,lip*step(.02,near));
            gHot=near*(exp(-(e-w)*9.)*.9+.12);
          }else{
            float top=uK*4.1-.08+.34*(vn(vP*3.2)-.5)+.12*(vn(vP*11.)-.5);
            if(vP.y>top)discard;
            float wet=1.-smoothstep(0.,.85,top-vP.y);
            diffuseColor.rgb*=mix(vec3(1.),vec3(.8,.78,.74),wet);
            gHot=(1.-smoothstep(0.,.12,top-vP.y))*.35;
          }`,
        )
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.56,.13)*gHot*uGlow;');
    };
    return m;
  }, [tint]);
  const sealed = shell?.mode === 'lay' && shell.k > 1.3;
  const glow = shell && shell.mode !== 'lay' ? shell.glow : 0;
  const goldMat = <meshStandardMaterial color="#ffc04a" metalness={1} roughness={0.27} envMap={env} envMapIntensity={envK} emissive="#ff9a1a" emissiveIntensity={0.05 + 0.3 * glow} />;
  return (
    <group>
      {/* once the plaster is over the flame nothing of the gold may glint through a thin spot */}
      <mesh geometry={gold} visible={!sealed} castShadow receiveShadow>
        {goldMat}
      </mesh>
      <instancedMesh ref={inst} args={[undefined, undefined, seats.length]} visible={!sealed} castShadow frustumCulled={false}>
        <sphereGeometry args={[1, 8, 6]} />
        {goldMat}
      </instancedMesh>
      {plaster && <mesh geometry={plaster} material={mat} castShadow receiveShadow />}
    </group>
  );
};

/** The image with the room it reflects; for a stage that has no other use for the map. */
export const Statue: React.FC<{room: Room} & Omit<React.ComponentProps<typeof Image>, 'env'>> = ({room, ...p}) => <Image env={useRoom(room)} {...p} />;
