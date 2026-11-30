import { describe, expect, it } from 'vitest';
import { DIEN, DIEN_END, setDien } from './testmap';
import { useSkill } from './battle';
import { startStage } from './campaign';
import { CHI_SO_TRAN, DA_MAP, DEFAULT_ROWS, GIFT_IDS, LIEN_KET, LIEN_KET_IDS, LIEN_KET_SO, LOI_DAI, type LienKetId } from './defs';
import { DOI_THUONG, danhTang } from './loiChuan';
import { createInitialState, place, tick, train, type GameState } from './game';
import { capNhatDa, datDoi, moMap } from './daNgoai';
import { makeSnapshot } from './dauThanh';
import {
  capLienKet,
  chiSoLk,
  ganLienKet,
  ghiThan,
  ghiThanDa,
  gopLk,
  isLienKetState,
  lienKetBat,
  lkTinh,
  thanCan,
  type LkBat,
} from './lienKet';
import { chuongTang, doiTang, ra, taoTran, thanLoi, toiLuot, tranXem, datDoiLoi, type LoiTuong } from './loiDai';
import { deserialize, serialize } from './save';
import { heroesFor } from './son';

/** Kinh đô có Gióng (đã thành tráng sĩ), đủ lễ vật cho Sơn Tinh, doanh trại và trại giáo. */
function base(): GameState {
  const s = createInitialState(0);
  s.giong = { fed: 5, gear: { ngua: true, roi: true, giap: true }, whipBroken: true, restUntil: 0, ascended: false };
  return s;
}

/** Như `base` nhưng Sơn Tinh đã rước Mị Nương. */
function coSon(): GameState {
  const s = base();
  for (const g of GIFT_IDS) s.son.gifts[g] = true;
  return s;
}

/** Hạ boss map `map` lần đầu (tướng dã ngoại của map ấy về). */
const haBoss = (s: GameState, ...maps: number[]) => {
  for (const m of maps) s.daNgoai.boss[m - 1] = 1;
};

const daThan = (s: GameState, id: LienKetId, n: number) => {
  s.lienKet = { than: { ...(s.lienKet?.than ?? {}), [id]: n } };
};

const ids = (bat: LkBat[]) => bat.map((x) => x.id);

