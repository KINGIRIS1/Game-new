// Ngân hàng lời dân trò chuyện ở kinh đô (bong bóng trên đầu người dân, `ui/loiDan.ts`; chọn lời ở `game/loiDan.ts`).
// Chỉ để nhìn: không luật nào đọc tới, bản lưu không đổi. Mỗi mục là một câu lẻ (`a`) hay một lượt đối đáp (`a` rồi
// người khác đáp `b`). Câu ngắn (tối đa 64 ký tự) cho vừa bong bóng hai dòng. Giọng mộc mạc của dân thành phố mới năm
// 2350 (`docs/de-xuat/vien-tuong.md`); tiền là tín chỉ, người chơi là "trạm trưởng", nhóm `lacHau` là Sao Mai.

import type { BuildingType } from '../game/defs';
import type { Foe, StoryId } from '../game/game';

/** Nhóm người nói: theo nghề (thợ xẻ, thợ mộc chung một nhóm; lang y, người hái thuốc chung một nhóm). */
export type NhomDan = 'nong' | 'buon' | 'thoDa' | 'thoRen' | 'giuKho' | 'phuNu' | 'lacHau' | 'linhGac' | 'moc' | 'nguDan' | 'thuoc' | 'xay';

export const NHOM_DAN: readonly NhomDan[] = ['nong', 'buon', 'thoDa', 'thoRen', 'giuKho', 'phuNu', 'lacHau', 'linhGac', 'moc', 'nguDan', 'thuoc', 'xay'];

/** Hoàn cảnh có lời riêng: buổi trong ngày, Tết, giặc sắp tới, lũ, đêm yêu tinh, thiếu gạo, vừa đánh xong, chương truyện. */
export type HoanCanh =
  | 'rang'
  | 'chieu'
  | 'dem'
  | 'tet'
  | 'giacAn'
  | 'giacTrieu'
  | 'giacHan'
  | 'lu'
  | 'yeu'
  | 'doi'
  | 'thang'
  | 'thua'
  | 'c1'
  | 'c2'
  | 'c3'
  | 'c4'
  | 'c5';

/** Chỗ người nói đứng: loại công trình, hay giàn giáo quanh công trình đang xây (`xay`). */
export type ChoDan = BuildingType | 'xay';

export interface LoiMuc {
  a: string;
  /** Người khác đáp lại. */
  b?: string;
  /** Chỉ nói ở các chỗ này. */
  o?: readonly ChoDan[];
  /** Lời hoàn cảnh: chỉ nhóm này nói (không ghi thì ai cũng nói được). */
  nghe?: readonly NhomDan[];
  /** Người đáp thuộc nhóm nào. Lời theo nghề không ghi thì người cùng nghề đáp; lời hoàn cảnh không ghi thì ai cũng đáp. */
  ban?: readonly NhomDan[];
  /** Chỉ nói khi đã xem đoạn truyện này. */
  sau?: StoryId;
  /** Chỉ nói khi chưa xem đoạn truyện này (dân không kể trước truyện). */
  truoc?: StoryId;
  /** Chỉ nói khi giặc đang báo trước là một trong các loại này (câu nói về thuyền giặc chỉ khi giặc đi thuyền tới). */
  foe?: readonly Foe[];
}

