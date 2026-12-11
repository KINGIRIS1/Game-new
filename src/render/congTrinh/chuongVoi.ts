// Chuồng voi 4×4 (bản lưu 26; Đất Việt 2350: nhà chứa cỗ máy bốn chân, kiểu Pháo đài): cùng kiểu khuôn viên với doanh
// trại: rào thép trụ thưa, tháp gác cổng giữa mặt trước, nhà chứa mái vòm tôn trên bốn cột thép ở góc sau bên trái (một
// cỗ máy nghỉ dưới mái), sân bê tông có trạm nạp, hòm pin, trụ sạc, ống phụ tùng; một cỗ máy ra sân. Dựng một lần.
// Bản vẽ ở docs/bo-cuc-cong-trinh.md.

import * as THREE from 'three';
import { Lot } from '../lot';
import { makeFighter } from '../models';
import { C } from '../palette';
import { ToonModel } from '../toon';
import type { CongTrinh, LotOpts } from './chung';
import { KINH, VANG, denBao, denLed } from './mayMoc';
import { coPhanDoi, hom, phuy, sanBeTong, vachCanhBao } from './phaoDai';
import { gopHinh, khuonVien, noiOSpots } from './trai';

export const CHUONG_VOI_LOT = new Lot(4, [
  'MMMMM.mm',
  'MMMMM.mm',
  'MMMMM.c.',
  '........',
  '........',
  'ww....yy',
  'ww.,,.yy',
  '...CC...',
]);

