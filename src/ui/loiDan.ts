// Bong bóng lời dân trò chuyện ở kinh đô: cứ chừng 7–13 giây một người dân trong khung nhìn nói một câu, hay có người
// cùng chỗ (hoặc đứng gần) đáp lại; chạm vào người dân thì người ấy nói ngay. Chỉ để nhìn: chọn lời ở `game/loiDan.ts`,
// ngân hàng lời ở `text/loiDan.ts`, chỗ đầu người dân trên màn hình ở `World.danThay`, `danDiem`.

import type { GameState } from '../game/game';
import { LOI_DAN, chonLoi, hoanCanh, loiTheoId, thoiGianNoi, xemTran, type LoiChon, type MocTran } from '../game/loiDan';
import type { Job } from '../render/people';
import type { DanThay } from '../render/world';
import type { ChoDan, NhomDan } from '../text/loiDan';

/** Phần cảnh lời dân cần (World). */
export interface DanNguon {
  danThay(): DanThay[];
  danDiem(ref: string): { x: number; y: number } | null;
  /** Người ấy bị công trình che mất thân. */
  danKhuat(ref: string): boolean;
  readonly ngayDemOn: boolean;
}

/** Phần màn hình còn thấy kinh đô (không bị dải tài nguyên, Dock, dòng tin che). */
export interface Vung {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const NHOM_NGHE: Record<Job, NhomDan> = {
  nong: 'nong',
  buon: 'buon',
  thoDa: 'thoDa',
  thoRen: 'thoRen',
  giuKho: 'giuKho',
  phuNu: 'phuNu',
  lacHau: 'lacHau',
  linhGac: 'linhGac',
  thoXe: 'moc',
  thoMoc: 'moc',
  nguDan: 'nguDan',
  langY: 'thuoc',
  haiThuoc: 'thuoc',
};

/** Nhóm lời của người dân: thợ trên giàn giáo và ở nhà thợ hồ là thợ xây, còn lại theo nghề. */
export function nhomCua(job: Job, cho: ChoDan): NhomDan {
  return cho === 'xay' || cho === 'thoHo' ? 'xay' : NHOM_NGHE[job];
}

/** Nhịp nói (giây) và tầm tìm người đáp, chỗ chạm (điểm ảnh). */
export const NHIP_DAN = {
  /** Cuộc trò chuyện đầu sau khi vào kinh đô. */
  dau: 5,
  /** Giữa hai cuộc trò chuyện: từ `nghi` tới `nghi + nghiThem`. */
  nghi: 7,
  nghiThem: 6,
  /** Câu đáp hiện sớm hơn lúc câu trước tắt chừng này; câu trước còn lại chừng này sau khi câu đáp hiện. */
  dapSom: 0.2,
  conLai: 1,
  /** Người đứng gần (trên màn hình) đáp được. */
  ganDap: 110,
  /** Bốc người nói, xét người đáp tối đa chừng này người (mỗi người một tia xét bị che). */
  thu: 4,
  /** Chạm cách đầu người dân chừng này thì người ấy nói; hai lần chạm cách nhau ít nhất `chamNghi` giây. */
  cham: 30,
  chamNghi: 1.5,
  /** Vừa đánh xong thì dân nói chuyện trận chừng này (đồng hồ chơi). */
  sauTranMs: 120_000,
  hien: 0.25,
  tat: 0.3,
} as const;

interface Bong {
  ref: string;
  text: string;
  tu: number;
  den: number;
  el: HTMLElement | null;
  w: number;
  h: number;
}

/**
 * Cuộc trò chuyện đang dò: dân đang thấy, trọng số bốc người nói (bốc rồi thì 0), người nói đã chọn, người đáp còn
 * phải xét, người đáp đã chốt (`undefined`: còn dò, `null`: không ai đáp).
 */
interface Dang {
  all: Diem[];
  w: number[];
  boc: number;
  a: Diem | null;
  thu: Diem[];
  ban?: Diem | null;
}

interface Diem {
  d: DanThay;
  p: { x: number; y: number };
}

const LOI_DAN_KEY = 'thoi-dai-van-lang/loi-dan';

/** Cài đặt Lời dân, lưu từng máy; mặc định bật. */
export function loiDanBat(): boolean {
  try {
    return localStorage.getItem(LOI_DAN_KEY) !== 'tat';
  } catch {
    return true;
  }
}

export function luuLoiDan(on: boolean): void {
  try {
    localStorage.setItem(LOI_DAN_KEY, on ? 'bat' : 'tat');
  } catch {
    // Không lưu được thì lần sau lời dân bật như mặc định.
  }
}

const trong = (v: Vung, p: { x: number; y: number }, le: number) => p.x > v.left + le && p.x < v.right - le && p.y > v.top + le && p.y < v.bottom - le;

export class LoiDan {
  private bongs: Bong[] = [];
  private t = 0;
  private cho: number = NHIP_DAN.dau;
  private gan: string[] = [];
  private chamLuc = -99;
  private tran: MocTran | null = null;
  /** Khung vừa rồi phải im (`update`): chạm người dân cũng không nói. */
  private imLang = true;
  /** Cuộc trò chuyện đang dò người nói, người đáp (`buocDo`): mỗi khung một tia xét người bị che. */
  private dang: Dang | null = null;
  private sauTran: { kq: 'thang' | 'thua'; den: number } | null = null;
  private bat = loiDanBat();
  private readonly nhe = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(private readonly root: HTMLElement) {}

