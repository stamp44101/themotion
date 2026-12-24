// Satun's landmarks and moving things; every position comes from actors.ts (checked by check_story).
import React, {useMemo} from 'react';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {
  BUILDERS, CROWD, ESCORTS, FOSSIL_PEOPLE, GP_BOATS, ISTANA, KAMPUNG, LINERS, OFFICIALS, PARK_PIER, PB_BOATS, PB_LIGHTS, PB_PIER, RETINUE, SAILS,
  SETTLERS, SETTLER_BOATS, SPEEDBOATS, VISITORS, bargeAt, builderAt, crowdK, duskK, escortAt, fadeAfter, fadeIn, flagUpK, gpBoatAt, heroK, istanaK,
  kampungK, kudenK, marketK, shopK, SHOPS, launchAt, litK, mosqueK, officialAt, parkBoatAt, retinueAt, settlerAt, settlerBoatAt, smooth, speedboatAt, trilobiteAt, visitorAt,
} from './actors';
import {
  Box, CLOTHES, Deck, Figure, FlatWater, FossilSlab, INDIGO, Karst, KuDen, Launch, LongTail, Mosque, Parasol, ParkHut, PlankBoat, Speedboat, Spires,
  Shophouse, StiltHouse, Trilobite, UNDYED, WHITE, hash, shapeOf,
} from './models';
import {STORY} from './timeline';
import {ADANG, BAY_KARSTS, FLAG, FOSSIL, FOSSIL_SHORE, HERO_S, ISLANDS, KHAOYAI, KHAOYAI_R, KUDEN, LIPE, MARKET, RAWI, MOSQUE, PARK_HQ, SEA, type P} from './places';

type TH = LandmarkProps['terrainH'];
const SEA_SHAPE = shapeOf(SEA, ISLANDS);
const BRIGHT = ['#f2f2f2', '#e8b030', '#3a6ab0', '#c84a4a', '#2f9a5a', '#e87a9a'];
const SONGKOK = '#22201e';
/** Malay dress for the 19th-century beats: men in white or undyed baju with an indigo or undyed sarong and a songkok; women
 *  in undyed or white with a tudung */
const malay = (i: number) =>
  i % 3 === 2
    ? {c: UNDYED, legs: INDIGO, scarf: i % 2 ? WHITE : '#c8b890'}
    : {c: i % 2 ? WHITE : UNDYED, legs: i % 2 ? INDIGO : '#7a6a4e', cap: SONGKOK};

// ------------------------------------------------------------------ the cover: the giant trilobite crawling north
const Giant: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const g = trilobiteAt(t);
  // it sinks into the bay as it shrinks (never gone in one frame)
  return (
    <group position={[g.x, -(1 - k) * HERO_S * 0.5 - 0.15, g.z]} rotation-y={g.rot} scale={HERO_S * (0.7 + 0.3 * k)}>
      <Trilobite t={t} />
    </group>
  );
};

