// Tháp chỉ huy (Điện, Đất Việt 2350; docs/thiet-ke.md mục Kế hoạch: đổi sang Việt Nam tương lai): khối nhà chính của
// Điện pha cả ba kiểu công trình. Chân tháp là bệ bê tông kiểu Pháo đài (sọc cảnh báo, khe bắn sáng cam, cửa thép, bậc
// lên); thân tháp kiểu Phố neon (tầng kính sáng, dải neon mỗi sàn, biển dọc, biển ngang), lên cấp thêm tầng và lùi dần;
// mái kiểu Xanh sinh thái (vườn trên mái, cây tròn, vòm kính, tua-bin gió). Đỉnh có cột ăng-ten đèn đỏ, từ cấp 8 vòng
// sáng, cấp 10 mặt trống đồng sáng lơ lửng. Cánh phải (cấp 3) là khối neon thấp, cánh trái (cấp 7) là nhà kính, hai cột
// đèn hai góc sau (cấp 7).
// Vẽ trong khung chưa phóng của `palaceBlock` (`dien.ts`): tâm nhà ở z = -1.3, chừa x trong ±2.45, z từ -2.5 tới 0.5.

import * as THREE from 'three';
import { C } from '../palette';
import type { ToonModel } from '../toon';
import { partScale } from './chung';
import { denBao, KINH, pin } from './mayMoc';
import { CAM, kheBan, vachCanhBao } from './phaoDai';
import { AM, bienDoc, bienNgang, HONG, khoiNha, TIM, TUONG, TUONG_TOI, VIEN } from './phoNeon';
import { cayTron, LA, LA_TOI, nhaVom, SANG_LA, TRANG, tuaBin, vomKinh } from './xanhSinhThai';

const HALL_Z = -1.3;
const CHAI = { x: 2.0, z: -1.25 };
const COT = { x: 2.25, z: -2.25 };

/** Bệ bê tông chân tháp: trả mặt bệ. */
function be(m: ToonModel, level: number, w: number, d: number): number {
  const p = m.plain;
  const h = 0.3 + 0.04 * level;
  p.box(w + 0.16, 0.12, d + 0.16, C.beTongToi, 0, 0.06, HALL_Z);
  p.box(w, h, d, C.beTong, 0, h / 2, HALL_Z);
  p.box(w + 0.1, 0.07, d + 0.1, C.beTongToi, 0, h + 0.035, HALL_Z);
  const fz = HALL_Z + d / 2 + 0.01;
  vachCanhBao(m, -w / 4 - 0.25, 0.16, fz, w / 2 - 0.6, 0, 0.07);
  vachCanhBao(m, w / 4 + 0.25, 0.16, fz, w / 2 - 0.6, 0, 0.07);
  if (level >= 2) for (const sx of [-1, 1]) for (const u of [0.55, 1.15]) kheBan(m, sx * u, h * 0.62, fz, 0.26);
  // Bậc lên giữa mặt trước, mũi bậc sơn vàng.
  const n = 3;
  for (let i = 0; i < n; i++) {
    const sh = h - (i * h) / n;
    const z = fz + 0.12 + i * 0.2;
    p.box(0.9, sh, 0.2, C.beTong, 0, sh / 2, z);
    p.box(0.9, 0.02, 0.04, 0xf2c230, 0, sh, z + 0.09);
  }
  for (const sx of [-1, 1]) p.box(0.08, h + 0.1, 0.62, C.beTongToi, sx * 0.49, (h + 0.1) / 2, fz + 0.32);
  return h + 0.07;
}

