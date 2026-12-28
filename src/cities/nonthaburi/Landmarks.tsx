import React from 'react';
import {HipRoof, SmallChedi, Viharn} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Walker} from '../nan/figures';
import {
  BEDS, CANDLE_JARS, SHORE_JARS, CHEDI_H, COVER_R, CUT, CUT_L, DIGGERS, DURIAN_BOATS, JARS, JAR_BOATS, KILN_AT, KRET_L, MARKET_BOATS,
  MON_HOUSES, NARAI_BOATS, NARAI_HOUSES, OFFICIALS, PLATFORM, PORTERS, PURPLE_L, SETTLERS, TK_HOUSES, TK_STALLS, TRAIN_L,
  VIADUCT_H, along, beatK, candleK, carAtD, chaloemK, chediK, cutK, diggerAt, dryBy, durianBoatAt, flagK, fortK, hallBoatAt,
  hash, heroPose, jarBoatAt, kilnK, kretDiggerAt, kretK, leanK, LEAN_MAX, marketBoatAt, monHouseK, naraiBoatAt, naraiHouseK, officialAt,
  orchardK, platformAt, porterAt, puffAt, schoolK, settlerAt, smooth, tkHouseK, trainAt, viaductK, wallK,
} from './actors';
import {GiantJar, Kiln, MonChedi, OldHall, PurpleCar, Wheel} from './hero';
import {
  CHAIYAPHRUEK, CHAO, CHAO_W, CHEDI, COVER_AT, COVER_H, FORT, GOV, KILNS, KO_KRET_PIER, LAT_KRET, LAT_KRET_W, MUSEUM, NAKHON_IN,
  NARAI_TOWN, NEW_HALL, PAK_KRET, PIER, PNK_STATION, PURPLE, R302, WAT_CHALOEM,
} from './places';

type P = [number, number];
const PERSON = 0.34;
const WATER = '#3f8fc0';
const SAND = '#cdb98a';
const PLUG = '#6f9a4c';
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
const Glow: React.FC<{p: [number, number, number]; r: number; c: string; o: number}> = ({p, r, c, o}) =>
  o > 0.02 ? (
    <mesh position={p}>
      <sphereGeometry args={[r, 8, 6]} />
      <meshBasicMaterial color={c} toneMapped={false} transparent opacity={Math.min(1, o)} />
    </mesh>
  ) : null;
/** a small boat facing +z: a hull, an awning, `rowers` seated walkers, an optional `cargo` row */
const Boat: React.FC<{len: number; c: string; rowers?: number; t: number; roof?: boolean; cargo?: string; cargoN?: number}> = ({
  len,
  c,
  rowers = 0,
  t,
  roof,
  cargo,
  cargoN = 4,
}) => (
  <group>
    <mesh position={[0, 0.12, 0]} scale={[0.3, 0.14, len / 2]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.7} side={2} />
    </mesh>
    {/* the floorboards: without them the river shows through the open hull and the boat reads as a dark ring */}
    <mesh position={[0, 0.115, 0]} scale={[0.27, 0.02, len / 2 - 0.04]}>
      <cylinderGeometry args={[1, 1, 1, 16]} />
      <meshStandardMaterial color="#a07a4a" roughness={0.8} />
    </mesh>
    {roof && <Box p={[0, 0.42, -len * 0.08]} s={[0.5, 0.06, len * 0.42]} c="#c9a46a" />}
    {cargo &&
      Array.from({length: cargoN}, (_, i) => (
        <mesh key={i} position={[(i % 2 ? 0.08 : -0.08), 0.2, -len * 0.18 + (i * len * 0.34) / Math.max(1, cargoN - 1)]} castShadow>
          <sphereGeometry args={[0.1, 8, 6]} />
          <meshStandardMaterial color={cargo} roughness={0.85} />
        </mesh>
      ))}
    {Array.from({length: rowers}, (_, i) => (
      <group key={i} position={[0, 0.06, -len * 0.36 + (i * len * 0.72) / Math.max(1, rowers - 1)]} scale={0.3}>
        <Walker step={0} i={i + 1} still />
        <mesh position={[0.5, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 5 + i) * 0.3}>
          <boxGeometry args={[0.06, 1.4, 0.08]} />
          <meshStandardMaterial color="#c9a46a" />
        </mesh>
      </group>
    ))}
  </group>
);
const StiltHouse: React.FC<{w?: number; l?: number; c?: string; roof?: string}> = ({w = 0.6, l = 0.8, c = '#8a6239', roof = '#a88a52'}) => (
  <group>
    {[-1, 1].map((x) =>
      [-1, 1].map((z) => <Box key={`${x}${z}`} p={[(x * w) / 2.4, 0.14, (z * l) / 2.4]} s={[0.05, 0.28, 0.05]} c="#5a4128" />),
    )}
    <Box p={[0, 0.42, 0]} s={[w, 0.28, l]} c={c} />
    <HipRoof w={w * 1.25} l={l * 1.15} h={0.36} y={0.56} color={roof} />
  </group>
);
/** a strip of ground/water laid along a polyline from distance d0 to d1, `w` wide, top at y */
const Strip: React.FC<{pts: P[]; d0: number; d1: number; w: number; y: number; c: string; step?: number; rough?: number}> = ({
  pts,
  d0,
  d1,
  w,
  y,
  c,
  step = 0.45,
  rough = 0.85,
}) => {
  const out: React.ReactNode[] = [];
  for (let d = d0; d < d1 - 1e-3; d += step) {
    const e = Math.min(d1, d + step);
    const a = along(pts, d);
    const b = along(pts, e);
    const len = Math.hypot(b.x - a.x, b.z - a.z) + 0.12;
    if (len < 0.13) continue;
    out.push(
      <mesh key={d} position={[(a.x + b.x) / 2, y - 0.03, (a.z + b.z) / 2]} rotation-y={Math.atan2(b.x - a.x, b.z - a.z)} receiveShadow>
        <boxGeometry args={[w, 0.06, len]} />
        <meshStandardMaterial color={c} roughness={rough} />
      </mesh>,
    );
  }
  return <group>{out}</group>;
};

