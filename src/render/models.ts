// Mô hình "Nét Đông Sơn": người, lính, tướng, thuyền, cây cối, lũy, đê và thành Cổ Loa. Công trình nằm ở buildings.ts.
// Gốc tọa độ của mỗi mô hình là tâm chân móng, mặt trước hướng +z.

import * as THREE from 'three';
import type { FighterKind } from '../game/battle';
import { bakeBeast, isBeast } from './beasts';
import { bakeThuyTinh, makeAnDuong, makeBaTrieu, makeCaoLo, makeMaiThucLoan, makeNgoQuyen, makeLyThuongKiet, makeTrieuQuangPhuc, makeGiong, makeSonTinh, makeTrungNhi, makeTrungTrac, laTuongTtHinh, makeTuongTt } from './heroes';
import { bakeMonster, isMonster } from './monsters';
import { makeRower, makeWorker } from './people';
import { C } from './palette';
import { RigBuilder, resetBones, skinRig, type BoneDef, type Poser } from './rig';
import { ShapeBuilder, batchTemplates, instanceTemplates, seeded, type Placement } from './shapes';
import { bakeSoldier, isSoldier } from './soldier';
import { ToonModel, inkThin, outlineOf, toon } from './toon';
import { LEATHER, crossbowParts } from './weapons';

/** Một chỗ mọc cây, tọa độ thế giới. `seed` giữ cho mỗi cây khác nhau nhưng không đổi giữa các lần vẽ. */
export interface TreeSpot {
  x: number;
  z: number;
  /** Độ cao mặt đất chỗ cây mọc, bỏ trống là mặt phẳng. */
  y?: number;
  kind: 'tree' | 'bamboo';
  seed: number;
  /** Mẫu cây gỗ (0 gỗ lớn, 1 đa, 2 tùng, 3 cau; rừng mọc theo vùng `rungTuNhien.ts`); bỏ trống thì bốc theo `seed`. */
  mau?: number;
  /** Cỡ cây; bỏ trống thì bốc theo `seed` (0,86–1,18). */
  s?: number;
}

/** Một đoạn lũy, tọa độ thế giới của tâm ô. Cấp 1 là lũy tre, cấp 2 là thành đất. */
export interface WallSpot {
  x: number;
  /** Mặt đất dưới chân. */
  y?: number;
  z: number;
  seed: number;
  level: number;
  /** Bị giặc phá, chỉ còn đống đổ nát. */
  damaged: boolean;
}

/**
 * Lính trong trận. Lính đi bộ (quân ta, giặc Ân, quân Triệu; soldier.ts), thú và người cưỡi (voi chiến, chiến xa,
 * kỵ binh, Triệu Đà, hổ tinh, gà trắng; beasts.ts) có khung xương: ở đây trả về bản tĩnh đứng nghỉ.
 * Thủy quái, quỷ núi, ma trơi (monsters.ts) và các tướng (heroes.ts) cũng có khung xương. Mã Viện cưỡi ngựa trắng là
 * thú có người cưỡi (bản tĩnh); lâu thuyền Hán trả về mô hình có xương (`makeLauThuyen`, có `userData.pose`).
 * `tier`: bậc binh khí đã rèn ở lò rèn (0–2) của giáo binh, cung thủ, voi chiến:
 * - giáo binh: bậc 1 đầu giáo sắt, bậc 2 thêm tua đỏ và khiên viền sắt (soldier.ts);
 * - cung thủ: bậc 1 mũi tên sắt trong bao tên da, bậc 2 cung sừng và bao tên đồng (soldier.ts);
 * - voi chiến: bậc 1 giáp trán sắt, bậc 2 giáp ngà và bành có lọng.
 */
export function makeFighter(kind: FighterKind, tier = 0): THREE.Group {
  if (kind === 'giong') return makeGiong('trangSi');
  if (kind === 'sonTinh') return makeSonTinh();
  if (kind === 'anDuong') return makeAnDuong({ crossbow: true });
  if (kind === 'caoLo') return makeCaoLo();
  if (kind === 'trungTrac') return makeTrungTrac();
  if (kind === 'trungNhi') return makeTrungNhi();
  if (kind === 'baTrieu') return makeBaTrieu();
  if (kind === 'trieuQuangPhuc') return makeTrieuQuangPhuc();
  if (kind === 'maiThucLoan') return makeMaiThucLoan();
  if (kind === 'ngoQuyen') return makeNgoQuyen();
  if (kind === 'lyThuongKiet') return makeLyThuongKiet();
  if (laTuongTtHinh(kind)) return makeTuongTt(kind);
  if (isSoldier(kind)) return bakeSoldier(kind, tier);
  if (isBeast(kind)) return bakeBeast(kind, tier);
  if (isMonster(kind)) return bakeMonster(kind);
  if (kind === 'thuyTinh') return bakeThuyTinh();
  if (kind === 'lauThuyen') return makeLauThuyen();
  throw new Error(`Chưa có hình cho ${kind}`);
}

/** Thuyền buôn Lạc Việt cỡ lớn: thân thuyền Đông Sơn nẹp đồng, cột buồm có dây chằng, buồm cói căng gió nẹp nan tre, cờ hiệu và khoang hàng trù phú. Dài theo trục x. */
/** Thuyền buôn một buồm; `big`: thuyền buôn lớn (bến cấp 10) dài hơn, thêm cột buồm thứ hai ở đuôi. */
export function makeTradeBoat(big = false): THREE.Group {
  const g = new THREE.Group();
  const hull = makeBoat();
  hull.scale.set(big ? 1.75 : 1.42, big ? 1.3 : 1.2, big ? 1.5 : 1.35);
  g.add(hull);
  if (big) {
    // Cột buồm thứ hai ở đuôi, buồm cói nhỏ hơn viền đỏ, cờ đuôi nheo vàng.
    const k = new ToonModel(inkThin);
    const q = k.plain;
    const ax = -0.62;
    q.cyl(0.07, 0.085, 0.1, C.bronze, ax, 0.22, 0, undefined, 8);
    q.cyl(0.028, 0.04, 1.24, C.woodDark, ax, 0.82, 0, undefined, 7);
    q.cone(0.035, 0.1, C.gold, ax, 1.48, 0, undefined, 6);
    k.band.box(0.24, 0.08, 0.02, C.gold, ax - 0.14, 1.4, 0, [0, 0, 0.06]);
    k.band.box(0.045, 0.7, 0.6, C.cream, ax + 0.04, 0.94, 0, [0, 0.2, 0.05]);
    for (const s of [-1, 1]) q.box(0.05, 0.7, 0.04, C.red, ax + 0.04 + Math.sin(0.2) * s * 0.29, 0.94, Math.cos(0.2) * s * 0.29, [0, 0.2, 0.05]);
    for (const by of [0.6, 1.28]) {
      const bar = new THREE.CylinderGeometry(0.018, 0.018, 0.66, 6);
      bar.rotateX(Math.PI / 2);
      bar.rotateY(0.2);
      q.add(bar, C.woodDark, ax + 0.05, by, 0);
    }
    g.add(k.group());
  }

  const m = new ToonModel(inkThin);
  const p = m.plain;
  // Lan can tre dọc hai bên mạn thuyền buôn
  for (const sz of [-1, 1]) {
    p.cyl(0.016, 0.016, 1.45, C.bamboo, 0.02, 0.34, sz * 0.27, [0, 0, Math.PI / 2], 5);
    for (const x of [-0.62, -0.2, 0.22, 0.64]) p.cyl(0.014, 0.014, 0.14, C.woodDark, x, 0.27, sz * 0.27, undefined, 4);
  }
  // Bệ chân cột buồm bọc đồng & Cột buồm gỗ lim cao vút đặt trước mui thuyền (x = 0.28)
  const mx = 0.28;
  p.cyl(0.08, 0.095, 0.12, C.bronze, mx, 0.22, 0, undefined, 8);
  p.cyl(0.032, 0.046, 1.58, C.woodDark, mx, 0.99, 0, undefined, 7);
  p.cyl(0.048, 0.048, 0.05, C.bronze, mx, 1.74, 0, undefined, 7);
  p.cone(0.04, 0.11, C.gold, mx, 1.82, 0, undefined, 6);
  // Cờ đuôi nheo đỏ son viền vàng tung bay trên đỉnh cột buồm
  m.band.box(0.3, 0.1, 0.02, C.red, mx - 0.17, 1.74, 0, [0, 0, 0.06]);
  p.cone(0.05, 0.16, C.red, mx - 0.38, 1.73, 0, [0, 0, Math.PI / 2 + 0.06], 4);

  // Dây chằng cột buồm nối xuống hai bên mạn thuyền
  for (const sz of [-1, 1]) {
    p.cyl(0.008, 0.008, 1.38, C.thatchDark, mx - 0.08, 0.96, sz * 0.14, [sz * 0.19, 0, -0.08], 4);
  }

  // Cánh buồm cói liền mảnh căng gió xoay nhẹ đón gió (ry = 0.28), có trục buồm gỗ trên/dưới và 4 thanh nan tre ngang
  const sailYaw = 0.28;
  const cs = Math.cos(sailYaw);
  const sn = Math.sin(sailYaw);
  m.band.box(0.048, 0.94, 0.78, C.cream, mx + 0.05, 1.15, 0, [0, sailYaw, 0.06]);
  for (const s of [-1, 1]) {
    const edgeZ = s * 0.38;
    p.box(0.054, 0.94, 0.045, C.red, mx + 0.05 + sn * edgeZ, 1.15, cs * edgeZ, [0, sailYaw, 0.06]);
  }
  for (const [by, rBar, col] of [
    [0.67, 0.022, C.woodDark],
    [0.91, 0.014, C.bamboo],
    [1.15, 0.014, C.bamboo],
    [1.39, 0.014, C.bamboo],
    [1.63, 0.022, C.woodDark],
  ] as const) {
    const bar = new THREE.CylinderGeometry(rBar, rBar, 0.88, 6);
    bar.rotateX(Math.PI / 2);
    bar.rotateY(sailYaw);
    p.add(bar, col, mx + 0.065 + (by - 1.15) * -0.06, by, 0);
  }

  // Khoang hàng hóa trù phú: chum gốm đất nung bịt vải đỏ, bao tải thóc buộc miệng & rương gỗ nẹp đồng
  for (const [jx, jz, sc] of [
    [0.64, -0.09, 1.0],
    [0.6, 0.11, 0.88],
    [0.8, 0.01, 0.82],
  ] as const) {
    p.sphere(0.105 * sc, 0xa85834, jx, 0.25, jz, [0.95, 1.2, 0.95], 8);
    p.cyl(0.068 * sc, 0.058 * sc, 0.032, C.red, jx, 0.36 * sc + 0.04, jz, undefined, 8);
    p.cyl(0.072 * sc, 0.072 * sc, 0.015, C.gold, jx, 0.34 * sc + 0.04, jz, undefined, 8);
  }
  // Bao tải lương thực & rương gỗ nẹp đồng phía sau mui
  for (const [sx, sz, col] of [
    [-0.48, -0.08, C.ripe],
    [-0.5, 0.09, C.thatch],
    [-0.66, 0.0, 0xd8b868],
  ] as const) {
    p.sphere(0.105, col, sx, 0.26, sz, [1.22, 0.85, 0.95], 7);
    p.cyl(0.032, 0.048, 0.045, C.thatchDark, sx, 0.34, sz, undefined, 5);
  }
  m.band.box(0.22, 0.15, 0.2, C.wood, -0.32, 0.26, 0.02);
  p.box(0.23, 0.025, 0.21, C.bronze, -0.32, 0.33, 0.02);

  g.add(m.group());
  return g;
}

/** Thuyền đánh cá có buồm cói (làng chài cấp 10): thuyền con, cột buồm tre giữa thuyền, buồm cói có nan tre. */
export function makeSailBoat(): THREE.Object3D {
  // Gắn buồm vào chính thuyền (không bọc nhóm mới) để giữ `userData.pose` cho người chèo.
  const g = makeBoat();
  const m = new ToonModel(inkThin);
  const p = m.plain;
  p.cyl(0.025, 0.035, 1.05, C.bamboo, 0.05, 0.62, 0, undefined, 6);
  m.band.box(0.035, 0.62, 0.5, C.thatch, 0.09, 0.78, 0, [0, 0.25, 0.04]);
  for (const by of [0.5, 0.7, 0.9, 1.08]) {
    const bar = new THREE.CylinderGeometry(0.012, 0.012, 0.54, 5);
    bar.rotateX(Math.PI / 2);
    bar.rotateY(0.25);
    p.add(bar, C.bamboo, 0.1, by, 0);
  }
  m.band.box(0.18, 0.06, 0.015, C.red, -0.02, 1.12, 0);
  g.add(m.group());
  return g;
}

/** Thuyền Lạc Việt như trên trống đồng Đông Sơn: thân độc mộc be ván uốn thon 2 đầu, mũi chạm Đầu Chim Lạc bằng đồng, đuôi vây cá, mui vòm cói nan tre & người lái đò. */
export function makeBoat(): THREE.Object3D {
  const g = boatHull();
  const rower = makeRower();
  rower.scale.setScalar(0.75);
  rower.position.set(-0.55, 0.12, 0);
  rower.rotation.y = Math.PI / 2;
  g.add(rower);
  // Người lái đò chèo khi thuyền đi (world.ts gọi).
  g.userData.pose = rower.userData.pose;
  return g;
}

