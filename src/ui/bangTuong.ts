// Bảng Tướng (docs/de-xuat/ra-soat-du-an.md B3.2, đợt 6): nhà của mọi thứ về tướng. Bốn thẻ xếp cột biểu tượng đồng
// bên trái như bảng Việt Nam (lớp chung `.the-cot`, `.the-nut`): Trang bị (túi đồ, chỉ số: `trangBi.ts`), Sức mạnh
// (mọi nguồn cộng sức ở một chỗ, ghi trận nào có tính), Truyện (bảng truyện Gióng, Sơn Tinh, An Dương Vương, Cao Lỗ),
// Thần thú. Chỉ dựng chuỗi HTML; Hud lo bắt sự kiện (`tuongThe`, `tuongTruyen`).

import { daMo } from '../game/daNgoai';
import { LIEN_KET, LIEN_KET_IDS, TEMPLE_BONUS, TET_TROI_BONUS } from '../game/defs';
import { countOf, type GameState } from '../game/game';
import { capLienKet, daVe, thanCua } from '../game/lienKet';
import { troiBonus } from '../game/tet';
import { chiSoTuong, doMo } from '../game/trangBi';
import { vi } from '../text/vi';
import { armsHtml } from './binhKhi';
import { huanHtml } from './campaign';
import { advHtml, caoLoHtml } from './coLoa';
import { capBarHtml } from './daNgoai';
import { giongHtml } from './giong';
import { icDong, nutNoi, type NutNoi } from './nutNoi';
import { sonHtml } from './son';
import { thanThuHtml, thanThuMapHtml } from './thanThu';
import { tuongDo, tuongHtml, type AnhTuong, type TuongUi } from './trangBi';
import { truyenCo, tuongTheCo, type TruyenId, type TuongThe } from './tuongThe';

const THE_HINH: Record<TuongThe, NutNoi> = { trang: 'tuong', sucManh: 'sucManh', truyen: 'truyen', thanThu: 'thanThu' };

/** Sáu chỗ đánh, theo thứ tự ghi trên mỗi nguồn sức mạnh. */
type Noi = 'phoBan' | 'kinhDo' | 'dau' | 'dao' | 'daNgoai' | 'loiDai';
const NOI: Noi[] = ['phoBan', 'kinhDo', 'dau', 'dao', 'daNgoai', 'loiDai'];

/** Một nguồn sức mạnh: tên, số đang có, lời giải thích, các trận có tính, phần thêm (nút, danh sách). */
function nguon(icon: string, ten: string, so: string, ghi: string, noi: Noi[], them = ''): string {
  const T = vi.bangTuong;
  const chips = NOI.map((n) => {
    const on = noi.includes(n);
    return `<span class="sm-n ${on ? 'on' : ''}" title="${T.noiGhi[n]}: ${on ? T.co : T.khong}">${on ? '✓' : '·'} ${T.noi[n]}</span>`;
  }).join('');
  return `<div class="sm-the"><div class="sm-dau"><b>${icon} ${ten}</b>${so ? `<span class="sm-so">${so}</span>` : ''}</div>
    <p class="muted small">${ghi}</p><div class="sm-noi">${chips}</div>${them}</div>`;
}

