// Trại giáo 4×4 (bản lưu 26; Đất Việt 2350: trại lính khiên, kiểu Pháo đài): cùng kiểu khuôn viên với doanh trại: rào
// thép, tháp gác cổng giữa mặt trước, nhà vòm tôn của lính ở góc sau bên trái, giá khiên góc sau bên phải, sân tập bê
// tông hai người máy tập có hai lính đánh thử. Dựng một lần. Bản vẽ ở docs/bo-cuc-cong-trinh.md.

import * as THREE from 'three';
import { Lot } from '../lot';
import { ToonModel } from '../toon';
import type { CongTrinh, LotOpts } from './chung';
import { coPhanDoi, hom, nhaVom, sanBeTong } from './phaoDai';
import { LINH, cocRom, giaGiao, gopLinh, khuonVien, noiOSpots } from './trai';

export const TRAI_GIAO_LOT = new Lot(4, [
  'AAAAA.gg',
  'AAAAA.gg',
  'AAAAA...',
  '....s.o.',
  '........',
  '....s.o.',
  '...,,...',
  '...CC...',
]);

/** Mũi giáo của giáo binh thế thủ (`strike` 0,05), đã nhân cỡ lính: lệch sang tay phải `x`, chĩa tới `z`. */
const MUI_GIAO = { x: 0.21 * LINH, z: 1.383 * LINH };
/** Giáo binh đâm gần như dọc trục x (ngang khung nhìn nên thấy rõ cây giáo). */
const DAM_RY = 1.35;

/** `tier`: bậc binh khí đã rèn của giáo binh (đầu giáo sắt, tua đỏ, khiên viền sắt). */
export function makeTraiGiao(tier = 0): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const L = TRAI_GIAO_LOT;
  khuonVien(m);

  // Nhà vòm tôn của lính góc sau bên trái, cờ phân đội cắm sau hồi trái, bay cao trên nóc.
  const A = L.zone('A');
  nhaVom(m, A.x - 0.1, A.z + 0.05, 2.0, 0.66);
  coPhanDoi(m, A.x - A.w / 2 + 0.18, A.z - 0.5, 2.2);
  hom(p, A.x + 0.95, A.z + 0.62, 0.2);

  const g = L.zone('g');
  giaGiao(m, g.x, g.z + 0.1, 0.8, 5);

  // Sân tập bê tông: hai người máy tập, mỗi người máy một lính đánh (một người thế thủ, một người đâm tới).
  const o = L.cells('o');
  sanBeTong(m, 0.75, 0.25, 2.0, 1.9);
  for (const c of o) cocRom(p, c.x, c.z, m.glow);
  const out = m.group();
  const at = (c: { x: number; z: number }) => ({
    x: c.x - (MUI_GIAO.x * Math.cos(DAM_RY) + MUI_GIAO.z * Math.sin(DAM_RY)),
    z: c.z - (-MUI_GIAO.x * Math.sin(DAM_RY) + MUI_GIAO.z * Math.cos(DAM_RY)),
  });
  out.add(
    gopLinh([
      { kind: 'giao', tier, ...at(o[0]), ry: DAM_RY, act: { act: 'fight', strike: 0.05 } },
      { kind: 'giao', tier, ...at(o[1]), ry: DAM_RY, act: { act: 'fight', strike: 0.3 } },
    ]),
  );
  return out;
}

export const TRAI_GIAO: CongTrinh = { tiles: 4, make: (_l: number, o: LotOpts = {}) => makeTraiGiao(o.tier), spots: noiOSpots, view: { half: 3.3, lookY: 0.9, px: 64 } };
