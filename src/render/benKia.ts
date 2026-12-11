// Hình vẽ vùng đất bên kia sông: cầu qua sông ba cấp (và cầu phao tre của bãi chiến), mây mù phủ khoảnh chưa dò, dấu điểm lạ (đồn giặc, bản làng,
// đặc sản đất, của chôn) trên khoảnh đã dò. World gọi ở `createView` (cầu, qua `lotModel`), `syncFog`, `syncPois`.

import * as THREE from 'three';
import { RIVER_END, RIVER_START } from '../game/map';
import type { Nghe, Poi } from '../game/benKia';
import { PERSON_SCALE } from './congTrinh/chung';
import { makeWorker, type Job } from './people';
import type { Poser } from './rig';
import { boatRoof, makeNhaSan, roofFor } from './buildings';
import { makeEnemyFlag, makeFighter, makeTent } from './models';
import { C } from './palette';
import { ShapeBuilder, seeded } from './shapes';
import { ToonModel } from './toon';
import { baoCat, coPhanDoi, denPha, hom, kheBan, loCot, phuy, sanBeTong } from './congTrinh/phaoDai';
import { giaGiao, inFrame, raoCocNhon } from './congTrinh/trai';

/** Mặt nước sông so với mặt bãi bậc 0 (gốc mô hình cầu). */
const RIVER_Y = -0.28;
/** Cầu vắt qua cả lòng sông. */
const SPAN = RIVER_END - RIVER_START;
const HALF_SPAN = SPAN / 2;
/** Đầu cầu gác lên mặt bờ chừng này (ô) mỗi bên, để đầu cầu nằm trên đất chứ không lửng ở mép sông. */
const SEAT = 0.3;
/** Tâm bè tre cầu phao, mặt bè (chỗ người đi). */
const RAFT_Y = RIVER_Y + 0.08;
const RAFT_TOP = RAFT_Y + 0.05;
/** Ván cầu gỗ, ván dốc cầu phao dày chừng này. */
const PLANK = 0.07;
const RAMP = 0.05;

/**
 * Mặt bờ ở hai đầu cầu, đơn vị thế giới so với mặt bãi bậc 0 (gốc mô hình): đầu bên này, đầu bên kia. Bờ đắp đất cao
 * thì đầu cầu leo lên tới mặt bờ.
 */
export interface BridgeBanks {
  near: number;
  far: number;
}
const FLAT_BANKS: BridgeBanks = { near: 0, far: 0 };

/** Cầu vồng lên giữa sông chừng này theo cấp. */
const riseOf = (level: number) => (level >= 3 ? 0.5 : level === 2 ? 0.34 : 0.22);

/** Đáy ván mặt cầu ở `z` dọc cầu: nối mặt hai bờ, vồng lên giữa sông; hai đầu nằm đúng mặt bờ. */
function archY(level: number, z: number, banks: BridgeBanks): number {
  const t = THREE.MathUtils.clamp((z + HALF_SPAN) / SPAN, 0, 1);
  const vault = Math.abs(z) < HALF_SPAN ? riseOf(level) * (1 - (z / HALF_SPAN) ** 2) : 0;
  return banks.near + (banks.far - banks.near) * t + vault;
}

/**
 * Ván dốc cầu phao ở đầu `s` (−1 bên này, 1 bên kia): từ mép bờ cao `bank` (`edgeZ`) xuống mặt bè (`raftZ`); bờ càng
 * cao thì ván càng dài cho đỡ dốc.
 */
function rampOf(s: -1 | 1, bank: number): { edgeZ: number; raftZ: number; run: number; drop: number } {
  const drop = bank - RAFT_TOP;
  const run = THREE.MathUtils.clamp(0.25 + drop * 0.8, 0.45, 1.6);
  return { edgeZ: s * HALF_SPAN, raftZ: s * (HALF_SPAN - run), run, drop };
}

/**
 * Mặt cầu (chỗ người đi) ở `z` dọc cầu, tính từ giữa cầu, gốc như mô hình (`makeBridge`). Ngoài `HALF_SPAN + SEAT` là
 * đất bờ, cho mặt bờ.
 */
