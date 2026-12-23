// หลวงพ่อทองคำ, Wat Traimit: the Sukhothai image as one signed-distance form, meshed with surface
// nets, so limbs, robe and face flow into each other instead of reading as joined primitives.
// Metres: lap ~3 m wide, ~3.9 m to the tip of the flame. The image faces +z, so its own right
// hand (over the right knee, มารวิชัย) is on -x. `skin` 'gold' is the image; 'plaster' is the
// stucco shell over it, thicker and with the features softened.
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type V = [number, number, number];
export const HEIGHT = 3.92;

const len = (x: number, y: number, z: number) => Math.sqrt(x * x + y * y + z * z);
const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const ell = (x: number, y: number, z: number, c: V, r: V) => {
  const px = x - c[0];
  const py = y - c[1];
  const pz = z - c[2];
  const k0 = len(px / r[0], py / r[1], pz / r[2]);
  const k1 = len(px / (r[0] * r[0]), py / (r[1] * r[1]), pz / (r[2] * r[2]));
  return k1 < 1e-6 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
};
/** Capsule from a to b, radius ra -> rb. */
const cap = (x: number, y: number, z: number, a: V, b: V, ra: number, rb: number) => {
  const bx = b[0] - a[0];
  const by = b[1] - a[1];
  const bz = b[2] - a[2];
  const px = x - a[0];
  const py = y - a[1];
  const pz = z - a[2];
  const h = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)));
  return len(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h);
};

const HEAD: V = [0, 2.74, 0.0];
/** The skull and jaw without features: where the face parts are set. */
const skull = (x: number, y: number, z: number) => {
  let d = ell(x, y, z, HEAD, [0.305, 0.42, 0.345]);
  d = smin(d, ell(x, y, z, [0, 2.49, 0.09], [0.185, 0.18, 0.22]), 0.16);
  return d;
};
const faceZ = (x: number, y: number) => {
  let z = 0.7;
  for (let i = 0; i < 60; i++) z -= Math.max(0.0005, skull(x, y, z) * 0.7);
  return z;
};
const onFace = (x: number, y: number, out = 0): V => [x, y, faceZ(x, y) + out];

// brows meet at the bridge of the nose in one arch each; eyes look down; the lips turn up
const BROW = [0.03, 0.09, 0.165, 0.24].map((x, i) => onFace(x, [2.806, 2.852, 2.858, 2.806][i], -0.008));
const LID = [0.045, 0.09, 0.15, 0.215].map((x, i) => onFace(x, [2.684, 2.664, 2.664, 2.694][i], 0.016));
const LIP = [0, 0.03, 0.065, 0.092].map((x, i) => onFace(x, [2.519, 2.526, 2.525, 2.531][i], -0.006));
const SEAM = [0, 0.035, 0.07, 0.1].map((x, i) => onFace(x, [2.5, 2.503, 2.51, 2.525][i], 0.012));
const CHIN = onFace(0, 2.385, -0.045);
const EYE = onFace(0.128, 2.702, -0.034);
const LOWER = onFace(0, 2.48, -0.012);
const NOSE_T = onFace(0, 2.8, -0.016);
const NOSE_B = onFace(0, 2.608, 0.036);
const NOSTRIL = onFace(0.046, 2.6, 0.004);

/** A soft groove: 1 on the line, falling off over `w`. */
const dent = (d: number, w: number) => Math.exp(-(d * d) / (w * w));
const chain = (x: number, y: number, z: number, p: V[], r: number[]) => {
  let d = 1e9;
  for (let i = 0; i < p.length - 1; i++) d = Math.min(d, cap(x, y, z, p[i], p[i + 1], r[i], r[i + 1]));
  return d;
};

