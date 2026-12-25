// Narathiwat's landmarks and moving things; every position comes from actors.ts (checked by check_story).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {LandmarkProps} from '../../engine/types';
import {
  BANK_CROWD, BEACHED, BUDDHA_ROT, BUILDERS, CALLBACK_AT, CALLBACK_S, CARRIERS, CARS, FAMILIES, FLEET, LINERS, MARCHERS, PALACE_WAVERS,
  PILGRIMS, PINES, RACKS, SAILS, TOWN_LAMPS, VILLAGERS, VILLAGE_HOUSES, buddhaK, callbackK, carAt, carrierAt, duskK, fadeAfter, fadeIn,
  familyStep, flagK, giantAt, hallK, hash, heroK, inboundAt, kiteRunnerAt, launchAt, marcherAt, mosqueK, outboundAt, palaceK,
  pilgrimAt, smooth, villageK,
  LAMP_BOATS,
} from './actors';
import {Box, Car, Casuarina, Flag, FlatWater, GoldenBuddha, Hall, Kolek, Launch, Palace, Parasol, Person, Rack, StiltHouse, TelokManok, Wau, shapeOf, type Who} from './models';
import {FLAG, HALL, HERO_S, KHAO_KONG, MOSQUE, PALACE, SEA} from './places';

type TH = LandmarkProps['terrainH'];
const SEA_SHAPE = shapeOf(SEA);
const MOORINGS: [number, number][] = [[8.0, -1.4], [8.15, -2.2], [8.3, -2.9], [8.5, -3.6], [8.7, -4.3], [8.9, -4.9]];
const MIX: Who[] = ['man', 'woman', 'man', 'thai', 'woman', 'thaiwoman'];

// ------------------------------------------------------------------ the cover: the giant kolek riding the gulf
const Giant: React.FC<{t: number}> = ({t}) => {
  const k = heroK(t);
  if (k < 0.02) return null;
  const g = giantAt(t);
  // it settles into the gulf as it shrinks (never gone in one frame)
  return (
    <group position={[g.x, -(1 - k) * HERO_S * 0.5, g.z]} rotation-y={g.rot}>
      <group rotation-z={g.roll} rotation-x={g.pitch} scale={HERO_S * (0.6 + 0.4 * k)}>
        <Kolek paint={0} sail={1} crew={3} t={t} />
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ sails in the gulf before the motor age
const Sails: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const k = 1 - smooth((Y - 1960) / 12);
  if (k < 0.02) return null;
  return (
    <group>
      {SAILS.map(([x, z], i) => (
        <group key={i} position={[x + Math.sin(t * 0.15 + i) * 0.8, 0.04, z + Math.cos(t * 0.12 + i) * 0.5]} rotation-y={1.2 + i} scale={1.8 * k}>
          <Kolek paint={i + 1} sail={1} crew={1} />
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ ราว 2160-2180: the mosque at ตะโละมาเนาะ
const Mosque: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const st = mosqueK(t, Y);
  const y = terrainH(MOSQUE[0], MOSQUE[1]);
  const crew = fadeIn('mosque', t, 1.0) * fadeAfter('mosque', t);
  return (
    <group>
      <group position={[MOSQUE[0], y, MOSQUE[1]]}>
        <TelokManok k={st} />
      </group>
      {crew > 0.02 &&
        Array.from({length: CARRIERS}, (_, i) => {
          const p = carrierAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * crew}>
              <Person who="man" i={i} step={t * 1.4 + i * 0.5} />
              {/* the timber the pair carries on their shoulders, front man's end */}
              {p.load && i % 2 === 0 && <Box p={[0.14, 1.1, -0.4]} s={[0.12, 0.12, 1.0]} c="#8a6038" />}
            </group>
          );
        })}
      {crew > 0.02 &&
        BUILDERS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.atan2(MOSQUE[0] - x, MOSQUE[1] - z)} scale={0.28 * crew}>
            <Person who="man" i={i + 3} arm={0.4 + 0.6 * Math.max(0, Math.sin(t * 7 + i * 1.3))} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ the fishing village at the mouth; its kolek fleet
const Village: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const life = fadeIn('fishing', t, 1.0) * fadeAfter('fishing', t);
  return (
    <group>
      {VILLAGE_HOUSES.map(([x, z], j) => {
        const k = villageK(j, VILLAGE_HOUSES.length, Y);
        if (k < 0.02) return null;
        return (
          <group key={j} position={[x, terrainH(x, z), z]} rotation-y={Math.PI / 2 + (hash(j) - 0.5) * 0.3}>
            <StiltHouse k={k} i={j} />
          </group>
        );
      })}
      {RACKS.map(([x, z], j) => (
        <group key={j} position={[x, terrainH(x, z), z]} rotation-y={0.3 * j}>
          <Rack k={villageK(j * 6, VILLAGE_HOUSES.length, Y)} />
        </group>
      ))}
      {life > 0.02 &&
        VILLAGERS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.PI / 2 + hash(i + 4)} scale={0.28 * life}>
            <Person who={i % 2 ? 'woman' : 'man'} i={i} arm={i % 3 === 0 ? Math.max(0, Math.sin(t * 4 + i)) * 0.8 : undefined} />
          </group>
        ))}
    </group>
  );
};
const Fleet: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const out = fadeAfter('fishing', t);
  const inK = fadeIn('payoff', t, 1.2);
  const lamps = duskK(t);
  // moored at the village bank between the beats (they grow back after the fishing beat, leave before the payoff)
  const moored = Y < 1780 ? 0 : smooth((t - 16.0) / 1.0) * (1 - smooth((t - 44.0) / 1.0));
  return (
    <group>
      {Array.from({length: FLEET}, (_, i) => {
        const o = outboundAt(i, t);
        if (o && out > 0.02)
          return (
            <group key={`o${i}`} position={[o.x, 0.04, o.z]} rotation-y={o.rot} scale={0.62 * out}>
              <Kolek paint={i} sail={o.sail} crew={2} t={t} />
            </group>
          );
        const n = inboundAt(i, t);
        if (n && inK > 0.02)
          return (
            <group key={`n${i}`} position={[n.x, 0.04, n.z]} rotation-y={n.rot} scale={0.62 * inK}>
              <Kolek paint={i} sail={n.sail} crew={2} lamps={lamps} t={t} />
            </group>
          );
        if (moored < 0.02) return null;
        const [x, z] = MOORINGS[i];
        return (
          <group key={`m${i}`} position={[x, 0.04 + Math.sin(t * 1.3 + i) * 0.01, z]} rotation-y={-0.35} scale={0.62 * moored}>
            <Kolek paint={i} crew={0} />
          </group>
        );
      })}
    </group>
  );
};

