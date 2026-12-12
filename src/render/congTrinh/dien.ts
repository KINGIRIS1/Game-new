// Điện 10×10: Tháp chỉ huy (`thapChiHuy.ts`, Đất Việt 2350: chân bê tông, thân tháp neon, mái vườn, hai cánh) lùi về
// sau; sân chầu rộng phía trước có Vua Hùng ngồi ngai vàng trên bệ, các tướng đứng chầu hai bên lối giữa
// (world.ts dựng tướng ở `courtSlot`), cờ, trống, voi đá, lầu trống, cổng tứ trụ. Bản vẽ ở docs/bo-cuc-cong-trinh.md.

import * as THREE from 'three';
import { DEN_DO, KINH, bon, denBao, mayLanh, ongGap, pin } from './mayMoc';
import type { NuTuongId, TuongId, TuongTtId } from '../../game/defs';
import { banner, bird, birdSpread, boatRoof, drum, drumTower, type Roof, roofFor } from '../buildings';
import type { NgaiAi } from '../../game/kinhDo';
import { bakeVuaHung, bakeVuaHungTuong, VUA_SEAT } from '../heroes';
import { Lot, type Zone } from '../lot';
import { C } from '../palette';
import { ToonModel } from '../toon';
import { thapChiHuy } from './thapChiHuy';
import { type CongTrinh, type LotSpot, postFence, rod, yard } from './chung';

export const DIEN_LOT = new Lot(10, [
  '...7............7...',
  '.....HHHHHHHHHH.....',
  '...ccHHHHHHHHHHCC...',
  '...ccHHHHHHHHHHCC...',
  '...ccHHHHHHHHHHCC...',
  '...ccHHHHHHHHHHCC...',
  '...ccNNNNNNNNNNCC...',
  '.....NNNNTTNNNN.....',
  '.2.....dTTTTd.....2.',
  '.vv..............vv.',
  '.vv.....VVVV.....vv.',
  '...t.t..VVVV..t.t.u.',
  '........VVVV........',
  '.u.t.t..m,,...t.t.u.',
  '.........,,.........',
  '.D.t.t...,,...t.t.D.',
  '...u.....,,.........',
  '.LL..t...,,...t..LL.',
  '.LL.e...l,,l.....LL.',
  '.......GGGGGG.......',
]);

/**
 * Khối nhà chính (chữ `7`, `H`, `c`, `C`, `N`, `T`, `d` trong bản vẽ) vẽ trong khung riêng rồi phóng `KHOI_K` lần,
 * tâm dời tới z = `KHOI_Z`.
 */
const KHOI_K = 1.5;
const KHOI_Z = -1.1;
/** Cổng phóng chừng này lần cho cân với sân rộng. */
const CONG_K = 1.3;

/** Cột cờ hai bên sân (khối `2`) cao chừng này; dây cờ ngày Tết buộc gần đỉnh (world.ts). */
export const bannerHeight = (level: number) => (level >= 6 ? 3.2 : 2.9);

/**
 * Chỗ đứng chầu (ô `t` của bản vẽ, đọc từ trên xuống, trái sang): mỗi bên lối giữa hai cột, cột trong cách lối giữa
 * 2,25 ô, cột ngoài 3,25 ô; các hàng cách nhau 1 ô từ ngang ngai ra phía cổng; cột trong bốn hàng, cột ngoài ba hàng
 * (hàng thứ tư vướng lầu trống). Tất cả 14 chỗ:
 *
 *   hàng ngang ngai:  0 ngoài trái   1 trong trái   2 trong phải   3 ngoài phải
 *   hàng hai:         4              5              6              7
 *   hàng ba:          8              9             10             11
 *   hàng gần cổng:                  12             13
 *
 * Gần ngai là chỗ trên. Lạc tướng (trái) và Gióng (phải) đứng hai bên ngai; hàng sau Sơn Tinh (trái), An Dương Vương
 * (phải); Cao Lỗ sau An Dương Vương. Hai Bà Trưng đứng cột ngoài hàng hai (Trưng Trắc 4, Trưng Nhị 7), ngang Sơn Tinh
 * và An Dương Vương: chỗ 0 và 3 sát đôi voi đá góc sau sân (cấp 5) nên người đứng đó lẫn vào voi. Bốn nữ tướng đứng
 * hàng sau Hai Bà: Lê Chân sau Trưng Trắc (8), Thánh Thiên sau Trưng Nhị (11), Bát Nàn sau Sơn Tinh (9), Phùng Thị
 * Chính sau Cao Lỗ (13). Tướng dã ngoại: Bà Triệu chỗ 3, ngoài cùng hàng ngai cạnh voi đá (người cưỡi voi trắng). Chỗ 12
 * sát cổng bị mái cổng che, chỗ 0 bị Sơn Tinh trên mỏm đá che, nên sân nới thêm hai chỗ ngoài cùng hàng ba (ô `u` của
 * bản vẽ), thêm một chỗ cột ngoài giữa hàng ba và hàng gần cổng bên trái, một chỗ ngoài cùng hàng ngai bên phải cạnh Bà
 * Triệu (chỗ cột ngoài gần cổng bên phải nằm ngay sau lầu trống đồng nên bị che). Ô `u` đọc từ trên xuống, trái sang
 * như ô `t`, nên số chỗ: 14 hàng ngai phải (Lý Thường Kiệt), 15 hàng ba trái (Mai Thúc Loan), 16 hàng ba phải (Triệu
 * Quang Phục), 17 giữa hàng ba và hàng gần cổng bên trái (Ngô Quyền). Tướng đứng trong sân không cưỡi thú.
 */
