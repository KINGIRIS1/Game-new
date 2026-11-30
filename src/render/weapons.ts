// Vũ khí, đồ đeo dùng chung cho lính, tướng và công trình. Mỗi món dựng trong khung riêng của nó:
// gốc ở chỗ tay nắm (hay chỗ đeo), thân dựng dọc +y, mặt trước (lưỡi, mũi) hướng +z, trừ nỏ (báng dọc +z).

import * as THREE from 'three';
import { C } from './palette';
import type { ShapeBuilder } from './shapes';
import type { ToonModel } from './toon';

/** Các phần chất liệu để vẽ: ToonModel hay một xương của RigBuilder đều dùng được. */
export type Parts = Pick<ToonModel, 'plain' | 'band' | 'drum' | 'glow'>;

/** Sắt ánh thép xanh cho sáng hơn bóng đổ; viền và đồ trang sức bằng đồng như đồ Đông Sơn. */
export const IRON = 0x7b8a9c;
export const IRON_DARK = 0x4d5868;
/** Gờ sống sáng của lưỡi sắt. */
const IRON_LIGHT = 0x9aa9bc;
/** Da thuộc làm bao tên. */
export const LEATHER = 0x8a5a33;
/** Sừng làm cung (cung sừng): vàng ngà. */
export const HORN = 0xe6d6a8;

type Pt = [number, number];

/** Đường cong bậc hai từ `a` qua điểm kéo `c` tới `b`, `n` đoạn (không lấy điểm đầu). */
export function cong(a: Pt, c: Pt, b: Pt, n = 5): Pt[] {
  const out: Pt[] = [];
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const m = 1 - t;
    out.push([m * m * a[0] + 2 * m * t * c[0] + t * t * b[0], m * m * a[1] + 2 * m * t * c[1] + t * t * b[1]]);
  }
  return out;
}

/** Viền đối xứng hai bên trục v: `nua` là nửa bên phải (u ≥ 0) từ chân lên mũi, nửa trái soi gương lại. */
export function doiXung(nua: Pt[]): Pt[] {
  const trai = nua
    .slice()
    .reverse()
    .filter(([u]) => u > 1e-6)
    .map(([u, v]) => [-u, v] as Pt);
  return [...nua, ...trai];
}

/**
 * Lưỡi dẹt dựng từ đường viền `pts` (u ngang, v dọc theo +y), mài vát hai mặt: mặt lưỡi đúng đường viền, sống giữa bề
 * dày `day`, cạnh lưỡi nhô ra `sac` thành mép sắc bắt sáng. `yz`: mặt lưỡi nằm trong mặt y–z (u theo +z, dày theo x,
 * như kiếm, đao); không thì nằm trong mặt x–y (u theo +x, dày theo z, như mũi giáo).
 */
export function luoiDet(p: ShapeBuilder, pts: Pt[], day: number, color: number, yz: boolean, x = 0, y = 0, z = 0, sac = 0.007): void {
  const sh = new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2(u, v)));
  const lop = day * 0.42;
  const loi = Math.max(0.002, day - 2 * lop);
  const g = new THREE.ExtrudeGeometry(sh, { depth: loi, bevelEnabled: true, bevelThickness: lop, bevelSize: sac, bevelSegments: 1, curveSegments: 2 });
  g.translate(0, 0, -loi / 2);
  p.add(g, color, x, y, z, yz ? [0, -Math.PI / 2, 0] : [0, 0, 0]);
}

/** Tua lụa nhiều sợi buông quanh cán ở độ cao `y`: một nón tua và `n` sợi dải dẹt rủ xuống xòe ra. */
export function tuaLua(p: ShapeBuilder, y: number, color: number, r = 0.05, len = 0.15, n = 5): void {
  p.cone(r * 0.75, len * 0.55, color, 0, y - len * 0.25, 0, [Math.PI, 0, 0], 8);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3;
    p.box(0.016, len, 0.008, color, Math.cos(a) * r * 0.55, y - len * 0.55, Math.sin(a) * r * 0.55, [Math.sin(a) * 0.28, -a, -Math.cos(a) * 0.28]);
  }
}

/** Chuôi quấn dây: lõi trụ màu `color`, `n` vòng dây sẫm `day` nổi chéo. Chuôi từ y0 lên y1. */
function chuoi(p: ShapeBuilder, y0: number, y1: number, r: number, color: number, day: number, n = 4): void {
  p.cyl(r, r * 1.08, y1 - y0, color, 0, (y0 + y1) / 2, 0, undefined, 8);
  for (let i = 0; i < n; i++) {
    const y = y0 + ((i + 0.5) / n) * (y1 - y0);
    p.cyl(r + 0.004, r + 0.004, 0.012, day, 0, y, 0, [0.25, 0, 0], 8);
  }
}

/** Giáo dài 1,3, tay nắm cách đuôi 0,25. Bậc 0 mũi đồng có tua đỏ chiến binh; bậc 1 lưỡi sắt to hơn; bậc 2 thêm dải lụa cờ đỏ. */
export function spear(s: Parts, tier = 0, len = 1.3): void {
  const p = s.plain;
  p.cyl(0.018, 0.018, len, C.woodDark, 0, len / 2 - 0.25, 0, undefined, 6);
  const top = len - 0.25;
  const iron = tier >= 1;
  // Bậc 3: lưỡi sắt to hơn, gờ sống, họng và đai bọc đồng vàng.
  const gold = tier >= 3;
  p.cyl(0.024, 0.02, 0.07, gold ? C.gold : iron ? IRON_DARK : C.bronzeDark, 0, top + 0.02, 0, undefined, 6);
  s.band.cyl(0.026, 0.026, 0.035, gold ? C.gold : iron ? IRON : C.bronze, 0, top + 0.015, 0, undefined, 8);
  // Lưỡi giáo hình lá 3 cạnh đặc trưng Cổ Loa, dẹt và sắc nhọn.
  const blade = gold ? 0.084 : iron ? 0.072 : 0.06;
  const at = top + (gold ? 0.23 : iron ? 0.2 : 0.17);
  p.sphere(blade, iron ? IRON : C.bronze, 0, at, 0, [1, iron ? 2.7 : 2.5, 0.32], 8);
  // Gờ sống giáo nổi chạy dọc giữa lưỡi giáo
  p.box(gold ? 0.014 : 0.01, gold ? 0.33 : iron ? 0.28 : 0.24, 0.038, gold ? C.gold : iron ? IRON_DARK : C.bronzeLight, 0, at, 0);
  // Tua đỏ chiến binh ở cổ giáo
  p.cone(0.048, 0.13, C.red, 0, top - 0.04, 0, [Math.PI, 0, 0], 8);
  if (tier >= 2) {
    p.box(0.025, 0.22, 0.012, C.red, 0.02, top - 0.14, 0.02, [0.1, 0, 0.15]);
    p.box(0.02, 0.18, 0.012, C.gold, -0.02, top - 0.12, -0.02, [-0.1, 0, -0.15]);
  }
}

/** Qua (giáo móc) của giặc Ân: cán dài, lưỡi đồng ngang chĩa về trước, mũi nhọn trên đầu cán, nẹp đồng thao thiết. */
export function qua(s: Parts): void {
  const p = s.plain;
  p.cyl(0.018, 0.018, 1.25, C.woodDark, 0, 0.42, 0, undefined, 5);
  // Ống ngậm cán bằng đồng đen
  p.cyl(0.028, 0.028, 0.14, C.bronzeDark, 0, 0.92, 0, undefined, 6);
  // Lưỡi móc ngang vát cong sắc lẹm
  p.box(0.03, 0.075, 0.3, C.bronze, 0, 0.93, 0.14, [-0.1, 0, 0]);
  p.cone(0.035, 0.12, C.bronzeLight, 0, 0.9, 0.28, [Math.PI / 2 + 0.1, 0, 0], 4);
  // Mũi nhọn đâm thẳng trên đỉnh cán
  p.cone(0.035, 0.16, C.bronze, 0, 1.12, 0, undefined, 4);
  // Đuôi móc phía sau để cân bằng
  p.box(0.028, 0.05, 0.1, C.bronzeDark, 0, 0.93, -0.08);
  // Dải vải đỏ báo hiệu giặc Ân
  p.box(0.02, 0.14, 0.01, C.enemyRed, 0, 0.83, 0.03, [0.1, 0, 0]);
}

/** Rìu đồng lưỡi lớn (đại phủ) của tướng giặc: lưỡi trăng khuyết rộng, mắt thú dữ ngậm cán. */
export function bigAxe(s: Parts): void {
  const p = s.plain;
  p.cyl(0.025, 0.025, 1.25, C.woodDark, 0, 0.38, 0, undefined, 6);
  // Cổ rìu bọc đồng đen chạm hình mặt thú dữ
  p.box(0.08, 0.18, 0.14, C.bronzeDark, 0, 0.82, 0.02);
  p.sphere(0.03, C.red, 0.045, 0.84, 0.04, [1, 1, 1], 6);
  p.sphere(0.03, C.red, -0.045, 0.84, 0.04, [1, 1, 1], 6);
  // Bản lưỡi rìu lớn hình trăng khuyết xòe rộng
  p.box(0.055, 0.42, 0.28, C.bronze, 0, 0.82, 0.18);
  p.box(0.065, 0.46, 0.06, C.bronzeLight, 0, 0.82, 0.32);
  // Mũi giáo nhọn trên đỉnh cán để đâm
  p.cone(0.035, 0.18, C.bronze, 0, 1.1, 0, undefined, 4);
  // Mấu nhọn phá giáp phía sau sống rìu
  p.cone(0.03, 0.12, C.bronzeDark, 0, 0.82, -0.11, [-Math.PI / 2, 0, 0], 4);
}

/** Kiếm thẳng sắt, chuôi và đốc đồng. */
export function sword(s: Parts, len = 0.6, guard: number = C.bronze): void {
  const p = s.plain;
  p.box(0.035, len, 0.02, C.iron, 0, 0.06 + len / 2, 0);
  p.box(0.12, 0.03, 0.045, guard, 0, 0.05, 0);
  p.cyl(0.018, 0.018, 0.1, C.woodDark, 0, -0.02, 0, undefined, 5);
}

