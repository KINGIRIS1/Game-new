// Mốc mở dời ra sau ở đợt 8 của bản rà soát (docs/de-xuat/ra-soat-du-an.md C4.2; docs/thiet-ke.md mục Thứ tự mở):
// bản đồ Việt Nam sang chương 3, nút Đấu thành chỉ hiện từ Điện 5. Ai đã mở theo mốc cũ thì giữ: lần đầu xét bản lưu,
// tính năng nào đã mở theo mốc cũ thì ghi một khóa `mo:<tính năng>` vào `state.hinted` (bản lưu không đổi phiên bản).

import { VIET_NAM } from './defs';
import { countOf, dienLevel, type GameState } from './game';

/** Tính năng có mốc mở bị dời ra sau. */
export type MoCuId = 'vietNam' | 'dauThanh';

/** Khóa đánh dấu bản lưu đã qua lần xét mốc cũ. */
export const MO_CU_INIT = 'mo:init';

const khoa = (id: MoCuId): string => `mo:${id}`;

/** Tính năng `id` đã mở theo mốc cũ ở bản lưu này. */
export const moCu = (s: GameState, id: MoCuId): boolean => s.hinted.includes(khoa(id));

/**
 * Lần đầu xét một bản lưu (mở game, nạp mã lưu, tệp lưu, bản trên mây, chơi lại): ghi nhớ tính năng đã mở theo mốc cũ
 * (bản đồ Việt Nam từ Điện 5, nút Đấu thành từ khi có doanh trại). Game mới chưa mở gì nên chỉ ghi khóa đã xét.
 */
export function giuMoCu(s: GameState): void {
  if (s.hinted.includes(MO_CU_INIT)) return;
  const da: string[] = [];
  if (dienLevel(s) >= VIET_NAM.dien) da.push(khoa('vietNam'));
  if (countOf(s, 'doanhTrai') > 0) da.push(khoa('dauThanh'));
  s.hinted = [...s.hinted, MO_CU_INIT, ...da.filter((k) => !s.hinted.includes(k))];
}