export function thapChiHuy(m: ToonModel, level: number): void {
  const p = m.plain;
  const s = partScale(level);
  const w = 3.3 * s + 0.05 * level;
  const d = 1.9 * s;
  const y0 = be(m, level, w, d);

  // Thân tháp: tầng dưới rộng, từ tầng 3 lùi vào; mỗi sàn một dải neon hồng tím xen kẽ.
  const tang = 1 + Math.ceil(level / 2);
  const th = 0.46;
  let y = y0;
  let bw = w * 0.72;
  let bd = d * 0.74;
  for (let t = 0; t < tang; t++) {
    if (t === 2 || t === 4) {
      // Sàn lùi: mép sàn thành ban công trồng cây.
      p.box(bw + 0.1, 0.06, bd + 0.1, LA_TOI, 0, y + 0.03, HALL_Z);
      for (const sx of [-1, 1]) cayTron(m, sx * (bw / 2 - 0.05), HALL_Z + bd / 2 - 0.02, 0.09, 0.14, LA, y + 0.06);
      bw *= 0.8;
      bd *= 0.86;
      y += 0.06;
    }
    y = khoiNha(m, 0, HALL_Z, bw, bd, y, th, 1, { mau: t % 2 ? TUONG_TOI : TUONG, kinh: t === 0 ? AM : KINH, cot: Math.max(2, Math.round(bw / 0.42)) }) - 0.07;
    m.glow.box(bw + 0.02, 0.03, 0.03, t % 2 ? TIM : HONG, 0, y - 0.04, HALL_Z + bd / 2 + 0.06);
  }
  const topW = bw;
  const topD = bd;
  // Cửa thép lớn ở tầng trệt, biển dọc mép phải, biển ngang trên cửa.
  const cz = HALL_Z + d * 0.37 + 0.015;
  p.box(0.6, 0.46, 0.03, 0xf2c230, 0, y0 + 0.23, cz);
  p.box(0.5, 0.42, 0.04, C.thepPhao, 0, y0 + 0.21, cz + 0.01);
  p.box(0.02, 0.4, 0.05, C.sonDen, 0, y0 + 0.21, cz + 0.02);
  denBao(m, 0, y0 + 0.52, cz + 0.04, undefined, 0.035);
  if (level >= 3) bienDoc(m, w * 0.36 + 0.03, y0 + 0.9, HALL_Z + d * 0.37 + 0.06, Math.min(1.6, 0.4 + 0.18 * level), HONG);
  if (level >= 5) bienNgang(m, 0, y0 + th * 2 - 0.02, HALL_Z + d * 0.37 + 0.06, 1.1, TIM, KINH);
  // Pin mặt trời trên bệ hai bên thân tháp.
  if (level >= 2) for (const sx of [-1, 1]) pin(m, sx * (w / 2 - 0.35), y0, HALL_Z - 0.35, 0.5, 0.5, 0.45, 0, false);

  // Mái vườn: thảm cỏ, cây tròn, vòm kính giữa, tua-bin từ cấp 6.
  p.box(topW + 0.06, 0.05, topD + 0.06, LA, 0, y + 0.03, HALL_Z);
  for (const [u, v] of [[-0.38, 0.28], [0.38, 0.3], [-0.4, -0.3], [0.4, -0.28]] as const) cayTron(m, u * topW, HALL_Z + v * topD, 0.11, 0.18, u < 0 ? LA : LA_TOI, y + 0.06);
  let dinh = y + 0.06;
  if (level >= 4) {
    vomKinh(m, 0, y + 0.06, HALL_Z, Math.min(0.45, topW * 0.24), 6);
    dinh = y + 0.06 + Math.min(0.45, topW * 0.24);
  }
  if (level >= 6) tuaBin(m, topW * 0.38, HALL_Z - topD * 0.32, 0.7, y + 0.06);

  // Cột ăng-ten đỉnh tháp, đèn đỏ; cấp 8 vòng sáng; cấp 10 mặt trống đồng sáng lơ lửng.
  const hA = 0.5 + 0.06 * level;
  p.cyl(0.03, 0.045, hA, C.thep, 0, dinh + hA / 2, HALL_Z, undefined, 6);
  denBao(m, 0, dinh + hA + 0.04, HALL_Z, undefined, 0.05);
  if (level >= 8) m.glow.add(new THREE.TorusGeometry(0.3, 0.02, 4, 24), SANG_LA, 0, dinh + hA * 0.55, HALL_Z, [Math.PI / 2, 0, 0]);
  if (level >= 10) {
    m.drum.cyl(0.42, 0.42, 0.04, 0xffffff, 0, dinh + hA + 0.45, HALL_Z, [Math.PI / 2 - 0.25, 0, 0], 24);
    m.glow.add(new THREE.TorusGeometry(0.46, 0.025, 4, 32), 0xffd84a, 0, dinh + hA + 0.45, HALL_Z, [-0.25, 0, 0]);
  }

  // Cánh phải: khối neon thấp hai tầng, biển dọc.
  if (level >= 3) {
    const ch = 0.55 + 0.05 * Math.min(level, 8);
    const top = khoiNha(m, CHAI.x, CHAI.z, 0.78, 1.32, 0, ch, 2, { led: TIM, cot: 2 });
    bienDoc(m, CHAI.x + 0.41, ch * 0.55, CHAI.z + 0.5, ch * 0.6, TIM, Math.PI / 2);
    p.box(0.5, 0.04, 0.8, LA, CHAI.x, top + 0.01, CHAI.z);
  }
  // Cánh trái: nhà kính vòm, hai cột đèn hai góc sau.
  if (level >= 7) {
    nhaVom(m, -CHAI.x, CHAI.z, 0.42, 0.66, 0.7, { ry: Math.PI / 2 });
    for (const sx of [-1, 1]) {
      const x = sx * COT.x;
      p.cyl(0.12, 0.15, 0.16, C.beTongToi, x, 0.08, COT.z, undefined, 8);
      p.cyl(0.05, 0.07, 3.0, TRANG, x, 1.5, COT.z, undefined, 8);
      for (const yy of [1.0, 2.0]) m.glow.cyl(0.075, 0.075, 0.05, sx < 0 ? HONG : TIM, x, yy, COT.z, undefined, 8);
      m.glow.sphere(0.12, level >= 8 ? 0xffd84a : SANG_LA, x, 3.1, COT.z, [1, 1, 1], 10);
    }
  }
  // Đèn cam hai bên bậc lên.
  for (const sx of [-1, 1]) {
    p.cyl(0.025, 0.03, 0.5, VIEN, sx * 0.7, 0.25, HALL_Z + d / 2 + 0.4, undefined, 6);
    m.glow.sphere(0.05, CAM, sx * 0.7, 0.52, HALL_Z + d / 2 + 0.4, [1, 1, 1], 6);
  }
}
