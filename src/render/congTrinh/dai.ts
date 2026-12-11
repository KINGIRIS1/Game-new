// Đài tưởng niệm 4×4 kiểu Xanh sinh thái (Đất Việt 2350; thay bốn đền đầu và Đền Hát Môn, docs/de-xuat/vien-tuong.md:
// Đài Bé Sắt, Đài Vũ Sơn, Đài Kim Quang, Đài Kỹ sư Lãm, Đài Song sinh). Không có tượng người: mỗi đài một tượng đài
// trừu tượng giữa quảng trường tròn trắng có hồ phản chiếu, hàng cột vòng cung mái kính phía sau, cây tròn bốn góc.
// Gốc tọa độ là tâm móng, mặt trước +z, đơn vị là ô đất.

import * as THREE from 'three';
import { ToonModel } from '../toon';
import type { CongTrinh, LotSpot } from './chung';
import { KINH_XANH, LA, LA_TOI, TRANG, TRANG_TOI, cayTron } from './xanhSinhThai';

export type KieuDai = 'beSat' | 'vuSon' | 'kimQuang' | 'kySu' | 'songSinh';

/** Màu ánh sáng riêng mỗi đài (gần màu đền cũ trên bản đồ mẫu `ui/mau.ts`). */
const MAU: Record<KieuDai, number> = {
  beSat: 0xff8a3a,
  vuSon: 0x5fe0b0,
  kimQuang: 0xffd84a,
  kySu: 0x6fd6ff,
  songSinh: 0xe28cff,
};

/** Tâm tượng đài (lùi về sau cho sân trước rộng). */
const TZ = -0.35;

/** Quảng trường tròn trắng, vòng hồ phản chiếu, lối vào trước, vòng sáng chân tượng. */
function quangTruong(m: ToonModel, mau: number): void {
  const p = m.plain;
  p.cyl(1.82, 1.86, 0.08, TRANG_TOI, 0, 0.04, 0, undefined, 32);
  p.cyl(1.72, 1.72, 0.04, TRANG, 0, 0.1, 0, undefined, 32);
  p.add(new THREE.RingGeometry(1.05, 1.32, 32), KINH_XANH, 0, 0.125, TZ * 0.4, [-Math.PI / 2, 0, 0]);
  p.box(0.6, 0.03, 0.9, TRANG_TOI, 0, 0.12, 1.4);
  m.glow.add(new THREE.RingGeometry(0.66, 0.72, 32), mau, 0, 0.13, TZ, [-Math.PI / 2, 0, 0]);
  p.cyl(0.62, 0.66, 0.14, TRANG, 0, 0.19, TZ, undefined, 24);
}

/** Hàng cột vòng cung phía sau, mái kính mảnh trên đỉnh cột. */
function hangCot(m: ToonModel): void {
  const p = m.plain;
  const r = 1.5;
  const n = 7;
  for (let i = 0; i < n; i++) {
    const a = Math.PI + (Math.PI * (i - (n - 1) / 2)) / (n + 1);
    const x = Math.sin(a) * r;
    const z = Math.cos(a) * r + TZ * 0.4;
    p.cyl(0.05, 0.06, 1.1, TRANG, x, 0.65, z, undefined, 8);
  }
  p.add(new THREE.TorusGeometry(r, 0.06, 4, 24, (Math.PI * (n - 1)) / (n + 1) + 0.25), TRANG, 0, 1.22, TZ * 0.4, [Math.PI / 2, 0, -Math.PI / 2 - ((Math.PI * (n - 1)) / (n + 1) + 0.25) / 2]);
  p.add(new THREE.TorusGeometry(r, 0.12, 2, 24, (Math.PI * (n - 1)) / (n + 1) + 0.25), KINH_XANH, 0, 1.26, TZ * 0.4, [Math.PI / 2, 0, -Math.PI / 2 - ((Math.PI * (n - 1)) / (n + 1) + 0.25) / 2], [1, 1, 0.3]);
}

