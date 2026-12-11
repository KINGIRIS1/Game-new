// Bộ chi tiết máy móc dùng chung cho công trình Đất Việt 2350 (docs/de-xuat/vien-tuong.md mục 10): ống dẫn, bồn chứa,
// tấm pin mặt trời, máy lạnh, cửa kính sáng, đèn LED, ống khói thép, tay robot, băng chuyền, giàn thép. Mọi hàm vẽ vào
// `ToonModel` (phần trơn, phần tự sáng `glow` cho kính và đèn), tọa độ theo móng như các tệp công trình.

import * as THREE from 'three';
import { C } from '../palette';
import type { ToonModel } from '../toon';

/** Kính, đèn sáng xanh lam (tự phát sáng, ban đêm vẫn rõ). */
export const KINH = 0x7fe9ff;
/** Đèn báo đỏ. */
export const DEN_DO = 0xff4a3a;
/** Lửa lò điện, khe nóng. */
export const NONG = 0xff8a2a;
/** Sơn cảnh báo vàng. */
export const VANG = 0xf2c230;

const UP = new THREE.Vector3(0, 1, 0);

/** Góc Euler (XYZ) xoay trục y của khối về hướng `dir`. */
export function huong(dir: THREE.Vector3): [number, number, number] {
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize());
  const e = new THREE.Euler().setFromQuaternion(q, 'XYZ');
  return [e.x, e.y, e.z];
}

/** Ống tròn nối hai điểm, có khớp nối ở hai đầu. */
export function ong(m: ToonModel, a: [number, number, number], b: [number, number, number], r: number, color: number = C.thep, khop = true): void {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const d = vb.clone().sub(va);
  const len = d.length();
  if (len < 1e-4) return;
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  m.plain.cyl(r, r, len, color, mid.x, mid.y, mid.z, huong(d), 8);
  if (khop) for (const v of [va, vb]) m.plain.cyl(r * 1.35, r * 1.35, r * 1.4, C.thepToi, v.x, v.y, v.z, huong(d), 8);
}

/** Ống đi qua nhiều điểm, khuỷu tròn ở chỗ gấp. */
export function ongGap(m: ToonModel, pts: [number, number, number][], r: number, color: number = C.thep): void {
  for (let i = 0; i + 1 < pts.length; i++) ong(m, pts[i], pts[i + 1], r, color, false);
  for (const p of pts) m.plain.sphere(r * 1.3, C.thepToi, p[0], p[1], p[2], [1, 1, 1], 8);
}

/** Bồn chứa đứng: chân bê tông, thân có đai, nắp vòm, thang leo một bên (`thang` là góc mặt thang). */
export function bon(m: ToonModel, x: number, z: number, r: number, h: number, o: { mau?: number; y?: number; thang?: number; dai?: number; nap?: 'vom' | 'non' } = {}): number {
  const p = m.plain;
  const y0 = o.y ?? 0;
  p.cyl(r * 1.08, r * 1.12, 0.08, C.rockDark, x, y0 + 0.04, z, undefined, 14);
  p.cyl(r, r, h, o.mau ?? C.thepSang, x, y0 + 0.08 + h / 2, z, undefined, 16);
  const dai = o.dai ?? Math.max(2, Math.round(h / 0.35));
  for (let i = 1; i < dai; i++) p.cyl(r * 1.03, r * 1.03, 0.035, C.thep, x, y0 + 0.08 + (h * i) / dai, z, undefined, 16);
  const top = y0 + 0.08 + h;
  if ((o.nap ?? 'vom') === 'vom') p.add(new THREE.SphereGeometry(r, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2), C.thep, x, top, z, [0, 0, 0], [1, 0.45, 1]);
  else p.cone(r * 1.05, r * 0.7, C.thep, x, top + r * 0.35, z, undefined, 16);
  if (o.thang !== undefined) {
    const a = o.thang;
    const tx = x + Math.sin(a) * (r + 0.05);
    const tz = z + Math.cos(a) * (r + 0.05);
    const side = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)).multiplyScalar(0.06);
    for (const s of [-1, 1]) p.cyl(0.012, 0.012, h, C.thepToi, tx + side.x * s, y0 + 0.08 + h / 2, tz + side.z * s, undefined, 4);
    for (let y = y0 + 0.2; y < top; y += 0.12) p.box(0.13, 0.014, 0.014, C.thepToi, tx, y, tz, [0, a, 0]);
  }
  return top;
}

