// Canh bãi bờ sông (`baiBo.ts`). Lau sậy dùng chất liệu tô hoạt hình, tạo canvas khi nạp module: giả lập `document`.

import * as THREE from 'three';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { BaiBoInput } from './baiBo';

const ctx = new Proxy({}, { get: (_t, k) => (k === 'canvas' ? {} : () => ({ addColorStop() {} })), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) });

let RONG = 0;
let buildBaiBo: (inp: BaiBoInput) => THREE.Group;
beforeAll(async () => {
  ({ RONG, buildBaiBo } = await import('./baiBo'));
});

/** Sông thẳng chảy dọc z ở ô x 10..16 (như sông Thao), bến ở ô (8, 20)–(9, 22). */
const SONG = (x: number) => x >= 10 && x < 17;
const WATER_Y = -0.28;
function input(chan = (x: number, z: number) => x >= 8 && x <= 9 && z >= 20 && z <= 22): BaiBoInput {
  return {
    x0: 0,
    x1: 30,
    z0: 0,
    z1: 60,
    song: (x) => SONG(x),
    dat: () => true,
    chan,
    waterY: WATER_Y,
    wx: (x) => x,
    wz: (z) => z,
    mat: new THREE.MeshBasicMaterial(),
    batched: false,
  };
}

function bai(g: THREE.Group): THREE.Mesh {
  const m = g.children.find((o): o is THREE.Mesh => o instanceof THREE.Mesh && !(o instanceof THREE.InstancedMesh));
  if (!m) throw new Error('không có bãi');
  return m;
}

describe('bãi bờ sông (bản thử kinh đô bớt ô vuông)', () => {
  it('bãi chỉ nhô ra sông, không quá RONG ô, nằm sát mặt nước; mặt bãi quay lên', () => {
    const p = bai(buildBaiBo(input())).geometry.getAttribute('position');
    const n = bai(buildBaiBo(input())).geometry.getAttribute('normal');
    expect(p.count).toBeGreaterThan(0);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      // Bờ tây ở x = 10, bờ đông ở x = 17: bãi trong khoảng ấy, không quá RONG ô từ bờ (đá mép bãi nhô thêm chút).
      const tuBo = Math.min(Math.abs(x - 10), Math.abs(x - 17));
      expect(x).toBeGreaterThan(10 - 0.1);
      expect(x).toBeLessThan(17 + 0.1);
      expect(tuBo).toBeLessThan(RONG + 0.35);
      expect(y).toBeLessThan(WATER_Y + 0.35);
    }
    // Mặt bãi (không kể đá) quay lên.
    let up = 0;
    for (let i = 0; i < n.count; i++) if (n.getY(i) > 0.5) up++;
    expect(up / n.count).toBeGreaterThan(0.6);
  });

  it('bãi lồi lõm: có quãng có bãi, có quãng kè trơn', () => {
    const p = bai(buildBaiBo(input(() => false))).geometry.getAttribute('position');
    const z = new Set<number>();
    for (let i = 0; i < p.count; i++) if (p.getX(i) < 13) z.add(Math.floor(p.getZ(i)));
    expect(z.size).toBeGreaterThan(10);
    expect(z.size).toBeLessThan(58);
  });

  it('chừa bến: không bãi, không lau sậy quanh ô phải chừa', () => {
    const g = buildBaiBo(input(() => false));
    const chan = input();
    const g2 = buildBaiBo(chan);
    // Dọc quãng bờ của ô phải chừa (z 20..23) không có bãi; ngoài đó bãi mờ dần (`MO_DAN`).
    const gan = (x: number, z: number) => x < 13 && z > 20.01 && z < 22.99;
    const p = bai(g2).geometry.getAttribute('position');
    for (let i = 0; i < p.count; i++) expect(gan(p.getX(i), p.getZ(i))).toBe(false);
    const m = new THREE.Matrix4();
    const v = new THREE.Vector3();
    g2.traverse((o) => {
      if (!(o instanceof THREE.InstancedMesh)) return;
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m);
        v.setFromMatrixPosition(m);
        expect(gan(v.x, v.z)).toBe(false);
      }
    });
    // Dựng lại cùng đầu vào ra y hệt (hạt giống cố định).
    const a = bai(g).geometry.getAttribute('position').array;
    const b = bai(buildBaiBo(input(() => false))).geometry.getAttribute('position').array;
    expect(Array.from(b)).toEqual(Array.from(a));
  });
});
