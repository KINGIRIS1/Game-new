// Rừng 2D ở kinh đô (`docs/thiet-ke.md` mục Kế hoạch: kinh đô bớt ô vuông, rừng 2D): thu nhỏ dưới `LITE_ZOOM` thì mỗi
// cây là một tấm ảnh vẽ sẵn (`anhRung.ts`) quay mặt về camera thay cây 3D, cả rừng một lần vẽ ảnh, một lần vẽ vệt bóng,
// mỗi cây hai tam giác. Camera kinh đô nghiêng cố định đúng góc ảnh đã chụp, nên tấm ảnh trông y như cây 3D cùng mẫu,
// cùng cỡ; xoay cảnh thì ảnh quay theo camera (cây tròn đều nên khó nhận ra).
// - Ảnh đặt ở gốc cây, phóng theo cỡ cây, dời về phía camera `DOI_TOI` (camera trực giao: không xê dịch trên màn hình,
//   chỉ khỏi chìm phần rễ chìa ra trước gốc dưới mặt đất).
// - Ảnh vẽ nắng ban ngày; tối theo trời như vật không nhận đèn (`toiTheoTroi`). Cây không đổ bóng thật: mỗi cây một vệt
//   bóng mờ trên đất lệch theo hướng nắng.

import * as THREE from 'three';
import { GOC_DAY, O_CAO, O_RONG, RUNG_GOC, RUNG_MAU } from './anhRung';
import { RUNG_DAU } from './anhRungDau';
import type { Placement } from './shapes';
import { toiTheoTroi } from './troi';

/** Ảnh dời về phía camera chừng này đơn vị (nhân cỡ cây). */
const DOI_TOI = 0.45;
/** Hướng bóng đổ trên mặt đất (ngược hướng nắng của `addSunLights`: nắng từ (−10, 24, 14)). */
const BONG = new THREE.Vector2(10, -14).normalize();
/** Vệt bóng: lệch khỏi gốc, dài, rộng (đơn vị cảnh, nhân cỡ cây), độ đậm. */
const BONG_LECH = 0.55;
const BONG_DAI = 1.5;
const BONG_RONG = 0.95;
const BONG_DAM = 0.42;

/** Ba trục camera trong cảnh (phải, lên, về phía camera), cập nhật mỗi khung (`RungAnh.theoCamera`). */
const PHAI = { value: new THREE.Vector3(1, 0, 0) };
const LEN = { value: new THREE.Vector3(0, 1, 0) };
const TOI = { value: new THREE.Vector3(0, 0, 1) };

/**
 * Ô ảnh của cây mẫu `t` xoay góc `ry`: (u0, v0, du, dv) trong tấm ảnh rừng (ảnh lật dọc khi nạp: hàng 0 ở trên cùng là
 * v cao nhất). Góc xoay chọn hàng ảnh gần nhất.
 */
export function oAnh(t: number, ry: number): [number, number, number, number] {
  const hang = ((Math.round((ry / (Math.PI * 2)) * RUNG_GOC) % RUNG_GOC) + RUNG_GOC) % RUNG_GOC;
  return [t / RUNG_MAU, 1 - (hang + 1) / RUNG_GOC, 1 / RUNG_MAU, 1 / RUNG_GOC];
}

/** Tấm ảnh một cây: gốc cây ở gốc tọa độ, khổ đúng một ô ảnh. */
function tamAnh(): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(O_RONG, O_CAO);
  g.translate(0, O_CAO / 2 - GOC_DAY * O_CAO, 0);
  return g;
}