/** Tấm pin mặt trời trên giá nghiêng `nghieng` (quay mặt hướng `ry`), lưới ô sáng. */
export function pin(m: ToonModel, x: number, y: number, z: number, w: number, d: number, nghieng = 0.45, ry = 0, chan = true): void {
  const p = m.plain;
  const rot: [number, number, number] = [-nghieng, ry, 0];
  p.box(w + 0.04, 0.03, d + 0.04, C.thepToi, x, y, z, rot);
  // Ô pin: tấm xanh thẫm, đường lưới sáng.
  p.add(new THREE.BoxGeometry(w, 0.012, d), 0x24406a, x, y + 0.018, z, rot);
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot));
  const n = Math.max(2, Math.round(w / 0.22));
  for (let i = 1; i < n; i++) {
    const off = new THREE.Vector3(-w / 2 + (w * i) / n, 0.026, 0).applyQuaternion(q);
    p.add(new THREE.BoxGeometry(0.008, 0.004, d), 0x8fb6d8, x + off.x, y + off.y, z + off.z, rot);
  }
  if (chan) {
    const front = new THREE.Vector3(0, 0, d / 2).applyQuaternion(q);
    const back = new THREE.Vector3(0, 0, -d / 2).applyQuaternion(q);
    for (const e of [front, back]) {
      const h = y + e.y;
      if (h > 0.02) p.cyl(0.02, 0.02, h, C.thepToi, x + e.x, h / 2, z + e.z, undefined, 5);
    }
  }
}

/** Máy lạnh, quạt thông gió gắn tường: hộp có lưới quạt tròn mặt `ry`. */
export function mayLanh(m: ToonModel, x: number, y: number, z: number, s = 1, ry = 0): void {
  const p = m.plain;
  p.box(0.3 * s, 0.22 * s, 0.14 * s, C.thepSang, x, y, z, [0, ry, 0]);
  const fx = Math.sin(ry) * 0.072 * s;
  const fz = Math.cos(ry) * 0.072 * s;
  p.cyl(0.075 * s, 0.075 * s, 0.012, C.thepToi, x + fx - Math.cos(ry) * 0.05 * s, y, z + fz + Math.sin(ry) * 0.05 * s, [Math.PI / 2, ry, 0], 10);
  p.box(0.06 * s, 0.13 * s, 0.01, C.thep, x + fx + Math.cos(ry) * 0.09 * s, y, z + fz - Math.sin(ry) * 0.09 * s, [0, ry, 0]);
}

/** Cửa sổ kính sáng trên mặt tường hướng `ry` (mặt tường đi qua x, z), có khung thép. */
export function cuaSo(m: ToonModel, x: number, y: number, z: number, w: number, h: number, ry = 0): void {
  const fx = Math.sin(ry) * 0.012;
  const fz = Math.cos(ry) * 0.012;
  m.plain.box(w + 0.05, h + 0.05, 0.02, C.thepToi, x, y, z, [0, ry, 0]);
  m.glow.box(w, h, 0.02, KINH, x + fx, y, z + fz, [0, ry, 0]);
}

/** Dải đèn LED sáng chạy ngang (dọc trục x nếu `ry` = 0). */
export function denLed(m: ToonModel, x: number, y: number, z: number, len: number, ry = 0, mau = KINH): void {
  m.glow.box(len, 0.035, 0.035, mau, x, y, z, [0, ry, 0]);
}

/** Đèn báo tròn nhỏ. */
export function denBao(m: ToonModel, x: number, y: number, z: number, mau = DEN_DO, r = 0.045): void {
  m.glow.sphere(r, mau, x, y, z, [1, 1, 1], 8);
}

/** Ống khói thép thẳng đứng, đai giữa, chụp mưa trên đỉnh. Trả đỉnh ống. */
export function ongKhoi(m: ToonModel, x: number, y0: number, z: number, r: number, h: number): [number, number, number] {
  const p = m.plain;
  p.cyl(r, r * 1.1, h, C.thep, x, y0 + h / 2, z, undefined, 10);
  for (const t of [0.33, 0.66]) p.cyl(r * 1.15, r * 1.15, 0.03, C.thepToi, x, y0 + h * t, z, undefined, 10);
  p.cyl(r * 1.6, r * 1.2, 0.05, C.thepToi, x, y0 + h + 0.08, z, undefined, 10);
  for (const s of [-1, 1]) p.box(0.015, 0.1, 0.015, C.thepToi, x + s * r, y0 + h + 0.03, z);
  return [x, y0 + h + 0.1, z];
}

