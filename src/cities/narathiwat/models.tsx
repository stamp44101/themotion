// Narathiwat's models: the painted kolek, the wooden mosque at ตะโละมาเนาะ, the golden Buddha on เขากง, the palace on
// เขาตันหยง, stilt houses, casuarinas, a wau kite, people dressed for the place (Malay Muslim and Thai Buddhist). The generic
// parts (Box, Figure, Parasol, Launch, Flag, Hall, the sea) come from Trat's models.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {HipRoof, prism} from '../../engine/parts';
import {Box, Figure, WHITE} from '../trat/models';

export {Box, Figure, Flag, Hall, Launch, Parasol, WHITE, hash, shapeOf} from '../trat/models';

/** the gulf: one flat shape; matte (roughness 0.6) so the low dusk sun spreads into a dim sheen instead of a glint that blooms */
export const FlatWater: React.FC<{shape: THREE.Shape; y?: number; color?: string}> = ({shape, y = 0, color = '#2e8a9a'}) => (
  <mesh position={[0, -1.3 + y, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth: 1.4, bevelEnabled: false}]} />
    <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
  </mesh>
);

/** the kolek's paint: each boat its own set (hull, the band, the stripe, the bow board) */
export const KOLEK_PAINT: [string, string, string, string][] = [
  ['#2a6ab8', '#e8c030', '#d8322a', '#2f9a5a'],
  ['#d8322a', '#2a6ab8', '#f2e8c8', '#e8c030'],
  ['#2f9a5a', '#e8c030', '#d8322a', '#2a6ab8'],
  ['#e8c030', '#d8322a', '#2a6ab8', '#2f9a5a'],
  ['#3a3a8a', '#f2e8c8', '#e8642a', '#e8c030'],
  ['#c83a7a', '#e8c030', '#2a6ab8', '#2f9a5a'],
];

/** the kolek's side profile in (z, y): keel, the bow's sweep up to its tall stem, the sheer back to the stern's lower sweep */
const KOLEK_SIDE: [number, number][] = [
  [-0.6, 0.38], [-0.5, 0.14], [-0.36, 0.04], [0, 0], [0.36, 0.04], [0.52, 0.16], [0.64, 0.46], [0.6, 0.5], [0.5, 0.26],
  [0.36, 0.15], [0, 0.12], [-0.36, 0.15], [-0.5, 0.26], [-0.56, 0.42],
];
const sideShape = (pts: [number, number][]) => {
  const sh = new THREE.Shape();
  pts.forEach(([z, y], i) => (i === 0 ? sh.moveTo(z, y) : sh.lineTo(z, y)));
  sh.closePath();
  return sh;
};
/** a strip along the sheer: the top edge of the profile lowered by d0..d1 */
const sheerStrip = (d0: number, d1: number) => {
  const top = KOLEK_SIDE.slice(7);
  return sideShape([...top.map(([z, y]) => [z, y - d0] as [number, number]), ...top.reverse().map(([z, y]) => [z, y - d1] as [number, number])]);
};
const kolekGeo = (W: number) => {
  // extrude along +z of the shape's own frame, then turn it so the profile's z runs along the boat and the beam along x
  const ex = (sh: THREE.Shape, w: number) => {
    const g = new THREE.ExtrudeGeometry(sh, {depth: w, bevelEnabled: false});
    g.rotateY(-Math.PI / 2);
    g.translate(w, 0, 0);
    return g;
  };
  return {hull: ex(sideShape(KOLEK_SIDE), W), band: ex(sheerStrip(0.005, 0.035), W + 0.008), stripe: ex(sheerStrip(0.05, 0.065), W + 0.016)};
};

/** a painted kolek, bow to +z, ~1.25 long at scale 1: a long low hull whose bow and stern sweep up into tall painted boards,
 *  the bow carrying the bird-headed lion (สิงห์ปักษี / burong si-ngo); a lug sail (`sail` 0 = furled), crew, lamps at dusk */
