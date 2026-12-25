// Bangkok's landmark models, silhouette first (CLAUDE.md "model a named landmark's silhouette before its icon"). Local
// space: y up from the ground, x/z in world units. Heights are drawn at the legend scale the brief lists (temples x3, the
// throne hall and the forts x2-2.5, the towers x1.3); footprints at true size unless noted.
import React from 'react';
import * as THREE from 'three';
import {HipRoof, lathe, prism} from '../../engine/parts';

type V = [number, number, number];
export const WHITE = '#efe9dc';
export const LIME = '#e4dccb';
export const ROOF_ORANGE = '#c8622a';
export const ROOF_GREEN = '#2f7a4a';
export const ROOF_BLUE = '#2d5a8a';
export const GOLD = '#d4a640';
export const GOLD_DK = '#a4782a';

/** gilt and porcelain, matte (roughness >= 0.5) */
const Mat: React.FC<{c: string; r?: number; m?: number}> = ({c, r = 0.75, m = 0}) => <meshStandardMaterial color={c} roughness={r} metalness={m} flatShading />;
export const GoldMat: React.FC<{c?: string}> = ({c = GOLD}) => <meshStandardMaterial color={c} roughness={0.55} metalness={0.35} flatShading />;

export const Block: React.FC<{p: V; s: V; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <Mat c={c} />
  </mesh>
);

/** a Thai gable roof in `tiers` stepped layers (หลังคาซ้อนชั้น) over a hall w x l, ridge along z */
export const ThaiRoof: React.FC<{w: number; l: number; h: number; y: number; c?: string; tiers?: number; edge?: string}> = ({w, l, h, y, c = ROOF_ORANGE, tiers = 3, edge = ROOF_GREEN}) => (
  <group position={[0, y, 0]}>
    {Array.from({length: tiers}, (_, i) => {
      const f = 1 - i * 0.16;
      const geo = prism(w * 1.18 * f, h * f, l * (1.05 - i * 0.12));
      return (
        <mesh key={i} geometry={geo} position={[0, i * h * 0.32, 0]} castShadow>
          <meshStandardMaterial color={i === 0 ? edge : c} roughness={0.7} flatShading side={THREE.DoubleSide} />
        </mesh>
      );
    })}
    {/* the gilt ridge finials (ช่อฟ้า) at both gable ends */}
    {[-1, 1].map((s) => (
      <mesh key={s} position={[0, h * (1 + (tiers - 1) * 0.32) * 0.98, s * l * (0.52 - (tiers - 1) * 0.06)]} castShadow>
        <coneGeometry args={[w * 0.03, h * 0.35, 4]} />
        <GoldMat />
      </mesh>
    ))}
  </group>
);

/** a hall: white walls, a stepped Thai roof */
export const ThaiHall: React.FC<{w: number; l: number; h: number; c?: string; tiers?: number; edge?: string}> = ({w, l, h, c, tiers = 3, edge}) => (
  <group>
    <Block p={[0, h * 0.06, 0]} s={[w * 1.12, h * 0.12, l * 1.08]} c={LIME} />
    <Block p={[0, h * 0.42, 0]} s={[w, h * 0.6, l]} c={WHITE} />
    <ThaiRoof w={w} l={l} h={h * 0.62} y={h * 0.72} c={c} tiers={tiers} edge={edge} />
  </group>
);

