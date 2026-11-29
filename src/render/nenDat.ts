import * as THREE from 'three';

/**
 * Nền đất dựng liền một khối, kiểu "bờ vát" (chủ dự án chọn qua bản dùng thử so ba kiểu vách đất, bờ vát, lát ô).
 *
 * Mỗi ô chia ba đoạn mỗi chiều ở 0, `RAMP`, 1 − `RAMP`: giữa ô phẳng đúng mặt đất của ô, dải mép rộng `RAMP` dốc
 * thoai thoải xuống ô thấp hơn bên cạnh (dốc nằm trong ô cao, ô thấp giữ phẳng trọn ô). Độ cao mỗi đỉnh lấy theo
 * một luật chung cho cả lưới: đỉnh giữa ô là mặt ô; đỉnh trên mép là mặt thấp nhất trong các ô chung mép, chung góc
 * ấy. Hai ô kề nhau vì thế dùng chung đỉnh mép y hệt, không hở kẽ.
 *
 * Ô giữ phẳng (`flat`: ô dưới móng công trình, đầu cầu, ô có đường đi, lũy, đê) không có dốc: phẳng tới tận mép, để
 * nền công trình, đầu cầu không chìa ra lơ lửng trên dốc. Đỉnh mép nào cũng lấy mặt thấp nhất trong các ô chung đỉnh,
 * nên ô thường thấp hơn ô giữ phẳng bên cạnh cũng phẳng tới mép, còn ô giữ phẳng cao hơn bên cạnh (hay giáp sông) dựng
 * vách đứng xuống: vách xuống đất là kè theo cấp Điện, vách xuống sông là kè bờ (`ke.ts`, diorama bước 2). Ô thường
 * cao hơn ô giữ phẳng bên cạnh thì dốc xuống tới mép ô ấy như dốc tự nhiên; dốc tự nhiên có đá lộ rải rác.
 *
 * Nền chia mảnh `CHUNK` × `CHUNK` ô, mỗi mảnh một mesh: đổi vài ô (đặt đường, đắp đất) chỉ dựng lại mảnh chứa ô ấy,
 * mảnh ngoài khung nhìn không vẽ.
 */

/** Bề rộng dải dốc ở mép ô cao (phần ô). */
export const RAMP = 0.3;
/** Mặt dốc pha màu đất bao nhiêu (1: toàn đất, 0: toàn cỏ); vách đứng của ô giữ phẳng thì toàn đất. */
export const EARTH = 0.45;
/** Nền dựng nới ra ngoài lưới chừng này ô mỗi phía (ô ngoài lưới mang bậc của ô mép gần nhất). */
export const NEN_MARGIN = 14;
/** Cạnh mỗi mảnh nền (ô). */
const CHUNK = 26;
/** Màu đá lộ trên mặt dốc tự nhiên (pha theo nhiễu `stoneNoise`). */
const STONE = new THREE.Color(0x9c9081);
/** Đá lộ ở chỗ nhiễu đá vượt ngưỡng này trên mặt dốc. */
const STONE_AT = 0.68;
/** Ảnh kè rộng 1 ô, cao chừng này ô (khớp `KE_CAO` ở `ke.ts`): mép trên ảnh là mép trên vách. */
const KE_V = 2;

/** Màu một ô: cỏ loang giữa `lo` và `hi` theo nhiễu (`grassNoise`), dốc pha đất từ `earthFoot` (chân) tới `earthTop`. */
export interface TileColors {
  lo: THREE.Color;
  hi: THREE.Color;
  earthTop: THREE.Color;
  earthFoot: THREE.Color;
}

export interface NenInput {
  grid: number;
  /** Mặt đất của ô trong lưới (tọa độ thế giới), `null` nếu là sông. Ô ngoài lưới lấy theo ô mép gần nhất. */
  top: (x: number, z: number) => number | null;
  /** Đáy sông: mép đất giáp sông dốc xuống tới đây (dưới mặt nước). */
  riverY: number;
  /**
   * Ô giữ phẳng trọn ô, giữ mép ở mặt mình: cao hơn ô bên cạnh hay giáp sông thì dựng vách. Hỏi cả ô ngoài lưới (trừ ô
   * có mặt đất riêng `outside`).
   */
  flat: (x: number, z: number) => boolean;
  /**
   * Ô giữ phẳng mềm (đường đi, đồ trang trí một ô): phẳng như `flat` khi không ở trong dốc thoải quanh móng cao, nằm
   * trong dốc thì dốc theo (`doc`). Chỉ có nghĩa khi `flat` cũng trả đúng ở ô ấy.
   */
  soft?: (x: number, z: number) => boolean;
  /**
   * Số lượt làm mượt mặt đất (diorama: đồi liền khối thay bậc thang, vách kè): chỗ chênh bậc trải thành sườn thoải,
   * móng là thềm phẳng trên sườn (`computeDoc`). Không có (hay 0) thì như cũ: bờ vát trong ô cao, móng cao dựng vách.
   */
  doc?: number;
  /**
   * Bệ nền (chủ dự án: bậc tam cấp lẫn vào nền khi đắp cao), chỉ có nghĩa khi có `doc`. Ô móng cứng có bệ (`o`) cao hơn
   * đất thường chung đỉnh thì đất ấy dừng dưới mặt móng một đoạn `cao(chênh)` (chênh: mặt móng trừ mặt thấp nhất của ô
   * đất thường chung đỉnh), thành vách kè thấp quanh móng; dốc thoải bắt đầu từ chân bệ. Không có thì như cũ: đất lên
   * tới mép móng.
   */
  be?: { o: (x: number, z: number) => boolean; cao: (chenh: number) => number };
  /** Màu của ô (x, z) (có thể ngoài lưới). */
  colors: (x: number, z: number, out: TileColors) => void;
  /** Tọa độ thế giới của điểm lưới 0 (ô 0 bắt đầu ở đây). */
  origin: number;
  /** Số ô nới ra ngoài lưới mỗi phía (mặc định `NEN_MARGIN`). */
  margin?: number;
  /**
   * Ô ngoài lưới (x, z) có mặt đất riêng không: trả mặt đất, `null` là nước (như sông: bãi cát, biển phía đông vẽ
   * riêng), `undefined` (hay không có hàm) là lấy theo ô mép lưới gần nhất như thường.
   */
  outside?: (x: number, z: number) => number | null | undefined;
}

