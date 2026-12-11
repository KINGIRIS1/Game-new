// Trại nỏ 4×4 (chương 4, bản lưu 26; Đất Việt 2350: trạm pháo của pháo thủ, kiểu Pháo đài): cùng kiểu khuôn viên với
// doanh trại: rào thép, tháp gác cổng giữa mặt trước, nhà pháo khung thép mái tôn phẳng ở góc sau bên trái, dưới mái giá
// gác súng ray; súng ray lớn trên chân ba càng; bia điện tử ở mép trái, một pháo thủ quỳ một gối nhắm bia; bệ tập bắn
// viền bao cát ở góc trước bên phải, một pháo thủ đứng trên bệ. Dựng một lần. Bản vẽ ở docs/bo-cuc-cong-trinh.md.

import * as THREE from 'three';
import { Lot } from '../lot';
import { C } from '../palette';
import { ToonModel } from '../toon';
import type { CongTrinh, LotOpts } from './chung';
import { KINH, VANG } from './mayMoc';
import { baoCat, coPhanDoi, hom, sanBeTong, vachCanhBao } from './phaoDai';
import { biaDien, gopLinh, khuonVien, noiOSpots } from './trai';

export const TRAI_NO_LOT = new Lot(4, [
  'NNNNN.f.',
  'NNNNN...',
  '......k.',
  'B....s..',
  '........',
  '.....uu.',
  '...,,uu.',
  '...CC...',
]);

/**
 * Nhà pháo (gốc ở tâm khối `N`): khung thép sáu cột, vách sau bê tông, sàn bê tông, mái tôn phẳng có máy thông gió;
 * dọc vách sau là giá gác bốn khẩu súng ray, nòng chĩa lên, dải sáng xanh dọc nòng.
 */
function nhaPhao(m: ToonModel, x: number, z: number, w: number, d: number): void {
  const p = m.plain;
  const postH = 1.2;
  for (const px of [x - w / 2 + 0.1, x, x + w / 2 - 0.1]) {
    for (const pz of [z - d / 2 + 0.08, z + d / 2 - 0.08]) p.box(0.09, postH, 0.09, C.thepPhao, px, postH / 2, pz);
  }
  p.box(w - 0.1, 0.06, d - 0.1, C.beTongToi, x, 0.08, z);
  p.box(w - 0.1, 0.9, 0.08, C.beTong, x, 0.5, z - d / 2 + 0.04);
  p.box(w + 0.34, 0.08, d + 0.34, C.sonDen, x, postH + 0.04, z);
  p.box(w + 0.26, 0.06, d + 0.26, C.maiTon, x, postH + 0.11, z);
  vachCanhBao(m, x, postH + 0.03, z + d / 2 + 0.16, w + 0.28, 0, 0.06);
  for (const u of [-0.6, 0.5]) {
    p.cyl(0.12, 0.12, 0.14, C.thepPhao, x + u, postH + 0.22, z - 0.05, undefined, 10);
    p.cyl(0.15, 0.15, 0.03, C.sonDen, x + u, postH + 0.3, z - 0.05, undefined, 10);
  }
  // Giá súng ray dọc vách sau.
  const rz = z - d / 2 + 0.16;
  p.box(w - 0.4, 0.045, 0.06, C.thepToi, x, 0.76, rz);
  for (let i = 0; i < 4; i++) {
    const nx = x - 0.75 + i * 0.5;
    p.box(0.08, 0.6, 0.08, C.sonDen, nx, 0.52, rz + 0.08, [-0.25, 0, 0]);
    m.glow.box(0.03, 0.4, 0.03, KINH, nx, 0.58, rz + 0.14, [-0.25, 0, 0]);
  }
}