/** Ảnh bóng: vệt tròn mờ dần ra mép (vẽ canvas một lần). */
function anhBong(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(32, 32, 2, 32, 32, 31);
  r.addColorStop(0, 'rgba(0,0,0,1)');
  r.addColorStop(0.55, 'rgba(0,0,0,0.6)');
  r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * Ảnh rừng của kinh đô: tải tấm ảnh vẽ sẵn, chất liệu ảnh cây (đổi tọa độ ảnh theo từng cây, quay về camera trong bộ
 * đổ bóng đỉnh) và chất liệu vệt bóng. `san` khi ảnh đã tải xong; World chỉ dùng rừng 2D khi `san`.
 */
export class RungAnh {
  readonly cay: THREE.MeshBasicMaterial;
  readonly bong: THREE.MeshBasicMaterial;
  san = false;
  private readonly tam = tamAnh();
  private readonly dia = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

  constructor(onSan: () => void) {
    const tex = new THREE.TextureLoader().load(`${import.meta.env.BASE_URL}anh-rung/rung.webp?v=${RUNG_DAU}`, () => {
      this.san = true;
      onSan();
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 1;
    this.cay = toiTheoTroi(new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.45, side: THREE.DoubleSide }));
    this.cay.onBeforeCompile = (shader) => {
      shader.uniforms.uPhai = PHAI;
      shader.uniforms.uLen = LEN;
      shader.uniforms.uToi = TOI;
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          '#include <common>\nattribute vec4 aMau;\nuniform vec3 uPhai;\nuniform vec3 uLen;\nuniform vec3 uToi;',
        )
        .replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv = aMau.xy + vMapUv * aMau.zw;')
        .replace(
          '#include <project_vertex>',
          `vec3 goc = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
float co = length(instanceMatrix[0].xyz);
vec3 the = goc + (uPhai * transformed.x + uLen * transformed.y + uToi * ${DOI_TOI.toFixed(2)}) * co;
vec4 mvPosition = modelViewMatrix * vec4(the, 1.0);
gl_Position = projectionMatrix * mvPosition;`,
        );
    };
    this.cay.customProgramCacheKey = () => 'rung2d';
    this.bong = new THREE.MeshBasicMaterial({ map: anhBong(), color: 0x1d2410, transparent: true, opacity: BONG_DAM, depthWrite: false });
    this.bong.polygonOffset = true;
    this.bong.polygonOffsetFactor = -2;
    this.bong.polygonOffsetUnits = -2;
  }

  /** Ba trục camera cho tấm ảnh quay về camera; gọi mỗi khung (rẻ: ba vec3 dùng chung mọi khu rừng). */
  theoCamera(cam: THREE.Camera): void {
    PHAI.value.setFromMatrixColumn(cam.matrixWorld, 0);
    LEN.value.setFromMatrixColumn(cam.matrixWorld, 1);
    TOI.value.setFromMatrixColumn(cam.matrixWorld, 2);
  }

  /**
   * Dựng rừng 2D theo đúng chỗ, mẫu, cỡ, góc xoay của các cây 3D (`Placement` của `buildForest`): mẫu `t` là cột ảnh,
   * góc xoay `ry` chọn hàng ảnh gần nhất.
   */
  dung(placements: Placement[]): THREE.Group {
    const group = new THREE.Group();
    group.name = 'rung2d';
    if (!placements.length) return group;
    const n = placements.length;
    const cay = new THREE.InstancedMesh(this.tam, this.cay, n);
    const bong = new THREE.InstancedMesh(this.dia, this.bong, n);
    const mau = new Float32Array(n * 4);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const gocBong = Math.atan2(BONG.x, BONG.y);
    placements.forEach((c, i) => {
      const y = c.y ?? 0;
      cay.setMatrixAt(i, m.compose(p.set(c.x, y, c.z), q.identity(), s.setScalar(c.s)));
      mau.set(oAnh(c.t, c.ry), i * 4);
      bong.setMatrixAt(
        i,
        m.compose(
          p.set(c.x + BONG.x * BONG_LECH * c.s, y + 0.05, c.z + BONG.y * BONG_LECH * c.s),
          q.setFromAxisAngle(up, gocBong),
          s.set(BONG_RONG * c.s, 1, BONG_DAI * c.s),
        ),
      );
    });
    const attr = new THREE.InstancedBufferAttribute(mau, 4);
    // Mỗi lô một bộ tọa độ ảnh riêng: hình tấm ảnh dùng chung, nên gắn thuộc tính vào bản sao nhẹ của hình.
    const hinh = this.tam.clone();
    hinh.setAttribute('aMau', attr);
    hinh.userData.rieng = true;
    cay.geometry = hinh;
    cay.castShadow = cay.receiveShadow = false;
    bong.castShadow = bong.receiveShadow = false;
    bong.renderOrder = 1;
    cay.computeBoundingSphere();
    bong.computeBoundingSphere();
    group.add(bong, cay);
    group.userData.rung2d = true;
    return group;
  }
}

