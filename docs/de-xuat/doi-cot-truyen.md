# Đề xuất: thay đổi toàn bộ cốt truyện, nhân vật, công trình

Trạng thái: **chờ chủ dự án chọn hướng và mức làm.** Chưa đổi code, chưa đổi `docs/thiet-ke.md`.

## Tóm tắt

- Có bốn hướng cụ thể (mục 2). Em đề xuất **hướng C "Cổ tích ký"** hoặc **hướng A "Đại Việt dựng nước"**, làm theo **mức 3: phần mới nối tiếp**, không xóa phần Văn Lang đã làm.
- Lý do: game đã có khoảng 48 nghìn dòng luật, 52 nghìn dòng hình, 67 tệp test, 37 phiên bản lưu và máy chủ Đấu thành. Đập đi làm lại thì mất phần lớn công sức, vỡ bản lưu của người chơi.
- Cần chủ dự án trả lời bốn câu ở mục 5.

## 1. Ba mức thay đổi

| Mức | Làm gì | Giữ gì | Công | Rủi ro |
|---|---|---|---|---|
| **1. Đổi vỏ chữ** | Đổi tên, lời truyện, lời Lạc hầu trong `src/text/vi.ts`; đổi thứ tự đoạn truyện ở `story.ts` | Giữ mọi luật, hình, mã định danh (`dien`, `giong`…) | Nhỏ: 3–5 PR | Chữ mới mà hình cũ, nhìn lệch (Vua Hùng vẫn ngồi ngai) |
| **2. Đổi vỏ cả hình** | Mức 1 cộng vẽ lại công trình (`render/congTrinh/`), nhân vật (`heroes.ts`, `soldier.ts`), ảnh bảng Xây dựng, ảnh đồ | Giữ luật, số cân bằng, mã định danh, bản lưu, máy chủ | Rất lớn: 30–50 PR | Phải vẽ lại hơn 30 loại công trình × 10 cấp, hơn 20 tướng |
| **3. Phần mới nối tiếp** (khuyến nghị) | Văn Lang thành **Phần 1**. Hết chương 5, người chơi sang **Phần 2**: chương 6 trở đi, truyện, tướng, công trình, giặc mới, có thể đổi tên kinh đô (như đã làm Phong Châu → Cổ Loa → Mê Linh ở `kinhDo.ts`) | Giữ toàn bộ phần đã làm, bản lưu cũ chơi tiếp được | Lớn nhưng chia nhỏ được: mỗi chương 3–4 PR như chương 4, 5 | Game dài thêm, kinh tế phải canh tiếp tới cấp mới |

Nguyên tắc chung cho cả ba mức:

- **Giữ mã định danh** trong bản lưu và máy chủ Đấu thành (`BuildingType`, `TuongId`, `UnitType`). Chỉ đổi chữ hiển thị và hình. Đổi mã thì phải nâng bản lưu và máy chủ cùng lúc, dễ hỏng.
- Phong cách "Nét Đông Sơn" (viền mực, tô hoạt hình) giữ được cho mọi hướng trừ hướng D.
- Các điều chủ dự án đã bỏ thì không đưa lại: linh vật quanh tướng, nhân vật Meshy.

## 2. Bốn hướng cụ thể

### Hướng A: Đại Việt dựng nước (lịch sử, nối tiếp tự nhiên)

