// Bộ chi tiết kiểu Pháo đài công nghiệp (Đất Việt 2350, docs/thiet-ke.md mục Kế hoạch: đổi sang Việt Nam tương lai):
// công trình quân sự dựng bằng bê tông, thép tán đinh, vạch cảnh báo vàng đen, khe bắn sáng cam, đèn pha, bao cát.
// Mọi hàm vẽ vào `ToonModel` theo tọa độ móng như các tệp công trình; mặt trước là +z.

import * as THREE from 'three';
import { C } from '../palette';
import type { ToonModel } from '../toon';
import { KINH, VANG, denBao } from './mayMoc';

/** Khe bắn, cửa sổ hẹp sáng cam ấm. */
export const CAM = 0xe8792b;

/** Dải sọc cảnh báo vàng đen dọc trục x (xoay `ry`), cao `h`. */
export function vachCanhBao(m: ToonModel, x: number, y: number, z: number, len: number, ry = 0, h = 0.1): void {
  const n = Math.max(2, Math.round(len / 0.18));
  for (let i = 0; i < n; i++) {
    const u = -len / 2 + (len * (i + 0.5)) / n;
    m.plain.box(len / n, h, 0.025, i % 2 ? C.sonDen : VANG, x + Math.cos(ry) * u, y, z - Math.sin(ry) * u, [0, ry, 0]);
  }
}

/** Khe bắn sáng trên mặt tường hướng `ry`. */
export function kheBan(m: ToonModel, x: number, y: number, z: number, w: number, ry = 0, h = 0.08): void {
  const fx = Math.sin(ry) * 0.012;
  const fz = Math.cos(ry) * 0.012;
  m.plain.box(w + 0.06, h + 0.05, 0.03, C.sonDen, x, y, z, [0, ry, 0]);
  m.glow.box(w, h, 0.02, CAM, x + fx, y, z + fz, [0, ry, 0]);
}

/** Cửa thép đóng (mặt tường hướng `ry`), viền sọc vàng, đèn đỏ trên mày cửa. */
export function cuaThep(m: ToonModel, x: number, z: number, w: number, h: number, ry = 0): void {
  const fx = Math.sin(ry);
  const fz = Math.cos(ry);
  const p = m.plain;
  p.box(w + 0.1, h + 0.06, 0.03, VANG, x, h / 2 + 0.03, z, [0, ry, 0]);
  p.box(w, h, 0.04, C.thepPhao, x + fx * 0.012, h / 2 + 0.03, z + fz * 0.012, [0, ry, 0]);
  p.box(w * 0.04, h * 0.9, 0.05, C.sonDen, x + fx * 0.02, h / 2 + 0.03, z + fz * 0.02, [0, ry, 0]);
  denBao(m, x + fx * 0.05, h + 0.14, z + fz * 0.05, undefined, 0.035);
}

/**
 * Lô cốt bê tông (gốc tâm sàn, mặt trước +z xoay `ry`): khối chân vát, nóc đổ dày chìa mép, dải sọc chân tường, khe bắn
 * sáng cam mặt trước và hai bên, cửa thép, máy thông gió, ăng-ten trên nóc. Trả độ cao nóc.
 */
export function loCot(m: ToonModel, x: number, z: number, w: number, d: number, h: number, ry = 0, o: { khe?: number; cua?: boolean; anten?: boolean } = {}): number {
  const p = m.plain;
  const c = Math.cos(ry);
  const s = Math.sin(ry);
  const at = (u: number, v: number): [number, number] => [x + c * u + s * v, z - s * u + c * v];
  const rot: [number, number, number] = [0, ry, 0];
  // Chân vát (bê tông sẫm, rộng hơn), thân, nóc chìa.
  p.box(w + 0.16, 0.18, d + 0.16, C.beTongToi, x, 0.09, z, rot);
  p.box(w, h, d, C.beTong, x, h / 2, z, rot);
  p.box(w + 0.14, 0.14, d + 0.14, C.beTongToi, x, h + 0.07, z, rot);
  const [fx, fz] = at(0, d / 2 + 0.01);
  vachCanhBao(m, fx, 0.24, fz, w * 0.96, ry, 0.08);
  // Khe bắn mặt trước, một khe mỗi bên.
  const khe = o.khe ?? 2;
  for (let i = 0; i < khe; i++) {
    const u = -w / 2 + (w * (i + 0.5)) / khe;
    const [kx, kz] = at(u + (o.cua !== false && khe % 2 === 1 && i === (khe - 1) / 2 ? w * 0.18 : 0), d / 2 + 0.01);
    kheBan(m, kx, h * 0.68, kz, Math.min(0.42, (w / khe) * 0.5), ry);
  }
  for (const sg of [-1, 1]) {
    const [kx, kz] = at(sg * (w / 2 + 0.01), 0);
    kheBan(m, kx, h * 0.68, kz, Math.min(0.36, d * 0.35), ry + (sg * Math.PI) / 2);
  }
  if (o.cua !== false) {
    const [cx, cz] = at(khe % 2 === 1 ? -w * 0.22 : 0, d / 2 + 0.015);
    cuaThep(m, cx, cz, 0.36, Math.min(0.6, h * 0.62), ry);
  }
  // Máy thông gió, ăng-ten trên nóc.
  const [vx, vz] = at(w * 0.28, -d * 0.18);
  p.cyl(0.13, 0.13, 0.16, C.thepPhao, vx, h + 0.22, vz, undefined, 10);
  p.cyl(0.16, 0.16, 0.03, C.sonDen, vx, h + 0.31, vz, undefined, 10);
  if (o.anten !== false) {
    const [ax, az] = at(-w * 0.35, -d * 0.25);
    p.cyl(0.012, 0.016, 0.8, C.thepToi, ax, h + 0.54, az, undefined, 4);
    denBao(m, ax, h + 0.96, az, undefined, 0.03);
  }
  return h + 0.14;
}

