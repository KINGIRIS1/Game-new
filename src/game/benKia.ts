// Vùng đất bên kia sông: bờ nam sông Đà và bờ đông sông Thao, mỗi bờ 10 khoảnh dọc sông × 3 khoảnh vào trong
// (khoảnh 5×5 ô). Bắc cầu qua sông thì khoảnh đầu cầu bên kia được dò và mở; sai trinh sát dò dần từng khoảnh, thấy
// điểm lạ (đồn giặc, bản làng, đặc sản đất, của chôn) cố định, mọi máy như nhau. Đất bên kia không mua bằng của:
// mỗi khoảnh thuộc vùng của một đồn giặc, dẹp đồn thì cả vùng về tay ta. Không phụ thuộc DOM hay Three.js.

import { startFieldBattle, type Battle, type HeroKind, type HeroSetup, type RaidSide } from './battle';
import { baiOf } from './baiChien';
import { inChapter3 } from './coLoa';
import { inChapter4 } from './chuong4';
import {
  BEN_KIA_DIEN,
  BUILDINGS,
  DAC_SAN_BONUS,
  FAR_RAID_EVERY,
  RESOURCE_IDS,
  TREASURE_SHARE,
  VILLAGE_GIFT,
  VILLAGE_SHARE,
  SCOUT_COST,
  SCOUT_MS,
  SCOUT_TWO_DIEN,
  UNIT_TYPES,
  isBridge,
  type BuildingType,
  type Chapter,
  type Cost,
  type Resources,
  type EnemyType,
  type NuTuongId,
  type Row,
  type Terrain,
  type UnitType,
} from './defs';
import { armySpace, fieldCap } from './doanhTrai';
import { canAfford, countOf, dienLevel, gain, occupancy, pay, troopBonus, type Building, type FailReason, type GameState, type Result } from './game';
import { inChapter2, restAfter, tuongChonCheck, tuongChonDuoc, tuongMacDinh, tuongRa } from './son';
import { inChapter5 } from './chuong5';
import { huanTiers } from './thuThach';
import { pendingBuildings } from './xay';
import { phoTuongCheck, phoTuongOf, rememberPhoTuong } from './nuTuong';
import { openMask } from './khoanh';
import { FAR_FOREST, FOREST_BAND, GRID, KHOANH, RIVER_END, RIVER_START, farBankOf } from './map';
import { roiDo } from './trangBi';
import { ganLienKet, ghiThan } from './lienKet';
import { truQuanNga } from './nhaThuoc';

const ok = <T>(value: T): Result<T> => ({ ok: true, value });
const fail = (reason: FailReason): Result<never> => ({ ok: false, reason });

export type Bank = 'nam' | 'dong';
export const BANKS: readonly Bank[] = ['nam', 'dong'];
/** Mỗi bờ có chừng này khoảnh dọc sông và chừng này khoảnh từ bờ sông vào tới dải rừng ngoài cùng. */
export const FAR_ALONG = 10;
export const FAR_DEEP = 3;
const PER_BANK = FAR_ALONG * FAR_DEEP;
export const FAR_PLOTS = 2 * PER_BANK;

/** Một khoảnh bên kia: bờ nào, thứ mấy dọc sông (`i`, từ tây hay từ bắc), hàng mấy tính từ bờ sông (`j`). */
export interface Plot {
  bank: Bank;
  i: number;
  j: number;
}

export const plotId = (bank: Bank, i: number, j: number): number => (bank === 'nam' ? 0 : PER_BANK) + j * FAR_ALONG + i;

export function plotOf(id: number): Plot {
  const bank: Bank = id < PER_BANK ? 'nam' : 'dong';
  const k = id % PER_BANK;
  return { bank, i: k % FAR_ALONG, j: Math.floor(k / FAR_ALONG) };
}

export const validPlot = (id: number): boolean => Number.isInteger(id) && id >= 0 && id < FAR_PLOTS;

/** Góc khoảnh (ô nhỏ nhất theo x và z). Bờ nam: dọc theo x, vào trong theo z; bờ đông thì ngược lại. */
export function plotOrigin(id: number): { x: number; z: number } {
  const { bank, i, j } = plotOf(id);
  const along = FOREST_BAND + KHOANH * i;
  const deep = RIVER_END + KHOANH * j;
  return bank === 'nam' ? { x: along, z: deep } : { x: deep, z: along };
}

/** Khoảnh bên kia chứa ô (x, z), hay null nếu ô không thuộc khoảnh nào bên kia (bên này, sông, rừng ngoài cùng). */
export function plotAt(x: number, z: number): number | null {
  if (z >= RIVER_END && z < FAR_FOREST && x >= FOREST_BAND && x < RIVER_START) {
    return plotId('nam', Math.floor((x - FOREST_BAND) / KHOANH), Math.floor((z - RIVER_END) / KHOANH));
  }
  if (x >= RIVER_END && x < FAR_FOREST && z >= FOREST_BAND && z < RIVER_START) {
    return plotId('dong', Math.floor((z - FOREST_BAND) / KHOANH), Math.floor((x - RIVER_END) / KHOANH));
  }
  return null;
}

/** Các khoảnh kề cạnh (4 hướng) cùng bờ. */
export function plotNeighbors(id: number): number[] {
  const { bank, i, j } = plotOf(id);
  const out: number[] = [];
  for (const [di, dj] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    const ni = i + di;
    const nj = j + dj;
    if (ni >= 0 && ni < FAR_ALONG && nj >= 0 && nj < FAR_DEEP) out.push(plotId(bank, ni, nj));
  }
  return out;
}

// ---------- Điểm lạ ----------

/** Nghề của bản làng: trồng lúa (gạo), mò ốc (vỏ ốc), thợ đá (đất đá), thợ rèn (sắt). */
export type Nghe = 'lua' | 'oc' | 'da' | 'ren';
export type Dat = 'phuSa' | 'nuiDa' | 'moSat';
/** Bậc đồn: 1–4 là đồn giặc của điểm lạ (chương 1–4), 5 là đồn quân Hán đóng lại chỗ đồn bậc 4 cũ (chương 5). */
export type Tier = 1 | 2 | 3 | 4 | 5;

