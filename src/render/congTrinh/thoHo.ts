// Nhà thợ hồ 3×3 (Đất Việt 2350: xưởng robot xây dựng, kiểu Phố neon): xưởng khối hộp suốt phía sau; máy in bê tông
// in dở đoạn tường góc trước bên trái; sân đóng gạch để trống (giản lược kiểu 2: một mái chính, xem docs/thiet-ke.md mục Giản lược công
// trình). Bản vẽ ở docs/bo-cuc-cong-trinh.md.

import type * as THREE from 'three';
import { above5 } from '../buildings';
import { Lot } from '../lot';
import { C } from '../palette';
import { ToonModel } from '../toon';
import { type CongTrinh, type LotSpot, maiGon, yard } from './chung';
import { NONG, VANG, mayLanh } from './mayMoc';
import { vachCanhBao } from './phaoDai';
import { AM, HONG, KINH_NEON as KINH, TIM, TUONG, TUONG_TOI, VIEN, bienNgang, khoiNha } from './phoNeon';

export const THO_HO_LOT = new Lot(3, [
  'LLLLLL',
  'LLLLLL',
  'SS,NNN',
  'SS,NNN',
  'KK,,..',
  'KK,,..',
]);

/** Sân thợ hồ: đất sét nện, đỏ nâu hơn sân thường. */
const CLAY_YARD = 0xc9a271;
/** Lối đất nện vào sân. */
const PATH = 0xb8955f;

/**
 * Chỗ đứng theo thứ tự có người: thợ đóng gạch ở sân, thợ cả đứng trước cửa nhà, người giẫm đất bên trái sân (cấp 2),
 * thợ nện tường bên khuôn ván (cấp 3).
 */
export function thoHoSpots(level: number): LotSpot[] {
  const N = THO_HO_LOT.zone('N');
  const K = THO_HO_LOT.zone('K');
  const S = THO_HO_LOT.zone('S');
  const out: LotSpot[] = [
    { job: 'thoDa', x: N.x - 0.5, y: 0.06, z: N.z + 0.32, ry: 2.6 },
    { job: 'thoMoc', x: -0.3, y: 0.06, z: -0.3, ry: 0.3 },
  ];
  if (level >= 2) out.push({ job: 'nong', x: S.x, y: 0.06, z: S.z, ry: 0.4 });
  if (level >= 3) out.push({ job: 'thoDa', x: K.x + 0.12, y: 0.06, z: K.z + 0.24, ry: Math.PI - 0.6 });
  return out;
}

export function makeThoHo(level: number): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const up = above5(level);
  yard(m, 3, CLAY_YARD);
  const path = THO_HO_LOT.zone(',');
  p.box(0.5, 0.02, path.d, PATH, path.x, 0.055, path.z);

  // Đất Việt 2350, kiểu Phố neon: xưởng robot xây dựng suốt phía sau, khối nhà hộp, cửa cuốn kính sáng, biển neon ngang
  // trên mái, gờ mái theo màu mái cấp; cấp 6–8 cao dần.
  const hx = 0;
  const hz = -1.0;
  const w = 2.3;
  const d = 0.8;
  const wh = 0.72 + 0.08 * up;
  p.box(w + 0.1, 0.08, d + 0.1, C.beTong, hx, 0.04, hz);
  const y = khoiNha(m, hx, hz, w, d, 0.08, wh, 1, { mau: level >= 9 ? TUONG_TOI : TUONG, kinh: AM, cot: 3, led: level >= 7 ? TIM : undefined });
  p.box(0.42, 0.5, 0.025, VIEN, hx - 0.38, 0.33, hz + d / 2 + 0.02);
  vachCanhBao(m, hx - 0.38, 0.6, hz + d / 2 + 0.03, 0.44, 0, 0.05);
  p.box(w + 0.1, 0.05, d + 0.1, maiGon(level).main, hx, y + 0.01, hz);
  bienNgang(m, hx + 0.3, y + 0.2, hz + d / 2 - 0.05, 1.1, level >= 5 ? TIM : HONG, KINH);
  mayLanh(m, hx + w / 2 + 0.06, 0.55, hz, 0.8, Math.PI / 2);

  // Máy in bê tông góc trước bên trái (cấp 3): đoạn tường bê tông in dở dưới giàn in hai trụ, đầu in sáng chạy dọc dầm;
  // tường cao thêm theo cấp tới cấp 8.
  if (level >= 3) {
    const K = THO_HO_LOT.zone('K');
    const len = K.w - 0.24;
    const th = 0.22 + 0.05 * (Math.min(level, 8) - 3);
    for (let i = 0; i < 4; i++) {
      const lh = th / 4;
      p.box(len - 0.1, lh - 0.01, 0.2, i % 2 ? C.beTong : C.beTongToi, K.x, 0.05 + lh * (i + 0.5), K.z - 0.15);
    }
    const gh = th + 0.42;
    for (const sx of [-1, 1]) p.box(0.06, gh, 0.06, VANG, K.x + sx * (len / 2 + 0.03), gh / 2 + 0.05, K.z - 0.15);
    p.box(len + 0.14, 0.06, 0.08, C.thepPhao, K.x, gh + 0.05, K.z - 0.15);
    p.box(0.14, 0.14, 0.14, C.thepToi, K.x + 0.1, gh - 0.05, K.z - 0.15);
    m.glow.cone(0.04, 0.12, NONG, K.x + 0.1, th + 0.12, K.z - 0.15, [Math.PI, 0, 0], 6);
  }
  return m.group();
}

export const THO_HO: CongTrinh = { tiles: 3, make: makeThoHo, spots: thoHoSpots, view: { half: 2.9, lookY: 0.9, px: 64 } };