// ------------------------------------------------------------------ 2458: the hall at มะนาลอ, the launch, the procession
const Town: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const hk = hallK(Y);
  const f = flagK(t, Y);
  const rk = fadeIn('rename', t, 1.0) * fadeAfter('rename', t);
  const l = launchAt(t);
  const hy = terrainH(HALL[0], HALL[1]);
  const fy = terrainH(FLAG[0], FLAG[1]);
  return (
    <group>
      {hk > 0.02 && (
        <group position={[HALL[0], hy, HALL[1]]} rotation-y={Math.PI / 2} scale={[0.8, 0.8 * hk, 0.8]}>
          <Hall />
        </group>
      )}
      {hk > 0.02 && (
        <group position={[FLAG[0], fy, FLAG[1]]} scale={[1, hk, 1]}>
          <Box p={[0, 0.06, 0]} s={[0.3, 0.12, 0.3]} c="#cfc4ae" />
          <Box p={[0, 1.0, 0]} s={[0.035, 2.0, 0.035]} c="#e8e2d2" />
          {f > 0.02 && <Flag kind={Y < 1917 ? 'th' : 'thai'} w={0.42} h={0.28} y={0.3 + 1.6 * f} wave={t * 2.5} />}
        </group>
      )}
      {l && rk > 0.02 && (
        <group position={[l.x, 0.04, l.z]} rotation-y={l.rot} scale={0.62 * rk}>
          <Launch t={t} smoke={l.moving ? 1 : 0.4} flag="th" />
        </group>
      )}
      {rk > 0.02 &&
        Array.from({length: MARCHERS}, (_, i) => {
          const p = marcherAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.28 * rk}>
              {/* officials in white; the Malay notables behind them in baju and songkok */}
              <Person who={i < 7 ? 'thai' : 'man'} i={i < 7 ? 0 : i} step={p.walking ? t * 1.6 + i * 0.5 : 0} />
              {i === 0 && <Parasol c="#f0f0e8" h={1.5} />}
            </group>
          );
        })}
      {rk > 0.02 &&
        LINERS.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={i % 2 ? -Math.PI / 2 : Math.PI / 2} scale={0.27 * rk}>
            <Person who={MIX[i % MIX.length]} i={i} arm={i % 3 === 0 ? Math.max(0, Math.sin(t * 5 + i)) * 0.8 : undefined} />
          </group>
        ))}
    </group>
  );
};

