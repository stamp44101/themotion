// Phu Tok (ภูทอก, วัดเจติยาคีรีวิหาร): the cover's hero (cloud's pick A1) and the callback of the Phu Tok beat. A sandstone
// tower with sheer cliffs and a forest cap; a wooden walkway on posts winds round its cliffs and up to the top (the real one
// is 7 levels of stairs and ledge walkways, the 5th and 6th ringing the cliff). Drawn as one helix of planks on posts with a
// rail, built by hand: `front` 0..1 is how far round and up the planks reach; villagers carry planks up behind the front and
// a monk walks ahead of it. Local frame: the tower's foot at the origin, y up.
import React from 'react';
import * as THREE from 'three';

const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};

const ROCK = '#b88658';
const ROCK_DARK = '#8f6340';
const BAND = '#cfa577';
const CAP = '#4f7f3a';
const WOOD = '#5a3a20';
const PLANK = '#d9a866';
const ROBE = '#d97a1e';

/** the tower's radius at height u (0 foot, 1 top) as a share of R: a talus skirt, a sheer cliff, a rounded cap */
const profile = (u: number) => (u < 0.12 ? 1.18 - u * 1.0 : u < 0.86 ? 1.06 - (u - 0.12) * 0.12 : 0.97 - ((u - 0.86) / 0.14) ** 1.6 * 0.6);

/** the rock: rings of vertices with a little noise, flat-shaded, banded (ledges) */
const rockGeo = (H: number, R: number) => {
  const N = 30;
  const rings = 26;
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const c0 = new THREE.Color(ROCK);
  const c1 = new THREE.Color(ROCK_DARK);
  const c2 = new THREE.Color(BAND);
  for (let j = 0; j <= rings; j++) {
    const u = j / rings;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      const n = 1 + (hash(i * 7 + j * 131) - 0.5) * 0.12 + Math.sin(a * 3 + u * 5) * 0.04;
      const r = R * profile(u) * (i === N ? 1 + (hash(j * 131) - 0.5) * 0.12 + Math.sin(u * 5) * 0.04 : n);
      pos.push(Math.cos(a) * r, u * H * 0.9, Math.sin(a) * r);
      const ledge = j % 4 === 0 && u > 0.15 && u < 0.85;
      const c = ledge ? c2 : hash(i * 3 + j * 17) > 0.6 ? c1 : c0;
      col.push(c.r, c.g, c.b);
    }
  }
  for (let j = 0; j < rings; j++)
    for (let i = 0; i < N; i++) {
      const a = j * (N + 1) + i;
      const b = a + N + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  const flat = g.toNonIndexed();
  // real normals, so no pass reads a missing or zero normal (a NaN pixel blacks out the shader frame)
  flat.computeVertexNormals();
  return flat;
};

/** the walkway: a helix from the foot to the cap, TURNS times round */
export const TURNS = 1.75;
export const WALK_N = 84;
const U0 = 0.14;
const U1 = 0.84;
/** a point on the walkway at s 0..1 (local, before scaling): [x, y, z, heading] */
export const walkAt = (s: number, H: number, R: number): [number, number, number, number] => {
  const u = U0 + (U1 - U0) * s;
  const a = -s * TURNS * Math.PI * 2 + 0.6;
  const r = R * profile(u) + R * 0.16;
  return [Math.cos(a) * r, u * H * 0.9, Math.sin(a) * r, a];
};