/** Số ngẫu nhiên 0..1 lặp lại được cho mỗi nút (i, j) theo hạt giống. */
function hash01(seed: number, i: number, j: number): number {
  let t = (Math.imul(i, 0x27d4eb2d) ^ Math.imul(j, 0x165667b1) ^ Math.imul(seed, 0x9e3779b1)) >>> 0;
  t = Math.imul(t ^ (t >>> 15), 1 | t);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Nhiễu giá trị 0..1 mượt theo hạt giống, mắt lưới cỡ `cell` (dùng chung với bãi bờ sông `baiBo.ts`). */
export function valueNoise(seed: number, cell: number): (x: number, z: number) => number {
  const fade = (t: number) => t * t * (3 - 2 * t);
  return (x, z) => {
    const fx = x / cell;
    const fz = z / cell;
    const i = Math.floor(fx);
    const j = Math.floor(fz);
    const u = fade(fx - i);
    const v = fade(fz - j);
    const a = hash01(seed, i, j) + (hash01(seed, i + 1, j) - hash01(seed, i, j)) * u;
    const b = hash01(seed, i, j + 1) + (hash01(seed, i + 1, j + 1) - hash01(seed, i, j + 1)) * u;
    return a + (b - a) * v;
  };
}

const broad = valueNoise(911, 6);
const fine = valueNoise(377, 1.6);
/** Nhiễu đá lộ: đốm nhỏ rải rác trên dốc cỏ. */
const stoneNoise = valueNoise(5113, 0.7);
/** Nhiễu dịch điểm lấy màu (`MAU_LECH`), mỗi chiều một nhiễu. */
const lechX = valueNoise(7219, 2.3);
const lechZ = valueNoise(3361, 2.3);
/**
 * Điểm lấy màu đất xê dịch tối đa chừng này ô theo nhiễu: ranh màu giữa hai ô khác màu (đất mở và rừng, bậc thấp và bậc
 * cao) lượn như loang chứ không thẳng theo mép ô.
 */
const MAU_LECH = 0.45;

/** Nhiễu màu cỏ 0..1 tại điểm (px, pz) tính theo ô: loang mảng to, lấm tấm mảng nhỏ, liền qua mép ô. */
export function grassNoise(px: number, pz: number): number {
  return broad(px, pz) * 0.7 + fine(px, pz) * 0.3;
}

/** Vị trí bốn đỉnh mỗi chiều trong một ô. */
const OFF = [0, RAMP, 1 - RAMP, 1];

/** Chéo ô con theo cặp đỉnh gần cao bằng nhau hơn: góc lồi thành góc vát, góc lõm chỉ lõm một chút. */
const mainDiagonal = (h00: number, h10: number, h01: number, h11: number) => Math.abs(h00 - h11) <= Math.abs(h10 - h01);

/** Bốn cạnh ô bên cạnh: [dx, dz], kèm cách lấy đỉnh t (0..3) dọc mép chung theo ô này (i, j) và theo ô bên cạnh. */
const SIDES: [number, number, (t: number) => [number, number, number, number]][] = [
  [1, 0, (t) => [3, t, 0, t]],
  [-1, 0, (t) => [0, t, 3, t]],
  [0, 1, (t) => [t, 3, t, 0]],
  [0, -1, (t) => [t, 0, t, 3]],
];

type P3 = [number, number, number];

export class NenDat {
  /** Các mảnh nền. */
  readonly root = new THREE.Group();
  private readonly G: number;
  private readonly LO: number;
  /** Số ô mỗi chiều của khung (cả dải ngoài lưới). */
  private readonly T: number;
  /** Số đỉnh lưới con mỗi chiều. */
  private readonly N: number;
  private readonly chunks: number;
  /** Từng ô trong khung, chỉ số fz · T + fx: mặt đất, sông, giữ phẳng, màu (12 số), màu đã hỏi chưa. */
  private readonly ty: Float32Array;
  private readonly river: Uint8Array;
  private readonly flat: Uint8Array;
  /** Ô móng cứng (giữ phẳng, không theo dốc), ô giữ phẳng mềm, mặt đất đã làm mượt (`computeDoc`). */
  private readonly hard: Uint8Array;
  private readonly soft: Uint8Array;
  /** Ô móng cứng có bệ nền (`NenInput.be`). */
  private readonly be: Uint8Array;
  private readonly doc: Float32Array;
  private readonly col: Float32Array;
  private readonly colDone: Uint8Array;
  /** Độ cao chung từng đỉnh lưới con, chỉ số b · N + a. */
  private readonly H: Float32Array;
  /** Nhiễu cỏ từng đỉnh lưới con, tính một lần. */
  private readonly noise: Float32Array;
  private readonly meshes: (THREE.Mesh | null)[];
  /** Chất liệu: một cái cho cả nền, hay ba cái [mặt đất, kè vách đứng, kè bờ sông] (mỗi mảnh ba nhóm tam giác). */
  private readonly mats: THREE.Material | THREE.Material[];
  private readonly tc: TileColors = { lo: new THREE.Color(), hi: new THREE.Color(), earthTop: new THREE.Color(), earthFoot: new THREE.Color() };
  private readonly sample = new Float32Array(16);

  constructor(
    private readonly input: NenInput,
    material: THREE.Material | THREE.Material[],
  ) {
    this.mats = material;
    const M = input.margin ?? NEN_MARGIN;
    this.G = input.grid;
    this.LO = -M;
    this.T = this.G + 2 * M;
    this.N = 3 * this.T + 1;
    this.chunks = Math.ceil(this.T / CHUNK);
    const TT = this.T * this.T;
    this.ty = new Float32Array(TT);
    this.river = new Uint8Array(TT);
    this.flat = new Uint8Array(TT);
    this.hard = new Uint8Array(TT);
    this.soft = new Uint8Array(TT);
    this.be = new Uint8Array(TT);
    this.doc = new Float32Array(TT);
    this.col = new Float32Array(TT * 12);
    this.colDone = new Uint8Array(TT);
    this.H = new Float32Array(this.N * this.N);
    this.noise = new Float32Array(this.N * this.N).fill(NaN);
    this.meshes = new Array<THREE.Mesh | null>(this.chunks * this.chunks).fill(null);
    for (let f = 0; f < TT; f++) this.readTile(f);
    this.computeDoc();
    this.computeH(0, 0, this.N - 1, this.N - 1);
    for (let c = 0; c < this.meshes.length; c++) this.buildChunk(c);
  }

  /** Các mảnh nền đang có (để chạm chọn ô, để test). */
  get parts(): THREE.Mesh[] {
    return this.meshes.filter((m): m is THREE.Mesh => m !== null);
  }

  /** Báo các ô trong lưới (chỉ số z · grid + x) đã đổi độ cao, đất mở hay giữ phẳng: dựng lại các mảnh quanh đó. */
  update(tiles: Iterable<number>): void {
    const { G, LO, T, N } = this;
    const dirty = new Set<number>();
    let a0 = N;
    let b0 = N;
    let a1 = -1;
    let b1 = -1;
    for (const i of tiles) {
      const x = i % G;
      const z = Math.floor(i / G);
      // Ô mép lưới mang bậc, màu cho cả dải ô ngoài lưới phía ấy.
      const xs = x === 0 ? [LO, 0] : x === G - 1 ? [G - 1, G - 1 - LO] : [x, x];
      const zs = z === 0 ? [LO, 0] : z === G - 1 ? [G - 1, G - 1 - LO] : [z, z];
      for (let fz = zs[0] - LO; fz <= zs[1] - LO && fz < T; fz++) {
        for (let fx = xs[0] - LO; fx <= xs[1] - LO && fx < T; fx++) {
          this.readTile(fz * T + fx);
          a0 = Math.min(a0, 3 * fx);
          b0 = Math.min(b0, 3 * fz);
          a1 = Math.max(a1, 3 * fx + 3);
          b1 = Math.max(b1, 3 * fz + 3);
          // Đỉnh của ô này thuộc cả các ô quanh nó: mảnh chứa các ô ấy đều dựng lại.
          for (let dz = -1; dz <= 1; dz++) {
            for (let dx = -1; dx <= 1; dx++) {
              const ex = fx + dx;
              const ez = fz + dz;
              if (ex >= 0 && ez >= 0 && ex < T && ez < T) dirty.add(Math.floor(ez / CHUNK) * this.chunks + Math.floor(ex / CHUNK));
            }
          }
        }
      }
    }
    if (a1 < 0) return;
    // Dốc thoải lan ra quanh móng: ô nào đổi mặt dốc hay đổi giữ phẳng thì cũng dựng lại.
    const oldDoc = this.doc.slice();
    const oldFlat = this.flat.slice();
    this.computeDoc();
    for (let f = 0; f < T * T; f++) {
      if (oldDoc[f] === this.doc[f] && oldFlat[f] === this.flat[f]) continue;
      const fx = f % T;
      const fz = Math.floor(f / T);
      a0 = Math.min(a0, 3 * fx);
      b0 = Math.min(b0, 3 * fz);
      a1 = Math.max(a1, 3 * fx + 3);
      b1 = Math.max(b1, 3 * fz + 3);
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          const ex = fx + dx;
          const ez = fz + dz;
          if (ex >= 0 && ez >= 0 && ex < T && ez < T) dirty.add(Math.floor(ez / CHUNK) * this.chunks + Math.floor(ex / CHUNK));
        }
      }
    }
    this.computeH(Math.max(a0 - 3, 0), Math.max(b0 - 3, 0), Math.min(a1 + 3, N - 1), Math.min(b1 + 3, N - 1));
    for (const c of dirty) this.buildChunk(c);
  }

  /**
   * Mặt đất làm mượt (`NenInput.doc` lượt): mỗi lượt, mỗi ô đất không phải móng cứng lấy trung bình mặt của nó và tám ô
   * quanh (bỏ ô sông; móng cứng giữ nguyên mặt mình), nên chỗ chênh bậc trải thành sườn thoải vài ô, móng là thềm phẳng
   * trên sườn. `doc[f]` là mặt đã làm mượt. Ô giữ phẳng mềm chỉ giữ phẳng khi nó và các ô quanh đều ngang mặt nó.
   */
  private computeDoc(): void {
    const { T, ty, river, hard, soft, flat, doc } = this;
    doc.set(ty);
    const K = this.input.doc ?? 0;
    let cur = new Float32Array(doc);
    let nxt = new Float32Array(T * T);
    for (let pass = 0; pass < K; pass++) {
      for (let fz = 0; fz < T; fz++) {
        for (let fx = 0; fx < T; fx++) {
          const f = fz * T + fx;
          if (hard[f] || river[f]) {
            nxt[f] = cur[f];
            continue;
          }
          let sum = 0;
          let n = 0;
          for (let dz = -1; dz <= 1; dz++) {
            const nz = Math.min(Math.max(fz + dz, 0), T - 1);
            for (let dx = -1; dx <= 1; dx++) {
              const g = nz * T + Math.min(Math.max(fx + dx, 0), T - 1);
              if (river[g]) continue;
              sum += cur[g];
              n++;
            }
          }
          nxt[f] = sum / n;
        }
      }
      const t = cur;
      cur = nxt;
      nxt = t;
    }
    doc.set(cur);
    for (let f = 0; f < T * T; f++) {
      let level = soft[f] === 1;
      if (level) {
        const fx = f % T;
        const fz = (f - fx) / T;
        for (let dz = -1; dz <= 1 && level; dz++) {
          for (let dx = -1; dx <= 1 && level; dx++) {
            const nx = fx + dx;
            const nz = fz + dz;
            if (nx < 0 || nz < 0 || nx >= T || nz >= T) continue;
            const g = nz * T + nx;
            if (!river[g] && Math.abs(doc[g] - ty[f]) > 1e-4) level = false;
          }
        }
      }
      flat[f] = hard[f] || level ? 1 : 0;
    }
  }

  /** Mặt đất đúng như đã vẽ ở điểm (px, pz) tính theo ô (trong ô sông là đáy sông). */
  heightAt(px: number, pz: number): number {
    const { LO, T } = this;
    const fx = Math.min(Math.max(Math.floor(px) - LO, 0), T - 1);
    const fz = Math.min(Math.max(Math.floor(pz) - LO, 0), T - 1);
    const h = this.local(fx, fz, this.sample);
    const u = Math.min(Math.max(px - (LO + fx), 0), 1);
    const v = Math.min(Math.max(pz - (LO + fz), 0), 1);
    const i = u < RAMP ? 0 : u < 1 - RAMP ? 1 : 2;
    const j = v < RAMP ? 0 : v < 1 - RAMP ? 1 : 2;
    const fu = (u - OFF[i]) / (OFF[i + 1] - OFF[i]);
    const fv = (v - OFF[j]) / (OFF[j + 1] - OFF[j]);
    const h00 = h[j * 4 + i];
    const h10 = h[j * 4 + i + 1];
    const h01 = h[(j + 1) * 4 + i];
    const h11 = h[(j + 1) * 4 + i + 1];
    if (mainDiagonal(h00, h10, h01, h11)) {
      return fv >= fu ? h00 + fu * (h11 - h01) + fv * (h01 - h00) : h00 + fu * (h10 - h00) + fv * (h11 - h10);
    }
    return fu + fv <= 1 ? h00 + fu * (h10 - h00) + fv * (h01 - h00) : h11 + (1 - fu) * (h01 - h11) + (1 - fv) * (h10 - h11);
  }

  dispose(): void {
    for (const m of this.meshes) m?.geometry.dispose();
    this.root.clear();
  }

  /** Đọc lại mặt đất, sông, giữ phẳng của ô khung f; màu hỏi lại khi dựng. */
  private readTile(f: number): void {
    const { G, LO, T, input } = this;
    const x = LO + (f % T);
    const z = LO + Math.floor(f / T);
    const inside = x >= 0 && z >= 0 && x < G && z < G;
    const own = inside ? undefined : input.outside?.(x, z);
    const top = own !== undefined ? own : input.top(Math.min(Math.max(x, 0), G - 1), Math.min(Math.max(z, 0), G - 1));
    this.river[f] = top === null ? 1 : 0;
    this.ty[f] = top ?? input.riverY;
    const flat = top !== null && own === undefined && input.flat(x, z);
    const soft = flat && !!input.soft?.(x, z);
    this.hard[f] = flat && !soft ? 1 : 0;
    this.soft[f] = soft ? 1 : 0;
    this.be[f] = flat && !soft && !!input.be?.o(x, z) ? 1 : 0;
    this.flat[f] = flat ? 1 : 0;
    this.colDone[f] = 0;
  }

  /**
   * Độ cao chung các đỉnh lưới con trong khoảng [a0, a1] × [b0, b1]. Đỉnh giáp sông, hay chỉ giữa các ô thường: mặt thấp
   * nhất trong các ô chứa đỉnh ấy. Đỉnh có ô giữ phẳng: mặt thấp nhất của các ô giữ phẳng (ô thường quanh đó dốc lên
   * tới mép móng, hai móng khác độ cao thì móng cao dựng vách; móng có bệ cao hơn đất thường chung đỉnh thì đất dừng ở
   * chân bệ, `NenInput.be`). Đỉnh giữa các ô thường có ô trong dốc thoải: trung bình mặt dốc các ô ấy. Rồi phần giữa ô thường có mép cao hơn mặt ô (ô trong dốc) nội suy từ bốn mép cho dốc liền.
   */
  private computeH(a0: number, b0: number, a1: number, b1: number): void {
    const { T, N, ty, H, flat, river, doc, be } = this;
    const beCao = this.input.doc ? this.input.be?.cao : undefined;
    const q4 = [0, 0, 0, 0];
    for (let b = b0; b <= b1; b++) {
      const j = Math.min(Math.floor(b / 3), T - 1);
      const j2 = b % 3 === 0 && b > 0 && b < N - 1 ? j - 1 : j;
      for (let a = a0; a <= a1; a++) {
        const i = Math.min(Math.floor(a / 3), T - 1);
        const i2 = a % 3 === 0 && a > 0 && a < N - 1 ? i - 1 : i;
        for (let q = 0; q < 4; q++) q4[q] = (q < 2 ? j : j2) * T + (q % 2 ? i2 : i);
        let low = Infinity;
        let lowF = Infinity;
        let lowG = Infinity;
        let coBe = false;
        let wet = false;
        let sum = 0;
        let n = 0;
        for (let q = 0; q < 4; q++) {
          const f = q4[q];
          // Cùng một ô đếm một lần (đỉnh giữa mép, giữa ô).
          if (q4.indexOf(f) !== q) continue;
          low = Math.min(low, ty[f]);
          if (river[f]) wet = true;
          else if (flat[f]) {
            if (ty[f] < lowF) coBe = false;
            if (ty[f] <= lowF) coBe ||= be[f] === 1;
            lowF = Math.min(lowF, ty[f]);
          } else {
            sum += doc[f];
            n++;
            lowG = Math.min(lowG, ty[f]);
          }
        }
        let y = wet || !this.input.doc ? low : lowF < Infinity ? lowF : sum / n;
        // Bệ nền: móng cao hơn đất thường chung đỉnh thì đất dừng ở chân bệ (không thấp hơn mặt dốc vốn có ở đỉnh ấy).
        if (!wet && beCao && coBe && n && lowF - lowG > 1e-4) y = Math.max(lowF - beCao(lowF - lowG), Math.min(lowF, sum / n));
        H[b * N + a] = y;
      }
    }
    // Phần giữa ô trong dốc: nội suy Coons từ bốn mép (mép đã tính ở trên).
    const fx0 = Math.ceil(a0 / 3);
    const fz0 = Math.ceil(b0 / 3);
    const fx1 = Math.floor(a1 / 3) - 1;
    const fz1 = Math.floor(b1 / 3) - 1;
    for (let fz = fz0; fz <= fz1; fz++) {
      for (let fx = fx0; fx <= fx1; fx++) {
        const f = fz * T + fx;
        if (river[f] || flat[f]) continue;
        const at = (i: number, k: number) => H[(3 * fz + k) * N + 3 * fx + i];
        if (!this.input.doc) continue;
        const c00 = at(0, 0);
        const c30 = at(3, 0);
        const c03 = at(0, 3);
        const c33 = at(3, 3);
        for (let k = 1; k <= 2; k++) {
          for (let i = 1; i <= 2; i++) {
            const u = OFF[i];
            const v = OFF[k];
            H[(3 * fz + k) * N + 3 * fx + i] =
              (1 - u) * at(0, k) + u * at(3, k) + (1 - v) * at(i, 0) + v * at(i, 3) - ((1 - u) * (1 - v) * c00 + u * (1 - v) * c30 + (1 - u) * v * c03 + u * v * c33);
          }
        }
      }
    }
  }

  /** Độ cao 4×4 đỉnh của ô khung (fx, fz) như ô ấy vẽ: ô giữ phẳng thì phẳng trọn ô. */
  private local(fx: number, fz: number, out: Float32Array): Float32Array {
    const { T, N, H } = this;
    const f = fz * T + fx;
    if (this.flat[f]) return out.fill(this.ty[f]);
    const a0 = 3 * fx;
    const b0 = 3 * fz;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) out[j * 4 + i] = H[(b0 + j) * N + a0 + i];
    return out;
  }

  /** Màu ô khung f (12 số: cỏ lo, cỏ hi, đất trên, đất chân), hỏi một lần; trả chỗ bắt đầu trong `col`. */
  private colors(f: number): number {
    if (!this.colDone[f]) {
      const { tc, T, LO } = this;
      this.input.colors(LO + (f % T), LO + Math.floor(f / T), tc);
      const o = f * 12;
      const c = this.col;
      c[o] = tc.lo.r;
      c[o + 1] = tc.lo.g;
      c[o + 2] = tc.lo.b;
      c[o + 3] = tc.hi.r;
      c[o + 4] = tc.hi.g;
      c[o + 5] = tc.hi.b;
      c[o + 6] = tc.earthTop.r;
      c[o + 7] = tc.earthTop.g;
      c[o + 8] = tc.earthTop.b;
      c[o + 9] = tc.earthFoot.r;
      c[o + 10] = tc.earthFoot.g;
      c[o + 11] = tc.earthFoot.b;
      this.colDone[f] = 1;
    }
    return f * 12;
  }

  /**
   * Màu cỏ (lo, hi: 6 số) ở điểm (px, pz) tính theo ô: pha song tuyến từ màu bốn ô có tâm quanh điểm ấy, điểm lấy màu
   * xê dịch theo nhiễu (`MAU_LECH`), bỏ ô sông. Màu mỗi ô (theo bậc đất, đất mở hay rừng) vì thế loang qua mép ô, nền
   * không lộ mảng vuông. Không có ô đất nào quanh thì lấy màu ô `own`.
   */
  private blendColor(px: number, pz: number, own: number, out: Float32Array): Float32Array {
    const { T, LO, col, river } = this;
    const u = px + (lechX(px, pz) - 0.5) * 2 * MAU_LECH - 0.5 - LO;
    const v = pz + (lechZ(px, pz) - 0.5) * 2 * MAU_LECH - 0.5 - LO;
    const i = Math.floor(u);
    const j = Math.floor(v);
    const fu = u - i;
    const fv = v - j;
    out.fill(0);
    let sum = 0;
    for (let dj = 0; dj <= 1; dj++) {
      const fz = Math.min(Math.max(j + dj, 0), T - 1);
      const wz = dj ? fv : 1 - fv;
      for (let di = 0; di <= 1; di++) {
        const w = (di ? fu : 1 - fu) * wz;
        const f = fz * T + Math.min(Math.max(i + di, 0), T - 1);
        if (w <= 0 || river[f]) continue;
        const o = this.colors(f);
        for (let k = 0; k < 6; k++) out[k] += col[o + k] * w;
        sum += w;
      }
    }
    if (sum < 1e-6) {
      const o = this.colors(own);
      for (let k = 0; k < 6; k++) out[k] = col[o + k];
    } else for (let k = 0; k < 6; k++) out[k] /= sum;
    return out;
  }

  /** Nhiễu cỏ ở đỉnh lưới con l (điểm px, pz tính theo ô). */
  private noiseAt(l: number, px: number, pz: number): number {
    let n = this.noise[l];
    if (Number.isNaN(n)) n = this.noise[l] = grassNoise(px, pz) * 1.25 - 0.1;
    return n;
  }

  /** Điểm của đỉnh lưới con (a, b) theo độ cao chung. */
  private point(a: number, b: number): P3 {
    return [this.LO + Math.floor(a / 3) + OFF[a % 3], this.H[b * this.N + a], this.LO + Math.floor(b / 3) + OFF[b % 3]];
  }

  /**
   * Pháp tuyến mượt ở đỉnh lưới con (a, b): cộng pháp tuyến các mặt dốc chung đỉnh ấy (trong bốn ô con quanh đỉnh),
   * để góc lồi, góc lõm bớt gãy khúc như răng cưa. Ô giữ phẳng, ô sông không có mặt dốc.
   */
  private smoothAt(a: number, b: number, out: THREE.Vector3): THREE.Vector3 {
    const { T, N } = this;
    out.set(0, 0, 0);
    for (let cb = b - 1; cb <= b; cb++) {
      for (let ca = a - 1; ca <= a; ca++) {
        if (ca < 0 || cb < 0 || ca >= N - 1 || cb >= N - 1) continue;
        const f = Math.floor(cb / 3) * T + Math.floor(ca / 3);
        if (this.river[f] || this.flat[f]) continue;
        const p00 = this.point(ca, cb);
        const p10 = this.point(ca + 1, cb);
        const p01 = this.point(ca, cb + 1);
        const p11 = this.point(ca + 1, cb + 1);
        const corner = (ca === a ? 0 : 1) + (cb === b ? 0 : 2);
        // Hai tam giác của ô con như khi dựng; chỉ lấy tam giác có đỉnh (a, b).
        const tris: [P3, P3, P3, number[]][] = mainDiagonal(p00[1], p10[1], p01[1], p11[1])
          ? [
              [p00, p01, p11, [0, 2, 3]],
              [p00, p11, p10, [0, 3, 1]],
            ]
          : [
              [p00, p01, p10, [0, 2, 1]],
              [p10, p01, p11, [1, 2, 3]],
            ];
        for (const [v0, v1, v2, has] of tris) {
          if (!has.includes(corner)) continue;
          const ux = v0[0] - v1[0];
          const uy = v0[1] - v1[1];
          const uz = v0[2] - v1[2];
          const vx = v2[0] - v1[0];
          const vy = v2[1] - v1[1];
          const vz = v2[2] - v1[2];
          const nx = vy * uz - vz * uy;
          const ny = vz * ux - vx * uz;
          const nz = vx * uy - vy * ux;
          if (ny >= Math.hypot(nx, ny, nz) * 0.999) continue;
          out.x += nx;
          out.y += ny;
          out.z += nz;
        }
      }
    }
    return out.lengthSq() > 0 ? out.normalize() : out.set(0, 1, 0);
  }

  /** Dựng lại mảnh c. */
  private buildChunk(c: number): void {
    const { T, N, LO, input } = this;
    const old = this.meshes[c];
    if (old) {
      this.root.remove(old);
      old.geometry.dispose();
      this.meshes[c] = null;
    }
    const fx0 = (c % this.chunks) * CHUNK;
    const fz0 = Math.floor(c / this.chunks) * CHUNK;
    // Tam giác: chín số tọa độ (theo ô), loại (0 mặt đất, 1 vách đứng xuống đất, 2 vách đứng xuống sông), ô khung,
    // mặt ô của vách (để tính tọa độ ảnh kè từ mép trên) và đỉnh lưới con (vách: −1).
    const pos: number[] = [];
    const wtop: number[] = [];
    const kind: number[] = [];
    const tile: number[] = [];
    const lat: number[] = [];
    const mine = new Float32Array(16);
    const theirs = new Float32Array(16);
    let h: Float32Array = mine;
    let cx = 0;
    let cz = 0;
    let ct = 0;
    let a0 = 0;
    let b0 = 0;
    const tri = (k: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) => {
      pos.push(x0, y0, z0, x1, y1, z1, x2, y2, z2);
      kind.push(k);
      tile.push(ct);
      wtop.push(this.ty[ct]);
    };
    const surf = (i0: number, j0: number, i1: number, j1: number, i2: number, j2: number) => {
      tri(0, cx + OFF[i0], h[j0 * 4 + i0], cz + OFF[j0], cx + OFF[i1], h[j1 * 4 + i1], cz + OFF[j1], cx + OFF[i2], h[j2 * 4 + i2], cz + OFF[j2]);
      lat.push((b0 + j0) * N + a0 + i0, (b0 + j1) * N + a0 + i1, (b0 + j2) * N + a0 + i2);
    };
    for (let fz = fz0; fz < Math.min(fz0 + CHUNK, T); fz++) {
      for (let fx = fx0; fx < Math.min(fx0 + CHUNK, T); fx++) {
        const t = fz * T + fx;
        if (this.river[t]) continue;
        h = this.local(fx, fz, mine);
        const y = this.ty[t];
        cx = LO + fx;
        cz = LO + fz;
        ct = t;
        a0 = 3 * fx;
        b0 = 3 * fz;
        let level = true;
        for (let q = 0; q < 16 && level; q++) level = h[q] === y;
        if (level) {
          // Ô phẳng trọn: hai tam giác. Đỉnh mép của ô bên cạnh nằm thẳng hàng trên mép này (cùng độ cao y).
          surf(0, 0, 0, 3, 3, 0);
          surf(3, 0, 0, 3, 3, 3);
        } else {
          for (let j = 0; j < 3; j++) {
            for (let i = 0; i < 3; i++) {
              if (mainDiagonal(h[j * 4 + i], h[j * 4 + i + 1], h[(j + 1) * 4 + i], h[(j + 1) * 4 + i + 1])) {
                surf(i, j, i, j + 1, i + 1, j + 1);
                surf(i, j, i + 1, j + 1, i + 1, j);
              } else {
                surf(i, j, i, j + 1, i + 1, j);
                surf(i + 1, j, i, j + 1, i + 1, j + 1);
              }
            }
          }
        }
        // Vách đứng: mép ô giữ phẳng cao hơn mép ô bên cạnh (ô giữ phẳng thấp hơn, hay sông) thì dựng vách xuống mép ấy.
        if (!this.flat[t]) continue;
        for (const [dx, dz, pick] of SIDES) {
          const nx = fx + dx;
          const nz = fz + dz;
          if (nx < 0 || nz < 0 || nx >= T || nz >= T) continue;
          const wet = this.river[nz * T + nx] === 1;
          if (!wet) this.local(nx, nz, theirs);
          // Mặt vách quay ra phía ô bên cạnh (đỉnh s → s + 1 chạy theo chiều tăng của trục dọc mép).
          const outward = dx === -1 || dz === 1;
          for (let s = 0; s < 3; s++) {
            const [i0, j0, ni0, nj0] = pick(s);
            const [i1, j1, ni1, nj1] = pick(s + 1);
            const top0 = mine[j0 * 4 + i0];
            const top1 = mine[j1 * 4 + i1];
            const bot0 = Math.min(top0, wet ? input.riverY : theirs[nj0 * 4 + ni0]);
            const bot1 = Math.min(top1, wet ? input.riverY : theirs[nj1 * 4 + ni1]);
            const x0 = cx + OFF[i0];
            const z0 = cz + OFF[j0];
            const x1 = cx + OFF[i1];
            const z1 = cz + OFF[j1];
            // Đầu nào vách không cao hơn ô bên cạnh thì vách ở đoạn ấy chỉ là một tam giác.
            const wk = wet ? 2 : 1;
            if (top0 - bot0 > 1e-6) {
              if (outward) tri(wk, x0, top0, z0, x0, bot0, z0, x1, bot1, z1);
              else tri(wk, x0, top0, z0, x1, bot1, z1, x0, bot0, z0);
              lat.push(-1, -1, -1);
            }
            if (top1 - bot1 > 1e-6) {
              if (outward) tri(wk, x0, top0, z0, x1, bot1, z1, x1, top1, z1);
              else tri(wk, x0, top0, z0, x1, top1, z1, x1, bot1, z1);
              lat.push(-1, -1, -1);
            }
          }
        }
      }
    }

    const count = kind.length;
    if (!count) return;
    const position = new Float32Array(count * 9);
    const normal = new Float32Array(count * 9);
    const color = new Float32Array(count * 9);
    const uv = new Float32Array(count * 6);
    // Mặt đất trước, rồi vách xuống đất, vách xuống sông: mỗi loại một nhóm tam giác liền nhau (một chất liệu).
    const many = Array.isArray(this.mats);
    const slot = new Int32Array(count);
    const groups = [0, 0, 0];
    for (let f = 0; f < count; f++) groups[many ? kind[f] : 0]++;
    const start = [0, groups[0], groups[0] + groups[1]];
    const next = start.slice();
    for (let f = 0; f < count; f++) slot[f] = next[many ? kind[f] : 0]++;
    const smooth = new Map<number, THREE.Vector3>();
    const col = this.col;
    const mau = new Float32Array(6);
    const origin = input.origin;
    for (let f = 0; f < count; f++) {
      const o = f * 9;
      const q = slot[f] * 9;
      // Pháp tuyến mặt: (v2 − v1) × (v0 − v1), như three.js tính mặt trước.
      const ux = pos[o] - pos[o + 3];
      const uy = pos[o + 1] - pos[o + 4];
      const uz = pos[o + 2] - pos[o + 5];
      const vx = pos[o + 6] - pos[o + 3];
      const vy = pos[o + 7] - pos[o + 4];
      const vz = pos[o + 8] - pos[o + 5];
      const cxn = vy * uz - vz * uy;
      const cyn = vz * ux - vx * uz;
      const czn = vx * uy - vy * ux;
      const len = Math.hypot(cxn, cyn, czn) || 1;
      const wall = kind[f] !== 0;
      const sloped = wall || cyn / len < 0.999;
      const tcO = this.colors(tile[f]);
      const lo = Math.min(pos[o + 1], pos[o + 4], pos[o + 7]);
      const hi = Math.max(pos[o + 1], pos[o + 4], pos[o + 7]);
      for (let k = 0; k < 3; k++) {
        const src = o + k * 3;
        const v = q + k * 3;
        const px = pos[src];
        const py = pos[src + 1];
        const pz = pos[src + 2];
        if (wall) {
          // Ảnh kè: u chạy dọc mép (mép vách nằm trên một trục nên x + z là đủ), v từ mép trên ô xuống.
          uv[slot[f] * 6 + k * 2] = px + pz;
          uv[slot[f] * 6 + k * 2 + 1] = 1 - (wtop[f] - py) / KE_V;
        }
        position[v] = px + origin;
        position[v + 1] = py;
        position[v + 2] = pz + origin;
        const l = lat[f * 3 + k];
        let nx = cxn / len;
        let ny = cyn / len;
        let nz = czn / len;
        if (sloped && !wall) {
          let s = smooth.get(l);
          if (!s) smooth.set(l, (s = this.smoothAt(l % N, Math.floor(l / N), new THREE.Vector3())));
          nx = s.x;
          ny = s.y;
          nz = s.z;
        }
        normal[v] = nx;
        normal[v + 1] = ny;
        normal[v + 2] = nz;
        // Cỏ loang giữa hai sắc theo nhiễu; màu các ô pha qua mép ô (`blendColor`).
        let r = 0;
        let g = 0;
        let bl = 0;
        if (!wall) {
          const t = this.noiseAt(l, px, pz);
          this.blendColor(px, pz, tile[f], mau);
          r = mau[0] + (mau[3] - mau[0]) * t;
          g = mau[1] + (mau[4] - mau[1]) * t;
          bl = mau[2] + (mau[5] - mau[2]) * t;
        }
        if (wall && many) {
          // Kè có ảnh riêng: màu đỉnh chỉ tối dần xuống chân vách (nhân với ảnh).
          const shade = 0.72 + 0.28 * (hi > lo ? (py - lo) / (hi - lo) : 1);
          r = g = bl = shade;
        } else if (sloped) {
          // Mép trên dốc sáng hơn chân dốc; dốc vừa lẫn cỏ, vách đứng của ô giữ phẳng toàn đất.
          const u = hi > lo ? (py - lo) / (hi - lo) : 1;
          const er = col[tcO + 9] + (col[tcO + 6] - col[tcO + 9]) * u;
          const eg = col[tcO + 10] + (col[tcO + 7] - col[tcO + 10]) * u;
          const eb = col[tcO + 11] + (col[tcO + 8] - col[tcO + 11]) * u;
          // Sườn thoải giữ màu cỏ cho đồng màu (chủ dự án: không cần màu nâu đất); chỉ vách đứng mới toàn đất.
          const mix = wall ? 1 : 0;
          r += (er - r) * mix;
          g += (eg - g) * mix;
          bl += (eb - bl) * mix;
          // Đá lộ rải rác trên dốc tự nhiên.
          if (!wall) {
            const sn = stoneNoise(px, pz);
            if (sn > STONE_AT) {
              const a = Math.min(1, (sn - STONE_AT) * 9) * Math.min(1, (1 - ny) * 3);
              r += (STONE.r - r) * a;
              g += (STONE.g - g) * a;
              bl += (STONE.b - bl) * a;
            }
          }
        }
        color[v] = r;
        color[v + 1] = g;
        color[v + 2] = bl;
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
    if (many) {
      geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      for (let k = 0; k < 3; k++) if (groups[k]) geometry.addGroup(start[k] * 3, groups[k] * 3, k);
    }
    geometry.computeBoundingSphere();
    geometry.computeBoundingBox();
    const mesh = new THREE.Mesh(geometry, this.mats);
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    this.meshes[c] = mesh;
    this.root.add(mesh);
  }
}
