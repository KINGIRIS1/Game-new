// Phần dùng chung của doanh trại và bốn nơi ở (trại giáo, trại cung, chuồng voi, trại nỏ), kiểu Pháo đài công nghiệp
// (Đất Việt 2350): rào thép trụ bê tông, cổng chắn, tháp gác cổng, giá khiên, người máy tập, hòm đạn, bia điện tử, cỡ lính. Doanh trại và nơi ở cùng một kiểu khuôn viên: rào hay tường quanh mép,
// lầu cổng giữa mặt trước, sân tập ở giữa (mục Kế hoạch: một doanh trại lớn trong docs/thiet-ke.md).

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { roofFor, type Roof } from '../buildings';
import { C } from '../palette';
import type { Act } from '../rig';
import { bakeSoldier, type SoldierKind } from '../soldier';
import { ToonModel } from '../toon';
import { type LotSpot, yard } from './chung';
import { DEN_DO, KINH, VANG, denBao } from './mayMoc';
import { coPhanDoi, denPha, kheBan, vachCanhBao } from './phaoDai';

/** Lính đứng trong doanh trại, nơi ở giữ cỡ như dáng cũ (0,72 lần, cả mô hình cũ thu 0,95). */
export const LINH = 0.72 * 0.95;
/** Nửa bề rộng cửa cổng. */
export const GATE_HALF = 0.5;
/** Mặt sàn lầu cổng. */
export const LAU_Y = 1.1;
/** Nửa cạnh đường rào nơi ở 4×4: cọc đứng sát mép móng mà không chìa ra ngoài. */
export const RAO = 1.93;
/** Lầu cổng nơi ở nhỏ hơn lầu cổng doanh trại chừng này. */
const LAU_NOI_O = 0.85;

/**
 * Rào thép quanh mép móng (nửa cạnh `half`; Đất Việt 2350, kiểu Pháo đài): trụ bê tông, thanh thép ngang, dây thép gai
 * trên đỉnh; chừa cổng rộng `gate` giữa mặt trước, hai trụ cổng bê tông to hơn sơn sọc vàng đen, đèn đỏ trên đỉnh.
 * `step`: khoảng cách trụ (mỗi hai bước một trụ); `h`: cao rào; `rails`: độ cao các thanh ngang.
 */
export function raoCocNhon(m: ToonModel, half: number, gate: number, o: { step?: number; h?: number; r?: number; rails?: number[]; railColor?: number } = {}): void {
  const p = m.plain;
  const step = (o.step ?? 0.3) * 2;
  const h = (o.h ?? 0.62) * 1.05;
  const rails = [...(o.rails ?? [0.16, 0.36]), h - 0.08];
  const n = Math.round((2 * half) / step);
  const at = (i: number) => -half + (i * 2 * half) / n;
  const posts: [number, number][] = [];
  for (let i = 0; i <= n; i++) posts.push([at(i), -half]);
  for (let i = 1; i <= n; i++) posts.push([-half, at(i)], [half, at(i)]);
  for (let i = 1; i < n; i++) if (Math.abs(at(i)) > gate / 2 + step * 0.3) posts.push([at(i), half]);
  for (const [x, z] of posts) {
    p.box(0.08, h, 0.08, C.beTong, x, h / 2 + 0.02, z);
    p.box(0.1, 0.03, 0.1, C.beTongToi, x, h + 0.035, z);
  }
  const railC = o.railColor ?? C.thepPhao;
  const side = half - gate / 2;
  const ray = (y: number, r: number, c: number) => {
    p.box(2 * half, r, r, c, 0, y, -half);
    for (const s of [-1, 1]) {
      p.box(r, r, 2 * half, c, s * half, y, 0);
      p.box(side, r, r, c, s * (gate / 2 + side / 2), y, half);
    }
  };
  for (const y of rails) ray(y, 0.03, railC);
  // Dây thép gai: hai sợi sẫm chạy sát nhau trên đỉnh rào.
  ray(h + 0.08, 0.018, C.sonDen);
  ray(h + 0.13, 0.014, C.thepToi);
  // Hai trụ cổng bê tông to, sọc cảnh báo, đèn đỏ.
  for (const s of [-1, 1]) {
    const x = (s * gate) / 2;
    const gh = h * 1.35;
    p.box(0.16, gh, 0.16, C.beTong, x, gh / 2 + 0.02, half);
    for (const y of [0.25, 0.45]) p.box(0.17, 0.08, 0.17, y === 0.25 ? VANG : C.sonDen, x, y, half);
    p.box(0.2, 0.05, 0.2, C.beTongToi, x, gh + 0.04, half);
    denBao(m, x, gh + 0.11, half, undefined, 0.04);
  }
}

