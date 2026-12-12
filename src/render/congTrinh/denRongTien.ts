// Đền Rồng Tiên 8×8 (Đất Việt 2350: Đài Đại Thủy, tưởng nhớ người mất trong Đại Thủy; kiểu Xanh sinh thái). Nhà tưởng
// niệm trắng bo tròn mái cỏ lùi về sau giữa móng, tường tên sáng trước cửa; trước thềm hai trụ ánh sáng trên bệ; giữa
// sân là ngọn đèn vĩnh cửu; nửa trái là hồ có đèn hoa đăng và sen; nửa phải là ba ngọn núi có tua-bin gió trên đỉnh, mây
// vờn quanh. Lối ra cổng, cột đèn trắng hai bên, ghế đá trắng. Không có tượng người. Sáu ô `t` cho tướng đứng giữ như
// cũ. Bản vẽ ở docs/bo-cuc-cong-trinh.md. Một cấp, dựng một lần như các đền.

import * as THREE from 'three';
import type { TuongTtId } from '../../game/defs';
import { Lot } from '../lot';
import { C } from '../palette';
import { ShapeBuilder, seeded } from '../shapes';
import { ToonModel, toon } from '../toon';
import { type CongTrinh, type LotSpot, rod } from './chung';
import { pin } from './mayMoc';
import { KINH_XANH, LA as LA_XANH, TRANG, TRANG_TOI, tuaBin } from './xanhSinhThai';
import { LAKE_WATER_Y, along, gate, lakeOutline, lotus, offset, slab } from './hoKimQuy';

export const DEN_RONG_TIEN_LOT = new Lot(8, [
  'BB~~.HHHHHH.MMMM',
  'BB~~.HHHHHH.MMMM',
  '~RR~.HHHHHH.MPPM',
  '~RR~.HHHHHH.MPPM',
  '~RR~.NNNNNN.MMMM',
  '~RR~.NNNNNN..MMM',
  '~RR~QQ....AA..MM',
  'SS~~QQ....AA..hh',
  'SS~.t..LL..t.hhh',
  '~~~.t......t.hh.',
  '~~..t..OO..t....',
  '.......OO.......',
  '.F.....,,.....F.',
  'DD...7.,,.7...DD',
  'DD...7.,,.7...DD',
  '.......,,.......',
]);

/** Ô con thuộc mặt hồ: nước, rồng, sen. */
const LAKE_CELLS = '~RS';

/** Cỏ trong khuôn viên đền; đá lát sân hai màu, đá nền đền (sáng, sẫm). */
const LAWN = 0x93a85a;
const PAVE = [0xc2b8a4, 0xb3a895] as const;
const STONE = 0xa39a8c;
const STONE_DARK = 0x7f766a;
const WATER = 0x5aa6bc;
const WATER_DEEP = 0x3f8aa2;
const RIM_Y = 0.1;
/** Mặt sân lát đá. */
const YARD_Y = 0.06;
/** Mặt nền đền: hai bậc đá. */
const FLOOR_Y = 0.42;
const CLOUD = 0xf4f1e6;

/** Sân lát đá trước đền (quanh hai tượng, bọc trứng) và lối đá ra cổng. */
function yard(m: ToonModel): void {
  const p = m.plain;
  p.box(8 - 0.06, 0.04, 8 - 0.06, LAWN, 0, 0.02, 0);
  const N = DEN_RONG_TIEN_LOT.zone('N');
  const Q = DEN_RONG_TIEN_LOT.zone('Q');
  const A = DEN_RONG_TIEN_LOT.zone('A');
  const O = DEN_RONG_TIEN_LOT.zone('O');
  const P = DEN_RONG_TIEN_LOT.zone(',');
  // Sân rộng từ thềm tới hết bọc trứng, ngang từ bệ tượng này sang bệ tượng kia.
  const x0 = Q.x - Q.w / 2;
  const x1 = A.x + A.w / 2;
  const z0 = N.z + N.d / 2;
  const z1 = O.z + O.d / 2 + 0.25;
  const cols = 8;
  const rows = 7;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const w = (x1 - x0) / cols;
      const d = (z1 - z0) / rows;
      p.box(w - 0.04, 0.03, d - 0.04, PAVE[(i + j) % 2], x0 + (i + 0.5) * w, 0.045, z0 + (j + 0.5) * d);
    }
  }
  for (const x of [x0, x1]) p.box(0.06, 0.06, z1 - z0, STONE_DARK, x, 0.03, (z0 + z1) / 2);
  p.box(x1 - x0 + 0.06, 0.06, 0.06, STONE_DARK, (x0 + x1) / 2, 0.03, z1);
  // Lối đá từ sân ra cổng.
  const n = 6;
  const pz0 = z1;
  const pz1 = P.z + P.d / 2;
  for (let i = 0; i < n; i++) {
    const d = (pz1 - pz0) / n;
    p.box(P.w - 0.1, 0.03, d - 0.06, i % 2 ? C.rock : PAVE[1], P.x, 0.045, pz0 + (i + 0.5) * d);
  }
}

