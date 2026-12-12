// Dân làng theo nghề, có khung xương (body.ts): mỗi nơi làm việc một kiểu ăn mặc, một dụng cụ và một động tác,
// để nhìn là biết ai làm gì. `userData.pose(act)` đặt động tác mỗi khung (world.ts gọi): đứng là làm việc theo nghề,
// đi là đi qua đi lại mang hàng. Người lái đò (`makeRower`) chèo khi thuyền đi.

import * as THREE from 'three';
import {
  GRIP_L,
  GRIP_R,
  HUMAN,
  beginPose,
  gripHands,
  hairCap,
  headband,
  humanBody,
  humanHead,
  lerp,
  walkCycle,
  type Human,
  type HumanRig,
} from './body';
import { apron, basket, buckle, bun, hairDown, helmet, hat, khan, necklace, sack, sash, stoneBlock, streamer, studs, yem } from './nanDo';
import { C } from './palette';
import { RigBuilder, skinRig, type Act, type Poser } from './rig';
import type { Parts } from './weapons';

/** Dân làng đông và nhỏ trên màn hình: bớt số mặt cho nhẹ máy (xem `ShapeBuilder.detail`). */
const DETAIL = 0.6;

export type Job = 'nong' | 'buon' | 'thoDa' | 'thoRen' | 'giuKho' | 'phuNu' | 'lacHau' | 'linhGac' | 'thoXe' | 'thoMoc' | 'nguDan' | 'langY' | 'haiThuoc';

interface Look {
  cloth: number;
  pattern?: boolean;
  /** Mặc áo che thân trên (thương nhân, thợ rèn, người giữ kho, phụ nữ, Lạc hầu); không có thì cởi trần. */
  shirt?: number;
  /** Váy dài thay cho khố. */
  skirt?: boolean;
  hair: 'nonLa' | 'khanXep' | 'khanTho' | 'tocBuiNu' | 'muBaoHo' | 'muLinh' | 'taiNghe';
  /** Quần dài (Đất Việt 2350: dân mặc quần, không còn chân trần). */
  legs?: number;
  headColor?: number;
  drumPlate?: boolean;
  crossStrap?: number;
  greaves?: number;
  wristband?: number;
  earrings?: number;
}

// Đất Việt 2350: dân thành phố mặc đồ bảo hộ, áo đồng phục, quần dài; thợ đội mũ bảo hộ, lính gác đội mũ trụ, cố vấn
// Sao Mai đeo tai nghe. Nón lá, khăn vấn, tóc búi giữ làm nét Việt.
const LOOKS: Record<Job, Look> = {
  nong: { cloth: 0x4f6a4a, pattern: false, shirt: 0x6f8f5a, hair: 'nonLa', legs: 0x3f4a3a },
  buon: { cloth: 0x2f3a5a, pattern: false, shirt: 0x4a5fa0, hair: 'khanXep', legs: 0x2f3440 },
  thoDa: { cloth: 0x8a5a2a, pattern: false, shirt: 0xd07a2a, hair: 'muBaoHo', headColor: 0xf2c230, wristband: 0x3a3f46, legs: 0x4a3f36 },
  thoRen: { cloth: 0x2f3439, pattern: false, shirt: 0x4a5058, hair: 'muBaoHo', headColor: 0x7d8b95, wristband: 0x2a2e33, legs: 0x2a2e33 },
  giuKho: { cloth: 0x3a4f6a, pattern: false, shirt: 0x8fb4d8, hair: 'khanTho', headColor: 0x3a4f6a, legs: 0x2f3a4a },
  phuNu: { cloth: 0xb04a6a, pattern: false, shirt: 0xd86a8a, skirt: true, hair: 'tocBuiNu', earrings: 0x7fe9ff },
  lacHau: { cloth: 0xdfe6ea, pattern: false, shirt: 0xf2f5f6, skirt: true, hair: 'taiNghe' },
  linhGac: { cloth: 0x4a5a3a, pattern: false, shirt: 0x5d6b45, hair: 'muLinh', headColor: 0x4a5a3a, greaves: 0x2f3439, wristband: 0x2f3439, legs: 0x3f4a32 },
  // Thợ xưởng mộc: đồ bảo hộ nâu, mũ bảo hộ cam; thợ xẻ kéo cưa của xưởng (tay không), thợ mộc cầm rìu.
  thoXe: { cloth: 0x5a4a3a, pattern: false, shirt: 0x8a6a46, hair: 'muBaoHo', headColor: 0xe8792b, wristband: 0x3a3f46, legs: 0x4a3f36 },
  thoMoc: { cloth: 0x5a4a3a, pattern: false, shirt: 0x9a7a52, hair: 'muBaoHo', headColor: 0xe8792b, wristband: 0x3a3f46, legs: 0x4a3f36 },
  // Ngư dân: nón lá, áo phao cam, quần lội nước xanh, cầm lưới, thùng cá bên hông.
  nguDan: { cloth: 0x2f5a6a, pattern: false, shirt: 0xe8792b, hair: 'nonLa', wristband: 0x2f3439, legs: 0x2f5a6a },
  // Y sĩ trạm y tế: áo blouse trắng dài, khăn xanh lá, cầm máy quét.
  langY: { cloth: 0xdfe6ea, pattern: false, shirt: 0xf2f5f6, skirt: true, hair: 'khanTho', headColor: 0x4f9a5a },
  // Người hái thuốc: nón lá, áo xanh lá, gùi sau lưng, dao phát lá.
  haiThuoc: { cloth: 0x3f5a3a, pattern: false, shirt: 0x5f8f4a, hair: 'nonLa', wristband: 0x2f3439, legs: 0x3f4a3a },
};

