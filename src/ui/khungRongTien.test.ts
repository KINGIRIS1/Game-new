import { describe, expect, it } from 'vitest';
import { docKhungRT, KHUNG_RT, MANH, svgManh, urlManh } from './khungRongTien';

describe('khung Rồng Tiên (đề xuất)', () => {
  it('đọc tên khung: ba khung hợp lệ, còn lại là không khung', () => {
    for (const id of KHUNG_RT) expect(docKhungRT(id)).toBe(id);
    for (const v of [null, undefined, '', 'rong', 'DONG']) expect(docKhungRT(v)).toBeNull();
  });

  it('khung nào cũng đủ mọi mảnh, mỗi mảnh là một SVG trọn vẹn', () => {
    for (const id of KHUNG_RT)
      for (const m of MANH) {
        const svg = svgManh(id, m);
        expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
        expect(svg.endsWith('</svg>')).toBe(true);
        // Không lọt số hỏng vào tọa độ (NaN, Infinity).
        expect(svg).not.toMatch(/NaN|Infinity|undefined/);
        expect(urlManh(id, m).startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
      }
  });

  it('ba khung khác nhau ở từng mảnh', () => {
    for (const m of MANH) expect(new Set(KHUNG_RT.map((id) => svgManh(id, m))).size).toBe(KHUNG_RT.length);
  });
});
