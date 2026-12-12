// Lính đi bộ có khung xương (rig.ts, body.ts): giáo binh, cung thủ của ta; giặc Ân cầm qua, cầm cung, phó tướng
// cầm rìu; quân Triệu cầm kiếm, cầm nỏ; lính nỏ của ta (quỳ một gối khi bắn); thủy binh Triệu (lính thủy, cung
// thuyền, lính rìu giáp mây) và tướng thủy binh cầm đao dài; quân Hán (lính kích, nỏ thủ, giáp sĩ cầm đao vòng và
// khiên) và thái thú Tô Định (bỏ chạy thì rơi mũ, ôm ấn); nghĩa binh của Hai Bà cầm giáo tre. Mỗi lính một dáng,
// mỗi loại vũ khí một bộ động tác. Người cưỡi thú (Lạc tướng, quân Ân trên chiến xa, kỵ binh Triệu, Triệu Đà, Mã Viện
// cầm đại đao và cờ lệnh) cũng dựng ở đây, beasts.ts đặt lên lưng thú.

import * as THREE from 'three';
import type { FighterKind } from '../game/battle';
import {
  GRIP_L,
  GRIP_R,
  HUMAN,
  beginPose,
  fallPose,
  gripHands,
  hairCap,
  headband,
  hide,
  humanBody,
  humanHead,
  lerp,
  smooth,
  stance,
  strikeCurve,
  walkCycle,
  type Human,
  type HumanRig,
} from './body';
import { armor, bun, chestDisc, cloak, hat, helmet, khan, pauldrons, plumes, sash, skirtArmor, streamer } from './nanDo';
import { C } from './palette';
import { RigBuilder, bakeRig, skinRig, type Act, type BoneDef, type Bones, type Poser, type RigShape } from './rig';
import {
  CO_LENH_TOP,
  LEATHER,
  arrow,
  bigAxe,
  bow,
  coLenhCan,
  coLenhLa,
  crossbowParts,
  daiDao,
  daoVong,
  kich,
  longDao,
  qua,
  quiver,
  spear,
  sword,
  type Parts,
} from './weapons';

/** Lính đông trong trận (tới vài chục): bớt số mặt cho nhẹ máy (xem `ShapeBuilder.detail`). */
const DETAIL = 0.7;

export type SoldierKind =
  | 'giao'
  | 'cung'
  | 'no'
  | 'giaoAn'
  | 'cungAn'
  | 'phoTuong'
  | 'linhTrieu'
  | 'noTrieu'
  | 'linhThuy'
  | 'cungThuyen'
  | 'linhRiu'
  | 'tuongThuy'
  | 'linhHan'
  | 'noHan'
  | 'giapHan'
  | 'nghiaBinh'
  | 'toDinh'
  | 'linhNgo'
  | 'noNgo'
  | 'giapNgo'
  | 'linhLuong'
  | 'noLuong'
  | 'giapLuong'
  | 'linhDuong'
  | 'noDuong'
  | 'giapDuong'
  | 'linhNamHan'
  | 'cungNamHan'
  | 'riuNamHan'
  | 'linhTong'
  | 'noTong'
  | 'giapTong';
const KINDS: readonly FighterKind[] = [
  'giao',
  'cung',
  'no',
  'giaoAn',
  'cungAn',
  'phoTuong',
  'linhTrieu',
  'noTrieu',
  'linhThuy',
  'cungThuyen',
  'linhRiu',
  'tuongThuy',
  'linhHan',
  'noHan',
  'giapHan',
  'nghiaBinh',
  'toDinh',
  'linhNgo',
  'noNgo',
  'giapNgo',
  'linhLuong',
  'noLuong',
  'giapLuong',
  'linhDuong',
  'noDuong',
  'giapDuong',
  'linhNamHan',
  'cungNamHan',
  'riuNamHan',
  'linhTong',
  'noTong',
  'giapTong',
];

/** Giáp mây đan của lính rìu Triệu. */
const RATTAN = 0xc9a45a;
const RATTAN_DARK = 0x9a7a3a;
/** Giáp sơn đen và lông chim đen của tướng thủy binh Triệu. */
const ARMOR_BLACK = 0x2a272e;
const FEATHER_BLACK = 0x3c3842;
/** Khăn đen của quân Hán, viền khiên giáp sĩ Hán. */
const HAN_BLACK = C.hanBlack;
/** Bắn thì quỳ một gối: hông hạ chừng này. */
const KNEEL_DROP = 0.17;
/** Khớp mũ quan của Tô Định (trên đỉnh đầu) và chỗ ấn đeo ở đai (trước bụng bên trái). */
const TO_DINH_HAT: [number, number, number] = [0, 0.9, -0.03];
const TO_DINH_SEAL: [number, number, number] = [-0.08, 0.29, 0.225];
export const isSoldier = (k: FighterKind): k is SoldierKind => KINDS.includes(k);

// ---------- Dáng ----------

/** Màu quân ta (Đất Việt 2350): quân phục xanh lá đậm, giáp sẫm, đèn xanh lam; bậc rèn 3 viền vàng. */
const TA_AO = 0x4f6a4a;
const TA_QUAN = 0x2f3a2f;
const TA_GIAP = 0x3a4430;
const TA_TOI = 0x2a2e33;
const TA_SANG = 0x7fe9ff;

/**
 * Quân ta: quân phục xanh, quần dài, ủng, mũ trụ có kính sáng trước trán, giáp ngực (lính khiên) có dải đèn. Bậc rèn 1
 * thêm xà cạp, bao cổ tay; bậc 2 mũ có che gáy; bậc 3 viền mũ vàng.
 */
function lacViet(r: HumanRig, plate: boolean, tier = 0): void {
  humanBody(r, {
    cloth: TA_QUAN,
    pattern: false,
    top: TA_AO,
    sleeves: TA_AO,
    legs: TA_QUAN,
    belt: TA_TOI,
    greaves: plate || tier >= 1 ? TA_TOI : undefined,
    wristband: tier >= 1 ? TA_TOI : undefined,
  });
  humanHead(r);
  helmet(r, { color: TA_AO, rim: 0.8, band: tier >= 3 ? C.gold : TA_TOI, bandH: 0.026, neck: tier >= 2 ? 0.05 : undefined, brow: TA_SANG });
  if (plate) {
    armor(r, { color: TA_GIAP, trim: tier >= 3 ? C.gold : TA_TOI, y0: 0.43, y1: 0.58, thick: 0.016 });
    chestDisc(r, { color: TA_SANG, r: 0.025, y: 0.51, thick: 0.012, glow: true });
  }
}

/** Dùi điện cán dài của lính khiên (cán dọc +y từ chỗ tay nắm): cán thép, cuộn dây đồng, mũi sáng; bậc 3 đai vàng. */
function dungDien(s: Parts, tier = 0, len = 1.3): void {
  const p = s.plain;
  p.cyl(0.018, 0.018, len, TA_TOI, 0, len / 2 - 0.25, 0, undefined, 6);
  const top = len - 0.25;
  for (const k of [0, 1, 2]) p.cyl(0.026, 0.026, 0.02, tier >= 3 ? C.gold : C.bronze, 0, top - 0.08 + k * 0.04, 0, undefined, 8);
  p.cyl(0.022, 0.014, 0.1, C.thep, 0, top + 0.08, 0, undefined, 6);
  s.glow.sphere(tier >= 2 ? 0.05 : 0.042, TA_SANG, 0, top + 0.2, 0, [1, 2.4, 0.5], 8);
  if (tier >= 1) s.glow.cyl(0.03, 0.03, 0.012, TA_SANG, 0, top + 0.02, 0, undefined, 8);
}

/** Khiên năng lượng lục giác ở cẳng tay trái: khung thép, mặt sáng xanh, viền đèn; bậc 2 to hơn, bậc 3 viền vàng. */
function khienNangLuong(s: Parts, tier: number): void {
  const r = tier >= 3 ? 0.19 : tier >= 2 ? 0.18 : 0.165;
  s.plain.cyl(r + 0.014, r + 0.014, 0.03, tier >= 3 ? C.gold : TA_TOI, 0, 0, -0.004, [Math.PI / 2, 0, 0], 6);
  s.band.cyl(r - 0.01, r - 0.01, 0.034, 0x5aa6bc, 0, 0, 0, [Math.PI / 2, 0, 0], 6);
  s.glow.add(new THREE.TorusGeometry(r - 0.01, 0.008, 4, 6), TA_SANG, 0, 0, 0.02, [0, 0, Math.PI / 6]);
  s.plain.sphere(0.035, TA_TOI, 0, 0, 0.02, [1, 1, 0.6], 8);
}

/** Cung năng lượng của xạ thủ (thân dọc +y trong tay trái): cánh thép, bánh xe ròng rọc hai đầu, dây sáng. */
function cungNangLuong(s: Parts, tier: number): void {
  const p = s.plain;
  p.box(0.04, 0.22, 0.04, TA_TOI, 0, 0, 0.02);
  for (const k of [-1, 1]) {
    p.box(0.035, 0.22, 0.035, C.thep, 0, k * 0.2, -0.03, [-k * 0.5, 0, 0]);
    p.cyl(0.032, 0.032, 0.02, tier >= 3 ? C.gold : TA_TOI, 0, k * 0.3, -0.08, [0, 0, Math.PI / 2], 10);
  }
  s.glow.box(0.008, 0.6, 0.008, TA_SANG, 0, 0, -0.085);
  if (tier >= 2) s.glow.box(0.012, 0.06, 0.03, TA_SANG, 0, 0, 0.045);
}

/** Tên năng lượng cầm tay phải: thân sẫm, mũi sáng. */
function tenNangLuong(s: Parts): void {
  s.plain.cyl(0.009, 0.009, 0.5, TA_TOI, 0, 0.22, 0, undefined, 4);
  s.glow.cone(0.022, 0.09, TA_SANG, 0, 0.5, 0, undefined, 4);
}

/** Súng ray của pháo thủ (báng dọc +z như nỏ): thân sẫm, hai thanh ray, cuộn từ, rãnh sáng; bậc 2 ống ngắm, bậc 3 viền vàng. */
function sungRay(s: Parts, tier: number, k = 0.95): void {
  const p = s.plain;
  p.box(0.09 * k, 0.09 * k, 0.5 * k, TA_TOI, 0, 0, -0.05 * k);
  p.box(0.08 * k, 0.12 * k, 0.16 * k, TA_GIAP, 0, -0.02 * k, -0.34 * k);
  for (const sx of [-1, 1]) p.box(0.02 * k, 0.05 * k, 0.6 * k, C.thep, sx * 0.04 * k, 0.01 * k, 0.38 * k);
  s.glow.box(0.03 * k, 0.02 * k, 0.56 * k, TA_SANG, 0, 0.01 * k, 0.38 * k);
  for (const z of [0.18, 0.32, 0.46]) p.cyl(0.07 * k, 0.07 * k, 0.03 * k, tier >= 3 ? C.gold : C.bronze, 0, 0.01 * k, z * k, [Math.PI / 2, 0, 0], 10);
  p.box(0.03 * k, 0.1 * k, 0.05 * k, TA_TOI, 0, -0.08 * k, -0.08 * k);
  if (tier >= 2) p.cyl(0.025 * k, 0.025 * k, 0.16 * k, TA_TOI, 0, 0.08 * k, 0.02 * k, [Math.PI / 2, 0, 0], 8);
}