export const Kolek: React.FC<{paint?: number; sail?: number; crew?: number; lamps?: number; t?: number; sailC?: string}> = ({
  paint = 0,
  sail = 0,
  crew = 2,
  lamps = 0,
  t = 0,
  sailC,
}) => {
  const [hull, band, stripe, board] = KOLEK_PAINT[paint % KOLEK_PAINT.length];
  const W = 0.24;
  const geo = useMemo(() => kolekGeo(W), []);
  return (
    <group>
      {/* the hull: one crescent side profile (keel low amidships, bow and stern sweeping up) extruded across the beam; a
          painted band and a stripe along the sheer, each its own thinner, wider profile */}
      <mesh geometry={geo.hull} position={[-W / 2, 0, 0]} castShadow>
        <meshStandardMaterial color={hull} roughness={0.7} flatShading emissive={hull} emissiveIntensity={0.45 * lamps} />
      </mesh>
      <mesh geometry={geo.band} position={[-W / 2 - 0.004, 0, 0]}>
        <meshStandardMaterial color={band} roughness={0.7} flatShading emissive={band} emissiveIntensity={0.45 * lamps} />
      </mesh>
      <mesh geometry={geo.stripe} position={[-W / 2 - 0.008, 0, 0]}>
        <meshStandardMaterial color={stripe} roughness={0.7} flatShading emissive={stripe} emissiveIntensity={0.45 * lamps} />
      </mesh>
      {/* the deck inside the gunwales */}
      <Box p={[0, 0.11, 0]} s={[W * 0.86, 0.02, 0.7]} c="#b89a6a" />
      {/* the tall painted bow board, and the bird-headed lion on it */}
      <group position={[0, 0.42, 0.62]} rotation-x={-0.2}>
        <Box p={[0, 0.08, 0]} s={[0.035, 0.26, 0.12]} c={board} />
        <Box p={[0, 0.22, 0.05]} s={[0.045, 0.07, 0.1]} c={band} />
        <Box p={[0, 0.22, 0.12]} s={[0.02, 0.025, 0.07]} c={stripe} />
        <Box p={[0, 0.05, 0.08]} s={[0.04, 0.05, 0.06]} c={stripe} />
      </group>
      {/* the lower stern board */}
      <group position={[0, 0.36, -0.6]} rotation-x={0.25}>
        <Box p={[0, 0.03, 0]} s={[0.04, 0.18, 0.1]} c={board} />
      </group>
      {/* the mast and the lug sail */}
      {sail > 0.02 && (
        <group position={[0, 0.12, 0.12]}>
          <Box p={[0, 0.42, 0]} s={[0.025, 0.84, 0.025]} c="#4a3020" />
          <group position={[0, 0.48, -0.02]} scale={[1, sail, 1]}>
            <mesh rotation-y={Math.PI / 2} rotation-z={0.12}>
              <planeGeometry args={[0.5, 0.62]} />
              <meshStandardMaterial color={sailC ?? (paint % 2 ? '#d8c8a0' : '#c8502e')} side={THREE.DoubleSide} roughness={0.9} emissive={sailC ?? (paint % 2 ? '#d8c8a0' : '#c8502e')} emissiveIntensity={0.12 * lamps} />
            </mesh>
          </group>
        </group>
      )}
      {Array.from({length: crew}, (_, i) => (
        <group key={i} position={[0, 0.1, crew === 1 ? -0.25 : -0.3 + (i / (crew - 1)) * 0.5]} scale={0.26}>
          <Figure c={[WHITE, '#2f6a9a', '#d8c9a6'][i % 3]} />
          <Headwear kind={i % 2 ? 'songkok' : 'kopiah'} />
        </group>
      ))}
      {/* lamps strung bow to stern at dusk */}
      {lamps > 0.02 &&
        [-0.5, -0.375, -0.25, -0.125, 0, 0.125, 0.25, 0.375, 0.5].map((z, i) => (
          <mesh key={z} position={[0, 0.34 + (Math.abs(z) > 0.4 ? 0.1 : 0) + 0.01 * Math.sin(t * 3 + i), z]} scale={0.026 * lamps}>
            <sphereGeometry args={[1, 6, 5]} />
            <meshBasicMaterial color={i % 2 ? '#ffd27a' : '#ffb860'} toneMapped={false} />
          </mesh>
        ))}
    </group>
  );
};

