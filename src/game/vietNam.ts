// Bản đồ Việt Nam, 34 tỉnh, chức Bồ chính (docs/thiet-ke.md mục Kế hoạch cùng tên; PR 1 máy khách, PR 2 máy chủ
// điểm tỉnh: luật góp dùng chung cho máy khách và máy chủ, `gopTinh` ở `mayChu.ts`).
//
// Tầng chơi chung gắn trên game hiện có: người chơi chọn một tỉnh trong 34 tỉnh, thành hiện nay (Nghị quyết
// 202/2025/QH15) và giữ một chức Bồ chính ở tỉnh ấy, vẫn là vua ở kinh đô mình. 18 tỉnh từ Hà Tĩnh trở ra là đất Văn
// Lang từ đầu; 16 tỉnh, thành từ Quảng Trị trở vào bắt đầu "chưa quy về" (quy về bằng kết giao ở PR 4), chọn được ngay.
// Hình tỉnh ở `public/ban-do/34-tinh.json` (`scripts/ban-do.mjs`), láng giềng tính từ hình ở `vietNamHinh.ts`.
// Tên tỉnh, tên vùng xưa ở `vi.vietNam` (`src/text/vi.ts`).
//
// PR 2: có máy chủ thì tỉnh, chức do máy chủ giữ (`theoMay` chép về máy); góp của (`CHUC_GOP`) được điểm theo phần
// trăm sức chứa kho (`diemGop`, `luongGop`), trần mỗi ngày `VIET_NAM.gopNgay`; bảng tỉnh (`BangTinh`, `hangTinh`).
//
// Phần lưu `GameState.vietNam` là trường tùy chọn (như `dauThanh`), không lên phiên bản lưu: chưa có là chưa chọn
// tỉnh; sai dạng thì bỏ riêng phần ấy (`isVietNamState` ở `save.ts`).

import { CH3_QUEST_START, VIET_NAM, type ResourceId } from './defs';
import { dienLevel, type FailReason, type GameState, type Result } from './game';
import { moCu } from './moCu';
import { TUAN_MS, tuanCon, tuanCua } from './loiDai';
import { LANG_GIENG_HINH } from './vietNamHinh';
import { snapCap, type PvpInput } from './dauThanh';
import type { GiacBang } from './giacChung';
import type { YeuBang } from './truYeu';
import type { DanhHieu, DauTinh, MuaDong, MuaToi, PhucTinh } from './muaTinh';

const ok = <T>(value: T): Result<T> => ({ ok: true, value });
const fail = (reason: FailReason): Result<never> => ({ ok: false, reason });

/** Mã 34 tỉnh, thành theo tệp hình (mã của nguồn Free-GIS-Data), xếp từ bắc vào nam. */
export const TINH_IDS = [
  '07', '11', '08', '09', '14', '13', '15', '10', '12', '02', '01', '03', '04', '05', '06', '16', '17', '18',
  '19', '20', '21', '22', '24', '25', '23', '26', '28', '79', '27', '31', '30', '33', '32', '34',
] as const;
export type TinhId = (typeof TINH_IDS)[number];

/** 18 tỉnh từ Hà Tĩnh trở ra: đất Văn Lang từ đầu. */
export const DAT_VAN_LANG: readonly TinhId[] = TINH_IDS.slice(0, 18);

/**
 * 21 tỉnh, thành giáp biển (kể cả bờ đảo). Hình tỉnh không phân biệt bờ biển với biên giới đất liền, nên ghi tay; test
 * canh khớp với viền ngoài tính từ hình (`VIEN_NGOAI_KM`).
 */
export const GIAP_BIEN: readonly TinhId[] = [
  '03', '04', '05', '06', '16', '17', '18', '19', '20', '21', '22', '24', '25', '23', '26', '79', '31', '30', '33', '32', '34',
];

