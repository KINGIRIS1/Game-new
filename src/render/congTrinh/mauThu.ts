// Ba mẫu phong cách công trình thử (Đất Việt 2350; chủ dự án yêu cầu "3 mẫu công trình không nhất thiết kiểu Văn
// Lang"), chỉ để chụp đề xuất (`node scripts/chup-cong-trinh.mjs mau3`), game chưa dùng. Mỗi mẫu một Tháp chỉ huy (móng
// 5×5) và một nhà ở (móng 3×3), dựng bằng bộ chi tiết máy `mayMoc.ts`.
//   neon:     phố neon nhiều tầng, biển đèn, ban công, dây điện, bồn nước mái bằng;
//   xanh:     sinh thái, vòm kính, mái trồng cây, cột trắng bo tròn, tua-bin gió nhỏ, pin mặt trời;
//   phaoDai:  pháo đài công nghiệp, bê tông, thép tán đinh, ống khói, cần cẩu, sơn vạch cảnh báo.

import * as THREE from 'three';
import { C } from '../palette';
import { ToonModel } from '../toon';
import { DEN_DO, KINH, VANG, bon, denBao, denLed, gianThep, mayLanh, ong, ongGap, ongKhoi, pin } from './mayMoc';

export type MauThu = 'neon' | 'xanh' | 'phaoDai';

const HONG = 0xff4fb8;
const TIM = 0xb06bff;
const BE_TONG = 0xa9a59c;
const BE_TONG_TOI = 0x7d7a72;
const TRANG = 0xeef1ee;
const LA = 0x5fae57;
const LA_TOI = 0x3f8a42;
const KINH_XANH = 0x9ee6d8;
const CAM = 0xe8792b;

/** Nền sân. */
function san(m: ToonModel, n: number, mau: number): void {
  m.plain.box(n - 0.1, 0.06, n - 0.1, mau, 0, 0.03, 0);
}

/** Dãy cửa sổ sáng trên mặt trước (z+) và mặt phải (x+) của khối hộp. */
function cuaKhoi(m: ToonModel, x: number, y0: number, z: number, w: number, d: number, tang: number, tangH: number, mau = KINH, cot = 3): void {
  for (let t = 0; t < tang; t++) {
    const y = y0 + tangH * (t + 0.55);
    for (let i = 0; i < cot; i++) {
      const u = -w / 2 + (w * (i + 0.5)) / cot;
      const v = -d / 2 + (d * (i + 0.5)) / cot;
      m.plain.box(w / cot - 0.12, tangH * 0.42, 0.02, C.thepToi, x + u, y, z + d / 2 + 0.01);
      m.glow.box(w / cot - 0.16, tangH * 0.36, 0.02, mau, x + u, y, z + d / 2 + 0.02);
      m.plain.box(0.02, tangH * 0.42, d / cot - 0.12, C.thepToi, x + w / 2 + 0.01, y, z + v);
      m.glow.box(0.02, tangH * 0.36, d / cot - 0.16, mau, x + w / 2 + 0.02, y, z + v);
    }
  }
}

// ---------- Mẫu 1: phố neon ----------