// ------------------------------------------------------------------ fishing boats under sail before the motor age
const Sails: React.FC<{t: number; Y: number}> = ({t}) => {
  // they leave on the clock at the end of the treaty beat (the counter jumps 2453 -> 2516 between it and the park)
  const k = 1 - smooth((t - STORY.at('treaty')[1] + 1.0) / 1.0);
  if (k < 0.02) return null;
  return (
    <group>
      {SAILS.map(([x, z], i) => (
        <group key={i} position={[x + Math.sin(t * 0.15 + i) * 0.7, 0.04, z + Math.cos(t * 0.12 + i) * 0.5]} rotation-y={1.2 + i} scale={1.8 * k}>
          <PlankBoat L={1.2} c="#5a3a22" crew={2} canopy="#c8a878" />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ the karst islands of the bay and เกาะเขาใหญ่'s spires
const Karsts: React.FC<{terrainH: TH}> = ({terrainH}) => (
  <group>
    {BAY_KARSTS.map(([x, z, r], i) => {
      const h = Math.min(3.4, 0.9 + r * 1.9);
      return (
        <group key={i} position={[x, Math.max(0, terrainH(x, z)) - 0.05, z]}>
          <Karst r={r * 0.85} h={h} seed={i * 3 + 1} />
        </group>
      );
    })}
    {/* เกาะยะระโตดใหญ่ (the bay's largest) carries more towers along its length */}
    {([[-38.6, -17.6, 0.9], [-39.9, -19.0, 0.8], [-40.4, -17.9, 0.6]] as [number, number, number][]).map(([x, z, r], i) => (
      <group key={`y${i}`} position={[x, Math.max(0, terrainH(x, z)) - 0.05, z]}>
        <Karst r={r} h={2.2 + r * 1.2} seed={40 + i} />
      </group>
    ))}
    {/* เกาะเขาใหญ่: a long limestone ridge, ปราสาทหินพันยอด's spires on its south-east face */}
    {[-2.4, -1.2, 0, 1.2, 2.3].map((dz, i) => {
      const x = KHAOYAI[0] + (i === 2 ? -0.1 : 0);
      const z = KHAOYAI[1] + dz;
      return (
        <group key={`k${i}`} position={[x, Math.max(0, terrainH(x, z)) - 0.05, z]}>
          <Karst r={KHAOYAI_R * (i === 2 ? 0.75 : 0.6)} h={i === 2 ? 3.8 : 2.6 + 0.4 * (i % 2)} seed={60 + i} />
        </group>
      );
    })}
    <group position={[FOSSIL[0] - 0.2, Math.max(0, terrainH(FOSSIL[0], FOSSIL[1] - 0.7)), FOSSIL[1] - 0.7]}>
      <Spires r={0.6} h={2.6} n={9} seed={7} />
    </group>
  </group>
);

// ------------------------------------------------------------------ ราว 2351: the settlers' boats and the kampung
const Settle: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const k = fadeIn('settle', t, 1.0) * fadeAfter('settle', t);
  return (
    <group>
      {KAMPUNG.map(([x, z], j) => {
        const hk = kampungK(j, t);
        if (hk < 0.02) return null;
        return (
          <group key={j} position={[x, terrainH(x, z), z]} rotation-y={Math.PI / 2 + (hash(j) - 0.5) * 0.4}>
            <StiltHouse k={hk} i={j} />
          </group>
        );
      })}
      {k > 0.02 &&
        Array.from({length: SETTLER_BOATS}, (_, i) => {
          const p = settlerBoatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={0.55 * k}>
              <PlankBoat L={1.2} c="#5a3a22" crew={3} canopy={i % 2 ? '#a88a58' : undefined} load={i % 2 ? '#c8a868' : undefined} paddle={p.paddle ? t + i : undefined} />
            </group>
          );
        })}
      {k > 0.02 &&
        Array.from({length: SETTLERS}, (_, i) => {
          const s = settlerAt(i, t);
          if (!s) return null;
          const d = malay(i);
          return (
            <group key={i} position={[s.x, terrainH(s.x, s.z), s.z]} rotation-y={s.rot} scale={0.28}>
              <Figure c={d.c} legs={d.legs} cap={d.cap} scarf={d.scarf} step={t * 1.5 + i * 0.4} />
              {s.carry && <Box p={[0, 1.08, 0]} s={[0.12, 0.1, 0.6]} c="#a8844e" />}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2386: the raja's barge, retinue and istana
const Raja: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const k = fadeIn('raja', t, 1.0) * fadeAfter('raja', t);
  const ik = istanaK(t);
  const b = bargeAt(t);
  return (
    <group>
      {ik > 0.02 && (
        <group position={[ISTANA[0], terrainH(ISTANA[0], ISTANA[1]), ISTANA[1]]} rotation-y={0.3}>
          <StiltHouse k={ik} big i={2} />
        </group>
      )}
      {b && k > 0.02 && (
        <group position={[b.x, 0.04, b.z]} rotation-y={b.rot} scale={0.62 * k}>
          <PlankBoat L={1.8} c="#6a3a1e" crew={8} canopy="#d8b040" paddle={b.rowing ? t : undefined} />
          <group position={[0, 0.12, -0.1]} scale={0.6}>
            <Parasol c="#e8c030" h={1.3} />
          </group>
        </group>
      )}
      {k > 0.02 &&
        Array.from({length: ESCORTS}, (_, i) => {
          const p = escortAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={0.55 * k}>
              <PlankBoat L={1.3} c="#5a3a22" crew={5} paddle={p.rowing ? t + i : undefined} />
            </group>
          );
        })}
      {k > 0.02 &&
        Array.from({length: RETINUE}, (_, i) => {
          const p = retinueAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28}>
              <Figure c={i === 0 ? '#e8c860' : i < 5 ? WHITE : UNDYED} legs={i === 0 ? '#a8802a' : INDIGO} cap={SONGKOK} step={p.walking ? t * 1.5 + i * 0.4 : 0} />
              {(i === 0 || i === 3) && <Parasol c="#e8c030" h={1.5} />}
            </group>
          );
        })}
      {k > 0.02 &&
        LINERS.map(([x, z], i) => {
          const d = malay(i + 1);
          return (
            <group key={i} position={[x, terrainH(x, z), z]} rotation-y={i % 2 ? Math.PI / 2 : -Math.PI / 2} scale={0.27 * k}>
              <Figure c={d.c} legs={d.legs} cap={d.cap} scarf={d.scarf} arm={i % 3 === 0 ? Math.max(0, Math.sin(t * 5 + i)) * 0.8 : undefined} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ คฤหาสน์กูเด็น, its flag, the builders and the treaty
const flagKind = (Y: number): 'th' | 'thai' => (Y < 1917 ? 'th' : 'thai');
const Mansion: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const k = kudenK(t);
  const bk = fadeIn('kuden', t, 0.8) * fadeAfter('kuden', t);
  const ky = terrainH(KUDEN[0], KUDEN[1]);
  const fy = terrainH(FLAG[0], FLAG[1]);
  const f = flagUpK(t);
  return (
    <group>
      <group position={[KUDEN[0], ky, KUDEN[1]]}>
        <KuDen k={k} t={t} />
      </group>
      {k > 0.9 && (
        <group position={[FLAG[0], fy, FLAG[1]]}>
          <Box p={[0, 0.05, 0]} s={[0.24, 0.1, 0.24]} c="#cfc4ae" />
          <Box p={[0, 0.85, 0]} s={[0.03, 1.7, 0.03]} c="#e8e2d2" />
          {f > 0.02 && <FlagCloth kind={flagKind(Y)} y={0.25 + 1.35 * f} t={t} />}
        </group>
      )}
      {bk > 0.02 && (
        <group position={[KUDEN[0] + 1.3, terrainH(KUDEN[0] + 1.3, KUDEN[1] - 0.2), KUDEN[1] - 0.2]}>
          <Box p={[0, 0.06, 0]} s={[0.4, 0.12, 0.25]} c="#a8844e" />
          <Box p={[0.05, 0.15, 0]} s={[0.3, 0.06, 0.2]} c="#b8562e" />
        </group>
      )}
      {bk > 0.02 &&
        Array.from({length: BUILDERS}, (_, i) => {
          const p = builderAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * bk}>
              <Figure c={i % 2 ? WHITE : UNDYED} legs={INDIGO} hat={i % 3 === 0 ? '#c8a868' : undefined} cap={i % 3 === 0 ? undefined : SONGKOK} step={t * 1.6 + i} />
              {p.carry && <Box p={[0, 1.08, 0]} s={[0.1, 0.08, 0.7]} c={i % 2 ? '#b8562e' : '#a8844e'} />}
            </group>
          );
        })}
    </group>
  );
};
/** the Siamese flag of the day: the white-elephant flag (ธงช้างเผือก) to 2459, the tricolour after */
const FlagCloth: React.FC<{kind: 'th' | 'thai'; y: number; t: number}> = ({kind, y, t}) => {
  const w = 0.4;
  const h = 0.26;
  return (
    <group position={[0, y, w / 2]} rotation-y={Math.PI / 2 + Math.sin(t * 2.5) * 0.15}>
      {kind === 'th' ? (
        <group>
          <Box p={[0, 0, 0]} s={[w, h, 0.01]} c="#c8102e" />
          <Box p={[0, -h * 0.02, 0]} s={[w * 0.42, h * 0.32, 0.02]} c="#f8f6f0" />
          <Box p={[w * 0.24, -h * 0.02, 0]} s={[w * 0.14, h * 0.2, 0.02]} c="#f8f6f0" />
          {[-0.14, -0.02, 0.1].map((x) => (
            <Box key={x} p={[w * x, -h * 0.24, 0]} s={[w * 0.06, h * 0.2, 0.02]} c="#f8f6f0" />
          ))}
        </group>
      ) : (
        ['#c8102e', '#f4f2ec', '#2a2a7a', '#f4f2ec', '#c8102e'].map((c, i) => (
          <Box key={i} p={[0, h / 2 - [0.5, 1.5, 3, 4.5, 5.5][i] * (h / 6), 0]} s={[w, (i === 2 ? 2 : 1) * (h / 6), 0.01]} c={c} />
        ))
      )}
    </group>
  );
};
const Treaty: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const l = launchAt(t);
  const lk = fadeIn('treaty', t, 1.0) * fadeAfter('treaty', t);
  const ck = crowdK(t);
  return (
    <group>
      {l && lk > 0.02 && (
        <group position={[l.x, 0.04, l.z]} rotation-y={l.rot} scale={0.6 * lk}>
          <Launch t={t} smoke={l.moving ? 1 : 0.4} flag="th" />
        </group>
      )}
      {lk > 0.02 &&
        Array.from({length: OFFICIALS}, (_, i) => {
          const p = officialAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * lk}>
              <Figure c={WHITE} legs="#2a2a3a" hat={i === 0 ? WHITE : undefined} step={p.walking ? t * 1.6 + i * 0.5 : 0} />
            </group>
          );
        })}
      {ck > 0.02 &&
        CROWD.map(([x, z], i) => {
          const d = malay(i);
          return (
            <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.PI + (hash(i) - 0.5) * 0.6} scale={0.27 * ck}>
              <Figure c={d.c} legs={d.legs} cap={d.cap} scarf={d.scarf} arm={i % 4 === 0 ? Math.max(0, Math.sin(t * 4 + i)) * 0.7 : undefined} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the mosque (rises in the grow beat)
const MosqueAt: React.FC<{Y: number; terrainH: TH}> = ({Y, terrainH}) => {
  const k = mosqueK(Y);
  if (k < 0.02) return null;
  return (
    <group position={[MOSQUE[0], terrainH(MOSQUE[0], MOSQUE[1]), MOSQUE[1]]}>
      <Mosque k={k} />
    </group>
  );
};

// ------------------------------------------------------------------ 2517: อุทยานแห่งชาติตะรุเตา
const Tarutao: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const k = fadeIn('tarutao', t, 1.0) * fadeAfter('tarutao', t);
  // the park's pier and office are built in the beat (on the clock), not on the years the counter jumps over
  const pier = smooth((t - STORY.at('tarutao')[0] + 0.3) / 1.2);
  const b = parkBoatAt(t);
  return (
    <group>
      {pier > 0.02 && <Deck a={PARK_PIER[0]} b={PARK_PIER[1]} w={0.32} k={pier} />}
      {pier > 0.02 && (
        <group position={[PARK_HQ[0], terrainH(PARK_HQ[0], PARK_HQ[1]), PARK_HQ[1]]} rotation-y={-Math.PI / 2} scale={pier}>
          <ParkHut />
        </group>
      )}
      {b && k > 0.02 && (
        <group position={[b.x, 0.04, b.z]} rotation-y={b.rot} scale={0.8 * k}>
          <LongTail c="#2a7a5a" crew={b.moving ? 6 : 1} roof wake={b.moving ? 1 : 0} />
        </group>
      )}
      {k > 0.02 &&
        Array.from({length: VISITORS}, (_, i) => {
          const v = visitorAt(i, t);
          if (!v) return null;
          const onDeck = v.x < PARK_PIER[0][0] - 0.05;
          const y = onDeck ? 0.33 : terrainH(v.x, v.z);
          return (
            <group key={i} position={[v.x, y, v.z]} rotation-y={v.rot} scale={0.28 * k}>
              <Figure c={i === 0 ? '#5a6a3a' : BRIGHT[i % 6]} legs={i === 0 ? '#4a5a32' : undefined} hat={i === 0 ? '#5a6a3a' : i % 4 === 1 ? '#e8d8a8' : undefined} step={v.walking ? t * 1.5 + i * 0.4 : 0} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ ปากบารา: the pier, the speedboats, the moored longtails
const PakBara: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const pier = smooth((Y - 1975) / 4);
  const k = fadeIn('islands', t, 1.0) * fadeAfter('islands', t);
  return (
    <group>
      {pier > 0.02 && <Deck a={PB_PIER[0]} b={PB_PIER[1]} w={0.5} k={pier} c="#b8b4a8" />}
      {pier > 0.02 &&
        PB_BOATS.map(([x, z], i) => (
          <group key={i} position={[x, 0.04, z]} rotation-y={0.4 + i * 1.3} scale={0.8 * pier}>
            <LongTail c={BRIGHT[(i + 1) % 6]} crew={0} roof />
          </group>
        ))}
      {k > 0.02 &&
        Array.from({length: SPEEDBOATS}, (_, i) => {
          const p = speedboatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={1.6 * k}>
              <Speedboat wake={p.moving ? 1 : 0} />
            </group>
          );
        })}
      {/* หมู่เกาะอาดัง–ราวี–หลีเป๊ะ at the tile's edge on their bearings: อาดัง and ราวี high and forested, หลีเป๊ะ low with
          its white beach */}
      <FarIsland at={ADANG} r={1.5} h={2.5} seed={1} />
      <FarIsland at={RAWI} r={1.2} h={2.0} seed={2} />
      <FarIsland at={LIPE} r={0.8} h={0.6} seed={3} beach />
    </group>
  );
};

/** a far island: a forested mound (or a low cay with a beach), matte */
const FarIsland: React.FC<{at: P; r: number; h: number; seed: number; beach?: boolean}> = ({at, r, h, seed, beach}) => (
  <group position={[at[0], 0, at[1]]} rotation-y={seed * 1.3}>
    <mesh position={[0, 0.06, 0]} scale={[r * 1.25, 0.18, r * 0.95]}>
      <sphereGeometry args={[1, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color={beach ? '#f0e6c8' : '#d8cca8'} roughness={0.95} />
    </mesh>
    <mesh position={[0, 0.1, 0]} scale={[r * 1.05, h, r * 0.8]}>
      <sphereGeometry args={[1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#3f7a34" roughness={0.95} flatShading />
    </mesh>
    {!beach && (
      <mesh position={[r * 0.3, 0.1, -r * 0.1]} scale={[r * 0.55, h * 1.18, r * 0.5]}>
        <sphereGeometry args={[1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#386e2e" roughness={0.95} flatShading />
      </mesh>
    )}
  </group>
);

// ------------------------------------------------------------------ the town's shophouses and market (the grow beat)
const Shops: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => (
  <group>
    {SHOPS.map((s, j) => {
      const k = shopK(j, t);
      if (k < 0.02) return null;
      return (
        <group key={j} position={[s.x, terrainH(s.x, s.z), s.z]} rotation-y={s.rot}>
          <Shophouse k={k} i={j} />
        </group>
      );
    })}
    {marketK(t) > 0.02 && (
      <group position={[MARKET[0], terrainH(MARKET[0], MARKET[1]), MARKET[1]]} scale={[1, marketK(t), 1]}>
        {[-0.6, -0.2, 0.2, 0.6].map((x) => [-0.3, 0.3].map((z) => <Box key={`${x}${z}`} p={[x, 0.2, z]} s={[0.05, 0.4, 0.05]} c="#cfc4ae" />))}
        <HipRoof w={1.6} l={0.9} h={0.3} y={0.4} color="#8a5a3a" />
      </group>
    )}
  </group>
);

// ------------------------------------------------------------------ the payoff and the finale: the fossil, the longtails, lights
const Geopark: React.FC<{t: number; Y: number; night: number; terrainH: TH}> = ({t, Y, night, terrainH}) => {
  const pk = fadeIn('geopark', t, 1.2);
  const d = Math.max(duskK(t), night);
  const fx = FOSSIL[0];
  const fz = FOSSIL[1];
  const face = Math.atan2(FOSSIL_SHORE[0] - fx, FOSSIL_SHORE[1] - fz);
  const lit = litK(Y) * d;
  // the longtails come with the tourists (from the grow beat, when the counter moves slowly)
  const bk = smooth((Y - 1985) / 4);
  return (
    <group>
      {/* the trilobite in the rock face of the fossil bay (it is there all along; the visitors come in the payoff) */}
      <group position={[fx, terrainH(fx, fz), fz]} rotation-y={face}>
        <group scale={0.8}>
          <FossilSlab />
        </group>
      </group>
      {pk > 0.02 &&
        FOSSIL_PEOPLE.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.atan2(fx - x, fz - z)} scale={0.27 * pk}>
            <Figure c={i === 0 ? '#2e6a3e' : BRIGHT[i % 6]} scarf={i % 4 === 2 ? '#e8e0d0' : undefined} arm={i === 0 ? 0.7 + 0.2 * Math.sin(t * 2) : undefined} step={Math.sin(t + i) * 0.05} />
          </group>
        ))}
      {/* the longtails' lamps and the visitors' torches warm the fossil bay's rock at dusk */}
      {d > 0.05 && Y > 1985 && (
        <pointLight position={[FOSSIL_SHORE[0] + 0.6, 1.1, FOSSIL_SHORE[1] + 0.6]} color="#ffb468" intensity={6 * d} distance={7} decay={1.6} />
      )}
      {bk > 0.02 &&
        Array.from({length: GP_BOATS}, (_, i) => {
          const p = gpBoatAt(i, t);
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={0.8 * bk}>
              <LongTail c={BRIGHT[(i + 2) % 6]} crew={p.moving ? 4 : 0} roof wake={p.moving ? 0.8 : 0} />
              {d > 0.3 && (
                <mesh position={[0, 0.5, 0.2]} scale={0.04 + 0.03 * d}>
                  <sphereGeometry args={[1, 8, 6]} />
                  <meshBasicMaterial color="#ffd890" toneMapped={false} />
                </mesh>
              )}
            </group>
          );
        })}
      {lit > 0.02 &&
        PB_LIGHTS.map(([x, z], j) => {
          const s = (0.22 + 0.12 * hash(j * 7 + 3)) * lit;
          if (s < 0.02) return null;
          return (
            <mesh key={j} position={[x, terrainH(x, z) + 0.12, z]} scale={[s * 1.4, s * 0.8, s]}>
              <boxGeometry />
              <meshBasicMaterial color={['#ffd890', '#ffc070', '#fff0c0'][j % 3]} toneMapped={false} />
            </mesh>
          );
        })}
    </group>
  );
};

export const SatunLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => {
  const sea = useMemo(() => SEA_SHAPE, []);
  return (
    <group>
      <FlatWater shape={sea} />
      <Giant t={t} />
      <Sails t={t} Y={Y} />
      <Karsts terrainH={terrainH} />
      <Settle t={t} terrainH={terrainH} />
      <Raja t={t} terrainH={terrainH} />
      <Mansion t={t} Y={Y} terrainH={terrainH} />
      <Treaty t={t} terrainH={terrainH} />
      <MosqueAt Y={Y} terrainH={terrainH} />
      <Shops t={t} terrainH={terrainH} />
      <Tarutao t={t} terrainH={terrainH} />
      <PakBara t={t} Y={Y} />
      <Geopark t={t} Y={Y} night={night} terrainH={terrainH} />
    </group>
  );
};
void CLOTHES;