  /** Bật, tắt (Cài đặt); tắt thì xóa bong bóng đang hiện. */
  setBat(on: boolean): void {
    this.bat = on;
    luuLoiDan(on);
    if (!on) this.tat();
  }

  /**
   * Mỗi khung: tới lúc thì cho một người nói, đặt bong bóng theo chỗ đầu người nói. `vung` null (đang mở bảng, đang
   * đặt công trình) hay `im` (bãi chiến, Đấu thành, có trận, thu nhỏ quá, giao diện che kín) thì im, ẩn hết bong bóng.
   */
  update(state: GameState, nguon: DanNguon, vung: Vung | null, dt: number, im: boolean): void {
    this.t += dt;
    this.xetTran(state);
    this.imLang = im || !vung || !this.bat;
    if (this.imLang || !vung) {
      this.tat();
      this.cho = Math.max(this.cho, 3);
      return;
    }
    if (!this.bongs.length) {
      this.cho -= dt;
      if (this.cho <= 0) this.buocDo(state, nguon, vung);
    }
    this.dat(nguon, vung);
  }

  /**
   * Chạm ở (x, y): có người dân ngay đó thì người ấy nói luôn (cắt cuộc đang nói; không có câu nào hợp thì để yên).
   * Đang phải im (`update`) thì không làm gì.
   */
  cham(x: number, y: number, state: GameState, nguon: DanNguon): boolean {
    if (this.imLang || this.t - this.chamLuc < NHIP_DAN.chamNghi) return false;
    let best: Diem | null = null;
    let bd = Infinity;
    for (const d of nguon.danThay()) {
      const p = nguon.danDiem(d.ref);
      if (!p) continue;
      // Đầu ở trên điểm đặt bong bóng, thân kéo xuống dưới: chạm vào đâu trên người cũng được.
      const dx = Math.abs(p.x - x);
      const dy = y - p.y;
      if (dx > NHIP_DAN.cham || dy < -NHIP_DAN.cham || dy > NHIP_DAN.cham * 2) continue;
      const k = dx + Math.abs(dy - NHIP_DAN.cham / 2);
      if (k < bd) {
        bd = k;
        best = { d, p };
      }
    }
    if (!best || nguon.danKhuat(best.d.ref)) return false;
    if (!this.noi(state, nguon, best, this.banCua(best, this.diem(nguon, null), nguon))) return false;
    this.chamLuc = this.t;
    return true;
  }

