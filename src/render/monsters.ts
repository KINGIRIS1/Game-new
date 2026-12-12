// Thủy quái của Thủy Tinh và yêu tinh núi Thất Diệu, có khung xương (rig.ts): tôm binh, cá phun nước, cá sấu,
// thuồng luồng, quỷ núi, ma trơi. Gốc là mặt đất (mặt nước) dưới chân, mặt trước hướng +z.

import * as THREE from 'three';
import type { FighterKind } from '../game/battle';
import { beginPose, fallPose, gripHands, lerp, stance, strikeCurve, walkCycle, type Human, type HumanBone } from './body';
import { cayBody, cobraBody, crabBody, monsterBody, pythonBody, serpentBody } from './nanQuai';
import { foxBody, lacBody, whaleBody } from './nanThu';
import { C } from './palette';
import { RigBuilder, bakeRig, resetBones, shapeFor, skinRig, type Act, type BoneDef, type Bones, type Poser } from './rig';

type Defs = Record<string, BoneDef<string>>;
type Rig = RigBuilder<string>;
type B = Bones<string>;

const BASE: Defs = { base: { parent: null, at: [0, 0, 0] } };

// ---------- Tôm binh ----------

const SHRIMP: Defs = {
  ...BASE,
  tail0: { parent: 'base', at: [0, 0.1, -0.18] },
  tail1: { parent: 'tail0', at: [0, 0.4, -0.1] },
  chest: { parent: 'tail1', at: [0, 0.62, -0.02] },
  antL: { parent: 'chest', at: [-0.12, 1.02, 0.08] },
  antR: { parent: 'chest', at: [0.12, 1.02, 0.08] },
  arm: { parent: 'chest', at: [0.17, 0.78, 0.1] },
};

/** Tôm binh: đuôi cong đứng thẳng làm chân, xòe quạt đuôi, đầu có gai nhọn, mắt trên cuống, râu dài, cầm giáo đồng. */
function drawShrimp(r: Rig): void {
  monsterBody(r, 'tomBinh');
  const p = r.on('chest').plain;
  // Chân bơi nhỏ dưới ngực.
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) p.cyl(0.012, 0.012, 0.22, C.shrimpLight, s * 0.12, 0.58 - i * 0.08, 0.1, [0.4, 0, s * 0.6], 4);
  for (const [b, s] of [
    ['antL', -1],
    ['antR', 1],
  ] as const) {
    r.on(b).plain.cyl(0.01, 0.012, 0.9, C.shrimp, s * 0.12, 1.25, -0.1, [-0.6, 0, s * 0.35], 4);
  }
  // Càng phải cầm giáo đồng dựng đứng.
  const arm = r.on('arm').plain;
  arm.cyl(0.018, 0.018, 1.15, C.woodDark, 0.24, 0.62, 0.12, undefined, 5);
  arm.cone(0.05, 0.2, C.bronze, 0.24, 1.27, 0.12, undefined, 4);
}

/** Tôm nhún nhảy trên đuôi, râu đung đưa; thủ thì hạ giáo chĩa tới, đâm thì ngả cả mình tới. */
function poseShrimp(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  const sway = Math.sin(t * 2.5);
  b.antL.rotation.z = 0.1 * sway;
  b.antR.rotation.z = -0.1 * sway;
  if (a.act === 'walk') {
    const ph = a.phase ?? 0;
    b.base.position.y = 0.06 * Math.abs(Math.sin(ph));
    b.tail0.rotation.x = 0.15 * Math.sin(ph * 2);
    b.tail1.rotation.x = -0.18 * Math.sin(ph * 2);
    b.chest.rotation.z = 0.08 * Math.sin(ph);
    b.arm.rotation.x = 0.25;
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike);
    b.arm.rotation.x = lerp(1.1, 1.45, e);
    b.chest.rotation.x = lerp(0.05, 0.3, e);
    b.tail1.rotation.x = lerp(0, 0.12, e);
    b.base.position.z = 0.08 * e;
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    b.arm.rotation.x = -0.8 * f;
    b.chest.rotation.x = -0.4 * f;
  } else {
    b.chest.rotation.x = 0.04 * sway;
  }
}

// ---------- Cá phun nước ----------

const FISH: Defs = {
  ...BASE,
  body: { parent: 'base', at: [0, 0.25, 0] },
  finL: { parent: 'body', at: [-0.16, 0.55, 0.05] },
  finR: { parent: 'body', at: [0.16, 0.55, 0.05] },
  mouth: { parent: 'body', at: [0, 0.72, 0.17] },
};

/** Cá phun nước: con cá đứng trên đuôi, miệng tròn há to, vây xòe, mắt lồi. */
function drawFish(r: Rig): void {
  monsterBody(r, 'caPhun');
}

/** Cá nhảy trên đuôi, lắc mình, vây quạt; phun thì ngả ra sau lấy hơi rồi chúi tới, miệng phồng to. */
function poseFish(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  const flap = 0.25 * Math.sin(t * 9);
  b.finL.rotation.z = -flap;
  b.finR.rotation.z = flap;
  if (a.act === 'walk') {
    const ph = a.phase ?? 0;
    b.base.position.y = 0.1 * Math.abs(Math.sin(ph));
    b.body.rotation.z = 0.12 * Math.sin(ph);
    b.body.rotation.x = 0.12;
  } else if (a.act === 'fight') {
    const k = a.strike;
    const e = strikeCurve(k, 0.15, 0.3);
    // Trước khi phun (giữa hai đòn) ngả dần ra sau lấy hơi; phun thì chúi tới.
    b.body.rotation.x = k === undefined ? -0.12 - 0.04 * Math.sin(t * 3) : lerp(-0.15, 0.35, e);
    b.mouth.scale.setScalar(1 + 0.5 * e);
  } else if (a.act === 'dead') {
    b.body.rotation.x = -0.4 * (a.fall ?? 1);
  } else {
    b.body.rotation.z = 0.06 * Math.sin(t * 2);
  }
}

