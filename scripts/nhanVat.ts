// Bảng nhân vật cho scripts/chup-nhan-vat.mjs: dựng từng nhân vật có khung xương ở các tư thế rồi chụp cận cảnh.
// Chạy trong trình duyệt qua Vite. Thêm nhân vật mới vào NHOM để chụp được.

import * as THREE from 'three';
import { addSunLights } from '../src/render/lights';
import { C } from '../src/render/palette';
import type { Act, Poser } from '../src/render/rig';
import { makeBeast, makeRoyalHorse, makeRuaVang } from '../src/render/beasts';
import type { NuTuongId } from '../src/game/defs';
import {
  makeAnDuong,
  makeBaTrieu,
  makeTrieuQuangPhuc,
  makeMaiThucLoan,
  makeNgoQuyen,
  makeLyThuongKiet,
  makeTuongTt,
  makeCaoLo,
  makeDrummer,
  makeGiong,
  makeLacTuong,
  makeNuTuong,
  makeSonTinh,
  makeThuyTinh,
  makeTrungNhi,
  makeTrungTrac,
} from '../src/render/heroes';
import { makeMonster } from '../src/render/monsters';
import { makeRower, makeWorker, type Job } from '../src/render/people';
import { ganhLen, tayGanh } from '../src/render/doGanh';
import type { Hang } from '../src/render/ganhHang';
import type { Human } from '../src/render/body';
import { makeEnemyBoat, makeLauThuyen } from '../src/render/models';
import { makeSoldier } from '../src/render/soldier';
import { makeThanThu } from '../src/render/thanThu';
import { ToonModel } from '../src/render/toon';
import type { Parts } from '../src/render/weapons';
import {
  coLac,
  crossbowParts,
  daoVanAn,
  giaoBachDang,
  giaoDaTrach,
  guomDong,
  guomNuiNua,
  kiemNhuNguyet,
  repeatingCrossbow,
} from '../src/render/weapons';
import { bakeLacLongQuan, bakeVuaHung, giongWeapon, royalAxe, sonStaff } from '../src/render/heroes';

interface Entry {
  ten: string;
  tao: () => THREE.Group;
  /** Cỡ khung nhìn (nửa chiều cao, đơn vị ô); nhân vật to thì tăng. */
  co?: number;
  /** Khoảng cách giữa các tư thế. */
  cach?: number;
  /** Chiều cao ảnh (điểm ảnh), mặc định 260. */
  cao?: number;
  /** Nền là mặt nước (thuyền): phần chìm dưới mặt nước bị che. */
  nuoc?: boolean;
  /** Xoay thêm quanh trục đứng (radian), vd. cho thấy mạn thuyền. */
  xoay?: number;
  /** Cột riêng của mục này thay cho cột của nhóm. */
  cot?: [string, Act][];
  /** Tâm khung nhìn cao bao nhiêu (đơn vị ô), mặc định 0,7 × `co`; đặt ngang đầu để chụp gần mũ, miện. */
  nhin?: number;
}

/** Mỗi lần gọi dựng người kế trong danh sách (để một hàng đặt nhiều người cạnh nhau, mỗi cột một người). */
function lanLuot(ds: (() => THREE.Group)[]): () => THREE.Group {
  let i = 0;
  return () => ds[i++ % ds.length]();
}

/** Các tư thế chụp, theo cột. */
export const TU_THE: [string, Act][] = [
  ['Đứng', { act: 'stand' }],
  ['Đi (bước trái)', { act: 'walk', phase: -Math.PI / 2, stride: 0.5 }],
  ['Đi (giữa bước)', { act: 'walk', phase: 0, stride: 0.5 }],
  ['Đi (bước phải)', { act: 'walk', phase: Math.PI / 2, stride: 0.5 }],
  ['Thủ', { act: 'fight' }],
  ['Ra đòn', { act: 'fight', strike: 0.12 }],
  ['Đòn tới', { act: 'fight', strike: 0.3 }],
  ['Thu về', { act: 'fight', strike: 0.65 }],
  ['Ngã', { act: 'dead', fall: 0.6 }],
];

/** Cột kỹ năng (`skill` = k) chụp một trường khác của `Act` thay vào: `horn` (thổi tù và) hay `win` (thắng trận). */
function theoCot(tao: () => THREE.Group, truong: 'horn' | 'win'): () => THREE.Group {
  return () => {
    const g = tao();
    const pose = g.userData.pose as Poser;
    g.userData.pose = (a: Act) => pose({ ...a, skill: undefined, [truong]: a.skill });
    return g;
  };
}

/** Mọi tư thế đều đang bỏ chạy (Tô Định thua trận). */
function boChay(tao: () => THREE.Group): () => THREE.Group {
  return () => {
    const g = tao();
    const pose = g.userData.pose as Poser;
    g.userData.pose = (a: Act) => pose({ ...a, flee: true });
    return g;
  };
}

/** Lâu thuyền: đậu, chèo, lính nỏ bắn, chìm dần. Chèo: `time` chọn nhịp mái chèo (t × 4,2 rad). */
const LAU_THUYEN: [string, Act][] = [
  ['Đậu', { act: 'stand', time: 0 }],
  ['Đậu (t=1,2)', { act: 'stand', time: 1.2 }],
  ['Chèo (kéo)', { act: 'walk', time: 0 }],
  ['Chèo (cuối nhát)', { act: 'walk', time: Math.PI / 2 / 4.2 }],
  ['Chèo (nhấc)', { act: 'walk', time: Math.PI / 4.2 }],
  ['Ngắm', { act: 'fight', time: 0 }],
  ['Bắn (giật)', { act: 'fight', strike: 0.15, time: 0 }],
  ['Lên dây', { act: 'fight', strike: 0.55, time: 0 }],
  ['Chìm 0,25', { act: 'dead', fall: 0.25 }],
  ['Chìm 0,5', { act: 'dead', fall: 0.5 }],
  ['Chìm 0,8', { act: 'dead', fall: 0.8 }],
];
const MOT_COT: [string, Act][] = [['Đứng', { act: 'stand' }]];

/** Lâu thuyền đặt cạnh thuyền chở lính Hán và nỏ thủ Hán theo cỡ trong trận giữ kinh đô (1 ô = 1). */
function soCo(): THREE.Group {
  const g = new THREE.Group();
  g.add(makeLauThuyen());
  const boat = makeEnemyBoat('han');
  boat.scale.setScalar(0.9);
  // Đặt chếch sau đuôi để ảnh chụp (xoay 1,67) thấy thuyền nhỏ nằm bên trái lâu thuyền.
  boat.position.set(-1.45, 0, -2.6);
  const man = makeSoldier('noHan');
  man.scale.setScalar(0.8);
  man.position.set(-1.45, 0.2, -2.4);
  g.add(boat, man);
  return g;
}