/** Lời theo nghề. */
export const LOI_NGHE: Record<NhomDan, readonly LoiMuc[]> = {
  nong: [
    { a: 'Lúa trổ đòng rồi, ít bữa nữa là máy gặt chạy.', b: 'Năm nay trời thương, hạt nào cũng mẩy.' },
    { a: 'Trông trời, trông đất, trông mây…', b: '…trông mưa, trông nắng, trông ngày, trông đêm!' },
    { a: 'Ruộng này máy cày ba lượt, đất tơi như cám.', b: 'Đất tốt thì lúa tốt, công chẳng phí đâu.' },
    { a: 'Bờ ruộng lở rồi, chiều nay đắp lại nhé?', b: 'Ừ, kẻo nước chảy hết sang ruộng bên.' },
    { a: 'Máy cấy chạy lệch hàng, cong như đuôi tôm kìa!', b: 'Thẳng hay cong thì lúa cũng lên mà.' },
    { a: 'Cò trắng về đầy đồng, sắp mưa đấy.', b: 'Mưa thì tốt lúa, khỏi phải bơm nước.' },
    { a: 'Năm ngoái gặt muộn, chuột ăn mất nửa ruộng.', b: 'Năm nay lúa chín là gặt ngay, chớ chần chừ.' },
    { a: 'Nhất nước, nhì phân, tam cần, tứ giống.' },
    { a: 'Tay lấm chân bùn mà bụng no là vui rồi.' },
    { a: 'Chỉnh máy cấy cả buổi chưa xong, mỏi rã lưng.' },
    { a: 'Mạ non xanh mướt, nhìn mà sướng mắt.' },
    { a: 'Con lợn nái sắp đẻ rồi đấy.', b: 'Đẻ cả đàn thì Tết này có thịt gói bánh.', o: ['chuongLon'] },
    { a: 'Cám hết rồi, mai phải cho máy xay thêm thóc.', o: ['chuongLon'] },
    { a: 'Nếp cái hoa vàng thơm lắm, để dành gói bánh.', b: 'Đồ xôi thì phải nếp này mới dẻo.', o: ['ruongNep'] },
  ],
  buon: [
    { a: 'Xuồng hàng sắp cập bến, sửa soạn hàng đi.', b: 'Lần này đổi lấy muối với pin nhé.' },
    { a: 'Lái buôn phương xa trả giá cao lắm.', b: 'Cao thì cũng phải mặc cả, chớ dễ dãi.' },
    { a: 'Nghe nói dưới xuôi vớt được cả kho linh kiện cũ.', b: 'Thật thế thì mình chạy xuồng xuống ngay!' },
    { a: 'Hôm nay bến đông người thật.', b: 'Đông thì vui, mà giữ thẻ tín chỉ cho kỹ.' },
    { a: 'Xuồng đi ngược sông Thao mấy ngày mới tới?', b: 'Pin đầy thì hai ngày, nước xiết thì cả tuần.' },
    { a: 'Buôn có bạn, bán có phường.' },
    { a: 'Tín chỉ nhiều thế này, đổi được cả xuồng muối.' },
    { a: 'Ai mua mắm tôm, cá khô đây!' },
    { a: 'Gió nồm thổi về, buồm phụ của xuồng căng lắm.' },
  ],
  thoDa: [
    { a: 'Khối bê tông này nặng quá, ba người chưa nổi.', b: 'Gọi robot nâng tới, đếm một, hai, ba!' },
    { a: 'Cắt cho khéo, kẻo vỡ đôi phí cả buổi.', b: 'Tay tôi quen rồi, khối nào cũng nghe lời.' },
    { a: 'Vật liệu này đem kè bờ đê là chắc nhất.', b: 'Đê vững thì thành yên, mình nghiền thêm.' },
    { a: 'Hôm qua búa máy dội trúng ngón tay, còn sưng.', b: 'Lần sau nhìn búa, chớ nhìn cô hàng xóm!' },
    { a: 'Vật liệu này đem về đắp nền Tháp chỉ huy đấy.', b: 'Thế thì phải chọn khối đẹp nhất.' },
    { a: 'Nước chảy đá mòn.' },
    { a: 'Bụi bê tông bay mù mịt, đeo khẩu trang vào.' },
    { a: 'Chiều nay phải tái chế xong mười khối nữa.' },
  ],
  thoRen: [
    { a: 'Tăng nhiệt lò lên, hợp kim chưa chảy!', b: 'Đỏ rực rồi đây, ép khuôn nhanh tay đi!' },
    { a: 'Tấm giáp này phải tôi hai lần.', b: 'Tôi kỹ thì đạn bắn không thủng, chém không mẻ.' },
    { a: 'Lưỡi cày máy mới đúc xong, đem ra ruộng thử đi.', b: 'Bà con chờ cả tuần rồi đấy.' },
    { a: 'Búa máy của anh nện như sấm, điếc cả tai.', b: 'Không to thì hợp kim nó không sợ!' },
    { a: 'Đúc thêm nòng súng cho xạ thủ nhé.', b: 'Đúc cả nghìn nòng cũng chẳng ngại.' },
    { a: 'Có công mài sắt, có ngày nên kim.' },
    { a: 'Nóng như lò đúc, mồ hôi chảy ròng ròng.' },
    { a: 'Hợp kim nguội thì ép mỏi tay cũng chẳng ăn thua.' },
    { a: 'Pin lò yếu rồi, ai đi thay pin mới?' },
  ],
  giuKho: [
    { a: 'Silo đầy thóc, ăn cả mùa không hết.', b: 'Đầy thì cũng đếm cho kỹ, chuột nó đếm hộ đấy.' },
    { a: 'Bao thóc này ai chở về mà ướt thế?', b: 'Đi qua ruộng gặp mưa, sấy lại là được.' },
    { a: 'Mèo đâu rồi, chuột lại khoét bao!', b: 'Mèo ra sông bắt cá từ sáng rồi.' },
    { a: 'Xe hàng về liên tục, đẩy mỏi cả lưng.', b: 'Xa thì trải đường, gần thì đỡ mỏi chân.' },
    { a: 'Tích cốc phòng cơ, tích y phòng hàn.' },
    { a: 'Thóc vào bao nhiêu, máy ghi sổ bấy nhiêu.' },
    { a: 'Kho sắp đầy, phải dựng thêm silo mới thôi.' },
  ],
  phuNu: [
    { a: 'Xay gạo xong rồi, chiều nay may nốt tấm áo.', b: 'Để dành may áo mới cho thằng cu.' },
    { a: 'Hôm nay nấu canh cua rau đay nhé.', b: 'Thêm quả cà muối nữa là ngon nhất.' },
    { a: 'Thằng cu nhà tôi biết đi rồi đấy.', b: 'Nhanh nhỉ, mai kia lại theo bố ra đồng.' },
    { a: 'Tóc chị dài đẹp quá, chải bằng gì thế?', b: 'Lược sừng của mẹ để lại đấy.' },
    { a: 'Lúa chín vàng đồng, cơm mới thơm cả xóm.' },
    { a: 'Gà nhà ai lại sang bới vườn rau nhà tôi!' },
    { a: 'Ru con ngủ đã, rồi ra bơm nước giếng.' },
    { a: 'Lửa bếp phải đều, bánh mới chín rền.', b: 'Canh nồi bánh cả đêm, mắt díp cả lại.', o: ['bep'] },
    { a: 'Lá dong thủy canh năm nay to bản, xanh mướt.', b: 'Gói bánh thì phải chọn lá bánh tẻ.', o: ['vuon'] },
    { a: 'Nhà sàn mô-đun mát, trưa nằm nghe gió thổi.', o: ['nhaSan'] },
    { a: 'Đặt bó hoa, nhớ người mất thời Đại Thủy.', o: ['denHatMon', 'denRongTien'] },
    { a: 'Chồng đi khơi ba ngày chưa về, lo quá.', o: ['benKhoi'] },
  ],
  lacHau: [
    { a: 'Gác cho cẩn thận, tháp là nơi trạm trưởng làm việc.', b: 'Dạ, con muỗi bay qua cũng không lọt!', ban: ['linhGac'], o: ['dien'] },
    { a: 'Hôm nay có đoàn các bản bên kia sông tới.', b: 'Dạ, tôi đã đứng thẳng lưng từ sáng.', ban: ['linhGac'], o: ['dien'] },
    { a: 'Quà đón khách đã bày đủ chưa?', b: 'Dạ, xôi, gà, trầu cau đủ cả rồi.', ban: ['phuNu'] },
    { a: 'Năm nay mùa màng ra sao, bà con?', b: 'Dạ, nhờ trời, nhà nào cũng đủ ăn.', ban: ['phuNu', 'linhGac'] },
    { a: 'Cảm biến báo đất đủ ẩm, gieo mạ được rồi.', b: 'Để Sao Mai báo trạm trưởng, nhắn các bản.' },
    { a: 'Sao Mai đã tính ngày gieo mạ cho bà con.' },
    { a: 'Việc thành phố bộn bề, trạm trưởng vất vả quá.' },
    { a: 'Đất có lề, quê có thói.' },
    { a: 'Mưa thuận gió hòa, ấy là phúc của muôn dân.' },
    { a: 'Hồ trong thế này, chắc Kim Quy-0 đang ngủ.', o: ['hoKimQuy'] },
  ],
  linhGac: [
    { a: 'Đứng gác cả buổi, mỏi rã chân.', b: 'Ráng lên, đổi phiên là được ăn cơm.' },
    { a: 'Hôm qua tập bắn, tôi trúng bia ba lần.', b: 'Tôi thì bắn trúng cái cột, bị đội trưởng mắng.' },
    { a: 'Nhớ nhà quá, mẹ ở quê chắc đang cấy.', b: 'Giữ yên thành phố là giữ cho mẹ mình đấy.' },
    { a: 'Khiên năng lượng của anh sáng thế!', b: 'Sáng để giặc nhìn thấy mà khiếp.' },
    { a: 'Giặc hay tới lúc mình lơ là, phải canh kỹ.' },
    { a: 'Một, hai! Một, hai! Tập cho đều bước!' },
    { a: 'Còi báo động mà rú lên là phải ra tường ngay.' },
  ],
  moc: [
    { a: 'Tre ép chắc lắm, làm cột trăm năm không mục.', b: 'Chắc thì chắc, mà máy ép kêu cả ngày.' },
    { a: 'Kéo đều tay vào, cưa lệch rồi kìa!', b: 'Anh kéo mạnh quá, tôi theo không kịp.' },
    { a: 'Đẽo cái cán rìu này cho khéo nhé.', b: 'Cán rìu thì phải tre ép ba lớp mới bền.' },
    { a: 'Tre ép này mà đóng xuồng thì tuyệt.', b: 'Để dành cho bến, lái buôn trả giá cao.' },
    { a: 'Tấm này bào nhẵn thín, sờ mát cả tay.' },
    { a: 'Mùn cưa bay đầy tóc, về vợ lại mắng.' },
    { a: 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.' },
  ],
  nguDan: [
    { a: 'Sáng nay chài được mẻ cá chép to.', b: 'Tối nướng lên, rủ cả xóm sang!' },
    { a: 'Lưới rách mấy chỗ rồi, vá lại đi.', b: 'Tại con cá to quá, nó giãy rách cả lưới.' },
    { a: 'Nghe nói ngoài biển có cá to bằng cả thuyền.', b: 'Cá voi đấy, gặp thì tắt máy mà tránh.' },
    { a: 'Chiều nay chạy thuyền ra khúc sông rộng nhé?', b: 'Ừ, chỗ ấy cá rô nhiều lắm.' },
    { a: 'Có cá thì đỡ gạo, nhà nào cũng no.' },
    { a: 'Nước sông đục ngầu, cá lặn hết cả.' },
    { a: 'Thả câu cả buổi, cá chỉ rỉa mồi.' },
    { a: 'Ra khơi phải xem bản tin gió cho kỹ.', o: ['benKhoi'] },
  ],
  thuoc: [
    { a: 'Hái đủ lá chưa, thương binh đang chờ.', b: 'Đủ một gùi rồi, cả lá lốt với rau má.' },
    { a: 'Rừng sau núi có cây thuốc quý lắm.', b: 'Đi thì nhớ đem dao, kẻo gặp rắn.' },
    { a: 'Anh lính hôm qua đã đi lại được rồi.', b: 'Mấy hôm nữa là về căn cứ cầm khiên.' },
    { a: 'Thuốc đắng dã tật, sự thật mất lòng.' },
    { a: 'Lá ngải cứu đắp vết thương là mau lành.' },
    { a: 'Giã thuốc cho nhuyễn, đắp mới ngấm.' },
    { a: 'Gừng già thì cay, lá tía tô thì giải cảm.' },
  ],
  xay: [
    { a: 'Chuyển thêm thép lên đây!', b: 'Từ từ thôi, đổ giàn giáo thì khổ.' },
    { a: 'Cột này dựng nghiêng rồi, chỉnh lại đi.', b: 'Đâu, tại anh đứng nghiêng đấy chứ!' },
    { a: 'Trạm trưởng hỏi bao giờ xong đấy.', b: 'Ít hôm nữa, trạm trưởng đố đúng thì còn nhanh hơn!' },
    { a: 'Thiếu tre ép rồi, ai về kho vác thêm?', b: 'Để tôi đi, tiện ghé uống bát nước vối.' },
    { a: 'Mái này lợp tôn hay lợp pin mặt trời đây?', b: 'Cứ làm cho tốt, lên cấp thì lợp pin.' },
    { a: 'Xây nhà thì phải nện móng cho chắc.' },
    { a: 'Lạt mềm buộc chặt.' },
    { a: 'Đầm đất cho kỹ, một, hai, ba, nện!' },
  ],
};

/** Lời theo hoàn cảnh. */
export const LOI_LUC: Record<HoanCanh, readonly LoiMuc[]> = {
  rang: [
    { a: 'Gà gáy rồi, dậy ra đồng thôi.', nghe: ['nong'] },
    { a: 'Sớm thế đã đi đâu đấy?', b: 'Đi sớm cho kịp con nước.' },
    { a: 'Sương còn đọng trên lá, mát cả người.' },
    { a: 'Mặt trời lên đỏ ối, pin hôm nay sạc đầy.' },
  ],
  chieu: [
    { a: 'Xong việc chưa, về ăn cơm thôi.', b: 'Còn mấy xe hàng nữa, đợi tôi với.' },
    { a: 'Chiều rồi, khói bếp bay lên khắp xóm.' },
    { a: 'Hoàng hôn trên sông Thao đẹp quá.' },
    { a: 'Trâu về chuồng, chim về tổ, người về nhà.' },
  ],
  dem: [
    { a: 'Trăng sáng quá, đom đóm bay đầy bờ ruộng.', b: 'Đẹp thì đẹp, mà muỗi cũng nhiều.' },
    { a: 'Buồn ngủ díp mắt rồi.', b: 'Ráng thêm chút, đèn đường còn sáng mà.' },
    { a: 'Kể chuyện ma đi, cho tỉnh ngủ.', b: 'Thôi, kể xong lại không dám về một mình!' },
    { a: 'Dày sao thì nắng, vắng sao thì mưa.' },
    { a: 'Ếch nhái kêu inh ỏi, chắc sắp mưa.' },
    { a: 'Khuya rồi mà lò vẫn đỏ lửa, mai làm tiếp.', nghe: ['thoRen'] },
    { a: 'Đêm tối càng phải canh cho kỹ.', nghe: ['linhGac'] },
  ],
  tet: [
    { a: 'Tết đến rồi, gói bánh thôi!', b: 'Lá dong, nếp, đậu, thịt, đủ cả rồi.' },
    { a: 'Năm mới chúc nhà anh lúa đầy silo.', b: 'Chúc nhà chị con cháu đầy nhà!' },
    { a: 'Bánh nhà ai gói vuông mà đẹp thế?', b: 'Nhà tôi đấy, buộc lạt bốn lần cho chắc.' },
    { a: 'Bánh chưng vuông, bánh giầy tròn, Tết đủ cả.' },
    { a: 'Cây nêu treo đèn rồi, sáng cả đầu ngõ.' },
    { a: 'Qua bao nhiêu nước dâng, Tết nào cũng có bánh.' },
    { a: 'Bắn pháo hoa mừng năm mới!' },
  ],
  giacAn: [
    { a: 'Trinh sát báo hải tặc Quạ Đen sắp tới!', b: 'Đừng sợ, quân ta ra giữ tường rồi.' },
    { a: 'Nghe nói bọn Quạ Đen đông như kiến.', b: 'Kiến đông thì có tường chắn chặn.' },
    { a: 'Quạ Đen hung lắm, đóng cổng, giấu lõi pin kỹ.' },
    { a: 'Ai có sức thì theo quân giữ thành!' },
    { a: 'Đúc nhanh lên, vũ khí ra tường ngay!', nghe: ['thoRen'] },
  ],
  giacTrieu: [
    { a: 'Lính Hắc Diệu lại kéo tới rồi!', b: 'Có tường khiên, có pháo Kim Quang, sợ gì.', sau: 'noThan' },
    { a: 'Tập đoàn ấy thèm mỏ dưới thành chẳng chịu yên.', b: 'Thì mình cũng chẳng bao giờ chịu khuất.' },
    { a: 'Tàu đổ bộ lởn vởn ngoài sông kìa!', foe: ['thuyBinh'] },
    { a: 'Dồn trâu bò vào trong tường mau!' },
  ],
  giacHan: [
    { a: 'Quân Vô Cực sắp tới, máy giáp trắng rợp trời.', b: 'Có hai chị em Lam, dân quân chẳng sợ!', sau: 'meLinh' },
    { a: 'Tàu mẹ của Vô Cực to như cả xóm.', b: 'To thì to, pháo ta bắn vẫn thủng.', foe: ['thuyHan'] },
    { a: 'Máy Vô Cực bắt dân đào mỏ, khổ cả vùng.' },
    { a: 'Chở thóc vào silo, giặc chẳng được hạt nào.' },
  ],
  lu: [
    { a: 'Mây đen kéo về, sắp nước dâng rồi.', b: 'Đắp đê cho cao, mở cửa xả cho phải lúc.' },
    { a: 'Nước sông lên nhanh quá!', b: 'Kê đồ lên cao, dắt trâu lên gò mau!' },
    { a: 'THỦY-X lại xả đập thượng nguồn đấy.' },
    { a: 'Nước dâng bao nhiêu, đê đắp cao bấy nhiêu.' },
    { a: 'Mở cửa xả cho nước êm vào, ruộng được phù sa.', nghe: ['nong'] },
  ],
  yeu: [
    { a: 'Đêm nay bão từ, sinh vật lạ lên bờ đấy.', b: 'Đóng chặt cửa, bật đèn cho sáng.' },
    { a: 'Đèn chập chờn mà dựng cả tóc gáy.' },
    { a: 'Ánh xanh lập lòe ngoài bìa rừng kìa!' },
    { a: 'Đêm nay cả xóm phải thức giữ thành.' },
  ],
  doi: [
    { a: 'Hết gạo rồi, bụng đói cồn cào.', b: 'Trạm trưởng ơi, dựng thêm ruộng đi!' },
    { a: 'Hôm nay nhà tôi ăn cháo loãng.', b: 'Nhà tôi còn chẳng có cháo mà ăn.' },
    { a: 'Có thực mới vực được đạo.' },
    { a: 'Đói quá, làm chẳng nổi nữa.' },
    { a: 'Đói thì đi đánh cá, có cá là đỡ gạo.', nghe: ['nguDan'] },
  ],
  thang: [
    { a: 'Đánh lui giặc rồi, mừng quá!', b: 'Tối nay mổ lợn ăn mừng!' },
    { a: 'Anh có thấy tướng ta xông pha không?', b: 'Thấy chứ, oai như thần!' },
    { a: 'Quân ta giỏi thật, giặc chạy rơi cả súng.' },
    { a: 'Bật loa cả thành mừng thắng trận!' },
  ],
  thua: [
    { a: 'Giặc cướp mất bao nhiêu thóc…', b: 'Sửa lại nhà cửa, lần sau giữ cho chắc.' },
    { a: 'Nhà cửa hư cả, phải sửa ngay thôi.' },
    { a: 'Thua keo này, ta bày keo khác.' },
    { a: 'Phải luyện thêm quân, dựng thêm tháp súng.' },
  ],
  c1: [
    { a: 'Quạ Đen mạnh quá, ai giữ được trạm đây?', b: 'Sao Mai đang dò trong kho cũ đấy.', truoc: 'suGia' },
    { a: 'Nghe nói trong kho cũ có con robot nhỏ xíu.', b: 'Thế mà nghe Sao Mai gọi là tỉnh dậy ngay!', sau: 'suGia', truoc: 'vuonVai' },
    { a: 'Cả xóm góp hợp kim nuôi Bé Sắt, ăn hết cả bãi!', sau: 'suGia', truoc: 'vuonVai' },
    { a: 'Bé Sắt lớn thành người máy cao hơn nóc nhà!', b: 'Xe chiến phun lửa, Quạ Đen khiếp vía.', sau: 'vuonVai' },
    { a: 'Súng gãy, Bé Sắt giật cả cột thép quật giặc!', sau: 'roiGay' },
    { a: 'Cột điện đổ ở xóm ta cũng thành vũ khí đấy.', sau: 'roiGay' },
    { a: 'Bé Sắt về kho ngủ đông rồi, nhớ quá.', b: 'Nó vẫn canh cho thành mình đấy.', sau: 'ketChuong' },
  ],
  c2: [
    { a: 'THỦY-X đòi thành phố nộp lõi năng lượng đấy.', b: 'Kỹ sư Vũ Sơn bảo cứ để anh ấy lo.', sau: 'kenRe', truoc: 'ruocDau' },
    { a: 'Linh kiện cho máy địa chấn, tìm đâu cho đủ?', sau: 'kenRe', truoc: 'ruocDau' },
    { a: 'Máy địa chấn chạy rồi, đất rung cả xóm.', b: 'THỦY-X tức lắm, thể nào cũng xả nước.', sau: 'ruocDau' },
    { a: 'Năm nào THỦY-X cũng xả đập, phải đắp đê thôi.', sau: 'ruocDau' },
    { a: 'Nước lên bao nhiêu, Vũ Sơn nâng đất bấy nhiêu.', sau: 'doiNon' },
    { a: 'Vũ Sơn vào tận đập tắt THỦY-X rồi.', b: 'Tắt thì tắt, mà còn quái dưới sông đấy.', sau: 'ketChuong2' },
  ],
  c3: [
    { a: 'Vân Phong lên làm Tổng chỉ huy rồi.', b: 'Thành phố giờ gọi là Thành Khiên đấy.', sau: 'cotDa' },
    { a: 'Tường dựng ngày nào, đêm lại đổ ngày ấy, lạ thật.', sau: 'cotDa', truoc: 'dietYeu' },
    { a: 'Kim Quy-0 dưới hồ thức dậy giúp dựng tường!', b: 'Tường dựng tới đâu vững tới đó.', sau: 'dietYeu' },
    { a: 'Tường khiên xoắn như ốc, giặc vào là lạc đường.', sau: 'cotDa' },
    { a: 'Pháo Kim Quang một phát, giặc ngã hàng trăm.', sau: 'noThan' },
    { a: 'Hắc Diệu thua chạy về mỏ rồi.', b: 'Có pháo Kim Quang, giặc nào dám tới nữa.', sau: 'ketChuong3' },
  ],
  c4: [
    { a: 'Nghe nói có anh kỹ sư tị nạn tên Kael mới tới.', sau: 'cauHon', truoc: 'layNo' },
    { a: 'Cô Vân Nhi với anh Kael thân nhau lắm.', b: 'Thân thì thân, mà vẫn là người lạ.', sau: 'cauHon', truoc: 'layNo' },
    { a: 'Kỹ sư Lãm cầm quân, hải tặc sông chạy hết.', sau: 'caoLoCamQuan' },
    { a: 'Kael bỏ đi rồi, chẳng lành đâu.', sau: 'layNo' },
    { a: 'Đèn hiệu rắc dọc đường, ai ngờ dẫn giặc theo.', sau: 'longNgong' },
    { a: 'Thương cô Vân Nhi quá.', sau: 'ngocTrai' },
  ],
  c5: [
    { a: 'Chỉ huy K-7 của Vô Cực tàn ác, dân khổ quá.', sau: 'meLinh', truoc: 'trungVuong' },
    { a: 'Hai chị em Lam thề ở Bến Cũ rồi!', b: 'Dân quân khắp nơi kéo về theo, đông lắm!', sau: 'hatMon' },
    { a: 'Giặc đến nhà, đàn bà cũng đánh!', nghe: ['phuNu'], sau: 'meLinh' },
    { a: 'K-7 bỏ cả giáp, chạy về căn cứ Vô Cực.', b: 'Đáng đời kẻ tàn ác!', sau: 'trungVuong' },
    { a: 'Lam Hoa ngồi ghế chỉ huy, gọi là Thành Lam.', sau: 'trungVuong' },
    { a: 'VARN-9 đem cả hạm đội men bờ biển tới đấy.', sau: 'phucBa' },
    { a: 'Sĩ quan Bảo Ngọc địu con mà vẫn giữ pháo.', sau: 'langBac' },
    { a: 'Hai chị em Lam chặn hậu ở Khe Núi Cuối…', b: 'Đời đời dân ta nhớ ơn hai chị.', sau: 'songHat' },
  ],
};
