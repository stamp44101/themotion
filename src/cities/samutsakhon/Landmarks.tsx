// Samut Sakhon's landmarks and moving things; every position comes from actors.ts (checked by check_story).
import React, {useMemo} from 'react';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {
  BOUGH, CARS, DIGGERS, DUSK_MOUNDS, DUSK_RAKER, ESCORTS, FISH_PORTERS, GODOWN, HEAPS, HERO_ROT, JETTY, MOORED, MOUND_R, OUTBOUND,
  PANS, PASSENGERS, PORTERS, RAIL_L, RAKER_AT, ROAD_CARS, SAILS, SALT_BOATS, SALT_RAKERS, SHEDS, TC_JETTY, WINDMILLS, along, arrivingJunk, secondJunk, STOCKADE, STOCKADE_R, STOCKADE_POSTS, postK, hallK,
  bargeAt, carAt, crustK, digFront, digK, diggerAt, duskK, escortAt, fadeAfter, fadeIn, ferryAt, ferryK, fishPorterAt, fleetK, heapK, heroK,
  moundK, outboundAt, passengerAt, porterAt, rakeK, roadCarAt, saltBoatAt, saltK, smooth, trackTo, trainAt, trawlerAt, waterTo,
} from './actors';
import {
  Box, CLOTHES, Coach, Deck, FlatWater, Figure, INDIGO, Junk, Loco, LongTail, PlankBoat, Raker, RoyalBarge, SALT, SEA_C, SaltMound, Shed,
  Shophouse, Trawler, UNDYED, WHITE, Windmill, hash, shapeOf,
} from './models';
import {CUT, FORT, HERO_AT, HERO_S, MARKET, MOUND_RX, RAIL, SEA, STATION, type P} from './places';

type TH = LandmarkProps['terrainH'];
const SEA_SHAPE = shapeOf(SEA);
const BRIGHT = ['#f2f2f2', '#e8b030', '#3a6ab0', '#c84a4a', '#2f9a5a', '#e87a9a'];
const HULLS = ['#2a5a9a', '#c83a2a', '#2f8a6a', '#3a6ab0', '#e8b030', '#8a3a6a'];
const mix = (a: string, b: string, u: number) => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - u) + ((pb >> s) & 255) * u);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
};