/** Điểm lạ trên một khoảnh bên kia: đồn giặc (bậc theo chương), bản làng (theo nghề), đặc sản đất, của chôn. */
export type Poi = { kind: 'don'; tier: Tier } | { kind: 'lang'; nghe: Nghe } | { kind: 'dacSan'; dat: Dat } | { kind: 'cua' };

/**
 * Sáu đồn mỗi bờ (`i`, `j` như `Plot`), hai bờ chung khung đồn: bậc 1 sát sông, bậc 2 hàng giữa, bậc 3–4 sát rừng.
 * Ngã ba sông (gần kinh đô) ở phía `i` = 9.
 */
const CAMP_SPOTS: [number, number, Tier][] = [
  [3, 0, 1],
  [8, 0, 1],
  [1, 1, 2],
  [5, 1, 2],
  [7, 2, 3],
  [3, 2, 4],
];

/**
 * Vùng của từng đồn (chỉ số trong `CAMP_SPOTS`), theo hàng `j` rồi khoảnh `i`. Mỗi khoảnh thuộc vùng một đồn; dẹp đồn
 * thì cả vùng về tay ta. Vùng đồn bậc 1 gần ngã ba có một đặc sản và một của chôn, khai phá được từ chương 1; làng
 * và đặc sản khác nằm trong vùng đồn bậc 2–4 (`benKia.test.ts` canh).
 */
const REGION: number[][] = [
  // j = 0 (sát sông)
  [2, 2, 0, 0, 0, 3, 1, 1, 1, 1],
  // j = 1
  [2, 2, 2, 0, 3, 3, 3, 4, 1, 1],
  // j = 2 (sát rừng)
  [2, 2, 5, 5, 5, 3, 4, 4, 4, 1],
];

const LAYOUT: Record<Bank, [number, number, Poi][]> = {
  nam: [
    [4, 1, { kind: 'lang', nghe: 'lua' }],
    [0, 0, { kind: 'lang', nghe: 'oc' }],
    [8, 1, { kind: 'dacSan', dat: 'phuSa' }],
    [0, 1, { kind: 'dacSan', dat: 'phuSa' }],
    [6, 2, { kind: 'dacSan', dat: 'nuiDa' }],
    [9, 2, { kind: 'cua' }],
    [2, 2, { kind: 'cua' }],
  ],
  dong: [
    [4, 1, { kind: 'lang', nghe: 'da' }],
    [0, 0, { kind: 'lang', nghe: 'ren' }],
    [8, 1, { kind: 'dacSan', dat: 'nuiDa' }],
    [0, 1, { kind: 'dacSan', dat: 'moSat' }],
    [6, 2, { kind: 'dacSan', dat: 'moSat' }],
    [9, 2, { kind: 'cua' }],
    [2, 2, { kind: 'cua' }],
  ],
};

const POIS = new Map<number, Poi>();
for (const bank of BANKS) {
  for (const [i, j, tier] of CAMP_SPOTS) POIS.set(plotId(bank, i, j), { kind: 'don', tier });
  for (const [i, j, poi] of LAYOUT[bank]) POIS.set(plotId(bank, i, j), poi);
}

/** Điểm lạ trên khoảnh `id` (có hay không, chưa xét đã dò chưa). */
export const poiAt = (id: number): Poi | undefined => POIS.get(id);

/** Mọi khoảnh có điểm lạ. */
export const poiPlots = (): number[] => [...POIS.keys()];

/** Khoảnh có đồn giặc giữ vùng của khoảnh `id`. */
export function campOf(id: number): number {
  const { bank, i, j } = plotOf(id);
  const [ci, cj] = CAMP_SPOTS[REGION[j][i]];
  return plotId(bank, ci, cj);
}

/** Các khoảnh trong vùng của đồn đóng ở khoảnh `camp`. */
export function regionOf(camp: number): number[] {
  const { bank } = plotOf(camp);
  const out: number[] = [];
  for (let k = 0; k < PER_BANK; k++) {
    const id = plotId(bank, 0, 0) + k;
    if (campOf(id) === camp) out.push(id);
  }
  return out;
}

// ---------- Trạng thái ----------

export interface BenKiaState {
  /** Khoảnh bên kia đã dò: thấy địa hình và điểm lạ. */
  known: number[];
  /** Khoảnh bên kia đã mở: xây được. */
  open: number[];
  /** Trinh sát đang đi: dò khoảnh nào, lúc đi và lúc tới (đồng hồ chơi). */
  scouts: { plot: number; from: number; at: number }[];
  /** Đồn giặc đã dẹp (khoảnh). */
  cleared: number[];
  /**
   * Đồn quân Hán (bậc 5) đã dẹp (khoảnh đồn bậc 4 cũ). Trường tùy chọn, không lên phiên bản lưu: bản lưu cũ không có
   * là chưa dẹp đồn nào.
   */
  han?: number[];
  /** Bản làng đã về theo (khoảnh). */
  villages: number[];
  /** Của chôn đã đào (khoảnh). */
  dug: number[];
  /** Số lính mỗi binh chủng đóng ở đồn biên mỗi bờ (lấy từ lính giữ kinh đô, không thêm chỗ quân). */
  garrison: Record<Bank, Record<UnitType, number>>;
}

export const noGarrison = (): Record<Bank, Record<UnitType, number>> => ({ nam: { giao: 0, cung: 0, voi: 0, no: 0 }, dong: { giao: 0, cung: 0, voi: 0, no: 0 } });

export function initialBenKia(): BenKiaState {
  return { known: [], open: [], scouts: [], cleared: [], villages: [], dug: [], garrison: noGarrison() };
}

/** Khoảnh `id` còn đồn giặc chưa dẹp. */
export function hasCamp(state: GameState, id: number): boolean {
  return poiAt(id)?.kind === 'don' && !state.benKia.cleared.includes(id);
}

