// Liên kết tướng (`docs/thiet-ke.md` mục Kế hoạch: liên kết tướng, kiểu trận Lôi đài, tướng truyền thuyết, phần A):
// mỗi liên kết có mấy người, đủ người thì cộng hai chỉ số cho người thuộc liên kết, lên ba cấp theo trận thắng.
// - Lôi đài, dã ngoại (tự chọn đội): đủ người cùng trong đội (`'doi'`); cấp 3 có chiêu phối hợp.
// - Phó bản, thử thách, đồn, giữ kinh đô (tướng cố định theo chương): tướng ra trận có bạn liên kết đã về (`'duyen'`).
// - Đấu thành, giặc chung, trận đảo không có liên kết: máy chủ đánh lại trận, không biết cấp liên kết.
// Chỉ số liên kết đi chung đường với chỉ số đồ (`HeroSetup.trangBi`, `LoiSetup.do`) nên `battle.ts` đọc như đồ. Chuẩn
// độ khó mọi màn, thử thách, đồn, tầng tính không có liên kết (`testkit.ts`, `loiChuan.ts` không gọi `ganLienKet`),
// như huân công và nữ tướng. Trận giữ kinh đô thì khác: test lũ, yêu tinh, quân Triệu và người chơi mô phỏng chạy
// trận qua `updateRaid` (`game.ts`) nên có liên kết như người chơi thật (vd. Phá Ân khi Gióng đã về), thắng thì lên cấp.

import type { HeroKind, HeroSetup } from './battle';
import { CHI_SO, CHI_SO_TRAN, LIEN_KET, LIEN_KET_IDS, LIEN_KET_SO, type ChiSo, type LienKetId, type LkTuong } from './defs';
import { tuongJoined } from './doanhTrai';
import type { GameState } from './game';
import type { ChiSoDo } from './trangBi';
import { laTuongTt, ttVe } from './tuongTt';

/** Cách bật: `doi` đủ người cùng trong đội; `duyen` tướng ra trận có bạn liên kết đã về. */
export type CheDoLk = 'doi' | 'duyen';

export type CapLk = 1 | 2 | 3;

/** Một liên kết đang bật trong trận: cấp, và những người thuộc liên kết có mặt trong trận (được cộng). */
export interface LkBat {
  id: LienKetId;
  cap: CapLk;
  ai: LkTuong[];
}

/** Một liên kết vừa được thêm thân sau trận thắng (để bảng kết quả ghi). */
export interface ThanGhi {
  id: LienKetId;
  /** Thân sau khi cộng. */
  than: number;
  cap: CapLk;
  /** Vừa lên cấp. */
  len?: true;
}

/** Phần lưu: điểm thân mỗi liên kết; số quái dã ngoại đã hạ chưa đủ một thân. Trường tùy chọn, không lên phiên bản lưu. */
export interface LienKetState {
  than: Partial<Record<LienKetId, number>>;
  quai?: number;
}

/** Người `t` đã về với kinh đô chưa (tướng truyện, tướng dã ngoại, tướng truyền thuyết). */
export const daVe = (s: GameState, t: LkTuong): boolean => (laTuongTt(t) ? ttVe(s, t) : tuongJoined(s, t));

/** Thân của liên kết `id`. */
export const thanCua = (s: GameState, id: LienKetId): number => s.lienKet?.than[id] ?? 0;

/** Cấp liên kết theo điểm thân. */
export function capLienKet(than: number): CapLk {
  const [hai, ba] = LIEN_KET_SO.moc;
  return than >= ba ? 3 : than >= hai ? 2 : 1;
}

/** Thân cần để lên cấp kế (đã cấp 3 thì null). */
export function thanCan(than: number): number | null {
  const cap = capLienKet(than);
  return cap >= 3 ? null : LIEN_KET_SO.moc[cap - 1];
}

/** Các liên kết có người `t`. */
export const lienKetCua = (t: LkTuong): LienKetId[] => LIEN_KET_IDS.filter((id) => LIEN_KET[id].ai.includes(t));

/**
 * Các liên kết đang bật với những người `kinds` cùng ra trận. `doi`: đủ `can` người trong `kinds`. `duyen`: có ít nhất
 * một người trong `kinds`, và đủ `can` người đã về (người ra trận tính là đã về).
 */
export function lienKetBat(s: GameState, kinds: readonly LkTuong[], cheDo: CheDoLk): LkBat[] {
  const out: LkBat[] = [];
  for (const id of LIEN_KET_IDS) {
    const def = LIEN_KET[id];
    const trong = def.ai.filter((t) => kinds.includes(t));
    if (!trong.length) continue;
    const du = cheDo === 'doi' ? trong.length : def.ai.filter((t) => kinds.includes(t) || daVe(s, t)).length;
    if (du < def.can) continue;
    out.push({ id, cap: capLienKet(thanCua(s, id)), ai: trong });
  }
  return out;
}

/** Phần cộng một chỉ số ở cấp `cap`. */
export const phanLk = (k: ChiSo, cap: CapLk): number => (k === 'mau' || k === 'danh' || k === 'uy' ? LIEN_KET_SO.lon : LIEN_KET_SO.nho)[cap];

/** Các liên kết đang bật được tính cho người `t`: tối đa `LIEN_KET_SO.toiDa`, cấp cao trước, cùng cấp theo thứ tự. */
export function lkTinh(t: LkTuong, bat: readonly LkBat[]): LkBat[] {
  return bat
    .filter((x) => x.ai.includes(t))
    .map((x, i) => ({ x, i }))
    .sort((a, b) => b.x.cap - a.x.cap || a.i - b.i)
    .slice(0, LIEN_KET_SO.toiDa)
    .map((v) => v.x);
}