/** Tướng truyền thuyết đứng ở Đền Rồng Tiên, không đứng ở sân Điện. */
export type TuongSan = Exclude<TuongId, TuongTtId> | NuTuongId;
const COURT_SLOT: Record<TuongSan, number> = {
  lacTuong: 1,
  giong: 2,
  sonTinh: 5,
  anDuong: 6,
  caoLo: 10,
  trungTrac: 4,
  trungNhi: 7,
  leChan: 8,
  thanhThien: 11,
  batNan: 9,
  phungThiChinh: 13,
  baTrieu: 3,
  trieuQuangPhuc: 16,
  maiThucLoan: 15,
  ngoQuyen: 17,
  lyThuongKiet: 14,
};

/** Chỗ tướng `t` đứng chầu (tọa độ móng Điện) và hướng mặt: quay vào lối giữa, chếch ra phía cổng cho dễ thấy mặt. */
export function courtSlot(t: TuongSan): { x: number; z: number; ry: number } {
  const n = COURT_SLOT[t];
  const t14 = DIEN_LOT.cells('t');
  const c = n < t14.length ? t14[n] : DIEN_LOT.cells('u')[n - t14.length];
  return { x: c.x, z: c.z, ry: c.x < 0 ? 0.85 : -0.85 };
}

/** Lạc hầu (trái) và lính gác (phải, từ cấp 2) đứng hai bên lối giữa, trong cổng. */
export function dienSpots(level: number): LotSpot[] {
  const [l, g] = DIEN_LOT.cells('l');
  return [
    { job: 'lacHau', x: l.x, z: l.z, y: 0.06, ry: 0.3 },
    ...(level >= 2 ? [{ job: 'linhGac' as const, x: g.x, z: g.z, y: 0.06, ry: -0.3 }] : []),
  ];
}

/**
 * Vẽ `draw` trong khung riêng: mọi hình phóng `k` lần quanh gốc rồi dời tới (x, z). Hàm vẽ bên trong tự đặt khung
 * (chim Lạc trên mái cấp 10, `lacBird`) phải nhân vào khung đang có và trả lại khi xong, không thì phần vẽ sau mất
 * phóng (`footprint.test.ts` canh khối nhà chính cấp 10 không bị thu nhỏ).
 */
export function scaled(m: ToonModel, x: number, z: number, k: number, draw: () => void): void {
  const frame = new THREE.Matrix4().makeTranslation(x, 0, z).multiply(new THREE.Matrix4().makeScale(k, k, k));
  const builders = [m.plain, m.band, m.drum, m.glow];
  const before = builders.map((b) => b.frame);
  for (const b of builders) b.frame = frame;
  draw();
  builders.forEach((b, i) => (b.frame = before[i]));
}

