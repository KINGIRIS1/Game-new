import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { NenDat, RAMP, type NenInput } from './nenDat';

/** Lưới thử 8×8: hàng z = 7 là sông, gò bậc 2 ở giữa, một ô bậc 4 sát gò. */
const G = 8;
const LEVEL = 0.3;
const RIVER_Y = -0.4;
const level = (x: number, z: number): number | null => {
  if (z === 7) return null;
  if (x === 1 && z === 1) return 4;
  if (x >= 3 && x <= 4 && z >= 2 && z <= 3) return 2;
  return 1;
};

function input(flat: Set<string> = new Set(), top = level): NenInput {
  return {
    grid: G,
    top: (x, z) => {
      const h = top(x, z);
      return h === null ? null : h * LEVEL;
    },
    riverY: RIVER_Y,
    flat: (x, z) => flat.has(`${x},${z}`),
    colors: (_x, _z, out) => {
      out.lo.setHex(0x88aa44);
      out.hi.setHex(0x88aa44);
      out.earthTop.setHex(0xa77e4e);
      out.earthFoot.setHex(0x8a6440);
    },
    origin: 0,
    margin: 2,
  };
}

/** Dựng nền, gom mọi mảnh thành một hình để soi. */
function buildNen(inp: NenInput): { nen: NenDat; geometry: THREE.BufferGeometry; heightAt: (x: number, z: number) => number } {
  const nen = new NenDat(inp, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  const geos = nen.parts.map((m) => m.geometry);
  const geometry = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'color']) {
    const arrays = geos.map((g) => g.getAttribute(name).array as Float32Array);
    const all = new Float32Array(arrays.reduce((n, a) => n + a.length, 0));
    let o = 0;
    for (const a of arrays) {
      all.set(a, o);
      o += a.length;
    }
    geometry.setAttribute(name, new THREE.BufferAttribute(all, 3));
  }
  return { nen, geometry, heightAt: (x, z) => nen.heightAt(x, z) };
}

interface Tri {
  p: THREE.Vector3[];
  n: THREE.Vector3;
}

function triangles(geo: THREE.BufferGeometry): Tri[] {
  const p = geo.getAttribute('position');
  const out: Tri[] = [];
  for (let i = 0; i < p.count; i += 3) {
    const v = [0, 1, 2].map((k) => new THREE.Vector3(p.getX(i + k), p.getY(i + k), p.getZ(i + k)));
    out.push({ p: v, n: new THREE.Vector3().subVectors(v[2], v[1]).cross(v[0].clone().sub(v[1])).normalize() });
  }
  return out;
}

/**
 * Mặt đất kín: lấy vài điểm trên mỗi cạnh tam giác (không kể cạnh đứng thẳng), mỗi điểm phải nằm trên cạnh của đúng hai
 * tam giác (cạnh ô phẳng hai tam giác giáp ô chia nhỏ thì nằm trên nhiều đoạn ngắn thẳng hàng). Trả các điểm hở.
 */
function openPoints(tris: Tri[], keep: (p: THREE.Vector3) => boolean): THREE.Vector3[] {
  const segs: [THREE.Vector3, THREE.Vector3][] = [];
  for (const t of tris) for (let k = 0; k < 3; k++) segs.push([t.p[k], t.p[(k + 1) % 3]]);
  const on = (q: THREE.Vector3, [a, b]: [THREE.Vector3, THREE.Vector3]) => {
    const ab = b.clone().sub(a);
    const len2 = ab.lengthSq();
    const t = q.clone().sub(a).dot(ab) / len2;
    if (t < -1e-6 || t > 1 + 1e-6) return false;
    return a.clone().addScaledVector(ab, t).distanceTo(q) < 1e-5;
  };
  const out: THREE.Vector3[] = [];
  for (const [a, b] of segs) {
    if (Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.z - b.z) < 1e-6) continue;
    for (const f of [0.25, 0.5, 0.75]) {
      const q = a.clone().lerp(b, f);
      if (!keep(q)) continue;
      let n = 0;
      for (const s of segs) {
        if (Math.min(s[0].x, s[1].x) > q.x + 1e-5 || Math.max(s[0].x, s[1].x) < q.x - 1e-5) continue;
        if (Math.min(s[0].z, s[1].z) > q.z + 1e-5 || Math.max(s[0].z, s[1].z) < q.z - 1e-5) continue;
        if (on(q, s)) n++;
      }
      if (n !== 2) out.push(q);
    }
  }
  return out;
}