/** Tượng đài theo kiểu, đứng trên bệ ở (0, 0.26, TZ). */
function tuongDai(m: ToonModel, kieu: KieuDai, mau: number): void {
  const p = m.plain;
  const g = m.glow;
  const y0 = 0.26;
  switch (kieu) {
    case 'beSat': {
      // Trụ trắng cao, ba bánh răng thép chồng, lõi sáng cam.
      p.cyl(0.14, 0.2, 1.7, TRANG, 0, y0 + 0.85, TZ, undefined, 12);
      for (const [y, r] of [[0.55, 0.42], [1.05, 0.34], [1.5, 0.26]] as const) {
        p.add(new THREE.TorusGeometry(r, 0.06, 6, 20), 0x8b98a2, 0, y0 + y, TZ, [Math.PI / 2, 0, 0]);
        for (let k = 0; k < 10; k++) {
          const a = (k * Math.PI * 2) / 10;
          p.box(0.08, 0.08, 0.08, 0x8b98a2, Math.sin(a) * (r + 0.07), y0 + y, TZ + Math.cos(a) * (r + 0.07), [0, a, 0]);
        }
      }
      g.cyl(0.08, 0.08, 1.75, mau, 0, y0 + 0.9, TZ + 0.12, undefined, 8);
      g.sphere(0.12, mau, 0, y0 + 1.82, TZ, [1, 1, 1], 10);
      break;
    }
    case 'vuSon': {
      // Ba đỉnh núi trắng phủ xanh, sóng sáng vòng chân (người giữ đê).
      for (const [x, z, r, h] of [[0, -0.1, 0.5, 1.4], [-0.42, 0.1, 0.36, 0.95], [0.42, 0.12, 0.34, 0.85]] as const) {
        p.cone(r, h, TRANG, x, y0 + h / 2, TZ + z, undefined, 7);
        p.cone(r * 0.45, h * 0.32, LA, x, y0 + h * 0.86, TZ + z, undefined, 7);
      }
      g.add(new THREE.TorusGeometry(0.62, 0.035, 4, 28), mau, 0, y0 + 0.1, TZ, [Math.PI / 2, 0, 0]);
      g.add(new THREE.TorusGeometry(0.5, 0.025, 4, 28), mau, 0, y0 + 0.2, TZ, [Math.PI / 2, 0, 0]);
      break;
    }
    case 'kimQuang': {
      // Ba vòng tường xoắn trắng thấp dần lên, giữa là bệ phát tia sáng vàng chĩa trời.
      for (const [r, h] of [[0.58, 0.18], [0.42, 0.34], [0.26, 0.5]] as const) {
        p.add(new THREE.CylinderGeometry(r, r, h, 24, 1, true, 0.4, Math.PI * 1.6), TRANG, 0, y0 + h / 2, TZ);
      }
      p.cyl(0.12, 0.16, 0.7, 0x8b98a2, 0, y0 + 0.35, TZ, undefined, 10);
      p.cyl(0.07, 0.07, 0.6, TRANG, 0, y0 + 0.95, TZ, [0.25, 0, 0], 8);
      g.cyl(0.04, 0.04, 1.2, mau, 0, y0 + 1.6, TZ - 0.28, [0.25, 0, 0], 8);
      g.sphere(0.1, mau, 0, y0 + 0.75, TZ, [1, 1, 1], 10);
      break;
    }
    case 'kySu': {
      // Mũi tàu trắng chồm lên trên bệ, cánh buồm sáng xanh (tàu ra khơi).
      const hull = new THREE.ConeGeometry(0.32, 1.3, 4);
      hull.rotateX(-Math.PI / 2);
      p.add(hull, TRANG, 0, y0 + 0.45, TZ + 0.05, [-0.45, Math.PI / 4, 0], [1, 0.6, 1]);
      p.box(0.06, 0.12, 0.9, TRANG_TOI, 0, y0 + 0.2, TZ - 0.1, [-0.45, 0, 0]);
      p.cyl(0.025, 0.025, 1.3, 0x8b98a2, 0, y0 + 0.9, TZ - 0.15, undefined, 6);
      const buom = new THREE.Shape();
      buom.moveTo(0, 0);
      buom.quadraticCurveTo(0.45, 0.5, 0, 1.0);
      buom.lineTo(0, 0);
      g.add(new THREE.ShapeGeometry(buom), mau, 0.02, y0 + 0.4, TZ - 0.15, [0, -Math.PI / 2, 0]);
      g.add(new THREE.ShapeGeometry(buom), mau, -0.02, y0 + 0.4, TZ - 0.15, [0, Math.PI / 2, 0], [-1, 1, 1]);
      break;
    }
    case 'songSinh': {
      // Hai trụ mảnh song song nối bằng vòng cung, hai đốm sáng hồng tím trên đỉnh (hai chị em).
      for (const s of [-1, 1]) {
        p.cyl(0.07, 0.11, 1.5, TRANG, s * 0.3, y0 + 0.75, TZ, undefined, 10);
        g.sphere(0.11, s < 0 ? 0xff8ad8 : mau, s * 0.3, y0 + 1.6, TZ, [1, 1, 1], 10);
      }
      p.add(new THREE.TorusGeometry(0.3, 0.045, 6, 18, Math.PI), TRANG, 0, y0 + 1.2, TZ);
      g.add(new THREE.TorusGeometry(0.22, 0.02, 4, 18, Math.PI), mau, 0, y0 + 1.2, TZ + 0.02);
      break;
    }
  }
}

export function makeDai(kieu: KieuDai): THREE.Group {
  const m = new ToonModel();
  const mau = MAU[kieu];
  quangTruong(m, mau);
  hangCot(m);
  tuongDai(m, kieu, mau);
  // Bốn cây tròn ở bốn góc, đèn sân thấp hai bên lối vào.
  for (const [x, z, k] of [[-1.62, -1.55, 0], [1.62, -1.55, 1], [-1.62, 1.55, 1], [1.62, 1.55, 0]] as const) cayTron(m, x, z, 0.28, 0.42, k ? LA_TOI : LA);
  for (const s of [-1, 1]) {
    m.plain.cyl(0.03, 0.03, 0.35, TRANG, s * 0.45, 0.28, 1.55, undefined, 6);
    m.glow.sphere(0.05, mau, s * 0.45, 0.48, 1.55, [1, 1, 1], 8);
  }
  return m.group();
}

const daiCua = (kieu: KieuDai, spots: () => LotSpot[] = () => []): CongTrinh => ({ tiles: 4, make: () => makeDai(kieu), spots, view: { half: 3.4, lookY: 0.9, px: 60 } });

export const DAI_BE_SAT = daiCua('beSat');
export const DAI_VU_SON = daiCua('vuSon');
export const DAI_KIM_QUANG = daiCua('kimQuang');
export const DAI_KY_SU = daiCua('kySu');
export { daiCua };