/**
 * Cây cung cầm tay trái: dựng đứng, lưng cung cong về trước (+z), dây cung phía người bắn.
 * `horn`: cung sừng ngà, đầu bịt đồng. `gold`: đầu bịt đồng vàng, chuôi quấn đai vàng.
 */
export function bow(s: Parts, horn = false, gold = false): void {
  const p = s.plain;
  const w = horn ? 0.045 : 0.032;
  const color = horn ? HORN : C.woodDark;
  p.box(w, 0.22, w, color, 0, 0, 0.02);
  for (const k of [-1, 1]) p.box(w, 0.22, w, color, 0, k * 0.2, -0.03, [-k * 0.5, 0, 0]);
  if (horn) for (const k of [-1, 1]) p.sphere(gold ? 0.038 : 0.03, gold ? C.gold : C.bronze, 0, k * 0.3, -0.08, [1, 1, 1], 6);
  // `gold` (rèn bậc 3): đầu cánh bịt đồng vàng, chuôi cung quấn đai vàng.
  if (gold) s.band.cyl(0.034, 0.034, 0.09, C.gold, 0, 0, 0.02, undefined, 8);
  p.box(0.01, 0.6, 0.01, C.cream, 0, 0, -0.085);
}

/** Mũi tên cầm tay phải: đuôi tên ở chỗ tay nắm, mũi dọc +y. */
export function arrow(s: Parts, iron = false): void {
  const p = s.plain;
  p.cyl(0.009, 0.009, 0.5, C.woodLight, 0, 0.22, 0, undefined, 4);
  p.cone(0.024, 0.08, iron ? IRON : C.bronze, 0, 0.5, 0, undefined, 4);
  for (const k of [-1, 1]) p.box(0.004, 0.08, 0.04, C.red, 0, 0.02, k * 0.012);
}

/** Bao tên đeo sau lưng: gốc ở giữa bao, miệng bao dọc +y. `arrows`: mấy mũi tên nhô khỏi miệng bao. */
export function quiver(s: Parts, color: number, arrows: { iron: boolean } | null): void {
  const p = s.plain;
  p.cyl(0.05, 0.045, 0.36, color, 0, 0, 0, undefined, 6);
  p.cyl(0.055, 0.055, 0.03, C.bronzeDark, 0, 0.17, 0, undefined, 6);
  if (!arrows) return;
  for (const dx of [-0.025, 0.02, 0.0]) {
    p.cyl(0.008, 0.008, 0.16, C.woodLight, dx, 0.24, dx * 0.6, undefined, 4);
    p.cone(0.022, 0.07, arrows.iron ? IRON : C.bronze, dx, 0.34, dx * 0.6, undefined, 4);
  }
}

/**
 * Cây nỏ: báng dọc theo +z, cánh cung ngang ở đầu báng, dây cung kéo về sau, lẫy hình vuốt rùa ở dưới báng.
 * `thanh`: Nỏ Thần Linh Quang Kim Quy (cánh cung kép bằng vàng ròng, đầu nỏ chạm Kim Quy, mặt trống đồng trên cổ nỏ,
 * dây cung kéo căng chữ V, lẫy vuốt Rùa Vàng phát sáng và dàn 5 mũi tên thần đồng lửa Liên Châu xếp hình quạt);
 * không thì nỏ gỗ thường. Gốc ở giữa báng.
 */
export function crossbowParts(m: Pick<Parts, 'plain' | 'band' | 'glow'> & Partial<Pick<Parts, 'drum'>>, thanh: boolean, s = 1): void {
  const p = m.plain;
  if (!thanh) {
    p.box(0.07 * s, 0.07 * s, 0.72 * s, C.woodDark, 0, 0, 0.05 * s);
    for (const side of [-1, 1]) p.box(0.42 * s, 0.05 * s, 0.05 * s, C.wood, side * 0.2 * s, 0, 0.36 * s, [0, side * 0.35, 0]);
    p.box(0.012 * s, 0.012 * s, 0.82 * s, C.cream, 0, 0.02 * s, 0.24 * s, [0, Math.PI / 2, 0]);
    p.box(0.03 * s, 0.1 * s, 0.05 * s, C.bronzeDark, 0, -0.07 * s, -0.08 * s);
    p.box(0.018 * s, 0.018 * s, 0.4 * s, C.arrow, 0, 0.05 * s, 0.3 * s);
    return;
  }

  // 1. Thân nỏ thần đồng đen & báng tì vai chạm vàng + bệ rãnh tên Liên Châu mở rộng
  p.box(0.1 * s, 0.088 * s, 0.88 * s, C.bronzeDark, 0, -0.01 * s, 0.08 * s);
  p.box(0.16 * s, 0.038 * s, 0.72 * s, C.goldDark, 0, 0.038 * s, 0.15 * s);
  // Rãnh linh quang phát sáng dọc giữa mặt bệ nỏ
  m.glow.box(0.028 * s, 0.014 * s, 0.66 * s, C.ember, 0, 0.056 * s, 0.16 * s);
  // Báng tì vai phía sau bọc vàng và đai đồng chạm khắc
  p.box(0.118 * s, 0.135 * s, 0.13 * s, C.gold, 0, -0.025 * s, -0.34 * s);
  m.band.box(0.122 * s, 0.098 * s, 0.2 * s, C.bronze, 0, -0.005 * s, -0.11 * s);

  // 2. Đầu nỏ chạm Đầu Rùa Vàng (Kim Quy) mắt lửa + Mặt trống đồng Đông Sơn trên cổ nỏ
  m.band.cyl(0.094 * s, 0.086 * s, 0.15 * s, C.bronze, 0, 0.005 * s, 0.45 * s, [Math.PI / 2, 0, 0], 12);
  if (m.drum) {
    m.drum.cyl(0.092 * s, 0.092 * s, 0.028 * s, C.gold, 0, 0.064 * s, 0.43 * s, undefined, 16);
  }
  p.sphere(0.078 * s, C.gold, 0, 0.0 * s, 0.56 * s, [1.2, 0.88, 1.28], 10);
  p.cone(0.056 * s, 0.13 * s, C.gold, 0, -0.005 * s, 0.66 * s, [Math.PI / 2 + 0.15, 0, 0], 6);
  for (const side of [-1, 1]) {
    m.glow.sphere(0.026 * s, C.fire, side * 0.062 * s, 0.022 * s, 0.58 * s, [0.85, 1, 1], 6);
  }

  // 3. Cánh cung kép 2 tầng (cánh chính vàng ròng uốn cong cánh chim Lạc + cánh phụ trợ lực bằng đồng)
  for (const side of [-1, 1]) {
    // Cánh cung chính đoạn trong (bản rộng, đúc vàng ròng)
    p.box(0.34 * s, 0.072 * s, 0.078 * s, C.gold, side * 0.19 * s, 0.012 * s, 0.42 * s, [0, side * 0.28, 0]);
    // Khớp đồng chạm hoa văn nối giữa cánh cung
    m.band.box(0.072 * s, 0.088 * s, 0.092 * s, C.bronze, side * 0.34 * s, 0.012 * s, 0.36 * s, [0, side * 0.38, 0]);
    // Cánh cung chính đoạn ngoài uốn cong (recurve)
    p.box(0.28 * s, 0.056 * s, 0.062 * s, C.gold, side * 0.46 * s, 0.024 * s, 0.28 * s, [0, side * 0.56, side * 0.1]);
    // Đầu mấu cánh cung hình sừng Kim Quy phát sáng hướng về trước
    m.glow.cone(0.034 * s, 0.13 * s, C.fire, side * 0.56 * s, 0.042 * s, 0.22 * s, [Math.PI / 2 - 0.25, 0, -side * 0.35], 5);
    // Cánh cung phụ trợ lực tầng dưới
    p.box(0.38 * s, 0.045 * s, 0.052 * s, C.bronzeLight, side * 0.21 * s, -0.048 * s, 0.4 * s, [0, side * 0.35, -side * 0.08]);

    // Dây cung thần kéo căng chuẩn hình chữ V từ đầu cánh cung (side*0.54, 0.22) về ổ lẫy vuốt Rùa Vàng (0, -0.14)
    m.glow.box(0.018 * s, 0.018 * s, 0.65 * s, C.ember, side * 0.27 * s, 0.052 * s, 0.04 * s, [0, side * 0.983, 0]);
  }

  // 4. Hộp máy lẫy nỏ Cổ Loa & Vuốt Rùa Vàng tự sáng rực rỡ
  p.box(0.074 * s, 0.095 * s, 0.15 * s, C.goldDark, 0, -0.055 * s, -0.06 * s);
  // Vọng sơn (thước ngắm vàng đính ngọc lửa) phía trên ổ lẫy
  p.box(0.055 * s, 0.068 * s, 0.038 * s, C.gold, 0, 0.082 * s, -0.15 * s);
  m.glow.sphere(0.025 * s, C.fire, 0, 0.11 * s, -0.15 * s, [1, 1, 1], 6);
  // Ba móng Vuốt Rùa Vàng cong sắc dưới bụng nỏ
  for (const [dx, len, col] of [
    [0, 0.2, C.fire],
    [-0.048, 0.165, C.ember],
    [0.048, 0.165, C.ember],
  ] as const) {
    m.glow.cone(0.03 * s, len * s, col, dx * s, -0.125 * s, -0.05 * s, [Math.PI + 0.45, 0, 0], 6);
  }

  // 5. Dàn 5 mũi tên thần đồng lửa (Liên Châu vạn tiễn) xếp hình quạt chuẩn đồng trục trên bệ nỏ
  for (const i of [-2, -1, 0, 1, 2] as const) {
    const yaw = i * 0.09;
    const xStart = i * 0.016 * s;
    const zStart = -0.1 * s;
    const y0 = (i === 0 ? 0.082 : 0.072) * s;
    const len = (i === 0 ? 0.66 : 0.6) * s;
    const dMid = len * 0.5;
    const dTip = len + 0.055 * s;
    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    // Thân tên vàng ánh lửa
    m.glow.box(
      (i === 0 ? 0.025 : 0.019) * s,
      (i === 0 ? 0.025 : 0.019) * s,
      len,
      C.ember,
      xStart + sinY * dMid,
      y0,
      zStart + cosY * dMid,
      [0, yaw, 0],
    );
    // Lông vũ đỏ ở đuôi tên
    p.box(0.036 * s, 0.028 * s, 0.07 * s, C.red, xStart + sinY * 0.05 * s, y0 + 0.008 * s, zStart + cosY * 0.05 * s, [0, yaw, 0]);
    // Mũi tên đồng 3 cạnh Cổ Loa bốc lửa đỏ cam (dùng [Math.PI / 2, 0, -yaw] để mũi nhọn xoay đúng hướng quạt)
    m.glow.cone(
      (i === 0 ? 0.048 : 0.036) * s,
      (i === 0 ? 0.15 : 0.12) * s,
      i === 0 ? C.fire : i % 2 ? C.ember : C.fire,
      xStart + sinY * dTip,
      y0,
      zStart + cosY * dTip,
      [Math.PI / 2, 0, -yaw],
      4,
    );
  }
}

