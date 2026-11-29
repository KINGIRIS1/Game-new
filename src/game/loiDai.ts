// Lôi đài Phong Châu (docs/thiet-ke.md mục Kế hoạch: Lôi đài Phong Châu): Vua Hùng mở hội tỉ võ trước sân chầu, tướng
// đấu theo lượt 3 đấu 3 với đội máy, leo 50 tầng. Luật riêng, không dính tới trận thời gian thực của `battle.ts`.
//
// - Thứ tự theo thanh hành động: ai tốc cao thì thanh đầy trước. Một vòng là thời gian người có tốc 1 đầy thanh.
// - Mỗi tướng ba chiêu: đánh thường và hai chiêu riêng, chiêu riêng dùng xong phải chờ vài lượt của mình.
// - Tám hiệu ứng trạng thái (`HieuUngLoi`), tính theo lượt của người mang.
// - Không có số ngẫu nhiên: cùng đội, cùng cách bấm thì ra cùng kết quả.
// - Thần thú đứng ngoài sân: không có máu, thanh đầy thì tự ra chiêu.
// - Kiểu trận theo tầng (`kieuTang`, số ở `LOI_KIEU`): thường, xa luân chiến (đội máy hai đợt), hộ giá (che Lạc hầu
//   mang ấn), thiên thời (sân đổi đầu mỗi vòng), tốc chiến (giới hạn vòng), đánh trùm (tầng mốc: trùm nổi giận khi máu
//   dưới một nửa), thử tài (tầng thứ 9 mỗi chương: tướng truyền thuyết thử sức một đấu một, tầng 49 hai đấu hai; thắng
//   lần đầu thì tướng ấy về, `TT_TANG`).
//
// Phần lưu `GameState.loiDai` là trường tùy chọn (như `thanThu`), không lên phiên bản lưu.

import { HERO_KINDS, type HeroKind } from './battle';
import {
  BO_CHUONG,
  BO_CUA,
  BO_DA,
  BO_TT,
  LAC_TUONG_LOI,
  LIEN_KET_SO,
  LOI_DAI,
  LOI_GIAC,
  LOI_HE,
  LOI_KIEU,
  LOI_LINH,
  LOI_MOC,
  LOI_THU,
  THAN_THU_IDS,
  TUONG_DA_IDS,
  TUONG_TT_IDS,
  TT_TANG,
  type BoDo,
  type Chapter,
  type ChieuGiac,
  type FighterStats,
  type LienKetId,
  type LoiGiac,
  type LoiLinh,
  type ThanThuId,
  type TuongTtId,
} from './defs';
import { tuongJoined } from './doanhTrai';
import { ttVe } from './tuongTt';
import { chiSoLk, ghiThan, gopLk, lienKetBat, type ThanGhi } from './lienKet';
import { gain, type FailReason, type GameState, type Result } from './game';
import { chapterOf } from './manVao';
import { capThu, heThu, thuCo } from './thanThu';
import { HERO_STATS, monDangMac, roiDo, tinhDo, type ChiSoDo, type RoiDo } from './trangBi';

const ok = <T>(value: T): Result<T> => ({ ok: true, value });
const fail = (reason: FailReason): Result<never> => ({ ok: false, reason });

// ---------- Tướng, chiêu ----------

/** Tướng lên đài được: mười một tướng ra trận và Lạc tướng. */
export type LoiTuong = HeroKind | 'lacTuong';
export const LOI_TUONG: LoiTuong[] = ['lacTuong', ...HERO_KINDS];
/** Ai đứng trên sân: tướng, võ sĩ, tướng giặc. */
/** Người không đánh trên sân: Lạc hầu mang ấn ở tầng hộ giá. */
export type LoiNpc = 'lacHau';
export type LoiKind = LoiTuong | LoiLinh | LoiGiac | LoiNpc;
export const laLoiTuong = (k: string): k is LoiTuong => (LOI_TUONG as string[]).includes(k);

export type ChieuTuong =
  | 'trongTran' | 'coLenh'
  | 'phunLua' | 'nhoTre'
  | 'bocDoi' | 'doiNon'
  | 'noThan' | 'ruaVang'
  | 'lienChau' | 'lenhBan'
  | 'voiXung' | 'loiThe'
  | 'hieuTrieu' | 'tienPhong'
  | 'chemCaKinh' | 'dapSong'
  | 'ngayAn' | 'mongRong'
  | 'hacDe' | 'phaAch'
  | 'cocBachDang' | 'trieuRut'
  | 'namQuoc' | 'tienPhat'
  | 'danThan' | 'buaThan'
  | 'chimVangAnh' | 'quaThi'
  | 'gayThan' | 'nonThan'
  | 'quatTien' | 'giangPhuc'
  | 'dietNgu' | 'khiRong'
  | 'tramTrung' | 'mauNghi';
export type ChieuId = 'danh' | ChieuTuong | ChieuGiac;

/** Chiêu nhắm vào đâu: một địch, cả ba địch, một đồng đội khác mình, cả đội ta. */
export type MucChieu = 'dich' | 'caDich' | 'dong' | 'caTa';

/**
 * Một chiêu: nhắm vào đâu, dùng xong chờ `cho` lượt của mình, đầu trận chờ `dau` lượt; `he` là sức đòn so với đòn
 * thường; `v` và `luot` là độ mạnh và số lượt của hiệu ứng đi kèm (ý nghĩa theo từng chiêu, xem `dungChieu`).
 */
export interface ChieuDef {
  muc: MucChieu;
  cho: number;
  dau: number;
  he?: number;
  v?: number;
  luot?: number;
}

export const CHIEU: Record<ChieuId, ChieuDef> = {
  danh: { muc: 'dich', cho: 0, dau: 0, he: 1 },
  // Lạc tướng: Trống trận tăng sức đánh cả đội; Cờ lệnh cho một đồng đội ra lượt ngay.
  trongTran: { muc: 'caTa', cho: 4, dau: 0, v: 0.3, luot: 2 },
  coLenh: { muc: 'dong', cho: 3, dau: 1 },
  // Gióng: ngựa sắt phun lửa một địch, cháy dần; nhổ tre quét cả ba.
  phunLua: { muc: 'dich', cho: 3, dau: 0, he: 1.6, v: 0.8, luot: 2 },
  nhoTre: { muc: 'caDich', cho: 4, dau: 1, he: 1.05 },
  // Sơn Tinh: bốc đồi ném một địch; dời non giữ chân cả ba (chậm thanh hành động).
  bocDoi: { muc: 'dich', cho: 3, dau: 0, he: 2.3 },
  doiNon: { muc: 'caDich', cho: 4, dau: 1, he: 0.5, v: 0.4, luot: 2 },
  // An Dương Vương: nỏ thần bắn một địch; Rùa Vàng che cả đội.
  noThan: { muc: 'dich', cho: 3, dau: 0, he: 2.5 },
  ruaVang: { muc: 'caTa', cho: 4, dau: 1, v: 0.45, luot: 1 },
  // Cao Lỗ: nỏ liên châu bắn cả ba; Lệnh bắn cho mỗi người đội ta bắn một đòn vào một địch.
  lienChau: { muc: 'caDich', cho: 3, dau: 0, he: 1 },
  lenhBan: { muc: 'dich', cho: 4, dau: 1, he: 0.85 },
  // Trưng Trắc: voi xung trận làm choáng; lời thề Hát Môn xóa hiệu ứng xấu, tăng sức đánh.
  voiXung: { muc: 'dich', cho: 4, dau: 0, he: 1.7, luot: 1 },
  loiThe: { muc: 'caTa', cho: 4, dau: 1, v: 0.25, luot: 2 },
  // Trưng Nhị: hiệu triệu hồi máu cả đội; tiên phong phá khiên.
  hieuTrieu: { muc: 'caTa', cho: 4, dau: 1, v: 0.18 },
  tienPhong: { muc: 'dich', cho: 3, dau: 0, he: 2.1 },
  // Bà Triệu: chém cá kình; đạp sóng dữ đánh cả ba, đẩy lùi thanh hành động.
  chemCaKinh: { muc: 'dich', cho: 4, dau: 1, he: 3 },
  dapSong: { muc: 'caDich', cho: 3, dau: 0, he: 0.8, v: 0.3 },
  // Triệu Quang Phục: cả đội ẩn tới lượt mình, đòn đầu sau ẩn mạnh; móng rồng xuyên giáp, xuyên khiên.
  ngayAn: { muc: 'caTa', cho: 4, dau: 0, luot: 1 },
  mongRong: { muc: 'dich', cho: 3, dau: 1, he: 2 },
  // Mai Thúc Loan: Hắc Đế dấy binh tăng sức cả đội, kéo giặc đánh vào ông; phá ách hồi máu theo sát thương.
  hacDe: { muc: 'caTa', cho: 4, dau: 0, v: 0.3, luot: 2 },
  phaAch: { muc: 'dich', cho: 3, dau: 1, he: 1.8, v: 0.6 },
  // Ngô Quyền: bãi cọc làm cả ba chậm, mất máu dần; triều rút đánh cả ba, ai đang chậm hay mất máu chịu gấp đôi.
  cocBachDang: { muc: 'caDich', cho: 4, dau: 0, he: 0.5, v: 0.35, luot: 2 },
  trieuRut: { muc: 'caDich', cho: 3, dau: 1, he: 0.75 },
  // Lý Thường Kiệt: Nam quốc sơn hà hồi máu đội ta, làm địch yếu đòn; tiên phát chế nhân làm chậm một địch.
  namQuoc: { muc: 'caTa', cho: 4, dau: 1, v: 0.14, luot: 2 },
  tienPhat: { muc: 'dich', cho: 3, dau: 0, he: 2, v: 0.4, luot: 2 },
  // Thạch Sanh: Đàn thần đánh nhẹ cả ba, làm chậm; búa thần đánh mạnh một địch, gấp đôi vào địch đang choáng hay chậm.
  danThan: { muc: 'caDich', cho: 4, dau: 1, he: 0.4, v: 0.4, luot: 2 },
  buaThan: { muc: 'dich', cho: 3, dau: 0, he: 2.1 },
  // Cô Tấm: chim vàng anh mổ một địch, mất máu dần; quả thị hồi máu, xóa hiệu ứng xấu người ít máu nhất đội ta (cả mình).
  chimVangAnh: { muc: 'dich', cho: 3, dau: 0, he: 1.4, v: 0.6, luot: 2 },
  quaThi: { muc: 'caTa', cho: 4, dau: 1, v: 0.3 },
  // Chử Đồng Tử: Gậy thần dựng dậy người đã ngã (không ai ngã thì hồi người ít máu nhất); nón thần khiên cả đội.
  gayThan: { muc: 'caTa', cho: 4, dau: 1, v: 0.3 },
  nonThan: { muc: 'caTa', cho: 4, dau: 0, v: 0.3, luot: 2 },
  // Mẫu Liễu Hạnh: quạt tiên đánh cả ba, đẩy lùi thanh hành động; giáng phúc tăng sức đánh, hồi chút máu cả đội.
  quatTien: { muc: 'caDich', cho: 3, dau: 0, he: 0.9, v: 0.25 },
  giangPhuc: { muc: 'caTa', cho: 4, dau: 1, v: 0.25, luot: 2 },
  // Lạc Long Quân: sóng thần đánh cả ba, làm chậm; khí rồng tăng sức đánh cả đội.
  dietNgu: { muc: 'caDich', cho: 3, dau: 0, he: 1.1, v: 0.3, luot: 1 },
  khiRong: { muc: 'caTa', cho: 4, dau: 1, v: 0.3, luot: 2 },
  // Âu Cơ: trăm trứng hồi máu cả đội; mẫu nghi xóa hiệu ứng xấu, khiên một đồng đội.
  tramTrung: { muc: 'caTa', cho: 4, dau: 1, v: 0.2 },
  mauNghi: { muc: 'dong', cho: 4, dau: 0, v: 0.5, luot: 2 },
  // Giặc.
  giacChem: { muc: 'dich', cho: 3, dau: 1, he: 2 },
  giacQuet: { muc: 'caDich', cho: 4, dau: 1, he: 0.9 },
  giacChoang: { muc: 'dich', cho: 4, dau: 2, he: 1.3, luot: 1 },
  giacHo: { muc: 'caTa', cho: 5, dau: 2, v: 0.25, luot: 2 },
  // Trùm nổi giận (tầng mốc): Nộ đánh cả ba.
  giacNo: { muc: 'caDich', cho: 3, dau: 0, he: 1.2 },
};

