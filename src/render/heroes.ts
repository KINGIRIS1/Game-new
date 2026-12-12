// Các tướng có khung xương (rig.ts, body.ts): Thánh Gióng ba dáng và ngựa sắt, Sơn Tinh, Thủy Tinh, An Dương Vương, Cao Lỗ,
// Hai Bà Trưng trên voi trận (voi ở beasts.ts), bốn nữ tướng của Hai Bà đứng cầm cờ, Lạc tướng đánh trống trận ở bãi
// chiến, Lạc tướng đứng chầu và Vua Hùng ngồi ngai vàng trong sân Điện. Tướng to hơn lính: thân người thường phóng to
// bằng `place` + `moveBones`.

import * as THREE from 'three';
import type { HeroKind } from '../game/battle';
import type { NuTuongId, TuongTtId } from '../game/defs';
import type { GiongLook } from '../game/giong';
import { makeVoiTran, quadFall, quadWalk, voiTranSeat, type VoiTranLook, type VoiTranMood } from './beasts';
import {
  GRIP_L,
  GRIP_R,
  HUMAN,
  beginPose,
  fallPose,
  gripHands,
  hairCap,
  hide,
  humanBody,
  humanHead,
  lerp,
  smooth,
  stance,
  strikeCurve,
  walkCycle,
  type BodyLook,
  type Human,
  type HumanRig,
} from './body';
import { Clay, cone, decal, ellipsoid, hit, radiusAt, slab, sphere, type Sdf } from './nan';
import {
  apron,
  armor,
  basket,
  buckle,
  bun,
  chestDisc,
  cloak,
  diadem,
  hairDown,
  hat,
  helmet,
  khan,
  mien,
  necklace,
  pauldrons,
  plumes,
  sash,
  shoulderRocks,
  skirtArmor,
  streamer,
  studs,
  tufts,
  tuftsPieces,
  yem,
} from './nanDo';
import { clayPiece, figure, prim, rigid, segs, type Piece } from './nanNguoi';
import { horseBody, horseDrape, type HorseShape } from './nanThu';
import { C } from './palette';
import { bakeAnh, batAnh } from './anhVuKhi';
import { RigBuilder, bakeRig, moveBones, resetBones, shapeFor, skinRig, type Act, type BoneDef, type Bones, type Poser, type RigShape } from './rig';
import { ToonModel, glowMaterial, inkThin, toon } from './toon';
import {
  CO_NU,
  IRON,
  IRON_DARK,
  LEATHER,
  arrow,
  bow,
  buaThachSanh,
  canhXoanDao,
  chimVangAnh,
  coLac,
  cungVang,
  danThan,
  gayChuDongTu,
  longChimTien,
  quatTien,
  coNuCan,
  coNuLa,
  crossbowParts,
  cong,
  luoiDet,
  tuaLua,
  doanKiem,
  drumShield,
  guomDong,
  daoVanAn,
  giaoBachDang,
  giaoDaTrach,
  kiemNhuNguyet,
  guomNuiNua,
  hornTrumpet,
  quiver,
  spear,
  type Parts,
} from './weapons';

type Defs = Record<string, BoneDef<string>>;
type Rig = RigBuilder<string>;
type B = Bones<string>;
type V3 = [number, number, number];

const BASE: Defs = { base: { parent: null, at: [0, 0, 0] } };
/** Cánh tay thân người thường: tướng phóng to thì nhân theo. */
const ARM = 0.255;

/** Thân người phóng to `k` lần, đứng ở `at` (hông là con của `parent`). */
function bigHuman(parent: string, at: V3, k: number): Defs {
  return moveBones(HUMAN, parent, at, k) as Defs;
}

/** Vẽ một thân người (tọa độ như đứng ở gốc) phóng to `k` lần ở `at`. */
function drawBig(r: Rig, at: V3, k: number, draw: (h: HumanRig) => void): void {
  r.place(at, k, () => draw(r as unknown as HumanRig));
}

/** Tre đằng ngà: vàng ngà ấm hơn tre xanh thường. */
const BAMBOO_GOLD = 0xd8b24c;
const BAMBOO_LIGHT = 0xe8c96b;
const BAMBOO_NODE = 0x926b22;
const IRON_LIGHT = 0x9aa9bc;
const FLAME_CORE = 0xfff0a8;
/**
 * Súng trường năng lượng (Đất Việt 2350): thân dài dọc +y như cán giáo cũ, báng, ống ngắm, nòng có vòng sáng; `than` là
 * màu thân (vàng cho súng Kim Quang của Vân Phong).
 */
function sungKimQuang(s: Parts, k: number, than: number = C.gold): void {
  const p = s.plain;
  p.box(0.06 * k, 0.5 * k, 0.08 * k, than, 0, 0.12 * k, 0);
  p.box(0.05 * k, 0.16 * k, 0.1 * k, 0x2a2e33, 0, -0.16 * k, -0.01 * k);
  p.cyl(0.025 * k, 0.025 * k, 0.36 * k, 0x2a2e33, 0, 0.53 * k, 0.01 * k, undefined, 6);
  p.cyl(0.02 * k, 0.02 * k, 0.14 * k, 0x2a2e33, 0, 0.22 * k, 0.07 * k, undefined, 6);
  s.glow.cyl(0.032 * k, 0.032 * k, 0.03 * k, 0xffe27a, 0, 0.66 * k, 0.01 * k, undefined, 8);
  s.glow.box(0.065 * k, 0.24 * k, 0.012 * k, 0xffe27a, 0, 0.14 * k, 0.045 * k);
}

/** Súng liên thanh của Kỹ sư Lãm: thân thép, cụm nòng xoay, hộp đạn, dải sáng cam. */
function sungLienThanh(s: Parts, k: number): void {
  const p = s.plain;
  p.box(0.08 * k, 0.4 * k, 0.1 * k, C.hanIron, 0, 0.1 * k, 0);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    p.cyl(0.014 * k, 0.014 * k, 0.4 * k, 0x2a2e33, Math.cos(a) * 0.035 * k, 0.48 * k, Math.sin(a) * 0.035 * k, undefined, 5);
  }
  p.box(0.12 * k, 0.12 * k, 0.1 * k, 0x5a5a3a, 0.08 * k, 0.05 * k, 0);
  s.glow.box(0.085 * k, 0.2 * k, 0.012 * k, 0xffa040, 0, 0.12 * k, 0.055 * k);
}

/** Phụ kiện tương lai cho tướng Thám hiểm, anh hùng mô phỏng (Đất Việt 2350), vẽ trên xương đầu. */
function kinhMat(h: HumanRig, mau: number): void {
  h.on('head').glow.box(0.24, 0.035, 0.02, mau, 0, 0.75, 0.215);
}
function taiNghe(h: HumanRig): void {
  const p = h.on('head').plain;
  for (const sx of [-1, 1]) p.cyl(0.045, 0.045, 0.03, 0x2a2e33, sx * 0.21, 0.74, 0.02, [0, 0, Math.PI / 2], 10);
  h.on('head').glow.sphere(0.015, 0x7fe9ff, 0.23, 0.74, 0.02, [1, 1, 1], 6);
}
function denTran(h: HumanRig): void {
  h.on('head').plain.box(0.08, 0.05, 0.04, 0x2a2e33, 0, 0.86, 0.2);
  h.on('head').glow.sphere(0.03, 0xfff2c0, 0, 0.86, 0.225, [1, 1, 0.6], 8);
}
function kinhLan(h: HumanRig): void {
  for (const sx of [-1, 1]) {
    h.on('head').plain.cyl(0.05, 0.05, 0.03, 0x2a2e33, sx * 0.065, 0.86, 0.19, [Math.PI / 2 - 0.3, 0, 0], 10);
    h.on('head').glow.cyl(0.04, 0.04, 0.032, 0x7fe0ff, sx * 0.065, 0.86, 0.195, [Math.PI / 2 - 0.3, 0, 0], 10);
  }
}
function kinhTron(h: HumanRig): void {
  for (const sx of [-1, 1]) h.on('head').glow.add(new THREE.TorusGeometry(0.04, 0.008, 4, 12), 0xffe27a, sx * 0.065, 0.75, 0.215);
}
function kinhNgam(h: HumanRig): void {
  h.on('head').plain.cyl(0.03, 0.03, 0.06, 0x2a2e33, 0.07, 0.75, 0.22, [Math.PI / 2, 0, 0], 8);
  h.on('head').glow.cyl(0.024, 0.024, 0.01, 0xff4a3a, 0.07, 0.75, 0.255, [Math.PI / 2, 0, 0], 8);
}

/** Bé Sắt (T-07, mã cũ Gióng): vỏ kim loại bạc xanh, mắt kính sáng xanh (Đất Việt 2350). */
const VO_SAT = 0xb8c6d0;
const MAT_SAT = 0x7fe9ff;

/** Dáng chung của miện lá (chủ dự án chốt ở mẫu Vua Hùng): lá nhỏ, ít xòe, nửa mặt trời trống đồng mọc trên vành. */
export const MIEN = { fan: 0.28, around: 0.36, discHalf: true, discV: 0.045 } as const;

/**
 * Phần của tướng bị món trang bị thay khi vẽ hình tướng mặc đồ (hinhTuong.ts): vũ khí cầm tay (`tay`), giáp (`than`),
 * đồ trên đầu (`dau`: mũ, miện, búp lá; giữ tóc), đồ sau lưng (`lung`: áo choàng, bao tên). `hinh`: vẽ cho hình tướng,
 * bỏ đồ chỉ hiện lúc làm động tác (tù và cầm tay của Cao Lỗ). Không truyền thì vẽ y như cũ.
 */
export interface ThayDo {
  tay?: boolean;
  than?: boolean;
  dau?: boolean;
  lung?: boolean;
  hinh?: boolean;
  /** Đứng chầu (xuống ngựa): giáo dài cầm ở đuôi cán, ngắn hơn chút. */
  dung?: boolean;
}

/**
 * Búp lá của nữ tướng, Hai Bà và Âu Cơ (chủ dự án đưa ảnh mẫu): vòng sắt, vành hoa văn có ngọc, diềm răng cưa trên
 * vành, rồi một búp lá hẹp cao chụm trước trán, lòng lá màu `inlay` có sống dọc. `rank` 2 (Hai Bà, Âu Cơ): vàng, bảy
 * lá, chóp bậc; 1 (nữ tướng): đồng, năm lá.
 */
function bupLa(h: HumanRig, inlay: number, rank: 1 | 2): void {
  const metal = rank === 2 ? C.gold : C.bronze;
  const dark = rank === 2 ? C.goldDark : C.bronzeDark;
  diadem(h, { color: IRON_DARK, y: 0.8, h: 0.022, puff: 0.014 });
  diadem(h, { color: metal, pattern: true, y: 0.82, h: 0.045, puff: 0.01, edge: dark, gem: inlay, spikes: { color: metal, n: 14, h: rank === 2 ? 0.06 : 0.05, low: 0.036 } });
  mien(h, {
    color: metal,
    inlay,
    bar: rank === 2 ? C.gold : C.bronzeLight,
    count: rank === 2 ? 7 : 5,
    h: rank === 2 ? 0.44 : 0.36,
    w: 0.052,
    y: 0.86,
    fan: 0.1,
    around: 0.13,
    drop: 0.15,
    flare: 1.25,
    rib: true,
    finial: rank === 2 ? metal : undefined,
  });
}

/**
 * Kiểu hào quang của tướng hiển linh, mỗi tướng một kiểu hợp truyện:
 * - `lua`: Phù Đổng Thiên Vương, mặt trời lửa: vòng nhật nguyệt kép, 8 nan hoa, tia nắng xen lưỡi lửa uốn.
 * - `nui`: Sơn Tinh, vòng ngọc bích có dãy núi xanh chóp tuyết ở nửa trên và mây trắng cuộn ở nửa dưới; đứng yên.
 * - `kimQuy`: An Dương Vương, vòng mai Rùa Vàng: mười hai vảy lục giác vàng xen màu, sáu mũi nỏ thần chĩa ra.
 * - `no`: Cao Lỗ, vòng đồng có mười hai mũi tên nỏ liên châu chĩa ra, xoay nhanh.
 * - `trongDo`, `trongVang`: Hai Bà, mặt trống đồng (sao nhiều cánh, vòng tia) có bốn chim Lạc bay vòng; Trưng Trắc đỏ, Trưng Nhị vàng.
 * - `la`: nữ tướng, vòng búp lá theo màu áo (`mau`), nhỏ hơn.
 * Tâm ở gốc, mặt hướng +z. `userData.halo` là tốc độ xoay (rad/giây); 0 thì không xoay.
 */
export type KieuHao = 'lua' | 'nui' | 'kimQuy' | 'no' | 'trongDo' | 'trongVang' | 'la';

const HAO_XOAY: Record<KieuHao, number> = { lua: 0.6, nui: 0, kimQuy: 0.25, no: 1.1, trongDo: 0.4, trongVang: 0.4, la: 0.35 };

/** Đặt một khối dẹt (dày theo z) trên vòng bán kính `r`, góc `a`, đầu nhọn chĩa ra ngoài. */
function quanh(b: ToonModel['glow'], geo: THREE.BufferGeometry, color: number, r: number, a: number, flat = 0.35, scale: [number, number] = [1, 1]): void {
  b.add(geo, color, Math.cos(a) * r, Math.sin(a) * r, 0, [0, 0, a - Math.PI / 2], [scale[0], scale[1], flat]);
}

function haoLua(m: ToonModel): void {
  m.glow.add(new THREE.TorusGeometry(0.46, 0.036, 8, 40), C.ember, 0, 0, 0);
  m.glow.add(new THREE.TorusGeometry(0.33, 0.022, 6, 32), C.fire, 0, 0, 0);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    m.glow.box(0.024, 0.13, 0.02, C.ember, Math.cos(a) * 0.395, Math.sin(a) * 0.395, 0, [0, 0, a - Math.PI / 2]);
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    if (i % 2 === 0) {
      // Tia nắng thẳng.
      quanh(m.glow, new THREE.ConeGeometry(0.044, 0.24, 4), C.ember, 0.58, a, 1);
    } else {
      // Lưỡi lửa: thân phình, chóp uốn theo chiều xoay, lõi vàng.
      const g = new THREE.SphereGeometry(0.06, 8, 6);
      quanh(m.glow, g, C.fire, 0.55, a, 0.4, [0.9, 1.7]);
      quanh(m.glow, new THREE.ConeGeometry(0.04, 0.12, 5), C.fire, 0.66, a + 0.06, 0.5);
      quanh(m.glow, new THREE.SphereGeometry(0.03, 6, 5), C.ember, 0.54, a, 0.5, [1, 1.6]);
    }
  }
}

function haoNui(m: ToonModel): void {
  m.glow.add(new THREE.TorusGeometry(0.44, 0.032, 8, 40), C.haoNgoc, 0, 0, 0);
  m.glow.add(new THREE.TorusGeometry(0.34, 0.016, 6, 32), C.haoNui, 0, 0, 0);
  // Dãy núi nửa trên: đỉnh giữa cao nhất, thấp dần hai bên, chóp tuyết.
  const peaks = 7;
  for (let i = 0; i < peaks; i++) {
    const a = Math.PI * (0.14 + (0.72 * i) / (peaks - 1));
    const t = 1 - Math.abs(i - (peaks - 1) / 2) / ((peaks - 1) / 2);
    const h = 0.2 + 0.16 * t;
    const r0 = 0.44 + h * 0.42;
    quanh(m.glow, new THREE.ConeGeometry(0.1 + 0.03 * t, h, 4), i % 2 ? C.haoNui : C.haoNgoc, r0, a, 0.3);
    quanh(m.glow, new THREE.ConeGeometry(0.045 + 0.014 * t, h * 0.34, 4), C.haoTuyet, r0 + h * 0.36, a, 0.36);
  }
  // Mây cuộn nửa dưới: mỗi cụm ba cuộn tròn dẹt.
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * (1.18 + 0.21 * i);
    for (const [da, dr, k] of [[-0.09, 0.02, 0.8], [0, 0.06, 1], [0.09, 0.02, 0.8]] as const) {
      const r = 0.5 + dr;
      m.glow.add(new THREE.SphereGeometry(0.07 * k, 8, 6), C.haoTuyet, Math.cos(a + da) * r, Math.sin(a + da) * r, 0.01, [0, 0, 0], [1.3, 1, 0.35]);
    }
  }
}

function haoKimQuy(m: ToonModel): void {
  m.glow.add(new THREE.TorusGeometry(0.56, 0.02, 6, 48), C.ember, 0, 0, 0);
  m.glow.add(new THREE.TorusGeometry(0.33, 0.02, 6, 32), C.haoVang, 0, 0, 0);
  // Mười hai vảy mai rùa lục giác, hai màu xen nhau, mỗi vảy có vảy nhỏ sáng ở giữa.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x = Math.cos(a) * 0.445;
    const y = Math.sin(a) * 0.445;
    m.glow.add(new THREE.CylinderGeometry(0.095, 0.095, 0.03, 6), i % 2 ? C.haoVang : C.haoVangSam, x, y, 0, [Math.PI / 2, 0, a]);
    m.glow.add(new THREE.CylinderGeometry(0.045, 0.045, 0.035, 6), C.ember, x, y, 0.005, [Math.PI / 2, 0, a]);
  }
  // Sáu mũi nỏ thần chĩa ra giữa các vảy.
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.25) / 6) * Math.PI * 2;
    quanh(m.glow, new THREE.ConeGeometry(0.05, 0.18, 4), C.ember, 0.66, a, 0.4);
  }
}

function haoNo(m: ToonModel): void {
  m.glow.add(new THREE.TorusGeometry(0.4, 0.034, 8, 40), C.haoDong, 0, 0, 0);
  m.glow.add(new THREE.TorusGeometry(0.3, 0.016, 6, 32), C.ember, 0, 0, 0);
  // Mười hai mũi tên nỏ: cán đồng, mũi vàng, đuôi lông hai cánh.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const sau = i % 2 ? 0.04 : 0;
    quanh(m.glow, new THREE.BoxGeometry(0.018, 0.26, 0.018), C.haoDong, 0.5 + sau, a, 1);
    quanh(m.glow, new THREE.ConeGeometry(0.04, 0.1, 4), C.ember, 0.68 + sau, a, 0.5);
    for (const s of [-1, 1]) {
      const b = a + s * 0.05;
      m.glow.box(0.012, 0.06, 0.012, C.fire, Math.cos(b) * (0.39 + sau), Math.sin(b) * (0.39 + sau), 0, [0, 0, a - Math.PI / 2 - s * 0.5]);
    }
  }
}

function haoTrong(m: ToonModel, vong: number, chim: number): void {
  // Vành trống: hai vòng, giữa là dải tia ngắn như hoa văn răng lược.
  m.glow.add(new THREE.TorusGeometry(0.5, 0.03, 8, 44), vong, 0, 0, 0);
  m.glow.add(new THREE.TorusGeometry(0.4, 0.018, 6, 40), C.ember, 0, 0, 0);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    m.glow.box(0.012, 0.06, 0.014, vong, Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0, [0, 0, a - Math.PI / 2]);
  }
  // Sao giữa mặt trống mười bốn cánh, lộ quanh đầu.
  m.glow.add(new THREE.TorusGeometry(0.28, 0.014, 6, 32), vong, 0, 0, 0);
  for (let i = 0; i < 14; i++) quanh(m.glow, new THREE.ConeGeometry(0.03, 0.1, 4), C.ember, 0.33, (i / 14) * Math.PI * 2, 0.5);
  // Bốn chim Lạc bay vòng ngược chiều kim đồng hồ (theo chiều xoay): mỏ dài, cánh xòe, đuôi.
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const r = 0.64;
    const h = a + Math.PI / 2;
    const cx = Math.cos(a) * r;
    const cy = Math.sin(a) * r;
    const fx = Math.cos(h);
    const fy = Math.sin(h);
    m.glow.add(new THREE.SphereGeometry(0.05, 8, 6), chim, cx, cy, 0.01, [0, 0, h], [1.9, 0.75, 0.45]);
    m.glow.add(new THREE.ConeGeometry(0.018, 0.13, 4), chim, cx + fx * 0.14, cy + fy * 0.14, 0.01, [0, 0, h - Math.PI / 2], [1, 1, 0.5]);
    m.glow.add(new THREE.SphereGeometry(0.03, 6, 5), chim, cx + fx * 0.07 + Math.cos(a) * 0.03, cy + fy * 0.07 + Math.sin(a) * 0.03, 0.01, [0, 0, 0], [1, 1, 0.5]);
    // Hai cánh xòe hai bên thân (một cánh ra ngoài vòng, một cánh vào trong), chếch về sau.
    for (const s of [-1, 1]) {
      const wx = cx + Math.cos(a) * 0.07 * s - fx * 0.02;
      const wy = cy + Math.sin(a) * 0.07 * s - fy * 0.02;
      m.glow.box(0.05, 0.13, 0.014, C.ember, wx, wy, 0.012, [0, 0, a - Math.PI / 2 - s * 0.6]);
    }
    m.glow.add(new THREE.ConeGeometry(0.035, 0.1, 4), chim, cx - fx * 0.11, cy - fy * 0.11, 0.01, [0, 0, h + Math.PI / 2], [1, 1, 0.4]);
  }
}

function haoLa(m: ToonModel, mau: number): void {
  const nhat = new THREE.Color(mau).lerp(new THREE.Color(0xffffff), 0.35).getHex();
  m.glow.add(new THREE.TorusGeometry(0.34, 0.022, 6, 36), C.ember, 0, 0, 0);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    quanh(m.glow, new THREE.SphereGeometry(0.075, 8, 6), nhat, 0.45, a, 0.35, [0.6, 1.6]);
    quanh(m.glow, new THREE.ConeGeometry(0.03, 0.09, 4), C.ember, 0.6, a, 0.4);
    quanh(m.glow, new THREE.SphereGeometry(0.03, 6, 5), C.ember, 0.42, a, 0.4, [0.6, 1.5]);
  }
}

function halo(kieu: KieuHao, mau = 0): THREE.Group {
  const m = new ToonModel(inkThin);
  if (kieu === 'lua') haoLua(m);
  else if (kieu === 'nui') haoNui(m);
  else if (kieu === 'kimQuy') haoKimQuy(m);
  else if (kieu === 'no') haoNo(m);
  else if (kieu === 'trongDo') haoTrong(m, C.haoDo, C.ember);
  else if (kieu === 'trongVang') haoTrong(m, C.ember, C.haoDo);
  else haoLa(m, mau);
  const g = m.group();
  g.userData.halo = HAO_XOAY[kieu];
  g.userData.haoKieu = kieu;
  return g;
}

/** Gắn hào quang kiểu `kieu` sau lưng (phần vẽ trận xoay nó theo `userData.halo`). `mau`: màu áo cho kiểu `la`. */
function addHalo(g: THREE.Group, kieu: KieuHao, y: number, z: number, mau = 0): void {
  const ring = halo(kieu, mau);
  ring.position.set(0, y, z);
  g.add(ring);
}

function finish(group: THREE.Group, pose: Poser): THREE.Group {
  pose({ act: 'stand' });
  group.userData.pose = pose;
  return group;
}

/** Tướng mặc đủ bốn món bộ mình (`anh`): vũ khí ánh lên (`anhVuKhi.ts`). Gọi sau `finish`. */
function anhNeu<B extends string>(group: THREE.Group, shape: RigShape<B>, kind: HeroKind, anh?: boolean): THREE.Group {
  if (anh) batAnh(group, shape as RigShape<string>, kind);
  return group;
}

// ---------- Ngựa sắt ----------

/** Ngựa sắt của Gióng to hơn ngựa thường (tượng ở đền giữ cỡ 1). */
const K_HORSE = 1.22;

/** Khớp ngựa sắt ở cỡ 1 (ngực nở, chân to, cổ dày hơn ngựa thường). */
const IRON_BONES: Defs = {
  qBody: { parent: null, at: [0, 0.82, 0] },
  qFL: { parent: 'qBody', at: [-0.19, 0.65, 0.36] },
  qFR: { parent: 'qBody', at: [0.19, 0.65, 0.36] },
  qBL: { parent: 'qBody', at: [-0.19, 0.65, -0.36] },
  qBR: { parent: 'qBody', at: [0.19, 0.65, -0.36] },
  qNeck: { parent: 'qBody', at: [0, 0.98, 0.35] },
  qHead: { parent: 'qNeck', at: [0, 1.36, 0.6] },
  qTail: { parent: 'qBody', at: [0, 0.98, -0.52] },
};

/** Khớp ngựa sắt cỡ `k`, đứng ở gốc, là con của `base`. */
const ironHorse = (k: number): Defs => moveBones(IRON_BONES, 'base', [0, 0, 0], k) as Defs;

/** Chỗ các xương ngựa sắt cho thân nặn. */
const IRON_SHAPE: HorseShape = { y: 0.82, legX: 0.19, legZ: 0.36, neck: [0, 0.98, 0.35], head: [0, 1.36, 0.6], tail: [0, 0.98, -0.52], girth: 1.22, leg: 1.25 };

/** Sắt nung sẫm của thân ngựa: tối hơn giáp để lửa trong khe và giáp sáng nổi lên. */
const IRON_BLACK = 0x39424f;

/** Lưỡi lửa hình giọt: gốc ở tâm, phình to ở một phần ba, vuốt nhọn về +y. */
function tongue(r: number, len: number, seg = 6): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    profile.push(new THREE.Vector2(r * Math.sin(Math.PI * t ** 0.65), t * len));
  }
  return new THREE.LatheGeometry(profile, seg);
}

/**
 * Ngựa sắt của Gióng (cỡ `k`): thân sắt nung sẫm, khe lò lửa hai bên sườn; giáp sắt sáng viền vàng che vai và mông,
 * ống chân bọc sắt, móng đồng; ngực đeo mặt trống đồng; mặt nạ đồng vàng; bờm và đuôi là lửa.
 */
function drawIronHorse(r: Rig, k = 1): void {
  r.place([0, 0, 0], k, () => ironHorseParts(r));
}

