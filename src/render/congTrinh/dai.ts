// Đài tưởng niệm 4×4 (Đất Việt 2350; thay bốn đền đầu và Đền Hát Môn, docs/de-xuat/vien-tuong.md: Đài Bé Sắt, Đài Vũ
// Sơn, Đài Kim Quang, Đài Kỹ sư Lãm, Đài Song sinh). Mỗi đài một phong cách riêng theo người được thờ (chủ dự án chọn):
// - Bé Sắt: lò rèn thép kiểu Pháo đài công nghiệp: sân bê tông lục giác, cổng khung thép có lò sáng cam, hai ống khói.
// - Vũ Sơn: núi đê bậc thang: ba bậc đá phủ cỏ, núi đá sau lưng có thác đổ xuống hồ trước, đê kè đá hai bên.
// - Kim Quang: thành xoắn vàng: vòng thành trắng viền vàng xoắn ốc có lỗ châu mai, cổng trước, vòm sườn sáng vàng.
// - Kỹ sư Lãm: bến cảng: nửa sau là nước, cầu tàu ván thép, cần cẩu, hải đăng, cọc neo, mũi tàu.
// - Song sinh: Phố neon: sân tối, hai tháp mảnh dải neon hồng tím nối vòm sáng, bồn hoa; tượng Hai Bà trước hai tháp.
// Đài nào cũng có tượng tướng trên bệ (Gióng cưỡi ngựa sắt, Sơn Tinh, An Dương Vương cầm nỏ thần, Cao Lỗ, Hai Bà đứng),
// dựng từ chính dáng tướng (`heroes.ts`) nên tướng đổi dáng thì tượng đổi theo.
// Gốc tọa độ là tâm móng, mặt trước +z, đơn vị là ô đất.

import * as THREE from 'three';
import { bakeAnDuongTuong, bakeCaoLoTuong, bakeGiongTuong, bakeHaiBaTuong, bakeSonTinh } from '../heroes';
import { C } from '../palette';
import { seeded } from '../shapes';
import { ToonModel } from '../toon';
import type { CongTrinh, LotSpot } from './chung';
import { denBao, gianThep, ongKhoi, VANG } from './mayMoc';
import { CAM, denPha, hom, phuy, vachCanhBao } from './phaoDai';
import { KINH_XANH, LA, LA_TOI, TRANG, TRANG_TOI, cayTron } from './xanhSinhThai';

export type KieuDai = 'beSat' | 'vuSon' | 'kimQuang' | 'kySu' | 'songSinh';

/** Tâm tượng (lùi về sau cho sân trước rộng). */
const TZ = -0.3;

const HONG = 0xff5ad0;
const TIM = 0xa76bff;
const VANG_KIM = 0xe8b830;
const NUOC = 0x4a9ec0;
const NUOC_SAU = 0x357f9e;

type Ve = (m: ToonModel) => number;