export function bridgeDeckY(level: number, z: number, banks: BridgeBanks = FLAT_BANKS): number {
  const bank = z < 0 ? banks.near : banks.far;
  const a = Math.abs(z);
  if (a >= HALF_SPAN + SEAT) return bank;
  if (a >= HALF_SPAN) return bank + PLANK;
  return archY(level, z, banks) + PLANK;
}

/**
 * Cầu phao tre (chỉ ở bãi chiến đánh đồn bên kia sông, `battlefield.ts`): bảy bè tre kết dây mây nổi trên mặt nước,
 * nhấp nhô theo sóng, ván dốc từ mặt hai bờ xuống bè, cọc buộc dây. Vẽ dọc trục z, gốc ở mặt bãi bậc 0.
 */
export function makeCauPhao(banks: BridgeBanks = FLAT_BANKS): THREE.Group {
  const out = new THREE.Group();
  const len = SPAN;
  const half = HALF_SPAN;
  const bankOf = (s: number) => (s < 0 ? banks.near : banks.far);
  const raft = new ToonModel();
  const p = raft.plain;
  // Mỗi ô sông một bè tre, cây tre nằm ngang, hai đòn tre dọc ghìm bè.
  for (let k = 0; k < len; k++) {
    const z0 = -half + 0.5 + k;
    for (let i = 0; i < 9; i++) p.cyl(0.05, 0.05, 1.5, i % 2 ? C.bamboo : 0x8fae55, 0, 0, z0 - 0.4 + i * 0.1, [0, 0, Math.PI / 2], 6);
    for (const x of [-0.5, 0.5]) p.cyl(0.04, 0.04, 0.92, C.thatchDark, x, 0.05, z0, [Math.PI / 2, 0, 0], 5);
  }
  // Dây mây làm tay vịn, buộc vào cọc trên bè.
  for (const x of [-0.72, 0.72]) {
    for (let k = 0; k <= len; k++) p.cyl(0.03, 0.035, 0.45, C.woodDark, x, 0.2, -half + 0.1 + (k * (len - 0.2)) / len, undefined, 5);
    p.cyl(0.015, 0.015, len - 0.1, C.thatchDark, x, 0.38, 0, [Math.PI / 2, 0, 0], 4);
  }
  const g = raft.group();
  g.position.y = RAFT_Y;
  // Các phần có `dock` nhấp nhô theo sóng.
  g.userData.dock = g.position.y;
  out.add(g);
  // Ván dốc từ mép bờ xuống mặt bè, ván nằm trên mặt bờ nối vào đất, cọc buộc trên bờ.
  const banksM = new ToonModel();
  for (const s of [-1, 1] as const) {
    const bank = bankOf(s);
    const r = rampOf(s, bank);
    const tilt = Math.atan2(r.drop, r.run);
    // Xoay quanh trục x một góc dương thì đầu +z chúc xuống: đầu bên kia (s = 1) phải ngóc lên phía bờ.
    banksM.plain.box(1.2, RAMP, Math.hypot(r.run, r.drop) + 0.04, C.woodLight, 0, (bank + RAFT_TOP + RAMP) / 2, (r.edgeZ + r.raftZ) / 2, [-s * tilt, 0, 0]);
    banksM.plain.box(1.2, RAMP, SEAT, C.woodLight, 0, bank + RAMP / 2, s * (half + SEAT / 2));
    for (const x of [-0.75, 0.75]) banksM.plain.cyl(0.05, 0.06, 0.5, C.woodDark, x, bank + 0.15, s * (half + 0.15), undefined, 6);
  }
  out.add(banksM.group());
  return out;
}

/** Đáy lòng sông dưới cầu (chân trụ, chân cọc cắm xuống tới đây). */
const BED_Y = RIVER_Y - 0.5;

/**
 * Cầu qua sông, vẽ dọc theo trục z (dài 7 ô vắt qua sông, rộng 2 ô), đầu bên này ở −z, gốc ở mặt bãi bậc 0. Ba cấp
 * đều là cầu gỗ vồng trên hai dầm gỗ to (diorama bước 6, `docs/thiet-ke.md` mục Kế hoạch: địa hình diorama):
 * - cấp 1: mặt ván hẹp, ba vì cọc gỗ đóng xuống lòng sông có xà mũ, lan can tre một thanh;
 * - cấp 2: rộng hơn, dầm to hơn, hai trụ đá xếp tầng có mũ đá, lan can gỗ hai thanh;
 * - cấp 3: rộng nhất, vồng cao, trụ đá có mũi rẽ nước hai phía, lan can sơn đỏ núm đồng, mái che ngói ở hai đầu cầu.
 * Đầu cầu gác lên mặt bờ (`banks`, bờ đắp cao thì leo lên tới mặt bờ), không lửng ở mép sông.
 */