/** Đỉnh đồng / Lư hương hoàng cung 3 chân đặt hai bên thềm chầu. */
export function royalCenser(m: ToonModel, x: number, y0: number, z: number, s = 1): void {
  const p = m.plain;
  p.cyl(0.14 * s, 0.16 * s, 0.05 * s, C.rockDark, x, y0 + 0.025 * s, z, undefined, 8);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    p.cyl(0.022 * s, 0.018 * s, 0.14 * s, C.bronzeDark, x + Math.cos(a) * 0.08 * s, y0 + 0.09 * s, z + Math.sin(a) * 0.08 * s, undefined, 5);
  }
  m.band.sphere(0.115 * s, C.bronze, x, y0 + 0.19 * s, z, [1.05, 0.82, 1.05], 10);
  p.cyl(0.11 * s, 0.095 * s, 0.05 * s, C.gold, x, y0 + 0.27 * s, z, undefined, 10);
  for (const sx of [-1, 1]) {
    p.box(0.03 * s, 0.11 * s, 0.05 * s, C.gold, x + sx * 0.125 * s, y0 + 0.23 * s, z, [0, 0, -sx * 0.2]);
  }
  m.glow.sphere(0.055 * s, 0xff9a2e, x, y0 + 0.3 * s, z, [1.2, 0.55, 1.2], 7);
}

/**
 * Cấp 10: cổng thành hai tầng thay Cổng Nghi Môn gỗ: hai trụ đất nện ốp đá, cửa vòm giữa, lầu cổng sơn son có lan can
 * và hai tầng mái theo cấp. Lối giữa vẫn rộng như lối đá.
 */
function gateTower(m: ToonModel, gz: number, roof: Roof): void {
  const p = m.plain;
  for (const sx of [-1, 1]) {
    p.box(0.42, 1.16, 0.52, C.earth, sx * 0.72, 0.58, gz);
    m.band.box(0.44, 0.34, 0.54, C.rockDark, sx * 0.72, 0.17, gz);
    p.box(0.46, 0.06, 0.56, C.rock, sx * 0.72, 1.17, gz);
  }
  // Xà cửa vòm và mặt tường trên vòm.
  p.box(1.06, 0.24, 0.5, C.earth, 0, 1.06, gz);
  // Vòm cửa: nửa vòng đá ốp hai mặt trước, sau.
  for (const sz of [-1, 1]) p.add(new THREE.TorusGeometry(0.47, 0.05, 5, 12, Math.PI), C.rockDark, 0, 0.46, gz + sz * 0.26);
  p.box(1.9, 0.08, 0.6, C.thep, 0, 1.22, gz);
  // Lầu cổng: vách son có hoa văn, lan can thếp vàng, hoành phi.
  m.band.box(1.3, 0.42, 0.36, C.red, 0, 1.47, gz);
  for (const sz of [-1, 1]) {
    p.box(1.78, 0.12, 0.04, C.red, 0, 1.33, gz + sz * 0.28);
    p.box(1.8, 0.03, 0.06, C.gold, 0, 1.4, gz + sz * 0.28);
  }
  p.box(0.62, 0.2, 0.05, C.gold, 0, 1.5, gz + 0.2);
  m.band.box(0.56, 0.15, 0.06, C.red, 0, 1.5, gz + 0.205);
  boatRoof(m, roof, { length: 2.1, width: 0.78, lift: 0.28, drop: 0.24, thickness: 0.055 }, 0, 1.92, gz);
  boatRoof(m, roof, { length: 1.3, width: 0.52, lift: 0.22, drop: 0.16, thickness: 0.045 }, 0, 2.24, gz, 0, true);
}

/**
 * Khối nhà chính (chữ `7`, `H`, `c`, `C`, `N`, `T`, `d` trong bản vẽ): Tháp chỉ huy (`thapChiHuy.ts`, Đất Việt 2350) vẽ
 * trong khung cũ của cung điện rồi phóng `KHOI_K` lần, tâm dời tới z = `KHOI_Z`. Người, ngai, cờ, trống trong sân giữ
 * cỡ thật.
 */
export function palaceBlock(m: ToonModel, level: number): void {
  thapChiHuy(m, level);
}

/**
 * Cổng Nghi Môn tứ trụ (gốc ở giữa cổng, trước khi phóng `CONG_K`): hai trụ son đai vàng, hai trụ biểu, xà, hoành phi,
 * mái thuyền (cấp 6 hai tầng mái, cấp 8 chim đồng); cấp 10 thay bằng cổng thành hai tầng.
 */