/** Phần sát thương mất máu dần của bãi cọc so với đòn thường, phần đòn yếu đi của Nam quốc sơn hà. */
const COC_CHAY = 0.5;
const NAM_QUOC_YEU = 0.3;
/** Giáng phúc hồi chừng này phần máu cả đội. */
const GIANG_PHUC_HOI = 0.08;

/** Hai chiêu riêng của mỗi tướng. */
export const CHIEU_TUONG: Record<LoiTuong, [ChieuTuong, ChieuTuong]> = {
  lacTuong: ['trongTran', 'coLenh'],
  giong: ['phunLua', 'nhoTre'],
  sonTinh: ['bocDoi', 'doiNon'],
  anDuong: ['noThan', 'ruaVang'],
  caoLo: ['lienChau', 'lenhBan'],
  trungTrac: ['voiXung', 'loiThe'],
  trungNhi: ['hieuTrieu', 'tienPhong'],
  baTrieu: ['chemCaKinh', 'dapSong'],
  trieuQuangPhuc: ['ngayAn', 'mongRong'],
  maiThucLoan: ['hacDe', 'phaAch'],
  ngoQuyen: ['cocBachDang', 'trieuRut'],
  lyThuongKiet: ['namQuoc', 'tienPhat'],
  thachSanh: ['danThan', 'buaThan'],
  coTam: ['chimVangAnh', 'quaThi'],
  chuDongTu: ['gayThan', 'nonThan'],
  lieuHanh: ['quatTien', 'giangPhuc'],
  lacLongQuan: ['dietNgu', 'khiRong'],
  auCo: ['tramTrung', 'mauNghi'],
};

/** Mười bốn chiêu chỉ có trên lôi đài (tướng một kỹ năng được thêm). */
export const CHIEU_MOI: ChieuTuong[] = ['coLenh', 'loiThe', 'tienPhong', 'dapSong', 'mongRong', 'phaAch', 'trieuRut', 'tienPhat', 'buaThan', 'quaThi', 'nonThan', 'giangPhuc', 'khiRong', 'mauNghi'];

export const chieuCua = (kind: LoiKind): ChieuId[] =>
  kind === 'lacHau' ? [] :
  laLoiTuong(kind) ? ['danh', ...CHIEU_TUONG[kind]] : kind in LOI_GIAC ? ['danh', ...LOI_GIAC[kind as LoiGiac].chieu] : ['danh'];

// ---------- Trận ----------

/** Tám hiệu ứng trạng thái: choáng, chậm, mất máu dần, yếu đòn, tăng sức đánh, ẩn, khiêu khích, khiên. */
export type HieuUngLoi = 'choang' | 'cham' | 'chayMau' | 'yeu' | 'hang' | 'an' | 'khieuKhich' | 'khien';
export const HIEU_UNG_LOI: HieuUngLoi[] = ['choang', 'cham', 'chayMau', 'yeu', 'hang', 'an', 'khieuKhich', 'khien'];
const XAU: HieuUngLoi[] = ['choang', 'cham', 'chayMau', 'yeu'];

export interface LoiUnit {
  id: number;
  /** 0 đội người chơi, 1 đội máy. */
  phe: 0 | 1;
  kind: LoiKind;
  /** Chỗ đứng trong đội, 0–2. */
  cho: number;
  mau: number;
  mauMax: number;
  danh: number;
  /** Tốc: phần thanh hành động đầy thêm mỗi vòng. */
  toc: number;
  giap: number;
  /** Hệ số đòn chiêu riêng. */
  uy: number;
  /** Thanh hành động, 0–1. */
  tb: number;
  chieu: ChieuId[];
  /** Số lượt còn chờ của từng chiêu. */
  cd: number[];
  /** Phần thời gian chờ chiêu bớt đi (chỉ số hồi kỹ năng của đồ). */
  hoi: number;
  hu: Partial<Record<HieuUngLoi, { luot: number; v: number }>>;
  nga: boolean;
  /** Vừa ẩn: đòn đầu sau đó mạnh thêm. */
  phuc?: boolean;
  /** Mặc đủ bốn món bộ mình (vũ khí ánh lên). */
  bo4?: boolean;
  /** Tướng đã hiển linh (có hào quang). */
  glow?: boolean;
  /** Xa luân chiến: đợt của người đội máy (đợt đầu không ghi). */
  dot?: number;
  /** Đợt sau còn đứng ngoài sân: chưa ai nhắm được, chưa ra lượt. */
  ngoai?: true;
  /** Trùm của tầng mốc; `gian` là đã nổi giận (giai đoạn hai). */
  trum?: true;
  gian?: true;
  /** Hộ giá: Lạc hầu (không ra lượt, ngã là thua). */
  npc?: true;
}

export interface LoiThuTran {
  kind: ThanThuId;
  cap: number;
  tb: number;
}

/** Việc vừa xảy ra, để cảnh và giao diện diễn lại theo thứ tự. `ai` âm là thần thú: −1 đội ta, −2 đội máy. */
export type LoiSk =
  | { t: 'chieu'; ai: number; chieu: ChieuId | ThanThuId; muc: number[] }
  | { t: 'mat'; id: number; n: number }
  | { t: 'hoi'; id: number; n: number }
  | { t: 'hu'; id: number; hu: HieuUngLoi; on: boolean }
  | { t: 'day'; id: number }
  | { t: 'boLuot'; id: number }
  | { t: 'nga'; id: number }
  /** Gậy thần: người đã ngã đứng dậy. */
  | { t: 'dung'; id: number }
  /** Hợp kích (liên kết cấp 3): `ai` đánh theo bạn vào `muc`. */
  | { t: 'hop'; ai: number; muc: number; lk: LienKetId }
  /** Xa luân chiến: đợt sau của đội máy bước vào sân. */
  | { t: 'den'; ids: number[] }
  /** Trùm nổi giận (sang giai đoạn hai). */
  | { t: 'gian'; id: number }
  /** Thiên thời: vòng `n` bắt đầu, sân đổi theo `san`. */
  | { t: 'vong'; n: number; san: SanThienThoi }
  | { t: 'het'; kq: 'thang' | 'thua' };

