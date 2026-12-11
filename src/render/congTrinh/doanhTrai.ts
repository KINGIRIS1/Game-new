// Doanh trại 8×8 (đại doanh, bản lưu 26; Đất Việt 2350: Căn cứ, kiểu Pháo đài): khuôn viên vuông có tường bao (rào
// thép, rồi tường bê tông), tháp gác cổng giữa các mặt, sân tập bê tông có lính đứng tập thành hàng, đài chỉ huy dài
// phía sau sân có màn hình, mỗi doanh (phân đội) một dãy nhà lính bê tông dọc tường sau và tường trái, phải. Bản vẽ ở
// docs/bo-cuc-cong-trinh.md. Camera nhìn từ trước bên phải nên nhà dài cao xếp dọc tường sau, tường trái; phía trước chỉ
// có phần thấp (tường, giá binh khí, bia) cho khỏi che lính tập và tướng.

import * as THREE from 'three';
import { DOANH_MAX, TUONG_IDS, type TuongId, type TuongTtId } from '../../game/defs';
import { GATES_LEVEL } from '../../game/doanhTrai';
import { banner, roofFor, type Roof } from '../buildings';
import { Lot } from '../lot';
import { C } from '../palette';
import type { Act } from '../rig';
import { ToonModel } from '../toon';
import { type CongTrinh, type LinhTap, type LotOpts, type LotSpot, yard } from './chung';
import { KINH, VANG, cuaSo, denBao, denLed, mayLanh } from './mayMoc';
import { cuaThep, kheBan, sanBeTong, vachCanhBao } from './phaoDai';
import { GATE_HALF, LAU_Y, biaDien, cocRom, congTre, giaGiao, gopLinh, inFrame, lauCong, raoCocNhon } from './trai';

export const DOANH_TRAI_LOT = new Lot(8, [
  '#######CC#######',
  '#HHHHH.CC.IIIII#',
  '#HHHHH.,,.IIIII#',
  '#JJ.DDDDDDDD.LL#',
  '#JJ.DDDDDDDD.LL#',
  '#JJ.DDDDDDDD.LL#',
  '#JJ.DDDDDDDD.LL#',
  'CC.....,,.....CC',
  'CC..s.s,,s.s..CC',
  '#KK....,,....MM#',
  '#KK.s.s,,s.s.MM#',
  '#KK....,,....MM#',
  '#KK.s.s,,s.s.MM#',
  '#TT....,,...b.b#',
  '#TTggf.CC.o.o.o#',
  '#######CC#######',
]);

/** Tường bao, rào đứng ở chừng này ô tính từ tâm móng (lùi vào trong mép móng cho mái tường khỏi chìa ra). */
const WALL = 3.8;
/** Mặt đài tướng. */
export const DAI_TOP = 0.3;

/**
 * Nhà dài của các doanh theo thứ tự doanh: hai nhà dọc tường sau, rồi tường trái, tường phải, rồi nhà trước bên phải
 * (`M`) cho Hai Bà ở chung (đợt 8 của bản rà soát: bảy doanh, `DOANH_MAX`), mỗi bà một cờ ở hai đầu nhà.
 */
const NHA: { ch: string; along: 'x' | 'z' }[] = [
  { ch: 'H', along: 'x' },
  { ch: 'I', along: 'x' },
  { ch: 'J', along: 'z' },
  { ch: 'K', along: 'z' },
  { ch: 'L', along: 'z' },
  { ch: 'M', along: 'z' },
];

/** Cờ hiệu mỗi doanh theo màu tướng. */
const CO: Record<Exclude<TuongId, TuongTtId>, number> = {
  lacTuong: C.red,
  giong: C.indigo,
  sonTinh: C.mountainCloak,
  anDuong: C.gold,
  caoLo: C.copper,
  trungTrac: C.trungRed,
  trungNhi: C.trungYellow,
  baTrieu: C.baTrieu,
  trieuQuangPhuc: C.tqp,
  maiThucLoan: C.hacDe,
  ngoQuyen: C.bachDang,
  lyThuongKiet: C.nhuNguyet,
};

/** Bốn mặt trại theo thứ tự cổng của `gates` (trước, sau, trái, phải): góc xoay đưa +z về phía ngoài mặt ấy. */
const MAT = [0, Math.PI, -Math.PI / 2, Math.PI / 2];