/** Lư hương đồng ba chân trên trụ đá trước thềm: nắp chóp có núm, hai quai, nén hương đỏ lửa. */
function censer(m: ToonModel): void {
  const p = m.plain;
  const { x, z } = DEN_RONG_TIEN_LOT.zone('L');
  p.box(0.34, 0.2, 0.34, STONE, x, YARD_Y + 0.1, z);
  p.box(0.4, 0.03, 0.4, STONE_DARK, x, YARD_Y + 0.21, z);
  const y = YARD_Y + 0.225;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    p.cyl(0.016, 0.02, 0.09, C.bronzeDark, x + Math.cos(a) * 0.09, y + 0.045, z + Math.sin(a) * 0.09, undefined, 5);
  }
  m.band.cyl(0.15, 0.11, 0.15, C.bronze, x, y + 0.16, z, undefined, 12);
  p.cyl(0.165, 0.165, 0.03, C.bronzeLight, x, y + 0.24, z, undefined, 12);
  for (const s of [-1, 1]) p.box(0.045, 0.08, 0.03, C.bronzeLight, x + s * 0.17, y + 0.27, z);
  p.cone(0.11, 0.11, C.bronze, x, y + 0.31, z, undefined, 10);
  p.sphere(0.028, C.bronzeLight, x, y + 0.38, z, [1, 1, 1], 6);
  for (const dx of [-0.05, 0, 0.05]) {
    p.cyl(0.008, 0.008, 0.22, C.thepToi, x + dx, y + 0.34, z + 0.09, [0.15, 0, dx * 2], 4);
    m.glow.sphere(0.015, C.ember, x + dx * 1.3, y + 0.45, z + 0.105, [1, 1, 1], 5);
  }
}

/** Mặt hồ nửa trái: kè đá, nước, lòng hồ sâu, gợn sóng; trả về đường bờ. */
function lake(m: ToonModel, flat: ShapeBuilder): void {
  const p = m.plain;
  const shore = lakeOutline(DEN_RONG_TIEN_LOT, LAKE_CELLS);
  slab(p, offset(shore, 0.14), RIM_Y - 0.02, 0.02, C.rock, shore);
  slab(p, shore, LAKE_WATER_Y - 0.03, 0.03, WATER);
  slab(flat, offset(shore, -0.4), 0.004, LAKE_WATER_Y, WATER_DEEP);
  const rand = seeded(1259);
  for (const s of along(offset(shore, 0.1), 0.3)) {
    const big = rand() < 0.3;
    p.sphere(big ? 0.1 : 0.07, rand() < 0.5 ? C.rock : C.rockDark, s.x, RIM_Y, s.y, [1.3, big ? 0.6 : 0.5, 1.1], 6);
  }
}

/**
 * Ba ngọn núi nửa phải, ngọn giữa (ô `P`) cao nhất: vách đá đa diện, sườn rừng xanh, chóp đá; vài cây trên sườn, mây
 * trắng vờn quanh. Trả về đỉnh ngọn cao nhất (cho chim tiên đậu).
 */