/** 22 tỉnh có biên giới đất liền (Trung Quốc, Lào, Campuchia). Ghi tay như `GIAP_BIEN`. */
export const GIAP_BIEN_GIOI: readonly TinhId[] = [
  '07', '11', '08', '09', '14', '13', '15', '03', '16', '17', '18', '19', '20', '21', '22', '24', '25', '26', '28', '27', '31', '32',
];

/** Tỉnh có đặc khu Hoàng Sa (Đà Nẵng), Trường Sa (Khánh Hòa). */
export const QUAN_DAO_TINH = { hoangSa: '21', truongSa: '23' } as const satisfies Record<string, TinhId>;

export const laTinh = (v: unknown): v is TinhId => typeof v === 'string' && (TINH_IDS as readonly string[]).includes(v);
export const laDatVanLang = (id: TinhId): boolean => DAT_VAN_LANG.includes(id);
export const giapBien = (id: TinhId): boolean => GIAP_BIEN.includes(id);
export const giapBienGioi = (id: TinhId): boolean => GIAP_BIEN_GIOI.includes(id);
/** Tỉnh chung cạnh (tính từ hình tỉnh). */
export const langGieng = (id: TinhId): readonly TinhId[] => (LANG_GIENG_HINH[id] ?? []) as readonly TinhId[];

/** Sáu chức Bồ chính (tên ghép "Bồ chính + việc" đặt cho game; sử chỉ có "Bồ chính"). */
export const CHUC_IDS = ['quan', 'nong', 'thuy', 'thuong', 'bien', 'hai'] as const;
export type ChucId = (typeof CHUC_IDS)[number];
/** Bên võ (quân, biên, hải) và bên văn (nông, thủy, thương): Lạc tướng, Lạc hầu của tỉnh chọn theo hai bên (PR 4). */
export const CHUC_VO: readonly ChucId[] = ['quan', 'bien', 'hai'];
export const laChuc = (v: unknown): v is ChucId => typeof v === 'string' && (CHUC_IDS as readonly string[]).includes(v);

/** Chức nào có ở tỉnh `id`: Bồ chính hải chỉ ở tỉnh giáp biển. */
export const chucCo = (id: TinhId): readonly ChucId[] => (giapBien(id) ? CHUC_IDS : CHUC_IDS.filter((c) => c !== 'hai'));

export interface VietNamState {
  /** Tỉnh đã chọn; null là chưa chọn. */
  tinh: TinhId | null;
  /** Mùa (`muaCua`) lúc chọn tỉnh lần gần nhất: mỗi mùa đổi tỉnh một lần. */
  mua?: number;
  /** Chức Bồ chính đang giữ; null là chưa nhận. */
  chuc: ChucId | null;
  /** Lúc nhận chức gần nhất (ms): đổi chức phải chờ `VIET_NAM.doiChucMs`. */
  chucLuc?: number;
  /** PR 3: đạo giặc đã diệt đã nhận thưởng (`khoaThuong`), giữ vài khóa gần nhất. */
  nhan?: string[];
  /** PR 3: trận giặc chung đã đánh xong mà chưa gửi được kết quả lên máy chủ (gửi lại lần sau mở bảng). */
  cho?: { tran: string; bam: PvpInput[] };
  /** Trừ yêu: các tuần yêu quái bị hạ đã nhận thưởng, giữ vài tuần gần nhất. */
  nhanYeu?: number[];
  /** Trừ yêu: trận đã đánh xong mà chưa gửi được kết quả lên máy chủ (gửi lại lần sau mở bảng). */
  choYeu?: { tran: string; bam: PvpInput[] };
  /** PR 4: tỉnh đã quy về máy chủ báo lần gần nhất (ngoài đất Văn Lang), để tô bản đồ và biết tỉnh nào vừa quy về. */
  quy?: TinhId[];
  /** PR 4: phúc lành tỉnh của mùa đang chơi (`nhanMua`), hết mùa thì bỏ (`capNhatMua`). */
  phuc?: PhucTinh;
  /** PR 4: Lạc tướng hay Lạc hầu tỉnh tuần này (máy chủ báo), hết tuần thì bỏ. */
  danhHieu?: DanhHieu;
}