/** Đồn quân Hán (bậc 5) đóng lại ở chỗ đồn bậc này khi đồn cũ đã dẹp. */
export const HAN_CHO: Tier = 4;

/** Đồn quân Hán đã dẹp ở khoảnh `id`. */
export const hanDaDep = (state: GameState, id: number): boolean => (state.benKia.han ?? []).includes(id);

/**
 * Đồn quân Hán đang đứng ở khoảnh `id`: chỗ đồn bậc 4 (`HAN_CHO`) đã dẹp, đã vào chương 5, chưa dẹp đồn quân Hán.
 * Đồn quân Hán không giữ vùng: đất quanh vẫn của ta.
 */
export function hasHan(state: GameState, id: number): boolean {
  return campTier(id) === HAN_CHO && state.benKia.cleared.includes(id) && inChapter5(state) && !hanDaDep(state, id);
}

/**
 * Ô (x, z) thuộc nền trại cũ ở khoảnh đồn bậc `HAN_CHO` đã dẹp mà chưa dẹp đồn quân Hán: 3×3 ô giữa khoảnh, chỗ quân
 * Hán đắp đồn lại ở chương 5 (`hasHan`), nên không dựng công trình (sau duyệt PR đợt 9: không thì mô hình đồn đè nhà).
 * Dẹp xong đồn quân Hán thì dựng được.
 */
export function nenHan(state: GameState, x: number, z: number): boolean {
  const id = plotAt(x, z);
  if (id === null || campTier(id) !== HAN_CHO || !state.benKia.cleared.includes(id) || hanDaDep(state, id)) return false;
  const o = plotOrigin(id);
  return x > o.x && x < o.x + 4 && z > o.z && z < o.z + 4;
}

/**
 * Nền trại cũ ở khoảnh `id` đã có công trình (bản lưu từ trước khi chặn `nenHan`): đồn quân Hán chỉ vẽ dấu nhỏ, không
 * vẽ đè lên nhà.
 */
export function nenHanChiem(state: GameState, id: number): boolean {
  const o = plotOrigin(id);
  const grid = occupancy(state);
  for (let x = o.x + 1; x < o.x + 4; x++) for (let z = o.z + 1; z < o.z + 4; z++) if (grid[z * GRID + x]) return true;
  return false;
}

/** Móng (x, z, w, d) chồng lên nền trại cũ chừa cho đồn quân Hán (`nenHan`). */
export function chanNenHan(state: GameState, x: number, z: number, w: number, d: number): boolean {
  for (let dx = 0; dx < w; dx++) for (let dz = 0; dz < d; dz++) if (nenHan(state, x + dx, z + dz)) return true;
  return false;
}

/** Bậc đồn đang đứng ở khoảnh `id`: đồn giặc chưa dẹp (1–4), đồn quân Hán (5), hay null khi không còn đồn nào. */
export function donBac(state: GameState, id: number): Tier | null {
  if (hasCamp(state, id)) return campTier(id);
  return hasHan(state, id) ? 5 : null;
}

/** Khoảnh `id` còn thuộc vùng một đồn giặc chưa dẹp (chưa về tay ta). */
export function plotHeld(state: GameState, id: number): boolean {
  return !state.benKia.cleared.includes(campOf(id));
}

export const plotKnown = (state: GameState, id: number): boolean => state.benKia.known.includes(id);
export const plotOpen = (state: GameState, id: number): boolean => state.benKia.open.includes(id);

/**
 * Thêm các khoảnh vào danh sách đã dò (và đã mở, nếu `open`). Thay mảng mới để mặt nạ đất đã mở tính lại. Khoảnh vừa
 * mở có của chôn thì đào luôn; trả về của đào được.
 */
export function revealPlots(state: GameState, ids: number[], open = false): Cost {
  const k = state.benKia;
  const known = ids.filter((id) => !k.known.includes(id));
  if (known.length) k.known = [...k.known, ...known].sort((a, b) => a - b);
  if (!open) return {};
  const fresh = ids.filter((id) => !k.open.includes(id));
  if (fresh.length) k.open = [...k.open, ...fresh].sort((a, b) => a - b);
  const dug: Cost = {};
  for (const id of fresh) {
    const got = digTreasure(state, id);
    for (const r of RESOURCE_IDS) if (got[r]) dug[r] = (dug[r] ?? 0) + got[r]!;
  }
  return dug;
}

/** Ô (x, z) thuộc giữa bản làng (3×3 ô giữa khoảnh có làng): nhà làng đứng đó, không dựng công trình được. */
export function villageCore(x: number, z: number): boolean {
  const id = plotAt(x, z);
  if (id === null || poiAt(id)?.kind !== 'lang') return false;
  const o = plotOrigin(id);
  return x > o.x && x < o.x + 4 && z > o.z && z < o.z + 4;
}

// ---------- Cầu ----------

export type BridgeType = 'cauSongDa' | 'cauSongThao';

/** Cầu bắc sang bờ nào: cầu qua sông Đà sang bờ nam, cầu qua sông Thao sang bờ đông. */
export const bridgeBank = (type: BridgeType): Bank => (type === 'cauSongDa' ? 'nam' : 'dong');
export const bankBridge = (bank: Bank): BridgeType => (bank === 'nam' ? 'cauSongDa' : 'cauSongThao');

/** Cầu đang có sang bờ `bank` (còn nguyên hay hư). */
export function bridgeTo(state: GameState, bank: Bank): Building | undefined {
  const type = bankBridge(bank);
  return state.buildings.find((b) => b.type === type);
}

/** Có cầu còn nguyên sang bờ `bank`. */
export function bridgeUp(state: GameState, bank: Bank): boolean {
  const b = bridgeTo(state, bank);
  return !!b && !b.damaged;
}