/** Lò rèn thép: trả độ cao mặt bệ tượng. */
function beSat(m: ToonModel): number {
  const p = m.plain;
  const g = m.glow;
  // Sân bê tông lục giác, viền sọc cảnh báo trước.
  p.cyl(1.9, 1.95, 0.1, C.beTongToi, 0, 0.05, 0, [0, Math.PI / 6, 0], 6);
  p.cyl(1.78, 1.78, 0.04, C.beTong, 0, 0.12, 0, [0, Math.PI / 6, 0], 6);
  vachCanhBao(m, 0, 0.16, 1.5, 1.2, 0, 0.05);
  // Cổng khung thép chữ I sau lưng tượng, lò sáng cam giữa khung.
  for (const s of [-1, 1]) {
    p.box(0.18, 1.9, 0.18, C.thepPhao, s * 0.95, 1.07, -1.2);
    p.box(0.26, 0.06, 0.26, C.thepToi, s * 0.95, 0.17, -1.2);
  }
  p.box(2.2, 0.22, 0.22, C.thepPhao, 0, 2.05, -1.2);
  vachCanhBao(m, 0, 2.05, -1.08, 2.1, 0, 0.1);
  p.box(1.5, 1.2, 0.3, C.sonDen, 0, 0.74, -1.32);
  g.box(1.2, 0.9, 0.04, CAM, 0, 0.7, -1.16);
  g.box(1.0, 0.08, 0.05, 0xffd060, 0, 0.32, -1.14);
  for (const s of [-1, 1]) ongKhoi(m, s * 1.45, 0.12, -1.35, 0.13, 1.7);
  // Đe, thùng phuy, hòm thép quanh sân; đèn pha hai góc trước.
  p.box(0.36, 0.18, 0.2, C.thepToi, 1.2, 0.23, 0.35);
  p.box(0.48, 0.1, 0.24, C.thepPhao, 1.2, 0.37, 0.35);
  phuy(p, -1.25, 0.45, CAM, 0.14);
  phuy(p, -1.4, 0.2, C.thepPhao, 0.14);
  hom(p, 1.35, -0.3, 0.3, 0.14);
  for (const s of [-1, 1]) denPha(m, s * 1.35, 1.2, 0.8, s * -0.5, 0.14);
  // Bệ thép vuông, đường hàn sáng cam.
  p.box(0.9, 0.36, 0.9, C.thepPhao, 0, 0.32, TZ);
  p.box(0.98, 0.06, 0.98, C.thepToi, 0, 0.53, TZ);
  for (const s of [-1, 1]) g.box(0.92, 0.025, 0.02, CAM, 0, 0.3, TZ + s * 0.455);
  return 0.56;
}