/** Tay robot công nghiệp: đế xoay, hai đoạn tay, kìm kẹp; `ry` hướng tay vươn tới. */
export function tayRobot(m: ToonModel, x: number, z: number, s = 1, ry = 0, y0 = 0): void {
  const p = m.plain;
  p.cyl(0.16 * s, 0.19 * s, 0.1 * s, C.thepToi, x, y0 + 0.05 * s, z, undefined, 12);
  p.cyl(0.11 * s, 0.13 * s, 0.14 * s, VANG, x, y0 + 0.17 * s, z, undefined, 12);
  const dir = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
  const vai: [number, number, number] = [x, y0 + 0.26 * s, z];
  const khuyu: [number, number, number] = [x + dir.x * 0.12 * s, y0 + 0.62 * s, z + dir.z * 0.12 * s];
  const tay: [number, number, number] = [x + dir.x * 0.46 * s, y0 + 0.5 * s, z + dir.z * 0.46 * s];
  const doan = (a: [number, number, number], b: [number, number, number], r: number) => {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    p.box(r * 2, d.length(), r * 1.6, VANG, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, huong(d));
  };
  doan(vai, khuyu, 0.05 * s);
  doan(khuyu, tay, 0.04 * s);
  for (const j of [vai, khuyu]) p.cyl(0.06 * s, 0.06 * s, 0.11 * s, C.thepToi, j[0], j[1], j[2], [0, ry, Math.PI / 2], 10);
  p.cyl(0.045 * s, 0.045 * s, 0.07 * s, C.thepToi, tay[0], tay[1] - 0.03 * s, tay[2], undefined, 8);
  const side = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry)).multiplyScalar(0.035 * s);
  for (const k of [-1, 1]) p.box(0.018 * s, 0.09 * s, 0.03 * s, C.thepToi, tay[0] + side.x * k, tay[1] - 0.1 * s, tay[2] + side.z * k, [0, ry, 0]);
}

/** Băng chuyền dọc trục từ (x0, z0) tới (x1, z1) ở độ cao `y`: khung, chân, con lăn, mặt băng sẫm. */
export function bangChuyen(m: ToonModel, x0: number, z0: number, x1: number, z1: number, y: number, rong = 0.22): void {
  const p = m.plain;
  const dx = x1 - x0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dz);
  const ry = Math.atan2(dx, dz);
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  p.box(rong + 0.04, 0.06, len, C.thep, cx, y, cz, [0, ry, 0]);
  p.box(rong, 0.015, len - 0.02, 0x2b2f33, cx, y + 0.038, cz, [0, ry, 0]);
  const n = Math.max(2, Math.round(len / 0.45));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const px = x0 + dx * t;
    const pz = z0 + dz * t;
    for (const s of [-1, 1]) {
      const ox = Math.cos(ry) * s * (rong / 2);
      const oz = -Math.sin(ry) * s * (rong / 2);
      p.cyl(0.015, 0.015, y, C.thepToi, px + ox, y / 2, pz + oz, undefined, 5);
    }
  }
}

/** Giàn thép hộp đứng (tháp, chân bồn): bốn chân, thanh giằng chéo mỗi tầng. */
export function gianThep(m: ToonModel, x: number, z: number, w: number, h: number, tang = 3): void {
  const p = m.plain;
  const r = w / 2;
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.cyl(0.025, 0.03, h, C.thep, x + sx * r, h / 2, z + sz * r, undefined, 6);
  for (let i = 1; i <= tang; i++) {
    const y = (h * i) / tang;
    for (const s of [-1, 1]) {
      p.box(w + 0.04, 0.03, 0.03, C.thepToi, x, y, z + s * r);
      p.box(0.03, 0.03, w + 0.04, C.thepToi, x + s * r, y, z);
    }
    const y0 = (h * (i - 1)) / tang;
    const len = Math.hypot(w, y - y0);
    const a = Math.atan2(w, y - y0);
    for (const s of [-1, 1]) {
      p.box(0.02, len, 0.02, C.thepToi, x, (y + y0) / 2, z + s * r, [0, 0, a * s]);
      p.box(0.02, len, 0.02, C.thepToi, x + s * r, (y + y0) / 2, z, [a * s, 0, 0]);
    }
  }
}