export function nghiMon(m: ToonModel, level: number, roof: Roof): void {
  const p = m.plain;
  if (level >= 10) {
    gateTower(m, 0, roof);
    return;
  }
  for (const sx of [-1, 1]) {
    p.cyl(0.095, 0.115, 0.12, C.rockDark, sx * 0.56, 0.06, 0, undefined, 8);
    p.cyl(0.072, 0.085, 1.52, C.red, sx * 0.56, 0.78, 0, undefined, 8);
    p.cyl(0.092, 0.092, 0.07, C.gold, sx * 0.56, 1.12, 0, undefined, 8);
    // Trụ biểu phụ hai bên cổng
    p.cyl(0.055, 0.065, 1.18, C.thepToi, sx * 0.92, 0.59, 0, undefined, 6);
    p.sphere(0.075, C.bronze, sx * 0.92, 1.22, 0, [1, 1.2, 1], 6);
  }
  p.box(1.96, 0.09, 0.14, C.thepToi, 0, 1.08, 0);
  p.box(1.48, 0.11, 0.16, C.red, 0, 1.48, 0);
  // Bảng Hoành Phi Cổng Điện viền vàng
  p.box(0.82, 0.26, 0.07, C.gold, 0, 1.3, 0.06);
  m.band.box(0.74, 0.2, 0.08, C.red, 0, 1.3, 0.065);
  boatRoof(m, roof, { length: 1.92, width: 0.66, lift: 0.26, drop: 0.22, thickness: 0.055 }, 0, 1.72, 0);
  if (level >= 6) boatRoof(m, roof, { length: 1.22, width: 0.48, lift: 0.2, drop: 0.16, thickness: 0.045 }, 0, 2.02, 0, 0, true);
  if (level >= 8) {
    bird(m, 0.86, 1.98, 0, 1, 0.5);
    bird(m, -0.86, 1.98, 0, -1, 0.5);
  }
}

/**
 * Bệ ngai ở đầu sân chầu (khối `V`): cấp 1–3 ụ đất nện trải chiếu cói; cấp 4 bệ đá ba bậc lùi dần về sau, thảm đỏ trên
 * mỗi bậc; cấp 6 mép bậc viền vàng; cấp 9 mặt bậc chạm dải hoa văn. Trả độ cao mặt bệ và tâm z của bậc trên cùng.
 */
function throneDais(m: ToonModel, v: Zone, level: number): { y: number; z: number } {
  const p = m.plain;
  const y0 = 0.05;
  if (level < 4) {
    p.box(v.w - 0.06, 0.04, v.d - 0.06, C.earthDark, v.x, y0 + 0.02, v.z);
    p.box(v.w - 0.16, 0.14, v.d - 0.16, C.earth, v.x, y0 + 0.07, v.z);
    p.box(v.w - 0.5, 0.02, v.d - 0.46, C.maiTon, v.x, y0 + 0.15, v.z - 0.05);
    return daisTop(v, level);
  }
  const th = 0.13;
  let z = v.z;
  for (let i = 0; i < 3; i++) {
    const w = v.w - i * 0.32;
    const d = v.d - i * 0.3;
    z = v.z - i * 0.1;
    (level >= 9 ? m.band : p).box(w, th, d, i % 2 ? C.rockDark : C.rock, v.x, y0 + th * (i + 0.5), z);
    p.box(0.52, 0.014, 0.16, C.red, v.x, y0 + th * (i + 1) + 0.007, z + d / 2 - 0.09);
    if (level >= 6) p.box(w + 0.02, 0.03, 0.03, C.gold, v.x, y0 + th * (i + 1), z + d / 2);
  }
  return daisTop(v, level);
}

/** Mặt bệ ngai: cấp 1–3 ụ đất nện, từ cấp 4 bậc đá trên cùng (ba bậc dày 0,13, lùi 0,1 mỗi bậc). */
function daisTop(v: Zone, level: number): { y: number; z: number } {
  return level < 4 ? { y: 0.21, z: v.z - 0.05 } : { y: 0.05 + 0.13 * 3, z: v.z - 0.2 };
}

/** Mặt đệm ngai cao hơn mặt bệ chừng này. */
const NGAI_SEAT = 0.37;

/**
 * Chỗ đặt người ngồi ngai (gốc người: giữa hai bàn chân lúc đứng, như `bakeVuaHung`) trong tọa độ móng Điện: World đặt
 * An Dương Vương, Trưng Trắc ngồi ngai ở đây (`ngaiCua`), để chạm vào được như tướng đứng chầu.
 */
export function ngaiCho(level: number): { y: number; z: number } {
  const dais = daisTop(DIEN_LOT.zone('V'), level);
  return { y: dais.y + NGAI_SEAT - VUA_SEAT, z: dais.z - 0.05 + 0.08 };
}

