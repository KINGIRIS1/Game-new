// Bộ chi tiết kiểu Phố neon (Đất Việt 2350, docs/thiet-ke.md mục Kế hoạch: đổi sang Việt Nam tương lai): công trình dân
// sinh, buôn bán, sản xuất. Khối nhà hộp chồng lệch, cửa kính sáng, biển đèn hồng tím, mái hiên quán, máy lạnh, dây
// điện chằng chịt, bồn nước trên mái bằng. Mọi hàm vẽ vào `ToonModel` theo tọa độ móng; mặt trước là +z.

import { C } from '../palette';
import type { ToonModel } from '../toon';
import { KINH, mayLanh, ong } from './mayMoc';

/** Neon hồng, tím, vàng ấm (cửa sổ nhà ở), tường xám xanh, viền mái sẫm. */
export const HONG = 0xff4fb8;
export const TIM = 0xb06bff;
export const AM = 0xffd27a;
export const TUONG = 0x55606d;
export const TUONG_TOI = 0x3c4450;
export const VIEN = 0x22272e;
/** Sân phố lát xi măng. */
export const SAN_PHO = 0x8a8f96;
/** Kính sáng xanh (gọi lại từ bộ máy móc cho tiện nhập). */
export const KINH_NEON = KINH;

/**
 * Khối nhà hộp từ `y0` cao `h`, chia `tang` tầng: tường, mái bằng có gờ, hàng cửa sổ sáng mặt trước (+z) và mặt phải
 * (+x), dải LED dưới gờ mái. Trả độ cao mái.
 */
export function khoiNha(m: ToonModel, x: number, z: number, w: number, d: number, y0: number, h: number, tang: number, o: { mau?: number; kinh?: number; led?: number; cot?: number; phai?: boolean } = {}): number {
  const p = m.plain;
  p.box(w, h, d, o.mau ?? TUONG, x, y0 + h / 2, z);
  p.box(w + 0.08, 0.07, d + 0.08, VIEN, x, y0 + h + 0.035, z);
  const th = h / tang;
  const cot = o.cot ?? Math.max(1, Math.round(w / 0.45));
  const cotD = Math.max(1, Math.round(d / 0.45));
  for (let t = 0; t < tang; t++) {
    const y = y0 + th * (t + 0.55);
    for (let i = 0; i < cot; i++) {
      const u = -w / 2 + (w * (i + 0.5)) / cot;
      p.box(w / cot - 0.1, th * 0.44, 0.02, VIEN, x + u, y, z + d / 2 + 0.01);
      m.glow.box(w / cot - 0.14, th * 0.36, 0.02, o.kinh ?? KINH, x + u, y, z + d / 2 + 0.02);
    }
    if (o.phai !== false) {
      for (let i = 0; i < cotD; i++) {
        const v = -d / 2 + (d * (i + 0.5)) / cotD;
        p.box(0.02, th * 0.44, d / cotD - 0.1, VIEN, x + w / 2 + 0.01, y, z + v);
        m.glow.box(0.02, th * 0.36, d / cotD - 0.14, o.kinh ?? KINH, x + w / 2 + 0.02, y, z + v);
      }
    }
    if (t > 0) p.box(w + 0.03, 0.03, d + 0.03, VIEN, x, y0 + th * t, z);
  }
  if (o.led !== undefined) m.glow.box(w, 0.035, 0.035, o.led, x, y0 + h - 0.05, z + d / 2 + 0.05);
  return y0 + h + 0.07;
}

/** Biển neon dọc gắn mép tường (mặt quay +z), khung sẫm, lòng sáng `mau`. */
export function bienDoc(m: ToonModel, x: number, y: number, z: number, h: number, mau = HONG, ry = 0): void {
  m.plain.box(0.07, h, 0.3, VIEN, x, y, z, [0, ry, 0]);
  m.glow.box(0.03, h * 0.9, 0.22, mau, x + Math.cos(ry) * 0.04, y, z - Math.sin(ry) * 0.04, [0, ry, 0]);
}

/** Biển neon ngang (mặt quay +z): khung sẫm, chữ sáng hai dòng. */
export function bienNgang(m: ToonModel, x: number, y: number, z: number, w: number, mau = HONG, mau2 = KINH, ry = 0): void {
  const fx = Math.sin(ry) * 0.03;
  const fz = Math.cos(ry) * 0.03;
  m.plain.box(w, 0.3, 0.06, VIEN, x, y, z, [0, ry, 0]);
  m.glow.box(w * 0.86, 0.1, 0.02, mau, x + fx, y + 0.05, z + fz, [0, ry, 0]);
  m.glow.box(w * 0.55, 0.05, 0.02, mau2, x + fx, y - 0.08, z + fz, [0, ry, 0]);
}

/** Mái hiên quán vải dốc ra trước (+z), viền LED. */
export function maiHien(m: ToonModel, x: number, y: number, z: number, w: number, mau = TIM, sau = 0.5): void {
  m.plain.box(w, 0.04, sau, mau, x, y, z + sau / 2, [0.3, 0, 0]);
  m.glow.box(w, 0.03, 0.03, mau, x, y - sau * 0.15, z + sau * 0.95);
}

/** Cột điện thép có xà ngang, dây điện chằng từ đầu cột tới điểm (tx, ty, tz). */
export function cotDien(m: ToonModel, x: number, z: number, h: number, toi: [number, number, number][]): void {
  const p = m.plain;
  p.cyl(0.035, 0.045, h, C.thepToi, x, h / 2, z, undefined, 6);
  p.box(0.42, 0.035, 0.035, C.thepToi, x, h - 0.1, z, [0, Math.PI / 4, 0]);
  for (const [i, t] of toi.entries()) ong(m, [x + (i - 1) * 0.1, h - 0.1, z - (i - 1) * 0.1], t, 0.007, 0x1a1a1a, false);
}

/** Máy lạnh treo tường (gọi thẳng `mayLanh` của bộ máy móc). */
export { mayLanh };