/** Thân thuyền Lạc Việt (không người lái): dùng chung cho thuyền con và thuyền khơi phóng to. */
export function boatHull(): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;

  // 1. Đáy thuyền & Thân thuyền uốn thon về mũi (+x) và lái (-x)
  p.box(1.16, 0.08, 0.28, C.woodDark, 0, 0.04, 0);
  // Hai bên be mạn thuyền chạm hoa văn Đông Sơn
  for (const sz of [-1, 1]) {
    m.band.box(1.18, 0.13, 0.055, C.wood, 0, 0.12, sz * 0.175, [sz * 0.14, 0, 0]);
    p.box(1.2, 0.03, 0.045, C.woodDark, 0, 0.19, sz * 0.19);
    // Đoạn be thuyền vuốt thon về mũi (+x) và lái (-x)
    for (const dir of [1, -1]) {
      p.box(0.36, 0.12, 0.05, C.wood, dir * 0.72, 0.16, sz * 0.1, [0, -dir * sz * 0.42, dir * 0.32]);
    }
  }
  // Sàn ván gỗ lòng thuyền & 4 thanh thang thuyền (giằng ngang)
  p.box(1.12, 0.03, 0.3, C.woodLight, 0, 0.085, 0);
  for (const x of [-0.48, -0.22, 0.22, 0.48]) {
    p.box(0.06, 0.035, 0.36, C.woodDark, x, 0.155, 0);
  }

  // 2. Sống mũi (+x) & Sống đuôi (-x) cong vút kiểu thuyền trống đồng Ngọc Lũ
  for (const dir of [1, -1]) {
    p.box(0.36, 0.1, 0.18, C.woodDark, dir * 0.72, 0.16, 0, [0, 0, dir * 0.46]);
    p.box(0.24, 0.09, 0.11, C.woodDark, dir * 0.9, 0.29, 0, [0, 0, dir * 0.85]);
    p.cyl(0.038, 0.052, 0.22, C.woodDark, dir * 0.98, 0.42, 0, [0, 0, -dir * 0.22], 6);
    p.cyl(0.048, 0.048, 0.04, C.bronze, dir * 0.95, 0.34, 0, [0, 0, -dir * 0.35], 6);
  }
  // Đầu mũi thuyền (+x): Đầu Chim Lạc bằng đồng có mào lông vũ & mỏ dài
  p.sphere(0.058, C.bronze, 1.0, 0.51, 0, [1.15, 0.95, 0.85], 7);
  p.cone(0.038, 0.16, C.gold, 1.07, 0.51, 0, [0, 0, -Math.PI / 2 + 0.08], 5);
  for (const s of [-1, 1]) p.sphere(0.016, C.gold, 1.01, 0.525, s * 0.045, [1, 1, 0.6], 5);
  // Mào lông vũ đồng uốn ra sau trên đỉnh đầu chim Lạc
  for (let k = 0; k < 3; k++) {
    p.cone(0.018, 0.11, k === 0 ? C.gold : C.bronze, 0.95 - k * 0.028, 0.56 - k * 0.015, 0, [0, 0, 0.68 + k * 0.18], 4);
  }
  // Đuôi thuyền (-x): Vây đuôi cá chạm đồng & cọc chèo lái
  p.cone(0.065, 0.16, C.bronze, -1.03, 0.52, 0, [0, 0, Math.PI * 0.35], 4);
  p.cone(0.045, 0.12, C.gold, -1.05, 0.45, 0, [0, 0, Math.PI * 0.58], 4);

  // 3. Mui thuyền vòm cói đan có khung cạp tre & vật dụng trong thuyền
  p.add(
    new THREE.CylinderGeometry(0.21, 0.21, 0.52, 10, 1, false, -Math.PI * 0.48, Math.PI * 0.96),
    C.thatch,
    -0.06,
    0.18,
    0,
    [0, 0, Math.PI / 2],
    [1.1, 1, 1.02],
  );
  // 4 vành khung nan tre uốn quanh vòm mui & đòn nóc tre
  for (const x of [-0.3, -0.14, 0.02, 0.18]) {
    p.add(
      new THREE.CylinderGeometry(0.218, 0.218, 0.024, 10, 1, false, -Math.PI * 0.48, Math.PI * 0.96),
      C.bamboo,
      x,
      0.18,
      0,
      [0, 0, Math.PI / 2],
      [1.1, 1, 1.02],
    );
  }
  p.cyl(0.015, 0.015, 0.56, C.bamboo, -0.06, 0.415, 0, [0, 0, Math.PI / 2], 5);
  // Giỏ cá tre & vò gốm đặt ở khoang mũi trước mui
  p.sphere(0.065, C.thatchDark, 0.33, 0.15, -0.06, [1, 1.15, 1], 7);
  p.cyl(0.038, 0.045, 0.03, C.bamboo, 0.33, 0.22, -0.06, undefined, 6);
  p.sphere(0.055, 0xa85834, 0.36, 0.14, 0.07, [1, 1.2, 1], 7);
  return m.group();
}

/**
 * Buồm cánh dơi của thuyền đi biển: mặt buồm nâu hẹp ở chân, xòe rộng lên đỉnh, mép trên lượn như cánh dơi, nan tre
 * tỏa từ chân buồm. Vẽ trong mặt phẳng dọc thuyền (u theo +x, v lên trên) quanh cột buồm ở (x, y0), xoay `yaw` đón gió.
 */
function batWingSail(m: ToonModel, x: number, y0: number, h: number, w: number, yaw: number, color: number): void {
  const outline: [number, number][] = [
    [-0.32, 0],
    [0.22, 0],
    [0.34, 0.62],
    [0.18, 1.0],
    [-0.2, 1.06],
    [-0.55, 0.98],
    [-0.82, 0.8],
    [-0.62, 0.42],
  ];
  const shape = new THREE.Shape(outline.map(([u, v]) => new THREE.Vector2(u * w, v * h)));
  const sail = new THREE.ExtrudeGeometry(shape, { depth: 0.025, bevelEnabled: false });
  sail.translate(0, 0, -0.0125);
  m.band.add(sail, color, x, y0, 0, [0, yaw, 0]);
  // Nan tre tỏa từ chân buồm tới mép trên, cán buồm dưới và trên.
  const foot = new THREE.Vector2(-0.05 * w, 0.02 * h);
  for (const [u, v] of outline.slice(2, 7)) {
    const tip = new THREE.Vector2(u * w, v * h);
    const len = tip.distanceTo(foot);
    const bar = new THREE.BoxGeometry(len, 0.022, 0.04);
    bar.rotateZ(Math.atan2(tip.y - foot.y, tip.x - foot.x));
    bar.translate((foot.x + tip.x) / 2, (foot.y + tip.y) / 2, 0);
    m.plain.add(bar, C.bamboo, x, y0, 0, [0, yaw, 0]);
  }
  const boom = new THREE.BoxGeometry(0.56 * w, 0.035, 0.05);
  boom.translate(-0.05 * w, 0, 0);
  m.plain.add(boom, C.woodDark, x, y0, 0, [0, yaw, 0]);
}

/** Thuyền khơi đặt ở cỡ này trong cảnh (dài chừng 3,1 ô), vừa neo trước bến 3×3. */
export const SEA_BOAT_SCALE = 0.92;

/**
 * Thuyền khơi (bến thuyền khơi): thuyền đánh cá lớn đi biển. Thân thuyền trống đồng phóng to, mắt thuyền vẽ hai bên
 * mũi, buồm cánh dơi nâu có nan tre xòe: hai cột buồm ở cấp 1, 2, ba cột ở cấp 3. Lưới vây chất ở đuôi, thúng cá giữa
 * sàn; cấp 2 thêm cờ đỏ đuôi thuyền, cấp 3 buồm viền son và trống đồng nhỏ ở mũi. Người lái chèo lái ở đuôi
 * (`userData.pose`), hai ngư dân đứng trên sàn. Mũi hướng +x như mọi thuyền, dài chừng 3,4 ô.
 */
export function makeThuyenKhoi(level: number): THREE.Group {
  const g = new THREE.Group();
  const hull = boatHull();
  hull.scale.set(1.6, 1.35, 1.6);
  g.add(hull);
  const m = new ToonModel(inkThin);
  const p = m.plain;
  const deck = 0.22;
  // Mắt thuyền hai bên mũi: lòng trắng, con ngươi đen, viền son.
  for (const sz of [-1, 1]) {
    p.sphere(0.075, C.cream, 1.12, 0.2, sz * 0.305, [1.45, 0.95, 0.25], 8);
    p.sphere(0.04, C.ink, 1.15, 0.205, sz * 0.318, [1.2, 1, 0.25], 6);
    p.box(0.3, 0.025, 0.02, C.red, 1.08, 0.12, sz * 0.31, [sz * 0.1, 0, 0]);
  }
  // Cột buồm, buồm cánh dơi.
  const masts: [number, number, number][] =
    level >= 3
      ? [
          [0.72, 1.45, 0.62],
          [0.0, 1.95, 0.85],
          [-0.82, 1.2, 0.52],
        ]
      : [
          [0.55, 1.5, 0.66],
          [-0.2, 1.9, 0.85],
        ];
  const sailColor = C.sailBrown;
  for (const [mx, h, w] of masts) {
    p.cyl(0.07, 0.085, 0.1, C.bronze, mx, deck + 0.02, 0, undefined, 8);
    p.cyl(0.03, 0.045, h + 0.2, C.woodDark, mx, deck + (h + 0.2) / 2, 0, undefined, 7);
    batWingSail(m, mx, deck + 0.28, h - 0.3, w, 0.3, sailColor);
    if (level >= 3) p.box(0.05, h - 0.3, 0.035, C.red, mx + 0.34 * w * Math.cos(0.3), deck + 0.28 + (h - 0.3) * 0.35, -0.34 * w * Math.sin(0.3), [0, 0.3, -0.18]);
  }
  // Cờ đuôi nheo trên đỉnh cột buồm cái.
  const main = masts.reduce((a, b) => (b[1] > a[1] ? b : a));
  m.band.box(0.32, 0.1, 0.02, C.red, main[0] - 0.17, deck + main[1] + 0.12, 0, [0, 0, 0.06]);
  p.cone(0.04, 0.1, C.gold, main[0], deck + main[1] + 0.24, 0, undefined, 6);
  // Lưới vây chất đống ở đuôi, phao gỗ; thúng cá giữa sàn.
  p.sphere(0.24, 0x7a6448, -1.12, deck + 0.05, 0, [1.3, 0.55, 1.05], 9);
  for (let i = 0; i < 5; i++) p.sphere(0.03, 0xe8dcb8, -1.3 + i * 0.09, deck + 0.17, -0.12 + (i % 2) * 0.24, [1.3, 0.8, 0.8], 5);
  for (const [fx, fz] of [[0.35, -0.16], [0.42, 0.15], [-0.62, 0.17]] as const) {
    p.cyl(0.09, 0.07, 0.1, C.thatch, fx, deck + 0.05, fz, undefined, 8);
    p.sphere(0.035, C.fish, fx, deck + 0.11, fz, [1.6, 0.4, 0.6], 5);
  }
  if (level >= 2) {
    // Cột cờ đuôi thuyền, cờ đỏ.
    p.cyl(0.015, 0.02, 0.9, C.woodDark, -1.45, deck + 0.45, 0, undefined, 5);
    m.band.box(0.3, 0.22, 0.02, C.red, -1.31, deck + 0.78, 0);
  }
  if (level >= 3) {
    // Trống đồng nhỏ trên mũi: đánh hiệu khi thuyền về bến.
    m.drum.cyl(0.11, 0.11, 0.08, C.bronze, 1.25, deck + 0.18, 0, undefined, 12);
    p.cyl(0.12, 0.1, 0.06, C.bronzeDark, 1.25, deck + 0.11, 0, undefined, 12);
  }
  g.add(m.group());
  // Người lái chèo lái ở đuôi, hai ngư dân đứng trên sàn.
  const rower = makeRower();
  rower.scale.setScalar(0.75);
  rower.position.set(-1.38, deck - 0.08, 0.05);
  rower.rotation.y = Math.PI / 2;
  g.add(rower);
  for (const [x, z, ry] of [[0.95, 0.08, Math.PI / 2], [-0.55, -0.14, -Math.PI / 3]] as const) {
    const man = makeWorker('nguDan');
    man.scale.setScalar(0.75);
    man.position.set(x, deck - 0.06, z);
    man.rotation.y = ry;
    g.add(man);
  }
  g.userData.pose = rower.userData.pose;
  return g;
}

// ---------- Cây cối & Lũy tre ----------

const BAMBOO_SHADES = [C.bamboo, 0x6b8a38, 0x8cab4e, 0x5d7a2f] as const;
const LEAF_SHADES = [C.leaf[0], C.leaf[1], C.leaf[2], C.leaf[3], 0x466629, 0x92b055] as const;

function addTreeRoot(
  b: ShapeBuilder,
  pts: readonly (readonly [number, number, number])[],
  rStart: number,
  rEnd: number,
  color: number,
  segs = 5,
): void {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const samples = curve.getPoints(segs);
  const up = new THREE.Vector3(0, 1, 0);
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  for (let i = 0; i < segs; i++) {
    const a = samples[i];
    const c = samples[i + 1];
    const d = c.clone().sub(a);
    const len = d.length();
    const mid = a.clone().addScaledVector(d, 0.5);
    q.setFromUnitVectors(up, d.normalize());
    e.setFromQuaternion(q);
    const r0 = rStart + (rEnd - rStart) * (i / segs);
    const r1 = rStart + (rEnd - rStart) * ((i + 1) / segs);
    b.cyl(r1, r0, len * 1.1, color, mid.x, mid.y, mid.z, [e.x, e.y, e.z], 5);
  }
}

/**
 * Độ chi tiết của cây rừng (như dân 0,6): rừng có cả nghìn cây, mỗi cây vài nghìn tam giác ở độ chi tiết đủ, nên
 * bớt mặt cầu, mặt trụ cho nhẹ máy điện thoại; dáng và màu giữ nguyên.
 */
const FOREST_DETAIL = 0.5;
const forestBuilder = () => {
  const b = new ShapeBuilder(false, true);
  b.detail = FOREST_DETAIL;
  return b;
};

/**
 * Sáu mẫu cây rừng. `lite`: bản thấp (300–900 tam giác thay vì 250–3.300) dùng khi thu nhỏ, lúc cây chỉ còn bằng đầu
 * ngón tay: giữ dáng, màu, tán và chỗ từng thân, chỉ bớt chi tiết nhỏ khuất dưới tán (rễ bạnh ít khúc, đốt tre,
 * cành con, quả cau). Bản thấp rút số ngẫu nhiên y như bản đủ, nên đổi qua lại thì cây không xê dịch.
 */