export const PhuTok: React.FC<{
  H: number;
  R: number;
  /** how far the planks reach along the helix (0..1); null hides the walkway (before 2512) */
  front: number | null;
  t: number;
  /** villagers carrying planks behind the front, and the monk ahead of it */
  crew?: boolean;
  /** the sala on the top (0..1) */
  sala?: number;
}> = ({H, R, front, t, crew, sala = 0}) => {
  const geo = React.useMemo(() => rockGeo(H, R), [H, R]);
  const planks = front === null ? 0 : Math.floor(front * WALK_N + 1e-6);
  const w = R * 0.3;
  const fig = H * 0.032;
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors flatShading roughness={0.95} />
      </mesh>
      {/* the forest cap */}
      <mesh position={[0, H * 0.9, 0]} scale={[R * 0.62, H * 0.07, R * 0.62]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={CAP} flatShading roughness={0.9} />
      </mesh>
      {Array.from({length: 7}, (_, i) => {
        const a = hash(i * 5) * Math.PI * 2;
        const r = R * (0.2 + hash(i * 9) * 0.35);
        return (
          <mesh key={i} position={[Math.cos(a) * r, H * 0.94 + hash(i) * H * 0.02, Math.sin(a) * r]} scale={R * (0.12 + hash(i * 3) * 0.08)} castShadow>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={i % 2 ? '#5d8f45' : '#46733a'} flatShading />
          </mesh>
        );
      })}
      {/* the walkway: a plank deck on two posts each, a rail on the outer side; the newest planks drop in */}
      {Array.from({length: planks + (front !== null && front < 1 ? 1 : 0)}, (_, i) => {
        const s = (i + 0.5) / WALK_N;
        const [x, y, z, a] = walkAt(s, H, R);
        const fresh = front === null ? 1 : smooth((front * WALK_N - i) / 1.0);
        if (fresh < 0.02) return null;
        const drop = (1 - fresh) * H * 0.06;
        const len = ((TURNS * Math.PI * 2 * R * 1.15) / WALK_N) * 1.15;
        return (
          <group key={i} position={[x, y + drop, z]} rotation-y={-a} scale={[1, 1, 1]}>
            <mesh castShadow>
              <boxGeometry args={[w, H * 0.014, len]} />
              <meshStandardMaterial color={fresh < 1 ? '#f2c98a' : i % 3 ? PLANK : '#c99555'} roughness={0.8} />
            </mesh>
            {i % 2 === 0 && (
              <mesh position={[w * 0.42, -H * 0.03, 0]} castShadow>
                <boxGeometry args={[H * 0.008, H * 0.06, H * 0.008]} />
                <meshStandardMaterial color={WOOD} />
              </mesh>
            )}
            <mesh position={[w * 0.48, H * 0.024, 0]}>
              <boxGeometry args={[H * 0.006, H * 0.006, len]} />
              <meshStandardMaterial color={WOOD} />
            </mesh>
            <mesh position={[w * 0.48, H * 0.012, 0]}>
              <boxGeometry args={[H * 0.006, H * 0.024, H * 0.006]} />
              <meshStandardMaterial color={WOOD} />
            </mesh>
          </group>
        );
      })}
      {crew && front !== null && front < 0.999 && (
        <group>
          {Array.from({length: 6}, (_, i) => {
            const s = Math.max(0.01, front - 0.012 - i * 0.022 + ((t * 0.02 + i * 0.007) % 0.01));
            const [x, y, z, a] = walkAt(s, H, R);
            const monk = i === 0;
            return (
              <group key={i} position={[x, y + H * 0.004, z]} rotation-y={-a + Math.PI} scale={fig}>
                <Person monk={monk} step={t * 2 + i * 0.3} i={i} plank={!monk} />
              </group>
            );
          })}
        </group>
      )}
      {/* the sala on the top: white posts, a red tiered roof, a gold finial */}
      {sala > 0.02 && (
        <group position={[R * 0.1, H * 0.955, -R * 0.1]} scale={[sala, sala, sala]}>
          {[-1, 1].map((sx) =>
            [-1, 1].map((sz) => (
              <mesh key={`${sx}${sz}`} position={[sx * R * 0.13, H * 0.025, sz * R * 0.1]}>
                <boxGeometry args={[H * 0.008, H * 0.05, H * 0.008]} />
                <meshStandardMaterial color="#f2ede0" />
              </mesh>
            )),
          )}
          <mesh position={[0, H * 0.065, 0]} rotation-y={Math.PI / 4} castShadow>
            <coneGeometry args={[R * 0.24, H * 0.05, 4]} />
            <meshStandardMaterial color="#b8401f" flatShading />
          </mesh>
          <mesh position={[0, H * 0.1, 0]}>
            <coneGeometry args={[R * 0.03, H * 0.04, 6]} />
            <meshStandardMaterial color="#d9a521" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** a person ~1.7 tall: undyed shirt, indigo pants, a plank on the shoulder; or a monk in an ochre robe */
export const Person: React.FC<{monk?: boolean; step: number; i: number; plank?: boolean; still?: boolean}> = ({monk, step, i, plank, still}) => {
  const a = still ? 0 : Math.sin(step * Math.PI * 2) * 0.4;
  const skin = ['#c68e5f', '#a8714a', '#d9a47a'][i % 3];
  const shirt = monk ? ROBE : ['#f1ece0', '#2f3f6e', '#e8dcc0', '#3a4f80'][i % 4];
  const legs = monk ? ROBE : '#2f3f6e';
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.1, 0.85, 0]} rotation-x={a * s}>
          <mesh position={[0, -0.42, 0]}>
            <cylinderGeometry args={[0.08, 0.07, 0.84, 6]} />
            <meshStandardMaterial color={legs} roughness={0.9} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.12, 0]}>
        <capsuleGeometry args={[0.2, 0.4, 4, 8]} />
        <meshStandardMaterial color={shirt} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.6, 0.02]}>
        <sphereGeometry args={[0.15, 10, 8]} />
        <meshStandardMaterial color={skin} roughness={0.9} />
      </mesh>
      {plank && (
        <mesh position={[0.18, 1.48, 0]} rotation-x={0.1}>
          <boxGeometry args={[0.16, 0.06, 2.2]} />
          <meshStandardMaterial color={PLANK} roughness={0.85} />
        </mesh>
      )}
    </group>
  );
};