/** Súng trường của giặc (báng dọc +z như nỏ): thân màu `than`, nòng thép, rãnh sáng màu `sang`. */
function sungGiac(s: Parts, k: number, than: number, sang: number): void {
  const p = s.plain;
  p.box(0.08 * k, 0.09 * k, 0.5 * k, than, 0, 0, 0);
  p.box(0.07 * k, 0.12 * k, 0.16 * k, than, 0, -0.02 * k, -0.32 * k);
  p.cyl(0.022 * k, 0.022 * k, 0.4 * k, C.thep, 0, 0.01 * k, 0.42 * k, [Math.PI / 2, 0, 0], 8);
  s.glow.box(0.02 * k, 0.015 * k, 0.36 * k, sang, 0, 0.05 * k, 0.04 * k);
  p.box(0.03 * k, 0.1 * k, 0.05 * k, than, 0, -0.08 * k, -0.06 * k);
}

/** Cung máy của giặc (thân dọc +y trong tay trái): cánh màu `than`, dây sáng màu `sang`. */
function cungGiac(s: Parts, than: number, sang: number): void {
  const p = s.plain;
  p.box(0.04, 0.22, 0.04, than, 0, 0, 0.02);
  for (const k of [-1, 1]) p.box(0.034, 0.22, 0.034, than, 0, k * 0.2, -0.03, [-k * 0.5, 0, 0]);
  s.glow.box(0.008, 0.6, 0.008, sang, 0, 0, -0.085);
}

/** Tên cầm tay phải của giặc: thân sẫm, mũi sáng màu `sang`. */
function tenGiac(s: Parts, sang: number): void {
  s.plain.cyl(0.009, 0.009, 0.5, 0x2a2e33, 0, 0.22, 0, undefined, 4);
  s.glow.cone(0.022, 0.09, sang, 0, 0.5, 0, undefined, 4);
}

/** Dao rựa của hải tặc (lưỡi dọc +y từ chỗ tay nắm): cán quấn đỏ, lưỡi thép bản rộng, sống lưỡi đen. */
function daoRua(s: Parts): void {
  const p = s.plain;
  p.cyl(0.02, 0.02, 0.18, QUA_DO, 0, 0.02, 0, undefined, 6);
  p.box(0.06, 0.03, 0.05, QUA_DEN, 0, 0.12, 0);
  p.box(0.012, 0.46, 0.09, C.thepSang, 0, 0.36, 0.02);
  p.box(0.016, 0.46, 0.02, QUA_DEN, 0, 0.36, -0.03);
}

/** Rìu máy cán dài của giặc (dáng như rìu lớn cũ): cán thép, đầu rìu thép bản rộng, mép lưỡi sáng màu `sang`. */
function riuMay(s: Parts, sang: number): void {
  const p = s.plain;
  p.cyl(0.024, 0.024, 1.25, 0x2a2e33, 0, 0.38, 0, undefined, 6);
  p.box(0.08, 0.18, 0.14, 0x3a3f46, 0, 0.82, 0.02);
  p.box(0.05, 0.42, 0.28, C.thep, 0, 0.82, 0.18);
  s.glow.box(0.06, 0.44, 0.03, sang, 0, 0.82, 0.33);
  p.cone(0.035, 0.18, C.thep, 0, 1.1, 0, undefined, 4);
}

/** Bộ pin đeo lưng (thay bao tên): hộp sẫm, dải đèn; bậc 3 viền vàng. */
function pinLung(r: HumanRig, tier: number): void {
  r.local('chest', [0, 0.5, -0.17], null, (s) => {
    s.plain.box(0.17, 0.2, 0.08, TA_GIAP, 0, 0, 0);
    s.plain.box(0.18, 0.03, 0.09, tier >= 3 ? C.gold : TA_TOI, 0, 0.1, 0);
    s.glow.box(0.12, 0.02, 0.01, TA_SANG, 0, -0.03, -0.042);
  });
}

/** Màu ba phe giặc truyện (Đất Việt 2350). */
const QUA_DEN = 0x26242a;
const QUA_DO = 0xb8302a;
const HD_AO = 0x2e2838;
const HD_GIAP = 0x433a52;
const HD_TIM = 0xb06bff;
const VC_TRANG = 0xe6e8ea;
const VC_XAM = 0x9aa2aa;
const VC_DO = 0xd8343a;

/** Hải tặc Quạ Đen (thay giặc Ân): áo khoác đen, khăn đỏ thắt lưng, quần sẫm, mặt nạ mỏ quạ đen, khăn bịt đầu đỏ. */
function anSoldier(r: HumanRig): void {
  humanBody(r, { legs: 0x3a3438, cloth: QUA_DEN, pattern: false, top: QUA_DEN, sleeves: QUA_DEN, belt: QUA_DO, wristband: 0x4a4048 });
  humanHead(r, { brows: true });
  khan(r, { color: QUA_DO, rolls: 1, knot: true, tails: 0.12 });
  matNaQua(r);
}

/** Mặt nạ mỏ quạ: tấm đen che nửa trên mặt, mỏ nhọn chĩa ra trước, hai mắt đỏ. */
function matNaQua(r: HumanRig): void {
  const h = r.on('head');
  h.plain.box(0.3, 0.09, 0.06, QUA_DEN, 0, 0.72, 0.2);
  h.plain.cone(0.05, 0.18, 0x3a3438, 0, 0.68, 0.3, [Math.PI / 2, 0, 0], 5);
  for (const sx of [-1, 1]) h.glow.sphere(0.018, 0xff4a3a, sx * 0.065, 0.735, 0.235, [1, 0.7, 1], 6);
}

/** Lính đánh thuê Hắc Diệu (thay quân Triệu): đồ tác chiến tím than, áo giáp nhẹ, mũ trụ đen kính tím. */
function trieuSoldier(r: HumanRig): void {
  humanBody(r, { legs: HD_AO, cloth: HD_AO, pattern: false, top: HD_AO, sleeves: HD_AO, belt: 0x1e1a24, greaves: 0x1e1a24, wristband: 0x1e1a24 });
  armor(r, { color: HD_GIAP, trim: 0x1e1a24, y0: 0.42, y1: 0.58, thick: 0.016 });
  humanHead(r, { brows: true });
  helmet(r, { color: 0x1e1a24, rim: 0.8, band: HD_GIAP, bandH: 0.024, neck: 0.04, brow: HD_TIM });
}

/** Quân Lương (map dã ngoại Đầm Dạ Trạch): dáng quân Triệu, áo dài vàng đất, áo trong và quần nâu sẫm, mũ vải đen búi tóc. */
function luongSoldier(r: HumanRig): void {
  humanBody(r, { legs: C.luongDark, cloth: C.luong, long: true, top: C.luongDark, sleeves: C.luong, belt: C.luongDark, collar: C.luong });
  humanHead(r, { brows: true, hairPin: C.bronze });
  helmet(r, { color: C.trieuCloth, cloth: true, lift: 0, puff: 0.014 });
  bun(r, { color: C.trieuCloth, at: [0, 0.99, -0.05], size: 0.07, tie: C.luong });
  streamer(r, { from: [0.05, 0.8, -0.2], dir: [0.35, -1, -0.45], len: 0.16, width: 0.035, color: C.luongDark });
}

/**
 * Quân Đường (map dã ngoại Núi Vệ): áo dài lục sẫm, quần sẫm, giáp sắt ngực có hai hộ tâm tròn sáng, mũ sắt tròn vành
 * lục, vạt khăn lục sau gáy.
 */
function duongSoldier(r: HumanRig, giap: boolean): void {
  humanBody(r, { legs: C.duongQuanDark, cloth: C.duongQuan, pattern: false, long: true, top: C.duongQuan, sleeves: C.duongQuan, belt: C.duongQuanDark, hem: C.duongQuanDark });
  if (giap) {
    armor(r, { color: C.hanIron, trim: C.duongQuanDark, rows: 3, y0: 0.4, y1: 0.585 });
    for (const s of [-1, 1]) chestDisc(r, { color: C.hanIron, r: 0.035, y: 0.52, x: s * 0.07, thick: 0.018, rim: C.bronzeLight });
  }
  humanHead(r, { brows: true });
  helmet(r, { color: C.hanIron, band: C.duongQuan, bandH: 0.026, neck: 0.06, top: { kind: 'knob', color: C.bronzeLight } });
  streamer(r, { from: [0, 0.9, -0.17], dir: [0, 1, -0.5], len: 0.1, width: 0.12, color: C.duongQuanDark });
}

/** Quân Tống (map dã ngoại sông Như Nguyệt): áo dài xám tro, quần và đai đen, giáp da đen (`giap`: lá sắt), khăn đen
 * vành đỏ thẫm, dải khăn đỏ thẫm dựng sau gáy. */
function tongSoldier(r: HumanRig, giap: boolean): void {
  humanBody(r, { legs: C.tongDark, cloth: C.tong, pattern: false, long: true, top: C.tong, sleeves: C.tong, belt: C.tongDark, hem: C.tongDark });
  armor(r, { color: giap ? C.hanIron : C.tongDark, trim: C.tongRed, rows: 3, y0: 0.4, y1: 0.585 });
  humanHead(r, { brows: true });
  helmet(r, { color: C.tongDark, cloth: true, lift: 0, puff: 0.014, band: C.tongRed, bandH: 0.026 });
  streamer(r, { from: [0, 0.9, -0.17], dir: [0, 1, -0.5], len: 0.12, width: 0.15, color: C.tongRed });
}

/** Người máy Vô Cực (thay quân Hán): thân giáp trắng sọc đỏ, khớp xám, đầu mũ kín có khe mắt đỏ, ăng-ten nhỏ. */
function hanSoldier(r: HumanRig, vest: number, dark: number): void {
  humanBody(r, { legs: VC_XAM, cloth: VC_TRANG, pattern: false, top: VC_TRANG, sleeves: VC_XAM, belt: dark, greaves: VC_TRANG, wristband: VC_DO, skin: VC_XAM });
  armor(r, { color: vest, trim: VC_DO, rows: 2, y0: 0.42, y1: 0.585 });
  humanHead(r, { skin: VC_XAM });
  helmet(r, { color: VC_TRANG, rim: 0.66, lift: 0.01, band: VC_DO, bandH: 0.03, cheek: 0.1, neck: 0.06, guard: VC_TRANG });
  const h = r.on('head');
  h.glow.box(0.22, 0.03, 0.02, 0xff2a2a, 0, 0.73, 0.215);
  h.plain.cyl(0.008, 0.008, 0.14, VC_XAM, 0.12, 0.98, -0.05, undefined, 4);
  h.glow.sphere(0.016, VC_DO, 0.12, 1.05, -0.05, [1, 1, 1], 5);
}

