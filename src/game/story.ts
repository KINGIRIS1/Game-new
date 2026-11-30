// Các đoạn truyện của chương 1 (Thánh Gióng), chương 2 (Sơn Tinh, Thủy Tinh), chương 3 (An Dương Vương),
// chương 4 (Mị Châu, Trọng Thủy) và chương 5 (Hai Bà Trưng):
// kể mỗi đoạn một lần, đúng thứ tự.

import { benKiaOpen } from './benKia';
import { CAO_LO_AT, LONG_NGONG_AT, advAtSea } from './caoLo';
import { inChapter4 } from './chuong4';
import { HIEU_TRIEU_AT, LANG_BAC_AT, LUY_LAU_AT, chuong5Won, inChapter5, maVienCame } from './chuong5';
import { advJoined, inChapter3, ruaVangCame } from './coLoa';
import { TUONG_DA_IDS } from './defs';
import type { GameState, StoryId } from './game';
import { giongAppeared, giongReady } from './giong';
import { inChapter2, sonJoined } from './son';
import { tuongDaVe } from './tuongDa';
import { ttVe } from './tuongTt';

const STORY_ORDER: StoryId[] = [
  'rongTien',
  'mo',
  'suGia',
  'benKia',
  'vuonVai',
  'roiGay',
  'ketChuong',
  'langLieu',
  'kenRe',
  'ruocDau',
  'doiNon',
  'ketChuong2',
  'cotDa',
  'dietYeu',
  'noThan',
  'kimQuy',
  'ketChuong3',
  'cauHon',
  'caoLoCamQuan',
  'layNo',
  'longNgong',
  'ngocTrai',
  'hetTruyen',
  'meLinh',
  'hatMon',
  'trungVuong',
  'phucBa',
  'langBac',
  'songHat',
  'hetTruyen5',
  'anhLinh',
  'baTrieu',
  'trieuQuangPhuc',
  'maiThucLoan',
  'ngoQuyen',
  'lyThuongKiet',
  'thachSanh',
  'coTam',
  'chuDongTu',
  'lieuHanh',
  'lacLongQuan',
];
const STORY_WHEN: Record<StoryId, (s: GameState) => boolean> = {
  // Lời mở đầu Con Rồng cháu Tiên: chỉ game mới (chưa xem đoạn nào, chưa nhận nhiệm vụ nào). Bản lưu cũ không kể lại.
  rongTien: (s) => s.story.seen.length === 0 && s.questIndex === 0,
  mo: () => true,
  suGia: giongAppeared,
  // Điện lên cấp 4: Lạc hầu tâu chuyện bên kia sông, mở cầu và trinh sát.
  benKia: benKiaOpen,
  vuonVai: giongReady,
  roiGay: (s) => s.giong.whipBroken,
  ketChuong: (s) => s.giong.ascended,
  // Chuyện Lang Liêu kể như chuyện xưa, mở Hội Tết.
  langLieu: (s) => s.giong.ascended,
  kenRe: inChapter2,
  ruocDau: sonJoined,
  doiNon: (s) => s.son.non,
  ketChuong2: (s) => s.son.won,
  cotDa: inChapter3,
  dietYeu: ruaVangCame,
  noThan: advJoined,
  kimQuy: (s) => s.adv.kimQuy,
  ketChuong3: (s) => s.adv.won,
  // Vào chương 4: Triệu Đà sai sứ cầu hôn Mị Châu cho Trọng Thủy.
  cauHon: inChapter4,
  // Thắng màn 25: bắt được cướp sông, Cao Lỗ xin cầm quân.
  caoLoCamQuan: (s) => inChapter4(s) && s.campaign.cleared >= CAO_LO_AT,
  // Thắng màn 28: Trọng Thủy tráo lẫy nỏ thần.
  layNo: (s) => s.adv.layTrao,
  // Thắng màn 30: Triệu Đà áp sát thành, nỏ thần mất thiêng; kể trước màn 31 (giữ cổng cho vua rút).
  longNgong: (s) => inChapter4(s) && s.campaign.cleared >= LONG_NGONG_AT,
  // Thắng màn 32: tới biển Mộ Dạ, vua theo Rùa Vàng xuống biển. Sau đó là màn hình Hết truyện.
  ngocTrai: advAtSea,
  hetTruyen: advAtSea,
  // Vào chương 5: đất Mê Linh dưới ách nhà Hán, Hai Bà ra trận.
  meLinh: inChapter5,
  // Thắng màn 33: Tô Định giết Thi Sách, Hai Bà tế cờ ở cửa sông Hát. Trưng Nhị có Hiệu triệu.
  hatMon: (s) => inChapter5(s) && s.campaign.cleared >= HIEU_TRIEU_AT,
  // Thắng màn 36: Tô Định bỏ trốn, Trưng Trắc lên ngôi.
  trungVuong: (s) => inChapter5(s) && s.campaign.cleared >= LUY_LAU_AT,
  // Thắng màn 37: Mã Viện đem thủy quân sang, lâu thuyền Hán tới đánh kinh đô.
  phucBa: maVienCame,
  // Thắng màn 39: đánh lớn ở Lãng Bạc, Hai Bà lui về Cấm Khê.
  langBac: (s) => inChapter5(s) && s.campaign.cleared >= LANG_BAC_AT,
  // Thắng màn 40: giữ Cấm Khê cho dân rút về núi, Hai Bà gieo mình xuống sông Hát. Sau đó là màn hình Hết truyện mới.
  songHat: chuong5Won,
  hetTruyen5: chuong5Won,
  // Ngay sau Hết truyện chương 5: anh linh các đời về chầu, dẫn sang dã ngoại map 6–10. Bản lưu cũ đã đón tướng dã
  // ngoại nào rồi thì không kể (thẻ cuối mời đi đón các vị).
  anhLinh: (s) => chuong5Won(s) && !TUONG_DA_IDS.some((id) => tuongDaVe(s, id)),
  // Hạ boss map 6 dã ngoại lần đầu: Bà Triệu về theo đội dã ngoại.
  baTrieu: (s) => tuongDaVe(s, 'baTrieu'),
  // Hạ boss map 7 lần đầu: Triệu Quang Phục về.
  trieuQuangPhuc: (s) => tuongDaVe(s, 'trieuQuangPhuc'),
  // Hạ boss map 8 lần đầu: Mai Thúc Loan về.
  maiThucLoan: (s) => tuongDaVe(s, 'maiThucLoan'),
  // Hạ boss map 9 lần đầu: Ngô Quyền về.
  ngoQuyen: (s) => tuongDaVe(s, 'ngoQuyen'),
  // Hạ boss map 10 lần đầu: Lý Thường Kiệt về.
  lyThuongKiet: (s) => tuongDaVe(s, 'lyThuongKiet'),
  // Thắng tầng Thử tài lần đầu: tướng truyền thuyết về.
  thachSanh: (s) => ttVe(s, 'thachSanh'),
  coTam: (s) => ttVe(s, 'coTam'),
  chuDongTu: (s) => ttVe(s, 'chuDongTu'),
  lieuHanh: (s) => ttVe(s, 'lieuHanh'),
  lacLongQuan: (s) => ttVe(s, 'lacLongQuan'),
};

/** Đoạn truyện đến lúc kể mà người chơi chưa xem, theo đúng thứ tự. */
export function pendingStory(s: GameState): StoryId | null {
  return STORY_ORDER.find((id) => !s.story.seen.includes(id) && STORY_WHEN[id](s)) ?? null;
}

export function markStory(s: GameState, id: StoryId): void {
  if (!s.story.seen.includes(id)) s.story.seen.push(id);
}