/**
 * Ngai vàng (gốc ở giữa mặt bệ dưới ngai): chân đế son thếp vàng, đệm đỏ, tựa lưng cao gắn mặt trời trống đồng như
 * hào quang sau đầu vua, tay ngai đầu chim, bệ để chân; cấp 7 chim Lạc dang cánh trên đỉnh tựa. Trả độ cao mặt đệm.
 */
export function throne(m: ToonModel, y0: number, z: number, level: number): number {
  const p = m.plain;
  const seat = y0 + NGAI_SEAT;
  p.box(0.82, 0.05, 0.6, C.gold, 0, y0 + 0.025, z);
  m.band.box(0.74, 0.26, 0.52, C.red, 0, y0 + 0.18, z);
  p.box(0.82, 0.06, 0.6, C.gold, 0, seat - 0.07, z);
  p.box(0.66, 0.04, 0.5, C.red, 0, seat - 0.02, z + 0.02);
  // Tựa lưng: khung vàng, lòng son hoa văn, mặt trời trống đồng viền vàng.
  p.box(0.86, 1.2, 0.09, C.gold, 0, seat + 0.56, z - 0.32);
  m.band.box(0.64, 0.92, 0.1, C.red, 0, seat + 0.5, z - 0.315);
  m.drum.cyl(0.27, 0.27, 0.04, 0xffffff, 0, seat + 0.92, z - 0.26, [Math.PI / 2, 0, 0], 20);
  p.add(new THREE.TorusGeometry(0.28, 0.028, 6, 22), C.gold, 0, seat + 0.92, z - 0.255);
  for (const sx of [-1, 1]) {
    // Trụ tựa đầu tròn vàng, tay ngai, đầu chim nhìn ra trước.
    p.cyl(0.05, 0.055, 1.28, C.gold, sx * 0.43, seat + 0.58, z - 0.32, undefined, 8);
    p.sphere(0.075, C.gold, sx * 0.43, seat + 1.25, z - 0.32, [1, 1.15, 1], 8);
    p.box(0.08, 0.06, 0.56, C.gold, sx * 0.4, seat + 0.2, z);
    p.box(0.07, 0.22, 0.07, C.goldDark, sx * 0.4, seat + 0.08, z + 0.25);
    p.sphere(0.055, C.gold, sx * 0.4, seat + 0.26, z + 0.29, [0.85, 1, 1.3], 7);
    p.cone(0.022, 0.07, C.goldDark, sx * 0.4, seat + 0.25, z + 0.36, [Math.PI / 2, 0, 0], 5);
  }
  p.box(0.54, 0.1, 0.24, C.red, 0, y0 + 0.05, z + 0.44);
  p.box(0.56, 0.025, 0.26, C.gold, 0, y0 + 0.1, z + 0.44);
  if (level >= 7) birdSpread(m, 0, seat + 1.17, z - 0.32, 0.42);
  return seat;
}

/** Lọng che sau ngai (từ cấp 3): cán gỗ, tán son (cấp 6 tán vàng), diềm hoa văn, núm vàng. Tán cao quá mũ lông chim của vua. */
export function parasol(m: ToonModel, y0: number, z: number, level: number): void {
  const p = m.plain;
  const gold = level >= 6;
  const h = 2.62;
  p.cyl(0.03, 0.036, h, C.thepToi, 0, y0 + h / 2, z, undefined, 6);
  p.cone(0.8, 0.34, gold ? C.gold : C.red, 0, y0 + h + 0.13, z, undefined, 16);
  m.band.cyl(0.8, 0.8, 0.14, gold ? C.red : C.gold, 0, y0 + h - 0.1, z, undefined, 16);
  p.sphere(0.06, C.gold, 0, y0 + h + 0.32, z, [1, 1.3, 1], 8);
}

/** Đôi quạt lông chim cán dài đứng hai bên sau ngai (từ cấp 5). */
export function featherFans(m: ToonModel, y0: number, z: number): void {
  const p = m.plain;
  for (const sx of [-1, 1]) {
    const x = sx * 0.66;
    p.cyl(0.022, 0.026, 1.95, C.thepToi, x, y0 + 0.98, z, undefined, 6);
    p.cyl(0.32, 0.32, 0.03, C.cream, x, y0 + 2.0, z, [Math.PI / 2, 0, 0], 14);
    m.band.cyl(0.21, 0.21, 0.036, C.red, x, y0 + 2.0, z + 0.005, [Math.PI / 2, 0, 0], 12);
    p.sphere(0.05, C.gold, x, y0 + 2.0, z + 0.03, [1, 1, 0.7], 7);
  }
}