/** Nữ tướng: đứng (cờ bay theo `time`), đi, phất cờ hô quân (cờ phất ra ngoài, vào trong), thắng trận. */
const NU_COT: [string, Act][] = [
  ['Đứng', { act: 'stand', time: 0 }],
  ['Đứng (t=0,8)', { act: 'stand', time: 0.8 }],
  ['Đi (bước trái)', { act: 'walk', phase: -Math.PI / 2, stride: 0.5, time: 0.3 }],
  ['Đi (giữa bước)', { act: 'walk', phase: 0, stride: 0.5, time: 0.5 }],
  ['Đi (bước phải)', { act: 'walk', phase: Math.PI / 2, stride: 0.5, time: 0.7 }],
  ['Phất cờ (t=0)', { act: 'fight', time: 0 }],
  ['Phất cờ (t=0,45)', { act: 'fight', time: 0.45 }],
  ['Phất cờ (t=1,4)', { act: 'fight', time: 1.4 }],
  ['Thắng', { act: 'stand', win: 1, time: 0.3 }],
];
const NU_IDS: NuTuongId[] = ['leChan', 'thanhThien', 'batNan', 'phungThiChinh'];

/** Vũ khí ánh lên (tướng mặc đủ bốn món bộ mình): vỏ sáng chập chờn, đốm lấp lánh theo `time`; đánh; ngã thì tắt. */
/** Cột kỹ năng của tướng dã ngoại (như nhóm `ky_nang`). */
const CHEM_COT: [string, Act][] = [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.72, 0.85, 1].map((k) => [`${k}`, { act: 'fight', skill: k, time: k }]);

const ANH_COT: [string, Act][] = [
  ['Đứng (t=0)', { act: 'stand', time: 0 }],
  ['Đứng (t=0,5)', { act: 'stand', time: 0.5 }],
  ['Đứng (t=1,1)', { act: 'stand', time: 1.1 }],
  ['Thủ', { act: 'fight', time: 1.6 }],
  ['Đòn tới', { act: 'fight', strike: 0.3, time: 2.1 }],
  ['Ngã', { act: 'dead', fall: 0.6 }],
];

/**
 * Một hàng nhân vật đứng cạnh nhau cách `gap`, thẳng hàng ngang ảnh (với hướng chụp mặc định −0,6, xoay thêm `xoay`
 * như trường `xoay` của mục). Tư thế của hàng đặt cho từng người.
 */
function motHang(tao: (() => THREE.Group)[], gap: number, xoay = 0): () => THREE.Group {
  return () => {
    const g = new THREE.Group();
    const a = 0.6 - xoay;
    const dir = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
    const parts = tao.map((f) => f());
    parts.forEach((p, i) => {
      p.position.copy(dir).multiplyScalar((i - (parts.length - 1) / 2) * gap);
      g.add(p);
    });
    g.userData.pose = (act: Act) => parts.forEach((p) => (p.userData.pose as Poser)(act));
    return g;
  };
}

/** Người làm đi gánh hàng (dân gánh hàng về kho, thợ vác vật liệu, người bếp): đồ mang gắn xương, tay giữ đồ sau tư thế. */
function ganhNguoi(job: Job, hang: Hang): THREE.Group {
  const g = makeWorker(job);
  const bones = g.userData.bones as Human;
  ganhLen(bones, hang);
  const pose = g.userData.pose as Poser;
  g.userData.pose = (a: Act) => {
    pose(a);
    tayGanh(bones, hang);
  };
  return g;
}

/** Nhóm `ganh`: đứng đổ hàng, rồi bước đi. */
const GANH: [string, Act][] = [
  ['Đứng', { act: 'walk', phase: 0, stride: 0 }],
  ['Đi (bước trái)', { act: 'walk', phase: -Math.PI / 2, stride: 0.42 }],
  ['Đi (giữa bước)', { act: 'walk', phase: 0, stride: 0.42 }],
  ['Đi (bước phải)', { act: 'walk', phase: Math.PI / 2, stride: 0.42 }],
];

/** Vũ khí các tướng đứng rời, mỗi món phóng theo cỡ người của tướng cầm, nhìn ngang mặt lưỡi; người đứng cạnh để so cỡ. */
const VU_KHI: [string, number, (s: Parts) => void, number?][] = [
  ['Roi sắt Gióng', 1.5, (s) => giongWeapon(s, false)],
  ['Tre Gióng', 1.5, (s) => giongWeapon(s, true)],
  ['Trượng Sơn Tinh', 1.45, sonStaff],
  ['Rìu An Dương Vương', 1.45, royalAxe],
  ['Giáo Dạ Trạch', 1.35, (s) => giaoDaTrach(s), Math.PI / 2],
  ['Đao Vạn An', 1.45, (s) => daoVanAn(s)],
  ['Giáo Bạch Đằng', 1.35, (s) => giaoBachDang(s), Math.PI / 2],
  ['Gươm đồng Trưng Trắc', 1.4, guomDong],
  ['Gươm Núi Nưa', 1.4, guomNuiNua],
  ['Kiếm Như Nguyệt', 1.38, kiemNhuNguyet],
  ['Nỏ thần', 1, (s) => crossbowParts(s, true, 1.15)],
  ['Nỏ liên châu', 1, (s) => repeatingCrossbow(s, 1.05)],
  ['Cờ Lạc Trưng Nhị', 1.4, coLac],
];
function vuKhiRoi(ds: typeof VU_KHI, gap: number, y = 0.3): () => THREE.Group {
  return () => {
    const g = new THREE.Group();
    ds.forEach(([, k, ve, xoay], i) => {
      const m = new ToonModel();
      ve(m);
      const w = m.group();
      w.scale.setScalar(k);
      w.rotation.y = xoay ?? 0;
      w.position.set(0, y * k, -(i - (ds.length - 1) / 2) * gap);
      g.add(w);
    });
    return g;
  };
}
const VK_COT: [string, Act][] = [
  ['Đứng', { act: 'stand' }],
  ['Thủ', { act: 'fight' }],
  ['Ra đòn', { act: 'fight', strike: 0.12 }],
  ['Đòn tới', { act: 'fight', strike: 0.3 }],
];