export function makeBridge(level: number, banks: BridgeBanks = FLAT_BANKS): THREE.Group {
  const out = new THREE.Group();
  const len = SPAN;
  const half = HALF_SPAN;
  const bankOf = (s: number) => (s < 0 ? banks.near : banks.far);
  const big = level >= 3;
  const stone = level >= 2;
  const m = new ToonModel();
  const p = m.plain;
  const width = big ? 1.6 : stone ? 1.45 : 1.25;
  /** Tâm ván mặt cầu ở `z`. */
  const deckY = (z: number) => archY(level, z, banks) + PLANK / 2;
  /** Độ dốc mặt cầu ở `z` (tăng bao nhiêu mỗi ô đi về phía +z). */
  const slopeAt = (z: number) => (deckY(z + 0.01) - deckY(z - 0.01)) / 0.02;
  // Mặt ván ghép từng tấm, xen hai màu gỗ. Xoay quanh trục x một góc dương thì đầu +z chúc xuống, nên góc là −độ dốc.
  const planks = len * 4;
  for (let i = 0; i < planks; i++) {
    const z = -half + (i + 0.5) * (len / planks);
    p.box(width, PLANK, len / planks + 0.01, i % 2 ? C.wood : C.woodLight, 0, deckY(z), z, [-Math.atan(slopeAt(z)), 0, 0]);
  }
  // Đầu cầu gác lên mặt bờ: ván nằm phẳng trên bờ, xà chặn đầu cầu nằm trên đất.
  for (const s of [-1, 1] as const) {
    const bank = bankOf(s);
    p.box(width, PLANK, SEAT + 0.02, C.wood, 0, bank + PLANK / 2, s * (half + SEAT / 2));
    p.box(width + 0.16, 0.1, 0.14, C.woodDark, 0, bank + 0.05, s * (half + SEAT + 0.07));
  }
  // Hai dầm gỗ to dọc dưới mặt ván, theo vồng cầu, từng đoạn.
  const beam = big ? 0.2 : stone ? 0.17 : 0.13;
  const beamX = width / 2 - 0.2;
  /** Đáy dầm ở `z`. */
  const beamBot = (z: number) => deckY(z) - PLANK / 2 - beam * 1.2;
  const segs = len * 2;
  for (let i = 0; i < segs; i++) {
    const z0 = -half + (i * len) / segs;
    const z1 = -half + ((i + 1) * len) / segs;
    const zm = (z0 + z1) / 2;
    for (const x of [-beamX, beamX]) p.box(beam, beam * 1.2, z1 - z0 + 0.03, C.woodDark, x, deckY(zm) - PLANK / 2 - beam * 0.6, zm, [-Math.atan(slopeAt(zm)), 0, 0]);
  }
  // Trụ đỡ dầm: cấp 1 vì cọc gỗ, cấp 2, 3 trụ đá xếp tầng.
  const piers = stone ? [-len / 6, len / 6] : [-len / 4, 0, len / 4];
  for (const z of piers) {
    const top = beamBot(z);
    if (!stone) {
      for (const x of [-beamX, beamX]) p.cyl(0.07, 0.08, top - BED_Y, C.woodDark, x, (top + BED_Y) / 2, z, undefined, 6);
      p.box(width - 0.1, 0.1, 0.16, C.woodDark, 0, top - 0.05, z);
      continue;
    }
    // Ba tầng đá, tầng dưới to nhất, xen hai sắc đá; mũ đá trên cùng đỡ dầm.
    const w = width + (big ? 0.35 : 0.2);
    const d = big ? 0.75 : 0.6;
    const layers = 3;
    const h = (top - 0.08 - BED_Y) / layers;
    for (let k = 0; k < layers; k++) {
      const shrink = 1 - k * 0.06;
      p.box(w * shrink, h + 0.01, d * shrink, k % 2 ? C.rockDark : C.rock, 0, BED_Y + h * (k + 0.5), z);
    }
    p.box(w + 0.06, 0.08, d + 0.06, C.rockDark, 0, top - 0.04, z);
    if (big) {
      // Mũi rẽ nước hai phía dòng chảy (dòng chảy ngang cầu, theo trục x).
      for (const sx of [-1, 1]) p.box(d * 0.72, top - 0.1 - BED_Y, d * 0.72, C.rock, sx * (w / 2), (top - 0.1 + BED_Y) / 2, z, [0, Math.PI / 4, 0]);
    }
  }
  // Lan can hai bên: cấp 1 tre một thanh, cấp 2 gỗ hai thanh, cấp 3 sơn đỏ hai thanh, núm đồng.
  const rail = big ? C.red : stone ? C.woodDark : C.bamboo;
  const posts = len * 2;
  const bars = stone ? [0.2, 0.37] : [0.33];
  for (const s of [-1, 1]) {
    const x = s * (width / 2 - 0.04);
    for (let i = 0; i <= posts; i++) {
      const z = -half + 0.1 + (i * (len - 0.2)) / posts;
      p.cyl(0.03, 0.03, 0.34, rail, x, deckY(z) + 0.2, z, undefined, 5);
      if (big) m.band.sphere(0.04, C.gold, x, deckY(z) + 0.4, z, [1, 1, 1], 6);
    }
    for (let i = 0; i < posts; i++) {
      const z0 = -half + 0.1 + (i * (len - 0.2)) / posts;
      const z1 = -half + 0.1 + ((i + 1) * (len - 0.2)) / posts;
      const zm = (z0 + z1) / 2;
      const slope = Math.atan((deckY(z0) - deckY(z1)) / (z1 - z0));
      for (const y of bars) (big ? m.band : p).box(0.05, 0.045, z1 - z0 + 0.02, rail, x, deckY(zm) + y, zm, [slope, 0, 0]);
    }
  }
  if (big) {
    // Mái che ở hai đầu cầu: bốn cột đỏ, mái ngói như công trình cấp 7, mặt cầu chạy qua dưới mái; biển đồng phía ngoài.
    for (const s of [-1, 1] as const) {
      const z0 = s * (half - 0.45);
      const y0 = deckY(z0);
      for (const dx of [-1, 1]) for (const dz of [-0.3, 0.3]) p.cyl(0.05, 0.06, 0.95, C.red, dx * (width / 2 - 0.02), y0 + 0.47, z0 + dz, undefined, 6);
      p.box(width + 0.12, 0.1, 0.75, C.woodDark, 0, y0 + 0.97, z0);
      boatRoof(m, roofFor(7), { length: width + 0.6, width: 1.0, lift: 0.22, drop: 0.3, thickness: 0.06 }, 0, y0 + 1.25, z0);
      m.band.box(0.5, 0.18, 0.04, C.gold, 0, y0 + 0.82, z0 + s * 0.38);
    }
  }
  out.add(m.group());
  return out;
}