describe('Liên kết: luật bật', () => {
  it('mỗi liên kết có từ hai người, cần không quá số người, hai chỉ số khác nhau', () => {
    for (const id of LIEN_KET_IDS) {
      const d = LIEN_KET[id];
      expect(d.ai.length).toBeGreaterThanOrEqual(2);
      expect(new Set(d.ai).size).toBe(d.ai.length);
      expect(d.can).toBeGreaterThanOrEqual(2);
      expect(d.can).toBeLessThanOrEqual(d.ai.length);
      expect(d.chiSo[0]).not.toBe(d.chiSo[1]);
    }
  });

  it('cùng đội: đủ người trong đội mới bật', () => {
    const s = base();
    expect(ids(lienKetBat(s, ['trungTrac', 'trungNhi', 'caoLo'], 'doi'))).toEqual(['chiEm']);
    // Anh thư cần đủ ba người; Hai Bà với Bà Triệu thì có cả hai.
    expect(ids(lienKetBat(s, ['trungTrac', 'trungNhi', 'baTrieu'], 'doi'))).toEqual(['chiEm', 'anhThu']);
    // Tứ bất tử cần hai trong ba người.
    expect(ids(lienKetBat(s, ['sonTinh', 'giong'], 'doi'))).toEqual(['batTu']);
    expect(ids(lienKetBat(s, ['giong'], 'doi'))).toEqual([]);
  });

  it('duyên phận: tướng ra trận có bạn đã về thì bật', () => {
    const s = base();
    // Lạc tướng có từ đầu: Gióng ra trận là có Phá giặc Ân.
    expect(ids(lienKetBat(s, ['giong'], 'duyen'))).toEqual(['phaAn']);
    // Sơn Tinh chưa về thì chưa có Tứ bất tử; về rồi thì có.
    const t = coSon();
    expect(ids(lienKetBat(t, ['giong'], 'duyen'))).toEqual(['phaAn', 'batTu']);
    expect(ids(lienKetBat(t, ['sonTinh'], 'duyen'))).toEqual(['batTu']);
    // Chỉ người ra trận được cộng.
    expect(lienKetBat(t, ['sonTinh'], 'duyen')[0].ai).toEqual(['sonTinh']);
  });

  it('mỗi tướng tính tối đa hai liên kết, cấp cao trước', () => {
    // Nay chưa tướng nào thuộc quá hai liên kết: dựng tay danh sách đang bật để canh luật.
    const bat = [
      { id: 'phaAn', cap: 1, ai: ['giong'] },
      { id: 'batTu', cap: 1, ai: ['giong'] },
      { id: 'chiEm', cap: 1, ai: ['giong'] },
    ] as const satisfies readonly LkBat[];
    expect(ids(lkTinh('giong', bat))).toEqual(['phaAn', 'batTu']);
    const bat2 = bat.map((x) => (x.id === 'chiEm' ? { ...x, cap: 3 as const } : x));
    expect(ids(lkTinh('giong', bat2))).toEqual(['chiEm', 'phaAn']);
    // Liễu Hạnh về thì Tứ bất tử có thêm người đã về.
    const s = coSon();
    s.truyenThuyet = { ve: ['lieuHanh'] };
    expect(lienKetBat(s, ['giong'], 'duyen').find((x) => x.id === 'batTu')).toBeTruthy();
  });
});

describe('Liên kết: chỉ số và cấp', () => {
  it('cấp theo thân: 0 cấp 1, 15 cấp 2, 40 cấp 3', () => {
    expect(capLienKet(0)).toBe(1);
    expect(capLienKet(14)).toBe(1);
    expect(capLienKet(15)).toBe(2);
    expect(capLienKet(39)).toBe(2);
    expect(capLienKet(40)).toBe(3);
    expect(thanCan(3)).toBe(15);
    expect(thanCan(20)).toBe(40);
    expect(thanCan(40)).toBeNull();
  });

  it('cộng đúng hai chỉ số của liên kết theo cấp', () => {
    const s = base();
    const c1 = chiSoLk('giong', lienKetBat(s, ['giong'], 'duyen'));
    expect(c1).toEqual({ mau: 0, danh: 0.03, toc: 0.02, uy: 0, giap: 0, hoi: 0 });
    daThan(s, 'phaAn', 40);
    const c3 = chiSoLk('giong', lienKetBat(s, ['giong'], 'duyen'));
    expect(c3.danh).toBeCloseTo(0.08);
    expect(c3.toc).toBeCloseTo(0.05);
  });

  it('gộp với đồ không vượt trần chỉ số', () => {
    const d = { mau: 0.3, danh: 0.2, toc: CHI_SO_TRAN.toc! - 0.01, uy: 0, giap: 0, hoi: 0 };
    const g = gopLk(d, { mau: 0.03, danh: 0, toc: 0.05, uy: 0, giap: 0, hoi: 0 })!;
    expect(g.toc).toBe(CHI_SO_TRAN.toc);
    expect(g.mau).toBeCloseTo(0.33);
    // Không có liên kết thì giữ nguyên đồ.
    expect(gopLk(d, { mau: 0, danh: 0, toc: 0, uy: 0, giap: 0, hoi: 0 })).toBe(d);
  });

  it('thắng thì thêm thân, báo lên cấp đúng mốc', () => {
    const s = base();
    daThan(s, 'phaAn', 14);
    const r = ghiThan(s, ['phaAn']);
    expect(r).toEqual([{ id: 'phaAn', than: 15, cap: 2, len: true }]);
    expect(ghiThan(s, ['phaAn'])).toEqual([{ id: 'phaAn', than: 16, cap: 2 }]);
    expect(ghiThan(s, [])).toEqual([]);
  });

  it('dã ngoại: mỗi 50 quái, mỗi boss một thân; số lẻ để dành', () => {
    const s = base();
    expect(ghiThanDa(s, ['songNui'], 49, 0)).toEqual([]);
    expect(s.lienKet?.quai).toBe(49);
    expect(ghiThanDa(s, ['songNui'], 1, 0)[0].than).toBe(1);
    expect(s.lienKet?.quai).toBe(0);
    expect(ghiThanDa(s, ['songNui'], 10, 1)[0].than).toBe(2);
    expect(ghiThanDa(s, [], 100, 2)).toEqual([]);
  });
});