export interface LoiTran {
  tang: number;
  units: LoiUnit[];
  /** Thần thú đội ta, đội máy. */
  thu: [LoiThuTran | null, LoiThuTran | null];
  /** Thời gian đã qua, tính bằng vòng. */
  tg: number;
  /** Ai đang tới lượt: id người, hay −1, −2 là thần thú đội ta, đội máy; null là chưa tới ai. */
  dang: number | null;
  kq: 'thang' | 'thua' | null;
  sk: LoiSk[];
  /** Giới hạn vòng (tốc chiến); không ghi là `LOI_DAI.vong`. */
  vong?: number;
  /** Thiên thời: sân đổi theo chương đầu mỗi vòng. */
  san?: SanThienThoi;
  /** Liên kết tướng đang bật ở đội ta (`lienKet.ts`; chỉ số đã gắn vào người): thắng thì thêm thân. */
  lk?: LienKetId[];
  /** Hợp kích: các nhóm id người đội ta cùng liên kết cấp 3, và vòng gần nhất mỗi nhóm đã đánh theo. */
  hop?: { lk: LienKetId; ids: number[]; vong: number }[];
  /** Đã thêm thân cho trận này (thắng chỉ tính một lần). */
  daThan?: true;
}

/** Một người vào trận: loại, chỉ số gốc, phần cộng đồ, phần cộng máu và sức đánh chung. */
export interface LoiSetup {
  kind: LoiKind;
  do?: ChiSoDo;
  /** Phần cộng máu, sức đánh (cấp chung của người chơi). */
  cong?: number;
  /** Hệ số máu, sức đánh (đội máy theo tầng). */
  he?: number;
  /** Hệ số riêng máu, sức đánh (tốc chiến: đội máy ít máu, đánh đau). */
  heMau?: number;
  heDanh?: number;
  glow?: boolean;
  /** Xa luân chiến: đợt (0 hay không ghi là đợt đầu). */
  dot?: number;
  /** Trùm của tầng mốc. */
  trum?: boolean;
}

/** Chỉ số Lạc hầu trước khi theo đội ta (`taoTran` đặt lại máu, giáp). */
const LAC_HAU_LOI: FighterStats = { hp: 600, dmg: 0, range: 1, speed: 1, cooldown: 1 };

export const loiStats = (kind: LoiKind): FighterStats =>
  kind === 'lacHau' ? LAC_HAU_LOI : kind === 'lacTuong' ? LAC_TUONG_LOI : laLoiTuong(kind) ? HERO_STATS[kind] : kind in LOI_GIAC ? LOI_GIAC[kind as LoiGiac] : LOI_LINH[kind as LoiLinh];

function taoUnit(id: number, phe: 0 | 1, cho: number, su: LoiSetup): LoiUnit {
  const st = loiStats(su.kind);
  const d = su.do;
  const he = su.he ?? 1;
  const cong = su.cong ?? 0;
  const mauMax = Math.round(st.hp * (1 + (d?.mau ?? 0) + cong) * he * (su.heMau ?? 1));
  const chieu = chieuCua(su.kind);
  const hoi = d?.hoi ?? 0;
  return {
    id,
    phe,
    kind: su.kind,
    cho,
    mau: mauMax,
    mauMax,
    danh: st.dmg * (1 + (d?.danh ?? 0) + cong) * he * (su.heDanh ?? 1),
    toc: (1 / st.cooldown) * (1 + (d?.toc ?? 0)),
    giap: d?.giap ?? 0,
    uy: 1 + (d?.uy ?? 0) + (d?.bo4 ? LOI_DAI.bo4 : 0),
    tb: 0,
    chieu,
    cd: chieu.map((c) => CHIEU[c].dau),
    hoi,
    hu: {},
    nga: false,
    ...(d?.bo4 ? { bo4: true } : {}),
    ...(su.glow ? { glow: true } : {}),
    ...(su.trum ? { trum: true as const } : {}),
  };
}

/**
 * Dựng trận từ hai đội (mỗi đội tối đa ba người, mỗi đợt của đội máy tối đa ba người) và thần thú mỗi bên. Đợt sau
 * dựng sẵn, đứng ngoài sân (`ngoai`), để id vẫn bằng chỗ trong mảng. Tầng tốc chiến có giới hạn vòng.
 */
export function taoTran(tang: number, ta: LoiSetup[], dich: LoiSetup[], thuTa: { kind: ThanThuId; cap: number } | null = null, thuDich: { kind: ThanThuId; cap: number } | null = null): LoiTran {
  const units: LoiUnit[] = [];
  const kieu = kieuTang(tang);
  // Thử tài ít người: một người đứng giữa, hai người đứng hai bên.
  const n = soNguoi(tang);
  const cho = (i: number) => (n === 1 ? 1 : n === 2 ? i * 2 : i);
  ta.slice(0, n).forEach((su, i) => units.push(taoUnit(units.length, 0, cho(i), su)));
  // Hộ giá: Lạc hầu đứng sau đội ta, máu theo máu trung bình đội ta.
  if (kieu === 'hoGia' && units.length) {
    const u = taoUnit(units.length, 0, LOI_DAI.doi, { kind: 'lacHau' });
    u.mauMax = u.mau = Math.round((units.reduce((n, x) => n + x.mauMax, 0) / units.length) * LOI_KIEU.hoGia.mau);
    u.giap = LOI_KIEU.hoGia.giap;
    u.npc = true;
    units.push(u);
  }
  const soDot = Math.max(0, ...dich.map((su) => su.dot ?? 0)) + 1;
  for (let d = 0; d < soDot; d++)
    dich
      .filter((su) => (su.dot ?? 0) === d)
      .slice(0, n)
      .forEach((su, i) => units.push({ ...taoUnit(units.length, 1, cho(i), su), ...(d ? { dot: d, ngoai: true as const } : {}) }));
  return {
    tang,
    units,
    thu: [thuTa ? { ...thuTa, tb: 0 } : null, thuDich ? { ...thuDich, tb: 0 } : null],
    tg: 0,
    dang: null,
    kq: null,
    sk: [],
    ...(kieu === 'toc' ? { vong: LOI_KIEU.toc.vong } : {}),
    ...(kieu === 'thienThoi' ? { san: SAN_CHUONG[chuongTang(tang)] } : {}),
  };
}

/** Thiên thời theo chương: Trống trận, Nước dâng, Đêm yêu tinh, Mưa tên, Lửa hiệu. */
export type SanThienThoi = 'trong' | 'nuoc' | 'dem' | 'mua' | 'lua';
export const SAN_CHUONG: Record<Chapter, SanThienThoi> = { 1: 'trong', 2: 'nuoc', 3: 'dem', 4: 'mua', 5: 'lua' };

/** Người đang đứng trên sân: chưa ngã, không còn chờ ngoài sân. */
const dungSan = (u: LoiUnit): boolean => !u.nga && !u.ngoai;
/** Người ra lượt: đứng trên sân, không phải Lạc hầu. */
const raLuot = (u: LoiUnit): boolean => dungSan(u) && !u.npc;
export const conSong = (b: LoiTran, phe: 0 | 1): LoiUnit[] => b.units.filter((u) => u.phe === phe && dungSan(u));

/** Giới hạn vòng của trận. */
export const vongMax = (b: LoiTran): number => b.vong ?? LOI_DAI.vong;

/** Xa luân chiến: số đợt của đội máy, đợt đang đánh (từ 1). */
export const soDot = (b: LoiTran): number => 1 + Math.max(0, ...b.units.filter((u) => u.phe === 1).map((u) => u.dot ?? 0));
export const dotNay = (b: LoiTran): number => 1 + Math.max(0, ...b.units.filter((u) => u.phe === 1 && !u.ngoai).map((u) => u.dot ?? 0));
const doiKia = (phe: 0 | 1): 0 | 1 => (phe === 0 ? 1 : 0);

/** Số vòng đã qua (vòng đang đánh), từ 1. */
export const vongNay = (b: LoiTran): number => Math.min(vongMax(b), Math.max(1, Math.ceil(b.tg - 1e-9)));

/** Tốc đầy thanh lúc này (đang chậm thì bớt). */
const tocNay = (u: LoiUnit): number => u.toc * (1 - (u.hu.cham?.v ?? 0));
const tocThu = 1 / LOI_DAI.thuVong;

/**
 * Thứ tự ra lượt sắp tới (`n` lượt), tính trước mà không đổi trận: id người, hay −1, −2 là thần thú. Chỉ để giao diện
 * vẽ dải thứ tự; hiệu ứng làm chậm, đẩy lùi về sau sẽ làm lệch.
 */
export function thuTu(b: LoiTran, n: number): number[] {
  const ds: { id: number; tb: number; toc: number }[] = b.units.filter(raLuot).map((u) => ({ id: u.id, tb: u.tb, toc: tocNay(u) }));
  b.thu.forEach((t, i) => {
    if (t && conSong(b, i as 0 | 1).length) ds.push({ id: -1 - i, tb: t.tb, toc: tocThu });
  });
  const out: number[] = [];
  if (b.dang !== null) {
    out.push(b.dang);
    const d = ds.find((x) => x.id === b.dang);
    if (d) d.tb = 0;
  }
  while (out.length < n && ds.length) {
    let best = ds[0];
    let dtBest = Infinity;
    for (const x of ds) {
      const dt = (1 - x.tb) / x.toc;
      if (dt < dtBest - 1e-9) {
        best = x;
        dtBest = dt;
      }
    }
    for (const x of ds) x.tb += x.toc * dtBest;
    best.tb = 0;
    out.push(best.id);
  }
  return out;
}

