import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Elephant, HipRoof, SMALL_CHEDI, Viharn, lathe, prism} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Walker} from '../nan/figures';
import {
  ARRIVE_BOATS, BR_CARS, BUILDERS, CALL_S, CHAI_HUTS, COVER_S, CROWD, LAMPAM_HUTS, MOVERS, SETTLERS, STAGE_DANCERS, TRADERS,
  arriveBoatAt, beatK, builderAt, callPose, callRise, canalBoatAt, carAt, chaiGone, chaiHut, chaiHutK, chediK, crowdAt, deckK,
  fortK, heroPose, lampamHut, lampamHutK, moverAt, newPalaceK, oldPalaceK, settlerAt, smooth, stageDancerPose, stageK, traderAt,
  warAt, watWangK, burmaMan, siamMan, SIAM_N, STOCKADE_Z, WAR_COLS, WAR_COL_N,
} from './actors';
import {NoraDancer} from './nora';
import {
  BAY, BRIDGE, CALLBACK_AT, CALL_H, COVER_AT, COVER_H, HOLE_Y, OK_THALU, OK_THALU_L, OK_THALU_ROT, OK_THALU_SY, OK_THALU_TOP, OK_THALU_W, STAGE, STAR_FORT,
  THALE_NOI, THALE_NOI_C, THA_SAMET, THA_SAMET_KHLONG, WANG, WAT_WANG,
} from './places';

type P = [number, number];
const WATER = '#4f8fb3';
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
const shapeOf = (pts: P[]) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => (i === 0 ? sh.moveTo(x, -z) : sh.lineTo(x, -z)));
  sh.closePath();
  return sh;
};
/** a strip of water along a polyline, half-width w */
const stripOf = (pts: P[], w: number): P[] => {
  const side = (s: number) =>
    pts.map(([x, z], i) => {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const n = Math.hypot(dx, dz);
      return [x + (s * dz * w) / n, z - (s * dx * w) / n] as P;
    });
  return [...side(1), ...side(-1).reverse()];
};
const FlatWater: React.FC<{shape: THREE.Shape; top: number; depth: number; color?: string}> = ({shape, top, depth, color = WATER}) => (
  <mesh position={[0, top - depth, 0]} rotation-x={-Math.PI / 2} receiveShadow>
    <extrudeGeometry args={[shape, {depth, bevelEnabled: false}]} />
    <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
  </mesh>
);
const NOI_SHAPE = shapeOf(THALE_NOI);
const BAY_SHAPE = shapeOf(BAY);
const KHLONG_SHAPE = shapeOf(stripOf(THA_SAMET_KHLONG, 0.42));
const inPoly = (x: number, z: number, poly: P[]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};
/** the red lotus of Thale Noi (บัวแดง) and their pads, scattered where the water is */
const LOTUS: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  for (let i = 0; out.length < 90 && i < 600; i++) {
    const x = 22 + hash(i) * 14;
    const z = -60 + hash(i + 77) * 12;
    if (inPoly(x, z, THALE_NOI) && inPoly(x + 0.6, z, THALE_NOI) && inPoly(x - 0.6, z, THALE_NOI) && inPoly(x, z + 0.6, THALE_NOI) && inPoly(x, z - 0.6, THALE_NOI))
      out.push([x, z, hash(i + 5)]);
  }
  return out;
})();

