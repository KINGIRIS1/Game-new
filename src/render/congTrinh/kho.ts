// Kho silo 3×3 (Đất Việt 2350): silo thép to góc sau bên trái, sân phơi thóc trước bên phải, silo phụ góc sau bên phải
// từ cấp 5.
// Bản vẽ ở docs/bo-cuc-cong-trinh.md.

import type * as THREE from 'three';
import { above5, BRICK, lacBird } from '../buildings';
import { Lot } from '../lot';
import { C } from '../palette';
import { ToonModel } from '../toon';
import { type CongTrinh, type LotSpot, maiGon, partScale, yard } from './chung';
import { DEN_DO, KINH, bangChuyen, bon, denBao, denLed, ong } from './mayMoc';
import { AM, HONG, TIM, bienDoc, bienNgang, khoiNha, maiHien } from './phoNeon';

export const KHO_LOT = new Lot(3, [
  'VVVV66',
  'VVVV66',
  'VVVV..',
  'VVV.ss',
  '..,sss',
  '..,sss',
]);

/** Sân phơi đất nện vôi, sáng hơn sân. */
const DRY_YARD = 0xe2cb98;
/** Tâm vựa chính. */
const VX = -0.4;
const VZ = -0.4;

/** Người giữ kho đi qua lại trên dải sân giữa vựa và cót. */
export function khoSpots(): LotSpot[] {
  return [{ job: 'giuKho', x: 0.6, y: 0.06, z: -0.2, ry: 0, walk: 0.45 }];
}

export function makeKho(level: number): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  // Mái theo cấp, bỏ dải đồng hoa văn cấp 9; chim Lạc cấp 10 giữ.
  const roof = maiGon(level);
  const up = above5(level);
  // Cấp 6–8: vựa trên cột cao thêm.
  const tall = 0.12 * up;

  yard(m, 3);
  const path = KHO_LOT.zone(',');
  p.box(0.4, 0.03, path.d - 0.05, C.earth, path.x, 0.055, path.z - 0.025);

  // Đất Việt 2350: silo thép thân gân, nắp vòm, thang leo; vít tải nghiêng đổ thóc xuống sân phơi. Silo to, cao dần theo
  // cấp; từ cấp 5 thêm silo phụ góc sau bên phải, cấp 7 băng chuyền nối hai silo, cấp 9 dải đèn quanh thân.
  const vs = 1.65 * partScale(level);
  const r = 0.46 * vs;
  const h = 0.9 * vs + tall * 2;
  const top = bon(m, VX, VZ, r, h, { thang: Math.PI / 4, nap: level >= 6 ? 'non' : 'vom' });
  if (roof.trim !== null) p.cyl(r * 1.04, r * 1.04, 0.05, roof.trim, VX, top - 0.02, VZ, undefined, 16);
  if (roof.lac) lacBird(m, VX, top + r * 0.55, VZ, 0, 0.35);
  // Vít tải nghiêng từ đỉnh silo xuống phễu ở mép sân phơi.
  ong(m, [VX + r * 0.5, top - 0.05, VZ + r * 0.5], [0.32, 0.38, 0.32], 0.05, C.thep);
  p.cyl(0.1, 0.04, 0.14, C.thepToi, 0.32, 0.29, 0.32, undefined, 8);
  denBao(m, VX + r * 0.72, 0.5, VZ + r * 0.72, level >= 5 ? KINH : DEN_DO, 0.035);
  if (level >= 9) denLed(m, VX, top - h * 0.4, VZ + r + 0.01, r * 1.4);
  // Sân phơi thóc trước bên phải: thóc vàng trải đều; cấp 7 lát gạch.
  if (level >= 2) {
    const w = 1.3;
    p.box(w, 0.04, w, level >= 7 ? BRICK : DRY_YARD, 0.7, 0.06, 0.7);
    p.box(w - 0.24, 0.03, w - 0.24, C.ripe, 0.7, 0.085, 0.7);
  }
  // Kiểu Phố neon: vòng đèn neon quanh cổ silo, biển dọc trên thân (cấp 2); quầy cân hàng kính sáng có biển ngang ở
  // góc trước bên trái (cấp 3).
  m.glow.cyl(r * 1.03, r * 1.03, 0.05, HONG, VX, top - h * 0.12, VZ, undefined, 16);
  if (level >= 2) bienDoc(m, VX + r * 0.72, top - h * 0.5, VZ + r * 0.72, h * 0.5, TIM, Math.PI / 4);
  if (level >= 3) {
    const qx = -0.95;
    const qz = 0.95;
    const yq = khoiNha(m, qx, qz, 0.7, 0.55, 0.05, 0.55, 1, { kinh: AM, cot: 2 });
    bienNgang(m, qx, yq + 0.17, qz + 0.22, 0.62);
    maiHien(m, qx, 0.55, qz + 0.275, 0.66, HONG, 0.3);
  }
  // Silo phụ góc sau bên phải, cao dần ở cấp 6–8.
  if (level >= 5) {
    const cx = 0.95;
    const cz = -0.95;
    const ch = 0.6 + 0.1 * up;
    bon(m, cx, cz, 0.3, ch, { mau: C.thep, dai: 2 });
    if (level >= 7) bangChuyen(m, VX + r, VZ - 0.05, cx - 0.32, cz + 0.05, 0.42, 0.16);
  }
  return m.group();
}

export const KHO: CongTrinh = { tiles: 3, make: makeKho, spots: khoSpots, view: { half: 3.2, lookY: 1.0, px: 56 } };
