// Vườn đậu xanh, lá dong 3×3 (Hội Tết): khóm lá dong lớn góc sau bên trái, hai luống đậu dài chạy ngang móng, lối
// giữa hai luống cho người làm vườn; cấp 3 lều nhỏ mái tranh phơi nong đậu ở góc sau bên phải (giản lược kiểu 2,
// xem docs/thiet-ke.md mục Giản lược công trình). Bản vẽ ở docs/bo-cuc-cong-trinh.md.

import * as THREE from 'three';
import { DAU, DAU_POD, dongClump } from '../buildings';
import { Lot } from '../lot';
import { C } from '../palette';
import type { ShapeBuilder } from '../shapes';
import { ToonModel, inkThin } from '../toon';
import { type CongTrinh, type LotSpot, yard } from './chung';
import { TRANG, ongTuoi, tuaBin, vomKinh } from './xanhSinhThai';

export const VUON_LOT = new Lot(3, [
  'DD.LLL',
  'DD.LLL',
  'dddddd',
  '......',
  'eeeeee',
  '..,,..',
]);

/** Người làm vườn: một người giữa hai luống đậu, một người cắt lá dong. */
export function vuonSpots(): LotSpot[] {
  const D = VUON_LOT.zone('D');
  return [
    { job: 'phuNu', x: -0.45, y: 0.06, z: 0.25, ry: 0.35 },
    { job: 'phuNu', x: D.x + D.w / 2 + 0.2, y: 0.06, z: D.z + 0.1, ry: -Math.PI / 2 },
  ];
}

/** Luống đậu xanh chạy ngang móng (trục x) ở `z`, dài `len`: đất vun, dải đậu xanh liền phía trên, cao dần theo cấp. */
function luongDau(p: ShapeBuilder, z: number, len: number, level: number): void {
  p.box(len, 0.1, 0.36, C.earthDark, 0, 0.1, z);
  const h = 0.1 + 0.05 * level;
  p.box(len - 0.12, h, 0.26, level % 2 ? DAU : 0x5f8a3a, 0, 0.15 + h / 2, z);
}

/** Nhà kính nhỏ phơi đậu (cấp 3; Đất Việt 2350, kiểu Xanh sinh thái): vòm kính sườn trắng, giá trắng với hai nong đậu xanh. */
function leuPhoi(m: ToonModel, x: number, z: number): void {
  const p = m.plain;
  vomKinh(m, x, 0.05, z, 0.62);
  p.box(0.9, 0.03, 0.4, TRANG, x, 0.3, z);
  for (const dx of [-0.22, 0.22]) {
    p.cyl(0.18, 0.18, 0.03, C.maiTon, x + dx, 0.33, z, undefined, 14);
    p.cyl(0.15, 0.15, 0.02, DAU_POD, x + dx, 0.35, z, undefined, 14);
  }
}

export function makeVuon(level: number): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const L = VUON_LOT;
  yard(m, 3, C.soil);
  // Lối vào ở mặt trước nối tới lối giữa hai luống.
  const path = L.zone(',');
  p.box(path.w * 0.8, 0.03, path.d + 0.5, C.earth, path.x, 0.055, path.z - 0.25);
  p.box(2.7, 0.025, 0.42, C.earth, 0, 0.055, 0.25);

  // Khóm lá dong góc sau bên trái, to dần theo cấp.
  const D = L.zone('D');
  const big = 1.3 + 0.15 * (level - 1);
  dongClump(p, D.x - 0.15, D.z - 0.15, big);
  dongClump(p, D.x + 0.22, D.z + 0.22, 0.8 * big);

  // Hai luống đậu xanh chạy ngang móng, không viền mực.
  const d = L.zone('d');
  const e = L.zone('e');
  const n = new ToonModel(inkThin);
  luongDau(n.plain, d.z, 2.7, level);
  luongDau(n.plain, e.z, 2.7, level);

  // Ống tưới nhỏ giọt dọc hai luống; tua-bin gió nhỏ góc trước bên phải (cấp 2).
  ongTuoi(m, -1.3, d.z - 0.2, 1.3, d.z - 0.2, 0.2);
  ongTuoi(m, -1.3, e.z - 0.2, 1.3, e.z - 0.2, 0.2);
  if (level >= 2) tuaBin(m, 1.15, 1.2, 0.9);

  // Nhà kính phơi đậu góc sau bên phải (cấp 3).
  if (level >= 3) {
    const Lz = L.zone('L');
    leuPhoi(m, Lz.x + 0.05, Lz.z - 0.05);
  }
  const g = m.group();
  for (const c of n.group().children.slice()) if ((c as THREE.Mesh).material !== inkThin) g.add(c);
  return g;
}

export const VUON: CongTrinh = { tiles: 3, make: makeVuon, spots: () => vuonSpots(), view: { half: 2.4, lookY: 0.6, px: 72 } };
