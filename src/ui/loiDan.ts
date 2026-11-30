// Bong bóng lời dân trò chuyện ở kinh đô: cứ chừng 7–13 giây một người dân trong khung nhìn nói một câu, hay có người
// cùng chỗ (hoặc đứng gần) đáp lại; chạm vào người dân thì người ấy nói ngay. Chỉ để nhìn: chọn lời ở `game/loiDan.ts`,
// ngân hàng lời ở `text/loiDan.ts`, chỗ đầu người dân trên màn hình ở `World.danThay`, `danDiem`.

import type { GameState } from '../game/game';
import { LOI_DAN, chonLoi, hoanCanh, loiTheoId, thoiGianNoi, type LoiChon } from '../game/loiDan';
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
  private tran: { wave: number; giu: number } | null = null;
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
    if (im || !vung || !this.bat) {
      this.tat();
      this.cho = Math.max(this.cho, 3);
      return;
    }
    if (!this.bongs.length) {
      this.cho -= dt;
      if (this.cho <= 0 && !this.batDau(state, nguon, vung)) this.cho = 3;
    }
    this.dat(nguon, vung);
  }

  /** Chạm ở (x, y): có người dân ngay đó thì người ấy nói luôn (cắt cuộc đang nói). Không làm gì khác. */
  cham(x: number, y: number, state: GameState, nguon: DanNguon): boolean {
    if (!this.bat || this.t - this.chamLuc < NHIP_DAN.chamNghi) return false;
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
    const all = this.diem(nguon, null);
    this.tat();
    if (!this.noi(state, nguon, best, this.banCua(best, all, nguon))) return false;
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
    this.tat();
    const ban = this.banCua(a, all, nguon);
    const loi = id ? loiTheoId(id) : this.chon(state, nguon, a, ban);
    if (!loi) return null;
    this.lich(a.d.ref, loi, ban?.d.ref, true);
    return loi.id;
  }

  /** Cuộc trò chuyện sau bắt đầu ngay khung tới (chụp thử nhịp thật: `window.__debug.loiDanNgay`). */
  choNgay(): void {
    this.cho = 0;
  }

  /** Xóa mọi bong bóng đang hiện, chờ cuộc sau. */
  private tat(): void {
    if (!this.bongs.length) return;
    for (const b of this.bongs) b.el?.remove();
    this.bongs = [];
    this.cho = NHIP_DAN.nghi + Math.random() * NHIP_DAN.nghiThem;
  }

  /** Vừa đánh xong một đợt (số đợt tăng): thắng nếu có số đợt giữ được tăng theo. Không lưu. */
  private xetTran(state: GameState): void {
    const r = state.raid;
    const giu = r.won + r.floodsHeld + r.nightsHeld + r.trieuHeld + r.thuyBinhHeld + r.hanHeld + r.thuyHanHeld;
    if (this.tran && r.wave > this.tran.wave) this.sauTran = { kq: giu > this.tran.giu ? 'thang' : 'thua', den: state.clock + NHIP_DAN.sauTranMs };
    this.tran = { wave: r.wave, giu };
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
   * Người đáp: cùng công trình cùng nhóm, rồi cùng công trình, rồi đứng gần cùng nhóm, rồi đứng gần; bỏ người bị
   * công trình che (xét tối đa vài người cho nhẹ).
   */
  private banCua(a: Diem, all: Diem[], nguon: DanNguon): Diem | null {
    const na = nhomCua(a.d.job, a.d.cho);
    const khac = all.filter((x) => x.d.ref !== a.d.ref);
    const cung = khac.filter((x) => x.d.bId === a.d.bId && x.d.cho === a.d.cho);
    const xao = (ds: Diem[]) => ds.map((x) => ({ x, k: Math.random() })).sort((p, q) => p.k - q.k).map((p) => p.x);
    const kc = (x: Diem) => Math.hypot(x.p.x - a.p.x, x.p.y - a.p.y);
    const gan = khac.filter((x) => kc(x) < NHIP_DAN.ganDap).sort((x, y) => kc(x) - kc(y));
    const cungNhom = (x: Diem) => nhomCua(x.d.job, x.d.cho) === na;
    const thu = [...xao(cung.filter(cungNhom)), ...xao(cung.filter((x) => !cungNhom(x))), ...gan.filter(cungNhom), ...gan.filter((x) => !cungNhom(x))];
    const da = new Set<string>();
    for (const x of thu) {
      if (da.has(x.d.ref)) continue;
      da.add(x.d.ref);
      if (!nguon.danKhuat(x.d.ref)) return x;
      if (da.size >= 4) break;
    }
    return null;
  }

  /** Hết giờ chờ: chọn người nói, nghiêng về người gần giữa phần màn hình còn thấy. */
  private batDau(state: GameState, nguon: DanNguon, vung: Vung): boolean {
    const all = this.diem(nguon, vung);
    if (!all.length) return false;
    const cx = (vung.left + vung.right) / 2;
    const cy = (vung.top + vung.bottom) / 2;
    const r = 0.35 * Math.min(vung.right - vung.left, vung.bottom - vung.top);
    const w = all.map((x) => 1 / (1 + (Math.hypot(x.p.x - cx, x.p.y - cy) / r) ** 2));
    // Bốc theo trọng số; người bị công trình che thì bốc lại (tối đa vài lần cho nhẹ).
    for (let lan = 0; lan < 4; lan++) {
      let k = Math.random() * w.reduce((s, v) => s + v, 0);
      let i = all.length - 1;
      for (let j = 0; j < all.length; j++) {
        k -= w[j];
        if (k <= 0) {
          i = j;
          break;
        }
      }
      if (w[i] === 0) continue;
      w[i] = 0;
      const a = all[i];
      if (!nguon.danKhuat(a.d.ref)) return this.noi(state, nguon, a, this.banCua(a, all, nguon));
    }
    return false;
  }

  private chon(state: GameState, nguon: DanNguon, a: Diem, ban: Diem | null): LoiChon | null {
    const sau = this.sauTran && state.clock < this.sauTran.den ? this.sauTran.kq : null;
    const ctx = hoanCanh(state, { ngayDem: nguon.ngayDemOn, sauTran: sau });
    return chonLoi(nhomCua(a.d.job, a.d.cho), a.d.cho, ctx, state, { ban: ban ? nhomCua(ban.d.job, ban.d.cho) : undefined, gan: this.gan });
  }

  private noi(state: GameState, nguon: DanNguon, a: Diem, ban: Diem | null): boolean {
    const loi = this.chon(state, nguon, a, ban);
    if (!loi) return false;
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