/** headwear on a Figure (its head at y 0.92): the black songkok, the white kopiah, a woman's tudung */
export const Headwear: React.FC<{kind?: 'songkok' | 'kopiah' | 'tudung'; c?: string}> = ({kind, c}) => {
  if (!kind) return null;
  if (kind === 'tudung')
    return (
      <group>
        <mesh position={[0, 0.93, -0.01]} scale={[1.15, 1.15, 1.15]}>
          <sphereGeometry args={[0.09, 8, 6]} />
          <meshStandardMaterial color={c ?? '#e8dcc8'} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.8, 0]}>
          <coneGeometry args={[0.15, 0.16, 8]} />
          <meshStandardMaterial color={c ?? '#e8dcc8'} roughness={0.9} />
        </mesh>
      </group>
    );
  return (
    <mesh position={[0, 1.0, 0]}>
      <cylinderGeometry args={[0.085, 0.09, 0.07, 10]} />
      <meshStandardMaterial color={kind === 'songkok' ? '#1e1e24' : '#f4f2ec'} roughness={0.8} />
    </mesh>
  );
};

/** a person of the place: Malay Muslim men in a baju and songkok or kopiah, women in a tudung and long dress; Thai
 *  Buddhists bare-headed or under a hat; `who` picks it */
export type Who = 'man' | 'woman' | 'thai' | 'thaiwoman' | 'monk';
export const DRESS = ['#f1ede2', '#2f6a9a', '#3a7a52', '#a8423a', '#d8c9a6', '#6a4a8a'];
export const Person: React.FC<{who: Who; i: number; step?: number; arm?: number}> = ({who, i, step = 0, arm}) => {
  const c = who === 'monk' ? '#d8822a' : DRESS[i % DRESS.length];
  const legs = who === 'woman' || who === 'thaiwoman' ? c : who === 'monk' ? '#d8822a' : ['#3a3a4a', '#6b4a32', '#2a2a3a'][i % 3];
  return (
    <group>
      <Figure c={c} legs={legs} step={step} arm={arm} />
      {who === 'man' && <Headwear kind={i % 3 ? 'songkok' : 'kopiah'} />}
      {who === 'woman' && <Headwear kind="tudung" c={['#e8dcc8', '#c8506a', '#3a6a9a', '#e8c070'][i % 4]} />}
      {who === 'thaiwoman' && (
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.13, 0.15, 0.4, 8]} />
          <meshStandardMaterial color={['#7a3a5a', '#3a5a3a', '#5a3a2a'][i % 3]} roughness={0.9} />
        </mesh>
      )}
    </group>
  );
};

/** a gable roof (triangular prism) of width w, height h, length l along z, base at y */
export const Gable: React.FC<{w: number; h: number; l: number; y: number; c: string}> = ({w, h, l, y, c}) => {
  const g = useMemo(() => prism(w, h, l), [w, h, l]);
  return (
    <mesh geometry={g} position={[0, y, 0]} castShadow>
      <meshStandardMaterial color={c} flatShading roughness={0.85} side={THREE.DoubleSide} />
    </mesh>
  );
};

const TIMBER = '#6a4428';
const TIMBER_D = '#4a2e1a';
const TILE_C = '#9a4a2e';
/** มัสยิดตะโละมาเนาะ (วาดิลฮูเซ็น): a hall of ไม้ตะเคียน on posts (pegged, no nails), panel walls, a steep Malay gable roof of
 *  clay tiles with carved barge boards; beside it the smaller building with a three-tiered roof crowned by a Chinese-style
 *  pavilion (the old minaret). ~2.4 long at scale 1, the gable ends east and west (+-x), the entrance to the east (+x).
 *  `k` grows each stage: posts, floor, walls, roof, tiers, top. */