/** Cầu sông Đà nằm dọc (đầu bên này phía bắc); cầu sông Thao xoay một góc vuông, đầu bên này thành phía tây. */
export function bridgeModel(type: 'cauSongDa' | 'cauSongThao', level: number, banks?: BridgeBanks): THREE.Group {
  const g = makeBridge(level, banks);
  if (type === 'cauSongThao') g.rotation.y = Math.PI / 2;
  return g;
}

/**
 * Mây cuộn màu kem phủ một khoảnh 5×5 chưa dò (góc khoảnh ở `x0`, `z0` theo tọa độ cảnh), ngọn cây nhô lên khỏi mây.
 * Mỗi khoảnh một dáng theo số khoảnh.
 */
export function cloudPuffs(b: ShapeBuilder, id: number, x0: number, z0: number, y: number): void {
  const rand = seeded(id * 7919 + 13);
  for (let k = 0; k < 7; k++) {
    const x = x0 + 0.6 + rand() * 3.8;
    const z = z0 + 0.6 + rand() * 3.8;
    const r = 0.8 + rand() * 0.45;
    b.sphere(r, k % 3 ? C.cream : 0xe8d9b0, x, y + 1.15 + rand() * 0.35, z, [1.35, 0.5, 1.35], 9);
  }
}

/** Dân làng làm việc theo nghề của làng đã về theo. */
const VILLAGER: Record<Nghe, Job> = { lua: 'nong', oc: 'nguDan', da: 'thoDa', ren: 'thoRen' };

