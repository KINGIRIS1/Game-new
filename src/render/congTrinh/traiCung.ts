// Trại cung 4×4 (bản lưu 26; Đất Việt 2350: trường bắn của xạ thủ, kiểu Pháo đài): cùng kiểu khuôn viên với doanh
// trại: rào thép, tháp gác cổng giữa mặt trước, buồng bắn bê tông mái tôn ở góc sau bên trái, trường bắn chạy ngang sân:
// hai xạ thủ đứng sau vạch bắn bên phải bắn sang hai bia điện tử ở mép trái. Dựng một lần. Bản vẽ ở docs/bo-cuc-cong-trinh.md.

import * as THREE from 'three';
import { Lot } from '../lot';
import { C } from '../palette';
import { ToonModel } from '../toon';
import type { CongTrinh, LotOpts } from './chung';
import { KINH, denLed } from './mayMoc';
import { baoCat, coPhanDoi, hom, kheBan, sanBeTong, vachCanhBao } from './phaoDai';
import { biaDien, gopLinh, khuonVien, noiOSpots, quiver } from './trai';

export const TRAI_CUNG_LOT = new Lot(4, [
  'LLLLL.f.',
  'LLLLL...',
  '.r......',
  'B....vc.',
  '.....v..',
  'b....vc.',
  '...,,...',
  '...CC...',
]);

/**
 * Buồng bắn: vách sau và hai vách hông bê tông, mái tôn một mái dốc ra trước trên khung thép, sàn bê tông; dưới mái giá
 * súng dựng dọc mép trước, hòm đạn.
 */
function lanMotMai(m: ToonModel, x: number, z0: number, z1: number, w: number): void {
  const p = m.plain;
  const back = 1.45;
  const front = 1.0;
  const run = z1 - z0;
  // Vách sau, hai vách hông (hông thấp dần theo mái).
  p.box(w, back, 0.14, C.beTong, x, back / 2, z0 + 0.04);
  for (const s of [-1, 1]) p.box(0.12, front, run * 0.7, C.beTong, x + s * (w / 2 - 0.06), front / 2, z0 + run * 0.38);
  kheBan(m, x - w * 0.25, back * 0.72, z0 + 0.12, 0.4);
  kheBan(m, x + w * 0.25, back * 0.72, z0 + 0.12, 0.4);
  for (const px of [x - w / 2 + 0.1, x, x + w / 2 - 0.1]) p.box(0.07, front, 0.07, C.thepPhao, px, front / 2, z1);
  p.box(w - 0.1, 0.06, 0.06, C.thepPhao, x, front - 0.03, z1);
  const tilt = Math.atan2(back - front, run);
  const len = Math.hypot(back - front, run) + 0.3;
  m.band.box(w + 0.04, 0.06, len, C.maiTon, x, (back + front) / 2 + 0.05, (z0 + z1) / 2 + 0.02, [tilt, 0, 0]);
  denLed(m, x, front - 0.1, z1 + 0.05, w - 0.3);
  p.box(w - 0.3, 0.02, run - 0.35, C.beTongToi, x - 0.05, 0.07, (z0 + z1) / 2 - 0.08);
  // Giá súng: thanh ngang, ba khẩu súng dựng nghiêng.
  const rackZ = z1 - 0.12;
  const rx = x - 0.12;
  p.box(0.74, 0.05, 0.08, C.thepToi, rx, 0.62, rackZ);
  p.box(0.74, 0.05, 0.12, C.thepToi, rx, 0.1, rackZ);
  for (let i = 0; i < 3; i++) {
    const gx = rx - 0.22 + i * 0.22;
    p.box(0.05, 0.62, 0.06, C.sonDen, gx, 0.42, rackZ - 0.02, [-0.12, 0, 0]);
    m.glow.box(0.02, 0.3, 0.02, KINH, gx, 0.48, rackZ + 0.02, [-0.12, 0, 0]);
  }
  quiver(p, x + 0.38, rackZ - 0.02);
}

/** `tier`: bậc binh khí đã rèn của cung thủ (mũi tên sắt, bao tên da, cung sừng). */
export function makeTraiCung(tier = 0): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const L = TRAI_CUNG_LOT;
  khuonVien(m);

  // Buồng bắn góc sau bên trái.
  const Lz = L.zone('L');
  lanMotMai(m, Lz.x - 0.05, -1.85, -0.75, 2.3);

  // Trường bắn: sàn bê tông chạy ngang, hai bia điện tử ở mép trái quay mặt sang phải, vạch bắn sọc vàng đen trước chỗ
  // xạ thủ đứng, hòm đạn bên cạnh; vách bao cát sau bia đỡ đạn.
  sanBeTong(m, 0, 0.25, 3.6, 1.8);
  const B = L.zone('B');
  const b = L.zone('b');
  biaDien(m, B.x + 0.1, B.z, Math.PI / 2);
  biaDien(m, b.x + 0.1, b.z, Math.PI / 2);
  baoCat(m, -1.72, 0.25, 1.7, Math.PI / 2);
  const v = L.zone('v');
  vachCanhBao(m, v.x, 0.08, v.z, v.d + 0.2, Math.PI / 2, 0.04);
  const c = L.cells('c');
  quiver(p, c[0].x + 0.4, (c[0].z + c[1].z) / 2);

  // Góc sau bên phải: cờ phân đội cao; trước buồng bắn, hòm đạn xếp chồng.
  const f = L.zone('f');
  coPhanDoi(m, f.x, f.z, 2.2);
  const r = L.zone('r');
  hom(p, r.x, r.z);
  hom(p, r.x + 0.05, r.z + 0.24, 0.2);
  hom(p, r.x + 0.02, r.z + 0.1, -0.1, 0.21);

  const out = m.group();
  // Hai cung thủ quay sang bia: một người giương cung, một người vừa buông dây.
  out.add(
    gopLinh([
      { kind: 'cung', tier, x: c[0].x, z: c[0].z, ry: -Math.PI / 2, act: { act: 'fight' } },
      { kind: 'cung', tier, x: c[1].x, z: c[1].z, ry: -Math.PI / 2 - 0.08, act: { act: 'fight', strike: 0.35 } },
    ]),
  );
  return out;
}

export const TRAI_CUNG: CongTrinh = { tiles: 4, make: (_l: number, o: LotOpts = {}) => makeTraiCung(o.tier), spots: noiOSpots, view: { half: 3.3, lookY: 0.9, px: 64 } };
