// Chuẩn độ khó Lôi đài (docs/thiet-ke.md mục Kế hoạch: Lôi đài Phong Châu, và mục liên kết tướng, kiểu trận Lôi đài):
// đội và đồ của người chơi chuẩn, đánh một tầng bằng Tự đánh, tìm ngưỡng thua theo hệ số tầng. Dùng chung cho
// `loiDai.test.ts`, `lienKet.test.ts` và `scripts/tim-loi-he.mjs` (tìm lại `LOI_HE`). Không dùng trong game.

import { LOI_DAI, LOI_HE } from './defs';
import { chuongTang, doiTang, kieuTang, laMoc, taoTran, tuDanhHet, type LoiSetup, type LoiTran, type LoiTuong } from './loiDai';
import type { ChiSoDo } from './trangBi';

/**
 * Đội của người chơi thường ở từng chương: ba tướng truyện mới về nhất. Lôi đài mở khi đủ ba tướng (đầu chương 2), nên
 * tầng chương 1 cũng đánh với Sơn Tinh.
 */
export const DOI_THUONG: Record<number, LoiTuong[]> = {
  1: ['lacTuong', 'giong', 'sonTinh'],
  2: ['lacTuong', 'giong', 'sonTinh'],
  3: ['giong', 'sonTinh', 'anDuong'],
  4: ['sonTinh', 'anDuong', 'caoLo'],
  5: ['caoLo', 'trungTrac', 'trungNhi'],
};

/**
 * Đội chuẩn ở tầng Thử tài (một đấu một, tầng 49 hai đấu hai): người mạnh nhất của đội thường chương ấy (đo bằng
 * ngưỡng thua đánh một mình với đồ vừa, `node scripts/tim-loi-he.mjs i9`).
 */
export const DOI_THU_TAI: Record<number, LoiTuong[]> = {
  9: ['sonTinh'],
  19: ['giong'],
  29: ['giong'],
  39: ['sonTinh'],
  49: ['caoLo', 'trungNhi'],
};

/** Đội chuẩn lên tầng `tang` (không kể đồ). */
export const doiMacDinh = (tang: number): LoiTuong[] => (kieuTang(tang) === 'thuTai' ? DOI_THU_TAI[tang] : DOI_THUONG[chuongTang(tang)]);

/**
 * Người chơi chuẩn theo chương `c` của tầng: đồ vừa (chừng bốn món phẩm giữa của chương, cường hóa lưng chừng) và đồ tốt
 * (gần hết mức của chương: bốn món phẩm cao nhất, cường hóa gần kịch).
 */
export const DO_VUA = (c: number): ChiSoDo => ({ mau: 0.05 + 0.05 * c, danh: 0.05 + 0.05 * c, toc: 0.03 * c, uy: 0.06 * c, giap: 0.02 * c, hoi: 0.02 * c });
export const DO_TOT = (c: number): ChiSoDo => ({ mau: 0.07 + 0.07 * c, danh: 0.07 + 0.07 * c, toc: 0.05 * c, uy: 0.08 * c, giap: 0.04 * c, hoi: 0.04 * c });

export type CoDo = 'khong' | 'vua' | 'tot';

/** Đội chuẩn lên tầng `tang` với đồ `coDo`; `them` đổi đồ từng người (vd. cộng liên kết). */
export function doiChuan(tang: number, coDo: CoDo, them?: (kind: LoiTuong, d: ChiSoDo | undefined) => ChiSoDo | undefined): LoiSetup[] {
  const c = chuongTang(tang);
  return doiMacDinh(tang).map((kind) => {
    const goc = coDo === 'khong' ? undefined : coDo === 'vua' ? DO_VUA(c) : DO_TOT(c);
    const d = them ? them(kind, goc) : goc;
    return { kind, ...(d ? { do: d } : {}) };
  });
}

/** Đội chuẩn đánh tầng `tang` (Tự đánh, không thần thú) ở bậc khó `bac`. Trả trận đã xong. */
export function danhTang(tang: number, coDo: CoDo, bac = 0, them?: Parameters<typeof doiChuan>[2]): LoiTran {
  const may = doiTang(tang, bac);
  const b = taoTran(tang, doiChuan(tang, coDo, them), may.doi, null, may.thu);
  tuDanhHet(b);
  return b;
}

/** Đánh tầng `tang` với hệ số tầng tạm là `he` (trả lại hệ số cũ sau khi đánh). */
export function danhVoiHe(tang: number, he: number, coDo: CoDo, them?: Parameters<typeof doiChuan>[2]): LoiTran {
  const cu = LOI_HE[tang - 1];
  LOI_HE[tang - 1] = he;
  try {
    return danhTang(tang, coDo, 0, them);
  } finally {
    LOI_HE[tang - 1] = cu;
  }
}

/**
 * Ngưỡng thua của đội chuẩn ở tầng `tang`: quét hệ số tầng từ `tu` tới `toi` mỗi bước `buoc`, lấy hệ số thắng cao nhất
 * cộng một bước (trận tất định nhưng không đơn điệu: có thể thua ở hệ số thấp hơn mà thắng ở hệ số cao hơn).
 */
export function nguongThua(tang: number, coDo: CoDo, o: { tu?: number; toi?: number; buoc?: number; them?: Parameters<typeof doiChuan>[2] } = {}): number {
  const tu = o.tu ?? 0.4;
  const toi = o.toi ?? 4;
  const buoc = o.buoc ?? 0.01;
  let thang = tu - buoc;
  for (let k = 0; tu + k * buoc <= toi + 1e-9; k++) {
    const he = Math.round((tu + k * buoc) * 100) / 100;
    if (danhVoiHe(tang, he, coDo, o.them).kq === 'thang') thang = he;
  }
  return Math.round((thang + buoc) * 100) / 100;
}

/** Phần ngưỡng thua của đồ vừa lấy làm hệ số tầng thường thứ `i` (1–9) trong chương: (62 + 3,7 × i)%. */
export const phanTang = (i: number): number => 0.62 + 0.037 * i;

/**
 * Hệ số đề nghị cho tầng `tang`: tầng thường lấy `phanTang` ngưỡng thua của đồ vừa; tầng mốc lấy trung bình nhân ngưỡng
 * thua của đồ vừa (`vua`) và đồ tốt (`tot`), nâng lên trên ngưỡng của đồ vừa có liên kết `lk` nếu có.
 */
export function heDeNghi(tang: number, nguong: { vua: number; tot?: number; lk?: number }): number {
  const r2 = (x: number) => Math.round(x * 100) / 100;
  if (!laMoc(tang)) return r2(phanTang(((tang - 1) % LOI_DAI.moiChuong) + 1) * nguong.vua);
  const day = Math.max(nguong.vua, nguong.lk ?? 0);
  return r2(Math.sqrt(day * (nguong.tot ?? day)));
}

/** Kiểu tầng và ngưỡng, dùng để in bảng. */
export function moTaTang(tang: number): string {
  return `${tang} (${kieuTang(tang)})`;
}
