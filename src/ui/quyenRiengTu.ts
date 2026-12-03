// Chính sách quyền riêng tư và nhãn độ tuổi. Một nguồn chữ (`vi.quyenRiengTu`) cho hai chỗ: trang riêng
// `quyen-rieng-tu.html` (có địa chỉ để dán vào màn hình xin quyền của Google; lời đồng ý `dongYHtml` mở trang này) và
// bảng trong game mở từ Cài đặt. Chỉ nạp `vi.ts` (chỉ có kiểu) nên trang riêng nhẹ, không kéo theo luật chơi hay cảnh 3D.

import { vi } from '../text/vi';
import './quyenRiengTu.css';

/**
 * Số ngày máy chủ giữ dữ liệu trước khi tự xóa (hàm dọn ở `supabase/migrations/`). `quyenRiengTu.test.ts` canh khớp
 * migration: đổi hạn dọn thì sửa ở đây, chữ tự đổi theo.
 */
export const GIU = { tran: 30, banChup: 30, giac: 60, diemTinh: 120, luot: 1 } as const;

/** Trang riêng, cùng thư mục với trang game. */
export const TRANG_QRT = 'quyen-rieng-tu.html';

const T = vi.quyenRiengTu;

/** Nhãn độ tuổi. `gon`: chỉ ô 12+ và lời khuyến cáo (màn hình vào game); không thì kèm tên nhãn và lý do. */
export function nhanTuoiHtml(gon = false): string {
  const t = T.tuoi;
  const o = `<span class="nhan-tuoi" title="${t.ten}" aria-label="${t.ten}">${t.nhan}</span>`;
  if (gon) return `<div class="tuoi-gon">${o}<small>${t.khuyen}</small></div>`;
  return `<div class="tuoi-khoi">${o}<div><b>${t.ten}</b><small>${t.ly}</small><small>${t.khuyen}</small></div></div>`;
}

/** Thân chính sách: ngày cập nhật, lời mở, các mục. */
export function quyenRiengTuHtml(): string {
  const muc = T.muc(GIU)
    .map((m) => {
      const p = ('p' in m && m.p ? m.p : []).map((x) => `<p>${x}</p>`).join('');
      const ds = 'ds' in m && m.ds ? `<ul>${m.ds.map((x) => `<li>${x}</li>`).join('')}</ul>` : '';
      const chot = 'chot' in m && m.chot ? `<p>${m.chot}</p>` : '';
      const lh = 'lienHe' in m && m.lienHe ? `<p><a href="${T.lienHeUrl}" target="_blank" rel="noopener">${T.lienHeTen}</a></p>` : '';
      return `<section><h3>${m.h}</h3>${p}${ds}${chot}${lh}</section>`;
    })
    .join('');
  return `<div class="qrt"><p class="qrt-ngay">${T.capNhat}</p><p>${T.mo}</p>${muc}${nhanTuoiHtml()}</div>`;
}

/**
 * Lời đồng ý đặt dưới nút dùng tính năng trên mạng (tham gia Đấu thành, chọn tỉnh, gắn Google). Mở trang riêng ở thẻ
 * mới: dùng được ở mọi chỗ (màn hình vào game, bảng cột phải, Cài đặt) mà không phải đóng bảng đang mở.
 */
export function dongYHtml(): string {
  return `<p class="muted dong-y">${T.dongY} <a href="${TRANG_QRT}" target="_blank" rel="noopener">${T.title}</a>.</p>`;
}
