// Canh Sổ Lạc hầu (đợt 5 của bản rà soát): mọi lời Lạc hầu chung một nguồn, mỗi lời nói một lần, lời đã có chỉ tay
// nói thay thì im, map dã ngoại báo map cao nhất, sổ suy từ thứ tự `hinted` (mới nhất trước), mọi lời có chữ, hàng đợi
// hiện từng lời.

import { describe, expect, it } from 'vitest';
import { CH2_QUEST_START, DA_CAP, NEW_HINTS, NU_TUONG_IDS, THAN_THU_IDS } from './defs';
import { daoKhoa } from './dao';
import { createInitialState, type GameState } from './game';
import { markHuongDan } from './huongDan';
import { ghiLoi, imLang, laLoi, loiKe, MAP_BAO, soLoi, type Loi } from './lacHau';
import { nuKhoa } from './nuTuong';
import { BAI_HINT } from './campaign';
import { GANH_HINT } from './vanChuyen';
import { docMs, gonLoi, HangLoi, loiLacHau } from '../ui/lacHau';

/** Kinh đô chương 2 có Gióng về: trang bị, dã ngoại, chim Lạc cùng mở. */
function chuong2(): GameState {
  const s = createInitialState(0);
  s.questIndex = CH2_QUEST_START;
  s.giong = { fed: 5, gear: { ngua: true, roi: true, giap: true }, whipBroken: true, restUntil: 0, ascended: false };
  return s;
}

/** Nói hết các lời đang tới lúc, trả khóa theo thứ tự đã nói. */
function noiHet(s: GameState): Loi[] {
  const noi: Loi[] = [];
  for (let l = loiKe(s); l; l = loiKe(s)) {
    ghiLoi(s, l);
    noi.push(l);
    expect(noi.length).toBeLessThan(60);
  }
  return noi;
}

