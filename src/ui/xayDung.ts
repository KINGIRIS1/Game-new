// Bảng Xây dựng kiểu trưng bày: ảnh lớn của mục đang chọn, lời tả, giá, nút chính; dưới là lưới ảnh nhỏ để chọn,
// chia trang cho vừa bảng, khỏi cuộn: chọn mục xong là thấy ngay nút Xây.
// Dùng chung cho các thẻ công trình, đường đi, trang trí và mẫu kinh đô. Ảnh công trình vẽ sẵn
// (`scripts/anh-cong-trinh.mjs`, public/anh-cong-trinh/), game chỉ tải như ảnh thường.

import { ANH_DAU } from '../render/anhCongTrinhDau';
import { vi } from '../text/vi';

/** Một mục trong bảng Xây dựng: công trình, công cụ (đắp đất, dọn trang trí) hay mẫu kinh đô. */
export interface BuildItem {
  key: string;
  /** `data-act` của nút chính dưới ảnh lớn. */
  act: 'chooseBuild' | 'chooseUNo' | 'chooseRaise' | 'chooseClear' | 'applyMau' | 'chooseCat';
  /** Thuộc tính thêm cho nút chính, vd `data-type="ruong"`. */
  attrs?: string;
  /** Địa chỉ ảnh; null thì hiện icon. */
  pic: string | null;
  /** Ảnh vuông (bản đồ mẫu) thay vì 4:3. */
  square?: boolean;
  icon: string;
  name: string;
  /** Dòng phụ dưới tên: cỡ móng · đã có. Rỗng thì không có dòng. */
  meta: string;
  desc?: string;
  cost?: string;
  /** Lý do chưa làm được; có thì ảnh nhỏ xám, nút chính mờ. */
  why?: string;
  /** Nhãn gọn ở góc ô nhỏ (vd `Đ4`, `Trại 2`, `4/4`) để nhìn lưới biết ngay mốc mở hay đã đủ số lượng. */
  badge?: string;
  /** Chữ trên nút chính. */
  go: string;
  /** Nút chính màu đồng (đang chờ bấm lần nữa). */
  armed?: boolean;
  /**
   * Ghi chú dài của mục (việc mẫu kinh đô sẽ làm, lời tả mẫu), đặt dưới lưới ảnh nhỏ chứ không trong ảnh lớn: ảnh lớn
   * giữ gọn để nút chính luôn thấy ngay, khỏi phải cuộn.
   */
  note?: string;
}

/** Địa chỉ ảnh vẽ sẵn của loại công trình (hay ụ nỏ); null khi chưa có ảnh. `?v=` đổi khi ảnh vẽ lại. */
export function thumbUrl(kind: string): string | null {
  const v = ANH_DAU[kind];
  return v ? `${import.meta.env.BASE_URL}anh-cong-trinh/${kind}.webp?v=${v}` : null;
}

/** Tải sẵn mọi ảnh công trình lúc rảnh, để mở bảng Xây dựng lần đầu là có ảnh ngay. */
export function preloadThumbs(): void {
  const load = () => {
    for (const kind of Object.keys(ANH_DAU)) {
      const img = new Image();
      img.decoding = 'async';
      img.src = thumbUrl(kind)!;
    }
  };
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 3000 });
  else setTimeout(load, 1500);
}

/**
 * Mục đang chọn: giữ mục cũ nếu còn trong nhóm, không thì `prefer`, rồi mục đầu tiên làm được, rồi mục đầu tiên có ảnh.
 */
export function pickOf(items: BuildItem[], key: string | null, prefer?: string): string | null {
  if (items.some((i) => i.key === key)) return key;
  if (prefer && items.some((i) => i.key === prefer)) return prefer;
  return (items.find((i) => i.pic && !i.why) ?? items.find((i) => i.pic) ?? items[0])?.key ?? null;
}

function pic(it: BuildItem): string {
  return it.pic ? `<img src="${it.pic}" alt="" draggable="false" decoding="async">` : `<span class="xd-icon">${it.icon}</span>`;
}

/** Một trang của lưới ảnh nhỏ: trang thứ `page` (từ 0), mỗi trang `cols` cột × `rows` hàng. */
export interface BuildPage {
  page: number;
  cols: number;
  rows: number;
}

/** Số trang của lưới `n` mục, mỗi trang `per` mục. */
export const pageCount = (n: number, per: number): number => Math.max(1, Math.ceil(n / Math.max(1, per)));