function ketThuc(b: LoiTran): boolean {
  if (b.kq) return true;
  // Hộ giá: Lạc hầu ngã là thua.
  if (b.units.some((u) => u.npc && u.nga)) {
    b.kq = 'thua';
    b.dang = null;
    b.sk.push({ t: 'het', kq: b.kq });
    return true;
  }
  const ta = conSong(b, 0).filter((u) => !u.npc).length;
  const dich = conSong(b, 1).length;
  if (ta && dich) return false;
  // Xa luân chiến: đội máy còn đợt sau thì đợt ấy vào sân, thanh hành động từ đầu; đội ta giữ nguyên.
  const sau = ta ? b.units.filter((u) => u.phe === 1 && u.ngoai) : [];
  if (sau.length) {
    const d = Math.min(...sau.map((u) => u.dot ?? 0));
    const vao = sau.filter((u) => (u.dot ?? 0) === d);
    for (const u of vao) {
      delete u.ngoai;
      u.tb = 0;
    }
    b.sk.push({ t: 'den', ids: vao.map((u) => u.id) });
    return false;
  }
  // Hai bên cùng ngã hết (mất máu dần) thì tính thua.
  b.kq = ta && !dich ? 'thang' : 'thua';
  b.dang = null;
  b.sk.push({ t: 'het', kq: b.kq });
  return true;
}

function matMau(b: LoiTran, t: LoiUnit, n: number): number {
  if (t.nga) return 0;
  const mat = Math.max(1, Math.round(n));
  t.mau = Math.max(0, t.mau - mat);
  b.sk.push({ t: 'mat', id: t.id, n: mat });
  if (t.mau <= 0) {
    t.nga = true;
    t.hu = {};
    t.phuc = false;
    b.sk.push({ t: 'nga', id: t.id });
  } else if (t.trum && !t.gian && t.mau < t.mauMax * LOI_KIEU.trum.nguong) noiGian(b, t);
  return mat;
}

/** Trùm nổi giận (giai đoạn hai): xóa hiệu ứng xấu, sức đánh thêm, có thêm chiêu Nộ dùng được ngay. */
function noiGian(b: LoiTran, t: LoiUnit): void {
  t.gian = true;
  b.sk.push({ t: 'gian', id: t.id });
  for (const x of XAU) go(b, t, x);
  t.danh *= 1 + LOI_KIEU.trum.danh;
  t.chieu.push('giacNo');
  t.cd.push(0);
}

function hoiMau(b: LoiTran, t: LoiUnit, n: number): void {
  if (t.nga) return;
  const hoi = Math.min(t.mauMax - t.mau, Math.round(n));
  if (hoi <= 0) return;
  t.mau += hoi;
  b.sk.push({ t: 'hoi', id: t.id, n: hoi });
}

/** Gắn hiệu ứng `hu` lên `t` trong `luot` lượt của `t`. Tự gắn cho mình giữa lượt thì cộng một lượt (lượt này sắp hết). */
function gan(b: LoiTran, t: LoiUnit, hu: HieuUngLoi, luot: number, v = 0): void {
  if (t.nga) return;
  const them = b.dang === t.id ? 1 : 0;
  const cu = t.hu[hu];
  t.hu[hu] = { luot: Math.max(cu?.luot ?? 0, luot + them), v: Math.max(cu?.v ?? 0, v) };
  if (!cu) b.sk.push({ t: 'hu', id: t.id, hu, on: true });
}

function go(b: LoiTran, t: LoiUnit, hu: HieuUngLoi): void {
  if (!t.hu[hu]) return;
  delete t.hu[hu];
  b.sk.push({ t: 'hu', id: t.id, hu, on: false });
}

/** Đẩy lùi thanh hành động của `t` một phần `v`. */
function dayLui(b: LoiTran, t: LoiUnit, v: number): void {
  if (t.nga) return;
  t.tb = Math.max(0, t.tb - v);
  b.sk.push({ t: 'day', id: t.id });
}

/**
 * `u` đánh `t` một đòn mạnh `he` lần đòn thường. `ky`: đòn chiêu riêng, nhân uy lực. `xuyen`: bỏ qua giáp và khiên.
 * Trả sát thương đã gây.
 */
function don(b: LoiTran, u: LoiUnit, t: LoiUnit, he: number, ky: boolean, xuyen = false): number {
  if (t.nga) return 0;
  let n = u.danh * LOI_DAI.don * he * (ky ? u.uy : 1);
  n *= 1 + (u.hu.hang?.v ?? 0);
  n *= 1 - (u.hu.yeu?.v ?? 0);
  if (u.phuc) n *= LOI_DAI.phuc;
  // Thiên thời Đêm yêu tinh: vòng lẻ đòn thường yếu đi.
  if (!ky && b.san === 'dem' && vongNay(b) % 2 === 1) n *= 1 - LOI_KIEU.thienThoi.dem;
  if (!xuyen) n *= (1 - t.giap) * (1 - (t.hu.khien?.v ?? 0));
  return matMau(b, t, n);
}

/**
 * Những địch `u` nhắm được bằng đòn đơn: có người khiêu khích thì chỉ người ấy; người đang ẩn không nhắm được, trừ khi
 * cả đội kia đều ẩn.
 */
export function mucDuoc(b: LoiTran, u: LoiUnit): LoiUnit[] {
  const dich = conSong(b, doiKia(u.phe));
  const keo = dich.filter((t) => t.hu.khieuKhich);
  if (keo.length) return keo;
  const lo = dich.filter((t) => !t.hu.an);
  return lo.length ? lo : dich;
}

/** Những người chiêu `ci` của `u` chọn được làm mục tiêu (chiêu đánh cả đội thì rỗng: không phải chọn). */
export function chonDuoc(b: LoiTran, u: LoiUnit, ci: number): LoiUnit[] {
  const def = CHIEU[u.chieu[ci]];
  if (def.muc === 'dich') return mucDuoc(b, u);
  if (def.muc === 'dong') return conSong(b, u.phe).filter((t) => t.id !== u.id && !t.npc);
  return [];
}

/** Số lượt chờ của chiêu `c` với người có phần hồi kỹ năng `hoi`. */
export const choCua = (c: ChieuId, hoi: number): number => (CHIEU[c].cho ? Math.max(1, Math.round(CHIEU[c].cho * (1 - hoi))) : 0);

/** Chiêu `ci` của `u` dùng được lúc này không. */
export function chieuDuoc(b: LoiTran, u: LoiUnit, ci: number): boolean {
  if (ci < 0 || ci >= u.chieu.length || u.cd[ci] > 0) return false;
  return CHIEU[u.chieu[ci]].muc !== 'dong' || chonDuoc(b, u, ci).length > 0;
}

function dungChieu(b: LoiTran, u: LoiUnit, c: ChieuId, muc: LoiUnit | null): void {
  const def = CHIEU[c];
  const ta = conSong(b, u.phe);
  const dich = conSong(b, doiKia(u.phe));
  const ky = c !== 'danh';
  const he = def.he ?? 1;
  const v = def.v ?? 0;
  const luot = def.luot ?? 0;
  // Quả thị, Gậy thần nhắm một người đội ta do chiêu tự chọn (Gậy thần: người đã ngã trước).
  const motTa = c === 'quaThi' ? itMauPhan(ta) : c === 'gayThan' ? (ngaTa(b, u.phe) ?? itMauPhan(ta)) : undefined;
  const trung = motTa ? [motTa] : def.muc === 'caDich' ? dich : def.muc === 'caTa' ? ta : muc ? [muc] : [];
  b.sk.push({ t: 'chieu', ai: u.id, chieu: c, muc: trung.map((t) => t.id) });
  switch (c) {
    case 'trongTran':
    case 'giacHo':
      for (const t of ta) gan(b, t, 'hang', luot, v);
      break;
    case 'coLenh':
      if (muc) muc.tb = 1;
      break;
    case 'phunLua':
      if (muc && don(b, u, muc, he, ky) && !muc.nga) gan(b, muc, 'chayMau', luot, u.danh * LOI_DAI.don * v * u.uy);
      break;
    case 'doiNon':
      for (const t of dich) {
        don(b, u, t, he, ky);
        gan(b, t, 'cham', luot, v);
      }
      break;
    case 'ruaVang':
      for (const t of ta) gan(b, t, 'khien', luot, v);
      break;
    case 'lenhBan':
      // Cả đội cùng bắn: mỗi người một đòn thường vào mục tiêu (Lạc hầu không bắn).
      if (muc) for (const t of ta) if (!t.npc) don(b, t, muc, he, t.id === u.id);
      break;
    case 'voiXung':
    case 'giacChoang':
      if (muc && don(b, u, muc, he, ky) && !muc.nga) gan(b, muc, 'choang', luot);
      break;
    case 'loiThe':
      for (const t of ta) {
        for (const x of XAU) go(b, t, x);
        gan(b, t, 'hang', luot, v);
      }
      break;
    case 'hieuTrieu':
      for (const t of ta) hoiMau(b, t, t.mauMax * v * u.uy);
      break;
    case 'tienPhong':
      if (muc) {
        go(b, muc, 'khien');
        don(b, u, muc, he, ky);
      }
      break;
    case 'dapSong':
      for (const t of dich) {
        don(b, u, t, he, ky);
        dayLui(b, t, v);
      }
      break;
    case 'ngayAn':
      for (const t of ta) {
        gan(b, t, 'an', luot);
        t.phuc = true;
      }
      break;
    case 'mongRong':
      if (muc) don(b, u, muc, he, ky, true);
      break;
    case 'hacDe':
      for (const t of ta) gan(b, t, 'hang', luot, v);
      gan(b, u, 'khieuKhich', luot);
      break;
    case 'phaAch':
      if (muc) hoiMau(b, u, don(b, u, muc, he, ky) * v);
      break;
    case 'cocBachDang':
      for (const t of dich) {
        don(b, u, t, he, ky);
        gan(b, t, 'cham', luot, v);
        gan(b, t, 'chayMau', luot, u.danh * LOI_DAI.don * COC_CHAY * u.uy);
      }
      break;
    case 'trieuRut':
      for (const t of dich) don(b, u, t, he * (t.hu.cham || t.hu.chayMau ? 2 : 1), ky);
      break;
    case 'namQuoc':
      for (const t of ta) hoiMau(b, t, t.mauMax * v * u.uy);
      for (const t of dich) gan(b, t, 'yeu', luot, NAM_QUOC_YEU);
      break;
    case 'tienPhat':
    case 'dietNgu':
      for (const t of c === 'tienPhat' ? (muc ? [muc] : []) : dich) if (don(b, u, t, he, ky) && !t.nga) gan(b, t, 'cham', luot, v);
      break;
    case 'danThan':
      for (const t of dich) {
        don(b, u, t, he, ky);
        gan(b, t, 'cham', luot, v);
      }
      break;
    case 'buaThan':
      if (muc) don(b, u, muc, he * (muc.hu.choang || muc.hu.cham ? 2 : 1), ky);
      break;
    case 'chimVangAnh':
      if (muc && don(b, u, muc, he, ky) && !muc.nga) gan(b, muc, 'chayMau', luot, u.danh * LOI_DAI.don * v * u.uy);
      break;
    case 'quaThi':
      if (motTa) {
        for (const x of XAU) go(b, motTa, x);
        hoiMau(b, motTa, motTa.mauMax * v * u.uy);
      }
      break;
    case 'gayThan':
      if (motTa?.nga) dungDay(b, motTa, v);
      else if (motTa) hoiMau(b, motTa, motTa.mauMax * v * u.uy);
      break;
    case 'nonThan':
      for (const t of ta) gan(b, t, 'khien', luot, v);
      break;
    case 'quatTien':
      for (const t of dich) {
        don(b, u, t, he, ky);
        dayLui(b, t, v);
      }
      break;
    case 'giangPhuc':
      for (const t of ta) {
        gan(b, t, 'hang', luot, v);
        hoiMau(b, t, t.mauMax * GIANG_PHUC_HOI * u.uy);
      }
      break;
    case 'khiRong':
      for (const t of ta) gan(b, t, 'hang', luot, v);
      break;
    case 'tramTrung':
      for (const t of ta) hoiMau(b, t, t.mauMax * v * u.uy);
      break;
    case 'mauNghi':
      if (muc) {
        for (const x of XAU) go(b, muc, x);
        gan(b, muc, 'khien', luot, v);
      }
      break;
    default:
      // Đòn thường và các chiêu chỉ gây sát thương: một địch hay cả ba.
      for (const t of trung) don(b, u, t, he, ky);
  }
}

