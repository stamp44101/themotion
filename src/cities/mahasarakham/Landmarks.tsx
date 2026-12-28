import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {Cart, Walker} from '../nan/figures';
import {Dust} from '../suphanburi/warElephant';
import {
  BUILDERS, CANDLERS, COVER_AT, COVER_S, DIGGERS, FIND, FOLK, LAWN, MONKS, MSU_BLOCKS, NADUN, PILLAR, RAJ_BLOCKS, SETTLERS, STUDENTS,
  STUPA, THAT_S, TOWN_HOUSES, TRAINEES, WAT_MAHACHAI, beatK, candlerAt, circlerAt, diggerAt, findK, flagK, heroPose, houseGone,
  houseK, msuK, pillarK, rajK, relicCasketAt, ruinK, settlerAt, settlerFade, simK, smooth, studentAt, stupaK, thatK, traineeAt,
  wianK,
} from './actors';
import {Block, BrickStupa, Monk, PhraThat, PillarShrine, Reliquary, Sim, StiltHouse, Student} from './figures';
import {CHAMPA, CHAMPA_RX, CHAMPA_RZ, KLC, KUT, MOAT_W} from './places';
import {POND, TREES, VILLAGES, treeK} from './dress';

type P = [number, number];
const WATER = '#4f8fb3';
const FIG = 0.4;