/**
 * Đồn quân Hán (bậc 5, chương 5) dựng lại trên nền trại quân Triệu đã dẹp: vòng tường đất nện thấp hở cổng phía
 * trước, lầu canh mái ngói đen, hai lều, cờ đỏ son, lính kích gác cổng. Gọn trong 3×3 ô giữa khoảnh (`nenHan`).
 */
function donHan(g: THREE.Group, m: ToonModel, rand: () => number): THREE.Group {
  const p = m.plain;
  p.cyl(1.35, 1.35, 0.03, C.earthDark, 0, 0.02, 0, undefined, 14);
  // Tường đất nện: mười đoạn quanh vòng, bỏ đoạn đầu làm cổng (đúng phía +z).
  const doan = 11;
  for (let k = 1; k < doan; k++) {
    const a = (k / doan) * Math.PI * 2 + Math.PI / 2;
    const r = 1.35;
    p.box(0.78, 0.42, 0.2, k % 2 ? C.earth : C.earthDark, Math.cos(a) * r, 0.21, Math.sin(a) * r, [0, -a + Math.PI / 2, 0]);
  }
  // Lầu canh: cột gỗ, sàn, mái ngói đen.
  for (const [x, z] of [
    [-0.75, -0.55],
    [-0.35, -0.55],
    [-0.75, -0.95],
    [-0.35, -0.95],
  ]) p.cyl(0.04, 0.04, 0.9, C.hanWood, x, 0.45, z, undefined, 5);
  p.box(0.6, 0.06, 0.6, C.hanWoodLight, -0.55, 0.9, -0.75);
  p.cone(0.5, 0.35, C.hanTile, -0.55, 1.12, -0.75, undefined, 4);
  // Lửa trại giữa sân.
  for (let k = 0; k < 3; k++) p.box(0.36, 0.05, 0.07, C.woodDark, 0.25, 0.05, 0.05, [0, k + rand(), 0]);
  m.glow.cone(0.12, 0.28, C.fire, 0.25, 0.18, 0.05, undefined, 6);
  // Cờ hiệu đỏ son viền đen.
  coHanCot(m, 0.7, -0.55);
  g.add(m.group());
  for (const [x, z] of [
    [0.45, -0.75],
    [-0.15, 0.45],
  ]) {
    const tent = makeTent();
    tent.position.set(x, 0, z);
    tent.scale.setScalar(0.7);
    g.add(tent);
  }
  // Lính gác đứng trong cổng, khỏi lấn ra ô ngoài nền đồn.
  for (const [x, z] of [
    [0.24, 1.2],
    [-0.24, 1.2],
  ]) {
    const guard = makeFighter('linhHan');
    guard.position.set(x, 0, z);
    guard.scale.setScalar(0.75);
    g.add(guard);
  }
  return g;
}

/** Cột cờ hiệu đỏ son viền đen của quân Hán, chân cột ở (x, z), lá cờ bay về phía +x. */
function coHanCot(m: ToonModel, x: number, z: number): void {
  m.plain.cyl(0.035, 0.04, 2.1, C.hanWood, x, 1.05, z, undefined, 6);
  m.band.box(0.62, 0.44, 0.03, C.hanRed, x + 0.32, 1.8, z);
  m.band.box(0.66, 0.06, 0.035, C.hanBlack, x + 0.32, 2.04, z);
}

/** Dấu nhỏ đồn quân Hán khi nền đồn đã có nhà (`nenHanChiem`): chỉ cờ hiệu cắm ở chỗ `at`, không đè lên nhà. */
function coHan(g: THREE.Group, m: ToonModel, at: { x: number; z: number }): THREE.Group {
  m.plain.cyl(0.2, 0.24, 0.12, C.earthDark, at.x, 0.06, at.z, undefined, 8);
  coHanCot(m, at.x, at.z);
  g.add(m.group());
  return g;
}

/**
 * Dấu của một điểm lạ, gốc ở giữa khoảnh. `done`: đồn đã dẹp (đất cháy sém, cờ đỏ của ta), hay làng đã về theo (cờ đỏ,
 * dân làm việc theo nghề). `co`: đồn quân Hán mà nền đồn đã có nhà (bản lưu cũ), chỉ cắm cờ ở chỗ ấy (so với giữa khoảnh).
 */