/** Lính Ngô (map dã ngoại Núi Nưa): dáng như lính Hán nhưng áo xanh chàm, khăn đen, dải khăn xanh. */
function ngoSoldier(r: HumanRig, vest: number, dark: number): void {
  humanBody(r, { legs: C.ngoDark, cloth: C.ngo, pattern: false, long: true, top: C.ngo, sleeves: C.ngo, belt: dark, hem: C.ngoDark });
  armor(r, { color: vest, trim: dark, rows: 3, y0: 0.4, y1: 0.585 });
  humanHead(r, { brows: true });
  helmet(r, { color: HAN_BLACK, cloth: true, lift: 0, puff: 0.014, band: C.ngo, bandH: 0.026 });
  streamer(r, { from: [0, 0.9, -0.17], dir: [0, 1, -0.5], len: 0.12, width: 0.15, color: C.ngoDark });
}

/** Bao tên sau lưng, miệng bao chếch qua vai phải để tay phải rút tên. */
function backQuiver(r: HumanRig, color: number, iron: boolean): void {
  r.local('chest', [0.06, 0.55, -0.15], [-0.3, 0, -0.35], (s) => quiver(s, color, { iron }));
}

type Style = 'spear' | 'chop' | 'bow' | 'crossbow';

interface Spec {
  style: Style;
  /** Có khiên ở tay trái. */
  shield?: boolean;
  /** Vũ khí nặng (rìu lớn): bổ chậm hơn, ngả người nhiều hơn. */
  heavy?: boolean;
  /** Vũ khí ngắn (kiếm): đi thì cầm chúc xuống thay vì vác vai. */
  short?: boolean;
  /** Bắn thì quỳ một gối (lính nỏ của ta). */
  kneel?: boolean;
  /** Xương thêm ngoài thân người (mũ rơi được, ấn ôm được...). */
  bones?: Record<string, BoneDef<string>>;
  draw: (r: HumanRig, tier: number) => void;
  /** Đặt thêm sau tư thế chung, khi đồ đã vào tay (gọi lại `gripHands` nếu đổi tay). */
  after?: (b: Bones<string>, a: Act) => void;
}

