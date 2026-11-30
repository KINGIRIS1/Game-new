// Tướng truyền thuyết (`docs/thiet-ke.md` mục Kế hoạch: liên kết tướng, kiểu trận Lôi đài, tướng truyền thuyết, phần
// C): sáu người về khi thắng tầng Thử tài của Lôi đài lần đầu, đánh ở dã ngoại và Lôi đài, đứng ở Đền Rồng Tiên.
// Tầng làm mới mỗi tuần nên không suy được từ tầng đã qua: người đã về ghi ở trường tùy chọn `GameState.truyenThuyet`.

import { TUONG_TT_IDS, type TuongTtId } from './defs';
import type { GameState } from './game';

/** Phần lưu: tướng truyền thuyết đã về, theo thứ tự về. Trường tùy chọn, không lên phiên bản lưu. */
export interface TruyenThuyetState {
  ve: TuongTtId[];
}

export const laTuongTt = (t: string): t is TuongTtId => (TUONG_TT_IDS as string[]).includes(t);

/** Tướng truyền thuyết `t` đã về chưa. */
export const ttVe = (s: GameState, t: TuongTtId): boolean => !!s.truyenThuyet?.ve.includes(t);

/** Bản lưu: phần tướng truyền thuyết đúng dạng. */
export function isTruyenThuyetState(v: unknown): v is TruyenThuyetState {
  if (!v || typeof v !== 'object') return false;
  const ve = (v as Record<string, unknown>).ve;
  return Array.isArray(ve) && ve.every((t, i) => typeof t === 'string' && laTuongTt(t) && ve.indexOf(t) === i);
}