/** Hai đầu cầu: các ô đất bên này và bên kia mà cầu (đặt ở góc x, z) chạm vào. */
export function bridgeEnds(type: BridgeType, x: number, z: number): { near: [number, number][]; far: [number, number][] } {
  const def = BUILDINGS[type];
  if (type === 'cauSongDa') {
    const xs = Array.from({ length: def.w }, (_, k) => x + k);
    return { near: xs.map((tx) => [tx, z - 1]), far: xs.map((tx) => [tx, z + def.d]) };
  }
  const zs = Array.from({ length: def.d }, (_, k) => z + k);
  return { near: zs.map((tz) => [x - 1, tz]), far: zs.map((tz) => [x + def.w, tz]) };
}

/** Các khoảnh bên kia mà đầu cầu chạm vào (một hay hai khoảnh). */
export function bridgeheadPlots(type: BridgeType, x: number, z: number): number[] {
  const ids = bridgeEnds(type, x, z)
    .far.map(([tx, tz]) => plotAt(tx, tz))
    .filter((id): id is number => id !== null);
  return [...new Set(ids)];
}

/** Chỗ đặt cầu gần ô (x, z) nhất: cầu bám theo sông, chỉ dịch dọc sông. */
export function bridgeSnap(type: BridgeType, x: number, z: number): { x: number; z: number } {
  const def = BUILDINGS[type];
  const clamp = (v: number, span: number) => Math.min(Math.max(Math.round(v), FOREST_BAND), RIVER_START - span);
  return type === 'cauSongDa' ? { x: clamp(x, def.w), z: RIVER_START } : { x: RIVER_START, z: clamp(z, def.d) };
}

/**
 * Chỗ đặt cầu: vắt qua đúng 7 ô sông (cầu sông Đà nằm trên sông Đà, cầu sông Thao trên sông Thao), đầu bên này trên
 * đất đã khai phá, đầu bên kia trên một khoảnh bên kia, không bắc thẳng vào khoảnh có đồn giặc. Trả về lý do không
 * đặt được, hay null.
 */
export function bridgeFit(state: GameState, type: BridgeType, x: number, z: number): FailReason | null {
  const def = BUILDINGS[type];
  const across = type === 'cauSongDa' ? z : x;
  const along = type === 'cauSongDa' ? x : z;
  const span = type === 'cauSongDa' ? def.w : def.d;
  if (across !== RIVER_START || along < FOREST_BAND || along + span > RIVER_START) return 'ngoaiVung';
  const mask = openMask(state);
  const ends = bridgeEnds(type, x, z);
  if (!ends.near.every(([tx, tz]) => mask[tz * GRID + tx] === 1)) return 'ngoaiVung';
  const plots = ends.far.map(([tx, tz]) => plotAt(tx, tz));
  if (plots.some((id) => id === null)) return 'ngoaiVung';
  if (plots.some((id) => hasCamp(state, id!))) return 'dauCauCoDon';
  return null;
}

/** Vừa bắc cầu: khoảnh đầu cầu bên kia được dò và mở luôn, làm chỗ đặt chân. */
export function openBridgehead(state: GameState, b: Building): void {
  if (!isBridge(b.type)) return;
  revealPlots(state, bridgeheadPlots(b.type, b.x, b.z), true);
}

/** Ô (x, z) thuộc đầu cầu (bên này hay bên kia) của một cầu đang có. Mẫu kinh đô chừa các ô này cho lối lên cầu. */
export function bridgeheadCells(state: GameState): Set<number> {
  const cells = new Set<number>();
  // Cầu đang dựng cũng giữ đầu cầu.
  for (const b of [...state.buildings, ...pendingBuildings(state)]) {
    if (!isBridge(b.type)) continue;
    const ends = bridgeEnds(b.type, b.x, b.z);
    for (const [tx, tz] of [...ends.near, ...ends.far]) cells.add(tz * GRID + tx);
  }
  return cells;
}

// ---------- Trinh sát ----------

/** Đã tới lúc lo chuyện bên kia sông: Điện cấp 4 (đoạn truyện "Bên kia sông"). */
export const benKiaOpen = (state: GameState): boolean => dienLevel(state) >= BEN_KIA_DIEN;

/** Số trinh sát được đi cùng lúc. */
export function scoutLimit(state: GameState): number {
  return dienLevel(state) >= SCOUT_TWO_DIEN ? 2 : 1;
}

/** Sai trinh sát dò khoảnh `id` được không: chưa dò, sát vùng đã dò cùng bờ, có cầu còn nguyên sang bờ ấy. */
export function canScout(state: GameState, id: number): Result {
  if (!validPlot(id)) return fail('khongTimThay');
  if (!benKiaOpen(state)) return fail('chuaDuCapDien');
  const k = state.benKia;
  if (k.known.includes(id)) return fail('daDo');
  if (k.scouts.some((s) => s.plot === id)) return fail('dangDo');
  const bridge = bridgeTo(state, plotOf(id).bank);
  if (!bridge) return fail('canCau');
  if (bridge.damaged) return fail('cauHu');
  if (!plotNeighbors(id).some((n) => k.known.includes(n))) return fail('xaQua');
  if (k.scouts.length >= scoutLimit(state)) return fail('trinhSatBan');
  if (!canAfford(state, SCOUT_COST)) return fail('thieuTaiNguyen');
  return ok(undefined);
}

export function sendScout(state: GameState, id: number): Result {
  const check = canScout(state, id);
  if (!check.ok) return check;
  pay(state, SCOUT_COST);
  state.benKia.scouts = [...state.benKia.scouts, { plot: id, from: state.clock, at: state.clock + SCOUT_MS }];
  return ok(undefined);
}

/** Trinh sát đã tới nơi: khoảnh ấy và các khoảnh kề cạnh hiện ra. Gọi mỗi lần đồng hồ chơi chạy; trả về số trinh sát vừa về. */
export function updateBenKia(state: GameState): number {
  const k = state.benKia;
  if (!k.scouts.length) return 0;
  const back = k.scouts.filter((s) => s.at <= state.clock);
  if (!back.length) return 0;
  k.scouts = k.scouts.filter((s) => s.at > state.clock);
  for (const s of back) revealPlots(state, [s.plot, ...plotNeighbors(s.plot)]);
  return back.length;
}

