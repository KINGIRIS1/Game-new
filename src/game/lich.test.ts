// Lịch: gom đồng hồ đang chạy (đợt 10 của bản rà soát; `lich.ts`).

import { describe, expect, it } from 'vitest';
import { CH2_QUEST_START, DA_BOSS_MS, GIAC_CHUNG, THAN_THU_NUOI, TRU_YEU, VIET_NAM } from './defs';
import { createInitialState, type GameState } from './game';
import { khoaLich, lichCua, type LichMuc } from './lich';
import { muaCon } from './vietNam';

/** 0 giờ thứ Hai 23/11/2026 giờ Việt Nam. */
const THU_HAI = Date.UTC(2026, 10, 22, 17);
const NGAY = 86_400_000;

const tim = (ds: LichMuc[], id: LichMuc['id']): LichMuc | undefined => ds.find((m) => m.id === id);

/** Chương 2, Gióng đã về: dã ngoại, thần thú mở. */
function chuong2(): GameState {
  const s = createInitialState(0);
  s.questIndex = CH2_QUEST_START;
  s.giong = { fed: 5, gear: { ngua: true, roi: true, giap: true }, whipBroken: true, restUntil: 0, ascended: false };
  return s;
}

describe('Lịch', () => {
  it('game mới chưa có đồng hồ nào', () => {
    expect(lichCua(createInitialState(0), THU_HAI)).toEqual([]);
  });

  it('giặc kinh đô: chờ trinh sát, sắp tới, đang đánh', () => {
    const s = createInitialState(0);
    s.clock = 1000;
    s.raid.nextAt = 61_000;
    expect(tim(lichCua(s, THU_HAI), 'giac')).toEqual({ id: 'giac', gio: 'choi', trang: 'cho', con: 60_000 });
    s.raid.phase = 'warning';
    s.raid.foe = 'han';
    s.raid.startsAt = 31_000;
    expect(tim(lichCua(s, THU_HAI), 'giac')).toEqual({ id: 'giac', gio: 'choi', trang: 'cho', con: 30_000, foe: 'han' });
    s.raid.phase = 'battle';
    expect(tim(lichCua(s, THU_HAI), 'giac')?.trang).toBe('dang');
  });

  it('Tết: hẹn rồi mở, đóng', () => {
    const s = createInitialState(0);
    s.clock = 5000;
    s.tet.nextAt = 65_000;
    expect(tim(lichCua(s, THU_HAI), 'tet')).toMatchObject({ trang: 'cho', con: 60_000 });
    s.tet.openUntil = 25_000;
    expect(tim(lichCua(s, THU_HAI), 'tet')).toMatchObject({ trang: 'dang', con: 20_000 });
  });

  it('thuyền buôn chỉ khi có bến', () => {
    const s = createInitialState(0);
    expect(tim(lichCua(s, THU_HAI), 'thuyen')).toBeUndefined();
    s.buildings.push({ id: 999, type: 'ben', x: 0, z: 0, level: 1, damaged: false } as GameState['buildings'][number]);
    s.merchant.nextAt = s.clock + 40_000;
    expect(tim(lichCua(s, THU_HAI), 'thuyen')).toMatchObject({ trang: 'cho', con: 40_000 });
    s.merchant.visit = { leavesAt: s.clock + 9000, offers: [] };
    expect(tim(lichCua(s, THU_HAI), 'thuyen')).toMatchObject({ trang: 'dang', con: 9000 });
  });

  it('bữa thần thú và boss dã ngoại khi dã ngoại mở', () => {
    const s = chuong2();
    let ds = lichCua(s, THU_HAI);
    expect(tim(ds, 'bua')).toMatchObject({ trang: 'san' });
    expect(tim(ds, 'boss')).toMatchObject({ trang: 'san', map: 1 });
    s.thanThu = { cap: {}, exp: {}, bua: THAN_THU_NUOI.buaMax - 1, buaMs: 1000, chon: null } as unknown as GameState['thanThu'];
    s.daNgoai.boss[0] = s.clock + DA_BOSS_MS;
    ds = lichCua(s, THU_HAI);
    expect(tim(ds, 'bua')).toMatchObject({ trang: 'cho', con: Math.ceil((THAN_THU_NUOI.buaMs - 1000) / 1000) * 1000 });
    expect(tim(ds, 'boss')).toMatchObject({ trang: 'cho', con: DA_BOSS_MS, map: 1 });
  });

  it('giặc đảo mỗi quần đảo một dòng', () => {
    const s = createInitialState(0);
    s.dao.hoangSa.sau = s.clock + 120_000;
    s.dao.truongSa.sau = s.clock + 300_000;
    const dao = lichCua(s, THU_HAI).filter((m) => m.id === 'dao');
    expect(dao.map(khoaLich)).toEqual(['dao:hoangSa', 'dao:truongSa']);
    expect(dao.map((m) => m.con)).toEqual([120_000, 300_000]);
  });

  it('giờ thật: giặc chung, Trừ yêu, kỳ thi đua, đổi chức theo tuần giờ Việt Nam', () => {
    const s = createInitialState(0);
    s.vietNam = { tinh: '12', chuc: 'nong', chucLuc: THU_HAI };
    // Thứ Hai 0 giờ: giặc chung tới sau `tuNgay` ngày, yêu quái sau `tuNgay` ngày.
    let ds = lichCua(s, THU_HAI);
    expect(tim(ds, 'giacChung')).toMatchObject({ gio: 'that', trang: 'cho', con: GIAC_CHUNG.tuNgay * NGAY });
    expect(tim(ds, 'yeu')).toMatchObject({ trang: 'cho', con: TRU_YEU.tuNgay * NGAY });
    expect(tim(ds, 'ky')).toMatchObject({ con: muaCon(THU_HAI) });
    expect(tim(ds, 'chuc')).toMatchObject({ con: VIET_NAM.doiChucMs });
    // Giữa tuần yêu quái: đang hiện, lui lúc `denNgay`.
    const giua = THU_HAI + TRU_YEU.tuNgay * NGAY + NGAY / 2;
    ds = lichCua(s, giua);
    expect(tim(ds, 'yeu')).toMatchObject({ trang: 'dang', con: THU_HAI + TRU_YEU.denNgay * NGAY - giua });
    // Thứ Bảy: giặc chung đang đánh tới hết Chủ nhật; yêu quái đã lui, hẹn thứ Ba tuần sau.
    const thuBay = THU_HAI + 5 * NGAY;
    ds = lichCua(s, thuBay);
    expect(tim(ds, 'giacChung')).toMatchObject({ trang: 'dang', con: 2 * NGAY });
    expect(tim(ds, 'yeu')).toMatchObject({ trang: 'cho', con: 2 * NGAY + TRU_YEU.tuNgay * NGAY });
    // Đổi chức xong thì thôi đếm.
    expect(tim(lichCua(s, THU_HAI + VIET_NAM.doiChucMs), 'chuc')).toBeUndefined();
  });

  it('chưa mở bản đồ Việt Nam thì không có dòng giờ thật của tỉnh', () => {
    const ds = lichCua(chuong2(), THU_HAI);
    for (const id of ['giacChung', 'yeu', 'ky', 'chuc'] as const) expect(tim(ds, id)).toBeUndefined();
  });
});