/** Người đã ngã đầu tiên của đội `phe` (không kể Lạc hầu, đợt sau còn ngoài sân). */
function ngaTa(b: LoiTran, phe: 0 | 1): LoiUnit | undefined {
  return b.units.find((t) => t.phe === phe && t.nga && !t.npc && !t.ngoai);
}

/** Người ít máu nhất theo phần máu còn lại. */
const itMauPhan = (ds: LoiUnit[]): LoiUnit | undefined => ds.slice().sort((a, c) => a.mau / a.mauMax - c.mau / c.mauMax || a.cho - c.cho)[0];

/** Gậy thần: `t` đã ngã đứng dậy với `v` phần máu, thanh hành động về 0, hết mọi hiệu ứng. */
function dungDay(b: LoiTran, t: LoiUnit, v: number): void {
  t.nga = false;
  t.mau = Math.max(1, Math.round(t.mauMax * v));
  t.tb = 0;
  t.hu = {};
  t.phuc = false;
  b.sk.push({ t: 'dung', id: t.id });
}

/** Hết lượt của `u`: chiêu bớt một lượt chờ, hiệu ứng bớt một lượt. */
function hetLuot(b: LoiTran, u: LoiUnit): void {
  for (let i = 0; i < u.cd.length; i++) if (u.cd[i] > 0) u.cd[i]--;
  for (const k of HIEU_UNG_LOI) {
    const h = u.hu[k];
    if (h && --h.luot <= 0) go(b, u, k);
  }
}

function thuRa(b: LoiTran, phe: 0 | 1): void {
  const thu = b.thu[phe]!;
  const he = heThu(thu.cap);
  const ta = conSong(b, phe);
  const dich = conSong(b, doiKia(phe));
  const k = thu.kind;
  const trung = k === 'thuRua' ? ta : k === 'thuGa' ? dich.slice().sort((a, c) => a.mau - c.mau || a.cho - c.cho).slice(0, 1) : dich;
  b.sk.push({ t: 'chieu', ai: -1 - phe, chieu: k, muc: trung.map((t) => t.id) });
  const giam = (t: LoiUnit, n: number) => n * (1 - t.giap) * (1 - (t.hu.khien?.v ?? 0));
  if (k === 'thuLac') for (const t of dich) matMau(b, t, giam(t, LOI_THU.thuLac.dmg * he));
  else if (k === 'thuNgua')
    for (const t of dich) {
      matMau(b, t, giam(t, LOI_THU.thuNgua.dmg * he));
      gan(b, t, 'chayMau', LOI_THU.thuNgua.luot, LOI_THU.thuNgua.chay * he);
    }
  else if (k === 'thuGa') for (let i = 0; i < LOI_THU.thuGa.don; i++) for (const t of trung) matMau(b, t, giam(t, LOI_THU.thuGa.dmg * he));
  else if (k === 'thuRua') {
    const v = Math.min(LOI_THU.thuRua.giamMax, LOI_THU.thuRua.giam + (he - 1) * 0.1);
    for (const t of ta) gan(b, t, 'khien', LOI_THU.thuRua.luot, v);
  } else
    for (const t of dich) {
      matMau(b, t, giam(t, LOI_THU.thuRong.dmg * he));
      dayLui(b, t, LOI_THU.thuRong.day);
    }
}

/** Đầu vòng `v` (từ vòng 2): thiên thời đổi sân; hiệu ứng trên Lạc hầu bớt một lượt, mất máu dần thì mất máu. */
function dauVong(b: LoiTran, v: number): void {
  for (const u of b.units) {
    if (!u.npc || u.nga) continue;
    const chay = u.hu.chayMau;
    if (chay) matMau(b, u, chay.v);
    if (!u.nga) hetLuot(b, u);
  }
  if (!b.san) return;
  const T = LOI_KIEU.thienThoi;
  b.sk.push({ t: 'vong', n: v, san: b.san });
  const phe = (p: 0 | 1) => conSong(b, p).filter((u) => !u.npc);
  for (const p of [0, 1] as const) {
    const ds = phe(p);
    if (!ds.length) continue;
    if (b.san === 'trong') {
      const u = itMau(ds)!;
      u.tb = Math.min(1, u.tb + T.trong);
      b.sk.push({ t: 'day', id: u.id });
    } else if (b.san === 'nuoc') for (const u of ds) matMau(b, u, u.mauMax * T.nuoc);
    else if (b.san === 'mua') {
      const u = ds.slice().sort((a, c) => c.mau - a.mau || a.cho - c.cho)[0];
      matMau(b, u, u.mauMax * T.mua);
    } else if (b.san === 'lua') for (const u of ds) if (u.hu.hang) u.hu.hang.luot += T.lua;
  }
}

/**
 * Đẩy trận tới lượt kế: thanh hành động chạy tới khi có người đầy; đầu lượt người mất máu dần thì mất máu, người
 * choáng thì mất lượt. Trả id người (hay −1, −2 là thần thú) đang chờ ra chiêu (`ra`), hay null khi trận đã xong.
 */
export function toiLuot(b: LoiTran): number | null {
  if (b.dang !== null) return b.dang;
  for (;;) {
    if (ketThuc(b)) return null;
    type Ung = { toc: number; lay: () => number; dat: (x: number) => void; id: number };
    const ds: Ung[] = b.units.filter(raLuot).map((u) => ({ id: u.id, toc: tocNay(u), lay: () => u.tb, dat: (x) => (u.tb = x) }));
    b.thu.forEach((t, i) => {
      if (t && conSong(b, i as 0 | 1).length) ds.push({ id: -1 - i, toc: tocThu, lay: () => t.tb, dat: (x) => (t.tb = x) });
    });
    let best = ds[0];
    let dtBest = Infinity;
    for (const x of ds) {
      const dt = Math.max(0, 1 - x.lay()) / x.toc;
      if (dt < dtBest - 1e-9) {
        best = x;
        dtBest = dt;
      }
    }
    for (const x of ds) x.dat(Math.min(1, x.lay() + x.toc * dtBest));
    const vCu = Math.ceil(b.tg - 1e-9);
    b.tg += dtBest;
    if (b.tg >= vongMax(b)) {
      b.kq = 'thua';
      b.sk.push({ t: 'het', kq: 'thua' });
      return null;
    }
    // Sang vòng mới: thiên thời, hiệu ứng trên Lạc hầu (không có lượt riêng nên tính theo vòng).
    const vMoi = Math.ceil(b.tg - 1e-9);
    if (vMoi > vCu) {
      for (let v = Math.max(vCu + 1, 2); v <= vMoi; v++) dauVong(b, v);
      if (ketThuc(b)) return null;
      if (best.id >= 0 && !raLuot(b.units[best.id])) continue;
    }
    best.dat(0);
    if (best.id < 0) {
      b.dang = best.id;
      return b.dang;
    }
    const u = b.units[best.id];
    b.dang = u.id;
    const chay = u.hu.chayMau;
    if (chay) matMau(b, u, chay.v);
    if (u.nga) {
      b.dang = null;
      continue;
    }
    if (u.hu.choang) {
      b.sk.push({ t: 'boLuot', id: u.id });
      hetLuot(b, u);
      b.dang = null;
      continue;
    }
    return b.dang;
  }
}