export type MosqueStages = {posts: number; floor: number; walls: number; roof: number; tiers: number; top: number};
export const TelokManok: React.FC<{k: MosqueStages}> = ({k}) => {
  const POSTS: [number, number][] = [];
  for (let i = 0; i < 5; i++) for (const z of [-0.45, 0, 0.45]) POSTS.push([-0.9 + i * 0.45, z]);
  return (
    <group>
      {/* the prayer hall: posts, raised floor, walls, the big gable */}
      {k.posts > 0.02 &&
        POSTS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} scale={[1, k.posts, 1]}>
            <Box p={[0, 0.3, 0]} s={[0.07, 0.6, 0.07]} c={TIMBER_D} />
          </group>
        ))}
      {k.floor > 0.02 && <Box p={[0, 0.34, 0]} s={[2.0 * k.floor, 0.06, 1.1]} c={TIMBER} />}
      {k.walls > 0.02 && (
        <group position={[0, 0.37, 0]} scale={[1, k.walls, 1]}>
          <Box p={[0, 0.3, 0]} s={[1.9, 0.6, 1.0]} c={TIMBER} />
          {/* the panel frames on the walls */}
          {[-0.7, -0.35, 0, 0.35, 0.7].map((x) => [-1, 1].map((s) => <Box key={`${x}${s}`} p={[x, 0.3, s * 0.505]} s={[0.04, 0.6, 0.01]} c={TIMBER_D} />))}
          <Box p={[0.955, 0.25, 0]} s={[0.01, 0.42, 0.24]} c={TIMBER_D} />
        </group>
      )}
      {k.roof > 0.02 && (
        <group position={[0, 0.97, 0]} scale={[1, k.roof, 1]} rotation-y={Math.PI / 2}>
          <Gable w={1.4} h={0.95} l={2.2} y={0} c={TILE_C} />
          {/* the carved barge boards on each gable end */}
          {[-1, 1].map((s) => (
            <group key={s} position={[0, 0, s * 1.11]}>
              {[-1, 1].map((r) => (
                <group key={r} position={[r * 0.35, 0.47, 0]} rotation-z={-r * 0.94}>
                  <Box p={[0, 0, 0]} s={[0.9, 0.06, 0.03]} c="#d8c090" />
                </group>
              ))}
            </group>
          ))}
        </group>
      )}
      {/* the smaller building to the west: posts, a three-tiered roof, the pavilion on top */}
      <group position={[-1.55, 0, 0]}>
        {k.posts > 0.02 &&
          [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].map(([x, z], i) => (
            <group key={i} position={[x, 0, z]} scale={[1, k.posts, 1]}>
              <Box p={[0, 0.3, 0]} s={[0.07, 0.6, 0.07]} c={TIMBER_D} />
            </group>
          ))}
        {k.walls > 0.02 && (
          <group scale={[1, k.walls, 1]}>
            <Box p={[0, 0.6, 0]} s={[0.66, 0.5, 0.66]} c={TIMBER} />
          </group>
        )}
        {k.tiers > 0.02 &&
          [0, 1, 2].map((i) => {
            const kk = Math.min(1, Math.max(0, k.tiers * 3 - i));
            if (kk < 0.02) return null;
            const w = 1.1 - i * 0.28;
            return (
              <group key={i} scale={[kk, kk, kk]} position={[0, 0.85 + i * 0.34, 0]}>
                <HipRoof w={w} l={w} h={0.3} y={0} color={TILE_C} />
                {i < 2 && <Box p={[0, 0.3, 0]} s={[w * 0.55, 0.08, w * 0.55]} c={TIMBER_D} />}
              </group>
            );
          })}
        {k.top > 0.02 && (
          // the Chinese-style pavilion (เก๋ง) on the top tier: four posts and a flared roof
          <group position={[0, 1.78, 0]} scale={[k.top, k.top, k.top]}>
            {[[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].map(([x, z], i) => (
              <Box key={i} p={[x, 0.1, z]} s={[0.03, 0.2, 0.03]} c="#7a2a22" />
            ))}
            <HipRoof w={0.38} l={0.38} h={0.14} y={0.2} color="#2a5a3a" />
            <Box p={[0, 0.37, 0]} s={[0.03, 0.08, 0.03]} c="#d8b040" />
          </group>
        )}
      </group>
    </group>
  );
};