/** Voi đá trên bệ, đầu quay ra cổng (từ cấp 5; cấp 8 phủ yên gấm vàng). */
export function stoneElephant(m: ToonModel, x: number, z: number, level: number): void {
  const p = m.plain;
  p.box(0.66, 0.14, 0.98, C.rockDark, x, 0.12, z);
  p.box(0.7, 0.03, 1.02, C.rock, x, 0.2, z);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.cyl(0.075, 0.085, 0.36, C.rock, x + sx * 0.15, 0.38, z + sz * 0.24, undefined, 7);
  p.sphere(0.3, C.rock, x, 0.68, z, [0.9, 0.85, 1.35], 10);
  p.sphere(0.2, C.rock, x, 0.82, z + 0.4, [1, 1, 0.95], 9);
  for (const sx of [-1, 1]) {
    p.sphere(0.15, C.rockDark, x + sx * 0.18, 0.82, z + 0.33, [0.25, 1, 0.8], 7);
    p.cone(0.028, 0.2, C.cream, x + sx * 0.08, 0.66, z + 0.56, [1.2, 0, 0], 5);
  }
  rod(p, [x, 0.76, z + 0.55], [x, 0.36, z + 0.66], 0.048, C.rock, 6);
  if (level >= 8) {
    m.band.box(0.5, 0.06, 0.5, C.gold, x, 0.95, z - 0.04);
    p.box(0.52, 0.22, 0.03, C.red, x, 0.84, z - 0.3);
  } else m.band.box(0.46, 0.05, 0.46, C.red, x, 0.94, z - 0.04);
}

/**
 * Điện cấp `level`. `ngai`: người ngồi ngai (`ngaiCua` ở `kinhDo.ts`); không truyền thì là Vua Hùng (ảnh công trình, chụp thử).
 * Vua Hùng thì ngồi sẵn trong mô hình; người khác World đặt riêng (`ngaiCho`) cho chạm được, ngai bỏ trống thì không ai.
 * Từ khi Vua Hùng thôi ngồi ngai, tượng đồng Vua Hùng ngồi trên bệ đá bên ngai, lư hương nhỏ trước bệ.
 */