  /**
   * Cho người ở công trình `bId` (không ghi thì người đầu tiên đang thấy) nói ngay câu `id` (`nong:1`, `tet:0`; không ghi
   * thì chọn như thường), hai câu đối đáp cùng hiện và đứng lâu cho kịp chụp (`window.__debug.loiDan`).
   */
  ep(state: GameState, nguon: DanNguon, bId?: number, id?: string): string | null {
    const all = this.diem(nguon, null);
    const a = all.find((x) => (bId === undefined || x.d.bId === bId) && !nguon.danKhuat(x.d.ref));
    if (!a) return null;
    const ban = this.banCua(a, all, nguon);
    const loi = id ? loiTheoId(id) : this.chon(state, nguon, a, ban);
    if (!loi) return null;
    this.tat();
    this.lich(a.d.ref, loi, ban?.d.ref, true);
    return loi.id;
  }

  /** Cuộc trò chuyện sau bắt đầu ngay khung tới (chụp thử nhịp thật: `window.__debug.loiDanNgay`). */
  choNgay(): void {
    this.cho = 0;
  }

  /** Xóa mọi bong bóng đang hiện, bỏ lượt dò dở, chờ cuộc sau. */
  private tat(): void {
    this.dang = null;
    if (!this.bongs.length) return;
    for (const b of this.bongs) b.el?.remove();
    this.bongs = [];
    this.cho = NHIP_DAN.nghi + Math.random() * NHIP_DAN.nghiThem;
  }

  /** Vừa đánh xong một đợt thì dân nói chuyện thắng, thua một lúc (`xemTran`; tải bản lưu không tính). Không lưu. */
  private xetTran(state: GameState): void {
    const { moc, kq } = xemTran(this.tran, state);
    this.tran = moc;
    if (kq) this.sauTran = { kq, den: state.clock + NHIP_DAN.sauTranMs };
  }

  /** Dân đang thấy kèm điểm trên đầu, trong vùng `vung` (null: cả màn hình). */
  private diem(nguon: DanNguon, vung: Vung | null): Diem[] {
    const out: Diem[] = [];
    for (const d of nguon.danThay()) {
      const p = nguon.danDiem(d.ref);
      if (p && (!vung || trong(vung, p, 30))) out.push({ d, p });
    }
    return out;
  }

  /**
   * Người có thể đáp, theo thứ tự xét: cùng công trình cùng nhóm, rồi cùng công trình, rồi đứng gần cùng nhóm, rồi
   * đứng gần; chỉ vài người đầu (mỗi người một tia xét bị che).
   */
  private banThu(a: Diem, all: Diem[]): Diem[] {
    const na = nhomCua(a.d.job, a.d.cho);
    const khac = all.filter((x) => x.d.ref !== a.d.ref);
    const cung = khac.filter((x) => x.d.bId === a.d.bId && x.d.cho === a.d.cho);
    const xao = (ds: Diem[]) => ds.map((x) => ({ x, k: Math.random() })).sort((p, q) => p.k - q.k).map((p) => p.x);
    const kc = (x: Diem) => Math.hypot(x.p.x - a.p.x, x.p.y - a.p.y);
    const gan = khac.filter((x) => kc(x) < NHIP_DAN.ganDap).sort((x, y) => kc(x) - kc(y));
    const cungNhom = (x: Diem) => nhomCua(x.d.job, x.d.cho) === na;
    const thu = [...xao(cung.filter(cungNhom)), ...xao(cung.filter((x) => !cungNhom(x))), ...gan.filter(cungNhom), ...gan.filter((x) => !cungNhom(x))];
    return [...new Map(thu.map((x) => [x.d.ref, x])).values()].slice(0, NHIP_DAN.thu);
  }

  /** Người đáp đầu tiên không bị công trình che (xét hết trong một lần: chạm, chụp thử). */
  private banCua(a: Diem, all: Diem[], nguon: DanNguon): Diem | null {
    return this.banThu(a, all).find((x) => !nguon.danKhuat(x.d.ref)) ?? null;
  }