// ------------------------------------------------------------------ the cover: the giant jar on its wheel
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 3.8) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  // it shrinks down into its wheel and the wheel into the ground (≥ 1 s), so nothing shows through the tile's underside
  const sink = (1 - h.k) * 3;
  return (
    <group position={[COVER_AT[0], -sink, COVER_AT[1]]} scale={h.k}>
      <group position={[0, 2.6, 0]} scale={COVER_R * 1.2}>
        <Wheel spin={h.spin} />
      </group>
      <group position={[0, 2.6, 0]} rotation-y={h.spin} scale={COVER_H}>
        <GiantJar rise={h.rise} bands={h.bands} finger={h.finger} />
      </group>
      {/* the wheel's foot */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[COVER_R * 0.3, COVER_R * 0.36, 2.5, 24]} />
        <meshStandardMaterial color="#5a3a22" roughness={0.9} />
      </mesh>
    </group>
  );
};

// ------------------------------------------------------------------ talatkhwan (2092)
const TalatKhwan: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y > 1975) return null;
  const k = beatK('talatkhwan', t);
  return (
    <group>
      {TK_HOUSES.map(([x, z], j) => {
        const hk = tkHouseK(j, t, Y);
        if (hk < 0.02) return null;
        return (
          <group key={j} position={[x, 0, z]} rotation-y={hash(j) * 0.5 - 0.25} scale={[1.2, 1.2 * hk, 1.2]}>
            <StiltHouse c={j % 3 ? '#8a6239' : '#7a5530'} />
          </group>
        );
      })}
      {Y < 1700 &&
        TK_STALLS.map(([x, z], j) => {
          const sk = tkHouseK(j + 2, t, Y);
          if (sk < 0.02) return null;
          return (
            <group key={j} position={[x, 0, z]} scale={[1, sk, 1]}>
              <Box p={[0, 0.12, 0]} s={[0.32, 0.24, 0.3]} c="#d8c49a" />
              <Box p={[0, 0.3, 0]} s={[0.4, 0.04, 0.38]} c={j % 2 ? '#b8862e' : '#9a4a2a'} />
              <group position={[0.24, 0, 0]} scale={PERSON}>
                <Walker step={0} i={j} still />
              </group>
            </group>
          );
        })}
      {k > -0.1 &&
        k < 1.12 &&
        Array.from({length: MARKET_BOATS}, (_, i) => {
          const p = marketBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot}>
              <Boat len={1.2} c={i % 2 ? '#6b4325' : '#7d5530'} t={t} rowers={p.landed ? 1 : 2} cargo={i % 2 ? '#d9b04a' : '#7aa04a'} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ cut (ราว 2179): the land plug opens north to south
const Cut: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const ck = cutK(t, Y);
  if (ck > 0.999) return null;
  const front = ck * CUT_L;
  const k = beatK('cut', t);
  return (
    <group>
      {/* the land the shortcut is dug through: green above the river until the diggers reach it */}
      <Strip pts={CUT} d0={Math.max(0, front)} d1={CUT_L} w={CHAO_W + 1.0} y={0.16} c={PLUG} />
      {/* the fresh-dug earth at the front and the water rushing in behind it */}
      {ck > 0.002 && (
        <group>
          <Strip pts={CUT} d0={Math.max(0, front - 0.02)} d1={Math.min(CUT_L, front + 0.5)} w={CHAO_W + 0.6} y={0.18} c="#8a6a48" step={0.25} />
          <Strip pts={CUT} d0={Math.max(0, front - 0.9)} d1={Math.max(0, front - 0.05)} w={CHAO_W * 0.8} y={0.125} c="#e8f2f6" step={0.3} rough={0.6} />
        </group>
      )}
      {k > -0.05 &&
        k < 1.05 &&
        Array.from({length: DIGGERS}, (_, i) => {
          const p = diggerAt(i, t, Y);
          return p ? (
            <group key={i} position={[p.x, 0.16, p.z]} rotation-y={p.rot} scale={PERSON}>
              <Walker step={t * 1.6 + i * 0.4} i={i} load={p.load} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ fort (ราว 2208): Narai's town at ปากคลองอ้อม
const Fort: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const wk = wallK(t, Y);
  const fk = fortK(t, Y);
  const k = beatK('fort', t);
  return (
    <group>
      {wk > 0.02 &&
        NARAI_TOWN.map((a, i) => {
          const b = NARAI_TOWN[(i + 1) % NARAI_TOWN.length];
          const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
          return (
            <group key={i} position={[(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])} scale={[1, wk, 1]}>
              <Box p={[0, 0.16, 0]} s={[0.12, 0.32, len]} c="#a8553a" />
              {/* the merlons */}
              {Array.from({length: Math.floor(len / 0.22)}, (_, j) => (
                <Box key={j} p={[0, 0.36, -len / 2 + 0.11 + j * 0.22]} s={[0.12, 0.08, 0.1]} c="#a8553a" />
              ))}
            </group>
          );
        })}
      {fk > 0.02 && (
        <group position={[FORT[0], 0, FORT[1]]} rotation-y={0.62} scale={[1, fk, 1]}>
          <Box p={[0, 0.22, 0]} s={[0.7, 0.44, 0.7]} c="#9a4a30" />
          {[-1, 1].map((x) => [-1, 1].map((z) => <Box key={`${x}${z}`} p={[x * 0.3, 0.52, z * 0.3]} s={[0.12, 0.16, 0.12]} c="#9a4a30" />))}
          <HipRoof w={0.4} l={0.4} h={0.3} y={0.44} color="#7a3e2a" />
          {/* the cannon over the river */}
          <mesh position={[0.0, 0.5, -0.42]} rotation-x={Math.PI / 2 - 0.15}>
            <cylinderGeometry args={[0.035, 0.045, 0.36, 8]} />
            <meshStandardMaterial color="#2e2e2e" roughness={0.5} />
          </mesh>
        </group>
      )}
      {NARAI_HOUSES.map(([x, z], j) => {
        const hk = naraiHouseK(j, t, Y);
        if (hk < 0.02) return null;
        return (
          <group key={j} position={[x, 0, z]} rotation-y={0.62 + hash(j + 5) * 0.4} scale={[1.1, 1.1 * hk, 1.1]}>
            <StiltHouse c="#7a5530" />
          </group>
        );
      })}
      {k > -0.1 &&
        k < 1.1 &&
        Array.from({length: NARAI_BOATS}, (_, i) => {
          const p = naraiBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot}>
              <Boat len={1.3} c={i % 2 ? '#6b4325' : '#7d5530'} t={t} rowers={p.landed ? 0 : 3} roof={i % 2 === 0} />
            </group>
          ) : null;
        })}
      {k > -0.1 &&
        k < 1.1 &&
        Array.from({length: SETTLERS}, (_, i) => {
          const p = settlerAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={PERSON}>
              <Walker step={t * 1.4 + i * 0.3} i={i} load={i % 3 === 0} still={!p.moving} />
            </group>
          ) : null;
        })}
      {/* วัดเฉลิมพระเกียรติ (2390): the ubosot and the white chedi behind it */}
      <Viharn pos={[WAT_CHALOEM[0] - 0.2, 0, WAT_CHALOEM[1] + 0.35]} k={chaloemK(Y)} rot={0.62} scale={0.42} />
      <SmallChedi pos={[WAT_CHALOEM[0] - 0.9, 0, WAT_CHALOEM[1] + 1.1]} scale={0.6} k={chaloemK(Y)} color="#efe9dc" />
    </group>
  );
};

// ------------------------------------------------------------------ kret (2265): Lat Kret dug, the island made
const Kret: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const kk = kretK(t, Y);
  const k = beatK('kret', t);
  const front = kk * KRET_L;
  return (
    <group>
      {kk > 0.002 && (
        <group>
          <Strip pts={LAT_KRET} d0={0} d1={front} w={LAT_KRET_W + 0.5} y={0.07} c={SAND} />
          <Strip pts={LAT_KRET} d0={0} d1={front} w={LAT_KRET_W} y={0.095} c={WATER} rough={0.55} />
        </group>
      )}
      {kk > 0.002 && kk < 0.995 && (
        <Strip pts={LAT_KRET} d0={Math.max(0, front - 0.1)} d1={Math.min(KRET_L, front + 0.45)} w={LAT_KRET_W + 0.3} y={0.12} c="#8a6a48" step={0.2} />
      )}
      {k > -0.05 &&
        k < 1.05 &&
        Array.from({length: 14}, (_, i) => {
          const p = kretDiggerAt(i, t, Y);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={PERSON}>
              <Walker step={t * 1.6 + i * 0.4} i={i} load={p.load} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the Mon potters of Ko Kret and the leaning chedi
const Mon: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const ck = chediK(t, Y);
  const kk = kilnK(t, Y);
  const k = beatK('mon', t);
  return (
    <group>
      {/* วัดปรมัยยิกาวาส: its viharn behind the chedi on the point, and the leaning chedi itself */}
      <Viharn pos={[CHEDI[0] - 1.3, 0, CHEDI[1] + 0.5]} k={ck} rot={0.2} scale={0.4} />
      {ck > 0.02 && (
        // the lean is a world-space tilt about z, toward +x (the river on the island's east side), so it reads in profile
        // from the finale's camera to the north; the facade's turn sits inside it
        <group position={[CHEDI[0], 0, CHEDI[1]]} rotation-z={-leanK(Y) * LEAN_MAX} scale={CHEDI_H}>
          <group rotation-y={-2.0}>
            <MonChedi glow={night * 0.25} k={ck} />
          </group>
        </group>
      )}
      {MON_HOUSES.map(([x, z], j) => {
        const hk = monHouseK(j, t, Y);
        if (hk < 0.02) return null;
        return (
          <group key={j} position={[x, 0, z]} rotation-y={hash(j + 11) * 0.6} scale={[1.05, 1.05 * hk, 1.05]}>
            <StiltHouse c={j % 3 ? '#7a5530' : '#8a6239'} roof={j % 2 ? '#9a4a32' : '#a88a52'} />
          </group>
        );
      })}
      {kk > 0.02 &&
        KILN_AT.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <group scale={[0.75, 0.75 * kk, 0.75]}>
              <Kiln glow={0.5 + 0.5 * Math.sin(t * 7 + i)} />
            </group>
            {Y < 2030 &&
              Array.from({length: 5}, (_, p) => {
                const s = puffAt(i, p, t);
                return (
                  <mesh key={p} position={[s.dx, s.y * kk, 0]}>
                    <sphereGeometry args={[s.s * 0.5, 8, 6]} />
                    <meshStandardMaterial color="#d9d4cc" roughness={1} transparent opacity={s.o * kk} depthWrite={false} />
                  </mesh>
                );
              })}
          </group>
        ))}
      {kk > 0.02 &&
        JARS.map(([x, z], j) => (
          <group key={j} position={[x, 0, z]} scale={[0.14, 0.17 * kk, 0.14]}>
            <mesh position={[0, 0.5, 0]} castShadow>
              <sphereGeometry args={[0.55, 10, 8]} />
              <meshStandardMaterial color={j % 3 ? '#a85a35' : '#8e4a2c'} roughness={0.85} />
            </mesh>
          </group>
        ))}
      {kk > 0.5 &&
        Y < 1990 &&
        Array.from({length: PORTERS}, (_, i) => {
          const p = porterAt(i, t);
          return (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={PERSON}>
              <Walker step={t * 1.6 + i * 0.4} i={i} load={p.load} />
            </group>
          );
        })}
      {k > 0.1 &&
        k < 1.12 &&
        Array.from({length: JAR_BOATS}, (_, i) => {
          const p = jarBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot}>
              <Boat len={1.4} c="#5e3a20" t={t} rowers={2} cargo="#a85a35" cargoN={6} />
            </group>
          ) : null;
        })}
      {/* the pier at Wat Poramai */}
      {kk > 0.02 && <Box p={[KO_KRET_PIER[0] + 0.15, 0.1, KO_KRET_PIER[1]]} s={[0.5, 0.05, 0.3]} c="#7a5a3a" />}
    </group>
  );
};

// ------------------------------------------------------------------ the durian orchards on their raised beds
const Orchards: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const ok = orchardK(Y);
  const k = beatK('durian', t);
  return (
    <group>
      {ok > 0.02 &&
        BEDS.map((b, i) => (
          <group key={i} position={[b.x, 0, b.z]} rotation-y={b.rot}>
            {/* the ditch beside the bed */}
            <Box p={[0.2, 0.025, 0]} s={[0.1, 0.03, b.len]} c="#4f86a6" />
            {/* the trees in a row on the bed */}
            {Array.from({length: Math.floor(b.len / 0.42)}, (_, j) => (
              <mesh key={j} position={[0, 0.2 * ok, -b.len / 2 + 0.2 + j * 0.42]} scale={[1, ok, 1]} castShadow>
                <sphereGeometry args={[0.17 + hash(i * 31 + j) * 0.05, 7, 5]} />
                <meshStandardMaterial color={j % 3 ? '#3f6b2e' : '#4d7a33'} roughness={0.9} />
              </mesh>
            ))}
          </group>
        ))}
      {k > -0.1 &&
        k < 1.1 &&
        Array.from({length: DURIAN_BOATS}, (_, i) => {
          const p = durianBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.04, p.z]} rotation-y={p.rot}>
              <Boat len={1.1} c={i % 2 ? '#6b4325' : '#5e3a20'} t={t} rowers={1} cargo="#9aa03a" cargoN={5} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ the old hall at ท่าน้ำนนท์ (the museum)
const Hall: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const sk = schoolK(Y);
  const fk = flagK(t, Y);
  const k = beatK('hall', t);
  const b = hallBoatAt(t);
  return (
    <group>
      {sk > 0.02 && (
        <group position={[MUSEUM[0], 0, MUSEUM[1]]} rotation-y={-0.28} scale={2.0}>
          <OldHall k={sk} />
        </group>
      )}
      {/* the pier */}
      <Box p={[PIER[0], 0.11, PIER[1]]} s={[0.7, 0.05, 0.36]} c="#7a5a3a" />
      {/* the flagpole on the lawn before the hall */}
      {fk > 0.001 && (
        <group position={[MUSEUM[0] - 0.95, 0, MUSEUM[1] + 0.1]}>
          <Box p={[0, 0.7, 0]} s={[0.03, 1.4, 0.03]} c="#e8e8e8" />
          <group position={[0, 0.3 + fk * 1.0, 0]}>
            <Box p={[0, 0, 0.16]} s={[0.01, 0.07, 0.3]} c="#b0261c" />
            <Box p={[0.002, 0, 0.16]} s={[0.012, 0.03, 0.3]} c="#f4f4f4" />
            <Box p={[0.004, 0, 0.16]} s={[0.014, 0.012, 0.3]} c="#283a8a" />
          </group>
        </group>
      )}
      {k > -0.1 && k < 1.1 && b && (
        <group position={[b.x, 0.05, b.z]} rotation-y={b.rot}>
          <Boat len={1.4} c="#3d3a36" t={t} rowers={b.landed ? 0 : 2} roof />
        </group>
      )}
      {k > -0.1 &&
        k < 1.1 &&
        Array.from({length: OFFICIALS}, (_, i) => {
          const p = officialAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={PERSON}>
              <Walker step={t * 1.4 + i * 0.3} i={0} still={!p.moving} />
            </group>
          ) : null;
        })}
      {/* the hall's lamps at night */}
      {sk > 0.5 && <Glow p={[MUSEUM[0] - 0.45, 0.5, MUSEUM[1]]} r={0.06} c="#ffd27a" o={night} />}
    </group>
  );
};

// ------------------------------------------------------------------ the bridges' lamps, the Purple Line, the government complex
const segX = (a: P, b: P, c: P, d: P) => {
  const r = [b[0] - a[0], b[1] - a[1]];
  const s = [d[0] - c[0], d[1] - c[1]];
  const den = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(den) < 1e-9) return null;
  const u = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den;
  const v = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
  return u >= 0 && u <= 1 && v >= 0 && v <= 1 ? {x: a[0] + u * r[0], z: a[1] + u * r[1], rot: Math.atan2(r[0], r[1])} : null;
};
const crossings = (road: P[]) => {
  const out: {x: number; z: number; rot: number}[] = [];
  for (let i = 1; i < road.length; i++)
    for (let j = 1; j < CHAO.length; j++) {
      const c = segX(road[i - 1], road[i], CHAO[j - 1], CHAO[j]);
      if (c) out.push(c);
    }
  return out;
};
const BRIDGES: {pts: P[]; year: number}[] = [
  {pts: R302, year: 1985},
  {pts: NAKHON_IN, year: 2002},
  {pts: CHAIYAPHRUEK, year: 2006},
];
const BRIDGE_X = BRIDGES.flatMap((b) => crossings(b.pts).map((c) => ({...c, year: b.year})));
const BridgeLamps: React.FC<{Y: number; night: number}> = ({Y, night}) => (
  <group>
    {BRIDGE_X.map((c, i) =>
      Y < c.year + 1
        ? null
        : Array.from({length: 7}, (_, j) => {
            const d = (j - 3) * ((CHAO_W + 1.2) / 6);
            return [-1, 1].map((s) => (
              <group key={`${i}-${j}-${s}`} position={[c.x + Math.sin(c.rot) * d + Math.cos(c.rot) * s * 0.42, 0, c.z + Math.cos(c.rot) * d - Math.sin(c.rot) * s * 0.42]}>
                <Box p={[0, 0.36, 0]} s={[0.025, 0.42, 0.025]} c="#9a9a9a" />
                <Glow p={[0, 0.58, 0]} r={0.05} c="#ffe0a0" o={night * 1.1} />
              </group>
            ));
          }),
    )}
  </group>
);

const Purple: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const vk = viaductK(Y);
  if (vk < 0.02) return null;
  const built = vk * PURPLE_L;
  const pieces: React.ReactNode[] = [];
  for (let d = 0; d < built; d += 0.8) {
    const a = along(PURPLE, d);
    const e = along(PURPLE, Math.min(built, d + 0.8));
    const len = Math.hypot(e.x - a.x, e.z - a.z);
    if (len > 0.05)
      pieces.push(
        <mesh key={`d${d}`} position={[(a.x + e.x) / 2, VIADUCT_H, (a.z + e.z) / 2]} rotation-y={Math.atan2(e.x - a.x, e.z - a.z)} castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.08, len + 0.02]} />
          <meshStandardMaterial color="#d9d6d0" roughness={0.8} />
        </mesh>,
      );
    // a pier under each span, on land only (the river span is clear)
    if (dryBy([a.x, a.z]) > 0.05)
      pieces.push(
        <mesh key={`p${d}`} position={[a.x, VIADUCT_H / 2, a.z]} castShadow>
          <boxGeometry args={[0.12, VIADUCT_H, 0.12]} />
          <meshStandardMaterial color="#c9c5bd" roughness={0.85} />
        </mesh>,
      );
  }
  const tr = trainAt(t);
  const open = Y > 2015.9;
  const k = beatK('purple', t);
  return (
    <group>
      {pieces}
      {/* the purple band along the deck's side, lit at night */}
      {/* the station on the east bank by the bridge: a platform over the track with a curved roof */}
      {open && (
        <group position={[PNK_STATION[0], 0, PNK_STATION[1]]} rotation-y={Math.PI / 2 - 0.05}>
          <Box p={[0, VIADUCT_H + 0.06, 0]} s={[0.8, 0.04, 1.4]} c="#cfcac2" />
          <mesh position={[0, VIADUCT_H + 0.5, 0]} rotation-z={Math.PI / 2} scale={[1, 1, 1]}>
            <cylinderGeometry args={[0.4, 0.4, 1.5, 12, 1, true, 0, Math.PI]} />
            <meshStandardMaterial color="#e6e2dc" roughness={0.7} side={2} emissive="#fff0d0" emissiveIntensity={night * 0.3} />
          </mesh>
          {[-1, 1].map((s) => (
            <Box key={s} p={[s * 0.34, VIADUCT_H / 2, 0]} s={[0.1, VIADUCT_H, 1.2]} c="#c9c5bd" />
          ))}
          {/* the first day's crowd on the platforms, waving */}
          {k > -0.1 &&
            k < 1.15 &&
            Array.from({length: PLATFORM}, (_, i) => {
              const w = platformAt(i, t);
              const s = i % 2 ? 1 : -1;
              return (
                <group key={i} position={[s * 0.34, VIADUCT_H + 0.08, -0.6 + Math.floor(i / 2) * 0.19]} rotation-y={(-s * Math.PI) / 2} scale={PERSON * 0.7}>
                  <Walker step={0} i={i} still />
                  <Box p={[0.3, 1.5 + w.wave * 0.25, 0]} s={[0.12, 0.4, 0.12]} c="#e9c9a0" />
                </group>
              );
            })}
        </group>
      )}
      {/* the train: three cars along the line */}
      {tr &&
        [0, 1, 2].map((c) => {
          const p = carAtD(tr.d - c * (TRAIN_L / 3));
          return (
            <group key={c} position={[p.x, VIADUCT_H + 0.04, p.z]} rotation-y={p.rot} scale={[1, 1, TRAIN_L / 3 / 0.98]}>
              <PurpleCar lit={night} />
            </group>
          );
        })}
      {/* a train at night in the finale's wide view, lit */}
      {night > 0.3 && t > 54 && (
        <group>
          {[0, 1, 2].map((c) => {
            const p = carAtD(((t - 54) * 1.6 + 8 - c * (TRAIN_L / 3)) % PURPLE_L);
            return (
              <group key={c} position={[p.x, VIADUCT_H + 0.04, p.z]} rotation-y={p.rot} scale={[1, 1, TRAIN_L / 3 / 0.98]}>
                <PurpleCar lit={night} />
              </group>
            );
          })}
        </group>
      )}
      {/* lamps along the viaduct */}
      {night > 0.05 &&
        Array.from({length: Math.floor(built / 2.0)}, (_, i) => {
          const p = along(PURPLE, i * 2.0);
          return <Glow key={i} p={[p.x, VIADUCT_H + 0.22, p.z]} r={0.04} c="#d9b8ff" o={night} />;
        })}
    </group>
  );
};