/** Bản lưu hợp lệ: khoảnh đúng chỉ số, không trùng; trinh sát đúng dạng. */
export function isBenKiaState(v: unknown): v is BenKiaState {
  if (!v || typeof v !== 'object') return false;
  const k = v as Record<string, unknown>;
  const isPlots = (list: unknown) => Array.isArray(list) && list.every(validPlot) && new Set(list).size === list.length;
  if (!isPlots(k.known) || !isPlots(k.open) || !isPlots(k.cleared) || !isPlots(k.villages) || !isPlots(k.dug) || !Array.isArray(k.scouts)) return false;
  if (k.han !== undefined && !isPlots(k.han)) return false;
  const num = (x: unknown) => typeof x === 'number' && Number.isFinite(x);
  const g = k.garrison as Record<string, Record<string, unknown>> | undefined;
  if (!g || !BANKS.every((b) => g[b] && UNIT_TYPES.every((u) => Number.isInteger(g[b][u]) && (g[b][u] as number) >= 0))) return false;
  return k.scouts.every((t: unknown) => !!t && typeof t === 'object' && validPlot((t as Record<string, unknown>).plot as number) && num((t as Record<string, unknown>).from) && num((t as Record<string, unknown>).at));
}

// ---------- Đồn giặc và điều quân ----------

/**
 * Đồn giặc theo bậc: quân giặc, máu (như màn phó bản), nền bãi chiến, thưởng lần đầu (và duy nhất: đồn dẹp rồi là
 * hết), tướng như trận của chương nào. Máu đo bằng test theo Chuẩn cân bằng phó bản (`benKia.test.ts`).
 */
export interface CampDef {
  enemies: Partial<Record<EnemyType, number>>;
  hpScale: number;
  terrain: Terrain;
  reward: Cost;
  /** Tướng ra trận như trận của chương này (`heroFor`). */
  chapter: Chapter;
}

export const CAMPS: Record<Tier, CampDef> = {
  1: { enemies: { giaoAn: 7, cungAn: 4, chienXa: 2 }, hpScale: 1.9, terrain: 'benKia', reward: { gao: 400, voOc: 300, datDa: 250, sat: 60 }, chapter: 1 },
  2: { enemies: { tomBinh: 11, caPhun: 7, caSau: 3 }, hpScale: 2.8, terrain: 'benKia', reward: { gao: 1300, voOc: 900, datDa: 700, sat: 180 }, chapter: 2 },
  3: { enemies: { quyNui: 12, maTroi: 7, hoTinh: 3 }, hpScale: 3.05, terrain: 'thatDieu', reward: { gao: 2400, voOc: 1700, datDa: 1500, sat: 400 }, chapter: 3 },
  4: { enemies: { linhTrieu: 14, noTrieu: 8, kyBinh: 4 }, hpScale: 2.5, terrain: 'benKia', reward: { gao: 4200, voOc: 3500, datDa: 3100, sat: 800 }, chapter: 4 },
  // Đồn quân Hán: thành đất nện kiểu Luy Lâu dựng lại chỗ đồn bậc 4 cũ. Chỉ Hai Bà ra trận (`HAN_TUONG`); máu ×1,8 để
  // Hai Bà hiển linh mang nửa quân cũng thua (sau duyệt PR đợt 9, chủ dự án chọn).
  5: { enemies: { linhHan: 13, noHan: 8, giapHan: 4 }, hpScale: 1.8, terrain: 'luyLau', reward: { gao: 6500, voOc: 5400, datDa: 4800, sat: 1200 }, chapter: 5 },
};

/** Quân mẫu đánh đồn bậc 1 ở Điện cấp 4 (vừa số chỗ một trận ở Điện 4). Bậc 2–4 dùng quân mẫu chương 2, 3, 4 (38 chỗ). */
export const CAMP1_ARMY: Record<UnitType, number> = { giao: 10, cung: 6, voi: 3, no: 0 };

/** Bậc của đồn ở khoảnh `id` (không có đồn thì null). */
export function campTier(id: number): Tier | null {
  const poi = poiAt(id);
  return poi?.kind === 'don' ? poi.tier : null;
}

/** Đã tới chương đánh được đồn bậc `tier` chưa: bậc 1 cần Điện cấp 4, bậc 2–5 cần vào chương 2–5. */
export function tierOpen(state: GameState, tier: Tier): boolean {
  if (tier === 1) return dienLevel(state) >= BEN_KIA_DIEN;
  if (tier === 2) return inChapter2(state);
  if (tier === 3) return inChapter3(state);
  if (tier === 4) return inChapter4(state);
  return inChapter5(state);
}

const TIER_KHOA: Record<Tier, FailReason> = { 1: 'chuaDuCapDien', 2: 'canChuong2', 3: 'canChuong3', 4: 'canChuong4', 5: 'canChuong5' };

/** Chương của trận đánh đồn đang đứng ở khoảnh `id` (không còn đồn thì null). */
function campChapter(state: GameState, id: number): Chapter | null {
  const tier = donBac(state, id);
  return tier ? CAMPS[tier].chapter : null;
}

/**
 * Tướng duy nhất đánh đồn quân Hán: Hai Bà (đứng tên `trungTrac`), đúng truyện Hai Bà đánh quân Hán, như màn 16 chỉ Sơn
 * Tinh. Chọn được mọi tướng tới chương 5 thì Cao Lỗ hiển linh mang nửa quân cũng dẹp được đồn (đo sau duyệt PR đợt 9).
 */
export const HAN_TUONG: HeroKind = 'trungTrac';

/**
 * Tướng người chơi chọn được khi đánh đồn ở khoảnh `id`: tướng truyện đã về tới chương của bậc đồn (`tuongChonDuoc`),
 * kể cả tướng đang kiệt sức (thẻ mờ); đồn quân Hán chỉ Hai Bà (`HAN_TUONG`). Hai Bà đứng tên `trungTrac`.
 */
export function campHeroes(state: GameState, id: number): HeroKind[] {
  const chapter = campChapter(state, id);
  if (!chapter) return [];
  const all = tuongChonDuoc(state, chapter);
  return donBac(state, id) === 5 ? all.filter((k) => k === HAN_TUONG) : all;
}

