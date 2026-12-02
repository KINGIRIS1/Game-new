// Thưởng của bản đồ Việt Nam trao ở máy khách (đợt 8 của bản rà soát, C4.4: trước nằm trong `main.ts`): diệt đạo giặc
// chung, trừ được yêu quái, hết kỳ thi đua. Máy chủ chỉ trả kết quả; huân công và đồ cộng ở đây, mỗi đạo, mỗi tuần yêu
// quái, mỗi kỳ một lần. Để riêng một tệp cho luật máy chủ (`mayChu.ts` nạp `giacChung.ts`, `muaTinh.ts`) khỏi kéo theo
// phần rơi đồ.

import { GIAC_CHUNG, TRU_YEU, type YeuId } from './defs';
import type { GameState } from './game';
import { khoaThuong, type GiacBang } from './giacChung';
import { chapterOf } from './manVao';
import { nhanMua, type MuaToi, type PhucTinh } from './muaTinh';
import { roiDo } from './trangBi';
import { yeuTuan, type YeuBang } from './truYeu';
import type { TinhId } from './vietNam';

/** Số khóa thưởng diệt đạo giữ lại (máy chủ chỉ trả đạo của hai tuần gần đây). */
const NHAN_GIU = 20;
/** Số tuần trừ yêu đã nhận thưởng giữ lại. */
const NHAN_YEU_GIU = 10;

/**
 * Nhận thưởng các đạo giặc đã diệt mà mình có đánh (`g.thuong`): mỗi đạo một lần huân công `GIAC_CHUNG.huan` và một
 * món đồ như dẹp đồn. Khóa đã nhận ghi ở `VietNamState.nhan`. Trả các đạo vừa nhận (tỉnh, có rơi đồ không) để báo.
 */
export function nhanThuongGiac(s: GameState, g: GiacBang | undefined): { tinh: TinhId; mon: boolean }[] {
  const v = s.vietNam;
  if (!g?.thuong.length || !v) return [];
  const nhan = v.nhan ?? [];
  const moi: { tinh: TinhId; mon: boolean }[] = [];
  for (const t of g.thuong) {
    const k = khoaThuong(t);
    if (nhan.includes(k)) continue;
    nhan.push(k);
    s.thuThach.huan += GIAC_CHUNG.huan;
    moi.push({ tinh: t.tinh, mon: !!roiDo(s, 'don', chapterOf(s)) });
  }
  v.nhan = nhan.slice(-NHAN_GIU);
  return moi;
}

/**
 * Nhận thưởng các tuần yêu quái bị hạ mà mình có đánh (`y.thuong`): mỗi tuần một lần huân công `TRU_YEU.huan` và một
 * món đồ như dẹp đồn. Tuần đã nhận ghi ở `VietNamState.nhanYeu`. Trả yêu quái vừa nhận (có rơi đồ không) để báo.
 */
export function nhanThuongYeu(s: GameState, y: YeuBang | undefined): { loai: YeuId; mon: boolean }[] {
  const v = s.vietNam;
  if (!y?.thuong.length || !v) return [];
  const nhan = v.nhanYeu ?? [];
  const moi: { loai: YeuId; mon: boolean }[] = [];
  for (const tuan of y.thuong) {
    if (nhan.includes(tuan)) continue;
    nhan.push(tuan);
    s.thuThach.huan += TRU_YEU.huan;
    moi.push({ loai: yeuTuan(tuan), mon: !!roiDo(s, 'don', chapterOf(s)) });
  }
  v.nhanYeu = nhan.slice(-NHAN_YEU_GIU);
  return moi;
}

/**
 * Hết kỳ thi đua: nhận kết quả kỳ trước (`nhanMua`: mỗi kỳ một lần, ghi lộc tỉnh cả kỳ này) rồi trao thưởng: huân
 * công và chừng ấy món đồ. Trả kết quả để dựng bảng hết kỳ, hay null khi chưa có gì để nhận.
 */
export function nhanThuongMua(s: GameState, t: MuaToi | null | undefined, now: number): (PhucTinh & { mon: number; huan: number }) | null {
  const r = nhanMua(s, t, now);
  if (!r) return null;
  s.thuThach.huan += r.huan;
  for (let i = 0; i < r.mon; i++) roiDo(s, 'don', chapterOf(s));
  return r;
}
