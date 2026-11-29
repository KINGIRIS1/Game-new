// Bờ sông lồi lõm (bản thử bước 4 của việc "map tự nhiên hơn"; `docs/thiet-ke.md` mục Kế hoạch: kinh đô bớt ô vuông).
// Dòng sông vẫn thẳng, rộng 7 ô như luật; chỉ thêm phần vẽ dưới chân kè bờ: bãi cát, bãi bùn lồi lõm theo nhiễu nhô ra
// sông không quá `RONG` ô, đá lô nhô, khóm lau sậy trên bãi và dưới nước nông. Chừa chỗ bến, làng chài, bến thuyền khơi,
// đầu cầu (`chan`), để cầu tàu, thuyền neo, mố cầu không đứng trên bãi. Một lệnh vẽ cho bãi và đá (chất liệu đất, màu
// đỉnh), lau sậy dùng lô bản sao mẫu của bãi chiến (`reedTemplates`).

import * as THREE from 'three';
import { reedTemplates } from './lauSay';
import { valueNoise } from './nenDat';
import { C } from './palette';
import { batchTemplates, instanceTemplates, seeded, type Placement } from './shapes';
import { inkThin, outlineOf } from './toon';

/** Bãi nhô ra sông xa nhất chừng này ô (từ chân kè). Thuyền giặc, thủy quái đi ba ô sát bờ vẫn nổi trên nước. */
export const RONG = 0.7;
/** Nhiễu bãi (0..1) dưới ngưỡng này thì không có bãi: bãi thành từng doi, giữa là quãng kè trơn. */
const NGUONG = 0.34;
/** Mỗi mép ô bờ chia chừng này đoạn (mép bãi lượn mượt). */
const DOAN = 5;
/** Bãi mờ dần trong chừng này ô quanh chỗ phải chừa (`chan`), khỏi cụt ngang. */
const MO_DAN = 1.4;

const CAT_KHO = new THREE.Color(C.beach);
const CAT_UOT = new THREE.Color(C.beachWet);
const BUN = new THREE.Color(0x8f7f62);
const DA = new THREE.Color(0x857d70);
const DA_SANG = new THREE.Color(0xaaa293);

/** Bề rộng bãi: doi dài vài ô; nhiễu nhỏ làm mép lượn. */
const doiNoise = valueNoise(4421, 2.6);
const lonNoise = valueNoise(8807, 0.9);
/** Bãi cát hay bãi bùn. */
const bunNoise = valueNoise(1931, 4.5);
/** Chỗ lau sậy mọc dày. */
const lauNoise = valueNoise(6151, 1.7);

export interface BaiBoInput {
  /** Các ô xét, theo tọa độ ô (cả ngoài lưới). */
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  /** Ô (x, z) là sông không (ngoài lưới: theo ô mép gần nhất). */
  song: (x: number, z: number) => boolean;
  /** Ô đất (x, z) có vẽ bờ không (gần biển, bãi cát vẽ riêng thì không). */
  dat: (x: number, z: number) => boolean;
  /** Ô (x, z) phải chừa (bến, làng chài, bến thuyền khơi, đầu cầu). */
  chan: (x: number, z: number) => boolean;
  /** Mặt nước sông. */
  waterY: number;
  /** Đổi tọa độ ô ra tọa độ cảnh. */
  wx: (x: number) => number;
  wz: (z: number) => number;
  /** Chất liệu đất (Lambert màu đỉnh). */
  mat: THREE.Material;
  /** Máy có WEBGL_multi_draw: lau sậy gộp BatchedMesh, khỏi vẽ khóm ngoài khung nhìn. */
  batched: boolean;
}

/** Viền mực mỏng của mẫu lau sậy, dựng một lần (dựng lại bờ không đẻ thêm hình). */
const ink = new Map<THREE.BufferGeometry, THREE.Mesh>();
const inkOf = (g: THREE.BufferGeometry) => {
  let m = ink.get(g);
  if (!m) ink.set(g, (m = outlineOf(g, inkThin)));
  return m;
};

/** Bốn hướng mép ô: [dx, dz] tới ô sông; mép chạy từ (ax, az) tới (bx, bz) tính từ góc ô. */
const CANH: [number, number, number, number, number, number][] = [
  [1, 0, 1, 0, 1, 1],
  [-1, 0, 0, 0, 0, 1],
  [0, 1, 0, 1, 1, 1],
  [0, -1, 0, 0, 1, 0],
];

/**
 * Dựng bãi bờ sông: trả nhóm có một lưới bãi, đá (chất liệu `mat`) và lô lau sậy. Gỡ bằng `disposeBaiBo`.
 */
