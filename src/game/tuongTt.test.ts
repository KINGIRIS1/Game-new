// Sáu tướng truyền thuyết (docs/thiet-ke.md mục Kế hoạch: liên kết tướng, kiểu trận Lôi đài, tướng truyền thuyết, phần
// C): Thạch Sanh, Cô Tấm, Chử Đồng Tử, Mẫu Liễu Hạnh, Lạc Long Quân, Âu Cơ về khi thắng tầng Thử tài của Lôi đài lần
// đầu (tầng 9, 19, 29, 39 một đấu một, tầng 49 hai đấu hai), đánh ở dã ngoại và Lôi đài, không nhận doanh, không ra
// phó bản, Đấu thành. Bộ đồ của họ chỉ rơi ở Lôi đài từ tầng Thử tài của họ khi họ đã về.

import { describe, expect, it } from 'vitest';
import { bodyRadius, isAlive, useSkill, type Battle } from './battle';
import {
  BO_TT,
  CH2_QUEST_START,
  CH5_QUEST_START,
  CHIM_VANG_ANH,
  DAN_THAN,
  DIET_NGU,
  GAY_THAN,
  GEAR_IDS,
  GIFT_IDS,
  GIONG_FEED,
  QUAT_TIEN,
  TRAM_TRUNG,
  TT_TANG,
  TUONG_TT_IDS,
  type BoDo,
  type Chapter,
} from './defs';
import { datDoi, moMap, tuongCo } from './daNgoai';
import { boCuc, sdCan } from './daNgoaiMap';
import { stepDa } from './daNgoaiTran';
import { generals, tuongJoined } from './doanhTrai';
import { makeSnapshot, validateSnapshot } from './dauThanh';
import { createInitialState, type GameState } from './game';
import { lienKetBat } from './lienKet';
import {
  datDoiLoi,
  datDoiThu,
  doiLoi,
  doiTang,
  kieuTang,
  moTran,
  ra,
  soNguoi,
  taoTran,
  thuTaiVe,
  toiLuot,
  tranXem,
  tuongLoi,
  tuongThuTai,
  xongTran,
  type LoiTran,
} from './loiDai';
import { deserialize, serialize } from './save';
import { heroesFor } from './son';
import { markStory, pendingStory } from './story';
import { boRoi, kiemMon, rutMon } from './trangBi';
import { ttVe } from './tuongTt';

const CHUONG: Chapter[] = [1, 2, 3, 4, 5];

/** Bản lưu đã có Gióng và Sơn Tinh (Lôi đài mở), đang ở chương `c` (2 hay 5). */
function coLoi(c: 2 | 5 = 2): GameState {
  const s = createInitialState(0);
  s.giong.fed = GIONG_FEED.length;
  for (const g of GEAR_IDS) s.giong.gear[g] = true;
  s.questIndex = c === 5 ? CH5_QUEST_START : CH2_QUEST_START;
  for (const g of GIFT_IDS) s.son.gifts[g] = true;
  return s;
}

/** Đã qua tới tầng ngay dưới `tang` tuần này. */
function toiTang(s: GameState, tang: number): void {
  s.loiDai = { tang: tang - 1, doi: [], thu: null, tuDanh: false, nhanh: false };
}

/** Trận tầng `tang` đánh xong theo kết quả `kq` (hạ hết người bên kia). */
function xong(b: LoiTran, kq: 'thang' | 'thua'): LoiTran {
  for (const u of b.units) if (u.phe === (kq === 'thang' ? 1 : 0)) u.nga = true;
  b.kq = kq;
  return b;
}