/** Tướng đứng trên đài tướng (các tướng khác đứng chầu trong sân Điện): Hai Bà cưỡi voi hai đầu, Gióng, Sơn Tinh ở giữa. */
const DAI_X: Partial<Record<TuongId, number>> = { trungTrac: -1.45, giong: -0.55, sonTinh: 0.6, trungNhi: 1.45 };

/**
 * Chỗ tướng `tuong` đứng trên đài tướng (tọa độ móng, gốc ở tâm móng), độ cao mặt đài ở cấp `level` (cấp 1 chưa có
 * đài, đứng trên sân) và góc quay mặt nhìn ra sân tập, chếch về phía camera.
 */
export function doanhTraiHeroSpot(tuong: TuongId, level: number): { x: number; y: number; z: number; ry: number } {
  const d = DOANH_TRAI_LOT.zone('D');
  // Ngựa sắt dài hơn voi: lùi về sau một chút cho đầu ngựa khỏi chìa ra khỏi đài.
  return { x: DAI_X[tuong] ?? 0, y: level >= 2 ? DAI_TOP : 0, z: d.z - (tuong === 'giong' ? 0.15 : 0), ry: 0.3 };
}

/**
 * Lính gác: cấp 1 đứng trong cổng trước; có lầu cổng thì mỗi lầu một người đứng trên sàn lầu nhìn ra ngoài (cổng trước,
 * phải, trái, sau: hai cổng nhìn thấy rõ trước).
 */
export function doanhTraiSpots(level: number): LotSpot[] {
  if (level < 2) return [{ job: 'linhGac', x: -0.85, y: 0.06, z: 3.3, ry: 0.3 }];
  const y = LAU_Y + 0.04;
  const out: LotSpot[] = [{ job: 'linhGac', x: 0.3, y, z: WALL, ry: 0 }];
  if (level >= GATES_LEVEL) {
    out.push(
      { job: 'linhGac', x: WALL, y, z: -0.3, ry: Math.PI / 2 },
      { job: 'linhGac', x: -WALL, y, z: 0.3, ry: -Math.PI / 2 },
      { job: 'linhGac', x: -0.3, y, z: -WALL, ry: Math.PI },
    );
  }
  return out;
}


/**
 * Dãy nhà lính bê tông, nóc phẳng `roof.main`: mặt trước quay vào sân (về tâm móng) có hàng cửa sổ sáng, cửa thép mỗi
 * đầu, máy lạnh, đèn LED dưới mép nóc. `along`: 'x' nhà chạy ngang, 'z' nhà chạy dọc. `length`, `depth`: dài, sâu (ô).
 */
function nhaDai(m: ToonModel, cx: number, cz: number, length: number, depth: number, along: 'x' | 'z', roof: Roof): void {
  const p = m.plain;
  // Hướng mặt trước: về tâm móng.
  const ry = along === 'x' ? (cz < 0 ? 0 : Math.PI) : cx < 0 ? Math.PI / 2 : -Math.PI / 2;
  const c = Math.cos(ry);
  const sn = Math.sin(ry);
  const at = (u: number, v: number): [number, number] => [cx + c * u + sn * v, cz - sn * u + c * v];
  const rot: [number, number, number] = [0, ry, 0];
  const h = 1.05;
  p.box(length + 0.12, 0.14, depth + 0.12, C.beTongToi, cx, 0.07, cz, rot);
  p.box(length, h, depth, C.beTong, cx, h / 2, cz, rot);
  p.box(length + 0.16, 0.1, depth + 0.16, roof.main, cx, h + 0.05, cz, rot);
  p.box(length + 0.18, 0.04, depth + 0.18, roof.dark, cx, h + 0.12, cz, rot);
  const [lx, lz] = at(0, depth / 2 + 0.09);
  denLed(m, lx, h - 0.02, lz, length * 0.9, ry);
  const bays = Math.max(2, Math.round(length / 0.7));
  for (let i = 0; i < bays; i++) {
    const u = -length / 2 + ((i + 0.5) * length) / bays;
    const [wx, wz] = at(u, depth / 2 + 0.012);
    if (i === 0 || i === bays - 1) cuaThep(m, wx, wz, 0.3, 0.58, ry);
    else cuaSo(m, wx, 0.62, wz, 0.34, 0.26, ry);
  }
  for (const u of [-length * 0.25, length * 0.25]) {
    const [ax, az] = at(u, -depth * 0.1);
    mayLanh(m, ax, h + 0.17, az, 0.9, ry);
  }
}




