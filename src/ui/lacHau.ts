// Giao diện Sổ Lạc hầu (đợt 5 của bản rà soát; luật ở `game/lacHau.ts`): chữ của từng lời theo khóa trong `hinted`,
// hàng đợi hiện từng lời một trong khung lời Lạc hầu (cạnh cột Dock, trên dòng tin), sổ xem lại mở từ ô Lạc hầu.

import { BAI_HINT } from '../game/campaign';
import type { DaoHint } from '../game/dao';
import type { BuildingType, DaMapId, NuTuongId, ThanThuId } from '../game/defs';
import type { GameState } from '../game/game';
import { huongDanDaMo, type HuongDanId } from '../game/huongDan';
import { DON_HAN_HINT, soLoi } from '../game/lacHau';
import { DA_TREO, OFFLINE_CAP_MS, OFFLINE_RATE } from '../game/defs';
import { daMo } from '../game/daNgoai';
import { khoaLich, lichCua, type LichMuc } from '../game/lich';
import { GANH_HINT } from '../game/vanChuyen';
import { formatClock, formatDuration, vi } from '../text/vi';
import { esc } from './format';
import { icDong, nutNoi, type NutNoi } from './nutNoi';

/** Chữ của lời Lạc hầu có khóa `khoa` (như ghi trong `hinted`); khóa không phải lời Lạc hầu thì `null`. */
export function loiLacHau(khoa: string): string | null {
  const le: Record<string, string> = {
    cayDa: vi.ui.cayDaHint,
    trangBi: vi.trangBi.hint,
    lienKet: vi.lienKet.hint,
    daNgoai: vi.daNgoai.hint,
    loiDai: vi.loiDai.hint,
    [GANH_HINT]: vi.ui.ganhHint,
    [BAI_HINT]: vi.ui.baiChien.hint,
    [DON_HAN_HINT]: vi.benKia.hanHint,
  };
  if (le[khoa]) return le[khoa];
  if (khoa.startsWith('nu:')) return vi.nuTuong.hint[khoa.slice(3) as NuTuongId] ?? null;
  if (khoa.startsWith('dao:')) return vi.bien.hint[khoa.slice(4) as DaoHint] ?? null;
  if (khoa.startsWith('thanThu_')) {
    const thu = khoa.slice(8) as ThanThuId;
    return thu === 'thuLac' ? vi.thanThu.hint : (vi.thanThu.hintVe[thu as Exclude<ThanThuId, 'thuLac'>] ?? null);
  }
  const map = /^daNgoai(\d+)$/.exec(khoa);
  if (map) return vi.daNgoai.hintMap[Number(map[1]) as DaMapId] ?? null;
  return vi.ui.newHint[khoa as BuildingType] ?? null;
}

/** Bỏ lời dẫn "📜 Lạc hầu: …", "Lạc hầu tâu: …" ở đầu câu: khung lời và sổ đã ghi tên Lạc hầu. */
export function gonLoi(text: string): string {
  return text.replace(/^📜 Lạc hầu: /, '').replace(/^Lạc hầu tâu: (.)/, (_, c: string) => c.toUpperCase());
}

/** Khung lời hiện ít nhất chừng này (ms), cộng thêm theo độ dài câu cho kịp đọc, tới trần `DOC_MAX`. */
const DOC_MIN = 7000;
const DOC_MOI_CHU = 45;
const DOC_MAX = 16000;
export const docMs = (text: string): number => Math.min(DOC_MAX, DOC_MIN + text.length * DOC_MOI_CHU);

/** Lời đang hiện trong khung: khóa, thứ tự trong lượt và số lời của lượt ấy (ghi "2/3"). */
export interface LoiDang {
  khoa: string;
  thu: number;
  tong: number;
}

/**
 * Hàng đợi lời Lạc hầu: mỗi lúc hiện một lời, đọc xong (hay chạm Đã rõ) mới tới lời kế. Lúc không rảnh (đang đánh,
 * đang chỉ tay, có bảng, hộp thoại che) thì lời đang hiện tạm ẩn, đồng hồ đọc đứng lại. Không dùng DOM, để test.
 */
export class HangLoi {
  private hang: string[] = [];
  private dang: string | null = null;
  /** Thời gian đọc còn lại của lời đang hiện (ms). */
  private con = 0;
  /** Số lời đã hiện trong lượt này (lượt hết khi hàng trống). */
  private daHien = 0;
  /**
   * Gọi đúng lúc một lời bắt đầu hiện: `main.ts` mới ghi lời ấy vào `hinted` lúc này, để tải lại game khi lời còn chờ
   * thì lời vẫn được nói lần sau.
   */
  hien: ((khoa: string) => void) | null = null;