function hair(r: HumanRig, look: Look): void {
  hairCap(r, look.hair === 'khanXep' ? C.indigo : C.hair);
  switch (look.hair) {
    case 'nonLa': {
      // Nón lá truyền thống Lạc Việt đan lá cọ/tre hình chóp nhọn che nắng mưa, quai nón ôm hàm.
      hat(r, { kind: 'non', color: C.thatch, trim: 0xcfa560, r: 0.3, y: 0.885, h: 0.16, tilt: 0.08 });
      for (const s of [-1, 1]) streamer(r, { from: [s * 0.2, 0.86, 0.02], dir: [-s * 0.25, -1, 0.12], len: 0.17, width: 0.016, color: C.woodDark });
      break;
    }
    case 'khanXep': {
      // Khăn xếp quấn đầu chỉnh chu màu xanh chàm, hai lớp.
      khan(r, { color: C.indigo, roll: 0x5a75a8, rolls: 2 });
      break;
    }
    case 'khanTho': {
      // Khăn quấn đầu thợ đá / thủ kho nẹp gọn gàng, thắt nút sau gáy.
      khan(r, { color: look.headColor ?? 0x55504a, rolls: 1, knot: true, tails: 0.1 });
      break;
    }
    case 'tocBuiNu': {
      // Tóc búi cao quý phái của phụ nữ Lạc Việt, cài trâm đồng, đuôi tóc buông sau lưng.
      bun(r, { color: C.hair, at: [0, 0.975, -0.04], size: 0.1, pin: { color: C.bronzeLight, len: 0.32 } });
      hairDown(r, { color: C.hair, to: 0.5, width: 0.075 });
      break;
    }
    case 'muBaoHo': {
      // Mũ bảo hộ cứng có vành trước, sống mũ, đèn nhỏ trước trán.
      helmet(r, { color: look.headColor ?? 0xf2c230, rim: 0.82, lift: 0.01, band: 0x3a3f46, bandH: 0.02, ridge: look.headColor ?? 0xf2c230, brow: 0xfff2b0 });
      break;
    }
    case 'muLinh': {
      // Mũ trụ lính gác: vỏ cứng che gáy, kính che mắt sáng xanh trước trán.
      helmet(r, { color: look.headColor ?? 0x4a5a3a, rim: 0.8, band: 0x2f3439, bandH: 0.025, neck: 0.05, brow: 0x7fe9ff });
      break;
    }
    case 'taiNghe': {
      // Tóc ngắn, tai nghe một bên có cần mic, đèn nhỏ sáng xanh.
      headband(r, 0x3a3f46, 0.025);
      const h = r.on('head');
      h.plain.cyl(0.045, 0.045, 0.03, 0x3a3f46, 0.2, 0.78, 0, [0, 0, Math.PI / 2], 10);
      h.plain.cyl(0.006, 0.006, 0.14, 0x3a3f46, 0.17, 0.72, 0.08, [0.9, 0, 0.3], 4);
      h.glow.sphere(0.014, 0x7fe9ff, 0.13, 0.68, 0.14, [1, 1, 1], 5);
      break;
    }
  }
}

