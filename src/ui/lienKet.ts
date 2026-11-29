// Giao diện liên kết tướng (luật ở `game/lienKet.ts`): mục Liên kết trong bảng tướng, huy hiệu liên kết đang bật ở chỗ
// chọn đội, dòng thêm thân ở bảng kết quả trận.

import { HERO_KINDS, type HeroKind } from '../game/battle';
import { LIEN_KET, type LkTuong } from '../game/defs';
import type { GameState } from '../game/game';
import { capLienKet, chiSoLk, daVe, lienKetBat, lienKetCua, phanLk, thanCan, thanCua, type LkBat, type ThanGhi } from '../game/lienKet';
import { laTuongTt } from '../game/tuongTt';
import { vi } from '../text/vi';
import type { AnhTuong } from './trangBi';

const laHero = (t: LkTuong): t is HeroKind => (HERO_KINDS as string[]).includes(t);

/** Tên người trong liên kết (tướng truyện, tướng dã ngoại, tướng truyền thuyết). */
export function tenLk(t: LkTuong): string {
  if (laTuongTt(t)) return (vi.ui.heroNames as Record<string, string>)[t] ?? vi.lienKet.ttTen[t];
  return vi.ui.tuongNames[t];
}

/** Biểu tượng người trong liên kết. */
export function iconLk(t: LkTuong): string {
  if (laTuongTt(t)) return (vi.ui.tuongIcons as Record<string, string>)[t] ?? vi.lienKet.ttIcon[t];
  return vi.ui.tuongIcons[t];
}

/** Ảnh bán thân (nếu là tướng có hình) hay biểu tượng. */
function mat(t: LkTuong, anh: AnhTuong | null): string {
  const src = laHero(t) ? (anh?.ban(t) ?? null) : null;
  return src ? `<img class="lk-ban" src="${src}" alt="" draggable="false">` : `<span class="lk-ban ic">${iconLk(t)}</span>`;
}

const pct = (v: number) => `+${Math.round(v * 100)}%`;

/** Chỉ số liên kết `id` cộng ở cấp `cap`. */
function chiSoDong(id: keyof typeof LIEN_KET, cap: 1 | 2 | 3): string {
  return LIEN_KET[id].chiSo.map((k) => `${vi.trangBi.chiSo[k].icon} ${vi.trangBi.chiSo[k].name} ${pct(phanLk(k, cap))}`).join(' · ');
}

/** Mục Liên kết trong thẻ Chi tiết của bảng tướng `kind`. */
export function lienKetTuongHtml(s: GameState, kind: HeroKind, anh: AnhTuong | null): string {
  const L = vi.lienKet;
  const ids = lienKetCua(kind);
  if (!ids.length) return `<div class="lk-box"><h4>${L.icon} ${L.tieuDe}</h4><p class="muted">${L.khong}</p></div>`;
  const rows = ids
    .map((id) => {
      const def = LIEN_KET[id];
      const than = thanCua(s, id);
      const cap = capLienKet(than);
      const ai = def.ai
        .map((t) => `<span class="lk-ai ${daVe(s, t) ? '' : 'xa'}" title="${tenLk(t)}${daVe(s, t) ? '' : ` (${L.chuaVe})`}">${mat(t, anh)}<small>${tenLk(t)}</small></span>`)
        .join('');
      return `<div class="lk-row">
        <div class="lk-dau"><b>${L.ten[id]}</b><span class="lk-cap">${L.cap(cap)}</span></div>
        <div class="lk-ais">${ai}</div>
        <small class="muted">${L.loi[id]} · ${L.can(def.can, def.ai.length)}</small>
        <small>${chiSoDong(id, cap)} · <span class="muted">${L.than(than, thanCan(than))}</span></small>
      </div>`;
    })
    .join('');
  // Ở phó bản, giữ kinh đô (tướng cố định theo chương), tướng này đang được cộng bao nhiêu.
  const bat = lienKetBat(s, [kind], 'duyen');
  const lk = chiSoLk(kind, bat);
  const dang = (Object.keys(lk) as (keyof typeof lk)[])
    .filter((k) => k !== 'bo4' && (lk[k] as number) > 0)
    .map((k) => `${vi.trangBi.chiSo[k as keyof typeof vi.trangBi.chiSo].icon} ${pct(lk[k] as number)}`)
    .join(' · ');
  return `<div class="lk-box">
    <h4>${L.icon} ${L.tieuDe}</h4>
    ${rows}
    ${dang ? `<p class="lk-dang">${L.phoBan}: <b>${dang}</b></p>` : ''}
    <p class="muted lk-luat">${L.luat} ${L.phoi}</p>
  </div>`;
}

/** Huy hiệu các liên kết đang bật (chỗ chọn đội, bảng xếp quân). Không có thì rỗng, hay dòng "chưa bật" nếu `rong`. */
export function lkHuyHieu(bat: readonly LkBat[], rong = false): string {
  const L = vi.lienKet;
  if (!bat.length) return rong ? `<div class="lk-bat"><small class="muted">${L.icon} ${L.chuaBat}</small></div>` : '';
  const chips = bat.map((x) => `<span class="lk-chip" title="${L.loi[x.id]}">${L.icon} ${L.ten[x.id]} <b>${x.cap}</b></span>`).join('');
  return `<div class="lk-bat"><small>${L.dangBat}:</small>${chips}</div>`;
}

/** Dòng thêm thân ở bảng kết quả trận. */
export function thanHtml(than: readonly ThanGhi[] | undefined): string {
  if (!than?.length) return '';
  const L = vi.lienKet;
  return `<div class="lk-than">${than
    .map((t) => `<div class="${t.len ? 'len' : ''}">${L.icon} ${t.len ? L.lenCap(L.ten[t.id], t.cap) : L.them(L.ten[t.id])}</div>`)
    .join('')}</div>`;
}