// ---------- Cá sấu ----------

const CROC: Defs = {
  ...BASE,
  body: { parent: 'base', at: [0, 0.3, 0] },
  head: { parent: 'body', at: [0, 0.32, 0.38] },
  jaw: { parent: 'head', at: [0, 0.24, 0.42] },
  qFL: { parent: 'body', at: [-0.2, 0.18, 0.3] },
  qFR: { parent: 'body', at: [0.2, 0.18, 0.3] },
  qBL: { parent: 'body', at: [-0.2, 0.18, -0.25] },
  qBR: { parent: 'body', at: [0.2, 0.18, -0.25] },
  tail: { parent: 'body', at: [0, 0.27, -0.38] },
  tail2: { parent: 'tail', at: [0, 0.25, -0.85] },
};

/** Cá sấu: mình dài sát đất, mõm dài răng trắng, hàm dưới há được, lưng có vảy gai, đuôi vuốt dài. */
function drawCroc(r: Rig): void {
  monsterBody(r, 'caSau');
  const h = r.on('head').plain;
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) h.cone(0.022, 0.07, C.cream, s * 0.1, 0.27, 0.5 + i * 0.1, [Math.PI, 0, 0], 4);
  const j = r.on('jaw').plain;
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) j.cone(0.018, 0.055, C.cream, s * 0.085, 0.29, 0.56 + i * 0.1, undefined, 4);
}

/** Cá sấu bò lắc mình, đuôi vẫy theo; thủ thì há hàm chờ, đớp thì chồm tới sập hàm, đuôi quất. */
function poseCroc(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  if (a.act === 'walk') {
    const ph = (a.phase ?? 0) * 0.8;
    const sw = Math.sin(ph);
    b.qFL.rotation.y = b.qBR.rotation.y = 0.5 * sw;
    b.qFR.rotation.y = b.qBL.rotation.y = 0.5 * sw;
    b.body.rotation.y = 0.1 * sw;
    b.head.rotation.y = -0.12 * sw;
    b.tail.rotation.y = -0.25 * Math.sin(ph - 0.6);
    b.tail2.rotation.y = -0.35 * Math.sin(ph - 1.2);
    b.jaw.rotation.x = 0.08;
  } else if (a.act === 'fight') {
    const k = a.strike;
    const e = strikeCurve(k, 0.2, 0.4);
    // Há hàm chờ; đớp: sập hàm nhanh rồi há lại dần.
    const open = k === undefined ? 0.4 + 0.05 * Math.sin(t * 4) : k < 0.12 ? lerp(0.6, 0, k / 0.12) : 0.4 * Math.min(1, (k - 0.12) / 0.6);
    b.jaw.rotation.x = open;
    b.head.rotation.x = -0.15 * e - 0.1;
    b.body.position.z = 0.15 * e;
    b.tail.rotation.y = 0.4 * Math.sin(Math.PI * Math.min(1, (k ?? 0) * 2)) + 0.1 * Math.sin(t * 2);
  } else if (a.act === 'dead') {
    b.jaw.rotation.x = 0.4 * (a.fall ?? 1);
  } else {
    b.tail.rotation.y = 0.15 * Math.sin(t * 1.5);
    b.jaw.rotation.x = 0.06 + 0.06 * Math.sin(t * 0.8);
  }
}

// ---------- Thuồng luồng ----------

/** Các khúc mình rắn từ đuôi lên cổ: x, y, z, bán kính. */
const SERPENT_BODY: [number, number, number, number][] = [
  [0, 0.18, -0.9, 0.2],
  [0.25, 0.22, -0.55, 0.23],
  [0.1, 0.3, -0.15, 0.25],
  [-0.15, 0.5, 0.1, 0.25],
  [-0.05, 0.85, 0.2, 0.24],
  [0.05, 1.2, 0.25, 0.22],
];
const SERPENT: Defs = {
  ...BASE,
  ...Object.fromEntries(
    SERPENT_BODY.map(([x, y, z], i) => [`s${i}`, { parent: i ? `s${i - 1}` : 'base', at: [x, y, z] as [number, number, number] }]),
  ),
  head: { parent: 's5', at: [0.05, 1.32, 0.3] },
};

/** Thuồng luồng: mình rắn uốn khúc ngóc đầu cao, râu dài, sừng đồng, vây lưng đỏ, mắt rực. */
function drawSerpent(r: Rig): void {
  serpentBody(r, SERPENT_BODY);
  SERPENT_BODY.forEach(([x, y, z, rr], i) => r.on(`s${i}`).plain.cone(0.06, 0.22, C.red, x, y + rr * 0.95 + 0.04, z - 0.05, [-0.4, 0, 0], 4));
  const h = r.on('head').plain;
  for (const s of [-1, 1]) {
    h.cone(0.04, 0.3, C.bronzeLight, 0.05 + s * 0.1, 1.64, 0.32, [-0.6, 0, s * 0.3], 5);
    h.cyl(0.012, 0.012, 0.6, C.cream, 0.05 + s * 0.14, 1.32, 0.78, [1.1, 0, s * 0.6], 4);
  }
}