- **Truyện:** sau Hai Bà là nghìn năm Bắc thuộc rồi tự chủ. Năm chương: Ngô Quyền (Bạch Đằng 938), Đinh Bộ Lĩnh (dẹp 12 sứ quân, kinh đô Hoa Lư), Lý Công Uẩn (dời đô Thăng Long), Trần Hưng Đạo (ba lần đánh Nguyên Mông), Lê Lợi (Lam Sơn, Hồ Gươm trả kiếm).
- **Người chơi:** vị vua từng đời, kinh đô đổi tên theo đời: Hoa Lư → Thăng Long.
- **Tướng:** Ngô Quyền, Lý Thường Kiệt đã có hình ở dã ngoại, đưa vào truyện. Thêm Đinh Bộ Lĩnh (cờ lau), Trần Hưng Đạo, Trần Quốc Toản (cờ "Phá cường địch, báo hoàng ân"), Lê Lợi, Nguyễn Trãi (quân sư, thay Lạc hầu).
- **Công trình mới:** thành Hoa Lư (tường đá núi), chùa Một Cột, Văn Miếu (mở đố sử thành thi cử), xưởng đóng thuyền, bãi cọc Bạch Đằng (bẫy trên sông, dùng lại `cocBachDang`), kho hỏa pháo, hồ Gươm (thay Hồ Kim Quy, Rùa Vàng đòi gươm).
- **Giặc:** quân Nam Hán, Tống, Nguyên Mông (kỵ binh nhanh, đánh ba đợt), quân Minh.
- **Hình:** mái ngói cong, đầu đao kiểu Lý Trần; hoa văn rồng Lý thay dần hoa văn trống đồng từ chương 8.
- **Được:** nối thẳng truyện cũ, dùng lại nhiều nhất (tướng dã ngoại, thủy chiến, cọc, thành). **Mất:** chủ đề chiến tranh với phương Bắc lặp lại; nhiều mô hình mái ngói mới.

### Hướng B: Tiên giới Tản Viên (tu tiên Việt, hư cấu)

- **Truyện:** người chơi là chưởng môn một tông môn trên núi Tản Viên. Linh khí đất Việt cạn dần, yêu ma từ biển và rừng thiêng tràn lên. Mỗi chương một cảnh giới tông môn: Luyện khí, Trúc cơ, Kim đan, Nguyên anh, Hóa thần.
- **Đổi tương ứng:** cấp Điện → cảnh giới; gạo → linh mễ, vỏ ốc → linh thạch, sắt → huyền thiết, gỗ → linh mộc; lũy, thành → trận pháp (vòng sáng hoa văn); Lôi đài → luận võ tông môn; Đấu thành → tông môn chiến; dã ngoại → bí cảnh.
- **Nhân vật:** đệ tử, trưởng lão hư cấu. Các vị Tứ bất tử (Tản Viên, Gióng, Chử Đồng Tử, Liễu Hạnh) chỉ hiện làm tiên nhân chỉ dẫn, không làm nhân vật để đánh, để tránh xúc phạm tín ngưỡng thờ cúng thật.
- **Công trình mới:** động phủ, linh điền, đan phòng (thay nhà thuốc nam), luyện khí các (thay lò rèn), tàng kinh các, linh thú viên (thần thú), truyền tống trận, phi kiếm đài.
- **Giặc:** yêu ma, ma tu, thủy quái, yêu thú theo cảnh giới.
- **Được:** đúng thể loại tu tiên, thoải mái sáng tác, cơ chế lên cảnh giới khớp cấp Điện. **Mất:** xa chủ đề Văn Lang, đố sử không còn hợp; phải sáng tác gần như toàn bộ truyện.

### Hướng C: Cổ tích ký (cổ tích Việt, ít nhạy cảm nhất)

- **Truyện:** sau Hai Bà, yêu quái trong cổ tích thức dậy khắp nước. Người chơi dựng một làng lớn thành kinh đô, mỗi chương một truyện cổ tích: Thạch Sanh (chằn tinh, đại bàng), Tấm Cám, Sọ Dừa, Chử Đồng Tử và Tiên Dung, Từ Thức gặp tiên.
- **Dùng lại có sẵn:** sáu tướng truyền thuyết (Thạch Sanh, Cô Tấm, Chử Đồng Tử, Mẫu Liễu Hạnh, Lạc Long Quân, Âu Cơ) đã có hình, chiêu dã ngoại, chiêu Lôi đài. Năm yêu quái Trừ yêu (chằn tinh, đại bàng tinh, ngư tinh, hồ ly, mộc tinh) đã có hình và luật trận. Phần này đang chỉ có ở Lôi đài và Trừ yêu, nay đưa vào truyện chính.
- **Tướng mới:** Sọ Dừa, Lý Thông (phản diện), Tiên Dung, Từ Thức, ông Bụt (thay Lạc hầu chỉ dẫn).
- **Công trình mới:** cây đa đầu làng (đã có đồ trang trí, nâng thành công trình), giếng làng, đình làng, chợ quê, lò gốm, khung cửi dệt lụa, cây khế (chim ăn khế trả vàng), miếu thờ.
- **Giặc:** yêu quái theo truyện, đánh kinh đô ban đêm (dùng lại đêm yêu tinh, ngày đêm).
- **Được:** hợp nhãn 12+, vui, tái dùng nhiều nhất trong bốn hướng, phong cách Đông Sơn giữ nguyên. **Mất:** cổ tích không có trình tự lịch sử, phải tự đặt mạch nối giữa các truyện.