/** Tướng `kind` đánh đồn ở khoảnh `id` được không: đúng đời, đã về, không kiệt sức; đồn quân Hán chỉ Hai Bà. */
export function campHeroCheck(state: GameState, id: number, kind: HeroKind): Result {
  const chapter = campChapter(state, id);
  if (!chapter) return fail('khongTimThay');
  const check = tuongChonCheck(state, kind, chapter);
  if (check.ok && donBac(state, id) === 5 && kind !== HAN_TUONG) return fail('chiHaiBa');
  return check;
}

/**
 * Tướng ra trận đánh đồn ở khoảnh `id`: tướng người chơi chọn (`pick`, chọn được thì `tuongRa`), không thì tướng chọn
 * sẵn của chương ứng với bậc đồn; chuỗi chọn sẵn đều kiệt sức thì tướng khỏe đầu tiên chọn được (`tuongMacDinh`). Đồn
 * quân Hán chỉ Hai Bà: hai bà đều nghỉ thì đánh không tướng, như đồn chưa có tướng.
 */
export function campHeroList(state: GameState, id: number, pick?: HeroKind | null): HeroSetup[] {
  const chapter = campChapter(state, id);
  if (!chapter) return [];
  if (pick && campHeroCheck(state, id, pick).ok) return tuongRa(state, pick);
  if (donBac(state, id) === 5) return campHeroCheck(state, id, HAN_TUONG).ok ? tuongRa(state, HAN_TUONG) : [];
  return tuongMacDinh(state, chapter, tuongChonDuoc(state, chapter));
}

/** Tướng đầu ra trận đánh đồn ở khoảnh `id` (tướng chọn sẵn hay `pick`). */
export const campHero = (state: GameState, id: number, pick?: HeroKind | null): HeroSetup | null => campHeroList(state, id, pick)[0] ?? null;

/** Đánh được đồn ở khoảnh `id` chưa, chưa tính quân mang theo. */
export function canStartCamp(state: GameState, id: number): Result {
  const tier = donBac(state, id);
  if (campTier(id) === null || !state.benKia.known.includes(id)) return fail('khongTimThay');
  if (tier === null) return fail('donDaDep');
  if (!tierOpen(state, tier)) return fail(TIER_KHOA[tier]);
  if (countOf(state, 'doanhTrai') === 0) return fail('canDoanhTrai');
  const bridge = bridgeTo(state, plotOf(id).bank);
  if (!bridge) return fail('canCau');
  if (bridge.damaged) return fail('cauHu');
  if (state.raid.phase !== 'idle') return fail('dangCoGiac');
  if (state.campaign.battle) return fail('dangDanhPhoBan');
  return ok(undefined);
}

/**
 * Điều quân đánh đồn ở khoảnh `id` với số lính `army`, đứng theo hàng `rows`: trận ngoài bãi như phó bản. `nu`: nữ
 * tướng đi theo làm phó tướng như ở phó bản. `pick`: tướng người chơi chọn (`campHeroes`); bỏ trống thì tướng chọn sẵn.
 */
export function startCamp(
  state: GameState,
  id: number,
  army: Record<UnitType, number>,
  rows: Record<UnitType, Row>,
  nu?: NuTuongId | null,
  pick?: HeroKind | null,
): Result {
  const check = canStartCamp(state, id);
  if (!check.ok) return check;
  const nuCheck = phoTuongCheck(state, nu);
  if (!nuCheck.ok) return nuCheck;
  if (pick) {
    const heroCheck = campHeroCheck(state, id, pick);
    if (!heroCheck.ok) return heroCheck;
  }
  if (UNIT_TYPES.some((k) => (army[k] ?? 0) < 0 || (army[k] ?? 0) > state.troops[k])) return fail('khongDuQuan');
  if (armySpace(army) > fieldCap(state)) return fail('quaChoPhoBan');
  const tier = donBac(state, id)!;
  const def = CAMPS[tier];
  // Liên kết tướng bật khi bạn liên kết đã về (`lienKet.ts`), cộng như chỉ số đồ.
  const lk = ganLienKet(state, campHeroList(state, id, pick));
  const [hero = null, hero2 = null] = lk.heroes;
  if (!hero && UNIT_TYPES.every((k) => !army[k])) return fail('chuaChonQuan');
  state.campaign.rows = { ...rows };
  state.campaign.lastResult = null;
  rememberPhoTuong(state, nu);
  state.campaign.battle = startFieldBattle({
    id: state.nextBattleId++,
    stage: 0,
    camp: id,
    enemies: def.enemies,
    hpScale: def.hpScale,
    army: { ...army },
    rows: { ...rows },
    hero,
    hero2,
    bonus: troopBonus(state),
    arms: state.arms,
    huan: huanTiers(state),
    nuTuong: phoTuongOf(state),
    bai: baiOf(def.terrain, def.chapter),
  });
  state.campaign.battle.donBac = tier;
  if (lk.bat.length) state.campaign.battle.lk = lk.bat.map((x) => x.id);
  return ok(undefined);
}

/** Bậc đồn của trận đánh đồn `battle` (trận đang đánh từ bản lưu cũ không ghi bậc: bậc của điểm lạ). */
export const battleBac = (battle: Pick<Battle, 'camp' | 'donBac'>): Tier | null =>
  battle.camp === undefined ? null : ((battle.donBac as Tier | undefined) ?? campTier(battle.camp));

/** Bậc đồn của kết quả trận đánh đồn `r` (kết quả từ bản lưu cũ không ghi bậc: bậc của điểm lạ). */
export const resultBac = (r: { camp?: number; bac?: number }): Tier | null =>
  r.camp === undefined ? null : ((r.bac as Tier | undefined) ?? campTier(r.camp));