// ------------------------------------------------------------------ 2512: the golden Buddha on เขากง; pilgrims
const Buddha: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const k = buddhaK(t, Y);
  const y = terrainH(KHAO_KONG[0], KHAO_KONG[1]);
  const pk = fadeAfter('buddha', t);
  return (
    <group>
      <group position={[KHAO_KONG[0], y, KHAO_KONG[1]]} rotation-y={BUDDHA_ROT} scale={0.9}>
        <GoldenBuddha k={k} />
      </group>
      {pk > 0.02 &&
        Array.from({length: PILGRIMS}, (_, i) => {
          const p = pilgrimAt(i, t);
          if (!p) return null;
          return (
            <group key={i} position={[p.x, terrainH(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.27 * pk}>
              <Person who={i % 3 === 2 ? 'monk' : i % 2 ? 'thaiwoman' : 'thai'} i={0} step={p.walking ? t * 1.3 + i * 0.6 : 0} />
            </group>
          );
        })}
    </group>
  );
};

// ------------------------------------------------------------------ 2516: the palace on its hill; the royal cars
const PalaceScene: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const k = palaceK(t, Y);
  const ck = fadeAfter('palace', t);
  return (
    <group>
      <group position={[PALACE[0], terrainH(PALACE[0], PALACE[1]), PALACE[1]]} rotation-y={0.2} scale={1.4}>
        <Palace k={k} />
      </group>
      {ck > 0.02 &&
        Array.from({length: CARS}, (_, i) => {
          const c = carAt(i, t);
          if (!c) return null;
          return (
            <group key={i} position={[c.x, terrainH(c.x, c.z) + 0.02, c.z]} rotation-y={c.rot} scale={1.1 * ck}>
              <Car c={i === 1 || i === 2 ? '#1e1e22' : '#f2f2ee'} />
            </group>
          );
        })}
      {ck > 0.02 &&
        fadeIn('palace', t, 0.6) > 0.02 &&
        [
          [19.4, 6.4],
          [19.9, 6.4],
          [20.4, 6.55],
          [17.3, 4.9],
          [17.7, 5.1],
        ].map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.PI} scale={0.27 * ck * fadeIn('palace', t, 0.6)}>
            <Person who={MIX[i % MIX.length]} i={i} arm={0.5 + 0.4 * Math.sin(t * 6 + i)} />
          </group>
        ))}
    </group>
  );
};
void PALACE_WAVERS;

