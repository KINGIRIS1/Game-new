import { describe, expect, it } from 'vitest';
import { BIA_XA, bia, cayO, khoangCach, matDo, mauCay, tiLeTre } from './rungTuNhien';

/** Lấy mẫu dày trên một vùng rộng (cả ô âm, ngoài lưới). */
function mau(f: (x: number, z: number) => number): number[] {
  const out: number[] = [];
  for (let x = -20; x < 120; x += 0.7) for (let z = -20; z < 120; z += 0.7) out.push(f(x, z));
  return out;
}
const tb = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;

describe('rừng mọc tự nhiên (kinh đô bớt ô vuông, bước 1, 2)', () => {
  it('mật độ trung bình như rừng rải đều cũ, nhưng có lùm dày và trảng thưa', () => {
    const m = mau(matDo);
    expect(tb(m)).toBeGreaterThan(0.9);
    expect(tb(m)).toBeLessThan(1.1);
    expect(m.filter((v) => v < 0.35).length / m.length).toBeGreaterThan(0.2);
    expect(m.filter((v) => v > 1.6).length / m.length).toBeGreaterThan(0.15);
  });

  it('tre chừng một phần ba như cũ, mọc dồn thành khóm', () => {
    const t = mau(tiLeTre);
    expect(tb(t)).toBeGreaterThan(0.3);
    expect(tb(t)).toBeLessThan(0.4);
    expect(t.filter((v) => v > 0.6).length / t.length).toBeGreaterThan(0.15);
    expect(t.filter((v) => v < 0.1).length / t.length).toBeGreaterThan(0.3);
  });

  it('mẫu cây gỗ giữ tỉ lệ cũ (gỗ lớn, đa, tùng, cau) nhưng mỗi vùng nghiêng về vài loại', () => {
    const dem = [0, 0, 0, 0];
    let n = 0;
    for (let x = 0; x < 100; x += 0.7) {
      for (let z = 0; z < 100; z += 0.7) {
        dem[mauCay(x, z, (x * 7.13 + z * 3.71) % 1)]++;
        n++;
      }
    }
    [0.34, 0.3, 0.2, 0.16].forEach((p, k) => expect(Math.abs(dem[k] / n - p)).toBeLessThan(0.05));
    // Hai vùng khác nhau: vùng gỗ lớn và vùng đa, cau.
    const vung = (a: number) => [0, 0.2, 0.4, 0.6, 0.8].map((r) => mauCay(a, a, r));
    const cac = new Set<string>();
    for (let a = 0; a < 100; a += 3) cac.add(vung(a).join(''));
    expect(cac.size).toBeGreaterThan(2);
  });

  it('bìa rừng thưa dần ra đất trống, lồi lõm: cùng khoảng cách mà chỗ dày chỗ thưa', () => {
    const avg = (d: number) => tb(mau((x, z) => bia(d, x, z)));
    expect(avg(1)).toBeLessThan(avg(2));
    expect(avg(2)).toBeLessThan(avg(3));
    expect(bia(BIA_XA, 3, 7)).toBe(1);
    // Dọc một mép thẳng (d = 1 suốt), hệ số bìa khác nhau nhiều: bìa không thẳng theo mép khoảnh.
    const doc = Array.from({ length: 200 }, (_, i) => bia(1, 10, i * 0.5));
    expect(Math.min(...doc)).toBeLessThan(0.05);
    expect(Math.max(...doc)).toBeGreaterThan(0.6);
  });

  it('khoảng cách tới ô trống đi tám hướng, tối đa BIA_XA', () => {
    const G = 12;
    const d = khoangCach(G, (x, z) => x === 0 && z === 0);
    expect(d[0]).toBe(0);
    expect(d[1 * G + 1]).toBe(1);
    expect(d[2 * G + 3]).toBe(3);
    expect(d[10 * G + 10]).toBe(BIA_XA);
  });

  it('cây trên ô: dựng lại y hệt, nằm trong ô, rừng sâu đủ số cây như mật độ gốc', () => {
    const wx = (x: number) => x - 27.5;
    const o = { p: 0.2, d: BIA_XA, y: () => 0.8, wx, wz: wx };
    expect(cayO(5, 9, o)).toEqual(cayO(5, 9, o));
    let cay = 0;
    let o2 = 0;
    for (let x = 0; x < 80; x++) {
      for (let z = 0; z < 80; z++) {
        const s = cayO(x, z, o);
        cay += s.length;
        for (const t of s) {
          expect(t.x - wx(x)).toBeGreaterThanOrEqual(0.1);
          expect(t.x - wx(x)).toBeLessThanOrEqual(0.9);
          expect(t.y).toBe(0.8);
          expect(t.s).toBeGreaterThan(0.6);
          expect(t.s).toBeLessThan(1.5);
        }
        o2++;
      }
    }
    expect(cay / o2).toBeGreaterThan(0.2 * 0.85);
    expect(cay / o2).toBeLessThan(0.2 * 1.15);
    // Ô sát đất trống: lệch ít khỏi tâm ô, cây thưa hơn rừng sâu, có cây non nhỏ.
    let bien = 0;
    let non = 0;
    for (let x = 0; x < 80; x++) {
      for (let z = 0; z < 80; z++) {
        for (const t of cayO(x, z, { ...o, d: 1 })) {
          bien++;
          if ((t.s ?? 1) < 0.65) non++;
          expect(Math.abs(t.x - wx(x) - 0.5)).toBeLessThanOrEqual(0.2);
        }
      }
    }
    expect(bien).toBeLessThan(cay * 0.6);
    expect(non).toBeGreaterThan(0);
  });
});
