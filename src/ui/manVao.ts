// Màn hình vào game: mặt trống đồng có chim Lạc bay vòng, tên game, tóm tắt bản lưu, nút vào kinh đô, và tài khoản
// Google (đăng nhập ngay từ đây, hay chơi ngay rồi gắn Google sau trong Cài đặt).
// Hiện ngay khi mở trang, trong lúc dựng cảnh 3D; dựng xong thì cảnh kinh đô hiện ra sau lớp chữ và nút mới bấm được.

import { HERO_KINDS } from '../game/battle';
import { NU_TUONG_IDS, THAN_THU_IDS } from '../game/defs';
import type { TomTat } from '../game/manVao';
import { vi } from '../text/vi';
import { esc, fmt } from './format';
import { dongYHtml, nhanTuoiHtml, TRANG_QRT } from './quyenRiengTu';

const MUC = '#13202b';
const SANG = '#f7ecd4';

const pt = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`;

/** Vạch ngắn xếp vòng giữa bán kính `r1` và `r2`. */
function vachVong(n: number, r1: number, r2: number, width = 1): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    d += `M${pt(r1, a)}L${pt(r2, a)}`;
  }
  return `<path d="${d}" stroke="${MUC}" stroke-width="${width}"/>`;
}

/** Ngôi sao giữa mặt trống, mười bốn cánh như trống Ngọc Lũ. */
function ngoiSao(): string {
  const n = 14;
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) pts.push(pt(i % 2 ? 9 : 31, (i / (n * 2)) * Math.PI * 2 - Math.PI / 2));
  return `<polygon points="${pts.join(' ')}" fill="${SANG}" stroke="${MUC}" stroke-width="1.4" stroke-linejoin="round"/>`;
}

/** Vòng răng cưa giữa bán kính `r1` và `r2`. */
function rangCua(n: number, r1: number, r2: number): string {
  const pts: string[] = [];
  for (let i = 0; i <= n * 2; i++) pts.push(pt(i % 2 ? r2 : r1, (i / (n * 2)) * Math.PI * 2));
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${MUC}" stroke-width="1.1"/>`;
}

/** Vòng tròn có chấm giữa, hoa văn quen của trống đồng. */
function vongCham(n: number, r: number, size: number): string {
  let out = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = pt(r, (i / n) * Math.PI * 2).split(',');
    out += `<circle cx="${x}" cy="${y}" r="${size}" fill="none" stroke="${MUC}" stroke-width="0.9"/><circle cx="${x}" cy="${y}" r="${(size * 0.35).toFixed(2)}" fill="${MUC}"/>`;
  }
  return out;
}

/**
 * Một con chim Lạc bay về phía +x, lưng ở phía −y: mỏ dài, mào ngả ra sau, cánh xòe, đuôi dài.
 * Vẽ cỡ chừng 30 × 16 quanh gốc tọa độ.
 */
const CHIM = `<g fill="${MUC}">
  <path d="M5.5,-1.6 L16,0.2 L5.6,0.4 Z"/>
  <circle cx="4.2" cy="-0.8" r="2.1"/>
  <path d="M3.4,-2.6 Q1.2,-7.6 -3.6,-8.2 Q0.2,-6 2.2,-2.2 Z"/>
  <path d="M2.4,-0.6 Q-2,-11 -8.6,-12 Q-6,-6 -3.4,-0.6 Z"/>
  <ellipse cx="-1.6" cy="0.4" rx="6.4" ry="2.5"/>
  <path d="M-6.6,-0.4 L-15.5,-3.4 L-14.2,-1.2 L-16,0.6 L-14,1.4 L-15.2,3.6 L-6.4,1.6 Z"/>
  <path d="M-0.6,2.4 L0.8,5.6 M1.4,2.2 L2.8,5.2" stroke="${MUC}" stroke-width="0.9"/>
</g>`;

/**
 * Sáu chim Lạc bay ngược chiều kim đồng hồ quanh vòng bán kính `r`, lưng quay ra vành trống.
 * Cả vòng xoay chậm theo hướng chim bay (CSS).
 */
function vongChim(r: number): string {
  const n = 6;
  let out = '';
  for (let i = 0; i < n; i++) {
    const deg = (i / n) * 360;
    const [x, y] = pt(r, (deg * Math.PI) / 180).split(',');
    out += `<g transform="translate(${x} ${y}) rotate(${deg - 90}) scale(1 -1)">${CHIM}</g>`;
  }
  return `<g class="mv-chim">${out}</g>`;
}

