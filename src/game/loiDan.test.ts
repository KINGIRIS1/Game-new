import { describe, expect, it } from 'vitest';
import { LOI_LUC, LOI_NGHE, NHOM_DAN, type HoanCanh, type LoiMuc } from '../text/loiDan';
import { createInitialState, type GameState } from './game';
import { HOAN_CHUONG, HOAN_GAP, HOAN_THUONG, chonLoi, hoanCanh, thoiGianNoi } from './loiDan';
import { gioBuoi } from './ngayDem';

/** Số giả ngẫu nhiên lặp lại được (mulberry32). */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const moi = (): GameState => {
  const s = createInitialState(0);
  s.clock = 0;
  return s;
};

const cauCua = (m: LoiMuc) => (m.b ? [m.a, m.b] : [m.a]);
const MOI_CAU = [...Object.values(LOI_NGHE), ...Object.values(LOI_LUC)].flatMap((l) => l.flatMap(cauCua));

describe('Lời dân: ngân hàng lời', () => {
  it('nhóm nào cũng có đủ câu lẻ và đối đáp', () => {
    for (const n of NHOM_DAN) {
      const l = LOI_NGHE[n].filter((m) => !m.o);
      expect(l.filter((m) => m.b).length, n).toBeGreaterThanOrEqual(2);
      expect(l.filter((m) => !m.b).length, n).toBeGreaterThanOrEqual(2);
      expect(LOI_NGHE[n].length, n).toBeGreaterThanOrEqual(7);
    }
  });

  it('hoàn cảnh nào cũng có lời, không có ô chỗ đứng', () => {
    for (const h of [...HOAN_GAP, ...HOAN_THUONG, ...HOAN_CHUONG]) {
      expect(LOI_LUC[h].length, h).toBeGreaterThanOrEqual(4);
      for (const m of LOI_LUC[h]) expect(m.o, m.a).toBeUndefined();
    }
  });

  it('câu ngắn vừa bong bóng, không trùng nhau, không thừa khoảng trắng', () => {
    for (const c of MOI_CAU) {
      expect([...c].length, c).toBeLessThanOrEqual(64);
      expect(c.trim(), c).toBe(c);
      expect(c, c).not.toMatch(/ {2}/);
    }
    expect(new Set(MOI_CAU).size).toBe(MOI_CAU.length);
  });

  it('nói lâu theo độ dài câu, trong 2,6–5 giây', () => {
    expect(thoiGianNoi('Ừ.')).toBe(2.6);
    expect(thoiGianNoi('x'.repeat(64))).toBe(5);
    expect(thoiGianNoi('Thổi bễ mạnh lên, sắt chưa đỏ!')).toBeCloseTo(1.8 + 0.055 * 30, 6);
  });
});

describe('Lời dân: hoàn cảnh', () => {
  it('ván mới ban ngày chỉ có chương 1', () => {
    expect(hoanCanh(moi(), { ngayDem: true })).toEqual(['c1']);
  });

  it('buổi trong ngày theo đồng hồ chơi, tắt Ngày đêm thì không có', () => {
    const s = moi();
    s.clock = gioBuoi('dem');
    expect(hoanCanh(s, { ngayDem: true })).toContain('dem');
    expect(hoanCanh(s, { ngayDem: false })).not.toContain('dem');
    s.clock = gioBuoi('rang');
    expect(hoanCanh(s, { ngayDem: true })).toContain('rang');
    s.clock = gioBuoi('chieu');
    expect(hoanCanh(s, { ngayDem: true })).toContain('chieu');
  });

  it('Tết, giặc sắp tới theo loại giặc, lũ, yêu tinh, vừa đánh xong', () => {
    const s = moi();
    s.tet.openUntil = s.clock + 60_000;
    expect(hoanCanh(s, { ngayDem: true })).toContain('tet');
    s.raid.phase = 'warning';
    const theo: [GameState['raid']['foe'], HoanCanh][] = [
      ['an', 'giacAn'],
      ['trieu', 'giacTrieu'],
      ['thuyBinh', 'giacTrieu'],
      ['han', 'giacHan'],
      ['thuyHan', 'giacHan'],
      ['thuy', 'lu'],
      ['yeu', 'yeu'],
    ];
    for (const [foe, h] of theo) {
      s.raid.foe = foe;
      expect(hoanCanh(s, { ngayDem: true }), foe).toContain(h);
    }
    // Đang đánh thì không còn là "sắp tới".
    s.raid.phase = 'battle';
    expect(hoanCanh(s, { ngayDem: true }).some((h) => HOAN_GAP.includes(h))).toBe(false);
    expect(hoanCanh(s, { ngayDem: true, sauTran: 'thang' })).toContain('thang');
  });

  it('hết gạo mà làm không đủ ăn thì dân than đói', () => {
    const s = moi();
    s.resources.gao = 0;
    s.dan = 400;
    expect(hoanCanh(s, { ngayDem: true })).toContain('doi');
  });
});

