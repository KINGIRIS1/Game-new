// Phần dùng chung của công trình vẽ trên móng mới (mục "Kế hoạch: công trình to hơn" ở docs/thiet-ke.md).
// Mỗi công trình một tệp trong thư mục này, theo bản vẽ ô con ở docs/bo-cuc-cong-trinh.md (đọc bằng `Lot`).
// Nguyên tắc: người, thú, đồ vật giữ cỡ như dáng cũ; phần chính to hơn dáng cũ chừng 15–30%; móng rộng ra để có sân,
// lối, rào; không thu tâm như dáng cũ (setSpread): mỗi phần đứng trong khối chữ của nó và to dần tại chỗ.
// Gốc tọa độ là tâm móng, mặt trước hướng +z, đơn vị là ô đất.

import * as THREE from 'three';
import type { TuongId } from '../../game/defs';
import type { NgaiAi } from '../../game/kinhDo';
import { boatRoof, type Roof, roofFor } from '../buildings';
import type { BridgeBanks } from '../benKia';
import type { Job } from '../people';
import { C } from '../palette';
import { seeded, type ShapeBuilder } from '../shapes';
import type { ToonModel } from '../toon';

/** Người, lính gác đứng trên công trình móng mới cao chừng này lần dáng gốc (như ở công trình cấp 5 dáng cũ). */
export const PERSON_SCALE = 0.85 * 1.05;

/** Cỡ phần chính theo cấp: 85% ở cấp 1 tới 105% ở cấp 5, như dáng cũ; cấp 6–8 cao lên chứ không rộng ra. */
export const partScale = (level: number) => 0.8 + 0.05 * Math.min(level, 5);

/** Người đứng trên móng (tọa độ móng, mô hình không phóng to). `walk`: đi qua lại chừng này ô. */
export interface LotSpot {
  job: Job;
  x: number;
  y: number;
  z: number;
  ry: number;
  walk?: number;
}

/** Màu sân đất nện: sáng hơn đất trồng để móng không nặng màu giữa cỏ. */
export const YARD = 0xcfb07a;

/**
 * Đường viền sân (nửa cạnh `h`): hình vuông bo góc bán kính `r`, mép lõm vào so le tới `lech` theo nhiễu mượt, như sân
 * đất nện người đi mòn chứ không cắt vuông. Trả các điểm (x, z) đi một vòng.
 */
function vienSan(h: number, r: number, lech: number, rand: () => number): [number, number][] {
  const pts: [number, number][] = [];
  const cs: [number, number][] = [
    [h - r, h - r],
    [-(h - r), h - r],
    [-(h - r), -(h - r)],
    [h - r, -(h - r)],
  ];
  const buoc = 0.14;
  cs.forEach(([cx, cz], k) => {
    const a0 = (k * Math.PI) / 2;
    // Cung góc.
    for (let i = 0; i < 4; i++) {
      const a = a0 + (i / 4) * (Math.PI / 2);
      pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
    }
    // Cạnh thẳng tới góc kế.
    const [nx, nz] = cs[(k + 1) % 4];
    const a1 = a0 + Math.PI / 2;
    const sx = cx + Math.cos(a1) * r;
    const sz = cz + Math.sin(a1) * r;
    const ex = nx + Math.cos(a1) * r;
    const ez = nz + Math.sin(a1) * r;
    const n = Math.max(1, Math.round(Math.hypot(ex - sx, ez - sz) / buoc));
    for (let i = 0; i < n; i++) pts.push([sx + ((ex - sx) * i) / n, sz + ((ez - sz) * i) / n]);
  });
  // Lõm vào so le: nhiễu một chiều theo vòng, làm mượt hai lượt cho mép lượn chứ không răng cưa.
  let d = pts.map(() => rand());
  for (let pass = 0; pass < 2; pass++) d = d.map((_, i) => (d[(i + d.length - 1) % d.length] + d[i] + d[(i + 1) % d.length]) / 3);
  return pts.map(([x, z], i) => {
    const len = Math.hypot(x, z) || 1;
    const k = (lech * d[i]) / len;
    return [x - x * k, z - z * k];
  });
}

/**
 * Sân phủ cả móng `tiles` ô: đất nện bo góc, mép lượn so le (không cắt vuông như khối hộp), vài viên đá kê và khóm cỏ
 * lấn ở mép sân. Viền cỏ quanh móng (`VIEN_MONG`) đủ để hai nhà đứng gần nhau vẫn rõ ranh.
 */