  /** Thêm lời vào hàng; khóa không có chữ (không phải lời Lạc hầu) thì bỏ qua, khỏi hiện khung trống. */
  them(khoa: string): void {
    if (!loiLacHau(khoa)) return;
    if (khoa !== this.dang && !this.hang.includes(khoa)) this.hang.push(khoa);
  }

  /** Lời đang chờ hiện, kể cả lời đang hiện. */
  get conLai(): number {
    return this.hang.length + (this.dang ? 1 : 0);
  }

  /** Mỗi khung: `dt` ms đã trôi, `ranh` là lúc được nói. Trả lời đang hiện (`null` khi không có hay không rảnh). */
  buoc(dt: number, ranh: boolean): LoiDang | null {
    if (!ranh) return null;
    if (this.dang) {
      this.con -= dt;
      if (this.con <= 0) this.dang = null;
    }
    if (!this.dang) {
      const k = this.hang.shift();
      if (!k) {
        this.daHien = 0;
        return null;
      }
      this.dang = k;
      this.daHien++;
      this.con = docMs(gonLoi(loiLacHau(k) ?? ''));
      this.hien?.(k);
    }
    return { khoa: this.dang, thu: this.daHien, tong: this.daHien + this.hang.length };
  }

  /** Chạm Đã rõ: thôi lời đang hiện, lần `buoc` sau tới lời kế. */
  xong(): void {
    this.dang = null;
    if (!this.hang.length) this.daHien = 0;
  }

  /** Bỏ cả hàng (thay bản lưu: lời chờ là của bản cũ). */
  bo(): void {
    this.hang = [];
    this.dang = null;
    this.daHien = 0;
  }
}

/** Khung lời Lạc hầu đang nói (`hud.ts` đặt cạnh cột Dock, trên dòng tin). */
export function loiTheHtml(l: LoiDang): string {
  const text = gonLoi(loiLacHau(l.khoa) ?? '');
  return `<div class="lh-the">
    <div class="lh-dau"><span class="lh-ic">${nutNoi('lacHau')}</span><b>${vi.lacHau.ten}</b>${l.tong > 1 ? `<small>${l.thu}/${l.tong}</small>` : ''}</div>
    <p>${esc(text)}</p>
    <div class="lh-nut">
      <button class="btn small ghost" data-act="openSoLacHau">${icDong('lacHau')}${vi.lacHau.so}</button>
      <button class="btn small bronze" data-act="lacHauXong">${l.tong > l.thu ? vi.lacHau.tiep : vi.lacHau.daRo}</button>
    </div></div>`;
}

/** Nút mở Sổ Lạc hầu ở thẻ Lạc hầu (ô bật trên Dock); sổ trống, chưa có hướng dẫn, chưa có đồng hồ nào thì không hiện. */
export function soNutHtml(s: GameState): string {
  const n = soLoi(s).filter((k) => loiLacHau(k)).length;
  if (!n && !huongDanDaMo(s).length && !lichCua(s, Date.now()).length) return '';
  return `<div class="so-hd"><button class="btn small ghost" data-act="openSoLacHau">${icDong('lacHau')}${vi.lacHau.soNut(n)}</button></div>`;
}

/** Biểu tượng đồng của mỗi mục hướng dẫn chỉ tay: cùng hình với nút của việc ấy (`docs/thiet-ke.md` mục Thuật ngữ và biểu tượng). */
const HD_HINH: Record<HuongDanId, NutNoi> = {
  phoBan: 'phoBan',
  trangBi: 'tuong',
  daNgoai: 'daNgoai',
  thuThach: 'huan',
  thanThu: 'thanThu',
  loiDai: 'loiDai',
  dauThanh: 'dauThanh',
  mauKinhDo: 'xayDung',
  benKia: 'benKia',
  congDe: 'cong',
  tet: 'tet',
  binhKhi: 'ren',
  dongDao: 'donDao',
  vietNam: 'vietNam',
};

/** Bảng Sổ Lạc hầu: các lời đã tâu, mới nhất trước, rồi các mục hướng dẫn chỉ tay xem lại được. */
/** Thẻ của Sổ Lạc hầu. */
export type SoThe = 'loi' | 'lich';

/** Sổ Lạc hầu: thẻ Lời tâu (lời đã tâu, hướng dẫn chỉ tay) và thẻ Lịch (đồng hồ đang chạy). */
export function soLacHauHtml(s: GameState, the: SoThe = 'loi', now = Date.now()): string {
  const chip = (id: SoThe, ten: string) =>
    `<button class="tr-chip ${id === the ? 'on' : ''}" data-act="soThe" data-the="${id}" aria-pressed="${id === the}"><b>${ten}</b></button>`;
  const chips = `<div class="tr-chips">${chip('loi', vi.lacHau.theLoi)}${chip('lich', vi.lacHau.theLich)}</div>`;
  return chips + (the === 'lich' ? lichHtml(s, now) : loiHtml(s));
}