/** Mùa thứ mấy (4 tuần một mùa, mỗi mùa bắt đầu 0 giờ thứ Hai giờ Việt Nam). */
export const muaCua = (now: number): number => Math.floor(tuanCua(now) / VIET_NAM.muaTuan);
/** Còn bao lâu (ms) tới mùa sau. */
export const muaCon = (now: number): number => tuanCon(now) + (VIET_NAM.muaTuan - 1 - (tuanCua(now) % VIET_NAM.muaTuan)) * TUAN_MS;

/** Mùa đầu của bản đồ Việt Nam (mùa có thứ Hai 23/11/2026): người chơi thấy mùa ấy là Mùa 1. */
export const MUA_DAU = muaCua(Date.UTC(2026, 10, 22, 17));
/** Số mùa người chơi thấy (từ 1). */
export const soMua = (mua: number): number => Math.max(1, mua - MUA_DAU + 1);

/**
 * Mở từ chương 3, Điện cấp 5 (đợt 8 của bản rà soát; trước mở ngay ở Điện 5). Đã mở theo mốc cũ (`moCu`) hay đã chọn
 * tỉnh thì giữ.
 */
export const vietNamMo = (s: GameState): boolean =>
  (s.questIndex >= CH3_QUEST_START && dienLevel(s) >= VIET_NAM.dien) || moCu(s, 'vietNam') || !!s.vietNam?.tinh;

/** Phần lưu, chưa có thì tạo (chưa chọn tỉnh, chưa nhận chức). */
export function vnNay(s: GameState): VietNamState {
  s.vietNam ??= { tinh: null, chuc: null };
  return s.vietNam;
}

/** Đổi được tỉnh lúc `now` không: chọn lần đầu thì được; đã chọn thì chỉ khi sang mùa khác. */
export function doiTinhDuoc(s: GameState, now: number): boolean {
  const v = s.vietNam;
  return !v?.tinh || v.mua === undefined || v.mua !== muaCua(now);
}

/** Còn bao lâu (ms) mới đổi được chức; 0 là đổi được ngay. */
export function choDoiChuc(s: GameState, now: number): number {
  const v = s.vietNam;
  if (!v?.chuc || v.chucLuc === undefined) return 0;
  return Math.max(0, v.chucLuc + VIET_NAM.doiChucMs - now);
}

/**
 * Chọn tỉnh `id`. Chọn lại đúng tỉnh đang ở thì không tính lượt. Sang tỉnh không giáp biển mà đang giữ Bồ chính hải
 * thì mất chức ấy và chọn lại chức được ngay.
 */
export function chonTinh(s: GameState, id: string, now: number): Result<void> {
  if (!vietNamMo(s)) return fail('vnChuaMo');
  if (!laTinh(id)) return fail('vnKhongCoTinh');
  const v = vnNay(s);
  if (v.tinh === id) return ok(undefined);
  if (!doiTinhDuoc(s, now)) return fail('vnDoiTinhMuaSau');
  v.tinh = id;
  v.mua = muaCua(now);
  if (v.chuc && !chucCo(id).includes(v.chuc)) {
    v.chuc = null;
    delete v.chucLuc;
  }
  return ok(undefined);
}

/** Nhận chức `chuc` ở tỉnh đang chọn. Nhận lại đúng chức đang giữ thì không tính lượt. */
export function chonChuc(s: GameState, chuc: string, now: number): Result<void> {
  if (!vietNamMo(s)) return fail('vnChuaMo');
  const v = s.vietNam;
  if (!v?.tinh) return fail('vnChuaChonTinh');
  if (!laChuc(chuc)) return fail('vnKhongCoChuc');
  if (!chucCo(v.tinh).includes(chuc)) return fail('vnChucChiGiapBien');
  if (v.chuc === chuc) return ok(undefined);
  if (choDoiChuc(s, now) > 0) return fail('vnDoiChucCho');
  v.chuc = chuc;
  v.chucLuc = now;
  return ok(undefined);
}