/** a small boat facing +z: a hull, an awning, rowers; `sail` hangs a lake trader's sail */
const Boat: React.FC<{len: number; c: string; rowers?: number; t: number; roof?: boolean; sail?: string}> = ({len, c, rowers = 0, t, roof, sail}) => (
  <group>
    <mesh position={[0, 0.12, 0]} scale={[0.3, 0.14, len / 2]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.7} side={2} />
    </mesh>
    {roof && <Box p={[0, 0.42, -len * 0.08]} s={[0.5, 0.06, len * 0.42]} c="#c9a46a" />}
    {sail && (
      <group>
        <Box p={[0, 0.9, len * 0.08]} s={[0.05, 1.6, 0.05]} c="#5a3a24" />
        <mesh position={[0, 1.0, len * 0.08 - 0.42]} castShadow>
          <boxGeometry args={[0.02, 1.2, 0.8]} />
          <meshStandardMaterial color={sail} roughness={0.9} />
        </mesh>
      </group>
    )}
    {Array.from({length: rowers}, (_, i) => (
      <group key={i} position={[0, 0.06, -len * 0.32 + (i * len * 0.64) / Math.max(1, rowers - 1)]} scale={0.3}>
        <Walker step={0} i={i + 1} still />
        <mesh position={[0.5, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 5 + i) * 0.3}>
          <boxGeometry args={[0.06, 1.4, 0.08]} />
          <meshStandardMaterial color="#c9a46a" />
        </mesh>
      </group>
    ))}
  </group>
);
/** a southern wooden house on posts with a steep gable roof */
const StiltHouse: React.FC<{k: number; c?: string; roof?: string; w?: number; l?: number}> = ({k, c = '#7a5232', roof = '#b39a62', w = 0.6, l = 0.8}) => {
  const g = useMemo(() => prism(w * 1.25, w * 0.75, l * 1.1), [w, l]);
  if (k < 0.02) return null;
  return (
    <group scale={[1, k, 1]}>
      {[-1, 1].map((x) =>
        [-1, 1].map((z) => <Box key={`${x}${z}`} p={[(x * w) / 2.4, 0.18, (z * l) / 2.4]} s={[0.05, 0.36, 0.05]} c="#4d3420" />),
      )}
      <Box p={[0, 0.5, 0]} s={[w, 0.32, l]} c={c} />
      <mesh geometry={g} position={[0, 0.66, 0]} castShadow>
        <meshStandardMaterial color={roof} roughness={0.9} flatShading />
      </mesh>
    </group>
  );
};

// ------------------------------------------------------------------ the cover: the giant Nora dancer on the plain
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.2) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    <group position={[COVER_AT[0], -(1 - h.k) * COVER_H * 1.02, COVER_AT[1]]} rotation-y={0.16} scale={COVER_S}>
      <NoraDancer crouch={h.crouch} spread={h.spread} dance={h.dance} phase={h.phase} />
    </group>
  );
};

