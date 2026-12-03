// Mốc mở dời ra sau ở đợt 8 của bản rà soát (`moCu.ts`): bản đồ Việt Nam từ chương 3, nút Đấu thành từ Điện 5; bản lưu
// đã mở theo mốc cũ thì giữ.

import { describe, expect, it } from 'vitest';
import { dauThanhMo } from './dauThanh';
import { CH3_QUEST_START, DAU_THANH, VIET_NAM } from './defs';
import { createInitialState, place, type GameState } from './game';
import { nextHuongDan } from './huongDan';
import { MO_CU_INIT, giuMoCu, moCu } from './moCu';
import { edge, setDien } from './testmap';
import { vietNamMo } from './vietNam';

/** Kinh đô Điện cấp `dien`, có doanh trại ở góc vùng đất. */
function kinhDo(dien: number): GameState {
  const s = createInitialState(0);
  setDien(s, dien);
  s.resources = { gao: 50000, voOc: 50000, datDa: 50000, sat: 20000, go: 20000 };
  const r = place(s, 'doanhTrai', edge(dien, 1), edge(dien, 1));
  if (!r.ok) throw new Error(r.reason);
  return s;
}

describe('mốc mở dời ra sau (đợt 8)', () => {
  it('game mới: chỉ ghi khóa đã xét, không giữ gì; xét lại không đổi', () => {
    const s = createInitialState(0);
    giuMoCu(s);
    expect(s.hinted).toEqual([MO_CU_INIT]);
    giuMoCu(s);
    expect(s.hinted).toEqual([MO_CU_INIT]);
    // Có doanh trại, Điện 5 sau khi đã xét: không ghi thêm, mốc mới áp dụng.
    const k = kinhDo(VIET_NAM.dien);
    k.hinted = [MO_CU_INIT];
    giuMoCu(k);
    expect(moCu(k, 'vietNam')).toBe(false);
    expect(vietNamMo(k)).toBe(false);
  });

  it('bản đồ Việt Nam mở từ chương 3, Điện 5; bản lưu cũ đã ở Điện 5 thì giữ', () => {
    const s = kinhDo(VIET_NAM.dien);
    expect(vietNamMo(s)).toBe(false);
    s.questIndex = CH3_QUEST_START;
    expect(vietNamMo(s)).toBe(true);
    const cu = kinhDo(VIET_NAM.dien);
    giuMoCu(cu);
    expect(moCu(cu, 'vietNam')).toBe(true);
    expect(vietNamMo(cu)).toBe(true);
    // Đã chọn tỉnh thì cũng giữ.
    const chon = kinhDo(VIET_NAM.dien);
    chon.vietNam = { tinh: '12', chuc: null };
    expect(vietNamMo(chon)).toBe(true);
  });

  it('nút Đấu thành từ Điện 5 khi có doanh trại; bản lưu cũ có doanh trại thì giữ nút, hướng dẫn chờ tới Điện 5', () => {
    const s = kinhDo(DAU_THANH.unlockDien - 1);
    expect(dauThanhMo(s)).toBe(false);
    setDien(s, DAU_THANH.unlockDien);
    expect(dauThanhMo(s)).toBe(true);
    expect(dauThanhMo(createInitialState(0))).toBe(false);
    const cu = kinhDo(2);
    giuMoCu(cu);
    expect(dauThanhMo(cu)).toBe(true);
    const hd = (x: GameState) => {
      const seen: string[] = [];
      for (let id = nextHuongDan(x); id; id = nextHuongDan(x)) {
        seen.push(id);
        x.hinted = [...x.hinted, `hd:${id}`];
      }
      return seen;
    };
    expect(hd(cu)).not.toContain('dauThanh');
    setDien(cu, DAU_THANH.unlockDien);
    expect(hd(cu)).toContain('dauThanh');
  });
});