export const imageSdf = (x: number, y: number, z: number, soft: number) => {
  const ax = Math.abs(x);
  // legs: ขัดสมาธิราบ, the right shin over the left
  let legs = cap(x, y, z, [0.32, 0.34, -0.26], [1.28, 0.24, 0.1], 0.33, 0.225);
  legs = smin(legs, cap(x, y, z, [-0.32, 0.34, -0.26], [-1.28, 0.24, 0.1], 0.33, 0.225), 0.1);
  legs = smin(legs, cap(x, y, z, [1.28, 0.21, 0.14], [-0.72, 0.12, 0.56], 0.215, 0.105), 0.12);
  legs = smin(legs, ell(x, y, z, [0, 0.42, -0.2], [0.72, 0.42, 0.5]), 0.16);
  const shin = cap(x, y, z, [-1.28, 0.24, 0.14], [0.56, 0.4, 0.56], 0.225, 0.115);
  legs = smin(legs, shin, 0.05);
  // the right foot, sole up on the left thigh
  legs = smin(legs, cap(x, y, z, [0.56, 0.41, 0.55], [0.98, 0.45, 0.36], 0.115, 0.075), 0.09);
  let d = legs;

  // torso: slim waist, full chest, wide sloping shoulders
  let torso = ell(x, y, z, [0, 0.98, -0.14], [0.45, 0.56, 0.32]);
  torso = smin(torso, ell(x, y, z, [0, 1.62, -0.13], [0.62, 0.5, 0.35]), 0.26);
  torso = smin(torso, cap(ax, y, z, [0, 1.93, -0.15], [0.6, 1.76, -0.14], 0.21, 0.2), 0.22);
  // the robe: skin bare over the right shoulder, one edge from the left shoulder under the right arm
  const front = sstep(-0.12, 0.05, z);
  const edge = y - (1.62 + 0.62 * x);
  torso -= 0.022 * (1 - sstep(-0.02, 0.02, edge)) * sstep(0.7, 0.85, y) * (1 - soft * 0.6);
  // the long sash over the left shoulder, ending at the navel in a notch
  const sx = x - (0.3 + (y - 1.0) * 0.06);
  const notch = 0.98 + 0.05 * (1 - soft) * Math.abs(Math.sin(sx * 26));
  torso -= 0.03 * front * (1 - sstep(0.085, 0.115, Math.abs(sx))) * sstep(notch - 0.012, notch + 0.012, y) * (1 - soft * 0.2);
  // navel and the line under the chest
  torso += 0.02 * (1 - soft) * Math.exp(-((x * x + (y - 0.93) ** 2) / 0.0014)) * front;
  d = smin(d, torso, 0.14);

  // left arm: down, and in to the lap, palm up
  let la = cap(x, y, z, [0.68, 1.74, -0.14], [0.9, 1.12, -0.08], 0.19, 0.13);
  la = smin(la, cap(x, y, z, [0.9, 1.12, -0.08], [0.34, 0.71, 0.5], 0.13, 0.085), 0.05);
  la = smin(la, ell(x, y, z, [0.06, 0.68, 0.56], [0.26, 0.07, 0.15]), 0.07);
  for (let i = 0; i < 4; i++) la = smin(la, cap(x, y, z, [-0.1, 0.69, 0.48 + i * 0.062], [-0.42 + Math.abs(i - 1.4) * 0.035, 0.675, 0.46 + i * 0.058], 0.036, 0.024), 0.022);
  la = smin(la, cap(x, y, z, [0.12, 0.73, 0.46], [-0.08, 0.79, 0.42], 0.036, 0.026), 0.03);
  d = smin(d, la, 0.05);

  // right arm: over the right knee, fingers toward the earth
  let ra = cap(x, y, z, [-0.68, 1.74, -0.14], [-0.95, 1.14, 0.0], 0.19, 0.13);
  ra = smin(ra, cap(x, y, z, [-0.95, 1.14, 0.0], [-1.02, 0.62, 0.34], 0.13, 0.082), 0.05);
  ra = smin(ra, ell(x, y, z, [-1.02, 0.56, 0.45], [0.145, 0.16, 0.075]), 0.06);
  for (let i = 0; i < 4; i++) ra = smin(ra, cap(x, y, z, [-1.13 + i * 0.068, 0.47, 0.485], [-1.145 + i * 0.07, 0.13 + Math.abs(i - 1.6) * 0.03, 0.5], 0.036, 0.024), 0.02);
  ra = smin(ra, cap(x, y, z, [-0.9, 0.56, 0.45], [-0.82, 0.38, 0.52], 0.036, 0.026), 0.03);
  d = smin(d, ra, 0.045);

  // neck with its three folds
  let neck = cap(x, y, z, [0, 1.98, -0.1], [0, 2.4, -0.05], 0.2, 0.158);
  neck += 0.007 * (1 - soft) * Math.cos((y - 2.2) * 75) * sstep(2.08, 2.16, y) * (1 - sstep(2.3, 2.36, y));
  d = smin(d, neck, 0.24);

  // head
  let h = skull(x, y, z);
  const f = 1 - 0.2 * soft;
  h = smin(h, len(x - CHIN[0], y - CHIN[1], z - CHIN[2]) - 0.075, 0.07);
  const nose = smin(
    cap(x, y, z, NOSE_T, NOSE_B, 0.024, 0.04),
    len(ax - NOSTRIL[0], y - NOSTRIL[1], z - NOSTRIL[2]) - 0.028,
    0.025,
  );
  h = smin(h, nose, 0.03);
  h = smin(h, chain(ax, y, z, BROW, [0.021 * f, 0.021 * f, 0.018 * f, 0.009 * f]), 0.026);
  // the downcast lid: a full oval, cut below by one curved line
  h = smin(h, ell(ax, y, z, EYE, [0.098, 0.052, 0.055]), 0.03);
  h += 0.011 * (1 - soft) * dent(chain(ax, y, z, LID, [0, 0, 0, 0]), 0.013);
  h = smin(h, chain(ax, y, z, LIP, [0.027, 0.026, 0.018, 0.008]), 0.02);
  h = smin(h, ell(x, y, z, LOWER, [0.06, 0.026, 0.034]), 0.02);
  h += 0.009 * (1 - soft) * dent(chain(ax, y, z, SEAM, [0, 0, 0, 0]), 0.01);
  // long ears
  let ear = ell(ax, y, z, [0.31, 2.67, -0.03], [0.036, 0.17, 0.085]);
  ear = smin(ear, cap(ax, y, z, [0.31, 2.56, -0.01], [0.315, 2.31, 0.02], 0.04, 0.03), 0.05);
  h = smin(h, ear, 0.02);
  // the hair mass, the ushnisha
  const hairline = 2.965 - 0.6 * Math.max(0, ax - 0.12) - 0.03 * Math.exp(-(ax * ax) / 0.004);
  h -= 0.02 * (1 - soft * 0.7) * sstep(hairline - 0.02, hairline + 0.02, y + Math.max(0, -z) * 1.4);
  h = smin(h, ell(x, y, z, [0, 3.14, -0.03], [0.205, 0.17, 0.205]), 0.07);
  d = smin(d, h, 0.05);

  // the flame of the ushnisha: a lotus-bud foot and a tall tongue
  const fy = y - 3.27;
  const fr = 0.115 * Math.sin(Math.PI * Math.min(1, Math.max(0, 0.32 + fy * 1.06))) ** 1.25;
  const flute = 1 + 0.1 * (1 - soft) * Math.cos(Math.atan2(z + 0.03, x) * 8);
  const flame = Math.max((Math.sqrt(x * x + (z + 0.03) ** 2) - Math.max(0.004, fr * flute)) * 0.8, fy - 0.655, -fy - 0.05);
  d = smin(d, flame, 0.03);
  return d;
};