function ironHorseParts(r: Rig): void {
  const S = IRON_SHAPE;
  horseBody(r, { coat: IRON_BLACK, mane: IRON_DARK, hoof: C.bronze, muzzle: 0x2b323c, sock: IRON, bare: true }, S);
  const body = r.on('qBody');
  const p = body.plain;
  // Khe lò lửa hai bên sườn, dưới mép tấm phủ yên.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const z = 0.17 - i * 0.1;
      body.glow.box(0.03, 0.12 - Math.abs(i - 1.5) * 0.02, 0.045, i % 2 ? C.ember : C.fire, s * 0.272, 0.74, z, [0.25, 0, s * 0.18]);
    }
  }
  // Giáp mông và giáp vai: lá sắt sáng ôm thân, viền vàng, đinh tán đồng.
  horseDrape(r, { color: IRON, z0: -0.56, z1: -0.3, half: 1.2, trim: C.gold, thick: 0.02 }, S);
  horseDrape(r, { color: IRON, z0: 0.2, z1: 0.42, half: 1.05, trim: C.gold, thick: 0.02 }, S);
  for (const s of [-1, 1]) {
    for (const [y, z] of [
      [1.0, -0.44],
      [0.9, -0.47],
      [0.99, 0.31],
    ] as const) {
      const x = s * (y > 0.95 ? 0.215 : 0.265);
      p.sphere(0.022, C.bronzeLight, x, y, z, [1, 1, 1], 6);
    }
  }
  // Tấm phủ yên dệt hoa văn viền đồng, cầu yên trước sau bằng đồng.
  horseDrape(r, { color: C.red, z0: -0.3, z1: 0.2, half: 1.3, pattern: true, trim: C.gold }, S);
  p.box(0.22, 0.09, 0.05, C.bronze, 0, 1.135, 0.215, [-0.3, 0, 0]);
  p.box(0.3, 0.1, 0.06, C.bronze, 0, 1.14, -0.31, [0.35, 0, 0]);
  // Bàn đạp đồng.
  for (const s of [-1, 1]) {
    p.box(0.02, 0.24, 0.025, IRON_DARK, s * 0.315, 0.84, 0.04);
    p.add(new THREE.TorusGeometry(0.055, 0.015, 5, 10), C.bronzeLight, s * 0.325, 0.68, 0.04, [0, Math.PI / 2, 0]);
  }
  // Mặt trống đồng đeo ngực, vành đồng sẫm, đai ngực đồng vòng ra hai vai.
  body.drum.cyl(0.15, 0.15, 0.04, C.gold, 0, 0.86, 0.555, [Math.PI / 2 - 0.12, 0, 0], 18);
  p.add(new THREE.TorusGeometry(0.155, 0.022, 6, 20), C.bronzeDark, 0, 0.86, 0.565, [-0.12, 0, 0]);
  // Lửa phụt sau cổ chân.
  for (const [b, x, z] of [
    ['qFL', -S.legX, S.legZ],
    ['qFR', S.legX, S.legZ],
    ['qBL', -S.legX, -S.legZ - 0.045],
    ['qBR', S.legX, -S.legZ - 0.045],
  ] as const) {
    const leg = r.on(b);
    leg.glow.add(tongue(0.04, 0.17, 5), C.fire, x, 0.14, z - 0.05, [-2.0, 0, 0]);
    leg.plain.cyl(0.058, 0.062, 0.03, C.gold, x, 0.2, z + (z > 0 ? 0.012 : -0.005), undefined, 8);
  }

  // Bờm lửa: hai hàng lưỡi lửa dọc sống cổ, bốc cao rồi tạt về sau.
  const neck = r.on('qNeck');
  const [nx0, ny0, nz0] = S.neck;
  const [hx, hy, hz] = S.head;
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const y = ny0 + 0.2 + (hy - ny0 - 0.1) * t;
    const z = nz0 - 0.1 + (hz - nz0 - 0.02) * t;
    // Gần yên thì thấp cho khỏi che người cưỡi, lên gần đầu ngựa thì bốc cao.
    const len = 0.2 + 0.2 * t;
    const lean = -1.0 + 0.3 * t;
    neck.glow.add(tongue(0.085, len), i % 2 ? C.ember : C.fire, nx0, y, z, [lean, 0, 0]);
    for (const s of [-1, 1]) neck.glow.add(tongue(0.055, len * 0.7), i % 2 ? C.fire : C.ember, s * 0.055, y - 0.02, z + 0.03, [lean + 0.15, 0, -s * 0.4]);
  }

  // Mặt nạ đồng vàng dọc sống mũi, mặt trời trống đồng trên trán, mắt lửa, lỗ mũi phả lửa, ngọn lửa giữa hai tai, cương đồng.
  const head = r.on('qHead');
  const hp = head.plain;
  hp.box(0.1, 0.024, 0.2, C.bronze, hx, hy + 0.024, hz + 0.205, [0.6, 0, 0]);
  hp.box(0.04, 0.03, 0.22, C.gold, hx, hy + 0.03, hz + 0.205, [0.6, 0, 0]);
  head.drum.cyl(0.07, 0.07, 0.03, C.gold, hx, hy + 0.106, hz + 0.118, [0.74, 0, 0], 14);
  head.glow.add(tongue(0.055, 0.26), C.ember, hx, hy + 0.14, hz - 0.04, [-0.45, 0, 0]);
  for (const s of [-1, 1]) {
    head.glow.sphere(0.034, C.fire, s * 0.088, hy + 0.035, hz + 0.08, [0.6, 0.9, 1], 8);
    head.glow.sphere(0.02, C.ember, s * 0.04, hy - 0.125, hz + 0.355, [1, 1, 1], 5);
    hp.add(new THREE.TorusGeometry(0.032, 0.01, 5, 10), C.gold, s * 0.07, hy - 0.09, hz + 0.2, [0, Math.PI / 2, 0]);
    hp.box(0.016, 0.02, 0.6, C.bronzeLight, s * 0.12, hy - 0.07, hz - 0.1, [0.1, -s * 0.08, 0]);
  }

  // Đuôi lửa: bọc gốc đuôi đồng, chùm lưỡi lửa xòe dài ra sau.
  const tail = r.on('qTail');
  const [, ty, tz] = S.tail;
  tail.plain.cyl(0.065, 0.08, 0.13, C.bronze, 0, ty - 0.02, tz - 0.04, [-1.4, 0, 0], 8);
  for (const [dx, dy, rz, len, col] of [
    [0, 0.02, 0, 0.78, C.ember],
    [-0.06, 0, 0.28, 0.66, C.fire],
    [0.06, 0, -0.28, 0.66, C.fire],
    [-0.11, -0.03, 0.55, 0.5, C.ember],
    [0.11, -0.03, -0.55, 0.5, C.ember],
    [0, 0.06, 0, 0.5, C.fire],
  ] as const) {
    tail.glow.add(tongue(0.1, len), col, dx, ty - 0.04 + dy, tz - 0.08, [-2.1, 0, rz]);
  }
}

/** Ngựa sắt đi (phi), đứng (gật đầu), cào chân khi Gióng quật roi. */
function poseIronHorse(b: B, a: Act, e: number): void {
  const t = a.time ?? 0;
  if (a.act === 'walk') {
    const ph = a.phase ?? 0;
    quadWalk(b, ph, (a.stride ?? 0.5) * 0.92, 0.65);
    b.qNeck.rotation.x = 0.08 * Math.sin(ph * 2);
    b.qHead.rotation.x = -0.05 * Math.sin(ph * 2);
    b.qTail.rotation.x = 0.12 * Math.sin(ph * 2);
  } else if (a.act === 'dead') {
    quadFall(b, a.fall ?? 1);
  } else {
    b.qNeck.rotation.x = 0.05 * Math.sin(t * 1.6) - 0.15 * e;
    b.qHead.rotation.x = -0.04 * Math.sin(t * 1.6) + 0.08 * e;
    b.qFL.rotation.x = -0.58 * e;
    b.qFR.rotation.x = -0.18 * e;
    b.qTail.rotation.z = 0.14 * Math.sin(t * 2.4);
  }
}

/** Ngựa sắt thần thú (dã ngoại, đi lại trong kinh đô): ngựa sắt của Gióng, yên để trống chờ chủ. */
export function makeNguaSat(): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...ironHorse(1) }, 0.75);
  drawIronHorse(r);
  const { group, bones } = skinRig(r.build());
  const pose: Poser = (a) => {
    resetBones(bones);
    poseIronHorse(bones, a, a.act === 'fight' ? strikeCurve(a.strike, 0.3, 0.5) : 0);
  };
  pose({ act: 'stand' });
  group.userData.pose = pose;
  group.userData.fall = 'side';
  return group;
}

/** Tượng ngựa sắt bản tĩnh, cho Đền Phù Đổng. */
export function bakeIronHorse(): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...ironHorse(1) });
  drawIronHorse(r);
  return bakeRig(r.build());
}

// ---------- Thánh Gióng ----------

/** Tráng sĩ cao lớn: to hơn hẳn ngựa mình cưỡi. */
const K_GIONG = 1.5;
const GIONG_AT: V3 = [0, 1.1, -0.03];

/** Roi sắt 7 đốt trúc (hay khóm 3 thân tre đằng ngà nguyên gốc rễ khi roi đã gãy), dựng từ chỗ tay nắm. */
export function giongWeapon(s: Parts, bamboo: boolean): void {
  const p = s.plain;
  if (bamboo) {
    p.sphere(0.072, BAMBOO_NODE, 0, -0.06, 0, [1.15, 0.85, 1.15], 8);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      p.cone(0.02, 0.12, C.woodDark, Math.cos(a) * 0.055, -0.09, Math.sin(a) * 0.055, [Math.PI + Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55], 4);
    }
    const nodes = 6;
    const segLen = 0.245;
    for (let i = 0; i < nodes; i++) {
      const y0 = i * segLen;
      const rBot = lerp(0.044, 0.03, i / nodes);
      const rTop = lerp(0.041, 0.027, (i + 1) / nodes);
      p.cyl(rTop, rBot, segLen, i % 2 ? BAMBOO_GOLD : BAMBOO_LIGHT, 0, y0 + segLen * 0.5, 0, undefined, 8);
      p.cyl(rTop + 0.008, rTop + 0.008, 0.022, BAMBOO_NODE, 0, y0 + segLen, 0, undefined, 9);
    }
    for (const [side, hMul] of [
      [-1, 0.88],
      [1, 0.82],
    ] as const) {
      const len = nodes * segLen * hMul;
      p.cyl(0.018, 0.026, len, BAMBOO_GOLD, side * 0.036, len * 0.48, 0.01 * side, [0, 0, -side * 0.045], 6);
      for (let j = 1; j <= 4; j++) {
        const ny = (len / 4.2) * j;
        p.cyl(0.027, 0.027, 0.018, BAMBOO_NODE, side * (0.036 + ny * 0.035), ny, 0.01 * side, [0, 0, -side * 0.045], 7);
      }
    }
    const topY = nodes * segLen;
    const leafColors = [C.leaf[0], C.leaf[1], C.leaf[3], BAMBOO_GOLD];
    for (let i = 0; i < 11; i++) {
      const a = ((i - 5) / 5) * 0.9;
      const row = i % 3;
      const ly = topY - 0.14 + row * 0.11 + Math.cos(a) * 0.06;
      const lx = Math.sin(a) * (0.11 + row * 0.035);
      const lz = ((i % 2) - 0.5) * 0.1;
      p.cone(0.058, 0.27, leafColors[i % 4], lx, ly, lz, [0.12 * (row - 1), 0, -a * 0.85], 4);
    }
  } else {
    // Roi sắt bảy đốt như đốt trúc, đai vàng mỗi đốt, chuôi bọc đồng hoa văn, đầu roi búp sen đồng.
    p.sphere(0.048, C.gold, 0, -0.1, 0, [1, 1.1, 1], 8);
    p.cone(0.045, 0.13, C.red, 0, -0.17, -0.02, [Math.PI - 0.3, 0, 0], 6);
    s.band.cyl(0.04, 0.038, 0.19, C.bronze, 0, 0.01, 0, undefined, 10);
    p.cyl(0.066, 0.05, 0.05, C.gold, 0, 0.115, 0, undefined, 10);
    const joints = 7;
    const step = 0.145;
    for (let i = 0; i < joints; i++) {
      const y = 0.14 + i * step;
      const rSeg = lerp(0.042, 0.03, i / joints);
      p.cyl(rSeg * 0.92, rSeg, step * 0.84, i % 2 ? IRON : IRON_DARK, 0, y + step * 0.42, 0, undefined, 8);
      p.cyl(rSeg + 0.011, rSeg + 0.011, 0.03, C.gold, 0, y + step * 0.88, 0, undefined, 10);
    }
    const topY = 0.14 + joints * step;
    // Đầu roi búp sen đồng: đài vàng, năm cánh đồng ôm búp, chóp sắt nhọn.
    p.cyl(0.05, 0.034, 0.04, C.gold, 0, topY + 0.01, 0, undefined, 10);
    p.sphere(0.05, C.bronzeLight, 0, topY + 0.075, 0, [1, 1.35, 1], 10);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      p.add(new THREE.ConeGeometry(0.03, 0.12, 4), C.bronze, Math.cos(a) * 0.038, topY + 0.07, Math.sin(a) * 0.038, [Math.sin(a) * 0.32, -a, -Math.cos(a) * 0.32], [1, 1, 0.4]);
    }
    p.cone(0.026, 0.1, IRON_LIGHT, 0, topY + 0.17, 0, undefined, 6);
  }
}

/**
 * Tráng sĩ Gióng: tay trần, chân trần của trai làng; giáp sắt lá vảy viền vàng, hộ tâm mặt trống đồng; khố đỏ hoa văn,
 * đai lưng đỏ buông hai dải sau lưng; mũ sắt vành đồng hoa văn có che gáy, trên vành dựng miện lá sắt khảm đỏ son,
 * mặt trời trống đồng trước trán.
 */
function drawGiongRider(r: HumanRig, bamboo: boolean, thay: ThayDo = {}): void {
  humanBody(r, {
    skin: VO_SAT,
    cloth: C.red,
    pattern: true,
    hem: C.gold,
    belt: C.red,
    armband: C.gold,
    greaves: IRON,
    greavesTrim: C.gold,
    knee: C.bronze,
    wristband: C.bronze,
  });
  buckle(r, { color: C.gold, gem: C.red });
  if (!thay.than) {
    skirtArmor(r, { color: IRON, trim: C.gold, rows: 2, to: 0.24, panels: [0, Math.PI], half: 0.5 });
    armor(r, { color: IRON, trim: C.gold, rows: 3, scales: true, y0: 0.395, y1: 0.6 });
    chestDisc(r, { color: C.gold, drum: true, r: 0.078, rim: C.bronze, thick: 0.024 });
    pauldrons(r, { color: IRON, trim: C.gold, layers: 1, size: 1.05 });
  }
  // Hai dải đai lưng đỏ buông sau lưng.
  for (const s of [-1, 1]) streamer(r, { from: [s * 0.03, 0.42, -0.12], dir: [s * 0.3, -1, -0.3], len: 0.22, width: 0.055, color: C.red, bone: 'hips' });
  humanHead(r, { brows: true, skin: VO_SAT });
  r.on('head').glow.box(0.22, 0.035, 0.02, MAT_SAT, 0, 0.75, 0.215);
  if (!thay.dau) {
    helmet(r, { color: IRON, band: C.bronze, bandH: 0.05, bandPattern: true, ridge: C.gold, neck: 0.14, cheek: 0.1, guard: IRON, guardTrim: C.gold, gem: C.red });
    // Miện lá sắt khảm đỏ son, nan vàng, dựng trên vành mũ.
    mien(r, { ...MIEN, color: IRON, inlay: C.red, bar: C.gold, disc: C.gold, discRim: C.bronzeDark, curls: C.gold, puff: 0.03, h: 0.28, w: 0.085, y: 0.835, discR: 0.095 });
  }
  if (!thay.tay) r.vuKhi(() => r.local('hand', GRIP_R, null, (s) => giongWeapon(s, bamboo)));
}

/** Gióng cưỡi ngựa: giơ cao roi, quật xuống, quét tre một vòng (kỹ năng), ngã. */
function poseGiongRider(b: Human, a: Act): void {
  beginPose(b, a.time);
  // Tay trái cầm cương; tay phải giơ cao roi, ngả ra sau và chếch ra ngoài.
  b.armL.rotation.set(-0.92, 0.12, -0.12);
  b.armR.rotation.set(-2.68, 0, 0.36);
  b.hand.rotation.set(-0.48, 0, -0.28);
  if (a.skill !== undefined) {
    // Nhổ tre: giơ cao lấy đà, bổ xuống ngang người, quét một vòng quanh mình, rồi giơ lại.
    const k = a.skill;
    if (k < 0.15) {
      const w = smooth(k, 0, 0.15);
      b.armR.rotation.x = lerp(-2.68, -3.1, w);
      b.hand.rotation.x = lerp(-0.48, -0.9, w);
    } else if (k < 0.85) {
      const down = smooth(k, 0.15, 0.3);
      const turn = Math.PI * 2 * smooth(k, 0.35, 0.85);
      b.armR.rotation.set(lerp(-3.1, -1.5, down), turn, lerp(0.36, 0, down));
      b.hand.rotation.set(lerp(-0.9, Math.PI / 2, down), turn, 0);
      b.chest.rotation.set(0.16 * down, 0.22 * Math.sin(turn), 0);
    } else {
      const back = smooth(k, 0.85, 1);
      b.armR.rotation.set(lerp(-1.5, -2.68, back), 0, lerp(0, 0.36, back));
      b.hand.rotation.set(lerp(Math.PI / 2, -0.48, back), 0, lerp(0, -0.28, back));
    }
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(-2.68, -3.05, w), 0, 0.25);
    b.armL.rotation.set(lerp(-0.92, -2.4, w), 0, -0.35);
    b.chest.rotation.x = -0.12 * w;
  } else if (a.act === 'fight' && a.strike !== undefined) {
    const e = Math.sin(Math.PI * a.strike);
    b.armR.rotation.x = lerp(-2.68, -0.68, e);
    b.hand.rotation.x = lerp(-0.48, 1.62, e);
    b.chest.rotation.x = 0.32 * e;
  } else if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
  }
  b.hips.position.copy(b.hips.userData.rest as THREE.Vector3);
  b.legL.rotation.set(-0.35, 0, -0.82);
  b.legR.rotation.set(-0.35, 0, 0.82);
  gripHands(b, ARM * K_GIONG);
}

/** Gióng xuống ngựa đứng chầu trong sân Điện: roi sắt (hay tre) dựng bên phải, tay trái nắm hờ, thở nhẹ. */
function poseGiongStand(b: Human, a: Act): void {
  const t = a.time ?? 0;
  beginPose(b, t);
  b.armR.rotation.set(-0.2, 0, 0.2);
  b.hand.rotation.set(0.12 + 0.02 * Math.sin(t * 1.2), 0, -0.12);
  b.armL.rotation.set(-0.3, 0, -0.26);
  gripHands(b, ARM * K_GIONG);
}

// Cậu bé lên ba ngồi bệt trên chiếu.
const CHILD: Defs = {
  ...BASE,
  cHips: { parent: 'base', at: [0, 0.1, 0] },
  cChest: { parent: 'cHips', at: [0, 0.12, 0] },
  cHead: { parent: 'cChest', at: [0, 0.38, 0] },
  cArmL: { parent: 'cChest', at: [-0.135, 0.32, 0.02] },
  cArmR: { parent: 'cChest', at: [0.135, 0.32, 0.02] },
};

/** Cậu bé lên ba ngồi bệt trên chiếu cói viền điều, mặc yếm đào thêu trống đồng, đeo kiềng vàng, đầu 3 chỏm tóc đào. */
function drawChild(r: Rig): void {
  const base = r.on('base');
  base.band.box(0.72, 0.032, 0.58, C.thatch, 0, 0.016, 0.04);
  base.plain.box(0.75, 0.026, 0.04, C.red, 0, 0.018, 0.32);
  base.plain.box(0.75, 0.026, 0.04, C.red, 0, 0.018, -0.24);
  base.plain.box(0.04, 0.026, 0.58, C.red, -0.355, 0.018, 0.04);
  base.plain.box(0.04, 0.026, 0.58, C.red, 0.355, 0.018, 0.04);
  base.plain.cyl(0.065, 0.042, 0.055, C.bronze, 0.25, 0.055, 0.18, undefined, 10);
  base.plain.sphere(0.058, C.cream, 0.25, 0.088, 0.18, [1, 0.7, 1], 8);
  figure(r as unknown as HumanRig, 'giongBe', childPieces);
}

/** Thân cậu bé nặn liền khối: bụng tròn, chân duỗi trước, tay mũm mĩm, đầu to má phúng phính; yếm, kiềng, vòng. */
function childPieces(detail: number): Piece[] {
  const body = new Clay(VO_SAT);
  body.add('cChest', ellipsoid([0, 0.215, 0], [0.142, 0.16, 0.125]), { k: 0 });
  body.add('cChest', ellipsoid([0, 0.17, 0.03], [0.138, 0.12, 0.118]), { k: 0.05 });
  body.add('cChest', cone([0, 0.3, -0.005], [0, 0.4, 0], 0.075, 0.062), { k: 0.04 });
  body.add('cHips', ellipsoid([0, 0.1, -0.015], [0.15, 0.075, 0.13]), { k: 0.04 });
  for (const s of [-1, 1]) {
    body.add('cHips', cone([s * 0.078, 0.085, 0.02], [s * 0.095, 0.08, 0.23], 0.058, 0.046), { k: 0.03 });
    body.add('cHips', ellipsoid([s * 0.097, 0.1, 0.262], [0.042, 0.055, 0.034]), { k: 0.025 });
    const arm = s < 0 ? 'cArmL' : 'cArmR';
    body.add(arm, cone([s * 0.128, 0.31, 0.01], [s * 0.172, 0.15, 0.075], 0.042, 0.034), { k: 0.03 });
    body.add(arm, ellipsoid([s * 0.178, 0.125, 0.088], [0.04, 0.042, 0.04]), { k: 0.02 });
  }
  const out: Piece[] = [clayPiece(body.build({ kind: 'nets', min: [-0.27, 0.0, -0.17], max: [0.27, 0.43, 0.32], cell: 0.011 / detail, target: Math.round(1100 * detail) }))];
  // Yếm đào thêu mặt trống đồng.
  const chest = body.only(['cChest']);
  const P = (u: number, v: number): V3 => {
    const y = 0.33 - 0.2 * v;
    const th = Math.PI / 2 + (u - 0.5) * 2 * (0.5 + 0.25 * Math.min(1, v * 1.5));
    const rr = radiusAt(chest, [0, y, 0.0], [Math.cos(th), 0, Math.sin(th)], 0.3) + 0.006;
    return [Math.cos(th) * rr, y, Math.sin(th) * rr];
  };
  const inward = (u: number, v: number): V3 => {
    const th = Math.PI / 2 + (u - 0.5) * 2 * (0.5 + 0.25 * Math.min(1, v * 1.5));
    return [-Math.cos(th), 0, -Math.sin(th)];
  };
  out.push(rigid(slab(P, inward, Math.max(4, Math.round(6 * detail)), Math.max(3, Math.round(4 * detail)), 0.008, C.red, true), 'cChest', 'band'));
  const plateF: Sdf = (x, y, z) => chest(x, y, z) - 0.015;
  const c = hit(plateF, [0, 0.235, 0.5], [0, 0, -1]) ?? [0, 0.235, 0.14];
  out.push(rigid(decal(plateF, c, { r: 0.058, lift: 0.004, seg: segs(18, detail, 12), rings: 2 }, C.gold), 'cChest', 'drum'));
  const kieng = new THREE.TorusGeometry(0.098, 0.014, 6, 18);
  kieng.rotateX(Math.PI / 2 + 0.2);
  kieng.translate(0, 0.362, 0.02);
  out.push(prim(kieng, C.gold, 'cChest'));
  for (const s of [-1, 1]) {
    const v = new THREE.TorusGeometry(0.04, 0.009, 5, 12);
    v.lookAt(new THREE.Vector3(s * 0.044, -0.16, 0.065));
    v.translate(s * 0.166, 0.165, 0.063);
    out.push(prim(v, C.gold, s < 0 ? 'cArmL' : 'cArmR'));
    const a = new THREE.TorusGeometry(0.05, 0.009, 5, 12);
    a.translate(s * 0.093, 0.082, 0.205);
    out.push(prim(a, C.gold, 'cHips'));
  }
  // Đầu to tròn, má phúng phính, mắt to có đốm sáng, má hồng, miệng chúm.
  const head = new Clay(VO_SAT);
  head.add('cHead', ellipsoid([0, 0.585, 0], [0.24, 0.228, 0.226]), { k: 0 });
  for (const s of [-1, 1]) head.add('cHead', ellipsoid([s * 0.11, 0.515, 0.12], [0.075, 0.062, 0.07]), { k: 0.06 });
  head.add('cHead', ellipsoid([0, 0.55, 0.21], [0.022, 0.02, 0.016]), { k: 0.02 });
  const on = (x: number, y: number): V3 => hit(head.dist, [x, y, 0.5], [0, 0, -1]) ?? [x, y, 0.21];
  const paints = [-1, 1].flatMap((s) => [
    head.layer('cHead', ellipsoid(on(s * 0.086, 0.578), [0.034, 0.046, 0.03]), C.ink, 2),
    head.layer('cHead', sphere(on(s * 0.076, 0.595), 0.013), C.cream, 2),
    head.layer('cHead', ellipsoid(on(s * 0.088, 0.64), [0.03, 0.008, 0.03], [0, 0, -s * 0.15]), C.hair, 1),
    head.layer('cHead', ellipsoid(on(s * 0.135, 0.515), [0.038, 0.022, 0.03]), 0xe58a6a),
  ]);
  paints.push(head.layer('cHead', ellipsoid(on(0, 0.497), [0.022, 0.009, 0.03]), C.red, 1));
  out.push(clayPiece(head.build({ kind: 'radial', c: [0, 0.585, 0], detail: Math.max(3, Math.round(4 * detail)), rmax: 0.34, front: 0.3 }, paints)));
  for (const s of [-1, 1]) {
    const ear = new THREE.SphereGeometry(0.036, 8, 6);
    ear.scale(0.55, 1, 0.9);
    ear.translate(s * 0.232, 0.57, 0);
    out.push(prim(ear, VO_SAT, 'cHead'));
  }
  out.push(...tuftsPieces({ color: C.hair, front: [0, 0.8, 0.07], side: [0.15, 0.745, -0.02], size: 0.08 }, detail, 'cHead'));
  return out;
}

/** Cậu bé lắc lư, hai tay đập đập xuống chiếu. */
function poseChild(b: B, a: Act): void {
  for (const k of Object.keys(b)) b[k].rotation.set(0, 0, 0);
  const t = a.time ?? 0;
  b.cChest.rotation.z = 0.08 * Math.sin(t * 1.5);
  b.cHead.rotation.z = -0.05 * Math.sin(t * 1.5);
  b.cArmR.rotation.x = -0.6 * Math.max(0, Math.sin(t * 3));
  b.cArmL.rotation.x = -0.6 * Math.max(0, Math.sin(t * 3 + Math.PI));
}

const K_TEEN = 1.28;

/** Thiếu niên Gióng: cao hẳn lên, đeo kiềng đồng, yếm đỏ thêu trống đồng, ôm liễn cơm đầy, cạnh chân là chồng bát và nồi đất. */
function drawTeen(r: Rig): void {
  const base = r.on('base').plain;
  for (let i = 0; i < 4; i++) {
    base.cyl(0.135, 0.08, 0.075, i % 2 ? C.bronze : C.bronzeLight, 0.42, 0.038 + i * 0.068, 0.12, [0, 0, (i % 2 ? 1 : -1) * 0.05], 10);
  }
  base.sphere(0.16, C.earthDark, -0.42, 0.13, 0.08, [1.1, 0.88, 1.1], 10);
  base.cyl(0.13, 0.11, 0.045, C.earth, -0.42, 0.24, 0.08, undefined, 10);
  base.sphere(0.11, C.cream, -0.42, 0.26, 0.08, [1, 0.6, 1], 8);

  drawBig(r, [0, 0, 0], K_TEEN, (h) => {
    humanBody(h, { cloth: C.red, pattern: true, belt: C.bronze, armband: C.bronze, skin: VO_SAT });
    yem(h, { color: C.red, pattern: true, disc: C.gold, top: 0.575, bottom: 0.415 });
    necklace(h, { color: C.gold, r: 0.068, y: 0.575, z: 0.01, tilt: 0.15, thick: 0.01 });
    humanHead(h, { skin: VO_SAT });
    h.on('head').glow.box(0.2, 0.03, 0.02, MAT_SAT, 0, 0.75, 0.215);
    tufts(h, { color: IRON, front: [0, 0.955, 0.055], side: [0.13, 0.89, -0.02], size: 0.068 });
    h.local('handL', GRIP_L, null, (s) => {
      s.band.cyl(0.15, 0.088, 0.11, C.bronze, 0, 0.03, 0.06, undefined, 12);
      s.plain.sphere(0.138, C.cream, 0, 0.095, 0.06, [1, 0.8, 1], 10);
    });
    h.local('hand', GRIP_R, null, (s) => {
      for (const dx of [-0.02, 0.02]) s.plain.box(0.013, 0.28, 0.013, BAMBOO_GOLD, dx, 0.12, 0);
      s.plain.sphere(0.036, C.cream, 0, 0.26, 0, [1.1, 0.9, 1], 7);
    });
  });
}

/** Thiếu niên ôm bát, gắp cơm đưa lên miệng, cúi đầu ăn. */
function poseTeen(b: B, a: Act): void {
  const h = b as unknown as Human;
  beginPose(h, a.time);
  const t = a.time ?? 0;
  const c = Math.max(0, Math.sin(t * 3));
  h.armL.rotation.set(-1.0, 0.45, 0);
  h.armR.rotation.set(lerp(-0.9, -1.9, c), 0.35, 0);
  h.hand.rotation.set(lerp(0.6, -0.3, c), 0, 0);
  h.head.rotation.x = 0.22 * c;
  gripHands(h, ARM * K_TEEN);
}

/**
 * Thánh Gióng theo từng dáng: cậu bé lên ba ngồi trên chiếu, thiếu niên ôm bát cơm, tráng sĩ cưỡi ngựa sắt giơ cao
 * roi sắt (hay cây tre khi roi đã gãy), lửa phun ra từ mõm ngựa. `glow`: Phù Đổng Thiên Vương hiển linh, có hào quang.
 * `onFoot`: tráng sĩ xuống ngựa, đứng chầu trong sân Điện (tướng đứng trong sân không cưỡi thú).
 */
