// Nhà ở 3×3 (mã nhaSan; Đất Việt 2350, kiểu Phố neon: nhà ống): nhà lùi về sau bên trái, cột điện góc sau bên phải,
// sân trước để trống. Bản vẽ ở
// docs/bo-cuc-cong-trinh.md.

import type * as THREE from 'three';
import { above5, arecaPalm } from '../buildings';
import { Lot } from '../lot';
import { C } from '../palette';
import { ToonModel } from '../toon';
import { type CongTrinh, type LotSpot, maiGon, partScale, yard } from './chung';
import { DEN_DO, KINH, bon, denBao, mayLanh, pin } from './mayMoc';
import { AM, HONG, SAN_PHO, TIM, TUONG, TUONG_TOI, VIEN, bienDoc, bienNgang, cotDien, khoiNha, maiHien } from './phoNeon';

export const NHA_SAN_LOT = new Lot(3, [
  'HHHHHQ',
  'HHHHH.',
  'HHHHH.',
  'HHHHH.',
  '..E...',
  '..,...',
]);

/** Tâm nhà chính. */
const HX = -0.25;
const HZ = -0.3;

/** Hai người ở sân trước: một bên phải thang, một góc trước bên trái. */
export function nhaSanSpots(): LotSpot[] {
  return [
    { job: 'phuNu', x: 0.75, z: 0.75, y: 0.05, ry: 0.5 },
    { job: 'phuNu', x: -1.05, z: 1.05, y: 0.05, ry: -0.7 },
  ];
}

export function makeNhaSan(level: number): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  // Mái theo cấp: màu gờ mái bằng, tấm che trên nóc.
  const roof = maiGon(level);
  const up = above5(level);
  const s = partScale(level);

  yard(m, 3, SAN_PHO);
  const path = NHA_SAN_LOT.zone(',');
  p.box(0.6, 0.03, path.d + 0.5, TUONG_TOI, HX, 0.055, path.z - 0.25);

  // Đất Việt 2350, kiểu Phố neon: nhà ống trên bệ chống nước dâng. Tầng trệt là quán kính sáng có mái hiên, tầng trên
  // lùi so le, ban công, máy lạnh, biển neon dọc mép tường, bồn nước, pin mặt trời trên mái bằng, dây điện từ cột điện
  // góc sân. Lên cấp: thêm tầng (cấp 3, 6, 8), máy lạnh (3), bồn nước, cột điện (4), pin và
  // biển ngang trên mái (5), ăng-ten (6), đèn LED (7).
  const w = 1.45 * s;
  const d = 1.05 * s;
  const tang = 1 + (level >= 3 ? 1 : 0) + (level >= 6 ? 1 : 0) + (level >= 8 ? 1 : 0);
  const be = 0.14 + 0.04 * up;
  p.box(w + 0.16, be, d + 0.16, C.beTong, HX, be / 2, HZ);
  const th = 0.62;
  // Tầng trệt: quán kính.
  let y = khoiNha(m, HX, HZ, w, d, be, th, 1, { kinh: AM, led: level >= 7 ? HONG : undefined });
  p.box(0.28, 0.42, 0.02, VIEN, HX, be + 0.21, HZ + d / 2 + 0.025);
  maiHien(m, HX, be + th - 0.04, HZ + d / 2, w * 0.95, level % 2 ? TIM : HONG, 0.42);
  // Tầng trên lùi so le, ban công trước.
  for (let t = 1; t < tang; t++) {
    const lech = t % 2 ? -0.08 : 0.05;
    const w2 = w * (1 - 0.06 * t);
    const d2 = d * (1 - 0.1 * t);
    p.box(w2 + 0.06, 0.04, 0.3, VIEN, HX + lech, y, HZ - (d - d2) / 2 + d2 / 2 + 0.15);
    p.box(w2 + 0.06, 0.2, 0.02, C.thep, HX + lech, y + 0.12, HZ - (d - d2) / 2 + d2 + 0.29);
    y = khoiNha(m, HX + lech, HZ - (d - d2) / 2, w2, d2, y, th * 0.92, 1, { mau: t % 2 ? TUONG_TOI : TUONG, kinh: t % 2 ? KINH : AM, led: level >= 7 && t === tang - 1 ? TIM : undefined });
  }
  // Gờ mái theo màu mái cấp này.
  const wTop = w * (1 - 0.06 * (tang - 1));
  const dTop = d * (1 - 0.1 * (tang - 1));
  const zTop = HZ - (d - dTop) / 2;
  p.box(wTop + 0.1, 0.05, dTop + 0.1, roof.main, HX, y + 0.02, zTop);
  bienDoc(m, HX + w / 2 + 0.05, be + 0.35 + (tang - 1) * 0.3, HZ + d / 2 - 0.18, 0.5 + 0.3 * (tang - 1), level % 3 ? HONG : TIM, -Math.PI / 2);
  if (level >= 3) mayLanh(m, HX - w / 2 - 0.08, be + th * 0.6, HZ + 0.1, 0.9, -Math.PI / 2);
  if (level >= 6) mayLanh(m, HX - wTop / 2 - 0.06, y - 0.3, zTop - 0.1, 0.8, -Math.PI / 2);
  if (level >= 4) bon(m, HX + wTop * 0.25, zTop - dTop * 0.2, 0.17, 0.3, { y: y + 0.04, dai: 2 });
  if (level >= 5) {
    pin(m, HX - wTop * 0.2, y + 0.05, zTop - dTop * 0.15, wTop * 0.38, dTop * 0.45, 0.45, 0, false);
    bienNgang(m, HX, y + 0.32, zTop + dTop / 2 - 0.05, wTop * 0.8, level >= 8 ? KINH : HONG, level >= 8 ? HONG : KINH);
  }
  if (level >= 6) {
    const ax = HX - wTop * 0.38;
    p.cyl(0.012, 0.012, 0.6, C.thepToi, ax, y + 0.3, zTop - dTop * 0.35, undefined, 5);
    denBao(m, ax, y + 0.62, zTop - dTop * 0.35, DEN_DO, 0.03);
  }
  // Cột điện góc sau bên phải (chỗ cây cau cũ), dây chằng vào nhà; cấp 2–3 còn cây cau.
  if (level >= 4) cotDien(m, 1.1, -1.08, 1.6 + 0.15 * up, [[HX + w / 2, be + th, HZ - 0.3], [HX + w / 2, be + th - 0.1, HZ], [HX + w / 2, be + th + 0.1, HZ - 0.15]]);
  else if (level >= 2) arecaPalm(p, 1.1, -1.08, 1.7);
  return m.group();
}

export const NHA_SAN: CongTrinh = { tiles: 3, make: makeNhaSan, spots: nhaSanSpots, view: { half: 3.2, lookY: 1.0, px: 64 } };