const SPECS: Record<SoldierKind, Spec> = {
  giao: {
    style: 'spear',
    shield: true,
    draw: (r, tier) => {
      // Lính khiên: dùi điện cán dài, khiên năng lượng lục giác ở cẳng tay trái.
      lacViet(r, true, tier);
      r.local('hand', GRIP_R, null, (s) => dungDien(s, tier));
      r.local('armL', [-0.2, 0.39, 0.06], null, (s) => khienNangLuong(s, tier));
    },
  },
  cung: {
    style: 'bow',
    draw: (r, tier) => {
      // Xạ thủ: cung năng lượng, tên sáng, pin đeo lưng; bậc 1 giáp ngực nhẹ, bậc 3 viền vàng.
      lacViet(r, false, tier);
      if (tier >= 1) armor(r, { color: TA_GIAP, trim: tier >= 3 ? C.gold : TA_TOI, y0: 0.43, y1: 0.575, thick: 0.014 });
      r.local('handL', GRIP_L, null, (s) => cungNangLuong(s, tier));
      r.local('hand', GRIP_R, null, tenNangLuong);
      pinLung(r, tier);
    },
  },
  no: {
    style: 'crossbow',
    kneel: true,
    draw: (r, tier) => {
      // Pháo thủ: áo giáp sẫm, mũ trụ che má có kính sáng, súng ray, pin đeo lưng; quỳ một gối khi bắn.
      humanBody(r, { cloth: TA_QUAN, pattern: false, top: TA_GIAP, sleeves: TA_AO, legs: TA_QUAN, belt: TA_TOI, greaves: TA_TOI, wristband: TA_TOI });
      humanHead(r);
      helmet(r, { color: TA_GIAP, band: tier >= 3 ? C.gold : TA_TOI, bandH: 0.03, cheek: 0.05, guard: TA_GIAP, brow: TA_SANG });
      r.local('hand', GRIP_R, null, (s) => sungRay(s, tier));
      pinLung(r, tier);
    },
  },
  giaoAn: {
    style: 'chop',
    draw: (r) => {
      anSoldier(r);
      r.local('hand', GRIP_R, null, daoRua);
    },
  },
  cungAn: {
    style: 'bow',
    draw: (r) => {
      anSoldier(r);
      r.local('handL', GRIP_L, null, (s) => cungGiac(s, QUA_DEN, 0xff4a3a));
      r.local('hand', GRIP_R, null, (s) => tenGiac(s, 0xff4a3a));
    },
  },
  phoTuong: {
    style: 'chop',
    heavy: true,
    draw: (r) => {
      // Thuyền phó Quạ Đen: áo khoác đen dài, giáp ngực đen viền đỏ, giáp vai gai, áo choàng đỏ, mặt nạ mỏ quạ, mũ trụ
      // đen chùm lông quạ đen, rìu lớn.
      humanBody(r, { legs: 0x3a3438, cloth: QUA_DEN, pattern: false, long: true, top: QUA_DEN, sleeves: QUA_DEN, belt: QUA_DO, greaves: 0x3a3438, wristband: QUA_DO });
      armor(r, { color: 0x3a3438, trim: QUA_DO, y0: 0.4, y1: 0.585 });
      cloak(r, { color: QUA_DO, trim: QUA_DEN, clasp: C.thep, hem: 0.12 });
      pauldrons(r, { color: QUA_DEN, trim: QUA_DO, layers: 2, size: 1.1, spike: C.thep });
      humanHead(r, { brows: true, beard: C.hair, beardLen: 0.12 });
      matNaQua(r);
      helmet(r, { color: QUA_DEN, band: QUA_DO, neck: 0.07, top: { kind: 'tube', color: QUA_DEN, h: 0.05 }, tuft: { color: FEATHER_BLACK, len: 0.38, lean: 0.55, r: 0.042 } });
      r.local('hand', GRIP_R, null, (s) => riuMay(s, 0xff4a3a));
    },
  },
  linhTrieu: {
    style: 'chop',
    shield: true,
    short: true,
    draw: (r) => {
      trieuSoldier(r);
      // Khiên chống bạo động chữ nhật tím than, ô kính, viền đèn tím; dùi cui điện.
      r.local('armL', [-0.2, 0.4, 0.07], null, (s) => {
        s.plain.box(0.32, 0.46, 0.035, HD_GIAP, 0, 0, 0);
        s.band.box(0.2, 0.1, 0.045, 0x8a7aa8, 0, 0.12, 0);
        s.glow.box(0.33, 0.015, 0.04, HD_TIM, 0, -0.2, 0);
      });
      r.local('hand', GRIP_R, null, (s) => {
        s.plain.cyl(0.02, 0.02, 0.42, 0x1e1a24, 0, 0.16, 0, undefined, 6);
        s.glow.cyl(0.024, 0.024, 0.08, HD_TIM, 0, 0.36, 0, undefined, 6);
      });
    },
  },
  // Thủy quân Nam Hán ở map dã ngoại Bạch Đằng: dáng thủy binh Triệu, áo tím than viền đỏ sẫm.
  linhNamHan: {
    style: 'spear',
    draw: (r) => {
      // Lính thủy: áo ngắn tím than, khăn đỏ sẫm quấn đầu, giáo ngắn.
      humanBody(r, { cloth: C.namHan, top: C.namHan, belt: C.namHanRed, armband: C.bronze });
      humanHead(r, { brows: true });
      hairCap(r);
      headband(r, C.namHanRed);
      streamer(r, { from: [0.06, 0.8, -0.2], dir: [0.35, -1, -0.5], len: 0.15, width: 0.032, color: C.namHanRed });
      r.local('hand', GRIP_R, null, (s) => spear(s, 1, 1.05));
    },
  },
  cungNamHan: {
    style: 'bow',
    draw: (r) => {
      // Cung thuyền: nón rộng vành tím than viền đỏ, áo tím, cung dài.
      humanBody(r, { cloth: C.namHanDark, top: C.namHan, belt: C.namHanRed });
      humanHead(r, { brows: true });
      hairCap(r);
      hat(r, { kind: 'wide', color: C.namHanDark, trim: C.namHanRed, y: 0.9, r: 0.31, h: 0.15 });
      r.local('handL', GRIP_L, null, (s) => bow(s));
      r.local('hand', GRIP_R, null, (s) => arrow(s));
      backQuiver(r, C.namHanRed, false);
    },
  },
  riuNamHan: {
    style: 'chop',
    heavy: true,
    draw: (r) => {
      // Lính rìu: giáp mây đan nhiều tầng trên áo tím, mũ mây đai đỏ sẫm, đại rìu.
      humanBody(r, { cloth: C.namHan, top: RATTAN, belt: C.namHanRed, greaves: RATTAN_DARK, sleeves: C.namHan });
      armor(r, { color: RATTAN, trim: C.namHanRed, rows: 3, thick: 0.022, y0: 0.39, y1: 0.59 });
      pauldrons(r, { color: RATTAN, trim: C.namHanRed, layers: 2, size: 1.15 });
      humanHead(r, { brows: true });
      helmet(r, { color: RATTAN, band: C.namHanRed, bandH: 0.03, ridge: RATTAN_DARK, puff: 0.022 });
      r.local('hand', GRIP_R, null, bigAxe);
    },
  },
  // Quân Tống ở map dã ngoại sông Như Nguyệt: lính thương, nỏ thủ, giáp sĩ.
  linhTong: {
    style: 'spear',
    draw: (r) => {
      // Lính thương: giáp lá sắt, thương dài tua đỏ thẫm.
      tongSoldier(r, true);
      r.local('hand', GRIP_R, null, (s) => {
        spear(s, 2, 1.5);
        s.plain.cone(0.045, 0.12, C.tongRed, 0, 1.12, 0, [Math.PI, 0, 0], 7);
      });
    },
  },
  noTong: {
    style: 'crossbow',
    draw: (r) => {
      // Nỏ thủ: giáp da đen, nỏ lớn (thần tý nỏ), bao tên đỏ thẫm.
      tongSoldier(r, false);
      r.local('hand', GRIP_R, null, (s) => crossbowParts(s, false, 0.95));
      backQuiver(r, C.tongRed, true);
    },
  },
  giapTong: {
    style: 'chop',
    shield: true,
    short: true,
    draw: (r) => {
      // Giáp sĩ: giáp lá sắt đen phủ tới gối viền đỏ thẫm, giáp vai, mũ sắt chóp tua đỏ; khiên chữ nhật đen viền đỏ; đao vòng.
      humanBody(r, {
        legs: C.tongDark,
        cloth: C.hanIronDark,
        pattern: false,
        long: true,
        top: C.hanIronDark,
        sleeves: C.tong,
        belt: C.tongRed,
        greaves: C.tongDark,
        wristband: C.tongDark,
      });
      skirtArmor(r, { color: C.hanIronDark, trim: C.tongRed, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIronDark, trim: C.tongRed, rows: 3, y0: 0.4, y1: 0.59 });
      pauldrons(r, { color: C.hanIronDark, trim: C.tongRed, layers: 2 });
      humanHead(r, { brows: true });
      helmet(r, {
        color: C.hanIronDark,
        band: C.tongRed,
        neck: 0.1,
        cheek: 0.09,
        guard: C.hanIronDark,
        guardTrim: C.tongRed,
        top: { kind: 'tube', color: C.tongDark, h: 0.05 },
        tuft: { color: C.tongRed, len: 0.13, lean: 0.1, r: 0.03 },
      });
      r.local('armL', [-0.21, 0.38, 0.07], null, (s) => {
        s.plain.box(0.38, 0.56, 0.03, C.tongRed, 0, 0, 0);
        s.plain.box(0.32, 0.5, 0.04, C.tongDark, 0, 0, 0);
        s.plain.sphere(0.055, C.bronzeLight, 0, 0, 0.03, [1, 1, 0.6], 8);
      });
      r.local('hand', GRIP_R, null, daoVong);
    },
  },
  noTrieu: {
    style: 'crossbow',
    draw: (r) => {
      trieuSoldier(r);
      r.local('hand', GRIP_R, null, (s) => sungGiac(s, 0.9, 0x1e1a24, HD_TIM));
    },
  },
  // Thủy binh Triệu đội lốt cướp sông.
  linhThuy: {
    style: 'spear',
    draw: (r) => {
      // Lính đổ bộ Hắc Diệu: áo phao chiến thuật tím than, khăn tím quấn đầu, kính lặn, giáo điện ngắn.
      humanBody(r, { legs: HD_AO, cloth: HD_AO, pattern: false, top: HD_GIAP, belt: 0x1e1a24, wristband: 0x1e1a24 });
      humanHead(r, { brows: true });
      hairCap(r);
      headband(r, HD_TIM);
      r.on('head').glow.box(0.24, 0.04, 0.02, 0x8fe0ff, 0, 0.78, 0.21);
      r.local('hand', GRIP_R, null, (s) => {
        s.plain.cyl(0.018, 0.018, 1.05, 0x1e1a24, 0, 0.27, 0, undefined, 6);
        s.glow.sphere(0.04, HD_TIM, 0, 0.88, 0, [1, 2.2, 0.5], 8);
      });
    },
  },
  cungThuyen: {
    style: 'bow',
    draw: (r) => {
      // Xạ thủ tàu Hắc Diệu: mũ rộng vành tím than, áo ngắn sẫm, cung máy dây tím.
      humanBody(r, { legs: HD_AO, cloth: HD_AO, pattern: false, top: HD_AO, belt: 0x1e1a24 });
      humanHead(r, { brows: true });
      hairCap(r);
      hat(r, { kind: 'wide', color: 0x1e1a24, trim: HD_TIM, y: 0.9, r: 0.31, h: 0.15 });
      r.local('handL', GRIP_L, null, (s) => cungGiac(s, 0x1e1a24, HD_TIM));
      r.local('hand', GRIP_R, null, (s) => tenGiac(s, HD_TIM));
    },
  },
  linhRiu: {
    style: 'chop',
    heavy: true,
    draw: (r) => {
      // Lính giáp nặng Hắc Diệu: giáp tấm dày nhiều lớp phủ ngực và vai, mũ trụ kín kính tím, rìu lớn.
      humanBody(r, { legs: HD_AO, cloth: HD_AO, pattern: false, top: HD_GIAP, belt: 0x1e1a24, greaves: HD_GIAP });
      armor(r, { color: HD_GIAP, trim: 0x1e1a24, rows: 3, thick: 0.022, y0: 0.39, y1: 0.59 });
      pauldrons(r, { color: HD_GIAP, trim: 0x1e1a24, layers: 2, size: 1.15 });
      humanHead(r, { brows: true });
      helmet(r, { color: HD_GIAP, band: 0x1e1a24, bandH: 0.03, ridge: 0x1e1a24, puff: 0.022, cheek: 0.08, brow: HD_TIM });
      r.local('hand', GRIP_R, null, (s) => riuMay(s, HD_TIM));
    },
  },
  tuongThuy: {
    style: 'chop',
    heavy: true,
    draw: (r) => {
      // Tướng thủy binh Triệu (trùm cửa sông): giáp đen viền vàng to bản, giáp vai hai tầng, đai đỏ chéo ngực,
      // áo choàng đỏ viền vàng, mũ trụ đen chùm lông chim đen, râu đen, đao dài.
      humanBody(r, {
        legs: C.trieuCloth,
        cloth: ARMOR_BLACK,
        long: true,
        top: ARMOR_BLACK,
        sleeves: C.trieuCloth,
        belt: C.gold,
        armband: C.gold,
        greaves: ARMOR_BLACK,
        bracer: ARMOR_BLACK,
        bracerTrim: C.gold,
        hem: C.gold,
      });
      // Vạt giáp đùi hai bên và vạt trước, viền vàng.
      skirtArmor(r, { color: ARMOR_BLACK, trim: C.gold, rows: 2, to: 0.2, panels: [0, Math.PI, Math.PI / 2], half: 0.42 });
      // Giáp ngực đen nhiều lớp vảy viền vàng, đai đỏ chéo trước ngực.
      armor(r, { color: ARMOR_BLACK, trim: C.gold, rows: 3, scales: true, thick: 0.022, y0: 0.39, y1: 0.6 });
      sash(r, { color: C.trieuRed, side: 1, width: 0.06, thick: 0.04 });
      // Giáp vai hai tầng đen viền vàng; áo choàng đỏ viền vàng.
      pauldrons(r, { color: ARMOR_BLACK, trim: C.gold, layers: 2, size: 1.2 });
      cloak(r, { color: C.trieuRed, trim: C.gold, clasp: C.gold, hem: 0.1 });
      // Mặt dữ, ria và râu đen; mũ trụ đen vành vàng, che gáy, tấm vàng trước trán, chùm lông chim đen.
      humanHead(r, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.1 });
      helmet(r, { color: ARMOR_BLACK, band: C.gold, neck: 0.1, guard: ARMOR_BLACK, guardTrim: C.gold, brow: C.gold, top: { kind: 'knob', color: C.gold } });
      plumes(r, [FEATHER_BLACK, ARMOR_BLACK], { count: 7, len: 0.46, y: 0.98, z: -0.08 });
      r.local('hand', GRIP_R, null, longDao);
    },
  },
  // Quân Đường ở map dã ngoại Núi Vệ: lính giáo, nỏ thủ, giáp sĩ.
  linhDuong: {
    style: 'spear',
    draw: (r) => {
      // Lính giáo: giáp sắt hai hộ tâm, mâu dài có tua lục.
      duongSoldier(r, true);
      r.local('hand', GRIP_R, null, (s) => {
        spear(s, 2, 1.5);
        s.plain.cone(0.045, 0.12, C.duongQuan, 0, 1.12, 0, [Math.PI, 0, 0], 7);
      });
    },
  },
  noDuong: {
    style: 'crossbow',
    draw: (r) => {
      // Nỏ thủ: áo lục không giáp, nỏ lớn, bao tên lục sẫm.
      duongSoldier(r, false);
      r.local('hand', GRIP_R, null, (s) => crossbowParts(s, false, 0.92));
      backQuiver(r, C.duongQuanDark, true);
    },
  },
  giapDuong: {
    style: 'chop',
    shield: true,
    short: true,
    draw: (r) => {
      // Giáp sĩ: giáp lá sắt phủ tới gối, hộ tâm sáng, giáp vai, mũ sắt chóp tua lục; khiên tròn sơn lục viền sắt; đao vòng.
      humanBody(r, {
        legs: C.duongQuanDark,
        cloth: C.hanIron,
        pattern: false,
        long: true,
        top: C.hanIron,
        sleeves: C.duongQuan,
        belt: C.duongQuanDark,
        greaves: C.hanIronDark,
        wristband: C.hanIronDark,
      });
      skirtArmor(r, { color: C.hanIron, trim: C.duongQuanDark, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIron, trim: C.duongQuanDark, rows: 3, y0: 0.4, y1: 0.59 });
      chestDisc(r, { color: C.bronzeLight, r: 0.045, y: 0.51, thick: 0.02, rim: C.hanIronDark });
      pauldrons(r, { color: C.hanIron, trim: C.duongQuanDark, layers: 2 });
      humanHead(r, { brows: true });
      helmet(r, {
        color: C.hanIron,
        band: C.duongQuanDark,
        neck: 0.1,
        cheek: 0.09,
        guard: C.hanIron,
        guardTrim: C.duongQuanDark,
        top: { kind: 'tube', color: C.duongQuanDark, h: 0.05 },
        tuft: { color: C.duongQuan, len: 0.13, lean: 0.1, r: 0.03 },
      });
      r.local('armL', [-0.21, 0.38, 0.07], null, (s) => {
        s.plain.cyl(0.24, 0.24, 0.035, C.hanIronDark, 0, 0, 0, [Math.PI / 2, 0, 0], 14);
        s.plain.cyl(0.21, 0.21, 0.045, C.duongQuan, 0, 0, 0, [Math.PI / 2, 0, 0], 14);
        s.plain.sphere(0.055, C.bronzeLight, 0, 0, 0.03, [1, 1, 0.6], 8);
      });
      r.local('hand', GRIP_R, null, daoVong);
    },
  },
  // Quân Lương ở map dã ngoại Đầm Dạ Trạch: lính khiên, nỏ thủ, giáp sĩ.
  linhLuong: {
    style: 'chop',
    shield: true,
    short: true,
    draw: (r) => {
      luongSoldier(r);
      // Khiên chữ nhật sơn vàng đất, lòng nâu sẫm viền đồng; kiếm thẳng.
      r.local('armL', [-0.2, 0.4, 0.07], null, (s) => {
        s.plain.box(0.32, 0.46, 0.035, C.luong, 0, 0, 0);
        s.plain.box(0.24, 0.36, 0.045, C.luongDark, 0, 0, 0);
        s.plain.box(0.34, 0.04, 0.042, C.bronze, 0, 0.18, 0);
        s.plain.box(0.34, 0.04, 0.042, C.bronze, 0, -0.18, 0);
      });
      r.local('hand', GRIP_R, null, (s) => sword(s));
    },
  },
  noLuong: {
    style: 'crossbow',
    draw: (r) => {
      // Nỏ thủ: giáp da che ngực, nỏ lớn, bao tên nâu sau lưng.
      luongSoldier(r);
      armor(r, { color: LEATHER, trim: C.luongDark, rows: 3, y0: 0.4, y1: 0.585 });
      r.local('hand', GRIP_R, null, (s) => crossbowParts(s, false, 0.9));
      backQuiver(r, C.luongDark, false);
    },
  },
  giapLuong: {
    style: 'chop',
    shield: true,
    short: true,
    draw: (r) => {
      // Giáp sĩ: giáp lá sắt phủ tới gối, giáp vai, mũ sắt chóp tua vàng; khiên sơn vàng đất viền đen; đao vòng.
      humanBody(r, {
        legs: C.luongDark,
        cloth: C.hanIron,
        pattern: false,
        long: true,
        top: C.hanIron,
        sleeves: C.luong,
        belt: C.luongDark,
        greaves: C.hanIronDark,
        wristband: C.hanIronDark,
      });
      skirtArmor(r, { color: C.hanIron, trim: C.luongDark, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIron, trim: C.luongDark, rows: 3, y0: 0.4, y1: 0.59 });
      pauldrons(r, { color: C.hanIron, trim: C.luongDark, layers: 2 });
      humanHead(r, { brows: true });
      helmet(r, {
        color: C.hanIron,
        band: C.luongDark,
        neck: 0.1,
        cheek: 0.09,
        guard: C.hanIron,
        guardTrim: C.luongDark,
        top: { kind: 'tube', color: C.luongDark, h: 0.05 },
        tuft: { color: C.luong, len: 0.13, lean: 0.1, r: 0.03 },
      });
      r.local('armL', [-0.21, 0.38, 0.07], null, (s) => {
        s.plain.box(0.38, 0.56, 0.03, HAN_BLACK, 0, 0, 0);
        s.plain.box(0.32, 0.5, 0.04, C.luong, 0, 0, 0);
        s.plain.box(0.32, 0.03, 0.046, HAN_BLACK, 0, 0.12, 0);
        s.plain.box(0.32, 0.03, 0.046, HAN_BLACK, 0, -0.12, 0);
        s.plain.sphere(0.055, C.bronze, 0, 0, 0.03, [1, 1, 0.6], 8);
      });
      r.local('hand', GRIP_R, null, daoVong);
    },
  },
  // Quân Ngô ở map dã ngoại Núi Nưa: lính giáo, nỏ thủ, giáp sĩ.
  linhNgo: {
    style: 'spear',
    draw: (r) => {
      // Lính giáo: giáp da, giáo sắt dài có cờ đuôi nheo xanh.
      ngoSoldier(r, LEATHER, C.woodDark);
      r.local('hand', GRIP_R, null, (s) => {
        spear(s, 1, 1.45);
        s.plain.box(0.02, 0.12, 0.2, C.ngo, 0, 0.95, -0.1);
      });
    },
  },
  noNgo: {
    style: 'crossbow',
    draw: (r) => {
      // Nỏ thủ: giáp lá sắt, nỏ lớn; bao tên xanh sẫm sau lưng.
      ngoSoldier(r, C.hanIron, C.hanIronDark);
      r.local('hand', GRIP_R, null, (s) => crossbowParts(s, false, 0.92));
      backQuiver(r, C.ngoDark, true);
    },
  },
  giapNgo: {
    style: 'chop',
    shield: true,
    short: true,
    draw: (r) => {
      // Giáp sĩ: giáp lá sắt phủ tới gối, giáp vai, mũ sắt chóp tua xanh; khiên chữ nhật sơn xanh viền đen; đao vòng.
      humanBody(r, {
        legs: C.ngoDark,
        cloth: C.hanIron,
        pattern: false,
        long: true,
        top: C.hanIron,
        sleeves: C.ngo,
        belt: C.ngoDark,
        greaves: C.hanIronDark,
        wristband: C.hanIronDark,
      });
      skirtArmor(r, { color: C.hanIron, trim: C.ngoDark, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIron, trim: C.ngoDark, rows: 3, y0: 0.4, y1: 0.59 });
      pauldrons(r, { color: C.hanIron, trim: C.ngoDark, layers: 2 });
      humanHead(r, { brows: true });
      helmet(r, {
        color: C.hanIron,
        band: C.ngoDark,
        neck: 0.1,
        cheek: 0.09,
        guard: C.hanIron,
        guardTrim: C.ngoDark,
        top: { kind: 'tube', color: C.ngoDark, h: 0.05 },
        tuft: { color: C.ngo, len: 0.13, lean: 0.1, r: 0.03 },
      });
      r.local('armL', [-0.21, 0.38, 0.07], null, (s) => {
        s.plain.box(0.38, 0.56, 0.03, HAN_BLACK, 0, 0, 0);
        s.plain.box(0.32, 0.5, 0.04, C.ngo, 0, 0, 0);
        s.plain.box(0.32, 0.03, 0.046, HAN_BLACK, 0, 0.12, 0);
        s.plain.box(0.32, 0.03, 0.046, HAN_BLACK, 0, -0.12, 0);
        s.plain.sphere(0.055, C.gold, 0, 0, 0.03, [1, 1, 0.6], 8);
      });
      r.local('hand', GRIP_R, null, daoVong);
    },
  },
  // Chương 5: quân Hán áo đỏ son.
  linhHan: {
    style: 'spear',
    draw: (r) => {
      // Lính kích: giáp lá sắt, kích sắt lưỡi ngang.
      hanSoldier(r, VC_TRANG, 0x5a6068);
      r.local('hand', GRIP_R, null, kich);
    },
  },
  noHan: {
    style: 'crossbow',
    draw: (r) => {
      // Nỏ thủ: giáp da, nỏ lớn lẫy đồng, đứng bắn; bao tên đỏ sẫm sau lưng.
      hanSoldier(r, VC_XAM, 0x5a6068);
      r.local('hand', GRIP_R, null, (s) => sungGiac(s, 0.95, VC_TRANG, 0xff2a2a));
    },
  },
  giapHan: {
    style: 'chop',
    shield: true,
    short: true,
    draw: (r) => {
      // Người máy giáp nặng Vô Cực: giáp trắng phủ tới gối sọc đỏ, giáp vai hai lớp, mũ kín khe mắt đỏ; khiên năng lượng
      // chữ nhật trắng mặt đỏ; đao vòng.
      hanSoldier(r, VC_TRANG, 0x5a6068);
      skirtArmor(r, { color: VC_TRANG, trim: VC_DO, rows: 2, to: 0.12 });
      pauldrons(r, { color: VC_TRANG, trim: VC_DO, layers: 2 });
      r.local('armL', [-0.21, 0.38, 0.07], null, (s) => {
        s.plain.box(0.38, 0.56, 0.03, VC_TRANG, 0, 0, 0);
        s.band.box(0.3, 0.46, 0.04, 0x8a3038, 0, 0, 0);
        s.glow.box(0.3, 0.02, 0.046, 0xff2a2a, 0, 0.12, 0);
        s.glow.box(0.3, 0.02, 0.046, 0xff2a2a, 0, -0.12, 0);
      });
      r.local('hand', GRIP_R, null, daoVong);
    },
  },
  // Nghĩa binh của Hai Bà: dân làng theo khởi nghĩa, không giáp.
  nghiaBinh: {
    style: 'spear',
    draw: (r) => {
      // Dân quân (Đất Việt 2350): áo công nhân xanh xám, quần dài, khăn đỏ vấn đầu, cầm thanh thép đầu sáng.
      humanBody(r, { cloth: 0x3a4450, pattern: false, top: 0x5a6a7a, sleeves: 0x5a6a7a, legs: 0x3a4450, belt: TA_TOI, collar: C.red });
      humanHead(r);
      khan(r, { color: C.red, roll: 0xa83030, rolls: 2, knot: true, tails: 0.12 });
      r.local('hand', GRIP_R, null, (s) => dungDien(s, 0, 1.2));
    },
  },
  // Thái thú Tô Định: trùm màn 36.
  toDinh: {
    style: 'chop',
    short: true,
    bones: {
      hat: { parent: 'head', at: TO_DINH_HAT },
      seal: { parent: 'chest', at: TO_DINH_SEAL },
    },
    draw: (r) => {
      // Quan phục đen dài tới chân, gấu và cổ giao lĩnh viền đỏ, tay áo rộng viền đỏ, đai đỏ thắt dưới bụng phệ.
      humanBody(r, {
        build: 'belly',
        legs: C.quanPhuc,
        cloth: C.quanPhuc,
        pattern: false,
        long: true,
        top: C.quanPhuc,
        sleeves: C.quanPhuc,
        wideSleeves: true,
        belt: C.hanRedDark,
        hem: C.hanRed,
        collar: C.hanRed,
        cuff: C.hanRed,
      });
      // Mặt quan: mày rậm, ria mép, râu dê.
      humanHead(r, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.09 });
      hairCap(r);
      // Mũ quan cao (xương riêng, rơi khi bỏ chạy): mũ đen, tấm dựng ngả ra sau, ống ngang, trâm vàng, dây đỏ quai mũ.
      helmet(r, { color: C.quanPhuc, cloth: false, lift: 0.04, puff: 0.016, band: C.quanPhuc, bandH: 0.05, bone: 'hat' });
      streamer(r, { from: [0, 0.93, -0.13], dir: [0, 1, -0.32], len: 0.2, width: 0.16, color: C.quanPhuc, bone: 'hat' });
      for (const s of [-1, 1]) streamer(r, { from: [s * 0.2, 0.8, 0.02], dir: [s * 0.1, -1, 0.15], len: 0.12, width: 0.014, color: C.hanRed, bone: 'hat' });
      const rig = r as unknown as RigBuilder<string>;
      const hatBone = rig.on('hat').plain;
      hatBone.cyl(0.05, 0.05, 0.16, C.quanPhuc, 0, 1.12, -0.11, [0, 0, Math.PI / 2], 10);
      hatBone.cyl(0.011, 0.011, 0.36, C.gold, 0, 0.99, -0.07, [0, 0, Math.PI / 2], 6);
      for (const s of [-1, 1]) hatBone.sphere(0.024, C.gold, s * 0.18, 0.99, -0.07, [1, 1, 1], 8);
      // Ấn vàng núm rùa, dây thao đỏ, đeo trước bụng bên trái (xương riêng, ôm vào bụng khi bỏ chạy).
      rig.local('seal', TO_DINH_SEAL, null, (s) => {
        s.plain.box(0.016, 0.1, 0.012, C.hanRed, 0, 0.07, -0.01);
        s.plain.box(0.075, 0.06, 0.075, C.gold, 0, 0, 0);
        s.plain.sphere(0.026, C.goldDark, 0, 0.04, 0, [1.2, 0.7, 1.4], 6);
        s.plain.cone(0.022, 0.09, C.hanRed, 0, -0.07, 0, [Math.PI, 0, 0], 5);
      });
      r.local('hand', GRIP_R, null, (s) => sword(s, 0.62, C.gold));
    },
    after: (bones, a) => {
      const b = bones as unknown as Human;
      hide(bones.hat, !!a.flee);
      if (!a.flee || a.act === 'dead') return;
      // Bỏ chạy: đã vứt kiếm, hai tay ôm ấn trước bụng, chúi người, ngoái đầu nhìn lại.
      const sw = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
      b.armR.rotation.set(-1.0 + 0.08 * sw, 0, -0.38);
      b.armL.rotation.set(-1.0 - 0.08 * sw, 0, 0.38);
      b.chest.rotation.set(0.28, -0.1 * sw, 0);
      b.head.rotation.set(-0.15, 0.55 + 0.1 * sw, 0);
      hide(b.hand, true);
      gripHands(b);
      bones.seal.position.addVectors(b.hand.position, b.handL.position).multiplyScalar(0.5);
      bones.seal.position.z += 0.035;
    },
  },
};