describe('Thử tài: tầng thứ 9 mỗi chương', () => {
  it('tầng 9, 19, 29, 39 một đấu một, tầng 49 hai đấu hai; đội máy là chính tướng truyền thuyết', () => {
    expect([9, 19, 29, 39, 49].map(kieuTang)).toEqual(Array(5).fill('thuTai'));
    expect(tuongThuTai(9)).toEqual(['thachSanh']);
    expect(tuongThuTai(19)).toEqual(['coTam']);
    expect(tuongThuTai(29)).toEqual(['chuDongTu']);
    expect(tuongThuTai(39)).toEqual(['lieuHanh']);
    expect(tuongThuTai(49)).toEqual(['lacLongQuan', 'auCo']);
    expect([9, 19, 29, 39, 49].map(soNguoi)).toEqual([1, 1, 1, 1, 2]);
    expect(soNguoi(8)).toBe(3);
    for (const k of TUONG_TT_IDS) expect(tuongThuTai(TT_TANG[k])).toContain(k);
    expect(doiTang(49).doi.map((d) => d.kind)).toEqual(['lacLongQuan', 'auCo']);
  });

  it('một người đứng giữa, hai người đứng hai bên', () => {
    const b = taoTran(9, [{ kind: 'giong' }, { kind: 'sonTinh' }], [{ kind: 'thachSanh' }]);
    expect(b.units.map((u) => [u.kind, u.cho])).toEqual([
      ['giong', 1],
      ['thachSanh', 1],
    ]);
    const c = taoTran(49, [{ kind: 'giong' }, { kind: 'sonTinh' }, { kind: 'lacTuong' }], doiTang(49).doi);
    expect(c.units.map((u) => [u.phe, u.cho])).toEqual([
      [0, 0],
      [0, 2],
      [1, 0],
      [1, 2],
    ]);
  });

  it('đội Thử tài: lấy người đầu đội thường, chọn riêng không đổi đội thường; mở trận ghi đội Thử tài', () => {
    const s = coLoi();
    expect(datDoiLoi(s, ['sonTinh', 'giong', 'lacTuong']).ok).toBe(true);
    expect(doiLoi(s, 9)).toEqual(['sonTinh']);
    expect(doiLoi(s, 8)).toEqual(['sonTinh', 'giong', 'lacTuong']);
    expect(datDoiThu(s, ['giong']).ok).toBe(true);
    expect(doiLoi(s, 9)).toEqual(['giong']);
    expect(doiLoi(s)).toEqual(['sonTinh', 'giong', 'lacTuong']);
    expect(datDoiThu(s, ['giong', 'sonTinh', 'lacTuong']).ok).toBe(false);
    toiTang(s, 9);
    s.loiDai!.doi = ['sonTinh', 'giong', 'lacTuong'];
    s.loiDai!.doiThu = ['giong'];
    const r = moTran(s, 9);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.units.filter((u) => u.phe === 0).map((u) => u.kind)).toEqual(['giong']);
    expect(s.loiDai!.doi).toEqual(['sonTinh', 'giong', 'lacTuong']);
  });

  it('bản lưu: đội Thử tài sai dạng thì bỏ cả phần lôi đài, tướng đã về vẫn còn', () => {
    const s = coLoi();
    toiTang(s, 9);
    s.loiDai!.doiThu = ['giong'];
    s.truyenThuyet = { ve: ['thachSanh'] };
    const ok = deserialize(serialize(s))!;
    expect(ok.loiDai?.doiThu).toEqual(['giong']);
    const hong = JSON.parse(serialize(s));
    hong.loiDai.doiThu = ['giong', 'sonTinh', 'lacTuong'];
    const bo = deserialize(JSON.stringify(hong))!;
    expect(bo.loiDai).toBeUndefined();
    expect(bo.truyenThuyet).toEqual({ ve: ['thachSanh'] });
    hong.truyenThuyet = { ve: ['thachSanh', 'thachSanh'] };
    expect(deserialize(JSON.stringify(hong))!.truyenThuyet).toBeUndefined();
  });
});

