// Rừng mọc tự nhiên (bước 1, 2 của việc kinh đô bớt ô vuông; `docs/thiet-ke.md` mục Kế hoạch: kinh đô bớt ô vuông).
// Chỉ để nhìn: đất nào là rừng, đất nào đã mở vẫn theo luật (khoảnh); đây chỉ là cây mọc chỗ nào, to nhỏ ra sao.
//
// - Rừng mọc thành lùm, xen trảng cỏ (`matDo`: nhiễu thấp tần, trung bình gần 1 nên tổng số cây gần như cũ).
// - Tre mọc thành khóm (`tiLeTre`), loại cây theo vùng (`mauCay`): vùng cây gỗ lớn, tùng; vùng đa, cau.
// - Bìa rừng lồi lõm (`bia`): rừng thưa dần theo khoảng cách tới đất trống (đất mở, sông, khoảnh phát trống), khoảng
//   cách ấy xê dịch theo nhiễu nên chỗ cây mọc sát mép, chỗ trảng ăn sâu vào rừng, không thẳng theo mép khoảnh.
// - Cây lệch khỏi tâm ô, to nhỏ khác nhau; bìa rừng có cây non (`cayO`).

import type { TreeSpot } from './models';
import { valueNoise } from './nenDat';
import { seeded } from './shapes';

const lumNoise = valueNoise(2711, 6);
const treNoise = valueNoise(9043, 4.5);
const loaiNoise = valueNoise(5527, 7);
const biaNoise = valueNoise(3779, 2.6);

const smooth = (a: number, b: number, t: number) => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** Khoảng cách xa nhất `khoangCach` tính tới (ô): từ đây trở vào là rừng sâu, bìa không còn tác dụng. */
export const BIA_XA = 4;
/** Mật độ ở lùm dày nhất, trảng thưa nhất (nhân với mật độ gốc của chỗ ấy). */
const LUM_MIN = 0.2;
const LUM_MAX = 2;

/**
 * Hệ số mật độ cây ở ô (x, z): trảng cỏ gần 0, lùm dày tới `LUM_MAX`, trung bình chừng 1 (tổng số cây như rừng rải
 * đều cũ). Ô ngoài lưới cũng dùng được.
 */
export function matDo(x: number, z: number): number {
  return LUM_MIN + (LUM_MAX - LUM_MIN) * smooth(0.36, 0.74, lumNoise(x, z));
}

/** Tỉ lệ tre ở ô (x, z): khóm tre mọc dồn một chỗ, ngoài khóm thì lác đác (trung bình chừng một phần ba như cũ). */
export function tiLeTre(x: number, z: number): number {
  return 0.05 + 0.7 * smooth(0.44, 0.66, treNoise(x, z));
}

/**
 * Hệ số bìa rừng (0..1) ở ô rừng cách đất trống `d` ô (1 là sát): rừng thưa dần ra bìa, khoảng cách xê dịch theo nhiễu
 * nên bìa lồi lõm: chỗ cây mọc sát mép, chỗ trảng ăn vào rừng chừng hai ô.
 */
export function bia(d: number, x: number, z: number): number {
  if (d >= BIA_XA) return 1;
  const dd = d - 1 + (0.5 - biaNoise(x, z)) * 2.6;
  return smooth(-0.9, 2, dd);
}

/** Mẫu cây gỗ (0 gỗ lớn, 1 đa, 2 tùng, 3 cau) theo vùng: vùng gỗ lớn, tùng xen vùng đa, cau. */
export function mauCay(x: number, z: number, r: number): number {
  const a = smooth(0.25, 0.75, loaiNoise(x, z));
  const w = [1 - 0.6 * a, 0.35 + 0.8 * a, 0.85 * (1 - a), 0.15 + 0.5 * a];
  const sum = w[0] + w[1] + w[2] + w[3];
  let t = r * sum;
  for (let k = 0; k < 3; k++) {
    if (t < w[k]) return k;
    t -= w[k];
  }
  return 3;
}

