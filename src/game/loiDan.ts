// Lời dân trò chuyện ở kinh đô: hoàn cảnh nào đang có, chọn câu cho một người dân nói (`ui/loiDan.ts` vẽ bong bóng).
// Chỉ để nhìn như ngày đêm (`ngayDem.ts`): không luật nào đọc tới, bản lưu không đổi. Ngân hàng lời ở `text/loiDan.ts`.

import { LOI_LUC, LOI_NGHE, type ChoDan, type HoanCanh, type LoiMuc, type NhomDan } from '../text/loiDan';
import { isStarving, type GameState } from './game';
import { chapterOf } from './manVao';
import { buoiLuc } from './ngayDem';
import { tetOpen } from './tet';

/** Hoàn cảnh gấp: có thì phần lớn lời nói về nó. */
export const HOAN_GAP: readonly HoanCanh[] = ['giacAn', 'giacTrieu', 'giacHan', 'lu', 'yeu', 'doi'];
/** Hoàn cảnh thường: buổi trong ngày, Tết, vừa đánh xong. */
export const HOAN_THUONG: readonly HoanCanh[] = ['rang', 'chieu', 'dem', 'tet', 'thang', 'thua'];
export const HOAN_CHUONG: readonly HoanCanh[] = ['c1', 'c2', 'c3', 'c4', 'c5'];

/** Phần lời lấy từ hoàn cảnh gấp, hoàn cảnh thường, chương truyện (khi hoàn cảnh ấy đang có); còn lại là lời theo nghề. */
export const LOI_DAN = {
  gap: 0.7,
  thuong: 0.4,
  chuong: 0.2,
  /** Có người đáp thì chừng này phần là đối đáp, còn lại câu lẻ. */
  doi: 0.65,
  /** Không nói lại các câu vừa nói gần đây. */
  gan: 16,
  /**
   * Trận xong mà đồng hồ chơi đã trôi quá chừng này mili giây kể từ lần cuối thấy trận đang đánh (vòng lặp đuổi kịp
   * sau khi ẩn thẻ trình duyệt) thì không tính là vừa đánh xong. Khung thường cách nhau vài chục mili giây.
   */
  tranKe: 2000,
} as const;

export interface HoanOpts {
  /** Cài đặt Ngày đêm đang bật (tắt thì trời luôn ban ngày, không nói chuyện đêm). */
  ngayDem: boolean;
  /** Vừa đánh xong một đợt giặc (giao diện nhớ, không lưu). */
  sauTran?: 'thang' | 'thua' | null;
}

/** Các hoàn cảnh đang có. */
export function hoanCanh(s: GameState, o: HoanOpts): HoanCanh[] {
  const out: HoanCanh[] = [];
  if (o.ngayDem) {
    const b = buoiLuc(s.clock);
    if (b !== 'ngay') out.push(b);
  }
  if (tetOpen(s)) out.push('tet');
  if (s.raid.phase === 'warning') {
    const f = s.raid.foe;
    if (f === 'an') out.push('giacAn');
    else if (f === 'trieu' || f === 'thuyBinh') out.push('giacTrieu');
    else if (f === 'han' || f === 'thuyHan') out.push('giacHan');
    else if (f === 'thuy') out.push('lu');
    else if (f === 'yeu') out.push('yeu');
  }
  if (isStarving(s)) out.push('doi');
  if (o.sauTran) out.push(o.sauTran);
  out.push(`c${chapterOf(s)}` as HoanCanh);
  return out;
}

/**
 * Mốc để biết vừa đánh xong: nhớ chính đối tượng state, số đợt, số đợt giữ được, và đồng hồ chơi lúc thấy trận đang
 * đánh lần cuối (`null`: chưa thấy trong đợt này).
 */
export interface MocTran {
  s: GameState;
  wave: number;
  giu: number;
  thay: number | null;
}

/** Số đợt giặc, lũ, yêu tinh đã giữ được. */
const giuDuoc = (s: GameState): number => {
  const r = s.raid;
  return r.won + r.floodsHeld + r.nightsHeld + r.trieuHeld + r.thuyBinhHeld + r.hanHeld + r.thuyHanHeld;
};

/**
 * Xét mỗi khung xem vừa đánh xong một đợt chưa: cùng một state (tải bản lưu, chơi lại là state mới), đã thấy trận
 * đang đánh, rồi số đợt tăng mà đồng hồ chơi mới trôi không quá `LOI_DAN.tranKe` kể từ lúc ấy. Thắng nếu số đợt giữ
 * được tăng theo. Số đợt tăng mà không thấy trận (vừa tải bản lưu, trận lúc vắng) hay đồng hồ đã nhảy (quay lại sau
 * khi ẩn thẻ) thì chỉ ghi mốc mới.
 */
export function xemTran(truoc: MocTran | null, s: GameState): { moc: MocTran; kq: 'thang' | 'thua' | null } {
  const r = s.raid;
  const thay = r.phase === 'battle' ? s.clock : null;
  if (truoc && truoc.s === s && r.wave === truoc.wave) {
    return { moc: thay === null ? truoc : { ...truoc, thay }, kq: null };
  }
  const giu = giuDuoc(s);
  const xong = truoc !== null && truoc.s === s && truoc.thay !== null && r.wave > truoc.wave && s.clock - truoc.thay <= LOI_DAN.tranKe;
  return { moc: { s, wave: r.wave, giu, thay }, kq: xong ? (giu > truoc.giu ? 'thang' : 'thua') : null };
}

