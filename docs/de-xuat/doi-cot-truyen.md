# Đề xuất: đổi sang thế giới hư cấu, thay cốt truyện, nhân vật, công trình

Trạng thái: **chủ dự án đã chọn hướng D (khoa học viễn tưởng), thiết kế chi tiết ở `vien-tuong.md`.** Chưa đổi code, chưa đổi `docs/thiet-ke.md`.

**Lý do đổi (chủ dự án):** truyện dựa trên lịch sử có thể gặp vấn đề pháp lý, nên đổi sang thế giới khác, không dựa vào lịch sử thật.

## Tóm tắt

- Muốn hết rủi ro thì **phải thay cả phần Văn Lang đang có**. Giữ phần cũ làm "Phần 1" rồi nối tiếp thì rủi ro vẫn còn nguyên. Vì vậy em bỏ mức "phần mới nối tiếp" của bản đề xuất trước, chuyển sang **mức thay hẳn: giữ luật chơi, đổi truyện, tên và hình**.
- Bỏ hướng A (Đại Việt) vì vẫn là lịch sử thật. Ba hướng còn lại ở mục 3 đều là **thế giới hư cấu**: không người thật, không nước thật, không bản đồ thật.
- Em đề xuất **hướng E "Lạc Thủy quốc"**: một vương quốc hư cấu, vẫn giữ phong cách Đông Sơn đã làm. Đổi hình ít nhất, giữ được chất Việt mà không gắn với sự kiện hay nhân vật có thật.
- Đây không phải ý kiến pháp lý. Nên hỏi người có chuyên môn, nhất là về phần máy chủ (mục 2).

## 1. Những gì đang dựa vào thật, phải thay

| Nhóm | Đang có | Nằm ở đâu |
|---|---|---|
| Người thật, nhân vật lịch sử | Vua Hùng, Thục Phán An Dương Vương, Cao Lỗ, Mị Châu, Trọng Thủy, Hai Bà Trưng, bốn nữ tướng, Bà Triệu, Triệu Quang Phục, Mai Thúc Loan, Ngô Quyền, Lý Thường Kiệt | `defs.ts` (`TUONG_IDS`, `HERO_KINDS`, `NU_TUONG`), `heroes.ts`, `vi.ts` |
| Giặc là nước, người thật | Quân Ân, Triệu Đà, quân Hán, Tô Định, Mã Viện, Ngô, Lương, Đường, Nam Hán, Tống và tướng của họ | `battle.ts`, `soldier.ts`, `beasts.ts`, `vi.ts` |
| Thần, vị được thờ cúng | Thánh Gióng, Sơn Tinh, Lạc Long Quân, Âu Cơ, Mẫu Liễu Hạnh, Chử Đồng Tử | tướng, tượng ở đền, Lôi đài |
| Nơi chốn thật | Phong Châu, Cổ Loa, Mê Linh, Hát Môn, Cấm Khê, Luy Lâu, Bạch Đằng, Núi Nưa… | tên kinh đô (`kinhDo.ts`), nền bãi chiến, map dã ngoại |
| Bản đồ hành chính thật | 34 tỉnh, ranh giới, Hoàng Sa, Trường Sa, chức Bồ chính theo tỉnh | `vietNam.ts`, `public/ban-do/`, máy chủ `tinh_*` |
| Kiến thức lịch sử | Đố sử, ngân hàng câu | `src/text/cauDo.ts` |
| Đền thờ thật | Đền Phù Đổng, Tản Viên, Cổ Loa, Hát Môn, Cuông | `defs.ts`, `render/congTrinh/` |

Cổ tích dân gian (Thạch Sanh, Tấm Cám) ít rủi ro hơn lịch sử, nhưng nếu muốn sạch hẳn thì cũng đổi thành truyện tự sáng tác.

## 2. Phần không nằm ở cốt truyện

Đổi truyện không giải quyết được hai việc này. Nên hỏi riêng:

- **Trò chơi có máy chủ cho người chơi đấu với nhau** (Đấu thành, giặc chung, Trừ yêu, bảng xếp hạng). Ở Việt Nam, trò chơi điện tử trên mạng có tương tác nhiều người có thể phải xin phép và duyệt nội dung theo nghị định về dịch vụ Internet và trò chơi điện tử trên mạng (hiện là Nghị định 147/2024/NĐ-CP), kể cả khi phát miễn phí. Em chưa chắc trường hợp game này có thuộc diện ấy không.
- **Bản đồ Việt Nam:** nếu thay bằng lục địa hư cấu (hướng nào ở mục 3 cũng làm vậy) thì hết rủi ro về ranh giới, chủ quyền vẽ sai.

Nếu chỉ muốn an toàn nhanh trong lúc chờ: có thể tắt tạm các phần chơi qua máy chủ, chỉ để chơi một mình.

## 3. Ba hướng hư cấu

Hướng nào cũng **giữ luật chơi, số cân bằng, mã định danh trong bản lưu** (`dien`, `giong`…). Chỉ đổi chữ hiển thị (`vi.ts`) và hình, nên bản lưu cũ vẫn chơi tiếp, test cân bằng vẫn dùng được.

### Hướng E (đề xuất): Lạc Thủy quốc, vương quốc hư cấu kiểu Đông Sơn