export function makeGiong(look: GiongLook, opts: { bamboo?: boolean; glow?: boolean; onFoot?: boolean; anh?: boolean } = {}): THREE.Group {
  if (look === 'be') {
    const { group, bones } = skinRig(
      shapeFor('giong:be', () => {
        const r = new RigBuilder(CHILD);
        drawChild(r);
        return r.build();
      }),
    );
    return finish(group, (a) => poseChild(bones, a));
  }
  if (look === 'thieuNien') {
    const { group, bones } = skinRig(
      shapeFor('giong:thieuNien', () => {
        const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_TEEN) });
        drawTeen(r);
        return r.build();
      }),
    );
    return finish(group, (a) => poseTeen(bones, a));
  }
  if (opts.onFoot) {
    const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_GIONG) });
    r.ghiAnh = !!opts.anh;
    drawBig(r, [0, 0, 0], K_GIONG, (h) => drawGiongRider(h, opts.bamboo ?? false));
    const shape = r.build();
    const { group, bones } = skinRig(shape);
    if (opts.glow) addHalo(group, 'lua', 1.72, -0.44);
    return anhNeu(finish(group, (a) => poseGiongStand(bones as unknown as Human, a)), shape, 'giong', opts.anh);
  }
  const r = new RigBuilder({ ...BASE, ...ironHorse(K_HORSE), ...bigHuman('qBody', GIONG_AT, K_GIONG) });
  r.ghiAnh = !!opts.anh;
  drawIronHorse(r, K_HORSE);
  drawBig(r, GIONG_AT, K_GIONG, (h) => drawGiongRider(h, opts.bamboo ?? false));
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  // Luồng lửa phun nhiều tầng từ mõm ngựa sắt, gắn vào đầu ngựa để theo đầu ngựa gật.
  const flames: THREE.Mesh[] = [];
  const flameRoot = new THREE.Group();
  flameRoot.position.set(0, -0.1 * K_HORSE, 0.34 * K_HORSE);
  bones.qHead.add(flameRoot);
  for (const [rr, len, color, zOff, rx, ry, rz] of [
    [0.125, 0.6, C.fire, 0.25, Math.PI / 2 + 0.06, 0, 0],
    [0.082, 0.44, C.ember, 0.2, Math.PI / 2 + 0.05, 0, 0],
    [0.048, 0.28, FLAME_CORE, 0.14, Math.PI / 2 + 0.04, 0, 0],
    [0.068, 0.4, C.fire, 0.21, Math.PI / 2 + 0.1, 0, 0.24],
    [0.068, 0.4, C.fire, 0.21, Math.PI / 2 + 0.1, 0, -0.24],
  ] as const) {
    const flame = new THREE.Mesh(new THREE.ConeGeometry(rr, len, 8), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 }));
    flame.position.set(-Math.sin(rz) * 0.07, 0, zOff);
    flame.rotation.set(rx, ry, rz);
    flameRoot.add(flame);
    flames.push(flame);
  }
  if (opts.glow) addHalo(group, 'lua', 2.5, -0.44);
  const out = finish(group, (a) => {
    poseGiongRider(bones as unknown as Human, a);
    const e = a.act === 'fight' && a.strike !== undefined ? Math.sin(Math.PI * a.strike) : 0;
    poseIronHorse(bones, a, e);
    const t = a.time ?? 0;
    flames.forEach((f, i) => f.scale.set(1, 0.78 + 0.42 * Math.abs(Math.sin(t * 10 + i * 1.1)), 1));
  });
  return anhNeu(out, shape, 'giong', opts.anh);
}

// ---------- Sơn Tinh ----------

const K_SON = 1.45;
const JADE = 0x5fd89a;

/**
 * Quyền trượng Sơn Thần: cán gỗ cổ thụ xoắn mắt gỗ, ba đai đồng, đốc bịt đồng; bệ đồng hoa văn nâng bốn vuốt vàng ôm
 * khối đá thiêng ba đỉnh núi Tản Viên (đá đẽo nhiều mặt), giữa khối có mạch ngọc sáng, lá rừng mọc quanh cổ trượng.
 * Đầu trượng cao ngang đầu người cầm.
 */
export function sonStaff(s: Parts): void {
  const p = s.plain;
  p.cyl(0.03, 0.022, 0.08, C.bronzeDark, 0, -0.2, 0, undefined, 8);
  p.sphere(0.032, C.gold, 0, -0.25, 0, [1, 1, 1], 7);
  p.cyl(0.03, 0.036, 1.0, C.woodDark, 0, 0.3, 0, undefined, 8);
  // Mắt gỗ sần trên cán.
  for (const [y, a] of [[0.05, 0.4], [0.38, 2.5], [0.62, 4.4]] as const) p.sphere(0.022, C.wood, Math.cos(a) * 0.03, y, Math.sin(a) * 0.03, [1, 1.4, 1], 6);
  for (const y of [-0.05, 0.25, 0.55]) p.cyl(0.038, 0.038, 0.026, C.bronze, 0, y, 0, undefined, 9);
  chuoiGo(p);
  // Bệ đồng, bốn vuốt vàng ôm đá.
  s.band.cyl(0.062, 0.044, 0.08, C.bronze, 0, 0.83, 0, undefined, 10);
  p.cyl(0.07, 0.062, 0.026, C.gold, 0, 0.88, 0, undefined, 10);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    p.cone(0.016, 0.11, C.gold, Math.cos(a) * 0.06, 0.94, Math.sin(a) * 0.06, [Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45], 5);
  }
  // Đá thiêng nhiều mặt: khối giữa, ba đỉnh núi.
  p.add(new THREE.IcosahedronGeometry(0.085, 0), C.rockDark, 0, 0.97, 0, [0.3, 0.5, 0], [1.05, 1.0, 0.9]);
  p.add(new THREE.ConeGeometry(0.06, 0.17, 5), C.rock, 0, 1.08, 0, [0.05, 0.4, 0.05]);
  for (const side of [-1, 1]) p.add(new THREE.ConeGeometry(0.045, 0.12, 5), C.rock, side * 0.062, 1.03, 0.005, [0, 0.9, -side * 0.38]);
  p.cone(0.022, 0.04, C.cream, 0, 1.155, 0, undefined, 5);
  s.glow.sphere(0.028, JADE, 0, 0.98, 0.07, [0.8, 1.25, 0.55], 6);
  s.glow.sphere(0.016, JADE, 0.05, 1.0, 0.055, [0.8, 1.2, 0.6], 5);
  // Lá rừng dẹt quanh cổ trượng.
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    p.add(new THREE.ConeGeometry(0.03, 0.13, 4), C.leaf[i % 4], Math.cos(a) * 0.07, 0.88, Math.sin(a) * 0.07, [Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9], [1, 1, 0.35]);
  }
}

/** Chỗ tay nắm trượng quấn dây mây. */
function chuoiGo(p: Parts['plain']): void {
  for (let i = 0; i < 4; i++) p.cyl(0.039, 0.039, 0.014, C.thatchDark, 0, -0.08 + i * 0.045, 0, [0.22, 0, 0], 8);
}

/** Sơn Tinh, chúa vùng non cao: giáp đồng chạm trống đồng, vai đắp đá núi Ba Vì, váy thổ cẩm và lá rừng, mũ Sơn Vương. */
/** Kỹ sư Vũ Sơn (mã cũ Sơn Tinh): đồ bảo hộ cam sọc phản quang, giáp thép, mũ bảo hộ vàng đèn trán (Đất Việt 2350). */
const BAO_HO = 0xe8792b;
const MU_VANG = 0xffc23a;

function drawSon(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, {
    legs: 0x3f4a3a,
    cloth: BAO_HO,
    pattern: false,
    top: C.hanIron,
    belt: C.bronzeDark,
    armband: C.gold,
    greaves: C.bronzeDark,
    greavesTrim: C.gold,
    knee: C.rock,
    bracer: C.bronzeDark,
    bracerTrim: C.gold,
  });
  // Đai lưng Sơn Vương khảm ngọc xanh, váy lá rừng, phiến đá che hông.
  buckle(h, { color: C.gold, gem: JADE, glow: true });
  if (!thay.than) skirtArmor(h, { color: C.rockDark, trim: MU_VANG, rows: 1, to: 0.23, panels: [0, Math.PI], half: 0.45 });
  // Giáp ngực Đông Sơn, hộ tâm mặt trống đồng, áo choàng rừng già viền đồng.
  if (!thay.than) {
    armor(h, { color: C.hanIron, trim: MU_VANG, y0: 0.395, y1: 0.6 });
    chestDisc(h, { color: C.gold, drum: true, r: 0.072, rim: C.hanIronDark, thick: 0.02 });
  }
  if (!thay.lung) cloak(h, { color: 0x3f4a3a, trim: MU_VANG, clasp: C.gold, hem: 0.14 });
  // Giáp vai đá núi Ba Vì: lớp giáp viền vàng, trên đắp khối đá có chóp và mầm cây.
  if (!thay.than) {
    pauldrons(h, { color: C.rockDark, trim: C.gold, size: 1.05 });
    shoulderRocks(h, { color: C.rock, dark: C.rockDark, sprout: C.leaf[1], size: 1.05 });
  }

  // Khuôn mặt uy nghi có râu ngắn, vành miện đồng khảm ngọc núi, hai sừng vàng, miện lá đồng khảm xanh rừng
  humanHead(h, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.1 });
  hairCap(h);
  // Mũ bảo hộ vàng vành rộng, đèn trán, mặt trời trống đồng trên đỉnh mũ.
  if (!thay.dau) {
    helmet(h, { color: MU_VANG, rim: 0.8, lift: 0.02, band: C.hanIronDark, bandH: 0.03, ridge: MU_VANG, brow: C.hanIronDark });
    h.on('head').glow.sphere(0.035, 0xfff2c0, 0, 0.86, 0.22, [1, 1, 0.6], 8);
    mien(h, { ...MIEN, color: C.hanIron, inlay: JADE, bar: MU_VANG, count: 3, disc: C.gold, discRim: C.hanIronDark, h: 0.18, w: 0.07, y: 0.92, discR: 0.08 });
  }
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, sonStaff));
}

/** Sơn Tinh chống gậy; đi; vung gậy bổ; dời non (giơ gậy quá đầu, dộng xuống đất); thắng thì giơ cao gậy. */
function poseSon(b: Human, a: Act): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  // Tay phải chống gậy, gậy khẽ đung đưa; tay trái nắm lại trước ngực.
  b.armR.rotation.z = 0.25;
  b.hand.rotation.set(0.05 + 0.05 * Math.sin(t * 1.3), 0, -0.08);
  b.armL.rotation.set(-1.25, 0.6, 0);
  if (a.skill !== undefined) {
    const k = a.skill;
    const up = k < 0.55 ? smooth(k, 0, 0.3) : 1 - smooth(k, 0.55, 0.75);
    const slam = k >= 0.55 ? smooth(k, 0.55, 0.7) * (1 - smooth(k, 0.85, 1)) : 0;
    b.armR.rotation.set(lerp(-0.3, -3.0, up), 0, 0.2);
    b.armL.rotation.set(lerp(-1.25, -2.7, up), lerp(0.6, 0, up), lerp(0, -0.3, up));
    b.hand.rotation.set(lerp(0.05, -0.2, up), 0, 0);
    b.hips.position.y -= 0.06 * slam;
    b.chest.rotation.x = 0.25 * slam - 0.1 * up;
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(-3.0 * w, 0, 0.25);
    b.armL.rotation.set(lerp(-1.25, -2.6, w), lerp(0.6, 0, w), -0.4 * w);
    b.hand.rotation.set(lerp(0.05, -0.2, w), 0, 0);
  } else if (a.act === 'walk') {
    const sw = walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.8);
    b.armR.rotation.x = -0.2 + 0.2 * sw;
    b.hand.rotation.set(0.25, 0, -0.08);
    b.armL.rotation.set(-1.25 - 0.15 * sw, 0.6, 0);
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.25, 0.45);
    stance(b, lerp(0.2, 0.45, e), lerp(0.2, 0.35, e));
    b.chest.rotation.set(lerp(-0.08, 0.35, e), lerp(0.2, -0.2, e), 0);
    b.armR.rotation.set(lerp(-2.9, -0.9, e), 0, 0.15);
    b.hand.rotation.set(lerp(-0.6, 1.7, e), 0, 0);
  } else if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
  }
  gripHands(b, ARM * K_SON);
}

function sonDefs(rock: boolean): Defs {
  return { ...BASE, ...bigHuman('base', [0, rock ? 0.32 : 0, 0], K_SON) };
}

function drawSonAll(r: Rig, rock: boolean): void {
  if (rock) {
    const p = r.on('base').plain;
    // Bệ núi đá Tản Viên nhiều tầng bậc, đốm rêu xanh và bụi cây rừng
    p.cyl(0.46, 0.64, 0.22, C.rockDark, 0, 0.11, 0, undefined, 8);
    p.cyl(0.34, 0.46, 0.16, C.rock, 0, 0.25, 0, undefined, 7);
    p.cone(0.32, 0.34, C.rock, 0.34, 0.17, -0.18, [0, 0, -0.2], 6);
    p.cone(0.28, 0.3, C.rockDark, -0.34, 0.15, -0.16, [0, 0, 0.22], 6);
    p.sphere(0.24, C.leaf[2], -0.34, 0.12, 0.22, [1.2, 0.65, 1], 7);
    p.cone(0.18, 0.24, C.leaf[1], 0.3, 0.14, 0.24, undefined, 5);
  }
  drawBig(r, [0, rock ? 0.32 : 0, 0], K_SON, drawSon);
}

/**
 * Sơn Tinh. `rock`: đứng trên mỏm đá (khi đứng chờ ở kinh đô). `glow`: hiển linh, có hào quang.
 */
export function makeSonTinh(opts: { rock?: boolean; glow?: boolean; anh?: boolean } = {}): THREE.Group {
  const rock = opts.rock ?? false;
  const r = new RigBuilder(sonDefs(rock));
  r.ghiAnh = !!opts.anh;
  drawSonAll(r, rock);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  if (opts.glow) addHalo(group, 'nui', (rock ? 0.32 : 0) + 1.5, -0.38);
  return anhNeu(finish(group, (a) => poseSon(bones as unknown as Human, a)), shape, 'sonTinh', opts.anh);
}

/** Tượng Sơn Tinh bản tĩnh, cho Đền Tản Viên. */
export function bakeSonTinh(): THREE.Group {
  const r = new RigBuilder(sonDefs(false));
  drawSonAll(r, false);
  return bakeRig(r.build(), (b) => poseSon(b as unknown as Human, { act: 'stand' }));
}

// ---------- Thủy Tinh ----------

const K_THUY = 1.28;
const THUY_AT: V3 = [0, 0.36, 0];

/** Đinh ba Hải Vương: cán đồng đen chạm vảy giao long, bầu đồng khảm thủy châu, ba mũi đinh ba uốn vây cá sắc bén. */
function trident(s: Parts): void {
  const p = s.plain;
  // Đốc đinh ba hình vây đuôi cá
  p.cone(0.042, 0.12, C.gold, 0, -0.26, 0, [Math.PI, 0, 0], 5);
  // Cán đồng đen có các khoen vàng
  p.cyl(0.024, 0.028, 1.32, C.bronzeDark, 0, 0.42, 0, undefined, 7);
  for (const y of [0.1, 0.5, 0.82]) {
    p.cyl(0.033, 0.033, 0.028, C.gold, 0, y, 0, undefined, 8);
  }
  // Cổ đinh ba hoa văn trống đồng + viên thủy châu phát sáng
  s.band.cyl(0.048, 0.036, 0.09, C.bronze, 0, 0.98, 0, undefined, 10);
  s.glow.sphere(0.038, C.ghost, 0, 1.04, 0.032, [1, 1, 0.7], 7);
  // Gọng ngang hình sừng thuồng luồng và 3 mũi đinh ba
  p.box(0.26, 0.042, 0.04, C.gold, 0, 1.05, 0);
  for (const side of [-1, 1]) {
    p.box(0.032, 0.14, 0.034, C.bronzeLight, side * 0.115, 1.11, 0, [0, 0, -side * 0.18]);
    p.cone(0.03, 0.22, C.gold, side * 0.13, 1.25, 0, [0, 0, -side * 0.08], 4);
    // Ngạnh vây bên ngoài
    p.cone(0.022, 0.09, C.bronzeLight, side * 0.16, 1.12, 0, [0, 0, -side * 0.85], 4);
  }
  // Mũi chính giữa dài và sắc
  p.cone(0.036, 0.3, C.gold, 0, 1.24, 0, undefined, 4);
}

/** Thủy Tinh, chúa miền nước thẳm: giáp vảy giao long, râu rong biển, mão Long Vương khảm thủy châu, đứng trên xoáy sóng cuộn. */
function drawThuy(r: Rig): void {
  const base = r.on('base');
  const p = base.plain;
  // Xoáy nước biển sâu 2 tầng và 10 ngọn sóng bạc đầu cuộn trào
  p.cyl(0.46, 0.58, 0.22, C.ditchWater, 0, 0.11, 0, undefined, 14);
  p.cyl(0.38, 0.46, 0.16, C.sea, 0, 0.24, 0, undefined, 14);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rad = i % 2 ? 0.44 : 0.4;
    p.cone(
      0.13,
      i % 2 ? 0.38 : 0.3,
      i % 2 ? C.foam : C.sea,
      Math.cos(a) * rad,
      0.32,
      Math.sin(a) * rad,
      [Math.sin(a) * 0.48, 0, -Math.cos(a) * 0.48],
      6,
    );
  }
  p.sphere(0.38, C.foam, 0, 0.31, 0, [1.05, 0.36, 1.05], 12);

  drawBig(r, THUY_AT, K_THUY, (h) => {
    humanBody(h, {
      legs: C.ditchWater,
      cloth: C.sea,
      long: true,
      pattern: true,
      top: C.serpent,
      sleeves: C.sea,
      belt: C.gold,
      armband: C.gold,
      bracer: C.serpent,
      bracerTrim: C.gold,
    });
    // Đai lưng khảm thủy châu phát sáng, vạt bọt sóng trước bụng, tấm giáp hông vảy thuồng luồng.
    buckle(h, { color: C.gold, gem: C.ghost, glow: true });
    apron(h, { color: C.foam, to: 0.14, half: 0.36, pattern: true, trim: C.gold });
    skirtArmor(h, { color: C.serpent, trim: C.gold, rows: 2, to: 0.2, panels: [0, Math.PI], half: 0.48 });
    // Giáp vảy giao long, hộ tâm mặt trống đồng có thủy châu, áo choàng thủy triều viền bọt sóng.
    armor(h, { color: C.serpent, trim: C.gold, rows: 3, scales: true, y0: 0.395, y1: 0.6 });
    chestDisc(h, { color: C.gold, drum: true, r: 0.07, thick: 0.03, boss: C.ghost, glow: true });
    cloak(h, { color: C.sea, trim: C.foam, clasp: C.gold, hem: 0.12 });
    // Giáp vai vây thuồng luồng, gai vây cong vút.
    pauldrons(h, { color: C.serpent, trim: C.gold, layers: 2, size: 1.1, spike: C.gold });

    // THỦY-X (mã cũ Thủy Tinh): trí máy điều khiển nước, mặt kim loại xanh biển, dải mắt sáng, mão vây rồng thép.
    humanHead(h, { blush: false, skin: 0x6f9aa8 });
    h.on('head').glow.box(0.24, 0.035, 0.02, C.ghost, 0, 0.75, 0.215);
    helmet(h, { color: C.bronze, rim: 0.81, band: C.gold, bandH: 0.04, chevron: C.gold, gem: C.ghost, glow: true, horns: { color: C.gold, len: 0.17, r: 0.03 } });
    plumes(h, [C.sea, C.foam, C.gold], { count: 7, len: 0.38, spread: 0.26, y: 0.97, z: -0.06 });
    h.local('hand', GRIP_R, null, trident);
  });
}

/** Thủy Tinh đứng trên sóng (không bước), đâm đinh ba; hô mưa (kỹ năng) thì giơ đinh ba lên trời, ngửa mặt. */
function poseThuy(b: Human, a: Act): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  b.armR.rotation.z = 0.22;
  b.hand.rotation.set(0.06, 0, -0.06);
  b.armL.rotation.set(-0.5, 0, -0.35);
  b.chest.rotation.z = 0.05 * Math.sin((a.act === 'walk' ? (a.phase ?? 0) * 0.5 : t * 1.4));
  if (a.skill !== undefined) {
    const up = Math.sin(Math.PI * a.skill);
    b.armR.rotation.set(lerp(0, -3.0, up), 0, 0.2);
    b.armL.rotation.set(lerp(-0.5, -2.6, up), 0, -0.3);
    b.hand.rotation.set(lerp(0.06, -0.15, up), 0, 0);
    b.head.rotation.x = -0.3 * up;
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike);
    b.chest.rotation.set(lerp(0.1, 0.3, e), lerp(0.25, -0.25, e), 0);
    b.armR.rotation.set(lerp(-0.5, -1.4, e), 0, lerp(0.15, 0.05, e));
    b.hand.rotation.set(lerp(1.3, 1.57, e), -b.chest.rotation.y, 0);
  } else if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
  }
  gripHands(b, ARM * K_THUY);
}

const THUY_DEFS = (): Defs => ({ ...BASE, ...bigHuman('base', THUY_AT, K_THUY) });

/** Thủy Tinh có xương, cho trận đánh. */
export function makeThuyTinh(): THREE.Group {
  const { group, bones } = skinRig(
    shapeFor('thuyTinh', () => {
      const r = new RigBuilder(THUY_DEFS());
      drawThuy(r);
      return r.build();
    }),
  );
  return finish(group, (a) => poseThuy(bones as unknown as Human, a));
}

/** Thủy Tinh bản tĩnh. */
export function bakeThuyTinh(): THREE.Group {
  const r = new RigBuilder(THUY_DEFS());
  drawThuy(r);
  return bakeRig(r.build(), (b) => poseThuy(b as unknown as Human, { act: 'stand' }));
}

// ---------- An Dương Vương ----------

const K_ADV = 1.45;

/**
 * Rìu chiến hoàng gia (Việt đồng lưỡi xéo Đông Sơn): cán gỗ mun bịt vàng, hai đai vàng, tua đỏ; họng rìu khắc hoa văn
 * trống đồng; lưỡi đồng xéo hình mũi hài, mũi trên vểnh, gót dưới cong quặp, lưỡi sắc mài vàng, giữa bản rìu đúc mặt
 * trời nhiều tia và hai chim Lạc; đỉnh cán quả cầu vàng. Lưỡi trong mặt y–z, hướng +z.
 */
export function royalAxe(s: Parts): void {
  const p = s.plain;
  p.sphere(0.034, C.gold, 0, -0.17, 0, [1, 1, 1], 7);
  p.cyl(0.023, 0.026, 0.94, C.woodDark, 0, 0.32, 0, undefined, 8);
  for (const y of [0.08, 0.46]) p.cyl(0.03, 0.03, 0.026, C.gold, 0, y, 0, undefined, 8);
  tuaLua(p, 0.62, C.red, 0.042, 0.13, 5);
  s.band.cyl(0.036, 0.034, 0.15, C.bronze, 0, 0.72, 0, undefined, 10);
  const c = 0.72;
  const blade: [number, number][] = [
    [0.03, c + 0.06],
    ...cong([0.03, c + 0.06], [0.12, c + 0.07], [0.22, c + 0.17], 4),
    ...cong([0.22, c + 0.17], [0.27, c + 0.06], [0.25, c - 0.08], 5),
    ...cong([0.25, c - 0.08], [0.23, c - 0.18], [0.15, c - 0.24], 4),
    ...cong([0.15, c - 0.24], [0.13, c - 0.12], [0.03, c - 0.06], 4),
  ];
  luoiDet(p, blade, 0.03, C.bronze, true, 0, 0, 0, 0.008);
  // Lưỡi sắc mài vàng theo mép trước.
  luoiDet(p, [...cong([0.215, c + 0.15], [0.262, c + 0.06], [0.243, c - 0.08], 5), ...cong([0.243, c - 0.08], [0.225, c - 0.17], [0.16, c - 0.215], 3), ...cong([0.18, c - 0.17], [0.215, c - 0.07], [0.2, c + 0.12], 5)], 0.036, C.gold, true, 0, 0, 0, 0.002);
  // Mặt trời đúc nổi giữa bản rìu (hai mặt), hai chim Lạc bay quanh.
  for (const sx of [-1, 1]) {
    p.cyl(0.032, 0.032, 0.008, C.gold, sx * 0.016, c - 0.02, 0.13, [0, 0, Math.PI / 2], 10);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      p.box(0.006, 0.012, 0.026, C.gold, sx * 0.016, c - 0.02 + Math.sin(a) * 0.046, 0.13 + Math.cos(a) * 0.046, [-a, 0, 0]);
    }
    for (const [dy, dz] of [[0.09, 0.08], [-0.13, 0.12]] as const) p.box(0.006, 0.014, 0.05, C.bronzeDark, sx * 0.017, c + dy, dz, [0.3, 0, 0]);
  }
  p.sphere(0.04, C.gold, 0, 0.83, 0, [1, 1.1, 1], 8);
  p.cone(0.02, 0.05, C.gold, 0, 0.88, 0, undefined, 6);
}

/** An Dương Vương: hoàng bào đỏ son, giáp đồng vàng chạm mặt trống đồng, giáp vai Kim Quy, miện lá vàng khảm đỏ son của vua Âu Lạc. */
/** Tổng chỉ huy Vân Phong (mã cũ An Dương Vương): quân phục chỉ huy trắng ngà viền vàng, giáp thép trắng, áo choàng đỏ. */
const CHI_HUY = 0xe9e4d6;

function drawAdv(h: HumanRig, crossbow: boolean, thay: ThayDo = {}): void {
  humanBody(h, {
    legs: 0x3a3f46,
    cloth: CHI_HUY,
    long: true,
    pattern: false,
    top: CHI_HUY,
    sleeves: C.red,
    belt: C.gold,
    armband: C.gold,
    hem: C.gold,
    greaves: C.bronzeDark,
    greavesTrim: C.gold,
    bracer: C.bronze,
    bracerTrim: C.gold,
  });
  // Đai vàng đế vương, vạt lễ phục thêu hoa văn trước bụng, phiến giáp đùi mạ vàng.
  buckle(h, { color: C.gold, gem: C.red });
  apron(h, { color: C.red, to: 0.13, half: 0.38, pattern: false, trim: C.gold });
  // Giáp ngực hoàng gia, gương hộ tâm mặt trống đồng vàng ròng, giáp vai hai tầng, đại hồng bào viền vàng.
  if (!thay.than) {
    skirtArmor(h, { color: 0xf4f2ec, trim: C.gold, rows: 2, to: 0.2, panels: [0, Math.PI], half: 0.5 });
    armor(h, { color: 0xf4f2ec, trim: C.gold, y0: 0.395, y1: 0.6 });
    chestDisc(h, { color: C.gold, drum: true, r: 0.078, rim: C.goldDark, thick: 0.02 });
    pauldrons(h, { color: 0xf4f2ec, trim: C.gold, layers: 2, size: 1.15 });
  }
  if (!thay.lung) cloak(h, { color: C.red, trim: C.gold, clasp: C.gold, hem: 0.1 });

  // Khuôn mặt đế vương (râu mép + chòm râu cằm), vành miện vàng Âu Lạc chạm hoa văn trống đồng, hồng ngọc giữa trán,
  // miện lá vàng khảm đỏ son có mặt trời trống đồng.
  humanHead(h, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.12 });
  hairCap(h);
  // Miện lá vàng khảm đỏ son của vua Âu Lạc: để lộ tóc, vòng sắt, vành vàng, có chóp bậc và tai xoắn.
  if (!thay.dau) {
    diadem(h, { color: 0x3a3f46, y: 0.8, h: 0.03, puff: 0.014 });
    diadem(h, { color: C.gold, y: 0.828, h: 0.07, puff: 0.01, edge: C.goldDark, gem: 0xffe27a, glow: true });
    mien(h, { ...MIEN, color: C.gold, inlay: 0xffe27a, bar: C.ember, disc: C.gold, discRim: C.goldDark, finial: C.gold, curls: C.gold, h: 0.3, w: 0.085, y: 0.885, discR: 0.1 });
  }

  if (crossbow) {
    // Bao đựng tên thần Liên Châu đeo chéo sau lưng (bằng đồng mạ vàng, cắm 5 mũi tên đồng lửa)
    if (!thay.lung) h.local('chest', [0.13, 0.52, -0.17], [0.18, 0, -0.38], (s) => {
      s.band.cyl(0.058, 0.048, 0.36, C.gold, 0, 0, 0, undefined, 8);
      s.plain.cyl(0.064, 0.064, 0.036, C.bronzeDark, 0, 0.17, 0, undefined, 8);
      s.plain.cyl(0.054, 0.054, 0.03, C.bronzeDark, 0, -0.17, 0, undefined, 8);
      for (const [dx, dz] of [
        [-0.024, -0.01],
        [0.024, -0.01],
        [0, 0.018],
        [-0.014, 0.014],
        [0.014, 0.014],
      ] as const) {
        s.glow.cyl(0.009, 0.009, 0.18, C.ember, dx, 0.24, dz, undefined, 4);
        s.glow.cone(0.024, 0.075, C.fire, dx, 0.35, dz, undefined, 4);
      }
    });
    if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, (s) => sungKimQuang(s, 1.15 / K_ADV)));
  } else if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, [0, Math.PI / 2, 0], royalAxe));
}

/**
 * An Dương Vương cầm nỏ thần: nghỉ thì cầm nỏ ngang thắt lưng, mũi chúc xuống; đánh thì nâng nỏ ngang vai ngắm,
 * nỏ giật khi bắn; bắn nỏ thần (kỹ năng) hay thắng trận thì chĩa nỏ lên trời.
 * Cầm rìu (ở kinh đô khi chưa có nỏ): rìu dựng bên phải.
 */
