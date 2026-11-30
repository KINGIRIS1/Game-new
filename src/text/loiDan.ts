// Ngân hàng lời dân trò chuyện ở kinh đô (bong bóng trên đầu người dân, `ui/loiDan.ts`; chọn lời ở `game/loiDan.ts`).
// Chỉ để nhìn: không luật nào đọc tới, bản lưu không đổi. Mỗi mục là một câu lẻ (`a`) hay một lượt đối đáp (`a` rồi
// người khác đáp `b`). Câu ngắn (tối đa 64 ký tự) cho vừa bong bóng hai dòng. Giọng mộc mạc thời Văn Lang, không từ
// hiện đại; tiền là vỏ ốc như trong game, người chơi là "bệ hạ".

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
    { a: 'Lúa trổ đòng rồi, ít bữa nữa là gặt.', b: 'Năm nay trời thương, hạt nào cũng mẩy.' },
    { a: 'Trông trời, trông đất, trông mây…', b: '…trông mưa, trông nắng, trông ngày, trông đêm!' },
    { a: 'Ruộng này cày ba lượt, đất tơi như cám.', b: 'Đất tốt thì lúa tốt, công chẳng phí đâu.' },
    { a: 'Bờ ruộng lở rồi, chiều nay đắp lại nhé?', b: 'Ừ, kẻo nước chảy hết sang ruộng bên.' },
    { a: 'Cấy cho thẳng hàng vào, cong như đuôi tôm kìa!', b: 'Thẳng hay cong thì lúa cũng lên mà.' },
    { a: 'Cò trắng về đầy đồng, sắp mưa đấy.', b: 'Mưa thì tốt lúa, khỏi phải tát nước.' },
    { a: 'Năm ngoái gặt muộn, chuột ăn mất nửa ruộng.', b: 'Năm nay lúa chín là gặt ngay, chớ chần chừ.' },
    { a: 'Nhất nước, nhì phân, tam cần, tứ giống.' },
    { a: 'Tay lấm chân bùn mà bụng no là vui rồi.' },
    { a: 'Cấy cả buổi chưa hết thửa, mỏi rã lưng.' },
    { a: 'Mạ non xanh mướt, nhìn mà sướng mắt.' },
    { a: 'Con lợn nái sắp đẻ rồi đấy.', b: 'Đẻ cả đàn thì Tết này có thịt gói bánh.', o: ['chuongLon'] },
    { a: 'Cám hết rồi, mai phải xay thêm thóc.', o: ['chuongLon'] },
    { a: 'Nếp cái hoa vàng thơm lắm, để dành gói bánh.', b: 'Đồ xôi thì phải nếp này mới dẻo.', o: ['ruongNep'] },
  ],
  buon: [
    { a: 'Thuyền buôn sắp cập bến, sửa soạn hàng đi.', b: 'Lần này đổi lấy muối với vải nhé.' },
    { a: 'Lái buôn phương xa trả giá cao lắm.', b: 'Cao thì cũng phải mặc cả, chớ dễ dãi.' },
    { a: 'Nghe nói dưới xuôi có ngọc trai to bằng hạt sen.', b: 'Thật thế thì mình chèo xuống ngay!' },
    { a: 'Hôm nay bến đông người thật.', b: 'Đông thì vui, mà giữ túi vỏ ốc cho kỹ.' },
    { a: 'Thuyền đi ngược sông Thao mấy ngày mới tới?', b: 'Gió thuận thì ba ngày, nước xiết thì cả tuần.' },
    { a: 'Buôn có bạn, bán có phường.' },
    { a: 'Vỏ ốc đẹp thế này, đổi được cả thuyền muối.' },
    { a: 'Ai mua mắm tôm, cá khô đây!' },
    { a: 'Gió nồm thổi về, thuyền buồm chạy nhanh lắm.' },
  ],
  thoDa: [
    { a: 'Khối này nặng quá, ba người khiêng chưa nổi.', b: 'Gọi thêm hai người nữa, đếm một, hai, ba!' },
    { a: 'Đục cho khéo, kẻo vỡ đôi phí cả buổi.', b: 'Tay tôi quen rồi, đá nào cũng nghe lời.' },
    { a: 'Đá này đem kè bờ đê là chắc nhất.', b: 'Đê vững thì làng yên, mình đục thêm.' },
    { a: 'Hôm qua nện búa trúng ngón tay, giờ còn sưng.', b: 'Lần sau nhìn búa, chớ nhìn cô hàng xóm!' },
    { a: 'Đất đá này đem về đắp nền Điện đấy.', b: 'Thế thì phải chọn khối đẹp nhất.' },
    { a: 'Nước chảy đá mòn.' },
    { a: 'Bụi đá bay mù mịt, ho sù sụ cả ngày.' },
    { a: 'Chiều nay phải xẻ xong mười phiến đá.' },
  ],
  thoRen: [
    { a: 'Thổi bễ mạnh lên, sắt chưa đỏ!', b: 'Đỏ rực rồi đây, đập nhanh tay đi!' },
    { a: 'Mũi giáo này phải tôi nước hai lần.', b: 'Tôi kỹ thì đâm không cong, chém không mẻ.' },
    { a: 'Lưỡi cày mới rèn xong, đem ra ruộng thử đi.', b: 'Bà con chờ cả tuần rồi đấy.' },
    { a: 'Búa của anh nện như sấm, điếc cả tai.', b: 'Không to thì sắt nó không sợ!' },
    { a: 'Rèn thêm mũi tên cho cung thủ nhé.', b: 'Rèn cả nghìn mũi cũng chẳng ngại.' },
    { a: 'Có công mài sắt, có ngày nên kim.' },
    { a: 'Nóng như lò rèn, mồ hôi chảy ròng ròng.' },
    { a: 'Sắt nguội thì đập mỏi tay cũng chẳng ăn thua.' },
    { a: 'Than hết rồi, ai đi gánh thêm than củi?' },
  ],
  giuKho: [
    { a: 'Kho đầy thóc, ăn cả mùa không hết.', b: 'Đầy thì cũng đếm cho kỹ, chuột nó đếm hộ đấy.' },
    { a: 'Bao thóc này ai gánh về mà ướt thế?', b: 'Đi qua ruộng gặp mưa, phơi lại là được.' },
    { a: 'Mèo đâu rồi, chuột lại khoét bao!', b: 'Mèo ra sông bắt cá từ sáng rồi.' },
    { a: 'Gánh hàng về liên tục, mỏi cả lưng.', b: 'Xa thì trải đường, gần thì đỡ mỏi chân.' },
    { a: 'Tích cốc phòng cơ, tích y phòng hàn.' },
    { a: 'Thóc vào bao nhiêu, vạch lên cột bấy nhiêu.' },
    { a: 'Kho sắp đầy, phải dựng thêm kho mới thôi.' },
  ],
  phuNu: [
    { a: 'Giã gạo xong rồi, chiều nay dệt nốt tấm vải.', b: 'Để dành may áo mới cho thằng cu.' },
    { a: 'Hôm nay nấu canh cua rau đay nhé.', b: 'Thêm quả cà muối nữa là ngon nhất.' },
    { a: 'Thằng cu nhà tôi biết đi rồi đấy.', b: 'Nhanh nhỉ, mai kia lại theo bố ra đồng.' },
    { a: 'Tóc chị dài đẹp quá, chải bằng gì thế?', b: 'Lược sừng của mẹ để lại đấy.' },
    { a: 'Lúa chín vàng đồng, cơm mới thơm cả xóm.' },
    { a: 'Gà nhà ai lại sang bới vườn rau nhà tôi!' },
    { a: 'Ru con ngủ đã, rồi ra giếng gánh nước.' },
    { a: 'Lửa bếp phải đều, bánh mới chín rền.', b: 'Canh nồi bánh cả đêm, mắt díp cả lại.', o: ['bep'] },
    { a: 'Lá dong năm nay to bản, xanh mướt.', b: 'Gói bánh thì phải chọn lá bánh tẻ.', o: ['vuon'] },
    { a: 'Nhà sàn mát, trưa nằm nghe gió thổi.', o: ['nhaSan'] },
    { a: 'Thắp nén hương, cầu cho mưa thuận gió hòa.', o: ['denHatMon', 'denRongTien'] },
    { a: 'Chồng đi khơi ba ngày chưa về, lo quá.', o: ['benKhoi'] },
  ],
  lacHau: [
    { a: 'Gác cho cẩn thận, Điện là nơi bệ hạ ngự.', b: 'Dạ, con muỗi bay qua cũng không lọt!', ban: ['linhGac'], o: ['dien'] },
    { a: 'Hôm nay có sứ thần các bộ tới chầu.', b: 'Dạ, con đã đứng thẳng lưng từ sáng.', ban: ['linhGac'], o: ['dien'] },
    { a: 'Lễ vật đã bày đủ chưa?', b: 'Dạ, xôi, gà, trầu cau đủ cả rồi.', ban: ['phuNu'] },
    { a: 'Năm nay mùa màng ra sao, bà con?', b: 'Dạ, nhờ trời, nhà nào cũng đủ ăn.', ban: ['phuNu', 'linhGac'] },
    { a: 'Sao Thần Nông đã mọc, gieo mạ được rồi.', b: 'Để ta tâu bệ hạ, báo cho các làng.' },
    { a: 'Phải xem trăng sao, định ngày gieo mạ cho bà con.' },
    { a: 'Việc nước bộn bề, bệ hạ vất vả quá.' },
    { a: 'Đất có lề, quê có thói.' },
    { a: 'Mưa thuận gió hòa, ấy là phúc của muôn dân.' },
    { a: 'Hồ trong thế này, chắc Rùa Vàng đang ngủ.', o: ['hoKimQuy'] },
  ],
  linhGac: [
    { a: 'Đứng gác cả buổi, mỏi rã chân.', b: 'Ráng lên, đổi phiên là được ăn cơm.' },
    { a: 'Hôm qua tập giáo, tôi đâm trúng hình nộm ba lần.', b: 'Tôi thì đâm trúng cái cột, bị thầy mắng.' },
    { a: 'Nhớ nhà quá, mẹ ở quê chắc đang cấy.', b: 'Giữ yên kinh đô là giữ cho mẹ mình đấy.' },
    { a: 'Mũi giáo anh mài sáng thế!', b: 'Sáng để giặc nhìn thấy mà khiếp.' },
    { a: 'Giặc hay tới lúc mình lơ là, phải canh kỹ.' },
    { a: 'Một, hai! Một, hai! Tập cho đều bước!' },
    { a: 'Trống đồng mà nổi lên là phải ra lũy ngay.' },
  ],
  moc: [
    { a: 'Gỗ lim chắc lắm, làm cột trăm năm không mục.', b: 'Chắc thì chắc, mà cưa mòn cả tay.' },
    { a: 'Kéo đều tay vào, cưa lệch rồi kìa!', b: 'Anh kéo mạnh quá, tôi theo không kịp.' },
    { a: 'Đẽo cái cán rìu này cho khéo nhé.', b: 'Cán rìu thì phải gỗ sến mới bền.' },
    { a: 'Gỗ này mà đóng thuyền thì tuyệt.', b: 'Để dành cho bến, lái buôn trả giá cao.' },
    { a: 'Ván này bào nhẵn thín, sờ mát cả tay.' },
    { a: 'Mùn cưa bay đầy tóc, về vợ lại mắng.' },
    { a: 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.' },
  ],
  nguDan: [
    { a: 'Sáng nay chài được mẻ cá chép to.', b: 'Tối nướng lên, rủ cả xóm sang!' },
    { a: 'Lưới rách mấy chỗ rồi, vá lại đi.', b: 'Tại con cá to quá, nó giãy rách cả lưới.' },
    { a: 'Nghe nói ngoài biển có cá to bằng cả thuyền.', b: 'Cá Ông đấy, gặp thì phải kính cẩn mà tránh.' },
    { a: 'Chiều nay chèo ra khúc sông rộng nhé?', b: 'Ừ, chỗ ấy cá rô nhiều lắm.' },
    { a: 'Có cá thì đỡ gạo, nhà nào cũng no.' },
    { a: 'Nước sông đục ngầu, cá lặn hết cả.' },
    { a: 'Thả câu cả buổi, cá chỉ rỉa mồi.' },
    { a: 'Ra khơi phải xem gió, xem sao cho kỹ.', o: ['benKhoi'] },
  ],
  thuoc: [
    { a: 'Hái đủ lá chưa, thương binh đang chờ.', b: 'Đủ một gùi rồi, cả lá lốt với rau má.' },
    { a: 'Rừng sau núi có cây thuốc quý lắm.', b: 'Đi thì nhớ đem dao, kẻo gặp rắn.' },
    { a: 'Anh lính hôm qua đã đi lại được rồi.', b: 'Mấy hôm nữa là về doanh trại cầm giáo.' },
    { a: 'Thuốc đắng dã tật, sự thật mất lòng.' },
    { a: 'Lá ngải cứu đắp vết thương là mau lành.' },
    { a: 'Giã thuốc cho nhuyễn, đắp mới ngấm.' },
    { a: 'Gừng già thì cay, lá tía tô thì giải cảm.' },
  ],
  xay: [
    { a: 'Vác thêm tre lên đây!', b: 'Từ từ thôi, ngã giàn giáo thì khổ.' },
    { a: 'Cột này dựng nghiêng rồi, chỉnh lại đi.', b: 'Đâu, tại anh đứng nghiêng đấy chứ!' },
    { a: 'Bệ hạ hỏi bao giờ xong đấy.', b: 'Ít hôm nữa, bệ hạ đố đúng sử thì còn nhanh hơn!' },
    { a: 'Thiếu gỗ rồi, ai về kho vác thêm?', b: 'Để tôi đi, tiện ghé uống bát nước vối.' },
    { a: 'Mái này lợp tranh hay lợp ngói đây?', b: 'Cứ làm cho tốt, lên cấp thì đổi ngói.' },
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
    { a: 'Mặt trời lên đỏ ối, hôm nay chắc nắng to.' },
  ],
  chieu: [
    { a: 'Xong việc chưa, về ăn cơm thôi.', b: 'Còn mấy gánh nữa, đợi tôi với.' },
    { a: 'Chiều rồi, khói bếp bay lên khắp xóm.' },
    { a: 'Hoàng hôn trên sông Thao đẹp quá.' },
    { a: 'Trâu về chuồng, chim về tổ, người về nhà.' },
  ],
  dem: [
    { a: 'Trăng sáng quá, đom đóm bay đầy bờ ruộng.', b: 'Đẹp thì đẹp, mà muỗi cũng nhiều.' },
    { a: 'Buồn ngủ díp mắt rồi.', b: 'Ráng thêm chút, đuốc còn cháy mà.' },
    { a: 'Kể chuyện ma đi, cho tỉnh ngủ.', b: 'Thôi, kể xong lại không dám về một mình!' },
    { a: 'Dày sao thì nắng, vắng sao thì mưa.' },
    { a: 'Ếch nhái kêu inh ỏi, chắc sắp mưa.' },
    { a: 'Khuya rồi mà lò vẫn đỏ lửa, mai làm tiếp.', nghe: ['thoRen'] },
    { a: 'Đêm tối càng phải canh cho kỹ.', nghe: ['linhGac'] },
  ],
  tet: [
    { a: 'Tết đến rồi, gói bánh thôi!', b: 'Lá dong, nếp, đậu, thịt, đủ cả rồi.' },
    { a: 'Năm mới chúc nhà anh lúa đầy bồ.', b: 'Chúc nhà chị con cháu đầy nhà!' },
    { a: 'Bánh nhà ai gói vuông mà đẹp thế?', b: 'Nhà tôi đấy, buộc lạt bốn lần cho chắc.' },
    { a: 'Bánh chưng vuông như đất, bánh giầy tròn như trời.' },
    { a: 'Cây nêu dựng rồi, ma quỷ chẳng dám vào làng.' },
    { a: 'Nhớ ơn Lang Liêu, Tết nào cũng có bánh.' },
    { a: 'Đánh trống đồng, mừng năm mới!' },
  ],
  giacAn: [
    { a: 'Trinh sát báo giặc Ân sắp tới!', b: 'Đừng sợ, quân ta ra giữ lũy rồi.' },
    { a: 'Nghe nói giặc Ân đông như kiến.', b: 'Kiến đông thì có lũy tre chặn.' },
    { a: 'Giặc Ân hung lắm, đóng cổng, giấu thóc cho kỹ.' },
    { a: 'Ai có sức thì theo quân giữ làng!' },
    { a: 'Rèn nhanh lên, giáo mác ra lũy ngay!', nghe: ['thoRen'] },
  ],
  giacTrieu: [
    { a: 'Quân Triệu Đà lại kéo sang rồi!', b: 'Có thành Cổ Loa, có nỏ thần, sợ gì.', sau: 'noThan' },
    { a: 'Giặc phương Bắc chẳng bao giờ chịu yên.', b: 'Thì mình cũng chẳng bao giờ chịu khuất.' },
    { a: 'Thuyền giặc lởn vởn ngoài sông kìa!', foe: ['thuyBinh'] },
    { a: 'Dồn trâu bò vào trong thành mau!' },
  ],
  giacHan: [
    { a: 'Quân Hán sắp tới, cờ đỏ rợp trời.', b: 'Có Hai Bà, nghĩa quân chẳng sợ!', sau: 'meLinh' },
    { a: 'Thuyền lớn của giặc Hán to như cái nhà.', b: 'To thì to, nỏ ta bắn vẫn thủng.', foe: ['thuyHan'] },
    { a: 'Giặc Hán bắt mò ngọc, săn voi, khổ cả dân.' },
    { a: 'Gánh thóc vào kho, giặc chẳng được hạt nào.' },
  ],
  lu: [
    { a: 'Mây đen kéo về, sắp có lũ rồi.', b: 'Đắp đê cho cao, mở cống cho phải lúc.' },
    { a: 'Nước sông lên nhanh quá!', b: 'Kê đồ lên cao, dắt trâu lên gò mau!' },
    { a: 'Thủy Tinh lại dâng nước báo thù đấy.' },
    { a: 'Nước lên bao nhiêu, núi cao bấy nhiêu.' },
    { a: 'Mở cống cho nước êm vào, ruộng được phù sa.', nghe: ['nong'] },
  ],
  yeu: [
    { a: 'Đêm nay yêu tinh về phá thành đấy.', b: 'Đóng chặt cửa, đốt đuốc cho sáng.' },
    { a: 'Nghe tiếng cú kêu mà dựng cả tóc gáy.' },
    { a: 'Ma trơi lập lòe ngoài bìa rừng kìa!' },
    { a: 'Đêm nay cả làng phải thức giữ thành.' },
  ],
  doi: [
    { a: 'Hết gạo rồi, bụng đói cồn cào.', b: 'Bệ hạ ơi, dựng thêm ruộng đi!' },
    { a: 'Hôm nay nhà tôi ăn cháo loãng.', b: 'Nhà tôi còn chẳng có cháo mà ăn.' },
    { a: 'Có thực mới vực được đạo.' },
    { a: 'Đói quá, làm chẳng nổi nữa.' },
    { a: 'Đói thì đi đánh cá, có cá là đỡ gạo.', nghe: ['nguDan'] },
  ],
  thang: [
    { a: 'Đánh lui giặc rồi, mừng quá!', b: 'Tối nay mổ lợn ăn mừng!' },
    { a: 'Anh có thấy tướng ta xông pha không?', b: 'Thấy chứ, oai như thần!' },
    { a: 'Quân ta giỏi thật, giặc chạy rơi cả giáo.' },
    { a: 'Đánh trống đồng mừng thắng trận!' },
  ],
  thua: [
    { a: 'Giặc cướp mất bao nhiêu thóc…', b: 'Sửa lại nhà cửa, lần sau giữ cho chắc.' },
    { a: 'Nhà cửa hư cả, phải sửa ngay thôi.' },
    { a: 'Thua keo này, ta bày keo khác.' },
    { a: 'Phải luyện thêm quân, dựng thêm chòi canh.' },
  ],
  c1: [
    { a: 'Giặc Ân mạnh quá, ai cứu được nước đây?', b: 'Bệ hạ ắt sẽ tìm được người tài.', truoc: 'suGia' },
    { a: 'Nghe nói ở Phù Đổng có cậu bé lên ba chưa biết nói.', b: 'Thế mà nghe sứ giả rao là cất tiếng gọi mẹ!', sau: 'suGia', truoc: 'vuonVai' },
    { a: 'Cả làng góp gạo nuôi Gióng, ăn bảy nong cơm, ba nong cà!', sau: 'suGia', truoc: 'vuonVai' },
    { a: 'Gióng vươn vai thành tráng sĩ cao hơn trượng!', b: 'Ngựa sắt phun lửa, giặc Ân khiếp vía.', sau: 'vuonVai' },
    { a: 'Roi sắt gãy, Gióng nhổ tre làng quật giặc!', sau: 'roiGay' },
    { a: 'Tre làng ta cũng là vũ khí đánh giặc.', sau: 'roiGay' },
    { a: 'Thánh Gióng về trời rồi, nhớ quá.', b: 'Ngài vẫn phù hộ cho làng mình đấy.', sau: 'ketChuong' },
  ],
  c2: [
    { a: 'Vua kén rể cho Mị Nương đấy.', b: 'Sơn Tinh với Thủy Tinh cùng tới cầu hôn.', sau: 'kenRe', truoc: 'ruocDau' },
    { a: 'Voi chín ngà, gà chín cựa, ngựa chín hồng mao, tìm đâu ra?', sau: 'kenRe', truoc: 'ruocDau' },
    { a: 'Sơn Tinh rước được Mị Nương rồi.', b: 'Thủy Tinh tức lắm, thể nào cũng dâng nước.', sau: 'ruocDau' },
    { a: 'Năm nào Thủy Tinh cũng dâng nước, phải đắp đê thôi.', sau: 'ruocDau' },
    { a: 'Nước lên bao nhiêu, Sơn Tinh nâng núi bấy nhiêu.', sau: 'doiNon' },
    { a: 'Thủy Tinh rút về biển rồi.', b: 'Rút thì rút, năm sau lại dâng nước cho xem.', sau: 'ketChuong2' },
  ],
  c3: [
    { a: 'Thục Phán lên ngôi, lấy hiệu An Dương Vương.', b: 'Nước ta giờ gọi là Âu Lạc đấy.', sau: 'cotDa' },
    { a: 'Thành đắp ngày nào, đêm lại sụp ngày ấy, lạ thật.', sau: 'cotDa', truoc: 'dietYeu' },
    { a: 'Rùa Vàng hiện lên giúp vua đắp thành!', b: 'Thành đắp tới đâu vững tới đó.', sau: 'dietYeu' },
    { a: 'Thành Cổ Loa xoắn như ốc, giặc vào là lạc đường.', sau: 'cotDa' },
    { a: 'Nỏ thần một phát, giặc ngã hàng trăm.', sau: 'noThan' },
    { a: 'Triệu Đà thua chạy về phương Bắc rồi.', b: 'Có nỏ thần, giặc nào dám sang nữa.', sau: 'ketChuong3' },
  ],
  c4: [
    { a: 'Nghe nói Trọng Thủy sang ở rể trong thành.', sau: 'cauHon', truoc: 'layNo' },
    { a: 'Công chúa Mỵ Châu với Trọng Thủy đẹp đôi quá.', b: 'Đẹp thì đẹp, mà vẫn là con nhà giặc.', sau: 'cauHon', truoc: 'layNo' },
    { a: 'Tướng Cao Lỗ cầm quân, giặc cướp sông chạy hết.', sau: 'caoLoCamQuan' },
    { a: 'Trọng Thủy về phương Bắc rồi, chẳng lành đâu.', sau: 'layNo' },
    { a: 'Lông ngỗng rắc dọc đường, ai ngờ dẫn giặc theo.', sau: 'longNgong' },
    { a: 'Ngọc trai, giếng nước, thương Mỵ Châu quá.', sau: 'ngocTrai' },
  ],
  c5: [
    { a: 'Thái thú Tô Định tham tàn, dân khổ quá.', sau: 'meLinh', truoc: 'trungVuong' },
    { a: 'Hai Bà tế cờ ở cửa sông Hát rồi!', b: 'Dân khắp nơi kéo về theo, đông lắm!', sau: 'hatMon' },
    { a: 'Giặc đến nhà, đàn bà cũng đánh!', nghe: ['phuNu'], sau: 'meLinh' },
    { a: 'Tô Định cắt tóc, cạo râu, bỏ chạy về nước.', b: 'Đáng đời kẻ tham tàn!', sau: 'trungVuong' },
    { a: 'Trưng Trắc lên ngôi vua, đóng đô ở Mê Linh.', sau: 'trungVuong' },
    { a: 'Mã Viện đem thuyền lớn men bờ biển sang đấy.', sau: 'phucBa' },
    { a: 'Bà Phùng Thị Chính địu con mà vẫn đánh giặc.', sau: 'langBac' },
    { a: 'Hai Bà gieo mình xuống sông Hát…', b: 'Đời đời dân ta nhớ ơn Hai Bà.', sau: 'songHat' },
  ],
};