/**
 * Nỏ liên châu của Cao Lỗ: nỏ lớn báng dọc +z, trên thân có hộp tên gỗ đai đồng (một lần lên dây bắn liền nhiều mũi),
 * cần lên dây nối đuôi hộp xuống báng, cánh cung gỗ bọc sừng đầu bịt đồng, dây cung kéo chữ V vào miệng hộp.
 * Gốc ở chỗ tay phải nắm, ngay sau hộp tên: hộp nằm hẳn phía trước tay nên nâng nỏ ngang vai ngắm không chạm mặt.
 */
export function repeatingCrossbow(m: Parts, s = 1): void {
  const p = m.plain;
  // Báng gỗ dài tới mũi nỏ, đuôi tì vai to bản bịt đồng.
  p.box(0.075 * s, 0.08 * s, 0.9 * s, C.woodDark, 0, 0, 0.08 * s);
  p.box(0.095 * s, 0.13 * s, 0.17 * s, C.wood, 0, -0.025 * s, -0.3 * s);
  p.box(0.1 * s, 0.135 * s, 0.025 * s, C.bronze, 0, -0.025 * s, -0.39 * s);
  // Lẫy đồng dưới báng, ngay trước tay nắm.
  p.box(0.035 * s, 0.11 * s, 0.06 * s, C.bronzeDark, 0, -0.085 * s, 0.05 * s);
  // Hộp tên gỗ ba đai đồng, nắp đồng, đuôi tên lông đỏ nhô khỏi khe nắp, hai mũi tên đồng ló ở miệng hộp.
  const mz = 0.24;
  const mh = 0.17;
  const my = 0.04 + mh / 2;
  p.box(0.12 * s, mh * s, 0.36 * s, C.wood, 0, my * s, mz * s);
  for (const dz of [-0.14, 0, 0.14]) p.box(0.132 * s, (mh + 0.012) * s, 0.03 * s, C.bronze, 0, my * s, (mz + dz) * s);
  m.band.box(0.134 * s, 0.022 * s, 0.37 * s, C.bronze, 0, (0.05 + mh) * s, mz * s);
  for (const dx of [-0.03, 0, 0.03]) p.box(0.014 * s, 0.075 * s, 0.07 * s, C.red, dx * s, (0.09 + mh) * s, (mz - 0.11) * s, [-0.3, 0, 0]);
  for (const dx of [-0.028, 0.028]) p.cone(0.022 * s, 0.08 * s, C.bronzeLight, dx * s, 0.08 * s, (mz + 0.22) * s, [Math.PI / 2, 0, 0], 4);
  // Cần lên dây: thanh gỗ chéo từ đuôi hộp xuống đuôi báng, chốt đồng hai đầu.
  p.box(0.03 * s, 0.03 * s, 0.4 * s, C.woodLight, 0, 0.12 * s, -0.11 * s, [-0.52, 0, 0]);
  p.sphere(0.03 * s, C.bronze, 0, 0.2 * s, 0.06 * s, [1, 1, 1], 6);
  p.sphere(0.028 * s, C.bronze, 0, 0.03 * s, -0.27 * s, [1, 1, 1], 6);
  // Cánh cung: đoạn trong gỗ, đoạn ngoài sừng cong ngược, đầu bịt đồng; giữa cánh quấn đai đồng hoa văn.
  // Dây cung từ đầu cánh kéo chữ V vào miệng hộp tên.
  const nz = 0.46;
  m.band.cyl(0.055 * s, 0.055 * s, 0.11 * s, C.bronze, 0, 0, nz * s, [Math.PI / 2, 0, 0], 8);
  for (const side of [-1, 1]) {
    let x = side * 0.02;
    let z = nz;
    for (const [len, a, color, w] of [
      [0.27, 0.3, C.wood, 0.056],
      [0.21, 0.58, HORN, 0.046],
    ] as const) {
      const dx = side * Math.cos(a) * len;
      const dz = -Math.sin(a) * len;
      p.box(len * s, w * s, w * s, color, (x + dx / 2) * s, 0, (z + dz / 2) * s, [0, side * a, 0]);
      x += dx;
      z += dz;
    }
    p.sphere(0.03 * s, C.bronze, x * s, 0, z * s, [1, 1, 1], 6);
    const qz = 0.1;
    const len = Math.hypot(x, z - qz);
    p.box(0.012 * s, 0.012 * s, len * s, C.cream, (x / 2) * s, 0.02 * s, ((z + qz) / 2) * s, [0, Math.atan2(x, z - qz), 0]);
  }
}

/** Màu sừng trâu làm tù và: ngà ấm, đầu ngậm sẫm. */
const HORN_TRUMPET = 0xd8bf86;
const HORN_TIP = 0x3a2a1a;

/**
 * Tù và sừng trâu: ống sừng thon cong, hai đai đồng, miệng loe bịt đồng. Gốc ở chỗ tay nắm, gần đầu ngậm (ở -z);
 * ống chạy về +z rồi cong dần lên +y tới miệng loe.
 */
export function hornTrumpet(m: Parts, s = 1): void {
  const p = m.plain;
  const n = 6;
  const at = (t: number) => new THREE.Vector3(0, 0.16 * t * t * s, (-0.06 + 0.34 * t) * s);
  const radius = (t: number) => (0.012 + 0.042 * t * t) * s;
  const up = new THREE.Vector3(0, 1, 0);
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  for (let i = 0; i < n; i++) {
    const a = at(i / n);
    const b = at((i + 1) / n);
    const dir = b.clone().sub(a);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    e.setFromQuaternion(q.setFromUnitVectors(up, dir.clone().normalize()));
    p.cyl(radius((i + 1) / n), radius(i / n), dir.length() * 1.04, i === 0 ? HORN_TIP : HORN_TRUMPET, mid.x, mid.y, mid.z, [e.x, e.y, e.z], 8);
  }
  // Đai đồng và miệng loe bịt đồng.
  for (const t of [0.35, 0.7, 1]) {
    const c = at(t);
    const d = at(Math.min(1, t + 0.01)).sub(at(t - 0.01)).normalize();
    e.setFromQuaternion(q.setFromUnitVectors(up, d));
    const r = radius(t) + 0.006 * s;
    p.cyl(r, r, (t === 1 ? 0.035 : 0.022) * s, t === 1 ? C.bronzeLight : C.bronze, c.x, c.y, c.z, [e.x, e.y, e.z], 8);
  }
  p.sphere(0.016 * s, C.bronze, 0, 0, -0.065 * s, [1, 1, 1], 6);
}

/**
 * Đao dài (đại đao cán dài) của tướng giặc: cán gỗ sơn đen đai vàng, đốc nhọn đồng, khâu vàng nối lưỡi, tua đỏ,
 * lưỡi sắt to bản hình trăng khuyết, sống lưỡi viền vàng có gai móc. Tay nắm cách đuôi cán 0,3; lưỡi hướng +z.
 */
export function longDao(s: Parts): void {
  const p = s.plain;
  p.cyl(0.022, 0.024, 1.36, C.ink, 0, 0.38, 0, undefined, 6);
  for (const y of [-0.05, 0.4, 0.85]) p.cyl(0.028, 0.028, 0.03, C.gold, 0, y, 0, undefined, 6);
  p.cone(0.03, 0.12, C.bronze, 0, -0.36, 0, [Math.PI, 0, 0], 5);
  p.cone(0.075, 0.16, C.red, 0, 1.0, -0.01, [Math.PI, 0, 0], 7);
  p.sphere(0.05, C.gold, 0, 1.08, 0.015, [1, 1.2, 1.3], 7);
  // Lưỡi đao hình trăng khuyết: phần dưới to bản, lưỡi phình cong ra trước, phần trên ngả về sau thành mũi nhọn.
  p.box(0.026, 0.32, 0.2, IRON, 0, 1.26, 0.1);
  p.sphere(0.1, IRON, 0, 1.3, 0.19, [0.12, 1.75, 0.55], 8);
  p.box(0.024, 0.22, 0.16, IRON, 0, 1.5, 0.06, [-0.5, 0, 0]);
  p.cone(0.06, 0.15, IRON, 0, 1.65, -0.03, [-0.75, 0, 0], 4);
  // Sống lưỡi viền vàng, gai móc sau sống.
  p.box(0.034, 0.34, 0.026, C.gold, 0, 1.26, -0.005);
  p.box(0.03, 0.2, 0.024, C.gold, 0, 1.49, -0.02, [-0.5, 0, 0]);
  p.cone(0.028, 0.11, C.gold, 0, 1.22, -0.06, [-Math.PI / 2 + 0.4, 0, 0], 4);
}