// Dụng cụ cầm tay phải, dựng từ chỗ tay nắm.

/** Cuốc thép: cán bọc cao su, lưỡi thép bản rộng. */
function hoe(s: Parts): void {
  s.plain.cyl(0.016, 0.016, 0.65, 0x3a3f46, 0, 0.2, 0, undefined, 6);
  s.plain.cyl(0.022, 0.022, 0.12, 0xf2c230, 0, 0.05, 0, undefined, 6);
  s.plain.box(0.15, 0.026, 0.16, C.thep, 0, 0.51, 0.08, [0.15, 0, 0]);
  s.plain.box(0.16, 0.02, 0.04, C.thepSang, 0, 0.49, 0.15, [0.15, 0, 0]);
}

/** Máy quét hàng cầm tay của thương nhân: thân sẫm, màn hình sáng. */
function scaleTool(s: Parts): void {
  s.plain.box(0.07, 0.16, 0.035, 0x2f3439, 0, 0.12, 0.02);
  s.glow.box(0.05, 0.08, 0.01, 0x7fe9ff, 0, 0.15, 0.04);
  s.glow.box(0.04, 0.01, 0.01, 0xff4fb8, 0, 0.05, 0.04);
}

/** Cuốc chim thép: lưỡi hai đầu nhọn, cán bọc vàng. */
function pick(s: Parts): void {
  s.plain.cyl(0.018, 0.018, 0.58, 0x3a3f46, 0, 0.18, 0, undefined, 6);
  s.plain.box(0.05, 0.05, 0.32, C.thep, 0, 0.46, 0.02);
  s.plain.cone(0.025, 0.09, C.thepSang, 0, 0.46, 0.21, [Math.PI / 2, 0, 0], 4);
  s.plain.cone(0.025, 0.09, C.thepSang, 0, 0.46, -0.17, [-Math.PI / 2, 0, 0], 4);
}

/** Búa rèn đầu thép, cán bọc cao su đỏ. */
function hammer(s: Parts): void {
  s.plain.cyl(0.018, 0.018, 0.4, 0x3a3f46, 0, 0.14, 0, undefined, 6);
  s.plain.cyl(0.022, 0.022, 0.12, 0xd04040, 0, 0.02, 0, undefined, 6);
  s.plain.box(0.1, 0.09, 0.14, C.thep, 0, 0.33, 0.02);
}

/** Rìu thép của thợ mộc: cán sợi tổng hợp, lưỡi thép sáng. */
function adze(s: Parts): void {
  s.plain.cyl(0.017, 0.02, 0.46, 0x3a3f46, 0, 0.17, 0, [0.12, 0, 0], 6);
  s.plain.box(0.04, 0.07, 0.05, 0xe8792b, 0, 0.4, 0.04);
  s.plain.box(0.025, 0.16, 0.13, C.thep, 0, 0.38, 0.12, [0.35, 0, 0]);
  s.plain.box(0.028, 0.14, 0.02, C.thepSang, 0, 0.34, 0.18, [0.35, 0, 0]);
}

/** Lưới của ngư dân: tay nắm dây, lưới chụm buông như cái nón úp, phao cam ở mép. */
function castNet(s: Parts): void {
  s.plain.cyl(0.012, 0.012, 0.12, 0x3a3f46, 0, 0.04, 0, undefined, 4);
  s.plain.cone(0.13, 0.36, 0x9fb8c0, 0, -0.12, 0.02, [Math.PI, 0, 0], 8);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    s.plain.sphere(0.014, 0xe8792b, Math.cos(a) * 0.12, -0.3, 0.02 + Math.sin(a) * 0.12, [1, 1, 1], 4);
  }
}

/** Máy tính bảng kiểm kê kho: khung sẫm, màn hình sáng. */
function inventoryTablet(s: Parts): void {
  s.plain.box(0.12, 0.17, 0.015, 0x2f3439, 0, 0.12, 0.02);
  s.glow.box(0.1, 0.14, 0.006, 0x7fe9ff, 0, 0.12, 0.03);
}

/** Gậy chỉ huy của cố vấn Sao Mai: thân trắng, đầu là quả cầu sáng xanh trong vòng thép. */
function royalStaff(s: Parts): void {
  s.plain.cyl(0.016, 0.016, 1.05, 0xeef1ee, 0, 0.22, 0, undefined, 6);
  s.plain.cyl(0.024, 0.024, 0.08, C.thep, 0, 0.7, 0, undefined, 8);
  s.glow.sphere(0.045, 0x7fe9ff, 0, 0.8, 0, [1, 1, 1], 8);
  s.plain.add(new THREE.TorusGeometry(0.07, 0.01, 4, 14), C.thep, 0, 0.8, 0);
}