function poseAdv(b: Human, a: Act, crossbow: boolean): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  if (!crossbow) {
    b.armR.rotation.z = 0.22;
    b.hand.rotation.set(0.15 + 0.04 * Math.sin(t * 1.2), 0, -0.35);
    b.armL.rotation.set(-0.3, 0, -0.25);
    gripHands(b, ARM * K_ADV);
    return;
  }
  const sky = Math.max(a.skill ?? 0, a.win ?? 0);
  if (a.act === 'walk') walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.8);
  if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
    b.hand.rotation.x = 1.0;
  } else if (a.act === 'fight' || sky > 0) {
    const k = a.act === 'fight' ? a.strike : undefined;
    const kick = k !== undefined && k < 0.3 ? Math.sin((Math.PI * k) / 0.3) : 0;
    stance(b, 0.15, 0.15);
    b.chest.rotation.set(0.04 - 0.08 * kick, 0.15, 0);
    b.armR.rotation.set(lerp(-1.4 - 0.2 * kick, -2.4, sky), -0.1, 0.05);
    b.armL.rotation.set(lerp(-1.5 - 0.15 * kick, -2.5, sky), 0.4, 0);
    b.hand.rotation.set(lerp(-b.chest.rotation.x - 0.45 * kick, -1.0, sky), -0.15, 0);
  } else {
    b.armR.rotation.set(-0.6, 0, 0.1);
    b.armL.rotation.set(-0.7, 0.55, 0);
    b.hand.rotation.set(0.5 + 0.06 * Math.sin(t * 1.2), 0, 0);
  }
  gripHands(b, ARM * K_ADV);
}

/**
 * An Dương Vương. `crossbow`: cầm nỏ thần đồng vàng; không thì cầm rìu đồng nghi lễ. `glow`: hiển linh, có hào quang.
 */
export function makeAnDuong(opts: { crossbow?: boolean; glow?: boolean; anh?: boolean } = {}): THREE.Group {
  const crossbow = opts.crossbow ?? false;
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_ADV) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_ADV, (h) => drawAdv(h, crossbow));
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  if (opts.glow) addHalo(group, 'kimQuy', 1.6, -0.4);
  return anhNeu(finish(group, (a) => poseAdv(bones as unknown as Human, a, crossbow)), shape, 'anDuong', opts.anh);
}

// ---------- Cao Lỗ ----------

const K_CAO = 1.35;
/** Da thuộc sẫm làm xà cạp, đai đeo. */
const LEATHER_DARK = 0x5e3a20;
/** Tù và đeo bên hông trái (xương riêng để giấu khi đã cầm lên tay). */
const CAO_HORN: V3 = [-0.18, 0.32, 0.08];

/** Chỗ đeo bao tên đồng của Cao Lỗ (gốc và góc xoay, tọa độ thân người): chéo sau lưng, miệng bao qua vai phải. */
export const CAO_QUIVER: [V3, V3] = [
  [0.12, 0.5, -0.17],
  [0.2, 0, -0.4],
];

/** Bao tên đồng của Cao Lỗ: ống đồng hoa văn, hai đai đồng sẫm, ba mũi tên đuôi lông đỏ nhô khỏi miệng. Gốc giữa bao. */
export function baoTenDong(s: Parts): void {
  s.band.cyl(0.058, 0.05, 0.38, C.bronze, 0, 0, 0, undefined, 8);
  s.plain.cyl(0.064, 0.064, 0.034, C.bronzeDark, 0, 0.18, 0, undefined, 8);
  s.plain.cyl(0.056, 0.056, 0.03, C.bronzeDark, 0, -0.18, 0, undefined, 8);
  for (const [dx, dz] of [
    [-0.022, -0.012],
    [0.022, -0.012],
    [0, 0.02],
  ] as const) {
    s.plain.cyl(0.008, 0.008, 0.12, C.woodLight, dx, 0.24, dz, undefined, 4);
    s.plain.box(0.006, 0.07, 0.04, C.red, dx, 0.28, dz);
    s.plain.box(0.04, 0.07, 0.006, C.red, dx, 0.28, dz);
  }
}

/**
 * Cao Lỗ, tướng giỏi chế nỏ: tóc búi cài trâm đồng, râu đen, giáp da khảm đồng có hộ tâm mặt trống đồng, váy chàm
 * hoa văn, miện lá đồng của tướng, bao tên đồng sau lưng, tù và sừng trâu đeo hông, tay phải cầm nỏ liên châu.
 */
/** Kỹ sư Lãm (mã cũ Cao Lỗ): áo kỹ sư chàm, giáp da kaki, kính bảo hộ sáng cam trên trán, súng liên thanh. */
function drawCaoLo(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, {
    legs: 0x3a3f46,
    cloth: C.indigo,
    pattern: false,
    top: LEATHER,
    belt: C.bronzeDark,
    armband: C.bronze,
    greaves: LEATHER_DARK,
    greavesTrim: C.bronze,
    bracer: LEATHER_DARK,
    bracerTrim: C.bronze,
  });
  // Khóa đai đồng, hai vạt giáp da che hông.
  buckle(h, { color: C.bronze, gem: C.bronzeLight });
  if (!thay.than) {
    skirtArmor(h, { color: LEATHER, trim: LEATHER_DARK, rows: 2, to: 0.22, panels: [0, Math.PI], half: 0.45 });
    // Giáp da viền đồng, hộ tâm mặt trống đồng, hai hàng đinh đồng khảm quanh ngực, giáp vai da viền đồng.
    armor(h, { color: LEATHER, trim: C.bronze, y0: 0.39, y1: 0.6 });
    chestDisc(h, { color: C.gold, drum: true, r: 0.066, rim: C.bronzeDark, thick: 0.02 });
    const row = (y: number, xs: number[]): [number, number][] => xs.map((x) => [x, y]);
    studs(h, { color: C.bronzeLight, at: [...row(0.44, [-0.12, -0.085, 0.085, 0.12]), ...row(0.54, [-0.12, -0.09, 0.09, 0.12])], thick: 0.02 });
    studs(h, { color: C.bronzeLight, at: [...row(0.44, [-0.07, 0, 0.07]), ...row(0.54, [-0.07, 0, 0.07])], back: true, thick: 0.02 });
    pauldrons(h, { color: LEATHER, trim: C.bronze, size: 1.05 });
  }

  // Bao tên đồng đeo chéo sau lưng, miệng bao qua vai phải, đuôi tên lông đỏ.
  if (!thay.lung) h.local('chest', CAO_QUIVER[0], CAO_QUIVER[1], baoTenDong);

  // Mặt cương nghị: mày xếch, râu mép và chòm râu đen; tóc búi cài trâm đồng, vòng sắt và vành đồng quanh trán, miện lá đồng của tướng.
  humanHead(h, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.17 });
  hairCap(h);
  if (!thay.dau) {
    diadem(h, { color: IRON_DARK, y: 0.8, h: 0.026, puff: 0.014 });
    diadem(h, { color: C.bronze, pattern: true, y: 0.824, h: 0.043, puff: 0.01 });
  }
  bun(h, { color: C.hair, at: [0, 0.985, -0.01], size: 0.08, tie: C.bronze });
  // Kính bảo hộ đẩy lên trán: gọng thép, hai mắt kính sáng cam.
  for (const sx of [-1, 1]) {
    h.on('head').plain.cyl(0.05, 0.05, 0.03, C.hanIronDark, sx * 0.065, 0.86, 0.19, [Math.PI / 2 - 0.3, 0, 0], 10);
    h.on('head').glow.cyl(0.04, 0.04, 0.032, 0xffa040, sx * 0.065, 0.86, 0.195, [Math.PI / 2 - 0.3, 0, 0], 10);
  }
  // Miện lá đồng của tướng: thấp hơn miện vua, không chóp.
  if (!thay.dau) mien(h, { ...MIEN, color: C.bronze, inlay: C.bronzeDark, bar: C.bronzeLight, disc: C.gold, discRim: C.bronzeDark, curls: C.bronze, h: 0.25, w: 0.08, y: 0.852, discR: 0.085 });

  // Tù và sừng trâu đeo hông trái (giấu đi lúc cầm lên thổi), và tù và cầm tay trái (chỉ hiện lúc thổi).
  (h as unknown as Rig).local('tuVa', CAO_HORN, [0.15, Math.PI + 0.35, 0], (s) => {
    hornTrumpet(s, 0.95);
    s.plain.box(0.012, 0.09, 0.012, LEATHER_DARK, 0, 0.05, 0.02);
  });
  if (!thay.hinh) h.local('handL', GRIP_L, null, (s) => hornTrumpet(s, 1.0));
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, (s) => sungLienThanh(s, 1.05 / K_CAO)));
}

/** Năm lần bật dây của nỏ liên châu trong kỹ năng (tiến trình). */
const VOLLEY_SHOTS = [0.28, 0.38, 0.48, 0.58, 0.68];

/**
 * Cao Lỗ: nghỉ thì cầm nỏ ngang thắt lưng, mũi chúc xuống; đánh thì nâng nỏ ngang vai ngắm, nỏ giật khi bắn.
 * `skill` (nỏ liên châu): chĩa nỏ lên trời chừng 50 độ, bắn liền năm phát. `horn` (lệnh bắn): tay trái rút tù và
 * bên hông đưa lên miệng thổi, ngửa đầu, tay phải hạ nỏ. `win`: giơ cao nỏ quá đầu, tay trái giơ nắm đấm.
 */
function poseCaoLo(bones: B, a: Act): void {
  const b = bones as unknown as Human;
  beginPose(b, a.time);
  const t = a.time ?? 0;
  if (a.act === 'walk') walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.8);
  const sw = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
  // Cầm nỏ ngang thắt lưng (nghỉ, đi): tay phải nắm báng, tay trái đỡ thân nỏ.
  b.armR.rotation.set(-0.6 + 0.08 * sw, 0, 0.1);
  b.armL.rotation.set(-0.7 - 0.08 * sw, 0.55, 0);
  b.hand.rotation.set(0.5 + 0.05 * Math.sin(t * 1.2), 0, 0);
  let blowing = false;
  if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
    b.hand.rotation.x = 1.0;
  } else if (a.horn !== undefined) {
    const k = a.horn;
    const up = smooth(k, 0, 0.2) * (1 - smooth(k, 0.85, 1));
    const blow = k > 0.2 && k < 0.85 ? 1 : 0;
    blowing = up > 0.03;
    stance(b, 0.12, 0.12);
    b.chest.rotation.x = -0.1 * up;
    b.head.rotation.set(-0.12 * up + 0.025 * blow * Math.sin(k * 90), 0, 0);
    b.armL.rotation.set(lerp(-0.25, -2.15, up), lerp(0, 0.05, up), lerp(-0.2, 0.28, up));
    b.handL.rotation.set(lerp(1.2, -0.15, up), lerp(0, -0.45, up), 0);
    b.armR.rotation.set(lerp(-0.6, -0.25, up), 0, lerp(0.1, 0.2, up));
    b.hand.rotation.set(lerp(0.5, 0.85, up), 0, 0);
  } else if (a.skill !== undefined) {
    const k = a.skill;
    const aim = smooth(k, 0, 0.2) * (1 - smooth(k, 0.86, 1));
    let kick = 0;
    for (const s of VOLLEY_SHOTS) if (k >= s && k < s + 0.08) kick = Math.sin((Math.PI * (k - s)) / 0.08);
    stance(b, lerp(0, 0.22, aim), lerp(0, 0.2, aim));
    b.chest.rotation.set(-0.15 * aim + 0.05 * kick, 0.12 * aim, 0);
    b.head.rotation.set(-0.15 * aim, -0.1 * aim, 0);
    b.armR.rotation.set(lerp(-0.6, -2.3 + 0.12 * kick, aim), lerp(0, -0.1, aim), lerp(0.1, 0.12, aim));
    b.armL.rotation.set(lerp(-0.7, -2.45 + 0.12 * kick, aim), lerp(0.55, 0.42, aim), 0);
    b.hand.rotation.set(lerp(0.5, -0.87 - b.chest.rotation.x - 0.3 * kick, aim), lerp(0, -0.12, aim), 0);
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(-0.6, -2.95, w), 0, lerp(0.1, 0.4, w));
    b.armL.rotation.set(lerp(-0.7, -2.7, w), lerp(0.55, 0, w), lerp(0, -0.45, w));
    b.hand.rotation.set(lerp(0.5, -1.55, w), 0, lerp(0, -0.25, w));
    b.chest.rotation.x = -0.1 * w;
  } else if (a.act === 'fight') {
    const k = a.strike;
    const kick = k !== undefined && k < 0.3 ? Math.sin((Math.PI * k) / 0.3) : 0;
    stance(b, 0.15, 0.15);
    b.chest.rotation.set(0.04 - 0.08 * kick, 0.15, 0);
    b.armR.rotation.set(-1.4 - 0.2 * kick, -0.1, 0.05);
    b.armL.rotation.set(-1.5 - 0.15 * kick, 0.4, 0);
    b.hand.rotation.set(-b.chest.rotation.x - 0.45 * kick, -0.15, 0);
  }
  hide(b.handL, !blowing);
  hide(bones.tuVa, blowing);
  gripHands(b, ARM * K_CAO);
}

function caoLoDefs(): Defs {
  const at = (v: V3): V3 => [v[0] * K_CAO, v[1] * K_CAO, v[2] * K_CAO];
  return { ...BASE, ...bigHuman('base', [0, 0, 0], K_CAO), tuVa: { parent: 'hips', at: at(CAO_HORN) } };
}

/** Cao Lỗ cầm nỏ liên châu. `glow`: hiển linh, có hào quang. */
export function makeCaoLo(opts: { glow?: boolean; anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder(caoLoDefs());
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_CAO, drawCaoLo);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  if (opts.glow) addHalo(group, 'no', 1.5, -0.38);
  return anhNeu(finish(group, (a) => poseCaoLo(bones, a)), shape, 'caoLo', opts.anh);
}

// ---------- Hai Bà Trưng ----------

/** Cỡ thân Hai Bà, và gốc thân người (giữa hai bàn chân khi đứng) khi ngồi bành voi trận. */
const K_BA = 1.4;
const SEAT_BA = voiTranSeat(K_BA);
/** Hào quang khi hiển linh: sau đầu, dưới tán lọng. */
const HALO_BA: [number, number] = [SEAT_BA[1] + 0.8 * K_BA, SEAT_BA[2] - 0.45];
const LIPS = 0xc0303a;

/** Điểm trên thân Hai Bà (tọa độ thân người) ra tọa độ mô hình. */
const onSeat = (v: V3): V3 => [SEAT_BA[0] + v[0] * K_BA, SEAT_BA[1] + v[1] * K_BA, SEAT_BA[2] + v[2] * K_BA];

/** Áo dài tới chân (`cloth`), quần cùng màu, cổ áo giao lĩnh viền (`trim`), kiềng vàng, đai vàng, vòng tay vàng. */
function drawBaBody(h: HumanRig, cloth: number, trim: number, extra: Partial<BodyLook> = {}): void {
  // Lam Hoa, Lam Nguyệt (mã cũ Hai Bà): đồ phi công liền thân, quần sẫm (Đất Việt 2350).
  humanBody(h, { legs: 0x2f3440, cloth, long: false, pattern: false, top: cloth, sleeves: cloth, belt: C.gold, armband: C.gold, collar: trim, ...extra });
  necklace(h, { color: C.gold, r: 0.068, y: 0.578, tilt: 0.25 });
}

/** Mặt nữ (Hai Bà, nữ tướng): má hồng, mày cong mảnh, môi son, hoa tai vàng, tóc phủ đỉnh đầu. */
function drawWomanFace(h: HumanRig): void {
  humanHead(h, { earrings: C.gold, femBrows: true, lips: LIPS });
  hairCap(h);
}

/**
 * Đầu Hai Bà: mặt nữ má hồng, mày cong mảnh, môi son, hoa tai vàng; tóc dài xõa lưng, tóc mai, búi sau gáy cài trâm
 * vàng; búp lá vàng bảy lá có chóp bậc, lòng lá màu `inlay` (`bupLa`).
 */
function drawBaHead(h: HumanRig, inlay: number, crown = true): void {
  drawWomanFace(h);
  hairDown(h, { color: C.hair, to: 0.44, width: 0.17, locks: 0.17 });
  bun(h, { color: C.hair, at: [0, 0.84, -0.245], size: 0.085, pin: { color: C.gold, len: 0.28, tilt: 0.25, ends: C.red } });
  if (crown) bupLa(h, inlay, 2);
}

/** Trưng Trắc: áo đỏ thắm, giáp ngực đồng hoa văn có hộ tâm mặt trống đồng, giáp vai đồng nhỏ, gươm đồng. */
function drawTrungTrac(h: HumanRig, thay: ThayDo = {}): void {
  drawBaBody(h, C.trungRed, C.gold);
  if (!thay.than) {
    armor(h, { color: 0xe9e4d6, trim: C.gold, y0: 0.392, y1: 0.59, thick: 0.012 });
    chestDisc(h, { color: C.gold, drum: true, r: 0.058, thick: 0.016 });
    pauldrons(h, { color: 0xe9e4d6, trim: C.gold, size: 0.9 });
  }
  drawBaHead(h, C.trungRed, !thay.dau);
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, guomDong));
}

/** Trưng Nhị: áo vàng cổ viền đỏ, dây đeo đỏ bắt chéo, bao tên đồng sau lưng, cung sừng bịt vàng, tên đồng. */
function drawTrungNhi(h: HumanRig, thay: ThayDo = {}): void {
  drawBaBody(h, C.trungYellow, C.red, { crossStrap: C.red });
  drawBaHead(h, C.red, !thay.dau);
  if (!thay.lung) h.local('chest', [0.06, 0.55, -0.15], [-0.3, 0, -0.35], (s) => quiver(s, C.bronze, { iron: false }));
  if (!thay.tay) {
    h.vuKhi(() => {
      h.local('handL', GRIP_L, null, (s) => bow(s, true, true));
      h.local('hand', GRIP_R, null, (s) => arrow(s));
    });
  }
}

/** Ngồi bành: hông giữ trên nệm, hai chân duỗi ra trước, hơi dạng. Gọi sau khi đặt tay. */
function sitBa(b: Human): void {
  b.hips.position.copy(b.hips.userData.rest as THREE.Vector3);
  b.legL.rotation.set(-1.4, 0, -0.18);
  b.legR.rotation.set(-1.4, 0, 0.18);
}

/**
 * Trưng Trắc: nghỉ thì gươm dựng trước vai phải; đánh thì giơ gươm quá đầu rồi chém xuống trước mặt (voi dậm chân
 * giơ vòi theo). `skill` (Voi xung trận): voi chồm lên rống, bà giơ cao gươm; voi lao tới, bà rạp người chĩa gươm về
 * trước; rồi về nghỉ. `win`: giơ cao gươm, voi giơ vòi.
 */
function poseTrungTrac(bones: B, a: Act): VoiTranMood {
  const b = bones as unknown as Human;
  beginPose(b, a.time);
  const t = a.time ?? 0;
  const mood: VoiTranMood = {};
  const sway = a.act === 'walk' ? Math.sin((a.phase ?? 0) * 0.55) : 0;
  b.chest.rotation.z = 0.05 * sway;
  b.armR.rotation.set(-0.55, 0, 0.25);
  b.hand.rotation.set(0.15 + 0.04 * Math.sin(t * 1.2), 0, -0.15);
  b.armL.rotation.set(-0.6, 0, -0.15);
  if (a.act === 'dead') {
    const f = a.fall ?? 1;
    fallPose(b, f);
    b.chest.rotation.x = -0.35 * f;
    b.hand.rotation.x = lerp(0.15, -0.9, f);
  } else if (a.skill !== undefined) {
    const k = a.skill;
    const up = smooth(k, 0, 0.12) * (1 - smooth(k, 0.25, 0.38));
    const run = smooth(k, 0.28, 0.38) * (1 - smooth(k, 0.82, 0.95));
    const busy = Math.max(up, run);
    mood.strike = 0;
    mood.rear = smooth(k, 0, 0.12) * (1 - smooth(k, 0.22, 0.32));
    mood.trumpet = smooth(k, 0, 0.1) * (1 - smooth(k, 0.28, 0.4));
    mood.charge = run;
    mood.chargePhase = k * 24;
    b.chest.rotation.set(lerp(-0.15 * up, 0.35, run), 0, 0);
    b.head.rotation.x = lerp(-0.15 * up, -0.3, run);
    b.armR.rotation.set(lerp(lerp(-0.55, -2.5, up), -1.45, run), 0, lerp(lerp(0.25, 0.4, up), 0.1, run));
    b.hand.rotation.set(lerp(lerp(0.15, 0.4, up), 1.25, run), 0, lerp(-0.15, lerp(-0.3, 0, run), busy));
    b.armL.rotation.set(lerp(lerp(-0.6, -1.2, up), -0.9, run), 0, lerp(-0.15, -0.45, busy));
  } else if (a.win !== undefined) {
    const w = a.win;
    mood.strike = 0;
    mood.trumpet = w;
    b.chest.rotation.x = -0.12 * w;
    b.head.rotation.x = -0.15 * w;
    // Gươm chĩa lên trời chếch ra trước, ra ngoài, cho khỏi đâm vào tán lọng.
    b.armR.rotation.set(lerp(-0.55, -2.35, w), 0, lerp(0.25, 0.45, w));
    b.hand.rotation.set(lerp(0.15, 0.5, w), 0, lerp(-0.15, -0.35, w));
    b.armL.rotation.set(lerp(-0.6, -0.35, w), 0, lerp(-0.15, -0.55, w));
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.22, 0.4);
    b.chest.rotation.set(lerp(-0.08, 0.35, e), lerp(0.25, -0.2, e), 0);
    b.head.rotation.set(lerp(0.05, -0.25, e), -b.chest.rotation.y, 0);
    b.armR.rotation.set(lerp(-2.8, -1.0, e), 0, lerp(0.2, 0.05, e));
    b.hand.rotation.set(lerp(-0.7, 1.7, e), 0, 0);
    b.armL.rotation.set(lerp(-0.7, -0.3, e), 0, -0.35);
  }
  sitBa(b);
  gripHands(b, ARM * K_BA);
  return mood;
}

/** Ba vòng phất cờ của Hiệu triệu (tiến trình kỹ năng). */
const WAVE_FROM = 0.28;
const WAVE_TO = 0.78;

/**
 * Trưng Nhị: nghỉ thì cung cầm tay trái dựng bên hông; đánh thì bắn cung như cung thủ (ngồi nghiêng người, kéo dây tới
 * má, buông, rút tên sau vai). `skill` (Hiệu triệu): với ra sau rút cờ chim Lạc, giơ cao, phất ba vòng lớn, rồi cắm
 * lại (voi rống theo). `win`: rút cờ phất mãi, voi giơ vòi.
 */
function poseTrungNhi(bones: B, a: Act): VoiTranMood {
  const b = bones as unknown as Human;
  beginPose(b, a.time);
  const t = a.time ?? 0;
  const mood: VoiTranMood = { strike: 0 };
  const sway = a.act === 'walk' ? Math.sin((a.phase ?? 0) * 0.55) : 0;
  b.chest.rotation.z = 0.05 * sway;
  b.armL.rotation.set(-0.5, 0, -0.2);
  b.handL.rotation.set(-0.05, 0, 0.1);
  b.armR.rotation.set(-0.55, 0, 0.15);
  let arrowOn = false;
  let flagOn = false;
  // Tay phải cầm cờ: với ra sau (`reach`), giơ cao (`raise`), phất vòng (`phi`).
  let reach = 0;
  let raise = 0;
  let phi = 0;
  if (a.act === 'dead') {
    const f = a.fall ?? 1;
    fallPose(b, f);
    b.chest.rotation.x = -0.35 * f;
    b.handL.rotation.x = lerp(-0.05, -0.6, f);
  } else if (a.skill !== undefined) {
    const k = a.skill;
    reach = smooth(k, 0, 0.12) * (1 - smooth(k, 0.13, 0.25)) + smooth(k, 0.82, 0.9) * (1 - smooth(k, 0.93, 1));
    raise = smooth(k, 0.12, 0.28) * (1 - smooth(k, 0.78, 0.88));
    phi = (Math.PI * 2 * 3 * Math.min(Math.max(k - WAVE_FROM, 0), WAVE_TO - WAVE_FROM)) / (WAVE_TO - WAVE_FROM);
    flagOn = k >= 0.12 && k < 0.9;
    mood.trumpet = 0.7 * raise;
  } else if (a.win !== undefined) {
    const w = a.win;
    reach = smooth(w, 0, 0.3) * (1 - smooth(w, 0.3, 0.6));
    raise = smooth(w, 0.35, 1);
    phi = t * 4;
    flagOn = w >= 0.3;
    mood.trumpet = w;
  } else if (a.act === 'fight') {
    const k = a.strike;
    const flick = k !== undefined && k < 0.25 ? Math.sin((Math.PI * k) / 0.25) : 0;
    const back = k !== undefined && k > 0.2 && k < 0.7 ? Math.sin((Math.PI * (k - 0.2)) / 0.5) : 0;
    const yaw = k === undefined ? 0.9 : k < 0.5 ? lerp(0.9, 0.6, smooth(k, 0.1, 0.5)) : lerp(0.6, 0.9, smooth(k, 0.7, 1));
    b.hips.rotation.y = yaw * 0.3;
    b.chest.rotation.y = yaw * 0.7;
    b.head.rotation.set(-0.05, -yaw, 0);
    b.armL.rotation.set(-1.5, -yaw, 0);
    b.handL.rotation.set(0, -yaw, 0.12);
    b.armR.rotation.set(lerp(-1.5, -2.9, back), lerp(lerp(-yaw - 0.05, 0.6, flick), 0.3, back), 0);
    b.hand.rotation.set(Math.PI / 2, -yaw, 0);
    arrowOn = k === undefined || k >= 0.55;
  }
  if (reach > 0 || raise > 0) {
    // Tay cầm cung hạ xuống; vai phải xoay ra sau với cờ, rồi giơ cờ quá đầu phất vòng (đỉnh cờ vẽ vòng tròn, luôn
    // chúc ra trước cho khỏi vướng lọng). Giơ lên thì xoay cán cho lá cờ bay ra bên phải, ngoài tán lọng.
    const wave = raise * Math.sin(phi);
    b.chest.rotation.y = 0.5 * reach - 0.12 * wave;
    b.chest.rotation.x = lerp(b.chest.rotation.x, 0.05, raise);
    b.head.rotation.set(-0.2 * raise, 0.6 * reach, 0);
    b.armL.rotation.set(lerp(-0.5, -0.3, raise), 0, lerp(-0.2, -0.35, raise));
    b.armR.rotation.set(lerp(lerp(-0.55, 0.75, reach), -2.5, raise), 0, lerp(lerp(0.15, 0.6, reach), 0.25 + 0.15 * wave, raise));
    b.hand.rotation.set(
      lerp(lerp(0.3, -0.35, reach), -0.6 * Math.sin(phi), raise),
      lerp(0, -Math.PI / 2, raise),
      lerp(lerp(0, -0.4, reach), -0.35 - 0.3 * Math.cos(phi), raise),
    );
  }
  sitBa(b);
  gripHands(b, ARM * K_BA);
  bones.flagGrip.position.copy(b.hand.position);
  bones.flagGrip.rotation.copy(b.hand.rotation);
  hide(b.hand, !arrowOn);
  hide(bones.flagGrip, !flagOn);
  hide(bones.qFlag, flagOn);
  return mood;
}

/**
 * Trưng Trắc cưỡi voi trận đệm đỏ có mặt trống đồng, lọng đỏ. `glow`: hiển linh, có hào quang. `onFoot`: xuống voi,
 * đứng chầu trong sân Điện (tướng đứng trong sân không cưỡi thú).
 */
export function makeTrungTrac(opts: { glow?: boolean; onFoot?: boolean; anh?: boolean } = {}): THREE.Group {
  if (opts.onFoot) return standingBa(drawTrungTrac, 'trungTrac', opts.glow, opts.anh);
  const group = makeVoiTran(
    { pad: C.red, trim: C.gold, drum: true, parasol: C.trungRed },
    {
      defs: bigHuman('qBody', SEAT_BA, K_BA),
      draw: (r) => drawBig(r, SEAT_BA, K_BA, drawTrungTrac),
      pose: poseTrungTrac,
      ...(opts.anh ? { anh: (g: THREE.Group, shape: RigShape<string>) => batAnh(g, shape, 'trungTrac') } : {}),
    },
  );
  if (opts.glow) addHalo(group, 'trongDo', ...HALO_BA);
  return group;
}

/**
 * Trưng Nhị cưỡi voi trận đệm vàng, lọng vàng, cờ đỏ chim Lạc cắm sau bành. `glow`: hiển linh, có hào quang.
 * `onFoot`: xuống voi, đứng chầu trong sân Điện.
 */