/**
 * Chằn tinh (Trừ yêu, truyện Thạch Sanh): trăn tinh khổng lồ dùng khung, dáng thuồng luồng nhưng không sừng, không râu;
 * thân xanh lá úa, bụng vàng rêu, gai lưng sẫm như vảy sừng. Phóng to ở `battleView.ts`.
 */
function drawChanTinh(r: Rig): void {
  serpentBody(r, SERPENT_BODY, 'quai:chanTinh', { than: C.chanTinh, bung: C.chanTinhBung });
  // Gai lưng to, sẫm, hai hàng so le cho nhìn xa vẫn rõ; nanh dài trắng ngà chĩa xuống.
  SERPENT_BODY.forEach(([x, y, z, rr], i) => {
    const b = r.on(`s${i}`).plain;
    b.cone(0.09, 0.3, C.chanTinhDark, x, y + rr * 0.9 + 0.04, z - 0.04, [-0.55, 0, 0], 4);
    if (i < 5) for (const s of [-1, 1]) b.cone(0.05, 0.16, C.chanTinhDark, x + s * rr * 0.6, y + rr * 0.7, z - 0.1, [-0.6, 0, s * 0.7], 4);
  });
  const h = r.on('head').plain;
  for (const s of [-1, 1]) h.cone(0.036, 0.22, C.cream, 0.05 + s * 0.07, 1.25, 0.6, [Math.PI, 0, 0], 4);
}

// ---------- Đại bàng tinh (Trừ yêu) ----------

/** Khung đại bàng tinh: như chim Lạc (`LAC` ở `thanThu.ts`), thêm chân móng dưới bụng. */
const EAGLE: Defs = {
  ...BASE,
  qBody: { parent: 'base', at: [0, 0.9, 0] },
  qNeck: { parent: 'qBody', at: [0, 1.0, 0.26] },
  qHead: { parent: 'qNeck', at: [0, 1.34, 0.54] },
  qWingL: { parent: 'qBody', at: [-0.14, 1.0, 0.04] },
  qWingR: { parent: 'qBody', at: [0.14, 1.0, 0.04] },
  qWingL2: { parent: 'qWingL', at: [-0.64, 1.0, 0.04] },
  qWingR2: { parent: 'qWingR', at: [0.64, 1.0, 0.04] },
  qTail: { parent: 'qBody', at: [0, 0.92, -0.32] },
};

/**
 * Đại bàng tinh (truyện Thạch Sanh): nặn từ đất nặn chim Lạc (`lacBody`), lông nâu đen, ức nâu gỉ, đầu trắng ngà, mỏ
 * quặp vàng sẫm, móng vuốt; không mào. Phóng to ở `battleView.ts`.
 */
function drawDaiBang(r: Rig): void {
  lacBody(r, 'quai:daiBang', {
    than: C.daiBang,
    uc: C.daiBangUc,
    van: C.daiBangToi,
    mo: C.gold,
    canh: C.daiBang,
    canhVien: C.daiBangUc,
    canhVan: C.daiBangToi,
    mut: [C.daiBangToi, C.daiBangUc],
    duoi: C.daiBang,
    duoiXen: C.daiBangUc,
    duoiMut: C.daiBangToi,
    quap: true,
  });
}

/**
 * Đại bàng tinh: bay (`walk`) thì vỗ cánh mạnh, thân ở trên cao (độ cao bay do `battleView.ts` nâng); đứng đất thì
 * thân hạ xuống cho móng chạm đất, cánh khép; đánh thì xòe cánh vút lên, chúc đầu mổ; ngã thì cánh rũ.
 */
function poseEagle(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  if (a.act === 'walk') {
    const ph = (a.phase ?? t * 6) * 0.6;
    const flap = Math.sin(ph);
    b.qWingL.rotation.z = -0.8 * flap;
    b.qWingR.rotation.z = 0.8 * flap;
    b.qWingL2.rotation.z = -0.45 * Math.sin(ph - 0.9);
    b.qWingR2.rotation.z = 0.45 * Math.sin(ph - 0.9);
    b.qBody.position.y -= 0.06 * flap;
    b.qTail.rotation.x = 0.1 * Math.sin(ph + 1);
    return;
  }
  // Đứng đất: thân hạ cho móng chạm đất, cánh khép xuống và vuốt ra sau.
  b.qBody.position.y -= 0.52;
  b.qBody.rotation.x = -0.15;
  b.qWingL.rotation.z = 1.15;
  b.qWingR.rotation.z = -1.15;
  b.qWingL.rotation.y = -0.5;
  b.qWingR.rotation.y = 0.5;
  b.qWingL2.rotation.z = 0.9;
  b.qWingR2.rotation.z = -0.9;
  b.qNeck.rotation.x = 0.06 * Math.sin(t * 1.3);
  if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.25, 0.45);
    b.qWingL.rotation.z = lerp(1.15, -0.9, e);
    b.qWingR.rotation.z = lerp(-1.15, 0.9, e);
    b.qWingL.rotation.y = lerp(-0.5, 0, e);
    b.qWingR.rotation.y = lerp(0.5, 0, e);
    b.qWingL2.rotation.z = lerp(0.9, -0.3, e);
    b.qWingR2.rotation.z = lerp(-0.9, 0.3, e);
    b.qBody.rotation.x = lerp(-0.15, 0.4, e);
    b.qNeck.rotation.x = 0.4 * e;
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    b.qWingL.rotation.z = lerp(1.15, 0.3, f);
    b.qWingR.rotation.z = lerp(-1.15, -0.3, f);
    b.qNeck.rotation.x = 0.7 * f;
  }
}