/**
 * Tường bê tông thấp chạy dọc một mặt (trong khung mặt ấy: gốc giữa mặt, tường chạy theo x), chừa cửa giữa nếu `gate`;
 * đỉnh tường có dây thép gai, chân tường sọc cảnh báo mặt ngoài, khe bắn sáng cam thưa.
 */
function tuongDat(m: ToonModel, gate: boolean): void {
  const p = m.plain;
  const end = WALL + 0.16;
  const runs: [number, number][] = gate ? [[-end, -GATE_HALF - 0.06], [GATE_HALF + 0.06, end]] : [[-end, end]];
  for (const [a, b] of runs) {
    const len = b - a;
    const cx = (a + b) / 2;
    p.box(len, 0.08, 0.38, C.beTongToi, cx, 0.04, 0);
    p.box(len, 0.5, 0.26, C.beTong, cx, 0.31, 0);
    p.box(len + 0.04, 0.06, 0.32, C.beTongToi, cx, 0.59, 0);
    p.box(len, 0.02, 0.02, C.sonDen, cx, 0.7, 0);
    p.box(len, 0.015, 0.015, C.thepToi, cx, 0.75, 0.03);
    for (let x = a + 0.4; x < b - 0.2; x += 0.9) p.box(0.03, 0.18, 0.03, C.thepPhao, x, 0.7, 0);
    vachCanhBao(m, cx, 0.13, 0.135, len - 0.04, 0, 0.06);
    for (let x = a + 0.9; x < b - 0.5; x += 1.8) kheBan(m, x, 0.42, 0.135, 0.3, 0, 0.06);
  }
}

/** Tháp radar (thay chòi trống): bốn chân thép giằng chéo, sàn có lan can sọc, cabin, chảo radar quay về sân, còi báo động. */
function choiTrong(m: ToonModel, x: number, z: number, roof: Roof): void {
  const p = m.plain;
  const fy = 1.25;
  for (const ox of [-0.27, 0.27]) for (const oz of [-0.27, 0.27]) p.box(0.08, fy, 0.08, C.thepPhao, x + ox, fy / 2, z + oz);
  for (const s of [-1, 1]) {
    p.box(0.03, 0.03, 0.7, C.thepToi, x + s * 0.27, fy / 2, z, [0.95, 0, 0]);
    p.box(0.7, 0.03, 0.03, C.thepToi, x, fy / 2, z + s * 0.27, [0, 0, 0.95]);
  }
  p.box(0.76, 0.07, 0.76, C.thepPhao, x, fy, z);
  for (const s of [-1, 1]) {
    p.box(0.76, 0.03, 0.03, VANG, x, fy + 0.22, z + s * 0.36);
    p.box(0.03, 0.03, 0.76, VANG, x + s * 0.36, fy + 0.22, z);
  }
  p.box(0.42, 0.46, 0.42, C.beTong, x - 0.1, fy + 0.27, z - 0.1);
  kheBan(m, x - 0.1, fy + 0.36, z + 0.115, 0.28);
  p.box(0.48, 0.05, 0.48, roof.main, x - 0.1, fy + 0.52, z - 0.1);
  // Chảo radar trên trụ xoay.
  p.cyl(0.03, 0.04, 0.3, C.thepToi, x - 0.1, fy + 0.7, z - 0.1, undefined, 6);
  const chao = new THREE.SphereGeometry(0.3, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.32);
  p.add(chao, C.thepSang, x - 0.1, fy + 0.9, z - 0.05, [-1.05, 0.3, 0]);
  p.cyl(0.012, 0.012, 0.26, C.thepToi, x - 0.07, fy + 0.95, z + 0.06, [-1.05 + Math.PI / 2, 0.3, 0], 4);
  denBao(m, x - 0.1, fy + 0.84, z - 0.1, undefined, 0.035);
  // Còi báo động hai loa góc sàn.
  for (const s of [-1, 1]) p.cone(0.07, 0.14, C.thepPhao, x + 0.26, fy + 0.18, z + s * 0.18, [0, 0, -Math.PI / 2], 8);
  // Thang thép dựa bên phải quay ra sân.
  for (const oz of [-0.1, 0.1]) p.box(0.025, 1.4, 0.025, C.thepToi, x + 0.55, fy / 2, z + oz, [0, 0, 0.33]);
  for (let i = 1; i <= 4; i++) p.box(0.03, 0.025, 0.22, VANG, x + 0.78 - i * 0.09, (i * fy) / 5, z);
}

