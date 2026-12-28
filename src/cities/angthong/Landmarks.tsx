import React from 'react';
import {random} from 'remotion';
import {ramp} from '../../lib';
import {Elephant, HipRoof, SmallChedi, Viharn} from '../../engine/parts';
import type {LandmarkProps} from '../../engine/types';
import {Cart, Walker} from '../nan/figures';
import {
  BANK_DIR, BARGES, BUDDHA_H, CARTS, DRUMMERS, FAIR, FAIR_CROWD, FINALE_STALLS, FAIR_DRUM_R, FERRIES, HAULERS, HAUL_DIR, HAUL_FROM, HAUL_TO,
  MARCHERS, PAIRS, PORTERS, BURMESE, IMAGE_L, PER_ROPE, ROPES, ROPE_STEP, WATCHERS, burmeseAt, elephantAt, MUSTER_MEN, musterManAt, musterBannerAt, MUSTER_BRIDGE, MUSTER_HOUSES, MUSTER_TREES, MIGRANT_HOUSES, MIGRANT_TREES, HERDS, buffaloAt, MIGRANT_CARTS, MIGRANT_GROUPS, PER_GROUP, migrantAt, migrantCartAt, ropeStart, watcherAt, PAMOK_TREES_AT, PAMOK_CHEDI, SETTLERS, SHELLS, STRIKES, WISET_BOATS, WISET_HOUSES, bankK, bargeAt, beatK, callbackK, cartAt,
  clamp01, drummerAt, fairBoom, fairCrowdAt, ferryAt, festK, floodK, giltK, hash, haulerAt, heroPose, imageAt, leaderAt,
  marcherAt, pairAt, pairLook, pavilionK, porterAt, riceK, ringAt, riseK, scaffoldK, settlerAt, smooth, wisetBoatAt, wisetHouseK,
  workshopK,
} from './actors';
import {Beater, GiantDrum, GreatBuddha, RecliningBuddha} from './hero';
import {CHAI_SONGKHRAM_SITE, COVER_AT, COVER_R, DRUMS, KHUN_IN, LANDING, WAT_MUANG, WISET} from './places';

const PERSON = 0.34;
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation-y={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
/** a small boat facing +z: a hull, an awning, `rowers` seated walkers */
const Boat: React.FC<{len: number; c: string; rowers?: number; t: number; roof?: boolean}> = ({len, c, rowers = 0, t, roof}) => (
  <group>
    <mesh position={[0, 0.12, 0]} scale={[0.3, 0.14, len / 2]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color={c} roughness={0.7} side={2} />
    </mesh>
    {roof && <Box p={[0, 0.42, -len * 0.08]} s={[0.5, 0.06, len * 0.42]} c="#c9a46a" />}
    {Array.from({length: rowers}, (_, i) => (
      <group key={i} position={[0, 0.06, -len * 0.32 + (i * len * 0.64) / Math.max(1, rowers - 1)]} scale={0.3}>
        <Walker step={0} i={i + 1} still />
        <mesh position={[0.5, 0.9, 0]} rotation-z={0.6 + Math.sin(t * 5 + i) * 0.3}>
          <boxGeometry args={[0.06, 1.4, 0.08]} />
          <meshStandardMaterial color="#c9a46a" />
        </mesh>
      </group>
    ))}
  </group>
);
/** a Thai stilt house: posts, a plank room, a steep thatch roof (w across, l along) */
const StiltHouse: React.FC<{w?: number; l?: number; c?: string; roof?: string}> = ({w = 0.6, l = 0.8, c = '#8a6239', roof = '#a88a52'}) => (
  <group>
    {[-1, 1].map((x) =>
      [-1, 1].map((z) => <Box key={`${x}${z}`} p={[(x * w) / 2.4, 0.14, (z * l) / 2.4]} s={[0.05, 0.28, 0.05]} c="#5a4128" />),
    )}
    <Box p={[0, 0.42, 0]} s={[w, 0.28, l]} c={c} />
    <HipRoof w={w * 1.25} l={l * 1.15} h={0.36} y={0.56} color={roof} />
  </group>
);

// ------------------------------------------------------------------ the cover: the giant drum on the rice plain
const Hero: React.FC<{t: number}> = ({t}) => {
  if (t > 4.2) return null;
  const h = heroPose(t);
  if (h.k < 0.02) return null;
  const R = COVER_R;
  return (
    <group>
      <group position={[h.x, R * 0.98 - (1 - h.k) * R * 2.4, h.z]} scale={R}>
        <group rotation-z={h.roll}>
          <GiantDrum shiver={h.shiver} />
        </group>
        {/* the giant beater, from above the drum's right shoulder down onto the front head */}
        {h.lift > 0.02 && (
          <group position={[0.75, 1.55, 0.95]} rotation-x={0.25 - h.beat * 0.55} rotation-z={0.55 - h.beat * 0.25} scale={h.lift}>
            <Beater />
          </group>
        )}
      </group>
      {/* the rings a strike sends out over the paddies */}
      {STRIKES.map((s, i) => {
        const r = ringAt(s, t);
        return r && r.o > 0.02 ? (
          <mesh key={i} position={[COVER_AT[0], 0.06, COVER_AT[1]]} rotation-x={-Math.PI / 2}>
            <ringGeometry args={[r.r * 0.93, r.r, 64]} />
            <meshStandardMaterial color="#fff3c4" transparent opacity={r.o} depthWrite={false} />
          </mesh>
        ) : null;
      })}
      {/* the golden rice under it: a ripe field */}
      <mesh position={[(COVER_AT[0] - 2), 0.03, COVER_AT[1]]} rotation-x={-Math.PI / 2} scale={[R * 1.6, R * 1.0, 1]} receiveShadow>
        <circleGeometry args={[1, 48]} />
        <meshStandardMaterial color="#d4b24a" roughness={1} transparent opacity={1 - smooth((t - 3.0) / 0.9)} depthWrite={false} />
      </mesh>
    </group>
  );
};

// ------------------------------------------------------------------ wiset (2127): the old town on the Noi
const Wiset: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  if (Y > 1850) return null;
  const k = beatK('wiset', t);
  return (
    <group>
      {WISET_HOUSES.map(([x, z], j) => {
        const hk = wisetHouseK(j, t, Y);
        if (hk < 0.02) return null;
        return (
          <group key={j} position={[x, 0, z]} rotation-y={hash(j) * 0.6 - 0.3 + Math.PI / 2} scale={[1.25, 1.25 * hk, 1.25]}>
            <StiltHouse c={j % 3 ? '#8a6239' : '#7a5530'} />
          </group>
        );
      })}
      {/* วัดขุมทอง: the town's wat, a white chedi and a viharn by the landing */}
      <SmallChedi pos={[WISET[0] + 2.6, 0, WISET[1] - 1.6]} scale={0.55} k={wisetHouseK(3, t, Y)} color="#efe9dc" />
      <Viharn pos={[WISET[0] + 2.4, 0, WISET[1] + 0.2]} k={wisetHouseK(4, t, Y)} rot={Math.PI / 2} scale={0.42} />
      {k > -0.1 &&
        k < 1.12 &&
        Array.from({length: WISET_BOATS}, (_, i) => {
          const p = wisetBoatAt(i, t);
          return p ? (
            <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot}>
              <Boat len={1.4} c={i % 2 ? '#6b4325' : '#7d5530'} t={t} rowers={p.landed ? 0 : 2} roof={i % 2 === 0} />
            </group>
          ) : null;
        })}
    </group>
  );
};