export function makeDien(level: number, ngai: NgaiAi = 'vuaHung'): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const L = DIEN_LOT;
  const roof = roofFor(level);

  yard(m, 10);
  // Viền đá bao sân chầu từ cấp 2
  if (level >= 2) {
    for (const sd of [-1, 1]) {
      p.box(9.86, 0.04, 0.08, C.rockDark, 0, 0.045, sd * 4.9);
      p.box(0.08, 0.04, 9.86, C.rockDark, sd * 4.9, 0.045, 0);
    }
  }
  if (level < 4) {
    // Chưa có rào: bốn cọc mốc tre buộc vải đỏ ở bốn góc đánh dấu đất của Điện.
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        p.cyl(0.045, 0.055, 0.8, C.bamboo, sx * 4.6, 0.4, sz * 4.6, undefined, 6);
        p.cyl(0.058, 0.058, 0.04, C.bronze, sx * 4.6, 0.76, sz * 4.6, undefined, 6);
        m.band.box(0.05, 0.24, 0.16, C.red, sx * 4.6, 0.64, sz * 4.6 + 0.08);
      }
    }
  }

  scaled(m, 0, KHOI_Z, KHOI_K, () => palaceBlock(m, level));
  thapAnten(m, -4.45, -2.6, level);
  if (level >= 5) chaoRada(m, 4.45, -2.6, level);
  // Máy phát, tủ điện bên chân tháp ăng-ten; ống cáp chạy vào nhà chính.
  if (level >= 2) {
    p.box(0.7, 0.42, 0.45, C.thepSang, -4.45, 0.21, -1.6);
    for (let i = 0; i < 4; i++) p.box(0.02, 0.32, 0.46, C.thep, -4.7 + i * 0.16, 0.22, -1.6);
    mayLanh(m, -4.45, 0.3, -1.36, 1.1, 0);
    denBao(m, -4.2, 0.46, -1.6, level >= 5 ? KINH : DEN_DO, 0.035);
    ongGap(m, [[-4.1, 0.15, -1.6], [-3.3, 0.15, -1.6], [-3.3, 0.15, -2.2]], 0.045);
  }
  // Hàng pin mặt trời bên chảo ra-đa từ cấp 6.
  if (level >= 6) for (let i = 0; i < 2; i++) pin(m, 4.4, 0.32, -1.5 + i * 0.75, 0.9, 0.55, 0.5, -Math.PI / 2);
  if (level >= 8) for (const sx of [-1, 1]) bon(m, sx * 4.4, -3.9, 0.28, 0.6, { dai: 2 });

  // Lối Thần Đạo giữa sân từ chân bệ ngai ra cổng: đất nện viền gỗ tới cấp 3, lát đá xanh viền đồng/đỏ từ cấp 4.
  const v = L.zone('V');
  const gate = L.zone('G');
  const pathZ0 = v.z + v.d / 2;
  const pathZ1 = gate.z + gate.d / 2 - 0.03;
  const mid = (pathZ0 + pathZ1) / 2;
  if (level < 4) {
    p.box(0.92, 0.035, pathZ1 - pathZ0, C.earth, 0, 0.055, mid);
    for (const sx of [-1, 1]) p.box(0.05, 0.045, pathZ1 - pathZ0, C.thepToi, sx * 0.48, 0.06, mid);
  } else {
    const slabs = 8;
    const len = (pathZ1 - pathZ0) / slabs;
    for (let i = 0; i < slabs; i++) {
      const sz = pathZ0 + len * (i + 0.5);
      p.box(1.0, 0.055, len - 0.03, i % 2 ? C.rock : C.rockDark, 0, 0.065, sz);
      p.box(0.46, 0.06, len - 0.06, C.bronze, 0, 0.066, sz);
    }
    for (const sx of [-1, 1]) p.box(0.07, 0.07, pathZ1 - pathZ0, level >= 6 ? C.gold : C.red, sx * 0.53, 0.07, mid);
  }

  // Bệ ngai, ngai vàng, lọng, quạt lông chim. Vua Hùng ngồi trên ngai (thêm vào sau, xem cuối hàm).
  const dais = throneDais(m, v, level);
  const tz = dais.z - 0.05;
  const seat = throne(m, dais.y, tz, level);
  if (level >= 3) parasol(m, dais.y, tz - 0.42, level);
  if (level >= 5) featherFans(m, dais.y, tz - 0.3);
  const tuong = ngai !== 'vuaHung';
  if (tuong) benTuong(m);

  if (level >= 2) {
    // Cờ đại hồng kỳ hai bên sân; trống đồng đặt trên giá chạm khắc.
    for (const f of L.groups('2')) banner(m, f.x - 0.2, f.z, bannerHeight(level), C.red);
    const drums = L.groups('D');
    const big = level >= 5;
    for (const d of big ? drums : drums.slice(1)) {
      for (const sx of [-1, 1]) {
        p.box(0.07, 0.3, 0.08, C.red, d.x + sx * 0.32, 0.15, d.z);
        p.box(0.09, 0.05, 0.12, C.bronze, d.x + sx * 0.32, 0.3, d.z);
      }
      p.box(0.72, 0.065, 0.14, C.thepToi, d.x, 0.28, d.z);
      drum(m, d.x, d.z, big ? 1.08 : 0.88, 0.31);
    }
  }
  if (level >= 4) {
    // Hàng rào cột chạm quanh móng, Cổng Nghi Môn giữa mặt trước.
    postFence(m, 4.95, 1.3 * CONG_K);
    scaled(m, 0, gate.z + 0.1, CONG_K, () => nghiMon(m, level, roof));
  }
  if (level >= 5) for (const e of L.groups('v')) stoneElephant(m, e.x, e.z, level);
  if (level >= 6) {
    // Hai lầu trống đồng ở hai góc trước sân.
    for (const t of L.groups('L')) scaled(m, t.x, t.z, 1.25, () => drumTower(m, 0, 0, 0, roof, level >= 8));
  }

  const g = m.group();
  if (ngai === 'vuaHung') {
    const king = bakeVuaHung();
    king.position.set(0, seat - VUA_SEAT, tz + 0.08);
    g.add(king);
  }
  if (tuong) {
    // Tượng ngồi trên mặt bệ đá (`benTuong`), hai bàn chân buông trước mặt bệ.
    const statue = bakeVuaHungTuong();
    statue.scale.setScalar(TUONG_K);
    statue.position.set(TUONG_X, BE_CAO - VUA_SEAT * TUONG_K, BE_Z + 0.05);
    g.add(statue);
  }
  return g;
}

