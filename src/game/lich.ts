// Lịch: gom mọi đồng hồ đang chạy của game vào một chỗ (đợt 10 của bản rà soát, C3 🟢 11; docs/thiet-ke.md mục Lạc
// hầu và bản lưu: Lịch). Chỉ đọc state, không đổi luật. Hai loại đồng hồ: đồng hồ chơi (`state.clock`, chỉ chạy lúc
// đang chơi, trừ bữa thần thú hồi cả lúc vắng) và giờ thật (theo tuần giờ Việt Nam, chạy cả lúc tắt máy).

import { daMo, bossCho } from './daNgoai';
import { DAO_IDS } from './dao';
import type { QuanDaoId } from './bien';
import { THAN_THU_NUOI, type DaMapId, type Foe } from './defs';
import type { GameState } from './game';
import { giacDangDanh, giacRutLuc, giacToiLuc } from './giacChung';
import { loiDaiMo, tuanCon, tuanCua } from './loiDai';
import { tetOpen } from './tet';
import { buaCho } from './thanThu';
import { yeuDangDanh, yeuRutLuc, yeuToiLuc } from './truYeu';
import { choDoiChuc, muaCon, vietNamMo } from './vietNam';

/** Các đồng hồ trên Lịch. */
export type LichId = 'giac' | 'thuyen' | 'tet' | 'bua' | 'boss' | 'dao' | 'loi' | 'giacChung' | 'yeu' | 'ky' | 'chuc';

/**
 * Một dòng Lịch. `trang`: `cho` là chờ tới mốc sau `con` mili giây; `dang` là đang diễn ra, còn `con` mili giây thì
 * hết; `san` là đã sẵn (bữa thú đầy, boss đang chờ trên map), `con` bằng 0.
 */
export interface LichMuc {
  id: LichId;
  /** `choi`: đồng hồ chơi; `that`: giờ thật. */
  gio: 'choi' | 'that';
  trang: 'cho' | 'dang' | 'san';
  con: number;
  /** Đợt giặc đang báo, đang đánh kinh đô. */
  foe?: Foe;
  /** Map dã ngoại của boss. */
  map?: DaMapId;
  /** Quần đảo của đợt giặc đảo. */
  dao?: QuanDaoId;
}

const sau = (ms: number): number => Math.max(0, ms);

/** Đồng hồ chơi: giặc kinh đô, thuyền buôn, Tết, bữa thú, boss dã ngoại, giặc đảo. */
function dongHoChoi(s: GameState): LichMuc[] {
  const out: LichMuc[] = [];
  const r = s.raid;
  if (r.phase === 'battle') out.push({ id: 'giac', gio: 'choi', trang: 'dang', con: 0, foe: r.foe });
  else if (r.phase === 'warning') out.push({ id: 'giac', gio: 'choi', trang: 'cho', con: sau(r.startsAt - s.clock), foe: r.foe });
  else if (r.nextAt !== null) out.push({ id: 'giac', gio: 'choi', trang: 'cho', con: sau(r.nextAt - s.clock) });
  if (s.buildings.some((b) => b.type === 'ben')) {
    const m = s.merchant;
    out.push(m.visit ? { id: 'thuyen', gio: 'choi', trang: 'dang', con: sau(m.visit.leavesAt - s.clock) } : { id: 'thuyen', gio: 'choi', trang: 'cho', con: sau(m.nextAt - s.clock) });
  }
  if (s.tet.nextAt !== null) {
    out.push(tetOpen(s) ? { id: 'tet', gio: 'choi', trang: 'dang', con: sau(s.tet.openUntil - s.clock) } : { id: 'tet', gio: 'choi', trang: 'cho', con: sau(s.tet.nextAt - s.clock) });
  }
  if (daMo(s)) {
    const bua = s.thanThu?.bua ?? THAN_THU_NUOI.buaMax;
    out.push(bua >= THAN_THU_NUOI.buaMax ? { id: 'bua', gio: 'choi', trang: 'san', con: 0 } : { id: 'bua', gio: 'choi', trang: 'cho', con: buaCho(s) * 1000 });
    const map = s.daNgoai.map as DaMapId;
    const cho = bossCho(s, map);
    out.push(cho > 0 ? { id: 'boss', gio: 'choi', trang: 'cho', con: cho * 1000, map } : { id: 'boss', gio: 'choi', trang: 'san', con: 0, map });
  }
  for (const dao of DAO_IDS) {
    const t = s.dao[dao].sau;
    if (t !== null) out.push({ id: 'dao', gio: 'choi', trang: 'cho', con: sau(t - s.clock), dao });
  }
  return out;
}

/** Giờ thật: tuần Lôi đài, giặc chung, Trừ yêu, kỳ thi đua, chờ đổi chức. */
function gioThat(s: GameState, now: number): LichMuc[] {
  const out: LichMuc[] = [];
  if (loiDaiMo(s)) out.push({ id: 'loi', gio: 'that', trang: 'cho', con: tuanCon(now) });
  if (!vietNamMo(s)) return out;
  const tuan = tuanCua(now);
  const g = giacDangDanh(now);
  out.push(g !== null ? { id: 'giacChung', gio: 'that', trang: 'dang', con: sau(giacRutLuc(g) - now) } : { id: 'giacChung', gio: 'that', trang: 'cho', con: sau(giacToiLuc(tuan) - now) });
  const y = yeuDangDanh(now);
  if (y !== null) out.push({ id: 'yeu', gio: 'that', trang: 'dang', con: sau(yeuRutLuc(y) - now) });
  else out.push({ id: 'yeu', gio: 'that', trang: 'cho', con: sau(yeuToiLuc(now < yeuToiLuc(tuan) ? tuan : tuan + 1) - now) });
  out.push({ id: 'ky', gio: 'that', trang: 'cho', con: muaCon(now) });
  const chuc = choDoiChuc(s, now);
  if (chuc > 0) out.push({ id: 'chuc', gio: 'that', trang: 'cho', con: chuc });
  return out;
}

/** Mọi đồng hồ đang chạy lúc `now` (giờ thật, mili giây), đồng hồ chơi trước. */
export function lichCua(s: GameState, now: number): LichMuc[] {
  return [...dongHoChoi(s), ...gioThat(s, now)];
}

/** Khóa phân biệt các dòng cùng loại (giặc đảo mỗi quần đảo một dòng). */
export const khoaLich = (m: LichMuc): string => (m.dao ? `${m.id}:${m.dao}` : m.id);
