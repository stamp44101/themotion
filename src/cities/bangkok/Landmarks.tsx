import React from 'react';
import type {LandmarkProps} from '../../engine/types';
import {Smoke, SteamLoco} from '../kanchanaburi/figures';
import {Walker} from '../nan/figures';
import {Junk, Launch, Shophouse} from '../trat/models';
import {
  CROSS_BARGES, CROWD, DIGGERS, ESCORT, JUNKS, PROCESSION, PROCESSION_S, anantaK, bascule, beatK, carriageAt, courtAt,
  courtMoving, crossBargeAt, crowdAt, diggerAt, fortK, goldenMountK, hallK, heroPose, junkAt, kaewK, memorialK, moatK,
  nightLightK, palaceK, phoK, pillarK, prangK, processionAt, scaffoldK, skytrainAt, smooth, stationK, throughBoatAt, trackK,
  trainAt, viaductK, wallGone, wallK,
} from './actors';
import {STORY} from './timeline';
import {EscortBarge, SwanBarge} from './hero';
import {
  ArunPrang, BellChedi, Block, EuroBlock, ThaiRoof, Chakri, Crenellated, DemocracyMonument, DusitPrasat, Fort, GoldMat, GoldenMount, PhraKaew,
  PillarShrine, Ribbon, StationHall, ThaiHall, ThroneHall, Tower, WHITE,
} from './models';
import {
  AIRPORT, ANANTA, AVENUE_TREES, BAIYOKE, EURO_BLOCKS, BAMRUNG_MUEANG, BTS_SIL, BTS_SUK, CHAKRI, CHAROEN_KRUNG, COVER_S, DEMOCRACY, DUSIT, GOLDEN_MOUNT,
  HUA_LAMPHONG, ICONSIAM, MAHAKAN, MAHANAKHON, MEMORIAL, PALACE, PHRA_SUMEN, PILLAR, RAIL, RD_KLANG, ROP_KRUNG, ROP_W,
  ROYAL_PLAZA, SAMPHENG, SUVARNABHUMI, WALL_CANAL, WALL_RIVER, WAT_ARUN, WAT_PHO, WAT_PHRA_KAEW, pathLen, DUSIT_BEDS, RAIL_BUFFALO, RAIL_FARMERS, RAIL_HOUSES, RAIL_WATCHERS, WALL_BUILDERS, WALL_TOWN, RAIL_PADDIES, RIVER, roadDist, RIVER_W, toRiverEdge,
} from './places';

type P = [number, number];
const MOAT_C = '#3f8fc0';

/** the first part of a polyline, `len` long */
const head = (pts: P[], len: number): P[] => {
  const out: P[] = [pts[0]];
  let r = len;
  for (let i = 1; i < pts.length; i++) {
    const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (r >= L) {
      out.push(pts[i]);
      r -= L;
    } else {
      const u = r / L;
      out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u]);
      break;
    }
  }
  return out;
};
/** where two polylines cross */
const crossings = (a: P[], b: P[]): P[] => {
  const out: P[] = [];
  for (let i = 1; i < a.length; i++)
    for (let j = 1; j < b.length; j++) {
      const [p, q] = [a[i - 1], a[i]];
      const [r, s] = [b[j - 1], b[j]];
      const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]);
      if (Math.abs(d) < 1e-9) continue;
      const u = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d;
      const v = ((r[0] - p[0]) * (q[1] - p[1]) - (r[1] - p[1]) * (q[0] - p[0])) / d;
      if (u >= 0 && u <= 1 && v >= 0 && v <= 1) out.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]);
    }
  return out;
};
const ROADS_OVER_MOAT: {at: P; year: number}[] = [
  ...crossings(CHAROEN_KRUNG, ROP_KRUNG).map((at) => ({at, year: 1862})),
  ...crossings(BAMRUNG_MUEANG, ROP_KRUNG).map((at) => ({at, year: 1863})),
  ...crossings(RD_KLANG, ROP_KRUNG).map((at) => ({at, year: 1901})),
];
/** gates in the wall where the roads pass (and the old gates by them) */
const GATES: P[] = [...ROADS_OVER_MOAT.map((g) => g.at)];
const nearGate = (x: number, z: number) => GATES.some(([gx, gz]) => Math.hypot(gx - x, gz - z) < 0.75);
/** the reaches of wall by the two forts that stand */
const byFort = (x: number, z: number) => Math.hypot(x - PHRA_SUMEN[0], z - PHRA_SUMEN[1]) < 2.2 || Math.hypot(x - MAHAKAN[0], z - MAHAKAN[1]) < 2.4;
/** the other forts of the fourteen (pulled down with the walls under Rama V) */
const LOST_FORTS: P[] = [WALL_CANAL[3], WALL_CANAL[6], WALL_CANAL[11], WALL_CANAL[14], WALL_RIVER[3], WALL_RIVER[6], WALL_RIVER[9]];

const Walkers: React.FC<{pts: P[]; t: number; y: number; s?: number; moving?: boolean; rot?: number}> = ({pts, t, y, s = 0.24, moving, rot = 0}) => (
  <group>
    {pts.map(([x, z], i) => (
      <group key={i} position={[x, y, z]} rotation-y={rot + i * 0.7} scale={s}>
        <Walker step={moving ? t * 1.6 + i * 0.3 : 0} i={i} still={!moving} />
      </group>
    ))}
  </group>
);

// ------------------------------------------------------------------ the cover: the golden barge at legend scale
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 3.8) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  const s = COVER_S * (0.35 + 0.65 * h.k);
  return (
    <group position={[h.x, 0.08 - (1 - h.k) * COVER_S * 0.25, h.z]} rotation-y={Math.PI} scale={s}>
      <SwanBarge oar={h.oar} crew={16} />
    </group>
  );
};


/** A matte skin on the Chao Phraya. The engine's water is glossy (roughness 0.12), and in the build beat the low sun threw a
 * white glare off the river behind the palace. This skin lies just over the engine's water surface (y 0.1), inside its
 * banks and under its drifting flecks, a shade darker than the engine's water (matte water reads lighter under the sun), at roughness 0.75. */