/**
 * Người đang tới lượt ra chiêu thứ `ci` vào mục tiêu `mucId` (chiêu đánh cả đội thì không cần). Thần thú tới lượt thì
 * gọi không tham số. Sai (chiêu còn chờ, mục tiêu không hợp) thì trả false, trận không đổi.
 */
export function ra(b: LoiTran, ci = 0, mucId?: number): boolean {
  if (b.kq || b.dang === null) return false;
  if (b.dang < 0) {
    thuRa(b, (-1 - b.dang) as 0 | 1);
    b.dang = null;
    ketThuc(b);
    return true;
  }
  const u = b.units[b.dang];
  if (!chieuDuoc(b, u, ci)) return false;
  const c = u.chieu[ci];
  const chon = chonDuoc(b, u, ci);
  const muc = chon.length ? (chon.find((t) => t.id === mucId) ?? null) : null;
  if (chon.length && !muc) return false;
  const anTruoc = !!u.phuc;
  dungChieu(b, u, c, muc);
  if (c !== 'danh' && b.hop) hopKich(b, u, muc);
  // Ra đòn thì lộ diện; đòn mạnh sau ẩn chỉ một lần.
  if (anTruoc && (CHIEU[c].muc === 'dich' || CHIEU[c].muc === 'caDich')) {
    u.phuc = false;
    go(b, u, 'an');
  }
  u.cd[ci] = choCua(c, u.hoi) + (CHIEU[c].cho ? 1 : 0);
  hetLuot(b, u);
  b.dang = null;
  ketThuc(b);
  return true;
}

/**
 * Hợp kích (liên kết cấp 3): `u` vừa ra chiêu riêng thì mỗi bạn cùng liên kết còn đứng (không choáng) đánh theo một đòn
 * thường ×`LIEN_KET_SO.hopKich` vào địch `muc` (chiêu nhắm đồng đội hay cả đội thì vào địch ít máu nhất). Mỗi nhóm một
 * lần mỗi vòng.
 */
function hopKich(b: LoiTran, u: LoiUnit, muc: LoiUnit | null): void {
  const vong = vongNay(b);
  for (const g of b.hop ?? []) {
    if (!g.ids.includes(u.id) || g.vong === vong) continue;
    const ban = g.ids.map((id) => b.units[id]).filter((p) => p.id !== u.id && !p.nga && !p.hu.choang);
    if (!ban.length) continue;
    g.vong = vong;
    for (const p of ban) {
      const dich = conSong(b, doiKia(u.phe));
      const t = muc && muc.phe !== u.phe && !muc.nga ? muc : itMau(dich);
      if (!t) return;
      b.sk.push({ t: 'hop', ai: p.id, muc: t.id, lk: g.lk });
      don(b, p, t, LIEN_KET_SO.hopKich, false);
    }
  }
}

// ---------- Máy tự đánh ----------

const itMau = (ds: LoiUnit[]): LoiUnit | undefined => ds.slice().sort((a, c) => a.mau - c.mau || a.cho - c.cho)[0];
/** Mục tiêu máy nhắm trong `chon`: đội máy nhắm Lạc hầu trước (hộ giá), còn lại người ít máu nhất. */
const nham = (u: LoiUnit, chon: LoiUnit[]): LoiUnit | undefined => (u.phe === 1 ? chon.find((t) => t.npc) : undefined) ?? itMau(chon);

/** Chiêu `ci` có đáng dùng lúc này không; đáng thì trả mục tiêu (null với chiêu cả đội), không thì undefined. */
function nenDung(b: LoiTran, u: LoiUnit, ci: number): LoiUnit | null | undefined {
  if (!chieuDuoc(b, u, ci)) return undefined;
  const c = u.chieu[ci];
  const ta = conSong(b, u.phe);
  const dich = conSong(b, doiKia(u.phe));
  const chon = chonDuoc(b, u, ci);
  switch (c) {
    case 'trongTran':
    case 'giacHo':
    case 'hacDe':
      return ta.some((t) => !t.hu.hang) ? null : undefined;
    case 'loiThe':
      return ta.some((t) => !t.hu.hang || XAU.some((x) => t.hu[x])) ? null : undefined;
    case 'ruaVang':
      return ta.some((t) => !t.hu.khien) ? null : undefined;
    case 'ngayAn':
      return !u.phuc ? null : undefined;
    case 'hieuTrieu':
    case 'namQuoc':
    case 'tramTrung':
      return ta.some((t) => t.mau < t.mauMax * 0.65) ? null : undefined;
    case 'giangPhuc':
    case 'khiRong':
      return ta.some((t) => !t.hu.hang) ? null : undefined;
    case 'nonThan':
      return ta.some((t) => !t.hu.khien) ? null : undefined;
    case 'quaThi':
      return ta.some((t) => t.mau < t.mauMax * 0.65 || XAU.some((x) => t.hu[x])) ? null : undefined;
    case 'gayThan':
      return ngaTa(b, u.phe) || ta.some((t) => t.mau < t.mauMax * 0.6) ? null : undefined;
    case 'mauNghi':
      return chon.find((t) => XAU.some((x) => t.hu[x])) ?? chon.find((t) => t.mau < t.mauMax * 0.5 && !t.hu.khien);
    case 'buaThan':
      return chon.find((t) => t.hu.choang || t.hu.cham) ?? nham(u, chon);
    case 'coLenh':
      return chon.slice().sort((a, x) => x.danh - a.danh || a.cho - x.cho)[0];
    case 'tienPhong':
    case 'mongRong':
      return chon.find((t) => t.hu.khien) ?? itMau(chon);
    case 'trieuRut':
      // Chờ bãi cọc làm giặc chậm đã; bãi cọc còn lâu mới dùng lại được thì cứ đánh.
      return dich.some((t) => t.hu.cham || t.hu.chayMau) || u.cd[1] > 1 ? null : undefined;
    default:
      return CHIEU[c].muc === 'dich' ? nham(u, chon) : null;
  }
}

/** Máy chọn chiêu cho người đang tới lượt: chiêu riêng nào đáng dùng thì dùng, không thì đánh thường người ít máu nhất. */
export function tuChon(b: LoiTran): { chieu: number; muc?: number } {
  const u = b.dang !== null && b.dang >= 0 ? b.units[b.dang] : null;
  if (!u) return { chieu: 0 };
  for (let ci = 1; ci < u.chieu.length; ci++) {
    const m = nenDung(b, u, ci);
    if (m !== undefined) return { chieu: ci, ...(m ? { muc: m.id } : {}) };
  }
  return { chieu: 0, muc: nham(u, mucDuoc(b, u))?.id };
}

/** Cho máy đánh trọn trận (cả hai đội). Trả kết quả. */
export function tuDanhHet(b: LoiTran): 'thang' | 'thua' {
  for (let i = 0; i < 5000 && !b.kq; i++) {
    const ai = toiLuot(b);
    if (ai === null) break;
    if (ai < 0) ra(b);
    else {
      const c = tuChon(b);
      ra(b, c.chieu, c.muc);
    }
  }
  return b.kq ?? 'thua';
}

// ---------- Tầng ----------

export const laMoc = (tang: number): boolean => tang % LOI_DAI.moiChuong === 0;

/** Kiểu trận của tầng (`LOI_KIEU`): theo tầng thứ mấy trong mười tầng của chương. */
export type KieuTang = 'thuong' | 'xaLuan' | 'hoGia' | 'thienThoi' | 'toc' | 'thuTai' | 'trum';
export const KIEU_TANG: KieuTang[] = ['thuong', 'xaLuan', 'hoGia', 'thienThoi', 'toc', 'thuTai', 'trum'];
export function kieuTang(tang: number): KieuTang {
  if (laMoc(tang)) return 'trum';
  const i = ((tang - 1) % LOI_DAI.moiChuong) + 1;
  if (i === LOI_KIEU.xaLuan.i) return 'xaLuan';
  if (i === LOI_KIEU.hoGia.i) return 'hoGia';
  if (i === LOI_KIEU.thienThoi.i) return 'thienThoi';
  if (i === LOI_KIEU.toc.i) return 'toc';
  if (i === LOI_KIEU.thuTai.i && tuongThuTai(tang).length) return 'thuTai';
  return 'thuong';
}
/** Tướng truyền thuyết thử sức ở tầng `tang` (rỗng nếu không phải tầng Thử tài). */
export const tuongThuTai = (tang: number): TuongTtId[] => TUONG_TT_IDS.filter((k) => TT_TANG[k] === tang);
/** Số người mỗi bên ở tầng `tang`: ba, trừ tầng Thử tài (bằng số tướng truyền thuyết thử sức). */
export const soNguoi = (tang: number): number => (kieuTang(tang) === 'thuTai' ? tuongThuTai(tang).length : LOI_DAI.doi);
/** Hệ số máu, sức đánh đội máy thêm theo bậc khó (mỗi tuần qua hết 50 tầng thì lên một bậc). */
export const heBac = (bac: number): number => 1 + LOI_DAI.bacHe * Math.max(0, Math.min(LOI_DAI.bacMax, bac));
export const chuongTang = (tang: number): Chapter => Math.min(5, Math.ceil(tang / LOI_DAI.moiChuong)) as Chapter;