describe('Liên kết ở phó bản, giữ kinh đô', () => {
  /** Kinh đô có doanh trại, trại giáo, tám giáo binh và Gióng. */
  function kinhDo(): GameState {
    const s = base();
    setDien(s, 3);
    s.resources = { gao: 3000, voOc: 3000, datDa: 3000, sat: 1000, go: 1000 };
    const trai = place(s, 'doanhTrai', DIEN - 10, DIEN_END + 2);
    if (!trai.ok) throw new Error('dựng doanh trại thử thất bại');
    trai.value.level = 3;
    if (!place(s, 'traiGiao', DIEN - 1, DIEN_END + 2).ok) throw new Error('dựng trại giáo thử thất bại');
    for (let i = 0; i < 8; i++) if (!train(s, 'giao').ok) throw new Error('không luyện được giáo binh');
    return s;
  }

  it('tướng ra phó bản mang chỉ số liên kết; thắng thì liên kết thêm thân', () => {
    const s = kinhDo();
    s.campaign.cleared = 4;
    expect(startStage(s, 5, { giao: 8, cung: 0, voi: 0, no: 0 }, DEFAULT_ROWS).ok).toBe(true);
    const b = s.campaign.battle!;
    expect(b.lk).toEqual(['phaAn']);
    expect(b.hero?.trangBi?.danh).toBeCloseTo(0.03);
    // Hạ hết giặc: trận kết thúc ở bước kế, thắng.
    for (const f of b.fighters) if (f.side === 'giac') f.state = 'dead';
    tick(s, 100);
    expect(b.outcome).toBe('win');
    expect(s.campaign.lastResult?.than).toEqual([{ id: 'phaAn', than: 1, cap: 1 }]);
  });

  it('thua thì không thêm thân', () => {
    const s = kinhDo();
    s.campaign.cleared = 4;
    expect(startStage(s, 5, { giao: 8, cung: 0, voi: 0, no: 0 }, DEFAULT_ROWS).ok).toBe(true);
    const b = s.campaign.battle!;
    for (const f of b.fighters) if (f.side === 'ta') f.state = 'dead';
    tick(s, 100);
    expect(b.outcome).toBe('lose');
    expect(s.campaign.lastResult?.than).toBeUndefined();
    expect(s.lienKet?.than.phaAn ?? 0).toBe(0);
  });

  it('ganLienKet không đụng tướng không có liên kết', () => {
    const s = createInitialState(0);
    expect(ganLienKet(s, [])).toEqual({ heroes: [], bat: [] });
  });

  it('Đấu thành không có liên kết: tướng giữ thành trong bản chụp không mang chỉ số liên kết', () => {
    const s = coSon();
    daThan(s, 'batTu', 40);
    const snap = makeSnapshot(s);
    for (const h of snap.heroes) expect(h.trangBi).toBeUndefined();
    // heroesFor (dùng cho bản chụp) không gắn liên kết.
    for (const h of heroesFor(s, 2)) expect(h.trangBi).toBeUndefined();
  });
});