// ------------------------------------------------------------------ Pa Mok: the haul, and the image ever after
const BANK_ROT = -Math.atan2(BANK_DIR[1], BANK_DIR[0]);
const BankTree: React.FC = () => (
  <group>
    <mesh position={[0, 0.25, 0]} castShadow>
      <cylinderGeometry args={[0.06, 0.08, 0.5, 6]} />
      <meshStandardMaterial color="#5a4128" roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.78, 0]} castShadow>
      <dodecahedronGeometry args={[0.45, 0]} />
      <meshStandardMaterial color="#2f6a35" flatShading roughness={0.9} />
    </mesh>
  </group>
);
/** a monk standing: saffron robe over the left shoulder, shaved head; the Walker's build (~1.7 tall at scale 1) */
const Monk: React.FC = () => (
  <group>
    {[-1, 1].map((x) => (
      <mesh key={x} position={[x * 0.1, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.06, 0.6, 6]} />
        <meshStandardMaterial color="#b98258" roughness={0.9} />
      </mesh>
    ))}
    <mesh position={[0, 0.98, 0]} castShadow>
      <capsuleGeometry args={[0.2, 0.62, 4, 8]} />
      <meshStandardMaterial color="#c8661f" roughness={0.9} />
    </mesh>
    <mesh position={[0, 1.6, 0.02]} castShadow>
      <sphereGeometry args={[0.14, 10, 8]} />
      <meshStandardMaterial color="#b98258" roughness={0.9} />
    </mesh>
  </group>
);
const PaMok: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const im = imageAt(t, Y);
  const k = beatK('pamok', t);
  const bk = bankK(t, Y);
  const pk = pavilionK(t, Y);
  const live = k > -0.1 && k < 1.1;
  return (
    <group>
      {/* the image, square across the haul, on its rollers while it moves */}
      <group position={[im.x, 0, im.z]} rotation-y={BANK_ROT}>
        <group position={[-IMAGE_L / 2, 0, 0]} scale={IMAGE_L}>
          <RecliningBuddha glow={night * 0.6} />
        </group>
        {live &&
          im.u < 0.995 &&
          Array.from({length: 5}, (_, j) => {
            // rollers: logs under the base, turning as it goes
            const off = ((j * 0.32 - im.u * 2.0) % 1.6 + 1.6) % 1.6 - 0.8;
            return (
              <mesh key={j} position={[0, 0.05, off * 0.55]} rotation={[im.u * 30, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.06, 0.06, IMAGE_L * 1.05, 6]} />
                <meshStandardMaterial color="#7a5232" roughness={0.9} />
              </mesh>
            );
          })}
      </group>
      {/* the old viharn on the eroding bank: it leans toward the river as the bank goes, then is gone */}
      {Y < 1736 && (
        <group position={[HAUL_FROM[0], 0, HAUL_FROM[1]]} rotation-y={BANK_ROT}>
          <group rotation-x={-bk * 0.35} position-y={-bk * 0.25} scale={[1, 1 - smooth((k - 0.55) / 0.3), 1]}>
            {[-1, 0, 1].map((x) => (
              <Box key={x} p={[x * IMAGE_L * 0.55, 0.42, -0.5]} s={[0.1, 0.84, 0.1]} c="#e9e2d2" />
            ))}
            <Box p={[0, 0.34, -0.56]} s={[IMAGE_L * 1.2, 0.68, 0.08]} c="#d9d0bd" />
          </group>
        </group>
      )}
      {/* the bank's edge breaking away: a raw earth face where the old site stood */}
      {bk > 0.02 && (
        <group position={[HAUL_FROM[0], 0, HAUL_FROM[1]]} rotation-y={BANK_ROT}>
          <Box p={[0, 0.012, -0.25]} s={[IMAGE_L * 1.25, 0.02, 0.4 * bk]} c="#8a6a48" />
        </group>
      )}
      {/* the haulers on their two ropes */}
      {live &&
        Array.from({length: HAULERS}, (_, i) => {
          const p = haulerAt(i, t, Y);
          return p ? (
            <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={PERSON}>
              <group rotation-x={p.moving ? 0.25 : 0}>
                <Walker step={p.moving ? t * 1.1 + i * 0.37 : 0} i={i % 4 === 0 ? 0 : i} still={!p.moving} />
              </group>
            </group>
          ) : null;
        })}
      {live &&
        ROPES.map((line) => {
          const len = ropeStart + (PER_ROPE - 1) * ROPE_STEP;
          const cx = im.x + HAUL_DIR[0] * (len / 2 + 0.25) + BANK_DIR[0] * line;
          const cz = im.z + HAUL_DIR[1] * (len / 2 + 0.25) + BANK_DIR[1] * line;
          return (
            <mesh
              key={line}
              position={[cx, 0.3, cz]}
              rotation-y={Math.atan2(HAUL_DIR[0], HAUL_DIR[1])}
              rotation-order="YXZ"
              rotation-x={Math.PI / 2}
            >
              <cylinderGeometry args={[0.022, 0.022, len, 5]} />
              <meshStandardMaterial color="#d8c48a" />
            </mesh>
          );
        })}
      {/* monks (saffron) and villagers watching from both sides of the new site */}
      {live &&
        Array.from({length: WATCHERS}, (_, i) => {
          const w = watcherAt(i);
          return (
            <group key={i} position={[w.x, 0, w.z]} rotation-y={w.rot} scale={PERSON}>
              {w.monk ? <Monk /> : <Walker step={0} i={i + 2} still />}
            </group>
          );
        })}
      {/* Wat Pa Mok's grounds on the bank: a chedi behind the new site and the bank's trees either side of the haul */}
      <SmallChedi pos={[PAMOK_CHEDI[0], 0, PAMOK_CHEDI[1]]} scale={0.9} k={1} color="#e9e2d2" />
      {PAMOK_TREES_AT.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} scale={0.8 + hash(j + 40) * 0.5}>
          <BankTree />
        </group>
      ))}
      {/* the new viharn round the image at its new place: walls, then the roof goes on */}
      {pk > 0.02 && (
        <group position={[HAUL_TO[0], 0, HAUL_TO[1]]} rotation-y={BANK_ROT}>
          {[-1, 1].map((z) => (
            <Box key={z} p={[0, 0.36 * pk, z * 0.62]} s={[IMAGE_L * 1.2, 0.72 * pk, 0.08]} c="#efe9dc" />
          ))}
          {/* the roof grows out from the ridge (x and z), not switched on whole: at full size it covers the image in one frame */}
          {smooth((pk - 0.5) / 0.5) > 0.02 && (
            <group scale={[smooth((pk - 0.5) / 0.5), 1, smooth((pk - 0.5) / 0.5)]}>
              <HipRoof w={IMAGE_L * 1.3} l={1.5} h={0.8} y={0.72} color="#8e3a2a" />
            </group>
          )}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ Wat Khun Inthapramun: the open-air reclining image
const KhunIn: React.FC<{night: number}> = ({night}) => (
  <group position={[KHUN_IN[0], 0, KHUN_IN[1]]} rotation-y={0.2}>
    <Box p={[0, 0.06, 0]} s={[5.4, 0.12, 1.4]} c="#d8cdb6" />
    {/* the brick stumps of the burned viharn's columns round it */}
    {Array.from({length: 10}, (_, i) => (
      <Box key={i} p={[-2.4 + (i % 5) * 1.2, 0.3, i < 5 ? -0.62 : 0.62]} s={[0.16, 0.36 + hash(i) * 0.2, 0.16]} c="#a8553a" />
    ))}
    <group position={[-2.3, 0.08, 0]} scale={4.6}>
      <RecliningBuddha glow={night * 0.5} />
    </group>
  </group>
);

// ------------------------------------------------------------------ Khun Rong Palat Chu's volunteers (2302)
type TH = LandmarkProps['terrainH'];
const PalatChu: React.FC<{t: number; th: TH}> = ({t, th}) => {
  const k = beatK('palatchu', t);
  if (k < -0.12 || k > 1.12) return null;
  const lead = leaderAt(t);
  return (
    <group>
      {Array.from({length: PAIRS}, (_, i) => {
        const p = pairAt(i, t);
        if (!p || p.fade < 0.02) return null;
        return (
          <group key={i} position={[p.x, th(p.x, p.z), p.z]} scale={PERSON * p.fade}>
            {/* the volunteers spar with their spears, lunging in and back; each man already wears the look he has in the
                files he walks into (pairLook), so nothing changes when he falls in */}
            {[-1, 1].map((s) => (
              <group key={s} position={[s * (0.75 - 0.16 * Math.max(0, p.swing * s)), 0, 0]} rotation-y={p.walking ? p.heading : (-s * Math.PI) / 2}>
                <Walker step={p.walking ? t * 2 + i : 0} i={pairLook(i, s)} spear still={!p.walking} />
              </group>
            ))}
          </group>
        );
      })}
      {lead && (
        <group position={[lead.x, th(lead.x, lead.z), lead.z]} rotation-y={lead.rot} scale={PERSON * 1.15}>
          <Walker step={t * 1.6} i={0} spear />
          {/* the banner */}
          <mesh position={[0.35, 1.6, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 2.6, 5]} />
            <meshStandardMaterial color="#5a4128" />
          </mesh>
          <Box p={[0.35, 2.6, -0.35]} s={[0.04, 0.5, 0.7]} c="#b0261c" />
        </group>
      )}
      {Array.from({length: MARCHERS}, (_, i) => {
        const p = marcherAt(i, t);
        return p ? (
          <group key={i} position={[p.x, th(p.x, p.z), p.z]} rotation-y={p.rot} scale={PERSON * p.fade}>
            <Walker step={p.walking ? t * 1.6 + i * 0.27 : 0} i={i} spear still={!p.walking} />
          </group>
        ) : null;
      })}
      {/* the Burmese line: indigo jackets, white headcloths, round shields; the war elephant behind with its howdah */}
      {Array.from({length: BURMESE}, (_, i) => {
        const p = burmeseAt(i, t);
        return p ? (
          <group key={i} position={[p.x, th(p.x, p.z), p.z]} rotation-y={p.rot} scale={PERSON}>
            <Burmese step={p.moving ? t * 1.5 + i * 0.31 : 0} i={i} />
          </group>
        ) : null;
      })}
      {(() => {
        const e = elephantAt(t);
        return e ? (
          <group position={[e.x, 0, e.z]} rotation-y={e.rot} scale={0.42}>
            <Elephant step={e.moving ? t * 2.2 : 0} howdah />
          </group>
        ) : null;
      })()}
    </group>
  );
};
/** a Burmese soldier: indigo jacket, white headcloth, a round shield and a short spear; ~1.7 tall at scale 1 */
const Burmese: React.FC<{step: number; i: number}> = ({step, i}) => {
  const a = Math.sin(step * Math.PI * 2) * 0.45;
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.1, 0.85, 0]} rotation-x={a * s}>
          <mesh position={[0, -0.42, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.06, 0.84, 6]} />
            <meshStandardMaterial color={i % 3 ? '#a8714a' : '#c68e5f'} roughness={0.9} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.12, 0]} castShadow>
        <capsuleGeometry args={[0.19, 0.4, 4, 8]} />
        <meshStandardMaterial color="#26355e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.6, 0.02]} castShadow>
        <sphereGeometry args={[0.14, 10, 8]} />
        <meshStandardMaterial color="#a8714a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.74, 0.02]} scale={[0.17, 0.09, 0.17]}>
        <sphereGeometry args={[1, 10, 6]} />
        <meshStandardMaterial color="#f4f1ea" roughness={0.9} />
      </mesh>
      <mesh position={[-0.26, 1.1, 0.16]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.26, 0.26, 0.05, 12]} />
        <meshStandardMaterial color="#8e3a2a" roughness={0.8} />
      </mesh>
      <mesh position={[0.26, 1.3, 0.1]} rotation-x={0.15} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 2.0, 5]} />
        <meshStandardMaterial color="#6b4a2a" />
      </mesh>
    </group>
  );
};

