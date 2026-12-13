import React from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {Elephant, HipRoof, lathe, PRANG, prism} from '../../engine/parts';
import {BottleTemple, BROWN, GREEN, Person} from './Cover';
import {
  CARRIERS, DANCERS, FOUND_HUTS, FOUND_N, GROUPS, HEAP, MASONS, MOVE_HUTS, MOVE_N, PER_GROUP, PILE, PLATFORM_N, RINGS, SA, SLEDGES,
  STAGE, STALLS, TEMPLE_S, VILLAGE, WATCHERS, bloomK, carrierAt, clamp01, dancerAt, eastRailK, fadeAfter, foundHutK, founderAt,
  galleryK, groveK, heroBuildK, heroGlint, heroK, khukhanHallK, kuiElephantAt, lanternK, masonAt, moveHutK, moverAt, pillarK, platformAt,
  platformK, prasatK, reservoirK, ruinK, salaK, sledgeAt, smooth, stallK, templeGlint, templeK, templeShellK, traderAt, watcherAt,
} from './actors';
import {HALL, HERO_AT, HERO_S, HERO_YAW, LAN_KHUAT, PARK, RAIL_Z, RES_ISLAND, RESERVOIR, STATION, TILE, inPoly} from './places';

type P = [number, number];
const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const WHITE = '#f1ede2';
const INDIGO = '#2e3a6b';
const UNDYED = '#d8c9a6';
const SAFFRON = '#e08a2a';
const CLOTHES = [WHITE, INDIGO, UNDYED, WHITE, INDIGO, '#7a2a3a'];
const TEAK = '#6b4325';
const THATCH = '#b89a64';
const BRICK = '#b5603e';
const LATERITE = '#a0623e';

export const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);

// ------------------------------------------------------------------ water: one flat shape (the reservoir and its island)
const shapeOf = (pts: P[], holes: P[][] = []) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  holes.forEach((h) => {
    const path = new THREE.Path();
    h.forEach(([x, z], i) => (i === 0 ? path.moveTo(x, -z) : path.lineTo(x, -z)));
    path.closePath();
    sh.holes.push(path);
  });
  return sh;
};
const RES_SHAPE = shapeOf(RESERVOIR, [RES_ISLAND]);
const Reservoir: React.FC<{Y: number}> = ({Y}) => {
  const k = reservoirK(Y);
  if (k < 0.02) return null;
  return (
    <mesh position={[0, -1.32 + 0.02 * k, 0]} rotation-x={-Math.PI / 2} receiveShadow>
      <extrudeGeometry args={[RES_SHAPE, {depth: 1.4, bevelEnabled: false}]} />
      <meshStandardMaterial color="#3d86a8" roughness={0.15} metalness={0.2} transparent opacity={k} depthWrite={k > 0.98} />
    </mesh>
  );
};

