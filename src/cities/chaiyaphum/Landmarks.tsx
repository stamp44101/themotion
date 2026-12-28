import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Elephant, HipRoof, Prang} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Bull, Cart, Walker} from '../nan/figures';
import {
  BEARERS, BUILDERS, FELLED, FEST_CROWD, HEADMAN, PUTA, fellAt, fellK, headK, processionAt, putaK, FEST_ELEPHANTS, HAULERS, HUTS, LAE_MEN, MIGRANTS, PORTERS, SETTLERS, SOLDIERS, TRIBUTE_ELEPHANTS,
  VISITORS, WATCHERS, armyElephantAt, beatK, bloomK, builderAt, callbackK, clamp01, craneK, festCrowdAt, festElephantAt, festK,
  haulerAt, hash, heroPose, hutK, laeManAt, leadElephantAt, memorialK, migrantAt, pillarK, plinthK, porterAt, prangK,
  settlerAt, smooth, soldierAt, statueDrop, tributeAt, visitorAt, watcherAt,
} from './actors';
import {GILT, LaeFigure, MonumentStatue} from './hero';
import {
  COVER_AT, COVER_H, FORD, LAE_STAND, MO_HIN, MONUMENT, NONG_PLA_THAO, PILLAR, PRANG_KU, SHRINE, STATUE_H, TA_DAM, TAMARIND,
  TULIP, TULIP_R,
} from './places';

type P = [number, number];
const WATER = '#4f8fb3';

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
/** a flat water shape from a polygon in world x/z, its top at y */
const shapeOf = (pts: P[]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
const FlatWater: React.FC<{shape: THREE.Shape; top: number; depth: number}> = ({shape, top, depth}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={WATER} roughness={0.5} metalness={0.1} />
  </mesh>
);
const NONG_SHAPE = shapeOf(NONG_PLA_THAO);
const TADAM_SHAPE = shapeOf(TA_DAM);

/** a tree: a trunk and a round crown (the tamarind is broad and dark) */
const Tree: React.FC<{s: number; c?: string}> = ({s, c = '#3f6a32'}) => (
  <group scale={s}>
    <mesh position={[0, 0.5, 0]} castShadow>
      <cylinderGeometry args={[0.1, 0.14, 1.0, 6]} />
      <meshStandardMaterial color="#5a4030" roughness={0.9} />
    </mesh>
    <mesh position={[0, 1.25, 0]} scale={[1.2, 0.8, 1.2]} castShadow>
      <icosahedronGeometry args={[0.75, 1]} />
      <meshStandardMaterial color={c} roughness={0.9} flatShading />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ the cover: the giant Phraya Lae over the forest
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.0) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    <group position={[COVER_AT[0], -(1 - h.k) * COVER_H * 1.05, COVER_AT[1]]} rotation-y={h.turn} scale={COVER_H}>
      <LaeFigure arm={h.arm} sash={h.sash} />
    </group>
  );
};
/** where the sword points at the end of the cover: a ring of light on the forest where Ban Luang will stand */
const CoverMark: React.FC<{t: number}> = ({t}) => {
  const h = heroPose(t);
  const o = h.glow * h.k;
  if (o < 0.02) return null;
  return (
    <mesh position={[COVER_AT[0] - 7.5, 0.3, COVER_AT[1] + 2]} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[2.2, 3.2, 40]} />
      <meshBasicMaterial color="#ffe08a" transparent opacity={0.55 * o} depthWrite={false} />
    </mesh>
  );
};