function loiHtml(s: GameState): string {
  const hd = huongDanDaMo(s);
  const xem = hd.length
    ? `<div class="lh-so-hd"><b>${vi.huongDan.so}</b><div>${hd.map((id) => `<button class="btn small ghost" data-act="xemHuongDan" data-id="${id}">${icDong(HD_HINH[id])}${vi.huongDan.ten[id]}</button>`).join('')}</div></div>`
    : '';
  const loi = soLoi(s)
    .map((k) => loiLacHau(k))
    .filter((t): t is string => !!t)
    .map((t) => `<li>${esc(gonLoi(t))}</li>`)
    .join('');
  return `<p class="muted">${vi.lacHau.soMo}</p>${loi ? `<ol class="lh-so">${loi}</ol>` : `<p class="muted">${vi.lacHau.soTrong}</p>`}${xem}`;
}

/** Tên dòng Lịch theo trạng thái (đổi chữ thì bảng dựng lại; số đếm ngược điền tại chỗ ở `fillLich`). */
function tenLich(m: LichMuc): string {
  const L = vi.lacHau.lich;
  const foe = m.foe ? (L.foe[m.foe] ?? '') : '';
  switch (m.id) {
    case 'giac':
      return m.trang === 'dang' ? L.giacDang(foe) : m.foe ? L.giacSap(foe) : L.giac;
    case 'thuyen':
      return m.trang === 'dang' ? L.thuyenDang : L.thuyen;
    case 'tet':
      return m.trang === 'dang' ? L.tetDang : L.tet;
    case 'bua':
      return m.trang === 'san' ? L.buaDay : L.bua;
    case 'boss':
      return m.trang === 'san' ? L.bossCo(m.map ?? 1) : L.boss(m.map ?? 1);
    case 'dao':
      return L.dao(m.dao ? vi.bien.quanDao[m.dao].name : '');
    case 'loi':
      return L.loi;
    case 'giacChung':
      return m.trang === 'dang' ? L.giacChungDang : L.giacChung;
    case 'yeu':
      return m.trang === 'dang' ? L.yeuDang : L.yeu;
    case 'ky':
      return L.ky;
    case 'chuc':
      return L.chuc;
  }
}

/** Số đếm ngược của một dòng: đồng hồ chơi kiểu 12:34; giờ thật dài thì ghi ngày, giờ. */
export function conLich(m: LichMuc): string {
  const L = vi.lacHau.lich;
  if (m.trang === 'san') return m.id === 'bua' ? L.day : L.coSan;
  if (m.id === 'giac' && m.trang === 'dang') return L.dangDanh;
  if (m.gio === 'that' && m.con >= 86_400_000) return L.ngay(Math.floor(m.con / 86_400_000), Math.floor((m.con % 86_400_000) / 3_600_000));
  if (m.gio === 'that' && m.con >= 3_600_000) return formatDuration(m.con);
  return formatClock(m.con);
}

/** Thẻ Lịch: đồng hồ chơi, giờ thật, rồi luật lúc vắng. Số để trống, `fillLich` điền. */
function lichHtml(s: GameState, now: number): string {
  const L = vi.lacHau.lich;
  const ds = lichCua(s, now);
  const dong = (m: LichMuc) => `<div class="stat lich-dong"><span>${tenLich(m)}</span><b data-lich="${khoaLich(m)}"></b></div>`;
  const nhom = (gio: LichMuc['gio'], ten: string) => {
    const x = ds.filter((m) => m.gio === gio);
    return x.length ? `<h3>${ten}</h3>${x.map(dong).join('')}` : '';
  };
  const vang = [L.vangLam(Math.round(OFFLINE_RATE * 100), OFFLINE_CAP_MS / 3_600_000), L.vangXay, ...(daMo(s) ? [L.vangTreo(DA_TREO.tran / 3_600_000)] : []), L.vangKhac];
  return `<p class="muted">${L.mo}</p>${ds.length ? nhom('choi', L.choi) + nhom('that', L.that) : `<p class="muted">${L.trong}</p>`}<h3>${L.vang}</h3><ul class="lich-vang">${vang.map((t) => `<li>${t}</li>`).join('')}</ul>`;
}

/** Điền số đếm ngược vào thẻ Lịch đang mở (gọi mỗi lần làm mới bảng, không dựng lại bảng). */
export function fillLich(root: HTMLElement, s: GameState, now = Date.now()): void {
  const o = root.querySelectorAll<HTMLElement>('[data-lich]');
  if (!o.length) return;
  const theo = new Map(lichCua(s, now).map((m) => [khoaLich(m), m]));
  for (const el of o) {
    const m = theo.get(el.dataset.lich ?? '');
    const t = m ? conLich(m) : '';
    if (el.textContent !== t) el.textContent = t;
  }
}