/** Đèn pha trên cột thép, chụp đèn chúc về hướng `ry`. */
export function denPha(m: ToonModel, x: number, z: number, h: number, ry = 0, y0 = 0): void {
  const p = m.plain;
  p.cyl(0.03, 0.04, h, C.thepPhao, x, y0 + h / 2, z, undefined, 6);
  const fx = Math.sin(ry);
  const fz = Math.cos(ry);
  p.box(0.16, 0.12, 0.14, C.sonDen, x + fx * 0.04, y0 + h + 0.05, z + fz * 0.04, [-0.35, ry, 0]);
  m.glow.box(0.12, 0.08, 0.02, 0xf4fdff, x + fx * 0.12, y0 + h + 0.03, z + fz * 0.12, [-0.35, ry, 0]);
}

/** Hàng bao cát hai lớp dọc trục x (xoay `ry`). */
export function baoCat(m: ToonModel, x: number, z: number, len: number, ry = 0, lop = 2): void {
  const n = Math.max(1, Math.round(len / 0.22));
  for (let l = 0; l < lop; l++) {
    const k = n - (l % 2);
    for (let i = 0; i < k; i++) {
      const u = -len / 2 + (len * (i + 0.5 + (l % 2) * 0.5)) / n;
      m.plain.sphere(0.12, l % 2 ? C.cream : 0xd8c79a, x + Math.cos(ry) * u, 0.07 + l * 0.11, z - Math.sin(ry) * u, [0.95, 0.5, 0.65], 7);
    }
  }
}

/** Hòm đạn sơn xanh lính, nắp sọc vàng. */
export function hom(p: ToonModel['plain'], x: number, z: number, ry = 0, y = 0.05, s = 1): void {
  p.box(0.3 * s, 0.16 * s, 0.2 * s, C.xanhLinh, x, y + 0.08 * s, z, [0, ry, 0]);
  p.box(0.32 * s, 0.03 * s, 0.22 * s, C.sonDen, x, y + 0.17 * s, z, [0, ry, 0]);
  p.box(0.06 * s, 0.035 * s, 0.225 * s, VANG, x, y + 0.17 * s, z, [0, ry, 0]);
}

/** Thùng phuy đứng. */
export function phuy(p: ToonModel['plain'], x: number, z: number, mau: number = C.xanhLinh, y = 0.05): void {
  p.cyl(0.11, 0.11, 0.32, mau, x, y + 0.16, z, undefined, 10);
  for (const t of [0.08, 0.24]) p.cyl(0.115, 0.115, 0.02, C.sonDen, x, y + t, z, undefined, 10);
}

/** Sàn bê tông đổ (sân tập, bãi), mạch chia ô. */
export function sanBeTong(m: ToonModel, x: number, z: number, w: number, d: number, y = 0.06): void {
  m.plain.box(w, 0.02, d, C.beTong, x, y, z);
  const n = Math.max(1, Math.round(w / 0.9));
  for (let i = 1; i < n; i++) m.plain.box(0.02, 0.022, d, C.beTongToi, x - w / 2 + (w * i) / n, y, z);
}

/** Cờ phân đội trên cột thép: lá cờ xanh lam viền sáng (thay cờ đỏ cột tre). */
export function coPhanDoi(m: ToonModel, x: number, z: number, h: number): void {
  m.plain.cyl(0.025, 0.03, h, C.thepPhao, x, h / 2, z, undefined, 6);
  m.plain.sphere(0.04, C.thepSang, x, h + 0.02, z, [1, 1, 1], 6);
  m.band.box(0.44, 0.3, 0.025, C.indigo, x + 0.23, h - 0.2, z);
  m.glow.box(0.44, 0.03, 0.027, KINH, x + 0.23, h - 0.35, z);
}

/** Nhà vòm tôn (bán trụ nằm dọc trục x): sườn gân, hai đầu hồi phẳng, cửa thép ở hồi phải. */
export function nhaVom(m: ToonModel, x: number, z: number, len: number, r: number): void {
  const p = m.plain;
  const half = new THREE.CylinderGeometry(r, r, len, 14, 1, false, -Math.PI / 2, Math.PI);
  half.rotateX(-Math.PI / 2);
  half.rotateY(Math.PI / 2);
  p.add(half, C.maiTon, x, 0.06, z);
  const n = Math.round(len / 0.3);
  for (let i = 0; i <= n; i++) {
    const rib = new THREE.TorusGeometry(r + 0.012, 0.016, 3, 12, Math.PI);
    p.add(rib, C.maiTonToi, x - len / 2 + (len * i) / n, 0.06, z, [0, Math.PI / 2, 0]);
  }
  for (const sg of [-1, 1]) {
    const end = new THREE.CircleGeometry(r * 0.98, 12, 0, Math.PI);
    p.add(end, C.thepPhao, x + sg * (len / 2 - 0.005), 0.06, z, [0, (sg * Math.PI) / 2, 0]);
  }
  cuaThep(m, x + len / 2 + 0.02, z, 0.36, Math.min(0.56, r * 0.72), Math.PI / 2);
  for (const u of [-len * 0.25, len * 0.15]) kheBan(m, x + u, 0.06 + r * 0.7, z + r * 0.72 + 0.01, 0.3, 0, 0.07);
}