const khong = (): ChiSoDo => ({ mau: 0, danh: 0, toc: 0, uy: 0, giap: 0, hoi: 0 });

/** Phần chỉ số liên kết cộng cho người `t` (chưa gộp với đồ, chưa chặn trần). */
export function chiSoLk(t: LkTuong, bat: readonly LkBat[]): ChiSoDo {
  const out = khong();
  for (const x of lkTinh(t, bat)) for (const k of LIEN_KET[x.id].chiSo) out[k] += phanLk(k, x.cap);
  return out;
}

/** Gộp chỉ số đồ `d` với phần liên kết `lk`, chặn trần như đồ. Không có liên kết thì trả đúng `d` (không thêm trường). */
export function gopLk(d: ChiSoDo | undefined, lk: ChiSoDo): ChiSoDo | undefined {
  if (CHI_SO.every((k) => lk[k] === 0)) return d;
  const out: ChiSoDo = { ...(d ?? khong()) };
  for (const k of CHI_SO) out[k] = Math.min(out[k] + lk[k], CHI_SO_TRAN[k] ?? Infinity);
  return out;
}

/** Gắn chỉ số liên kết vào các tướng ra trận (bản sao). Tướng không có liên kết bật giữ nguyên. */
export function ganLk(heroes: HeroSetup[], bat: readonly LkBat[]): HeroSetup[] {
  return heroes.map((h) => {
    const d = gopLk(h.trangBi, chiSoLk(h.kind, bat));
    return d === h.trangBi ? h : { ...h, trangBi: d };
  });
}

/**
 * Tướng ra trận phó bản, thử thách, đồn, giữ kinh đô: liên kết bật khi bạn liên kết đã về (`duyen`). Trả tướng đã gắn
 * chỉ số và các liên kết đang bật (ghi lên trận để thắng thì thêm thân).
 */
export function ganLienKet(s: GameState, heroes: HeroSetup[], cheDo: CheDoLk = 'duyen'): { heroes: HeroSetup[]; bat: LkBat[] } {
  const bat = heroes.length ? lienKetBat(s, heroes.map((h) => h.kind), cheDo) : [];
  return { heroes: ganLk(heroes, bat), bat };
}

/** Các nhóm cùng liên kết cấp 3 đang bật có từ hai người trong trận (cho chiêu phối hợp). */
export function nhomPhoiHop(bat: readonly LkBat[]): LkTuong[][] {
  return bat.filter((x) => x.cap >= LIEN_KET_SO.capPhoi && x.ai.length >= 2).map((x) => [...x.ai]);
}

/** Như `nhomPhoiHop` nhưng chỉ người đánh trên bãi (dã ngoại: không có Lạc tướng). */
export const nhomHoUng = (bat: readonly LkBat[], kinds: readonly HeroKind[]): HeroKind[][] =>
  nhomPhoiHop(bat)
    .map((g) => g.filter((t): t is HeroKind => (kinds as string[]).includes(t)))
    .filter((g) => g.length >= 2);

/** Đã có liên kết nào đủ người về chưa (để Lạc hầu báo một lần). */
export const coLienKet = (s: GameState): boolean => LIEN_KET_IDS.some((id) => LIEN_KET[id].ai.filter((t) => daVe(s, t)).length >= LIEN_KET[id].can);

/** Phần lưu liên kết (chưa có thì tạo). */
export function lienKetNay(s: GameState): LienKetState {
  if (!s.lienKet) s.lienKet = { than: {} };
  return s.lienKet;
}

/** Thắng trận có các liên kết `ids` đang bật: mỗi liên kết thêm `n` thân. Trả các dòng để bảng kết quả ghi. */
export function ghiThan(s: GameState, ids: readonly LienKetId[], n = 1): ThanGhi[] {
  if (!ids.length || n <= 0) return [];
  const l = lienKetNay(s);
  return ids.map((id) => {
    const cu = l.than[id] ?? 0;
    const than = cu + n;
    l.than[id] = than;
    const cap = capLienKet(than);
    return { id, than, cap, ...(cap > capLienKet(cu) ? { len: true as const } : {}) };
  });
}

/**
 * Dã ngoại: đội vừa hạ `quai` con quái (đánh thật trên map), trong đó `boss` con boss, với các liên kết `ids` đang bật.
 * Mỗi `LIEN_KET_SO.quai` quái, mỗi boss: một thân cho mỗi liên kết. Số quái lẻ để dành cho lần sau.
 */
export function ghiThanDa(s: GameState, ids: readonly LienKetId[], quai: number, boss: number): ThanGhi[] {
  if (!ids.length || (quai <= 0 && boss <= 0)) return [];
  const l = lienKetNay(s);
  const dem = (l.quai ?? 0) + quai;
  const n = Math.floor(dem / LIEN_KET_SO.quai) + boss;
  l.quai = dem % LIEN_KET_SO.quai;
  return ghiThan(s, ids, n);
}

/** Bản lưu: phần liên kết đúng dạng. */
export function isLienKetState(v: unknown): v is LienKetState {
  if (!v || typeof v !== 'object') return false;
  const t = v as Record<string, unknown>;
  if (!t.than || typeof t.than !== 'object' || Array.isArray(t.than)) return false;
  for (const [k, n] of Object.entries(t.than as Record<string, unknown>))
    if (!(LIEN_KET_IDS as string[]).includes(k) || typeof n !== 'number' || !Number.isInteger(n) || n < 0) return false;
  return t.quai === undefined || (typeof t.quai === 'number' && Number.isInteger(t.quai) && t.quai >= 0);
}