/** Núi đê bậc thang. */
function vuSon(m: ToonModel): number {
  const p = m.plain;
  const g = m.glow;
  const DA = 0x8e8a7c;
  const DA_TOI = 0x6f6c60;
  // Ba bậc đá phủ cỏ, bậc trên cùng là nền tượng.
  for (const [r, y, h] of [[1.88, 0.06, 0.12], [1.35, 0.2, 0.16], [0.82, 0.36, 0.16]] as const) {
    p.cyl(r, r + 0.04, h, DA, 0, y, -0.15, undefined, 9);
    p.cyl(r - 0.06, r - 0.06, 0.04, LA, 0, y + h / 2 + 0.01, -0.15, undefined, 9);
  }
  // Núi đá sau lưng, thác đổ xuống hồ trước.
  const rand = seeded(73);
  for (const [x, z, r, h] of [[0, -1.45, 0.7, 2.0], [-0.95, -1.35, 0.55, 1.45], [0.95, -1.4, 0.5, 1.3], [-1.5, -0.9, 0.35, 0.8], [1.5, -0.95, 0.32, 0.7]] as const) {
    p.cone(r, h, rand() < 0.5 ? DA : DA_TOI, x, h / 2, z, [0, rand() * 3, 0], 6);
    p.cone(r * 0.4, h * 0.28, LA_TOI, x, h * 0.88, z, undefined, 6);
  }
  m.band.box(0.22, 1.45, 0.06, KINH_XANH, 0.38, 0.78, -0.98, [0.25, -0.35, 0]);
  g.box(0.08, 1.4, 0.02, 0xd8fff4, 0.38, 0.78, -0.95, [0.25, -0.35, 0]);
  // Hồ nhỏ phía trước bên phải, đê kè đá hai bên lối vào.
  p.cyl(0.55, 0.55, 0.03, NUOC, 1.05, 0.14, 0.95, undefined, 16);
  p.add(new THREE.TorusGeometry(0.56, 0.05, 4, 16), DA_TOI, 1.05, 0.14, 0.95, [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) p.box(0.14, 0.18, 0.9, DA_TOI, s * 0.42, 0.2, 1.4);
  cayTron(m, -1.2, 0.9, 0.26, 0.42, LA);
  cayTron(m, -1.45, 0.35, 0.2, 0.32, LA_TOI);
  g.add(new THREE.TorusGeometry(0.72, 0.025, 4, 28), KINH_XANH, 0, 0.46, -0.15, [Math.PI / 2, 0, 0]);
  // Bệ mỏm đá.
  p.cyl(0.38, 0.5, 0.22, DA, 0, 0.55, TZ, undefined, 7);
  return 0.66;
}

/** Thành xoắn vàng. */
function kimQuang(m: ToonModel): number {
  const p = m.plain;
  const g = m.glow;
  p.cyl(1.9, 1.94, 0.1, TRANG_TOI, 0, 0.05, 0, undefined, 32);
  p.cyl(1.82, 1.82, 0.04, 0xf4ecd6, 0, 0.12, 0, undefined, 32);
  // Ba vòng thành trắng viền vàng, thấp dần vào trong, mỗi vòng hở cổng lệch dần (xoắn ốc), lỗ châu mai trên đỉnh.
  for (const [r, h, mo] of [[1.72, 0.32, 0], [1.24, 0.24, 0.9], [0.8, 0.16, 1.8]] as const) {
    const cung = Math.PI * 1.7;
    const bat = 0.15 * Math.PI + mo;
    const y = 0.14 + h / 2;
    p.add(new THREE.CylinderGeometry(r, r, h, 40, 1, true, bat, cung), TRANG, 0, y, TZ * 0.5);
    p.add(new THREE.CylinderGeometry(r - 0.08, r - 0.08, h, 40, 1, true, bat, cung), TRANG_TOI, 0, y, TZ * 0.5);
    p.add(new THREE.CylinderGeometry(r + 0.01, r + 0.01, 0.05, 40, 1, true, bat, cung), VANG_KIM, 0, 0.14 + h - 0.02, TZ * 0.5);
    const n = Math.round(r * 8);
    for (let k = 0; k <= n; k++) {
      const a = bat + (cung * k) / n;
      p.box(0.09, 0.08, 0.09, TRANG, Math.sin(a) * (r - 0.04), 0.14 + h + 0.04, TZ * 0.5 + Math.cos(a) * (r - 0.04), [0, a, 0]);
    }
  }
  // Tia sáng vàng sau lưng tượng, hai cột cổng trắng chóp vàng trước cổng ngoài.
  p.cyl(0.08, 0.1, 1.6, TRANG, 0, 0.94, TZ - 0.75, undefined, 8);
  g.cyl(0.035, 0.035, 1.5, VANG, 0, 1.0, TZ - 0.66, undefined, 8);
  g.sphere(0.12, VANG, 0, 1.82, TZ - 0.75, [1, 1, 1], 10);
  for (const s of [-1, 1]) {
    p.cyl(0.09, 0.1, 0.7, TRANG, s * 0.32, 0.47, 1.62, undefined, 8);
    p.cone(0.11, 0.18, VANG_KIM, s * 0.32, 0.91, 1.62, undefined, 8);
  }
  // Bệ tròn trắng vàng cao giữa thành.
  p.cyl(0.42, 0.5, 0.42, TRANG, 0, 0.35, TZ, undefined, 16);
  p.cyl(0.5, 0.5, 0.06, VANG_KIM, 0, 0.59, TZ, undefined, 16);
  return 0.62;
}

/** Bến cảng kỹ sư. */
function kySu(m: ToonModel): number {
  const p = m.plain;
  const g = m.glow;
  // Nửa sau là nước, nửa trước bờ bê tông, cầu tàu ván ra giữa nước.
  p.box(3.8, 0.06, 1.9, NUOC_SAU, 0, 0.03, -0.92);
  p.box(3.7, 0.02, 1.8, NUOC, 0, 0.07, -0.92);
  p.box(3.8, 0.2, 1.9, C.beTong, 0, 0.1, 0.95);
  p.box(3.8, 0.05, 0.12, VANG, 0, 0.22, 0.04);
  for (let k = 0; k < 7; k++) p.box(1.1, 0.05, 0.22, k % 2 ? 0x8a6a48 : 0x7a5c3c, 0, 0.24, -0.1 - k * 0.24);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) p.cyl(0.04, 0.04, 0.3, C.thepToi, s * 0.5, 0.12, -0.2 - k * 0.5, undefined, 6);
  // Cọc neo, dây.
  for (const x of [-1.5, -0.9, 0.9, 1.5]) {
    p.cyl(0.07, 0.08, 0.14, C.thepToi, x, 0.27, 0.15, undefined, 8);
    p.cyl(0.1, 0.1, 0.03, C.thepToi, x, 0.35, 0.15, undefined, 8);
  }
  // Cần cẩu giàn thép bên trái, tay cẩu vươn ra nước.
  gianThep(m, -1.35, -1.25, 0.36, 1.7, 4);
  p.box(0.5, 0.2, 0.5, VANG, -1.35, 1.8, -1.25);
  p.box(1.5, 0.08, 0.1, VANG, -0.8, 1.95, -1.25, [0, 0, 0.12]);
  p.cyl(0.008, 0.008, 1.1, C.thepToi, -0.15, 1.45, -1.25, undefined, 4);
  p.box(0.12, 0.12, 0.12, C.thepToi, -0.15, 0.9, -1.25);
  // Hải đăng trắng sọc đỏ bên phải.
  for (let k = 0; k < 5; k++) p.cyl(0.24 - k * 0.025, 0.26 - k * 0.025, 0.4, k % 2 ? 0xd04040 : TRANG, 1.4, 0.3 + k * 0.4, -1.3, undefined, 12);
  p.cyl(0.2, 0.2, 0.06, C.thepToi, 1.4, 2.32, -1.3, undefined, 12);
  m.band.cyl(0.14, 0.14, 0.22, KINH_XANH, 1.4, 2.46, -1.3, undefined, 12);
  g.sphere(0.09, 0xfff2a0, 1.4, 2.46, -1.3, [1, 1, 1], 8);
  p.cone(0.18, 0.2, 0xd04040, 1.4, 2.67, -1.3, undefined, 12);
  // Mũi tàu trắng nhô lên mặt nước bên trái cầu, hòm hàng trên bờ.
  const hull = new THREE.ConeGeometry(0.25, 0.9, 4);
  hull.rotateX(-Math.PI / 2);
  p.add(hull, TRANG, 0.95, 0.2, -0.45, [-0.15, Math.PI / 4, 0], [1, 0.55, 1]);
  hom(p, 1.3, 1.25, 0.2, 0.2);
  hom(p, -1.4, 1.2, -0.3, 0.2);
  denBao(m, 0.55, 0.42, -1.55, KINH_XANH, 0.05);
  denBao(m, -0.55, 0.42, -1.55, KINH_XANH, 0.05);
  // Bệ trên đầu cầu tàu.
  p.box(0.7, 0.24, 0.7, TRANG_TOI, 0, 0.32, TZ);
  p.box(0.76, 0.05, 0.76, TRANG, 0, 0.46, TZ);
  g.box(0.72, 0.02, 0.02, 0x6fd6ff, 0, 0.3, TZ + 0.36);
  return 0.48;
}