/** Khiên tròn mặt trống đồng Đông Sơn, mặt hướng +z; `iron`: viền sắt. */
export function drumShield(s: Parts, iron: boolean, r = 0.165, gold = false): void {
  // Mặt trống đồng Đông Sơn
  s.drum.cyl(r, r, 0.035, 0xffffff, 0, 0, 0, [Math.PI / 2, 0, 0], 16);
  // Núm khiên / mặt trời nổi giữa tâm khiên
  s.plain.sphere(0.045, gold ? C.gold : iron ? IRON : C.bronzeLight, 0, 0, 0.02, [1, 1, 0.65], 8);
  // Viền ngoài của khiên đồng / sắt đúc đinh tán
  s.plain.cyl(r + 0.014, r + 0.014, 0.028, iron ? IRON_DARK : C.bronzeDark, 0, 0, -0.002, [Math.PI / 2, 0, 0], 16);
  if (iron) {
    // `gold` (rèn bậc 3): viền bọc đồng vàng, hai tua đỏ.
    s.plain.add(new THREE.TorusGeometry(r + 0.006, 0.022, 6, 20), gold ? C.gold : IRON, 0, 0, 0.006);
    // Tua cờ đỏ kẹp viền khiên chiến binh tinh nhuệ
    s.plain.box(0.035, 0.08, 0.012, C.red, 0, -(r + 0.02), 0.005, [0, 0, 0.2]);
    if (gold) s.plain.box(0.035, 0.08, 0.012, C.red, 0, r + 0.02, 0.005, [0, 0, -0.2]);
  }
}

/**
 * Kích sắt của lính Hán: cán dài 1,4 sơn đen, tay nắm cách đuôi 0,25, mũi giáo sắt trên đỉnh, lưỡi ngang hình trăng
 * khuyết chĩa sang +x (bên phải lính) hơi cong lên, tua lông đen dưới họng.
 */
export function kich(s: Parts): void {
  const p = s.plain;
  const len = 1.4;
  p.cyl(0.018, 0.018, len, C.ink, 0, len / 2 - 0.25, 0, undefined, 6);
  const top = len - 0.25;
  p.cyl(0.026, 0.022, 0.1, IRON_DARK, 0, top + 0.02, 0, undefined, 6);
  // Mũi giáo sắt hình lá, gờ sống sẫm.
  p.sphere(0.06, IRON, 0, top + 0.2, 0, [1, 2.6, 0.32], 8);
  p.box(0.01, 0.24, 0.036, IRON_DARK, 0, top + 0.2, 0);
  // Lưỡi ngang (qua) chĩa sang phải, mũi hơi cong lên; đuôi lưỡi ngắn bên trái giữ thăng bằng.
  p.box(0.2, 0.05, 0.018, IRON, 0.11, top + 0.05, 0, [0, 0, 0.18]);
  p.cone(0.03, 0.1, IRON, 0.24, top + 0.09, 0, [0, 0, -Math.PI / 2 + 0.35], 4);
  p.box(0.06, 0.035, 0.02, IRON_DARK, -0.045, top + 0.04, 0);
  // Tua lông đen dưới họng kích.
  p.cone(0.045, 0.13, C.ink, 0, top - 0.07, 0, [Math.PI, 0, 0], 7);
}

/**
 * Đao vòng (hoàn thủ đao) của giáp sĩ Hán: lưỡi sắt thẳng một bên dài 0,64, lưỡi sắc hướng +z, sống sẫm, mũi vát,
 * chuôi quấn vải đen, đốc là vòng sắt. Gốc ở chỗ tay nắm.
 */
export function daoVong(s: Parts): void {
  const p = s.plain;
  const len = 0.64;
  p.box(0.018, len, 0.055, IRON, 0, 0.07 + len / 2, 0.006);
  p.box(0.022, len, 0.014, IRON_DARK, 0, 0.07 + len / 2, -0.022);
  // Mũi vát chéo từ lưỡi lên sống.
  p.box(0.018, 0.06, 0.05, IRON, 0, 0.07 + len + 0.012, -0.004, [0.75, 0, 0]);
  p.box(0.05, 0.03, 0.09, IRON_DARK, 0, 0.055, 0);
  p.cyl(0.02, 0.02, 0.13, C.ink, 0, -0.02, 0, undefined, 6);
  // Vòng đốc nằm trong mặt phẳng lưỡi.
  p.add(new THREE.TorusGeometry(0.042, 0.011, 6, 12), IRON_DARK, 0, -0.12, 0, [0, Math.PI / 2, 0]);
}

/** Tre tầm vông phơi khô: vàng nâu, mắt tre sẫm, đầu vót nhọn hơ lửa sẫm màu, mặt vót trắng ngà. */
const TAM_VONG = 0xc2a25a;
const TAM_VONG_NODE = 0x87692f;
const TAM_VONG_CUT = 0xe6d49a;

/**
 * Giáo tre của nghĩa binh: cây tầm vông dài 1,35, tay nắm cách đuôi 0,3, ba mắt tre, đầu vót nhọn xiên một bên
 * (mặt vót trắng ngà, mũi hơ lửa sẫm), buộc túm lạt dưới mũi.
 */
export function giaoTre(s: Parts): void {
  const p = s.plain;
  const len = 1.35;
  const top = len - 0.3;
  p.cyl(0.022, 0.025, top + 0.3, TAM_VONG, 0, (top - 0.3) / 2, 0, undefined, 6);
  for (const y of [-0.12, 0.3, 0.68]) p.cyl(0.028, 0.028, 0.025, TAM_VONG_NODE, 0, y, 0, undefined, 6);
  // Mũi vót xiên: phần vát trắng ngà, chóp hơ lửa sẫm.
  p.cone(0.023, 0.26, TAM_VONG_CUT, 0, top + 0.13, 0, undefined, 5);
  p.box(0.004, 0.2, 0.03, TAM_VONG_NODE, 0, top + 0.1, 0.012, [0.08, 0, 0]);
  p.cone(0.008, 0.07, C.woodDark, 0, top + 0.235, 0, undefined, 4);
  p.cyl(0.03, 0.03, 0.05, C.thatchDark, 0, top - 0.03, 0, undefined, 6);
}

/**
 * Gươm đồng Đông Sơn của Trưng Trắc: lưỡi đồng hình lá dài 0,46, chân lưỡi loe, eo thắt rồi phình nhẹ tới mũi, gờ sống
 * sáng, hai rãnh máu; chắn tay vàng hình trăng khuyết hai sừng vểnh về phía lưỡi; chuôi quấn dây đỏ; đốc là mặt trống
 * đồng nhỏ, tua đỏ buông ở đốc. Lưỡi trong mặt y–z, sắc hướng ±z; gốc ở chỗ tay nắm.
 */
export function guomDong(s: Parts): void {
  const p = s.plain;
  const v0 = 0.085;
  const L = 0.46;
  luoiDet(p, doiXung([[0.04, v0], [0.046, v0 + 0.04], ...cong([0.046, v0 + 0.04], [0.026, v0 + 0.12], [0.03, v0 + 0.2], 3), ...cong([0.03, v0 + 0.2], [0.04, v0 + 0.34], [0, v0 + L], 5)]), 0.018, C.bronze, true);
  luoiDet(p, doiXung([[0.008, v0], [0.007, v0 + L * 0.8], [0, v0 + L * 0.92]]), 0.024, C.bronzeLight, true, 0, 0, 0, 0.002);
  for (const sd of [-1, 1]) p.box(0.021, L * 0.5, 0.005, C.bronzeDark, 0, v0 + L * 0.42, sd * 0.017);
  // Chắn tay trăng khuyết vàng, hai sừng vểnh lên.
  luoiDet(p, [[-0.075, 0.105], ...cong([-0.075, 0.105], [-0.05, 0.055], [0, 0.058], 3), ...cong([0, 0.058], [0.05, 0.055], [0.075, 0.105], 3), [0.06, 0.1], ...cong([0.06, 0.1], [0, 0.07], [-0.06, 0.1], 3)], 0.034, C.gold, true);
  s.band.box(0.03, 0.03, 0.06, C.gold, 0, 0.085, 0);
  chuoi(p, -0.07, 0.06, 0.02, C.red, C.woodDark);
  s.drum.cyl(0.042, 0.042, 0.014, 0xffffff, 0, -0.085, 0, undefined, 12);
  p.cyl(0.046, 0.04, 0.016, C.gold, 0, -0.095, 0, undefined, 12);
  tuaLua(p, -0.105, C.red, 0.03, 0.12, 4);
}

/**
 * Giáo Dạ Trạch của Triệu Quang Phục: cán tre sẫm có đốt dài `len`, tay nắm cách đuôi 0,25, quấn lau sậy chỗ tay
 * nắm, đuôi bịt đồng; họng đồng hai đai, mũi sắt hình lá dài có gờ sống sáng; tua xanh đầm nhiều sợi ở cổ giáo.
 */
export function giaoDaTrach(s: Parts, len = 1.25): void {
  const p = s.plain;
  const grip = 0.25;
  const top = len - grip;
  p.cyl(0.018, 0.02, len, C.woodDark, 0, len / 2 - grip, 0, undefined, 7);
  for (let y = -grip + 0.32; y < top - 0.12; y += 0.3) p.cyl(0.023, 0.023, 0.018, C.lauSayDark, 0, y, 0, undefined, 7);
  chuoi(p, -0.07, 0.09, 0.022, C.lauSay, C.lauSayDark, 4);
  p.cone(0.022, 0.06, C.bronzeDark, 0, -grip - 0.025, 0, [Math.PI, 0, 0], 6);
  p.cyl(0.024, 0.02, 0.09, C.bronzeDark, 0, top + 0.035, 0, undefined, 7);
  for (const y of [top + 0.005, top + 0.065]) s.band.cyl(0.027, 0.027, 0.02, C.bronze, 0, y, 0, undefined, 8);
  const b0 = top + 0.075;
  luoiDet(p, doiXung([[0.018, b0], ...cong([0.018, b0], [0.06, b0 + 0.06], [0.045, b0 + 0.15], 4), ...cong([0.045, b0 + 0.15], [0.03, b0 + 0.24], [0, b0 + 0.3], 4)]), 0.022, IRON, false);
  luoiDet(p, doiXung([[0.008, b0], [0.007, b0 + 0.24], [0, b0 + 0.28]]), 0.03, IRON_LIGHT, false, 0, 0, 0, 0.002);
  tuaLua(p, top - 0.01, C.tqp, 0.045, 0.15, 6);
}