describe('Liên kết ở dã ngoại', () => {
  /** Ngô Quyền, Lý Thường Kiệt đã về (hạ boss map 9, 10); đội hai người đứng giữa khu đầu map 9. */
  function doiSongNui(than = 0) {
    const s = base();
    haBoss(s, 9, 10);
    s.daNgoai.map = 9;
    s.daNgoai.tuDanh = false;
    daThan(s, 'songNui', than);
    expect(datDoi(s, ['ngoQuyen', 'lyThuongKiet']).ok).toBe(true);
    return s;
  }

  it('đủ người cùng đội thì bật, chỉ số gắn vào tướng', () => {
    const s = doiSongNui();
    const b = moMap(s);
    expect(b.lk).toEqual(['songNui']);
    const nq = b.fighters.find((f) => f.kind === 'ngoQuyen')!;
    expect(nq.trangBi?.giap).toBeCloseTo(0.02);
    expect(b.lien).toBeUndefined();
  });

  it('cấp 3 có Hô ứng: một người dùng kỹ năng thì bạn bớt hai giây hồi kỹ năng', () => {
    const s = doiSongNui(40);
    const b = moMap(s);
    expect(b.lien).toEqual([['ngoQuyen', 'lyThuongKiet']]);
    // Có giặc trong trận cho kỹ năng bấm được.
    expect(b.fighters.some((f) => f.side === 'giac')).toBe(true);
    b.skillCd.namQuoc = 10;
    expect(useSkill(b, 'cocBachDang')).toBe(true);
    expect(b.skillCd.namQuoc).toBeCloseTo(10 - LIEN_KET_SO.hoUng);
  });

  it('Hô ứng không bớt hồi kỹ năng cho bạn đã ngã', () => {
    const s = doiSongNui(40);
    const b = moMap(s);
    const ltk = b.fighters.find((f) => f.kind === 'lyThuongKiet')!;
    ltk.hp = 0;
    ltk.state = 'dead';
    b.skillCd.namQuoc = 10;
    expect(useSkill(b, 'cocBachDang')).toBe(true);
    expect(b.skillCd.namQuoc).toBe(10);
  });

  it('hạ quái, boss trên map thì liên kết thêm thân', () => {
    const s = doiSongNui();
    const b = moMap(s);
    for (let i = 0; i < 50; i++) b.da!.giet.push({ kind: DA_MAP[9].quai[0], cap: 70, khu: 0, boss: false, x: 0, z: 0 });
    const r = capNhatDa(s, b);
    expect(r.thuong.than?.[0]).toMatchObject({ id: 'songNui', than: 1 });
  });
});