/** Mặt trống đồng Đông Sơn làm biểu tượng game. */
export function trongDongSvg(): string {
  return `<svg class="mv-trong" viewBox="-100 -100 200 200" aria-hidden="true">
    <defs>
      <radialGradient id="mv-dong" cx="42%" cy="36%" r="70%">
        <stop offset="0" stop-color="#eef4f8"/>
        <stop offset="0.55" stop-color="#93a3b1"/>
        <stop offset="1" stop-color="#3e4b57"/>
      </radialGradient>
    </defs>
    <circle r="97" fill="url(#mv-dong)" stroke="${MUC}" stroke-width="2.4"/>
    ${vachVong(90, 89, 94.5)}
    <circle r="87" fill="none" stroke="${MUC}" stroke-width="1.2"/>
    ${vongCham(26, 81.5, 3.3)}
    <circle r="76" fill="none" stroke="${MUC}" stroke-width="1.2"/>
    ${vongChim(62)}
    <circle r="47" fill="none" stroke="${MUC}" stroke-width="1.2"/>
    ${vachVong(56, 41.5, 46)}
    <circle r="40.5" fill="none" stroke="${MUC}" stroke-width="1"/>
    ${rangCua(22, 34, 39.5)}
    <circle r="33" fill="rgba(90,59,20,0.18)" stroke="${MUC}" stroke-width="1"/>
    ${ngoiSao()}
    <circle r="4.5" fill="${MUC}"/>
  </svg>`;
}

function soundIcon(muted: boolean): string {
  return muted ? '🔇' : '🔊';
}