// ------------------------------------------------------------------ Wat Arun: the Khmer-style prang over its terraces
const ARUN_PRANG: [number, number][] = [
  [0, 0], [1.0, 0], [1.0, 0.1], [0.82, 0.12], [0.8, 0.26], [0.64, 0.28], [0.62, 0.4], [0.48, 0.42], [0.46, 0.5],
  [0.4, 0.52], [0.36, 0.7], [0.39, 0.72], [0.31, 0.75], [0.3, 0.82], [0.24, 0.85], [0.23, 0.9], [0.16, 0.93], [0.12, 0.98],
  [0.06, 1.02], [0.02, 1.1], [0, 1.13],
];
const arunGeo = lathe(ARUN_PRANG, 12);
const minorGeo = lathe(ARUN_PRANG, 8);
/** `k` grows it (0.22 = the old 16 m prang, 1 = Rama III's 82 m); `h` the full height */
export const ArunPrang: React.FC<{k: number; h: number; glow?: number}> = ({k, h, glow = 0}) => {
  const H = h * k;
  const R = h * 0.42 * (0.45 + 0.55 * k);
  return (
    <group>
      <mesh geometry={arunGeo} scale={[R, H / 1.13, R]} castShadow receiveShadow>
        <meshStandardMaterial color="#ddd6c6" roughness={0.75} flatShading />
      </mesh>
      {/* the porcelain bands: coloured rings on the tiers */}
      {[0.27, 0.41, 0.51].map((y, i) => (
        <mesh key={i} position={[0, y * H, 0]} scale={[R * (0.82 - i * 0.18), H * 0.02, R * (0.82 - i * 0.18)]}>
          <cylinderGeometry args={[1, 1, 1, 12]} />
          <meshStandardMaterial color={['#b8493a', '#3a7a8c', '#c9a23a'][i]} roughness={0.7} />
        </mesh>
      ))}
      {k > 0.5 &&
        [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sz], i) => (
          <mesh key={i} geometry={minorGeo} position={[sx * R * 0.92, 0, sz * R * 0.92]} scale={[R * 0.22, (H * 0.42) / 1.13, R * 0.22]} castShadow>
            <meshStandardMaterial color="#d8d0bf" roughness={0.75} flatShading />
          </mesh>
        ))}
      {glow > 0.02 && (
        <mesh geometry={arunGeo} scale={[R * 1.02, (H * 1.005) / 1.13, R * 1.02]}>
          <meshBasicMaterial color="#ffcf7a" toneMapped={false} transparent opacity={0.42 * glow} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the bell chedi (Phra Si Rattana, Wat Pho's four)
const BELL: [number, number][] = [
  [0, 0], [0.5, 0], [0.5, 0.06], [0.42, 0.08], [0.42, 0.14], [0.36, 0.16], [0.4, 0.22], [0.44, 0.32], [0.42, 0.42], [0.34, 0.5],
  [0.2, 0.54], [0.16, 0.56], [0.18, 0.6], [0.12, 0.62], [0.08, 0.72], [0.05, 0.86], [0.02, 0.96], [0, 1.0],
];
const bellGeo = lathe(BELL, 12);
export const BellChedi: React.FC<{h: number; c?: string; gold?: boolean}> = ({h, c = '#d8cfbd', gold}) => (
  <mesh geometry={bellGeo} scale={[h, h, h]} castShadow>
    {gold ? <GoldMat /> : <meshStandardMaterial color={c} roughness={0.75} flatShading />}
  </mesh>
);

/** a tiered Thai spire (ยอดปราสาท / ยอดมณฑป) rising from y0, gilt */
export const Spire: React.FC<{w: number; h: number; y0?: number}> = ({w, h, y0 = 0}) => (
  <group position={[0, y0, 0]}>
    {[0, 1, 2, 3, 4].map((j) => (
      <mesh key={j} position={[0, h * (0.06 + j * 0.1), 0]} castShadow>
        <boxGeometry args={[w * (1 - j * 0.17), h * 0.08, w * (1 - j * 0.17)]} />
        <GoldMat c={j % 2 ? GOLD_DK : GOLD} />
      </mesh>
    ))}
    <mesh position={[0, h * 0.75, 0]} castShadow>
      <coneGeometry args={[w * 0.18, h * 0.5, 8]} />
      <GoldMat />
    </mesh>
  </group>
);

// ------------------------------------------------------------------ the palace and Wat Phra Kaew
/** พระที่นั่งจักรีมหาปราสาท: a Western two-storey body under three Thai spires (2425) */
export const Chakri: React.FC<{h: number}> = ({h}) => (
  <group>
    <Block p={[0, h * 0.2, 0]} s={[1.5, h * 0.4, 0.45]} c={WHITE} />
    {[-0.55, 0, 0.55].map((x, i) => (
      <group key={i} position={[x, h * 0.4, 0]}>
        <ThaiRoof w={0.32} l={0.4} h={h * 0.22} y={0} c={ROOF_ORANGE} tiers={2} />
        <Spire w={0.18} h={h * (i === 1 ? 0.62 : 0.46)} y0={h * 0.22} />
      </group>
    ))}
  </group>
);
/** พระที่นั่งดุสิตมหาปราสาท: a cross-plan hall with one tall gilt spire (2332) */
export const DusitPrasat: React.FC<{h: number}> = ({h}) => (
  <group>
    <group>
      <ThaiHall w={0.36} l={0.9} h={h * 0.45} tiers={4} />
    </group>
    <group rotation-y={Math.PI / 2}>
      <ThaiHall w={0.36} l={0.9} h={h * 0.45} tiers={4} />
    </group>
    <Spire w={0.22} h={h * 0.62} y0={h * 0.55} />
  </group>
);
/** Wat Phra Kaew's terrace: the golden chedi, the mondop, the royal pantheon (ปราสาทพระเทพบิดร), the ubosot */
export const PhraKaew: React.FC<{k: number; late: number; h: number; glow?: number}> = ({k, late, h, glow = 0}) => {
  if (k < 0.02) return null;
  const s = h * k;
  const L = h * late;
  return (
    <group>
      {/* the gallery (พระระเบียง): a low white cloister with an orange roof round the temple */}
      {[[-1, 0], [1, 0]].map(([sx], i) => (
        <Block key={`gx${i}`} p={[sx * 0.62, s * 0.06, 0.1]} s={[0.06, s * 0.12, 1.5]} c={WHITE} />
      ))}
      {[-1, 1].map((sz) => (
        <Block key={`gz${sz}`} p={[0, s * 0.06, 0.1 + sz * 0.75]} s={[1.3, s * 0.12, 0.06]} c={WHITE} />
      ))}
      {/* the ubosot of the Emerald Buddha (2325-2327): a long hall on a raised base, ridge east-west, three-tier orange and green roof */}
      <group position={[0.12, 0, 0.45]} rotation-y={Math.PI / 2}>
        <Block p={[0, s * 0.05, 0]} s={[0.46, s * 0.1, 0.98]} c={LIME} />
        <group position={[0, s * 0.1, 0]}>
          <ThaiHall w={0.36} l={0.84} h={s * 0.5} tiers={3} />
        </group>
      </group>
      {/* the upper terrace, north of it */}
      <Block p={[-0.1, s * 0.05, -0.38]} s={[1.1, s * 0.1, 0.4]} c={LIME} />
      {/* the mondop (Rama I): a square hall under a tall gilt spire */}
      <group position={[-0.05, s * 0.1, -0.38]}>
        <Block p={[0, s * 0.11, 0]} s={[0.24, s * 0.22, 0.24]} c={ROOF_GREEN} />
        <Spire w={0.22} h={s * 0.62} y0={s * 0.22} />
      </group>
      {/* the golden chedi, พระศรีรัตนเจดีย์ (2398, Rama IV), at the terrace's west end */}
      {L > 0.02 && (
        <group position={[-0.48, s * 0.1, -0.38]} scale={[1, late, 1]}>
          <BellChedi h={h * 0.95} gold />
        </group>
      )}
      {/* the royal pantheon, ปราสาทพระเทพบิดร (2398), at the east end: a cross-plan hall under a prang */}
      {L > 0.02 && (
        <group position={[0.38, s * 0.1, -0.38]} scale={[1, late, 1]}>
          <ThaiHall w={0.22} l={0.3} h={h * 0.32} tiers={2} />
          <mesh position={[0, h * 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.08, h * 0.34, 6]} />
            <GoldMat />
          </mesh>
        </group>
      )}
      {/* floodlight points on the chedi's and the mondop's tips at night */}
      {glow > 0.02 && L > 0.02 && (
        <mesh position={[-0.48, s * 0.1 + h * 0.97, -0.38]}>
          <sphereGeometry args={[0.04, 6, 4]} />
          <meshBasicMaterial color="#fff0c0" toneMapped={false} transparent opacity={0.95 * glow} />
        </mesh>
      )}
    </group>
  );
};

/** a European-style (Rama V) building: two storeys, cream, a colonnade and a red hip roof; ridge along x */
export const EuroBlock: React.FC<{w: number; d: number; h: number; k: number; c?: string}> = ({w, d, h, k, c = '#ecdcb6'}) => {
  if (k < 0.02) return null;
  return (
    <group scale={[1, k, 1]}>
      <Block p={[0, h * 0.5, 0]} s={[w, h, d]} c={c} />
      {Array.from({length: Math.max(3, Math.round(w / 0.16))}, (_, i) => i).map((i, _j, arr) => (
        <Block key={i} p={[-w / 2 + ((i + 0.5) * w) / arr.length, h * 0.42, d / 2 + 0.02]} s={[0.035, h * 0.84, 0.04]} c={WHITE} />
      ))}
      <HipRoof w={w} l={d} h={h * 0.36} y={h} color="#a8452e" overhang={1.08} />
    </group>
  );
};

/** a crenellated white wall (ใบเสมา) along a polyline of [x, z]; `k` grows it up, `gone` 0..1 takes it down */
export const Crenellated: React.FC<{pts: [number, number][]; h: number; k: number; t?: number; c?: string; skip?: (x: number, z: number) => boolean}> = ({pts, h, k, t = 0.16, c = WHITE, skip}) => {
  if (k < 0.02) return null;
  return (
    <group>
      {pts.slice(1).map((b, i) => {
        const a = pts[i];
        const mx = (a[0] + b[0]) / 2;
        const mz = (a[1] + b[1]) / 2;
        if (skip?.(mx, mz)) return null;
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const r = Math.atan2(b[0] - a[0], b[1] - a[1]);
        const n = Math.max(1, Math.round(L / 0.22));
        return (
          <group key={i} position={[mx, 0, mz]} rotation-y={r}>
            <mesh position={[0, (h * k) / 2, 0]} scale={[1, k, 1]} castShadow receiveShadow>
              <boxGeometry args={[t, h, L + t * 0.6]} />
              <Mat c={c} />
            </mesh>
            {k > 0.9 &&
              Array.from({length: n}, (_, j) => (
                <mesh key={j} position={[0, h + h * 0.13, -L / 2 + ((j + 0.5) * L) / n]}>
                  <boxGeometry args={[t * 1.05, h * 0.26, (L / n) * 0.5]} />
                  <Mat c={c} />
                </mesh>
              ))}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the forts and the pillar
/** an octagonal brick-and-lime fort (ป้อมพระสุเมรุ, ป้อมมหากาฬ): two stepped tiers, crenellations, a tower */
export const Fort: React.FC<{r: number; h: number; k: number}> = ({r, h, k}) => {
  if (k < 0.02) return null;
  return (
    <group scale={[1, k, 1]}>
      <mesh position={[0, h * 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[r * 0.95, r, h * 0.6, 8]} />
        <Mat c={WHITE} />
      </mesh>
      <mesh position={[0, h * 0.75, 0]} castShadow>
        <cylinderGeometry args={[r * 0.62, r * 0.66, h * 0.3, 8]} />
        <Mat c={WHITE} />
      </mesh>
      {Array.from({length: 16}, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * r * 0.93, h * 0.66, Math.sin(a) * r * 0.93]}>
            <boxGeometry args={[r * 0.14, h * 0.12, r * 0.14]} />
            <Mat c={WHITE} />
          </mesh>
        );
      })}
      <group position={[0, h * 0.9, 0]}>
        <HipRoof w={r * 0.7} l={r * 0.7} h={h * 0.35} color={ROOF_ORANGE} />
      </group>
    </group>
  );
};

/** ศาลหลักเมือง: a cross-plan white shrine under a prang spire; the pillar itself (gilt, a lotus top) inside the arch */
export const PillarShrine: React.FC<{k: number; pillar: number; h: number}> = ({k, pillar, h}) => (
  <group>
    {pillar > 0.02 && (
      <group position={[0, 0, 0]} rotation-z={(1 - pillar) * 1.2} >
        <mesh position={[0, h * 0.35, 0]} castShadow>
          <cylinderGeometry args={[h * 0.05, h * 0.065, h * 0.7, 10]} />
          <meshStandardMaterial color="#b9894a" roughness={0.7} />
        </mesh>
        <mesh position={[0, h * 0.74, 0]} castShadow>
          <sphereGeometry args={[h * 0.07, 10, 8]} />
          <GoldMat />
        </mesh>
      </group>
    )}
    {k > 0.02 && (
      <group scale={[1, k, 1]}>
        {[-1, 1].map((s) => (
          <group key={s}>
            <Block p={[s * h * 0.32, h * 0.25, 0]} s={[h * 0.16, h * 0.5, h * 0.7]} c={WHITE} />
            <Block p={[0, h * 0.25, s * h * 0.32]} s={[h * 0.7, h * 0.5, h * 0.16]} c={WHITE} />
          </group>
        ))}
        <Block p={[0, h * 0.54, 0]} s={[h * 0.82, h * 0.08, h * 0.82]} c={LIME} />
        <mesh geometry={minorGeo} position={[0, h * 0.58, 0]} scale={[h * 0.3, h * 0.6, h * 0.3]} castShadow>
          <meshStandardMaterial color={WHITE} roughness={0.75} flatShading />
        </mesh>
        <mesh position={[0, h * 1.25, 0]} castShadow>
          <coneGeometry args={[h * 0.03, h * 0.18, 6]} />
          <GoldMat />
        </mesh>
      </group>
    )}
  </group>
);

// ------------------------------------------------------------------ the Rama V city
/** พระที่นั่งอนันตสมาคม: Carrara marble, a central dome over a long hall and six smaller domes; `k` builds it up */
export const ThroneHall: React.FC<{k: number; s: number; glow?: number}> = ({k, s, glow = 0}) => {
  if (k < 0.02) return null;
  const MARBLE = '#ece8df';
  const DOME = '#7d9a8e';
  const up = Math.min(1, k / 0.7);
  const dome = smooth01((k - 0.6) / 0.4);
  return (
    <group scale={s}>
      <mesh position={[0, 0.16 * up, 0]} scale={[1, up, 1]} castShadow receiveShadow>
        <boxGeometry args={[1.12, 0.32, 0.5]} />
        <Mat c={MARBLE} />
      </mesh>
      <mesh position={[0, 0.14 * up, 0.32]} scale={[1, up, 1]} castShadow>
        <boxGeometry args={[0.46, 0.28, 0.24]} />
        <Mat c={MARBLE} />
      </mesh>
      {dome > 0.02 && (
        <>
          <mesh position={[0, 0.32 + 0.08 * dome, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.17, 0.16 * dome, 16]} />
            <Mat c={MARBLE} />
          </mesh>
          <mesh position={[0, 0.4 + 0.08 * dome, 0]} scale={[0.17, 0.2 * dome, 0.17]} castShadow>
            <sphereGeometry args={[1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <Mat c={DOME} r={0.6} />
          </mesh>
          <mesh position={[0, 0.48 + 0.2 * dome, 0]} castShadow>
            <coneGeometry args={[0.02, 0.1 * dome, 6]} />
            <GoldMat />
          </mesh>
          {[[-0.46, -0.16], [0.46, -0.16], [-0.46, 0.16], [0.46, 0.16], [-0.2, 0.36], [0.2, 0.36]].map(([x, z], i) => (
            <mesh key={i} position={[x, 0.32, z]} scale={[0.08, 0.09 * dome, 0.08]} castShadow>
              <sphereGeometry args={[1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <Mat c={DOME} r={0.6} />
            </mesh>
          ))}
        </>
      )}
      {glow > 0.02 && (
        <mesh position={[0, 0.2, 0.26]} scale={[0.6, 0.22, 0.02]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#ffe3a8" toneMapped={false} transparent opacity={0.6 * glow} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};
const smooth01 = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};

/** อนุสาวรีย์ประชาธิปไตย: four wings round a turret, the constitution's tray on top (a model, no caption) */
export const DemocracyMonument: React.FC<{h: number}> = ({h}) => (
  <group>
    <mesh position={[0, h * 0.03, 0]} receiveShadow>
      <cylinderGeometry args={[h * 0.95, h * 0.95, h * 0.06, 24]} />
      <Mat c="#8fae6a" />
    </mesh>
    {[0, 1, 2, 3].map((i) => (
      <group key={i} rotation-y={(i * Math.PI) / 2 + Math.PI / 4}>
        <Block p={[0, h * 0.35, h * 0.42]} s={[h * 0.1, h * 0.7, h * 0.3]} c={LIME} />
      </group>
    ))}
    <mesh position={[0, h * 0.25, 0]} castShadow>
      <cylinderGeometry args={[h * 0.14, h * 0.18, h * 0.5, 8]} />
      <Mat c={LIME} />
    </mesh>
    <mesh position={[0, h * 0.54, 0]} castShadow>
      <boxGeometry args={[h * 0.14, h * 0.1, h * 0.1]} />
      <GoldMat />
    </mesh>
  </group>
);

/** the Golden Mount: a green-wooded artificial hill, a white terrace, a gilt bell chedi (begun Rama III, finished Rama V) */
export const GoldenMount: React.FC<{k: number; h: number}> = ({k, h}) => {
  if (k < 0.02) return null;
  return (
    <group scale={[1, k, 1]}>
      <mesh position={[0, h * 0.3, 0]} castShadow receiveShadow>
        <coneGeometry args={[h * 1.1, h * 0.6, 12]} />
        <Mat c="#5d7f45" />
      </mesh>
      <mesh position={[0, h * 0.63, 0]} castShadow>
        <cylinderGeometry args={[h * 0.32, h * 0.38, h * 0.08, 12]} />
        <Mat c={WHITE} />
      </mesh>
      <group position={[0, h * 0.66, 0]}>
        <BellChedi h={h * 0.55} gold />
      </group>
    </group>
  );
};

/** Hua Lamphong (2459): an arched train shed behind a classical front with a clock */
export const StationHall: React.FC<{k: number}> = ({k}) => {
  if (k < 0.02) return null;
  return (
    <group scale={[1, k, 1]}>
      <mesh position={[0, 0, 0]} rotation-z={Math.PI / 2} scale={[0.32, 1, 0.55]} castShadow>
        <cylinderGeometry args={[1, 1, 1.4, 16, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#c9b993" roughness={0.75} side={THREE.DoubleSide} flatShading />
      </mesh>
      <Block p={[0, 0.2, 0.62]} s={[1.0, 0.4, 0.18]} c="#e1d6be" />
      <Block p={[0, 0.46, 0.62]} s={[0.24, 0.14, 0.18]} c="#e1d6be" />
    </group>
  );
};

/** a modern tower: a box shaft with window bands; `kind` 'mahanakhon' is cut away in pixels round a spiral */
export const Tower: React.FC<{w: number; d: number; h: number; c?: string; kind?: 'plain' | 'mahanakhon' | 'crown' | 'baiyoke'; glow?: number}> = ({w, d, h, c = '#8fa3b5', kind = 'plain', glow = 0}) => {
  const floors = 14;
  return (
    <group>
      {kind === 'mahanakhon' ? (
        Array.from({length: floors}, (_, i) => {
          const a = (i / floors) * Math.PI * 1.5;
          return (
            <group key={i}>
              <Block p={[0, ((i + 0.5) * h) / floors, 0]} s={[w, h / floors - 0.005, d]} c={c} />
              {/* the pixelated ribbon spiralling up the glass (the 'unfinished' cut-outs) */}
              <Block p={[Math.cos(a) * w * 0.4, ((i + 0.5) * h) / floors, Math.sin(a) * d * 0.4]} s={[w * 0.34, h / floors + 0.01, d * 0.34]} c="#f2efe8" />
              <Block p={[Math.cos(a + 0.5) * w * 0.44, ((i + 0.5) * h) / floors, Math.sin(a + 0.5) * d * 0.44]} s={[w * 0.22, h / floors + 0.01, d * 0.22]} c="#dfe3e6" />
            </group>
          );
        })
      ) : kind === 'baiyoke' ? (
        <group>
          {/* Baiyoke Tower II (2540): a bronze shaft stepping in, gold bands, a crown and the mast */}
          <Block p={[0, h * 0.35, 0]} s={[w, h * 0.7, d]} c={c} />
          <Block p={[0, h * 0.8, 0]} s={[w * 0.82, h * 0.2, d * 0.82]} c={c} />
          {[0.22, 0.44, 0.66, 0.88].map((f) => (
            <Block key={f} p={[0, h * f, 0]} s={[w * (f > 0.7 ? 0.84 : 1.02), h * 0.02, d * (f > 0.7 ? 0.84 : 1.02)]} c="#d8b060" />
          ))}
          <mesh position={[0, h * 0.95, 0]} castShadow>
            <cylinderGeometry args={[w * 0.22, w * 0.4, h * 0.1, 8]} />
            <Mat c="#d8b060" />
          </mesh>
          <mesh position={[0, h * 1.12, 0]}>
            <cylinderGeometry args={[0.02, 0.04, h * 0.25, 5]} />
            <Mat c="#c8c8c8" />
          </mesh>
        </group>
      ) : (
        <Block p={[0, h / 2, 0]} s={[w, h, d]} c={c} />
      )}
      {kind === 'crown' && (
        <mesh position={[0, h + w * 0.25, 0]} castShadow>
          <cylinderGeometry args={[w * 0.18, w * 0.42, w * 0.5, 8]} />
          <Mat c="#d8c98a" />
        </mesh>
      )}
      {glow > 0.02 &&
        Array.from({length: 6}, (_, i) => (
          <mesh key={i} position={[0, h * (0.15 + i * 0.14), 0]} scale={[w * 1.01, h * 0.025, d * 1.01]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#ffe2a0" toneMapped={false} transparent opacity={0.7 * glow} depthWrite={false} />
          </mesh>
        ))}
    </group>
  );
};

/** a ribbon of boxes along a polyline at height y (the BTS deck, a road deck) */
export const Ribbon: React.FC<{pts: [number, number][]; w: number; y: number; t: number; c: string; k?: number}> = ({pts, w, y, t, c, k = 1}) => {
  if (k < 0.02) return null;
  return (
    <group>
      {pts.slice(1).map((b, i) => {
        const a = pts[i];
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        return (
          <mesh key={i} position={[(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} scale={[1, k, 1]} castShadow receiveShadow>
            <boxGeometry args={[w, t, L + w * 0.5]} />
            <Mat c={c} />
          </mesh>
        );
      })}
    </group>
  );
};

export const lerpV = (a: V, b: V, u: number): V => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