/** Máy quét y tế của y sĩ: tay cầm trắng, đầu quét sáng xanh lá. */
function pestle(s: Parts): void {
  s.plain.cyl(0.02, 0.02, 0.16, 0xeef1ee, 0, 0.06, 0, undefined, 6);
  s.plain.box(0.08, 0.05, 0.03, 0xeef1ee, 0, 0.16, 0.02);
  s.glow.box(0.06, 0.012, 0.02, 0x7dff9a, 0, 0.16, 0.04);
}

/** Dao phát lá: cán cao su, lưỡi thép cong. */
function billhook(s: Parts): void {
  s.plain.cyl(0.017, 0.017, 0.2, 0x3a3f46, 0, 0.05, 0, undefined, 6);
  s.plain.box(0.016, 0.18, 0.05, C.thep, 0, 0.23, 0.02);
  s.plain.box(0.016, 0.05, 0.07, C.thep, 0, 0.31, 0.06, [0.5, 0, 0]);
}

/** Súng trường lính gác: thân sẫm, nòng dài, đèn ngắm xanh. */
function sungGac(s: Parts): void {
  s.plain.box(0.04, 0.6, 0.05, 0x2f3439, 0, 0.2, 0.02);
  s.plain.cyl(0.012, 0.012, 0.3, C.thep, 0, 0.62, 0.02, undefined, 5);
  s.plain.box(0.035, 0.1, 0.08, 0x2f3439, 0, 0.05, 0.05);
  s.glow.box(0.02, 0.02, 0.02, 0x7fe9ff, 0, 0.38, 0.06);
}

const TOOLS: Partial<Record<Job, (s: Parts) => void>> = {
  langY: pestle,
  haiThuoc: billhook,
  nong: hoe,
  buon: scaleTool,
  thoDa: pick,
  thoRen: hammer,
  thoMoc: adze,
  nguDan: castNet,
  giuKho: inventoryTablet,
  lacHau: royalStaff,
  linhGac: sungGac,
};