function neonThap(m: ToonModel): void {
  const p = m.plain;
  san(m, 5, 0x5a5f66);
  // Ba khối chồng lệch, cao dần.
  const khoi: [number, number, number, number, number, number][] = [
    [-0.6, -0.5, 2.6, 2.4, 0, 2.2],
    [-0.4, -0.7, 1.9, 1.8, 2.2, 1.8],
    [-0.3, -0.8, 1.2, 1.2, 4.0, 1.6],
  ];
  for (const [x, z, w, d, y0, h] of khoi) {
    p.box(w, h, d, 0x3c4450, x, y0 + h / 2, z);
    p.box(w + 0.08, 0.08, d + 0.08, 0x22272e, x, y0 + h, z);
    cuaKhoi(m, x, y0, z, w, d, Math.round(h / 0.55), h / Math.round(h / 0.55), KINH, 3);
    denLed(m, x, y0 + h - 0.06, z + d / 2 + 0.05, w, 0, HONG);
  }
  // Biển neon dọc mặt trước, biển ngang trên mái.
  p.box(0.12, 2.6, 0.5, 0x22272e, 0.75, 2.4, 0.75);
  m.glow.box(0.04, 2.4, 0.36, HONG, 0.82, 2.4, 0.75);
  p.box(1.6, 0.5, 0.08, 0x22272e, -0.3, 5.9, -0.2);
  m.glow.box(1.45, 0.34, 0.03, KINH, -0.3, 5.9, -0.15);
  // Ăng-ten, đĩa, bồn nước, máy lạnh lổn nhổn trên mái và tường.
  p.cyl(0.02, 0.02, 1.2, C.thepToi, -0.6, 6.2, -1.1, undefined, 5);
  denBao(m, -0.6, 6.82, -1.1, DEN_DO, 0.05);
  bon(m, 0.6, -1.4, 0.3, 0.45, { y: 2.2, dai: 2 });
  for (const [x, y, z, ry] of [[0.72, 0.9, 0.3, Math.PI / 2], [0.72, 1.6, -0.4, Math.PI / 2], [0.62, 3.0, -0.2, Math.PI / 2], [-1.25, 3.1, 0.25, 0]] as const) mayLanh(m, x, y, z, 1.2, ry);
  // Mái che ở tầng trệt, hàng quán.
  p.box(2.8, 0.05, 0.7, TIM, -0.6, 1.0, 1.05, [0.25, 0, 0]);
  denLed(m, -0.6, 0.88, 1.38, 2.6, 0, TIM);
  // Dây điện chăng sang cột điện góc sân.
  p.cyl(0.04, 0.05, 2.4, C.thepToi, 2.1, 1.2, 2.1, undefined, 6);
  p.box(0.6, 0.04, 0.04, C.thepToi, 2.1, 2.3, 2.1, [0, Math.PI / 4, 0]);
  for (const k of [-0.15, 0, 0.15]) ong(m, [2.1 + k, 2.3, 2.1 - k], [0.75, 1.9 + k, 1.2], 0.008, 0x1a1a1a, false);
}

function neonNha(m: ToonModel): void {
  const p = m.plain;
  san(m, 3, 0x5a5f66);
  // Nhà ống ba tầng, ban công lan can, biển nhỏ.
  const w = 1.3;
  const d = 1.6;
  const x = -0.4;
  const z = -0.3;
  p.box(w, 2.4, d, 0x55606d, x, 1.2, z);
  cuaKhoi(m, x, 0, z, w, d, 3, 0.8, 0xffd27a, 2);
  for (let t = 1; t < 3; t++) {
    p.box(w + 0.1, 0.05, 0.35, 0x22272e, x, t * 0.8, z + d / 2 + 0.17);
    p.box(w + 0.1, 0.25, 0.02, C.thep, x, t * 0.8 + 0.14, z + d / 2 + 0.34);
  }
  p.box(w + 0.1, 0.1, d + 0.1, 0x22272e, x, 2.45, z);
  bon(m, x + 0.25, z - 0.4, 0.22, 0.35, { y: 2.5, dai: 2 });
  mayLanh(m, x + w / 2 + 0.08, 1.5, z, 1, Math.PI / 2);
  p.box(0.08, 0.7, 0.35, 0x22272e, x + w / 2 + 0.05, 2.0, z + 0.55);
  m.glow.box(0.03, 0.6, 0.28, KINH, x + w / 2 + 0.1, 2.0, z + 0.55);
  denLed(m, x, 0.8, z + d / 2 + 0.37, w, 0, HONG);
}

// ---------- Mẫu 2: xanh sinh thái ----------

function xanhThap(m: ToonModel): void {
  const p = m.plain;
  san(m, 5, 0xc9d8b4);
  // Thân tháp trụ tròn trắng bo, ban công trồng cây xoắn quanh thân, vòm kính trên đỉnh.
  const r = 0.95;
  const h = 4.6;
  p.cyl(r, r * 1.08, h, TRANG, -0.3, h / 2, -0.3, undefined, 24);
  for (let i = 0; i < 7; i++) {
    const y = 0.5 + i * 0.6;
    const a = i * 0.9;
    const bx = -0.3 + Math.sin(a) * (r + 0.15);
    const bz = -0.3 + Math.cos(a) * (r + 0.15);
    p.cyl(0.38, 0.32, 0.12, TRANG, bx, y, bz, undefined, 14);
    p.sphere(0.3, i % 2 ? LA : LA_TOI, bx, y + 0.18, bz, [1, 0.6, 1], 9);
    m.glow.box(0.5, 0.3, 0.02, KINH_XANH, -0.3 + Math.sin(a + 1.6) * (r + 0.01), y + 0.1, -0.3 + Math.cos(a + 1.6) * (r + 0.01), [0, a + 1.6, 0]);
  }
  p.add(new THREE.SphereGeometry(r * 1.05, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), KINH_XANH, -0.3, h, -0.3);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    p.add(new THREE.TorusGeometry(r * 1.06, 0.02, 4, 24, Math.PI / 2), TRANG, -0.3, h, -0.3, [0, a, Math.PI / 2]);
  }
  // Tua-bin gió trục đứng trên đỉnh vòm.
  p.cyl(0.03, 0.03, 0.9, TRANG, -0.3, h + 1.4, -0.3, undefined, 6);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    p.box(0.05, 0.8, 0.2, TRANG, -0.3 + Math.sin(a) * 0.22, h + 1.45, -0.3 + Math.cos(a) * 0.22, [0, a, 0.15]);
  }
  // Vườn sân, ao, lối lát, hàng pin cong.
  p.cyl(0.7, 0.7, 0.04, 0x5fb4c9, 1.4, 0.07, 1.3, undefined, 20);
  for (const [x, z] of [[1.8, -1.6], [-1.8, 1.7], [0.5, 1.9], [-1.9, -0.2]]) {
    p.cyl(0.05, 0.07, 0.6, 0x7a5a3a, x, 0.3, z, undefined, 6);
    p.sphere(0.42, LA, x, 0.85, z, [1, 0.9, 1], 10);
  }
  for (let i = 0; i < 3; i++) pin(m, 1.6, 0.4, -0.6 + i * 0.6, 0.9, 0.45, 0.5, -Math.PI / 2);
}