// ---------- Động tác ----------

/** Bốn động tác của một loại vũ khí: đứng nghỉ, cầm khi đi, đánh, rơi khi ngã. */
interface Moves {
  rest(b: Human, spec: Spec): void;
  carry(b: Human, sw: number, spec: Spec): void;
  fight(b: Human, k: number | undefined, spec: Spec): void;
  drop(b: Human, f: number): void;
}

/** Khiên đưa ra che trước bụng. */
function shieldUp(b: Human, e = 0): void {
  b.armL.rotation.set(lerp(-0.95, -0.6, e), 0, lerp(-0.1, -0.3, e));
}

const MOVES: Record<Style, Moves> = {
  spear: {
    // Đứng: giáo dựng bên phải, khiên che bụng. Đi: vác giáo ngả về trước.
    rest: (b) => {
      b.armL.rotation.set(-0.45, 0, -0.28);
      b.hand.rotation.set(0.06, 0, -0.06);
    },
    carry: (b, sw) => {
      b.armL.rotation.set(-0.45 - 0.3 * sw, 0, -0.28);
      b.armR.rotation.x = -0.15 + 0.2 * sw;
      b.hand.rotation.set(0.35, 0, -0.06);
    },
    // Thế thủ: chân trái trước, vai trái và khiên đưa ra, giáo kẹp ngang hông chĩa tới.
    // Đâm: lao người tới, xoay vai phải lên, duỗi thẳng tay, giáo nằm ngang.
    fight: (b, k) => {
      const e = strikeCurve(k);
      stance(b, lerp(0.3, 0.55, e), lerp(0.28, 0.45, e));
      b.hips.position.z += 0.06 * e;
      b.hips.rotation.y = lerp(0.15, -0.1, e);
      b.chest.rotation.set(lerp(0.12, 0.32, e), lerp(0.3, -0.3, e), 0);
      const face = -b.chest.rotation.y - b.hips.rotation.y;
      b.head.rotation.set(lerp(-0.1, -0.28, e), face, 0);
      b.armR.rotation.set(lerp(-0.4, -1.35, e), 0, lerp(0.18, 0.05, e));
      shieldUp(b, e);
      b.hand.rotation.set(lerp(1.35, 1.57, e), face, 0);
    },
    drop: (b, f) => b.hand.rotation.set(lerp(0.06, -0.9, f), 0, -0.06),
  },
  chop: {
    rest: (b, spec) => {
      if (spec.shield) b.armL.rotation.set(-0.45, 0, -0.28);
      // Cán dài nghiêng ra ngoài cho lưỡi khỏi che mặt.
      b.hand.rotation.set(spec.short ? 0.25 : 0.08, 0, spec.short ? -0.06 : -0.25);
    },
    // Đi: vũ khí cán dài vác vai, kiếm cầm chúc xuống.
    carry: (b, sw, spec) => {
      if (spec.shield) b.armL.rotation.set(-0.45 - 0.3 * sw, 0, -0.28);
      if (spec.short) b.hand.rotation.set(0.6, 0, -0.1);
      else {
        b.armR.rotation.x = -0.7 + 0.1 * sw;
        b.hand.rotation.set(-0.75, 0, -0.1);
      }
    },
    // Thủ: giơ cao vũ khí quá đầu, lưỡi ngả ra sau, người hơi ngả. Bổ: vụt xuống trước mặt, lao người tới.
    fight: (b, k, spec) => {
      const e = spec.heavy ? strikeCurve(k, 0.3, 0.5) : strikeCurve(k, 0.22, 0.4);
      stance(b, lerp(0.25, 0.5, e), lerp(0.25, 0.4, e));
      b.hips.position.z += 0.05 * e;
      b.chest.rotation.set(lerp(-0.08, spec.heavy ? 0.45 : 0.35, e), lerp(0.25, -0.25, e), 0);
      b.head.rotation.set(lerp(0.05, -0.3, e), -b.chest.rotation.y, 0);
      b.armR.rotation.set(lerp(-3.0, -1.0, e), 0, lerp(0.15, 0.05, e));
      b.hand.rotation.set(lerp(-0.9, spec.short ? 1.6 : 1.9, e), 0, 0);
      if (spec.shield) shieldUp(b, e);
      else b.armL.rotation.set(lerp(-0.6, -0.2, e), 0, -0.3);
    },
    drop: (b, f) => b.hand.rotation.set(lerp(0.08, -1.0, f), 0, 0),
  },
  bow: {
    // Đứng, đi: cung cầm tay trái buông xuôi, tay phải không cầm tên.
    rest: (b) => {
      b.armL.rotation.set(-0.1, 0, -0.25);
      b.handL.rotation.set(0.1, 0, 0);
      hide(b.hand, true);
    },
    carry: (b) => {
      b.handL.rotation.set(0.1, 0, 0);
      hide(b.hand, true);
    },
    // Ngắm: đứng nghiêng, vai trái chĩa về giặc, tay trái đẩy cung, tay phải kéo dây tới má.
    // Bắn: buông dây (tay phải bật ra sau), với ra sau vai rút tên, lắp tên, kéo dây lại.
    fight: (b, k) => {
      const flick = k !== undefined && k < 0.25 ? Math.sin((Math.PI * k) / 0.25) : 0;
      const reach = k !== undefined && k > 0.2 && k < 0.7 ? Math.sin((Math.PI * (k - 0.2)) / 0.5) : 0;
      const yaw = k === undefined ? 0.9 : k < 0.5 ? lerp(0.9, 0.6, smooth(k, 0.1, 0.5)) : lerp(0.6, 0.9, smooth(k, 0.7, 1));
      stance(b, 0.2, 0.2);
      b.hips.rotation.y = yaw * 0.3;
      b.chest.rotation.y = yaw * 0.7;
      b.head.rotation.set(-0.05, -yaw, 0);
      b.armL.rotation.set(-1.5, -yaw, 0);
      b.handL.rotation.set(0, -yaw, 0.12);
      b.armR.rotation.set(lerp(-1.5, -2.9, reach), lerp(lerp(-yaw - 0.05, 0.6, flick), 0.3, reach), 0);
      b.hand.rotation.set(Math.PI / 2, -yaw, 0);
      hide(b.hand, k !== undefined && k < 0.55);
    },
    drop: (b, f) => {
      b.handL.rotation.set(lerp(0.1, -0.6, f), 0, 0);
      hide(b.hand, true);
    },
  },
  crossbow: {
    // Đứng, đi: nỏ cầm ngang thắt lưng, mũi chúc xuống.
    rest: (b) => {
      b.armR.rotation.set(-0.5, 0, 0.1);
      b.armL.rotation.set(-0.55, 0.45, 0);
      b.hand.rotation.set(0.5, 0, 0);
    },
    carry: (b, sw) => {
      b.armR.rotation.set(-0.5 + 0.1 * sw, 0, 0.1);
      b.armL.rotation.set(-0.55 - 0.1 * sw, 0.45, 0);
      b.hand.rotation.set(0.5, 0, 0);
    },
    // Ngắm: nâng nỏ ngang vai. Bắn: nỏ giật lên, rồi hạ xuống lên dây, lại nâng lên ngắm.
    fight: (b, k) => {
      const kick = k !== undefined && k < 0.3 ? Math.sin((Math.PI * k) / 0.3) : 0;
      const load = k !== undefined && k > 0.3 && k < 0.85 ? Math.sin((Math.PI * (k - 0.3)) / 0.55) : 0;
      stance(b, 0.22, 0.22);
      b.chest.rotation.set(0.05 - 0.1 * kick + 0.1 * load, 0.2, 0);
      b.head.rotation.set(-0.05, -0.2, 0);
      b.armR.rotation.set(-1.35 - 0.25 * kick + 0.9 * load, -0.1, 0.05);
      b.armL.rotation.set(-1.45 - 0.2 * kick + 0.8 * load, 0.35, 0);
      b.hand.rotation.set(-b.chest.rotation.x - 0.5 * kick + 0.9 * load, -0.2, 0);
    },
    drop: (b, f) => b.hand.rotation.set(lerp(0.5, 1.2, f), 0, 0),
  },
};