/** Low, smooth lumps: hand-laid stucco. */
const lumps = (x: number, y: number, z: number) =>
  Math.sin(x * 9.1 + y * 4.3) * Math.sin(y * 8.3 - z * 6.7) * Math.sin(z * 10.7 + x * 3.1) + 0.5 * Math.sin(x * 21 + z * 13) * Math.sin(y * 19 - x * 11);

/** The lids and the mouth as a thumb would press them into wet plaster: grooves drawn on the face
 *  seen from the front. (Cut to the gold's own lines, the shell pinched open at the eye's corner.) */
const line2 = (x: number, y: number, p: V[]) => {
  let d = 1e9;
  for (let i = 0; i < p.length - 1; i++) d = Math.min(d, cap(x, y, 0, [p[i][0], p[i][1], 0], [p[i + 1][0], p[i + 1][1], 0], 0, 0));
  return d;
};
const pressed = (x: number, y: number, z: number) => {
  if (z < 0.05 || y < 2.4 || y > 2.8) return 0;
  const ax = Math.abs(x);
  return (0.013 * dent(line2(ax, y, LID), 0.017) + 0.009 * dent(line2(ax * 1.18, y, SEAM), 0.011)) * sstep(0.05, 0.14, z);
};

export const SHELL = 0.036;
export type Skin = 'gold' | 'plaster';
const fieldOf = (skin: Skin) =>
  skin === 'gold'
    ? (x: number, y: number, z: number) => imageSdf(x, y, z, 0)
    : (x: number, y: number, z: number) => imageSdf(x, y, z, 1) - SHELL * (1 - 0.92 * sstep(3.45, 3.93, y)) * (1 - 0.5 * sstep(2.3, 2.45, y) + 0.95 * sstep(-0.07, 0.05, y - 2.965 + 0.6 * Math.max(0, Math.abs(x) - 0.12) + 1.4 * Math.max(0, -z))) - 0.007 * lumps(x, y, z) * (y > 2.3 ? 0.35 : 1) + pressed(x, y, z);

