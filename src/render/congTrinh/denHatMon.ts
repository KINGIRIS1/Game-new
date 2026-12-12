// Đền Hát Môn 4×4 (Đất Việt 2350: Đài Song sinh, kiểu Xanh sinh thái; dựng chung ở `dai.ts`). Bản vẽ ô con giữ lại cho
// chỗ đứng người và chỗ cắm đèn (`duoc.ts`).

import { Lot } from '../lot';
import type { LotSpot } from './chung';
import { daiCua } from './dai';

export const DEN_HAT_MON_LOT = new Lot(4, [
  'TTHHHH.B',
  'TTHHHH.B',
  'TTHHHH..',
  '..NNNN..',
  '...LL...',
  'VV.DD.VV',
  'VV.DD.VV',
  '...,,...',
]);

/** Mặt sân. */
const YARD_Y = 0.12;

/** Thầy cúng (Lạc hầu) đứng khấn bên trái lư hương, quay vào đền; một người dâng lễ bên đàn tế. */
export function denHatMonSpots(): LotSpot[] {
  const L = DEN_HAT_MON_LOT.zone('L');
  const D = DEN_HAT_MON_LOT.zone('D');
  return [
    { job: 'lacHau', x: L.x - 0.38, y: YARD_Y, z: L.z + 0.14, ry: Math.PI - 0.4 },
    { job: 'phuNu', x: D.x - 0.72, y: YARD_Y, z: D.z + 0.2, ry: Math.PI / 2 + 0.2 },
  ];
}

export const DEN_HAT_MON = daiCua('songSinh', denHatMonSpots);