/** a flat water shape from a polygon in world x/z, its top at y (the rivers' surface is ~0.1) */
const shapeOf = (pts: P[]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
// matte (roughness >= 0.5): no water glint into the bloom
const FlatWater: React.FC<{shape: THREE.Shape; top: number; depth: number; color?: string}> = ({shape, top, depth, color = WATER}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={color} roughness={0.55} metalness={0.1} />
  </mesh>
);
const KLC_SHAPE = shapeOf(KLC);
/** Champa Si's oval moat: a flat ring of water between two ellipses, with a low earthen bank outside it */
const ellipse = (rx: number, rz: number, n = 48): P[] =>
  Array.from({length: n}, (_, i) => [CHAMPA[0] + Math.cos((i / n) * Math.PI * 2) * rx, CHAMPA[1] + Math.sin((i / n) * Math.PI * 2) * rz]);
const ringOf = (rx: number, rz: number, w: number) => {
  const sh = shapeOf(ellipse(rx + w / 2, rz + w / 2));
  const hole = new THREE.Path();
  ellipse(rx - w / 2, rz - w / 2).forEach(([x, z], i) => (i === 0 ? hole.moveTo(x, -z) : hole.lineTo(x, -z)));
  hole.closePath();
  sh.holes.push(hole);
  return sh;
};
const MOAT_SHAPE = ringOf(CHAMPA_RX, CHAMPA_RZ, MOAT_W);
const BANK_SHAPE = ringOf(CHAMPA_RX + MOAT_W * 0.9, CHAMPA_RZ + MOAT_W * 0.9, MOAT_W * 0.9);
const KUT_SHAPE = shapeOf(KUT);
const POND_SHAPE = shapeOf(POND);

// ------------------------------------------------------------------ the ground dressing (dress.ts): trees, bushes, villages
const TREE_COLORS = ['#3f7d3a', '#4f8f3f', '#2f6a36'];
const Grove: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const trunk = useRef<THREE.InstancedMesh>(null);
  const crown = useRef<THREE.InstancedMesh>(null);
  const crown2 = useRef<THREE.InstancedMesh>(null);
  const o = useMemo(() => new THREE.Object3D(), []);
  useLayoutEffect(() => {
    const col = new THREE.Color();
    TREES.forEach((tr, i) => {
      col.set(tr.bush ? '#5a8a3c' : TREE_COLORS[Math.floor(tr.tint * 3)]);
      crown.current?.setColorAt(i, col);
      col.offsetHSL(0.01, 0, 0.06);
      crown2.current?.setColorAt(i, col);
    });
    if (crown.current?.instanceColor) crown.current.instanceColor.needsUpdate = true;
    if (crown2.current?.instanceColor) crown2.current.instanceColor.needsUpdate = true;
  }, []);
  useLayoutEffect(() => {
    TREES.forEach((tr, i) => {
      const k = treeK(tr, t, Y) * tr.s;
      const on = k > 0.02;
      const set = (m: THREE.InstancedMesh | null, y: number, sc: [number, number, number], rx: number, ry: number, dx = 0, dz = 0) => {
        if (!m) return;
        o.position.set(tr.x + dx, y, tr.z + dz);
        o.rotation.set(rx, ry, 0);
        o.scale.set(...(on ? sc : ([0, 0, 0] as [number, number, number])));
        o.updateMatrix();
        m.setMatrixAt(i, o.matrix);
      };
      if (tr.bush) {
        set(trunk.current, 0, [0, 0, 0], 0, 0);
        set(crown.current, 0.35 * k, [k * 1.1, k * 0.6, k * 1.1], tr.tint * 3, tr.tint * 7);
        set(crown2.current, 0, [0, 0, 0], 0, 0);
      } else {
        set(trunk.current, 0.35 * k, [k, k, k], 0, 0);
        set(crown.current, 1.15 * k, [k, k * 1.1, k], tr.tint * 3, tr.tint * 7);
        const k2 = tr.tint > 0.45 ? k * 0.62 : 0;
        set(crown2.current, 1.75 * k, [k2, k2, k2], tr.tint * 5, tr.tint * 2, 0.25 * k, -0.15 * k);
      }
    });
    for (const m of [trunk.current, crown.current, crown2.current]) if (m) m.instanceMatrix.needsUpdate = true;
  }, [t, Y, o]);
  return (
    <group>
      <instancedMesh ref={trunk} args={[undefined, undefined, TREES.length]} castShadow frustumCulled={false}>
        <cylinderGeometry args={[0.09, 0.13, 0.7, 5]} />
        <meshStandardMaterial color="#6b4a32" flatShading roughness={1} />
      </instancedMesh>
      <instancedMesh ref={crown} args={[undefined, undefined, TREES.length]} castShadow receiveShadow frustumCulled={false}>
        <icosahedronGeometry args={[0.75, 0]} />
        <meshStandardMaterial flatShading roughness={0.95} />
      </instancedMesh>
      <instancedMesh ref={crown2} args={[undefined, undefined, TREES.length]} castShadow frustumCulled={false}>
        <icosahedronGeometry args={[0.75, 0]} />
        <meshStandardMaterial flatShading roughness={0.95} />
      </instancedMesh>
    </group>
  );
};
/** the villages on the plain and round Na Dun: stilt houses going up over 20 years from 1870 (~1.3 s of the name beat) */
const Villages: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {VILLAGES.map((h, j) => {
      const k = smooth((Y - h.from - (j % 5) * 3) / 20) * smooth((t - 3.0) / 1.1);
      if (k < 0.02) return null;
      return (
        <group key={j} position={[h.x, 0, h.z]} rotation-y={h.rot}>
          <StiltHouse k={k} i={h.i} />
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ the cover: the giant bronze reliquary
const HERO_H = 2.94 * COVER_S;
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.2) return null;
  const h = heroPose(t);
  if (h.v < 0.02) return null;
  return (
    <group>
      <group position={[h.x, -(1 - h.rise) * HERO_H - (1 - h.v) * HERO_H * 0.2, h.z]} rotation-y={h.rot} scale={COVER_S * (0.06 + 0.94 * h.v)}>
        <Reliquary glow={h.glow} />
      </group>
      {/* earth thrown up round the base as it rises, and again as it sinks */}
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const u = t < 1.6 ? (t * 0.9 + i * 0.07) % 1 : (t - 2.6 - i * 0.05) / 1.2;
        return (
          <group key={i} position={[h.x + Math.cos(a) * COVER_S * 0.85, 0, h.z + Math.sin(a) * COVER_S * 0.85]}>
            <Dust u={u} r={0.16 * COVER_S} />
          </group>
        );
      })}
      {/* the red-earth field it stands in */}
      <mesh position={[COVER_AT[0], 0.03, COVER_AT[1]]} rotation-x={-Math.PI / 2} scale={COVER_S * 1.05} receiveShadow>
        <circleGeometry args={[1, 40]} />
        <meshStandardMaterial color="#a8774a" roughness={1} transparent opacity={1 - smooth((t - 3.0) / 1.1)} depthWrite={false} />
      </mesh>
    </group>
  );
};