describe('Sổ Lạc hầu', () => {
  it('game mới: sổ trống; lời đầu tiên là nhà thợ hồ (mở từ đầu), nói rồi thì thôi', () => {
    const s = createInitialState(0);
    expect(soLoi(s)).toEqual([]);
    expect(noiHet(s).map((l) => l.khoa)).toEqual(['thoHo']);
    expect(soLoi(s)).toEqual(['thoHo']);
  });

  it('mỗi lời nói một lần; sổ ghi theo thứ tự đã nói, mới nhất trước, bỏ khóa chỉ tay', () => {
    const s = chuong2();
    const noi = noiHet(s).map((l) => l.khoa);
    expect(noi).toContain('daNgoai');
    expect(noi).toContain('thanThu_thuLac');
    expect(new Set(noi).size).toBe(noi.length);
    expect(loiKe(s)).toBeNull();
    s.hinted = [...s.hinted, 'hd:init', 'hd:daNgoai'];
    expect(soLoi(s)).toEqual([...noi].reverse());
  });

  it('lời đã có chỉ tay nói thay (dã ngoại, chim Lạc) thì chỉ ghi sổ: bật chỉ tay, hay mục chỉ tay ấy đã chỉ', () => {
    const s = chuong2();
    const da = noiHet(s).find((l) => l.khoa === 'daNgoai')!;
    expect(da.chiTay).toBe('daNgoai');
    expect(imLang(s, da, true)).toBe(true);
    expect(imLang(s, da, false)).toBe(false);
    markHuongDan(s, 'daNgoai');
    expect(imLang(s, da, false)).toBe(true);
    // Lời không có chỉ tay nói thay thì luôn hiện.
    expect(imLang(s, { khoa: 'cayDa' }, true)).toBe(false);
  });

  it('map dã ngoại: sang được nhiều map một lúc thì báo map cao nhất, các map thấp hơn ghi kèm', () => {
    const s = chuong2();
    noiHet(s);
    s.daNgoai.cap = DA_CAP.tran;
    s.daNgoai.xa = 8;
    const l = loiKe(s)!;
    expect(l.khoa).toBe('daNgoai8');
    expect(l.kem).toEqual(['daNgoai6', 'daNgoai7']);
    ghiLoi(s, l);
    expect(loiKe(s)).toBeNull();
    // Lời nói thật (map cao nhất) đứng trên cùng Sổ, khóa kèm xếp sau.
    expect(soLoi(s).slice(0, 3)).toEqual(['daNgoai8', 'daNgoai7', 'daNgoai6']);
  });

  it('mọi lời có chữ; khóa chỉ tay, khóa khác không phải lời Lạc hầu', () => {
    const khoa = [
      ...NEW_HINTS,
      ...NU_TUONG_IDS.map(nuKhoa),
      daoKhoa('mo'),
      daoKhoa('maVien'),
      ...MAP_BAO.map((id) => `daNgoai${id}`),
      ...THAN_THU_IDS.map((k) => `thanThu_${k}`),
      'cayDa',
      'trangBi',
      'lienKet',
      'daNgoai',
      'loiDai',
      GANH_HINT,
      BAI_HINT,
    ];
    for (const k of khoa) {
      expect(laLoi(k), k).toBe(true);
      expect(loiLacHau(k), k).toBeTruthy();
    }
    for (const k of ['hd:init', 'hd:daNgoai', 'daNgoai3', 'ketChuong1']) {
      expect(laLoi(k), k).toBe(false);
      expect(loiLacHau(k), k).toBeNull();
    }
  });

  it('khung lời, sổ bỏ lời dẫn "Lạc hầu" ở đầu câu (khung đã ghi tên Lạc hầu)', () => {
    expect(gonLoi('📜 Lạc hầu: Tâu bệ hạ, có giặc.')).toBe('Tâu bệ hạ, có giặc.');
    expect(gonLoi('Lạc hầu tâu: chim Lạc đã về!')).toBe('Chim Lạc đã về!');
    expect(gonLoi('Tướng vừa được một món đồ!')).toBe('Tướng vừa được một món đồ!');
    expect(gonLoi('📜 Sao Mai: Trạm trưởng ơi, có giặc.')).toBe('Trạm trưởng ơi, có giặc.');
    expect(gonLoi('Sao Mai báo: chim Lạc máy đã về!')).toBe('Chim Lạc máy đã về!');
  });

  it('hàng đợi hiện từng lời: đọc xong hay chạm Đã rõ mới tới lời kế; không rảnh thì ẩn, đồng hồ đọc đứng lại', () => {
    const h = new HangLoi();
    h.them('cayDa');
    h.them('trangBi');
    h.them('cayDa');
    h.them('hd:daNgoai');
    expect(h.conLai).toBe(2);
    expect(h.buoc(16, false)).toBeNull();
    expect(h.buoc(16, true)).toEqual({ khoa: 'cayDa', thu: 1, tong: 2 });
    const doc = docMs(gonLoi(loiLacHau('cayDa')!));
    expect(h.buoc(doc - 100, true)?.khoa).toBe('cayDa');
    // Có bảng, có trận: ẩn, đồng hồ đứng; rảnh lại thì lời cũ hiện tiếp phần còn lại.
    expect(h.buoc(60_000, false)).toBeNull();
    expect(h.buoc(50, true)?.khoa).toBe('cayDa');
    expect(h.buoc(100, true)).toEqual({ khoa: 'trangBi', thu: 2, tong: 2 });
    h.xong();
    expect(h.buoc(16, true)).toBeNull();
    expect(h.conLai).toBe(0);
    // Lượt mới đếm lại từ 1.
    h.them('lienKet');
    expect(h.buoc(16, true)).toEqual({ khoa: 'lienKet', thu: 1, tong: 1 });
  });

  it('hàng đợi báo đúng lúc lời bắt đầu hiện (lúc ấy mới ghi sổ), mỗi lời một lần; chạm Đã rõ lúc hết hàng thì lượt sau đếm lại', () => {
    const h = new HangLoi();
    const hien: string[] = [];
    h.hien = (k) => hien.push(k);
    h.them('cayDa');
    h.them('trangBi');
    // Chưa rảnh: còn chờ, chưa hiện, chưa báo (tải lại game lúc này thì lời vẫn chưa ghi sổ).
    h.buoc(16, false);
    expect(hien).toEqual([]);
    h.buoc(16, true);
    h.buoc(16, true);
    expect(hien).toEqual(['cayDa']);
    h.xong();
    h.buoc(16, true);
    expect(hien).toEqual(['cayDa', 'trangBi']);
    // Chạm Đã rõ rồi mở bảng ngay (không rảnh): lời sau vẫn là 1/1.
    h.xong();
    h.buoc(16, false);
    h.them('lienKet');
    expect(h.buoc(16, true)).toEqual({ khoa: 'lienKet', thu: 1, tong: 1 });
    // Thay bản lưu: bỏ cả hàng, không báo gì thêm.
    h.them('loiDai');
    h.bo();
    expect(h.conLai).toBe(0);
    expect(h.buoc(16, true)).toBeNull();
    expect(hien).toEqual(['cayDa', 'trangBi', 'lienKet']);
  });
});