function mountains(m: ToonModel): THREE.Vector3 {
  const p = m.plain;
  const P = DEN_RONG_TIEN_LOT.zone('P');
  const M = DEN_RONG_TIEN_LOT.zone('M');
  const peaks = [
    { x: P.x + 0.08, z: P.z - 0.05, r: 0.86, h: 2.6 },
    { x: P.x - 0.55, z: M.z - M.d / 2 + 0.62, r: 0.62, h: 1.85 },
    { x: P.x + 0.35, z: P.z + 1.35, r: 0.66, h: 1.55 },
  ];
  // Chân núi: gò đá rêu.
  p.cyl(1.05, 1.25, 0.16, C.rockDark, P.x, 0.08, P.z + 0.35, undefined, 9);
  for (const pk of peaks) {
    p.cone(pk.r, pk.h, C.rockDark, pk.x, 0.1 + pk.h / 2, pk.z, undefined, 6);
    p.cone(pk.r * 0.86, pk.h * 0.8, C.mountainCloak, pk.x, 0.1 + pk.h * 0.52, pk.z + 0.03, [0, 0.4, 0], 6);
    p.cone(pk.r * 0.4, pk.h * 0.3, C.rock, pk.x, 0.1 + pk.h * 0.86, pk.z, undefined, 6);
  }
  // Cây thông nhỏ trên sườn trước.
  const rand = seeded(4242);
  for (const [dx, dz, y] of [
    [-0.55, 0.62, 0.32],
    [0.1, 0.8, 0.28],
    [0.62, 0.35, 0.5],
    [-0.2, 1.75, 0.25],
    [0.75, 1.85, 0.22],
  ] as const) {
    const tx = P.x + dx;
    const tz = P.z + dz;
    const h = 0.32 + rand() * 0.12;
    p.cyl(0.02, 0.025, 0.12, C.trunk, tx, y + 0.06, tz, undefined, 4);
    p.cone(0.12, h, C.leaf[Math.floor(rand() * 4)], tx, y + 0.1 + h / 2, tz, undefined, 6);
  }
  // Mây trắng vờn quanh sườn.
  for (const [dx, y, dz] of [
    [-0.62, 1.5, 0.4],
    [0.6, 1.9, 0.3],
  ] as const) {
    for (const [ox, oy, r] of [
      [-0.14, 0, 0.11],
      [0, 0.05, 0.14],
      [0.15, 0, 0.1],
    ] as const) {
      p.sphere(r, CLOUD, P.x + dx + ox, y + oy, P.z + dz, [1.2, 0.8, 0.9], 8);
    }
  }
  return new THREE.Vector3(peaks[0].x, 0.1 + peaks[0].h, peaks[0].z);
}

/** Chân núi phía trước: khóm hoa dại hồng, trắng, vàng trên bụi lá thấp, đá núi lăn xuống. */
function footHills(p: ShapeBuilder): void {
  const H = DEN_RONG_TIEN_LOT.zone('h');
  const rand = seeded(2718);
  const blossom = [0xf0a0b8, 0xf8f0e8, C.ripe, 0xe86a7a] as const;
  for (let i = 0; i < 11; i++) {
    const x = H.x + (rand() - 0.5) * H.w;
    const z = H.z + (rand() - 0.5) * H.d;
    if (i % 4 === 3) {
      p.sphere(0.1 + rand() * 0.06, rand() < 0.5 ? C.rock : C.rockDark, x, 0.06, z, [1.3, 0.7, 1.1], 6);
      continue;
    }
    p.sphere(0.14, C.leaf[i % 4], x, 0.1, z, [1.2, 0.7, 1.1], 7);
    for (let k = 0; k < 4; k++) p.sphere(0.035, blossom[(i + k) % 4], x + (rand() - 0.5) * 0.22, 0.18 + rand() * 0.04, z + (rand() - 0.5) * 0.2, [1, 0.8, 1], 5);
  }
}

/** Bụi tre góc sau bên trái: thân tre chụm hơi xòe, ngọn rủ lá. */
function bamboo(p: ShapeBuilder): void {
  const B = DEN_RONG_TIEN_LOT.zone('B');
  const rand = seeded(313);
  for (let i = 0; i < 8; i++) {
    const a = rand() * Math.PI * 2;
    const r = rand() * 0.32;
    const x = B.x + Math.cos(a) * r;
    const z = B.z + Math.sin(a) * r * 0.8;
    const h = 1.1 + rand() * 0.6;
    const top: [number, number, number] = [x + (x - B.x) * 0.5 - 0.05, h, z + (z - B.z) * 0.3];
    rod(p, [x, 0, z], top, 0.028, i % 3 ? C.bamboo : 0x9fb85a, 5);
    for (let k = 0; k < 3; k++) p.sphere(0.13 + rand() * 0.05, C.leaf[(i + k) % 4], top[0] + (rand() - 0.5) * 0.25, h - 0.1 - k * 0.22, top[2] + (rand() - 0.5) * 0.2, [1.4, 0.5, 1.1], 6);
  }
}

/**
 * Nhà tưởng niệm (Đất Việt 2350; thay đền chính): khối dài trắng bo tròn hai đầu trên nền hai bậc, mái cỏ, dải kính
 * sáng, tường tên khắc vạch sáng mặt trước, tấm pin trên mái, ngọn đèn trên chóp.
 */