/**
 * Giáo dài Bạch Đằng của Ngô Quyền: cán gỗ lim dài `len`, đai bạc, đuôi cán bịt sắt nhọn; khâu sắt viền xanh sóng,
 * tua đỏ nhiều sợi; lưỡi sắt dài hình lá có hai ngạnh móc ở chân lưỡi (như cọc Bạch Đằng), sống lưỡi bạc.
 * Tay nắm cách đuôi cán `grip` (giáo dài cầm gần giữa).
 */
export function giaoBachDang(s: Parts, len = 1.7, grip = 0.5): void {
  const p = s.plain;
  const top = len - grip;
  p.cyl(0.019, 0.021, len, C.goLim, 0, len / 2 - grip, 0, undefined, 7);
  for (let y = -grip + 0.25; y < top - 0.15; y += 0.38) p.cyl(0.024, 0.024, 0.02, C.songBac, 0, y, 0, undefined, 7);
  chuoi(p, -0.08, 0.08, 0.022, C.goLimDark, C.bachDang, 3);
  p.cone(0.022, 0.1, IRON, 0, -grip - 0.045, 0, [Math.PI, 0, 0], 6);
  p.cyl(0.025, 0.022, 0.09, IRON_DARK, 0, top + 0.035, 0, undefined, 7);
  s.band.cyl(0.029, 0.029, 0.03, C.bachDang, 0, top + 0.02, 0, undefined, 8);
  tuaLua(p, top - 0.02, C.red, 0.048, 0.16, 6);
  const b0 = top + 0.075;
  // Lưỡi lá dài, hai ngạnh móc chĩa xuống ở chân lưỡi.
  luoiDet(
    p,
    doiXung([[0.016, b0], [0.07, b0 - 0.035], [0.05, b0 + 0.02], ...cong([0.05, b0 + 0.02], [0.05, b0 + 0.15], [0.034, b0 + 0.24], 4), ...cong([0.034, b0 + 0.24], [0.022, b0 + 0.31], [0, b0 + 0.36], 3)]),
    0.022,
    IRON,
    false,
  );
  luoiDet(p, doiXung([[0.008, b0], [0.007, b0 + 0.3], [0, b0 + 0.34]]), 0.03, C.songBac, false, 0, 0, 0, 0.002);
}

/**
 * Kiếm Như Nguyệt của Lý Thường Kiệt: lưỡi thép thẳng hai lưỡi dài 0,44, gờ sống sáng, mũi nhọn; chắn tay đồng vàng hai
 * đầu cuộn vân mây; chuôi quấn dây đỏ, núm vàng hình hoa sen, tua đỏ. Lưỡi trong mặt y–z, gốc ở chỗ tay nắm.
 */
export function kiemNhuNguyet(s: Parts): void {
  const p = s.plain;
  const v0 = 0.09;
  const L = 0.44;
  luoiDet(p, doiXung([[0.028, v0], [0.023, v0 + L - 0.075], [0, v0 + L]]), 0.016, IRON, true);
  luoiDet(p, doiXung([[0.007, v0], [0.006, v0 + L - 0.08], [0, v0 + L - 0.02]]), 0.022, C.songBac, true, 0, 0, 0, 0.002);
  // Chắn tay vân mây: thanh cong, hai đầu cuộn tròn.
  luoiDet(p, [...cong([-0.07, 0.075], [0, 0.04], [0.07, 0.075], 6), ...cong([0.07, 0.095], [0, 0.07], [-0.07, 0.095], 6)], 0.036, C.gold, true);
  for (const sd of [-1, 1]) p.add(new THREE.TorusGeometry(0.018, 0.008, 5, 10), C.gold, 0, 0.098, sd * 0.078, [0, Math.PI / 2, 0]);
  s.band.box(0.032, 0.03, 0.055, C.gold, 0, 0.09, 0);
  chuoi(p, -0.07, 0.06, 0.019, C.nhuNguyet, C.nhuNguyetDark);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    p.sphere(0.016, C.gold, Math.cos(a) * 0.016, -0.09, Math.sin(a) * 0.016, [1, 1.3, 1], 5);
  }
  p.sphere(0.018, C.gold, 0, -0.1, 0, [1, 1, 1], 6);
  tuaLua(p, -0.11, C.nhuNguyet, 0.028, 0.12, 4);
}

/**
 * Đại đao Vạn An của Mai Thúc Loan: cán gỗ sơn đen dài `len`, ba đai vàng, đuôi cán bịt sắt; khâu vàng hình miệng
 * rồng ngậm lưỡi, tua đỏ nhiều sợi; lưỡi sắt to bản cong như trăng non, bụng lưỡi phình ra trước, mũi vểnh ngược về
 * sau, sống lưỡi viền vàng có một gai móc. Tay nắm cách đuôi cán 0,3; lưỡi trong mặt y–z, sắc hướng +z.
 */
export function daoVanAn(s: Parts, len = 1.25): void {
  const p = s.plain;
  const top = len - 0.3;
  p.cyl(0.022, 0.025, len, C.hacDe, 0, len / 2 - 0.3, 0, undefined, 7);
  for (const y of [-0.1, 0.3, 0.68]) if (y < top - 0.1) p.cyl(0.029, 0.029, 0.026, C.gold, 0, y, 0, undefined, 7);
  p.cone(0.026, 0.11, IRON, 0, -0.35, 0, [Math.PI, 0, 0], 6);
  tuaLua(p, top - 0.02, C.red, 0.05, 0.16, 6);
  // Khâu miệng rồng: bầu vàng, hàm trên vươn ra trước ngậm chân lưỡi, hai mắt đỏ.
  s.band.cyl(0.036, 0.04, 0.07, C.gold, 0, top + 0.025, 0, undefined, 8);
  p.sphere(0.042, C.gold, 0, top + 0.08, 0.012, [0.9, 0.8, 1.3], 8);
  for (const sd of [-1, 1]) p.sphere(0.011, C.red, sd * 0.034, top + 0.09, 0.03, [1, 1, 1], 5);
  const b = top + 0.07;
  const edge: Pt[] = [[0.03, b], ...cong([0.03, b], [0.14, b + 0.12], [0.12, b + 0.3], 6), ...cong([0.12, b + 0.3], [0.1, b + 0.45], [-0.02, b + 0.56], 6)];
  const back: Pt[] = [[-0.035, b + 0.44], ...cong([-0.035, b + 0.44], [-0.02, b + 0.36], [-0.03, b + 0.3], 3), [-0.075, b + 0.27], [-0.03, b + 0.24], [-0.03, b]];
  luoiDet(p, [...edge, ...back], 0.022, IRON, true, 0, 0, 0, 0.009);
  // Sống lưỡi vàng dọc lưng, gờ sáng chạy theo bụng lưỡi.
  luoiDet(p, [[-0.032, b + 0.02], [-0.014, b + 0.02], [-0.014, b + 0.42], [-0.032, b + 0.44]], 0.03, C.gold, true, 0, 0, 0, 0.002);
  luoiDet(p, [...cong([0.06, b + 0.08], [0.11, b + 0.2], [0.095, b + 0.33], 5), ...cong([0.075, b + 0.32], [0.085, b + 0.2], [0.045, b + 0.1], 5)], 0.026, IRON_LIGHT, true, 0, 0, 0, 0.002);
}

/**
 * Gươm Núi Nưa của Bà Triệu: lưỡi sắt thẳng dài 0,52, mũi vát, gờ sống sáng; chắn tay vàng hai cánh vểnh như cánh
 * chim, giữa khảm ngọc xanh; chuôi quấn dây xanh ngọc, đốc vàng hình búp, tua đỏ. Lưỡi trong mặt y–z.
 */
export function guomNuiNua(s: Parts): void {
  const p = s.plain;
  const v0 = 0.09;
  const L = 0.52;
  luoiDet(p, doiXung([[0.03, v0], [0.028, v0 + L * 0.82], ...cong([0.028, v0 + L * 0.82], [0.024, v0 + L * 0.94], [0, v0 + L], 3)]), 0.017, IRON, true);
  luoiDet(p, doiXung([[0.007, v0], [0.006, v0 + L * 0.85], [0, v0 + L * 0.95]]), 0.023, IRON_LIGHT, true, 0, 0, 0, 0.002);
  // Chắn tay cánh chim.
  for (const sd of [-1, 1]) {
    const w: Pt[] = [[0, 0.06], ...cong([0, 0.06], [0.06, 0.05], [0.1, 0.13], 4), [0.075, 0.115], ...cong([0.075, 0.115], [0.05, 0.085], [0, 0.098], 3)];
    luoiDet(p, w.map(([u, v]) => [u * sd, v] as Pt), 0.03, C.gold, true);
  }
  s.band.box(0.034, 0.05, 0.05, C.gold, 0, 0.08, 0);
  p.sphere(0.016, C.baTrieu, 0.018, 0.08, 0, [0.6, 1, 1], 6);
  p.sphere(0.016, C.baTrieu, -0.018, 0.08, 0, [0.6, 1, 1], 6);
  chuoi(p, -0.075, 0.06, 0.019, C.baTrieu, C.baTrieuDark);
  p.sphere(0.032, C.gold, 0, -0.095, 0, [1, 1.25, 1], 8);
  p.cone(0.016, 0.04, C.gold, 0, -0.135, 0, [Math.PI, 0, 0], 6);
  tuaLua(p, -0.12, C.red, 0.028, 0.12, 4);
}

/** Cỡ cờ Lạc: cán dài `len`, tay nắm cách đuôi `grip`; lá cờ dài `w`, cao `h`. */
const CO_LAC = { len: 1.5, grip: 0.25, w: 0.66, h: 0.42 } as const;

/** Sóng của lá cờ Lạc ở chỗ t (0 mép cán, 1 đuôi cờ): lệch ngang x và rủ xuống y. Biên độ tăng dần ra đuôi. */
function songCo(t: number): [number, number] {
  return [Math.sin(t * 6.8) * 0.034 * Math.min(1, t * 1.6 + 0.1), -t * t * 0.07];
}