/** ศูนย์ราชการแจ้งวัฒนะ at the tile's east edge (2551): two long white blocks and the plaza between */
const Gov: React.FC<{Y: number; night: number}> = ({Y, night}) => {
  const k = smooth((Y - 2005) / 3);
  if (k < 0.02) return null;
  return (
    <group position={[GOV[0], 0, GOV[1]]}>
      {[-1, 1].map((s) => (
        <group key={s} position={[0, 0, s * 1.4]} scale={[1, k, 1]}>
          <Box p={[0, 0.5, 0]} s={[4.4, 1.0, 1.4]} c="#eeeae2" />
          <Box p={[0, 1.02, 0]} s={[4.6, 0.06, 1.5]} c="#9aa2a8" />
          {night > 0.05 && <Box p={[0, 0.55, s * 0.71]} s={[4.2, 0.5, 0.01]} c="#ffe8b0" />}
        </group>
      ))}
    </group>
  );
};

/** the new provincial hall at Bang Kraso (2535) */
const NewHall: React.FC<{Y: number}> = ({Y}) => {
  const k = smooth((Y - 1990) / 3);
  if (k < 0.02) return null;
  return (
    <group position={[NEW_HALL[0], 0, NEW_HALL[1]]} scale={[1, k, 1]}>
      <Box p={[0, 0.45, 0]} s={[1.5, 0.9, 0.8]} c="#efe7d6" />
      <HipRoof w={1.6} l={0.9} h={0.45} y={0.9} color="#8e3a2a" />
    </group>
  );
};