// ---------- Ngư tinh (Trừ yêu) ----------

/** Khung ngư tinh: như cá voi (`WHALE` ở `caBien.ts`). */
const NGU: Defs = {
  ...BASE,
  tail1: { parent: 'base', at: [0, 0.05, -0.95] },
  tail2: { parent: 'tail1', at: [0, 0.05, -1.55] },
  fluke: { parent: 'tail2', at: [0, 0.05, -2.0] },
  finL: { parent: 'base', at: [-0.48, -0.12, 0.4] },
  finR: { parent: 'base', at: [0.48, -0.12, 0.4] },
};

/**
 * Ngư tinh (Lĩnh Nam chích quái): nặn từ đất nặn cá voi (`whaleBody`), lưng xanh đen như đáy biển, bụng xám bạc, rãnh
 * họng xanh rêu, răng nanh trắng ngà dọc miệng, gai lưng đỏ sẫm. Phóng ở `battleView.ts`.
 */
function drawNguTinh(r: Rig): void {
  whaleBody(r, 'quai:nguTinh', { lung: C.nguTinh, bung: C.nguTinhBung, ranh: C.nguTinhToi, rang: C.cream, gai: C.nguTinhGai });
}

/**
 * Ngư tinh nằm ở bờ nước: mình nhô khỏi mặt đất, đuôi quẫy chậm, vây chèo; đánh thì ngóc đầu há đớp rồi đập đuôi.
 */
function poseNguTinh(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  b.base.position.y += 0.42;
  const sway = Math.sin(t * 1.3);
  b.tail1.rotation.y = 0.12 * sway;
  b.tail2.rotation.y = 0.2 * Math.sin(t * 1.3 - 0.7);
  b.fluke.rotation.x = 0.25 * Math.sin(t * 1.3 - 1.4);
  b.finL.rotation.z = 0.2 * Math.sin(t * 0.8);
  b.finR.rotation.z = -0.2 * Math.sin(t * 0.8);
  if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.25, 0.45);
    b.base.rotation.x = -0.28 * e;
    b.tail1.rotation.x = 0.25 * e;
    b.tail2.rotation.x = 0.35 * e;
    b.fluke.rotation.x = 0.5 * e;
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    b.base.position.y -= 0.3 * f;
    b.tail2.rotation.y = 0.3 * f;
  }
}

// ---------- Hồ ly chín đuôi (Trừ yêu) ----------

/** Khung hồ ly: như sói đỏ (`DHOLE` ở beasts.ts), chín đuôi gắn chung xương `qTail`. */
const FOX: Defs = {
  ...BASE,
  qBody: { parent: 'base', at: [0, 0.5, 0] },
  qFL: { parent: 'qBody', at: [-0.09, 0.44, 0.24] },
  qFR: { parent: 'qBody', at: [0.09, 0.44, 0.24] },
  qBL: { parent: 'qBody', at: [-0.09, 0.42, -0.26] },
  qBR: { parent: 'qBody', at: [0.09, 0.42, -0.26] },
  qHead: { parent: 'qBody', at: [0, 0.64, 0.34] },
  qTail: { parent: 'qBody', at: [0, 0.58, -0.34] },
};

/** Hồ ly chín đuôi (Hồ Tây): lông trắng ngà, chóp đuôi, vệt mắt đỏ son, mắt tím sáng. Phóng ở `battleView.ts`. */
function drawHoLy(r: Rig): void {
  foxBody(r, 'quai:hoLy', { long: C.hoLy, sam: C.hoLyToi, chop: C.hoLyDuoi });
  for (const s of [-1, 1]) r.on('qHead').glow.sphere(0.022, C.fxTim, s * 0.062, 0.705, 0.49, [1, 0.7, 1], 6);
}

/** Bóng hồ ly: cùng dáng, màu tím nhạt như sương, chóp đuôi tím mận. */
function drawBongHo(r: Rig): void {
  foxBody(r, 'quai:bongHo', { long: C.bongHo, sam: C.hoLyToi, chop: C.hoLyToi });
}

/**
 * Hồ ly đi nhẹ nhàng, chín đuôi phe phẩy; vồ thì chồm lên, chân trước vươn tới, đuôi dựng xòe; đứng thì đuôi lượn lờ.
 */
function poseFox(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  b.qTail.rotation.x = -0.08 * Math.sin(t * 1.6);
  b.qTail.rotation.z = 0.12 * Math.sin(t * 1.1);
  if (a.act === 'walk') {
    const ph = (a.phase ?? 0) * 0.9;
    const sw = Math.sin(ph);
    const st = (a.stride ?? 0.5) * 0.7;
    b.qFL.rotation.x = st * sw;
    b.qBR.rotation.x = st * sw;
    b.qFR.rotation.x = -st * sw;
    b.qBL.rotation.x = -st * sw;
    b.qBody.position.y += 0.03 * Math.abs(Math.cos(ph));
    b.qBody.rotation.y = 0.05 * sw;
    b.qTail.rotation.y = 0.25 * sw;
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.22, 0.42);
    b.qBody.position.y += 0.1 * e - 0.05 * (1 - e);
    b.qBody.position.z += 0.18 * e;
    b.qBody.rotation.x = -0.3 * e;
    b.qFL.rotation.x = b.qFR.rotation.x = -1.1 * e;
    b.qBL.rotation.x = b.qBR.rotation.x = 0.5 * e;
    b.qHead.rotation.x = 0.1 * (1 - e) + 0.3 * e;
    b.qTail.rotation.x = -0.35 * e;
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    b.qFL.rotation.x = b.qFR.rotation.x = -0.4 * f;
    b.qHead.rotation.x = 0.4 * f;
    b.qTail.rotation.x = 0.5 * f;
  } else {
    b.qHead.rotation.y = 0.15 * Math.sin(t * 0.7);
  }
}

