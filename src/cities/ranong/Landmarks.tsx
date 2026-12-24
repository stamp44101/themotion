// Ranong's landmarks and moving things; every position comes from actors.ts (checked by check_story).
import React, {useMemo} from 'react';
import type {LandmarkProps} from '../../engine/types';
import {
  BATHERS, COOLIES, CROSSERS, GIANT_ROT, MANGROVES, MARCHERS, MINERS, MOORED, PANNERS, PITS, POOLS, ROAD_LINERS, ROYALS, SAILS, SHOPS,
  TIN_BOATS, TRAWLERS, UMBRELLAS, VISITORS, TERRACES, TAILINGS, FLUME, WHEEL_AT, PORTERS, LANDING, terraceK, porterAt, flagK, callbackK, coolieAt, crossK, crosserAt, duskK, fadeAfter, fadeIn, heroK, mangroveBoatAt,
  marcherAt, minerAt, nightTrawlerAt, panSwirl, pavilionK, pitK, residenceK, royalAt, shopK, smooth, steamK, trawlerAt, trawlerK,
  visitorAt,
} from './actors';
import {
  Box, CLOTHES, Figure, FlatWater, GiantMiner, INDIGO, Junk, LongTail, MangroveTree, Mansion, Parasol, Pavilion, PlankBoat, Shophouse,
  Steam, TinPan, Trawler, UNDYED, Umbrella, WHITE, hash, shapeOf, Deck,
} from './models';
import {CALLBACK_AT, CALLBACK_S, CUSTOMS, CUSTOMS_HEAD, FISHPORT, HERO_AT, HERO_S, HOTSPRING, ISLANDS, KAW_JETTY, PALACE, RESIDENCE, SEA, TOMB} from './places';

type TH = LandmarkProps['terrainH'];
const SEA_SHAPE = shapeOf(SEA, ISLANDS);
const BRIGHT = ['#f2f2f2', '#e8b030', '#3a6ab0', '#c84a4a', '#2f9a5a', '#e87a9a'];
const HULLS = ['#2f6a9a', '#b8322a', '#2f8a5a', '#d8a030', '#3a4a8a'];