function treeTemplates(lite = false): THREE.Mesh[] {
  const out: THREE.Mesh[] = [];
  /** Rễ bạnh: bản thấp chỉ hai khúc mỗi rễ. */
  const rootSegs = (segs: number) => (lite ? 2 : segs);

  // 0: Cây gỗ lớn rừng Phong Châu (Chò chỉ / Lim cổ thụ): thân cao vút có rễ bạnh, 4 cành cái vươn xa nâng 5 tầng tán mây tách bạch.
  let b = forestBuilder();
  b.cyl(0.08, 0.16, 0.96, C.trunk, 0, 0.48, 0, [0.03, 0, -0.03], 7);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    addTreeRoot(
      b,
      [
        [ca * 0.08, 0.32, sa * 0.08],
        [ca * 0.2, 0.12, sa * 0.2],
        [ca * 0.36, 0.02, sa * 0.36],
      ],
      0.062,
      0.018,
      0x5a3a20,
      rootSegs(4),
    );
  }
  // Bốn cành cái vươn xa ở các độ cao lệch nhau, đỡ 4 tán lá tầng dưới & tầng giữa tách rời để lộ rõ chạc cây
  for (const [a, yBranch, len, tilt, distPad, yPad, rPad, c1, c2] of [
    [0.35, 0.82, 0.62, 1.02, 0.48, 0.98, 0.25, C.leaf[2], C.leaf[0]],
    [2.1, 0.92, 0.58, 0.98, 0.46, 1.1, 0.24, 0x466629, C.leaf[1]],
    [3.75, 1.02, 0.56, 0.95, 0.44, 1.2, 0.24, C.leaf[0], C.leaf[3]],
    [5.15, 1.12, 0.52, 0.9, 0.4, 1.3, 0.23, C.leaf[2], 0x92b055],
  ] as const) {
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    b.cyl(0.028, 0.055, len, 0x5a3a20, ca * 0.22, yBranch, sa * 0.22, [sa * tilt, 0, -ca * tilt], 5);
    const px = ca * distPad;
    const pz = sa * distPad;
    b.sphere(rPad, c1, px, yPad, pz, [1.38, 0.46, 1.38], 7);
    b.sphere(rPad * 0.75, c2, px * 0.86, yPad + 0.09, pz * 0.86, [1.25, 0.5, 1.25], 7);
  }
  // Thân ngọn vươn cao đỡ tán đỉnh rừng nhiệt đới
  b.cyl(0.042, 0.078, 0.72, C.trunk, -0.02, 1.24, 0.02, [-0.04, 0, 0.05], 6);
  b.sphere(0.34, C.leaf[1], -0.03, 1.58, 0.02, [1.42, 0.48, 1.42], 8);
  b.sphere(0.26, C.leaf[3], 0.12, 1.68, -0.06, [1.3, 0.5, 1.3], 7);
  b.sphere(0.22, 0x92b055, -0.06, 1.76, 0.04, [1.22, 0.5, 1.22], 7);
  out.push(b.mesh(toon));

  // 1: Cây Đa rừng / Muỗm cổ thụ tán rộng: gốc nhiều thân xoắn và đại rễ bạnh bò rộng, 5 cành lớn vươn ngang buông rễ phụ, vòm lá nhiều tầng rộng rợp.
  b = forestBuilder();
  b.cyl(0.115, 0.195, 0.78, 0x5c3b22, 0, 0.39, 0, [-0.03, 0, 0.04], 7);
  for (let i = 0; i < 8; i++) {
    if (lite && i % 2) continue;
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    addTreeRoot(
      b,
      [
        [ca * 0.09, 0.36, sa * 0.09],
        [ca * 0.24, 0.14, sa * 0.24],
        [ca * 0.44, 0.02, sa * 0.44],
      ],
      0.074,
      0.02,
      i % 2 === 0 ? C.trunk : 0x5a3a20,
      rootSegs(5),
    );
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.4;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    b.cyl(0.036, 0.065, 0.62, C.trunk, ca * 0.24, 0.82 + (i % 2) * 0.05, sa * 0.24, [sa * 1.08, 0, -ca * 1.08], 5);
    // Rễ phụ buông từ cành ngang xuống đất, có chạc rễ bám ở chân
    b.cyl(0.012, 0.02, 0.86, 0x6f4a2c, ca * 0.38, 0.44, sa * 0.38, undefined, 4);
    if (!lite) b.cyl(0.012, 0.028, 0.18, 0x6f4a2c, ca * 0.43, 0.06, sa * 0.43, [sa * 1.1, 0, -ca * 1.1], 4);
    b.sphere(0.26, LEAF_SHADES[i % 4], ca * 0.48, 0.98 + (i % 2) * 0.06, sa * 0.48, [1.35, 0.48, 1.35], 7);
  }
  b.sphere(0.42, C.leaf[2], 0, 1.16, 0, [1.48, 0.5, 1.48], 8);
  for (const [x, y, z, r, c] of [
    [-0.22, 1.3, 0.16, 0.26, C.leaf[1]],
    [0.24, 1.32, -0.14, 0.25, C.leaf[3]],
    [0.02, 1.42, 0.02, 0.3, C.leaf[1]],
    [-0.06, 1.54, -0.02, 0.21, 0x92b055],
  ] as const) {
    b.sphere(r, c, x, y, z, [1.32, 0.52, 1.32], 7);
  }
  out.push(b.mesh(toon));

  // 2: Cây Tùng / Sa Mộc núi đá: thân gỗ cao vút, cành ngang lộ dưới 4 tầng tán lá xếp bậc tự nhiên.
  b = forestBuilder();
  b.cyl(0.05, 0.12, 1.35, 0x5a3720, 0, 0.675, 0, undefined, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.5;
    b.cyl(0.022, 0.048, 0.24, 0x5a3720, Math.cos(a) * 0.09, 0.11, Math.sin(a) * 0.09, [Math.sin(a) * 0.78, 0, -Math.cos(a) * 0.78], 4);
  }
  for (const [y, r, h, c, dx, dz] of [
    [0.74, 0.52, 0.34, 0x466629, 0.0, 0.0],
    [1.04, 0.43, 0.32, C.leaf[2], 0.02, -0.02],
    [1.32, 0.33, 0.3, C.leaf[1], -0.02, 0.02],
    [1.58, 0.22, 0.28, C.leaf[3], 0.0, 0.0],
  ] as const) {
    b.cone(r, h, c, dx, y, dz, undefined, 7);
    for (let k = 0; k < 4; k++) {
      const ka = (k / 4) * Math.PI * 2 + y;
      b.cone(r * 0.52, h * 0.75, c, dx + Math.cos(ka) * r * 0.45, y - 0.04, dz + Math.sin(ka) * r * 0.45, [Math.sin(ka) * 0.35, 0, -Math.cos(ka) * 0.35], 5);
    }
  }
  out.push(b.mesh(toon));

  // 3: Khóm Cau rừng / Cọ núi (2 thân mẹ-con uốn cong, có buồng quả và 9 tàu lá uốn cong 2 nhịp mềm mại).
  b = forestBuilder();
  for (const [ox, oz, h, tiltX, tiltZ, sc] of [
    [0, 0, 1.92, 0.04, -0.03, 1],
    [0.18, 0.12, 1.18, 0.15, 0.11, 0.76],
  ] as const) {
    const topX = ox + Math.sin(tiltZ) * -h * 0.45;
    const topZ = oz + Math.sin(tiltX) * h * 0.45;
    b.cyl(0.034 * sc, 0.06 * sc, h, C.palm, (ox + topX) * 0.5, h * 0.5, (oz + topZ) * 0.5, [tiltX, 0, tiltZ], 6);
    for (let k = 1; k <= 5 && !lite; k++) {
      const t = k / 6;
      b.cyl(0.052 * sc, 0.052 * sc, 0.018, C.trunk, ox + (topX - ox) * t, h * t, oz + (topZ - oz) * t, [tiltX, 0, tiltZ], 6);
    }
    b.cyl(0.046 * sc, 0.038 * sc, 0.2 * sc, 0x6f8f44, topX, h + 0.04 * sc, topZ, undefined, 6);
    for (let q = 0; q < 4 && !lite; q++) {
      const qa = (q / 4) * Math.PI * 2;
      b.sphere(0.036 * sc, q % 2 ? 0xd8963a : 0x6f8f2f, topX + Math.cos(qa) * 0.055 * sc, h - 0.06 * sc, topZ + Math.sin(qa) * 0.055 * sc, [1, 1.2, 1], 5);
    }
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + sc;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const col = LEAF_SHADES[(i + (sc < 1 ? 1 : 0)) % 4];
      b.box(0.32 * sc, 0.022 * sc, 0.1 * sc, col, topX + ca * 0.16 * sc, h + 0.12 * sc, topZ + sa * 0.16 * sc, [0, -a, -0.2]);
      b.box(0.32 * sc, 0.018 * sc, 0.082 * sc, col, topX + ca * 0.41 * sc, h + 0.01 * sc, topZ + sa * 0.41 * sc, [0, -a, -0.72]);
    }
  }
  out.push(b.mesh(toon));

  // 4 & 5: Hai mẫu bụi tre rừng tự nhiên (nhiều thân uốn cong 2 đoạn, có măng tre và tán lá mọc dọc nửa trên thân).
  out.push(bambooClump(5, 2.15, 4, false, lite));
  out.push(bambooClump(6, 2.0, 19, false, lite));
  return out;
}

/** Một chiếc lá tre nhỏ, dẹt, đầu nhọn hoắt như mũi mác, mọc từ gốc cuống `(x, y, z)` hướng ra theo góc `yaw` và độ rủ `pitch`. */
function addBambooLeaf(b: ShapeBuilder, x: number, y: number, z: number, yaw: number, pitch: number, len: number, w: number, color: number): void {
  const g = new THREE.ConeGeometry(w, len, 3);
  g.translate(0, len * 0.5, 0);
  g.scale(1, 1, 0.22);
  g.rotateX(pitch);
  g.rotateY(yaw);
  b.add(g, color, x, y, z);
}

/**
 * Khóm tre rừng (`mound = false`) hoặc đoạn Lũy Tre Làng kiên cố (`mound = true`):
 * - Thân tre thon dần từ gốc lên ngọn nhọn, uốn cong 3 nhịp tự nhiên, có đốt tre rõ ràng.
 * - Từ giữa thân (`~42%` chiều cao) lên tới đỉnh, tại mỗi mắt tre mọc ra các cành tre mảnh (tay tre) đối xứng so le,
 *   trên cành mang từng chùm 3–4 lá tre nhỏ nhọn hình mũi mác xòe rủ — hoàn toàn không có khối tán tròn như cây gỗ.
 * - Khi là lũy tre (`mound = true`): có bờ đất đắp 2 bậc phủ cỏ, thanh tre đan ngang buộc lũy, hàng cọc chông tre vót nhọn và măng tre ở gốc.
 * - `lite` (bản thấp của tre rừng, xem `treeTemplates`): mỗi thân ba lóng không đốt, không cành con, lá thưa một nửa
 *   mà to hơn cho đủ khối xanh. Rút số ngẫu nhiên y như bản đủ nên các thân đứng đúng chỗ cũ.
 */
