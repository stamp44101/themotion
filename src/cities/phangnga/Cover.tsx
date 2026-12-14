// Phang Nga's models shared by the clip and src/styleframes/phangnga.tsx.
// The cover (style frame A, the pick): เกาะตาปู, the "nail" of Ao Phang Nga, at legend scale where the real one stands. At frame 0
// its crown and upper half are finished limestone (the flared green-topped head, the rain streaks); the lower half is still a
// rough square block, with a giant chisel and mallet at the carve front and the chips falling into the bay. The carve front
// runs down to the waterline by ~1.9 s, the block becoming the nail's undercut waist (the shape changes), and a longtail laps
// its foot. The same rock at its own size is the payoff's callback.
// Style frame B: the tin dredge, half built in its pond at legend scale (the province's seal): the bucket ladder swung on and
// bolted, then the chain turns and the stack smokes.
import React from 'react';

export const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};
export const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const LIME = '#aea590';
export const LIME_D = '#8f8878';
export const STREAK = '#6d665a';
export const GREEN = '#3f7f3a';
export const GREEN_D = '#2f6a34';
const RAW = '#b5ab96';
const IRON = '#4a4a4e';
const TEAK = '#6b4325';

/** a karst tower: stacked, jittered drums of limestone, sheer-sided and stained, a sea notch at the foot, green on the ledges
 *  and a bushy crown. H tall, R its waist radius; `seed` varies the shape. */
export const Karst: React.FC<{H: number; R: number; seed?: number; lean?: number}> = ({H, R, seed = 1, lean = 0}) => {
  const n = 7;
  return (
    <group rotation-z={lean}>
      {Array.from({length: n}, (_, i) => {
        const u = i / n;
        const h = H / n;
        const r = R * (0.8 + 0.3 * Math.sin(u * Math.PI * 0.9 + 0.3) + 0.18 * (hash(seed * 7 + i) - 0.5)) * (i === n - 1 ? 0.85 : 1);
        return (
          <mesh
            key={i}
            position={[(hash(seed + i) - 0.5) * R * 0.25, h * (i + 0.5), (hash(seed * 3 + i) - 0.5) * R * 0.25]}
            rotation-y={hash(seed + i * 5) * 3}
            scale={[1 + 0.25 * (hash(seed * 11 + i) - 0.5), 1, 1 + 0.25 * (hash(seed * 13 + i) - 0.5)]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[r * 0.94, r, h * 1.04, 7, 1]} />
            <meshStandardMaterial color={[LIME, '#b3a993', '#a79c86', '#bdb39c'][(i + seed) % 4]} roughness={0.95} flatShading />
          </mesh>
        );
      })}
      {/* dark rain streaks and an orange stain */}
      {Array.from({length: 4}, (_, j) => {
        const a = seed * 1.7 + j * 1.6;
        return (
          <mesh key={j} position={[Math.cos(a) * R * 1.02, H * (0.55 + 0.06 * j), Math.sin(a) * R * 1.02]} rotation-y={-a}>
            <boxGeometry args={[R * 0.04, H * (0.5 - 0.06 * j), R * 0.22]} />
            <meshStandardMaterial color={j === 1 ? '#a8784a' : STREAK} roughness={1} />
          </mesh>
        );
      })}
      {/* the sea notch at the foot */}
      <mesh position={[0, H * 0.03, 0]}>
        <cylinderGeometry args={[R * 0.7, R * 0.78, H * 0.06, 7]} />
        <meshStandardMaterial color={STREAK} roughness={1} flatShading />
      </mesh>
      {/* green on the crown and the ledges */}
      {[0, 1, 2].map((j) => (
        <mesh key={j} position={[(hash(seed + j * 4) - 0.5) * R * 0.8, H * (1.0 - j * 0.03), (hash(seed + j * 6) - 0.5) * R * 0.8]} scale={[R * (0.7 - j * 0.12), R * 0.42, R * (0.7 - j * 0.12)]}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={j % 2 ? GREEN_D : GREEN} roughness={0.9} flatShading />
        </mesh>
      ))}
      {[0.4, 0.62, 0.8].map((f, j) => (
        <mesh key={j} position={[Math.cos(seed + j * 2.2) * R * 0.9, H * f, Math.sin(seed + j * 2.2) * R * 0.9]} scale={[R * 0.38, R * 0.2, R * 0.38]}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={GREEN_D} roughness={0.9} flatShading />
        </mesh>
      ))}
    </group>
  );
};

const NAIL_N = 14;
/** the nail's radius at height share u (0 waterline .. 1 crown), in units of its height: a thin undercut waist swelling to the
 *  heavy head, with knobs and ledges */