/** Uốn hình (đã ở đúng chỗ trong khung cờ, z ≤ 0 bay ra sau) theo sóng của lá cờ rồi thêm vào `p`. */
function theoSong(p: ShapeBuilder, g: THREE.BufferGeometry, color: number): void {
  const pos = g.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const [dx, dy] = songCo(-pos.getZ(i) / CO_LAC.w);
    pos.setXYZ(i, pos.getX(i) + dx, pos.getY(i) + dy, pos.getZ(i));
  }
  g.computeVertexNormals();
  p.add(g, color, 0, 0, 0);
}

/** Hộp vải mỏng `day` × `h` × `w` chia `n` khúc theo chiều dài, mép trước ở z0, giữa ở độ cao y, uốn theo sóng. */
function vaiBay(p: ShapeBuilder, w: number, h: number, day: number, color: number, y: number, z0: number, n = 14): void {
  const g = new THREE.BoxGeometry(day, h, w, 1, 2, n);
  g.translate(0, y, z0 - w / 2);
  theoSong(p, g, color);
}

/** Chim Lạc dang cánh nhìn ngang, mỏ dài chĩa về trước (+u), mào, đuôi xòe: đường viền (u, v), dài chừng 0,34. */
const CHIM_LAC: Pt[] = [
  [0.17, 0.045],
  [0.05, 0.03],
  [0.035, 0.065],
  [0.05, 0.11],
  [0.012, 0.085],
  [-0.01, 0.045],
  [-0.04, 0.05],
  [-0.03, 0.14],
  [-0.075, 0.16],
  [-0.075, 0.07],
  [-0.1, 0.04],
  [-0.17, 0.075],
  [-0.14, 0.01],
  [-0.18, -0.035],
  [-0.1, -0.025],
  [-0.06, -0.05],
  [-0.045, -0.015],
  [0.02, -0.02],
  [0.05, 0.012],
];

/**
 * Cờ hiệu đỏ của Trưng Nhị: cán tre dài 1,5 (gốc ở chỗ tay nắm, cách đuôi 0,25) bịt đồng, quấn dây chỗ nắm; chóp
 * mũi giáo đồng hình lá, tua vàng nhiều sợi. Lá cờ đỏ 0,66 × 0,42 bay về −z, lượn sóng và rủ dần ra đuôi, viền trên
 * dưới dải vàng hoa văn, dải vàng dọc cán buộc ba nút dây; giữa cờ thêu chim Lạc vàng (hai mặt) trong vòng mặt trời
 * hai vành, đuôi cờ xẻ nheo hai tua. Hoa văn thêu uốn theo sóng của lá cờ.
 */
export function coLac(s: Parts): void {
  const p = s.plain;
  const { len, grip, w, h } = CO_LAC;
  const top = len - grip;
  p.cyl(0.019, 0.022, len, C.woodDark, 0, len / 2 - grip, 0, undefined, 7);
  for (const y of [0.25, 0.6]) p.cyl(0.024, 0.024, 0.016, C.thatchDark, 0, y, 0, undefined, 7);
  chuoi(p, -0.07, 0.09, 0.022, C.woodDark, C.gold, 3);
  p.cyl(0.026, 0.02, 0.05, C.bronzeDark, 0, -grip + 0.02, 0, undefined, 7);
  p.cyl(0.026, 0.022, 0.06, C.bronze, 0, top + 0.02, 0, undefined, 7);
  luoiDet(p, doiXung([[0.014, top + 0.05], ...cong([0.014, top + 0.05], [0.05, top + 0.09], [0.03, top + 0.16], 3), [0, top + 0.22]]), 0.018, C.bronze, false);
  tuaLua(p, top - 0.005, C.gold, 0.036, 0.12, 5);
  const cy = top - 0.1 - h / 2;
  const z0 = -0.02;
  vaiBay(p, w, h, 0.014, C.red, cy, z0);
  for (const sy of [-1, 1]) vaiBay(s.band, w, 0.045, 0.02, C.gold, cy + sy * (h / 2 - 0.022), z0);
  vaiBay(s.band, 0.035, h, 0.02, C.gold, cy, z0, 2);
  for (const dy of [-0.13, 0, 0.13]) p.add(new THREE.TorusGeometry(0.026, 0.008, 5, 10), C.gold, 0, cy + dy, -0.005, [0, Math.PI / 2, 0]);
  // Đuôi nheo hai tua xẻ: tiếp lá cờ, uốn cùng sóng.
  const ze = z0 - w + 0.005;
  for (const k of [-1, 1]) {
    const sh = new THREE.Shape([[0, k * 0.02], [0, k * (h / 2)], [-0.15, k * (h / 2 - 0.04) - 0.03], [-0.1, k * 0.1 - 0.02]].map(([u, v]) => new THREE.Vector2(u, v)));
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false });
    g.translate(0, 0, -0.006);
    g.rotateY(-Math.PI / 2);
    g.translate(0, cy, ze);
    theoSong(p, g, C.red);
  }
  // Mặt trời hai vành và chim Lạc vàng giữa cờ, hai mặt.
  const zc = z0 - w * 0.46;
  for (const sx of [-1, 1]) {
    const x = sx * 0.012;
    for (const [r, t] of [[0.13, 0.008], [0.158, 0.006]] as const) {
      const g = new THREE.TorusGeometry(r, t, 4, 28);
      g.scale(1, 1, 0.4);
      g.rotateY(Math.PI / 2);
      g.translate(x, cy, zc);
      theoSong(p, g, C.gold);
    }
    const sh = new THREE.Shape(CHIM_LAC.map(([u, v]) => new THREE.Vector2(u * 0.85, v * 0.85 - 0.03)));
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: false });
    g.translate(0, 0, -0.003);
    g.rotateY(-Math.PI / 2);
    g.translate(x, cy, zc);
    theoSong(p, g, C.gold);
  }
}

/**
 * Đại đao của Mã Viện: cán dài 1,55 sơn đỏ sẫm, đai đồng đỏ, đuôi cán mũi sắt; khâu đồng hình đầu thú ngậm lưỡi, tua
 * đen buông dưới khâu; lưỡi sắt to bản hình trăng khuyết, mũi ngả về sau, sống lưỡi đồng đỏ có hai răng cưa.
 * Tay nắm cách đuôi cán 0,32; lưỡi sắc hướng +z.
 */
export function daiDao(s: Parts): void {
  const p = s.plain;
  const len = 1.55;
  const top = len - 0.32;
  p.cyl(0.022, 0.025, len, C.hanRedDark, 0, len / 2 - 0.32, 0, undefined, 6);
  for (const y of [-0.12, 0.36, 0.82]) p.cyl(0.029, 0.029, 0.03, C.copper, 0, y, 0, undefined, 6);
  p.cone(0.028, 0.14, IRON, 0, -0.39, 0, [Math.PI, 0, 0], 5);
  p.sphere(0.055, C.copper, 0, top + 0.02, 0.01, [1, 1.1, 1.35], 7);
  p.box(0.04, 0.05, 0.09, C.copperDark, 0, top + 0.07, 0.055);
  p.cone(0.065, 0.17, C.hanBlack, 0, top - 0.1, -0.01, [Math.PI, 0, 0], 7);
  // Lưỡi: phần dưới to bản phình cong ra trước, phần trên ngả về sau thành mũi nhọn.
  p.box(0.026, 0.36, 0.19, IRON, 0, top + 0.27, 0.1);
  p.sphere(0.11, IRON, 0, top + 0.31, 0.19, [0.12, 1.8, 0.55], 8);
  p.box(0.024, 0.22, 0.16, IRON, 0, top + 0.52, 0.05, [-0.5, 0, 0]);
  p.cone(0.06, 0.16, IRON, 0, top + 0.67, -0.04, [-0.75, 0, 0], 4);
  // Sống lưỡi đồng đỏ, hai răng cưa sắt sau sống.
  p.box(0.034, 0.38, 0.026, C.copperDark, 0, top + 0.27, -0.005);
  for (const y of [0.2, 0.34]) p.cone(0.024, 0.09, IRON_DARK, 0, top + y, -0.05, [-Math.PI / 2 + 0.35, 0, 0], 4);
}

/**
 * Cờ nữ tướng: cán dài `len`, tay nắm cách đuôi `grip`; lá cờ buộc vào cán ở `top` (tính từ chỗ tay nắm), cao `h`,
 * chia ba khúc mỗi khúc dài `w` để gắn vào ba xương nối nhau cho cờ bay lượn sóng.
 */
export const CO_NU = { len: 1.85, grip: 0.22, top: 1.53, h: 0.42, w: 0.26 } as const;

/** Cán cờ nữ tướng: tre sẫm, đốc bịt đồng, chóp đồng hình mũi giáo, tua màu `tassel` dưới chóp. Gốc ở chỗ tay nắm. */
export function coNuCan(s: Parts, tassel: number): void {
  const p = s.plain;
  const { len, grip } = CO_NU;
  const top = len - grip;
  p.cyl(0.018, 0.021, len, C.woodDark, 0, len / 2 - grip, 0, undefined, 6);
  p.cyl(0.025, 0.025, 0.035, C.bronzeDark, 0, -grip + 0.017, 0, undefined, 6);
  p.cyl(0.026, 0.026, 0.035, C.bronze, 0, top, 0, undefined, 6);
  p.cone(0.033, 0.13, C.bronze, 0, top + 0.08, 0, undefined, 5);
  p.cone(0.036, 0.09, tassel, 0, top - 0.045, 0, [Math.PI, 0, 0], 6);
}

/**
 * Một khúc lá cờ nữ tướng (`i` 0, 1, 2 từ cán ra), màu `color`, viền trên dưới dải hoa văn `trim`: khúc sát cán có
 * dải viền dọc cán, khúc giữa có mặt trời trống đồng vàng (hai mặt cờ), khúc ngoài xẻ đuôi nheo. Gốc ở mép trên sát
 * cán (hay sát khúc trước), lá cờ rủ xuống −y, bay về −z.
 */