export function poiMarker(poi: Poi, done: boolean, seed: number, co?: { x: number; z: number }): THREE.Group {
  const cleared = done;
  const g = new THREE.Group();
  const m = new ToonModel();
  const p = m.plain;
  const rand = seeded(seed);
  if (poi.kind === 'don') {
    if (poi.tier === 5) return co ? coHan(g, m, co) : donHan(g, m, rand);
    if (cleared) {
      // Đồn đã dẹp: đất cháy sém, cọc rào đổ, cờ đỏ của ta.
      p.cyl(1.3, 1.3, 0.03, 0x4a3a2a, 0, 0.02, 0, undefined, 12);
      for (let k = 0; k < 6; k++) p.box(0.08, 0.08, 0.7, C.woodDark, -0.8 + rand() * 1.6, 0.06, -0.8 + rand() * 1.6, [0, rand() * 3, Math.PI / 2]);
      p.cyl(0.03, 0.03, 1.8, C.woodDark, 0, 0.9, 0, undefined, 5);
      m.band.box(0.55, 0.36, 0.03, C.red, 0.29, 1.6, 0);
      g.add(m.group());
      return g;
    }
    // Rào cọc nhọn vòng quanh.
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2;
      p.cone(0.07, 0.6, C.woodDark, Math.cos(a) * 1.35, 0.3, Math.sin(a) * 1.35, undefined, 5);
    }
    if (poi.tier === 2) {
      // Ổ thủy quái: vũng bùn nước giữa lau sậy, xương cá.
      p.cyl(0.9, 0.9, 0.05, C.paddyWater, 0, 0.03, 0, undefined, 12);
      for (let k = 0; k < 12; k++) p.cyl(0.02, 0.02, 0.8 + rand() * 0.4, C.bamboo, -1 + rand() * 2, 0.45, -1 + rand() * 2, undefined, 4);
      p.box(0.5, 0.04, 0.06, C.cream, 0.6, 0.06, -0.5, [0, 0.6, 0]);
      for (let k = 0; k < 4; k++) p.box(0.04, 0.03, 0.22, C.cream, 0.45 + k * 0.1, 0.06, -0.5 + (k - 1.5) * 0.06, [0, 0.6 + Math.PI / 2, 0]);
    } else if (poi.tier === 3) {
      // Hang yêu tinh: đá tím nhọn, đốm ma trơi.
      for (let k = 0; k < 5; k++) p.cone(0.25 + rand() * 0.2, 0.7 + rand() * 0.6, C.demonDark, -0.8 + rand() * 1.6, 0.4, -0.8 + rand() * 1.6, undefined, 5);
      m.glow.sphere(0.13, C.ghost, 0.3, 1.2, 0.2, [1, 1, 1], 8);
      m.glow.sphere(0.1, C.ghostDeep, -0.4, 1.0, -0.3, [1, 1, 1], 8);
    } else {
      // Lửa trại.
      for (let k = 0; k < 3; k++) p.box(0.4, 0.06, 0.08, C.woodDark, 0.5, 0.05, 0.5, [0, k, 0]);
      m.glow.cone(0.14, 0.32, C.fire, 0.5, 0.2, 0.5, undefined, 6);
    }
    g.add(m.group());
    if (poi.tier === 1 || poi.tier === 4) {
      for (const [x, z] of [
        [-0.5, -0.4],
        [0.2, -0.7],
      ]) {
        const tent = makeTent();
        tent.position.set(x, 0, z);
        tent.scale.setScalar(0.8);
        g.add(tent);
      }
      const flag = makeEnemyFlag(2);
      flag.position.set(-0.9, 0, 0.4);
      g.add(flag);
    }
    const kind = poi.tier === 1 ? 'giaoAn' : poi.tier === 2 ? 'tomBinh' : poi.tier === 3 ? 'quyNui' : 'linhTrieu';
    for (const [x, z] of [
      [0.9, 0.9],
      [-0.2, 1.0],
    ]) {
      const guard = makeFighter(kind);
      guard.position.set(x, 0, z);
      guard.scale.setScalar(0.75);
      g.add(guard);
    }
    return g;
  }
  if (poi.kind === 'lang') {
    for (const [x, z, ry] of [
      [-0.8, -0.6, 0.3],
      [0.7, -0.4, -0.4],
      [0, 0.7, 0.1],
    ]) {
      const house = makeNhaSan(1);
      house.scale.setScalar(0.5);
      house.position.set(x, 0, z);
      house.rotation.y = ry;
      g.add(house);
    }
    // Cờ trắng: làng chưa về theo; về theo rồi thì cờ đỏ, có dân làm việc theo nghề.
    p.cyl(0.025, 0.025, 1.5, C.woodDark, 1.0, 0.75, 0.9, undefined, 5);
    m.band.box(0.45, 0.3, 0.03, done ? C.red : C.cream, 1.24, 1.32, 0.9);
    g.add(m.group());
    if (done) {
      for (const [x, z, ry] of [
        [-0.2, -0.1, 0.6],
        [0.9, 0.3, -1.2],
      ]) {
        const man = makeWorker(VILLAGER[poi.nghe]);
        man.position.set(x, 0, z);
        man.rotation.y = ry;
        man.scale.setScalar(0.85 * PERSON_SCALE);
        // Đứng yên trong dáng làm việc.
        (man.userData.pose as Poser | undefined)?.({ act: 'stand', time: x * 3 });
        g.add(man);
      }
    }
    return g;
  }
  if (poi.kind === 'dacSan') {
    if (poi.dat === 'phuSa') {
      // Bãi phù sa: đất bùn nâu thẫm loang vũng nước, khóm lau xanh vàng.
      for (let k = 0; k < 5; k++) p.cyl(0.55 + rand() * 0.35, 0.6 + rand() * 0.35, 0.03, 0x5e4128, -0.9 + rand() * 1.8, 0.015, -0.9 + rand() * 1.8, undefined, 10);
      for (let k = 0; k < 3; k++) p.cyl(0.22 + rand() * 0.12, 0.22, 0.02, C.paddyWater, -0.8 + rand() * 1.6, 0.035, -0.8 + rand() * 1.6, undefined, 10);
      for (let k = 0; k < 6; k++) {
        const cx = -1.1 + rand() * 2.2;
        const cz = -1.1 + rand() * 2.2;
        for (let r = 0; r < 4; r++) p.cone(0.03, 0.55 + rand() * 0.25, r % 2 ? C.bamboo : C.ripe, cx + (rand() - 0.5) * 0.2, 0.3, cz + (rand() - 0.5) * 0.2, [(rand() - 0.5) * 0.3, 0, (rand() - 0.5) * 0.3], 4);
      }
    } else {
      // Núi đá xám, mỏ sắt đá đỏ gỉ.
      const color = poi.dat === 'nuiDa' ? C.rock : 0x9a4a2a;
      const dark = poi.dat === 'nuiDa' ? C.rockDark : 0x6e2f1c;
      for (let k = 0; k < 6; k++) p.cone(0.3 + rand() * 0.3, 0.5 + rand() * 0.9, k % 2 ? color : dark, -0.9 + rand() * 1.8, 0.35, -0.9 + rand() * 1.8, undefined, 5);
    }
    g.add(m.group());
    return g;
  }
  // Của chôn: gò đất, mặt trống đồng lấp ló.
  p.sphere(0.6, C.earth, 0, 0, 0, [1.2, 0.45, 1.0], 9);
  m.drum.cyl(0.28, 0.28, 0.06, C.bronze, 0.1, 0.2, 0.05, [0.3, 0, 0.2], 12);
  g.add(m.group());
  return g;
}