export function bambooClump(stalks: number, height: number, seed: number, mound: boolean, lite = false): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  const rand = seeded(seed);
  const yBase = mound ? 0.16 : 0;

  if (mound) {
    // Bờ đất đắp lũy 2 bậc + thảm cỏ mặt lũy
    b.box(0.98, 0.12, 0.98, C.earthDark, 0, 0.06, 0);
    b.box(0.88, 0.08, 0.88, C.soil, 0, 0.14, 0);
    b.box(0.8, 0.03, 0.8, C.grass[1], 0, 0.185, 0);
    // Hai thanh tre đan ngang buộc chặt hàng tre thành lũy phòng thủ
    for (const yRail of [0.42, 0.74]) {
      b.cyl(0.022, 0.022, 0.92, 0x8cab4e, 0, yRail, 0.17, [0, 0, Math.PI / 2], 5);
      b.cyl(0.02, 0.02, 0.92, C.bamboo, 0, yRail - 0.03, -0.17, [0, 0, Math.PI / 2], 5);
    }
    // Hàng cọc chông tre vót nhọn cắm chếch ở chân lũy
    for (let i = 0; i < 4; i++) {
      const sx = -0.33 + i * 0.22;
      const dir = i % 2 ? 1 : -1;
      b.cone(0.026, 0.34, 0x8cab4e, sx, 0.28, dir * 0.33, [dir * 0.48, 0, (rand() - 0.5) * 0.15], 4);
    }
  } else {
    // Mô đất nhỏ dưới chân bụi tre rừng
    b.cyl(0.3, 0.36, 0.045, C.earthDark, 0, 0.022, 0, undefined, lite ? 6 : 8);
  }

  // Măng tre non mọc ở gốc bụi tre
  for (let i = 0; i < 4; i++) {
    const ma = (i / 4) * Math.PI * 2 + rand() * 0.5;
    const mr = 0.14 + rand() * 0.18;
    b.cone(0.032, 0.2 + rand() * 0.08, 0x6b8a38, Math.cos(ma) * mr, yBase + 0.1, Math.sin(ma) * mr, [(rand() - 0.5) * 0.2, 0, (rand() - 0.5) * 0.2], 5);
  }

  // Các thân tre thon dần từ gốc lên ngọn, uốn cong 3 đoạn, cành và lá nhọn mọc từ giữa cây lên đỉnh
  for (let i = 0; i < stalks; i++) {
    const ringA = (i / stalks) * Math.PI * 2 + (rand() - 0.5) * 0.28;
    const ca = Math.cos(ringA);
    const sa = Math.sin(ringA);
    const dist = (i < 3 ? 0.06 : 0.2) + rand() * 0.12;
    const x0 = ca * dist;
    const z0 = sa * dist;
    const h = height * (0.82 + rand() * 0.28);
    const baseLean = (i < 3 ? 0.04 : 0.08) + rand() * 0.05;
    const rBase = 0.028 + (i % 3) * 0.004;
    const stalkCol = BAMBOO_SHADES[i % BAMBOO_SHADES.length];

    // Chia thân tre làm 6 lóng (nodes = 0..6) uốn cong dần ra ngoài và thon nhỏ dần lên đỉnh
    const pts: { x: number; y: number; z: number; r: number; lean: number }[] = [];
    let px = x0;
    let py = yBase;
    let pz = z0;
    const segs = 6;
    const segLen = h / segs;
    for (let s = 0; s <= segs; s++) {
      const f = s / segs;
      const lean = baseLean * (0.5 + f * f * 1.9);
      const r = rBase * (1.08 - f * 0.78);
      pts.push({ x: px, y: py, z: pz, r, lean });
      px += ca * Math.sin(lean) * segLen;
      py += Math.cos(lean) * segLen;
      pz += sa * Math.sin(lean) * segLen;
    }

    // Bản thấp: mỗi lóng dài gấp đôi, nối thẳng hai mắt cách nhau.
    const step = lite ? 2 : 1;
    for (let s = 0; s < segs; s += step) {
      const p0 = pts[s];
      const p1 = pts[s + step];
      if (lite) {
        const lean = (p0.lean + p1.lean) * 0.5;
        const len = Math.hypot(p1.x - p0.x, p1.y - p0.y, p1.z - p0.z);
        b.cyl(p1.r, p0.r, len * 1.02, stalkCol, (p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5, (p0.z + p1.z) * 0.5, [sa * lean, 0, -ca * lean], 4);
        continue;
      }
      const mx = (p0.x + p1.x) * 0.5;
      const my = (p0.y + p1.y) * 0.5;
      const mz = (p0.z + p1.z) * 0.5;
      const lean = (p0.lean + p1.lean) * 0.5;
      const rx = sa * lean;
      const rz = -ca * lean;
      b.cyl(p1.r, p0.r, segLen * 1.02, stalkCol, mx, my, mz, [rx, 0, rz], 5);
      // Vòng đốt tre tại mỗi mắt
      if (s > 0) {
        b.cyl(p0.r + 0.0045, p0.r + 0.0045, 0.018, C.bronzeDark, p0.x, p0.y, p0.z, [rx, 0, rz], 5);
      }
    }

    // Từ giữa cây (mắt s = 2, tức ~33%–40% chiều cao) lên tới ngọn (s = 6): mọc cành tre mảnh và chùm lá tre nhỏ nhọn
    for (let s = 2; s <= segs; s++) {
      const pt = pts[s];
      const f = s / segs;
      // Mỗi mắt có 2 cành tre nhỏ mọc lệch hai bên
      const branchCount = s === segs ? 1 : 2;
      for (let br = 0; br < branchCount; br++) {
        const side = (s + br) % 2 ? 1 : -1;
        const bYaw = ringA + side * (0.55 + br * 0.45) + (rand() - 0.5) * 0.25;
        const bLen = (0.24 - f * 0.07) * (br === 0 ? 1 : 0.72);
        const bTilt = 0.72 + f * 0.22;
        const bSin = Math.sin(bTilt);
        const bCos = Math.cos(bTilt);
        const bxDir = Math.sin(bYaw) * bSin;
        const bzDir = Math.cos(bYaw) * bSin;
        const endX = pt.x + bxDir * bLen;
        const endY = pt.y + bCos * bLen;
        const endZ = pt.z + bzDir * bLen;

        if (s < segs && !lite) {
          // Cành tre mảnh mọc vươn từ đốt tre
          b.cyl(
            0.0035,
            0.0065,
            bLen,
            stalkCol,
            (pt.x + endX) * 0.5,
            (pt.y + endY) * 0.5,
            (pt.z + endZ) * 0.5,
            [bzDir * bTilt, 0, -bxDir * bTilt],
            4,
          );
        }

        // Chùm 3–4 lá tre nhỏ nhọn xòe hình chân vịt ở đầu cành và lưng cành
        const leaves = s === segs ? 4 : br === 0 ? 4 : 3;
        for (let l = 0; l < leaves; l++) {
          const spread = (l - (leaves - 1) * 0.5) * 0.42;
          const lYaw = bYaw + spread;
          const along = l === 0 || l === leaves - 1 ? 0.65 : 0.95;
          const lx = pt.x + bxDir * bLen * along;
          const ly = pt.y + bCos * bLen * along;
          const lz = pt.z + bzDir * bLen * along;
          const lPitch = 1.25 + (l % 2) * 0.28 + f * 0.15;
          const lLen = (0.16 + (l % 2) * 0.035) * (1.05 - f * 0.15);
          const lWidth = 0.02 + (l % 2) * 0.004;
          const lCol = LEAF_SHADES[(i + s + l) % LEAF_SHADES.length];
          // Bản thấp: bỏ chùm lá mắt thấp nhất và lá lẻ, lá còn lại to ra bù khối xanh.
          if (lite && (s === 2 || l % 2)) continue;
          if (lite) addBambooLeaf(b, lx, ly, lz, lYaw, lPitch, lLen * 1.3, lWidth * 1.8, lCol);
          else addBambooLeaf(b, lx, ly, lz, lYaw, lPitch, lLen, lWidth, lCol);
        }
      }
    }
  }
  return b.mesh(toon);
}

/** Màu bê tông, thép của tường Pháo đài (Đất Việt 2350). */
const BT = 0xa9a59c;
const BT_TOI = 0x7d7a72;
const THEP_PD = 0x5b6068;
const SON_DEN = 0x26282b;
const VANG_PD = 0xf2c230;

/** Rọ đá (Lũy cấp 1, thay lũy tre): hai tầng rọ lưới thép đổ đá chồng lệch, cọc thép chống, dây thép gai trên đỉnh. */
function roDa(seed: number): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  const rand = seeded(seed);
  const ro = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    b.box(w, h, d, rand() < 0.5 ? C.rock : C.rockDark, x, y, z);
    // Khung lưới thép: bốn cạnh đứng, hai đai ngang mỗi mặt.
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.03, h + 0.01, 0.03, THEP_PD, x + (sx * w) / 2, y, z + (sz * d) / 2);
    for (const t of [-0.25, 0.25]) {
      b.box(w + 0.01, 0.02, d + 0.01, THEP_PD, x, y + h * t, z);
    }
  };
  ro(0.96, 0.5, 0.86, 0, 0.25, 0);
  ro(0.78, 0.44, 0.6, (rand() - 0.5) * 0.08, 0.72, -0.04);
  // Đá vụn lồi ra mặt rọ.
  for (let i = 0; i < 5; i++) b.add(new THREE.DodecahedronGeometry(0.06 + rand() * 0.04, 0), rand() < 0.5 ? C.rock : C.rockDark, (rand() - 0.5) * 0.8, 0.12 + rand() * 0.7, (rand() < 0.5 ? -1 : 1) * 0.43, [rand() * 3, rand() * 3, 0], [1.2, 0.7, 0.8]);
  // Cọc thép chống và dây thép gai hai sợi.
  for (const x of [-0.36, 0.36]) b.box(0.035, 0.42, 0.035, THEP_PD, x, 1.14, -0.04);
  for (const y of [1.2, 1.32]) b.box(0.8, 0.018, 0.018, SON_DEN, 0, y, -0.04);
  return b.mesh(toon);
}

/** Tường bê tông (Lũy cấp 2, thay thành đất đắp): ba lớp đổ vát, khe nối, cốt thép chìa, sọc cảnh báo chân tường, nóc bê tông làm lối đi. */
function earthWall(seed: number): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  const rand = seeded(seed);
  b.box(1.0, 0.36, 1.0, BT_TOI, 0, 0.18, 0);
  b.box(0.9, 0.34, 0.9, BT, 0, 0.53, 0);
  b.box(0.8, 0.26, 0.8, BT_TOI, 0, 0.83, 0);
  b.box(0.74, 0.04, 0.74, BT, 0, 0.97, 0);
  for (const s of [-1, 1]) {
    // Sọc cảnh báo chân tường hai mặt, thanh thép ốp sườn lệch nhau.
    for (let i = 0; i < 5; i++) b.box(0.2, 0.06, 0.02, i % 2 ? SON_DEN : VANG_PD, -0.4 + i * 0.2, 0.1, s * 0.505);
    for (const x of [-0.28, 0.28]) b.box(0.05, 0.5, 0.03, THEP_PD, x + (rand() - 0.5) * 0.05, 0.6, s * 0.455);
  }
  // Mặt thành để trống làm lối đi (lan can ở mép ngoài dựng riêng theo dải thành, `buildWallTops`).
  return b.mesh(toon);
}

/** Mặt thành đất (lũy cấp 2) cao chừng này trên mặt đất (chỗ lính đứng, đầu bậc lên thành). */
export const EARTH_WALL_TOP = 0.99;

/** Đoạn lũy bị phá: tảng bê tông vỡ, đá rọ đổ tung, thanh thép cong. */
function wallRubble(): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  b.box(0.92, 0.12, 0.92, BT_TOI, 0, 0.06, 0);
  b.box(0.5, 0.18, 0.4, BT, -0.12, 0.18, 0.08, [0, 0.35, 0.22]);
  b.box(0.32, 0.14, 0.3, BT_TOI, 0.22, 0.16, -0.18, [0.3, 0.7, 0]);
  b.add(new THREE.DodecahedronGeometry(0.1, 0), C.rock, 0.25, 0.14, 0.24);
  b.add(new THREE.DodecahedronGeometry(0.08, 0), C.rockDark, -0.3, 0.12, -0.25);
  b.cyl(0.018, 0.018, 0.6, THEP_PD, -0.05, 0.3, -0.05, [0.5, 0.4, Math.PI / 2 - 0.5], 4);
  b.cyl(0.018, 0.018, 0.45, THEP_PD, 0.1, 0.32, 0.12, [-0.4, 0.8, 0.6], 4);
  return b.mesh(toon);
}

let cachedTrees: THREE.Mesh[] | null = null;
let cachedWalls: THREE.Mesh[] | null = null;
/**
 * Viền mực của mỗi mẫu (cây, lũy, đê, cọc mốc) dựng một lần, dùng lại mỗi lần vẽ lại lô: rừng dựng lại mỗi lần phát
 * khoảnh, lũy mỗi lần một đoạn hư. Dựng mới mỗi lần thì tốn công gộp đỉnh và để lại hình cũ trên GPU.
 */
const outlines = new WeakMap<THREE.BufferGeometry, THREE.Mesh>();
const treeOutline = (geo: THREE.BufferGeometry) => {
  let o = outlines.get(geo);
  if (!o) {
    o = outlineOf(geo, inkThin);
    outlines.set(geo, o);
  }
  return o;
};

let cachedLiteTrees: THREE.Mesh[] | null = null;

/** Sáu mẫu cây bản đủ (0–3 cây gỗ, 4–5 tre), dựng một lần, dùng chung với ảnh rừng 2D vẽ sẵn (`anhRung.ts`). */
export function mauCayDu(): THREE.Mesh[] {
  cachedTrees ??= treeTemplates();
  return cachedTrees;
}

/** Viền mực của một mẫu cây (dựng một lần, như rừng 3D). */
export const vienMauCay = (geo: THREE.BufferGeometry): THREE.Mesh => treeOutline(geo);

export interface ForestOptions {
  /** Máy có WEBGL_multi_draw (xem `batchTemplates`): gộp mọi cây vào một lô, chỉ vẽ cây trong khung nhìn và vùng bóng nắng. */
  batched?: boolean;
  /** Dựng thêm bản thấp (`treeTemplates(true)`), đổi qua lại bằng `setForestLite`. */
  lod?: boolean;
  /**
   * Bản thấp là ảnh 2D vẽ sẵn (`rung2d.ts`: mỗi cây một tấm ảnh quay về camera, vệt bóng dưới gốc) thay cây 3D bản
   * thấp. Chỉ kinh đô dùng (camera nghiêng cố định đúng góc ảnh đã vẽ).
   */
  anh?: (placements: Placement[]) => THREE.Object3D;
}

/**
 * Dựng cả một khu rừng, mỗi cây có viền mực thanh thoát. Không `batched` thì mỗi mẫu cây một InstancedMesh. Có `lod`
 * thì trả nhóm hai bản (đủ, thấp) chung chỗ đứng từng cây, bản đủ đang hiện.
 */
export function buildForest(spots: TreeSpot[], opts: ForestOptions = {}): THREE.Object3D {
  cachedTrees ??= treeTemplates();
  const placements: Placement[] = spots.map((s) => {
    const r = seeded(s.seed);
    const pick = r();
    const t = s.kind === 'bamboo' ? (s.seed % 2 ? 5 : 4) : (s.mau ?? (pick < 0.34 ? 0 : pick < 0.64 ? 1 : pick < 0.84 ? 2 : 3));
    const scale = 0.86 + r() * 0.32;
    return { t, x: s.x, y: s.y, z: s.z, s: s.s ?? scale, ry: r() * Math.PI * 2 };
  });
  const lay = opts.batched ? batchTemplates : instanceTemplates;
  const full = lay(cachedTrees, placements, treeOutline);
  if (!opts.lod) return full;
  let lite: THREE.Object3D;
  if (opts.anh) lite = opts.anh(placements);
  else {
    cachedLiteTrees ??= treeTemplates(true);
    lite = lay(cachedLiteTrees, placements, treeOutline);
  }
  lite.visible = false;
  const group = new THREE.Group();
  group.add(full, lite);
  group.userData.forestLod = true;
  return group;
}

/** Cho mọi khu rừng dựng với `lod` trong `root` hiện bản thấp (`lite`) hay bản đủ. */
export function setForestLite(root: THREE.Object3D, lite: boolean): void {
  root.traverse((o) => {
    if (!o.userData.forestLod) return;
    o.children[0].visible = !lite;
    o.children[1].visible = lite;
  });
}