// ------------------------------------------------------------------ the cover: the giant raker and his mound of salt
const Giant: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const sink = 1 - k;
  const m = moundK(t);
  const my = terrainH(HERO_AT[0], HERO_AT[1]);
  const ry = terrainH(RAKER_AT[0], RAKER_AT[1]);
  return (
    <group>
      {/* the mound spreads flat into the pans as it sinks (never gone in one frame) */}
      <group position={[HERO_AT[0], my - sink * MOUND_R * 0.6, HERO_AT[1]]} scale={[MOUND_RX * (1 + 0.2 * sink), MOUND_R * 1.7 * m * k, MOUND_R * (1 + 0.2 * sink)]}>
        <SaltMound />
      </group>
      <group position={[RAKER_AT[0], ry - sink * HERO_S * 1.1, RAKER_AT[1]]} rotation-y={HERO_ROT} scale={HERO_S * (0.7 + 0.3 * k)}>
        <Raker rake={rakeK(t)} reach={0.5} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ sails on the bay before the motor age
const Sails: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = 1 - smooth((Y - 1925) / 12);
  if (k < 0.02) return null;
  return (
    <group>
      {SAILS.map(([x, z], i) => (
        <group key={i} position={[x + Math.sin(t * 0.15 + i) * 0.8, 0.12, z + Math.cos(t * 0.12 + i) * 0.5]} rotation-y={0.4 + i} scale={1.4 * k}>
          <Junk sailC={i % 2 ? '#c8a878' : '#b8582e'} />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2091: บ้านท่าจีน, junks and porters
const Port: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const k = fadeIn('port', t, 1.0) * fadeAfter('port', t);
  const jetty = smooth((Y - 1541) / 2);
  const j = arrivingJunk(t);
  const j2 = secondJunk(t);
  const gy = terrainH(GODOWN[0], GODOWN[1]);
  const hall = hallK(Y);
  const sy = terrainH(STOCKADE[0], STOCKADE[1]);
  return (
    <group>
      {/* สาครบุรี raised: the stockade's posts go up in turn round the governor's hall */}
      {Array.from({length: STOCKADE_POSTS}, (_, i) => {
        const h = postK(i, Y);
        if (h < 0.02) return null;
        const a = (i / STOCKADE_POSTS) * Math.PI * 2;
        if (Math.abs(a - Math.PI * 0.5) < 0.2) return null; // the gate faces the landing (south)
        const x = STOCKADE[0] + Math.cos(a) * STOCKADE_R;
        const z = STOCKADE[1] + Math.sin(a) * STOCKADE_R;
        return <Box key={i} p={[x, sy + 0.15 * h, z]} s={[0.05, 0.3 * h, 0.05]} c="#7a5a38" />;
      })}
      {hall > 0.02 && (
        <group position={[STOCKADE[0], sy, STOCKADE[1]]} rotation-y={0.3} scale={hall}>
          <Box p={[0, 0.1, 0]} s={[0.46, 0.2, 0.3]} c="#9a7650" />
          <HipRoof w={0.56} l={0.38} h={0.22} y={0.2} color="#5a3a26" />
        </group>
      )}
      {jetty > 0.02 && <Deck a={JETTY[0]} b={JETTY[1]} w={0.3} k={jetty} />}
      {k > 0.02 && (
        <group>
          {MOORED.map((m, i) => (
            <group key={i} position={[m.x, 0.12, m.z]} rotation-y={m.rot} scale={0.5 * k}>
              <Junk sail={0.25} sailC={i ? '#c8a878' : '#b8582e'} />
            </group>
          ))}
          <group position={[j.x, 0.12, j.z]} rotation-y={j.rot} scale={0.5 * k}>
            <Junk sail={j.sail} />
          </group>
          <group position={[j2.x, 0.12, j2.z]} rotation-y={j2.rot} scale={0.5 * k}>
            <Junk sail={j2.sail} sailC="#a84a2a" />
          </group>
          <group position={[GODOWN[0], gy, GODOWN[1]]} rotation-y={0.5} scale={[k, k, k]}>
            <Box p={[0, 0.2, 0]} s={[0.9, 0.4, 0.55]} c="#8a6a48" />
            <HipRoof w={1.0} l={0.66} h={0.3} y={0.4} color="#6a4a32" />
          </group>
          {Array.from({length: PORTERS}, (_, i) => {
            const p = porterAt(i, t);
            return (
              <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * k}>
                <Figure c={CLOTHES[i % 5]} step={t * 1.6 + i * 0.37} hat={i % 3 === 0 ? '#c8a868' : undefined} />
                {/* the shoulder pole and its two loads */}
                <Box p={[0, 0.82, 0]} s={[0.04, 0.04, 0.9]} c="#8a6a40" />
                {p.loaded &&
                  [-1, 1].map((s) => (
                    <Box key={s} p={[0, 0.58, s * 0.42]} s={[0.22, 0.22, 0.2]} c={i % 2 ? '#a8783a' : '#c8a878'} />
                  ))}
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2247: the royal barge at โคกขาม
const Barge: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const k = fadeIn('barge', t, 1.0) * fadeAfter('barge', t);
  if (k < 0.02) return null;
  const b = bargeAt(t);
  const by = terrainH(BOUGH.x, BOUGH.z);
  return (
    <group>
      {/* the tree whose bough hangs over the bend */}
      <group position={[BOUGH.x, by, BOUGH.z]} rotation-y={BOUGH.rot + Math.PI / 2} scale={0.6 * k}>
        <mesh position={[0, 0.45, 0]} rotation-z={0.5}>
          <cylinderGeometry args={[0.05, 0.08, 1.0, 6]} />
          <meshStandardMaterial color="#5a4028" />
        </mesh>
        <mesh position={[-0.35, 0.82, 0]} scale={[0.55, 0.35, 0.5]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#3e7a34" roughness={0.9} />
        </mesh>
      </group>
      {b && (
        <group position={[b.x, 0.1, b.z]} rotation-y={b.rot} scale={0.62 * k}>
          <RoyalBarge paddle={b.paddle ? t : undefined} broken={b.broken} />
        </group>
      )}
      {Array.from({length: ESCORTS}, (_, i) => {
        const e = escortAt(i, t);
        if (!e) return null;
        return (
          <group key={i} position={[e.x, 0.1, e.z]} rotation-y={e.rot} scale={0.55 * k}>
            <PlankBoat L={1.2} c="#7a2a22" crew={5} paddle={e.paddle ? t + i : undefined} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2248: คลองมหาชัย dug west from โคกขาม
const SEG = 1.0;
const Canal: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const front = digFront(t);
  if (front <= 0.02) return null;
  const water = waterTo(t);
  const k = digK(t);
  const [a, b] = CUT;
  const rot = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const n = Math.ceil(front / SEG);
  return (
    <group>
      {Array.from({length: n}, (_, i) => {
        const d0 = i * SEG;
        const d1 = Math.min(front, d0 + SEG);
        const wet = Math.max(0, Math.min(d1, water) - d0);
        const dry = d1 - d0 - wet;
        const m = along(CUT, (d0 + d1) / 2);
        const y = terrainH(m.x, m.z);
        const pw = along(CUT, d0 + wet / 2);
        const pd = along(CUT, d0 + wet + dry / 2);
        return (
          <group key={i}>
            {wet > 0.01 && (
              <mesh position={[pw.x, y + 0.035, pw.z]} rotation-y={rot}>
                <boxGeometry args={[0.8, 0.03, wet + 0.02]} />
                <meshStandardMaterial color={SEA_C} roughness={0.62} metalness={0.05} />
              </mesh>
            )}
            {dry > 0.01 && (
              <mesh position={[pd.x, y + 0.02, pd.z]} rotation-y={rot}>
                <boxGeometry args={[0.8, 0.03, dry + 0.02]} />
                <meshStandardMaterial color="#6a5038" roughness={0.95} />
              </mesh>
            )}
            {/* spoil banks of dug earth either side while the dig goes on */}
            {k > 0.02 &&
              [-1, 1].map((s) => {
                const q = along(CUT, (d0 + d1) / 2);
                return (
                  <mesh key={s} position={[q.x + Math.cos(rot) * s * 0.62, y, q.z - Math.sin(rot) * s * 0.62]} rotation-y={rot} scale={[0.22, 0.12 * k, (d1 - d0) * 0.5]}>
                    <sphereGeometry args={[1, 8, 5]} />
                    <meshStandardMaterial color="#7a5a3a" roughness={0.95} />
                  </mesh>
                );
              })}
          </group>
        );
      })}
      {k > 0.02 &&
        Array.from({length: DIGGERS}, (_, i) => {
          const p = diggerAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * k}>
              <Figure c={CLOTHES[(i + 2) % 5]} arm={p.dig ? 0.5 + 0.5 * Math.sin(t * 5 + i) : 0.1} hat={i % 4 === 0 ? '#c8a868' : undefined} />
              {/* a hoe swung into the bank */}
              {p.dig && (
                <mesh position={[0.2, 0.7, 0.2]} rotation-x={0.6 + 0.6 * Math.sin(t * 5 + i)}>
                  <cylinderGeometry args={[0.025, 0.025, 0.8, 4]} />
                  <meshStandardMaterial color="#8a6a40" />
                </mesh>
              )}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the salt pans, windmills, rakers, salt boats
const BRINE = '#5f9aa6';
const DUSK_PAN = '#ff9e6e';
const Salt: React.FC<{t: number; Y: number; night: number; terrainH: TH}> = ({t, Y, night, terrainH}) => {
  const d = duskK(t);
  // the pans hold the last light: a warm glow that grows as the scene darkens (self-lit, so the finale is not black)
  const glow = d * (0.22 + 0.5 * night);
  const sk = saltK(t);
  const mills = smooth((Y - 1792) / 6);
  return (
    <group>
      {PANS.map((p, i) => {
        const k = smooth((Y - p.year) / 6);
        if (k < 0.02) return null;
        const c = mix(mix(BRINE, SALT, crustK(p, t) * 0.85), DUSK_PAN, d * 0.72);
        const y = terrainH(p.x, p.z);
        return (
          <mesh key={i} position={[p.x, y + 0.025, p.z]} scale={[p.w * (0.4 + 0.6 * k), 1, p.d * (0.4 + 0.6 * k)]}>
            <boxGeometry args={[1, 0.03, 1]} />
            <meshStandardMaterial color={c} roughness={0.7} emissive={DUSK_PAN} emissiveIntensity={glow} />
          </mesh>
        );
      })}
      {mills > 0.02 &&
        WINDMILLS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={0.5 + i * 0.3} scale={0.9 * mills}>
            <Windmill spin={t * (1.6 + 0.2 * (i % 3)) + i} />
          </group>
        ))}
      {HEAPS.map(([x, z], j) => {
        const k = heapK(j, Y);
        if (k < 0.02) return null;
        return (
          <group key={j} position={[x, terrainH(x, z), z]} scale={[0.32 * k, 0.4 * k, 0.32 * k]}>
            <SaltMound c={mix(SALT, '#f8d8c0', d * 0.6)} glow={glow * 0.8} />
          </group>
        );
      })}
      {sk > 0.02 &&
        SALT_RAKERS.map((r, i) => (
          <group key={i} position={[r.x, terrainH(r.x, r.z), r.z]} rotation-y={r.rot} scale={0.34 * sk}>
            <Raker rake={Math.sin(t * 3.4 + i * 1.3)} c={i % 3 === 1 ? UNDYED : INDIGO} />
          </group>
        ))}
      {sk > 0.02 &&
        Array.from({length: SALT_BOATS}, (_, i) => {
          const p = saltBoatAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, 0.1, p.z]} rotation-y={p.rot} scale={0.55 * sk}>
              <PlankBoat L={1.2} crew={2} load={SALT} paddle={t + i} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ ป้อมวิเชียรโชฎก (Rama III, 2370) by the river
const Fort: React.FC<{Y: number; terrainH: TH}> = ({Y, terrainH}) => {
  const k = smooth((Y - 1826) / 3);
  if (k < 0.02) return null;
  const y = terrainH(FORT[0], FORT[1]);
  return (
    <group position={[FORT[0], y, FORT[1]]} rotation-y={0.35} scale={[1, k, 1]}>
      {[[0, -0.35, 0.9, 0.08], [0, 0.35, 0.9, 0.08], [-0.45, 0, 0.08, 0.78], [0.45, 0, 0.08, 0.78]].map(([x, z, w, l], i) => (
        <Box key={i} p={[x, 0.11, z]} s={[w, 0.22, l]} c="#ece6d8" />
      ))}
      {[-0.25, 0, 0.25].map((x) => (
        <Box key={x} p={[x, 0.25, 0.42]} s={[0.05, 0.05, 0.18]} c="#2a2a2a" />
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ the Tha Chin line, the station, the ferry
const Rail: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const to = trackTo(Y);
  const st = smooth((Y - 1903.5) / 1.2);
  const tr = trainAt(t, Y);
  const tk = fadeIn('rail', t, 0.4) * fadeAfter('rail', t);
  const fk = ferryK(Y);
  const f = ferryAt(t);
  const segs = useMemo(() => {
    const out: {x: number; z: number; rot: number; len: number; d: number}[] = [];
    for (let d = 0; d < RAIL_L; d += 1.0) {
      const len = Math.min(1.0, RAIL_L - d);
      const p = along(RAIL, d + len / 2);
      out.push({x: p.x, z: p.z, rot: p.rot, len, d});
    }
    return out;
  }, []);
  return (
    <group>
      {to > 0.02 &&
        segs.map((s, i) => {
          if (s.d > to) return null;
          const len = Math.min(s.len, to - s.d);
          const p = along(RAIL, s.d + len / 2);
          const y = terrainH(p.x, p.z);
          return (
            <group key={i} position={[p.x, y, p.z]} rotation-y={s.rot}>
              <Box p={[0, 0.03, 0]} s={[0.4, 0.06, len + 0.02]} c="#8a8276" />
              {[-1, 1].map((sd) => (
                <Box key={sd} p={[sd * 0.1, 0.075, 0]} s={[0.025, 0.03, len + 0.02]} c="#4a4440" />
              ))}
            </group>
          );
        })}
      {st > 0.02 && (
        <group position={[STATION[0], terrainH(STATION[0], STATION[1]), STATION[1]]} rotation-y={Math.atan2(RAIL[3][0] - RAIL[2][0], RAIL[3][1] - RAIL[2][1])}>
          <group scale={[1, st, 1]}>
            <Box p={[0.45, 0.22, 0]} s={[0.4, 0.44, 1.2]} c="#e8d8b8" />
            <HipRoof w={0.6} l={1.4} h={0.26} y={0.44} color="#8a3a2a" />
            <Box p={[0.18, 0.05, 0]} s={[0.12, 0.1, 1.4]} c="#b8ae9a" />
          </group>
        </group>
      )}
      {tr && tk > 0.02 &&
        Array.from({length: CARS}, (_, j) => {
          const c = carAt(j, tr.head);
          return (
            <group key={j} position={[c.x, terrainH(c.x, c.z) + 0.06, c.z]} rotation-y={c.rot} scale={0.85 * tk}>
              {j === 0 ? <Loco t={t} smoke={tr.moving ? 1 : 0.35} /> : <Coach c={j % 2 ? '#8a4a2a' : '#6a3a2a'} />}
            </group>
          );
        })}
      {tk > 0.02 &&
        Array.from({length: PASSENGERS}, (_, i) => {
          const p = passengerAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * tk}>
              <Figure c={CLOTHES[(i + 1) % 5]} step={p.walking ? t * 1.6 + i * 0.4 : 0} hat={i % 3 === 0 ? '#e8e0c8' : undefined} />
            </group>
          );
        })}
      {fk > 0.02 && <Deck a={TC_JETTY[0]} b={TC_JETTY[1]} w={0.3} k={fk} />}
      {fk > 0.02 && (
        <group position={[f.x, 0.1, f.z]} rotation-y={f.rot} scale={0.55 * fk}>
          <LongTail c={Y < 1960 ? '#7a5a3a' : '#2a7a9a'} crew={4} roof wake={f.moving ? 0.8 : 0} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the market, the fish landing and the fleet
const Fleet: React.FC<{t: number; Y: number; night: number; terrainH: TH}> = ({t, Y, night, terrainH}) => {
  const fk = fleetK(Y);
  const lit = Math.max(night, duskK(t));
  const pk = fadeIn('fleet', t, 0.8) * fadeAfter('fleet', t);
  const mk = smooth((Y - 1905) / 4);
  return (
    <group>
      {/* ตลาดมหาชัย: rows of market sheds behind the landing */}
      {mk > 0.02 &&
        [0, 1, 2].map((i) => (
          <group key={i} position={[MARKET[0] + 0.15 + i * 0.12, terrainH(MARKET[0], MARKET[1]), MARKET[1] - 0.35 - i * 0.4]} rotation-y={0.8}>
            <Shed w={0.5} l={1.1} c={i % 2 ? '#7a7a72' : '#8a6a4a'} k={mk} />
          </group>
        ))}
      {fk > 0.02 &&
        SHEDS.map((s, i) => (
          <group key={i} position={[s.x, terrainH(s.x, s.z), s.z]} rotation-y={s.rot}>
            <Shed w={0.6} l={1.4} c="#6a8a9a" k={fk} />
          </group>
        ))}
      {fk > 0.02 &&
        [0, 1, 2, 3, 4].map((i) => {
          const p = trawlerAt(i, t);
          return (
            <group key={i} position={[p.x, 0.1, p.z]} rotation-y={p.rot} scale={0.6 * fk}>
              <Trawler c={HULLS[i]} lit={lit} flag={i === 0} />
            </group>
          );
        })}
      {pk > 0.02 &&
        Array.from({length: FISH_PORTERS}, (_, i) => {
          const p = fishPorterAt(i, t);
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * pk}>
              <Figure c={CLOTHES[i % 5]} step={t * 1.7 + i * 0.3} />
              {p.loaded && <Box p={[0, 1.08, 0]} s={[0.3, 0.14, 0.3]} c="#c8b070" />}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ 2516: the first cars over the new bridge
const Car: React.FC<{c: string; bus?: boolean}> = ({c, bus}) => (
  <group>
    <Box p={[0, 0.09, 0]} s={[0.22, 0.12, bus ? 0.72 : 0.4]} c={c} />
    <Box p={[0, 0.19, bus ? 0 : -0.03]} s={[0.2, bus ? 0.12 : 0.09, bus ? 0.68 : 0.22]} c={bus ? '#e8e4d8' : '#2a3a4a'} />
  </group>
);
const RoadCars: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const k = fadeIn('road', t, 0.6) * fadeAfter('road', t);
  if (k < 0.02) return null;
  return (
    <group>
      {Array.from({length: ROAD_CARS}, (_, i) => {
        const p = roadCarAt(i, t);
        if (!p) return null;
        // on the bridge deck over the river the ground is water: ride at the deck's height
        const y = Math.max(terrainH(p.x, p.z), 0.32);
        return (
          <group key={i} position={[p.x, y, p.z]} rotation-y={p.rot} scale={0.9 * k}>
            <Car c={BRIGHT[(i + 1) % 6]} bus={i === 2} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: the mouth at dusk
const Dusk: React.FC<{t: number; night: number; terrainH: TH}> = ({t, night, terrainH}) => {
  const k = fadeIn('dusk', t, 1.2);
  const lit = Math.max(night, duskK(t));
  if (k < 0.02) return null;
  return (
    <group>
      {DUSK_MOUNDS.map(([x, z], j) => (
        <group key={j} position={[x, terrainH(x, z), z]} scale={[0.6 * k, 0.7 * k, 0.6 * k]}>
          <SaltMound c={mix(SALT, '#f8cdb0', lit * 0.7)} glow={duskK(t) * (0.12 + 0.4 * night)} />
        </group>
      ))}
      <group position={[DUSK_RAKER[0], terrainH(DUSK_RAKER[0], DUSK_RAKER[1]), DUSK_RAKER[1]]} rotation-y={2.6} scale={0.42 * k}>
        <Raker rake={rakeK(t)} />
      </group>
      {Array.from({length: OUTBOUND}, (_, i) => {
        const p = outboundAt(i, t);
        return (
          <group key={i} position={[p.x, 0.12, p.z]} rotation-y={p.rot} scale={0.6 * k}>
            <Trawler c={HULLS[(i + 2) % 6]} lit={lit} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ old Mahachai's shophouses along the landing (2440s on)
const ROW: {x: number; z: number; rot: number}[] = Array.from({length: 8}, (_, i) => ({x: 1.9 + (i % 4) * 0.58, z: -0.15 + Math.floor(i / 4) * -0.7 + (i % 4) * 0.3, rot: 0.55}));
const Row: React.FC<{Y: number; terrainH: TH}> = ({Y, terrainH}) => (
  <group>
    {ROW.map((s, j) => {
      const k = smooth((Y - (1904 + j * 0.4)) / 1.5);
      if (k < 0.02) return null;
      return (
        <group key={j} position={[s.x, terrainH(s.x, s.z), s.z]} rotation-y={s.rot}>
          <Shophouse k={k} i={j} />
        </group>
      );
    })}
  </group>
);
export const ROW_SITES = ROW;

export const SamutSakhonLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => {
  const sea = useMemo(() => SEA_SHAPE, []);
  return (
    <group>
      <FlatWater shape={sea} />
      <Giant t={t} terrainH={terrainH} />
      <Sails t={t} Y={Y} />
      <Port t={t} Y={Y} terrainH={terrainH} />
      <Barge t={t} terrainH={terrainH} />
      <Canal t={t} terrainH={terrainH} />
      <Salt t={t} Y={Y} night={night} terrainH={terrainH} />
      <Fort Y={Y} terrainH={terrainH} />
      <Rail t={t} Y={Y} terrainH={terrainH} />
      <Row Y={Y} terrainH={terrainH} />
      <Fleet t={t} Y={Y} night={night} terrainH={terrainH} />
      <RoadCars t={t} terrainH={terrainH} />
      <Dusk t={t} night={night} terrainH={terrainH} />
    </group>
  );
};
void hash;
void WHITE;