/**
 * Nhà làng bên kia sông đã về theo (móng 3×3, gốc ở giữa): ba nhà sàn nhỏ quanh sân, cờ đỏ của ta, hai người dân.
 * Dân đứng yên trong dáng làm việc (bản tĩnh) cho nhẹ máy.
 */
export function makeBanLang(): THREE.Group {
  const g = new THREE.Group();
  for (const [x, z, ry] of [
    [-0.8, -0.6, 0.3],
    [0.75, -0.45, -0.4],
    [0, 0.75, 0.1],
  ]) {
    const house = makeNhaSan(1);
    house.scale.setScalar(0.55);
    house.position.set(x, 0, z);
    house.rotation.y = ry;
    g.add(house);
  }
  const m = new ToonModel();
  m.plain.cyl(0.025, 0.025, 1.5, C.woodDark, 1.05, 0.75, 0.95, undefined, 5);
  m.band.box(0.45, 0.3, 0.03, C.red, 1.29, 1.32, 0.95);
  // Sân đất nện giữa làng.
  m.plain.cyl(0.75, 0.8, 0.03, C.earth, 0, 0.015, 0, undefined, 12);
  g.add(m.group());
  for (const [x, z, ry, job] of [
    [-0.15, 0.05, 0.6, 'nong'],
    [0.85, 0.35, -1.2, 'phuNu'],
  ] as [number, number, number, Job][]) {
    const man = makeWorker(job);
    man.position.set(x, 0, z);
    man.rotation.y = ry;
    man.scale.setScalar(0.85 * PERSON_SCALE);
    (man.userData.pose as Poser | undefined)?.({ act: 'stand', time: x * 3 });
    g.add(man);
  }
  return g;
}