describe('nền đất bờ vát', () => {
  const nen = buildNen(input());
  const tris = triangles(nen.geometry);

  it('mặt đất không hở kẽ: đỉnh trùng chỗ thì trùng độ cao', () => {
    const at = new Map<string, number>();
    for (const t of tris) {
      for (const v of t.p) {
        const k = `${v.x.toFixed(4)},${v.z.toFixed(4)}`;
        const y = at.get(k);
        if (y === undefined) at.set(k, v.y);
        else expect(v.y).toBeCloseTo(y, 5);
      }
    }
  });

  it('giữa ô phẳng đúng mặt đất của ô, ô sông không vẽ', () => {
    for (const t of tris) {
      for (const v of t.p) {
        const tx = Math.floor(v.x);
        const tz = Math.floor(v.z);
        const inner = (f: number) => f > RAMP - 1e-4 && f < 1 - RAMP + 1e-4;
        if (tx < 0 || tz < 0 || tx >= G || tz >= G || !inner(v.x - tx) || !inner(v.z - tz)) continue;
        const h = level(tx, tz);
        expect(h).not.toBeNull();
        expect(v.y).toBeCloseTo(h! * LEVEL, 5);
      }
    }
  });

  it('dốc nằm trong ô cao, ô thấp giữ phẳng trọn ô', () => {
    // Ô (0, 0) bậc 1 chạm góc ô bậc 4 (1, 1): mọi đỉnh trong ô (0, 0) nằm đúng mặt ô.
    for (const t of tris) for (const v of t.p) if (v.x >= 0 && v.x <= 1 && v.z >= 0 && v.z <= 1) expect(v.y).toBeCloseTo(LEVEL, 5);
  });

  it('mép đất giáp sông dốc xuống đáy sông', () => {
    expect(nen.heightAt(2.5, 6.5)).toBeCloseTo(LEVEL, 5);
    expect(nen.heightAt(2.5, 7)).toBeCloseTo(RIVER_Y, 5);
  });

  it('nền nới ra ngoài lưới, mang bậc của ô mép', () => {
    expect(nen.heightAt(-1.5, 3.5)).toBeCloseTo(LEVEL, 5);
    expect(tris.some((t) => t.p.some((v) => v.x < -1.5))).toBe(true);
  });

  it('ô phẳng trọn chỉ vẽ hai tam giác', () => {
    const plain = buildNen({ ...input(new Set(), () => 1), margin: 0 });
    expect(plain.geometry.getAttribute('position').count).toBe(G * G * 6);
  });

  it('heightAt khớp đúng hình đã vẽ', () => {
    const ray = new THREE.Raycaster();
    const mesh = new THREE.Mesh(nen.geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    for (let i = 0; i < 400; i++) {
      const px = 0.05 + ((i * 37) % 97) / 97 * 6.9;
      const pz = 0.05 + ((i * 61) % 89) / 89 * 6.8;
      ray.set(new THREE.Vector3(px, 10, pz), new THREE.Vector3(0, -1, 0));
      const hit = ray.intersectObject(mesh)[0];
      expect(hit).toBeDefined();
      expect(nen.heightAt(px, pz)).toBeCloseTo(hit.point.y, 4);
    }
  });

  it('mặt phẳng màu cỏ, sườn thoải cũng màu cỏ, pháp tuyến dốc làm mượt mà mặt phẳng vẫn hướng thẳng lên', () => {
    const geo = nen.geometry;
    const n = geo.getAttribute('normal');
    const c = geo.getAttribute('color');
    const grass = new THREE.Color(0x88aa44);
    let slopes = 0;
    tris.forEach((t, i) => {
      for (let k = 0; k < 3; k++) {
        const o = i * 3 + k;
        if (t.n.y > 0.999) {
          expect(n.getY(o)).toBeCloseTo(1, 5);
          expect(c.getX(o)).toBeCloseTo(grass.r, 5);
          expect(c.getY(o)).toBeCloseTo(grass.g, 5);
        } else {
          slopes++;
          // Sườn thoải giữ màu cỏ (đồng màu), chỉ lẫn đốm đá lộ; vách đứng thì toàn đất.
          expect(c.getX(o)).toBeGreaterThanOrEqual(grass.r - 1e-6);
        }
      }
    });
    expect(slopes).toBeGreaterThan(0);
  });

  describe('ô giữ phẳng', () => {
    // Ô (3, 2) thuộc gò bậc 2, kề ô bậc 1 (2, 2) cũng giữ phẳng ở phía tây, kề ô thường bậc 1 (3, 1) ở phía bắc;
    // ô (2, 6) kề sông ở phía nam; ô (5, 5) giữa đất phẳng.
    const flat = new Set(['3,2', '2,2', '2,6', '5,5']);
    const fn = buildNen(input(flat));
    const ft = triangles(fn.geometry);

    it('phẳng trọn ô tới tận mép', () => {
      for (const [x, z] of [
        [3, 2],
        [2, 2],
        [2, 6],
        [5, 5],
      ]) {
        for (const [u, v] of [
          [0.01, 0.01],
          [0.5, 0.01],
          [0.99, 0.5],
          [0.15, 0.85],
        ]) {
          expect(fn.heightAt(x + u, z + v)).toBeCloseTo(level(x, z)! * LEVEL, 5);
        }
      }
    });

    it('ô thường thấp hơn ô giữ phẳng bên cạnh thì phẳng trọn tới mép (ô giữ phẳng dựng vách kè xuống)', () => {
      // Ô (3, 1) bậc 1 giáp ô giữ phẳng bậc 2 (3, 2) ở mép nam: không dốc lên, phẳng tới mép.
      expect(fn.heightAt(3.5, 1.5)).toBeCloseTo(LEVEL, 5);
      expect(fn.heightAt(3.5, 1 + (1 - RAMP / 2))).toBeCloseTo(LEVEL, 5);
      expect(fn.heightAt(3.5, 1.9999)).toBeCloseTo(LEVEL, 3);
      // Không giữ phẳng thì dốc nằm trong ô cao (3, 2), ô (3, 1) phẳng trọn ô.
      expect(nen.heightAt(3.5, 1 + (1 - RAMP / 2))).toBeCloseTo(LEVEL, 5);
      // Ô thường cùng bậc (4, 2) giáp ô giữ phẳng (3, 2): mép chung phẳng ngang.
      expect(fn.heightAt(4.01, 2.5)).toBeCloseTo(2 * LEVEL, 5);
    });

    it('mép cao hơn ô bên cạnh, hay sông, thì có vách đứng màu đất quay ra ngoài, mặt đất vẫn kín', () => {
      const walls = ft.filter((t) => Math.abs(t.n.y) < 1e-4);
      // Vách phía tây ô (3, 2) xuống ô giữ phẳng bậc 1 (2, 2), vách phía nam ô (2, 6) xuống đáy sông.
      expect(walls.some((t) => t.p.every((v) => Math.abs(v.x - 3) < 1e-6) && t.n.x < -0.99)).toBe(true);
      expect(walls.some((t) => t.p.every((v) => Math.abs(v.z - 7) < 1e-6) && t.n.z > 0.99)).toBe(true);
      // Mép bắc ô (3, 2) giáp ô thường thấp hơn (3, 1): cũng dựng vách quay ra bắc.
      expect(walls.some((t) => t.p.every((v) => Math.abs(v.z - 2) < 1e-6 && v.x > 3 + RAMP - 1e-6) && t.n.z < -0.99)).toBe(true);
      // Mặt đất kín, trừ bìa ngoài cùng của nền và mép sông (chân dốc, chân vách xuống đáy sông).
      const inside = (q: THREE.Vector3) => q.x > -2 + 1e-4 && q.x < G + 2 - 1e-4 && q.z > -2 + 1e-4 && q.z < 7 - 1e-4;
      expect(openPoints(ft, inside)).toEqual([]);
      expect(openPoints(tris, inside)).toEqual([]);
    });

    it('heightAt khớp đúng hình đã vẽ quanh ô giữ phẳng', () => {
      const ray = new THREE.Raycaster();
      const mesh = new THREE.Mesh(fn.geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
      for (let i = 0; i < 400; i++) {
        const px = 0.05 + ((i * 37) % 97) / 97 * 6.9;
        const pz = 0.05 + ((i * 61) % 89) / 89 * 6.8;
        ray.set(new THREE.Vector3(px, 10, pz), new THREE.Vector3(0, -1, 0));
        const hit = ray.intersectObject(mesh)[0];
        expect(hit).toBeDefined();
        expect(fn.heightAt(px, pz)).toBeCloseTo(hit.point.y, 4);
      }
    });
  });

  describe('mặt đất làm mượt (doc): sườn thoải, móng là thềm phẳng', () => {
    // Ô (1, 1) bậc 4 và gò (3..4, 2..3) bậc 2 là móng; ô (2, 1) là đường (giữ phẳng mềm).
    const flats = new Set(['1,1', '3,2', '4,2', '3,3', '4,3', '2,1']);
    const inp = { ...input(flats), soft: (x: number, z: number) => x === 2 && z === 1, doc: 4 };
    const dn = buildNen(inp);
    const dt = triangles(dn.geometry);

    it('móng cao không dựng vách xuống đất quanh nó: đất lên tới mép móng rồi thấp dần ra xa, móng vẫn phẳng', () => {
      const walls = dt.filter((t) => Math.abs(t.n.y) < 1e-4 && t.p.every((v) => v.z < 7 - 1e-6));
      expect(walls).toEqual([]);
      // Móng phẳng trọn ô.
      for (const [u, v] of [[0.02, 0.02], [0.5, 0.5], [0.98, 0.98]]) expect(dn.heightAt(1 + u, 1 + v)).toBeCloseTo(4 * LEVEL, 5);
      // Mép tây ô bậc 4 (x = 1): đất giáp mép lên tới mặt móng, ra xa thì thấp dần.
      expect(dn.heightAt(0.9999, 1.5)).toBeCloseTo(4 * LEVEL, 3);
      expect(dn.heightAt(0.5, 1.5)).toBeLessThan(4 * LEVEL);
      expect(dn.heightAt(0.5, 1.5)).toBeGreaterThan(dn.heightAt(-0.5, 1.5));
      // Đường (2, 1) nằm trên sườn: thôi giữ phẳng, dốc theo từ móng bậc 4 xuống.
      expect(dn.heightAt(2.05, 1.5)).toBeGreaterThan(dn.heightAt(2.95, 1.5) + 0.1);
    });

    it('sườn thoải: không chỗ nào trên đất thường dốc quá một bậc mỗi ô, trừ ô kẹt giữa hai móng', () => {
      // Ô (6, 4) ở xa mọi móng: quanh nó mặt đất chỉ chênh rất ít.
      const far = dt.filter((t) => t.p.every((v) => v.x >= 5.5 && v.x <= 7.5 && v.z >= 3.5 && v.z <= 5.5));
      expect(far.length).toBeGreaterThan(0);
      for (const t of far) expect(t.n.y).toBeGreaterThan(Math.cos(Math.atan(LEVEL)));
    });

    it('mặt đất vẫn kín và heightAt khớp hình đã vẽ', () => {
      const inside = (q: THREE.Vector3) => q.x > -2 + 1e-4 && q.x < G + 2 - 1e-4 && q.z > -2 + 1e-4 && q.z < 7 - 1e-4;
      expect(openPoints(dt, inside)).toEqual([]);
      const ray = new THREE.Raycaster();
      const mesh = new THREE.Mesh(dn.geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
      for (let i = 0; i < 300; i++) {
        const px = 0.05 + ((i * 37) % 97) / 97 * 6.9;
        const pz = 0.05 + ((i * 61) % 89) / 89 * 6.8;
        ray.set(new THREE.Vector3(px, 10, pz), new THREE.Vector3(0, -1, 0));
        const hit = ray.intersectObject(mesh)[0];
        expect(dn.heightAt(px, pz)).toBeCloseTo(hit.point.y, 4);
      }
    });

    it('đường trên đất bằng, xa chỗ chênh bậc, vẫn giữ phẳng như cũ', () => {
      const bang = (): number | null => 1;
      const far = buildNen({ ...input(new Set(['6,5']), bang), soft: () => true, doc: 4 });
      expect(far.heightAt(6.5, 5.5)).toBeCloseTo(LEVEL, 5);
      expect(far.heightAt(6.01, 5.5)).toBeCloseTo(LEVEL, 5);
    });
  });

  describe('bệ nền: móng đắp cao hơn đất bên cạnh đứng trên bệ kè thấp', () => {
    // Như trên: ô (1, 1) bậc 4 và gò (3..4, 2..3) bậc 2 là móng có bệ; ô (5, 5) bậc 1 là móng có bệ trên đất bằng.
    const BE = 0.25;
    const flats = new Set(['1,1', '3,2', '4,2', '3,3', '4,3', '5,5']);
    const inp: NenInput = { ...input(flats), doc: 1, be: { o: (x, z) => flats.has(`${x},${z}`), cao: (chenh) => Math.min(chenh, BE) } };
    const bn = buildNen(inp);
    const bt = triangles(bn.geometry);
    const ke = (x0: number, x1: number, z0: number, z1: number) =>
      bt.filter((t) => Math.abs(t.n.y) < 1e-4 && t.p.every((v) => v.x >= x0 - 1e-6 && v.x <= x1 + 1e-6 && v.z >= z0 - 1e-6 && v.z <= z1 + 1e-6));

    it('đất giáp mép móng cao dừng ở chân bệ, thấp hơn mặt móng đúng một bệ, rồi dốc thoải ra xa', () => {
      expect(bn.heightAt(1.5, 1.5)).toBeCloseTo(4 * LEVEL, 5);
      expect(bn.heightAt(0.9999, 1.5)).toBeCloseTo(4 * LEVEL - BE, 3);
      expect(bn.heightAt(0.5, 1.5)).toBeLessThan(4 * LEVEL - BE);
      expect(bn.heightAt(0.5, 1.5)).toBeGreaterThan(bn.heightAt(-0.5, 1.5));
      // Vách kè đứng quanh móng, cao đúng một bệ.
      const west = ke(1, 1, 1, 2);
      expect(west.length).toBeGreaterThan(0);
      for (const t of west) for (const v of t.p) expect(v.y).toBeGreaterThanOrEqual(4 * LEVEL - BE - 1e-5);
    });

    it('móng ngang đất bên cạnh thì không có bệ: đất lên tới mép như cũ', () => {
      expect(bn.heightAt(5.9999, 5.5)).toBeCloseTo(LEVEL, 5);
      expect(ke(5, 6, 5, 6)).toEqual([]);
    });

    it('không có `be` thì y như cũ', () => {
      const cu = buildNen({ ...input(flats), doc: 1 });
      expect(cu.heightAt(0.9999, 1.5)).toBeCloseTo(4 * LEVEL, 3);
    });

    it('mặt đất vẫn kín và heightAt khớp hình đã vẽ', () => {
      const inside = (q: THREE.Vector3) => q.x > -2 + 1e-4 && q.x < G + 2 - 1e-4 && q.z > -2 + 1e-4 && q.z < 7 - 1e-4;
      expect(openPoints(bt, inside)).toEqual([]);
      const ray = new THREE.Raycaster();
      const mesh = new THREE.Mesh(bn.geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
      for (let i = 0; i < 300; i++) {
        const px = 0.05 + ((i * 37) % 97) / 97 * 6.9;
        const pz = 0.05 + ((i * 61) % 89) / 89 * 6.8;
        ray.set(new THREE.Vector3(px, 10, pz), new THREE.Vector3(0, -1, 0));
        const hit = ray.intersectObject(mesh)[0];
        expect(bn.heightAt(px, pz)).toBeCloseTo(hit.point.y, 4);
      }
    });
  });

  it('đổi vài ô rồi dựng lại từng phần thì y như dựng mới từ đầu, kể cả ô sát mép mảnh và mép lưới', () => {
    // Lưới 60×60, dải ngoài 2 ô: khung 64 ô, chia mảnh 26 ô (ô khung 24..27 nằm sát mép hai mảnh).
    const W = 60;
    const heights: number[] = Array.from({ length: W * W }, (_, i) => ((i * 7) % 5 === 0 ? 2 : 1));
    for (let x = 0; x < W; x++) heights[(W - 1) * W + x] = -1;
    const flats = new Set<number>([5 * W + 5]);
    const inp = (): NenInput => ({
      grid: W,
      top: (x, z) => (heights[z * W + x] < 0 ? null : heights[z * W + x] * LEVEL),
      riverY: RIVER_Y,
      flat: (x, z) => x >= 0 && z >= 0 && x < W && z < W && flats.has(z * W + x),
      // Như World: đường giữ phẳng mềm, có dốc thoải quanh móng cao, móng có bệ.
      soft: (x, z) => (x + z) % 3 === 0,
      doc: 4,
      be: { o: (x, z) => x >= 0 && z >= 0 && x < W && z < W && flats.has(z * W + x), cao: (c) => Math.min(c, 0.2) },
      colors: (_x, _z, out) => {
        out.lo.setHex(0x88aa44);
        out.hi.setHex(0x99bb55);
        out.earthTop.setHex(0xa77e4e);
        out.earthFoot.setHex(0x8a6440);
      },
      origin: 0,
      margin: 2,
    });
    const live = new NenDat(inp(), new THREE.MeshBasicMaterial());
    const changed = [22 * W + 22, 23 * W + 24, 24 * W + 23, 0, 3 * W, W * 30 - 1, 40 * W + 41];
    heights[22 * W + 22] = 4;
    heights[3 * W] = 3;
    heights[W * 30 - 1] = 0;
    flats.add(23 * W + 24).add(24 * W + 23).add(0).add(40 * W + 41);
    flats.delete(5 * W + 5);
    changed.push(5 * W + 5);
    live.update(changed);
    const fresh = new NenDat(inp(), new THREE.MeshBasicMaterial());
    const dump = (n: NenDat) => {
      const out: string[] = [];
      for (const m of n.parts) {
        const p = m.geometry.getAttribute('position');
        const nn = m.geometry.getAttribute('normal');
        const c = m.geometry.getAttribute('color');
        for (let i = 0; i < p.count; i += 3) {
          const row: string[] = [];
          for (let k = i; k < i + 3; k++) row.push([p.getX(k), p.getY(k), p.getZ(k), nn.getX(k), nn.getY(k), nn.getZ(k), c.getX(k), c.getY(k), c.getZ(k)].map((v) => v.toFixed(3)).join(','));
          out.push(row.join('|'));
        }
      }
      return out.sort();
    };
    expect(dump(live)).toEqual(dump(fresh));
    for (let i = 0; i < 300; i++) {
      const px = -2 + ((i * 37) % 997) / 997 * 64;
      const pz = -2 + ((i * 61) % 991) / 991 * 61;
      expect(live.heightAt(px, pz)).toBeCloseTo(fresh.heightAt(px, pz), 6);
    }
  });
});

describe('màu nền pha qua mép ô (bản thử kinh đô bớt ô vuông)', () => {
  it('ô cạnh nhau khác màu: màu đỉnh đổi dần, không có ranh cứng thẳng theo mép ô', () => {
    // Nửa trái màu sẫm, nửa phải màu sáng (như rừng và đất đã mở); đất phẳng để chỉ soi màu.
    const inp: NenInput = {
      ...input(new Set(), () => 1),
      colors: (x, _z, out) => {
        const c = x < 4 ? 0x406020 : 0xc0e080;
        out.lo.setHex(c);
        out.hi.setHex(c);
        out.earthTop.setHex(0xa77e4e);
        out.earthFoot.setHex(0x8a6440);
      },
    };
    const { geometry } = buildNen(inp);
    const p = geometry.getAttribute('position');
    const c = geometry.getAttribute('color');
    // Gom màu theo từng điểm (đỉnh trùng của nhiều tam giác phải cùng màu: mặt liền màu).
    const at = new Map<string, number>();
    let ranh = 0;
    for (let i = 0; i < p.count; i++) {
      const key = `${p.getX(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
      const g = c.getY(i);
      const old = at.get(key);
      if (old !== undefined) expect(Math.abs(old - g)).toBeLessThan(1e-5);
      at.set(key, g);
      // Điểm có màu lưng chừng (không trọn màu sẫm, không trọn màu sáng): ranh đã loang.
      if (g > 0.4 && g < 0.82) ranh++;
    }
    expect(ranh).toBeGreaterThan(0);
    // Ranh không thẳng theo mép ô: trên đường x = 4 (mép ô), màu khác nhau theo z.
    const doc = [...at.entries()].filter(([k]) => Number(k.split(',')[0]) === 4).map(([, g]) => g);
    expect(Math.max(...doc) - Math.min(...doc)).toBeGreaterThan(0.05);
  });
});
