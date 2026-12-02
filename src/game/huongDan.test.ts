// Canh hướng dẫn chỉ tay: mục tới lúc theo tính năng mở, mỗi mục chỉ một lần, bản lưu cũ đã mở sẵn thì đánh dấu im
// lặng; mọi mục có chữ, mỗi bước có lời, nút của bước khớp một `data-act` có thật ở giao diện, lớp CSS của bước là lớp
// mã giao diện có gắn cho phần tử.

import { describe, expect, it } from 'vitest';
import { createInitialState, place } from './game';
import { HD_INIT, HUONG_DAN, daChi, huongDanDaMo, initHuongDan, markHuongDan, nextHuongDan } from './huongDan';
import { deserialize, serialize } from './save';
import { doMo } from './trangBi';
import { vi } from '../text/vi';
import { BUOC } from '../ui/huongDan';
import { setDien } from './testmap';
import { findSpot } from './game';
import { BUILDINGS } from './defs';
import { playChapters } from './moPhong';

function coTrai() {
  const s = createInitialState(0);
  setDien(s, 3);
  s.resources = { gao: 9e5, voOc: 9e5, datDa: 9e5, sat: 9e5, go: 9e5 };
  s.dan = 40;
  const at = findSpot(s, 'doanhTrai')!;
  expect(place(s, 'doanhTrai', at.x, at.z).ok).toBe(true);
  return s;
}

describe('hướng dẫn chỉ tay', () => {
  it('game mới: chưa mục nào tới lúc, lần xét đầu không đánh dấu mục nào', () => {
    const s = createInitialState(0);
    initHuongDan(s);
    expect(s.hinted).toEqual([HD_INIT]);
    expect(nextHuongDan(s)).toBeNull();
    expect(huongDanDaMo(s)).toEqual([]);
  });

  it('có doanh trại thì tới lúc chỉ Phó bản, chỉ rồi thì thôi', () => {
    const s = createInitialState(0);
    initHuongDan(s);
    const t = coTrai();
    t.hinted = [...s.hinted];
    expect(nextHuongDan(t)).toBe('phoBan');
    markHuongDan(t, 'phoBan');
    markHuongDan(t, 'phoBan');
    expect(t.hinted.filter((k) => k === 'hd:phoBan')).toHaveLength(1);
    expect(nextHuongDan(t)).toBe(doMo(t) ? 'trangBi' : null);
    expect(huongDanDaMo(t)).toContain('phoBan');
  });

  it('bản lưu cũ đã có doanh trại: lần xét đầu đánh dấu im lặng, vẫn có trong Sổ', () => {
    const t = coTrai();
    initHuongDan(t);
    expect(daChi(t, 'phoBan')).toBe(true);
    expect(nextHuongDan(t)).toBeNull();
    expect(huongDanDaMo(t)).toContain('phoBan');
  });

  it('khóa đã chỉ đi qua bản lưu', () => {
    const t = coTrai();
    initHuongDan(t);
    const u = deserialize(serialize(t));
    expect(u && daChi(u, 'phoBan')).toBe(true);
    expect(u!.hinted).toContain(HD_INIT);
  });

  it('mọi mục có tên, mỗi bước một lời, nút khớp data-act có thật', () => {
    const ids = HUONG_DAN.map((h) => h.id);
    expect(new Set(ids).size).toBe(ids.length);
    // Mã giao diện dựng nút: bỏ chính tệp khai báo bước (chuỗi bộ chọn nằm ở đó, khớp đâu cũng tự thỏa) và tệp test.
    const ui = Object.entries(import.meta.glob<string>('../ui/*.ts', { query: '?raw', import: 'default', eager: true }))
      .filter(([p]) => !p.endsWith('/huongDan.ts') && !p.endsWith('.test.ts'))
      .map(([, m]) => m)
      .join('\n');
    // Lớp CSS mã giao diện gắn cho phần tử: `class="…"` (kể cả có `${…}` xen giữa), `className = '…'`, `classList.add('…')`.
    const lop = new Set<string>();
    for (const m of ui.matchAll(/\bclass(?:Name\s*=\s*|=)(["'`])([^"'`]*)/g)) for (const t of m[2].split(/\s+/)) lop.add(t);
    for (const m of ui.matchAll(/classList\.(?:add|toggle)\((["'`])([\w-]+)\1/g)) lop.add(m[2]);
    const s = createInitialState(0);
    for (const id of ids) {
      expect(vi.huongDan.ten[id], id).toBeTruthy();
      expect(vi.huongDan.buoc[id], id).toHaveLength(BUOC[id].length);
      for (const b of BUOC[id]) {
        if (b.chon) expect(BUILDINGS[b.chon], `${id}: ${b.chon}`).toBeTruthy();
        const sel = typeof b.cho === 'function' ? b.cho(s) : b.cho;
        if (sel === null) continue;
        for (const m of sel.matchAll(/data-act=(\w+)/g)) {
          // Nút dựng thẳng (`data-act="…"`), qua hàm dựng thẻ dock (`act: '…'`) hay chọn theo điều kiện (`'…'`).
          const co = ui.includes(`data-act="${m[1]}"`) || ui.includes(`'${m[1]}'`);
          expect(co, `${id}: ${m[1]}`).toBe(true);
        }
        for (const m of sel.matchAll(/\.([a-z][\w-]*)/g)) expect(lop.has(m[1]), `${id}: .${m[1]}`).toBe(true);
      }
    }
  });

  it('bảng Tướng nhớ thẻ lần trước: mục nào chỉ vào trong một thẻ thì chạm đúng thẻ ấy trước', () => {
    // Truyện Gióng mở bảng Tướng ở thẻ Truyện; Gióng về thì đồ mở, chạm thẻ Tướng ở dock lại ra thẻ Truyện. Bước chỉ ô
    // đồ (lưới `.tg` của thẻ Trang bị) phải có bước chạm thẻ Trang bị trước, không thì không thấy nút, chỉ tay bỏ dở.
    const sel = (id: keyof typeof BUOC) => BUOC[id].map((b) => (typeof b.cho === 'function' ? b.cho(createInitialState(0)) : b.cho) ?? '');
    const the: [keyof typeof BUOC, string, RegExp][] = [
      ['trangBi', 'trang', /\.tg\b|tuongO|macManhNhat/],
      ['thanThu', 'thanThu', /thuAn|thuChon/],
    ];
    for (const [id, ten, trong] of the) {
      const s = sel(id);
      const cham = s.findIndex((x) => x.includes(`[data-act=tuongThe][data-the=${ten}]`));
      const dau = s.findIndex((x) => trong.test(x));
      expect(cham, `${id}: chạm thẻ ${ten}`).toBeGreaterThan(s.findIndex((x) => x.includes('tabTuong')));
      expect(cham, `${id}: trước bước trong thẻ`).toBeLessThan(dau);
    }
  });

  it('người chơi mô phỏng chơi tới Điện 7: các mục kinh đô lần lượt tới lúc, mỗi lần một mục', () => {
    const s = createInitialState(0);
    initHuongDan(s);
    const da: string[] = [];
    playChapters({
      s,
      until: (_m, sec) => {
        if (sec % 60 === 0) {
          const id = nextHuongDan(s);
          if (id) {
            markHuongDan(s, id);
            da.push(id);
          }
        }
        return false;
      },
    });
    expect(new Set(da).size).toBe(da.length);
    for (const id of ['mauKinhDo', 'benKia', 'congDe'] as const) expect(da, id).toContain(id);
  }, 120_000);
});