/**
 * Trận đánh đồn vừa xong: trừ lính tử trận; thắng thì dẹp đồn, nhận thưởng, cả vùng của đồn về tay ta (dò và mở
 * luôn); đồn quân Hán (bậc 5) không giữ vùng nên dẹp chỉ có thưởng. Thắng đồn không tính là thắng màn phó bản. Trận
 * vẫn giữ để vẽ cảnh cuối.
 */
export function finishCamp(state: GameState, battle: Battle): void {
  const id = battle.camp!;
  const tier = battleBac(battle)!;
  const outcome = battle.outcome ?? 'lose';
  const thuong = truQuanNga(state, battle.lost);
  const won = outcome === 'win' && donBac(state, id) === tier;
  const reward = won ? { ...CAMPS[tier].reward } : {};
  if (won && tier === 5) {
    gain(state, reward);
    state.benKia.han = [...(state.benKia.han ?? []), id].sort((a, b) => a - b);
  } else if (won) {
    gain(state, reward);
    state.benKia.cleared = [...state.benKia.cleared, id].sort((a, b) => a - b);
    // Vùng vừa chiếm có của chôn thì đào luôn, ghi chung vào phần thưởng.
    const dug = revealPlots(state, regionOf(id), true);
    for (const r of RESOURCE_IDS) if (dug[r]) reward[r] = (reward[r] ?? 0) + dug[r]!;
  }
  restAfter(state, battle);
  // Dẹp đồn chắc rơi một món đồ cho tướng (`trangBi.ts`), cấp đồ theo chương của bậc đồn.
  const roi = won ? roiDo(state, 'don', CAMPS[tier].chapter) : null;
  const than = won ? ghiThan(state, battle.lk ?? []) : [];
  state.campaign.lastResult = {
    stage: 0,
    camp: id,
    bac: tier,
    outcome,
    first: won,
    killed: battle.killed,
    total: battle.total,
    lost: { ...battle.lost },
    reward,
    ...(roi ? { do: roi } : {}),
    ...(thuong ? { thuong } : {}),
    ...(than.length ? { than } : {}),
  };
}

// ---------- Của chôn ----------

/** Giá nâng Điện lên cấp kế tiếp (Điện đã tối đa thì giá lên cấp cao nhất): mốc tính của chôn. */
function dienStepCost(state: GameState): Cost {
  const up = BUILDINGS.dien.upgradeCost;
  return up[Math.min(dienLevel(state) + 1, up.length - 1)] ?? {};
}

/** Của chôn đào được ở cấp Điện hiện tại: `TREASURE_SHARE` giá nâng Điện kế tiếp, làm tròn 10. */
export function treasureReward(state: GameState): Cost {
  const base = dienStepCost(state);
  const reward: Cost = {};
  for (const r of RESOURCE_IDS) if (base[r]) reward[r] = Math.round((base[r]! * TREASURE_SHARE) / 10) * 10;
  return reward;
}

/** Của chôn trên khoảnh vừa mở: đào được một lần (không vượt sức chứa kho). Trả về phần đã định thưởng. */
function digTreasure(state: GameState, id: number): Cost {
  const k = state.benKia;
  if (poiAt(id)?.kind !== 'cua' || k.dug.includes(id)) return {};
  const reward = treasureReward(state);
  gain(state, reward);
  k.dug = [...k.dug, id].sort((a, b) => a - b);
  return reward;
}

// ---------- Đặc sản đất, cầu hư ----------

/** Đặc sản hợp nghề với loại công trình nào. */
const DAT_FOR: Record<Dat, BuildingType[]> = { phuSa: ['ruong', 'ruongNep'], nuiDa: ['baiDa'], moSat: ['loRen'] };

/** Đặc sản đất dưới công trình `b`: móng nằm trọn trong một khoảnh đặc sản hợp nghề. */
export function dacSanOf(b: Pick<Building, 'type' | 'x' | 'z'>): Dat | null {
  const def = BUILDINGS[b.type];
  const id = plotAt(b.x, b.z);
  if (id === null || plotAt(b.x + def.w - 1, b.z + def.d - 1) !== id) return null;
  const poi = poiAt(id);
  return poi?.kind === 'dacSan' && DAT_FOR[poi.dat].includes(b.type) ? poi.dat : null;
}

/** Công trình `b` ở bên kia sông mà cầu sang bờ ấy hư hay chưa có: dân bên này không sang làm được. */
export function cutOff(state: GameState, b: Pick<Building, 'x' | 'z'>): boolean {
  const id = plotAt(b.x, b.z);
  if (id === null) return false;
  return !bridgeUp(state, plotOf(id).bank);
}

/**
 * Hệ số sản lượng của công trình `b` theo đất bên kia: 0 khi cầu sang bờ ấy hư (không ai sang làm), thêm phần đặc sản
 * khi móng nằm trọn trên đất đặc sản hợp nghề, còn lại 1.
 */
export function farFactor(state: GameState, b: Building): number {
  if (plotAt(b.x, b.z) === null) return 1;
  if (cutOff(state, b)) return 0;
  return dacSanOf(b) ? 1 + DAC_SAN_BONUS : 1;
}

// ---------- Bản làng ----------

/** Làng làm nghề gì thì làm ra như công trình nào. */
export const NGHE_BUILDING: Record<Nghe, BuildingType> = { lua: 'ruong', oc: 'ben', da: 'baiDa', ren: 'loRen' };

/** Dâng lễ kết thân làng ở khoảnh `id` được không: đất làng đã về tay ta, làng chưa về theo. */
export function canJoinVillage(state: GameState, id: number): Result {
  const k = state.benKia;
  if (poiAt(id)?.kind !== 'lang' || !k.known.includes(id)) return fail('khongTimThay');
  if (k.villages.includes(id)) return fail('daVeTheo');
  if (!k.open.includes(id)) return fail('chuaVeTay');
  if (state.raid.phase !== 'idle') return fail('dangCoGiac');
  if (!canAfford(state, VILLAGE_GIFT)) return fail('thieuTaiNguyen');
  return ok(undefined);
}