- **Thế giới:** lục địa Lạc Thủy, nhiều sông, núi đá vôi, biển phía đông. Người chơi là vị vua trẻ dựng lại vương đô sau trận đại hồng thủy. Năm chương là năm mối nguy: thú dữ rừng sâu, thủy quái mùa nước lớn, giặc phương Bắc hư cấu (đế quốc Hắc Sơn), phản bội trong triều, cuộc nổi dậy giành lại vương đô.
- **Người, tên đều tự đặt.** Ví dụ thay tương ứng:
  - Vua Hùng → Vua Lạc Thủy;
  - Thánh Gióng → Thiết Đồng, cậu bé cưỡi ngựa sắt;
  - Sơn Tinh, Thủy Tinh → Sơn Quân, Hà Bá Lam;
  - An Dương Vương, Cao Lỗ, nỏ thần → Vua Thục Lâm, thợ nỏ Cao Tường, cây nỏ Kim Quang;
  - Hai Bà → hai nữ tướng Lam Hoa, Lam Nguyệt;
  - Lạc hầu → quân sư.
- **Giặc:** đế quốc Hắc Sơn hư cấu (áo đen giáp sắt, cờ rắn), không mang tên hay màu cờ của nước thật.
- **Công trình:** giữ gần hết dáng đã vẽ (nhà sàn mái thuyền, kho thóc, lò rèn…), chỉ đổi tên. Đền thật đổi thành miếu hư cấu: miếu Thiết Đồng, miếu Sơn Quân…
- **Bản đồ Việt Nam → bản đồ lục địa Lạc Thủy:** khoảng 30 xứ hư cấu, luật thi đua, giặc chung, Trừ yêu giữ nguyên.
- **Đố sử → đố vui** về chính thế giới trong game.
- **Được:** đổi hình ít nhất, giữ phong cách đã làm. **Mất:** vẫn mang dáng Đông Sơn nên còn gợi Việt Nam. Theo em thì vẫn ổn vì không gắn người hay sự kiện thật.

### Hướng B: Tông môn tu tiên hư cấu

- Người chơi là chưởng môn tông môn Thanh Vân trên núi Ngọc Hư (tên tự đặt). Cấp Điện → cảnh giới; gạo → linh mễ, vỏ ốc → linh thạch, sắt → huyền thiết; lũy, thành → trận pháp; Lôi đài → luận võ; Đấu thành → tông môn chiến; dã ngoại → bí cảnh.
- Nhân vật toàn đệ tử, trưởng lão tự sáng tác, không có vị thần nào được thờ thật.
- **Được:** đúng thể loại tu tiên, thoải mái sáng tác. **Mất:** phải vẽ lại nhiều công trình, nhân vật để ra chất tiên hiệp; gần như viết lại hết truyện.

### Hướng D: Khoa học viễn tưởng (thuộc địa trên hành tinh lạ)

- Trạm thuộc địa trên hành tinh Aurin. Gióng → cỗ máy chiến đấu, nỏ thần → pháo năng lượng, giặc là robot, sinh vật lạ.
- **Được:** xa lịch sử nhất. **Mất:** bỏ phong cách Đông Sơn, làm lại gần hết hình. Tốn công nhất.

## 4. So sánh

| | E Lạc Thủy quốc | B Tu tiên | D Viễn tưởng |
|---|---|---|---|
| Rủi ro gắn với lịch sử thật | Thấp | Rất thấp | Rất thấp |
| Dùng lại hình đã vẽ | Gần hết | Một phần | Ít |
| Giữ phong cách Đông Sơn | Giữ | Đổi | Bỏ |
| Viết lại truyện | Phải viết lại, giữ mạch năm chương | Viết mới hết | Viết mới hết |
| Công làm | Vừa | Lớn | Rất lớn |

## 5. Thứ tự làm (hướng E)

1. **PR 0, tài liệu:** chốt thế giới, bảng đổi tên đủ mọi người, giặc, nơi chốn, đền; dàn truyện năm chương. Chủ dự án duyệt.
2. **PR 1, chữ:** đổi toàn bộ `vi.ts` (tên, truyện, lời Lạc hầu, nhiệm vụ), tên kinh đô ở `kinhDo.ts`, đố sử thành đố vui ở `cauDo.ts` (giữ mã câu vì nằm trong bản lưu). Hình chưa đổi.
3. **PR 2, bản đồ:** thay 34 tỉnh bằng lục địa hư cấu; máy chủ đổi bảng `tinh_*` cho khớp (mở mùa thi đua mới).
4. **PR 3–5, hình:** tướng (miện, áo, màu cờ) cho khỏi giống nhân vật thật; giặc theo đế quốc Hắc Sơn; đền thành miếu.
5. **PR 6, dọn:** tìm hết tên thật còn sót (chữ, tên tệp ảnh, cảnh chụp), cập nhật `docs/thiet-ke.md`, `CLAUDE.md`, chính sách quyền riêng tư nếu đổi tên game.

Mỗi PR chạy đủ test và build. Sửa hình thì chụp kiểm tra.

## 6. Chủ dự án cần chọn

1. **Hướng:** E Lạc Thủy quốc, B Tu tiên, hay D Viễn tưởng?
2. **Tên game:** giữ "Thời đại Văn Lang" hay đổi (tên này cũng gắn lịch sử)?
3. **Phần chơi qua máy chủ** (Đấu thành, bản đồ, giặc chung): giữ, hay tắt tạm tới khi hỏi rõ phần giấy phép?
4. **Cổ tích dân gian** (Thạch Sanh, Tấm Cám…): giữ được hay thay hết bằng truyện tự sáng tác?