/** Tướng truyện đã có ở mỗi chương (cộng dồn). */
const BONG: Record<Chapter, LoiTuong[]> = {
  1: ['lacTuong', 'giong'],
  2: ['lacTuong', 'giong', 'sonTinh'],
  3: ['giong', 'sonTinh', 'anDuong', 'lacTuong'],
  4: ['sonTinh', 'anDuong', 'caoLo', 'giong', 'lacTuong'],
  5: ['trungTrac', 'trungNhi', 'caoLo', 'anDuong', 'sonTinh', 'giong', 'lacTuong', ...TUONG_DA_IDS],
};
const VO_SI: Record<Chapter, LoiLinh[]> = { 1: ['giao', 'cung'], 2: ['giao', 'cung'], 3: ['cung', 'giao'], 4: ['no', 'giao'], 5: ['no', 'cung'] };

/**
 * Đội máy của tầng `tang`. Tầng mốc: tướng giặc xưa (`LOI_MOC`), người đứng giữa là trùm, từ tầng 20 có thú bóng. Tầng
 * thường: bóng các tướng ta của chương ấy trở về trước (bóng tướng dã ngoại chỉ ở tầng 41–50), tầng đầu mỗi chương có
 * võ sĩ đứng thay. Xa luân chiến: đợt đầu ba võ sĩ, đợt sau là đội thường của tầng. Tốc chiến: đội thường, ít máu hơn,
 * đánh đau hơn.
 */
export function doiTang(tang: number, bac = 0): { doi: LoiSetup[]; thu: { kind: ThanThuId; cap: number } | null } {
  const c = chuongTang(tang);
  const he = (LOI_HE[tang - 1] ?? 1) * heBac(bac);
  const kieu = kieuTang(tang);
  if (kieu === 'thuTai') return { doi: doiThuTai(tang, he), thu: null };
  if (kieu === 'trum') {
    const m = LOI_MOC[c - 1];
    return { doi: m.doi.map((kind, i) => ({ kind, he, ...(i === 1 ? { trum: true } : {}) })), thu: m.thu ? { kind: m.thu, cap: Math.round(tang / 2) } : null };
  }
  const doi = doiThuong(tang, he);
  if (kieu === 'xaLuan') {
    const voSi: LoiSetup[] = [0, 1, 2].map((k) => ({ kind: VO_SI[c][k % 2], he }));
    return { doi: [...voSi, ...doi.map((su) => ({ ...su, dot: 1 }))], thu: null };
  }
  if (kieu === 'toc') return { doi: doi.map((su) => ({ ...su, heMau: LOI_KIEU.toc.mau, heDanh: LOI_KIEU.toc.danh })), thu: null };
  return { doi, thu: null };
}

/** Đội máy tầng Thử tài: chính các tướng truyền thuyết thử sức, theo hệ số tầng. */
function doiThuTai(tang: number, he: number): LoiSetup[] {
  return tuongThuTai(tang).map((kind) => ({ kind, he }));
}

/** Đội thường của tầng `tang` (không phải tầng mốc) với hệ số `he`. */
function doiThuong(tang: number, he: number): LoiSetup[] {
  const c = chuongTang(tang);
  const i = (tang - 1) % LOI_DAI.moiChuong;
  const pool = BONG[c];
  const soTuong = Math.min(pool.length, c === 1 ? (i < 3 ? 1 : 2) : i < 2 ? 2 : 3);
  const doi: LoiSetup[] = [];
  for (let k = 0; k < soTuong; k++) doi.push({ kind: pool[(i + k) % pool.length], he, glow: true });
  for (let k = 0; doi.length < LOI_DAI.doi; k++) doi.push({ kind: VO_SI[c][(i + k) % 2], he });
  // Tướng đứng giữa.
  if (soTuong === 1) doi.unshift(doi.pop()!);
  return doi;
}

// ---------- Phần lưu, vào trận, thưởng ----------

export interface LoiDaiState {
  /** Tầng cao nhất đã qua (0 là chưa qua tầng nào). */
  tang: number;
  /** Đội chọn lần trước. */
  doi: LoiTuong[];
  /** Thần thú chọn mang theo; null là chưa chọn (lấy con đầu đã về). */
  thu: ThanThuId | null;
  tuDanh: boolean;
  nhanh: boolean;
  /** Tuần (`tuanCua`) mà `tang` đang tính; sang tuần khác thì `capNhatTuan` đưa `tang` về 0. Bản lưu cũ chưa có. */
  tuan?: number;
  /** Bậc khó (0 tới `LOI_DAI.bacMax`): mỗi tuần qua hết 50 tầng thì tuần sau lên một bậc. Chưa có là 0. */
  bac?: number;
  /** Tự qua màn: thắng thì tự lên tầng kế với đội cũ (bản lưu cũ chưa có thì coi như tắt). */
  tuQua?: boolean;
  /** Đội chọn lần trước ở tầng Thử tài (một, hai người); chưa có thì lấy người đầu của `doi`. */
  doiThu?: LoiTuong[];
}

export const initialLoiDai = (): LoiDaiState => ({ tang: 0, doi: [], thu: null, tuDanh: false, nhanh: false });

/** Phần lôi đài của bản lưu (chưa có thì tạo). */
export function loiNay(s: GameState): LoiDaiState {
  if (!s.loiDai) s.loiDai = initialLoiDai();
  return s.loiDai;
}

// ---------- Tuần và bậc khó ----------

export const TUAN_MS = 7 * 86_400_000;
/** Lệch cho tuần bắt đầu 0 giờ thứ Hai giờ Việt Nam (UTC+7), máy đặt múi giờ nào cũng như nhau; mốc 0 của `now` là thứ Năm. */
const TUAN_LECH = 7 * 3_600_000 + 3 * 86_400_000;
/** Số thứ tự tuần của thời điểm `now` (mili giây như `Date.now()`). */
export const tuanCua = (now: number): number => Math.floor((now + TUAN_LECH) / TUAN_MS);
/** Còn bao lâu (mili giây) tới lúc lôi đài làm mới. */
export const tuanCon = (now: number): number => (tuanCua(now) + 1) * TUAN_MS - (now + TUAN_LECH);

/** Bậc khó tuần này. */
export const bacLoi = (s: GameState): number => Math.max(0, Math.min(LOI_DAI.bacMax, s.loiDai?.bac ?? 0));

/**
 * Sang tuần mới thì lôi đài làm mới: tầng đã qua về 0 (leo lại, nhận thưởng lại); tuần trước qua hết 50 tầng thì bậc khó
 * lên một. Gọi lúc mở game và định kỳ khi không ở trên đài. Trả về null khi chưa sang tuần; bản lưu cũ chưa ghi tuần thì
 * coi tầng đã qua là của tuần này. Đồng hồ máy lùi lại thì ghi tuần mới mà không làm mới (khỏi kẹt chờ).
 */
export function capNhatTuan(s: GameState, now: number): { bac: number; lenBac: boolean; daQua: number } | null {
  const l = s.loiDai;
  if (!l) return null;
  const tuan = tuanCua(now);
  if (l.tuan === undefined || tuan < l.tuan) {
    l.tuan = tuan;
    return null;
  }
  if (tuan === l.tuan) return null;
  const daQua = l.tang;
  const lenBac = daQua >= LOI_DAI.tang && bacLoi(s) < LOI_DAI.bacMax;
  if (lenBac) l.bac = bacLoi(s) + 1;
  l.tang = 0;
  l.tuan = tuan;
  return { bac: bacLoi(s), lenBac, daQua };
}

/** Các tướng đã về, lên đài được. */
export const tuongLoi = (s: GameState): LoiTuong[] => LOI_TUONG.filter((k) => tuongJoined(s, k));

/** Lôi đài mở khi tướng thứ ba về. */
export const loiDaiMo = (s: GameState): boolean => tuongLoi(s).length >= LOI_DAI.doi;

/** Tầng cao nhất đã mở theo chương đang chơi. */
export const tangMo = (s: GameState): number => Math.min(LOI_DAI.tang, chapterOf(s) * LOI_DAI.moiChuong);

/** Tầng cao nhất đã qua. */
export const tangQua = (s: GameState): number => s.loiDai?.tang ?? 0;

/** Tầng kế phải đánh; null khi đã qua hết tầng đang mở. */
export function tangKe(s: GameState): number | null {
  const t = tangQua(s) + 1;
  return t <= tangMo(s) ? t : null;
}

/**
 * Đội lên đài lúc này: đội người chơi đã chọn (bỏ người chưa về; có thể chưa đủ ba); chưa chọn thì đội gợi ý. Tầng Thử
 * tài (`tang`) lấy đội đã chọn ở Thử tài, thêm người đầu đội thường cho đủ số người của tầng.
 */
export function doiLoi(s: GameState, tang?: number): LoiTuong[] {
  const co = tuongLoi(s);
  const sach = (a: LoiTuong[]) => a.filter((k, i) => co.includes(k) && a.indexOf(k) === i);
  const doi = sach(s.loiDai?.doi ?? []).slice(0, LOI_DAI.doi);
  const goc = doi.length ? doi : doiGoiY(s);
  const n = tang === undefined ? LOI_DAI.doi : soNguoi(tang);
  if (n >= LOI_DAI.doi) return goc;
  const thu = sach(s.loiDai?.doiThu ?? []).slice(0, n);
  return sach([...thu, ...goc, ...co]).slice(0, n);
}

/** Đội gợi ý: ba tướng truyện mới về nhất (chưa đủ thì lấy cả tướng dã ngoại). */
export function doiGoiY(s: GameState): LoiTuong[] {
  const co = tuongLoi(s);
  const truyen = co.filter((k) => !(TUONG_DA_IDS as string[]).includes(k) && !(TUONG_TT_IDS as string[]).includes(k));
  return [...truyen.slice(-LOI_DAI.doi), ...co.filter((k) => !truyen.includes(k))].slice(0, LOI_DAI.doi);
}