// ---------- Mộc tinh (Trừ yêu) ----------

/** Khung mộc tinh: thân gỗ, ba rễ làm chân, hai cành làm tay, tán lá. */
const CAY: Defs = {
  ...BASE,
  than: { parent: 'base', at: [0, 0.3, 0] },
  reL: { parent: 'base', at: [-0.14, 0.38, 0.07] },
  reR: { parent: 'base', at: [0.14, 0.38, 0.07] },
  reB: { parent: 'base', at: [0, 0.38, -0.12] },
  canhL: { parent: 'than', at: [-0.12, 1.2, 0] },
  canhR: { parent: 'than', at: [0.12, 1.2, 0] },
  tan: { parent: 'than', at: [0, 1.5, 0] },
};

/** Mộc tinh (cây chiên đàn thành tinh): nặn liền khối (`cayBody`), hốc mắt hổ phách tự sáng. */
function drawMocTinh(r: Rig): void {
  cayBody(r);
  for (const s of [-1, 1]) r.on('than').glow.sphere(0.042, C.mocTinhMat, s * 0.09, 0.98, 0.25, [1, 0.7, 0.6], 6);
}

/**
 * Mộc tinh lê từng rễ, thân lắc lư, tán lá rung; quật thì vung cành phải từ trên cao bổ xuống, thân ngả tới;
 * đứng thì cành đung đưa như gió thổi.
 */
function poseCay(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  b.tan.rotation.z = 0.04 * Math.sin(t * 1.3);
  b.tan.rotation.x = 0.03 * Math.sin(t * 0.9);
  b.canhL.rotation.z = -0.08 * Math.sin(t * 1.1);
  b.canhR.rotation.z = 0.08 * Math.sin(t * 1.1 + 1);
  if (a.act === 'walk') {
    const ph = (a.phase ?? 0) * 0.6;
    const sw = Math.sin(ph);
    b.reL.rotation.x = 0.35 * sw;
    b.reR.rotation.x = -0.35 * sw;
    b.reB.rotation.x = 0.15 * Math.cos(ph);
    b.than.rotation.z = 0.06 * sw;
    b.than.position.y += 0.03 * Math.abs(Math.cos(ph));
    b.canhL.rotation.x = -0.2 * sw;
    b.canhR.rotation.x = 0.2 * sw;
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.3, 0.5);
    b.than.rotation.x = lerp(-0.12, 0.25, e);
    b.canhR.rotation.x = lerp(-1.6, 0.4, e);
    b.canhR.rotation.z = lerp(0.6, 0.1, e);
    b.canhL.rotation.x = lerp(-0.4, 0.1, e);
    b.canhL.rotation.z = lerp(-0.4, -0.2, e);
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    b.canhL.rotation.z = -0.6 * f;
    b.canhR.rotation.z = 0.6 * f;
  }
}

/** Thuồng luồng uốn mình như sóng; thủ thì rụt cổ ra sau, mổ thì lao đầu tới. */
function poseSerpent(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  const walk = a.act === 'walk';
  const ph = walk ? (a.phase ?? 0) * 0.7 : t * 1.6;
  const amp = walk ? 1 : 0.5;
  for (let i = 0; i < 3; i++) b[`s${i}`].rotation.y = 0.18 * amp * Math.sin(ph - i * 0.9);
  for (let i = 3; i < 6; i++) b[`s${i}`].rotation.z = 0.07 * amp * Math.sin(ph - i * 0.9);
  b.head.rotation.z = -0.1 * amp * Math.sin(ph - 5);
  if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.2, 0.4);
    b.s3.rotation.x = lerp(-0.2, 0.25, e);
    b.s4.rotation.x = lerp(-0.25, 0.3, e);
    b.s5.rotation.x = lerp(-0.15, 0.25, e);
    b.head.rotation.x = lerp(0.1, 0.25, e);
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    b.s4.rotation.x = 0.4 * f;
    b.s5.rotation.x = 0.4 * f;
  }
}

// ---------- Rắn hổ mang chúa (quái dã ngoại) ----------

/** Các khúc mình rắn hổ mang: khoanh dưới đất ở đuôi, nửa trước dựng đứng. */
const COBRA_BODY: [number, number, number, number][] = [
  [0.3, 0.08, -0.55, 0.09],
  [-0.15, 0.08, -0.6, 0.1],
  [-0.3, 0.08, -0.25, 0.1],
  [-0.05, 0.12, 0.0, 0.1],
  [0, 0.45, 0.05, 0.09],
  [0, 0.85, 0.12, 0.08],
];
const COBRA: Defs = {
  ...BASE,
  ...Object.fromEntries(COBRA_BODY.map(([x, y, z], i) => [`s${i}`, { parent: i ? `s${i - 1}` : 'base', at: [x, y, z] as [number, number, number] }])),
  head: { parent: 's5', at: [0, 1.0, 0.14] },
};

function drawCobra(r: Rig): void {
  cobraBody(r, COBRA_BODY);
  // Lưỡi chẻ đỏ thè ra trước miệng.
  r.on('head').plain.cone(0.008, 0.12, C.red, 0, 1.15, 0.36, [Math.PI / 2, 0, 0], 3);
}

