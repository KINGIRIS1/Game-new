// Thưởng diệt đạo giặc chung, trừ được yêu quái và hết kỳ thi đua trao ở `thuongTinh.ts` (đợt 8 của bản rà soát, C4.4).

import { describe, expect, it } from 'vitest';
import { GIAC_CHUNG, TRU_YEU } from './defs';
import { createInitialState, type GameState } from './game';
import type { GiacBang } from './giacChung';
import { muaCua } from './vietNam';
import { yeuTuan, type YeuBang } from './truYeu';
import { nhanThuongGiac, nhanThuongMua, nhanThuongYeu } from './thuongTinh';

/** 0 giờ thứ Hai 23/11/2026 giờ Việt Nam. */
const THU_HAI = Date.UTC(2026, 10, 22, 17);
const TUAN = 7 * 86_400_000;

/** Kinh đô có tỉnh, đồ đã mở (Gióng đã về) để trận thắng rơi đồ. */
function kinhDo(doMo: boolean): GameState {
  const s = createInitialState(0);
  s.vietNam = { tinh: '12', chuc: 'nong' };
  if (doMo) s.giong = { fed: 5, gear: { ngua: true, roi: true, giap: true }, whipBroken: true, restUntil: 0, ascended: false };
  return s;
}

const bang = (thuong: GiacBang['thuong']): GiacBang => ({ tuan: 100, nhom: 'bac', dao: [], tranNay: 0, thuong });

describe('thưởng bản đồ Việt Nam', () => {
  it('diệt đạo giặc: mỗi đạo một lần huân công và một món đồ', () => {
    const s = kinhDo(true);
    const g = bang([
      { tuan: 99, tinh: '01' },
      { tuan: 100, tinh: '02' },
    ]);
    const moi = nhanThuongGiac(s, g);
    expect(moi).toEqual([
      { tinh: '01', mon: true },
      { tinh: '02', mon: true },
    ]);
    expect(s.thuThach.huan).toBe(2 * GIAC_CHUNG.huan);
    expect(s.trangBi.kho).toHaveLength(2);
    expect(s.vietNam!.nhan).toEqual(['99:01', '100:02']);
    // Nhận lại cùng bảng: không có gì.
    expect(nhanThuongGiac(s, g)).toEqual([]);
    expect(s.thuThach.huan).toBe(2 * GIAC_CHUNG.huan);
    // Chưa mở đồ thì vẫn có huân công, không có món.
    const chua = kinhDo(false);
    expect(nhanThuongGiac(chua, g).map((x) => x.mon)).toEqual([false, false]);
    expect(chua.thuThach.huan).toBe(2 * GIAC_CHUNG.huan);
    // Chưa chọn tỉnh, không có bảng: không có gì.
    expect(nhanThuongGiac(createInitialState(0), g)).toEqual([]);
    expect(nhanThuongGiac(s, undefined)).toEqual([]);
  });

  it('trừ được yêu quái: mỗi tuần một lần huân công và một món đồ', () => {
    const s = kinhDo(true);
    const y = { tuan: 100, loai: yeuTuan(100), mau: null, con: null, diet: null, tranNay: 0, thuong: [99, 100] } as YeuBang;
    expect(nhanThuongYeu(s, y)).toEqual([
      { loai: yeuTuan(99), mon: true },
      { loai: yeuTuan(100), mon: true },
    ]);
    expect(s.thuThach.huan).toBe(2 * TRU_YEU.huan);
    expect(s.trangBi.kho).toHaveLength(2);
    expect(s.vietNam!.nhanYeu).toEqual([99, 100]);
    // Nhận lại: không có gì; chưa chọn tỉnh hay không có bảng cũng vậy.
    expect(nhanThuongYeu(s, y)).toEqual([]);
    expect(s.thuThach.huan).toBe(2 * TRU_YEU.huan);
    expect(nhanThuongYeu(createInitialState(0), y)).toEqual([]);
    expect(nhanThuongYeu(s, undefined)).toEqual([]);
    // Chưa mở đồ thì vẫn có huân công, không có món.
    const chua = kinhDo(false);
    expect(nhanThuongYeu(chua, y).map((x) => x.mon)).toEqual([false, false]);
  });

  it('hết kỳ thi đua: mỗi kỳ một lần huân công và số món theo hạng', () => {
    const s = kinhDo(true);
    const now = THU_HAI + 3 * TUAN;
    const kq = { mua: muaCua(now) - 1, tinh: '12' as const, hang: 2, diem: 900, diet: false, cua: 40 };
    const r = nhanThuongMua(s, kq, now);
    expect(r).not.toBeNull();
    expect(r!.huan).toBeGreaterThan(0);
    expect(s.thuThach.huan).toBe(r!.huan);
    expect(s.trangBi.kho).toHaveLength(r!.mon);
    expect(nhanThuongMua(s, kq, now)).toBeNull();
    expect(s.thuThach.huan).toBe(r!.huan);
  });
});