/** Cột cờ lớn: cột thép cao chân bê tông, cờ xanh lam lớn có dải đèn sáng. */
function cotCo(m: ToonModel, x: number, z: number): void {
  const p = m.plain;
  const h = 3.2;
  p.box(0.36, 0.18, 0.36, C.beTong, x, 0.09, z);
  vachCanhBao(m, x, 0.12, z + 0.185, 0.34, 0, 0.05);
  p.cyl(0.04, 0.055, h, C.thepPhao, x, h / 2, z, undefined, 8);
  p.sphere(0.07, C.thepSang, x, h + 0.04, z, [1, 1, 1], 6);
  m.band.box(0.72, 0.5, 0.03, C.indigo, x + 0.38, h - 0.32, z);
  m.glow.box(0.74, 0.04, 0.035, KINH, x + 0.38, h - 0.58, z);
  m.glow.box(0.74, 0.04, 0.035, KINH, x + 0.38, h - 0.06, z);
}

/** Giá súng ray nhỏ (chương 4 có pháo thủ): hai cột thép, xà ngang, hai khẩu súng ray dựng, dải sáng dọc nòng. */
function giaNo(m: ToonModel, x: number, z: number): void {
  const p = m.plain;
  for (const s of [-1, 1]) p.box(0.05, 0.86, 0.05, C.thepPhao, x + s * 0.27, 0.43, z - 0.09);
  p.box(0.62, 0.05, 0.05, C.thepPhao, x, 0.82, z - 0.09);
  for (const dx of [-0.12, 0.12]) {
    p.box(0.07, 0.62, 0.07, C.sonDen, x + dx, 0.44, z - 0.04, [-0.12, 0, 0]);
    m.glow.box(0.025, 0.4, 0.025, KINH, x + dx, 0.48, z, [-0.12, 0, 0]);
  }
}

/** Số lính đứng tập theo cấp trại: cấp 1 bốn người, mỗi cấp thêm hai. */
export const linhTapCount = (level: number): number => 4 + 2 * (Math.min(Math.max(level, 1), 5) - 1);

/**
 * Chỗ lính tập theo thứ tự lấp: hàng giữa trước, rồi hàng sau, hàng trước; mỗi hàng hai người trong trước, hai người
 * ngoài sau.
 */
const CHO_TAP: { x: number; z: number }[] = (() => {
  const cells = DOANH_TRAI_LOT.cells('s');
  const rows = [...new Set(cells.map((c) => c.z))].sort((a, b) => a - b);
  const order = [rows[1], rows[0], rows[2]];
  const out: { x: number; z: number }[] = [];
  for (const z of order) {
    const row = cells.filter((c) => c.z === z).sort((a, b) => Math.abs(a.x) - Math.abs(b.x) || a.x - b.x);
    out.push(...row);
  }
  return out;
})();

/** Lính mẫu (ảnh công trình, chụp thử): giáo binh, cung thủ xen nhau. */
const LINH_MAU: LinhTap[] = ['giao', 'giao', 'cung', 'cung'];

/** Hai tư thế tập của mỗi binh chủng, đổi nhau theo nhịp "một, hai": giáo thế thủ rồi đâm, cung giương rồi buông. */
const NHIP: Record<LinhTap, [Act, Act]> = {
  giao: [{ act: 'fight', strike: 0.05 }, { act: 'fight', strike: 0.32 }],
  cung: [{ act: 'fight' }, { act: 'fight', strike: 0.35 }],
  no: [{ act: 'fight' }, { act: 'fight', strike: 0.35 }],
};

/** Lính tập quay mặt ra cổng trước, chếch về phía camera. */
const TAP_RY = 0.45;

/**
 * Cả sân lính tập ở tư thế `nhip` gộp lại (`gopLinh`, mỗi tư thế 2–4 lệnh vẽ). `userData.drill`: World cho hai nhóm hiện
 * thay nhau theo nhịp.
 */
function hangLinh(list: { kind: LinhTap; tier: number; x: number; z: number }[], nhip: 0 | 1): THREE.Group {
  const out = gopLinh(list.map((s) => ({ ...s, ry: TAP_RY, act: NHIP[s.kind][nhip] })));
  out.userData.drill = nhip;
  // Lúc đầu chỉ hiện nhịp "một" (bóng mờ lúc đặt, ảnh công trình); World cho hai nhịp đổi nhau.
  out.visible = nhip === 0;
  return out;
}