export const NHOM: Record<string, Entry[]> = {
  vuKhi: [
    { ten: 'Vũ khí cán dài', tao: vuKhiRoi(VU_KHI.slice(0, 7), 0.6), co: 1.45, cach: 1.3, cao: 640, xoay: -Math.PI / 2 + 0.6, cot: MOT_COT },
    { ten: 'Gươm, kiếm', tao: vuKhiRoi(VU_KHI.slice(7, 10), 0.4, 0.15), co: 0.55, cach: 0.5, cao: 560, xoay: -Math.PI / 2 + 0.6, cot: MOT_COT },
    { ten: 'Nỏ, cờ', tao: vuKhiRoi(VU_KHI.slice(10), 0.9), co: 1.2, cach: 1, cao: 480, xoay: -Math.PI / 2 + 0.6, cot: MOT_COT },
    { ten: 'Cờ Lạc (gần)', tao: vuKhiRoi(VU_KHI.slice(12), 1, -0.45), co: 0.6, cach: 0.5, cao: 560, xoay: -Math.PI / 2 + 0.6 - 0.5, cot: MOT_COT },
    {
      ten: 'Trưng Nhị phất cờ (Hiệu triệu)',
      tao: () => makeTrungNhi(),
      co: 2.3,
      cach: 2.1,
      cao: 420,
      cot: [['Đứng', { act: 'stand' }], ['Phất 0,2', { act: 'fight', skill: 0.2 }], ['Phất 0,5', { act: 'fight', skill: 0.5 }], ['Phất 0,8', { act: 'fight', skill: 0.8 }]],
    },
    { ten: 'Gióng', tao: () => makeGiong('trangSi'), co: 1.9, cach: 1.7, cao: 420, cot: VK_COT },
    { ten: 'Sơn Tinh', tao: () => makeSonTinh(), co: 1.3, cach: 1.1, cao: 360, cot: VK_COT },
    { ten: 'An Dương Vương (rìu)', tao: () => makeAnDuong(), co: 1.3, cach: 1.1, cao: 360, cot: VK_COT },
    { ten: 'Trưng Trắc đứng', tao: () => makeTrungTrac({ onFoot: true }), co: 1.3, cach: 1.1, cao: 360, cot: VK_COT },
    { ten: 'Bà Triệu đứng', tao: () => makeBaTrieu({ onFoot: true }), co: 1.3, cach: 1.1, cao: 360, cot: VK_COT },
    { ten: 'Triệu Quang Phục', tao: () => makeTrieuQuangPhuc(), co: 1.6, cach: 1.3, cao: 380, cot: VK_COT },
    { ten: 'Mai Thúc Loan', tao: () => makeMaiThucLoan(), co: 1.7, cach: 1.4, cao: 380, cot: VK_COT },
    { ten: 'Ngô Quyền', tao: () => makeNgoQuyen(), co: 2.3, cach: 2.1, cao: 420, cot: VK_COT },
    { ten: 'Lý Thường Kiệt', tao: () => makeLyThuongKiet(), co: 1.6, cach: 1.3, cao: 380, cot: VK_COT },
  ],
  giacTruyen: [
    { ten: 'Hải tặc Quạ Đen cầm dao', tao: () => makeSoldier('giaoAn') },
    { ten: 'Hải tặc Quạ Đen cầm cung', tao: () => makeSoldier('cungAn') },
    { ten: 'Thuyền phó Quạ Đen', tao: () => makeSoldier('phoTuong') },
    { ten: 'Lính khiên Hắc Diệu', tao: () => makeSoldier('linhTrieu') },
    { ten: 'Xạ thủ Hắc Diệu', tao: () => makeSoldier('noTrieu') },
    { ten: 'Lính đổ bộ Hắc Diệu', tao: () => makeSoldier('linhThuy') },
    { ten: 'Xạ thủ tàu Hắc Diệu', tao: () => makeSoldier('cungThuyen') },
    { ten: 'Lính giáp nặng Hắc Diệu', tao: () => makeSoldier('linhRiu') },
    { ten: 'Người máy kích Vô Cực', tao: () => makeSoldier('linhHan') },
    { ten: 'Người máy súng Vô Cực', tao: () => makeSoldier('noHan') },
    { ten: 'Người máy giáp nặng Vô Cực', tao: () => makeSoldier('giapHan') },
  ],
  giacTrum: [
    { ten: 'K-7', tao: () => makeSoldier('toDinh') },
    { ten: 'Đốc công Krell', tao: () => makeSoldier('tuongThuy') },
    { ten: 'Xe thép Quạ Đen', tao: () => makeBeast('chienXa'), co: 1.4, cach: 1.6 },
    { ten: 'Thuyền trưởng Quạ Đen', tao: () => makeBeast('daiTuong'), co: 1.4, cach: 1.6 },
    { ten: 'Kỵ binh Hắc Diệu', tao: () => makeBeast('kyBinh'), co: 1.4, cach: 1.6 },
    { ten: 'Thủ lĩnh Hắc Diệu', tao: () => makeBeast('trieuDa'), co: 1.4, cach: 1.6 },
    { ten: 'VARN-9', tao: () => makeBeast('maVien'), co: 1.4, cach: 1.6 },
  ],
  giacDa: [
    { ten: 'Người máy hoang', tao: () => makeSoldier('linhNgo') },
    { ten: 'Người máy hoang súng', tao: () => makeSoldier('noNgo') },
    { ten: 'Săn trộm', tao: () => makeSoldier('linhLuong') },
    { ten: 'Săn trộm súng', tao: () => makeSoldier('noLuong') },
    { ten: 'Phái Bão', tao: () => makeSoldier('linhDuong') },
    { ten: 'Phái Bão giáp', tao: () => makeSoldier('giapDuong') },
    { ten: 'Hải tặc biển', tao: () => makeSoldier('linhNamHan') },
    { ten: 'Hải tặc xạ thủ', tao: () => makeSoldier('cungNamHan') },
    { ten: 'Hải tặc giáp nặng', tao: () => makeSoldier('riuNamHan') },
    { ten: 'Tàn quân Hắc Diệu', tao: () => makeSoldier('linhTong') },
    { ten: 'Tàn quân súng', tao: () => makeSoldier('noTong') },
    { ten: 'Trùm Núi Nưa', tao: () => makeBeast('lucDan'), co: 1.4, cach: 1.6 },
    { ten: 'Trùm Dạ Trạch', tao: () => makeBeast('tranBaTien'), co: 1.4, cach: 1.6 },
    { ten: 'Trùm Núi Vệ', tao: () => makeBeast('duongTuHuc'), co: 1.4, cach: 1.6 },
    { ten: 'Trùm Bạch Đằng', tao: () => makeBeast('hoangThao'), co: 1.4, cach: 1.6 },
    { ten: 'Trùm Như Nguyệt', tao: () => makeBeast('quachQuy'), co: 1.4, cach: 1.6 },
  ],
  quanTa: [
    { ten: 'Lính khiên bậc 0', tao: () => makeSoldier('giao', 0) },
    { ten: 'Lính khiên bậc 3', tao: () => makeSoldier('giao', 3) },
    { ten: 'Xạ thủ bậc 0', tao: () => makeSoldier('cung', 0) },
    { ten: 'Xạ thủ bậc 3', tao: () => makeSoldier('cung', 3) },
    { ten: 'Pháo thủ bậc 0', tao: () => makeSoldier('no', 0) },
    { ten: 'Pháo thủ bậc 3', tao: () => makeSoldier('no', 3) },
    { ten: 'Dân quân', tao: () => makeSoldier('nghiaBinh') },
    { ten: 'Cỗ máy bốn chân bậc 0', tao: () => makeBeast('voi', 0), co: 1.5, cach: 1.5 },
    { ten: 'Cỗ máy bốn chân bậc 1', tao: () => makeBeast('voi', 1), co: 1.5, cach: 1.5 },
    { ten: 'Cỗ máy bốn chân bậc 2', tao: () => makeBeast('voi', 2), co: 1.6, cach: 1.5 },
    { ten: 'Cỗ máy bốn chân bậc 3', tao: () => makeBeast('voi', 3), co: 1.7, cach: 1.5 },
  ],
  linh: [
    { ten: 'Giáo binh bậc 2', tao: () => makeSoldier('giao', 2) },
    { ten: 'Giáo binh bậc 3', tao: () => makeSoldier('giao', 3) },
    { ten: 'Cung thủ bậc 0', tao: () => makeSoldier('cung', 0) },
    { ten: 'Cung thủ bậc 2', tao: () => makeSoldier('cung', 2) },
    { ten: 'Cung thủ bậc 3', tao: () => makeSoldier('cung', 3) },
    { ten: 'Giặc Ân cầm qua', tao: () => makeSoldier('giaoAn') },
    { ten: 'Giặc Ân cầm cung', tao: () => makeSoldier('cungAn') },
    { ten: 'Phó tướng Ân', tao: () => makeSoldier('phoTuong') },
    { ten: 'Lính Triệu', tao: () => makeSoldier('linhTrieu') },
    { ten: 'Lính nỏ Triệu', tao: () => makeSoldier('noTrieu') },
    { ten: 'Lính nỏ (bậc 2)', tao: () => makeSoldier('no', 2) },
    { ten: 'Lính nỏ bậc 3', tao: () => makeSoldier('no', 3) },
    { ten: 'Lính thủy Triệu', tao: () => makeSoldier('linhThuy') },
    { ten: 'Cung thuyền Triệu', tao: () => makeSoldier('cungThuyen') },
    { ten: 'Lính rìu giáp mây', tao: () => makeSoldier('linhRiu') },
    { ten: 'Tướng thủy binh Triệu', tao: () => makeSoldier('tuongThuy'), co: 0.9, cach: 0.85 },
    { ten: 'Lính kích Hán', tao: () => makeSoldier('linhHan') },
    { ten: 'Nỏ thủ Hán', tao: () => makeSoldier('noHan') },
    { ten: 'Giáp sĩ Hán', tao: () => makeSoldier('giapHan') },
    { ten: 'Lính giáo Ngô', tao: () => makeSoldier('linhNgo') },
    { ten: 'Nỏ thủ Ngô', tao: () => makeSoldier('noNgo') },
    { ten: 'Giáp sĩ Ngô', tao: () => makeSoldier('giapNgo') },
    { ten: 'Lính khiên Lương', tao: () => makeSoldier('linhLuong') },
    { ten: 'Nỏ thủ Lương', tao: () => makeSoldier('noLuong') },
    { ten: 'Giáp sĩ Lương', tao: () => makeSoldier('giapLuong') },
    { ten: 'Lính giáo Đường', tao: () => makeSoldier('linhDuong') },
    { ten: 'Nỏ thủ Đường', tao: () => makeSoldier('noDuong') },
    { ten: 'Giáp sĩ Đường', tao: () => makeSoldier('giapDuong') },
    { ten: 'Lính thủy Nam Hán', tao: () => makeSoldier('linhNamHan') },
    { ten: 'Cung thuyền Nam Hán', tao: () => makeSoldier('cungNamHan') },
    { ten: 'Lính rìu Nam Hán', tao: () => makeSoldier('riuNamHan') },
    { ten: 'Lính thương Tống', tao: () => makeSoldier('linhTong') },
    { ten: 'Nỏ thủ Tống', tao: () => makeSoldier('noTong') },
    { ten: 'Giáp sĩ Tống', tao: () => makeSoldier('giapTong') },
    { ten: 'Nghĩa binh', tao: () => makeSoldier('nghiaBinh') },
    { ten: 'Tô Định', tao: () => makeSoldier('toDinh'), co: 0.9, cach: 0.85 },
    { ten: 'Tô Định bỏ chạy', tao: boChay(() => makeSoldier('toDinh')), co: 0.9, cach: 0.85 },
  ],
  thu: [
    { ten: 'Voi chiến bậc 0', tao: () => makeBeast('voi', 0), co: 1.5, cach: 1.5 },
    { ten: 'Voi chiến bậc 2', tao: () => makeBeast('voi', 2), co: 1.6, cach: 1.5 },
    { ten: 'Voi chiến bậc 3', tao: () => makeBeast('voi', 3), co: 1.7, cach: 1.5 },
    { ten: 'Chiến xa', tao: () => makeBeast('chienXa'), co: 1.3, cach: 1.6 },
    { ten: 'Đại tướng Ân', tao: () => makeBeast('daiTuong'), co: 1.4, cach: 1.6 },
    { ten: 'Kỵ binh Triệu', tao: () => makeBeast('kyBinh'), co: 1.4, cach: 1.3 },
    { ten: 'Triệu Đà', tao: () => makeBeast('trieuDa'), co: 1.4, cach: 1.3 },
    { ten: 'Mã Viện', tao: () => makeBeast('maVien'), co: 1.5, cach: 1.4 },
    { ten: 'Lục Dận', tao: () => makeBeast('lucDan'), co: 1.5, cach: 1.4 },
    { ten: 'Trần Bá Tiên', tao: () => makeBeast('tranBaTien'), co: 1.5, cach: 1.4 },
    { ten: 'Dương Tư Húc', tao: () => makeBeast('duongTuHuc'), co: 1.5, cach: 1.4 },
    { ten: 'Lưu Hoằng Tháo', tao: () => makeBeast('hoangThao'), co: 1.5, cach: 1.4 },
    { ten: 'Quách Quỳ', tao: () => makeBeast('quachQuy'), co: 1.5, cach: 1.4 },
    { ten: 'Hổ tinh', tao: () => makeBeast('hoTinh'), co: 1.0, cach: 1.3 },
    { ten: 'Gà trắng', tao: () => makeBeast('gaTrang'), co: 1.3, cach: 1.3 },
    { ten: 'Rùa Vàng', tao: () => makeRuaVang(), co: 0.9, cach: 1.7 },
    { ten: 'Ngựa vua (An Dương Vương, Mị Châu)', tao: () => makeRoyalHorse(), co: 1.5, cach: 1.6 },
  ],
  // Quái dã ngoại (map dã ngoại): node scripts/chup-nhan-vat.mjs daNgoai
  daNgoai: [
    { ten: 'Lợn rừng', tao: () => makeBeast('lonRung'), co: 0.8, cach: 1.2 },
    { ten: 'Báo gấm', tao: () => makeBeast('baoGam'), co: 1.0, cach: 1.3 },
    { ten: 'Gấu ngựa', tao: () => makeBeast('gauNgua'), co: 1.0, cach: 1.2 },
    { ten: 'Voi rừng', tao: () => makeBeast('voiRung'), co: 1.5, cach: 1.5 },
    { ten: 'Trâu rừng', tao: () => makeBeast('trauRung'), co: 1.1, cach: 1.4 },
    { ten: 'Trăn gấm', tao: () => makeMonster('tranGam'), co: 1.0, cach: 1.3 },
    { ten: 'Sói đỏ', tao: () => makeBeast('soiDo'), co: 0.8, cach: 1.1 },
    { ten: 'Tê giác', tao: () => makeBeast('teGiac'), co: 1.1, cach: 1.4 },
    { ten: 'Rái cá', tao: () => makeBeast('raiCa'), co: 0.7, cach: 1.0 },
    { ten: 'Rùa biển', tao: () => makeBeast('ruaBien'), co: 0.9, cach: 1.8 },
    { ten: 'Nai rừng', tao: () => makeBeast('naiRung'), co: 1.0, cach: 1.2 },
    { ten: 'Bò tót', tao: () => makeBeast('boTot'), co: 1.1, cach: 1.4 },
    { ten: 'Rắn hổ mang chúa', tao: () => makeMonster('ranHo'), co: 1.0, cach: 1.1 },
    { ten: 'Cua đá', tao: () => makeMonster('cuaDa'), co: 0.9, cach: 1.3 },
  ],
  quai: [
    { ten: 'Tôm binh', tao: () => makeMonster('tomBinh'), co: 0.9 },
    { ten: 'Cá phun nước', tao: () => makeMonster('caPhun') },
    { ten: 'Cá sấu', tao: () => makeMonster('caSau'), co: 0.9, cach: 1.3 },
    { ten: 'Thuồng luồng', tao: () => makeMonster('thuongLuong'), co: 1.2, cach: 1.2 },
    { ten: 'Chằn tinh', tao: () => makeMonster('chanTinh'), co: 1.2, cach: 1.2 },
  { ten: 'Đại bàng tinh', tao: () => makeMonster('daiBang'), co: 1.2, cach: 1.4 },
  { ten: 'Ngư tinh', tao: () => makeMonster('nguTinh'), co: 0.9, cach: 1.6 },
  { ten: 'Hồ ly chín đuôi', tao: () => makeMonster('hoLy'), co: 0.9, cach: 1.4 },
  { ten: 'Bóng hồ ly', tao: () => makeMonster('bongHo'), co: 0.9, cach: 1.4 },
  { ten: 'Mộc tinh', tao: () => makeMonster('mocTinh'), co: 1.8, cach: 1.6 },
    { ten: 'Quỷ núi', tao: () => makeMonster('quyNui'), co: 1.0, cach: 0.9 },
    { ten: 'Ma trơi', tao: () => makeMonster('maTroi') },
  ],
  hao: [
    { ten: 'Phù Đổng Thiên Vương: mặt trời lửa', tao: () => makeGiong('trangSi', { bamboo: true, glow: true, onFoot: true }), co: 1.6, cach: 1.25 },
    { ten: 'Sơn Tinh: núi mây', tao: () => makeSonTinh({ glow: true }), co: 1.4, cach: 1.2 },
    { ten: 'An Dương Vương: mai Rùa Vàng', tao: () => makeAnDuong({ crossbow: true, glow: true }), co: 1.4, cach: 1.2 },
    { ten: 'Cao Lỗ: vòng tên nỏ', tao: () => makeCaoLo({ glow: true }), co: 1.4, cach: 1.2 },
    { ten: 'Trưng Trắc: trống đồng đỏ', tao: () => makeTrungTrac({ glow: true, onFoot: true }), co: 1.6, cach: 1.25 },
    { ten: 'Trưng Nhị: trống đồng vàng', tao: () => makeTrungNhi({ glow: true, onFoot: true }), co: 1.6, cach: 1.25 },
    { ten: 'Trưng Trắc cưỡi voi (hiển linh)', tao: () => makeTrungTrac({ glow: true }), co: 2.3, cach: 2.1 },
    { ten: 'Lê Chân: búp lá', tao: () => makeNuTuong('leChan', { glow: true }), co: 1.75, cach: 1.15, cot: NU_COT.slice(0, 1) },
    { ten: 'Bát Nàn: búp lá', tao: () => makeNuTuong('batNan', { glow: true }), co: 1.75, cach: 1.15, cot: NU_COT.slice(0, 1) },
  ],
  tuong: [
    { ten: 'Gióng lên ba', tao: () => makeGiong('be'), co: 0.7 },
    { ten: 'Gióng thiếu niên', tao: () => makeGiong('thieuNien'), co: 0.9 },
    { ten: 'Tráng sĩ Gióng (roi sắt)', tao: () => makeGiong('trangSi'), co: 1.9, cach: 1.7 },
    { ten: 'Tráng sĩ Gióng (tre, hiển linh)', tao: () => makeGiong('trangSi', { bamboo: true, glow: true }), co: 2.1, cach: 1.7 },
    { ten: 'Sơn Tinh', tao: () => makeSonTinh(), co: 1.3, cach: 1.1 },
    { ten: 'Sơn Tinh trên mỏm đá', tao: () => makeSonTinh({ rock: true }), co: 1.4, cach: 1.3 },
    { ten: 'Thủy Tinh', tao: () => makeThuyTinh(), co: 1.3, cach: 1.2 },
    { ten: 'An Dương Vương (nỏ thần)', tao: () => makeAnDuong({ crossbow: true }), co: 1.3, cach: 1.1 },
    { ten: 'An Dương Vương (rìu)', tao: () => makeAnDuong(), co: 1.3, cach: 1.1 },
    { ten: 'Cao Lỗ (nỏ liên châu)', tao: () => makeCaoLo(), co: 1.25, cach: 1.1 },
    { ten: 'Cao Lỗ (hiển linh)', tao: () => makeCaoLo({ glow: true }), co: 1.3, cach: 1.1 },
    { ten: 'Trưng Trắc', tao: () => makeTrungTrac(), co: 2.3, cach: 2.1 },
    { ten: 'Trưng Nhị', tao: () => makeTrungNhi(), co: 2.3, cach: 2.1 },
    { ten: 'Trưng Trắc (hiển linh)', tao: () => makeTrungTrac({ glow: true }), co: 2.3, cach: 2.1 },
    { ten: 'Lạc tướng đứng chầu (sân Điện)', tao: () => makeLacTuong(), co: 1.25, cach: 1.1 },
    { ten: 'Gióng đứng chầu (sân Điện, hiển linh)', tao: () => makeGiong('trangSi', { bamboo: true, glow: true, onFoot: true }), co: 1.6, cach: 1.25 },
    { ten: 'Lê Chân (nỏ sau lưng, kiếm ngắn)', tao: () => makeNuTuong('leChan'), co: 1.9, cach: 1.15, cao: 300, cot: NU_COT },
    { ten: 'Thánh Thiên (cung, bao tên sau lưng)', tao: () => makeNuTuong('thanhThien'), co: 1.9, cach: 1.15, cao: 300, cot: NU_COT },
    { ten: 'Bát Nàn (giáo)', tao: () => makeNuTuong('batNan'), co: 1.9, cach: 1.15, cao: 300, cot: NU_COT },
    { ten: 'Phùng Thị Chính (địu con, gươm)', tao: () => makeNuTuong('phungThiChinh'), co: 1.9, cach: 1.15, cao: 300, cot: NU_COT },
    { ten: 'Phùng Thị Chính (hiển linh)', tao: () => makeNuTuong('phungThiChinh', { glow: true }), co: 1.75, cach: 1.15, cot: NU_COT.slice(0, 3) },
    {
      ten: 'Bốn nữ tướng nhìn sau lưng (đứng)',
      tao: motHang(NU_IDS.map((k) => () => makeNuTuong(k)), 1.1, Math.PI),
      xoay: Math.PI,
      co: 1.75,
      cach: 1.3,
      cot: [NU_COT[0]],
    },
    {
      ten: 'Bốn nữ tướng nhìn sau lưng (phất cờ)',
      tao: motHang(NU_IDS.map((k) => () => makeNuTuong(k)), 1.1, Math.PI),
      xoay: Math.PI,
      co: 1.9,
      cach: 1.5,
      cao: 300,
      cot: [NU_COT[6]],
    },
    {
      ten: 'So cỡ: Trưng Trắc, Trưng Nhị đứng chầu (1,3), Lê Chân, Thánh Thiên, Bát Nàn, Phùng Thị Chính (1,22)',
      tao: motHang([() => makeTrungTrac({ onFoot: true }), () => makeTrungNhi({ onFoot: true }), ...NU_IDS.map((k) => () => makeNuTuong(k))], 0.95),
      co: 1.75,
      cach: 1.6,
      cot: MOT_COT,
    },
  ],
  ky_nang: [
    { ten: 'Kỹ năng (cột: 0, 0,1 … 1)', tao: () => makeGiong('trangSi'), co: 1.9, cach: 1.7 },
    { ten: 'Sơn Tinh dời non', tao: () => makeSonTinh(), co: 1.3, cach: 1.1 },
    { ten: 'Thủy Tinh hô mưa', tao: () => makeThuyTinh(), co: 1.3, cach: 1.2 },
    { ten: 'An Dương Vương nỏ thần', tao: () => makeAnDuong({ crossbow: true }), co: 1.3, cach: 1.1 },
    { ten: 'Cao Lỗ nỏ liên châu', tao: () => makeCaoLo(), co: 1.3, cach: 1.1 },
    { ten: 'Cao Lỗ lệnh bắn (thổi tù và)', tao: theoCot(() => makeCaoLo(), 'horn'), co: 1.3, cach: 1.1 },
    { ten: 'Cao Lỗ thắng trận', tao: theoCot(() => makeCaoLo(), 'win'), co: 1.3, cach: 1.1 },
    { ten: 'Trưng Trắc voi xung trận', tao: () => makeTrungTrac(), co: 2.4, cach: 2.1 },
    { ten: 'Trưng Nhị hiệu triệu', tao: () => makeTrungNhi(), co: 2.6, cach: 2.1 },
    { ten: 'Trưng Trắc thắng trận', tao: theoCot(() => makeTrungTrac(), 'win'), co: 2.4, cach: 2.1 },
    { ten: 'Trưng Nhị thắng trận', tao: theoCot(() => makeTrungNhi(), 'win'), co: 2.6, cach: 2.1 },
    { ten: 'Mã Viện lệnh nỏ', tao: () => makeBeast('maVien'), co: 1.6, cach: 1.4 },
    { ten: 'Nữ tướng phất cờ (Lê Chân; cột là đồng hồ, giây)', tao: () => makeNuTuong('leChan'), co: 1.95, cach: 1.15, cao: 300 },
    { ten: 'Nữ tướng thắng trận (Phùng Thị Chính)', tao: theoCot(() => makeNuTuong('phungThiChinh'), 'win'), co: 1.95, cach: 1.15, cao: 300 },
    { ten: 'Người đánh trống', tao: () => makeDrummer(), co: 0.9, cach: 1.1 },
  ],
  thuyen: [
    { ten: 'Chiến hạm Vô Cực', tao: () => makeLauThuyen(), co: 2.3, cach: 4.3, cao: 300, nuoc: true, xoay: 1.67, cot: LAU_THUYEN },
    { ten: 'Chiến hạm Vô Cực (mạn bên kia)', tao: () => makeLauThuyen(), co: 2.3, cach: 4.3, cao: 300, nuoc: true, xoay: 1.67 + Math.PI, cot: LAU_THUYEN.slice(5, 8) },
    { ten: 'Xuồng Hắc Diệu', tao: () => makeEnemyBoat(), co: 1.0, cach: 2.2, cao: 300, nuoc: true, xoay: 1.67, cot: MOT_COT },
    { ten: 'Xuồng Vô Cực', tao: () => makeEnemyBoat('han'), co: 1.0, cach: 2.2, cao: 300, nuoc: true, xoay: 1.67, cot: MOT_COT },
    { ten: 'So cỡ ở kinh đô: lâu thuyền (1), thuyền chở lính Hán (0,9), nỏ thủ Hán (0,8)', tao: soCo, co: 2.3, cach: 6, cao: 300, nuoc: true, xoay: 1.67, cot: MOT_COT },
  ],
  dan: [
    { ten: 'Nông dân', tao: () => makeWorker('nong') },
    { ten: 'Thương nhân', tao: () => makeWorker('buon') },
    { ten: 'Thợ đá', tao: () => makeWorker('thoDa') },
    { ten: 'Thợ rèn', tao: () => makeWorker('thoRen') },
    { ten: 'Thợ xẻ', tao: () => makeWorker('thoXe') },
    { ten: 'Thợ mộc', tao: () => makeWorker('thoMoc') },
    { ten: 'Ngư dân', tao: () => makeWorker('nguDan') },
    { ten: 'Lang y giã thuốc', tao: () => makeWorker('langY') },
    { ten: 'Người hái thuốc', tao: () => makeWorker('haiThuoc') },
    { ten: 'Người giữ kho', tao: () => makeWorker('giuKho') },
    { ten: 'Phụ nữ', tao: () => makeWorker('phuNu') },
    { ten: 'Phụ nữ ngồi gói bánh', tao: () => makeWorker('phuNu', true) },
    { ten: 'Lạc hầu', tao: () => makeWorker('lacHau') },
    { ten: 'Lính gác', tao: () => makeWorker('linhGac') },
    { ten: 'Người lái đò', tao: () => makeRower() },
  ],
  ganh: [
    { ten: 'Nông dân gánh thóc', tao: () => ganhNguoi('nong', 'thoc'), cot: GANH },
    { ten: 'Thợ đá gánh đá', tao: () => ganhNguoi('thoDa', 'da'), cot: GANH },
    { ten: 'Thợ mộc vác bó gỗ', tao: () => ganhNguoi('thoMoc', 'go'), cot: GANH },
    { ten: 'Thợ vác bó tre (công trình đang xây)', tao: () => ganhNguoi('thoMoc', 'tre'), cot: GANH },
    { ten: 'Thợ đá vác sắt (công trình đang xây)', tao: () => ganhNguoi('thoDa', 'sat'), cot: GANH },
    { ten: 'Người bếp gùi nguyên liệu Tết', tao: () => ganhNguoi('phuNu', 'gui'), cot: GANH },
    { ten: 'Người bếp đội mâm bánh', tao: () => ganhNguoi('phuNu', 'mam'), cot: GANH },
    { ten: 'Người hái thuốc gùi lá về', tao: () => ganhNguoi('haiThuoc', 'thuoc'), cot: GANH },
  ],
  tuongDa: [
    { ten: 'Bà Triệu cưỡi voi trắng một ngà', tao: () => makeBaTrieu(), co: 2.3, cach: 2.1 },
    { ten: 'Bà Triệu chém cá kình', tao: () => makeBaTrieu(), co: 2.4, cach: 2.1, cot: CHEM_COT },
    { ten: 'Bà Triệu thắng trận', tao: theoCot(() => makeBaTrieu(), 'win'), co: 2.4, cach: 2.1, cot: CHEM_COT },
    { ten: 'Bà Triệu đứng chầu (sân Điện)', tao: () => makeBaTrieu({ onFoot: true }), co: 1.6, cach: 1.25 },
    { ten: 'Bà Triệu (đủ bộ Núi Nưa)', tao: () => makeBaTrieu({ anh: true }), co: 2.3, cach: 2.1, cot: ANH_COT },
    { ten: 'Triệu Quang Phục', tao: () => makeTrieuQuangPhuc(), co: 1.8, cach: 1.3 },
    { ten: 'Triệu Quang Phục ngày ẩn đêm ra', tao: () => makeTrieuQuangPhuc(), co: 1.8, cach: 1.3, cot: CHEM_COT },
    { ten: 'Triệu Quang Phục thắng trận', tao: theoCot(() => makeTrieuQuangPhuc(), 'win'), co: 1.8, cach: 1.3, cot: CHEM_COT },
    { ten: 'Triệu Quang Phục (đủ bộ Dạ Trạch)', tao: () => makeTrieuQuangPhuc({ anh: true }), co: 1.8, cach: 1.3, cot: ANH_COT },
    { ten: 'Mai Thúc Loan', tao: () => makeMaiThucLoan(), co: 1.9, cach: 1.4 },
    { ten: 'Mai Thúc Loan hắc đế dấy binh', tao: () => makeMaiThucLoan(), co: 1.9, cach: 1.4, cot: CHEM_COT },
    { ten: 'Mai Thúc Loan thắng trận', tao: theoCot(() => makeMaiThucLoan(), 'win'), co: 1.9, cach: 1.4, cot: CHEM_COT },
    { ten: 'Mai Thúc Loan (đủ bộ Vạn An)', tao: () => makeMaiThucLoan({ anh: true }), co: 1.9, cach: 1.4, cot: ANH_COT },
    { ten: 'Ngô Quyền cưỡi ngựa chiến', tao: () => makeNgoQuyen(), co: 2.3, cach: 2.1 },
    { ten: 'Ngô Quyền cọc Bạch Đằng', tao: () => makeNgoQuyen(), co: 2.4, cach: 2.1, cot: CHEM_COT },
    { ten: 'Ngô Quyền thắng trận', tao: theoCot(() => makeNgoQuyen(), 'win'), co: 2.4, cach: 2.1, cot: CHEM_COT },
    { ten: 'Ngô Quyền đứng chầu (sân Điện)', tao: () => makeNgoQuyen({ onFoot: true }), co: 1.8, cach: 1.3 },
    { ten: 'Ngô Quyền (đủ bộ Bạch Đằng)', tao: () => makeNgoQuyen({ anh: true }), co: 2.3, cach: 2.1, cot: ANH_COT },
    { ten: 'Lý Thường Kiệt', tao: () => makeLyThuongKiet(), co: 1.8, cach: 1.3 },
    { ten: 'Lý Thường Kiệt nam quốc sơn hà', tao: () => makeLyThuongKiet(), co: 1.8, cach: 1.3, cot: CHEM_COT },
    { ten: 'Lý Thường Kiệt thắng trận', tao: theoCot(() => makeLyThuongKiet(), 'win'), co: 1.8, cach: 1.3, cot: CHEM_COT },
    { ten: 'Lý Thường Kiệt (đủ bộ Như Nguyệt)', tao: () => makeLyThuongKiet({ anh: true }), co: 1.8, cach: 1.3, cot: ANH_COT },
  ],
  tuongTt: [
    { ten: 'Thạch Sanh', tao: () => makeTuongTt('thachSanh'), co: 1.8, cach: 1.3 },
    { ten: 'Thạch Sanh gảy đàn thần', tao: () => makeTuongTt('thachSanh'), co: 1.8, cach: 1.3, cot: CHEM_COT },
    { ten: 'Thạch Sanh thắng trận', tao: theoCot(() => makeTuongTt('thachSanh'), 'win'), co: 1.8, cach: 1.3, cot: CHEM_COT },
    { ten: 'Cô Tấm', tao: () => makeTuongTt('coTam'), co: 1.7, cach: 1.3 },
    { ten: 'Cô Tấm gọi chim vàng anh', tao: () => makeTuongTt('coTam'), co: 1.7, cach: 1.3, cot: CHEM_COT },
    { ten: 'Chử Đồng Tử', tao: () => makeTuongTt('chuDongTu'), co: 1.8, cach: 1.3 },
    { ten: 'Chử Đồng Tử gậy thần', tao: () => makeTuongTt('chuDongTu'), co: 1.8, cach: 1.3, cot: CHEM_COT },
    { ten: 'Mẫu Liễu Hạnh', tao: () => makeTuongTt('lieuHanh'), co: 1.7, cach: 1.3 },
    { ten: 'Mẫu Liễu Hạnh quạt tiên', tao: () => makeTuongTt('lieuHanh'), co: 1.7, cach: 1.3, cot: CHEM_COT },
    { ten: 'Lạc Long Quân', tao: () => makeTuongTt('lacLongQuan'), co: 1.9, cach: 1.4 },
    { ten: 'Lạc Long Quân diệt Ngư Tinh', tao: () => makeTuongTt('lacLongQuan'), co: 1.9, cach: 1.4, cot: CHEM_COT },
    { ten: 'Âu Cơ', tao: () => makeTuongTt('auCo'), co: 1.9, cach: 1.4 },
    { ten: 'Âu Cơ bọc trăm trứng', tao: () => makeTuongTt('auCo'), co: 1.9, cach: 1.4, cot: CHEM_COT },
    { ten: 'Lạc Long Quân (đủ bộ)', tao: () => makeTuongTt('lacLongQuan', { anh: true }), co: 1.9, cach: 1.4, cot: ANH_COT },
  ],
  // Miện lá các tướng nam cạnh nhau, chụp gần đầu: Lạc Long Quân (tướng, tượng ở đền), Vua Hùng (tượng ngồi ngai),
  // An Dương Vương, Sơn Tinh, Cao Lỗ, Ngô Quyền, Lý Thường Kiệt.
  mien: [
    {
      ten: 'Miện lá (trái sang phải): Lạc Long Quân, tượng Lạc Long Quân, Vua Hùng ngồi, An Dương Vương, Sơn Tinh, Cao Lỗ, Ngô Quyền, Lý Thường Kiệt',
      tao: lanLuot([() => makeTuongTt('lacLongQuan'), bakeLacLongQuan, bakeVuaHung, () => makeAnDuong(), () => makeSonTinh(), () => makeCaoLo(), () => makeNgoQuyen({ onFoot: true }), () => makeLyThuongKiet()]),
      co: 0.62,
      cach: 0.95,
      cao: 520,
      nhin: 1.55,
      cot: Array.from({ length: 8 }, (_, i) => [`${i + 1}`, { act: 'stand' }] as [string, Act]),
    },
    {
      ten: 'Lạc Long Quân: đứng, thủ, ra đòn, diệt Ngư Tinh, thắng',
      tao: () => makeTuongTt('lacLongQuan'),
      co: 0.95,
      cach: 1.25,
      cao: 520,
      nhin: 1.3,
      cot: [
        ['Đứng', { act: 'stand' }],
        ['Thủ', { act: 'fight' }],
        ['Ra đòn', { act: 'fight', strike: 0.12 }],
        ['Kỹ năng 0,35', { act: 'fight', skill: 0.35, time: 0.35 }],
        ['Kỹ năng 0,72', { act: 'fight', skill: 0.72, time: 0.72 }],
        ['Thắng', { act: 'win' }],
      ],
    },
  ],
  thanThu: [
    { ten: 'Chim Lạc (dáng lớn)', tao: () => makeThanThu('thuLac', 1), co: 2.0, cach: 2.2 },
    { ten: 'Chim Lạc (dáng thần)', tao: () => makeThanThu('thuLac', 2), co: 2.5, cach: 2.8 },
    { ten: 'Ngựa sắt (dáng thần)', tao: () => makeThanThu('thuNgua', 2), co: 2.0, cach: 1.9 },
    { ten: 'Gà chín cựa (dáng lớn)', tao: () => makeThanThu('thuGa', 1), co: 1.3, cach: 1.3 },
    { ten: 'Rùa Vàng (dáng thần)', tao: () => makeThanThu('thuRua', 2), co: 1.5, cach: 2.2 },
    { ten: 'Rồng (dáng thần)', tao: () => makeThanThu('thuRong', 2), co: 3.0, cach: 3.6 },
  ],
  // Riêng rồng, cách rộng cho nhìn ngang (`--huong 1.57` hay `-1.57`) khỏi chồng lên nhau.
  rong: [{ ten: 'Rồng (dáng thần)', tao: () => makeThanThu('thuRong', 2), co: 2.0, cach: 11, cao: 520 }],
  anh: [
    { ten: 'Tráng sĩ Gióng (roi sắt, đủ bộ Phù Đổng)', tao: () => makeGiong('trangSi', { anh: true }), co: 1.9, cach: 1.7, cot: ANH_COT },
    { ten: 'Sơn Tinh (đủ bộ Tản Viên)', tao: () => makeSonTinh({ anh: true }), co: 1.3, cach: 1.1, cot: ANH_COT },
    { ten: 'An Dương Vương (đủ bộ Cổ Loa)', tao: () => makeAnDuong({ crossbow: true, anh: true }), co: 1.3, cach: 1.1, cot: ANH_COT },
    { ten: 'Cao Lỗ (đủ bộ Cao Lỗ)', tao: () => makeCaoLo({ anh: true }), co: 1.25, cach: 1.1, cot: ANH_COT },
    { ten: 'Trưng Trắc (đủ bộ Trưng Trắc)', tao: () => makeTrungTrac({ anh: true }), co: 2.3, cach: 2.1, cot: ANH_COT },
    { ten: 'Trưng Nhị (đủ bộ Trưng Nhị)', tao: () => makeTrungNhi({ anh: true }), co: 2.3, cach: 2.1, cot: ANH_COT },
  ],
};

