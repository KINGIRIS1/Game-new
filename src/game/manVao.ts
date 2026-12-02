// Màn hình vào game: tóm tắt bản lưu để người chơi biết mình đang ở đâu trước khi vào kinh đô.

import { inChapter4 } from './chuong4';
import { inChapter5 } from './chuong5';
import { inChapter3 } from './coLoa';
import type { Chapter } from './defs';
import { dienLevel, type GameState } from './game';
import { kinhDoCua, type KinhDo } from './kinhDo';
import { inChapter2 } from './son';

export type TomTat = {
  /** Chưa xem đoạn truyện mở đầu: coi như game mới, nút là Bắt đầu. */
  moi: boolean;
  chapter: Chapter;
  /** Kinh đô mang tên gì ở đời đang chơi (Phong Châu, Cổ Loa, Mê Linh): ô Điện ghi tên Điện theo kinh đô. */
  kinhDo: KinhDo;
  dien: number;
  dan: number;
  /** Đã xem màn hình Hết truyện: chương 4 khi chưa sang chương 5 (sang rồi thì truyện còn tiếp), hay chương 5. */
  hetTruyen: boolean;
  /** Đã vắng bao lâu kể từ lần chơi trước (ms). */
  vang: number;
};

/** Chương đang chơi, theo nhiệm vụ đã nhận. */
export function chapterOf(s: GameState): Chapter {
  if (inChapter5(s)) return 5;
  if (inChapter4(s)) return 4;
  if (inChapter3(s)) return 3;
  if (inChapter2(s)) return 2;
  return 1;
}

export function tomTat(s: GameState, now: number): TomTat {
  return {
    // Chưa xem đoạn truyện nào (kể cả lời mở Con Rồng cháu Tiên) mới là game mới.
    moi: s.story.seen.length === 0,
    chapter: chapterOf(s),
    kinhDo: kinhDoCua(s),
    dien: dienLevel(s),
    dan: s.dan,
    // Hết truyện chương 4 rồi sang chương 5 thì lại đang kể, tới khi hết truyện chương 5.
    hetTruyen: s.story.seen.includes('hetTruyen5') || (s.story.seen.includes('hetTruyen') && !inChapter5(s)),
    vang: Math.max(0, now - s.lastSeen),
  };
}