/** Cọc mốc ở góc khoảnh rừng phát được: cọc tre vót nhọn, buộc dải vải đỏ bay một bên. */
function stakeTemplate(): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  b.box(0.26, 0.08, 0.26, C.soil, 0, 0.04, 0);
  b.cyl(0.05, 0.065, 1.5, C.bamboo, 0, 0.75, 0, undefined, 5);
  b.cone(0.06, 0.18, C.bamboo, 0, 1.59, 0, undefined, 5);
  for (const y of [0.5, 1.0]) b.cyl(0.07, 0.07, 0.03, C.bronzeDark, 0, y, 0, undefined, 5);
  // Dải vải đỏ buộc gần đầu cọc, bay ngang như cờ.
  b.cyl(0.08, 0.08, 0.08, C.red, 0, 1.34, 0, undefined, 6);
  b.box(0.5, 0.16, 0.02, C.red, 0.28, 1.27, 0, [0, 0, -0.2]);
  b.box(0.36, 0.1, 0.02, C.red, 0.22, 1.12, 0.03, [0, 0.25, -0.45]);
  return b.mesh(toon);
}

let cachedStakes: THREE.Mesh[] | null = null;

/** Dựng các cọc mốc khoảnh rừng (tọa độ thế giới, mặt đất dưới chân). */
export function buildStakes(spots: { x: number; y: number; z: number; seed: number }[]): THREE.Object3D {
  cachedStakes ??= [stakeTemplate()];
  return instanceTemplates(
    cachedStakes,
    spots.map((s) => ({ t: 0, x: s.x, y: s.y, z: s.z, s: 1, ry: (s.seed % 8) * (Math.PI / 4) })),
    treeOutline,
  );
}

/**
 * Giàn giáo tre quanh móng `w` × `d` ô của công trình đang dựng hay đang nâng cấp: cột tre dựng quanh chu vi, hai tầng
 * thanh ngang buộc lạt, chéo giằng mặt trước, thang tre, đống đất và chồng gạch mộc ở góc, cờ đỏ trên cột góc. Tâm ở
 * giữa móng, chân ở mặt nền. Mỗi chỗ đang xây dựng một bản riêng (ít chỗ, gỡ bằng `disposeModel`).
 */
export function makeScaffold(w: number, d: number): THREE.Group {
  const m = new ToonModel(inkThin);
  const p = m.plain;
  const hx = w / 2 - 0.14;
  const hz = d / 2 - 0.14;
  const h = Math.min(1.1 + 0.28 * Math.max(w, d), 3.4);
  const r = 0.035 + 0.004 * Math.max(w, d);
  // Cột tre cách nhau chừng 1,4 ô theo mỗi cạnh, cột góc cao hơn.
  const along = (len: number) => {
    const n = Math.max(1, Math.round((2 * len) / 1.4));
    return Array.from({ length: n + 1 }, (_, i) => -len + (2 * len * i) / n);
  };
  const xs = along(hx);
  const zs = along(hz);
  const poles: [number, number][] = [];
  for (const x of xs) poles.push([x, -hz], [x, hz]);
  for (const z of zs.slice(1, -1)) poles.push([-hx, z], [hx, z]);
  for (const [x, z] of poles) {
    const corner = Math.abs(Math.abs(x) - hx) < 1e-6 && Math.abs(Math.abs(z) - hz) < 1e-6;
    const ph = corner ? h + 0.25 : h;
    p.cyl(r * 0.85, r, ph, C.bamboo, x, ph / 2, z, undefined, 5);
  }
  // Hai tầng thanh ngang mỗi cạnh, lạt buộc sẫm ở chỗ thanh gặp cột góc.
  for (const y of [h * 0.42, h * 0.86]) {
    for (const z of [-hz, hz]) p.cyl(r * 0.7, r * 0.7, 2 * hx + 0.1, C.bamboo, 0, y, z, [0, 0, Math.PI / 2], 5);
    for (const x of [-hx, hx]) p.cyl(r * 0.7, r * 0.7, 2 * hz + 0.1, C.bamboo, x, y, 0, [Math.PI / 2, 0, 0], 5);
    for (const [x, z] of [
      [-hx, -hz],
      [hx, -hz],
      [-hx, hz],
      [hx, hz],
    ])
      p.cyl(r * 1.35, r * 1.35, 0.06, C.bronzeDark, x, y, z, undefined, 5);
  }
  // Ván lót tầng giữa mặt trước cho thợ đứng.
  p.box(2 * hx * 0.8, 0.04, 0.22, C.woodLight, 0, h * 0.42 + 0.04, hz + 0.08);
  // Chéo giằng mặt trước.
  const diag = Math.hypot(2 * hx, h * 0.44);
  p.cyl(r * 0.6, r * 0.6, diag, C.bamboo, 0, h * 0.64, hz + 0.02, [0, 0, Math.atan2(2 * hx, h * 0.44)], 5);
  // Thang tre dựng nghiêng ở mặt trước, lệch sang trái.
  const lx = -hx * 0.55;
  const lh = h * 0.5;
  for (const dx of [-0.13, 0.13]) p.cyl(0.025, 0.025, lh, C.bamboo, lx + dx, lh / 2, hz + 0.2, [-0.32, 0, 0], 5);
  for (let i = 1; i < 5; i++) p.cyl(0.018, 0.018, 0.26, C.woodDark, lx, (lh * i) / 5, hz + 0.2 + 0.32 * (0.5 - i / 5) * (lh / 2), [0, 0, Math.PI / 2], 4);
  // Đống đất và chồng gạch mộc ở góc trước bên phải, trong móng.
  const cx = hx - 0.35;
  const cz = hz - 0.4;
  p.cone(0.32, 0.3, C.earth, cx, 0.15, cz, undefined, 7);
  p.cone(0.2, 0.2, C.earthDark, cx - 0.2, 0.1, cz - 0.18, undefined, 6);
  for (let i = 0; i < 3; i++) p.box(0.34, 0.08, 0.18, C.soil, cx - 0.55, 0.04 + i * 0.08, cz + (i % 2) * 0.03, [0, i * 0.3, 0]);
  // Cờ đỏ trên cột góc trước bên phải.
  p.box(0.32, 0.18, 0.02, C.red, hx + 0.17, h + 0.12, hz, [0, 0, -0.08]);
  const g = m.group();
  g.userData.scaffold = true;
  return g;
}

function wallSiteTemplate(): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  // Nền đất vừa xới sẫm màu nổi giữa cỏ, đống đất đắp dở giữa ô, hai cọc tre chéo góc buộc cờ đỏ căng dây mốc, sọt đất.
  b.box(0.86, 0.07, 0.86, C.earthDark, 0, 0.035, 0);
  b.cone(0.3, 0.26, C.earth, 0.04, 0.2, 0.02, undefined, 7);
  b.cone(0.18, 0.16, C.soil, -0.16, 0.14, -0.18, undefined, 6);
  for (const [x, z] of [
    [-0.36, 0.36],
    [0.36, -0.36],
  ] as const) {
    b.cyl(0.035, 0.045, 1.0, C.bamboo, x, 0.5, z, undefined, 5);
    b.cyl(0.05, 0.05, 0.03, C.bronzeDark, x, 0.78, z, undefined, 5);
    b.box(0.3, 0.17, 0.02, C.red, x + 0.16, 0.9, z, [0, Math.PI / 4, -0.12]);
  }
  b.cyl(0.008, 0.008, 1.02, C.cream, 0, 0.78, 0, [0, Math.PI / 4, Math.PI / 2], 4);
  b.cyl(0.12, 0.09, 0.15, C.thatchDark, 0.3, 0.14, 0.26, undefined, 6);
  b.cone(0.12, 0.07, C.earth, 0.3, 0.25, 0.26, undefined, 6);
  return b.mesh(toon);
}

let cachedWallSites: THREE.Mesh[] | null = null;

/** Dựng các ô tường đang đắp dở (tọa độ thế giới, mặt đất dưới chân): đất xới, cọc căng dây mốc, sọt đất. */
export function buildWallSites(spots: { x: number; y: number; z: number; seed: number }[]): THREE.Object3D {
  cachedWallSites ??= [wallSiteTemplate()];
  return instanceTemplates(
    cachedWallSites,
    spots.map((s) => ({ t: 0, x: s.x, y: s.y, z: s.z, s: 1, ry: (s.seed % 4) * (Math.PI / 2) })),
    treeOutline,
  );
}

/** Dựng toàn bộ lũy: cấp 1 rọ đá lưới thép, cấp 2 tường bê tông nóc trống làm lối đi, xoay ngẫu nhiên. */
export function buildWalls(spots: WallSpot[]): THREE.Object3D {
  cachedWalls ??= [roDa(3), roDa(9), earthWall(5), earthWall(11), wallRubble()];
  return instanceTemplates(
    cachedWalls,
    spots.map((s) => ({
      t: s.damaged ? 4 : (s.level >= 2 ? 2 : 0) + (s.seed % 2),
      x: s.x,
      y: s.y,
      z: s.z,
      s: 1,
      ry: (s.seed % 4) * (Math.PI / 2),
    })),
    treeOutline,
  );
}

/** Lều trại giặc Ân: mái vải sẫm căng trên cột, viền đỏ. */
export function makeTent(): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  p.cone(0.9, 1.1, C.enemyCloth, 0, 0.55, 0, undefined, 6);
  m.band.cyl(0.92, 0.92, 0.12, C.enemyRed, 0, 0.08, 0, undefined, 6);
  p.cyl(0.03, 0.03, 0.4, C.woodDark, 0, 1.25, 0, undefined, 5);
  p.box(0.36, 0.22, 0.02, C.enemyRed, 0.18, 1.35, 0);
  return m.group();
}

/** Cờ lớn của giặc Ân cắm trên cột. */
export function makeEnemyFlag(h = 2.4): THREE.Group {
  const m = new ToonModel(inkThin);
  m.plain.cyl(0.04, 0.05, h, C.woodDark, 0, h / 2, 0, undefined, 6);
  m.band.box(0.7, 0.5, 0.03, C.enemyRed, 0.36, h - 0.3, 0);
  m.plain.cone(0.06, 0.16, C.bronze, 0, h + 0.08, 0, undefined, 5);
  return m.group();
}

/** Ngọn núi xa, đỉnh có mỏm đá. */
export function makeMountain(r: number, h: number, color: number): THREE.Group {
  const m = new ToonModel();
  m.plain.cone(r, h, color, 0, h / 2, 0, undefined, 9);
  m.plain.cone(r * 0.35, h * 0.3, C.rock, 0, h * 0.87, 0, undefined, 7);
  return m.group();
}

// ---------- Đê ----------

/** Một đoạn đê, tọa độ thế giới của tâm ô và mặt đất dưới chân. Cấp 1 là đê đất, cấp 2 là kè đá. */
export interface DikeSpot {
  x: number;
  y: number;
  z: number;
  level: number;
  damaged: boolean;
}

/** Đê đất: mô đất đắp thoai thoải, mặt đê phủ cỏ. Rộng trọn ô để các đoạn liền nhau thành một dải. */
function earthDike(): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  b.box(1.02, 0.22, 1.02, C.earthDark, 0, 0.11, 0);
  b.box(0.9, 0.22, 0.9, C.earth, 0, 0.33, 0);
  b.box(0.78, 0.1, 0.78, C.grass[1], 0, 0.49, 0);
  return b.mesh(toon);
}

/** Kè đá: đê cao hơn, mái đê lát đá hộc, mặt đê có lối đi lát đá. */
function stoneDike(): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  const rand = seeded(41);
  b.box(1.02, 0.3, 1.02, C.rockDark, 0, 0.15, 0);
  b.box(0.92, 0.3, 0.92, C.rock, 0, 0.45, 0);
  for (let i = 0; i < 6; i++) b.box(0.22, 0.12, 0.05, C.rockDark, -0.35 + (i % 3) * 0.35, 0.22 + Math.floor(i / 3) * 0.3, 0.5 + rand() * 0.02);
  b.box(0.8, 0.14, 0.8, C.grass[0], 0, 0.67, 0);
  b.box(0.3, 0.03, 0.82, C.rock, 0, 0.75, 0);
  return b.mesh(toon);
}

/** Đoạn đê vỡ: mô đất thấp sạt lở. */
function brokenDike(): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  b.box(0.95, 0.14, 0.95, C.earthDark, 0, 0.07, 0);
  b.box(0.4, 0.12, 0.5, C.earth, -0.2, 0.18, 0.1, [0, 0.4, 0.2]);
  b.box(0.3, 0.1, 0.3, C.rock, 0.25, 0.16, -0.2, [0.2, 0.5, 0]);
  return b.mesh(toon);
}

let cachedDikes: THREE.Mesh[] | null = null;

/** Dựng toàn bộ đê trong kinh đô. */
export function buildDikes(spots: DikeSpot[]): THREE.Object3D {
  cachedDikes ??= [earthDike(), stoneDike(), brokenDike()];
  return instanceTemplates(
    cachedDikes,
    spots.map((s) => ({ t: s.damaged ? 2 : s.level >= 2 ? 1 : 0, x: s.x, y: s.y, z: s.z, s: 1, ry: 0 })),
    treeOutline,
  );
}

// ---------- Thành Cổ Loa ----------

/** Một đoạn thành Cổ Loa, tọa độ thế giới của tâm ô và mặt đất dưới chân. */
export interface CitadelSpot {
  x: number;
  y: number;
  z: number;
  seed: number;
  damaged: boolean;
}

/** Lính đi trên mặt thành lọt dưới sàn chòi, ụ nỏ dựng trên mặt thành: sàn cao chừng này trên mặt thành. */
export const WALL_DECK = 0.95;

/**
 * Đoạn thành Khiên (thay thành Cổ Loa): bê tông ba lớp cao gần gấp rưỡi tường bê tông của lũy, giữa ốp tấm thép tán
 * đinh có dải sơn xanh lam, chân sọc cảnh báo, mặt thành để trống làm lối đi (lan can mép ngoài dựng riêng,
 * `buildWallTops`). `post`: có thêm cabin gác thép nóc phẳng dựng trên bốn cột thép cao, lính đi lọt bên dưới.
 */
