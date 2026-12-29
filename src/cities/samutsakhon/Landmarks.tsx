// Samut Sakhon's landmarks and moving things; every position comes from actors.ts (checked by check_story).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {HipRoof} from '../../engine/parts';
import {riverLength, riverPointAt} from '../../engine/river';
import type {CityLayout, PathRiver} from '../../engine/types';
import {random} from 'remotion';
import {ramp} from '../../lib';
import {
  BOUGH, CARS, DIGGERS, DUSK_MOUNDS, DUSK_RAKER, ESCORTS, FISH_PORTERS, GODOWN, HEAPS, HERO_ROT, JETTY, MOORED, MOUND_R, OUTBOUND,
  PANS, PASSENGERS, PORTERS, RAIL_L, RAKER_AT, ROAD_CARS, SAILS, SALT_BOATS, SALT_RAKERS, SHEDS, TC_JETTY, WINDMILLS, along, arrivingJunk, secondJunk, STOCKADE, STOCKADE_R, STOCKADE_POSTS, postK, hallK,
  bargeAt, carAt, crustK, digFront, digK, diggerAt, earthBoatAt, campAt, BANK_PLANTS, plantK, SPOIL_OFF, faceD, GANG_L, GANGS, wetLag, duskK, escortAt, fadeAfter, fadeIn, ferryAt, ferryK, fishPorterAt, fleetK, heapK, heroK,
  moundK, projD, outboundAt, passengerAt, porterAt, rakeK, roadCarAt, saltBoatAt, saltK, smooth, trackTo, stationK, waitK, WAITING, trainAt, HAMLET_HOUSES, HAMLET_TREES, PORT_HOUSES, PORT_STALLS, PORT_TREES, trawlerAt, earlyK, millK,
} from './actors';
import {
  Box, CLOTHES, Coach, Deck, Flag, FlatWater, Figure, INDIGO, Junk, Loco, LongTail, PlankBoat, Raker, RoyalBarge, SALT, SEA_C, SaltMound, Shed,
  Shophouse, Trawler, UNDYED, WHITE, Windmill, hash, shapeOf,
} from './models';
import {CANAL_W, CUT, FORT, THACHIN, THACHIN_W, HERO_AT, KHOKKHAM_OLD, MAHACHAI_CANAL, OLD_W, HERO_S, MARKET, MOUND_RX, RAIL, SEA, STATION, type P} from './places';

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

// ------------------------------------------------------------------ บ้านท่าจีน: the riverside village (v5)
const ROOFS = ['#8a7448', '#9a8458', '#7a6440'];
const WALLS = ['#a88a60', '#9a7a52', '#b89a6e'];
const StiltHouse: React.FC<{i: number}> = ({i}) => (
  <group>
    {/* a stilt house: posts, a raised room, a deck and a thatched hip roof */}
    {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[a * 0.17, 0.08, b * 0.13]} s={[0.04, 0.16, 0.04]} c="#5a4632" />))}
    <Box p={[0, 0.25, -0.03]} s={[0.4, 0.2, 0.3]} c={WALLS[i % 3]} />
    <Box p={[0, 0.16, 0.2]} s={[0.36, 0.03, 0.16]} c="#8a7050" />
    <Box p={[0, 0.25, 0.12]} s={[0.1, 0.13, 0.01]} c="#3a2a1e" />
    <HipRoof w={0.5} l={0.42} h={0.22} y={0.35} color={ROOFS[i % 3]} />
  </group>
);
/** a coconut palm (v5b, [local]: the crowns read as green letter Ts): a leaning trunk and a crown of 7 fronds spread evenly round
 *  its top, each turned on its own (a group per frond, so the turn and the droop never share one rotation), rising from the
 *  crown and drooping outward, with a cluster of coconuts under it; height, lean and turn vary from tree to tree */