describe('Liên kết ở Lôi đài', () => {
  /** Kinh đô chương 5 có đủ tướng truyện. */
  function chuong5(): GameState {
    const s = coSon();
    s.questIndex = 999;
    return s;
  }

  it('đội đủ người thì chỉ số liên kết gắn vào người lên đài; đội máy không có', () => {
    const s = chuong5();
    const doi: LoiTuong[] = ['lacTuong', 'giong', 'sonTinh'];
    expect(datDoiLoi(s, doi).ok).toBe(true);
    const b = tranXem(s, 1);
    expect(b.lk).toEqual(['phaAn', 'batTu']);
    const giong = b.units.find((u) => u.kind === 'giong' && u.phe === 0)!;
    const may = doiTang(1).doi.find((u) => u.kind === 'giong');
    expect(may).toBeUndefined();
    // Gióng có Phá giặc Ân (sức đánh) và Tứ bất tử (máu).
    const goc = taoTran(1, [{ kind: 'giong' }], []).units[0];
    expect(giong.danh).toBeGreaterThan(goc.danh);
    expect(giong.mauMax).toBeGreaterThan(goc.mauMax);
  });

  it('thắng thì thêm thân một lần mỗi trận, kể cả đánh lại', () => {
    const s = chuong5();
    expect(datDoiLoi(s, ['lacTuong', 'giong', 'sonTinh']).ok).toBe(true);
    const b = tranXem(s, 1);
    b.kq = 'thang';
    expect(thanLoi(s, b).map((t) => t.id)).toEqual(['phaAn', 'batTu']);
    expect(thanLoi(s, b)).toEqual([]);
    const thua = tranXem(s, 1);
    thua.kq = 'thua';
    expect(thanLoi(s, thua)).toEqual([]);
  });

  it('Hợp kích: ra chiêu riêng thì bạn cùng liên kết cấp 3 đánh theo, mỗi vòng một lần', () => {
    const s = chuong5();
    daThan(s, 'phaAn', 40);
    expect(datDoiLoi(s, ['lacTuong', 'giong', 'sonTinh']).ok).toBe(true);
    const b = tranXem(s, 11);
    expect(b.hop?.map((g) => g.lk)).toEqual(['phaAn']);
    let hop = 0;
    let lan = 0;
    for (let i = 0; i < 400 && !b.kq; i++) {
      const ai = toiLuot(b);
      if (ai === null) break;
      const n = b.sk.length;
      if (ai < 0) ra(b);
      else {
        const u = b.units[ai];
        // Người đội ta ra chiêu riêng khi được, không thì đánh thường.
        const ci = u.phe === 0 ? u.chieu.findIndex((c, k) => k > 0 && u.cd[k] === 0 && c !== 'coLenh') : -1;
        const muc = b.units.find((t) => t.phe !== u.phe && !t.nga)!.id;
        if (!(ci > 0 && ra(b, ci, muc))) ra(b, 0, muc);
      }
      const moi = b.sk.slice(n).filter((e) => e.t === 'hop').length;
      if (moi) lan++;
      hop += moi;
    }
    expect(hop).toBeGreaterThan(0);
    // Một nhóm, mỗi vòng nhiều nhất một lần đánh theo.
    const vong = Math.ceil(b.tg);
    expect(lan).toBeLessThanOrEqual(vong);
  });

  it('chặn trên: đồ vừa có liên kết cấp 3 vẫn thua tầng mốc 20–50', () => {
    // Đội chuẩn của Lôi đài (`loiChuan.ts`), mọi liên kết đội ấy bật được đều cấp 3. Tầng 10 không giữ được chặn trên:
    // đồ tốt chương 1 chỉ hơn đồ vừa 4% máu, sức đánh, ít hơn phần liên kết cộng (docs/thiet-ke.md, số đo PR 2).
    const s = chuong5();
    for (const id of LIEN_KET_IDS) daThan(s, id, 40);
    for (let tang = 20; tang <= LOI_DAI.tang; tang += 10) {
      const bat = lienKetBat(s, DOI_THUONG[chuongTang(tang)], 'doi');
      const b = danhTang(tang, 'vua', 0, (kind, d) => gopLk(d, chiSoLk(kind as never, bat)));
      expect(b.kq, `tầng ${tang}`).toBe('thua');
    }
  });
});

describe('Liên kết: bản lưu', () => {
  it('trường tùy chọn: bản lưu chưa có vẫn tải; sai dạng thì bỏ riêng phần ấy', () => {
    const s = base();
    expect(deserialize(serialize(s))?.lienKet).toBeUndefined();
    ghiThan(s, ['phaAn']);
    expect(deserialize(serialize(s))?.lienKet).toEqual({ than: { phaAn: 1 } });
    const sai = JSON.parse(serialize(s));
    sai.lienKet = { than: { khongCo: 3 } };
    const t = deserialize(JSON.stringify(sai));
    expect(t).toBeDefined();
    expect(t?.lienKet).toBeUndefined();
    expect(isLienKetState({ than: {}, quai: -1 })).toBe(false);
    expect(isLienKetState({ than: { chiEm: 2 }, quai: 3 })).toBe(true);
  });
});