// two boxes: the body, and the head at twice the detail; they overlap by a sliver at the neck
const BODY: [V, V] = [[-1.72, -0.06, -0.86], [1.72, 2.26, 1.0]];
const TOP: [V, V] = [[-0.47, 2.22, -0.5], [0.47, 4.2, 0.56]];

/** Naive surface nets over the image's box. Blocks far from the surface are skipped. */
const mesh = (skin: Skin, step: number, [B0, B1]: [V, V]) => {
  const F = fieldOf(skin);
  const n = [0, 1, 2].map((i) => Math.ceil((B1[i] - B0[i]) / step) + 1);
  const [nx, ny, nz] = n;
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  const g = new Float32Array(nx * ny * nz).fill(1);
  const S = 6;
  const reach = step * S * 0.87 * 1.9 + 0.03;
  for (let k = 0; k < nz; k += S)
    for (let j = 0; j < ny; j += S)
      for (let i = 0; i < nx; i += S) {
        const c = F(B0[0] + (i + S / 2) * step, B0[1] + (j + S / 2) * step, B0[2] + (k + S / 2) * step);
        const far = Math.abs(c) > reach;
        for (let c2 = k; c2 < Math.min(k + S, nz); c2++)
          for (let b = j; b < Math.min(j + S, ny); b++)
            for (let a = i; a < Math.min(i + S, nx); a++)
              g[at(a, b, c2)] = far ? c : F(B0[0] + a * step, B0[1] + b * step, B0[2] + c2 * step);
      }
  const idx = new Int32Array(nx * ny * nz).fill(-1);
  const pos: number[] = [];
  const E: [number, number][] = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const v = new Array<number>(8);
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let m = 0;
        for (let c = 0; c < 8; c++) {
          v[c] = g[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))];
          if (v[c] < 0) m |= 1 << c;
        }
        if (m === 0 || m === 255) continue;
        let x = 0, y = 0, z = 0, q = 0;
        for (const [a, b] of E) {
          if (v[a] < 0 === v[b] < 0) continue;
          const t = v[a] / (v[a] - v[b]);
          x += (a & 1) + ((b & 1) - (a & 1)) * t;
          y += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t;
          z += (a >> 2) + ((b >> 2) - (a >> 2)) * t;
          q++;
        }
        idx[at(i, j, k)] = pos.length / 3;
        pos.push(B0[0] + (i + x / q) * step, B0[1] + (j + y / q) * step, B0[2] + (k + z / q) * step);
      }
  const tri: number[] = [];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) tri.push(a, c, b, a, d, c);
    else tri.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const s = g[at(i, j, k)] < 0;
        if (s !== g[at(i + 1, j, k)] < 0) quad(idx[at(i, j - 1, k - 1)], idx[at(i, j, k - 1)], idx[at(i, j, k)], idx[at(i, j - 1, k)], !s);
        if (s !== g[at(i, j + 1, k)] < 0) quad(idx[at(i - 1, j, k - 1)], idx[at(i - 1, j, k)], idx[at(i, j, k)], idx[at(i, j, k - 1)], !s);
        if (s !== g[at(i, j, k + 1)] < 0) quad(idx[at(i - 1, j - 1, k)], idx[at(i, j - 1, k)], idx[at(i, j, k)], idx[at(i - 1, j, k)], !s);
      }
  const nor = new Float32Array(pos.length);
  const e = step * 0.4;
  for (let i = 0; i < pos.length; i += 3) {
    let [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]];
    let gx = 0, gy = 0, gz = 0, l = 1;
    // pull each vertex onto the true surface, then take the normal there
    for (let r = 0; r < 2; r++) {
      const d = F(x, y, z);
      gx = F(x + e, y, z) - F(x - e, y, z);
      gy = F(x, y + e, z) - F(x, y - e, z);
      gz = F(x, y, z + e) - F(x, y, z - e);
      l = len(gx, gy, gz) || 1;
      if (r === 0) {
        const m = Math.max(-step * 0.5, Math.min(step * 0.5, d));
        x -= (gx / l) * m;
        y -= (gy / l) * m;
        z -= (gz / l) * m;
      }
    }
    pos[i] = x;
    pos[i + 1] = y;
    pos[i + 2] = z;
    nor[i] = gx / l;
    nor[i + 1] = gy / l;
    nor[i + 2] = gz / l;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setIndex(tri);
  return out;
};