  /**
   * Hết giờ chờ: dò người nói (bốc theo trọng số, nghiêng về người gần giữa phần màn hình còn thấy) rồi người đáp. Mỗi
   * khung chỉ bắn một tia xét người bị che (`danKhuat` tốn chừng nửa mili giây ở kinh đô lớn) cho khỏi giật; cuộc trò
   * chuyện chậm vài khung, không ai thấy. Người bị che thì bốc lại, tối đa vài lần. Dò người đáp xong thì khung chốt
   * xét lại người nói (người đi gánh có thể vừa khuất sau mái nhà), rồi mới nói.
   */
  private buocDo(state: GameState, nguon: DanNguon, vung: Vung): void {
    if (!this.dang) {
      const all = this.diem(nguon, vung);
      if (!all.length) {
        this.cho = 3;
        return;
      }
      const cx = (vung.left + vung.right) / 2;
      const cy = (vung.top + vung.bottom) / 2;
      const r = 0.35 * Math.min(vung.right - vung.left, vung.bottom - vung.top);
      this.dang = { all, w: all.map((x) => 1 / (1 + (Math.hypot(x.p.x - cx, x.p.y - cy) / r) ** 2)), boc: 0, a: null, thu: [] };
    }
    const g = this.dang;
    if (!g.a) {
      if (g.boc >= NHIP_DAN.thu || !g.w.some((v) => v > 0)) {
        this.dang = null;
        this.cho = 3;
        return;
      }
      g.boc++;
      let k = Math.random() * g.w.reduce((s, v) => s + v, 0);
      let i = -1;
      for (let j = 0; j < g.all.length; j++) {
        if (g.w[j] <= 0) continue;
        i = j;
        k -= g.w[j];
        if (k <= 0) break;
      }
      g.w[i] = 0;
      const a = g.all[i];
      if (nguon.danKhuat(a.d.ref)) return;
      g.thu = this.banThu(a, g.all);
      // Không ai để xét đáp: người nói vừa xét xong, nói luôn.
      if (!g.thu.length) {
        this.noiDo(state, nguon, a, null);
        return;
      }
      g.a = a;
      g.ban = undefined;
      return;
    }
    if (g.ban === undefined) {
      const x = g.thu.shift()!;
      if (!nguon.danKhuat(x.d.ref)) g.ban = x;
      else if (!g.thu.length) g.ban = null;
      return;
    }
    // Khung chốt: người nói khuất rồi thì bỏ, bốc người khác.
    if (nguon.danKhuat(g.a.d.ref)) {
      g.a = null;
      return;
    }
    this.noiDo(state, nguon, g.a, g.ban);
  }

  /** Hết lượt dò: nói; không có câu nào hợp thì chờ ít lâu. */
  private noiDo(state: GameState, nguon: DanNguon, a: Diem, ban: Diem | null): void {
    this.dang = null;
    if (!this.noi(state, nguon, a, ban)) this.cho = 3;
  }

  private chon(state: GameState, nguon: DanNguon, a: Diem, ban: Diem | null): LoiChon | null {
    const sau = this.sauTran && state.clock < this.sauTran.den ? this.sauTran.kq : null;
    const ctx = hoanCanh(state, { ngayDem: nguon.ngayDemOn, sauTran: sau });
    return chonLoi(nhomCua(a.d.job, a.d.cho), a.d.cho, ctx, state, { ban: ban ? nhomCua(ban.d.job, ban.d.cho) : undefined, gan: this.gan });
  }

  /** Chọn câu trước; có câu thì mới tắt bong bóng đang hiện và xếp câu mới. */
  private noi(state: GameState, nguon: DanNguon, a: Diem, ban: Diem | null): boolean {
    const loi = this.chon(state, nguon, a, ban);
    if (!loi) return false;
    this.tat();
    this.gan.push(loi.id);
    if (this.gan.length > LOI_DAN.gan) this.gan.shift();
    this.lich(a.d.ref, loi, ban?.d.ref, false);
    return true;
  }