/** Thẻ Sức mạnh: Lực chiến từng tướng, Đền, phúc lành Trời, huân công, binh khí, cấp chung, liên kết; trận nào có tính. */
export function sucManhHtml(state: GameState): string {
  const T = vi.bangTuong;
  const the: string[] = [];
  if (doMo(state)) {
    const chips = tuongDo(state)
      .map(
        (k) =>
          `<button class="sm-tuong" data-act="openTuong" data-hero="${k}"><span>${vi.ui.tuongIcons[k]}</span><b>${vi.ui.heroNames[k]}</b><small>${T.lucChien} ${chiSoTuong(state, k).lucChien}</small></button>`,
      )
      .join('');
    the.push(nguon('⚜️', T.do.ten, '', T.do.ghi, ['phoBan', 'kinhDo', 'dau', 'daNgoai', 'loiDai'], `<div class="sm-tuongs">${chips}</div>`));
  }
  const den = state.buildings.find((b) => b.type === 'denPhuDong');
  if (den || state.giong.ascended) {
    const so = den ? (den.damaged ? T.den.hu : T.den.co(Math.round(TEMPLE_BONUS * 100))) : T.den.chua;
    the.push(nguon(vi.buildings.denPhuDong.icon, T.den.ten, so, T.den.ghi, ['phoBan', 'kinhDo', 'dau']));
  }
  if (troiBonus(state) > 0) the.push(nguon('🌤️', T.troi.ten, T.den.co(Math.round(TET_TROI_BONUS * 100)), T.troi.ghi, ['phoBan', 'kinhDo', 'dau']));
  if (state.campaign.cleared > 0) the.push(nguon('🎖', T.huan.ten, `🎖 ${state.thuThach.huan}`, T.huan.ghi, ['phoBan', 'kinhDo', 'dau'], huanHtml(state, true)));
  if (countOf(state, 'loRen') > 0) the.push(nguon('⚒️', T.binhKhi.ten, '', T.binhKhi.ghi, ['phoBan', 'kinhDo', 'dau', 'dao'], armsHtml(state, true)));
  if (daMo(state)) the.push(nguon('⭐', T.cap.ten, '', T.cap.ghi, ['daNgoai'], capBarHtml(state)));
  if (doMo(state)) {
    const du = LIEN_KET_IDS.filter((id) => LIEN_KET[id].ai.filter((t) => daVe(state, t)).length >= LIEN_KET[id].can);
    const L = vi.lienKet;
    const chips = du.length
      ? `<div class="lk-bat">${du.map((id) => `<span class="lk-chip" title="${L.loi[id]}">${L.icon} ${L.ten[id]} <b>${capLienKet(thanCua(state, id))}</b></span>`).join('')}</div>`
      : `<p class="muted small">${T.lk.chua}</p>`;
    the.push(nguon(L.icon, T.lk.ten, T.lk.du(du.length, LIEN_KET_IDS.length), T.lk.ghi, ['phoBan', 'kinhDo', 'daNgoai', 'loiDai'], chips));
  }
  return `<p class="muted">${T.smIntro}</p><div class="sm-list">${the.join('')}</div>`;
}

/** Thẻ Truyện: hàng chip chọn bảng truyện, rồi bảng truyện ấy (và nút sang thẻ Trang bị khi tướng đã về, đồ đã mở). */
function truyenHtml(state: GameState, chon: TruyenId): string {
  const list = truyenCo(state);
  const m = list.find((x) => x.id === chon) ?? list[0];
  if (!m) return `<p>${vi.bangTuong.chuaCo}</p>`;
  const chips = list
    .map(
      (x) =>
        `<button class="tr-chip ${x.id === m.id ? 'on' : ''}" data-act="tuongTruyen" data-truyen="${x.id}" aria-pressed="${x.id === m.id}"><span class="ic">${x.icon}</span><b>${x.name}</b><span class="mark">${x.mark}</span></button>`,
    )
    .join('');
  const body = m.id === 'giong' ? giongHtml(state) : m.id === 'son' ? sonHtml(state) : m.id === 'adv' ? advHtml(state) : caoLoHtml(state);
  const nut = m.hero && doMo(state) ? `<div class="actions"><button class="btn bronze" data-act="openTuong" data-hero="${m.hero}">${icDong('tuong')}${vi.trangBi.open}</button></div>` : '';
  return `<div class="tr-chips">${chips}</div><div class="tr-than">${body}${nut}</div>`;
}

/**
 * Cả bảng Tướng: cột thẻ bên trái, nội dung thẻ đang chọn bên phải. Thẻ Trang bị giữ bố cục ba cột của túi đồ (cuộn
 * riêng từng phần); các thẻ khác là một cột cuộn.
 */
export function bangTuongHtml(state: GameState, ui: TuongUi, anh: AnhTuong | null): string {
  const T = vi.bangTuong;
  const co = tuongTheCo(state);
  if (!co.length) return `<p>${T.chuaCo}</p>`;
  const the = co.includes(ui.the) ? ui.the : co[0];
  const nut = co
    .map(
      (k) =>
        `<button class="the-nut ${k === the ? 'on' : ''}" data-act="tuongThe" data-the="${k}" role="tab" aria-selected="${k === the}" aria-label="${T.the[k]}">${nutNoi(THE_HINH[k])}<span class="lb">${T.the[k]}</span></button>`,
    )
    .join('');
  let body: string;
  if (the === 'trang') body = tuongHtml(state, ui, anh);
  else if (the === 'sucManh') body = `<div class="tg-cuon">${sucManhHtml(state)}</div>`;
  else if (the === 'truyen') body = `<div class="tg-cuon">${truyenHtml(state, ui.truyen)}</div>`;
  else body = `<div class="tg-cuon"><div class="tg-thu">${thanThuMapHtml(state)}<div>${thanThuHtml(state)}</div></div></div>`;
  return `<div class="tg-khung"><nav class="the-cot" role="tablist">${nut}</nav><div class="tg-mat the-${the}">${body}</div></div>`;
}