/** `tier`: bậc giáp đã rèn của voi chiến (giáp trán sắt, giáp ngà, bành có lọng). */
export function makeChuongVoi(tier = 0): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const L = CHUONG_VOI_LOT;
  // Rào thép như doanh trại, nhưng trụ thưa, cao hơn và thanh ngang cao hơn cho cỗ máy.
  khuonVien(m, { step: 0.36, h: 0.72, rails: [0.26, 0.5] });

  // Nhà chứa cỗ máy: bốn cột thép đai vàng đỡ mái vòm tôn (nửa ống nằm dọc trục x), hở bốn mặt cho cỗ máy ra vào;
  // dầm cầu trục chạy dọc dưới mái, móc treo.
  const M = L.zone('M');
  const cx = M.x + 0.02;
  const cz = M.z + 0.04;
  const postH = 1.5;
  const hw = 1.0;
  const hd = 0.62;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      p.box(0.12, postH, 0.12, C.thepPhao, cx + sx * hw, postH / 2, cz + sz * hd);
      p.box(0.13, 0.12, 0.13, VANG, cx + sx * hw, 0.3, cz + sz * hd);
    }
  }
  for (const s of [-1, 1]) {
    p.box(2 * hw + 0.22, 0.1, 0.12, C.thepPhao, cx, postH, cz + s * hd);
    p.box(0.12, 0.1, 2 * hd + 0.22, C.thepPhao, cx + s * hw, postH + 0.02, cz);
  }
  const r = hd + 0.2;
  const vom = new THREE.CylinderGeometry(r, r, 2 * hw + 0.4, 14, 1, true, -Math.PI / 2, Math.PI);
  vom.rotateX(-Math.PI / 2);
  vom.rotateY(Math.PI / 2);
  m.band.add(vom, C.maiTon, cx, postH + 0.05, cz, [0, 0, 0], [1, 0.55, 1]);
  for (let i = 0; i <= 4; i++) {
    const rib = new THREE.TorusGeometry(r + 0.01, 0.018, 3, 12, Math.PI);
    p.add(rib, C.maiTonToi, cx - hw - 0.2 + (i * (2 * hw + 0.4)) / 4, postH + 0.05, cz, [0, Math.PI / 2, 0], [1, 0.55, 1]);
  }
  denLed(m, cx, postH - 0.08, cz + hd + 0.07, 2 * hw - 0.2);
  p.box(2 * hw, 0.07, 0.1, VANG, cx, postH - 0.12, cz);
  p.box(0.16, 0.12, 0.16, C.thepToi, cx - 0.35, postH - 0.22, cz);
  p.cyl(0.008, 0.008, 0.4, C.sonDen, cx - 0.35, postH - 0.48, cz, undefined, 3);
  // Sàn bê tông dưới mái, vách thép thấp chắn phía sau.
  p.box(2 * hw - 0.1, 0.03, 2 * hd - 0.1, C.beTongToi, cx, 0.065, cz);
  p.box(2 * hw - 0.1, 0.6, 0.06, C.thepPhao, cx, 0.36, cz - hd + 0.02);

  // Trụ sạc điện: hộp thép, màn sáng, dây cáp sáng thả xuống đất.
  const c = L.zone('c');
  p.box(0.22, 0.62, 0.18, C.thepPhao, c.x, 0.36, c.z);
  m.glow.box(0.14, 0.12, 0.02, KINH, c.x, 0.5, c.z + 0.1);
  denBao(m, c.x, 0.7, c.z, undefined, 0.03);
  p.add(new THREE.TorusGeometry(0.1, 0.022, 4, 10), C.sonDen, c.x + 0.12, 0.12, c.z + 0.06, [Math.PI / 2, 0, 0]);

  // Sân bê tông; trạm nạp nhiên liệu ở góc trước bên trái; hòm pin xếp chồng góc trước bên phải.
  sanBeTong(m, 0.1, 0.55, 3.0, 1.9);
  const w = L.zone('w');
  p.box(0.86, 0.4, 0.26, C.thepPhao, w.x, 0.26, w.z);
  vachCanhBao(m, w.x, 0.12, w.z + 0.135, 0.84, 0, 0.06);
  m.glow.box(0.5, 0.12, 0.02, KINH, w.x, 0.34, w.z + 0.14);
  phuy(p, w.x - 0.3, w.z - 0.3, C.red);
  phuy(p, w.x + 0.02, w.z - 0.32);
  const y = L.zone('y');
  hom(p, y.x - 0.2, y.z - 0.1, 0.1, 0.05, 1.4);
  hom(p, y.x + 0.25, y.z - 0.05, -0.2, 0.05, 1.4);
  hom(p, y.x, y.z - 0.08, 0.05, 0.29, 1.4);
  hom(p, y.x - 0.1, y.z + 0.32, 0.3);

  // Góc sau bên phải: ống thép phụ tùng xếp hai tầng, đầu ống quay ra trước; cờ phân đội cạnh đó.
  const f = L.zone('m');
  for (const [dx, dy] of [[-0.18, 0], [0, 0], [0.18, 0], [-0.09, 0.14], [0.09, 0.14]] as const) {
    p.cyl(0.075, 0.075, 0.62, C.thep, f.x + dx, 0.13 + dy, f.z + 0.05, [Math.PI / 2, 0, 0], 8);
    p.cyl(0.05, 0.05, 0.63, C.sonDen, f.x + dx, 0.13 + dy, f.z + 0.05, [Math.PI / 2, 0, 0], 8);
  }
  coPhanDoi(m, f.x + 0.42, f.z - 0.25, 2.2);

  const out = m.group();
  // Một voi nghỉ dưới mái, đứng ngang cho thấy cả thân; một voi ra sân, quay về đống cỏ. Hai voi gộp một lưới, có bóng.
  out.add(
    gopHinh(
      [
        { g: makeFighter('voi', tier), x: cx + 0.05, z: cz + 0.08, ry: -Math.PI / 2 },
        { g: makeFighter('voi', tier), x: 0.25, z: 0.3, ry: Math.atan2(y.x - 0.25, y.z - 0.3) },
      ],
      true,
    ),
  );
  return out;
}

export const CHUONG_VOI: CongTrinh = { tiles: 4, make: (_l: number, o: LotOpts = {}) => makeChuongVoi(o.tier), spots: noiOSpots, view: { half: 3.3, lookY: 0.9, px: 64 } };