function poseSoldier(spec: Spec, b: Human, a: Act): void {
  beginPose(b, a.time);
  const moves = MOVES[spec.style];
  if (a.act === 'walk') moves.carry(b, walkCycle(b, a.phase ?? 0, a.stride ?? 0.5), spec);
  else if (a.act === 'fight') {
    moves.fight(b, a.strike, spec);
    if (spec.kneel) {
      // Quỳ một gối: chân trái co ra trước, chân phải quỳ ra sau, hông hạ thấp cho vững nỏ.
      b.legL.rotation.x = -1.25;
      b.legR.rotation.x = 0.45;
      b.hips.position.y = (b.hips.userData.rest as THREE.Vector3).y - KNEEL_DROP;
    }
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    fallPose(b, f);
    moves.drop(b, f);
  } else moves.rest(b, spec);
  gripHands(b);
  spec.after?.(b as unknown as Bones<string>, a);
}

/**
 * Hình của mỗi loại lính, mỗi bậc dựng một lần rồi dùng chung cho mọi lính cùng loại (trận có vài chục lính). Lính
 * bị gỡ thì hình trả khỏi GPU, lần vẽ sau three.js tự nạp lại.
 */
const shapes = new Map<string, RigShape<string>>();
function shapeOf(kind: SoldierKind, tier: number): RigShape<string> {
  const key = `${kind}:${tier}`;
  let shape = shapes.get(key);
  if (!shape) {
    const spec = SPECS[kind];
    const r = new RigBuilder<string>({ ...HUMAN, ...spec.bones }, DETAIL);
    spec.draw(r as unknown as HumanRig, tier);
    shape = r.build();
    shapes.set(key, shape);
  }
  return shape;
}