export interface LoiChon {
  /** Mã câu: nhóm hay hoàn cảnh, rồi số thứ tự (`nong:3`, `tet:0`). */
  id: string;
  a: string;
  b?: string;
}

export interface ChonOpts {
  /** Nhóm của người đáp; không có ai đáp thì chỉ ra câu lẻ. */
  ban?: NhomDan;
  /** Mã các câu vừa nói, tránh nói lại. */
  gan?: readonly string[];
  rand?: () => number;
}

interface Ung {
  id: string;
  m: LoiMuc;
}

/** Câu nói được: đúng chỗ, đúng nhóm, đúng đoạn truyện đã xem; đối đáp thì phải có người đáp hợp. */
function hop(m: LoiMuc, nhom: NhomDan, cho: ChoDan, s: GameState, ban: NhomDan | undefined, theoNghe: boolean): boolean {
  if (m.o && !m.o.includes(cho)) return false;
  if (m.nghe && !m.nghe.includes(nhom)) return false;
  if (m.sau && !s.story.seen.includes(m.sau)) return false;
  if (m.truoc && s.story.seen.includes(m.truoc)) return false;
  if (m.foe && !(s.raid.phase === 'warning' && m.foe.includes(s.raid.foe))) return false;
  if (m.b !== undefined) {
    if (!ban) return false;
    const duoc = m.ban ?? (theoNghe ? [nhom] : null);
    if (duoc && !duoc.includes(ban)) return false;
  }
  return true;
}

function ungCua(kho: string, list: readonly LoiMuc[], nhom: NhomDan, cho: ChoDan, s: GameState, ban: NhomDan | undefined, theoNghe: boolean): Ung[] {
  const out: Ung[] = [];
  list.forEach((m, i) => {
    if (hop(m, nhom, cho, s, ban, theoNghe)) out.push({ id: `${kho}:${i}`, m });
  });
  return out;
}

const boc = <T>(a: readonly T[], rand: () => number): T => a[Math.min(a.length - 1, Math.floor(rand() * a.length))];

/** Từ các câu ứng viên: tránh câu vừa nói, có người đáp thì nghiêng về đối đáp. Hết câu mới thì cho nói lại. */
function chonTrong(ung: Ung[], ban: NhomDan | undefined, gan: readonly string[], rand: () => number): Ung | null {
  if (!ung.length) return null;
  const moi = ung.filter((u) => !gan.includes(u.id));
  const nguon = moi.length ? moi : ung;
  const doi = nguon.filter((u) => u.m.b !== undefined);
  const le = nguon.filter((u) => u.m.b === undefined);
  if (ban && doi.length && (!le.length || rand() < LOI_DAN.doi)) return boc(doi, rand);
  return le.length ? boc(le, rand) : boc(doi, rand);
}

/**
 * Câu cho người nhóm `nhom` đứng ở chỗ `cho` nói, trong các hoàn cảnh `ctx` (`hoanCanh`). Hoàn cảnh gấp đang có thì
 * `LOI_DAN.gap` phần là lời về nó, còn lại lời theo nghề (không xen lời hoàn cảnh thường, chương truyện). Không có
 * hoàn cảnh gấp thì `LOI_DAN.thuong` phần là lời hoàn cảnh thường; phần còn lại thì `LOI_DAN.chuong` là lời chương
 * truyện, còn lại lời theo nghề. Nhóm được chọn hết câu hợp thì lấy nhóm khác. Không câu nào hợp thì null.
 */
export function chonLoi(nhom: NhomDan, cho: ChoDan, ctx: readonly HoanCanh[], s: GameState, o: ChonOpts = {}): LoiChon | null {
  const rand = o.rand ?? Math.random;
  const gan = o.gan ?? [];
  const { ban } = o;
  const luc = (ds: readonly HoanCanh[]) => ds.filter((h) => ctx.includes(h)).flatMap((h) => ungCua(h, LOI_LUC[h], nhom, cho, s, ban, false));
  const nghe = ungCua(nhom, LOI_NGHE[nhom], nhom, cho, s, ban, true);
  const thu: Ung[][] = [];
  const gap = luc(HOAN_GAP);
  const thuong = luc(HOAN_THUONG);
  const chuong = luc(HOAN_CHUONG);
  if (gap.length) {
    if (rand() < LOI_DAN.gap) thu.push(gap);
  } else if (thuong.length && rand() < LOI_DAN.thuong) thu.push(thuong);
  else if (chuong.length && rand() < LOI_DAN.chuong) thu.push(chuong);
  thu.push(nghe, gap, thuong, chuong);
  for (const ung of thu) {
    const u = chonTrong(ung, ban, gan, rand);
    if (u) return { id: u.id, a: u.m.a, b: u.m.b };
  }
  return null;
}

/** Câu theo mã (`nong:1`, `tet:0`), cho chụp thử (`window.__debug.loiDan`). */
export function loiTheoId(id: string): LoiChon | null {
  const [kho, so] = id.split(':');
  const list: readonly LoiMuc[] | undefined = Object.hasOwn(LOI_NGHE, kho)
    ? LOI_NGHE[kho as NhomDan]
    : Object.hasOwn(LOI_LUC, kho)
      ? LOI_LUC[kho as HoanCanh]
      : undefined;
  const m = list?.[Number(so)];
  return m ? { id, a: m.a, b: m.b } : null;
}

/** Bong bóng một câu hiện chừng này giây: câu dài đọc lâu hơn. */
export function thoiGianNoi(text: string): number {
  return Math.min(Math.max(1.8 + 0.055 * [...text].length, 2.6), 5);
}