### Hướng D: Văn Lang 3000 (khoa học viễn tưởng)

- **Truyện:** nghìn năm sau, trống đồng là lõi năng lượng cổ. Người chơi dựng trạm thuộc địa trên hành tinh mới; Gióng là cỗ máy chiến đấu ngủ quên, Rùa Vàng là tàu vũ trụ, nỏ thần là pháo năng lượng.
- **Công trình:** lò phản ứng trống đồng, nông trại thủy canh, xưởng chế tạo, cảng phi thuyền, khiên năng lượng thay thành.
- **Giặc:** robot, sinh vật ngoài hành tinh.
- **Được:** hợp sở thích khoa học viễn tưởng, mới lạ. **Mất:** phải làm lại gần hết hình, bỏ phong cách Đông Sơn, mất chất lịch sử và đố sử. Công nhiều nhất.

## 3. So sánh nhanh

| | A Đại Việt | B Tu tiên | C Cổ tích | D Viễn tưởng |
|---|---|---|---|---|
| Nối truyện cũ | Rất tốt | Kém | Tốt | Kém |
| Dùng lại hình, luật có sẵn | Nhiều | Vừa | Nhiều nhất | Ít |
| Giữ phong cách Đông Sơn | Đổi dần sang Lý Trần | Đổi | Giữ | Bỏ |
| Phải sáng tác mới | Ít (theo sử) | Nhiều | Vừa | Nhiều |
| Rủi ro nhạy cảm | Vừa (chiến tranh, nhân vật lịch sử) | Vừa (tín ngưỡng) | Thấp | Thấp |
| Công làm (mức 3) | Lớn | Lớn | Vừa | Rất lớn |

## 4. Thứ tự làm (cho mức 3, hướng nào cũng vậy)

1. **PR 0, tài liệu:** chốt hướng, ghi vào `docs/thiet-ke.md` mục mới; viết dàn truyện năm chương và danh sách tướng, công trình, giặc. Chủ dự án duyệt.
2. **PR 1, khung Phần 2:** mốc vào Phần 2 sau `hetTruyen5`; chương 6 trong `story.ts`, `campaign.ts`; tên kinh đô mới ở `kinhDo.ts`; bản lưu mới.
3. **Mỗi chương 3–4 PR** như chương 4, 5: (a) công trình và cấp Điện mới, (b) giặc và giữ kinh đô, (c) tướng, phó bản, truyện, nhiệm vụ Lạc hầu, (d) thử thách và mẫu kinh đô.
4. Mỗi PR: test cân bằng theo chuẩn cũ (`balance.test.ts`, `testkit.ts`), chụp kiểm tra hình, ảnh công trình, ảnh đồ.

Nếu chủ dự án muốn **mức 1 hay 2** (thay hẳn truyện cũ chứ không nối tiếp): làm lớp đổi tên trước (mọi tên người, nơi chốn đọc từ `vi.ts`, đã đúng), rồi đổi hình theo nhóm (công trình, tướng, lính, giặc), mỗi nhóm một PR.

## 5. Chủ dự án cần chọn

1. **Hướng nào:** A Đại Việt, B Tu tiên, C Cổ tích, D Viễn tưởng, hay ghép (ví dụ A làm truyện chính, C làm phần phụ ở dã ngoại)?
2. **Mức nào:** 1 đổi chữ, 2 đổi chữ và hình, 3 phần mới nối tiếp?
3. **Phần Văn Lang cũ:** giữ làm Phần 1, hay thay hẳn?
4. **Đấu thành, bảng xếp hạng:** giữ chung giữa hai phần, hay mở mùa mới?