describe('Tướng truyền thuyết về khi thắng Thử tài lần đầu', () => {
  it('thắng tầng 9 thì Thạch Sanh về, kể truyện một lần; thua thì chưa', () => {
    const s = coLoi();
    toiTang(s, 9);
    expect(ttVe(s, 'thachSanh')).toBe(false);
    expect(xongTran(s, xong(tranXem(s, 9), 'thua'))).toBeNull();
    expect(ttVe(s, 'thachSanh')).toBe(false);
    const th = xongTran(s, xong(tranXem(s, 9), 'thang'))!;
    expect(th.ve).toEqual(['thachSanh']);
    expect(th.sat).toBeGreaterThan(0);
    expect(ttVe(s, 'thachSanh')).toBe(true);
    expect(tuongJoined(s, 'thachSanh')).toBe(true);
    expect(tuongLoi(s)).toContain('thachSanh');
    expect(tuongCo(s)).toContain('thachSanh');
    for (let id = pendingStory(s); id && id !== 'thachSanh'; id = pendingStory(s)) markStory(s, id);
    expect(pendingStory(s)).toBe('thachSanh');
    markStory(s, 'thachSanh');
    expect(pendingStory(s)).toBeNull();
    // Thắng lại không về thêm lần nữa.
    expect(thuTaiVe(s, xong(tranXem(s, 9), 'thang'))).toEqual([]);
    expect(s.truyenThuyet!.ve).toEqual(['thachSanh']);
  });

  it('đánh lại tầng đã qua trong tuần (bản lưu từ trước khi có Thử tài) vẫn về, không có thưởng', () => {
    const s = coLoi();
    toiTang(s, 12);
    const th = xongTran(s, xong(tranXem(s, 9), 'thang'))!;
    expect(th).toEqual({ sat: 0, roi: null, ve: ['thachSanh'] });
  });

  it('tầng 49: Lạc Long Quân và Âu Cơ cùng về, một đoạn truyện', () => {
    const s = coLoi(5);
    toiTang(s, 49);
    s.loiDai!.doi = ['trungNhi', 'trungTrac', 'giong'];
    const r = moTran(s, 49);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.units.filter((u) => u.phe === 0).map((u) => u.kind)).toEqual(['trungNhi', 'trungTrac']);
    expect(xongTran(s, xong(r.value, 'thang'))!.ve).toEqual(['lacLongQuan', 'auCo']);
    for (let id = pendingStory(s); id && id !== 'lacLongQuan'; id = pendingStory(s)) markStory(s, id);
    expect(pendingStory(s)).toBe('lacLongQuan');
  });

  it('không nhận doanh, không ra phó bản, giữ kinh đô, Đấu thành', () => {
    const s = coLoi(5);
    s.truyenThuyet = { ve: [...TUONG_TT_IDS] };
    for (const k of TUONG_TT_IDS) {
      expect(generals(s)).not.toContain(k);
      for (const ch of CHUONG) expect(heroesFor(s, ch).map((h) => h.kind)).not.toContain(k);
      const sua = { ...makeSnapshot(s), heroes: [{ kind: k, bamboo: false, glow: false, non: false }] };
      expect(validateSnapshot(sua), k).not.toBeNull();
    }
  });
});

describe('Liên kết của tướng truyền thuyết', () => {
  it('Ở hiền gặp lành, Mẫu nghi thiên hạ, Trừ yêu diệt quái; Tứ bất tử đủ bốn vị', () => {
    const s = coLoi(5);
    const ids = (a: { id: string }[]) => a.map((x) => x.id);
    expect(ids(lienKetBat(s, ['thachSanh', 'coTam'], 'doi'))).toEqual(['oHien']);
    expect(ids(lienKetBat(s, ['auCo', 'lieuHanh'], 'doi'))).toEqual(['meNghi']);
    expect(ids(lienKetBat(s, ['lacLongQuan', 'auCo'], 'doi'))).toEqual(['rongTien']);
    expect(ids(lienKetBat(s, ['thachSanh', 'anDuong'], 'doi'))).toEqual(['truYeu']);
    expect(lienKetBat(s, ['sonTinh', 'giong', 'chuDongTu'], 'doi').find((x) => x.id === 'batTu')!.ai).toEqual(['sonTinh', 'giong', 'chuDongTu']);
    expect(ids(lienKetBat(s, ['chuDongTu', 'lieuHanh'], 'doi'))).toEqual(['batTu']);
  });
});