/** Súng ray lớn trên chân ba càng (thay nỏ lớn): hộp nạp sọc vàng, nòng đôi có vòng cuộn dây sáng, chĩa theo `ry`, ngóc `pitch`. */
function sungRay(m: ToonModel, x: number, z: number, ry: number, pitch = 0.18): void {
  const p = m.plain;
  for (let i = 0; i < 3; i++) {
    const a = ry + (i * Math.PI * 2) / 3 + Math.PI / 3;
    const tx = Math.sin(a);
    const tz = Math.cos(a);
    p.box(0.04, 0.52, 0.04, C.thepPhao, x + tx * 0.15, 0.25, z + tz * 0.15, [tz * 0.45, 0, -tx * 0.45]);
  }
  p.cyl(0.08, 0.1, 0.1, C.thepToi, x, 0.5, z, undefined, 10);
  // Nòng nằm theo trục z cục bộ: xoay ngóc `pitch` quanh x rồi quay `ry` quanh y.
  const e = new THREE.Euler(-pitch, ry, 0, 'YXZ');
  const fwd = new THREE.Vector3(0, 0, 1).applyEuler(e);
  const side = new THREE.Vector3(1, 0, 0).applyEuler(e);
  const at = (k: number, s = 0): [number, number, number] => [x + fwd.x * k + side.x * s, 0.64 + fwd.y * k + side.y * s, z + fwd.z * k + side.z * s];
  const nam = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromEuler(e).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0))));
  const rNam: [number, number, number] = [nam.x, nam.y, nam.z];
  const rHop: [number, number, number] = [e.x, e.y, e.z];
  p.box(0.22, 0.24, 0.24, C.thepPhao, ...at(-0.06), rHop);
  p.box(0.23, 0.05, 0.1, VANG, ...at(-0.06), rHop);
  for (const s of [-0.05, 0.05]) p.cyl(0.028, 0.028, 0.66, C.sonDen, ...at(0.38, s), rNam, 6);
  for (const k of [0.2, 0.36, 0.52]) m.glow.cyl(0.085, 0.085, 0.03, KINH, ...at(k), rNam, 10);
}

/** `tier`: bậc binh khí đã rèn của lính nỏ. */
export function makeTraiNo(tier = 0): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const L = TRAI_NO_LOT;
  khuonVien(m);

  const N = L.zone('N');
  nhaPhao(m, N.x - 0.05, N.z, 2.3, 0.9);
  const f = L.zone('f');
  coPhanDoi(m, f.x, f.z, 2.2);

  // Trường bắn ngang sân: bia điện tử ở mép trái, hòm đạn cạnh chỗ lính quỳ.
  const B = L.zone('B');
  sanBeTong(m, 0, B.z, 3.6, 1.0);
  biaDien(m, B.x + 0.05, B.z, Math.PI / 2);
  const s = L.zone('s');
  hom(p, s.x + 0.15, s.z + 0.45);

  // Bệ tập bắn: nền bê tông thấp, mép trước sọc cảnh báo, bao cát chắn bên phải.
  const u = L.zone('u');
  p.box(u.w - 0.1, 0.06, u.d - 0.1, C.beTongToi, u.x, 0.03, u.z);
  p.box(u.w - 0.16, 0.12, u.d - 0.16, C.beTong, u.x, 0.09, u.z);
  vachCanhBao(m, u.x, 0.1, u.z + (u.d - 0.16) / 2 + 0.005, u.w - 0.2, 0, 0.04);
  baoCat(m, u.x + u.w / 2 - 0.02, u.z, u.d - 0.2, Math.PI / 2, 1);

  // Súng ray lớn trên chân ba càng cạnh nhà pháo, chĩa ra trước.
  const k = L.zone('k');
  sungRay(m, k.x + 0.1, k.z - 0.05, -0.3);

  const out = m.group();
  // Một lính quỳ một gối nhắm bia; một lính đứng trên bệ, quay ra sân.
  out.add(
    gopLinh([
      { kind: 'no', tier, x: s.x, z: s.z, ry: -Math.PI / 2, act: { act: 'fight', strike: 0.9 } },
      { kind: 'no', tier, x: u.x, z: u.z, y: 0.15, ry: 0.35, act: { act: 'fight', strike: 0.45 } },
    ]),
  );
  return out;
}

export const TRAI_NO: CongTrinh = { tiles: 4, make: (_l: number, o: LotOpts = {}) => makeTraiNo(o.tier), spots: noiOSpots, view: { half: 3.3, lookY: 0.9, px: 64 } };