// ------------------------------------------------------------------ people and their things (people scale: ~0.3 units)
const Figure: React.FC<{c: string; step?: number; arm?: number; robe?: boolean; load?: boolean; s?: number}> = ({c, step = 0, arm = 0, robe, load, s = 0.3}) => (
  <group scale={s}>
    <Person c={c} step={step} arm={arm} robe={robe} load={load} />
  </group>
);
/** a stilt house with a thatch gable roof, ~0.7 units */
const Hut: React.FC<{k: number; r?: number; c?: string}> = ({k, r = 0, c = THATCH}) => {
  if (k < 0.02) return null;
  return (
    <group rotation-y={r} scale={[1, k, 1]}>
      {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.26, 0.15, sz * 0.2]} s={[0.04, 0.3, 0.04]} c={TEAK} />))}
      <Box p={[0, 0.38, 0]} s={[0.6, 0.18, 0.46]} c="#8a6a44" />
      <mesh position={[0, 0.47, 0]} rotation-y={Math.PI / 2} castShadow>
        <primitive object={prism(0.6, 0.3, 0.72)} attach="geometry" />
        <meshStandardMaterial color={c} roughness={0.9} side={THREE.DoubleSide} flatShading />
      </mesh>
    </group>
  );
};
/** an ox cart (เกวียน) with its ox, ~1 unit, bow to +z */
const OxCart: React.FC<{step: number}> = ({step}) => (
  <group>
    <mesh position={[0, 0.25, 0.55]} scale={[0.16, 0.18, 0.32]} castShadow>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color="#d8cbb0" roughness={0.9} />
    </mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[s * 0.08, 0.1, 0.55 + s * 0.1]} rotation-x={Math.sin(step * 6) * 0.4 * s}>
        <cylinderGeometry args={[0.03, 0.03, 0.2, 5]} />
        <meshStandardMaterial color="#c8bca0" />
      </mesh>
    ))}
    <Box p={[0, 0.24, -0.05]} s={[0.36, 0.08, 0.6]} c="#7a5230" />
    <mesh position={[0, 0.36, -0.05]} rotation-z={Math.PI / 2}>
      <cylinderGeometry args={[0.18, 0.18, 0.36, 10, 1, false, 0, Math.PI]} />
      <meshStandardMaterial color={THATCH} side={THREE.DoubleSide} roughness={0.9} />
    </mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[s * 0.21, 0.16, -0.05]} rotation-z={Math.PI / 2}>
        <torusGeometry args={[0.15, 0.025, 5, 12]} />
        <meshStandardMaterial color="#4a3020" />
      </mesh>
    ))}
  </group>
);
const Parasol: React.FC<{c?: string; h?: number}> = ({c = '#e8c040', h = 0.9}) => (
  <group>
    <mesh position={[0, h / 2, 0]}>
      <cylinderGeometry args={[0.012, 0.012, h, 5]} />
      <meshStandardMaterial color="#5a3a22" />
    </mesh>
    <mesh position={[0, h, 0]}>
      <coneGeometry args={[0.24, 0.12, 10]} />
      <meshStandardMaterial color={c} roughness={0.6} />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ the cover's giant temple
const CoverTemple: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  return (
    <group position={[HERO_AT[0], 0, HERO_AT[1]]} rotation-y={HERO_YAW} scale={HERO_S * k}>
      <BottleTemple k={heroBuildK(t)} glint={heroGlint(t)} t={t} builders />
    </group>
  );
};

