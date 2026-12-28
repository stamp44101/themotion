import React from 'react';
import {Elephant, Viharn} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Box, CLOTHES, Figure, Flag, LongTail, PlankBoat} from '../trat/models';
import {
  BANK_CROWD, BUILDERS, RAFT_S, CLIMBERS, COVER_L, FAMILY, HERD, LONGTAILS, MOVERS, OLD_HOUSES, RAFTS, RICE_BOATS, ROYAL_BOATS,
  STALLS, STOCKADE_N, STOCKADE_R, bankCrowdAt, beatK, builderAt, climberAt, dusk, familyAt, familyBoatAt, heroPose, herdAt,
  homeK, VILLAGE_HOUSES, villageK, longtailAt, mondopK, moverAt, oldHouseK, pavilionK, raftK, riceBoatAt, royalBoatAt, smooth, stallK, stockadeK, tigerAt,
  TIGER_S, unveilK,
} from './actors';
import {Gaur, Mondop, Pavilion, RaftHouse, RoyalBarge, StiltHouse, Tiger, Villager} from './hero';
import {STORY} from './timeline';
import {HILL, LANDING, LICK, PAVILION, STAIR, TEMPLE, THONGDI_HOME, UTHAI_KAO} from './places';

type TH = LandmarkProps['terrainH'];
const Disc: React.FC<{x: number; z: number; r: number; c: string; o?: number; y?: number}> = ({x, z, r, c, o = 1, y = 0.03}) => (
  <mesh position={[x, y, z]} rotation-x={-Math.PI / 2} receiveShadow>
    <circleGeometry args={[r, 40]} />
    <meshStandardMaterial color={c} roughness={1} transparent={o < 1} opacity={o} depthWrite={o >= 1} />
  </mesh>
);

// ------------------------------------------------------------------ the cover: the giant tiger over the fields
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.4) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  return (
    <group position={[h.x, -(1 - h.k) * COVER_L * 0.7, h.z]} rotation-y={Math.PI / 2} scale={COVER_L}>
      <Tiger step={h.step} walk={h.walk} roar={h.roar} />
    </group>
  );
};