/**
 * Đồn biên giữ bờ bên kia (móng 4×4, gốc ở giữa): rào cọc nhọn vòng quanh chừa cổng phía sông, chòi canh mái tranh,
 * hai lán lính, cờ đỏ của ta, giá giáo.
 */
export function makeDonBien(): THREE.Group {
  // Đất Việt 2350: đồn biên kiểu Pháo đài (sân bê tông, rào thép, tháp canh thép, hai lô cốt, bao cát ở cổng).
  const g = new THREE.Group();
  const m = new ToonModel();
  const p = m.plain;
  p.box(3.5, 0.04, 3.5, C.beTongToi, 0, 0.02, 0);
  sanBeTong(m, 0, 0, 3.3, 3.3, 0.045);
  // Rào thép bốn mặt, chừa cổng giữa mặt −z (phía sông khi xoay): rào chung của trại vẽ cổng ở +z nên xoay nửa vòng.
  inFrame(m, 0, 0, Math.PI, () => raoCocNhon(m, 1.7, 0.9));
  baoCat(m, -0.75, -1.45, 0.5);
  baoCat(m, 0.75, -1.45, 0.5);
  // Tháp canh thép ở góc sau: bốn chân giằng chéo, sàn, cabin nóc phẳng, đèn pha.
  const cx = 1.05;
  const cz = 1.05;
  for (const dx of [-0.3, 0.3]) for (const dz of [-0.3, 0.3]) p.box(0.07, 1.25, 0.07, C.thepPhao, cx + dx, 0.62, cz + dz);
  for (const s of [-1, 1]) {
    p.box(0.03, 0.03, 0.8, C.thepToi, cx + s * 0.3, 0.62, cz, [0.95, 0, 0]);
    p.box(0.8, 0.03, 0.03, C.thepToi, cx, 0.62, cz + s * 0.3, [0, 0, 0.95]);
  }
  p.box(0.86, 0.08, 0.86, C.thepPhao, cx, 1.25, cz);
  p.box(0.6, 0.5, 0.6, C.beTong, cx + 0.05, 1.54, cz + 0.05);
  kheBan(m, cx + 0.05, 1.62, cz + 0.355, 0.36);
  kheBan(m, cx - 0.255, 1.62, cz + 0.05, 0.36, -Math.PI / 2);
  p.box(0.74, 0.06, 0.74, C.maiTon, cx + 0.05, 1.82, cz + 0.05);
  denPha(m, cx - 0.25, cz - 0.25, 0.12, Math.PI * 1.25, 1.85);
  coPhanDoi(m, cx + 0.3, cz + 0.3, 2.7);
  // Hai lô cốt lính quay mặt vào sân.
  loCot(m, -0.9, 0.85, 1.1, 0.6, 0.55, Math.PI / 2, { khe: 1, anten: false });
  loCot(m, -0.9, -0.35, 1.1, 0.6, 0.55, Math.PI / 2, { khe: 1 });
  // Giá khiên, hòm đạn cạnh cổng.
  giaGiao(m, 0.88, -1.1, 0.6, 4);
  hom(p, 0.4, -0.8, 0.3);
  phuy(p, 1.25, -0.55);
  g.add(m.group());
  return g;
}