const GOLD = '#d6a21e';
const goldMat = <meshStandardMaterial color={GOLD} metalness={0.35} roughness={0.55} />;
/** พระพุทธทักษิณมิ่งมงคล: the seated golden Buddha (mosaic gold over the whole figure, matte enough that the sun never flares
 *  off it), facing +z; ~1.9 tall at scale 1 on its lotus base. Stages: the base, the body, the head, the gold (grey render
 *  before it), the scaffold round it. */
export const GoldenBuddha: React.FC<{k: {scaffold: number; base: number; body: number; head: number; gold: number}}> = ({k}) => {
  const grey = <meshStandardMaterial color="#b8b2a6" roughness={0.9} />;
  const mat = (g: number) => (g > 0.5 ? goldMat : grey);
  return (
    <group>
      {k.base > 0.02 && (
        <group scale={[1, k.base, 1]}>
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.95, 1.05, 0.24, 16]} />
            <meshStandardMaterial color="#e8e2d2" roughness={0.85} />
          </mesh>
          {/* the lotus petals */}
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.85, 0.7, 0.2, 16]} />
            {mat(k.gold)}
          </mesh>
        </group>
      )}
      {k.body > 0.02 && (
        <group position={[0, 0.44, 0]} scale={[1, k.body, 1]}>
          {/* the crossed legs: a broad low lap, the knees out to the sides */}
          <mesh position={[0, 0.14, 0.08]} scale={[0.7, 0.17, 0.46]} castShadow>
            <sphereGeometry args={[1, 16, 10]} />
            {mat(k.gold)}
          </mesh>
          {/* the torso, narrow at the waist, and the broad shoulders */}
          <mesh position={[0, 0.62, -0.06]} castShadow>
            <cylinderGeometry args={[0.3, 0.25, 0.62, 14]} />
            {mat(k.gold)}
          </mesh>
          <mesh position={[0, 0.92, -0.06]} scale={[0.4, 0.13, 0.26]} castShadow>
            <sphereGeometry args={[1, 14, 8]} />
            {mat(k.gold)}
          </mesh>
          {/* the arms down the sides to the lap; the right forearm raised in the gesture of the first sermon */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.36, 0.68, 0.02]} rotation-z={s * 0.12} rotation-x={0.3}>
              <capsuleGeometry args={[0.08, 0.36, 4, 8]} />
              {mat(k.gold)}
            </mesh>
          ))}
          {/* the image faces +z, so its own right is -x. The right forearm runs from the elbow (the foot of the right upper
              arm, [-0.382, 0.509, -0.033]) forward and up to the hand at the chest, [-0.3, 0.72, 0.3]: a capsule centred
              between them along that line. The left hand rests in the lap, at +x */}
          <mesh position={[-0.341, 0.615, 0.134]} rotation-x={1.006} rotation-z={-0.204}>
            <capsuleGeometry args={[0.065, 0.27, 4, 8]} />
            {mat(k.gold)}
          </mesh>
          <mesh position={[-0.3, 0.72, 0.3]} scale={[0.06, 0.11, 0.05]}>
            <sphereGeometry args={[1, 8, 6]} />
            {mat(k.gold)}
          </mesh>
          {/* the left forearm, from the left elbow ([0.382, 0.509, -0.033]) down and forward to the hand in the lap */}
          <mesh position={[0.241, 0.415, 0.164]} rotation-x={2.02} rotation-z={0.573}>
            <capsuleGeometry args={[0.065, 0.39, 4, 8]} />
            {mat(k.gold)}
          </mesh>
          <mesh position={[0.1, 0.32, 0.36]} scale={[0.2, 0.06, 0.12]}>
            <sphereGeometry args={[1, 8, 6]} />
            {mat(k.gold)}
          </mesh>
          {/* the neck */}
          <mesh position={[0, 1.07, -0.05]}>
            <cylinderGeometry args={[0.09, 0.11, 0.14, 10]} />
            {mat(k.gold)}
          </mesh>
        </group>
      )}
      {k.head > 0.02 && (
        <group position={[0, 1.72, -0.05]} scale={k.head}>
          {/* the long ears */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.19, -0.04, 0]} scale={[0.03, 0.12, 0.05]}>
              <sphereGeometry args={[1, 6, 6]} />
              {mat(k.gold)}
            </mesh>
          ))}
          <mesh scale={[0.18, 0.22, 0.19]} castShadow>
            <sphereGeometry args={[1, 12, 10]} />
            {mat(k.gold)}
          </mesh>
          {/* the ushnisha and the flame-shaped finial */}
          <mesh position={[0, 0.21, -0.01]}>
            <sphereGeometry args={[0.1, 8, 6]} />
            {mat(k.gold)}
          </mesh>
          <mesh position={[0, 0.37, -0.01]}>
            <coneGeometry args={[0.05, 0.24, 8]} />
            {mat(k.gold)}
          </mesh>
        </group>
      )}
      {k.scaffold > 0.02 && (
        <group scale={[1, k.scaffold, 1]}>
          {[-1, 1].flatMap((sx) =>
            [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.75, 1.0, sz * 0.65]} s={[0.04, 2.0, 0.04]} c="#8a7a5a" />),
          )}
          {[0.5, 1.0, 1.5].map((y) =>
            [-1, 1].map((s) => (
              <group key={`${y}${s}`}>
                <Box p={[0, y, s * 0.65]} s={[1.5, 0.03, 0.04]} c="#8a7a5a" />
                <Box p={[s * 0.75, y, 0]} s={[0.04, 0.03, 1.3]} c="#8a7a5a" />
              </group>
            )),
          )}
        </group>
      )}
    </group>
  );
};