export function makeTrungNhi(opts: { glow?: boolean; onFoot?: boolean; anh?: boolean } = {}): THREE.Group {
  if (opts.onFoot) return standingBa(drawTrungNhi, 'trungNhi', opts.glow, opts.anh);
  const group = makeVoiTran(
    { pad: C.trungYellow, trim: C.red, parasol: C.trungYellow, flag: K_BA },
    {
      defs: { ...bigHuman('qBody', SEAT_BA, K_BA), flagGrip: { parent: 'chest', at: onSeat(GRIP_R) } },
      draw: (r) => {
        drawBig(r, SEAT_BA, K_BA, drawTrungNhi);
        r.place(SEAT_BA, K_BA, () => r.local('flagGrip', GRIP_R, null, coLac));
      },
      pose: poseTrungNhi,
      ...(opts.anh ? { anh: (g: THREE.Group, shape: RigShape<string>) => batAnh(g, shape, 'trungNhi') } : {}),
    },
  );
  if (opts.glow) addHalo(group, 'trongVang', ...HALO_BA);
  return group;
}

/**
 * Hai Bà đứng chầu trong sân Điện, cùng cỡ Lạc tướng đứng chầu: Trưng Trắc dựng gươm trước vai phải, Trưng Nhị cầm
 * cung dựng bên trái, tay phải buông cầm tên; thở nhẹ.
 */
function standingBa(draw: (h: HumanRig) => void, kind: 'trungTrac' | 'trungNhi' | 'baTrieu', glow = false, anh = false): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_LAC) });
  r.ghiAnh = anh;
  drawBig(r, [0, 0, 0], K_LAC, draw);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  const b = bones as unknown as Human;
  finish(group, (a) => {
    const t = a.time ?? 0;
    beginPose(b, t);
    if (kind !== 'trungNhi') {
      b.armR.rotation.set(-0.35, 0, 0.18);
      b.hand.rotation.set(0.35 + 0.02 * Math.sin(t * 1.3), 0, -0.1);
      b.armL.rotation.set(-0.1, 0, -0.18);
    } else {
      b.armL.rotation.set(-0.35, 0, -0.25);
      b.handL.rotation.set(0.35, 0, 0.1);
      b.armR.rotation.set(-0.05, 0, 0.2);
    }
    gripHands(b, ARM * K_LAC);
  });
  if (glow) addHalo(group, kind === 'trungTrac' ? 'trongDo' : 'trongVang', 1.5, -0.38);
  return anhNeu(group, shape, kind, anh);
}

// ---------- Bà Triệu (tướng dã ngoại, map 6 Núi Nưa) ----------

/** Voi trắng một ngà của Bà Triệu: da trắng ngà, đệm đỏ viền vàng, không lọng. */
export const VOI_TRANG: VoiTranLook = { pad: C.red, trim: C.gold, skin: C.voiTrang, motNga: true };

/** Áo giáp vảy đồng của Bà Triệu: giáp lá đồng bốn hàng vảy viền vàng, váy giáp đồng, giáp vai đồng viền vàng. */
export function giapVayDong(h: HumanRig): void {
  skirtArmor(h, { color: C.bronze, trim: C.gold, rows: 2, to: 0.23, panels: [0, Math.PI], half: 0.45 });
  armor(h, { color: C.bronze, trim: C.gold, rows: 4, scales: true, y0: 0.392, y1: 0.59, thick: 0.014 });
  pauldrons(h, { color: C.bronzeLight, trim: C.gold, size: 0.95 });
}

/**
 * Bà Triệu: áo xanh ngọc núi Nưa cổ viền vàng, áo giáp vảy đồng, tóc xõa, búi cài trâm vàng, búp lá vàng lòng xanh
 * ngọc, gươm Núi Nưa lưỡi sắt.
 */
function drawBaTrieu(h: HumanRig, thay: ThayDo = {}): void {
  drawBaBody(h, C.baTrieu, C.gold);
  if (!thay.than) giapVayDong(h);
  drawBaHead(h, C.baTrieu, !thay.dau);
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, guomNuiNua));
  // Hạ Vy (Đất Việt 2350): dải kính sáng ngang mắt.
  kinhMat(h, 0x7fe9ff);
}

/**
 * Bà Triệu: nghỉ, đi, đánh, ngã, thắng như Trưng Trắc (gươm). `skill` (Chém cá kình): voi rống, bà giơ gươm quá đầu;
 * voi lao tới kẻ bị chém; bà chém một nhát mạnh xuống trước mặt, voi dậm chân theo; rồi về nghỉ.
 */
function poseBaTrieu(bones: B, a: Act): VoiTranMood {
  if (a.skill === undefined) return poseTrungTrac(bones, a);
  const b = bones as unknown as Human;
  beginPose(b, a.time);
  const k = a.skill;
  const up = smooth(k, 0, 0.12) * (1 - smooth(k, 0.6, 0.7));
  const run = smooth(k, 0.1, 0.2) * (1 - smooth(k, 0.58, 0.7));
  const slash = smooth(k, 0.62, 0.74) * (1 - smooth(k, 0.86, 1));
  const mood: VoiTranMood = {
    strike: slash,
    trumpet: smooth(k, 0, 0.08) * (1 - smooth(k, 0.18, 0.28)),
    charge: run,
    chargePhase: k * 24,
  };
  b.chest.rotation.set(lerp(-0.1 * up, 0.4, slash), lerp(0.2 * up, -0.2, slash), 0);
  b.head.rotation.set(lerp(-0.15 * up, -0.25, slash), -b.chest.rotation.y, 0);
  b.armR.rotation.set(lerp(lerp(-0.55, -2.8, up), -0.95, slash), 0, lerp(lerp(0.25, 0.2, up), 0.05, slash));
  b.hand.rotation.set(lerp(lerp(0.15, -0.7, up), 1.75, slash), 0, lerp(-0.15, 0, Math.max(up, slash)));
  b.armL.rotation.set(lerp(lerp(-0.6, -0.9, up), -0.3, slash), 0, lerp(-0.15, -0.4, Math.max(up, slash)));
  sitBa(b);
  gripHands(b, ARM * K_BA);
  return mood;
}

/** Bà Triệu cưỡi voi trắng một ngà. `onFoot`: xuống voi, đứng chầu trong sân Điện, dựng gươm trước vai như Trưng Trắc. */
export function makeBaTrieu(opts: { onFoot?: boolean; anh?: boolean } = {}): THREE.Group {
  if (opts.onFoot) return standingBa(drawBaTrieu, 'baTrieu', false, opts.anh);
  return makeVoiTran(VOI_TRANG, {
    defs: bigHuman('qBody', SEAT_BA, K_BA),
    draw: (r) => drawBig(r, SEAT_BA, K_BA, drawBaTrieu),
    pose: poseBaTrieu,
    ...(opts.anh ? { anh: (g: THREE.Group, shape: RigShape<string>) => batAnh(g, shape, 'baTrieu') } : {}),
  });
}

// ---------- Triệu Quang Phục (tướng dã ngoại, map 7 Đầm Dạ Trạch) ----------

/** Cỡ thân Triệu Quang Phục: cao ngang Cao Lỗ, đi bộ. */
const K_TQP = 1.35;

/** Ngọc rồng: ngọc trắng xanh trong móng rồng. */
const NGOC_RONG = 0xdff3e4;

/** Khối trụ nối điểm `a` tới điểm `b` (bán kính đầu `ra`, cuối `rb`). */
function noi(p: Parts['plain'], a: V3, b: V3, ra: number, rb: number, color: number): void {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va);
  const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()));
  const mid = va.add(vb).multiplyScalar(0.5);
  p.cyl(rb, ra, dir.length(), color, mid.x, mid.y, mid.z, [e.x, e.y, e.z], 7);
}

/**
 * Móng rồng Chử Đồng Tử trao cho Triệu Quang Phục, vẽ theo lối chạm vàng: cổ móng vàng hoa văn, ba ngón vàng tròn
 * mập ôm lấy viên ngọc rồng trắng xanh, đầu ngón bịt móng vàng sẫm cụp vào ngọc (không vuốt nhọn). Gốc ở giữa cổ móng,
 * ngọc ở trên; `co` là cổ móng dài thêm xuống dưới (bảo vật đặt đứng).
 */
export function mongRong(m: Parts, k = 1, co = 0): void {
  const p = m.plain;
  if (co > 0) {
    p.cyl(0.04 * k, 0.034 * k, co * k, C.gold, 0, -co * k * 0.5, 0, undefined, 10);
    for (let y = 0.03; y < co; y += 0.04) p.cyl(0.043 * k, 0.043 * k, 0.012 * k, C.goldDark, 0, -y * k, 0, undefined, 10);
  }
  m.band.cyl(0.042 * k, 0.046 * k, 0.05 * k, C.gold, 0, 0.025 * k, 0, undefined, 10);
  p.cyl(0.05 * k, 0.05 * k, 0.014 * k, C.goldDark, 0, 0.003 * k, 0, undefined, 10);
  p.sphere(0.05 * k, C.gold, 0, 0.06 * k, 0, [1, 0.6, 1], 10);
  // Ngọc rồng giữa ba ngón.
  const ny = 0.135 * k;
  p.sphere(0.052 * k, NGOC_RONG, 0, ny, 0, [1, 1, 1], 12);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const dx = Math.sin(a);
    const dz = Math.cos(a);
    const at = (r: number, y: number): V3 => [dx * r * k, y * k, dz * r * k];
    // Ngón mập hai đốt: ra ngoài ôm quanh hông ngọc, rồi cụp vào trên đỉnh ngọc.
    const g0 = at(0.035, 0.065);
    const g1 = at(0.07, 0.12);
    const g2 = at(0.045, 0.18);
    noi(p, g0, g1, 0.022 * k, 0.019 * k, C.gold);
    p.sphere(0.02 * k, C.gold, ...g1, [1, 1, 1], 8);
    noi(p, g1, g2, 0.018 * k, 0.015 * k, C.gold);
    // Móng tròn vàng sẫm ở đầu ngón, cụp vào ngọc.
    p.sphere(0.016 * k, C.goldDark, ...at(0.035, 0.19), [1, 0.8, 1], 7);
  }
}

/**
 * Áo lau sậy của Triệu Quang Phục: giáp đan lau sậy vàng úa bốn hàng viền xanh đầm, váy giáp lau ba hàng, giáp vai lau;
 * áo tơi lau sậy khoác sau lưng tới gối.
 */
export function aoLauSay(h: HumanRig): void {
  skirtArmor(h, { color: C.lauSay, trim: C.lauSayDark, rows: 3, to: 0.2, panels: [0, Math.PI], half: 0.5 });
  armor(h, { color: C.lauSay, trim: C.tqpDark, rows: 4, scales: true, y0: 0.39, y1: 0.6, thick: 0.014 });
  pauldrons(h, { color: C.lauSay, trim: C.lauSayDark, size: 1 });
  cloak(h, { color: C.lauSay, trim: C.lauSayDark, hem: 0.2, flare: 0.1 });
}

/** Bạc của trăng khuyết trên miện Triệu Quang Phục. */
const TRANG_BAC = 0xe3e9ee;

/**
 * Miện lá của Triệu Quang Phục: cùng dáng miện lá các tướng nam (vòng sắt, vành đồng hoa văn, quạt năm lá đồng, tai xoắn),
 * điểm nhấn riêng theo "ngày ẩn đêm ra": giữa trán là trăng khuyết bạc ôm một ngôi sao vàng thay cho mặt trời trống
 * đồng; lòng lá khảm xanh đầm, chóp lá giữa bạc; sau gáy buộc khăn xanh đầm, hai dải bay ra sau.
 */
function mienTqp(h: HumanRig): void {
  diadem(h, { color: IRON_DARK, y: 0.8, h: 0.026, puff: 0.014 });
  diadem(h, { color: C.bronze, pattern: true, y: 0.824, h: 0.043, puff: 0.01 });
  mien(h, { ...MIEN, color: C.bronze, inlay: C.tqp, bar: C.bronzeLight, curls: C.bronze, finial: TRANG_BAC, h: 0.25, w: 0.08, y: 0.852 });
  h.local('head', [0, 0.875, 0.205], [-0.35, 0, 0], (s) => {
    // Trăng khuyết: cung tròn hở phía trên, hai mũi vểnh lên; ngôi sao vàng giữa lòng trăng.
    s.plain.add(new THREE.TorusGeometry(0.062, 0.02, 6, 20, Math.PI * 1.25), TRANG_BAC, 0, 0, 0, [0, 0, Math.PI * 0.875]);
    s.plain.sphere(0.022, C.gold, 0, 0.01, 0.006, [1, 1, 0.6], 6);
  });
  for (const sd of [-1, 1]) streamer(h, { from: [sd * 0.05, 0.86, -0.15], dir: [sd * 0.3, -1, -0.45], len: 0.3, width: 0.065, color: C.tqp, bone: 'head' });
}

/**
 * Triệu Quang Phục: áo xanh đầm Dạ Trạch, áo lau sậy, râu ngắn, miện lá của tướng, giáo Dạ Trạch.
 */
function drawTrieuQuangPhuc(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, {
    cloth: C.tqp,
    pattern: true,
    flaps: true,
    top: C.tqpDark,
    belt: C.lauSayDark,
    armband: C.bronze,
    greaves: C.lauSayDark,
    greavesTrim: C.tqpDark,
    bracer: C.lauSayDark,
    bracerTrim: C.bronze,
  });
  buckle(h, { color: C.bronze, gem: C.tqp });
  if (!thay.than) aoLauSay(h);
  humanHead(h, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.1 });
  hairCap(h);
  bun(h, { color: C.hair, at: [0, 0.985, -0.01], size: 0.08, tie: C.tqp });
  if (!thay.dau) mienTqp(h);
  // Hình tướng ở túi đồ: giáo ngắn hơn cho vừa khung.
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, (s) => giaoDaTrach(s, thay.hinh ? 1.05 : 1.25)));
  // Bóng, trinh sát tàng hình: kính đêm xanh ngọc, tai nghe.
  kinhMat(h, 0x5fffc8);
  taiNghe(h);
}

/**
 * Triệu Quang Phục: nghỉ thì giáo dựng bên phải; đi thì giáo ngả về trước; đánh thì lao người đâm giáo nằm ngang.
 * `skill` (Ngày ẩn đêm ra): khom người, tay trái phẩy ra hiệu cả đội lặn xuống, giáo hạ ngang thấp; rồi đứng dậy.
 * `win`: giơ giáo lên trời.
 */
function poseTrieuQuangPhuc(b: Human, a: Act): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  if (a.act === 'walk') walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.85);
  const sw = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
  b.armL.rotation.set(-0.2 - 0.25 * sw, 0, -0.22);
  if (a.act === 'walk') {
    b.armR.rotation.x = -0.15 + 0.2 * sw;
    b.hand.rotation.set(0.35, 0, -0.06);
  } else b.hand.rotation.set(0.06 + 0.02 * Math.sin(t * 1.3), 0, -0.06);
  if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
    b.hand.rotation.x = -0.9;
  } else if (a.skill !== undefined) {
    const k = a.skill;
    const low = smooth(k, 0, 0.25) * (1 - smooth(k, 0.8, 1));
    const wave = Math.sin(Math.PI * smooth(k, 0.1, 0.55));
    stance(b, lerp(0, 0.7, low), lerp(0, 0.65, low));
    b.hips.position.y -= 0.1 * low;
    b.chest.rotation.set(0.5 * low, 0.15 * low, 0);
    b.head.rotation.set(-0.25 * low, -0.15 * low, 0);
    // Tay trái phẩy từ trên xuống ra hiệu lặn; giáo hạ ngang tầm gối.
    b.armL.rotation.set(lerp(-0.2, -1.2 - 0.9 * wave, low), 0, lerp(-0.22, -0.5, low));
    b.armR.rotation.set(lerp(0, -0.55, low), 0, 0.15);
    b.hand.rotation.set(lerp(0.06, 1.45, low), 0, -0.06);
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(0, -2.9, w), 0, lerp(0.2, 0.3, w));
    b.hand.rotation.set(lerp(0.06, -0.15, w), 0, 0);
    b.armL.rotation.set(lerp(-0.2, -2.5, w), 0, lerp(-0.22, -0.5, w));
    b.chest.rotation.x = -0.1 * w;
  } else if (a.act === 'fight') {
    // Thế thủ: chân trái trước, giáo kẹp ngang hông chĩa tới. Đâm: lao người tới, duỗi thẳng tay, giáo nằm ngang.
    const e = strikeCurve(a.strike);
    stance(b, lerp(0.3, 0.55, e), lerp(0.28, 0.45, e));
    b.hips.position.z += 0.06 * e;
    b.hips.rotation.y = lerp(0.15, -0.1, e);
    b.chest.rotation.set(lerp(0.12, 0.32, e), lerp(0.3, -0.3, e), 0);
    const face = -b.chest.rotation.y - b.hips.rotation.y;
    b.head.rotation.set(lerp(-0.1, -0.28, e), face, 0);
    b.armR.rotation.set(lerp(-0.4, -1.35, e), 0, lerp(0.18, 0.05, e));
    b.armL.rotation.set(lerp(-0.95, -0.6, e), 0, lerp(-0.1, -0.3, e));
    b.hand.rotation.set(lerp(1.35, 1.57, e), face, 0);
  }
  gripHands(b, ARM * K_TQP);
}

/** Triệu Quang Phục đi bộ cầm giáo Dạ Trạch (ở sân Điện cũng đứng chầu như thế). */
export function makeTrieuQuangPhuc(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_TQP) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_TQP, drawTrieuQuangPhuc);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => poseTrieuQuangPhuc(bones as unknown as Human, a)), shape, 'trieuQuangPhuc', opts.anh);
}

// ---------- Mai Thúc Loan (tướng dã ngoại, map 8 Núi Vệ) ----------

/** Cỡ thân Mai Thúc Loan: vạm vỡ, cao to nhất các tướng đi bộ. */
const K_MTL = 1.45;

/**
 * Giáp da trâu của Mai Thúc Loan: giáp lá da trâu nâu ba hàng viền đồng, hộ tâm mặt trống đồng, đinh đồng, váy giáp da
 * hai hàng, giáp vai da trâu dày.
 */
export function giapDaTrau(h: HumanRig): void {
  skirtArmor(h, { color: C.daTrau, trim: C.daTrauDark, rows: 2, to: 0.22, panels: [0, Math.PI], half: 0.5 });
  armor(h, { color: C.daTrau, trim: C.bronze, rows: 3, y0: 0.39, y1: 0.6, thick: 0.016 });
  chestDisc(h, { color: C.gold, drum: true, r: 0.07, rim: C.bronzeDark, thick: 0.022 });
  studs(h, { color: C.bronzeLight, at: [-0.12, -0.085, 0.085, 0.12].map((x): [number, number] => [x, 0.45]), thick: 0.02 });
  pauldrons(h, { color: C.daTrau, trim: C.bronze, size: 1.15 });
}

/** Áo bào đen của Mai Hắc Đế: áo choàng đen buông từ vai xuống gần gót, viền vàng, khuy đồng hai vai. */
export function aoBaoDen(h: HumanRig): void {
  cloak(h, { color: C.hacDe, trim: C.gold, hem: 0.08, flare: 0.14, clasp: C.gold });
}

/**
 * Miện lá của Mai Thúc Loan: cùng dáng miện lá các tướng nam, điểm nhấn riêng của "Hắc Đế": lá sơn đen khảm đỏ son,
 * nan vàng, chóp đỏ; mặt trời trống đồng vàng viền đỏ trước trán; vành miện vàng.
 */
function mienMtl(h: HumanRig): void {
  diadem(h, { color: IRON_DARK, y: 0.8, h: 0.026, puff: 0.014 });
  diadem(h, { color: C.gold, pattern: true, y: 0.824, h: 0.043, puff: 0.01 });
  mien(h, { ...MIEN, color: C.hacDe, inlay: C.red, bar: C.gold, disc: C.gold, discRim: C.red, curls: C.gold, finial: C.red, h: 0.27, w: 0.085, y: 0.852, discR: 0.09 });
}

/** Mai Thúc Loan: da đen sạm, vạm vỡ, râu rậm; áo đen, giáp da trâu, áo bào đen, miện lá đen khảm đỏ, đại đao Vạn An. */
function drawMaiThucLoan(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, {
    skin: C.daSam,
    cloth: C.hacDe,
    pattern: true,
    flaps: true,
    top: C.hacDeLight,
    belt: C.gold,
    armband: C.gold,
    greaves: C.daTrauDark,
    greavesTrim: C.bronze,
    bracer: C.daTrauDark,
    bracerTrim: C.gold,
  });
  buckle(h, { color: C.gold, gem: C.red });
  if (!thay.than) giapDaTrau(h);
  if (!thay.lung) aoBaoDen(h);
  humanHead(h, { skin: C.daSam, brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.16 });
  hairCap(h);
  bun(h, { color: C.hair, at: [0, 0.985, -0.01], size: 0.085, tie: C.red });
  if (!thay.dau) mienMtl(h);
  // Hình tướng ở túi đồ: đao ngắn hơn cho vừa khung.
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, (s) => daoVanAn(s, thay.hinh ? 0.95 : 1.25)));
  // Thợ mỏ Cường: đèn mỏ trước trán.
  denTran(h);
}

/**
 * Mai Thúc Loan: nghỉ thì dựng đao bên phải; đi thì cầm đao dựng nghiêng về trước; đánh thì giơ đao quá đầu bổ xuống.
 * `skill` (Hắc Đế dấy binh): dang chân, giơ cao đao lên trời, tay trái nắm đấm vung lên, ngửa đầu hô; rồi đứng lại.
 * `win`: giơ đao lên trời.
 */
function poseMaiThucLoan(b: Human, a: Act): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  if (a.act === 'walk') walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.75);
  const sw = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
  b.armL.rotation.set(-0.2 - 0.25 * sw, 0, -0.25);
  if (a.act === 'walk') {
    b.armR.rotation.x = -0.2 + 0.15 * sw;
    b.hand.rotation.set(0.3, 0, -0.08);
  } else b.hand.rotation.set(0.06 + 0.02 * Math.sin(t * 1.3), 0, -0.08);
  if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
    b.hand.rotation.x = -0.9;
  } else if (a.skill !== undefined) {
    const k = a.skill;
    const up = smooth(k, 0, 0.2) * (1 - smooth(k, 0.82, 1));
    const shout = Math.sin(Math.PI * smooth(k, 0.2, 0.8));
    stance(b, lerp(0, 0.35, up), lerp(0, 0.35, up));
    b.chest.rotation.set(-0.18 * up, 0, 0);
    b.head.rotation.set(-0.3 * up - 0.05 * shout, 0, 0);
    b.armR.rotation.set(lerp(0, -2.95, up), 0, lerp(0.2, 0.25, up));
    b.hand.rotation.set(lerp(0.06, -0.2, up), 0, 0);
    b.armL.rotation.set(lerp(-0.2, -2.4 - 0.25 * shout, up), 0, lerp(-0.25, -0.6, up));
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(0, -2.9, w), 0, lerp(0.2, 0.3, w));
    b.hand.rotation.set(lerp(0.06, -0.15, w), 0, 0);
    b.armL.rotation.set(lerp(-0.2, -2.5, w), 0, lerp(-0.25, -0.5, w));
    b.chest.rotation.x = -0.1 * w;
  } else if (a.act === 'fight') {
    // Thủ: giơ cao đao quá đầu, lưỡi ngả ra sau. Bổ: vụt xuống trước mặt, lao người tới.
    const e = strikeCurve(a.strike, 0.3, 0.5);
    stance(b, lerp(0.25, 0.5, e), lerp(0.25, 0.4, e));
    b.hips.position.z += 0.05 * e;
    b.chest.rotation.set(lerp(-0.08, 0.45, e), lerp(0.25, -0.25, e), 0);
    b.head.rotation.set(lerp(0.05, -0.3, e), -b.chest.rotation.y, 0);
    b.armR.rotation.set(lerp(-3.0, -1.0, e), 0, lerp(0.15, 0.05, e));
    b.hand.rotation.set(lerp(-0.9, 1.9, e), 0, 0);
    b.armL.rotation.set(lerp(-0.6, -0.2, e), 0, -0.3);
  }
  gripHands(b, ARM * K_MTL);
}

/** Mai Thúc Loan đi bộ cầm đại đao Vạn An (ở sân Điện cũng đứng chầu như thế). */
export function makeMaiThucLoan(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_MTL) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_MTL, drawMaiThucLoan);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => poseMaiThucLoan(bones as unknown as Human, a)), shape, 'maiThucLoan', opts.anh);
}

// ---------- Ngô Quyền (tướng dã ngoại, map 9 Bạch Đằng) ----------

/** Cỡ thân Ngô Quyền: như Cao Lỗ; cưỡi ngựa chiến cỡ ngựa sắt của Gióng. */
const K_NQ = 1.35;
/** Chỗ ngồi trên lưng ngựa: hông ngang chỗ hông Gióng ngồi (Gióng to hơn nên gốc thân thấp hơn). */
const NQ_AT: V3 = [0, GIONG_AT[1] + HUMAN.hips.at[1] * (K_GIONG - K_NQ), -0.03];

/**
 * Giáp sắt Bạch Đằng của Ngô Quyền: giáp vảy sắt bốn hàng viền xanh biển, hộ tâm bạc mặt trống đồng viền xanh, váy giáp
 * sắt hai hàng, giáp vai sắt hai lớp.
 */
export function giapSatBachDang(h: HumanRig): void {
  skirtArmor(h, { color: IRON, trim: C.bachDang, rows: 2, to: 0.23, panels: [0, Math.PI], half: 0.5 });
  armor(h, { color: IRON, trim: C.bachDang, rows: 4, scales: true, y0: 0.39, y1: 0.6, thick: 0.016 });
  chestDisc(h, { color: C.songBac, drum: true, r: 0.072, rim: C.bachDang, thick: 0.022 });
  pauldrons(h, { color: IRON, trim: C.bachDang, layers: 2, size: 1.08 });
}

/**
 * Miện lá của Ngô Quyền: cùng dáng miện lá các tướng nam, dựng trên khăn đỏ vấn hai lớp quanh trán (khăn đỏ của ông), mối khăn sau
 * gáy buông hai đuôi; điểm nhấn riêng theo trận Bạch Đằng: lá sắt sáng khảm xanh biển, nan bạc, chóp đỏ; thay mặt trời
 * trống đồng là huy hiệu sóng nước gắn trên khăn trước trán: đĩa xanh biển viền bạc, ngọn sóng bạc cuộn.
 */
function mienNq(h: HumanRig): void {
  // Khăn đỏ vấn hai lớp quanh trán (để lộ tóc như các tướng nam), mối khăn sau gáy buông hai đuôi.
  diadem(h, { color: C.red, y: 0.785, h: 0.04, puff: 0.02 });
  diadem(h, { color: C.hoQuan, y: 0.818, h: 0.032, puff: 0.014 });
  h.local('head', [0, 0.82, -0.2], null, (s) => s.plain.sphere(0.045, C.red, 0, 0, 0, [1.3, 0.9, 0.8], 8));
  for (const sd of [-1, 1]) streamer(h, { from: [sd * 0.03, 0.8, -0.23], dir: [sd * 0.3, -1, -0.4], len: 0.26, width: 0.055, color: C.red, bone: 'head' });
  mien(h, { ...MIEN, color: IRON_LIGHT, inlay: C.bachDang, bar: C.songBac, curls: C.bachDangLight, finial: C.red, h: 0.26, w: 0.082, y: 0.852 });
  h.local('head', [0, 0.862, 0.222], [-0.3, 0, 0], (s) => {
    // Huy hiệu sóng: đĩa xanh biển viền bạc gắn trên khăn trước trán, ngọn sóng bạc cuộn vào trong thành xoắn, bọt sóng.
    s.plain.cyl(0.05, 0.05, 0.016, C.bachDangDark, 0, 0, 0, [Math.PI / 2, 0, 0], 16);
    s.plain.add(new THREE.TorusGeometry(0.05, 0.008, 5, 18), C.songBac, 0, 0, 0.004);
    s.plain.add(new THREE.TorusGeometry(0.026, 0.01, 5, 16, Math.PI * 1.5), C.songBac, -0.005, 0.0, 0.012, [0, 0, -Math.PI * 0.25]);
    s.plain.add(new THREE.TorusGeometry(0.011, 0.006, 4, 10, Math.PI * 1.5), C.songBac, 0.006, 0.004, 0.014, [0, 0, Math.PI * 0.6]);
    s.plain.box(0.07, 0.009, 0.01, C.songBac, 0, -0.03, 0.012);
    for (const x of [0.026, 0.036]) s.plain.sphere(0.006, C.songBac, x, 0.019 + (x - 0.026), 0.012, [1, 1, 0.6], 5);
  });
}