// ------------------------------------------------------------------ the giant tin miner (the cover, and the callback)
const Giant: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const k = heroK(t);
  const c = callbackK(t);
  return (
    <group>
      {k > 0.02 && (
        // he sinks into the valley as he shrinks (never gone in one frame)
        <group position={[HERO_AT[0], terrainH(HERO_AT[0], HERO_AT[1]) - (1 - k) * HERO_S * 1.4, HERO_AT[1]]} rotation-y={GIANT_ROT} scale={HERO_S * (0.6 + 0.4 * k)}>
          <GiantMiner swirl={panSwirl(t)} t={t} />
        </group>
      )}
      {c > 0.02 && (
        // the callback: he rises from the hill behind the hot spring's steam
        <group
          position={[CALLBACK_AT[0], terrainH(CALLBACK_AT[0], CALLBACK_AT[1]) - (1 - c) * CALLBACK_S * 1.4, CALLBACK_AT[1]]}
          rotation-y={-0.7}
          scale={CALLBACK_S * (0.6 + 0.4 * c)}
        >
          <GiantMiner swirl={panSwirl(t) * 0.6} t={t} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ sails in the estuary before the motor age
const Sails: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = 1 - smooth((Y - 1925) / 12);
  if (k < 0.02) return null;
  return (
    <group>
      {SAILS.map(([x, z], i) => (
        <group key={i} position={[x + Math.sin(t * 0.15 + i) * 0.6, 0.05, z + Math.cos(t * 0.12 + i) * 0.4]} rotation-y={1.2 + i} scale={1.4 * k}>
          <Junk sailC={i % 2 ? '#c8a878' : '#b8582e'} />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ 2387: the miners in the creek valley
const Mines: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const k = fadeIn('mines', t, 1.0) * fadeAfter('mines', t);
  const site = Y > 1849 ? 1 - smooth((Y - 1975) / 15) : smooth((t - 3.0) / 1.2);
  return (
    <group>
      {/* the open-pit terraces of red-ochre earth, cut in steps down the slope */}
      {TERRACES.map(([x, z, w, d, step], j) => {
        const s = terraceK(j, t, Y);
        if (s < 0.02) return null;
        return (
          <group key={`t${j}`} position={[x, terrainH(x, z) + 0.03 - step * 0.5, z]} scale={[s, 1, s]}>
            <Box p={[0, 0, 0]} s={[w, 0.06, d]} c={j % 2 ? '#b0582c' : '#c06a34'} />
            <Box p={[0, 0.05, -d / 2]} s={[w, 0.1, 0.06]} c="#8a4422" />
          </group>
        );
      })}
      {TAILINGS.map(([x, z], j) =>
        site > 0.02 ? (
          <mesh key={`h${j}`} position={[x, terrainH(x, z), z]} scale={[0.32 * site, 0.22 * site, 0.28 * site]}>
            <coneGeometry args={[1, 1, 7]} />
            <meshStandardMaterial color={j % 2 ? '#c8b48a' : '#b8a07a'} roughness={1} flatShading />
          </mesh>
        ) : null,
      )}
      {/* the flume on trestles, water running in it, and the wheel at its head */}
      {site > 0.02 &&
        FLUME.slice(1).map((b, j) => {
          const a = FLUME[j];
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          const mx = (a[0] + b[0]) / 2;
          const mz = (a[1] + b[1]) / 2;
          const y = terrainH(mx, mz) + 0.34 - j * 0.05;
          return (
            <group key={`f${j}`} position={[mx, y, mz]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} scale={[1, 1, site]}>
              <Box p={[0, 0, 0]} s={[0.16, 0.06, L]} c="#7a5a34" />
              <Box p={[0, 0.035, 0]} s={[0.1, 0.02, L]} c="#5fa8d0" />
              {[-0.4, 0, 0.4].map((u) => (
                <Box key={u} p={[0, -0.17, u * L]} s={[0.04, 0.3, 0.04]} c="#6a4a2a" />
              ))}
            </group>
          );
        })}
      {site > 0.02 && (
        <group position={[WHEEL_AT[0], terrainH(WHEEL_AT[0], WHEEL_AT[1]) + 0.4, WHEEL_AT[1]]} rotation-y={0.9} scale={site}>
          <group rotation-x={t * 1.4}>
            <mesh rotation-z={Math.PI / 2}>
              <torusGeometry args={[0.32, 0.03, 6, 16]} />
              <meshStandardMaterial color="#6a4a2a" roughness={0.9} />
            </mesh>
            {[0, 1, 2, 3].map((q) => (
              <Box key={q} p={[0, 0, 0]} s={[0.04, 0.62, 0.05]} c="#7a5a34" r={0} />
            )).map((el, q) => (
              <group key={q} rotation-x={(q * Math.PI) / 4}>{el}</group>
            ))}
          </group>
          <Box p={[0.12, -0.2, 0]} s={[0.04, 0.42, 0.04]} c="#5a3a22" />
          <Box p={[-0.12, -0.2, 0]} s={[0.04, 0.42, 0.04]} c="#5a3a22" />
        </group>
      )}
      {k > 0.02 &&
        Array.from({length: PORTERS}, (_, i) => {
          const p = porterAt(i, t);
          if (!p) return null;
          return (
            <group key={`p${i}`} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * k}>
              <Figure c={i % 2 ? UNDYED : INDIGO} hat="#d8b878" step={t * 1.7 + i} />
              <group position={[0, 1.02, 0]} rotation-y={Math.PI / 2}>
                <Box p={[0, 0, 0]} s={[0.7, 0.03, 0.03]} c="#8a6a3a" />
                {[-0.33, 0.33].map((x) => <Box key={x} p={[x, -0.18, 0]} s={[0.18, 0.16, 0.18]} c="#6a6460" />)}
              </group>
            </group>
          );
        })}
      {PITS.map(([x, z], j) => {
        const s = pitK(j, t, Y);
        if (s < 0.02) return null;
        return (
          <group key={j} position={[x, terrainH(x, z) + 0.02, z]} scale={[s, 1, s]}>
            <mesh rotation-x={-Math.PI / 2}>
              <circleGeometry args={[0.32, 10]} />
              <meshStandardMaterial color="#9a6a3a" roughness={1} />
            </mesh>
            {/* the spoil heap beside it */}
            <mesh position={[0.32, 0.04, 0.1]} scale={[0.16, 0.08, 0.12]}>
              <sphereGeometry args={[1, 7, 5]} />
              <meshStandardMaterial color="#b88a52" roughness={1} />
            </mesh>
          </group>
        );
      })}
      {k > 0.02 &&
        PANNERS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.PI} scale={0.28 * k}>
            <group scale={[1, 0.75, 1]}>
              <Figure c={i % 2 ? INDIGO : UNDYED} hat="#d8b878" />
            </group>
            <group position={[Math.cos(t * 5 + i) * 0.05, 0.42, 0.28 + Math.sin(t * 5 + i) * 0.04]} rotation-y={t * 3 + i} scale={0.8}>
              <TinPan />
            </group>
          </group>
        ))}
      {k > 0.02 &&
        Array.from({length: MINERS}, (_, i) => {
          const p = minerAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * k}>
              <Figure c={i % 3 ? INDIGO : UNDYED} hat="#d8b878" step={p.walking ? t * 1.6 + i * 0.3 : 0} arm={p.dig ? 0.4 + 0.6 * Math.abs(Math.sin(t * 4 + i)) : undefined} />
              {/* a carrying pole with two baskets on the walk, a hoe at the pits */}
              {p.walking ? (
                <group position={[0, 1.02, 0]}>
                  <Box p={[0, 0, 0]} s={[0.7, 0.03, 0.03]} c="#8a6a3a" />
                  {[-0.33, 0.33].map((x) => (
                    <Box key={x} p={[x, -0.18, 0]} s={[0.16, 0.14, 0.16]} c="#b8945a" />
                  ))}
                </group>
              ) : (
                <Box p={[0.2, 0.55 + 0.2 * Math.sin(t * 4 + i), 0.12]} s={[0.03, 0.5, 0.03]} c="#6a4a2a" />
              )}
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the old town: the residence, the street, the tomb, the pavilion
const Town: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const rk = residenceK(t, Y);
  const pk = pavilionK(t, Y);
  return (
    <group>
      {rk > 0.02 && (
        <group position={[RESIDENCE[0], terrainH(RESIDENCE[0], RESIDENCE[1]), RESIDENCE[1]]} rotation-y={0.1} scale={[0.9, 0.9 * rk, 0.9]}>
          <Mansion />
        </group>
      )}
      {/* the governor's flag in the residence's court: a red banner going up the pole */}
      {rk > 0.02 && (
        <group position={[RESIDENCE[0] + 0.75, terrainH(RESIDENCE[0], RESIDENCE[1]), RESIDENCE[1] + 0.55]} scale={rk}>
          <Box p={[0, 0.7, 0]} s={[0.03, 1.4, 0.03]} c="#e8e0cc" />
          <group position={[0.16, 0.35 + 0.95 * flagK(t, Y), 0]} rotation-y={Math.sin(t * 2.4) * 0.25}>
            <Box p={[0, 0, 0]} s={[0.3, 0.18, 0.015]} c="#c8322a" />
          </group>
        </group>
      )}
      {/* the jetty at the creek landing, from the first years of the town */}
      {Y > 1847 && <Deck a={LANDING[0]} b={LANDING[1]} w={0.3} k={smooth((Y - 1847) / 2)} />}
      {/* Khaw Soo Cheang's tomb on its hill (2426): a horseshoe Chinese grave, from his death on */}
      {Y > 1883 && (
        <group position={[TOMB[0], terrainH(TOMB[0], TOMB[1]), TOMB[1]]} scale={0.8 * smooth((Y - 1883) / 2)}>
          <mesh rotation-x={-Math.PI / 2} position={[0, 0.03, 0]}>
            <ringGeometry args={[0.35, 0.6, 16, 1, 0, Math.PI * 1.3]} />
            <meshStandardMaterial color="#d8d2c2" roughness={0.9} side={2} />
          </mesh>
          <Box p={[0, 0.2, -0.3]} s={[0.36, 0.4, 0.1]} c="#cfc8b8" />
        </group>
      )}
      {SHOPS.map((s, j) => {
        const k = shopK(j, SHOPS.length, Y);
        if (k < 0.02) return null;
        return (
          <group key={j} position={[s.x, terrainH(s.x, s.z), s.z]} rotation-y={s.rot} scale={0.85}>
            <Shophouse k={k} i={j} />
          </group>
        );
      })}
      {pk > 0.02 && (
        <group position={[PALACE[0], terrainH(PALACE[0], PALACE[1]), PALACE[1]]} rotation-y={0.4} scale={[0.85, 0.85 * pk, 0.85]}>
          <Pavilion />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the governor's procession and the tin trade
const Processions: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  const gk = fadeIn('governor', t) * fadeAfter('governor', t);
  const tk = fadeIn('trade', t) * fadeAfter('trade', t);
  const rk = fadeIn('royal', t) * fadeAfter('royal', t);
  return (
    <group>
      {gk > 0.02 &&
        Array.from({length: MARCHERS}, (_, i) => {
          const p = marcherAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * gk}>
              <Figure c={i === 0 ? '#2a2a4a' : i % 3 ? WHITE : INDIGO} step={p.walking ? t * 1.5 + i * 0.2 : 0} />
              {(i === 0 || i === 1) && <group position={[i ? 0.25 : 0, 0, -0.3]}><Parasol c={i ? '#c8322a' : '#e8c040'} h={1.5} /></group>}
            </group>
          );
        })}
      {tk > 0.02 &&
        Array.from({length: COOLIES}, (_, i) => {
          const p = coolieAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * tk}>
              <Figure c={i % 2 ? INDIGO : UNDYED} hat="#d8b878" step={t * 1.7 + i * 0.4} />
              <group position={[0, 1.02, 0]} rotation-y={Math.PI / 2}>
                <Box p={[0, 0, 0]} s={[0.7, 0.03, 0.03]} c="#8a6a3a" />
                {p.loaded && [-0.33, 0.33].map((x) => <Box key={x} p={[x, -0.12, 0]} s={[0.2, 0.08, 0.1]} c="#b8bcc4" />)}
              </group>
            </group>
          );
        })}
      {tk > 0.02 &&
        TIN_BOATS.map(([x, z], i) => (
          <group key={i} position={[x, 0.04, z]} rotation-y={1.6 + i * 0.3} scale={0.9 * tk}>
            <PlankBoat L={1.0} c="#5a3a22" crew={1} load="#b8bcc4" />
          </group>
        ))}
      {rk > 0.02 &&
        Array.from({length: ROYALS}, (_, i) => {
          const p = royalAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * rk}>
              <Figure c={i === 0 ? '#f2ead2' : i % 3 === 0 ? '#c8322a' : WHITE} step={p.walking ? t * 1.5 + i * 0.2 : 0} />
              {i === 0 && <group position={[0, 0, -0.3]}><Parasol c="#f2f0e6" h={1.7} /></group>}
              {i === 1 && <group position={[0.2, 0, 0]}><Parasol c="#e8c040" h={1.6} /></group>}
            </group>
          );
        })}
      {rk > 0.02 &&
        ROAD_LINERS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={i * 1.7} scale={0.27 * rk}>
            <Figure c={CLOTHES[i % 5]} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the hot spring: pools, steam, bathers, umbrellas in the rain
const Spring: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const park = smooth((Y - 1964) / 3);
  const vk = fadeIn('spring', t) * fadeAfter('spring', t);
  const rain = fadeIn('rain', t, 1.0);
  return (
    <group>
      {POOLS.map(([x, z], j) => (
        <group key={j} position={[x, terrainH(x, z) + 0.03, z]}>
          {park > 0.02 && (
            <mesh rotation-x={-Math.PI / 2} scale={park}>
              <circleGeometry args={[0.2, 12]} />
              <meshStandardMaterial color="#7fb8b0" roughness={0.6} />
            </mesh>
          )}
          <Steam t={t} k={steamK(t)} seed={j} />
        </group>
      ))}
      {park > 0.02 &&
        BATHERS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={i * 1.3} scale={0.26 * park * Math.max(vk, rain, 0.0)}>
            <Figure c={BRIGHT[i % 6]} />
          </group>
        ))}
      {vk > 0.02 &&
        Array.from({length: VISITORS}, (_, i) => {
          const p = visitorAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.27 * vk}>
              <Figure c={BRIGHT[(i + 2) % 6]} step={p.walking ? t * 1.6 + i : 0} />
            </group>
          );
        })}
      {rain > 0.02 &&
        UMBRELLAS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} scale={0.27 * rain}>
            <Figure c={BRIGHT[(i + 1) % 6]} />
            <Umbrella c={BRIGHT[(i + 3) % 6]} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the port, the crossing, the mangroves
const Port: React.FC<{t: number; Y: number; night: number; terrainH: TH}> = ({t, Y, night, terrainH}) => {
  const tk = trawlerK(Y);
  const ck = crossK(Y);
  const d = Math.max(duskK(t), night);
  const inRain = t > 47.0;
  const mk = fadeIn('mangrove', t, 1.0) * fadeAfter('mangrove', t);
  const mb = mangroveBoatAt(t);
  return (
    <group>
      {/* the quay at the fish market (from the port's time) and the customs pier */}
      {tk > 0.02 && (
        <group>
          <Box p={[FISHPORT[0] + 0.05, terrainH(FISHPORT[0], FISHPORT[1]) + 0.08, FISHPORT[1]]} s={[0.25, 0.16, 1.5 * tk]} c="#b8b0a0" />
          <group position={[FISHPORT[0] + 0.5, terrainH(FISHPORT[0] + 0.5, FISHPORT[1]), FISHPORT[1]]} scale={[1, tk, 1]}>
            <Box p={[0, 0.2, 0]} s={[0.5, 0.4, 1.2]} c="#d8d0c0" />
            <Box p={[0, 0.42, 0]} s={[0.6, 0.04, 1.3]} c="#4a6a8a" />
          </group>
          {MOORED.map(([x, z], i) => (
            <group key={i} position={[x, 0.04, z]} rotation-y={0.05} scale={0.75 * tk}>
              <Trawler c={HULLS[i % 5]} lit={d} />
            </group>
          ))}
        </group>
      )}
      {ck > 0.02 && <Deck a={CUSTOMS} b={CUSTOMS_HEAD} w={0.25} k={ck} />}
      {ck > 0.02 && <Deck a={[KAW_JETTY[0] - 0.5, KAW_JETTY[1] - 0.4]} b={KAW_JETTY} w={0.25} k={ck} />}
      {tk > 0.02 &&
        !inRain &&
        Array.from({length: TRAWLERS}, (_, i) => {
          const p = trawlerAt(i, t);
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={0.75 * tk}>
              <Trawler c={HULLS[(i + 2) % 5]} lit={d} />
            </group>
          );
        })}
      {inRain &&
        Array.from({length: TRAWLERS + 2}, (_, i) => {
          const p = nightTrawlerAt(i, t);
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={0.75 * smooth((t - 47.0) / 1.0)}>
              <Trawler c={HULLS[i % 5]} lit={Math.max(d, 0.3)} />
            </group>
          );
        })}
      {ck > 0.02 &&
        Array.from({length: CROSSERS}, (_, i) => {
          const p = crosserAt(i, t);
          return (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot} scale={0.8 * ck}>
              <LongTail c={BRIGHT[(i + 1) % 6]} crew={3} roof />
            </group>
          );
        })}
      {/* the mangroves at the creek mouths (always there; the reserve protects them from 2540) */}
      {MANGROVES.map(([x, z], i) => (
        <group key={i} position={[x, terrainH(x, z), z]} scale={1.3 + 0.4 * hash(i)}>
          <MangroveTree i={i} />
        </group>
      ))}
      {mk > 0.02 && mb && (
        <group position={[mb.x, 0.04, mb.z]} rotation-y={mb.rot} scale={0.8 * mk}>
          <LongTail c="#e8b030" crew={5} roof />
        </group>
      )}
    </group>
  );
};

export const RanongLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => {
  const sea = useMemo(() => SEA_SHAPE, []);
  return (
    <group>
      <FlatWater shape={sea} />
      <Giant t={t} terrainH={terrainH} />
      <Sails t={t} Y={Y} />
      <Mines t={t} Y={Y} terrainH={terrainH} />
      <Town t={t} Y={Y} terrainH={terrainH} />
      <Processions t={t} terrainH={terrainH} />
      <Spring t={t} Y={Y} terrainH={terrainH} />
      <Port t={t} Y={Y} night={night} terrainH={terrainH} />
    </group>
  );
};
void HOTSPRING;