  /** Xếp giờ hiện, tắt hai bong bóng; `cung`: cả hai hiện ngay và đứng lâu (để chụp). */
  private lich(ra: string, loi: LoiChon, rb: string | undefined, cung: boolean): void {
    const da = thoiGianNoi(loi.a);
    const b = loi.b !== undefined && rb ? loi.b : undefined;
    const t = this.t;
    if (cung) {
      this.bongs.push({ ref: ra, text: loi.a, tu: t - 1, den: t + 600, el: null, w: 0, h: 0 });
      if (b) this.bongs.push({ ref: rb!, text: b, tu: t - 1, den: t + 600, el: null, w: 0, h: 0 });
      return;
    }
    this.bongs.push({ ref: ra, text: loi.a, tu: t, den: t + da + (b ? NHIP_DAN.conLai - NHIP_DAN.dapSom : 0), el: null, w: 0, h: 0 });
    if (b) {
      const tu = t + da - NHIP_DAN.dapSom;
      this.bongs.push({ ref: rb!, text: b, tu, den: tu + thoiGianNoi(b), el: null, w: 0, h: 0 });
    }
  }

  /** Đặt từng bong bóng trên đầu người nói, kẹp trong vùng còn thấy; hai bóng chồng nhau thì đẩy bóng sau lên. */
  private dat(nguon: DanNguon, vung: Vung): void {
    const t = this.t;
    const placed: { l: number; r: number; top: number; bot: number; b: Bong }[] = [];
    let con = false;
    for (const b of this.bongs) {
      if (t >= b.den) {
        b.el?.remove();
        b.el = null;
        continue;
      }
      con = true;
      if (t < b.tu) continue;
      const at = nguon.danDiem(b.ref);
      if (!b.el) {
        b.el = document.createElement('div');
        b.el.className = 'loi-bong';
        b.el.textContent = b.text;
        this.root.appendChild(b.el);
        b.w = b.el.offsetWidth;
        b.h = b.el.offsetHeight;
      }
      const el = b.el;
      if (!at || !trong(vung, at, 4) || at.y - b.h < vung.top) {
        el.hidden = true;
        continue;
      }
      el.hidden = false;
      const half = b.w / 2;
      const lo = vung.left + half + 4;
      const hi = vung.right - half - 4;
      let x = Math.min(Math.max(at.x, lo), hi);
      const hien = Math.min(1, (t - b.tu) / NHIP_DAN.hien);
      let y = at.y - (this.nhe ? 0 : (1 - hien) * 6);
      // Chồng lên bong bóng trước thì dịch ngang nếu đuôi vẫn chỉ tới người nói; không thì xếp chồng lên trên (còn chỗ
      // dưới mép trên vùng còn thấy). Hết chỗ thì bóng trước tắt ngay (nó cũng sắp tắt), chứ không dời bóng sau ra xa
      // kẻo đuôi chỉ nhầm người.
      const de = placed.find((p) => x - half < p.r && x + half > p.l && y - b.h < p.bot && y > p.top);
      if (de) {
        const toi = (nx: number) => nx >= lo && nx <= hi && Math.abs(at.x - nx) <= half - 10;
        const phai = de.r + 4 + half;
        const trai = de.l - 4 - half;
        if (toi(phai)) x = phai;
        else if (toi(trai)) x = trai;
        else if (de.top - 4 - b.h >= vung.top + 4) y = de.top - 4;
        else de.b.den = Math.min(de.b.den, t + NHIP_DAN.tat);
      }
      y = Math.max(y, vung.top + b.h + 4);
      placed.push({ l: x - half, r: x + half, top: y - b.h, bot: y, b });
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      // Đuôi bong bóng chỉ về người nói kể cả khi bong bóng bị kẹp vào trong màn hình.
      el.style.setProperty('--duoi', `${Math.max(-half + 10, Math.min(half - 10, at.x - x)).toFixed(1)}px`);
      el.style.opacity = Math.min(hien, (b.den - t) / NHIP_DAN.tat, 1).toFixed(2);
    }
    if (!con && this.bongs.length) {
      this.bongs = [];
      this.cho = NHIP_DAN.nghi + Math.random() * NHIP_DAN.nghiThem;
    }
  }
}