function xanhNha(m: ToonModel): void {
  const p = m.plain;
  san(m, 3, 0xc9d8b4);
  // Nhà vòm bo tròn trắng, cửa kính cong, mái cỏ, giàn dây leo.
  p.add(new THREE.SphereGeometry(0.95, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), TRANG, -0.3, 0.05, -0.3, [0, 0, 0], [1.1, 0.95, 1]);
  p.add(new THREE.SphereGeometry(0.97, 20, 10, 0, Math.PI * 2, 0, Math.PI / 5), LA, -0.3, 0.12, -0.3, [0, 0, 0], [1.12, 0.95, 1.02]);
  m.glow.box(0.7, 0.5, 0.05, KINH_XANH, -0.3, 0.4, 0.62, [-0.2, 0, 0]);
  m.plain.box(0.75, 0.55, 0.04, TRANG, -0.3, 0.4, 0.6, [-0.2, 0, 0]);
  for (let i = 0; i < 3; i++) p.box(0.04, 0.9, 0.04, 0x7a5a3a, 0.8, 0.45, -0.8 + i * 0.4);
  p.box(0.04, 0.04, 0.9, 0x7a5a3a, 0.8, 0.9, -0.4);
  for (let i = 0; i < 5; i++) p.sphere(0.12, LA_TOI, 0.8, 0.3 + (i % 3) * 0.25, -0.8 + i * 0.2, [1, 1, 1], 7);
  pin(m, 0.9, 0.35, 0.9, 0.6, 0.4, 0.5, -0.6);
  p.cyl(0.03, 0.03, 1.6, TRANG, -1.1, 0.8, 1.0, undefined, 6);
  for (let i = 0; i < 3; i++) p.box(0.04, 0.5, 0.06, TRANG, -1.1 + Math.sin((i * Math.PI * 2) / 3) * 0.12, 1.55, 1.0 + Math.cos((i * Math.PI * 2) / 3) * 0.12, [0, (i * Math.PI * 2) / 3, 0.1]);
}

// ---------- Mẫu 3: pháo đài công nghiệp ----------

function vachCanhBao(m: ToonModel, x: number, y: number, z: number, len: number, ry = 0): void {
  const n = Math.round(len / 0.18);
  for (let i = 0; i < n; i++) {
    const u = -len / 2 + (len * (i + 0.5)) / n;
    m.plain.box(len / n, 0.1, 0.03, i % 2 ? 0x222222 : VANG, x + Math.cos(ry) * u, y, z - Math.sin(ry) * u, [0, ry, 0]);
  }
}