function drawWorker(r: HumanRig, job: Job, sitting: boolean): void {
  const look = LOOKS[job];
  humanBody(r, {
    cloth: look.cloth,
    pattern: look.pattern,
    long: look.skirt,
    top: look.shirt,
    sleeves: look.shirt,
    drumPlate: look.drumPlate,
    crossStrap: look.crossStrap,
    greaves: look.greaves,
    wristband: look.wristband,
    legs: look.legs,
  });
  humanHead(r, { earrings: look.earrings });
  hair(r, look);
  const tool = TOOLS[job];
  if (tool) r.local('hand', GRIP_R, null, tool);
  const chest = r.on('chest');

  // Đồ mang theo trên người và đạo cụ đặc trưng theo nghề.
  if (job === 'linhGac') {
    // Áo giáp chống đạn sẫm có dải đèn xanh trước ngực.
    yem(r, { color: 0x3a4430, top: 0.6, bottom: 0.3, half: 0.62, trim: 0x2f3439 });
    chest.glow.box(0.1, 0.012, 0.01, 0x7fe9ff, 0, 0.52, 0.13);
  }
  if (job === 'nong') {
    // Bình bầu hồ lô đựng nước đeo bên hông, dây vắt chéo.
    gourd(r, [-0.165, 0.38, 0.03]);
    sash(r, { color: 0x5a3720, side: 1, width: 0.022 });
  }
  if (job === 'buon') {
    const head = r.on('head').plain;
    // Thùng hàng nhựa đội trên đầu, nắp có dải đèn hồng.
    head.box(0.34, 0.12, 0.24, 0x4a5fa0, 0, 1.08, 0);
    head.box(0.36, 0.03, 0.26, 0x2f3439, 0, 1.15, 0);
    r.on('head').glow.box(0.3, 0.015, 0.01, 0xff4fb8, 0, 1.08, 0.125);
    // Túi đeo hông
    sack(r, { color: 0x2f3439, at: [0.165, 0.37, 0.03], size: [0.05, 0.055, 0.04], neck: 0.025, tie: 0xff4fb8, bone: 'hips' });
  }
  if (job === 'thoDa') {
    // Khối đá góc cạnh vác trên vai, áo phản quang có dải sáng.
    stoneBlock(r, { color: C.rock, dark: C.rockDark, at: [-0.22, 0.68, -0.02], size: [0.24, 0.17, 0.2], rot: [0, 0.2, 0.25] });
    yem(r, { color: 0xf2c230, top: 0.54, bottom: 0.27, half: 0.55, trim: 0xdfe6ea });
  }
  if (job === 'thoRen') {
    // Tạp dề da chống lửa có quai da, đinh đồng.
    yem(r, { color: 0x3a3f46, top: 0.6, bottom: 0.25, half: 0.6, trim: 0x2a2e33 });
    studs(r, { color: C.thep, at: [-0.08, 0.08].map((x): [number, number] => [x, 0.46]), thick: 0.012 });
    // Tay trái kẹp phôi đồng đỏ lửa rực sáng
    r.local('handL', GRIP_L, null, (s) => {
      s.plain.cyl(0.012, 0.012, 0.32, C.iron, 0, 0.1, 0, undefined, 4);
      s.plain.box(0.03, 0.06, 0.08, C.iron, 0, 0.25, 0.04);
      s.glow.box(0.045, 0.045, 0.1, C.fire, 0, 0.26, 0.1);
      s.glow.box(0.035, 0.035, 0.08, C.ember, 0, 0.26, 0.1);
    });
  }
  if (job === 'nguDan') {
    // Giỏ cá đan tre đeo bên hông trái, đuôi cá thò lên miệng giỏ, dây đeo chéo.
    basket(r, { color: 0xdfe6ea, dark: 0x9fb8c0, at: [-0.175, 0.31, 0.03], r0: 0.05, r1: 0.06, h: 0.15, bulge: 0.1, rim: 0x5aa6bc, bone: 'hips' });
    chest.plain.cone(0.03, 0.08, C.fish, -0.155, 0.42, 0.03, [0, 0, 0.3], 4);
    sash(r, { color: 0x5a3720, side: 1, width: 0.02 });
  }
  if (job === 'thoXe' || job === 'thoMoc') {
    // Yếm vải thô che bụi gỗ có viền da, đai lưng có ống mực (thợ mộc) hay túi đinh tre (thợ xẻ).
    yem(r, { color: 0xe8792b, top: 0.57, bottom: 0.27, half: 0.55, trim: 0xdfe6ea });
    if (job === 'thoMoc') {
      chest.plain.cyl(0.035, 0.035, 0.06, C.woodLight, 0.15, 0.38, 0.06, [0, 0, Math.PI / 2], 8);
      chest.plain.sphere(0.012, C.ink, 0.19, 0.38, 0.06);
    } else {
      sack(r, { color: C.thatch, at: [-0.155, 0.365, 0.05], size: [0.042, 0.055, 0.034], neck: 0.02, tie: C.woodDark, bone: 'hips' });
    }
  }
  if (job === 'giuKho') {
    // Bao gạo đầy cột miệng quàng sau lưng, máy đọc mã kẹp bên sườn trái.
    sack(r, { color: 0xdfe6ea, at: [0, 0.64, -0.2], size: [0.21, 0.15, 0.16], neck: 0.06, tie: 0x3a4f6a });
    chest.plain.box(0.05, 0.14, 0.03, 0x2f3439, -0.17, 0.45, 0.02, [0.3, 0, 0]);
  }
  if (job === 'phuNu') {
    if (!sitting) {
      // Gùi tre đan tinh tế sau lưng có hoa dại
      basket(r, { color: C.thatch, dark: C.thatchDark, at: [0, 0.55, -0.205], r0: 0.095, r1: 0.14, h: 0.32, bulge: 0.08, tilt: [0.15, 0, 0], band: C.red });
      chest.plain.sphere(0.03, C.red, -0.04, 0.72, -0.18);
      chest.plain.sphere(0.028, C.gold, 0.04, 0.73, -0.18);
      chest.plain.sphere(0.022, C.cream, 0, 0.75, -0.19);
    } else {
      // Khi ngồi gói bánh: mẹt tre và bánh chưng xanh vuông vức buộc lạt giang trước mặt
      chest.plain.cyl(0.24, 0.24, 0.025, C.thatch, 0, 0.25, 0.32, undefined, 12);
      chest.plain.box(0.15, 0.07, 0.15, 0x4f7f38, 0, 0.29, 0.32);
      chest.plain.box(0.155, 0.075, 0.02, C.cream, 0, 0.29, 0.32);
      chest.plain.box(0.02, 0.075, 0.155, C.cream, 0, 0.29, 0.32);
      chest.plain.box(0.2, 0.006, 0.1, 0x3d6828, -0.06, 0.265, 0.26, [0, 0.4, 0]);
    }
  }
  if (job === 'haiThuoc') {
    // Gùi tre sau lưng có bó lá thuốc thò lên miệng gùi.
    basket(r, { color: C.thatch, dark: C.thatchDark, at: [0, 0.55, -0.205], r0: 0.09, r1: 0.13, h: 0.3, bulge: 0.08, tilt: [0.15, 0, 0] });
    for (const [dx, dz] of [[-0.04, -0.17], [0.04, -0.19], [0, -0.22]] as const) chest.plain.sphere(0.04, 0x5f8f3a, dx, 0.72, dz, [1, 1.3, 0.6], 6);
  }
  if (job === 'langY') {
    // Túi cứu thương trắng có chữ thập xanh bên hông, ống nghe quàng cổ.
    sack(r, { color: 0xeef1ee, at: [0.165, 0.37, 0.03], size: [0.05, 0.06, 0.04], neck: 0.025, tie: 0x4f9a5a, bone: 'hips' });
    necklace(r, { color: 0x3a3f46, r: 0.08, y: 0.56, z: 0.05, tilt: 0.35, thick: 0.01 });
    chest.glow.box(0.05, 0.015, 0.01, 0x7dff9a, 0.09, 0.5, 0.12);
    chest.glow.box(0.015, 0.05, 0.01, 0x7dff9a, 0.09, 0.5, 0.12);
  }
  if (job === 'lacHau') {
    // Huy hiệu sáng trên ngực áo khoác trắng; dải xanh lam buông từ thắt lưng, khóa thép.
    chest.glow.sphere(0.022, 0x7fe9ff, 0.07, 0.52, 0.12, [1, 1, 0.4], 6);
    apron(r, { color: 0x3a6ea8, to: 0.12, half: 0.2 });
    buckle(r, { color: C.thep, w: 0.035, h: 0.03 });
  }
}

