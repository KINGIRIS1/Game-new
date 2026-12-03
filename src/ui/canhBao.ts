// Lời báo đỏ trước khi xuất quân (tướng kiệt sức, Đền Phù Đổng hư). Tách riêng khỏi `campaign.ts` (nạp phần vẽ) để test
// chạy được không cần trình duyệt.
import type { HeroSetup } from '../game/battle';
import { stageDef } from '../game/campaign';
import { HAI_BA_KINDS, haiBaJoined, haiBaResting, isHaiBa } from '../game/chuong5';
import type { Chapter } from '../game/defs';
import type { GameState } from '../game/game';
import { heroFor, restingHero } from '../game/son';
import { challengeOf } from '../game/thuThach';
import { vi } from '../text/vi';
import { esc } from './format';

/** Đền Phù Đổng đã dựng mà đang hư: quân ta mất phần cộng thêm của đền. */
const templeDamaged = (state: GameState) => state.buildings.some((b) => b.type === 'denPhuDong' && b.damaged);

/**
 * Lời báo đỏ trước khi xuất quân: tướng lẽ ra ra trận đang kiệt sức (ai ra thay, hay không có tướng),
 * Đền Phù Đổng đang hư. `ra`: xem `warningsFor`.
 */
export function battleWarnings(state: GameState, stage: number, challenge = false, ra?: readonly HeroSetup[]): string {
  // Thử thách Không tướng: không tướng nào ra trận, nên không cần báo tướng kiệt sức.
  return warningsFor(state, stageDef(stage)?.chapter ?? 1, stage, challenge && challengeOf(stage)?.kind === 'khongTuong', ra);
}

/**
 * Lời báo đỏ trước một trận ngoài bãi có tướng như trận chương `chapter` (màn `stage` nếu là màn phó bản). `ra`: trận
 * cho chọn tướng (thử thách, đánh đồn) thì là tướng sẽ ra trận theo lựa chọn; tướng ấy khỏe thì khỏi báo tướng chọn sẵn
 * kiệt sức (thẻ chọn tướng đã mờ người nghỉ), chỉ báo khi không còn ai ra trận.
 */
export function warningsFor(state: GameState, chapter: Chapter, stage?: number, heroless = false, ra?: readonly HeroSetup[]): string {
  const out: string[] = [];
  const coHaiBa = !ra || ra.some((h) => isHaiBa(h.kind));
  // Chương 5: báo từng bà đang kiệt sức; một bà nghỉ thì bà kia ra trận một mình, cả hai nghỉ thì màn khóa.
  const haiBa = !heroless && chapter === 5 && haiBaJoined(state) && coHaiBa;
  const rest = heroless || haiBa || (ra && ra.length) ? null : restingHero(state, chapter, stage);
  if (haiBa) {
    const resting = HAI_BA_KINDS.filter((k) => haiBaResting(state, k));
    for (const k of resting) {
      const secs = Math.ceil((state.haiBa[k] - state.clock) / 1000);
      const other = HAI_BA_KINDS.find((o) => o !== k)!;
      const tail = resting.length === 1 ? ` ${vi.ui.heroStandIn(vi.ui.heroNames[other])}` : '';
      out.push(`💤 ${vi.ui.heroRestWarn(vi.ui.heroNames[k], secs)}${tail}`);
    }
  }
  if (rest) {
    const standIn = ra ? null : heroFor(state, chapter, stage);
    const tail = standIn ? vi.ui.heroStandIn(vi.ui.heroNames[standIn.kind]) : vi.ui.noHeroWarn;
    out.push(`💤 ${vi.ui.heroRestWarn(vi.ui.heroNames[rest.kind], rest.secs)} ${tail}`);
  }
  if (templeDamaged(state)) out.push(`🏮 ${vi.ui.templeDamaged}`);
  return out.map((t) => `<p class="why warn">${esc(t)}</p>`).join('');
}