function nhaTuongNiem(m: ToonModel): void {
  const p = m.plain;
  const H = DEN_RONG_TIEN_LOT.zone('H');
  const N = DEN_RONG_TIEN_LOT.zone('N');
  const x = H.x;
  const z = H.z + 0.08;
  const baseD = H.d + N.d;
  const baseZ = (H.z - H.d / 2 + N.z + N.d / 2) / 2;
  p.box(H.w + 0.1, 0.22, baseD - 0.1, TRANG_TOI, x, 0.11, baseZ);
  p.box(H.w - 0.16, 0.2, H.d + 0.1, TRANG, x, 0.32, z);
  const stepZ = z + H.d / 2 + 0.12;
  for (let i = 0; i < 3; i++) p.box(1.0 - i * 0.08, 0.11, 0.2, i % 2 ? TRANG_TOI : TRANG, x, 0.3 - i * 0.1, stepZ + i * 0.18);
  const w = 2.4;
  const d = 1.3;
  const h = 1.05;
  p.box(w - d, h, d, TRANG, x, FLOOR_Y + h / 2, z);
  for (const sg of [-1, 1]) p.cyl(d / 2, d / 2, h, TRANG, x + (sg * (w - d)) / 2, FLOOR_Y + h / 2, z, undefined, 18);
  p.box(w - d, 0.12, d + 0.06, LA_XANH, x, FLOOR_Y + h + 0.06, z);
  for (const sg of [-1, 1]) p.cyl(d / 2 + 0.03, d / 2 + 0.03, 0.12, LA_XANH, x + (sg * (w - d)) / 2, FLOOR_Y + h + 0.06, z, undefined, 18);
  // Tường tên: tấm trắng ngà trước cửa, các vạch sáng như hàng tên khắc.
  m.glow.box(w - d - 0.1, h * 0.3, 0.02, KINH_XANH, x, FLOOR_Y + h * 0.78, z + d / 2 + 0.01);
  p.box(w * 0.7, h * 0.48, 0.04, TRANG_TOI, x, FLOOR_Y + h * 0.3, z + d / 2 + 0.03);
  for (let i = 0; i < 4; i++) m.glow.box(w * 0.55, 0.02, 0.02, 0x9fd8ff, x, FLOOR_Y + 0.12 + i * 0.09, z + d / 2 + 0.055);
  pin(m, x - 0.4, FLOOR_Y + h + 0.14, z - 0.2, 0.8, 0.5, 0.35, 0, false);
  // Chóp đèn: trụ kính nhỏ trên mái, ngọn sáng.
  p.cyl(0.12, 0.16, 0.3, TRANG, x + 0.45, FLOOR_Y + h + 0.27, z, undefined, 12);
  m.glow.sphere(0.12, 0xfff2c0, x + 0.45, FLOOR_Y + h + 0.5, z, [1, 1, 1], 10);
}

/** Trụ ánh sáng trắng trên bệ ô `ch` (thay tượng): thân thon, đỉnh sáng, vòng sáng chân. */
function truSang(m: ToonModel, ch: string, mau: number): void {
  const p = m.plain;
  const Z = DEN_RONG_TIEN_LOT.zone(ch);
  p.box(0.62, 0.16, 0.62, TRANG_TOI, Z.x, 0.08, Z.z);
  p.cyl(0.14, 0.22, 1.4, TRANG, Z.x, 0.86, Z.z, undefined, 4);
  m.glow.cyl(0.04, 0.04, 1.2, mau, Z.x, 0.86, Z.z + 0.15, undefined, 6);
  m.glow.sphere(0.12, mau, Z.x, 1.65, Z.z, [1, 1, 1], 10);
  m.glow.add(new THREE.RingGeometry(0.32, 0.36, 24), mau, Z.x, 0.17, Z.z, [-Math.PI / 2, 0, 0]);
}

/** Ngọn đèn vĩnh cửu giữa sân (thay bọc trăm trứng): bát trắng trên bệ tròn, cầu sáng ấm. */
function denVinhCuu(m: ToonModel): void {
  const p = m.plain;
  const O = DEN_RONG_TIEN_LOT.zone('O');
  p.cyl(0.42, 0.48, 0.12, TRANG_TOI, O.x, 0.06, O.z, undefined, 18);
  p.cyl(0.26, 0.3, 0.32, TRANG, O.x, 0.28, O.z, undefined, 14);
  p.cyl(0.34, 0.2, 0.14, TRANG, O.x, 0.5, O.z, undefined, 16);
  m.glow.sphere(0.18, 0xffd27a, O.x, 0.66, O.z, [1, 1.2, 1], 12);
}