/** Bầu hồ lô: hai bầu tròn liền nhau, cuống gỗ (đeo bên hông, theo hông). */
function gourd(r: HumanRig, at: [number, number, number]): void {
  sack(r, { color: 0xcfa560, at, size: [0.05, 0.058, 0.05], neck: 0.05, tie: C.woodDark, bone: 'hips' });
}

/** Đồ mang trên người khi đứng hay đi: tay đỡ thúng trên đầu, vác đá trên vai, quàng bao thóc. */
function holdLoad(b: Human, job: Job, sw = 0): void {
  if (job === 'buon') b.armR.rotation.set(0, 0, 2.75);
  if (job === 'thoDa') b.armL.rotation.set(0, 0, -2.6);
  if (job === 'giuKho') {
    b.armL.rotation.set(-2.7, 0, -0.35);
    b.armR.rotation.set(-2.7, 0, 0.35);
  }
  if (job === 'phuNu' || job === 'haiThuoc') {
    // Hai tay nắm quai gùi.
    b.armL.rotation.set(-0.35 - 0.15 * sw, 0, -0.1);
    b.armR.rotation.set(-0.35 + 0.15 * sw, 0, 0.1);
  }
}

/**
 * Động tác theo nghề, theo đồng hồ `t`: nông dân cúi bổ cuốc, thợ đá giơ cuốc chim bổ đá, thợ rèn quai búa,
 * Lạc hầu và lính gác đứng nhìn quanh, người khác đứng nghỉ với đồ trên người.
 */