export function makeDoanhTrai(level: number, opts: LotOpts = {}): THREE.Group {
  const m = new ToonModel();
  const p = m.plain;
  const L = DOANH_TRAI_LOT;
  const roof = roofFor(level);
  const four = level >= GATES_LEVEL;

  yard(m, 8);
  // Sân tập: đất nện sẫm hơn sân, lối giữa sáng từ cổng trước vào tới đài tướng.
  const lane = L.groups(',').sort((a, b) => b.z - a.z)[0];
  const sanZ0 = L.zone('D').z + L.zone('D').d / 2;
  const sanZ1 = lane.z + lane.d / 2;
  const sanW = 5;
  sanBeTong(m, 0, (sanZ0 + sanZ1) / 2, sanW, sanZ1 - sanZ0);
  p.box(lane.w - 0.1, 0.022, sanZ1 - sanZ0, level >= 4 ? C.thepPhao : C.beTongToi, 0, 0.062, (sanZ0 + sanZ1) / 2);
  if (level >= 4) {
    // Sân kẻ ô vạch vôi, lối giữa lát đá có mạch.
    for (let x = -sanW / 2; x <= sanW / 2 + 1e-6; x += 1) if (Math.abs(x) > lane.w / 2) p.box(0.04, 0.012, sanZ1 - sanZ0, VANG, x, 0.074, (sanZ0 + sanZ1) / 2);
    for (let z = sanZ0; z <= sanZ1 + 1e-6; z += 1) {
      for (const s of [-1, 1]) p.box(sanW / 2 - lane.w / 2, 0.012, 0.04, VANG, (s * (sanW / 2 + lane.w / 2)) / 2, 0.074, z);
    }
    for (let z = sanZ0 + 0.5; z < sanZ1; z += 0.5) m.glow.box(lane.w - 0.3, 0.012, 0.03, KINH, 0, 0.075, z);
  }

  // Tường bao: cấp 1–2 rào thép chừa cổng trước; từ cấp 3 tường bê tông, cổng giữa bốn mặt.
  if (four) MAT.forEach((ry) => inFrame(m, Math.sin(ry) * WALL, Math.cos(ry) * WALL, ry, () => tuongDat(m, true)));
  else raoCocNhon(m, WALL + 0.05, 2 * GATE_HALF);
  // Cổng: cấp 1 cổng chắn, cấp 2 tháp gác cổng trước, cấp 3 bốn tháp gác cổng.
  MAT.forEach((ry, i) => {
    if (i > 0 && !four) return;
    inFrame(m, Math.sin(ry) * WALL, Math.cos(ry) * WALL, ry, () => (level >= 2 ? lauCong(m, roof) : congTre(m)));
  });

  // Nhà dài của từng doanh, cờ hiệu màu tướng cắm góc nhà nhìn ra sân.
  // Doanh thứ bảy ở chung nhà thứ sáu (Hai Bà), cờ cắm đầu kia của nhà.
  const doanh = (opts.doanh ?? TUONG_IDS.slice(0, level)).slice(0, DOANH_MAX);
  doanh.forEach((t, i) => {
    const chung = i >= NHA.length;
    const { ch, along } = NHA[Math.min(i, NHA.length - 1)];
    const z = L.zone(ch);
    if (!chung) nhaDai(m, z.x, z.z, (along === 'x' ? z.w : z.d) - 0.25, 0.72, along, roof);
    const fx = along === 'x' ? z.x - Math.sign(z.x) * (z.w / 2 - 0.12) : z.x - Math.sign(z.x) * (z.w / 2 - 0.05);
    const dau = chung ? -1 : 1;
    const fz = along === 'x' ? z.z + z.d / 2 - 0.05 : z.z - dau * Math.sign(z.z) * (z.d / 2 - 0.1);
    banner(m, fx, fz, 2.15, CO[t as keyof typeof CO] ?? C.red);
  });

  // Giá binh khí góc trước bên trái: khiên; có pháo thủ thì thêm giá súng ray.
  const g = L.zone('g');
  if (opts.no) {
    giaGiao(m, g.x - 0.22, g.z + 0.05, 0.56, 4);
    giaNo(m, g.x + 0.3, g.z + 0.05);
  } else giaGiao(m, g.x - 0.05, g.z + 0.05, 0.9, 5);

  if (level >= 2) {
    // Đài chỉ huy dài phía sau sân: bệ bê tông, mặt thép có mạch, tấm thép viền sáng mỗi chỗ tướng, lan can sọc vàng
    // phía sau và hai đầu, bậc bê tông giữa xuống lối sân, màn hình chỉ huy giữa mép sau (sau lưng các tướng).
    const d = L.zone('D');
    p.box(d.w, 0.08, d.d, C.beTongToi, d.x, 0.04, d.z);
    p.box(d.w - 0.06, DAI_TOP - 0.08, d.d - 0.06, C.beTong, d.x, 0.08 + (DAI_TOP - 0.08) / 2, d.z);
    p.box(d.w, 0.05, d.d, C.thepPhao, d.x, DAI_TOP, d.z);
    for (let x = d.x - d.w / 2 + 0.5; x < d.x + d.w / 2 - 0.1; x += 0.5) p.box(0.025, 0.012, d.d - 0.04, C.thepToi, x, DAI_TOP + 0.026, d.z);
    vachCanhBao(m, d.x, DAI_TOP - 0.06, d.z + d.d / 2 + 0.005, d.w - 0.04, 0, 0.06);
    for (const x of Object.values(DAI_X)) {
      p.box(0.62, 0.02, 0.95, C.thepToi, x, DAI_TOP + 0.035, d.z + 0.1);
      m.glow.box(0.62, 0.022, 0.04, KINH, x, DAI_TOP + 0.036, d.z + 0.1 + 0.475);
    }
    p.box(d.w, 0.04, 0.04, VANG, d.x, DAI_TOP + 0.2, d.z - d.d / 2 + 0.02);
    for (const s of [-1, 1]) p.box(0.04, 0.04, d.d, VANG, d.x + s * (d.w / 2 - 0.02), DAI_TOP + 0.2, d.z);
    for (let x = d.x - d.w / 2 + 0.02; x <= d.x + d.w / 2; x += d.w / 6) p.box(0.04, 0.2, 0.04, C.thepPhao, x, DAI_TOP + 0.1, d.z - d.d / 2 + 0.02);
    const front = d.z + d.d / 2;
    for (let i = 0; i < 2; i++) p.box(0.8, DAI_TOP * (0.35 + 0.33 * i), 0.18, C.beTong, 0, (DAI_TOP * (0.35 + 0.33 * i)) / 2, front + 0.27 - i * 0.18);
    const mz = d.z - d.d / 2 + 0.12;
    for (const s of [-1, 1]) p.box(0.06, 1.3, 0.06, C.thepPhao, d.x + s * 0.55, DAI_TOP + 0.65, mz);
    p.box(1.2, 0.62, 0.06, C.sonDen, d.x, DAI_TOP + 1.25, mz);
    m.glow.box(1.1, 0.52, 0.02, KINH, d.x, DAI_TOP + 1.25, mz + 0.035);
    m.glow.box(0.9, 0.04, 0.022, C.indigo, d.x, DAI_TOP + 1.12, mz + 0.045);
  }
  if (level >= 3) {
    // Góc trước bên phải: hai bia điện tử, ba người máy tập ở hàng sát tường trước, xa lính tập.
    for (const o of L.cells('o')) cocRom(p, o.x, o.z, m.glow);
    for (const b of L.cells('b')) biaDien(m, b.x, b.z, 0.3);
  }
  if (level >= 4) {
    const f = L.zone('f');
    cotCo(m, f.x, f.z);
  }
  if (level >= 5) {
    const t = L.zone('T');
    choiTrong(m, t.x - 0.05, t.z, roof);
  }

  const out = m.group();
  // Lính đứng tập: đúng số chỗ theo cấp, không quá số lính đang có; hai tư thế đổi nhau theo nhịp.
  const linh = opts.linh ?? Array.from({ length: linhTapCount(level) }, (_, i) => ({ kind: LINH_MAU[i % LINH_MAU.length], tier: 0 }));
  const list = linh.slice(0, linhTapCount(level)).map((l, i) => ({ ...l, ...CHO_TAP[i] }));
  if (list.length) for (const nhip of [0, 1] as const) out.add(hangLinh(list, nhip));
  return out;
}

export const DOANH_TRAI: CongTrinh = { tiles: 8, make: makeDoanhTrai, spots: doanhTraiSpots, view: { half: 4.9, lookY: 0.8, px: 64 } };