/** Giá khiên dọc trục x: hai cột thép, xà ngang, khiên chống bạo động dựa xà, dùi cui gác trên. */
export function giaGiao(m: ToonModel, x: number, z: number, w: number, count: number): void {
  const p = m.plain;
  for (const s of [-1, 1]) p.box(0.05, 0.8, 0.05, C.thepPhao, x + (s * w) / 2, 0.4, z - 0.1);
  p.box(w + 0.08, 0.05, 0.05, C.thepPhao, x, 0.72, z - 0.1);
  p.box(w + 0.08, 0.04, 0.2, C.thepToi, x, 0.08, z);
  for (let i = 0; i < count; i++) {
    const sx = x - w / 2 + 0.09 + (i * (w - 0.18)) / Math.max(1, count - 1);
    p.box(0.15, 0.5, 0.03, C.thepSang, sx, 0.36, z - 0.03, [-0.18, 0, 0]);
    m.glow.box(0.11, 0.025, 0.02, KINH, sx, 0.5, z - 0.005, [-0.18, 0, 0]);
    p.cyl(0.015, 0.015, 0.36, C.sonDen, sx, 0.82, z - 0.1, [0, 0, Math.PI / 2], 4);
  }
}

/** Người máy tập (thay cọc rơm): cột thép, thân hộp, vai, đầu có mắt đỏ sáng. */
export function cocRom(p: ToonModel['plain'], x: number, z: number, glow?: ToonModel['glow']): void {
  p.cyl(0.03, 0.04, 0.4, C.thepToi, x, 0.25, z, undefined, 6);
  p.box(0.2, 0.26, 0.14, C.thepPhao, x, 0.55, z);
  p.box(0.34, 0.07, 0.1, C.sonDen, x, 0.66, z);
  p.box(0.12, 0.12, 0.12, C.thepSang, x, 0.77, z);
  p.box(0.14, 0.05, 0.02, VANG, x, 0.5, z + 0.075);
  glow?.box(0.09, 0.025, 0.02, DEN_DO, x, 0.78, z + 0.065);
}

/** Hòm đạn nhỏ (thay bao tên). */
export function quiver(p: ToonModel['plain'], x: number, z: number, y = 0.05): void {
  p.box(0.2, 0.13, 0.13, C.xanhLinh, x, y + 0.065, z);
  p.box(0.21, 0.025, 0.14, C.sonDen, x, y + 0.14, z);
  p.box(0.04, 0.03, 0.145, VANG, x, y + 0.14, z);
}

/** Bia điện tử: khung thép trên hai chân, mặt bia vòng sáng xanh, tâm đỏ, quay về hướng `ry`. */
export function biaDien(m: ToonModel, x: number, z: number, ry: number): void {
  const p = m.plain;
  const fx = Math.sin(ry);
  const fz = Math.cos(ry);
  const sx = Math.cos(ry);
  const sz = -Math.sin(ry);
  for (const s of [-1, 1]) p.box(0.04, 0.6, 0.04, C.thepPhao, x + sx * s * 0.22 - fx * 0.04, 0.32, z + sz * s * 0.22 - fz * 0.04);
  p.box(0.56, 0.56, 0.05, C.sonDen, x, 0.72, z, [0, ry, 0]);
  m.glow.cyl(0.2, 0.2, 0.01, KINH, x + fx * 0.03, 0.72, z + fz * 0.03, [Math.PI / 2, ry, 0], 16);
  p.cyl(0.15, 0.15, 0.012, C.sonDen, x + fx * 0.033, 0.72, z + fz * 0.033, [Math.PI / 2, ry, 0], 16);
  m.glow.cyl(0.07, 0.07, 0.014, DEN_DO, x + fx * 0.036, 0.72, z + fz * 0.036, [Math.PI / 2, ry, 0], 12);
}