function work(b: Human, job: Job, t: number): void {
  switch (job) {
    case 'nong': {
      const u = 0.5 + 0.5 * Math.sin(t * 2);
      b.chest.rotation.x = 0.35 + 0.12 * u;
      b.armR.rotation.set(lerp(-2.2, -0.6, u), 0, 0.15);
      b.armL.rotation.set(lerp(-1.6, -0.7, u), 0.35, 0);
      b.hand.rotation.set(lerp(-0.4, 1.1, u), 0, 0);
      break;
    }
    case 'thoDa': {
      const u = Math.abs(Math.sin(t * 3));
      b.chest.rotation.x = lerp(-0.05, 0.3, u);
      b.armR.rotation.set(lerp(-2.8, -0.7, u), 0, 0.1);
      b.hand.rotation.set(lerp(-0.6, 1.4, u), 0, 0);
      break;
    }
    case 'thoXe': {
      // Kéo cưa xẻ: cúi người, hai tay nắm tay cưa đưa lên kéo xuống.
      const u = 0.5 + 0.5 * Math.sin(t * 3);
      b.chest.rotation.x = 0.3 + 0.15 * u;
      b.armR.rotation.set(lerp(-2.3, -1.2, u), 0, 0.12);
      b.armL.rotation.set(lerp(-2.3, -1.2, u), 0, -0.12);
      break;
    }
    case 'thoMoc': {
      // Đẽo rìu: cúi thấp, rìu giơ quá vai rồi bổ xuống thân gỗ trước chân.
      const u = Math.abs(Math.sin(t * 2.6));
      b.chest.rotation.x = lerp(0.15, 0.45, u);
      b.armR.rotation.set(lerp(-2.5, -0.5, u), 0, 0.1);
      b.hand.rotation.set(lerp(-0.5, 1.2, u), 0, 0);
      b.armL.rotation.set(-0.6, 0.3, 0);
      break;
    }
    case 'nguDan': {
      // Quăng chài: vặn người lấy đà, vung tay phải từ sau ra trước lên cao rồi buông, tay trái giữ dây.
      const u = 0.5 + 0.5 * Math.sin(t * 1.8);
      b.chest.rotation.set(lerp(0.2, -0.05, u), lerp(0.5, -0.35, u), 0);
      b.armR.rotation.set(lerp(0.7, -2.3, u), 0, lerp(0.5, 0.15, u));
      b.armL.rotation.set(-0.9, 0.2, -0.2);
      break;
    }
    case 'thoRen': {
      const u = Math.abs(Math.sin(t * 4.5));
      b.chest.rotation.x = 0.25;
      b.armR.rotation.set(lerp(-2.2, -0.9, u), 0, 0.1);
      b.hand.rotation.set(lerp(-0.3, 1.2, u), 0, 0);
      b.armL.rotation.set(-0.8, 0.3, 0);
      break;
    }
    case 'langY': {
      // Giã thuốc: hai tay cầm chày giã xuống cối trước chân.
      const u = Math.abs(Math.sin(t * 2.4));
      b.chest.rotation.x = lerp(0.1, 0.35, u);
      b.armR.rotation.set(lerp(-1.9, -0.9, u), 0, 0.15);
      b.armL.rotation.set(lerp(-1.9, -0.9, u), 0, -0.15);
      b.hand.rotation.set(lerp(0.9, 1.4, u), 0, 0);
      break;
    }
    case 'haiThuoc': {
      // Hái lá: cúi thấp, tay phải đưa dao quắm phát lá, tay trái vơ lá.
      const u = 0.5 + 0.5 * Math.sin(t * 2.2);
      b.chest.rotation.x = 0.55 + 0.1 * u;
      b.armR.rotation.set(lerp(-1.4, -0.6, u), 0, lerp(0.4, 0.1, u));
      b.armL.rotation.set(lerp(-0.7, -1.2, u), 0.2, -0.15);
      b.head.rotation.x = -0.2;
      break;
    }
    case 'lacHau':
    case 'linhGac':
      b.head.rotation.y = 0.4 * Math.sin(t * 0.6);
      b.hand.rotation.set(0.05, 0, -0.06);
      break;
    default:
      holdLoad(b, job);
      b.head.rotation.y = 0.2 * Math.sin(t * 0.5);
  }
}

function poseWorker(b: Human, job: Job, sitting: boolean, a: Act): void {
  const t = a.time ?? 0;
  beginPose(b, t);
  if (sitting) {
    // Ngồi xếp bằng trên chiếu: hông hạ thấp, hai ống chân bắt chéo trước bụng, hai tay gói bánh.
    b.hips.position.y -= 0.22;
    b.legL.rotation.order = b.legR.rotation.order = 'YXZ';
    b.legL.rotation.set(-1.45, 0.55, 0);
    b.legR.rotation.set(-1.45, -0.55, 0);
    b.armR.rotation.set(-0.95 + 0.15 * Math.sin(t * 3), -0.35, 0);
    b.armL.rotation.set(-0.95 + 0.15 * Math.sin(t * 3 + Math.PI), 0.35, 0);
    b.chest.rotation.x = 0.15;
  } else if (a.act === 'walk') {
    const sw = walkCycle(b, a.phase ?? 0, a.stride ?? 0.45);
    holdLoad(b, job, sw);
  } else work(b, job, t);
  gripHands(b);
}