// ------------------------------------------------------------------ the finale at the leaning chedi
/** lamps on both banks of the Chao Phraya between Ko Kret and the Phra Nang Klao bridge, a step inland of the water */
const FAR_LIGHTS: P[] = (() => {
  const out: P[] = [];
  for (let i = 1; i < CHAO.length - 1; i++) {
    const [x, z] = CHAO[i];
    if (z < -36 || z > -15) continue;
    const dx = CHAO[i + 1][0] - CHAO[i - 1][0];
    const dz = CHAO[i + 1][1] - CHAO[i - 1][1];
    const l = Math.hypot(dx, dz) || 1;
    for (const side of [-1, 1]) {
      const o = CHAO_W / 2 + 0.5;
      out.push([x + (-dz / l) * o * side, z + (dx / l) * o * side]);
    }
  }
  return out;
})();
const Finale: React.FC<{t: number; night: number}> = ({t, night}) => {
  const k = candleK(t);
  if (k < 0.02) return null;
  return (
    <group>
      {/* the jars with candles in a ring at the chedi's foot: the cover's jar, small, by the hundred */}
      {CANDLE_JARS.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <group scale={[0.16, 0.2 * k, 0.16]}>
            <mesh position={[0, 0.5, 0]} castShadow>
              <sphereGeometry args={[0.55, 10, 8]} />
              <meshStandardMaterial color="#a85a35" roughness={0.85} />
            </mesh>
          </group>
          <Glow p={[0, 0.25 * k, 0]} r={0.065 + 0.006 * Math.sin(t * 11 + i)} c="#ffd27a" o={night * k * 1.4} />
        </group>
      ))}
      {/* the candles along the island's shore: small sharp points */}
      {SHORE_JARS.map(([x, z], i) => (
        <Glow key={`s${i}`} p={[x, 0.12, z]} r={0.05 + 0.006 * Math.sin(t * 9 + i)} c="#ffcf70" o={night * k * 1.4} />
      ))}
      {/* the warm uplights: two lamps at the chedi's foot on the camera's side and one behind, lighting it from below */}
      {night > 0.05 && (
        <>
          <pointLight position={[CHEDI[0] + 0.5, 0.35, CHEDI[1] - 1.3]} color="#ffb35a" intensity={night * k * 2.4} distance={6} decay={2} />
          <pointLight position={[CHEDI[0] - 0.9, 0.35, CHEDI[1] - 0.9]} color="#ffc070" intensity={night * k * 1.6} distance={6} decay={2} />
          <pointLight position={[CHEDI[0] + 0.4, 0.5, CHEDI[1] + 1.4]} color="#ff9a48" intensity={night * k * 1.0} distance={5} decay={2} />
        </>
      )}
      {/* the floodlight pool round the chedi */}
      {night > 0.05 && (
        <mesh position={[CHEDI[0], 0.04, CHEDI[1]]} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[1.0, 24]} />
          <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={night * 0.35 * k} />
        </mesh>
      )}
      {/* the city down the river: lamps along both banks of the Chao Phraya from Pak Kret to the bridges */}
      {FAR_LIGHTS.map((p, i) => (
        <Glow key={`f${i}`} p={[p[0], 0.3, p[1]]} r={0.09} c={i % 3 ? '#ffd890' : '#fff1c8'} o={night * k} />
      ))}
      {/* Pak Kret's riverside lights across the water */}
      {Array.from({length: 14}, (_, i) => (
        <Glow key={i} p={[PAK_KRET[0] - 1.6 + (i % 7) * 0.5, 0.35 + Math.floor(i / 7) * 0.25, PAK_KRET[1] + 1.2 + (i % 7) * 0.45]} r={0.05} c="#ffd890" o={night * k} />
      ))}
    </group>
  );
};

export const NonthaburiLandmarks: React.FC<LandmarkProps> = ({Y, t, night}) => (
  <group>
    <Hero t={t} />
    {t > 2.6 && <TalatKhwan t={t} Y={Y} />}
    <Cut t={t} Y={Y} />
    <Fort t={t} Y={Y} />
    <Kret t={t} Y={Y} />
    <Mon t={t} Y={Y} night={night} />
    <Orchards t={t} Y={Y} />
    <Hall t={t} Y={Y} night={night} />
    <BridgeLamps Y={Y} night={night} />
    <Purple t={t} Y={Y} night={night} />
    <Gov Y={Y} night={night} />
    <NewHall Y={Y} />
    <Finale t={t} night={night} />
    {/* the kilns' glow over the island at night */}
    {night > 0.05 && <Glow p={[KILNS[0], 0.3, KILNS[1] + 0.8]} r={0.12} c="#ff9a3c" o={night * 0.8} />}
  </group>
);