/** Ngô Quyền: áo xanh biển, giáp sắt Bạch Đằng, râu quai nón ngắn, khăn đỏ dưới miện lá, giáo dài Bạch Đằng. */
function drawNgoQuyen(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, {
    cloth: C.bachDang,
    pattern: true,
    flaps: true,
    top: C.bachDangDark,
    belt: C.red,
    armband: C.songBac,
    greaves: IRON,
    greavesTrim: C.bachDang,
    bracer: IRON_DARK,
    bracerTrim: C.songBac,
  });
  buckle(h, { color: C.songBac, gem: C.red });
  if (!thay.than) giapSatBachDang(h);
  // Đai lưng đỏ buông hai dải sau lưng.
  for (const s of [-1, 1]) streamer(h, { from: [s * 0.03, 0.42, -0.12], dir: [s * 0.25, -1, -0.3], len: 0.2, width: 0.05, color: C.red, bone: 'hips' });
  humanHead(h, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.12 });
  hairCap(h);
  bun(h, { color: C.hair, at: [0, 0.985, -0.01], size: 0.08, tie: C.red });
  if (!thay.dau) mienNq(h);
  // Giáo dài cầm gần giữa cán; hình tướng ở túi đồ: giáo ngắn cho vừa khung.
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, (s) => (thay.hinh ? giaoBachDang(s, 1.1, 0.3) : giaoBachDang(s, thay.dung ? 1.45 : 1.7, thay.dung ? 0.3 : 0.5))));
  // Thuyền trưởng Hải: kính lặn đẩy lên trán.
  kinhLan(h);
}

/**
 * Ngựa chiến của Ngô Quyền (cỡ `k`): ngựa hồng sẫm bờm đen, tấm che trán sắt viền bạc, giáp cổ và giáp mông sắt viền
 * xanh biển, tấm phủ yên xanh biển hoa văn viền đỏ, bàn đạp sắt, đai ngực đỏ có tua đỏ.
 */
function drawNguaChien(r: Rig, k = 1): void {
  r.place([0, 0, 0], k, () => {
    const S = IRON_SHAPE;
    horseBody(r, { coat: C.horseRed, mane: C.horseBlack, hoof: IRON_DARK }, S);
    horseDrape(r, { color: IRON, z0: -0.56, z1: -0.34, half: 1.15, trim: C.bachDang, thick: 0.018 }, S);
    horseDrape(r, { color: C.bachDang, z0: -0.32, z1: 0.18, half: 1.3, pattern: true, trim: C.red }, S);
    const body = r.on('qBody');
    const p = body.plain;
    p.box(0.22, 0.09, 0.05, C.goLim, 0, 1.135, 0.2, [-0.3, 0, 0]);
    p.box(0.3, 0.1, 0.06, C.goLim, 0, 1.14, -0.3, [0.35, 0, 0]);
    for (const s of [-1, 1]) {
      p.box(0.02, 0.24, 0.025, IRON_DARK, s * 0.315, 0.84, 0.04);
      p.add(new THREE.TorusGeometry(0.055, 0.015, 5, 10), IRON, s * 0.325, 0.68, 0.04, [0, Math.PI / 2, 0]);
    }
    // Đai ngực đỏ, mặt trống bạc giữa ngực, tua đỏ.
    p.add(new THREE.TorusGeometry(0.2, 0.024, 5, 16), C.red, 0, 0.9, 0.42, [Math.PI / 2 - 0.35, 0, 0]);
    body.drum.cyl(0.08, 0.08, 0.025, C.songBac, 0, 0.84, 0.575, [Math.PI / 2 - 0.12, 0, 0], 14);
    p.cone(0.06, 0.17, C.red, 0, 0.7, 0.57, [Math.PI, 0, 0], 7);
    // Giáp cổ sắt: lá sắt ôm sống cổ.
    const neck = r.on('qNeck').plain;
    neck.box(0.2, 0.05, 0.26, IRON, 0, 1.16, 0.5, [-0.85, 0, 0]);
    neck.box(0.21, 0.02, 0.27, C.bachDang, 0, 1.13, 0.48, [-0.85, 0, 0]);
    // Tấm che trán sắt viền bạc, chùm lông đỏ giữa hai tai, cương bạc.
    const [hx, hy, hz] = S.head;
    const head = r.on('qHead').plain;
    head.box(0.1, 0.024, 0.24, IRON, hx, hy + 0.03, hz + 0.19, [0.6, 0, 0]);
    head.box(0.035, 0.03, 0.25, C.songBac, hx, hy + 0.036, hz + 0.19, [0.6, 0, 0]);
    head.cone(0.035, 0.14, C.red, hx, hy + 0.17, hz - 0.03, [-0.3, 0, 0], 6);
    for (const s of [-1, 1]) {
      head.add(new THREE.TorusGeometry(0.03, 0.009, 5, 10), C.songBac, s * 0.07, hy - 0.09, hz + 0.2, [0, Math.PI / 2, 0]);
      head.box(0.014, 0.018, 0.58, C.goLimDark, s * 0.12, hy - 0.07, hz - 0.1, [0.1, -s * 0.08, 0]);
    }
  });
}

/** Ngựa chiến bản tĩnh (món Ngựa chiến của bộ Bạch Đằng). */
export function bakeNguaChien(): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...ironHorse(1) });
  drawNguaChien(r);
  return bakeRig(r.build());
}

/**
 * Ngô Quyền cưỡi ngựa: tay trái cầm cương, tay phải cầm giáo dài dựng chếch ra trước; đánh thì đâm giáo nằm ngang tới
 * trước. `skill` (Cọc Bạch Đằng): giơ cao giáo rồi chỉ mũi giáo cắm xuống phía trước ra lệnh cắm cọc; rồi giơ lại.
 * `win`: giơ giáo lên trời.
 */
function poseNgoQuyenRider(b: Human, a: Act): void {
  beginPose(b, a.time);
  b.armL.rotation.set(-0.9, 0.1, -0.12);
  b.armR.rotation.set(-0.55, 0, 0.22);
  b.hand.rotation.set(0.25, 0, -0.1);
  if (a.skill !== undefined) {
    const k = a.skill;
    const up = smooth(k, 0, 0.25);
    const down = smooth(k, 0.35, 0.55) * (1 - smooth(k, 0.85, 1));
    b.armR.rotation.set(lerp(lerp(-0.55, -2.9, up), -1.25, down), 0, lerp(0.22, 0.12, up));
    b.hand.rotation.set(lerp(lerp(0.25, -0.1, up), 1.6, down), 0, 0);
    b.chest.rotation.set(lerp(-0.12 * up, 0.3, down), 0, 0);
    b.head.rotation.set(lerp(-0.2 * up, 0.2, down), 0, 0);
    b.armL.rotation.set(lerp(-0.9, -1.6, down), 0, lerp(-0.12, -0.4, down));
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(-0.55, -2.95, w), 0, lerp(0.22, 0.25, w));
    b.hand.rotation.set(lerp(0.25, -0.1, w), 0, 0);
    b.armL.rotation.set(lerp(-0.9, -2.3, w), 0, -0.35);
    b.chest.rotation.x = -0.12 * w;
  } else if (a.act === 'fight') {
    // Thủ: giáo kẹp nách chĩa tới. Đâm: duỗi thẳng tay, giáo nằm ngang lao tới, người ngả tới.
    const e = strikeCurve(a.strike);
    b.chest.rotation.set(lerp(0.05, 0.32, e), lerp(0.25, -0.2, e), 0);
    b.head.rotation.set(lerp(0, -0.25, e), -b.chest.rotation.y, 0);
    b.armR.rotation.set(lerp(-0.6, -1.45, e), 0, lerp(0.2, 0.04, e));
    b.hand.rotation.set(lerp(0.97, 1.05, e), -b.chest.rotation.y, 0);
  } else if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
  }
  b.hips.position.copy(b.hips.userData.rest as THREE.Vector3);
  b.legL.rotation.set(-0.35, 0, -0.82);
  b.legR.rotation.set(-0.35, 0, 0.82);
  gripHands(b, ARM * K_NQ);
}

/** Ngô Quyền xuống ngựa đứng chầu trong sân Điện: giáo dựng bên phải, tay trái nắm hờ, thở nhẹ. */
function poseNgoQuyenStand(b: Human, a: Act): void {
  const t = a.time ?? 0;
  beginPose(b, t);
  b.armR.rotation.set(-0.2, 0, 0.2);
  b.hand.rotation.set(0.12 + 0.02 * Math.sin(t * 1.2), 0, -0.12);
  b.armL.rotation.set(-0.3, 0, -0.26);
  gripHands(b, ARM * K_NQ);
}

/** Ngô Quyền cưỡi ngựa chiến cầm giáo dài; `onFoot` thì xuống ngựa đứng (sân Điện). */
export function makeNgoQuyen(opts: { onFoot?: boolean; anh?: boolean } = {}): THREE.Group {
  if (opts.onFoot) {
    const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_NQ) });
    r.ghiAnh = !!opts.anh;
    drawBig(r, [0, 0, 0], K_NQ, (h) => drawNgoQuyen(h, { dung: true }));
    const shape = r.build();
    const { group, bones } = skinRig(shape);
    return anhNeu(finish(group, (a) => poseNgoQuyenStand(bones as unknown as Human, a)), shape, 'ngoQuyen', opts.anh);
  }
  const r = new RigBuilder({ ...BASE, ...ironHorse(K_HORSE), ...bigHuman('qBody', NQ_AT, K_NQ) });
  r.ghiAnh = !!opts.anh;
  drawNguaChien(r, K_HORSE);
  drawBig(r, NQ_AT, K_NQ, drawNgoQuyen);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  const out = finish(group, (a) => {
    poseNgoQuyenRider(bones as unknown as Human, a);
    const e = a.act === 'fight' && a.strike !== undefined ? Math.sin(Math.PI * a.strike) : 0;
    const rear = a.skill !== undefined && a.act !== 'dead' ? Math.sin(Math.PI * Math.min(Math.max(a.skill, 0), 1)) * 0.7 : 0;
    poseIronHorse(bones, a, Math.max(e, rear));
  });
  return anhNeu(out, shape, 'ngoQuyen', opts.anh);
}

// ---------- Lý Thường Kiệt (tướng dã ngoại, map 10 sông Như Nguyệt) ----------

/** Cỡ thân Lý Thường Kiệt: như Cao Lỗ, đi bộ. */
const K_LTK = 1.38;

/**
 * Cuộn thơ thần: ống giấy ngà cuộn tròn nằm ngang dài `len`, hai trục gỗ son bịt núm vàng, dây đỏ buộc giữa có tua.
 * Tâm ở giữa cuộn, trục theo x.
 */
export function cuonTho(m: Parts, len = 0.3, r = 0.04): void {
  const p = m.plain;
  p.cyl(r, r, len, C.giayTho, 0, 0, 0, [0, 0, Math.PI / 2], 10);
  for (const sd of [-1, 1]) {
    p.cyl(r * 1.25, r * 1.25, 0.018, C.nhuNguyetDark, sd * (len / 2 + 0.006), 0, 0, [0, 0, Math.PI / 2], 10);
    p.sphere(r * 0.7, C.gold, sd * (len / 2 + 0.03), 0, 0, [1, 1, 1], 7);
  }
  m.band.cyl(r * 1.08, r * 1.08, 0.03, C.nhuNguyet, 0, 0, 0, [0, 0, Math.PI / 2], 10);
  p.cone(r * 0.45, r * 2.6, C.nhuNguyet, 0.012, -r * 1.8, r * 0.6, [Math.PI + 0.2, 0, 0.15], 6);
}

/**
 * Giáp trụ của Lý Thường Kiệt: giáp vảy đồng vàng bốn hàng viền đỏ son, hộ tâm vàng mặt trống đồng viền đỏ, váy giáp đồng
 * hai hàng, giáp vai đồng hai lớp viền vàng.
 */
export function giapTru(h: HumanRig): void {
  skirtArmor(h, { color: C.bronze, trim: C.nhuNguyet, rows: 2, to: 0.23, panels: [0, Math.PI], half: 0.5 });
  armor(h, { color: C.bronze, trim: C.nhuNguyet, rows: 4, scales: true, y0: 0.39, y1: 0.6, thick: 0.016 });
  chestDisc(h, { color: C.gold, drum: true, r: 0.072, rim: C.nhuNguyet, thick: 0.022 });
  pauldrons(h, { color: C.bronze, trim: C.gold, layers: 2, size: 1.05 });
}

/** Áo choàng đỏ của Lý Thường Kiệt: đỏ son buông từ vai gần tới gót, viền vàng hoa văn, khuy vàng hai vai. */
export function aoChoangDo(h: HumanRig): void {
  cloak(h, { color: C.nhuNguyet, trim: C.gold, hem: 0.06, flare: 0.16, clasp: C.gold });
}

/**
 * Miện lá của Lý Thường Kiệt: cùng dáng miện lá các tướng nam; điểm nhấn riêng theo bài thơ thần: lá sơn đỏ son khảm
 * vàng, nan vàng, chóp vàng; thay mặt trời trống đồng là cuộn thư giấy ngà nằm ngang trước trán, hai đầu trục vàng, dây son buộc giữa.
 */
function mienLtk(h: HumanRig): void {
  diadem(h, { color: IRON_DARK, y: 0.8, h: 0.026, puff: 0.014 });
  diadem(h, { color: C.gold, pattern: true, y: 0.824, h: 0.043, puff: 0.01 });
  mien(h, { ...MIEN, color: C.nhuNguyet, inlay: C.gold, bar: C.goldDark, curls: C.gold, finial: C.gold, h: 0.26, w: 0.082, y: 0.852 });
  h.local('head', [0, 0.862, 0.222], [-0.3, 0, 0], (s) => {
    const p = s.plain;
    // Cuộn thư: thân giấy ngà, hai đầu trục vàng, dây son buộc giữa.
    p.cyl(0.025, 0.025, 0.12, C.giayTho, 0, 0, 0, [0, 0, Math.PI / 2], 12);
    for (const sd of [-1, 1]) {
      p.cyl(0.032, 0.032, 0.014, C.gold, sd * 0.064, 0, 0, [0, 0, Math.PI / 2], 12);
      p.sphere(0.016, C.gold, sd * 0.08, 0, 0, [1, 1, 1], 7);
    }
    s.band.cyl(0.028, 0.028, 0.022, C.nhuNguyet, 0, 0, 0, [0, 0, Math.PI / 2], 12);
  });
}

/** Lý Thường Kiệt: áo lụa ngà, giáp trụ đồng, áo choàng đỏ, râu dài, miện lá đỏ son, kiếm, cuộn thơ đeo bên hông trái. */
function drawLyThuongKiet(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, {
    cloth: C.luaNga,
    pattern: true,
    flaps: true,
    top: C.nhuNguyetDark,
    belt: C.nhuNguyet,
    armband: C.gold,
    greaves: C.bronzeDark,
    greavesTrim: C.gold,
    bracer: C.bronzeDark,
    bracerTrim: C.gold,
  });
  buckle(h, { color: C.gold, gem: C.nhuNguyet });
  if (!thay.than) giapTru(h);
  if (!thay.lung) aoChoangDo(h);
  humanHead(h, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.2 });
  hairCap(h);
  bun(h, { color: C.hair, at: [0, 0.985, -0.01], size: 0.08, tie: C.gold });
  if (!thay.dau) mienLtk(h);
  // Cuộn thơ đeo chéo bên hông trái.
  if (!thay.hinh) h.local('hips', [-0.2, 0.3, 0.02], [0, 0.3, 1.2], (s) => cuonTho(s, 0.22, 0.032));
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, kiemNhuNguyet));
  // Giáo sư Minh Triết: kính gọng tròn sáng.
  kinhTron(h);
}

/**
 * Lý Thường Kiệt: nghỉ, đi thì kiếm chúc mũi xuống bên phải; đánh thì vung kiếm từ trên vai phải chém chéo
 * xuống. `skill` (Nam quốc sơn hà): đứng thẳng, ngực ưỡn, ngửa đầu, tay trái đưa ra trước mở lòng bàn tay như ngâm thơ,
 * kiếm dựng trước ngực; rồi đứng lại. `win`: giơ kiếm lên trời.
 */
function poseLyThuongKiet(b: Human, a: Act): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  if (a.act === 'walk') walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.85);
  const sw = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
  b.armL.rotation.set(-0.15 - 0.25 * sw, 0, -0.2);
  b.armR.rotation.set(-0.25 + 0.2 * sw, 0, 0.2);
  // Kiếm chúc mũi xuống chếch ra trước bên phải.
  b.hand.rotation.set(2.3 + 0.02 * Math.sin(t * 1.3), 0, -0.15);
  if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
    b.hand.rotation.x = -0.9;
  } else if (a.skill !== undefined) {
    const k = a.skill;
    const up = smooth(k, 0, 0.2) * (1 - smooth(k, 0.85, 1));
    const ngam = Math.sin(Math.PI * smooth(k, 0.2, 0.85));
    b.chest.rotation.set(-0.15 * up, 0, 0);
    b.head.rotation.set(-0.25 * up - 0.05 * ngam, 0, 0);
    b.armL.rotation.set(lerp(-0.15, -1.45 - 0.15 * ngam, up), 0, lerp(-0.2, -0.45, up));
    b.handL.rotation.set(lerp(0, -0.6, up), 0, 0);
    b.armR.rotation.set(lerp(-0.3, -0.75, up), 0, lerp(0.18, -0.15, up));
    b.hand.rotation.set(lerp(2.3, 0.75, up), 0, 0);
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(-0.3, -2.95, w), 0, lerp(0.18, 0.25, w));
    b.hand.rotation.set(lerp(2.3, -0.1, w), 0, 0);
    b.armL.rotation.set(lerp(-0.15, -0.5, w), 0, -0.35);
    b.chest.rotation.x = -0.12 * w;
  } else if (a.act === 'fight') {
    // Thủ: kiếm giơ chếch trên vai phải. Chém: vụt chéo xuống trước mặt, người xoay theo.
    const e = strikeCurve(a.strike, 0.3, 0.5);
    stance(b, lerp(0.3, 0.5, e), lerp(0.28, 0.4, e));
    b.hips.position.z += 0.05 * e;
    b.chest.rotation.set(lerp(-0.05, 0.35, e), lerp(0.35, -0.35, e), 0);
    b.head.rotation.set(lerp(0.05, -0.25, e), -b.chest.rotation.y, 0);
    b.armR.rotation.set(lerp(-2.6, -0.9, e), lerp(0, -0.3, e), lerp(0.45, -0.1, e));
    b.hand.rotation.set(lerp(-0.6, 1.4, e), 0, 0);
    b.armL.rotation.set(lerp(-0.6, -0.3, e), 0, -0.35);
  }
  gripHands(b, ARM * K_LTK);
}

/** Lý Thường Kiệt đi bộ cầm kiếm (ở sân Điện cũng đứng chầu như thế). */
export function makeLyThuongKiet(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_LTK) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_LTK, drawLyThuongKiet);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => poseLyThuongKiet(bones as unknown as Human, a)), shape, 'lyThuongKiet', opts.anh);
}

// ---------- Lạc tướng đánh trống trận ----------

/** Dùi trống lúc nghỉ, lúc giơ cao lấy đà, và lúc nện xuống mặt trống (góc chúc xuống, radian). */
export const STICK_POSE = { rest: 0.12, up: -0.75, hit: 0.32 };

const DRUM_Z = 0.56;

/**
 * Lạc tướng đứng sau trống đồng lớn, hai tay cầm dùi, búi tóc, miện ba lá đồng khảm đỏ.
 * Mặt trước hướng +z, trống ở phía trước. `userData.beat(trái, phải)` đặt góc hai dùi (xem STICK_POSE);
 * `userData.face` là mặt trống (có bốn tượng cóc ở vành), để phần vẽ trận làm mặt trống rung.
 */
export function makeDrummer(): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], 1.05) });
  const p = r.on('base');
  p.band.cyl(0.38, 0.33, 0.32, C.bronze, 0, 0.26, DRUM_Z, undefined, 18);
  p.plain.cyl(0.395, 0.395, 0.05, C.bronzeDark, 0, 0.41, DRUM_Z, undefined, 18);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    p.plain.cyl(0.03, 0.04, 0.12, C.bronzeDark, Math.cos(a) * 0.28, 0.06, DRUM_Z + Math.sin(a) * 0.28, undefined, 5);
  }
  drawBig(r, [0, 0, 0], 1.05, (h) => {
    humanBody(h, { cloth: C.red, top: C.bronze, armband: C.bronze });
    cloak(h, { color: C.red, hem: 0.17 });
    pauldrons(h, { color: C.bronze, size: 0.85 });
    humanHead(h, { brows: true });
    hairCap(h);
    diadem(h, { color: IRON_DARK, y: 0.8, h: 0.024, puff: 0.014 });
    diadem(h, { color: C.red, y: 0.822, h: 0.036, puff: 0.01 });
    bun(h, { color: C.hair, at: [0, 0.98, -0.03], size: 0.075, tie: C.red });
    mien(h, { ...MIEN, color: C.bronze, inlay: C.red, bar: C.bronzeLight, count: 3, disc: C.gold, discRim: C.bronzeDark, h: 0.22, w: 0.08, y: 0.843, discR: 0.08 });
    for (const [b, at] of [
      ['hand', GRIP_R],
      ['handL', GRIP_L],
    ] as const) {
      h.local(b, at, null, (s) => {
        s.plain.cyl(0.022, 0.026, 0.42, C.woodDark, 0, 0.24, 0, undefined, 5);
        s.plain.sphere(0.055, C.red, 0, 0.46, 0, [1, 1, 1], 8);
      });
    }
  });
  const { group, bones } = skinRig(r.build());
  const h = bones as unknown as Human;
  const beat = (left: number, right: number) => {
    beginPose(h, 0);
    // Tay chĩa về trước, dùi nối dài theo tay; góc dương thì chúc xuống mặt trống.
    h.armL.rotation.set(-Math.PI / 2 + left, 0, 0);
    h.armR.rotation.set(-Math.PI / 2 + right, 0, 0);
    h.handL.rotation.set(Math.PI / 2 + left, 0, 0);
    h.hand.rotation.set(Math.PI / 2 + right, 0, 0);
    h.chest.rotation.x = 0.08;
    gripHands(h, ARM * 1.05);
  };
  beat(STICK_POSE.rest, STICK_POSE.rest);
  group.userData.beat = beat;
  const face = new ToonModel(inkThin);
  face.drum.cyl(0.4, 0.4, 0.035, 0xffffff, 0, 0, 0, undefined, 22);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const x = Math.cos(a) * 0.32;
    const z = Math.sin(a) * 0.32;
    face.plain.sphere(0.05, C.bronzeDark, x, 0.04, z, [1, 0.7, 1.2], 7);
    face.plain.sphere(0.028, C.bronzeDark, x, 0.075, z + 0.03, [1, 0.9, 1], 6);
  }
  const faceGroup = face.group();
  faceGroup.position.set(0, 0.45, DRUM_Z);
  group.add(faceGroup);
  group.userData.face = faceGroup;
  return group;
}

// ---------- Sân chầu Điện: Lạc tướng đứng chầu, Vua Hùng ngồi ngai vàng ----------

const K_LAC = 1.3;

/** Lạc tướng đứng chầu: khố đỏ hoa văn, giáp đồng có gương hộ tâm, áo choàng đỏ, búi tóc, miện ba lá đồng khảm đỏ, giáo mũi sắt, khiên mặt trống. */
/** Đội trưởng Khang (mã cũ Lạc tướng): quân phục xanh, giáp nhẹ, mũ trụ có hoa văn trống đồng và kính sáng, súng trường. */
function drawLacTuong(h: HumanRig): void {
  humanBody(h, { legs: 0x2f3a2f, cloth: 0x4f6a4a, pattern: false, top: 0x3a4430, belt: C.bronze, armband: C.red, greaves: 0x2a2e33, drumPlate: true });
  cloak(h, { color: C.red, trim: C.bronzeDark, hem: 0.16 });
  pauldrons(h, { color: 0x3a4430, trim: C.bronze, size: 0.85 });
  humanHead(h, { brows: true, mustache: C.hair });
  helmet(h, { color: 0x3a4430, rim: 0.8, band: C.bronze, bandH: 0.04, bandPattern: true, neck: 0.06 });
  h.on('head').glow.box(0.22, 0.03, 0.02, 0x7fe9ff, 0, 0.75, 0.215);
  mien(h, { ...MIEN, color: C.bronze, inlay: C.red, bar: C.bronzeLight, count: 3, disc: C.gold, discRim: C.bronzeDark, h: 0.18, w: 0.07, y: 0.9, discR: 0.075 });
  h.local('hand', GRIP_R, null, (s) => sungKimQuang(s, 0.85, 0x3a3f46));
  h.local('armL', [-0.2, 0.39, 0.06], null, (s) => drumShield(s, false, 0.17));
}

/** Đứng nghiêm, giáo dựng bên phải, khiên trước bụng, thở nhẹ. */
function poseLacTuong(b: Human, a: Act): void {
  const t = a.time ?? 0;
  beginPose(b, t);
  b.armL.rotation.set(-0.45, 0, -0.28);
  b.hand.rotation.set(0.06 + 0.02 * Math.sin(t * 1.3), 0, -0.06);
  gripHands(b, ARM * K_LAC);
}

/** Lạc tướng đứng chầu trong sân Điện (ở bãi chiến thì là người đánh trống, `makeDrummer`). */
export function makeLacTuong(): THREE.Group {
  const { group, bones } = skinRig(
    shapeFor('lacTuong', () => {
      const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_LAC) });
      drawBig(r, [0, 0, 0], K_LAC, drawLacTuong);
      return r.build();
    }),
  );
  return finish(group, (a) => poseLacTuong(bones as unknown as Human, a));
}

const K_VUA = 1.45;
/** Chỗ vua ngồi chạm mặt ngai, tính từ gốc tượng (giữa hai bàn chân lúc đứng): mặt dưới đùi khi ngồi. */
export const VUA_SEAT = (HUMAN.legL.at[1] - 0.045) * K_VUA;

/**
 * Vua Hùng: hoàng bào đỏ son dài dệt hoa văn trống đồng, áo vàng nghệ, đai vàng, gương đồng hộ tâm, áo choàng đỏ sau
 * lưng, râu tóc bạc, để lộ tóc, miện lá vàng năm lá có vòng sắt, nửa mặt trời trống đồng trước trán, chóp bậc, tai xoắn.
 */
function drawVuaHung(h: HumanRig): void {
  humanBody(h, { cloth: C.red, long: true, pattern: true, top: C.ripe, sleeves: C.ripe, belt: C.gold, armband: C.gold, drumPlate: true, collar: C.red, hem: C.gold });
  buckle(h, { color: C.gold, gem: C.red });
  // Vạt lễ phục ngắn (vua ngồi, đùi nằm ngang trước bụng).
  apron(h, { color: C.gold, to: 0.3, half: 0.34, pattern: true });
  cloak(h, { color: C.red, trim: C.gold, hem: 0.16, half: 1.0 });
  // Vai áo vàng viền đỏ và chuỗi hạt đồng trước ngực.
  pauldrons(h, { color: C.ripe, trim: C.red, size: 1.1 });
  necklace(h, { color: C.bronzeLight, r: 0.1, y: 0.57, z: 0.06, tilt: 0.5, thick: 0.012, half: true });
  humanHead(h, { brows: true, browColor: C.beard, mustache: C.beard, beard: C.beard, beardLen: 0.22 });
  hairCap(h, C.beard);
  // Miện lá vàng của Vua Hùng (chủ dự án chốt): để lộ tóc, vòng sắt dưới cùng, vành vàng cao có hoa văn, hồng ngọc,
  // nửa mặt trời trống đồng mọc trên vành, năm lá nhỏ ít xòe lòng khảm đồng sẫm, chóp bậc, tai xoắn.
  diadem(h, { color: IRON_DARK, y: 0.8, h: 0.03, puff: 0.014 });
  diadem(h, { color: C.gold, pattern: true, y: 0.828, h: 0.075, puff: 0.01, edge: C.goldDark, gem: C.red });
  mien(h, { ...MIEN, color: C.gold, inlay: C.bronzeDark, bar: C.gold, disc: C.gold, discRim: C.goldDark, finial: C.gold, curls: C.gold, h: 0.32, w: 0.088, y: 0.89, discR: 0.105 });
}

/** Vua Hùng ngồi ngai vàng, bản tĩnh (ngồi yên) để đặt vào mô hình Điện: lưng thẳng, đùi gần nằm ngang, hai tay đặt trên gối. */
export function bakeVuaHung(): THREE.Group {
  return bakeNgoi(drawVuaHung);
}