/** Hình nhà sàn mái thuyền Đông Sơn nhỏ cho ô cấp Điện (thay emoji lâu đài Nhật lệch tông). */
const DIEN_IC = `<svg class="dien-ic" viewBox="0 0 24 20" aria-hidden="true"><path d="M1 3 Q12 10 23 3 L19.5 11.5 H4.5 Z" fill="currentColor"/><rect x="5" y="11.5" width="14" height="2.4" rx="1" fill="currentColor"/><path d="M6.5 14 v4.5 M10.2 14 v4.5 M13.8 14 v4.5 M17.5 14 v4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;

/** Thẻ tóm tắt bản lưu kiểu Biên Niên Sử Kinh Đô (Bản 1); `null` khi còn đang dựng cảnh. */
function cardHtml(t: TomTat | null): string {
  if (!t) return '';
  const m = vi.manVao;
  const chapText = t.hetTruyen
    ? `🏁 ${esc(m.hetTruyen)}`
    : `${esc(m.chapter(t.chapter))} · ${esc(m.chapterNames[t.chapter])}`;
  const stateText = t.moi ? `✨ ${esc(m.newGame)}` : `🕰️ ${esc(m.vang(t.vang))}`;
  return `<div class="mv-card ${t.moi ? 'new' : ''}">
    <div class="mv-ch-head">📖 ${esc(m.bienNien)}</div>
    <div class="mv-stats-grid">
      <div class="mv-stat-box wide"><span>${esc(m.oChuong)}</span><b>${chapText}</b></div>
      <div class="mv-stat-box"><span>${esc(vi.kinhDo.dien[t.kinhDo])}</span><b>${DIEN_IC} ${esc(m.dien(t.dien))}</b></div>
      <div class="mv-stat-box"><span>${esc(m.oDan)}</span><b>👥 ${esc(m.dan(fmt(t.dan)))}</b></div>
      <div class="mv-stat-box wide"><span>${esc(m.oTrangThai)}</span><b>${stateText}</b></div>
    </div>
  </div>`;
}

/**
 * Tài khoản Google ở màn hình vào game (`main.ts` lập từ phiên ở máy này và câu trả lời của máy chủ). Chỉ có khi máy
 * chủ đã bật đăng nhập Google, hay máy này đã đăng nhập Google.
 */
export interface ManVaoTk {
  /** Đã đăng nhập Google ở máy này (kèm email để hiện cho chính người chơi), hay null. */
  google: { email: string | null } | null;
  /** Bản lưu trên mây khác với bản ở máy này: cấp Điện và lúc lưu (chữ đã xếp sẵn). */
  lech: { dien: number; luc: string } | null;
  /** Dòng báo: vừa tải về, vừa lưu lên, tài khoản chưa có bản lưu. */
  bao: string | null;
  /** Lỗi của lần qua trang Google hay lần gọi máy chủ vừa rồi. */
  loi: string | null;
  /** Lỗi là tài khoản Google ấy đã có kinh đô khác: thêm nút đăng nhập thẳng vào tài khoản ấy. */
  khac: boolean;
  /** Đang mở trang Google, hay đang tải bản lưu về (các nút khóa lại). */
  ban: 'google' | 'tai' | null;
}

/** Nhãn nút vào game. */
const playLabel = (t: TomTat | null): string => (t ? (t.moi ? vi.manVao.start : vi.manVao.continue) : vi.manVao.loading);

/**
 * Khối tài khoản Google. Chưa đăng nhập: nút Đăng nhập Google và lời nhắc chơi ngay thì gắn sau trong Cài đặt. Đã đăng
 * nhập: email, và nếu bản trên mây khác bản ở máy này thì nút tải về (`armed`: đã bấm một lần, chờ bấm lần nữa; game
 * mới thì nút tải về là nút chính).
 */
export function tkHtml(t: TomTat, tk: ManVaoTk, armed: boolean): string {
  const m = vi.manVao;
  const off = tk.ban ? 'disabled' : '';
  const loi = tk.loi ? `<p class="mv-why">${esc(tk.loi)}</p>` : '';
  if (!tk.google) {
    const khac = tk.khac ? `<button class="btn ghost mv-google" data-act="googleIn" ${off}>${esc(m.googleOther)}</button>` : '';
    return `<div class="mv-tk">${loi}
      <button class="btn ghost mv-google" data-act="google" ${off}>${esc(tk.ban === 'google' ? m.googleOpening : m.googleIn)}</button>${khac}
      <p class="mv-note">${esc(t.moi ? m.googleNoteNew : m.googleNote)}</p>${dongYHtml()}</div>`;
  }
  const lech = tk.lech
    ? `<p class="mv-note">${esc(m.cloudDiff(tk.lech.dien, tk.lech.luc))}</p>${armed ? `<p class="mv-why">${esc(m.cloudLoadConfirm)}</p>` : ''}
      <button class="btn ${armed ? '' : t.moi ? 'bronze' : 'ghost'} mv-google" data-act="load" ${off}>${esc(tk.ban === 'tai' ? m.cloudLoading : m.cloudLoad)}</button>`
    : '';
  return `<div class="mv-tk"><p class="mv-as">${esc(m.googleAs(tk.google.email))}</p>${loi}${tk.bao ? `<p class="mv-note">${esc(tk.bao)}</p>` : ''}${lech}</div>`;
}

export function manVaoHtml(t: TomTat | null, muted: boolean): string {
  const m = vi.manVao;
  // Bố cục Bản 1: Bình phong chiếu thư sơn mài dọc bên trái + cảnh 3D kinh đô mở thoáng bên phải kèm thẻ điểm nhấn.
  return `<div class="mv-veil"></div>
    <div class="mv-sidebar">
      <div class="mv-ornament">❖ ══════ ❖ ══════ ❖</div>
      <div class="mv-head">
        <div class="mv-logo">${trongDongSvg()}</div>
        <h1 class="mv-title"><small>${esc(m.titleSmall)}</small><span>${esc(m.titleBig)}</span></h1>
        <p class="mv-tagline">${esc(m.tagline)}</p>
      </div>
      <div class="mv-foot">
        <div class="mv-card-slot">${cardHtml(t)}</div>
        <div class="mv-tk-slot" data-cho="tren"></div>
        <button class="btn bronze mv-play" data-act="enter" ${t ? '' : 'disabled'}>${esc(playLabel(t))}</button>
        <div class="mv-tk-slot" data-cho="duoi"></div>
      </div>
      <div class="mv-ornament">❖ ══════ ❖ ══════ ❖</div>
    </div>
    <div class="mv-phap">${nhanTuoiHtml(true)}<a href="${TRANG_QRT}" target="_blank" rel="noopener">${esc(vi.quyenRiengTu.open)}</a></div>
    <button class="mv-sound" data-act="mute" aria-label="${esc(muted ? m.soundOff : m.soundOn)}">${soundIcon(muted)}</button>
    <div class="mv-showcase" aria-hidden="true">
      <div class="mv-feature">
        <b>${esc(m.chuongTen)}</b>
        <span>${esc(m.chuongTa)}</span>
      </div>
      <div class="mv-feature">
        <b>${esc(m.tuongTen)}</b>
        <span>${esc(m.tuongTa(HERO_KINDS.length + NU_TUONG_IDS.length, THAN_THU_IDS.length))}</span>
      </div>
    </div>`;
}

/** Thời gian mờ dần khi vào game (ms), khớp với `transition` ở style.css. */
const FADE_MS = 550;

/**
 * Gắn màn hình vào game lên trang. Trong lúc nó còn hiện, khung giao diện chính (#hud) ẩn đi (lớp `man-vao-on` ở body).
 */
export class ManVao {
  private readonly el: HTMLElement;
  private muted: boolean;
  private tomTat: TomTat | null = null;
  private closed = false;
  private tk: ManVaoTk | null = null;
  /** Đã bấm Tải về máy này một lần (bản lưu đang có ở máy sẽ bị thay nên phải bấm lần nữa). */
  private armed = false;

  constructor(
    parent: HTMLElement,
    muted: boolean,
    private readonly on: {
      enter: () => void;
      mute: () => boolean;
      /** Bấm Đăng nhập Google; `khac`: đăng nhập thẳng vào tài khoản đã có kinh đô khác. */
      google: (khac: boolean) => void;
      /** Tải bản lưu trên mây về máy này. */
      load: () => void;
    },
  ) {
    this.muted = muted;
    this.el = document.createElement('div');
    this.el.className = 'man-vao';
    this.el.setAttribute('role', 'dialog');
    this.el.setAttribute('aria-label', vi.gameTitle);
    this.render();
    this.el.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
      if (!btn || this.closed) return;
      if (btn.dataset.act === 'mute') {
        this.muted = this.on.mute();
        btn.textContent = soundIcon(this.muted);
        btn.setAttribute('aria-label', this.muted ? vi.manVao.soundOff : vi.manVao.soundOn);
      } else if (btn.dataset.act === 'enter' && this.tomTat) {
        this.on.enter();
      } else if (btn.dataset.act === 'google' || btn.dataset.act === 'googleIn') {
        this.on.google(btn.dataset.act === 'googleIn');
      } else if (btn.dataset.act === 'load' && this.tomTat) {
        // Game mới thì chưa có gì để mất: tải luôn. Đã có kinh đô ở máy này thì bấm hai lần.
        if (!this.tomTat.moi && !this.armed) {
          this.armed = true;
          this.renderTk();
        } else {
          this.armed = false;
          this.on.load();
        }
      }
    });
    document.body.classList.add('man-vao-on');
    parent.appendChild(this.el);
  }

  get open(): boolean {
    return !this.closed;
  }

  private render(): void {
    this.el.innerHTML = manVaoHtml(this.tomTat, this.muted);
  }

  /** Điền khối tài khoản vào chỗ trên hay dưới nút vào game; phần còn lại của màn hình giữ nguyên. */
  private renderTk(): void {
    const html = this.tomTat && this.tk ? tkHtml(this.tomTat, this.tk, this.armed) : '';
    const tren = !!this.tk?.google && !!this.tk.lech;
    for (const slot of this.el.querySelectorAll<HTMLElement>('.mv-tk-slot')) slot.innerHTML = (slot.dataset.cho === 'tren') === tren ? html : '';
    // Game mới mà trên mây đã có kinh đô: tải về mới là việc chính, nút Bắt đầu nhường màu cho nút tải về.
    const nhuong = tren && !!this.tomTat?.moi;
    const play = this.el.querySelector<HTMLElement>('.mv-play');
    play?.classList.toggle('bronze', !nhuong);
    play?.classList.toggle('ghost', nhuong);
  }

  /** Cảnh đã dựng xong: vén lớp phủ cho thấy kinh đô, hiện tóm tắt bản lưu, cho bấm nút. */
  ready(t: TomTat): void {
    this.tomTat = t;
    this.render();
    this.renderTk();
    // Để trình duyệt vẽ lớp phủ đặc một khung rồi mới mờ đi, cho kinh đô hiện ra từ từ.
    requestAnimationFrame(() => this.el.classList.add('ready'));
  }

  /** Tài khoản Google đổi (máy chủ vừa trả lời, vừa bấm nút); null thì không hiện gì. */
  setTk(tk: ManVaoTk | null): void {
    if (this.closed) return;
    if (!tk?.lech) this.armed = false;
    this.tk = tk;
    this.renderTk();
  }

  /** Bản lưu ở máy này vừa đổi (tải bản trên mây về): thẻ tóm tắt và nhãn nút theo bản mới. */
  update(t: TomTat): void {
    if (this.closed || !this.tomTat) return;
    this.tomTat = t;
    const slot = this.el.querySelector<HTMLElement>('.mv-card-slot');
    if (slot) slot.innerHTML = cardHtml(t);
    const play = this.el.querySelector<HTMLElement>('.mv-play');
    if (play) play.textContent = playLabel(t);
    this.renderTk();
  }

  /** Mờ dần rồi gỡ khỏi trang; khung giao diện chính hiện lại cùng lúc. */
  close(): void {
    if (this.closed) return;
    this.closed = true;
    this.el.classList.add('out');
    document.body.classList.remove('man-vao-on');
    window.setTimeout(() => this.el.remove(), FADE_MS);
  }
}