describe('Bộ đồ tướng truyền thuyết', () => {
  /** Thắng tầng `tang` (chưa qua tuần này) `n` lần, gom các bộ rơi ra. */
  function rutBo(s: GameState, tang: number, n: number): Set<BoDo> {
    const bo = new Set<BoDo>();
    for (let i = 0; i < n; i++) {
      toiTang(s, tang);
      const th = xongTran(s, xong(tranXem(s, tang), 'thang'));
      if (th?.roi && 'mon' in th.roi) bo.add(th.roi.mon.bo);
    }
    return bo;
  }

  it('chỉ rơi ở Lôi đài từ tầng Thử tài của tướng ấy khi đã về; không rơi khi giữ kinh đô, đánh đồn', () => {
    const s = coLoi();
    expect([...rutBo(s, 11, 60)].some((b) => BO_TT.includes(b))).toBe(false);
    s.truyenThuyet = { ve: ['thachSanh'] };
    s.trangBi.kho.length = 0;
    const bo = rutBo(s, 11, 120);
    expect(bo.has('thachSanh')).toBe(true);
    expect(bo.has('coTam')).toBe(false);
    s.truyenThuyet = { ve: ['thachSanh', 'coTam'] };
    s.trangBi.kho.length = 0;
    expect(rutBo(s, 18, 120).has('coTam')).toBe(false);
    for (const ch of CHUONG) for (const b of BO_TT) {
      expect(boRoi(s, 'giu', ch)).not.toContain(b);
      expect(boRoi(s, 'don', ch)).not.toContain(b);
    }
  });

  it('máy chủ nhận món bộ tướng truyền thuyết từ chương của tầng Thử tài', () => {
    const chuong: Record<string, Chapter> = { thachSanh: 1, coTam: 2, chuDongTu: 3, lieuHanh: 4, lacLongQuan: 5, auCo: 5 };
    for (const b of BO_TT) {
      const m = rutMon(1, 'manDau', 1, [b], [0, 100, 0, 0])!;
      expect(kiemMon(m, chuong[b]), b).toBeNull();
      if (chuong[b] > 1) expect(kiemMon(m, (chuong[b] - 1) as Chapter), b).not.toBeNull();
    }
  });
});

describe('Chiêu Lôi đài của tướng truyền thuyết', () => {
  it('Gậy thần dựng dậy đồng đội đã ngã với 30% máu', () => {
    const b = taoTran(1, [{ kind: 'chuDongTu' }, { kind: 'giong' }, { kind: 'sonTinh' }], [{ kind: 'giong' }, { kind: 'sonTinh' }, { kind: 'lacTuong' }]);
    const nga = b.units[1];
    nga.nga = true;
    nga.mau = 0;
    const cdt = b.units[0];
    cdt.cd[1] = 0;
    b.dang = cdt.id;
    expect(ra(b, 1)).toBe(true);
    expect(nga.nga).toBe(false);
    expect(nga.mau).toBe(Math.round(nga.mauMax * 0.3));
    expect(b.sk.some((e) => e.t === 'dung' && e.id === nga.id)).toBe(true);
  });

  it('Búa diệt chằn tinh đánh gấp đôi vào địch đang chậm', () => {
    const danh = (cham: boolean) => {
      const b = taoTran(1, [{ kind: 'thachSanh' }], [{ kind: 'giong', he: 50 }]);
      const ts = b.units[0];
      const dich = b.units[1];
      if (cham) dich.hu.cham = { luot: 2, v: 0.4 };
      b.dang = ts.id;
      const m = dich.mau;
      ra(b, 2, dich.id);
      return m - dich.mau;
    };
    expect(danh(true) / danh(false)).toBeCloseTo(2, 6);
  });

  it('Quả thị hồi máu người ít máu nhất đội ta, kể cả chính Cô Tấm, và xóa hiệu ứng xấu', () => {
    const b = taoTran(9, [{ kind: 'coTam' }], [{ kind: 'thachSanh' }]);
    const ct = b.units[0];
    ct.mau = Math.round(ct.mauMax * 0.4);
    ct.hu.cham = { luot: 2, v: 0.4 };
    ct.cd[2] = 0;
    b.dang = ct.id;
    const m = ct.mau;
    expect(ra(b, 2)).toBe(true);
    expect(ct.mau).toBeGreaterThan(m);
    expect(ct.hu.cham).toBeUndefined();
  });

  it('trận Thử tài tự đánh trọn, ra cùng kết quả mỗi lần', () => {
    for (const tang of [9, 19, 29, 39]) {
      const mot = () => {
        const b = taoTran(tang, [{ kind: 'sonTinh' }], doiTang(tang).doi);
        for (let i = 0; i < 3000 && !b.kq; i++) {
          if (toiLuot(b) === null) break;
          ra(b);
        }
        return JSON.stringify(b);
      };
      expect(mot()).toBe(mot());
    }
  });
});