// ---------- Trăn gấm (quái dã ngoại Đầm Dạ Trạch) ----------

/** Các khúc mình trăn: bò sát đất thành hình chữ S, cổ ngóc lên một chút. */
const PYTHON_BODY: [number, number, number, number][] = [
  [0.25, 0.09, -0.75, 0.08],
  [-0.15, 0.11, -0.55, 0.11],
  [-0.25, 0.12, -0.15, 0.13],
  [0.1, 0.13, 0.05, 0.13],
  [0.15, 0.16, 0.35, 0.11],
  [0, 0.24, 0.55, 0.09],
];
const PYTHON: Defs = {
  ...BASE,
  ...Object.fromEntries(PYTHON_BODY.map(([x, y, z], i) => [`s${i}`, { parent: i ? `s${i - 1}` : 'base', at: [x, y, z] as [number, number, number] }])),
  head: { parent: 's5', at: [0, 0.28, 0.7] },
};

function drawPython(r: Rig): void {
  pythonBody(r, PYTHON_BODY);
  // Lưỡi chẻ đỏ thè ra trước miệng.
  r.on('head').plain.cone(0.008, 0.1, C.red, 0, 0.27, 0.92, [Math.PI / 2, 0, 0], 3);
}

/** Trăn trườn uốn mình sát đất; đánh thì rụt cổ lấy đà rồi lao đầu tới đớp; ngã thì nằm duỗi. */
function posePython(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  const walk = a.act === 'walk';
  const ph = walk ? (a.phase ?? 0) * 0.7 : t * 0.9;
  for (let i = 0; i < 6; i++) b[`s${i}`].rotation.y = (walk ? 0.2 : 0.04) * Math.sin(ph - i * 0.9);
  if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.2, 0.4);
    b.s4.rotation.x = lerp(-0.35, 0.15, e);
    b.s5.rotation.x = lerp(-0.4, 0.2, e);
    b.s4.position.z += 0.12 * e;
    b.head.rotation.x = lerp(0.2, 0.05, e);
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    for (let i = 0; i < 6; i++) b[`s${i}`].rotation.y *= 1 - f;
  } else {
    b.s5.rotation.x = -0.12 - 0.05 * Math.sin(t * 1.3);
  }
}

/** Rắn hổ mang lắc lư nửa mình dựng đứng; mổ thì vươn cổ lao xuống trước; đi thì trườn uốn khúc. */
function poseCobra(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  const walk = a.act === 'walk';
  const ph = walk ? (a.phase ?? 0) * 0.8 : t * 1.4;
  for (let i = 0; i < 4; i++) b[`s${i}`].rotation.y = (walk ? 0.25 : 0.06) * Math.sin(ph - i * 0.9);
  b.s4.rotation.z = 0.08 * Math.sin(ph * 0.8);
  b.s5.rotation.z = -0.06 * Math.sin(ph * 0.8);
  if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.15, 0.35);
    b.s4.rotation.x = lerp(-0.15, 0.45, e);
    b.s5.rotation.x = lerp(-0.2, 0.5, e);
    b.head.rotation.x = lerp(0.05, 0.2, e);
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    b.s4.rotation.x = 0.9 * f;
    b.s5.rotation.x = 0.6 * f;
  }
}

// ---------- Cua đá (quái dã ngoại) ----------

const CRAB: Defs = {
  ...BASE,
  qBody: { parent: 'base', at: [0, 0.38, 0] },
  clawL: { parent: 'qBody', at: [-0.3, 0.36, 0.2] },
  clawR: { parent: 'qBody', at: [0.3, 0.36, 0.2] },
  legL: { parent: 'qBody', at: [-0.3, 0.36, 0] },
  legR: { parent: 'qBody', at: [0.3, 0.36, 0] },
};

function drawCrab(r: Rig): void {
  crabBody(r);
}

/** Cua đá nhấp nhô trên tám chân, đi thì lạch bạch hai bên so le; kẹp thì giơ càng lên rồi bập xuống. */
function poseCrab(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  if (a.act === 'walk') {
    const ph = (a.phase ?? 0) * 1.3;
    b.legL.rotation.z = 0.25 * Math.sin(ph);
    b.legR.rotation.z = 0.25 * Math.sin(ph + Math.PI);
    b.qBody.position.y += 0.03 * Math.abs(Math.sin(ph));
    b.qBody.rotation.z = 0.06 * Math.sin(ph);
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.25, 0.45);
    b.clawL.rotation.x = -0.9 * (1 - e) + 0.3 * e;
    b.clawR.rotation.x = -1.1 * (1 - e) + 0.4 * e;
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    b.legL.rotation.z = -0.5 * f;
    b.legR.rotation.z = 0.5 * f;
    b.clawL.rotation.x = b.clawR.rotation.x = 0.3 * f;
  } else {
    b.clawL.rotation.x = -0.2 + 0.1 * Math.sin(t * 2);
    b.clawR.rotation.x = -0.25 + 0.1 * Math.sin(t * 2 + 1);
    b.qBody.position.y += 0.01 * Math.sin(t * 1.5);
  }
}

// ---------- Quỷ núi ----------