const Palm: React.FC<{s: number; r: number; seed?: number}> = ({s, r, seed = 0}) => {
  const h = 0.72 + 0.32 * hash(seed * 13 + 1);
  const lean = 0.06 + 0.16 * hash(seed * 17 + 2);
  return (
    <group rotation-y={r} scale={s}>
      <group rotation-z={-lean}>
        <mesh position={[0, h / 2, 0]}>
          <cylinderGeometry args={[0.024, 0.036, h, 5]} />
          <meshStandardMaterial color="#7a6448" roughness={1} />
        </mesh>
        <group position={[0, h, 0]}>
          {[0, 1, 2, 3, 4, 5, 6].map((q) => (
            <group key={q} rotation-y={(q / 7) * Math.PI * 2 + hash(seed * 7 + q) * 0.5}>
              {/* the inner half rises out of the crown, the outer half droops */}
              <group rotation-x={1.05 + 0.15 * hash(seed + q * 3)}>
                <mesh position={[0, 0.11, 0]}>
                  <boxGeometry args={[0.08, 0.22, 0.015]} />
                  <meshStandardMaterial color={q % 2 ? '#4f8a36' : '#5e9a3e'} roughness={0.9} side={THREE.DoubleSide} />
                </mesh>
                <group position={[0, 0.21, 0]} rotation-x={0.75}>
                  <mesh position={[0, 0.1, 0]}>
                    <boxGeometry args={[0.065, 0.2, 0.012]} />
                    <meshStandardMaterial color={q % 2 ? '#467e30' : '#538c38'} roughness={0.9} side={THREE.DoubleSide} />
                  </mesh>
                </group>
              </group>
            </group>
          ))}
          {[0, 1, 2].map((q) => (
            <mesh key={`c${q}`} position={[Math.cos(q * 2.1) * 0.035, -0.04, Math.sin(q * 2.1) * 0.035]} scale={0.028}>
              <sphereGeometry args={[1, 6, 5]} />
              <meshStandardMaterial color="#6a5a2a" roughness={0.8} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};
/** footpaths from each hamlet house to its nearest neighbour (short ones only) */
const HAMLET_PATHS = HAMLET_HOUSES.flatMap((a, i) => {
  let best = -1;
  let bd = 1e9;
  HAMLET_HOUSES.forEach((b, j) => {
    const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (j !== i && d < bd) {
      bd = d;
      best = j;
    }
  });
  return best > i && bd < 1.5 ? [{a, b: HAMLET_HOUSES[best], len: bd}] : [];
});
const Hamlets: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => (
  <group>
    {HAMLET_HOUSES.map(([x, z], i) => (
      <group key={i} position={[x, terrainH(x, z), z]} rotation-y={(Math.floor(hash(i * 5) * 4) * Math.PI) / 2} scale={0.95 + 0.2 * hash(i)}>
        <StiltHouse i={i} />
        {/* someone at most doors: at work in the yard or walking to the neighbours */}
        {i % 3 === 0 && (
          <group position={[0.1 + 0.2 * Math.sin(t * 0.7 + i), 0, 0.42]} rotation-y={Math.sin(t * 0.7 + i) > 0 ? 1.4 : -1.7} scale={0.28}>
            <Figure c={CLOTHES[i % 5]} step={t * 1.5 + i} hat={i % 2 ? '#c8a868' : undefined} />
          </group>
        )}
      </group>
    ))}
    {HAMLET_PATHS.map(({a, b, len}, i) => {
      const x = (a[0] + b[0]) / 2;
      const z = (a[1] + b[1]) / 2;
      return <Box key={`p${i}`} p={[x, terrainH(x, z) + 0.012, z]} s={[0.1, 0.02, Math.max(0.05, len - 0.4)]} r={Math.atan2(b[0] - a[0], b[1] - a[1])} c="#b8a678" />;
    })}
    {HAMLET_TREES.map(([x, z], i) => (
      <group key={`t${i}`} position={[x, terrainH(x, z), z]}>
        <Palm s={0.85 + 0.4 * hash(i * 3)} r={i * 2.3} seed={i} />
      </group>
    ))}
  </group>
);
/** v5: egrets rise off the fields between the hamlets and the pans as the drone turns south over them (21.2-21.9 s), and fly
 *  off west, out of every frame before the salt beat's shots begin (22 s) */
const EGRETS = 16;
const Egrets: React.FC<{t: number}> = ({t}) => {
  const u = (t - 21.2) / 0.7;
  if (u < 0 || u > 1) return null;
  return (
    <group>
      {Array.from({length: EGRETS}, (_, i) => {
        const v = Math.max(0, u - hash(i * 3) * 0.25);
        const x = 24.5 + (hash(i) - 0.5) * 3 - v * 11;
        const z = 8.0 + (hash(i * 7) - 0.5) * 2.5 - v * 7;
        const y = 0.12 + v * v * 5 + v * 1.2;
        const flap = Math.sin(t * 22 + i * 1.3);
        const s = 0.32 * (1 - smooth((u - 0.85) / 0.15));
        return (
          <group key={i} position={[x, y, z]} rotation-y={-2.2} scale={s}>
            <Box p={[0, 0, 0]} s={[0.12, 0.1, 0.36]} c="#f6f4ee" />
            <Box p={[0, 0.06, 0.2]} s={[0.05, 0.06, 0.12]} c="#f6f4ee" />
            {[-1, 1].map((w) => (
              <group key={w} position={[w * 0.06, 0.03, 0]} rotation-z={w * (0.2 + 0.7 * flap * Math.min(1, v * 8))}>
                <Box p={[w * 0.22, 0, 0]} s={[0.44, 0.02, 0.2]} c="#eeece4" />
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
};
const Village: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const sk = fadeIn('port', t, 1.0) * fadeAfter('port', t);
  return (
    <group>
      {PORT_HOUSES.map((h) => {
        const k = smooth((Y - h.y0) / 1.2);
        if (k < 0.02) return null;
        return (
          <group key={h.i} position={[h.x, terrainH(h.x, h.z), h.z]} rotation-y={h.rot} scale={[h.s, h.s * k, h.s]}>
            {/* a stilt house: posts, a raised room, a deck to the water and a thatched hip roof */}
            {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[a * 0.17, 0.08, b * 0.13]} s={[0.04, 0.16, 0.04]} c="#5a4632" />))}
            <Box p={[0, 0.25, -0.03]} s={[0.4, 0.2, 0.3]} c={WALLS[h.i % 3]} />
            <Box p={[0, 0.16, 0.2]} s={[0.36, 0.03, 0.16]} c="#8a7050" />
            <Box p={[0, 0.25, 0.12]} s={[0.1, 0.13, 0.01]} c="#3a2a1e" />
            <HipRoof w={0.5} l={0.42} h={0.22} y={0.35} color={ROOFS[h.i % 3]} />
          </group>
        );
      })}
      {PORT_TREES.map((p, i) => {
        const y = terrainH(p.x, p.z);
        return p.nipa ? (
          <group key={`t${i}`} position={[p.x, y, p.z]} rotation-y={i * 1.7} scale={p.s * 0.8}>
            {[0, 1, 2, 3, 4, 5].map((q) => (
              <mesh key={q} position={[0, 0.22, 0]} rotation-y={(q / 6) * Math.PI * 2} rotation-z={0.55 + 0.12 * (q % 2)}>
                <boxGeometry args={[0.035, 0.5, 0.09]} />
                <meshStandardMaterial color={q % 2 ? '#5f8f3a' : '#6e9a44'} roughness={0.9} />
              </mesh>
            ))}
          </group>
        ) : (
          <group key={`t${i}`} position={[p.x, y, p.z]}>
            <Palm s={p.s} r={i * 2.3} seed={500 + i} />
          </group>
        );
      })}
      {/* the market at the jetty's foot: awnings over baskets, jars and bolts of cloth off the junks */}
      {sk > 0.02 &&
        PORT_STALLS.map((p, i) => (
          <group key={`s${i}`} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={sk}>
            {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[a * 0.14, 0.15, b * 0.1]} s={[0.025, 0.3, 0.025]} c="#5a4632" />))}
            <Box p={[0, 0.31, 0]} s={[0.36, 0.02, 0.28]} c={['#c8a040', '#b8582e', '#d8c9a6', '#a8282a'][i]} />
            <Box p={[0, 0.07, 0]} s={[0.26, 0.04, 0.18]} c="#8a6a40" />
            {[-0.08, 0, 0.08].map((x, q) => (
              <mesh key={q} position={[x, 0.13, (q - 1) * 0.04]} scale={[0.04, 0.05, 0.04]}>
                <sphereGeometry args={[1, 7, 5]} />
                <meshStandardMaterial color={['#5a6a7a', '#c8a878', '#8a3a2a'][(q + i) % 3]} roughness={0.7} />
              </mesh>
            ))}
            <group position={[0.05, 0, 0.22]} rotation-y={Math.PI} scale={0.27}>
              <Figure c={CLOTHES[(i + 1) % 5]} hat={i % 2 ? '#c8a868' : undefined} />
            </group>
          </group>
        ))}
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
        <group position={[b.x, 0.1, b.z]} rotation-y={b.rot} scale={0.52 * k}>
          <RoyalBarge paddle={b.paddle ? t : undefined} broken={b.broken} />
        </group>
      )}
      {Array.from({length: ESCORTS}, (_, i) => {
        const e = escortAt(i, t);
        if (!e) return null;
        return (
          <group key={i} position={[e.x, 0.1, e.z]} rotation-y={e.rot} scale={0.45 * k}>
            <PlankBoat L={1.2} c="#7a2a22" crew={5} paddle={e.paddle ? t + i : undefined} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2248: คลองมหาชัย dug by the levy, gang by gang
/** a matte skin over the engine's glossy water near `c` (within R), segment by segment as the engine draws it (a box per
 *  segment, a disc per joint): the engine's water flares white in the low sun (v4c at the canal mouth, v5 on the Tha Chin) */
type MatteSeg = {x: number; z: number; rot: number; w: number; len: number; r?: number};
const matteSegs = (paths: [P[], number][], c: P, R: number): MatteSeg[] =>
  paths.flatMap(([P, W]) => {
    const near = (x: number, z: number) => Math.hypot(x - c[0], z - c[1]) < R;
    const segs = P.slice(1).map((b, i) => {
      const a = P[i];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return {x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, rot: Math.atan2(b[0] - a[0], b[1] - a[1]), w: W - 0.05, len: len + 0.1};
    });
    const joints = P.slice(1, -1).map(([x, z]) => ({x, z, rot: 0, w: 0, len: 0, r: W / 2 - 0.03}));
    return [...segs, ...joints].filter((m) => near(m.x, m.z));
  });
const MATTE_SEGS = matteSegs([[MAHACHAI_CANAL.slice(0, MAHACHAI_CANAL.length - 1), CANAL_W], [KHOKKHAM_OLD, OLD_W]], CUT[0], 6.5);
/** the Tha Chin through the town, from the rail beat's end through the fleet and on to the road (v5: a white flare at 33 s) */
const RIVER_MATTE = matteSegs([[THACHIN, THACHIN_W]], [-2, 2], 14);
const Matte: React.FC<{segs: MatteSeg[]; k: number}> = ({segs, k}) =>
  k < 0.01 ? null : (
    <group>
      {segs.map((m, i) =>
        m.r ? (
          <mesh key={`mj${i}`} position={[m.x, 0.103, m.z]}>
            <cylinderGeometry args={[m.r, m.r, 0.004, 14]} />
            <meshStandardMaterial color="#3f8fc0" roughness={0.9} transparent opacity={k} depthWrite={false} />
          </mesh>
        ) : (
          <mesh key={`ms${i}`} position={[m.x, 0.103, m.z]} rotation-y={m.rot}>
            <boxGeometry args={[m.w, 0.004, m.len]} />
            <meshStandardMaterial color="#3f8fc0" roughness={0.9} transparent opacity={k} depthWrite={false} />
          </mesh>
        ),
      )}
    </group>
  );
const SEG = 1.0;
const EARTH = '#6a5038';
const SPOIL = '#7a5a3a';
const Canal: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => {
  if (digFront(t) <= 0.02) return null;
  const k = digK(t);
  const lag = wetLag(t);
  const [a, b] = CUT;
  const rot = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const box = (d0: number, d1: number, y: number, c: string, key: string, wet: boolean) => {
    const m = along(CUT, (d0 + d1) / 2);
    return (
      <mesh key={key} position={[m.x, y, m.z]} rotation-y={rot}>
        <boxGeometry args={[0.8, 0.03, d1 - d0 + 0.02]} />
        {wet ? <meshStandardMaterial color={SEA_C} roughness={0.9} /> : <meshStandardMaterial color={c} roughness={0.95} />}
      </mesh>
    );
  };
  const pk = plantK(t);
  return (
    <group>
      {pk > 0.02 &&
        BANK_PLANTS.map((pl, i) => (
          <group key={`pl${i}`} position={[pl.x, terrainH(pl.x, pl.z), pl.z]} rotation-y={pl.rot} scale={pl.s * pk}>
            {pl.nipa ? (
              // a nipa palm: fronds straight from the mud, no trunk
              [0, 1, 2, 3, 4, 5].map((q) => (
                <mesh key={q} position={[0, 0.22, 0]} rotation-y={(q / 6) * Math.PI * 2} rotation-z={0.55 + 0.12 * (q % 2)}>
                  <boxGeometry args={[0.035, 0.5, 0.09]} />
                  <meshStandardMaterial color={q % 2 ? '#5f8f3a' : '#6e9a44'} roughness={0.9} />
                </mesh>
              ))
            ) : (
              // mangrove scrub: low dark clumps on stilt roots
              <group>
                {[[0, 0.16, 0, 0.2], [0.14, 0.12, 0.05, 0.14], [-0.1, 0.11, -0.08, 0.13]].map(([x, y, z, r], q) => (
                  <mesh key={q} position={[x, y, z]} scale={[r, r * 0.8, r]}>
                    <icosahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color={q ? '#3f6e3a' : '#36603a'} roughness={0.95} flatShading />
                  </mesh>
                ))}
                {[0, 1, 2].map((q) => (
                  <mesh key={`r${q}`} position={[Math.cos(q * 2.1) * 0.12, 0.04, Math.sin(q * 2.1) * 0.12]} rotation-z={0.5} rotation-y={q * 2.1}>
                    <cylinderGeometry args={[0.012, 0.012, 0.12, 4]} />
                    <meshStandardMaterial color="#5a4632" />
                  </mesh>
                ))}
              </group>
            )}
          </group>
        ))}
      {/* the old canal by the junction gets a matte skin through the canal beat: the engine's glossy water flared white in
          the low sun there (v4c); it fades in and out so the water never changes in one frame */}
      <Matte segs={MATTE_SEGS} k={smooth((t - 15.0) / 0.5) * (1 - smooth((t - 21.2) / 0.5))} />
      {Array.from({length: GANGS}, (_, g) => {
        const start = g * GANG_L;
        const f = faceD(g, t);
        if (f - start < 0.02) return null;
        const wetEnd = Math.max(start, f - lag);
        const mid = along(CUT, (start + f) / 2);
        const y = terrainH(mid.x, mid.z);
        const n = Math.ceil((f - start) / SEG);
        return (
          <group key={g}>
            {wetEnd - start > 0.01 && box(start, wetEnd, y + 0.035, EARTH, 'w', true)}
            {f - wetEnd > 0.01 && box(wetEnd, f, y + 0.02, EARTH, 'd', false)}
            {/* one low ridge of dug earth along each side, laid out as the stretch is dug (v4c: separate heaps read as boulders) */}
            {k > 0.02 &&
              [-1, 1].map((s) => {
                const q = along(CUT, (start + f) / 2);
                const L = f - start;
                const ox = Math.cos(rot) * s * SPOIL_OFF;
                const oz = -Math.sin(rot) * s * SPOIL_OFF;
                return (
                  <group key={`sp${s}`} position={[q.x + ox, y, q.z + oz]} rotation-y={rot} scale={[1, k, 1]}>
                    {/* a rounded ridge: half a cylinder laid along the cut, flattened */}
                    <mesh rotation-x={Math.PI / 2} scale={[1, 1, 0.26]} receiveShadow>
                      <cylinderGeometry args={[0.3, 0.3, L, 10, 1, false, Math.PI / 2, Math.PI]} />
                      <meshStandardMaterial color="#9a7a56" roughness={1} flatShading />
                    </mesh>
                  </group>
                );
              })}
            {k > 0.02 &&
              (() => {
                const e = earthBoatAt(g, t);
                if (!e) return null;
                return (
                  <group position={[e.x, y + 0.04, e.z]} rotation-y={e.rot} scale={0.5 * k}>
                    <PlankBoat L={1.1} crew={2} load={SPOIL} paddle={t * 0.6 + g} />
                  </group>
                );
              })()}
          </group>
        );
      })}
      {k > 0.02 &&
        Array.from({length: GANGS}, (_, g) => {
          const c = campAt(g);
          const cy = terrainH(c.x, c.z);
          return (
            <group key={`camp${g}`} position={[c.x, cy, c.z]} rotation-y={c.rot} scale={k}>
              {[-0.55, 0.55].map((dz, s) => (
                <group key={s} position={[s ? 0.25 : -0.2, 0, dz]} rotation-y={s * 0.4}>
                  {[[-0.28, -0.2], [0.28, -0.2], [-0.28, 0.2], [0.28, 0.2]].map(([px, pz], q) => (
                    <Box key={q} p={[px, 0.17, pz]} s={[0.04, 0.34, 0.04]} c="#6a4a2a" />
                  ))}
                  <HipRoof w={0.8} l={0.58} h={0.22} y={0.34} color="#b89a5a" />
                </group>
              ))}
              {/* the cooking fire and a pot */}
              <mesh position={[0.55, 0.06, 0]}>
                <cylinderGeometry args={[0.08, 0.1, 0.1, 8]} />
                <meshStandardMaterial color="#3a3a3a" roughness={0.8} />
              </mesh>
              <mesh position={[0.55, 0.02, 0]}>
                <coneGeometry args={[0.07, 0.08, 6]} />
                <meshBasicMaterial color="#ff9a3a" toneMapped={false} />
              </mesh>
              {/* cooking smoke, puffs rising and thinning */}
              {[0, 1, 2, 3].map((q) => {
                const u = (t * 0.45 + q / 4 + g * 0.13) % 1;
                return (
                  <mesh key={`sm${q}`} position={[0.55 + 0.12 * u, 0.15 + u * 0.6, 0.05 * Math.sin(u * 5 + g)]} scale={0.05 + 0.09 * u}>
                    <sphereGeometry args={[1, 8, 6]} />
                    <meshStandardMaterial color="#d8d4cc" roughness={1} transparent opacity={0.55 * (1 - u) * smooth(u * 6)} depthWrite={false} />
                  </mesh>
                );
              })}
              {/* two guards of the levy with red flags, at the camp's edge */}
              {[-1, 1].map((q) => (
                <group key={`gd${q}`} position={[-0.05, 0, q * 1.05]} rotation-y={q > 0 ? Math.PI : 0} scale={0.3}>
                  <Figure c={q > 0 ? '#a8282a' : INDIGO} hat="#3a2a1a" />
                  <mesh position={[0.22, 1.0, 0]}>
                    <cylinderGeometry args={[0.025, 0.025, 2.0, 5]} />
                    <meshStandardMaterial color="#5a3a22" />
                  </mesh>
                  <group position={[0.22, 0, 0]}>
                    <Flag kind="red" w={0.55} h={0.36} y={1.78} wave={t * 2 + g + q} />
                  </group>
                </group>
              ))}
              {[0, 1, 2].map((m) => (
                <group key={m} position={[0.55 + Math.cos(m * 2.1) * 0.3, 0, Math.sin(m * 2.1) * 0.3]} rotation-y={-m * 2.1 - Math.PI / 2} scale={0.3}>
                  <Figure c={CLOTHES[(g + m) % 5]} arm={m === 1 ? 0.4 + 0.3 * Math.sin(t * 2 + g) : undefined} hat={m === 0 ? '#c8a868' : undefined} />
                </group>
              ))}
            </group>
          );
        })}
      {k > 0.02 &&
        Array.from({length: DIGGERS}, (_, i) => {
          const p = diggerAt(i, t);
          if (!p) return null;
          const sw = Math.sin(t * 5 + i * 1.7);
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z) + p.y, p.z]} rotation-y={p.rot} scale={0.36 * k}>
              <Figure c={CLOTHES[(i + 2) % 5]} step={p.carry ? p.step : 0} arm={p.dig ? 0.5 + 0.5 * sw : p.carry ? undefined : p.pass !== undefined ? 0.9 : 0.1} hat={i % 3 === 0 ? '#c8a868' : undefined} />
              {/* a hoe swung into the earth */}
              {p.dig && (
                <mesh position={[0.2, 0.7, 0.2]} rotation-x={0.6 + 0.6 * sw}>
                  <cylinderGeometry args={[0.025, 0.025, 0.8, 4]} />
                  <meshStandardMaterial color="#8a6a40" />
                </mesh>
              )}
              {/* a basket passed along the line, swinging from one neighbour toward the next */}
              {p.pass !== undefined && (
                <group position={[0.14 * p.pass, 0.62, 0.22]}>
                  <mesh>
                    <cylinderGeometry args={[0.13, 0.1, 0.16, 8, 1, true]} />
                    <meshStandardMaterial color="#b89058" roughness={0.9} side={THREE.DoubleSide} />
                  </mesh>
                  <mesh position={[0, 0.07, 0]} scale={[0.12, 0.06, 0.12]}>
                    <sphereGeometry args={[1, 8, 5]} />
                    <meshStandardMaterial color={SPOIL} roughness={0.95} />
                  </mesh>
                </group>
              )}
              {/* the shoulder pole and its two baskets of earth (empty on the way back) */}
              {p.carry && (
                <>
                  <Box p={[0, 0.82, 0]} s={[0.04, 0.04, 0.9]} c="#8a6a40" />
                  {[-1, 1].map((s) => (
                    <group key={s} position={[0, 0.56, s * 0.42]}>
                      <mesh>
                        <cylinderGeometry args={[0.13, 0.1, 0.18, 8, 1, true]} />
                        <meshStandardMaterial color="#b89058" roughness={0.9} side={THREE.DoubleSide} />
                      </mesh>
                      {p.loaded && (
                        <mesh position={[0, 0.08, 0]} scale={[0.12, 0.06, 0.12]}>
                          <sphereGeometry args={[1, 8, 5]} />
                          <meshStandardMaterial color={SPOIL} roughness={0.95} />
                        </mesh>
                      )}
                    </group>
                  ))}
                </>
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
  const rk = earlyK(t) * fadeAfter('salt', t);
  return (
    <group>
      {PANS.map((p, i) => {
        const k = p.early ? earlyK(t) : smooth((Y - p.year) / 6);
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
      {WINDMILLS.map(([x, z], i) => {
        const mk = millK(i, t, Y);
        if (mk < 0.02) return null;
        return (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={0.5 + i * 0.3} scale={0.9 * mk}>
            <Windmill spin={t * (1.6 + 0.2 * (i % 3)) + i} />
          </group>
        );
      })}
      {HEAPS.map(([x, z], j) => {
        const k = heapK(j, Y);
        if (k < 0.05) return null;
        return (
          // a steep cone heaped up on the pan's floor, growing whole (v4: a flat base growing out read as a white disc)
          <group key={j} position={[x, terrainH(x, z) + 0.04, z]} scale={[0.28 * k, 0.55 * k, 0.28 * k]}>
            <SaltMound c={mix(SALT, '#f8d8c0', d * 0.6)} glow={glow * 0.8} base={false} />
          </group>
        );
      })}
      {rk > 0.02 &&
        SALT_RAKERS.map((r, i) => (
          <group key={i} position={[r.x, terrainH(r.x, r.z), r.z]} rotation-y={r.rot} scale={0.34 * rk}>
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
  const to = trackTo(t);
  const st = stationK(t);
  const wk = waitK(t);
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
      {/* the first passengers wait on the platform for the train */}
      {wk > 0.02 && (
        <group position={[STATION[0], terrainH(STATION[0], STATION[1]), STATION[1]]} rotation-y={Math.atan2(RAIL[3][0] - RAIL[2][0], RAIL[3][1] - RAIL[2][1])}>
          {Array.from({length: WAITING}, (_, i) => (
            <group key={i} position={[0.17 + (i % 2) * 0.07, 0.1, -0.6 + i * 0.15]} rotation-y={-Math.PI / 2 + (hash(i) - 0.5) * 0.8} scale={0.28 * wk}>
              <Figure c={CLOTHES[(i + 3) % 5]} hat={i % 3 === 1 ? '#e8e0c8' : undefined} />
              {i % 3 === 0 && <Box p={[0.18, 0.35, 0]} s={[0.16, 0.18, 0.1]} c="#8a6a40" />}
            </group>
          ))}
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
// v5: the shophouses go up on the clock as the line comes in (27.4-29.3 s), around the station and its waiting passengers
const Row: React.FC<{t: number; terrainH: TH}> = ({t, terrainH}) => (
  <group>
    {ROW.map((s, j) => {
      const k = smooth((t - (27.4 + j * 0.24)) / 0.7);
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

// ------------------------------------------------------------------ the river's own boats (v5c)
/** [local] (comment 8173956484): the engine's generic boats loop the whole Tha Chin, so from 2516 one passed through the Rama II
 *  deck. They are drawn here instead, with the engine's own seeds, speeds and lanes, kept to the river below the bridge (from
 *  1.6 past the deck's crossing to 2 short of the mouth) and turning back at each end instead of wrapping (a boat is the
 *  same either way round, so the turn never shows) */
const TC_RIVER: PathRiver = {path: THACHIN, width: THACHIN_W};
const NO_L = {} as CityLayout;
const TC_LEN = riverLength(NO_L, TC_RIVER);
const BRIDGE_D = projD(THACHIN, [-12.95, 0.6]);
const BOAT_A0 = BRIDGE_D + 1.6;
const BOAT_A1 = TC_LEN - 2;
const RIVER_BOATS = Array.from({length: 6}, (_, i) => ({
  at: random(`boz${i}`) * Math.max(0, TC_LEN - 6) + Math.min(3, TC_LEN / 2),
  sp: (random(`bos${i}`) < 0.5 ? -1 : 1) * (1.5 + random(`bov${i}`) * 2),
  off: (random(`boo${i}`) - 0.5) * THACHIN_W * 0.5,
}));
const RiverBoats: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = ramp(Y, 1545, 1645) * (1 - ramp(Y, 2026, 2046));
  if (k <= 0.02) return null;
  const W = BOAT_A1 - BOAT_A0;
  return (
    <group>
      {RIVER_BOATS.map((b, i) => {
        const u = (((b.at + t * b.sp * 4) % (2 * W)) + 2 * W) % (2 * W);
        const p = riverPointAt(NO_L, TC_RIVER, BOAT_A0 + (u < W ? u : 2 * W - u), b.off);
        return (
          <mesh key={i} position={[p.x, 0.15, p.z]} rotation-y={Math.PI / 2 - p.angle} scale={k} castShadow>
            <boxGeometry args={[0.45, 0.2, 1.6]} />
            <meshStandardMaterial color="#6a4a2e" />
          </mesh>
        );
      })}
    </group>
  );
};

export const SamutSakhonLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => {
  const sea = useMemo(() => SEA_SHAPE, []);
  return (
    <group>
      <FlatWater shape={sea} />
      <RiverBoats t={t} Y={Y} />
      <Giant t={t} terrainH={terrainH} />
      <Sails t={t} Y={Y} />
      <Port t={t} Y={Y} terrainH={terrainH} />
      <Village t={t} Y={Y} terrainH={terrainH} />
      <Hamlets t={t} terrainH={terrainH} />
      <Egrets t={t} />
      <Barge t={t} terrainH={terrainH} />
      <Canal t={t} terrainH={terrainH} />
      <Salt t={t} Y={Y} night={night} terrainH={terrainH} />
      <Fort Y={Y} terrainH={terrainH} />
      <Rail t={t} Y={Y} terrainH={terrainH} />
      <Row t={t} terrainH={terrainH} />
      <Fleet t={t} Y={Y} night={night} terrainH={terrainH} />
      <Matte segs={RIVER_MATTE} k={smooth((t - 30.6) / 0.8) * (1 - smooth((t - 43.0) / 0.8))} />
      <RoadCars t={t} terrainH={terrainH} />
      <Dusk t={t} night={night} terrainH={terrainH} />
    </group>
  );
};
void hash;
void WHITE;