/**
 * Người ngồi ngai vàng từ chương 3 (`ngaiCua` ở `kinhDo.ts`): An Dương Vương, hay Trưng Trắc từ khi lên ngôi. Cùng cỡ,
 * cùng thế ngồi với Vua Hùng (đặt đúng chỗ ngồi `VUA_SEAT`), bỏ binh khí trên tay. `noThan`: An Dương Vương đã có nỏ
 * thần (Cao Lỗ chế xong) thì đặt nỏ nằm ngang trên đùi ngài, bao tên thần đeo sau lưng như lúc đứng.
 */
export function bakeNgoiNgai(ai: 'anDuong' | 'trungTrac', noThan = false): THREE.Group {
  if (ai === 'trungTrac') return bakeNgoi((h) => drawTrungTrac(h, { tay: true }));
  return bakeNgoi((h) => {
    drawAdv(h, noThan, { tay: true });
    // Nỏ nằm ngang trên đùi (gắn xương hông: thế ngồi chỉ xoay chân), mũi nỏ chĩa sang trái ngài, dưới hai bàn tay.
    if (noThan) h.local('hips', [0.02, 0.27, 0.14], [0, -Math.PI / 2, 0], (s) => crossbowParts(s, true, 0.62));
  });
}

/**
 * Tượng thờ Vua Hùng bằng đồng (từ khi ngài thôi ngồi ngai): dáng ngồi ngai y như vua, mọi màu đổi ra sắc đồng theo độ
 * sáng (chỗ tối đồng sẫm, chỗ sáng đồng vàng), phần tự phát sáng thôi phát sáng.
 */
export function bakeVuaHungTuong(): THREE.Group {
  const g = bakeVuaHung();
  const toi = new THREE.Color(C.bronzeDark);
  const sang = new THREE.Color(C.bronzeLight);
  const c = new THREE.Color();
  g.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const col = o.geometry.getAttribute('color');
    if (!col) return;
    for (let i = 0; i < col.count; i++) {
      const l = 0.3 * col.getX(i) + 0.59 * col.getY(i) + 0.11 * col.getZ(i);
      c.copy(toi).lerp(sang, Math.min(1, l * 1.6));
      col.setXYZ(i, c.r, c.g, c.b);
    }
    col.needsUpdate = true;
    if (o.material === glowMaterial) o.material = toon;
  });
  return g;
}

/** Thế ngồi ngai chung: lưng thẳng, đùi gần nằm ngang, hai tay đặt trên gối. */
function bakeNgoi(draw: (h: HumanRig) => void): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_VUA) });
  drawBig(r, [0, 0, 0], K_VUA, draw);
  return bakeRig(r.build(), (bones) => {
    const b = bones as unknown as Human;
    beginPose(b, 0);
    b.legL.rotation.order = b.legR.rotation.order = 'YXZ';
    b.legL.rotation.set(-1.32, 0.1, 0);
    b.legR.rotation.set(-1.32, -0.1, 0);
    b.armL.rotation.set(-0.95, 0.2, -0.16);
    b.armR.rotation.set(-0.95, -0.2, 0.16);
    b.chest.rotation.x = -0.03;
    gripHands(b, ARM * K_VUA);
  });
}

// ---------- Lạc Long Quân và Âu Cơ (tượng ở Đền Rồng Tiên) ----------

/** Cỡ hai tượng tổ: bằng Vua Hùng. */
const K_TO = 1.45;
/** Áo choàng xanh rêu biển của Lạc Long Quân; áo hồng phấn, áo choàng lông chim trắng của Âu Cơ. */
const SEA_MOSS = 0x3f7a5c;
const AU_CO_PINK = 0xf2b8c0;
const FEATHER_WHITE = 0xf6f1e6;

/**
 * Miện lá của Lạc Long Quân: cùng dáng miện lá các tướng nam (vòng sắt, vành vàng hoa văn, quạt lá, nửa mặt trời trống
 * đồng), uy nghi hơn cả vì ông là tổ các vua Hùng: bảy lá vàng (các tướng nam năm lá), lá giữa cao hơn miện Vua Hùng,
 * lòng lá khảm ngọc biển màu vảy rồng, nan vàng; chóp ba bậc đội ngọc rồng phát sáng; ngọc biển giữa trán; hai sừng rồng
 * vàng mọc từ vành vút cao ra sau thay tai xoắn.
 */
function mienLlq(h: HumanRig): void {
  diadem(h, { color: IRON_DARK, y: 0.8, h: 0.03, puff: 0.014 });
  diadem(h, { color: C.gold, pattern: true, y: 0.828, h: 0.075, puff: 0.01, edge: C.goldDark, gem: C.ghost, glow: true, horns: { color: C.gold, len: 0.22, r: 0.032, out: 0.9 } });
  mien(h, { ...MIEN, count: 7, around: 0.3, fan: 0.24, drop: 0.16, color: C.gold, inlay: C.serpent, bar: C.gold, disc: C.gold, discRim: C.goldDark, finial: C.gold, ngoc: C.ghost, h: 0.34, w: 0.084, y: 0.89, discR: 0.105 });
}

/**
 * Lạc Long Quân, giống rồng ở biển: áo dài xanh biển viền vàng, giáp vảy rồng xanh lục, hộ tâm mặt trống đồng, áo
 * choàng xanh rêu viền bọt sóng, miện lá vàng bảy lá có sừng rồng và ngọc rồng (`mienLlq`), râu đen, gươm đồng.
 */
function drawLacLongQuan(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, { cloth: C.sea, long: true, pattern: true, top: C.serpent, sleeves: C.sea, belt: C.gold, armband: C.gold, collar: C.gold, hem: C.gold });
  buckle(h, { color: C.gold, gem: C.ghost });
  // Giữ đúng thứ tự vẽ của tượng (giáp, hộ tâm, áo choàng, giáp vai) cho tượng ở đền y như cũ.
  if (!thay.than) {
    armor(h, { color: C.serpent, trim: C.gold, rows: 3, scales: true, y0: 0.395, y1: 0.6 });
    chestDisc(h, { color: C.gold, drum: true, r: 0.06, thick: 0.02 });
  }
  if (!thay.lung) aoChoangSongBien(h);
  if (!thay.than) pauldrons(h, { color: C.serpent, trim: C.gold, size: 1.0 });
  humanHead(h, { brows: true, mustache: C.hair, beard: C.hair, beardLen: 0.2 });
  hairCap(h);
  if (!thay.dau) mienLlq(h);
  else bun(h, { color: C.hair, at: [0, 0.985, -0.01], size: 0.08, tie: C.gold });
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, guomDong));
  // Long Vệ, người máy hình rồng: dải mắt sáng.
  kinhMat(h, 0x7fe9ff);
}

/** Giáp vảy rồng của Lạc Long Quân: giáp vảy xanh lục ba hàng viền vàng, hộ tâm mặt trống đồng, giáp vai vảy rồng. */
export function giapVayRong(h: HumanRig): void {
  armor(h, { color: C.serpent, trim: C.gold, rows: 3, scales: true, y0: 0.395, y1: 0.6 });
  chestDisc(h, { color: C.gold, drum: true, r: 0.06, thick: 0.02 });
  pauldrons(h, { color: C.serpent, trim: C.gold, size: 1.0 });
}

/** Áo choàng sóng biển của Lạc Long Quân: xanh rêu biển, gấu viền bọt sóng, khuy vàng. */
export function aoChoangSongBien(h: HumanRig): void {
  cloak(h, { color: SEA_MOSS, trim: C.foam, clasp: C.gold, hem: 0.12 });
}

/**
 * Âu Cơ, giống tiên ở núi: áo hồng phấn, váy dài trắng ngà hoa văn, kiềng vàng, áo choàng lông chim trắng viền vàng;
 * tóc dài xõa lưng, búi cài trâm, búp lá vàng bảy lá lòng hồng phấn.
 */
function drawAuCo(h: HumanRig, thay: ThayDo = {}, tran = false): void {
  humanBody(h, { legs: C.cream, cloth: C.cream, long: true, pattern: true, top: AU_CO_PINK, sleeves: AU_CO_PINK, belt: C.gold, armband: C.gold, collar: C.gold });
  necklace(h, { color: C.gold, r: 0.068, y: 0.578, tilt: 0.25 });
  // Tướng (không phải tượng): yếm hoa tiên trước ngực, lông chim tiên cầm tay.
  if (tran && !thay.than) yemHoaTien(h);
  if (!thay.lung) aoChoangLongChim(h);
  drawWomanFace(h);
  hairDown(h, { color: C.hair, to: 0.4, width: 0.17, locks: 0.17 });
  bun(h, { color: C.hair, at: [0, 0.84, -0.245], size: 0.085, pin: { color: C.gold, len: 0.28, tilt: 0.25, ends: C.red } });
  if (!thay.dau) bupLa(h, AU_CO_PINK, 2);
  if (tran && !thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, longChimTien));
  // Phượng Vệ, người máy hình phượng: dải mắt sáng hồng.
  kinhMat(h, 0xff9ad0);
}

/** Áo choàng lông chim của Âu Cơ: trắng lông chim buông tới gót, viền vàng. */
export function aoChoangLongChim(h: HumanRig): void {
  cloak(h, { color: FEATHER_WHITE, trim: C.gold, hem: 0.1, flare: 0.08 });
}

/** Yếm hoa tiên của Âu Cơ: yếm trắng lông chim thêu hoa văn, viền vàng, mặt trời trống đồng hồng phấn giữa ngực. */
export function yemHoaTien(h: HumanRig): void {
  yem(h, { color: C.longChim, pattern: true, trim: C.gold, disc: AU_CO_PINK, top: 0.58, bottom: 0.4, half: 0.55 });
}

/** Tượng Lạc Long Quân bản tĩnh cho Đền Rồng Tiên: đứng thẳng, gươm đồng dựng trước vai phải. */
export function bakeLacLongQuan(): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_TO) });
  drawBig(r, [0, 0, 0], K_TO, drawLacLongQuan);
  return bakeRig(r.build(), (bones) => {
    const b = bones as unknown as Human;
    beginPose(b, 0);
    b.armR.rotation.set(-0.35, 0, 0.18);
    b.hand.rotation.set(0.35, 0, -0.1);
    b.armL.rotation.set(-0.1, 0, -0.18);
    gripHands(b, ARM * K_TO);
  });
}

/** Tượng Âu Cơ bản tĩnh cho Đền Rồng Tiên: đứng thẳng, hai tay chắp trước ngực. */
export function bakeAuCo(): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_TO) });
  drawBig(r, [0, 0, 0], K_TO, drawAuCo);
  return bakeRig(r.build(), (bones) => {
    const b = bones as unknown as Human;
    beginPose(b, 0);
    b.armL.rotation.set(-1.15, 0, 0.42);
    b.armR.rotation.set(-1.15, 0, -0.42);
    gripHands(b, ARM * K_TO);
  });
}

// ---------- Sáu tướng truyền thuyết (về qua tầng Thử tài của Lôi đài) ----------

/** Cỡ thân: Thạch Sanh như Lý Thường Kiệt; Cô Tấm như Hai Bà đứng chầu; Chử Đồng Tử, Liễu Hạnh nhỉnh hơn chút; Lạc Long Quân, Âu Cơ bằng tượng ở đền. */
const K_TS = 1.38;
const K_CT = K_LAC;
const K_CDT = 1.35;
const K_LH = 1.32;

/** Cung tên vàng đeo chéo sau lưng Thạch Sanh (chỗ, góc). */
export const CUNG_VANG_AT: [V3, V3] = [
  [0.0, 0.52, -0.17],
  [0.1, 0, 0.55],
];

/** Áo da chằn tinh của Thạch Sanh: giáp vảy xanh rêu bốn hàng viền sẫm, vạt da vảy che hông, giáp vai da vảy. */
export function aoDaChanTinh(h: HumanRig): void {
  skirtArmor(h, { color: C.chanTinh, trim: C.chanTinhDark, rows: 2, to: 0.24, panels: [0, Math.PI / 2, Math.PI], half: 0.42 });
  armor(h, { color: C.chanTinh, trim: C.chanTinhDark, rows: 4, scales: true, y0: 0.39, y1: 0.6, thick: 0.016 });
  pauldrons(h, { color: C.chanTinhDark, trim: C.chanTinh, size: 1.0 });
}

/**
 * Thạch Sanh, chàng tiều phu dưới gốc đa: áo nâu tiều phu, khăn đỏ buộc trán, búi tóc; áo da chằn tinh xanh vảy;
 * cung tên vàng đeo sau lưng; búa thần cầm tay phải. Đàn thần cầm tay trái chỉ hiện lúc gảy đàn (kỹ năng).
 */
function drawThachSanh(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, { cloth: C.tieuPhu, pattern: true, flaps: true, top: C.tieuPhu, belt: C.woodDark, armband: C.gold, bracer: LEATHER_DARK, bracerTrim: C.gold });
  buckle(h, { color: C.gold, gem: C.chanTinh });
  if (!thay.than) aoDaChanTinh(h);
  if (!thay.lung) h.local('chest', CUNG_VANG_AT[0], CUNG_VANG_AT[1], cungVang);
  humanHead(h, { brows: true });
  hairCap(h);
  bun(h, { color: C.hair, at: [0, 0.985, -0.01], size: 0.08, tie: C.yemDo });
  if (!thay.dau) {
    diadem(h, { color: C.yemDo, y: 0.81, h: 0.036, puff: 0.012 });
    streamer(h, { from: [0, 0.83, -0.2], dir: [0.25, -1, -0.45], len: 0.16, width: 0.036, color: C.yemDo });
  }
  // Đàn thần cầm tay trái (giấu đi trừ lúc gảy): cần đàn trong tay, thùng đàn chếch về bên phải trước bụng.
  if (!thay.hinh) h.local('handL', [GRIP_L[0] + 0.3, GRIP_L[1], GRIP_L[2] + 0.1], [0, 0, Math.PI / 2], danThan);
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, buaThachSanh));
  // Thợ săn Khôi: kính ngắm một mắt sáng đỏ.
  kinhNgam(h);
}

/**
 * Thạch Sanh: nghỉ, đi thì búa dựng bên phải; đánh thì vung búa từ trên vai bổ xuống. `skill` (Đàn thần): tay trái
 * nâng đàn ngang bụng, tay phải gảy, đầu nghiêng theo tiếng đàn; rồi cất đàn. `win`: giơ búa lên trời.
 */
function poseThachSanh(b: Human, a: Act): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  // Nghỉ: búa vác trên vai phải, đầu búa sau vai.
  b.armR.rotation.set(-0.85, 0, 0.3);
  b.hand.rotation.set(-0.8 + 0.03 * Math.sin(t * 1.3), 0, -0.25);
  b.armL.rotation.set(-0.15, 0, -0.22);
  let dan = false;
  if (a.act === 'dead') fallPose(b, a.fall ?? 1);
  else if (a.skill !== undefined) {
    const k = a.skill;
    const up = smooth(k, 0, 0.15) * (1 - smooth(k, 0.85, 1));
    dan = up > 0.03;
    const gay = Math.sin(k * 70) * up;
    stance(b, 0.1 * up, 0.1 * up);
    b.chest.rotation.set(0.06 * up, 0.15 * up, 0);
    b.head.rotation.set(0.12 * up, 0, 0.12 * up * Math.sin(k * 9));
    b.armL.rotation.set(lerp(-0.15, -0.75, up), lerp(0, 0.75, up), lerp(-0.22, 0, up));
    b.handL.rotation.set(0, lerp(0, -0.2, up), lerp(0, -0.35, up));
    b.armR.rotation.set(lerp(-0.85, -0.55 - 0.08 * gay, up), lerp(0, -0.45, up), lerp(0.3, 0.05, up));
    b.hand.rotation.set(lerp(-0.8, -0.3, up), 0, lerp(-0.25, -0.08, up));
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(-0.85, -3.0, w), 0, lerp(0.3, 0.3, w));
    b.armL.rotation.set(lerp(-0.15, -2.4, w), 0, lerp(-0.22, -0.5, w));
    b.hand.rotation.set(lerp(-0.8, -0.15, w), 0, lerp(-0.25, 0, w));
    b.chest.rotation.x = -0.1 * w;
  } else if (a.act === 'walk') {
    const sw = walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.85);
    b.armR.rotation.set(-0.85 + 0.06 * sw, 0, 0.3);
    b.hand.rotation.set(-0.8, 0, -0.25);
    b.armL.rotation.set(-0.15 - 0.25 * sw, 0, -0.22);
  } else if (a.act === 'fight') {
    // Thủ: búa giơ cao trên vai phải. Bổ: búa vụt xuống trước mặt, người cúi theo.
    const e = strikeCurve(a.strike, 0.28, 0.45);
    stance(b, lerp(0.25, 0.48, e), lerp(0.22, 0.38, e));
    b.chest.rotation.set(lerp(-0.1, 0.35, e), lerp(0.25, -0.15, e), 0);
    b.head.rotation.set(lerp(0, -0.3, e), -b.chest.rotation.y, 0);
    b.armR.rotation.set(lerp(-2.9, -1.2, e), 0, 0.15);
    b.hand.rotation.set(lerp(-0.6, 0.85, e), 0, 0);
    b.armL.rotation.set(lerp(-0.5, -0.9, e), 0, -0.3);
  }
  hide(b.handL, !dan);
  gripHands(b, ARM * K_TS);
}

/** Thạch Sanh đi bộ cầm búa thần. */
export function makeThachSanh(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_TS) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_TS, drawThachSanh);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => poseThachSanh(bones as unknown as Human, a)), shape, 'thachSanh', opts.anh);
}

/** Áo tứ thân của Cô Tấm: yếm đỏ viền vàng trước ngực, hai vạt áo nâu non buông trước, thắt lưng xanh. */
export function aoTuThan(h: HumanRig): void {
  yem(h, { color: C.yemDo, trim: C.gold, top: 0.58, bottom: 0.4, half: 0.5 });
  skirtArmor(h, { color: C.tuThan, trim: C.goldDark, rows: 1, to: 0.1, panels: [Math.PI / 2 - 0.42, Math.PI / 2 + 0.42], half: 0.3 });
}

/** Khăn mỏ quạ của Cô Tấm: khăn đen vấn trùm tóc, hai góc khăn chụm thành mỏ nhọn chĩa ra trước trán như mỏ con quạ. */
export function khanMoQua(h: HumanRig): void {
  khan(h, { color: C.khanMoQua, rolls: 1 });
  h.local('head', [0, 0.92, 0.17], [1.05, 0, 0], (s) => {
    s.plain.add(new THREE.ConeGeometry(0.075, 0.13, 4), C.khanMoQua, 0, 0.05, 0, [0, Math.PI / 4, 0], [1.15, 1, 0.38]);
  });
}

/** Giỏ bống của Cô Tấm: giỏ tre nhỏ đeo sau lưng, dây đeo qua vai, con cá bống thò đầu ra miệng giỏ. */
export function gioBong(h: HumanRig): void {
  basket(h, { color: 0xc8a060, dark: 0x8a6a3a, at: [0.04, 0.4, -0.2], r0: 0.06, r1: 0.09, h: 0.16, bulge: 0.02, tilt: [0.25, 0, 0], rim: 0x8a6a3a });
  h.local('chest', [0.05, 0.57, -0.23], [-0.7, 0.3, 0.2], (s) => {
    const p = s.plain;
    p.sphere(0.03, 0x9a7a3a, 0, 0.03, 0, [0.8, 1.6, 0.7], 7);
    p.cone(0.022, 0.05, 0x7a5a2a, 0, -0.025, 0, [Math.PI, 0, 0], 4);
    for (const sd of [-1, 1]) p.sphere(0.006, C.ink, sd * 0.016, 0.065, 0.012, [1, 1, 1], 4);
  });
}

/**
 * Cô Tấm, ở hiền gặp lành: váy đen dài, áo tứ thân nâu non, yếm đỏ, thắt lưng xanh, khăn mỏ quạ đen; chim vàng anh
 * đậu vai trái; cành xoan đào cầm tay phải.
 */
function drawCoTam(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, { legs: C.vayDen, cloth: C.vayDen, long: true, pattern: false, top: C.tuThan, sleeves: C.tuThan, belt: C.luaXanh, collar: C.yemDo });
  if (!thay.than) aoTuThan(h);
  if (!thay.lung) gioBong(h);
  drawWomanFace(h);
  if (!thay.dau) khanMoQua(h);
  else bun(h, { color: C.hair, at: [0, 0.84, -0.245], size: 0.085, tie: C.yemDo });
  h.local('chest', [-0.17, 0.605, -0.02], [0, -0.35, 0], (s) => chimVangAnh(s, 0.95));
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, canhXoanDao));
  // Bé Sẻ: tai nghe nuôi chim máy.
  taiNghe(h);
}

/**
 * Tướng phép (Cô Tấm, Liễu Hạnh, Âu Cơ): nghỉ, đi thì nâng đồ phép trước người bên phải; đánh thì vẩy đồ phép về phía
 * giặc. `skill`: `goi` giơ cao đồ phép, tay trái giơ lên gọi (chim vàng anh, Bọc trăm trứng); `quet` vung quạt quét
 * ngang trước mặt (Quạt tiên). `win`: giơ đồ phép lên trời.
 */
function posePhep(b: Human, a: Act, k: number, ky: 'goi' | 'quet'): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  if (a.act === 'walk') walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.75);
  const sw = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
  // Quạt cầm dựng bên vai; cành, lông chim nâng chếch trước người.
  const nghi = ky === 'quet' ? -0.35 : 0.4;
  const tayR = ky === 'quet' ? -0.75 : -0.5;
  b.armR.rotation.set(tayR + 0.12 * sw, 0, 0.22);
  b.hand.rotation.set(nghi + 0.04 * Math.sin(t * 1.4), 0, -0.12);
  b.armL.rotation.set(-0.15 - 0.22 * sw, 0, -0.22);
  if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
    b.hand.rotation.x = -0.6;
  } else if (a.skill !== undefined) {
    const s = a.skill;
    const up = smooth(s, 0, 0.25) * (1 - smooth(s, 0.8, 1));
    if (ky === 'quet') {
      const q = smooth(s, 0.2, 0.62);
      stance(b, 0.35 * up, 0.3 * up);
      b.chest.rotation.set(0.12 * up, lerp(0.55, -0.45, q) * up, 0);
      b.head.rotation.set(0, -b.chest.rotation.y * 0.6, 0);
      b.armR.rotation.set(lerp(tayR, -1.45, up), lerp(0, lerp(0.85, -0.75, q), up), lerp(0.22, 0.1, up));
      b.hand.rotation.set(lerp(nghi, 1.35, up), lerp(0, lerp(0.85, -0.75, q), up), lerp(-0.12, -0.5, up));
      b.armL.rotation.set(lerp(-0.15, -0.6, up), 0, lerp(-0.22, -0.7, up));
    } else {
      b.chest.rotation.set(-0.15 * up, 0, 0);
      b.head.rotation.set(-0.3 * up, 0, 0);
      b.armR.rotation.set(lerp(tayR, -2.85, up), 0, lerp(0.22, 0.3, up));
      b.hand.rotation.set(lerp(nghi, -0.05, up), 0, 0);
      b.armL.rotation.set(lerp(-0.15, -2.2, up), 0, lerp(-0.22, -0.75, up));
      b.handL.rotation.set(0, 0, 0);
    }
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(tayR, -2.9, w), 0, lerp(0.22, 0.28, w));
    b.hand.rotation.set(lerp(nghi, -0.1, w), 0, 0);
    b.armL.rotation.set(lerp(-0.15, -0.5, w), 0, -0.4);
    b.chest.rotation.x = -0.1 * w;
  } else if (a.act === 'fight') {
    // Thủ: đồ phép giơ chếch trên vai. Phép: vẩy mạnh về trước, chỉ thẳng vào giặc.
    const e = strikeCurve(a.strike, 0.3, 0.5);
    stance(b, lerp(0.2, 0.38, e), lerp(0.18, 0.3, e));
    b.chest.rotation.set(lerp(-0.05, 0.2, e), lerp(0.25, -0.15, e), 0);
    b.head.rotation.set(0, -b.chest.rotation.y, 0);
    b.armR.rotation.set(lerp(-2.3, -1.45, e), 0, lerp(0.35, 0.1, e));
    b.hand.rotation.set(lerp(-0.35, 1.35, e), 0, 0);
    b.armL.rotation.set(lerp(-0.4, -0.25, e), 0, -0.35);
  }
  gripHands(b, ARM * k);
}

/** Cô Tấm đi bộ cầm cành xoan đào, chim vàng anh trên vai. */
export function makeCoTam(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_CT) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_CT, drawCoTam);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => posePhep(bones as unknown as Human, a, K_CT, 'goi')), shape, 'coTam', opts.anh);
}

/** Áo lụa Tự Nhiên của Chử Đồng Tử: áo lụa xanh khoác ngoài viền vàng, dải lụa vắt chéo, vạt lụa buông trước sau. */
export function aoLuaTuNhien(h: HumanRig): void {
  armor(h, { color: C.luaXanh, trim: C.gold, y0: 0.39, y1: 0.6, thick: 0.01 });
  sash(h, { color: C.luaXanhDark, width: 0.045 });
  skirtArmor(h, { color: C.luaXanh, trim: C.luaXanhDark, rows: 1, to: 0.16, panels: [Math.PI / 2, -Math.PI / 2], half: 0.34 });
}

/** Nón thần của Chử Đồng Tử: nón lá chóp, viền nón nâu. */
export function nonThan(h: HumanRig): void {
  hat(h, { kind: 'non', color: C.nonLa, trim: C.woodDark, r: 0.28, h: 0.29, tilt: -0.14 });
}

/** Chử Đồng Tử: chàng đánh cá nghèo bến Chử Xá, áo trong ngà, khố xanh sẫm, áo lụa Tự Nhiên, nón thần, gậy thần. */
function drawChuDongTu(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, { cloth: C.luaXanhDark, long: true, pattern: true, top: C.cream, sleeves: C.luaXanh, belt: C.gold, armband: C.gold, collar: C.luaXanhDark });
  if (!thay.than) aoLuaTuNhien(h);
  humanHead(h, {});
  hairCap(h);
  if (!thay.dau) nonThan(h);
  else bun(h, { color: C.hair, at: [0, 0.985, -0.01], size: 0.075, tie: C.luaXanhDark });
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, gayChuDongTu));
  // Lão Ngư: kính lặn đẩy lên trán.
  kinhLan(h);
}

/**
 * Chử Đồng Tử: nghỉ, đi thì chống gậy; đánh thì vung gậy bổ. `skill` (Gậy thần): hai tay giơ gậy quá đầu, rồi chúc đầu
 * gậy xuống trước mặt như chỉ vào người ngã, đứng lại. `win`: giơ gậy lên trời.
 */
function poseChuDongTu(b: Human, a: Act): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  b.armR.rotation.z = 0.25;
  b.hand.rotation.set(0.05 + 0.04 * Math.sin(t * 1.3), 0, -0.08);
  b.armL.rotation.set(-0.15, 0, -0.22);
  if (a.act === 'dead') fallPose(b, a.fall ?? 1);
  else if (a.skill !== undefined) {
    const k = a.skill;
    const up = k < 0.5 ? smooth(k, 0, 0.3) : 1 - smooth(k, 0.5, 0.65);
    const chi = k >= 0.5 ? smooth(k, 0.5, 0.65) * (1 - smooth(k, 0.85, 1)) : 0;
    b.armR.rotation.set(lerp(lerp(0, -3.0, up), -1.3, chi), 0, 0.2);
    b.armL.rotation.set(lerp(lerp(-0.15, -2.6, up), -1.1, chi), lerp(0, 0.5, chi), lerp(-0.22, -0.3, up));
    b.hand.rotation.set(lerp(lerp(0.05, -0.2, up), 1.05, chi), 0, 0);
    b.chest.rotation.x = 0.2 * chi - 0.1 * up;
    b.head.rotation.x = 0.2 * chi - 0.15 * up;
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(-3.0 * w, 0, 0.25);
    b.armL.rotation.set(lerp(-0.15, -2.5, w), 0, -0.4 * w);
    b.hand.rotation.set(lerp(0.05, -0.2, w), 0, 0);
  } else if (a.act === 'walk') {
    const sw = walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.8);
    b.armR.rotation.x = -0.2 + 0.2 * sw;
    b.hand.rotation.set(0.25, 0, -0.08);
    b.armL.rotation.set(-0.15 - 0.25 * sw, 0, -0.22);
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.25, 0.45);
    stance(b, lerp(0.2, 0.42, e), lerp(0.2, 0.34, e));
    b.chest.rotation.set(lerp(-0.08, 0.3, e), lerp(0.2, -0.2, e), 0);
    b.armR.rotation.set(lerp(-2.8, -1.2, e), 0, 0.15);
    b.hand.rotation.set(lerp(-0.6, 1.0, e), 0, 0);
    b.armL.rotation.set(lerp(-0.5, -0.8, e), 0, -0.3);
  }
  gripHands(b, ARM * K_CDT);
}