function citadelWall(post: boolean): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  b.box(1.02, 0.5, 1.02, BT_TOI, 0, 0.25, 0);
  b.box(0.92, 0.5, 0.92, BT, 0, 0.75, 0);
  b.box(0.82, 0.36, 0.82, BT_TOI, 0, 1.18, 0);
  b.box(0.74, 0.04, 0.74, BT, 0, 1.37, 0);
  for (const s of [-1, 1]) {
    // Tấm thép ốp lớp giữa hai mặt, đinh tán, dải xanh lam.
    b.box(0.86, 0.34, 0.03, THEP_PD, 0, 0.75, s * 0.47);
    b.box(0.86, 0.04, 0.035, 0x3f7fb0, 0, 0.86, s * 0.475);
    for (let i = 0; i < 4; i++) b.sphere(0.02, SON_DEN, -0.33 + i * 0.22, 0.64, s * 0.49, [1, 1, 1], 4);
    for (let i = 0; i < 5; i++) b.box(0.2, 0.07, 0.02, i % 2 ? SON_DEN : VANG_PD, -0.4 + i * 0.2, 0.08, s * 0.515);
  }
  if (post) {
    const top = CITADEL_TOP + WALL_DECK;
    for (const x of [-0.29, 0.29]) for (const z of [-0.29, 0.29]) b.box(0.06, WALL_DECK + 0.02, 0.06, THEP_PD, x, CITADEL_TOP + WALL_DECK / 2, z);
    b.box(0.66, 0.06, 0.66, THEP_PD, 0, top, 0);
    for (const s of [-1, 1]) b.box(0.66, 0.04, 0.03, VANG_PD, 0, top - 0.04, s * 0.33);
    b.box(0.56, 0.42, 0.56, BT, 0, top + 0.24, 0);
    for (const [dx, dz] of [[0, 0.285], [0.285, 0], [0, -0.285], [-0.285, 0]] as const) b.box(dx ? 0.02 : 0.34, 0.07, dz ? 0.02 : 0.34, 0xe8792b, dx, top + 0.32, dz);
    b.box(0.64, 0.06, 0.64, THEP_PD, 0, top + 0.48, 0);
    b.cyl(0.012, 0.012, 0.5, SON_DEN, 0.2, top + 0.76, -0.2, undefined, 4);
  }
  return b.mesh(toon);
}

/** Đoạn thành bị phá: bê tông sạt thấp, tấm thép bong cong, vài tảng lăn ra. */
function citadelRubble(): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  b.box(1.0, 0.24, 1.0, BT_TOI, 0, 0.12, 0);
  b.box(0.7, 0.22, 0.6, BT, -0.1, 0.34, 0.05, [0, 0.3, 0.15]);
  b.box(0.3, 0.2, 0.3, BT_TOI, 0.3, 0.28, -0.25, [0.3, 0.6, 0]);
  b.box(0.5, 0.03, 0.3, THEP_PD, 0.12, 0.42, 0.2, [0.6, 0.2, 0.3]);
  b.cyl(0.02, 0.02, 0.5, THEP_PD, -0.2, 0.4, -0.2, [0, 0.5, Math.PI / 2 - 0.3], 4);
  return b.mesh(toon);
}

let cachedCitadel: THREE.Mesh[] | null = null;

/** Dựng toàn bộ thành Cổ Loa trong kinh đô (nóc làm lối đi, lan can dựng riêng ở `buildWallTops`). Mọi đoạn cùng hướng. */
export function buildCitadel(spots: CitadelSpot[]): THREE.Object3D {
  cachedCitadel ??= [citadelWall(false), citadelWall(true), citadelRubble()];
  return instanceTemplates(
    cachedCitadel,
    spots.map((s) => ({ t: s.damaged ? 2 : s.seed % 7 === 0 ? 1 : 0, x: s.x, y: s.y, z: s.z, s: 1, ry: 0 })),
    treeOutline,
  );
}

/** Một ô mặt thành còn nguyên: tọa độ ô (tx, tz), tọa độ thế giới tâm ô và mặt đất dưới chân, loại thành. */
export interface WallTopCell {
  tx: number;
  tz: number;
  x: number;
  y: number;
  z: number;
  kind: 'earth' | 'citadel';
}

/** Lan can thép một mép nóc thành (mép +z của ô), gốc ở mặt thành: đoạn giữa có cột hai đầu, và hai đoạn nối tới mép ô. */
function railParts(): THREE.Mesh[] {
  const z = 0.335;
  const rails = (x0: number, x1: number, posts: number[]) => {
    const b = new ShapeBuilder(false, true);
    for (const x of posts) {
      b.box(0.045, 0.36, 0.045, THEP_PD, x, 0.18, z);
      b.box(0.06, 0.03, 0.06, SON_DEN, x, 0.37, z);
    }
    const w = x1 - x0;
    const cx = (x0 + x1) / 2;
    b.box(w, 0.04, 0.04, THEP_PD, cx, 0.32, z);
    b.box(w, 0.025, 0.03, THEP_PD, cx, 0.18, z);
    // Ván chắn chân sơn vàng.
    b.box(w, 0.06, 0.03, VANG_PD, cx, 0.03, z + 0.005);
    return b.mesh(toon);
  };
  return [rails(-0.335, 0.335, [-0.335, 0.335]), rails(0.335, 0.5, []), rails(-0.5, -0.335, [])];
}

/** Bê tông nối nóc hai đoạn thành kề nhau về phía +z (khe giữa hai mặt thành thu nhỏ), để lối đi trên nóc liền một dải. */
function wallJoin(kind: 'earth' | 'citadel'): THREE.Mesh {
  const b = new ShapeBuilder(false, true);
  if (kind === 'citadel') {
    b.box(0.92, 0.5, 0.12, BT, 0, 0.75, 0.5);
    b.box(0.82, 0.36, 0.22, BT_TOI, 0, 1.18, 0.5);
    b.box(0.74, 0.04, 0.3, BT, 0, 1.37, 0.5);
  } else {
    b.box(0.9, 0.34, 0.12, BT, 0, 0.53, 0.5);
    b.box(0.8, 0.26, 0.22, BT_TOI, 0, 0.83, 0.5);
    b.box(0.74, 0.04, 0.3, BT, 0, 0.97, 0.5);
  }
  return b.mesh(toon);
}

let cachedTops: THREE.Mesh[] | null = null;
const SIDE_DIRS = [
  [0, 1, 0],
  [1, 0, Math.PI / 2],
  [0, -1, Math.PI],
  [-1, 0, -Math.PI / 2],
] as const;

/**
 * Nóc thành đất và thành Cổ Loa làm lối đi: đất nối nóc hai đoạn cùng loại kề nhau, lan can gỗ dọc mép ngoài (mép
 * không kề đoạn cùng loại). `passage(tx, tz)`: ô kề bên là lối lên (bậc lên thành, cổng thành) thì để hở lan can.
 */
export function buildWallTops(cells: WallTopCell[], passage: (tx: number, tz: number) => boolean): THREE.Object3D {
  cachedTops ??= [...railParts(), wallJoin('earth'), wallJoin('citadel')];
  const at = new Map(cells.map((c) => [`${c.tx},${c.tz}`, c]));
  const joined = (c: WallTopCell, dx: number, dz: number) => at.get(`${c.tx + dx},${c.tz + dz}`)?.kind === c.kind;
  const placements: Placement[] = [];
  for (const c of cells) {
    const top = c.y + (c.kind === 'citadel' ? CITADEL_TOP : EARTH_WALL_TOP);
    for (const [dx, dz, ry] of SIDE_DIRS) {
      if (joined(c, dx, dz)) {
        // Mỗi khe nối dựng một lần, từ ô phía tây hay phía bắc.
        if (dx + dz > 0) placements.push({ t: c.kind === 'citadel' ? 4 : 3, x: c.x, y: c.y, z: c.z, s: 1, ry });
        continue;
      }
      if (passage(c.tx + dx, c.tz + dz)) continue;
      placements.push({ t: 0, x: c.x, y: top, z: c.z, s: 1, ry });
      // Hai đầu lan can nối sang ô bên cạnh khi ô ấy cùng dải (trục ngang của mép, sau khi xoay).
      const lx = Math.round(Math.cos(ry));
      const lz = Math.round(-Math.sin(ry));
      if (joined(c, lx, lz)) placements.push({ t: 1, x: c.x, y: top, z: c.z, s: 1, ry });
      if (joined(c, -lx, -lz)) placements.push({ t: 2, x: c.x, y: top, z: c.z, s: 1, ry });
    }
  }
  return instanceTemplates(cachedTops, placements, treeOutline);
}

/** Cây nỏ đồng lớn đặt trên giá gỗ, như ở sân Đền Cổ Loa. Gốc ở chân giá. */
export function makeCrossbowStand(): THREE.Group {
  const m = new ToonModel(inkThin);
  for (const s of [-1, 1]) m.plain.cyl(0.04, 0.05, 0.55, C.woodDark, s * 0.18, 0.27, 0, [0, 0, s * 0.25], 5);
  m.plain.box(0.5, 0.06, 0.08, C.wood, 0, 0.52, 0);
  const g = m.group();
  const bow = new ToonModel(inkThin);
  crossbowParts(bow, true, 1.4);
  const b = bow.group();
  b.position.set(0, 0.62, 0.1);
  b.rotation.x = -0.25;
  g.add(b);
  return g;
}

// ---------- Chương 4: lính nỏ, thủy binh Triệu, thuyền giặc, ụ nỏ ----------

/**
 * Thuyền chở lính giặc cập bờ, dài 1,6, rộng 0,5, dài theo trục z (mũi ra trước, +z), gốc ở mặt nước giữa thân.
 * - `trieu`: thuyền thủy binh Triệu, thân đen dài, mũi cong vểnh lên như móc câu, cột buồm và buồm đỏ.
 * - `han`: thuyền thủy quân Hán, thân gỗ nâu sẫm, mạn sơn đỏ son, mũi vuông vểnh, mui cói che phía đuôi, cờ đen viền
 *   đỏ son cắm đuôi thuyền. Giữa thuyền để trống cho lính đứng.
 */
export function makeEnemyBoat(style: 'trieu' | 'han' = 'trieu'): THREE.Group {
  if (style === 'han') return hanBoat();
  const m = new ToonModel(inkThin);
  const p = m.plain;
  p.box(0.5, 0.22, 1.6, C.trieuCloth, 0, 0.11, 0);
  // Sàn gỗ sẫm, viền mạn đỏ chạy dọc hai bên.
  p.box(0.4, 0.02, 1.5, C.woodDark, 0, 0.225, 0);
  for (const sx of [-1, 1]) p.box(0.05, 0.06, 1.62, C.trieuRed, sx * 0.25, 0.24, 0);
  // Mũi cong vểnh như móc câu, đuôi vát lên.
  p.box(0.36, 0.12, 0.5, C.trieuCloth, 0, 0.28, 0.95, [-0.6, 0, 0]);
  p.cone(0.08, 0.34, C.trieuCloth, 0, 0.6, 1.16, [-0.2, 0, 0], 5);
  p.box(0.36, 0.12, 0.4, C.trieuCloth, 0, 0.24, -0.92, [0.5, 0, 0]);
  // Cột buồm và buồm đỏ hình chữ nhật có nẹp tre.
  p.cyl(0.03, 0.035, 1.5, C.woodDark, 0, 0.95, 0.15, undefined, 6);
  m.band.box(0.86, 0.8, 0.03, C.trieuRed, 0, 1.15, 0.12);
  for (const y of [0.85, 1.15, 1.45]) p.box(0.9, 0.025, 0.04, C.woodDark, 0, y, 0.12);
  // Mái chèo hai bên mạn.
  for (const s of [-1, 1]) for (const z of [-0.4, 0.3]) p.box(0.04, 0.04, 0.6, C.woodDark, s * 0.4, 0.12, z, [0, s * 0.9, s * 0.4]);
  return m.group();
}

/** Thuyền chở lính Hán (xem `makeEnemyBoat`). */
function hanBoat(): THREE.Group {
  const m = new ToonModel(inkThin);
  const p = m.plain;
  p.box(0.5, 0.22, 1.6, C.hanWood, 0, 0.11, 0);
  p.box(0.4, 0.02, 1.5, C.hanWoodLight, 0, 0.225, 0);
  // Mạn đỏ son, dải đen dưới mạn.
  for (const sx of [-1, 1]) {
    p.box(0.05, 0.07, 1.62, C.hanRed, sx * 0.25, 0.235, 0);
    p.box(0.035, 0.03, 1.58, C.hanBlack, sx * 0.255, 0.1, 0);
  }
  // Mũi vuông vểnh lên, ván mũi đỏ son; đuôi vát lên.
  p.box(0.46, 0.13, 0.36, C.hanWood, 0, 0.27, 0.86, [-0.45, 0, 0]);
  p.box(0.42, 0.11, 0.03, C.hanRed, 0, 0.36, 1.03, [-0.45, 0, 0]);
  p.box(0.44, 0.13, 0.34, C.hanWood, 0, 0.26, -0.86, [0.42, 0, 0]);
  // Mui cói khum che phía đuôi, hai vành gỗ.
  const mui = (r: number, len: number) => new THREE.CylinderGeometry(r, r, len, 8, 1, false, -Math.PI / 2, Math.PI);
  p.add(mui(0.21, 0.42), C.thatchDark, 0, 0.23, -0.5, [-Math.PI / 2, 0, 0]);
  for (const z of [-0.33, -0.67]) p.add(mui(0.225, 0.035), C.hanWood, 0, 0.23, z, [-Math.PI / 2, 0, 0]);
  // Cờ đen viền đỏ son cắm sau mui.
  p.cyl(0.022, 0.026, 1.1, C.hanBlack, 0, 0.75, -0.8, undefined, 6);
  p.cone(0.035, 0.1, C.gold, 0, 1.35, -0.8, undefined, 5);
  p.box(0.02, 0.36, 0.44, C.hanBlack, 0, 1.08, -1.04);
  p.box(0.026, 0.04, 0.44, C.hanRed, 0, 1.25, -1.04);
  p.box(0.026, 0.04, 0.44, C.hanRed, 0, 0.91, -1.04);
  p.box(0.026, 0.36, 0.04, C.hanRed, 0, 1.08, -1.25);
  // Mái chèo hai bên mạn.
  for (const s of [-1, 1]) for (const z of [-0.1, 0.45]) p.box(0.04, 0.04, 0.6, C.hanWoodLight, s * 0.4, 0.12, z, [0, s * 0.9, s * 0.4]);
  return m.group();
}