// ------------------------------------------------------------------ the move to บางแก้ว
const Move: React.FC<{t: number; th: TH}> = ({t, th}) => {
  const k = beatK('move', t);
  if (k < -0.1 || k > 1.1) return null;
  return (
    <group>
      {/* the migration already under way across the plain, families on foot and two ox-carts, heading for the convoy */}
      {MIGRANT_CARTS.map((_, c) => {
        const p = migrantCartAt(c, t);
        return p && p.fade > 0.02 ? (
          <group key={`mc${c}`} position={[p.x, th(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.38 * p.fade}>
            <Cart step={p.moving ? t * 1.2 + c * 2 : 0} />
          </group>
        ) : null;
      })}
      {Array.from({length: MIGRANT_GROUPS * PER_GROUP}, (_, j) => {
        const p = migrantAt(j, t);
        return p && p.fade > 0.02 ? (
          <group key={`mg${j}`} position={[p.x, th(p.x, p.z), p.z]} rotation-y={p.rot} scale={PERSON * p.fade}>
            <Walker step={p.moving ? t * 1.3 + j * 0.37 : 0} i={j + 3} load={j % 4 === 1} still={!p.moving} />
          </group>
        ) : null;
      })}
      {Array.from({length: CARTS}, (_, i) => {
        const p = cartAt(i, t);
        return p ? (
          <group key={i} position={[p.x, th(p.x, p.z), p.z]} rotation-y={p.rot} scale={0.38}>
            <Cart step={p.moving ? t * 1.2 + i : 0} />
          </group>
        ) : null;
      })}
      {/* the families walking beside their carts with what they carry, two to a cart */}
      {Array.from({length: CARTS * 2}, (_, j) => {
        const p = cartAt(j >> 1, t);
        if (!p) return null;
        const s = j % 2 ? 0.42 : -0.42;
        const back = 0.35 + (j % 2) * 0.3;
        const x = p.x + Math.cos(p.rot) * s - Math.sin(p.rot) * back;
        const z = p.z - Math.sin(p.rot) * s - Math.cos(p.rot) * back;
        return (
          <group key={`w${j}`} position={[x, th(x, z), z]} rotation-y={p.rot} scale={PERSON}>
            <Walker step={p.moving ? t * 1.3 + j * 0.4 : 0} i={j + 1} load={j % 3 === 0} still={!p.moving} />
          </group>
        );
      })}
      {Array.from({length: FERRIES}, (_, i) => {
        const p = ferryAt(i, t);
        return p ? (
          <group key={i} position={[p.x, 0.05, p.z]} rotation-y={p.rot}>
            <Boat len={1.0} c="#6b4325" t={t} rowers={2} roof />
          </group>
        ) : null;
      })}
      {Array.from({length: SETTLERS}, (_, i) => {
        const p = settlerAt(i, t);
        return p ? (
          <group key={i} position={[p.x, th(p.x, p.z), p.z]} rotation-y={p.rot} scale={PERSON}>
            <Walker step={t * 1.4 + i * 0.3} i={i} load={i % 3 === 0} still={!p.moving} />
          </group>
        ) : null;
      })}
    </group>
  );
};

// ------------------------------------------------------------------ the rice trade
const RiceBarge: React.FC = () => (
  <group>
    <mesh position={[0, 0.12, 0]} scale={[0.34, 0.16, 1.05]} castShadow>
      <sphereGeometry args={[1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color="#4a3020" roughness={0.75} side={2} />
    </mesh>
    {/* the deck: planks across the open hull, so the river's surface never shows inside it */}
    <mesh position={[0, 0.115, 0]} scale={[0.32, 1, 1.0]}>
      <cylinderGeometry args={[1, 1, 0.02, 14]} />
      <meshStandardMaterial color="#6b4a2c" roughness={0.85} />
    </mesh>
    {/* the arched rattan roof over the paddy */}
    <mesh position={[0, 0.2, -0.1]} rotation-x={Math.PI / 2} scale={[0.3, 1, 0.26]} castShadow>
      <cylinderGeometry args={[1, 1, 1.3, 10, 1, true, Math.PI / 2, Math.PI]} />
      <meshStandardMaterial color="#d6b878" roughness={0.9} side={2} />
    </mesh>
    <Box p={[0, 0.26, 0.72]} s={[0.4, 0.08, 0.3]} c="#d8c48a" />
  </group>
);
const Rice: React.FC<{t: number; Y: number}> = ({t, Y}) => {
  const rk = riceK(Y);
  const k = beatK('rice', t);
  return (
    <group>
      {k > -0.1 &&
        k < 1.1 &&
        Array.from({length: BARGES}, (_, i) => {
          const p = bargeAt(i, t);
          return p ? (
            // on the centreline at 0.9 ([local], 29 s): at 1.35 and 0.18 off the line the hull (0.9 wide, 2.8 long) was wider than
            // the 1.2 river on the bend and the banks cut it; now it is 0.6 wide and 1.9 long, inside the channel
            <group key={i} position={[p.x, 0.1, p.z]} rotation-y={p.rot} scale={0.9}>
              <RiceBarge />
            </group>
          ) : null;
        })}
      {rk > 0.02 && (
        <group>
          {/* the landing's jetty and the rice store, sacks stacked under its roof */}
          <Box p={[LANDING[0] - 0.35, 0.08, LANDING[1]]} s={[0.7, 0.06, 0.5]} c="#7a5a3a" />
          <group position={[LANDING[0] + 1.9, 0, LANDING[1] - 0.2]} scale={[1, rk, 1]}>
            <Box p={[0, 0.3, 0]} s={[0.9, 0.6, 1.2]} c="#8a6239" />
            <HipRoof w={1.1} l={1.4} h={0.45} y={0.6} color="#7a3e2a" />
          </group>
          {Array.from({length: 8}, (_, j) => (
            <Box key={j} p={[LANDING[0] + 0.55 + (j % 4) * 0.16, 0.05 + Math.floor(j / 4) * 0.1, LANDING[1] + 0.35]} s={[0.15, 0.1, 0.22]} c="#e2d3a8" />
          ))}
          {Y < 1960 &&
            Array.from({length: PORTERS}, (_, i) => {
              const p = porterAt(i, t);
              return (
                <group key={i} position={[p.x, 0, p.z]} rotation-y={p.rot} scale={PERSON * rk}>
                  <Walker step={t * 1.6 + i * 0.4} i={i} load={p.load} />
                </group>
              );
            })}
        </group>
      )}
    </group>
  );
};

// ------------------------------------------------------------------ Wat Muang: the great image
const WatMuang: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const rk = riseK(Y);
  const gk = giltK(Y);
  const sk = scaffoldK(Y);
  const fk = floodK(Y, night);
  const H = BUDDHA_H;
  return (
    <group position={[WAT_MUANG[0], 0, WAT_MUANG[1]]}>
      {/* the old wat on the site before the image: a viharn and a chedi */}
      <Viharn pos={[7.0, 0, 2.8]} k={1} rot={Math.PI / 2} scale={0.5} />
      <SmallChedi pos={[6.6, 0, -2.6]} scale={0.55} k={1} color="#efe9dc" />
      {rk > 0.02 && (
        <group rotation-y={Math.PI / 2} scale={H}>
          <GreatBuddha rise={rk} gilt={gk} flood={fk} />
        </group>
      )}
      {/* the scaffolding round the rising image: a lattice of poles that climbs with it */}
      {sk > 0.02 &&
        Array.from({length: 16}, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const r = 0.42 * H;
          const top = H * Math.min(0.98, rk * 1.02 + 0.04);
          return (
            <group key={i} position={[Math.cos(a) * r * 0.8, 0, Math.sin(a) * r]} scale={[1, sk, 1]}>
              <mesh position={[0, top / 2, 0]}>
                <cylinderGeometry args={[0.035, 0.035, top, 4]} />
                <meshStandardMaterial color="#9a8a6a" roughness={0.9} />
              </mesh>
            </group>
          );
        })}
      {sk > 0.02 &&
        Array.from({length: 7}, (_, j) => {
          const y = ((j + 1) / 8) * H * Math.min(0.98, rk * 1.02 + 0.04);
          return (
            <mesh key={j} position={[0, y, 0]} rotation-x={-Math.PI / 2} scale={[0.8, 1, 1]}>
              <ringGeometry args={[0.42 * H - 0.05, 0.42 * H + 0.05, 32]} />
              <meshStandardMaterial color="#9a8a6a" roughness={0.9} side={2} />
            </mesh>
          );
        })}
      {/* the tower crane beside it while it builds */}
      {sk > 0.02 && (
        <group position={[-1.5, 0, -0.62 * H]} scale={[1, sk, 1]}>
          <Box p={[0, H * 0.6, 0]} s={[0.3, H * 1.2, 0.3]} c="#e0a52a" />
          <group position={[0, H * 1.2, 0]} rotation-y={t * 0.5}>
            <Box p={[2.0, 0, 0]} s={[5.6, 0.2, 0.2]} c="#e0a52a" />
            <Box p={[-1.1, -0.12, 0]} s={[0.8, 0.5, 0.5]} c="#6f6a60" />
            <Box p={[3.6, -1.6 - Math.sin(t * 1.3) * 0.8, 0]} s={[0.04, 3.0, 0.04]} c="#2b2b2b" />
          </group>
        </group>
      )}
      {/* the finale (lead's review): the landing is close on the great image at night, and the people at its feet are tiny
          beside it. A drum troupe in a row before the lap (the cover's drum, one last time), pilgrims in an arc, stalls and
          lanterns round the plaza. All of it is east of the image, on the side it faces; it rises over 53.4-54.6 s, before
          the last 4 s. */}
      {t > 53.4 && <FinaleCrowd t={t} />}
      {/* the floodlights at night: warm pools at the image's feet */}
      {fk > 0.02 &&
        [-1, 1].map((s) => (
          <mesh key={s} position={[0.5 * H, 0.15, s * 0.25 * H]} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.6, 16]} />
            <meshBasicMaterial color="#ffd27a" toneMapped={false} transparent opacity={fk * 0.7} />
          </mesh>
        ))}
    </group>
  );
};