export function joinVillage(state: GameState, id: number): Result {
  const check = canJoinVillage(state, id);
  if (!check.ok) return check;
  pay(state, VILLAGE_GIFT);
  state.benKia.villages = [...state.benKia.villages, id].sort((a, b) => a - b);
  addVillageHall(state, id);
  return ok(undefined);
}

/** Nhà làng (công trình `banLang`) giữa khoảnh làng: giặc đánh được, hư thì thôi làm ra, sửa như công trình khác. */
export function addVillageHall(state: GameState, id: number): void {
  if (villageHall(state, id)) return;
  const o = plotOrigin(id);
  state.buildings.push({ id: state.nextId++, type: 'banLang', x: o.x + 1, z: o.z + 1, level: 1, workers: 0 });
}

/** Nhà làng của làng ở khoảnh `id`. */
export function villageHall(state: GameState, id: number): Building | undefined {
  return state.buildings.find((b) => b.type === 'banLang' && plotAt(b.x, b.z) === id);
}

/** Một làng đã về theo làm ra mỗi phút (chưa cộng đền, phúc lành): nửa công trình cùng nghề đủ người ở cấp Điện. */
export function villageOutput(state: GameState, id: number): Cost {
  const poi = poiAt(id);
  if (poi?.kind !== 'lang') return {};
  const def = BUILDINGS[NGHE_BUILDING[poi.nghe]];
  const prod = def.production[Math.min(dienLevel(state), def.maxLevel) - 1] ?? {};
  const out: Cost = {};
  for (const r of RESOURCE_IDS) if (prod[r]) out[r] = prod[r]! * VILLAGE_SHARE;
  return out;
}

/** Mọi làng đã về theo làm ra mỗi phút (chưa cộng đền, phúc lành). */
export function villagesOutput(state: GameState): Resources {
  const total: Resources = { gao: 0, voOc: 0, datDa: 0, sat: 0, go: 0 };
  for (const id of state.benKia.villages) {
    // Làng bị giặc phá thì thôi làm ra tới khi sửa.
    const hall = villageHall(state, id);
    if (!hall || hall.damaged) continue;
    const out = villageOutput(state, id);
    for (const r of RESOURCE_IDS) total[r] += out[r] ?? 0;
  }
  return total;
}

// ---------- Phòng thủ hai bờ ----------

/** Bờ `bank` đã có công trình (kể cả nhà làng, đồn biên; không kể cầu): giặc có thể tới bờ ấy. */
export function farPresence(state: GameState, bank: Bank): boolean {
  return state.buildings.some((b) => farBankOf(b.x, b.z) === bank);
}

/** Giặc tới bờ bên kia nào (`namXa`, `dongXa`), hay null nếu tới bên này. */
export const farSideBank = (side: RaidSide): Bank | null => (side === 'namXa' ? 'nam' : side === 'dongXa' ? 'dong' : null);

/**
 * Bờ bên kia đợt giặc thứ `wave` tới (giặc trên bộ ra từ bìa rừng bên ấy, thủy binh cập bờ ấy): bờ bên kia đã có công
 * trình thì cứ `FAR_RAID_EVERY` đợt có một đợt (hai bờ đều có thì thay phiên); còn lại null.
 */
export function farRaidBank(state: GameState, wave: number): Bank | null {
  const banks = BANKS.filter((b) => farPresence(state, b));
  if (!banks.length || wave % FAR_RAID_EVERY !== FAR_RAID_EVERY - 1) return null;
  return banks[Math.floor(wave / FAR_RAID_EVERY) % banks.length];
}

/** Đợt giặc trên bộ thứ `wave` tới từ đâu: bìa rừng bên kia (`farRaidBank`), hay bìa rừng phía bắc, phía tây như cũ. */
export function landRaidSide(state: GameState, wave: number, roll: boolean): RaidSide {
  const bank = farRaidBank(state, wave);
  if (bank) return bank === 'nam' ? 'namXa' : 'dongXa';
  return roll ? 'bac' : 'tay';
}

/** Đồn biên còn nguyên ở bờ `bank`. */
export function fortOf(state: GameState, bank: Bank): Building | undefined {
  return state.buildings.find((b) => b.type === 'donBien' && !b.damaged && farBankOf(b.x, b.z) === bank);
}

/** Lính đóng ở các đồn biên còn nguyên: ra trận từ đồn khi giữ kinh đô (bớt đi từ phần giữ kinh đô của doanh trại). */
export function garrisonPosts(state: GameState): { fort: Building; army: Record<UnitType, number> }[] {
  const out: { fort: Building; army: Record<UnitType, number> }[] = [];
  for (const bank of BANKS) {
    const fort = fortOf(state, bank);
    if (fort && UNIT_TYPES.some((k) => state.benKia.garrison[bank][k] > 0)) out.push({ fort, army: { ...state.benKia.garrison[bank] } });
  }
  return out;
}

/** Đặt số lính `kind` đóng ở đồn biên bờ `bank` (không quá quân đang có, trừ phần đóng ở bờ kia). */
export function setGarrison(state: GameState, bank: Bank, kind: UnitType, n: number): Result<number> {
  if (!state.buildings.some((b) => b.type === 'donBien' && farBankOf(b.x, b.z) === bank)) return fail('khongTimThay');
  const other = BANKS.filter((b) => b !== bank).reduce((sum, b) => sum + state.benKia.garrison[b][kind], 0);
  const max = Math.max(0, state.troops[kind] - other);
  const v = Math.max(0, Math.min(max, Math.round(n)));
  state.benKia.garrison[bank][kind] = v;
  return ok(v);
}

/** Đồn biên dựng được ở đâu: móng nằm trọn ở một bờ bên kia, mỗi bờ một đồn. */
export function fortFit(state: GameState, x: number, z: number): FailReason | null {
  const def = BUILDINGS.donBien;
  const bank = farBankOf(x, z);
  if (!bank || farBankOf(x + def.w - 1, z + def.d - 1) !== bank) return 'phaiBenKia';
  if ([...state.buildings, ...pendingBuildings(state)].some((b) => b.type === 'donBien' && farBankOf(b.x, b.z) === bank)) return 'datGioiHan';
  return null;
}