const nailR = (u: number) => 0.05 + 0.13 * Math.pow(smooth((u - 0.1) / 0.85), 1.4) + 0.012 * Math.sin(u * 23);
/** the nail's lean: it tilts a little, the head off the foot */
const nailX = (u: number) => u * u * 0.06;

/** เกาะตาปู. H = height. `carve` (0..1) is how far down from the crown it is finished (1 = all); below the carve front it is
 *  still a rough block. `tools` shows the chisel and mallet at work at time t. */
export const NailRock: React.FC<{H: number; carve?: number; t?: number; tools?: boolean}> = ({H, carve = 1, t = 0, tools = false}) => {
  const front = 1 - carve; // the carve front's height share
  const block = H * 0.19; // the rough block's half-width
  const strike = Math.abs(Math.sin(t * 9));
  const COLS = [LIME, '#a09480', '#958a74', '#b0a58e', '#8e8068'];
  return (
    <group>
      {Array.from({length: NAIL_N}, (_, i) => {
        const u = (i + 0.5) / NAIL_N;
        const h = H / NAIL_N;
        const done = u >= front;
        const r = nailR(u) * H;
        return done ? (
          <mesh
            key={i}
            position={[nailX(u) * H + (hash(i * 3 + 1) - 0.5) * H * 0.012, h * (i + 0.5), (hash(i * 5) - 0.5) * H * 0.012]}
            rotation-y={hash(i) * 3}
            scale={[1 + 0.22 * (hash(i + 31) - 0.5), 1, 1 + 0.22 * (hash(i + 37) - 0.5)]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[nailR(u + 0.5 / NAIL_N) * H, r, h * 1.05, 7]} />
            <meshStandardMaterial color={COLS[i % COLS.length]} roughness={0.95} flatShading />
          </mesh>
        ) : (
          // the rough block: lumps of raw rock, not yet cut
          <group key={i} position={[0, h * (i + 0.5), 0]}>
            <mesh rotation-y={hash(i) * 0.4} castShadow receiveShadow>
              <boxGeometry args={[block * 2 * (0.9 + 0.12 * hash(i)), h * 1.04, block * 2 * (0.9 + 0.12 * hash(i + 9))]} />
              <meshStandardMaterial color={i % 2 ? RAW : '#a99f88'} roughness={1} flatShading />
            </mesh>
            {[0, 1].map((j) => (
              <mesh key={j} position={[(j ? 1 : -1) * block * 0.85, 0, (hash(i + j * 7) - 0.5) * block]} scale={[block * 0.4, h * 0.6, block * 0.45]}>
                <dodecahedronGeometry args={[1, 0]} />
                <meshStandardMaterial color="#9d937c" roughness={1} flatShading />
              </mesh>
            ))}
          </group>
        );
      })}
      {/* the dark streaks and the orange stains down the finished face */}
      {Array.from({length: 7}, (_, j) => {
        const u0 = Math.max(front, 0.2);
        const len = (1 - u0) * H * (0.45 + 0.07 * (j % 3));
        if (len < H * 0.04) return null;
        const a = j * 0.9 + 0.4;
        const uc = 1 - len / H / 2 - 0.05;
        const rr = nailR(uc) * H * 1.01;
        return (
          <mesh key={j} position={[nailX(uc) * H + Math.cos(a) * rr, H * 0.95 - len / 2, Math.sin(a) * rr]} rotation-y={-a}>
            <boxGeometry args={[H * 0.005, len, H * 0.024]} />
            <meshStandardMaterial color={j % 3 === 1 ? '#a8784a' : STREAK} roughness={1} />
          </mesh>
        );
      })}
      {/* the sea notch at the waterline */}
      {front < 0.02 && (
        <mesh position={[0, H * 0.02, 0]}>
          <cylinderGeometry args={[nailR(0) * H * 0.85, nailR(0) * H * 0.9, H * 0.04, 7]} />
          <meshStandardMaterial color={STREAK} roughness={1} flatShading />
        </mesh>
      )}
      {/* the green crown and the bushes hanging off the head */}
      {carve > 0.05 && (
        <group position={[nailX(1) * H, 0, 0]}>
          {[0, 1, 2, 3].map((j) => (
            <mesh key={j} position={[(hash(j + 3) - 0.5) * H * 0.14, H * (1.0 + 0.02 * (j % 2)), (hash(j + 8) - 0.5) * H * 0.14]} scale={[H * (0.11 - j * 0.012), H * 0.06, H * (0.1 - j * 0.01)]}>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color={j % 2 ? GREEN_D : GREEN} roughness={0.9} flatShading />
            </mesh>
          ))}
          {[0, 1.4, 2.6, 3.9, 5.1].map((a, j) => (
            <mesh key={j} position={[Math.cos(a) * H * 0.17, H * (0.9 - (j % 3) * 0.05), Math.sin(a) * H * 0.16]} scale={[H * 0.045, H * 0.05, H * 0.045]}>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color={GREEN_D} roughness={0.9} flatShading />
            </mesh>
          ))}
        </group>
      )}
      {/* the chisel and mallet at the carve front, and the chips falling into the water */}
      {tools && front > 0.01 && (
        <group position={[block * 1.05, H * front, block * 0.6]}>
          <mesh rotation-z={0.5}>
            <boxGeometry args={[H * 0.13, H * 0.018, H * 0.018]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.7} roughness={0.3} />
          </mesh>
          <group position={[H * 0.08, H * 0.06 + strike * H * 0.05, 0]} rotation-z={0.4 + strike * 0.5}>
            <mesh>
              <boxGeometry args={[H * 0.05, H * 0.035, H * 0.035]} />
              <meshStandardMaterial color={TEAK} roughness={0.8} />
            </mesh>
            <mesh position={[H * 0.04, -H * 0.04, 0]} rotation-z={0.8}>
              <cylinderGeometry args={[H * 0.006, H * 0.006, H * 0.1, 5]} />
              <meshStandardMaterial color="#8a6a40" />
            </mesh>
          </group>
          {Array.from({length: 9}, (_, i) => {
            const a = (t * 1.4 + i / 9) % 1;
            return (
              <mesh key={i} position={[H * 0.02 + a * H * 0.05 * (1 + (i % 3)), -a * H * front * 0.95, (hash(i) - 0.5) * H * 0.08]} scale={H * 0.012 * (1 - a * 0.5)}>
                <dodecahedronGeometry args={[1, 0]} />
                <meshStandardMaterial color={RAW} roughness={1} />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
};

/** rings on the water (a splash or a wake), k 0..1 */
export const Rings: React.FC<{k: number; R: number}> = ({k, R}) =>
  k < 0.02 || k > 0.98 ? null : (
    <group>
      {[0, 0.25, 0.5].map((d, i) => {
        const q = Math.min(1, k * 1.3 - d * 0.3);
        return q <= 0.02 ? null : (
          <mesh key={i} position={[0, 0.06, 0]} rotation-x={-Math.PI / 2} scale={R * (0.3 + q)}>
            <ringGeometry args={[0.92, 1, 40]} />
            <meshBasicMaterial color="#e8f4f2" transparent opacity={0.5 * (1 - q)} toneMapped={false} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );

/** a longtail boat (เรือหางยาว), bow to +z, ~1 unit at scale 1: the long narrow hull, the raised prow with its ribbons, the
 *  engine and the long shaft astern; `crew` sit in it */
export const LongTail: React.FC<{c?: string; crew?: number; roof?: boolean; wake?: number}> = ({c = '#3a6aa0', crew = 2, roof = false, wake = 0}) => (
  <group>
    <mesh position={[0, 0.07, 0]} castShadow>
      <boxGeometry args={[0.24, 0.14, 1.1]} />
      <meshStandardMaterial color={c} roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.2, 0.6]} rotation-x={-0.6}>
      <boxGeometry args={[0.1, 0.1, 0.34]} />
      <meshStandardMaterial color={c} roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.33, 0.7]}>
      <sphereGeometry args={[0.05, 6, 5]} />
      <meshStandardMaterial color="#e83a5a" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.2, -0.55]}>
      <boxGeometry args={[0.14, 0.12, 0.14]} />
      <meshStandardMaterial color="#3a3a3a" />
    </mesh>
    <mesh position={[0, 0.1, -0.85]} rotation-x={-0.12}>
      <cylinderGeometry args={[0.015, 0.015, 0.6, 4]} />
      <meshStandardMaterial color="#6a6a6a" />
    </mesh>
    {roof && (
      <mesh position={[0, 0.38, 0]}>
        <boxGeometry args={[0.28, 0.03, 0.6]} />
        <meshStandardMaterial color="#e8e0d0" />
      </mesh>
    )}
    {Array.from({length: crew}, (_, i) => (
      <group key={i} position={[0, 0.14, -0.4 + i * 0.22]}>
        <mesh position={[0, 0.12, 0]}>
          <capsuleGeometry args={[0.045, 0.1, 3, 6]} />
          <meshStandardMaterial color={['#f1ede2', '#e8b030', '#c84a4a', '#3a6ab0'][i % 4]} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <sphereGeometry args={[0.035, 6, 5]} />
          <meshStandardMaterial color="#8a5a3a" />
        </mesh>
      </group>
    ))}
    {wake > 0.02 && (
      <mesh position={[0, 0.03, -1.2]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.36, 0.9]} />
        <meshBasicMaterial color="#f2fbfa" transparent opacity={0.45 * wake} toneMapped={false} depthWrite={false} />
      </mesh>
    )}
  </group>
);

/** the bucket dredge, bow (the ladder) to +z, ~1 unit long hull at scale 1. `build` (0..1): the hull, then the sheds, then
 *  the ladder swung down and bolted; `chain` the bucket chain's travel; `smoke` the stack's smoke; `rust` 0..1 after the crash */
export const Dredge: React.FC<{build?: number; chain?: number; smoke?: number; t?: number; rust?: number}> = ({build = 1, chain = 0, smoke = 0, t = 0, rust = 0}) => {
  const hullK = smooth(build / 0.3);
  const shedK = smooth((build - 0.25) / 0.35);
  const ladK = smooth((build - 0.55) / 0.4);
  const shed = rust > 0.5 ? '#a89a80' : '#d8d0bc';
  const roof = rust > 0.5 ? '#6a4a32' : '#8a3a2a';
  const n = 14;
  const L = 1.1;
  return (
    <group>
      {hullK > 0.02 && (
        <mesh position={[0, 0.06, 0]} scale={[1, hullK, 1]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.12, 0.8]} />
          <meshStandardMaterial color="#9a9282" roughness={0.75} />
        </mesh>
      )}
      {shedK > 0.02 && (
        <group scale={[1, shedK, 1]}>
          <mesh position={[0, 0.24, -0.06]} castShadow>
            <boxGeometry args={[0.36, 0.24, 0.5]} />
            <meshStandardMaterial color={shed} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.43, -0.1]} castShadow>
            <boxGeometry args={[0.3, 0.14, 0.34]} />
            <meshStandardMaterial color={shed} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.51, -0.1]}>
            <boxGeometry args={[0.34, 0.025, 0.38]} />
            <meshStandardMaterial color={roof} roughness={0.7} />
          </mesh>
          <mesh position={[0.09, 0.66, -0.2]}>
            <cylinderGeometry args={[0.025, 0.03, 0.3, 8]} />
            <meshStandardMaterial color={IRON} />
          </mesh>
          {/* the gantry over the bow that holds the ladder */}
          <mesh position={[0, 0.4, 0.3]}>
            <boxGeometry args={[0.34, 0.03, 0.03]} />
            <meshStandardMaterial color="#7a3414" />
          </mesh>
          {[-0.15, 0.15].map((x) => (
            <mesh key={x} position={[x, 0.26, 0.3]}>
              <boxGeometry args={[0.03, 0.3, 0.03]} />
              <meshStandardMaterial color="#7a3414" />
            </mesh>
          ))}
        </group>
      )}
      {/* the ladder, swung down from upright into the pond, its bucket chain */}
      {ladK > 0.02 && (
        <group position={[0, 0.2, 0.32]} rotation-x={0.45 + (1 - ladK) * -1.6}>
          <mesh position={[0, 0, L / 2]} castShadow>
            <boxGeometry args={[0.06, 0.05, L]} />
            <meshStandardMaterial color="#7a3414" roughness={0.6} />
          </mesh>
          {Array.from({length: n}, (_, i) => {
            const q = (i / n + chain) % 1;
            const top = q < 0.5;
            const zz = top ? q * 2 * L : (1 - (q - 0.5) * 2) * L;
            return (
              <mesh key={i} position={[0, top ? 0.045 : -0.045, zz]}>
                <boxGeometry args={[0.11, 0.07, 0.06]} />
                <meshStandardMaterial color={rust > 0.5 ? '#6a3a20' : top ? '#c2561e' : '#7a3414'} roughness={0.7} />
              </mesh>
            );
          })}
        </group>
      )}
      {/* the tailings chute at the stern */}
      {shedK > 0.5 && (
        <mesh position={[0, 0.18, -0.58]} rotation-x={-0.35}>
          <boxGeometry args={[0.1, 0.03, 0.4]} />
          <meshStandardMaterial color={IRON} />
        </mesh>
      )}
      {smoke > 0.02 &&
        Array.from({length: 6}, (_, i) => {
          const a = (t * 0.5 + i / 6) % 1;
          return (
            <mesh key={i} position={[0.09 + a * 0.18, 0.82 + a * 0.5, -0.2 - a * 0.1]} scale={(0.04 + a * 0.12) * smoke}>
              <sphereGeometry args={[1, 7, 5]} />
              <meshStandardMaterial color="#77736c" transparent opacity={0.55 * (1 - a)} depthWrite={false} />
            </mesh>
          );
        })}
    </group>
  );
};
