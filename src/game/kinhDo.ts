// Kinh đô theo từng đời (đợt 4 của bản rà soát, docs/de-xuat/ra-soat-du-an.md, câu 1, phương án A): một kinh đô đất
// tổ, mỗi chương một đời người giữ nó. Tên kinh đô, tên Điện và người ngồi ngai vàng đổi theo chương. Chỉ để nhìn và
// để gọi tên, không luật nào khác đọc tới, bản lưu không đổi.

import { inChapter5, LUY_LAU_AT } from './chuong5';
import { inChapter3 } from './coLoa';
import type { GameState } from './game';

/** Tên kinh đô theo đời: Phong Châu (Văn Lang), Cổ Loa (Âu Lạc), Mê Linh (đất Lạc tướng Mê Linh, chương 5). */
export type KinhDo = 'phongChau' | 'coLoa' | 'meLinh';

/** Người ngồi ngai vàng trong sân Điện; `trong` là ngai bỏ trống (nước mất, chưa ai lên ngôi). */
export type NgaiAi = 'vuaHung' | 'anDuong' | 'trungTrac' | 'trong';

/** Kinh đô đang mang tên gì: chương 1–2 Phong Châu, chương 3–4 (kể cả sau khi vua xuống biển) Cổ Loa, chương 5 Mê Linh. */
export function kinhDoCua(s: GameState): KinhDo {
  if (inChapter5(s)) return 'meLinh';
  if (inChapter3(s)) return 'coLoa';
  return 'phongChau';
}

/**
 * Ai ngồi ngai: Vua Hùng ở chương 1–2; từ chương 3 Hùng Vương truyền ngôi cho Thục Phán, An Dương Vương ngồi ngai tới khi
 * theo Rùa Vàng xuống biển; từ đó ngai bỏ trống (nước Âu Lạc mất, chương 5 đất Mê Linh dưới ách nhà Hán) tới khi Trưng
 * Trắc lên ngôi (thắng màn 36, đoạn truyện Trưng Vương).
 */
export function ngaiCua(s: GameState): NgaiAi {
  if (inChapter5(s)) return s.campaign.cleared >= LUY_LAU_AT ? 'trungTrac' : 'trong';
  if (inChapter3(s)) return s.adv.bien ? 'trong' : 'anDuong';
  return 'vuaHung';
}

/** Từ khi Vua Hùng thôi ngồi ngai, ngài thành tượng đồng thờ trên bệ đá bên ngai (lời thề ở cột đá Thục Phán). */
export const coTuongVuaHung = (s: GameState): boolean => ngaiCua(s) !== 'vuaHung';