/** Tháp neon đôi. */
function songSinh(m: ToonModel): number {
  const p = m.plain;
  const g = m.glow;
  const TOI = 0x2c2a3a;
  p.box(3.8, 0.1, 3.8, 0x3a3848, 0, 0.05, 0);
  p.box(3.6, 0.03, 3.6, TOI, 0, 0.115, 0);
  g.add(new THREE.RingGeometry(1.0, 1.06, 40), HONG, 0, 0.135, TZ, [-Math.PI / 2, 0, 0]);
  g.add(new THREE.RingGeometry(1.3, 1.34, 40), TIM, 0, 0.135, TZ, [-Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) g.box(0.03, 0.01, 1.6, s < 0 ? HONG : TIM, s * 0.32, 0.135, 1.05);
  // Hai tháp mảnh, dải neon dọc, nối vòm sáng.
  for (const s of [-1, 1]) {
    const x = s * 0.95;
    p.box(0.42, 2.6, 0.42, 0x3c3a50, x, 1.42, TZ - 0.2);
    p.box(0.5, 0.12, 0.5, 0x23222e, x, 2.76, TZ - 0.2);
    for (const f of [-1, 1]) g.box(0.03, 2.4, 0.03, s < 0 ? HONG : TIM, x + f * 0.21, 1.42, TZ + 0.01);
    for (let k = 0; k < 5; k++) m.band.box(0.3, 0.12, 0.02, 0x7fe9ff, x, 0.5 + k * 0.45, TZ + 0.02);
    g.sphere(0.12, s < 0 ? HONG : TIM, x, 2.95, TZ - 0.2, [1, 1, 1], 10);
  }
  p.add(new THREE.TorusGeometry(0.95, 0.05, 6, 24, Math.PI), 0x3c3a50, 0, 2.2, TZ - 0.2);
  g.add(new THREE.TorusGeometry(0.95, 0.02, 4, 24, Math.PI), HONG, 0, 2.2, TZ - 0.13);
  // Hai bệ tối viền neon trước hai tháp, mỗi bệ một bà.
  for (const sx of [-1, 1]) {
    p.cyl(0.3, 0.34, 0.3, 0x23222e, sx * 0.5, 0.26, TZ + 0.15, undefined, 16);
    g.cyl(0.31, 0.31, 0.025, sx < 0 ? HONG : TIM, sx * 0.5, 0.3, TZ + 0.15, undefined, 16);
  }
  // Bồn hoa bốn góc.
  for (const [x, z] of [[-1.5, 1.4], [1.5, 1.4], [-1.55, -1.5], [1.55, -1.5]] as const) {
    p.box(0.5, 0.2, 0.5, 0x23222e, x, 0.2, z);
    p.sphere(0.24, LA, x, 0.38, z, [1, 0.7, 1], 8);
    for (const k of [-1, 1]) p.sphere(0.05, k < 0 ? HONG : 0xffe07a, x + k * 0.1, 0.5, z + 0.06, [1, 1, 1], 6);
  }
  return 0.41;
}

const VE: Record<KieuDai, Ve> = { beSat, vuSon, kimQuang, kySu, songSinh };

/** Tượng tướng của đài (bản tĩnh từ dáng tướng): hàm dựng, cỡ, chỗ x, lệch z so với tâm tượng. */
const TUONG: Record<KieuDai, [() => THREE.Group, number, number, number][]> = {
  beSat: [[bakeGiongTuong, 0.72, 0, 0]],
  vuSon: [[bakeSonTinh, 0.92, 0, 0]],
  kimQuang: [[bakeAnDuongTuong, 0.9, 0, 0]],
  kySu: [[bakeCaoLoTuong, 0.92, 0, 0]],
  songSinh: [
    [() => bakeHaiBaTuong('trungTrac'), 0.95, -0.5, 0.15],
    [() => bakeHaiBaTuong('trungNhi'), 0.95, 0.5, 0.15],
  ],
};

export function makeDai(kieu: KieuDai): THREE.Group {
  const m = new ToonModel();
  const beY = VE[kieu](m);
  const g = m.group();
  for (const [dung, co, x, dz] of TUONG[kieu]) {
    const t = dung();
    t.scale.setScalar(co);
    t.position.set(x, beY, TZ + dz);
    g.add(t);
  }
  return g;
}

const daiCua = (kieu: KieuDai, spots: () => LotSpot[] = () => []): CongTrinh => ({ tiles: 4, make: () => makeDai(kieu), spots, view: { half: 3.4, lookY: 0.9, px: 60 } });

export const DAI_BE_SAT = daiCua('beSat');
export const DAI_VU_SON = daiCua('vuSon');
export const DAI_KIM_QUANG = daiCua('kimQuang');
export const DAI_KY_SU = daiCua('kySu');
export { daiCua };