// ---------- Người cưỡi ----------

/** Người cưỡi voi, cưỡi ngựa hay đứng trên chiến xa. Khung xương người dời lên lưng thú (beasts.ts). */
export type RiderKind = 'lacTuong' | 'anXa' | 'daiTuong' | 'kyBinh' | 'trieuDa' | 'maVien' | 'lucDan' | 'tranBaTien' | 'duongTuHuc' | 'hoangThao' | 'quachQuy';

/** Chỗ buộc lá cờ lệnh của Mã Viện trên cán (tư thế gốc: tay trái buông, cán dựng đứng từ chỗ tay nắm). */
const MA_VIEN_FLAG: [number, number, number] = [GRIP_L[0], GRIP_L[1] + CO_LENH_TOP, GRIP_L[2]];

/**
 * Mã Viện: tay trái cầm cờ lệnh dựng đứng bên ngựa, lá cờ bay phần phật. `skill` (Lệnh nỏ) 0..1: rướn người giơ đại
 * đao chỉ thẳng về trước, tay trái giơ cờ lệnh quá đầu phất sang hai bên hai lượt, rồi hạ xuống.
 */
function poseMaVien(bones: Bones<string>, a: Act): void {
  const b = bones as unknown as Human;
  const cloth = bones.coLenh;
  if (a.act === 'dead') {
    cloth.rotation.y = 0.7 * (a.fall ?? 1);
    return;
  }
  const t = a.time ?? 0;
  const sway = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
  b.armL.rotation.set(-0.42 - 0.06 * sway, 0, -0.3);
  b.handL.rotation.set(0.1, 0, 0.14);
  let flap = 0.25 * Math.sin(t * 5.2) + 0.12 * sway;
  if (a.skill !== undefined) {
    const k = a.skill;
    const up = smooth(k, 0, 0.18) * (1 - smooth(k, 0.82, 1));
    const sweep = Math.sin(Math.PI * 4 * Math.min(Math.max((k - 0.15) / 0.65, 0), 1));
    b.chest.rotation.x = lerp(b.chest.rotation.x, 0.16, up);
    b.chest.rotation.y = lerp(b.chest.rotation.y, 0.12, up);
    b.head.rotation.set(lerp(b.head.rotation.x, -0.15, up), lerp(b.head.rotation.y, -0.12, up), 0);
    // Đao chếch lên chừng 35° cho khỏi trông như chĩa xuống đất khi nhìn từ trên cao.
    b.armR.rotation.set(lerp(b.armR.rotation.x, -2.0, up), lerp(b.armR.rotation.y, 0, up), lerp(b.armR.rotation.z, 0.12, up));
    b.hand.rotation.set(lerp(b.hand.rotation.x, 0.8, up), lerp(b.hand.rotation.y, 0, up), lerp(b.hand.rotation.z, 0, up));
    b.armL.rotation.set(lerp(b.armL.rotation.x, -2.75, up), 0, lerp(-0.3, -0.32 - 0.32 * sweep, up));
    b.handL.rotation.set(lerp(0.1, -0.05, up), 0, lerp(0.14, 0.75 * sweep, up));
    flap = lerp(flap, 0.85 * Math.sin(Math.PI * 9 * k), up);
  }
  cloth.rotation.y = flap;
  gripHands(b);
}