export function yard(m: ToonModel, tiles: number, color: number = YARD): void {
  const h = (tiles - 0.06) / 2;
  // Mỗi loại sân một dáng cố định theo hạt giống: lần nào dựng cũng y nhau (ảnh công trình vẽ sẵn khớp dấu).
  const rand = seeded(tiles * 7919 + color);
  const vien = vienSan(h, Math.min(0.6, tiles * 0.16), Math.min(0.2, tiles * 0.05), rand);
  const shape = new THREE.Shape(vien.map(([x, z]) => new THREE.Vector2(x, -z)));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false, curveSegments: 1 });
  geo.rotateX(-Math.PI / 2);
  m.plain.add(geo, color, 0, 0, 0);
  // Đá kê, khóm cỏ rải ở mép sân (không đều, chỗ có chỗ không).
  for (let i = 0; i < vien.length; i++) {
    const [x, z] = vien[i];
    const r = rand();
    if (r < 0.05) {
      const s = 0.06 + rand() * 0.05;
      m.plain.add(new THREE.DodecahedronGeometry(s, 0), rand() < 0.5 ? C.rock : C.rockDark, x * 0.98, s * 0.3, z * 0.98, [rand() * 3, rand() * 3, rand() * 3], [1.3, 0.6, 1]);
    } else if (r < 0.16) {
      // Khóm cỏ: ba lá chếch ra, chân lẫn mép sân.
      for (let k = 0; k < 3; k++) {
        const a = rand() * Math.PI * 2;
        const hl = 0.1 + rand() * 0.07;
        m.plain.cone(0.022, hl, C.leaf[k % 4], x + Math.cos(a) * 0.04, hl / 2, z + Math.sin(a) * 0.04, [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35], 4);
      }
    }
  }
}

/** Hàng rào cột chạm quanh mép móng, đầu cột bọc đồng, chừa cổng rộng `gate` giữa mặt trước. */
export function postFence(m: ToonModel, half: number, gate: number, step = 0.62): void {
  const p = m.plain;
  const n = Math.round((2 * half) / step);
  const posts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = -half + (i * 2 * half) / n;
    posts.push([t, -half], [-half, t], [half, t]);
    if (Math.abs(t) > gate / 2) posts.push([t, half]);
  }
  for (const [x, z] of posts) {
    p.cyl(0.045, 0.05, 0.55, C.woodDark, x, 0.3, z, undefined, 6);
    p.sphere(0.065, C.bronze, x, 0.6, z, [1, 1, 1], 6);
  }
  const rail = 0.42;
  p.box(2 * half, 0.05, 0.05, C.wood, 0, rail, -half);
  for (const s of [-1, 1]) {
    p.box(0.05, 0.05, 2 * half, C.wood, s * half, rail, 0);
    const len = half - gate / 2;
    p.box(len, 0.05, 0.05, C.wood, s * (gate / 2 + len / 2), rail, half);
  }
}

/** Khung chụp cho scripts/chup-cong-trinh.mjs: nửa chiều cao khung (ô), độ cao tâm nhìn, điểm ảnh mỗi ô. */
export interface View {
  half: number;
  lookY: number;
  px: number;
}

/**
 * Thuyền neo theo bến hay làng chài (tọa độ móng; world.ts đặt ở mặt nước). `fishing`: thuyền đánh cá bơi chậm vòng
 * quanh chỗ neo (x, z), xa nhất `span` ô dọc bờ, người chèo theo nhịp.
 */
export interface Dock {
  kind: 'small' | 'trader' | 'fishing';
  x: number;
  z: number;
  ry: number;
  scale?: number;
  span?: number;
  /** Thuyền buôn lớn hai buồm (bến cấp 10); thuyền đánh cá có buồm cói (làng chài cấp 10). */
  big?: boolean;
}