// ------------------------------------------------------------------ ปรางค์กู่ and its builders
const LATERITE = '#a8664a';
const PrangKu: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = prangK(Y);
  const kb = beatK('khmer', t);
  const busy = kb > -0.1 && kb < 1.1;
  return (
    <group>
      {k > 0.02 && <Prang pos={[PRANG_KU[0], 0, PRANG_KU[1]]} k={k} scale={0.42} color={LATERITE} />}
      {/* the laterite wall round the sanctuary (a gopura gap to the east) */}
      {k > 0.36 &&
        [0, 1, 2, 3].map((s) => {
          const a = (s * Math.PI) / 2;
          return (
            <group key={s} position={[PRANG_KU[0] + Math.cos(a) * 1.25, 0, PRANG_KU[1] + Math.sin(a) * 1.25]} rotation-y={-a}>
              {s === 0 ? (
                [-0.55, 0.55].map((o) => <Box key={o} p={[0, 0.14, o]} s={[0.14, 0.28 * smooth((k - 0.3) / 0.3), 1.0 - 0.45]} c={LATERITE} />)
              ) : (
                <Box p={[0, 0.14, 0]} s={[0.14, 0.28 * smooth((k - 0.3) / 0.3), 2.5]} c={LATERITE} />
              )}
            </group>
          );
        })}
      {busy &&
        Array.from({length: HAULERS}, (_, i) => {
          const p = haulerAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
              <group scale={0.32}>
                <Bull walk={t * 2 + i} moving={!p.arrived} />
              </group>
              <group position={[0, 0, -0.9]} scale={0.32}>
                <Cart step={t * 2 + i} />
              </group>
              <Box p={[0, 0.42, -0.95]} s={[0.36, 0.14, 0.28]} c={LATERITE} />
              <group position={[0.4, 0, 0.2]} scale={0.32}>
                <Walker step={t * 1.5 + i} i={i} still={p.arrived} />
              </group>
            </group>
          );
        })}
      {busy &&
        Array.from({length: BUILDERS}, (_, i) => {
          const [x, z] = builderAt(i, t);
          const lift = Math.max(0, Math.sin(t * 2.2 + i * 1.3));
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(PRANG_KU[0] - x, PRANG_KU[1] - z)} scale={0.32}>
              <Walker step={0} i={i + 3} still />
              <Box p={[0, 1.95 + lift * 0.4, 0.25]} s={[0.5, 0.3, 0.4]} c={LATERITE} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the migration (ราว 2360) and the log bridge
const Migration: React.FC<{t: number}> = ({t}) => {
  const lead = leadElephantAt(t);
  if (!lead) return null;
  return (
    <group>
      <group position={[lead.x, 0, lead.z]} rotation-y={lead.rot} scale={0.36}>
        <Elephant step={Math.sin(t * 4)} howdah />
      </group>
      {Array.from({length: MIGRANTS}, (_, i) => {
        const p = migrantAt(i, t);
        if (!p) return null;
        return p.cart ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot}>
            <group scale={0.3}>
              <Bull walk={t * 2 + i} moving />
            </group>
            <group position={[0, 0, -0.85]} scale={0.3}>
              <Cart step={t * 2 + i} />
            </group>
          </group>
        ) : (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.32}>
            <Walker step={t * 1.6 + i * 0.27} i={i} load={i % 3 === 0} />
          </group>
        );
      })}
    </group>
  );
};
const LogBridge: React.FC<{Y: number}> = ({Y}) => {
  if (Y < 1800 || Y > 1950) return null;
  return (
    <group position={[FORD[0], 0, FORD[1]]} rotation-y={0.25}>
      {[-0.22, 0, 0.22].map((x) => (
        <mesh key={x} position={[x, 0.2, 0]} rotation-x={Math.PI / 2} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 1.6, 6]} />
          <meshStandardMaterial color="#7a5a3a" roughness={0.9} />
        </mesh>
      ))}
      {[-0.65, 0.65].map((z) =>
        [-0.3, 0.3].map((x) => <Box key={`${x}${z}`} p={[x, 0.12, z]} s={[0.08, 0.3, 0.08]} c="#5a4030" />),
      )}
    </group>
  );
};