/** Vẽ trong khung riêng ở (x, z) xoay `ry`, phóng `s`, rồi trả khung cũ. */
export function inFrame(m: ToonModel, x: number, z: number, ry: number, draw: () => void, s = 1): void {
  const f = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s));
  const keep = [m.plain.frame, m.band.frame, m.drum.frame, m.glow.frame] as const;
  m.plain.frame = f;
  m.band.frame = f;
  m.drum.frame = f;
  m.glow.frame = f;
  draw();
  [m.plain.frame, m.band.frame, m.drum.frame, m.glow.frame] = keep;
}

/**
 * Cổng chắn (cấp 1, trong khung cổng: gốc giữa cổng trên đường rào, +z ra ngoài): hai trụ bê tông, thanh chắn sọc đỏ
 * trắng, xà biển hiệu có dải đèn xanh.
 */
export function congTre(m: ToonModel): void {
  const p = m.plain;
  for (const sx of [-1, 1]) {
    p.box(0.16, 1.55, 0.16, C.beTong, sx * GATE_HALF, 0.78, 0);
    p.box(0.17, 0.1, 0.17, VANG, sx * GATE_HALF, 0.3, 0);
  }
  p.box(1.2, 0.16, 0.12, C.thepPhao, 0, 1.5, 0);
  m.glow.box(0.8, 0.05, 0.02, KINH, 0, 1.5, 0.07);
  // Thanh chắn hạ ngang, sọc đỏ trắng, đầu gắn hộp mô-tơ.
  p.box(0.18, 0.22, 0.2, C.thepPhao, -GATE_HALF + 0.14, 0.42, 0.14);
  for (let i = 0; i < 5; i++) p.box(0.17, 0.05, 0.05, i % 2 ? C.cream : C.red, -GATE_HALF + 0.24 + i * 0.17, 0.46, 0.14);
  denBao(m, GATE_HALF, 1.62, 0, undefined, 0.04);
}

/**
 * Tháp gác cổng (trong khung cổng): bốn chân thép giằng chéo hai bên cửa, sàn thép, lan can bê tông, cabin gác bên trái
 * có khe nhìn sáng cam, nóc phẳng `roof.main` có đèn pha, ăng-ten, cờ phân đội; lính gác đứng bên phải sàn.
 */
export function lauCong(m: ToonModel, roof: Roof): void {
  const p = m.plain;
  for (const x of [-GATE_HALF, GATE_HALF]) {
    for (const z of [-0.22, 0.22]) p.box(0.09, LAU_Y, 0.09, C.thepPhao, x, LAU_Y / 2, z);
    p.box(0.04, 0.04, 0.5, C.thepToi, x, 0.5, 0, [0.9, 0, 0]);
    p.box(0.04, 0.04, 0.5, C.thepToi, x, 0.5, 0, [-0.9, 0, 0]);
  }
  for (const z of [-0.22, 0.22]) p.box(2 * GATE_HALF + 0.14, 0.08, 0.08, C.thepToi, 0, LAU_Y - 0.12, z);
  p.box(1.34, 0.08, 0.66, C.thepPhao, 0, LAU_Y, 0);
  vachCanhBao(m, 0, LAU_Y - 0.02, 0.335, 1.3, 0, 0.06);
  // Lan can bê tông thấp ba mặt (sau, phải, trước), cabin chiếm nửa trái.
  p.box(0.7, 0.26, 0.06, C.beTong, 0.3, LAU_Y + 0.17, 0.3);
  p.box(0.7, 0.26, 0.06, C.beTong, 0.3, LAU_Y + 0.17, -0.3);
  p.box(0.06, 0.26, 0.66, C.beTong, 0.64, LAU_Y + 0.17, 0);
  p.box(0.6, 0.62, 0.62, C.thepPhao, -0.33, LAU_Y + 0.35, 0);
  kheBan(m, -0.33, LAU_Y + 0.46, 0.315, 0.42);
  kheBan(m, -0.635, LAU_Y + 0.46, 0, 0.36, -Math.PI / 2);
  p.box(0.7, 0.07, 0.72, roof.main, -0.33, LAU_Y + 0.7, 0);
  denPha(m, -0.5, 0.1, 0.18, 0.3, LAU_Y + 0.73);
  p.cyl(0.012, 0.016, 0.6, C.thepToi, -0.15, LAU_Y + 1.03, -0.2, undefined, 4);
  denBao(m, -0.15, LAU_Y + 1.34, -0.2, undefined, 0.03);
  coPhanDoi(m, 0.6, -0.26, LAU_Y + 1.0);
}

