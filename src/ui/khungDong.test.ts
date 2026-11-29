import { describe, expect, it } from 'vitest';
import { MANH, svgManh, urlManh } from './khungDong';

describe('khung đồng thau', () => {
  it('đủ mọi mảnh, mỗi mảnh là một SVG trọn vẹn', () => {
    for (const m of MANH) {
      const svg = svgManh(m);
      expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
      expect(svg.endsWith('</svg>')).toBe(true);
      // Không lọt số hỏng vào tọa độ (NaN, Infinity).
      expect(svg).not.toMatch(/NaN|Infinity|undefined/);
      expect(urlManh(m).startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
    }
  });

  it('các mảnh khác nhau (không mảnh nào lấy nhầm hình của mảnh khác)', () => {
    expect(new Set(MANH.map((m) => svgManh(m))).size).toBe(MANH.length);
  });
});