export function coNuLa(s: Parts, i: number, color: number, trim: number): void {
  const p = s.plain;
  const { h, w } = CO_NU;
  const z = -w / 2;
  p.box(0.016, h, w + 0.012, color, 0, -h / 2, z);
  s.band.box(0.022, 0.05, w + 0.012, trim, 0, -0.025, z);
  s.band.box(0.022, 0.05, w + 0.012, trim, 0, -h + 0.025, z);
  if (i === 0) p.box(0.024, h, 0.03, trim, 0, -h / 2, -0.016);
  if (i === 1) {
    s.drum.cyl(0.1, 0.1, 0.026, C.gold, 0, -h / 2, z, [0, 0, Math.PI / 2], 16);
    p.cyl(0.112, 0.112, 0.022, C.bronzeDark, 0, -h / 2, z, [0, 0, Math.PI / 2], 16);
  }
  if (i === 2) {
    // Đuôi nheo: hai tua chếch lên, chếch xuống, xẻ giữa.
    for (const k of [-1, 1]) p.box(0.016, 0.14, 0.16, color, 0, -h / 2 + k * (h / 2 - 0.075), -w - 0.06, [k * 0.3, 0, 0]);
  }
}

/** Kiếm ngắn sắt của Lê Chân: lưỡi thẳng dài 0,42 có gờ sống, mũi nhọn, chắn tay đồng, chuôi quấn dây đỏ, đốc đồng; lưỡi dọc +y. */
export function doanKiem(s: Parts): void {
  const p = s.plain;
  const len = 0.42;
  p.box(0.018, len * 0.85, 0.06, IRON, 0, 0.07 + len * 0.425, 0);
  p.sphere(0.03, IRON, 0, 0.07 + len * 0.86, 0, [0.6, 2.4, 1], 6);
  p.box(0.022, len * 0.9, 0.012, IRON_DARK, 0, 0.07 + len * 0.45, 0);
  p.box(0.13, 0.03, 0.055, C.bronze, 0, 0.06, 0);
  p.cyl(0.018, 0.02, 0.1, C.red, 0, 0, 0, undefined, 6);
  p.sphere(0.03, C.bronze, 0, -0.06, 0, [1, 1, 1], 6);
}

/** Chỗ buộc lá cờ lệnh trên cán, tính từ chỗ tay nắm. */
export const CO_LENH_TOP = 0.84;

/**
 * Cán cờ lệnh của Mã Viện: gỗ sơn đen dài 1,0 (tay nắm cách đuôi 0,12), chóp mũi giáo vàng, tua đỏ dưới chóp.
 * Lá cờ vẽ riêng (`coLenhLa`, gốc ở `CO_LENH_TOP`) để gắn vào xương riêng cho bay phần phật.
 */
export function coLenhCan(s: Parts): void {
  const p = s.plain;
  p.cyl(0.015, 0.017, 1.0, C.hanBlack, 0, 0.38, 0, undefined, 6);
  p.cone(0.028, 0.11, C.gold, 0, 0.935, 0, undefined, 5);
  p.cone(0.034, 0.08, C.hanRed, 0, 0.855, 0, [Math.PI, 0, 0], 6);
}

/** Lá cờ lệnh đen viền đỏ son, giữa thêu vòng đỏ, tua đỏ cuối cờ; buộc vào cán ở gốc, bay về −z, dài 0,38, cao 0,28. */
export function coLenhLa(s: Parts): void {
  const p = s.plain;
  const w = 0.38;
  const h = 0.28;
  p.box(0.014, h, w, C.hanBlack, 0, -h / 2 - 0.01, -w / 2);
  p.box(0.022, 0.032, w, C.hanRed, 0, -0.016, -w / 2);
  p.box(0.022, 0.032, w, C.hanRed, 0, -h + 0.006, -w / 2);
  p.box(0.022, h, 0.032, C.hanRed, 0, -h / 2 - 0.01, -w + 0.016);
  for (const sx of [-1, 1]) p.cyl(0.06, 0.06, 0.006, C.hanRed, sx * 0.009, -h / 2 - 0.01, -w / 2, [0, 0, Math.PI / 2], 10);
  for (const y of [-0.05, -h + 0.03]) p.cone(0.022, 0.08, C.hanRed, 0, y, -w - 0.03, [-Math.PI / 2, 0, 0], 5);
}

// ---------- Đồ của sáu tướng truyền thuyết ----------

/**
 * Búa thần của Thạch Sanh: cán gỗ dài, đuôi cán bịt gỗ sẫm, đai vàng dưới đầu búa; đầu búa sắt to bản, lưỡi sáng hướng
 * +z, sống búa sẫm phía sau. Gốc ở chỗ tay nắm, đầu búa hướng +y.
 */
export function buaThachSanh(s: Parts): void {
  const p = s.plain;
  p.cyl(0.024, 0.029, 0.68, C.wood, 0, 0.2, 0, undefined, 7);
  p.cyl(0.032, 0.032, 0.045, C.woodDark, 0, -0.13, 0, undefined, 7);
  s.band.cyl(0.034, 0.034, 0.04, C.gold, 0, 0.43, 0, undefined, 8);
  p.box(0.075, 0.12, 0.15, IRON, 0, 0.52, 0.06);
  p.box(0.08, 0.16, 0.03, C.songBac, 0, 0.52, 0.145);
  p.box(0.07, 0.08, 0.08, IRON_DARK, 0, 0.52, -0.055);
}

/**
 * Đàn thần của Thạch Sanh: đàn nguyệt thùng tròn gỗ sẫm, mặt đàn gỗ sáng, cần dài có phím, đầu cần cong, ba dây.
 * Tâm thùng đàn ở gốc, cần hướng +y, mặt đàn quay +z.
 */
export function danThan(s: Parts): void {
  const p = s.plain;
  p.cyl(0.15, 0.15, 0.05, C.woodDark, 0, 0, 0, [Math.PI / 2, 0, 0], 16);
  s.band.cyl(0.13, 0.13, 0.052, C.wood, 0, 0, 0.002, [Math.PI / 2, 0, 0], 16);
  p.cyl(0.025, 0.025, 0.012, C.gold, 0, 0, 0.03, [Math.PI / 2, 0, 0], 10);
  p.box(0.045, 0.42, 0.03, C.woodDark, 0, 0.34, 0);
  for (let i = 0; i < 5; i++) p.box(0.052, 0.008, 0.036, C.gold, 0, 0.18 + i * 0.06, 0.004);
  p.box(0.05, 0.1, 0.035, C.wood, 0, 0.58, -0.02, [0.45, 0, 0]);
  for (const x of [-0.012, 0, 0.012]) p.box(0.003, 0.56, 0.003, C.cream, x, 0.2, 0.022);
  p.cone(0.02, 0.12, C.red, 0.06, -0.14, 0.02, [Math.PI + 0.3, 0, 0.3], 6);
}

/** Cung tên vàng của Thạch Sanh đeo sau lưng: cung vàng cong một cánh, dây đỏ, ba mũi tên vàng bó lại. Tâm ở giữa cung. */
export function cungVang(s: Parts): void {
  const p = s.plain;
  const R = 0.5;
  const a = Math.PI * 0.72;
  const cx = 0.03 + R * Math.cos(a / 2);
  p.add(new THREE.TorusGeometry(R, 0.02, 6, 20, a), C.gold, cx, 0, 0, [0, 0, Math.PI - a / 2]);
  for (const sd of [-1, 1]) p.sphere(0.026, C.goldDark, 0.03, sd * R * Math.sin(a / 2), 0, [1, 1, 1], 6);
  s.band.cyl(0.026, 0.026, 0.08, C.gold, cx - R, 0, 0, undefined, 8);
  p.box(0.004, 2 * R * Math.sin(a / 2), 0.004, C.red, 0.03, 0, 0);
  for (const dx of [-0.02, 0, 0.02]) {
    p.cyl(0.006, 0.006, 0.6, C.gold, 0.1 + dx, 0.05, 0.02, [0, 0, 0.12], 5);
    p.cone(0.014, 0.05, C.goldDark, 0.1 + dx - 0.04, 0.37, 0.02, [0, 0, 0.12], 4);
  }
}

/**
 * Cành xoan đào Cô Tấm cầm: cành gầy nâu ba nhánh, lá xanh thon, chùm hoa tím hồng nhỏ; một quả thị vàng buộc dây ở
 * gốc. Gốc ở chỗ tay nắm, ngọn hướng +y.
 */
export function canhXoanDao(s: Parts): void {
  const p = s.plain;
  p.cyl(0.012, 0.016, 0.5, C.wood, 0, 0.18, 0, undefined, 6);
  const nhanh: [number, number, number][] = [
    [0.36, -0.5, 0.18],
    [0.42, 0.55, 0.16],
  ];
  for (const [y, a, l] of nhanh) p.cyl(0.007, 0.009, l, C.wood, Math.sin(a) * l * 0.5, y + 0.05, 0, [0, 0, -a], 5);
  const hoa: [number, number, number][] = [
    [0, 0.45, 0],
    [-0.09, 0.47, 0.02],
    [0.1, 0.5, -0.01],
    [0.04, 0.38, 0.03],
  ];
  for (const [x, y, z] of hoa) {
    p.sphere(0.03, C.xoanDao, x, y, z, [1, 0.8, 1], 6);
    p.sphere(0.012, C.gold, x, y + 0.012, z + 0.02, [1, 1, 1], 4);
  }
  for (const [x, y] of [
    [-0.05, 0.3],
    [0.06, 0.26],
    [0.02, 0.4],
  ] as const)
    p.sphere(0.024, C.bamboo, x, y, 0, [0.45, 1.4, 0.2], 5);
}

/** Quả thị chín vàng (bảo vật Cô Tấm): quả tròn hơi dẹt, núm xanh, cuống; `canh`: treo dưới cành thị ngắn có lá. Đáy ở y = 0. */
export function quaThi(s: Parts, r = 0.11, canh = false): void {
  const p = s.plain;
  p.sphere(r, C.vangAnh, 0, r * 0.85, 0, [1, 0.85, 1], 12);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    p.sphere(r * 0.28, C.bamboo, Math.cos(a) * r * 0.25, r * 1.6, Math.sin(a) * r * 0.25, [1, 0.35, 1], 5);
  }
  p.cyl(r * 0.07, r * 0.07, r * 0.35, C.woodDark, 0, r * 1.8, 0, undefined, 5);
  if (!canh) return;
  const y = r * 1.95;
  p.cyl(0.01, 0.014, r * 2.2, C.wood, 0, y + r * 1.1, 0, [0, 0, 0.15], 5);
  for (const [dx, dy] of [
    [-0.05, 0.55],
    [0.05, 0.85],
    [-0.03, 1.15],
  ] as const)
    p.sphere(0.024, C.bamboo, dx, y + r * dy * 1.6, 0, [0.5, 1.5, 0.22], 5);
}