/** Khối hộp vát, tâm ở giữa chiều cao: đáy `w0` × `d0`, đỉnh `w1` × `d1` (x × z), cao `h`. */
function frustumGeo(w0: number, d0: number, w1: number, d1: number, h: number): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(1, h, 1);
  const pos = g.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const top = pos.getY(i) > 0;
    pos.setX(i, pos.getX(i) * (top ? w1 : w0));
    pos.setZ(i, pos.getZ(i) * (top ? d1 : d0));
  }
  g.computeVertexNormals();
  return g;
}

/** Một tầng lầu của lâu thuyền: sàn ở `y`, vách cao `h`, nửa rộng `hw` (theo x), từ `z0` tới `z1`. */
interface LauTang {
  y: number;
  h: number;
  hw: number;
  z0: number;
  z1: number;
}
/** Ba tầng lầu, nhỏ dần lên trên. Mái chái ngói đen của tầng dưới là sân thượng của tầng trên. */
const LAU_TANG: LauTang[] = [
  { y: 0.42, h: 0.58, hw: 0.4, z0: -1.35, z1: 1.15 },
  { y: 1.0, h: 0.56, hw: 0.27, z0: -1.0, z1: 0.6 },
  { y: 1.56, h: 0.48, hw: 0.14, z0: -0.62, z1: 0.18 },
];
/** Mái chái chìa ra ngoài vách chừng này. */
const LAU_EAVE = 0.12;
/** Nửa bề ngang thân ở mặt sàn chính, đáy thuyền dưới mặt nước, độ loe của mạn (x tăng chừng này mỗi đơn vị cao). */
const LAU_BEAM = 0.6;
const LAU_KEEL = -0.14;
const LAU_FLARE = 0.125 / 0.56;
/** Mái chèo: sáu mái mỗi mạn, trục chèo ở lỗ chèo trên mạn, vẽ chúc xuống nước góc này. */
const LAU_OARS = [-1.25, -0.75, -0.25, 0.25, 0.75, 1.25];
const LAU_OAR_Y = 0.26;
const LAU_OAR_DIP = 0.5;
/** Lính nỏ: tầng, chỗ dọc thân, mạn nhìn ra (±1 theo x), cách tâm thân theo x. */
const LAU_CREW: { tang: number; z: number; sx: number; x: number }[] = [
  ...[-1, 1].flatMap((sx) => [-0.9, 0.05, 0.9].map((z) => ({ tang: 0, z, sx, x: 0.49 }))),
  ...[-1, 1].flatMap((sx) => [-0.6, 0.2].map((z) => ({ tang: 1, z, sx, x: 0.335 }))),
  ...[-1, 1].map((sx) => ({ tang: 2, z: 0.4, sx, x: 0.12 })),
];
/** Cột cờ trên nóc lầu: chân cột, đỉnh, chỗ dọc thân; lá cờ hai khúc, mỗi khúc dài `LAU_FLAG_W`. */
const LAU_POLE = { y0: 2.3, y1: 3.5, z: -0.22 };
const LAU_FLAG_W = 0.38;
const LAU_FLAG_H = 0.46;
/** Chìm hẳn thì thân đã hạ chừng này dưới mặt nước. */
const LAU_SINK_DEPTH = 4;
/** Gợi ý cho phần vẽ trận: lâu thuyền chìm hẳn trong chừng này giây (`fall` từ 0 tới 1). */
export const LAU_THUYEN_SINK = 3;

const LAU_BONES = (() => {
  const defs: Record<string, BoneDef<string>> = {
    base: { parent: null, at: [0, 0, 0] },
    hull: { parent: 'base', at: [0, 0, 0] },
  };
  for (const sx of [-1, 1]) {
    LAU_OARS.forEach((z, i) => (defs[`oar${sx}_${i}`] = { parent: 'hull', at: [sx * (LAU_BEAM - 0.02), LAU_OAR_Y, z] }));
  }
  LAU_CREW.forEach((c, i) => (defs[`no${i}`] = { parent: 'hull', at: [c.sx * (c.x + 0.1), LAU_TANG[c.tang].y + 0.265, c.z] }));
  defs.co = { parent: 'hull', at: [0, LAU_POLE.y1 - 0.06, LAU_POLE.z] };
  defs.co2 = { parent: 'co', at: [0, LAU_POLE.y1 - 0.06, LAU_POLE.z - LAU_FLAG_W] };
  return defs;
})();

/** Lan can đỏ từ (x0, z0) tới (x1, z1) trên sàn cao `y`: cột con, tay vịn trên, thanh giữa. */
function lanCan(p: ShapeBuilder, x0: number, z0: number, x1: number, z1: number, y: number, h = 0.14): void {
  const len = Math.hypot(x1 - x0, z1 - z0);
  const n = Math.max(1, Math.round(len / 0.32));
  const yaw = Math.atan2(x1 - x0, z1 - z0);
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    p.box(0.026, h, 0.026, C.hanRed, x0 + (x1 - x0) * k, y + h / 2, z0 + (z1 - z0) * k);
  }
  p.box(0.034, 0.026, len + 0.03, C.hanRed, (x0 + x1) / 2, y + h, (z0 + z1) / 2, [0, yaw, 0]);
  p.box(0.018, 0.018, len, C.hanRedDark, (x0 + x1) / 2, y + h * 0.5, (z0 + z1) / 2, [0, yaw, 0]);
}

/** Một tầng lầu: vách gỗ, cột đỏ ở góc và giữa, ô cửa nỏ đen hai bên; mái chái ngói đen (trừ tầng trên cùng). */
function lauTang(p: ShapeBuilder, t: LauTang, top: boolean): void {
  const len = t.z1 - t.z0;
  const zc = (t.z0 + t.z1) / 2;
  const wall = top ? t.h : t.h - 0.04;
  p.box(t.hw * 2, wall, len, C.woodLight, 0, t.y + wall / 2, zc);
  const cols = Math.max(1, Math.round(len / 0.45));
  for (let i = 0; i <= cols; i++) {
    const z = t.z0 + (len * i) / cols;
    for (const sx of [-1, 1]) p.cyl(0.032, 0.032, wall, C.hanRed, sx * t.hw, t.y + wall / 2, z, undefined, 6);
    if (i === cols) continue;
    // Ô cửa nỏ giữa hai cột.
    for (const sx of [-1, 1]) p.box(0.016, 0.12, 0.14, C.hanBlack, sx * (t.hw + 0.006), t.y + wall * 0.58, z + len / cols / 2);
  }
  if (top) return;
  // Mái chái: dốc từ chân tầng trên ra ngoài vách, ván diềm đỏ sẫm, bốn góc vểnh lên.
  const e = LAU_EAVE;
  p.add(frustumGeo((t.hw + e) * 2, len + e * 2, t.hw * 2, len, 0.1), C.hanTile, 0, t.y + t.h - 0.03, zc);
  p.add(frustumGeo((t.hw + e) * 2 + 0.02, len + e * 2 + 0.02, (t.hw + e) * 2 + 0.02, len + e * 2 + 0.02, 0.025), C.hanRedDark, 0, t.y + t.h - 0.085, zc);
  for (const sx of [-1, 1]) {
    for (const [z, sz] of [
      [t.z0 - e, -1],
      [t.z1 + e, 1],
    ] as const) {
      p.cone(0.028, 0.13, C.hanTile, sx * (t.hw + e - 0.01), t.y + t.h - 0.03, z - sz * 0.01, [sz * 0.75, 0, -sx * 0.75], 4);
    }
  }
}

/** Lính nỏ Hán gọn (cao chừng 0,44) đứng trên sàn cao `y` ở (x, z), nhìn ra mạn `sx`; nỏ vẽ trên xương `bone`. */
function lauCrew(r: RigBuilder<string>, bone: string, x: number, y: number, z: number, sx: number): void {
  const p = r.on('hull').plain;
  // Áo dài đỏ son tới chân, giáp da che ngực.
  p.cyl(0.046, 0.066, 0.2, C.hanRed, x, y + 0.1, z, undefined, 6);
  p.cyl(0.054, 0.048, 0.1, LEATHER, x, y + 0.245, z, undefined, 6);
  // Đầu to, khăn đen viền đỏ, hai mắt nhìn ra mạn.
  p.sphere(0.07, C.skin, x, y + 0.36, z, [1, 0.95, 0.95], 7);
  p.sphere(0.073, C.hanBlack, x - sx * 0.01, y + 0.385, z, [1, 0.62, 1], 7);
  p.cyl(0.074, 0.074, 0.013, C.hanRed, x - sx * 0.01, y + 0.37, z, undefined, 6);
  for (const s of [-1, 1]) p.box(0.012, 0.02, 0.013, C.ink, x + sx * 0.066, y + 0.355, z + s * 0.025);
  // Hai tay đưa ra trước đỡ nỏ.
  for (const s of [-1, 1]) p.cyl(0.018, 0.018, 0.1, C.hanRed, x + sx * 0.05, y + 0.265, z + s * 0.042, [0, 0, Math.PI / 2], 5);
  // Nỏ: báng gỗ dọc hướng bắn, cánh nỏ ngang, dây, lẫy đồng, mũi tên lắp sẵn.
  r.local(bone, [x + sx * 0.1, y + 0.265, z], [0, (sx * Math.PI) / 2, 0], (s) => {
    const q = s.plain;
    q.box(0.026, 0.026, 0.2, C.wood, 0, 0, 0.02);
    for (const k of [-1, 1]) q.box(0.12, 0.02, 0.02, C.woodDark, k * 0.058, 0.004, 0.105, [0, k * 0.28, 0]);
    q.box(0.19, 0.006, 0.006, C.cream, 0, 0.006, 0.075);
    q.box(0.02, 0.034, 0.032, C.bronze, 0, -0.022, -0.02);
    q.box(0.008, 0.008, 0.13, C.arrow, 0, 0.018, 0.07);
  });
}