export function buildBaiBo(inp: BaiBoInput): THREE.Group {
  const { x0, x1, z0, z1, song, dat, chan, waterY } = inp;
  const rand = seeded(97);
  // Ô phải chừa gần điểm (px, pz) tính theo ô: bãi mờ dần trong `MO_DAN` ô quanh đó.
  const chanAt = (px: number, pz: number) => {
    let d = MO_DAN;
    const r = Math.ceil(MO_DAN) + 1;
    for (let z = Math.floor(pz) - r; z <= Math.floor(pz) + r; z++) {
      for (let x = Math.floor(px) - r; x <= Math.floor(px) + r; x++) {
        if (!chan(x, z)) continue;
        const dx = Math.max(x - px, 0, px - (x + 1));
        const dz = Math.max(z - pz, 0, pz - (z + 1));
        d = Math.min(d, Math.hypot(dx, dz));
      }
    }
    return d / MO_DAN;
  };
  const rong = (px: number, pz: number) => {
    const n = doiNoise(px, pz) * 0.8 + lonNoise(px, pz) * 0.2;
    if (n <= NGUONG) return 0;
    const t = Math.min(1, (n - NGUONG) / (1 - NGUONG) / 0.6);
    return RONG * t * t * (3 - 2 * t) * Math.min(1, chanAt(px, pz));
  };
  const pos: number[] = [];
  const col: number[] = [];
  const c = new THREE.Color();
  // Tam giác mặt bãi, xếp đỉnh cho mặt trước quay lên trời.
  const tri = (a: number[], b: number[], d: number[], ca: THREE.Color, cb: THREE.Color, cd: THREE.Color) => {
    if ((b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]) < 0) {
      [b, d] = [d, b];
      [cb, cd] = [cd, cb];
    }
    pos.push(inp.wx(a[0]), a[1], inp.wz(a[2]), inp.wx(b[0]), b[1], inp.wz(b[2]), inp.wx(d[0]), d[1], inp.wz(d[2]));
    col.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cd.r, cd.g, cd.b);
  };
  const addGeo = (g: THREE.BufferGeometry, color: (y: number) => THREE.Color) => {
    const p = (g.index ? g.toNonIndexed() : g).getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      const cc = color(p.getY(i));
      col.push(cc.r, cc.g, cc.b);
    }
    g.dispose();
  };
  const da = (px: number, pz: number, y: number, r: number) => {
    const g = new THREE.IcosahedronGeometry(r, 0);
    g.scale(1 + rand() * 0.5, 0.55 + rand() * 0.4, 1 + rand() * 0.4);
    g.rotateY(rand() * Math.PI);
    g.translate(inp.wx(px), y + r * 0.1, inp.wz(pz));
    addGeo(g, (yy) => c.copy(DA).lerp(DA_SANG, Math.min(1, Math.max(0, (yy - y) / (r * 0.7)))));
  };
  const lau: Placement[] = [];
  const inner = new THREE.Color();
  const outer = new THREE.Color();
  for (let z = z0; z < z1; z++) {
    for (let x = x0; x < x1; x++) {
      if (song(x, z) || !dat(x, z)) continue;
      for (const [dx, dz, ax, az, bx, bz] of CANH) {
        if (!song(x + dx, z + dz)) continue;
        // Mép ô từ A tới B; dải bãi trong là chân kè (lùi vào kè một chút cho khỏi hở), dải ngoài nhô ra sông.
        const pts: { px: number; pz: number; w: number }[] = [];
        for (let k = 0; k <= DOAN; k++) {
          const t = k / DOAN;
          const px = x + ax + (bx - ax) * t;
          const pz = z + az + (bz - az) * t;
          pts.push({ px, pz, w: rong(px, pz) });
        }
        for (let k = 0; k < DOAN; k++) {
          const p = pts[k];
          const q = pts[k + 1];
          if (p.w < 0.02 && q.w < 0.02) continue;
          const yIn = (w: number) => waterY + 0.015 + Math.min(w, 0.35) * 0.22;
          const bun = Math.min(1, Math.max(0, (bunNoise(p.px, p.pz) - 0.45) * 3));
          inner.copy(CAT_KHO).lerp(BUN, bun * 0.8);
          outer.copy(CAT_UOT).lerp(BUN, bun * 0.6);
          const pi = [p.px - dx * 0.03, yIn(p.w), p.pz - dz * 0.03];
          const qi = [q.px - dx * 0.03, yIn(q.w), q.pz - dz * 0.03];
          const po = [p.px + dx * p.w, waterY + 0.012, p.pz + dz * p.w];
          const qo = [q.px + dx * q.w, waterY + 0.012, q.pz + dz * q.w];
          tri(pi, qi, po, inner, inner, outer);
          tri(qi, qo, po, inner, outer, outer);
        }
        // Đá ở mép bãi, hay dưới nước nông sát kè; lau sậy trên bãi rộng và chỗ nước nông.
        for (let k = 0; k < DOAN; k++) {
          const p = pts[k];
          const m = lauNoise(p.px, p.pz);
          if (chanAt(p.px, p.pz) < 1) continue;
          if (rand() < (p.w > 0.15 ? 0.1 : 0.04)) {
            const o = p.w > 0.15 ? p.w * (0.7 + rand() * 0.3) : 0.12 + rand() * 0.2;
            da(p.px + dx * o + (rand() - 0.5) * 0.1, p.pz + dz * o + (rand() - 0.5) * 0.1, waterY - 0.04, 0.07 + rand() * 0.09);
          }
          if (m > 0.55 && rand() < (p.w > 0.2 ? 0.55 : 0.25)) {
            const o = p.w > 0.2 ? p.w * (0.25 + rand() * 0.5) : 0.08 + rand() * 0.15;
            const y = p.w > 0.2 ? waterY + 0.02 : waterY - 0.08;
            lau.push({ t: Math.floor(rand() * 3), x: inp.wx(p.px + dx * o), y, z: inp.wz(p.pz + dz * o), s: 0.4 + rand() * 0.18, ry: rand() * Math.PI * 2 });
          }
        }
      }
    }
  }
  const group = new THREE.Group();
  group.name = 'baiBo';
  if (pos.length) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, inp.mat);
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  if (lau.length) {
    const reeds = (inp.batched ? batchTemplates : instanceTemplates)(reedTemplates(), lau, inkOf);
    reeds.traverse((o) => {
      o.castShadow = false;
    });
    group.add(reeds);
  }
  return group;
}

/** Gỡ bãi bờ sông đã dựng: trả lưới bãi và vị trí các khóm lau (mẫu lau, viền mực dùng chung giữ lại). */
export function disposeBaiBo(g: THREE.Object3D): void {
  g.traverse((o) => {
    if (o instanceof THREE.InstancedMesh || o instanceof THREE.BatchedMesh) o.dispose();
    else if (o instanceof THREE.Mesh) o.geometry.dispose();
  });
}
