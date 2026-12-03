// Canh chính sách quyền riêng tư và nhãn độ tuổi: số ngày giữ dữ liệu ghi trong chính sách khớp hàm dọn của máy chủ,
// trang riêng có thật và được đóng gói, lời đồng ý và nhãn độ tuổi có ở những chỗ người chơi gửi dữ liệu đi.

import { afterEach, describe, expect, it, vi as vt } from 'vitest';
import { createInitialState } from '../game/game';
import type { TomTat } from '../game/manVao';
import { vi } from '../text/vi';
import { GIU, TRANG_QRT, dongYHtml, nhanTuoiHtml, quyenRiengTuHtml } from './quyenRiengTu';

const tho = (m: Record<string, unknown>) => m as Record<string, string>;
const MIG = tho(import.meta.glob('../../supabase/migrations/*.sql', { query: '?raw', import: 'default', eager: true }));
const GOC = tho(import.meta.glob(['../../quyen-rieng-tu.html', '../../vite.config.ts'], { query: '?raw', import: 'default', eager: true }));

/** Toàn bộ migration nối lại theo thứ tự tên tệp; hàm dọn viết lại ở migration sau thì lấy lần cuối. */
const SQL = Object.keys(MIG)
  .sort()
  .map((f) => MIG[f])
  .join('\n');

/** Số ngày của lần cuối `delete from public.<bảng> where <cột> < now() - interval 'n days'`. */
function hanNgay(bang: string): number {
  const all = [...SQL.matchAll(new RegExp(`delete from public\\.${bang} where \\w+ < now\\(\\) - interval '(\\d+) days?'`, 'g'))];
  expect(all.length, bang).toBeGreaterThan(0);
  return Number(all[all.length - 1][1]);
}

afterEach(() => {
  vt.unstubAllEnvs();
});

describe('số ngày giữ dữ liệu khớp máy chủ', () => {
  it('trận, bản chụp, lượt gọi, trận giặc chung và trừ yêu', () => {
    expect(hanNgay('tran')).toBe(GIU.tran);
    expect(hanNgay('ban_chup')).toBe(GIU.banChup);
    expect(hanNgay('luot_goi')).toBe(GIU.luot);
    expect(hanNgay('giac_tran')).toBe(GIU.giac);
    expect(hanNgay('yeu_tran')).toBe(GIU.giac);
  });

  it('điểm góp tỉnh (tính theo ngày Việt Nam)', () => {
    const all = [...SQL.matchAll(/delete from public\.tinh_diem where ngay < .*? - (\d+);/g)];
    expect(all.length).toBeGreaterThan(0);
    expect(Number(all[all.length - 1][1])).toBe(GIU.diemTinh);
  });

  it('tên dài 2–16 chữ như ràng buộc của bảng người chơi', () => {
    expect(SQL).toContain('char_length(ten) between 2 and 16');
    expect(quyenRiengTuHtml()).toContain('2–16 chữ');
  });
});

describe('nội dung chính sách', () => {
  it('đủ các mục, số ngày, lối liên hệ, nhãn độ tuổi', () => {
    const html = quyenRiengTuHtml();
    for (const m of vi.quyenRiengTu.muc(GIU)) expect(html).toContain(`<h3>${m.h}</h3>`);
    for (const n of Object.values(GIU)) expect(html).toContain(`${n} ngày`);
    expect(html).toContain(vi.quyenRiengTu.lienHeUrl);
    expect(html).toContain(vi.quyenRiengTu.capNhat);
    expect(html).toContain(vi.quyenRiengTu.tuoi.nhan);
    expect(html).toContain(vi.quyenRiengTu.tuoi.khuyen);
  });

  it('nhãn độ tuổi gọn có khuyến cáo 180 phút', () => {
    const gon = nhanTuoiHtml(true);
    expect(gon).toContain('12+');
    expect(gon).toContain('180 phút');
    expect(nhanTuoiHtml()).toContain(vi.quyenRiengTu.tuoi.ly);
  });
});

describe('trang riêng', () => {
  it('có tệp HTML ở gốc, được đóng gói, nạp đúng mã trang', () => {
    expect(GOC[`../../${TRANG_QRT}`]).toContain('/src/quyenRiengTuTrang.ts');
    expect(GOC['../../vite.config.ts']).toContain(`'${TRANG_QRT}'`);
  });

  it('lời đồng ý mở trang riêng ở thẻ mới', () => {
    expect(dongYHtml()).toContain(`href="${TRANG_QRT}"`);
    expect(dongYHtml()).toContain('target="_blank"');
  });
});

describe('lời đồng ý ở chỗ gửi dữ liệu đi', () => {
  const t = { moi: true, chapter: 1, dien: 1, dan: 0, vang: 0, hetTruyen: false, kinhDo: 'phongChau' } as unknown as TomTat;

  it('màn hình vào game: nhãn 12+, lối tới chính sách, lời đồng ý dưới nút Google', async () => {
    const mv = await import('./manVao');
    const html = mv.manVaoHtml(t, false);
    expect(html).toContain('nhan-tuoi');
    expect(html).toContain(`href="${TRANG_QRT}"`);
    const tk = mv.tkHtml(t, { google: null, lech: null, bao: null, loi: null, khac: false, ban: null }, false);
    expect(tk).toContain(vi.quyenRiengTu.dongY);
  });

  it('thẻ Đấu thật chưa tham gia: lời đồng ý dưới nút Tham gia', async () => {
    vt.stubEnv('VITE_SUPABASE_URL', 'https://thu.supabase.co');
    vt.stubEnv('VITE_SUPABASE_KEY', 'sb_publishable_thu');
    vt.resetModules();
    const dau = await import('./dauThanh');
    const s = createInitialState(0);
    // Dựng thẳng chỗ xem (newDauView vẽ bản đồ thu nhỏ bằng canvas, test không có DOM).
    const view = {
      mode: 'that',
      step: 'target',
      side: 'bac',
      army: { ...s.troops },
      that: { busy: null, loi: null, ten: '', foe: null, bo: [], lich: [], roiHoi: false, hang: null, hoi: null },
      target: 0,
      snap: null,
      map: '',
    } as unknown as Parameters<typeof dau.dauHtml>[1];
    const html = dau.dauHtml(s, view);
    expect(html).toContain(vi.quyenRiengTu.dongY);
  });
});