const RIDERS: Record<RiderKind, Spec> = {
  // Lạc tướng cưỡi voi: như giáo binh, cầm giáo mũi đồng, không khiên.
  lacTuong: {
    style: 'spear',
    draw: (r) => {
      lacViet(r, true);
      r.local('hand', GRIP_R, null, (s) => dungDien(s, 0));
    },
  },
  anXa: {
    style: 'chop',
    draw: (r) => {
      anSoldier(r);
      r.local('hand', GRIP_R, null, qua);
    },
  },
  // Đại tướng Ân: giáp đồng, áo choàng đỏ, mũ trụ đồng sáng chùm lông vàng cao, rìu đồng lớn.
  daiTuong: {
    style: 'chop',
    heavy: true,
    draw: (r) => {
      humanBody(r, { cloth: C.enemyCloth, top: C.bronzeDark, belt: C.bronzeLight, greaves: C.bronzeDark });
      armor(r, { color: C.bronzeDark, trim: C.bronzeLight, pattern: true, y0: 0.4, y1: 0.59 });
      cloak(r, { color: C.enemyRed, trim: C.bronzeDark, clasp: C.bronzeLight, hem: 0.14 });
      pauldrons(r, { color: C.bronzeDark, trim: C.bronzeLight, layers: 2, size: 1.1, spike: C.bronzeLight });
      humanHead(r, { brows: true });
      helmet(r, { color: C.bronzeLight, band: C.bronzeDark, neck: 0.06, guard: C.bronzeLight, guardTrim: C.bronzeDark, top: { kind: 'tube', color: C.bronzeDark, h: 0.06 }, tuft: { color: C.ember, len: 0.5, lean: 0.3, r: 0.045 } });
      r.local('hand', GRIP_R, null, bigAxe);
    },
  },
  // Kỵ binh Triệu: giáo dài có cờ đuôi nheo đỏ.
  kyBinh: {
    style: 'spear',
    draw: (r) => {
      trieuSoldier(r);
      r.local('hand', GRIP_R, null, (s) => {
        spear(s, 1, 1.5);
        s.plain.box(0.02, 0.12, 0.2, C.trieuRed, 0, 1.0, -0.1);
      });
    },
  },
  // Triệu Đà già: râu bạc dài, mày bạc, giáp vàng, mũ đen hai cánh chuồn viền vàng, áo choàng đỏ, kiếm dài.
  trieuDa: {
    style: 'chop',
    draw: (r) => {
      humanBody(r, { legs: C.trieuCloth, cloth: C.ink, long: true, top: C.gold, sleeves: C.trieuCloth, belt: C.gold, hem: C.gold, collar: C.trieuRed });
      armor(r, { color: C.gold, trim: C.goldDark, rows: 3, scales: true, y0: 0.4, y1: 0.59 });
      cloak(r, { color: C.trieuRed, trim: C.gold, clasp: C.gold, hem: 0.12 });
      pauldrons(r, { color: C.ink, trim: C.gold, size: 1.1 });
      // Mặt già: mày bạc, râu bạc dài.
      humanHead(r, { brows: true, browColor: C.beard, beard: C.beard, beardLen: 0.26, mustache: C.beard });
      // Mũ đen cao hai cánh chuồn viền vàng.
      helmet(r, { color: C.ink, lift: 0.1, puff: 0.02, band: C.gold, bandH: 0.04 });
      for (const s of [-1, 1]) streamer(r, { from: [s * 0.16, 0.98, -0.13], dir: [s, 0.12, -0.05], len: 0.3, width: 0.12, color: C.ink });
      r.local('hand', GRIP_R, null, (s) => sword(s, 0.9, C.gold));
    },
  },
  // Phục Ba tướng quân Mã Viện: lão tướng râu tóc bạc, giáp lá đồng đỏ, áo choàng đỏ son, mũ trụ đồng chùm lông đỏ,
  // đại đao; tay trái cầm cờ lệnh đen (xương riêng cho lá cờ bay).
  maVien: {
    style: 'chop',
    heavy: true,
    bones: { coLenh: { parent: 'handL', at: MA_VIEN_FLAG } },
    draw: (r) => {
      humanBody(r, {
        legs: C.hanRedDark,
        cloth: C.copper,
        pattern: false,
        long: true,
        top: C.copper,
        sleeves: C.hanRed,
        belt: C.gold,
        greaves: C.copperDark,
        wristband: C.copperDark,
      });
      // Vạt giáp lá đồng phủ tới gối, giáp ngực ba hàng lá, hộ tâm đồng vàng.
      skirtArmor(r, { color: C.copper, trim: C.copperDark, rows: 3, to: 0.12 });
      armor(r, { color: C.copper, trim: C.copperDark, rows: 3, y0: 0.4, y1: 0.59 });
      chestDisc(r, { color: C.gold, r: 0.05, y: 0.5, thick: 0.024, rim: C.goldDark, boss: C.goldDark });
      // Giáp vai đồng hai lớp viền vàng; áo choàng đỏ son viền vàng, buông qua lưng ngựa.
      pauldrons(r, { color: C.copper, trim: C.gold, layers: 2, size: 1.1 });
      cloak(r, { color: C.hanRed, trim: C.gold, clasp: C.gold, hem: 0.08 });
      // Mặt lão tướng: mày bạc rậm xếch, ria bạc, râu bạc dài chẻ hai chòm.
      humanHead(r, { blush: false, brows: true, browColor: C.beard, mustache: C.beard, beard: C.beard, beardLen: 0.3, beardSplit: true });
      // Mũ trụ đồng đỏ: vành vàng, che gáy, che má, tấm vàng trước trán, ống vàng cắm chùm lông đỏ cao.
      helmet(r, {
        color: C.copper,
        band: C.gold,
        neck: 0.1,
        cheek: 0.1,
        guard: C.copper,
        guardTrim: C.gold,
        brow: C.gold,
        top: { kind: 'tube', color: C.gold, h: 0.1 },
        tuft: { color: C.hanRed, len: 0.34, lean: 0.3, r: 0.042 },
      });
      r.local('hand', GRIP_R, null, daiDao);
      r.local('handL', GRIP_L, null, coLenhCan);
      (r as unknown as RigBuilder<string>).local('coLenh', MA_VIEN_FLAG, null, coLenhLa);
    },
    after: poseMaVien,
  },
  // Tướng Ngô Lục Dận (map dã ngoại Núi Nưa): tướng trẻ, giáp lá sắt viền vàng, áo xanh chàm, áo choàng xanh sẫm,
  // hộ tâm vàng, mũ trụ sắt chùm lông xanh cao; thương dài cờ đuôi nheo.
  lucDan: {
    style: 'spear',
    draw: (r) => {
      humanBody(r, {
        legs: C.ngoDark,
        cloth: C.hanIron,
        pattern: false,
        long: true,
        top: C.hanIron,
        sleeves: C.ngo,
        belt: C.gold,
        greaves: C.hanIronDark,
        wristband: C.gold,
      });
      skirtArmor(r, { color: C.hanIron, trim: C.gold, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIron, trim: C.gold, rows: 3, scales: true, y0: 0.4, y1: 0.59 });
      chestDisc(r, { color: C.gold, r: 0.05, y: 0.5, thick: 0.024, rim: C.goldDark, boss: C.goldDark });
      pauldrons(r, { color: C.hanIron, trim: C.gold, layers: 2, size: 1.1 });
      cloak(r, { color: C.ngoDark, trim: C.gold, clasp: C.gold, hem: 0.08 });
      // Mặt tướng trẻ: mày rậm, ria mỏng.
      humanHead(r, { brows: true, mustache: C.hair });
      helmet(r, {
        color: C.hanIron,
        band: C.gold,
        neck: 0.1,
        cheek: 0.1,
        guard: C.hanIron,
        guardTrim: C.gold,
        brow: C.gold,
        top: { kind: 'tube', color: C.gold, h: 0.1 },
        tuft: { color: C.ngo, len: 0.34, lean: 0.3, r: 0.042 },
      });
      r.local('hand', GRIP_R, null, (s) => {
        spear(s, 2, 1.6);
        s.plain.box(0.02, 0.14, 0.24, C.ngo, 0, 1.1, -0.12);
      });
    },
  },
  // Tướng Lương Trần Bá Tiên (map dã ngoại Đầm Dạ Trạch): giáp lá sắt viền vàng, áo vàng đất, áo choàng vàng đất viền
  // nâu, hộ tâm đồng, râu đen, mũ trụ sắt chùm lông đen cao; đại đao.
  tranBaTien: {
    style: 'chop',
    heavy: true,
    draw: (r) => {
      humanBody(r, {
        legs: C.luongDark,
        cloth: C.hanIron,
        pattern: false,
        long: true,
        top: C.hanIron,
        sleeves: C.luong,
        belt: C.gold,
        greaves: C.hanIronDark,
        wristband: C.gold,
      });
      skirtArmor(r, { color: C.hanIron, trim: C.gold, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIron, trim: C.gold, rows: 3, scales: true, y0: 0.4, y1: 0.59 });
      chestDisc(r, { color: C.bronzeLight, r: 0.05, y: 0.5, thick: 0.024, rim: C.bronzeDark, boss: C.bronzeDark });
      pauldrons(r, { color: C.hanIron, trim: C.gold, layers: 2, size: 1.1 });
      cloak(r, { color: C.luong, trim: C.luongDark, clasp: C.gold, hem: 0.08 });
      humanHead(r, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.14 });
      helmet(r, {
        color: C.hanIron,
        band: C.gold,
        neck: 0.1,
        cheek: 0.1,
        guard: C.hanIron,
        guardTrim: C.gold,
        brow: C.gold,
        top: { kind: 'tube', color: C.gold, h: 0.1 },
        tuft: { color: C.ink, len: 0.34, lean: 0.3, r: 0.042 },
      });
      r.local('hand', GRIP_R, null, daiDao);
    },
  },
  // Tướng Đường Dương Tư Húc (map dã ngoại Núi Vệ): giáp sắt sáng hai hộ tâm đồng, áo lục, áo choàng đỏ sẫm viền
  // vàng, râu dài, mũ trụ sắt cánh che tai, chùm lông đỏ; kích dài.
  duongTuHuc: {
    style: 'spear',
    draw: (r) => {
      humanBody(r, {
        legs: C.duongQuanDark,
        cloth: C.hanIron,
        pattern: false,
        long: true,
        top: C.hanIron,
        sleeves: C.duongQuan,
        belt: C.gold,
        greaves: C.hanIronDark,
        wristband: C.gold,
      });
      skirtArmor(r, { color: C.hanIron, trim: C.gold, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIron, trim: C.gold, rows: 3, scales: true, y0: 0.4, y1: 0.59 });
      for (const s of [-1, 1]) chestDisc(r, { color: C.bronzeLight, r: 0.042, y: 0.52, x: s * 0.075, thick: 0.022, rim: C.goldDark });
      pauldrons(r, { color: C.hanIron, trim: C.gold, layers: 2, size: 1.1 });
      cloak(r, { color: C.hanRedDark, trim: C.gold, clasp: C.gold, hem: 0.08 });
      humanHead(r, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.22 });
      helmet(r, {
        color: C.hanIron,
        band: C.gold,
        neck: 0.1,
        cheek: 0.1,
        guard: C.hanIron,
        guardTrim: C.gold,
        brow: C.gold,
        top: { kind: 'tube', color: C.gold, h: 0.1 },
        tuft: { color: C.hanRed, len: 0.32, lean: 0.3, r: 0.042 },
      });
      r.local('hand', GRIP_R, null, kich);
    },
  },
  // Thái tử Nam Hán Lưu Hoằng Tháo (map dã ngoại Bạch Đằng): giáp vảy sắt viền vàng, áo tím than, áo choàng đỏ sẫm
  // viền vàng, mặt trẻ không râu, mũ trụ sắt chóp vàng chùm lông đỏ; qua (giáo móc).
  hoangThao: {
    style: 'spear',
    draw: (r) => {
      humanBody(r, {
        legs: C.namHanDark,
        cloth: C.hanIron,
        pattern: false,
        long: true,
        top: C.hanIron,
        sleeves: C.namHan,
        belt: C.gold,
        greaves: C.hanIronDark,
        wristband: C.gold,
      });
      skirtArmor(r, { color: C.hanIron, trim: C.gold, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIron, trim: C.gold, rows: 4, scales: true, y0: 0.4, y1: 0.6 });
      chestDisc(r, { color: C.gold, r: 0.045, y: 0.51, thick: 0.022, rim: C.goldDark });
      pauldrons(r, { color: C.hanIron, trim: C.gold, layers: 2, size: 1.1 });
      cloak(r, { color: C.namHanRed, trim: C.gold, clasp: C.gold, hem: 0.08 });
      humanHead(r, { brows: true });
      helmet(r, {
        color: C.hanIron,
        band: C.gold,
        neck: 0.1,
        cheek: 0.1,
        guard: C.hanIron,
        guardTrim: C.gold,
        brow: C.gold,
        top: { kind: 'tube', color: C.gold, h: 0.1 },
        tuft: { color: C.namHanRed, len: 0.32, lean: 0.3, r: 0.042 },
      });
      r.local('hand', GRIP_R, null, qua);
    },
  },
  // Tướng Tống Quách Quỳ (map dã ngoại sông Như Nguyệt): giáp vảy sắt đen viền vàng, áo xám tro, áo choàng đỏ thẫm
  // viền vàng, râu quai nón, mũ trụ sắt đen chóp vàng chùm lông đen; đại phủ.
  quachQuy: {
    style: 'chop',
    heavy: true,
    draw: (r) => {
      humanBody(r, {
        legs: C.tongDark,
        cloth: C.hanIronDark,
        pattern: false,
        long: true,
        top: C.hanIronDark,
        sleeves: C.tong,
        belt: C.gold,
        greaves: C.tongDark,
        wristband: C.gold,
      });
      skirtArmor(r, { color: C.hanIronDark, trim: C.gold, rows: 3, to: 0.12 });
      armor(r, { color: C.hanIronDark, trim: C.gold, rows: 4, scales: true, y0: 0.4, y1: 0.6 });
      chestDisc(r, { color: C.bronzeLight, r: 0.05, y: 0.5, thick: 0.024, rim: C.gold });
      pauldrons(r, { color: C.hanIronDark, trim: C.gold, layers: 2, size: 1.15 });
      cloak(r, { color: C.tongRed, trim: C.gold, clasp: C.gold, hem: 0.08 });
      humanHead(r, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.16 });
      helmet(r, {
        color: C.hanIronDark,
        band: C.gold,
        neck: 0.1,
        cheek: 0.1,
        guard: C.hanIronDark,
        guardTrim: C.gold,
        brow: C.gold,
        top: { kind: 'tube', color: C.gold, h: 0.1 },
        tuft: { color: C.ink, len: 0.32, lean: 0.3, r: 0.042 },
      });
      r.local('hand', GRIP_R, null, bigAxe);
    },
  },
};

/** Xương thêm của người cưỡi ngoài thân người (beasts.ts dời lên lưng thú cùng thân người). */
export function riderBones(kind: RiderKind): Record<string, BoneDef<string>> {
  return RIDERS[kind].bones ?? {};
}

/** Người cưỡi có kỹ năng riêng (`Act.skill`): thú dưới chân chồm theo. */
export const riderHasSkill = (kind: RiderKind): boolean => kind === 'maVien';

/** Vẽ người cưỡi (đứng ở gốc như lính thường; beasts.ts dời lên lưng thú bằng `place`). */
export function drawRider(r: HumanRig, kind: RiderKind): void {
  RIDERS[kind].draw(r, 0);
}

/**
 * Đặt tư thế người cưỡi: tay và vũ khí như lính đi bộ, chân ngồi dạng trên lưng thú (`ride`) hay đứng vững
 * trên sàn xe (`stand`). Thú đi thì người cưỡi chỉ nhún theo lưng thú, không bước.
 */
export function poseRider(kind: RiderKind, b: Human, a: Act, seat: 'ride' | 'stand'): void {
  const spec = RIDERS[kind];
  beginPose(b, a.time);
  const moves = MOVES[spec.style];
  if (a.act === 'walk') moves.carry(b, 0.3 * Math.sin(a.phase ?? 0), spec);
  else if (a.act === 'fight') moves.fight(b, a.strike, spec);
  else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    fallPose(b, f);
    moves.drop(b, f);
  } else moves.rest(b, spec);
  b.hips.position.copy(b.hips.userData.rest as THREE.Vector3);
  if (seat === 'ride') {
    b.legL.rotation.set(-0.35, 0, -0.8);
    b.legR.rotation.set(-0.35, 0, 0.8);
  } else {
    b.legL.rotation.set(-0.15, 0, -0.08);
    b.legR.rotation.set(0.15, 0, 0.08);
  }
  gripHands(b);
  spec.after?.(b as unknown as Bones<string>, a);
}

/** Lính có xương, cho trận đánh: `userData.pose(a)` đặt tư thế mỗi khung hình. `tier`: bậc binh khí đã rèn (quân ta). */
export function makeSoldier(kind: SoldierKind, tier = 0): THREE.Group {
  const { group, bones } = skinRig(shapeOf(kind, tier));
  const pose: Poser = (a) => poseSoldier(SPECS[kind], bones as unknown as Human, a);
  pose({ act: 'stand' });
  group.userData.pose = pose;
  return group;
}

/** Lính bản tĩnh ở một tư thế, cho công trình. */
export function bakeSoldier(kind: SoldierKind, tier = 0, a: Act = { act: 'stand' }): THREE.Group {
  return bakeRig(shapeOf(kind, tier), (b) => poseSoldier(SPECS[kind], b as unknown as Human, a));
}
