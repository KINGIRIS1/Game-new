// Thẻ của bảng Tướng (`bangTuong.ts`) và bảng truyện đang có: chỉ đọc state, không nạp phần vẽ, để vòng nút, dock dùng
// được mà không kéo theo ảnh thần thú, hình tướng.

import type { HeroKind } from '../game/battle';
import { caoLoJoined, caoLoResting } from '../game/caoLo';
import { HAI_BA_KINDS, haiBaJoined, haiBaResting } from '../game/chuong5';
import { advJoined, advLook, advResting, wallRings } from '../game/coLoa';
import { daMo } from '../game/daNgoai';
import { RINGS_NEEDED } from '../game/defs';
import type { GameState } from '../game/game';
import { giongLook, giongReady, giongResting } from '../game/giong';
import { giftCount, sonJoined, sonLook, sonResting } from '../game/son';
import { doMo } from '../game/trangBi';
import { vi } from '../text/vi';

/** Bốn thẻ của bảng Tướng. */
export type TuongThe = 'trang' | 'sucManh' | 'truyen' | 'thanThu';
export const TUONG_THE: TuongThe[] = ['trang', 'sucManh', 'truyen', 'thanThu'];

/** Bốn bảng truyện của thẻ Truyện. */
export type TruyenId = 'giong' | 'son' | 'adv' | 'caoLo';

/** Một bảng truyện ở thẻ Truyện: dấu ⚔️ sẵn sàng, 💤 đang nghỉ, hay tiến độ tới khi tướng về. */
export interface TruyenMuc {
  id: TruyenId;
  icon: string;
  name: string;
  mark: string;
  /** Tướng của bảng truyện, khi đã về (nút sang thẻ Trang bị). */
  hero: HeroKind | null;
}

/** Các bảng truyện đang có: tướng đang ở kinh đô, hay đã đi mà còn đang nghỉ (để người chơi khỏi xuất quân thiếu tướng). */
export function truyenCo(state: GameState): TruyenMuc[] {
  const list: TruyenMuc[] = [];
  const look = giongLook(state);
  if (look) {
    const mark = giongReady(state) ? (giongResting(state) ? '💤' : '⚔️') : `${state.giong.fed}/5`;
    list.push({ id: 'giong', icon: vi.giongLooks[look].icon, name: vi.ui.giong, mark, hero: giongReady(state) ? 'giong' : null });
  } else if (state.giong.ascended && giongResting(state)) {
    // Gióng đã về trời thì không đứng ở kinh đô, nhưng vẫn báo khi đang kiệt sức.
    list.push({ id: 'giong', icon: '🐎', name: vi.ui.giong, mark: '💤', hero: 'giong' });
  }
  const sLook = sonLook(state);
  if (sLook) {
    const mark = sonJoined(state) ? (sonResting(state) ? '💤' : '⚔️') : `${giftCount(state)}/5`;
    list.push({ id: 'son', icon: vi.sonLooks[sLook].icon, name: vi.ui.son, mark, hero: sonJoined(state) ? 'sonTinh' : null });
  } else if (state.son.won && sonResting(state)) {
    list.push({ id: 'son', icon: '⛰️', name: vi.ui.son, mark: '💤', hero: 'sonTinh' });
  }
  const aLook = advLook(state);
  if (aLook) {
    const mark = advJoined(state) ? (advResting(state) ? '💤' : '⚔️') : `${Math.min(wallRings(state), RINGS_NEEDED)}/${RINGS_NEEDED}`;
    list.push({ id: 'adv', icon: vi.advLooks[aLook].icon, name: vi.ui.adv, mark, hero: advJoined(state) ? 'anDuong' : null });
  } else if (state.adv.bien && advResting(state)) {
    // Vua đã xuống biển thì không đứng ở Điện, nhưng vẫn báo khi đang kiệt sức (vẫn ra trận ở màn 17–25).
    list.push({ id: 'adv', icon: '🏹', name: vi.ui.adv, mark: '💤', hero: 'anDuong' });
  }
  // Cao Lỗ cầm quân từ màn 25.
  if (caoLoJoined(state)) list.push({ id: 'caoLo', icon: vi.ui.tuongIcons.caoLo, name: vi.ui.caoLo, mark: caoLoResting(state) ? '💤' : '⚔️', hero: 'caoLo' });
  return list;
}

/** Có tướng nào đang sẵn sàng ra trận (dấu ⚔️ trên thẻ Tướng ở dock). */
export function tuongSan(state: GameState): boolean {
  return truyenCo(state).some((m) => m.mark === '⚔️') || (haiBaJoined(state) && HAI_BA_KINDS.some((k) => !haiBaResting(state, k)));
}

/** Các thẻ đang có: Trang bị khi đồ đã mở, Sức mạnh từ khi thắng màn đầu (huân công), Truyện, Thần thú khi dã ngoại mở. */
export function tuongTheCo(state: GameState): TuongThe[] {
  const co: Record<TuongThe, boolean> = {
    trang: doMo(state),
    sucManh: doMo(state) || state.campaign.cleared > 0,
    truyen: truyenCo(state).length > 0,
    thanThu: daMo(state),
  };
  return TUONG_THE.filter((k) => co[k]);
}

/** Thẻ mở mặc định: Trang bị khi đã có, không thì thẻ đầu đang có. */
export function theMacDinh(state: GameState): TuongThe {
  return tuongTheCo(state)[0] ?? 'truyen';
}