/**
 * Tượng đồng Vua Hùng ngồi trên bệ đá bên phải ngai (nhìn từ cổng vào là bên trái), ngang hàng sau của bệ ngai, quay
 * ra cổng như người ngồi ngai, nhỏ hơn vua thật chừng `TUONG_K`. Camera nhìn chéo từ trước bên phải dọc trục Điện, nên
 * chỗ sau ngai bị tựa ngai che, ở hiên Chính Điện thì mái che; bên này không gì đứng chắn (tướng đứng chầu ở xa hơn).
 */
const TUONG_K = 0.75;
const TUONG_X = -1.6;
const BE_Z = 0.15;
const BE_CAO = 0.45;

/**
 * Đất Việt 2350: tháp ăng-ten giàn thép góc sau sân (chỗ trống của bản vẽ), cao dần theo cấp, đèn đỏ trên đỉnh, từ cấp 7
 * thêm vòng sáng xanh lam giữa thân.
 */
function thapAnten(m: ToonModel, x: number, z: number, level: number): void {
  const p = m.plain;
  const h = 2.6 + level * 0.32;
  const r0 = 0.32;
  const r1 = 0.07;
  p.box(0.86, 0.12, 0.86, C.rockDark, x, 0.06, z);
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const bx = x + sx * r0;
    const bz = z + sz * r0;
    const tx = x + sx * r1;
    const tz = z + sz * r1;
    const len = Math.hypot(bx - tx, h, bz - tz);
    p.cyl(0.028, 0.04, len, C.thep, (bx + tx) / 2, h / 2, (bz + tz) / 2, [(-sz * (r0 - r1)) / h, 0, (sx * (r0 - r1)) / h], 5);
  }
  for (let k = 1; k <= 5; k++) {
    const y = (h * k) / 6;
    const r = r0 + (r1 - r0) * (y / h);
    p.box(r * 2 + 0.05, 0.035, 0.035, C.thepToi, x, y, z + r);
    p.box(r * 2 + 0.05, 0.035, 0.035, C.thepToi, x, y, z - r);
    p.box(0.035, 0.035, r * 2 + 0.05, C.thepToi, x + r, y, z);
    p.box(0.035, 0.035, r * 2 + 0.05, C.thepToi, x - r, y, z);
  }
  p.cyl(0.02, 0.02, 0.7, C.thepSang, x, h + 0.35, z, undefined, 5);
  p.sphere(0.07, C.red, x, h + 0.72, z, [1, 1, 1], 7);
  if (level >= 7) m.band.cyl(0.17, 0.2, 0.06, 0x6fdcf5, x, h * 0.62, z, undefined, 10);
}

/** Chảo ra-đa góc sau bên kia sân từ cấp 5: chân thép, chảo trắng ngửa chếch lên trời. */
function chaoRada(m: ToonModel, x: number, z: number, level: number): void {
  const p = m.plain;
  const h = 0.9 + (level - 5) * 0.08;
  p.box(0.7, 0.1, 0.7, C.rockDark, x, 0.05, z);
  p.cyl(0.06, 0.09, h, C.thep, x, h / 2, z, undefined, 6);
  p.add(new THREE.SphereGeometry(0.5, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2.6), C.thepSang, x, h + 0.25, z, [-0.9, 0.6, 0], [1, 0.5, 1]);
  p.cyl(0.015, 0.015, 0.4, C.thepToi, x - 0.02, h + 0.45, z + 0.1, [-0.9, 0.6, 0], 4);
}

/** Bệ đá dưới tượng Vua Hùng (đế, thân, mặt bệ) và lư hương đồng nhỏ có hương cháy trước bệ. */
function benTuong(m: ToonModel): void {
  const p = m.plain;
  p.box(0.62, 0.1, 0.52, C.rockDark, TUONG_X, 0.05, BE_Z);
  p.box(0.5, BE_CAO - 0.16, 0.42, C.rock, TUONG_X, 0.1 + (BE_CAO - 0.16) / 2, BE_Z);
  p.box(0.56, 0.06, 0.48, C.rockDark, TUONG_X, BE_CAO - 0.03, BE_Z);
  royalCenser(m, TUONG_X, 0.02, BE_Z + 0.42, 0.5);
}

export const DIEN: CongTrinh = { tiles: 10, make: (level, o = {}) => makeDien(level, o.ngai), spots: dienSpots, view: { half: 10, lookY: 3.4, px: 26 } };