/** Khung người to, chân ngắn, tay dài: cùng tên khớp với thân người thường để dùng chung các tư thế. */
const DEMON: Record<HumanBone, BoneDef<HumanBone>> = {
  hips: { parent: null, at: [0, 0.36, 0] },
  legL: { parent: 'hips', at: [-0.1, 0.3, 0] },
  legR: { parent: 'hips', at: [0.1, 0.3, 0] },
  chest: { parent: 'hips', at: [0, 0.42, 0] },
  head: { parent: 'chest', at: [0, 0.78, 0.04] },
  armL: { parent: 'chest', at: [-0.25, 0.68, 0.03] },
  armR: { parent: 'chest', at: [0.25, 0.68, 0.03] },
  hand: { parent: 'chest', at: [0.25, 0.31, 0.03] },
  handL: { parent: 'chest', at: [-0.25, 0.31, 0.03] },
};
const DEMON_ARM = 0.37;

/** Quỷ núi: da xám xanh, đầu to có sừng, mắt đỏ, nanh trắng, khố da, vác chày đá. */
function drawDemon(r: RigBuilder<HumanBone>): void {
  monsterBody(r as unknown as Rig, 'quyNui');
  // Tua khố da buông trước.
  const hips = r.on('hips').plain;
  for (let i = 0; i < 4; i++) hips.cone(0.055, 0.13, C.earthDark, -0.15 + i * 0.1, 0.27, 0.15, [Math.PI, 0, 0], 4);
  const h = r.on('head').plain;
  for (const s of [-1, 1]) {
    h.cone(0.06, 0.26, C.cream, s * 0.16, 1.17, 0, [0, 0, -s * 0.45], 5);
    h.cone(0.025, 0.08, C.cream, s * 0.06, 0.82, 0.25, [Math.PI, 0, 0], 4);
  }
  // Chày đá: cán gỗ, đầu đá to.
  r.local('hand', DEMON.hand.at, null, (s) => {
    s.plain.cyl(0.03, 0.035, 0.8, C.woodDark, 0, 0.3, 0, undefined, 5);
    s.plain.sphere(0.15, C.rock, 0, 0.75, 0, [1, 1.2, 1], 7);
  });
}

/** Quỷ núi đi lừ đừ vác chày trên vai; thủ thì giơ chày quá đầu, đánh thì nện xuống. */
function poseDemon(b: Human, a: Act): void {
  beginPose(b, a.time);
  b.armR.rotation.z = 0.35;
  b.armL.rotation.z = -0.35;
  if (a.act === 'walk') {
    const sw = walkCycle(b, (a.phase ?? 0) * 0.8, (a.stride ?? 0.5) * 0.7);
    b.chest.rotation.z = 0.08 * sw;
    b.armR.rotation.set(-0.9, 0, 0.3);
    b.hand.rotation.set(-0.9, 0, -0.1);
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.28, 0.5);
    stance(b, lerp(0.2, 0.45, e), lerp(0.2, 0.35, e));
    b.chest.rotation.set(lerp(-0.12, 0.45, e), lerp(0.2, -0.2, e), 0);
    b.head.rotation.x = lerp(0.1, -0.35, e);
    b.armR.rotation.set(lerp(-3.0, -1.0, e), 0, 0.15);
    b.armL.rotation.set(lerp(-0.8, -0.3, e), 0, -0.4);
    b.hand.rotation.set(lerp(-0.8, 1.9, e), 0, 0);
  } else if (a.act === 'dead') {
    const f = a.fall ?? 1;
    fallPose(b, f);
    b.hand.rotation.x = lerp(0.1, -1.2, f);
  } else {
    b.hand.rotation.set(0.1, 0, -0.15);
  }
  gripHands(b, DEMON_ARM);
}

// ---------- Ma trơi ----------

const GHOST: Defs = {
  ...BASE,
  core: { parent: 'base', at: [0, 0.62, 0] },
  flame: { parent: 'core', at: [0, 0.78, -0.03] },
  flameL: { parent: 'core', at: [0.1, 0.8, 0.02] },
  flameR: { parent: 'core', at: [-0.1, 0.8, 0.02] },
  orbit: { parent: 'base', at: [0, 0.45, 0] },
};

/** Ma trơi: đốm lửa xanh lơ lửng có đôi mắt đen, lưỡi lửa vuốt nhọn lên trời, vài đốm nhỏ bay quanh. Tự sáng. */
function drawGhost(r: Rig): void {
  monsterBody(r, 'maTroi');
  const o = r.on('orbit').glow;
  for (const [x, y, z] of [
    [0.3, 0.4, -0.1],
    [-0.28, 0.5, 0.05],
    [0.05, 0.3, -0.25],
  ] as const) {
    o.sphere(0.05, C.ghost, x, y, z, [1, 1, 1], 6);
  }
}

/** Ma trơi lơ lửng nhấp nhô, lửa bập bùng, đốm lửa bay vòng; bay tới thì ngả về trước; bắn thì phồng lên; tan thì tắt dần. */
function poseGhost(b: B, a: Act): void {
  resetBones(b);
  const t = a.time ?? 0;
  b.core.position.y += 0.06 * Math.sin(t * 2.5);
  b.orbit.rotation.y = t * 1.5;
  b.flame.scale.set(1, 0.85 + 0.25 * Math.abs(Math.sin(t * 7)), 1);
  b.flameL.scale.set(1, 0.8 + 0.3 * Math.abs(Math.sin(t * 9 + 1)), 1);
  b.flameR.scale.set(1, 0.8 + 0.3 * Math.abs(Math.sin(t * 8 + 2)), 1);
  if (a.act === 'walk') {
    b.core.rotation.x = 0.25;
    b.core.position.y += 0.04 * Math.sin((a.phase ?? 0) * 0.8);
  } else if (a.act === 'fight') {
    const e = strikeCurve(a.strike, 0.15, 0.3);
    b.core.scale.setScalar(1 + 0.25 * e);
    b.core.rotation.x = 0.3 * e;
  } else if (a.act === 'dead') {
    const k = Math.max(1 - (a.fall ?? 1), 1e-3);
    b.core.scale.setScalar(k);
    b.orbit.scale.setScalar(k);
  }
}