/** Map 1, đội `doi` (đã về), đứng giữa khu đầu, không Tự đánh. */
function tranDa(doi: Parameters<typeof datDoi>[1]): Battle {
  const s = coLoi(5);
  // Gióng đã nhổ tre (có Nhổ tre quật giặc).
  s.giong.whipBroken = true;
  s.truyenThuyet = { ve: [...TUONG_TT_IDS] };
  s.daNgoai.map = 1;
  s.daNgoai.tuDanh = false;
  const kh = boCuc(1).khu[0];
  s.daNgoai.cho = { x: kh.x, z: kh.z };
  expect(datDoi(s, doi).ok).toBe(true);
  return moMap(s);
}

/** Dồn quái về quanh tướng `kind`: con đầu cách `gan` ô, con thứ hai cách `xa` ô, còn lại thật xa. */
function donQuai(b: Battle, kind: string, gan: number, xa: number) {
  const h = b.fighters.find((f) => f.kind === kind)!;
  const quai = b.fighters.filter((f) => f.side === 'giac' && isAlive(f) && f.nha);
  for (const q of quai) {
    q.x = h.x + 60;
    q.z = h.z;
  }
  quai[0].x = h.x + gan;
  quai[0].z = h.z;
  quai[1].x = h.x + xa;
  quai[1].z = h.z;
  // Quái bền để còn đứng sau đòn kỹ năng (xem được chậm, choáng).
  for (const q of quai.slice(0, 2)) q.hp = q.maxHp = 1e5;
  return { h, gan: quai[0], xa: quai[1] };
}