describe('Lời dân: chọn câu', () => {
  it('không người đáp thì chỉ có câu lẻ; có người cùng nghề đáp thì có đối đáp', () => {
    const s = moi();
    const r = rng(1);
    let doi = 0;
    for (let i = 0; i < 300; i++) {
      expect(chonLoi('nong', 'ruong', ['c1'], s, { rand: r })?.b).toBeUndefined();
      if (chonLoi('nong', 'ruong', ['c1'], s, { ban: 'nong', rand: r })?.b) doi++;
    }
    expect(doi).toBeGreaterThan(100);
  });

  it('lời theo nghề đúng nghề, đúng chỗ đứng', () => {
    const s = moi();
    const r = rng(2);
    for (let i = 0; i < 400; i++) {
      const l = chonLoi('nong', 'ruong', [], s, { ban: 'nong', rand: r })!;
      const [kho, so] = l.id.split(':');
      expect(kho).toBe('nong');
      expect(LOI_NGHE.nong[+so].o).toBeUndefined();
    }
    const chuong = new Set<string>();
    for (let i = 0; i < 400; i++) chuong.add(chonLoi('nong', 'chuongLon', [], s, { rand: r })!.id);
    expect([...chuong].some((id) => LOI_NGHE.nong[+id.split(':')[1]].o?.includes('chuongLon'))).toBe(true);
  });

  it('người đáp phải đúng nhóm ghi ở `ban`', () => {
    const s = moi();
    const r = rng(3);
    for (let i = 0; i < 300; i++) {
      const l = chonLoi('lacHau', 'dien', [], s, { ban: 'lacHau', rand: r })!;
      const m = LOI_NGHE.lacHau[+l.id.split(':')[1]];
      if (m.b) expect(m.ban ?? ['lacHau']).toContain('lacHau');
      // Người đáp là nông dân: không mục nào của Lạc hầu cho nông dân đáp.
      expect(chonLoi('lacHau', 'dien', [], s, { ban: 'nong', rand: r })!.b).toBeUndefined();
    }
    let gac = 0;
    for (let i = 0; i < 300; i++) if (chonLoi('lacHau', 'dien', [], s, { ban: 'linhGac', rand: r })!.b) gac++;
    expect(gac).toBeGreaterThan(50);
  });

  it('không lấy lời của hoàn cảnh đang không có; hoàn cảnh gấp chiếm phần lớn', () => {
    const s = moi();
    const r = rng(4);
    let giac = 0;
    for (let i = 0; i < 500; i++) {
      const l = chonLoi('thoRen', 'loRen', ['giacAn', 'c1'], s, { ban: 'thoRen', rand: r })!;
      const kho = l.id.split(':')[0];
      expect(['thoRen', 'giacAn', 'c1']).toContain(kho);
      if (kho === 'giacAn') giac++;
    }
    expect(giac / 500).toBeGreaterThan(0.6);
    expect(giac / 500).toBeLessThan(0.8);
  });

  it('lời hoàn cảnh ghi `nghe` thì chỉ nhóm ấy nói', () => {
    const s = moi();
    const r = rng(5);
    for (let i = 0; i < 400; i++) {
      const l = chonLoi('giuKho', 'kho', ['dem'], s, { ban: 'nong', rand: r })!;
      const [kho, so] = l.id.split(':');
      if (kho === 'dem') expect(LOI_LUC.dem[+so].nghe).toBeUndefined();
    }
  });

  it('lời chương theo đoạn truyện đã xem: dân không kể trước truyện', () => {
    const s = moi();
    const r = rng(6);
    const cua = (n: number) => {
      const ids = new Set<string>();
      for (let i = 0; i < n; i++) {
        const l = chonLoi('nong', 'ruong', ['c1'], s, { ban: 'nong', rand: r })!;
        if (l.id.startsWith('c1:')) ids.add(l.id);
      }
      return [...ids].map((id) => LOI_LUC.c1[+id.split(':')[1]]);
    };
    for (const m of cua(800)) expect(m.sau, m.a).toBeUndefined();
    s.story.seen.push('suGia');
    const sau = cua(800);
    expect(sau.some((m) => m.sau === 'suGia')).toBe(true);
    for (const m of sau) expect(m.truoc, m.a).not.toBe('suGia');
    s.story.seen.push('vuonVai', 'roiGay', 'ketChuong');
    for (const m of cua(800)) expect(m.truoc, m.a).not.toBe('vuonVai');
  });

  it('tránh các câu vừa nói; hết câu mới thì cho nói lại', () => {
    const s = moi();
    const r = rng(7);
    const all = LOI_NGHE.thoDa.map((_, i) => `thoDa:${i}`);
    const gan = all.slice(0, -1);
    for (let i = 0; i < 50; i++) expect(chonLoi('thoDa', 'baiDa', [], s, { ban: 'thoDa', gan, rand: r })!.id).toBe(all[all.length - 1]);
    expect(chonLoi('thoDa', 'baiDa', [], s, { ban: 'thoDa', gan: all, rand: r })).not.toBeNull();
  });
});
