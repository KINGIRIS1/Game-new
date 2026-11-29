// Ảnh rừng 2D vẽ sẵn (`docs/thiet-ke.md` mục Kế hoạch: kinh đô bớt ô vuông, rừng 2D): chụp sáu mẫu cây 3D sẵn có
// (bốn cây gỗ, hai khóm tre), mỗi mẫu `RUNG_GOC` góc xoay, đúng góc camera kinh đô (nghiêng 38°, hướng mặc định), có viền
// mực, nắng và bóng tự đổ như ban ngày, gộp vào một tấm ảnh `public/anh-rung/rung.webp`. Mọi mẫu chụp cùng tỉ lệ (mỗi ô
// ảnh `O_ANH_W`×`O_ANH_H` điểm ảnh là `O_RONG`×`O_CAO` đơn vị cảnh) và gốc cây đứng đúng một chỗ trong ô (giữa ngang, cách
// đáy `GOC_DAY`), nên
// tấm ảnh đặt quay về camera ở gốc cây, phóng theo cỡ cây, trông y như cây 3D (`rung2d.ts`).
// `node scripts/anh-rung.mjs` vẽ lại ảnh và ghi dấu vào `anhRungDau.ts`; `anhRung.test.ts` canh dấu khớp mẫu cây.

import * as THREE from 'three';
import { sceneHash } from './anhCongTrinh';
import { addSunLights } from './lights';
import { mauCayDu, vienMauCay } from './models';

/** Số mẫu (cột ảnh): 0–3 cây gỗ, 4–5 tre, đúng chỉ số mẫu của `buildForest`. */
export const RUNG_MAU = 6;
/** Số góc xoay mỗi mẫu (hàng ảnh). */
export const RUNG_GOC = 4;
/** Điểm ảnh mỗi ô: ngang, dọc (chừng 96 điểm ảnh mỗi đơn vị cảnh, đủ nét tới độ phóng `LITE_ZOOM`). */
export const O_ANH_W = 192;
export const O_ANH_H = 256;
/**
 * Ô tính theo đơn vị cảnh (mọi mẫu cùng tỉ lệ). Mẫu cây nhìn từ góc camera nằm trong ngang ±0,83, dọc −0,26..2,08 quanh
 * gốc (đo lúc làm), ô chừa thêm lề cho viền mực và khỏi lem màu sang ô bên.
 */
export const O_RONG = 2;
export const O_CAO = 2.66;
/** Gốc cây cách đáy ô chừng này phần chiều cao ô (chừa chỗ rễ bạnh chìa về phía camera). */
export const GOC_DAY = 0.135;
/** Góc camera kinh đô (`camera.ts`): nghiêng 38°, hướng mặc định 45°. */
const EL = THREE.MathUtils.degToRad(38);
const AZ = Math.PI / 4;
/** Số phiên bản cách chụp: đổi cách chụp thì tăng để dấu đổi, ảnh vẽ lại. */
const RUNG_VERSION = 1;

/** Góc xoay quanh trục đứng của hàng ảnh `goc`. */
export const gocXoay = (goc: number) => (goc / RUNG_GOC) * Math.PI * 2;

/** Cảnh một ô ảnh: mẫu cây `mau` xoay theo hàng `goc`, kèm viền mực như rừng 3D, gốc cây ở gốc tọa độ. */
export function rungScene(mau: number, goc: number): THREE.Group {
  const tpl = mauCayDu()[mau];
  const g = new THREE.Group();
  const cay = new THREE.Mesh(tpl.geometry, tpl.material);
  cay.castShadow = true;
  cay.receiveShadow = true;
  g.add(cay, vienMauCay(tpl.geometry).clone());
  g.rotation.y = gocXoay(goc);
  return g;
}

/** Dấu vân tay mọi ô ảnh: đổi dáng, màu mẫu cây hay cách chụp thì dấu đổi. */
export function rungHash(): string {
  const root = new THREE.Group();
  for (let m = 0; m < RUNG_MAU; m++) {
    for (let k = 0; k < RUNG_GOC; k++) {
      const o = rungScene(m, k);
      o.position.set(m * 10, 0, k * 10);
      root.add(o);
    }
  }
  return sceneHash(root, RUNG_VERSION * 100000 + O_ANH_W * 7 + O_ANH_H + Math.round((O_RONG * 3 + O_CAO) * 100) + Math.round(GOC_DAY * 1000));
}

/** Khổ cả tấm ảnh (điểm ảnh). */
export const RUNG_W = O_ANH_W * RUNG_MAU;
export const RUNG_H = O_ANH_H * RUNG_GOC;

/** Renderer vẽ ảnh rừng: nền trong suốt, có bóng tự đổ, vẽ gấp đôi rồi thu về cho mịn cạnh. */
export function rungRenderer(): THREE.WebGLRenderer {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(2);
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
  return r;
}

/**
 * Vẽ cả tấm ảnh rừng lên canvas của `renderer` (khổ `RUNG_W`×`RUNG_H`, nền trong suốt): cột là mẫu, hàng là góc xoay,
 * hàng 0 ở trên cùng. Chỉ `scripts/anh-rung.mjs` gọi.
 */
export function renderRung(renderer: THREE.WebGLRenderer): void {
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(RUNG_W, RUNG_H, false);
  renderer.setScissorTest(true);
  renderer.setScissor(0, 0, RUNG_W, RUNG_H);
  renderer.clear();
  const dir = new THREE.Vector3(Math.cos(EL) * Math.sin(AZ), Math.sin(EL), Math.cos(EL) * Math.cos(AZ));
  const hw = O_RONG / 2;
  const hh = O_CAO / 2;
  for (let m = 0; m < RUNG_MAU; m++) {
    for (let k = 0; k < RUNG_GOC; k++) {
      const scene = new THREE.Scene();
      scene.add(rungScene(m, k));
      addSunLights(scene, 3, 1024);
      // Camera vuông góc với hướng nhìn của kinh đô; dời theo trục đứng của khung cho gốc cây nằm ở (giữa, GOC_DAY).
      const cam = new THREE.OrthographicCamera(-hw, hw, hh, -hh, 0.1, 400);
      cam.position.copy(dir).multiplyScalar(100);
      cam.lookAt(0, 0, 0);
      cam.updateMatrixWorld(true);
      const len = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
      cam.position.addScaledVector(len, hh - GOC_DAY * O_CAO);
      cam.updateMatrixWorld(true);
      const x = m * O_ANH_W;
      const y = (RUNG_GOC - 1 - k) * O_ANH_H;
      renderer.setViewport(x, y, O_ANH_W, O_ANH_H);
      renderer.setScissor(x, y, O_ANH_W, O_ANH_H);
      renderer.render(scene, cam);
    }
  }
  renderer.setScissorTest(false);
}