/** Kiểm phần lưu (`save.ts`): sai dạng thì bỏ riêng phần ấy. */
export function isVietNamState(v: unknown): v is VietNamState {
  if (!v || typeof v !== 'object') return false;
  const t = v as Record<string, unknown>;
  if (t.tinh !== null && !laTinh(t.tinh)) return false;
  if (t.chuc !== null && !laChuc(t.chuc)) return false;
  if (t.chuc !== null && t.tinh === null) return false;
  if (t.tinh !== null && t.chuc !== null && !chucCo(t.tinh as TinhId).includes(t.chuc as ChucId)) return false;
  if (t.mua !== undefined && (typeof t.mua !== 'number' || !Number.isInteger(t.mua))) return false;
  if (t.nhan !== undefined && (!Array.isArray(t.nhan) || t.nhan.some((k) => typeof k !== 'string'))) return false;
  if (t.cho !== undefined) {
    const c = t.cho as Record<string, unknown> | null;
    if (!c || typeof c !== 'object' || typeof c.tran !== 'string' || !Array.isArray(c.bam)) return false;
  }
  if (t.nhanYeu !== undefined && (!Array.isArray(t.nhanYeu) || !t.nhanYeu.every(laSo))) return false;
  if (t.choYeu !== undefined) {
    const c = t.choYeu as Record<string, unknown> | null;
    if (!c || typeof c !== 'object' || typeof c.tran !== 'string' || !Array.isArray(c.bam)) return false;
  }
  if (!kiemMuaLuu(t)) return false;
  return t.chucLuc === undefined || (typeof t.chucLuc === 'number' && Number.isFinite(t.chucLuc));
}

const laSo = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v);

/** Kiểm phần lưu của PR 4: tỉnh đã quy về, phúc lành, danh hiệu. */
function kiemMuaLuu(t: Record<string, unknown>): boolean {
  if (t.quy !== undefined && (!Array.isArray(t.quy) || !t.quy.every(laTinh))) return false;
  if (t.phuc !== undefined) {
    const p = t.phuc as Record<string, unknown> | null;
    if (!p || typeof p !== 'object' || !laSo(p.mua) || !laSo(p.pct) || !laTinh(p.tinh) || (p.hang !== null && !laSo(p.hang))) return false;
  }
  if (t.danhHieu !== undefined) {
    const d = t.danhHieu as Record<string, unknown> | null;
    if (!d || typeof d !== 'object' || !laSo(d.tuan) || (d.loai !== 'lacTuong' && d.loai !== 'lacHau') || !laTinh(d.tinh)) return false;
  }
  return true;
}

// ---------- PR 2: góp điểm tỉnh ----------

/** Của mỗi chức góp. Bồ chính quân góp bằng đánh giặc chung (PR 3), nên chưa góp của. */
export const CHUC_GOP: Readonly<Record<ChucId, readonly ResourceId[]>> = {
  quan: [],
  nong: ['gao'],
  thuy: ['datDa'],
  thuong: ['voOc', 'go'],
  bien: ['sat'],
  hai: ['go', 'sat'],
};

const NGAY_MS = 86_400_000;
/** Ngày thứ mấy theo giờ Việt Nam (UTC+7): trần góp mỗi ngày tính lại lúc 0 giờ. */
export const ngayCua = (now: number): number => Math.floor((now + 7 * 3_600_000) / NGAY_MS);

/** Điểm của `luong` của góp khi kho chứa `cap`: 1 điểm mỗi 1% sức chứa, làm tròn xuống. */
export const diemGop = (luong: number, cap: number): number => (cap > 0 ? Math.floor((luong * 100) / cap) : 0);
/** Lượng của ít nhất để được `diem` điểm khi kho chứa `cap` (`diemGop(luongGop(d, cap), cap) === d` khi cap ≥ 100). */
export const luongGop = (diem: number, cap: number): number => Math.ceil((diem * cap) / 100);