/** Trang có mục `pick` (không có thì trang đầu). */
export function pageOf(items: BuildItem[], pick: string | null, per: number): number {
  const i = items.findIndex((it) => it.key === pick);
  return i < 0 ? 0 : Math.floor(i / Math.max(1, per));
}

/**
 * Ảnh lớn và thông tin của mục `pick`; cột phải `.xd-ben` gồm lưới ảnh nhỏ của cả nhóm (chỉ trang `pg.page` khi có
 * `pg`, kèm nút sang trang), ghi chú của mục `pick`, rồi `foot` (ghi chú cuối bảng).
 */
export function xayDungHtml(items: BuildItem[], pick: string | null, foot = '', pg?: BuildPage): string {
  const it = items.find((i) => i.key === pick);
  const stage = it
    ? `<div class="xd-stage ${it.square ? 'square' : ''}">
      <div class="xd-pic">${pic(it)}</div>
      <div class="xd-info">
        <h3>${it.name}</h3>
        ${it.meta ? `<p class="xd-meta">${it.meta}</p>` : ''}
        ${it.desc ? `<p class="xd-desc">${it.desc}</p>` : ''}
        ${it.cost ?? ''}
        ${it.why ? `<p class="xd-why">${it.why}</p>` : ''}
        <button class="btn ${it.armed ? 'bronze' : ''}" data-act="${it.act}" ${it.attrs ?? ''} ${it.why ? 'disabled' : ''}>${it.go}</button>
      </div>
    </div>`
    : '';
  const per = pg ? pg.cols * pg.rows : items.length;
  const pages = pageCount(items.length, per);
  const page = Math.min(Math.max(0, pg?.page ?? 0), pages - 1);
  const minis = items
    .slice(page * per, page * per + per)
    .map(
      (m) => `<button class="xd-mini ${m.square ? 'square' : ''} ${m.key === pick ? 'on' : ''} ${m.why ? 'locked' : ''}" data-act="pickBuild" data-key="${m.key}" aria-label="${m.name}">
        ${m.badge ? `<i class="xd-lock">${m.badge}</i>` : ''}${pic(m)}<span class="xd-name">${m.name}</span></button>`,
    )
    .join('');
  // Nhóm toàn ảnh vuông (các mẫu kinh đô): ảnh nhỏ vuông, cùng số cột như các nhóm khác.
  const square = items.length > 0 && items.every((i) => i.square);
  const cols = pg ? `style="--cols:${pg.cols}"` : '';
  // Chấm trang bên trái, cụm nút ‹ Trang x/y › gom bên phải để bấm lật trang liên tiếp không phải rê xa.
  const pager =
    pages > 1
      ? `<div class="xd-pager">
        <span class="xd-dots" aria-label="${vi.ui.pageOf(page + 1, pages)}">${Array.from({ length: pages }, (_, i) => `<i class="${i === page ? 'on' : ''}"></i>`).join('')}</span>
        <span class="xd-gap"></span>
        <button class="xd-pg" data-act="buildPage" data-page="${page - 1}" ${page > 0 ? '' : 'disabled'} aria-label="${vi.ui.pagePrev}">‹</button>
        <span class="xd-count">${vi.ui.pageOf(page + 1, pages)}</span>
        <button class="xd-pg" data-act="buildPage" data-page="${page + 1}" ${page < pages - 1 ? '' : 'disabled'} aria-label="${vi.ui.pageNext}">›</button>
      </div>`
      : '';
  const note = it?.note ? `<div class="xd-note">${it.note}</div>` : '';
  // Cột phải (lưới ảnh nhỏ, nút sang trang, ghi chú) gói một khối tự cuộn: cao hơn bảng cũng không kéo ô ảnh lớn dài ra.
  return `${stage}<div class="xd-ben"><div class="xd-grid ${square ? 'square' : ''} ${pg ? 'paged' : ''}" ${cols}>${minis}</div>${pager}${note}${foot}</div>`;
}

/** Chữ trên nút Xây theo việc của mục. */
export function goLabel(act: Exclude<BuildItem['act'], 'applyMau' | 'chooseCat'>, road: boolean, decor: boolean): string {
  const g = vi.ui.buildGo;
  if (act === 'chooseBuild') return road ? g.road : decor ? g.decor : g.build;
  return g[act];
}