// ------------------------------------------------------------------ ปราสาทสระกำแพงใหญ่ (drawn ~5x for the close shots)
const PRANG_GEO = lathe(PRANG, 8);
const PRANG_Z = [-0.72, 0, 0.72];
const Prasat: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = prasatK(t, Y);
  const g = galleryK(t, Y);
  if (k < 0.02) return null;
  const ruin = ruinK(t, Y);
  const crew = fadeAfter('prasat', t);
  const brick = new THREE.Color(BRICK).lerp(new THREE.Color('#6f5a4a'), ruin * 0.6).getStyle();
  const lat = new THREE.Color(LATERITE).lerp(new THREE.Color('#5f5148'), ruin * 0.5).getStyle();
  return (
    <group position={[SA[0], 0, SA[1]]}>
      {/* the laterite base the three prang share (the row runs north-south, facing east) */}
      <Box p={[0, 0.13 * Math.min(1, k * 3), 0]} s={[0.9, 0.26 * Math.min(1, k * 3), 2.3]} c={lat} />
      {PRANG_Z.map((z, i) => {
        const kk = clamp01((k - 0.1 - i * 0.06) / 0.8);
        if (kk < 0.02) return null;
        const h = (i === 1 ? 0.27 : 0.22) * (1 - ruin * 0.22);
        return (
          <group key={i} position={[0, 0.26, z]}>
            <mesh geometry={PRANG_GEO} scale={[i === 1 ? 0.24 : 0.2, h * kk, i === 1 ? 0.24 : 0.2]} rotation-y={Math.PI / 8} castShadow>
              <meshStandardMaterial color={brick} roughness={0.95} flatShading />
            </mesh>
            {/* the east door, a sandstone frame */}
            <Box p={[0.21, 0.18 * kk, 0]} s={[0.06, 0.3 * kk, 0.16]} c="#cfc3a6" />
          </group>
        );
      })}
      {/* the laterite gallery with its gopuras */}
      {g > 0.02 && (
        <group scale={[1, g, 1]}>
          {[
            [0, -1.7, 3.0, 0.14],
            [0, 1.7, 3.0, 0.14],
          ].map(([x, z, w, d], i) => (
            <Box key={i} p={[x, 0.15, z]} s={[w, 0.3, d]} c={lat} />
          ))}
          {[-1.5, 1.5].map((x) => (
            <Box key={x} p={[x, 0.15, 0]} s={[0.14, 0.3, 3.4]} c={lat} />
          ))}
          <group position={[1.5, 0, 0]}>
            <Box p={[0, 0.25, 0]} s={[0.4, 0.5, 0.7]} c={lat} />
            <HipRoof w={0.42} l={0.72} h={0.25} y={0.5} color={lat} />
          </group>
        </group>
      )}
      {/* the builders: the block pile, the masons and the elephants' sledges (only while it is being raised) */}
      {crew > 0.02 && (
        <group position={[-SA[0], 0, -SA[1]]}>
          <group position={[PILE[0], 0, PILE[1]]} scale={crew}>
            {Array.from({length: 10}, (_, i) => (
              <Box key={i} p={[(i % 4) * 0.2 - 0.3, 0.06 + Math.floor(i / 4) * 0.12, ((i * 3) % 4) * 0.14 - 0.2]} s={[0.18, 0.11, 0.12]} c={i % 3 ? BRICK : '#cfc3a6'} />
            ))}
          </group>
          {Array.from({length: MASONS}, (_, i) => {
            const m = masonAt(i, t);
            if (!m) return null;
            return (
              <group key={i} position={[m.x, 0, m.z]} rotation-y={m.rot} scale={crew}>
                <Figure c={i % 3 ? UNDYED : WHITE} step={t * 1.4 + i * 0.3} />
                {m.load && <Box p={[0, 0.36, 0]} s={[0.16, 0.08, 0.1]} c={BRICK} />}
              </group>
            );
          })}
          {Array.from({length: SLEDGES}, (_, i) => {
            const p = sledgeAt(i, t);
            if (!p) return null;
            return (
              <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={crew}>
                <group scale={0.3}>
                  <Elephant step={Math.sin(t * 5 + i)} />
                </group>
                <Box p={[0, 0.08, -0.75]} s={[0.3, 0.08, 0.5]} c="#7a5230" />
                <Box p={[0, 0.2, -0.75]} s={[0.24, 0.16, 0.3]} c="#cfc3a6" />
                <group position={[0.3, 0, 0.3]}>
                  <Figure c={WHITE} step={t * 1.4} />
                </group>
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ 2325: the procession to บ้านโนนสามขาสระกำแพง
const Founding: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const fade = fadeAfter('found', t);
  return (
    <group>
      {FOUND_HUTS.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]}>
          <Hut k={foundHutK(j, t, Y)} r={hash(j) * 0.6 - 0.3} />
        </group>
      ))}
      {pillarK(t, Y) > 0.02 && (
        <group position={[VILLAGE[0], 0, VILLAGE[1]]}>
          <group rotation-x={(1 - pillarK(t, Y)) * 1.4}>
            <Box p={[0, 0.4, 0]} s={[0.09, 0.8, 0.09]} c="#7a4a26" />
            <mesh position={[0, 0.84, 0]}>
              <coneGeometry args={[0.07, 0.12, 8]} />
              <meshStandardMaterial color="#e2b04a" metalness={0.5} roughness={0.35} />
            </mesh>
          </group>
        </group>
      )}
      {fade > 0.02 &&
        Array.from({length: FOUND_N}, (_, i) => {
          const p = founderAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={fade}>
              {i < 3 ? (
                <group>
                  <group scale={0.32}>
                    <Elephant step={p.moving ? Math.sin(t * 5 + i) : 0} howdah={i === 0} />
                  </group>
                  {i === 0 && (
                    <group position={[0, 0.72, -0.04]}>
                      <Parasol c="#d23b2a" h={0.45} />
                    </group>
                  )}
                  {i > 0 && <Box p={[0, 0.78, 0]} s={[0.32, 0.18, 0.36]} c={THATCH} />}
                </group>
              ) : i < 6 ? (
                <OxCart step={p.moving ? t : 0} />
              ) : (
                <Figure c={CLOTHES[i % CLOTHES.length]} step={p.moving ? t * 1.5 + i * 0.3 : 0} load={i % 4 === 1} />
              )}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ 2328: the move to ห้วยสำราญ
/** the wooden hall of 2328 on the stream's bank; Khukhan's hall takes its place (2449-2450) */
const Halls: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const sala = salaK(t, Y);
  const kk = khukhanHallK(Y);
  const old = sala * (1 - kk);
  return (
    <group position={[HALL[0], 0, HALL[1]]}>
      {old > 0.02 && (
        <group scale={[1, old, 1]} rotation-y={0.1}>
          {[-1, 1].map((sx) => [-1, 0, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.45, 0.2, sz * 0.3]} s={[0.06, 0.4, 0.06]} c={TEAK} />))}
          <Box p={[0, 0.46, 0]} s={[1.0, 0.12, 0.72]} c="#8a6a44" />
          <mesh position={[0, 0.52, 0]} rotation-y={Math.PI / 2} castShadow>
            <primitive object={prism(0.9, 0.42, 1.2)} attach="geometry" />
            <meshStandardMaterial color="#9a7a50" roughness={0.9} side={THREE.DoubleSide} flatShading />
          </mesh>
        </group>
      )}
      {kk > 0.02 && (
        <group scale={[1, kk, 1]} rotation-y={0.1}>
          <Box p={[0, 0.07, 0]} s={[1.9, 0.14, 1.0]} c="#d9cfb8" />
          <Box p={[0, 0.42, 0]} s={[1.7, 0.56, 0.8]} c="#efe6d2" />
          {Array.from({length: 7}, (_, i) => (
            <Box key={i} p={[-0.72 + i * 0.24, 0.42, 0.42]} s={[0.05, 0.56, 0.05]} c="#ffffff" />
          ))}
          <HipRoof w={1.9} l={1.0} h={0.42} y={0.7} color="#8a3a2a" />
          <Box p={[0, 1.24, 0.5]} s={[0.02, 0.4, 0.02]} c="#dddddd" />
          <Box p={[0.09, 1.38, 0.5]} s={[0.16, 0.1, 0.01]} c="#c8303a" />
        </group>
      )}
    </group>
  );
};
const Move: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const fade = fadeAfter('move', t);
  return (
    <group>
      {MOVE_HUTS.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]}>
          <Hut k={moveHutK(j, t, Y)} r={hash(j + 7) * 0.6 - 0.3} />
        </group>
      ))}
      {fade > 0.02 &&
        Array.from({length: MOVE_N}, (_, i) => {
          const p = moverAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={fade}>
              {i < 3 ? (
                <group>
                  <group scale={0.32}>
                    <Elephant step={p.moving ? Math.sin(t * 5 + i) : 0} howdah={i === 0} />
                  </group>
                  {i > 0 && <Box p={[0, 0.78, 0]} s={[0.34, 0.2, 0.38]} c={THATCH} />}
                  {i === 0 && (
                    <group position={[0, 0.72, -0.04]}>
                      <Parasol c="#d23b2a" h={0.45} />
                    </group>
                  )}
                </group>
              ) : i < 6 ? (
                <OxCart step={p.moving ? t : 0} />
              ) : (
                <Figure c={CLOTHES[i % CLOTHES.length]} step={p.moving ? t * 1.5 + i * 0.3 : 0} load={i % 3 === 0} />
              )}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the market of the four peoples
const Market: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  // the stalls give way to the town after 1929: one scale, gated so no mesh is ever drawn at scale 0 (a zero-scale mesh
  // blacked out the bloom: a black frame at 34.6 s)
  const k = stallK(t, Y) * (Y > 1929 ? 1 - smooth((Y - 1929) / 6) : 1);
  const fade = fadeAfter('market', t);
  return (
    <group>
      {k > 0.02 &&
        STALLS.map(([x, z], j) => (
          <group key={j} position={[x, 0, z]} scale={[1, k, 1]}>
            <Box p={[0, 0.03, 0]} s={[0.42, 0.06, 0.3]} c="#c9b07a" />
            {[0, 1, 2].map((i) => (
              <mesh key={i} position={[-0.12 + i * 0.12, 0.1, 0]}>
                <sphereGeometry args={[0.05, 8, 6]} />
                <meshStandardMaterial color={['#c8463a', '#e0c070', '#6a9a3a'][(i + j) % 3]} roughness={0.8} />
              </mesh>
            ))}
            {j % 2 === 0 && (
              <group scale={0.62}>
                <Parasol c={['#e8c040', '#d06a3a', '#e8e0c8'][j % 3]} h={0.6} />
              </group>
            )}
          </group>
        ))}
      {fade > 0.02 && (
        <group>
          {GROUPS.map((g, gi) =>
            Array.from({length: PER_GROUP}, (_, i) => {
              const p = traderAt(gi, i, t);
              if (!p) return null;
              return (
                <group key={`${gi}-${i}`} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={fade}>
                  <Figure c={g.c} step={p.moving ? t * 1.5 + i * 0.4 : 0} load={i % 3 === 0} />
                </group>
              );
            }),
          )}
          {(() => {
            const e = kuiElephantAt(t);
            return e ? (
              <group position={[e.x, 0, e.z]} rotation-y={e.rot} scale={fade}>
                <group scale={0.32}>
                  <Elephant step={e.moving ? Math.sin(t * 5) : 0} />
                </group>
                <group position={[0.35, 0, 0.3]}>
                  <Figure c={WHITE} step={e.moving ? t * 1.5 : 0} />
                </group>
              </group>
            ) : null;
          })()}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the first train's welcome, and the line on to Ubon
const Railway: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const pk = platformK(t);
  const ek = eastRailK(Y);
  const x0 = STATION[0] + 3;
  const len = (TILE.x1 - x0) * ek;
  return (
    <group>
      {pk > 0.02 &&
        Array.from({length: PLATFORM_N}, (_, i) => {
          const [x, z] = platformAt(i);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.PI} scale={pk}>
              <Figure c={CLOTHES[i % CLOTHES.length]} arm={i % 3 === 0 ? Math.abs(Math.sin(t * 6 + i)) * 1.6 : 0} />
            </group>
          );
        })}
      {ek > 0.02 && (
        <group position={[x0 + len / 2, 0, RAIL_Z]}>
          <Box p={[0, 0.04, 0]} s={[len, 0.08, 0.7]} c="#8c8478" />
          {[-0.17, 0.17].map((z) => (
            <Box key={z} p={[0, 0.11, z]} s={[len, 0.04, 0.04]} c="#5a5a5e" />
          ))}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ สวนสมเด็จพระศรีนครินทร์: the lamduan grove and the festival
const GROVE: [number, number][] = (() => {
  const out: [number, number][] = [];
  let i = 0;
  for (let x = -23; x < -13; x += 0.75)
    for (let z = 14.8; z < 22; z += 0.75) {
      const jx = x + (hash(i) - 0.5) * 0.35;
      const jz = z + (hash(i + 77) - 0.5) * 0.35;
      i++;
      if (!inPoly(PARK, jx, jz)) continue;
      // the lawn before the stage, where the dancers turn, is kept open
      if (Math.hypot(jx - RINGS[1][0], (jz - RINGS[1][1]) * 1.2) < 3.0) continue;
      out.push([jx, jz]);
    }
  return out;
})();
const Grove: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const trunk = React.useRef<THREE.InstancedMesh>(null);
  const crown = React.useRef<THREE.InstancedMesh>(null);
  const bloom = React.useRef<THREE.InstancedMesh>(null);
  const b = bloomK(t, Y);
  React.useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    let n = 0;
    GROVE.forEach(([x, z], i) => {
      const k = groveK(i, Y);
      if (k > 0.02) n = i + 1;
      const s = Math.max(0.02, k) * (0.85 + hash(i + 3) * 0.3);
      m.compose(new THREE.Vector3(x, 0.25 * s, z), q, new THREE.Vector3(s, s, s));
      trunk.current!.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(x, 0.62 * s, z), q, new THREE.Vector3(0.36 * s, 0.32 * s, 0.36 * s));
      crown.current!.setMatrixAt(i, m);
      const bs = Math.max(0.001, b) * s;
      m.compose(new THREE.Vector3(x, 0.66 * s, z), q, new THREE.Vector3(0.38 * bs, 0.3 * bs, 0.38 * bs));
      bloom.current!.setMatrixAt(i, m);
    });
    // trees are grown in the list's order of their year offsets; count only those already past 0.02
    trunk.current!.count = GROVE.length;
    crown.current!.count = GROVE.length;
    bloom.current!.count = b > 0.02 ? GROVE.length : 0;
    for (const r of [trunk, crown, bloom]) {
      r.current!.instanceMatrix.needsUpdate = true;
      r.current!.computeBoundingSphere();
    }
    void n;
  }, [Y, b]);
  return (
    <group visible={groveK(0, Y) > 0.02}>
      <instancedMesh ref={trunk} args={[undefined, undefined, GROVE.length]} castShadow>
        <cylinderGeometry args={[0.04, 0.05, 0.5, 5]} />
        <meshStandardMaterial color="#6e5a44" />
      </instancedMesh>
      <instancedMesh ref={crown} args={[undefined, undefined, GROVE.length]} castShadow>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#2f6a34" flatShading />
      </instancedMesh>
      {/* the lamduan flowers: cream-yellow, a shell over the crowns as they open */}
      <instancedMesh ref={bloom} args={[undefined, undefined, GROVE.length]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#f3e6a8" roughness={0.7} flatShading transparent opacity={0.85} />
      </instancedMesh>
    </group>
  );
};
const Festival: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const lk = lanternK(t, Y);
  const fade = fadeAfter('lamduan', t + 0.6);
  if (Y < 1994) return null;
  return (
    <group>
      {/* the stage */}
      <group position={[STAGE[0], 0, STAGE[1]]}>
        <Box p={[0, 0.1, 0]} s={[2.0, 0.2, 0.9]} c="#8a5a3a" />
        <Box p={[0, 0.6, -0.42]} s={[2.0, 0.8, 0.06]} c="#c8a040" />
        {[-0.9, 0.9].map((x) => (
          <Box key={x} p={[x, 0.55, 0]} s={[0.06, 0.9, 0.06]} c="#e8d8a8" />
        ))}
      </group>
      {fade > 0.02 &&
        RINGS.map((_, g) =>
          Array.from({length: DANCERS}, (_, i) => {
            const p = dancerAt(g, i, t);
            if (!p) return null;
            return (
              <group key={`${g}-${i}`} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={fade}>
                <Figure c={GROUPS[g].c} arm={0.6 + Math.sin(t * 4 + i) * 0.6} step={t * 0.8 + i * 0.25} />
              </group>
            );
          }),
        )}
      {fade > 0.02 &&
        Array.from({length: WATCHERS}, (_, i) => {
          const [x, z] = watcherAt(i);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(RINGS[1][0] - x, RINGS[1][1] - z)} scale={fade}>
              <Figure c={['#f2f2f2', '#3a6ab0', '#e8b030', '#c84a4a', INDIGO][i % 5]} />
            </group>
          );
        })}
      {/* strings of lanterns over the lawn, lit at dusk (meshBasic, not tone-mapped) */}
      {lk > 0.02 &&
        Array.from({length: 24}, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <mesh key={i} position={[RINGS[1][0] + Math.cos(a) * 3.0, 0.75 + Math.sin(a * 3) * 0.06, RINGS[1][1] + Math.sin(a) * 2.2]} scale={0.07 * lk}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshBasicMaterial color={['#ffd27a', '#ff9e5a', '#fff2c0'][i % 3]} toneMapped={false} />
            </mesh>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ วัดล้านขวด at ขุนหาญ (ราว 2527), the callback
const LanKhuat: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const shell = templeShellK(t, Y);
  if (shell < 0.02) return null;
  const k = templeK(t, Y);
  const fade = fadeAfter('bottles', t);
  return (
    <group>
      <group position={[LAN_KHUAT[0], 0, LAN_KHUAT[1]]} scale={[TEMPLE_S, TEMPLE_S * shell, TEMPLE_S]}>
        <BottleTemple k={k} glint={templeGlint(t, Y)} t={t} />
      </group>
      {fade > 0.02 && Y < 1995 && (
        <group>
          <group position={[HEAP[0], 0, HEAP[1]]} scale={fade}>
            {Array.from({length: 36}, (_, i) => {
              const a = hash(i) * Math.PI * 2;
              const r = Math.sqrt(hash(i + 50)) * 0.42;
              return (
                <mesh key={i} position={[Math.cos(a) * r, 0.04 + (0.42 - r) * 0.35 * hash(i + 90), Math.sin(a) * r * 0.7]} rotation={[hash(i + 5) * 3, hash(i + 6) * 3, Math.PI / 2]}>
                  <cylinderGeometry args={[0.035, 0.035, 0.15, 8]} />
                  <meshStandardMaterial color={i % 3 ? GREEN : BROWN} roughness={0.2} metalness={0.3} />
                </mesh>
              );
            })}
          </group>
          {Array.from({length: CARRIERS}, (_, i) => {
            const p = carrierAt(i, t);
            if (!p) return null;
            return (
              <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={fade}>
                <Figure c={p.monk ? SAFFRON : CLOTHES[i % 3]} robe={p.monk} step={t * 1.5 + i * 0.3} load={p.load} />
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

export const SisaketLandmarks: React.FC<LandmarkProps> = ({Y, t}) => (
  <group>
    <Reservoir Y={Y} />
    <CoverTemple t={t} />
    <Prasat t={t} Y={Y} />
    <Founding t={t} Y={Y} />
    <Move t={t} Y={Y} />
    <Halls t={t} Y={Y} />
    <Market t={t} Y={Y} />
    <Railway t={t} Y={Y} />
    <Grove t={t} Y={Y} />
    <Festival t={t} Y={Y} />
    <LanKhuat t={t} Y={Y} />
  </group>
);