/** Vẽ lâu thuyền lên các xương (xem `makeLauThuyen`). */
function drawLauThuyen(r: RigBuilder<string>): void {
  const p = r.on('hull').plain;
  const deck = LAU_TANG[0].y;
  const hullH = deck - LAU_KEEL;
  const bottom = LAU_BEAM - LAU_FLARE * hullH;
  const tilt = Math.atan(LAU_FLARE);
  // Thân gỗ nâu sẫm loe lên, sàn gỗ sáng hơn.
  p.add(frustumGeo(bottom * 2, 3.0, LAU_BEAM * 2, 3.45, hullH), C.hanWood, 0, LAU_KEEL + hullH / 2, -0.1);
  p.box(LAU_BEAM * 2 - 0.08, 0.02, 3.3, C.hanWoodLight, 0, deck + 0.005, -0.1);
  // Mạn: dải đỏ son dưới mép sàn, dải đen sát nước, lỗ chèo đen, mắt thuyền hai bên mũi.
  const sideX = (y: number) => bottom + LAU_FLARE * (y - LAU_KEEL);
  for (const sx of [-1, 1]) {
    p.box(0.03, 0.07, 3.4, C.hanRed, sx * (sideX(0.36) + 0.012), 0.36, -0.1, [0, 0, -sx * tilt]);
    p.box(0.03, 0.04, 3.1, C.hanBlack, sx * (sideX(0.06) + 0.012), 0.06, -0.1, [0, 0, -sx * tilt]);
    for (const z of LAU_OARS) p.box(0.03, 0.07, 0.07, C.hanBlack, sx * (sideX(LAU_OAR_Y) + 0.008), LAU_OAR_Y, z, [0, 0, -sx * tilt]);
    p.cyl(0.075, 0.075, 0.02, C.cream, sx * (sideX(0.24) + 0.02), 0.24, 1.42, [0, 0, Math.PI / 2], 10);
    p.cyl(0.04, 0.04, 0.022, C.ink, sx * (sideX(0.24) + 0.026), 0.24, 1.44, [0, 0, Math.PI / 2], 8);
  }
  // Mũi, đuôi: sàn cao hơn sàn chính, mặt vát ra ngoài, ván ngang đỏ son, lan can đỏ; đuôi có bánh lái lớn.
  for (const [zc, sz, len] of [
    [1.78, 1, 0.5],
    [-1.86, -1, 0.46],
  ] as const) {
    const h = 0.62;
    const y = deck + 0.2 - h / 2;
    p.add(frustumGeo(LAU_BEAM * 2 - 0.3, len - 0.2, LAU_BEAM * 2 - 0.04, len + 0.24, h), C.hanWood, 0, y, zc);
    p.box(LAU_BEAM * 2 - 0.12, 0.02, len + 0.16, C.hanWoodLight, 0, deck + 0.205, zc);
    p.box(LAU_BEAM * 2 - 0.2, 0.06, 0.03, C.hanRed, 0, deck + 0.12, zc + sz * (len / 2 + 0.1), [-sz * 0.6, 0, 0]);
    p.box(LAU_BEAM * 2 - 0.26, 0.035, 0.03, C.hanBlack, 0, deck - 0.02, zc + sz * (len / 2 + 0.03), [-sz * 0.6, 0, 0]);
    const z1 = zc + sz * (len / 2 + 0.04);
    lanCan(p, -(LAU_BEAM - 0.08), z1, LAU_BEAM - 0.08, z1, deck + 0.2, 0.12);
  }
  p.box(0.05, 0.6, 0.32, C.hanWood, 0, 0.05, -2.2);
  p.cyl(0.03, 0.03, 0.62, C.hanWood, 0, 0.72, -2.12, [0.55, 0, 0], 6);
  // Lan can đỏ quanh sàn chính và quanh sân thượng mỗi tầng.
  for (const sx of [-1, 1]) lanCan(p, sx * (LAU_BEAM - 0.03), -1.5, sx * (LAU_BEAM - 0.03), 1.38, deck);
  for (let i = 1; i < LAU_TANG.length; i++) {
    const t = LAU_TANG[i - 1];
    const x = t.hw - 0.01;
    for (const sx of [-1, 1]) lanCan(p, sx * x, t.z0 + 0.03, sx * x, t.z1 - 0.03, LAU_TANG[i].y, 0.12);
    lanCan(p, -x, t.z1 - 0.03, x, t.z1 - 0.03, LAU_TANG[i].y, 0.12);
    lanCan(p, -x, t.z0 + 0.03, x, t.z0 + 0.03, LAU_TANG[i].y, 0.12);
  }
  // Ba tầng lầu; tầng trên cùng là vọng lâu mái ngói đen bốn mái, nóc có hai đầu vểnh.
  LAU_TANG.forEach((t, i) => lauTang(p, t, i === LAU_TANG.length - 1));
  const top = LAU_TANG[LAU_TANG.length - 1];
  const roofY = top.y + top.h;
  const len = top.z1 - top.z0;
  const zc = (top.z0 + top.z1) / 2;
  const e = 0.14;
  p.add(frustumGeo((top.hw + e) * 2, len + e * 2, 0.06, len * 0.6, 0.3), C.hanTile, 0, roofY + 0.15, zc);
  p.add(frustumGeo((top.hw + e) * 2 + 0.02, len + e * 2 + 0.02, (top.hw + e) * 2 + 0.02, len + e * 2 + 0.02, 0.025), C.hanRedDark, 0, roofY + 0.012, zc);
  p.box(0.07, 0.05, len * 0.7, C.hanBlack, 0, roofY + 0.32, zc);
  for (const sz of [-1, 1]) p.cone(0.035, 0.16, C.hanBlack, 0, roofY + 0.38, zc + sz * len * 0.35, [sz * 0.55, 0, 0], 5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      p.cone(0.03, 0.16, C.hanTile, sx * (top.hw + e - 0.01), roofY + 0.03, zc + sz * (len / 2 + e - 0.01), [sz * 0.8, 0, -sx * 0.8], 4);
    }
  }
  // Cột cờ trên nóc: cán đen, chóp vàng, tua đỏ; lá cờ đen lớn viền đỏ son hai khúc bay về đuôi, giữa thêu vòng đỏ.
  p.cyl(0.026, 0.032, LAU_POLE.y1 - LAU_POLE.y0 + 0.05, C.hanBlack, 0, (LAU_POLE.y0 + LAU_POLE.y1) / 2, LAU_POLE.z, undefined, 6);
  p.cone(0.045, 0.14, C.gold, 0, LAU_POLE.y1 + 0.07, LAU_POLE.z, undefined, 5);
  p.cone(0.05, 0.1, C.hanRed, 0, LAU_POLE.y1 - 0.02, LAU_POLE.z, [Math.PI, 0, 0], 6);
  const fy = LAU_POLE.y1 - 0.06;
  for (const [bone, z0] of [
    ['co', LAU_POLE.z],
    ['co2', LAU_POLE.z - LAU_FLAG_W],
  ] as const) {
    const q = r.on(bone).plain;
    const zm = z0 - LAU_FLAG_W / 2;
    q.box(0.018, LAU_FLAG_H, LAU_FLAG_W + 0.01, C.hanBlack, 0, fy - LAU_FLAG_H / 2, zm);
    q.box(0.026, 0.045, LAU_FLAG_W + 0.01, C.hanRed, 0, fy - 0.022, zm);
    q.box(0.026, 0.045, LAU_FLAG_W + 0.01, C.hanRed, 0, fy - LAU_FLAG_H + 0.022, zm);
  }
  const end = r.on('co2').plain;
  const zEnd = LAU_POLE.z - LAU_FLAG_W * 2;
  end.box(0.026, LAU_FLAG_H, 0.045, C.hanRed, 0, fy - LAU_FLAG_H / 2, zEnd + 0.02);
  for (const y of [fy - 0.06, fy - LAU_FLAG_H / 2, fy - LAU_FLAG_H + 0.06]) end.cone(0.028, 0.1, C.hanRed, 0, y, zEnd - 0.04, [-Math.PI / 2, 0, 0], 5);
  for (const sx of [-1, 1]) r.on('co').plain.cyl(0.12, 0.12, 0.006, C.hanRed, sx * 0.011, fy - LAU_FLAG_H / 2, LAU_POLE.z - LAU_FLAG_W, [0, 0, Math.PI / 2], 12);
  // Mái chèo: cán gỗ, bản chèo dựng đứng; vẽ chúc xuống nước từ trục chèo.
  for (const sx of [-1, 1]) {
    const roll = Math.atan2(-sx * Math.cos(LAU_OAR_DIP), -Math.sin(LAU_OAR_DIP));
    LAU_OARS.forEach((z, i) => {
      r.local(`oar${sx}_${i}`, [sx * (LAU_BEAM - 0.02), LAU_OAR_Y, z], [0, 0, roll], (s) => {
        s.plain.cyl(0.017, 0.017, 1.0, C.wood, 0, 0.32, 0, undefined, 5);
        s.plain.box(0.075, 0.24, 0.02, C.woodLight, 0, 0.9, 0);
      });
    });
  }
  // Lính nỏ đứng ở từng tầng, nhìn ra hai mạn.
  LAU_CREW.forEach((c, i) => lauCrew(r, `no${i}`, c.sx * c.x, LAU_TANG[c.tang].y, c.z, c.sx));
}

const smoothK = THREE.MathUtils.smoothstep;

/**
 * Lâu thuyền Hán: thuyền chiến lớn ba tầng lầu, thân dài chừng 4,3 (đuôi z ≈ −2,2, mũi z ≈ 2,15; bánh lái chìa tới
 * −2,36), rộng 1,2 ở mặt sàn (mái chèo chìa ra chừng 1,35 mỗi bên khi chèo, 1,2 khi gác xuôi lúc đậu), cao chừng 3,65
 * tới chóp cột cờ.
 * - Trục: dài theo z, mũi ra trước (+z) như mọi lính và `makeEnemyBoat`; hai mạn nhìn ra ±x, mạn nào cũng có lính nỏ.
 *   Phần vẽ trận xoay `rotation.y = face` như lính: `face` = π/2 (bờ nam) cho mũi xuôi theo +x, mạn +x nhìn lên bờ
 *   (−z); `face` = 0 (bờ đông) cho mũi xuôi theo +z, mạn −x nhìn lên bờ (−x).
 * - Gốc ở mặt nước giữa thân: đáy thuyền chìm 0,14 dưới gốc.
 * - Hai hàng mái chèo (sáu mái mỗi mạn), lầu gỗ ba tầng mái ngói đen, lan can đỏ, cờ đen lớn trên nóc, mười hai lính nỏ
 *   Hán đứng ở ba tầng. Có xương (một lần vẽ cho mỗi chất liệu): thân, từng mái chèo, nỏ của từng lính, hai khúc cờ.
 * - `userData.pose(a: Act)`: `stand` đậu, nhấp nhô theo `time`, mái chèo gác lên; `walk` chèo (mái chèo khua theo
 *   `time`); `fight` lính nỏ nâng nỏ ngắm, `strike` 0..1 thì nỏ giật lên rồi hạ xuống lên dây; `dead` với `fall` 0..1
 *   thì nghiêng dần, chúi mũi rồi chìm hẳn dưới nước khi `fall` = 1 (`LAU_THUYEN_SINK` giây là vừa).
 * - `userData.fall = 'none'`: phần vẽ trận không lật mô hình khi chìm, tư thế tự lo.
 */
export function makeLauThuyen(): THREE.Group {
  const r = new RigBuilder<string>(LAU_BONES, 0.75);
  drawLauThuyen(r);
  const { group, bones } = skinRig(r.build());
  const oars = LAU_OARS.flatMap((_, i) => [-1, 1].map((sx) => ({ bone: bones[`oar${sx}_${i}`], sx, i })));
  const bows = LAU_CREW.map((c, i) => ({ bone: bones[`no${i}`], sx: c.sx }));
  const pose: Poser = (a) => {
    resetBones(bones);
    const t = a.time ?? 0;
    const hull = bones.hull;
    if (a.act === 'dead') {
      // Nghiêng dần sang mạn, chúi mũi, rồi chìm hẳn; mái chèo buông thõng, nỏ chúc xuống, cờ rủ.
      const f = Math.min(Math.max(a.fall ?? 1, 0), 1);
      hull.rotation.z = 0.45 * smoothK(f, 0, 0.5);
      hull.rotation.x = 0.2 * smoothK(f, 0.3, 1);
      hull.position.y = -LAU_SINK_DEPTH * f ** 2.2;
      if (f >= 1) hull.scale.setScalar(1e-3);
      for (const o of oars) o.bone.rotation.set(0, o.sx * 0.35 * Math.sin(o.i * 2.3 + o.sx) * f, -o.sx * 0.2 * f);
      for (const b of bows) b.bone.rotation.z = -b.sx * 0.6 * f;
      bones.co.rotation.y = 0.5 * f;
      return;
    }
    const rowing = a.act === 'walk';
    hull.position.y = 0.035 * Math.sin(t * 1.7);
    hull.rotation.z = 0.025 * Math.sin(t * 1.1);
    hull.rotation.x = 0.014 * Math.sin(t * 1.3 + 1);
    const stroke = t * 4.2;
    if (rowing) hull.rotation.x += 0.012 * Math.sin(stroke);
    for (const o of oars) {
      // Chèo: kéo bản chèo dưới nước về phía đuôi, nhấc lên đưa về phía mũi. Đậu: gác mái chèo lên khỏi nước, xuôi
      // về phía đuôi cho khỏi chìa lên bờ (thuyền đậu cách bờ 1,5).
      const sweep = rowing ? 0.38 * Math.sin(stroke) : 0.85 + 0.02 * Math.sin(t * 0.9 + o.i);
      const lift = rowing ? 0.15 * (1 - Math.cos(stroke)) : 0.35;
      o.bone.rotation.set(0, o.sx * sweep, o.sx * lift);
    }
    // Đứng, chèo: nỏ chúc xuống. Đánh: nâng ngang ngắm; ra đòn thì nỏ giật lên, lùi về, rồi hạ xuống lên dây.
    const k = a.act === 'fight' ? a.strike : undefined;
    const kick = k !== undefined && k < 0.3 ? Math.sin((Math.PI * k) / 0.3) : 0;
    const load = k !== undefined && k > 0.3 && k < 0.85 ? Math.sin((Math.PI * (k - 0.3)) / 0.55) : 0;
    for (const b of bows) {
      const pitch = a.act === 'fight' ? 0.55 * kick - 0.45 * load : -0.4;
      b.bone.rotation.z = b.sx * pitch;
      b.bone.position.x -= b.sx * 0.035 * kick;
    }
    bones.co.rotation.y = 0.22 * Math.sin(t * 3.1);
    bones.co2.rotation.y = 0.32 * Math.sin(t * 3.1 - 1.2);
  };
  pose({ act: 'stand' });
  group.userData.pose = pose;
  group.userData.fall = 'none';
  return group;
}

/** Mặt thành Cổ Loa cao chừng này trên mặt đất (chỗ đặt ụ nỏ). */
export const CITADEL_TOP = 1.39;

/**
 * Ụ súng trên mặt thành Khiên (thay ụ nỏ): bốn cột thép cao ở góc mặt thành chừa lối đi bên dưới, sàn thép, lan can bê
 * tông thấp có bao cát, mái thép phẳng, một pháo thủ quỳ bắn ra ngoài. Gốc ở mặt thành. `broken`: ụ hư (thành đã sửa mà
 * ụ chưa sửa): sàn sập nghiêng, cột gãy, không người.
 */
export function makeUNo(broken = false): THREE.Group {
  const m = new ToonModel(inkThin);
  const p = m.plain;
  const h = WALL_DECK;
  if (broken) {
    p.box(0.5, 0.05, 0.42, THEP_PD, -0.02, 0.12, 0.04, [0.35, 0.3, 0.2]);
    p.box(0.36, 0.1, 0.3, BT, 0.1, 0.06, -0.1, [0, 0.4, 0.1]);
    p.box(0.05, 0.05, 0.7, THEP_PD, 0.15, 0.1, -0.15, [0, 0.6, 0.15]);
    p.box(0.05, 0.5, 0.05, THEP_PD, -0.25, 0.25, 0.2);
    return m.group();
  }
  for (const x of [-0.29, 0.29]) for (const z of [-0.29, 0.29]) p.box(0.055, h + 0.62, 0.055, THEP_PD, x, (h + 0.62) / 2, z);
  for (const s of [-1, 1]) p.box(0.66, 0.05, 0.05, VANG_PD, 0, h - 0.06, s * 0.29);
  p.box(0.66, 0.06, 0.66, THEP_PD, 0, h, 0);
  // Lan can bê tông thấp ba mặt, bao cát mặt trước.
  p.box(0.62, 0.18, 0.06, BT, 0, h + 0.12, -0.29);
  for (const s of [-1, 1]) p.box(0.06, 0.18, 0.62, BT, s * 0.29, h + 0.12, 0);
  for (let i = 0; i < 3; i++) p.sphere(0.11, 0xd8c79a, -0.2 + i * 0.2, h + 0.08, 0.27, [0.95, 0.5, 0.65], 6);
  p.box(0.7, 0.05, 0.7, THEP_PD, 0, h + 0.64, 0);
  p.box(0.72, 0.03, 0.72, SON_DEN, 0, h + 0.68, 0);
  m.glow.sphere(0.03, 0xff4a3a, 0.3, h + 0.72, 0.3, [1, 1, 1], 6);
  const g = m.group();
  // Pháo thủ quỳ một gối nhắm ra ngoài thành (bản tĩnh của lính có xương).
  const man = bakeSoldier('no', 0, { act: 'fight', strike: 0.9 });
  man.scale.setScalar(0.5);
  man.position.set(0, h + 0.05, 0.05);
  g.add(man);
  return g;
}

