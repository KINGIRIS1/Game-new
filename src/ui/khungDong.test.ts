import { describe, expect, it } from 'vitest';
import { ANH_KHUNG, MANH, choRongTren, khungDo, rongLanChu, svgManh, urlManh } from './khungDong';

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

  it('ảnh Meshy của khung có đủ tệp', () => {
    const tep = Object.keys(import.meta.glob('../../public/anh-khung/*.webp'));
    for (const t of ANH_KHUNG) expect(tep, t).toContain(`../../public/anh-khung/${t}.webp`);
  });

  it('số đo khung theo cỡ màn: màn ngoài Fold5 giữ lề cột Dock, máy tính lề theo góc', () => {
    const fold = khungDo(344);
    expect(fold.g).toBeCloseTo(34.4);
    expect(fold.le).toBe(98);
    // Bảng Xây dựng thấp hơn 300 cho huy hiệu khỏi lấn dải tài nguyên.
    expect(fold.bangCao).toBeCloseTo(344 - 2 * 34.4 * 0.16 - 32.68 / 2 - 56);
    const pc = khungDo(820);
    expect(pc.g).toBe(64);
    expect(pc.le).toBeCloseTo(64 * 1.4 * 1.6 + 6);
    expect(pc.bangCao).toBe(300);
  });

  it('rồng mép trên: máy tính đặt giữa màn hình', () => {
    const g = 64;
    const cho = choRongTren({ left: 98, right: 190 }, { left: 1100, right: 1520 }, 1600, g)!;
    expect(cho).not.toBeNull();
    expect(cho.left + cho.width / 2).toBeCloseTo(800);
    expect(cho.top).toBeCloseTo(g * 0.16);
    expect(cho.left + cho.width).toBeLessThan(1100);
  });

  it('rồng mép trên: màn thấp đặt vào khe giữa chip thợ và dải tài nguyên, thu nhỏ cho vừa', () => {
    const cho = choRongTren({ left: 98, right: 164 }, { left: 302, right: 840 }, 882, 34.4)!;
    expect(cho).not.toBeNull();
    expect(cho.left).toBeGreaterThanOrEqual(164 + 8);
    expect(cho.left + cho.width).toBeLessThanOrEqual(302 - 8 + 1e-9);
    expect(cho.width).toBeCloseTo(122);
  });

  it('rồng mép trên: khe hẹp quá thì ẩn', () => {
    expect(choRongTren({ left: 98, right: 200 }, { left: 250, right: 840 }, 882, 34.4)).toBeNull();
    // Màn thấp mở đủ 5 tài nguyên (khe còn dưới 110px) cũng ẩn hẳn khỏi biến thành vệt nhỏ.
    expect(choRongTren({ left: 102, right: 168 }, { left: 266, right: 844 }, 882, 34.4)).toBeNull();
  });
  it('rồng đầu bảng: tiêu đề ngắn giữ rồng, tiêu đề dài hay có chip số thì ẩn', () => {
    // Màn ngoài Fold5: đầu bảng rộng 686, cao 45, huy hiệu cỡ 32,68; rồng trái bắt đầu chừng 168 điểm.
    const h = khungDo(344).h;
    expect(rongLanChu(100, 686, 45, h)).toBe(false); // "🔨 Xây dựng", "⚒️ Lò rèn"
    expect(rongLanChu(240, 686, 45, h)).toBe(true); // "⛺ Doanh trại  Quân 6/8 chỗ"
    // Máy tính: đầu bảng rộng 1302, rồng trái còn xa, tiêu đề có chip vẫn giữ rồng.
    expect(rongLanChu(240, 1302, 56, khungDo(820).h)).toBe(false);
  });
});