/** พระตำหนักทักษิณราชนิเวศน์: a modern residence with wide hip roofs (ปั้นหยา), white walls, a porch, a wing; front to +z */
export const Palace: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[1, k, 1]}>
      <Box p={[0, 0.07, 0]} s={[1.9, 0.14, 1.1]} c="#d8d2c4" />
      <Box p={[0, 0.38, 0]} s={[1.5, 0.48, 0.8]} c="#f4f0e6" />
      <HipRoof w={1.75} l={1.0} h={0.42} y={0.62} color="#8a4a36" />
      {/* the wing to the east */}
      <Box p={[1.1, 0.3, 0.25]} s={[0.7, 0.34, 0.6]} c="#f0ece2" />
      <HipRoof w={0.85} l={0.74} h={0.3} y={0.47} color="#8a4a36" />
      {/* the porch and its columns */}
      <Box p={[0, 0.5, 0.52]} s={[0.6, 0.04, 0.3]} c="#8a4a36" />
      {[-0.26, 0.26].map((x) => (
        <Box key={x} p={[x, 0.3, 0.64]} s={[0.04, 0.4, 0.04]} c="#f8f6f0" />
      ))}
      {/* windows */}
      {[-0.55, -0.3, 0.3, 0.55].map((x) => (
        <Box key={x} p={[x, 0.4, 0.405]} s={[0.12, 0.16, 0.01]} c="#4a5a6a" />
      ))}
    </group>
  );

