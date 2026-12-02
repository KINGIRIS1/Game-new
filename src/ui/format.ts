// Định dạng chữ và số dùng chung cho các phần giao diện.

import { RESOURCE_IDS, isBridge, type Cost, type SkillId } from '../game/defs';
import type { Building, GameState } from '../game/game';
import { kinhDoCua, ngaiCua } from '../game/kinhDo';
import { vi } from '../text/vi';

/** Đường dẫn ảnh biểu tượng kỹ năng tướng vẽ bằng AI trong `public/anh-ky-nang/`. */
export function skillIconUrl(k: SkillId): string {
  return `${import.meta.env.BASE_URL}anh-ky-nang/${k}.webp`;
}

/** Thẻ `<img>` biểu tượng kỹ năng tướng vẽ bằng AI. */
export function skillIconImg(k: SkillId, cls = 'sk-ic'): string {
  return `<img class="${cls}" src="${skillIconUrl(k)}" alt="" draggable="false" decoding="async">`;
}

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const fmt = (n: number) => Math.floor(n).toLocaleString('vi-VN');

/** Số gọn cho dải tài nguyên: 531 · 6,1k · 48,6k · 123k · 1,2tr (đủ chỗ năm tài nguyên trên màn hẹp). */
export function fmtShort(n: number): string {
  const v = Math.floor(n);
  const one = (x: number) => x.toLocaleString('vi-VN', { minimumFractionDigits: x < 100 ? 1 : 0, maximumFractionDigits: x < 100 ? 1 : 0 });
  if (v >= 1e6) return `${one(v / 1e6)}tr`;
  if (v >= 1000) return `${one(v / 1000)}k`;
  return fmt(v);
}

/** Giá hoặc phần thưởng; tô đỏ phần còn thiếu khi có `state`. */
export function costHtml(state: GameState | null, cost: Cost): string {
  const parts = RESOURCE_IDS.filter((r) => (cost[r] ?? 0) > 0).map((r) => {
    const lack = state && state.resources[r] < (cost[r] ?? 0);
    return `<span class="${lack ? 'lack' : ''}">${vi.resources[r].icon} ${fmt(cost[r]!)}</span>`;
  });
  return parts.length ? `<span class="cost">${parts.join('')}</span>` : vi.ui.free;
}

/**
 * Tên hiển thị của công trình, tính cả lũy tre đã đắp thành đất và đê đã kè đá. Có `s` thì Điện mang tên theo kinh đô
 * của đời đang chơi (Điện Vua Hùng, Điện Cổ Loa, Điện Mê Linh: `kinhDoCua`).
 */
export function buildingName(b: Pick<Building, 'type' | 'level'>, s?: GameState): string {
  if (b.type === 'dien' && s) return vi.kinhDo.dien[kinhDoCua(s)];
  if (b.type === 'luy' && b.level >= 2) return vi.ui.wallEarth;
  if (isBridge(b.type)) return vi.ui.bridgeName(b.level, b.type === 'cauSongDa' ? vi.ui.songDa : vi.ui.songThao);
  if (b.type === 'de' && b.level >= 2) return vi.ui.dikeStone;
  return vi.buildings[b.type].name;
}

/** Lời tả công trình; Điện tả theo người đang ngồi ngai (`ngaiCua`) khi có `s`. */
export function buildingDesc(type: Building['type'], s?: GameState): string {
  if (type === 'dien' && s) return `${vi.kinhDo.moTa[ngaiCua(s)]} ${vi.kinhDo.nangCap}`;
  return vi.buildings[type].desc;
}