describe('Kỹ năng dã ngoại của tướng truyền thuyết', () => {
  it('Đàn thần: quái trong 4 ô choáng 2 giây, quái xa thì không', () => {
    const b = tranDa(['thachSanh']);
    const { gan, xa } = donQuai(b, 'thachSanh', 2, DAN_THAN.tam + 3);
    expect(useSkill(b, 'danThan')).toBe(true);
    expect(gan.stun).toBe(DAN_THAN.t);
    expect(xa.stun ?? 0).toBe(0);
    expect(b.events.some((e) => e.kind === 'dan')).toBe(true);
  });

  it('Chim vàng anh: quái trong 5 ô mất máu và đi chậm', () => {
    const b = tranDa(['coTam']);
    const { gan, xa } = donQuai(b, 'coTam', 2, CHIM_VANG_ANH.tam + 3);
    const m = gan.hp;
    const mx = xa.hp;
    expect(useSkill(b, 'chimVangAnh')).toBe(true);
    expect(gan.hp).toBeLessThan(m);
    expect(gan.slow).toBe(CHIM_VANG_ANH.t);
    expect(xa.hp).toBe(mx);
  });

  it('Gậy thần: tướng đã ngã đứng dậy, người ít máu nhất hồi máu', () => {
    const b = tranDa(['chuDongTu', 'giong', 'sonTinh']);
    donQuai(b, 'chuDongTu', 3, 20);
    const giong = b.fighters.find((f) => f.kind === 'giong')!;
    const son = b.fighters.find((f) => f.kind === 'sonTinh')!;
    giong.hp = 0;
    giong.state = 'gone';
    son.hp = son.maxHp * 0.3;
    expect(useSkill(b, 'gayThan')).toBe(true);
    expect(giong.state).not.toBe('gone');
    expect(giong.hp / giong.maxHp).toBeCloseTo(GAY_THAN.day, 6);
    expect(son.hp / son.maxHp).toBeCloseTo(0.3 + GAY_THAN.hoi, 6);
    const e = b.events.find((e) => e.kind === 'gay')!;
    expect(e.n).toBe(1);
    // Cột sáng vẽ đúng người vừa đứng dậy.
    expect(e.ids).toEqual([giong.id]);
  });

  it('Quạt tiên: quái trong dải mất máu và bị hất lùi xa hơn', () => {
    const b = tranDa(['lieuHanh']);
    const { h, gan, xa } = donQuai(b, 'lieuHanh', 2, QUAT_TIEN.len + 3);
    const d0 = gan.x - h.x;
    const m = gan.hp;
    expect(useSkill(b, 'quatTien')).toBe(true);
    expect(gan.hp).toBeLessThan(m);
    if (isAlive(gan)) expect(gan.x - h.x).toBeGreaterThan(d0);
    expect(xa.hp).toBe(xa.maxHp);
  });

  it('Quạt tiên: quái bị hất vào vật cản thì trượt ra ngoài, boss đứng yên', () => {
    const b = tranDa(['lieuHanh']);
    const bc = boCuc(1);
    const { h, gan } = donQuai(b, 'lieuHanh', 2, 40);
    // Vật cản tròn có chỗ trống phía tây: tướng đứng cách mép 3 ô, quái sát mép, gió hất quái vào giữa vật cản.
    const c = bc.can.find((c) => c.r >= 0.8 && c.x > 12 && sdCan(bc, c.x - c.r - 3, c.z) > 1 && sdCan(bc, c.x - c.r - 0.6, c.z) > 0.5)!;
    expect(c).toBeDefined();
    h.x = c.x - c.r - 3;
    h.z = c.z;
    gan.x = c.x - c.r - 0.6;
    gan.z = c.z;
    expect(useSkill(b, 'quatTien')).toBe(true);
    expect(sdCan(bc, gan.x, gan.z)).toBeGreaterThanOrEqual(bodyRadius(gan.kind) - 1e-6);

    const b2 = tranDa(['lieuHanh']);
    const lh = b2.fighters.find((f) => f.kind === 'lieuHanh')!;
    const boss = b2.fighters.find((f) => f.nha?.khu === -1)!;
    expect(boss).toBeDefined();
    for (const q of b2.fighters) if (q.side === 'giac' && q !== boss) q.x = lh.x + 60;
    boss.hp = boss.maxHp = 1e6;
    lh.x = boss.x - 2;
    lh.z = boss.z;
    const p = { x: boss.x, z: boss.z };
    expect(useSkill(b2, 'quatTien')).toBe(true);
    expect(boss.hp).toBeLessThan(boss.maxHp);
    expect({ x: boss.x, z: boss.z }).toEqual(p);
  });

  it('Diệt Ngư Tinh: quái trong vòng mất máu và đi chậm', () => {
    const b = tranDa(['lacLongQuan']);
    const { gan, xa } = donQuai(b, 'lacLongQuan', 2, DIET_NGU.r + 3);
    const m = gan.hp;
    expect(useSkill(b, 'dietNgu')).toBe(true);
    expect(gan.hp).toBeLessThan(m);
    expect(gan.slow).toBe(DIET_NGU.t);
    expect(xa.slow ?? 0).toBe(0);
  });

  it('Bọc trăm trứng: gọi đủ 4 nghĩa binh, quân ta quanh bà hồi máu', () => {
    const b = tranDa(['auCo', 'giong']);
    donQuai(b, 'auCo', 3, 20);
    const giong = b.fighters.find((f) => f.kind === 'giong')!;
    const au = b.fighters.find((f) => f.kind === 'auCo')!;
    giong.x = au.x - 1;
    giong.z = au.z;
    giong.hp = giong.maxHp * 0.4;
    expect(useSkill(b, 'tramTrung')).toBe(true);
    expect(b.fighters.filter((f) => f.kind === 'nghiaBinh' && isAlive(f))).toHaveLength(TRAM_TRUNG.n);
    expect(giong.hp / giong.maxHp).toBeCloseTo(0.4 + TRAM_TRUNG.hoi, 6);
  });

  it('Bọc trăm trứng sát vật cản: nghĩa binh không hiện ra trong vật cản', () => {
    const b = tranDa(['auCo']);
    const bc = boCuc(1);
    donQuai(b, 'auCo', 3, 20);
    const au = b.fighters.find((f) => f.kind === 'auCo')!;
    const c = bc.can.find((c) => c.r >= 0.8 && sdCan(bc, c.x - c.r - 0.5, c.z) > 0.4)!;
    au.x = c.x - c.r - 0.5;
    au.z = c.z;
    expect(useSkill(b, 'tramTrung')).toBe(true);
    const nb = b.fighters.filter((f) => f.kind === 'nghiaBinh');
    expect(nb.length).toBeGreaterThan(0);
    for (const f of nb) expect(sdCan(bc, f.x, f.z)).toBeGreaterThanOrEqual(bodyRadius(f.kind) - 1e-6);
  });

  it('Tự đánh tự dùng kỹ năng của cả sáu tướng khi có quái gần', () => {
    for (const k of TUONG_TT_IDS) {
      const b = tranDa([k]);
      b.da!.tuDanh = true;
      for (const f of b.fighters) if (f.side === 'ta') f.hp = f.maxHp = 1e6;
      for (let t = 0; t < 30; t += 0.05) stepDa(b, 0.05);
      const sk = { thachSanh: 'danThan', coTam: 'chimVangAnh', chuDongTu: 'gayThan', lieuHanh: 'quatTien', lacLongQuan: 'dietNgu', auCo: 'tramTrung' }[k];
      expect(b.skillCd[sk as never] ?? 0, k).toBeGreaterThan(0);
    }
  });
});