// ------------------------------------------------------------------ Champa Si: the brick stupa, the circlers, the casket
const Champa: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = stupaK(t, Y);
  // after the find (2522) the mound is opened: drawn lower
  const dug = Y > 1979.3 ? 0.2 : 0;
  return (
    <group position={[STUPA[0], 0, STUPA[1]]} scale={1.6}>
      <BrickStupa k={k * (1 - dug)} ruin={ruinK(t)} />
    </group>
  );
};
const Relic: React.FC<{t: number}> = ({t}) => {
  const k = beatK('relic', t);
  if (k < -0.1 || k > 1.12) return null;
  const fade = smooth((k + 0.1) / 0.1) * (1 - smooth((k - 1.0) / 0.12));
  const c = relicCasketAt(t);
  return (
    <group>
      {Array.from({length: MONKS + FOLK}, (_, i) => {
        const p = circlerAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={FIG * fade}>
            {p.monk ? <Monk step={t * 1.1 + i * 0.3} i={i} still={!p.moving} /> : <Walker step={t * 1.1 + i * 0.3} i={i} still={!p.moving} />}
          </group>
        );
      })}
      {c && (
        <group position={[c.x, c.y, c.z]} scale={0.22 * fade}>
          <Reliquary glow={c.glow} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ found: the families and carts from Roi Et
const Settlers: React.FC<{t: number}> = ({t}) => {
  const f = settlerFade(t);
  if (f < 0.02) return null;
  return (
    <group>
      {Array.from({length: SETTLERS}, (_, i) => {
        const p = settlerAt(i, t);
        if (!p) return null;
        const step = t * 1.2 + i * 0.37;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={FIG * f}>
            {p.cart ? <Cart step={p.moving ? step : 0} /> : <Walker step={step} i={i} load={i % 3 === 0} still={!p.moving} />}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the town: stilt houses, the pillar, the sim
const Town: React.FC<{t: number; Y: number}> = ({t, Y}) => (
  <group>
    {TOWN_HOUSES.map((h, j) => {
      const k = houseK(j, t, Y) * (1 - houseGone(j, Y));
      if (k < 0.02) return null;
      return (
        <group key={j} position={[h.x, 0, h.z]} rotation-y={(h.i % 4) * 0.12}>
          <StiltHouse k={k} i={h.i} />
        </group>
      );
    })}
    <group position={[PILLAR[0], 0, PILLAR[1]]}>
      <PillarShrine k={pillarK(t, Y)} />
    </group>
    <group position={[WAT_MAHACHAI[0], 0, WAT_MAHACHAI[1]]} rotation-y={0.6}>
      <Sim k={simK(Y)} />
    </group>
  </group>
);

// ------------------------------------------------------------------ teach + grow: the two campuses
const Campuses: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => (
  <group>
    {/* a block grows whole from its footing (grown by its height alone, its roof lay flat at full width: CLAUDE.md) */}
    {RAJ_BLOCKS.map(([x, z, w, l, f], j) => {
      const k = rajK(j, t, Y);
      return (
        <group key={`r${j}`} position={[x, 0, z]} scale={k}>
          <Block k={k > 0.02 ? 1 : 0} w={w} l={l} floors={f} night={night} />
        </group>
      );
    })}
    {MSU_BLOCKS.map(([x, z, w, l, f], j) => {
      const k = msuK(j, Y);
      return (
        <group key={`m${j}`} position={[x, 0, z]} scale={k}>
          <Block k={k > 0.02 ? 1 : 0} w={w} l={l} floors={f} roof="#b4502a" night={night} />
        </group>
      );
    })}
  </group>
);
const Trainees: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: TRAINEES}, (_, i) => {
      const p = traineeAt(i, t);
      if (!p || p.fade < 0.02) return null;
      return (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={FIG * p.fade}>
          <Student step={t * 1.3 + i * 0.29} i={i} still={!p.moving} />
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ nadun (2522): the dig and the casket coming up
const Find: React.FC<{t: number}> = ({t}) => {
  const k = beatK('nadun', t);
  if (k < -0.16 || k > 1.2) return null;
  const f = findK(t);
  const s = 0.3 * (1 - f.gone);
  return (
    <group>
      {Array.from({length: DIGGERS}, (_, i) => {
        const p = diggerAt(i, t);
        if (!p || p.fade < 0.02) return null;
        const swing = p.digging ? Math.sin(t * 7 + i) * 0.6 : 0;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={FIG * p.fade}>
            <Walker step={t * 1.2 + i * 0.4} i={i + 3} still={p.digging || k > 0.5} />
            {/* the hoe */}
            <group position={[0, 1.2, 0.25]} rotation-x={0.6 + swing}>
              <mesh position={[0, 0, 0.45]} rotation-x={Math.PI / 2}>
                <cylinderGeometry args={[0.03, 0.03, 0.9, 5]} />
                <meshStandardMaterial color="#8a6a3a" roughness={0.9} />
              </mesh>
            </group>
          </group>
        );
      })}
      {/* the dug pit, then the casket rising out of it */}
      <mesh position={[FIND[0], 0.04, FIND[1]]} rotation-x={-Math.PI / 2} scale={0.6 * smooth((k - 0.15) / 0.25)}>
        <circleGeometry args={[1, 24]} />
        <meshStandardMaterial color="#6e4a2c" roughness={1} />
      </mesh>
      {s > 0.02 && f.up > 0.02 && (
        <group position={[FIND[0], -0.9 * (1 - f.up) + 0.05, FIND[1]]} scale={s}>
          <Reliquary glow={f.glow} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ that (ราว 2528-2530): Phra That Na Dun rises
/** the builders' stacks round the terrace, relative to the Phra That (outside the candle path, inside the park) */
const STACKS: P[] = [[3.9, 1.6], [-3.6, 2.4], [1.4, 4.0], [-2.0, -3.8]];
const That: React.FC<{t: number; Y: number; night: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, night, terrainH}) => {
  const k = thatK(Y);
  const b = beatK('that', t);
  const crew = b > -0.1 && b < 1.12 ? smooth((b + 0.1) / 0.1) * (1 - smooth((b - 1.0) / 0.12)) : 0;
  return (
    <group position={[NADUN[0], terrainH(NADUN[0], NADUN[1]), NADUN[1]]}>
      <group scale={THAT_S}>
        <PhraThat k={k} night={night} />
      </group>
      {/* the bamboo scaffold rises with it and comes down when it is done */}
      {k > 0.02 && k < 0.98 &&
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z], i) => (
          <mesh key={i} position={[x * 0.9 * THAT_S, k * 2.4 * THAT_S, z * 0.9 * THAT_S]} scale={[1, k, 1]}>
            <cylinderGeometry args={[0.04, 0.04, 4.8 * THAT_S, 5]} />
            <meshStandardMaterial color="#b8a06a" roughness={0.9} />
          </mesh>
        ))}
      {crew > 0.02 &&
        Array.from({length: BUILDERS}, (_, i) => {
          // half walk round the terrace; the rest carry bricks and lime from the stacks to the scaffold and back
          if (i % 2 === 0) {
            const a = (i / BUILDERS) * Math.PI * 2 + t * 0.2;
            const r = 2.6 * THAT_S;
            return (
              <group key={i} position={[Math.cos(a) * r, 0, Math.sin(a) * r]} rotation-y={-a} scale={FIG * crew}>
                <Walker step={t * 1.2 + i} i={i + 5} load={i % 4 === 0} />
              </group>
            );
          }
          const [px, pz] = STACKS[(i >> 1) % STACKS.length];
          const u = 0.5 - 0.5 * Math.cos(t * 0.9 + i * 1.3);
          const back = Math.sin(t * 0.9 + i * 1.3) < 0;
          const ex = px * 0.42;
          const ez = pz * 0.42;
          const x = px + (ex - px) * u;
          const z = pz + (ez - pz) * u;
          const rot = Math.atan2(ex - px, ez - pz) + (back ? Math.PI : 0);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={rot} scale={FIG * crew}>
              <Walker step={t * 1.2 + i} i={i + 5} load={!back} />
            </group>
          );
        })}
      {/* the brick and lime stacks the carriers fetch from, cleared with the scaffold */}
      {crew > 0.02 &&
        STACKS.map(([x, z], i) => (
          <group key={`s${i}`} position={[x, 0, z]} scale={crew}>
            <mesh position={[0, 0.16, 0]} castShadow>
              <boxGeometry args={[0.7, 0.32, 0.5]} />
              <meshStandardMaterial color={i % 2 ? '#b0603e' : '#d8d2c2'} roughness={0.95} />
            </mesh>
            <mesh position={[0.5, 0.11, 0.2]} castShadow>
              <boxGeometry args={[0.4, 0.22, 0.4]} />
              <meshStandardMaterial color="#a4583a" roughness={0.95} />
            </mesh>
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ univ (9 ธ.ค. 2537): the lawn, the students, the flags
const Univ: React.FC<{t: number}> = ({t}) => {
  const k = beatK('univ', t);
  if (k < -0.12 || k > 1.2) return null;
  const fk = flagK(t);
  return (
    <group>
      {Array.from({length: STUDENTS}, (_, i) => {
        const p = studentAt(i, t);
        if (!p || p.fade < 0.02) return null;
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={FIG * p.fade}>
            <Student step={t * 1.3 + i * 0.31} i={i} still={!p.moving} />
          </group>
        );
      })}
      {/* three flag poles at the head of the lawn: the flags go up */}
      {[-1, 0, 1].map((s, i) => (
        <group key={i} position={[LAWN[0] + s * 0.9, 0, LAWN[1] - 1.5]}>
          <mesh position={[0, 1.1, 0]}>
            <cylinderGeometry args={[0.03, 0.035, 2.2, 6]} />
            <meshStandardMaterial color="#d8d8d8" roughness={0.6} />
          </mesh>
          <mesh position={[0.28, 0.35 + fk * 1.7, 0]} rotation-y={Math.sin(t * 3 + i) * 0.2}>
            <boxGeometry args={[0.55, 0.34, 0.02]} />
            <meshStandardMaterial color={i === 1 ? '#7a2a6a' : i === 0 ? '#c23a32' : '#d9a73c'} roughness={0.8} side={2} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ wian: the candles round the Phra That
const Wian: React.FC<{t: number; night: number}> = ({t, night}) => {
  const k = wianK(t);
  if (k < 0.02) return null;
  const glow = Math.max(0.35, night);
  return (
    <group>
      {Array.from({length: CANDLERS}, (_, i) => {
        const p = candlerAt(i, t);
        const flick = 0.85 + 0.15 * Math.sin(t * 11 + i * 1.7);
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={FIG * k}>
            {i % 4 === 0 ? <Monk step={t * 0.8 + i * 0.3} i={i} /> : <Walker step={t * 0.8 + i * 0.3} i={i} />}
            <mesh position={[0.25, 1.2, 0.3]}>
              <cylinderGeometry args={[0.03, 0.03, 0.3, 5]} />
              <meshStandardMaterial color="#f4ecd6" roughness={0.8} />
            </mesh>
            <mesh position={[0.25, 1.42, 0.3]} scale={0.09 * flick}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshBasicMaterial color="#ffd36a" toneMapped={false} transparent opacity={glow} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const MahasarakhamLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <FlatWater shape={KLC_SHAPE} top={0.1} depth={1.2} />
    <FlatWater shape={KUT_SHAPE} top={0.1} depth={1.0} color="#5b93a6" />
    {/* the pond comes up through the ground as the cover's field fades (it would sit on the red earth under the reliquary) */}
    {t > 2.9 && <FlatWater shape={POND_SHAPE} top={-0.7 + 0.8 * smooth((t - 3.0) / 1.1)} depth={0.6} color="#5b93a6" />}
    <Grove t={t} Y={Y} />
    <Villages t={t} Y={Y} />
    <FlatWater shape={MOAT_SHAPE} top={0.07} depth={0.3} color="#55899a" />
    <FlatWater shape={BANK_SHAPE} top={0.14} depth={0.3} color="#8f8a5a" />
    <Hero t={t} />
    <Champa t={t} Y={Y} />
    {t > 2.6 && t < 9.6 && <Relic t={t} />}
    {t > 8.0 && t < 16.0 && <Settlers t={t} />}
    <Town t={t} Y={Y} />
    <Campuses t={t} Y={Y} night={night} />
    {t > 19.6 && t < 26.6 && <Trainees t={t} />}
    {t > 33.0 && t < 40.0 && <Find t={t} />}
    <That t={t} Y={Y} night={night} terrainH={terrainH} />
    {t > 42.4 && t < 49.6 && <Univ t={t} />}
    <Wian t={t} night={night} />
  </group>
);