/** Một lính đứng trong doanh trại hay nơi ở: binh chủng, bậc binh khí, chỗ đứng (tọa độ móng), góc quay, tư thế. */
export interface LinhDung {
  kind: SoldierKind;
  tier: number;
  x: number;
  z: number;
  ry: number;
  act: Act;
  /** Đứng cao hơn mặt sân chừng này (trên ụ đất). */
  y?: number;
}

/** Một hình tĩnh (`bakeRig`) đặt trong sân: chỗ đứng, góc quay, độ cao trên mặt sân. */
export interface HinhDat {
  g: THREE.Group;
  x: number;
  z: number;
  ry: number;
  y?: number;
}

/**
 * Các hình tĩnh `list` gộp thành một lưới mỗi chất liệu (vài lính, vài voi chỉ còn 2–4 lệnh vẽ). Lưới gộp tính theo cỡ
 * gốc của hình rồi thu cả nhóm lại `LINH`, để viền mực mảnh như hình đứng riêng. `shadow`: phần màu đổ bóng (voi).
 */
export function gopHinh(list: HinhDat[], shadow = false): THREE.Group {
  const buckets = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[]; ink: boolean }>();
  const mtx = new THREE.Matrix4();
  const one = new THREE.Vector3(1, 1, 1);
  for (const s of list) {
    mtx.compose(new THREE.Vector3(s.x / LINH, (0.05 + (s.y ?? 0)) / LINH, s.z / LINH), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s.ry, 0)), one);
    for (const c of s.g.children) {
      const mesh = c as THREE.Mesh;
      if (!mesh.isMesh) continue;
      const geo = mesh.geometry.applyMatrix4(mtx);
      const mat = mesh.material as THREE.Material;
      const key = `${mat.uuid}|${Object.keys(geo.attributes).sort().join(',')}|${!!geo.index}`;
      const b = buckets.get(key) ?? { mat, geos: [], ink: !mesh.castShadow };
      b.geos.push(geo);
      buckets.set(key, b);
    }
  }
  const out = new THREE.Group();
  for (const b of buckets.values()) {
    const merged = mergeGeometries(b.geos, false);
    for (const g of b.geos) g.dispose();
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, b.mat);
    mesh.receiveShadow = true;
    mesh.castShadow = shadow && !b.ink;
    out.add(mesh);
  }
  out.scale.setScalar(LINH);
  return out;
}

/** Lính tập đứng trong sân (`gopHinh`), không đổ bóng. */
export const gopLinh = (list: LinhDung[]): THREE.Group => gopHinh(list.map((s) => ({ ...s, g: bakeSoldier(s.kind, s.tier, s.act) })));

/**
 * Khuôn viên nơi ở 4×4 (cùng kiểu doanh trại): sân, rào cọc vót nhọn quanh mép, lầu cổng mái tranh giữa mặt trước, lối
 * đất từ cổng vào sân. `rao`: kiểu rào (chuồng voi cọc thưa, cao, có thanh ngang).
 */
export function khuonVien(m: ToonModel, rao: Parameters<typeof raoCocNhon>[3] = {}): void {
  yard(m, 4);
  raoCocNhon(m, RAO, 2 * GATE_HALF, rao);
  inFrame(m, 0, RAO, 0, () => lauCong(m, roofFor(1)), LAU_NOI_O);
  m.plain.box(0.8, 0.03, 0.7, C.beTong, 0, 0.055, RAO - 0.5);
  vachCanhBao(m, 0, 0.075, RAO - 0.16, 0.76, 0, 0.02);
}

/** Lính gác đứng trên sàn lầu cổng nơi ở, nhìn ra ngoài. */
export const noiOSpots = (): LotSpot[] => [{ job: 'linhGac', x: 0.24, y: LAU_Y * LAU_NOI_O + 0.04, z: RAO, ry: 0 }];