/** Chử Đồng Tử đội nón thần, chống gậy thần. */
export function makeChuDongTu(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_CDT) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_CDT, drawChuDongTu);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => poseChuDongTu(bones as unknown as Human, a)), shape, 'chuDongTu', opts.anh);
}

/** Áo đỏ Thượng Thiên của Liễu Hạnh: áo đỏ thắm hoa văn viền vàng ôm thân, hộ tâm vàng, vạt áo đỏ buông trước. */
export function aoThuongThien(h: HumanRig): void {
  armor(h, { color: C.thuongThien, trim: C.gold, pattern: true, y0: 0.39, y1: 0.6, thick: 0.012 });
  chestDisc(h, { color: C.gold, drum: true, r: 0.05, thick: 0.014 });
  skirtArmor(h, { color: C.thuongThien, trim: C.gold, rows: 1, to: 0.1, panels: [Math.PI / 2], half: 0.32 });
}

/** Khăn chầu của Liễu Hạnh: khăn đỏ thắm vấn ba lớp xen vàng, trước trán cài đóa vàng khảm ngọc đỏ, hai cánh vàng. */
export function khanChau(h: HumanRig): void {
  khan(h, { color: C.thuongThien, roll: C.gold, rolls: 3 });
  h.local('head', [0, 0.92, 0.2], [-0.2, 0, 0], (s) => {
    const p = s.plain;
    p.cyl(0.045, 0.045, 0.016, C.gold, 0, 0, 0, [Math.PI / 2, 0, 0], 12);
    p.sphere(0.02, C.red, 0, 0, 0.012, [1, 1, 0.7], 7);
    for (const sd of [-1, 1]) p.sphere(0.03, C.gold, sd * 0.06, 0.03, -0.01, [1.4, 0.55, 0.25], 6);
    // Ngọn vàng vút lên trước khăn, ba nhánh lá đồng hai bên.
    p.cone(0.022, 0.17, C.gold, 0, 0.11, -0.01, undefined, 5);
    for (const sd of [-1, 1]) p.cone(0.014, 0.1, C.gold, sd * 0.035, 0.08, -0.01, [0, 0, -sd * 0.45], 4);
  });
}

/**
 * Mẫu Liễu Hạnh, công chúa Thượng Thiên giáng trần: áo đỏ Thượng Thiên, váy đỏ sẫm dài, kiềng vàng, khăn chầu đỏ
 * vấn vàng, tóc dài xõa lưng; quạt tiên cầm tay phải.
 */
function drawLieuHanh(h: HumanRig, thay: ThayDo = {}): void {
  humanBody(h, { legs: C.thuongThienDark, cloth: C.thuongThienDark, long: true, pattern: true, top: C.thuongThien, sleeves: C.thuongThien, belt: C.gold, armband: C.gold, collar: C.gold, wideSleeves: true });
  necklace(h, { color: C.gold, r: 0.068, y: 0.578, tilt: 0.25 });
  if (!thay.than) aoThuongThien(h);
  drawWomanFace(h);
  hairDown(h, { color: C.hair, to: 0.42, width: 0.17, locks: 0.15 });
  if (!thay.dau) khanChau(h);
  else bun(h, { color: C.hair, at: [0, 0.84, -0.245], size: 0.085, pin: { color: C.gold, len: 0.28, tilt: 0.25, ends: C.red } });
  if (!thay.tay) h.vuKhi(() => h.local('hand', GRIP_R, null, quatTien));
  // Y sĩ Thanh Lam: kính y tế sáng xanh.
  kinhMat(h, 0x8fe0ff);
}

/** Liễu Hạnh cầm quạt tiên. */
export function makeLieuHanh(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_LH) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_LH, drawLieuHanh);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => posePhep(bones as unknown as Human, a, K_LH, 'quet')), shape, 'lieuHanh', opts.anh);
}

/**
 * Lạc Long Quân: nghỉ, đi thì gươm chúc mũi xuống bên phải; đánh thì vung gươm từ trên vai chém chéo xuống. `skill`
 * (Diệt Ngư Tinh): giơ gươm lên trời gọi sóng, rồi chém mạnh xuống trước mặt, người khom theo; đứng lại. `win`: giơ
 * gươm lên trời.
 */
function poseLacLongQuan(b: Human, a: Act): void {
  beginPose(b, a.time);
  const t = a.time ?? 0;
  if (a.act === 'walk') walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.85);
  const sw = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
  b.armL.rotation.set(-0.15 - 0.25 * sw, 0, -0.2);
  b.armR.rotation.set(-0.25 + 0.2 * sw, 0, 0.2);
  b.hand.rotation.set(2.3 + 0.02 * Math.sin(t * 1.3), 0, -0.15);
  if (a.act === 'dead') {
    fallPose(b, a.fall ?? 1);
    b.hand.rotation.x = -0.9;
  } else if (a.skill !== undefined) {
    const k = a.skill;
    const up = k < 0.45 ? smooth(k, 0, 0.3) : 1 - smooth(k, 0.45, 0.6);
    const chem = k >= 0.45 ? smooth(k, 0.45, 0.6) * (1 - smooth(k, 0.85, 1)) : 0;
    stance(b, 0.45 * chem, 0.4 * chem);
    b.hips.position.y -= 0.05 * chem;
    b.chest.rotation.set(0.4 * chem - 0.15 * up, 0, 0);
    b.head.rotation.set(-0.25 * up - 0.2 * chem, 0, 0);
    b.armR.rotation.set(lerp(lerp(-0.25, -3.05, up), -1.0, chem), 0, lerp(0.2, 0.05, Math.max(up, chem)));
    b.hand.rotation.set(lerp(lerp(2.3, -0.1, up), 1.45, chem), 0, 0);
    b.armL.rotation.set(lerp(-0.15, -0.9, Math.max(up, chem)), 0, lerp(-0.2, -0.6, up));
  } else if (a.win !== undefined) {
    const w = a.win;
    b.armR.rotation.set(lerp(-0.3, -2.95, w), 0, lerp(0.18, 0.25, w));
    b.hand.rotation.set(lerp(2.3, -0.1, w), 0, 0);
    b.armL.rotation.set(lerp(-0.15, -0.5, w), 0, -0.35);
    b.chest.rotation.x = -0.12 * w;
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.3, 0.5);
    stance(b, lerp(0.3, 0.5, e), lerp(0.28, 0.4, e));
    b.hips.position.z += 0.05 * e;
    b.chest.rotation.set(lerp(-0.05, 0.35, e), lerp(0.35, -0.35, e), 0);
    b.head.rotation.set(lerp(0.05, -0.25, e), -b.chest.rotation.y, 0);
    b.armR.rotation.set(lerp(-2.6, -0.9, e), lerp(0, -0.3, e), lerp(0.45, -0.1, e));
    b.hand.rotation.set(lerp(-0.6, 1.4, e), 0, 0);
    b.armL.rotation.set(lerp(-0.6, -0.3, e), 0, -0.35);
  }
  gripHands(b, ARM * K_TO);
}

/** Lạc Long Quân ra trận (cùng dáng tượng ở đền): giáp vảy rồng, áo choàng sóng biển, gươm đồng. */
export function makeLacLongQuan(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_TO) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_TO, drawLacLongQuan);
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => poseLacLongQuan(bones as unknown as Human, a)), shape, 'lacLongQuan', opts.anh);
}

/** Âu Cơ ra trận (cùng dáng tượng ở đền): thêm yếm hoa tiên, cầm lông chim tiên. */
export function makeAuCo(opts: { anh?: boolean } = {}): THREE.Group {
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_TO) });
  r.ghiAnh = !!opts.anh;
  drawBig(r, [0, 0, 0], K_TO, (h) => drawAuCo(h, {}, true));
  const shape = r.build();
  const { group, bones } = skinRig(shape);
  return anhNeu(finish(group, (a) => posePhep(bones as unknown as Human, a, K_TO, 'goi')), shape, 'auCo', opts.anh);
}

/** Dựng tướng truyền thuyết theo mã (không nạp defs.ts: worker nặn sẵn chỉ nạp mã nhân vật). */
const TT_MAKE: Record<TuongTtId, (o: { anh?: boolean }) => THREE.Group> = {
  thachSanh: makeThachSanh,
  coTam: makeCoTam,
  chuDongTu: makeChuDongTu,
  lieuHanh: makeLieuHanh,
  lacLongQuan: makeLacLongQuan,
  auCo: makeAuCo,
};

/** `kind` là tướng truyền thuyết có hình. */
export const laTuongTtHinh = (kind: string): kind is TuongTtId => kind in TT_MAKE;

/** Tướng truyền thuyết `kind` có xương, đủ tư thế. `anh`: mặc đủ bốn món bộ mình. */
export function makeTuongTt(kind: TuongTtId, opts: { anh?: boolean } = {}): THREE.Group {
  return TT_MAKE[kind](opts);
}

// ---------- Bốn nữ tướng của Hai Bà ----------

/** Cỡ thân nữ tướng: nhỏ hơn Hai Bà đứng chầu (`K_LAC` 1,3) một chút, cho thấy là phó tướng. */
const K_NU = 1.22;
/** Ba xương lá cờ nối nhau từ cán ra, cho cờ bay lượn sóng. */
const NU_FLAG = ['nuFlag0', 'nuFlag1', 'nuFlag2'] as const;
/** Chỗ buộc khúc cờ `i` (tọa độ thân người, tư thế gốc): trên cán cờ cầm tay trái. */
const nuFlagAt = (i: number): V3 => [GRIP_L[0], GRIP_L[1] + CO_NU.top, GRIP_L[2] - i * CO_NU.w];
/** Cổ em bé địu sau lưng Phùng Thị Chính (tọa độ thân người): sau vai phải, đầu ló qua vai. */
const NU_BABY: V3 = [0.19, 0.64, -0.2];
/** Lúc phất cờ hô quân, vũ khí tay phải chĩa về trước (góc đồ cầm tay). */
const NU_POINT = 0.75;

interface NuLook {
  /** Áo dài, quần cùng màu; lá cờ và lòng búp lá trên đầu cùng màu áo. */
  cloth: number;
  /** Viền cổ áo, viền và tua cờ. */
  trim: number;
  /** Thêm cho thân: giáp, dây đeo, bao cổ tay. */
  body?: Partial<BodyLook>;
  /** Đồ đeo sau lưng và vũ khí tay phải. */
  gear: (h: HumanRig, r: Rig) => void;
  /** Lúc đứng: góc cánh tay phải và góc đồ cầm tay phải. */
  armR: V3;
  hand: V3;
}

/** Xoay `rot` (thứ tự XYZ như `RigBuilder.local`) rồi nghiêng thêm `tilt` quanh trục z của mô hình (trong mặt lưng). */
function tilted(rot: V3, tilt: number): V3 {
  const q = new THREE.Quaternion()
    .setFromAxisAngle(new THREE.Vector3(0, 0, 1), tilt)
    .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)));
  const e = new THREE.Euler().setFromQuaternion(q);
  return [e.x, e.y, e.z];
}

/**
 * Đầu nữ tướng: mặt nữ như Hai Bà; tóc búi cao sau gáy cài trâm vàng, tóc mai ngắn (không xõa lưng như Hai Bà, chừa
 * chỗ đeo nỏ, cung, địu con); búp lá đồng năm lá, lòng lá màu áo (Hai Bà bảy lá vàng có chóp).
 */
function drawNuHead(h: HumanRig, inlay: number): void {
  drawWomanFace(h);
  hairDown(h, { color: C.hair, to: 0.63, width: 0.15, locks: 0.12 });
  bun(h, { color: C.hair, at: [0, 0.9, -0.2], size: 0.09, pin: { color: C.gold, len: 0.24, tilt: 0.25 } });
  bupLa(h, inlay, 1);
}

/**
 * Địu con của Phùng Thị Chính: túi địu vải chàm dệt hoa văn ôm lưng, quai qua hai vai (dây chéo trước ngực vẽ ở
 * thân); em bé quấn khăn đỏ ngồi trong túi, đầu đội mũ khăn đỏ ló qua vai phải (xương `nuBe`, ngó quanh).
 */
function drawDiuCon(h: HumanRig): void {
  figure(h, 'diuCon', (detail) => {
    // Túi địu ôm lưng, bọc khăn đỏ của em bé ló trên miệng túi.
    const bag = new Clay(C.diuCham);
    bag.add('chest', ellipsoid([0.04, 0.45, -0.2], [0.13, 0.14, 0.08]), { k: 0 });
    bag.add('chest', ellipsoid([0.12, 0.555, -0.215], [0.085, 0.065, 0.075]), { k: 0.04 });
    bag.sub('chest', ellipsoid([0.02, 0.45, -0.07], [0.2, 0.25, 0.08]), 0.02);
    const wrap = bag.layer('chest', (x, y, z) => Math.max(0.52 - y, Math.hypot(x - 0.13, z + 0.215) - 0.12), C.red);
    const bagMesh = bag.build({ kind: 'nets', min: [-0.12, 0.29, -0.31], max: [0.24, 0.64, -0.1], cell: 0.012 / detail, target: Math.round(420 * detail) }, [wrap]);
    // Em bé: đầu tròn, mũ khăn đỏ có núm, mắt, má hồng.
    const [x, y, z] = NU_BABY;
    const be = new Clay(C.skin);
    be.add('nuBe', ellipsoid([x, y + 0.075, z], [0.085, 0.081, 0.081]), { k: 0 });
    be.add('nuBe', ellipsoid([x, y + 0.1, z - 0.045], [0.092, 0.088, 0.078]), { k: 0.01 });
    be.add('nuBe', sphere([x, y + 0.18, z - 0.05], 0.032), { k: 0.012 });
    const on = (dx: number, dy: number): V3 => hit(be.dist, [x + dx, y + dy, z + 0.4], [0, 0, -1]) ?? [x + dx, y + dy, z + 0.08];
    const paints = [
      be.layer('nuBe', (px, py, pz) => Math.max(ellipsoid([x, y + 0.1, z - 0.045], [0.095, 0.091, 0.081])(px, py, pz), y + 0.095 - py - 0.04 * (pz - z)), C.red),
      be.layer('nuBe', sphere([x, y + 0.18, z - 0.05], 0.04), C.red),
      ...[-1, 1].flatMap((sd) => [be.layer('nuBe', ellipsoid(on(sd * 0.03, 0.07), [0.013, 0.018, 0.02]), C.ink, 1), be.layer('nuBe', ellipsoid(on(sd * 0.047, 0.045), [0.016, 0.01, 0.02]), 0xe58a6a)]),
    ];
    const beMesh = be.build({ kind: 'radial', c: [x, y + 0.09, z], detail: Math.max(2, Math.round(3 * detail)), rmax: 0.2 }, paints);
    return [clayPiece(bagMesh), clayPiece(beMesh)];
  });
}

const NU_LOOK: Record<NuTuongId, NuLook> = {
  // Lê Chân (lập trang An Biên ven biển, lo lính nỏ): áo lam biển viền kem, hộ tâm đồng, nỏ đeo chéo sau lưng (dây da
  // bắt chéo trước ngực), tay phải giơ kiếm ngắn sắt chếch trước vai.
  leChan: {
    cloth: C.nuLam,
    trim: C.cream,
    body: { plate: C.bronzeLight, crossStrap: LEATHER },
    gear: (h) => {
      // Báng nằm ngang lưng, đầu nỏ sang phải; cánh nỏ dựng đứng ngoài vai phải cho nhìn trước, nhìn sau đều thấy.
      h.local('chest', [-0.02, 0.42, -0.2], tilted([-Math.PI / 2, Math.PI / 2, 0], 0.25), (s) => crossbowParts(s, false, 0.75));
      h.local('hand', GRIP_R, null, doanKiem);
    },
    armR: [-0.9, 0, 0.25],
    hand: [-0.45, 0, -0.35],
  },
  // Thánh Thiên (lo cung thủ): áo lục lá viền vàng, bao cổ tay da, bao tên da sau vai phải, cung sừng đeo chéo lưng.
  thanhThien: {
    cloth: C.nuLuc,
    trim: C.gold,
    body: { crossStrap: LEATHER, wristband: LEATHER },
    gear: (h, r) => {
      h.local('chest', [0.1, 0.52, -0.16], [-0.3, 0, -0.35], (s) => quiver(s, LEATHER, { iron: false }));
      // Cung sừng to (1,2 lần cung lính) đeo chếch sau lưng: đầu trên sau gáy, đầu dưới ló ngoài hông phải.
      r.place([0.02, 0.5, -0.25], 1.2, () => h.local('chest', [0, 0, 0], tilted([0, -Math.PI / 2, 0], 0.3), (s) => bow(s, true)));
    },
    armR: [-0.1, 0, 0.22],
    hand: [0, 0, 0],
  },
  // Bát Nàn (lo giáo binh): áo tím hoa cà viền vàng, gương đồng hộ tâm, giáp vai đồng, tay phải cầm giáo mũi sắt dựng đứng.
  batNan: {
    cloth: C.nuTim,
    trim: C.gold,
    body: { drumPlate: true },
    gear: (h) => {
      pauldrons(h, { color: C.bronzeLight, size: 0.88 });
      h.local('hand', GRIP_R, null, (s) => spear(s, 1, 1.45));
    },
    armR: [-0.12, 0, 0.2],
    hand: [0.1, 0, -0.06],
  },
  // Phùng Thị Chính (lo voi chiến): áo hồng sen viền kem, địu con vải chàm sau lưng, tay phải dựng gươm đồng chếch ngoài vai phải.
  phungThiChinh: {
    cloth: C.nuHong,
    trim: C.cream,
    body: { crossStrap: C.diuCham },
    gear: (h) => {
      drawDiuCon(h);
      h.local('hand', GRIP_R, null, guomDong);
    },
    armR: [-0.35, 0, 0.18],
    hand: [0.3, 0, -0.35],
  },
};

/**
 * Nữ tướng không đánh. Đứng: tay trái dựng cờ cạnh hông, thở nhẹ, cờ bay phấp phới. Đi: vẫn dựng cờ, tay phải vung
 * theo bước. `fight` là phất cờ hô quân: ưỡn người giơ cờ cao quá đầu phất qua lại (theo `time`), tay phải chĩa vũ khí
 * về trước. `win`: giơ cờ và vũ khí lên trời. `dead` thì cứ đứng.
 */
function poseNu(bones: B, a: Act, look: NuLook): void {
  const b = bones as unknown as Human;
  const t = a.time ?? 0;
  beginPose(b, t);
  b.armL.rotation.set(-0.5, 0, -0.26);
  b.handL.rotation.set(0, 0, 0.03);
  b.armR.rotation.set(...look.armR);
  b.hand.rotation.set(...look.hand);
  // Cờ lệch ra ngoài `bias`, mỗi khúc lượn chậm hơn khúc trong một nhịp.
  let speed = 2.6;
  let amp = 0.2;
  let bias = 0.35;
  if (a.win !== undefined) {
    const w = a.win;
    b.chest.rotation.x = -0.1 * w;
    b.head.rotation.x = -0.18 * w;
    b.armL.rotation.set(lerp(-0.5, -2.75, w), 0, lerp(-0.26, -0.42, w));
    b.handL.rotation.set(0, 0, lerp(0.03, 0.18 + 0.22 * Math.sin(t * 4), w));
    b.armR.rotation.set(lerp(look.armR[0], -2.75, w), 0, lerp(look.armR[2], 0.42, w));
    b.hand.rotation.set(lerp(look.hand[0], -0.15, w), 0, lerp(look.hand[2], -0.22, w));
    speed = lerp(2.6, 6, w);
    amp = lerp(0.2, 0.38, w);
    bias = lerp(0.35, 0.2, w);
  } else if (a.act === 'walk') {
    const sw = walkCycle(b, a.phase ?? 0, (a.stride ?? 0.5) * 0.8);
    b.armL.rotation.set(-0.55 - 0.06 * sw, 0, -0.26);
    b.handL.rotation.set(0.05 * sw, 0, 0.03);
    b.armR.rotation.set(look.armR[0] + 0.3 * sw, 0, look.armR[2]);
    b.hand.rotation.set(look.hand[0] + 0.08 * sw, 0, look.hand[2]);
    speed = 4.2;
    amp = 0.28;
    bias = 0.45;
  } else if (a.act === 'fight') {
    const wave = Math.sin(t * 3.4);
    stance(b, 0.22, 0.18);
    b.chest.rotation.set(-0.08, 0.12, 0.04 * wave);
    b.head.rotation.set(-0.15, -0.12, 0);
    b.armL.rotation.set(-2.65, 0, -0.4 - 0.08 * wave);
    b.handL.rotation.set(-0.05, 0, 0.12 + 0.3 * wave);
    b.armR.rotation.set(-1.3, 0, 0.14);
    b.hand.rotation.set(NU_POINT, 0, 0);
    speed = 7;
    amp = 0.4;
    bias = 0.25;
  }
  gripHands(b, ARM * K_NU);
  NU_FLAG.forEach((name, i) => {
    bones[name].rotation.y = (i ? 0 : bias) + amp * (1 + 0.2 * i) * Math.sin(t * speed - i * 1.1);
  });
  const be = bones.nuBe as THREE.Bone | undefined;
  if (be) {
    const bob = a.act === 'walk' ? 0.1 * Math.sin((a.phase ?? 0) * 2) : 0.05 * Math.sin(t * 1.7);
    be.rotation.set(bob, 0.45 + 0.4 * Math.sin(t * 0.8), 0);
  }
}

/**
 * Nữ tướng của Hai Bà (`kind`): đứng, không cưỡi thú, cỡ thân 1,22 (đỉnh đầu 1,17, đỉnh búp lá 1,49; Hai Bà đứng
 * chầu 1,8), mặt trước hướng +z, gốc ở giữa hai bàn chân. Mỗi người một màu áo, lá cờ cùng màu cầm tay trái: chóp cờ
 * cao 2,57 lúc đứng, 2,84 lúc phất cờ (cờ phất ra tới 1,9 bên trái), 3,06 lúc giơ cờ thắng trận. `userData.pose` đặt
 * tư thế (xem `poseNu`). `glow`: hiển linh, có hào quang sau đầu.
 */
export function makeNuTuong(kind: NuTuongId, opts: { glow?: boolean } = {}): THREE.Group {
  const look = NU_LOOK[kind];
  const extra: Defs = {};
  NU_FLAG.forEach((name, i) => (extra[name] = { parent: i ? NU_FLAG[i - 1] : 'handL', at: nuFlagAt(i) }));
  if (kind === 'phungThiChinh') extra.nuBe = { parent: 'chest', at: NU_BABY };
  const r = new RigBuilder({ ...BASE, ...bigHuman('base', [0, 0, 0], K_NU), ...(moveBones(extra, 'base', [0, 0, 0], K_NU) as Defs) });
  drawBig(r, [0, 0, 0], K_NU, (h) => {
    drawBaBody(h, look.cloth, look.trim, { belt: C.bronze, armband: C.bronze, ...look.body });
    drawNuHead(h, look.cloth);
    h.local('handL', GRIP_L, null, (s) => coNuCan(s, look.trim));
    NU_FLAG.forEach((name, i) => r.local(name, nuFlagAt(i), null, (s) => coNuLa(s, i, look.cloth, look.trim)));
    look.gear(h, r);
  });
  const { group, bones } = skinRig(r.build());
  if (opts.glow) addHalo(group, 'la', 1.35, -0.45, look.cloth);
  return finish(group, (a) => poseNu(bones, a, look));
}

// ---------- Hình tướng mặc đồ ----------

/** Thế cầm vũ khí ở hình tướng: dựng đứng bên phải (roi, gậy), gươm trước vai, nỏ ngang thắt lưng, cung tay trái. */
export type TheCamTuong = 'dung' | 'kiem' | 'no' | 'cung';

/** Thế cầm vũ khí của chính tướng (khi chưa mặc vũ khí khác). */
export const CAM_GOC: Record<HeroKind, TheCamTuong> = { giong: 'dung', sonTinh: 'dung', anDuong: 'no', caoLo: 'no', trungTrac: 'kiem', trungNhi: 'cung', baTrieu: 'kiem', trieuQuangPhuc: 'dung', maiThucLoan: 'dung', ngoQuyen: 'dung', lyThuongKiet: 'kiem', thachSanh: 'dung', coTam: 'dung', chuDongTu: 'dung', lieuHanh: 'kiem', lacLongQuan: 'kiem', auCo: 'dung' };

/** Cỡ thân người từng tướng khi đứng (Hai Bà đứng cùng cỡ Lạc tướng như ở sân Điện). */
const K_DUNG: Record<HeroKind, number> = { giong: K_GIONG, sonTinh: K_SON, anDuong: K_ADV, caoLo: K_CAO, trungTrac: K_LAC, trungNhi: K_LAC, baTrieu: K_LAC, trieuQuangPhuc: K_TQP, maiThucLoan: K_MTL, ngoQuyen: K_NQ, lyThuongKiet: K_LTK, thachSanh: K_TS, coTam: K_CT, chuDongTu: K_CDT, lieuHanh: K_LH, lacLongQuan: K_TO, auCo: K_TO };

/** Tư thế đứng chân dung theo thế cầm vũ khí, như các tướng đứng chầu trong sân Điện. */
function poseChanDung(b: Human, cam: TheCamTuong, k: number): void {
  beginPose(b, 0);
  if (cam === 'dung') {
    b.armR.rotation.set(-0.2, 0, 0.2);
    b.hand.rotation.set(0.12, 0, -0.12);
    b.armL.rotation.set(-0.3, 0, -0.26);
  } else if (cam === 'kiem') {
    b.armR.rotation.set(-0.35, 0, 0.18);
    b.hand.rotation.set(0.35, 0, -0.1);
    b.armL.rotation.set(-0.1, 0, -0.18);
  } else if (cam === 'no') {
    // Nỏ cầm ngang hông phải, mũi chĩa chếch ra trước bên phải, hơi chúc xuống: thấy rõ cả nỏ mà không che giáp.
    b.armR.rotation.set(-0.3, 0, 0.1);
    b.armL.rotation.set(-0.25, 0, -0.22);
    b.hand.rotation.set(0.35, 0.85, 0);
  } else {
    b.armL.rotation.set(-0.35, 0, -0.25);
    b.handL.rotation.set(0.35, 0, 0.1);
    b.armR.rotation.set(-0.05, 0, 0.2);
  }
  gripHands(b, ARM * k);
}

/**
 * Tướng đứng bản tĩnh cho hình tướng mặc đồ (hinhTuong.ts): vẽ tướng như ở trận (Gióng tráng sĩ cầm roi sắt, An Dương
 * Vương cầm nỏ thần), bỏ các phần bị món đồ thay (`thay`), vẽ thêm món đồ mặc (`them`, tọa độ thân người, `k` là cỡ
 * thân), rồi đặt tư thế theo thế cầm vũ khí `cam`.
 */
export function bakeTuongDung(kind: HeroKind, thay: ThayDo, cam: TheCamTuong, them: (h: HumanRig, k: number) => void, anh = false): THREE.Group {
  const k = K_DUNG[kind];
  const r = new RigBuilder(kind === 'caoLo' ? caoLoDefs() : { ...BASE, ...bigHuman('base', [0, 0, 0], k) });
  r.ghiAnh = anh;
  const t: ThayDo = { ...thay, hinh: true };
  drawBig(r, [0, 0, 0], k, (h) => {
    if (kind === 'giong') drawGiongRider(h, false, t);
    else if (kind === 'sonTinh') drawSon(h, t);
    else if (kind === 'anDuong') drawAdv(h, true, t);
    else if (kind === 'caoLo') drawCaoLo(h, t);
    else if (kind === 'trungTrac') drawTrungTrac(h, t);
    else if (kind === 'baTrieu') drawBaTrieu(h, t);
    else if (kind === 'trieuQuangPhuc') drawTrieuQuangPhuc(h, t);
    else if (kind === 'maiThucLoan') drawMaiThucLoan(h, t);
    else if (kind === 'ngoQuyen') drawNgoQuyen(h, t);
    else if (kind === 'lyThuongKiet') drawLyThuongKiet(h, t);
    else if (kind === 'thachSanh') drawThachSanh(h, t);
    else if (kind === 'coTam') drawCoTam(h, t);
    else if (kind === 'chuDongTu') drawChuDongTu(h, t);
    else if (kind === 'lieuHanh') drawLieuHanh(h, t);
    else if (kind === 'lacLongQuan') drawLacLongQuan(h, t);
    else if (kind === 'auCo') drawAuCo(h, t, true);
    else drawTrungNhi(h, t);
    them(h, k);
  });
  const shape = r.build();
  const pose = (b: Bones<string>) => poseChanDung(b as unknown as Human, cam, k);
  const out = bakeRig(shape, pose);
  const sang = anh ? bakeAnh(shape as RigShape<string>, pose, kind) : null;
  if (sang) out.add(sang);
  return out;
}

/** Cỡ thân tướng `kind` khi đứng ở hình tướng. */
export const kDung = (kind: HeroKind): number => K_DUNG[kind];