/** Một công trình vẽ trên móng mới. */
/** Tùy chọn dáng theo trạng thái công trình (không theo cấp). */
export interface LotOpts {
  /** Ruộng đã bồi phù sa: nước ruộng đục đỏ nâu. */
  boi?: boolean;
  /** Cầu: mặt bờ ở hai đầu cầu, để đầu cầu gác đúng lên bờ. Bỏ trống là bờ bậc 0. */
  banks?: BridgeBanks;
  /** Bậc lên thành: cao chừng này từ chân bậc lên tới mặt đoạn thành kề bên. Bỏ trống là cao như thành Cổ Loa. */
  rise?: number;
  /** Doanh trại: tướng của từng doanh theo thứ tự (mỗi doanh một nhà dài, cờ màu tướng). Bỏ trống là một doanh mỗi cấp. */
  doanh?: TuongId[];
  /** Doanh trại: lính đứng tập trong sân (binh chủng, bậc binh khí), theo thứ tự chỗ đứng. Bỏ trống là lính mẫu. */
  linh?: { kind: LinhTap; tier: number }[];
  /** Doanh trại: đã có lính nỏ (chương 4), giá binh khí có thêm nỏ. */
  no?: boolean;
  /** Nơi ở của binh chủng: bậc binh khí đã rèn, lính (voi) đứng tập cầm đúng binh khí ấy. */
  tier?: number;
  /** Nhà thuốc nam: số thương binh đang nằm (chõng có người). */
  thuong?: number;
  /** Điện: người ngồi ngai (`ngaiCua` ở `kinhDo.ts`); bỏ trống là Vua Hùng. Khác Vua Hùng thì có tượng Vua Hùng trên hiên. */
  ngai?: NgaiAi;
}

/** Binh chủng đứng tập trong sân doanh trại (voi chiến ở chuồng voi). */
export type LinhTap = 'giao' | 'cung' | 'no';

export interface CongTrinh {
  /** Cạnh móng (ô). */
  tiles: number;
  make: (level: number, opts?: LotOpts) => THREE.Group;
  /** Mọi chỗ đứng của người ở cấp này; world.ts lấy đúng số người đang làm (hay 1–2 người) từ đầu danh sách. */
  spots: (level: number) => LotSpot[];
  view: View;
  /** Thuyền neo (bến, làng chài). */
  docks?: (level: number) => Dock[];
}

/** Điểm (x, y, z) trong tọa độ móng. */
export type V3 = [number, number, number];

/** Thanh tròn bán kính `r` nối hai điểm `a`, `c` (tre, cán, dây chéo...). */
export function rod(b: ShapeBuilder, a: V3, c: V3, r: number, color: number, seg = 5): void {
  const from = new THREE.Vector3(...a);
  const dir = new THREE.Vector3(...c).sub(from);
  const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()));
  b.cyl(r, r, dir.length(), color, from.x + dir.x / 2, from.y + dir.y / 2, from.z + dir.z / 2, [e.x, e.y, e.z], seg);
}

/**
 * Mái công trình giản lược (kiểu một mái chính, `docs/thiet-ke.md` mục Giản lược công trình): mái theo cấp, bỏ dải
 * đồng hoa văn cấp 9; chim Lạc cấp 10 giữ.
 */
export const maiGon = (level: number): Roof => ({ ...roofFor(level), pattern: false });

/** Mái tranh của phần phụ công trình giản lược: không tranh màu ngói với khối chính. */
export const MAI_TRANH: Roof = { main: C.thatch, dark: C.thatchDark, trim: null };

/**
 * Lán mở tâm (x, z), rộng `w` theo x, sâu `d` theo z, cột cao `h`, mái thuyền theo `roof`: hai hàng cột (thêm cột giữa
 * khi dài quá 1,6 ô), xà dọc đỡ mái.
 */
export function lanMo(m: ToonModel, x: number, z: number, w: number, d: number, h: number, roof: Roof, lift = 0.18, postR = 0.045): void {
  const p = m.plain;
  const xs = w > 1.6 ? [-w / 2, 0, w / 2] : [-w / 2, w / 2];
  for (const dx of xs) for (const dz of [-d / 2, d / 2]) p.cyl(postR, postR * 1.2, h, C.woodDark, x + dx, h / 2, z + dz, undefined, 6);
  for (const dz of [-d / 2, d / 2]) p.box(w + 0.08, 0.06, 0.06, C.wood, x, h, z + dz);
  boatRoof(m, roof, { length: w + 0.32, width: d + 0.28, lift, drop: (d + 0.28) * 0.28, thickness: 0.05 }, x, h + 0.24, z);
}