// ------------------------------------------------------------------ บ้านอุทัยเก่า: the stockade and the first houses
const OldTown: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y < 1250 || t < 2.6) return null;
  // the old town empties as the people move to the river (the market beat); the stockade rots away
  const leave = Y < 1833 ? 0 : Y > 1834 ? 1 : smooth((beatK('market', t) - 0.3) / 0.5);
  if (leave > 0.99 && t > 21) return null;
  return (
    <group>
      <Disc x={UTHAI_KAO[0]} z={UTHAI_KAO[1]} r={STOCKADE_R + 0.6} c="#b59e6c" />
      {Array.from({length: STOCKADE_N}, (_, i) => {
        const k = stockadeK(i, t) * (Y > 1300 ? 1 : 1) * (1 - leave);
        const kk = Y > 1300 ? 1 - leave : k;
        if (kk < 0.02) return null;
        const a = (i / STOCKADE_N) * Math.PI * 2;
        // a gate on the east side
        if (i === 0 || i === 1) return null;
        return <Box key={i} p={[UTHAI_KAO[0] + Math.cos(a) * STOCKADE_R, 0.25 * kk, UTHAI_KAO[1] + Math.sin(a) * STOCKADE_R]} s={[0.12, 0.5 * kk, 0.12]} c="#6b4a2a" />;
      })}
      {OLD_HOUSES.map(([x, z], j) => {
        const k = oldHouseK(j, t, Y) * (j % 2 ? 1 - leave : 1 - leave * 0.4);
        if (k < 0.02) return null;
        return (
          <group key={j} position={[x, 0, z]} rotation-y={j * 0.7} scale={[0.75, 0.75 * k, 0.75]}>
            <StiltHouse c={j % 2 ? '#8a5a36' : '#9a6a42'} roof={j % 3 ? '#7a5a3a' : '#8e6a3a'} />
          </group>
        );
      })}
      {t < 9.4 &&
        Array.from({length: BUILDERS}, (_, i) => {
          const p = builderAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.5}>
              <Villager i={i} step={t * 1.4 + i * 0.3} load={p.carry} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ บ้านสะแกกรัง: ทองดี's family
const Thongdi: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const hk = homeK(t, Y);
  const b = t < 15 ? familyBoatAt(t) : null;
  return (
    <group>
      {hk > 0.02 && Y > 1700 && Y < 1975 && (
        <group position={[THONGDI_HOME[0], 0, THONGDI_HOME[1]]} rotation-y={Math.PI / 2} scale={[0.9, 0.9 * hk, 0.9]}>
          <StiltHouse c="#8a5a36" roof="#6e4a2e" />
        </group>
      )}
      {VILLAGE_HOUSES.map(([x, z], i) => {
        const k = villageK(i, t);
        return k > 0.02 ? (
          <group key={`v${i}`} position={[x, 0, z]} rotation-y={Math.PI / 2 + i * 0.25} scale={[0.85 * k, 0.85 * k, 0.85 * k]}>
            <StiltHouse c={i % 2 ? '#7a4e2e' : '#8a5a36'} roof={i % 2 ? '#5e3e26' : '#6e4a2e'} />
          </group>
        ) : null;
      })}
      {b && (
        <group position={[b.x, 0.03, b.z]} rotation-y={b.rot}>
          <PlankBoat L={1.3} c="#6b4325" canopy="#c9a46a" crew={b.landed ? 0 : 3} paddle={b.landed ? undefined : t} />
        </group>
      )}
      {t < 15 &&
        Array.from({length: FAMILY}, (_, i) => {
          const p = familyAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={i === 3 ? 0.32 : 0.5}>
              <Villager i={i} step={p.moving ? t * 1.4 : 0} load={i === 1} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ 2376: the rice market
const Market: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y < 1832) return null;
  const busy = Y > 1834 ? 0 : 1;
  return (
    <group>
      {STALLS.map(([x, z], j) => {
        const k = stallK(j, t, Y);
        if (k < 0.02 || Y > 1960) return null;
        return (
          <group key={j} position={[x, 0, z]} scale={[1, k, 1]}>
            {[-1, 1].map((sx) => [-1, 1].map((sz) => <Box key={`${sx}${sz}`} p={[sx * 0.18, 0.18, sz * 0.14]} s={[0.03, 0.36, 0.03]} c="#5a3e26" />))}
            <Box p={[0, 0.37, 0]} s={[0.46, 0.03, 0.38]} c={['#d8c9a6', '#c9b07a', '#e8dcc0'][j % 3]} />
            <Box p={[0, 0.12, 0]} s={[0.34, 0.06, 0.26]} c="#c9a46a" />
            <group position={[0, 0, -0.32]} scale={0.38}>
              <Villager i={j + 2} />
            </group>
          </group>
        );
      })}
      {busy > 0 &&
        Array.from({length: RICE_BOATS}, (_, i) => {
          const p = riceBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.03, p.z]} rotation-y={p.rot}>
              <PlankBoat L={1.1} c={i % 2 ? '#6b4325' : '#7d5530'} canopy={i % 3 ? '#b9a06a' : undefined} crew={p.moored ? 1 : 2} paddle={p.moored ? undefined : t} load="#e8dca8" />
            </group>
          ) : null;
        })}
      {busy > 0 &&
        Array.from({length: MOVERS}, (_, i) => {
          const p = moverAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={0.5}>
              <Villager i={i} step={t * 1.4 + i * 0.27} load={i % 3 === 0} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the raft houses on both banks
const Rafts: React.FC<{t: number; Y: number; lit: number}> = ({t, Y, lit}) => (
  <group>
    {RAFTS.map((r) => {
      const k = raftK(r, t, Y);
      if (k < 0.02) return null;
      // the house faces the bank it is moored to; it rides a slow swell
      return (
        <group key={r.i} position={[r.x, 0.09 + Math.sin(t * 1.3 + r.i) * 0.008, r.z]} rotation-y={r.rot + (r.side > 0 ? -Math.PI / 2 : Math.PI / 2)} scale={RAFT_S}>
          <RaftHouse i={r.i} lit={lit * (0.6 + 0.4 * ((r.i * 7) % 5) / 4)} k={k} />
        </group>
      );
    })}
  </group>
);

// ------------------------------------------------------------------ 2449: the royal boats, the crowd, the flags
const Visit: React.FC<{t: number}> = ({t}) => {
  const k = beatK('visit', t);
  if (k < -0.12 || k > 1.12) return null;
  const crowd = smooth((k + 0.1) / 0.15) * (1 - smooth((k - 1.0) / 0.1));
  return (
    <group>
      {Array.from({length: ROYAL_BOATS}, (_, i) => {
        const p = royalBoatAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0.03, p.z]} rotation-y={p.rot}>
            <RoyalBarge L={i === 0 ? 1.5 : 1.15} t={t} lead={i === 0} />
          </group>
        ) : null;
      })}
      {crowd > 0.02 &&
        Array.from({length: BANK_CROWD}, (_, i) => {
          const [x, z] = bankCrowdAt(i);
          return (
            <group key={i} position={[x, 0, z]} rotation-y={Math.PI / 2 + 0.3} scale={0.45 * crowd}>
              <Figure c={CLOTHES[i % 3]} arm={i % 3 === 0 ? Math.sin(t * 3 + i) * 0.4 + 0.6 : undefined} />
            </group>
          );
        })}
      {/* the landing stage, dressed with flags */}
      <Box p={[LANDING[0] - 0.55, 0.06, LANDING[1]]} s={[0.6, 0.08, 0.9]} c="#8a6a44" />
      {crowd > 0.02 &&
        [0, 1, 2].map((i) => (
          <group key={i} position={[LANDING[0] - 0.8, 0, LANDING[1] - 0.4 + i * 0.4]} scale={[1, crowd, 1]}>
            <Box p={[0, 0.5, 0]} s={[0.03, 1.0, 0.03]} c="#e8e0cc" />
            <Flag kind="th" w={0.36} h={0.24} y={0.86} wave={t * 2 + i} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ Khao Sakae Krang: the temple, the stair, the mondop, the pavilion
const Hill: React.FC<{t: number; Y: number; lit: number; terrainH: TH}> = ({t, Y, lit, terrainH}) => {
  const tk = Y < 1832 ? 0 : Y > 1834 ? 1 : smooth(beatK('market', t) / 0.2);
  const mk = mondopK(t, Y);
  const pk = pavilionK(t, Y);
  const uv = unveilK(t, Y);
  const hy = terrainH(HILL[0], HILL[1]);
  const py = terrainH(PAVILION[0], PAVILION[1]);
  const [a, b] = STAIR;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const ya = terrainH(a[0], a[1]);
  const yb = terrainH(b[0], b[1]);
  const sk = Math.min(mk, 1);
  const ck = beatK('statue', t);
  return (
    <group>
      {tk > 0.02 && (
        <group>
          <Viharn pos={[TEMPLE[0], terrainH(TEMPLE[0], TEMPLE[1]), TEMPLE[1]]} k={tk} rot={Math.PI / 2 + 0.4} scale={0.9} />
          {lit > 0.05 && (
            <mesh position={[TEMPLE[0], terrainH(TEMPLE[0], TEMPLE[1]) + 0.5, TEMPLE[1]]}>
              <sphereGeometry args={[0.5, 12, 10]} />
              <meshBasicMaterial color="#ffc85a" toneMapped={false} transparent opacity={lit * 0.3} depthWrite={false} />
            </mesh>
          )}
          {/* the temple floodlit at night */}
          {lit > 0.05 && <pointLight position={[TEMPLE[0] + 1.2, terrainH(TEMPLE[0], TEMPLE[1]) + 1.2, TEMPLE[1] - 0.4]} color="#ffc070" intensity={lit * 3} distance={4} decay={1.5} />}
        </group>
      )}
      {sk > 0.02 && (
        // the long stair up the east face, white with red rails, lit at night
        <group position={[(a[0] + b[0]) / 2, (ya + yb) / 2 + 0.06, (a[1] + b[1]) / 2]} rotation-y={ang}>
          <group rotation-x={-Math.atan2(yb - ya, len)}>
            <Box p={[0, 0, 0]} s={[0.28, 0.06, Math.hypot(len, yb - ya) * sk]} c="#e9e3d6" />
            {[-1, 1].map((s) => (
              <Box key={s} p={[s * 0.15, 0.06, 0]} s={[0.03, 0.08, Math.hypot(len, yb - ya) * sk]} c="#a8402e" />
            ))}
            {lit > 0.05 &&
              Array.from({length: 8}, (_, i) => (
                <mesh key={i} position={[0.17, 0.14, (i / 7 - 0.5) * len]}>
                  <sphereGeometry args={[0.04, 6, 5]} />
                  <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={lit} />
                </mesh>
              ))}
          </group>
        </group>
      )}
      {mk > 0.02 && (
        <group position={[HILL[0], hy - 0.05, HILL[1]]} rotation-y={Math.PI / 2 + 0.3} scale={[1, mk, 1]}>
          <Mondop H={1.0} glow={lit} />
        </group>
      )}
      {/* the mondop and the pavilion floodlit at night, so the crown glows over the town */}
      {mk > 0.02 && lit > 0.05 && <pointLight position={[HILL[0] + 1.0, hy + 1.0, HILL[1] - 0.3]} color="#ffd08a" intensity={lit * 3.5} distance={4} decay={1.5} />}
      {pk > 0.02 && (
        <group position={[PAVILION[0], py - 0.05, PAVILION[1]]} rotation-y={Math.PI / 2 + 0.2}>
          <Pavilion H={0.85} k={pk} unveil={uv} glow={lit * 0.8} />
          {/* the unveiling day: flags on poles round the pavilion */}
          {ck > -0.05 && ck < 1.08 &&
            [0, 1, 2, 3].map((i) => (
              <group key={i} position={[-0.75 + i * 0.5, 0, 0.9]} scale={[1, pk, 1]}>
                <Box p={[0, 0.5, 0]} s={[0.03, 1.0, 0.03]} c="#e8e0cc" />
                <Flag kind={i % 2 ? 'thai' : 'th'} w={0.32} h={0.21} y={0.86} wave={t * 2 + i} />
              </group>
            ))}
        </group>
      )}
      {ck > -0.05 &&
        ck < 1.1 &&
        Array.from({length: CLIMBERS}, (_, i) => {
          const p = climberAt(i, t);
          return p ? (
            <group key={i} position={[p.x, terrainH(p.x, p.z) + 0.1, p.z]} rotation-y={p.rot} scale={0.36}>
              <Villager i={i} step={t * 1.2 + i * 0.3} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ 2534: Huai Kha Khaeng's salt lick and its animals
const Heritage: React.FC<{t: number}> = ({t}) => {
  const k = beatK('heritage', t);
  if (k < -0.12 || k > 1.12) return null;
  const fade = smooth((k + 0.12) / 0.1) * (1 - smooth((k - 1.02) / 0.1));
  return (
    <group scale={[1, Math.max(0.02, fade), 1]}>
      <Disc x={LICK[0]} z={LICK[1]} r={2.4} c="#b9a46a" />
      <Disc x={LICK[0] + 0.4} z={LICK[1] + 0.6} r={0.9} c="#a68e5a" y={0.035} />
      {[0, 1, 2].map((i) => {
        const p = tigerAt(i, t);
        if (!p) return null;
        const s = TIGER_S * (i ? 0.55 : 1);
        return (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={s}>
            <Tiger step={p.step} walk={p.walk} roar={0} />
          </group>
        );
      })}
      {Array.from({length: HERD}, (_, i) => {
        const p = herdAt(i, t);
        if (!p) return null;
        return p.ele ? (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={i === 2 ? 0.2 : 0.3}>
            <Elephant step={Math.sin(p.step)} color="#6f6a66" />
          </group>
        ) : (
          <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={1.1}>
            <Gaur step={p.step} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: longtails at dusk
const Dusk: React.FC<{t: number}> = ({t}) => {
  if (t < STORY.at('rafts')[0] - 0.7) return null;
  return (
    <group>
      {Array.from({length: LONGTAILS}, (_, i) => {
        const p = longtailAt(i, t);
        if (!p || p.fade < 0.02) return null;
        return (
          <group key={i} position={[p.x, 0.03, p.z]} rotation-y={p.rot} scale={[p.fade, p.fade, p.fade]}>
            <LongTail c={['#3a6aa0', '#2f8a5a', '#a8402e', '#d8a83a'][i]} crew={2} roof={i % 2 === 0} wake={0.8} />
          </group>
        );
      })}
    </group>
  );
};

export const UthaiThaniLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => {
  const lit = dusk(t, night);
  // a soft moonlight from behind the hill (west, high) rims its silhouette at night, and a cool fill lifts the dusk; both follow
  // the smooth night ramp, so the light never snaps
  const moon = smooth((lit - 0.3) / 0.5);
  return (
    <group>
      {moon > 0.01 && (
        <>
          <directionalLight position={[-60, 40, 20]} color="#a8c0ff" intensity={moon * 0.9} />
          <hemisphereLight args={['#8ea6d8', '#2c2a36', moon * 0.35]} />
        </>
      )}
      <Hero t={t} />
      <OldTown t={t} Y={Y} />
      <Thongdi t={t} Y={Y} />
      <Market t={t} Y={Y} />
      <Rafts t={t} Y={Y} lit={lit} />
      {t > STORY.at('visit')[0] - 0.8 && t < STORY.at('visit')[1] + 1.2 && <Visit t={t} />}
      <Hill t={t} Y={Y} lit={lit} terrainH={terrainH} />
      {t > STORY.at('heritage')[0] - 0.8 && t < STORY.at('heritage')[1] + 1.0 && <Heritage t={t} />}
      <Dusk t={t} />
    </group>
  );
};
