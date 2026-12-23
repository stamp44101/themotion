// Trat's landmarks and moving things; every position comes from actors.ts (checked by check_story).
import React, {useMemo} from 'react';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {
  BEACH_BOATS, BEACH_LAMPS, BEACH_PEOPLE, CANAL_BOATS, FERRIES, JUNKS, LINERS, MARCHERS, MARKET_PEOPLE, PARK_PIER, RESORT_LOTS, SAILS, SHIPS, SHOPS, SOLDIERS,
  VISITORS, WAR_BOATS, WEST_LIGHTS, beachElephantAt, coastLitK, canalBoatAt, duskK, fadeAfter, fadeIn, ferryAt, ferryK, flagK, giantAt, heroK, junkAt,
  launchAt, marcherAt, parkBoatAt, puffK, resortK, sailK, shipAt, shopK, smooth, soldierAt, sprayK, trunkK, visitorAt, warBoatAt,
} from './actors';
import {
  Box, CLOTHES, Deck, Flag, FlatWater, Figure, GiantElephant, Hall, INDIGO, Junk, Launch, LongTail, Parasol, PlankBoat, Shophouse,
  WHITE, Warship, hash, shapeOf,
} from './models';
import {CENTREPOINT, DAN_KHAO, FALLS, FLAG, HALL, HERO_S, ISLETS, NGOP_PIER, SEA, TAN_MAYOM, type P} from './places';

type TH = LandmarkProps['terrainH'];
const SEA_SHAPE = shapeOf(SEA, ISLETS);
const BRIGHT = ['#f2f2f2', '#e8b030', '#3a6ab0', '#c84a4a', '#2f9a5a', '#e87a9a'];

// ------------------------------------------------------------------ the cover: the giant elephant wading toward เกาะช้าง
const Giant: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const g = giantAt(t);
  // it sinks into the bay as it shrinks (never gone in one frame)
  return (
    <group position={[g.x, -(1 - k) * HERO_S * 1.2, g.z]} rotation-y={g.rot} scale={HERO_S * (0.6 + 0.4 * k)}>
      <GiantElephant step={g.step} trunk={trunkK(t)} spray={sprayK(t)} t={t} />
    </group>
  );
};