describe('Hất lùi, lao tới ở dã ngoại: boss đứng yên, không ai lọt vào vật cản', () => {
  /** Vật cản tròn có chỗ trống `trong` ô ở phía tây (dọc z = c.z). */
  const canTrong = (trong: number) => {
    const bc = boCuc(1);
    const c = bc.can.find((c) => c.r >= 0.8 && c.x > 12 && [0.6, 1.5, 3, trong].every((k) => sdCan(bc, c.x - c.r - k, c.z) > 0.5))!;
    expect(c).toBeDefined();
    return { bc, c };
  };

  /** Chỉ còn boss đứng gần tướng `kind`, cách `cach` ô về phía đông; boss bền để còn đứng sau đòn. */
  const chiBoss = (b: Battle, kind: string, cach: number) => {
    const h = b.fighters.find((f) => f.kind === kind)!;
    const boss = b.fighters.find((f) => f.nha?.khu === -1)!;
    expect(boss).toBeDefined();
    for (const q of b.fighters) if (q.side === 'giac' && q !== boss) q.x = boss.x + 60;
    boss.hp = boss.maxHp = 1e6;
    h.x = boss.x - cach;
    h.z = boss.z;
    return boss;
  };

  it('Nhổ tre, Voi xung trận không dời boss, boss vẫn mất máu', () => {
    for (const [kind, sk] of [['giong', 'nhoTre'], ['trungTrac', 'voiXung']] as const) {
      const b = tranDa([kind]);
      const boss = chiBoss(b, kind, 1.2);
      const p = { x: boss.x, z: boss.z };
      expect(useSkill(b, sk), sk).toBe(true);
      expect(boss.hp, sk).toBeLessThan(boss.maxHp);
      expect({ x: boss.x, z: boss.z }, sk).toEqual(p);
    }
  });

  it('Nhổ tre hất quái vào vật cản thì quái trượt ra ngoài', () => {
    const b = tranDa(['giong']);
    const { bc, c } = canTrong(3);
    const { h, gan } = donQuai(b, 'giong', 2, 40);
    gan.x = c.x - c.r - bodyRadius(gan.kind) - 0.05;
    gan.z = c.z;
    h.x = gan.x - 1.5;
    h.z = c.z;
    expect(useSkill(b, 'nhoTre')).toBe(true);
    expect(sdCan(bc, gan.x, gan.z)).toBeGreaterThanOrEqual(bodyRadius(gan.kind) - 1e-6);
  });

  it('Voi xung trận lao về phía vật cản thì voi dừng ngoài vật cản', () => {
    const b = tranDa(['trungTrac']);
    const { bc, c } = canTrong(5.5);
    const { h, gan } = donQuai(b, 'trungTrac', 2, 40);
    gan.x = c.x - c.r - 0.6;
    gan.z = c.z;
    h.x = c.x - c.r - 5;
    h.z = c.z;
    expect(useSkill(b, 'voiXung')).toBe(true);
    expect(sdCan(bc, h.x, h.z)).toBeGreaterThanOrEqual(bodyRadius(h.kind) - 1e-6);
  });
});