/**
 * Một người dân làm nghề `job`, cao khoảng 1 ô. `sitting`: ngồi xếp bằng trên chiếu (thân hạ thấp,
 * hai ống chân bắt chéo trước bụng), không đeo gùi. Dân không đổ bóng (vẫn nhận bóng) cho nhẹ máy: kinh đô Điện 8 có
 * cả trăm dân, mỗi người không cắt theo khung nhìn nên lượt vẽ bóng nắng vẽ trọn cả trăm người mỗi khung. `shadow`:
 * vẫn đổ bóng, cho dân đi giữa bãi trống ngoài bãi chiến.
 */
export function makeWorker(job: Job, sitting = false, shadow = false): THREE.Group {
  const r = new RigBuilder(HUMAN, DETAIL);
  drawWorker(r, job, sitting);
  const { group, bones } = skinRig(r.build());
  if (!shadow) group.traverse((o) => (o.castShadow = false));
  const pose: Poser = (a) => poseWorker(bones, job, sitting, a);
  pose({ act: 'stand' });
  group.userData.pose = pose;
  group.userData.job = job;
  return group;
}

/**
 * Một người trong đoàn dân rút về núi ở Cấm Khê (màn 40, `syncRetreat` ở battlefield.ts): dân theo nghề (`ganh`: gánh
 * đòn gánh; `dat`: dắt con trâu đi ngay sau bằng dây thừng), hay trâu.
 */
export type DanRut = { job: Job; ganh?: boolean; dat?: boolean } | 'trau';

/** Đoàn dân rút, từ người đi đầu; lính gác đi cuối đoàn. Worker nặn sẵn dáng của đoàn (nanSan.ts). */
export const DAN_RUT: readonly DanRut[] = [
  { job: 'thoXe', ganh: true },
  { job: 'phuNu' },
  { job: 'nong', dat: true },
  'trau',
  { job: 'giuKho' },
  { job: 'phuNu' },
  { job: 'thoXe', ganh: true },
  { job: 'buon' },
  { job: 'nong', dat: true },
  'trau',
  { job: 'phuNu' },
  { job: 'linhGac' },
];

/** Người lái đò: khố đỏ hoa văn, hình xăm sóng nước, mũ lông chim 5 nhánh, mái chèo gỗ lớn chạm khắc. */
export function makeRower(): THREE.Group {
  const r = new RigBuilder(HUMAN, DETAIL);
  // Đất Việt 2350: người lái đò mặc áo phao cam, quần lội nước, đội nón lá, cầm sào sợi tổng hợp.
  humanBody(r, { cloth: 0x2f5a6a, pattern: false, top: 0xe8792b, sleeves: 0x2f5a6a, legs: 0x2f5a6a, wristband: 0x2f3439 });
  humanHead(r);
  hairCap(r);
  hat(r, { kind: 'non', color: C.thatch, trim: 0xcfa560, r: 0.3, y: 0.885, h: 0.16, tilt: 0.08 });
  r.local('hand', GRIP_R, null, (s) => {
    s.plain.cyl(0.018, 0.018, 1.05, 0x3a3f46, 0, 0.05, 0, undefined, 6);
    s.plain.box(0.022, 0.36, 0.14, 0xdfe6ea, 0, -0.4, 0);
    s.band.box(0.026, 0.16, 0.145, 0xe8792b, 0, -0.38, 0);
  });
  const { group, bones } = skinRig(r.build());
  const pose: Poser = (a) => {
    beginPose(bones, a.time);
    // Sào chéo trước người, đầu dưới chĩa ra sau mạn thuyền; chèo thì kéo sào từ trước ra sau.
    const k = a.act === 'walk' ? Math.sin(a.phase ?? 0) : 0;
    bones.chest.rotation.x = 0.15 + 0.12 * k;
    bones.armR.rotation.set(-0.9 + 0.35 * k, 0, 0.2);
    bones.armL.rotation.set(-1.2 + 0.35 * k, 0.6, 0);
    bones.hand.rotation.set(0.9 + 0.3 * k, 0, 0.3);
    gripHands(bones);
  };
  pose({ act: 'stand' });
  group.userData.pose = pose;
  return group;
}
