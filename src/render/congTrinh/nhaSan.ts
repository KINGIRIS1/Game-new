// Nhà sàn mô-đun 3×3 (Đất Việt 2350): nhà lùi về sau bên trái, bồn nước góc sau bên phải, sân trước để trống. Bản vẽ ở
// docs/bo-cuc-cong-trinh.md.

import type * as THREE from 'three';
import { above5, arecaPalm, boatRoof } from '../buildings';
import { Lot } from '../lot';
import { C } from '../palette';
import { ToonModel, inkThin } from '../toon';
import { type CongTrinh, type LotSpot, maiGon, partScale, yard } from './chung';
import { DEN_DO, bon, cuaSo, denBao, denLed, gianThep, mayLanh, ong, ongGap, pin } from './mayMoc';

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
  // Vật nhỏ (bậc thang, lan can) viền mảnh.
  const n = new ToonModel(inkThin);
  const p = m.plain;
  // Mái theo cấp, bỏ dải đồng hoa văn cấp 9; chim Lạc cấp 10 giữ.
  const roof = maiGon(level);
  const up = above5(level);
  const s = partScale(level);

  yard(m, 3);
  const path = NHA_SAN_LOT.zone(',');
  p.box(0.6, 0.03, path.d + 0.5, C.earth, HX, 0.055, path.z - 0.25);

  // Đất Việt 2350: nhà sàn mô-đun chống nước dâng. Chân thép giằng chéo, khối nhà vỏ thép gân như công-te-nơ, cửa kính
  // sáng, mái tôn cong hình thuyền giữ dáng nhà sàn. Lên cấp: nhà to dần (tới cấp 5), chân cao thêm (6–8), máy lạnh
  // (3), bồn nước trên giàn (4), pin mặt trời bên hiên (5), ăng-ten (6), đèn LED dưới diềm (7), tầng gác thứ hai (8).
  const w = 1.6 * s;
  const d = 1.05 * s;
  const postH = 0.5 + 0.1 * up + 0.04 * Math.min(level, 5);
  const wallH = 0.62 * s;
  const floorY = postH;
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x = HX + (sx * w) / 2.2;
    const z = HZ + (sz * d) / 2.2;
    p.box(0.12, 0.05, 0.12, C.rockDark, x, 0.08, z);
    p.cyl(0.04, 0.05, postH, C.thepToi, x, postH / 2, z, undefined, 6);
  }
  // Giằng chéo hai mặt bên.
  for (const sx of [-1, 1]) {
    const len = Math.hypot(d / 1.1, postH - 0.1);
    p.box(0.025, len, 0.025, C.thep, HX + (sx * w) / 2.2, postH / 2 + 0.03, HZ, [Math.atan2(d / 1.1, postH - 0.1), 0, 0]);
  }
  p.box(w + 0.12, 0.08, d + 0.12, C.thepToi, HX, floorY, HZ);
  // Khối nhà: vỏ thép sáng, gân dọc, khung góc sẫm.
  const wy = floorY + 0.04 + wallH / 2;
  p.box(w, wallH, d, C.thepSang, HX, wy, HZ);
  for (let i = 0; i <= 8; i++) {
    const x = HX - w / 2 + (w * i) / 8;
    p.box(0.02, wallH, d + 0.02, C.thep, x, wy, HZ);
  }
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.box(0.06, wallH + 0.02, 0.06, C.thepToi, HX + (sx * w) / 2, wy, HZ + (sz * d) / 2);
  const front = HZ + d / 2 + 0.012;
  // Cửa ra vào giữa, hai cửa sổ kính hai bên.
  p.box(0.26, 0.42 * s, 0.02, 0x33404a, HX, floorY + 0.04 + 0.21 * s, front);
  for (const sx of [-1, 1]) cuaSo(m, HX + sx * w * 0.3, wy + 0.04, front, 0.32 * s, 0.2 * s);
  if (level >= 3) mayLanh(m, HX - w / 2 - 0.08, wy + 0.05, HZ + 0.1, 0.9, -Math.PI / 2);
  let top = floorY + 0.04 + wallH;
  if (level >= 8) {
    // Tầng gác thứ hai lùi vào, cửa kính dài.
    const w2 = w * 0.72;
    const h2 = wallH * 0.62;
    p.box(w + 0.06, 0.05, d + 0.06, C.thepToi, HX, top + 0.02, HZ);
    p.box(w2, h2, d * 0.8, C.thepSang, HX - 0.1, top + 0.05 + h2 / 2, HZ);
    cuaSo(m, HX - 0.1, top + 0.05 + h2 / 2, HZ + d * 0.4 + 0.012, w2 * 0.7, h2 * 0.5);
    top += 0.05 + h2;
  }
  boatRoof(m, roof, { length: w + 0.55, width: d + 0.45, lift: 0.35 + 0.05 * up, drop: (d + 0.45) * 0.3, thickness: 0.05 }, HX, top + 0.22, HZ);
  if (level >= 7) for (const sz of [-1, 1]) denLed(m, HX, top - 0.02, HZ + sz * (d / 2 + 0.03), w * 0.9);
  if (level >= 6) {
    const ax = HX + w * 0.36;
    p.cyl(0.012, 0.012, 0.75, C.thepToi, ax, top + 0.6, HZ - d * 0.25, undefined, 5);
    p.cyl(0.07, 0.02, 0.04, C.thepSang, ax, top + 0.9, HZ - d * 0.25, undefined, 8);
    denBao(m, ax, top + 0.99, HZ - d * 0.25, DEN_DO, 0.03);
  }
  if (level >= 2) {
    // Hiên thép, thang thép có tay vịn xuống sân.
    p.box(1.0, 0.05, 0.34, C.thep, HX, floorY, front + 0.15);
    const steps = 3 + up;
    for (let i = 0; i < steps; i++) {
      const t = (i + 1) / (steps + 1);
      n.plain.box(0.36, 0.035, 0.12, C.thepToi, HX, floorY - t * (floorY - 0.06), front + 0.34 + t * 0.34);
    }
    for (const sx of [-1, 1]) ong(n, [HX + sx * 0.19, floorY + 0.25, front + 0.32], [HX + sx * 0.19, 0.3, front + 0.7], 0.012, C.thepToi, false);
  }
  // Bồn nước trên giàn thép góc sau bên phải (chỗ cây cau cũ); cấp 2–3 còn cây cau.
  if (level >= 4) {
    gianThep(m, 1.1, -1.08, 0.36, 0.7 + 0.08 * up, 2);
    bon(m, 1.1, -1.08, 0.24, 0.42, { y: 0.7 + 0.08 * up, dai: 2 });
    ongGap(m, [[1.1, 0.7 + 0.08 * up, -0.85], [1.1, 0.25, -0.85], [HX + w / 2 + 0.02, 0.25, HZ - 0.2]], 0.025);
  } else if (level >= 2) arecaPalm(n.plain, 1.1, -1.08, 1.7);
  if (level >= 5) pin(m, 0.95, 0.42, 0.15, 0.5, 0.36, 0.5, -0.4);
  const g = m.group();
  for (const c of n.group().children.slice()) g.add(c);
  return g;
}

export const NHA_SAN: CongTrinh = { tiles: 3, make: makeNhaSan, spots: nhaSanSpots, view: { half: 3.2, lookY: 1.0, px: 64 } };
