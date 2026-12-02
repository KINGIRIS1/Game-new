// Trừ yêu: yêu quái cổ tích đánh chung cả nước (bản đồ Việt Nam; `docs/thiet-ke.md` mục Kế hoạch: Trừ yêu, công
// trình tỉnh, kiểu đánh giặc chung mới).
//
// Mỗi tuần một yêu quái (tính thuần từ số tuần, máy khách và máy chủ ra y hệt) hiện ra từ thứ Ba tới hết thứ Năm giờ
// Việt Nam; thứ Hai bảng báo trước. Cả nước chung một thanh máu máy chủ giữ (`yeu_quai`). Mỗi trận là trận ngoài bãi
// tất định dựng từ bản chụp kinh đô người đánh như giặc chung (`setupGiac`), chạy bằng cùng bộ chạy trận (`beginGiac`,
// `pushGiac`, `stepGiac`, `simulateGiac`); yêu quái có ba pha (`stepYeu` ở `battle.ts`). Sát thương tính trên máu chính
// con yêu, không tính quái con nó gọi ra.

import { baiOf } from './baiChien';
import { yeuOf, type Battle, type FieldSetup } from './battle';
import { ttChup, tuongChup, type Snapshot } from './dauThanh';
import { TRU_YEU, YEU_QUAI, type Chapter, type YeuId } from './defs';
import { thuCua, type QuanGiac } from './giacChung';
import { TUAN_MS, tuanCua } from './loiDai';
import type { ChucId } from './vietNam';

/** Các yêu quái theo lượt tuần. */
export const YEU_IDS: readonly YeuId[] = ['chanTinh', 'daiBang', 'nguTinh', 'hoLy', 'mocTinh'];

/** Lệch cho tuần bắt đầu 0 giờ thứ Hai giờ Việt Nam (như `tuanCua`). */
const TUAN_LECH = 7 * 3_600_000 + 3 * 86_400_000;
const NGAY_MS = 86_400_000;

/** Yêu quái của tuần `tuan`. */
export const yeuTuan = (tuan: number): YeuId => YEU_IDS[((tuan % YEU_IDS.length) + YEU_IDS.length) % YEU_IDS.length];

/** Lúc yêu quái tuần `tuan` hiện ra: 0 giờ thứ `tuNgay` giờ Việt Nam. */
export const yeuToiLuc = (tuan: number): number => tuan * TUAN_MS - TUAN_LECH + TRU_YEU.tuNgay * NGAY_MS;

/** Lúc yêu quái tuần `tuan` lui đi: 0 giờ thứ `denNgay`. */
export const yeuRutLuc = (tuan: number): number => tuan * TUAN_MS - TUAN_LECH + TRU_YEU.denNgay * NGAY_MS;

/** Yêu quái đang hiện lúc `now` (số tuần), không thì null. */
export function yeuDangDanh(now: number): number | null {
  const thu = thuCua(now);
  return thu >= TRU_YEU.tuNgay && thu < TRU_YEU.denNgay ? tuanCua(now) : null;
}

/** Máu chung cả nước theo số người có điểm tỉnh tuần trước. */
export const mauYeu = (nguoi: number): number => Math.max(TRU_YEU.nguoiMin, Math.max(0, Math.floor(nguoi))) * TRU_YEU.mauNguoi;

/** Hệ số sát thương theo chức: Bồ chính quân nhân `heChuc`, chức khác như thường. */
export const heYeu = (chuc: ChucId | null): number => (chuc === 'quan' ? TRU_YEU.heChuc : 1);

/** Kiểm loại yêu quái nhận từ ngoài. */
export const laYeu = (id: unknown): id is YeuId => typeof id === 'string' && (YEU_IDS as readonly string[]).includes(id);

/**
 * Dựng trận Trừ yêu từ bản chụp người đánh, quân mang đi, loại yêu quái và hạt giống: quân, tướng, Đền, binh khí,
 * huân công như giặc chung; yêu quái đứng hàng hậu, quái hộ đứng trước; máu theo chương (`TRU_YEU.he`).
 */
export function setupYeu(snap: Snapshot, quan: QuanGiac, loai: YeuId, seed: number): FieldSetup {
  const def = YEU_QUAI[loai];
  const tuong = tuongChup(snap);
  // Tướng hợp truyện đã về (Thạch Sanh, Lạc Long Quân) theo trận làm tướng thứ ba.
  const khac = ttChup(snap, def.khac);
  return {
    id: seed >>> 0,
    stage: 0,
    enemies: { ...def.ho, [loai]: 1 },
    hpScale: heTran(loai, snap.chapter),
    army: { ...quan.army },
    rows: { ...quan.rows },
    hero: tuong[0] ?? null,
    hero2: tuong[1] ?? null,
    ...(khac ? { heroThem: [khac] } : {}),
    bonus: snap.bonus,
    arms: { ...snap.arms },
    huan: { ...snap.huan },
    bai: baiOf(def.nen, snap.chapter),
    yeu: loai,
  };
}

/** Hệ số máu yêu quái `loai` và quái hộ ở trận của người chơi chương `ch`. */
export const heTran = (loai: YeuId, ch: Chapter): number => TRU_YEU.he[ch] * (YEU_QUAI[loai].he?.[ch] ?? 1);

/** Phần máu chính con yêu đã hạ (0–1); quái con không tính. */
export function phanYeu(b: Battle): number {
  const f = yeuOf(b);
  if (!f || f.maxHp <= 0) return 0;
  return Math.min(1, Math.max(0, (f.maxHp - Math.max(0, f.hp)) / f.maxHp));
}

// ---------- Dữ liệu máy chủ trả ----------

/** Phần Trừ yêu trong bảng tỉnh máy chủ trả. */
export interface YeuBang {
  tuan: number;
  loai: YeuId;
  /** Máu chung, máu còn, lúc bị hạ: chỉ có khi yêu quái đang hiện (từ thứ Ba); thứ Hai thì null. */
  mau: number | null;
  con: number | null;
  diet: number | null;
  /** Số trận hôm nay của mình (đăng nhập mới có). */
  tranNay: number;
  /** Các tuần yêu quái bị hạ mà mình có đánh (hai tuần gần đây), để nhận thưởng một lần. */
  thuong: number[];
  /**
   * Danh hiệu "Trừ yêu": người hạ nhiều máu yêu nhất tỉnh mình tuần này (`nay`) và tuần trước (`truoc`); `toi` là chính
   * mình; `ten` null khi người ấy chưa đặt tên Đấu thành. Chưa đăng nhập, chưa chọn tỉnh thì null.
   */
  trum?: { nay: YeuTrum | null; truoc: YeuTrum | null } | null;
}

/** Người giữ danh hiệu "Trừ yêu" một tuần ở một tỉnh. */
export interface YeuTrum {
  ten: string | null;
  sat: number;
  toi: boolean;
}