// ------------------------------------------------------------------ sails in the bay before the motor age
const Sails: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = 1 - smooth((Y - 1925) / 12);
  if (k < 0.02) return null;
  return (
    <group>
      {SAILS.map(([x, z], i) => (
        <group key={i} position={[x + Math.sin(t * 0.15 + i) * 0.8, 0.05, z + Math.cos(t * 0.12 + i) * 0.5]} rotation-y={1.2 + i} scale={1.6 * k}>
          <Junk sailC={i % 2 ? '#c8a878' : '#b8582e'} />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2310: the war boats take the junks at ปากน้ำตราด
const Taksin: React.FC<{t: number}> = ({t}) => {
  const k = fadeIn('taksin', t, 1.0) * fadeAfter('taksin', t);
  if (k < 0.02) return null;
  return (
    <group>
      {JUNKS.map((_, j) => {
        const p = junkAt(j, t);
        return (
          <group key={j} position={[p.x, 0.05, p.z]} rotation-y={p.rot} scale={1.3 * k}>
            <Junk sail={sailK(t)} />
          </group>
        );
      })}
      {Array.from({length: WAR_BOATS}, (_, i) => {
        const p = warBoatAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={1.3 * k}>
            <PlankBoat L={1.4} c="#5a3a22" crew={6} paddle={p.paddle ? t : undefined} />
            {/* a red banner at the stern of the lead boat */}
            {i === 0 && (
              <group position={[0, 0.1, -0.6]}>
                <Box p={[0, 0.35, 0]} s={[0.02, 0.7, 0.02]} c="#4a3020" />
                <Flag kind="red" w={0.24} h={0.16} y={0.6} wave={t * 3} />
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the town on คลองบางพระ: hall, flagpole, shophouses, boats
const Town: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const f = flagK(t, Y);
  const thKind = Y < 1855 ? 'red' : Y < 1917 ? 'th' : 'thai';
  const life = fadeIn('port', t, 1.0) * fadeAfter('handover', t);
  const hy = terrainH(HALL[0], HALL[1]);
  const fy = terrainH(FLAG[0], FLAG[1]);
  return (
    <group>
      <group position={[HALL[0], hy, HALL[1]]} rotation-y={0.25}>
        <Hall />
      </group>
      <group position={[FLAG[0], fy, FLAG[1]]}>
        <Box p={[0, 0.06, 0]} s={[0.3, 0.12, 0.3]} c="#cfc4ae" />
        <Box p={[0, 1.0, 0]} s={[0.035, 2.0, 0.035]} c="#e8e2d2" />
        {f.siam > 0.02 && <Flag kind={thKind} w={0.42} h={0.28} y={0.3 + 1.6 * f.siam} wave={t * 2.5} />}
        {f.france > 0.02 && <Flag kind="fr" w={0.42} h={0.28} y={0.3 + 1.6 * f.france} wave={t * 2.5 + 1} />}
      </group>
      {SHOPS.map((s, j) => {
        const k = shopK(j, SHOPS.length, Y);
        if (k < 0.02) return null;
        return (
          <group key={j} position={[s.x, terrainH(s.x, s.z), s.z]} rotation-y={s.rot}>
            <Shophouse k={k} i={j} />
          </group>
        );
      })}
      {life > 0.02 &&
        Array.from({length: CANAL_BOATS}, (_, i) => {
          const p = canalBoatAt(i, t);
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={0.55 * life}>
              <PlankBoat L={1.1} crew={i % 3 === 0 ? 2 : 1} canopy={i % 2 ? '#8a6a3a' : undefined} load={['#e8a030', '#6a9a3a', '#c8502a'][i % 3]} paddle={t + i} />
            </group>
          );
        })}
      {life > 0.02 &&
        MARKET_PEOPLE.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={hash(i) * 6} scale={0.28 * life}>
            <Figure c={CLOTHES[i % 5]} hat={i % 3 === 0 ? '#c8a868' : undefined} step={Math.sin(t * 2 + i) * 0.08} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ 2447 / 2450: the French come and go; the procession
const FrenchAndHandover: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const l = launchAt(t);
  const lk = fadeIn('french', t, 1.0) * fadeAfter('handover', t);
  const hk = fadeIn('handover', t, 0.8) * fadeAfter('handover', t);
  return (
    <group>
      {l && lk > 0.02 && (
        <group position={[l.x, 0.04, l.z]} rotation-y={l.rot} scale={0.62 * lk}>
          <Launch t={t} smoke={l.moving ? 1 : 0.4} flag="fr" />
        </group>
      )}
      {Array.from({length: SOLDIERS}, (_, i) => {
        const p = soldierAt(i, t);
        if (!p) return null;
        return (
          <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28}>
            <Figure c={WHITE} legs="#e8e4da" helmet step={p.walking ? t * 1.6 + i * 0.5 : 0} arm={0.1} />
          </group>
        );
      })}
      {hk > 0.02 &&
        Array.from({length: MARCHERS}, (_, i) => {
          const p = marcherAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28}>
              <Figure c={i < 5 ? WHITE : INDIGO} legs={i < 5 ? '#e8e4da' : '#2a2a3a'} step={p.walking ? t * 1.6 + i * 0.5 : 0} />
              {i === 0 && <Parasol c="#f0f0e8" h={1.5} />}
            </group>
          );
        })}
      {hk > 0.02 &&
        LINERS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={i % 2 ? -Math.PI / 2 : Math.PI / 2} scale={0.27 * hk}>
            <Figure c={CLOTHES[(i + 1) % 5]} arm={i % 3 === 0 ? Math.max(0, Math.sin(t * 5 + i)) * 0.8 : undefined} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ 2484: the fleets off เกาะช้าง (no hits, no fire)
const Battle: React.FC<{t: number}> = ({t}) => {
  const k = fadeIn('battle', t, 1.0) * fadeAfter('battle', t);
  if (k < 0.02) return null;
  return (
    <group>
      {SHIPS.map((s, i) => {
        const p = shipAt(i, t);
        if (!p) return null;
        const ph = puffK(i, t);
        return (
          <group key={s.id} position={[p.x, 0.03, p.z]} rotation-y={p.rot}>
            <group scale={k}>
              <Warship L={s.L} side={s.side} t={t + i} big={s.id === 'lamotte'} />
            </group>
            {ph >= 0 && (
              // a soft puff of gun smoke beside the forward turret, drifting and thinning
              <mesh position={[(s.side === 'th' ? 1 : -1) * (0.3 + ph * 0.6), 0.4 + ph * 0.5, s.L * 0.28]} scale={(0.1 + ph * 0.3) * k}>
                <sphereGeometry args={[1, 8, 6]} />
                <meshStandardMaterial color="#d8d6d0" transparent opacity={0.5 * (1 - ph)} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the national park: ธารมะยม pier, the falls, visitors
const Falls: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const [x, z] = FALLS;
  const top = terrainH(x - 0.35, z) + 0.05;
  const foot = terrainH(x + 0.3, z) + 0.03;
  const h = Math.max(0.6, top - foot + 0.4);
  return (
    <group>
      <mesh position={[x - 0.05, foot + h / 2, z]} rotation-y={Math.PI / 2} rotation-x={0}>
        <planeGeometry args={[0.45, h]} />
        <meshStandardMaterial color="#eef6f8" emissive="#6a8a90" emissiveIntensity={0.15 + 0.05 * Math.sin(t * 6)} transparent opacity={0.9} side={2} />
      </mesh>
      <mesh position={[x + 0.3, foot + 0.02, z]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.45, 14]} />
        <meshStandardMaterial color="#3a9aa8" roughness={0.1} />
      </mesh>
      {[0, 1, 2].map((j) => {
        const u = (t * 0.9 + j / 3) % 1;
        return (
          <mesh key={j} position={[x + 0.15 + u * 0.2, foot + 0.1 + u * 0.25, z + (j - 1) * 0.12]} scale={0.08 + u * 0.12}>
            <sphereGeometry args={[1, 6, 5]} />
            <meshStandardMaterial color="#f4fafa" transparent opacity={0.7 * (1 - u)} />
          </mesh>
        );
      })}
    </group>
  );
};
const Park: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const k = fadeIn('park', t, 1.0) * fadeAfter('park', t);
  const pier = smooth((Y - 1975) / 4);
  const b = parkBoatAt(t);
  return (
    <group>
      <Falls t={t} terrainH={terrainH} />
      {pier > 0.02 && <Deck a={PARK_PIER[0]} b={PARK_PIER[1]} w={0.35} k={pier} />}
      {b && k > 0.02 && (
        <group position={[b.x, 0.04, b.z]} rotation-y={b.rot} scale={0.8 * k}>
          <LongTail c="#2a7a9a" crew={b.moving ? 6 : 1} roof wake={b.moving ? 1 : 0} />
        </group>
      )}
      {k > 0.02 &&
        Array.from({length: VISITORS}, (_, i) => {
          const v = visitorAt(i, t);
          if (!v) return null;
          const onDeck = v.x > PARK_PIER[0][0] - 0.05;
          const y = onDeck ? 0.33 : terrainH(v.x, v.z);
          return (
            <group key={i} position={[v.x, y, v.z]} rotation-y={v.rot} scale={0.28 * k}>
              <Figure c={BRIGHT[i % 6]} step={v.walking ? t * 1.5 + i * 0.4 : 0} hat={i % 4 === 0 ? '#e8d8a8' : undefined} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the strait: car ferries and their piers
const CarFerry: React.FC = () => (
  <group>
    <Box p={[0, 0.12, 0]} s={[0.8, 0.24, 2.2]} c="#e8e8e2" />
    <Box p={[0, 0.25, 0]} s={[0.82, 0.04, 2.22]} c="#2a5a9a" />
    <Box p={[0.3, 0.5, 0.3]} s={[0.18, 0.5, 0.5]} c="#f4f4f0" />
    {[-0.6, 0, 0.6].map((z, i) => (
      <Box key={z} p={[-0.12, 0.36, z]} s={[0.26, 0.16, 0.44]} c={BRIGHT[i + 1]} />
    ))}
  </group>
);
const Ferries: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = ferryK(Y);
  if (k < 0.02) return null;
  const piers: [P, P][] = [
    [CENTREPOINT, [CENTREPOINT[0] - 0.5, CENTREPOINT[1] + 0.7]],
    [DAN_KHAO, [DAN_KHAO[0] + 0.6, DAN_KHAO[1] - 0.6]],
    [[NGOP_PIER[0] + 0.5, NGOP_PIER[1] - 0.6], NGOP_PIER],
  ];
  return (
    <group>
      {piers.map(([a, b], i) => (
        <Deck key={i} a={a} b={b} w={0.6} k={k} c="#b8b4a8" />
      ))}
      {Array.from({length: FERRIES}, (_, i) => {
        const p = ferryAt(i, t);
        return (
          <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={0.9 * k}>
            <CarFerry />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ หาดทรายขาว: the resorts, lit at dusk; the elephant; people
const Bungalow: React.FC<{k: number; lit: number; i: number}> = ({k, lit, i}) => (
  <group scale={[k, k, k]}>
    <Box p={[0, 0.18, 0]} s={[0.4, 0.36, 0.34]} c={i % 3 ? '#e8dcc0' : '#d8c8a8'} />
    <HipRoof w={0.5} l={0.44} h={0.22} y={0.36} color={i % 2 ? '#8a5a3a' : '#6a4a3a'} />
    {lit > 0.02 && <Box p={[-0.205, 0.2, 0]} s={[0.01, 0.12, 0.16]} c="#ffd27a" glow />}
  </group>
);
const Beach: React.FC<{t: number; Y: number; night: number; terrainH: TH}> = ({t, Y, night, terrainH}) => {
  const d = Math.max(duskK(t), night);
  const pk = fadeIn('beach', t, 1.2);
  const e = beachElephantAt(t);
  return (
    <group>
      {RESORT_LOTS.map(([x, z], j) => {
        const k = resortK(j, RESORT_LOTS.length, Y);
        if (k < 0.02) return null;
        return (
          <group key={j} position={[x, terrainH(x, z), z]} rotation-y={-Math.PI / 2}>
            <Bungalow k={k} lit={d} i={j} />
          </group>
        );
      })}
      {/* a string of lamps along the top of the beach, lit at dusk */}
      {d > 0.02 &&
        BEACH_LAMPS.map(([x, z], j) => (
          <group key={j} position={[x, terrainH(x, z), z]}>
            <Box p={[0, 0.2, 0]} s={[0.02, 0.4, 0.02]} c="#3a3a3a" />
            <mesh position={[0, 0.42, 0]} scale={0.05 * (0.4 + 0.6 * d)}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshBasicMaterial color="#ffd890" toneMapped={false} />
            </mesh>
          </group>
        ))}
      {pk > 0.02 && (
        <group position={[e.x, terrainH(e.x, e.z), e.z]} rotation-y={e.rot} scale={0.26 * pk}>
          <GiantElephant step={e.step} trunk={0.15 + 0.15 * Math.sin(t * 1.3)} spray={0} t={t} />
          {/* the mahout on its neck */}
          <group position={[0, 2.15, 0.75]} scale={0.9}>
            <Figure c={INDIGO} />
          </group>
        </group>
      )}
      {pk > 0.02 &&
        BEACH_PEOPLE.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={-Math.PI / 2 + (hash(i) - 0.5)} scale={0.27 * pk}>
            <Figure c={BRIGHT[i % 6]} arm={i % 4 === 0 ? 0.6 + 0.3 * Math.sin(t * 2 + i) : undefined} step={Math.sin(t + i) * 0.05} />
          </group>
        ))}
      {/* longtails pulled up at the water's edge */}
      {Y > 1990 &&
        BEACH_BOATS.map(([x, z], i) => (
          <group key={i} position={[x, 0.04, z]} rotation-y={Math.PI / 2 + 0.2 * i} scale={0.8}>
            <LongTail c={BRIGHT[(i + 2) % 6]} crew={0} roof />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the finale: เกาะช้าง's west coast lit end to end
const COAST_GLOW = ['#ffd890', '#ffc070', '#fff0c0', '#ffb060'];
const IslandLights: React.FC<{Y: number; t: number; night: number; terrainH: TH}> = ({Y, t, night, terrainH}) => {
  const k = coastLitK(Y) * Math.max(night, duskK(t));
  if (k < 0.02) return null;
  return (
    <group>
      {WEST_LIGHTS.map(([x, z], j) => {
        const h = hash(j * 7 + 3);
        const s = (0.3 + 0.18 * h) * k;
        if (s < 0.02) return null;
        return (
          <group key={j} position={[x, terrainH(x, z), z]}>
            <mesh position={[0, 0.12, 0]} scale={[s * 1.4, s * 0.8, s]}>
              <boxGeometry />
              <meshBasicMaterial color={COAST_GLOW[j % 4]} toneMapped={false} />
            </mesh>
            <mesh position={[0.25, 0.1, 0.3 * (h - 0.5)]} scale={[s * 0.8, s * 0.6, s * 0.8]}>
              <boxGeometry />
              <meshBasicMaterial color={COAST_GLOW[(j + 1) % 4]} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const TratLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => {
  const sea = useMemo(() => SEA_SHAPE, []);
  return (
    <group>
      <FlatWater shape={sea} />
      <Giant t={t} />
      <Sails t={t} Y={Y} />
      <Taksin t={t} />
      <Town t={t} Y={Y} terrainH={terrainH} />
      <FrenchAndHandover t={t} terrainH={terrainH} />
      <Battle t={t} />
      <Park t={t} Y={Y} terrainH={terrainH} />
      <Ferries t={t} Y={Y} />
      <Beach t={t} Y={Y} night={night} terrainH={terrainH} />
      <IslandLights Y={Y} t={t} night={night} terrainH={terrainH} />
    </group>
  );
};
void TAN_MAYOM;