const FinaleCrowd: React.FC<{t: number}> = ({t}) => {
  const k = smooth((t - 53.4) / 1.2);
  if (k < 0.02) return null;
  return (
    <group>
      {/* the drum troupe: five drums in a row across the plaza before the lap, a drummer behind each, bobbing on the beat */}
      {Array.from({length: 5}, (_, i) => {
        const z = (i - 2) * 0.5;
        const bob = Math.max(0, Math.sin(t * 9.6 + i * 0.7)) * 0.04;
        return (
          <group key={`d${i}`} position={[4.3, 0, z]} rotation-y={-Math.PI / 2} scale={[1, k, 1]}>
            <group position={[0, 0, 0.32]}>
              <DrumShell />
            </group>
            <group position={[0, bob, 0]} scale={PERSON}>
              <Walker step={0} i={i % 2 ? 0 : 3} still />
            </group>
          </group>
        );
      })}
      {/* pilgrims in an arc behind the troupe, facing the image */}
      {Array.from({length: 30}, (_, i) => {
        const a = -0.75 + (i / 29) * 1.5 + (hash(i * 3) - 0.5) * 0.06;
        const r = 5.0 + (i % 3) * 0.3 + hash(i) * 0.1;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        return (
          <group key={`p${i}`} position={[x, 0, z]} rotation-y={Math.atan2(-x, -z)} scale={PERSON * k}>
            <Walker step={0} i={i} still />
          </group>
        );
      })}
      {/* stalls with a lantern each on the plaza's south arc */}
      {FINALE_STALLS.map(([x, z], i) => (
        <group key={`s${i}`} position={[x, 0, z]} rotation-y={-Math.atan2(z, x)} scale={[1, k, 1]}>
          <Box p={[0, 0.16, 0]} s={[0.55, 0.32, 0.4]} c="#e8dcc0" />
          <Box p={[0, 0.36, 0]} s={[0.65, 0.08, 0.5]} c={i % 2 ? '#b23a2a' : '#d9a33a'} />
          <mesh position={[0.4, 0.55, 0]}>
            <sphereGeometry args={[0.07, 8, 6]} />
            <meshBasicMaterial color="#ffcf73" toneMapped={false} transparent opacity={k * 0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ the drum village and the festival (the callback)
const DrumShell: React.FC<{c?: string}> = ({c = '#a3261e'}) => (
  <mesh position={[0, 0.16, 0]} castShadow>
    <cylinderGeometry args={[0.15, 0.15, 0.32, 12]} />
    <meshStandardMaterial color={c} roughness={0.5} />
  </mesh>
);
const DrumVillage: React.FC<{Y: number}> = ({Y}) => {
  const wk = workshopK(Y);
  if (wk < 0.02) return null;
  return (
    <group>
      {SHELLS.map(([x, z], j) => (
        <group key={j} position={[x, 0, z]} scale={[1, wk, 1]}>
          <DrumShell c={j % 3 ? '#a3261e' : '#c08a52'} />
        </group>
      ))}
      {[0, 1, 2].map((j) => (
        <group key={j} position={[DRUMS[0] - 1.0 + j * 1.2, 0, DRUMS[1] + 1.3]} rotation-y={Math.PI / 2} scale={[1, wk, 1]}>
          <StiltHouse w={0.7} l={0.9} c="#7a5530" roof="#8e4a32" />
        </group>
      ))}
    </group>
  );
};
const Fair: React.FC<{t: number; Y: number; night: number}> = ({t, Y, night}) => {
  const k = callbackK(t, Y);
  const fk = festK(t, Y);
  if (k < 0.02) return null;
  const boom = fairBoom(t);
  return (
    <group>
      {/* the giant drum back: on its frame in the field, heads to east and west */}
      <group position={[FAIR[0], FAIR_DRUM_R * 1.25, FAIR[1]]} rotation-y={Math.PI / 2} scale={FAIR_DRUM_R * k}>
        <GiantDrum shiver={boom * 0.5} />
      </group>
      <group position={[FAIR[0], 0, FAIR[1]]} scale={[1, k, 1]}>
        {[-1, 1].map((s) => (
          <Box key={s} p={[0, FAIR_DRUM_R * 0.55, s * FAIR_DRUM_R * 0.7]} s={[0.12, FAIR_DRUM_R * 1.1, 0.12]} c="#5a4128" />
        ))}
      </group>
      {/* the drummers: a ring of smaller drums, each beaten */}
      {Array.from({length: DRUMMERS}, (_, i) => {
        const d = drummerAt(i, t);
        return (
          <group key={i} position={[d.x, 0, d.z]} rotation-y={d.rot} scale={[1, fk, 1]}>
            <group position={[0, 0, 0.32]}>
              <DrumShell />
            </group>
            <group scale={PERSON}>
              <Walker step={0} i={i % 2 ? 0 : 3} still />
              <mesh position={[0.25, 1.15, 0.45]} rotation-x={0.4 + d.hit * 0.9}>
                <cylinderGeometry args={[0.04, 0.04, 0.9, 5]} />
                <meshStandardMaterial color="#c9a46a" />
              </mesh>
            </group>
          </group>
        );
      })}
      {Array.from({length: FAIR_CROWD}, (_, i) => {
        const [x, z] = fairCrowdAt(i, t);
        return (
          <group key={i} position={[x, 0, z]} rotation-y={Math.atan2(FAIR[0] - x, FAIR[1] - z)} scale={PERSON * fk}>
            <Walker step={0} i={i} still />
          </group>
        );
      })}
      {/* the festival's lanterns at dusk */}
      {night > 0.1 &&
        Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} position={[FAIR[0] + Math.cos(a) * 4.6, 0.9, FAIR[1] + Math.sin(a) * 3.6]}>
              <sphereGeometry args={[0.1, 8, 6]} />
              <meshBasicMaterial color="#ffb85a" toneMapped={false} transparent opacity={night * k} />
            </mesh>
          );
        })}
    </group>
  );
};

/** the farms on the plain west of the Chao Phraya: the village on the muster path (seen 13.5-14.5 s) and the farms along the
 *  migrants' path (20-20.5 s), stilt houses facing the path with trees round them, and the bamboo footbridge where the muster
 *  path crosses the Noi. Built before the clip opens and still there today (registered in the occupancy map). */
const Farmsteads: React.FC<{th: TH}> = ({th}) => (
  <group>
    {[...MUSTER_HOUSES, ...MIGRANT_HOUSES].map(([x, z, r], j) => (
      <group key={`fh${j}`} position={[x, th(x, z), z]} rotation-y={r}>
        <StiltHouse w={0.62 + (j % 3) * 0.06} l={0.8} c={j % 2 ? '#8a6239' : '#7a5533'} roof={j % 3 ? '#a88a52' : '#9c7b45'} />
      </group>
    ))}
    {[...MUSTER_TREES, ...MIGRANT_TREES].map(([x, z], j) => (
      <group key={`ft${j}`} position={[x, th(x, z), z]} scale={0.9 + (j % 4) * 0.12}>
        <BankTree />
      </group>
    ))}
    <group position={[MUSTER_BRIDGE.x, 0, MUSTER_BRIDGE.z]} rotation-y={MUSTER_BRIDGE.rot}>
      <Box p={[0, 0.16, 0]} s={[0.24, 0.04, MUSTER_BRIDGE.len]} c="#b89a62" />
      {[-1, 1].map((sx) =>
        [-0.5, 0, 0.5].map((zz) => (
          <Box key={`${sx}${zz}`} p={[sx * 0.11, 0.08, zz * MUSTER_BRIDGE.len * 0.9]} s={[0.03, 0.2, 0.03]} c="#6b4f2e" />
        )),
      )}
      {[-1, 1].map((sx) => (
        <Box key={`r${sx}`} p={[sx * 0.12, 0.3, 0]} s={[0.02, 0.02, MUSTER_BRIDGE.len]} c="#8a6d40" />
      ))}
    </group>
  </group>
);
/** a water buffalo at the size of the carts' oxen (draw it at the carts' scale, 0.38): grey-black, on four legs, swept-back
 *  horns; nose to +z, hooves on y = 0 */
const Buffalo: React.FC<{step: number}> = ({step}) => (
  <group>
    <mesh position={[0, 0.95, 0]} scale={[0.42, 0.42, 0.82]} castShadow>
      <sphereGeometry args={[1, 10, 8]} />
      <meshStandardMaterial color="#4a4644" roughness={1} />
    </mesh>
    {[-1, 1].map((sx) =>
      [-1, 1].map((sz) => (
        <mesh key={`${sx}${sz}`} position={[sx * 0.24, 0.32, sz * 0.5]} rotation-x={Math.sin(step + sx * sz) * 0.25} castShadow>
          <cylinderGeometry args={[0.08, 0.07, 0.64, 6]} />
          <meshStandardMaterial color="#3c3836" roughness={1} />
        </mesh>
      )),
    )}
    <mesh position={[0, 0.82, 0.95]} scale={[0.2, 0.22, 0.3]} castShadow>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color="#4a4644" roughness={1} />
    </mesh>
    {[-1, 1].map((sx) => (
      <mesh key={sx} position={[sx * 0.26, 1.0, 0.85]} rotation={[0.4, 0, sx * 1.1]}>
        <coneGeometry args={[0.04, 0.42, 5]} />
        <meshStandardMaterial color="#d8d0bc" roughness={0.8} />
      </mesh>
    ))}
  </group>
);
const Herds: React.FC<{t: number; Y: number; th: TH}> = ({t, Y, th}) => (
  <group>
    {HERDS.map(([, , , count, from, to], g) => {
      const k = ramp(Y, from, from + 5) * (1 - ramp(Y, to, to + 5));
      if (k <= 0.02) return null;
      return Array.from({length: count}, (_, i) => {
        const b = buffaloAt(g, i, t, random);
        return b ? (
          <group key={`b${g}-${i}`} position={[b.x, th(b.x, b.z), b.z]} rotation-y={b.rot} scale={0.38 * k}>
            <Buffalo step={t * 1.5 + i} />
          </group>
        ) : null;
      });
    })}
  </group>
);
/** the men streaming to the muster behind the banner, 12.6-17 s */
const Muster: React.FC<{t: number; th: TH}> = ({t, th}) => {
  const b = musterBannerAt(t);
  if (!b) return null;
  // on the footbridge the path is 0.16 up
  const up = (x: number, z: number) =>
    Math.hypot(x - MUSTER_BRIDGE.x, z - MUSTER_BRIDGE.z) < MUSTER_BRIDGE.len / 2 ? 0.18 : th(x, z);
  return (
    <group>
      {b.fade > 0.02 && (
        <group position={[b.x, up(b.x, b.z), b.z]} rotation-y={b.rot} scale={PERSON * 1.15 * b.fade}>
          <Walker step={t * 1.6} i={5} spear />
          <mesh position={[0.35, 1.6, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 2.6, 5]} />
            <meshStandardMaterial color="#5a4128" />
          </mesh>
          <Box p={[0.35, 2.6, -0.35]} s={[0.04, 0.5, 0.7]} c="#b0261c" />
        </group>
      )}
      {Array.from({length: MUSTER_MEN}, (_, i) => {
        const p = musterManAt(i, t);
        return p && p.fade > 0.02 ? (
          <group key={`m${i}`} position={[p.x, up(p.x, p.z), p.z]} rotation-y={p.rot} scale={PERSON * p.fade}>
            <Walker step={t * 1.7 + i * 0.29} i={i} spear={i % 3 !== 2} load={i % 3 === 2} />
          </group>
        ) : null;
      })}
    </group>
  );
};
export const AngThongLandmarks: React.FC<LandmarkProps> = ({Y, t, night, terrainH}) => (
  <group>
    <Hero t={t} />
    {t > 2.6 && <Wiset t={t} Y={Y} />}
    {t > 3.2 && <PaMok t={t} Y={Y} night={night} />}
    <KhunIn night={night} />
    <Farmsteads th={terrainH} />
    <Herds t={t} Y={Y} th={terrainH} />
    <Muster t={t} th={terrainH} />
    <PalatChu t={t} th={terrainH} />
    <Move t={t} th={terrainH} />
    <Rice t={t} Y={Y} />
    <Viharn pos={[CHAI_SONGKHRAM_SITE[0], 0, CHAI_SONGKHRAM_SITE[1]]} k={1} rot={0.6} scale={0.32} />
    <WatMuang t={t} Y={Y} night={night} />
    <DrumVillage Y={Y} />
    <Fair t={t} Y={Y} night={night} />
  </group>
);
void clamp01;