/** a Malay fishing family's house on stilts with a steep thatched gable, ~0.5 wide; front to +z */
export const StiltHouse: React.FC<{k: number; i: number}> = ({k, i}) =>
  k < 0.02 ? null : (
    <group scale={[k, k, k]}>
      {[[-0.18, -0.15], [0.18, -0.15], [-0.18, 0.15], [0.18, 0.15]].map(([x, z], j) => (
        <Box key={j} p={[x, 0.12, z]} s={[0.035, 0.24, 0.035]} c="#4a3424" />
      ))}
      <Box p={[0, 0.36, 0]} s={[0.44, 0.24, 0.36]} c={['#8a6a48', '#a8825a', '#7a5a3a'][i % 3]} />
      <Gable w={0.5} h={0.3} l={0.44} y={0.48} c={['#8a7a4a', '#9a7040', '#7a6a42'][i % 3]} />
      <Box p={[0, 0.27, 0.24]} s={[0.2, 0.02, 0.14]} c="#5a4030" />
    </group>
  );

/** a fish-drying rack: a frame of poles with fish laid on it */
export const Rack: React.FC<{k: number}> = ({k}) =>
  k < 0.02 ? null : (
    <group scale={[k, k, k]}>
      {[-0.3, 0.3].map((x) => [-0.12, 0.12].map((z) => <Box key={`${x}${z}`} p={[x, 0.12, z]} s={[0.025, 0.24, 0.025]} c="#5a4030" />))}
      <Box p={[0, 0.24, 0]} s={[0.66, 0.02, 0.28]} c="#a8916c" />
      {Array.from({length: 8}, (_, j) => (
        <Box key={j} p={[-0.26 + j * 0.075, 0.26, (j % 2 ? 0.05 : -0.05)]} s={[0.05, 0.015, 0.14]} c="#c8ccc8" />
      ))}
    </group>
  );

/** a casuarina (สนทะเล) on the beach: a thin trunk and a tall feathery crown */
export const Casuarina: React.FC<{h?: number; t?: number; i?: number}> = ({h = 1.4, t = 0, i = 0}) => (
  <group rotation-z={Math.sin(t * 0.9 + i) * 0.02}>
    <Box p={[0, h * 0.25, 0]} s={[0.05, h * 0.5, 0.05]} c="#5a4232" />
    <mesh position={[0, h * 0.68, 0]} castShadow>
      <coneGeometry args={[0.28, h * 0.75, 7]} />
      <meshStandardMaterial color="#3e6a3a" roughness={0.95} flatShading />
    </mesh>
  </group>
);

/** a wau bulan (the crescent-moon kite of the Malay south): a crescent tail under a broad wing, on a string down to `to` */
export const Wau: React.FC<{t: number}> = ({t}) => (
  <group rotation-z={Math.sin(t * 1.7) * 0.12} rotation-x={-0.3}>
    <Box p={[0, 0, 0]} s={[0.5, 0.18, 0.01]} c="#d8322a" />
    <Box p={[0, 0.1, 0.005]} s={[0.12, 0.16, 0.01]} c="#e8c030" />
    <mesh position={[0, -0.2, 0]} rotation-z={Math.PI}>
      <torusGeometry args={[0.14, 0.035, 4, 10, Math.PI]} />
      <meshStandardMaterial color="#2a6ab8" roughness={0.8} />
    </mesh>
  </group>
);

/** a car, front to +z: a black or white sedan (the royal cars are black, the escorts white) */
export const Car: React.FC<{c?: string}> = ({c = '#1e1e22'}) => (
  <group>
    <Box p={[0, 0.07, 0]} s={[0.2, 0.08, 0.46]} c={c} />
    <Box p={[0, 0.14, -0.03]} s={[0.17, 0.07, 0.24]} c={c} />
    <Box p={[0, 0.14, 0.095]} s={[0.16, 0.05, 0.01]} c="#9ab0c0" />
  </group>
);