/** Nhóm `dan`: làm việc theo nghề ở vài thời điểm, rồi bước đi. */
const DAN: [string, Act][] = [
  ...[0, 0.15, 0.3, 0.45, 0.6].map((t): [string, Act] => [`Làm (t=${t})`, { act: 'stand', time: t }]),
  ['Đi (bước trái)', { act: 'walk', phase: -Math.PI / 2, stride: 0.45 }],
  ['Đi (giữa bước)', { act: 'walk', phase: 0, stride: 0.45 }],
  ['Đi (bước phải)', { act: 'walk', phase: Math.PI / 2, stride: 0.45 }],
];

/** Nhóm `ky_nang`: mỗi cột một mốc tiến trình kỹ năng (người đánh trống: nện tay trái, tay phải xen nhau). */
const KY_NANG: [string, Act][] = [0, 0.1, 0.2, 0.35, 0.5, 0.6, 0.7, 0.85, 1].map((k) => [`${k}`, { act: 'fight', skill: k, time: k }]);

const AZ = Math.PI / 4;
const EL = THREE.MathUtils.degToRad(38);

/** Chụp một nhóm: mỗi nhân vật một ảnh, các tư thế xếp thành hàng. Trả về dataURL và tên các cột. */
export function chup(nhom: string, huong = -0.6): { ten: string; anh: string; cot: string[] }[] {
  const list = NHOM[nhom];
  if (!list) throw new Error(`Không có nhóm ${nhom}. Có: ${Object.keys(NHOM).join(', ')}`);
  const canvas = document.createElement('canvas');
  document.body.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const right = new THREE.Vector3(Math.cos(AZ), 0, -Math.sin(AZ));
  const out: { ten: string; anh: string; cot: string[] }[] = [];
  for (const e of list) {
    const half = e.co ?? 0.8;
    const gap = e.cach ?? 0.75;
    const h = e.cao ?? 260;
    const cols = e.cot ?? (nhom === 'ky_nang' ? KY_NANG : nhom === 'dan' ? DAN : TU_THE);
    const w = Math.round(((Math.max(cols.length, 3) + 1) * gap * h) / (2 * half));
    renderer.setSize(w, h);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(C.sky);
    addSunLights(scene, 8, 2048);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshToonMaterial({ color: e.nuoc ? C.water[0] : C.grass[0] }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    cols.forEach(([, act], i) => {
      const g = e.tao();
      const k = i - (cols.length - 1) / 2;
      const beat = g.userData.beat as ((l: number, r: number) => void) | undefined;
      if (beat) beat(i % 2 ? 0.32 : -0.75, i % 2 ? -0.75 : 0.32);
      g.position.copy(right).multiplyScalar(k * gap);
      g.rotation.y = AZ + huong + (e.xoay ?? 0);
      (g.userData.pose as Poser | undefined)?.(act);
      // Ngã: phần vẽ trận ngả cả người ra sau.
      if (act.act === 'dead') {
        if (g.userData.fall === 'side') g.rotation.z = -(act.fall ?? 1) * 1.2;
        else if (g.userData.fall !== 'none') g.rotation.x = -(act.fall ?? 1) * 1.2;
      }
      scene.add(g);
    });
    const aspect = w / h;
    const cam = new THREE.OrthographicCamera(-half * aspect, half * aspect, half, -half, 0.1, 100);
    const target = new THREE.Vector3(0, e.nhin ?? half * 0.7, 0);
    cam.position.set(Math.cos(EL) * Math.sin(AZ), Math.sin(EL), Math.cos(EL) * Math.cos(AZ)).multiplyScalar(40).add(target);
    cam.lookAt(target);
    renderer.render(scene, cam);
    out.push({ ten: e.ten, anh: canvas.toDataURL('image/png'), cot: cols.map(([t]) => t) });
  }
  renderer.dispose();
  canvas.remove();
  return out;
}