/**
 * Khoảng cách (ô, đi tám hướng) từ mỗi ô lưới `grid` × `grid` tới ô trống gần nhất (`trong`), tối đa `BIA_XA`. Chỉ số
 * z · grid + x.
 */
export function khoangCach(grid: number, trong: (x: number, z: number) => boolean): Uint8Array {
  const d = new Uint8Array(grid * grid).fill(BIA_XA);
  let hang: number[] = [];
  for (let z = 0; z < grid; z++) {
    for (let x = 0; x < grid; x++) {
      if (!trong(x, z)) continue;
      d[z * grid + x] = 0;
      hang.push(z * grid + x);
    }
  }
  for (let buoc = 1; buoc < BIA_XA && hang.length; buoc++) {
    const sau: number[] = [];
    for (const i of hang) {
      const x = i % grid;
      const z = (i - x) / grid;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const nz = z + dz;
          if (nx < 0 || nz < 0 || nx >= grid || nz >= grid) continue;
          const j = nz * grid + nx;
          if (d[j] <= buoc) continue;
          d[j] = buoc;
          sau.push(j);
        }
      }
    }
    hang = sau;
  }
  return d;
}

export interface CayOInput {
  /** Mật độ gốc của chỗ ấy (đã nhân `FOREST_DENSITY`): xác suất có cây ở ô rừng sâu, mật độ lùm trung bình. */
  p: number;
  /** Khoảng cách tới đất trống (`khoangCach`), `BIA_XA` là rừng sâu. */
  d: number;
  /** Mặt đất ở điểm (px, pz) tính theo ô. */
  y: (px: number, pz: number) => number;
  /** Đổi tọa độ ô ra tọa độ cảnh. */
  wx: (x: number) => number;
  wz: (z: number) => number;
}

/**
 * Cây trên ô rừng (x, z): không, một cây, hay một cây non ở bìa rừng. Số ngẫu nhiên theo ô nên dựng lại ra y hệt.
 */
export function cayO(x: number, z: number, o: CayOInput): TreeSpot[] {
  const rand = seeded(x * 73856093 + z * 19349663);
  const e = bia(o.d, x, z);
  const lum = matDo(x, z);
  // Ô sát đất trống: lệch ít, khỏi chìa tán sang nhà bên cạnh.
  const lech = o.d <= 1 ? 0.2 : 0.38;
  const at = () => {
    const px = x + 0.5 + (rand() - 0.5) * 2 * lech;
    const pz = z + 0.5 + (rand() - 0.5) * 2 * lech;
    return { x: o.wx(px), y: o.y(px, pz), z: o.wz(pz) };
  };
  if (rand() < o.p * lum * e) {
    const { x: cx, y, z: cz } = at();
    const tre = rand() < tiLeTre(x, z);
    const mau = mauCay(x, z, rand());
    // Cây giữa lùm dày to, già; cây ra bìa nhỏ dần.
    const s = (0.78 + rand() * 0.42) * (0.9 + 0.1 * Math.min(lum, 2)) * (0.82 + 0.18 * e);
    return [{ x: cx, y, z: cz, kind: tre ? 'bamboo' : 'tree', mau, s, seed: Math.floor(rand() * 1e9) }];
  }
  // Bìa rừng: cây non, bụi tre thấp lác đác chỗ rừng thưa.
  if (o.d <= 2 && rand() < 0.5 * o.p * (1 - e) * Math.min(lum, 1.5)) {
    const { x: cx, y, z: cz } = at();
    const tre = rand() < tiLeTre(x, z);
    return [{ x: cx, y, z: cz, kind: tre ? 'bamboo' : 'tree', mau: rand() < 0.5 ? 2 : 3, s: 0.42 + rand() * 0.2, seed: Math.floor(rand() * 1e9) }];
  }
  return [];
}