/** Đèn hoa đăng thả trên mặt hồ (thay rồng): đế trắng, đốm sáng ấm. */
function hoaDang(m: ToonModel): void {
  const R = DEN_RONG_TIEN_LOT.zone('R');
  const rand = seeded(919);
  for (let i = 0; i < 9; i++) {
    const x = R.x + (rand() - 0.5) * (R.w + 0.5);
    const z = R.z + (rand() - 0.5) * (R.d + 0.6);
    m.plain.cyl(0.07, 0.05, 0.04, TRANG, x, LAKE_WATER_Y + 0.02, z, undefined, 6);
    m.glow.sphere(0.045, i % 3 ? 0xffd27a : 0xff9ad8, x, LAKE_WATER_Y + 0.07, z, [1, 1.2, 1], 6);
  }
}

export function makeDenRongTien(): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const flat = new ShapeBuilder();
  yard(m);
  lake(m, flat);
  hoaDang(m);
  lotus(p, DEN_RONG_TIEN_LOT);
  nhaTuongNiem(m);
  truSang(m, 'Q', 0x9fd8ff);
  truSang(m, 'A', 0xffd27a);
  denVinhCuu(m);
  censer(m);
  // Núi phía phải giữ cây, mây; tua-bin gió trên đỉnh cao nhất (thay chim tiên).
  const top = mountains(m);
  tuaBin(m, top.x, top.z, 0.5, top.y - 0.05);
  footHills(p);
  bamboo(p);
  gate(m, DEN_RONG_TIEN_LOT);
  for (const D of DEN_RONG_TIEN_LOT.groups('D')) {
    // Ghế đá trắng cho người viếng.
    p.box(0.66, 0.06, 0.2, TRANG, D.x, 0.22, D.z);
    for (const dx of [-0.24, 0.24]) p.box(0.06, 0.2, 0.16, TRANG_TOI, D.x + dx, 0.1, D.z);
  }
  // Cột đèn trắng thay cờ.
  for (const F of DEN_RONG_TIEN_LOT.groups('F')) {
    p.cyl(0.03, 0.04, 1.3, TRANG, F.x - 0.1, 0.65, F.z, undefined, 6);
    m.glow.sphere(0.07, 0x9fd8ff, F.x - 0.1, 1.36, F.z, [1, 1, 1], 8);
  }
  const g = m.group();
  g.add(flat.mesh(toon));
  return g;
}

/** Thầy cúng (Lạc hầu) đứng khấn bên trái lư hương, quay vào đền; một người dâng lễ bên bọc trứng. */
export function denRongTienSpots(): LotSpot[] {
  const L = DEN_RONG_TIEN_LOT.zone('L');
  const O = DEN_RONG_TIEN_LOT.zone('O');
  return [
    { job: 'lacHau', x: L.x - 0.42, y: YARD_Y, z: L.z + 0.18, ry: Math.PI - 0.4 },
    { job: 'phuNu', x: O.x + 0.72, y: YARD_Y, z: O.z + 0.1, ry: -Math.PI / 2 - 0.2 },
  ];
}

/** Cỡ tướng đứng ở sân đền (World phóng mô hình tướng): nhỏ hơn tướng ở sân Điện, thấp hơn tượng trên bệ. */
export const DEN_TUONG_CO = 0.6;

const DEN_SLOT: Record<TuongTtId, number> = { lacLongQuan: 0, auCo: 1, chuDongTu: 2, lieuHanh: 3, thachSanh: 4, coTam: 5 };

/**
 * Chỗ sáu tướng truyền thuyết đứng ở sân đền (ô `t`, hai hàng ba người hai bên lối giữa, từ bệ tượng tới bọc trứng):
 * bên hồ Lạc Long Quân sát tượng mình, rồi Chử Đồng Tử, Thạch Sanh; bên núi Âu Cơ sát tượng mình, rồi Liễu Hạnh, Cô
 * Tấm. Quay vào lối giữa, chếch ra phía cổng.
 */
export function denSlot(t: TuongTtId): { x: number; y: number; z: number; ry: number } {
  const c = DEN_RONG_TIEN_LOT.cells('t')[DEN_SLOT[t]];
  return { x: c.x, y: YARD_Y, z: c.z, ry: c.x < 0 ? 0.75 : -0.75 };
}

export const DEN_RONG_TIEN: CongTrinh = { tiles: 8, make: makeDenRongTien, spots: denRongTienSpots, view: { half: 5.4, lookY: 0.8, px: 64 } };