// ------------------------------------------------------------------ หาดนราทัศน์: casuarinas, families, a wau kite
const UP = new THREE.Vector3(0, 1, 0);
const KiteString: React.FC<{from: [number, number, number]; to: [number, number, number]; k: number; t: number}> = ({from, to, k, t}) => {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const d = b.clone().sub(a);
  const len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize());
  const mid = a.clone().add(b).multiplyScalar(0.5);
  return (
    <group>
      <mesh position={mid} quaternion={q}>
        <cylinderGeometry args={[0.005, 0.005, len, 3]} />
        <meshBasicMaterial color="#f4f0e0" />
      </mesh>
      <group position={to} scale={0.9 * k}>
        <Wau t={t} />
      </group>
    </group>
  );
};
const Beach: React.FC<{t: number; Y: number; terrainH: TH}> = ({t, Y, terrainH}) => {
  const k = fadeIn('narathat', t, 1.0) * fadeAfter('narathat', t);
  const r = kiteRunnerAt(t);
  return (
    <group>
      {PINES.map(([x, z], i) => (
        <group key={i} position={[x, terrainH(x, z), z]} scale={0.7 + 0.25 * hash(i + 11)}>
          <Casuarina t={t} i={i} />
        </group>
      ))}
      {Y > 1900 &&
        BEACHED.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z) + 0.02, z]} rotation-y={Math.PI / 2 + 0.3} scale={0.62}>
            <Kolek paint={i + 2} crew={0} />
          </group>
        ))}
      {k > 0.02 &&
        FAMILIES.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.PI / 2 + (hash(i) - 0.5)} scale={0.27 * (i % 4 === 3 ? 0.7 : 1) * k}>
            <Person who={MIX[i % MIX.length]} i={i} step={familyStep(i, t)} arm={i % 5 === 0 ? 0.6 + 0.3 * Math.sin(t * 2 + i) : undefined} />
          </group>
        ))}
      {k > 0.02 && (
        <group>
          {[0, 1].map((j) => (
            <group key={j} position={[r.x - j * 0.25, terrainH(r.x, r.z), r.z - j * 0.3]} scale={0.2 * k}>
              <Person who="thai" i={j + 2} step={t * 2.2 + j} arm={0.9} />
            </group>
          ))}
          {/* the wau over the sea beside the children, its string down to the first one's hand */}
          <KiteString from={[r.x, terrainH(r.x, r.z) + 0.24, r.z]} to={[r.x + 0.9, 1.5 + 0.08 * Math.sin(t * 1.3), r.z + 0.5]} k={k} t={t} />
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ the payoff: the mouth at dusk; the callback kolek; lights
const Payoff: React.FC<{t: number; night: number; terrainH: TH}> = ({t, night, terrainH}) => {
  const ck = callbackK(t);
  const lamps = Math.max(duskK(t), night);
  const crowd = fadeIn('payoff', t, 0.8);
  return (
    <group>
      {ck > 0.02 && (
        <group position={[CALLBACK_AT[0], 0.04 + Math.sin(t * 1.1) * 0.015, CALLBACK_AT[1]]} rotation-y={0.8}>
          <group rotation-z={Math.sin(t * 0.9) * 0.03} scale={CALLBACK_S * ck}>
            <Kolek paint={0} sail={0.9} crew={2} lamps={lamps} t={t} />
          </group>
        </group>
      )}
      {crowd > 0.02 &&
        BANK_CROWD.map(([x, z], i) => (
          <group key={i} position={[x, terrainH(x, z), z]} rotation-y={Math.PI / 2 + (hash(i + 2) - 0.5) * 0.6} scale={0.27 * crowd}>
            <Person who={MIX[i % MIX.length]} i={i} arm={i % 3 === 0 ? 0.5 + 0.4 * Math.sin(t * 5 + i) : undefined} />
          </group>
        ))}
      {lamps > 0.02 && (
        <>
          {/* the lamplight on the festival kolek: a warm pool over it that lights its painted hull and sail */}
          <pointLight position={[CALLBACK_AT[0] + 0.9, 0.55, CALLBACK_AT[1] - 0.7]} color="#ffc070" intensity={1.6 * lamps} distance={4} decay={2} />
          <pointLight position={[CALLBACK_AT[0] - 1.6, 0.8, CALLBACK_AT[1] + 2.4]} color="#ffb060" intensity={3 * lamps} distance={6} decay={2} />
          {/* a pale moon rim on the water round the boat, and a cool fill from the sea */}
          <mesh position={[CALLBACK_AT[0] + 0.6, 0.025, CALLBACK_AT[1] - 0.9]} rotation-x={-Math.PI / 2} rotation-z={0.9} scale={[1.2, 3.6, 1]}>
            <circleGeometry args={[1, 32]} />
            <meshBasicMaterial color="#cfd8f0" transparent opacity={0.16 * lamps} depthWrite={false} toneMapped={false} />
          </mesh>
          <directionalLight position={[CALLBACK_AT[0] + 8, 6, CALLBACK_AT[1] - 6]} color="#9fb4ff" intensity={0.6 * lamps} />
        </>
      )}
      {lamps > 0.02 &&
        LAMP_BOATS.map((b, i) => (
          <group key={`lb${i}`} position={[b.x, 0.04 + Math.sin(t * 1.2 + i) * 0.01, b.z]} rotation-y={b.rot} scale={0.62 * lamps}>
            <Kolek paint={i + 1} crew={1} lamps={lamps} t={t} />
          </group>
        ))}
      {lamps > 0.02 &&
        TOWN_LAMPS.map(([x, z], j) => (
          <group key={j} position={[x, terrainH(x, z), z]}>
            <Box p={[0, 0.25, 0]} s={[0.02, 0.5, 0.02]} c="#3a3a3a" />
            <mesh position={[0, 0.52, 0]} scale={0.075 * (0.4 + 0.6 * lamps)}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshBasicMaterial color="#ffd890" toneMapped={false} />
            </mesh>
            {/* lit windows of the house the lamp stands by */}
            <mesh position={[0.22, 0.2, 0.1]} scale={[0.18, 0.09, 0.02]}>
              <boxGeometry />
              <meshBasicMaterial color="#ffcf80" toneMapped={false} transparent opacity={0.85 * lamps} />
            </mesh>
          </group>
        ))}
    </group>
  );
};

export const NarathiwatLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => {
  const sea = useMemo(() => SEA_SHAPE, []);
  return (
    <group>
      <FlatWater shape={sea} />
      <Giant t={t} />
      <Sails t={t} Y={Y} />
      <Mosque t={t} Y={Y} terrainH={terrainH} />
      <Village t={t} Y={Y} terrainH={terrainH} />
      <Fleet t={t} Y={Y} />
      <Town t={t} Y={Y} terrainH={terrainH} />
      <Buddha t={t} Y={Y} terrainH={terrainH} />
      <PalaceScene t={t} Y={Y} terrainH={terrainH} />
      <Beach t={t} Y={Y} terrainH={terrainH} />
      <Payoff t={t} night={night} terrainH={terrainH} />
    </group>
  );
};