/** Sức chứa kho để tính điểm góp: đúng như máy chủ tính từ bản chụp (kho bên kia sông không tính). */
export const capGop = (s: GameState): number => snapCap(s);

/**
 * Góp được bao nhiêu điểm bằng của `r` lúc này: không quá phần còn của hôm nay (`conNgay`) và của đang có (tính tới
 * sức chứa, như bản chụp).
 */
export function diemToiDa(s: GameState, r: ResourceId, conNgay: number): number {
  const cap = capGop(s);
  return Math.max(0, Math.min(conNgay, diemGop(Math.min(cap, Math.floor(s.resources[r])), cap)));
}

/** Tỉnh, chức của mình máy chủ giữ, và điểm mình đã góp mùa này, hôm nay. */
export interface TinhToi {
  tinh: TinhId;
  chuc: ChucId | null;
  /** Mùa lúc chọn tỉnh. */
  mua: number;
  /** Lúc nhận chức (ms), hay null. */
  chucLuc: number | null;
  diemMua: number;
  diemNgay: number;
  /** PR 4: kết quả mùa trước của mình (tỉnh mình góp nhiều nhất), hay null nếu mùa trước chưa góp. */
  truoc?: MuaToi | null;
  /** PR 4: Lạc tướng hay Lạc hầu tỉnh tuần này. */
  danhHieu?: DanhHieu | null;
}

/** Một tỉnh trên bảng mùa này: điểm (cộng `VIET_NAM.topTinh` người góp nhiều nhất), số người đã chọn, số người đã góp. */
export interface TinhDong {
  tinh: TinhId;
  diem: number;
  nguoi: number;
  gop: number;
  /** PR 4: điểm kết giao đã góp (tỉnh chưa quy về). */
  ket?: number;
}

/** Máy chủ trả cho bảng tỉnh. */
export interface BangTinh {
  mua: number;
  ngay: number;
  toi: TinhToi | null;
  bang: TinhDong[];
  /** PR 3: giặc chung tuần này (máy chủ cũ chưa có thì không có). */
  giac?: GiacBang;
  /** Trừ yêu: yêu quái tuần này (máy chủ cũ chưa có thì không có). */
  yeu?: YeuBang;
  /** PR 4: tỉnh đã quy về (ngoài đất Văn Lang). */
  quy?: TinhId[];
  /** PR 4: Lạc tướng, Lạc hầu tuần này của các tỉnh. */
  dau?: DauTinh[];
  /** PR 4: xếp hạng mùa trước. */
  truoc?: { mua: number; xep: MuaDong[] };
}

/** Chép tỉnh, chức (và danh hiệu tuần này) máy chủ giữ về phần lưu (máy chủ là gốc khi có mạng). */
export function theoMay(s: GameState, toi: TinhToi | null): void {
  if (!toi) return;
  const v: VietNamState = { ...s.vietNam, tinh: toi.tinh, mua: toi.mua, chuc: toi.chuc };
  if (toi.chucLuc !== null) v.chucLuc = toi.chucLuc;
  else delete v.chucLuc;
  if (toi.danhHieu) v.danhHieu = toi.danhHieu;
  else if (toi.danhHieu === null) delete v.danhHieu;
  s.vietNam = v;
}

/**
 * Bảng xếp hạng tỉnh mùa này: chỉ tỉnh đã quy về (đất Văn Lang và tỉnh trong `quy`), điểm cao trước, ngang điểm thì
 * theo thứ tự bắc vào nam. Tỉnh chưa quy về dồn điểm vào kết giao (PR 4), không lên bảng.
 */
export function hangTinh(bang: readonly TinhDong[], quy: readonly string[] = []): TinhDong[] {
  const thu = (id: TinhId) => TINH_IDS.indexOf(id);
  return bang
    .filter((d) => laTinh(d.tinh) && (laDatVanLang(d.tinh) || quy.includes(d.tinh)))
    .sort((a, b) => b.diem - a.diem || thu(a.tinh) - thu(b.tinh));
}