// ---------- Trong trận ----------

export type MonsterKind = 'tomBinh' | 'caPhun' | 'caSau' | 'thuongLuong' | 'quyNui' | 'maTroi' | 'ranHo' | 'cuaDa' | 'tranGam' | 'chanTinh' | 'daiBang' | 'nguTinh' | 'hoLy' | 'bongHo' | 'mocTinh';
const KINDS: readonly FighterKind[] = ['tomBinh', 'caPhun', 'caSau', 'thuongLuong', 'quyNui', 'maTroi', 'ranHo', 'cuaDa', 'tranGam', 'chanTinh', 'daiBang', 'nguTinh', 'hoLy', 'bongHo', 'mocTinh'];
export const isMonster = (k: FighterKind): k is MonsterKind => KINDS.includes(k);

interface Spec {
  defs: Defs;
  draw(r: Rig): void;
  pose(b: B, a: Act): void;
  /** Ngã thế nào: lăn nghiêng (thú bò), không ngả (ma trơi tắt dần), hay ngả ngửa như người (mặc định). */
  fall?: 'side' | 'none';
}

const SPECS: Record<MonsterKind, Spec> = {
  tomBinh: { defs: SHRIMP, draw: drawShrimp, pose: poseShrimp },
  caPhun: { defs: FISH, draw: drawFish, pose: poseFish },
  caSau: { defs: CROC, draw: drawCroc, pose: poseCroc, fall: 'side' },
  thuongLuong: { defs: SERPENT, draw: drawSerpent, pose: poseSerpent, fall: 'side' },
  quyNui: {
    defs: DEMON as Defs,
    draw: (r) => drawDemon(r as unknown as RigBuilder<HumanBone>),
    pose: (b, a) => poseDemon(b as unknown as Human, a),
  },
  maTroi: { defs: GHOST, draw: drawGhost, pose: poseGhost, fall: 'none' },
  ranHo: { defs: COBRA, draw: drawCobra, pose: poseCobra, fall: 'side' },
  cuaDa: { defs: CRAB, draw: drawCrab, pose: poseCrab, fall: 'none' },
  tranGam: { defs: PYTHON, draw: drawPython, pose: posePython, fall: 'none' },
  chanTinh: { defs: SERPENT, draw: drawChanTinh, pose: poseSerpent, fall: 'side' },
  daiBang: { defs: EAGLE, draw: drawDaiBang, pose: poseEagle, fall: 'side' },
  nguTinh: { defs: NGU, draw: drawNguTinh, pose: poseNguTinh, fall: 'side' },
  hoLy: { defs: FOX, draw: drawHoLy, pose: poseFox, fall: 'side' },
  bongHo: { defs: FOX, draw: drawBongHo, pose: poseFox, fall: 'side' },
  mocTinh: { defs: CAY, draw: drawMocTinh, pose: poseCay, fall: 'side' },
};

/** Quái đông trên màn hình (mùa lũ, đêm yêu tinh): bớt độ chi tiết như lính. */
const DETAIL = 0.75;

/**
 * Vòng cấy điều khiển của quái đột biến (Đất Việt 2350), gắn ở khớp đầu: [xương, bán kính, xoay]. Cá sấu, rắn, trăn
 * đầu chúc về trước nên vòng dựng theo cổ.
 */
const VONG_CAY: Partial<Record<MonsterKind, [string, number]>> = {
  caSau: ['head', 0.15],
  ranHo: ['head', 0.07],
  tranGam: ['head', 0.12],
  daiBang: ['qHead', 0.1],
};

function shapeOf(spec: Spec, kind?: MonsterKind) {
  const r = new RigBuilder(spec.defs, DETAIL);
  spec.draw(r);
  const v = kind && VONG_CAY[kind];
  if (v) {
    const [bone, rad] = v;
    const at = (spec.defs as Record<string, { at: readonly number[] }>)[bone].at;
    const h = r.on(bone);
    h.plain.add(new THREE.TorusGeometry(rad, rad * 0.18, 5, 14), C.hanIronDark, at[0], at[1], at[2]);
    h.glow.add(new THREE.TorusGeometry(rad * 1.02, rad * 0.07, 4, 14), 0x9dff5a, at[0], at[1], at[2]);
  }
  return r.build();
}

/** Thủy quái, yêu tinh có xương cho trận đánh: `userData.pose(a)` mỗi khung hình. */
export function makeMonster(kind: MonsterKind): THREE.Group {
  const spec = SPECS[kind];
  const { group, bones } = skinRig(shapeFor(`quai:${kind}`, () => shapeOf(spec, kind)));
  const pose: Poser = (a) => spec.pose(bones, a);
  pose({ act: 'stand' });
  group.userData.pose = pose;
  if (spec.fall) group.userData.fall = spec.fall;
  return group;
}

/** Bản tĩnh ở một tư thế. */
export function bakeMonster(kind: MonsterKind, a: Act = { act: 'stand' }): THREE.Group {
  const spec = SPECS[kind];
  return bakeRig(shapeOf(spec, kind), (b) => spec.pose(b, a));
}