function phaoDaiThap(m: ToonModel): void {
  const p = m.plain;
  san(m, 5, BE_TONG_TOI);
  // Khối bê tông chân vát, tầng thép tán đinh, tháp quan sát.
  p.cyl(1.55, 1.85, 1.6, BE_TONG, -0.3, 0.8, -0.3, undefined, 8);
  vachCanhBao(m, -0.3, 1.55, 1.3, 2.0);
  p.box(2.2, 1.3, 2.2, 0x5b6068, -0.3, 2.25, -0.3);
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) p.sphere(0.035, C.thepToi, -1.3 + i * 0.4, 1.7 + (s + 1) * 0.5, 0.81, [1, 1, 1], 6);
  m.glow.box(1.6, 0.18, 0.03, CAM, -0.3, 2.4, 0.82);
  p.cyl(0.5, 0.6, 1.6, 0x4a4f56, -0.3, 3.7, -0.3, undefined, 8);
  p.cyl(0.85, 0.55, 0.35, 0x5b6068, -0.3, 4.65, -0.3, undefined, 8);
  m.glow.cyl(0.82, 0.82, 0.12, CAM, -0.3, 4.6, -0.3, undefined, 8);
  // Pháo nóc tháp.
  p.box(0.4, 0.25, 0.4, C.thepToi, -0.3, 4.95, -0.3);
  p.cyl(0.07, 0.07, 1.0, C.thepToi, -0.3, 5.05, 0.25, [Math.PI / 2 - 0.25, 0, 0], 8);
  // Hai ống khói khói đen, cần cẩu giàn, bồn nhiên liệu.
  ongKhoi(m, 1.2, 0, -1.6, 0.16, 3.2);
  ongKhoi(m, 1.7, 0, -1.0, 0.12, 2.6);
  gianThep(m, -2.0, -1.9, 0.4, 3.4, 4);
  p.box(2.0, 0.12, 0.12, VANG, -1.1, 3.45, -1.9);
  ong(m, [-0.2, 3.45, -1.9], [-0.2, 2.2, -1.9], 0.01, 0x222222, false);
  p.box(0.25, 0.2, 0.25, VANG, -0.2, 2.1, -1.9);
  bon(m, 1.6, 1.4, 0.45, 0.8, { mau: CAM, thang: 0 });
  ongGap(m, [[1.15, 0.4, 1.4], [0.5, 0.4, 1.4], [0.5, 0.4, 0.6]], 0.06, C.thep);
  denBao(m, -2.0, 3.6, -1.9, DEN_DO, 0.06);
}

function phaoDaiNha(m: ToonModel): void {
  const p = m.plain;
  san(m, 3, BE_TONG_TOI);
  // Nhà hộp bê tông cửa sổ khe, cửa thép tròn, ống thông gió.
  p.box(1.6, 1.0, 1.4, BE_TONG, -0.3, 0.5, -0.3);
  p.box(1.7, 0.12, 1.5, BE_TONG_TOI, -0.3, 1.06, -0.3);
  for (const u of [-0.5, 0.5]) {
    p.box(0.4, 0.1, 0.02, C.thepToi, -0.3 + u, 0.7, 0.41);
    m.glow.box(0.36, 0.06, 0.02, CAM, -0.3 + u, 0.7, 0.42);
  }
  p.cyl(0.28, 0.28, 0.06, 0x5b6068, -0.3, 0.38, 0.42, [Math.PI / 2, 0, 0], 14);
  p.cyl(0.05, 0.05, 0.08, VANG, -0.3, 0.38, 0.46, [Math.PI / 2, 0, 0], 8);
  vachCanhBao(m, -0.3, 0.06, 0.45, 1.6);
  ongGap(m, [[0.3, 1.1, -0.6], [0.3, 1.5, -0.6], [0.6, 1.5, -0.6]], 0.07, C.thep);
  p.cyl(0.12, 0.09, 0.12, C.thepToi, 0.66, 1.5, -0.6, [0, 0, Math.PI / 2], 8);
  bon(m, 0.9, 0.9, 0.22, 0.45, { mau: CAM, dai: 2 });
  pin(m, -0.6, 1.25, -0.6, 0.6, 0.4, 0.5, 0);
}

const VE: Record<MauThu, { thap: (m: ToonModel) => void; nha: (m: ToonModel) => void }> = {
  neon: { thap: neonThap, nha: neonNha },
  xanh: { thap: xanhThap, nha: xanhNha },
  phaoDai: { thap: phaoDaiThap, nha: phaoDaiNha },
};

/** Một cụm mẫu: Tháp chỉ huy 5×5 giữa, hai nhà ở 3×3 hai bên trước. */
export function cumMau(mau: MauThu): THREE.Group {
  const g = new THREE.Group();
  const thap = new ToonModel();
  VE[mau].thap(thap);
  g.add(thap.group());
  for (const [x, z, ry] of [[-3.6, 2.4, 0], [3.0, 3.2, -Math.PI / 2]] as const) {
    const n = new ToonModel();
    VE[mau].nha(n);
    const o = n.group();
    o.position.set(x, 0, z);
    o.rotation.y = ry;
    g.add(o);
  }
  return g;
}