/** Chọn đội: một tới ba tướng đã về, không trùng. */
export function datDoiLoi(s: GameState, doi: LoiTuong[]): Result<void> {
  const co = tuongLoi(s);
  if (!doi.length || doi.length > LOI_DAI.doi || doi.some((k, i) => !co.includes(k) || doi.indexOf(k) !== i)) return fail('loiDoiSai');
  loiNay(s).doi = [...doi];
  return ok(undefined);
}

/** Chọn đội tầng Thử tài: một, hai tướng đã về, không trùng (đội thường giữ nguyên). */
export function datDoiThu(s: GameState, doi: LoiTuong[]): Result<void> {
  const co = tuongLoi(s);
  if (!doi.length || doi.length >= LOI_DAI.doi || doi.some((k, i) => !co.includes(k) || doi.indexOf(k) !== i)) return fail('loiDoiSai');
  loiNay(s).doiThu = [...doi];
  return ok(undefined);
}

/** Thần thú mang lên đài: con đã chọn (nếu đã về), không thì con đầu đã về; chưa có thì null. */
export function thuLoi(s: GameState): ThanThuId | null {
  const co = thuCo(s);
  const chon = s.loiDai?.thu;
  return chon && co.includes(chon) ? chon : (co[0] ?? null);
}

export function chonThuLoi(s: GameState, id: ThanThuId): Result<void> {
  if (!thuCo(s).includes(id)) return fail('thuChuaVe');
  loiNay(s).thu = id;
  return ok(undefined);
}

/**
 * Tướng `kind` của người chơi vào trận: chỉ số gốc và đồ đang mặc. Không tính cấp chung dã ngoại (mỗi cấp 3% máu, sức
 * đánh, cấp cao thì một đòn hạ một người, đồ hết nghĩa), huân công, phúc lành, nữ tướng.
 */
export function tuongVao(s: GameState, kind: LoiTuong): LoiSetup {
  const worn = kind === 'lacTuong' ? [] : monDangMac(s, kind);
  const glow =
    kind === 'giong' ? s.giong.ascended : kind === 'sonTinh' ? s.son.won : kind === 'anDuong' ? s.adv.bien : false;
  return { kind, ...(worn.length && kind !== 'lacTuong' ? { do: tinhDo(kind, worn) } : {}), ...(glow ? { glow } : {}) };
}

/** Đánh tầng `tang` được không: lôi đài đã mở, tầng đã mở theo chương, và đã qua tầng trước. */
export function canDanhTang(s: GameState, tang: number): Result {
  if (!loiDaiMo(s)) return fail('loiChuaMo');
  if (!Number.isInteger(tang) || tang < 1 || tang > tangMo(s)) return fail('loiTangKhoa');
  if (tang > tangQua(s) + 1) return fail('loiTangKhoa');
  return ok(undefined);
}

/** Trận tầng `tang` dựng từ đội (có thể chưa đủ ba) và thần thú đang chọn; không ghi gì vào state. Dùng cho lúc xếp đội trên sân. */
export function tranXem(s: GameState, tang: number): LoiTran {
  const thu = thuLoi(s);
  const may = doiTang(tang, bacLoi(s));
  const doi = doiLoi(s, tang);
  // Liên kết tướng: đủ người cùng trong đội thì bật (`lienKet.ts`); đội máy không có liên kết.
  const bat = lienKetBat(s, doi, 'doi');
  const ta = doi.map((k) => {
    const su = tuongVao(s, k);
    const d = gopLk(su.do, chiSoLk(k, bat));
    return d === su.do ? su : { ...su, do: d };
  });
  const b = taoTran(tang, ta, may.doi, thu ? { kind: thu, cap: capThu(s, thu) } : null, may.thu);
  if (bat.length) b.lk = bat.map((x) => x.id);
  const hop = bat
    .filter((x) => x.cap >= LIEN_KET_SO.capPhoi)
    .map((x) => ({ lk: x.id, ids: x.ai.map((k) => doi.indexOf(k as LoiTuong)).filter((i) => i >= 0 && i < b.units.length && b.units[i].phe === 0), vong: 0 }))
    .filter((g) => g.ids.length >= 2);
  if (hop.length) b.hop = hop;
  return b;
}

/** Trận thắng: mỗi liên kết đang bật ở đội ta thêm một thân (một lần mỗi trận, kể cả đánh lại tầng đã qua). */
export function thanLoi(s: GameState, b: LoiTran): ThanGhi[] {
  if (b.kq !== 'thang' || b.daThan || !b.lk?.length) return [];
  b.daThan = true;
  return ghiThan(s, b.lk);
}

/** Mở trận tầng `tang` với đội và thần thú đang chọn. */
export function moTran(s: GameState, tang: number): Result<LoiTran> {
  const check = canDanhTang(s, tang);
  if (!check.ok) return check;
  const doi = doiLoi(s, tang);
  const n = soNguoi(tang);
  if (doi.length < n) return fail('loiDoiSai');
  if (n < LOI_DAI.doi) loiNay(s).doiThu = doi;
  else loiNay(s).doi = doi;
  return ok(tranXem(s, tang));
}

export interface LoiThuong {
  sat: number;
  roi: RoiDo | null;
  /** Thử tài: tướng truyền thuyết vừa về. */
  ve?: TuongTtId[];
}

/** Sắt thưởng của tầng `tang` ở bậc khó `bac`. */
export const satTang = (tang: number, bac = 0): number =>
  Math.round((LOI_DAI.sat[0] + LOI_DAI.sat[1] * tang) * (laMoc(tang) ? LOI_DAI.satMoc : 1) * (1 + LOI_DAI.bacSat * bac));

/**
 * Bộ đồ rơi ở tầng `tang`: bộ của chương; tầng 41–50 thêm bộ của tướng dã ngoại đã về; từ tầng Thử tài của mỗi tướng
 * truyền thuyết đã về thêm bộ của tướng ấy.
 */
function boTang(s: GameState, tang: number, chuong: Chapter): BoDo[] {
  const bo = [...BO_CHUONG[chuong]];
  if (tang > 40) for (const b of BO_DA) if (tuongJoined(s, BO_CUA[b])) bo.push(b);
  for (const b of BO_TT) {
    const k = BO_CUA[b] as TuongTtId;
    if (ttVe(s, k) && tang >= TT_TANG[k]) bo.push(b);
  }
  return bo;
}

/**
 * Thắng tầng Thử tài (kể cả đánh lại tầng đã qua trong tuần): tướng truyền thuyết thử sức ở tầng ấy chưa về thì về.
 * Trả những người vừa về.
 */
export function thuTaiVe(s: GameState, b: LoiTran): TuongTtId[] {
  if (b.kq !== 'thang' || kieuTang(b.tang) !== 'thuTai' || !canDanhTang(s, b.tang).ok) return [];
  const moi = tuongThuTai(b.tang).filter((k) => !ttVe(s, k));
  if (moi.length) (s.truyenThuyet ??= { ve: [] }).ve.push(...moi);
  return moi;
}

/**
 * Trận xong: thắng tầng chưa qua tuần này thì ghi tầng và thưởng (sắt, một món đồ theo luật rơi đồ; cấp đồ không vượt chương đang
 * chơi). Đánh lại tầng đã qua hay thua thì không có gì.
 */
export function xongTran(s: GameState, b: LoiTran): LoiThuong | null {
  const ve = thuTaiVe(s, b);
  if (b.kq !== 'thang' || b.tang !== tangQua(s) + 1 || !canDanhTang(s, b.tang).ok) return ve.length ? { sat: 0, roi: null, ve } : null;
  loiNay(s).tang = b.tang;
  const sat = satTang(b.tang, bacLoi(s));
  gain(s, { sat });
  const chuong = Math.min(chuongTang(b.tang), chapterOf(s)) as Chapter;
  const roi = roiDo(s, laMoc(b.tang) ? 'thuDau' : 'manDau', chuong, undefined, boTang(s, b.tang, chuong));
  return { sat, roi, ...(ve.length ? { ve } : {}) };
}

/** Bản lưu: phần lôi đài đúng dạng. */
export function isLoiDaiState(v: unknown): v is LoiDaiState {
  if (!v || typeof v !== 'object') return false;
  const t = v as Record<string, unknown>;
  if (typeof t.tang !== 'number' || !Number.isInteger(t.tang) || t.tang < 0 || t.tang > LOI_DAI.tang) return false;
  if (!Array.isArray(t.doi) || t.doi.length > LOI_DAI.doi || !t.doi.every((k) => typeof k === 'string' && laLoiTuong(k))) return false;
  if (typeof t.tuDanh !== 'boolean' || typeof t.nhanh !== 'boolean') return false;
  if (t.tuQua !== undefined && typeof t.tuQua !== 'boolean') return false;
  if (t.doiThu !== undefined && (!Array.isArray(t.doiThu) || t.doiThu.length >= LOI_DAI.doi || !t.doiThu.every((k) => typeof k === 'string' && laLoiTuong(k)))) return false;
  if (t.tuan !== undefined && (typeof t.tuan !== 'number' || !Number.isInteger(t.tuan))) return false;
  if (t.bac !== undefined && (typeof t.bac !== 'number' || !Number.isInteger(t.bac) || t.bac < 0 || t.bac > LOI_DAI.bacMax)) return false;
  return t.thu === null || THAN_THU_IDS.includes(t.thu as ThanThuId);
}