/** Chim vàng anh đậu (vai Cô Tấm, bảo vật): mình vàng, cánh đen, mỏ hồng, mắt đen. Chân ở gốc, đầu hướng +z. */
export function chimVangAnh(s: Parts, k = 1): void {
  const p = s.plain;
  p.sphere(0.05 * k, C.vangAnh, 0, 0.05 * k, 0, [0.9, 0.85, 1.3], 8);
  p.sphere(0.034 * k, C.vangAnh, 0, 0.1 * k, 0.05 * k, [1, 1, 1], 8);
  p.cone(0.012 * k, 0.04 * k, 0xe88a8a, 0, 0.1 * k, 0.095 * k, [Math.PI / 2, 0, 0], 4);
  for (const sd of [-1, 1]) {
    p.sphere(0.008 * k, C.ink, sd * 0.022 * k, 0.11 * k, 0.075 * k, [1, 1, 1], 4);
    p.box(0.01 * k, 0.035 * k, 0.07 * k, C.ink, sd * 0.042 * k, 0.06 * k, -0.01 * k, [0.25, 0, 0]);
  }
  p.box(0.03 * k, 0.012 * k, 0.07 * k, C.ink, 0, 0.04 * k, -0.08 * k, [0.4, 0, 0]);
}

/**
 * Gậy thần của Chử Đồng Tử: cán gỗ mấu dài, đầu gậy cong như móc, quả bầu nậm vàng nâu buộc dây đỏ, hai dải lụa xanh.
 * Gốc ở chỗ tay nắm, đầu gậy hướng +y.
 */
export function gayChuDongTu(s: Parts): void {
  const p = s.plain;
  p.cyl(0.024, 0.03, 1.3, C.wood, 0, 0.4, 0, undefined, 7);
  for (const y of [-0.15, 0.15, 0.55, 0.85]) p.sphere(0.034, C.woodDark, 0, y, 0, [1, 0.7, 1], 6);
  p.cyl(0.022, 0.024, 0.16, C.wood, 0.05, 1.1, 0, [0, 0, -0.8], 6);
  p.sphere(0.026, C.woodDark, 0.11, 1.14, 0, [1, 1, 1], 6);
  // Bầu nậm treo ở móc.
  p.sphere(0.05, C.nonLa, 0.12, 1.0, 0, [1, 1.05, 1], 9);
  p.sphere(0.034, C.nonLa, 0.12, 1.08, 0, [1, 1, 1], 8);
  p.cyl(0.012, 0.012, 0.03, C.red, 0.12, 1.115, 0, undefined, 6);
  for (const sd of [-1, 1]) p.box(0.006, 0.26, 0.04, C.luaXanh, sd * 0.03, 0.85, 0.03, [0.15 * sd, 0, 0.18 * sd]);
}

/** Ngọc Nhất Dạ (bảo vật Chử Đồng Tử): viên ngọc xanh ngọc trên đài sen vàng, đài đặt trên cuống sen cao. Đáy ở y = 0. */
export function ngocNhatDa(s: Parts): void {
  const p = s.plain;
  p.cyl(0.07, 0.09, 0.03, C.goldDark, 0, 0.015, 0, undefined, 12);
  p.cyl(0.018, 0.024, 0.2, C.gold, 0, 0.13, 0, undefined, 8);
  const y = 0.22;
  p.cyl(0.11, 0.06, 0.05, C.gold, 0, y + 0.025, 0, undefined, 12);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    p.sphere(0.045, C.gold, Math.cos(a) * 0.09, y + 0.07, Math.sin(a) * 0.09, [0.6, 0.5, 1], 5);
  }
  s.band.sphere(0.085, C.luaXanh, 0, y + 0.15, 0, [1, 1, 1], 12);
  p.sphere(0.03, 0xffffff, 0.03, y + 0.19, 0.06, [1, 1, 1], 6);
}

/**
 * Quạt tiên của Liễu Hạnh: quạt xòe nửa vòng, mặt quạt đỏ thắm viền vàng, nan tre, đinh vàng, tua đỏ. Gốc ở đinh quạt
 * (chỗ tay nắm), quạt xòe về +y, mặt quạt quay +z.
 */
export function quatTien(s: Parts): void {
  const p = s.plain;
  const R = 0.34;
  const mo = Math.PI * 0.9;
  // Hình quạt tiện từ trụ: góc θ quanh trục trụ, xoay trụ nằm ngang thì θ = π hướng +y.
  p.add(new THREE.CylinderGeometry(R, R, 0.012, 18, 1, false, Math.PI - mo / 2, mo), C.thuongThien, 0, 0.04, 0, [Math.PI / 2, 0, 0]);
  s.band.add(new THREE.CylinderGeometry(R + 0.006, R + 0.006, 0.014, 18, 1, true, Math.PI - mo / 2, mo), C.gold, 0, 0.04, 0, [Math.PI / 2, 0, 0]);
  p.add(new THREE.CylinderGeometry(R * 0.42, R * 0.42, 0.016, 12, 1, false, Math.PI - mo / 2, mo), C.thuongThienDark, 0, 0.04, 0.002, [Math.PI / 2, 0, 0]);
  for (let i = 0; i <= 6; i++) {
    const a = -mo / 2 + (i / 6) * mo;
    p.box(0.008, R * 0.95, 0.006, C.bamboo, Math.sin(a) * R * 0.47, 0.04 + Math.cos(a) * R * 0.47, 0.01, [0, 0, -a]);
  }
  p.sphere(0.022, C.gold, 0, 0.04, 0.012, [1, 1, 1], 6);
  p.cone(0.02, 0.12, C.red, 0, -0.04, 0, [Math.PI, 0, 0], 6);
}

/** Chén ngọc (bảo vật Liễu Hạnh: chén ngọc thiên đình bà lỡ tay làm vỡ): chén ngọc xanh chân cao trên đế vàng, một vết rạn vàng. Đáy y = 0. */
export function chenNgoc(s: Parts): void {
  const p = s.plain;
  p.cyl(0.06, 0.075, 0.03, C.gold, 0, 0.015, 0, undefined, 12);
  p.cyl(0.02, 0.03, 0.2, C.gold, 0, 0.13, 0, undefined, 10);
  p.sphere(0.035, C.gold, 0, 0.13, 0, [1, 0.6, 1], 8);
  s.band.cyl(0.12, 0.05, 0.12, C.ngocLong, 0, 0.29, 0, undefined, 16);
  // Lòng chén ngọc sẫm, miệng chén viền vàng.
  p.cyl(0.108, 0.108, 0.006, 0x2a8a80, 0, 0.335, 0, undefined, 16);
  p.add(new THREE.TorusGeometry(0.118, 0.008, 5, 20), C.gold, 0, 0.35, 0, [Math.PI / 2, 0, 0]);
  p.box(0.006, 0.1, 0.004, C.gold, 0.08, 0.29, 0.075, [0, 0.8, 0.4]);
}

/** Lông chim tiên Âu Cơ cầm: lông vũ trắng dài thuôn, sống lông vàng, ngọn hơi cong. Gốc ở chỗ tay nắm, ngọn hướng +y. */
export function longChimTien(s: Parts): void {
  const p = s.plain;
  p.cyl(0.008, 0.012, 0.62, C.gold, 0, 0.24, 0, undefined, 5);
  for (let i = 0; i < 6; i++) {
    const y = 0.12 + i * 0.075;
    const w = 0.07 * Math.sin(Math.PI * (0.15 + (i / 6) * 0.8));
    p.sphere(0.03, C.longChim, 0, y, 0, [w / 0.03, 1.7, 0.18], 8);
  }
  p.sphere(0.018, C.goldDark, 0, -0.07, 0, [1, 1, 1], 6);
}

/** Bọc trăm trứng (bảo vật Âu Cơ): túi vải hồng phấn thuôn cao thắt nút vàng, trứng trắng ló miệng bọc. Đáy y = 0. */
export function bocTramTrung(s: Parts): void {
  const p = s.plain;
  s.band.sphere(0.14, 0xf2b8c0, 0, 0.17, 0, [1, 1.25, 1], 14);
  p.cyl(0.07, 0.1, 0.08, 0xf2b8c0, 0, 0.36, 0, undefined, 12);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    p.sphere(0.035, C.longChim, Math.cos(a) * 0.045, 0.42, Math.sin(a) * 0.045, [0.85, 1.1, 0.85], 7);
  }
  p.sphere(0.04, C.longChim, 0, 0.45, 0, [0.85, 1.1, 0.85], 7);
  p.add(new THREE.TorusGeometry(0.075, 0.016, 5, 14), C.gold, 0, 0.33, 0, [Math.PI / 2, 0, 0]);
}

/** Ngọc Long Cung (bảo vật Lạc Long Quân): ngọc trắng sáng trên ngọn vòng rồng vàng uốn xoắn lên từ đế. Đáy y = 0. */
export function ngocLongCung(s: Parts): void {
  const p = s.plain;
  p.cyl(0.09, 0.11, 0.03, C.goldDark, 0, 0.015, 0, undefined, 12);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 3;
    p.sphere(0.028 - i * 0.0009, C.gold, Math.cos(a) * 0.08, 0.04 + i * 0.017, Math.sin(a) * 0.08, [1, 1, 1], 6);
  }
  p.sphere(0.04, C.gold, 0.08, 0.04, 0, [1.3, 0.9, 0.9], 8);
  s.band.sphere(0.085, C.ngocLong, 0, 0.42, 0, [1, 1, 1], 14);
  p.sphere(0.032, 0xffffff, 0.03, 0.46, 0.06, [1, 1, 1], 6);
}