const MatteRiver: React.FC = () => {
  const w = RIVER_W - 0.36;
  return (
    <group>
      {RIVER.slice(1).map((b, i) => {
        const a = RIVER[i];
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        return (
          <mesh key={i} position={[(a[0] + b[0]) / 2, 0.0985, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} receiveShadow>
            <boxGeometry args={[w, 0.006, L]} />
            <meshStandardMaterial color="#2a6c9c" roughness={0.75} metalness={0} />
          </mesh>
        );
      })}
      {RIVER.slice(1, -1).map(([x, z], i) => (
        <mesh key={`j${i}`} position={[x, 0.0985, z]} receiveShadow>
          <cylinderGeometry args={[w / 2, w / 2, 0.006, 16]} />
          <meshStandardMaterial color="#2a6c9c" roughness={0.75} metalness={0} />
        </mesh>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ the island: moat, walls, forts
const Moat: React.FC<{Y: number}> = ({Y}) => {
  const k = moatK(Y);
  if (k < 0.01) return null;
  // the moat's water stops at the river's edge at both mouths
  const pts = toRiverEdge(head(ROP_KRUNG, k * pathLen(ROP_KRUNG)));
  if (pts.length < 2) return null;
  return (
    <group>
      {pts.slice(1).map((b, i) => {
        const a = pts[i];
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (L < 0.01) return null;
        return (
          <mesh key={i} position={[(a[0] + b[0]) / 2, 0.04, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} receiveShadow>
            <boxGeometry args={[ROP_W, 0.12, L + ROP_W * 0.6]} />
            <meshStandardMaterial color={MOAT_C} roughness={0.55} metalness={0.1} />
          </mesh>
        );
      })}
      {/* the plank bridges where the roads cross */}
      {ROADS_OVER_MOAT.filter((g) => Y >= g.year).map((g, i) => (
        <Block key={i} p={[g.at[0], 0.14, g.at[1]]} s={[0.9, 0.06, 0.9]} c="#b8ad97" />
      ))}
    </group>
  );
};

/** the town that grew along the new wall: wooden houses on low posts and fruit trees, each going up over ~0.4 s;
 *  they give way to the modern city over 2488-2493 */
const WallTown: React.FC<{Y: number}> = ({Y}) => {
  const late = 1 - smooth((Y - 1945) / 5);
  if (Y < 1785.5 || late < 0.02) return null;
  return (
    <group>
      {WALL_TOWN.map(([x, z, rot, y0, kind], i) => {
        const k = smooth((Y - y0) / 0.6) * late;
        if (k < 0.02) return null;
        return kind === 0 ? (
          <group key={i} position={[x, 0, z]} rotation-y={rot} scale={[1.45 * k, 1.45 * k, 1.45 * k]}>
            <Block p={[0, 0.05, 0]} s={[0.46, 0.1, 0.36]} c="#5a4030" />
            <Block p={[0, 0.2, 0]} s={[0.42, 0.22, 0.32]} c={i % 3 ? '#8a6440' : '#7a5636'} />
            <ThaiRoof w={0.38} l={0.38} h={0.24} y={0.31} tiers={1} c="#4a2c1e" edge="#3a2216" />
          </group>
        ) : (
          <group key={i} position={[x, 0, z]} scale={[k, k, k]}>
            <Block p={[0, 0.22, 0]} s={[0.07, 0.44, 0.07]} c="#6a4a30" />
            <mesh position={[0, 0.58, 0]} castShadow>
              <icosahedronGeometry args={[0.3 + (i % 3) * 0.05, 0]} />
              <meshStandardMaterial color={i % 2 ? '#3f7a3a' : '#4d8a40'} roughness={0.9} flatShading />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
/** the men building the wall, carrying bricks and lime along it while it goes up (from the wall's start to the moat's end) */
const WallBuilders: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = smooth((Y - 1785.3) / 0.5) * (1 - smooth((Y - 1789.0) / 0.5));
  if (k < 0.02) return null;
  return (
    <group>
      {WALL_BUILDERS.map(([x, z, h, side], i) => {
        // each shuttles a short way along the wall and back
        const u = Math.sin(t * 0.9 + i * 1.3) * 0.22;
        const dir = Math.cos(t * 0.9 + i * 1.3) > 0 ? 0 : Math.PI;
        return (
          <group key={i} position={[x + Math.sin(h) * u, 0, z + Math.cos(h) * u]} rotation-y={h + dir} scale={0.27 * k}>
            <Walker step={t * 1.5 + i * 0.7} i={side ? 1 : (i % 3) + 1} load={i % 2 === 0} />
          </group>
        );
      })}
    </group>
  );
};
const Walls: React.FC<{Y: number}> = ({Y}) => {
  const up = wallK(Y);
  if (up < 0.02) return null;
  const gone = wallGone(Y);
  const kept = up;
  const lost = up * (1 - gone);
  return (
    <group>
      {/* the reaches that were pulled down (most of the wall) */}
      <Crenellated pts={WALL_CANAL} h={0.32} k={lost} skip={(x, z) => nearGate(x, z) || byFort(x, z)} />
      <Crenellated pts={WALL_RIVER} h={0.32} k={lost} skip={(x, z) => nearGate(x, z) || byFort(x, z)} />
      {/* the reaches by Phra Sumen and Mahakan, which stand today */}
      <Crenellated pts={WALL_CANAL} h={0.32} k={kept} skip={(x, z) => nearGate(x, z) || !byFort(x, z)} />
      <Crenellated pts={WALL_RIVER} h={0.32} k={kept} skip={(x, z) => nearGate(x, z) || !byFort(x, z)} />
      <group position={[PHRA_SUMEN[0], 0, PHRA_SUMEN[1]]}>
        <Fort r={0.62} h={0.62} k={fortK(Y)} />
      </group>
      <group position={[MAHAKAN[0], 0, MAHAKAN[1]]}>
        <Fort r={0.5} h={0.55} k={fortK(Y)} />
      </group>
      {LOST_FORTS.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Fort r={0.34} h={0.42} k={fortK(Y) * (1 - gone)} />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ the palace, Wat Phra Kaew, Wat Pho, the pillar
// the compound at legend scale (landmark rule: silhouette first): halls x1.25-1.65 so their roofs and spires read from 20-40 out
const KAEW_AT: P = [-1.75, 1.85];
const CHAKRI_AT: P = [-3.0, 3.72];
const DUSIT_AT: P = [-3.9, 4.75];
const Halo: React.FC<{p: [number, number, number]; r: number; o: number; c?: string}> = ({p, r, o, c = '#ffd690'}) =>
  o > 0.02 ? (
    <mesh position={p} scale={r}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshBasicMaterial color={c} toneMapped={false} transparent opacity={o} depthWrite={false} />
    </mesh>
  ) : null;
const Palace: React.FC<{Y: number; glow: number}> = ({Y, glow}) => {
  const k = palaceK(Y);
  if (k < 0.02) return null;
  const {x0, x1, z0, z1} = PALACE;
  const ring: P[] = [[x0, z0], [x1, z0], [x1, z1], [x0, z1], [x0, z0]];
  const chakri = Y > 1896.1 ? smooth((Y - 1896.1) / 0.3) : 0;
  const late = smooth((Y - 1854.5) / 2.5);
  return (
    <group>
      {/* the white crenellated walls with their corner towers */}
      <Crenellated pts={ring} h={0.42} k={k} t={0.16} />
      {ring.slice(0, 4).map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} scale={[1, k, 1]}>
          <Block p={[0, 0.3, 0]} s={[0.34, 0.6, 0.34]} c={WHITE} />
          <mesh position={[0, 0.78, 0]} castShadow>
            <coneGeometry args={[0.13, 0.36, 8]} />
            <meshStandardMaterial color={WHITE} roughness={0.75} flatShading />
          </mesh>
        </group>
      ))}
      {/* พระที่นั่งดุสิตมหาปราสาท (2332): the cross-plan hall under one tall gilt spire */}
      <group position={[DUSIT_AT[0], 0, DUSIT_AT[1]]} scale={[1.25, 1.25 * k, 1.25]}>
        <DusitPrasat h={1.7} />
      </group>
      {/* พระที่นั่งอมรินทรวินิจฉัย and the inner court's halls */}
      <group position={[-3.75, 0, 1.75]} scale={[1, k, 1]}>
        <ThaiHall w={0.5} l={1.3} h={0.8} tiers={3} />
      </group>
      {[[-2.0, 4.75], [-1.1, 4.6]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation-y={Math.PI / 2} scale={[1, k, 1]}>
          <ThaiHall w={0.4} l={0.8} h={0.6} tiers={2} />
        </group>
      ))}
      {/* พระที่นั่งจักรีมหาปราสาท (2425): the Western body under three Thai spires */}
      {chakri > 0.02 && (
        <group position={[CHAKRI_AT[0], 0, CHAKRI_AT[1]]} scale={[1.3, 1.3 * chakri, 1.3]}>
          <Chakri h={1.5} />
        </group>
      )}
      <group position={[KAEW_AT[0], 0, KAEW_AT[1]]} scale={1.65}>
        <PhraKaew k={kaewK(Y)} late={late} h={1.4} glow={glow} />
      </group>
      {/* floodlit at night: halos on the spires and a warm wash on the walls */}
      <Halo p={[DUSIT_AT[0], 2.45, DUSIT_AT[1]]} r={0.06} o={0.95 * glow * k} c="#fff0c0" />
      {[-0.55, 0, 0.55].map((dx) => (
        <Halo key={dx} p={[CHAKRI_AT[0] + dx * 1.3, dx ? 2.05 : 2.35, CHAKRI_AT[1]]} r={0.055} o={0.95 * glow * chakri} c="#fff0c0" />
      ))}
      {glow > 0.02 &&
        ring.slice(0, 4).map((a, i) => {
          const b = ring[i + 1];
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          return (
            <mesh key={i} position={[(a[0] + b[0]) / 2, 0.24, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])}>
              <boxGeometry args={[0.2, 0.46, L]} />
              <meshBasicMaterial color="#ffe0a0" toneMapped={false} transparent opacity={0.4 * glow * k} depthWrite={false} />
            </mesh>
          );
        })}
    </group>
  );
};

const WatPho: React.FC<{Y: number; glow: number}> = ({Y, glow}) => {
  const k = phoK(Y);
  const {x0, x1, z0, z1} = WAT_PHO;
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  const ring: P[] = [[x0, z0], [x1, z0], [x1, z1], [x0, z1], [x0, z0]];
  return (
    <group>
      <Crenellated pts={ring} h={0.2} k={1} t={0.1} />
      {/* the reclining Buddha's viharn, ridge north-south, and the ubosot */}
      <group position={[cx - 0.5, 0, cz - 0.5]}>
        <ThaiHall w={0.38} l={1.0} h={0.62 * k} tiers={3} />
      </group>
      <group position={[cx + 0.45, 0, cz + 0.5]} rotation-y={Math.PI / 2}>
        <ThaiHall w={0.36} l={0.6} h={0.55 * k} tiers={2} />
      </group>
      {/* the four great chedis of the first four reigns, tiled in green, white, yellow and blue */}
      {['#4f8a5a', '#e8e2d2', '#d8b24a', '#4a6fa0'].map((c, i) => (
        <group key={i} position={[cx + 0.25 + (i % 2) * 0.34, 0, cz - 0.8 + Math.floor(i / 2) * 0.36]}>
          <BellChedi h={1.25 * Math.min(1, k + (i < 2 ? 0.2 : -0.15))} c={c} />
        </group>
      ))}
    </group>
  );
};

const Pillar: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const raise = pillarK(t, Y);
  // the shrine round it: the open sala of 2325 (here from the raising), the prang-topped shrine of Rama IV (2395)
  const shrine = smooth((Y - 1851) / 2.5);
  const k = beatK('found', t);
  // the sala goes up over ~0.6 s once the pillar is near upright (k 0.74 is ~6.7 s in the 5 s beat)
  const [fa, fb] = STORY.at('found');
  const sala = Y > 1783 ? 1 : smooth((k - 0.74) * (fb - fa) / 0.6);
  const postK = smooth(sala / 0.5);
  const roofK = smooth((sala - 0.45) / 0.55);
  const court = k > -0.05 && k < 1.1 ? Array.from({length: 18}, (_, i) => courtAt(i, t)) : [];
  return (
    <group position={[PILLAR[0], 0, PILLAR[1]]}>
      <PillarShrine k={shrine} pillar={raise} h={1.5} />
      {/* the sala over the pillar from 2325 until the shrine */}
      {/* posts rise over the first ~0.3 s once the pillar stands, then the roof over the next ~0.3 s */}
      {sala > 0.02 && shrine < 0.5 && (
        <group>
          {[[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]].map(([x, z], i) => (
            <group key={i} position={[x, 0, z]} scale={[1, postK, 1]}>
              <Block p={[0, 0.45, 0]} s={[0.06, 0.9, 0.06]} c="#8a5a34" />
            </group>
          ))}
          {roofK > 0.02 && (
            <group position={[0, 0.9, 0]} scale={[roofK, roofK, roofK]}>
              <ThaiRoof w={0.8} l={0.95} h={0.4} y={0} tiers={2} />
            </group>
          )}
        </group>
      )}
      {/* the court and the Brahmins at the raising (white robes) */}
      {court.map(([x, z], i) => (
        <group key={i} position={[x - PILLAR[0], 0, z - PILLAR[1]]} rotation-y={Math.atan2(-x, -z)} scale={0.24}>
          <Walker step={courtMoving(i, t) ? t * 1.6 + i * 0.3 : 0} i={i % 3 === 0 ? 0 : 3} still={!courtMoving(i, t)} />
        </group>
      ))}
      {/* the ropes and the men hauling the pillar up */}
      {raise > 0.02 && raise < 0.99 &&
        [-1, 1].map((s) => (
          <group key={s} position={[s * 1.3, 0, 0.2]} rotation-y={-s * Math.PI / 2} scale={0.24}>
            <Walker step={t * 1.4} i={1} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ Wat Arun
const WatArun: React.FC<{Y: number; glow: number}> = ({Y, glow}) => {
  const k = prangK(Y);
  const sc = scaffoldK(Y);
  const H = 3.4;
  return (
    <group position={[WAT_ARUN[0], 0, WAT_ARUN[1]]}>
      <Block p={[0, 0.03, 0]} s={[2.8, 0.06, 2.8]} c="#d7cfbf" />
      <ArunPrang k={k} h={H} glow={glow} />
      {/* the bamboo scaffold round the rising prang (ราว 2385-2394) */}
      {sc > 0.02 && (
        <mesh position={[0, (H * k) / 2, 0]} scale={[H * (0.18 + 0.52 * k) * 0.55, H * k * 1.02, H * (0.18 + 0.52 * k) * 0.55]}>
          <cylinderGeometry args={[0.55, 1, 1, 10, 6, true]} />
          <meshStandardMaterial color="#a88a5a" roughness={0.9} wireframe transparent opacity={sc} />
        </mesh>
      )}
      {/* the ordination hall in front of the prang, facing the river */}
      <group position={[1.35, 0, 1.4]} rotation-y={Math.PI / 2}>
        <ThaiHall w={0.32} l={0.62} h={0.5} tiers={2} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ trade: junks and Sampheng
const Trade: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const rows = Y >= 1783 ? 1 : 0;
  return (
    <group>
      {rows > 0 &&
        Array.from({length: 10}, (_, i) => (
          <group key={i} position={[SAMPHENG[0] - 1.8 + i * 0.5, 0, SAMPHENG[1] + (i % 2) * 0.2]} rotation-y={0.65} scale={0.9}>
            <Shophouse k={smooth((Y - 1783 - i * 0.4) / 2)} i={i} />
          </group>
        ))}
      {Array.from({length: JUNKS}, (_, i) => {
        const p = junkAt(i, t, Y);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.1, p.z]} rotation-y={p.rot} scale={0.85}>
            <Junk sail={p.sailing ? 1 : 0.15} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the railway
/** the opening crowd at Hua Lamphong (station frame: +x is east along the shed, toward the line's start): three loose
 *  rows a step apart off the shed's east end, facing the track */
const OPENING_CROWD: [number, number, number][] = Array.from({length: 18}, (_, j) => {
  const row = Math.floor(j / 6);
  return [0.85 + row * 0.27 + ((j * 7) % 3) * 0.04, -0.55 + (j % 6) * 0.24 + (row % 2) * 0.1, j % 4 === 0 ? 0 : j % 3 === 0 ? 1 : 3];
});
/** Bang Rak's rice fields either side of the first line: plots in four shades of green and gold inside earth dikes */
const PADDY_C = ['#8fb653', '#a9c35f', '#7da64a', '#c2bf62'];
// a plot never lies over a road (Bamrung Mueang and Rama IV cross these fields)
const PADDIES = RAIL_PADDIES.filter(([x, z]) => roadDist([x, z]) > 1.25);
const RailPaddies: React.FC<{Y: number}> = ({Y}) => {
  // the fields go under the spreading city between the wars, each plot shrinking into the ground
  const k = 1 - smooth((Y - 1926) / 8);
  if (k < 0.02) return null;
  return (
  <group>
    {PADDIES.map(([x, z, rot, c], i) => (
      <group key={i} position={[x, 0, z]} rotation-y={rot} scale={[k, 1, k]}>
        <Block p={[0, 0.025, 0]} s={[1.5, 0.05, 1.25]} c="#a08c5e" />
        <Block p={[0, 0.04, 0]} s={[1.36, 0.05, 1.1]} c={PADDY_C[c]} />
      </group>
    ))}
  </group>
  );
};
/** a water buffalo, dark grey, swept-back horns, walking slowly */
const Buffalo: React.FC<{walk: number}> = ({walk}) => {
  const a = Math.sin(walk * Math.PI * 2) * 0.35;
  return (
    <group>
      <Block p={[0, 0.5, 0]} s={[0.5, 0.42, 1.05]} c="#4a4a4e" />
      <Block p={[0, 0.58, 0.66]} s={[0.3, 0.3, 0.34]} c="#3e3e42" />
      {[-1, 1].map((sx) => (
        <Block key={sx} p={[sx * 0.24, 0.78, 0.6]} s={[0.26, 0.06, 0.07]} c="#d8d0c0" r={sx * 0.5} />
      ))}
      {[[-0.18, 0.38], [0.18, -0.38], [-0.18, -0.38], [0.18, 0.38]].map(([lx, lz], i) => (
        <group key={i} position={[lx, 0.3, lz]} rotation-x={(i % 2 ? 1 : -1) * a}>
          <Block p={[0, -0.15, 0]} s={[0.1, 0.3, 0.1]} c="#3a3a3e" />
        </group>
      ))}
    </group>
  );
};
/** the life on the fields at the first train: farmers in the rice, buffalo at the plough, villagers watching from the
 *  far side of the line (only on the held year), and the farmhouses (with the paddies) */
const RailLife: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = 1 - smooth((Y - 1926) / 8);
  if (k < 0.02) return null;
  const day = Y > 1895.95 && Y < 1896.6;
  return (
    <group>
      {RAIL_HOUSES.map(([x, z, rot], i) => (
        <group key={`h${i}`} position={[x, 0, z]} rotation-y={rot} scale={[1.45 * k, 1.45 * k, 1.45 * k]}>
          <Block p={[0, 0.05, 0]} s={[0.46, 0.1, 0.36]} c="#5a4030" />
          <Block p={[0, 0.2, 0]} s={[0.42, 0.22, 0.32]} c={i % 2 ? '#8a6440' : '#7a5636'} />
          <ThaiRoof w={0.38} l={0.38} h={0.24} y={0.31} tiers={1} c="#4a2c1e" edge="#3a2216" />
        </group>
      ))}
      {day &&
        RAIL_FARMERS.map(([x, z, f], i) => (
          <group key={`f${i}`} position={[x, 0.06, z]} rotation-y={f} scale={0.22}>
            <Walker step={0} i={i % 4} still />
          </group>
        ))}
      {day &&
        RAIL_BUFFALO.map(([x, z, h], i) => {
          // the buffalo walk the plot's length and back, a farmer behind the plough
          const u = Math.sin(t * 0.5 + i * 1.7) * 0.4;
          const dir = Math.cos(t * 0.5 + i * 1.7) > 0 ? 0 : Math.PI;
          const bx = x + Math.sin(h) * u;
          const bz = z + Math.cos(h) * u;
          const back = dir ? 1 : -1;
          return (
            <group key={`b${i}`}>
              <group position={[bx, 0.06, bz]} rotation-y={h + dir} scale={0.3}>
                <Buffalo walk={t * 0.8 + i} />
              </group>
              <group position={[bx + Math.sin(h) * 0.45 * back, 0.06, bz + Math.cos(h) * 0.45 * back]} rotation-y={h + dir} scale={0.22}>
                <Walker step={t * 0.8 + i} i={(i + 1) % 4} />
              </group>
            </group>
          );
        })}
      {day &&
        RAIL_WATCHERS.map(([x, z, n], i) => (
          <group key={`w${i}`} position={[x, 0, z]} rotation-y={Math.PI / 2 + Math.sin(n * 1.3) * 0.4} scale={0.22}>
            <Walker step={0} i={n % 4} still />
          </group>
        ))}
    </group>
  );
};
const Railway: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = trackK(t, Y);
  if (k < 0.02) return null;
  const pts = head(RAIL, k * pathLen(RAIL));
  const tr = trainAt(t);
  return (
    <group>
      <Ribbon pts={pts} w={0.42} y={0.06} t={0.06} c="#6e6152" />
      <Ribbon pts={pts} w={0.16} y={0.1} t={0.03} c="#3a3631" />
      <group position={[HUA_LAMPHONG[0], 0, HUA_LAMPHONG[1]]} rotation-y={-0.28}>
        {hallK(Y) < 0.6 && <Block p={[0, 0.18 * stationK(t, Y), 0]} s={[1.2, 0.36 * stationK(t, Y), 0.5]} c="#a07a54" />}
        <StationHall k={hallK(Y)} />
        {/* the opening day: the court and the crowd strung out along the platform east of the shed, two flagpoles */}
        {Y > 1895.97 && Y < 1896.5 && (
          <group>
            {OPENING_CROWD.map(([x, z, i], j) => (
              <group key={j} position={[x, 0, z]} rotation-y={Math.PI + Math.sin(j * 1.7) * 0.5} scale={0.22}>
                <Walker step={0} i={i} still />
              </group>
            ))}
            {[-0.75, 0.75].map((z) => (
              <group key={z} position={[0.72, 0, z]}>
                <Block p={[0, 0.4, 0]} s={[0.03, 0.8, 0.03]} c="#e8e2d4" />
                <Block p={[0.12, 0.72, 0]} s={[0.22, 0.13, 0.01]} c="#b0283a" />
              </group>
            ))}
          </group>
        )}
      </group>
      {tr && Y < 1897 && (
        <group position={[tr.x, 0.1, tr.z]} rotation-y={tr.rot - Math.PI / 2} scale={1.1}>
          <group rotation-y={Math.PI}>
            <SteamLoco wagons={4} t={t} />
            <group position={[0.62, 0.38, 0]}>
              <Smoke t={t} speed={1} />
            </group>
          </group>
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ Ratchadamnoen: the rows of trees and the European-style buildings
const Avenue: React.FC<{Y: number}> = ({Y}) => {
  const gk = smooth((Y - 1899.3) / 1.4);
  // the tree rows are planted as the road is laid (2442 on)
  const tk = smooth((Y - 1899.5) / 1.6);
  return (
    <group>
      {tk > 0.02 &&
        AVENUE_TREES.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]} scale={[1, tk, 1]}>
            <Block p={[0, 0.14, 0]} s={[0.06, 0.28, 0.06]} c="#5b4330" />
            <mesh position={[0, 0.42, 0]} castShadow>
              <sphereGeometry args={[0.22, 7, 5]} />
              <meshStandardMaterial color={i % 3 ? '#3f7a3a' : '#4d8a40'} roughness={0.85} flatShading />
            </mesh>
          </group>
        ))}
      {/* Dusit's new garden beds on the open ground south of the avenue's first reach: hedged lawns with a path between */}
      {gk > 0.02 &&
        DUSIT_BEDS.map(([x, z, rot], i) => (
          <group key={`bed${i}`} position={[x, 0, z]} rotation-y={rot} scale={[gk, 1, gk]}>
            <Block p={[0, 0.04, 0]} s={[1.5, 0.08, 1.0]} c="#3f6e34" />
            <Block p={[0, 0.06, 0]} s={[1.34, 0.08, 0.84]} c="#7fb15a" />
            {[-0.42, 0, 0.42].map((dx) => (
              <mesh key={dx} position={[dx, 0.22, 0]} castShadow>
                <coneGeometry args={[0.09, 0.32, 6]} />
                <meshStandardMaterial color="#2f5f2c" roughness={0.85} flatShading />
              </mesh>
            ))}
          </group>
        ))}
      {EURO_BLOCKS.map(([x, z, rot, year], i) => (
        <group key={i} position={[x, 0, z]} rotation-y={rot - Math.PI / 2 + (i % 2 ? 0 : Math.PI)}>
          <EuroBlock w={1.2} d={0.55} h={0.42} k={smooth((Y - year) / 1.4)} c={i % 3 === 1 ? '#e8d3a8' : '#efe2c4'} />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ Rama V: the carriage, the throne hall, the plaza
const RamaV: React.FC<{t: number; Y: number; glow: number}> = ({t, Y, glow}) => {
  const k = beatK('rama5', t);
  return (
    <group>
      <group position={[ANANTA[0], 0, ANANTA[1]]} rotation-y={0.45}>
        <ThroneHall k={anantaK(Y)} s={2.6} glow={glow} />
      </group>
      {/* the equestrian statue of Rama V on the Royal Plaza (2451) */}
      {Y > 1908 && (
        <group position={[ROYAL_PLAZA[0], 0, ROYAL_PLAZA[1]]}>
          <Block p={[0, 0.15, 0]} s={[0.22, 0.3, 0.34]} c="#d8d0c0" />
          <Block p={[0, 0.4, 0]} s={[0.08, 0.2, 0.22]} c="#4a4e46" />
        </group>
      )}
      {k > -0.05 && k < 1.08 &&
        Array.from({length: ESCORT}, (_, i) => {
          const p = carriageAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot}>
              {i === 0 ? (
                <group>
                  <Block p={[0, 0.16, -0.08]} s={[0.18, 0.18, 0.28]} c="#5a2a2a" />
                  <Block p={[0, 0.28, -0.08]} s={[0.2, 0.04, 0.3]} c="#d4a640" />
                  {[-0.06, 0.06].map((x) => (
                    <Block key={x} p={[x, 0.12, 0.2]} s={[0.06, 0.14, 0.18]} c="#5a4636" />
                  ))}
                </group>
              ) : (
                <group scale={0.22}>
                  <Walker step={t * 1.7 + i * 0.4} i={i % 2 ? 0 : 2} />
                </group>
              )}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the Memorial Bridge
const MemorialBridge: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = memorialK(t, Y);
  if (k < 0.02) return null;
  const [a, b] = MEMORIAL;
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const rot = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const lift = bascule(t, Y) * 1.05;
  const STEEL = '#5e6a72';
  const bk = beatK('bridge', t);
  const crowdOn = Y > 1931.9 && Y < 1933 && bk > -0.1 && bk < 1.1;
  return (
    <group position={[(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2]} rotation-y={rot}>
      <group scale={[1, k, 1]}>
        {/* the two fixed spans and their arched trusses */}
        {[-1, 1].map((s) => (
          <group key={s} position={[0, 0, s * L * 0.33]}>
            <Block p={[0, 0.34, 0]} s={[0.36, 0.05, L * 0.34]} c="#7b7468" />
            {[-0.17, 0.17].map((x) => (
              <mesh key={x} position={[x, 0.34, 0]} rotation-y={Math.PI / 2} scale={[L * 0.17, 0.32, 1]}>
                <torusGeometry args={[1, 0.035, 4, 16, Math.PI]} />
                <meshStandardMaterial color={STEEL} roughness={0.7} />
              </mesh>
            ))}
            <Block p={[0, 0.17, s * L * 0.17]} s={[0.34, 0.34, 0.12]} c="#a39b8c" />
          </group>
        ))}
        {/* the bascule leaves in the middle span */}
        {[-1, 1].map((s) => (
          <group key={s} position={[0, 0.34, s * L * 0.16]} rotation-x={s * lift}>
            <Block p={[0, 0, -s * L * 0.08]} s={[0.36, 0.05, L * 0.16]} c="#7b7468" />
          </group>
        ))}
        {/* the towers over the lift span */}
        {[-1, 1].map((s) => (
          <Block key={s} p={[0, 0.5, s * L * 0.17]} s={[0.4, 0.32, 0.08]} c={STEEL} />
        ))}
      </group>
      {crowdOn &&
        Array.from({length: CROWD}, (_, i) => {
          const [x, z] = crowdAt(i);
          const lx = Math.cos(rot) * (x - (a[0] + b[0]) / 2) - Math.sin(rot) * (z - (a[1] + b[1]) / 2);
          const lz = Math.sin(rot) * (x - (a[0] + b[0]) / 2) + Math.cos(rot) * (z - (a[1] + b[1]) / 2);
          return (
            <group key={i} position={[lx, 0.37, lz]} scale={0.16}>
              <Walker step={0} i={i % 5} still />
            </group>
          );
        })}
      {/* flags on the towers for the opening */}
      {crowdOn &&
        [-1, 1].map((s) => (
          <mesh key={s} position={[0, 0.82 + Math.sin(t * 4 + s) * 0.01, s * L * 0.17]}>
            <boxGeometry args={[0.02, 0.12, 0.2]} />
            <meshStandardMaterial color={s > 0 ? '#c8283a' : '#f0ece4'} roughness={0.8} />
          </mesh>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the modern city: towers, the BTS, Suvarnabhumi
const SIGNATURE: {at: P; w: number; d: number; h: number; year: number; kind?: 'plain' | 'mahanakhon' | 'crown' | 'baiyoke'; c?: string}[] = [
  // Baiyoke Tower II (2540, 304 m), State Tower with its gold dome (2544), MahaNakhon (2559, 314 m), Iconsiam's two towers on the
  // Thonburi bank (2561, 317 m and 272 m); drawn x1.3 like the rest of the modern city
  {at: BAIYOKE, w: 1.4, d: 1.4, h: 5.2, year: 1994.5, kind: 'baiyoke', c: '#9a7a52'},
  {at: [25.9, 35.6], w: 0.8, d: 0.8, h: 3.2, year: 1999, kind: 'crown', c: '#d9d2c2'},
  {at: MAHANAKHON, w: 0.8, d: 0.8, h: 6.4, year: 2012, kind: 'mahanakhon', c: '#4f6a80'},
  {at: ICONSIAM, w: 0.7, d: 0.7, h: 4.2, year: 2014, c: '#6f8fa6'},
  {at: [ICONSIAM[0] - 1.1, ICONSIAM[1] + 0.5], w: 0.65, d: 0.65, h: 3.5, year: 2015, c: '#86a2b6'},
];
const Modern: React.FC<{t: number; Y: number; glow: number}> = ({t, Y, glow}) => (
  <group>
    {/* Iconsiam's mall on the Thonburi bank under the towers (2561) */}
    {Y > 2016 && (
      <group position={[ICONSIAM[0] + 0.6, 0, ICONSIAM[1] + 0.4]} scale={[1, smooth((Y - 2016) / 1.5), 1]}>
        <Block p={[0, 0.22, 0]} s={[1.3, 0.44, 2.0]} c="#b9cbd6" />
        <Block p={[0.2, 0.5, 0]} s={[0.9, 0.14, 1.6]} c="#dfe7ec" />
      </group>
    )}
    {SIGNATURE.map((s, i) => {
      const k = smooth((Y - s.year) / 3.5);
      if (k < 0.02) return null;
      return (
        <group key={i} position={[s.at[0], 0, s.at[1]]} scale={[1, k, 1]}>
          <Tower w={s.w} d={s.d} h={s.h} kind={s.kind} c={s.c} glow={glow} />
        </group>
      );
    })}
    {Y > 1938.6 && (
      <group position={[DEMOCRACY[0], 0, DEMOCRACY[1]]} scale={[1, smooth((Y - 1938.6) / 1.2), 1]}>
        <DemocracyMonument h={0.56} />
      </group>
    )}
    <BTS t={t} Y={Y} />
    <Airport Y={Y} glow={glow} />
  </group>
);

const BTS: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = viaductK(Y);
  if (k < 0.02) return null;
  const DECK = 0.95;
  const piers = (pts: P[]) => {
    const out: P[] = [];
    const L = pathLen(pts);
    for (let d = 0.4; d < L; d += 1.6) out.push(head(pts, d).slice(-1)[0]);
    return out;
  };
  return (
    <group>
      {[BTS_SUK, BTS_SIL].map((line, li) => (
        <group key={li}>
          <Ribbon pts={line} w={0.34} y={DECK * k} t={0.1} c="#c9c6bd" k={k} />
          {piers(line).map(([x, z], i) => (
            <Block key={i} p={[x, (DECK * k) / 2, z]} s={[0.1, DECK * k, 0.1]} c="#b9b5aa" />
          ))}
        </group>
      ))}
      {/* Siam station: the two-level interchange */}
      <Block p={[43.5, DECK * k + 0.14, 7.75]} s={[0.9, 0.2, 2.2]} c="#d8d4ca" r={1.39} />
      {([0, 1] as const).map((line) => {
        const p = skytrainAt(line, t);
        if (!p || Y < 1998.9) return null;
        return (
          <group key={line} position={[p.x, DECK + 0.16, p.z]} rotation-y={p.rot}>
            {[0, 1, 2].map((j) => (
              <Block key={j} p={[0, 0, -j * 0.62]} s={[0.24, 0.2, 0.58]} c={j % 2 ? '#2f7a4a' : '#e8e4da'} />
            ))}
          </group>
        );
      })}
    </group>
  );
};

const Airport: React.FC<{Y: number; glow: number}> = ({Y, glow}) => {
  const k = smooth((Y - 2002) / 4);
  if (k < 0.02) return null;
  const {x0, x1, z0, z1} = AIRPORT;
  return (
    <group>
      {/* the two runways, north-south either side of the terminal */}
      {[x0 + 1.0, x1 - 1.0].map((x, i) => (
        <mesh key={i} position={[x, 0.02, (z0 + z1) / 2]} scale={[1, 1, k]} receiveShadow>
          <boxGeometry args={[0.6, 0.02, z1 - z0 - 0.6]} />
          <meshStandardMaterial color="#5a5a58" roughness={0.9} />
        </mesh>
      ))}
      {/* the terminal under its long roof, the control tower */}
      <group position={[SUVARNABHUMI[0], 0, SUVARNABHUMI[1]]} scale={[1, k, 1]}>
        <Block p={[0, 0.2, 0]} s={[2.2, 0.4, 1.0]} c="#c8ccd0" />
        <mesh position={[0, 0.42, 0]} scale={[1.3, 0.12, 0.6]} castShadow>
          <sphereGeometry args={[1, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#e6e8ea" roughness={0.6} />
        </mesh>
        <Block p={[1.8, 0.7, -1.4]} s={[0.12, 1.4, 0.12]} c="#d0d2d4" />
        {glow > 0.02 && (
          <mesh position={[0, 0.25, 0]} scale={[1.2, 0.18, 0.56]}>
            <boxGeometry args={[2, 1, 2]} />
            <meshBasicMaterial color="#ffe6b0" toneMapped={false} transparent opacity={0.6 * glow} depthWrite={false} />
          </mesh>
        )}
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ the barges
const Crossing: React.FC<{t: number}> = ({t}) => {
  const k = beatK('found', t);
  if (k < -0.1 || k > 1.15) return null;
  return (
    <group>
      {Array.from({length: CROSS_BARGES}, (_, i) => {
        const p = crossBargeAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x + (p.landed ? (i - 2) * 0.05 : 0), 0.1, p.z]} rotation-y={p.rot} scale={0.62}>
            {i === 0 ? <SwanBarge oar={p.landed ? 0 : t * 1.2} crew={12} /> : <EscortBarge oar={p.landed ? 0 : t * 1.2 + i * 0.2} hull={i % 2 ? '#3c2a20' : '#8a2a22'} />}
          </group>
        );
      })}
    </group>
  );
};

const Procession: React.FC<{t: number; glow: number}> = ({t, glow}) => {
  const k = beatK('payoff', t);
  if (k < -0.08 || k > 1.25) return null;
  return (
    <group>
      {Array.from({length: PROCESSION}, (_, i) => {
        const p = processionAt(i, t);
        if (!p) return null;
        const s = (i === 0 ? 0.95 : 0.72) * PROCESSION_S;
        return (
          <group key={i} position={[p.x, 0.1, p.z]} rotation-y={p.rot} scale={s}>
            {i === 0 ? <SwanBarge oar={t * 1.1} crew={14} glow={glow} /> : <EscortBarge oar={t * 1.1 + i * 0.13} hull={i % 3 === 0 ? '#8a2a22' : i % 3 === 1 ? '#2d2a26' : '#b8862e'} glow={glow} />}
          </group>
        );
      })}
    </group>
  );
};

const Diggers: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = moatK(Y);
  if (k < 0.01 || k > 0.995) return null;
  return (
    <group>
      {Array.from({length: DIGGERS}, (_, i) => {
        const p = diggerAt(i, Y);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot + (i % 2 ? 1.2 : -1.2)} scale={0.22}>
            <Walker step={t * 1.5 + i * 0.37} i={i} load={i % 3 === 0} />
          </group>
        );
      })}
    </group>
  );
};

const ThroughBoats: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y < 1931.9 || Y > 1933) return null;
  return (
    <group>
      {[0, 1].map((i) => {
        const p = throughBoatAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.1, p.z]} rotation-y={p.rot} scale={0.55}>
            <Launch t={t} />
          </group>
        );
      })}
    </group>
  );
};


/** boats with their lamps lit, drifting on the reach between Wat Arun and the palace at the end */
const NIGHT_BOATS: [number, number, number, number][] = [
  [-4.4, 8.4, -0.55, 0.05],
  [-5.9, 4.6, -0.2, -0.04],
  [-3.2, 10.6, -0.75, 0.06],
  [-6.4, 1.2, -0.1, -0.05],
];
const NightBoats: React.FC<{t: number; night: number}> = ({t, night}) => {
  if (t < 54.4 || night < 0.3) return null;
  const k = smooth((t - 54.4) / 1.2);
  return (
    <group>
      {NIGHT_BOATS.map(([x, z, rot, v], i) => {
        const d = (t - 54.4) * v;
        return (
          <group key={i} position={[x + Math.sin(rot) * d * 8, 0.1, z + Math.cos(rot) * d * 8]} rotation-y={rot} scale={0.6}>
            <Block p={[0, 0.06, 0]} s={[0.34, 0.12, 1.3]} c="#3a2a20" />
            <Block p={[0, 0.2, -0.1]} s={[0.26, 0.16, 0.6]} c="#e8dcc0" />
            <mesh position={[0, 0.22, -0.1]} scale={[0.28 * k, 0.12, 0.62]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={0.85} />
            </mesh>
            {[-0.5, 0.5].map((zz) => (
              <mesh key={zz} position={[0, 0.34, zz]}>
                <sphereGeometry args={[0.05, 6, 4]} />
                <meshBasicMaterial color="#ffe6a8" toneMapped={false} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};

/** the city's floodlights at night: a warm pool on the palace and Wat Arun (bloom only at night, basic material) */
const nightGlow = (night: number, Y: number) => (night > 0.05 ? night * nightLightK(Y) : 0);

export const BangkokLandmarks: React.FC<LandmarkProps> = ({Y, t, night}) => {
  const glow = nightGlow(night, Y);
  return (
    <group>
      <Hero t={t} />
      <MatteRiver />
      <RailPaddies Y={Y} />
      <RailLife t={t} Y={Y} />
      <Moat Y={Y} />
      <Walls Y={Y} />
      <WallTown Y={Y} />
      <WallBuilders t={t} Y={Y} />
      <Palace Y={Y} glow={glow} />
      <WatPho Y={Y} glow={glow} />
      <Pillar t={t} Y={Y} />
      <WatArun Y={Y} glow={glow} />
      <group position={[GOLDEN_MOUNT[0], 0, GOLDEN_MOUNT[1]]}>
        <GoldenMount k={goldenMountK(Y)} h={0.9} />
      </group>
      <Trade t={t} Y={Y} />
      <Crossing t={t} />
      <Diggers t={t} Y={Y} />
      <Railway t={t} Y={Y} />
      <RamaV t={t} Y={Y} glow={glow} />
      <Avenue Y={Y} />
      <MemorialBridge t={t} Y={Y} />
      <ThroughBoats t={t} Y={Y} />
      <Modern t={t} Y={Y} glow={glow} />
      <Procession t={t} glow={glow} />
      <NightBoats t={t} night={night} />
    </group>
  );
};
void WHITE;
void GoldMat;