// ------------------------------------------------------------------ เขาอกทะลุ: the pierced ridge and its summit chedi
const ROCK = '#8c8a7a';
const ROCK_DK = '#6f6e62';
const SCRUB = '#5d7b46';
const Blob: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string}> = ({p, s, c}) => (
  <mesh position={p} scale={s} castShadow receiveShadow>
    <icosahedronGeometry args={[1, 2]} />
    <meshStandardMaterial color={c} flatShading roughness={0.95} />
  </mesh>
);
const OkThalu: React.FC<{Y: number; night: number}> = ({Y, night}) => {
  const chedi = useMemo(() => lathe(SMALL_CHEDI, 10), []);
  const ck = chediK(Y);
  const L = OK_THALU_L;
  const W = OK_THALU_W;
  return (
    <group position={[OK_THALU[0], 0, OK_THALU[1]]} rotation-y={OK_THALU_ROT}>
      {/* the long base ridge, then the two shoulders, the two pillars and the lintel over the hole (open across the ridge) */}
      <group scale={[1.25, OK_THALU_SY, 1]}>
        <Blob p={[0, 0, 0]} s={[W * 1.3, 3.2, L]} c={ROCK_DK} />
        <Blob p={[0.1, 2.2, -1.9]} s={[W * 0.85, 2.5, 1.7]} c={ROCK} />
        <Blob p={[-0.1, 2.2, 1.9]} s={[W * 0.85, 2.5, 1.7]} c={ROCK} />
        <Blob p={[0, 4.0, -1.22]} s={[0.8, 1.5, 0.55]} c={ROCK} />
        <Blob p={[0, 4.0, 1.22]} s={[0.8, 1.5, 0.55]} c={ROCK} />
        <Blob p={[0, 5.05, 0]} s={[0.74, 0.55, 1.7]} c={ROCK} />
      </group>
      {/* the scrub on the lower slopes */}
      {Array.from({length: 22}, (_, i) => {
        const z = (hash(i) - 0.5) * L * 1.5;
        const s = i % 2 ? 1 : -1;
        const y = 0.8 + hash(i + 4) * 1.4;
        const yy = y * OK_THALU_SY;
        const x = s * W * 1.3 * Math.sqrt(Math.max(0.05, 1 - (z / L) ** 2 - (y / 3.2) ** 2)) * 0.98;
        return <Blob key={i} p={[x * 1.25, yy, z]} s={[0.6, 0.5, 0.7]} c={SCRUB} />;
      })}
      {/* the summit chedi (2453), white, on the lintel */}
      {ck > 0.02 && (
        <mesh geometry={chedi} position={[0, OK_THALU_TOP - 0.15, 0]} scale={[0.26, 0.26 * ck, 0.26]} castShadow>
          <meshStandardMaterial color="#f1ede2" roughness={0.7} flatShading emissive="#ffcf7a" emissiveIntensity={night * 0.5} />
        </mesh>
      )}
      {/* at night the hole is lit warm, so the "pierced chest" reads from below */}
      {night > 0.02 && (
        <mesh position={[0, HOLE_Y, 0]} rotation-y={Math.PI / 2} scale={[1, 1.5, 1]}>
          <circleGeometry args={[0.55, 20]} />
          <meshBasicMaterial color="#ffc46a" toneMapped={false} transparent opacity={Math.min(1, night * 1.1)} side={2} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ Chaiburi: the star fort, the town, the builders
const starShape = (ro: number, ri: number, n = 8) => {
  const pts: P[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 ? ri : ro;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return pts;
};
const Chaiburi: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const fort = useMemo(() => {
    const sh = new THREE.Shape();
    starShape(2.4, 1.7).forEach(([x, z], i) => (i ? sh.lineTo(x, z) : sh.moveTo(x, z)));
    sh.closePath();
    const hole = new THREE.Path();
    starShape(1.85, 1.25).forEach(([x, z], i) => (i ? hole.lineTo(x, z) : hole.moveTo(x, z)));
    hole.closePath();
    sh.holes.push(hole);
    return sh;
  }, []);
  const fk = fortK(Y);
  const gone = chaiGone(t);
  return (
    <group>
      {fk > 0.02 && (
        <mesh position={[STAR_FORT[0], 0, STAR_FORT[1]]} rotation-x={-Math.PI / 2} scale={[1, 1, fk * (1 - 0.55 * gone)]} castShadow receiveShadow>
          <extrudeGeometry args={[fort, {depth: 0.5, bevelEnabled: false}]} />
          <meshStandardMaterial color="#8f7a52" roughness={1} flatShading />
        </mesh>
      )}
      {Array.from({length: CHAI_HUTS}, (_, j) => {
        const k = chaiHutK(j, Y) * (1 - gone);
        if (k < 0.02) return null;
        const [x, z] = chaiHut(j);
        return (
          <group key={j} position={[x, 0, z]} rotation-y={hash(j) * 0.6}>
            <StiltHouse k={k} roof="#a88f58" />
          </group>
        );
      })}
      {Array.from({length: BUILDERS}, (_, i) => {
        const p = builderAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
            <Walker step={t * 1.5 + i * 0.3} i={i} load={p.load} />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the stand at Khlong Tha Samet
const War: React.FC<{t: number}> = ({t}) => {
  const w = warAt(t);
  if (w.fade < 0.02) return null;
  return (
    <group scale={[1, w.fade, 1]}>
      {/* the Burmese columns down their tracks, a banner near each head */}
      {WAR_COLS.map((_, c) =>
        Array.from({length: WAR_COL_N}, (_, j) => {
          const m = burmaMan(c, j, t);
          if (!m) return null;
          return (
            <group key={`${c}-${j}`} position={[m.x, 0, m.z]} rotation-y={m.rot} scale={0.55}>
              <Walker step={t * 1.6 + j * 0.37 + c * 0.2} i={j + c} spear still={!m.moving} />
              {j === 1 && (
                <>
                  <Box p={[0.35, 1.9, 0]} s={[0.07, 3.8, 0.07]} c="#4d3420" />
                  <mesh position={[0.85, 3.3, 0]} rotation-y={Math.sin(t * 3 + c) * 0.3}>
                    <boxGeometry args={[1.0, 0.7, 0.03]} />
                    <meshStandardMaterial color="#8f2b22" roughness={0.9} side={2} />
                  </mesh>
                </>
              )}
            </group>
          );
        }),
      )}
      {/* the stockade on the south bank, the townsmen in two lines behind it */}
      {Array.from({length: 31}, (_, i) => (
        <Box key={`p${i}`} p={[THA_SAMET[0] - 4.6 + i * 0.3, 0.3, STOCKADE_Z + (hash(i) - 0.5) * 0.05]} s={[0.11, 0.6 + hash(i + 3) * 0.1, 0.11]} c="#7a5a36" />
      ))}
      <Box p={[THA_SAMET[0], 0.42, STOCKADE_Z]} s={[9.2, 0.06, 0.05]} c="#5e4428" />
      {Array.from({length: SIAM_N}, (_, i) => {
        const [x, z] = siamMan(i);
        return (
          <group key={`s${i}`} position={[x, 0, z]} rotation-y={Math.PI} scale={0.55}>
            <Walker step={0} i={i + 2} still />
          </group>
        );
      })}
      {/* Phraya Phatthalung on his elephant behind his men, the town's banner beside him */}
      <group position={[THA_SAMET[0] + 3.2, 0, THA_SAMET[1] + 3.6]} rotation-y={Math.PI} scale={0.42}>
        <Elephant step={Math.sin(t * 2) * 0.3} howdah />
      </group>
      <Box p={[THA_SAMET[0] + 1.6, 1.2, THA_SAMET[1] + 3.3]} s={[0.05, 2.4, 0.05]} c="#4d3420" />
      <mesh position={[THA_SAMET[0] + 1.95, 2.1, THA_SAMET[1] + 3.3]} rotation-y={Math.sin(t * 3) * 0.3}>
        <boxGeometry args={[0.7, 0.45, 0.02]} />
        <meshStandardMaterial color="#c9342a" roughness={0.9} side={2} />
      </mesh>
    </group>
  );
};

// ------------------------------------------------------------------ Lampam: the shore town, Wat Wang, the palaces, the trade
const Lampam: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const ok = oldPalaceK(Y);
  const nk = newPalaceK(Y);
  const lk = beatK('lampam', t);
  const wk = beatK('wang', t);
  return (
    <group>
      {Array.from({length: LAMPAM_HUTS}, (_, j) => {
        const k = lampamHutK(j, Y);
        if (k < 0.02) return null;
        const [x, z] = lampamHut(j);
        return (
          <group key={j} position={[x, 0, z]} rotation-y={Math.PI / 2 + hash(j) * 0.3}>
            <StiltHouse k={k} />
          </group>
        );
      })}
      {/* Wat Wang: its ubosot facing east, and a white chedi */}
      <Viharn pos={[WAT_WANG[0], 0, WAT_WANG[1]]} k={watWangK(Y)} rot={Math.PI / 2} scale={0.5} />
      {/* the old palace (พระยาอภัยบริรักษ์ (น้อย), 2412-2431) and the new one (2434), backing onto the canal */}
      {[0, 1, 2].map((j) => (
        <group key={j} position={[WANG[0] - 1.6 + j * 0.7, 0, WANG[1] + (j === 1 ? -0.4 : 0)]}>
          <StiltHouse k={ok} c="#6b4325" roof="#7a3e2a" w={0.6} l={0.9} />
        </group>
      ))}
      {[0, 1, 2].map((j) => (
        <group key={j} position={[WANG[0] + 0.8 + j * 0.75, 0, WANG[1] - 0.2 + (j === 1 ? -0.5 : 0)]}>
          <StiltHouse k={nk} c="#7a4c2a" roof="#8e4a32" w={0.66} l={1.0} />
        </group>
      ))}
      {lk > -0.1 && lk < 1.15 &&
        Array.from({length: ARRIVE_BOATS}, (_, i) => {
          const p = arriveBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot}>
              <Boat len={1.6} c={i % 2 ? '#6b4325' : '#7d5530'} t={t} rowers={p.landed ? 0 : 2} roof />
            </group>
          ) : null;
        })}
      {Array.from({length: SETTLERS}, (_, i) => {
        const p = settlerAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
            <Walker step={t * 1.4 + i * 0.3} i={i} load={i % 3 === 0} still={!p.moving} />
          </group>
        ) : null;
      })}
      {wk > -0.12 && wk < 1.12 && (
        <group>
          {Array.from({length: TRADERS}, (_, i) => {
            const p = traderAt(i, t);
            return p ? (
              <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot}>
                <Boat len={2.0} c="#5e3d22" t={t} sail={i % 3 ? '#e6d6ac' : '#b0563a'} />
              </group>
            ) : null;
          })}
          {[0, 1].map((i) => {
            const p = canalBoatAt(i, t);
            return p ? (
              <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot}>
                <Boat len={1.3} c="#6b4325" t={t} rowers={1} roof />
              </group>
            ) : null;
          })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the move to the station town
const Movers: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: MOVERS}, (_, i) => {
      const p = moverAt(i, t);
      return p ? (
        <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.4}>
          <Walker step={t * 1.5 + i * 0.27} i={i} load={i % 2 === 0} still={!p.moving} />
        </group>
      ) : null;
    })}
  </group>
);

// ------------------------------------------------------------------ Thale Noi: the lotus, the birds; the bridge
const ThaleNoi: React.FC<{t: number}> = ({t}) => (
  <group>
    <FlatWater shape={NOI_SHAPE} top={0.1} depth={1.2} color="#5b8f9a" />
    <FlatWater shape={BAY_SHAPE} top={0.09} depth={1.2} />
    {LOTUS.map(([x, z, h], i) => (
      <group key={i} position={[x, 0.12, z]}>
        <mesh rotation-x={-Math.PI / 2}>
          <circleGeometry args={[0.32 + h * 0.2, 8]} />
          <meshStandardMaterial color="#5f8f46" roughness={0.9} />
        </mesh>
        {h > 0.35 && (
          <mesh position={[0.08, 0.1, 0]} scale={[0.12, 0.12, 0.12]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={h > 0.7 ? '#e0447a' : '#d8326a'} roughness={0.8} flatShading />
          </mesh>
        )}
      </group>
    ))}
    {/* waterbirds wheeling over the lake: white egrets, wings flapping */}
    {Array.from({length: 18}, (_, i) => {
      const a = t * (0.25 + hash(i) * 0.12) + i * 0.9;
      const r = 3 + hash(i + 2) * 4;
      const y = 2.2 + hash(i + 5) * 2.0;
      const x = THALE_NOI_C[0] + Math.cos(a) * r;
      const z = THALE_NOI_C[1] + Math.sin(a) * r * 0.7;
      const flap = Math.sin(t * 9 + i) * 0.6;
      return (
        <group key={i} position={[x, y, z]} rotation-y={-a}>
          <Box p={[0, 0, 0]} s={[0.08, 0.08, 0.3]} c="#f4f4f0" />
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.18, 0, 0]} rotation-z={s * flap}>
              <boxGeometry args={[0.34, 0.02, 0.14]} />
              <meshStandardMaterial color="#f4f4f0" roughness={0.9} />
            </mesh>
          ))}
        </group>
      );
    })}
  </group>
);
const DECK_Y = 0.95;
const PIECES = 40;
const BridgeAcross: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const k = deckK(t, Y);
  if (k < 0.02) return null;
  const segs = BRIDGE.slice(1).map((b, i) => ({a: BRIDGE[i], b}));
  const total = segs.reduce((s, g) => s + Math.hypot(g.b[0] - g.a[0], g.b[1] - g.a[1]), 0);
  const pt = (d: number): [number, number, number] => {
    let r = d;
    for (const g of segs) {
      const len = Math.hypot(g.b[0] - g.a[0], g.b[1] - g.a[1]);
      if (r <= len) return [g.a[0] + ((g.b[0] - g.a[0]) * r) / len, g.a[1] + ((g.b[1] - g.a[1]) * r) / len, Math.atan2(g.b[0] - g.a[0], g.b[1] - g.a[1])];
      r -= len;
    }
    const g = segs[segs.length - 1];
    return [g.b[0], g.b[1], 0];
  };
  return (
    <group>
      {Array.from({length: PIECES}, (_, i) => {
        const u = (i + 0.5) / PIECES;
        // from both shores toward the middle
        const from = Math.min(u, 1 - u) * 2;
        const pk = smooth((k - from * 0.85) / 0.15);
        if (pk < 0.02) return null;
        const [x, z, rot] = pt(u * total);
        const len = total / PIECES + 0.02;
        return (
          <group key={i} position={[x, 0, z]} rotation-y={rot}>
            <mesh position={[0, DECK_Y, 0]} scale={[1, 1, pk]} castShadow receiveShadow>
              <boxGeometry args={[0.55, 0.12, len]} />
              <meshStandardMaterial color="#cfcac0" roughness={0.8} />
            </mesh>
            {pk > 0.9 && (
              <mesh position={[0, DECK_Y / 2, 0]} castShadow>
                <cylinderGeometry args={[0.06, 0.07, DECK_Y, 6]} />
                <meshStandardMaterial color="#b9b4aa" roughness={0.85} />
              </mesh>
            )}
            {pk > 0.9 && i % 4 === 0 && (
              <group>
                <Box p={[0.26, DECK_Y + 0.4, 0]} s={[0.03, 0.8, 0.03]} c="#8d939a" />
                {night > 0.05 && (
                  <mesh position={[0.22, DECK_Y + 0.8, 0]}>
                    <sphereGeometry args={[0.07, 6, 5]} />
                    <meshBasicMaterial color="#ffe2a0" toneMapped={false} transparent opacity={night} />
                  </mesh>
                )}
              </group>
            )}
          </group>
        );
      })}
      {k > 0.98 &&
        Array.from({length: BR_CARS}, (_, i) => {
          const p = carAt(i, t);
          if (!p || p.fade < 0.02) return null;
          return (
            <group key={i} position={[p.x, DECK_Y + 0.06, p.z]} rotation-y={p.rot} scale={p.fade}>
              <Box p={[0, 0.12, 0]} s={[0.22, 0.16, 0.42]} c={['#c0392b', '#f2f2f2', '#2a3f8a', '#e0a52a'][i % 4]} />
              <Box p={[0, 0.24, -0.03]} s={[0.18, 0.1, 0.22]} c="#33404c" />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: the Nora stage and the giant's return
const STAGE_ROT = 2.0;
const NoraStage: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const roof = useMemo(() => prism(3.0, 1.0, 2.4), []);
  const k = stageK(t, Y);
  if (k < 0.02) return null;
  return (
    <group>
      <group position={[STAGE[0], 0, STAGE[1]]} rotation-y={STAGE_ROT} scale={[1, k, 1]}>
        {/* the โรงโนรา: an open shed on posts, a thatched gable, the dance floor raised a little */}
        <Box p={[0, 0.15, 0]} s={[2.6, 0.3, 2.0]} c="#8a6a44" />
        {[-1, 0, 1].map((x) =>
          [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 1.2, 1.0, z * 0.9]} s={[0.08, 1.7, 0.08]} c="#5a3a24" />),
        )}
        <mesh geometry={roof} position={[0, 1.8, 0]} rotation-y={Math.PI / 2} castShadow>
          <meshStandardMaterial color="#b39a62" roughness={0.95} flatShading />
        </mesh>
        {/* the band at the back: thap drums, the mong gong, the pi */}
        {Array.from({length: 4}, (_, i) => (
          <group key={i} position={[-0.9 + i * 0.6, 0.3, -0.7]} scale={0.3}>
            <Walker step={0} i={i + 3} still />
            <mesh position={[0, 0.7, 0.6]}>
              <cylinderGeometry args={[0.35, 0.3, 0.6, 8]} />
              <meshStandardMaterial color={i % 2 ? '#6b4325' : '#2b2b2b'} roughness={0.8} />
            </mesh>
          </group>
        ))}
        {Array.from({length: STAGE_DANCERS}, (_, i) => {
          const p = stageDancerPose(i, t);
          return (
            <group key={i} position={[-0.8 + i * 0.8, 0.3, 0.25 + (i === 1 ? 0.25 : 0)]} scale={i === 1 ? 0.4 : 0.34}>
              <NoraDancer {...p} glow={night * 0.6} />
            </group>
          );
        })}
        {night > 0.05 &&
          [-1, 0, 1].map((x) => (
            <mesh key={x} position={[x * 1.2, 1.7, 0.95]}>
              <sphereGeometry args={[0.1, 8, 6]} />
              <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={night} />
            </mesh>
          ))}
      </group>
      {Array.from({length: CROWD}, (_, i) => {
        const [x, z] = crowdAt(i);
        const face = Math.atan2(STAGE[0] - x, STAGE[1] - z);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={face} scale={0.4 * k}>
            <Walker step={0} i={i} still />
          </group>
        );
      })}
    </group>
  );
};
const Callback: React.FC<{t: number; night: number}> = ({t, night}) => {
  const r = callRise(t);
  if (r < 0.02) return null;
  const p = callPose(t);
  return (
    <group position={[CALLBACK_AT[0], -(1 - r) * CALL_H * 1.02, CALLBACK_AT[1]]} rotation-y={0.75} scale={CALL_S}>
      <NoraDancer {...p} glow={night * 0.8} />
    </group>
  );
};

export const PhatthalungLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <ThaleNoi t={t} />
    <FlatWater shape={KHLONG_SHAPE} top={0.1} depth={0.8} />
    <Hero t={t} />
    <OkThalu Y={Y} night={night} />
    <Chaiburi t={t} Y={Y} />
    {t > 8.0 && t < 15.4 && <War t={t} />}
    <Lampam t={t} Y={Y} />
    {t > 28 && t < 34 && <Movers t={t} />}
    <BridgeAcross t={t} Y={Y} night={night} />
    <NoraStage t={t} Y={Y} night={night} />
    <Callback t={t} night={night} />
  </group>
);