const cache = new Map<string, THREE.BufferGeometry>();
export const imageGeometry = (skin: Skin, step = 0.017) => {
  const key = `${skin}${step}`;
  let m = cache.get(key);
  if (!m) cache.set(key, (m = mergeGeometries([mesh(skin, step, BODY), mesh(skin, step / 2, TOP)])));
  return m;
};

/** The snail curls: seats on the scalp and the ushnisha, [x, y, z]. */
let CURLS: V[] | null = null;
export const curls = (): V[] => {
  if (CURLS) return CURLS;
  const out: V[] = [];
  const seat = (c: V, n: number, lo: number, ok: (p: V) => boolean) => {
    for (let i = 0; i < n; i++) {
      const u = 1 - (i + 0.5) / n;
      const dy = lo + (1 - lo) * u;
      const a = i * 2.399963;
      const r = Math.sqrt(1 - dy * dy);
      const dir: V = [Math.cos(a) * r, dy, Math.sin(a) * r];
      let s = 0.9;
      for (let q = 0; q < 50; q++) s -= Math.max(0.0004, imageSdf(c[0] + dir[0] * s, c[1] + dir[1] * s, c[2] + dir[2] * s, 0) * 0.7);
      const p: V = [c[0] + dir[0] * s, c[1] + dir[1] * s, c[2] + dir[2] * s];
      if (ok(p)) out.push(p);
    }
  };
  const line = (p: V) => 2.985 - 0.6 * Math.max(0, Math.abs(p[0]) - 0.12) - Math.max(0, -p[2]) * 1.4;
  seat([0, 2.78, -0.02], 1000, -0.75, (p) => p[1] > line(p) && p[1] > 2.42 && !(Math.abs(p[0]) > 0.3 && p[2] > -0.12) && p[1] < 3.17);
  seat([0, 3.12, -0.03], 300, -0.35, (p) => Math.hypot(p[0], p[2] + 0.03) > 0.085 && p[1] > 3.12 && p[1] < 3.33);
  return (CURLS = out);
};