// ------------------------------------------------------------------ Ban Luang (2365): huts and settlers
const Hut: React.FC<{k: number; j: number}> = ({k, j}) => (
  <group scale={[1, k, 1]}>
    {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.28, 0.18, z * 0.22]} s={[0.05, 0.36, 0.05]} c="#5a4030" />))}
    <Box p={[0, 0.5, 0]} s={[0.66, 0.3, 0.52]} c={j % 2 ? '#a07a4a' : '#8f6a3e'} />
    <HipRoof w={0.86} l={0.7} h={0.52} y={0.65} color={j % 3 ? '#8f7a4c' : '#7d6a40'} overhang={1.12} />
  </group>
);
const BanLuang: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y < 1821.9 || Y > 1905) return null;
  const k = beatK('banluang', t);
  // the village gives way to the town's houses through the grow beat (faded over > 1 s). The fade reaches exactly 0 a year
  // before this group is dropped (frame 1030 = 1904.5): every part is gated on its whole scale, never drawn at scale 0
  // (a zero-height group turns the whole frame black under bloom; check_render, [local] 28 Dec)
  const fade = 1 - smooth((Y - 1878) / 26);
  const hd = headK(t, Y) * fade;
  const pu = putaK(t, Y) * fade;
  return (
    <group>
      {HUTS.map(([x, z], j) => {
        // the huts give way to the town's houses through the grow beat (faded over > 1 s)
        const hk = hutK(j, t, Y) * fade;
        return hk > 0.02 ? (
          <group key={j} position={[x, 0, z]} rotation-y={hash(j) * 0.6}>
            <Hut k={hk} j={j} />
          </group>
        ) : null;
      })}
      {/* the clearing: trees tip over under the woodcutters' axes and fade */}
      {Y < 1822.5 &&
        Array.from({length: FELLED}, (_, j) => {
          const [x, z] = fellAt(j);
          const f = fellK(j, t, Y);
          if (f.fade > 0.98) return null;
          const s = 1 - f.fade;
          const swing = f.tilt < 0.05 ? Math.max(0, Math.sin(t * 7 + j)) : 0;
          return (
            <group key={`f${j}`}>
              <group position={[x, 0, z]} rotation-z={f.tilt * 1.45 * (j % 2 ? 1 : -1)} scale={0.62 * s}>
                <Tree s={1} />
              </group>
              {s > 0.3 && (
                <group position={[x + 0.5, 0, z + 0.35]} rotation-y={-Math.PI / 2} scale={0.32}>
                  <Walker step={0} i={j} still />
                  <group position={[0.35, 1.5, 0.3]} rotation-x={-0.6 - swing * 1.4}>
                    <Box p={[0, 0.5, 0]} s={[0.08, 1.1, 0.08]} c="#6a4a2a" />
                  </group>
                </group>
              )}
            </group>
          );
        })}
      {/* the raisers: two men at each hut lift its beams while it goes up */}
      {Y < 1822.5 &&
        HUTS.map(([x, z], j) => {
          const hk = hutK(j, t, Y);
          if (hk < 0.02 || hk > 0.97) return null;
          const lift = 1.6 + hk * 0.9;
          return (
            <group key={`r${j}`} position={[x, 0, z]} rotation-y={hash(j) * 0.6}>
              {[-1, 1].map((s) => (
                <group key={s} position={[s * 0.62, 0, 0.1]} rotation-y={-s * Math.PI / 2} scale={0.32}>
                  <Walker step={t * 1.2 + j} i={j + s} still />
                  <Box p={[0, lift, 0.25]} s={[0.12, 0.12, 1.6]} c="#7a5a3a" />
                </group>
              ))}
            </group>
          );
        })}
      {/* the headman's house: a bigger raised house with a gable-high roof and a ladder; the village shrine on its post */}
      {hd > 0.02 && (
        <group position={[HEADMAN[0], 0, HEADMAN[1]]} rotation-y={0.2} scale={[1, hd, 1]}>
          {[-1, 0, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.5, 0.25, z * 0.36]} s={[0.07, 0.5, 0.07]} c="#5a4030" />))}
          <Box p={[0, 0.5, 0]} s={[1.2, 0.06, 0.9]} c="#7a5a3a" />
          <Box p={[0, 0.72, 0]} s={[1.0, 0.4, 0.7]} c="#9a7446" />
          <HipRoof w={1.3} l={1.0} h={0.7} y={0.92} color="#6f5a34" overhang={1.12} />
          <group position={[0.2, 0.25, 0.62]} rotation-x={0.5}>
            <Box p={[0, 0, 0]} s={[0.3, 0.6, 0.04]} c="#5a4030" />
          </group>
        </group>
      )}
      {pu > 0.02 && (
        <group position={[PUTA[0], 0, PUTA[1]]} scale={[1, pu, 1]}>
          <Box p={[0, 0.3, 0]} s={[0.08, 0.6, 0.08]} c="#5a4030" />
          <Box p={[0, 0.7, 0]} s={[0.36, 0.24, 0.32]} c="#b48a52" />
          <HipRoof w={0.46} l={0.42} h={0.28} y={0.82} color="#8a3b2a" />
          <Box p={[0, 0.03, 0.3]} s={[0.5, 0.06, 0.2]} c="#e6dfcf" />
        </group>
      )}
      {k > -0.05 &&
        k < 1.08 &&
        Array.from({length: SETTLERS}, (_, i) => {
          const p = settlerAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.32}>
              <Walker step={t * 1.4 + i * 0.3} i={i} load={i % 3 === 0} still={!p.moving} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the pillar and the gold caravan (ราว 2367)
const Chest: React.FC = () => <Box p={[0, 0, 0]} s={[0.5, 0.32, 0.5]} c="#c9952e" />;
const Tribute: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const pk = pillarK(t, Y);
  const k = beatK('tribute', t);
  return (
    <group>
      {Y > 1823 && pk > 0.02 && (
        <group position={[PILLAR[0], 0, PILLAR[1]]} scale={[1, pk, 1]}>
          <Box p={[0, 0.06, 0]} s={[1.0, 0.12, 1.0]} c="#e6dfcf" />
          <mesh position={[0, 0.55, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.11, 0.9, 10]} />
            <meshStandardMaterial color="#f2ede2" roughness={0.8} />
          </mesh>
          <mesh position={[0, 1.08, 0]} castShadow>
            <coneGeometry args={[0.1, 0.22, 10]} />
            <meshStandardMaterial color={GILT} roughness={0.6} metalness={0.2} />
          </mesh>
          {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.42, 0.62, z * 0.42]} s={[0.06, 1.0, 0.06]} c="#9d2a22" />))}
          <HipRoof w={1.1} l={1.1} h={0.42} y={1.12} color="#8a3b2a" />
        </group>
      )}
      {k > -0.05 &&
        k < 1.1 &&
        Array.from({length: TRIBUTE_ELEPHANTS}, (_, i) => {
          const p = tributeAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.36}>
              <Elephant step={p.loading ? 0 : Math.sin(t * 4 + i)} />
              <group position={[0, 2.25, -0.1]}>
                <Chest />
                <mesh position={[0, 0.28, 0]}>
                  <coneGeometry args={[0.45, 0.4, 4]} />
                  <meshStandardMaterial color="#b8322a" roughness={0.8} />
                </mesh>
              </group>
              <group position={[0, 0, 1.9]} scale={0.95}>
                <Walker step={t * 1.5 + i} i={i + 1} still={p.loading} />
              </group>
            </group>
          );
        })}
      {/* the procession's head: a flag, two drummers, five pairs with gold on carrying poles */}
      {k > -0.05 &&
        k < 1.1 &&
        Array.from({length: BEARERS + 2}, (_, slot) => {
          const p = processionAt(slot, t);
          if (!p) return null;
          const step = p.moving ? t * 1.6 + slot * 0.3 : 0;
          if (slot === BEARERS + 1)
            return (
              <group key={`p${slot}`} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.32}>
                <Walker step={step} i={1} still={!p.moving} />
                <Box p={[0.35, 1.9, 0]} s={[0.06, 2.6, 0.06]} c="#5a4030" />
                <Box p={[0.35, 2.9, -0.35]} s={[0.03, 0.6, 0.7]} c="#c23a2a" />
              </group>
            );
          if (slot === BEARERS)
            return (
              <group key={`p${slot}`} position={[p.x, 0, p.z]} rotation-y={p.rot}>
                {[-1, 1].map((s) => (
                  <group key={s} position={[s * 0.22, 0, 0]} scale={0.32}>
                    <Walker step={step + s} i={4 + s} still={!p.moving} />
                    <mesh position={[0, 1.0, 0.35]} rotation-x={Math.PI / 2}>
                      <cylinderGeometry args={[0.28, 0.28, 0.5, 12]} />
                      <meshStandardMaterial color="#8a3b2a" roughness={0.8} />
                    </mesh>
                  </group>
                ))}
              </group>
            );
          return (
            <group key={`p${slot}`} position={[p.x, 0, p.z]} rotation-y={p.rot}>
              {[-0.28, 0.28].map((o) => (
                <group key={o} position={[0, 0, o]} scale={0.32}>
                  <Walker step={step + o} i={slot + 2} still={!p.moving} />
                </group>
              ))}
              <Box p={[0.08, 0.62, 0]} s={[0.04, 0.04, 0.8]} c="#6a4a2a" />
              <Box p={[0.08, 0.44, 0]} s={[0.22, 0.16, 0.2]} c="#d9a63a" />
            </group>
          );
        })}
      {k > -0.05 &&
        k < 0.45 &&
        Array.from({length: PORTERS}, (_, i) => {
          const p = porterAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.32}>
              <Walker step={t * 1.8 + i} i={i + 2} />
              {p.load && <Box p={[0, 1.95, 0.1]} s={[0.55, 0.35, 0.45]} c="#c9952e" />}
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ 2369: Chao Anouvong's army, Phraya Lae's stand, the memorial
const Anouvong: React.FC<{t: number}> = ({t}) => {
  const k = beatK('anouvong', t);
  if (k < -0.1 || k > 1.1) return null;
  const el = armyElephantAt(t);
  return (
    <group>
      {el && (
        <group position={[el.x, 0, el.z]} rotation-y={el.rot} scale={0.42}>
          <Elephant step={el.moving ? Math.sin(t * 4) : 0} howdah color="#6f6a66" />
        </group>
      )}
      {Array.from({length: SOLDIERS}, (_, i) => {
        const p = soldierAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.32}>
            <Walker step={t * 1.6 + i * 0.27} i={i} spear still={!p.moving} />
          </group>
        ) : null;
      })}
      {/* Phraya Lae and his men on the east shore, facing the army */}
      {Array.from({length: LAE_MEN}, (_, i) => {
        const [x, z] = laeManAt(i);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={Math.PI} scale={0.32}>
            <Walker step={0} i={i * 2} still />
          </group>
        );
      })}
      <group position={[LAE_STAND[0] + 0.2, 0, LAE_STAND[1] - 0.4]} rotation-y={Math.PI} scale={0.62}>
        <LaeFigure arm={0.15} />
      </group>
    </group>
  );
};
/** the shrine by the pond: a small spirit house from 2369, the Thai-style sala (rebuilt 2511) in the grow years */
const Shrine: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const mk = memorialK(t, Y);
  if (mk < 0.02) return null;
  const sala = smooth((Y - 1966) / 4);
  return (
    <group>
      <group position={[TAMARIND[0], 0, TAMARIND[1]]}>
        <Tree s={1.15 * mk} c="#36592c" />
      </group>
      <group position={[SHRINE[0], 0, SHRINE[1]]} scale={[1, mk, 1]}>
        {sala < 0.5 ? (
          <group>
            <Box p={[0, 0.3, 0]} s={[0.12, 0.6, 0.12]} c="#e6dfcf" />
            <Box p={[0, 0.72, 0]} s={[0.4, 0.3, 0.36]} c="#c9a46a" />
            <HipRoof w={0.5} l={0.46} h={0.24} y={0.87} color="#9d2a22" />
          </group>
        ) : (
          <group scale={[1, sala, 1]}>
            <Box p={[0, 0.08, 0]} s={[1.5, 0.16, 1.2]} c="#e9e4d8" />
            {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.6, 0.55, z * 0.45]} s={[0.08, 0.8, 0.08]} c="#f1ede4" />))}
            <HipRoof w={1.6} l={1.3} h={0.55} y={0.95} color="#9d2a22" />
            <mesh position={[0, 1.6, 0]}>
              <coneGeometry args={[0.08, 0.3, 6]} />
              <meshStandardMaterial color={GILT} roughness={0.6} />
            </mesh>
            {night > 0.1 && (
              <mesh position={[0, 0.5, 0.5]}>
                <sphereGeometry args={[0.1, 8, 6]} />
                <meshBasicMaterial color="#ffd98a" toneMapped={false} transparent opacity={night} />
              </mesh>
            )}
          </group>
        )}
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ มอหินขาว: five white sandstone pillars on the hill
const MoHinKhao: React.FC<{terrainH: LandmarkProps['terrainH']}> = ({terrainH}) => (
  <group>
    {[0, 1, 2, 3, 4].map((i) => {
      const x = MO_HIN[0] - 2.4 + i * 1.2;
      const z = MO_HIN[1] + Math.sin(i * 1.9) * 0.6;
      const h = 1.6 + hash(i + 7) * 1.0;
      return (
        <group key={i} position={[x, terrainH(x, z) - 0.1, z]}>
          <mesh position={[0, h / 2, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.42, h, 7]} />
            <meshStandardMaterial color="#ece6d6" roughness={0.9} flatShading />
          </mesh>
          {/* the mushroom cap of harder rock */}
          <mesh position={[0, h + 0.12, 0]} scale={[1, 0.45, 1]} castShadow>
            <icosahedronGeometry args={[0.55, 1]} />
            <meshStandardMaterial color="#d9d1bd" roughness={0.9} flatShading />
          </mesh>
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ the siam tulip field of ป่าหินงาม
const FLOWERS = 420;
const TulipField: React.FC<{t: number; Y: number; terrainH: LandmarkProps['terrainH']}> = ({t, Y, terrainH}) => {
  const bk = bloomK(t, Y);
  const pts = useMemo(
    () =>
      Array.from({length: FLOWERS}, (_, i) => {
        const r = Math.sqrt(hash(i)) * TULIP_R;
        const a = hash(i + 991) * Math.PI * 2;
        return {x: TULIP[0] + Math.cos(a) * r * 1.15, z: TULIP[1] + Math.sin(a) * r * 0.85, d: r / TULIP_R, s: 0.7 + hash(i + 33) * 0.6};
      }),
    [],
  );
  const leaves = useMemo(() => new THREE.Object3D(), []);
  const refL = React.useRef<THREE.InstancedMesh>(null);
  const refF = React.useRef<THREE.InstancedMesh>(null);
  React.useLayoutEffect(() => {
    const mL = refL.current;
    const mF = refF.current;
    if (!mL || !mF) return;
    pts.forEach((p, i) => {
      const g = terrainH(p.x, p.z);
      leaves.position.set(p.x, g + 0.1 * p.s, p.z);
      leaves.scale.set(0.12 * p.s, 0.22 * p.s, 0.12 * p.s);
      leaves.rotation.set(0, hash(i) * 6, 0);
      leaves.updateMatrix();
      mL.setMatrixAt(i, leaves.matrix);
      // each bloom opens as the bloom front passes it (from the middle out)
      const o = clamp01((bk * 1.25 - p.d) / 0.25);
      leaves.position.set(p.x, g + 0.28 * p.s, p.z);
      // a closed bloom is parked under the ground at a real size, never drawn at a near-zero scale
      if (o < 0.02) leaves.position.set(p.x, -50, p.z);
      const fs = 0.11 * p.s * Math.max(0.2, o);
      leaves.scale.set(fs, fs * 1.4, fs);
      leaves.updateMatrix();
      mF.setMatrixAt(i, leaves.matrix);
    });
    mL.instanceMatrix.needsUpdate = true;
    mF.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      <mesh position={[TULIP[0], terrainH(TULIP[0], TULIP[1]) + 0.03, TULIP[1]]} rotation-x={-Math.PI / 2} scale={[TULIP_R * 1.25, TULIP_R * 0.95, 1]} receiveShadow>
        <circleGeometry args={[1, 40]} />
        <meshStandardMaterial color="#6f8f44" roughness={1} />
      </mesh>
      {/* frustumCulled off: three.js keeps an InstancedMesh's bounding sphere from its first draw, when every bud waits
          underground, and then culls the whole field ([local], 28 Dec) */}
      <instancedMesh ref={refL} args={[undefined, undefined, FLOWERS]} castShadow frustumCulled={false}>
        <coneGeometry args={[1, 1, 5]} />
        <meshStandardMaterial color="#4f7a34" roughness={0.9} flatShading />
      </instancedMesh>
      <instancedMesh ref={refF} args={[undefined, undefined, FLOWERS]} frustumCulled={false}>
        <coneGeometry args={[1, 1, 6]} />
        <meshStandardMaterial color="#e36aa6" roughness={0.7} emissive="#c2407e" emissiveIntensity={0.15} />
      </instancedMesh>
      {/* the rock garden of ป่าหินงาม: weathered sandstone stacks at the field's back edge */}
      {Array.from({length: 7}, (_, i) => {
        const a = -2.4 + i * 0.5;
        const x = TULIP[0] + Math.cos(a) * (TULIP_R + 1.2) * 1.15;
        const z = TULIP[1] + Math.sin(a) * (TULIP_R + 1.2) * 0.9;
        const h = 0.9 + hash(i + 50) * 0.9;
        return (
          <group key={i} position={[x, terrainH(x, z) - 0.05, z]}>
            <mesh position={[0, h / 2, 0]} castShadow>
              <cylinderGeometry args={[0.28, 0.38, h, 6]} />
              <meshStandardMaterial color="#b99a74" roughness={0.95} flatShading />
            </mesh>
            <mesh position={[0, h + 0.1, 0]} scale={[1, 0.5, 1]} castShadow>
              <icosahedronGeometry args={[0.5, 0]} />
              <meshStandardMaterial color="#a8876a" roughness={0.95} flatShading />
            </mesh>
          </group>
        );
      })}
      {beatK('tulip', t) > -0.05 &&
        beatK('tulip', t) < 1.1 &&
        Array.from({length: VISITORS}, (_, i) => {
          const p = visitorAt(i, t);
          return p ? (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.32}>
              <Walker step={t * 1.4 + i * 0.3} i={i} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the monument: the crane sets the statue; the festival
/** the crane that lowers the statue: it stands off the roads, behind the statue from the camera (between the west road and Tatton road, north-west of the plinth), and swings
 *  its hook over the plinth; the hook line runs from the boom tip down to the statue's head */
const CRANE_AT: P = [-1.6, -3.6];
const Crane: React.FC<{k: number; drop: number}> = ({k, drop}) => {
  const dx = MONUMENT[0] - CRANE_AT[0];
  const dz = MONUMENT[1] - CRANE_AT[1];
  const reach = Math.hypot(dx, dz);
  const PH = STATUE_H * 0.55;
  const top = 0.3 + PH + Math.max(0, drop) * 2 + STATUE_H * 0.98;
  // the boom luffs with the load: its tip rides just above the statue's head, under the caption band
  const tipY = top + 0.6;
  const L = Math.hypot(reach, tipY - 0.5);
  const phi = Math.atan2(reach, tipY - 0.5);
  return (
    <group position={[CRANE_AT[0], 0, CRANE_AT[1]]} rotation-y={Math.atan2(-dz, dx)} scale={[1, k, 1]}>
      <Box p={[0, 0.25, 0]} s={[1.0, 0.5, 1.4]} c="#d39a2a" />
      <group position={[0, 0.5, 0]} rotation-z={-phi}>
        <Box p={[0, L / 2, 0]} s={[0.16, L, 0.16]} c="#e0a52a" />
      </group>
      {tipY - top > 0.05 && <Box p={[reach, (tipY + top) / 2, 0]} s={[0.03, tipY - top, 0.03]} c="#2b2b2b" />}
    </group>
  );
};
const Monument: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const pk = plinthK(Y);
  if (pk < 0.02) return null;
  const drop = statueDrop(t, Y);
  const ck = craneK(t, Y);
  const mb = beatK('monument', t);
  return (
    <group>
      {/* the roundabout: a lawn ring and a kerb */}
      <mesh position={[MONUMENT[0], 0.04, MONUMENT[1]]} rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[1.42, 32]} />
        <meshStandardMaterial color="#6f9a4a" roughness={1} />
      </mesh>
      <group position={[MONUMENT[0], 0, MONUMENT[1]]} rotation-y={0.3}>
        <MonumentStatue H={STATUE_H} drop={drop} plinth={pk} glow={night * 0.9} />
      </group>
      {ck > 0.02 && <Crane k={ck} drop={drop} />}
      {mb > -0.1 &&
        mb < 1.1 &&
        Array.from({length: WATCHERS}, (_, i) => {
          const [x, z] = watcherAt(i);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(MONUMENT[0] - x, MONUMENT[1] - z)} scale={0.32}>
              <Walker step={0} i={i} still />
            </group>
          );
        })}
    </group>
  );
};
const Festival: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const k = festK(t);
  if (k < 0.02 || Y < 1990) return null;
  return (
    <group>
      {Array.from({length: FEST_ELEPHANTS}, (_, i) => {
        const p = festElephantAt(i, t);
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4 * k}>
            <Elephant step={Math.sin(t * 3.4 + i)} howdah color={i % 2 ? '#7d7a76' : '#857f78'} />
          </group>
        );
      })}
      {Array.from({length: FEST_CROWD}, (_, i) => {
        const [x, z] = festCrowdAt(i, t);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(MONUMENT[0] - x, MONUMENT[1] - z)} scale={0.32 * k}>
            <Walker step={0} i={i} still />
          </group>
        );
      })}
      {/* the baisri trays at the foot of the plinth */}
      {[-1, 0, 1].map((s) => (
        <group key={s} position={[MONUMENT[0] + s * 0.55, 0.3, MONUMENT[1] + 1.05]} scale={k}>
          <mesh position={[0, 0.18, 0]}>
            <coneGeometry args={[0.18, 0.5, 8]} />
            <meshStandardMaterial color="#e7d38a" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <sphereGeometry args={[0.07, 8, 6]} />
            <meshStandardMaterial color="#f4f0e4" roughness={0.7} />
          </mesh>
        </group>
      ))}
      {/* strings of lights round the square, lit at night */}
      {Array.from({length: 36}, (_, i) => {
        const a = (i / 36) * Math.PI * 2;
        const r = 5.9;
        return (
          <mesh key={i} position={[MONUMENT[0] + Math.cos(a) * r, 1.0, MONUMENT[1] + Math.sin(a) * r]}>
            <sphereGeometry args={[0.05, 6, 5]} />
            <meshBasicMaterial color={i % 3 ? '#ffd98a' : '#ff9a6a'} toneMapped={false} transparent opacity={k * (0.25 + 0.75 * night)} />
          </mesh>
        );
      })}
    </group>
  );
};
void callbackK;

/** the lanterns of the last seconds, drawn here instead of the engine's (whose 3.4-unit glow sprites fill a close lens with
 *  out-of-focus blobs): small sharp lights rising from the square, all beside and behind the statue, never in front of the
 *  lens (the end camera looks from the south-south-east) */
const LANTERN_N = 140;
const LANTERNS = Array.from({length: LANTERN_N}, (_, i) => {
  const a = -Math.PI * 0.95 + hash(i + 401) * Math.PI * 1.1; // from the west round the north to the east
  const r = 2.2 + hash(i + 77) * 9;
  return {x: MONUMENT[0] + Math.cos(a) * r, z: MONUMENT[1] + Math.sin(a) * r * 0.9, t0: 54.9 + hash(i + 9) * 4.6, v: 0.5 + hash(i + 3) * 0.6, w: hash(i) * 6};
});
const Lanterns: React.FC<{t: number}> = ({t}) => {
  const ref = React.useRef<THREE.InstancedMesh>(null);
  const o = useMemo(() => new THREE.Object3D(), []);
  React.useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    LANTERNS.forEach((l, i) => {
      const age = t - l.t0;
      // a lantern not yet lit is parked under the ground at a real size (never a near-zero scale)
      o.scale.setScalar(age < 0 ? 0.3 : Math.max(0.3, Math.min(1, age / 0.6)));
      o.position.set(l.x + Math.sin(age * 1.3 + l.w) * 0.25, age < 0 ? -50 : 0.8 + age * l.v, l.z - Math.max(0, age) * 0.15);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });
  if (t < 54.8) return null;
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, LANTERN_N]} frustumCulled={false}>
      <sphereGeometry args={[0.07, 8, 6]} />
      <meshBasicMaterial color="#ffc870" toneMapped={false} />
    </instancedMesh>
  );
};

export const ChaiyaphumLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <FlatWater shape={NONG_SHAPE} top={0.1} depth={1.4} />
    <FlatWater shape={TADAM_SHAPE} top={0.1} depth={1.4} />
    <Hero t={t} />
    <CoverMark t={t} />
    <PrangKu t={t} Y={Y} />
    {t > 7.0 && t < 14.6 && <Migration t={t} />}
    <LogBridge Y={Y} />
    <BanLuang t={t} Y={Y} />
    <Tribute t={t} Y={Y} />
    {t > 23.6 && t < 31.2 && <Anouvong t={t} />}
    <Shrine t={t} Y={Y} night={night} />
    <MoHinKhao terrainH={terrainH} />
    <TulipField t={t} Y={Y} terrainH={terrainH} />
    <Monument t={t} Y={Y} night={night} />
    <Festival t={t} Y={Y} night={night} />
    <Lanterns t={t} />
  </group>
);
