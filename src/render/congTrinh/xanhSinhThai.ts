// Bộ chi tiết kiểu Xanh sinh thái (Đất Việt 2350, docs/thiet-ke.md mục Kế hoạch: đổi sang Việt Nam tương lai): công
// trình nông nghiệp, chữa bệnh, thờ tự. Nhà vòm trắng bo tròn mái cỏ, vòm kính sườn trắng, tua-bin gió trục đứng, ống
// tưới nhỏ giọt, cột cảm biến sáng xanh, cây tròn. Mọi hàm vẽ vào `ToonModel` theo tọa độ móng; mặt trước là +z.

import * as THREE from 'three';
import type { ToonModel } from '../toon';

export const TRANG = 0xeef1ee;
export const TRANG_TOI = 0xc9d0cc;
export const LA = 0x5fae57;
export const LA_TOI = 0x3f8a42;
export const KINH_XANH = 0x9ee6d8;
/** Đèn cảm biến xanh lá. */
export const SANG_LA = 0x7dff9a;
/** Thân cây, gỗ sáng. */
export const GO = 0x7a5a3a;

/**
 * Nhà vòm trắng (nửa khối cầu dẹt bán kính `rx`, `rz`, cao `h`), chỏm mái cỏ, cửa kính cong quay hướng `ry` (0 là +z),
 * viền cửa trắng. `y0`: chân vòm.
 */
export function nhaVom(m: ToonModel, x: number, z: number, rx: number, rz: number, h: number, o: { ry?: number; y0?: number; co?: boolean } = {}): void {
  const p = m.plain;
  const y0 = o.y0 ?? 0.05;
  const ry = o.ry ?? 0;
  p.add(new THREE.SphereGeometry(1, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), TRANG, x, y0, z, [0, ry, 0], [rx, h, rz]);
  if (o.co !== false) p.add(new THREE.SphereGeometry(1.03, 18, 9, 0, Math.PI * 2, 0, Math.PI / 5), LA, x, y0, z, [0, ry, 0], [rx, h, rz]);
  // Cửa kính cong ở mặt trước.
  const fx = Math.sin(ry);
  const fz = Math.cos(ry);
  const r = rx * Math.abs(fx) + rz * Math.abs(fz);
  p.box(Math.min(rx, rz) * 0.75, h * 0.55, 0.05, TRANG_TOI, x + fx * r * 0.86, y0 + h * 0.3, z + fz * r * 0.86, [-0.25, ry, 0]);
  m.glow.box(Math.min(rx, rz) * 0.62, h * 0.45, 0.03, KINH_XANH, x + fx * (r * 0.86 + 0.03), y0 + h * 0.3, z + fz * (r * 0.86 + 0.03), [-0.25, ry, 0]);
}

/** Vòm kính nhà kính bán kính `r`: khung sườn trắng, kính xanh nhạt chỉ phủ dải chân vòm cho thấy bên trong. */
export function vomKinh(m: ToonModel, x: number, y: number, z: number, r: number, suon = 6): void {
  const p = m.plain;
  p.add(new THREE.SphereGeometry(r, 18, 8, 0, Math.PI * 2, Math.PI * 0.36, Math.PI * 0.14), KINH_XANH, x, y, z);
  for (let i = 0; i < suon; i++) p.add(new THREE.TorusGeometry(r, 0.018, 4, 16, Math.PI), TRANG, x, y, z, [0, (i * Math.PI) / suon, 0]);
  p.add(new THREE.TorusGeometry(r * 0.99, 0.02, 4, 20), TRANG, x, y + r * 0.42, z, [Math.PI / 2, 0, 0], [1, 1, 1]);
  p.cyl(r * 1.02, r * 1.02, 0.05, TRANG, x, y + 0.025, z, undefined, 20);
}

/** Tua-bin gió trục đứng trên cột trắng: ba cánh cong quanh trục, cao `h` tới tâm cánh. */
export function tuaBin(m: ToonModel, x: number, z: number, h: number, y0 = 0): void {
  const p = m.plain;
  p.cyl(0.025, 0.035, h, TRANG, x, y0 + h / 2, z, undefined, 6);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    p.box(0.03, 0.42, 0.12, TRANG, x + Math.sin(a) * 0.12, y0 + h, z + Math.cos(a) * 0.12, [0, a, 0.15]);
  }
  p.cyl(0.03, 0.03, 0.5, TRANG_TOI, x, y0 + h, z, undefined, 6);
  m.glow.sphere(0.025, SANG_LA, x, y0 + h + 0.27, z, [1, 1, 1], 6);
}

/** Cây tròn: thân gỗ, tán cầu xanh. */
export function cayTron(m: ToonModel, x: number, z: number, r: number, h: number, mau = LA, y0 = 0): void {
  m.plain.cyl(r * 0.12, r * 0.16, h, GO, x, y0 + h / 2, z, undefined, 6);
  m.plain.sphere(r, mau, x, y0 + h + r * 0.6, z, [1, 0.9, 1], 10);
}

/** Ống tưới nhỏ giọt trắng nằm từ (x0, z0) tới (x1, z1) ở độ cao `y`, đầu phun nhỏ cách quãng. */
export function ongTuoi(m: ToonModel, x0: number, z0: number, x1: number, z1: number, y: number): void {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dz);
  const ry = Math.atan2(dx, dz);
  m.plain.cyl(0.015, 0.015, len, TRANG, (x0 + x1) / 2, y, (z0 + z1) / 2, [0, ry + Math.PI / 2, Math.PI / 2], 5);
  const n = Math.max(1, Math.floor(len / 0.4));
  for (let i = 1; i < n; i++) m.glow.sphere(0.018, KINH_XANH, x0 + (dx * i) / n, y + 0.02, z0 + (dz * i) / n, [1, 1, 1], 5);
}

/** Cột cảm biến trắng: hộp cảm biến, tấm pin nhỏ, đèn xanh lá. */
export function cotCamBien(m: ToonModel, x: number, z: number, h: number): void {
  const p = m.plain;
  p.cyl(0.018, 0.024, h, TRANG, x, h / 2, z, undefined, 6);
  p.box(0.1, 0.08, 0.08, TRANG_TOI, x, h, z);
  p.box(0.16, 0.015, 0.12, 0x2f4c6c, x, h + 0.07, z, [0.4, 0, 0]);
  m.glow.sphere(0.022, SANG_LA, x, h - 0.01, z + 0.045, [1, 1, 1], 6);
}
