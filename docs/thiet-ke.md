# Thời đại Văn Lang: thiết kế chương 1 tới chương 4

Tài liệu này ghi lại các quyết định đã chốt với chủ dự án. Khi cần đổi một quyết định, hãy hỏi chủ dự án trước rồi sửa tài liệu này cùng lúc với code.

## Tổng quan

- Game xây dựng chiến thuật, chơi một người là chính, chạy trên trình duyệt và ưu tiên điện thoại. Đang làm phần Đấu thành trực tuyến tự chọn (xem Kế hoạch: Đấu thành). Đăng miễn phí lên GitHub Pages. Làm cho vui, không kiếm tiền.
- Chỉ có tiếng Việt. Mọi chữ hiển thị nằm trong `src/text/vi.ts`, tách khỏi code để sau này dịch.
- Người chơi là **Vua Hùng**, xây dựng **kinh đô Phong Châu**. Lạc hầu hướng dẫn, Lạc tướng cầm quân, Bồ chính coi làng. Từ chương 3, Vua Hùng truyền ngôi cho Thục Phán; người chơi trị vì tiếp trên cùng kinh đô với tư cách **An Dương Vương**. Chương 4 kể chuyện Mị Châu, Trọng Thủy; hết truyện thì người chơi vẫn trông coi kinh đô, chơi tiếp (xem Kế hoạch chương 4).
- Học các cơ chế quen thuộc của thể loại xây dựng chiến thuật (như Clash of Clans, Rise of Kingdoms), nhưng luật chơi, nội dung và hình ảnh là của riêng game này, không sao chép game nào.
- Chương 1 dài chừng 1,5 giờ chơi nếu không đố sử lần nào (đố đúng hết thì chừng 1 giờ, xem mục Thời gian xây, tốp thợ, đố sử). Chương 2, 3 và 4 nối tiếp ngay trên cùng kinh đô.

## Hình ảnh, âm thanh, công nghệ

- 3D bằng Three.js, dựng hoàn toàn bằng code, không dùng ảnh ngoài.
- Phong cách **"Nét Đông Sơn"**:
  - tô màu kiểu hoạt hình 3 dải sáng (MeshToonMaterial), mọi công trình, người và cây có **viền mực đen**;
  - **hoa văn trống đồng** (vòng tròn tiếp tuyến, răng cưa, mặt trống có sao và chim bay) vẽ bằng canvas, đắp lên mái, tường, trống;
  - nhà sàn **mái hình thuyền cong vút** có chim đồng đậu hai đầu nóc;
  - người chibi đầu to, **đội mũ lông chim** như hình người trên mặt trống đồng;
  - **Miện lá** của Vua Hùng và các tướng nam (chủ dự án đưa ảnh mẫu: miện vàng có quạt lá cách điệu, rồi chốt mẫu 3 trong ba mẫu miện Vua Hùng; `mien` ở `nanDo.ts`, dáng chung `MIEN` ở `heroes.ts`): thay mũ lông chim bằng quạt lá kim loại dựng trên vành miện, ôm vòng trước trán. Dưới cùng là **vòng sắt**, trên đó là vành miện có hoa văn. Lá nhỏ, ít xòe: lá giữa cao nhất, chóp nhọn; lá bên thấp dần, vát chéo; lòng lá khảm sẫm có nan ngang (lá giữa thêm sống dọc). Trước trán chỉ **nửa mặt trời trống đồng** mọc trên vành. Vua có chóp ba bậc trên lá giữa và tai xoắn hai bên thái dương. **Không có chỏm mũ, để lộ tóc** (tướng thì búi tóc). Mỗi người một chất: Vua Hùng vàng ròng, lòng lá đồng sẫm, vành vàng cao, tóc bạc như râu; An Dương Vương vàng khảm đỏ son; Sơn Tinh đồng khảm xanh rừng, nan ngọc, giữ hai sừng vàng; Cao Lỗ đồng, thấp hơn, không chóp; Gióng sắt khảm đỏ son, nan vàng, dựng trên mũ sắt (Gióng giữ mũ sắt); Lạc tướng (đứng chầu, đánh trống) ba lá đồng khảm đỏ, vành đỏ; Lạc Long Quân (cả tướng lẫn tượng ở Đền Rồng Tiên; chủ dự án yêu cầu đồng bộ với các tướng nam mà uy nghi hơn, `mienLlq`) uy nghi nhất: vành vàng cao như Vua Hùng, bảy lá vàng (tướng nam năm lá), lá giữa cao hơn miện Vua Hùng, lòng lá khảm ngọc biển màu vảy rồng, chóp ba bậc đội ngọc rồng phát sáng, ngọc biển giữa trán, hai sừng rồng vàng vút lên thay tai xoắn. Lính, dân và Thủy Tinh vẫn mũ lông chim. Chụp so các miện: `node scripts/chup-nhan-vat.mjs mien`;
  - **Búp lá** của Hai Bà, bốn nữ tướng và tượng Âu Cơ (chủ dự án đưa ảnh mẫu thứ hai; `bupLa` ở `heroes.ts`, cũng dựng bằng `mien`): vòng sắt, vành hoa văn có ngọc, diềm răng cưa trên vành, rồi một búp lá hẹp, cao, gần đứng thẳng, chụm trước trán, lá giữa cao nhất, lòng lá có sống dọc. Hai Bà và Âu Cơ: vàng, bảy lá, có chóp bậc (Trưng Trắc lòng đỏ thắm, Trưng Nhị lòng đỏ son, Âu Cơ lòng hồng phấn). Nữ tướng: đồng, năm lá, lòng lá màu áo từng người. Tóc giữ như cũ (xõa, búi cài trâm);
  - **Không dùng linh vật hộ thân quanh tướng**: đã thử rồng cuốn quanh người tướng nam và ba chim Lạc bay quanh tướng nữ (PR #96, đóng không gộp); chủ dự án không duyệt vì rối mắt. Tướng chỉ giữ dáng, đồ mặc, miện lá, búp lá như trên; đừng đề xuất lại linh vật cuốn hay bay quanh người tướng;
  - **mỗi loại công trình một dáng riêng**, để không loại nào trông như bản to nhỏ của loại khác:
    - Điện Vua Hùng là nhà sàn mái thuyền lớn;
    - nhà sàn có mái tròn hình mai rùa, kiểu nhà thứ hai trên trống đồng;
    - kho thóc thân tròn trên cột cao, mái nón;
    - doanh trại là nhà dài để trống không vách, mái thẳng, giữa sân để trống cho tướng đứng;
    - trại giáo là lều lính mái chữ A; trại cung có lán một mái và bia rơm tròn; chuồng voi có mái chóp bốn mặt trên cột gỗ lớn;
    - lò rèn có lò nung hình nón to;
    - bến chợ thuyền có cầu tàu và sạp căng bạt;
    - bãi đất đá có hố và đống đá;
  - **mỗi cấp đổi hẳn dáng**: thêm một phần lớn nhìn thấy rõ và to dần (công trình đã giản lược theo mục **Giản lược công trình: một mái chính** thì không thêm phần, chỉ khối chính to, cao dần và đổi mái), từ khoảng 85% ở cấp 1 lên 105% ở cấp 5, rồi 110%, 115%, 120% ở cấp 6, 7, 8.
    - Ví dụ Điện: cấp 2 thêm cờ, trống và chim đồng; cấp 3 thêm chái nhà bên; cấp 4 thêm nền đá và hàng rào; cấp 5 lợp mái hai tầng.
    - **Cấp 6, 7, 8 to mà không tràn ô**: móng giữ nguyên số ô. Cả khối phóng to nhưng tâm từng phần giữ chỗ như cấp 5 (thu tâm, `ShapeBuilder.spread`), nền và rào thu lại vừa ô; mỗi phần to ra tại chỗ. Người làm việc giữ cỡ như cấp 5. Nhà cũng cao dần (cột, sàn, mái), và mỗi cấp thêm chi tiết. Điện đã kín bốn ô nên giữ 105%, to lên bằng nền đá thứ hai dưới nhà chính, cột cao, mái rộng và vút hơn. Bến to 106%, 110%, 114%; bãi đất đá 105%, 110%, 114% so với cấp 5; chòi canh móng một ô chỉ cao lên; ruộng giữ cỡ, lúa và chòi canh ruộng cao lên.
    - **Mái theo cấp** (nhìn mái để biết cấp, chung cho mọi công trình có mái): tới cấp 5 mái tranh; cấp 6 mái tranh có sống mái và diềm mái sơn đỏ; cấp 7 mái ngói đất nung đỏ cam như ngói thành Cổ Loa; cấp 8 mái ngói, sống mái và diềm mái bọc đồng vàng; cấp 9 thêm dải đồng hoa văn trống đồng (vòng tròn tiếp tuyến) rủ dưới diềm mái; cấp 10 thêm chim Lạc đồng dang cánh ở hai đầu nóc, đầu mái vút hơn. Mái nón, mái tròn thì viền là vành diềm mái và chóp mái (cấp 9 vành đồng hoa văn quanh diềm, cấp 10 chim Lạc trên chóp). Lầu nỏ mái như chòi canh cấp 8, lên cấp 2, 3 thì mái như cấp 9, 10. Đền và bốn công trình Hội Tết giữ mái tranh.
    - Cả bảng nằm ở `src/render/buildings.ts`.
  - **dân ăn mặc theo nơi làm việc**, mỗi nghề một dụng cụ và một động tác (`src/render/people.ts`):
    - nông dân quấn khăn, cầm cuốc, cúi cấy;
    - thương nhân mặc áo chàm, đội thúng, đi lại;
    - thợ đá vác đá, bổ cuốc chim;
    - thợ rèn đeo yếm da, quai búa;
    - thợ xẻ đeo yếm vải, kéo cưa xẻ; thợ mộc cầm rìu đẽo (xưởng mộc);
    - ngư dân đội nón lá, đeo giỏ cá, quăng chài (làng chài);
    - người giữ kho vác bao thóc;
    - phụ nữ mặc váy, đeo gùi;
    - Lạc hầu và lính gác đội mũ lông chim;
  - ruộng, bến, bãi đất đá, lò rèn, xưởng mộc, làng chài hiện **đúng số người đang làm**, tối đa bằng số chỗ đứng.
  - **nhân vật có khung xương dựng bằng code** (chủ dự án duyệt qua bản thử giáo binh, rồi yêu cầu làm cho mọi nhân vật): mỗi khối hình gắn vào một xương (hông, chân, ngực, đầu, tay, đồ cầm tay; thú có thêm cổ, vòi, tai, đuôi, bánh xe), cả người vẫn là một mesh mỗi chất liệu, viền mực chạy theo động tác. Nhân vật cử động tay chân thay vì nhún và ngả cả người:
    - lính bước chân khi đi; mỗi loại vũ khí một động tác đánh: đâm giáo; giơ cao bổ xuống (qua, rìu, kiếm, chày); giương cung, buông dây, rút tên sau lưng, lắp tên; nâng nỏ ngắm, nỏ giật, hạ xuống lên dây. Người ngã ngửa, thú lăn nghiêng, ma trơi tắt dần;
    - thú đi nhịp chéo; voi giơ vòi dậm chân khi Lạc tướng đâm giáo, hổ vồ, gà xòe cánh mổ, cá sấu đớp, thuồng luồng rụt cổ rồi lao đầu; bánh chiến xa có nan, lăn khi chạy;
    - tướng giữ đủ động tác kỹ năng: Gióng quét tre một vòng, ngựa sắt phi, lửa phun ở mõm; Sơn Tinh giơ gậy quá đầu dộng xuống (dời non), thắng thì giơ cao gậy; Thủy Tinh giơ đinh ba lên trời (hô mưa); An Dương Vương chĩa nỏ thần lên trời; Lạc tướng nện dùi hai tay luân phiên;
    - dân làm việc theo nghề (cúi bổ cuốc, bổ đá, quai búa, đi mang hàng, ngồi xếp bằng gói bánh), người lái đò chèo khi thuyền đi;
    - quân ta buộc tóc bằng dải vải đỏ dưới mũ lông chim, không dùng vành đồng, để nhìn xa không lẫn với mũ trụ đồng của giặc Ân;
    - mặt quân ta và dân có đốm sáng trong mắt và má hồng; giặc và tướng có mày xếch;
    - lính, thú, dân dựng ít mặt hơn tướng cho nhẹ máy (số mặt nhân 0,7, 0,75, 0,6), nên kinh đô gần như không nặng thêm mà số lệnh vẽ giảm.
    - dân không đổ bóng (vẫn nhận bóng nhà cửa, cây) cho nhẹ máy. Chủ dự án chọn sau khi đo: dân chiếm gần nửa số lệnh vẽ của cảnh kinh đô, vì mỗi người không cắt theo khung nhìn nên lượt vẽ bóng nắng vẽ trọn mọi người mỗi khung. Kinh đô Điện 5: 593 → 497 lệnh vẽ, 3,04 → 2,79 triệu tam giác; Điện 8: 1133 → 941 lệnh vẽ, 4,55 → 4,04 triệu. Nhìn ở độ phóng mặc định hay cận cảnh đều gần như không khác. Dân rút lui ở bãi Cấm Khê vẫn đổ bóng (đi giữa bãi trống, chỉ vài người).
    - dân ngoài khung nhìn thì ẩn, khỏi vẽ và khỏi tính tư thế; dân trong khung vẫn y như cũ (mỗi người xét theo một quả cầu bao rộng dư, nên người sát mép màn hình không bị ẩn). Ở độ phóng mặc định gần như cả kinh đô nằm trong màn hình nên bớt ít (Điện 8: 941 → 910 lệnh vẽ); nhìn gần (độ phóng 2,6) thì bớt nhiều: Điện 5 372 → 257 lệnh vẽ; Điện 8 678 → 432 lệnh vẽ, 3,02 → 2,28 triệu tam giác (chỉ chừng 25 trên 138 dân được vẽ).
    - **mọi nhân vật nặn liền khối** thay cho khối hộp ghép (chủ dự án xem bản thử giáo binh rồi yêu cầu vẽ lại tất cả: lính, tướng, dân, người cưỡi, thú, quái, cá voi, cá heo). Thân là một mặt cong liền (nặn bằng hàm khoảng cách, hòa mềm chỗ vai, hông, cổ; thú hòa ở vai, háng, cổ, khúc đuôi), da ở khớp uốn theo hai xương; mặt, tóc, hoa văn, sọc hổ, bụng cá vẽ sắc nét trên mặt cong; khố có nếp và vạt trước sau; lông chim thuôn như lá, có sống lông. Đồ mặc (mũ trụ, giáp lá, giáp vai, áo choàng, khăn, nón lá, yếm, vải phủ lưng ngựa, bành voi) ôm theo thân. Vũ khí, đồ cầm tay, răng, râu dài vẫn là khối riêng. Giữ nguyên nhận diện từng nhân vật (quân ta: khố đỏ hoa văn, đai đồng, gương đồng hộ tâm, băng đỏ, mũ lông chim; giặc Ân mũ trụ đồng; quân Triệu, quân Hán theo màu áo cũ).
    - Nặn tốn vài trăm mili giây mỗi dáng, nên mỗi dáng nặn một lần rồi dùng lại. Lúc mở game, một worker nặn sẵn quân ta, giặc, tướng của chương đang chơi và các chương trước (sang chương mới, rèn bậc binh khí mới thì nặn thêm), để quân mới ra giữa trận không làm khựng hình. Cá voi, cá heo chỉ dựng khi lần đầu nổi lên. Dáng đã nặn được gói gọn rồi cất trong trình duyệt (IndexedDB, chừng 9 MB khi đã chơi tới chương 5): lần mở game sau lấy ra dùng, khỏi nặn lại; worker chỉ nặn việc kho chưa có. Mã nhân vật đổi (bản cập nhật có sửa hình nhân vật) thì kho cũ bỏ đi, lần mở đầu sau bản cập nhật nặn lại từ đầu.
    - Độ nặng (khổ điện thoại, so với khối hộp ghép): số lệnh vẽ gần như không đổi; tam giác kinh đô chương 1 2,22 → 2,88 triệu, trận giữ kinh đô 2,07 → 2,74 triệu, phó bản màn 1 2,48 → 2,59 triệu, kinh đô chương 5 3,12 → 4,58 triệu. Lần mở game đầu tiên (hay đầu tiên sau bản cập nhật sửa hình nhân vật), luồng chính nặn thêm chừng 1,3 giây (chương 1) tới 2–3 giây (chương 5) trên máy tính (dân, tướng đứng chầu); từ lần sau lấy từ kho trình duyệt, đọc kho chừng 0,1 giây.
  - bảng màu: nền kem như giấy, đất vàng ô liu, nước xanh lam đục, điểm nhấn đồng, đỏ son và mực đen.
- **Giữ nhân vật dựng bằng code, không dùng mô hình Meshy** (chủ dự án chốt sau khi thử). Đã thử thay Gióng hiển linh đứng chầu bằng mô hình làm bằng Meshy (meshy.ai): mô hình nạp vào game, tô hoạt hình và viền mực theo xương, tư thế làm bằng code trên bộ xương Meshy (PR #67, đóng không gộp; phần nạp và thu gọn tệp còn ở đó nếu cần). Rồi vẽ thử 10 ảnh mẫu nhiều kiểu (tranh Đông Hồ, rối nước, tượng đồng, tráng sĩ dáng anh hùng, bản nâng cấp theo phong cách game, Gióng hiển linh giáp vàng, bản Lạc Việt không còn nét La Mã). Chủ dự án thấy phong cách hiện tại hợp nhất: mô hình Meshy kiểu nào đứng giữa công trình, lính, dân dựng bằng code cũng lạc tông. Muốn đẹp hơn thì nâng ngay trên nhân vật dựng bằng code. Tốn 83 credit Meshy. Bản nâng Gióng trên code lấy ý từ ảnh mẫu (mặt hiền, giáp vai cánh chim Lạc, mũ trụ thêm chi tiết) ở PR #68, cũng đóng không gộp.
- Phong cách này được chọn qua bản dùng thử so sánh 4 phương án: khối hộp ban đầu, voxel tinh xảo, đồ chơi bo tròn, và Nét Đông Sơn. Bộ dùng thử từng cất ở branch `prototype/phong-cach-hinh-anh`; branch ấy nay không còn trên GitHub.
- **Chỉ chơi màn hình ngang** (chủ dự án chốt: bỏ hẳn bố cục màn dọc cho dễ làm, mỗi bảng, mỗi nút chỉ còn một bố cục). Camera isometric, kéo và phóng to bằng chạm. Giao diện bằng HTML đặt đè lên cảnh 3D.
  - Cầm dọc thì một lớp phủ kín màn, hình điện thoại xoay sang ngang và lời nhắc "Xoay ngang điện thoại để chơi" (`ui/xoayNgang.ts`). Máy cho mở toàn màn hình và khóa hướng màn (Chrome Android, máy tính) thì lớp phủ có nút **Chơi toàn màn hình ngang**: mở toàn màn hình rồi khóa màn ngang. iPhone không cho khóa: lớp phủ chỉ nhắc xoay, kèm dòng "Máy không tự xoay thì tắt khóa xoay màn hình".
  - Khổ chụp kiểm tra mặc định là màn ngoài Fold5 cầm ngang (882×344, khổ thấp nhất phải vừa); thêm khổ điện thoại thường 844×390, máy tính bảng 1180×820, máy tính 1600×820 và 1913×910.
- **Khung giao diện ở kinh đô.** Bản đầu (còn màn dọc) chọn dock dưới qua bản dùng thử so ba phương án (A: góc màn hình, cột nút tròn hai bên; B: dock dưới; C: cột bên như thẻ tre, bảng mở từ bên phải; cả bộ cất ở PR #47, commit `66ba2cd`, đóng không gộp). Bản 2 (khung đang dùng) dựng dock thành cột dọc bên trái, bảng thành ngăn kéo dưới đáy:
  - **Dải tài nguyên** góc trên bên phải: cấp Điện, các tài nguyên ghi số gọn (531, 6,1k, 48,6k, 1,2tr; số đỏ khi kho đầy), dân, nút cài đặt. Có người rảnh thì ô dân xanh, kèm số người rảnh; chạm ô dân để giao việc cho người rảnh như trước. Chạm phần tài nguyên thì thả bảng kho: số đúng, sức chứa, thu chi mỗi phút, dân, quân.
  - **Hai cột theo việc** (đợt 6 của bản rà soát, `docs/de-xuat/ra-soat-du-an.md` B3.1). **Dock** bốn thẻ dựng cột dọc bên trái giữ việc ở kinh đô: **Quân** (mở bảng doanh trại, ghi số chỗ quân), **Xây dựng** nổi tròn, **Tướng** (mở bảng Tướng, xem dưới; thẻ có dấu ⚔️ khi có tướng sẵn sàng ra trận), **Lạc hầu** (thẻ nhiệm vụ; thẻ dock ghi tiến độ, chấm đỏ "!" khi có thưởng chờ nhận). Quân mờ tới khi có doanh trại; Tướng mờ tới khi bảng Tướng chưa có thẻ nào. Chạm lại thẻ đang sáng thì đóng bảng. Nút xoay cảnh ở cuối cột Dock. **Cột nút bên phải** là cột ra trận: **Phó bản** (mờ tới khi có doanh trại), **Dã ngoại**, **Lôi đài**, **Việt Nam**, **Đấu thành**; mỗi nút mở thẳng bảng của việc ấy, chạm lại nút đang sáng thì đóng. Không còn nút Thần thú ở cột phải: thần thú ở thẻ Thần thú của bảng Tướng, chọn thú đi theo ngay ở bảng Dã ngoại.
  - **Bảng Tướng** là nhà của mọi thứ về tướng (B3.2; `ui/bangTuong.ts`, thẻ nào có ở `ui/tuongThe.ts`): cột thẻ biểu tượng đồng bên trái cùng kiểu với bảng Việt Nam (lớp chung `.the-cot`, `.the-nut`). Thẻ Trang bị phủ cả màn hình (`tg-full`, ẩn tạm dải trên); thẻ Sức mạnh, Truyện, Thần thú có tiêu của (rèn, huân công, cho ăn, lễ vật) nên là bảng cao như bảng doanh trại (`tg-the`), còn thấy dải tài nguyên, chip thợ và nút kỹ năng giữ kinh đô (phiên duyệt PR đợt 6). Bốn thẻ: **Trang bị** (túi đồ, chỉ số; có khi đồ đã mở), **Sức mạnh** (từ khi thắng màn đầu hay đồ đã mở: đồ và Lực chiến từng tướng, Đền Phù Đổng, phúc lành Trời khi đang có, huân công kèm nút lên bậc, binh khí kèm nút rèn, cấp chung dã ngoại, liên kết đủ người về; mỗi nguồn ghi trận nào có tính: phó bản, giữ kinh đô, Đấu thành, trận đảo, dã ngoại, Lôi đài), **Truyện** (bốn bảng truyện Gióng, Sơn Tinh, An Dương Vương, Cao Lỗ chọn bằng chip, mỗi chip ghi tiến độ x/5, x/3 hay ⚔️ sẵn sàng, 💤 đang nghỉ; tướng đã về thì có nút sang thẻ Trang bị), **Thần thú** (khi dã ngoại mở). Thẻ Tướng ở dock mở thẻ xem lần trước (hướng dẫn chỉ tay Trang bị, Thần thú vì thế chạm đúng thẻ trước khi chỉ vào trong thẻ); đổi thẻ đi một lối (`Hud.datThe`): sang Trang bị thì tướng đang xem phải là tướng đã về (`tuongMo`). Bảng Điện, vòng nút Điện cùng một nút Tướng (cùng điều kiện `tuongTheCo`); chạm tướng ở kinh đô, nút Gióng ở lò rèn mở thẻ Truyện đúng bảng; chạm Hai Bà, nút Trang bị mở thẻ Trang bị; chạm thú mở thẻ Thần thú. Không còn danh sách tướng bật lên trên dock.
  - **Nút chính bám đáy bảng** (B3.3): bảng mở từ cột phải dài phải cuộn thì nút chính (Chuẩn bị, Xuất quân, Ra dã ngoại, Lên đài, Tìm đối thủ, Tiếp, Đánh) vẫn nằm ở đáy khung (`.nut-day`). Nút luôn là thứ cuối của khung cuộn: khung thử thách, trận gần đây, khối tài khoản, danh sách map, lời ghi chú đặt trước nút, nên cuộn hết là thấy đủ, không phần nào nằm khuất sau nút.
  - **Dòng tin** dưới đáy, cạnh cột Dock, gom mọi tin: giặc sắp tới, đang đánh, thiếu gạo, Tết, thuyền buôn, trinh sát đang đi. Tin gấp (giặc, đói) lên trước; nhiều tin thì nút "1/3 ›" lật từng tin; có tin mới thì về tin gấp nhất. Giặc đánh kinh đô thì nút kỹ năng hiện ngay trên dòng tin.
  - **Bảng trượt** là ngăn kéo trượt lên từ đáy, chừa cột Dock bên trái, cao tối đa 62% màn hình (không quá 460 điểm) để còn thấy kinh đô; bảng Xây dựng thấp hơn (tối đa 300 điểm), dàn ba cột. Bảng tướng phủ cả màn hình. Mở bảng thì camera đưa công trình đang chọn vào giữa phần kinh đô còn thấy, trên mép bảng.
  - Đang đặt, dời, trải, ghép công trình: dock và dòng tin ẩn, thanh dưới chỉ còn Hủy, Đặt và nút xoay cảnh; công trình xoay được thì thêm nút ↻ Xoay (xem mục Xoay công trình). Ngoài bãi chiến: dock và dòng tin ẩn, dải tài nguyên vẫn còn.
  - **Khung đồng thau hoa văn trống đồng** (đã làm; chủ dự án chọn trong ba đề xuất): chủ dự án yêu cầu khung giao diện kiểu Rồng Tiên bọc khung ngoài màn hình và khung các bảng; xem bản đầu (rồng ở góc dưới trái, rồng và chim tiên chầu mặt trời trên đầu bảng) thì **bỏ hình rồng, thay bằng các chi tiết trên mặt trống đồng**. Ba khung lắp thử vào game: Đồng thau đúc nổi, Sơn mài son thếp vàng (nhà sàn mái thuyền, chim tiên vàng), Núi và biển (thuyền chở người đội mũ lông chim, núi, sóng); chủ dự án chọn **Đồng thau**, hai khung kia bỏ. Làm ở `ui/khungDong.ts`, khối KHUNG ĐỒNG THAU cuối `style.css`:
    - Cùng màu, cùng bộ lọc nổi khối với bộ nút đồng; dải viền vòng tròn tiếp tuyến, hai góc trên mặt trời trống đồng, góc dưới trái đôi hươu (hươu đực có gạc, hươu cái đi sau, như vành hươu trên mặt trống), chim Lạc góc dưới phải; đầu bảng dải đồng chữ nâu sẫm.
    - Khung ngoài là dải mảnh sát mép màn hình (0,16 cỡ góc, chừng 5–6 điểm ở màn ngoài Fold5, 10 điểm ở máy tính) nằm dưới mọi nút, không nhận chạm; bảng trượt, bảng tướng, hộp thoại có bốn góc nẹp và huy hiệu hai chim Lạc bay chầu mặt trời trống đồng giữa mép trên; bản đồ phó bản (phủ kín màn) tự vẽ khung ngoài trên chính nó, hai góc dưới là nút góc; dải tài nguyên, chip thợ, dòng tin chỉ đổi màu viền. Mỗi mảnh hình là SVG dựng một lần thành ảnh như bộ nút đồng, không có chuyển động.
    - **Rồng thêm lại (chủ dự án duyệt sau khi chọn Đồng thau)**: chủ dự án đánh dấu chỗ trống ở mép trên giữa màn hình và hai bên huy hiệu đầu bảng, bảo vẽ thêm rồng vào đó; chọn rồng thần thú (con rồng vàng trong game), ảnh thứ hai Meshy vẽ. Đầu bảng hai rồng chầu về huy hiệu (rồng trái quay phải, rồng phải quay trái), nằm dưới chữ tiêu đề và nút ✕; tiêu đề dài hay có chip số (Doanh trại ở màn ngoài Fold5) lấn tới chỗ rồng trái, hay bảng hẹp dưới 520 điểm, thì ẩn cả hai rồng; mép trên giữa màn hình hai rồng chầu một mặt trời nhỏ, dưới dải viền trên, màn thấp mà dải tài nguyên lấn giữa màn thì dời vào khe giữa chip thợ và dải tài nguyên, thu nhỏ cho vừa, khe hẹp quá thì ẩn. Không nhận chạm. Mặt trời hai góc trên (và bốn góc bản đồ phó bản) cũng đổi sang ảnh đồng Meshy vẽ theo mặt trời SVG cũ.
    - Ảnh rồng, mặt trời vẽ bằng Meshy (`nano-banana-2`, ảnh mẫu là rồng thần thú chụp ngang và mặt trời SVG của khung), đúc lại thành phù điêu đồng thau Đông Sơn; xử lý thêm viền nâu đậm, bóng đổ cho rõ ở cỡ nhỏ, lấp lỗ giữa các tia mặt trời. Tệp ở `public/anh-khung/`, nguồn và cách làm lại ở `public/anh-khung/NGUON.md`. Các mảnh khác (dải viền, đôi hươu, chim Lạc, góc bảng, huy hiệu) vẫn là SVG.
    - **Giao diện không che khung** (chủ dự án: "đè lên khung"): dải tài nguyên lùi khỏi mặt trời góc trên phải, xuống dưới dải viền trên; hai cột nút trái, phải dừng giữa mặt trời góc trên và đôi hươu, chim Lạc góc dưới (màn rất thấp thu gọn nút để không đè góc và không cắt ngang chấm số); bảng trượt, dòng tin và ô bật lên trên Dock đặt giữa, lọt giữa đôi hươu và chim Lạc (lề hai bên bằng nhau, không hẹp hơn cột Dock), đáy sát trên dải viền dưới; hộp thoại đệm đầu bảng dưới huy hiệu; đầu bảng toàn cảnh lùi khỏi mặt trời hai góc trên (màn thấp gộp tên bảng, thẻ chương và chip huân công một hàng); bảng Xây dựng thấp hơn chút cho huy hiệu khỏi lấn dải tài nguyên, lưới ảnh tự tính lại số cột, số hàng theo cỡ bảng (màn ngoài Fold5 vẫn 4 cột × 2 hàng: ô nhỏ hơn chút, tên công trình tối đa 2 dòng kèm nhãn mốc mở). Thẻ Trang bị của bảng tướng phủ màn ẩn tạm dải trên khi mở.
    - Mặc định bật; Cài đặt có dòng **Khung đồng thau** Bật/Tắt, lưu riêng từng máy như Bóng đổ. Tắt thì giao diện trơn như trước khi có khung: không rồng, dải tài nguyên và bảng về chỗ, cỡ cũ.
- **Vòng nút quanh công trình** (chủ dự án yêu cầu; PR 1, 2 đã làm): chạm một công trình thì không mở bảng trượt ngay mà hiện một vòng nút tròn đồng nổi (bộ Đồng thau như dock, nhãn chữ nhỏ dưới mỗi nút) ngay tại chỗ công trình, vòng chạy theo công trình khi kéo cảnh và kẹp trong phần màn hình không bị dải tài nguyên, dock, dòng tin che. Tối đa 7 nút.
  - Nút **ℹ️ Thông tin** luôn ở đỉnh vòng, mở bảng công trình đầy đủ như trước (doanh trại nhiều thẻ, rèn binh khí, Tết, chia dân làm…). Các nút khác xếp đều theo chiều kim đồng hồ: Sửa (khi hư), Nâng cấp (hay Đắp với lũy, đê), Đố sử (khi đang có việc xây còn lượt hỏi), Đóng/Mở cống (cống đê), Dời, Xoay (loại xoay được), Dỡ (loại dỡ được).
  - **Nâng cấp** không nâng ngay mà mở thẻ nhỏ xác nhận dưới vòng: cấp mới, giá (thiếu tô đỏ), thời gian xây, lý do chưa nâng được, nút Thôi và ✓ Đồng ý; lũy, đê liền đoạn có thêm nút nâng cả đoạn. Chưa nâng được thì nút trên vòng mờ đi nhưng vẫn bấm được để đọc lý do. **Dỡ** cũng hỏi lại trước khi dỡ (dỡ không hoàn của).
  - Công trình đang dựng mới chỉ có ℹ️ (khối việc, nút hủy) và Đố sử. Đang có bảng, ô bật lên, đang đặt, dời công trình hay ở bãi chiến thì vòng ẩn; chạm chỗ trống thì vòng tắt.
  - Nút riêng từng loại (PR 2), mỗi nút một hình đồng, nằm giữa Đố sử và Dời; chỉ lấp chỗ còn trống trong 7 nút (Dời, Xoay, Dỡ luôn còn; nút riêng thừa vẫn có trong bảng ℹ️), hiện theo đúng điều kiện như nút ấy trong bảng:
    - Doanh trại: **Luyện quân**, **Giữ kinh đô**, mở bảng doanh trại đúng thẻ (không còn nút Tướng: xem tướng ở bảng Tướng, thẻ Tướng trên Dock).
    - Trại giáo, trại cung, chuồng voi, trại nỏ: **Luyện**, mở bảng và cuộn tới hàng luyện. Lò rèn (từ chương 2): **Rèn**, mở bảng và cuộn tới mục rèn binh khí.
    - Điện: **Hội Tết** (khi Tết đã mở), rồi một nút **Tướng** mở bảng Tướng (đợt 6 của bản rà soát; trước có bốn nút Gióng, Sơn Tinh, An Dương, Cao Lỗ). Lò rèn có nút **Gióng** (mở thẳng bảng truyện Gióng ở thẻ Truyện, vì lò rèn rèn đồ sắt cho Gióng). Bốn công trình Tết: **Hội Tết**.
    - Thành (chương 4, chưa có ụ): **Ụ nỏ** mở thẻ xác nhận giá, lý do chưa đặt được, ✓ Đồng ý; ụ hư thì **Sửa ụ**. Chòi canh cấp 8 ghép được: **Ghép**.
    - Bến thuyền khơi: **Ra đảo** (camera ra quần đảo của bến), từ Điện 10 thêm **Đồn đảo**. Đồn biên: **Lính đóng** (mở bảng).
    - Cống đê: **Đóng cống**/**Mở cống**.
  - Công trình ra ngoài màn hình (kéo cảnh đi, camera ra đảo) thì vòng ẩn, không kẹp ở mép.
- **Màn hình vào game**: hiện mỗi lần mở game (tải trang), trước khi vào kinh đô.
  - Trên cùng là mặt trống đồng Đông Sơn làm biểu tượng: ngôi sao 14 cánh ở giữa, các vòng vạch, vòng tròn chấm giữa, răng cưa, và sáu chim Lạc bay ngược chiều kim đồng hồ (vòng chim xoay chậm). Dưới là tên game ("Thời đại" chữ nhỏ giãn, "Văn Lang" chữ to) và một dòng giới thiệu. Không có dòng tên các nhân vật.
  - Dưới cùng là thẻ tóm tắt bản lưu (chương đang chơi và tên truyện của chương, hay "Đã hết truyện"; cấp Điện; số dân; đã vắng bao lâu) và nút **Chơi tiếp**. Chưa xem đoạn truyện nào (kể cả lời mở Con Rồng cháu Tiên) thì coi là game mới: thẻ ghi "Kinh đô mới, chờ người dựng nước", nút là **Bắt đầu**. Góc trên có nút bật, tắt tiếng.
  - Màn hình hiện ngay khi trang tải, trong lúc dựng cảnh 3D; lúc ấy nút ghi "Đang dựng kinh đô…" và chưa bấm được. Dựng xong thì lớp phủ mờ đi, kinh đô của bản lưu hiện ra ở giữa màn hình (trên và dưới phủ màu giấy cho dễ đọc chữ), camera trôi chậm quanh chỗ nhìn ban đầu.
  - Luật chơi đứng yên ở màn hình này: thời gian nằm ở đây tính như lúc vắng mặt. Bấm nút thì nghe ba tiếng trống đồng, màn hình mờ đi, camera lướt về chỗ nhìn ban đầu, giao diện chính hiện ra, rồi mới tới bảng báo thu hoạch lúc vắng, kết quả trận và đoạn truyện đang chờ như trước.
  - Màn rộng mà thấp (điện thoại): bình phong thu gọn hai cột (~56% bề ngang: biểu tượng và tên bên trái, thẻ và nút bên phải), tâm camera trôi dịch nhẹ sang trái để Điện Vua Hùng hiện trọn ở phần cảnh mở bên phải.
- Máy thử chính là **Samsung Galaxy Z Fold5**, cầm ngang cả màn ngoài (dài, thấp) lẫn màn trong.
- Mục tiêu 60 khung hình/giây trên Fold5, ít nhất 30 trên máy Android tầm trung đời cũ. Bãi chiến tối đa khoảng 40–60 lính.
- Độ nét (pixel ratio) mặc định 1,5, không vượt quá màn hình thật, đặt lại mỗi lần đổi cỡ màn hình (mở hay gập Fold5). Cài đặt có 3 mức: Tiết kiệm (1), Vừa (1,5), Nét (2). Lựa chọn lưu riêng trên từng máy, không đi theo mã lưu.
- **Khung hình** (bảng Cài đặt, dưới dòng Độ nét; chủ dự án duyệt khi báo chơi trên điện thoại máy nóng nhanh): 30 / 60 (mặc định) / Tối đa, lưu riêng từng máy như Độ nét. Trước đây vòng lặp vẽ cả cảnh mỗi lần màn hình làm tươi, nên màn 90, 120 Hz vẽ tới 90, 120 khung mỗi giây (kinh đô Điện 5 mỗi khung chừng 615 lệnh vẽ, 2,1 triệu tam giác; chương 5 chừng 846 lệnh vẽ, 2,8 triệu). Mặc định 60: màn 60 Hz y như cũ, màn 120 Hz vẽ một nửa; Tối đa là theo màn hình như cũ. `NhipKhung` (`render/nhipKhung.ts`) hẹn khung cộng dồn từng bước nên màn 90 Hz giới hạn 60 vẫn ra 60 khung, không tụt về 45. Kèm theo, không đổi được trong Cài đặt:
  - Màn hình vào game vẽ 30 khung (`KHUNG_MAN_VAO`): chỉ có camera trôi chậm sau tên game.
  - Giao diện che kín cảnh thì không vẽ cảnh (`Hud.cheKin`, `World.update(dt, ve)`): bản đồ phó bản và các bảng mở từ cột bên phải (nền giấy đặc), thẻ Trang bị của bảng tướng phủ cả màn hình ở điện thoại (máy tính thì bảng gọn giữa màn hình, còn thấy kinh đô nên vẫn vẽ), lớp nhắc xoay ngang khi cầm dọc. Vòng lặp vẫn chạy 10 khung mỗi giây (`KHUNG_CHE`, mỗi khung 0,1 giây vừa đúng trần `dt`) cho luật chơi, trận Đấu thành, dòng tin theo kịp; đóng bảng thì vẽ lại ngay khung kế.
  - Không xin `powerPreference: 'high-performance'` khi tạo trình vẽ: để trình duyệt tự chọn cho máy đỡ nóng, đỡ tốn pin (máy tính có hai card thì có thể vẽ bằng card tích hợp).
- **Bóng đổ** (bảng Cài đặt, dưới dòng Ngày đêm): Bật (mặc định) / Tắt, lưu riêng từng máy như Độ nét. Tắt thì nắng thôi đổ bóng ở kinh đô lẫn bãi chiến, bỏ hẳn lượt vẽ bóng mỗi khung, cho máy yếu (chủ dự án chọn sau khi đo). Kinh đô Điện 5: 494 → 389 lệnh vẽ, 2,39 → 1,93 triệu tam giác; Điện 8: 910 → 715 lệnh vẽ, 3,39 → 2,68 triệu. Nhà cửa, cây, lính không còn bóng dưới chân nhưng vẫn đọc rõ.
- **Sao lưu, chuyển máy** (bảng Cài đặt). Game tự lưu trên trình duyệt. Muốn sang máy khác thì dùng một trong hai cách:
  - **tệp lưu**: bấm Tải về, hoặc Gửi qua bảng chia sẻ của điện thoại (Zalo, Messenger, Drive). Máy kia bấm Chọn tệp ở dòng Mở tệp lưu. Nút Gửi chỉ hiện trên máy chia sẻ được tệp. Tệp lưu là tệp `.txt` chứa đúng mã lưu, tên theo ngày giờ (`thoi-dai-van-lang-2026-11-01-1430.txt`);
  - **mã lưu**: chép rồi dán vào ô Nhập mã lưu.
  - Mã lưu được nén (đầu mã `TDVL2:`), ngắn hơn mã đời đầu (`TDVL1:`) chừng 4–8 lần: ván mới chừng 1.000 ký tự (trước 4.200), lên Điện 8 chừng 1.550 (trước 7.300), kinh đô xây kín chừng 4.000 (trước 31.000). Mã đời đầu vẫn nhập được. Nén bằng thư viện `fflate` vì nén xong ngay trong lúc bấm: Safari trên iPhone chỉ cho chép mã và mở bảng chia sẻ ngay lúc người chơi chạm.
  - Nạp tệp hay mã lưu thì tiến trình hiện tại bị thay bằng tiến trình trong đó.
- Hiệu ứng âm thanh ngắn tạo bằng code (Web Audio), có nút tắt tiếng. Nhạc nền để bản sau.
- TypeScript + Vite. Phần tính toán (`src/game/`) không phụ thuộc DOM hay Three.js và có test tự động bằng Vitest. GitHub Actions build, chạy test rồi đăng lên GitHub Pages.

## Quyền riêng tư và nhãn độ tuổi (chủ dự án yêu cầu, đã làm)

Sau khi rà quy định phát hành game ở Việt Nam (Nghị định 147/2024/NĐ-CP; Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, Nghị định 356/2025/NĐ-CP), chủ dự án cho làm trang chính sách quyền riêng tư và nhãn độ tuổi. Chưa đổi luật chơi, chưa làm giới hạn giờ chơi hay xác thực tài khoản (thủ tục giấy phép G1 là việc của doanh nghiệp phát hành, ngoài game).

- **Nhãn 12+**: đánh trận kiểu hoạt hình, không máu me; không cờ bạc, không mua bán bằng tiền thật. Kèm khuyến cáo "Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khỏe". Hiện ở góc trên màn hình vào game (cạnh nút tiếng, kèm lối tới chính sách) và cuối bảng Cài đặt.
- **Chính sách**: một nguồn chữ (`vi.quyenRiengTu`, dựng ở `ui/quyenRiengTu.ts`) cho hai chỗ: bảng trong game (Cài đặt, dòng Chính sách quyền riêng tư) và trang riêng `quyen-rieng-tu.html` (trang thứ hai của Vite, có địa chỉ để dán vào màn hình xin quyền của Google). Kể: chơi một mình không gửi gì đi; tính năng trên mạng gửi gì (mã ẩn danh, tên tự đặt, bản chụp kinh đô, trận, tỉnh, lượt gọi); Google gửi email và mã tài khoản; game không thu gì (họ tên thật, ngày sinh, vị trí, quảng cáo, đo lường, tiền); máy chủ Supabase ở nước ngoài; giữ bao lâu (số ngày `GIU` khớp hàm dọn ở migration); quyền xem, xóa; trẻ em dưới 16 tuổi hỏi cha mẹ; liên hệ qua mục Issues của repo (không ghi email riêng).
- **Lời đồng ý** ("Dùng tính năng trên mạng là bạn đồng ý với Chính sách quyền riêng tư", `dongYHtml`, mở trang riêng ở thẻ mới) dưới mọi nút lần đầu gửi dữ liệu lên máy chủ: Tham gia Đấu thành, Gắn hay Đăng nhập Google (màn hình vào game, Cài đặt, thẻ Đấu thật), chọn tỉnh lần đầu ở bảng Việt Nam.
- Đổi cách thu, giữ dữ liệu trên máy chủ thì sửa chữ chính sách và ngày cập nhật cùng lúc; `quyenRiengTu.test.ts` canh số ngày khớp migration.

## Thuật ngữ và biểu tượng

Đợt 7 của bản rà soát (`docs/de-xuat/ra-soat-du-an.md` B3.5). Chữ hiển thị (`src/text/vi.ts`) và hình trên nút theo bảng này. Thêm tính năng thì dùng đúng từ, đúng hình ở đây; từ hay hình mới thì thêm dòng.

### Thuật ngữ

| Dùng | Nghĩa | Không dùng |
|---|---|---|
| **Giữ kinh đô** | Giặc đánh vào kinh đô (lũ, yêu tinh, quân Triệu, quân Hán) và việc bố trí lính chờ sẵn (thẻ Giữ kinh đô của doanh trại, nút Giữ kinh đô ở vòng nút) | "Giữ thành", "thủ thành" cho việc này. "Giữ thành" chỉ còn trong lời truyện (giữ thành Cổ Loa) và ở Đấu thành (quân giữ thành là phe bị đánh) |
| **Kinh đô** | Đất bên này sông quanh Điện. Tên theo đời: Phong Châu, Cổ Loa, Mê Linh (mục Kinh đô theo đời) | |
| **Điện** | Công trình chính. Tên đầy đủ theo kinh đô (Điện Vua Hùng…, `buildingName`); nút, dải tài nguyên ghi gọn "Điện cấp n" | |
| **Phó bản** | Các màn truyện đánh ngoài bãi, năm chương | |
| **Thử thách** | Ba kiểu đánh lại màn đã thắng (Giặc dữ, Không tướng, Hai binh chủng), thắng lần đầu được huân công | |
| **Đánh đồn** | Trận ở đồn giặc bên kia sông | "đánh trại" |
| **Dã ngoại** | Mười map mở, đội tướng đi đánh quái | "phiêu lưu" |
| **Lôi đài** | Lôi đài Phong Châu, 50 tầng đấu theo lượt | |
| **Đấu thành** | Đánh kinh đô người khác. Hai thẻ: **Đấu thật** (qua máy chủ, tính chiến công) và **Đánh thử** | "PvP" trong chữ hiển thị |
| **Lạc hầu** | Chỉ là người: quan văn khuyên bệ hạ, giao nhiệm vụ (thẻ Lạc hầu ở dock là chỗ ông nói), ghi Sổ Lạc hầu; người phải che chở ở tầng Hộ giá Lôi đài | Danh hiệu tỉnh (đã đổi ở đợt 8 thành Bồ chính đầu, Quan lang) |
| **Lạc tướng** | Tướng giữ kinh đô từ đầu game, đánh trống trận | Danh hiệu tỉnh |
| **Quan lang**, **Bồ chính đầu** | Hai danh hiệu tuần của tỉnh dẫn đầu (`DanhHieu` ở `muaTinh.ts`, mã vẫn `lacTuong`, `lacHau`): người góp nhiều nhất bên võ (Bồ chính quân, biên, hải) là Quan lang, bên văn (Bồ chính nông, thủy, thương) là Bồ chính đầu. Quan lang, Bồ chính là danh xưng có trong sử; "Bồ chính + việc", "Bồ chính đầu" là tên đặt cho game | "Lạc tướng", "Lạc hầu" cho danh hiệu |
| **Tướng** | Tên đầy đủ một bộ (`vi.ui.heroNames`): Thánh Gióng, Sơn Tinh, An Dương Vương, Cao Lỗ, Trưng Trắc, Trưng Nhị, Bà Triệu, Triệu Quang Phục, Mai Thúc Loan, Ngô Quyền, Lý Thường Kiệt, Thạch Sanh, Cô Tấm, Chử Đồng Tử, Mẫu Liễu Hạnh, Lạc Long Quân, Âu Cơ. Nhãn dưới nút vòng nút chật chỗ thì được ghi gọn (Gióng) | Tên gọi tắt ở bảng, lời ("An Dương", "Gióng" ngoài nhãn vòng nút). Tên bộ đồ (bộ Liễu Hạnh, bộ Phù Đổng) là tên bộ, không phải tên tướng |
| **Tướng truyện**, **tướng dã ngoại**, **tướng truyền thuyết** | Tướng về theo truyện năm chương; năm tướng về ở map dã ngoại 6–10; sáu tướng về ở tầng Thử tài Lôi đài. Hai loại sau ghi "Đánh ở dã ngoại và Lôi đài" | |
| **Tỉnh ta** | Thẻ bảng Việt Nam về tỉnh mình đã chọn | "Bệ hạ" làm tên thẻ |
| **Bồ chính** | Chức người chơi giữ ở tỉnh (quân, nông, thủy, thương, biên, hải) | |
| **Huân công** | Điểm có từ thử thách, giặc chung, cuối kỳ thi đua; mua bậc thêm máu, sức đánh ở phó bản, thử thách, đánh đồn, giữ kinh đô, Đấu thành, giặc chung, Trừ yêu (không ở dã ngoại, Lôi đài, trận đảo) | |
| **Lực chiến** | Một con số tóm tắt sức tướng, chỉ để xem: chỉ tính chỉ số gốc và đồ, nên đúng ở mọi nơi tướng đánh (đợt 8). Đền, phúc lành Trời, huân công ghi ở dòng phụ kèm nơi có tác dụng | |
| **Chiến công** | Điểm xếp hạng Đấu thật, thắng thua mới đổi | |
| **Cấp chung** | Cấp của đội dã ngoại, chỉ cộng khi đánh trên map | "cấp tướng" |
| **Thân**, **liên kết** | Liên kết: cặp, nhóm tướng có duyên với nhau. Thân: tích lũy khi thắng trận cùng nhau (dã ngoại tính theo quái, boss); đủ thân thì liên kết lên cấp | |
| **Bậc binh khí** | Bậc rèn ở lò rèn cho từng binh chủng | |
| **Cường hóa** | Nâng món trang bị, làm ở thẻ Trang bị của bảng Tướng | "cường hóa ở lò rèn" |
| **Phúc lành** | Phúc lành Đất và Trời của Hội Tết | "Phúc lành tỉnh" |
| **Lộc tỉnh** | Phần cộng làm ra cả kỳ thi đua sau, theo hạng tỉnh kỳ trước (`phucMua` ở `muaTinh.ts`, mã vẫn `phuc`; đợt 8 đổi tên cho khỏi trùng phúc lành Tết) | "Phúc lành tỉnh" |
| **Mùa lũ** | Mùa lũ ở kinh đô | Ghi trơn "mùa" |
| **Kỳ thi đua** | 4 tuần của bản đồ Việt Nam: đổi tỉnh, xếp hạng tỉnh, lộc tỉnh, thưởng cuối kỳ (mã vẫn `mua`, `muaCua`; đợt 8 đổi tên cho khỏi trùng mùa lũ) | "Mùa tỉnh" |

### Biểu tượng

- **Quy tắc**:
  - Việc, tính năng, đầu bảng, nút mở bảng: biểu tượng đồng chạm nổi (`ui/nutNoi.ts`). Trên nút lớn, thẻ dock, vòng nút là ảnh khối `nutNoi(id)`; đứng trong dòng chữ (đầu bảng, nút chữ, chip) là `icDong(id)` cao 1,5 chữ.
  - Vật, người (công trình, tài nguyên, binh chủng, tướng, quái, thú): ảnh hay emoji. Đầu bảng công trình là ảnh công trình vẽ sẵn (ảnh bảng Xây dựng; công trình chưa có ảnh thì emoji). Đội dã ngoại là ảnh bán thân tướng như bảng Tướng, Lôi đài.
  - Nút làm việc tại chỗ (cho ăn, rèn một bậc, sửa, đánh dấu…) vẫn emoji: chúng là động tác, không phải tính năng.
  - Mỗi hình một nghĩa: một biểu tượng đồng chỉ chỉ một việc, một emoji chỉ chỉ một thứ.
- **Biểu tượng đồng** (mỗi hình một nghĩa):

| Hình | Nghĩa | Ở đâu |
|---|---|---|
| `quan` | Quân: doanh trại, lính đóng đồn biên, đem quân đánh giặc chung | Dock, vòng nút đồn biên, thẻ Giặc của bảng Việt Nam |
| `xayDung` | Xây dựng, mẫu kinh đô | Dock, đầu bảng Xây dựng, Sổ hướng dẫn mẫu kinh đô |
| `tuong` | Bảng Tướng, trang bị tướng | Dock, nút Tướng ở vòng nút Điện, nút Trang bị |
| `lacHau` | Lạc hầu, Sổ Lạc hầu | Dock, ô bật Lạc hầu, nút Sổ |
| `xoay` | Xoay cảnh (camera) | Nút xoay góc màn hình |
| `xoayNha` | Xoay công trình 90° | Thanh đặt công trình, vòng nút, bảng công trình |
| `caiDat` | Cài đặt | Dải tài nguyên, đầu bảng |
| `phoBan` | Phó bản | Cột phải, đầu bảng |
| `daNgoai` | Dã ngoại | Cột phải, đầu bảng, nút Vào map |
| `thanThu` | Thần thú | Thẻ bảng Tướng |
| `loiDai` | Lôi đài | Cột phải, đầu bảng, nút Lên đài |
| `dauThanh` | Đấu thành | Cột phải, đầu bảng |
| `vietNam` | Bản đồ Việt Nam | Cột phải, đầu bảng |
| `sucManh`, `truyen` | Thẻ Sức mạnh, Truyện của bảng Tướng; `truyen` cũng là nút đọc lại truyện (Hết truyện, chuyện tỉnh quy về) | Bảng Tướng, đầu đoạn truyện |
| `thongTin`, `nangCap`, `doi`, `sua`, `do`, `cat` | Thông tin, Nâng cấp, Dời, Sửa, Dỡ, Cất vào kho | Vòng nút |
| `doSu` | Đố sử | Vòng nút, nút trả lời, hộp thoại đố |
| `tho` | Tốp thợ, bảng Thợ hồ | Chip thợ, đầu bảng |
| `giu`, `luyen` | Giữ kinh đô, Luyện quân | Vòng nút doanh trại, nơi ở |
| `ren` | Rèn (binh khí, đồ cho Gióng) | Vòng nút, bảng lò rèn |
| `tet` | Hội Tết | Vòng nút, bảng Điện, đầu bảng Tết |
| `cong` | Cống đê | Vòng nút, Sổ hướng dẫn |
| `uNo`, `ghep` | Ụ nỏ, ghép lầu nỏ | Vòng nút |
| `dao` | Quần đảo: ra đảo (camera), bảng quần đảo | Vòng nút bến thuyền khơi, đầu bảng quần đảo |
| `donDao` | Đồn đảo | Vòng nút, bảng bến thuyền khơi, bảng quần đảo, Sổ hướng dẫn |
| `thuyen` | Thuyền buôn | Đầu bảng thuyền buôn |
| `rung` | Khoảnh rừng | Đầu bảng Khoảnh rừng |
| `benKia` | Đất bên kia sông | Đầu bảng, Sổ hướng dẫn |
| `huan` | Huân công | Chip huân công, Sổ hướng dẫn thử thách |
| `bia`, `an`, `bucThi` | Thẻ Tỉnh, Tỉnh ta, Thi đua của bảng Việt Nam; `an` cũng đứng trước dòng tỉnh của ta | Bảng Việt Nam |

- **Emoji còn dùng** (giữ một nghĩa):

| Emoji | Chỉ nghĩa | Đã gỡ nghĩa khác |
|---|---|---|
| 🏯 | Điện, kinh đô (cả "xem kinh đô", "kinh đô bị đánh", mẫu Phong Châu) | Bồ chính biên thành 🧭 (trinh sát); Đấu thành, đồn đảo thành biểu tượng đồng |
| 🐉 | Rồng: Lạc Long Quân, rồng thần thú, Khí rồng, thuồng luồng, Đền Rồng Tiên | Thần thú (thành biểu tượng đồng), Triệu Quang Phục thành 🛶; "Danh tướng và thần thú" ở màn hình vào game thành 🌟 |
| 📜 | Lạc hầu (người nói, tầng Hộ giá) | Lý Thường Kiệt, Nam quốc sơn hà thành 🖌️; lời giảng đố sử, Biên niên sử ở màn hình vào game thành 📖 |
| 📖 | Lời kể: đoạn truyện, lời giảng đố sử, Biên niên sử kinh đô | |
| 🥁 | Trống đồng: Lạc tướng, Trống trận, sân trống đồng, lời thắng trận (cả thắng thủy binh, thủy quân Hán) | Lôi đài (thành biểu tượng đồng), Lời kể thành 📖, Đất Văn Lang thành 🗺️, Hết truyện ở màn hình vào game thành 🏁 |
| 🎖 | Số huân công đứng cạnh con số (thưởng, giá) | Chip huân công thành biểu tượng đồng |
| 🎯 | Nỏ: lính nỏ, nỏ thủ giặc, trại nỏ, lầu nỏ, ụ nỏ, Nỏ liên châu, mẫu Cổ Loa giữ sông | Cao Lỗ thành 🛠️ (thợ chế nỏ), Đánh thử thành 🧪, thắng thủy binh thành 🥁, trại cung thành 🏹 (cung), khiêu khích ở Lôi đài thành 💢 |
| 🏹 | Cung: cung thủ, trại cung; An Dương Vương, Nỏ thần | |
| 🏝️ | Đảo, quần đảo (bảng quần đảo, trận giữ đảo, dòng tin đảo) | Thanh trận giữ đảo thôi dùng 🌴 |
| 🌴 | Cây cau (đồ trang trí) | |
| 🌅 | Đền Cuông | Lý Nam Đế thành 🏛️ |
| 🗺️ | Đất Văn Lang (bảng Việt Nam) | Áp mẫu kinh đô thành 📐 |

## Bản đồ

- Lưới **76×76 ô** (từ bản lưu phiên bản 18; phiên bản 11–17 là 55×55, xem mục Kế hoạch: kinh đô lớn và Kế hoạch: vùng đất bên kia sông). Hai nhánh sông rộng 7 ô (ô 52–58) bao kinh đô ở phía nam và phía đông, gợi ngã ba Bạch Hạc: sông Thao phía đông chảy từ bắc xuống, đổ vào sông Đà ở góc đông nam; sông Đà chảy suốt về phía đông. Sông rộng 7 ô để bến chợ cấp 8 cùng hai thuyền buôn neo gọn giữa dòng, còn luồng cho thuyền qua lại sát bờ bên kia (trước bản lưu 18, sông trong lưới chỉ rộng 3 ô, nước vẽ lùi bờ bên kia ra ngoài lưới). Bên kia sông là bờ đông sông Thao và bờ nam sông Đà (từ ô 59, chưa khai phá). Hai cạnh bắc và tây là rừng; hai ô ngoài cùng luôn là rừng, chỗ giặc trên bộ xuất phát. Phía đông nam là biển Đông: bờ biển chạy chéo như bờ biển Bắc Bộ, góc đông nam sau ngã ba là cửa biển (xem mục Kế hoạch: biển Đông, bến thuyền khơi).
- Điện Vua Hùng (móng 10×10, từ bản lưu phiên bản 20; trước đó 5×5 ở ô 37, 37) ở ô (32, 32), dời và xoay được (xem mục Điện Vua Hùng 10×10). Đất giữa dải rừng ngoài cùng và sông chia thành **10×10 khoảnh 5×5**. Lúc đầu mở sẵn 25 khoảnh ở góc sông (vùng **25×25**); muốn thêm đất thì **phát rừng** từng khoảnh, người chơi tự chọn, phát bao nhiêu tùy ý, giá tăng từng nấc (xem mục Khoảnh đất).
- Công trình nhiều ô: mười bốn loại (Điện, ruộng, bến, nhà sàn, bãi đất đá, lò rèn, kho, doanh trại, trại giáo, trại cung, chuồng voi, vườn đậu lá dong, chuồng lợn, bếp gói bánh) vẽ lại trên trọn móng, có sân, lối, rào theo bản vẽ (xem mục Vẽ lại công trình trên móng). Xưởng mộc, làng chài là công trình mới, vẽ thẳng trên móng theo bản vẽ. Các loại còn lại (bốn đền, ruộng nếp) vẫn là mô hình móng cũ phóng theo móng mới, chừa viền cỏ chừng 12% móng. Từ khi kinh đô thoáng hơn (bước 2), mô hình vẽ trên móng co vào trong chừa viền cỏ 0,2 ô mỗi bên (`VIEN_MONG`), sân có bờ đá kê thấp quanh mép, để nhà kề nhau không liền một khối; bến, làng chài, bến thuyền khơi (phải chạm sông), Điện, doanh trại (đã có tường, rào) giữ trọn móng.
- Ô đất có **độ cao theo bậc** ngay từ đầu game (xem mục Độ cao ô đất ở chương 2). Chương 1 chỉ để nhìn; từ chương 2 độ cao quyết định ô nào ngập lũ.

### Khoảnh đất (bản lưu phiên bản 12, đã làm)

Học cơ chế mở đất của Forge of Empires, Elvenar: đất chia khoảnh, người chơi tự chọn khoảnh nào, trả tiền là mở ngay.

Lúc đầu mỗi cấp Điện chỉ cho phát tới một số khoảnh (lượt: 18, 24, 32, 38, 48, 60, 72, 80), giá 2–3% giá nâng Điện kế tiếp. Sau đó chủ dự án đổi: **đất bên này sông phát thoải mái, không giới hạn lượt, giá tăng từng nấc** theo số khoảnh đã phát; **đất bên kia sông không mua bằng của được, phải điều quân** dẹp đồn giặc mà chiếm (xem mục Kế hoạch: vùng đất bên kia sông).

- **Lưới khoảnh**: 10×10 khoảnh 5×5 phủ ô 2..51. Không khoảnh nào chạm sông hay dải rừng ngoài cùng (hai ô sát mép bắc, mép tây, chỗ giặc trên bộ ẩn nấp; chạm vào đó thì báo "Rừng thiêng ngoài cùng").
- **Lúc đầu** mở sẵn 25 khoảnh ở góc sông (vùng 25×25), Điện 10×10 cách rìa rừng 5 ô, cách sông 10 ô (trước bản lưu 20: 16 khoảnh, vùng 20×20, Điện 5×5 nằm giữa).
- **Không giới hạn lượt**: cấp Điện nào cũng phát được, đủ của thì phát được hết 84 khoảnh rừng bên này sông (cả 100 khoảnh, chừng 50×50 ô). Dải rừng ngoài cùng (hai ô sát mép bắc, mép tây) không thuộc khoảnh nào nên vẫn là rừng, giặc trên bộ vẫn có chỗ hiện ra. Số công trình tối đa vẫn theo cấp Điện, nên đất rộng chỉ cho kinh đô thoáng hơn chứ không thêm sản lượng.
- **Phát được** khi khoảnh chạm đất đã mở theo bốn hướng, không có giặc, lũ hay trinh sát báo, đủ của.
- **Giá tăng từng nấc** theo số khoảnh đã phát, không theo cấp Điện; chỉ gạo và vỏ ốc. Khoảnh thứ 26 (khoảnh phát đầu tiên) giá 34 gạo, 25 vỏ ốc (`KHOANH_COST_BASE`; trước bản lưu 20 khoảnh phát đầu tiên là khoảnh thứ 17, giá 20 gạo, 15 vỏ ốc, nay giá đầu đặt cho khoảnh thứ 26 vẫn y như nấc cũ, nên phát hết rừng tốn ngần ấy như cũ); mỗi khoảnh phát thêm thì khoảnh sau đắt hơn 6% (`KHOANH_COST_STEP`), cứ chừng 12 khoảnh giá gấp đôi. Làm tròn dưới 100 tới đơn vị, dưới 1000 tới 5, từ 1000 tới 10, nên nấc nào cũng đắt hơn nấc trước. Sức chứa kho theo cấp Điện tự chặn các nấc giá cao.

  | Khoảnh thứ | 26 | 27 | 28 | 33 | 41 | 49 | 61 | 73 | 81 | 91 | 100 |
  |---|---|---|---|---|---|---|---|---|---|---|---|
  | Gạo | 34 | 36 | 38 | 51 | 81 | 130 | 260 | 525 | 840 | 1500 | 2540 |
  | Vỏ ốc | 25 | 27 | 28 | 38 | 60 | 95 | 190 | 385 | 615 | 1100 | 1860 |
  | Cộng dồn gạo | 34 | 70 | 108 | 335 | 871 | 1731 | 4056 | 8726 | 14241 | 25961 | 44251 |

  Phát hết rừng tốn chừng 44 nghìn gạo, 33 nghìn vỏ ốc: chỗ tiêu cho cuối game khi gạo tràn kho. Người chơi mô phỏng chỉ phát khi hết chỗ thoáng và vẫn giữ được phần dành để nâng Điện: tới Điện 8 phát 12 khoảnh (37 khoảnh đất), tiêu chừng 570 gạo, 420 vỏ ốc, chưa tới 1% số chi; nhịp lên Điện gần như không đổi.
- **Gỗ khi phát rừng**: cây chặt được số gỗ bằng nửa số gạo của giá khoảnh, làm tròn 5, ít nhất 10 (`khoanhWood`; xem mục Kế hoạch: cổng thành, xưởng mộc, làng chài). Giá tăng từng nấc nên khoảnh đầu chỉ được 15 gỗ, khoảnh thứ 49 được 65 gỗ, khoảnh cuối được 1270 gỗ; người chơi mô phỏng tới Điện 8 được chừng 290 gỗ từ phát rừng.
- **Chạm** vào rừng chưa phát thì mở bảng **Khoảnh rừng**: khoảnh tô vàng; bảng ghi số khoảnh đã mở trên 100, giá, giá khoảnh sau (nấc kế tiếp), nút Phát rừng, hay lý do chưa phát được (chưa sát đất, đang có giặc, thiếu của). Khoảnh ven sông có ghi chú: dựng được bến nhưng mùa lũ dễ ngập.
- **Hình ảnh**: rừng thưa dần ở bìa đất đã mở; khoảnh phát được (sát đất đã mở) có **cọc mốc** tre buộc vải đỏ. Từ khi làm kinh đô bớt ô vuông (mục Kế hoạch: kinh đô bớt ô vuông, bước 1): bìa rừng lồi lõm theo nhiễu, không thẳng theo mép khoảnh, khoảnh phát được không còn thưa cây riêng cả khoảnh, mỗi khoảnh một cọc mốc ở một ô gần giữa khoảnh thay bốn cọc ở bốn góc.
- **Rừng nhẹ máy**: rừng có cả nghìn cây nên là phần nặng nhất của cảnh. Mật độ rừng 0,3 (trước 0,7), cây gỗ vẽ ở độ chi tiết 0,5, bụi tre rừng 5–6 thân (trước 9–10), lá tre 3 mặt. Cảnh kinh đô Điện 5 chừng 4 triệu tam giác (trước 10,7 triệu). Lũy tre giữ đủ thân.
- **Ruộng nhẹ máy**: mỗi ruộng lúa, ruộng nếp có cả trăm khóm lúa nên là công trình nặng nhất. Giữ nguyên số khóm, số lá, số hạt, chỉ bớt mặt: hạt thóc là chóp đôi năm cạnh nhọn hai đầu (10 mặt, trước là cầu 20 mặt; nới to hơn một chút cho bông vẫn mẩy), cuống bông ba cạnh, lá và cuống hở hai đầu, mô bùn dưới gốc chóp đôi. Hạt to nhất chừng 3 điểm ảnh khi phóng to hết cỡ nên nhìn gần như y cũ. Ruộng lúa từ cấp 3 chừng 126 → 71 nghìn tam giác (cả viền mực), ruộng nếp 101 → 60 nghìn; kinh đô Điện 8: 3,94 → 3,39 triệu tam giác.
- Bảng Điện ghi "Khoảnh đất đã mở n/100". Lên cấp Điện không tự mở đất, chỉ báo Điện lên cấp như thường.
- Rừng chưa phát giặc vẫn đi qua được; lũ không loang vào rừng chưa phát. Giặc trên bộ xuất phát ngoài mọi ô đã mở (dải giặc tính từ ô nhỏ nhất đã mở, `openStart`).
- Mẫu kinh đô: chỗ của mẫu nằm trong rừng chưa phát thì bỏ qua; bảng mẫu ghi mẫu còn mấy khoảnh chưa phát.
- Người chơi mô phỏng: hết chỗ thoáng để dựng thì phát khoảnh gần Điện nhất (bến thì khoảnh ven sông), miễn vẫn giữ được phần dành để nâng Điện.
- **Bản lưu phiên bản 11 → 12**: đất hình vuông theo cấp Điện (cạnh 20, 25, 25, 30, 35, 40, 40, 45) đổi thành đúng các khoảnh ấy, không công trình nào rơi ra ngoài. Phát tiếp thì giá tính theo số khoảnh đã có (Điện 6: 64 khoảnh, khoảnh sau 330 gạo, 245 vỏ ốc). Bỏ lượt không cần nâng bản lưu: danh sách khoảnh giữ nguyên.
- Code: `khoanh.ts` (`khoanhCost`, `khoanhCostAt`), bảng `src/ui/khoanh.ts`, test `khoanh.test.ts`.

## Kinh tế

- 5 tài nguyên: **gạo, vỏ ốc** (làm tiền, vì thời Văn Lang chưa có tiền xu), **đất đá, sắt**, và **gỗ** từ xưởng mộc (từ Điện 2, xem mục Kế hoạch: cổng thành, xưởng mộc, làng chài).
- **Dân làng** đến từ nhà sàn và được phân công vào ruộng, chợ, bãi đất đá, lò rèn, xưởng mộc, làng chài, bến thuyền khơi. Dân và lính ăn gạo theo thời gian; có làng chài (hay bến thuyền khơi) thì ăn cá trước, thiếu mới ăn gạo. Thiếu gạo thì mọi việc sản xuất chậm còn một nửa và không luyện thêm quân được. Không ai chết đói.
- **Chợ thuyền**: tự sinh vỏ ốc theo số dân làm ở chợ. Khoảng 5 phút có một thuyền buôn cập bến với 3 lời mời đổi hàng, thuyền rời bến thì lời mời hết hạn.
- Dựng mới, nâng cấp có **thời gian xây**: trả của lúc bắt đầu, giao cho một tốp thợ, cấp thấp vài giây tới vài phút, cấp 8–10 tới một, hai giờ. Trả lời đúng câu đố sử thì xong sớm (xem mục Thời gian xây, tốp thợ, đố sử).
- **Điện Vua Hùng** lên tối đa cấp 5 trong chương 1. Không công trình nào được vượt cấp Điện Vua Hùng.

### Dân làng (đã làm ở lát cắt 2a)

- Bắt đầu có 4 dân. Điện Vua Hùng cho 4–8 chỗ ở theo cấp, mỗi nhà sàn cho 4–12 chỗ.
- Còn chỗ ở và không thiếu gạo thì cứ **30 giây có thêm một người dân**.
- Mỗi người dân ăn **0,4 gạo/phút**.
- Ruộng, bến chợ thuyền, bãi đất đá, lò rèn, xưởng mộc, làng chài có **số chỗ làm theo cấp**, và chỉ làm ra đủ sản lượng khi đủ người.
- Xây hay nâng cấp xong, dân rảnh tự vào làm. Người chơi chỉnh bằng nút − / + trong bảng công trình, hoặc chạm vào ô dân 👥 để chia đều dân rảnh.
- **Thiếu gạo** (hết gạo mà gạo làm ra không đủ ăn) thì mọi sản lượng còn một nửa và dân không về thêm.
- **Kho thóc** cộng thêm sức chứa cho mọi tài nguyên. **Lò rèn** cần Điện cấp 2.
- **Thành đất**: là lũy tre nâng lên cấp 2, tốn đất đá, cần Điện cấp 3.
- **Thuyền buôn**:
  - Chỉ đến khi có bến, lần đầu sau khoảng 2 phút chơi, sau đó 5 phút một lần, mỗi lần đậu 90 giây.
  - Mỗi chuyến có 3 lời mời đổi hàng, trả hơn giá trị khoảng 15%. Chưa có Điện cấp 2 thì chưa buôn sắt. Có xưởng mộc thì thêm lời mời thứ tư về gỗ.
  - Thuyền buôn và giặc chỉ đến theo **đồng hồ chơi**, tức là thời gian đang mở game.
- Bản lưu lát cắt 1 được tự nâng lên: có đủ dân ở và chia vào làm ngay.
- Nhịp đo bằng test mô phỏng một người chơi biết dành dụm: không đố sử thì lên Điện cấp 2 khoảng 7 phút, cấp 3 khoảng 25 phút, cấp 5 khoảng 82 phút; đố đúng hết thì 5, 22, 67 phút. Phần thưởng phó bản rút ngắn thêm.

### Công trình

| Công trình | Móng | Công dụng |
|---|---|---|
| Điện Vua Hùng | 10×10 | Mở rộng đất, giới hạn cấp các công trình khác |
| Nhà sàn | 3×3 | Thêm dân |
| Ruộng lúa | 4×4 | Ra gạo |
| Bến chợ thuyền | 3×3 | Ra vỏ ốc, đón thuyền buôn. Phải sát bờ sông |
| Bãi đất đá | 3×3 | Ra đất đá |
| Lò rèn | 3×3 | Ra sắt, rèn đồ cho Gióng |
| Xưởng mộc | 3×3 | Ra gỗ, cần Điện cấp 2 |
| Làng chài | 3×3 | Ra cá cho dân và lính ăn thay gạo. Phải sát bờ sông, cần Điện cấp 3 |
| Bến thuyền khơi | 3×3 | Thuyền đánh cá lớn ra biển Đông: cá biển (ăn thay gạo) và vỏ ốc. Phải sát bờ sông, cần Điện cấp 8 (xem mục Kế hoạch: biển Đông, bến thuyền khơi) |
| Kho thóc | 3×3 | Tăng sức chứa tài nguyên, cũng là mục tiêu của giặc |
| Doanh trại | 8×8 | Đại doanh của cả kinh đô (chỉ một trại): các tướng ở, lính tập, quân và tướng giữ kinh đô ra từ cổng gần giặc. Mỗi tướng đã về một doanh, chỗ quân theo cấp trại nhân số doanh, tối đa 7 doanh, mỗi tướng truyện một doanh kể cả Hai Bà (`DOANH_MAX`; đợt 8 của bản rà soát, trước là 5; xem mục Kế hoạch: một doanh trại lớn). Cấp 1 cho dựng trại giáo, cấp 2 trại cung, cấp 3 chuồng voi |
| Trại giáo, trại cung, chuồng voi, trại nỏ | 4×4 | Nơi ở riêng của giáo binh, cung thủ, voi chiến, lính nỏ (trại nỏ từ chương 4). Có nơi ở mới luyện được binh chủng ấy; bấm Luyện ở nơi ở hay ngay trong doanh trại (xem mục Doanh trại và nơi ở riêng) |
| Lũy tre → Thành đất | 1×1 | Tường. Lũy tre rẻ, có từ đầu. Thành đất chắc hơn, tốn đất đá, mở khóa khi Điện lên cấp |
| Chòi canh | 1×1 | Cung thủ tự bắn giặc |
| Bẫy chông tre | 1×1 | Gây sát thương cho giặc giẫm vào |
| Đền Phù Đổng | 4×4 | Có sau khi kết chương. Thêm 10% sản lượng mọi tài nguyên, thêm 10% máu và sức đánh cho quân ta |
| Đê đất → Kè đá | 1×1 | Có từ chương 2. Chặn nước lũ tràn từ sông vào |
| Cống đê | 1×1 | Có từ chương 2. Đóng thì chặn lũ như kè đá; mở thì nước lũ vào sau đê, ruộng chỉ dính nước qua cống được bồi phù sa (xem mục Phù sa: cống đê) |
| Đền Tản Viên | 4×4 | Có sau khi kết chương 2. Lũ dâng thấp đi một bậc |
| Thành Cổ Loa | 1×1 | Có từ chương 3. Đoạn thành đất nện cao, chắc; đắp nhiều vòng quanh Điện |
| Cổng thành | 1×1 | Có từ chương 3, Điện 5. Cửa trong vòng tường: giặc dồn về cổng, lính trên lầu cổng bắn (xem mục Kế hoạch: cổng thành, xưởng mộc, làng chài) |
| Bậc lên thành | 1×1 | Có từ Điện 3. Dựng sát mặt trong một đoạn thành đất hay thành Cổ Loa: khi giữ kinh đô cung thủ, lính nỏ theo bậc lên nóc thành bắn xuống (xem mục Bậc lên thành, lối đi trên nóc thành) |
| Nhà thợ hồ | 3×3 | Thêm một tốp thợ xây; nhà lên cấp thì tốp ấy làm nhanh hơn (xem mục Thời gian xây, tốp thợ, đố sử) |
| Nhà thuốc nam | 4×4 | Có từ Điện 4, một nhà. Sau mỗi trận (trừ trận đảo) cứu 30% → 55% số lính ngã, thương binh nằm chữa dần rồi về doanh trại (xem mục Kế hoạch: Nhà thuốc nam) |
| Hồ Kim Quy | 8×8 | Có khi Rùa Vàng hiện lên (thắng màn 19). Lũy, thành đất, thành Cổ Loa, cổng thành thêm 30% máu (xem mục Hồ Kim Quy) |
| Đền Cổ Loa | 4×4 | Có sau khi kết chương 3. Chòi canh bắn mạnh gấp rưỡi, xa thêm 1 ô |
| Đền Rồng Tiên | 8×8 | Thờ Lạc Long Quân và Âu Cơ. Có ở chương 5, Điện cấp 10. Vỏ ốc, cá, đất đá, sắt, gỗ làm ra thêm 20% (xem mục Đền Rồng Tiên) |
| Đường đi, đồ trang trí | 1×1 tới 3×3 | Để nhìn; đường đi còn cho dân gánh hàng đi nhanh gấp đôi (xem mục Đường đi và đồ trang trí, mục Dân gánh hàng về kho) |

Giá đắp nền tính theo lõi móng (bỏ viền cỏ một ô), nên giữ như trước khi móng to ra.

## Quân đội và trận đánh

- 3 binh chủng khắc chế vòng tròn, mỗi binh chủng ta khắc một loại giặc tương ứng:
  - **giáo binh** thắng quân nặng (chiến xa);
  - **voi chiến** thắng cung thủ Ân;
  - **cung thủ** thắng lính giáo Ân.
- Luyện quân tốn tiền tuyển và gạo ăn hằng phút. Lính tách riêng khỏi dân làng (xem mục Giữ kinh đô). Mỗi binh chủng cần nơi ở riêng mới luyện được; nút Luyện có ở cả nơi ở lẫn thẻ Luyện quân của doanh trại. Doanh trại càng cao càng điều được nhiều quân. Luyện xong ngay.
- **Giặc Ân**: lính giáo (cung thủ ta khắc chế), cung thủ (voi chiến ta khắc chế), **chiến xa** (giáo binh ta khắc chế). Cuối mỗi phần có tướng giặc làm trùm.
- Trận đánh **tự động** trong 20–40 giây trên bãi chiến 3D, lính chibi có động tác đơn giản. Người chơi chỉ bấm kỹ năng của tướng.
- Trước trận phó bản: xem trước quân giặc, chọn số lính mỗi loại trong giới hạn chỗ mang ra phó bản (38 từ Điện 5), xếp vào 3 hàng (tiền quân, trung quân, hậu quân).
- **Phó bản**: bản đồ chương 1 có khoảng 8 màn và trùm cuối. Màn đã qua đánh lại được để kiếm tài nguyên. Lính chết trong trận thì mất, dù thắng hay thua. Thua thì không có thưởng, ngoài ra không mất gì.
- **Lạc tướng** cầm quân trong mọi trận, có kỹ năng **Trống trận**:
  - bấm thì quân ta đánh mạnh thêm 50% và chạy nhanh thêm 30% trong 6 giây;
  - hồi lại sau 20 giây;
  - dùng được cả ở phó bản lẫn khi giữ kinh đô;
  - hình và tiếng, đều theo nhịp trống nửa giây một tiếng, suốt 6 giây:
    - ngoài bãi, Lạc tướng đứng nghiêng sau hàng quân ta, hai tay cầm dùi thay nhau nện xuống trống đồng có bốn tượng cóc trên mặt; mặt trống rung lên mỗi lần dùi chạm (`makeDrummer` trong `src/render/models.ts`);
    - mỗi nhịp, một sóng hoa văn mặt trống đồng (ngôi sao giữa, vòng tròn tiếp tuyến, chim bay) màu đồng loang ra trên mặt đất, từ mặt trống ngoài bãi, hay từ giữa quân ta khi giữ kinh đô;
    - dưới chân mỗi lính ta có vòng sáng đồng bừng lên đúng nhịp rồi dịu dần; lính nhún nhảy hăng hơn;
    - tiếng trống "tùng" trầm và "tung" nảy xen nhau, tắt ngay khi trận kết thúc, rút quân hay tắt tiếng.
- **Giữ kinh đô**: khoảng 15 phút chơi có một đợt giặc Ân. Trinh sát báo trước 60 giây, kèm hướng giặc tới (một trong hai cạnh rừng). Giặc tìm đường tới kho và Điện, gặp lũy thì phải phá. Phòng thủ bằng chòi canh, bẫy chông và quân nhà. Thua thì chỉ mất một phần kho và vài công trình hư hỏng, sửa lại được. Sang chương 2, mùa lũ của Thủy Tinh thay cho giặc Ân (xem mục Mùa lũ).

### Giữ kinh đô (đã làm ở lát cắt 2b)

- **Doanh trại** cần Điện cấp 2. Sức chứa quân theo cấp: 8, 14, 20, 28, 38 chỗ. Có thêm tướng thì dựng thêm doanh trại, chỗ quân cộng dồn; mỗi trận giữ kinh đô chỉ ra số lính đã bố trí (xem mục Nhiều doanh trại).
- **Các binh chủng ta:**

  | Binh chủng | Luyện ở | Giá | Máu | Sát thương | Ghi chú |
  |---|---|---|---|---|---|
  | Giáo binh | trại giáo (cần doanh trại cấp 1) | 20 gạo, 8 vỏ ốc | 60 | 8 | không cần sắt |
  | Cung thủ | trại cung (cần doanh trại cấp 2) | 25 gạo, 8 vỏ ốc, 4 sắt | 40 | 7 | tầm bắn 3,8 ô |
  | Voi chiến | chuồng voi (cần doanh trại cấp 3) | 60 gạo, 20 vỏ ốc, 12 sắt | 200 | 15 | chiếm 3 chỗ |

  **Lính tách riêng khỏi dân làng**: tuyển thẳng ở nơi ở riêng của binh chủng, không lấy bớt người làm. Đổi lại phải trả tiền tuyển và gạo ăn: lính ăn 0,6 gạo/phút, riêng voi ăn 1,5. Chủ dự án chọn cách này sau khi chơi thử thấy không tuyển được lính vì dân đều đã vào làm. Đánh đúng thế khắc chế thì sát thương gấp đôi.
- **Giặc Ân:**

  | Loại | Máu | Sát thương | Ghi chú |
  |---|---|---|---|
  | Lính giáo | 75 | 9 | |
  | Cung thủ | 45 | 8 | tầm 3,5 ô |
  | Chiến xa | 230 | 20 | nhanh, gấp đôi sát thương lên cung thủ ta |

  - Đợt thứ n có `3 + n` lính giáo. Từ đợt 2 có `n` cung thủ, từ đợt 3 có `n − 2` chiến xa.
  - Máu giặc tăng 12% mỗi đợt.
- **Chòi canh**: tự bắn trong tầm 4,5 ô, sát thương 7–19 theo cấp.
- **Kinh đô lớn** (từ bản lưu phiên bản 11): công trình to hơn một ô mỗi chiều nên kinh đô giãn chừng 1,4 lần. Trong trận giữ kinh đô (giặc Ân, mùa lũ, đêm yêu tinh, quân Triệu), mọi tầm bắn, tốc độ, bán kính kỹ năng tính bằng ô ghi trong tài liệu này đều nhân 1,4 (`RAID_SCALE`); trận ngoài bãi giữ nguyên. Giặc trên bộ xuất phát ở chỗ cách sông xa như trước nhân 1,4, nhưng luôn ở ngoài vùng đã khai phá; bỏ chạy qua lại vạch ấy là thoát.
- **Bẫy chông**: gây 45 sát thương cho giặc giẫm vào, mỗi đợt dùng một lần.
- **Lịch giặc** (theo đồng hồ chơi):
  - Đợt đầu đến 4 phút sau khi có doanh trại, sau đó 15 phút một đợt.
  - Trinh sát báo trước 60 giây, kèm hướng tới (cạnh rừng phía Bắc hoặc phía Tây), có dải đỏ nhấp nháy ở bìa rừng.
  - Nút "Nghênh chiến ngay" trong doanh trại gọi giặc tới sớm.
- **Trận đánh**:
  - Giặc tìm đường (A* 8 hướng) tới kho trước, rồi tới Điện. Lũy và công trình chắn đường thì giặc phá. Lũy có chỗ hở thì giặc đi vòng.
  - Quân ta và tướng ra từ doanh trại, đánh giặc gần nhất. Chòi canh bắn, bẫy chông đâm.
  - Quá 3 phút thì giặc rút.
- **Hậu quả**:
  - Giặc phá được kho thì cướp 15% mỗi loại tài nguyên, phá được Điện thì cướp 8%, rồi bỏ chạy.
  - Công trình bị phá thì hư hỏng: không làm ra gì, không chắn đường. Sửa tốn 30% giá.
  - Lính tử trận mất hẳn.
  - Thắng (diệt hết, không mất của) mới tính là giữ được kinh đô.
- Độ khó đo bằng test: đợt 1 cần khoảng 6 giáo binh và 1 chòi canh để thắng. Đợt 4 trở đi cần cung thủ, voi, lũy và nhiều chòi hơn.

### Doanh trại và nơi ở riêng của binh chủng (chủ dự án yêu cầu, đã làm)

Từ bản lưu 26 chỉ còn một doanh trại 8×8, nơi ở móng 4×4; tướng ở chung một trại, quân ra từ cổng gần giặc (xem mục Kế hoạch: một doanh trại lớn). Mục này giữ phần còn đúng: nơi ở riêng, luyện ở nơi ở, giá, bảng nơi ở.

Chủ dự án đổi: doanh trại là nơi các tướng ở; mỗi binh chủng có nơi ở riêng và luyện ở đó; điều binh vẫn phải qua doanh trại. Chủ dự án chọn hai phương án khuyên dùng: doanh trại giữ tổng chỗ quân như cũ, và tướng về đứng ở doanh trại.

- **Doanh trại** giữ nguyên giá, cấp và sức chứa (8, 14, 20, 28, 38 chỗ, tính chung mọi binh chủng). Không có doanh trại thì không luyện được, không đánh phó bản được. Nút "Nghênh chiến ngay" vẫn ở doanh trại. Về sau có nhiều doanh trại, mỗi trại một tướng chỉ huy (xem mục Nhiều doanh trại).
- **Nơi ở riêng**: móng 3×3 (từ bản lưu 26: 4×4), dựng một lần, không lên cấp (mái tranh), không dỡ được, dời được như công trình khác. Còn nguyên mới luyện được; hư thì phải sửa trước. Lính đã luyện vẫn ra trận dù nơi ở hư.

  | Nơi ở | Binh chủng | Cần | Giá dựng | Máu |
  |---|---|---|---|---|
  | Trại giáo | giáo binh | Điện cấp 2, doanh trại cấp 1 | 40 gạo, 30 vỏ ốc, 30 đất đá | 300 |
  | Trại cung | cung thủ | Điện cấp 2, doanh trại cấp 2 | 60 gạo, 50 vỏ ốc, 50 đất đá, 10 sắt | 300 |
  | Chuồng voi | voi chiến | Điện cấp 3, doanh trại cấp 3 | 120 gạo, 80 vỏ ốc, 100 đất đá, 20 sắt | 400 |

  Giá nhỏ hơn doanh trại để không làm chậm nhịp chương 1; người chơi mô phỏng ở `balance.test.ts` không luyện quân nên nhịp lên Điện không đổi.
- **Tướng ở doanh trại**:
  - Gióng đã thành tráng sĩ, Sơn Tinh đã rước Mị Nương thì đứng giữa sân doanh trại. Gióng lúc nhỏ vẫn ở sân chầu Điện cho dân nuôi; Sơn Tinh lúc cầu hôn vẫn đứng trên mỏm đá trong sân chầu. An Dương Vương đứng chầu trong sân Điện cạnh cột đá thề (chương 3–4 lúc chưa xuống biển thì ngồi ngai vàng, cột đá thề vẫn ở chỗ ấy: mục Kinh đô theo đời). Chưa có doanh trại thì tướng đứng chầu trong sân Điện, không cưỡi thú (xem mục Điện Vua Hùng 10×10);
  - khi giữ kinh đô, tướng ra trận cùng quân từ sân trước doanh trại (chưa có doanh trại thì từ trước Điện). Có nhiều doanh trại thì tướng ở và ra trận từ trại mình chỉ huy. Vì thế nên đặt doanh trại gần chỗ giặc hay lũ tới: test mùa lũ bậc 3 đặt doanh trại trong đê, gần phía sông như mẫu Đê bao; doanh trại ở góc rừng xa sông thì thủy quái kịp phá đê.
- **Bảng doanh trại**: ba thẻ (chủ dự án yêu cầu chia thẻ cho khỏi cuộn xuống mới bố trí được; bảng nhớ thẻ đang xem) xếp cột dọc bên trái như bảng Xây dựng; bên phải là nội dung thẻ, cuộn riêng. Số chỗ quân nằm trên đầu bảng cạnh tên doanh trại. Nơi ở hư thì lối tới nơi ở báo hư (đỏ), chưa có nơi ở thì nút Dựng kèm giá một hàng. Dòng binh chủng xếp lưới hai cột ở màn thấp (tối đa ba cột ở màn rộng). Màn thấp (điện thoại) thì bảng cao như bảng Xây dựng, đầu bảng và dòng gọn lại, để thẻ Luyện quân thấy đủ các binh chủng không phải cuộn (chủ dự án yêu cầu sau khi thấy màn ngoài Fold5 chỉ hiện một dòng):
  - **Luyện quân** (trước gọi là Quân): mỗi binh chủng số lính, binh khí đã rèn và nút Luyện kèm giá, luyện ngay tại đây khỏi phải đi tới nơi ở (chủ dự án yêu cầu; vẫn cần nơi ở còn nguyên như cũ), dưới tên có lối nhỏ tới nơi ở (để sửa khi hư); chưa có nơi ở thì nút dựng nơi ở kèm giá (nút xuống hàng dưới tên binh chủng); lịch đợt giặc và nút Nghênh chiến ngay;
  - **Giữ kinh đô**: bố trí giữ kinh đô (xem mục Nhiều doanh trại);
  - (Thẻ **Tướng** đã bỏ: chủ dự án yêu cầu vì các tướng đã có ở thẻ Tướng trên Dock. Số doanh ghi trên đầu bảng cạnh số chỗ quân; nữ tướng cộng cho binh chủng nào thì ghi ngắn ở dòng binh chủng ấy trong thẻ Giữ kinh đô, ví dụ "Có 11 · Bát Nàn +12%". Thẻ Giữ kinh đô: quân dự trữ chung hàng với số chỗ giữ kinh đô, nút Bố trí tự động chung hàng với lời giải thích; màn thấp bỏ câu "giặc tới thì lính ra cổng nào".)
  - **Trại**: lời tả, cấp, số chỗ trại này giữ, nút Dời, Xoay, Nâng cấp, Đắp nền; thẻ có dấu ⬆ khi nâng cấp được.
  Doanh trại hư thì báo và nút Sửa nằm trên các thẻ, thẻ nào cũng thấy.
- **Bảng nơi ở**: số chỗ quân trong doanh trại, dòng binh chủng ấy với số lính, binh khí đã rèn và nút Luyện kèm giá.
- **Dáng**: trại giáo có lều lính mái chữ A, giá giáo đồng, hai cọc rơm tập đâm và một giáo binh đâm thử; trại cung có lán một mái tựa vách phên, giá cung, bao tên, bia rơm tròn vòng đỏ trắng có tên găm và một cung thủ nhắm bia; chuồng voi có bốn cột lớn đỡ mái chóp bốn mặt, rào gỗ, máng nước, đống cỏ, cọc buộc voi và một voi chiến đang ăn cỏ. Doanh trại bỏ cọc rơm tập đâm ở cấp 2 (đã sang trại giáo), thay bằng đài tướng có chiếu và lọng đỏ; giữa sân để trống cho tướng đứng.
- **Mẫu kinh đô**: cả ba mẫu có chỗ cho ba nơi ở, sát doanh trại. Áp mẫu chỉ dựng nơi ở khi doanh trại đủ cấp; doanh trại dựng theo mẫu tính là cấp 1, nên trại giáo dựng được cùng lúc.
- **Nhiệm vụ** giữ nguyên thứ tự. Lời Lạc hầu ở nhiệm vụ doanh trại nói dựng cho Lạc tướng ở và điều binh; nhiệm vụ luyện 5 lính nhắc dựng trại giáo trước.
- **Bản lưu** không đổi phiên bản. Bản lưu cũ giữ nguyên lính đã luyện; muốn luyện thêm thì dựng nơi ở (bảng doanh trại có nút dựng).
- Lính nỏ ở chương 4 cũng sẽ có nơi ở riêng (xem PR 2 chương 4).

### Nhiều doanh trại, tướng chỉ huy, bố trí giữ kinh đô (chủ dự án yêu cầu, đã làm; bỏ ở bản lưu 26)

Bản lưu 26 thay mục này bằng một doanh trại lớn (xem mục Kế hoạch: một doanh trại lớn): không còn nhiều trại, tướng chỉ huy, nút Giao trại này, nữ tướng theo trại; bố trí giữ kinh đô còn một danh sách. Còn đúng: số chỗ mang ra phó bản (`FIELD_CAP`), số chỗ giữ kinh đô (`GUARD_CAP`), quân dự trữ, bố trí tự động hay tự bố trí.

Chủ dự án muốn có nhiều quân dự trữ: dựng thêm doanh trại, mỗi doanh trại một tướng chỉ huy; phó bản vẫn chỉ mang tối đa 38 chỗ để không phá độ khó; giữ kinh đô thì người chơi tự bố trí lính, số lính bố trí được giới hạn theo cấp. Chủ dự án chọn "mỗi tướng một trại" (khuyên dùng) thay vì mở trại theo cấp Điện. Luật ở `src/game/doanhTrai.ts`, test ở `doanhTrai.test.ts`.

- **Tướng chỉ huy**: mỗi doanh trại một tướng; doanh trại có tướng chỉ huy mới giữ chỗ quân (8–38 theo cấp). Bốn tướng:

  | Tướng | Có khi |
  |---|---|
  | Lạc tướng | từ đầu |
  | Thánh Gióng | thành tráng sĩ (đủ 5 mốc gạo, 3 món đồ sắt); về trời rồi vẫn chỉ huy, hiển linh |
  | Sơn Tinh | rước Mị Nương (đủ 5 lễ vật); về núi rồi vẫn chỉ huy |
  | An Dương Vương | có nỏ thần; xuống biển rồi vẫn chỉ huy, hiển linh |
  | Cao Lỗ | thắng màn 25 (chương 4) |

  - Có bao nhiêu tướng thì dựng được bấy nhiêu doanh trại, tối đa 5 (cần Điện cấp 2 như trước). Cao Lỗ là tướng thứ năm, chỉ huy được doanh trại thứ năm theo đúng quy tắc mỗi tướng một trại (tự chọn khi làm chương 4 phần 3, chủ dự án đã duyệt). Hết tướng rảnh thì bảng Xây dựng báo "Mỗi doanh trại cần một tướng chỉ huy".
  - Doanh trại mới tự nhận tướng rảnh theo thứ tự trên. Trong bảng doanh trại, nút **Giao trại này** đổi tướng chỉ huy; tướng ấy đang chỉ huy trại khác thì hai tướng đổi chỗ cho nhau, nên không trại nào mất tướng. Đang có giặc thì không đổi được.
  - Tổng chỗ quân là chỗ của mọi doanh trại có tướng: bốn trại cấp 5 là 152 chỗ, năm trại là 190 chỗ. Luyện quân như cũ, ở nơi ở riêng của binh chủng; chỉ cần một trại giáo, một trại cung, một chuồng voi cho cả kinh đô.
  - Tướng đứng ở sân doanh trại mình chỉ huy (Gióng tráng sĩ, Sơn Tinh đã rước dâu). An Dương Vương vẫn đứng chầu trong sân Điện, dù chỉ huy trại nào.
  - Khi giữ kinh đô, tướng của trận (như cũ: An Dương Vương, Sơn Tinh hay Gióng) ra từ trại mình chỉ huy; không chỉ huy trại nào thì ra từ trại của Lạc tướng. Mỗi trận vẫn một tướng.
- **Phó bản**: mỗi trận mang tối đa số chỗ theo cấp Điện, bằng sức chứa doanh trại cao nhất dựng được ở cấp ấy, không quá 38:

  | Điện | 2 | 3 | 4 | 5–8 |
  |---|---|---|---|---|
  | Chỗ mang ra phó bản | 14 | 20 | 28 | 38 |

  Nhờ vậy hai doanh trại cấp 3 (40 chỗ) ở chương 1 vẫn chỉ mang 20 chỗ như trước, quân mẫu các màn không đổi. Bảng xếp quân ghi "Mang theo: x/38 chỗ", nút + tắt khi đủ chỗ; mặc định mang hết, nhiều quá thì chọn bớt giữ tỉ lệ binh chủng. Xuất quân quá chỗ thì bị từ chối.
- **Bố trí giữ kinh đô** (mục **Bố trí giữ kinh đô** trong bảng mỗi doanh trại):
  - mỗi doanh trại có số lính mỗi binh chủng ra giữ kinh đô từ trại ấy; lính chưa bố trí là **quân dự trữ**, ở lại khi giặc, lũ, yêu tinh, quân Triệu tới. Bảng ghi số quân dự trữ mỗi binh chủng;
  - số chỗ bố trí được, cả kinh đô, theo cấp Điện (tới Điện 5 bằng số trước đây một doanh trại giữ được, nên độ khó chương 1 không đổi; từ chương 2 thêm 6 chỗ mỗi cấp, giữ trận kinh đô không quá nặng máy):

    | Điện | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|
    | Chỗ giữ kinh đô | 14 | 20 | 28 | 38 | 44 | 50 | 56 |

  - mỗi trại bố trí không quá sức chứa của trại ấy;
  - **tự động** (mặc định, bản lưu cũ): mọi lính giữ kinh đô cho tới đủ chỗ, giữ tỉ lệ binh chủng, chia ra các doanh trại theo sức chứa. Một doanh trại và ít lính thì y như trước;
  - bấm − + ở một trại là **tự bố trí**: bố trí tự động lúc ấy được giữ nguyên làm gốc rồi đổi. Nút **Bố trí tự động** quay về tự động;
  - lính bố trí chết thì quân dự trữ bù vào ngay; hết dự trữ thì trại dựng trước được lính trước, dòng binh chủng ghi "thiếu n";
  - lính bố trí ở trại nào thì ra trận từ trại ấy, nên đặt doanh trại gần chỗ giặc hay lũ tới và dồn lính về đó.
- **Mẫu kinh đô**: mẫu nào cũng chừa mỗi tướng thường có ở cấp Điện ấy một doanh trại: 1 ở Điện 2, 2 ở Điện 3–5, 3 ở Điện 6, 4 ở Điện 7, 5 ở Điện 8 (mẫu giãn theo đất tự xếp các trại thêm như doanh trại đầu). Áp mẫu chỉ dựng thêm doanh trại khi có tướng rảnh; doanh trại giữ tướng và bố trí khi dời.
- **Bản lưu** không đổi phiên bản: doanh trại có thêm hai trường tùy chọn (tướng chỉ huy, bố trí). Bản lưu cũ chưa có thì tướng tự nhận, bố trí tự động.

### Phó bản (đã làm ở lát cắt 3a)

- Nút **Phó bản** ở cột nút bên phải bấm được khi đã có doanh trại (trước đó mờ; trước đợt 6 của bản rà soát là thẻ trên dock).
- **Bản đồ "Đường tới núi Trâu"**: 8 màn nối nhau từ Phong Châu tới chân núi Trâu. Thắng màn trước mới mở màn sau.

  | Màn | Tên | Cần Điện | Quân giặc | Thưởng lần đầu |
  |---|---|---|---|---|
  | 1 | Bìa rừng Phong Châu | 2 | 4 lính giáo | 150 gạo, 100 vỏ ốc |
  | 2 | Bến đò Bạch Hạc | 2 | 5 lính giáo, 2 cung | 200 gạo, 150 vỏ ốc, 80 đất đá |
  | 3 | Làng ven sông | 3 | 5 lính giáo, 3 cung, 1 chiến xa (máu ×1,1) | 300 gạo, 200 vỏ ốc, 150 đất đá, 40 sắt |
  | 4 | Đồn giặc, trùm **phó tướng Ân** | 3 | 5 lính giáo, 3 cung, 1 chiến xa, phó tướng (máu ×1,1) | 500 gạo, 300 vỏ ốc, 250 đất đá, 80 sắt |
  | 5 | Rừng sâu | 3 | 9 lính giáo, 5 cung, 3 chiến xa (máu ×1,35) | 600 gạo, 400 vỏ ốc, 300 đất đá, 100 sắt |
  | 6 | Bến sông Cầu | 4 | 12 lính giáo, 7 cung, 3 chiến xa (máu ×1,45) | 800 gạo, 500 vỏ ốc, 400 đất đá, 120 sắt |
  | 7 | Cánh đồng cháy | 4 | 10 lính giáo, 6 cung, 4 chiến xa (máu ×1,5) | 1000 gạo, 600 vỏ ốc, 500 đất đá, 150 sắt |
  | 8 | Chân núi Trâu, trùm **đại tướng Ân** | 5 | 12 lính giáo, 7 cung, 4 chiến xa, đại tướng (máu ×1,6) | 1500 gạo, 1000 vỏ ốc, 800 đất đá, 250 sắt |

  - Màn 5–8 cần Thánh Gióng đã thành tráng sĩ và không đang kiệt sức (xem mục Thánh Gióng).
  - Phó tướng Ân: 600 máu, 24 sát thương. Đại tướng Ân đứng trên chiến xa: 1100 máu, 30 sát thương.
  - Đánh lại màn đã qua được 30% thưởng lần đầu.
- **Trước trận**:
  - xem quân giặc và phần thưởng;
  - chọn số lính mỗi loại mang theo (mặc định mang hết, tối đa số chỗ mang ra phó bản theo cấp Điện, 38 từ Điện 5; xem mục Nhiều doanh trại);
  - **mỗi binh chủng đứng một hàng**, chạm để đổi hàng. Mặc định giáo binh ở tiền quân, voi ở trung quân, cung thủ ở hậu quân. Lần sau nhớ hàng đã chọn.
- **Bãi chiến**:
  - cảnh 3D riêng, rộng 9 ô, dài 22 ô; nền theo màn: rừng tre, bến sông, làng, đồn giặc, chân núi;
  - mặt bãi phẳng một màu cho dễ nhìn lính, mép lượn có viền đậm như nét vẽ tay;
  - đất quanh bãi nhấp nhô thành gò rồi thành đồi, có mảng cỏ khác màu, dựng bằng noise có hạt giống (thư viện `simplex-noise`) nên mỗi màn luôn ra đúng một dáng đất. Bến sông có bãi cát dọc bờ, chân núi có sườn đá dâng lên sau lưng giặc;
  - rừng mọc thành cụm có trảng trống, tre thành khóm riêng, thưa dần ra mép;
  - hai bên dàn ba hàng cách nhau 10 ô rồi xông vào đánh kẻ gần nhất;
  - lính đẩy nhau ra, không đứng chồng lên nhau;
  - dải giữa bãi có vật cản theo nền, lính đi vòng (xem mục **Bãi chiến có vật cản**; mọi màn và đồn bên kia sông đã có bố cục);
  - ngoài bãi mọi người bền gấp 1,6 lần, để trận kéo dài chừng 10–35 giây và kịp bấm Trống trận.
- **Kết thúc trận**:
  - thắng khi diệt hết giặc;
  - thua khi quân ta chết hết, hoặc quá 90 giây mà chưa phá được giặc;
  - nút **Rút quân** kết thúc ngay: lính còn sống trở về, không có thưởng.
- **Đang đánh phó bản** thì:
  - đồng hồ giặc đứng lại;
  - không luyện quân và không gọi giặc được;
  - đang có giặc báo hay đang giữ kinh đô thì chưa xuất quân được.
- **Cân bằng** đo bằng test. Mỗi màn có một đạo quân mẫu vừa đủ chỗ trong doanh trại ở cấp Điện mà màn yêu cầu:
  - màn 1: 6 giáo binh;
  - màn 2: 8 giáo, 3 cung;
  - màn 3: 8 giáo, 5 cung, 1 voi;
  - màn 4: 8 giáo, 6 cung, 2 voi.

  Quân mẫu thắng, nửa quân mẫu thua. Ở màn 4, quân mẫu thắng nhưng mất nhiều giáo binh; bấm Trống trận thì đỡ thiệt hơn.
- Màn 5–8 có quân mẫu riêng, luôn tính có Gióng ra trận:
  - màn 5: 8 giáo, 6 cung, 2 voi;
  - màn 6 và 7: 10 giáo, 9 cung, 3 voi;
  - màn 8: 14 giáo, 12 cung, 4 voi.

  Có Gióng và bấm kỹ năng thì thắng. Không có Gióng, hoặc chỉ mang nửa quân, thì thua. Trùm cuối không bấm kỹ năng thì thua.
- Bản lưu lên phiên bản 4. Bản lưu cũ có thêm phần phó bản, và chỉ số nhiệm vụ được dời cho khớp với nhiệm vụ mới chèn vào.

## Thánh Gióng và cốt truyện chương 1

1. **Giặc Ân xâm lược.** Lạc hầu hướng dẫn xây lũy tre, ruộng, chợ thuyền. Các trận đầu do Lạc tướng cầm quân thường.
2. **Sứ giả tìm người tài.** Khi Điện Vua Hùng lên cấp 2, cậu bé làng Phù Đổng lên tiếng xin ngựa sắt, roi sắt, giáp sắt. Gióng xuất hiện, lúc đầu còn nhỏ.
3. **Cả nước góp gạo nuôi Gióng, nhà vua sai thợ rèn đồ sắt.** Gióng lớn nhờ gạo. Lò rèn dùng sắt để rèn ngựa sắt, roi sắt, giáp sắt.
4. **Đánh giặc trên đường tới núi Trâu.** Giữa chương roi sắt gãy, mở khóa kỹ năng Nhổ tre. Trùm cuối là tướng giặc dưới chân núi Trâu.
5. **Kết chương.** Gióng cưỡi ngựa lên núi Sóc, cởi giáp, bay về trời. Vua phong Phù Đổng Thiên Vương, lập Đền Phù Đổng (thưởng vĩnh viễn). Sau đó Gióng **hiển linh**, vẫn ra trận khi đánh lại phó bản.

- Kỹ năng của Gióng (bấm tay trong trận): **Ngựa sắt phun lửa** (xung phong đốt một hàng giặc), **Nhổ tre quật giặc** (đòn diện rộng).
- Chủ dự án đã chốt cho lát cắt 3b:
  - **Gióng ra trận cả ở phó bản lẫn khi giặc vào kinh đô**;
  - nuôi Gióng bằng cách **bấm góp gạo theo 5 mốc**;
  - đủ 5 mốc và rèn xong ngựa sắt, roi sắt, giáp sắt ở lò rèn thì Gióng vươn vai thành tráng sĩ.
- Gióng không bao giờ chết, chỉ kiệt sức khoảng 2 phút.

### Thánh Gióng (đã làm ở lát cắt 3b)

- **Truyện**: mỗi đoạn là một chuỗi thẻ hội thoại, có người nói (Lời kể, Lạc hầu, Vua Hùng, Gióng), bấm "Tiếp" để sang thẻ sau. Mỗi đoạn kể đúng một lần, khi không đang đánh và không có hộp thoại nào khác:
  - "Con Rồng cháu Tiên" (lời mở đầu, đợt 3 của bản rà soát, chủ dự án chọn): vào game mới, kể trước "Giặc Ân xâm lược". Lạc Long Quân và Âu Cơ, bọc trăm trứng, chia con lên núi xuống biển, con trưởng làm Hùng Vương đóng đô ở Phong Châu, đặt tên nước Văn Lang. Chỉ kể cho game mới (chưa xem đoạn nào, chưa nhận nhiệm vụ nào: `rongTien` ở `story.ts`); bản lưu cũ không kể lại;
  - "Giặc Ân xâm lược": vào game mới;
  - "Sứ giả tìm người tài": Điện lên cấp 2;
  - "Vươn vai thành tráng sĩ": Gióng thành tráng sĩ;
  - "Roi sắt gãy": thắng màn 6 lần đầu;
  - "Phù Đổng Thiên Vương": thắng màn 8 lần đầu.
- **Gióng ở kinh đô**: đứng chầu trong sân Điện, đổi dáng theo mốc gạo: cậu bé lên ba ngồi bệt trên chiếu, thiếu niên đứng ôm bát cơm đầy cạnh chồng bát đã ăn (từ mốc 2), tráng sĩ cưỡi ngựa sắt. Thành tráng sĩ thì về ở doanh trại (xem mục Doanh trại và nơi ở riêng); chưa có doanh trại thì xuống ngựa đứng chầu trong sân Điện; bay về trời rồi thì hiển linh đứng chầu trong sân, cầm tre, có hào quang. Chạm vào Gióng, chip Gióng ở thẻ Truyện của bảng Tướng (mở từ thẻ Tướng ở dock, nút Tướng ở bảng Điện), nút Rèn đồ cho Gióng ở bảng lò rèn hay nút Gióng quanh lò rèn, để mở bảng Gióng.
- **Dáng Gióng** (`makeGiong` trong `src/render/models.ts`): to hơn hẳn lính thường để nhận ra ngay.
  - Tráng sĩ (thiết kế lại, bỏ nét lính La Mã của bản cũ: mũ vòm, áo choàng đỏ, gai vai): trai làng tay trần, chân trần, mặt trẻ có má hồng; giáp sắt lá vảy viền vàng, hộ tâm mặt trống đồng; khố đỏ hoa văn, đai lưng đỏ buông hai dải sau lưng; mũ sắt vành đồng hoa văn có che gáy, trên vành dựng miện lá sắt khảm đỏ son, nan vàng (xem Miện lá ở mục Phong cách); giơ cao roi sắt bảy đốt (hay cây tre khi roi đã gãy). Người cỡ 1,5 (bản cũ 1,3).
  - Ngựa sắt to hơn ngựa thường (cỡ 1,22, ngực nở, chân to): thân sắt nung sẫm, khe lò lửa hai bên sườn; giáp sắt sáng viền vàng che vai và mông, ống chân bọc sắt, móng đồng; ngực đeo mặt trống đồng; mặt nạ đồng vàng có mặt trời trống đồng trên trán; tấm phủ yên đỏ hoa văn. Bờm, đuôi, lửa sau cổ chân là lưỡi lửa hình giọt; mắt, bờm, đuôi và lửa phun từ mõm tự sáng, không bị bóng đổ làm tối. Tượng ngựa sắt ở Đền Phù Đổng cùng dáng, giữ cỡ 1.
- **Góp gạo theo 5 mốc**: 80, 150, 250, 400, 600 gạo.
- **Rèn đồ sắt ở lò rèn**:

  | Món | Giá | Cần lò rèn |
  |---|---|---|
  | Ngựa sắt | 40 sắt | cấp 1 |
  | Roi sắt | 60 sắt | cấp 2 |
  | Giáp sắt | 90 sắt, 100 đất đá | cấp 3 |

  Lò rèn đang hư thì không rèn được.
- **Tráng sĩ**: đủ 5 mốc gạo và 3 món đồ thì Gióng vươn vai thành tráng sĩ, từ đó cùng ra trận:
  - ở phó bản, Gióng đứng giữa, trước tiền quân. Có Gióng thì xuất quân một mình cũng được;
  - khi giặc đánh kinh đô, Gióng ra từ doanh trại (chưa có doanh trại thì từ trước Điện).
- **Gióng trong trận**:
  - 500 máu (ngoài bãi cũng bền gấp 1,6 lần như mọi người), 22 sát thương, chạy nhanh;
  - mỗi đòn quét thêm nửa sát thương lên giặc đứng quanh mục tiêu trong 1,3 ô;
  - mỗi đòn, Gióng quật roi sắt (hay cây tre) từ trên cao xuống trước mặt.
- **Kỹ năng của Gióng**:
  - **Phun lửa**: Gióng phi ngựa lao về phía giặc gần nhất. Mọi tên giặc trong dải dài 7 ô, rộng 1,5 ô mất 60 máu. Hồi 15 giây. Ngựa sắt phi dọc đường lao trong 0,4 giây, lửa hình giọt có viền mực phun từ mõm, để lại vệt đất cháy sém có than hồng đúng dải bị đốt (tắt dần trong 4 giây); giặc trúng lửa bốc cháy trên đầu và vai chừng 2 giây;
  - **Nhổ tre**: có từ khi roi sắt gãy. Giặc trong vòng 2,5 ô quanh Gióng mất 45 máu và bị hất lùi 1,2 ô. Hồi 20 giây. Gióng vung tre ra sau lấy đà, quật xuống trước mặt rồi quét trọn một vòng quanh mình, chừng 0,9 giây;
  - ngoài bãi, sát thương kỹ năng cũng nhân 1,6 lần cho tương xứng.
- **Kiệt sức**: hết máu thì Gióng rút khỏi trận, không tính vào lính tử trận. Sau trận Gióng nghỉ 2 phút theo đồng hồ chơi; trong lúc đó không ra trận và chưa đánh được màn cần Gióng. Màn không bắt buộc có Gióng thì vẫn xuất quân được, nhưng thẻ màn và bảng xếp quân báo đỏ (xem Chuẩn cân bằng phó bản).
- **Kết chương**: thắng màn 8 thì Gióng cưỡi ngựa bay lên trời ngay trên bãi chiến, bảng kết quả hiện sau đó.
  - Mở công trình **Đền Phù Đổng** (4×4, dựng một lần, 600 gạo, 600 vỏ ốc, 500 đất đá, 150 sắt).
  - Đền còn nguyên thì mọi tài nguyên làm ra thêm 10%, quân ta thêm 10% máu và sức đánh.
  - Từ đó Gióng **hiển linh** (có vòng hào quang vàng sau lưng, tia như ngôi sao giữa mặt trống đồng, xoay chậm), vẫn ra trận khi đánh lại phó bản và khi giữ kinh đô.
- Bản lưu lên phiên bản 5. Bản lưu cũ có thêm phần Gióng; người chơi cũ không phải xem lại đoạn mở đầu, nhưng vẫn được kể các đoạn về Gióng.
- Không có cơ chế chơi lại từ đầu (prestige). Tiến trình liên tục theo chương.
- Thứ tự theo truyền thuyết: Gióng (đời Hùng Vương thứ 6) có trước Sơn Tinh (đời thứ 18), rồi tới An Dương Vương (sau đời thứ 18). Chương 2 là Sơn Tinh, Thủy Tinh và lũ; chương 3 là An Dương Vương, thành Cổ Loa và nỏ thần.

## Chương 2: Sơn Tinh, Thủy Tinh (đã làm)

Chủ dự án đã chốt bốn điểm:
- **lũ kèm thủy quái**: từ đám cưới, Thủy Tinh dâng nước thay cho giặc Ân, cùng lúc thủy quái từ sông lên đánh; đê chặn nước, thủy quái phá vỡ đê thì nước tràn vào;
- **độ cao ô đất có sẵn từ đầu game**, công trình tự đắp nền bằng ô cao nhất; chương 2 mở Đắp đất và Đắp nền;
- **lễ vật lấy từ gạo và ba màn đầu phó bản chương 2**;
- **Sơn Tinh là tướng ra trận** như Gióng, mỗi trận một tướng.

### Cốt truyện

1. **Vua Hùng kén rể.** Mười hai đời sau, Hùng Vương thứ 18 kén chồng cho Mị Nương. Sơn Tinh và Thủy Tinh cùng đến cầu hôn. Vua thách cưới một trăm ván cơm nếp, một trăm nệp bánh chưng, voi chín ngà, gà chín cựa, ngựa chín hồng mao. Thủy Tinh sai thủy quái đi tranh lễ vật.
2. **Sơn Tinh rước dâu.** Đủ lễ vật, Sơn Tinh đến trước rước Mị Nương về núi. Thủy Tinh đến sau, nổi giận dâng nước đánh kinh đô. Sơn Tinh cùng quân ta giữ nước.
3. **Dời non chặn nước.** "Nước dâng bao nhiêu, đồi núi cao bấy nhiêu": giữa chương Sơn Tinh có thêm phép Dời non.
4. **Thủy Tinh rút quân.** Thua ở đỉnh Tản Viên, Thủy Tinh rút về biển, nhưng năm nào cũng dâng nước báo thù. Vua lập Đền Tản Viên.

- Mỗi đoạn kể đúng một lần, theo thứ tự, sau các đoạn của chương 1:
  - "Vua Hùng kén rể": nhận thưởng nhiệm vụ cuối chương 1 (Đền Phù Đổng);
  - "Sơn Tinh rước dâu": đủ năm lễ vật;
  - "Dời non chặn nước": thắng màn 14 lần đầu;
  - "Thủy Tinh rút quân": thắng màn 16 lần đầu.
- Người nói mới: Mị Nương, Sơn Tinh, Thủy Tinh.

### Độ cao ô đất

- Mỗi ô có bậc từ 0 tới 4, sông là −1. Đất tự nhiên dựng bằng value noise có hạt giống cố định nên mọi máy ra một dáng đất:
  - hai ô sát sông là bãi bồi, bậc 0;
  - vào trong là đồng bằng bậc 1, có gò bậc 2;
  - càng xa sông về phía rừng càng nhiều đồi bậc 2–3.
- Cảnh 3D: mỗi bậc cao 0,3 đơn vị. Nền đất kiểu **bờ vát** (chủ dự án chọn qua bản dùng thử so ba kiểu: vách đất, bờ vát, lát ô; thay cho mỗi ô một khối hộp):
  - đất dựng liền một khối, giữa ô phẳng đúng mặt ô (nơi đặt công trình, cây, lính);
  - ô cạnh ô thấp hơn thì dải mép rộng 0,3 ô dốc thoai thoải xuống; giữa hai ô đất thường, dốc nằm trong ô cao, ô thấp phẳng trọn ô; mặt dốc lẫn cỏ và đất, mép trên sáng hơn chân dốc; góc dốc làm mượt cho bậc chạy chéo khỏi răng cưa;
  - ô dưới móng công trình (mọi loại, kể cả đường đi, đồ trang trí, lũy, thành, đê, bẫy) và ô đầu cầu hai bên sông giữ phẳng tới tận mép, để nền công trình, đầu cầu không chìa ra lơ lửng trên dốc. Móng cao hơn đất thường bên cạnh (đắp nền) thì đất bên cạnh dốc lên tới chân móng (dốc nằm trong ô thấp, như chân nền đắp); móng giáp sông, giáp móng khác thấp hơn thì dựng vách đất đứng (bờ kè dưới bến, làng chài, mố đầu cầu);
  - màu cỏ loang theo nhiễu, liền qua mép ô (không còn ô cờ ba màu); đất đã mở sáng hơn rừng, bậc cao sáng màu hơn chút;
  - lưới ô lúc đặt công trình, khóm cỏ, cọc mốc, lính và trinh sát đi theo đúng mặt dốc;
  - nền nới ra ngoài lưới 14 ô theo bậc của ô mép, xa hơn là dải đất nối liền dưới rừng bao ngoài.
- Dựng công trình thì **móng được đắp phẳng bằng ô cao nhất dưới móng**, không mất thêm gì. Bản lưu cũ được đắp móng y như vậy.
- Từ chương 2:
  - **Đắp đất** (thẻ ⛰️ trong bảng Xây dựng): chạm từng ô trống đã khai phá để đắp cao thêm một bậc, giá 20 + 10 × bậc hiện tại đất đá, cao nhất bậc 4;
  - **Đắp nền** (nút trong bảng công trình): cả công trình cao thêm một bậc, giá 8 × diện tích móng × (bậc + 1) đất đá, cao nhất bậc 4. Lũy, bẫy, đê không đắp nền được, muốn cao thì đắp ô đất trước. Cầu qua sông cũng không đắp nền được: đắp nền chỉ nâng lòng sông dưới cầu, cầu lơ lửng khỏi bờ;
  - bảng công trình ghi bậc nền và lũ dâng quá bậc nào thì hư.
- Độ cao không cản đường đi của lính.

### Đê

- 1×1 ô, dựng bằng cách chạm từng ô hay kéo cả dải, cả khung như lũy (xem mục Đắp cả mảng tường), có từ chương 2. Tối đa 130 đoạn tới Điện 5, rồi 140, 150, 150, 160, 165 ở Điện 6 tới 10.

  | Cấp | Tên | Giá | Cao hơn mặt đất | Máu |
  |---|---|---|---|---|
  | 1 | Đê đất | 15 đất đá | 2 bậc | 600 |
  | 2 | Kè đá | 40 đất đá, 20 vỏ ốc | 3 bậc | 1500 |

- Đê còn nguyên chặn nước; đê phải **liền một dải** mới chặn được. Giặc không nhắm đánh đê, nhưng đê chắn đường thì giặc phá. Đê vỡ thì nước tràn qua chỗ vỡ.
- Khi đang đắp đê, đắp đất, đặt cống, xem bảng một cống hay lúc trinh sát báo lũ, những ô sẽ ngập ở mùa lũ tới được tô xanh; ô chỉ ngập vì có cống đang mở tô vàng (xem mục Phù sa: cống đê).

### Nước lũ

- Nước loang từ sông sang bốn phía, chỉ vào ô **đã khai phá** thấp hơn mực nước (bậc nền cộng chiều cao đê). Rừng chưa phát giữ đất, không ngập.
- Công trình bị nước làm hư (như bị giặc phá, sửa tốn 30% giá) khi móng nằm trong vùng ngập và mực nước cao hơn bậc nền cộng sức chịu:
  - Điện, nhà sàn, kho thóc dựng trên cột, hai đền xây trên nền đá: chịu được 1 bậc;
  - bến chợ thuyền, lũy, bẫy chông, đê, cống đê: không sợ nước;
  - ruộng lúa, ruộng nếp chỉ dính nước vào qua cống đang mở thì không hư mà được bồi phù sa (xem mục Phù sa: cống đê);
  - còn lại ngập là hư.
- Cảnh 3D: nước lũ màu phù sa phủ ô ngập, nước sông và bờ bên kia dâng theo; trời tối sầm, mưa xối xả; xong trận nước rút dần trong 8 giây.

### Mùa lũ

- Sang chương 2 thì giặc Ân thôi tới. Đồng hồ giặc đứng lại tới đám cưới, rồi **mùa lũ đầu tiên tới sau 3 phút chơi**, sau đó 15 phút một mùa như lịch giặc cũ.
- Trinh sát báo trước 60 giây, kèm hướng sông thủy quái tới (sông phía Nam hoặc phía Đông), dải đỏ nhấp nháy trên mặt sông. Nút "Đón lũ ngay" trong doanh trại gọi lũ tới sớm.
- Mực lũ mùa thứ n:

  | Mùa | 1–2 | 3–4 | từ 5 |
  |---|---|---|---|
  | Nước dâng tới | bậc 1 | bậc 2 | bậc 3 |

  Đền Tản Viên còn nguyên thì lũ thấp đi một bậc, thấp nhất bậc 1.
- Nước dâng mỗi bậc trong 6 giây. **Diệt hết thủy quái thì nước rút ngay**, nên đánh nhanh thì lũ không kịp dâng cao.
- Thủy quái mùa thứ n: `6 + n` tôm binh (tối đa 16), `1 + n` cá phun nước (tối đa 10), `⌊(n + 1) / 2⌋` cá sấu (tối đa 6). Máu ×(1,3 + 0,12 × (n − 1)).
- Thủy quái ngoi lên từ sông, bơi được dưới sông, tìm đường tới kho rồi Điện như giặc Ân; cướp được thì lặn về sông.
- Sơn Tinh ra trận từ doanh trại (nếu đang kiệt sức thì Gióng hiển linh ra thay).
- **Giữ được mùa lũ** khi diệt hết thủy quái, không bị cướp, không công trình nào bị ngập.
- Độ khó đo bằng test: đê liền dải, năm chòi canh sát đê, quân mẫu và Sơn Tinh bấm kỹ năng giữ được mùa lũ bậc 3 mà không công trình nào ngập, đê không vỡ. Đê đất không có chòi canh gần thì thường vỡ từ mùa 7.
  - Từ khi tướng ra trận từ doanh trại, test đặt doanh trại trong đê gần phía sông. Quân tới sớm nên thủy quái chết trước khi nước kịp dâng hết bậc 3; test vẫn canh riêng đê liền dải giữ khô vùng trong đê ở bậc 3.

### Thủy quái

| Loại | Máu | Sát thương | Ghi chú | Quân ta khắc chế |
|---|---|---|---|---|
| Tôm binh | 85 | 10 | cầm giáo | cung thủ |
| Cá phun nước | 50 | 9 | phun nước xa 3,6 ô | voi chiến |
| Cá sấu | 260 | 22 | lao nhanh, gấp đôi sát thương lên cung thủ ta | giáo binh |
| Thuồng luồng (trùm màn 12) | 750 | 26 | | |
| Thủy Tinh (trùm màn 16) | 1400 | 32 | đứng trên ngọn sóng, cầm đinh ba; có hai phép (xem dưới) | |

Vòng khắc chế của quân ta giữ nguyên: giáo binh thắng quân nặng, cung thủ thắng lính bộ, voi thắng quân bắn xa.

**Phép của Thủy Tinh** (chủ dự án chọn có cả hai, thêm sau khi chơi thử; số ở `TT_WAVE`, `TT_SUMMON`):
- **Hô mưa gọi gió**: lần đầu sau 6 giây, rồi cứ 12 giây, nếu quân ta trong tầm 8 ô. Một con sóng quét dải dài 6 ô, rộng 2,6 ô từ Thủy Tinh về phía quân ta gần nhất. Ai trúng mất 30 máu, bị đẩy lùi 1,4 ô, đi chậm còn nửa tốc độ trong 3 giây.
- **Gọi thủy quái**: lần đầu sau 9 giây, rồi cứ 15 giây, gọi 3 tôm binh từ dưới nước lên quanh mình, khỏe như tôm binh của màn; tối đa 4 lần (12 con) mỗi trận.
- Thêm hai phép thì màn 16 khó hơn hẳn: hạ máu giặc từ ×2,4 xuống ×1,8. Đo bằng test: người chơi thường có Sơn Tinh thắng ở cả ×1,9 (dư một bậc); không tướng, hay nửa quân, chơi giỏi vẫn thua.

### Lễ vật và Sơn Tinh

- Chạm vào Sơn Tinh (lúc cầu hôn đứng trên mỏm đá trong sân Điện, rước Mị Nương rồi thì ở doanh trại, về núi rồi thì hiển linh đứng chầu trong sân Điện), hoặc chip Sơn Tinh ở thẻ Truyện của bảng Tướng (mở từ thẻ Tướng ở dock, nút Tướng ở bảng Điện và vòng nút Điện), để mở bảng Sơn Tinh.

  | Lễ vật | Lấy ở đâu |
  |---|---|
  | Trăm ván cơm nếp | dâng 900 gạo |
  | Trăm nệp bánh chưng | dâng 12 bánh chưng trên gác bếp (bếp gói bánh của Hội Tết, mở khi hết chương 1; đợt 8 của bản rà soát, trước là 700 gạo, 400 vỏ ốc; bánh lấy chung gác bếp với bánh dâng Tết, nên dâng xong mà không còn đủ bánh cho Tết chưa dâng thì bảng lễ vật nhắc, `giftBanhTet`) |
  | Gà chín cựa | thắng màn 9 lần đầu |
  | Ngựa chín hồng mao | thắng màn 10 lần đầu |
  | Voi chín ngà | thắng màn 11 lần đầu |

- Đủ năm lễ vật thì Sơn Tinh rước Mị Nương và **cùng ra trận**:
  - mỗi trận một tướng: trận chương 2 (phó bản chương 2, mùa lũ) có Sơn Tinh, các trận khác có Gióng hiển linh. Chưa rước Mị Nương, hay Sơn Tinh đang kiệt sức, thì trận chương 2 có Gióng hiển linh;
  - **chọn tướng ở bảng xếp quân** (chủ dự án yêu cầu): trận phó bản chương 2 (cả thử thách, trừ Không tướng) có hai thẻ Sơn Tinh và Phù Đổng Thiên Vương, chạm để chọn, mặc định Sơn Tinh. Mỗi thẻ ghi kỹ năng của tướng; tướng đang kiệt sức thì thẻ mờ đi, ghi "Đang kiệt sức" (không đếm ngược từng giây để bảng khỏi vẽ lại liên tục, nuốt mất lần chạm). Trận chương 1, 3, 4 không có thẻ chọn, tướng ra trận theo thứ tự chọn sẵn; mùa lũ không có bảng xếp quân nên vẫn lấy Sơn Tinh trước;
  - 560 máu (ngoài bãi bền gấp 1,6), 20 sát thương, mỗi đòn gậy làm rung đất, quét thêm nửa sát thương lên giặc quanh mục tiêu trong 1,3 ô như Gióng;
  - hết máu thì kiệt sức, nghỉ 2 phút chơi, không tính vào lính tử trận.
- **Kỹ năng của Sơn Tinh**:
  - **Bốc đồi**: nhấc một quả đồi có cây ném xuống chỗ giặc đứng đông nhất, giặc trong 2,2 ô mất 70 máu. Hồi 16 giây. Đồi rơi trong 0,45 giây, bụi đất tung lên, rồi lún dần;
  - **Dời non**: có từ khi thắng màn 14. Đá mọc lên dưới chân mọi kẻ địch trong 4 ô quanh Sơn Tinh: mất 30 máu và bị giữ chân 3 giây (đứng yên, không đánh). Hồi 22 giây;
  - ngoài bãi, sát thương kỹ năng nhân 1,6 lần như của Gióng.
- **Dáng Sơn Tinh** (`makeSonTinh` trong `src/render/models.ts`): to hơn lính thường, giáp đồng hoa văn trống, áo choàng kết lá rừng, vai đắp đá núi, búi tóc buộc dây ngọc, miện lá đồng khảm xanh rừng có nan ngọc, tay cầm gậy thần đầu đồng ôm hòn đá thiêng.
- **Kết chương 2**: thắng màn 16 thì núi Tản Viên dâng cao dưới chân Sơn Tinh ngay trên bãi chiến, bảng kết quả hiện sau đó.
  - Mở **Đền Tản Viên** (4×4, dựng một lần, 1500 gạo, 1500 vỏ ốc, 1500 đất đá, 400 sắt): nền đá ba bậc, ba ngọn núi Ba Vì sau lưng, tượng Sơn Tinh trước sân. Đền còn nguyên thì lũ dâng thấp đi một bậc.
  - Từ đó Sơn Tinh về núi, không đứng ở kinh đô nữa, nhưng **hiển linh** (có hào quang) vẫn ra trận mỗi mùa lũ và ở phó bản chương 2. Mùa lũ vẫn tới.

### Phó bản chương 2: đường lên núi Tản Viên

- Bản đồ phó bản có hai thẻ Chương 1, Chương 2. Mở màn 9 cần đã thắng màn 8 và đã sang chương 2.

  | Màn | Tên | Quân giặc | Máu | Ghi chú |
  |---|---|---|---|---|
  | 9 | Đồi sim Ba Vì | 10 tôm, 6 cá phun, 2 cá sấu | ×3,2 | gà chín cựa |
  | 10 | Bãi cỏ sông Đà | 11 tôm, 7 cá phun, 3 cá sấu | ×2,8 | ngựa chín hồng mao |
  | 11 | Rừng già Tản Viên | 12 tôm, 8 cá phun, 3 cá sấu | ×2,5 | voi chín ngà |
  | 12 | Bạch Hạc ngập nước | 12 tôm, 7 cá phun, 3 cá sấu, thuồng luồng | ×2,1 | cần Sơn Tinh |
  | 13 | Làng chìm trong lũ | 14 tôm, 8 cá phun, 4 cá sấu | ×2,1 | cần Sơn Tinh |
  | 14 | Sông Đà cuồn cuộn | 14 tôm, 8 cá phun, 4 cá sấu | ×2,1 | cần Sơn Tinh, mở Dời non |
  | 15 | Chân núi Tản | 14 tôm, 9 cá phun, 4 cá sấu | ×2,4 | cần Sơn Tinh |
  | 16 | Đỉnh Tản Viên | 12 tôm, 8 cá phun, 3 cá sấu, Thủy Tinh | ×1,8 | chỉ Sơn Tinh; Thủy Tinh có hai phép |

  - Mọi màn cần Điện cấp 5. Thưởng lần đầu từ 1200 gạo, 800 vỏ ốc, 600 đất đá, 150 sắt (màn 9) tới 3000 gạo, 2000 vỏ ốc, 2000 đất đá, 500 sắt (màn 16). Đánh lại được 30%.
  - Máu của màn 9–11 cao hơn màn 12–16 vì màn 9–11 có Gióng hiển linh hai kỹ năng, còn màn 12–14 Sơn Tinh mới có một kỹ năng.
  - "Cần Sơn Tinh" nghĩa là phải rước Mị Nương rồi mới mở màn. Ở màn 12–15 người chơi chọn Gióng hiển linh đánh thay được; Sơn Tinh kiệt sức thì Gióng tự ra thay, cả hai kiệt sức thì phải chờ. **Màn 16 chỉ Sơn Tinh ra trận** ("Chỉ Sơn Tinh mới địch nổi Thủy Tinh", `sonOnly`), vì cảnh kết chương là núi Tản Viên dâng dưới chân Sơn Tinh.
  - Máu giặc các màn 9–24 được đặt lại theo chuẩn cân bằng mới (xem mục **Chuẩn cân bằng phó bản**). Màn 15 hạ từ ×2,5 xuống ×2,4 khi bãi có vật cản (mục **Bãi chiến có vật cản**).
- Bãi chiến mới:
  - **đồi sim**: đồi lượn cao, mảng hoa sim tím;
  - **đồng ngập**: bãi chiến là một gò nổi giữa biển nước lũ, nhà sàn chìm nửa, thuyền trôi giữa đồng, chỗ đất chìm thì không có cây;
  - **đỉnh Tản Viên**: ba ngọn núi Ba Vì sau lưng giặc, mây vờn lưng chừng núi, nước lũ dưới chân.
  - Màn 10, 14 dùng bến sông; màn 11 rừng; màn 13 làng; màn 15 chân núi.
- Cân bằng đo bằng test theo **Chuẩn cân bằng phó bản**, với quân mẫu chương 2: 14 giáo, 12 cung, 4 voi (vừa 38 chỗ doanh trại cấp 5). Tướng là Gióng hiển linh ở màn 9–11, Sơn Tinh ở màn 12–16. Thủy Tinh không bấm kỹ năng thì thua.
  - Gióng hiển linh đánh thay ở màn 12–15 thì khó hơn Sơn Tinh (đo với 6 hạt giống): người chơi giỏi thắng cả bốn màn (màn 15 năm trên sáu lần); người chơi thường thắng màn 12–14 chừng hai trên ba lần, thua màn 15. Ở màn 16 Gióng chơi giỏi cũng thua gần hết, nên màn này chỉ Sơn Tinh. `chuong2.test.ts` canh Gióng chơi giỏi thắng màn 12–15, người chơi thường thua màn 15, chơi giỏi thua màn 16.

### Hướng dẫn của Lạc hầu chương 2

10 nhiệm vụ nối sau 20 nhiệm vụ chương 1: dâng cơm nếp → dâng bánh chưng → đắp 8 đoạn đê → qua màn 9 → đủ 5 lễ vật → giữ được một mùa lũ → qua màn 12 → qua màn 14 → qua màn 16 → dựng Đền Tản Viên.

### Bản lưu phiên bản 6

- Thêm độ cao từng ô, Sơn Tinh, mùa lũ. Bản lưu cũ được tính độ cao tự nhiên rồi đắp móng công trình cũ.
- Người chơi đã nhận thưởng nhiệm vụ Đền Phù Đổng thì vào thẳng chương 2.

## Chương 3: An Dương Vương, thành Cổ Loa, nỏ thần (đã làm)

Chủ dự án đã chốt:
- **chương 3 kể truyền thuyết An Dương Vương**, nối ngay sau Hùng Vương thứ 18 cho đúng thứ tự truyền thuyết. Chủ dự án có hỏi truyện Bánh chưng bánh giầy; đã xem và thấy truyện không có đánh nhau (không giặc, không trùm, Lang Liêu không phải tướng), xảy ra đời Hùng Vương thứ 6 (trước chương 2), và chương 2 đã có lễ vật bánh chưng. Bánh chưng bánh giầy để dành làm hội Tết gói bánh, thiên về kinh tế, ở bản sau;
- ba điểm còn lại chủ dự án để tùy, nên theo phương án khuyên dùng:
  - **kết chương ở chiến thắng**: nỏ thần đánh tan Triệu Đà. Chuyện Mị Châu, Trọng Thủy để dành cho chương sau;
  - **An Dương Vương cầm nỏ ra trận**, là tướng bắn xa đầu tiên;
  - **cơ chế mới ở kinh đô là đắp thành Cổ Loa** nhiều vòng quanh Điện, yêu tinh núi Thất Diệu kéo về phá thành.

### Cốt truyện

1. **Cột đá thề.** Hùng Vương thứ 18 già, không có con trai nối ngôi, truyền ngôi cho Thục Phán, thủ lĩnh Âu Việt. Thục Phán dựng cột đá thề giữ đền thờ các vua Hùng, lên ngôi An Dương Vương, đặt tên nước Âu Lạc, cho đắp thành Cổ Loa. Thành đắp tới đâu lở tới đó, vì yêu tinh núi Thất Diệu đêm đêm kéo về phá.
2. **Rùa Vàng hiện lên.** Diệt được con gà trắng nghìn năm, đầu sỏ lũ yêu tinh, thì Rùa Vàng (sứ Thanh Giang) nổi lên. Từ đó thành không đổ nữa. Rùa Vàng hứa: thành đủ ba vòng sẽ để lại một vật giữ nước.
3. **Nỏ thần.** Thành xong, Rùa Vàng tặng vuốt làm lẫy nỏ; Cao Lỗ chế nỏ thần. Triệu Đà ở nước Nam Việt vẫn cất quân sang đánh.
4. **Rùa Vàng hộ quân.** Giữa chương, Rùa Vàng hứa che chở quân ta khi núng thế.
5. **Triệu Đà thua chạy.** Dưới chân thành Cổ Loa, nỏ thần bắn một phát giặc chết hàng trăm. Triệu Đà thua chạy, xin giảng hòa. Vua lập Đền Cổ Loa. Câu cuối nhắc chuyện Mị Châu, Trọng Thủy "là chuyện về sau".

- Mỗi đoạn kể đúng một lần, theo thứ tự, sau các đoạn của chương 2:
  - "Cột đá thề": nhận thưởng nhiệm vụ cuối chương 2 (Đền Tản Viên);
  - "Rùa Vàng hiện lên": thắng màn 19 lần đầu;
  - "Nỏ thần": chế xong nỏ thần;
  - "Rùa Vàng hộ quân": thắng màn 22 lần đầu;
  - "Triệu Đà thua chạy": thắng màn 24 lần đầu.
- Người nói mới: Thục Phán, An Dương Vương, Rùa Vàng, Cao Lỗ, Triệu Đà.

### Thành Cổ Loa

- Thẻ **Thành Cổ Loa** trong bảng Xây dựng (có từ chương 3): chạm từng ô hay kéo cả dải, cả khung như lũy, đê (xem mục Đắp cả mảng tường). Mỗi đoạn 1×1 ô, giá 30 đất đá, 10 vỏ ốc, 1000 máu, tối đa 150 đoạn, không sợ nước lũ, không đắp nền được.
- **Đắp đè lên lũy tre** (hay thành đất) được: lũy cũ được dỡ đi, chỉ trả giá thành.
- **Số vòng thành** = số đoạn thành còn nguyên ít nhất mà giặc phải phá qua để đi từ bìa rừng tới Điện:
  - giặc đi tám hướng như khi tìm đường thật, nên các đoạn thành phải nối liền theo cạnh ô; nối chéo góc là hở;
  - giặc trên bộ không lội qua sông, nên vòng thành dựa vào bờ sông cũng kín;
  - đoạn thành bị phá thì vòng ấy hở;
  - thành dày hai lớp liền nhau cũng tính là hai vòng.
- Chip An Dương Vương ở thẻ Truyện của bảng Tướng ghi số vòng (x/3); bảng Điện, bảng một đoạn thành và bảng An Dương Vương cũng ghi. Khi đang đắp thành, dòng gợi ý báo số vòng hiện có.
- Giặc phải phá thành mới qua (chi phí tìm đường 45, cao hơn mọi loại tường khác).

### Giặc chương 3

| Loại | Máu | Sát thương | Ghi chú | Quân ta khắc chế |
|---|---|---|---|---|
| Quỷ núi | 90 | 11 | yêu tinh, cầm chày đá | cung thủ |
| Ma trơi | 55 | 10 | yêu tinh, phun lửa xanh xa 3,6 ô | voi chiến |
| Hổ tinh | 280 | 23 | yêu tinh, vồ nhanh, gấp đôi sát thương lên cung thủ ta | giáo binh |
| Gà trắng nghìn năm (trùm màn 19) | 1300 | 30 | đầu sỏ yêu tinh | |
| Lính khiên Triệu | 95 | 11 | | cung thủ |
| Nỏ thủ Triệu | 55 | 11 | bắn nỏ xa 3,8 ô | voi chiến |
| Kỵ binh Triệu | 290 | 24 | lao nhanh, gấp đôi sát thương lên cung thủ ta | giáo binh |
| Triệu Đà (trùm màn 24) | 1700 | 34 | cưỡi ngựa | |

### Giữ kinh đô ở chương 3

- Giặc trên bộ và mùa lũ **thay phiên nhau**: đợt trước là giặc trên bộ thì đợt này là lũ, và ngược lại. Lịch vẫn 15 phút một đợt, trinh sát báo trước 60 giây.
  - Từ khi vào chương 3 tới khi thắng màn 19: giặc trên bộ là **đêm yêu tinh**. Đợt đầu tới 3 phút sau khi vào chương 3.
  - Sau màn 19, chưa có nỏ thần: chỉ có lũ.
  - Từ khi có nỏ thần: giặc trên bộ là **quân Triệu Đà**, đợt đầu tới 3 phút sau khi chế xong nỏ.
- **Đêm yêu tinh** thứ n: `9 + n` quỷ núi (tối đa 18), `4 + n` ma trơi (tối đa 12), `2 + ⌊n/2⌋` hổ tinh (tối đa 6), máu ×(1,6 + 0,12 × (n − 1)). Yêu tinh tới từ bìa rừng, **nhắm phá đoạn thành Cổ Loa gần nhất trước tiên**; hết thành mới tới kho rồi Điện. Trời tối như đêm, tới giờ nào cũng vậy (tối hơn đêm thường, xem mục Ngày đêm).
- **Quân Triệu** đợt thứ n: `10 + n` lính khiên (tối đa 18), `5 + n` nỏ thủ (tối đa 12), `2 + ⌊(n + 1)/2⌋` kỵ binh (tối đa 7), máu ×(1,9 + 0,12 × (n − 1)). Tới từ bìa rừng, nhắm kho rồi Điện như giặc Ân.
- Tướng: đêm yêu tinh và quân Triệu có An Dương Vương (chưa có thì Sơn Tinh hiển linh, rồi Gióng); mùa lũ vẫn có Sơn Tinh.
- Nút "Nghênh chiến ngay" ở doanh trại gọi đợt kế tiếp tới sớm, dù là giặc hay lũ.
- Độ khó đo bằng test: đêm yêu tinh đầu, và đợt quân Triệu đầu, đều bị quân mẫu, tướng và 5 chòi canh diệt hết.

### An Dương Vương và nỏ thần

- Chạm vào An Dương Vương đứng chầu trong sân Điện, hoặc chip An Dương Vương ở thẻ Truyện của bảng Tướng (mở từ thẻ Tướng ở dock, nút Tướng ở bảng Điện), để mở bảng An Dương Vương: số vòng thành, ba bước để có nỏ thần, nút chế nỏ, kỹ năng.
- **Chế nỏ thần** (Cao Lỗ lấy vuốt Rùa Vàng làm lẫy) cần:
  - đã diệt yêu tinh (thắng màn 19);
  - thành Cổ Loa đủ **3 vòng** quanh Điện lúc chế;
  - lò rèn còn nguyên, cấp 5;
  - 400 sắt, 600 đất đá, 600 vỏ ốc.
- Có nỏ thần thì **An Dương Vương cùng ra trận**:
  - mỗi trận một tướng: trận chương 3 (phó bản chương 3, đêm yêu tinh, quân Triệu) có An Dương Vương; chưa có hay đang kiệt sức thì Sơn Tinh hiển linh, rồi Gióng. Trận chương 2 có Sơn Tinh, trận chương 1 có Gióng như cũ;
  - 620 máu (ngoài bãi bền gấp 1,6), 19 sát thương, bắn xa 4,2 ô; mũi tên găm thêm nửa sát thương lên giặc quanh mục tiêu trong 1,3 ô như đòn của các tướng khác;
  - ngoài bãi, ngài đứng giữa, lùi sau hàng đầu quân ta 1,8 ô (tướng bắn xa);
  - hết máu thì kiệt sức, nghỉ 2 phút chơi, không tính vào lính tử trận.
- **Kỹ năng**:
  - **Nỏ thần** 🏹: một phát tên bay ra hóa muôn mũi, **mọi kẻ địch** còn đứng trên bãi (hay trong kinh đô) mất 80 máu. Hồi 18 giây;
  - **Rùa Vàng** 🐢: có từ khi thắng màn 22. Quân ta hồi 30% máu tối đa, và trong 6 giây chỉ chịu nửa sát thương. Hồi 24 giây;
  - ngoài bãi, sát thương kỹ năng nhân 1,6 lần như của các tướng khác.
- Cân bằng: ban đầu Nỏ thần chỉ 28 máu và An Dương Vương 480 máu đứng đầu hàng thì thua cả năm màn quân Triệu, yếu hơn hẳn Sơn Tinh hiển linh. Đã tăng như trên để ngài mạnh xấp xỉ Sơn Tinh hiển linh, vì trận chương 3 ưu tiên ngài ra trận.
- **Kết chương 3**: thắng màn 24 thì Rùa Vàng khổng lồ nổi lên dưới chân An Dương Vương ngay trên bãi chiến, bảng kết quả hiện sau đó.
  - Mở **Đền Cổ Loa** (4×4, dựng một lần, 2500 gạo, 2500 vỏ ốc, 2500 đất đá, 700 sắt). Đền còn nguyên thì chòi canh bắn mạnh gấp rưỡi và xa thêm 1 ô.
  - An Dương Vương vẫn đứng chầu trong sân Điện, vẫn cầm nỏ ra trận. Quân Triệu và mùa lũ vẫn thay phiên tới.

### Hình ảnh chương 3

- **An Dương Vương** (`makeAnDuong` trong `src/render/models.ts`): to cỡ Sơn Tinh, giáp đồng hoa văn trống, áo choàng đỏ son, miện lá vàng khảm đỏ son có chóp bậc và tai xoắn, để lộ tóc. Chưa có nỏ thì cầm rìu đồng nghi lễ; có nỏ thì cầm nỏ thần màu đồng vàng, lẫy hình vuốt rùa. Đứng chầu trong sân Điện, cột đá thề sau lưng.
- **Rùa Vàng** (`makeRuaVang`): rùa mai vàng có hoa văn mặt trống. Từ khi diệt yêu tinh, một con Rùa Vàng nhỏ bơi trên sông phía nam kinh đô.
- **Đoạn thành Cổ Loa** (`buildCitadel`): đất nện cao hơn thành đất của lũy, nóc thành làm lối đi có lan can (xem mục Bậc lên thành, lối đi trên nóc thành), thỉnh thoảng một chòi canh nhỏ dựng trên bốn cột cao; đoạn bị phá là đống đất sạt. Trước đây nóc thành có ụ góc răng cưa và cọc gỗ nhọn, nay bỏ để lính đi lại.
- **Đền Cổ Loa** (`makeDenCoLoa` trong `src/render/buildings.ts`): đền nền đá mái cong, trước sân có tượng Rùa Vàng và cây nỏ đồng lớn trên giá.
- **Giặc**: quỷ núi da xám xanh có sừng, cầm chày đá; ma trơi là đốm lửa xanh lơ lửng có mặt, tự sáng; hổ tinh vằn cam đen; gà trắng nghìn năm là gà trống trắng khổng lồ mào đỏ. Lính khiên Triệu áo đen viền đỏ, khiên chữ nhật; nỏ thủ Triệu cầm nỏ gỗ; kỵ binh cưỡi ngựa nâu; Triệu Đà râu bạc, giáp đen viền vàng, cưỡi ngựa đen.
- **Đêm yêu tinh** ở kinh đô: ánh trăng xanh tím, trời tối, ma trơi lơ lửng ở bìa rừng, không mưa. Đè lên giờ trong ngày (mục Ngày đêm).
- **Trong trận**: An Dương Vương bắn tên vàng, ma trơi bắn cầu lửa xanh, nỏ thủ Triệu bắn tên sẫm. Nỏ thần: một mũi tên vàng vút lên rồi mưa tên rơi xuống từng tên giặc, lóe sáng chỗ trúng. Rùa Vàng: rùa lớn trồi lên cạnh An Dương Vương rồi lặn; dưới chân lính ta có vòng lục giác như mai rùa khi đang được che chở. Kết chương: Rùa Vàng khổng lồ trồi lên nâng An Dương Vương, nỏ chĩa lên trời.
- **Bãi chiến núi Thất Diệu**: đất tím, bảy mỏm núi nhọn, cây chết, ma trơi, trời đêm. **Bãi chiến thành Cổ Loa**: ba vòng thành đất bao quanh bãi, mỗi vòng chừa cửa ở một góc như xoáy ốc, vòng trong bị phá một mảng phía giặc tràn vào, có hào nước và cờ đỏ. Không đặt thành hẳn sau lưng quân ta vì như thế nằm ngoài khung hình và che Lạc tướng đánh trống.

### Phó bản chương 3: giữ thành Cổ Loa

- Bản đồ phó bản có thêm thẻ Chương 3, mở khi đã sang chương 3. Bản đồ vẽ ba mỏm núi Thất Diệu, núi Tiên Du, sông Đuống và ba vòng thành Cổ Loa.

  | Màn | Tên | Quân giặc | Máu | Ghi chú |
  |---|---|---|---|---|
  | 17 | Chân núi Thất Diệu | 12 quỷ núi, 7 ma trơi, 3 hổ tinh | ×2,6 | |
  | 18 | Rừng ma | 13 quỷ núi, 8 ma trơi, 4 hổ tinh | ×2,4 | |
  | 19 | Đỉnh Thất Diệu | 12 quỷ núi, 7 ma trơi, 3 hổ tinh, gà trắng nghìn năm | ×2,4 | Rùa Vàng hiện lên |
  | 20 | Rừng biên ải | 14 lính khiên, 8 nỏ thủ, 4 kỵ binh | ×1,9 | cần An Dương Vương |
  | 21 | Bến sông Đuống | 14 lính khiên, 9 nỏ thủ, 4 kỵ binh | ×1,8 | cần An Dương Vương |
  | 22 | Núi Tiên Du | 15 lính khiên, 9 nỏ thủ, 4 kỵ binh | ×1,8 | cần An Dương Vương, mở Rùa Vàng |
  | 23 | Làng ven Cổ Loa | 14 lính khiên, 9 nỏ thủ, 5 kỵ binh | ×2,1 | cần An Dương Vương |
  | 24 | Chân thành Cổ Loa | 13 lính khiên, 9 nỏ thủ, 4 kỵ binh, Triệu Đà | ×1,9 | cần An Dương Vương |

  - Mọi màn cần Điện cấp 5. Thưởng lần đầu từ 2600 gạo, 1800 vỏ ốc, 1600 đất đá, 400 sắt (màn 17) tới 5000 gạo, 4000 vỏ ốc, 3500 đất đá, 900 sắt (màn 24). Đánh lại được 30%.
  - Mỗi màn tối đa 28 giặc, cộng quân mẫu và tướng không quá 60 người trên bãi.
- Bãi chiến mới: **núi Thất Diệu** cho màn 17, 19; **thành Cổ Loa** cho màn 24 (xem Hình ảnh chương 3). Màn 18, 20 dùng rừng; 21 bến sông; 22 chân núi; 23 làng.
- Cân bằng đo bằng test theo **Chuẩn cân bằng phó bản** (`src/game/chuong3.test.ts`), quân mẫu 14 giáo, 12 cung, 4 voi. Tướng là Sơn Tinh hiển linh ở màn 17–19, An Dương Vương ở màn 20–24. Triệu Đà không bấm kỹ năng thì thua.

### Hướng dẫn của Lạc hầu chương 3

10 nhiệm vụ nối sau 30 nhiệm vụ của hai chương trước: đắp 1 vòng thành → qua màn 17 → đắp 2 vòng thành → qua màn 19 → đắp 3 vòng thành → chế nỏ thần → đánh lui một đợt quân Triệu ở kinh đô → qua màn 22 → phá Triệu Đà (màn 24) → dựng Đền Cổ Loa. Không nhiệm vụ nào đòi đêm yêu tinh, vì thắng màn 19 sớm thì yêu tinh thôi tới.

### Bản lưu phiên bản 7

- Thêm An Dương Vương (đã có nỏ thần chưa, nghỉ tới lúc nào, đã có Rùa Vàng chưa, đã kết chương chưa) và số đêm yêu tinh, số đợt quân Triệu đã đánh và đã giữ được.
- Bản lưu chương 2 được nâng lên, chưa có gì của chương 3.

## Chuẩn cân bằng phó bản (sửa sau chơi thử chương 3)

- Chủ dự án chơi thật báo 38 quân không qua được màn 11, dù test cũ báo thắng. Đo 20 hạt giống cho thấy:
  - test cũ giả định chơi hoàn hảo: bấm kỹ năng ngay khi hồi, có Đền Phù Đổng. Màn 11 chỉ dư khoảng 7% máu giặc so với ngưỡng thua;
  - lệch một thứ là tụt: quên Trống trận còn thắng 13/20, Đền bị phá 12/20, cung đứng tiền quân 9/20, không tuyển bù quân sau màn 10 thì 0/20;
  - không có tướng thì thua 20/20 ở mọi mức máu. Mà màn 9–11 vẫn cho xuất quân khi Gióng đang kiệt sức, giao diện lại không báo gì: thua một lần rồi đánh lại liền thì gần như chắc thua.
- **Chuẩn mới** cho mọi màn chương 2, 3 (`src/game/testkit.ts`), mỗi màn thử 3 hạt giống:
  - **người chơi thường thắng**: kỹ năng sẵn sàng 1,5 giây mới bấm, không có Đền Phù Đổng (chưa dựng hay đang hư), quân mẫu 38 chỗ, có tướng, thắng trong 90 giây;
  - **chơi giỏi mà thiếu thì thua**: bấm ngay khi hồi, có Đền, nhưng không có tướng, hay chỉ mang nửa quân, thì thua.
- Màn nào không đạt thì đổi máu giặc. Hầu hết các màn hạ xuống, riêng màn 9 nâng từ ×2,9 lên ×3,2: Gióng hiển linh quá mạnh ở đó, quân mẫu không có tướng cũng thắng 6/10 lần. Mỗi màn lấy mức cao nhất mà người chơi thường vẫn thắng cả 10 hạt giống thử.
- **Báo trước khi xuất quân** (thẻ màn và bảng xếp quân), bằng dòng đỏ:
  - tướng lẽ ra ra trận đang kiệt sức: còn bao nhiêu giây, và ai ra thay hay trận này không có tướng. Vẫn cho xuất quân;
  - Đền Phù Đổng đang hư: quân ta mất 10% máu và sức đánh.
- Ở thẻ Truyện của bảng Tướng, tướng nghỉ thì chip ghi 💤, kể cả khi Gióng đã về trời hay Sơn Tinh đã về núi (lúc khỏe thì tướng đã đi không còn trong danh sách).

## Kế hoạch: kinh đô lớn tiếp và Hội Tết (đã chốt, đã làm)

Chủ dự án đã chốt qua một buổi hỏi đáp. Vấn đề: từ cuối chương 1 mọi công trình đã ở cấp 5, kinh đô hết việc để xây, kho chạm trần. Mục tiêu là để kinh đô tiếp tục lớn qua các chương. Làm thành ba PR theo thứ tự:

1. **Sửa lỗi và cân bằng lại** (mục Chuẩn cân bằng phó bản ở trên).
2. **Cấp 6–7 và rèn binh khí**:
   - Điện Vua Hùng lên cấp 6 khi vào chương 2, cấp 7 khi vào chương 3. Người đang ở chương sau thì mở ngay;
   - đất mở ra 25×25 ở cấp 6, 26×26 ở cấp 7, chừa một hàng rừng cho giặc trên bộ hiện ra (kinh đô lớn: đất mở bằng khoảnh 5×5, phát thoải mái, giá tăng từng nấc, xem mục Khoảnh đất);
   - ruộng, bến chợ thuyền, nhà sàn, bãi đất đá, lò rèn, kho thóc, chòi canh lên được cấp 6, 7. Lũy, đê, thành Cổ Loa giữ cấp riêng;
   - mỗi cấp mới vẫn đổi hẳn dáng: thêm một phần lớn nhìn rõ (ví dụ ruộng cấp 6 có guồng nước, cấp 7 có miếu thần lúa); ban đầu cỡ giữ 105%, sau chủ dự án yêu cầu to thêm (xem mục Phong cách);
   - **doanh trại giữ 38 chỗ**, không lên thêm cấp, vì bãi chiến tối đa khoảng 60 người (về sau có thêm doanh trại cho quân dự trữ, nhưng mỗi trận phó bản vẫn mang tối đa 38 chỗ; xem mục Nhiều doanh trại);
   - **rèn binh khí** ở bảng lò rèn: giáo, cung, voi mỗi loại 2 bậc (bậc 1 cần lò rèn cấp 6, bậc 2 cần cấp 7), mỗi bậc thêm 10% máu và sức đánh ở mọi trận, lính đổi dáng vũ khí;
   - nhịp: người biết dành dụm lên Điện 6 trước màn 12, Điện 7 trước màn 20; canh bằng test như `balance.test.ts`.
3. **Hội Tết bánh chưng bánh giầy**:
   - mở khi kết chương 1 (người đang ở chương 2, 3 mở ngay). Lạc hầu kể chuyện Lang Liêu như chuyện xưa, trước "Vua Hùng kén rể"; chỉ là truyện, không có trò thi tính điểm;
   - công trình mới, cần dân làm: **ruộng nếp** (4×4), **vườn** đậu xanh và lá dong (3×3), **chuồng lợn** (3×3, lợn không ăn gạo), **bếp gói bánh** (3×3);
   - bếp làm bánh chưng nhanh bằng nguồn chậm nhất trong ba nguồn, bánh giầy chỉ cần nếp. Nguyên liệu không tích trữ; bảng bếp báo nguồn nào đang thiếu;
   - bánh tích trữ được, chỉ hiện trong bảng bếp và bảng Tết, không thêm ô trên dải tài nguyên;
   - **Tết** khoảng 20 phút chơi một lần, mở 3 phút để dâng bánh; đang có giặc hay mùa lũ thì lùi tới khi xong trận; lần đầu 2 phút sau truyện. Lỡ Tết thì không có phúc lành, bánh vẫn còn;
   - dâng đủ bánh chưng được **phúc lành Đất** (mọi tài nguyên thêm khoảng 15%), đủ bánh giầy được **phúc lành Trời** (quân ta thêm khoảng 10% máu và sức đánh), kéo dài tới Tết sau, cộng thêm vào phần của các đền;
   - cảnh Tết: cây nêu trước Điện, cờ hội, dân quây quần gói bánh quanh bếp, mâm bánh trước Điện khi dâng; không có pháo.
- Không chèn nhiệm vụ Lạc hầu mới (để khỏi dời chỉ số nhiệm vụ của người đang chơi): Hội Tết dẫn bằng truyện Lang Liêu, cấp 6–7 và rèn binh khí dẫn bằng lời Lạc hầu ở các đoạn truyện mở chương.
- Mọi con số (giá, sản lượng, chỗ làm, số công trình tối đa, giá rèn, nhịp Tết) và dáng từng công trình được ghi vào tài liệu này để chủ dự án duyệt **trước khi** làm code của PR 2, PR 3.
- Binh chủng thứ tư (nỏ thủ Âu Lạc) để dành cho chương 4. Nay là **lính nỏ** (xem Kế hoạch chương 4).

### PR 2: cấp 6–7 và rèn binh khí (chủ dự án đã duyệt, đã làm)

Giá mỗi cấp mới khoảng gấp đôi cấp trước; sản lượng mỗi cấp tăng khoảng 35%. Chủ dự án cho chỉnh trong khoảng ±20% để khớp nhịp đo bằng test; bảng dưới là số cuối cùng.

**Điện Vua Hùng**

| Cấp | Mở khi | Giá nâng | Đất | Sức chứa kho | Chỗ ở | Gạo, vỏ ốc /phút | Máu |
|---|---|---|---|---|---|---|---|
| 6 | vào chương 2 | 4000 gạo, 4000 vỏ ốc, 3000 đất đá, 600 sắt | phát rừng tùy ý (trước kia lượt 60 khoảnh) | 14000 | 9 | 14, 7 | 1600 |
| 7 | vào chương 3 | 7200 gạo, 6400 vỏ ốc, 5600 đất đá, 1200 sắt | phát rừng tùy ý (trước kia lượt 72 khoảnh) | 22000 | 10 | 16, 8 | 1800 |

**Công trình lên cấp 6, 7** (giá là giá nâng lên cấp ấy)

| Công trình | Cấp 6 | Cấp 7 | Sản lượng hay công dụng (cấp 5 → 6 → 7) | Chỗ làm | Tối đa ở Điện 5 → 6 → 7 |
|---|---|---|---|---|---|
| Ruộng lúa | 850 vỏ ốc, 550 đất đá | 1700 vỏ ốc, 1100 đất đá | gạo 110 → 150 → 200 | 4 → 5 → 5 | 6 → 7 → 8 |
| Bến chợ thuyền | 1000 gạo, 600 đất đá | 2000 gạo, 1200 đất đá | vỏ ốc 112 → 150 → 200 | 3 → 4 → 4 | 4 → 4 → 5 |
| Nhà sàn | 760 vỏ ốc, 640 đất đá | 1500 vỏ ốc, 1300 đất đá | chỗ ở 12 → 14 → 16 | – | 5 → 6 → 7 |
| Bãi đất đá | 480 gạo, 1000 vỏ ốc | 960 gạo, 2000 vỏ ốc | đất đá 105 → 145 → 195 | 4 → 5 → 5 | 4 → 5 → 5 |
| Lò rèn | 1300 vỏ ốc, 1400 đất đá | 2600 vỏ ốc, 2800 đất đá | sắt 29 → 40 → 54 | 3 → 4 → 4 | 2 → 3 → 3 |
| Kho thóc | 1300 vỏ ốc, 1600 đất đá | 2600 vỏ ốc, 3200 đất đá | thêm sức chứa 4000 → 6000 → 9000 | – | 3 → 3 → 4 |
| Chòi canh | 960 vỏ ốc, 960 đất đá, 160 sắt | 1900 vỏ ốc, 1900 đất đá, 320 sắt | sát thương 19 → 24 → 30 | – | 5 → 6 → 7 |

- Máu mỗi công trình tăng thêm khoảng 10% mỗi cấp.
- Doanh trại giữ cấp 5, 38 chỗ. Số lũy tối đa 150 → 170 → 180; bẫy chông 10 → 12 → 14; đê 130 → 140 → 150; thành Cổ Loa 220 → 230 → 240, vì đất rộng hơn (số của kinh đô lớn: lũy, đê, thành nhiều hơn chừng 40% vì vòng quanh kinh đô dài hơn; thành 220 từ đầu để ba vòng của mẫu Cổ Loa dựng được ngay ở Điện 5). Từ khi thành cách nhà 2 ô (mục Mẫu Cổ Loa: thành cách nhà 2 ô, lát gạch trong thành): thành 240 tới Điện 8, rồi 250, 260.
- Ở Điện 7, kho tối đa khoảng 22000 + 4 × 9000 = 58000 mỗi loại.

**Rèn binh khí** (bảng lò rèn, lò rèn phải còn nguyên)

| Bậc | Cần | Giá mỗi binh chủng | Tác dụng |
|---|---|---|---|
| 1 | lò rèn cấp 6 | 400 sắt, 400 vỏ ốc | +10% máu và sức đánh |
| 2 | lò rèn cấp 7, đã rèn bậc 1 | 900 sắt, 900 vỏ ốc | thêm +10% (cộng 20%) |
| 3 | lò rèn cấp 9 (sau truyện), đã rèn bậc 2 | 2000 sắt, 2000 vỏ ốc | thêm +10% (cộng 30%); thêm sau, xem mục Kế hoạch: Điện cấp 9, 10 |

Rèn riêng cho giáo binh, cung thủ, voi chiến. Có tác dụng ở phó bản, đánh đồn, giữ kinh đô, Đấu thành, trận đảo (dã ngoại, Lôi đài không có lính), cộng thêm vào phần của Đền Phù Đổng và phúc lành Tết. Chuẩn cân bằng phó bản vẫn tính lính chưa rèn.

**Nhịp** (test mô phỏng người biết dành dụm trong `balance.test.ts`, không tính thưởng phó bản):
- sau khi lên Điện 5 còn chừng nửa giờ chương 1 thì vào chương 2; lên Điện 6 rồi còn chừng nửa giờ chương 2 thì vào chương 3;
- lúc vào mỗi chương, của dành dụm coi như đã tiêu hết (đền, lễ vật, rèn đồ, quân), nên số phút đo được là số phút sản lượng cần để lên cấp. Lần đo đầu để nguyên kho đầy thì Điện 6 chỉ mất 8 phút, vì giá nằm dưới sức chứa kho;
- đích: vào chương 2 thì **12–20 phút** lên Điện 6 (đo được 14 phút); vào chương 3 thì **25–40 phút** lên Điện 7. Với giá đề xuất ban đầu (9000 gạo, 8000 vỏ ốc, 7000 đất đá, 1500 sắt) Điện 7 mất 39 phút, sát mép trên; hạ 20% còn 34 phút.

**Dáng mới** (móng giữ nguyên số ô; cỡ ban đầu giữ 105%, nay 110%, 115% ở cấp 6, 7, xem mục Phong cách):

| Công trình | Cấp 6 | Cấp 7 |
|---|---|---|
| Điện Vua Hùng | hai lầu trống đồng hai bên thềm; nền đá thứ hai dưới nhà chính, lan can đỏ hoa văn quanh hiên | mái ba tầng, đôi chim đồng lớn trên nóc; hai cột chim Lạc đai đồng ở hai góc sau nền |
| Ruộng lúa | guồng nước tre quay bên bờ ruộng, bờ ruộng kè đá; chòi canh ruộng cao có thang tre | miếu thần lúa ở góc ruộng |
| Bến chợ thuyền | một thuyền buôn lớn đậu cạnh cầu tàu; cổng bến có mái ở đầu cầu tàu, cờ đuôi nheo hai cột | lầu chợ hai tầng mái hình thuyền |
| Nhà sàn | sàn phơi lúa và chuồng gà dưới sàn; cây cau cao góc vườn | hai nhà sàn nối nhau bằng cầu tre |
| Bãi đất đá | tời gỗ kéo đá, lán che bánh xe tời; chồng đá xẻ cao thêm mỗi cấp | lò nung gạch đất bốc khói |
| Lò rèn | ống bễ da lớn, lán cao hơn che giá treo binh khí; lò chính to hơn, khói bốc từ ống lò | hai lò nung, lửa đỏ rực |
| Kho thóc | thêm một vựa thóc tròn thứ hai | ba vựa quây quanh sân phơi; cót cao hơn |
| Chòi canh | chòi hai tầng, trên có nỏ lớn gác qua lan can (cánh nỏ đồng, mũi tên sắt) | lầu canh đá có cờ đỏ |

| Binh chủng | Rèn bậc 1 | Rèn bậc 2 |
|---|---|---|
| Giáo binh | đầu giáo sắt xám | thêm tua đỏ và khiên viền sắt |
| Cung thủ | mũi tên sắt, bao tên da | cung sừng, bao tên đồng |
| Voi chiến | giáp trán sắt, giáp sườn sắt viền đồng (nhìn từ sau lưng cũng thấy) | giáp ngà và bành có lọng |

- Đã vẽ: guồng nước ruộng cấp 6 quay thật; bến cấp 6 có thuyền buôn lớn neo cạnh cầu tàu nhấp nhô theo sóng; ruộng và bãi đất đá cấp 6–7 có 5 chỗ đứng cho người làm, bến và lò rèn 4 chỗ. Người làm rải khắp ruộng; thợ đá mỗi người đứng một cột theo hướng camera để khỏi che nhau.
- Từ Điện cấp 6, tướng đứng trước Điện (Sơn Tinh lúc cầu hôn, An Dương Vương cùng cột đá thề) ra đứng hẳn bên phải nền Điện, để khỏi che lầu trống bên phải. (Nay Điện 10×10 có sân chầu: tướng đứng chầu hai bên lối giữa, ở mọi cấp; xem mục Điện Vua Hùng 10×10.)
- Chụp ở cỡ thật trên điện thoại thì các phần thêm ở cấp 6, 7 quá nhỏ, cùng màu tranh nên khó biết cấp. Chủ dự án yêu cầu công trình cấp cao có ngoại hình rõ hơn, nên thêm **mái theo cấp** (xem mục Phong cách): cấp 6 viền đỏ, cấp 7 mái ngói, cấp 8 viền đồng vàng. Ruộng ít mái nên từ cấp 6 bờ kè đá xám; guồng nước to thêm khoảng 30%, miếu thần lúa to thêm khoảng 30%. Bãi đất đá không có mái nên từ cấp 6 có lán che bánh xe tời, mái theo cấp.
- Chủ dự án yêu cầu thêm: không chỉ đổi màu, công trình cấp cao phải to hơn và nhiều chi tiết hơn (sau chơi thử, chủ dự án đổi lại: xem mục Giản lược công trình: một mái chính). Nên cấp 6, 7, 8 to 110%, 115%, 120% mà không tràn ô (xem mục Phong cách), nhà cao dần theo cấp (cột nhà sàn, vựa, lán lò rèn, chòi canh, chòi canh ruộng, lúa), và mỗi cấp thêm chi tiết ghi trong hai bảng dáng. Chủ dự án đã duyệt cả mái theo cấp lẫn cỡ và chi tiết mới.
- Bản lưu lên phiên bản 8 (thêm bậc rèn của từng binh chủng).
- Lời Lạc hầu: đoạn "Vua Hùng kén rể" thêm một câu nhắc Điện có thể lên cấp 6 và lò rèn rèn binh khí; đoạn "Cột đá thề" thêm một câu nhắc Điện cấp 7. Người đã xem các đoạn ấy thì thấy nút nâng cấp như thường.

### PR 3: Hội Tết bánh chưng bánh giầy (chủ dự án đã duyệt, đã làm)

Con số và dáng dưới đây chủ dự án đã duyệt trước khi viết code. Những chỗ **in đậm có dấu (mới)** là quyết định thêm ngoài buổi hỏi đáp, cũng đã được duyệt.

**Mở khóa và truyện**

- Kết chương 1 (Gióng về trời) thì Lạc hầu kể **chuyện Lang Liêu**, ngay sau đoạn "Gióng về trời", trước "Vua Hùng kén rể". Người đang ở chương 2, 3 thấy đoạn này ngay khi mở game.
- Truyện: Hùng Vương thứ 6 muốn truyền ngôi, bảo các lang tìm lễ vật cúng Tiên vương. Lang Liêu nghèo, chỉ có lúa gạo, được thần mách rằng trong trời đất không gì quý bằng hạt gạo. Chàng làm bánh vuông tượng đất, bánh tròn tượng trời, lá bọc ngoài, nhân ở trong. Vua chọn bánh của Lang Liêu, truyền ngôi cho chàng, từ đó Tết có bánh chưng bánh giầy. Lạc hầu kết: kinh đô ta cũng mở hội Tết, dâng bánh chưng thì đất cho mùa màng tốt hơn, dâng bánh giầy thì trời phù hộ quân ta.
- Đợt 3 của bản rà soát (chủ dự án chọn): người chơi chính là vua vừa dẹp giặc Ân, nên đoạn này kể như việc **đang xảy ra** chứ không còn "thuở trước": Lạc hầu tâu giặc Ân đã yên, Tết sắp đến, các lang mong nối ngôi; câu kết "Lang Liêu nối ngôi vua cha. Từ đó các đời Hùng Vương cứ thế nối nhau giữ đất Phong Châu", làm cầu sang "mười hai đời sau" của chương 2.
- Chỉ là truyện, không có trò thi tính điểm. Không thêm nhiệm vụ Lạc hầu.

**Bốn công trình mới**

Cả bốn cần dân làm, mở sau truyện Lang Liêu, cần Điện cấp 3. **Mỗi loại có 3 cấp (mới)**: cấp 2 cần Điện cấp 5, cấp 3 cần Điện cấp 6. Mỗi cấp đổi hẳn dáng.

| Công trình | Ô | Giá dựng | Lên cấp 2 | Lên cấp 3 | Chỗ làm (cấp 1 → 2 → 3) | Làm ra mỗi phút (cấp 1 → 2 → 3) | Tối đa ở Điện 3–4 / 5 / 6–7 |
|---|---|---|---|---|---|---|---|
| Ruộng nếp | 4×4 | 300 vỏ ốc, 150 đất đá | 900 vỏ ốc, 500 đất đá | 2500 vỏ ốc, 1500 đất đá | 2 → 3 → 3 | nếp đủ cho 2 → 3 → 4 cái bánh | 1 / 2 / 2 |
| Vườn đậu xanh, lá dong | 3×3 | 200 gạo, 150 vỏ ốc | 600 gạo, 450 vỏ ốc | 1800 gạo, 1300 vỏ ốc | 1 → 2 → 2 | đậu và lá đủ cho 1 → 1,5 → 2 cái bánh chưng | 1 / 1 / 2 |
| Chuồng lợn | 3×3 | 250 gạo, 200 đất đá | 750 gạo, 600 đất đá | 2200 gạo, 1800 đất đá | 1 → 1 → 2 | thịt đủ cho 1 → 1,5 → 2 cái bánh chưng | 1 / 1 / 2 |
| Bếp gói bánh | 3×3 | 200 vỏ ốc, 250 đất đá, 40 sắt | 600 vỏ ốc, 750 đất đá, 120 sắt | 1800 vỏ ốc, 2200 đất đá, 350 sắt | 2 → 2 → 3 | gói tối đa 2 → 3 → 4 bánh chưng, giã tối đa 2 → 3 → 4 bánh giầy | 1 / 1 / 1 |

- Lợn không ăn gạo. Thiếu người làm thì làm ra ít đi theo tỉ lệ, như ruộng lúa. Thiếu gạo hay vắng mặt thì chậm lại như mọi công trình khác.
- Nguyên liệu không tích trữ: chỉ tính theo mỗi phút.
- **Cách bếp chia nếp (mới):** bếp gói bánh chưng trước, nhanh bằng nguồn chậm nhất trong ba nguồn nếp, đậu lá, thịt lợn (và không quá sức bếp). **Nếp còn thừa** thì giã bánh giầy (không quá sức bếp). Ví dụ đủ bộ cấp 1: nếp 2, đậu lá 1, thịt 1, nên mỗi phút được 1 bánh chưng, nếp thừa 1 giã được 1 bánh giầy. Muốn nhiều bánh giầy hơn thì cấy thêm ruộng nếp.
- Bảng bếp báo nguồn nào đang thiếu. Ví dụ "Thiếu thịt lợn: bánh chưng chỉ được 1 cái mỗi phút". Nhiều nguồn cùng chậm nhất thì báo hết. Nguyên liệu đủ mà bếp làm hết sức thì báo nâng bếp.
- Bánh để trên gác bếp, tích trữ được. **Gác bếp chứa tối đa 30 → 45 → 60 cái mỗi loại theo cấp bếp (mới)**. Bánh chỉ hiện trong bảng bếp và bảng Tết, không thêm ô trên dải tài nguyên.

**Tết**

- Tết khoảng 20 phút chơi một lần, tính từ lúc Tết trước mở. Mỗi lần mở 3 phút để dâng bánh.
- Lần đầu: 2 phút sau truyện Lang Liêu.
- Tới giờ mà đang có giặc, lũ, yêu tinh, quân Triệu, hay đang đánh phó bản, thì lùi tới khi xong trận. Vắng mặt thì Tết chờ người chơi quay lại mới mở.
- **Tết đang mở mà giặc tới thì vẫn dâng được (mới)**. Dâng chỉ là bấm nút.
- **Số bánh cần dâng lớn dần theo kinh đô (mới)**, để nâng cấp và dựng thêm bốn công trình mới có ích:

  | Điện | 3–4 | 5 | 6 | 7 |
  |---|---|---|---|---|
  | Bánh chưng cần dâng | 12 | 20 | 30 | 40 |
  | Bánh giầy cần dâng | 12 | 20 | 30 | 40 |

  **Tết đầu tiên chỉ cần 3 mỗi loại (mới)**, vì mới có 2 phút chuẩn bị.
- Dâng riêng từng loại, mỗi loại một nút. Dâng thì trừ đúng số bánh cần dâng.
- Dâng đủ bánh chưng được **phúc lành Đất**: mọi tài nguyên làm ra thêm 15%. Dâng đủ bánh giầy được **phúc lành Trời**: quân ta thêm 10% máu và sức đánh, cả khi giữ kinh đô lẫn ngoài phó bản.
- Phúc lành cộng thêm vào phần của Đền Phù Đổng (đền thêm 10% cả hai thứ) và của binh khí đã rèn.
- Phúc lành kéo dài tới khi Tết sau đóng. Tết sau dâng tiếp thì nối liền. Lỡ Tết thì hết phúc lành, nhưng bánh vẫn còn.
- Đo bằng test: có Đền và phúc lành Trời (quân thêm 20%), người chơi giỏi đánh màn 9 không cần tướng cũng thắng, màn 17 nửa quân thắng 2 trong 3 lần; 14 màn còn lại vẫn thua như chuẩn. Chuẩn cân bằng phó bản giữ nguyên (đo không có phúc lành): phúc lành là phần thưởng cho người dâng bánh.

**Nhịp, đo bằng test**: với bộ công trình nên có ở mỗi mức Điện, số bánh cần dâng phải làm xong trong khoảng 15 phút, chừa 5 phút cho lúc đánh nhau hay quên xếp người.

| Điện | Bộ nên có | Mỗi phút (chưng, giầy) | Đủ số cần dâng sau | Người làm |
|---|---|---|---|---|
| 3–4 | 1 ruộng nếp, 1 vườn, 1 chuồng, 1 bếp, đều cấp 1 | 1, 1 | 12 phút | 6 |
| 5 | thêm ruộng nếp thứ hai; cả bốn loại lên cấp 2 | 1,5, 3 | 13,3 phút | 11 |
| 6 | mỗi loại một cái, đều cấp 3 | 2, 2 | 15 phút | 10 |
| 7 | 2 ruộng nếp, 2 vườn, 2 chuồng, 1 bếp, đều cấp 3 | 4, 4 | 10 phút | 17 |

- Dân rảnh khi mọi công trình cũ đủ người: khoảng 3 người ở Điện 4, 10 ở Điện 5, 5 ở Điện 6, 25 ở Điện 7. Vì vậy ở Điện 4 và Điện 6 phải rút vài người từ công trình khác.
- Đổi lại thì được: phúc lành Đất ở Điện 6 thêm khoảng 375 tài nguyên mỗi phút, còn 5 người làm ruộng lúa cấp 6 chỉ ra khoảng 150 gạo mỗi phút.

**Giao diện**

- Bảng bếp có các mục sau:
  - mỗi phút có bao nhiêu nếp, đậu lá, thịt, nguồn nào đang thiếu;
  - mỗi phút làm được bao nhiêu bánh chưng, bánh giầy;
  - bánh đang có, so với số cần dâng ở Tết tới;
  - còn bao lâu tới Tết;
  - phúc lành đang có.
- Tết mở thì dòng tin trên dock báo "Tết đến, dâng bánh trước Điện" kèm giờ còn lại và nút Dâng bánh; dâng đủ hai loại rồi thì dòng tin chỉ còn đếm giờ Hội Tết. Nút trong tin mở bảng Tết, có hai nút dâng bánh chưng, dâng bánh giầy.
- Bảng Điện ghi phúc lành đang có. Thu chi mỗi phút trong bảng kho (chạm dải tài nguyên) đã gồm phúc lành Đất.

**Dáng công trình** (cỡ không quá 105%)

| Công trình | Cấp 1 | Cấp 2 | Cấp 3 |
|---|---|---|---|
| Ruộng nếp | khóm lúa nếp bông trĩu màu ngà, khác hàng lúa nhọn vàng của ruộng lúa | lúa dày hơn, bù nhìn rơm đội nón giữa ruộng | giàn tre phơi bó nếp bên bờ |
| Vườn đậu xanh, lá dong | hai luống đậu xanh thấp, một khóm lá dong lá to bản | thêm giàn tre cho đậu leo, chum nước tưới | rào tre quanh vườn, lều nhỏ có nong đậu phơi |
| Chuồng lợn | rào tre thấp, hai con lợn ỉ đen bụng phệ, máng gỗ | chuồng có mái tranh, thêm đàn lợn con | chuồng sàn gỗ, vũng bùn, bốn con lợn |
| Bếp gói bánh | kiềng ba hòn đá, nồi đồng to luộc bánh, lửa củi, chồng lá dong | thêm mái tranh che bếp, chõng tre có khuôn gói bánh | thêm cối đá chày gỗ giã bánh giầy, nồi thứ hai, khói bếp |

- Người làm: ruộng nếp và chuồng lợn là nhà nông, vườn và bếp là phụ nữ.
- Cảnh Tết, chỉ lúc Tết mở:
  - cây nêu trong sân chầu Điện, bên trái lối giữa: cây tre cao, ngọn còn chùm lá, treo dải vải đỏ và khánh đất nung;
  - dây cờ hội nhiều màu căng từ cây nêu tới hai cột cờ hai bên lối (Điện cấp 1 chưa có cột cờ thì tới hai cọc mốc góc trước);
  - thêm một người ngồi xếp bằng trên chiếu gói bánh của bếp, trong móng bếp (bếp đã có 2–3 người làm, thêm nữa thì chật);
  - dâng rồi thì có mâm bánh chưng vuông, bánh giầy tròn bày trước thềm Điện, trong sân chầu, tới hết Tết;
  - cây nêu và mâm bánh nằm trong móng Điện nên luôn dựng được, không phụ thuộc ô quanh Điện;
  - không có pháo.
- Dáng đã chỉnh sau khi chụp thử: lợn con chạy ngoài sân theo mẹ (không khuất dưới mái chuồng), mái bếp dựng cao và nồi bánh dời ra trước cho thấy nồi, lá dong là lá thuôn dài trên cuống cao (không chụm tròn như bắp cải).

**Bản lưu phiên bản 9**: thêm phần Tết (Tết thứ mấy, lúc Tết tới, Tết mở tới khi nào, bánh đang có, Tết này đã dâng gì, phúc lành đang có). Bản lưu cũ được thêm phần này. Người đã qua kết chương 1 sẽ thấy truyện Lang Liêu, rồi 2 phút sau tới Tết đầu.

**Test**:
- tính bánh: nguồn chậm nhất, nếp thừa ra bánh giầy, sức bếp, gác bếp đầy, thiếu người;
- hẹn Tết, lùi khi có trận, Tết chờ khi vắng mặt;
- phúc lành kéo dài tới khi Tết sau đóng, lỡ Tết thì mất;
- phúc lành cộng vào sản lượng và vào trận;
- nhịp theo bảng trên;
- nâng bản lưu 8 lên 9.

## Xoay cảnh, dời công trình, mẫu kinh đô (thêm sau chơi thử Hội Tết)

Chủ dự án đã chọn qua bốn câu hỏi: Thủy Tinh có cả hai phép (xem mục Thủy quái), xoay cảnh 4 hướng, dời công trình mất phí, áp mẫu thì dời và dựng đủ.

**Xoay cảnh**
- Có nút ⟳ trên màn hình kinh đô. Mỗi lần bấm, góc nhìn xoay 45°, có 8 hướng nhìn (4 hướng chéo như cũ, xen 4 hướng nhìn thẳng cạnh lưới), chuyển mượt. Chủ dự án chọn thêm 4 hướng thẳng sau khi đã có 4 hướng chéo.
- Vặn hai ngón theo vòng tròn thì cảnh xoay tự do theo tay (vặn quá chừng 8° mới bắt đầu xoay, để chụm phóng không lỡ xoay); thả tay thì cảnh hít về nấc 45° gần nhất, nên lúc đứng yên vẫn là một trong 8 hướng, lưới ô không xiên lệch. Chủ dự án chọn kiểu này sau khi thử 8 hướng.
- Bãi chiến phó bản không xoay.

**Dời công trình**
- Chạm công trình, bấm ↔ Dời, chọn chỗ mới như khi dựng, rồi bấm Dời tới đây.
- Mỗi lần dời tốn 10% giá dựng của công trình ấy (làm tròn lên; `MOVE_FRACTION`).
- Giữ nguyên cấp, người làm, hư hỏng.
- Điện Vua Hùng dời được (từ bản lưu 20), không tốn của vì Điện không có giá dựng, nhưng phải ở trong đất bên này sông. Không dời được lúc đang có giặc, lũ (kể cả lúc trinh sát báo).
- Nền đất cũ ở lại chỗ cũ. Chỗ mới dân đắp móng phẳng bằng ô cao nhất dưới móng như khi dựng mới; đã đắp nền cao hơn thì phải đắp lại.
- Đang dời công trình xoay được thì bấm ↻ Xoay để đổi hướng cùng lúc (xem Xoay công trình).

**Xoay công trình** (chủ dự án yêu cầu; cách làm tự chọn, chủ dự án có thể đổi)
- Công trình móng vuông nhiều ô xoay được từng nấc 90° (`canRotateType` ở `game.ts`). Móng vuông nên xoay không đổi ô nào bị chiếm, chỉ đổi hướng mặt trước: sân, lối, người làm, thuyền neo quay theo mô hình.
- Điện Vua Hùng xoay được (từ bản lưu 20): sân chầu, ngai vàng, các tướng đứng chầu, cảnh Tết, cổng (người trinh sát ra từ cổng) quay theo. Không xoay: bến và làng chài (luôn quay mặt ra sông), cầu (theo dòng sông), công trình một ô (lũy, đê, thành, cổng thành tự quay theo tường, chòi canh, lầu nỏ, bẫy, đường, đồ trang trí một ô).
- Khi dựng: thanh dưới có thêm nút **↻ Xoay** (cạnh Hủy, Đặt và nút ⟳ xoay cảnh); mỗi lần bấm, bóng công trình quay một nấc theo chiều kim đồng hồ trên màn hình. Dựng tiếp cùng loại thì giữ hướng vừa chọn.
- Công trình đã dựng: nút **↻ Xoay** cạnh nút Dời trong bảng công trình, xoay tại chỗ, không tốn của, lúc nào cũng xoay được. Đang dời mà chỉ xoay, không đổi chỗ, thì cũng không tốn phí dời.
- Doanh trại xoay thì tướng đứng giữa sân, ra trận và quân hành quân tới đồn bên kia sông đều đi từ mặt trước đã xoay. Bếp gói bánh xoay thì người gói bánh dịp Tết ngồi theo.
- Bản lưu không đổi phiên bản: công trình có thêm trường tùy chọn `rot` (1–3 nấc); không có là hướng gốc. Hướng lạ thì bản lưu bị từ chối. `xoay.test.ts` canh.

**Mẫu kinh đô** (`src/game/mau.ts`, dựng bằng code theo vùng đất của từng cấp Điện)
- Mỗi chương mở một mẫu:

  | Mẫu | Mở khi | Nét chính |
  |---|---|---|
  | Kinh đô Phong Châu | từ đầu | bến và ruộng dọc hai bờ sông; trục từ Điện về góc rừng có đền Phù Đổng, doanh trại (giữa Điện và góc rừng), trại giáo, hai bên doanh trại là trại cung, chuồng voi, lò rèn; nhà sàn, kho, bếp quanh Điện; bãi đá trên đồi sát lũy; lũy tre liền một hàng ngay trong bìa rừng cả mặt bắc và mặt tây, bẫy chông ở hàng ngoài lũy, chòi canh ngay trong lũy |
  | Đê bao chống lũ | vào chương 2 | đê liền dải dọc hai bờ sông, cách sông 3 ô, chạy suốt tới bìa đất; bến ngoài đê; chòi canh sát đê trong; doanh trại ở góc đê gần ngã ba sông (kịp ra chặn thủy quái từ cả hai bờ), ba nơi ở quanh đó; đền trên trục về góc rừng; ruộng, ruộng nếp dọc đê; bẫy chông ở bìa rừng |
  | Thành Cổ Loa | vào chương 3 | ba vòng thành kín quanh Điện, cách nhà 2 ô, trong vòng ngoài lát gạch hết (mục Mẫu Cổ Loa: thành cách nhà 2 ô, lát gạch trong thành); vòng trong, vòng giữa sát nhau, trong chỉ có Điện và sân; nhà sàn, kho, bếp, lò rèn, vườn, chuồng lợn, đền Cổ Loa một dãy giữa vòng giữa và vòng ngoài (trước: nhà sàn, kho, bếp giữa vòng trong và vòng giữa); ngoài vòng ngoài một dãy 4×4 (doanh trại ở góc rừng, đền Phù Đổng, đền Tản Viên, ruộng, ruộng nếp) và một dãy 3×3 (ba nơi ở, bãi đá); một cặp kho ngoài vòng ngoài gần bến (từ Điện 5); từ bản lưu 26 doanh trại 8×8, nơi ở 4×4 vẫn xếp theo các dãy ấy, mẫu tự giãn; đê bao ngoài cùng như mẫu Đê bao |
  | Cổ Loa giữ sông | vào chương 4 | như mẫu Thành Cổ Loa; thêm 16 ụ nỏ trên vòng ngoài chia đều bốn mặt, ba chỗ dành cho lầu nỏ (hai ở phía sông ngay ngoài góc vòng ngoài, một ở góc bắc tây), trại nỏ sát doanh trại, Đền Cuông ngoài vòng ngoài (xem mục PR 3 chương 4) |

- **Mẫu giãn theo đất** (chủ dự án yêu cầu sau khi có kinh đô lớn): mẫu không vẽ cứng một lần mà dựng lại cho từng cấp Điện, vừa trọn vùng đất đã khai phá ở cấp ấy.
- **Mẫu và khoảnh tự chọn** (chủ dự án chọn khi gộp khoảnh tự chọn): đất mở theo khoảnh người chơi chọn nên có hình bất kỳ, còn mẫu vẫn dựng trên **khung vuông** neo góc sông theo cấp Điện (cạnh 25, 30, 30, 35, 40, 45, 45, 50, rồi 50; từ khi có khung đường thì theo từng mẫu, `MAU_KHUNG`: Cổ Loa Điện 5 là 45, Cổ Loa giữ sông Điện 5 là 45, Điện 7 là 50, xem mục Mẫu kinh đô: khung đường; `frameStart`, `inFrame` ở `mau.ts`; trước bản lưu 20 là 20, 25, 25, 30, 35, 40, 40, 45: Điện 10×10 choán chỗ nên khung nới 5 ô, `AREA` ở `khoanh.ts`). Lúc áp mẫu, chỗ nào của mẫu rơi vào khoảnh rừng chưa phát thì bỏ qua (công trình ấy tìm chỗ trống gần nhất như công trình không có chỗ trong mẫu); bản đồ thu nhỏ tô mờ những chỗ ấy và bảng mẫu ghi số khoảnh mẫu còn trong rừng. Khoảnh đã phát ngoài khung thì mẫu không dùng tới.
  - Lũy, đê, bẫy, chòi canh chạy theo bìa đất: nâng Điện, đất rộng ra thì áp lại mẫu, lũy và bẫy dời ra bìa mới, đê nối dài tới bìa mới.
  - Số đoạn theo cấp Điện (từ bản lưu 20, khung nới 5 ô): lũy Phong Châu 47, 57, 57, 67, 77, 87, 87, 97, 97, 97; đê 73 ở Điện 5, 83 ở Điện 6–7, 93 ở Điện 8–10. (Trước đó lũy 37, 47, 47, 57, 67, 77, 77, 87; đê 63, 73, 83.)
  - Vòng thành Cổ Loa: phía sông ba vòng đứng sát nhau giữa sân Điện và đường chân đê; vòng trong cách Điện 2 ô, vòng giữa sát vòng trong, phía rừng khu nhà giữa vòng giữa và vòng ngoài dày 8 ô (khe 2 ô, một dãy nhà tới 4×4, khe 2 ô). Vòng ngoài một cỡ ở mọi cấp Điện, 236 đoạn thành. (Trước khi thành cách nhà 2 ô: vòng trong cách Điện 2 ô, vòng giữa cách vòng trong 3 ô, vòng ngoài nới ra theo đất; 204 đoạn ở Điện 5–6, 240 ở Điện 7–8, 248 ở Điện 9, 260 ở Điện 10; trước bản lưu 20: 180, 200, 220.)
  - Mỗi cấp mẫu có đúng số chỗ tối đa của mỗi loại ở cấp ấy. Doanh trại một chỗ từ Điện 2 (từ bản lưu 26; trước đó mỗi tướng một trại, `MAU_BARRACKS`). Đền và bốn công trình Hội Tết chỉ có chỗ từ Điện 5, vì chỉ dựng được sau kết chương 1, mà màn cuối chương 1 cần Điện 5. Mẫu Đê bao, Cổ Loa mở theo truyện nên chỉ dùng từ Điện 5; ở cấp thấp hơn mẫu vẫn dựng được nhưng không bảo đảm đủ chỗ.
- Cách xếp:
  - Mẫu đối xứng qua đường chéo từ góc rừng tới ngã ba sông, cũng là trục màn hình lúc mới mở game, nên nhìn cân hai bên. Mỗi loại xếp từng cặp đối xứng; số lẻ thì cái còn lại đứng trên đường chéo.
  - Mỗi loại một cách chấm chỗ: gần Điện, dọc sông, trên đồi sát bìa rừng, quanh doanh trại, trên trục chéo; Cổ Loa thêm khu theo số vòng thành bao quanh.
  - (Đã thay bằng khung đường, xem mục Mẫu kinh đô: khung đường.) Trước đây giữa các công trình nhiều ô chừa lối đi một ô; sát tường được.
  - Trước Điện (phía nam) và bên phải Điện (phía đông) chừa sân 2 ô. Trước kia để cây nêu, mâm bánh và tướng đứng; nay những thứ ấy ở trong sân chầu của Điện, sân 2 ô giữ làm lối ra.
- Vòng thành Cổ Loa trong mẫu là vòng kín quanh Điện, không chạm sông: thành không chặn nước như đê, nên vòng nào cắt ngang dải đê để chạm sông sẽ làm nước lọt vào.
- **Lối gánh hàng qua cổng** (mẫu Cổ Loa, Cổ Loa giữ sông; tường chắn hẳn dân gánh hàng, mục Dân gánh hàng về kho): hành lang giữa hai vòng thành vừa một dãy nhà 3×3, nhà xếp nối nhau thì nhà giữa kẹt trong hốc. Nên lúc xếp chỗ, mẫu xét lối gánh trên bản nháp (`LoiGanh` ở `mau.ts`): công trình làm ra hàng không có lối tới Điện, kho (bếp với nguyên liệu Tết) thì thà đứng sát nhà khác; công trình nào cũng tránh đè lên lối của công trình làm ra hàng đã xếp. Cặp kho ngoài vòng ngoài xếp trước, gần bến: bến, ruộng ngoài thành khỏi đi vòng tới cổng. Mẫu Phong Châu, Đê bao xếp như cũ (lũy Phong Châu chạy dọc bìa khung, mọi chỗ của mẫu ở trong).
- **Áp mẫu**:
  - mỗi công trình đang có dời vào chỗ cùng loại gần nhất trong mẫu; cái nào đã đứng đúng chỗ thì giữ nguyên;
  - chỗ còn trống trong mẫu thì dựng thêm, tới số tối đa theo cấp Điện hiện tại, nếu loại ấy đã mở;
  - mẫu dùng là mẫu của cấp Điện hiện tại, nên mọi chỗ đều trong vùng đã khai phá;
  - đoạn lũy, đê, thành, bẫy thừa so với mẫu, hay vướng chỗ của mẫu, thì dỡ đi, không trả lại của;
  - công trình không có chỗ trong mẫu mà vướng thì tìm chỗ trống gần nhất;
  - không còn chỗ nào thì không áp được.
- Giá áp mẫu bằng giá dựng phần thêm cộng 10% giá dựng mỗi công trình phải dời. Phải đủ tài nguyên mới áp được. Đang có giặc thì không áp được.
- Mẫu kinh đô là thẻ thứ tư trong bảng Xây dựng, bày như công trình (chủ dự án yêu cầu tách khỏi thẻ Công trình): ảnh lớn là bản đồ thu nhỏ của mẫu đang chọn, dưới là lưới bốn bản đồ nhỏ để chọn (mẫu chưa mở thì xám, ghi chương mở). Mẫu đang chọn có:
  - bản đồ thu nhỏ của mẫu ở cấp Điện hiện tại, vẽ từ bìa đất tới sông; rừng chưa phát vẽ mờ ở mép;
  - số công trình sẽ dời, dựng thêm, dỡ đi, đắp nền;
  - dòng "Đắp nền" (giá đắp bậc thang riêng) và tổng giá;
  - nút Áp mẫu. Bấm hai lần mới áp, cho khỏi lỡ tay;
  - lời tả mẫu, số khoảnh rừng chưa phát mà mẫu có chỗ trong đó.
- Mở thẻ lần đầu thì chọn sẵn mẫu mới mở nhất. Lời giải thích cách áp mẫu nằm cuối thẻ.
- **Đắp bậc thang** (từ chương 2; diorama bước 5, xem mục Kế hoạch: địa hình diorama): đầu thẻ có nút bật tắt, mặc định bật, nhớ trong lúc chơi (không lưu). Bật thì áp mẫu đắp nền theo ba tầng: Điện bậc 3, công trình quanh Điện bậc 2, ruộng chia dãy theo khoảng cách tới sông, dãy gần sông nhất giữ nguyên, mỗi dãy vào trong cao thêm một bậc tới bậc 2 (`bacThang`, `BAC_THANG` ở `mau.ts`). Đất tự nhiên dưới móng cao hơn bậc ấy thì theo đất; nền đã đắp từ trước (mẫu cũ, người chơi tự đắp) cao hơn thì san về, không tốn của, không hoàn của (`khoiThuong`, xem mục Mẫu Đồi Nghĩa Lĩnh). Không đắp tường, cầu, công trình một ô, đường, trang trí, loại phải sát sông. Giá đúng giá đắp nền (`raiseBuildingCost`) từ nền lúc san móng lên tới bậc ấy, cộng vào giá áp mẫu; thiếu đất đá thì báo thiếu như thường. Đắp xong ngay như san móng lúc dời, kể cả móng nhà đang chờ thợ.
- Test (`sapxep.test.ts`) canh các việc sau:
  - ở mọi cấp Điện, mẫu nằm trọn trong vùng đã khai phá, không chồng nhau, không lấn sông, bến sát sông, lũy/đê/thành/bẫy/chòi không quá số tối đa;
  - ở mọi cấp Điện mẫu mở được, mỗi loại đủ đúng số tối đa;
  - lũy, đê, bẫy chạy theo bìa đất ở từng cấp;
  - áp mẫu giữ cấp và người làm, trả đúng giá;
  - mẫu Đê bao và Cổ Loa giữ được lũ bậc 3 ở Điện 5–8;
  - mẫu Cổ Loa cho đủ 3 vòng thành ở Điện 5–8, vòng ngoài một cỡ ở mọi cấp Điện;
  - nâng Điện rồi áp lại: lũy ra bìa mới, công trình giữ cấp;
  - đổi từ mẫu Phong Châu sang Cổ Loa vẫn xếp được.

### Mẫu kinh đô: khung đường, xếp đủ theo cấp (chủ dự án yêu cầu; chủ dự án đã duyệt khung từng mẫu và giới hạn đường)

Chủ dự án yêu cầu: bố trí lại các mẫu cho hợp lý; đường vuông góc, không đặt đường xéo; công trình nào cũng bắt buộc có đường nối; không cần cân bằng sản lượng (chỉ nhắc khi người chơi đặt công trình); mẫu theo từng cấp, tính xem đặt đủ mọi công trình của cấp ấy thì đất cấp ấy có đủ không, không đủ thì đề xuất nới.

**Cách dựng** (`src/game/mau.ts`, thay cách chấm chỗ cũ có lối đi một ô):
- Dựng **khung đường trước**, mọi đường là đoạn thẳng theo hàng hay cột:
  - đường quanh Điện (vòng vuông sát bốn mặt Điện), nối dài bốn mặt ra tới sông (Phong Châu) hay tới đường chân đê;
  - các **phố chữ L** ôm Điện phía rừng: mỗi phố một hàng và một cột, đối xứng qua đường chéo, chạy ra tới sông hay đường chân đê. Giữa hai phố là một **dải lô** sâu tới 8 ô: nhà sâu 3–4 ô xếp sát mép phố hai bên, nhà 8×8 (doanh trại, Hồ Kim Quy, Đền Rồng Tiên) giáp cả hai phố;
  - Phong Châu: phố ngay trong lũy, hai trục giữa Điện ra cổng lũy. Đê bao, Cổ Loa: đường chân đê ngay trong đê (người gánh từ bến ngoài đê qua đê vào đường này), phố bìa rừng ngay trong hàng bẫy;
  - Cổ Loa: (trước khi thành cách nhà 2 ô) trong mỗi khu giữa hai vòng thành một phố (khu dày 5 ô: một dãy nhà và một phố; 9 ô: hai dãy nhà, phố giữa), đoạn trục nối cổng với phố trong khu; nay khe 2 ô hai bên thành trong vòng ngoài là đường, nhà giáp khe, rồi cả trong vòng ngoài lát gạch. Ngoài vòng ngoài một phố sát chân thành (cổng ngoài mở ra phố này). Cổng trên vòng ngoài (ụ nỏ né cổng): hai cổng ở trục giữa Điện, đủ bốn cổng thì thêm một cặp giữa trục và phía sông (trước: hai cổng trên vòng giữa).
- Rồi **xếp công trình**: chỗ nào cũng phải giáp đường ở ít nhất một ô cạnh móng (bến, làng chài ngoài đê: giáp đê có đường ngay sau). Nhà xếp thành dãy dọc phố (thưởng điểm mỗi ô viền là đường, tường), **giữa hai nhà chừa hẻm một ô** (chủ dự án chốt, cho kinh đô thoáng, dễ bấm): hai công trình nhiều ô kề cạnh nhau bị phạt nặng (`HEM`), kề góc chéo thì được; ruộng lúa, ruộng nếp, vườn liền bờ nhau không tính (`canHem` ở `defs.ts`). Đất mẫu đo cho dãy nhà khít, nên chỗ nào không đủ đất chừa hẻm thì mẫu nhẹ tay dần rồi mới xếp khít như cũ (`HEM_BAC`): Phong Châu, Đê bao từ Điện 4 chừa hẻm giữa mọi nhà; Cổ Loa còn vài cặp sát vì vòng thành, riêng Cổ Loa Điện 7 và Cổ Loa giữ sông Điện 6 vẫn xếp khít. Kinh đô máy Đấu thành giữ cách xếp khít cũ (cân bằng sao không đổi; nay chụp cố định, xem mục Mẫu kinh đô: mẫu tự nhận công trình). Tự đặt tay sát cạnh nhà khác vẫn được, bóng móng tô vàng và nhắc chừa hẻm (`satNha` ở `game.ts`). Vẫn chấm chỗ theo khu như cũ (gần Điện, dọc sông, trên đồi, quanh doanh trại, trên trục chéo, số vòng thành); vẫn xếp từng cặp đối xứng qua đường chéo.
- **Kho rải ra** quanh Điện, cách nhau chừng 14 ô trở lên (người gánh khắp nơi có kho gần; giặc phá một kho xong phải đi xa mới tới kho sau). Đo Đấu thành: kho xếp sát nhau thì nửa quân phá liền mạch kho rồi Điện.
- Chòi canh xếp sau cùng vào kẽ trống gần chỗ định (trong lũy, trong đê, bìa rừng), không ra ngoài lũy. Bẫy chông ở hàng ngoài cùng như cũ.
- **Tỉa đường**: bỏ ô đường cụt không ai dùng, bỏ đoạn đường thẳng (từ 3 ô) giữa hai ngã ba mà hai bên không có nhà, không có tường, nếu mọi công trình vẫn nối về Điện, kho. Đường chỉ bị cắt ở ngã ba hay đầu mút nên vẫn thẳng.
- Mỗi mẫu thử vài cách chia dải lô (dải 8 ô từ phía Điện ra trước: lõi kinh đô dày, dải mỏng ra phía rừng; rồi từ phía rừng vào, chia đều, ít phố nhất); lấy cách đầu tiên xếp đủ mọi công trình. (Trước khi thành cách nhà 2 ô, Cổ Loa còn thử vài cỡ vòng thành trong số đoạn thành tối đa, Điện 5–6 vòng trong ôm sát Điện.)
- Cổ Loa, sân trước cổng Điện (chủ dự án chọn, khi bậc tam cấp Điện chỉ xuống được một rãnh hẹp sát chân thành): bản trước có `SAN_DIEN`, từ Điện 7 vòng trong ôm sát mặt sau Điện, lùi ra hai ô ở mặt trước và mặt đông; kinh đô máy Đấu thành giữ vòng cũ (`Variant.cu`). Từ khi thành cách nhà 2 ô (mục Mẫu Cổ Loa: thành cách nhà 2 ô, lát gạch trong thành), vòng trong cách Điện 2 ô cả bốn mặt ở mọi cấp Điện từ 5, nên trước cổng Điện luôn có sân 2 ô (lát gạch) cho bậc tam cấp; không còn `SAN_DIEN`, `Variant.cu` (kinh đô máy Đấu thành đã chụp cố định, `kinhDoMay.ts`).
- Đường của mẫu (`mauDuong`) để riêng, không ở `mauSlots`: kinh đô máy Đấu thành không có đường (trận bỏ qua đường).

**Áp mẫu**: trải đường đất (2 vỏ ốc một ô; trong vòng ngoài Cổ Loa lát gạch) lên ô đường của mẫu còn trống trên đất đã mở, xong ngay, gần Điện trước, tới giới hạn đường; ô đường đang có (loại nào cũng được) nằm đúng đường mẫu thì giữ; công trình không có chỗ trong mẫu không được đứng đè lên đường mẫu (vướng thì dời, đồ trang trí vướng thì dỡ). Bản đồ thu nhỏ của thẻ Mẫu kinh đô vẽ cả đường.

**Không cân bằng sản lượng trong mẫu**: bỏ test "mẫu trung bình từ 88%". Lúc người chơi đặt, dời công trình, thanh dưới nhắc "🧺 Gánh về: N%" như cũ, thêm "🛤️ Chưa giáp đường" khi công trình nhiều ô chưa có ô đường nào sát cạnh móng (`giapDuong` ở `vanChuyen.ts`; chỉ nhắc, không chặn).

**Đất từng cấp có đủ không** (đo bằng `veMau(id, cấp, cạnh)`: xếp đủ số tối đa mỗi loại ở cấp ấy, mọi công trình giáp đường). Cạnh khung nhỏ nhất xếp đủ, so với khung cũ (`AREA`: 25, 30, 30, 35, 40, 45, 45, 50, 50, 50):

| Cấp Điện | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Khung cũ | 25 | 30 | 30 | 35 | 40 | 45 | 45 | 50 | 50 | 50 |
| Phong Châu cần | 25 | 30 | 30 | 30 | 40 | 40 | 40 | 40 | 40 | 40 |
| Đê bao cần | | | | | 35 | 40 | 40 | 40 | 40 | 45 |
| Cổ Loa cần | | | | | **45** | 45 | 45 | 45 | 50 | 50 |
| Cổ Loa giữ sông cần | | | | | **45** | 45 | **50** | 50 | 50 | 50 |

- Đủ đất ở mọi cấp, trừ ba chỗ in đậm: **Cổ Loa Điện 5 cần 45** (khung cũ 40), **Cổ Loa giữ sông Điện 5 cần 45** (40) và **Điện 7 cần 50** (45). Cổ Loa tốn đất vì ba vòng thành và nhà 8×8 phải ở ngoài vòng ngoài.
- Đề xuất (chủ dự án đã duyệt): khung dựng mẫu theo từng mẫu (`MAU_KHUNG` ở `mau.ts`), giữ khung cũ ở mọi chỗ đủ, nới đúng ba chỗ trên. Đất trong game không khóa theo cấp (phát khoảnh nào cũng được), nên nới khung chỉ có nghĩa là mẫu cần phát thêm khoảnh rừng: chỗ của mẫu trong rừng chưa phát thì bỏ qua như trước, bảng mẫu ghi số khoảnh còn thiếu. Lưới bên này sông tối đa 50 ô, mẫu nào cũng vừa ở Điện 10.
- Số đường của mẫu nhiều đường nhất ở mỗi cấp: 80, 121, 122, 196, 308, 317, 427, 427, 435, 433 ô. Giới hạn đường cũ thiếu từ Điện 4, nên **nới `ROAD_LIMIT`** (chủ dự án đã duyệt) lên 90, 130, 140, 220, 320, 330, 470, 470, 480, 480 (dư chừng một phần mười cho đường tự trải). Đường đất 2 vỏ ốc một ô, nên trải đủ đường mẫu Điện 10 chừng 900 vỏ ốc.
- **Đấu thành**: kinh đô máy dựng từ mẫu nên đổi theo; đo lại cân bằng (Điện 5, 7, 8) vẫn đạt chuẩn, không đổi số của Đấu thành. Trận đo tốc độ máy chủ (`tatDinh.test.ts`) đổi hạt giống để trận vẫn đủ 3 phút.
- Test (`sapxep.test.ts`): mọi mẫu, mọi cấp: công trình nhiều ô giáp đường, đường nối về Điện, kho qua cổng, qua đê; không có hai ô đường chéo góc mà không có ô đường chung cạnh; không ô đường lẻ; không đè chỗ; trong giới hạn đường. Áp mẫu trải đủ đường mẫu trên đất đã mở, giữ đường đang có, áp lần hai không còn gì. `vanChuyen.test.ts`: có đường mẫu thì công trình làm ra hàng nào cũng có lối gánh, không kém hơn khi không có đường; nhắc chưa giáp đường.

### Mẫu kinh đô: mẫu tự nhận công trình, khung tự nới (chủ dự án yêu cầu; cách làm tự chọn, chủ dự án có thể đổi)

Chủ dự án hỏi: mẫu sẵn có cách nào thay đổi linh hoạt hơn, chứ mỗi lần có thay đổi đều phải làm lại mẫu. Chủ dự án chọn cách "mẫu tự nhận công trình" (trong ba cách đề xuất: nút giữ nhà đang có, mẫu lớn dần theo cấp, mẫu tự nhận công trình).

- **Khai báo khu ở công trình** (`BuildingDef.mau`, kiểu `MauKhu` ở `defs.ts`): mỗi loại công trình nhiều ô ghi một lần nó đứng ở khu nào trong mẫu (`khu`: gần Điện, dọc sông, kho rải quanh Điện, trên đồi phía rừng, trên trục chéo về góc rừng, quanh doanh trại, quanh bếp), ở trong mấy vòng thành Cổ Loa (`vong`), và mẫu chừa chỗ từ cấp Điện nào (`tu`). `mau: false` là mẫu không chừa chỗ (cầu, đồn biên bên kia sông). Công trình một ô (tường, bẫy, chòi canh) mẫu tự lo như cũ.
- **Mẫu tự xếp loại chưa có trong công thức** (`jobsOf` ở `mau.ts`): công thức mỗi mẫu (`RECIPES`) giữ nguyên thứ tự và cách chấm chỗ đã duyệt cho các loại nó nhắc; loại nào có khai báo mà công thức chưa nhắc thì mẫu tự xếp sau cùng, nhà to trước, theo khu khai báo (mẫu Cổ Loa: trong đúng số vòng thành). Lúc ấy đất đã gần kín, nên điểm khu nhân 0,25 (`TU_XEP`) cho chừa hẻm nặng hơn đứng sát khu. Thêm công trình nhiều ô mới chỉ cần khai báo `mau` ở `defs.ts`; muốn chỗ riêng ở một mẫu thì mới thêm vào công thức mẫu ấy.
- Nhờ vậy mẫu nào cũng có chỗ cho mọi công trình dựng được. Trước đây Phong Châu, Đê bao, Nghĩa Lĩnh thiếu chỗ trại nỏ, Hồ Kim Quy, đền Cổ Loa, Đền Cuông, Đền Hát Môn, Đền Rồng Tiên (Phong Châu thiếu cả đền Tản Viên); Cổ Loa thiếu trại nỏ, ba đền chương 4, 5 (áp mẫu thì các công trình ấy bị dời ra chỗ trống gần nhất). Khai báo từ cấp Điện (cấp người chơi thường có lúc mở): đền Tản Viên 6; Hồ Kim Quy, đền Cổ Loa, trại nỏ, Đền Cuông 8; Đền Hát Môn, Đền Rồng Tiên 10; nhà thuốc nam 4. Hồ Kim Quy, đền Cổ Loa từ Điện 8 chứ không từ 7 vì đất Điện 7 (khung 45) thêm hai nhà ấy thì Đê bao, Nghĩa Lĩnh, Phong Châu phải xếp sát nhà, mất hẻm.
- **Khung tự nới** (`khungThu`, `nhomKhung`): `MAU_KHUNG` thành khung thử trước; ở cấp Điện mẫu dùng được trong game mà khung ấy không xếp đủ, mẫu nới thêm từng khoảnh tới hết đất bên này sông (cạnh 52). Khung cần cùng chừng ấy khoảnh (50 và 52) thì thử đủ ở một mức chừa hẻm rồi mới nhẹ tay hẻm. Khung đã dựng ghi ở `MauVe.side`; `frameStart`, `frameKhoanh`, bản đồ thu nhỏ, đắp bậc Nghĩa Lĩnh đọc theo đó. Nên đổi cỡ móng hay số tối đa không phải sửa bảng khung. Đo ngay khi làm: thêm các loại trên mà mọi mẫu vẫn vừa khung cũ (chỉ Nghĩa Lĩnh Điện 9 dùng 52 cho đỡ sát nhà).
- Chừa hẻm sau khi thêm: Phong Châu, Đê bao từ Điện 4 vẫn không cặp nhà nào sát; Nghĩa Lĩnh Điện 9 còn 1 cặp sát, Điện 10 còn 3; Cổ Loa Điện 10 còn 4 (trước 2).
- **Kinh đô máy Đấu thành chụp cố định** (`kinhDoMay.ts`, dữ liệu ở `kinhDoMayMa.ts`): trước đây dựng thẳng từ mẫu mỗi lần gọi nên sửa mẫu là đổi cân bằng Đấu thành và luật máy chủ. Nay chỗ từng công trình chụp sẵn (y hệt bản cũ), sửa mẫu không đổi kinh đô máy, luật máy chủ cũng không còn kéo theo `mau.ts` (nhẹ đi chừng 40 KB). Muốn kinh đô máy theo mẫu mới thì chạy `node scripts/kinh-do-may.mjs` rồi đo lại cân bằng Đấu thành.
- Test (`sapxep.test.ts`): công trình nhiều ô nào dựng được (trừ đường, đồ trang trí) cũng khai báo `mau`; ở mọi cấp Điện mẫu dùng được, mẫu nào cũng đủ chỗ cho số tối đa của mọi loại có khai báo; tăng số tối đa thì khung tự nới mà vẫn xếp đủ. `dauThanh.test.ts`: mã kinh đô máy giải ra rồi mã lại y hệt, công trình không chồng nhau, nằm trên đất đã mở.

### Mẫu Cổ Loa: thành cách nhà 2 ô, lát gạch trong thành (chủ dự án yêu cầu; chủ dự án đã duyệt nới giới hạn thành và đường; bố cục vòng thành tự chọn, chủ dự án có thể đổi)

Chủ dự án yêu cầu: các mẫu có thành bao quanh chỉnh thành rời xa công trình khoảng 2 ô; toàn bộ các ô trong thành đều đặt gạch.

- Áp dụng cho hai mẫu có thành bao quanh: Thành Cổ Loa, Cổ Loa giữ sông (đường gạch mở ở chương 3, cùng lúc mẫu Cổ Loa). Phong Châu (lũy tre), Đê bao, Nghĩa Lĩnh (đê) không đổi.
- **Sân trước cổng Điện**: vòng trong cách Điện 2 ô cả bốn mặt, nên bậc tam cấp Điện có sân 2 ô lát gạch (thay `SAN_DIEN` của bản trước).
- **Khe 2 ô** (`KHE_THANH` ở `mau.ts`): trong vòng thành ngoài, giữa mọi đoạn thành (cả cổng) và mọi công trình nhiều ô (cả Điện) có ít nhất 2 ô trống, tám hướng (`Draft.kheThanh`). Ngoài vòng ngoài cách 1 ô (phố sát chân thành, `KHE_NGOAI`): cách 2 ô thì không còn đất cho nhà 8×8 ngoài thành.
- **Lát gạch** (`Draft.latGach`): mọi ô trong vòng thành ngoài chưa có công trình, tường thì là đường gạch của mẫu (`MauVe.duong` có `gach`). Áp mẫu lát gạch các ô ấy (`duongGach`, 8 đất đá, 6 vỏ ốc một ô; `MauPlan.duong` ghi loại từng ô); ô đường loại khác đang nằm trong thành thì dỡ đi, lát lại bằng gạch; ngoài thành vẫn trải đường đất. Bản đồ thu nhỏ tô ô gạch màu gạch. Ô gạch nằm trên sườn giữa hai bậc đất tô màu gạch xen nhau (trước chỉ màu vữa xám, nhìn không ra gạch). Chỗ chừa cho công trình chưa mở (đền Cổ Loa, bếp gói bánh…) để cỏ, không lát: dựng sau khỏi dỡ gạch.
- **Bố cục vòng thành mới** (tự chọn, vì thành cách nhà 2 ô thì ba vòng như cũ cần 292 đoạn và đẩy vòng ngoài ra sát bìa bản đồ, không còn chỗ cho doanh trại, Hồ Kim Quy 8×8 ngoài thành trên đất phát được): vòng trong cách Điện 2 ô (sân gạch quanh Điện), vòng giữa đứng sát vòng trong (thành hai lớp quanh Điện); phía rừng một khu nhà dày 8 ô giữa vòng giữa và vòng ngoài (khe 2 ô, một dãy nhà tới 4×4, khe 2 ô); phía sông ba vòng sát nhau. Nhà sàn, kho, bếp, lò rèn, vườn, chuồng lợn, thợ hồ, đền Cổ Loa, nhà thuốc xếp vào khu ấy, hết chỗ thì ra ngoài thành (`MauKhu.vong` chỉ còn 0, 1). Vòng ngoài một cỡ ở mọi cấp Điện: lên cấp rồi áp lại không phải đắp lại thành.
- **Cổng**: bốn cổng trên vòng ngoài (mặt bắc, mặt tây: ở trục giữa Điện, và đủ bốn cổng thì thêm một cặp giữa trục và phía sông); ụ nỏ né cổng. Vòng trong, vòng giữa không có cổng (Điện vẫn kín như cũ).
- **Chòi canh**: rải ở mặt bắc, mặt tây gần bìa rừng (phía sông thành đứng sát đường chân đê, không còn chỗ ngay trong đê); Điện cao nhà kín dải bìa rừng thì chòi còn thiếu đặt vào ô trống ngoài vòng ngoài xa các chòi đã có nhất. Cổ Loa giữ sông: hai chỗ lầu nỏ phía sông ngay ngoài góc vòng ngoài, dành trước khi xếp nhà, cách sông 6 ô nên vẫn bắn tới thuyền giặc; chỗ thứ ba ở góc bắc tây.
- **Giới hạn** (chủ dự án đã duyệt nới; số theo nhu cầu của bố cục gọn này, nhỏ hơn số đề xuất lúc đầu 300–330 thành, 1000 đường):
  - Thành Cổ Loa: 240 tới Điện 8, rồi 250, 260 (trước 220 tới Điện 5, rồi 230, 240, 240, 250, 260). Ba vòng cần 236 đoạn.
  - Đường (`ROAD_LIMIT`, bốn loại chung): 90, 130, 140, 220, 620, 700, 700, 700, 720, 720 (trước 320, 330, 470, 470, 480, 480 từ Điện 5). Mẫu Cổ Loa cần 555 ô ở Điện 5, tới 654 ở Điện 10 (chừng 320–340 ô gạch), dư chừng một phần mười cho đường tự trải.
- **Đất**: Cổ Loa, Cổ Loa giữ sông cần khung 45 ở Điện 5, 50 từ Điện 6 (trước 45 tới Điện 7), Điện 10 cần 52 (khoảnh bìa ngoài cùng không phát được, nên vài bẫy chông, chòi canh ở mép ấy không dựng). Kinh đô máy Đấu thành chụp cố định nên không đổi.
- Test (`sapxep.test.ts`): mẫu Cổ Loa, Cổ Loa giữ sông ở mọi cấp dùng được: nhà trong vòng ngoài cách thành ≥ 2 ô, ngoài vòng ngoài ≥ 1 ô; mọi ô trống trong vòng ngoài là đường gạch, ngoài thành không có ô gạch; số thành, số đường trong giới hạn; áp mẫu lát gạch trong thành, lát lại ô đường đá trong thành bằng gạch, ngoài thành đường đất. `congThanh.test.ts`: cổng Cổ Loa trên vòng ngoài.

## Kho cất công trình (chủ dự án yêu cầu; luật tự chọn, chủ dự án có thể đổi; bản lưu 37)

Chủ dự án yêu cầu: tạo thêm kho để cất các công trình dư thừa không sử dụng.

- **Là kho ảo, không phải công trình trên bản đồ** (`khoCat.ts`, `GameState.khoCat`): cất công trình thì nó rời kinh đô, giữ nguyên cấp, hư hỏng, hướng xoay; người làm về rảnh, ruộng mất phù sa đã bồi (như dời). Đồ cất không làm ra gì, không chiếm ô, không bị giặc đánh, nhưng **vẫn tính vào số tối đa** (`usedOf`; lầu nỏ cất tính hai chòi canh), nên cất rồi không dựng thêm quá số ấy được.
- **Cất được**: công trình không dỡ được, trừ Điện, doanh trại (tướng, quân giữ kinh đô, lịch giặc tới dựa vào nó), đồn biên (lính đóng), nhà làng bên kia sông. Tường, bẫy, cổng, đường, đồ trang trí dỡ được nên không cần cất; cầu không cất. Không cất lúc có giặc hay công trình đang có thợ nâng.
- **Cất không tốn gì; đặt lại tốn như dời** (10% giá dựng), xong ngay, không cần thợ; chỗ đặt như dựng mới (trong đất đã mở, không chồng, bến sát sông...), không đặt lúc có giặc.
- **Áp mẫu**: đồ đang cất cùng loại được đặt vào chỗ trống còn lại của mẫu (gần Điện trước) trước khi dựng mới, giữ cấp, tốn như dời (`MauPlan.layRa`). Công trình **thừa thật** so với mẫu (bên này sông nhiều hơn số chỗ của loại ấy trong cả mẫu, kể cả chỗ còn trong rừng chưa phát; hay loại mẫu chưa chừa chỗ ở cấp Điện ấy) mà vướng chỗ, đường của mẫu thì cất vào kho (`MauPlan.cat`), cho kinh đô gọn đúng mẫu. Công trình có chỗ trong mẫu mà chỗ ấy còn trong rừng chưa phát thì không cất (cất thì mất sản lượng), dời tới chỗ trống gần nhất như cũ: đo ở kinh đô người chơi mô phỏng lúc lên Điện 5 (25 khoảnh), cất cả chỗ ấy thì áp Phong Châu sẽ cất 8 ruộng, bãi đá, xưởng mộc, nhà thợ hồ; thẻ Mẫu kinh đô có nút bật tắt **📦 Cất công trình thừa** (mặc định bật, nhớ trong lúc chơi, không lưu), tắt thì dời tới chỗ trống gần nhất như cũ. Không còn chỗ trống nào thì cất luôn thay vì báo không áp được (trừ loại không cất được).
- **Giao diện**: vòng nút quanh công trình cất được có nút **Cất** (rương đồng) với thẻ xác nhận; bảng công trình có nút 📦 Cất vào kho. Bảng Xây dựng có thẻ **Kho cất (số)** khi kho có đồ: đồ gộp theo loại, cấp, lành hay hư; nút 📦 Đặt lại vào chế độ đặt như dời (bóng công trình, nút Xoay, nút Đặt ở đây). Việc mẫu sẽ làm ghi thêm "lấy N công trình từ kho cất", "cất N công trình thừa vào kho".
- **Bản lưu 37**: thêm `khoCat` (bản cũ thì kho trống). Kiểm mỗi món là công trình hợp lệ, loại cất được, mã không trùng công trình nào trong kinh đô hay trong kho.
- Test: `khoCat.test.ts` (cất, đặt lại, số tối đa, áp mẫu lấy đồ cất và cất công trình thừa, bản lưu).

## Đường đi và đồ trang trí (chủ dự án yêu cầu, đã làm)

Chủ dự án muốn thêm vật liệu trải đường (đất, đá...) và đồ trang trí (cây đa, giếng nước, ao làng, hoa, cỏ...) vào phần xây dựng. Các con số và luật dưới đây là tự chọn, chủ dự án có thể đổi.

**Bảng Xây dựng** có bốn thẻ chọn ở đầu bảng: Công trình, Đường đi, Trang trí, Mẫu kinh đô (xem mục Mẫu kinh đô). Mỗi lần chỉ hiện một nhóm, cho khỏi cuộn dài trên điện thoại; bảng nhớ thẻ đang xem.

Bảng Xây dựng bày theo kiểu trưng bày (chủ dự án chọn trong ba phương án thử, bỏ phần lật xem từng cấp): mỗi mục có ảnh vẽ từ chính mô hình công trình **cấp 1** thay cho icon. Bảng là ngăn kéo dưới đáy chia ba cột: thẻ nhóm bên trái; giữa là ảnh lớn của mục đang chọn, kèm tên, cỡ móng, số đã có, lời tả, giá và nút Xây (trải đường thì Trải đường, đồ trang trí thì Đặt); mục chưa xây được thì ghi lý do và nút mờ. Cột phải là lưới ảnh nhỏ của cả nhóm, chạm để chọn; mục chưa xây được thì ảnh xám. Lưới **chia trang** (chủ dự án yêu cầu: trước phải cuộn xuống chọn rồi cuộn lên bấm Xây): số cột, số hàng mỗi trang theo bề ngang, bề cao màn và dòng ghi chú đầu bảng (`Hud.buildGrid`); dưới lưới là nút ‹ › hai bên mép, chấm trang và "Trang 1/3". Bảng cao 300 điểm (màn thấp thì chừa dải tài nguyên phía trên). Ô trưng bày cao đúng phần bảng còn lại: ảnh lớn co theo chiều cao, lời tả cắt bớt dòng, nút Xây luôn ở đáy ô, không tràn xuống dưới mép bảng (chủ dự án báo ảnh và nút Xây bị trôi xuống). Cột phải (lưới, nút sang trang, lời tả mẫu, lời nhắc cuối bảng) cao hơn bảng thì cuộn riêng cột ấy. Thẻ Mẫu kinh đô: ảnh nhỏ vuông, cùng số cột như các thẻ khác. Mở bảng, đổi thẻ thì về trang có mục đang chọn. Công cụ (Đắp đất, Dọn trang trí) giữ icon. Bảng nhớ mục đang chọn để xây tiếp cùng loại. Ảnh vẽ sẵn từ trước và đưa kèm game (chủ dự án thấy vẽ lúc chơi hiện chậm quá), vào game là tải sẵn, mở bảng là có ảnh ngay.

**Đường đi** (`ROAD_TYPES` ở `defs.ts`): móng 1×1, chạm từng ô để trải như lũy, hay **kéo thả** (chủ dự án yêu cầu: trải từng ô mất thời gian):
- Lúc trải đường, một ngón kéo trên cảnh là vẽ dải ô thẳng từ ô đặt ngón theo trục kéo dài hơn (ngang hay dọc lưới, kéo xiên vẫn ra đường thẳng; `lineTiles` ở `map.ts`); hai ngón vẫn kéo, phóng, xoay cảnh (thêm ngón thứ hai giữa chừng thì bỏ dải đang vẽ).
- Đang kéo: ô trải được tô xanh, ô không trải được tô đỏ; dòng gợi ý ghi "Thả tay để trải n ô" kèm giá cả dải.
- Thả tay thì trải từng ô theo thứ tự (`placeLine` ở `game.ts`): ô vướng công trình, ngoài vùng đất bỏ qua; ô đã có đúng loại đường ấy bỏ qua; ô đường loại khác thì đổi vật liệu như trải đè; hết của hay đủ giới hạn thì các ô sau không trải. Báo số ô đã trải, có ô hỏng thì báo lý do của ô hỏng đầu.
- Lũy, bẫy chông, đê, thành Cổ Loa cũng kéo thả được, thêm cách kéo khung chữ nhật (xem mục Đắp cả mảng tường); đồ trang trí vẫn chạm từng ô.

| Loại | Giá mỗi ô | Mở khi |
|---|---|---|
| Đường đất nện | 🐚 2 | từ đầu |
| Đường rải sỏi | 🪨 3 | Điện cấp 2 |
| Đường lát đá | 🐚 2, 🪨 6 | Điện cấp 3 |
| Đường lát gạch (gạch nung cùng lò với ngói Cổ Loa) | 🐚 6, 🪨 8 | vào chương 3 |

- Bốn loại chung một giới hạn số ô theo cấp Điện (`ROAD_LIMIT`): 90, 130, 140, 220, 620, 700, 700, 700, 720, 720 (từ khi mẫu Cổ Loa lát gạch trong thành, xem mục Mẫu Cổ Loa: thành cách nhà 2 ô, lát gạch trong thành; trước đó 90, 130, 140, 220, 320, 330, 470, 470, 480, 480 từ khi mẫu kinh đô có khung đường, và 60, 90, 120, 160, 200, 240, 280, 280, 295, 310 trước nữa).
- Trải loại khác đè lên ô đường cũ thì đổi vật liệu, trả giá loại mới, không thêm ô (đầy giới hạn vẫn đổi được).
- Ô đường lát kín ô nên các ô liền nhau thành một lối. Mép ô không giáp ô cùng loại thì có viền: bờ đất có cỏ, viền sỏi to, bó vỉa đá, gạch dựng.

**Đồ trang trí** (`DECOR_TYPES`):

| Món | Móng | Giá | Mở khi | Số tối đa theo cấp Điện 1–8 |
|---|---|---|---|---|
| Cây đa (gốc to, rễ phụ buông, am thờ dưới gốc) | 2×2 | 🌾 80, 🐚 60 | Điện cấp 2 | 1, 1, 2, 2, 3, 3, 4, 4 |
| Giếng nước (thành đá ong, giá gàu, chum) | 1×1 | 🐚 20, 🪨 20 | Điện cấp 2 | 1, 2, 2, 3, 3, 4, 5, 5 |
| Ao làng (sen, lau sậy, cầu ao) | 3×3 | 🌾 60, 🐚 60 | Điện cấp 2 | 1, 1, 1, 2, 2, 2, 3, 3 |
| Sân trống đồng (trống đồng lớn, bốn tượng cóc, hai cột chim Lạc, hai bát lửa) | 3×3 | 🐚 200, 🪨 150, ⚒️ 30 | Điện cấp 3 | 0, 0, 1, 1, 1, 2, 2, 2 |
| Khóm hoa (dâm bụt, cúc, mười giờ) | 1×1 | 🐚 3 | từ đầu | 10, 15, 20, 25, 30, 35, 40, 40 |
| Bãi cỏ (thảm cỏ điểm hoa dại, liền nhau thành thảm) | 1×1 | 🐚 1 | từ đầu | 20, 30, 40, 50, 60, 70, 80, 80 |
| Cây cau | 1×1 | 🌾 10, 🐚 5 | từ đầu | 4, 6, 8, 10, 12, 14, 16, 16 |
| Đống rơm | 1×1 | 🌾 8 | từ đầu | 2, 4, 6, 8, 10, 12, 14, 14 |

- Món một ô chạm từng ô để đặt như đường; cây đa, ao làng đặt như công trình (chọn chỗ rồi bấm Đặt).
- Cây đa, ao làng vẽ theo móng cũ rồi phóng theo móng mới, chừa viền cỏ như công trình (`footScale`); tán đa chìa ra quá móng một chút như đa thật.
- Sân trống đồng (chủ dự án chọn) đặt như cây đa, ao làng, vẽ thẳng trên móng 3×3 (`src/render/congTrinh/sanTrong.ts`, bản vẽ ở `docs/bo-cuc-cong-trinh.md`). Giá và mốc mở là tự chọn, chủ dự án có thể đổi. Điện 9, 10 giữ hai sân.

**Luật chung** của đường và đồ trang trí (`isDecor` ở `defs.ts`):
- Để nhìn, không cho thêm tài nguyên hay sức mạnh gì. Riêng đường đi: dân gánh hàng về kho đi trên đường nhanh gấp đôi (xem mục Dân gánh hàng về kho).
- Giặc không nhắm phá, đi thẳng qua như đất trống. Lũ ngập tới đâu cũng không làm hư.
- Chiếm ô như công trình: nhà không dựng đè lên được, phải dọn đi trước. Nhà đứng cạnh đồ trang trí vẫn tính là chỗ thoáng khi gợi ý chỗ dựng.
- Dời được như công trình (10% giá dựng). Dọn đi không hoàn của, như dỡ lũy: bấm Dọn đi trong bảng của món ấy, hoặc dùng thẻ **Dọn trang trí** (🧹) trong nhóm Trang trí rồi chạm từng ô.
- Từ chương 2, đắp đất được ngay dưới ô đường hay món một ô (món nằm trên mặt đất mới); cây đa, ao làng thì đắp nền như công trình.
- Áp mẫu kinh đô: món vướng chỗ của mẫu thì dỡ đi (tính vào số dỡ đi), món không vướng thì giữ nguyên chỗ. Mẫu còn trải đường đất theo khung đường của mẫu (mục Mẫu kinh đô: khung đường).
- Bản lưu không đổi phiên bản: chỉ thêm loại công trình mới.
- Vẽ theo lô cho nhẹ máy: đường và món một ô dù nhiều tới hàng trăm vẫn chỉ vài lệnh vẽ (`src/render/decor.ts`).
- Test: `trangTri.test.ts`.

## Đắp cả mảng tường (chủ dự án yêu cầu, đã làm)

Chủ dự án muốn xây cả mảng thành thay vì đặt từng ô, và chọn cách kéo dải thẳng và khung chữ nhật.

- Lũy, bẫy chông, đê, thành Cổ Loa: một ngón kéo trên cảnh là vẽ, hai ngón vẫn kéo, phóng, xoay cảnh (như trải đường); chạm một ô vẫn đắp một ô. Cổng thành, cống đê vẫn đặt như công trình.
- Thanh dưới có nút đổi cách kéo, nhãn ghi cách đang dùng:
  - **─ Dải**: dải ô thẳng theo trục kéo dài hơn, như trải đường (`lineTiles`);
  - **▭ Khung**: viền chữ nhật từ ô đặt ngón tới ô thả tay (`rectTiles` ở `map.ts`). Đi một vòng chu vi bắt đầu từ góc đặt ngón, mỗi ô một lần, ô sau liền cạnh ô trước, ô cuối liền cạnh ô đầu: khung đắp đủ là một vòng thành kín (giặc đi tám hướng nên tường phải liền cạnh), đê kín không lọt nước. Hai góc cùng hàng hay cùng cột thì là dải thẳng.
  - Lựa chọn nhớ riêng trên từng máy, không đi theo mã lưu.
- Đang kéo: ô đắp được tô xanh, ô không đắp được tô đỏ; dòng gợi ý ghi "Thả tay để đắp thành n ô" kèm giá cả mảng. Giá và số tối đa cộng dồn theo thứ tự đắp (`planLine` ở `game.ts`), nên hết của hay đủ giới hạn giữa chừng thì phần sau tô đỏ, giá chỉ tính phần đắp được. Trải đường cũng xét như vậy.
- Thả tay thì cả mảng thành **một việc cho một tốp thợ** (`startWalls` ở `xay.ts`, xem mục Thời gian xây, tốp thợ, đố sử): ô vướng công trình, ngoài vùng đất, ô hết của hay đủ giới hạn thì bỏ qua; ô đã có đúng loại ấy bỏ qua; trả của các ô đắp được ngay, thợ đắp lần lượt theo thứ tự kéo, ô nào xong là thành tường ngay; ô chưa đắp là cọc mốc buộc cờ đỏ. Thành Cổ Loa kéo đè lên lũy thì lũy cũ vẫn đứng tới khi ô ấy xong, không hở tường lúc đang đắp. Báo số ô và lúc xong; có ô hỏng thì báo lý do của ô hỏng đầu. Hết tốp thợ rảnh thì cả dải tô đỏ, dòng gợi ý báo lúc sớm nhất có tốp rảnh. Đường đi vẫn trải xong ngay (`placeLine`).
- Bảng một đoạn lũy, đê có nút **Nâng cả đoạn liền (n ô)**: lên thành đất hay kè đá cả dải liền cùng loại cùng cấp (`wallComponent`, `planWallUpgrade`), phần đủ của, làm một việc.
- Test: `keoTuong.test.ts`, `xay.test.ts`.

## Thời gian xây, tốp thợ, đố sử (chủ dự án yêu cầu, đã làm)

Trước đây mọi công trình dựng và nâng cấp xong ngay khi đủ của. Chủ dự án muốn xây phải có thời gian hoàn thành, và đã chốt:

| Điều | Đã chốt |
|---|---|
| Thời gian | Vừa: cấp thấp vài giây tới vài phút, cấp 8–10 tới một, hai giờ, Điện 10 chừng 3 giờ |
| Nhịp | Không đố sử lần nào thì tới Điện 5 (hết chương 1) chừng 1,5 giờ chơi |
| Tốp thợ | Điện có sẵn 1 tốp; thêm **nhà thợ hồ**, mỗi nhà một tốp, nhà lên cấp thì tốp ấy làm nhanh hơn |
| Hết thợ | Báo bận, phải chờ (không có hàng chờ) |
| Lúc nâng cấp | Công trình vẫn làm việc ở cấp cũ; công trình mới dựng thì chưa làm gì tới khi xong |
| Lúc tắt game | Thợ xây tiếp **đủ tốc độ, không giới hạn** thời gian vắng |
| Xong sớm | Mỗi việc được hỏi **3 câu trắc nghiệm ngẫu nhiên** về lịch sử Việt Nam (mọi thời kỳ); mỗi câu đúng bớt 1/3 thời gian của việc ấy |
| Tường | Kéo dải thẳng hay khung chữ nhật; một lần kéo giao một tốp, đắp dần từng ô (mục Đắp cả mảng tường) |

### Việc xây và tốp thợ

- Mỗi lần dựng mới, nâng cấp hay đắp một mảng tường là một **việc**, giao cho tốp thợ rảnh nhanh nhất. Không còn tốp rảnh thì nút mờ, ghi "Các tốp thợ đều bận, xong sớm nhất sau 3:20".
- Trả của lúc bắt đầu. **Hủy xây** (bấm hai lần) thì hoàn đủ của phần chưa xong; phần đã xong giữ nguyên.
- Tiến độ đo bằng công đã làm (`lam`, ms ở tốc độ 1), cộng theo thời gian trôi nhân tốc độ tốp, cả lúc mở game lẫn lúc vắng. Không theo đồng hồ chơi, vì đồng hồ chơi đứng yên lúc vắng.
- Lúc vắng: thợ xây tiếp đủ tốc độ, bao lâu cũng được; sản xuất vẫn chỉ tính 8 giờ đầu ở nửa sức. Quãng vắng chia khúc theo lúc từng phần việc xong, nên công trình xong giữa chừng làm ra từ lúc xong. Bảng báo lúc vắng ghi số phần việc đã xong. Vì vậy chỉnh đồng hồ điện thoại tới trước là xong hết việc; game chơi một mình, không kiếm tiền, nên chấp nhận.
- Công trình **đang dựng mới** nằm trong việc, chưa vào kinh đô:
  - chiếm ô, tính vào số tối đa;
  - không làm ra gì, không cho sức chứa, chỗ ở, chỗ quân, không tính nhiệm vụ, không gọi thuyền buôn hay giặc;
  - giặc không nhắm, đi qua được; lũ không làm hư.
- Công trình **đang nâng** vẫn làm việc ở cấp cũ, xong thì lên cấp. Không nâng chồng, không dỡ, không ghép lầu nỏ, không gắn ụ nỏ khi đang có việc. Điện đang nâng thì mọi giới hạn vẫn theo cấp cũ tới khi xong.
- Dời, xoay, sửa công trình đang nâng vẫn được. Dỡ thì phải hủy việc trước.
- Giữ **xong ngay**: đường đi, đồ trang trí, sửa chữa, đắp đất, đắp nền, dời, xoay, ghép lầu nỏ, gắn ụ nỏ, nhà làng bản làng.
- Áp mẫu kinh đô: dời ngay như cũ; phần dựng thêm giao cả cho một tốp, làm lần lượt (nhà gần Điện trước, rồi tường, rồi các đoạn đổi loại). Đoạn tường mẫu dỡ đi mà trùng chỗ tường mới thì giữ lại tới khi đắp xong, để khỏi hở thành. Đường gánh hàng mẫu trải thêm xong ngay, không cần tốp.

### Nhà thợ hồ

- Móng 3×3, 10 cấp (không vượt cấp Điện), tối đa 1, 1, 2, 2, 3, 3, 3, 4, 4, 4 nhà ở Điện 1–10. Giá rẻ, quanh giá nhà sàn. Không dỡ được. Có trong bảng Xây dựng; Lạc hầu gợi ý một lần. Không thêm nhiệm vụ.
- Tốc độ tốp theo cấp nhà (`THO_TOC`): 1; 1,1; 1,2; 1,3; 1,45; 1,6; 1,75; 1,9; 2,05; 2,25. Tốp của Điện tốc độ 1.
- Nhà đang dựng thì chưa có tốp. Nhà đang nâng vẫn có tốp ở tốc độ cũ, và tốp của chính nhà ấy làm việc nâng được.
- Dáng theo bản vẽ ở `docs/bo-cuc-cong-trinh.md`: lán thợ, chồng gạch mộc, sân đóng gạch, đống đất sét, cọc dây căng mốc; cấp 2 hố nhào đất, cấp 3 đầm nện, cấp 5 lò nung ngói.

### Thời gian (`defs.ts`)

| Cấp đích | 1 (dựng) | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Công trình thường (`XAY_MS`) | 15 giây | 30 giây | 1 phút | 2 phút | 4 phút | 8 phút | 15 phút | 30 phút | 50 phút | 80 phút |
| Điện (`XAY_RIENG.dien`) | — | 1 phút | 3 phút | 6 phút | 12 phút | 25 phút | 45 phút | 75 phút | 2 giờ | 3 giờ |

- Hệ số theo loại (`XAY_HE_SO`): chòi canh 0,5; kho 0,8; doanh trại 1,2; nhà thợ hồ 0,6.
- Bảng riêng (`XAY_RIENG`): Đền Phù Đổng 5 phút, Đền Tản Viên 10, Đền Cổ Loa 15, Hồ Kim Quy 15, Đền Cuông 20, Đền Hát Môn 25 phút; trại giáo, trại cung 30 giây, chuồng voi 1 phút, trại nỏ 5 phút; bốn công trình làm bánh 2, 4, 8 phút; cổng thành 5, 15, 30 phút; cống đê 2 phút; cầu 5, 15, 30 phút; đồn biên 5 phút; bến thuyền khơi 20, 40, 80 phút; lầu nỏ lên cấp 2, 3 mất 50, 80 phút.
- Tường tính theo ô (`XAY_O_MS`): lũy 1,5 giây, lên thành đất 4 giây; bẫy chông 2 giây; đê 3 giây, lên kè đá 5 giây; thành Cổ Loa 8 giây.
- Thời gian thật bằng thời gian gốc chia tốc độ tốp. Bảng Xây dựng, nút nâng cấp, dòng gợi ý kéo tường ghi ⏱ theo tốp rảnh nhanh nhất.

### Đố sử

- Mỗi việc có 3 lượt hỏi (nút 📜 Đố sử trong bảng công trình đang xây và bảng Thợ hồ). Lạc hầu bốc một câu ngẫu nhiên, tránh 40 câu vừa hỏi gần đây (`daHoi`). Câu đang hỏi lưu vào việc (`cau`), nên đóng hộp thoại mở lại (hay nạp lại game) vẫn là câu cũ; thứ tự bốn đáp án suy ra từ mã việc và lượt hỏi (`thuTu` ở `ui/xay.ts`).
- Trả lời đúng thì việc xong sớm một phần ba tổng thời gian: đúng cả ba là xong ngay. Sai thì mất lượt ấy. Trả lời xong thì tô đúng sai, Lạc hầu giảng đáp án, có nút Câu tiếp khi còn lượt.
- Ngân hàng 137 câu ở `src/text/cauDo.ts`, chia 13 thời kỳ: Văn Lang, Âu Lạc; Bắc thuộc và các cuộc khởi nghĩa; Ngô, Đinh, Tiền Lê; Lý; Trần, Hồ; Lam Sơn, nhà Lê; Mạc, Trịnh, Nguyễn; Tây Sơn; Nguyễn; cận đại; hiện đại; văn hóa; biển đảo. Chỉ lấy sự kiện đã rõ; truyền thuyết thì ghi "theo truyền thuyết". Mã câu nằm trong bản lưu: không đổi, không dùng lại mã đã bỏ.

### Giao diện, hình

- Ô 🔨 dưới dải tài nguyên ghi tốp rảnh trên tổng (hết tốp rảnh thì đổi màu, ghi lúc sớm nhất có tốp rảnh); chạm mở bảng Thợ hồ: các tốp, việc đang làm, còn bao lâu, Xem, Đố sử, Hủy xây. Dòng tin có tin việc xong sớm nhất.
- Bảng công trình đang dựng hay đang nâng có khối việc: thanh tiến độ, "Còn 12:34" (đếm ngược thay tại chỗ, bảng không dựng lại), tốp nào làm, Đố sử, Hủy xây. Chạm chỗ đang dựng thì mở bảng công trình chờ dựng.
- Trên cảnh: công trình đang dựng có giàn giáo tre, hai thợ, mô hình cấp 1 mọc dần theo tiến độ; công trình đang nâng có giàn giáo quanh mô hình cấp cũ; ô tường đang đắp có cọc mốc buộc cờ đỏ căng dây; nhãn ⏳ đếm giờ nổi trên chỗ mỗi tốp đang làm. Xong việc thì báo "Đã dựng xong ...".

### Nhịp đo được (`balance.test.ts`, không tính thưởng phó bản)

| Số câu đúng mỗi việc | Điện 2 | Điện 3 | Điện 4 | Điện 5 | Vào ch. 2 tới Điện 6 | Vào ch. 3 tới Điện 7 | Vào ch. 4 tới Điện 8 | Hết truyện tới Điện 9 | Điện 9 tới Điện 10 |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 7,4 | 25,1 | 49,5 | 82,4 | 28,9 | 56,8 | 94,7 | 90,2 | 114,4 |
| 1 | 6,8 | 26,5 | 47,0 | 78,2 | 24,2 | 47,8 | 71,8 | 83,9 | 76,9 |
| 2 | 6,4 | 25,2 | 44,9 | 73,8 | 20,1 | 41,3 | 56,1 | 64,4 | 38,7 |
| 3 | 4,7 | 21,7 | 41,8 | 66,8 | 16,1 | 34,7 | 45,6 | 44,2 | 58,3 |

- Số phút. Đố đúng hết (3 câu) thì nhịp như trước khi có thời gian xây; `balance.test.ts` canh cả hai đầu: không đố sử (Điện 5 trong 75–100 phút, Điện 6, 7, 8 trong 22–40, 45–70, 80–110 phút sau khi vào chương, Điện 9, 10 trong 75–105, 95–130 phút) và đố đúng hết (mốc cũ).
- Người chơi mô phỏng (`moPhong.ts`) giao việc cho tốp rảnh, dựng nhà thợ hồ khi còn phải chờ thợ, đố đúng `dung` câu mỗi việc. Báo cáo kinh tế (`kinhTe.ts`) ghi tốp thợ lúc cuối mỗi giai đoạn và tốp thợ bận bao nhiêu phần trăm thời gian.

### Code

- Luật: `xay.ts` (việc, tốp thợ, bắt đầu, hủy, tiến độ, đố sử), `game.ts` (`tick`, `applyOffline`, `occupancy`, `usedOf`, `pendingAt`, `occupant`), `mau.ts` (`startMau`), `save.ts` (bản lưu 25: `state.xay = { viec, nextId, daHoi, seq }`; nạp thì bỏ việc trỏ tới công trình không còn). Test: `xay.test.ts`, `cauDo.test.ts`, `keoTuong.test.ts`.
- Giao diện: `ui/xay.ts` (khối việc, bảng Thợ hồ, đếm ngược `fillXay`, nhãn nổi `XayLabels`, hộp thoại đố sử), `hud.ts`, `main.ts` (theo dõi `xay.seq` để vẽ lại và báo xong).
- Hình: `makeScaffold`, `buildWallSites` (`models.ts`), `syncSites`, `growView` (`world.ts`), nhà thợ hồ `congTrinh/thoHo.ts`.
- Chụp thử: `node scripts/chup.mjs xay` (ba tốp thợ đang làm). `window.__debug.xongHet()` cho mọi tốp xong việc.

## Kế hoạch chương 4: Mị Châu, Trọng Thủy (chủ dự án đã duyệt, đã làm)

Chủ dự án đã chốt hướng qua một buổi hỏi đáp 26 câu. Ở nhiều câu, chủ dự án nhờ tìm hiểu các game cùng thể loại rồi đề xuất theo đó. Chỉ học cơ chế, còn luật chơi, nội dung và hình ảnh vẫn là của riêng game này:
- **Clash of Clans**: làng không rộng thêm, mỗi lần mở cấp Tòa thị chính mới thì thêm cấp cho công trình cũ. Hai công trình phòng thủ đã tối đa ghép được thành một công trình mạnh hơn, ghép rồi không tách lại được. Từ đây có cấp 8 và **lầu nỏ**.
- **Rise of Kingdoms**: lên tối đa Tòa thị chính thì người chơi chuyển sang lo quân và tướng. Loại quân thứ tư (công thành) đứng ngoài vòng khắc chế, chuyên một việc. Từ đây có **lính nỏ**.
- **Forge of Empires**: mỗi thời đại mới có binh chủng mới, công trình mới, vùng bản đồ mới. Từ đây giữ nguyên khung một chương như ba chương trước.
- **Kingdom Rush**: thắng một màn thì mở thử thách cho màn đó, phần thưởng nhỏ nhưng cho người chơi lý do đánh lại. Từ đây có **thử thách phó bản** và **huân công**.
- **Age of Empires II, Halo: Reach**: nhiều chiến dịch kết thúc buồn; người chơi biết trước kết cục nhưng vẫn thắng từng trận. Từ đây chương 4 **kể trọn truyền thuyết**.

Chủ dự án đã duyệt mọi con số dưới đây trước khi viết code. Như lúc làm cấp 6–7, cho chỉnh trong khoảng ±20% để khớp nhịp và độ khó đo bằng test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

### Những điều đã chốt

- **Truyện**: An Dương Vương và Mị Châu, Trọng Thủy, nối liền chương 3. Năm đoạn truyện. Truyền thuyết không có trận nào giữa đám cưới và lúc Triệu Đà đánh lần cuối, nên thêm một chi tiết không có trong truyện: trong lúc giả hòa, Triệu Đà sai **thủy binh đội lốt cướp sông** sang dò thế Âu Lạc.
- **Kết**: kể trọn truyền thuyết. Thắng màn 32 thì hiện màn hình **Hết truyện**, rồi chơi tiếp trên kinh đô như bây giờ. Câu cuối nhắc trước Hai Bà Trưng, để ngỏ một chương 5. Cảnh chém chỉ kể một câu nhẹ, không vẽ.
- **Kinh đô lớn tiếp nhưng không thêm đất**: Điện cấp 8 và 7 loại công trình lên cấp 8. Số công trình tối đa giữ như Điện 7. Ở Điện 7, đất 26×26 đã ra sát mép, chỉ chừa một hàng rừng cho giặc trên bộ hiện ra. (Kinh đô lớn đổi lại: Điện 8 được phát rừng tới 80 khoảnh, chừng 45×45; sau đó bỏ lượt, phát rừng tùy ý, giá tăng từng nấc.)
- **Lầu nỏ**: hai chòi canh cấp 8 ghép thành một, không tách lại được.
- **Ụ nỏ** dựng trên đoạn thành Cổ Loa, không tốn thêm đất. Đây là cơ chế mới ở kinh đô; nhờ nó ba vòng thành mới có tác dụng trong trận.
- **Thủy binh Triệu** đi thuyền từ phía sông tới đánh kinh đô. Đây là lần đầu bờ sông phải lo giặc chứ không chỉ lo lũ.
- **Lính nỏ** là binh chủng thứ tư, đứng ngoài vòng khắc chế, chuyên hạ trùm và quân nặng.
- **Cao Lỗ** là tướng thứ tư. An Dương Vương giữ kinh đô tới khi xuống biển.
- **Màn 25–32**, **Đền Cuông**, mẫu kinh đô chương 4, 10 nhiệm vụ Lạc hầu (số 40–49).
- **Thử thách phó bản** cho mọi màn 1–32, thưởng **huân công** đổi lấy tăng sức nhỏ, giữ mãi.
- **Cách làm**: chủ dự án duyệt tài liệu này một lần, rồi làm 4 PR theo thứ tự ở mục cuối.

**Một chỗ đổi so với buổi hỏi đáp, chủ dự án đã duyệt**: buổi hỏi đáp chốt lính nỏ mở khi thắng màn 25 (đoạn 2). Nhưng lính nỏ làm ở PR 2, còn màn 25 tới PR 3 mới có. Nên **mở lính nỏ ngay khi vào chương 4 (đoạn 1)**, để người chơi có lính nỏ chống thủy binh ở kinh đô và có nhiệm vụ luyện lính nỏ trước màn 25. Đoạn 2 đổi tên thành "Cao Lỗ cầm quân": thắng màn 25 thì Cao Lỗ ra trận.

### Truyện chương 4

1. **Cầu hôn** (vào chương 4, tức khi nhận thưởng nhiệm vụ Đền Cổ Loa): Triệu Đà thua trận, sai sứ xin cưới Mị Châu cho con trai là Trọng Thủy. Vua gả, Trọng Thủy theo tục ở rể tại Cổ Loa. Trên sông bắt đầu có thuyền lạ cướp bóc. Cao Lỗ tâu vua cho dân luyện nỏ và dựng ụ nỏ trên thành. Lạc hầu nhắc Điện có thể lên cấp 8.
2. **Cao Lỗ cầm quân** (thắng màn 25 lần đầu): bắt được tên cướp sông, nó khai là người phương Bắc. Cao Lỗ xin cầm quân đi dẹp, vua cho.
3. **Lẫy nỏ bị tráo** (thắng màn 28 lần đầu): Trọng Thủy dỗ Mị Châu cho xem nỏ thần, lén đánh tráo lẫy vuốt rùa rồi xin về phương Bắc thăm cha. Lúc chia tay, chàng hỏi nếu có binh đao thì lấy gì tìm nhau; Mị Châu hứa sẽ rắc lông ngỗng trên đường đi. **Nỏ thần mất thiêng.**
4. **Lông ngỗng** (thắng màn 30 lần đầu, kể trước màn 31 giữ cổng cho vua rút; trước đợt 3 của bản rà soát là thắng màn 31, `LONG_NGONG_AT`): Triệu Đà kéo quân sang. Vua cậy có nỏ thần, vẫn ung dung, tới khi giặc sát chân thành mới cầm nỏ, nhưng nỏ không còn thiêng. Cao Lỗ giữ cổng cho vua cùng Mị Châu lên ngựa chạy về phương Nam. Mị Châu rắc lông ngỗng dọc đường.
5. **Ngọc trai, giếng nước** (thắng màn 32 lần đầu): tới bờ biển Mộ Dạ, vua kêu Rùa Vàng. Rùa Vàng hiện lên: "Kẻ ngồi sau ngựa chính là giặc đó!" Mị Châu ngã xuống bên bờ biển. Trước khi chết nàng khấn: nếu một lòng trung hiếu mà bị lừa dối thì xin hóa thành ngọc châu. Vua cầm sừng tê bảy tấc, theo Rùa Vàng xuống biển. Máu Mị Châu hóa ngọc trai. Trọng Thủy lần theo lông ngỗng, đem xác vợ về táng ở Loa Thành, rồi nhảy xuống giếng mà chết. Lạc hầu kết: dân lập Đền Cuông thờ vua. Sau đoạn này hiện màn hình **Hết truyện**.

- Mỗi đoạn kể đúng một lần, theo thứ tự, sau các đoạn của chương 3. Người nói mới: Mị Châu, Trọng Thủy.
- **Màn hình Hết truyện**: bốn dòng tóm tắt bốn chương (Gióng đuổi giặc Ân, Sơn Tinh thắng Thủy Tinh, An Dương Vương xây thành Cổ Loa, nỏ thần mất và nước Âu Lạc mất), rồi một câu: "Hơn hai trăm năm sau, ở đất Mê Linh có hai chị em họ Trưng…". Nút **Chơi tiếp** đưa về kinh đô. Mở lại được từ bảng Lạc hầu. Từ đợt 3 của bản rà soát, màn hình này mang tên **"Hết thời Văn Lang, Âu Lạc"** (truyện còn chương 5 nên không gọi "Hết truyện"; bản đề xuất ghi "Hết phần hai", đổi vì game không có "phần một"; chủ dự án đã duyệt 30/11). Màn thấp (điện thoại cầm ngang) thì danh sách tóm tắt chia hai cột, hộp cuộn được, cho vừa màn.

### PR 1: Điện cấp 8, công trình cấp 8, lầu nỏ (chủ dự án đã duyệt, đã làm)

Giá cấp 8 khoảng gấp 2 cấp 7, sản lượng tăng khoảng 30% (cấp 6–7 tăng khoảng 35%). Bảng dưới là số cuối cùng.

**Điện**

| Cấp | Mở khi | Giá nâng | Đất | Sức chứa kho | Chỗ ở | Gạo, vỏ ốc /phút | Máu |
|---|---|---|---|---|---|---|---|
| 8 | vào chương 4 | 10400 gạo, 9200 vỏ ốc, 8000 đất đá, 1800 sắt | phát rừng tùy ý, tới 100 khoảnh, chừng 50×50 (kinh đô lớn; trước kia giữ 26×26, rồi lượt 80 khoảnh) | 32000 | 11 | 18, 9 | 2000 |

- Người đang ở chương 4 thì mở ngay. Vào chương 4 tức là nhận thưởng nhiệm vụ Đền Cổ Loa. PR 1 chưa có truyện chương 4, nên điều kiện này mở Điện 8 luôn.
- Ở Điện 8, số công trình tối đa của mọi loại giữ như Điện 7, kể cả lũy, bẫy, đê, thành và bốn công trình Hội Tết. Số bánh cần dâng ở Tết giữ 40 mỗi loại, vì bốn công trình làm bánh không lên cấp.

**Công trình lên cấp 8** (giá là giá nâng lên cấp 8)

| Công trình | Giá | Sản lượng hay công dụng (cấp 7 → 8) | Chỗ làm | Tối đa |
|---|---|---|---|---|
| Ruộng lúa | 3400 vỏ ốc, 2200 đất đá | gạo 200 → 260 | 5 (giữ) | 8 |
| Bến chợ thuyền | 4000 gạo, 2400 đất đá | vỏ ốc 200 → 260 | 4 (giữ) | 5 |
| Nhà sàn | 3000 vỏ ốc, 2600 đất đá | chỗ ở 16 → 18 | – | 7 |
| Bãi đất đá | 1900 gạo, 4000 vỏ ốc | đất đá 195 → 255 | 5 (giữ) | 5 |
| Lò rèn | 5200 vỏ ốc, 5600 đất đá | sắt 54 → 70 | 4 (giữ) | 3 |
| Kho thóc | 5200 vỏ ốc, 6400 đất đá | thêm sức chứa 9000 → 13000 | – | 4 |
| Chòi canh | 3800 vỏ ốc, 3800 đất đá, 640 sắt | sát thương 30 → 37 | – | 7 |

- Máu mỗi công trình tăng thêm khoảng 10%.
- Ở Điện 8, kho tối đa khoảng 32000 + 4 × 13000 = 84000 mỗi loại.
- Chỗ làm giữ nguyên để khỏi thiếu dân: lúc mọi công trình cũ đủ người, Điện 7 còn khoảng 25 dân rảnh.

**Nhịp** (test mô phỏng người biết dành dụm trong `balance.test.ts`, không tính thưởng phó bản):
- người chơi mô phỏng ở lại chương 3 chừng nửa giờ sau khi lên Điện 7 rồi mới vào chương 4, như các chương trước;
- với giá đề xuất ban đầu (13000 gạo, 11500 vỏ ốc, 10000 đất đá, 2200 sắt), Điện 8 mất 48 phút. Hạ 20% (mức tối đa đã cho) còn **44 phút**: lúc vào chương 4, người chơi mô phỏng còn đang dùng vỏ ốc nâng nốt công trình lên cấp 7, mà vỏ ốc chỉ làm ra khoảng 1000 mỗi phút;
- vì vậy đích của test nới từ 25–40 lên **25–45 phút**. Chơi thật nhanh hơn nhiều: mỗi màn 25–28 thưởng lần đầu 4500–6000 vỏ ốc;
- báo cáo kinh tế (`kinhTe.ts`) có thêm giai đoạn chương 4 (tới lúc lên Điện 8) và một giờ chơi thêm sau Điện 8.

**Lầu nỏ** (ghép chòi canh)

- Bảng chòi canh cấp 8 có nút **Ghép thành lầu nỏ**. Bấm rồi chạm vào một chòi canh cấp 8 khác còn nguyên. Lầu nỏ đứng ở chỗ chòi thứ nhất, chòi thứ hai biến mất, để trống ô ấy.
- Cần Điện cấp 8 và hai chòi canh cấp 8 còn nguyên. Giá ghép: 2000 vỏ ốc, 2000 đất đá, 500 sắt.
- Không tách lại được. Lúc đầu lầu nỏ không lên cấp; sau truyện lên được cấp 2, 3 (xem mục Kế hoạch: Điện cấp 9, 10).
- **Mỗi lầu nỏ tính là 2 chòi canh** trong số tối đa. Với 7 chòi canh tối đa thì có nhiều nhất 3 lầu nỏ và 1 chòi canh. Ghép không cho thêm công trình, chỉ dồn sức.
- Chỉ số: mỗi phát bắn **3 giặc khác nhau** (ít giặc hơn thì bắn chừng ấy), mỗi mũi 34 sát thương, tầm 5,5 ô, nghỉ 1,1 giây, máu 1400, móng 1×1 như chòi canh. Khi có từ 3 giặc trong tầm trở lên, lầu nỏ mạnh hơn hai chòi canh cấp 8 cộng lại khoảng 40%.
- Đền Cổ Loa còn nguyên thì lầu nỏ cũng bắn mạnh gấp rưỡi và xa thêm 1 ô như chòi canh.
- Ghép chỉ trống ra một ô mỗi lần. Đất không thiếu: kinh đô lớn theo mẫu Cổ Loa còn nhiều chỗ trống, đủ cho Đền Cuông 4×4 ở phía bắc, ngoài vòng thành ngoài.
- Áp mẫu kinh đô: lầu nỏ đứng vào chỗ chòi canh của mẫu và tính là hai chòi canh, chỗ còn lại dựng thêm chòi canh cho đủ số tối đa.
- Giao diện: bảng chòi canh cấp 8 có nút **🎯 Ghép thành lầu nỏ** kèm giá. Bấm thì thanh dưới chỉ còn nút Hủy và dòng gợi ý "Chạm vào một chòi canh cấp 8 khác còn nguyên để ghép". Chưa có chòi canh cấp 8 thứ hai thì nút mờ, có dòng báo. Bảng Điện cấp 8 ghi cỡ đất hiện có.

**Dáng mới** (móng giữ nguyên số ô; cỡ ban đầu giữ 105%, nay 120%, xem mục Phong cách)

| Công trình | Cấp 8 |
|---|---|
| Điện | thềm đá ba bậc rộng hơn; trống đồng lớn trên nóc giữa đôi chim đồng; chim Lạc dang cánh trên đỉnh hai lầu trống; nền đá thứ hai viền đồng |
| Ruộng lúa | đập đá xếp cao chắn ngang bờ trái, cống tre lớn đổ nước xuống ao nước trong giữa ruộng; đàn cò trắng lội ao, một con đậu bờ |
| Bến chợ thuyền | kho hàng mái cong ở đầu cầu tàu, thêm thuyền buôn thứ hai neo giữa sông; chim đồng hai đầu mái cổng bến |
| Nhà sàn | nhà sàn dài mái thuyền vút cao hai đầu như nhà khắc trên trống đồng, chim đồng hai đầu nóc |
| Bãi đất đá | trâu kéo xe đá đứng cạnh xe; giàn cần vọt có đá đối trọng và thúng đá; chồng gạch cạnh lò cao gấp đôi |
| Lò rèn | sân đúc đồng thay ống bễ: khuôn đất, nồi đồng nghiêng rót nước đồng đỏ rực; trống đồng vừa đúc trên giá gỗ ở góc trước |
| Kho thóc | kho sàn dài mái cong thay hai vựa phía sau, chim đồng hai đầu nóc |
| Chòi canh | lầu canh đá thêm nỏ lớn thứ hai chĩa sang phải; chim đồng hai đầu nóc |
| Lầu nỏ | chân đất nện cao có đai đồng và ô cửa bắn, lầu gỗ hai tầng lan can đỏ, mái ngói ba tầng chồng nhau viền đồng vàng (mái cấp 8), chim Lạc dang cánh trên đỉnh; ba nỏ lớn chĩa ra trước, sang phải, sang trái, ba lính nỏ; hai cờ đỏ góc sau; mỗi phát bay ra ba mũi tên. Cao hơn chòi canh để nhìn là biết |

- Bản lưu lên **phiên bản 10** (công trình lên được cấp 8, thêm loại lầu nỏ; bản lưu 9 chỉ đổi số phiên bản).
- Nhiệm vụ: nối thêm nhiệm vụ 40, 41 (xem mục Nhiệm vụ). Xong nhiệm vụ 41 thì bảng Lạc hầu báo kinh đô đã có Điện cấp 8 và lầu nỏ, chờ phần sau.
- Test (`cap8.test.ts`): Điện cấp 8 cần chương 4; kho 32000; bảy loại lên cấp 8 với số đã duyệt, số tối đa giữ như Điện 7; ghép lầu nỏ (Điện 8, hai chòi cấp 8 còn nguyên, không lúc có giặc, trả giá), không tách, không lên cấp, không dỡ; tính 2 chòi canh; mỗi phát bắn 3 giặc gần nhất, giặc thứ tư không trúng; áp mẫu; nâng bản lưu 9 lên 10. Nhịp lên Điện 8 ở `balance.test.ts`.

### PR 2: lính nỏ, ụ nỏ, thủy binh Triệu (chủ dự án đã duyệt, đã làm)

**Lính nỏ** (mở khi vào chương 4, luyện ở **trại nỏ**; số dưới đây là số cuối cùng)

| Binh chủng | Giá | Máu | Sát thương | Tầm | Nghỉ giữa hai phát | Tốc độ | Chỗ | Gạo ăn /phút |
|---|---|---|---|---|---|---|---|---|
| Lính nỏ | 50 gạo, 15 vỏ ốc, 10 sắt | 50 | 26 | 4,5 ô | 2,4 giây | 1,3 | 2 | 1,0 |

- Lính nỏ **đứng ngoài vòng khắc chế**: không có loại giặc nào được dành riêng cho lính nỏ. Lính nỏ đánh mạnh gấp đôi **quân nặng** (chiến xa, cá sấu, hổ tinh, kỵ binh, lính rìu) và **mọi trùm**.
- Bắn chậm, mỗi phát đau, ít máu, nên yếu khi bị áp sát. Mặc định đứng hậu quân cùng cung thủ.
- So với cung thủ: tính trên mỗi chỗ trong doanh trại thì đánh thường ngang nhau, nhưng gặp quân nặng và trùm thì lính nỏ gấp đôi.
- Rèn binh khí 2 bậc như ba binh chủng kia, cùng giá (sau truyện thêm bậc 3 cho cả bốn binh chủng). Dáng: bậc 1 mũi tên sắt, bậc 2 nỏ cánh sừng và bao tên đồng.
- Dáng: mũ đồng, giáp da, cầm nỏ gỗ lớn có lẫy đồng. Khi bắn thì quỳ một gối.
- Lính nỏ đứng ngoài vòng khắc chế, còn ba binh chủng kia nhận thêm thủy binh vào vòng: cung thủ thắng lính thủy, voi thắng cung thuyền, giáo binh thắng lính rìu.
- Rèn binh khí và dòng lính nỏ trong bảng doanh trại, bảng lò rèn chỉ hiện từ chương 4.

**Trại nỏ** (chủ dự án chọn trại nỏ riêng theo quy tắc mỗi binh chủng một nơi ở)

- Móng 3×3 như ba nơi ở kia (kinh đô lớn; từ bản lưu 26: 4×4), dựng một lần, không lên cấp; vẽ theo móng cũ phóng theo móng mới, chưa vẽ lại trên móng như trại giáo, trại cung, chuồng voi. Mở khi vào chương 4, cần doanh trại cấp 5. Giá 600 gạo, 500 vỏ ốc, 500 đất đá, 120 sắt; máu 500.
- Dáng: lán mái ngói đỏ cam như ngói thành Cổ Loa, giá treo nỏ dưới lán, một cây nỏ lớn lẫy đồng trên giá gỗ chĩa ra trước, bia gỗ vuông vẽ vòng đỏ trắng, một lính nỏ quỳ một gối nhắm bia, cờ đỏ góc sau.
- Ba mẫu kinh đô chương 1–3 không có chỗ cho trại nỏ; mẫu "Cổ Loa giữ sông" (PR 3) có. Áp mẫu cũ thì trại nỏ đứng yên, vướng thì dời ra chỗ trống gần nhất.

**Ụ nỏ** (mở khi vào chương 4)

- Thẻ **Ụ nỏ** trong bảng Xây dựng: chạm vào một đoạn thành Cổ Loa còn nguyên để dựng ụ lên trên. Mỗi đoạn một ụ.
- Giá 150 vỏ ốc, 150 đất đá, 30 sắt. Tối đa 8 ụ ở Điện 7, 16 ụ ở Điện 8.
- Tự bắn một giặc trong tầm 4 ô, sát thương 14, nghỉ 1,4 giây.
- Ụ là một phần của đoạn thành: giặc không nhắm ụ làm đích. Đoạn thành bị phá thì ụ hư theo, sửa thành xong phải sửa ụ (30% giá). Dỡ đoạn thành thì mất ụ.
- Đền Cổ Loa còn nguyên thì ụ cũng bắn mạnh gấp rưỡi và xa thêm 1 ô.
- Dáng: bốn cột gỗ cao ở bốn góc nóc thành đỡ sàn ván, trên sàn đắp ụ đất, mái tranh che nhỏ, một lính nỏ quỳ bắn quay mặt ra ngoài thành; dưới sàn để trống cho lính đi dọc nóc thành lọt qua (chủ dự án yêu cầu, trước đây ụ đắp ngay trên mặt thành). Ụ hư (thành đã sửa mà ụ chưa sửa): cột gãy, sàn sập nghiêng trên mặt thành, không người.
- Giao diện: thẻ **Ụ nỏ** trong bảng Xây dựng ghi số ụ đã có trên số tối đa; chọn thẻ rồi chạm từng đoạn thành. Bảng một đoạn thành có nút dựng ụ ngay trên đoạn ấy, ghi ụ đang bắn hay đang hư, và nút **Sửa ụ nỏ** (mờ khi thành còn hư). Nút "Sửa hết" sau trận sửa cả thành lẫn ụ.

**Thủy binh Triệu**

| Loại | Máu | Sát thương | Tầm | Ghi chú | Quân ta khắc chế |
|---|---|---|---|---|---|
| Lính thủy | 100 | 12 | 0,8 | cởi trần, khố đen viền đỏ, giáo ngắn; chạy nhanh | cung thủ |
| Cung thuyền | 60 | 12 | 3,8 | nón rộng vành đen, cung dài | voi chiến |
| Lính rìu giáp mây | 310 | 25 | 0,9 | giáp mây đan dày, rìu lớn; gấp đôi sát thương lên cung thủ ta | giáo binh, lính nỏ |
| Tướng thủy binh Triệu (trùm màn 28) | 1500 | 32 | 1,2 | giáp đen viền vàng, mũ lông chim đen, đao dài | lính nỏ |

- Thuyền giặc: thuyền đen mũi cong vểnh như móc câu, viền mạn đỏ, buồm đỏ có nẹp tre, mái chèo hai bên, khác hẳn thuyền trống đồng của ta.
- Dáng lính (có khung xương, `soldier.ts`): lính thủy cởi trần, khố đen viền đỏ, khăn đỏ buộc đầu, giáo ngắn; cung thuyền áo đen, nón lá rộng vành sơn đen, cung dài cao quá đầu; lính rìu khoác giáp mây phồng có đai đan ngang, rìu lưỡi sắt cán dài.

**Giữ kinh đô ở chương 4**

- **Lịch đợt**:
  - từ khi vào chương 4 tới đoạn 3: **thủy binh và lũ thay phiên**. Đợt thủy binh đầu tới 3 phút sau đoạn "Cầu hôn" (tính từ lúc nhận thưởng nhiệm vụ Đền Cổ Loa, cũng là lúc kể đoạn ấy);
  - từ đoạn 3 tới khi vua xuống biển: **ba đợt thay phiên**, thủy binh → quân Triệu trên bộ → lũ;
  - từ Hết truyện chương 4 (vua đã xuống biển, `adv.bien`) tới khi vào chương 5: **chỉ còn lũ** (đợt 3 của bản rà soát): Triệu Đà đã lấy Âu Lạc nên thôi đánh kinh đô cũ. Lời kết đoạn "Ngọc trai, giếng nước" và nhiệm vụ Điện 9 nói rõ điều này. Màn 25–32 không khóa theo nhiệm vụ, nên người thắng nhanh tới màn 32 mà chưa giữ được đợt thủy binh nào thì nhiệm vụ "Chống thủy binh" coi như xong khi vua xuống biển (kẻo kẹt, không sang được chương 5);
  - vẫn 15 phút một đợt, trinh sát báo trước 60 giây. Nút "Nghênh chiến ngay" gọi đợt kế tiếp.
- **Thủy binh** đợt thứ n: `9 + n` lính thủy (tối đa 18), `5 + n` cung thuyền (tối đa 12), `2 + ⌊(n + 1)/2⌋` lính rìu (tối đa 7), máu ×(2,0 + 0,12 × (n − 1)).
- **Thuyền**: mỗi thuyền chở 6 lính. Thuyền hiện ở mép sông phía nam hoặc phía đông, chèo vào bờ gần nhất, thả lính lên đất. Trinh sát báo hướng kèm dải đỏ trên mặt sông. Từ khi có biển Đông, trong lúc báo đoàn thuyền từ khơi vào cửa biển, ngược sông tới đúng chỗ ấy (xem Kế hoạch: biển Đông, bến thuyền khơi); trận không đổi.
  - Số cuối cùng (`BOAT`): thuyền hiện sát bờ bên kia, chèo 0,6 ô mỗi giây, các thuyền dàn đều dọc bờ, rời đi lệch nhau chừng 1,2 giây; lính xếp xen kẽ các loại để thuyền nào cũng đủ lính thủy, cung thuyền, lính rìu. Đợt 1 có 19 lính trên 4 thuyền.
  - Lính còn trên thuyền chưa bị bắn, chưa đánh, nhưng vẫn tính là giặc còn lại.
  - Lính lên bờ rồi tìm đường như giặc trên bộ: không lội sông, phải phá hay đi vòng đê, thành, lũy. Chúng nhắm kho rồi Điện như quân Triệu.
  - Thuyền không có máu, không bị bắn. Thuyền neo ở bờ tới hết trận rồi rút.
  - Mã sinh giặc hiện chọn mép gần hay xa theo cờ lũ (`battle.ts`), nên phải sửa để giặc trên bộ tới được từ phía sông.
- **Tướng giữ kinh đô**: thủy binh và quân Triệu có **An Dương Vương** tới khi xuống biển, sau đó là **Cao Lỗ**. Đang kiệt sức thì người kế tiếp ra thay: Cao Lỗ, rồi Sơn Tinh hiển linh, rồi Gióng. Mùa lũ vẫn có Sơn Tinh.
- **Từ đoạn 3, An Dương Vương không còn kỹ năng Nỏ thần khi giữ kinh đô.** Ô kỹ năng ghi "lẫy đã bị tráo". Ngài vẫn bắn nỏ thường, vẫn có Rùa Vàng. Ở phó bản, đánh lại màn 17–25 thì ngài vẫn đủ Nỏ thần, giống Gióng đã về trời vẫn đánh màn 5–8.
- Độ khó đo bằng test: đợt thủy binh đầu bị quân mẫu, tướng, 5 chòi canh và 8 ụ nỏ diệt hết, ở cả phía nam lẫn phía đông. Đo thêm: đợt đầu không ụ nỏ hay không tướng vẫn diệt hết; đợt 5 diệt hết nhưng mất chừng 11 lính; đợt 7 thì giặc phá được công trình và cướp của. Máu giặc giữ ×2,0 như đề xuất.
- Cờ "lẫy đã bị tráo" (`adv.layTrao`): bật lên thì lịch thành ba đợt thay phiên và An Dương Vương mất Nỏ thần khi giữ kinh đô. PR 3 bật cờ này khi thắng màn 28 lần đầu, cũng là lúc kể đoạn 3.
- Bản lưu lên **phiên bản 13** (sau kinh đô lớn v11 và khoảnh tự chọn v12): thêm số lính nỏ, bậc rèn, hàng đứng và chỗ bố trí giữ kinh đô của lính nỏ, các ụ nỏ (ghi trên đoạn thành), số đợt thủy binh đã đánh và đã giữ được, cờ lẫy đã bị tráo; đoạn "Cầu hôn" ghi vào danh sách truyện đã kể như các đoạn khác. Người đang ở chương 4 thì thủy binh tới sau 3 phút kể từ lúc nạp.
- Nhiệm vụ: nối thêm nhiệm vụ 42–44. Xong nhiệm vụ 44 thì bảng Lạc hầu báo kinh đô đã có lầu nỏ, ụ nỏ và lính nỏ, chờ phần sau.
- Test (`chuong4.test.ts`): luyện và rèn lính nỏ; lính nỏ gấp đôi sát thương lên quân nặng và trùm; dựng ụ trên thành, ụ hư theo thành; thuyền cập bờ phía nam và phía đông; lịch thay phiên; mất Nỏ thần ở kinh đô sau đoạn 3 nhưng vẫn còn ở màn 17–25; nâng bản lưu 12 lên 13.

### PR 3: Cao Lỗ, màn 25–32, truyện, Đền Cuông, mẫu kinh đô, Hết truyện (chủ dự án đã duyệt, đã làm)

Số dưới đây là số cuối cùng. Luật ở `src/game/caoLo.ts` (mốc màn, Cao Lỗ), `son.ts` (chọn tướng), `battle.ts` (kỹ năng, màn cầm cự), `campaign.ts`; test ở `caoLo.test.ts`.

**Cao Lỗ** (ra trận khi thắng màn 25)

- Tướng bắn xa thứ hai: 700 máu (ngoài bãi bền gấp 1,6), 20 sát thương, tầm 4,4 ô, nghỉ 1 giây. Mũi tên găm thêm nửa sát thương lên giặc quanh mục tiêu trong 1,3 ô như đòn các tướng khác. Ngoài bãi đứng giữa, lùi sau hàng đầu 1,8 ô như An Dương Vương.
- Hết máu thì kiệt sức, nghỉ 2 phút chơi.
- **Kỹ năng**:
  - **Nỏ liên châu** 🎯: một loạt tên rơi xuống chỗ giặc đứng đông nhất, mọi giặc trong 3,5 ô mất 120 máu. Hồi 12 giây. Theo truyền thuyết, nỏ của Cao Lỗ một lần bắn ra nhiều mũi;
  - **Lệnh bắn** 📯: có từ khi thắng màn 30. Trong 6 giây, mọi lính nỏ bắn nhanh gấp đôi; khi giữ kinh đô thì cả ụ nỏ và lầu nỏ cũng vậy. Hồi 22 giây;
  - ngoài bãi, sát thương kỹ năng nhân 1,6 như các tướng khác.
- Cân bằng: mạnh xấp xỉ An Dương Vương, đo bằng test. Với số ban đầu (600 máu, 18 sát thương; Nỏ liên châu 75 máu, 2,5 ô, hồi 16 giây) Cao Lỗ yếu hơn hẳn: cùng màn 24, người chơi thường có An Dương Vương chịu được máu giặc ×2,0, có Cao Lỗ chỉ ×1,2, kém cả Sơn Tinh hiển linh (×1,5). Nên tăng như trên (giống lần tăng Nỏ thần ở chương 3): màn 24 Cao Lỗ chịu được ×2,0, màn 26 ×2,2 (An Dương Vương ×2,3). Chủ dự án đã duyệt số đã tăng.
- Giữ kinh đô (thủy binh, quân Triệu ở chương 4): An Dương Vương tới khi xuống biển, rồi Cao Lỗ. Cao Lỗ chỉ huy được một doanh trại như các tướng khác (xem mục Nhiều doanh trại).
- Dáng (`makeCaoLo` trong `src/render/heroes.ts`, nhỏ hơn An Dương Vương một chút): tóc búi, râu đen, miện lá đồng của tướng (thấp hơn miện vua, không chóp), giáp da khảm đồng, đeo bao tên đồng, cầm nỏ liên châu có hộp tên trên thân (`repeatingCrossbow` ở `weapons.ts`), tù và đeo bên hông. Nỏ liên châu: ngẩng nỏ chếch lên trời bắn liền năm phát, rồi loạt tên đồng rơi xuống vùng trúng, vòng sóng đồng loang ra. Lệnh bắn: tay trái đưa tù và lên môi thổi (`Act.horn`), vòng sóng đỏ loang ra, dưới chân lính nỏ có hình thoi đỏ đồng nhấp nháy trong lúc có lệnh. Thắng trận thì giơ nỏ quá đầu. Đứng chầu trong sân Điện, sau An Dương Vương (chỗ riêng, vua xuống biển cũng không đổi).
- **Tướng thủy binh Triệu** (`makeSoldier('tuongThuy')`): giáp lá đen viền vàng, giáp vai hai tầng, dải lụa đỏ chéo ngực, áo choàng đỏ, mũ đen viền vàng có chùm lông chim đen, râu đen, đao dài lưỡi trăng khuyết giơ cao bổ xuống; to hơn lính của hắn.

**Phó bản chương 4: đường ra biển**

Bản đồ phó bản có thêm thẻ Chương 4, mở khi đã vào chương 4. Bản đồ vẽ sông từ Cổ Loa ra cửa biển, ba vòng thành Cổ Loa, dải lông ngỗng trắng chạy về phương Nam và núi Mộ Dạ bên bờ biển.

| Màn | Tên | Quân giặc | Máu | Tướng | Thưởng lần đầu |
|---|---|---|---|---|---|
| 25 | Bến sông Cổ Loa | 13 lính thủy, 8 cung thuyền, 4 lính rìu | ×2,3 | An Dương Vương | 5500 gạo, 4500 vỏ ốc, 4000 đất đá, 1000 sắt |
| 26 | Bãi ven sông | 14 lính thủy, 8 cung thuyền, 4 lính rìu | ×2,3 | cần Cao Lỗ | 6000, 5000, 4400, 1100 |
| 27 | Làng chài | 14 lính thủy, 9 cung thuyền, 5 lính rìu | ×2,0 | cần Cao Lỗ | 6500, 5400, 4800, 1200 |
| 28 | Cửa sông, trùm **tướng thủy binh Triệu** | 13 lính thủy, 8 cung thuyền, 4 lính rìu, tướng thủy binh | ×2,0 | cần Cao Lỗ | 7200, 6000, 5200, 1300 |
| 29 | Đồng trước Cổ Loa | 7 lính khiên, 7 lính thủy, 5 nỏ thủ Triệu, 4 cung thuyền, 3 kỵ binh, 2 lính rìu | ×2,1 | cần Cao Lỗ | 7600, 6300, 5500, 1350 |
| 30 | Rừng biên Cổ Loa | 7 lính khiên, 7 lính thủy, 5 nỏ thủ Triệu, 5 cung thuyền, 2 kỵ binh, 2 lính rìu | ×2,1 | cần Cao Lỗ, mở Lệnh bắn | 8000, 6600, 5800, 1400 |
| 31 | Cổng Cổ Loa: giữ cổng cho vua rút | 8 lính khiên, 7 lính thủy, 5 nỏ thủ Triệu, 4 cung thuyền, 2 kỵ binh, 2 lính rìu | ×2,5 | cần Cao Lỗ | 8500, 7000, 6200, 1500 |
| 32 | Đường ra biển Mộ Dạ: hộ giá | 3 đợt (xem dưới), Triệu Đà ở đợt cuối | ×3,0 | cần Cao Lỗ | 9000, 7500, 6500, 1600 |

- Mọi màn cần Điện cấp 5 như chương 2, 3. Mỗi màn tối đa 28 giặc, cộng quân mẫu và tướng không quá 60 người trên bãi. Đánh lại được 30%.
- Máu giặc đo bằng test theo Chuẩn cân bằng phó bản (mức khởi đầu ước ×2,0–2,2): lấy mức cao nhất mà người chơi thường thắng cả 10 hạt giống thử, còn không tướng hay nửa quân (6 giáo, 5 cung, 1 voi, 2 lính nỏ) chơi giỏi vẫn thua. Màn 32 cầm cự nên giặc khỏe hơn hẳn (×3,0): chỉ cần giữ đủ 90 giây. Tướng thủy binh (màn 28) và Triệu Đà (màn 32) không bấm kỹ năng thì thua. Màn 26 (từ ×2,2) và 31 (từ ×2,2) nâng máu khi bãi chương 4 có vật cản (mục **Bãi chiến có vật cản**).
- **Quân mẫu chương 4**: 11 giáo, 10 cung, 3 voi, 4 lính nỏ, đúng 38 chỗ.
- Cao Lỗ đang kiệt sức thì màn 26–32 khóa, có dòng báo như với các tướng khác.
- **Màn 32 là cầm cự**:
  - giặc tới thành ba đợt, lúc 0, 30 và 60 giây: 10 tên (3 lính khiên, 3 lính thủy, 2 nỏ thủ, 2 cung thuyền), 10 tên (3 lính khiên, 2 lính thủy, 2 nỏ thủ, 2 kỵ binh, 1 lính rìu), rồi 8 tên (2 lính khiên, 2 lính thủy, 1 nỏ thủ, 1 cung thuyền, 1 kỵ binh, 1 lính rìu) cùng Triệu Đà. Đợt sau kéo vào từ cuối bãi phía giặc (`StageDef.waves`, `holdS` ở `defs.ts`);
  - thanh **"Vua tới biển"** chạy đầy trong 90 giây. Đầy thanh mà quân ta (kể cả Cao Lỗ) chưa chết hết thì **thắng**, không cần giết hết giặc hay hạ Triệu Đà;
  - quân ta chết hết trước khi đầy thanh thì thua; diệt hết cả ba đợt trước khi đầy thanh thì cũng thắng;
  - thanh trên bãi chiến ghi còn bao nhiêu giây vua tới biển và đợt giặc thứ mấy; ngựa nhỏ chạy theo thanh;
  - ngựa của vua, chở An Dương Vương và Mị Châu ngồi sau, chạy dọc mép bãi về phía biển, xa dần theo thanh. Ngựa chỉ là cảnh, giặc không nhắm vào ngựa. Ngựa vua (`makeRoyalHorse` trong `beasts.ts`): ngựa hồng to hơn ngựa kỵ binh, đệm đỏ có mặt trống đồng, vua áo đỏ đội miện vàng cầm cương, Mị Châu áo đỏ hồng, tóc dài, khoác áo lông ngỗng trắng bay ra sau. Đường ngựa chạy ở mép phải bãi (`MO_DA` ở `battlefield.ts`), nên ở màn này camera nhìn rộng sang phải hơn để thấy cả đường và biển;
- **Bãi chiến mới**:
  - **Cửa sông** (màn 28): sông rộng chảy ngang sau lưng giặc, thuyền đen buồm đỏ neo ven bờ, bãi lau sậy;
  - **Mộ Dạ** (màn 32): bãi cát, một bên là núi Mộ Dạ, phía xa là biển xanh, lông ngỗng trắng rải trên cát.
  - Màn 25, 26 dùng bãi bến sông; 27 làng; 29 làng; 30 rừng; 31 thành Cổ Loa.
  - Đã vẽ: cửa sông có bãi bồi giữa dòng, năm thuyền đen neo mũi vào bờ, ba chiếc thả neo giữa dòng, lau sậy hai bờ; Mộ Dạ có núi bên trái (một ngọn chìa ra biển), biển và bọt sóng bên phải, lông ngỗng rải trên cát dọc mép bãi, dải cát trống cho ngựa chạy. `battlefield.test.ts` canh dải cát trống và góc biển. `node scripts/chup-bai-chien.mjs <nền>` chụp bãi chiến theo nền.
- Thắng màn 32: ngựa vua dừng ở cuối đường, camera lướt ra biển và lùi xa, Rùa Vàng khổng lồ nổi lên ở góc biển (bảng kết quả chờ 3,5 giây như các màn kết chương), rồi tới đoạn truyện 5 và màn hình Hết truyện.
- Sau Hết truyện: An Dương Vương không giữ kinh đô nữa; trong sân Điện ngài hiển linh đứng chầu, có hào quang. Phó bản màn 17–25 ngài vẫn ra trận, hiện lên "hiển linh" như Gióng, Sơn Tinh.
- Cao Lỗ vẫn giữ kinh đô trong khoảng từ Hết truyện chương 4 tới khi vào chương 5 (lúc ấy mới chỉ có lũ; chủ dự án đã duyệt 30/11, thay cho "Lạc tướng giữ thay Cao Lỗ" của bản đề xuất). Vào chương 5 (hơn hai trăm năm sau) thì Cao Lỗ **hiển linh** (`caoLoHienLinh` ở `caoLo.ts`, đợt 3 của bản rà soát): có hào quang cả khi ra trận lẫn khi đứng chầu trong sân Điện, không còn đứng trước Điện như người đang sống; vẫn giữ kinh đô khi Hai Bà nghỉ sức như cũ.

**Đền Cuông**

- Mở khi thắng màn 32. Dựng một lần, 4×4, giá 4000 gạo, 4000 vỏ ốc, 4000 đất đá, 1100 sắt. Ngoài đời, Đền Cuông ở Diễn Châu, Nghệ An, thờ An Dương Vương, nơi truyền thuyết kể vua xuống biển.
- Đền còn nguyên thì **mỗi đợt thủy binh bớt 20% số thuyền**: còn lại `max(1, ⌊số thuyền × 0,8⌋)` thuyền, tức bớt chừng ấy lính (đợt 1: 4 thuyền 19 lính còn 3 thuyền 18 lính).
- Đền vẫn có ích ở chương 5: thủy quân Hán cũng bớt thuyền như thủy binh Triệu (`hasCuong`). Lời tả đền và lời nhiệm vụ nói rõ điều này (đợt 3 của bản rà soát).
- Sức chịu nước lũ như các đền khác.
- Dáng (`makeDenCuong` trong `buildings.ts`, vẽ theo móng cũ phóng theo móng như các đền khác): đền nền đá mái tranh cong có chim đồng, sau lưng là mỏm núi đá có rêu và cây thông nhỏ, sân có tượng Rùa Vàng trên bệ đá quay mặt ra phía sông, bên cạnh là giếng nhỏ thành đá có giá gàu, chum nước; lư hương đồng, cờ đỏ.

**Mẫu kinh đô "Cổ Loa giữ sông"** (mở khi vào chương 4, vẽ cho Điện 8; giãn theo đất như ba mẫu kia)

- Giữ ba vòng thành và đê bao của mẫu Cổ Loa.
- 16 ụ nỏ trên vòng thành ngoài, chia đều bốn mặt: bắc, tây và hai mặt phía sông (mỗi mặt 4). Áp mẫu thì dựng ụ trên các đoạn thành ấy, trong giới hạn ụ theo cấp Điện, mỗi ụ trả giá dựng như dựng tay.
- 7 chỗ chòi canh: 3 chỗ dành cho lầu nỏ (hai ở phía sông, một ở góc bắc tây), 4 chỗ ở mặt bắc và mặt tây gần bìa rừng. (Bản có sân trước cổng Điện: hai chỗ lầu nỏ phía sông nằm trong vòng giữa, gần góc ngã ba sông.) Từ khi thành cách nhà 2 ô, phía sông ba vòng thành đứng sát đường chân đê, nên hai chỗ lầu nỏ phía sông ở ngay ngoài góc vòng ngoài (vẫn bắn tới thuyền giặc trên sông); chòi canh mẫu Cổ Loa cũng rải ở mặt bắc, mặt tây gần bìa rừng thay vì ngay trong đê. Áp mẫu thì lầu nỏ đang có vào chỗ dành cho lầu nỏ trước; chòi canh để dành chỗ ấy cho lầu nỏ ghép về sau. 3 lầu nỏ và 1 chòi canh là vừa đủ số chòi canh tối đa.
- Đền Cuông ở chỗ 4×4 còn trống phía bắc, ngoài vòng thành ngoài.
- Có chỗ cho trại nỏ (3×3), sát doanh trại; 5 doanh trại ở Điện 8 (mỗi tướng một trại, kể cả Cao Lỗ). Từ bản lưu 26: một doanh trại 8×8, trại nỏ 4×4.
- Test như các mẫu khác: không chồng nhau, không lấn sông, đủ chỗ cho số tối đa, giữ được lũ bậc 3, đủ 3 vòng thành.

- Bản lưu lên **phiên bản 14**: thêm Cao Lỗ (nghỉ tới lúc nào, đã có Lệnh bắn chưa), An Dương Vương đã xuống biển chưa (`adv.bien`). Đã xem Hết truyện chưa ghi như một đoạn truyện (`hetTruyen` trong danh sách truyện đã kể).
- **Màn hình Hết truyện** là một hộp riêng: bốn dòng tóm tắt bốn chương, câu nhắc chuyện Hai Bà Trưng, nút Chơi tiếp. Hiện ngay sau đoạn "Ngọc trai, giếng nước". Nhận xong mọi nhiệm vụ thì bảng Lạc hầu có nút Xem lại Hết truyện.
- Nhiệm vụ: nối thêm nhiệm vụ 45–49. Xong nhiệm vụ 49 thì bảng Lạc hầu báo truyện đã hết, kinh đô vẫn giữ (có nút Xem lại Hết truyện).
- Test (`caoLo.test.ts`, mẫu ở `sapxep.test.ts`): độ khó màn 25–32 theo chuẩn; màn 32 thắng khi đầy thanh, thua khi hết quân; Nỏ liên châu, Lệnh bắn; chọn tướng phó bản và giữ kinh đô; thứ tự các đoạn truyện và Hết truyện; vua xuống biển, mở Đền Cuông; Đền Cuông bớt thuyền; mẫu kinh đô; nâng bản lưu 13 lên 14.

### PR 4: thử thách phó bản và huân công (chủ dự án đã duyệt, đã làm)

**Thử thách**

- Thắng màn nào ở chế độ thường thì màn đó mở **một thử thách**, ở chương nào cũng vậy. Thẻ màn có thêm nút **Thử thách**. Bảng xếp quân ghi luật thử thách.
- Ba kiểu:
  - **Không tướng**: trận không có tướng nào;
  - **Hai binh chủng**: chỉ được mang hai binh chủng đã chỉ định;
  - **Giặc dữ**: sát thương giặc ×1,25.
- Mỗi thử thách có hệ số máu giặc riêng, đo bằng test. Một thử thách đạt chuẩn khi:
  - **người chơi giỏi thắng** cả 3 hạt giống: bấm kỹ năng ngay khi hồi, có Đền của chương ấy, đã rèn đủ 2 bậc cho mọi binh chủng, quân mẫu 38 chỗ, không tính huân công và phúc lành;
  - **người chơi thường thua** ít nhất 2 trong 3 hạt giống (chuẩn của màn thường), để thử thách thật sự khó hơn màn thường.
- Thắng lần đầu thì được **huân công**: màn 1–8 được 1, màn 9–16 được 2, màn 17–24 được 3, màn 25–32 được 4. Cả 32 thử thách cho tổng 80 huân công. Thắng lại không có thêm. Thua thì chỉ mất lính tử trận như thường.
- Kiểu của từng màn:

  | Kiểu | Màn |
  |---|---|
  | Giặc dữ | 1, 3, 4, 8, 12, 16, 19, 24, 28, 32 (các màn có trùm, cùng màn 1 và 3 vốn chưa cần tướng) |
  | Không tướng | 5, 7, 9, 11, 14, 17, 20, 22, 25, 27, 30 |
  | Hai binh chủng | 2, 6, 10, 13, 15, 18, 21, 23, 26, 29, 31 |

  Ở màn Hai binh chủng, thường bỏ binh chủng khắc loại giặc đông nhất của màn. Màn 25 trở đi có thể chỉ định lính nỏ.
- Màn 32 thử thách vẫn là cầm cự 90 giây.
- **Chọn tướng** (đợt 9 rà soát, chủ dự án chọn phương án khuyên dùng): bảng xếp quân thử thách cho chọn mọi **tướng truyện đã về, đời tới chương của màn** (`tuongChonDuoc`, `TUONG_CHUONG` ở `son.ts`): chương 1 Gióng; chương 2 thêm Sơn Tinh; chương 3 thêm An Dương Vương; chương 4 thêm Cao Lỗ; chương 5 thêm Hai Bà (một lựa chọn, chọn thì cả hai cùng ra, bà nào kiệt sức thì bà kia ra một mình). Tướng đời sau không đánh trận đời trước (lý do `tuongDoiSau`); tướng dã ngoại, tướng truyền thuyết vẫn chỉ đánh ở dã ngoại, Lôi đài. Tướng chọn sẵn là tướng của màn như cũ; màn 16 vẫn chỉ Sơn Tinh. Tướng của màn kiệt sức mà còn tướng khác chọn được thì thử thách vẫn đánh được (màn thường thì vẫn khóa như cũ). Chưa chọn ai mà mọi tướng chọn sẵn (tướng của màn và người ra thay) đều kiệt sức thì lấy tướng khỏe đầu tiên chọn được, bảng xếp quân chọn sẵn người ấy (`tuongMacDinh`; thử thách và đánh đồn đều vậy, sau duyệt PR đợt 9: không thì trận ra không tướng). Lời báo đỏ trước trận theo tướng sẽ ra trận: tướng ấy khỏe thì khỏi báo tướng chọn sẵn đang nghỉ, chỉ báo khi không còn ai ra trận (`warningsFor` ở `ui/canhBao.ts`). Phó bản thường giữ tướng của truyện (chương 2 vẫn chọn Sơn Tinh hay Gióng), Đấu thành không đổi.
- Chuẩn độ khó thêm một vế: người chơi thường **thua với mọi tướng chọn được** (tướng ấy khi đã hết truyện, `lateTuong` ở `testkit.ts`), không chỉ tướng chọn sẵn. Đo lại cả 40 thử thách: chỉ màn 36, 39 (Giặc dữ chương 5) quá dễ với Cao Lỗ hiển linh, nên nâng máu giặc màn 36 từ ×1,9 lên ×2,15, màn 39 từ ×1,5 lên ×1,6 (khoảng giữa hai ngưỡng: Cao Lỗ thắng tới ×2,0 và ×1,55; Hai Bà chơi giỏi thắng hết tới ×2,2 và ×1,65).

**Số cuối cùng** (`CHALLENGES` ở `defs.ts`, đo bằng `thuThach.test.ts`). Mỗi màn dò hai ngưỡng với 6 hạt giống: hệ số cao nhất mà người chơi giỏi còn thắng hết, hệ số thấp nhất mà người chơi thường đã thua phần lớn; rồi lấy khoảng giữa hai ngưỡng cho có khoảng an toàn cả hai phía.

| Màn | Kiểu | Máu giặc | Màn | Kiểu | Máu giặc |
|---|---|---|---|---|---|
| 1 | Giặc dữ, thêm giặc | ×3,2 | 17 | Không tướng | ×1,7 |
| 2 | Giáo binh + voi chiến, thêm giặc | ×4,15 | 18 | Giáo binh + voi chiến | ×3,2 |
| 3 | Giặc dữ, thêm giặc | ×3,8 | 19 | Giặc dữ | ×2,8 |
| 4 | Giặc dữ, thêm giặc | ×2,6 | 20 | Không tướng | ×1,1 |
| 5 | Không tướng | ×3,5 | 21 | Giáo binh + cung thủ | ×3,3 |
| 6 | Giáo binh + voi chiến | ×3,5 | 22 | Không tướng | ×0,95 |
| 7 | Không tướng | ×2,4 | 23 | Giáo binh + voi chiến | ×2,6 |
| 8 | Giặc dữ | ×2,35 | 24 | Giặc dữ | ×2,05 |
| 9 | Không tướng | ×3,15 | 25 | Không tướng | ×1,05 |
| 10 | Giáo binh + voi chiến | ×4 | 26 | Giáo binh + lính nỏ | ×3,15 |
| 11 | Không tướng | ×1,9 | 27 | Không tướng | ×0,85 |
| 12 | Giặc dữ | ×2,9 | 28 | Giặc dữ | ×2,2 |
| 13 | Giáo binh + cung thủ | ×4,1 | 29 | Voi chiến + lính nỏ | ×2,6 |
| 14 | Không tướng | ×1,4 | 30 | Không tướng | ×0,95 |
| 15 | Giáo binh + voi chiến | ×3 | 31 | Giáo binh + lính nỏ | ×3,1 |
| 16 | Giặc dữ | ×1,8 | 32 | Giặc dữ | ×3,3 |

Thử thách 2 (từ ×3,95) và 8 (từ ×2,2) nâng máu khi bãi chương 1 có vật cản (mục **Bãi chiến có vật cản**).

- Giặc đông nhất ở mọi màn đều là loại cung thủ khắc (lính giáo Ân, tôm binh, quỷ núi, lính Triệu, lính thủy). Nên màn Hai binh chủng bỏ cung thủ là chính; màn 13 và 21 bỏ voi chiến cho đỡ lặp.
- **Màn 1–4 thêm giặc** (chủ dự án chọn): màn thường ít giặc (màn 1 chỉ có 4 lính giáo Ân), quân mẫu 38 chỗ lại có Gióng hiển linh, nên nếu chỉ tăng máu thì phải tăng rất lớn (màn 1 tới ×58). Thử thách màn 1–4 có thêm giặc (`extra`), đông ngang màn 5–8; thẻ màn ghi quân giặc của thử thách:

  | Màn | Giặc của thử thách |
  |---|---|
  | 1 | 14 lính giáo, 7 cung thủ, 3 chiến xa (thêm 10 lính giáo, 7 cung thủ, 3 chiến xa) |
  | 2 | 12 lính giáo, 7 cung thủ, 2 chiến xa (thêm 7 lính giáo, 5 cung thủ, 2 chiến xa) |
  | 3 | 12 lính giáo, 7 cung thủ, 3 chiến xa (thêm 7 lính giáo, 4 cung thủ, 2 chiến xa) |
  | 4 | 12 lính giáo, 7 cung thủ, 3 chiến xa, phó tướng (thêm 7 lính giáo, 4 cung thủ, 2 chiến xa) |

- Thử thách Không tướng ở chương 3, 4 có hệ số thấp hơn màn thường, có màn dưới ×1: mất tướng là thiệt lớn nhất, vì màn thường đã cân theo tướng.

**Những chỗ làm thêm, chủ dự án đã duyệt** (tài liệu trước chưa nói rõ):
- Tướng khi đánh thử là tướng người chơi có **khi đã hết truyện**: chương 1 Gióng hiển linh có Nhổ tre, chương 2 Sơn Tinh hiển linh dời được non, chương 3 và màn 25 An Dương Vương hiển linh có Rùa Vàng, màn 26–32 Cao Lỗ có Lệnh bắn. Chuẩn đã tính binh khí rèn đủ 2 bậc (cuối chương 3), nên thử thách là việc chơi về sau. `thuThach.test.ts` canh tướng này đúng là tướng `heroFor` chọn khi đã qua màn 32.
- Thắng thử thách chỉ có huân công: không có của cải, không mở màn, không kể truyện, không có lễ vật.
- Thử thách Không tướng không cần tướng của màn: tướng đang nghỉ vẫn đánh được.
- Quân mẫu Hai binh chủng chia đôi 38 chỗ cho hai binh chủng (vd. 20 giáo binh và 6 voi chiến).
- Huân công cộng cả vào đòn kỹ năng của tướng (nhánh tướng), như Đền Phù Đổng.
- Chip 🎖 có từ khi thắng màn đầu tiên. Thanh trên trong trận ghi kiểu thử thách; bảng nơi ở (nút Luyện) ghi bậc huân công của binh chủng, cạnh bậc binh khí.

**Huân công**

- Bảng **Huân công** mở từ bản đồ phó bản. Có 5 nhánh: giáo binh, cung thủ, voi chiến, lính nỏ, tướng. Mỗi nhánh 3 bậc.
- Giá bậc 1, 2, 3 là 3, 5, 8 huân công. Một nhánh hết 16, cả 5 nhánh hết đúng 80, bằng số huân công của cả 32 thử thách.
- Mỗi bậc thêm **4% máu và sức đánh** cho binh chủng ấy. Nhánh tướng thì cho mọi tướng. Có tác dụng ở phó bản, thử thách, đánh đồn, giữ kinh đô, Đấu thành (dã ngoại, Lôi đài, trận đảo không tính; thẻ Sức mạnh của bảng Tướng ghi rõ), cộng thêm vào phần của rèn binh khí, Đền và phúc lành Tết.
- Chuẩn cân bằng của màn thường và của thử thách đều tính không có huân công.
- Dáng: chip 🎖 trên bản đồ phó bản ghi số huân công đang có. Thẻ màn có thử thách đã thắng thì có ngôi sao đồng.

- Bản lưu lên **phiên bản 15**: thêm thử thách đã thắng, huân công đang có, bậc huân công từng nhánh (`thuThach`).
- Test: mở thử thách sau khi thắng màn; luật từng kiểu; huân công chỉ cho một lần; mua bậc; tăng sức vào trận; mọi thử thách đạt chuẩn; nâng bản lưu cũ lên.

### Nhiệm vụ Lạc hầu chương 4

10 nhiệm vụ nối sau 40 nhiệm vụ của ba chương trước. Nối vào cuối danh sách thì không làm xô lệch số thứ tự nhiệm vụ của người đang chơi. Mỗi PR nối thêm phần của mình, đúng thứ tự dưới đây.

| Số | Nhiệm vụ | Thưởng | PR |
|---|---|---|---|
| 40 | Lên Điện cấp 8 | 2000 gạo, 2000 vỏ ốc | 1 |
| 41 | Ghép một lầu nỏ | 1500 đất đá, 400 sắt | 1 |
| 42 | Dựng 4 ụ nỏ | 1200 vỏ ốc, 300 sắt | 2 |
| 43 | Luyện 4 lính nỏ | 1500 gạo, 300 sắt | 2 |
| 44 | Đánh lui một đợt thủy binh ở kinh đô | 1500 vỏ ốc, 450 sắt | 2 |
| 45 | Qua màn 25 | 1500 gạo, 1200 vỏ ốc | 3 |
| 46 | Qua màn 28 | 1800 gạo, 1200 đất đá | 3 |
| 47 | Qua màn 30 | 1500 vỏ ốc, 500 sắt | 3 |
| 48 | Hộ giá ra biển (qua màn 32) | 3000 gạo, 3000 vỏ ốc | 3 |
| 49 | Dựng Đền Cuông | 2200 đất đá, 700 sắt | 3 |

Thưởng khoảng gấp rưỡi nhiệm vụ chương 3. Nhận xong nhiệm vụ cuối của phần đã làm thì bảng Lạc hầu báo đã xong như hiện nay, chờ PR sau nối tiếp.

### Thứ tự làm chương 4

1. **Duyệt tài liệu này** (mọi con số và dáng ở trên). Chủ dự án đã duyệt.
2. **PR 1** (đã làm): Điện cấp 8, công trình cấp 8, lầu nỏ. Bản lưu v10.
3. **PR 2** (đã làm, trên bản đồ mới): lính nỏ và trại nỏ, ụ nỏ, thủy binh Triệu đánh kinh đô, đoạn truyện "Cầu hôn". Bản lưu v13.
4. **PR 3** (đã làm): Cao Lỗ, màn 25–32, bốn đoạn truyện còn lại, Đền Cuông, mẫu kinh đô chương 4 (vẽ trên bản đồ mới), màn hình Hết truyện. Bản lưu v14.
5. **PR 4** (đã làm): thử thách phó bản và huân công. Bản lưu v15.

PR 2 làm sau kế hoạch Kinh đô lớn PR 1–2 (lưới 55×55 bản lưu v11, khoảnh tự chọn v12), vì thủy binh Triệu cập bờ cần bản đồ mới. Kinh đô lớn PR 4 (cây, đá mọc) làm sau cùng, lấy bản lưu v17.

Mỗi PR: chạy `npm test` và `npm run build`; sửa `src/render/` hay `src/ui/` thì chụp kiểm tra ở khổ điện thoại; sau đó ghi số cuối cùng vào tài liệu này.

## Kế hoạch: kinh đô lớn, công trình to, mở đất bằng khoảnh (chủ dự án đã duyệt, đã làm)

Chủ dự án thấy bản đồ kinh đô nhỏ, công trình sát nhau, bố cục xấu, và muốn công trình to hơn cho có tầm vóc. Chủ dự án nhờ tham khảo các game cùng thể loại rồi chọn qua hai lượt hỏi.

**Vì sao chật** (khảo sát code):
- Đất tối đa 26×26. Xây đủ giới hạn thì kín 104% đất ở Điện 7–8, phần lớn là lũy, đê, thành, bẫy.
- Nền mô hình phủ 92–100% ô móng, mái từ cấp 5 tràn qua mép, nên hai nhà cạnh nhau liền thành một mảng.
- Giữa các nhà không có cây cỏ, đá hay lối đi. Mẫu kinh đô và người chơi mô phỏng xếp liền khối.

**Học cơ chế từ game cùng thể loại:**
- Forge of Empires, Elvenar: đất chia khoảnh, mở theo tiến trình rồi trả tiền; người chơi chọn chỗ đặt, miễn sát đất cũ.
- Hay Day, Township: đất đã mở thỉnh thoảng mọc cây, đá để dọn lấy chút thưởng.
- Clash of Clans: quanh mô hình có viền cỏ, nên đặt sát nhau vẫn thoáng.

### Những điều đã chốt

- **Công trình to hơn một ô mỗi chiều**: 2×2 thành 3×3, 3×3 thành 4×4, Điện 4×4 thành 5×5. Công trình 1 ô giữ 1 ô: lũy, đê, thành, bẫy chông, chòi canh, lầu nỏ (chòi canh, lầu nỏ vẽ cao hơn cho cân).
- **Lưới 55×55**:
  - hai ô ngoài cùng phía bắc và phía tây luôn là rừng, làm chỗ giặc xuất phát;
  - đất chia **10×10 khoảnh 5×5**, phủ ô 2..51;
  - sông rộng 3 ô, từ ô 52; nước vẽ rộng 7 ô, bờ bên kia từ ô 59 (chỉ để vẽ, cho bến cấp 8 và thuyền neo vừa giữa dòng; từ bản lưu 18 sông trong lưới rộng 7 ô, bờ bên kia là đất thật, xem Kế hoạch: vùng đất bên kia sông).
- **Điện 5×5 ở ô (37, 37)**, đúng một khoảnh. Game mới mở sẵn 16 khoảnh ở góc sông (20×20 ô). Điện cách rìa rừng 5 ô, cách sông 10 ô. (Từ bản lưu 20 Điện 10×10 ở ô (32, 32), mở sẵn 25 khoảnh; xem mục Điện Vua Hùng 10×10.)
- **Mở đất bằng khoảnh tự chọn**:
  - chạm khoảnh rừng sát đất đã mở (4 hướng), trả gạo và vỏ ốc, đất mở ngay;
  - số khoảnh được mở theo cấp Điện: 18, 24, 32, 38, 48, 60, 72, 80 (sau chủ dự án bỏ lượt: phát thoải mái, xem mục Khoảnh đất);
  - giá 2–3% giá lần nâng Điện kế tiếp, nhích dần trong cùng cấp (chủ dự án chọn khi làm PR 2; kế hoạch đầu ghi 1–1,5%, tính ra rẻ như cho không; sau đổi thành giá tăng từng nấc theo số khoảnh đã phát); không tốn sắt hay đất đá;
  - không phát được khi có giặc hay lũ, kể cả lúc trinh sát báo;
  - khoảnh ven sông thêm chỗ đặt bến nhưng dễ ngập, khoảnh trên đồi an toàn lũ.
- **Độ thoáng ước tính** (xây đủ giới hạn):

  | Điện | Đất (ô) | Nhà cửa chiếm | Tính cả lũy, đê, thành |
  |---|---|---|---|
  | 1 | 450 | 23% | 29% |
  | 3 | 800 | 30% | 40% |
  | 5 | 1200 | 33% | 44% |
  | 6 | 1500 | 32% | 48% |
  | 7 | 1800 | 30% | 54% |
  | 8 | 2000 (≈45×45) | 27% | 48% |

- **Giới hạn số đoạn** lũy, đê, thành tăng chừng 40% vì vòng quanh kinh đô dài hơn; giá mỗi đoạn giữ nguyên.
- **Trận giữ kinh đô**: tầm bắn, tốc độ, bán kính kỹ năng tính bằng ô nhân một hệ số chừng 1,4. Trận ngoài bãi giữ nguyên.
- **Khoảng thở**:
  - mô hình phóng theo móng mới, nền chừng 85% ô móng, chừa viền cỏ; người làm giữ cỡ người thật (sau đó mười một loại vẽ lại trên trọn móng, xem mục Vẽ lại công trình trên móng);
  - trang trí ô trống (khóm cỏ, hoa dại, đá nhỏ), chỉ để nhìn; không tự vẽ lối đất nữa vì người chơi đã tự trải đường được (xem mục Đường đi và đồ trang trí);
  - cây, đá thỉnh thoảng mọc trên ô trống, chạm để dọn lấy chút gạo hay đất đá.
- **Bản lưu cũ** tự xếp lại theo mẫu kinh đô của chương đang chơi, miễn phí, giữ cấp và người làm. Đoạn lũy, đê, thành, bẫy không còn chỗ thì trả lại giá dựng; đất đã đắp trả lại đất đá.
- Tự chọn, chủ dự án có thể đổi:
  - rừng chưa mở giặc vẫn đi qua được;
  - không thêm nhiệm vụ Lạc hầu, chỉ hiện gợi ý lần đầu được phát rừng;
  - tiền trả lại khi nâng bản lưu được vượt sức chứa kho.

### Thứ tự làm

1. **PR 1: kinh đô lớn, công trình to** (đã làm, bản lưu v11): ô móng mới, lưới 55×55, địa hình giãn theo, giới hạn lũy/đê/thành, trận giữ kinh đô theo bản đồ mới, vẽ lại ba mẫu kinh đô có lối đi (sau đó làm lại cho giãn theo đất từng cấp Điện, xem mục Mẫu kinh đô), mô hình phóng to có viền cỏ, camera, nâng bản lưu xếp theo mẫu. Đất tạm mở theo hình vuông ở góc sông, cạnh 20, 25, 25, 30, 35, 40, 40, 45 theo cấp Điện (khớp lưới khoảnh). Chi tiết đã làm:
   - **Địa hình**: ba ô sát sông là bãi bồi bậc 0 (vừa một bến 3×3), dốc vào đồi dài hơn; nhiễu tính bằng hàm băm nên không phụ thuộc cỡ lưới.
   - **Chọn chỗ dựng** (`findSpot` trong `game.ts`): người chơi mô phỏng và gợi ý chỗ đặt tỏa dần từ Điện ra (công trình một ô thì từ góc vùng đất phía rừng), ưu tiên chỗ có viền trống một ô quanh móng (lũy, đê, thành, bẫy, chòi canh không tính), hết chỗ thoáng mới đặt sát.
   - **Trận giữ kinh đô**: tầm bắn, tốc độ, bán kính kỹ năng nhân 1,4 (`RAID_SCALE`, cả hình vẽ kỹ năng); giặc trên bộ xuất phát ở dải cách sông như trước nhân 1,4, luôn ngoài vùng đã khai phá (`raidSpawnBand`); dải báo giặc, ma trơi, camera lướt tới đều theo dải ấy. Test độ khó chương 2, 3 vẫn đạt chuẩn mà không phải chỉnh thêm.
   - **Giới hạn**: lũy 40, 70, 100, 130, 150, 170, 180, 180; đê 130 tới cấp 5, rồi 140, 150; thành Cổ Loa 220 tới cấp 5, rồi 230, 240 (ba vòng của mẫu Cổ Loa lúc đầu cần 216 đoạn; mẫu giãn theo đất cần 180 ở Điện 5, 200 ở Điện 6–7, 220 ở Điện 8). Nay 240 tới Điện 8, rồi 250, 260 (thành cách nhà 2 ô, ba vòng cần 236 đoạn).
   - **Mô hình**: phóng cả mô hình theo tỉ lệ móng mới rồi thu còn chừng 88% (ruộng 95%, bến 92%), cùng một hệ số ở mọi cấp nên giữ tỉ lệ dáng cấp 6–8 đã duyệt; người làm giữ cỡ người thật; chòi canh to hơn 15%, lầu nỏ 12%. Sau đó mười một loại vẽ lại trên trọn móng thay cho cách phóng (xem mục Vẽ lại công trình trên móng).
   - **Camera**: mặc định thấy chừng 20 ô bề ngang, thu nhỏ được tới khi thấy trọn kinh đô 45×45; lần đầu mở game nhìn vào giữa vùng đất đã khai phá; kéo trong vùng đất ấy; bóng nắng theo chỗ đang nhìn, sương mù lùi xa khi thu nhỏ.
   - **Nâng bản lưu** (`xepLai.ts`): bản lưu còn ở kinh đô nhỏ (Điện ở ô 16, 16, độ cao 30×30) dựng lại theo mẫu của chương đang chơi (chương 4 dùng mẫu Cổ Loa), miễn phí, giữ cấp, người làm, hư hỏng; công trình không có chỗ trong mẫu thì vào chỗ trống gần Điện nhất. Lũy, đê đã có thì dựng đủ dải theo mẫu; thành Cổ Loa xếp từ vòng trong ra và dựng nốt cho đủ số vòng kinh đô cũ đã có. Đoạn thừa trả lại giá đã bỏ ra; đất đã đắp và nền đã đắp trả lại đất đá (tính theo địa hình cũ). Trận giữ kinh đô đang dở lùi về lúc trinh sát báo, trả lại của bị cướp. Vào game thì báo một lần kinh đô đã dựng lại và phần hoàn lại.
   - **Bảng mẫu kinh đô**: bản đồ thu nhỏ vẽ lên canvas một lần cho mỗi mẫu và cấp Điện.
2. **PR 2: khoảnh tự chọn** (đã làm, bản lưu v12): xem mục Khoảnh đất. Bảng Khoảnh rừng, cọc mốc, phát rừng, người chơi mô phỏng phát rừng khi hết chỗ thoáng, giá 2–3% giá nâng Điện kế tiếp (sau đổi: bỏ lượt, giá tăng từng nấc).
3. **PR 3: trang trí ô trống** (đã làm, chỉ hình vẽ, không nâng bản lưu): khóm cỏ, hoa dại, đá nhỏ theo hạt giống từng ô, trên ô trống đã mở không có công trình, đường hay đồ trang trí; vẽ theo lô. Không tự vẽ lối đất: người chơi tự trải đường (xem mục Đường đi và đồ trang trí). Chi tiết đã làm:
   - **Ba loại, mỗi loại vài mẫu**: khóm cỏ lá nhọn ba dáng, xanh sẫm hơn nền cỏ; hoa dại ba màu (cúc dại vàng, hoa trắng nhụy vàng, trinh nữ bông tròn hồng tím); đá nhỏ hai dáng (một mẫu có rêu), chân đá có vài lá cỏ.
   - **Mật độ**: gần Điện người qua lại nhiều nên thưa, càng xa càng rậm. Trong chừng 4 ô quanh tâm Điện chỉ chừng 22% ô trống có cỏ, 5% có hoa, 4% có đá; rậm dần tới chừng 18 ô. Ở chỗ rậm nhất, mỗi ô trống có chừng 62% cơ hội mọc một khóm cỏ (một phần ba số ấy có thêm khóm thứ hai), 16% có khóm hoa, 9% có đá. Một ô không quá 4 món.
   - **Theo hạt giống từng ô**: dựng hay dỡ công trình chỗ khác không làm cỏ chỗ này đổi chỗ; mọi món nằm trọn trong ô, hai món cùng ô không chồng nhau. Món đứng trên mặt ô, kể cả ô đã đắp cao.
   - **Nhẹ máy**: mỗi mẫu một lần vẽ (InstancedMesh có viền mực mảnh), không đổ bóng; khóm cỏ 48–64 tam giác, hoa 216–256, đá 132–156. Cảnh Điện 8 thêm chừng 16 lệnh vẽ, 0,7% số tam giác. Chỉ vẽ lại khi đất mở thêm, bậc đất đổi hay công trình thêm, bớt, dời.
4. **PR 4: cây, đá mọc trên ô trống** (đã làm, bản lưu v17; số và các mục tự chọn dưới đây chờ chủ dự án duyệt): không mọc trên ô có đường hay đồ trang trí; khoảnh vừa phát có sẵn 1–2 cái. Luật ở `cayDa.ts`, số ở `defs.ts` (`CAY_DA_*`). Chi tiết đã làm:
   - **Hai loại, mỗi loại ba dáng**: cây dại (bụi chuối có buồng chuối xanh và bắp chuối, bụi sim chín tím lẫn hoa sim, cây sung con sai quả) dọn được gạo; tảng đá (tảng to có rêu, ba hòn chụm nhau, tảng dẹt có dương xỉ) dọn được đất đá. 60% số mọc là cây.
   - **Nhịp mọc**: theo đồng hồ chơi, cái đầu sau 3 phút (game mới hay bản lưu vừa nâng), rồi cứ 4 phút một cái, tới khi kinh đô có 8 cái thì thôi. Mọc trên một ô trống bất kỳ đã mở. Không mọc lúc vắng mặt; đang có giặc (cả lúc trinh sát báo) thì chờ giặc đi.
   - **Khoảnh vừa phát** có sẵn 1–2 cái trên các ô trong khoảnh, kể cả khi kinh đô đã đủ 8 cái.
   - **Chạm để dọn**: được của theo cấp Điện, không vượt sức chứa kho. Từ Điện 5 trở lên bằng chừng 10–15 giây sản lượng của kinh đô (Điện 5 làm ra chừng 670 gạo, 420 đất đá mỗi phút); ở các cấp đầu kinh đô còn làm ra ít nên dọn đáng hơn:

     | Điện | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
     |---|---|---|---|---|---|---|---|---|---|---|
     | Cây dại (gạo) | 20 | 35 | 60 | 90 | 130 | 190 | 270 | 380 | 530 | 740 |
     | Tảng đá (đất đá) | 10 | 18 | 30 | 45 | 65 | 95 | 135 | 190 | 265 | 370 |

   - **Không chặn gì**: dựng công trình, trải đường, đặt đồ trang trí, áp mẫu kinh đô đè lên thì dân dọn luôn, không được của; giặc đi qua được. Trang trí ô trống (khóm cỏ, hoa, đá nhỏ) né ô có cây đá.
   - **Lạc hầu gợi ý một lần** khi cái đầu tiên mọc: chạm vào để dọn. Dọn xong thì báo của được.
   - **Hình vẽ** ở `render/cayDa.ts`: to hơn trang trí ô trống cho dễ thấy, dễ chạm, gọn trong một ô. Cái đã lớn gộp một lô (một lần vẽ); cái mới mọc vẽ riêng, lớn dần lên rồi vào lô. Cảnh Điện 8 có 8 cái thêm 3 lệnh vẽ, chừng 0,4% số tam giác.
   - **Người chơi mô phỏng** không dọn cây đá, nên nhịp lên Điện và sổ thu chi giữ nguyên. Người chơi thật dọn hết thì mỗi giờ được chừng 9 cây, 6 đá; ở Điện 5 là chừng 3% gạo, 1,5% đất đá làm ra trong giờ ấy.
   - **Tự chọn, chủ dự án có thể đổi**: nhịp mọc (4 phút) và số tối đa (8); bảng của được; cây chỉ cho gạo (không cho gỗ); dựng đè thì mất của chứ không được; chỉ mọc khi yên giặc.

Chương 4 PR 2, PR 3 đã làm trước PR 3–4 của kế hoạch này (chỉ cần bản đồ mới của PR 1–2).

## Vẽ lại công trình trên móng (chủ dự án đã duyệt, đã làm)

Kinh đô lớn lúc đầu chỉ phóng mô hình cũ theo móng mới (`footScale`). Chủ dự án muốn công trình to hơn bằng cách **vẽ lại bố cục**, không chỉ phóng to, và đã duyệt bản vẽ bố cục từng công trình ở `docs/bo-cuc-cong-trinh.md`. Phần vẽ này làm song song với kinh đô lớn trên một bản đồ 38×38 (PR #27); `main` đã chọn lưới 55×55 của kinh đô lớn nên chỉ lấy phần vẽ sang. Cỡ móng hai bên trùng nhau (Điện 5×5; ruộng, ruộng nếp, doanh trại, đền 4×4; còn lại 3×3), nên bản vẽ dùng nguyên.

### Nguyên tắc

- **Không phóng to mô hình cũ.** Người, thú, đồ vật giữ cỡ. Móng rộng hơn để bày sân, lối, rào và cảnh phụ.
- **Bản vẽ ô con**: mỗi móng chia thành ô con bằng nửa ô (3×3 thành 6×6 ô con). Bản vẽ viết ngay trong code (`Lot` ở `src/render/lot.ts`); mỗi phần đứng vào khối chữ của nó, nên bản vẽ trong tài liệu và code là một.
- **Cao ở sau, thấp ở trước**: nhà chính, lò, núi, chòi về phía sau bên trái; sân, ruộng, chiếu, ao về phía trước bên phải, vì camera mặc định nhìn từ góc trước bên phải.
- **Mặt trước rõ**: lối đi, cổng hay chỗ hở ở giữa cạnh trước.
- **Lên cấp thì móng lấp dần** (đã bỏ với công trình giản lược, xem mục Giản lược công trình: một mái chính): cấp thấp móng còn thưa, mỗi cấp thêm một phần lớn đứng ở chỗ riêng của nó thay vì chen vào giữa. Không thu tâm ở cấp 6–8 như dáng cũ (`setSpread`, `edgeOf`): nhà chính chừa lề trong khối của nó để to dần tại chỗ.
- Mái theo cấp, viền mực, hoa văn giữ nguyên. Chỗ đứng của người làm vẽ lại theo bản vẽ, rải khắp móng; số người giữ như cũ.
- Sân đất nện phủ trọn móng, sáng hơn đất trồng để thấy ranh móng giữa cỏ.

### Bố cục

| Công trình | Bố cục | |
|---|---|---|
| Điện Vua Hùng | cung điện có sân chầu: nhà chính lùi về sau, lối đá từ cổng lên thềm, lầu trống hai góc trước; thêm cổng (cấp 4) và chái trái (cấp 7) | đã vẽ |
| Ruộng lúa | bốn thửa vuông, bờ chữ thập; cấp 1 mới khai hai thửa sau; chòi, trâu, guồng, miếu ở bốn góc; ao cò giữa bốn thửa | đã vẽ; đã giản lược (luống lúa, một chòi canh) |
| Bến chợ thuyền | ba dải ra sông: kho, chợ hai dãy sạp có lối giữa, sàn bến; lối chợ thẳng ra cầu tàu; thuyền nhỏ, thuyền buôn (cấp 6) và thuyền buôn thứ hai (cấp 8) neo theo cầu tàu | đã vẽ; đã giản lược (nhà chợ mở, lối chợ, cầu tàu) |
| Nhà sàn | nếp nhà có vườn: nhà chính góc sau, nhà phụ, hiên, chum nước, vườn rau góc trước | đã vẽ; đã giản lược (một nhà sàn to, cây cau) |
| Bãi đất đá | mỏ đá bên gò: hố đá bậc thang góc sau, tời, xe đá, lò gạch, cần vọt | đã vẽ; đã giản lược (hố đá, lán, một chồng đá) |
| Lò rèn | lò nón góc sau, lán đe phía sau, sân làm việc giữa, lò luyện thứ hai, giá binh khí, sân đúc đồng | đã vẽ; đã giản lược (lò nón, lán đe) |
| Kho thóc | vựa chính, vựa phụ, cót quây ba phía quanh sân phơi thóc | đã vẽ; đã giản lược (một vựa to, sân phơi, cót) |
| Doanh trại | nhà dài suốt phía sau, sân tập rộng giữa cho tướng đứng, đài tướng và chòi trống bên phải, rào cọc nhọn từ cấp 3; thêm nhà dài thứ hai (cấp 4) | đã vẽ |
| Trại giáo, trại cung, chuồng voi | hai lều chữ A và sân cọc rơm; lán một mái và trường bắn ngang hai bia; mái chóp và sân voi có máng, đống cỏ | đã vẽ |
| Ba đền | đền lùi về sau, sân có tượng, cổng nhỏ; Phù Đổng thêm bụi tre đằng ngà, ao vết chân ngựa; Tản Viên thêm suối từ núi; Cổ Loa có cổng đất nện kiểu cổng thành | chủ dự án đã vẽ lại theo sự tích (Võ miếu lửa sắt và tre đằng ngà; đền đá Tam Sơn Ba Vì và suối thác; Loa thành xoắn ốc và điện vòm mai Rùa Vàng), vẫn vẽ theo móng cũ rồi phóng theo móng |
| Ruộng nếp | ba thửa dài thấp dần ra trước | chủ dự án đã làm lại chi tiết bông nếp, vẫn vẽ theo móng cũ rồi phóng theo móng |
| Vườn, chuồng lợn, bếp | khóm lá dong và hai luống đậu dài; chuồng góc sau và sân lợn chạy, vũng bùn; gian bếp mái cao, nồi thò ra trước, chiếu gói bánh rộng | đã vẽ |

- Lạc hầu, lính gác, tướng (Gióng lúc nhỏ, Sơn Tinh lúc cầu hôn, An Dương Vương cùng cột đá thề), cây nêu, dây cờ và mâm bánh ngày Tết nay ở trong sân chầu của Điện (từ bản lưu 20 sân chầu rộng hơn, có Vua Hùng ngồi ngai vàng; xem mục Điện Vua Hùng 10×10). Bỏ luật "ô trước Điện có công trình khác thì không dựng cây nêu".
- Tướng ở doanh trại đứng giữa sân tập.
- Thuyền buôn ghé đậu dọc dòng, cách bờ 3,5 ô, ngoài các thuyền neo của bến (chìa ra chừng 2,8 ô), còn chừa luồng thuyền sát bờ bên kia.
- Đo ở khổ điện thoại (trước → sau): ván mới 56 lệnh vẽ, 1,57 triệu tam giác (không đổi); kinh đô chương 1 Điện 5: 505 → 511 lệnh vẽ, 1,48 → 1,51 triệu tam giác; Điện 8: 1055 → 1042 lệnh vẽ, 1,54 → 1,61 triệu; mẫu Cổ Loa Điện 7: 1020 → 1021 lệnh vẽ, 1,72 → 1,78 triệu.

### Code

- `src/render/congTrinh/`: mỗi công trình đã vẽ lại một tệp (bản vẽ, mô hình, chỗ đứng người, khung chụp; bến thêm thuyền neo `benDocks`), phần dùng chung ở `chung.ts`, bảng tra `CONG_TRINH` và `lotModel` ở `index.ts`. `lotModel` dựng mô hình đặt vừa móng cho mọi loại: loại đã vẽ lại thì dựng thẳng, loại khác thì phóng dáng cũ theo móng.
- Dáng cũ của mười bốn loại đã vẽ lại (`makeDien`...) còn ở `buildings.ts` chỉ để `node scripts/chup-cong-trinh.mjs` chụp so dáng cũ phóng theo móng với dáng vẽ lại, ở cả 8 cấp; game không dùng.
- `footprint.test.ts` canh mô hình không tràn quá nửa ô ra ngoài móng, bản vẽ đúng cỡ móng, và bến cùng thuyền neo không chạm bờ bên kia.

### Thứ tự làm

1. **Mười một loại** (đã làm): Điện, ruộng, bến, nhà sàn, bãi đất đá, lò rèn, kho, doanh trại, trại giáo, trại cung, chuồng voi; cảnh Tết, tướng, thuyền buôn theo bố cục mới.
2. **Ba đền, bốn công trình Hội Tết** (đã làm):
   - ba đền và ruộng nếp: chủ dự án đã vẽ lại dáng (ba đền theo sự tích, ruộng nếp chi tiết bông nếp), vẫn vẽ theo móng cũ rồi phóng theo móng;
   - vườn đậu lá dong, chuồng lợn, bếp gói bánh: vẽ lại trên trọn móng ở `congTrinh/` theo bản vẽ. Người ngồi gói bánh ngày Tết nay ngồi trên chiếu trong móng bếp (`BEP_TET_SEAT`).
   - Dáng cũ còn trong `buildings.ts` để chụp so; bỏ khi không cần so nữa.

## Giản lược công trình: một mái chính (chủ dự án chọn kiểu 2, đang làm)

Người chơi thử chê công trình nhiều chi tiết, rối mắt. Khảo sát ở độ phóng mặc định trên điện thoại (Điện 5, 8, 10): rối nhất là viền mực quanh vật nhỏ, ruộng lúa (mỗi khóm lúa một khối có viền), và từ cấp 7 mỗi móng 3–5 mái ngói cam cùng màu nên không thấy ranh từng công trình. Đồ lặt vặt trên sân rối ít hơn tưởng; người, hoa văn, đuốc gần như không gây rối. Chủ dự án xem ba kiểu vẽ thử (gọn sân; một mái chính; khối đồ chơi) cạnh dáng cũ và chọn **kiểu 2, một mái chính**, cho mọi công trình.

### Nguyên tắc

- **Một khối chính** to (nhà, vựa, hố đá, bốn thửa ruộng) chiếm phần lớn móng, lùi về sau bên trái; **tối đa một phần phụ** thấp, mái tranh hay không mái, để không tranh màu với khối chính. Sân trước để trống, có lối đi.
- **Lên cấp**: khối chính to dần tới cấp 5, cao dần ở cấp 6–8, đổi mái theo cấp; có thể đổi dáng khối chính ở một mốc (nhà sàn cấp 7 thành nhà mái thuyền). Không thêm nhà, không thêm đồ nhỏ theo cấp.
- **Mái theo cấp** giữ như mục Phong cách, trừ dải đồng hoa văn cấp 9 (bỏ, vì ở độ phóng mặc định chỉ là một vệt vàng); chim Lạc cấp 10 giữ.
- **Vật nhỏ còn lại** (bậc thang, cây cau) viền mảnh; lúa không viền.
- **Không đổi luật**: móng, số người làm, cổng, lối đi `,` trong bản vẽ ô con, thuyền neo giữ nguyên. Chỗ đứng người làm dời cho khỏi đứng trong nhà. Dáng nhận diện mỗi loại giữ (nhà sàn mái tròn hay mái thuyền, kho thân tròn mái nón, lò nón...).
- Chưa đụng lớp cảnh (dân, cỏ hoa ô trống, cây đá, đuốc, đường); sửa công trình xong, chụp lại, còn rối mới xét ở kế hoạch riêng.

### Thứ tự làm (mỗi đợt một commit trong cùng PR, có ảnh chụp kiểm tra)

1. **Nguyên tắc và bốn loại đã vẽ thử** (đã làm): nhà sàn, kho thóc, bãi đất đá, ruộng lúa. Kinh đô Điện 8: 951 → 911 lệnh vẽ, 3,4 → 2,55 triệu tam giác.
2. **Lò rèn, xưởng mộc, nhà thợ hồ, nhà thuốc nam** (đã làm). Lò rèn: lò nón và lán đe một mái. Xưởng mộc: lán mở dài, gỗ dưới lán, giá cưa. Nhà thợ hồ thành nhà tường gạch (để không giống lán xưởng mộc), đoạn tường đất nện. Nhà thuốc: nhà sàn lang y, lán chõng mái tranh (giữ chõng thương binh), luống thuốc phẳng, cối giã. Dùng chung `maiGon`, `MAI_TRANH`, `lanMo` ở `congTrinh/chung.ts`.
3. **Vườn đậu lá dong, chuồng lợn, bếp gói bánh** (đã làm): vườn còn khóm lá dong và luống đậu phẳng không viền, cấp 3 lều phơi; chuồng lợn còn chuồng mái tranh, máng, mỗi cấp thêm một lợn lớn (bỏ rào tre, lợn con); bếp còn gian bếp mái tranh từ cấp 1 và chiếu gói bánh (bỏ củi, chồng lá dong, chõng tre, cối giã). Ruộng nếp chưa làm: chủ dự án đã tự làm lại chi tiết bông nếp, chờ chủ dự án quyết có giản lược không.
4. **Bến chợ thuyền, làng chài, bến thuyền khơi** (đã làm; giữ chỗ thuyền neo, mặt trước ra sông): bến chợ còn nhà chợ mở (`lanMo`) phía sau, lối chợ, sàn bến, cầu tàu (bỏ sạp chợ, kho hàng, cờ, đống hàng); làng chài còn lều chài (cấp 4 nhà sàn), bờ ván, vó bè (bỏ giàn phơi cá, giá phơi lưới, chum mắm, sạp chợ cá, miếu); bến thuyền khơi còn kho hải sản sàn cao, đụn vỏ ốc, cầu tàu, cầu ván (bỏ giàn lưới, tời, chum, đá neo, chòi lửa hiệu, miếu cá Ông).
- Giữ nguyên: Điện, doanh trại, bốn nơi ở (khảo sát không thấy rối), các đền, Hồ Kim Quy, Đền Rồng Tiên (mỗi thứ một cái, là điểm nhấn), công trình móng một ô. Chủ dự án muốn giản lược thêm loại nào thì thêm một đợt.

## Kế hoạch: cổng thành, xưởng mộc, làng chài (chủ dự án đã duyệt, đã làm)

Chủ dự án muốn thêm ba công trình: cổng thành, xưởng mộc (thợ mộc, gỗ), làng chài (thuyền đánh cá, ngư dân, cá). Chủ dự án đã chốt hướng qua năm câu hỏi:

- **Gỗ là tài nguyên thứ năm**: tích trong kho, có ô trên dải tài nguyên, dùng cho các công trình mới. Giá công trình cũ giữ nguyên.
- **Cá là thức ăn thay gạo**: không tích trữ, không có chip. Dân và lính ăn cá trước, thiếu mới ăn gạo.
- **Cổng thành là cửa trong vòng tường**, trên lầu cổng có lính bắn.
- **Mở rải theo chương**: xưởng mộc, làng chài có từ chương 1; cổng thành có từ chương 3.
- **Cổng hút giặc**: khi giữ kinh đô, quân ta vẫn đi thẳng xuyên tường như bây giờ, nên độ khó các đợt giặc cũ giữ nguyên. Giặc tìm đường thấy qua cổng dễ hơn phá tường, nên dồn về cổng.

Chủ dự án đã duyệt mọi con số và dáng dưới đây trước khi viết code. Như các lần trước, khi làm được chỉnh trong khoảng ±20% để khớp nhịp đo bằng test, làm xong thì ghi số cuối cùng. Cả ba phần đã làm: gỗ và xưởng mộc (PR 1), làng chài (PR 2), cổng thành (PR 3); số giữ như đề xuất.

### Gỗ 🪵

- Tài nguyên thứ năm, dùng chung sức chứa kho với bốn loại kia. Ô gỗ trên dải tài nguyên chỉ hiện từ khi mở xưởng mộc (Điện 2), hay khi đã có gỗ (phát rừng ở Điện 1).
  - Dải tài nguyên ghi số gọn nên năm tài nguyên, dân và nút cài đặt vừa một hàng cả ở màn ngoài Fold5 (344 điểm).
- **Nguồn vào**:
  - xưởng mộc;
  - phát rừng: mỗi khoảnh phát xong cho số gỗ bằng nửa số gạo của giá khoảnh ấy (Điện 1–3: 10 gỗ, Điện 5: 40–60, Điện 7: 105–155);
  - thuyền buôn: kinh đô đã có xưởng mộc thì có **thêm một lời mời thứ tư** về gỗ (mua gỗ hay bán gỗ lấy một thứ khác); ba lời mời kia giữ nguyên như trước. Giá trị quy đổi 1 gỗ bằng 1,3 gạo. (Đổi khi làm: lúc đầu gỗ chen vào ba lời mời sẵn có, bớt lời mời có ích, người chơi mô phỏng lên Điện 8 chậm thêm hơn một phút; nay làm đúng chữ "có thêm lời mời".)
- **Chỗ tiêu**:
  - dựng và nâng làng chài (đóng thuyền);
  - dựng và nâng cổng thành;
  - thuyền buôn mua gỗ, để gỗ không ứ khi mọi công trình dùng gỗ đã lên hết cấp.
- Đền Phù Đổng và phúc lành Đất cũng cộng vào gỗ. Giặc cướp gỗ như các tài nguyên khác. Thưởng phó bản và thưởng nhiệm vụ giữ bốn loại cũ.

### Xưởng mộc

Móng 3×3, 8 cấp, cần Điện 2, có từ chương 1. Cần thợ mộc làm, dân rảnh tự vào làm như ruộng, bến, bãi đất đá, lò rèn.

| Cấp | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Gỗ mỗi phút | 10 | 16 | 24 | 36 | 50 | 68 | 90 | 118 |
| Chỗ làm | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 4 |
| Giá dựng, giá nâng lên cấp ấy | 60 gạo, 40 vỏ ốc | 60 vỏ ốc, 30 đất đá | 120 vỏ ốc, 60 đất đá | 250, 120 | 500, 250 | 1000, 500 | 2000, 1000 | 4000, 2000 |

- Số tối đa theo cấp Điện 1–8: 0, 1, 1, 2, 2, 2, 3, 3. Máu như bãi đất đá.
- **Dáng** (bản vẽ ở `docs/bo-cuc-cong-trinh.md`):

  | Cấp | Thêm |
  |---|---|
  | 1 | lán thợ mộc góc sau, giá cưa xẻ hai người (cây gỗ gác trên giá cao, một người đứng trên, một người dưới), đống gỗ tròn |
  | 2 | thuyền độc mộc đang đẽo trên hai mễ gỗ |
  | 3 | khung nhà sàn dựng dở, cột và xà chưa lợp mái |
  | 4 | giá phơi ván |
  | 5 | trâu kéo một cây gỗ vào sân |
  | 6 | cột hiên lán chạm hoa văn trống đồng |
  | 7 | lán thứ hai bày sập gỗ chạm, hòm gỗ |
  | 8 | thuyền độc mộc thành thuyền lớn mũi cong trên giàn đà |

  Mái theo cấp như các công trình khác.
- **Thợ xẻ, thợ mộc** (đổi khi vẽ: tách hai nghề cho mỗi người một động tác): quấn khăn thợ, đeo yếm vải thô. Thợ xẻ tay không, kéo cưa xẻ của xưởng, hai tay đưa lên kéo xuống; thợ mộc cầm rìu lưỡi đồng xòe lệch, giơ quá vai rồi bổ xuống. Thợ mộc đeo ống mực bên hông, thợ xẻ đeo túi đinh tre.
- **Người chơi mô phỏng dựng xưởng mộc từ PR 2** (cùng làng chài, xem mục Làng chài). Ở PR 1 chưa dựng: gỗ chưa dựng được gì ngoài đổi với thuyền buôn, dựng thì lên Điện 5 mất 70 phút, Điện 8 mất 52 phút.

### Làng chài

Móng 3×3, 8 cấp, phải sát bờ sông như bến, cần Điện 3, có từ chương 1. Cần ngư dân làm, dân rảnh tự vào làm.

| Cấp | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Cá mỗi phút | 6 | 10 | 15 | 22 | 30 | 40 | 52 | 68 |
| Chỗ làm | 1 | 2 | 2 | 2 | 3 | 3 | 3 | 3 |
| Giá dựng, giá nâng lên cấp ấy | 80 gạo, 60 gỗ | 60 gạo, 40 gỗ | 120 gạo, 80 gỗ | 250, 160 | 500, 320 | 1000, 640 | 2000, 1300 | 4000, 2600 |

Đã làm (PR 2), số giữ như đề xuất.

- Số tối đa theo cấp Điện 1–8: 0, 0, 1, 1, 2, 2, 3, 3. Máu như bến. Lũ không làm hư (nhà trên cọc), như bến.
- **Cá đỡ gạo ăn**:
  - mỗi phút, dân và lính ăn cá trước, phần còn thiếu mới ăn gạo. Cá thừa thì bỏ phí, không tích trữ;
  - có đủ cá thì không bị thiếu gạo;
  - Đền Phù Đổng và phúc lành Đất cũng cộng vào cá như các sản lượng khác;
  - ví dụ ở Điện 5: dân và lính ăn chừng 75 gạo mỗi phút, hai làng chài cấp 5 đỡ được 60.
  - Code: `foodPerMinute` (phần ăn), `fishPerMinute` (cá), `upkeepPerMinute` (gạo phải ăn, đã trừ cá) ở `game.ts`; thiếu gạo, bảng kho và sổ kinh tế dùng số gạo phải ăn. Sổ kinh tế ghi riêng khoản "Cá đỡ gạo ăn".
- Bảng làng chài ghi: cá mỗi phút của làng ấy và của cấp sau, cá của cả kinh đô, dân và lính ăn bao nhiêu mỗi phút, số gạo cá đỡ được. Cá đã đủ cho cả kinh đô ăn thì báo dựng thêm hay nâng thêm chưa có ích, trừ khi thêm dân, thêm lính.
- Áp mẫu kinh đô: làng chài đứng ngay sau bến, dọc sông, ngoài đê như bến (bãi ngoài đê nay dành cho mọi loại phải sát sông).
- Lạc hầu gợi ý một lần khi lên Điện 3: dân ven sông xin lập làng chài, đóng thuyền bằng gỗ của xưởng mộc.
- **Người chơi mô phỏng** (đổi khi làm, chủ dự án đã duyệt nới mốc):
  - dựng xưởng mộc và làng chài như người chơi thật, nhưng biết dừng: xưởng mộc thứ hai trở đi và mọi lần nâng xưởng mộc chỉ khi gỗ còn thiếu cho việc sắp làm; làng chài thôi dựng, thôi nâng, và rút bớt ngư dân khi cá đã đủ ăn; gỗ thừa thì đem đổi với thuyền buôn;
  - người chơi mô phỏng không nuôi lính nên chỉ ăn chừng 20–50 gạo mỗi phút; cá đỡ gần hết phần ấy từ Điện 4;
  - nhịp đo được: lên Điện 5 mất 68 phút (đích 45–70); Điện 6, 7, 8 mất 16,2, 34,7, 45,3 phút sau khi vào chương. Điện 8 vượt đích cũ 25–45 phút: đã thử chỉnh giá ±20% và đổi giá nâng xưởng mộc sang gạo, đều ra 44,1–45,8 phút, vì thời điểm nâng cấp xê dịch chứ không do hai công trình tốn của. Chủ dự án cho nới đích Điện 8 lên **25–47 phút** (`balance.test.ts`).
- **Dáng** (bản vẽ ở `docs/bo-cuc-cong-trinh.md`; mặt trước quay ra sông):

  | Cấp | Thêm |
  |---|---|
  | 1 | lều chài góc sau, giàn phơi cá, bờ ván ra nước, một thuyền nan neo sát bờ |
  | 2 | vó bè ven bờ, cần tre chìa ra nước |
  | 3 | thuyền đánh cá thứ hai, giá phơi lưới |
  | 4 | lều chài thành nhà sàn ngư dân |
  | 5 | chum mắm, cờ |
  | 6 | hàng đáy cắm cọc dưới sông |
  | 7 | sạp chợ cá bày thúng cá |
  | 8 | thuyền lưới lớn có buồm neo ngoài, miếu thần sông góc sau |

  Thuyền đánh cá bơi chậm một vòng bầu dục quanh chỗ neo trước bờ ván, mũi theo hướng đi, người lái đò chèo theo nhịp. Thuyền không ra tới luồng thuyền qua lại, không chạm bờ bên kia (`footprint.test.ts` canh).
  - Đã vẽ (`src/render/congTrinh/langChai.ts`). Đã đổi khi vẽ: thêm cầu ván ngắn ra nước giữa bờ ván, ngư dân quăng chài đứng ở đầu cầu (thay cho người trên thuyền quăng chài); thuyền lưới lớn có buồm dùng dáng thuyền buôn thu nhỏ.
  - Làng chài, bến quay mặt trước ra sông, cả khi đặt bên sông phía đông (`world.ts` xoay mọi loại phải sát sông).
- **Ngư dân**: đội nón lá, đóng khố chàm bạc màu nước sông, cầm chài, đeo giỏ cá bên hông. Động tác quăng chài: vặn người lấy đà, vung tay từ sau ra trước lên cao rồi buông.

### Cổng thành

Móng 1×1, 3 cấp, cần Điện 5, có từ chương 3 (cùng thành Cổ Loa).

| Cấp | Cần | Giá dựng, giá nâng | Máu | Lính trên lầu |
|---|---|---|---|---|
| 1 | chương 3, Điện 5 | 500 đất đá, 400 gỗ, 100 sắt | 3000 | sát thương 20 |
| 2 | Điện 7 | 1200 đất đá, 1000 gỗ, 250 sắt | 4500 | sát thương 26 |
| 3 | Điện 8 | 2500 đất đá, 2000 gỗ, 500 sắt | 6000 | sát thương 32, mỗi phát bắn 2 giặc |

- Số tối đa: 4 từ Điện 5 (trước là 2 ở Điện 5–7, 4 từ Điện 8; nâng khi tường chắn hẳn dân gánh hàng, để mẫu Cổ Loa có cổng cả vòng giữa: mục Dân gánh hàng về kho, điều đã chốt 11).
- **Dân gánh hàng** chỉ qua tường ở cổng (hay chỗ hở, đoạn đã hư): lũy, thành còn nguyên chắn hẳn.
- **Đặt**: trên ô trống, hoặc chạm vào một đoạn lũy, thành đất, thành Cổ Loa để thay đoạn ấy (như thành Cổ Loa thay lũy). Không đặt được trên đê, vì cổng không chặn nước lũ.
- **Hút giặc**: khi tìm đường, giặc tính ô cổng dễ qua hơn tường (giá ô 8, so với lũy tre 12, thành đất 30, thành Cổ Loa 45). Nên giặc chịu đi vòng chừng 35 ô tới cổng thay vì phá thành. Tới cổng thì phải phá cổng mới qua. Người chơi bày chòi canh, lầu nỏ, bẫy chông quanh cổng thành chỗ đón đánh.
- **Lính trên lầu cổng** tự bắn giặc trong tầm 4,5 ô, nghỉ 1,2 giây giữa hai phát. Như mọi tầm bắn khi giữ kinh đô, tầm nhân 1,4. Đền Cổ Loa còn nguyên thì bắn mạnh gấp rưỡi và xa thêm 1 ô, như chòi canh.
- Cổng tính là thành khi đếm vòng thành Cổ Loa, nên đặt cổng trong vòng thành không làm hở vòng. Yêu tinh nhắm phá cổng như phá thành. Cổng hư thì giặc đi qua được, sửa như mọi công trình.
- **Mẫu kinh đô**:
  - Phong Châu: một cổng giữa cạnh lũy phía bắc, một cổng giữa cạnh phía tây, đối xứng qua đường chéo;
  - Cổ Loa và Cổ Loa giữ sông: bốn cổng trên vòng thành ngoài, mặt bắc và mặt tây, mỗi mặt một cổng ở trục giữa Điện và một cổng giữa trục và phía sông (trước khi thành cách nhà 2 ô: hai cổng trên vòng ngoài, hai trên vòng giữa thẳng hàng; nay vòng giữa sát vòng trong, cổng ở đó không mở ra đâu; trước nữa vòng giữa chỉ có cổng từ Điện 8);
  - mẫu chừa trống ô ngay trước và ngay sau mỗi chỗ cổng, công trình không đứng chắn cổng;
  - Đê bao không có chỗ cho cổng. Áp mẫu này thì cổng đứng yên; vướng chỗ của mẫu thì dời ra chỗ trống gần nhất, như trại nỏ với các mẫu cũ.
- **Dáng**:

  | Cấp | Dáng |
  |---|---|
  | 1 | hai trụ gỗ, cánh cửa gỗ, lầu tre mái tranh trên cửa |
  | 2 | hai trụ đất nện, lầu gỗ hai tầng lan can đỏ |
  | 3 | vọng lâu mái ngói viền đồng vàng, chim Lạc trên nóc, hai cờ đỏ, hai lính nỏ trên lầu |

  - Mái theo cấp. Cổng cao hơn đoạn tường hai bên để nhìn là biết.
  - Cổng xoay theo đoạn tường hai bên, cửa nhìn ra phía ngoài.
  - Lúc yên thì cánh cửa mở; có giặc thì đóng.
- **Đã làm** (PR 3, số giữ như bảng trên; không nâng bản lưu vì cổng chỉ là một loại công trình mới):
  - Lính trên lầu nhắm giặc gần nhất trong tầm (kể cả giặc đang chạy), cấp 3 mỗi phát bắn hai giặc. Mũi tên bay ra từ giữa cổng.
  - Mẫu kinh đô đánh dấu chỗ cổng trên đoạn tường (`Slot.cong`). Chỗ cổng đứng giữa trục Điện khi được (Phong Châu, Cổ Loa vòng ngoài), tránh đoạn có ụ nỏ (Cổ Loa giữ sông). Chưa mở cổng (trước chương 3, hay Điện dưới 5) thì áp mẫu vẫn dựng tường liền ở chỗ ấy, vòng không hở; đã mở thì dựng cổng thay đoạn tường, bao nhiêu cổng là tùy số tối đa. Bản đồ thu nhỏ của mẫu tô chỗ cổng màu đỏ khi đã mở cổng.
  - Cổng không có chỗ trong mẫu (Đê bao) thì đứng yên, vướng thì dời ra chỗ trống gần nhất.
  - Dáng ở `buildings.ts` (`makeCongThanh`), móng một ô như chòi canh, to hơn chút (112%) cho trụ cổng liền với đoạn tường hai bên. Lòng cổng tối có khung cửa gỗ hai mặt nên nhìn từ trong hay ngoài thành đều thấy lối qua. Cánh cửa ở mặt trong cổng (phía Điện, nơi camera thường nhìn); mở thì áp sát mặt trong hai trụ, có giặc (từ lúc trinh sát báo tới hết trận) thì khép lại. Cấp 1 có một lính cung, cấp 2 một lính nỏ, cấp 3 hai lính nỏ trên tầng trên cùng.
  - Bảng cổng có dòng Lính trên lầu (sát thương, số giặc mỗi phát) và cấp sau; nút Dỡ cổng.
  - **Đo độ khó** (`congThanh.test.ts`): kinh đô Điện 5 có một vòng thành Cổ Loa dựa sông, năm chòi canh phía bắc, không tướng; đợt Triệu thứ 4 và thứ 6, đánh từ phía bắc và phía tây; có hay không hai cổng giữa trục.
    - Không quân: có cổng hay không, giặc đều phá 8 công trình rồi rút.
    - Đủ quân mẫu chương 3 (30 lính), số lính ta mất khi không cổng → có hai cổng: đợt 4 phía bắc 14 → 27, phía tây 18 → 21; đợt 6 phía bắc 18 → 23, phía tây 30 → 30.
    - Đợt đầu của quân Triệu có An Dương Vương như cũ: thắng, mất 2 lính, có cổng hay không như nhau.
    - Vậy cổng không làm trận dễ đi: giặc dồn cục ở cổng nên đánh tập trung hơn. Cổng có lợi khi người chơi bày quân và chòi canh đón ở cổng, và đỡ phải sửa tường (có cổng thì giặc ít phá đoạn thành hơn). Đo thêm với cổng đặt lệch trục thấy kết quả thay đổi theo chỗ đặt (đợt 5–6 có chỗ đặt mất ít hơn hẳn khi không cổng), nên chưa chỉnh số.

### Lạc hầu và bản lưu

- Không thêm nhiệm vụ Lạc hầu, để khỏi dời số thứ tự nhiệm vụ của người đang chơi. Lần đầu mở mỗi công trình, Lạc hầu nói một câu gợi ý, như gợi ý lần đầu được phát rừng.
  - Đã làm: dòng báo "📜 Lạc hầu: …" hiện 8 giây (dòng báo thường 2,6 giây), bo góc vừa phải cho lời nhiều dòng. Công trình đã gợi ý ghi trong bản lưu (`hinted`); danh sách công trình cần gợi ý là `NEW_HINTS` ở `defs.ts`, làng chài và cổng thành nối thêm vào đó mà không phải nâng bản lưu.
  - Người đã qua Điện 2 thì thấy lời gợi ý xưởng mộc ngay khi mở game.
- **Hướng dẫn chỉ tay** (chủ dự án chốt 2026-11-21): tính năng lớn vừa mở thì Lạc hầu chỉ tay từng bước thay vì chỉ một dòng báo: màn hình tối đi, nút cần bấm được khoanh sáng nhấp nháy, khung nói của Lạc hầu (một hai câu, "Bước 2/4", nút Bỏ qua) nằm trên hay dưới nút (trên dưới đều không đủ chỗ, vd. vùng khoanh cao trên màn thấp, thì nằm cạnh, khỏi đè vùng khoanh). Bấm đúng nút mới sang bước sau; chạm chỗ khác không có tác dụng. Bước chỉ để xem (khoanh một vùng) hay nút đang khóa thì có nút Tiếp. Nút không hiện ra trong 4 giây thì thôi, không kẹt người chơi.
  - Luật ở `game/huongDan.ts` (`HUONG_DAN`: mục nào mở khi nào, dùng lại hàm mở sẵn có), bước và nút ở `ui/huongDan.ts` (`BUOC`, lớp `ChiTay`). Đã chỉ ghi khóa `hd:<id>` vào `hinted`, đánh dấu ngay lúc bắt đầu (bỏ qua hay tải lại trang thì không chỉ lại). Bản lưu không đổi phiên bản.
  - Truyện đi trước; không chỉ khi đang đánh, có hộp thoại, đang đặt công trình. Cùng mở một lúc thì chỉ lần lượt theo thứ tự `HUONG_DAN`.
  - Bản lưu có trước khi có hướng dẫn: lần xét đầu (khóa `hd:init`) đánh dấu im lặng mọi mục đã mở sẵn, khỏi dội nhiều mục một lúc.
  - Sổ hướng dẫn (nay ở cuối Sổ Lạc hầu, mở từ ô Lạc hầu): các mục đã mở, chạm để xem lại. Cài đặt có nút bật tắt Hướng dẫn chỉ tay, lưu từng máy; tắt thì Dã ngoại lại báo dòng như cũ.
  - Đợt 1: Phó bản (có doanh trại), Trang bị tướng, Dã ngoại.
  - Đợt 2 (đã làm): Thử thách (thắng màn 1), Thần thú (thú đầu tiên về), Đấu thành (hết chương 1: chip Đấu thành vốn luôn hiện, nên chọn mốc người chơi đã quen đánh trận; từ đợt 8 của bản rà soát nút chỉ hiện từ Điện 5, hướng dẫn cũng chờ tới Điện 5), Mẫu kinh đô (Điện 5), Bên kia sông (Điện 4), Cống đê (chương 2), Hội Tết (khi Tết mở), Rèn binh khí (lò rèn cấp 6), Đóng đảo (bến thuyền khơi ra được quần đảo). Thứ tự chỉ theo nhịp chơi ở `HUONG_DAN`.
  - Ba kiểu bước thêm ở đợt 2: tự mở bảng công trình (`chon`, vì công trình trên cảnh 3D không khoanh được; kinh đô chưa có thì bỏ bước), bước chỉ có lời (khung nói giữa màn hình, bấm Tiếp), bước có thể không có nút (`coThe`, vd. bản game chưa nối máy chủ thì không có thẻ Đánh thử: bỏ qua sau 1,2 giây).
  - Hộp thoại (vắng mặt, kết quả trận, truyện) bật lên giữa lúc chỉ thì lớp chỉ tay tạm ẩn, cho chạm qua; đóng hộp thoại thì chỉ tiếp.
  - Bật chỉ tay thì bỏ dòng báo trùng: Dã ngoại mở, chim Lạc về, đảo mở (`dao:mo`). Tắt thì các dòng ấy hiện như cũ.
- **Sổ Lạc hầu** (bản rà soát `docs/de-xuat/ra-soat-du-an.md` mục B3.4, đợt 5, đã làm; trước đây lời gợi ý là dòng báo 8–9 giây, giữ tối đa ba dòng, nhiều lời cùng tới thì đẩy nhau mất, không xem lại được):
  - Một nguồn chung (`game/lacHau.ts`): mọi lời Lạc hầu nói một lần (công trình mới mở `NEW_HINTS`, nữ tướng theo về, đóng đảo, cây dại, món đồ đầu tiên, liên kết tướng, dã ngoại và map mới, Lôi đài, thần thú, gánh hàng) đi qua `loiKe` theo thứ tự ấy, ghi đã nói bằng `ghiLoi` (khóa trong `hinted` như trước, bản lưu không đổi). Lời có mục chỉ tay nói thay (`Loi.chiTay`: dã ngoại, chim Lạc, Lôi đài, đảo mở) thì chỉ ghi sổ khi bật chỉ tay hay mục chỉ tay ấy đã chỉ (`imLang`), thay cho ba chỗ tự xét trước đây.
  - Hàng đợi (`HangLoi` ở `ui/lacHau.ts`): mỗi lúc một khung lời cạnh cột Dock, ngay trên dòng tin: tên Lạc hầu, "2/3" khi còn lời chờ, nút Sổ và nút Tiếp hay Đã rõ. Khung tự sang lời kế sau thời gian đọc (7 giây cộng theo độ dài câu, tối đa 16 giây). Chưa rảnh thì lời chờ, đồng hồ đọc đứng lại: đang đánh, bãi chiến, map dã ngoại, Lôi đài, Đấu thành, đang chỉ tay, có truyện, hộp thoại, bảng, ô bật lên, vòng nút công trình, đang đặt công trình, chưa vào game.
  - Lời chỉ ghi vào `hinted` (sổ, bản lưu) lúc thật sự hiện (`HangLoi.hien`, `choLoi` ở `main.ts`): tải lại hay đóng game khi lời còn chờ (ví dụ đồ rơi lần đầu giữa trận) thì lần sau lời ấy vẫn được nói. Lời chỉ ghi sổ (chỉ tay nói thay) ghi ngay. Lời map dã ngoại ghi khóa kèm trước, lời nói thật đứng trên cùng Sổ.
  - Sổ Lạc hầu (bảng mở bằng nút Sổ ở khung lời hay nút "Sổ Lạc hầu (n lời)" ở thẻ Lạc hầu): các lời đã tâu (số trên nút đếm đúng số dòng trong sổ), mới nhất trước, suy từ thứ tự khóa trong `hinted` (`soLoi`), kể cả lời chỉ ghi sổ và lời trận có vật cản; dưới cùng là Sổ hướng dẫn (các mục chỉ tay đã mở, chạm để xem lại), trước đây nằm trong thẻ Lạc hầu. Bản lưu cũ thấy ngay các lời đã nghe. Khung lời và sổ bỏ lời dẫn "📜 Lạc hầu:" ở đầu câu (`gonLoi`).
- **Lịch** (bản rà soát mục C3 🟢 11, đợt 10, chủ dự án chọn thẻ Lịch trong Sổ Lạc hầu, không đổi luật): Sổ Lạc hầu có hai thẻ chip, **Lời tâu** (như trên) và **Lịch**. Lịch gom mọi đồng hồ đang chạy (`lichCua` ở `game/lich.ts`, chỉ đọc state):
  - Đồng hồ chơi (chỉ chạy lúc đang chơi): trinh sát báo đợt giặc sau, giặc sắp tới hay đang đánh kinh đô (tên giặc theo đợt), thuyền buôn cập bến hay rời bến (có bến mới hiện), Hội Tết mở hay đóng (lùi lại khi đang có trận), bữa thần thú sau (đầy thì ghi "đã đầy"), boss map dã ngoại đang đứng mọc lại, giặc tới mỗi đồn đảo.
  - Giờ thật (giờ Việt Nam, chạy cả lúc tắt máy): Lôi đài làm mới 0 giờ thứ Hai, giặc chung tới thứ Sáu hay đang đánh tới hết Chủ nhật, yêu quái hiện thứ Ba hay đang hiện tới hết thứ Năm, hết kỳ thi đua (đổi được tỉnh), chờ đổi chức Bồ chính. Chỉ hiện việc đã mở (dã ngoại, Lôi đài, bản đồ Việt Nam).
  - Khi bệ hạ vắng: làm ra 50% sản lượng tối đa 8 giờ, giặc chờ bệ hạ về; thợ xây đủ tốc không giới hạn; treo dã ngoại tối đa 8 giờ; bữa thú hồi, nhà thuốc chữa tiếp (số lấy từ `OFFLINE_RATE`, `OFFLINE_CAP_MS`, `DA_TREO.tran`).
  - Số đếm ngược điền tại chỗ (`fillLich` ở `ui/lacHau.ts`), bảng chỉ dựng lại khi chữ một dòng đổi (ví dụ Tết mở). Giờ thật trên một ngày ghi "n ngày m giờ". `lich.test.ts` canh; `window.__debug.soLacHau('lich')`.
- **Bản lưu phiên bản 16** (đã làm): bản lưu cũ có 0 gỗ, chưa gợi ý gì; trận đang dở hay vừa xong chưa bị cướp gỗ. Chương 4 phần 3 và phần 4 gộp trước, lấy phiên bản 14, 15, nên gỗ lấy 16.

### Thứ tự làm

Mỗi PR làm trên một nhánh từ `main` mới nhất.

1. **Duyệt tài liệu này**: mọi con số và dáng ở trên, cùng bản vẽ xưởng mộc, làng chài ở `docs/bo-cuc-cong-trinh.md`.
2. **PR 1: gỗ và xưởng mộc** (đã làm, bản lưu v16). Thêm gỗ vào kho, thanh trên, thuyền buôn, phát rừng, giặc cướp; xưởng mộc, thợ xẻ, thợ mộc; lời gợi ý của Lạc hầu; báo cáo kinh tế có sổ gỗ; mẫu kinh đô có chỗ cho xưởng mộc (gần rừng như bãi đá). Test `xuongMoc.test.ts`: sản lượng, giá, số tối đa, Đền cộng vào gỗ, sức chứa, gỗ khi phát rừng, thuyền buôn, gợi ý một lần, nâng bản lưu; nhịp lên Điện giữ như trước.
3. **PR 2: làng chài và cá** (đã làm). Luật cá đỡ gạo ăn, thuyền đánh cá, ngư dân, chỗ trong mẫu kinh đô dọc sông; người chơi mô phỏng dựng xưởng mộc và làng chài. Test `langChai.test.ts`: cá theo cấp và người làm, cá đỡ gạo, cá thừa, hết thiếu gạo khi đủ cá, phải sát sông, Đền cộng vào cá, lũ không làm hư, gợi ý của Lạc hầu; `sapxep.test.ts` canh mẫu kinh đô đủ chỗ; nhịp lên Điện trong đích (Điện 8 nới lên 47 phút).
4. **PR 3: cổng thành** (đã làm). Đặt thay đoạn tường, giặc tìm đường qua cổng, lính trên lầu bắn, đếm vòng thành, chỗ trong mẫu kinh đô. Test: giặc dồn về cổng khi vòng tường kín, lính trên lầu bắn và Đền Cổ Loa cộng thêm, cổng giữ vòng thành, mẫu kinh đô có cổng; các trận giữ kinh đô chương 3, 4 vẫn đạt chuẩn khi không có cổng, và một đợt có cổng không quá dễ.

Mỗi PR: chạy `npm test` và `npm run build`; chụp kiểm tra ở khổ điện thoại (thanh trên đủ chỗ cho năm chip ở khổ `fold`); ghi số cuối cùng vào tài liệu này; sửa các mục chung (bốn tài nguyên thành năm, bảng Công trình) khi phần ấy đã làm.

## Kế hoạch: Điện cấp 9, 10 (chủ dự án đã duyệt, đã làm)

Chủ dự án yêu cầu lập kế hoạch cho cấp 9, 10 rồi **duyệt theo đúng đề xuất**: mốc mở A, đất 88 và 94 khoảnh (sau bỏ, xem điều 2), lầu nỏ lên cấp 2, 3, có rèn binh khí bậc 3, cùng mọi con số và dáng dưới đây. Như lúc làm cấp 6–8, sau khi duyệt cho chỉnh ±20% để khớp nhịp đo bằng test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

**Hiện trạng** (khảo sát code):
- Điện và 9 loại (ruộng, bến, nhà sàn, bãi đất đá, lò rèn, kho, chòi canh, xưởng mộc, làng chài) dừng ở cấp 8 (`maxLevel: 8`). Cổng thành giữ 3 cấp riêng. Doanh trại giữ cấp 5, nơi ở của binh chủng cấp 3, bốn công trình Hội Tết cấp 3, lầu nỏ không lên cấp.
- Mọi mảng theo cấp Điện có 8 phần tử: `limit` của từng loại, `STORAGE_CAP`, `KHOANH_QUOTA`, `ROAD_LIMIT`, `FIELD_CAP`, `GUARD_CAP`, `TET_NEED`, `DIEN_CHAPTER`; mẫu kinh đô (`mau.ts`), `testmap.ts` (`setDien`, `edge`), người chơi mô phỏng (`moPhong.ts`) cũng tính tới cấp 8.
- Hình: `roofFor` có bốn bậc mái (tranh, viền đỏ, ngói, ngói viền đồng vàng); các loại vẽ trên móng (`congTrinh/`, nay có cả xưởng mộc, làng chài, bếp, vườn, chuồng lợn) có bản vẽ ô con tới cấp 8, cỡ đã 110–120%.
- Chương 4 đã làm trọn (Cao Lỗ, màn 25–32, Hết truyện, thử thách và huân công), nên mốc mở cấp 9, 10 dựa được vào Hết truyện và số thử thách đã thắng (`thuThach.ts`). Lúc lập kế hoạch bản lưu ở phiên bản 17; sau đó vùng đất bên kia sông lấy phiên bản 18.

### Bốn điều đã chốt (theo đề xuất)

1. **Mốc mở**. Đề xuất (A): **Điện 9 mở khi xem màn hình Hết truyện** (thắng màn 32), **Điện 10 mở khi đã có Điện 9 và qua 16 thử thách phó bản** (huân công ở PR 4 chương 4). Lý do: sau Hết truyện người chơi "chơi tiếp trên kinh đô" nhưng hết việc xây; cấp 9, 10 cho phần chơi sau truyện có đích, như Clash of Clans thêm cấp Tòa thị chính mà không thêm truyện. Phương án khác:
   - (B) cả hai mở cùng lúc khi Hết truyện;
   - (C) cấp 9 khi Hết truyện, cấp 10 để dành cho chương 5 Hai Bà Trưng;
   - (D) làm ngay, không chờ chương 4: cấp 9 mở khi vào chương 4 + thắng màn 28 (đoạn "Lẫy nỏ bị tráo"), cấp 10 khi Hết truyện.
2. **Đất**. Đề xuất phát rừng tới **88 khoảnh ở Điện 9, 94 ở Điện 10**, chừa 6 khoảnh rừng (các khoảnh góc tây bắc) để viền kinh đô vẫn lượn. Phương án khác: 90 và 100 (phát hết rừng, đất vuông 50×50). **Lưu ý**: PR #36 (Phát rừng thoải mái, giá tăng từng nấc) đang mở, bỏ hẳn lượt phát theo cấp Điện. **PR #36 đã gộp trước PR luật cấp 9, 10, nên điều này bỏ**: đất bên này sông phát thoải mái ở mọi cấp Điện, cấp 9, 10 không thêm lượt khoảnh, chỉ thêm sức chứa kho (tự nới các nấc giá cao của phát rừng).
3. **Lầu nỏ**. Đề xuất lầu nỏ **lên cấp 2, 3** cùng Điện 9, 10 (đổi quyết định "lầu nỏ không lên cấp"), vì nếu không thì chòi canh cấp 9, 10 không còn lý do ghép. Phương án khác: giữ lầu nỏ một cấp, chỉ chòi canh lên cấp.
4. **Rèn binh khí bậc 3** ở lò rèn cấp 9 (+10% máu và sức đánh như hai bậc trước) cho cả bốn binh chủng. Có làm không?

### Điện

| Cấp | Mở khi | Giá nâng | Sức chứa kho | Chỗ ở | Gạo, vỏ ốc /phút | Máu |
|---|---|---|---|---|---|---|
| 8 (đã có) | vào chương 4 | 10400 gạo, 9200 vỏ ốc, 8000 đất đá, 1800 sắt | 32000 | 11 | 18, 9 | 2000 |
| 9 | Hết truyện | 14100 gạo, 12300 vỏ ốc, 11000 đất đá, 2400 sắt | 44000 | 12 | 20, 10 | 2200 |
| 10 | vào chương 5 | 19200 gạo, 16800 vỏ ốc, 15200 đất đá, 3400 sắt | 60000 | 13 | 22, 11 | 2400 |

- Bảng trên là số cuối cùng (PR luật đã làm). Đề xuất ban đầu: Điện 9 giá 16000 gạo, 14000 vỏ ốc, 12500 đất đá, 2800 sắt; Điện 10 giá 24000, 21000, 19000, 4200 (gấp chừng 1,5 cấp trước). Đo bằng người chơi mô phỏng thì quá chậm (xem mục Nhịp), nên hạ: Điện 9 bớt 12%, Điện 10 bớt 20% (mức tối đa đã cho).
- Mốc mở: Điện 9 cần vua đã ra biển Mộ Dạ (`adv.bien`, thắng màn 32), báo "Mở sau khi hộ giá vua ra biển Mộ Dạ"; Điện 10 lúc đầu cần thắng 16 thử thách (`DIEN10_CHALLENGES`). **Kế hoạch chương 5 (điều 1) bỏ mốc này**: Điện 10 mở khi vào chương 5 (`DIEN_CHAPTER[10]` = 5), báo "Mở ở chương 5: Hai Bà Trưng" (`canChuong5`).
- Số công trình tối đa: **thêm 1 ruộng, 1 nhà sàn, 1 chòi canh mỗi cấp**; các loại khác giữ như Điện 8. Lũy, đê, thành, đường mỗi cấp thêm chừng 5% vì đất rộng thêm. `FIELD_CAP` giữ 38 (bãi chiến tối đa chừng 60 người). `GUARD_CAP` 62, 68. `TET_NEED` giữ 40.

### Chín loại công trình lên cấp 9, 10

Số cuối cùng (PR luật đã làm): giá chừng gấp 1,3 cấp trước, tức đề xuất ban đầu (gấp 1,6) hạ 20%; sản lượng thêm chừng 22% mỗi cấp (cấp 8 thêm 30%), riêng bến thêm 48% rồi 22% (đề xuất 320, 390 nâng 20%). Chỗ làm thêm 1 ở cấp 10 (dân Điện 10 có chỗ ở thêm từ nhà sàn).

| Công trình | Giá lên 9 | Giá lên 10 | Cấp 8 → 9 → 10 | Chỗ làm |
|---|---|---|---|---|
| Ruộng lúa | 4300 vỏ ốc, 2800 đất đá | 6900 vỏ ốc, 4500 đất đá | gạo 260 → 320 → 390 | 5, 6 |
| Bến chợ thuyền | 5100 gạo, 3000 đất đá | 8200 gạo, 4900 đất đá | vỏ ốc 260 → 385 → 470 | 4, 5 |
| Nhà sàn | 3800 vỏ ốc, 3400 đất đá | 6200 vỏ ốc, 5400 đất đá | chỗ ở 18 → 20 → 22 | – |
| Bãi đất đá | 2400 gạo, 5100 vỏ ốc | 3800 gạo, 8200 vỏ ốc | đất đá 255 → 310 → 380 | 5, 6 |
| Lò rèn | 6600 vỏ ốc, 7200 đất đá | 10600 vỏ ốc, 11500 đất đá | sắt 70 → 85 → 104 | 4, 5 |
| Kho thóc | 6600 vỏ ốc, 8200 đất đá | 10600 vỏ ốc, 13100 đất đá | thêm sức chứa 13000 → 17000 → 22000 | – |
| Chòi canh | 4900 vỏ ốc, 4900 đất đá, 800 sắt | 7800 vỏ ốc, 7800 đất đá, 1300 sắt | sát thương 37 → 44 → 52 | – |
| Xưởng mộc | 5100 vỏ ốc, 2600 đất đá | 8200 vỏ ốc, 4100 đất đá | gỗ 118 → 144 → 176 | 4, 5 |
| Làng chài | 5100 gạo, 3400 gỗ | 8200 gạo, 5400 gỗ | cá 68 → 83 → 101 | 3, 4 |

- Xưởng mộc, làng chài thêm vào sau khi duyệt (hai loại này có trên `main` sau lúc lập kế hoạch), theo cùng quy tắc với các loại kia. Giá các loại cũ không dùng gỗ, giữ như quyết định lúc thêm gỗ. Cổng thành giữ 3 cấp.

- Máu mỗi công trình thêm chừng 10% mỗi cấp.
- Lầu nỏ (nếu chủ dự án chọn cho lên cấp): cấp 2 cần Điện 9, giá 3200 vỏ ốc, 3200 đất đá, 800 sắt, mỗi mũi 34 → 41; cấp 3 cần Điện 10, giá 5000, 5000, 1300, mỗi mũi 49. Ba mũi mỗi phát giữ nguyên.

### Nhịp (đo bằng `balance.test.ts`, không tính thưởng phó bản)

- Người chơi mô phỏng lên Điện 8 rồi ở lại chương 4 chừng nửa giờ thì hết truyện (`playChapters({ last: 10 })`, mốc `hetTruyen`): coi như đã thắng màn 32, của dành dụm coi như đã tiêu hết, như lúc vào mỗi chương.
- Đích: từ lúc hết truyện tới Điện 9 **35–50 phút**; từ Điện 9 tới Điện 10 **45–65 phút**. Từ chương 5, người chơi mô phỏng nhận thưởng nhiệm vụ "một công trình cấp 9" là vào chương 5 và lên được Điện 10, nhịp đo giữ nguyên.
- Với giá đề xuất ban đầu: Điện 9 mất 68 phút, Điện 10 mất 131 phút. Vỏ ốc nghẽn: chín loại công trình cùng lên cấp tiêu gần 270 nghìn vỏ ốc, trong khi gạo tràn kho 61%.
- Đã sửa (đo lại: **Điện 9 mất 37,5 phút, Điện 10 mất 64,7 phút**; sau khi gộp phát rừng thoải mái và vùng bên kia sông: 37,8 và 64,0 phút):
  - giá lên cấp 9, 10 của chín loại hạ 20%, Điện 10 hạ 20%, Điện 9 hạ 12%;
  - bến cấp 9, 10 làm ra 385, 470 vỏ ốc mỗi phút (đề xuất 320, 390, nâng 20%);
  - người chơi mô phỏng thôi nâng ruộng khi kho gạo đã đầy 95%, như người chơi hợp lý (nâng thêm chỉ thêm gạo tràn kho). Luật này gần như không đổi nhịp chương 1–4 (Điện 8: 45,3 → 45,0 phút; sau khi gộp `main` mới: 44,1 phút).
- Nhịp rất nhạy: chỉ hạ giá công trình mà không hạ giá Điện thì Điện 10 lại chậm hơn, vì người chơi mô phỏng tiêu vỏ ốc vào công trình trước. Đổi giá cấp 9, 10 thì chạy lại `balance.test.ts`.
- Báo cáo kinh tế (`kinhTe.ts`, `node scripts/kinh-te.mjs`) có thêm giai đoạn "Sau truyện" (tới lúc lên Điện 10) và mỗi giờ sau Điện 10 (`--sau-dien10`, thay `--sau-dien8`).
- Giữ kinh đô: các đợt giặc không tính theo cấp Điện, nên Điện 9, 10 không đổi độ khó giữ kinh đô.

### Hình

Đã làm (PR hình). Dáng xưởng mộc, làng chài cấp 9, 10 chủ dự án đã duyệt cùng PR luật. Móng các công trình đã kín ở cấp 8, nên cấp 9, 10 không thêm ô con mới trong bản vẽ, chỉ đổi phần sẵn có (ghi ở cuối `docs/bo-cuc-cong-trinh.md`).

- **Mái** (`roofFor`, `boatRoof`, `coneRoof` ở `buildings.ts`): cấp 9 có dải đồng sáng rủ dưới hai diềm mái thuyền, in hàng vòng tròn tiếp tuyến của texture hoa văn (`patternStrip`); mái nón có vành đồng hoa văn quanh diềm (`patternSkirt`); mái một dốc của lán lò rèn có dải dưới diềm trước. Cấp 10 đầu mái thuyền vút cao thêm 25%, mỗi đầu nóc một chim Lạc đồng dang cánh ngoảnh ra ngoài (`lacBird`, dáng như chim trên cột biểu nhưng ít mặt); mái nón có chim Lạc trên chóp. Chim đồng nhỏ ở hai đầu nóc (cấp 8) thôi vẽ khi mái đã có chim Lạc.
- Đã đổi so với bảng khi vẽ:
  - Điện cấp 9: tầng gác có ô cửa và lan can son thếp vàng giữa vách và mái, các mái phía trên đẩy lên theo; cột cái sơn đỏ in hoa văn. Cấp 10: cổng thành có hai trụ đất nện ốp đá, vòm cửa, lầu cổng son và hai tầng mái; trống đồng trên nóc to gấp rưỡi với bốn tượng cóc đồng (thay cột vàng và quầng sáng);
  - ruộng cấp 9: bờ ao lát phiến đá, cầu tre cong bắc qua ao nối hai nhánh bờ chữ thập. Cấp 10: miếu thành đình nhỏ có nền cao thêm một bậc, tầng mái trên, cây nêu tre treo dải đỏ và khánh đồng;
  - bến cấp 9: thêm cột neo đồng giữa cầu tàu, nẹp đồng hai mép cầu tàu, trụ đá thay cọc gỗ;
  - nhà sàn cấp 10: nhà phụ thành nếp nhà sàn mái thuyền, hiên có mái thay cầu tre;
  - bãi đất đá cấp 9: đường ray có xe goòng gỗ chở đá. Cấp 10: lò thêm ống khói thứ hai và giá phơi ngói mộc;
  - lò rèn cấp 9: trống vừa đúc trên giá cũng to hơn;
  - kho cấp 10: dải sân giữa vựa phụ và sân phơi lát gạch (sân phơi đã lát gạch từ cấp 7); vựa gỗ trên bốn chân thấp có cửa nhỏ và mái thuyền;
  - chòi canh cấp 10: tầng giữa có mái hiên theo cấp và hai nỏ lớn;
  - xưởng mộc cấp 10: lán sàn cao có bậc lên, vách sau chạm, hai chim Lạc trên đầu hai cột trước;
  - làng chài cấp 9: thêm cột chống thứ hai và hòn đá đối trọng ở gốc cần vó. Cấp 10: thuyền đánh cá có buồm cói (`makeSailBoat`) bơi ngoài xa, sau thuyền đánh cá thứ hai.
- **Độ nặng** (cảnh Điện 8 người chơi mô phỏng, khổ điện thoại; cảnh Điện 10 là cảnh ấy đặt mọi công trình lên cấp 10): Điện 8 không đổi (6,56 → 6,58 triệu tam giác); Điện 10: 1250 → 1338 lệnh vẽ, 6,81 → 7,08 triệu tam giác (chim Lạc vẽ ít mặt; với chim như cột biểu là 7,24 triệu).
- `node scripts/chup-cong-trinh.mjs <loại> --cap 8,9,10` chụp từng công trình ở các cấp chọn; loại còn vẽ theo móng cũ (chòi canh) có khung vừa chiều cao.

- **Mái theo cấp**: thêm hai bậc vào `roofFor`.
  - Cấp 9: mái ngói, sống mái và diềm bọc đồng vàng như cấp 8, **thêm dải hoa văn trống đồng** (vòng tròn tiếp tuyến) chạy dọc diềm mái.
  - Cấp 10: như cấp 9, **hai đầu nóc có chim Lạc đồng dang cánh** và đầu mái uốn cong vút hơn; mái nón, mái tròn thì chóp mái là chim Lạc.
- **Cỡ**: giữ 120% như cấp 8 (đã sát mép móng). Không chen thêm phần mới lớn vào móng đã kín; mỗi cấp đổi một phần sẵn có cho thấy rõ:

  | Công trình | Cấp 9 | Cấp 10 |
  |---|---|---|
  | Điện | nhà chính thêm tầng gác, cột sơn đỏ chạm hoa văn | cổng thành hai tầng thay cổng gỗ; trống đồng lớn trên nóc to gấp rưỡi, có tượng cóc đồng |
  | Ruộng | ao cò lát đá, cầu tre qua ao | miếu thần lúa mái ngói thành đình nhỏ có cây nêu |
  | Bến | cầu tàu lát đá, cột neo đồng | thuyền buôn lớn hai buồm thay thuyền thứ hai |
  | Nhà sàn | lan can sàn chạm khắc, cầu thang gỗ to | nhà sàn hai nếp nối hiên |
  | Bãi đất đá | đường ray gỗ cho xe đá | hai trâu kéo, lò gạch thành lò nung ngói |
  | Lò rèn | khuôn đúc trống đồng lớn | tháp lò cao có khói đỏ |
  | Kho thóc | vựa chính lên mái ngói hai tầng | thêm sân phơi lát gạch, cót thành vựa gỗ |
  | Chòi canh | lầu canh thêm ụ đá chân chòi | chòi canh hai tầng, nỏ trên cả hai tầng |
  | Xưởng mộc | thuyền lớn trên giàn đà có mui và mái chèo | lán thứ hai thành nhà sàn chạm, cột khắc chim Lạc |
  | Làng chài | giàn vó lớn ven bờ | thêm thuyền đánh cá thứ hai có buồm cói |

- Bản vẽ ô con trong `docs/bo-cuc-cong-trinh.md` ghi thêm cấp 9, 10 cho Điện và chín loại lên cấp; `footprint.test.ts` canh không tràn móng ở cả 10 cấp; chụp bằng `chup-cong-trinh.mjs` ở cấp 8, 9, 10 cạnh nhau để chủ dự án duyệt dáng.

### Code (PR luật, đã làm)

- `defs.ts`: `maxLevel` 10 cho Điện và chín loại; mọi mảng theo cấp Điện đủ 10 phần tử (số tối đa, `STORAGE_CAP`, `ROAD_LIMIT` 295, 310, `FIELD_CAP`, `GUARD_CAP`, `TET_NEED`, ụ nỏ, đồ trang trí, thưởng dọn cây đá 530, 740 gạo và 265, 370 đất đá); `TOWER.dmg`, `CA_PER_MIN` thêm hai cấp; `DIEN10_CHALLENGES` (chương 5 đã bỏ). Các loại khác giữ số tối đa như Điện 8.
- `game.ts` (`canUpgrade`): lý do mới `canHetTruyen`, `canThuThach` (chương 5 thay bằng `canChuong5`). Nhiệm vụ mới kiểu `buildingLevel` (có công trình ở cấp ấy trở lên).
- `khoanh.ts` (`V11_AREA` giữ 45 ở Điện 9, 10: khung mẫu giữ như Điện 8), `mau.ts` (`MAU_BARRACKS` giữ 5). Cầu qua sông, bản làng, đồn biên (vùng bên kia sông) giữ số tối đa như Điện 8; làng bên kia làm ra theo cấp Điện nên Điện 9, 10 làng làm ra nhiều hơn. Mẫu kinh đô dựng được ở Điện 9, 10 cho cả bốn mẫu, đủ ruộng và chòi canh mới.
- Bản lưu **phiên bản 19** (chỉ đổi số; phiên bản 18 là vùng đất bên kia sông).
- Nhiệm vụ Lạc hầu 50–53: lên Điện 9, một công trình cấp 9, lên Điện 10, một công trình cấp 10.
- Bảng Điện, bảng công trình không phải sửa: đã đọc `maxLevel` và các mảng theo cấp.
- Test: `cap910.test.ts` (mốc mở, giá, sản lượng, số tối đa, khoảnh, kho, nhiệm vụ, mẫu, bản lưu), `balance.test.ts` (nhịp Điện 9, 10), `kinhTe.test.ts` (giai đoạn sau truyện); các test cũ ghi cứng 8 cấp nay ghi 10.

### Binh khí bậc 3 và lầu nỏ lên cấp (PR 3, đã làm)

Số cuối cùng. Kế hoạch đã duyệt có số của lầu nỏ; giá binh khí bậc 3, luật ghép chòi cao và dáng chưa có trong kế hoạch, được đề xuất khi làm PR này; chủ dự án cho gộp theo đề xuất.

**Lầu nỏ lên cấp** (`lauNo` ở `defs.ts`: `maxLevel` 3, `levelMinDien` [0, 0, 9, 10]; `LAU_NO.dmg` theo cấp)

| Cấp | Cần | Giá nâng | Mỗi mũi (3 mũi mỗi phát) | Máu |
|---|---|---|---|---|
| 1 | ghép hai chòi canh cấp 8, Điện 8 | 2000 vỏ ốc, 2000 đất đá, 500 sắt (giá ghép) | 34 | 1400 |
| 2 | Điện 9 | 3200 vỏ ốc, 3200 đất đá, 800 sắt | 41 | 1540 |
| 3 | Điện 10 | 5000 vỏ ốc, 5000 đất đá, 1300 sắt | 49 | 1700 |

- Tầm, nghỉ giữa hai phát, số tối đa (3 lầu nỏ, mỗi lầu tính hai chòi canh), Đền Cổ Loa và Lệnh bắn giữ như cấp 1.
- **Ghép chòi canh đã lên cấp 9, 10** (`mergedLevel` ở `chuong4.ts`): lầu nỏ ra ngay cấp 2, 3 theo chòi thấp hơn trong hai chòi (cấp 8 và cấp 10 ghép ra cấp 1). Nâng hai chòi lên cấp 9 tốn hơn nâng một lầu nỏ lên cấp 2, nên luật này chỉ để người chơi khỏi mất công nâng chòi, không thành đường tắt. Bảng chòi canh cấp 9, 10 có thêm một dòng báo lầu nỏ sẽ ra cấp mấy.
- Bảng lầu nỏ ghi sức bắn (mỗi mũi, số giặc mỗi phát) và sức bắn cấp sau, như bảng cổng thành.
- Dáng (`makeLauNo(level)` ở `buildings.ts`, mỗi cấp cao thêm một chút, mái theo cấp: cấp 1 như cấp 8, cấp 2 như cấp 9, cấp 3 như cấp 10):
  - cấp 2: lớp chân dưới cùng ốp đá hộc, bốn khiên đồng mặt trống treo giữa bốn mặt lan can tầng dưới (dưới diềm mái nên nhìn từ xa thấy rõ);
  - cấp 3: cả ba lớp chân ốp đá, đai đồng vàng giữa các lớp, viền khiên vàng; ba nỏ lớn thành ba nỏ liên châu có hộp tên (dáng nỏ của Cao Lỗ); chim đồng trên đỉnh to hơn.

**Rèn binh khí bậc 3** (`ARMS[2]` ở `defs.ts`)

- Cần lò rèn cấp 9 (lò rèn cấp 9 cần Điện 9, tức đã hết truyện), đã rèn bậc 2. Giá **2000 sắt, 2000 vỏ ốc** mỗi binh chủng (bậc 2 là 900, 900; gấp chừng 2,2 lần như từ bậc 1 lên bậc 2). Thêm 10% máu và sức đánh như hai bậc trước (cộng 30%), ở mọi trận.
- Cả bốn binh chủng. Bảng lò rèn ghi "Bậc n/3"; chưa có lò rèn cấp 9 thì nút Rèn bậc 3 mờ, có dòng "Cần lò rèn cấp 9".
- Chuẩn cân bằng phó bản và thử thách không đổi: người chơi giỏi vẫn tính rèn đủ 2 bậc (`FULL_ARMS` ở `testkit.ts`), vì bậc 3 chỉ có sau truyện. Người chơi mô phỏng không rèn binh khí, nên nhịp Điện 9, 10 không đổi.
- Dáng bậc 3 (chung một dấu hiệu: đồng vàng):

  | Binh chủng | Rèn bậc 3 |
  |---|---|
  | Giáo binh | lông chim vàng xen giữa mũ lông, cao hơn, vành mũ đồng vàng; lưỡi giáo sắt to hơn, họng, đai và gờ sống bọc đồng vàng; khiên to hơn, viền đồng vàng, núm vàng, hai tua đỏ |
  | Cung thủ | mũ lông như giáo binh; giáp ngực đồng có núm vàng thay giáp da; cung sừng đầu bịt vàng, chuôi quấn đai vàng; bao tên đồng vàng |
  | Lính nỏ | mũ đồng năm chóp lông (hai chóp ngoài lông vàng), vành mũ vàng; đầu cánh nỏ bịt vàng, đai vàng quấn cổ nỏ; bao tên đồng vàng |
  | Voi chiến | giáp trán đồng vàng có núm mặt trời; hai chuông đồng vàng đeo cổ; lọng hai tầng, viền tầng dưới vàng, chóp vàng |

- Test: `cap910.test.ts` (lầu nỏ lên cấp, giá, máu, ghép chòi cao, sát thương theo cấp trong trận; rèn bậc 3, giá, máu, lưu và nạp lại). Bản lưu giữ phiên bản 19 (bậc rèn và cấp lầu nỏ chỉ nới giới hạn, không đổi cấu trúc).

### Thứ tự làm

0. **Duyệt tài liệu này**: chủ dự án đã duyệt theo đề xuất.
1. **PR cấp 9–10 phần luật** (đã làm): mảng theo cấp lên 10, Điện 9–10, chín loại, kho, mẫu, nhiệm vụ, bản lưu 19, test và nhịp. Hình tạm dùng dáng cấp 8; mái mới để sang PR hình.
2. **PR cấp 9–10 phần hình** (đã làm): mái cấp 9, 10 và dáng cấp 9, 10 cho Điện và chín loại (cả chòi canh), chụp kiểm tra. Lầu nỏ đổi dáng cùng PR lầu nỏ lên cấp.
3. **PR binh khí bậc 3 và lầu nỏ lên cấp** (đã làm): xem mục Binh khí bậc 3 và lầu nỏ lên cấp ở trên.

## Kế hoạch: vùng đất bên kia sông (chủ dự án đã duyệt, đã làm)

Chủ dự án yêu cầu: khám phá vùng đất mới bên kia sông để mở rộng lãnh thổ, có bắc cầu, điều quân. Kế hoạch này làm lần đầu trên một nhánh riêng (cả năm PR) khi `main` còn cũ, nhưng nhánh ấy không kịp gộp. Sau đó `main` đi trước 72 commit (sông rộng 7 ô, khoảnh tự chọn, gỗ, làng chài, cổng thành, chương 4, cây đá), nên làm lại từ đầu trên `main` mới, theo đúng các phương án chủ dự án đã đồng ý, trừ những chỗ đổi ghi ở dưới. Như các kế hoạch trước, số cho chỉnh ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

**Đã chốt** (chủ dự án đồng ý mọi phương án khuyên dùng của bản đề xuất):
1. Bờ bên kia là đất thật trong cùng lưới kinh đô, không phải bản đồ vùng riêng: thấy cầu và quân qua sông ngay trước mắt.
2. Mở từ Điện cấp 4 ở chương 1.
3. Mở cả hai bờ: bờ nam sông Đà, bờ đông sông Thao.
4. Đánh đồn ngoài bãi chiến như phó bản, có cảnh hành quân qua cầu trên kinh đô trước trận.
5. Bên kia cho đặc sản đất, bản làng và của chôn; không thêm số công trình tối đa.
6. Giặc tới từ bên kia sông, có đồn biên để chia quân giữ hai bờ.
7. Lũ cuốn cầu tre; cầu hư thì người làm không sang được.
8. Tên gọi: "bờ nam sông Đà", "bờ đông sông Thao".

**Đổi khi làm lại trên `main` mới**:
- **Sông rộng 7 ô** (bến cấp 8 cùng hai thuyền buôn neo giữa dòng): bờ bên kia bắt đầu từ ô 59 chứ không phải ô 55, lưới **76×76** chứ không phải 72×72, cầu vắt qua 7 ô sông.
- **Đất bên kia không mua bằng của** (chủ dự án dặn khi bỏ lượt phát rừng, rồi chọn lại khi làm lại): mỗi khoảnh bên kia thuộc **vùng của một đồn giặc**; **dẹp đồn thì cả vùng ấy về tay ta**, không trả gạo, vỏ ốc. Bản đề xuất cũ cho trả gạo, vỏ ốc mở từng khoảnh sau khi dẹp đồn; nay bỏ.
- **Gỗ** đã là tài nguyên thứ năm: cầu gỗ tốn gỗ.
- **Làng chài** đã là công trình bên này: làng bên kia làm ra vỏ ốc gọi là **làng mò ốc**.
- **Cao Lỗ** đã có: đồn bậc 4 có tướng như trận chương 4 (`heroFor`).
- **Thủy binh Triệu** đã có: bờ bên kia có công trình thì thuyền giặc cũng có thể cập bờ ấy (PR 5).

**Học cơ chế** từ game cùng thể loại (chỉ học cơ chế, luật chơi và hình ảnh vẫn là của riêng game này):
- Northgard: bản đồ chia vùng; trinh sát đi dò sương mù; có vùng bị thú dữ, quái vật giữ, phải đem quân dẹp mới chiếm được; nhiều vùng có đặc điểm riêng có lợi cho công trình hợp với nó.
- Rise of Kingdoms: trinh sát mở sương mù; đồn man di rải trên bản đồ để đánh lấy thưởng; cửa ải phải chiếm mới sang được vùng sau.

### Bản đồ

```
             x 0–1   2 … 51     52–58      59 … 73    74–75
  z 0–1      rừng    rừng       sông Thao  rừng       rừng
  z 2–51     rừng    KINH ĐÔ    sông Thao  BỜ ĐÔNG    rừng
  z 52–58    ─────────────────── sông Đà ──────────────────
  z 59–73    rừng    BỜ NAM     rừng (góc đông nam)
  z 74–75    rừng    rừng       rừng
```

- Lưới 76×76. Sông Thao (x 52–58) chảy từ bắc xuống, đổ vào sông Đà ở ngã ba; sông Đà (z 52–58) chảy suốt bề ngang về phía đông. Mọi tọa độ bên này giữ nguyên.
- **Bờ nam sông Đà**: ô x 2–51, z 59–73. **Bờ đông sông Thao**: ô x 59–73, z 2–51. Mỗi bờ sâu 3 khoảnh, dài 10 khoảnh: 30 khoảnh mỗi bờ. Hai ô ngoài cùng (74–75) là rừng, chỗ giặc bên kia xuất phát. Góc đông nam sau ngã ba là rừng không khai phá.
- Độ cao bờ bên kia theo cùng luật bên này, soi gương qua sông: ba ô sát sông là bãi bồi bậc 0, vào trong là đồng bằng có gò, sát rừng là đồi. Nhiễu tính theo tọa độ ô, nên độ cao bên này **giữ y như cũ** (test so dấu vân tay).
- Trong trận giữ kinh đô, thủy quái và thuyền giặc vẫn chỉ dùng ba ô sông sát bờ bên này (`RIVER_DIVE`, ô 55), như khi sông trong lưới còn rộng 3 ô, nên độ khó mọi trận giữ nguyên.

### Cầu

- Thẻ **Cầu** trong bảng Xây dựng, mở ở Điện cấp 4. Cầu rộng 2 ô, vắt qua 7 ô sông; đầu bên này chạm đất đã khai phá. Tối đa một cầu qua sông Đà, một cầu qua sông Thao. Chạm đâu thì cầu bám theo sông, dịch tới đó.
- Bắc cầu xong thì **khoảnh đầu cầu** (khoảnh bên kia mà đầu cầu chạm vào) được dò và mở luôn, làm chỗ đặt chân. Không bắc cầu thẳng vào khoảnh có đồn.

  | Cấp | Tên | Cần | Giá (nháp) | Máu | Lũ |
  |---|---|---|---|---|---|
  | 1 | Cầu cọc gỗ (trước là cầu phao tre) | Điện 4 | 400 gạo, 300 vỏ ốc, 200 đất đá | 600 | lũ từ bậc 2 thì cuốn trôi (hư) |
  | 2 | Cầu trụ đá (trước là cầu gỗ) | Điện 6 | 1400 vỏ ốc, 1000 đất đá, 800 gỗ, 250 sắt | 1500 | chịu tới bậc 2, bậc 3 thì hư |
  | 3 | Cầu lớn mái ngói (trước là cầu gỗ lớn có lầu đầu cầu) | Điện 7 | 2400 vỏ ốc, 2000 đất đá, 1500 gỗ, 500 sắt | 2600 | không sợ lũ |

- Quân ta, giặc trên bộ và người làm đi qua cầu như đi trên đất; quân ta đuổi giặc sang bờ bên kia thì đi vòng qua cầu, không lội sông. Cầu hư thì không ai qua được. Sửa cầu tốn 30% giá như công trình khác. Giặc không nhắm phá cầu. Thuyền đi dưới gầm cầu.
- Cầu bị lũ cuốn thì phải sửa, nhưng không tính là để mất mùa lũ.
- **Chỗ có cầu thì sông không còn là hào kín**: đếm vòng thành coi ô cầu là đi được. Vòng thành dựa vào bờ sông mà hở ở đầu cầu thì không tính nữa. Mẫu Cổ Loa có vòng kín quanh Điện, không chạm sông, nên không đổi.
- Áp mẫu kinh đô chừa ô đầu cầu bên này.
- **Hai đầu cầu gác lên mặt bờ**: cầu có ván gác và xà chặn nằm trên đất bờ; bờ đầu cầu đắp cao thì đầu cầu lên theo, cầu vồng giữa sông cao hơn cả hai bờ. Người trinh sát, quân hành quân, lính hai bên trong trận giữ kinh đô đi trên mặt cầu đúng như hình vẽ; thuyền, thủy quái qua chỗ cầu thì đi dưới gầm.
- Cầu không đắp nền được. Bản lưu cũ đã lỡ đắp nền cầu thì khi tải, lòng sông dưới cầu hạ lại như cũ và hoàn đủ số đất đá đã tiêu.

### Sương mù và trinh sát

- Mỗi khoảnh bên kia có ba trạng thái: **chưa dò** (mây phủ, chỉ thấy ngọn cây), **đã dò** (thấy địa hình và điểm lạ), **đã mở** (xây được).
- Chạm khoảnh chưa dò sát vùng đã dò (4 hướng) để **sai trinh sát**: 60 gạo, 20 vỏ ốc. Người trinh sát chạy từ sân Điện qua cầu tới đó; sau **40 giây chơi** thì khoảnh ấy và các khoảnh kề cạnh hiện ra. Một lúc một trinh sát, từ Điện 6 thì hai. Cầu sang bờ ấy phải còn nguyên.
- Trinh sát đi theo đồng hồ chơi như thuyền buôn, vẫn đi khi có giặc hay lũ (chỉ là dò đường).

### Đồn giặc, vùng đồn, điểm lạ

Điểm lạ cố định, mọi máy như nhau, hai bờ chung khung đồn. Khoảnh đếm `i` từ tây (bờ nam) hay từ bắc (bờ đông), `j` từ bờ sông; ngã ba ở phía `i` = 9, gần kinh đô:

```
j\i  0      1      2      3      4      5      6      7      8      9
2    .      .      cua    Đ4     .      .      đs3    Đ3     .      cua
1    đs2    Đ2     .      .      làng   Đ2     .      .      đs1    .
0    làng   .      .      Đ1     .      .      .      .      Đ1     .
```

Mỗi khoảnh thuộc vùng của một đồn (chữ cái là đồn, hoa là chỗ đồn đóng):

```
j\i  0  1  2  3  4  5  6  7  8  9
2    c  c  e  E  e  d  f  F  f  b
1    c  C  c  a  d  D  d  f  b  b
0    c  c  a  A  a  d  b  b  B  b
```

| Đồn | Bậc | Vùng | Trong vùng |
|---|---|---|---|
| A (3, 0) | 1 | 4 khoảnh | đất trống |
| B (8, 0) | 1 | 7 khoảnh | đặc sản đs1, của chôn (9, 2) |
| C (1, 1) | 2 | 7 khoảnh | làng (0, 0), đặc sản đs2 |
| D (5, 1) | 2 | 5 khoảnh | làng (4, 1) |
| E (3, 2) | 4 | 3 khoảnh | của chôn (2, 2) |
| F (7, 2) | 3 | 4 khoảnh | đặc sản đs3 |

| Ô | Bờ nam sông Đà | Bờ đông sông Thao |
|---|---|---|
| đs1 | bãi phù sa | núi đá |
| đs2 | bãi phù sa | mỏ sắt |
| đs3 | núi đá | mỏ sắt |
| làng (4, 1) | làng trồng lúa (gạo) | làng thợ đá (đất đá) |
| làng (0, 0) | làng mò ốc (vỏ ốc) | làng thợ rèn (sắt) |

- Đồn chỉ cần dò thấy là đánh được, không cần mở đất tới nơi. Dẹp đồn thì đồn cháy rồi tan, cờ đỏ của ta cắm lên, **cả vùng của đồn được mở**, kể cả khoảnh chưa dò (dò luôn). Đồn đã dẹp thì hết, không đánh lại.
- Khoảnh đầu cầu mở khi bắc cầu dù nằm trong vùng đồn chưa dẹp; các khoảnh khác của vùng ấy vẫn chờ dẹp đồn.

### Điều quân dẹp đồn

- Chạm đồn đã dò: bảng đồn ghi quân giặc, bậc, cần chương nào, thưởng, vùng sẽ mở. Nút **Điều quân** mở bảng xếp quân như phó bản.
- Bốn bậc theo bốn chương, mỗi bậc là giặc của chương ấy: bậc 1 giặc Ân (Điện 4), bậc 2 thủy quái ở đầm lau (vào chương 2), bậc 3 yêu tinh (vào chương 3), bậc 4 quân Triệu trên bộ (vào chương 4). Chương 5 thêm **đồn quân Hán bậc 5** ở chỗ đồn bậc 4 cũ (mục **Đồn quân Hán bậc 5** dưới đây). Tướng chọn sẵn như trận của chương ứng với bậc; từ đợt 9 rà soát người chơi chọn lại được tướng truyện đời tới chương ấy, như thử thách (`campHeroes`, `campHeroList`), trừ đồn quân Hán chỉ Hai Bà. Mỗi bậc đo thêm: nửa quân, chơi giỏi, với mọi tướng chọn được lúc mạnh nhất (`lateTuong`) cũng thua.
- Thưởng lần đầu (nháp): bậc 1: 400 gạo, 300 vỏ ốc, 250 đất đá, 60 sắt; bậc 2: 1300, 900, 700, 180; bậc 3: 2400, 1700, 1500, 400; bậc 4: 4200, 3500, 3100, 800. Số giặc và máu đo bằng test theo **Chuẩn cân bằng phó bản**.
- Đánh ngoài bãi chiến như phó bản: lính chết thì mất; thua thì đồn còn đó, đánh lại được; đang đánh thì đồng hồ giặc đứng. Trước trận, quân đi thành hàng từ doanh trại qua cầu tới đồn vài giây ngay trên kinh đô. Bãi chiến mới **bờ bên kia**: bãi sông có lau sậy, cầu tre sau lưng quân ta, đồn rào cọc sau lưng giặc.

### Đất bên kia được gì

- Công trình bên kia vẫn tính vào số tối đa chung. Bên kia cho ba thứ bên này không có:
  - **Đặc sản đất**: công trình có móng nằm trọn trong khoảnh đặc sản hợp nghề làm ra thêm **30%** (bãi phù sa: ruộng lúa, ruộng nếp; núi đá: bãi đất đá; mỏ sắt: lò rèn);
  - **Bản làng**: dâng lễ kết thân (600 gạo, 400 vỏ ốc) khi làng đã về vùng ta thì làng về theo, làm ra bằng nửa một công trình cùng nghề đủ người ở cấp bằng cấp Điện, không cần dân;
  - **Của chôn**: khoảnh có của chôn được mở thì đào được một lần, thưởng 5% giá nâng Điện lên cấp kế tiếp.
- Cầu hư thì công trình bên kia không có người làm (dân bên này không sang được); làng vẫn làm ra.
- Áp mẫu kinh đô chỉ xếp bờ bên này. Người chơi mô phỏng không sang sông, nên nhịp lên Điện ở `balance.test.ts` không đổi.

### Phòng thủ hai bờ

- Bờ bên kia đã có công trình hay làng về theo thì cứ ba đợt giặc trên bộ có một đợt tới từ **bìa rừng bên kia**; trinh sát báo hướng ("bên kia sông Đà", "bên kia sông Thao").
- Giặc bên kia nhắm làng gần nhất trước, rồi qua cầu tìm kho và Điện; cầu hư thì chỉ phá bên kia rồi rút.
- **Đồn biên** (4×4, chỉ dựng bên kia, mỗi bờ một, cần Điện 5): chọn số lính đóng ở đồn; khi giữ kinh đô, lính đóng ra trận từ đồn biên.
- Thủy binh Triệu: bờ bên kia có công trình thì thuyền cũng có thể cập bờ ấy.

### Hình ảnh

- Bờ bên kia là đất bậc thang như bên này, rừng phủ chỗ chưa mở, thưa hơn bên này một chút và không đổ bóng cho nhẹ máy.
- Sương mù: mây cuộn màu kem như giấy, viền mực, xoắn như hoa văn mây trên trống đồng; dò xong thì tan trong chừng 1 giây.
- (Đã vẽ lại ở diorama bước 6.) Cấp 1 cầu cọc gỗ lan can tre; cấp 2 trụ đá, lan can gỗ; cấp 3 trụ đá có mũi rẽ nước, lan can đỏ, mái ngói ở hai đầu cầu. Cầu phao tre chỉ còn ở bãi chiến đánh đồn.
- Đồn giặc theo bậc, rào cọc nhọn, lều, lửa trại, vài lính gác đứng yên. Bản làng: hai ba nhà sàn nhỏ, cờ trắng; về theo thì cắm cờ đỏ. Đặc sản: phù sa đất nâu thẫm có lau, núi đá xám lộ, mỏ sắt đá đỏ gỉ. Của chôn: gò đất lóe ánh đồng.

### Bản lưu

- **Phiên bản 18** (PR 1): mảng độ cao dàn lại từ 55×55 sang 76×76; ô sông và bờ bên kia lấy độ cao tự nhiên. Trận giữ kinh đô đang dở thì đổi đường đi của giặc (lưu theo chỉ số ô) sang chỉ số ô mới, đánh tiếp được.
- Các PR sau thêm phần bên kia: khoảnh đã dò, đã mở, trinh sát đang đi, đồn đã dẹp, làng đã về theo, lính đóng ở đồn biên. Cầu và đồn biên là công trình như mọi công trình khác.

### Thứ tự làm

1. **PR 1: lưới qua sông** (đã làm, bản lưu v18): nới lưới lên 76×76, đất thật ở hai bờ bên kia (toàn rừng, chưa mở được), độ cao, nâng bản lưu. Luật chơi chưa đổi gì. Chi tiết đã làm:
   - **Tọa độ cảnh** giữ gốc ở tâm lưới 55×55 cũ (`HALF` = 27,5 trong `world.ts`), nên camera, ánh nắng, bóng đổ và ảnh chụp thử không xê dịch. Camera vẫn kéo trong vùng đất bên này.
   - **Nước** chỉ phủ hai dòng sông; mảng nước lũ phủ kín bờ bên kia trước đây bỏ đi (bờ bên kia chưa khai phá nên không ngập, như rừng bên này).
   - **Thủy quái bỏ chạy** lặn ở ô 55 như trước, thuyền giặc Triệu hiện ra ở đó (`RIVER_DIVE`).
   - **Thuyền** xuôi sông Thao tới ngã ba thì rẽ sang sông Đà; thuyền sông Đà chạy suốt. Trước đây sông Thao chảy suốt, sông Đà đổ vào sông Thao.
   - **Nặng máy**: rừng hai bờ bên kia dựng riêng một lần (bên này dựng lại mỗi lần phát rừng), mật độ 0,4 (bãi bồi 0,22) so với 0,65 bên này, không đổ bóng; rừng ngoài lưới sau bờ bên kia chỉ một dải thưa 5 ô.
2. **PR 2: cầu, sương mù, trinh sát, điểm lạ** (đã làm, cùng bản lưu v18), đoạn truyện "Bên kia sông". Số như bảng trên (giá cầu, lũ cuốn cầu, trinh sát 60 gạo 20 vỏ ốc, 40 giây). Chi tiết đã làm:
   - **Luật** ở `src/game/benKia.ts`: khoảnh bên kia, điểm lạ cố định, vùng đồn (`campOf`, `regionOf`), cầu (`bridgeFit`, `bridgeSnap`, đầu cầu), trinh sát. Cầu là hai loại công trình `cauSongDa` (2×7 ô, nằm trên sông Đà) và `cauSongThao` (7×2 ô), mỗi loại một cái. Ô cầu còn nguyên đi được (tìm đường, đếm vòng thành); cầu không phải đích của giặc, không chắn đường.
   - **Đất đã mở bên kia** dùng chung mặt nạ đất đã mở với bên này (`openMask`): dựng công trình, đắp đất, lũ loang như bên này. Khoảnh đầu cầu mở dù vùng ấy còn đồn giữ.
   - **Chạm để đặt cầu**: cầu bám theo sông, chạm đâu thì cầu dịch dọc sông tới đó. Cầu không dời được. Có cầu thì camera kéo được sang bờ bên kia.
   - **Mây mù** chỉ hiện từ Điện cấp 4 (lúc kể đoạn "Bên kia sông"), để đầu chương 1 nhìn như cũ. Mây cuộn màu kem viền mực, mỗi khoảnh bảy cụm, ngọn cây nhô lên; khoảnh vừa dò thì mây phình ra, bay lên, mờ dần trong một giây. Góc đông nam sau ngã ba không thuộc khoảnh nào nên không có mây.
   - **Điểm lạ đã dò**: khoảnh ấy phát trống cả khoảnh. Đồn bậc 1 và 4 có rào cọc, lều, cờ, lửa trại; bậc 2 vũng bùn lau sậy xương cá; bậc 3 đá tím, ma trơi; mỗi đồn hai lính gác đứng yên đúng loại giặc. Làng: ba nhà sàn nhỏ, cờ trắng. Bãi phù sa: đất bùn nâu thẫm, vũng nước, khóm lau; núi đá đá xám; mỏ sắt đá đỏ gỉ. Của chôn: gò đất lấp ló mặt trống đồng. Đồn đã dẹp: đất cháy sém, cọc đổ, cờ đỏ của ta (dùng từ PR 3). Hình vẽ ở `src/render/benKia.ts`.
   - **Cầu**: cấp 1 bảy bè tre kết dây mây nhấp nhô theo sóng; cấp 2 cầu gỗ vồng nhẹ, lan can gỗ; cấp 3 vồng cao, lan can đỏ, lầu canh mái ngói ở đầu cầu bên này. Bảng cầu ghi sức chịu lũ của cấp này và cấp sau, và nhắc vòng thành dựa sông bị hở ở đầu cầu. Cầu bị lũ cuốn không tính là để mất mùa lũ.
   - **Người trinh sát** (giáo binh có khung xương) chạy từ sân Điện qua cầu tới khoảnh đang dò, đúng nhịp đồng hồ chơi. Dòng tin trên dock báo trinh sát đang đi, đếm ngược; về tới nơi thì báo một dòng.
   - **Bảng Đất bên kia sông**: chạm đất bên kia chưa mở (không trúng công trình). Ghi bờ, khoảnh thứ mấy, đã dò chưa, điểm lạ, đồn nào giữ vùng ấy, nút Sai trinh sát kèm giá hay lý do chưa sai được.
   - **Nặng máy**: mây cả 60 khoảnh là một lệnh vẽ (thêm viền mực một lệnh). Cảnh kinh đô Điện 5 có hai cầu, mây phủ gần hết: chừng 480–560 lệnh vẽ, 5,2–5,5 triệu tam giác.
3. **PR 3: đồn giặc và điều quân** (đã làm): 12 đồn bốn bậc, dẹp đồn chiếm vùng, hành quân qua cầu, bãi chiến bờ bên kia, cân bằng theo chuẩn. Số cuối cùng:

   | Bậc | Quân giặc | Máu | Tướng khi đo | Quân mẫu | Thưởng (một lần) |
   |---|---|---|---|---|---|
   | 1 | 7 lính giáo, 4 cung, 2 chiến xa | ×1,9 | không tướng | 10 giáo, 6 cung, 3 voi (25 chỗ, vừa 28 chỗ một trận ở Điện 4) | 400 gạo, 300 vỏ ốc, 250 đất đá, 60 sắt |
   | 2 | 11 tôm binh, 7 cá phun nước, 3 cá sấu | ×2,8 | Gióng hiển linh | 14 giáo, 12 cung, 4 voi | 1300 gạo, 900 vỏ ốc, 700 đất đá, 180 sắt |
   | 3 | 12 quỷ núi, 7 ma trơi, 3 hổ tinh | ×3,05 | Sơn Tinh hiển linh | như trên | 2400 gạo, 1700 vỏ ốc, 1500 đất đá, 400 sắt |
   | 4 | 14 lính khiên, 8 nỏ thủ, 4 kỵ binh Triệu | ×2,5 | An Dương Vương | 11 giáo, 10 cung, 3 voi, 4 nỏ (quân mẫu chương 4) | 4200 gạo, 3500 vỏ ốc, 3100 đất đá, 800 sắt |

   - Máu là mức cao nhất mà người chơi thường (bấm chậm 1,5 giây, không có Đền) vẫn thắng cả 10 hạt giống thử, đo lại trên bộ máy trận hiện tại (ra đúng như lần đo trên nhánh cũ). Ở mức ấy, không tướng hay nửa quân thì chơi giỏi cũng thua cả 10 lần (bậc 1: nửa quân thua). Test giữ chuẩn với 3 hạt giống (`benKia.test.ts`, `fightField` ở `testkit.ts`). Bậc 2 hạ từ ×2,95 xuống ×2,8, bậc 4 từ ×2,6 xuống ×2,5 khi bãi bờ bên kia có vật cản (mục **Bãi chiến có vật cản**).
   - Tướng ra trận như trận của chương ứng với bậc (`campHero`, `heroFor` không theo màn): bậc 4 là An Dương Vương, vua đã xuống biển thì Cao Lỗ. Đánh được khi: đã dò thấy đồn, tới đúng chương (bậc 1 cần Điện cấp 4), có doanh trại, cầu sang bờ ấy còn nguyên, không đang có giặc hay đang đánh phó bản; mang tối đa số chỗ một trận phó bản (`FIELD_CAP`). Huân công, binh khí, phúc lành cộng như phó bản.
   - **Dẹp đồn**: nhận thưởng một lần, cả vùng của đồn được dò và mở (`finishCamp`). Đồn đã dẹp thì hết. Thắng đồn không tính là thắng màn phó bản.
   - **Bảng đồn** nằm trong bảng Đất bên kia sông: quân giặc, thưởng một lần, số khoảnh sẽ về tay ta, tướng ra trận, lời báo đỏ như thẻ màn, nút ⚔️ Điều quân mở bảng xếp quân (dùng chung với phó bản).
   - **Hành quân**: bấm Xuất quân thì đóng bảng, quân ta (tối đa chừng 18 người theo đúng tỉ lệ binh chủng) đi thành hàng từ sân doanh trại tới đầu cầu, qua cầu, tới đồn trong 3,2 giây, camera đi theo đầu hàng; rồi sang bãi chiến.
   - **Bãi chiến bờ bên kia** (nền `benKia` trong `battlefield.ts`): sông chảy ngang sau lưng quân ta có cầu phao tre, lau sậy hai bờ (chừa chỗ Lạc tướng đánh trống và đầu cầu), giặc đóng đồn rào cọc có lều và cờ. Đồn bậc 3 (yêu tinh) dùng bãi núi Thất Diệu.
   - **Kết quả**: hộp kết quả như phó bản, tiêu đề "Dẹp xong đồn giặc", chỉ có nút về kinh đô. Ở kinh đô, đồn đã dẹp thành đất cháy sém có cờ đỏ của ta.

### Đồn quân Hán bậc 5 (đợt 9 rà soát, chủ dự án đã chọn, đã làm)

Chủ dự án chọn cả bốn phương án khuyên dùng (`docs/de-xuat/ra-soat-du-an.md` C4.8):

- **Chỗ**: mỗi bờ một đồn, quân Hán đắp lại đồn trên nền trại quân Triệu (đồn bậc 4, khoảnh (3, 2)) đã dẹp (`HAN_CHO`, `hasHan`, `donBac` ở `benKia.ts`). Đồn không giữ vùng: đất quanh vẫn của ta, công trình vẫn làm ra; chưa dẹp đồn bậc 4 thì phải dẹp trước.
- **Nền đồn chừa sẵn** (sau duyệt PR đợt 9): từ khi dẹp đồn bậc 4, 3×3 ô giữa khoảnh ấy là nền đồn cũ, không dựng hay dời công trình vào (lý do `nenHan`: "Chừa nền đồn cũ: giặc sẽ quay lại đóng đồn ở đây"), như ba ô giữa khoảnh làng; dẹp xong đồn quân Hán thì dựng được (`nenHan`, `chanNenHan` ở `benKia.ts`, kiểm ở `fitsAt`, `fitsWithout`). Không thì mô hình đồn hiện ra ở chương 5 đè lên nhà, ruộng người chơi đã dựng.
- **Mở**: khi vào chương 5 (`tierOpen(5)`). Dẹp một lần như các đồn khác (`benKia.han`: đồn quân Hán đã dẹp; trường tùy chọn, không lên phiên bản lưu; `isBenKiaState` kiểm).
- **Trận**: 13 lính kích, 8 nỏ thủ, 4 giáp sĩ Hán, máu ×1,8, nền thành Luy Lâu (`luyLau`, bố cục `luyLau` của chương 5). **Chỉ Hai Bà cầm quân** (`HAN_TUONG`, lý do `chiHaiBa`: đúng truyện Hai Bà đánh quân Hán, như màn 16 chỉ Sơn Tinh); hai bà đều kiệt sức thì đánh không tướng như đồn chưa có tướng. Đo theo chuẩn đồn: người chơi thường có Hai Bà (chưa hiển linh, chưa có Hiệu triệu, vì đồn mở ngay khi vào chương 5) với quân mẫu chương 4 thắng cả 10 hạt giống trong khoảng ×1,6–×1,8; không tướng hay nửa quân, chơi giỏi cũng thua (`benKia.test.ts`, `node scripts/do-bai.mjs d5`). Bản đợt 9 lấy ×1,7 và cho chọn mọi tướng tới chương 5; duyệt PR đo lại với mọi tướng lúc mạnh nhất: Cao Lỗ hiển linh mang nửa quân thắng 10/10 ở mọi mức máu thử, Hai Bà hiển linh (sau hết truyện) nửa quân thắng 9/10 ở ×1,7, thua hết từ ×1,8. Chủ dự án chọn chỉ Hai Bà, máu ×1,8 (người chơi thường thắng 10/10, chậm nhất 39 giây).
- **Thưởng một lần**: 6500 gạo, 5400 vỏ ốc, 4800 đất đá, 1200 sắt, cộng một món đồ cấp chương 5 (`roiDo(…, 'don', 5)`). Trận ghi bậc (`Battle.donBac`, `StageResult.bac`; `battleBac`, `resultBac` cho bản lưu cũ đang đánh dở).
- **Giao diện**: bảng Đất bên kia sông ở khoảnh ấy ghi trại quân Triệu đã dẹp, rồi khối Đồn quân Hán 🏕️ (lời tả, quân giặc, địa hình, thưởng, tướng, nút Điều quân); hộp kết quả ghi "Đồn quân Hán tan…". Lạc hầu báo một lần khi đồn hiện ra (khóa `donHan`, `DON_HAN_HINT` ở `lacHau.ts`).
- **Hình**: dấu đồn trên kinh đô (`donHan` trong `poiMarker` ở `render/benKia.ts`): vòng tường đất nện thấp hở cổng, lầu canh mái ngói đen, hai lều, lửa trại, cờ đỏ son viền đen, hai lính kích gác trong cổng, gọn trong nền 3×3 ô; World `syncPois` vẽ đồn quân Hán thay dấu đồn đã dẹp. Bản lưu cũ đã dựng nhà trên nền đồn trước khi có luật chừa nền (`nenHanChiem`) thì chỉ cắm cờ hiệu quân Hán ở ô trống gần giữa khoảnh nhất (`coHan`), không vẽ đồn đè lên nhà.
   - **Ô đầu cầu** (hai bờ) chừa làm lối lên cầu: không dựng hay dời công trình đè lên (đường đi thì trải được), như áp mẫu đã chừa.
4. **PR 4: đặc sản, bản làng, của chôn** (đã làm). Số cuối cùng và những chỗ đổi so với nhánh cũ:
   - **Không có bước khai phá trả của**: đất bên kia mở khi bắc cầu (khoảnh đầu cầu) hay khi dẹp đồn (cả vùng). Nhánh cũ có `openPlot` trả 5% giá nâng Điện; nay bỏ theo quyết định "dẹp đồn chiếm cả vùng".
   - **Đặc sản**: móng nằm trọn trong khoảnh đặc sản hợp nghề thì làm ra thêm 30% (bãi phù sa: ruộng lúa, ruộng nếp; núi đá: bãi đất đá; mỏ sắt: lò rèn). Đất đặc sản đã về tay ta pha màu (nâu thẫm, xám, đỏ gỉ) thay cho dấu đặc sản, để biết dựng vào đâu. Bảng công trình ghi "Bãi phù sa: làm ra thêm 30%".
   - **Bản làng**: dâng lễ kết thân 600 gạo, 400 vỏ ốc khi đất làng đã về tay ta. Làng về theo làm ra bằng **nửa** một công trình cùng nghề đủ người ở cấp bằng cấp Điện (làng lúa như ruộng, làng mò ốc như bến, làng thợ đá như bãi đất đá, làng thợ rèn như lò rèn), không cần dân, có đền và phúc lành cộng thêm. Ở Điện 6 bốn làng thêm 75 gạo, 75 vỏ ốc, 72,5 đất đá, 20 sắt mỗi phút: chừng 10%, 15%, 15%, 30% số làm ra bình quân của người chơi mô phỏng trong chương 2 (sắt là thứ được nhiều nhất, vì sắt hiếm; số này cho chỉnh khi chơi thử). Ba ô giữa khoảnh làng là nhà làng, không dựng công trình đè lên được; làng về theo thì cắm cờ đỏ, có dân làm việc theo nghề.
   - **Của chôn**: khoảnh có của chôn về tay ta (dẹp đồn giữ vùng ấy) thì đào được một lần, thưởng 5% giá nâng Điện lên cấp kế tiếp, mọi loại tài nguyên trong giá ấy; ghi chung vào phần thưởng của trận dẹp đồn.
   - **Cầu hư** (hay chưa có) thì công trình bên kia không làm ra gì, kể cả làng chài bên kia không đánh cá; bảng công trình báo đỏ. Làng vẫn làm ra.
   - **Bến, làng chài** dựng được sát sông ở bờ bên kia, quay mặt ra sông (`riverFacing`), thuyền neo đúng phía. Thuyền buôn ghé bến bên này trước.
   - Người chơi mô phỏng không sang sông, nên nhịp lên Điện ở `balance.test.ts` và sổ kinh tế không đổi.
5. **PR 5: phòng thủ hai bờ** (đã làm): giặc từ bìa rừng bên kia, đồn biên, thủy binh Triệu cập bờ bên kia. Chi tiết đã làm:
   - **Lịch**: bờ bên kia đã có công trình (kể cả nhà làng, đồn biên; cầu thì không tính) thì đợt giặc thứ 3, 6, 9… tới bờ bên kia (`farRaidBank`); hai bờ đều có thì thay phiên. Giặc trên bộ (giặc Ân, yêu tinh, quân Triệu) ra từ bìa rừng ngoài cùng bên ấy (`namXa`, `dongXa`); thủy binh Triệu cập bờ bên ấy. Lũ vẫn từ sông như cũ. Chưa có gì bên kia thì lịch như cũ. Trinh sát báo "bên kia sông Đà / bên kia sông Thao", dải đỏ ở bìa rừng bên ấy, nút xem lướt camera tới đó.
   - **Bản làng thành công trình** (`banLang`, 3×3 giữa khoảnh làng, dựng khi làng về theo): giặc đánh được, máu 700. Làng hư thì thôi làm ra; sửa tốn 30% lễ kết thân như công trình khác.
   - **Giặc bên kia** nhắm làng gần nhất trước; còn cầu sang bờ ấy thì qua cầu tìm kho rồi Điện; không có cầu (hay cầu hư) thì chỉ phá công trình bên ấy, hết thì rút về rừng.
   - **Đồn biên** (`donBien`, 4×4, mỗi bờ một, cần Điện 5, 800 gạo, 600 vỏ ốc, 600 đất đá, 100 sắt, máu 900): rào cọc, chòi canh, hai lán lính, cờ đỏ. Bảng đồn biên chọn số lính mỗi binh chủng đóng ở đồn (không quá quân đang có, trừ phần đóng ở bờ kia). Khi giữ kinh đô, lính đóng ra trận từ đồn biên còn nguyên, lấy bớt từ phần lính giữ kinh đô của các doanh trại (không thêm quân); đồn hư thì lại ra từ doanh trại. Dời đồn biên cũng chỉ trong bờ bên kia.
   - **Quân ta** đánh giặc gần nhất mà mình đánh tới được. Sông là hào: quân ta không lội qua sông (chủ dự án chốt, trước đây quân ta đi thẳng tới giặc kể cả lội qua sông). Giặc ở bờ bên kia thì quân ta đi vòng qua cầu còn nguyên (`stepGuard`, tìm đường trên đất `landMap`). Không có cầu hay cầu hư thì quân bên này đứng lại, chỉ lính bắn xa với tới được thì bắn qua sông. Đánh thủy quái, thuyền giặc thì lội ra được một ô sông sát bờ, không xa hơn. Có đồn biên thì lính đóng đồn đã ở sẵn bờ ấy.

## Bậc lên thành, lối đi trên nóc thành (chủ dự án yêu cầu, đã làm)

Chủ dự án yêu cầu cầu thang lên thành để khi giặc đánh, cung thủ lên hành lang trên thành bắn xuống. Chủ dự án chọn: lính đứng được trên cả thành Cổ Loa lẫn thành đất; lên bằng một công trình riêng là bậc lên thành; cung thủ, lính nỏ tự lên; trên thành bắn xa thêm 1 ô, giặc đánh gần không với tới. Sau đó chủ dự án yêu cầu thêm: bỏ gai trên thành, thêm lan can trên nóc thành, chỗ có ụ nỏ thì ụ nỏ dựng cao hơn và lính đi xuyên qua được bên dưới. Các số còn lại tự chọn, chủ dự án có thể đổi.

**Bậc lên thành** (`bacThanh`)

- Một ô, có từ Điện 3 (khi lũy lên được thành đất). Giá 150 đất đá, 100 gỗ; máu 800. Tối đa 2 ở Điện 3–4, 3 ở Điện 5–6, 4 ở Điện 7–8, 5 ở Điện 9–10. Không lên cấp. Dựng mất 15 giây như công trình thường (`XAY_MS`, xem mục Thời gian xây, tốp thợ, đố sử); bậc đang dựng thì lính chưa lên được.
- **Đặt**: sát (chung cạnh) mặt trong một đoạn thành đất (lũy cấp 2) hay thành Cổ Loa đã đắp xong, tức là ô bậc gần tâm Điện hơn đoạn thành (`stairWall` ở `game.ts`). Đoạn thành còn đang đắp dở, lũy đang lên thành đất thì chưa dựa được. Lũy tre không có mặt cho lính đứng. Dời bậc cũng phải sát mặt trong thành. Bậc ở mặt trong để lính trong thành lên được, và trận biết giặc đã vào trong hay còn ngoài thành.
- Giặc không nhắm phá bậc (như tường), chỉ phá khi bậc chắn đường. Lũ không làm hư. Áp mẫu kinh đô: mẫu chưa có chỗ cho bậc; bậc không vướng thì đứng yên, vướng chỗ của mẫu thì bị dỡ như đoạn tường thừa (dời ra xa thành thì vô dụng).
- Lạc hầu gợi ý một lần khi kinh đô đã có đoạn thành đất hay thành Cổ Loa.

**Lính trên nóc thành** (`stepClimber` ở `battle.ts`)

- Mặt thành đi được: các đoạn thành đất, thành Cổ Loa, cổng thành còn nguyên nối nhau theo cạnh ô thành từng dải (cổng nối liền mặt thành hai bên). Dải nào có bậc còn nguyên thì lính lên được. Đoạn thành, bậc bị phá thì dải ấy đứt ngay giữa trận.
- Chỉ **cung thủ và lính nỏ** lên thành (`TREN_THANH.units`); giáo binh, voi chiến, tướng đánh dưới đất như cũ.
- Lính dưới đất lên thành khi giặc gần nhất còn ở ngoài một dải thành có bậc trong vùng đất mình (gần mặt thành hơn gần bậc), hay đã ở trong tầm bắn từ dải ấy. Lính đi tới bậc gần nhất; dọc đường có giặc trong tầm thì vừa đi vừa bắn.
- Trên thành, lính đi dọc nóc tới ô gần nhất bắn tới giặc; giặc chưa tới tầm thì tới ô gần giặc nhất mà chờ. Ô đã có lính khác đứng thì tìm ô khác, hết ô mới đứng chung. Lính bước hẳn lên nóc thành rồi mới bắn, không bắn khi còn trên bậc.
- **Lợi thế**: bắn xa thêm 1 ô (`TREN_THANH.range`, như mọi tầm khi giữ kinh đô nhân 1,4). Giặc có tầm đánh không quá 2 ô (giáo, kích, đao, kỵ binh, thủy quái đánh gần) không với tới, phải phá đoạn thành dưới chân lính. Giặc bắn xa vẫn bắn được.
- Giặc đã vào trong thành, ngoài tầm bắn từ dải thành thì lính theo bậc xuống đánh dưới đất. Đoạn thành dưới chân bị phá thì lính xuống đất ngay, đánh tiếp.
- Người chơi mô phỏng chưa dựng bậc, các test độ khó giữ kinh đô không có bậc, nên độ khó các đợt giặc cũ không đổi. Có bậc thì giữ kinh đô dễ hơn: đó là phần thưởng cho người chơi đắp thành.

**Dáng**

- Bậc (`makeBacThanh` trong `src/render/buildings.ts`): bậc đất nện lát ván gỗ leo từ đất lên tới nóc đoạn thành kề bên (cao theo thành Cổ Loa hay thành đất, theo cả bậc đất), chân bậc đá kê, cột gỗ và tay vịn tre hai bên; World xoay mép cao về phía đoạn thành.
- **Nóc thành làm lối đi** (`buildWallTops` trong `src/render/models.ts`): bỏ chông tre trên thành đất, bỏ ụ góc răng cưa và cọc nhọn trên thành Cổ Loa. Hai đoạn cùng loại kề nhau có đất nối nóc thành một lối liền; mép ngoài (không kề đoạn cùng loại) có lan can gỗ cột đầu bịt đồng, ván chân đỏ; chỗ bậc lên và cổng thành để hở lan can.
- Chòi canh nhỏ trên thành Cổ Loa và ụ nỏ dựng trên bốn cột cao, sàn cao gần một người (`WALL_DECK`), lính đi dọc nóc thành lọt qua bên dưới.
- Lính trên thành đứng trên nóc thành; ai đi qua bậc thì theo dốc bậc (`fighterY` ở `world.ts`). Mũi tên bay từ nóc thành, tới nóc thành khi người bắn, người trúng đứng trên thành.

- Test (`bacThanh.test.ts`): chỗ đặt (mặt trong, thành đất, thành Cổ Loa, không lũy tre, dời), số tối đa, thời gian xây (đoạn thành đắp dở chưa dựa được), gợi ý của Lạc hầu; cung thủ lên thành Cổ Loa và thành đất, chỉ đứng trên nóc thành hay bậc, bắn được; không bậc thì không ai lên; giáo binh không lên, lính nỏ lên; bắn xa thêm 1 ô; giặc đánh gần không với tới, giặc bắn xa thì có; đoạn thành dưới chân bị phá thì xuống đất.

## Hồ Kim Quy (chủ dự án yêu cầu, đã làm)

Chủ dự án yêu cầu một công trình lớn tên Hồ Kim Quy, nơi thần Kim Quy trú ngụ, móng 8×8. Chủ dự án chọn tác dụng và lúc mở; các số còn lại tự chọn, chủ dự án có thể đổi.

**Chủ dự án đã chọn**

- **Tác dụng**: hồ còn nguyên thì **lũy (cả thành đất), thành Cổ Loa, cổng thành thêm 30% máu** khi giặc đánh (`KIM_QUY_WALLS`, `KIM_QUY_WALL_TYPES` ở `defs.ts`), như truyện thần Kim Quy giúp An Dương Vương xây thành không đổ. Đê không được thêm. Hồ hư thì thôi.
- **Mở khi Rùa Vàng hiện lên**: thắng màn 19 lần đầu ở chương 3 (mốc mở mới `ruaVang`, chưa tới thì báo "Phải diệt yêu tinh núi Thất Diệu (màn 19) để Rùa Vàng hiện lên"). Bảng Xây dựng chỉ hiện hồ từ chương 3.

**Tự chọn, chủ dự án có thể đổi**

- Dựng một lần, một cấp, không dỡ được, như các đền. Giá 2000 gạo, 2000 vỏ ốc, 2500 đất đá (đào hồ, kè bờ), 500 gỗ (miếu, cầu); chừng một lần thưởng màn 19. Máu 1000 như Đền Cổ Loa, giặc nhắm phá được.
- Không sợ nước lũ (miếu đứng trên gò giữa hồ).
- Trận giữ kinh đô ghi hồ còn nguyên lúc trận bắt đầu (`Battle.walls`, `hasKimQuy` ở `game.ts`); máu đầy của tường tính ở `maxHpOf` (`battle.ts`). Bản lưu giữ phiên bản 19: trận cũ không có cờ ấy thì coi như không có hồ.
- Lạc hầu gợi ý một lần khi mở (`NEW_HINTS`).
- **Mẫu kinh đô**: mẫu Cổ Loa chừa chỗ hồ ngoài vòng thành ngoài ở mọi cấp Điện; mẫu Cổ Loa giữ sông chừa chỗ từ Điện 6 (Điện 5 không đủ đất, hồ choán chỗ ruộng nếp; `Job` có thêm cấp Điện bắt đầu chừa chỗ, `mauFrom`). Mẫu Phong Châu, Đê bao không có chỗ hồ: áp hai mẫu ấy thì hồ đứng yên nếu không vướng, vướng thì dời ra chỗ trống gần nhất, không còn chỗ thì báo không đủ chỗ như mọi công trình (phát thêm rừng là được).
- Người chơi mô phỏng không dựng hồ, nên nhịp lên Điện và sổ thu chi giữ nguyên.
- **Dáng** (`src/render/congTrinh/hoKimQuy.ts`, bản vẽ ở `docs/bo-cuc-cong-trinh.md`): hồ bờ kè đá, sen nở ven bờ, lau sậy bờ sau; gò giữa hồ, miếu thờ thần mái thuyền lợp ngói viền đồng vàng, chim Lạc hai đầu nóc, đỉnh đồng ba chân trước cửa; cầu gỗ son cong vồng ra bờ trước; lối đá ra cổng hai cột chim Lạc; hai trống đồng trên giá, cờ đỏ cờ vàng; cây đa cổ thụ góc sau trái, bụi tre góc sau phải. Một thầy cúng đứng khấn trước miếu. **Rùa Vàng bơi** vòng quanh gò, có lúc lặn nửa mai; có hồ thì Rùa Vàng thôi bơi trên sông. Hồ hư thì miếu bốc khói, Rùa Vàng lặn mất (mặt hồ không nghiêng như công trình khác).
- Test ở `hoKimQuy.test.ts`: móng, giới hạn, mốc mở, gợi ý, máu tường có và không có hồ, cờ của trận giữ kinh đô, yêu tinh phá thành chậm hơn, lũ, mẫu kinh đô.

## Kế hoạch: biển Đông, bến thuyền khơi (chủ dự án yêu cầu, đã làm)

Chủ dự án yêu cầu: "Thêm biển, thuyền đánh cá cỡ lớn lên lv 8 mở", rồi dặn thêm: đặt biển ở **phía Đông**; có hai quần đảo **Hoàng Sa, Trường Sa**; sau này sẽ có cơ chế **điều quân ra đóng ở đảo ở Điện 10**; ngoài biển **lâu lâu có cá voi, cá heo bơi lội, nhảy lên**.

**Đã chốt** (chủ dự án chọn cả ba phương án khuyên dùng):
1. **Biển ngoài lưới, sau bờ đông**: sông Đà đổ ra cửa biển ngay sau mép đông của lưới. Biển, bãi cát và hai quần đảo vẽ ngoài lưới; lưới kinh đô giữ 76×76, không nâng bản lưu. (Sau đổi: bờ biển chéo ở đông nam, cửa biển ở góc đông nam trong lưới; xem Bố trí lại bản đồ.) Phương án bỏ: nới lưới sang đông (biển thật trong lưới, chạm mọi phần), bản đồ Biển Đông riêng (không thấy từ kinh đô).
2. **Thuyền đánh cá cỡ lớn là công trình mới**: **bến thuyền khơi**, dựng sát sông như bến, làng chài, mở ở Điện 8. Phương án bỏ: làng chài từ cấp 8 có thuyền ra biển (không có công trình riêng).
3. **Thuyền mang về cá biển và vỏ ốc**, đều mỗi phút như mọi công trình. Cá đỡ gạo ăn như cá làng chài; vỏ ốc vào kho (vỏ ốc tiền thời Văn Lang vốn là ốc biển). Lý do: sổ kinh tế cho thấy từ chương 2 cá làng chài đã đỡ hết gạo ăn của người chơi mô phỏng, thêm cá thuần thì gần như vô ích. Phương án bỏ: chuyến khơi theo đợt mang một mẻ lớn; chỉ cá. (Sau thêm: cá, vỏ ốc cũng phải gánh từ bến về kho, xa thì mất phần như mọi công trình; xem mục Dân gánh hàng về kho.)

### Bố trí lại bản đồ (chủ dự án chọn phương án C, đã làm)

Bản đầu đặt biển thẳng dọc mép đông, sau bờ đông sông Thao và một dải rừng 5 ô; Hoàng Sa ở đông bắc kinh đô. Chủ dự án yêu cầu "lập phương án bố trí lại map cho phù hợp vì vừa thêm phần biển". Bản dùng thử (bản đồ vẽ từ trên xuống, lật qua bốn bố cục, có số đo; giữ ở commit "Prototype bố trí bản đồ khi có biển Đông" của nhánh PR) so:

| Bố cục | Ý chính | Biển cách ngã ba | Hướng Hoàng Sa, Trường Sa (ngoài đời 128°, 144°) | Đổi luật | Việc |
|---|---|---|---|---|---|
| Gốc | biển sau bờ đông, bờ thẳng bắc–nam | 24 ô | 72°, 116° | không | không |
| B · Sát bờ đông | kéo biển vào sát lưng bờ đông, cửa sông có cồn | 20 ô | 92°, 128° | không | nhỏ |
| **C · Cửa biển đông nam** (chọn) | bờ chéo như Bắc Bộ, góc đông nam sau ngã ba thành cửa biển | 12 ô | 122°, 149° | không | vừa |
| D · Miền duyên hải | hàng khoảnh sát rừng của bờ đông thành bãi biển dựng được bến, giặc đổ bộ từ biển | 13 ô | 102°, 133° | có | lớn |

Chủ dự án chọn **C**, rồi trả lời ba câu hỏi kèm theo: hai quần đảo đặt **theo hướng ngoài đời**; thuyền giặc Triệu **vào từ biển**; biển **thấy từ Điện 1 nhưng mây che mờ** (xem hai mục dưới).

```
                 x 52–58     59 … 73     74–75   76 …
  z 2–51        sông Thao   BỜ ĐÔNG     rừng    đất liền ngoài lưới ╲ bãi cát ╲ BIỂN
  z 52–58       ───────── sông Đà ─────────► cửa biển (chừng x 72–79)
  z 59 … 75     BỜ NAM … │ góc đông nam: đất thấp dần, bãi cát, biển
                                        ╲  Hoàng Sa (108, 82)
                                          ╲      Trường Sa (102, 142)
```

- **Bờ biển chạy chéo** từ đông bắc xuống tây nam: mép bãi cát quanh đường x + z = 128 (`BIEN_CHEO`), lồi lõm theo nhiễu dọc bờ (`bienNhieu`). `bienDo(x, z)` là khoảng cách (ô, đo vuông góc với bờ) tới mép bãi cát: âm là đất liền, 0 tới 3 (`BAI_CAT`) là bãi cát, từ 3 là biển (`isSea`). Bãi cát cách mọi khoảnh bên kia và đất bên này hơn một ô (`bien.test.ts` canh): **không mất khoảnh nào**, không đổi luật đánh bờ bên kia.
- **Góc đông nam sau ngã ba** (rừng không khai phá, không thuộc khoảnh nào, giặc không ra từ đó) thành đất thấp dần, bãi cát rồi biển. **Cửa biển** ở cuối sông Đà chừng 12 ô sau ngã ba (`CUA_BIEN`, ô 79,25; 55,5). Từ Điện nhìn về ngã ba đã thấy bãi cát cửa biển ở mép màn hình.
- **Hai quần đảo theo hướng ngoài đời** nhìn từ Phong Châu: **Hoàng Sa** tâm ô (108, 82), hướng 122°, cách Điện 81 ô; **Trường Sa** tâm ô (102, 142), hướng 149°, cách 120 ô (xa gấp 1,5 lần). Ngư trường không chồng nhau, cách bãi cát xa.
- Mặt nước thuyền đi được (`isWater`): sông trong lưới, sông Đà qua bãi cát ra cửa biển, sông Thao từ phía bắc, biển ngoài các đảo (cả góc đông nam trong lưới). Đường thuyền khơi: xuôi sông Đà ra cửa biển, ra khơi ba ô về đông nam rồi rẽ về ngư trường. Một chuyến ra Hoàng Sa từ bến sát ngã ba chừng 2 phút 46 giây (trước 3 phút 4 giây).
- Đất ngoài lưới phía đông bắc (sau bờ đông) và tây nam (sau bờ nam) kéo dài tới bờ biển chéo, gần bờ thấp dần (chỉ để nhìn). Độ cao trong state không đổi: chỉ hình vẽ thấp xuống (`shoreCap` ở `render/bien.ts`).
- Mỗi quần đảo có một **đảo chính 20 × 20 ô** (chủ dự án yêu cầu sau khi xem bản đầu, lúc ấy đảo lớn nhất chỉ chừng 4 ô) và các đảo nhỏ quanh đó (Hoàng Sa 7, Trường Sa 10, rải rộng hơn). Đảo chính đất theo ô như kinh đô (`DAO_CHINH`, `daoChinh`, `daoGoc`): hình vuông bo góc, bờ lồi lõm theo hạt giống mỗi quần đảo (chừng 365 ô đất), mỗi ô biết cách bờ mấy ô. Đây là chỗ sau này dựng đồn đóng quân.
- Mỗi quần đảo có **ngư trường**: vòng tròn quanh quần đảo (bán kính 22 và 26 ô), ngoài mọi đảo và rạn san hô, chỗ thuyền kéo lưới.
- Không dựng công trình trên biển; lũ không lan ra biển (lũ không loang vào góc rừng không khai phá). Thủy binh Triệu tới từ biển (dưới đây); giặc khác không tới từ biển.
- **Thủy binh Triệu vào từ biển**: trong 60 giây trinh sát báo đợt thủy binh, đoàn thuyền đen buồm đỏ hiện ngoài khơi, vào cửa biển, ngược sông Đà (đánh phía sông Thao thì rẽ lên ở ngã ba), mỗi thuyền tới đúng chỗ nó hiện ra khi trận mở (`upcomingBoats` ở `game.ts`, `plannedBoats`, `boatLayout` ở `battle.ts`, cùng dòng số ngẫu nhiên của trận `battleSeed`). Trận đánh y như cũ (chỗ thuyền, giờ chèo, quân số), nên độ khó mọi đợt thủy binh giữ nguyên. Dòng báo ghi "thuyền đen buồm đỏ từ biển vào cửa sông, kéo tới sông phía …". Thuyền đi đều 2 ô mỗi giây, thuyền đi xa thì ra khơi sớm hơn, nên đoàn giãn thành hàng dọc sông.
- **Biển thấy từ Điện 1, mây che mờ**: từ đầu game camera đã kéo được ra biển tới hai quần đảo (như Điện 8 trước kia). Dưới Điện 8 biển còn **mây mù**: màn sương kem mờ dần từ mép bãi ra khơi thì đặc lại (thấy mặt biển mờ mờ bên dưới), dải mây dày dọc bờ, mây trùm kín hai quần đảo (tên quần đảo vẫn nổi trên mây); chưa có cá voi, cá heo. Lên Điện 8 (biển mở, dựng được bến thuyền khơi) thì mây bay lên, tan trong chừng ba giây. Chạm vào đảo khi còn mây vẫn mở bảng quần đảo, ghi "Mây mù còn phủ kín biển. Lên Điện cấp 8 thì mây tan…".
- Không nâng bản lưu.

### Bến thuyền khơi

Móng 3×3, phải sát bờ sông (bên này hay bên kia, sông Thao hay sông Đà; sông Thao đổ vào sông Đà nên bến nào cũng ra được biển), cần Điện 8. Cần ngư dân làm, dân rảnh tự vào làm như làng chài.

| Cấp | 1 | 2 | 3 |
|---|---|---|---|
| Cần | Điện 8 | Điện 9 | Điện 10 |
| Vỏ ốc mỗi phút | 120 | 170 | 230 |
| Cá biển mỗi phút (`CA_BIEN_PER_MIN`) | 50 | 70 | 90 |
| Chỗ làm | 3 | 4 | 5 |
| Giá dựng, giá nâng lên cấp ấy | 3000 gạo, 3000 gỗ, 400 sắt | 5000 gạo, 4500 gỗ, 700 sắt | 8000 gạo, 7000 gỗ, 1100 sắt |
| Máu | 420 | 480 | 540 |

- Số tối đa theo cấp Điện 1–10: 0 tới Điện 7, **1 ở Điện 8, 2 ở Điện 9, 10**. Bến đầu (theo thứ tự dựng) ra Hoàng Sa, bến thứ hai ra Trường Sa (`seaRoute`, `seaIndex`).
- Cá biển cộng vào cá cả kinh đô (`fishOf`, `fishPerMinute`), Đền Phù Đổng và phúc lành Đất cộng vào như mọi sản lượng; cá thừa bỏ phí. Vỏ ốc là sản lượng thường (`production`). Lũ không làm hư (nhà trên cọc). Không dỡ được.
- Giá tốn **gỗ** nhiều (đóng thuyền lớn): chỗ tiêu gỗ mới cuối game, khi xưởng mộc cấp 8–10 làm ra nhiều gỗ mà làng chài, cổng thành đã lên hết cấp.
- Lạc hầu gợi ý một lần khi lên Điện 8 (`NEW_HINTS`): sông Đà chảy ra biển Đông, ngoài khơi có Hoàng Sa, Trường Sa, xin dựng bến thuyền khơi.
- Bảng bến thuyền khơi: vỏ ốc, cá biển của bến và cấp sau, thuyền ra ngư trường quần đảo nào, nút **Ra xem đảo** (camera lướt ra quần đảo ấy), cá cả kinh đô, dân và lính ăn, gạo cá đỡ được; cá đã đủ ăn thì báo cá thừa bỏ phí nhưng vỏ ốc vẫn vào kho.
- **Bảng quần đảo**: chạm vào đảo (hay vũng nông quanh đảo) thì hiện tên, lời tả, cỡ đảo chính (20 × 20 ô), số đảo nhỏ, số thuyền khơi đánh cá ở đó và cá mỗi phút của chúng; từ Điện 10 có thêm phần đồn đảo (xem Kế hoạch: Điện 10 điều quân ra đóng đảo).
- Mẫu kinh đô: bến thuyền khơi đứng sau bến, làng chài, dọc sông.
- **Người chơi mô phỏng** dựng bến thuyền khơi như người chơi thật (thêm vào `ECONOMY`). Nhịp đo được: Điện 8 giữ 44,1 phút sau khi vào chương 4; **Điện 9: 37,8 → 44,2 phút** sau Hết truyện (dồn gỗ đóng thuyền, nâng xưởng mộc); **Điện 10: 64,0 → 58,3 phút** sau Điện 9 (vỏ ốc của hai thuyền). Cả hai vẫn trong đích của `balance.test.ts` (35–50 và 45–65 phút); tổng hai mốc gần như không đổi (101,8 → 102,5 phút).
- Không nâng bản lưu: bến thuyền khơi chỉ là một loại công trình mới, biển và đảo cố định.

### Hình ảnh

- **Bến thuyền khơi** (`src/render/congTrinh/benKhoi.ts`, bản vẽ ở `docs/bo-cuc-cong-trinh.md`; giản lược kiểu 2, mục Giản lược công trình): kho hải sản sàn cao, đụn vỏ ốc biển trong nong lớn, cầu tàu dọc mép sông và cầu ván chìa ra chỗ thuyền khơi neo; cấp 2 thêm thúng ốc, cấp 3 thêm đụn ốc thứ hai. Mái theo cấp Điện mở cấp ấy (8, 9, 10). Năm người làm: ngư dân ở sân, người gánh cá đi dọc cầu tàu, người giữ kho, ngư dân ở đầu cầu ván, người nhặt ốc.
- **Thuyền khơi** (`makeThuyenKhoi` ở `models.ts`): thân thuyền trống đồng phóng to (dài chừng 3,1 ô), **mắt thuyền** vẽ hai bên mũi, **buồm cánh dơi** nâu có nan tre xòe (hai cột buồm ở cấp 1, 2; ba cột, buồm viền son, trống đồng nhỏ ở mũi ở cấp 3), lưới vây chất ở đuôi, thúng cá, người lái chèo lái, hai ngư dân trên sàn.
- **Chuyến khơi** (chỉ để nhìn, World theo đồng hồ cảnh): neo trước bến 24 giây, ra giữa dòng, xuôi sông (sông Thao thì rẽ ở ngã ba), qua cửa biển, ra ngư trường, kéo lưới một vòng quanh quần đảo, rồi đi ngược đường cũ về bến. Ra biển thì chòng chành mạnh hơn. Bến hư thì thuyền nằm neo.
- **Biển** (`src/render/bien.ts`): mặt biển, bãi cát dựng theo dải dọc bờ chéo (`coastBand`, `bienDiem`): nước nông ngọc sát bãi sẫm dần ra khơi như bãi biển Mộ Dạ, bãi cát khô phủ mép nền đất rồi cát ướt thoải xuống nước, hai bên cửa sông bãi thoải xuống lòng sông thành doi cát, sông Đà dừng đúng mép biển; dải sóng trắng vỗ bờ trôi ra vào theo hướng vào bờ, vòng sóng quanh đảo. Vũng san hô màu ngọc quanh mỗi đảo (quanh đảo chính cũng vuông bo góc).
- **Đảo chính** vẽ theo ô như đất kinh đô: viền bãi cát sát nước, cát lẫn cỏ, đất cỏ bậc 1, gò bậc 2 và đỉnh đồi bậc 3 giữa đảo (cỏ thẫm dần, đá tảng lộ), dừa ven bờ ngả ra biển, cây phong ba và dừa trong đảo, bụi cỏ lau, đá rải bãi cát; vành sóng vuông bo góc quanh đảo. **Đảo nhỏ**: bãi cát tròn, đảo khá lớn có thảm cỏ, dừa, bụi cây, đá. **Tên quần đảo** trên nền kem viền đồng, giữ cỡ trên màn hình dù phóng to hay thu nhỏ.
- **Cá voi, cá heo** có khung xương (`makeWhale`, `makeDolphin`): lâu lâu (8–18 giây) một lần, gần chỗ camera nhìn ngoài biển (camera ở xa biển thì quanh một quần đảo). Cá voi xanh xám bụng trắng nổi lên, phun nước từ lỗ thở, bơi chậm, rồi chúi đầu, khúc đuôi cong vồng, vây đuôi dựng khỏi mặt nước, lặn mất, tóe nước. Đàn bốn cá heo nhảy vòng cung nối đuôi nhau, mỗi con ba lần, tóe nước khi lên khi xuống.
- **Camera**: từ Điện 1 kéo được ra biển đông nam tới hết đảo chính Trường Sa (dưới Điện 8 biển còn mây mù); ra khỏi vùng đất về phía biển thì chỉ đi trong dải chéo dọc hai quần đảo (x − z, thu dần trong chừng 10 ô, `CamBounds.sea` ở `camera.ts`), khỏi lạc vào đất trống ngoài lưới. Gần bãi cát không có cây.

### Sau này (chưa làm)

- **Điện 10 điều quân ra đóng giữ đảo** (chủ dự án đã nói sẽ có): mỗi quần đảo đã có đảo chính 20 × 20 ô đất theo ô (`daoChinh`), làm chỗ dựng đồn. Xem mục Kế hoạch: Điện 10 điều quân ra đóng đảo (chủ dự án đã duyệt).

## Kế hoạch: Điện 10 điều quân ra đóng đảo (chủ dự án đã duyệt)

Lúc làm biển Đông, chủ dự án đã dặn: "sau này sẽ có cơ chế điều quân ra đóng ở đảo ở Điện 10". Chủ dự án yêu cầu viết phương án, rồi **duyệt theo đề xuất**: cả năm điều chọn phương án khuyên dùng (A). Phần dưới năm điều tả trọn kế hoạch theo các phương án ấy. Mọi con số là đề xuất ban đầu. Duyệt xong thì như các kế hoạch trước, cho chỉnh ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

Như các kế hoạch trước, chỉ học cơ chế của game cùng thể loại; luật chơi, nội dung và hình ảnh là của riêng game này:
- **Age of Empires II**: lính muốn ra đảo phải đi thuyền chở quân, mỗi chuyến chở được một số người.
- **Rise of Kingdoms**: quân đồn trú giữ công trình xa kinh đô, bị đánh thì tự đánh, có báo cáo trận.
- **Clash of Clans**: trận phòng thủ đánh lúc người chơi không nhìn, xem lại được.

### Hiện trạng (khảo sát code)

- **Đảo**: mỗi quần đảo có một đảo chính 20 × 20 ô (chừng 365 ô đất, `daoChinh`): Hoàng Sa tâm ô (108, 82), Trường Sa tâm ô (102, 142). Cả hai nằm **ngoài lưới 76×76**. Công trình trong `state.buildings` gắn với lưới (chiếm ô, lũ, giặc, mẫu kinh đô), nên đồn trên đảo phải lưu riêng. Bảng quần đảo hiện ghi "Mai sau, Điện cấp 10 sẽ điều quân ra đóng giữ đảo."
- **Bến thuyền khơi**: 3 cấp, cấp 3 cần Điện 10; tối đa 2 bến; bến đầu đánh cá ở Hoàng Sa, bến thứ hai ở Trường Sa (`seaIndex`). Từ bến sát ngã ba, thuyền ra tới Hoàng Sa chừng 2 phút 46 giây; Trường Sa xa gấp rưỡi.
- **Quân**: doanh trại giữ tối đa 38 chỗ mỗi doanh × 5 doanh = 190 chỗ quân. Mỗi trận giữ kinh đô ra tối đa 68 lính (`GUARD_CAP` ở Điện 10), mỗi trận phó bản mang tối đa 38. Cuối game có hơn trăm chỗ quân dự trữ không dùng vào đâu. Đồn biên đã có lối chia lính đóng (`garrison`, `setGarrison`).
- **Kinh tế sau Điện 10** (sổ của người chơi mô phỏng, `node scripts/kinh-te.mjs --sau-dien10 120`): người chơi mô phỏng lên Điện 10 ở phút 587. Giờ đầu sau đó, phần làm ra mà tràn kho bỏ phí là 68% gạo, 47% vỏ ốc, 22% đất đá; giờ thứ hai là 81%, 65%, 64%. Sắt dồn kho từ 32 lên 61 nghìn, gỗ từ 41 lên 70 nghìn, vì không còn gì để tiêu. Sổ chưa tính quân, sửa chữa, đền, nên người chơi thật tràn kho ít hơn một chút, nhưng vẫn nhiều. Vậy **thưởng thêm của gần như vô nghĩa**; đảo nên là chỗ tiêu của (nhất là gỗ, sắt) và cho lợi ích không phải là của.
- **Giặc chương 5**: giặc đánh kinh đô xoay vòng quân Hán, lũ, rồi thủy quân Hán (thủy quân chỉ có từ khi Mã Viện sang, tức thắng màn 37, `maVienCame`). Cứ 15 phút có một đợt, nên chừng 45 phút có một đợt thủy quân. Lâu thuyền đậu giữa sông bắn lên bờ, chỉ quân bắn xa và công trình phòng thủ bắn tới.
- **Trận ngoài bãi**: đánh được không có tướng (thử thách Không tướng), có màn cầm cự (`waves`, `holdS`). Trận tất định: cùng hạt giống thì ra y hệt (Đấu thành đã đánh lại được bằng `simulatePvp`).
- **Lúc vắng** giặc không đánh kinh đô (`applyOffline` chỉ tính làm ra và xây).
- **Lê Chân** (⚓) theo về khi thắng màn 34 và lo lính nỏ. Theo truyền thuyết, bà lập trang An Biên ven biển (nay là Hải Phòng) và luyện quân ở đó.
- **Nhiệm vụ**: số 0–62; số 62 là Đền Rồng Tiên. Ngân hàng đố sử có 9 câu thời kỳ Biển đảo.
- Bản lưu đang ở phiên bản 26.

### Năm điều đã chốt (theo đề xuất)

1. **Đóng quân được gì.**
   - **(A, khuyên dùng) Giữ biển.** Đồn đảo còn nguyên và có quân đóng thì được ba thứ. Thứ nhất, thuyền khơi đánh cá quanh quần đảo ấy làm ra thêm. Thứ hai, đồn đốt lửa hiệu nên đợt thủy quân Hán đánh kinh đô được báo sớm. Thứ ba, quân đảo chặn đánh ngoài khơi nên lâu thuyền vào tới sông đã sứt máu. Lý do: sau Điện 10 của đã tràn kho, thêm của không còn nghĩa. Chặn thủy quân thì đảo có tác dụng ngay trong các trận giữ kinh đô chương 5, đúng chuyện Mã Viện đem thuyền theo đường biển sang.
   - (B) **Đặc sản biển.** Thêm một thứ của mới (ngọc trai) mà chỉ đảo có quân giữ mới mang về, tiêu vào đồ trang trí biển (tượng cá Ông, cây san hô, tù và). Cách này cho một vòng chơi riêng cuối game, nhưng thêm một thứ của vào giao diện. Có thể làm sau, chồng lên (A).
   - (C) **Chỉ để nhìn.** Có cờ, lính gác, thuyền qua lại và nhiệm vụ, nhưng không đổi luật. Ít việc nhất, nhưng người chơi không có lý do giữ đảo.
2. **Có giặc đánh đảo không.**
   - **(A, khuyên dùng) Có, thưa, và quân đảo tự đánh.** Từ khi Mã Viện sang, lâu lâu thủy quân Hán đánh một đảo. Trận cầm cự ngoài bãi chạy ngay trong máy với lính đóng đảo, không có tướng. Người chơi được báo kết quả và xem lại được trận. Cách này không cắt ngang việc ở kinh đô, và lính tử trận là chỗ tiêu quân, tiêu của luyện quân.
   - (B) **Có, và người chơi đánh tay.** Giặc tới thì trận hiện ra như phó bản, người chơi chọn một tướng ra đảo và bấm kỹ năng. Hấp dẫn hơn, nhưng chen vào nhịp giặc kinh đô 15 phút một đợt, và phải chở tướng ra đảo.
   - (C) **Không có giặc.** Đảo yên, chỉ đóng quân lấy lợi. Đỡ việc nhất, nhưng lính đóng không bao giờ mất.
3. **Quân ra đảo bằng thuyền nào.**
   - **(A, khuyên dùng) Thuyền chiến đóng ở bến thuyền khơi cấp 3.** Bến cấp 3 cần Điện 10, khớp mốc. Bến đánh cá ở quần đảo nào thì chở quân ra quần đảo ấy. Thuyền tốn nhiều gỗ, sắt, đúng hai thứ đang dồn kho. Cách này giống chuyện đội Hoàng Sa đời chúa Nguyễn lấy dân chài phường An Vĩnh (Quảng Ngãi, có đảo Lý Sơn), vừa ra đảo đánh bắt vừa giữ đảo. Không thêm công trình sát sông, vì bờ sông đã chật bến, làng chài, cổng.
   - (B) **Công trình mới: bến thuyền chiến** (4×4, sát sông, Điện 10), mỗi bến đóng hai thuyền. Thêm một loại công trình phải vẽ và xếp vào mẫu kinh đô.
   - (C) **Thuyền khơi chở quân.** Mỗi chuyến khơi chở 5 lính, không có thuyền mới. Ít việc nhất, nhưng thuyền đánh cá chở quân trông lạc.
4. **Trên đảo dựng gì.**
   - **(A, khuyên dùng) Một đồn đảo** đứng ở chỗ cố định giữa đảo chính, có ba cấp, dựng và nâng từ bảng quần đảo. Không cần lưới xây thứ hai, không đổi cách chạm hay đặt công trình.
   - (B) **Lưới xây trên đảo chính** (chừng 365 ô): người chơi tự đặt đồn, chòi canh, lũy, giếng như một kinh đô nhỏ; giặc đánh đảo là trận giữ kinh đô thu nhỏ. Đây là việc lớn nhất: lưới thứ hai, camera, chạm ô, bản lưu, trận.
   - (C) **Chỉ cắm cờ.** Không có công trình, lính đóng đứng trên bãi.
5. **Mốc mở.**
   - **(A, khuyên dùng) Hai quần đảo cùng một mốc**: Điện 10 và một bến thuyền khơi cấp 3 đánh cá ở quần đảo ấy. Người chơi có hai bến cấp 3 thì giữ được cả hai đảo.
   - (B) Trường Sa chỉ mở sau khi đồn Hoàng Sa lên cấp 3, đi dần từ gần ra xa.

### Đồn đảo

| Cấp | Cần | Giá dựng, giá nâng lên cấp ấy | Thời gian xây | Lính đóng tối đa | Máu | Lính đóng được thêm |
|---|---|---|---|---|---|---|
| 1 | Điện 10; bến thuyền khơi cấp 3 của quần đảo ấy đã có thuyền chiến | 12000 gạo, 10000 vỏ ốc, 10000 đất đá, 6000 gỗ, 2000 sắt | 30 phút | 12 | 1500 | – |
| 2 | đồn cấp 1 | 18000 gạo, 15000 vỏ ốc, 15000 đất đá, 9000 gỗ, 3000 sắt | 60 phút | 20 | 2100 | 10% máu và sức đánh |
| 3 | đồn cấp 2 | 26000 gạo, 22000 vỏ ốc, 22000 đất đá, 13000 gỗ, 4500 sắt | 90 phút | 30 | 2800 | 20% |

- Mỗi quần đảo một đồn. Tên gọi: **đồn Hoàng Sa**, **đồn Trường Sa**.
- **Chỗ đồn** (`donDaoGoc` ở `bien.ts`): khoảnh 8 × 8 ô nằm trọn trên đất đảo chính cách bờ từ hai ô trở vào, gần chỗ thuyền từ đất liền ra tới ngư trường nhất. Cổng ở giữa cạnh quay về phía ấy (`donDaoHuong`, `donDaoCong`; cả hai đồn quay cổng về phía bắc). **Bến ván** (`daoBen`) thẳng trước cổng, cách bờ chừng một ô; cầu ván chạy thẳng từ cổng ra bến. Hình đảo để trống cây đá và san bằng khoảnh ấy (gò giữa đảo lấn vào thì hạ xuống), cả khi chưa dựng đồn; ô dưới cầu ván cũng không có cây đá (`inDaoLoi`).
- Dựng và nâng đồn là một việc xây như mọi việc, giao cho tốp thợ rảnh (`xay.ts`). Hủy thì hoàn của phần chưa xong. Đố sử bớt thời gian như mọi việc.
- Hai đảo lên cấp 3 thì tốn tổng cộng 112 nghìn gạo, 94 nghìn vỏ ốc, 94 nghìn đất đá, 56 nghìn gỗ, 19 nghìn sắt, bằng chừng một tới hai tiếng phần tràn kho sau Điện 10. Gỗ chặn nhất: ngoài gỗ dồn kho còn cần chừng một tiếng rưỡi gỗ làm ra (kể cả hai thuyền chiến).

### Thuyền chiến

- Mỗi bến thuyền khơi cấp 3 đóng được một **thuyền chiến**: 4000 gạo, 6000 gỗ, 1500 sắt, xây 20 phút. Bến đầu chở quân ra Hoàng Sa, bến thứ hai ra Trường Sa, đúng ngư trường của bến.
- Mỗi chuyến chở tối đa **10 chỗ quân** (voi chiến 3 chỗ, lính nỏ 2), đi theo đường thuyền khơi (`warRoute`: đường `seaRoute` tới ngư trường, rẽ ra khơi trước bến ván, `daoVao`, chọn chỗ cho đường không đi qua đảo nhỏ nào, rồi vào bến ván đồn, `daoBen`), cập bến ván, đổ quân rồi về. Thuyền đi 2,2 ô mỗi giây như thuyền khơi trên cảnh: một lượt ra Hoàng Sa chừng 35–45 giây, ra Trường Sa chừng một phút (tùy chỗ bến).
- Chuyến tính bằng thời gian còn lại (`DonDao.chuyen.con`), nên vẫn chạy khi có giặc, khi có lũ, và lúc vắng thuyền chạy tiếp đủ chuyến (`advanceDao` trong `tick` và `applyOffline`). Đang có trận (giữ kinh đô, phó bản, Đấu thành) thì thuyền neo ở bến không rời đi, cho lính đang đánh khỏi rời kinh đô giữa trận; chuyến đang đi vẫn chạy.
- Thuyền chiến không đánh nhau trên biển (không có trận thủy chiến) và không có máu. Bến hư thì thuyền nằm neo, lính trên đảo ở lại đảo.

### Lính đóng đảo

- Lính đóng lấy từ quân trong doanh trại, không quá chỗ quân tối đa của đồn. Người chơi chỉnh số muốn đóng từng binh chủng ở bảng quần đảo (`muon`, `setDaoLinh`), như ở đồn biên. Đổi số thì thuyền chiến tự chạy đủ chuyến để chở ra hay chở về.
- Lính ra đảo rời khỏi quân ở kinh đô (`state.troops`), về tới bến thì vào lại. Nên lính đang ở đảo hay trên thuyền không giữ kinh đô, không ra phó bản, không đi đánh đồn, mà bố trí giữ kinh đô, phó bản, Đấu thành không phải đổi gì. Lính ở đảo không chiếm chỗ doanh trại: doanh trại luyện thêm được.
- Lính đóng và lính trên thuyền vẫn ăn gạo như mọi lính (`daoArmy` cộng vào `foodPerMinute`).
- **Lê Chân đốc thủy quân** (đã làm ở PR 3, cùng trận giữ đảo; `FieldSetup.nuMoi` đánh dấu mọi lính ta như được nữ tướng cộng): đã theo về (thắng màn 34) thì lính đóng đảo mọi binh chủng được cộng `NU_TUONG_BONUS` (12%) máu và sức đánh khi giữ đảo. Lính nỏ đã có phần cộng của bà thì không cộng hai lần. Bà vẫn ở doanh trại kinh đô, như các nữ tướng ở kinh đô vẫn cộng cho lính giữ kinh đô.

### Đảo giữ biển

Đồn còn nguyên và có từ 6 chỗ quân đóng trở lên (`giuBien`) thì có ba lợi ích:
- **Ngư trường yên**: thuyền khơi đánh cá quanh quần đảo ấy làm ra thêm 10%, 20%, 30% vỏ ốc và cá, theo cấp đồn (`nguTruongBonus`, cộng trong `outputIn` và `fishIn`, trước khi nhân hệ số gánh về kho).
- **Lửa hiệu**: trinh sát báo đợt thủy quân Hán đánh kinh đô trước 2 phút thay vì 1 phút (`luaHieu`). Có một đồn đủ quân là được; hai đồn không cộng dồn.
- **Chặn đánh ngoài khơi**: mỗi lâu thuyền vào tới sông đã mất 10%, 15%, 20% máu theo cấp từng đồn (`chanThuyen`, trận nhận qua `BattleOpts.chan`; thanh máu vẫn tính máu đầy nên thấy sứt). Hai đồn cộng lại, tối đa 40%. Lúc báo giặc, dòng tin ghi "🔥 Đồn Hoàng Sa đốt lửa hiệu báo sớm; quân đảo chặn đánh, lâu thuyền giặc đã mất 10% máu." Như huân công và phúc lành, chuẩn độ khó giữ kinh đô vẫn tính khi không có đảo.

### Giặc đánh đảo

- **Khi nào**: từ khi Mã Viện sang (thắng màn 37); trước đó đảo yên. Mỗi đồn có quân đóng gặp đợt đầu 10 phút chơi sau khi có quân (hay sau khi Mã Viện sang), rồi cứ **40 phút chơi** một đợt. Hai đảo so le nhau ít nhất 15 phút.
- **Đồng hồ giặc đảo đứng** khi đang đánh phó bản, đang Đấu thành hay đang giữ kinh đô: đợt đảo chờ trận ấy xong. Lúc vắng không có giặc đánh đảo.
- **Báo trước 3 phút**: dòng tin "Thuyền giặc Hán áp sát đảo Hoàng Sa", bảng quần đảo đếm ngược. Người chơi còn kịp chở thêm một chuyến lính ra.
- **Trận** là trận ngoài bãi trên nền mới `dao`, dạng cầm cự **60 giây** như màn 32, 40 (`waves`, `holdS`). Giặc Hán đổ bộ từ phía biển thành hai, ba lớp: lính kích, giáp sĩ, từ đợt sau có nỏ thủ. Quân ta là lính đóng đảo, xếp hàng như phó bản theo binh chủng, không có tướng. Lính được cộng theo cấp đồn và Lê Chân, không được cộng huân công.
- **Tự đánh**: trận chạy trọn ngay khi giặc tới (tất định). Người chơi không phải bấm gì, vì trận không có tướng nên không có kỹ năng. Kết quả hiện ở dòng tin. Bảng quần đảo có nút **Xem lại trận**: trận dựng lại từ hạt giống trên bãi chiến, xem như trận phó bản.
- **Thắng**: lính còn sống ở lại đảo, lính tử trận mất hẳn. Được chiến lợi phẩm trên thuyền giặc (gỗ, sắt, tăng theo đợt).
- **Ghi rõ ở bảng quần đảo** (bản rà soát C3 🟢 10, đợt 10: chủ dự án chọn giữ luật, ghi rõ): phần Giặc đánh đảo có câu `vi.bien.giacLuat`: trận đảo không tướng, không tính Đền, huân công, liên kết; Lê Chân (nếu đã về) cộng sức lính nỏ; lính mạnh thêm theo cấp đồn và binh khí; ngoài đảo không có nhà thuốc nên lính ngã là mất hẳn, thua thì lính đóng đảo ngã hết, đồn hư.
- **Thua** (lính đóng chết hết trước khi hết giờ): đồn hư, sửa tốn 30% giá như mọi công trình. Đồn hư thì đảo không có lợi ích, và không có đợt giặc nào tới đảo ấy cho tới khi đồn được sửa và có quân đóng lại. Không mất đảo.
- **Quân giặc** tính theo số đợt đã tới đảo ấy (`daoForces(n)`, máu `daoHpScale(n)`), có trần như mọi đợt giặc. Chuẩn đo bằng test (hạt giống 1, 2, 3):
  - đồn cấp 1 đủ 12 lính quân mẫu chương 5 thì thắng đợt 1–3, có 6 lính thì thua đợt 3;
  - đồn cấp 3 đủ 30 lính thì thắng đợt trần, có 15 lính thì thua.
- **Đã làm** (PR 3, bản lưu 29; `advanceGiacDao`, `danhDao`, `setupDao`, `suaDon` ở `dao.ts`, số ở `DAO_GIAC`, `daoForces`, `daoHpScale`, `daoCua` ở `defs.ts`). Số cuối cùng, đạt cả bốn chuẩn trên:
  - Lịch: đợt đầu 10 phút, rồi 40 phút một đợt, hai đảo so le ít nhất 15 phút, báo trước 3 phút. Thua thì đồn hư, sửa bằng 30% giá dựng cấp hiện tại (`suaDonCost`); sửa xong thì thuyền chở lính ra lại, lính tới đảo thì đếm 10 phút tới đợt sau.
  - Quân giặc đợt n (k = n, trần 6; h = nửa k làm tròn xuống): mở trận 3 + h lính kích, 1 giáp sĩ; giây 20 thêm 2 + h lính kích, h nỏ thủ; giây 40 thêm 1 + h lính kích, (k − 1)/3 giáp sĩ làm tròn xuống. Máu giặc 55% ở đợt 1, thêm 5% mỗi đợt, trần 80% ở đợt 6. Đợt đầu chỉ một lớp giáp sĩ đầu trận nên 6 lính vẫn thắng, tới đợt 3 thì thua.
  - Quân ta được cộng máu và sức đánh 0%, 10%, 20% theo cấp đồn (`DON_DAO.them`), Lê Chân 12%, binh khí đã rèn; không huân công, đền, phúc lành.
- **Ba điều tài liệu bỏ ngỏ, chọn theo lệ cũ**:
  - Của trên thuyền giặc khi thắng: 1500 + 500k gỗ, 500 + 150k sắt (đợt 1: 2000 gỗ, 650 sắt; trần 4500 gỗ, 1400 sắt), vào kho có trần như mọi của.
  - Binh khí đã rèn: lính đảo có tính, vì vẫn là lính ấy.
  - Trang bị: trận đảo không rơi đồ, vì không có tướng.

### Giao diện

- **Bảng quần đảo** (chạm vào đảo, `ui/bien.ts`) có thêm phần đồn (đã làm ở PR 1):
  - Chưa mở: cần Điện 10, cần bến thuyền khơi cấp 3 của quần đảo, cần thuyền chiến.
  - Đồn: cấp, chỗ quân đóng tối đa, nút Dựng hay Nâng cấp (giá, thời gian xây), hay khối việc đang xây.
  - Thuyền chiến: neo ở bến, đang chở bao nhiêu lính ra đảo hay về bến (số giây chỉ ở dòng tin, bảng khỏi dựng lại mỗi giây).
  - Lính đóng: mỗi binh chủng một hàng −/+ như đồn biên, số ở đảo và trên thuyền; dòng chỗ quân đã đặt trên tối đa.
  - Giữ biển: ba lợi ích đang có, hay cần đóng thêm bao nhiêu chỗ quân.
  - PR 3 thêm (đã làm): phần Giặc đánh đảo: Mã Viện chưa sang thì "đảo yên"; đồn hư thì báo và nút Sửa đồn (giá); không lính thì nhắc; còn lại đếm ngược tới đợt giặc kế (thay tại chỗ, `fillDao`), số đợt đã gặp và số đợt giữ được, trận gần nhất (thắng hay thua, lính mất, của được, nút Xem lại trận).

  Bỏ dòng "Mai sau, Điện cấp 10 sẽ điều quân ra đóng giữ đảo."
- **Bảng bến thuyền khơi** (từ Điện 10): mục Thuyền chiến: bến chưa cấp 3 thì nhắc; đủ cấp thì nút Đóng thuyền chiến (giá, thời gian); đã có thì ghi chở quân ra quần đảo nào, nút mở bảng đồn.
- **Bảng Thợ hồ**: việc đồn đảo bấm Xem thì mở bảng quần đảo. Nhãn ⏳ đếm giờ nổi trên giữa đảo chính.
- **Dòng tin**: thuyền chiến chở bao nhiêu lính ra đảo hay về, đếm ngược; lửa hiệu lúc báo thủy quân Hán. PR 3 thêm (đã làm) giặc áp sát đảo (đếm ngược, nút mở bảng quần đảo) và kết quả trận đảo trong 90 giây sau trận (nút Xem lại).
- **Xem lại trận** (PR 3, đã làm): trận dựng lại từ `TranDao` trên bãi chiến nền `dao`, thanh trên ghi "Giữ đồn thêm … giây", không nút kỹ năng, nút tốc độ ×1, ×2, ×4 và ✕ thoát như xem lại Đấu thành. Lúc xem, luật chơi đứng như lúc Đấu thành; đang có trận khác thì không mở được.

### Hình

- **Đồn đảo** vẽ trên đảo chính (`congTrinh/donDao.ts`, bản vẽ ô con ở `docs/bo-cuc-cong-trinh.md`; đã vẽ ở PR 2). Móng 8×8 trên khoảnh đồn, cổng quay về phía thuyền từ đất liền tới (cả hai đồn quay về phía bắc), cầu ván chạy thẳng từ cổng ra bến ván.
  - Cấp 1: rào cọc, cổng tre, nhà sàn lính, cột cờ, góc kho (chum nước mưa, củi, dừa), bếp đá lửa hiệu, cầu ván ra chỗ thuyền chiến cập.
  - Cấp 2 thêm chòi lửa hiệu, giếng nước, kè đá san hô quanh rào.
  - Cấp 3 thay rào bằng tường đá san hô, cổng thành lầu cổng, thêm lầu canh, bia đá trên lưng rùa, miếu thờ cá Ông.
  - Mái cấp 1 tranh, cấp 2 tranh viền đỏ, cấp 3 ngói viền đồng vàng.

  Lính gác là bản tĩnh (`bakeSoldier`, gộp một lưới), cầm binh khí đúng bậc đã rèn, cứ năm chỗ quân đang đóng một người, tối đa sáu (`donGac`). Đồn giữ biển lúc thủy quân Hán sắp tới hay đang đánh kinh đô (lửa hiệu báo sớm) thì lửa hiệu bùng, khói đen bốc cao; PR 3 thêm lửa hiệu cháy khi giặc áp sát đảo. Ban đêm đuốc cổng, đuốc đầu cầu và lửa hiệu có quầng sáng (`duoc.ts`, World `syncDuoc`). Đồn hư thì không đốt lửa hiệu, bốc ba cột khói sẫm (màu `C.smokeDao`, sẫm hơn khói công trình hư cho nổi trên nền cát) (PR 3, đã làm).
- **Thuyền chiến trống đồng** (`makeThuyenChien` ở `thuyenChien.ts`; đã vẽ ở PR 2), theo hình thuyền trên trống đồng Ngọc Lũ: thân dài cong hình lưỡi liềm, mũi và đuôi vút cao, mũi là đầu chim Lạc, đuôi là chùm lông đuôi chim, dải hoa văn đồng dọc mạn, mắt thuyền, chèo lái lớn, hàng mái chèo hai bên (bốn thế chèo đổi theo nhịp khi chạy), cờ đuôi nheo mũi và cờ lớn đuôi. Trên sạp có chiến binh đội mũ lông chim cầm giáo đứng mũi, một người đánh trống đồng (nện dùi khi thuyền chạy), người lái ở đuôi. Lúc chở quân, lính đứng trên sạp theo số đang chở (tối đa sáu người; voi chiến không lên sạp, giáo binh đứng thay). Rảnh thì neo cạnh bến thuyền khơi, xa bờ hơn thuyền khơi một quãng, mũi xuôi dòng; tới đảo thì mũi vừa chạm đầu cầu ván.
- **Bãi chiến nền `dao`** (PR 3, đã làm): bãi cát trắng, dừa ngả ra biển gần bờ, phong ba trong đảo, đá ven bờ. Sau lưng giặc là sóng vỗ, bốn thuyền Hán và một lâu thuyền đậu ngoài; sau lưng quân ta là đồn đảo đúng cấp đồn (không lính gác, vì lính đóng đã ra cả bãi). Bố cục vật cản `dao` (khóm phong ba, hai tảng đá san hô, xác thuyền, một vũng nước nông) theo luật bãi chiến (`kiemBai`; `BAI_THEO.dao` chương 5).

### Lạc hầu, nhiệm vụ, đố sử

- **Lạc hầu gợi ý** (`nextDaoHint`, khóa `dao:mo`, `dao:maVien` trong `hinted`): một lần khi có bến thuyền khơi cấp 3 ở Điện 10 (thuyền khơi đã ra tới Hoàng Sa, Trường Sa, xin đóng thuyền chiến đưa thợ, đưa quân ra đảo); một lần khi Mã Viện sang mà đã có đồn đảo (lâu thuyền Hán theo đường biển xuống, quân đảo đốt lửa hiệu, chặn đánh ngoài khơi).
- **Nhiệm vụ** nối sau số 62, không dời số nhiệm vụ cũ: 63 đóng thuyền chiến (4000 gạo, 3000 gỗ); 64 dựng đồn Hoàng Sa (5000 vỏ ốc, 1500 sắt); 65 dựng đồn Trường Sa (5000 đất đá, 3000 gỗ); 66 có một đồn đảo cấp 3 (8000 gạo, 2500 sắt); 67 giữ đảo qua một đợt giặc (PR 3).
- **Đố sử**: khi xây đồn đảo hay đóng thuyền chiến, câu đố bốc thời kỳ Biển đảo trước (chưa hỏi gần đây); hết câu thì bốc thời kỳ khác như cũ. Nên thêm câu Biển đảo vào ngân hàng (dùng mã mới).

### Bản lưu, code

- **Bản lưu 28** (PR 1; bản lưu 27 là trang bị tướng, gộp trước): thêm `state.dao`, mỗi quần đảo một mục `DonDao`: cấp đồn (0 là chưa dựng), đã có thuyền chiến chưa, lính ở đảo (`linh`), lính muốn đóng (`muon`), chuyến thuyền đang đi (`chuyen`: chở bao nhiêu, đi hay về, còn bao lâu). Bản lưu 27 lên 28 chưa có gì ngoài đảo. **Bản lưu 29** (PR 3) thêm đồn hư (`hu`), số đợt giặc đã tới (`dot`), số đợt giữ được (`thang`), giờ đợt sau (`sau`, `null` là chưa có lịch), trận gần nhất (`tran`: đợt, cấp đồn, lính lúc vào trận, bậc binh khí, Lê Chân, kết quả, lính mất, của được, giờ đánh; hạt giống suy từ đợt và quần đảo, đủ để xem lại).
- Đồn đảo, thuyền chiến không vào `state.buildings`: đảo ở ngoài lưới, nên lưới chiếm ô, lũ, giặc kinh đô, mẫu kinh đô đều không đụng tới. Việc xây đồn, đóng thuyền là phần việc mới của `xay.ts` (`PhanViec.dao`, mã việc âm `daoJobId`; `PhanViec.thuyen` gắn vào bến thuyền khơi), `startDon`, `startThuyen`; hủy hoàn của như mọi việc.
- **Luật** ở tệp mới `src/game/dao.ts`. `dao.test.ts` canh đường thuyền, đóng thuyền, dựng nâng đồn, chở quân theo chuyến (cả lúc vắng, không rời bến giữa trận), lính đóng vẫn ăn, ba lợi ích giữ biển, nhiệm vụ, Lạc hầu, bản lưu 27 lên 28; PR 3 thêm lịch giặc (đứng khi có trận, lúc vắng không có, so le hai đảo), thắng thua, sửa đồn, xem lại ra y hệt, Lê Chân, nhiệm vụ 67, bản lưu 28 lên 29 và độ khó các đợt theo chuẩn.
- **Người chơi mô phỏng** từ Điện 10 nâng bến thuyền khơi của từng quần đảo lên cấp 3, đóng thuyền chiến, dựng và nâng đồn đảo (không luyện quân nên không đóng lính), để sổ kinh tế đo được chỗ tiêu mới (khoản "Đóng đảo"). Nhịp lên Điện ở `balance.test.ts` không đổi, vì đảo tới sau Điện 10.
- **Sổ kinh tế đo được** (`node scripts/kinh-te.mjs --sau-dien10 240`): giờ đầu sau Điện 10 nâng hai bến lên cấp 3 và đóng thuyền chiến thứ nhất; hết giờ thứ hai hai đồn lên cấp 2; giờ thứ ba, thứ tư mỗi giờ một đồn lên cấp 3. Gỗ là thứ chặn (kho gỗ còn 5–8 nghìn). Phần tràn kho giờ thứ hai giảm còn 39% gạo, 37% vỏ ốc, 17% đất đá (trước khi có đảo: 81%, 65%, 64%); đảo xong thì tràn kho lại như trước.

### Không làm

- Không xây tự do trên đảo, không đánh nhau trên biển, không có giặc đánh đảo lúc vắng, không mất đảo hẳn. Đảo không vào Đấu thành. Không thêm binh chủng thủy.
- Các đảo nhỏ quanh đảo chính chỉ để nhìn.

### Thứ tự làm

1. **PR 1 luật** (đã làm): `dao.ts`, bản lưu 28, thuyền chiến, đồn đảo ba cấp, chở quân, lính đóng, ba lợi ích giữ biển; bảng quần đảo, bảng bến, dòng tin; Lạc hầu gợi ý (cả lúc Mã Viện sang); đố sử Biển đảo; nhiệm vụ 63–66; người chơi mô phỏng, sổ kinh tế. Đồn và thuyền vẽ tạm (đồn biên phóng to, thuyền khơi ba buồm), PR 2 thay bằng hình thật.
2. **PR 2 hình** (đã làm): đồn đảo ba cấp, cầu ván, thuyền chiến trống đồng, chuyến chở quân, lính gác, lửa hiệu, đèn ban đêm; cổng đồn và bến ván thẳng hàng, thuyền rẽ vào bến không qua đảo nhỏ (`daoVao`).
3. **PR 3 giặc đánh đảo** (đã làm): lịch các đợt, trận cầm cự tự đánh, nền và bố cục `dao`, xem lại trận, độ khó theo chuẩn, Lê Chân đốc thủy quân, nhiệm vụ 67.

## Kế hoạch chương 5: Hai Bà Trưng (chủ dự án đã duyệt)

Chủ dự án yêu cầu bắt đầu chương 5. Câu cuối màn hình Hết truyện đã dẫn sang: "Hơn hai trăm năm sau, ở đất Mê Linh có hai chị em họ Trưng…". Kế hoạch theo khung của chương 4: một truyện, một tướng mới, một thứ giặc mới, tám màn phó bản, một đền, nhiệm vụ Lạc hầu, chia 4 PR. Mọi con số dưới đây là đề xuất ban đầu. Sau khi duyệt, như các lần trước, cho chỉnh ±20% để khớp nhịp và độ khó đo bằng test; làm xong phần nào thì ghi số cuối cùng của phần ấy. **Chủ dự án duyệt theo đề xuất, trừ điều 3: mỗi bà cưỡi một voi** (phương án B, hai tướng cùng ra một trận).

Như chương 4, chỉ học cơ chế của các game cùng thể loại, còn luật chơi, nội dung và hình ảnh là của riêng game này:
- **Rise of Kingdoms**: tướng chính đi kèm một phó tướng, phó tướng cộng sức cho một loại quân. Từ đây có **nữ tướng** (PR 4).
- **Kingdom Rush**: có phép gọi quân tiếp viện ra giữa bãi. Từ đây có kỹ năng **Hiệu triệu** gọi nghĩa binh.
- **Age of Empires II**: thuyền chiến đứng dưới nước bắn lên bờ, chỉ quân bắn xa và công trình phòng thủ chống được. Từ đây có **lâu thuyền** đánh kinh đô.

### Hiện trạng (khảo sát code)

- Có 54 nhiệm vụ (số 0–53): 50 nhiệm vụ của bốn chương, rồi 4 nhiệm vụ sau truyện (lên Điện 9, một công trình cấp 9, lên Điện 10, một công trình cấp 10).
- Điện 9 mở khi xem Hết truyện. Điện 10 cần thêm 16 thử thách (`DIEN10_CHALLENGES`). Điện cao nhất là cấp 10. (Trước PR 1; PR 1 đã bỏ mốc thử thách.)
- `Chapter` là 1–4. `chapterOf` tính chương theo số nhiệm vụ đã nhận thưởng (`CH2_QUEST_START` … `CH4_QUEST_START`).
- Mỗi trận chỉ có một tướng (`Battle.hero`). Quân ta chưa có cách gọi thêm người giữa trận; giặc thì có (Thủy Tinh gọi thủy quái, `TT_SUMMON`).
- Kinh đô chương 4: thủy binh Triệu, quân Triệu trên bộ và lũ thay phiên nhau (`nextFoe`). Thuyền giặc chỉ chở lính cập bờ, không tự đánh.
- Bản lưu đang ở phiên bản 19.

### Tám điều đã chốt (theo đề xuất, trừ điều 3)

1. **Mốc vào chương 5 và Điện 10**. Đề xuất (A): vào chương 5 khi nhận thưởng nhiệm vụ "một công trình cấp 9" (số 51), tức đã có Điện 9. **Điện 10 mở khi vào chương 5**, bỏ mốc 16 thử thách. Hai nhiệm vụ sẵn có (lên Điện 10, một công trình cấp 10) thành hai nhiệm vụ đầu chương 5, như "Lên Điện cấp 8" mở đầu chương 4. Cách này không dời số thứ tự nhiệm vụ của ai. Phương án khác:
   - (B) giữ mốc 16 thử thách cho Điện 10, vào chương 5 khi đã lên Điện 10. Chương 5 tới muộn, người chơi phải đánh xong 16 thử thách trước;
   - (C) vào chương 5 ngay khi Hết truyện. Phải chèn nhiệm vụ chương 5 lên trước nhiệm vụ Điện 9, dời số nhiệm vụ của người đang chơi (nâng bản lưu như lần chèn nhiệm vụ ở bản lưu 4).
2. **Người chơi là ai**. Đề xuất: kinh đô gọi là **Mê Linh**. Trước khi đuổi được Tô Định, đây là đất của Lạc tướng Mê Linh; thắng màn 36 thì Trưng Trắc lên ngôi, người chơi trị vì tiếp trên cùng kinh đô với tư cách **Trưng Vương**. Lạc hầu vẫn hướng dẫn (Lạc hầu là chức, không phải một người).
3. **Hai Bà ra trận thế nào**. Đề xuất (A): hai bà cùng cưỡi một voi chiến, tính là một tướng có hai kỹ năng. **Chủ dự án chọn (B): mỗi bà một voi, hai tướng cùng ra một trận.** Đây là lần đầu một trận có hai tướng, phải sửa mọi chỗ đang chỉ biết một tướng: thanh máu tướng, kiệt sức, nút kỹ năng, tướng chỉ huy doanh trại, chỗ đứng trước Điện (xem mục Hai Bà Trưng).
4. **Kết**. Đề xuất: kể trọn như chương 4. Mã Viện sang, Hai Bà lui về Cấm Khê, rồi gieo mình xuống sông Hát; chỉ kể nhẹ một câu, không vẽ. Màn 40 là màn cầm cự. Phương án khác: chương 5 dừng ở lúc Trưng Trắc lên ngôi (màn 36), phần Mã Viện để sau.
5. **Lâu thuyền** đánh kinh đô từ khi Mã Viện sang: thuyền lớn đậu dưới sông bắn lên bờ, giáo binh và voi không đánh tới, phải có quân bắn xa và công trình phòng thủ. Có làm không?
6. **Nữ tướng** (PR 4): bốn nữ tướng theo về theo mốc màn, đi theo làm phó tướng. Có làm không, hay để sau?
7. **Thử thách màn 33–40** và nhánh huân công thêm bậc 4 (PR 4). Có làm không?
8. **Câu cuối màn hình Hết truyện chương 5**. Đề xuất: nhắc trước Bà Triệu, để ngỏ chương 6: "Hơn hai trăm năm sau, ở núi Nưa đất Cửu Chân, có một người con gái cưỡi voi trắng một ngà…". Phương án khác: một câu khép lại, không nhắc chương sau.

### Truyện chương 5

Sáu đoạn, mỗi đoạn kể đúng một lần, theo thứ tự, sau các đoạn của chương 4. Người nói mới: Trưng Trắc, Trưng Nhị.

1. **Đất Mê Linh** (vào chương 5): Hơn hai trăm năm sau, nước ta bị nhà Hán đô hộ. Thái thú Tô Định tham lam, tàn bạo, bắt dân lên rừng săn voi lấy ngà, xuống biển mò ngọc trai. Lạc tướng Mê Linh có hai con gái là Trưng Trắc, Trưng Nhị, được mẹ là bà Man Thiện dạy võ nghệ, giỏi cưỡi voi. Trưng Trắc lấy Thi Sách, con Lạc tướng Chu Diên; hai nhà ngầm lo việc lớn. Hai Bà ra trận từ đoạn này. Lạc hầu nhắc Điện lên được cấp 10.
2. **Lời thề Hát Môn** (thắng màn 33 lần đầu): Tô Định giết Thi Sách. Trưng Trắc gác tang, mặc giáp, cùng em tế cờ ở cửa sông Hát, đọc lời thề:
   > Một xin rửa sạch nước thù,
   > Hai xin đem lại nghiệp xưa họ Hùng,
   > Ba kẻo oan ức lòng chồng,
   > Bốn xin vẻn vẹn sở công lênh này.

   Dân các nơi nổi dậy theo Hai Bà. Mở kỹ năng **Hiệu triệu**.
3. **Trưng Vương** (thắng màn 36 lần đầu): nghĩa quân hạ Mê Linh, Cổ Loa, rồi Luy Lâu. Tô Định cắt tóc, cạo râu, bỏ trốn về Nam Hải. Sáu mươi lăm thành ở Lĩnh Nam theo về. Trưng Trắc lên ngôi vua, đóng đô ở Mê Linh, tha thuế hai năm cho dân.
4. **Phục Ba tướng quân** (thắng màn 37 lần đầu): bắt được lính Hán, mới biết vua Hán sai lão tướng Mã Viện, hiệu Phục Ba tướng quân, đem hai vạn quân, hai nghìn xe thuyền men theo biển sang. Từ đây lâu thuyền Hán tới đánh kinh đô.
5. **Lãng Bạc** (thắng màn 39 lần đầu): Hai Bà đánh lớn với Mã Viện ở Lãng Bạc. Nữ tướng Phùng Thị Chính sinh con ngay giữa trận, địu con sau lưng vẫn cầm gươm đánh giặc. Quân Hán quá đông, Hai Bà lui về giữ Cấm Khê.
6. **Sông Hát** (thắng màn 40 lần đầu): nghĩa quân giữ cửa rừng Cấm Khê cho dân rút về núi. Hai Bà chống giữ tới cùng, rồi gieo mình xuống dòng sông Hát. Dân lập đền thờ Hai Bà ở Hát Môn và nhiều nơi khác. Lạc hầu kết: kinh đô vẫn còn, Hai Bà hiển linh giữ đất. Sau đoạn này hiện màn hình **Hết truyện** mới.

- Màn hình Hết truyện cũ (sau chương 4) giữ nguyên, nay thành đoạn chuyển sang chương 5, vì câu cuối đã dẫn sang Mê Linh. Điện 9 vẫn mở khi xem màn hình ấy. (Đợt 3 của bản rà soát đổi tên màn hình ấy thành "Hết thời Văn Lang, Âu Lạc".)
- Màn hình Hết truyện mới: năm dòng tóm tắt năm chương (thêm một dòng: "Hai Bà Trưng thề ở Hát Môn, đuổi Tô Định, giữ nước tới hơi thở cuối cùng"), rồi câu cuối (điều 8). Nút Chơi tiếp. Mở lại được từ bảng Lạc hầu. Màn hình vào game ghi "Chương 5" và "đã hết truyện" theo màn hình mới.
- **Anh linh các đời** (đợt 3 của bản rà soát, `anhLinh`): ngay sau màn hình Hết truyện mới, một đoạn ba thẻ nói rõ phần chơi sau truyện: kinh đô thành đất thiêng, anh linh các đời quy về; kể tên năm người anh hùng của dã ngoại map 6–10; Lạc hầu gọi người chơi là "người giữ đất tổ đời nay" và chỉ lối qua cổng cuối Rừng Mê Linh. Bản lưu cũ đã đón tướng dã ngoại nào rồi thì không kể đoạn này.

### Hai Bà Trưng (hai tướng, mỗi bà một voi)

Chủ dự án chọn mỗi bà cưỡi một voi: Trưng Trắc và Trưng Nhị là hai tướng, cùng ra một trận. Hai bà khác vai để hai voi không đánh giống nhau.

| Tướng | Vai | Máu | Sát thương | Tầm (ô) | Đi (ô/giây) | Nghỉ (giây) | Kỹ năng |
|---|---|---|---|---|---|---|---|
| Trưng Trắc `trungTrac` | đánh gần, voi đứng hàng đầu | 650 | 20 | 1,2 | 1,6 | 1,1 | Voi xung trận |
| Trưng Nhị `trungNhi` | bắn cung trên lưng voi, lùi sau hàng đầu 1,8 ô như An Dương Vương | 520 | 17 | 4,0 | 1,6 | 1,1 | Hiệu triệu |

- Ngoài bãi bền gấp 1,6. Đòn đánh găm thêm nửa sát thương lên giặc quanh mục tiêu trong 1,3 ô như các tướng khác. Hai bà cộng lại mạnh hơn một tướng chương 4, vì giặc chương 5 đông và khỏe hơn; máu giặc các màn đo với cả hai bà.
- Mỗi bà một thanh máu và một nút kỹ năng trên bãi chiến. Bà nào hết máu thì ngã, kiệt sức nghỉ 2 phút chơi; bà kia vẫn đánh tiếp.
- Màn 33–40 cần ít nhất một bà khỏe. Một bà đang kiệt sức thì bà kia ra trận một mình, bảng xếp quân báo; cả hai kiệt sức thì màn khóa, có dòng báo như với các tướng khác. Chuẩn cân bằng tính cả hai bà.
- **Kỹ năng**:
  - **Voi xung trận** 🐘 (Trưng Trắc, có từ đầu): voi lao thẳng 5 ô về phía giặc đứng đông nhất. Giặc trên đường đi (rộng 1,6 ô) mất 90 máu, bị hất sang hai bên 1 ô và choáng 1,5 giây. Hồi 12 giây. Khác Phun lửa của Gióng ở chỗ đường ngắn hơn nhưng có hất và choáng;
  - **Hiệu triệu** 📣 (Trưng Nhị, có từ khi thắng màn 33): 5 nghĩa binh chạy ra quanh voi Trưng Nhị, đánh tới hết trận; quân ta trong 3 ô quanh voi hồi 15% máu. Hồi 25 giây. Mỗi lúc có nhiều nhất 5 nghĩa binh; gọi lại thì chỉ bù chỗ người đã ngã;
  - ngoài bãi, sát thương kỹ năng nhân 1,6 như các tướng khác.
- **Nghĩa binh**: 55 máu, 7 sát thương, tầm 0,8 ô, đi 1,6 ô mỗi giây, nghỉ 1 giây. Không luyện, không chiếm chỗ doanh trại, không ăn gạo, hết trận thì về làng, không chết thật. Không được cộng binh khí, huân công. Không thuộc vòng khắc chế.
- **Giữ kinh đô** từ khi vào chương 5 (quân Hán, thủy quân Hán): cả hai bà cùng ra. Mỗi bà chỉ huy được một doanh trại như các tướng khác (`TuongId` thêm `trungTrac`, `trungNhi`) và ra trận từ trại mình; bà chưa chỉ huy trại nào thì ra từ trước Điện. Số doanh trại tối đa giữ 5: người chơi giao lại trại cho hai bà.
- Ở kinh đô (sửa khi gộp Điện Vua Hùng 10×10, theo chốt của chủ dự án: tướng đứng trong sân không cưỡi thú): bà chưa chỉ huy doanh trại nào thì xuống voi, đứng chầu trong sân Điện ở cột ngoài hàng hai, ngang Sơn Tinh và An Dương Vương: Trưng Trắc bên trái (ô 4), Trưng Nhị bên phải (ô 7) (`courtSlot`; ô 0 và 3 ngang ngai sát đôi voi đá góc sau sân nên người đứng đó lẫn vào voi; dáng đứng `makeTrungTrac({ onFoot })`, `makeTrungNhi({ onFoot })`). Bà chỉ huy doanh trại thì cưỡi voi trận đứng ở đài tướng trong sân trại ấy. Từ khi thắng màn 36, Trưng Trắc ngồi ngai vàng trong sân Điện (mục Kinh đô theo đời). Ra trận giữ kinh đô thì vẫn cưỡi voi, ra từ trước sân Điện (theo hướng Điện xoay), mỗi bà một bên lối vào, hay từ trại mình chỉ huy.
- Sau Hết truyện chương 5: hai bà hiển linh, vẫn giữ kinh đô và ra trận màn 33–40. Khác An Dương Vương (thôi giữ kinh đô khi xuống biển), vì chương 5 không còn tướng nào thay.
- **Dáng** (`makeTrungTrac`, `makeTrungNhi` ở `heroes.ts`, có xương, chung một voi trận `makeVoiTran` ở `beasts.ts`): voi lớn hơn voi chiến thường một phần ba, ngà bọc đồng, bành voi có lọng.
  - Trưng Trắc: voi đệm đỏ có mặt trống đồng, lọng đỏ; áo đỏ thắm, giáp ngực đồng, búp lá vàng lòng đỏ thắm (xem Búp lá ở mục Phong cách), cầm gươm đồng. Voi xung trận: voi giơ vòi rống, lao tới, bụi tung theo đường.
  - Trưng Nhị: voi đệm vàng, lọng vàng, cờ đỏ hình chim Lạc cắm sau bành; áo vàng, búp lá vàng lòng đỏ son, cầm cung. Hiệu triệu: rút cờ phất, tiếng trống, nghĩa binh chạy ra từ hai bên, vòng sáng xanh loang dưới chân quân ta được hồi máu.
  - Thắng trận: Trưng Trắc giơ gươm, Trưng Nhị phất cờ, hai voi giơ vòi.
- **Nghĩa binh** (`soldier.ts`): áo nâu, khăn vấn, chân đất, không giáp, cầm giáo tre hay gậy tầm vông.
- **Hình đã làm (PR 2)**:
  - Voi trận `makeVoiTran` (`beasts.ts`): bành có lọng, ngà bọc đồng, đệm thêu mặt trống; voi chồm, rống, lao tới; ngã thì lăn nghiêng. Ở kinh đô voi thu nhỏ còn 0,65 cho vừa ô, nhún nhẹ lúc đứng.
  - Voi xung trận: Trưng Trắc rạp người chĩa gươm, voi lao theo đường kỹ năng, bụi tung. Giặc choáng vì voi húc không mọc đá như Dời non (đá chỉ vẽ khi trận có Sơn Tinh).
  - Hiệu triệu: Trưng Nhị rút cờ chim Lạc phất ba vòng, vòng sáng xanh lá (`C.heal`) loang dưới chân quân ta được hồi máu, nghĩa binh chạy ra.
  - Tô Định: mũ quan, áo Hán, bụng phệ. Bỏ chạy (`Act.flee`): bỏ mũ, giấu kiếm, hai tay ôm ấn.
  - Nút kỹ năng trên bãi chiến giữ nguyên cỡ khi đang hồi: số giây đè lên chỗ tên, tên ẩn mà vẫn giữ chỗ, để hàng hai nút của Hai Bà không nhảy dòng.
- **Số cuối PR 2 (đã làm)**: giữ nguyên đề xuất. Chỉ số ở `defs.ts`: `TRUNG_TRAC`, `TRUNG_NHI`, `HAI_BA_REST_MS` (2 phút), `VOI_XUNG`, `HIEU_TRIEU`, `NGHIA_BINH`; hồi kỹ năng ở `SKILLS` (`voiXung` 12 giây, `hieuTrieu` 25 giây).
  - Hai tướng một trận: `Battle.hero` là Trưng Trắc, `Battle.hero2` là Trưng Nhị; `heroSetups(b)` cho cả hai (`battle.ts`). Bà nào ngã thì `down` riêng; hết trận thì `restAfter` (`son.ts`) cho bà ấy nghỉ (`restHaiBa`, `s.haiBa` ở `chuong5.ts`).
  - Chọn tướng: `heroesFor` (`son.ts`) chương 5 ra Hai Bà khỏe; cả hai kiệt sức thì như chương 4 (Cao Lỗ, Sơn Tinh, Gióng) ở kinh đô, còn phó bản thì khóa (`haiBaKietSuc` ở `canStartStage`). Bảng xếp quân báo bà nào nghỉ, bà kia ra một mình.
  - Giữ kinh đô: mỗi bà ra từ doanh trại mình chỉ huy; chưa chỉ huy trại nào thì ra từ hai bên trước Điện, cách 1,2 ô.
  - Nghĩa binh là quân ta (`nghiaBinh`): ngã thì không vào `battle.lost` (không mất lính thật); còn đứng thì vẫn tính là quân ta còn trên bãi (`alliesLeft`), như tướng.
  - Thanh máu mỗi bà trên đầu bãi chiến (`.hero-hp` ở `hud.ts`), chỉ hiện khi trận có hai tướng. Thẻ Tướng ở dock có dấu ⚔️ khi một bà sẵn sàng ra trận; hai bà ở thẻ Trang bị của bảng Tướng.
  - Bản lưu 22 (`migrate21to22`): thêm `haiBa`.

### Quân Hán

Ba loại lính theo đúng vòng khắc chế như giặc các chương trước, mạnh hơn quân Triệu chừng 10%. Hai trùm. Lâu thuyền chỉ đánh kinh đô.

| Loại | Vai | Máu | Sát thương | Tầm (ô) | Đi (ô/giây) | Nghỉ (giây) |
|---|---|---|---|---|---|---|
| Lính kích Hán `linhHan` | lính bộ, cung thủ khắc | 105 | 13 | 1,0 | 1,4 | 1,0 |
| Nỏ thủ Hán `noHan` | bắn xa, voi chiến khắc | 60 | 13 | 4,2 | 1,3 | 1,5 |
| Giáp sĩ Hán `giapHan` | quân nặng, giáo binh và lính nỏ khắc; khắc cung thủ | 330 | 26 | 0,9 | 1,5 | 1,4 |
| Tô Định `toDinh` | trùm màn 36 | 1600 | 30 | 1,2 | 1,3 | 1,2 |
| Mã Viện `maVien` | trùm màn 39, 40 | 2000 | 36 | 1,3 | 1,3 | 1,2 |

- Lính nỏ đánh mạnh gấp đôi giáp sĩ, Tô Định, Mã Viện như với quân nặng và trùm các chương trước.
- **Tô Định bỏ chạy**: còn 30% máu thì quay đầu chạy về cuối bãi, nhanh gấp rưỡi. Chạy thoát khỏi bãi thì tính như đã hạ, đúng như truyện kể hắn bỏ trốn về Nam Hải. Phải diệt hết quân của hắn mới thắng màn.
- **Mã Viện có Lệnh nỏ**: lần đầu sau 8 giây, rồi cứ 14 giây, một loạt tên nỏ rơi xuống chỗ quân ta đứng đông nhất: 40 sát thương mỗi người trong 3 ô. Đây là trùm đầu tiên bắn vào chỗ quân ta dồn cục, người chơi phải đánh nhanh hay xếp hàng thưa.
  - **Số cuối PR 3**: Lệnh nỏ 30 sát thương mỗi người trong 2 ô (`MA_VIEN_VOLLEY` ở `defs.ts`: `first` 8, `every` 14, `dmg` 30, `radius` 2, tên rơi sau `delay` 0,8 giây kể từ lúc Mã Viện phất cờ; bị choáng thì hoãn). Đề xuất 40 sát thương trong 3 ô giết ngay cung thủ (40 máu) cả cụm, màn 39 thua ở mọi mức máu thử. Mã Viện giữ máu, sát thương như bảng; `stepMaVien` ở `battle.ts`, `densest(battle, r, 'ta')` tìm chỗ quân ta đông nhất.
- **Dáng** (`soldier.ts`, `beasts.ts`): quân Hán mặc áo đỏ son để khác quân Triệu áo đen.
  - Lính kích: quần đỏ sẫm, áo dài đỏ son quá gối, giáp lá xám sắt che ngực (ba hàng lá), khăn đen viền đỏ dựng vạt sau gáy, cầm kích sắt cán đen (mũi giáo và lưỡi ngang chĩa sang phải, tua lông đen; `kich` ở `weapons.ts`).
  - Nỏ thủ: áo như lính kích nhưng giáp da nâu, nỏ lớn lẫy đồng, đứng bắn (tên sẫm bay nhanh như nỏ Triệu), bao tên đỏ sẫm sau lưng.
  - Giáp sĩ: giáp lá sắt phủ tới gối, giáp vai, tay áo đỏ, mũ sắt che gáy và má có chóp tua đỏ, khiên chữ nhật lớn sơn đỏ viền đen núm sắt, đao vòng (lưỡi thẳng một bên, đốc vòng sắt; `daoVong`).
  - Màu ở `palette.ts`: `hanRed`, `hanRedDark`, `hanIron`, `hanIronDark`. PR 1 đã làm ba lính.
  - Tô Định: quan phục đen dài, mũ quan cao, ấn đeo ở đai, bụng phệ, cầm kiếm; lúc bỏ chạy thì rơi mũ, ôm ấn chạy.
  - Mã Viện: râu tóc bạc, giáp đồng đỏ, áo choàng đỏ, mũ trụ có chùm lông đỏ, cưỡi ngựa trắng, cầm đại đao; Lệnh nỏ thì giơ đao chỉ, cờ lệnh đen phất.

### Giữ kinh đô ở chương 5

- Vào chương 5 thì thủy binh và quân Triệu thôi tới (đã hơn hai trăm năm). Đợt giặc: **quân Hán trên bộ** và lũ xen nhau như chương 3. Từ đoạn 4 (Mã Viện sang), ba đợt thay phiên: **thủy quân Hán → quân Hán trên bộ → lũ**.
- **Quân Hán trên bộ** đợt thứ n (`hanForces(n)`): 10 + n lính kích (tối đa 20), 5 + ⌊n/2⌋ nỏ thủ (tối đa 12), 2 + ⌊n/3⌋ giáp sĩ (tối đa 6); máu nhân 2,2 + 0,12 × (n − 1). Ra từ bìa rừng như quân Triệu; bờ bên kia có công trình thì cứ ba đợt có một đợt tới bờ ấy, như luật phòng thủ hai bờ.
- **Thủy quân Hán** đợt thứ n: thuyền chở lính cập bờ như thủy binh Triệu (6 người một thuyền, lính kích và giáp sĩ), kèm **lâu thuyền**: 1 chiếc ở đợt 1, 2; 2 chiếc từ đợt 3. Vào từ biển, trinh sát báo trước chỗ từng thuyền như thủy binh Triệu. Đền Cuông còn nguyên thì bớt 20% thuyền chở lính như với thủy binh Triệu, không bớt lâu thuyền.
- **Lâu thuyền** (`lauThuyen`): thuyền lớn ba tầng, đậu giữa ba ô sông sát bờ, không cập bờ. 1800 máu, nhân hệ số máu của đợt. Cứ 2 giây bắn một loạt 3 mũi nỏ vào công trình hay lính gần nhất trong 5 ô (nhân `RAID_SCALE`), mỗi mũi 18 sát thương.
  - Chỉ quân bắn xa (cung thủ, lính nỏ, Cao Lỗ), chòi canh, lầu nỏ, ụ nỏ, lính trên lầu cổng thành bắn tới được. Giáo binh, voi chiến và Hai Bà trên bờ không đánh tới.
  - Đánh chìm thì thuyền nghiêng, chìm dần. Hết giờ trận mà lâu thuyền còn thì rút đi như giặc còn sống lúc hết giờ.
  - **Số cuối PR 3**: lâu thuyền **900 máu, 12 sát thương mỗi mũi** (đề xuất 1800 và 18), vẫn nhân hệ số máu của đợt (`thuyHanHpScale(n)` = 2,2 + 0,12 mỗi đợt). Lâu thuyền bắn xa hơn cung thủ (5 ô so với 3,8 ô, cùng nhân `RAID_SCALE`), nên với số đề xuất nó bắn ngã hết cung thủ, lính nỏ trước khi chìm, đợt đầu không giữ nổi. Đậu cách bờ `LAU_THUYEN.moor` = 1,5 ô, các chiếc cách nhau `spacing` = 5 ô dọc bờ, quanh giữa đoạn thuyền chở lính cập bờ (`shipLayout` ở `battle.ts`).
  - Bắn tới lâu thuyền: cung thủ, lính nỏ, Cao Lỗ, An Dương Vương (`SHIP_HITTERS`, `reaches` ở `battle.ts`) và mọi công trình phòng thủ. Chòi canh phải dựng gần bờ (tầm 4,5 ô nhân `RAID_SCALE`): chòi cách sông 5 ô trở ra không bắn tới. Kỹ năng vùng (Voi xung trận, Nhổ tre, đá Dời non) cũng không trúng. Lâu thuyền không cướp của; thuyền chưa chìm lúc hết giờ thì đợt ấy tính thua.
  - Lịch: thắng màn 37 lần đầu thì đợt tới là thủy quân Hán, tới trong 3 phút (`scheduleThuyHan` ở `game.ts`), rồi thủy quân Hán, quân Hán trên bộ, lũ thay phiên (`nextFoe`). Đếm ở `raid.thuyHan`, `raid.thuyHanHeld`, `raid.lauSunk` (nhiệm vụ 58). Bờ bên kia có công trình thì cứ ba đợt có một đợt cập bờ bên kia như thủy binh Triệu (`farRaidBank`). Trinh sát báo trước chỗ cả lâu thuyền (`upcomingBoats` cho `big: true`, `plannedBoats` rút số thuyền chở lính trước rồi tới lâu thuyền).
  - `maVien.test.ts` canh: đợt thủy quân Hán đầu do quân mẫu chương 4, Hai Bà và năm chòi canh cấp 1 dựng cách sông 2 ô thắng được ở cả hai bờ; không quân bắn xa thì thuyền không sứt máu và rút đi.
  - Dáng (`makeLauThuyen` ở `models.ts`): thân thuyền dài chừng 4 ô, hai hàng mái chèo, lầu gỗ ba tầng mái ngói đen, lan can đỏ, cờ đen lớn trên nóc, lính nỏ Hán đứng ở từng tầng. **Đã làm (PR 3)**: thân dọc trục z như mọi lính, xoay theo `face`; chìm trong `LAU_THUYEN_SINK` = 3 giây; thuyền chở lính Hán là `makeEnemyBoat('han')` (thân nâu sẫm, mạn đỏ son, mui cói, cờ đen viền đỏ). Đoàn thuyền từ biển vào lúc trinh sát báo có cả lâu thuyền (`syncFleet` ở `world.ts`).
- Hai bà giữ kinh đô (từ PR 2). Cả hai kiệt sức thì Cao Lỗ giữ, rồi Sơn Tinh, Gióng.
- **Số cuối PR 1 (đã làm)**: giữ nguyên đề xuất. Ba lính như bảng trên (`linhHan`, `noHan`, `giapHan` ở `defs.ts`; cung thủ khắc lính kích, voi khắc nỏ thủ, giáp sĩ là quân nặng khắc cung thủ). `hanForces(n)`, `hanHpScale(n)` như trên; đợt Hán đầu tới sau `FIRST_HAN_MS` = 3 phút kể từ lúc nhận thưởng nhiệm vụ 51, rồi quân Hán và lũ xen nhau (`nextFoe`; `raid.han`, `raid.hanHeld` đếm đợt đã tới và đã giữ được). Đợt quân Hán ra từ bìa rừng (`landRaidSide`). Cao Lỗ giữ kinh đô (`leadsFor` chương 5), kiệt sức thì Sơn Tinh, rồi Gióng; mùa lũ vẫn là Sơn Tinh. `chuong5.test.ts` canh: đợt Hán đầu do Cao Lỗ và quân mẫu chương 4 cùng năm chòi canh thắng được.

### Phó bản chương 5: từ Hát Môn tới Cấm Khê

Bản đồ phó bản có thêm thẻ Chương 5, mở khi vào chương 5. Bản đồ vẽ đất Mê Linh, cửa sông Hát, thành Cổ Loa, thành Luy Lâu, bờ biển Hợp Phố, hồ Lãng Bạc và núi rừng Cấm Khê.

| Màn | Tên | Quân giặc | Máu (ước) | Thưởng lần đầu |
|---|---|---|---|---|
| 33 | Mê Linh: đuổi lính thu cống | 13 lính kích, 8 nỏ thủ, 4 giáp sĩ | ×2,3 | 9500 gạo, 8000 vỏ ốc, 7000 đất đá, 1700 sắt |
| 34 | Cửa sông Hát | 13 lính kích, 8 nỏ thủ, 4 giáp sĩ | ×2,3 | 10000, 8400, 7300, 1800 |
| 35 | Lấy lại thành Cổ Loa | 12 lính kích, 9 nỏ thủ, 4 giáp sĩ | ×2,3 | 10500, 8800, 7700, 1900 |
| 36 | Thành Luy Lâu, trùm **Tô Định** | 12 lính kích, 8 nỏ thủ, 4 giáp sĩ, Tô Định | ×2,2 | 11500, 9500, 8300, 2000 |
| 37 | Bờ biển Hợp Phố | 13 lính kích, 8 nỏ thủ, 4 giáp sĩ | ×2,4 | 12000, 10000, 8700, 2100 |
| 38 | Đường vào Lãng Bạc | 12 lính kích, 9 nỏ thủ, 4 giáp sĩ | ×2,4 | 12500, 10500, 9100, 2200 |
| 39 | Hồ Lãng Bạc, trùm **Mã Viện** | 12 lính kích, 8 nỏ thủ, 4 giáp sĩ, Mã Viện | ×2,3 | 13500, 11200, 9800, 2400 |
| 40 | Cấm Khê: giữ đường cho dân rút | 3 đợt (xem dưới), Mã Viện ở đợt cuối | ×3,1 | 14000, 12000, 10500, 2500 |

- Mọi màn cần Điện cấp 5 như chương 2–4 và cần ít nhất một bà. Đánh lại được 30%.
- Mỗi màn tối đa **25 giặc** (chương 4 là 28), vì có hai tướng và nghĩa binh thêm tới 5 người: 28 lính quân mẫu, hai bà, 5 nghĩa binh và 25 giặc là vừa 60 người trên bãi.
- **Quân mẫu chương 5** như chương 4: 11 giáo, 10 cung, 3 voi, 4 lính nỏ, đúng 38 chỗ.
- Máu giặc đo bằng test theo Chuẩn cân bằng phó bản: lấy mức cao nhất mà người chơi thường thắng cả 10 hạt giống thử, còn không tướng hay nửa quân thì chơi giỏi vẫn thua. Gặp Tô Định, Mã Viện mà không bấm kỹ năng thì thua.
- **Màn 40 là cầm cự**, như màn 32:
  - giặc tới ba đợt, lúc 0, 35 và 70 giây: 10 tên (5 lính kích, 3 nỏ thủ, 2 giáp sĩ), 10 tên (4 lính kích, 3 nỏ thủ, 3 giáp sĩ), rồi 8 tên (4 lính kích, 2 nỏ thủ, 2 giáp sĩ) cùng Mã Viện;
  - thanh **"Dân rút về núi"** chạy đầy trong 100 giây. Đầy thanh mà quân ta chưa chết hết thì thắng; diệt hết cả ba đợt trước đó cũng thắng; quân ta chết hết trước thì thua;
  - dân làng gồng gánh, dắt trâu đi dọc mép bãi vào rừng, xa dần theo thanh. Chỉ là cảnh, giặc không nhắm.
  - ba đợt cộng lại 29 tên, nhưng không cùng lúc trên bãi, như màn 32.
- **Bãi chiến mới**:
  - **Hát Môn** (màn 34): ngã ba sông sau lưng quân ta, đàn tế đắp đất có cột cờ đỏ, bãi ngô ven sông, thuyền nan;
  - **Luy Lâu** (màn 36): sau lưng giặc là tường thành đất nện, cổng lầu mái ngói đen, cờ đen, hào nước trước thành;
  - **Lãng Bạc** (màn 38, 39): một bên là đầm hồ rộng có lau sậy, gò đất giữa bãi, lâu thuyền Hán đậu xa trên hồ (chỉ là cảnh). **Đã làm (PR 3)**: gò đất đặt bên phải, ngang giữa bãi, chân gò ngoài mép bãi, vì lính đứng ở độ cao 0 nên gò trong bãi làm lính lún; lâu thuyền là `makeLauThuyen` (`LANG_BAC` ở `battlefield.ts`);
  - **Cấm Khê** (màn 40): khe núi, suối chảy dọc bãi, rừng rậm hai bên, đường mòn cho dân rút vào núi. **Đã làm (PR 3)**: sông Hát sau lưng quân ta (`CAM_KHE` ở `battlefield.ts`); chín người dân (gánh, gùi, đội thúng, dắt hai con trâu, lính gác đi cuối) đi theo thanh `holdProgress` (`syncRetreat`); thắng màn 40 thì camera lùi xa nhìn về sông, hai bà quay nhìn về sông (`BattleView.winLook`);
  - màn 33 dùng bãi làng, 35 bãi thành Cổ Loa, 37 bãi cửa sông.
- **Số cuối PR 2 (đã làm, màn 33–36)**: quân giặc và thưởng như bảng. Máu giặc đo theo chuẩn: màn 33 ×1,8, màn 34 ×2,0, màn 35 ×2,0, màn 36 ×1,85 (`STAGES` ở `defs.ts`; màn 36 hạ còn ×1,8 khi bãi có vật cản, mục **Bãi chiến có vật cản**). Màn 33 thấp hơn ước chừng một phần năm vì Trưng Nhị chưa có Hiệu triệu. Màn 36 không bấm kỹ năng thì thua. Tô Định bỏ chạy theo `TO_DINH_FLEE` (còn 30% máu, nhanh gấp rưỡi), chạy tới cuối bãi thì ra khỏi bãi (`gone`) và tính như đã hạ. `chuong5.test.ts` canh độ khó từng màn với 10 hạt giống.
  - Bãi: màn 33 bãi làng, 34 bãi Hát Môn (`hatMon`), 35 bãi thành Cổ Loa, 36 bãi Luy Lâu (`luyLau`) ở `battlefield.ts`.
  - Bản đồ phó bản (`src/ui/campaign.ts`): `NODES[5]`, cảnh `SCENERY[5]` (sông Hát, Cổ Loa, Luy Lâu, Hợp Phố, Lãng Bạc, Cấm Khê), điểm xuất quân Mê Linh. Thẻ chọn chương đổi thành chữ "Chương" kèm năm nút số cho vừa khổ điện thoại hẹp.
  - Thử thách màn 33–36 chưa có (PR 4): `CHALLENGES` vẫn 32, `huanReward` của màn chưa có thử thách là 0.
- **Số cuối PR 3 (màn 37–40)**: quân giặc và thưởng như bảng. Máu giặc đo theo chuẩn: màn 37 ×2,1, màn 38 ×2,0, màn 39 ×1,5, màn 40 ×2,8 (`STAGES`). Mã Viện không bỏ chạy như Tô Định và có Lệnh nỏ, nên màn 39 thấp hơn hẳn: không có Lệnh nỏ cũng chỉ giữ được tới ×1,5. Màn 40 cầm cự `holdS` 100 giây, đợt sau lúc 35 và 70 giây (`waves`), thua khi quân ta ngã hết; quá 90 giây không còn tính thua với màn cầm cự (`stepField`). Màn 39, 40 không bấm kỹ năng thì thua. `maVien.test.ts` canh độ khó từng màn.
- Thắng màn 40: hai bà đứng trên voi nhìn về phía sông, camera lùi xa (bảng kết quả chờ 3,5 giây như các màn kết chương), rồi tới đoạn 6 và màn hình Hết truyện mới. Không vẽ cảnh gieo mình xuống sông.

### Đền Hát Môn

- Mở khi thắng màn 40. Dựng một lần, 4×4, giá 5000 gạo, 5000 vỏ ốc, 5000 đất đá, 1400 sắt. Ngoài đời, đền Hát Môn ở Phúc Thọ, Hà Nội, thờ Hai Bà, ở nơi Hai Bà tế cờ khởi nghĩa.
- Đền còn nguyên thì mỗi trận giữ kinh đô có **6 nghĩa binh** từ đền ra đánh giặc (chỉ số nghĩa binh ở trên).
- Sức chịu nước lũ như các đền khác.
- Dáng: đền nền đá mái cong hai tầng có chim đồng; sân trước có đàn tế đắp đất với cột cờ đỏ; hai voi đá quỳ hai bên sân; lư hương đồng; cây đa bên cạnh.
- Không làm mẫu kinh đô mới, vì chương 5 không thêm đất hay công trình phòng thủ. Mẫu "Cổ Loa giữ sông" thêm một chỗ 4×4 cho Đền Hát Môn.
- **Số cuối PR 3**: như trên. `HAT_MON_NGHIA_BINH` = 6 ở `defs.ts`; nghĩa binh đứng vòng trước sân đền lúc trận mở (`startBattle`), máu `NGHIA_BINH.hp`, không tính là quân mất. Mốc mở `ketChuong5` (`chuong5Won`). Chỗ trong mẫu Cổ Loa giữ sông ngay sau Đền Cuông, cùng hàng ngoài vòng ngoài, chừa từ Điện 9 (số thứ ba của `Job` ở `mau.ts`): vào chương 5 thì đã có Điện 9, còn dưới Điện 9 đền choán mất chỗ ruộng.

### PR 4: nữ tướng, thử thách màn 33–40

**Nữ tướng**

- Bốn nữ tướng theo về theo mốc màn, mỗi người lo một binh chủng:

  | Nữ tướng | Theo về khi | Binh chủng |
  |---|---|---|
  | Lê Chân (lập trang An Biên ven biển) | thắng màn 34 | lính nỏ |
  | Thánh Thiên | thắng màn 35 | cung thủ |
  | Bát Nàn | thắng màn 37 | giáo binh |
  | Phùng Thị Chính | thắng màn 39 | voi chiến |

- **Phó tướng ở phó bản**: bảng xếp quân có thêm thẻ chọn một nữ tướng đi theo, ở mọi màn của mọi chương, cả thử thách và đánh đồn. Nữ tướng đứng cầm cờ sau hàng hậu, không đánh, giặc không nhắm. Binh chủng của nữ tướng được thêm **12% máu và sức đánh** trong trận.
- **Giữ kinh đô**: giao mỗi nữ tướng cho một doanh trại, mỗi trại một nữ tướng (thẻ Tướng chỉ huy trong bảng doanh trại). Lính giữ kinh đô của trại ấy, thuộc binh chủng của nữ tướng, được thêm 12%.
- Chuẩn cân bằng của mọi màn và mọi thử thách tính không có nữ tướng, như huân công.
- Mỗi nữ tướng theo về thì Lạc hầu báo hai câu ngắn (như gợi ý công trình mới), không thêm đoạn truyện.
- Dáng: bốn nữ tướng có xương, mỗi người một màu áo, búp lá đồng lòng màu áo, cầm cờ. Lê Chân đeo nỏ, Thánh Thiên đeo cung, Bát Nàn cầm giáo, Phùng Thị Chính địu con sau lưng, cầm gươm.

**Thử thách màn 33–40 và huân công bậc 4**

- Mỗi màn 33–40 có một thử thách như màn 1–32. Giặc dữ ở màn 36, 39, 40 (các màn có trùm); Không tướng ở màn 33, 35, 38; Hai binh chủng ở màn 34, 37. Hệ số máu đo theo chuẩn thử thách đã có.
- Thắng lần đầu được **5 huân công** mỗi màn, cả 8 màn là 40.
- Mỗi nhánh huân công thêm **bậc 4**, giá 8 huân công, thêm 4% như các bậc trước. Năm nhánh hết đúng 40, vừa bằng số huân công mới; tổng cả 40 thử thách là 120.

**Số cuối PR 4** (`NU_TUONG`, `NU_TUONG_BONUS` = 0,12, `CHALLENGES`, `HUAN_COST` = [3, 5, 8, 8] ở `defs.ts`; luật nữ tướng ở `nuTuong.ts`; `nuTuong.test.ts`, `thuThach.test.ts` canh):

- Thử thách màn 33–40, đo như màn 1–32 (6 hạt giống, lấy khoảng giữa hai ngưỡng). Người chơi giỏi có Hai Bà hiển linh, Trưng Nhị có Hiệu triệu (`lateHeroes` ở `testkit.ts`); quân mẫu chương 4 có lính nỏ (`SAMPLE_ARMY4`). Hai binh chủng bỏ cung thủ (lính kích Hán đông nhất, cung thủ khắc).

  | Màn | Kiểu | Máu giặc | Giỏi thắng hết tới | Thường thua phần lớn từ |
  |---|---|---|---|---|
  | 33 | Không tướng | ×0,9 | ×1,11 | ×0,69 |
  | 34 | Giáo binh + voi chiến | ×2,2 | ×2,3 | ×2,09 |
  | 35 | Không tướng | ×0,95 | ×1,18 | ×0,69 |
  | 36 | Giặc dữ | ×2,15 (đợt 9; trước ×1,9) | ×2,2 | ×2,1 (Cao Lỗ hiển linh) |
  | 37 | Giáo binh + lính nỏ | ×2,85 | ×3,37 | ×2,36 |
  | 38 | Không tướng | ×0,95 | ×1,18 | ×0,69 |
  | 39 | Giặc dữ | ×1,6 (đợt 9; trước ×1,5) | ×1,65 | ×1,6 (Cao Lỗ hiển linh) |
  | 40 | Giặc dữ (cầm cự 100 giây) | ×2,7 | ×3,16 | ×2,27 |

- Nữ tướng theo về tính từ màn đã thắng (`campaign.cleared` tới màn của người ấy, `nuJoined`), không cần trường lưu riêng: bản lưu cũ đã qua màn 34 có ngay Lê Chân.
- **Phó tướng**: bảng xếp quân (cả đánh đồn) có thẻ mỗi nữ tướng đã theo về, ghi binh chủng được cộng (binh chủng không mang theo thì ghi "không mang theo"); chạm lại để không mang ai. Lần sau chọn sẵn người lần trước (`campaign.phoTuong`). Thử thách Không tướng vẫn mang được nữ tướng, vì nữ tướng không đánh (chỗ làm thêm, chủ dự án có thể đổi). Trong trận nữ tướng không phải người đánh (`Battle.nuTuong`, không nằm trong `fighters`): đứng sau người cuối hàng 1,2 ô, đi chậm theo khi quân ta tiến lên, lệch theo chỗ quân ta đông. Lính đúng binh chủng được đánh dấu `Fighter.nu`.
- **Ở doanh trại**: như tướng chỉ huy, nữ tướng rảnh tự về doanh trại chưa có nữ tướng theo thứ tự dựng; người chơi giao lại ở thẻ Tướng chỉ huy (mục Nữ tướng ở trại, nút Về trại này), đang ở trại khác thì hai người đổi chỗ (`nuPosts`, `assignNu`). Ít trại hơn người thì có người chưa ở trại nào. Lính giữ kinh đô ra từ trại ấy, đúng binh chủng của nữ tướng, được cộng; lính ra từ đồn biên thì không.
- **Lạc hầu báo** một lần mỗi người (`nextNuHint`, ghi `nu:<tên>` vào `hinted`), hai câu: nữ tướng đã về, lo binh chủng nào; chọn làm phó tướng ở bảng xếp quân hay giao về một doanh trại.
- **Ở sân Điện**: bốn nữ tướng đứng chầu hàng sau Hai Bà (chỗ `t` số 8, 11, 9, 13: Lê Chân sau Trưng Trắc, Thánh Thiên sau Trưng Nhị, Bát Nàn sau Sơn Tinh, Phùng Thị Chính sau Cao Lỗ), kể cả khi đang ở doanh trại.
- Biểu tượng: Lê Chân ⚓, Thánh Thiên 🪶, Bát Nàn 🛡️, Phùng Thị Chính 👶.
- **Dáng** (`makeNuTuong` ở `render/heroes.ts`): cỡ thân 1,22 (Hai Bà đứng chầu 1,3), tóc búi cao cài trâm vàng, búp lá đồng năm lá lòng màu áo (Hai Bà bảy lá vàng có chóp), đai và vòng tay đồng; tay trái cầm cờ cán dài cùng màu áo, giữa cờ có mặt trời trống đồng, cuối cờ xẻ đuôi nheo. Đứng thì cờ bay; đi vẫn dựng cờ; giữa trận thì phất cờ hô quân (giơ cờ quá đầu, tay phải chĩa vũ khí về trước); thắng thì giơ cờ và vũ khí lên trời.

  | Nữ tướng | Áo | Đồ riêng |
  |---|---|---|
  | Lê Chân | lam biển, viền kem | hộ tâm đồng; nỏ nằm ngang lưng; kiếm ngắn sắt |
  | Thánh Thiên | lục lá, viền vàng | bao cổ tay da; bao tên da sau vai phải; cung sừng đeo chếch sau lưng |
  | Bát Nàn | tím hoa cà, viền vàng | gương đồng hộ tâm, giáp vai đồng; giáo mũi sắt |
  | Phùng Thị Chính | hồng sen, viền kem | địu con vải chàm, em bé đội khăn đỏ ló qua vai phải; gươm đồng |

  Nhìn chéo từ trên cao, đầu chibi to che phần lưng trên, nên đồ sau lưng chìa ra hai bên vai cho thấy được.
- Bản lưu v24 (`migrate23to24`): chỉ thêm trường tùy chọn `Building.nuTuong` (doanh trại) và `campaign.phoTuong`; bậc huân công tối đa 4.
- Sửa kèm: chạm thẻ chương 5 ở bản đồ phó bản trước đây mở nhầm chương 1.

### Nhiệm vụ Lạc hầu chương 5

Theo phương án A ở điều 1: hai nhiệm vụ sẵn có số 52, 53 thành hai nhiệm vụ đầu chương 5, rồi nối thêm 8 nhiệm vụ vào cuối danh sách (không xô lệch số thứ tự nhiệm vụ của người đang chơi). Mỗi PR nối phần của mình.

| Số | Nhiệm vụ | Thưởng | PR |
|---|---|---|---|
| 52 | Lên Điện cấp 10 (sẵn có) | 4500 gạo, 4500 vỏ ốc | 1 |
| 53 | Một công trình lên cấp 10 (sẵn có) | 3500 đất đá, 900 sắt | 1 |
| 54 | Đánh lui một đợt quân Hán ở kinh đô (`chongHan`, kiểu `hanHeld`) | 2500 vỏ ốc, 700 sắt | 1 |
| 55 | Luyện 6 voi chiến (Hai Bà cần tượng binh) | 2500 gạo, 600 sắt | 2 |
| 56 | Qua màn 33 | 2500 gạo, 2000 vỏ ốc | 2 |
| 57 | Hạ thành Luy Lâu (qua màn 36) | 3000 gạo, 2000 đất đá | 2 |
| 58 | Đánh chìm một lâu thuyền ở kinh đô | 2500 vỏ ốc, 800 sắt | 3 |
| 59 | Qua màn 39 | 3000 vỏ ốc, 2500 đất đá | 3 |
| 60 | Giữ Cấm Khê (qua màn 40) | 5000 gạo, 5000 vỏ ốc | 3 |
| 61 | Dựng Đền Hát Môn | 3500 đất đá, 1100 sắt | 3 |
| 62 | Dựng Đền Rồng Tiên (thêm sau, xem mục Đền Rồng Tiên) | 4500 đất đá, 1400 sắt | |
| 63–66 | Đóng thuyền chiến, dựng đồn Hoàng Sa, dựng đồn Trường Sa, một đồn đảo cấp 3 (thêm sau, xem Kế hoạch: Điện 10 điều quân ra đóng đảo) | xem mục ấy | |
| 67 | Giữ đảo qua một đợt giặc (thêm sau, cùng mục ấy) | 5000 gỗ, 2000 sắt | |

Thưởng khoảng gấp rưỡi nhiệm vụ chương 4.

### Không làm ở chương 5

- Không thêm cấp Điện, không thêm đất, không thêm công trình làm ra của; Điện 10 vẫn là cấp cao nhất.
- Không thêm binh chủng: nghĩa binh chỉ do kỹ năng Hiệu triệu và Đền Hát Môn gọi ra.
- Để sau: đồn giặc bậc 5 bên kia sông, điều quân ra đóng đảo, nhạc nền.

### Thứ tự làm chương 5

1. **Duyệt tài liệu này**: tám điều ở trên, mọi con số và dáng.
2. **PR 1 (đã làm)**: vào chương 5, Điện 10 mở theo chương, quân Hán (ba loại lính) đánh kinh đô xen với lũ, nhiệm vụ 54, bản lưu v21. Chưa có truyện; Lạc hầu báo đã sang chương 5, chờ phần sau.
   - Code: `chuong5.ts` (`inChapter5`), `CH5_QUEST_START` = 52, `scheduleHan` và nhánh `han` ở `game.ts` (`nextFoe`, `foeChapter`, `finishRaid`), `LAND_FORCES` ở `battle.ts`, `migrate20to21` ở `save.ts` (thêm `raid.han`, `raid.hanHeld`; bản lưu đang ở chương 5 mà chưa có giặc thì xếp đợt Hán). `chapterOf` (`manVao.ts`) ra 5; sang chương 5 thì màn hình vào game không còn coi là Hết truyện.
   - Bản đồ phó bản chưa có chương 5: giao diện phó bản dừng ở chương 4 (`MapChapter` ở `src/ui/campaign.ts`, `mapChapterNow` ở `hud.ts`) tới PR 2. PR 2 đã thêm thẻ Chương 5.
3. **PR 2 (đã làm)**: Hai Bà (hai tướng cùng ra một trận, mỗi bà một kỹ năng, giữ kinh đô, chỉ huy doanh trại), nghĩa binh, màn 33–36 và Tô Định, bãi Hát Môn và Luy Lâu, thẻ Chương 5 trên bản đồ phó bản, đoạn truyện 1–3 (`meLinh`, `hatMon`, `trungVuong` ở `story.ts`), nhiệm vụ 55–57, bản lưu v22. Xem các mục Số cuối PR 2 ở trên.
4. **PR 3 (đã làm)**: lâu thuyền và thủy quân Hán ở kinh đô, Mã Viện, màn 37–40 (màn 40 cầm cự), bãi Lãng Bạc và Cấm Khê, đoạn truyện 4–6 (`phucBa`, `langBac`, `songHat`), màn hình Hết truyện mới (`hetTruyen5`), Đền Hát Môn, nhiệm vụ 58–61, bản lưu v23 (`migrate22to23`: thêm `raid.thuyHan`, `raid.thuyHanHeld`, `raid.lauSunk`; đã thắng màn 37 mà chưa có giặc thì hẹn thủy quân Hán). Xem các mục Số cuối PR 3 ở trên; `maVien.test.ts` canh.
5. **PR 4 (đã làm)**: nữ tướng, thử thách màn 33–40, huân công bậc 4, bản lưu v24. Xem Số cuối PR 4 ở trên.

Mỗi PR nào thêm trường lưu mới thì nâng bản lưu một bậc (v21 tới v24, sau bản lưu 20 của Điện Vua Hùng 10×10), có test nâng bản lưu cũ. Mỗi PR: chạy `npm test` và `npm run build`; sửa `src/render/` hay `src/ui/` thì chụp kiểm tra ở khổ điện thoại; sau đó ghi số cuối cùng vào tài liệu này.

## Điện Vua Hùng 10×10 (chủ dự án yêu cầu, đã làm)

Chủ dự án yêu cầu: Điện to 10×10 hoặc hơn; sân có Vua Hùng ngồi trên ngai vàng, hai bên là các tướng trong game; Điện dời được, xoay được. Sau khi xem bản đầu, chủ dự án chốt thêm: tướng đứng trong sân không cưỡi thú; ngai luôn là Vua Hùng (cả các chương sau; nay đã đổi, ngai đổi người theo đời: xem mục Kinh đô theo đời); không cần lo máy yếu; sân xếp hai cột mỗi bên cho đủ chỗ tướng các chương sau (Hai Bà Trưng, Lê Chân, Thánh Thiên, Phùng Thị Chính…).

### Luật
- Móng **10×10** (`BUILDINGS.dien`), ở ô (32, 32) (`DIEN_HOME`): mép phía sông giữ ở ô 41 như Điện 5×5 cũ, nên Điện cách sông 10 ô, cách rìa rừng 5 ô, nằm trọn bốn khoảnh (6–7, 6–7).
- **Đất lúc đầu** mở sẵn 25 khoảnh ở góc sông (vùng 25×25, `START_KHOANH`). **Khung mẫu** nới 5 ô mỗi cấp Điện (`AREA` ở `khoanh.ts`, tối đa tới bìa đất): khung cũ không đủ chỗ cho Điện lớn cùng đủ công trình của mẫu.
- **Giá khoảnh**: khoảnh phát đầu tiên nay là khoảnh thứ 26, giá 34 gạo, 25 vỏ ốc, đúng giá khoảnh thứ 26 của bảng cũ, nên phát hết rừng vẫn tốn chừng 44 nghìn gạo, 33 nghìn vỏ ốc (xem mục Khoảnh đất).
- **Lũy tre** Điện 1 tối đa 50 đoạn (trước 40): vòng lũy mẫu Phong Châu quanh Điện lớn dài hơn (47 đoạn).
- **Dời Điện**: như dời công trình khác, nhưng không tốn của (Điện không có giá dựng), giữ cấp; chỗ mới phải trọn trong đất bên này sông (sang bên kia hay xuống sông thì báo "Điện phải ở bên này sông").
- **Xoay Điện**: từng nấc 90° như công trình móng vuông khác (`canRotateType`), tại chỗ, không tốn của.
- **Áp mẫu** đưa Điện về chỗ của mẫu (`DIEN_HOME`) và quay về hướng gốc, mặt trước ra sông (`MauPlan.turnDien`); dời về không tốn của.
- **Giữ kinh đô**: chưa có doanh trại thì tướng ra trận từ trước cổng Điện, theo hướng Điện đã xoay.

### Bản lưu phiên bản 20
- Điện cũ (5×5) lớn ra về phía tây bắc, giữ mép phía sông (`growDien` ở `xepLai.ts`); bị bìa đất chặn thì lùi vào. Khoảnh dưới móng mới được mở, đất dưới móng san phẳng, cây đá dưới móng dọn đi.
- Công trình vướng móng mới thì dời sang chỗ trống gần nhất (`roomFor`, giữ cấp và người làm); lũy, đê, thành, cổng thành, đồ trang trí vướng thì dỡ, hoàn lại của đã bỏ ra. Có vướng thì báo một lần: "Điện Vua Hùng đã mở rộng thành 10×10 ô, có sân chầu…" kèm của hoàn lại.
- Mọi bản lưu được thêm 25 khoảnh mở sẵn (khoảnh đã phát giữ nguyên). Bản lưu trước phiên bản 11 nâng lên kinh đô lớn theo khung mẫu mới.
- `save.test.ts` canh: công trình vướng dời đi, lũy vướng dỡ và hoàn của, công trình không vướng đứng yên, không vướng gì thì không báo.

### Hình (`src/render/congTrinh/dien.ts`, bản vẽ ở `docs/bo-cuc-cong-trinh.md`)
- **Khối cung điện** (nhà chính, nền, thềm rồng đá, đôi đỉnh đồng, hai chái, cột chim Lạc, các tầng mái, trống đồng trên nóc) giữ dáng Điện 5×5 đã duyệt, phóng 1,5 lần, lùi về nửa sau móng. Mỗi cấp vẫn thêm phần như cũ.
- **Sân chầu** nửa trước: bệ ngai ở đầu sân trước thềm (cấp 1–3 ụ đất trải chiếu; cấp 4 bệ đá ba bậc trải thảm đỏ; cấp 6 viền vàng; cấp 9 mặt bậc chạm hoa văn), lối đá từ bệ ra cổng, cổng Nghi Môn phóng 1,3 lần (cấp 10 cổng thành), rào quanh móng từ cấp 4.
- **Vua Hùng ngồi ngai vàng** ở mọi cấp (bản tĩnh `bakeVuaHung` ở `heroes.ts`): hoàng bào đỏ dệt hoa văn trống đồng, áo vàng nghệ, râu tóc bạc, để lộ tóc, miện lá vàng năm lá (vòng sắt, vành vàng cao, nửa mặt trời trống đồng trước trán, chóp bậc, tai xoắn). Ngai son thếp vàng, tựa cao gắn mặt trời trống đồng như hào quang sau đầu vua, tay ngai đầu chim; cấp 3 có lọng (cấp 6 lọng vàng), cấp 5 đôi quạt lông chim, cấp 7 chim Lạc trên tựa ngai. Từ chương 3 ngai đổi người theo đời, Vua Hùng thành tượng đồng bên ngai (mục Kinh đô theo đời).
- **Tướng đứng chầu** hai bên lối giữa (`courtSlot`; world.ts dựng): mỗi bên hai cột, cột trong cách lối giữa 2,25 ô, cột ngoài 3,25 ô; các hàng cách nhau 1 ô từ ngang ngai ra cổng; cột trong bốn hàng, cột ngoài ba hàng; tất cả 14 chỗ. Lạc tướng (trái) và Gióng (phải) hai bên ngai, sau là Sơn Tinh (trái), An Dương Vương (phải, cột đá thề sau lưng), Cao Lỗ sau An Dương Vương. Còn 9 chỗ cho tướng các chương sau. Hai Bà Trưng (chương 5) đứng cột ngoài hàng hai (chỗ 4, 7), không đứng ngang ngai (chỗ 0, 3) như dự tính, vì chỗ ấy sát đôi voi đá góc sau sân, người đứng đó lẫn vào voi. Đã thử đủ 14 người đứng, không ai đè ai.
  - Tướng đứng trong sân **không cưỡi thú**: Gióng tráng sĩ xuống ngựa (`makeGiong(..., { onFoot })`).
  - Ai đứng: Lạc tướng luôn có (dáng đứng chầu `makeLacTuong`: giáo, khiên mặt trống, miện ba lá đồng). Gióng lúc nhỏ, Sơn Tinh cầu hôn, An Dương Vương, Cao Lỗ đứng như trong truyện; Gióng tráng sĩ, Sơn Tinh đã rước dâu ở doanh trại (chưa có doanh trại thì đứng trong sân). Tướng đã về trời, về núi, xuống biển mà vẫn chỉ huy thì hiển linh đứng chầu, có hào quang (Gióng cầm tre). Chạm tướng mở bảng tướng ấy.
  - **Hào quang mỗi tướng một kiểu** (chủ dự án yêu cầu; `KieuHao`, `halo` ở `heroes.ts`, màu `C.hao*`): Phù Đổng Thiên Vương mặt trời lửa (vòng nhật nguyệt kép, tia nắng xen lưỡi lửa, xoay chậm); Sơn Tinh vòng ngọc bích, dãy núi xanh chóp tuyết ở nửa trên, mây trắng cuộn nửa dưới, đứng yên như núi; An Dương Vương vòng mai Rùa Vàng mười hai vảy lục giác, sáu mũi nỏ thần chĩa ra, xoay rất chậm; Cao Lỗ vòng đồng có mười hai mũi tên nỏ liên châu, xoay nhanh; Hai Bà mặt trống đồng (sao giữa, vành tia) có bốn chim Lạc bay vòng, Trưng Trắc đỏ chim vàng, Trưng Nhị vàng chim đỏ; nữ tướng vòng búp lá nhạt theo màu áo, nhỏ hơn. Bãi chiến xoay mỗi kiểu theo tốc độ riêng (`userData.halo`, `spinHalo` ở `battleView.ts`). `node scripts/chup-nhan-vat.mjs hao` chụp đủ các kiểu.
  - Tướng có xương, đứng thở nhẹ mỗi người một nhịp.
- Cờ hai bên sân đứng ở sau, cạnh đôi voi đá (cấp 5; cấp 8 yên gấm vàng); trống đồng trên giá cạnh hai lầu trống ở hai góc trước (cấp 6). Lạc hầu và lính gác đứng hai bên lối trong cổng. Ngày Tết cây nêu đứng góc trước bên trái, dây cờ căng tới hai cột cờ, mâm bánh bày trước bệ ngai.
- Điện xoay thì cả sân xoay theo: tướng, cột đá thề, cảnh Tết, người trinh sát ra từ cổng.

## Kinh đô theo đời (chủ dự án chọn trong bản rà soát, đã làm)

Bản rà soát `docs/de-xuat/ra-soat-du-an.md` (A4.2, phương án A, đợt 4): một kinh đô đất tổ, mỗi chương một đời người giữ nó. Đổi quyết định cũ "ngai luôn là Vua Hùng". Chỉ để nhìn và gọi tên, không đổi luật, bản lưu không đổi. Luật ở `src/game/kinhDo.ts`, `kinhDo.test.ts` canh.

- **Tên kinh đô** (`kinhDoCua`): chương 1–2 Phong Châu, chương 3–4 Cổ Loa (kể cả sau khi vua xuống biển), chương 5 Mê Linh. Màn hình vào game ghi tên Điện theo kinh đô (`TomTat.kinhDo`).
- **Tên Điện** (`buildingName(b, state)` ở `ui/format.ts`, chữ ở `vi.kinhDo`): Điện Vua Hùng, Điện Cổ Loa, Điện Mê Linh, ở mọi chỗ gọi tên công trình: đầu bảng công trình, vòng nút, dòng báo (đặt, dời, xoay, nâng cấp, cất), việc và dòng xong của thợ hồ, ô cấp Điện ở thanh trên. Lời nhắc chung đời nào cũng gặp (cần nâng Điện, đã đạt số tối đa, Điện phải ở bên này sông, nâng Điện lên cấp 5 thì mở bản đồ Việt Nam) chỉ gọi là Điện; lời trong truyện chương 1, 2 vẫn gọi Điện Vua Hùng. Lời tả Điện (`buildingDesc`) theo người ngồi ngai.
- **Người ngồi ngai** (`ngaiCua`): Vua Hùng chương 1–2; An Dương Vương chương 3–4 tới khi theo Rùa Vàng xuống biển (`adv.bien`), từ đó ngai bỏ trống; chương 5 ngai bỏ trống (đất Mê Linh dưới ách nhà Hán) tới khi Trưng Trắc lên ngôi (thắng màn 36, đoạn truyện Trưng Vương). Vua Hùng ngồi sẵn trong mô hình Điện; An Dương Vương, Trưng Trắc ngồi ngai là bản tĩnh `bakeNgoiNgai` (cùng dáng ngồi với Vua Hùng), World đặt ở `ngaiCho` theo cấp và hướng Điện, chạm vào mở bảng tướng như tướng đứng chầu (An Dương Vương mở bảng của ngài, Trưng Trắc mở bảng tướng và trang bị như mọi lần chạm Hai Bà: `pickHero` ở `world.ts`). Cao Lỗ chế xong nỏ thần thì An Dương Vương ngồi ngai có nỏ nằm ngang trên đùi, bao tên thần sau lưng (`bakeNgoiNgai(..., noThan)`). An Dương Vương ngồi ngai thì cột đá thề vẫn ở chỗ đứng chầu cũ của ngài; xuống biển rồi thì ngài hiển linh đứng chầu như trước. Trưng Trắc ngồi ngai thay chỗ đứng chầu hay đài tướng doanh trại; Trưng Nhị vẫn như cũ.
- **Tượng Vua Hùng** (`coTuongVuaHung`): từ khi Vua Hùng thôi ngồi ngai, tượng đồng Vua Hùng (`bakeVuaHungTuong`: dáng ngồi của vua tô màu đồng) ngồi trên bệ đá bên phải ngai (nhìn từ cổng vào là bên trái), lư hương nhỏ trước bệ (`benTuong` ở `congTrinh/dien.ts`, `LotOpts.ngai`). Bản rà soát định đặt tượng trên thềm sau ngai, nhưng camera nhìn chéo dọc trục Điện nên chỗ sau ngai bị tựa ngai và người ngồi ngai che, ở hiên Chính Điện thì mái che; bên ngai thì thấy trọn. Chủ dự án đã duyệt đặt tượng bên ngai (02/12). Chụp: `node scripts/chup-cong-trinh.mjs ngai` (sân chầu cấp 3, 8, bốn kiểu ngai, thêm An Dương Vương có nỏ thần).
- **Lời truyện** theo đó: đoạn `cotDa` kể thành đắp trên đất kinh đô cũ, kinh đô gọi là Cổ Loa, An Dương Vương ngự ngai, tượng Vua Hùng thờ bên ngai; `ngocTrai` ngai để trống; `meLinh`, `trungVuong` ngai bỏ trống tới khi Trưng Vương lên ngôi; lời mở màn 35 gọi thành Cổ Loa là nơi quân Hán đóng giữ.

## Phù sa: cống đê (chủ dự án chọn, đã làm)

Ở game khác, thiên tai chỉ có hại: chặn được thì chặn, không thì sửa. Ở đây lũ vừa là giặc vừa là lộc, như nghề lúa nước ven sông Hồng thật: đê chặn lũ, nhưng mở cống cho nước chở phù sa vào ruộng thì lúa tốt.

Chủ dự án đã chốt ba điều:

1. Phù sa giữ **tới hết mùa lũ sau**, như phúc lành Tết giữ tới Tết sau.
2. Chỉ nước vào **qua cống đang mở** mới bồi phù sa. Nước tràn qua đê vỡ, cống vỡ hay tràn bờ thì ruộng vẫn **hư như cũ**.
3. **Đóng, mở cống được cả giữa mùa lũ.**

### Cống đê

- Móng 1×1, một cấp, có từ chương 2 như đê. Tối đa 2 cái, Điện 9–10 được 3. Giá 200 đất đá, 120 gỗ, 60 vỏ ốc. Máu 1500, bằng kè đá.
- Dựng trên ô trống, hay chạm vào một đoạn đê để thay đoạn ấy (như cổng thành thay lũy), không hoàn của đoạn đê. Không dựng lên lũy, thành.
- Mới dựng thì **đóng**: chặn nước như kè đá (cao 3 bậc). **Mở** thì không chặn nước. Cống vỡ thì như đê vỡ.
- Giặc coi cống như kè đá: không nhắm đánh, giá ô 40 trên đường đi, chắn đường thì phá. Lũ không làm hư cống. Không đắp nền được.
- Áp mẫu có đê (Đê bao, Cổ Loa, Cổ Loa giữ sông): cống đứng vào chỗ đê của mẫu, vẫn là cống, vẫn đóng mở như cũ.

### Nước êm và nước dữ

- **Nước dữ** là những ô vẫn ngập khi mọi cống còn nguyên đều đóng (tràn bờ, qua đê vỡ, cống vỡ). **Nước êm** là phần chỉ ngập vì có cống đang mở.
- Ruộng lúa, ruộng nếp: có ô nào dính nước dữ thì hư như cũ. Chỉ dính nước êm, mực nước cao hơn nền ruộng, thì không hư mà **được bồi phù sa** trong mùa lũ này.
- Công trình khác trong vùng nước êm vẫn hư theo sức chịu như lũ thường (nhà sàn, kho, Điện chịu được 1 bậc). Đó là cái giá phải trả: chỗ nước vào chỉ nên có ruộng.
- Đóng cống giữa trận thì nước sau cống rút ngay ở bước sau; ruộng đã được bồi trước đó vẫn tính là được bồi.
- **Giữ được mùa lũ** vẫn tính khi chỉ có ruộng được bồi (ruộng được bồi không phải công trình bị ngập).

### Phù sa

- Hết mỗi mùa lũ: ruộng được bồi trong mùa này (mà không hư) có phù sa, ruộng khác mất phù sa. Trận yêu tinh, quân Triệu, quân Hán xen giữa hai mùa lũ không đụng tới phù sa.
- Ruộng có phù sa làm ra thêm **40%** (gạo của ruộng lúa, nếp của ruộng nếp), cộng chung với đặc sản đất, đền, phúc lành.
- Nâng cấp vẫn giữ phù sa; dời ruộng đi chỗ khác thì mất.
- Hình: mặt nước ruộng có phù sa đổi sang màu nâu đục; nước êm trong trận lũ màu đất phù sa vàng nâu, khác nước lũ.

### Giao diện

- Bảng cống: đang đóng hay mở; khi mở thì xem trước mùa lũ tới (bậc, số ruộng được bồi, số công trình sẽ ngập); nút Mở cống / Đóng cống, Dỡ cống. Xem bảng cống thì cảnh tô vàng ô nước êm, tô xanh ô nước dữ.
- Trinh sát báo lũ mà có cống mở thì dòng tin nhắc số ruộng được bồi, số công trình sẽ ngập (còn kịp đóng).
- Bảng ruộng có phù sa có dòng "Làm ra thêm 40% tới hết mùa lũ sau". Bảng kết quả trận lũ có dòng "Phù sa bồi N ruộng".
- Lạc hầu gợi ý một lần khi vào chương 2 (cống đê mở khóa cùng đê).
- Không nâng bản lưu: `Building.mo` (cống mở), `Building.boi` (ruộng có phù sa), `Battle.boi`, `RaidResult.boi` đều tùy chọn (bản lưu 24).
- Người chơi mô phỏng không dựng đê, không gặp lũ, nên nhịp tiến trình và sổ kinh tế không đổi. `phuSa.test.ts` canh luật.

## Đền Rồng Tiên (chủ dự án yêu cầu, đã làm)

Chủ dự án yêu cầu thêm một công trình lớn: đền thờ Lạc Long Quân và Âu Cơ. Chủ dự án chọn tên, cỡ, lúc mở, tác dụng, dáng và có thêm nhiệm vụ; các số còn lại tự chọn, chủ dự án có thể đổi.

**Chủ dự án đã chọn**

- **Tên** Đền Rồng Tiên (con Rồng cháu Tiên), mã `denRongTien`; lời tả ghi rõ thờ Lạc Long Quân và Âu Cơ, tổ tiên các vua Hùng.
- **Móng 8×8** như Hồ Kim Quy.
- **Mở ở Điện cấp 10**, tức chỉ có ở chương 5. Mốc mở mới `chuong5` (`inChapter5`) để bảng Xây dựng chỉ hiện đền từ chương 5; chưa sang chương 5 thì báo "Mở ở chương 5: Hai Bà Trưng", sang rồi mà Điện chưa cấp 10 thì báo thiếu cấp Điện.
- **Tác dụng "Rồng biển, Tiên núi"**, như truyện năm mươi con theo cha xuống biển, năm mươi con theo mẹ lên núi: đền còn nguyên thì của từ nước (vỏ ốc, cá làng chài, cá biển) và của từ núi (đất đá, sắt, gỗ) làm ra thêm **20%** (`RONG_TIEN_BONUS`, `RONG_TIEN_RES` ở `defs.ts`; `rongTienBonus` ở `game.ts`, cộng trong `productionPerMinute` và `fishPerMinute`). Gạo không thêm. Cộng dồn với Đền Phù Đổng và phúc lành Đất (vỏ ốc gấp 1 + 0,1 + 0,2 khi có cả hai đền). Đền hư thì thôi, sửa xong lại có; tính liền mỗi lúc như Đền Phù Đổng.
- **Dáng "một đền, hai nửa"** (bản vẽ ở `docs/bo-cuc-cong-trinh.md`).
- **Thêm nhiệm vụ 62**: dựng Đền Rồng Tiên, nối sau nhiệm vụ Đền Hát Môn. Bản lưu đã xong hết nhiệm vụ cũ cũng thấy nhiệm vụ mới. Lạc hầu còn gợi ý một lần khi Điện lên cấp 10 (`NEW_HINTS`).

**Tự chọn, chủ dự án có thể đổi**

- Dựng một lần, một cấp, không dỡ được, như các đền. Giá 7000 gạo, 7000 vỏ ốc, 8000 đất đá, 1800 sắt, 2000 gỗ (Đền Hát Môn 5000×3 và 1400 sắt; kho Điện 10 chứa 60 nghìn). Máu 1300, giặc nhắm phá được. Dựng 30 phút (`XAY_RIENG`; Đền Hát Môn 25 phút).
- Chịu nước ngập một bậc như các đền.
- Thưởng nhiệm vụ 62: 4500 đất đá, 1400 sắt (nhiệm vụ Đền Hát Môn 3500 đất đá, 1100 sắt).
- **Mẫu kinh đô**: mẫu Cổ Loa giữ sông chừa chỗ đền từ Điện 10, ngay sau chỗ Hồ Kim Quy, đối xứng với hồ qua đường chéo (số thứ ba của `Job` ở `mau.ts`); các công trình khác của mẫu vẫn đủ chỗ. Ba mẫu kia không có chỗ đền: áp thì đền đứng yên nếu không vướng, vướng thì dời ra chỗ trống gần nhất.
- Người chơi mô phỏng không dựng đền, nên nhịp lên Điện và sổ thu chi giữ nguyên.
- Không nâng bản lưu: loại công trình, mốc mở, gợi ý mới không thêm trường vào state; nhiệm vụ nối vào cuối danh sách.
- **Dáng** (`src/render/congTrinh/denRongTien.ts`):
  - Đền chính lùi về sau giữa móng, mái cong hai tầng lợp ngói viền đồng, chim Lạc hai đầu nóc; lan can đá có đầu rồng ở bậc lên thềm.
  - Trước thềm, mỗi bên một tượng trên bệ đá (`bakeLacLongQuan`, `bakeAuCo` ở `heroes.ts`):
    - Lạc Long Quân bên hồ: miện lá vàng bảy lá có sừng rồng và ngọc rồng (như tướng Lạc Long Quân), giáp vảy rồng xanh, gươm đồng.
    - Âu Cơ bên núi: áo hồng, áo choàng lông chim trắng, búp lá vàng lòng hồng phấn, chắp tay.
  - Lư hương đồng trước thềm; bọc trăm trứng bằng đá trong chậu hoa sen giữa sân.
  - Nửa trái là hồ có rồng xanh uốn ba khúc nhô khỏi mặt nước, đầu ngẩng giỡn ngọc; nửa phải là ba ngọn núi, chim tiên trắng dang cánh trên đỉnh cao nhất, mây vờn, hoa dại chân núi.
  - Lối đá ra cổng hai cột chim Lạc; cờ xanh nước bên hồ, cờ vàng núi bên núi; hai trống đồng.
  - Đền hư thì không nghiêng cả móng (hồ, núi nghiêng trông sai), chỉ bốc khói trên mái đền.
- Test ở `denRongTien.test.ts`: móng, giới hạn, mốc mở, gợi ý, tác dụng có, không và hư đền, cộng dồn với Đền Phù Đổng, nhiệm vụ 62, lũ, mẫu kinh đô.

## Kế hoạch: Đấu thành (chủ dự án đã duyệt, đang làm)

Chủ dự án yêu cầu lập phương án PvP giữa các người chơi: **cử quân đánh thành người khác, cướp tài nguyên, giống các game cùng thể loại** (học cơ chế như Clash of Clans; luật chơi và hình ảnh vẫn là của riêng game này). Như các kế hoạch trước, sau khi duyệt cho chỉnh số ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

**Hiện trạng** (khảo sát code):
- Game chỉ có một người chơi, đăng tĩnh lên GitHub Pages, không có server, không gọi mạng. Mã lưu chỉ để sao lưu và chuyển máy.
- Mọi trận hiện nay là người chơi giữ kinh đô trước giặc máy (`raid`) hoặc đánh ngoài bãi (`field`). Trong trận giữ kinh đô, giặc là phe `giac`: tự tìm đường (`findPath` trên `costGrid`, tường và cổng tốn đường), nhắm kho rồi Điện (`chooseTarget`), phá công trình chắn lối, cướp của khi phá kho hay Điện (`LOOT_FRACTION`). Tháp, lầu nỏ, ụ nỏ, cổng thành, bẫy chông chỉ bắn phe `giac` (`stepDefenses`); lính giữ kinh đô phe `ta` ra từ doanh trại (`guardPlan`) và tìm đường tới giặc gần nhất (`stepGuard`, qua cầu chứ không lội sông).
- Trận đánh gần như tất định: số ngẫu nhiên có hạt giống (`rng`), luật không dùng `Math.random`. Nhưng vòng chơi chạy cả bước lẻ theo khung hình (`dt = min(BATTLE_STEP, left)`), kỹ năng áp giữa hai khung hình, và có 31 chỗ dùng `Math.hypot`, ba chỗ dùng `Math.sin`, `Math.cos` để đặt lính mới sinh (kết quả có thể lệch chút ít giữa Safari và Chrome). `Fighter.face` (dùng `atan2`) chỉ để vẽ, luật không đọc.

### Đã chốt

1. **Có server miễn phí.** Đánh bất đồng bộ: kinh đô người kia là một bản chụp, người giữ thành không điều khiển, có thể đang tắt máy.
2. **Cướp của thật.** Thắng thì người tấn công lấy của trong kho người giữ thành.
3. **Tự bật Đấu thành.** Mở khi Điện đủ cấp. Người chơi bấm Tham gia (đặt tên) thì mới đánh được người khác và bị người khác đánh. Ai không bật thì vẫn chơi một mình như cũ, không cần mạng.
4. **Mức mất vừa phải.** Mỗi trận bị lấy tối đa 20% của trong kho, trừ phần giữ an toàn. Bị đánh xong được khiên 8 giờ. Công trình và lính của người giữ thành không hư hại thật, chỉ mất của.
5. **Đăng nhập ẩn danh** khi bấm Tham gia, không hỏi email. Muốn chuyển máy mà giữ được thành thì gắn tài khoản Google.

### Đề xuất (chủ dự án duyệt nguyên)

1. **Điều quân như phó bản.** Trước trận chọn quân (tối đa `FIELD_CAP` chỗ theo cấp Điện, 38 chỗ từ Điện 5) và hướng tràn vào (bìa rừng phía bắc hay phía tây). Quân tự tìm đường phá công trình như giặc hiện nay. Trong trận chỉ bấm kỹ năng tướng, Trống trận và nút Rút quân. Lính người tấn công tử trận thì mất thật, như phó bản.
2. **Ba sao trong 3 phút.** Phá ≥50% công trình được 1 sao, phá Điện thêm 1 sao, phá hết được 3 sao; có ghi phần trăm phá hủy. Đường đi, đồ trang trí, cầu không tính.
3. **Mở ở Điện cấp 5.**
4. **Phần giữ an toàn**: 25% sức chứa kho (`STORAGE_CAP`) mỗi loại của. Mỗi loại cướp được tối đa 20% × (của đang có − phần giữ an toàn); lấy được bao nhiêu trong mức ấy thì tính 50% theo số kho bị phá (không có kho thì phần này tính theo phần trăm phá), 30% nếu phá Điện, 20% theo phần trăm phá hủy. Đánh người kém cấp Điện hơn mình thì mỗi cấp chênh lệch giảm một nửa. Kho người tấn công đầy thì phần thừa bỏ phí.
5. **Chiến công** để ghép trận và xếp hạng: thắng (từ 1 sao) được 10–40 chiến công tùy chênh lệch, người giữ thành mất bấy nhiêu; 0 sao thì ngược lại. Không xuống dưới 0.
6. **Ghép trận**: không phải mình, đã hết khiên, không có ai đang đánh, Điện chênh ±1 (thiếu người thì nới ra ±2), mình chưa đánh người ấy trong 12 giờ, chiến công gần nhau. Được bấm Tìm khác.
7. **Đi đánh người khác thì mất khiên** của mình.
8. **Bản chụp kinh đô** mang công trình bờ bên này, lính giữ kinh đô theo bố trí hiện tại (tính sẵn ở máy người giữ thành, vì phụ thuộc mốc truyện), tướng giữ thành, Đền, binh khí, huân công, độ cao ô đất, khoảnh đã mở, của trong kho. Bản chụp tự tải lên khi kinh đô đổi, tối đa 10 phút một lần.
9. **Kinh đô máy** (dựng từ người chơi mô phỏng `moPhong.ts`) để đánh khi chưa đủ người chơi, không cướp của thật, chỉ được chiến công ít.
10. Trận Đấu thành hai bên cùng là lính ta, nên **vẽ vòng dưới chân** để phân biệt: màu đồng cho bên tấn công, đỏ son cho bên giữ thành. Thế khắc giữa lính với lính theo tam giác sẵn có: giáo khắc voi, cung khắc giáo, voi khắc cung và nỏ, nỏ khắc voi.

### Server

- **Supabase gói miễn phí**: Postgres, phân quyền theo dòng (RLS), đăng nhập ẩn danh, gắn Google, Edge Function chạy Deno/V8 với 2 giây CPU mỗi lần gọi. Cloudflare Workers miễn phí chỉ cho 10 ms CPU, không đủ đánh lại một trận; Firebase Functions phải lên gói trả tiền.
- Gói miễn phí tạm dừng dự án sau 7 ngày không ai vào: một workflow GitHub chạy định kỳ 3 ngày một lần gọi server để giữ máy chủ thức.
- **Server là trọng tài.** Máy khách chỉ gửi đầu vào (quân, hướng, kỹ năng bấm ở bước nào). Server tự đánh lại trận bằng chính luật `src/game` (đóng gói thành một tệp cho Edge Function) để tính sao, của cướp, chiến công. Kết quả server là kết quả cuối. Bản game và bản luật trên server mang cùng một mã băm; lệch thì server báo người chơi cập nhật game.
- **Bảng**: người chơi (tên, chiến công, cấp Điện, hạn khiên, khóa đang bị đánh), bản chụp kinh đô, trận đánh (hạt giống, quân, đầu vào, sao, của cướp, quân mất). Máy khách chỉ đọc trận mình đánh hay mình bị đánh; mọi lệnh ghi đi qua Edge Function. Dữ liệu quá 30 ngày tự xóa.
- **Hai người không cùng đánh một thành**: bắt đầu trận thì khóa người giữ thành 4 phút. Thoát giữa trận thì server tự đóng trận với đầu vào đã có, nên không giữ được quân.
- **Mở game** thì hỏi server các trận mình bị đánh: mỗi loại của trừ min(của bị cướp, của đang có), rồi mở bảng Bị đánh. Mất mạng thì chỉ báo một dòng, game vẫn chơi một mình bình thường. Thư viện mạng chỉ tải khi mở bảng Đấu thành.

### Chống gian lận (vừa sức một game làm cho vui)

- Của cướp và chiến công chỉ do server tính khi đánh lại trận.
- Bản chụp phải hợp lý: số mỗi loại công trình không quá giới hạn, cấp không quá cấp Điện cho phép, không chồng nhau, đúng một Điện, quân giữ thành không quá `GUARD_CAP`, binh khí và huân công không quá bậc tối đa, của không quá sức chứa kho. Quân mang đi đánh không quá quân trong bản chụp của chính người tấn công.
- Giới hạn số lần gọi (tìm đối thủ 30 lần một giờ, đánh 10 lần một giờ). Tên 2–16 chữ, lọc từ tục.
- Người chơi vẫn sửa được bản lưu của chính mình; việc ấy chỉ ảnh hưởng chính họ, còn mức trần của bị cướp và khiên bảo vệ người khác.

### Thứ tự làm

1. **PR 0: tài liệu** (đã duyệt): mục này.
2. **PR 1: trận đánh tất định** (đã làm), không đổi luật chơi:
   - Trận chỉ dùng căn bậc hai và bốn phép tính: `dist` thay cả 31 chỗ `Math.hypot`, `dsin`/`dcos` (đa thức Taylor tới bậc 15, lệch dưới 1e-9) thay ba chỗ `Math.sin`, `Math.cos` khi đặt lính mới sinh. `Math.atan2` chỉ ghi hướng nhìn để vẽ nên giữ.
   - Lưới chi phí tìm đường lưu sẵn theo trận, dựng lại khi công trình đổi (dựng, dỡ, dời, nâng cấp, bị phá, được sửa); mảng nháp của A* dùng lại; hàng đợi ưu tiên dời lỗ thay vì tráo cặp. Cùng đường đi như trước.
   - Trận nặng (31 quân Hán đánh kinh đô Điện 8 có vòng thành, chòi canh) chạy chừng 235 ms trên Node, trước chừng 260 ms. Hồ sơ CPU: hai phần ba thời gian là A*.
   - `tatDinh.test.ts`. Mọi test cũ giữ nguyên kết quả.
3. **PR 2: luật Đấu thành** (đã làm) trong `src/game/` (tệp mới `dauThanh.ts`). Chỗ đổi so với kế hoạch và số cuối cùng:
   - **Người đánh thành là phe `ta`** (kế hoạch cũ để phe `giac`), quân giữ thành là phe `giac`: kỹ năng, Trống trận, Rùa Vàng, Đền, binh khí, huân công, cách vẽ đã sẵn cho phe `ta`. Chỉ đổi các chỗ chọn đường đi theo vai: trong trận `pvp`, quân ta đi như giặc (tìm đường, phá công trình chắn lối, nhắm kho rồi Điện rồi công trình gần nhất); quân giữ thành đi như lính giữ kinh đô; chòi canh, lầu nỏ, cổng, ụ nỏ, bẫy bắn quân ta; Lệnh bắn chỉ giúp lính nỏ ta, không làm lầu nỏ bên kia bắn nhanh. Không cướp của giữa trận, không rút khi hết giờ.
   - **Hai hệ số mới theo cấp Điện kinh đô bị đánh** (`DAU_THANH.hpMul`, `siege`; không có trong đề xuất, thêm khi đo): đo lần đầu thì tháp kinh đô máy Điện 8 bắn chừng 600 máu mỗi giây mà cả 38 chỗ quân mẫu chỉ có chừng 2.200 máu, và lính ta đánh công trình rất yếu (giáo 8, cung 7 mỗi đòn; cổng thành 3.000–6.000 máu), nên không tường nào phá nổi. Vì vậy trong trận Đấu thành mọi người bền hơn `hpMul` lần (như ngoài bãi bền hơn 1,6 lần), đòn quân đánh thành vào công trình mạnh gấp `siege` lần:

     | Điện | 1–5 | 6 | 7 | 8 | 9 | 10 |
     |---|---|---|---|---|---|---|
     | `hpMul` | 3 | 3 | 4 | 6 | 6 | 10 |
     | `siege` | 2 | 1 | 2,2 | 4 | 4 | 4 |

     Số không tăng đều vì mỗi cấp kinh đô máy theo một mẫu khác (Điện 6 Đê bao không có vòng thành; Điện 7 có ba vòng thành Cổ Loa; Điện 8 thêm 16 ụ nỏ). `siege` Điện 7 từ 1 lên 2,2 khi tường chắn hẳn dân gánh hàng (chủ dự án chọn): mẫu Cổ Loa có bốn cổng từ Điện 5 (cả vòng giữa) và cặp kho ngoài vòng ngoài, quân đánh tìm đường qua cổng mà kẹt lâu ở cổng, đủ quân còn 0 sao; ×2,2 thì đủ quân 1,33 sao, nửa quân 0 (trước đó 1,17 và 0,33).
   - **Chuẩn cân bằng**: trận rung theo chỗ đứng ban đầu và phía tràn vào (bắc, tây cho kết quả khác nhau dù mẫu đối xứng), nên chấm theo trung bình sáu trận (ba hạt giống, hai phía), người đánh cùng cấp Điện kinh đô máy, binh khí như kinh đô máy, không Đền, bấm như người chơi thường, có tướng của cấp ấy: đủ 38 chỗ quân mẫu trung bình 1–2 sao, nửa quân dưới nửa sao. Số đo (bắc ba hạt rồi tây ba hạt):
     - Điện 5: đủ quân 3,1,1,1,3,1 sao; nửa quân 0,0,1,1,0,0.
     - Điện 6: đủ quân 2 sao cả sáu trận; nửa quân 0.
     - Điện 7: đủ quân 1,2,2,1,1,1 sao; nửa quân 0 (đo lại khi kinh đô Cổ Loa có bốn cổng, `siege` 2,2; lần đo đầu 1 sao cả sáu trận).
     - Điện 8: đủ quân 1,2,1,2,1,2; nửa quân 0 (đo lại cùng lúc; lần đo đầu 2,1,2,2,0,1).
     - Điện 9: đủ quân 1,1,1,1,1,2; nửa quân 0.
     - Điện 10: đủ quân 1 sao cả sáu trận; **nửa quân vẫn hay được 1 sao** (1,1,1,0,0,1): Hai Bà hai tướng máu nhân 10 gần như không ngã, nên quân ít quân nhiều không khác mấy. Giới hạn hệ số máu của tướng thì đủ quân cũng thua hết, nên để vậy, chờ chủ dự án chơi thử.
     `dauThanh.test.ts` canh Điện 5, 7, 8.
   - **Kinh đô máy** (`botSnapshot`): chỗ công trình chụp cố định từ mẫu kinh đô của cấp ấy (Điện 5 Phong Châu, 6 Đê bao, 7 Cổ Loa, 8–10 Cổ Loa giữ sông; `kinhDoMay.ts`, sửa mẫu không đổi kinh đô máy), mọi công trình ở cấp cao nhất Điện cho, cổng thành ở chỗ cổng của mẫu từ chương 3, ụ nỏ từ Điện 8, lính giữ thành đủ `GUARD_CAP` ở doanh trại theo tỉ lệ quân mẫu, binh khí 0, 1, 2, 2, 3, 3 bậc ở Điện 5–10, không tướng, của bằng 60% sức chứa kho.
   - **Bản chụp** (`makeSnapshot`, mã `TDVS1:`): công trình bờ bên này trừ cầu, đường, trang trí, luôn còn nguyên; lính giữ thành tính sẵn từ bố trí giữ kinh đô (bỏ phần đóng đồn biên bên kia sông; từ bản lưu 26 là danh sách giữ kinh đô của một doanh trại, nữ tướng ở trại cộng cho đúng binh chủng của mình), vào trận thì rải trong khuôn viên doanh trại, không ra từ cổng gần quân đánh như khi giữ kinh đô (thử ra ở cổng thì lính giữ thành gặp quân đánh trước khi tháp kịp đỡ: kinh đô máy Điện 5, nửa quân được trung bình 1,7 sao, quá chuẩn dưới nửa sao); tướng giữ thành (kể cả đang nghỉ) đứng trước Điện, không dùng kỹ năng. Kiểm bản chụp sửa tay (`validateSnapshot`) như đã định.
   - **Của cướp**: theo đúng công thức đã duyệt. Quân đánh thành nhắm kho trước, nên phá được kho mà 0 sao vẫn cướp được phần kho (như thể loại).
   - **Bản lưu không đổi**: đánh thử không lưu gì; `GameState.dauThanh` (tên, chiến công, khiên, trận bị đánh đã trừ) để PR 5 làm cùng nối mạng (PR 5 làm thành trường tùy chọn, không lên phiên bản lưu).
   - Đang đánh thử thì đồng hồ giặc đứng lại (`tick(state, ms, busy)`), như khi đang đánh phó bản.
   - **Bậc lên thành** (có sau khi làm PR 1–3): kinh đô bị đánh có bậc lên thành thì cung thủ, lính nỏ giữ thành cũng lên mặt thành bắn xuống như khi giữ kinh đô, mỗi người một ô; Trống trận của người đánh không làm họ leo nhanh. Quân đánh thành không lên mặt thành. Kinh đô máy theo mẫu kinh đô nên chưa có bậc.
4. **PR 3: đánh thử ngoài mạng** (đã làm):
   - Nút **Đấu thành** ở cột nút bên phải màn hình chính (dưới dải tài nguyên, cột ra trận cùng Phó bản, Dã ngoại, Lôi đài, Việt Nam; hiện từ Điện 5 khi có doanh trại, `dauThanhMo`: đợt 8 của bản rà soát, trước hiện ngay khi có doanh trại, bản lưu đã có nút thì giữ, `moCu.ts`) mở thẳng bảng Đấu thành: bản đồ thu nhỏ kinh đô chọn đánh (bên trái hay trên), chọn kinh đô (của mình, hay kinh đô máy kém một cấp, cùng cấp, hơn một cấp Điện, từ Điện 5), của cướp được nhiều nhất, luật ba sao, hướng tràn vào (bắc, tây); bước sau chọn quân (không quá số chỗ một trận phó bản), ghi tướng đi cùng. Chưa đủ Điện 5, chưa có doanh trại, đang có giặc thì ghi lý do.
   - Bấm Đánh: cảnh đổi sang kinh đô bị đánh (dựng từ bản chụp), camera lướt tới bìa rừng phía tràn vào. Thanh trận như ngoài bãi: tên kinh đô, phần trăm phá, sao, giây còn lại, nút kỹ năng, Trống trận, Rút quân. Lần bấm ghi theo bước, áp ở đầu bước trận kế tiếp.
   - Vòng màu dưới chân để biết phe (hai bên cùng là lính ta): đồng nhạt cho quân đánh thành, đỏ son cho quân giữ thành.
   - Bảng kết quả: sao, phần trăm phá, phá được Điện chưa, quân ngã, của cướp được nếu đánh thật; nút Đánh lại, Về kinh đô. Đánh thử nên **quân ngã không mất, kho không thêm gì, không tính chiến công** (đề xuất 1 "lính tử trận mất thật" áp khi đánh thật ở PR 5). Về kinh đô thì cảnh và camera về như trước trận.
   - Trong lúc đánh: kinh tế của mình vẫn chạy, giặc không tới, chạm cảnh không chọn công trình.
   - Chụp thử: `node scripts/chup.mjs dau-thanh`, `dau-thanh-quan`, `dau-thanh-tran`, `dau-thanh-giu`, `dau-thanh-ket-qua`; `window.__debug.dauThanh(target, side, secs)`, `dauPanel(army)`, `dauFinish()`, `dauBattle()`.
5. **PR 4: server** (đã làm). Chỗ đổi so với kế hoạch và số cuối cùng:
   - **Luật cho server** ở `src/game/mayChu.ts`: các hàm thuần, vào ra đều là JSON, bản chụp đi dưới dạng mã `TDVS1:` (`kiemTen`, `nhanBanChup`, `kinhDoMay`, `quanDanh`, `danhLai`, `chonDoiThu`; `mayChu.test.ts` canh). `node scripts/luat.mjs` đóng gói tệp ấy cùng mọi luật nó dùng (chỉ `src/game/` và `fflate`, chừng 210 KB) bằng rolldown của Vite thành `supabase/functions/dau-thanh/luat.js` (không vào git, kiểu viết tay ở `luat.d.ts`). Mã băm luật `LUAT_MA` là băm của phần đóng gói; PR 5 cho `vite.config.ts` gọi cùng hàm `dongGoiLuat` để bản game mang cùng mã.
   - **Bản chụp thêm `troops`** (quân người chơi có, không doanh trại thì 0): máy chủ kiểm quân mang đi đánh không quá chừng này. `validateSnapshot` kiểm thêm lính giữ thành không nhiều hơn quân có, quân không quá sức chứa doanh trại nhân `DOANH_MAX`. Bản chụp vẫn `v: 1` vì chưa lưu ở đâu.
   - **Quân đánh thành máy chủ dựng** (`quanDanh`): quân người chơi chọn (không quá `troops`, không quá `FIELD_CAP`), hướng, hạt giống máy chủ bốc; tướng, Đền, binh khí, huân công lấy từ bản chụp của chính người đánh (tướng như tướng giữ thành, kể cả đang nghỉ). Máy khách đánh bằng đúng quân máy chủ trả về.
   - **Kinh đô máy** (đề xuất 9): khi không ai hợp ghép trận thì gặp kinh đô máy cùng cấp Điện (`kinhDoMay`, như `botSnapshot`). Không cướp của thật, chiến công được hay mất `trophyBase × botTrophy` = 5, không mất khiên, không khóa ai.
   - **Edge Function `dau-thanh`** (`supabase/functions/dau-thanh/`): một hàm, máy khách gửi POST JSON `{ hanh, luat }` với `hanh` là `ping` (không cần đăng nhập; dọn dữ liệu cũ), `thamGia`, `banChup`, `toi` (hồ sơ, 50 trận bị đánh, 20 trận đã đánh), `tim`, `danh`, `xong`, `roi` (rời Đấu thành). Mã luật lệch thì trả `capNhat`. Hàm kết nối thẳng Postgres (`SUPABASE_DB_URL`, postgres.js 3.4.9) nên mọi lệnh ghi không qua RLS; người gọi xác thực bằng cách hỏi Supabase Auth (`/auth/v1/user`), nên `verify_jwt = false` và chạy được với cả khóa publishable lẫn khóa `anon`.
   - **Bảng** (`supabase/migrations/`): `nguoi_choi` (tên, chiến công, cấp Điện, hạn khiên, hạn khóa), `ban_chup`, `tran` (bản chụp kinh đô bị đánh, quân, lần bấm, kết quả), `luot_goi`. RLS: máy khách đăng nhập đọc được tên, chiến công mọi người và trận mình đánh hay bị đánh, không đọc được bản chụp; không ghi được gì. `don_dau_thanh()` xóa trận, bản chụp quá `keepDays` 30 ngày; pg_cron gọi mỗi ngày (migration tự bật), ping cũng gọi.
   - **Số ở `DAU_THANH`**: khóa người giữ thành `lockS` 240 giây, khiên `shieldH` 8 giờ, không đánh lại cùng người `rematchH` 12 giờ, ghép trận Điện chênh `matchDien` 1 (thiếu thì `matchDienWide` 2), chọn ngẫu nhiên trong `matchPick` 5 người chiến công gần nhất, mỗi giờ tìm `findPerH` 30 lần, đánh `attackPerH` 10 lần, tải bản chụp `snapPerH` 30 lần, tên `nameMin`–`nameMax` 2–16 chữ.
   - **Tên**: chữ cái có dấu, chữ số, khoảng trắng và `_ . - '`; lọc từ tục viết có dấu, viết tắt (`dm`, `vcl`…) và vài từ ghép (`kiemTen`). Chữ không dấu trùng mặt chữ thường ("các", "lớn") không bắt.
   - **Trận bỏ dở**: mỗi người một trận đang đánh. Quá giờ khóa mà chưa gửi `xong` thì máy chủ đóng trận với không lần bấm nào (không rút được quân), lúc người đánh bắt đầu trận mới hay lúc người giữ thành mở `toi` (mỗi lần một trận). Gửi `xong` hai lần thì lần sau trả kết quả đã ghi. Máy chủ đếm số lần thử đóng mỗi trận (`tran.lan_dong`): đánh lại quá giới hạn CPU thì hàm bị ngắt, trận nằm mãi ở "đang đánh"; quá 2 lần thì đóng như người đánh rút quân ngay (`ketQua.hong`), để trận không chặn mãi người giữ thành.
   - **Đo**: Node và Deno đánh sáu trận cố định trên kinh đô máy Điện 5–10 ra y hệt từng chữ số (`node scripts/doi-chieu-deno.mjs`). Trận nặng nhất (Điện 10 hay Điện 7 hướng tây, đủ 3 phút, có tướng, bấm kỹ năng) đánh lại chừng 0,8–1,3 giây trên máy thường. Trên Supabase thật đánh lại 1,3–1,4 giây, kết quả khớp với tự đánh lại; giới hạn là 2 giây CPU mỗi lần gọi, nên còn dư chừng một phần ba: PR 5 nên đo thêm trận của kinh đô người chơi thật, chật quá thì làm nhanh A* (hai phần ba thời gian trận). Máy chủ trả số mili giây trong `ketQua.ms`. Hàm chạy ở vùng gần người gọi; gọi từ máy GitHub ở Mỹ thì mỗi truy vấn vòng sang Singapore, cả lần gọi `xong` 4,5–6,4 giây; máy khách gửi header `x-region: ap-southeast-1` để hàm chạy cạnh cơ sở dữ liệu thì còn 2,4–3,1 giây (trận Điện 7 đủ 3 phút đánh lại 1,2 giây). Data API theo RLS: người thử thấy đúng trận của mình, đọc bản chụp bị chặn (403).
   - **Test**: `supabase/thu/dauThanh_test.ts` (Deno) chạy migration trên Postgres thường (giả phần Supabase có sẵn ở `giaSupabase.sql`) rồi đi hết các lệnh: tên, bản chụp sai, ghép trận, khóa, khiên, không đánh lại, trận bỏ dở, giới hạn lượt, kinh đô máy, RLS, rời.
   - **Triển khai** (`.github/workflows/deploy.yml`): job `build` chạy thêm đối chiếu Node và Deno, kiểm kiểu và test Edge Function trên Postgres 17; job `server` (đẩy lên `main`, hay bấm Run workflow) dùng Supabase CLI 2.122.0 đẩy migration, triển khai Edge Function rồi thử máy chủ thật (`node scripts/thu-may-chu.mjs`: ping đúng mã luật, đăng nhập ẩn danh, đánh hai trận nặng với kinh đô máy, so kết quả với tự đánh lại, rời). Job đăng GitHub Pages giờ chỉ chạy ở `main`. `.github/workflows/giu-may-chu.yml` gọi máy chủ 3 ngày một lần.
6. **PR 5: nối mạng** (đã làm). Chỗ đổi so với kế hoạch và số cuối cùng:
   - **Bảng Đấu thành hai thẻ**: ⚔️ Đấu thật (có máy chủ) và 🧪 Đánh thử (như PR 3). Bản game dựng không có biến máy chủ (`VITE_SUPABASE_URL`, `VITE_SUPABASE_KEY`; `deploy.yml` lấy từ Variables `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`) thì chỉ có Đánh thử, ghi một dòng.
   - **Tham gia**: gõ tên (kiểm ngay ở máy bằng `kiemTen`, máy chủ kiểm lại), đăng nhập ẩn danh, tải bản chụp kinh đô. Cần Điện 5. Vừa tham gia thì mọi trận máy chủ đã có của người dùng ấy coi như đã áp (đăng nhập lại người dùng cũ sau khi bấm Chơi lại thì không áp trận của kinh đô cũ vào kinh đô mới).
   - **Hồ sơ** (thẻ Đấu thật sau khi tham gia): tên, chiến công, khiên còn bao lâu, nút Tìm đối thủ, 6 trận gần đây (mình đánh, mình bị đánh: sao, phần trăm, chiến công), nút Rời Đấu thành (bấm hai lần; máy chủ xóa tên, chiến công, bản chụp; bản lưu bỏ phần Đấu thành).
   - **Tìm đối thủ**: thẻ đối thủ (tên hay "Kinh đô máy Điện N", chiến công, số lính giữ thành, tháp), bản đồ thu nhỏ bên trái, của cướp được nhiều nhất, hướng tràn vào; Tìm khác (máy chủ bỏ qua người vừa gặp), Chọn quân rồi Đánh. Đang có giặc, đang đánh phó bản, chưa có doanh trại thì không tìm, không đánh được (như đánh thử).
   - **Đánh thật**: máy khách gửi kèm bản chụp mới lúc bấm Đánh (máy chủ dựng quân đánh theo quân có lúc này; thêm `banChup` vào lệnh `danh`), đánh bằng đúng quân và bản chụp máy chủ trả. Đánh người chơi thì mất khiên ngay. Trận xong (hết giờ, hết quân, Rút quân) thì gửi các lần bấm (tối đa `PVP_MAX_INPUTS` 600, máy khách cũng không ghi quá), bảng kết quả chờ máy chủ đánh lại rồi ghi kết quả của máy chủ: sao, phần trăm, quân mất thật, của cướp được thật (kho đầy thì phần thừa bỏ phí), chiến công; nút Đánh tiếp, Về kinh đô. Gửi không được thì ghi lý do, nút Gửi lại.
   - **Trận đánh dở**: bắt đầu trận thì bản lưu ghi trận đang đánh (`dauThanh.dangDanh`), trận xong thì ghi các lần bấm. Thoát giữa trận, mất mạng lúc gửi thì lần đồng bộ sau gửi các lần bấm đã có (thoát giữa trận thì không có lần bấm nào: không giữ được quân), rồi nhận kết quả như trận cũ. Ẩn tab thì trận dừng mà khóa máy chủ vẫn chạy: quá 240 giây thì máy chủ có thể đã đóng trận không lần bấm nào; kết quả máy chủ vẫn là kết quả cuối.
   - **Đồng bộ** lúc mở game, mười phút một lần khi đang mở (và khi quay lại tab sau mười phút, khi mở thẻ Đấu thật): gửi lại trận đánh dở, hỏi hồ sơ và các trận (`toi`), trừ của các trận bị đánh chưa trừ (mỗi loại min(của bị cướp, của đang có)), nhận kết quả các trận mình đánh chưa nhận, rồi tải bản chụp (mười phút một lần). Có trận bị đánh thì hiện bảng **Kinh đô bị đánh** (người đánh, Điện, sao, phần trăm, chiến công, của mất; khiên còn bao lâu) kèm các trận đánh dở vừa nhận; đang đánh hay đang mở bảng khác thì chờ. Mất mạng thì chỉ báo một dòng (một lần mỗi lần mở game). Máy chủ báo chưa tham gia hay phiên mất thì bản lưu bỏ phần Đấu thành, thẻ hiện Tham gia.
   - **Bản lưu không lên phiên bản**: `GameState.dauThanh` là trường tùy chọn (`dauThat.ts`: id người dùng, tên, chiến công, khiên, 100 trận bị đánh đã trừ `daTru`, 50 trận đã nhận `daNhan`, trận đang đánh), sai dạng thì bỏ riêng phần ấy. Phiên đăng nhập cất ở localStorage của máy (`tdvl-dau-thanh-phien`), không vào bản lưu: mã lưu chép sang máy khác thì máy ấy chưa tham gia (thẻ ghi rõ), tham gia ở đó là người chơi mới. Chuyển máy mà giữ kinh đô: PR 6 (gắn Google, tải bản lưu trên mây về).
   - **Của vượt sức chứa**: game cho của trong kho vượt sức chứa (thưởng nhiệm vụ, hoàn của khi hủy việc xây, dỡ kho), mà máy chủ từ chối bản chụp có của quá sức chứa, nên bản chụp chỉ chụp của tới sức chứa (phần vượt không ai cướp được), sức chứa tính theo công trình bờ bên này như máy chủ tính lại (kho bên kia sông không vào bản chụp). `dauThanh.test.ts` cho người chơi mô phỏng chơi từ Điện 5 tới Điện 10, mỗi 5 phút chơi kiểm bản chụp hợp luật, cả khi đẩy của lên quá sức chứa.
   - **Máy chủ trừ kho bản chụp**: bị cướp thì kho trong bản chụp mới nhất của người giữ thành trừ đi của bị cướp (`truCua`), để người đánh sau (hết khiên mà người giữ thành chưa mở game) không cướp lại phần đã mất.
   - **Mạng** (`src/mang/`): không dùng thư viện Supabase, chỉ hai đường Auth (đăng ký ẩn danh, làm mới phiên) và một đường hàm, gửi `x-region: ap-southeast-1` (máy chủ cho phép header này qua CORS). Phần gọi mạng (chừng 3 KB) chỉ nạp khi mở bảng Đấu thành hay khi mở game đã tham gia. Bản game mang mã luật `LUAT_MA` như máy chủ: `vite.config.ts` gọi `dongGoiLuat` của `scripts/luat.mjs` (`__LUAT_MA__`); `deploy.yml` đăng game sau job `server` để bản game mới gặp máy chủ mới (máy chủ hỏng thì vẫn đăng: chơi một mình không cần máy chủ, Đấu thật báo tải lại trang khi mã lệch).
   - **Kiểm**: `dauThat.test.ts` (trừ của, nhận kết quả, mỗi trận một lần, bản lưu); test Deno thêm bản chụp gửi kèm `danh`, trừ kho bản chụp, CORS `x-region`; `node scripts/doi-chieu-trinh-duyet.mjs [webkit] [chromium] [firefox]` đánh sáu trận cố định trong trình duyệt, so với Node (GitHub Actions chạy WebKit); `scripts/thu-may-chu.mjs` thêm kiểm CORS hàm và Auth, gửi kèm bản chụp, một trận giữa hai người thử (khóa, khiên, cướp của). Đã chạy cả luồng trên Chromium với Supabase giả ở máy: tham gia, tìm, đánh, kết quả, bị đánh, đồng bộ lại không trừ hai lần, tải lại trang vẫn tham gia, rời.
   - **Đo**: WebKit 26.6 (Safari) và Chromium đánh sáu trận cố định ra y hệt Node (WebKit chừng 3,9 giây cả sáu trận, Node 4,1 giây). Máy chủ thật: CORS cho hàm và Auth qua; trận giữa hai người thử (Điện 7, đủ 3 phút) 2 sao, cướp hơn 18 nghìn, máy chủ đánh lại 1,1 giây, khớp với tự đánh lại, người giữ thành có khiên; cả lần gọi `xong` từ máy GitHub ở Mỹ 3–7,7 giây. Còn nên đo trận của kinh đô người chơi thật (giới hạn 2 giây CPU) khi có người chơi.
   - **Bước WebKit trong CI** (`deploy.yml`): cài WebKit (cần thư viện hệ thống qua apt) giới hạn 6 phút, tách khỏi bước so trận. Trên PR, không cài được là hỏng: chưa thử trên WebKit thì chưa gộp. Khi đẩy lên `main` hay Run workflow, không cài được thì chỉ cảnh báo, bỏ bước so trận rồi vẫn triển khai máy chủ và đăng game, vì mã đã qua bước này ở PR. Cài được mà trận lệch thì ở đâu cũng hỏng. Lý do: sau PR #93, máy CI của GitHub không phân giải được tên máy chủ gói Ubuntu, apt chờ từng gói trong 185 gói và lần chạy trên `main` treo hai lần, game không được đăng. Job `build` cũng có giới hạn 25 phút.
   - **Sửa sau PR 5: máy chủ hết CPU**. Lần chạy trên `main` sau khi gộp bản sửa bản chụp, `xong` của trận Điện 7 đủ 3 phút bị Supabase ngắt (`546 WORKER_RESOURCE_LIMIT`). Giới hạn 2 giây CPU tính dồn theo máy chạy hàm (isolate), không theo từng lần gọi: một máy chạy hàm nhận nhiều lần gọi, dùng quá nửa (1 giây) thì thôi nhận lần mới, quá 2 giây thì bị ngắt giữa chừng. Vậy mỗi lần đánh lại phải dưới 1 giây mới chắc, mà trận nặng mất 1,2–1,4 giây. Sửa ở `battle.ts`, luật không đổi, sáu trận cố định và mười trận nặng ra y hệt từng chữ số:
     - **Mục lục công trình** (`buildingIndex`, `blockerAt`): trước đây mỗi lính mỗi bước dò cả dãy công trình hai lần (tìm đích theo id, tìm vật chắn ở ô sắp bước tới), chiếm quá nửa thời gian trận. Nay tra theo id và theo ô; mục lục dựng lại khi dãy công trình đổi (`buildingsKey`), mỗi bước kiểm một lần.
     - **Đường lưu sẵn** (`CostEntry.paths`): dãy công trình chưa đổi thì cùng ô xuất phát, cùng đích ra đúng đường đã tìm, khỏi chạy A* lại (lính đứng phá một đoạn thành cứ 2 giây tìm đường một lần). Số lần chạy A* trong trận Điện 7 từ 1359 còn 213.
     - Trận Điện 7 hướng tây đủ 3 phút: 1228 ms còn 137 ms trên Node (nhanh gấp 9); trận nặng nhất trong mười trận thử còn chừng 180 ms. Trận giữ kinh đô cũng nhanh hơn (trận nặng của `tatDinh.test.ts` 309 ms còn chừng 200 ms). `tatDinh.test.ts` canh thêm: đánh lại trận Điện 7 dưới 700 ms, hỏi lại đường thì trả đúng đường đã lưu.
7. **PR 6: bảng xếp hạng, xem lại trận, gắn Google và lưu game lên mây** (đã làm).
   - **Bảng xếp hạng**: nút 🏆 trong thẻ Đấu thật. Lệnh `xepHang` trả 50 người chiến công cao nhất (`DAU_THANH.rankTop`; ngang nhau thì ai tham gia trước đứng trước), hạng của mình và tổng số người chơi; mỗi dòng có tên, chiến công, cấp Điện, không kèm id người khác. 60 lượt mỗi giờ.
   - **Xem lại trận**: nút ▶ Xem lại ở từng trận gần đây (cả trận mình đánh) và ở bảng Kinh đô bị đánh.
     - Máy chủ ghi mã luật đã đánh lại trận vào `tran.luat` lúc đóng trận. Lệnh `xemLai` trả bản chụp kinh đô bị đánh, quân đánh thành, các lần bấm và vai của mình, chỉ cho người đánh hay người giữ thành của trận ấy, và chỉ khi mã luật của trận trùng mã luật đang chạy (luật đổi thì cùng lần bấm ra trận khác: `banCu`). Trận quá 30 ngày đã bị xóa cùng dữ liệu cũ. 60 lượt mỗi giờ.
     - Máy khách dựng trận bằng `chayXemLai` (`dauThat.ts`) → `replayPvp` (`dauThanh.ts`): cùng bản chụp, quân, lần bấm (lọc bằng `cleanInputs`, chung với máy chủ) rồi cho chạy theo khung hình như trận thật; tới bước nào thì lần bấm của bước ấy tự áp. Ra y hệt trận gốc.
     - Lúc xem: thanh trên ghi "Xem lại · ai đánh ai", không có nút kỹ năng, nút ✕ để thoát, nút ⏩ đổi tốc độ ×1, ×2, ×4. Hết trận hiện bảng kết quả máy chủ đã ghi (sao, phần trăm, quân mất, của bị cướp, chiến công của mình), nút Xem lại lần nữa. Xem lại không đổi của, quân hay chiến công.
   - **Tài khoản Google** (chủ dự án chọn: đăng nhập được ngay ở màn hình vào game; ai chơi ngay thì gắn Google sau trong Cài đặt). Hiện ở ba chỗ, cùng một luật:
     - **Màn hình vào game**: dưới nút Chơi tiếp hay Bắt đầu có nút Đăng nhập Google và lời nhắc chơi ngay thì gắn Google sau trong ⚙️ Cài đặt. Đã đăng nhập thì ghi email và bản lưu trên mây. Bản trên mây khác bản ở máy này (máy mới, hay máy khác đã lưu sau) thì khối tài khoản lên trên nút vào game, có nút Tải về máy này: game mới bấm một lần, máy đã có kinh đô bấm hai lần. Tải xong thì thẻ tóm tắt, nhãn nút và kinh đô phía sau đổi theo bản vừa tải.
     - **Cài đặt**, mục ☁️ Tài khoản Google (trên phần Sao lưu, chuyển máy): chưa gắn thì nút Gắn Google; đã gắn thì bản lưu trên mây, nút ☁️ Lưu lên mây và nút Đăng xuất Google ở máy này. Có cả khi chưa tham gia Đấu thành (game mới chưa có doanh trại thì chưa mở được bảng Đấu thành).
     - **Thẻ Đấu thật**, khối Tài khoản: cùng nội dung, không có nút đăng xuất.
     - **Gắn hay đăng nhập** (`diGoogle` ở `main.ts`): máy này đã tham gia Đấu thành bằng người dùng ẩn danh thì gắn Google vào chính người dùng ấy, id giữ nguyên nên tên, chiến công, trận không đổi. Còn lại (máy mới, người chưa tham gia Đấu thành) thì đăng nhập Google: tài khoản chưa có người dùng thì Supabase lập mới, đã có thì máy này thành người dùng ấy. Sau này tham gia Đấu thành thì dùng luôn người dùng Google ấy.
     - Gắn: game hỏi Supabase Auth địa chỉ trang Google (`GET /auth/v1/user/identities/authorize?provider=google&redirect_to=…&skip_http_redirect=true`, cần bật Allow manual linking) rồi chuyển trang. Đăng nhập: chuyển thẳng tới `/auth/v1/authorize?provider=google`. Xong, Supabase trả về trang game kèm phiên mới sau dấu `#`.
     - `nhanGoogle` (`src/mang/cauHinh.ts`) chạy lúc mở trang: cất phiên, xóa phiên khỏi thanh địa chỉ. Chỉ nhận khi chính máy này vừa bấm nút Google (dấu chờ ở localStorage, hạn 15 phút), và khi gắn thì phiên mới phải là của đúng người dùng đang có: đường dẫn lạ mang sẵn phiên của người khác không đổi được tài khoản. Token của Google (`provider_token`) không được cất.
     - Trang tải lại nên kết quả hiện ngay ở màn hình vào game: đã đăng nhập (email), hay lỗi. Lỗi còn ghi ở Cài đặt và thẻ Đấu thật.
     - Tài khoản Google đã gắn với người chơi khác thì Supabase báo `identity_already_exists`: game giữ nguyên tài khoản đang có, báo lỗi và thêm nút **Đăng nhập tài khoản ấy** (máy này thành người dùng của tài khoản Google đó; chiến công Đấu thành chưa gắn Google ở máy này mất).
     - Nút Google chỉ hiện khi máy chủ đã bật Google (`GET /auth/v1/settings`), nên gộp PR trước khi chủ dự án bật cũng không sao. Game hỏi máy chủ từ lúc mở trang, song song với dựng cảnh (`hoiMay`), và chờ câu trả lời tối đa 1,2 giây rồi mới cho bấm nút vào game, để khối tài khoản không hiện ra muộn làm xô nút dưới ngón tay.
     - **Đăng xuất** (`dangXuat` ở `src/mang/mayChu.ts`): báo Supabase thu phiên của riêng máy này, bỏ phiên đã cất. Bản lưu ở máy và trên mây không đổi; Đấu thành ở máy này về lại lúc chưa tham gia cho tới khi đăng nhập lại.
   - **Lưu game lên mây** (người đã đăng nhập Google, không cần tham gia Đấu thành): bảng `luu_may` mỗi người một bản, là mã lưu `TDVL2:` như nút Chép mã lưu (người chơi mô phỏng chơi tới Điện 10: chừng 3,3 nghìn ký tự; giới hạn 200 nghìn, để dư cho kinh đô nhiều đường, tường và trận đang đánh), kèm số bản, cấp Điện, lúc lưu. Máy khách không đọc được bảng này qua Data API.
     - Game tự lưu lúc vào game và mười phút một lần (`dinhKy`: đã tham gia Đấu thành thì cùng nhịp tải bản chụp), và có nút ☁️ Lưu lên mây. Tài khoản vừa đăng nhập mà chưa có bản lưu nào thì bản ở máy này được lưu lên ngay.
     - Lệnh `luuMay` gửi kèm số bản máy này biết (`goc`; cất ở localStorage `tdvl-luu-may`, không vào bản lưu). Máy chủ đang giữ bản khác số ấy thì từ chối (`lechMay`). Game cũng tự so số bản mỗi lần hỏi máy chủ (`xetLech`). Bản trên mây khác bản ở máy này thì người chơi chọn **Tải bản trên mây về** hay **Ghi đè bằng bản ở máy này**, cả hai bấm hai lần.
     - Các trường hợp lệch: máy khác đã lưu sau; máy vừa đăng nhập vào tài khoản đã có bản lưu; vừa chơi lại từ đầu, nhập mã lưu hay mở tệp lưu (máy quên số bản đã biết, `quenMay`). Như vậy bản trên mây không bao giờ bị ghi đè lặng lẽ bằng một kinh đô khác.
     - Máy chủ không đọc mã lưu, chỉ kiểm dạng và cỡ (đây là bản lưu của chính người chơi; máy tải về tự kiểm bằng `fromCode`). 30 lượt lưu và 30 lượt tải mỗi giờ. Rời Đấu thành không xóa bản lưu trên mây.
   - **Chuyển máy**: ở máy mới bấm Đăng nhập Google ngay màn hình vào game, về lại thì bấm Tải về máy này, rồi Chơi tiếp. Tải xong, máy mới là đúng người chơi cũ. Tài khoản Google chưa có bản lưu thì game nói rõ và lưu bản ở máy này lên.
   - **Máy chủ**: migration `20261110120000_dau_thanh_pr6.sql` (cột `tran.luat`, chỉ mục xếp hạng, bảng `luu_may`); `xuLy.ts` thêm bốn lệnh; người gọi nay là `{ id, anDanh }` (ẩn danh hay đã gắn Google, theo `is_anonymous` Supabase Auth trả). Số liệu ở `DAU_THANH` (`rankTop`, `rankPerH`, `replayPerH`, `savePerH`, `saveMax`).
   - **Kiểm**: `cauHinh.test.ts` canh đọc phiên trả về (JWT có dấu, lỗi sau dấu `#` hay `?`, đường dẫn lạ, gắn nhầm người); `taiKhoan.test.ts` canh khối tài khoản ở màn hình vào game và Cài đặt (nút nào hiện ở trạng thái nào, việc nào bấm hai lần); `dauThanh.test.ts`, `dauThat.test.ts` canh trận xem lại ra y hệt trận gốc; test Deno canh bốn lệnh mới (người ngoài không xem lại được, người ẩn danh không lưu mây được, người đăng nhập Google chưa tham gia Đấu thành vẫn lưu và tải được, lệch bản, cỡ mã lưu, RLS). Cả luồng chạy trên Chromium với Supabase giả có trang Google giả: xếp hạng, xem lại từ bảng Bị đánh và từ trận gần đây; chơi ngay rồi gắn Google trong Cài đặt; máy mới đăng nhập ở màn hình vào game rồi tải bản lưu; hai máy lưu lệch nhau; đã tham gia ẩn danh thì đăng nhập là gắn; gắn trùng rồi đăng nhập thẳng vào tài khoản ấy; đăng xuất; chơi lại từ đầu không ghi đè mây. Máy chủ thật: `thu-may-chu.mjs` thêm xếp hạng, người giữ thành xem lại trận (đánh lại ra đúng kết quả đã ghi), lưu mây từ chối người ẩn danh.
   - **Chưa kiểm được**: Google thật. Phiên Claude không vào được Supabase và Google, và máy chủ chưa bật Google; khi chủ dự án làm xong mục "Chủ dự án cần tự làm trước PR 6" bên dưới thì thử trên điện thoại: đăng nhập ở màn hình vào game, gắn Google trong Cài đặt ở máy đang chơi, đăng nhập ở máy thứ hai, tải bản lưu về.
   - **Để sau**: bản lưu trên mây chưa có hạn xóa; người dùng ẩn danh bị bỏ lại khi đăng nhập thẳng vào tài khoản khác còn nằm trên máy chủ tới khi dữ liệu cũ bị dọn.

**Chủ dự án cần tự làm trước PR 4** (phiên Claude không tạo hộ được: cần tài khoản riêng, và khóa bí mật chỉ chủ dự án giữ; khóa bí mật không dán vào khung chat):
1. **Tạo dự án**: vào supabase.com, đăng nhập (tài khoản GitHub nào cũng được, không cần trùng tài khoản chủ repo; nên mời thêm một email khác vào tổ chức trên Supabase để khỏi mất quyền nếu mất tài khoản ấy), New project:
   - tên `thoi-dai-van-lang`, Region Southeast Asia (Singapore), gói Free;
   - Generate password rồi cất mật khẩu cơ sở dữ liệu;
   - tùy chọn bảo mật (Data API) giữ mặc định.
2. **Đăng nhập ẩn danh**: Authentication → Sign In / Providers, bật Allow anonymous sign-ins và Allow manual linking (để sau gắn Google), Save.
3. **Địa chỉ trang game**: Authentication → URL Configuration:
   - Site URL `https://kingiris1.github.io/Game-new/`;
   - Redirect URLs thêm `https://kingiris1.github.io/Game-new/**` và `http://localhost:5173/**`.
4. **Hai thứ công khai được** (lộ ra cũng không sao nhờ RLS):
   - Project URL `https://<mã dự án>.supabase.co`; mã dự án là đoạn sau `/project/` trên thanh địa chỉ, hay Project Settings → General → Project ID;
   - khóa publishable (Project Settings → API Keys, bắt đầu bằng `sb_publishable_`). Dự án chỉ có khóa `anon` (tab Legacy) thì dùng khóa ấy, như nhau.
   - Không dùng khóa secret hay `service_role` ở máy khách.
5. **Access token** (bí mật), tạo bằng chính tài khoản Supabase giữ dự án: ảnh đại diện → Account → Access Tokens → Generate new token (tên `github-deploy`). Token chỉ hiện một lần. Supabase giờ bắt chọn quyền cho token (sửa quyền sau khi tạo không được, phải tạo token mới):
   - Resource access: Project, chọn đúng dự án;
   - Expiration: lâu nhất 1 năm (Custom), hết hạn thì tạo token mới và thay Secret `SUPABASE_ACCESS_TOKEN`;
   - Permissions: Project Settings, Connection Pooling, Production Branches, Projects (account-wide) mức Read; Edge Functions mức Read-write; còn lại No access (đẩy migration đăng nhập thẳng bằng mật khẩu cơ sở dữ liệu nên không cần Database, Migrations).
6. **Cất vào GitHub**: repo → Settings → Secrets and variables → Actions:
   - Variables: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`;
   - Secrets: `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_REF` (mã dự án), `SUPABASE_DB_PASSWORD`.

Không cần làm tay: pg_cron (dọn dữ liệu quá 30 ngày) do migration của PR 4 tự bật (lỡ không bật được thì Integrations → Cron → Enable); giữ máy chủ thức do workflow của PR 4 lo. Phiên Claude chưa vào được Supabase nên PR 4 triển khai qua GitHub Actions bằng các khóa trên; muốn Claude kiểm thẳng server thì cho môi trường của repo này vào `<mã dự án>.supabase.co` và `api.supabase.com`.

**Chủ dự án cần tự làm trước PR 6** (để nút Gắn Google hiện ra; chưa làm thì game vẫn chạy, chỉ không có nút Google):
1. Google Cloud Console → tạo dự án → Google Auth Platform:
   - Branding: tên app, email;
   - Audience: External, rồi Publish app;
   - chỉ xin quyền email, profile nên Google không bắt duyệt app.
2. Clients → Create client, loại Web application:
   - Authorized JavaScript origins `https://kingiris1.github.io`, `http://localhost:5173`;
   - Authorized redirect URIs `https://<mã dự án>.supabase.co/auth/v1/callback` (trang Google của Supabase có sẵn dòng Callback URL để chép).
3. Chép Client ID, Client secret vào Supabase → Authentication → Sign In / Providers → Google → Enable → Save.
4. Kiểm lại hai chỗ đã đặt từ PR 4: Allow manual linking đang bật (Authentication → Sign In / Providers), và Redirect URLs có `https://kingiris1.github.io/Game-new/**` (Authentication → URL Configuration). Thiếu một trong hai thì gắn Google báo lỗi.

## Bãi chiến có vật cản (chủ dự án chọn, đã làm)

Trước đây chương nào cũng đánh trên cùng một bãi chữ nhật phẳng 9×22 ô; cảnh của 17 nền chỉ nằm ngoài mép bãi. Chủ dự án muốn vẽ lại bãi chiến từng chương và thêm chướng ngại vật. Chủ dự án đã chọn ba điều (theo đề xuất):

1. **Vật cản chặn đường.** Đá, khóm tre, tường vỡ, nhà, rào, thuyền mắc cạn chặn lối; lính tự tìm đường vòng. Nước nông, bùn chỉ làm chậm. Tên và kỹ năng vùng vẫn bắn qua vật cản. Đo lại độ khó cả 40 màn, 40 thử thách và đồn giặc.
2. **Mỗi nền một bố cục.** Rừng, bến sông, làng (nền dùng cho nhiều màn nhất) có thêm biến thể theo chương.
3. **Giữ cỡ bãi 9×22.** Camera, chỗ dàn quân và khoảng cách hai bên giữ nguyên.

### Luật

- **Chỗ đặt vật cản**: vật cản và vùng nước, bùn chỉ nằm trong dải giữa, z 7–14,5 (`DAI_GIUA`). Hai dải dàn quân để trống: giặc ở z 0,3–6,4, quân ta ở z 15–21,7 (cả chỗ tướng đứng lúc vào trận), cách vật cản ít nhất 0,6 ô.
- **Lối đi**:
  - hai vật cản, hay vật cản với mép bãi, hoặc liền nhau, hoặc cách nhau ít nhất 1,6 ô (voi lọt qua);
  - có ít nhất một lối rộng 2,5 ô nối hai dải dàn quân;
  - hàng ngang nào cũng còn ít nhất 4 trên 9 ô trống;
  - vật cản dày ít nhất 0,6 ô; vật cản sát mép bãi thì chìa ra ngoài bãi ít nhất 0,5 ô.
- **Nước, bùn**: lội nước đi bằng 60% tốc độ, lội bùn 75% (`BAI_CHAM`). Vùng chậm không quá nửa dải giữa. Thủy quái (`SWIMMERS`) bơi trong nước như đi thường.
- **Tên, kỹ năng**: tên và kỹ năng vùng (Bốc đồi, Dời non, Nỏ thần, Liên châu, Lệnh nỏ, Rùa Vàng) bay qua vật cản, trận không tính tầm nhìn. Ai đánh gần mà tầm từ 1,2 ô trở lên (tướng, trùm) đâm qua được rào mỏng.
- **Đẩy, lướt, gọi thêm quân**: Phun lửa, Nhổ tre, Voi xung trận, sóng Thủy Tinh dời người tới mép vật cản thì dừng; dải lửa Phun lửa vẫn cháy đủ dài. Quân gọi thêm (tôm binh, nghĩa binh) hiện ở chỗ trống gần nhất. Tô Định bỏ chạy thì đi vòng vật cản về cuối bãi.
- **Vẻ ngoài**: mặt bãi vẫn phẳng, sáng một màu cho dễ nhìn lính. Vật cản thấp, dưới chừng 1,3 ô; nhà, ruộng ngô chỉ sát mép bãi, để camera nghiêng 45° không che lính.
- **Điểm mặc định** (chủ dự án đổi được): thủy quái bơi trong nước như đi thường; ma trơi không bay qua vật cản.
- **Thẻ màn, thẻ đồn** (chủ dự án cho làm sau PR 4): hàng **Địa hình** kể các vật cản của bãi (mỗi dáng một lần, như "Ruộng ngô, khóm lau, thuyền mắc cạn; nước nông (lội chậm)"; `baiHtml` ở `ui/campaign.ts`, tên dáng ở `vi.ui.baiChien`). Tới khi đánh trận ngoài bãi có vật cản đầu tiên, thẻ còn kèm lời Lạc hầu: quân ta tự đi vòng qua chỗ trống, lội nước, lội bùn thì chậm, tên, nỏ vẫn bắn qua vật cản (`baiHintHtml`; đánh rồi thì ghi `baiChien` vào `hinted`, `needsBaiHint`, `markBaiHinted` ở `campaign.ts`). Lời nhắc nằm trong thẻ chứ không là dòng báo giữa trận, để khỏi che chỗ hai bên giáp nhau. Không đổi bản lưu.

### Đi quanh vật cản (`src/game/baiChien.ts`, đã làm ở PR 1)

- Bố cục là hình tròn (`tron`), đoạn dày đầu tròn hay đầu vuông (`doan`), đa giác (`da`, chỉ cho vùng chậm), theo tọa độ bãi. Mọi bố cục ở `BAI`; nền nào dùng bố cục nào theo chương ở `BAI_THEO` (`baiOf`, `stageBai`).
- Trận biết bố cục qua `FieldSetup.bai` và `Battle.bai` (tùy chọn): xuất quân phó bản, thử thách, đánh đồn đều truyền bố cục của nền. Bản lưu cũ đang dở trận, id lạ, trận thử không truyền gì thì đánh trên bãi phẳng y như cũ. Không nâng bản lưu.
- Mỗi phe một bản đồ khoảng cách (Dijkstra trên lưới ô 0,5 ô, 18×44 ô, vật cản phồng theo thân to nhất 0,45 ô) tới người phe kia gần nhất, dựng theo chỗ đứng mỗi 0,25 giây trận, chỉ khi có người cần đi vòng.
- Đường thẳng tới kẻ địch thông (trong tầm đánh thì thôi xét) thì đi thẳng như bãi phẳng. Vướng thì lần theo bản đồ tối đa 6 ô, nhắm ô xa nhất còn thấy được, và cứ đi vòng 0,5 giây rồi mới xét lại. Người không bơi đang đứng trên đất khô thì đường lội nước cũng tính là vướng, để biết đường vòng có nhanh hơn không.
- Đi xong, đẩy nhau xong, bị hất xong thì trượt dọc mép vật cản (bỏ phần bước đâm vào), không được thì trượt theo một trục, không nữa thì đứng lại: không ai bị đẩy xuyên qua vật cản.
- Trận có vật cản nặng hơn bãi phẳng chừng 30%; bãi phẳng không tốn thêm gì.
- `baiChien.test.ts` canh: danh sách trận đã bật bố cục; mỗi bố cục thật cả trận không ai lọt vào vật cản và voi đi lọt tới giặc; bố cục rỗng đánh y hệt bãi phẳng; đánh lại ra y hệt; cả trận không ai lọt vào vật cản (bị đẩy, bị hất, quân gọi thêm, Tô Định bỏ chạy, nữ tướng); đám đông dồn vào tường không ai xuyên qua; voi lọt lối trống; cung thủ bắn qua tường; lội nước chậm, thủy quái không chậm; Phun lửa dừng trước đá mà lửa vẫn cháy; mở lại bản lưu giữa trận vẫn đánh trên bố cục ấy. Hàm `kiemBai` (`baiChien.ts`) kiểm mọi bố cục thật theo luật trên.

### Bố cục chương 1 và đồn bên kia sông (đã làm ở PR 2)

Tọa độ bãi: x 0–9 từ trái sang phải, z 0 là cuối bãi phía giặc, z 22 phía quân ta. `tron(x; z; r)` là hình tròn, `doan(a → b; nửa dày)` là đoạn dày. Màn chương 2, 3 của bốn nền rừng, bến sông, làng, núi có bố cục riêng (mục sau).

| Bố cục | Trận | Vật cản, vùng chậm |
|---|---|---|
| `rung` | màn 1, 5 | ba khóm tre: `tron(2,8; 9,2; 0,9)`, `tron(6,3; 12,4; 1)`, khóm sát mép trái `tron(−0,3; 13; 1,1)` |
| `benSong` | màn 2, 6 | lạch nước nông từ mép phải `doan(9,8; 8 → 4,6; 9,8; 0,7)`; đó cá giữa lạch `tron(6,6; 9,4; 0,5)`; thuyền mắc cạn `doan(2,2; 11,4 → 4; 12; 0,4)` |
| `lang` | màn 3, 7 | nhà sàn sát mép trái (khối vuông `doan(−0,8; 10,4 → 1,6; 10,4; 0,9)`); đống rơm `tron(6,6; 9; 0,6)`; rào tre sát mép phải `doan(5,6; 12,9 → 9,6; 13,3; 0,3)` |
| `don` | màn 4 | rào cọc gãy ngang z 7,4, chừa hai lối rộng 2,7 và 2 ô: `doan(−0,6 → 1,1)`, `doan(4,4 → 5,2)`, `doan(7,8 → 9,6)`, nửa dày 0,3; hai cụm chông `tron(2,3; 11,6; 0,6)`, `tron(6,7; 12; 0,6)` |
| `nui` | màn 8 | đá sát mép trái `tron(0,3; 8,4; 1,1)`, đá `tron(5,6; 8,2; 0,8)`, đá sát mép phải `tron(9; 12; 1,1)`, đá phía sau `tron(3; 13,6; 0,7)`; giữa bãi để trống cho trận đánh trùm |
| `benKia` | đồn bậc 1, 2, 4 | hai cụm chông `tron(2,3; 8,4; 0,6)`, `tron(6,7; 8,6; 0,6)`; xe củi đổ `doan(5,6; 12,2 → 7; 12,8; 0,35)`; bãi bùn có lau `tron(2; 12,4; 1,5)` |

- **Đo độ khó** (`node scripts/do-bai.mjs`, mỗi tiêu chí 10 hạt giống, theo đúng tiêu chí các test cân bằng; `--phang` đo bãi phẳng để so): mọi màn 1–8, đồn bậc 1, 2, 4 và thử thách 1–8 đạt ít nhất 9/10, trận lâu nhất chừng 70 giây. Màn 1–8 không đổi số nào. Bốn hệ số máu đổi (đổi bố cục trước, không đủ mới đổi máu):

  | Trận | Máu giặc cũ | Mới | Vì sao |
  |---|---|---|---|
  | Đồn bậc 2 | ×2,95 | ×2,8 | bùn, chông làm quân ta chậm lại trước thủy quái; đổi bố cục vẫn chỉ thắng 7–9/10. Ở ×2,8 thắng 19/20 |
  | Đồn bậc 4 | ×2,6 | ×2,5 | bãi phẳng thắng 19/20, có vật cản 18/20; chuẩn đồn là thắng cả 10 hạt giống. Ở ×2,5 thắng 20/20 |
  | Thử thách 2 | ×3,95 | ×4,15 | quân ta đi vòng thuyền, lạch nước gọn, người chơi thường thua chỉ 7/10. Ở ×4,15 thua 19/20, người chơi giỏi vẫn thắng 20/20 |
  | Thử thách 8 | ×2,2 | ×2,35 | như trên, thua 7/10. Ở ×2,35 thua 20/20, người chơi giỏi vẫn thắng 20/20 |

  Ở mọi mức mới, không tướng hay nửa quân thì vẫn thua cả 20 hạt giống.
- **Núi (màn 8)**: bố cục đầu có đá giữa bãi làm Gióng bị vây, ngã ở 7/20 trận thắng (bãi phẳng 2/20). Dời đá ra hai mép và phía sau thì Gióng không ngã lần nào trong 20 trận, không bấm kỹ năng thì vẫn thua cả 20.
- **Lính kẹt**: script đếm lính đang đi mà hơn 3 giây dời chưa tới 0,05 ô. Đo lần đầu thấy voi đứng sát mép tròn mà đi dọc mép thì đứng yên mãi (trượt theo trục chỉ nhích được chút ít); nay trượt dọc mép trước (`truot`), không còn ai kẹt vì vật cản. Còn vài lính kẹt vì đám đông vây trùm cuối trận, như bãi phẳng.

### Bố cục chương 2–3 (đã làm ở PR 3)

Chương 2 giặc là thủy quái, bơi trong nước như đi thường, nên vũng nước, lạch nước có lợi cho giặc. Chương 3 có yêu tinh núi Thất Diệu rồi quân Triệu. Rừng, bến sông, làng mỗi chương một biến thể; núi chương 2, 3 dùng chung `nui2`. Đồn bậc 3 (nền Thất Diệu) dùng bố cục `thatDieu`. Màn chương 4, 5 có bố cục từ PR 4 (mục sau).

| Bố cục | Trận | Vật cản, vùng chậm |
|---|---|---|
| `doi` | màn 9 | ba bụi sim `tron(2,4; 8,8; 0,8)`, `tron(6,6; 10,2; 0,75)`, `tron(3,4; 13; 0,7)`; đá sát mép phải `tron(9,5; 13,4; 1)` |
| `benSong2` | màn 10, 14 | lạch nước từ mép trái `doan(−0,8; 9 → 4; 10,6; 0,7)`; thuyền mắc cạn `doan(5,2; 12,6 → 7; 12; 0,4)`; đó cá sát mép trái `tron(−0,1; 13,2; 0,7)` |
| `rung2` | màn 11 | khóm tre `tron(6,5; 8,8; 0,9)`; khúc gỗ đổ `doan(1,9; 11,4 → 4,2; 12,4; 0,3)`; khóm tre sát mép phải `tron(9,6; 13,4; 1)`; ao sen sát mép trái `tron(0,6; 8,4; 0,9)` |
| `ngap` | màn 12 | khúc gỗ trôi dạt `doan(6,2; 8,4 → 7; 8,9; 0,32)`; đá sát mép trái `tron(0; 13,2; 1)`; vũng lũ từ mép trái `doan(−0,6; 9,6 → 2,6; 10,6; 0,85)`; ao sen `tron(7,3; 12,8; 1,2)`; giữa bãi trống cho trận đánh thuồng luồng |
| `lang2` | màn 13 | nhà sàn sát mép phải (khối vuông `doan(7,4; 9 → 9,8; 9; 0,9)`); giếng `tron(2,6; 10; 0,55)`; rào tre sát mép trái `doan(−0,6; 12,8 → 3,4; 13,2; 0,3)`; ao sen `tron(6,2; 12,6; 1)` |
| `nui2` | màn 15, 22 | chỉ đá sát hai mép: `tron(0,3; 8,4; 1,1)`, `tron(9; 12; 1,1)` |
| `tanVien` | màn 16 | đá nhọn sát hai mép `tron(0,2; 9; 1,1)`, `tron(8,9; 10,6; 1)`; đá phía sau `tron(2,4; 13,6; 0,6)`; giữa bãi trống cho trận đánh Thủy Tinh |
| `thatDieu` | màn 17, 19, đồn bậc 3 | cây chết `tron(2,6; 9; 0,7)`, `tron(6,7; 12,6; 0,6)`; đá nhọn sát hai mép `tron(9,2; 8,6; 1)`, `tron(−0,2; 12,8; 1,1)`; vũng bùn bên trái `tron(2,2; 11,8; 0,8)` |
| `rung3` | màn 18, 20 | khóm tre sát hai mép `tron(−0,1; 9,2; 1,1)`, `tron(9,4; 13; 1)`; đá `tron(5,6; 9,6; 0,55)`; cây chết `tron(3; 13,2; 0,6)` |
| `benSong3` | màn 21 | thuyền mắc cạn `doan(2; 8,6 → 3,8; 9,2; 0,4)`; khúc gỗ sát mép phải `doan(7,6; 8,2 → 9,8; 8,6; 0,3)`; lạch nước từ mép phải `doan(9,8; 10,8 → 5,2; 12,8; 0,75)` |
| `lang3` | màn 23 | nhà sàn cháy sát mép trái (khối vuông `doan(−0,8; 9 → 1,6; 9; 0,9)`); đống rơm `tron(6,2; 10; 0,55)`; rào tre sát mép phải `doan(6,2; 13 → 9,6; 12,6; 0,3)`; giếng `tron(2,1; 13,2; 0,5)` |
| `coLoa` | màn 24 | hai đoạn lũy đất chắn ngang z 8,2, chừa cửa giữa rộng chừng 4 ô: `doan(−0,8 → 2)`, `doan(7 → 9,8)`, nửa dày 0,45; giếng `tron(2,2; 12,4; 0,55)`; đống gỗ dựng thành sát mép phải `doan(7,2; 12,8 → 9,8; 13,2; 0,35)` |

- **Đo độ khó** (`node scripts/do-bai.mjs c2 c3 d3 --hat 20`, 20 hạt giống mỗi tiêu chí): mọi tiêu chí của màn 9–24, đồn bậc 3 và thử thách 9–24 đạt 20/20, trừ hai màn vốn sát chuẩn ngay trên bãi phẳng:

  | Tiêu chí | Có vật cản | Bãi phẳng |
  |---|---|---|
  | Màn 15: Gióng thay Sơn Tinh, chơi giỏi thắng | 17/20 | 15/20 (máu ×2,5) |
  | Màn 15: Gióng thay Sơn Tinh, chơi thường thua | 18/20 | 20/20 (máu ×2,5) |
  | Màn 16: có tướng, chơi thường thắng | 17/20 | 18/20 |
  | Màn 16: Gióng thay Sơn Tinh, chơi giỏi thua | 18/20 | 15/20 |

  Test (3 hạt giống) qua hết. Trận lâu nhất chừng 83 giây (màn 24). Trận thắng không có lính nào kẹt cạnh vật cản. Còn vài lính kẹt cạnh vật cản ở trận thua (nửa quân, không tướng, người chơi thường ở thử thách): lính bị đám đông giặc vây ép vào vật cản. Bãi phẳng cũng có lính kẹt vì đám đông như thế (màn 18 nửa quân: 38 lính trên bãi phẳng, 62 có vật cản, trong 20 trận).
- **Chỉnh bố cục**: bố cục đầu làm lệch vài màn nên đã dời vật cản, đo lại tới khi bằng bãi phẳng:
  - màn 16 người chơi thường chỉ thắng 6/10 vì đá giữa bãi chắn Sơn Tinh; dời đá sang trái thì thắng 10/10;
  - màn 19 thắng 5/10, đồn bậc 3 thắng 7/10 vì vũng bùn giữa bãi làm quân ta sa lầy trước gà trắng; dời bùn sang trái thì thắng 10/10;
  - màn 14 thắng 8/10; dời thuyền thì thắng 20/20;
  - màn 11, 12, 20, 23 thắng 18–19/20 (bãi phẳng 20/20); dời ao sen rừng ra mép trái, thu ngắn khúc gỗ đồng ngập và dời sang phải, thu nhỏ đá rừng chương 3 và đống rơm làng chương 3 thì thắng 20/20;
  - khúc gỗ đồng ngập từng thử nằm sát mép phải: thuồng luồng đứng lọt vào góc giữa khúc gỗ và mép bãi, voi ta đứng chờ sau đám đông (thử thách 12: 10 lính kẹt cạnh vật cản trong 20 trận). Khúc gỗ ngắn chừa khe 1,7 ô với mép bãi thì hết kẹt.
- **Núi chương 2, 3** (`nui2`): bố cục núi chương 1 (bốn tảng đá) làm màn 22 người chơi thường chỉ thắng 14/20 (bãi phẳng 19/20). Chỉ giữ hai tảng sát mép thì thắng 20/20.
- **Màn 15**: màn này vốn sát chuẩn. Trên bãi phẳng, Gióng đánh thay Sơn Tinh và người chơi giỏi chỉ thắng 15/20. Có vật cản thì tiêu chí ấy chập chờn ở 3 hạt giống của test. Hạ máu giặc từ ×2,5 xuống ×2,4 thì:
  - Gióng, người chơi giỏi thắng 17/20;
  - Gióng, người chơi thường vẫn thua 18/20;
  - mọi tiêu chí khác của màn 15 đạt 20/20.

  ×2,3 thì Gióng, người chơi thường chỉ thua 15/20, nên giữ ×2,4. Đây là hệ số máu duy nhất đổi ở PR 3.

### Bố cục chương 4–5 (đã làm ở PR 4)

Chương 4 quân ta có nhiều quân bắn xa (4 lính nỏ, Cao Lỗ bắn nỏ), giặc là thủy binh Triệu rồi quân Triệu Đà. Chỗ thắt (vật cản hai mép cùng hàng, rào dài) làm giặc dồn qua khe trước mũi nỏ, nên nửa quân cũng thắng; vật cản chương này so le, sát mép. Chương 5 Hai Bà cưỡi voi; vật cản giữa bãi, trước hàng giặc làm voi vướng, nên chỉ đặt sát mép. Rừng, bến sông thêm biến thể chương 4; làng thêm biến thể chương 4 và chương 5 (làng Mê Linh). Cổ Loa chương 4, 5 dùng lại bố cục chương 3.

| Bố cục | Trận | Vật cản, vùng chậm |
|---|---|---|
| `benSong4` | màn 25, 26 | thuyền mắc cạn `doan(5,2; 9,2 → 6,8; 8,6; 0,4)`; khúc gỗ sát mép trái `doan(−0,8; 12,4 → 1,8; 12,9; 0,3)`; lạch nước từ mép phải `doan(9,8; 12 → 5,8; 13,2; 0,7)`, đó cá giữa lạch `tron(6,4; 12,6; 0,5)` |
| `lang4` | màn 27, 29 | nhà sàn sát mép phải (khối vuông `doan(7,4; 12,4 → 9,8; 12,4; 0,9)`); xe củi đổ sát mép phải `doan(7,6; 8,4 → 9,6; 9; 0,35)`; đống rơm `tron(2,4; 8,8; 0,55)`; giếng `tron(2,2; 12,8; 0,5)` |
| `cuaSong` | màn 28, 37 | khúc gỗ trôi dạt sát mép trái `doan(−0,8; 8,6 → 1,6; 9,2; 0,3)`; bãi bùn có lau `tron(8,4; 9; 1,2)`; cụm chông `tron(2,6; 12,6; 0,55)`; thuyền mắc cạn sát mép phải `doan(7,4; 12,4 → 9,6; 13; 0,4)` |
| `rung4` | màn 30 | khóm tre sát hai mép `tron(9,4; 8,6; 1)`, `tron(−0,2; 12,4; 1,1)`; đá `tron(3,6; 9,2; 0,6)` |
| `coLoa` | màn 31, 35 | như màn 24 (mục trước) |
| `moDa` | màn 32 (cầm cự) | đá dưới chân núi sát mép trái `tron(−0,1; 8,8; 1,1)`; vũng nước triều `tron(6; 8,4; 0,9)`; đá nhọn sát mép phải `tron(9,1; 12,2; 1)` |
| `lang5` | màn 33 (làng Mê Linh) | ruộng ngô sát mép phải (khối vuông `doan(7,4; 9 → 9,8; 9; 0,8)`); giếng `tron(3; 9; 0,5)`; nhà sàn sát mép trái (khối vuông `doan(−0,8; 12,6 → 1,6; 12,6; 0,9)`); đống rơm `tron(6,2; 12,8; 0,55)` |
| `hatMon` | màn 34 | thuyền mắc cạn sát mép trái `doan(−0,6; 8,4 → 1,6; 9; 0,4)`; khóm lau sát mép phải `tron(9,2; 8,8; 0,8)`; ao sen sát mép trái `tron(0,2; 12,8; 1,1)`; ruộng ngô bãi bồi sát mép phải (khối vuông `doan(7,2; 12,4 → 9,8; 12,4; 0,8)`) |
| `luyLau` | màn 36 | đoạn thành đất nện vỡ sát mép trái `doan(−0,8; 8,2 → 2,6; 8,2; 0,45)`; xe củi đổ sát mép trái `doan(−0,6; 12,8 → 1,4; 13,4; 0,35)`; đá `tron(6,8; 12,6; 0,55)` |
| `langBac` | màn 38, 39 | ao sen sát mép trái `tron(0,3; 9; 1,2)`; khóm lau sát mép phải `tron(9,3; 8,4; 0,8)`; khóm lau `tron(2,6; 12,6; 0,65)`; đầm bùn có lau từ mép phải `doan(9,8; 12 → 6,6; 13; 0,7)` |
| `camKhe` | màn 40 (cầm cự) | suối nông chảy dọc vách phải `doan(9,8; 8,2 → 7,4; 11,6; 0,6)` (nối dòng suối ngoài bãi); đá sát mép trái `tron(−0,1; 8,6; 1,1)`; đá `tron(2,8; 13,2; 0,55)`; đá nhọn sát mép phải `tron(9,3; 13,4; 0,9)` |

- **Đo độ khó** (`node scripts/do-bai.mjs c4 c5 --hat 20`; script thêm màn 25–40, thử thách 25–40 và `c4`, `c5`; màn cầm cự thắng khi giữ đủ giờ): cả 85 tiêu chí của màn 25–40 và thử thách 25–40 đạt 20/20. Trên bãi phẳng có 9 tiêu chí dưới 20/20 (thấp nhất: màn 40 người chơi thường thắng 16/20, màn 30 nửa quân thua 16/20). Trận lâu nhất ngoài hai màn cầm cự chừng 50 giây (màn 36). Trận thắng không lính nào kẹt cạnh vật cản, trừ màn 32: cầm cự 90 giây, đám đông dồn quanh đá (56 lần kẹt trong 20 trận; bãi phẳng cũng kẹt vì đám đông như thế).
- **Chỉnh bố cục**: bố cục đầu làm lệch nhiều màn, đã bỏ hay dời vật cản rồi đo lại:
  - màn 27 nửa quân thua chỉ 3/20, thử thách 29 người chơi thường thua 7/20: rào tre dài sát mép trái phía sau làm giặc dồn qua khe; bỏ rào, thay bằng giếng thì 20/20;
  - Lãng Bạc: khóm lau giữa phía trước làm màn 39 người chơi thường chỉ thắng 17/20; dời ra mép phải thì 20/20;
  - cửa sông: thuyền mắc cạn giữa bên trái phía trước làm màn 37 thắng 18/20; dời thuyền ra mép phải phía sau, khúc gỗ lên trước thì 20/20;
  - Cấm Khê: suối chảy ngang cả khe thì màn 40 thắng 15/20 (bãi phẳng 16/20); suối chảy dọc vách phải, giặc phải lội khi vòng sang mép phải, thì 20/20;
  - Hát Môn, Mộ Dạ: thuyền giữa bên trái, đá giữa phía sau làm màn 34, 32 thắng 19/20; dời thuyền ra mép, bỏ đá giữa thì 20/20;
  - rừng chương 4: khúc gỗ phía sau giữa bãi làm màn 30 nửa quân thua 17/20 (bãi phẳng 16/20); bỏ khúc gỗ thì 20/20.
- **Máu giặc**: ba màn vẫn lệch dù đã thử bốn, năm bố cục khác, nên đổi hệ số máu:

  | Màn | Máu giặc cũ | Mới | Vì sao |
  |---|---|---|---|
  | 26 | ×2,2 | ×2,3 | bố cục nào cũng làm nửa quân thắng một phần (nửa quân thua 1–15/20). Ở ×2,3 đạt 20/20; ×2,4 người chơi thường thắng 19/20 |
  | 31 | ×2,2 | ×2,5 | Cổ Loa: mọi bố cục thử (bố cục chương 3, một lũy, lũy phía sau) nửa quân thua 0–14/20. ×2,3 nửa quân thua 17/20; ×2,4–2,6 đạt 20/20; ×2,8 người chơi thường thắng 4/20 nên lấy ×2,5 ở giữa. Cao Lỗ ngã giữa trận nhiều hơn (13/20 trận thắng; bãi phẳng ×2,2: 6/20) |
  | 36 | ×1,85 | ×1,8 | Luy Lâu: mọi bố cục thử thắng 12–19/20 (bãi phẳng 19/20, hạt giống 3 của test thua). Ở ×1,8 thắng 20/20, không bấm kỹ năng, không tướng, nửa quân vẫn thua 20/20 |

  Thử thách 25–40 không đổi số nào.

### Hình (`src/render/vatCan.ts`, đã làm ở PR 2, thêm dáng ở PR 3, 4)

- **Mảng đất dưới vật cản**: chỗ vật cản đứng là mảng cỏ đúng màu đất quanh bãi, viền sẫm như mép bãi (bãi như lõm vào quanh vật cản); mép lượn nhẹ như nét vẽ tay. Vật cản sát mép bãi thì viền hòa vào đất ngoài bãi.
- **Nước nông**: bờ cát ướt, mặt nước, giữa sâu màu đậm hơn. **Bùn**: viền bùn khô, bùn ướt, vài vũng nước đọng; bãi bùn có lau thì vài khóm lau thấp mọc ở nửa vùng phía mép bãi.
- **Lính lội**: chân lính chìm 0,12 ô trong nước, 0,05 ô trong bùn, chuyển mượt qua mép vùng. Mặt bãi vẫn phẳng.
- **Dáng vật cản**: khóm tre (vài bụi tre thấp như tre rừng quanh bãi, bản nhẹ), tảng đá nằm phục có hòn nhỏ quanh chân, rào tre hai thanh ngang, rào cọc nhọn hai hàng so le có cọc đổ, cụm chông (cọc tre vót nhọn tỏa ra từ ụ đất), đống rơm có sào, đó cá đan nằm giữa nước có cọc giữ, xe củi đổ (thùng lật, bánh xe, củi lăn lóc), thuyền mắc cạn (thuyền Lạc Việt nằm nghiêng), nhà sàn cấp 2 sát mép bãi quay mặt vào giữa bãi. PR 3 thêm: khúc gỗ đổ (khúc nhỏ gác trên, cành gãy), giếng làng (thành đá ong, cần vọt tre có gàu, chum nước), bụi sim lốm đốm hoa tím, đá nhọn sắc cạnh chụm lại, cây chết cong queo trơ cành, lũy đất hai bậc có ụ và cờ đỏ ở đầu phía giữa bãi, nhà sàn cháy (cột cháy gãy, sàn sập, nửa mái sém, kèo trơ, tro, than hồng, khói bốc), sen nổi trên ao (đám lá, búp, hoa). PR 4 thêm: ruộng ngô (nền đất ruộng, luống vun, khúc ngô cùng mẫu bãi ngô quanh bãi Hát Môn mà thấp hơn, bờ cỏ; mẫu ngô chuyển sang `lauSay.ts` dùng chung), khóm lau (khóm lau sậy cùng mẫu bờ sông mà thấp hơn, chân có cỏ nước), đoạn thành đất nện vỡ (lớp đất nện như thành Luy Lâu; khúc còn nguyên có lối đi và lỗ châu mai quay về phía quân ta, khúc sụt lởm chởm, đất vỡ đổ quanh chân; cờ đen viền đỏ cắm nghiêng trên khúc gần giữa bãi).
- **Nặng máy**: mọi vật cản nhỏ của một bố cục gộp một lưới màu và một viền mực; mảng đất gộp ba lưới; nhà, thuyền dựng riêng. So với bãi phẳng cùng nền: thêm 5–15 lệnh vẽ, 2–28 nghìn tam giác (nặng nhất là bãi rừng vì khóm tre, và Hát Môn vì ruộng ngô, khóm lau).
- **Cảnh dựng lại** khi nền hay bố cục đổi (`Battlefield.setTerrain(nền, bố cục)`); `World.showField` nhận bố cục của trận.
- `battlefield.test.ts` canh: mặt bãi vẫn phẳng; mảng đất có đúng chỗ vật cản, mảng nước bùn đúng vùng chậm, chỗ trống không bị mảng đè; mô hình không lấn dải dàn quân; dáng nào trong bố cục cũng có hình; đổi bố cục thì dựng lại; chân lính chìm đúng độ sâu.

### Thứ tự làm

1. **PR 1**: luật đi quanh vật cản, chưa bật bố cục nào; lối chơi không đổi (đã làm).
2. **PR 2**: vẽ vật cản, bố cục chương 1 (rừng, bến sông, làng, đồn giặc, chân núi) và đồn bên kia sông; đo lại độ khó chương 1, đồn, thử thách 1–8 (đã làm).
3. **PR 3**: bố cục chương 2–3 (đồi sim, đồng ngập, Tản Viên, Thất Diệu, Cổ Loa, biến thể rừng, bến sông, làng, núi) và đồn bậc 3; đo lại chương 2, 3, thử thách 9–24 (đã làm).
4. **PR 4**: bố cục chương 4–5 (cửa sông, Mộ Dạ, Hát Môn, Luy Lâu, Lãng Bạc, Cấm Khê, làng Mê Linh, biến thể rừng, bến sông, làng chương 4); đo lại chương 4, 5, thử thách 25–40 (đã làm).

Mỗi PR chỉnh bố cục trước, rồi mới chỉnh máu giặc (`hpScale`) nếu lệch chuẩn cân bằng, và ghi số cuối vào tài liệu này.

## Ngày đêm (chủ dự án chọn, đã làm)

Trước đây kinh đô lúc nào cũng là ban ngày; "đêm" duy nhất là lúc đêm yêu tinh tới. Chủ dự án muốn kinh đô có ngày đêm cho sống động. Chủ dự án đã chốt bốn điều (theo đề xuất):

1. **Chỉ để nhìn.** Sản lượng, giặc, trận, thợ xây không đổi theo giờ. Không đụng cân bằng, không nâng bản lưu.
2. **Theo đồng hồ chơi** (`state.clock`, như lịch giặc, Tết): chỉ chạy khi mở game, đứng yên lúc vắng. Mở lại game thì trời tiếp đúng giờ lúc rời đi.
3. **Một ngày 12 phút chơi.**
4. **Dân vẫn làm ban đêm** (khớp luật hiện đúng số người đang làm), công trình thắp đuốc.

Phương án bỏ: ngày đêm có luật (ruộng làm nhiều ban ngày, làng chài đánh cá đêm; hay giặc đêm làm quân ta bắn kém xa); theo giờ thật trên điện thoại (ai hay chơi buổi tối sẽ gần như luôn thấy đêm).

### Giờ trong ngày (`src/game/ngayDem.ts`, đã làm ở PR 1)

- Đồng hồ chơi 0 là sáng sớm, nên ván mới thấy ban ngày trước:

  | Buổi | Giây trong ngày | Dài |
  |---|---|---|
  | Ngày | 0–450 | 7,5 phút |
  | Chiều tà | 450–510 | 1 phút |
  | Đêm | 510–660 | 2,5 phút |
  | Rạng đông | 660–720 | 1 phút |

- Chiều tà là ngày nhạt dần sang chiều (nửa đầu) rồi chiều sang đêm (nửa sau); rạng đông ngược lại. Trời đổi mượt, không giật.
- Không luật nào đọc giờ. Bản lưu cũ có đồng hồ lớn nên mở bản cập nhật có thể gặp ngay chiều tà hay đêm (chừng một phần ba thời gian chơi là tối hay nửa tối).

### Trời (`src/render/troi.ts`, đã làm ở PR 1)

- Mỗi buổi một bộ màu trời (cũng là màu sương), nắng, đèn bán cầu, độ đậm bóng đổ. **Ban ngày đúng y số cũ**, nên cảnh ban ngày trông như trước; test so từng số.
- Chiều tà nắng vàng cam; rạng đông hồng tím nhạt; đêm ánh trăng xanh nhạt, lấy trời đêm núi Thất Diệu làm gốc, bớt tím, bóng đổ nhạt đi. Đêm thường vẫn đọc rõ công trình, lính trên điện thoại, và **sáng hơn đêm yêu tinh**.
- **Hướng nắng giữ nguyên** cả ngày (bóng đổ, dải sáng trên mái đã duyệt theo hướng này; đổi hướng thì bóng rung). Chỉ đổi màu và độ sáng.
- **Đêm yêu tinh đè lên giờ**: tới lúc nào cũng tối như đêm yêu tinh cũ. Mưa giông ban đêm thì trời giông tối theo trời đêm, không sáng xám lên.
- Vật không nhận đèn mà mang màu ban ngày (khói, bọt sóng, bụi nước cá voi, mây mù trên biển, mưa) tối theo trời. Lửa, đèn, ma trơi giữ sáng. Ô báo ngập, khoảnh đang chọn, dải tường đang kéo được bù sáng ban đêm cho dễ thấy.
- Lửa sẵn có (lò rèn, lò nung, đèn Điện) tự sáng nên nổi lên ban đêm.
- Bãi chiến phó bản, đánh đồn có trời riêng, không theo giờ kinh đô. Trận giữ kinh đô thì theo giờ (đồng hồ vẫn chạy trong trận). Màn hình vào game giữ giờ của bản lưu.

### Đèn đuốc (`src/render/duoc.ts`, đã làm ở PR 2)

- Công trình thắp đuốc từ chiều tà, tắt lúc rạng đông, so le từng cây: người ta cắm cán đuốc tre (cán mọc lên từ đất), lửa bén, quầng sáng ấm, vũng sáng trên đất dưới chân đuốc. Ban ngày không có gì mới.
- Chỗ cắm:
  - phần lớn công trình: hai cây gần hai góc trước, cắm vào ô trống (`.`) gần góc nhất của bản vẽ ô con; góc kín cả thì cắm ở mép lối đi (xưởng mộc, lò rèn, nhà thợ hồ);
  - bến, làng chài, bến khơi: phía bờ (quay mặt ra sông);
  - Điện: bốn cây hai bên lối đá giữa sân chầu, hai cây hai bên cổng;
  - doanh trại 8×8: hai cây hai bên cổng trước, thêm một cây ở góc trước bên phải (góc trái kín nhà dài, chòi trống);
  - chòi canh, lầu nỏ: một cây; cổng thành: hai cây;
  - không cắm ở ruộng, ruộng nếp, vườn (có đom đóm), lũy, đê, cống, thành, bẫy, cầu, đường, đồ trang trí; công trình hư, đang xây thì không thắp.
- Lửa sẵn có (lò rèn, lò nung, bãi đá, hai bát lửa của sân trống đồng) thêm quầng sáng; bát lửa đặt cao nên vũng sáng nằm trên mặt sân dưới bát (`userData.flameDat`). Thuyền trên sông, thuyền neo ở bến, thuyền buôn, thuyền khơi mang đèn.
- Đom đóm xanh vàng bay quanh ruộng, vườn gần chỗ camera nhìn, lúc đêm khuya, trời không mưa.
- Đèn theo giờ, không theo đêm yêu tinh: yêu tinh tới giữa ban ngày thì không thắp, trông như đêm yêu tinh cũ.
- Không dùng đèn thật: thêm đèn thì mọi chất liệu phải dựng lại và nặng thêm. Quầng, vũng là tấm cộng màu, thắp, lập lòe trong shader. Lớp đuốc nằm ngoài mô hình công trình nên ảnh công trình không đổi.
- Độ nặng (Điện 8, khổ điện thoại): ban ngày không thêm gì; ban đêm thêm 7 lệnh vẽ (1133 → 1140) và chừng 9,5 nghìn tam giác.
- Để sau: đuốc trên thành Cổ Loa, hai đầu cầu.

### Giao diện

- Cài đặt có dòng **Ngày đêm: Bật / Luôn ban ngày**, lưu riêng từng máy như Độ nét. Đổi thì trời chuyển dần trong chừng 1,5 giây.
- Không thêm đồng hồ lên dải trên hay dòng tin: giờ không đổi luật nên không cần báo, và 🌙 đã dùng cho tin yêu tinh.

### Code

- `defs.ts`: `NGAY_MS`, `BUOI_MS`. `ngayDem.ts`: `buoiLuc`, `troiLuc` (trọng số bốn buổi), `doToi`, `gioBuoi`. `ngayDem.test.ts` canh.
- `troi.ts`: `TROI_BUOI`, `phaTroi`, `phaThoiTiet` (pha mưa giông, đêm yêu tinh), `toiTheoTroi`; `World.updateStorm` gán vào cảnh mỗi khung. `troi.test.ts` canh ban ngày y số cũ, đêm yêu tinh y cũ ở mọi giờ, đêm thường tối mà sáng hơn đêm yêu tinh.
- `duoc.ts`: `duocCho` (chỗ cắm trong móng, theo bản vẽ ô con `DUOC_LOTS`), `DuocLayer` (cán, lửa, quầng, vũng, mỗi thứ một lô bản sao; World dựng lại ở `syncDuoc` khi công trình đổi), `QuangDong` (đèn thuyền, đom đóm, đặt lại mỗi khung ở `World.updateDen`). `duoc.test.ts` canh đuốc nằm trong móng, trên ô trống hay mép lối đi, công trình thắp đuốc nào cũng có đuốc.
- `window.__debug.gio(buổi | phần của ngày | null)` ghim giờ, `__debug.troi()` cho trời lúc này. `scripts/chup.mjs --gio`; mặc định ghim ban ngày nên ảnh chụp cũ không đổi. Cảnh `chieu-ta`, `dem`, `rang-dong`, `dien8-dem`, `yeu-tinh`, `dem-yeu`, `dem-tran`.
- Không nâng bản lưu: giờ suy từ `state.clock`.

## Kế hoạch: một doanh trại lớn, trại lính vẽ lại thành sân tập có tường bao (chủ dự án đã duyệt, đã làm)

Chủ dự án gửi một hình mẫu và yêu cầu: vẽ lại các trại lính theo kiểu trong hình, to hơn; doanh trại không còn nhiều trại (mỗi tướng một trại) mà chỉ còn **một doanh trại, to hơn**. Hình mẫu là một khuôn viên vuông: tường bao thấp, lầu cổng mái chóp ở giữa các mặt, sân tập rộng lát ô vuông, mấy chục lính đứng tập rải thành hàng, giá gỗ và cọc tập, cột cờ đỏ, nhà dài dọc tường sau, đường lát chạy quanh khuôn viên.

**Lấy bố cục, không lấy kiến trúc.** Hình mẫu là cung điện phương Bắc (mái ngói xanh, cột đỏ). Game giữ nét Đông Sơn: nhà sàn mái cong hình thuyền, mái theo cấp (`roofFor`), rào tre, tường đất nện, cờ đỏ, trống đồng, hoa văn. Thứ lấy từ hình là cách xếp: tường bao có lầu cổng, sân tập rộng ở giữa, lính tập thành hàng, nhà lính dọc tường.

**Hiện trạng trước PR 1** (khảo sát code):
- Doanh trại móng 4×4, cấp 1–5, mỗi trại giữ 8, 14, 20, 28, 38 chỗ quân. Mỗi trại cần một tướng chỉ huy, tối đa 5 trại (`limitOf`, `commanders`, `capOf` ở `doanhTrai.ts`), nhiều nhất 190 chỗ. Mẫu kinh đô chừa 1–5 trại theo cấp Điện (`MAU_BARRACKS`).
- Mỗi trại có bố trí giữ kinh đô riêng (`Building.guard`, `guardPlan`); lính ra trận từ trại mình (`startBattle`), tướng ra từ trại mình chỉ huy (`heroPost`). Quân hành quân tới đồn bên kia sông đi từ trại đầu (`startMarch`).
- Mỗi trại một nữ tướng (`nuPosts`, `Building.nuTuong`); lính giữ kinh đô của trại ấy, đúng binh chủng của nữ tướng, được thêm 12%.
- **Độ khó trận không phụ thuộc số trại**: phó bản mang tối đa `FIELD_CAP` (38 chỗ), giữ kinh đô tối đa `GUARD_CAP` (14 tới 68 chỗ theo cấp Điện). Số trại chỉ quyết định số quân dự trữ.
- Bốn nơi ở (trại giáo, trại cung, chuồng voi, trại nỏ) móng 3×3, một cấp, mỗi loại một cái. Trại nỏ vẫn là dáng cũ phóng theo móng.
- Hình: doanh trại cấp 5 khoảng 3,5 nghìn tam giác (chưa kể viền mực, viền gấp đôi số này); mỗi nơi ở 5,7–9,1 nghìn; Hồ Kim Quy 8×8 59 nghìn; Điện cấp 10 43 nghìn. Ở kinh đô Điện 8, mỗi khung hình chừng 4,5 triệu tam giác, công trình chiếm 79%.
- Bản lưu đang ở phiên bản 25. PR #78 (Đền Rồng Tiên 8×8) đang mở; PR nào gộp sau thì lấy số bản lưu kế tiếp.

### Sáu điều đã chốt (theo đề xuất)

Chủ dự án chốt cả sáu điều theo đề xuất (A). Các phương án khác giữ lại để biết đã cân nhắc gì.


1. **Chỗ quân của một trại.** Đề xuất (A): **mỗi tướng một doanh trong trại**. Chỗ quân bằng sức chứa theo cấp (8–38) nhân số tướng đã về, tối đa 5 doanh, tức 190 chỗ như năm trại bây giờ. Mỗi doanh có một nhà dài và cờ hiệu của tướng ấy, nên tướng về thì trại đông thêm. Tổng chỗ quân giữ y như cũ, không đổi cân bằng, không thêm giá. Phương án khác:
   - (B) chỗ quân chỉ theo cấp trại: doanh trại lên tới cấp 10 theo Điện, cấp 6–10 tăng dần tới 190 chỗ. Phải thêm năm bậc giá nâng, đo lại kinh tế.
2. **Cỡ móng doanh trại.** Đề xuất (A): **8×8, giữ nguyên từ cấp 1**. Bằng Hồ Kim Quy, nhỏ hơn Điện 10×10, bằng diện tích bốn trại 4×4 cũ. Cấp thấp sân còn thưa, lên cấp thì lấp dần như các công trình khác. Phải kiểm đất đầu game (25 khoảnh) vẫn đủ chỗ ở Điện 2 bằng mẫu Phong Châu. Phương án khác:
   - (B) 6×6;
   - (C) 10×10, bằng Điện;
   - (D) lớn dần: 6×6 ở cấp 1–2, 8×8 từ cấp 3. Phải có chỗ trống mới nâng được, như Điện nới móng; rắc rối hơn nhiều.
3. **Bốn nơi ở của binh chủng.** Đề xuất (A): **giữ riêng, vẽ lại cùng kiểu, móng 3×3 → 4×4**. Mỗi nơi ở có rào hay tường thấp, một lầu cổng, sân tập với 2–3 lính tập đúng binh chủng. Trại nỏ lần đầu vẽ trên móng. Phương án khác:
   - (B) giữ 3×3 và dáng cũ, chỉ đổi doanh trại;
   - (C) gộp bốn nơi ở vào doanh trại thành bốn khu mở theo cấp trại, luyện quân ngay trong bảng doanh trại, bỏ công trình nơi ở. Cách này đổi quyết định "mỗi binh chủng luyện ở nơi ở riêng"; bản lưu cũ được hoàn của nơi ở.
4. **Lính, tướng giữ kinh đô ra từ đâu.** Đề xuất (A): **ra từ cổng gần giặc nhất**. Từ cấp 3 trại có bốn lầu cổng ở giữa bốn mặt. Mỗi trận, lính và tướng ra từ cổng gần chỗ giặc xuất phát nhất: giặc trên bộ thì cổng nhìn về dải giặc, thủy quái, thuyền thì cổng nhìn ra sông gần nhất, giặc bờ bên kia thì cổng về phía cầu. Cấp 1–2 chỉ có cổng trước. Cách này thay cho việc đặt nhiều trại ở nhiều chỗ; đồn biên giữ nguyên. Bố trí giữ kinh đô còn một danh sách (số lính mỗi binh chủng), không chia theo trại. Phương án khác:
   - (B) lính ra từ cổng trước như bây giờ, bố trí cũng còn một danh sách.
5. **Tướng và nữ tướng ở trại.** Đề xuất (A):
   - tướng đang ở doanh trại (Gióng tráng sĩ, Sơn Tinh đã rước dâu, Hai Bà cưỡi voi) đứng thành hàng trên đài tướng dài phía sau sân, nhìn ra sân tập; bỏ nút **Giao trại này**;
   - bốn nữ tướng cùng về trại, mỗi người cộng 12% cho mọi lính giữ kinh đô đúng binh chủng của mình. Bây giờ chỉ lính của trại có nữ tướng ấy được cộng. Người chơi tự bố trí đã dồn được cả binh chủng về đúng trại, nên chỉ người để bố trí tự động là thấy quân mạnh lên.

   Phương án khác: (B) như A nhưng hạ phần cộng xuống 8%.
6. **Giá, máu, thời gian xây.** Đề xuất:
   - giữ giá dựng và giá nâng. Một trại thay tới năm trại nên người chơi đỡ tốn; đo lại kinh tế (skill `ra-kinh-te`), dư nhiều thì tăng giá nâng;
   - máu gấp đôi: 800, 920, 1.040, 1.200, 1.400 (móng gấp bốn, chỉ còn một trại);
   - hệ số thời gian xây (`XAY_HE_SO`) 1,2 → 2;
   - đo lại các test giữ kinh đô rồi ghi số cuối.

### Luật

- **Một doanh trại**: `limit` của doanh trại là 1 ở mọi cấp từ Điện 2. Bỏ `needsGeneral` và lời "Mỗi doanh trại cần một tướng chỉ huy".
- **Chỗ quân**: `troopCap` = sức chứa theo cấp × min(số tướng, 5).
- **`doanhTrai.ts`**: bỏ `commanders`, `canAssign`, `assignCommander`, `postOf`. `barracksOf` trả trại duy nhất, `doanhCount` số doanh (số tướng đã về, tối đa `DOANH_MAX` = 5; đợt 8 của bản rà soát nâng lên 7), `capOf` chỗ quân của trại. `heroPost` trả trại ấy. Bố trí giữ kinh đô vẫn ở `Building.guard` của trại ấy, còn một danh sách: `guardPlan` (không quá `GUARD_CAP`, thiếu lính thì ra số còn), `reserve`, `setGuard`, `autoGuard`.
- **Nữ tướng**: mọi nữ tướng đã về đều ở trại (`nuAtCamp`); `nuForUnit` cho nữ tướng lo binh chủng ấy; mọi lính giữ kinh đô ra từ trại, đúng binh chủng, được cộng. `nuPosts`, `assignNu` và trường `Building.nuTuong` bỏ. Lính đóng đồn biên không được cộng.
- **Cổng**: `gates(trại)` cho chỗ các cổng theo cấp và hướng xoay: cấp 1–2 cổng trước, từ cấp 3 (`GATES_LEVEL`) thêm cổng sau, trái, phải. Chỗ cổng lùi vào trong mép móng 0,4 ô (`GATE_IN`) cho khỏi rơi xuống sông hay vào công trình bên cạnh khi trại sát sông, sát nhà khác. `gateToward(trại, điểm)` chọn cổng gần điểm ấy nhất. `startBattle` lấy điểm giữa mọi giặc lúc trận mở (trên bộ, thủy quái, thuyền, bờ bên kia đều tính) rồi cho lính dàn hàng từ cổng gần đó vào trong sân; tướng đứng ngay cổng, hai tướng (Hai Bà) đứng hai bên cổng. Lính đóng đồn biên vẫn ra từ đồn. `startMarch` đi từ cổng gần đầu cầu.
- **Mẫu kinh đô**: bốn mẫu có một chỗ cho doanh trại từ Điện 2, bốn nơi ở quanh đó (mẫu tự xếp theo móng mới); bỏ `MAU_BARRACKS`. Mẫu Cổ Loa xếp ruộng nếp trước các đền cho Điện 5 vẫn đủ hai ruộng nếp.
- **Bản lưu 26**:
  - giữ trại cấp cao nhất (hòa thì trại dựng trước). Trại nới móng 4×4 → 8×8 về phía sau và hai bên, giữ mép trước, như Điện nới móng (`growDien`): móng mới đè khoảnh chưa mở thì mở luôn; công trình vướng dời sang chỗ trống gần nhất (`roomFor`); lũy, đê, thành, đường, đồ trang trí vướng thì dỡ, hoàn của;
  - các trại khác dỡ, hoàn đủ của đã bỏ (giá dựng và giá nâng);
  - bố trí giữ kinh đô của mọi trại cộng lại, vẫn không quá `GUARD_CAP`; bỏ `tuong`, `nuTuong`;
  - nơi ở nới 3×3 → 4×4 cùng cách ấy;
  - báo một lần (`relaid`): "Các doanh trại đã nhập làm một đại doanh; của dỡ trại đã hoàn lại."
  - đã làm ở `gopDoanhTrai` (`xepLai.ts`), gọi khi nâng bản lưu 25 lên 26. Thêm: móng mới đè Điện hay trại ở bên kia sông thì dời cả trại sang chỗ trống gần nhất; việc xây đang dở dính tới trại, nơi ở thì hủy, hoàn của phần chưa xong; bản lưu kinh đô nhỏ (trước bản lưu 11) dựng lại theo mẫu đã theo móng mới nên chỉ nhập trại, không nới nữa.
- **Test**:
  - viết lại `doanhTrai.test.ts`; sửa `nuTuong.test.ts`, `chuong5.test.ts` (giao tướng), `sapxep.test.ts` (`MAU_BARRACKS`), `xoay.test.ts`, `battle.test.ts`, `benKia.test.ts` (ra từ cổng, hành quân);
  - `save.test.ts`: nâng bản lưu 25 có ba trại, có nữ tướng, có bố trí tay;
  - mọi test đặt doanh trại, nơi ở ở chỗ cố định (`campaign`, `chuong2`–`chuong5`, `caoLo`, `bacThanh`, `phuSa`, `hoKimQuy`, `congThanh`, `giong`, `thuThach`, `maVien`) phải kiểm lại chỗ vừa móng mới, đặt theo mốc ở `testmap.ts`.

### Hình

**Bản vẽ doanh trại 8×8** (16×16 ô con, cách đọc như `docs/bo-cuc-cong-trinh.md`; đã vẽ ở PR 2, bản cuối chép sang đó). So với bản nháp đã duyệt, khi vẽ thật có đổi mấy chỗ (ghi ở cuối mục này):

```
# # # # # # # C C # # # # # # #
# H H H H H . C C . I I I I I #
# H H H H H . , , . I I I I I #
# J J . D D D D D D D D . L L #
# J J . D D D D D D D D . L L #
# J J . D D D D D D D D . L L #
# J J . D D D D D D D D . L L #
C C . . . . . , , . . . . . C C
C C . . s . s , , s . s . . C C
# K K . . . . , , . . . . o . #
# K K . s . s , , s . s . o . #
# K K . . . . , , . . . . o . #
# K K . s . s , , s . s . . . #
# T T . . . . , , . . . b . b #
# T T g g f . C C . . . . . . #
# # # # # # # C C # # # # # # #
```

- `#` tường bao: cấp 1–2 rào cọc tre vót nhọn; từ cấp 3 tường đất nện thấp chân kè đá, đỉnh tường có mái tranh nhỏ hai mái.
- `C` cổng: cấp 1 chỉ cổng trước, cổng tre có vải đỏ; cấp 2 cổng trước thành lầu cổng (bốn cột chân, sàn lầu lan can đỏ, chòi mái tranh cong, cờ đuôi nheo đỏ); cấp 3 thêm lầu cổng sau, trái, phải. Mỗi lầu cổng một lính gác đứng trên sàn lầu nhìn ra ngoài; cấp 1 lính gác đứng trong cổng tre.
- `H I J K L` nhà dài để trống không vách của năm doanh, theo thứ tự doanh (tướng thứ nhất `H`, thứ hai `I`...); đợt 8 của bản rà soát thêm nhà `M` trước bên phải cho Hai Bà ở chung (doanh thứ sáu, thứ bảy), mỗi bà một cờ ở hai đầu nhà (`docs/bo-cuc-cong-trinh.md`). Mỗi nhà hiện khi có tướng thứ ấy, không theo cấp; góc nhà nhìn ra sân cắm cờ hiệu màu tướng: Lạc tướng đỏ, Gióng chàm, Sơn Tinh xanh núi, An Dương Vương vàng, Cao Lỗ đồng đỏ, Trưng Trắc đỏ thắm, Trưng Nhị vàng nghệ.
- `D` cấp 2, đài tướng 4 × 2 ô: nền đất đắp kè đá, sàn ván có mạch, chiếu cói viền đỏ mỗi chỗ tướng, lan can đỏ phía sau và hai đầu, bậc đá giữa xuống lối sân, một lọng đỏ giữa mép sau. Tướng đứng thành hàng trên đài nhìn ra sân: Trưng Trắc cưỡi voi đầu trái, Gióng cưỡi ngựa sắt, Sơn Tinh, Trưng Nhị cưỡi voi đầu phải (`doanhTraiHeroSpot`). Cấp 1 chưa có đài thì tướng đứng ở chỗ ấy trên sân.
- `s` lính tập, ba hàng bốn người hai bên lối giữa: cấp 1 bốn người (hàng giữa), mỗi cấp thêm hai (hàng sau rồi hàng trước, người trong trước), cấp 5 mười hai người. Theo tỉ lệ giáo binh, cung thủ, lính nỏ đã luyện (voi chiến ở chuồng voi), không quá số lính đang có, cầm binh khí đúng bậc đã rèn. Hai tư thế đổi nhau theo nhịp: giáo binh thế thủ rồi đâm, cung thủ giương rồi buông, lính nỏ lên dây rồi bắn.
- `o` cấp 3, ba cọc rơm tập đâm. `b` cấp 3, hai bia rơm tròn.
- `g` giá giáo đồng; có lính nỏ (chương 4) thì giá giáo ngắn lại, cạnh đó giá treo hai cây nỏ.
- `,` lối từ cổng sau tới nhà dài, từ cổng trước vào tới bậc đài (cấp 4 lát đá có mạch). `f` cấp 4, cột cờ lớn chân kè đá, cờ đỏ viền vàng.
- Sân tập đất nện sẫm hơn sân; cấp 4 kẻ ô bằng vạch vôi. Cấp 5 có `T`, chòi trống trận với trống đồng, thang tre quay ra sân.

Đã đổi so với bản nháp: đài tướng sâu 2 ô thay vì 1 ô (voi, ngựa sắt dài gần 2 ô, đài 1 ô thì chân thú chìa khỏi đài), nên lính tập dời xuống ba hàng phía trước, chừa lối giữa từ cổng trước tới bậc đài; giá binh khí, cột cờ dời sát tường trước cho khỏi che lính hàng trước; hai lọng ở hai đầu đài đâm vào mái nhà dài và cờ hiệu nên thay bằng một lọng giữa mép sau (voi Hai Bà đã có lọng riêng).

**Lính tập nhẹ máy.** Mỗi tư thế dựng một bản tĩnh (`bakeSoldier`), cả sân mỗi tư thế gộp một lưới mỗi chất liệu (4 lệnh vẽ), không đổ bóng; World cho hai nhóm hiện thay nhau theo nhịp (`userData.drill`, `DRILL_BEAT` 1,4 lần mỗi giây). Thu nhỏ dưới `LITE_ZOOM` thì đứng yên. Lính tập dùng đúng hình lính ra trận (cùng độ chi tiết, cùng bậc binh khí), đã nặn sẵn và có trong kho, nên không phải nặn thêm. Có trận giữ kinh đô thì lính tập đã ra trận, sân để trống (cũng đỡ nặng máy lúc trận); lính chết giữa trận thì doanh trại không dựng lại (đỡ giật hình), hết trận mới vẽ theo số lính còn.

**Nơi ở 4×4** (8×8 ô con; đã vẽ ở PR 3, bản vẽ ở `docs/bo-cuc-cong-trinh.md`). Cùng kiểu với doanh trại: rào cọc vót nhọn quanh mép, lầu cổng giữa mặt trước có lính gác, một nhà lính ở góc sau bên trái, sân tập ở giữa. Đồ tập theo binh chủng:
- trại giáo: lều chữ A lớn, giá giáo, hai cọc rơm, hai giáo binh đâm cọc;
- trại cung: lán một mái, hai bia rơm ở mép trái, vạch bắn, hai cung thủ bắn sang bia;
- chuồng voi: mái chóp lớn, cọc buộc voi, máng nước, đống cỏ, thân chuối; một voi nghỉ dưới mái, một voi ra sân;
- trại nỏ: lán mái ngói có giá treo nỏ, nỏ lớn trên giá, bia gỗ, ụ tập lên dây; một lính nỏ quỳ nhắm bia, một lính đứng trên ụ lên dây.

Lính, voi cầm binh khí, mặc giáp đúng bậc đã rèn của binh chủng ấy (`LotOpts.tier`; World dựng lại khi rèn bậc mới), cùng cỡ lính tập ở doanh trại, gộp một lưới mỗi chất liệu (`gopHinh` ở `congTrinh/trai.ts`): lính không đổ bóng như lính tập, voi có bóng. Phần chung (rào, lầu cổng, lối, gộp hình) ở `congTrinh/trai.ts`, doanh trại dùng chung.

**Ngân sách tam giác**:
- doanh trại 8×8 không quá 30 nghìn tam giác màu (60 nghìn kể cả viền), chưa kể lính tập;
- 12 lính tập không quá 40 nghìn kể cả viền;
- mỗi nơi ở 4×4 không quá 12 nghìn màu.

Cuối game: thay năm trại cũ (chừng 35 nghìn kể cả viền) và bốn nơi ở (chừng 60 nghìn) bằng chừng 200 nghìn. Kể cả bóng là thêm chừng 150 nghìn mỗi khung, chưa tới 4% khung Điện 8. Đo lại bằng script đo tam giác theo nhóm cảnh khi làm.

**Đo được ở PR 2** (một tư thế lính tập đang hiện, năm doanh, có giá nỏ):

| Cấp | Trại (màu / kể cả viền) | Lính tập kể cả viền |
|---|---|---|
| 1 | 6,4 / 12,9 nghìn | 4 người, 33 nghìn |
| 3 | 16,8 / 33,6 nghìn | 8 người, 66 nghìn |
| 5 | 17,6 / 35,3 nghìn | 12 người, 100 nghìn |

- Trại trong ngân sách. Lính tập vượt: mỗi lính chừng 8 nghìn tam giác kể cả viền (hình lính ra trận). Nặn riêng bản thô cho lính tập chỉ bớt chừng một phần ba (độ chi tiết 0,3 vẫn còn 5–6 nghìn, vì đầu và đồ đeo không giảm theo), lại phải nặn thêm hình mới lúc chơi, nên giữ hình lính ra trận.
- Lính tập không đổ bóng. Mười hai lính thêm chừng 100 nghìn tam giác mỗi khung, chừng 2% khung Điện 8 (4,5 triệu). Nếu máy yếu thì bớt số lính tập mỗi cấp.

**Đo được ở PR 3** (tam giác màu, chưa kể viền; viền gấp đôi số này):

| Nơi ở | Nhà, rào, đồ tập | Lính, voi | Cả nơi ở | Dáng cũ |
|---|---|---|---|---|
| Trại giáo | 2,2 nghìn | 9,0 nghìn (2 lính) | 11,2 nghìn | 5,0 nghìn |
| Trại cung | 3,1 nghìn | 7,7 nghìn (2 lính) | 10,8 nghìn | 4,8 nghìn |
| Chuồng voi | 2,7 nghìn | 15,2 nghìn (2 voi) | 17,9 nghìn | 8,2 nghìn |
| Trại nỏ | 3,1 nghìn | 10,3 nghìn (2 lính, nỏ lớn) | 13,4 nghìn | 5,9 nghìn |

- Phần nhà trong ngân sách 12 nghìn. Lính, voi là hình ra trận như lính tập nên nặng hơn; bốn nơi ở thêm chừng 30 nghìn tam giác màu (60 nghìn kể cả viền) so với dáng cũ, chừng 1,3% khung Điện 8.

**Phải làm theo** khi đổi hình:
- `congTrinh/doanhTrai.ts` vẽ lại (đã làm); nơi ở vẽ lại trong các tệp riêng `traiGiao.ts`, `traiCung.ts`, `chuongVoi.ts`, `traiNo.ts` (đã làm), phần chung ở `trai.ts`;
- chỗ tướng: `DOANH_TRAI_HERO` thành nhiều chỗ (`doanhTraiHeroSpot`); `postSpot`, `haiBaSpot`, `barracksSpot` ở `world.ts` (đã làm);
- World vẽ doanh trại theo state (`campOpts` ở `world.ts`: các doanh, lính tập, giá nỏ; đổi thì dựng lại, `BuildingView.camp`);
- chạy `node scripts/anh-cong-trinh.mjs`; `footprint.test.ts`;
- chụp kiểm tra cấp 1, 3, 5 và cảnh có năm doanh.

### Giao diện

- **Bảng doanh trại** giữ bốn thẻ:
  - **Quân** như cũ;
  - **Giữ kinh đô**: một danh sách − + mỗi binh chủng, nút Bố trí tự động, số quân dự trữ, lời "Giặc tới thì lính ra từ cổng trại gần giặc nhất (từ cấp 3 trại có bốn cổng)";
  - **Tướng**: các tướng ở trại, mỗi tướng ghi "doanh thứ n" (tướng thứ sáu, bảy ghi ở trại nhưng không thêm chỗ), chỗ đứng (đứng trước Điện, cưỡi voi trên đài tướng) và nút Xem; nữ tướng ở trại; không còn nút giao;
  - **Trại**: lời tả, cấp, nền, "Doanh trại giữ x chỗ: n doanh, mỗi doanh y chỗ", dời, xoay, nâng cấp.
  Dòng trên cùng ghi "Quân trong doanh trại (n doanh): x/y chỗ".
- **Bảng Xây dựng**: doanh trại một cái. Lời tả: "Đại doanh của cả kinh đô: nơi các tướng ở, lính tập và điều binh. Mỗi tướng về thêm một doanh, nuôi thêm quân dự trữ. Giặc tới thì quân ra từ cổng gần giặc…".
- **Lạc hầu**: bản lưu cũ đã gộp trại thì báo một lần (xem bản lưu 26).

### Không làm

- Không đổi `FIELD_CAP`, `GUARD_CAP`, quân mẫu các màn, độ khó phó bản.
- Không tự trải đường quanh trại như trong hình: người chơi tự trải (đường đi đã có).
- Không lấy mái ngói xanh, cột đỏ kiểu cung điện phương Bắc.

### Thứ tự làm

1. **PR 1 (#82), kế hoạch, luật và bản lưu 26** (đã làm): một trại, chỗ quân theo số tướng, bố trí một danh sách, cổng ra trận, nữ tướng, móng mới của trại và nơi ở, mẫu kinh đô, giao diện, test. Hình tạm: dáng cũ phóng theo móng mới (`footScale`).
2. **PR 2, hình doanh trại 8×8** (đã làm, cùng PR #82): bản vẽ vào `docs/bo-cuc-cong-trinh.md`, tường, lầu cổng, đài tướng, nhà dài theo doanh, lính tập, ảnh công trình, chụp kiểm tra.
3. **PR 3, hình bốn nơi ở 4×4** (đã làm, cùng PR #82): bản vẽ vào `docs/bo-cuc-cong-trinh.md`, khuôn viên chung với doanh trại, lính, voi theo bậc binh khí, trại nỏ lần đầu vẽ trên móng, ảnh công trình, chụp kiểm tra.

## Dân gánh hàng về kho (chủ dự án chọn, đã làm PR 1, 2, 3)

Chủ dự án muốn người dân đem vật liệu, nông sản về kho hoặc tới nơi sản xuất. Trước đây của làm ra cộng thẳng vào kho mỗi phút, dân chỉ đứng làm tại công trình, đường đi chỉ để nhìn.

### Đã chốt (chủ dự án chọn)

1. **Luật vận chuyển thật**: công trình xa nơi nhận hàng thì làm ra ít hơn. Phương án bỏ: chỉ để nhìn; có thưởng nhẹ khi nối đường.
2. **Người làm tự gánh**: chính dân đang làm ở công trình thay nhau gánh hàng đi rồi quay về, không thêm đội gánh hay dân rảnh phải quản lý. Phương án bỏ: kho có đội gánh theo cấp; dân rảnh đi gánh.
3. **Đều mỗi phút, theo quãng đường**: kho vẫn tăng đều như cũ, mỗi công trình nhân thêm hệ số gánh theo đường đi tới nơi nhận gần nhất. Không có hàng nằm dọc đường, **bản lưu không đổi**, lúc vắng tính y như lúc chơi. Phương án bỏ: hàng dồn ở sân công trình, mỗi chuyến gánh tới kho mới nhảy số (phải lưu hàng tồn, lúc vắng tính xấp xỉ).
4. **Mức vừa**: gần đủ 100% như trước, xa dần thì giảm, thấp nhất 50%. Phương án bỏ: nhẹ (thấp nhất 75%), nặng (không sàn, không lối thì không được gì).
5. **Ưu tiên đường đã trải**: dân tìm đường né công trình, sông; ô có đường đi nhanh gấp đôi. Phương án bỏ: chỉ né vật cản; chỉ đi trên đường.
6. **Người gánh là người làm của chính công trình** (chủ dự án hỏi: dân rời ruộng thì ruộng trống): số người đứng làm cộng số người đang đi gánh luôn bằng số dân đã giao. Từ 2 người trở lên thì thay phiên, công trình không bao giờ trống; 1 người thì làm một lúc rồi gánh đi, công trình trống trong lúc ấy.
7. **Công trình không vẽ lại cả dáng** (chủ dự án hỏi): chỉ thêm chỗ nhận hàng ở kho (PR 2). Bến, làng chài, bến khơi vốn có khe sân ở hàng sau phía bờ, người gánh ra lối ấy nên không phải sửa. Đống hàng chờ gánh ở công trình sản xuất thì thôi: các công trình ấy vốn đã bày hàng (đá xẻ, ván gỗ, thúng cá, bó lúa), lại có người gánh đi lại.
8. **Thợ vác vật liệu là hai thợ giàn giáo thay phiên** (PR 3): một thợ đi tay không tới kho, Điện gần nhất, vác về đúng thứ công trình cần; giàn giáo lúc nào cũng còn một thợ. Chỉ để nhìn (của đã trả lúc bắt đầu xây). Phương án bỏ: thêm một thợ riêng mỗi việc.
9. **Tô vùng gánh đủ 100% một màu** (PR 3): vùng có sẵn một màu, phần nơi nhận mới phủ thêm (hay vùng của nơi đang chọn) màu sáng hơn; thanh dưới vẫn ghi % chính xác. Phương án bỏ: ba nấc màu (100%, 75–99%, dưới 75%).
10. **Làm thêm** (chủ dự án chọn cả ba, PR 3): mùa Tết người bếp đội mâm bánh lên Điện; áp mẫu kinh đô trải sẵn đường; chạm chọn kho, Điện (và bếp) cũng tô vùng.
11. **Tường chắn hẳn, chỉ qua cổng** (chủ dự án báo "dân gánh đang đi xuyên tường thành", sau PR 3): lũy tre, thành đất, thành Cổ Loa còn nguyên chắn dân gánh như móng công trình; dân chỉ qua cổng thành, chỗ hở trong tường hay đoạn đã hư. Kinh đô vây kín mà không có cổng thì công trình ngoài tường ở mức sàn 50% (chủ dự án chấp nhận cân bằng đổi nhiều). Lũy tre chắn như thành (chủ dự án chọn). Mẫu Cổ Loa chừa lối theo cả hai cách (chủ dự án chọn): cổng thành tối đa 4 từ Điện 5 (trước là 2 ở Điện 5–7) để vòng giữa cũng có cổng, và một cặp kho ngoài vòng ngoài gần bến cho bến, ruộng (kho ngoài thành dễ bị giặc phá, cướp hơn). Đấu thành: kinh đô máy Điện 7 (mẫu Cổ Loa) có bốn cổng thì quân đánh kẹt ở cổng, nên đòn công thành ở Điện 7 nâng từ ×1 lên ×2,2 (chủ dự án chọn; mục Đấu thành). Phương án bỏ: trèo qua tốn 1 ô (bản PR 1, nhìn như đi xuyên tường); trèo qua tốn thêm ô; lũy tre trèo qua được, thành thì không; chỉ thêm cổng vòng giữa (bến phía sông vẫn đi vòng xa, còn chừng 55%); chỉ thêm kho ngoài thành; kinh đô máy Điện 7 giữ hai cổng (nửa quân lại được 0,83 sao, quá dễ); để nguyên số, hạ mức canh Đấu thành.

### Luật (`src/game/vanChuyen.ts`, số ở `GANH` trong `defs.ts`)

- **Nơi nhận**: Điện và mọi kho thóc còn nguyên (kho hư, kho đang dựng không nhận). Nguyên liệu Tết (nếp, đậu lá dong, thịt lợn) gánh tới bếp gói bánh còn nguyên hay về kho cho bếp lấy, nơi nào gần thì về đó (`GANH_BEP`); chưa có bếp thì chưa mất gì.
- **Ai gánh**: mọi công trình có chỗ làm, trừ bếp (bánh để ở gác bếp). Điện tự làm ra, bản làng bên kia sông, thuyền buôn, thưởng không gánh.
- **Quãng đường**: chi phí đường đi ngắn nhất (8 hướng, không cắt góc) từ ô sát móng công trình tới ô của nơi nhận gần nhất:
  - ô đất trống, đồ trang trí, đê, cổng thành, cống đê, bẫy, bậc lên thành, công trình đang hư (kể cả đoạn lũy, thành đã hư): 1;
  - ô đường đi (bốn loại như nhau), ô cầu còn nguyên: **0,5**;
  - không đi qua: lũy tre, thành đất, thành Cổ Loa còn nguyên (điều đã chốt 11; PR 1 cho trèo qua tốn 1 ô), sông, rừng chưa phát, móng công trình khác (kể cả đang dựng), cầu hư. Thành đang đắp đè lũy, cổng đang dựng thay đoạn tường thì đoạn cũ vẫn chắn tới khi xong.
- **Hệ số gánh**: trong **14 ô** thì 1; xa hơn thì (12 + 14) / (12 + quãng đường), không dưới **0,5**. Tức 14 ô đất (hay 28 ô đường) còn 100%, 20 ô còn 81%, 30 ô còn 62%, từ 40 ô trở lên còn 50%. Không có lối (bị vây kín không chừa chỗ) cũng 50%. (Định 12 ô; đo bốn mẫu kinh đô thì nâng 14 để mẫu nào cũng trung bình từ 88% trở lên.)
- **Áp vào**: gạo, vỏ ốc, đất đá, sắt, gỗ của công trình (`outputIn`), cá làng chài và cá biển (`fishIn`, `fishPerMinute`), nguyên liệu Tết (`bakeRates`). Nhân thêm vào sau đặc sản đất, phù sa; đền, phúc lành cộng như cũ. Công trình bên kia sông mà cầu hư thì vẫn 0 như cũ.
- Quãng đường tính lại khi công trình, đường đi, đất đã mở, công trình hư đổi (ghi nhớ theo dấu vết danh sách công trình).

### Nhịp (đo bằng `node scripts/kinh-te.mjs`)

Người chơi mô phỏng xếp gọn quanh Điện, trung bình hệ số gánh 99,5%: mốc lên Điện 2–10 y như trước (7,4; 25,2; 49,6; 82,4 phút… Điện 10 ở 587,5 phút); tường chắn hẳn (điều đã chốt 11) cũng không đổi, vì lũy của người chơi mô phỏng rải từng ô. Trung bình mỗi cấp Điện của mẫu kinh đô (chưa tính đường mẫu trải thêm): Phong Châu 89–100%, Đê bao 97–100% (tường chắn không đổi gì: lũy Phong Châu chạy dọc bìa khung, Đê bao không có tường); Cổ Loa Điện 5–10: 97,8; 99,4; 94,4; 91,1; 91,1; 89,9%; Cổ Loa giữ sông 98,9; 99,9; 91,2; 93,1; 95,0; 92,6% (dân trèo qua tường thì 98–100%; tường chắn mà mẫu không chừa lối thì chỉ còn 54–62%). Còn thấp là bến, làng chài, bến khơi phía sông xa cặp kho ngoài thành (56–87%); áp mẫu thì đường mẫu trải thêm kéo gần lại. Thử cho mẫu đặt kho ra gần công trình xa lúc làm PR 1 thì lệch cân bằng Đấu thành với kinh đô máy, nên bỏ; nay mẫu Cổ Loa có cặp kho ngoài thành thì đo lại Đấu thành, nâng `siege` Điện 7 (mục Đấu thành). Kinh đô người chơi trải rộng thì trải đường, dựng thêm kho gần cụm công trình xa; vây tường kín thì chừa khe, dựng cổng hay dựng kho bên ngoài.

### Giao diện

- Bảng công trình có người làm: dòng "Gánh về kho: N ô · X%" (nguyên liệu Tết: "Gánh tới bếp, kho"); dưới 100% thì kèm lời khuyên trải đường, dựng kho gần; không có lối thì báo lý do.
- Thanh đặt, dời công trình: "🧺 Gánh về: X%" của chỗ đang đặt (`ganhPreview`).
- Lạc hầu báo một lần khi lần đầu có công trình đang có người làm mà làm ra chưa đủ vì xa (`needsGanhHint`, khóa `ganh` trong `hinted`).

### Hình: dân gánh hàng trên đường (`src/render/ganhHang.ts`, `doGanh.ts`; PR 2)

- **Không có người mới**: người đi gánh là một trong số người đang làm, rời chỗ đứng ra đường rồi về lại đúng chỗ ấy. Số người đứng làm cộng số người đang đi luôn bằng số người hiện ở công trình. Vì không thêm người nên không cần trần số người gánh trên màn hình; người ngoài khung nhìn thì ẩn như dân đứng ở công trình.
- **Lịch thay phiên** (`chuyenGanh`): một người làm thì làm 14 giây (`LAM_S`) rồi gánh đi, công trình trống trong lúc ấy. Từ hai người thì thay phiên, mỗi lúc một người đi, người trước về 3 giây (`NGHI_S`) người kế mới đi; từ 6 người (`HAI_LUOT`) thì hai người so le nửa nhịp. Công trình có từ hai người không bao giờ trống. Mỗi công trình lệch nhịp theo mã, cho người gánh khỏi đi cùng lúc.
- **Tuyến** (`tuyenGanh`): ra từ lối của công trình (ô con lối đi `,` hay sân trống `.` ở viền bản vẽ ô con gần đường nhất; bến, làng chài ra khe sân hàng sau phía bờ), đi đúng các ô của luật (`duongGanh`), vào lối của nơi nhận (kho, Điện có bản vẽ ô con). Mỗi ô tốn thời gian theo chi phí ô của luật: 1,1 giây một ô đất (`GIAY_MOI_O`), ô đường đi, cầu nhanh gấp đôi. Công trình sát ngay nơi nhận thì không ai phải đi.
- **Một chuyến** (`viTri`): đi từ chỗ đứng làm ra lối, gánh hàng tới nơi nhận, đứng đổ hàng chừng 1,6 giây (`DO_HANG_S`), rồi đi tay không về. Bước chân theo quãng đã đi cho khỏi trượt; độ cao theo mặt đất, mặt cầu.
- **Đồ gánh theo hàng** (`HANG_OF`, `doGanh.ts`): đòn gánh tre hai thúng tì vai phải, trong thúng là thóc (ruộng lúa, ruộng nếp), vỏ ốc (bến), đá (bãi đất đá), thỏi sắt (lò rèn), cá (làng chài, bến khơi), lá dong (vườn), thịt (chuồng lợn); xưởng mộc vác bó gỗ trên vai trái. Đòn gánh của đoàn dân rút ở Cấm Khê dùng chung hàm này (thóc và rau), dáng y như cũ. Đồ gánh không đổ bóng, như dân.
- **Khi nào thôi gánh**: có trận trên kinh đô (giữ kinh đô, Đấu thành), giặc sắp tới, hay đang xem bãi chiến thì mọi người về chỗ làm. Ban đêm vẫn gánh (như điều đã chốt ở mục Ngày đêm: dân vẫn làm ban đêm).
- **Kho thóc** có chỗ nhận hàng sát lối vào (`b` trong bản vẽ ô con ở `docs/bo-cuc-cong-trinh.md`): hai bao thóc, một thúng vun đầy.
- Test `src/render/ganhHang.test.ts`; cảnh chụp `node scripts/chup.mjs ganh-hang` (một ruộng dời ra xa, nửa đường có đường đất, tua đồng hồ cảnh tới lúc người gánh ở giữa đường); `window.__debug.ganh()` cho công trình nào có tuyến, ai đang đi, ở đâu.

### Tới nơi sản xuất (PR 3, chỉ để nhìn; `src/render/ganhHang.ts`, `doGanh.ts`)

- **Hai chiều mang hàng** (`ChieuGanh`): `di` gánh hàng tới nơi nhận rồi đi tay không về (của làm ra, mâm bánh); `ve` đi tay không tới nơi nhận, lấy hàng rồi mang về (thợ vác vật liệu, người bếp gùi nguyên liệu). Đứng ở nơi nhận thì nửa sau mới có hàng (`coHang`). Lịch thay phiên, chỗ đứng theo giờ như PR 2.
- **Thợ vác vật liệu** (`tuyenXay`): công trình đang dựng mới hay đang nâng có giàn giáo hai thợ; hai thợ thay phiên đi từ mép móng (giàn giáo không có bản vẽ ô con) theo tuyến luật tới kho, Điện gần nhất (`duongTu` ở `vanChuyen.ts`), vác về đúng thứ công trình cần (`vatLieu`): thứ nhiều nhất trong gỗ, đất đá, sắt của giá dựng hay giá cấp tới; không có thì bó tre. Nâng kho, nâng Điện (vật liệu có sẵn ngay đó) và công trình sát nơi nhận thì không ai đi. Tường (lũy, đê, thành, bẫy) không có thợ đứng nên không vác (mỗi ô xong trong vài giây).
- **Người bếp** (`viecBep`):
  - Ruộng nếp, vườn đậu lá dong, chuồng lợn đang có người làm mà nguyên liệu gánh về kho, Điện (nơi ấy gần hơn bếp): người bếp đi tay không tới kho, Điện gần bếp nhất, gùi nguyên liệu về (nếp, lá dong, miếng thịt vun trên miệng gùi sau lưng; gùi có sẵn trên dáng người bếp).
  - Tết đang mở và gác bếp có bánh (hay đã dâng): người bếp đội mâm gỗ có bánh chưng, bánh giầy lên Điện (tuyến riêng tới Điện), tay phải đỡ mâm, rồi đi tay không về. Tết mở, đóng thì cảnh vẽ lại ngay (cảnh Tết trước Điện cũng hiện đúng lúc).
- **Đồ mang mới** (`doGanh.ts`): bó tre ba cây có đốt vác vai trái (`boTre`), nguyên liệu trên miệng gùi (`guiDay`), mâm bánh đội đầu (`mamDoi`, dùng `banhChung`, `banhGiay` của bếp).
- Cảnh chụp `vac-lieu`, `bep-gui`, `tet-mam`; `window.__debug.ganh()` kể cả giàn giáo (`type: 'xay'`), hàng, chiều, hai đầu tuyến.

### Tô vùng gánh đủ 100% (PR 3; `vungGanh` ở `vanChuyen.ts`, `World.setGanhZone`)

- **Đặt, dời công trình có người gánh hàng**: tô màu kem vùng mà móng đè lên hay chạm vào thì gánh đủ 100% (nguyên liệu Tết: vùng của bếp và kho; chưa có bếp thì không tô vì đâu cũng đủ). Khớp với số % ở thanh dưới (`ganhPreview`).
- **Đặt, dời kho, bếp, Điện**: vùng có sẵn màu kem; phần nơi mới phủ thêm màu xanh (chỉ khi chỗ đang đặt hợp lệ).
- **Chạm chọn kho, Điện, bếp còn nguyên**: vùng riêng của nơi ấy màu xanh, phần còn lại của vùng màu kem. Kho hư không tô.
- Ô tô là ô đi qua được, trong 14 ô (`GANH.gan`) của nơi nhận. Vùng một nơi nhận tính bằng Dijkstra có ngưỡng; lưới bỏ công trình đang dời được ghi nhớ, nên bóng công trình nhích từng ô không phải dựng lại lưới.
- Cảnh chụp `ganh-vung` (đang đặt kho), `ganh-vung-chon` (chọn kho).

### Mẫu kinh đô trải sẵn đường (PR 3; `traiDuong` ở `mau.ts`)

> Đã thay bằng khung đường của mẫu (mục Mẫu kinh đô: khung đường): áp mẫu trải đúng đường của mẫu, không dò theo tuyến gánh nữa. Phần dưới giữ để biết lịch sử.

- Áp mẫu thì trải thêm đường đất (`duongDat`, 2 vỏ ốc một ô) nối công trình làm ra hàng ở xa với kho, Điện: dựng kinh đô giả sau khi áp mẫu, lấy tuyến gánh của mọi công trình chưa đủ 100% (xa nhất trước), trải lên ô trống của tuyến từ phía nơi nhận ra (khúc gần kho, Điện các tuyến dùng chung) vừa đủ cho quãng đường về trong 14 ô; lặp tối đa 4 lượt vì có đường thì người gánh đổi lối. Không quá giới hạn đường theo cấp Điện (trừ đường đã có).
- Đường xong ngay như khi tự trải, không vào việc của tốp thợ; mẫu chỉ còn việc trải đường thì không cần tốp rảnh. Bảng Mẫu kinh đô ghi "trải N ô đường gánh hàng"; bản đồ thu nhỏ kinh đô có màu ô đường.
- Chỉ ở kế hoạch áp mẫu (`planMau`), không ở chỗ của mẫu (`mauSlots`): kinh đô máy Đấu thành dựng từ `mauSlots` không đổi; trận bỏ qua đường, bản chụp không chụp đường, nên Đấu thành không đổi.
- Đo (`sapxep.test.ts` canh không công trình nào kém đi, áp lần hai không còn gì): Phong Châu Điện 6–10 trung bình 93% → 99–100%, trải 79–162 ô; Đê bao, Cổ Loa, Cổ Loa giữ sông trải 1–48 ô, trung bình lên 99,7–100%. Phong Châu Điện 8 còn công trình thấp nhất 82% (xa quá 28 ô đường).

### Thứ tự làm

1. **PR 1, luật và số liệu** (đã làm): `vanChuyen.ts`, nối vào sản lượng, cá, nguyên liệu Tết; bảng công trình, thanh đặt, Lạc hầu; test `vanChuyen.test.ts`.
2. **PR 2, dân gánh hàng đi trên đường** (đã làm, cùng PR với PR 1 vì PR 1 chưa gộp): người làm rời chỗ đứng gánh hàng theo đúng tuyến của luật, đồ gánh theo loại hàng, chỗ nhận hàng ở kho; chụp kiểm tra.
3. **PR 3, tới nơi sản xuất và tiện ích** (đã làm): thợ vác vật liệu tới công trình đang xây, người bếp gùi nguyên liệu từ kho, mùa Tết đội mâm bánh lên Điện (chỉ để nhìn); tô vùng đủ 100% khi đặt công trình và khi chọn kho, Điện, bếp; áp mẫu kinh đô trải sẵn đường gánh hàng.

## Kế hoạch: trang bị rơi ngẫu nhiên và sáu chỉ số tướng (chủ dự án đã duyệt)

Chủ dự án yêu cầu: thêm bộ trang bị riêng cho các tướng và hệ thống chỉ số tướng đi kèm. Như các kế hoạch trước, được chỉnh số ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

**Hiện trạng** (khảo sát code):
- Sáu tướng đánh trên bãi (`HeroKind`): Gióng, Sơn Tinh, An Dương Vương, Cao Lỗ, Trưng Trắc, Trưng Nhị. Lạc tướng không đứng trên bãi, chỉ có Trống trận. Chỉ số cố định ở `defs.ts` (`GIONG`, `SON`, `ADV`, `CAO_LO`, `TRUNG_TRAC`, `TRUNG_NHI`).
- Tướng mạnh lên chỉ nhờ phần cộng chung, tướng nào cũng như nhau: Đền và phúc lành (`Battle.bonus`), nhánh tướng của huân công (4% mỗi bậc, tối đa 16%). Đòn kỹ năng nhân chung một hệ số (`scale` ở `useSkill`). Binh khí (`ARMS`) chỉ cho lính.
- Đồ sắt của Gióng (`GEAR`) là mốc truyện để thành tráng sĩ, không cộng chỉ số.
- Hai Bà không có bảng truyện riêng: chạm hai bà mở thẻ Trang bị của bảng Tướng.
- Hình kỹ năng đọc thẳng hằng số (`FIRE.length`, `HILL.radius`, `ROCKS.radius`, `LIEN_CHAU.radius`, `HIEU_TRIEU.count` ở `battleView.ts`).
- Luật không dùng `Math.random`: mọi số ngẫu nhiên lặp lại được theo bộ đếm (`cayDa.seq`, `merchant.seq`…).
- Thưởng phó bản: thắng lần đầu đủ thưởng, đánh lại được 30% (`REPLAY_SHARE`), không giới hạn lượt. Thử thách chỉ cho huân công lần đầu. Đồn đánh một lần. Giữ kinh đô không có thưởng.
- Sau Điện 10, gạo, vỏ ốc, đất đá tràn kho; sắt, gỗ dồn lại vì không còn chỗ tiêu.

### Đã chốt (chủ dự án chọn)

- **Đồ rơi ngẫu nhiên**, có kho đồ, lắp tháo giữa các tướng (không chọn bộ cố định rèn ★1–★5 của đề xuất đầu).
- **Bộ riêng, ai mặc cũng được**: mỗi tướng một bộ mang tên truyền thuyết; món nào cũng mặc được cho tướng nào, nhưng hiệu ứng bộ chỉ có khi đúng tướng của bộ mặc.
- **Sáu chỉ số**: ❤️ Máu, ⚔️ Sức đánh, ⚡ Tốc đánh, ✨ Uy lực kỹ năng, 🛡️ Giáp, ⏱ Hồi kỹ năng.
- **Không có cấp tướng.** Sau này chủ dự án thêm cấp chung cho mọi tướng, chỉ có tác dụng trong dã ngoại (xem Kế hoạch: dã ngoại); các trận khác vẫn không có cấp.
- **Rơi ở cả bốn loại trận**: phó bản (kể cả đánh lại), thử thách, đánh đồn, giữ kinh đô.
- **Cường hóa bằng tài nguyên**; đồ thừa phân giải ra sắt.
- **Mở khi Gióng về** (code: khi có tướng đầu tiên về, chơi thường là Gióng thành tráng sĩ); phẩm và chỉ số cao hơn mở dần theo chương.
- **Đấu thành có tính trang bị**, định làm ở PR riêng vì đổi luật máy chủ. Khi làm thì gộp chung PR #100 (xem Thứ tự làm, PR 2): PR #100 cho trận đọc chỉ số đồ của tướng, mà máy chủ chưa kiểm phần ấy trong bản chụp, nên gộp PR #100 trước là mở lỗ hổng.
- Không đổi dáng tướng (giữ quyết định không thêm đồ rối mắt quanh tướng, PR #96, #97); tướng mặc đủ bốn món bộ mình thì vũ khí ánh lên (**đã làm**, xem Giao diện). Lạc tướng chưa có đồ.

### Món đồ

Mỗi tướng bốn ô:

| Ô | Chỉ số chính |
|---|---|
| Vũ khí | ⚔️ Sức đánh |
| Giáp | ❤️ Máu hoặc 🛡️ Giáp (rút ngẫu nhiên) |
| Phục sức (thú cưỡi, áo, miện) | ⚡ Tốc đánh hoặc ⏱ Hồi kỹ năng |
| Bảo vật | ✨ Uy lực kỹ năng |

Sáu bộ, tên món theo ô:

| Bộ | Của tướng | Vũ khí | Giáp | Phục sức | Bảo vật |
|---|---|---|---|---|---|
| Phù Đổng | Gióng | Roi sắt | Giáp sắt | Ngựa sắt | Tre đằng ngà |
| Tản Viên | Sơn Tinh | Gậy thần | Giáp đồng hoa văn | Áo choàng lá rừng | Đá thiêng Tản Viên |
| Cổ Loa | An Dương Vương | Nỏ thần | Giáp đồng | Miện vàng | Sừng tê bảy tấc |
| Cao Lỗ | Cao Lỗ | Nỏ liên châu | Giáp da khảm đồng | Bao tên đồng | Tù và |
| Trưng Trắc | Trưng Trắc | Gươm đồng | Giáp ngực đồng | Voi trận đệm đỏ | Ấn Trưng Vương |
| Trưng Nhị | Trưng Nhị | Cung sừng | Áo giáp vàng | Voi trận đệm vàng | Cờ chim Lạc |

Một món gồm: ô, bộ, **phẩm** (Thường, Tốt, Quý, Huyền thoại; khung xám, xanh lá, tím, vàng), **cấp đồ** (chương nơi rơi, 1–5), chỉ số chính, 0/1/2/3 chỉ số phụ theo phẩm (rút ngẫu nhiên, không trùng nhau và không trùng chỉ số chính), mức cường hóa, khóa (khỏi lỡ tay phân giải), tướng đang mặc. Code đặt tên `trangBi`, `Mon` cho khỏi lẫn với `GEAR` của Gióng.

Giá trị (dự kiến):
- Chỉ số chính ở +0, cấp đồ 1: Thường 2%, Tốt 3%, Quý 4%, Huyền thoại 5%.
- Hệ số theo chỉ số: Máu, Sức đánh, Uy lực ×1; Giáp, Tốc đánh ×0,6; Hồi kỹ năng ×0,5.
- Hệ số cấp đồ (chương 1–5): 1; 1,3; 1,6; 1,9; 2,2.
- Chỉ số phụ: 1–2% (rút theo 5 nấc) × hệ số theo chỉ số × hệ số cấp đồ.
- Ví dụ: vũ khí Huyền thoại chương 5 +10 cho chừng +22% Sức đánh. Để so: huân công tối đa +16% máu, sức đánh, kỹ năng.
- Trần tổng mỗi tướng: Giáp 40%, Hồi kỹ năng 30%, Tốc đánh 50%.

### Rơi đồ

Mỗi lần rơi tối đa một món:

| Nguồn | Có rơi | Thường | Tốt | Quý | Huyền thoại |
|---|---|---|---|---|---|
| Phó bản thắng lần đầu | 100% | 0 | 60 | 30 | 10 |
| Phó bản đánh lại | 60% | 55 | 30 | 12 | 3 |
| Thử thách thắng lần đầu | 100% | 0 | 0 | 70 | 30 |
| Thử thách đánh lại | 80% | 20 | 45 | 27 | 8 |
| Dẹp đồn (một lần) | 100% | 0 | 0 | 60 | 40 |
| Giữ kinh đô thắng | 35% | 55 | 30 | 12 | 3 |

- Phẩm tối đa theo chương của trận: chương 1 Tốt, chương 2 Quý, chương 3 trở đi Huyền thoại. Rút cao quá thì hạ xuống trần.
- Cấp đồ: phó bản, thử thách theo chương của màn; đồn theo chương của bậc đồn (`CAMPS[bậc].chapter`); giữ kinh đô theo chương đang chơi.
- Bộ rơi ra: phó bản, thử thách rơi bộ của chương màn ấy (chương 1 Phù Đổng, 2 Tản Viên, 3 Cổ Loa, 4 Cao Lỗ, 5 Trưng Trắc hoặc Trưng Nhị), để người chơi cày đúng bộ mình cần; giữ kinh đô, đồn rơi bộ của một tướng đã về.
- Số ngẫu nhiên lặp lại được theo bộ đếm `trangBi.seq`, chỉ tăng khi rút đồ, nên tải lại bản lưu không rút lại được món khác. Luật vẫn không dùng `Math.random`.
- Chưa có tướng nào về (chơi thường: Gióng chưa thành tráng sĩ) thì không rơi, không tốn lần rút.
- Kho đồ tối đa 80 món, kể cả món đang mặc. Kho đầy thì món mới tự phân giải ra sắt, có báo.

### Đo sức mạnh (PR 1)

Người chơi thường (bấm chậm, không Đền, quân mẫu 38 chỗ, tướng như khi đã hết truyện) thắng được ít nhất 2 trong 3 hạt giống khi máu giặc gấp tới mấy lần màn gốc; đo từng nấc 0,1, trần đo ×2,6. Bộ mẫu: bốn món bộ của chính tướng, cấp đồ theo chương của màn, chỉ số phụ nấc giữa. "Bộ cao nhất +10" là phẩm cao nhất của chương (chương 1 Tốt, chương 2 Quý, từ chương 3 Huyền thoại) ở +10, nên ở chương 1, 2 cao hơn trần cường hóa thật một chút.

| Màn | Không đồ | Huân công tướng tối đa | Bộ Quý +8 | Bộ cao nhất +10 |
|---|---|---|---|---|
| 4 | ×2,6 | ×2,6 | ×2,6 | ×2,6 |
| 8 | ×1,5 | ×1,6 | ×1,5 | ×1,5 |
| 12 | ×1,5 | ×1,6 | ×1,8 | ×1,8 |
| 16 | ×1,0 | ×1,1 | ×1,1 | ×1,2 |
| 20 | ×1,4 | ×1,6 | ×1,8 | ×1,9 |
| 24 | ×1,0 | ×1,2 | ×1,3 | ×1,4 |
| 28 | ×1,0 | ×1,1 | ×1,3 | ×1,3 |
| 32 | ×1,0 | ×1,2 | ×1,2 | ×1,3 |
| 36 | ×1,1 | ×1,2 | ×1,5 | ×1,5 |
| 40 | ×1,0 | ×1,2 | ×1,4 | ×1,6 |

- Đủ bộ tốt thì người chơi thường chịu được giặc khỏe hơn chừng 20–60% từ chương 2 trở đi, hơn huân công tướng tối đa (10–20%), nhưng chưa tới mức bỏ qua quân. Đồ chương 1 còn yếu (2–3% mỗi chỉ số), Gióng mặc đủ bộ chương 1 chưa khác rõ.
- Chuẩn độ khó mọi màn, mọi thử thách vẫn tính không có đồ, nên các test cân bằng không đổi.

### Cường hóa, phân giải, lắp tháo

- **Cường hóa** ở lò rèn còn nguyên, xong ngay. Từ +1 tới trần theo phẩm: Thường +4, Tốt +6, Quý +8, Huyền thoại +10. Mỗi nấc +10% chỉ số chính (+10 là gấp đôi); chỉ số phụ không đổi.
- Giá nấc thứ n (đã chốt ở PR 1, `CUONG_HOA_GIA`): gạo 150n, vỏ ốc (vũ khí, phục sức) hay đất đá (giáp, bảo vật) 120n, sắt 18n, gỗ 25n từ +6; nhân hệ số cấp đồ 1, 2, 4, 7, 10. Đo bằng `node scripts/kinh-te.mjs`: sau Điện 10 mỗi giờ gạo tràn kho chừng 123 nghìn, vỏ ốc 69 nghìn, đất đá 27 nghìn (còn 62 nghìn đang tiêu cho nâng cấp), sắt dồn thêm chừng 13 nghìn, gỗ 14 nghìn. Bốn món một tướng lên +10 ở cấp đồ 5 hết 330 nghìn gạo, 132 nghìn vỏ ốc, 132 nghìn đất đá, 40 nghìn sắt, 40 nghìn gỗ: chừng 3 giờ của dư (giá dự kiến ban đầu 200n, 30n sắt, 50n gỗ thì mất 5–6 giờ vì sắt, gỗ).
- **Phân giải** ra sắt theo phẩm và cấp đồ, cộng lại 50% sắt đã tốn cường hóa. Có nút phân giải hàng loạt món Thường, Tốt chưa khóa, chưa mặc.
- **Lắp tháo**: mặc món đang ở tướng khác thì món ấy tự tháo khỏi tướng kia. Mỗi tướng một món mỗi ô.

### Chỉ số tướng

- **Máu, Sức đánh**: gốc × (1 + Đền và phúc lành + huân công tướng + phần đồ).
- **Tốc đánh**: nghỉ giữa hai đòn = gốc ÷ (1 + Tốc).
- **Uy lực kỹ năng**: đòn kỹ năng nhân hệ số của chính tướng làm kỹ năng: (1 + Đền và phúc lành + huân công tướng + phần đồ). Hai Bà mỗi bà một hệ số.
- **Giáp**: sát thương nhận × (1 − Giáp), nhân cùng khiên Rùa Vàng.
- **Hồi kỹ năng**: thời gian hồi × (1 − Hồi).
- **Lực chiến**: một con số tóm tắt, chỉ để xem, luật không đọc; công thức chốt ở PR 1. Đợt 8 của bản rà soát (C4.7, chủ dự án chọn "chỉ tướng và đồ"): Lực chiến và sáu chỉ số ở bảng tướng chỉ tính chỉ số gốc và đồ (đi theo người tới mọi trận); Đền Phù Đổng, phúc lành Trời, huân công nhánh Tướng chỉ cộng ở trận ngoài dã ngoại, Lôi đài (phó bản, thử thách, đánh đồn, giữ kinh đô, Đấu thành, giặc chung, Trừ yêu) nên ghi ở dòng phụ kèm nơi có tác dụng (`ChiSoTuong.den`, `huan`), tướng dã ngoại, tướng truyền thuyết không có dòng ấy.
- Tầm và tốc chạy không đổi. Ngoài bãi vẫn nhân `FIELD.hpMul`. Thử thách Không tướng thì đồ không có tác dụng. Tướng hiển linh vẫn mang đồ.

### Hiệu ứng bộ (chỉ khi đúng tướng của bộ mặc)

| Bộ | 2 món | 4 món |
|---|---|---|
| Phù Đổng | +10% Sức đánh | Phun lửa dài 7 → 9 ô; Nhổ tre vòng 2,5 → 3 ô |
| Tản Viên | +10% Máu | Bốc đồi vùng 2,2 → 2,8 ô; Dời non giữ chân 3 → 4 giây |
| Cổ Loa | +10% Uy lực kỹ năng | Nỏ thần 80 → 100; Rùa Vàng hồi 30% → 40% máu |
| Cao Lỗ | +8% Tốc đánh | Nỏ liên châu vùng 3,5 → 4,2 ô; Lệnh bắn 6 → 8 giây |
| Trưng Trắc | +8% Giáp | Voi xung trận dài 5 → 6,5 ô, choáng 1,5 → 2,2 giây |
| Trưng Nhị | +8% Hồi kỹ năng | Hiệu triệu 5 → 6 nghĩa binh, hồi 15% → 20% máu |

Kỹ năng chưa mở (Nhổ tre trước màn 6, Hiệu triệu trước màn 33…) thì hiệu ứng chờ tới khi mở.

### Giao diện

- **Bảng tướng** kiểu túi đồ game nhập vai (chủ dự án chọn: hình tướng mặc đúng đồ đang đeo, món đồ là mô hình 3D chụp sẵn thành ảnh, một ảnh mỗi món, giữ bốn ô; **đã làm**). Là thẻ Trang bị của bảng Tướng (đợt 6 của bản rà soát, xem mục Khung giao diện ở kinh đô): chạm ô Tướng ở dock mở bảng Tướng (chạm lần nữa thì đóng), nút Trang bị ở bảng truyện từng tướng mở thẳng thẻ này. Vẽ lại thì giữ chỗ đã cuộn.
  - **Bố cục mới** (chủ dự án chọn sau khi xem ảnh mẫu màn Heroes của một game khác và ba vòng mẫu: màn dọc mẫu 3C "túi đồ ba chế độ", màn ngang mẫu Ngang 2 "ba cột, túi đồ luôn hiện"; **đã làm**): bảng phủ cả màn hình, không còn là bảng trượt trên cảnh kinh đô.
    - Ba cột (mẫu Ngang 2; mẫu màn dọc 3C đã bỏ cùng bố cục màn dọc): tướng xếp dọc (chip ảnh bán thân, tên, Lực chiến); thẻ tướng (hình tướng mặc đồ trên nền mặt trời trống đồng, tên, Lực chiến dưới chân) cạnh sáu chỉ số gọn, kỹ năng và nút **Chi tiết chỉ số**, dưới là bốn ô đồ đang mặc và dòng bộ gọn; túi đồ (cuộn riêng) và thanh nút dưới.
    - Túi đồ có ba thẻ chế độ: **Mặc đồ** (chạm món để xem thẻ món: so Lực chiến, Mặc, Tháo, Khóa, Phân giải bấm hai lần, Cường hóa), **Cường hóa** (dấu ▲ trên món cường hóa được ngay; chạm món rồi bấm Cường hóa ở thanh dưới, có giá), **Phân giải** (thẻ viền đỏ cho khỏi nhầm; chạm món để đánh dấu, món khóa và món đang mặc mờ đi; chọn nhanh theo phẩm, Bỏ chọn; thanh dưới ghi số món, số sắt, nút Phân giải bấm hai lần). Thay cho nút phân giải hàng loạt Thường, Tốt cũ.
    - Nút **Mặc mạnh nhất** luôn ở thanh dưới, ghi trước Lực chiến tăng bao nhiêu (mờ khi đang mặc đồ mạnh nhất): mỗi ô chọn món cho Lực chiến cao nhất, tính cả hiệu ứng bộ; **không lấy món tướng khác đang mặc** (chủ dự án chọn), chỉ chọn món chưa ai mặc (`boManhNhat`, `macManhNhat` ở `game/trangBi.ts`).
    - Nút Chi tiết chỉ số thay túi đồ bằng thẻ **Chỉ số** (sáu chỉ số kèm nguồn, kỹ năng, hiệu ứng bộ đầy đủ, liên kết, cấp chung dã ngoại; bảng truyện từng tướng ở thẻ Truyện); nút Về túi đồ để quay lại.
    - Chưa có sao, phẩm của tướng, nút nâng sao (mẫu vẽ chỉ để giữ chỗ; muốn có thì bàn luật riêng).
  - Bốn ô đồ: ô có đồ hiện ảnh món trong khung màu phẩm kèm +cường hóa; ô trống vẽ hình bóng nét mực (gươm, áo giáp, miện lá, ngọc), không dùng biểu tượng chữ. Chạm một ô thì túi lọc theo ô ấy và chọn sẵn món đang mặc; chạm lần nữa thì bỏ lọc.
  - Túi đồ: số món trên trần, chip lọc (Tất cả và bốn ô, vẽ hình bóng), lưới ô đồ nền tối chia trang (15 món một trang), mỗi ô một ảnh món, viền và nền theo phẩm, +cường hóa, dấu tướng đang mặc, khóa. Lọc một ô thì xếp theo Lực chiến khi mặc (món đang mặc đứng đầu); Tất cả thì theo phẩm, chương, cường hóa.
  - **Phẩm**: Thường viền xám, Tốt viền xanh lá có quầng nhạt, Quý viền tím có quầng tím, Huyền thoại viền vàng có quầng vàng và vệt sáng lướt qua (tắt khi máy đặt giảm chuyển động).
  - Thẻ **Chỉ số**: sáu chỉ số kèm phần gốc và đồ, Lực chiến, dòng phụ phần Đền, phúc lành, huân công ở mọi trận trừ dã ngoại, Lôi đài, kỹ năng kèm số của kỹ năng.
- **Ảnh món** (`render/doTuong.ts`, `render/anhDo.ts`): 24 món dựng bằng code theo nét Đông Sơn, phần lớn bằng chính hàm vẽ đồ của tướng mang bộ ấy, nên món trong túi giống đúng đồ tướng mang ra trận. Dựng mới: sừng tê bảy tấc (ngà sẫm dần ra ngọn, bịt vàng, dây thao đỏ), ấn Trưng Vương (ấn vàng hai tầng hoa văn trống đồng, núm chim Lạc, dây thao đỏ), áo giáp vàng (giáp vảy vàng viền đỏ), áo choàng lá rừng (áo choàng màu rừng già phủ lá ở vai, lưng). Giáp, áo choàng treo trên giá gỗ; miện vàng đặt trên gối đỏ; voi trận không lọng cho thấy đệm. Ảnh vuông 256 điểm, nền trong, vẽ sẵn ra `public/anh-do/` bằng `node scripts/anh-do.mjs`; phẩm không vẽ vào ảnh mà do khung.
- **Hình tướng mặc đồ** (`render/hinhTuong.ts`): chỉ để nhìn trong bảng, ra trận tướng vẫn dáng cũ.
  - Món cầm tay, giáp, đồ trên đầu, đồ sau lưng thay phần cùng chỗ của tướng (`ThayDo` ở `heroes.ts`: vũ khí, giáp, mũ miện hay búp lá, áo choàng hay bao tên); thú cưỡi đứng sau lưng chếch sang phải, nhỏ hơn thật cho tướng vẫn là chính; bảo vật lơ lửng bên vai trái trong quầng sáng vàng; cờ chim Lạc, khóm tre đằng ngà cắm đất sau bên trái.
  - Tư thế đứng như tướng chầu sân Điện, theo thế cầm vũ khí: roi, gậy dựng bên phải; gươm trước vai; nỏ cầm ngang hông phải chĩa chếch ra trước (không che giáp); cung tay trái, tên tay phải.
  - Vẽ bằng renderer của cảnh vào khung vẽ riêng rồi đọc ra ảnh, không mở thêm khung WebGL; nhớ theo tướng và món từng ô (chừng 40 ảnh). Đổi món thì vẽ lại chừng 0,1–0,2 giây; lần đầu gặp món mới phải nặn nên lâu hơn, bảng hiện "Đang vẽ…" rồi thay ảnh.
- **Vũ khí ánh lên** khi tướng mặc đủ bốn món bộ mình (`render/anhVuKhi.ts`; **đã làm**):
  - Lớp vỏ sáng ôm theo vũ khí: phần vẽ vũ khí của tướng (`RigBuilder.vuKhi`) vẽ thêm một lượt, nở ra theo pháp tuyến, cộng sáng, gắn chung khung xương nên theo vũ khí vung, bắn. Lớp trong làm vũ khí sáng lên, lớp ngoài là quầng. Màu theo bộ: lửa cam Phù Đổng, ngọc lục Tản Viên, vàng Cổ Loa, đồng Cao Lỗ, đỏ son Trưng Trắc, vàng Trưng Nhị.
  - Vài đốm sáng bốn cánh lấp lánh so le trên vũ khí, phía xa tay cầm.
  - Ở mọi trận (giữ kinh đô, phó bản, thử thách, đồn, Đấu thành, cả tướng giữ thành): vỏ chập chờn theo nhịp thở, ngã thì tắt. Ở hình tướng trong túi đồ: bản tĩnh.
  - Tướng không đủ bộ trông y như cũ (đã so dấu hình học sáu tướng trước và sau). Hai Bà ngồi dưới lọng nên nhìn từ trên xuống chỉ thấy rõ khi vung gươm, giương cung.
- Báo rơi đồ: dòng trong bảng kết quả phó bản và giữ kinh đô có ảnh nhỏ món vừa rơi trong khung phẩm; thẻ màn ghi bộ nào rơi ở đây và phẩm tối đa.
- Lạc hầu báo một lần khi rơi món đầu tiên.

### Code

- `defs.ts`: ô, bộ, phẩm, bảng rơi theo nguồn, hệ số, trần, giá cường hóa, hiệu ứng bộ. Tên món, lời tả ở `vi.ts`.
- `trangBi.ts` mới: rút món (`roiDo`), mặc, tháo, cường hóa, phân giải, khóa; chỉ số tổng của tướng (`chiSoTuong`, dùng chung cho bảng tướng và trận), hiệu ứng bộ, Lực chiến.
- `GameState.trangBi`: kho món, bộ đếm rút, mã món kế tiếp; mỗi món ghi tướng đang mặc. Bản lưu 27 (đóng đảo gộp sau nên lấy số 28); bản lưu cũ có kho rỗng.
- `HeroSetup` thêm chỉ số đồ đã tính sẵn: bản sao lúc vào trận, nên mặc đồ giữa trận không đổi trận đang đánh. `heroFor`, `heroesFor` điền sẵn, nên mọi trận nhận cùng một chỗ.
- `battle.ts`: `addHero` nhân máu; đòn thường của tướng nhân sức đánh và chia thời gian nghỉ; `damageFighter` nhân (1 − Giáp) khi mục tiêu là tướng (sức đánh, tốc đánh, giáp đọc theo người, `Fighter.trangBi`, nên dùng được cho tướng giữ thành trong Đấu thành); `useSkill` lấy hệ số và thời gian hồi của chính tướng làm kỹ năng; số kỹ năng qua một hàm theo tướng thay cho hằng số; sự kiện kỹ năng mang bán kính, độ dài, số nghĩa binh để `battleView.ts` vẽ đúng. Chỉ thêm phép nhân, chia nên vẫn tất định.
- Rơi đồ ở `finishStage` (thắng màn, thắng thử thách), `finishCamp`, `finishRaid` (thắng là hạ hết giặc, không mất của); kết quả trận mang món rơi.
- **Đấu thành tính đồ** (PR 2, đã làm):
  - Bản chụp mang món đang mặc của tướng giữ thành (`Snapshot.trangBi`: mỗi tướng tối đa bốn món, mỗi món chỉ còn phần làm nên chỉ số, `MonGoc`); tướng trong bản chụp không mang số đồ. Bản chụp vẫn `v: 1`: bản chụp cũ không có trường này thì tướng không đồ.
  - Máy chủ kiểm (`validateSnapshot`, `kiemMon` ở `trangBi.ts`): tướng không mang sẵn số đồ; tướng có món phải là tướng giữ thành; mỗi ô một món; cấp đồ không quá chương của bản chụp; bộ đã rơi được tới chương ấy (đồn chương thấp vẫn rơi bộ của tướng chương sau, nên không so bộ với cấp đồ); phẩm không quá trần của cấp đồ; chỉ số chính đúng ô; số chỉ số phụ đúng phẩm, không trùng, nấc trong khoảng rút; cường hóa không quá trần của phẩm. Mã lại bản chụp thì món chỉ giữ phần làm nên chỉ số.
  - Máy chủ tự tính chỉ số từ món (`tuongChup`, `ganDoChup`), cả tướng giữ thành (`defenseOf`) lẫn tướng đi đánh (`quanDanh`), bỏ số có sẵn, không tin số gửi lên. Bản chụp sửa tay mạnh nhất cũng chỉ bằng bộ đồ hợp luật mạnh nhất.
  - Tướng giữ thành mặc đồ: máu cộng như tướng ra trận; sức đánh, tốc đánh, giáp theo đồ; không dùng kỹ năng nên uy lực, hồi kỹ năng không có tác dụng.
  - Đánh thử dùng tướng mặc đồ như phó bản. `doiChieu` có tướng mặc đồ từ Điện 7 (Điện 10 cả hai bên), `banChupThu` mang bộ đồ hợp luật để thử máy chủ thật.
- Người chơi mô phỏng không mặc đồ. Đồ vẫn rơi khi giữ kinh đô, kho đầy thì tự phân giải ra sắt; sổ kinh tế có dòng phân giải đồ. Nhịp lên Điện và chuẩn mọi màn, mọi thử thách tính không có đồ, như huân công và nữ tướng.

### Test

- `trangBi.test.ts`: cùng bộ đếm ra cùng món; tỉ lệ phẩm theo nguồn và trần chương; bộ rơi theo chương và theo tướng đã về; không rơi trước khi Gióng về; mặc, tháo, chuyển tướng; cường hóa (trần, giá, lò rèn hư, thiếu của); phân giải, khóa, kho đầy; chỉ số tổng, các trần, hiệu ứng bộ chỉ khi đúng tướng; trận nhận đúng máu, sát thương, thời gian nghỉ, giáp, hồi, uy lực (Hai Bà mỗi bà một hệ số); hiệu ứng bốn món đổi số kỹ năng và sự kiện mang số; mặc đồ giữa trận không đổi trận; nâng bản lưu 26; món của bản chụp Đấu thành (`kiemMon`: mọi món rút được và cường hóa tới trần đều hợp luật, quá chương thì không), bản chụp mang món không mang số.
- `dauThanh.test.ts`, `mayChu.test.ts`: món rút thật hợp luật, máy chủ nhận và mã lại gọn; món sửa tay bị từ chối, mỗi luật một ca; chỉ số đồ tính lại từ món, bỏ số giả; tướng giữ thành mặc đồ thêm máu; quân đánh mang đúng chỉ số đồ; đánh lại trận có tướng mặc đồ cả hai bên ra y như máy khách. Test Edge Function (Deno, Postgres): bản chụp có món được nhận, quân đánh mang hiệu ứng bốn món. Trận đối chiếu chạy ra y hệt trên Node, Deno, Chromium.
- `anhVuKhi.test.ts`: sáu tướng có `anh` thì có hai lớp vỏ chung khung xương, mọi đỉnh gắn vào xương tay cầm, có đốm lấp lánh, ngã thì tắt; không có `anh` thì thân tướng y như cũ; hình tướng ở túi đồ chỉ ánh khi đủ bốn món bộ mình.
- Đo sức mạnh để ghi vào tài liệu: tướng mặc bộ mẫu (Quý +8, Huyền thoại +10) ở vài màn mỗi chương, so với không đồ và với huân công tối đa.
- `anhDo.test.ts`: đủ 24 ảnh món, dấu vân tay mô hình khớp ảnh (đổi dáng món thì chạy `node scripts/anh-do.mjs`). `hinhTuong.test.ts`: mọi món mặc được lên tướng nam và nữ, tướng vẫn đứng ở gốc, thú cưỡi sau lưng, bảo vật bên vai không đè thân, cờ và tre cắm đất; mặc đồ bộ khác thì hình đổi. Dáng sáu tướng ở trận giữ y như cũ khi tách phần mặc (đã so dấu hình học trước và sau; `anhCongTrinh.test.ts` canh các tượng tướng ở đền).
- Chụp kiểm tra bảng tướng (khổ Fold cầm ngang, máy tính), thẻ món, thẻ Chỉ số, bảng kết quả có món rơi; vũ khí ánh lên của sáu tướng (`node scripts/chup-nhan-vat.mjs anh`), hình tướng đủ bộ ở túi đồ, trận Hai Bà đủ bộ.

### Thứ tự làm

1. **PR 0** (#100): tài liệu.
2. **PR 1** (đã làm, cùng PR #100 vì PR 0 chưa gộp): luật, rơi đồ, bản lưu 27, trận, bảng tướng và kho đồ (ảnh tạm theo ô, khung màu phẩm), test, đo sức mạnh, chốt giá cường hóa.
3. **PR 2** (đã làm, cùng PR #100): Đấu thành tính đồ (bản chụp mang món, máy chủ kiểm món và tự tính chỉ số, tướng giữ thành mặc đồ; xem Code). Gộp chung vì PR #100 cho trận đọc chỉ số đồ của tướng mà máy chủ chưa kiểm phần ấy trong bản chụp: gộp PR #100 trước thì bản chụp sửa tay ghi sẵn số đồ cho tướng sẽ được máy chủ nhận.
4. **PR 3** (đã làm, cùng PR #100): túi đồ kiểu game nhập vai: 24 ảnh món đồ vẽ sẵn (6 bộ × 4 ô), hình tướng mặc đúng đồ đang đeo, khung hình nhân, túi đồ lưới ảnh khung màu phẩm (xem Giao diện); vũ khí ánh lên khi tướng mặc đủ bốn món bộ mình.

## Kế hoạch: dã ngoại, cấp chung của tướng, treo máy (chủ dự án yêu cầu, đã làm)

Chủ dự án yêu cầu: thêm dã ngoại để đánh quái kiếm thêm tài nguyên và trang bị, cày cấp kiểu Võ Lâm 2 (map mở, quái mọc theo khu, đánh quái lên cấp), không phải phó bản, không chia tầng; năm map theo vùng, có cổng đi thông từ map này sang map kia; mỗi map ít nhất năm loại quái phân theo cấp từng khu, có boss người chơi tự đánh; một mốc kinh nghiệm, cấp dùng chung cho mọi tướng; người chơi tự chọn tướng đi; có treo máy lúc tắt game. Như các kế hoạch trước, được chỉnh số ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

**Hiện trạng** (khảo sát code):
- Không có cấp tướng (mục trang bị đã chốt). Tướng mạnh thêm chỉ nhờ đồ (`trangBi.ts`) và nhánh tướng của huân công.
- Trận có ba chế độ (`raid`, `field`, `pvp` ở `battle.ts`), đều đánh tới khi một bên hết; chứa tối đa hai tướng (`Battle.hero`, `hero2`; `heroSetups`, `addHero`). Bãi ngoài là hình chữ nhật cố định; đi quanh vật cản có sẵn (`baiChien.ts`: `Nav`, `banDo`, `sdfCan`).
- Người chơi chỉ chọn tướng ở phó bản chương 2 (`stageHeroes`); còn lại tướng theo chương (`heroesFor` ở `son.ts`).
- Lúc vắng (`applyOffline`) chỉ có sản xuất 50% tối đa 8 giờ, việc xây, chuyến thuyền đảo. Đánh trọn một trận mất 0,1–0,7 giây CPU, không đánh lại được cả 8 giờ vắng.
- Máy chủ Đấu thành từ chối món có cấp đồ vượt chương của bản chụp (`kiemMon`).

### Đã chốt (chủ dự án chọn)

- **Map mở kiểu Võ Lâm 2**: năm map theo vùng, quái mọc lại theo khu, cổng nối map kề nhau; không phó bản, không tầng.
- **Mỗi map ít nhất năm loại quái**, phân theo cấp từng khu, và **một boss**.
- **Chạm để đi, nút Tự đánh**: chạm chỗ nào đội đi tới đó; bật Tự đánh thì đội tự tìm quái gần nhất trong khu đang đứng, đánh, tự dùng kỹ năng.
- **Bị hạ thì về điểm hồi sinh, không mất gì**: tướng ngã nằm chờ, cả đội ngã thì về điểm hồi sinh gần nhất của map, không mất kinh nghiệm, không mất đồ.
- **Cổng sang map sau mở theo cấp chung.** Từ đợt 1 của bản rà soát (`docs/de-xuat/ra-soat-du-an.md`, chủ dự án chọn): cổng còn cần truyện đã tới map ấy, xem mục **Mở theo truyện** dưới đây.
- **Boss mọc lại theo giờ, phải tự đánh**: Tự đánh không nhắm boss, treo máy không tính boss.
- **Cấp chung chỉ có tác dụng trong dã ngoại.** Phó bản, thử thách, đồn, giữ kinh đô, Đấu thành không đổi, nên chuẩn cân bằng và máy chủ giữ nguyên.
- **Tối đa 3 tướng, chỉ tướng đi**, không mang lính.
- **Treo máy tối đa 8 giờ, không khóa tướng**: tướng đang ở dã ngoại vẫn ra phó bản, giữ kinh đô được.

### Đã làm (số cuối, sau khi đo bằng test)

- Map 80×80 (`DA_KHUNG`); quái mỗi khu 8, 8, 8, 7, 6 con, hệ số khu 1; 1; 1,1; 1,25; 1,5 (`DA_KHU`). Quái gốc máu 150, sức đánh 7, mỗi cấp quái thêm 10% máu, 8% sức đánh (`DA_QUAI`); tầm phát hiện 3 ô, đuổi xa quá 6 ô thì về, chết 20 giây sau mọc lại.
- Boss: máu ×14, sức đánh ×2,2, kinh nghiệm ×40, cấp cao nhất map cộng 2; chắc rơi đồ (`daBoss`, phẩm 3–4); hạ xong 30 phút chơi sau mới mọc lại (`DA_BOSS_MS`).
- Cấp chung: trần 100 (50 khi chỉ có năm map; lên 60 khi thêm map 6, 70 khi thêm map 7, 80 khi thêm map 8, 90 khi thêm map 9, 100 khi thêm map 10); kinh nghiệm lên cấp sau `100 × cấp^1,8` (cấp 10 chừng một giờ, cấp 50 nhiều ngày); mỗi cấp +3% máu và sức đánh trên map; quái thấp hơn cấp chung quá 5 cấp thì mỗi cấp bớt 15% kinh nghiệm, còn ít nhất 10% (`DA_CAP`).
- Đồ rơi quái thường 2% mỗi con (`daQuai`), chương rơi là chương của map nhưng không vượt chương đang chơi (`chuongRoi`).
- Tướng hồi 4% máu mỗi giây khi 4 giây không bị đánh; ngã thì 3 giây yên mới đứng dậy với nửa máu; cả đội ngã thì 3 giây sau về trại đủ máu (`DA_TUONG`). Tự đánh dừng nghỉ khi máu đội dưới 40% mà không có quái đuổi, hồi tới 90% mới đánh tiếp (Tự đánh không ngừng thì tướng không bao giờ hồi máu). Kỹ năng vùng chỉ tính quái quanh tướng 9 ô.
- Treo máy: số quái hạ mỗi phút = `12 × min(1, max(0,1; √(sức đội / 40)))`, sức đội là (sát thương mỗi giây × máu) của đội chia cho của một con quái khu (`tiSuc`, `nhipTreo`, `DA_TREO`); boss không tính. Test canh treo ra trong khoảng ×0,5–1,3 so với đánh thật cùng khu.
- Ở kinh đô chọn map ra được (như đi xe ngựa tới trại): chỉ map đã tới bằng cổng và đủ cấp (`chonMap`).
- Giao diện: nút Dã ngoại ở cột nút bên phải màn hình chính mở thẳng bảng (cấp chung, chọn đội, năm map có giờ boss, treo máy, Ra dã ngoại hay Xem đội, Gọi đội về, Tự đánh); nửa trái là bản đồ map (khu có số, trại, cổng, khu boss mờ khi boss chưa mọc). Trên map: thanh trên ghi map, khu và cấp quái khu, cấp và thanh kinh nghiệm, máu từng tướng; bản đồ nhỏ góc phải có chấm đội và giờ boss; chữ nổi kinh nghiệm, lên cấp, đồ rơi; nút 🏯 xem kinh đô (đội ở lại treo máy), nút Tự đánh, nút kỹ năng. Kéo cảnh thì camera thôi bám đội, chạm đất hay bật Tự đánh thì bám lại. Đang xem map thì giặc không tới kinh đô (như Đấu thành). Bảng "Bệ hạ đã trở lại" thêm dòng dã ngoại và các món rơi (gộp món cùng tên, cùng phẩm, cùng cấp thành một ô ảnh kèm số lượng ×n, phẩm cao trước, không kể từng món; `gomRoiHtml` ở `ui/trangBi.ts`); Lạc hầu báo một lần khi dã ngoại mở.

### Mở theo truyện (đợt 1 của bản rà soát, chủ dự án chọn)

Trước đây dã ngoại mở khi có tướng đầu tiên về (chương 1) và cổng chỉ xét cấp chung, nên người chơi chăm treo máy có thể hạ Thủy Tinh, Triệu Đà, Mã Viện, đón Rùa Vàng, Bà Triệu trước khi truyện kể tới. Nay:

- **Dã ngoại (và thần thú) mở từ chương 2** (`daMo` ở `daNgoai.ts`: có tướng về và đã vào chương 2), cho đầu game khỏi dồn cục. Trang bị vẫn mở ở chương 1. Bản lưu đã mở dã ngoại từ trước thì giữ, kể cả bản nhập mã, bản trên mây: Lạc hầu đã báo hay đã chỉ tay (khóa `daNgoai`, `hd:daNgoai` trong `hinted`), thần thú đã có phần lưu, hay đội đã chọn tướng, đã hạ quái, đã lên cấp, có kinh nghiệm, đã sang map 2, đang đứng trên map (`daDaMo`). Lôi đài mở từ chương 1: chưa có thú thì chỗ dải thú ở bước xếp đội ghi "Thần thú mở từ chương 2".
- **Cổng vào map cần truyện đã tới map ấy**, rồi mới xét cấp chung (`mapKhoa`, `mapMo`; mốc riêng ở `DaMapDef.moSau`):

  | Map | Mở khi |
  |---|---|
  | 1. Rừng Phong Châu | dã ngoại mở (chương 2) |
  | 2. Đầm Tản Viên | chương 2 |
  | 3. Đồi Thất Diệu | chương 3, thắng màn 19 (Rùa Vàng hiện lên; boss gà trắng, thú Rùa Vàng) |
  | 4. Cửa sông | chương 4 |
  | 5. Rừng Mê Linh | chương 5, thắng màn 37 (Mã Viện sang; boss Mã Viện) |
  | 6–10 | hết truyện chương 5 (thắng màn 40; tướng dã ngoại sống sau Hai Bà) |

- Map đã tới (`xa`) thì giữ, kể cả bản lưu cũ đã đi xa hơn truyện. Thần thú về theo boss map 1–4 nên cũng theo mốc này.
- Lời khóa hiện ở danh sách map của bảng Dã ngoại, khi chạm cổng (dòng tin), và ngay dưới bản đồ nhỏ góc màn hình khi đội đang trên map (cổng sang map sau còn khóa vì truyện hay vì cấp).
- Bảng Dã ngoại ghi map chưa tới lúc là "🔒 Mở ở chương 3", "🔒 Mở khi Rùa Vàng hiện lên (thắng màn 19)"…; chạm cổng thì báo mốc còn thiếu (`capNhatDa` trả `chuaToi`). Lạc hầu báo map mới khi đủ cả cấp lẫn truyện.

### Mười map

Mỗi map chừng 80×80 ô, có trại (điểm hồi sinh, chỗ vào từ kinh đô hay từ cổng), năm khu quái và một khu boss. Khu gần cổng vào yếu, càng đi sâu càng mạnh; khu boss ở cuối map. Cổng ở mép map nối sang map trước, map sau; map 1 có lối về kinh đô.

| Map | Cấp | Cổng vào cần | Nền | Quái theo khu (yếu → mạnh) | Boss |
|---|---|---|---|---|---|
| 1. Rừng Phong Châu | 1–10 | | rừng (`rung`) | lợn rừng (mới), giáo Ân, cung Ân, chiến xa, phó tướng Ân | đại tướng Ân |
| 2. Đầm Tản Viên | 11–20 | cấp 10 | đầm lầy, chân núi (`ngap`, `tanVien`) | tôm binh, cá phun nước, ma trơi, cá sấu, thuồng luồng | Thủy Tinh |
| 3. Đồi Thất Diệu | 21–30 | cấp 20 | đồi Cổ Loa (`thatDieu`) | quỷ núi, hổ tinh, lính Triệu, nỏ Triệu, kỵ binh Triệu | gà trắng nghìn năm |
| 4. Cửa sông | 31–40 | cấp 30 | bãi bồi cửa sông (`cuaSong`) | cua đá (mới), lính thủy, cung thuyền, lính rìu giáp mây, tướng thủy binh | Triệu Đà |
| 5. Rừng Mê Linh | 41–50 | cấp 40 | rừng, đầm hồ (`langBac`, `camKhe`) | báo gấm (mới), rắn hổ mang chúa (mới), lính kích Hán, nỏ thủ Hán, giáp sĩ Hán | Mã Viện |
| 6. Núi Nưa | 51–60 | cấp 50 | núi rừng (`nui`) | gấu ngựa (mới), voi rừng (mới), lính giáo Ngô, nỏ thủ Ngô, giáp sĩ Ngô | tướng Ngô Lục Dận |
| 7. Đầm Dạ Trạch | 61–70 | cấp 60 | đầm lầy (`ngap`) | trăn gấm (mới), trâu rừng (mới), lính khiên Lương, nỏ thủ Lương, giáp sĩ Lương | tướng Lương Trần Bá Tiên |
| 8. Núi Vệ | 71–80 | cấp 70 | đồi (`doi`) | sói đỏ (mới), tê giác (mới), lính giáo Đường, nỏ thủ Đường, giáp sĩ Đường | tướng Đường Dương Tư Húc |
| 9. Bạch Đằng | 81–90 | cấp 80 | bãi bồi cửa sông (`cuaSong`) | rái cá (mới), rùa biển (mới), lính thủy Nam Hán, cung thuyền Nam Hán, lính rìu Nam Hán | thái tử Nam Hán Lưu Hoằng Tháo |
| 10. Sông Như Nguyệt | 91–100 | cấp 90 | bờ sông (`benSong`) | nai rừng (mới), bò tót (mới), lính thương Tống, nỏ thủ Tống, giáp sĩ Tống | tướng Tống Quách Quỳ |

- Mỗi khu một loại quái chính, cấp quái trong khoảng hai cấp của khu (map 1: khu 1 cấp 1–2, …, khu 5 cấp 9–10); boss cấp cao nhất của map, cộng 2.
- Quái dùng dáng và chỉ số gốc có sẵn (`ENEMIES`), nhân theo cấp quái. Bốn quái mới dựng bằng code như thú, quái có sẵn (`nanThu.ts`, `nanQuai.ts`): lợn rừng, cua đá, báo gấm, rắn hổ mang chúa.
- Quái đứng rải trong khu, tầm phát hiện ngắn, đuổi ra khỏi khu một đoạn thì quay về chỗ cũ và hồi máu. Chết thì 20 giây sau mọc lại ở chỗ mọc. Mỗi map tối đa chừng 60 con.

### Map 6: Núi Nưa (chủ dự án yêu cầu "làm tiếp map 6", đã chốt)

Đất Cửu Chân thời Bà Triệu, quân Ngô đóng đồn. Nối sau Rừng Mê Linh, mở đường cho chương 6 về sau.

- **Đã chốt**: chủ đề Núi Nưa – Bà Triệu, giặc Ngô; hai quái mới (gấu ngựa, voi rừng) và boss mới (tướng Ngô Lục Dận); giữ cấp đồ 5 (chưa có chương 6, máy chủ Đấu thành không nhận cấp đồ 6), boss map 6 rơi phẩm cao hơn.
- Cấp quái 51–60, cổng cần cấp 50, trần cấp chung lên 60 (`DA_CAP.tran`); map cuối nên không có cổng sau (`DA_MAP_CUOI`).
- Đồ rơi: chương của map là 5 (`chuong: 5`); boss rơi Quý 40%, Huyền thoại 60% (`DaMapDef.bossRoi`; boss các map khác 60%, 40% theo `ROI_DO.daBoss`).
- Của mỗi con: gạo 15, vỏ ốc 10, đất đá 7, sắt 3, gỗ 3. Vật cản: cây, đá, đá nhọn, tre, sim. Nền `nui`, bản đồ lật ngang.
- Quân Ngô (`linhNgo`, `noNgo`, `giapNgo`) dáng đánh, chỉ số như quân Hán, áo xanh chàm (`C.ngo`, `C.ngoDark`) cho khác quân Hán đỏ son. Lục Dận cưỡi ngựa đen, giáp sắt viền vàng, thương dài, chỉ số như Mã Viện, không có kỹ năng riêng.
- Lạc hầu báo một lần khi cấp chung tới 50 (`hinted` `daNgoai6`, lời ở `vi.daNgoai.hintMap`), dẫn lời Bà Triệu.
- Gấu ngựa (`gauNgua`, khu 1): lông đen, yếm trắng chữ V dưới cằm, mõm nâu nhạt, tai tròn; đánh thì chồm lên hai chân sau rồi vả xuống (`bearBody` ở `nanThu.ts`, `BEAR`, `poseBear` ở `beasts.ts`). Voi rừng (`voiRung`, khu 2): thân voi nặn sẵn da xám nâu, không đệm, không bành, ngà dài; đánh như voi chiến (`drawVoiRung`). Chỉ số dáng: gấu máu 110, sức đánh 13; voi máu 150, sức đánh 14, đi chậm.

### Map 7: Đầm Dạ Trạch (chủ dự án yêu cầu "làm tiếp map 7", đã chốt)

Đầm lầy nơi Triệu Quang Phục ngày ẩn đêm ra đánh giặc Lương (thế kỷ 6, nối tiếp thời Bà Triệu). Nối sau Núi Nưa.

- **Đã chốt**: chủ đề Đầm Dạ Trạch, giặc Lương; như map 6: hai thú mới (trăn gấm, trâu rừng), ba lính giặc đổi màu từ lính có sẵn, một boss mới (tướng Lương Trần Bá Tiên); làm chung PR với map 6.
- Cấp quái 61–70, cổng cần cấp 60, trần cấp chung 70 (thêm map 8 thì lên 80).
- Đồ rơi: chương của map là 5; boss rơi Quý 30%, Huyền thoại 70% (`bossRoi`).
- Của mỗi con: gạo 18, vỏ ốc 12, đất đá 9, sắt 4, gỗ 4. Vật cản: ao, lau, tre, khúc gỗ, cây chết. Nền `ngap`, màu cảnh riêng (`MAU[7]` ở `render/daNgoai.ts`), không lật bố cục.
- Quân Lương (`linhLuong` khiên kiếm, `noLuong`, `giapLuong`) dáng quân Triệu, áo vàng đất (`C.luong`, `C.luongDark`); chỉ số như quân Hán. Trần Bá Tiên cưỡi ngựa nâu, giáp sắt viền vàng, áo choàng vàng đất, chùm lông đen, đại đao; chỉ số như Lục Dận, không kỹ năng riêng.
- Trăn gấm (`tranGam`, khu 1): mình to bò chữ S sát đất, da vàng nâu hoa nâu sẫm, đầu nêm (`pythonBody` ở `nanQuai.ts`, `PYTHON`, `posePython` ở `monsters.ts`); chỉ số dáng máu 100, sức đánh 13, tầm 1,4. Trâu rừng (`trauRung`, khu 2): đen xám, sừng lưỡi liềm màu ngà, cúi đầu húc (`buffaloBody` ở `nanThu.ts`, `BUFFALO`, `poseBuffalo` ở `beasts.ts`); máu 160, sức đánh 15, đi chậm.
- Lạc hầu báo một lần khi cấp chung tới 60 (`hinted` `daNgoai7`), nhắc Triệu Quang Phục.

### Map 8: Núi Vệ (chủ dự án yêu cầu "làm tiếp map 8", đã chốt)

Núi Vệ ở Hoan Châu, nơi Mai Thúc Loan (Mai Hắc Đế) dấy binh đánh giặc Đường (năm 722). Nối sau Đầm Dạ Trạch.

- **Đã chốt**: chủ đề Núi Vệ – Mai Thúc Loan, giặc Đường; như map 6, 7: hai thú mới (sói đỏ, tê giác), ba lính giặc đổi màu, một boss mới (tướng Đường Dương Tư Húc); làm chung PR với map 6, 7.
- Cấp quái 71–80, cổng cần cấp 70, trần cấp chung 80 (thêm map 9 thì lên 90).
- Đồ rơi: chương của map là 5; boss rơi Quý 20%, Huyền thoại 80% (`bossRoi`).
- Của mỗi con: gạo 22, vỏ ốc 14, đất đá 11, sắt 5, gỗ 5. Vật cản: cây, đá, tre, sim, cây chết. Nền `doi`, màu cảnh riêng (`MAU[8]`), bản đồ lật ngang.
- Quân Đường (`linhDuong`, `noDuong`, `giapDuong` khiên tròn) áo xanh lục (`C.duongQuan`, `C.duongQuanDark`); chỉ số như quân Hán. Dương Tư Húc cưỡi ngựa xám, giáp sắt, kích; chỉ số như Lục Dận, không kỹ năng riêng.
- Sói đỏ (`soiDo`, khu 1): lông đỏ gạch, bụng kem, chóp đuôi đen, đi theo đàn (`dholeBody` ở `nanThu.ts`, `DHOLE`, đánh như hổ tinh); máu 85, sức đánh 12, nhanh. Tê giác (`teGiac`, khu 2): da xám dày, hai sừng màu ngà, cúi đầu húc như trâu rừng (`rhinoBody` ở `nanThu.ts`, `RHINO`); máu 190, sức đánh 17, đi chậm.
- Lạc hầu báo một lần khi cấp chung tới 70 (`hinted` `daNgoai8`), nhắc Mai Hắc Đế. Lời báo chỉ nói map cao nhất vừa đủ cấp; các map thấp hơn coi như đã báo.

### Map 9: Bạch Đằng (chủ dự án yêu cầu "làm map 9", đã chốt)

Cửa sông Bạch Đằng, nơi Ngô Quyền cắm cọc gỗ đầu bịt sắt dưới lòng sông, chờ nước triều rút mà phá thủy quân Nam Hán (năm 938). Nối sau Núi Vệ.

- **Đã chốt**: chủ đề Bạch Đằng – Ngô Quyền, giặc Nam Hán; như map 6, 7, 8: hai thú mới (rái cá, rùa biển), ba lính giặc đổi màu, một boss mới (thái tử Nam Hán Lưu Hoằng Tháo); làm chung PR với map 6, 7, 8.
- Cấp quái 81–90, cổng cần cấp 80, trần cấp chung 90 (thêm map 10 thì lên 100).
- Đồ rơi: chương của map là 5; boss rơi Quý 10%, Huyền thoại 90% (`bossRoi`).
- Của mỗi con: gạo 26, vỏ ốc 17, đất đá 13, sắt 6, gỗ 6. Vật cản: cọc gỗ (vật cản mới `coc`: cụm năm tới bảy cọc gỗ lim mũi sắt cắm trên ụ bùn, chúc về một phía, `cocBachDang` ở `render/daNgoai.ts`), lau, ao, khúc gỗ, đá. Nền `cuaSong`, màu cảnh riêng (`MAU[9]`), không lật bố cục.
- Thủy quân Nam Hán (`linhNamHan`, `cungNamHan`, `riuNamHan`) dáng thủy binh Triệu, áo tím than viền đỏ sẫm (`C.namHan`, `C.namHanDark`, `C.namHanRed`); chỉ số như quân Hán. Lưu Hoằng Tháo cưỡi ngựa trắng, giáp vảy sắt viền vàng, áo choàng đỏ sẫm, chùm lông đỏ, cầm qua; chỉ số như Lục Dận, không kỹ năng riêng.
- Rái cá (`raiCa`, khu 1): mình dài thấp, lông nâu bóng, má và cằm kem, đuôi to thuôn, đi theo đàn (`otterBody` ở `nanThu.ts`, `OTTER`, đánh như hổ tinh); máu 80, sức đánh 12, nhanh. Rùa biển (`ruaBien`, khu 2): đất nặn của Rùa Vàng đổi màu mai nâu ô liu rãnh sẫm, da xám xanh, bò chèo, vươn cổ đớp (`drawRuaBien`, `poseRuaBien` ở `beasts.ts`); máu 210, sức đánh 18, đi chậm.
- Lạc hầu báo một lần khi cấp chung tới 80 (`hinted` `daNgoai9`), nhắc Ngô Quyền cắm cọc.

### Map 10: Sông Như Nguyệt (chủ dự án yêu cầu "làm map 10", đã chốt)

Phòng tuyến sông Như Nguyệt, nơi Lý Thường Kiệt đắp lũy tre chặn giặc Tống (năm 1077), bài thơ "Nam quốc sơn hà". Nối sau Bạch Đằng.

- **Đã chốt**: chủ đề sông Như Nguyệt – Lý Thường Kiệt, giặc Tống; như map 6–9: hai thú mới (nai rừng, bò tót), ba lính giặc đổi màu, một boss mới (tướng Tống Quách Quỳ); boss luôn rơi đồ Huyền thoại; làm chung PR với map 6–9.
- Cấp quái 91–100, cổng cần cấp 90, trần cấp chung 100; map cuối (`DA_MAP_CUOI` = 10).
- Đồ rơi: chương của map là 5; boss luôn rơi Huyền thoại (`bossRoi` `[0, 0, 0, 100]`).
- Của mỗi con: gạo 30, vỏ ốc 20, đất đá 15, sắt 7, gỗ 7. Vật cản: tre (lũy tre), cây, lau, đá, ao. Nền `benSong`, màu cảnh riêng (`MAU[10]`), bản đồ lật ngang.
- Quân Tống (`linhTong` thương tua đỏ, `noTong` nỏ lớn, `giapTong` khiên đen viền đỏ) áo xám tro, khăn đỏ thẫm (`C.tong`, `C.tongDark`, `C.tongRed`; `tongSoldier`); chỉ số như quân Hán. Quách Quỳ cưỡi ngựa hồng (`C.horseRed`), giáp vảy sắt đen viền vàng, áo choàng đỏ thẫm, râu quai nón, đại phủ; chỉ số như Lục Dận, không kỹ năng riêng.
- Nai rừng (`naiRung`, khu 1): chân dài, lông nâu vàng, bụng, mông, đuôi trắng, gạc phân nhánh, húc gạc (`deerBody` ở `nanThu.ts`, `DEER`, `poseBuffalo`); máu 95, sức đánh 13, nhanh. Bò tót (`boTot`, khu 2): đen nâu, u vai gồ, bốn chân trắng như đi vớ, trán xám, sừng ngắn cong (`gaurBody`, khung trâu rừng `BUFFALO`); máu 230, sức đánh 19, đi chậm.
- Lạc hầu báo một lần khi cấp chung tới 90 (`hinted` `daNgoai10`), kể lũy tre sông Như Nguyệt và bài thơ "Nam quốc sơn hà".

### Đội và trận trên map

- Tướng đã về thì chọn được, tối đa 3; Hai Bà tính là hai tướng. Tướng mặc đồ như mọi trận (`ganDo`). Đổi đội ở trại.
- Đội đi theo tướng đầu, hai tướng sau theo hai bên. Chạm đất thì đi tới; chạm quái thì đánh con ấy. Tự đánh tìm quái gần nhất trong khu đang đứng, không nhắm boss.
- Kỹ năng: nút cho từng tướng như trận ngoài bãi; Tự đánh bật thì kỹ năng hồi xong, có quái trong tầm thì tướng tự dùng.
- Tướng tự hồi máu chậm khi không đánh; ngã thì nằm chờ, hết trận đánh quanh đó thì đứng dậy với nửa máu. Cả đội ngã thì về trại của map, không mất gì.
- Không xét kiệt sức: tướng đang nghỉ ở phó bản vẫn đi dã ngoại; ngã ở dã ngoại không phải nghỉ.

### Cấp chung, kinh nghiệm

- Một cấp và một thanh kinh nghiệm cho mọi tướng (`GameState.daNgoai`: `cap`, `exp`). Trần cấp 50 (năm map mỗi map mười cấp). Kinh nghiệm lên cấp sau chừng `100 × cấp^1,5`, chốt khi đo nhịp.
- Mỗi cấp **+3% máu và sức đánh** cho mọi tướng, chỉ trên map dã ngoại.
- Kinh nghiệm mỗi con theo cấp quái. Quái thấp hơn cấp chung quá 5 cấp thì kinh nghiệm giảm dần tới 10%, như Võ Lâm, để người chơi đi sâu dần.

### Của và đồ rơi

- Quái thường: của nhỏ theo map (gạo, vỏ ốc, đất đá, sắt, gỗ), lâu lâu rơi đồ (nguồn mới `daQuai`, chừng 2% mỗi con, phẩm như giữ kinh đô).
- Boss: chắc rơi một món phẩm cao (nguồn mới `daBoss`, như dẹp đồn), nhiều của, nhiều kinh nghiệm. Hạ xong 30 phút chơi sau mới mọc lại.
- Cấp đồ theo map nhưng **không vượt chương đang chơi**, phẩm cũng theo trần chương (`PHAM_TRAN`), để đồ dã ngoại luôn hợp luật máy chủ Đấu thành.
- Số ngẫu nhiên theo `trangBi.seq` như mọi chỗ rơi đồ; kho đầy thì tự phân giải ra sắt.

### Treo máy

- Không xem map dã ngoại (đang ở kinh đô, hay tắt game) mà đội đang ở một khu quái với Tự đánh bật thì tính treo máy ở khu ấy, tối đa 8 giờ.
- Tính bằng công thức, không đánh trận: số quái hạ mỗi phút theo Lực chiến đội (`lucChien` × hệ số cấp chung) so với Lực chiến quái khu, kẹp trong một khoảng; ra kinh nghiệm, của, số lần rút đồ. Boss không tính.
- Mở lại map thì đội đứng đúng chỗ cũ; lúc trở lại game, bảng "Bệ hạ đã trở lại" thêm dòng dã ngoại (cấp lên, của, đồ).
- Phần của giữ vừa phải cho khỏi phá nhịp kinh đô (rà bằng `node scripts/kinh-te.mjs`); người chơi mô phỏng không đi dã ngoại nên nhịp lên Điện không đổi.

### Giao diện, hình

- Lối vào: nút Dã ngoại ở cột nút bên phải màn hình chính (cột ra trận cùng Phó bản, Lôi đài, Việt Nam, Đấu thành; nút đồng chạm nổi như cột Dock bên trái); bảng chọn đội, chọn thần thú đi theo rồi vào trại map đang đứng.
- Trên map: thanh cấp và kinh nghiệm, tên map, khu và cấp quái khu; bản đồ nhỏ góc trên (khu, cổng, trại, boss còn hay đang chờ mọc); máu ba tướng; nút kỹ năng từng tướng, nút Tự đánh, nút Về kinh đô.
- Cổng: chạm cổng thì sang map kề, chưa đủ cấp thì báo cấp cần.
- Cảnh 3D mới cho map mở (`src/render/daNgoai/`): đất, rừng, nước, vật cản dùng lại dáng của bãi chiến và rừng kinh đô; camera đi theo đội; nhân vật vẽ bằng `battleView.ts` như trận; quái ngoài khung nhìn không vẽ.
- Thanh cấp chung cũng hiện dưới hàng chip tướng của bảng tướng. Lạc hầu báo một lần khi dã ngoại mở.

### Code

- `battle.ts`: chế độ trận mới `daNgoai` (map lớn, không hết trận, quái mọc lại, tầm phát hiện, quay về chỗ); `Battle.heroThem?` cho tướng thứ ba (trường tùy chọn: trận cũ, Đấu thành ra y hệt); `heroSetups` trả cả ba; tự đánh, tự dùng kỹ năng. Đi quanh vật cản dùng `Nav` của `baiChien.ts` trên lưới map.
- `son.ts`: tách phần dựng `HeroSetup` theo loại tướng khỏi phần kiểm kiệt sức (`tuongSetup(s, kind)`).
- `daNgoai.ts` mới: bố cục năm map (trại, khu, cổng, boss), cấp quái, kinh nghiệm, cấp, rơi của và đồ, boss mọc lại theo đồng hồ chơi, cổng theo cấp, treo máy (gọi trong `tick` và `applyOffline`). Số ở `defs.ts` (`DA_MAP`, `DA_CAP`, `DA_TREO`, `ROI_DO.daQuai`, `daBoss`), chữ ở `vi.ts` mục `daNgoai`.
- Bản lưu 31 (`migrate30to31`), 32 (`migrate31to32`), 33 (`migrate32to33`), 34 (`migrate33to34`), 35 (`migrate34to35`): thêm giờ boss mọc lại cho map 6, 7, 8, 9, 10 (`themBossDa`).
- Bản lưu 30 (`migrate29to30`; đóng đảo PR 3 gộp trước, lấy bản lưu 29): cấp, kinh nghiệm, map và chỗ đứng, đội, Tự đánh, giờ boss mọc lại. Quái không lưu, mở map thì mọc đủ.

### Test

- Trận cũ (`tatDinh.test.ts`, đối chiếu Node, Deno, Chromium) ra y như cũ.
- `daNgoai.test.ts`: cổng theo cấp; quái mọc lại, quay về chỗ; tự đánh chỉ đánh trong khu, không nhắm boss; cả đội ngã thì về trại, không mất gì; cấp chỉ cộng trên map; lên cấp, trần cấp, kinh nghiệm giảm khi quái thấp cấp; cấp đồ không vượt chương; boss chờ 30 phút; treo máy dừng ở 8 giờ, ra gần bằng đánh thật cùng khu (so trung bình nhiều phút đánh thật); không khóa, không làm tướng kiệt sức; nâng bản lưu 29 lên 30.
- Nhịp: đội đúng chương, đồ vừa phải tới cấp 10 trong chừng một giờ, cấp 50 sau nhiều ngày; đội đúng cấp khu hạ được quái khu, boss cần đánh tay.

### Thứ tự làm

1. **PR 0**: tài liệu (PR nháp, chờ chủ dự án duyệt).
2. **PR 1**: luật map mở: chế độ `daNgoai`, đội 3 tướng, quái mọc lại, tự đánh, cổng, trại.
3. **PR 2**: cấp chung, kinh nghiệm, của và đồ rơi, boss, treo máy, bản lưu 29.
4. **PR 3**: cảnh 3D năm map, giao diện, chụp kiểm tra.
5. **PR 4**: bốn quái mới (lợn rừng, cua đá, báo gấm, rắn hổ mang chúa).

## Kế hoạch: năm tướng mới của dã ngoại (chủ dự án đã duyệt, đang làm: xong Bà Triệu, Triệu Quang Phục, Mai Thúc Loan)

Chủ dự án yêu cầu: lên kế hoạch làm năm tướng mới. Đề xuất lấy đúng năm người anh hùng mà map 6–10 của dã ngoại đã nhắc tới (Lạc hầu đã dẫn lời từng người), mỗi map một tướng. Như các kế hoạch trước, được chỉnh số ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

**Hiện trạng** (khảo sát code):
- Sáu tướng đánh trên bãi (`HeroKind` ở `battle.ts`), bảy tướng trong `TuongId` (`defs.ts`, kể cả Lạc tướng). Tướng ra trận theo chương (`heroFor`, `heroesFor` ở `son.ts`); chuẩn độ khó mọi màn, thử thách đo với đúng tướng của chương.
- Dã ngoại chọn đội tối đa 3 tướng đã về (`datDoi`); cấp chung chỉ cộng trên map. Map 6–10 có boss (Lục Dận, Trần Bá Tiên, Dương Tư Húc, Lưu Hoằng Tháo, Quách Quỳ), đồ rơi cấp đồ 5; giờ boss mọc lại ở `daNgoai.boss`.
- Trang bị: sáu bộ, mỗi bộ bốn món (`BO_CUA`, `BO_CHUONG`, `BO_HAI`, `BO_BON`); 24 ảnh món, hình tướng mặc đồ, vũ khí ánh lên. Máy chủ Đấu thành kiểm bộ theo chương (`kiemMon`).
- Doanh trại đã đủ `DOANH_MAX` = 5 doanh ở chương 5, nên tướng mới không thêm chỗ quân. (Đợt 8 của bản rà soát nâng lên 7 doanh cho bảy tướng truyện, kể cả Hai Bà; tướng dã ngoại vẫn không có doanh.)
- Sân chầu Điện có 14 chỗ đứng (`COURT_SLOT` ở `congTrinh/dien.ts`), đã dùng 11 (bảy tướng, bốn nữ tướng), còn 3 chỗ.

### Năm tướng (đề xuất)

| Map | Tướng | Về khi | Dáng | Vai | Kỹ năng |
|---|---|---|---|---|---|
| 6. Núi Nưa | Bà Triệu (`baTrieu`) | hạ Lục Dận lần đầu | cưỡi voi trắng một ngà, áo giáp vàng, đi guốc ngà, cài trâm, cầm gươm | đánh gần, đứng hàng đầu | **Chém cá kình**: một nhát chém kẻ địch nhiều máu nhất trong 6 ô |
| 7. Đầm Dạ Trạch | Triệu Quang Phục (`trieuQuangPhuc`) | hạ Trần Bá Tiên lần đầu | miện lá có trăng khuyết bạc, áo lau sậy, cầm giáo | đánh gần, nhanh | **Ngày ẩn đêm ra**: cả đội lặn vào đầm vài giây, giặc mất dấu; ra thì đòn đầu mạnh gấp bội |
| 8. Núi Vệ | Mai Thúc Loan (`maiThucLoan`) | hạ Dương Tư Húc lần đầu | da đen sạm, vạm vỡ, áo bào đen, đại đao, miện lá sơn đen khảm đỏ | đỡ đòn, máu dày | **Hắc Đế dấy binh**: hô quân, cả đội thêm sức đánh một lúc, giặc quanh mình xúm vào đánh mình |
| 9. Bạch Đằng | Ngô Quyền (`ngoQuyen`) | hạ Lưu Hoằng Tháo lần đầu | giáp sắt, khăn đỏ, giáo dài | đánh gần tầm xa hơn (giáo dài) | **Cọc Bạch Đằng**: cắm bãi cọc ở chỗ giặc đông nhất, giặc trong bãi đi chậm và mất máu từng giây; thuyền mất gấp đôi |
| 10. Sông Như Nguyệt | Lý Thường Kiệt (`lyThuongKiet`) | hạ Quách Quỳ lần đầu | giáp trụ, áo choàng đỏ, cầm kiếm, đeo cuộn thơ | đánh gần, giữ đội | **Nam quốc sơn hà**: ngâm thơ, quân ta quanh mình hồi máu, giặc quanh mình nao núng (giảm sức đánh) |

- **Đã chốt** (chủ dự án chọn): Đầm Dạ Trạch là Triệu Quang Phục (người đánh ở Dạ Trạch, Lạc hầu đã nhắc); Lý Nam Đế (Lý Bí, vua nước Vạn Xuân) không thành tướng mà có mặt trong đoạn truyện Triệu Quang Phục về: Lý Nam Đế thua Trần Bá Tiên, lui về động Khuất Lạo, trao binh quyền cho Triệu Quang Phục; Triệu Quang Phục đưa quân vào đầm Dạ Trạch, Chử Đồng Tử hiện về trao móng rồng. Lý Nam Đế chỉ có ảnh trong hộp thoại truyện, không có khung xương, không đánh trận.
- Năm kỹ năng chọn cho khác sáu kỹ năng sẵn có: chưa có kỹ năng nhắm một kẻ (Chém cá kình), ẩn (Ngày ẩn đêm ra), tăng sức đánh cả đội và kéo giặc (Hắc Đế dấy binh), vùng làm chậm có sát thương theo giây (Cọc Bạch Đằng), làm yếu giặc (Nam quốc sơn hà).
- Hạ boss lần đầu thì đoạn truyện ngắn (hộp thoại như khi Hai Bà về, `story.ts`) rồi tướng về; Lạc hầu báo một lần.

### Chỉ số (dự kiến)

| Tướng | Máu | Sức đánh | Tầm | Tốc chạy | Nghỉ giữa hai đòn |
|---|---|---|---|---|---|
| Bà Triệu | 680 | 23 | 1,2 | 1,7 | 1,0 |
| Triệu Quang Phục | 560 | 21 | 1,1 | 2,3 | 0,8 |
| Mai Thúc Loan | 820 | 19 | 1,1 | 1,8 | 1,1 |
| Ngô Quyền | 640 | 21 | 1,8 | 1,9 | 1,0 |
| Lý Thường Kiệt | 600 | 20 | 1,2 | 1,9 | 1,0 |

Để so: Gióng 500/22, Cao Lỗ 700/20, Trưng Trắc 650/20.

Kỹ năng (dự kiến):
- **Chém cá kình**: 260 sát thương vào kẻ nhiều máu nhất trong 6 ô (boss nhận đủ), hồi 14 giây.
- **Ngày ẩn đêm ra**: cả đội ẩn 4 giây (giặc không nhắm, quái đang đuổi mất dấu), đòn thường đầu tiên của mỗi tướng sau khi hiện ra ×2,5; hồi 18 giây. **Đã làm (PR 2)**: quái mất dấu thì đứng lại tại chỗ chứ không quay về chỗ mọc, vì về tới chỗ mọc là hồi đầy máu, Tự đánh dùng kỹ năng khi đánh dở sẽ làm quái hồi máu; hết ẩn thì quái đã bị đánh đuổi lại. Đang ẩn vẫn đánh được, đòn đánh lúc ẩn như thường; đòn ×2,5 là đòn đầu tiên sau khi hết ẩn (`NGAY_AN`, `Fighter.an`, `Fighter.phuc` ở `battle.ts`; `dangAn` ở `daNgoaiTran.ts`).
- **Hắc Đế dấy binh**: cả đội +30% sức đánh trong 8 giây; giặc trong 3 ô quanh Mai Thúc Loan nhắm vào ông; hồi 16 giây.
- **Cọc Bạch Đằng**: bãi cọc bán kính 2,5 ô trong 6 giây, giặc trong bãi chậm còn 50%, mất 25 máu mỗi giây (thuyền, lâu thuyền 50); hồi 14 giây.
- **Nam quốc sơn hà**: quân ta trong 6 ô hồi 20% máu; giặc trong 6 ô giảm 30% sức đánh trong 6 giây; hồi 18 giây.

### Đánh ở đâu (chờ chủ dự án chọn)

- **Đề xuất: chỉ ở dã ngoại.** Chọn vào đội dã ngoại như tướng cũ; không ra phó bản, thử thách, đồn, giữ kinh đô, Đấu thành. Lý do: phó bản, thử thách đo độ khó theo đúng tướng của chương (`heroesFor`, các test cân bằng); thêm tướng vào đó là phải đo lại cả 40 màn, 40 thử thách. Dã ngoại là chỗ năm người này đã có truyện.
- Cách khác: (b) cho chọn thêm ở phó bản đánh lại và thử thách đã thắng (không ảnh hưởng chuẩn lần đầu, nhưng phải chặn khỏi phá thưởng thử thách); (c) để dành mỗi người một chương 6–10 về sau, giờ chỉ làm dáng và đồ.
- Ở kinh đô: đứng chầu trong sân Điện; không nhận doanh (doanh trại đã đủ 5 doanh), không kiệt sức (dã ngoại không xét kiệt sức). Sân có 14 chỗ, đã dùng 11, nên đủ 16 thì phải nới sân thêm 2 chỗ (sửa `DIEN_LOT` và bản vẽ ở `docs/bo-cuc-cong-trinh.md`); làm khi tới tướng thứ tư. **Đã làm (PR 1)**: Bà Triệu đứng chỗ 3 (ngoài cùng hàng ngai bên phải, cạnh voi đá); chụp thử thì chỗ 12 sát cổng bị mái cổng che, chỗ 0 bị Sơn Tinh trên mỏm đá che. **PR 3**: sân nới thêm hai chỗ (ô `u`, chỗ 14, 15 ngoài cùng hàng ba): Mai Thúc Loan 14, Triệu Quang Phục 15. **PR 4, 5**: nới thêm hai chỗ: cột ngoài giữa hàng ba và hàng gần cổng bên trái (Ngô Quyền), ngoài cùng hàng ngai bên phải cạnh Bà Triệu (Lý Thường Kiệt); chỗ đối xứng với Ngô Quyền bên phải nằm ngay sau lầu trống đồng, chụp thử thì bị che. Ô `u` đánh số từ trên xuống, trái sang nên số chỗ đổi lại: 14 Lý Thường Kiệt, 15 Mai Thúc Loan, 16 Triệu Quang Phục, 17 Ngô Quyền. Sân đủ 18 chỗ, dùng 16.

### Trang bị: năm bộ mới (20 món)

| Bộ | Của tướng | Vũ khí | Giáp | Phục sức | Bảo vật | 2 món | 4 món |
|---|---|---|---|---|---|---|---|
| Núi Nưa | Bà Triệu | Gươm Núi Nưa | Áo giáp vảy đồng | Voi trắng một ngà | Trâm vàng | +10% Máu | Chém cá kình 260 → 330, thêm choáng 1 giây |
| Dạ Trạch | Triệu Quang Phục | Giáo Dạ Trạch | Áo lau sậy | Thuyền độc mộc | Móng rồng | +8% Tốc đánh | ẩn 4 → 5 giây, đòn đầu ×2,5 → ×3 |
| Vạn An | Mai Thúc Loan | Đại đao | Giáp da trâu | Áo bào đen | Ấn Hắc Đế | +8% Giáp | +30% → +40% sức đánh, 8 → 10 giây |
| Bạch Đằng | Ngô Quyền | Giáo dài | Giáp sắt | Ngựa chiến | Cọc lim bịt sắt | +10% Uy lực kỹ năng | bãi cọc 2,5 → 3,2 ô, 6 → 8 giây |
| Như Nguyệt | Lý Thường Kiệt | Kiếm | Giáp trụ | Áo choàng đỏ | Cuộn thơ thần | +8% Hồi kỹ năng | hồi 20% → 25% máu, giặc giảm 30% → 40% |

- Bộ của tướng nào chỉ rơi khi tướng ấy đã về: quái và boss map của tướng ấy rơi bộ ấy (nguồn `daQuai`, `daBoss`); giữ kinh đô, đồn vẫn chỉ rơi bộ của các tướng truyện đã về như cũ, phó bản, thử thách theo chương như cũ (bộ tướng dã ngoại ở `BO_DA`, `boRoi`, `roiDo(..., bo)` ở `trangBi.ts`). Cấp đồ 5, phẩm theo trần chương như mọi đồ dã ngoại.
- Ai mặc cũng được như sáu bộ cũ, nên món bộ mới có thể nằm trên tướng giữ thành trong bản chụp Đấu thành: máy chủ phải nhận năm bộ mới ở cấp đồ 5 (`kiemMon`, `luat.js`; mã luật đổi thì máy khách cũ được báo cập nhật).
- 20 ảnh món vẽ sẵn (`doTuong.ts`, `node scripts/anh-do.mjs`), hình tướng mặc đồ, vũ khí ánh lên khi đủ bộ (màu: trắng ngà Núi Nưa, xanh đầm Dạ Trạch, đen ánh tím Vạn An, xanh biển Bạch Đằng, đỏ son Như Nguyệt).

### Hình

- Năm tướng có khung xương ở `heroes.ts` (đứng, đi, đánh, ngã, kỹ năng, thắng), nặn bằng `nanNguoi.ts`, `nanDo.ts`; nặn sẵn trong worker (`nanSan.ts`) khi có tướng ấy về. Đầu tướng nam đội miện lá `mien` cùng dáng các tướng nam, mỗi người một điểm nhấn riêng (chủ dự án chốt: cùng kiểu dáng nhưng phải khác nhau; Triệu Quang Phục là trăng khuyết bạc); Bà Triệu đội búp lá `bupLa` như Hai Bà, cài trâm.
- Voi trắng một ngà: đất nặn voi trận (`nanThu.ts`) đổi màu trắng ngà, bỏ một ngà, bành không lọng. Ngựa chiến Ngô Quyền dùng ngựa có sẵn đổi màu.
- Kỹ năng vẽ ở `battleView.ts`: đường chém sáng (Chém cá kình), sương đầm phủ đội (Ngày ẩn đêm ra; tướng ẩn thì mờ đi), cờ đen phất và vòng sáng quanh đội (Hắc Đế dấy binh), cụm cọc mọc lên rồi thụt xuống (dùng `cocBachDang` của map 9), chữ thơ bay và vòng đỏ (Nam quốc sơn hà).
- Hình tướng đứng chầu, ảnh bán thân ở bảng tướng như các tướng khác. Nhóm chụp `node scripts/chup-nhan-vat.mjs tuong` thêm năm người.

### Bản lưu, code

- **Không lên bản lưu** (đã làm ở PR 1, thay cho bản lưu 36 dự kiến): giờ boss mọc lại `daNgoai.boss` lúc đầu là 0 và hạ boss thì hẹn sau đồng hồ chơi, không bao giờ về lại 0, nên `boss[map − 1] > 0` là đã hạ ít nhất một lần (`tuongDaVe` ở `tuongDa.ts`). Bản lưu cũ đã hạ boss map 6 thì tải lên là có Bà Triệu, đoạn truyện kể một lần.
- Đấu thành: tướng giữ thành trong bản chụp chỉ được là tướng truyện (`HERO_TRUYEN` ở `battle.ts`, `isSnapshotShape` ở `dauThanh.ts`); món bộ mới thì ai mặc cũng được nên máy chủ nhận (`kiemMon`: bộ không có chương riêng tính là chương 5).
- `TuongId`, `HeroKind`, `HERO_KINDS` thêm năm tướng; chỉ số, kỹ năng ở `defs.ts`; chữ ở `vi.ts`. Tướng đã về tính ở luật (`tuongVe` hay tương tự), dùng cho bảng tướng, chọn đội dã ngoại, rơi đồ.
- `battle.ts`: năm kỹ năng chỉ thêm nhánh mới, trận cũ ra y hệt (`tatDinh.test.ts`, đối chiếu Node, Deno, Chromium). Ẩn, tăng sức đánh, làm yếu giặc là hiệu ứng có hạn giờ trên `Fighter`.
- Treo máy (`tiSuc`) tính sát thương của kỹ năng mới theo cùng cách các kỹ năng cũ.

### Test

- `tuongMoi.test.ts`: hạ boss map lần đầu thì đúng tướng về, chỉ một lần; chọn được vào đội; không ra phó bản, thử thách, đồn, giữ kinh đô (nếu chọn đề xuất); từng kỹ năng làm đúng số (nhắm kẻ nhiều máu nhất, ẩn thì giặc thôi nhắm, tăng sức đánh hết giờ thì thôi, bãi cọc làm chậm và trừ máu, ngâm thơ hồi máu và giảm sức đánh); hiệu ứng bộ chỉ khi đúng tướng; nâng bản lưu 35 lên 36.
- `daNgoai.test.ts`: đội có tướng mới đúng cấp khu hạ được quái khu map 6–10, treo máy vẫn trong khoảng ×0,5–1,3 so với đánh thật.
- `trangBi.test.ts`, `dauThanh.test.ts`, `mayChu.test.ts`: món năm bộ mới rút thật hợp luật, máy chủ nhận; `anhDo.test.ts` đủ 44 ảnh món; `anhVuKhi.test.ts`, `hinhTuong.test.ts` thêm năm tướng.
- Chụp kiểm tra: năm tướng mọi tư thế, kỹ năng trên map, sân chầu 16 chỗ, bảng tướng, túi đồ.

### Thứ tự làm (đề xuất: mỗi tướng một lát cắt chạy được)

1. **PR 0**: tài liệu này (PR nháp, chờ duyệt).
2. **PR 1** (đã làm): phần chung (tướng về khi hạ boss, chọn đội, đứng chầu, không lên bản lưu) và trọn Bà Triệu: luật (`TUONG_DA_IDS`, `TUONG_DA_MAP`, `BA_TRIEU`, `CA_KINH` ở `defs.ts`; `tuongDa.ts`), Chém cá kình (`useSkill` ở `battle.ts`, tầm tự dùng ở `daNgoaiTran.ts`), đoạn truyện `baTrieu`, dáng (`makeBaTrieu`, `VOI_TRANG`, `giapVayDong` ở `heroes.ts`; voi trận nhận màu da và một ngà mọc giữa trán thay hai ngà: `VoiTranLook.skin`, `motNga`), vẽ kỹ năng (`chemCaKinh` ở `battleView.ts`), bộ Núi Nưa (4 món, ảnh, `guomNuiNua`, `tramVang`), `tuongMoi.test.ts`, nhóm chụp `node scripts/chup-nhan-vat.mjs tuongDa`, cảnh chụp `ba-trieu`, `ba-trieu-tui`, `ba-trieu-dien`, `ba-trieu-truyen`.
3. **PR 2** (đã làm): Triệu Quang Phục và bộ Dạ Trạch: `TRIEU_QUANG_PHUC`, `NGAY_AN` ở `defs.ts`; nhánh `ngayAn` của `useSkill`, đòn gấp bội ở `strike` (`battle.ts`); quái không thấy người đang ẩn (`taGan`, `buocQuai` ở `daNgoaiTran.ts`), Tự đánh dùng khi có quái trong 4 ô; đoạn truyện `trieuQuangPhuc` (Lý Nam Đế trao binh quyền, người nói `lyNamDe` chỉ có biểu tượng trong hộp thoại); dáng `makeTrieuQuangPhuc` (đi bộ, đội miện lá cùng dáng các tướng nam nhưng có điểm nhấn riêng theo "ngày ẩn đêm ra" (`mienTqp`: trăng khuyết bạc ôm sao vàng thay mặt trời trống đồng, lá khảm xanh đầm, chóp bạc, khăn xanh đầm hai dải sau gáy; chủ dự án chốt không đội mũ đâu mâu, mỗi tướng miện cùng kiểu nhưng phải có điểm nhấn khác nhau); bảo vật Móng rồng `mongRong` là móng vàng ôm ngọc rồng, không vuốt nhọn (chủ dự án thấy bản vuốt ngà nhọn kinh dị), áo lau sậy `aoLauSay`, giáo Dạ Trạch `giaoDaTrach`), sương đầm và lau sậy phủ người đang ẩn (`syncSuong`, `ngayAn` ở `battleView.ts`); bộ Dạ Trạch (4 món, ảnh; `thuyenDocMoc`); đứng chầu chỗ 0 sân Điện; chụp `node scripts/chup-nhan-vat.mjs tuongDa`, cảnh `tqp`, `tqp-tui`, `tqp-truyen`, `tqp-dien`. Các chỗ trước viết riêng cho Bà Triệu nay chung cho mọi tướng dã ngoại (`laTuongDa` ở `tuongDa.ts`).
4. **PR 3** (đã làm, chung PR với PR 2 vì PR 2 chưa gộp): Mai Thúc Loan và bộ Vạn An: `MAI_THUC_LOAN`, `HAC_DE` ở `defs.ts`; nhánh `hacDe` của `useSkill` (cả đội có `Fighter.hang` giây thêm `hangV` sức đánh, cộng ở `strike`; quái dã ngoại trong 3 ô quay sang đuổi ông qua `nha.duoi`), Tự đánh dùng khi có quái trong 3 ô; đoạn truyện `maiThucLoan` (phu gánh vải nộp cống, thành Vạn An); dáng `makeMaiThucLoan` (da đen sạm: thêm `BodyLook.skin`, `FaceLook.skin` ở `body.ts`, tô ở `nanNguoi.ts`; vạm vỡ, giáp da trâu `giapDaTrau`, áo bào đen `aoBaoDen`, đại đao `daoVanAn`, miện lá điểm nhấn Hắc Đế `mienMtl`: lá sơn đen khảm đỏ, nan vàng, mặt trời vàng viền đỏ, chóp đỏ), vòng đỏ sẫm và khói đen khi hô quân (`hacDe`, `syncHang` ở `battleView.ts`); bộ Vạn An (4 món, ảnh; `anHacDe`: ấn ngọc đen núm trâu vàng nằm). Sân Điện nới thêm hai chỗ đứng chầu (ô `u` của `DIEN_LOT`, chỗ 14, 15 ngoài cùng hàng ba): Mai Thúc Loan 14, Triệu Quang Phục chuyển từ chỗ 0 sang 15. Chụp cảnh `mtl`, `mtl-tui`, `mtl-truyen`, `dien-da`.
5. **PR 4** (đã làm, chung PR với PR 2, 3 vì chưa gộp): Ngô Quyền và bộ Bạch Đằng: `NGO_QUYEN`, `COC_BACH_DANG` ở `defs.ts`; nhánh `cocBachDang` của `useSkill` cắm bãi cọc ở chỗ giặc đứng đông nhất quanh ông (`densest`), bãi cọc là `Battle.coc` (tâm, bán kính, giây còn lại, máu mất mỗi giây đã nhân uy lực lúc cắm), `stepCoc` (`battle.ts`, gọi trong `stepDa`) làm giặc trong bãi đi chậm như sóng Thủy Tinh (`Fighter.slow`, `TT_WAVE.slow`) và mất máu, thuyền, lâu thuyền mất gấp đôi; Tự đánh dùng khi có quái trong 4 ô; đoạn truyện `ngoQuyen` (Kiều Công Tiễn, Lưu Hoằng Tháo, cọc đầu bịt sắt, nước triều rút, xưng vương đóng đô Cổ Loa); dáng `makeNgoQuyen` (cưỡi ngựa chiến `drawNguaChien` dựng trên khung ngựa sắt của Gióng: ngựa hồng sẫm, tấm che trán sắt, giáp cổ, giáp mông sắt viền xanh biển, phủ yên xanh biển; `onFoot` thì xuống ngựa đứng chầu; giáp sắt Bạch Đằng `giapSatBachDang`, giáo dài `giaoBachDang` cầm gần giữa cán; khăn đỏ vấn hai lớp quanh trán, mối khăn sau gáy, miện lá điểm nhấn sóng nước `mienNq`: lá sắt sáng khảm xanh biển, nan bạc, chóp đỏ, huy hiệu sóng bạc trên đĩa xanh biển thay mặt trời trống đồng), bãi cọc gỗ lim trồi lên trên nền nước sẫm rồi thụt xuống (`cocBachDang`, `cocSpike` ở `battleView.ts`, dùng chung vòng đá Dời non `Crag` có `hold`, `life`); bộ Bạch Đằng (4 món, ảnh; `bakeNguaChien`, `cocLim`: cọc lim bịt sắt, sóng bạc cuộn chân cọc). Chụp cảnh `nq`, `nq-tui`, `nq-truyen`, `nq-dien`.
6. **PR 5** (đã làm, chung PR với PR 2–4 vì chưa gộp): Lý Thường Kiệt và bộ Như Nguyệt: `LY_THUONG_KIET`, `NAM_QUOC` ở `defs.ts`; nhánh `namQuoc` của `useSkill`: quân ta trong 6 ô hồi máu, giặc trong 6 ô có `Fighter.nao` giây nao núng, đánh yếu đi `naoV` (nhân ở `strike`), Tự đánh dùng khi có quái trong 4 ô; đoạn truyện `lyThuongKiet` (đánh trước Ung Châu, phòng tuyến Như Nguyệt, bài thơ thần, Quách Quỳ rút); dáng `makeLyThuongKiet` (đi bộ, giáp trụ đồng vàng viền đỏ son `giapTru`, áo choàng đỏ `aoChoangDo`, áo lụa ngà, râu dài, kiếm `kiemNhuNguyet` lúc nghỉ chúc mũi xuống, cuộn thơ `cuonTho` đeo bên hông; miện lá điểm nhấn bài thơ `mienLtk`: lá sơn đỏ son khảm vàng, cuộn thư giấy ngà hai đầu trục vàng nằm ngang trước trán thay mặt trời trống đồng), vòng đỏ son, bốn chữ "Nam quốc sơn hà" vàng xếp cột trên đầu ông, đốm xanh trên quân được hồi, vòng xám tím dưới chân giặc nao núng (`namQuoc`, `syncNao`, `chuThoTex` ở `battleView.ts`); bộ Như Nguyệt (4 món, ảnh; `cuonThoThan`: cuộn thơ mở dựng đứng, bốn cột chữ son). Chụp cảnh `ltk`, `ltk-tui`, `ltk-truyen`, `ltk-dien`.

### Đã chốt (chủ dự án duyệt nguyên đề xuất)

1. Năm người như bảng; Dạ Trạch: Triệu Quang Phục là tướng, Lý Nam Đế có mặt trong đoạn truyện.
2. Tướng mới chỉ đánh ở dã ngoại. (Lôi đài làm sau cũng nhận năm tướng này; đợt 10 rà soát sửa lời truyện, chú thích cho khớp: đánh ở dã ngoại và Lôi đài.)
3. Về khi hạ boss map lần đầu.
4. Năm kỹ năng, chỉ số, năm bộ đồ và tên món như trên.
5. Làm mỗi tướng một PR, Bà Triệu trước.

## Kế hoạch: nuôi thần thú (chủ dự án yêu cầu, đã duyệt "làm hết 1 lượt", đã làm)

Chủ dự án yêu cầu: lên kế hoạch nuôi thần thú. Như các kế hoạch trước, được chỉnh số ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

**Hiện trạng** (khảo sát code):
- Chưa có thần thú. Có sẵn dáng Rùa Vàng (`makeRuaVang` ở `beasts.ts`), ngựa sắt (trong `makeGiong` ở `heroes.ts`), gà trắng, chim Lạc tĩnh (`lacBird` ở `buildings.ts`), rồng tĩnh ở Đền Rồng Tiên, thân rắn `serpentBody` (`nanQuai.ts`).
- Dã ngoại đội tối đa 3 tướng (`datDoi`, `Battle.heroThem`); tướng dã ngoại về khi hạ boss, không lên bản lưu (`tuongDaVe`). Bản lưu hiện 35.

### Đã chốt (chủ dự án chọn)

- Thần thú là **thú trong truyện**.
- **Tên cho khỏi trùng nhân vật truyện** (đợt 10 rà soát, A4.6): **Ngựa sắt con** (thợ rèn đúc theo mẫu ngựa Gióng; ngựa Gióng vẫn theo Gióng), **Rùa con Kim Quy** (con của thần Kim Quy; Rùa Vàng trong truyện vẫn ở Hồ Kim Quy, truyện An Dương Vương), giữ Chim Lạc, Gà chín cựa (nở từ đàn gà sính lễ Sơn Tinh), Rồng (rồng con dòng Lạc Long Quân). Mã thú giữ nguyên (`thuNgua`, `thuRua`). Gốc tích mỗi thú (`vi.thanThu.goc`) hiện dưới thú đang theo đội và khi giữ ngón trên thẻ thú; lời Lạc hầu báo thú về kể đúng gốc tích ấy.
- **Chỉ đánh ở dã ngoại**: phó bản, thử thách, đồn, giữ kinh đô, Đấu thành không đổi, nên chuẩn cân bằng và máy chủ giữ nguyên. (Lôi đài làm sau cho thú đứng ngoài sân tự ra chiêu, `LOI_THU`.)
- Nuôi bằng **cho ăn**; thần thú **đi lại, bay trong kinh đô** (chỉ để nhìn).
- **Mở khi dã ngoại mở** (từ đợt 1 của bản rà soát: chương 2, xem mục dã ngoại: Mở theo truyện).

### Đã làm (số cuối, khác đề xuất ở các chỗ sau)

- **Không lên bản lưu**: `GameState.thanThu` là trường tùy chọn như `dauThanh` (`isThanThuState` ở `thanThu.ts`; sai dạng thì bỏ riêng phần ấy, `thuNay` tạo mới). Thay cho bản lưu 36 dự kiến.
- Cá không vào kho, nên chim Lạc ăn gạo và vỏ ốc (15 mỗi thứ × cấp); rồng ăn vỏ ốc và gạo (20 mỗi thứ × cấp); ngựa sắt sắt 30, gà gạo 30, Rùa Vàng vỏ ốc 30 (× cấp) (`THAN_THU` ở `defs.ts`).
- Kỹ năng thú chỉ tự dùng khi Tự đánh bật, như kỹ năng tướng (`THAN_THU_KY`; `kyThu` ở `daNgoaiTran.ts`). Treo máy cộng sức thú, đòn thường nhân `DA_TREO.kyThu` = 1,5 cho gồm kỹ năng.
- Lên cấp sau `1 + floor(cấp / 5)` bữa: tới cấp 50 chừng 270 bữa (`THAN_THU_NUOI`).
- Thú về: Lạc hầu báo một lần mỗi con bằng dòng tin (`hinted` `thanThu_<id>`), không có đoạn truyện riêng.
- Dáng (vẽ lại sau khi chủ dự án chê "xấu quá", chọn nặn liền khối, to hơn, bay cao hơn): ngựa sắt là ngựa của Gióng yên để trống (`makeNguaSat` ở `heroes.ts`); Rùa Vàng bò như rùa biển (`makeRuaThan` ở `beasts.ts`); gà chín cựa nặn từ đất nặn gà, lông đỏ son, bờm cổ vàng óng phủ vai, ức đỏ sẫm, dải cánh nâu, đuôi lông liềm xanh đen dài cong, mào to, tích dài, chín cựa vàng (`GA_CUU`, `RoosterLook` ở `nanThu.ts`; gà trắng nghìn năm giữ y như cũ); chim Lạc nặn liền khối như trên mặt trống đồng: mình thon trắng ngà, cổ dài, mỏ dài nhọn, mào ba lông đỏ, cánh đồng lông xếp lớp có vòng tròn đồng tâm và vạch song song, đuôi năm lông đỏ vàng (`lacBody` ở `nanThu.ts`); rồng nặn liền khối mười đốt uốn sóng: bụng vàng, vòng vảy sẫm, vây lưng đỏ răng cưa, đầu mõm dài hàm hé, sừng hươu vàng, bờm đỏ, râu vàng, bốn chân vuốt vàng, đuôi xòe lửa (`dragonBody`, `RONG_MAU` ở `nanQuai.ts`). Khung xương, tư thế của chim Lạc, rồng ở `render/thanThu.ts`.
- Dáng lần ba (chủ dự án chê gà, rùa, rồng vẫn xấu: rồng như thằn lằn, cá sấu, màu xanh lá không hợp, ít chi tiết, bay cứng; gà tròn như quả bóng, màu loang lổ, đuôi xấu; rùa mai tròn như cái bát, đầu như mèo, vàng một màu):
  - Rồng theo kiểu rồng thời Lý: mình vàng kim mảnh dài như rắn, mười bảy đốt uốn nhiều khúc tròn chữ S, thuôn về đuôi; vòng vảy đồng sẫm, bụng ngà; đầu nhỏ thanh, mõm dài, mũi cuộn, hàm hé; mào lửa đỏ năm dải vắt dài ra sau; sừng nhỏ; râu vàng dài cuộn; ngọc lửa trước miệng; vây lưng đỏ liền như lửa; bốn chân nhỏ mảnh ba vuốt; đuôi xòe lửa lớn. Bay thì sóng chạy dọc mình rõ hơn (`RONG_MAU`, `dragonPieces` ở `nanQuai.ts`; `RONG_MINH`, `poseRong` ở `render/thanThu.ts`).
  - Gà chín cựa theo dáng gà chọi Việt: đứng thẳng, ức ưỡn, cổ cao, đùi dài, cẳng vàng dài chín cựa (trái năm, phải bốn), mào nụ, mặt đỏ; bờm cổ vàng cam liền một mảng phủ vai và yên lưng, mình đỏ sẫm, ức và dải cánh xanh đen; đuôi chín lông liềm dài vồng lên rồi rủ cong, xanh đen xen xanh ngọc (`GA_CHOI`, `gaChoiBody` ở `nanThu.ts`; khung `GA_CHOI_DEFS` ở `beasts.ts`). Gà trắng nghìn năm giữ y như cũ.
  - Rùa Vàng thần thú: mai dẹt dài vàng kim chia múi lục giác bằng rãnh đồng sẫm, vành mai vàng nhạt có vạch; cổ dài, đầu rùa thật mỏ khoằm ngà, râu vàng dưới cằm; da xanh ngọc có đốm sẫm; chân chèo trước dài; ngọc sáng trên đỉnh mai, quầng sáng dáng thần (`RUA_THAN`, `ruaThanBody` ở `nanThu.ts`; khung `RUA_THAN_DEFS`, `makeRuaThan` ở `beasts.ts`). Rùa Vàng trong truyện (`makeRuaVang`) giữ y như cũ.
- Dáng lần bốn (chủ dự án: chân rồng kỳ, gà nên hơi giống phượng hoàng, rùa gần giống Quy trong tứ linh):
  - Chân rồng mảnh vươn như đang vồ: bắp tay chĩa ra ngoài, khuỷu gập, chân trước vươn tới, chân sau duỗi ra sau; bốn vuốt xòe quặp và một ngón sau; chùm lửa đỏ ở khuỷu.
  - Gà chín cựa thêm nét phượng: mào ba lông dài mút tròn có mắt lông; cánh năm lông dài xòe mút vàng, xanh ngọc; năm dải lông phượng đỏ xen vàng thướt tha kéo ra sau, mút xòe tròn có mắt lông vàng tâm xanh (khóa nặn `thanThu:gaPhuong`).
  - Rùa Vàng thần thú thành Long Quy: đầu rồng (mõm dài, mũi cuộn, u mày, hàm há, răng nanh, mắt lửa), sừng nhỏ nằm rạp ra sau (không dựng như tai), bờm lửa đỏ vắt dọc cổ, chòm râu cằm, râu vàng dài cuộn từ mép mõm, chùm lửa ở khuỷu chân, đuôi xòe như mây lửa (khóa nặn `thanThu:longQuy`).
- Dáng lần năm của rồng (theo ảnh mẫu chủ dự án gửi: rồng vàng mình tròn phủ vảy, đầu to sừng hươu, bờm vàng, vây lửa): mình vàng kim to tròn hơn, phủ vảy cá xếp so le, bụng ngà có đốt ngang; đầu to (mọi chỗ trên đầu nhân 1,25): mõm dài, mũi cuộn, má phồng, u mày, hàm há miệng đỏ, răng nanh, mắt lửa; sừng hươu chẻ nhánh màu ngà; bờm chín dải vàng mút cam bay ra sau, chòm râu cằm; râu vàng dài nặn liền vào đất (không dựng bằng ống); vây lưng như lửa vàng mút cam; chân khỏe, túm lông vàng ở khuỷu, năm vuốt ngà xòe; đuôi năm dải lửa dài. Bỏ ngọc lửa (khóa nặn `thanThu:rongVang`).
- Cổ rồng (chủ dự án: cổ không mềm mại): ngực ngóc lên (pha 2,6 của đường sóng `RONG_MINH`), cổ là đường cong bậc hai nối tiếp hướng mình ở ngực lên tới gáy, sáu khúc thon dần, trọng số pha dần từ xương cổ sang xương đầu; hết chỗ bẻ gắt, cục phồng dưới hàm.
- Nặn rồng: râu, sừng, mỗi bộ vuốt, mỗi túm lông khuỷu, bờm nặn riêng trong hộp nhỏ quanh chỗ ấy; vây, lông dẹt giữ cầu bao (`keepBound` ở `nan.ts`), cho rồng nặn chừng ba giây thay vì mười hai. Thần thú đã về được nặn sẵn trong worker lúc mở game (việc `thu` của `prewarmJobs`, trước cả quân), nên vào kinh đô, vào map không đứng hình.
- Cỡ ba dáng 0,85 / 1,15 / 1,5 (`DANG_CO`). Dáng thần: thú đi đất có quầng sáng mờ dưới chân, thú bay có đốm sáng bay quanh mình. Ở kinh đô chim Lạc bay cao 7 ô lượn vòng 9 ô quanh Điện, rồng bay cao 9 ô vòng 14 ô; ở dã ngoại thú bay bay trên đầu tướng cưỡi voi. Chưa nặn sẵn trong worker (dã ngoại chưa nặn sẵn), lần đầu vào map nặn ở luồng chính rồi cất kho.

### Năm thần thú

| Thú | Về khi | Vai trên map | Kỹ năng (tự dùng) | Ở kinh đô | Món ăn ưa |
|---|---|---|---|---|---|
| Chim Lạc | dã ngoại mở | bay, bắn xa | Lượn trống đồng: bổ nhào một vùng nhỏ | bay vòng trên Điện | cá |
| Ngựa sắt | hạ đại tướng Ân (map 1) lần đầu | đánh gần | Phun lửa: vùng hình nón trước mặt | phi dọc đường đi | sắt |
| Gà chín cựa (lễ vật Sơn Tinh) | hạ Thủy Tinh (map 2) lần đầu | nhanh, đánh liên hồi | Chín cựa: mổ liền 3 đòn | mổ thóc cạnh ruộng | gạo |
| Rùa Vàng | hạ gà trắng nghìn năm (map 3) lần đầu | đỡ đòn | Mai thần: cả đội bớt 30% đòn nhận vài giây | bò, bơi ở sông hay Hồ Kim Quy | vỏ ốc |
| Rồng (giống Lạc Long Quân) | hạ Triệu Đà (map 4) lần đầu | bay, đánh vùng, mạnh nhất | Phun nước: vùng lớn | bay uốn quanh kinh đô | cá và vỏ ốc |

- Thú về xét như tướng dã ngoại (`daNgoai.boss[map − 1] > 0`), không lưu; Lạc hầu báo một lần, đoạn thoại ngắn.
- Mỗi lần mang **một thần thú** theo đội, không chiếm chỗ tướng.

### Nuôi

- Mỗi thú một cấp riêng 1–50 và thanh kinh nghiệm. Mỗi bữa trả món ăn ưa (giá tăng theo cấp, chừng `30 × cấp`), được kinh nghiệm thú.
- **Bữa hồi theo giờ**: một bữa mỗi 15 phút chơi, tích tối đa 4, lúc vắng vẫn hồi; để người chơi quay lại đều, không đổ hết kho một lúc.
- Ba dáng theo cấp: **non** (1–9, nhỏ), **lớn** (10–29), **thần** (30 trở lên, có hào quang).
- Mỗi cấp +4% máu và sức đánh; thú gốc chừng 40–60% một tướng; cấp chung dã ngoại cũng cộng.
- Đánh quái không cho thú kinh nghiệm, chỉ cho ăn mới lên cấp.

### Trận trên map

- Thú là người phe ta có cờ `thu`: đi theo tướng đầu, đánh mục tiêu của tướng đầu hay quái gần nhất; ngã thì nằm chờ như tướng, cả đội ngã thì về trại cùng.
- Kỹ năng tự dùng khi hồi xong và có quái trong tầm, không thêm nút.
- Treo máy (`tiSuc`) cộng sức thú.

### Kinh đô (chỉ để nhìn, không luật nào đọc tới)

- Mọi thú đã về hiện ra: chim Lạc, rồng bay theo đường cong trên Điện; ngựa sắt, gà, rùa đi theo đường đi hay ô trống gần Điện, không đè công trình; rùa xuống sông hay Hồ Kim Quy nếu có.
- Chạm thú mở thẻ Thần thú của bảng Tướng. Có trận, đang xem bãi chiến thì ẩn.

### Giao diện

- Thẻ Thần thú của bảng Tướng (đợt 6 của bản rà soát; trước là nút Thần thú ở cột nút bên phải), hay chạm thú ở kinh đô. Chọn thú đi theo cũng làm được ngay ở bảng Dã ngoại. Mỗi thú: ảnh, cấp, thanh kinh nghiệm, bữa còn (đếm ngược bữa sau), nút Cho ăn (kèm giá), nút Mang theo.
- Thanh trên map dã ngoại thêm máu thú.

### Code

- `src/game/thanThu.ts` mới: thú đã về, cho ăn, bữa hồi, cấp, dựng thú vào trận; số ở `defs.ts` (`THAN_THU`, `THAN_THU_AN`, `THAN_THU_BUA`); chữ ở `vi.ts` mục `thanThu`.
- `GameState.thanThu` (cấp, kinh nghiệm mỗi thú; bữa tích, mốc bữa; thú mang theo): **bản lưu 36**.
- `battle.ts`: `Battle.thu` tùy chọn (trận cũ, Đấu thành ra y hệt), nhánh kỹ năng mới. `daNgoaiTran.ts`: thêm thú vào trận, thú đi theo đội. `daNgoai.ts`: treo máy cộng thú.
- Hình `src/render/thanThu.ts` mới: chim Lạc có xương vỗ cánh, ngựa sắt không người cưỡi, gà chín cựa từ gà trắng đổi màu thêm cựa, Rùa Vàng dùng sẵn, rồng có xương từ thân rắn thêm sừng, râu, vuốt; ba cỡ theo dáng, hào quang dáng thần; nặn sẵn trong worker.
- `world.ts`: thú bay, đi trong kinh đô, chạm thú. `src/ui/thanThu.ts` mới: bảng.

### Test

- `thanThu.test.ts`: thú về đúng boss, một lần; cho ăn trừ đúng của, thiếu của hay hết bữa thì chặn; bữa hồi 15 phút, trần 4, lúc vắng cũng hồi; lên cấp, trần 50, đổi dáng ở cấp 10, 30; thú chỉ có ở dã ngoại; kỹ năng đúng số; nâng bản lưu 35 lên 36.
- `daNgoai.test.ts`: treo máy có thú vẫn trong khoảng ×0,5–1,3 so với đánh thật. Trận cũ ra y hệt (`tatDinh.test.ts`, đối chiếu Node, Deno, Chromium). Người chơi mô phỏng không nuôi thú nên nhịp lên Điện không đổi; rà kinh tế chỗ tiêu mới.

### Thứ tự làm

1. **PR 0**: tài liệu này (PR nháp, chờ duyệt).
2. **PR 1**: luật: thú về, cho ăn, bữa hồi, cấp, thú trong trận dã ngoại, treo máy, bản lưu 36.
3. **PR 2**: hình năm thú ba dáng, vẽ trong trận, nhóm chụp `thanThu`.
4. **PR 3**: thú đi lại, bay trong kinh đô; bảng Thần thú; chụp kiểm tra.

## Kế hoạch: Nhà thuốc nam (chủ dự án đã duyệt, đã làm)

Học từ Thronewake (nhà Herbalist cứu 40–55% quân ngã). Trước đây lính ngã ở mọi trận là mất hẳn. Chủ dự án chốt ba điều: cứu ở **mọi trận trừ trận đảo**; thương binh **chữa dần theo giờ, cả lúc vắng**; **mở ở Điện 4, cấp nhà 1 → 10 cứu 30% → 55%**. Thêm hai người đi hái thuốc (chỉ để nhìn).

### Luật (`src/game/nhaThuoc.ts`, bản lưu 36)

- Công trình `nhaThuoc` 4×4, 10 cấp, mở ở Điện 4, mỗi kinh đô một nhà (`BUILDINGS.nhaThuoc`), số ở `NHA_THUOC` (`defs.ts`): phần cứu `cuu` 30% → 55%, giường `giuong` 8 → 64 chỗ quân, thời gian chữa một chỗ quân `chuaMs` 30 → 8 giây (voi chiến 3 chỗ thì lâu gấp ba).
- Trận xong (giữ kinh đô `finishRaid`, phó bản và thử thách `finishStage`, đánh đồn `finishCamp`, Đấu thành đánh thật `nhanKetQua`): trừ quân ngã rồi khiêng về nhà thuốc `floor(ngã × tỉ lệ)` mỗi binh chủng theo nhà còn nguyên cấp cao nhất, không quá số giường còn trống; phần thừa mất như cũ (`truQuanNga`, `nhanThuong`). Kết quả trận ghi `thuong`. Trận đảo không đổi (thua là chết hết). Máy chủ Đấu thành không đổi: chỉ máy khách khiêng về.
- Thương binh (`state.thuong`) không chiếm chỗ quân, không ra trận, vẫn ăn gạo (`foodPerMinute`). Chữa từng người theo thứ tự giáo binh, cung thủ, lính nỏ, voi chiến (`hoiThuong`, gọi trong `tick` và cả quãng vắng ở `applyOffline`); khỏi thì về doanh trại nếu còn chỗ, hết chỗ thì nằm chờ. Nhà hư thì không cứu, không chữa tới khi sửa.
- Người chơi mô phỏng không dựng nhà thuốc nên nhịp cân bằng và chuẩn độ khó không đổi.

### Giao diện, hình

- Bảng nhà thuốc (`ui/nhaThuoc.ts`): tỉ lệ cứu, giường, thương binh, đếm ngược người kế tiếp khỏi (thay tại chỗ), chờ chỗ doanh trại, cấp sau. Bảng kết quả trận có dòng "Được khiêng về nhà thuốc"; bảng lúc vắng báo số người chữa khỏi; bảng nơi ở có dòng "Đang chữa".
- Hình (`render/congTrinh/nhaThuoc.ts`, bản vẽ ở `docs/bo-cuc-cong-trinh.md`): nhà sàn lang y, giàn phơi lá, lán chõng có thương binh nằm theo số đang chữa, cối giã thuốc, vườn thuốc, lò sắc thuốc. Ba người: lang y giã thuốc, hai người hái thuốc.
- Hai người hái thuốc thay phiên rời vườn lên chỗ hái gần nhất (ô sát rừng chưa phát hay ô có cây dại, trong `HAI_XA` ô; `duongHai` ở `vanChuyen.ts`, `tuyenHai` ở `render/ganhHang.ts`), cúi hái `HAI_S` giây rồi gùi đầy lá về; mỗi lúc một người đi. Có trận, giặc sắp tới, ban đêm thì ở nhà.
- Lạc hầu gợi ý một lần khi mở (`NEW_HINTS`). Mẫu kinh đô chừa một chỗ từ Điện 4.

## Kế hoạch: địa hình diorama cho kinh đô (chủ dự án đã duyệt, đã làm cả sáu bước)

Chủ dự án gửi ảnh mẫu kiểu sa bàn (thành trên gò đá nhiều tầng, tường kè đá, sông có thác, cầu gỗ, ruộng cao thấp, làng dưới chân, núi làm phông). Chốt qua buổi hỏi đáp:

- **Lấy bố cục và cảm giác, không lấy kiến trúc** (như doanh trại: ảnh mẫu là thành Nhật, game giữ nét Đông Sơn). Không thành nhiều tầng kiểu Nhật, không anh đào (thay bằng hoa gạo, hoa đào Bắc), không núi tuyết (thay bằng núi đá vôi xanh mờ kiểu Ba Vì, Tản Viên).
- **Chỉ kinh đô** (lưới 76×76 hai bờ). Bãi chiến, dã ngoại, biển, đảo giữ nguyên.
- **Địa hình tự nhiên không đổi luật**: `state.heights`, `baseHeights()`, lũ (`floodMap`, `floodHits`) giữ y như cũ, không nâng bản lưu, kinh đô cũ đứng nguyên. Phần mới là cách vẽ, trừ mẫu kinh đô đắp bậc (bước 5).
- **Không làm khung sa bàn** (camera kéo ra tới biển và quần đảo). Không làm ruộng bậc thang trang trí ngoài lưới.
- **Máy yếu**: mỗi bước đo lag (skill `do-lag`) trước và sau; ở cảnh Điện 8 lệnh vẽ và tam giác tăng không quá 15%. Mọi thứ mới có bản nhẹ dưới `LITE_ZOOM`.

### Các bước (mỗi bước một PR, xong bước này mới sang bước sau; mỗi PR có ảnh chụp kiểm tra, số đo lag, sửa tài liệu này)

1. **Độ cao vẽ mỗi bậc** (đã làm): `LEVEL_H` (`world.ts`) từ 0,3 lên 0,5 cho ra dáng đồi; mọi thứ đứng trên đất (công trình, lính, cầu `bridgeBanks`, nước lũ, thuyền) nâng theo vì cùng lấy `topY`. Đã chụp ba mức 0,4, 0,5, 0,6 gửi chủ dự án; chọn 0,5, chủ dự án muốn đổi thì chỉ sửa một hằng số. Thần thú chỉ bước sang ô chênh dưới hai bậc (`2 * LEVEL_H`), bậc lên thành cao ít nhất một bậc.
2. **Kè đá** (đã làm): vách đứng (mép móng công trình, chỗ đắp nền, chỗ đắp đất) vẽ thành tường kè thay màu đất trơn (`nenDat.ts`); dốc tự nhiên vẫn là dốc cỏ, có đá lộ rải rác. Kè đổi theo cấp Điện như mái: cấp 1–3 đất nện cọc tre, 4–6 đá hộc xếp khan, 7–8 đá xanh đẽo vuông, 9–10 đá xanh có diềm đồng hoa văn. Cách làm: nền đất (`nenDat.ts`) lấy mỗi đỉnh mép ở mặt thấp nhất các ô chung đỉnh, nên ô giữ phẳng (móng công trình, đường, đầu cầu) cao hơn xung quanh dựng vách đứng thay vì để ô thấp bên cạnh dốc lên; vách là một nhóm tam giác riêng của mảnh nền, chất liệu có ảnh kè vẽ canvas (`ke.ts`: `keKieu`, `keTexture`), World đổi ảnh khi Điện lên cấp. Vách xuống sông là nhóm thứ ba, kè bờ đá hộc ở mọi cấp. Dốc tự nhiên pha đốm đá lộ theo nhiễu. Thêm chừng 6 lệnh vẽ, tam giác như cũ.
3. **Núi phông nền, thác** (đã làm): dãy núi đá vôi xanh mờ có mây vắt ngang ở phía bắc và tây sau rừng ngoài lưới (đông nam là biển); vẽ nhẹ: ít mặt, không đổ bóng, không viền mực. Thác chính đổ từ núi xuống đầu nguồn sông Thao ngoài lưới phía bắc; một hai suối nhỏ có thác từ núi phía tây chảy vào rừng ngoài lưới. Chỉ để nhìn. Cách làm: `nuiPhong.ts` (`buildNuiPhong`, World dựng một lần, `update` cho nước thác chảy): núi đá vôi thân tròn méo vách đứng, ba hàng, hàng sau pha màu mờ; khối núi có thác vắt ngang sông Thao cách bìa lưới 15 ô cho camera kéo ra còn thấy; suối phía tây dừng trong rừng ngoài lưới. Chủ dự án chê thác nhìn giả (một tấm phẳng sọc xanh, mép cứng), nên vẽ lại: thác dáng móng ngựa (`ThacDef`: mép là cung tròn, nước đổ vào vũng giữa), vách đá ướt sẫm có rêu ở mép trên dựng theo cung (`vachUot`, vào lưới núi), dòng nước trên đỉnh chảy tới mép, ba dải nước đổ cong ra (văng xa theo căn bậc hai độ rơi, tỏa rộng dần, mép mờ bằng độ trong theo đỉnh), giữa hai dải lộ vách đá; lớp màn bụi nước phồng ra ở nửa dưới cuộn nhanh hơn lớp chính; bọt loang mặt sông trôi vào giữa vũng rồi tan; hơi nước bốc lên là mảnh ảnh mờ quay về camera, tính lại mỗi khung (`update(t, cam)`). Năm lệnh vẽ (núi và suối, mây, nước thác, màn bụi nước, hơi nước), không đổ bóng, không viền mực. `window.__debug.nhinXa(x, z, zoom)` đặt camera bỏ giới hạn tâm nhìn để chụp thác.
4. **Bờ sông** (đã làm): bờ kè đá; ghềnh đá lô nhô giữa lòng sông, ngoài ba ô sát bờ mà thuyền và thủy quái đi. Hình dòng sông (thẳng, rộng 7 ô) là luật, không uốn. Cách làm: mọi ô đất giáp sông (cả ngoài lưới) giữ phẳng trong nền đất nên dựng vách xuống sông, vẽ kè đá hộc (`bankTile` ở `world.ts`). Thuyền khơi, thuyền chiến đi giữa dòng trong lưới, nên ghềnh chỉ ở ô giữa lòng sông khúc thượng nguồn ngoài lưới (sông Thao phía bắc, sông Đà phía tây), một lệnh vẽ (`ghenh.ts`, `buildGhenh`).
5. **Mẫu kinh đô đắp bậc thang** (đã làm; đổi luật, tốn thêm đất đá; xem mục Mẫu kinh đô):
   - Cả bốn mẫu (mẫu thứ năm Nghĩa Lĩnh có bậc riêng, mục 6b). Ruộng (lúa, nếp) xếp thành dãy từ bờ sông lùi vào trong: dãy sát sông giữ bậc 0 để vẫn được nước êm bồi phù sa, mỗi dãy vào trong cao thêm một bậc, tối đa bậc 2; chỗ đất tự nhiên đã đủ cao thì không đắp. Ruộng cao không được phù sa nhưng an toàn khi lũ to.
   - Điện đắp lên bậc 3, các công trình quanh Điện bậc 2, ruộng bậc 0–2 xuống tới sông: ba tầng như thành trên gò (đổi quyết định cũ "Điện chỉ trông như trên đồi").
   - Giá: đúng giá đắp nền công trình hiện có (`raiseBuildingCost`), cộng vào giá áp mẫu; bảng mẫu ghi riêng dòng "Đắp nền".
   - Chương 1 (chưa mở đắp đất) áp mẫu không đắp. Từ chương 2 bảng mẫu có lựa chọn "Đắp bậc thang" bật hay tắt; tắt thì không tốn thêm, bật mà thiếu đất đá thì nút Áp mẫu báo thiếu như thường.
   - Kè đá (bước 2) tự hiện ở chỗ chênh nên ra dáng bậc thang.
   - Đã làm theo đúng các ý trên. Ruộng sát sông móng rộng 5 ô nên lúc san móng đã lên bậc 1 (ô thứ tư từ sông là bậc 1 tự nhiên), như trước khi có bậc thang: dãy gần sông nhất giữ đúng nền ấy, lũ bậc 2 qua cống vẫn bồi.
   - Test (`sapxep.test.ts`): ruộng sát sông vẫn bậc 0 và vẫn được phù sa; giá đắp khớp tổng đắp nền từng công trình; chương 1 hay tắt đắp thì độ cao không đổi; bốn mẫu đủ ba tầng. Người chơi mô phỏng không áp mẫu nên nhịp cân bằng không đổi.
6b. **Mẫu thứ năm: Đồi Nghĩa Lĩnh, đồi liền khối** (chủ dự án yêu cầu sau khi gộp sáu bước: "Điện chính trên cao, các công trình khác ở dưới thấp, ruộng sát với bờ sông"; rồi chọn Cách 3 "đồi liền khối" trong ba cách tạo độ dốc: dốc dài theo số bậc, đắp nền có vai đất, đồi liền khối; đã làm):
   - Mẫu `nghiaLinh` (`mau.ts`), mở khi vào chương 2 như Đê bao (cần đắp đất). Bố cục như Đê bao (đê dọc hai bờ, bến ngoài đê, chòi canh sát đê) nhưng ruộng lúa, ruộng nếp xếp ngay sau bến, làng chài, trước mọi công trình khác, nên chiếm dải đất sát bờ sông trong đê.
   - **Giãn công trình**: hẻm giữa hai nhà rộng 2 ô (`Recipe.rong`, `Draft.rong`: nhà cách đúng một ô cũng bị phạt, nhẹ bằng nửa sát vách) cho sườn đồi giữa các thềm nhà. Đất đã mở không đủ chỗ cho bản giãn thì áp mẫu tự xếp theo bản hẻm một ô (`planMau` thử lại với `hep`), không báo thiếu chỗ.
   - **Mặt bằng theo vòng phố** (`khoiNghiaLinh`; chủ dự án: đồi theo đường đồng mức cắt ngang móng nhà nhìn chắp vá như ghép mảnh, cần thống nhất): khung đường của mẫu là các vòng phố quanh Điện. Điện bậc 4 (`BAC_NGHIA_LINH.dien`), vòng đất sát Điện bậc 3 (cổng Điện có bậc tam cấp), mỗi lần ra ngoài qua một vòng phố thấp một bậc, không dưới bậc 1; phía sông, từ sau đường quanh Điện tới vòng phố đầu thấp thêm một bậc, ngoài vòng phố ấy là vùng ruộng, về đất tự nhiên. Ô đường của vòng phố thuộc mặt bằng phía ngoài, nên chỗ chênh cao chỉ nằm dọc đường; nhà và đất trống giữa hai vòng phố ngang nhau.
   - Áp mẫu (bật "Đắp bậc thang"): mọi công trình, ô trống, ô đường, ô chòi canh trong khung về đúng mặt bằng của vòng phố (`MauPlan.khoi`, `dap`, `doi`): thấp thì đắp (ô trống, ô đường giá bằng 25% giá đắp ô thường, `BAC_NGHIA_LINH.gia`, cộng vào dòng "Đắp nền"), đất tự nhiên nhô cao hơn thì **san xuống, không tốn của** (chỉ mẫu này hạ đất). Cầu, đầu cầu, rừng chưa phát giữ nguyên; công trình sát sông không đắp, nằm phẳng trên mặt bằng chỗ nó đứng (đã đắp từ mẫu cũ thì san xuống). Chủ dự án áp mẫu lên kinh đô thật (đã đắp bậc thang từ mẫu cũ) thấy ruộng, đê, tường nhô lên như bệ giữa đất đã san, nên: tường, đê, lũy cũng về mặt bằng của chỗ nó đứng; ruộng không đắp lên (vẫn được phù sa) nhưng đang cao hơn mặt bằng thì san xuống; vùng ruộng phía sông (ngoài vòng phố đầu) về đất tự nhiên.
   - Bốn mẫu kia (Phong Châu, Đê bao, hai mẫu Cổ Loa) cũng dọn nền cũ khi bật "Đắp bậc thang" (`khoiThuong`; chủ dự án gửi bản lưu thật: áp mẫu khác lên kinh đô đã đắp thì nền cũ, ruộng, đê, tường vẫn nhô như bệ): đất bờ bên này đã đắp cao hơn tự nhiên thì san về tự nhiên, không tốn của (chỗ thấp hơn tự nhiên do mẫu Nghĩa Lĩnh san thì để nguyên, không đắp lại); công trình nhiều ô về đúng bậc của tầng nó thuộc (đất dưới móng cao hơn thì theo đất), cao hơn thì san xuống; công trình sát sông không đắp; tường, đê, công trình một ô theo đất; cầu, đầu cầu, bờ bên kia giữ nguyên. Kinh đô chưa đắp gì thì kết quả y như trước.
   - Tắt "Đắp bậc thang" thì chỉ dời, xếp như trên, không đắp.
   - Test (`sapxep.test.ts`): ở Điện 6, 8, 10 Điện đúng bậc 4 và cao nhất, công trình đúng bậc đồi, ruộng không đắp, ô trống lên đúng bậc đồi và giá khớp, hai ô kề chênh không quá một bậc, có ruộng cách sông không quá một dải bến và đê, áp lần nữa không còn gì đắp; các test chung của mẫu (mọi công trình có lối gánh, đường thẳng, cổng) chạy cả mẫu này.
6c. **Mặt đất làm mượt thay bậc thang, vách kè** (chủ dự án yêu cầu: "Điện chính cao không có chỗ lên xuống; tạo dốc thoải như bờ biển đối với các vùng có độ cao khác nhau thay vì bậc thang", rồi "cần dốc thoải thêm nữa"; đã làm, đổi quyết định ở bước 2 "móng cao hơn đất quanh thì dựng vách kè" và kiểu bờ vát trong ô cao):
   - Chỉ đổi hình vẽ, luật không đổi (bậc đất, lũ vẫn theo `state.heights`). Áp cho cả kinh đô, kể cả đất tự nhiên và đắp tay.
   - `nenDat.ts` làm mượt mặt đất `LAND_MUOT` = 1 lượt (lúc đầu 4 lượt, đồi thoải tới mức không nhìn ra; chủ dự án chốt: mỗi bậc đất vẽ cao `LEVEL_H` = 0,8, sườn thoải đồng màu cỏ không pha nâu đất, chỗ tiếp giáp cổng công trình đứng cao có bậc tam cấp đá `tamCap.ts`); ô đường nằm trên sườn vẽ thành mặt đường ôm theo mặt đất, liền mép (`buildRoadDrape`; chủ dự án: mép góc vuông không liền mạch) (`NenInput.doc`, `computeDoc`): mỗi lượt mỗi ô đất không phải móng lấy trung bình mặt nó và tám ô quanh (bỏ ô sông; móng giữ nguyên mặt mình). Chỗ chênh một bậc vì thế trải thành sườn thoải chừng 4–5 ô; móng công trình là thềm phẳng trên sườn. Đỉnh mép giáp móng lấy mặt móng (đất lên tới mép móng, không vách); đỉnh giữa các ô đất lấy trung bình mặt đã làm mượt; phần giữa ô nội suy Coons từ bốn mép cho mặt liền.
   - Đường đi, đồ trang trí một ô là ô giữ phẳng mềm (`NenInput.soft`): nằm trên sườn thì dốc theo, tấm đường nghiêng theo mặt dốc (`DecorSpot.n`, `Placement.n`); trên đất bằng thì giữ phẳng như cũ.
   - Đồ đứng giữa ô (`groundY` ở `world.ts`) lấy đúng mặt đã vẽ, vì ô trên sườn không còn ở đúng bậc của nó.
   - Vách kè chỉ còn ở chỗ hai móng sát nhau khác độ cao (không có đất giữa để dốc), ở bờ sông (`bankTile`) và ở bệ nền (ý dưới).
   - **Bệ nền và bậc tam cấp đi xuống tới đất** (chủ dự án: "bậc tam cấp vẫn bị lẫn vào nền khi đắp cao", kèm ảnh chụp trong game Điện 8 mẫu Cổ Loa). Lỗi cũ: đất lên tới tận mép móng nên ở mép không có chỗ chênh để bậc đi xuống; bậc dài cố định một ô, ba bậc, nên đắp cao thì mỗi bậc cao cả nửa đơn vị và chìm trong dốc. Sửa (chỉ hình vẽ, luật không đổi):
     - Móng công trình nhiều ô (trừ cầu, tường, đường, đồ trang trí một ô) cao hơn đất thường bên cạnh thì đứng trên **bệ kè thấp**: đất giáp mép dừng dưới mặt móng một đoạn `BE_NEN` (`world.ts`: đắp một bậc chừng 0,35, cao dần theo độ chênh, không quá 0,7; bản thử kinh đô bớt ô vuông hạ còn 0,18 và tối đa 0,35, xem mục ấy), vách kè theo cấp Điện; dốc thoải bắt đầu từ chân bệ (`NenInput.be` ở `nenDat.ts`, không thấp hơn mặt dốc vốn có ở đỉnh ấy). Móng ngang đất bên cạnh thì không có bệ, đất vẫn lên tới mép như cũ.
     - **Bậc tam cấp** (`xepTamCap` ở `tamCap.ts`) đi từ mặt móng xuống tới chỗ gặp mặt đất: mỗi bậc cao chừng `BAC_CAO` 0,17, sâu `BAC_SAU` 0,28 ô, ít nhất 3 bậc, nhiều nhất 12, nên đắp càng cao bậc càng nhiều, càng dài. Lối xuống không lấn sang móng khác, tường, sông; lối ngắn thì bậc cao hơn, tới 0,3, bậc cuối vẫn cao hơn đất quá 0,35 thì thôi không làm bậc (khỏi một khối đất dựng đứng như cột). Kiểu bậc: ý dưới. Người đi qua (dân gánh hàng, lính giữ kinh đô) bước trên mặt bậc (`tamCapY`, `footY` ở `world.ts`).
     - Chủ dự án: bậc đá đẽo có má bậc, trụ đá không hợp thời Văn Lang. Bậc là **bậc đất nện**, mũi mỗi bậc một khúc gỗ tròn nằm ngang giữ đất, hai đầu đóng cọc gỗ; Điện 7 trở lên gỗ sẫm như gỗ lim, Điện 9, 10 đầu cọc bịt đồng (`MAU_BAC` ở `tamCap.ts`).
    - **Lối đất nối chân bậc ra đường** (chủ dự án: "bậc tam cấp như đang nối thẳng vào nền đất, không có đường kết nối vào bậc"; `loiTamCap`, `buildLoiTamCap` ở `tamCap.ts`; chỉ hình vẽ, luật và đường gánh không đổi). Chân bậc có sân đất nện nhỏ (dài `SAN_DAI` 0,4 ô, rộng hơn bậc mỗi bên một chút; chật thì thu hẹp, chật nữa thì bỏ), rồi lối đất rộng `LOI_RONG` 0,7 ô, cùng màu đường đất, mép sẫm, mép so le như lối mòn, vẽ ôm mặt đất, đi tới ô đường gần nhất trong `LOI_XA` 8 ô: tìm trên lưới ô qua đất trống đã mở (không qua công trình, đồ trang trí, cây đá, sông, ô bờ sông), đi thẳng ra trước, ít rẽ, góc bo tròn, vào trong ô đường một đoạn cho đường đè lên. Đường nằm dưới thân bậc không tính (bậc che mất), nên bậc đi đè qua một hàng đường thì lối vòng ra ô đường hai bên. Chân bậc đã ở trên đường thì thôi. Chân bậc chạm ngay móng khác, tường thì lối ra từ hông bậc. Không có đường gần thì một lối mòn ngắn thẳng ra trước (tới `LOI_MON` 1,2 ô), thu nhọn ở đầu. Ô lối, sân đi qua không mọc cỏ dại (`World.loiTiles`, `syncWild`).
    - Còn một chỗ chưa ổn: mẫu Cổ Loa từ Điện 7, Điện đắp cao 2 bậc đất nên bậc cổng Điện có 7 bậc, dài gần hai ô, phủ kín sân hai ô trước cổng (bản đầu `SAN_DIEN`; nay vòng trong cách Điện 2 ô cả bốn mặt, mục Mẫu Cổ Loa: thành cách nhà 2 ô, sân vẫn hai ô), chân bậc sát chân thành vòng trong. Lối đi ra từ hông bậc dọc chân thành, nhưng nhìn từ góc camera thường thì nóc thành che mất chân bậc và lối. Muốn thấy rõ thì phải nới sân trước Điện hay đắp sân cao lên cho bậc ngắn lại: chờ chủ dự án chọn.
     - Mẫu Cổ Loa (cả Cổ Loa giữ sông) để thành trong sát Điện, cổng Điện nhìn thẳng vào thành dày ba ô chỉ cách một ô đường, bậc Điện chỉ xuống được một rãnh hẹp: chủ dự án chọn chừa sân trước cổng Điện (xem mục Mẫu kinh đô: khung đường).
   - Test (`nenDat.test.ts`): móng cao không có vách xuống đất, đất giáp mép lên tới mặt móng và thấp dần ra xa, móng vẫn phẳng, đất xa móng dốc dưới một bậc mỗi ô, đường trên sườn dốc theo, đường trên đất bằng giữ phẳng, mặt đất kín, `heightAt` khớp hình, dựng lại từng phần y như dựng mới. Có bệ nền (`NenInput.be`): đất giáp mép móng cao dừng đúng một bệ dưới mặt móng, vách kè cao đúng một bệ, móng ngang đất không có bệ, mặt đất kín, `heightAt` khớp hình. `tamCap.test.ts`: bậc xuống tới đất và bậc nào cũng nhô khỏi đất, đắp cao thì nhiều bậc hơn, lối ngắn thì ít bậc và bậc cao có trần, người đi trên lối bước trên mặt bậc; lối đất từ chân bậc vòng qua ô bị chặn tới ô đường gần nhất, không chui lại dưới bậc tới đường bị bậc che, chân bậc trên đường thì không có lối, không có đường gần thì lối mòn ngắn thu nhọn, sân chật thì thu hẹp hay bỏ, chân bậc chạm tường thì lối ra từ hông bậc, lối vẽ ôm mặt đất không leo lên bệ móng.


6. **Cầu** (đã làm): làm lại ba cấp cho giống ảnh: cầu gỗ dầm to, lan can, trụ đá; cấp 3 thêm mái che đầu cầu. Cả ba cấp là cầu gỗ vồng trên hai dầm to (`makeBridge` ở `render/benKia.ts`): cấp 1 ba vì cọc gỗ, lan can tre; cấp 2 hai trụ đá xếp tầng, lan can gỗ hai thanh; cấp 3 trụ đá có mũi rẽ nước, lan can đỏ núm đồng, mái ngói ở hai đầu cầu. Cầu phao tre cũ chỉ còn ở bãi chiến đánh đồn (`makeCauPhao`, bãi chiến giữ nguyên). Mặt cầu cho người đi (`bridgeDeckY`) cấp nào cũng theo vồng cầu.

## Kế hoạch: kinh đô bớt ô vuông (đã làm cả năm bước và rừng 2D; bước 3, 4, 5 chủ dự án đã duyệt, bước 1, 2 và rừng 2D chờ duyệt)

Chủ dự án: "map hiện tại dạng ô vuông tạo cảm giác không tự nhiên". Hướng làm: **giữ lưới ô vuông cho luật chơi** (đặt nhà, tìm đường, lũ, mẫu kinh đô, bản lưu không đổi), chỉ đổi cách vẽ để che lưới. Ảnh chụp kinh đô Điện 8 cho thấy năm chỗ lộ ô vuông; đề xuất năm bước:

1. Mép đất mở loang theo nhiễu, rừng thưa dần, cọc mốc gọn (đã làm, chờ duyệt).
2. Rừng mọc cụm, có trảng, cây lệch tâm ô (đã làm, chờ duyệt).
3. Mặt đất tô sáng tối mượt (đã làm, chủ dự án duyệt giữ).
4. Bờ sông lồi lõm: bãi cát, đá, lau sậy trong phạm vi sát bờ; sông vẫn thẳng 7 ô (đã làm, chủ dự án duyệt giữ).
5. Nền nhà bớt dáng hộp: sân bo góc, cỏ lấn mép, bệ kè thấp đi (đã làm, chủ dự án duyệt giữ, kể cả hạ bệ kè so với mục địa hình diorama 6c).

Chủ dự án chọn thử bước 3, 4, 5, xem ảnh trước và sau rồi chọn giữ cả ba, làm tiếp bước 1, 2. Cả năm bước chỉ đổi hình vẽ, luật và bản lưu không đổi.

- **Bước 3, màu nền** (`nenDat.ts`, `blendColor`): nguyên nhân mảng vuông không phải cách tô (nền dùng chất liệu Lambert, không phải tô hoạt hình) mà là màu riêng từng ô: mỗi ô một màu theo bậc đất (`offsetHSL` theo bậc ở `world.ts`), đất mở và rừng khác bảng màu, đổi màu đúng ở mép ô. Nay màu mỗi đỉnh pha song tuyến từ màu bốn ô có tâm quanh đỉnh ấy (bỏ ô sông), điểm lấy màu xê dịch theo nhiễu tối đa `MAU_LECH` 0,45 ô, nên ranh màu loang và lượn, không thẳng theo mép ô. Ranh đất mở với rừng cũng loang theo (một phần bước 1 về màu; cây rừng vẫn cắt theo khoảnh). Vách kè giữ màu riêng như cũ.
- **Bước 4, bãi bờ sông** (`baiBo.ts`, World `syncBaiBo`): dưới chân kè bờ sông thêm bãi cát, bãi bùn nhô ra sông tới `RONG` 0,7 ô, thành từng doi theo nhiễu (dưới ngưỡng `NGUONG` thì không có bãi, giữa là quãng kè trơn), mép bãi lượn; đá lô nhô ở mép bãi và dưới nước nông sát kè; khóm lau sậy (mẫu `reedTemplates` của bãi chiến, phóng 0,4–0,58) trên bãi rộng và chỗ nước nông. Chừa bến, làng chài, bến thuyền khơi, đầu cầu và một ô quanh (`BAI_BO_CHAN`), bãi mờ dần trong `MO_DAN` 1,4 ô quanh đó; gần biển (`bienDo` > −4) không thêm bãi vì đã có bãi cát biển. Dựng lại khi bến, cầu đổi chỗ. Một lưới cho bãi và đá (chất liệu đất), lau sậy một lô bản sao (BatchedMesh khi máy có). Thuyền giặc, thủy quái đi ba ô sát bờ vẫn nổi trên nước (bãi sát mặt nước).
- **Bước 5, nền nhà**: sân công trình (`yard` ở `congTrinh/chung.ts`, mười chín loại vẽ trên móng mới) đổi từ tấm vuông có bờ đá kê bốn cạnh thành sân đất nện bo góc (bán kính chừng 0,16 cạnh móng, tối đa 0,6 ô), mép lõm so le tới 0,2 ô theo nhiễu mượt, vài viên đá kê và khóm cỏ rải ở mép (mỗi loại một dáng cố định theo hạt giống). Viền cỏ quanh móng (`VIEN_MONG`) vẫn chừa nên hai nhà sát nhau vẫn rõ ranh. Bệ kè quanh móng đắp cao (`BE_NEN` ở `world.ts`) thấp đi: đắp một bậc chừng 0,18 (trước 0,35), tối đa 0,35 (trước 0,7); bậc tam cấp vẫn đi từ mặt móng xuống tới đất. Ruộng có bờ đá riêng (không dùng `yard`) nên chưa đổi. Ảnh công trình của bảng Xây dựng vẽ lại (`anh-cong-trinh.mjs`).
- **Bước 1, 2, rừng mọc tự nhiên** (`rungTuNhien.ts`; World `rebuildForest`, `buildFarForest`, `outerForest`): cây vẫn chỉ mọc trên ô rừng (chưa mở), số cây trung bình như cũ, chỉ đổi chỗ mọc, cỡ, loại.
  - Lùm và trảng (`matDo`): mật độ nhân hệ số theo nhiễu thấp tần (mắt lưới 6 ô), từ 0,2 ở trảng tới 2 ở lùm dày, trung bình 1. Chừng một phần ba diện tích là trảng thưa.
  - Tre mọc thành khóm (`tiLeTre`, trung bình 35% như cũ); cây gỗ theo vùng (`mauCay`): vùng gỗ lớn, tùng xen vùng đa, cau, tỉ lệ chung như cũ.
  - Cỡ cây 0,7–1,4 (trước 0,86–1,18): giữa lùm dày to, ra bìa nhỏ dần; cây lệch tâm ô tới 0,38 ô (ô sát đất mở 0,2 cho khỏi chìa tán sang nhà).
  - Bìa rừng (`bia`, `khoangCach`): rừng thưa dần theo khoảng cách (đi tám hướng, tối đa `BIA_XA` 4 ô) tới đất trống (bên này: đất đã mở và sông; bên kia: sông, đất đã mở, khoảnh phát trống), khoảng cách xê dịch theo nhiễu nên chỗ cây mọc sát mép, chỗ trảng ăn vào rừng chừng hai ô. Mật độ trung bình ô sát đất trống chừng 27% rừng sâu, ô thứ hai 69% (trước 38% ô sát, 69% cả khoảnh phát được). Bìa thưa có cây non, bụi tre thấp (cỡ 0,42–0,62).
  - Khoảnh phát được không còn thưa cây cả khoảnh (thành khối vuông thưa), không còn bốn cọc mốc ở bốn góc (thành hàng như kẻ lưới); mỗi khoảnh một cọc mốc ở một ô gần giữa khoảnh, lệch theo hạt giống. Chạm rừng vẫn mở bảng Khoảnh rừng, khoảnh tô vàng như cũ.
  - Rừng bên kia sông thưa dần ra sông theo bìa lồi lõm (thay dải thưa ba ô thẳng dọc sông); rừng ngoài lưới cũng mọc lùm, khóm tre.
- **Rừng 2D** (chủ dự án hỏi "rừng có thể là bản vẽ 2D không", đồng ý làm bản thử kiểu A: ảnh chụp từ cây 3D sẵn có, thay vì vẽ tranh 2D mới; `anhRung.ts`, `rung2d.ts`, `scripts/anh-rung.mjs`):
  - Camera kinh đô nghiêng cố định 38°, chỉ xoay quanh trục đứng, nên mỗi cây là một tấm ảnh quay mặt về camera trông y như cây 3D. Chỉ ở kinh đô (rừng bên này, bên kia sông, ngoài lưới); bãi chiến, dã ngoại, lôi đài vẫn rừng 3D.
  - Cách lai: thu nhỏ dưới `LITE_ZOOM` (kể cả độ phóng mặc định) thì rừng 2D thay cây 3D bản thấp; phóng to thì cây 3D bản đủ như cũ. Ảnh chưa tải xong (hay tải hỏng) thì hiện cây 3D bản đủ.
  - Ảnh: sáu mẫu cây (bốn cây gỗ, hai khóm tre) × bốn góc xoay, chụp đúng góc camera kinh đô (hướng mặc định), có viền mực, nắng và bóng tự đổ như ban ngày, mọi mẫu cùng tỉ lệ (ô 192 × 256 điểm ảnh là 2 × 2,66 đơn vị cảnh, gốc cây cách đáy ô 13,5%), một tấm 1152 × 1024 (`public/anh-rung/rung.webp`, chừng 150 KB). `node scripts/anh-rung.mjs` vẽ lại khi mẫu cây đổi; `anhRung.test.ts` canh dấu (`anhRungDau.ts`).
  - Mỗi cây: tấm ảnh đặt ở gốc cây, phóng theo cỡ cây, cùng mẫu với cây 3D, góc xoay chọn hàng ảnh gần nhất (`oAnh`); quay về camera trong bộ đổ bóng đỉnh (ba trục camera cập nhật mỗi khung); dời về phía camera 0,45 đơn vị cho rễ chìa ra trước gốc khỏi chìm dưới đất (camera trực giao nên không xê dịch trên màn hình). Cả rừng một lần vẽ ảnh, một lần vẽ vệt bóng, mỗi cây hai tam giác (cây 3D bản thấp 244–856 tam giác, vẽ ba lượt màu, viền mực, bóng).
  - Ảnh vẽ nắng ban ngày, tối theo trời như vật không nhận đèn (`toiTheoTroi`). Cây 2D không đổ bóng thật: mỗi cây một vệt bóng mờ lệch theo hướng nắng. Xoay cảnh thì ảnh quay theo camera, nắng trên ảnh vẫn như hướng mặc định.
  - Đo liền nhau `main` và nhánh này (cả năm bước và rừng 2D, khổ điện thoại, độ phóng mặc định): cảnh Điện 8 tam giác −13%, việc GPU −11%, JS mỗi khung −21%; kinh đô chương 1 tam giác −18%, GPU −17%, JS −17%. Lệnh vẽ không đổi, thêm một shader.
- **Đo** (máy cloud vẽ bằng phần mềm, cảnh Điện 8, cả năm bước): lệnh vẽ không đổi (990), tam giác +2% (dưới mức 15% của địa hình diorama). Đo liền nhau `main` và nhánh này: JS mỗi khung như nhau (phần cảnh 12,46 và 12,49 ms); các lần đo cách xa nhau lệch tới 20–30% vì máy cloud dao động (cả phần luật chơi không sửa cũng lệch chừng ấy), nên so lag phải đo liền nhau.
- **Test**: `nenDat.test.ts` (màu đỉnh liền, ranh màu loang và không thẳng theo mép ô), `baiBo.test.ts` (bãi chỉ nhô ra sông không quá `RONG`, sát mặt nước, mặt quay lên; có quãng có bãi, có quãng trơn; chừa chỗ bến; dựng lại ra y hệt), `rungTuNhien.test.ts` (mật độ, tre, loại cây trung bình như cũ mà có lùm, trảng, khóm; bìa thưa dần và lồi lõm; khoảng cách; cây trong ô, dựng lại y hệt, đủ số cây, bìa có cây non).

## Kế hoạch: Lôi đài Phong Châu, tướng đấu theo lượt (chủ dự án đã duyệt "làm tất cả", đã làm)

Vua Hùng mở hội tỉ võ trước sân chầu. Các tướng so tài trước mặt vua, bóng tướng giặc xưa hiện về thử sức. Đây là chỗ chơi thêm cho tướng, trang bị và thần thú, đánh theo lượt, không dính tới trận thời gian thực của `battle.ts`.

**Hình thức**

- Đấu với máy, leo 50 tầng. Mỗi chương mở 10 tầng (chương 1: tầng 1–10 … chương 5: tầng 41–50), để không vượt nhịp truyện.
- Mở khi tướng thứ ba về (`loiDaiMo`: Lạc tướng, Gióng, Sơn Tinh, tức lúc Sơn Tinh rước Mị Nương ở chương 2). Nút Lôi đài ở cột bên phải, cạnh Dã ngoại, Thần thú, Đấu thành. Lạc hầu báo một lần, có hướng dẫn chỉ tay.
- Đấu người thật qua máy chủ: để sau, không nằm trong đợt này.

**Đội**

- 3 đấu 3. Chọn trong 12 tướng đã về: 7 tướng truyện (`TUONG_IDS`, kể cả Lạc tướng) và 5 tướng dã ngoại (`TUONG_DA_IDS`). Tướng nào đã về thì dùng được ở mọi tầng đã mở.
- Lạc tướng là tướng hỗ trợ (kỹ năng Trống trận `trongTran` sẵn có); chỉ số đánh riêng cho lôi đài ở `LAC_TUONG_LOI`. Ông không có bộ đồ nên lên đài không mặc đồ.
- Hai Bà Trưng mỗi bà một chỗ, chọn một hay cả hai đều được. Hai Bà vẫn cưỡi voi trận, Bà Triệu cưỡi voi trắng, Ngô Quyền cưỡi ngựa.
- Bốn nữ tướng không lên đài (đứng xem).
- Một thần thú đi kèm, đứng ngoài mép sân: không có máu, không bị nhắm, có thanh hành động riêng, đầy thì tự ra chiêu. Người chơi chỉ chọn mang con nào. Ra chiêu trên đài không tốn bữa ăn. Chưa có thú (dã ngoại chưa mở) thì ô thú khóa, lôi đài vẫn chơi được.
- Không làm tướng kiệt sức, không khóa tướng khỏi phó bản hay giữ kinh đô. Mỗi trận vào với máu đầy.

**Luật lượt**

- Thứ tự theo thanh hành động: tốc đánh cao thì thanh đầy trước, có thể đi nhiều lượt hơn (tốc là 1 chia giây nghỉ giữa hai đòn, nhân tốc đánh của đồ). Một vòng là thời gian người có tốc 1 đầy thanh. Màn hình có dải thứ tự lượt (`thuTu`).
- Đòn thường gây sức đánh × `LOI_DAI.don`; chiêu riêng nhân thêm hệ số của chiêu (`CHIEU`) và uy lực kỹ năng; giáp và khiên bớt sát thương.
- Mỗi tướng ba chiêu: đánh thường và hai chiêu riêng. Tướng có hai kỹ năng thì dùng cả hai (Gióng: Phun lửa, Nhổ tre; Sơn Tinh: Bốc đồi, Dời non; An Dương Vương: Nỏ thần, Rùa Vàng; Cao Lỗ: Nỏ liên châu, Lệnh bắn). Tám tướng một kỹ năng (Lạc tướng, Trưng Trắc, Trưng Nhị, năm tướng dã ngoại) được thêm một chiêu riêng, chỉ dùng trên lôi đài (trận thời gian thực không đổi, khỏi cân lại phó bản, thử thách, dã ngoại). Không có chiêu dùng chung.
  - Lạc tướng, Cờ lệnh: một đồng đội được ra lượt ngay.
  - Trưng Trắc, Lời thề Hát Môn: xóa hiệu ứng xấu cả đội, tăng sức đánh hai lượt.
  - Trưng Nhị, Tiên phong: đòn mạnh vào một địch, phá khiên của nó.
  - Bà Triệu, Đạp sóng dữ: đánh cả ba địch, đẩy lùi thanh hành động.
  - Triệu Quang Phục, Móng rồng: đòn xuyên giáp, bỏ qua giáp và khiên.
  - Mai Thúc Loan, Phá ách: đánh một địch, hồi máu cho mình theo sát thương gây ra.
  - Ngô Quyền, Triều rút: đánh cả ba; địch đang chậm hay mất máu dần chịu gấp đôi.
  - Lý Thường Kiệt, Tiên phát chế nhân: đòn mạnh vào một địch, làm chậm thanh hành động của nó.
  - Tám chiêu này không thêm loại hiệu ứng trạng thái nào; chỉ thêm tác dụng tức thời "xóa hiệu ứng xấu".
  - Hình: dùng lại động tác kỹ năng sẵn có của tướng và hiệu ứng ghép từ `hieuUng.ts`, mỗi chiêu một màu, không nặn thêm.
- Chiêu dùng số lượt chờ (3–4 lượt của mình, vài chiêu đầu trận phải chờ 1 lượt), không có thanh nộ. Chỉ số hồi kỹ năng của trang bị rút ngắn lượt chờ (`choCua`, ít nhất 1 lượt).
- Hiệu ứng trạng thái, tối đa tám loại (`HieuUngLoi`, tính theo lượt của người mang): choáng (Voi xung trận), chậm thanh hành động (Dời non, Cọc Bạch Đằng, rồng), mất máu dần (Cọc Bạch Đằng, ngựa sắt), yếu đòn (Nam quốc sơn hà), tăng sức đánh (Hắc Đế dấy binh, Trống trận), ẩn (Ngày ẩn đêm ra), khiêu khích (Hắc Đế dấy binh), khiên (Rùa Vàng). Hồi máu là tác dụng tức thời (Hiệu triệu, Nam quốc sơn hà).
- Không chia hàng trước sau, chọn mục tiêu tự do; muốn che đồng đội thì dùng khiêu khích.
- Không có ngẫu nhiên: không chí mạng, không trượt. Cùng đội, cùng cách bấm thì ra cùng kết quả.
- Hạ hết ba tướng đội kia là thắng. Quá 30 vòng thì thua.
- Người chơi chọn chiêu và mục tiêu mỗi lượt; có nút Tự đánh và tua ×2.

**Chiêu thần thú**

- Chim Lạc: đánh cả ba tướng địch, sát thương nhỏ.
- Ngựa sắt: phun lửa cả ba, mất máu dần hai lượt.
- Gà chín cựa: mổ ba đòn vào tướng địch ít máu nhất.
- Rùa Vàng: khiên cho cả đội ta một vòng.
- Rồng: đánh cả ba, làm chậm thanh hành động của địch.
- Chiêu mạnh theo cấp thú (`heThu`, số ở `LOI_THU`). Thú đầy thanh sau `LOI_DAI.thuVong` vòng.

**Chỉ số**

- Chỉ số gốc của tướng và trang bị (sáu chỉ số, kể cả hiệu ứng bộ hai món, bốn món).
- Không tính cấp chung dã ngoại (bỏ theo yêu cầu nâng độ khó của chủ dự án: mỗi cấp 3% máu và sức đánh, cấp cao thì một đòn gần hạ một người, đồ hết nghĩa), huân công, phúc lành Tết, nữ tướng.

**Đối thủ**

- Tầng thường: bóng các tướng ta, chỉ dùng tướng của chương ấy trở về trước; bóng tướng dã ngoại chỉ ở tầng 41–50. Chương 1 mới có hai tướng nên tầng 1–9 có võ sĩ (dáng giáo binh, cung thủ) đứng thay; hai tầng đầu của chương 2–5 cũng có một võ sĩ (`doiTang`, `LOI_LINH`).
- Tầng mốc (mỗi 10 tầng, `LOI_MOC`): tướng giặc lịch sử đã có mô hình. Tầng 10: đại tướng Ân và hai phó tướng. Tầng 20: Thủy Tinh, thuồng luồng, cá sấu. Tầng 30: Triệu Đà, Tô Định, kỵ binh Triệu. Tầng 40: Lục Dận, Trần Bá Tiên, Dương Tư Húc. Tầng 50: Mã Viện, Lưu Hoằng Tháo, Quách Quỳ. Giặc có bốn chiêu chung (chém mạnh, quét ngang, đòn choáng, hô quân; `LOI_GIAC`). Thẻ tầng mốc có một câu giới thiệu.
- Tầng mốc từ tầng 20 trở lên, đội máy có một thú bóng (ngựa sắt, gà chín cựa, Rùa Vàng, rồng; cấp bằng nửa số tầng). Tầng thường không có.
- Máu và sức đánh đội máy nhân hệ số từng tầng `LOI_HE` (tìm bằng mô phỏng), rồi nhân hệ số bậc khó của tuần (`heBac`).

**Thưởng**

- Thắng tầng chưa qua trong tuần (`xongTran`): sắt (`satTang`, mỗi bậc khó thêm 10%) và một món trang bị theo luật rơi đồ sẵn có (`roiDo`: cấp đồ không vượt chương đang chơi; tầng thường phẩm như thắng màn lần đầu, tầng mốc phẩm như thắng thử thách lần đầu; kho đầy thì tự phân giải). Tầng 41–50 có thể rơi bộ của tướng dã ngoại đã về.
- Không có thưởng ngày. Trong một tuần, đánh lại tầng đã qua được nhưng không có thưởng.
- Thua không mất gì, không giới hạn lượt thử.

**Làm mới theo tuần và bậc khó** (chủ dự án yêu cầu sau khi thử: "thêm cơ chế reset theo tuần, nâng độ khó các tầng"; thay quyết định cũ "không có thưởng lặp")

- Mỗi tuần lôi đài làm mới một lần, lúc 0 giờ thứ Hai giờ Việt Nam (`tuanCua`, tính theo UTC+7 nên máy đặt múi giờ nào cũng như nhau): tầng đã qua về 0, leo lại từ tầng 1 và nhận thưởng lại từng tầng (`capNhatTuan`, gọi lúc chơi khi không ở trên đài; báo một dòng). Bảng Lôi đài ghi "Tuần này đã qua n/50 tầng · làm mới sau …".
- Bậc khó (`bacLoi`, 0 tới 10): tuần nào qua hết 50 tầng thì tuần sau lên một bậc; mỗi bậc đội giữ đài thêm 6% máu và sức đánh (`heBac`, `LOI_DAI.bacHe`), sắt thưởng thêm 10% (`bacSat`). Chưa qua hết thì giữ bậc, không tụt. Người chưa tới chương 5 (chưa mở đủ 50 tầng) ở bậc 0. Bảng ghi bậc đang đánh.
- Bản lưu cũ chưa ghi tuần: tầng đã qua tính cho tuần đang chơi. Đồng hồ máy lùi lại thì không làm mới.
- Tuần chỉ là giờ thật của máy người chơi (game chơi một mình); máy chủ không kiểm.

**Chuẩn độ khó** (cân lại theo yêu cầu của chủ dự án: trước đây đội giữ đài chỉ có 60–100% chỉ số tướng không đồ nên tướng 800 lực chiến gần như một đòn hạ một người)

- Người chơi chuẩn trong test theo chương `c` của tầng (đúng đội của chương, không thú, bấm Tự đánh):
  - Đồ vừa: máu và sức đánh thêm 5% + 5% × c, tốc đánh 3% × c, uy lực 6% × c, giáp và hồi kỹ năng 2% × c (chương 4: +25% máu, sức đánh; chừng bốn món phẩm giữa cường hóa lưng chừng, lực chiến 800–850).
  - Đồ tốt: máu và sức đánh thêm 7% + 7% × c, tốc đánh 5% × c, uy lực 8% × c, giáp và hồi kỹ năng 4% × c (gần hết mức của chương).
- Tầng thường: đồ vừa thắng. Hệ số tầng thứ i của chương bằng (62 + 3,7 × i)% ngưỡng thua của người có đồ vừa: tầng đầu chương nhẹ, tầng chín sát ngưỡng. Không đồ thì thua tầng chín mỗi chương.
- Tầng mốc: đồ vừa thua, đồ tốt thắng (hệ số là trung bình nhân hai ngưỡng); đồ vừa muốn qua thì mang thần thú và chọn chiêu bằng tay.
- Từ chương 3, bóng tướng có ít nhất chỉ số gốc của tướng thật (hệ số từ 1 trở lên; tầng thường 1,0–1,7).
- Bậc khó nhân thêm lên trên: ở bậc 10 (đội giữ đài +60%) đồ vừa không qua nổi tầng chín.
- `loiDai.test.ts` canh cả 50 tầng. Đổi chỉ số tướng, chiêu thì tìm lại `LOI_HE` theo cách trên.

**Cảnh**

- Cảnh riêng dựng theo kiểu sân chầu (không đánh trong sân Điện thật): phía sau là thềm cao có bệ ngai, Vua Hùng ngồi ngai nhìn xuống (bản tĩnh `bakeVuaHung`, không làm động tác mới); giữa là sân lát đá rộng có mặt trống đồng khảm trên nền; hai đội đứng hai bên trái phải, đủ chỗ cho voi, ngựa; thần thú ở mép sân phía đội mình. Camera nhìn chếch từ trước vào, thấy cả vua lẫn hai đội.
- Ba kiểu cảnh quanh sân (chủ dự án chọn giữ cả ba), đổi theo chương của tầng (`KIEU_CHUONG`: chương 1–5 là kinh thành, đỉnh núi, bến sông, kinh thành, đỉnh núi): kinh thành có nhà sàn mái cấp 10 quay mặt trước như ở kinh đô, lầu trống, cổng Nghi Môn; đỉnh núi có rừng, đá, bậc đá lên; bến sông có cây nêu, dây cờ, cầu ván, thuyền chiến. Sân lát đá rộng 19,6 × 16,4; hai đội đứng cách tâm mặt trống đồng 4,5–5,4 để không ai đứng đè lên mặt trống. Sang tầng của chương khác thì dựng lại cảnh.
- Màn đánh (chủ dự án yêu cầu): trên đầu mỗi người chỉ có thanh máu nhỏ và hiệu ứng, không ghi tên (tên xem ở dải lượt và dòng "Lượt của…"); dải thứ tự lượt hiện hình đại diện từng người, viền xanh đội ta, đỏ đội máy. Ảnh đại diện đồng nhất: ai cũng vẽ từ mô hình, cùng một khung đầu và vai, đầu to bằng nhau (tướng xuống voi, xuống ngựa); thần thú dùng ảnh động. Nút chiêu chỉ có ảnh kỹ năng và tên, không có dòng giải thích. Đòn thường và tám chiêu chỉ có trên lôi đài có ảnh vẽ riêng cùng phong cách 16 ảnh kỹ năng tướng (vẽ bằng Meshy, lấy ảnh sẵn có làm mẫu).
- Cỡ người đồng nhất (chủ dự án yêu cầu): mô hình tướng dựng mỗi người một hệ số, người cưỡi thú lại theo cỡ bãi chiến, nên trước đây người to người nhỏ lệch tới 1,5 lần. Trên sân mọi người phóng theo quãng xương đầu tới ngực (`coNguoi`, `NGUOI_CO`): tướng ta, bóng tướng, tướng giặc một cỡ người, thú cưỡi phóng theo người cưỡi (voi, ngựa vì thế to hơn trước); võ sĩ và lính theo hầu bằng 85% tướng; thuồng luồng, cá sấu giữ cỡ bãi chiến. Ba chỗ đứng mỗi đội cách nhau 4 ô cho voi khỏi đè nhau.
- Tướng đã về mà không lên đài đứng chầu trên thềm, hai bên ngai (tối đa sáu người, xuống voi, xuống ngựa), nữ tướng đã theo về cầm cờ đứng hàng sau. Hai góc trước sân có trống đồng trên giá, hai bên sân có cờ đại và lư hương. Không vẽ đám đông dân.
- Người đánh gần lao tới trước mặt đối thủ rồi lùi về; người bắn xa, người hô chiêu cho cả đội thì bước lên một bước. Vòng vàng dưới chân người tới lượt, vòng đỏ dưới chân người chọn được làm mục tiêu.
- Dùng lại mô hình tướng có xương và hiệu ứng kỹ năng sẵn có (`hieuUng.ts`).
- Thắng thì bảng kết quả ghi "Vua Hùng ban thưởng".

**Giao diện**

- Bảng Lôi đài (chủ dự án yêu cầu thu gọn): nửa trái là dòng "Tuần này đã qua n/50 tầng · làm mới sau …", dòng bậc khó (khi bậc từ 1), rồi lưới tầng nhỏ xếp từ 1 tới 50, mỗi hàng mười tầng, tầng mốc viền vàng có vương miện nhỏ; nửa phải là tầng đang xem, đội giữ đài, thưởng, nút Lên đài. Không chọn đội ở bảng này.
- Chọn tướng trong màn (chủ dự án yêu cầu, thay cho chọn ở bảng ngoài): bấm Lên đài là sang sân chầu ở bước xếp đội. Thanh dưới có chip ảnh mọi tướng đã về (chạm để thêm hay bớt, số 1–3 là thứ tự đứng từ trên xuống, đội còn ít nhất một người), chip thần thú đã về, nút Bắt đầu (đủ ba tướng mới bấm được). Người trên sân đổi ngay theo lựa chọn, tướng không lên đài đứng chầu trên thềm; dải trên hiện đội giữ đài. Đấu lại và Tầng kế trên bảng kết quả cũng về bước xếp đội.
- Hướng dẫn chỉ tay (mục `loiDai`): nút Lôi đài, khoanh lưới tầng (chọn tầng ở bảng), nút Lên đài (chạm thì sang sân ở bước xếp đội, hướng dẫn xong).
- Tự qua màn (chủ dự án yêu cầu): nút bật tắt cạnh Tự đánh, nhớ trong bản lưu. Bật thì thắng xong bảng kết quả đếm ngược 3 giây rồi tự lên tầng kế với đội đang chọn, không qua bước xếp đội; có nút Dừng, bấm nút nào trên bảng kết quả cũng thôi đếm. Thua hay hết tầng đánh được thì dừng.
- Màn đánh: dải trên có tầng, vòng, thứ tự lượt; thẻ máu nổi trên đầu từng người kèm hiệu ứng và số lượt còn lại; ba nút chiêu có ảnh, tên và số lượt chờ; nút Tự đánh, Tự qua màn, ×1/×2, rời đài (bấm hai lần). Màn dọc xếp ba hàng: dòng lượt, hàng nút, hàng ba nút chiêu. Đòn thường được chọn sẵn: chạm thẳng một địch (thẻ máu hay người trên sân) là đánh. Chiêu đánh cả đội thì bấm là ra ngay.

**Lưu**

- `GameState.loiDai` là trường tùy chọn (tầng cao nhất đã qua, đội chọn lần trước, thú mang theo, Tự đánh, tua nhanh, Tự qua màn `tuQua`, tuần đang tính `tuan`, bậc khó `bac`: ba trường thêm sau nên bản lưu cũ chưa có vẫn hợp lệ), không lên phiên bản lưu, sai dạng thì bỏ riêng phần ấy (như thần thú, Đấu thành).

**Thứ tự làm**

1. Mục kế hoạch này (PR nháp chờ chủ dự án duyệt).
2. Luật thuần `src/game/loiDai.ts` và test: lượt đánh, chiêu, hiệu ứng, thần thú, máy tự đánh, 50 tầng, thưởng, chuẩn độ khó.
3. Cảnh sân chầu và giao diện đánh: dải thứ tự lượt, ba nút chiêu, chọn mục tiêu, Tự đánh, tua ×2.
4. Bảng Lôi đài (chọn đội và thú, bản đồ tầng, thưởng; về sau thu gọn: đội và thú chọn trên sân), nút ở cột bên phải, lời Lạc hầu, hướng dẫn chỉ tay.

- Lôi đài vừa mở (đủ ba tướng về) thì Lạc hầu báo một lần (khóa `loiDai` trong `hinted`; bật chỉ tay thì hướng dẫn Lôi đài thay, bản lưu đã qua hướng dẫn thì đánh dấu lặng lẽ). Trước đợt 2 của bản rà soát, lời này có sẵn ở `vi.loiDai.hint` mà không chỗ nào gọi.

## Kế hoạch: bản đồ Việt Nam, 34 tỉnh, chức Bồ chính (chủ dự án đã duyệt, đã làm PR 1–4)

Chủ dự án nêu ý: map tổng thể Việt Nam, 34 map theo 34 tỉnh, hình giống tỉnh, ghép lại thành nước Việt Nam; mỗi người chơi chọn một tỉnh, nhận một vị trí làm việc theo ngành nghề trong game, mỗi vị trí một nhiệm vụ riêng. Qua bốn vòng hỏi đáp, chủ dự án chốt các điều dưới đây. Mọi con số là đề xuất ban đầu; duyệt xong thì như các kế hoạch trước, cho chỉnh ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

### Đã chốt

- **Tầng chơi chung gắn trên game hiện có**, không thay lối chơi: kinh đô, tướng, trang bị, Đấu thành giữ nguyên. Đây cũng là phần "bản đồ thế giới" game còn thiếu (`docs/nghien-cuu/map-game-tuong-tu.md`).
- **Hình 34 tỉnh, thành hiện nay** (Nghị quyết 202/2025/QH15), mỗi tỉnh kèm tên vùng đất xưa. Bản đồ luôn có **Hoàng Sa** (đặc khu thuộc Đà Nẵng) và **Trường Sa** (đặc khu thuộc Khánh Hòa); không dùng tên gọi của nước khác, không vẽ "đường chín đoạn" (Luật Đo đạc và bản đồ 2018, Nghị định 18/2020/NĐ-CP).
- **Nhiều người chơi thật, không cùng lúc** (như Đấu thành): mỗi người góp phần vào tỉnh mình, máy chủ Supabase cộng dồn. Cần mạng để góp; không mạng thì vẫn xem bản đồ, kinh đô chơi bình thường.
- **Mở từ Điện 5**, nút mới ở cột bên phải (cùng Dã ngoại, Thần thú, Đấu thành). Đợt 8 của bản rà soát dời sang **chương 3** (vẫn cần Điện 5; `vietNamMo`): ai đã mở theo mốc cũ thì giữ (`moCu.ts`).
- **Tự chọn tỉnh nào cũng được**; đổi tỉnh mỗi kỳ thi đua một lần.
- **18 tỉnh từ Hà Tĩnh trở ra** là đất Văn Lang từ đầu: Hà Nội, Hải Phòng, Cao Bằng, Điện Biên, Lai Châu, Sơn La, Lạng Sơn, Quảng Ninh, Tuyên Quang, Lào Cai, Thái Nguyên, Phú Thọ, Bắc Ninh, Hưng Yên, Ninh Bình, Thanh Hóa, Nghệ An, Hà Tĩnh. **16 tỉnh, thành từ Quảng Trị trở vào** bắt đầu "chưa quy về"; chọn được ngay từ đầu.
- **Quy về bằng kết giao**: giao thương, kết nghĩa với bản làng, cùng chống giặc biển. Không có nhiệm vụ đánh chiếm; lời trong game trân trọng văn hóa Chăm, Khmer, các dân tộc Tây Nguyên. Tỉnh đã quy về thì giữ mãi.
- **Các tỉnh cùng chống giặc ngoại xâm và thi đua**, tỉnh không đánh tỉnh.
- **Người chơi vẫn là vua ở kinh đô mình**, đồng thời giữ một chức trong tỉnh. Sáu chức thường tự chọn, không giới hạn số người; hai chức đứng đầu tỉnh cho người góp nhiều nhất tuần:

| Chức | Lo việc | Dựa trên |
|---|---|---|
| Bồ chính quân | Đánh giặc chung của tỉnh | Bãi chiến, phó bản |
| Bồ chính nông | Ruộng, gạo nuôi quân tỉnh | Ruộng, kho |
| Bồ chính thủy | Đê, chống lũ cho tỉnh | Đê, cống, đất đá |
| Bồ chính thương | Thuyền buôn, chở hàng giữa các tỉnh | Bến, thuyền buôn |
| Bồ chính biên | Trinh sát, đồn ải biên | Bên kia sông, đồn giặc |
| Bồ chính hải | Giữ biển đảo (chỉ tỉnh giáp biển) | Bến thuyền khơi, đồn đảo |
| **Quan lang** (đứng đầu, võ) | Người góp nhiều nhất bên võ (quân, biên, hải) | |
| **Bồ chính đầu** (đứng đầu, văn) | Người góp nhiều nhất bên văn (nông, thủy, thương) | |

  Lạc hầu, Lạc tướng, Bồ chính là danh xưng có trong sử (Giao Châu ngoại vực ký qua Thủy kinh chú, Lĩnh Nam chích quái, Đại Việt sử ký toàn thư: "tướng văn gọi là Lạc hầu, tướng võ gọi là Lạc tướng... quan hữu ty gọi là Bồ chính"). Sử không có chức riêng cho ruộng, đê, buôn, biên, biển: ghép "Bồ chính + việc" là tên đặt cho game, ghi rõ ở bảng chức. Viết "Bồ chính" theo Toàn thư, không viết "Bố chính" (chức đời Lê, Nguyễn). Hai chức đứng đầu ban đầu gọi Lạc tướng, Lạc hầu; đợt 8 của bản rà soát đổi thành **Quan lang** (danh xưng có trong sử) và **Bồ chính đầu** (tên đặt cho game) cho khỏi trùng Lạc tướng giữ kinh đô và Lạc hầu khuyên bệ hạ (mã vẫn `lacTuong`, `lacHau`).
- **Nhiệm vụ của chức làm ngay trong kinh đô mình** (bước đầu); map 3D từng tỉnh để bước sau.
- **Chống gian lận**: điểm tỉnh chỉ tính từ thứ máy chủ kiểm được (trận máy chủ đánh lại như Đấu thành, của góp kèm bản chụp hợp luật), có trần mỗi ngày.
- **Bảng xếp hạng tỉnh** cộng điểm của **30 người góp nhiều nhất** mỗi tỉnh.
- **Kỳ thi đua 4 tuần** (ban đầu gọi "mùa", đợt 8 đổi tên cho khỏi trùng mùa lũ; mã vẫn `mua`): hết kỳ điểm tính lại; thưởng đồ, huân công và **lộc tỉnh** (ban đầu gọi "phúc lành tỉnh", đợt 8 đổi tên cho khỏi trùng phúc lành Tết; tối đa +10% cho kinh đô, không tính trong Đấu thành).

### Con số ban đầu (chủ dự án đã duyệt)

- **Cách góp điểm** (mỗi chức một việc chính; ai cũng đánh được giặc chung, đúng chức thì nhân hệ số):
  - Bồ chính quân: sát thương vào giặc chung ×1,5.
  - Bồ chính nông: góp gạo; Bồ chính thủy: góp đất đá (đắp đê tỉnh); Bồ chính thương: góp vỏ ốc và gỗ (thuyền buôn liên tỉnh); Bồ chính biên: góp sắt và đánh đạo giặc vào tỉnh biên giới ×1,5; Bồ chính hải: góp gỗ, sắt (thuyền giữ biển) và đánh giặc biển ×1,5.
  - Của góp trừ ở kinh đô. Máy chủ nhận kèm bản chụp (`makeSnapshot`, `validateSnapshot`): kho phải có đủ của trước khi trừ, không quá sức chứa; sai thì không nhận.
  - Trần mỗi người mỗi ngày: góp của tối đa **100 điểm** (1 điểm cho 1% sức chứa kho lúc góp, để Điện thấp, Điện cao góp ngang nhau); trận giặc chung tính điểm tối đa **3 trận**.
- **Giặc chung**: mỗi tuần một đạo vào 3–5 tỉnh (biên giới phía bắc, phía tây hay giáp biển, theo lượt), đánh trong **3 ngày**. Máu chung = số người đã góp ở tỉnh ấy tuần trước × hệ số (tối thiểu như 10 người). Mỗi trận là trận ngoài bãi 90 giây như phó bản, quân giặc theo chương cao nhất người đánh đã qua, máy chủ đánh lại tính sát thương. Tỉnh không bị đánh thì **gửi quân sang tỉnh láng giềng** (láng giềng tính từ hình tỉnh chung cạnh), điểm chia đôi cho hai tỉnh. Điểm chỉ tính phần máu đạo giặc còn lại: trận gửi kết quả sau khi đạo đã bị diệt vẫn hiện sát thương nhưng không có điểm, kết giao hay thưởng (`giacXong` ở `xuLy.ts`). Diệt hết đạo giặc thì mọi người đã đánh được đồ và huân công.
- **Quy về**: tỉnh chưa quy về có thanh **Kết giao 0 → 100%**, mọi điểm góp ở tỉnh ấy đổ vào thanh (không đổ vào bảng xếp hạng tới khi quy về). Mức cần đề xuất bằng 30 người × 7 ngày × 100 điểm. Đủ thì cả tỉnh quy về với mọi người chơi trên máy chủ, có đoạn truyện ngắn của tỉnh ấy.
- **Đổi tỉnh**: chỉ khi kỳ thi đua mới bắt đầu (hay người mới chọn lần đầu). **Đổi chức**: chờ 24 giờ.
- **Quan lang, Bồ chính đầu**: chọn lại mỗi tuần; được danh hiệu ("Quan lang tỉnh Phú Thọ"), viền tên vàng ở bảng xếp hạng, cờ tỉnh cắm trước Điện. Chỉ để nhìn, không thêm sức mạnh.
- **Lộc tỉnh** cả kỳ sau: hạng 1–3 **+10%** sản lượng kinh đô, hạng 4–10 **+6%**, tỉnh còn lại đã diệt được ít nhất một đạo giặc **+3%**. Người chơi mô phỏng không có lộc tỉnh nên nhịp cân bằng không đổi.
- **Tên vùng xưa**: đất Văn Lang dùng tên 15 bộ theo Toàn thư (Văn Lang, Giao Chỉ, Chu Diên, Vũ Ninh, Phúc Lộc, Việt Thường, Ninh Hải, Dương Tuyền, Lục Hải, Vũ Định, Hoài Hoan, Cửu Chân, Bình Văn, Tân Hưng, Cửu Đức) cùng địa danh truyện (Phong Châu, Cổ Loa, Mê Linh, Dạ Trạch); phía Nam dùng tên vùng Chăm Pa, Phù Nam (như Amaravati, Vijaya, Kauthara, Panduranga, Óc Eo). Gán tỉnh nào tên nào phải tra nguồn ở PR 1; vị trí 15 bộ chỉ là phỏng đoán của sử gia đời sau, chỗ nào không chắc thì ghi "theo truyền thuyết" hay chỉ ghi tên tỉnh.

### Cách làm (bốn PR)

1. **Bản đồ 2D, chọn tỉnh, chọn chức** (chỉ máy khách):
   - Hình tỉnh lấy từ Free-GIS-Data (`Vietnam Administrative Divisions (Post-2025)/Provinces.geojson`: có Hoàng Sa trong Đà Nẵng, Trường Sa trong Khánh Hòa; sửa đối tượng mã 31 ghi nhầm "Lạng Sơn" thành Đồng Tháp). Script `scripts/ban-do.mjs` rút gọn ra `public/ban-do/34-tinh.json` (TopoJSON, vài trăm KB), tính láng giềng, giáp biển, giáp biên giới; ghi nguồn ở Cài đặt và trong repo. Giấy phép nguồn chưa rõ (chỉ yêu cầu ghi nguồn): có nguồn chính thức rõ giấy phép thì thay.
   - `src/game/vietNam.ts`: danh sách 34 tỉnh (mã, tên, tên xưa, đất Văn Lang hay chưa, láng giềng, giáp biển), chức, luật chọn tỉnh, chọn chức. `GameState.vietNam` tùy chọn, không lên phiên bản lưu (như `dauThanh`). `vietNam.test.ts` canh đủ 34 tỉnh, Hoàng Sa và Trường Sa thuộc đúng tỉnh, 18/16 tỉnh, Bồ chính hải chỉ ở tỉnh giáp biển.
   - `src/ui/vietNam.ts`: bản đồ SVG kiểu Đông Sơn (viền mực, nền giấy dó, hoa văn trống đồng góc), tô theo trạng thái (đất Văn Lang, chưa quy về, đang có giặc), tỉnh mình viền vàng; chạm tỉnh hiện thẻ (tên nay, tên xưa, số người, điểm, giặc); kéo, phóng bằng hai ngón; khung chèn hai quần đảo khi thu nhỏ. Chụp kiểm tra cảnh `viet-nam`.
2. **Máy chủ điểm tỉnh**: bảng `tinh_nguoi` (người, tỉnh, chức, giờ đổi), `tinh_diem` (mùa, tỉnh, người, ngày, điểm), lệnh `chonTinh`, `chonChuc`, `gop`, `bangTinh` ở `xuLy.ts`; luật ở `mayChu.ts` (kiểm bản chụp, trần ngày, top 30). Test Deno như Đấu thành.
3. **Giặc chung**: bảng `giac_chung`, lịch tuần, trận ngoài bãi tất định máy chủ đánh lại, thanh máu chung, gửi quân sang láng giềng, thưởng khi diệt.
4. **Mùa, phúc lành, quy về**: mùa 4 tuần, xếp hạng cuối mùa, phúc lành tỉnh (cộng ở `productionPerMinute`, không vào bản chụp Đấu thành), Lạc tướng và Lạc hầu mỗi tuần, thanh Kết giao và đoạn truyện quy về.

**PR 1 đã làm** (bản đồ 2D, chọn tỉnh, chọn chức; số cuối cùng):

- Hình tỉnh: `scripts/ban-do.mjs` rút gọn ra `public/ban-do/34-tinh.json` 160 KB (giữ 8% điểm, lượng tử 20 000 nấc, bỏ đảo dưới 2 km² trừ đảo trong hai quần đảo nên còn Bạch Long Vĩ, Cồn Cỏ, Lý Sơn, Phú Quý, Phú Quốc, Thổ Chu). Tệp 34 tỉnh của nguồn thiếu Côn Đảo: lấy các đảo dưới 9,5° Bắc của Bà Rịa - Vũng Tàu trong tệp 63 tỉnh cùng repo, gộp vào TP. Hồ Chí Minh. Nguồn ghi ở `public/ban-do/NGUON.md`, trường `nguon` của tệp và Cài đặt.
- Láng giềng tính từ cạnh chung dài từ 1 km trên topology đầy đủ (trước khi rút gọn), ghi vào `src/game/vietNamHinh.ts` cùng độ dài viền ngoài và số đảo. Hình không phân biệt bờ biển với biên giới đất liền, nên giáp biển (21 tỉnh) và biên giới (22 tỉnh) ghi tay ở `vietNam.ts`; test canh tỉnh có viền ngoài thì thuộc ít nhất một trong hai, tỉnh có đảo thì giáp biển. Tây Ninh (có Long An) và Đồng Nai không giáp biển.
- `VIET_NAM` (`defs.ts`): mở từ Điện 5; mùa 4 tuần, bắt đầu 0 giờ thứ Hai giờ Việt Nam như tuần Lôi đài (`muaCua`, `muaCon`); đổi chức chờ 24 giờ. Mỗi mùa đổi tỉnh một lần; sang tỉnh không giáp biển mà đang là Bồ chính hải thì mất chức, nhận chức khác ngay.
- Tên vùng xưa (**tạm dùng**: chủ dự án sẽ tự tra và chỉnh lại sau; sửa ở `vi.vietNam.xuaCua`, `xuaGhi`, test chỉ canh đất Văn Lang dùng tên bộ, phía Nam không dùng): đất Văn Lang theo tên bộ của Toàn thư và chỗ của bộ theo Khâm định Việt sử thông giám cương mục, Việt Nam sử lược (Phú Thọ: bộ Văn Lang, Phong Châu; Hà Nội: Giao Chỉ, Chu Diên, Phúc Lộc, thành Cổ Loa, Mê Linh; Hưng Yên: Giao Chỉ, đầm Dạ Trạch theo truyền thuyết; Ninh Bình: Giao Chỉ; Bắc Ninh: Vũ Ninh; Quảng Ninh: Ninh Hải; Hải Phòng: Dương Tuyền; Lạng Sơn: Lục Hải; Thái Nguyên, Cao Bằng: Vũ Định; Tuyên Quang: Tân Hưng; Thanh Hóa: Cửu Chân; Nghệ An: Hoài Hoan; Hà Tĩnh: Cửu Đức). Bình Văn chưa rõ chỗ nên không gán; Lào Cai, Lai Châu, Điện Biên, Sơn La chỉ ghi tên tỉnh. Quảng Trị: Việt Thường (theo truyền thuyết; có sách đặt ở Hà Tĩnh). Chăm Pa: Đà Nẵng Amaravati, Gia Lai Vijaya (Bình Định), Khánh Hòa Kauthara (Nha Trang), Lâm Đồng Panduranga (Bình Thuận); Huế, Quảng Ngãi, Đắk Lắk chỉ ghi "đất Chăm Pa" (Indrapura chưa thống nhất chỗ). Phù Nam: An Giang (Óc Eo), Đồng Tháp (Gò Tháp), Tây Ninh (Bình Tả), Cần Thơ, Vĩnh Long, Cà Mau, TP. Hồ Chí Minh; Đồng Nai chỉ ghi tên tỉnh. Thẻ tỉnh ghi kèm lời nguồn (`vi.vietNam.xuaGhi`).
- Bản đồ chiếu đơn giản (kinh độ co theo vĩ độ 16°), mở ra thấy cả nước và hai quần đảo; tô đất Văn Lang màu đồng nhạt, chưa quy về sọc chéo, tỉnh mình viền vàng; chấm đảo trong quần đảo giữ cỡ khi phóng; tên tỉnh hiện khi phóng từ 1,7 lần; phóng tới 14 lần; phóng to mà quần đảo ra ngoài khung thì khung chèn góc phải dưới vẽ lại hai quần đảo (chạm để về cả nước). Giặc trên thẻ tỉnh có từ PR 3.
- Hướng dẫn chỉ tay mục `vietNam` khi Điện lên cấp 5.

**PR 2 đã làm** (máy chủ điểm tỉnh; số cuối cùng):

- Bảng `tinh_nguoi` (người, tỉnh, mùa chọn, chức, giờ đổi chức) và `tinh_diem` (mùa, tỉnh, người, ngày giờ Việt Nam, điểm) ở `supabase/migrations/20261126120000_viet_nam.sql`, gắn với người dùng Auth (không cần tham gia Đấu thành; chọn tỉnh lần đầu thì máy khách đăng ký ẩn danh như Đấu thành). RLS: máy khách không đọc thẳng được hai bảng. Điểm ngày cũ hơn 120 ngày dọn bằng `don_viet_nam()` (pg_cron nếu có, cả lúc `ping`).
- Lệnh ở `xuLy.ts`: `bangTinh` (không cần đăng nhập: mùa, ngày, tỉnh và chức của mình nếu đã đăng nhập, mỗi tỉnh điểm mùa này là tổng 30 người góp nhiều nhất, số người chọn, số người đã góp), `chonTinh` (mỗi mùa một lần; chức không có ở tỉnh mới thì mất), `chonChuc` (chờ 24 giờ), `gop`. Giới hạn lượt mỗi giờ: góp 30, chọn tỉnh hay chức 12, hỏi bảng 120.
- Góp theo chức (`CHUC_GOP` ở `vietNam.ts`): nông gạo; thủy đất đá; thương vỏ ốc, gỗ; biên sắt; hải gỗ, sắt; quân chưa góp của (đánh giặc chung ở PR 3). Máy chủ nhận kèm bản chụp kinh đô (`gopTinh` ở `mayChu.ts`): bản chụp phải hợp luật, của góp không quá của trong bản chụp; sức chứa lấy từ kinh đô dựng lại từ bản chụp, nên khớp `capGop` của máy khách (sức chứa kho bờ bên này). Điểm = phần nguyên của lượng × 100 ÷ sức chứa (`diemGop`), máy khách hỏi góp theo điểm rồi tính lượng `luongGop` (làm tròn lên); dưới 1 điểm thì không nhận. Trần ngày 100 điểm mỗi người (`VIET_NAM.gopNgay`), ngày tính từ 0 giờ giờ Việt Nam (`ngayCua`).
- Máy khách: mở bảng thì hỏi `bangTinh`; máy chủ đã có tỉnh, chức của mình thì theo máy chủ (`theoMay`), chưa có mà máy này đã chọn thì gửi lên. Chọn tỉnh, chức đi qua máy chủ; mất mạng thì ghi ở máy này như PR 1. Góp: nút +10, +25 và Hết sức (điểm còn được trong ngày, không quá kho) mỗi loại của, máy chủ nhận thì mới trừ kho. Thẻ tỉnh có điểm mùa này (tỉnh chưa quy về ghi điểm kết giao), số người chọn, số người đã góp; bảng thi đua mười tỉnh đầu và tỉnh mình, chỉ tỉnh đã quy về (`hangTinh`). Bản game không nối máy chủ thì chỉ chọn tỉnh, chức ở máy này.
- Điểm tỉnh chưa quy về vẫn ghi ở `tinh_diem`, PR 4 dùng làm thanh Kết giao.

**PR 3 đã làm** (giặc chung; số cuối cùng, ở `GIAC_CHUNG` của `defs.ts`):

- Lịch đạo giặc tính thuần từ số tuần (`daoTuan` ở `giacChung.ts`, máy khách và máy chủ ra y hệt): tuần lần lượt là biên giới phía bắc (7 tỉnh giáp Trung Quốc, `BIEN_BAC`), biên giới phía tây (16 tỉnh giáp Lào, Campuchia, `BIEN_TAY`; hai nhóm gộp lại đúng 22 tỉnh có biên giới), giáp biển (21 tỉnh); mỗi tuần 3–5 tỉnh của nhóm chọn theo hạt giống của tuần. Giặc đánh từ 0 giờ thứ Sáu tới hết Chủ nhật giờ Việt Nam (3 ngày, đúng như đã chốt; chọn cuối tuần cho người chơi rảnh). Từ thứ Hai tới thứ Năm bảng báo trước đạo giặc sắp tới tỉnh nào.
- Máu đạo ở mỗi tỉnh = số người đã góp của ở tỉnh ấy tuần trước (ít nhất 10) × 300 (`mauDao`). Máy chủ tạo dòng `giac_chung` khi có người xem hay đánh lúc giặc đang đánh.
- Trận: trận ngoài bãi tối đa 90 giây, dựng từ bản chụp kinh đô người đánh (quân mang đi, hai tướng đầu của bản chụp kèm đồ, Đền, binh khí, huân công; không có nữ tướng) và hạt giống máy chủ cấp (`setupGiac`). Giặc theo chương của bản chụp: quân của màn 7, 11, 20, 27, 35 (chương 1–5), máu ×1,2. Nền theo nhóm: núi (bắc), rừng (tây), bến sông (biển), bố cục vật cản theo chương. Lần bấm ghi theo bước như Đấu thành (`GiacRun`, `pushGiac`, `stepGiac`); máy chủ đánh lại (`danhGiac`), gửi quá 60 phút thì như rút quân ở bước đầu. Đo theo chuẩn test cân bằng: đủ quân mẫu bấm kỹ năng thường hạ 70–100% máu giặc, không bấm 25–55%, nửa quân 40–75%.
- Sát thương = phần trăm máu giặc đã hạ, đúng chức nhân 1,5 (quân với mọi đạo, biên với giặc biên giới, hải với giặc biển). Điểm tỉnh bằng sát thương, ghi riêng cột `danh` của `tinh_diem` (trần 100 điểm mỗi ngày chỉ tính phần góp của). Mỗi ngày 3 trận (trận bỏ dở cũng tính); giới hạn lượt 20 lần mỗi giờ.
- Tỉnh mình có giặc thì chỉ đánh ở tỉnh mình; không thì sang giúp tỉnh láng giềng có giặc (`noiDanh`), điểm chia đôi: tỉnh mình phần lẻ xuống, tỉnh được giúp phần lẻ lên (`chiaDiem`).
- Quân ngã trong trận mất thật như phó bản, nhà thuốc khiêng về một phần (`truQuanNga`). Trận đánh xong mà chưa gửi được thì giữ ở `VietNamState.cho`, lần sau mở bảng gửi lại.
- Diệt đạo: ai đã đánh đạo ấy (sát thương lớn hơn 0) được 3 huân công và một món đồ (nơi rơi như dẹp đồn). Máy chủ trả các đạo đã diệt trong hai tuần gần đây mình có đánh; máy khách nhận mỗi đạo một lần (`VietNamState.nhan`).
- Bảng: phần Giặc chung (đạo sắp tới, hay máu từng tỉnh, nút Đánh ở tỉnh mình hay Sang giúp láng giềng, số trận còn hôm nay, nhãn ×1,5 đúng chức), thẻ tỉnh ghi giặc, tỉnh có giặc viền đỏ trên bản đồ; thanh trận ghi phần trăm máu giặc đã hạ; bảng kết quả trận.

**PR 4 đã làm** (mùa, phúc lành, Lạc tướng và Lạc hầu, quy về; số cuối cùng ở `MUA_TINH` của `defs.ts`, luật ở `muaTinh.ts`):

- Bảng mới ở `supabase/migrations/20261126140000_mua_tinh.sql`: `tinh_quy` (kết giao, lúc và ngày quy về của tỉnh chưa quy về), `mua_ket` (kết quả cuối mùa, mỗi tỉnh một dòng), `tinh_dau` (Lạc tướng, Lạc hầu mỗi tuần, mỗi tỉnh hai dòng). Hai bảng sau xếp một lần khi có người hỏi bảng tỉnh ở mùa sau, tuần sau (khóa theo mùa, tuần để hai người hỏi cùng lúc không xếp hai lần). RLS như các bảng tỉnh; `don_viet_nam()` dọn `tinh_dau` quá 10 tuần, `mua_ket` quá một năm, tỉnh đã quy về giữ mãi.
- **Kết giao, quy về**: mọi điểm góp ở tỉnh chưa quy về (góp của, đánh giặc chung, cả phần chia khi sang giúp) dồn vào kết giao, cộng dồn qua mọi mùa (không theo trần 30 người). Đủ **21 000 điểm** (30 người × 7 ngày × 100 điểm) thì cả tỉnh quy về với mọi người chơi, giữ mãi. Điểm của ngày quy về đã dồn vào kết giao nên tỉnh chỉ vào bảng thi đua từ ngày sau. Thẻ tỉnh chưa quy về có thanh Kết giao; tỉnh đã quy về tô như đất Văn Lang, thẻ có nút đọc lại chuyện quy về. Máy biết tỉnh nào vừa quy về thì Lạc hầu tâu một đoạn truyện ngắn của tỉnh ấy (`vi.vietNam.quyVe`: giao thương, kết nghĩa, cùng giữ biển; nhắc đền tháp Chăm, chùa Khmer, cồng chiêng, nhà rông, nhà dài Tây Nguyên, người Sa Huỳnh, đất Phù Nam); lần đầu máy biết danh sách thì chỉ ghi lại, không kể một loạt truyện cũ.
- **Cuối mùa**: tỉnh đã quy về xếp hạng theo điểm mùa (cộng 30 người nhiều nhất, như bảng thi đua), ngang điểm thì bắc vào nam, 0 điểm không có hạng (`xepMua`). Người chơi theo tỉnh mình góp nhiều điểm nhất mùa ấy. **Phúc lành tỉnh** cả mùa sau đúng như đã duyệt: hạng 1–3 +10%, hạng 4–10 +6%, tỉnh khác đã diệt được ít nhất một đạo giặc trong mùa +3% (cả tỉnh chưa quy về). Cộng vào sản lượng và cá ở `productionPerMinute`, `fishPerMinute` (`phucTinhBonus`, trần 10%); kinh đô dựng từ bản chụp Đấu thành, người chơi mô phỏng không có. **Thưởng một lần** khi mở bảng ở mùa mới (`nhanMua`): hạng 1–3 hai món đồ và 10 huân công, hạng 4–10 một món và 6 huân công, còn lại 3 huân công (phải có góp điểm); đồ rơi như dẹp đồn. Hết mùa thì phúc lành hết (`capNhatMua`, cả trước khi tính lúc vắng).
- **Lạc tướng, Lạc hầu**: mỗi tuần chọn theo điểm tuần trước, trong những người đang ở tỉnh ấy và giữ chức bên võ (quân, biên, hải) hay bên văn (nông, thủy, thương); đổi chức giữa tuần không đổi danh hiệu tuần ấy. Tên lấy ở Đấu thành (chưa tham gia thì "một người chưa ghi tên"). Thẻ tỉnh ghi hai người, tên viền vàng; bảng xếp hạng Đấu thành viền vàng tên người đang là Lạc tướng, Lạc hầu kèm danh hiệu ("Lạc tướng tỉnh Phú Thọ"); người giữ danh hiệu có cờ tỉnh cắm bên phải lối giữa sân chầu Điện (đối xứng chỗ cây nêu ngày Tết): Lạc tướng cờ đỏ son viền đồng, Lạc hầu cờ chàm viền ngà, giữa cờ mặt trống đồng. Chỉ để nhìn.
- Bảng Việt Nam thêm phần Mùa vừa qua (ba tỉnh đứng đầu, kết quả của mình, luật phúc lành), dòng phúc lành đang có, dòng danh hiệu; bảng Hết mùa khi nhận thưởng.

Sau bốn PR: map 3D từng tỉnh (dựng theo kiểu map dã ngoại, viền theo hình tỉnh) là kế hoạch riêng.

**Đợt 8 của bản rà soát** (`docs/de-xuat/ra-soat-du-an.md` C4.2, C4.4, C4.5): bản đồ Việt Nam và giặc chung mở từ chương 3 (vẫn cần Điện 5), ai đã mở theo mốc cũ thì giữ (`moCu.ts`). Đổi tên chữ hiển thị cho khỏi trùng: mùa → **kỳ thi đua**, phúc lành tỉnh → **lộc tỉnh**, Lạc tướng, Lạc hầu (danh hiệu) → **Quan lang**, **Bồ chính đầu**; mã, bảng máy chủ giữ tên cũ (`mua`, `phuc`, `lacTuong`, `lacHau`). Thưởng diệt đạo giặc, trừ được yêu quái và cuối kỳ (huân công, đồ) trao ở `thuongTinh.ts` (`nhanThuongGiac`, `nhanThuongYeu`, `nhanThuongMua`; trước nằm trong `main.ts`), `thuongTinh.test.ts` canh.

## Kế hoạch: Trừ yêu, công trình tỉnh, kiểu đánh giặc chung mới (chủ dự án đã duyệt, đang làm: xong Trừ yêu 1, 2, 3)

Chủ dự án yêu cầu: thêm cơ chế, kiểu đánh giặc chung, nâng cấp công trình chung, đánh boss yêu quái theo truyện cổ tích (chằn tinh, hồ ly tinh…). Hiện tầng Việt Nam chỉ có một kiểu đánh (giặc chung thứ Sáu–Chủ nhật), từ thứ Hai tới thứ Năm chỉ góp của, và không có gì để cả tỉnh cùng xây. Như các kế hoạch trước, mọi con số được chỉnh ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

### Đã chốt (chủ dự án chọn)

- Thứ tự làm: **A. Trừ yêu → B. Công trình tỉnh → C. Kiểu đánh mới**.
- Trừ yêu: **cả nước chung một thanh máu, thứ Ba–thứ Năm** (không trùng giặc chung cuối tuần).
- Công trình tỉnh: **cộng nhỏ, trần chung với phúc lành tỉnh +15%**; không vào Đấu thành, không vào người chơi mô phỏng.
- Kiểu đánh mới: **làm cả bốn** (Tướng giặc kéo tới, Giữ ải, Đại chiến cuối mùa, Hộ tống thuyền lương).

### A. Trừ yêu: boss yêu quái cổ tích

- **Lịch**: 0 giờ thứ Ba tới hết thứ Năm giờ Việt Nam. Mỗi tuần một yêu quái, tính thuần từ số tuần (như `daoTuan`), máy khách và máy chủ ra y hệt. Thứ Hai bảng báo trước yêu quái sắp hiện.
- **Máu chung cả nước** = số người đã góp hay đánh tuần trước (cả nước, ít nhất 30) × hệ số. Sát thương ai đánh thì điểm về tỉnh người ấy (cột `danh` của `tinh_diem`, chung trần 3 trận mỗi ngày với giặc chung hay trần riêng: đo ở PR).
- **Trận**: trận ngoài bãi 90 giây, tất định, máy chủ đánh lại như giặc chung (dùng lại `GiacRun`, `setupGiac`, `danhGiac`). Boss đứng giữa bãi, có **ba pha** theo máu (75%, 50%, 25%): gọi quái con, đòn vùng báo trước bằng vòng đỏ (như Lệnh nỏ của Mã Viện), nổi giận (như trùm Lôi đài). Khai báo chung `BossDef` ở `defs.ts` (máu, sức, pha, chiêu, quái con) để thêm yêu quái mới chỉ cần khai báo.
- **Năm yêu quái** (nơi gắn với truyện ghi "theo truyền thuyết" như tên vùng xưa; không gắn yêu quái vào văn hóa Chăm, Khmer, Tây Nguyên):

| Yêu quái | Truyện | Nơi theo truyền thuyết | Dáng | Chiêu riêng |
|---|---|---|---|---|
| Chằn tinh (trăn tinh) | Thạch Sanh | không ghi nơi | `serpentBody` (trăn gấm, thuồng luồng) phóng to | quấn siết một tướng, quẫy đuôi quét |
| Đại bàng tinh | Thạch Sanh | không ghi nơi | `lacBody` (chim Lạc) đổi màu sẫm | bay lên (chỉ quân bắn xa trúng), sà xuống cắp lính |
| Hồ tinh chín đuôi | Lĩnh Nam chích quái, Truyện Hồ tinh | Hồ Tây (Hà Nội) | nặn mới (cáo chín đuôi) | hóa nhiều bóng, mê hoặc lính quay đánh nhau |
| Ngư tinh | Lĩnh Nam chích quái, Truyện Ngư tinh | biển Đông, Bạch Long Vĩ (Hải Phòng) | `makeWhale` phóng to | sóng dữ đẩy lùi, nuốt lính |
| Mộc tinh | Lĩnh Nam chích quái, Truyện Mộc tinh | Phong Châu (Phú Thọ) | nặn mới (cây chiên đàn) | rễ mọc trói chân, mọc lại máu |

- **Tướng hợp truyện**: Thạch Sanh vào trận chằn tinh, đại bàng tinh; Lạc Long Quân vào trận hồ tinh, ngư tinh, mộc tinh thì đánh thêm (số đo ở PR). Hai người đã có ở `tuongTt.ts`, nhưng bản chụp giặc chung chỉ mang tướng truyện: phải cho trận Trừ yêu nhận tướng truyền thuyết (máy chủ kiểm như `BO_TT_CHUONG`).
- **Thưởng**: hạ được yêu quái thì ai đã đánh có huân công và một món đồ (nơi rơi như dẹp đồn); người đánh nhiều nhất mỗi tỉnh có danh hiệu "Trừ yêu" tuần ấy (chỉ để nhìn, như Lạc tướng). Thua (hết thứ Năm còn máu) thì không có thưởng hạ, vẫn có điểm tỉnh.

**PR Trừ yêu 1 đã làm** (luật, máy chủ, yêu quái đầu tiên Chằn tinh; số cuối cùng ở `TRU_YEU`, `YEU_QUAI` của `defs.ts`, luật ở `truYeu.ts`, `stepYeu` ở `battle.ts`):

- Lịch: thứ Ba tới hết thứ Năm (`tuNgay` 1, `denNgay` 4), thứ Hai bảng báo trước; yêu quái theo lượt tuần (`yeuTuan`, PR 1 chỉ có chằn tinh).
- Máu chung = số người có điểm tỉnh (góp của hay đánh trận) ở mọi tỉnh tuần trước, ít nhất 30, × 300 (`mauYeu`). Máy chủ tạo dòng `yeu_quai` khi có người xem hay đánh lúc yêu quái đang hiện.
- Trận ngoài bãi 90 giây dựng như giặc chung (`setupYeu`: quân mang đi, hai tướng đầu của bản chụp kèm đồ, Đền, binh khí, huân công), chạy bằng bộ chạy trận giặc chung (`beginGiac`, `simulateGiac`), máy chủ đánh lại (`danhYeu`). Nền rừng, bố cục `baiOf('rung', chương)`. Chằn tinh (máu 2600, sức 34, tầm 1,6 ô, thân to 0,8 ô) đứng hàng hậu với 4 trăn gấm hộ; máu nhân hệ số theo chương `he` (1,5; 2,5; 2,7; 3,8; 5). Chằn tinh chết là thắng.
- Ba pha: còn 75% máu gọi 3 trăn gấm; còn 50% mở quấn siết (cứ 12 giây quấn người máu nhiều nhất trong 4 ô: 45 sát thương, đứng yên 2 giây); còn 25% nổi giận (sức đánh ×1,3, quẫy đuôi nhanh gấp 1/0,7) và gọi thêm 3 trăn gấm. Từ đầu trận: quẫy đuôi lần đầu sau 7 giây rồi cứ 11 giây, báo trước vòng đỏ 2,2 ô quanh mình, 1 giây sau quét: 32 sát thương, hất ra 1 ô.
- Sát thương = phần trăm máu chính con yêu đã hạ (không tính trăn con, `phanYeu`) × 100, Bồ chính quân ×1,5 (`heYeu`); điểm về tỉnh người đánh (cột `danh`, kèm kết giao). Phải đã chọn tỉnh. Mỗi ngày 3 trận (bảng `yeu_tran` riêng); gửi quá 60 phút thì như rút quân.
- Độ khó đo theo chuẩn test cân bằng (`truYeu.test.ts`): đủ quân mẫu bấm thường hạ 70–82% máu yêu ở chương 2–5, không bấm 34–60%, nửa quân 26–40%.
- Hạ được yêu quái: ai đã đánh (sát thương > 0) được 5 huân công và một món đồ (nơi rơi như dẹp đồn), máy khách nhận mỗi tuần một lần (`VietNamState.nhanYeu`); trận chưa gửi được giữ ở `choYeu`; còn trận chờ thì gửi trước rồi mới mở trận mới, gửi chưa được thì không mở (trận chờ không bị ghi đè; giặc chung cũng vậy với `cho`).
- Bảng Việt Nam thêm thẻ Trừ yêu (biểu tượng trăn tinh và rìu, chấm đỏ khi yêu quái đang hiện): lời truyện, thanh máu cả nước, giờ lui, trận còn, nút xuất quân; dải trận ghi phần trăm máu yêu đã hạ; bảng kết quả riêng.
- Hình: chằn tinh dùng khung, tư thế thuồng luồng, thân xanh lá úa, bụng vàng rêu, gai lưng sẫm, không sừng râu, phóng 1,9 lần; hiệu ứng vòng đỏ báo trước, đuôi quét (vệt chém, sóng đất, bụi), quấn siết (vòng xanh rêu, sao choáng), qua pha (lóe sáng; nổi giận lóe đỏ), trăn con trồi lên giữa bụi. Nặn sẵn từ chương 2.
- Để PR Trừ yêu 2: bốn yêu quái kia, tướng hợp truyện, danh hiệu "Trừ yêu".

**PR Trừ yêu 2 đã làm** (chia đôi phần bốn yêu quái: PR này đại bàng tinh, ngư tinh dùng lại dáng sẵn có; hồ tinh, mộc tinh nặn mới ở PR Trừ yêu 3):

- `BossDef` thành khai báo chiêu tùy chọn (`quet`, `siet`, `bay`, `song`, `nuot`), thêm tướng hợp truyện `khac` và hệ số máu riêng theo chương `he`; `stepYeu` gọi chiêu nào có. Lượt tuần: chằn tinh, đại bàng tinh, ngư tinh (`YEU_IDS`). Máy chủ đánh theo loại đã ghi ở dòng `yeu_quai` của tuần.
- **Đại bàng tinh** (máu 2200, sức 36, nền núi, 4 quỷ núi hộ; chương 2 máu ×0,65 vì quân ta còn ít cung, chương 5 ×0,6 vì Hai Bà đánh gần): đứng đất 6 giây rồi bay 7 giây, lượn trên chỗ quân ta đông nhất, không chen người dưới đất; đang bay chỉ cung thủ, lính nỏ, Cao Lỗ, An Dương Vương và Thạch Sanh đánh tới (`reaches`). Hết lượt bay thì vòng đỏ 2 ô báo trước 1,2 giây rồi sà xuống: 40 sát thương, cắp đi lính máu nhiều nhất (lính ấy ngã), đứng đất 8 giây, vỗ cánh hất người quanh mình (22 sát thương, hất 1,5 ô). Pha: 75% gọi 3 quỷ núi, 50% mỗi lần cắp hai lính, 25% gọi thêm 3 quỷ núi và nổi giận (bay ngắn hơn, sức ×1,3).
- **Ngư tinh** (máu 2300, sức 40, tầm 2,2 ô, không đi; nền cửa sông, nằm hàng hậu; 4 tôm binh, 2 cá phun nước hộ): dải đỏ dài 7 ô, rộng 2,4 ô báo trước 1,2 giây về phía quân ta đông nhất, rồi sóng dữ: 28 sát thương, đẩy lùi 1,5 ô, chậm 3 giây; lần đầu khi quân ta tới gần, rồi cứ 10 giây. Còn 50% máu thì cứ 9 giây nuốt lính gần nhất trong 3,2 ô (không nuốt tướng): đánh nó mất thêm 6% máu hay sang pha mới thì nhả ra (choáng 1 giây), quá 8 giây thì lính ấy ngã; người trong bụng không tính là còn quân. Pha: 75% gọi 3 cá phun nước, 25% gọi 3 tôm binh và nổi giận.
- **Tướng hợp truyện**: bản chụp kinh đô mang tướng truyền thuyết đã về (`Snapshot.tt`, chỉ trận Trừ yêu đọc; máy chủ kiểm mã, không trùng, chương ≥ `BO_TT_CHUONG`, nhận đồ của họ). Tướng khắc yêu quái của tuần (Thạch Sanh: chằn tinh, đại bàng tinh; Lạc Long Quân: ngư tinh, và hồ tinh, mộc tinh ở PR 3) đã về thì theo trận làm tướng thứ ba (`FieldSetup.heroThem`), có nút kỹ năng, đánh vào con yêu ×1,5 (`TRU_YEU.khacHe`). Bảng ghi tướng theo trận, hay tầng Thử tài phải qua. Máy chủ không kiểm được người chơi đã có tướng truyền thuyết chưa (tướng về qua Lôi đài, chỉ chạy ở máy khách), nên nhận `Snapshot.tt` như nhận đồ: chỉ kiểm hợp luật. Chấp nhận vì sửa tay chỉ được thêm một tướng thứ ba trong trận Trừ yêu.
- **Danh hiệu "Trừ yêu"** (chỉ để nhìn): máy chủ cộng sát thương các trận đã xong theo tỉnh, tuần (`yeuTrum` ở `xuLy.ts`, bằng nhau lấy người có trận sớm hơn); `bangTinh.yeu.trum` trả người giữ danh hiệu tỉnh mình tuần này và tuần trước. Thẻ Trừ yêu ghi tên (chưa đặt tên Đấu thành thì "một người chưa đặt tên"), thẻ Bệ hạ ghi khi chính mình giữ. Không thêm bảng.
- Độ khó đo theo chuẩn test cân bằng (`truYeu.test.ts`, mỗi yêu quái chương 2–5; đo lại sau khi yêu quái lách vật cản theo thân to nhất của lưới tìm đường, xem PR Trừ yêu 3): đại bàng tinh đủ quân 67–81%, không bấm 34–65%, nửa quân 28–46% (đo lại khi đại bàng đang bay thôi chen người, xem lần duyệt thứ hai ở PR Trừ yêu 3); ngư tinh (chương 4 máu ×0,95) đủ quân 59–76%, không bấm 35–50%, nửa quân 37–42%; có tướng hợp truyện thì hạ nhiều hơn (tới hạ hẳn).
- Hình: đại bàng tinh nặn từ đất nặn chim Lạc (`lacBody` nhận màu: lông nâu đen, ức nâu gỉ, đầu trắng ngà, mỏ quặp, móng vuốt, không mào), bay cao theo luật, đứng đất thì cánh khép; ngư tinh nặn từ đất nặn cá voi (`whaleBody` nhận màu: lưng xanh đen, bụng xám bạc, răng nanh, gai lưng đỏ sẫm), há đớp, đập đuôi. Hiệu ứng: bụi lúc cất cánh, vòng đỏ báo sà, sóng gió và lông vũ lúc cắp; dải đỏ báo sóng, sóng nước, bọt dọc dải; bọt chỗ bị nuốt, nhả. Chằn tinh gai lưng to, hai hàng so le, nanh dài hơn.

**PR Trừ yêu 3 đã làm** (hai yêu quái nặn mới; lượt tuần thành chằn tinh, đại bàng tinh, ngư tinh, hồ ly chín đuôi, mộc tinh):

- Chiêu mới khai báo ở `BossDef`: mê hoặc `me` (mở ở pha có `me`), rễ trói `re`, mọc lại máu `hoi`. Người bị mê (`Fighter.me`) đánh người phe mình gần nhất, không đổi phe nên đếm quân, quân ngã vẫn đúng; người bị trói (`Fighter.troi`) không đi được, ai tới tầm thì vẫn đánh.
- **Hồ ly chín đuôi** (`hoLy`; máu 2500, sức 30, nhanh 1,6, nền rừng, 3 bóng hồ ly hộ; khắc: Lạc Long Quân; chương 2 máu ×1,1): quẫy chín đuôi quét vòng 2 ô (lần đầu 5 giây, rồi cứ 9 giây; 24 sát thương, hất 1,2 ô). Pha: 75% hóa 4 bóng hồ ly (`bongHo`: máu 70, cắn 15, nhanh 2, hàng tiền), 50% mở mê hoặc (cứ 10 giây, 2 lính gần nhất trong 4 ô, không mê tướng, bị mê 4 giây), 25% hóa thêm 4 bóng và nổi giận (chiêu nhanh hơn, sức ×1,3). Lời truyện: Hồ Tây (Hà Nội).
- **Mộc tinh** (`mocTinh`; máu 2300, sức 38, tầm 2 ô, đi rất chậm 0,5, nền rừng, 4 ma trơi hộ; khắc: Lạc Long Quân; chương 3 máu ×1,1, chương 4 ×0,9, chương 5 ×0,95): mỗi giây mọc lại 0,25% máu (nổi giận ×1,5). Rễ trói: vòng đỏ 2 ô báo trước 1,2 giây ở chỗ quân ta đông nhất (lần đầu 4 giây, rồi cứ 9 giây), rễ trồi lên: 18 sát thương, trói 3 giây. Pha: 75%, 50% gọi 3 ma trơi, 25% nổi giận. Lời truyện: đất Phong Châu (Phú Thọ).
- Độ khó (chuẩn như PR 2, chương 2–5): hồ ly đủ quân 75–80%, không bấm 37–55%, nửa quân 30–40%; mộc tinh đủ quân 62–67%, không bấm 24–32%, nửa quân 26–37%; có Lạc Long Quân thì hạ nhiều hơn (82–100%). Chằn tinh sau khi sửa lách vật cản: đủ quân 71–83%.
- Yêu quái to (thân 0,8 ô, chen người ra theo thân ấy) nhưng lách vật cản theo thân to nhất của lưới tìm đường `THAN_TO` (`canR` ở `battle.ts`), để khỏi kẹt ở khe 1,6 ô của bãi rừng; test canh yêu không lọt vào vật cản mà vẫn tới quân ta.
- Sửa theo duyệt gộp: máy chủ đã mở trận giặc chung, Trừ yêu mà máy khách không vào được (kinh đô vừa bận, kể cả quân đang hành quân; game cũ không biết loại yêu) thì ghi trận chờ gửi kiểu rút lui ngay bước đầu cho máy chủ đóng trận và báo người chơi (`boLuot` ở `main.ts`); nặn sẵn hình yêu quái khi bản đồ Việt Nam mở (`prewarmJobs(..., vn)`, Điện 5, có thể còn chương 1); thưởng Trừ yêu ghi tên yêu quái theo từng tuần (`yeuTuan`); hộp chờ kết quả Trừ yêu ghi tên yêu quái; máu chung về 0 thì hiện lời thắng.
- Sửa theo duyệt gộp lần hai:
  - Người còn trong bụng ngư tinh lúc trận tới hồi kết (`xongBung` ở `battle.ts`): con yêu bị hạ thì được nhả ra, còn sống; thua, hết giờ, rút quân thì người ấy mất, vào `battle.lost`, nên máy chủ (`danhYeu`, `mat`) và `truQuanNga` trừ đúng.
  - Đại bàng tinh đang bay không chen người dưới đất (`separate`).
  - Người bị mê tìm đường như mọi người (`walkField`, bản đồ phe mình; người đang bị mê không làm đích của bản đồ phe ta), đi vòng vật cản tới người phe mình, không đi xuyên. Test canh cả quân ta trong mọi trận Trừ yêu không lọt vào vật cản.
  - Điểm Trừ yêu chỉ tính phần máu yêu quái còn lại (`yeuXong` ở `xuLy.ts`): trận gửi sau khi người khác đã hạ yêu quái vẫn hiện sát thương nhưng không có điểm tỉnh, kết giao, thưởng hay danh hiệu. Giặc chung (`giacXong`) cùng kiểu, sửa ở PR sau đó.
  - Nặn sẵn tướng hợp truyện (Thạch Sanh, Lạc Long Quân) khi bản đồ Việt Nam mở.
- Hình: hồ ly nặn mới (`foxBody` ở `nanThu.ts`, khung `FOX`: mình thon, mõm nhọn, tai to, chín đuôi xòe quạt, chóp đuôi và vệt mắt đỏ son, mắt tím sáng); bóng hồ ly cùng dáng màu tím sương. Mộc tinh nặn mới (`cayBody` ở `nanQuai.ts`, khung `CAY`: thân gỗ có mặt khắc, mắt hổ phách sáng, ba rễ làm chân, hai cành làm tay, tán lá); lê rễ, quật cành. Hiệu ứng: lóe tím và sợi tím tới người bị mê, vòng tím xoay trên đầu người đang bị mê; vòng đỏ báo rễ, đất tung, que rễ tóe lên, vòng rễ nâu có cọc rễ quặp chân người bị trói; hạt xanh lá quanh mộc tinh khi đang mọc lại máu.

### B. Công trình chung của tỉnh

- Mỗi tỉnh **năm công trình chung**, mỗi cái **5 cấp**, giữ mãi qua các mùa. Lúc góp của như hiện nay thì chọn thêm công trình nhận; **điểm thi đua không bị trừ**. Đúng chức thì góp vào công trình ×1,5.

| Công trình | Chức hợp | Hiệu ứng mỗi cấp cho người trong tỉnh |
|---|---|---|
| Kho lương tỉnh | nông | gạo +1% |
| Đê tỉnh | thủy | lũ ở kinh đô làm hư ít hơn 4% |
| Chợ liên tỉnh | thương | thuyền buôn tới thêm, giá tốt hơn 2% |
| Ải biên | biên | đạo giặc chung ở tỉnh này máu −4% |
| Đền Trấn yêu | quân, hải | sát thương vào yêu quái +4% |

- **Trần**: cộng với phúc lành tỉnh không quá +15% sản lượng (`phucTinhBonus` hiện trần 10%). Không vào bản chụp Đấu thành, người chơi mô phỏng không có.
- Mốc điểm mỗi cấp đề xuất theo cỡ tỉnh 30 người như kết giao: 3 000, 8 000, 15 000, 25 000, 40 000 điểm (đo lại ở PR).
- Máy chủ: bảng `tinh_cong_trinh` (tỉnh, loại, điểm tích), lệnh `gop` nhận thêm công trình; `bangTinh` trả cấp công trình. Giao diện: biểu tượng công trình trên thẻ tỉnh và bản đồ SVG, dòng hiệu ứng đang có ở bảng Việt Nam.

### C. Kiểu đánh giặc chung mới

1. **Tướng giặc kéo tới**: đạo giặc ở một tỉnh còn dưới 30% máu thì tướng giặc hiện ra trong trận (dùng lại tướng giặc dã ngoại: Lục Dận, Trần Bá Tiên, Dương Tư Húc, Lưu Hoằng Tháo, Quách Quỳ theo chương), hạ tướng được thêm huân công.
2. **Giữ ải** (tỉnh biên giới): trận cầm cự 90 giây trước các đợt giặc, dùng lại màn cầm cự (`StageDef.waves`, `holdS`); điểm theo giặc hạ và số giây giữ.
3. **Đại chiến cuối mùa** (tuần thứ 4 của mùa): cả nước đánh một đạo giặc lớn, máu chung, thưởng gấp đôi.
4. **Hộ tống thuyền lương** (tỉnh giáp biển): thuyền lương đi dọc bãi, giặc đổ bộ chặn; điểm theo số thuyền về tới. Cần chế độ trận mới ở `battle.ts`, nặng nhất nên làm cuối.

### Thứ tự làm

1. PR Trừ yêu 1: `BossDef`, pha boss trong `battle.ts`, `src/game/truYeu.ts`, máy chủ (bảng `yeu_quai`, `yeu_tran`; lệnh `yeuDanh`, `yeuXong`; test Deno), yêu quái đầu tiên chằn tinh (dáng có sẵn), test độ khó như `giacChung.test.ts`, bảng Việt Nam thêm phần Trừ yêu.
2. PR Trừ yêu 2: đại bàng tinh, ngư tinh (dáng sẵn có), tướng hợp truyện, danh hiệu "Trừ yêu".
2b. PR Trừ yêu 3 (đã làm): hồ tinh chín đuôi (nặn cáo chín đuôi; hóa bóng, mê hoặc lính đánh nhau), mộc tinh (nặn cây chiên đàn; rễ trói chân, mọc lại máu).
3. PR Công trình tỉnh.
4. PR kiểu đánh 1: Tướng giặc kéo tới, Giữ ải.
5. PR kiểu đánh 2: Đại chiến cuối mùa.
6. PR kiểu đánh 3: Hộ tống thuyền lương.

## Kế hoạch: liên kết tướng, kiểu trận Lôi đài, tướng truyền thuyết (chủ dự án duyệt, làm một lượt)

Chủ dự án yêu cầu: lên kế hoạch thêm tướng và hệ thống liên kết giữa các tướng, cho thêm hiệu quả trong trận, trong phó bản, trong tháp (Lôi đài Phong Châu); thêm kiểu trận trong tháp. Như các kế hoạch trước, mọi con số được chỉnh ±20% theo test; làm xong phần nào thì ghi số cuối cùng của phần ấy.

**Hiện trạng** (khảo sát code):
- 12 tướng: 7 tướng truyện (`TUONG_IDS`, kể cả Lạc tướng) và 5 tướng dã ngoại (`TUONG_DA_IDS`). Chỉ dã ngoại (`datDoi`) và Lôi đài (`datDoiLoi`) cho tự chọn đội 3 tướng; phó bản, thử thách, đồn, giữ kinh đô thì tướng cố định theo chương (`heroesFor` ở `son.ts`), cặp duy nhất cùng ra trận là Hai Bà.
- Chưa có liên kết nào. Gần nhất là hiệu ứng bộ đồ (`tinhDo`, `BO_HAI`, `BO_BON` ở `trangBi.ts`). Mọi thưởng trong trận do nơi gọi tính từ `GameState` rồi truyền vào trận; chỉ số đồ của tướng đi theo `HeroSetup.trangBi` (`ganDo`), `battle.ts` đọc ở `addHero`, `strike`, `damageFighter`, `useSkill`. Test cân bằng bỏ mọi thưởng bằng cách không truyền (`testkit.ts`).
- Lôi đài một kiểu trận: 3 đấu 3, hạ hết là thắng, quá 30 vòng là thua; tầng mốc (`laMoc`) là chỗ khác duy nhất. `LOI_HE` tìm bằng tay, chưa có script.

### Đã chốt (chủ dự án chọn)

1. **Tướng mới làm hai đợt, truyền thuyết trước**: đợt 1 sáu tướng truyền thuyết Văn Lang, về qua tầng Thử tài của Lôi đài; đợt 2 anh hùng đời sau, đi cùng dã ngoại map 11–15.
2. **Ở phó bản, liên kết bật khi bạn liên kết đã thu nạp** (kiểu duyên phận), không phải chọn thêm gì.
3. **Kiểu trận mới xen vào 50 tầng sẵn có.**
4. **Liên kết lên 3 cấp theo số trận thắng.**

### A. Liên kết tướng

**Luật bật**

Mỗi liên kết có danh sách người và số người cần có (mặc định đủ cả).

| Nơi | Điều kiện bật | Hiệu quả |
|---|---|---|
| Lôi đài, dã ngoại (tự chọn đội) | Đủ số người cần cùng trong đội | Chỉ số; từ cấp 3 thêm chiêu phối hợp |
| Phó bản, thử thách, đánh đồn, giữ kinh đô (tướng cố định) | Tướng ra trận thuộc liên kết và đủ số người cần đã về (tính cả tướng ra trận) | Chỉ số |
| Đấu thành, giặc chung, trận đảo | Không bật | Máy chủ đánh lại trận, không biết cấp liên kết; trận đảo không có tướng |

Đội máy ở Lôi đài (bóng tướng) không có liên kết.

**Cấp**: 3 cấp theo điểm thân: cấp 1 từ 0, cấp 2 từ 15, cấp 3 từ 40. Mỗi lần thắng mà liên kết đang bật được +1 thân: phó bản, thử thách, đồn, giữ kinh đô, Lôi đài mỗi trận thắng (kể cả đánh lại); dã ngoại mỗi lần hạ trùm và mỗi 50 quái hạ trên map (treo máy không tính). Thua không mất thân.

**Chỉ số**: mỗi liên kết cộng hai trong sáu chỉ số cho người thuộc liên kết.

| Chỉ số | Cấp 1 | Cấp 2 | Cấp 3 |
|---|---|---|---|
| Máu, Sức đánh, Uy lực kỹ năng | +3% | +5% | +8% |
| Tốc đánh, Giáp, Hồi kỹ năng | +2% | +3% | +5% |

Mỗi tướng tính tối đa 2 liên kết (cấp cao trước); cộng xong vẫn không vượt trần `CHI_SO_TRAN`.

**Chiêu phối hợp từ cấp 3** (chỉ khi các bạn cùng đứng trên sân):
- Lôi đài, **Hợp kích**: một người ra chiêu riêng thì mỗi người còn đứng của liên kết đánh theo một đòn thường ×0,5 vào cùng địch (chiêu đánh cả đội thì vào địch ít máu nhất); mỗi liên kết tối đa một lần mỗi vòng.
- Dã ngoại, **Hô ứng**: một người dùng kỹ năng thì người cùng liên kết còn đứng (chưa ngã) bớt 2 giây hồi kỹ năng.
- Lôi đài: bạn đang choáng thì không đánh theo.

**Mười ba liên kết**

| Đợt | Mã | Tên | Người | Cần | Chỉ số |
|---|---|---|---|---|---|
| 0 | `chiEm` | Chị em họ Trưng | Trưng Trắc, Trưng Nhị | 2 | Máu, Giáp |
| 0 | `coLoa` | Vua tôi Cổ Loa | An Dương Vương, Cao Lỗ | 2 | Uy lực, Sức đánh |
| 0 | `phaAn` | Phá giặc Ân | Lạc tướng, Gióng | 2 | Sức đánh, Tốc đánh |
| 0 | `batTu` | Tứ bất tử | Sơn Tinh, Gióng, Chử Đồng Tử, Mẫu Liễu Hạnh | 2 | Máu, Hồi kỹ năng |
| 0 | `anhThu` | Anh thư nước Việt | Trưng Trắc, Trưng Nhị, Bà Triệu | 3 | Sức đánh, Máu |
| 0 | `haoKiet` | Hào kiệt dựng cờ | Bà Triệu, Triệu Quang Phục, Mai Thúc Loan | 2 | Sức đánh, Hồi kỹ năng |
| 0 | `songNui` | Sông núi nước Nam | Ngô Quyền, Lý Thường Kiệt | 2 | Giáp, Uy lực |
| 1 | `rongTien` | Con Rồng cháu Tiên | Lạc Long Quân, Âu Cơ | 2 | Máu, Hồi kỹ năng |
| 1 | `conLac` | Con Lạc cháu Hồng | Lạc tướng, Lạc Long Quân | 2 | Giáp, Sức đánh |
| 1 | `meNghi` | Mẫu nghi thiên hạ | Âu Cơ, Mẫu Liễu Hạnh | 2 | Uy lực, Hồi kỹ năng |
| 1 | `mongRong` | Móng rồng Dạ Trạch | Chử Đồng Tử, Triệu Quang Phục | 2 | Sức đánh, Tốc đánh |
| 1 | `truYeu` | Trừ yêu diệt quái | Thạch Sanh, An Dương Vương | 2 | Sức đánh, Uy lực |
| 1 | `oHien` | Ở hiền gặp lành | Thạch Sanh, Cô Tấm | 2 | Máu, Tốc đánh |

- Đợt 0 dùng được ngay với 12 tướng hiện có; `batTu` bật với Sơn Tinh và Gióng, Chử Đồng Tử và Liễu Hạnh về thì đủ bốn. Đợt 1 bật khi tướng truyền thuyết về.
- Lạc tướng không đánh trên bãi (không có trong `HERO_KINDS`), còn Lạc Long Quân không ra phó bản. Vì vậy `phaAn` bật ở Lôi đài và ở phó bản (Gióng ra trận, Lạc tướng đã về); `conLac` chỉ bật ở Lôi đài.
- Chủ dự án đổi (khi làm PR 4): Cô Tấm, Mẫu Liễu Hạnh thay Tiên Dung, Lý Ông Trọng, nên Tứ bất tử ghi đủ bốn vị như trong dân gian; bỏ `nhatDa` (Chử Đồng Tử, Tiên Dung) và `khongLo` (Lý Ông Trọng, Gióng), thêm `oHien` và `meNghi`, vẫn mười ba liên kết.

**Chuẩn cân bằng**: như huân công và nữ tướng, chuẩn mọi màn, thử thách và Lôi đài tính không có liên kết. Trận giữ kinh đô trong test (lũ, yêu tinh, quân Triệu) và người chơi mô phỏng chạy qua `updateRaid` nên có liên kết như người chơi thật (vd. Phá Ân khi Gióng đã về). Chặn trên: đội đồ vừa có liên kết cấp 3 vẫn thua bốn tầng mốc 20–50 (`lienKet.test.ts`); tầng 10 không chặn: chủ dự án chọn giữ hệ số 1,54, đội có liên kết cấp 3 qua được (xem Đã làm PR 2). Đội ở đây là đội chuẩn `DOI_THUONG` (`loiChuan.ts`); chương 1 là Lạc tướng, Gióng, Sơn Tinh, vì Lôi đài chỉ mở khi đủ ba tướng. Liên kết là mọi liên kết đội ấy bật được, đều cấp 3.

**Số đo khi làm (PR 1).** Tầng mốc hiện chênh rất mỏng giữa hai chuẩn (ngưỡng thua của đồ vừa, hệ số tầng, ngưỡng thua của đồ tốt):

| Tầng | Đồ vừa | Hệ số tầng | Đồ tốt | Đồ vừa + liên kết cấp 3 (đội chuẩn ba người) |
|---|---|---|---|---|
| 10 | 1,56 | 1,60 | 1,65 | 1,80 (Phá giặc Ân, Tứ bất tử) |
| 20 | 1,49 | 1,57 | 1,66 | 1,57 |
| 30 | 1,67 | 1,72 | 1,78 | 1,67 |
| 40 | 1,37 | 1,44 | 1,51 | 1,40 |
| 50 | 1,26 | 1,46 | 1,69 | 1,26 |

- Ở chương 1, đồ tốt chỉ hơn đồ vừa 4% máu, 4% sức đánh, nên liên kết cấp 3 (tới +8%) mạnh hơn khoảng ấy. Đội chuẩn ba người (có Sơn Tinh) thì liên kết cấp 1 cũng đã qua tầng 10 (1,61 > 1,60).
- Lúc làm PR 1 đội chuẩn chương 1 chỉ có Lạc tướng, Gióng (Phá giặc Ân cấp 3 thua xa, ngưỡng 0,95). PR 2 đổi đội chuẩn có Sơn Tinh như người chơi thật, nên tầng 10 không còn chặn được (xem Đã làm PR 2).
- Tầng 20 sát ngưỡng (1,57 bằng hệ số tầng). Đợt 2 tìm lại hệ số tầng mốc cho trùm hai giai đoạn; khi ấy hệ số tầng mốc phải trên ngưỡng của đồ vừa có liên kết cấp 3.

**Code (PR 1, đã làm)**
- `defs.ts`: `LienKetId`, `LIEN_KET` (người, số người cần, chỉ số), `LIEN_KET_SO` (`moc` 15, 40; `lon`, `nho` mức theo cấp; `toiDa` 2 liên kết; `capPhoi` 3; `quai` 50; `hoUng` 2 giây; `hopKich` ×0,5). `TuongTtId`, `TUONG_TT_IDS` (sáu tướng truyền thuyết, để liên kết đợt 1 khai báo trước), `LkTuong`.
- `lienKet.ts` (mới):
  - bật: `lienKetBat(s, kinds, cheDo)` (`'doi'` đủ người cùng đội, `'duyen'` tướng ra trận và bạn đã về, `daVe`), `lienKetCua`;
  - chỉ số: `phanLk`, `lkTinh` (tối đa 2 liên kết, cấp cao trước), `chiSoLk`, `gopLk` (cộng vào đồ, áp `CHI_SO_TRAN`; không có gì thì trả nguyên đồ), `ganLk`, `ganLienKet` (cộng vào `HeroSetup.trangBi`);
  - cấp, thân: `capLienKet`, `thanCan`, `thanCua`, `ghiThan`, `ghiThanDa` (đếm quái dư ở `quai`), `lienKetNay`;
  - phối hợp: `nhomPhoiHop`, `nhomHoUng`; `coLienKet` cho lời Lạc hầu.
- `tuongTt.ts` (mới): `GameState.truyenThuyet` (`ve`: tướng truyền thuyết đã về), `ttVe`, `isTruyenThuyetState`. Đợt 4 mới có đường về.
- Chỉ số không phải sửa `battle.ts`: `ganLienKet` chỉ gọi ở chỗ dựng trận phía máy khách (`startStage`, `startCamp`, mở trận giữ kinh đô ở `game.ts`, `moMap`, `tranXem` cộng vào `LoiSetup.do`). Không gọi trong `heroesFor`, `tuongChup`, `defenseOf`, `quanDanh`, `setupGiac`, nên Đấu thành, giặc chung và `luat.js` không đổi; `testkit.ts` không gọi nên chuẩn giữ nguyên.
- Liên kết đang bật ghi ở `Battle.lk`, `LoiTran.lk` (để ghi thân lúc thắng).
- Chiêu phối hợp:
  - Lôi đài: `LoiTran.hop` (nhóm, vòng đã đánh theo), `hopKich` sau `dungChieu` ở `ra`, việc `hop` trong `LoiSk`; `render/loiDai.ts` cho người đánh theo lao tới, vệt chém vàng.
  - Dã ngoại: trường tùy chọn `Battle.lien`, `hoUng` sau `useSkill`; không có thì để trống nên trận cũ ra y hệt (`tatDinh.test.ts`).
- Ghi thân ở `finishStage`, `finishCamp`, `finishRaid` (kết quả có `than`), `capNhatDa` (`DaThuong.than`), Lôi đài `thanLoi` (mỗi trận một lần, `LoiTran.daThan`; `xongTran` không đổi).
- Bản lưu: `GameState.lienKet` tùy chọn (`than` mỗi liên kết, `quai` đếm quái dã ngoại), không lên phiên bản lưu; `isLienKetState` sai dạng thì bỏ riêng phần ấy.
- Giao diện (`ui/lienKet.ts`):
  - `lienKetTuongHtml`: mục Liên kết ở thẻ Chi tiết chỉ số của bảng tướng (ảnh bán thân các bạn, người chưa về thì mờ; cấp, thân, chỉ số cộng; dòng "Ở phó bản, giữ kinh đô" ghi tướng này đang được cộng bao nhiêu). Không thêm dòng nguồn "Liên kết" vào từng chỉ số, vì phần cộng tùy trận.
  - `lkHuyHieu`: huy hiệu liên kết đang bật ở chỗ chọn đội dã ngoại, bước xếp đội Lôi đài (dưới hàng chip), bảng xếp quân phó bản.
  - `thanHtml`: dòng "+1 thân" và báo lên cấp ở bảng kết quả trận; dã ngoại báo bằng chữ nổi.
  - Lạc hầu báo một lần khi có liên kết đầu tiên (khóa `lienKet` trong `hinted`).
- Test `lienKet.test.ts`: bật đúng theo nơi, trần 2 liên kết, không vượt trần chỉ số, thắng cộng thân, thua không cộng, đếm quái dã ngoại, lên cấp đúng mốc, Hợp kích nhiều nhất một lần mỗi vòng, Hô ứng bớt đúng 2 giây, Đấu thành không có liên kết, chặn trên ở năm tầng mốc, bản lưu sai trường vẫn tải được.

### B. Kiểu trận Lôi đài xen vào 50 tầng

Tầng thứ i trong 10 tầng của mỗi chương:

| i | Kiểu | Luật |
|---|---|---|
| 1, 2, 4, 7 | Thường | Như nay |
| 3 | **Xa luân chiến** | Đội máy hai đợt, mỗi đợt ba người; đợt 1 ngã hết thì đợt 2 vào. Phe ta giữ nguyên máu, lượt chờ, hiệu ứng |
| 5 | **Hộ giá** | Phe ta có thêm Lạc hầu mang ấn (dáng `makeWorker('lacHau')` sẵn có): không ra lượt, địch nhắm được, ngã là thua. Máy địch nhắm Lạc hầu trước; phe ta che bằng khiêu khích, khiên, hồi máu |
| 6 | **Thiên thời** | Đầu mỗi vòng sân đổi theo chương. Ch1 Trống trận: người ít máu nhất mỗi bên +30% thanh hành động. Ch2 Nước dâng: mọi người mất 4% máu tối đa. Ch3 Đêm yêu tinh: vòng lẻ đòn thường yếu 30%. Ch4 Mưa tên: người nhiều máu nhất mỗi bên mất 5% máu. Ch5 Lửa hiệu: ai đang tăng sức đánh được thêm một lượt |
| 8 | **Tốc chiến** | Phải thắng trong 8 vòng; đội máy ít máu hơn, đánh đau hơn |
| 9 | **Thử tài** | Tướng truyền thuyết thử sức, số người mỗi bên bằng số tướng truyền thuyết (1 đấu 1 hay 2 đấu 2); thắng lần đầu thì tướng ấy về (phần C). Trước PR 4, tầng 9 vẫn là tầng thường |
| 10 | **Đánh trùm** (tầng mốc) | Giữ ba tướng giặc như nay; trùm có hai giai đoạn: dưới 50% máu thì nổi giận, xóa hiệu ứng xấu, +25% sức đánh, thêm chiêu Nộ đánh cả ba |

- **Chuẩn độ khó**: mọi kiểu trừ tầng mốc thì đồ vừa thắng, hệ số tầng = (62 + 3,7 × i)% ngưỡng thua của đồ vừa tính theo luật của chính kiểu ấy; tầng mốc lấy trung bình nhân của ngưỡng đồ tốt với ngưỡng cao hơn trong hai ngưỡng đồ vừa, đồ vừa có liên kết cấp 3 (đồ vừa thua, đồ tốt thắng; tầng 10 xem Đã làm PR 2). Thêm `scripts/tim-loi-he.mjs` để tìm lại `LOI_HE` được.
- **Code**: `KieuTang`, `kieuTang(tang)`, `soNguoi(tang)`; `LoiTran` thêm trường tùy chọn `vong` (giới hạn vòng), `san` (thiên thời); `LoiUnit` thêm `dot`, `npc`, `ngoai`, `trum`, `gian` (trùm đã sang giai đoạn hai). Đợt 2 dựng sẵn từ `taoTran`, đứng ngoài sân tới khi vào, để `id` vẫn bằng chỗ trong mảng. `toiLuot` biết lúc qua vòng mới để áp thiên thời; `ketThuc` xét đợt kế, Lạc hầu ngã, hết vòng; `matMau` xét ngưỡng giai đoạn hai; `LoiSk` thêm `vong`, `den`, `gian`; `tuChon` cho Lạc hầu không ra lượt, máy địch nhắm Lạc hầu trước. `LOI_DAI.doi` giữ là cỡ đội lưu; `isLoiDaiState` thêm kiểm đội Thử tài `doiThu` (PR 4).
- **Giao diện, cảnh**: ô tầng có biểu tượng kiểu ở góc (tầng mốc vẫn vương miện); bảng tầng ghi tên kiểu và một câu luật; dải trên ghi "Đợt 1/2", "Vòng 3/8" hay tên thiên thời; Lạc hầu có thẻ máu, đứng sau hàng ta ở giữa; đợt 2 bước vào từ mép sân; trùm sang giai đoạn hai thì lóe đỏ, to thêm 10%; hiệu ứng thiên thời nhẹ ghép từ `hieuUng.ts`; Tự qua màn dừng ở tầng cần số người khác. Cảnh chụp `loi-dai-xa-luan`, `loi-dai-ho-gia`, `loi-dai-thien-thoi`, `loi-dai-toc`, `loi-dai-trum2`.
- **Test**: mỗi kiểu đúng luật, tất định (`moTran` bằng `tranXem`), chuẩn độ khó cả 50 tầng theo bảng trên.

**Đã làm (PR 2: xa luân chiến, tốc chiến, đánh trùm)**
- Số ở `LOI_KIEU` (`defs.ts`):
  - xa luân chiến ở tầng thứ 3: đợt đầu ba võ sĩ của chương, đợt sau là đội thường của tầng;
  - tốc chiến ở tầng thứ 8: thắng trong 8 vòng, đội máy máu ×0,7, sức đánh ×1,3;
  - trùm là người đứng giữa đội tầng mốc (Đại tướng Ân, Thủy Tinh, Triệu Đà, Trần Bá Tiên, Mã Viện). Máu dưới 50% thì nổi giận một lần: xóa hiệu ứng xấu, sức đánh +25%, thêm chiêu Nộ (`giacNo`: đánh cả ba ×1,2, chờ 3 lượt, dùng được ngay).
- Luật (`loiDai.ts`):
  - `kieuTang`, `KieuTang` (hộ giá, thiên thời, thử tài thêm ở PR 3, 4);
  - `LoiSetup.dot`, `heMau`, `heDanh`, `trum`; `LoiUnit.dot`, `ngoai`, `trum`, `gian`; `LoiTran.vong` (`vongMax`);
  - `soDot`, `dotNay`; người đứng ngoài sân không vào `conSong`, `thuTu`, `toiLuot` (`dungSan`);
  - `ketThuc` cho đợt sau vào sân (việc `den`), `matMau` xét trùm nổi giận (`noiGian`, việc `gian`).
- Chuẩn dùng chung ở `loiChuan.ts` (`DOI_THUONG`, `DO_VUA`, `DO_TOT`, `danhTang`, `nguongThua`, `heDeNghi`). Tìm hệ số bằng `node scripts/tim-loi-he.mjs [tầng | i<số>] [--lk]` (`scripts/timLoiHe.ts`), in bảng và mảng `LOI_HE` để dán.
- Hệ số tìm lại (ngưỡng thua của đồ vừa, đồ tốt, đồ vừa có liên kết cấp 3):

  | Tầng | Kiểu | Cũ | Đồ vừa | Đồ tốt | Liên kết 3 | Mới |
  |---|---|---|---|---|---|---|
  | 3, 13, 23, 33, 43 | Xa luân | 1,93; 0,88; 1,15; 1,32; 1,18 | 1,48; 1,12; 1,61; 1,62; 1,44 | | | 1,08; 0,82; 1,18; 1,18; 1,05 |
  | 8, 18, 28, 38, 48 | Tốc chiến | 1,34; 1,11; 1,29; 1,66; 1,00 | 1,33; 1,16; 1,61; 2,02; 1,22 | | | 1,22; 1,06; 1,47; 1,85; 1,12 |
  | 10 | Trùm | 1,60 | 1,44 | 1,65 | 1,80 | 1,54 |
  | 20 | Trùm | 1,57 | 1,33 | 1,57 | 1,53 | 1,55 |
  | 30 | Trùm | 1,72 | 1,61 | 1,76 | 1,63 | 1,69 |
  | 40 | Trùm | 1,44 | 1,28 | 1,38 | 1,33 | 1,35 |
  | 50 | Trùm | 1,46 | 1,21 | 1,65 | 1,26 | 1,44 |

- Tầng mốc 20–50 lấy trung bình nhân của ngưỡng đồ tốt với ngưỡng cao hơn trong hai ngưỡng đồ vừa, đồ vừa có liên kết cấp 3: đồ vừa thua, đồ vừa có liên kết cấp 3 cũng thua, đồ tốt thắng.
- **Tầng 10: giữ như cũ (chủ dự án chốt).** Đồ vừa có liên kết cấp 3 mạnh hơn đồ tốt (ngưỡng 1,80 so với 1,65), nên không có hệ số nào vừa để đồ tốt thắng vừa để đồ vừa có liên kết cấp 3 thua. Chủ dự án chọn giữ chuẩn cũ (trung bình nhân đồ vừa, đồ tốt: 1,54): đồ tốt thắng, đội đã lên liên kết cấp 3 (40 trận thắng) cũng qua được tầng 10, coi như phần thưởng cho việc luyện liên kết. Không bớt mức cộng liên kết, không làm tầng 10 khó hơn.
- Giao diện:
  - ô tầng có biểu tượng kiểu ở góc (🔁 xa luân, ⏱️ tốc chiến; tầng mốc vẫn vương miện);
  - bảng tầng có khung kiểu và một câu luật (`kieuLuat`), đội giữ đài chia hàng theo đợt, trùm có viền vàng;
  - dải trên ghi tên kiểu, "Đợt 1/2", "⏱️ Vòng 3/8" (đỏ);
  - lúc xếp đội, đợt sau mờ đi, có vạch ngăn;
  - báo "Đợt sau vào sân!", "Nổi giận!" giữa màn hình;
  - thẻ máu người ngoài sân ẩn tới khi vào.
- Cảnh (`render/loiDai.ts`): đợt sau ẩn, hiện ở mép sân rồi bước vào chỗ (`denSan`, có bụi). Trùm nổi giận thì lóe đỏ, sóng đỏ dưới chân, tia đỏ, to thêm 10% (`noiGian`).
- Cảnh chụp: `loi-dai-kieu` (bảng), `loi-dai-xa-luan`, `loi-dai-toc`, `loi-dai-trum2`.

**Đã làm (PR 3: hộ giá, thiên thời)**
- Hộ giá (tầng thứ 5):
  - Lạc hầu (`LoiNpc`, `LoiUnit.npc`) là người thứ tư của đội ta, `taoTran` tự thêm ở tầng hộ giá.
  - Máu bằng 1,6 lần máu trung bình đội ta, giáp 25% (`LOI_KIEU.hoGia`). Thử 0,8 lần, giáp 10% thì hệ số tầng 25, 35, 45 xuống dưới 1, trái chuẩn từ chương 3 đội giữ đài không yếu hơn tướng ta.
  - Ông không ra lượt (`raLuot`), không làm mục tiêu Cờ lệnh, không bắn theo Lệnh bắn. Chiêu cả đội (hồi máu, khiên) tính cả ông.
  - Hiệu ứng trên ông bớt lượt và mất máu dần theo vòng (`dauVong`). Đội máy nhắm ông trước (`nham`), trừ khi có người khiêu khích. Ông ngã là thua.
- Thiên thời (tầng thứ 6): `LoiTran.san` theo chương (`SAN_CHUONG`). Từ vòng 2, đầu mỗi vòng có việc `vong` và sân đổi theo `LOI_KIEU.thienThoi`:
  - Trống trận: thanh hành động +30%;
  - Nước dâng: mất 4% máu tối đa;
  - Đêm yêu tinh: vòng lẻ đòn thường ×0,7, tính ở `don`;
  - Mưa tên: mất 5% máu tối đa;
  - Lửa hiệu: tăng sức đánh thêm 1 lượt.
  `toiLuot` gọi `dauVong` khi qua vòng; ai vừa ngã vì sân thì chọn lại người ra lượt.
- Hệ số tìm lại:

  | Tầng | 5 | 15 | 25 | 35 | 45 | 6 | 16 | 26 | 36 | 46 |
  |---|---|---|---|---|---|---|---|---|---|---|
  | Cũ | 1,18 | 0,97 | 1,10 | 1,26 | 1,34 | 1,23 | 1,02 | 1,35 | 1,38 | 1,49 |
  | Ngưỡng đồ vừa | 1,45 | 1,23 | 1,33 | 1,50 | 1,73 | 1,40 | 1,22 | 1,59 | 1,64 | 1,77 |
  | Mới | 1,17 | 0,99 | 1,07 | 1,21 | 1,39 | 1,18 | 1,03 | 1,34 | 1,38 | 1,49 |

- Giao diện, cảnh:
  - thẻ máu Lạc hầu; dải trên ghi tên thiên thời (`.loi-san`); báo "Vòng 3 · Nước dâng" giữa màn hình; thua vì Lạc hầu ngã thì bảng kết quả ghi rõ;
  - Lạc hầu (`makeWorker('lacHau')`) đứng sau đội ta, chếch về phía trước, để thẻ máu không chồng thẻ người giữa;
  - thiên thời có vòng màu giữa sân; Nước dâng có sóng dưới chân mọi người; Đêm yêu tinh lóe tím; Trống trận có vòng dưới chân người được đẩy lượt; Mưa tên có cột trên người trúng; Lửa hiệu có hạt lửa.
- Cảnh chụp: `loi-dai-ho-gia`, `loi-dai-thien-thoi`.

### C. Tướng mới

**Đợt 1: sáu tướng truyền thuyết, về khi thắng tầng Thử tài lần đầu**

| Tầng | Tướng | Thử tài | Vai | Kỹ năng ở dã ngoại | Hai chiêu ở Lôi đài |
|---|---|---|---|---|---|
| 9 | Thạch Sanh (`thachSanh`) | 1 đấu 1 | Đánh gần, cầm búa | **Đàn thần**: giặc trong 4 ô ngừng đánh 2 giây | Đàn thần (chậm cả ba); Búa diệt chằn tinh (đòn mạnh, gấp đôi vào địch đang choáng hay chậm) |
| 19 | Cô Tấm (`coTam`) | 1 đấu 1 | Đánh xa (chim vàng anh mổ), khống chế | **Chim vàng anh**: đàn chim mổ giặc trong 5 ô quanh nàng, giặc mất máu và đi chậm 3 giây | Chim vàng anh (một địch, mất máu dần); Quả thị (hồi máu, xóa hiệu ứng xấu người ít máu nhất đội ta, kể cả mình) |
| 29 | Chử Đồng Tử (`chuDongTu`) | 1 đấu 1 | Hỗ trợ | **Gậy thần**: hồi nhiều máu cho người ít máu nhất, dựng dậy tướng đã ngã | Gậy thần (dựng dậy người đã ngã với 30% máu, không ai ngã thì hồi người ít máu nhất); Nón thần (khiên cả đội) |
| 39 | Mẫu Liễu Hạnh (`lieuHanh`) | 1 đấu 1 | Đánh xa, phép tiên | **Quạt tiên**: luồng gió từ quạt quét một dải trước mặt, giặc mất máu và bị đẩy lùi | Quạt tiên (đánh cả ba, đẩy lùi thanh hành động); Giáng phúc (tăng sức đánh, hồi chút máu cả đội) |
| 49 | Lạc Long Quân (`lacLongQuan`) và Âu Cơ (`auCo`) | 2 đấu 2 | Lạc Long Quân đánh vùng; Âu Cơ hồi máu | Lạc Long Quân **Diệt Ngư Tinh**: sóng thần dâng thành vòng quanh ông, giặc mất máu và đi chậm, thuyền mất gấp đôi. Âu Cơ **Bọc trăm trứng**: quân ta trong 6 ô hồi 25% máu, gọi 4 nghĩa binh (`nghiaBinh` sẵn có) | Lạc Long Quân: Sóng thần (đánh cả ba, chậm), Khí rồng (tăng sức đánh cả đội). Âu Cơ: Trăm trứng (hồi cả đội), Mẫu nghi (xóa hiệu ứng xấu, khiên một người) |

- **Chủ dự án đổi khi làm PR 4**: Cô Tấm, Mẫu Liễu Hạnh thay Tiên Dung, Lý Ông Trọng; Lạc Long Quân và Âu Cơ cùng thử tài ở tầng 49 (2 đấu 2, trận cuối), các tầng kia 1 đấu 1. Diệt Ngư Tinh đổi từ dải sang vòng quanh ông cho khác Quạt tiên.
- Không thêm loại hiệu ứng trạng thái nào (vẫn tám loại); "dựng dậy" là tác dụng tức thời như "xóa hiệu ứng xấu".
- **Đánh ở đâu**: như tướng dã ngoại, đánh ở dã ngoại và Lôi đài; ở phó bản chỉ góp vào liên kết (đã thu nạp là đủ); không ra Đấu thành.
- **Bản lưu**: `GameState.truyenThuyet` tùy chọn riêng (`ve`: tướng đã về), có `isTruyenThuyetState`. Không để trong `loiDai` (sai dạng thì cả phần bị bỏ, mất tướng), không suy từ tầng đã qua (tầng làm mới mỗi tuần).
- **Thử tài**: đội Thử tài nhớ riêng (`LoiDaiState.doiThu`, `datDoiThu`), lần đầu lấy người đầu đội thường cho đủ n người; người chơi đổi ở bước xếp đội. Chuẩn: người mạnh nhất (tầng 49: hai người mạnh nhất) của đội chuẩn chương ấy mặc đồ vừa thắng ở mức (62 + 3,7 × 9)% ngưỡng thua. Đánh lại trong tuần không có thưởng, như mọi tầng; tướng chỉ về một lần.
- **Mỗi tướng làm đủ như tướng dã ngoại** (danh sách việc theo PR Lý Thường Kiệt): chỉ số, kỹ năng, `SKILLS`, bộ đồ bốn món rơi ở Lôi đài khi tướng đã về (`BO_TT`, `BO_HAI`, `BO_BON`); `HeroKind`, `HERO_KINDS`, `statsOf`, `heroSkills`, `allSkillsOf`, nhánh `useSkill`; `HERO_STATS` ở `trangBi.ts`; `tuongGoc`; `TAM_KY`; `CHIEU_TUONG`; đoạn truyện; dáng có xương ở `heroes.ts` (Lạc Long Quân, Âu Cơ dựng từ `drawLacLongQuan`, `drawAuCo` của tượng Đền Rồng Tiên), kỹ năng ở `battleView.ts`, nặn sẵn, hình tướng, ảnh món, ảnh kỹ năng; `kiemMon` nhận bộ mới nên đóng gói lại `luat.js`. Đầu: Mẫu Liễu Hạnh đội khăn chầu, Cô Tấm vấn khăn mỏ quạ (không đội búp lá như nữ tướng).
- **Đứng ở Đền Rồng Tiên (chủ dự án chọn)**: cả sáu tướng truyền thuyết đứng ở Đền Rồng Tiên, không đứng ở sân Điện; sân Điện giữ nguyên 18 chỗ.
- **Trước khi có Đền Rồng Tiên** (đợt 10 rà soát, C3 🟠 8; chủ dự án chọn ghi rõ, không đổi hình): tướng về từ chương 2 mà đền chỉ có ở Điện 10, chương 5, nên thẻ Trang bị của bảng tướng ghi dưới dòng "Đánh ở dã ngoại và Lôi đài": chưa có đền thì "Ở kinh đô: chờ dựng Đền Rồng Tiên (Điện 10) mới có chỗ đứng chầu", có đền thì "đứng chầu sân Đền Rồng Tiên" (`chauChoDen`, `chauDen` ở `vi.trangBi`); tướng dã ngoại ghi "đứng chầu sân Điện". Ở Lôi đài, tướng không lên đài vẫn đứng chầu hai bên thềm.
  - Hai hàng ba người hai bên lối giữa, trên sân lát đá từ bệ tượng tới bọc trăm trứng. Bên hồ (trái, phía tượng Lạc Long Quân): Lạc Long Quân đứng gần tượng mình nhất, rồi Chử Đồng Tử, Thạch Sanh. Bên núi (phải, phía tượng Âu Cơ): Âu Cơ đứng gần tượng mình nhất, rồi Mẫu Liễu Hạnh, Cô Tấm.
  - Hai tượng giữ nguyên (đền vẫn thờ); Lạc Long Quân, Âu Cơ về thì đứng trước bệ tượng của mình.
  - Thêm ô con `t` vào `DEN_RONG_TIEN_LOT`, né chỗ thầy cúng bên lư hương và người dâng lễ bên bọc trứng; ô con chính xác chọn khi chụp thử ở PR 4 rồi sửa bản vẽ ở `docs/bo-cuc-cong-trinh.md`. `denSlot` ở `denRongTien.ts` như `courtSlot`; World `denSpot` như `courtSpot`, xoay theo hướng đền, đưa vào `syncCourt`. Tướng đứng không cưỡi thú.
  - Chưa dựng đền (đền mở ở chương 5, Điện 10) hay đền đang cất trong kho thì tướng truyền thuyết không đứng ở kinh đô; vẫn có ở bảng tướng, Lôi đài (đứng chầu trên thềm khi không lên đài), dã ngoại. Đền hư thì tướng vẫn đứng.
  - Cảnh chụp `den-rong-tien-tuong` (đủ sáu tướng, nhìn như trong game và nhìn gần, cả khi đền xoay).

**Đã làm (PR 4–8: sáu tướng truyền thuyết, làm chung một lượt)**
- Luật:
  - `TuongTtId`, `TUONG_TT_IDS`, `TT_TANG` (`defs.ts`); tầng thứ 9 mỗi chương là Thử tài (`LOI_KIEU.thuTai`), mỗi bên số người bằng số tướng thử; thắng lần đầu thì tướng về (`GameState.truyenThuyet`, `ttVe` ở `tuongTt.ts`), có đoạn truyện kể một lần.
  - Chỉ số trên bãi (máu, sức đánh, tầm, tốc chạy, nhịp đánh): Thạch Sanh 640, 22, 1,2, 1,9, 1,0; Cô Tấm 540, 16, 3,5, 2,0, 0,9; Chử Đồng Tử 580, 16, 1,2, 1,8, 1,05; Mẫu Liễu Hạnh 560, 18, 4, 1,8, 1,05; Lạc Long Quân 700, 23, 1,6, 1,9, 1,0; Âu Cơ 540, 15, 4, 1,8, 1,1.
  - Kỹ năng dã ngoại (hồi giây; bộ 4 món):
    - Đàn thần 16 giây: giặc trong 4 ô choáng 2 giây (bộ 4 món: 3 giây).
    - Chim vàng anh 14 giây: giặc trong 5 ô mất 70 máu, chậm 3 giây (100, 4 giây).
    - Gậy thần 20 giây: người ít máu nhất hồi 40% máu, tướng, thần thú đã ngã đứng dậy với 30% máu (55%, 45%).
    - Quạt tiên 14 giây: dải dài 6, rộng 3 ô, 100 máu, lùi 2 ô (dài 8, 130 máu).
    - Diệt Ngư Tinh 15 giây: vòng 4,5 ô, 110 máu, chậm 3 giây, thuyền mất gấp đôi (5,5 ô, 140 máu).
    - Bọc trăm trứng 24 giây: quân ta trong 6 ô hồi 25% máu, gọi đủ 4 nghĩa binh (32%, 6 nghĩa binh).
  - Chiêu Lôi đài (`CHIEU`, hệ số sức đánh `he`, chờ lượt `cho`): Đàn thần (cả ba ×0,4, chậm 40% 2 lượt), Búa diệt chằn tinh (×2,1, gấp đôi vào địch đang choáng hay chậm); Chim vàng anh (×1,4, mất máu dần 2 lượt), Quả thị (hồi 30%, xóa hiệu ứng xấu người ít máu nhất); Gậy thần (dựng dậy với 30% máu, không ai ngã thì hồi), Nón thần (cả đội bớt 30% sát thương 2 lượt); Quạt tiên (cả ba ×0,9, đẩy lùi thanh hành động 25%), Giáng phúc (cả đội +25% sức đánh 2 lượt, hồi 8% máu); Sóng thần (cả ba ×1,1, chậm 1 lượt), Khí rồng (cả đội +30% sức đánh 2 lượt); Trăm trứng (hồi cả đội 20%), Mẫu nghi (xóa hiệu ứng xấu, một đồng đội bớt 50% sát thương 2 lượt; không nhắm Lạc hầu).
  - Bộ đồ (`BO_TT`; rơi ở Lôi đài từ tầng Thử tài của tướng ấy trở lên, khi tướng đã về; máy chủ nhận từ chương của tầng thử, `BO_TT_CHUONG`): hai món +10% sức đánh (Thạch Sanh), +8% tốc đánh (Cô Tấm), +8% hồi kỹ năng (Chử Đồng Tử), +10% uy lực (Liễu Hạnh), +8% giáp (Lạc Long Quân), +10% máu (Âu Cơ); bốn món như dòng ngoặc ở trên. Tên món: Búa thần, Áo da chằn tinh, Cung tên vàng, Đàn thần; Cành xoan đào, Áo tứ thân, Giỏ bống, Quả thị; Gậy thần, Áo lụa Tự Nhiên, Nón thần, Ngọc Nhất Dạ; Quạt tiên, Áo đỏ Thượng Thiên, Khăn chầu, Chén ngọc; Kiếm Long Quân, Giáp vảy rồng, Áo choàng sóng biển, Ngọc Long Cung; Lông chim tiên, Yếm hoa tiên, Áo choàng lông chim, Bọc trăm trứng.
  - Hệ số tầng Thử tài (`LOI_HE`): tầng 9 0,98; 19 1,34; 29 2,14; 39 1,90; 49 1,53.
- Hình (`render/heroes.ts`, `makeTuongTt`, `laTuongTtHinh`):
  - Thạch Sanh: áo da chằn tinh, khăn đỏ có vành, cung vàng sau lưng, búa vác vai khi đứng; đàn thần chỉ hiện lúc dùng kỹ năng.
  - Cô Tấm: áo tứ thân, yếm đỏ, khăn mỏ quạ, giỏ bống sau lưng, chim vàng anh trên vai, cầm cành xoan đào; đánh thường bắn hạt sáng vàng (Liễu Hạnh, Âu Cơ cũng bắn hạt sáng theo màu).
  - Chử Đồng Tử: áo lụa xanh, nón lá, chống gậy thần.
  - Mẫu Liễu Hạnh: áo đỏ Thượng Thiên, khăn chầu đỏ viền vàng, quạt tiên.
  - Lạc Long Quân, Âu Cơ: dựng từ `drawLacLongQuan`, `drawAuCo` của tượng (nhận `ThayDo`); Âu Cơ ra trận thêm yếm hoa tiên và cầm lông chim tiên. Lạc Long Quân đội miện lá `mienLlq` (xem mục Phong cách: Miện lá), tượng ở đền đội cùng miện.
  - Hiệu ứng kỹ năng ở `battleView.ts` ghép từ `hieuUng.ts`; 24 món ở `doTuong.ts`; ảnh 12 chiêu vẽ bằng Meshy ở `public/anh-ky-nang/`.
- Đền Rồng Tiên: ô con `t` trong `DEN_RONG_TIEN_LOT`, `denSlot`, cỡ người ở sân đền `DEN_TUONG_CO` 0,6 (`denRongTien.ts`); World `denSpot` trong `syncCourt`.
- Cảnh chụp: `den-rong-tien-tuong` (nhìn gần), `den-rong-tien-xoay` (đền xoay một nấc, nhìn như trong game), `loi-dai-thu-tai`, `loi-dai-thu-tai-tran`, `loi-dai-tt`; nhóm `node scripts/chup-nhan-vat.mjs tuongTt`. Test: `tuongTt.test.ts`.

**Đợt 2: anh hùng đời sau** (chỉ phác, làm kế hoạch riêng khi xong đợt 1): đi cùng dã ngoại map 11–15 như map 6–10 (mỗi map quái, trùm, một tướng về khi hạ trùm lần đầu; `DA_MAP_CUOI` dời ra map 15). Ứng viên: Trần Hưng Đạo (Bạch Đằng 1288, trùm Ô Mã Nhi), Yết Kiêu, Lê Lợi (Chi Lăng, trùm Liễu Thăng), Nguyễn Trãi, Quang Trung (Ngọc Hồi, trùm Tôn Sĩ Nghị), Bùi Thị Xuân. Liên kết dự kiến: Bạch Đằng giang (Ngô Quyền, Trần Hưng Đạo), Bình Ngô (Lê Lợi, Nguyễn Trãi), Tây Sơn (Quang Trung, Bùi Thị Xuân).

### Thứ tự làm

1. **PR 0**: mục kế hoạch này (PR nháp, chờ duyệt).
2. **PR 1**: liên kết đợt 0 (luật, giao diện, test).
3. **PR 2**: xa luân chiến, tốc chiến, trùm hai giai đoạn (tầng i = 3, 8, 10), `LOI_HE` tìm lại cho các tầng ấy, script tìm hệ số.
4. **PR 3**: hộ giá, thiên thời (tầng i = 5, 6).
5. **PR 4**: phần chung tướng truyền thuyết (tầng Thử tài, cỡ đội theo tầng, `truyenThuyet`, sáu chỗ đứng ở Đền Rồng Tiên) và trọn Thạch Sanh, liên kết `truYeu`.
6. **PR 5**: Cô Tấm, liên kết `oHien`.
7. **PR 6**: Chử Đồng Tử, liên kết `mongRong`; `batTu` thêm người.
8. **PR 7**: Mẫu Liễu Hạnh, liên kết `meNghi`; `batTu` đủ bốn người.
9. **PR 8**: Lạc Long Quân và Âu Cơ (tầng 49 hai đấu hai), liên kết `rongTien`, `conLac`.
10. Kế hoạch đợt 2.

Mỗi PR chơi được, có test, chụp kiểm tra; đổi luật thì sửa mục này (ghi số cuối) và `CLAUDE.md`.

## Kế hoạch: đổi sang Việt Nam tương lai (chủ dự án đã duyệt, đang làm)

Chủ dự án quyết định (11/12/2026): truyện dựa trên lịch sử thật có thể gặp vấn đề pháp lý, nên đổi cả game sang **khoa học viễn tưởng, bối cảnh Việt Nam năm 2350**; tên truyện, tên nhân vật do Claude đặt. Bản đầy đủ (bảng đổi mọi tướng, quân, giặc, công trình theo mã, truyện năm chương, thứ tự làm): `docs/de-xuat/vien-tuong.md`. Khi bản ấy và mục này lệch nhau thì mục này đúng.

- Tên game mới **Đất Việt 2350**. Thế giới: hai trăm năm sau **Đại Thủy** (nước biển dâng, bão từ làm sập mạng lưới), người chơi là **Trạm trưởng** dựng thành phố mới ở ngã ba sông Thao, sông Đà; Lạc hầu thành trí tuệ nhân tạo **Sao Mai**.
- **Ranh giới**: dùng địa lý thật (sông, biển, 34 tỉnh giữ đúng hình, Hoàng Sa, Trường Sa giữ tên), văn hóa sống (Tết, bánh chưng, nhà sàn, hoa văn trống đồng làm họa tiết). Không dùng người có thật, nhân vật lịch sử, truyền thuyết được thờ, nước thật làm phe giặc, cơ quan nhà nước thật, sự kiện lịch sử kể lại trá hình. Kẻ thù: hải tặc Quạ Đen, quái đột biến, sinh vật bão từ, tập đoàn Hắc Diệu, Quân đoàn máy Vô Cực.
- **Giữ luật chơi, số cân bằng, mã định danh** trong code, bản lưu, máy chủ; chỉ đổi chữ hiển thị và hình. Bản lưu cũ chơi tiếp, test cân bằng giữ nguyên.
- Phong cách **"Đông Sơn tương lai"**: giữ tô hoạt hình, viền mực, người chibi; mái cong hình thuyền bằng kim loại, hoa văn trống đồng phát sáng.
- **Ba kiểu công trình theo công dụng** (chủ dự án chọn sau khi xem ba mẫu thử ở PR #184): **Pháo đài công nghiệp** (bê tông, thép tán đinh, vạch cảnh báo vàng đen, khe bắn, đèn pha) cho công trình quân sự: doanh trại, bốn nơi ở binh chủng, chòi canh, lầu nỏ, lũy, thành, cổng, đồn; **Phố neon** (khối hộp chồng lệch, cửa kính sáng, biển đèn hồng tím, máy lạnh, dây điện) cho dân sinh, buôn bán, sản xuất: nhà ở, kho, bến, chợ, xưởng, lò rèn, nhà thợ hồ; **Xanh sinh thái** (trụ trắng bo tròn, vòm kính, mái cỏ, dây leo, tua-bin gió nhỏ) cho nông nghiệp, chữa bệnh, thờ tự: ruộng, vườn, chuồng, làng chài, nhà thuốc, các đền, Hồ Kim Quy. Tháp chỉ huy (Điện) trộn cả ba: chân pháo đài, thân neon, đỉnh vườn kính. Mỗi công trình vẽ một bộ; sau này có thể thêm chi tiết đổi theo cấp Tháp chỉ huy. Không cho người chơi tự chọn kiểu (gấp ba công vẽ).
- Thứ tự: chữ trước (rủi ro nằm ở tên), rồi cảnh chung, công trình, nhân vật, hiệu ứng, dọn; chừng 23–27 PR. Trong lúc đổi, các mục khác của tài liệu này vẫn tả game cũ; giai đoạn dọn sửa lại cả tài liệu.
- Tiến độ (12/12/2026):
  - Đã gộp: giai đoạn 1 chữ (#180; chữ hiển thị không còn tên người thật, nhân vật lịch sử, truyền thuyết được thờ), 2 cảnh chung, 3 công trình (#185–#193), 4a dân (#194).
  - PR chờ gộp theo chuỗi: #190 → #191 → #192 → #193 (công trình); #195 → #196 → #197 → #198 → #199 → #200 → #201 (quân ta, giặc theo phe, trùm, quái đột biến, tướng truyện, tướng Thám hiểm, anh hùng mô phỏng, bạn đồng hành, hiệu ứng).
  - Quyết định thêm của chủ dự án: bốn đền cũ thành bốn đài, mỗi đài một phong cách riêng và tượng chính là tướng liên quan (Bé Sắt, Vũ Sơn, Vân Phong, Lãm); Đài Song sinh có tượng Lam Hoa, Lam Nguyệt; Tháp chỉ huy không có người ngồi, không ghế khi bệ trống.
  - Miện lá của mọi tướng thành vây kim loại có dải sáng (`mien` ở `nanDo.ts`); voi trận thành cỗ máy bốn chân (`drawCoMay` ở `beasts.ts`).
  - Còn lại: vẽ lại bằng AI các ảnh chiêu (`public/anh-ky-nang/`) và ảnh khung (`public/anh-khung/`) theo chủ đề mới (tốn tín dụng Meshy, chờ chủ dự án đồng ý); sửa các mục khác của tài liệu này và `CLAUDE.md` (hiện còn tả bằng tên cũ, vì tên cũ vẫn là mã trong code).

## Lời dân trò chuyện (chủ dự án chọn, đã làm)

Chủ dự án muốn dân trong kinh đô (nông dân, thợ rèn…) có lời thoại ngắn kiểu chuyện trò thường ngày. Chỉ để nhìn: không luật nào đọc tới, bản lưu không đổi, máy chủ Đấu thành không đổi. Bong bóng là chữ trên lớp giao diện, không thêm hình 3D.

### Đã chốt (chủ dự án chọn)

1. **Tự hiện, có đối đáp**: cứ chừng 7–13 giây một người dân trong khung nhìn nói một câu trong bong bóng trên đầu; hay có người cùng chỗ (hoặc đứng gần) đáp lại một câu. Chạm vào người dân thì người ấy nói ngay. Phương án bỏ: chỉ nói khi chạm; tự hiện mà mỗi lần một câu lẻ.
2. **Theo nghề và hoàn cảnh**: mỗi nghề một bộ câu, thêm câu theo lúc (sáng sớm, chiều tà, đêm, Hội Tết, giặc Ân, Triệu, Hán sắp tới, mùa lũ, đêm yêu tinh, thiếu gạo, vừa thắng hay vừa thua trận) và theo chương truyện. Giọng mộc mạc, có chút hài, xen tục ngữ, ca dao quen. Phương án bỏ: chỉ theo nghề.

### Lời (`src/text/loiDan.ts`)

- Mười hai nhóm người nói: nông dân, thương nhân bến, thợ đá, thợ rèn, người giữ kho, phụ nữ, Lạc hầu, lính gác, thợ mộc (cả thợ xẻ), ngư dân, nhà thuốc (lang y, người hái thuốc), thợ xây (thợ trên giàn giáo, nhà thợ hồ). Mỗi nhóm 7–14 mục; mười bảy hoàn cảnh, mỗi hoàn cảnh 4–8 mục; tổng chừng 190 câu.
- Mỗi mục là câu lẻ hay đối đáp hai câu. Mục có thể ghi chỗ đứng (`o`: phụ nữ ở bếp nói chuyện nồi bánh, nông dân ở chuồng lợn nói chuyện lợn), nhóm nói (`nghe`: chỉ thợ rèn nói "khuya rồi mà lò vẫn đỏ lửa"), nhóm đáp (`ban`: Lạc hầu nói, lính gác đáp), đoạn truyện (`sau`, `truoc`): dân không kể trước truyện, chưa xem đoạn Gióng vươn vai thì chỉ đồn có cậu bé lên ba chưa biết nói, và loại giặc (`foe`): câu về thuyền giặc chỉ nói khi đúng giặc đi thuyền đang tới (thủy binh Triệu, thủy quân Hán).
- Câu nhắc chuyện trong truyện mốc theo đoạn kể chuyện ấy: Thủy Tinh dâng nước sau `ruocDau` (lũ chỉ tới từ khi Sơn Tinh rước dâu), nỏ thần sau `noThan`, thành Cổ Loa sau `cotDa`, Hai Bà, Tô Định sau `meLinh`; câu đáp "bệ hạ sai sứ giả" không nói trước đoạn sứ giả.
- Câu tối đa 64 ký tự cho vừa bong bóng hai dòng; không từ hiện đại, tiền là vỏ ốc, người chơi là "bệ hạ".

### Chọn lời (`src/game/loiDan.ts`)

- Hoàn cảnh đang có (`hoanCanh`): buổi theo đồng hồ chơi (chỉ khi cài đặt Ngày đêm bật), Tết đang mở, giặc đang báo trước (theo loại giặc; lũ và yêu tinh riêng), thiếu gạo, vừa đánh xong (2 phút đồng hồ chơi, giao diện nhớ, không lưu), chương đang chơi.
- Hoàn cảnh gấp (giặc, lũ, yêu tinh, đói) có thì 70% lời nói về nó, 30% lời theo nghề (không xen lời hoàn cảnh thường, lời chương). Không có hoàn cảnh gấp thì hoàn cảnh thường (buổi, Tết, vừa đánh xong) 40%; phần còn lại thì lời chương 20% (tức 12% tất cả), lời theo nghề 48%. Nhóm được chọn hết câu hợp thì lấy nhóm khác.
- Vừa đánh xong (`xemTran`): mỗi khung xét chính đối tượng state, số đợt, số đợt giữ được và đồng hồ chơi lúc thấy trận đang đánh lần cuối. Chỉ báo vừa thắng (số đợt giữ được tăng) hay vừa thua khi đủ ba điều:
  - cùng state;
  - đã thấy trận đang đánh;
  - số đợt tăng mà đồng hồ chơi mới trôi không quá 2 giây (`LOI_DAN.tranKe`) kể từ lần cuối thấy trận.
- Không tính các trường hợp:
  - tải bản lưu, nhập mã, chơi lại (state mới);
  - trận lúc vắng;
  - quay lại sau khi ẩn thẻ trình duyệt (đồng hồ nhảy). Ẩn quá 5 giây thì `applyOffline` chạy, trận đứng lại; ẩn dưới 5 giây thì trận có thể xong trong lúc đuổi kịp.
- Có người đáp thì 65% là đối đáp. Lời theo nghề thì người đáp phải cùng nghề (trừ mục ghi `ban`); lời hoàn cảnh thì ai đáp cũng được. Không nói lại 16 câu vừa nói.

### Bong bóng (`src/ui/loiDan.ts`, `World.danThay`, `danDiem`, `danKhuat`)

- Chọn người nói trong số dân đang thấy (người đứng ở công trình, thợ trên giàn giáo, người đi gánh), nghiêng về người gần giữa màn hình; người bị công trình che mất thân (mái Điện, mái nhà trước) thì không nói, kẻo bong bóng chỉ vào mái nhà.
- Xét bị che (`danKhuat`): một tia từ camera dừng ở ngực người ấy. Tia bỏ qua:
  - mảnh đang ẩn, người dân, viền mực;
  - công trình mà khối cầu bao (`cauBao`) không cắt đoạn tia.
- Khối cầu bao nhớ nửa giây, vừa một lượt dò, để phần đang chuyển động, đang lớn (thuyền chèo quanh bến, Rùa Vàng, giàn giáo) không ra ngoài khối cầu đã nhớ. InstancedMesh, BatchedMesh tính mọi bản.
- Số đo ở kinh đô Điện 10 trên máy cloud:
  - chừng 0,5 ms mỗi tia (bản đầu 1,1 ms), nhìn gần đền lớn tới 0,9 ms;
  - tính lại khối cầu bao cả kinh đô 0,04 ms (lần đầu 1,1 ms).
- Vì vậy mỗi khung chỉ bắn một tia (`buocDo`): bốc người nói (tối đa 4 lần), rồi mỗi khung xét một người đáp (tối đa 4 người). Khung chốt xét lại người nói (người đi gánh có thể vừa khuất sau mái nhà) rồi mới nói. Cuộc trò chuyện chỉ chậm vài khung.
- Chạm người dân thì xét luôn trong một lần.
- Người đáp: người khác cùng công trình (cùng nghề trước), không thì người gần nhất trong 110 điểm ảnh.
- Câu đầu hiện 2,6–5 giây theo độ dài; câu đáp hiện trước lúc câu đầu tắt 0,2 giây, câu đầu còn thêm 1 giây. Hai bóng chồng nhau thì bóng sau dịch ngang (đuôi vẫn chỉ tới người nói) hay xếp lên trên; hết chỗ thì bóng trước tắt luôn.
- Giấy kem viền đồng, chữ mực nâu, đuôi nhọn chỉ xuống người nói, hiện, tắt mờ dần.
- Chạm người dân: chọn câu trước, có câu mới cắt cuộc đang nói; đang phải im thì chạm không làm gì.
- Im (ẩn hết bong bóng) khi: cài đặt tắt; đang xem bãi chiến, dã ngoại, lôi đài, xem lại trận đảo; Đấu thành; trận giữ kinh đô đang đánh; thu nhỏ dưới 0,4 (dân quá nhỏ); mở bảng, ô bật lên, đang đặt công trình (cùng điều kiện như vòng nút); giao diện che kín cảnh.
- Cài đặt **Lời dân** Bật/Tắt, lưu từng máy, mặc định bật.
- Chụp: cảnh `loi-dan` (hai thợ rèn đối đáp), `loi-dan-dem` (nông dân nói chuyện đêm trăng); `window.__debug.loiDan(mã công trình, mã câu)` cho người ở đó nói ngay (hai câu cùng hiện, đứng lâu), `loiDanNgay()` cho cuộc sau bắt đầu ngay theo đúng nhịp, `danThay()` kể dân đang thấy.

## Nhịp chơi và lưu game

- Nhịp chơi lai: mỗi lần mở game là một phiên ra quyết định ngắn.
- Khi tắt máy, kinh đô sản xuất với **50% tốc độ**, cộng dồn tối đa **8 giờ**. Giặc chờ đến khi người chơi mở game mới tấn công.
- Game không dùng năm. Nhịp ở kinh đô do các đợt giặc, mùa lũ, Hội Tết tạo nên theo đồng hồ chơi; kinh đô có ngày đêm 12 phút chơi một vòng, chỉ để nhìn, không đổi luật (xem mục Ngày đêm). Lôi đài làm mới theo tuần, bản đồ Việt Nam có giặc chung, Trừ yêu theo tuần và kỳ thi đua 4 tuần, đều theo giờ thật. Mọi đồng hồ đang chạy xem ở thẻ Lịch của Sổ Lạc hầu (xem mục Lạc hầu và bản lưu: Lịch).
- Tự lưu sau mọi thao tác vào `localStorage`. Có nút **Xuất mã lưu** và **Nhập mã lưu** để sao lưu hoặc chuyển máy.

## Hướng dẫn của Lạc hầu

6 bước: xây lũy tre → đặt ruộng → phân công dân → nâng Điện Vua Hùng → luyện quân → đánh màn 1 và giữ kinh đô qua đợt giặc đầu tiên.

Đã làm (lát cắt 3b), 20 nhiệm vụ:
1. lũy tre → ruộng → bến → Điện cấp 2 → nhà sàn;
2. bãi đất đá có 2 người làm → kho thóc → lò rèn → Điện cấp 3;
3. doanh trại → luyện 5 lính (dựng trại giáo trước) → **đánh màn 1** → chòi canh → đánh lui đợt giặc đầu tiên → **qua màn 4**;
4. **góp đủ 5 mốc gạo nuôi Gióng** → **rèn đủ 3 món đồ sắt** → **qua màn 6** → **phá giặc ở núi Trâu (màn 8)** → **dựng Đền Phù Đổng**.

## Thứ tự làm

1. **Lát cắt 1** (đã làm): kinh đô 3D với Điện Vua Hùng, ruộng lúa, bến chợ thuyền, lũy tre. Đặt công trình trên lưới, nâng cấp, sản xuất, mở rộng đất, tính phần vắng mặt, lưu và xuất/nhập mã lưu, âm thanh, bốn nhiệm vụ đầu của Lạc hầu (lũy tre → ruộng → bến → nâng Điện). Lát cắt này chỉ dùng gạo và vỏ ốc.
2. **Lát cắt 2a** (đã làm): dân làng và phân công, nhà sàn, bãi đất đá, lò rèn, kho thóc, thành đất, thuyền buôn, thiếu gạo, nâng bản lưu cũ.
   **Lát cắt 2b** (đã làm): doanh trại và quân đội, chòi canh, bẫy chông, giữ kinh đô trước giặc Ân, hư hỏng và sửa chữa.
   **Sửa sau chơi thử 2b** (đã làm):
   - lính tách khỏi dân, giáo binh không cần sắt;
   - mỗi công trình một dáng riêng, mỗi cấp đổi hẳn dáng;
   - dân ăn mặc theo nghề.
3. **Lát cắt 3a** (đã làm): phó bản màn 1–4, bãi chiến riêng, xếp quân theo hàng, Lạc tướng đánh Trống trận, phó tướng Ân.
   **Lát cắt 3b** (đã làm): Thánh Gióng (góp gạo, rèn đồ, hai kỹ năng, kiệt sức), màn 5–8, đại tướng Ân, cốt truyện, kết chương, Đền Phù Đổng.
4. **Chương 2** (đã làm): độ cao ô đất, đắp đất, đắp nền, đê và kè đá, mùa lũ kèm thủy quái, lễ vật thách cưới, Sơn Tinh ra trận với Bốc đồi và Dời non, phó bản màn 9–16 với thuồng luồng và Thủy Tinh, cốt truyện, kết chương, Đền Tản Viên.
5. **Chương 3** (đã làm): thành Cổ Loa và số vòng thành, đêm yêu tinh phá thành, quân Triệu Đà xen với mùa lũ, An Dương Vương cầm nỏ ra trận với Nỏ thần và Rùa Vàng, phó bản màn 17–24 với gà trắng nghìn năm và Triệu Đà, cốt truyện, kết chương, Đền Cổ Loa.
6. **Sửa sau chơi thử chương 3** (đã làm): chuẩn cân bằng mới cho màn 9–24, báo tướng kiệt sức và Đền Phù Đổng hư trước khi xuất quân.
7. **Cấp 6–7 và rèn binh khí** (đã làm, xem mục Kế hoạch): Điện và 7 loại công trình lên cấp 6, 7, đất 25×25 rồi 26×26 (kinh đô lớn: 40×40), rèn binh khí hai bậc ở lò rèn, bản lưu phiên bản 8.
8. **Hội Tết bánh chưng bánh giầy** (đã làm, xem mục PR 3): truyện Lang Liêu, ruộng nếp, vườn đậu lá dong, chuồng lợn, bếp gói bánh (3 cấp mỗi loại), Tết 20 phút một lần, phúc lành Đất và Trời, cảnh Tết trước Điện, bản lưu phiên bản 9.
9. **Sửa sau chơi thử Hội Tết**: Thủy Tinh có hai phép, Dời non vẽ rõ hơn, xoay cảnh 4 hướng, dời công trình, mẫu kinh đô mỗi chương.
10. **Chương 4: Mị Châu, Trọng Thủy** (đã làm cả 4 PR; xem Kế hoạch chương 4): Điện và 7 loại công trình lên cấp 8, lầu nỏ, ụ nỏ trên thành, lính nỏ, thủy binh Triệu đi thuyền, Cao Lỗ, phó bản màn 25–32, Đền Cuông, màn hình Hết truyện, thử thách phó bản và huân công.
11. **Doanh trại và nơi ở riêng** (đã làm, xem mục cùng tên): doanh trại là nơi tướng ở và điều binh; trại giáo, trại cung, chuồng voi để luyện từng binh chủng; tướng ra trận từ doanh trại.
    **Nhiều doanh trại** (đã làm, xem mục Nhiều doanh trại, tướng chỉ huy, bố trí giữ kinh đô): mỗi tướng chỉ huy một doanh trại, tới 152 chỗ quân; phó bản mang tối đa 38 chỗ; người chơi tự bố trí lính giữ kinh đô ở từng trại. Bản lưu 26 thay bằng một doanh trại lớn (mục 19).
12. **Kinh đô lớn, công trình to, mở đất bằng khoảnh** (đã duyệt, đã làm cả 4 PR; xem mục Kế hoạch cùng tên): công trình to hơn một ô mỗi chiều, lưới 55×55 (PR 1), khoảnh 5×5 tự chọn (PR 2; sau bỏ lượt, phát thoải mái, giá tăng từng nấc), viền cỏ, trang trí ô trống (PR 3), cây đá mọc (PR 4, bản lưu v17).
    **Vẽ lại công trình trên móng** (đã làm; xem mục cùng tên): mười bốn loại vẽ lại trên trọn móng; ba đền và ruộng nếp chủ dự án vẽ lại dáng, vẫn phóng theo móng.
13. **Đường đi và đồ trang trí** (đã làm, xem mục cùng tên): bốn loại đường, bảy món trang trí, ba thẻ chọn trong bảng Xây dựng, thẻ Dọn trang trí.
14. **Cổng thành, xưởng mộc, làng chài** (chủ dự án đã duyệt, đã làm; xem mục Kế hoạch cùng tên): gỗ là tài nguyên thứ năm, cá đỡ gạo ăn, cổng hút giặc trong vòng tường. Ba PR: gỗ và xưởng mộc, làng chài, cổng thành.
15. **Vùng đất bên kia sông** (chủ dự án đã duyệt, đã làm cả 5 PR, bản lưu v18; xem mục Kế hoạch cùng tên): lưới qua sông, cầu ba cấp, sương mù và trinh sát, đồn giặc bốn bậc theo chương (đợt 9 rà soát thêm đồn quân Hán bậc 5 ở chương 5), dẹp đồn chiếm vùng, đặc sản đất, bản làng, của chôn, giặc tới từ hai bờ và đồn biên.
16. **Điện cấp 9, 10** (đã duyệt, đã làm cả 3 PR: luật, hình, binh khí bậc 3 và lầu nỏ lên cấp; xem Kế hoạch cùng tên).
    **Hồ Kim Quy** (chủ dự án yêu cầu, đã làm; xem mục cùng tên): hồ 8×8 mở khi Rùa Vàng hiện lên, tường thành thêm 30% máu.
    **Điện Vua Hùng 10×10** (chủ dự án yêu cầu, đã làm; xem mục cùng tên): dời, xoay được; sân chầu có Vua Hùng ngồi ngai vàng, 14 chỗ tướng đứng chầu; bản lưu v20.
17. **Chương 5: Hai Bà Trưng** (chủ dự án đã duyệt, đã làm cả bốn PR; xem Kế hoạch chương 5): mỗi bà cưỡi một voi ra trận với Voi xung trận và Hiệu triệu gọi nghĩa binh, quân Hán và lâu thuyền đánh kinh đô, phó bản màn 33–40 với Tô Định và Mã Viện, Đền Hát Môn, nữ tướng, thử thách màn 33–40.
18. **Phù sa: cống đê** (chủ dự án chọn, đã làm; xem mục cùng tên): mở cống cho lũ vào ruộng, ruộng được bồi phù sa làm ra thêm 40% tới hết mùa lũ sau; nước vào qua cống vẫn làm hư nhà cửa.
19. **Một doanh trại lớn** (chủ dự án đã duyệt, đã làm cả ba PR: luật và bản lưu 26, hình doanh trại, hình bốn nơi ở; xem mục Kế hoạch cùng tên): doanh trại còn một trại 8×8 có tường bao, lầu cổng, sân tập có lính tập; mỗi tướng một doanh trong trại; quân ra trận từ cổng gần giặc; bốn nơi ở vẽ lại 4×4.
20. **Đền Rồng Tiên** (chủ dự án yêu cầu, đã làm; xem mục cùng tên): đền 8×8 thờ Lạc Long Quân và Âu Cơ, mở ở Điện 10; của từ nước, từ núi làm ra thêm 20%; nhiệm vụ 62.
21. **Ngày đêm** (chủ dự án chọn, đã làm; xem mục cùng tên): kinh đô có ngày, chiều tà, đêm, rạng đông, 12 phút chơi một vòng, chỉ để nhìn. PR 1 trời và cài đặt, PR 2 đèn đuốc, đèn thuyền, đom đóm.
22. **Đấu thành** (chủ dự án đã duyệt; đã làm PR 1–6: trận tất định, luật, đánh thử ngoài mạng, server, nối mạng; xem lại trận, bảng xếp hạng, gắn Google và lưu mây; xem Kế hoạch cùng tên): đánh thành người chơi khác, cướp của, server Supabase miễn phí.
23. **Dân gánh hàng về kho** (chủ dự án chọn, đã làm PR 1, 2; xem mục cùng tên): công trình xa nơi nhận làm ra ít hơn, thấp nhất 50%; đường đi cho dân đi nhanh gấp đôi. PR 1 luật, PR 2 dân gánh trên đường, PR 3 tới nơi sản xuất.
24. **Trang bị rơi ngẫu nhiên và sáu chỉ số tướng** (chủ dự án đã duyệt; xem Kế hoạch cùng tên): đồ rơi ở phó bản, thử thách, đồn, giữ kinh đô; mỗi tướng một bộ mang tên truyền thuyết, ai mặc cũng được, hiệu ứng bộ khi đúng tướng mặc; sáu chỉ số và Lực chiến; cường hóa bằng tài nguyên, phân giải ra sắt; bảng tướng kiểu túi đồ game nhập vai (hình tướng mặc đồ, ảnh món vẽ sẵn), mặc đủ bộ mình thì vũ khí ánh lên; Đấu thành tính đồ (máy chủ kiểm món, tự tính chỉ số). PR 1 luật và bảng, PR 2 Đấu thành, PR 3 hình (đã làm cả ba, cùng PR #100).
25. **Điện 10 điều quân ra đóng đảo** (chủ dự án đã duyệt; đã làm PR 1–3: luật, giao diện, hình đồn đảo và thuyền chiến, giặc đánh đảo; xem Kế hoạch cùng tên): thuyền chiến đóng ở bến thuyền khơi cấp 3 chở quân ra đồn Hoàng Sa, đồn Trường Sa; đảo có quân giữ thì ngư trường làm ra thêm, báo sớm và chặn đánh thủy quân Hán; giặc Hán đánh đảo, quân đảo tự đánh, xem lại được.
26. **Dã ngoại** (chủ dự án yêu cầu, đã làm; xem Kế hoạch cùng tên): mười map (map 6 Núi Nưa, map 7 Đầm Dạ Trạch, map 8 Núi Vệ, map 9 Bạch Đằng, map 10 sông Như Nguyệt thêm sau) mở kiểu Võ Lâm 2 nối nhau bằng cổng mở theo cấp, mỗi map năm khu quái phân theo cấp và một boss tự đánh; chạm để đi, nút Tự đánh; tự chọn tối đa 3 tướng, chỉ tướng đi; cấp chung cho mọi tướng chỉ có tác dụng trong dã ngoại; treo máy tối đa 8 giờ, không khóa tướng.
27. **Nhà thuốc nam** (chủ dự án đã duyệt, đã làm; xem Kế hoạch cùng tên): cứu một phần lính ngã sau mỗi trận, chữa dần theo giờ; hai người đi hái thuốc.
28. **Bản đồ Việt Nam** (chủ dự án đã duyệt, đã làm PR 1: bản đồ 2D, chọn tỉnh, chọn chức; PR 2: máy chủ điểm tỉnh, góp của, bảng thi đua; PR 3: giặc chung; xem Kế hoạch cùng tên): 34 tỉnh ghép thành nước, mỗi người chơi chọn tỉnh và giữ một chức Bồ chính, cùng chống giặc chung, thi đua theo mùa, đưa các tỉnh phía Nam về bằng kết giao.
29. **Liên kết tướng, kiểu trận Lôi đài, tướng truyền thuyết** (chủ dự án yêu cầu và chọn hướng; đề xuất chi tiết chờ duyệt; xem Kế hoạch cùng tên): mười ba liên kết lên ba cấp theo trận thắng, bật ở Lôi đài, dã ngoại, phó bản và giữ kinh đô; năm kiểu trận mới xen vào 50 tầng Lôi đài (xa luân chiến, hộ giá, thiên thời, tốc chiến, thử tài) và trùm hai giai đoạn; sáu tướng truyền thuyết về qua tầng Thử tài; anh hùng đời sau đi cùng dã ngoại map 11–15 về sau.
30. **Đổi sang Việt Nam tương lai** (chủ dự án đã duyệt, chưa làm; xem Kế hoạch cùng tên): đổi truyện, tên, hình sang khoa học viễn tưởng, giữ luật chơi và bản lưu.
31. **Để sau**: nhạc nền.
