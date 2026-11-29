// Canh ảnh rừng 2D vẽ sẵn (public/anh-rung/rung.webp) khớp mẫu cây hiện tại, và ô ảnh mỗi cây đúng mẫu, đúng góc.
// Đổi dáng, màu cây thì chạy `node scripts/anh-rung.mjs` để vẽ lại ảnh.
// Phần vẽ tạo canvas khi nạp module: giả lập `document` cho đủ dùng, không cần trình duyệt.

import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';

const ctx = new Proxy({}, { get: (_t, k) => (k === 'canvas' ? {} : () => ({ addColorStop() {} })), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) });

describe('ảnh rừng 2D vẽ sẵn', () => {
  it('có ảnh, ảnh vẽ từ đúng mẫu cây hiện tại (lệch thì chạy node scripts/anh-rung.mjs)', async () => {
    const { rungHash } = await import('./anhRung');
    const { RUNG_DAU } = await import('./anhRungDau');
    const files = Object.keys(import.meta.glob('../../public/anh-rung/*.webp'));
    expect(files).toContain('../../public/anh-rung/rung.webp');
    expect(RUNG_DAU, 'ảnh cũ, mẫu cây đã đổi').toBe(rungHash());
  }, 20000);

  it('mỗi mẫu cây nhìn từ góc camera kinh đô nằm trọn trong ô ảnh, gốc cây đúng chỗ', async () => {
    const { rungScene, RUNG_MAU, RUNG_GOC, O_RONG, O_CAO, GOC_DAY } = await import('./anhRung');
    const EL = THREE.MathUtils.degToRad(38);
    const AZ = Math.PI / 4;
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400);
    cam.position.set(Math.cos(EL) * Math.sin(AZ), Math.sin(EL), Math.cos(EL) * Math.cos(AZ)).multiplyScalar(100);
    cam.lookAt(0, 0, 0);
    cam.updateMatrixWorld(true);
    const v = new THREE.Vector3();
    for (let m = 0; m < RUNG_MAU; m++) {
      for (let k = 0; k < RUNG_GOC; k++) {
        const g = rungScene(m, k);
        g.updateMatrixWorld(true);
        g.traverse((o) => {
          if (!(o instanceof THREE.Mesh)) return;
          const p = o.geometry.getAttribute('position');
          for (let i = 0; i < p.count; i++) {
            v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
            expect(Math.abs(v.x), `mẫu ${m} góc ${k}`).toBeLessThan(O_RONG / 2);
            expect(v.y, `mẫu ${m} góc ${k}`).toBeGreaterThan(-GOC_DAY * O_CAO);
            expect(v.y, `mẫu ${m} góc ${k}`).toBeLessThan((1 - GOC_DAY) * O_CAO);
          }
        });
      }
    }
  });

  it('ô ảnh của mỗi cây: đúng cột mẫu, hàng theo góc xoay gần nhất, không lấn ô bên', async () => {
    const { oAnh } = await import('./rung2d');
    const { RUNG_MAU, RUNG_GOC } = await import('./anhRung');
    for (let t = 0; t < RUNG_MAU; t++) {
      for (let k = 0; k < 40; k++) {
        const ry = (k / 40) * Math.PI * 2;
        const [u0, v0, du, dv] = oAnh(t, ry);
        expect(u0).toBeCloseTo(t / RUNG_MAU);
        expect(du).toBeCloseTo(1 / RUNG_MAU);
        expect(dv).toBeCloseTo(1 / RUNG_GOC);
        expect(v0).toBeGreaterThanOrEqual(-1e-9);
        expect(v0 + dv).toBeLessThanOrEqual(1 + 1e-9);
      }
    }
    // Góc 0 là hàng trên cùng của ảnh (v cao nhất), góc gần một vòng cũng về hàng ấy.
    expect(oAnh(0, 0)[1]).toBeCloseTo(1 - 1 / RUNG_GOC);
    expect(oAnh(0, Math.PI * 2 - 0.01)[1]).toBeCloseTo(1 - 1 / RUNG_GOC);
  });
});
