# Thiết kế hướng D: khoa học viễn tưởng (đề xuất)

Trạng thái: **chủ dự án đã chọn hướng D (11/12/2026). Các tên, truyện, dáng dưới đây là đề xuất, chờ duyệt.** Duyệt xong thì chép vào `docs/thiet-ke.md` rồi mới làm code.

Lý do đổi: truyện dựa trên lịch sử thật có thể gặp vấn đề pháp lý (xem `doi-cot-truyen.md`). Thế giới mới hoàn toàn hư cấu: không người thật, nước thật, nơi chốn thật, bản đồ thật, vị thần được thờ thật.

## 1. Nguyên tắc

- **Giữ luật chơi, số cân bằng, mã định danh** (`dien`, `giong`, `gao`, `han`…) trong code, bản lưu, máy chủ. Chỉ đổi chữ hiển thị (`src/text/vi.ts`) và hình (`src/render/`). Bản lưu cũ chơi tiếp được; test cân bằng giữ nguyên. Mã cũ chỉ còn trong code, người chơi không thấy.
- **Giữ cách vẽ:** dựng bằng code, tô hoạt hình 3 dải sáng, viền mực, người chibi đầu to. Thay hoa văn trống đồng bằng **hoa văn mạch sáng**.
- **Không dùng tên Việt cổ** gợi nhân vật hay truyền thuyết thật (Lạc, Hồng, Hùng, Thục, Trưng…).
- **Truyện giữ khung năm chương** để luật từng chương (lũ, vòng thành, phản bội, hai tướng một trận) dùng lại được. Nội dung viết mới, không kể lại sự kiện lịch sử nào.

## 2. Tên game

Đề xuất (chủ dự án chọn một, hoặc tự đặt):

1. **Trạm Tinh Hà** (em chọn: ngắn, dễ nhớ);
2. Kỷ nguyên Aurin;
3. Hành tinh Hy Vọng.

## 3. Thế giới

- **Hành tinh Aurin:** có sông, rừng, biển như Trái Đất, nhưng cây phát quang về đêm và trời có **hai mặt trăng**.
- **Người chơi:** Chỉ huy trưởng của tàu thuộc địa **Hy Vọng**. Tàu hạ cánh bên ngã ba hai con sông, lõi tàu thành trạm chỉ huy.
- **Lạc hầu → LUMI**, trí tuệ nhân tạo của tàu: hướng dẫn, nhắc việc, giữ Sổ (Sổ LUMI).
- **Hai con sông:** sông Thao → **sông Bạc**, sông Đà → **sông Hổ Phách**.
- **Biển và hai quần đảo:** Hoàng Sa, Trường Sa → **quần đảo Lam Ngọc**, **quần đảo Hổ Phách**. Thay hẳn tên, không còn dính chủ quyền thật.
- **Bản đồ Việt Nam 34 tỉnh → bản đồ lục địa Aurin, 34 vùng hư cấu.** Giữ số vùng và mã vùng nên luật, máy chủ không đổi. Chỉ thay tệp hình (dựng bằng script từ nhiễu, có biển, sông, đảo) và tên vùng. Chức Bồ chính → **Điều phối viên**.

## 4. Tài nguyên

| Mã | Cũ | Mới |
|---|---|---|
| `gao` | Gạo | **Lương thực** (tảo, ngũ cốc thủy canh) |
| `voOc` | Vỏ ốc | **Tín chỉ** |
| `datDa` | Đất đá | **Khoáng chất** |
| `sat` | Sắt | **Hợp kim** |
| `go` | Gỗ | **Sợi sinh học** (từ rừng phát quang) |
| cá | Cá | **Đạm biển** (vẫn đỡ phần ăn) |
| huân công | Huân công | **Điểm công trạng** |

## 5. Luật cũ mang tên mới

| Cũ | Mới |
|---|---|
| Kinh đô, cấp Điện | Trạm, cấp **Lõi chỉ huy** |
| Lũ, mùa lũ | **Triều đôi trăng**: hai trăng thẳng hàng thì nước sông dâng |
| Đê, cống đê, phù sa | Đê chắn triều, cửa xả, **khoáng phù sa** |
| Đêm yêu tinh | **Đêm bão từ**: sinh vật phát quang lên bờ |
| Phát rừng theo khoảnh | **Khai hoang** theo ô 5×5 |
| Cây dại, tảng đá | Bụi tinh thể, khối thiên thạch |
| Hội Tết, bánh chưng bánh giầy | **Ngày Hạ cánh**, bánh khẩu phần lễ hội |
| Đố sử | **Đố khoa học** (kiến thức khoa học thật: thiên văn, vật lý, sinh học; hợp nhãn 12+) |
| Phó bản | **Chiến dịch** |
| Thử thách | Thử thách chiến dịch |
| Dã ngoại | **Thám hiểm**, 10 vùng |
| Lôi đài | **Đấu trường mô phỏng**, 50 tầng |
| Đấu thành | **Đột kích trạm** |
| Giặc chung | **Hạm đội xâm lược** |
| Trừ yêu | **Săn quái vương** |
| Thần thú | **Bạn đồng hành** (máy và sinh vật) |
| Rèn binh khí | **Nâng cấp vũ khí** |
| Doanh trại, doanh | Căn cứ, **phân đội** |
| Dân gánh hàng | Robot vận chuyển và công nhân đẩy xe hàng |
| Nhà thuốc nam, thương binh | Trạm y tế, người bị thương |

## 6. Truyện năm chương

Mỗi chương giữ luật như cũ, truyện viết mới.

1. **Đổ bộ.** Tàu Hy Vọng hạ cánh. Hải tặc **Quạ Đen** tới cướp lõi năng lượng. Trong khoang hàng, robot chiến đấu cũ **T-07** tỉnh dậy, nhận thêm hợp kim thì lớn dần thành người máy khổng lồ, cưỡi xe chiến lửa đẩy lùi hải tặc. *(Luật chương 1, Gióng lớn ba dáng.)*
2. **Triều đôi trăng.** Hai trăng thẳng hàng, nước dâng. Trí tuệ máy **THỦY-X** chiếm trạm điều triều dưới biển, dâng nước đòi trạm nộp lõi. Kỹ sư địa chất **Sơn Vũ** nâng khối đất bằng máy địa chấn, dựng đê chắn. *(Luật chương 2: lũ, đê, thủy quái, lễ vật.)*
3. **Khiên ba vòng.** Thống đốc **Vân Phong** về trạm, dựng ba vòng tường khiên xoắn ốc. Kỹ sư vũ khí **Lãm** chế pháo hạt **Kim Quang** từ mảnh lõi cổ dưới hồ (hồ có rùa máy cổ canh giữ). Tập đoàn khai khoáng **Hắc Diệu** đem quân tới. *(Luật chương 3: thành Cổ Loa, nỏ thần, quân Triệu.)*
4. **Mã khóa bị tráo.** Điệp viên Hắc Diệu **Kael** lấy lòng con gái thống đốc **Vân Nhi**, tráo mã khóa pháo Kim Quang. Pháo câm, trạm thất thủ. Thống đốc bay xuống biển trên tàu rùa. *(Luật chương 4: lầu nỏ, thủy binh, màn cầm cự.)* Chủ dự án có thể đổi đoạn này cho khác hẳn khung cũ.
5. **Song sinh Lam.** Hai chị em phi công **Lam Hoa**, **Lam Nguyệt** lái hai cỗ máy bốn chân, kêu gọi dân trạm nổi dậy giành lại trạm. **Đế chế Vô Cực** đem hạm đội và Đô đốc **Varn** tới. *(Luật chương 5: hai tướng một trận, Hiệu triệu, lâu thuyền.)*

Hết truyện: trạm yên ổn, mở Thám hiểm, Đấu trường, Đột kích trạm như hiện nay.

## 7. Nhân vật

### Tướng truyện (`HERO_TRUYEN`, `lacTuong`)

| Mã | Cũ | Mới | Dáng | Kỹ năng (luật giữ, đổi tên và hiệu ứng) |
|---|---|---|---|---|
| `lacTuong` | Lạc tướng | **Đội trưởng Kha** | giáp nhẹ, súng trường | như cũ |
| `giong` | Thánh Gióng | **T-07** | robot nhỏ → người máy khổng lồ, cưỡi xe chiến bánh xích phun lửa | Quét tre → **Quét plasma** |
| `sonTinh` | Sơn Tinh | **Kỹ sư Sơn Vũ** | áo bảo hộ, gậy địa chấn | Dời non → **Nâng khối đất**; Bốc đồi → **Khối đá rơi** |
| `anDuong` | An Dương Vương | **Thống đốc Vân Phong** | áo choàng chỉ huy, súng Kim Quang | Nỏ thần → **Pháo Kim Quang** |
| `caoLo` | Cao Lỗ | **Kỹ sư Lãm** | kính bảo hộ, súng liên thanh | Nỏ liên châu → **Đạn liên thanh**; Lệnh bắn |
| `trungTrac`, `trungNhi` | Hai Bà Trưng | **Lam Hoa, Lam Nguyệt** | lái cỗ máy bốn chân (thay voi trận) | Voi xung trận → **Xung kích**; Hiệu triệu → **Kêu gọi dân quân** |

### Bốn sĩ quan (thay bốn nữ tướng, `NU_TUONG_IDS`)

Sĩ quan **Mira** (bộ binh), **Thảo Vy** (xạ thủ), **Juno** (cỗ máy), **Hạ Linh** (pháo thủ). Đứng cầm cờ hiệu sau hàng quân như cũ.

### Năm tướng Thám hiểm (`TUONG_DA_IDS`)

| Mã | Mới | Kỹ năng |
|---|---|---|
| `baTrieu` | **Rhea**, cưỡi thú một sừng trắng | Chém cá kình → **Lưỡi chém sóng** |
| `trieuQuangPhuc` | **Bóng Đêm**, trinh sát tàng hình | Ngày ẩn đêm ra → **Áo tàng hình** |
| `maiThucLoan` | **Gánh Đá**, thợ mỏ vạm vỡ, búa máy | Hắc Đế dấy binh → **Hô hào thợ mỏ** |
| `ngoQuyen` | **Thuyền trưởng Hải**, cưỡi mô tô bay | Cọc Bạch Đằng → **Bãi cọc từ** |
| `lyThuongKiet` | **Giáo sư Orin**, áo choàng, trượng sóng âm | Nam quốc sơn hà → **Bài ca trạm** (hồi máu quân ta, giặc yếu đi) |

### Sáu tướng huyền thoại (`TUONG_TT_IDS`, về qua Đấu trường)

Không dùng nhân vật cổ tích nữa:

| Mã | Mới | Kỹ năng |
|---|---|---|
| `thachSanh` | **Thợ săn Kiro** | Đàn thần → **Sóng âm ru ngủ** |
| `coTam` | **Cô bé Sẻ**, nuôi chim máy | Chim vàng anh → **Chim máy** |
| `chuDongTu` | **Lão Ngư** | Gậy thần → **Gậy hồi sinh** |
| `lieuHanh` | **Nữ y sĩ Selene** | Quạt tiên → **Quạt gió từ** |
| `lacLongQuan` | **Long Vệ**, người máy hình rồng biển | Diệt Ngư Tinh → **Diệt quái biển** |
| `auCo` | **Phượng Vệ**, người máy hình chim lửa | Bọc trăm trứng → **Trăm mầm máy** |

### Quân ta (`UnitType`)

| Mã | Cũ | Mới |
|---|---|---|
| `giao` | Giáo binh | **Lính khiên** (khiên năng lượng, dùi cui điện) |
| `cung` | Cung thủ | **Xạ thủ** (súng laser) |
| `voi` | Voi chiến | **Cỗ máy bốn chân** |
| `no` | Lính nỏ | **Pháo thủ** (súng ray, quỳ một gối khi bắn như cũ) |
| nghĩa binh | Nghĩa binh | **Dân quân** |

### Giặc (`Foe`)

| Mã | Cũ | Mới |
|---|---|---|
| `an` | Giặc Ân | **Hải tặc Quạ Đen** (áo đen, mặt nạ quạ, xe trượt) |
| `thuy` | Thủy quái | **Quái triều** (cua giáp, cá phun axit, lươn điện) |
| `yeu` | Yêu tinh | **Sinh vật bão từ** |
| `trieu`, `thuyBinh` | Quân Triệu, thủy binh | **Tập đoàn Hắc Diệu**: lính đánh thuê, tàu đổ bộ |
| `han`, `thuyHan` | Quân Hán, thủy quân | **Đế chế Vô Cực**: lính giáp trắng đỏ, hạm đội, tàu mẹ nổi (thay lâu thuyền) |
| Tô Định, Mã Viện | | **Tổng đốc Krell**, **Đô đốc Varn** |

Giặc ở 10 vùng Thám hiểm: thay quân Ngô, Lương, Đường, Nam Hán, Tống bằng năm phe hư cấu (người máy hoang, băng săn trộm, giáo phái bão, hải tặc băng, quân phản loạn). Mười bốn thú rừng giữ được, đổi thành thú ngoài hành tinh (thêm mai, sừng, đốm phát quang).

### Bạn đồng hành (thay thần thú)

| Mã | Mới |
|---|---|
| `thuLac` | **Chim máy Sẻ Lam** |
| `thuNgua` | **Ngựa máy** |
| `thuGa` | **Gà chọi bản địa** lông phát quang |
| `thuRua` | **Rùa máy cổ** |
| `thuRong` | **Rồng sinh học** |

### Năm quái vương (Săn quái vương, thay Trừ yêu)

Chằn tinh → **Rắn nham thạch**; đại bàng tinh → **Bằng điện**; ngư tinh → **Cá voi bọc giáp**; hồ ly → **Cáo ảo ảnh**; mộc tinh → **Cây cổ thụ bão**. Luật giữ y như cũ.

## 8. Công trình

Mỗi loại vẫn một dáng riêng. Dáng chung: khung mô-đun trắng ngà, cột thép xám, cửa kính lam, đèn mạch sáng.

| Mã | Cũ | Mới |
|---|---|---|
| `dien` | Điện | **Lõi chỉ huy** (lõi tàu Hy Vọng cắm đất, tháp ăng-ten) |
| `ruong` | Ruộng lúa | **Trang trại thủy canh** |
| `ruongNep` | Ruộng nếp | **Ruộng ngũ cốc lễ hội** |
| `vuon` | Vườn đậu lá dong | **Vườn tảo** |
| `chuongLon` | Chuồng lợn | **Trại nuôi thú bản địa** |
| `bep` | Bếp gói bánh | **Bếp lễ hội** |
| `ben` | Bến chợ thuyền | **Cảng hàng** (tàu hàng thay thuyền buôn) |
| `nhaSan` | Nhà sàn | **Khu nhà ở mô-đun** |
| `baiDa` | Bãi đất đá | **Mỏ khoáng** (máy khoan) |
| `loRen` | Lò rèn | **Xưởng hợp kim** |
| `xuongMoc` | Xưởng mộc | **Xưởng sợi sinh học** |
| `kho` | Kho | **Kho chứa** (silo tròn) |
| `langChai` | Làng chài | **Trạm nuôi đạm biển** |
| `benKhoi` | Bến thuyền khơi | **Cảng biển khơi** |
| `thoHo` | Nhà thợ hồ | **Xưởng robot xây dựng** |
| `nhaThuoc` | Nhà thuốc nam | **Trạm y tế** |
| `doanhTrai` | Doanh trại | **Căn cứ** |
| `traiGiao`, `traiCung`, `chuongVoi`, `traiNo` | Bốn nơi ở | **Trại lính khiên, trường bắn, nhà chứa cỗ máy, trạm pháo** |
| `choiCanh` | Chòi canh | **Tháp súng** |
| `lauNo` | Lầu nỏ | **Tháp pháo ray** |
| `bayChong` | Bẫy chông | **Bãi mìn từ** |
| `luy` | Lũy | **Tường chắn** |
| `thanh` | Thành Cổ Loa | **Tường khiên** |
| `congThanh` | Cổng thành | **Cổng khiên** |
| `bacThanh` | Bậc lên thành | **Thang lên tường** |
| `de`, `congDe` | Đê, cống đê | **Đê chắn triều, cửa xả** |
| `cau`, `cauSongDa`, `cauSongThao` | Cầu | **Cầu thép** |
| `donBien` | Đồn biên | **Tiền đồn** |
| `banLang` | Bản làng bên kia sông | **Làng người bản địa** |
| `denPhuDong`, `denTanVien`, `denCoLoa`, `denCuong`, `denHatMon`, `denRongTien` | Sáu đền | **Sáu đài tưởng niệm** (T-07, Sơn Vũ, pháo Kim Quang, Kỹ sư Lãm, Song sinh Lam, Tàu Hy Vọng). Đài tưởng niệm, không phải nơi thờ cúng. Luật cộng thưởng giữ nguyên |
| `hoKimQuy` | Hồ Kim Quy | **Hồ Lõi Lam** (rùa máy cổ bơi quanh) |
| Đường đất, sỏi, đá, gạch | | Đường đất, sỏi, **bê tông, thép lát** |
| Đồ trang trí (`cayDa`, `gieng`, `ao`, `sanTrong`, `hoa`, `co`, `rom`) | | Cây phát quang, giếng bơm, hồ, **đĩa radar**, hoa phát quang, cờ hiệu, thùng hàng |
| Đồn đảo | | **Trạm đảo** |

**Mái theo cấp → mô-đun theo cấp:** cấp 1–5 mái tôn, mỗi cấp thêm khối; cấp 6 viền đèn đỏ; cấp 7 mái kính; cấp 8 viền vàng; cấp 9 dải đèn mạch sáng; cấp 10 vòng năng lượng quanh nóc. Cấp 6–10 vẫn to dần mà không tràn ô như cũ.

## 9. Cảnh và giao diện

- **Màu:** đất nâu đỏ, cỏ lam lục, cây phát quang ban đêm (lam, tím), nước xanh ngọc. Bảng màu ở `palette.ts`.
- **Rừng:** cây nấm khổng lồ, cây tinh thể, dương xỉ cao. Vẽ lại mẫu cây, chạy `anh-rung.mjs`.
- **Núi phông nền:** núi đá đỏ, hai mặt trăng trên trời, đêm có cực quang.
- **Ngày đêm:** đuốc → đèn đường, đèn trạm (dùng lại hệ thống `duoc.ts`).
- **Khung giao diện:** khung đồng thau → **khung kim loại xước có đèn mạch**. Rồng, chim Lạc, mặt trời trống đồng → huy hiệu tàu Hy Vọng. Biểu tượng `nutNoi.ts` đổi sang kim loại.
- **Màn hình vào game:** mặt trống đồng có chim Lạc → hành tinh Aurin quay, tàu Hy Vọng bay vòng.
- **Ảnh chiêu, ảnh khung** đang vẽ bằng AI: vẽ lại theo chủ đề mới.

## 10. Thứ tự làm

Rủi ro nằm chủ yếu ở **tên và chữ**, nên làm chữ trước. Xong giai đoạn 1 thì trong game không còn tên người, nơi chốn thật, dù hình còn dáng Đông Sơn.

| Giai đoạn | Việc | PR |
|---|---|---|
| 0 | Chủ dự án duyệt bản này, chép vào `docs/thiet-ke.md` | 1 |
| 1. Chữ | Đổi toàn bộ `vi.ts`, `loiDan.ts`; đố sử → đố khoa học (`cauDo.ts`, giữ mã câu); tên game | 2–3 |
| 2. Bản đồ | Lục địa Aurin 34 vùng, quần đảo đổi tên; máy chủ mở mùa thi đua mới | 1–2 |
| 3. Cảnh chung | Màu, đất, rừng, núi, trời, trăng, đèn, khung giao diện, biểu tượng | 3–4 |
| 4. Công trình | Vẽ lại theo nhóm: (a) Lõi chỉ huy, nhà ở, kho; (b) nông nghiệp; (c) sản xuất; (d) quân sự, tường, tháp; (e) đài tưởng niệm, hồ; (f) cảng, đảo, cầu; chạy `anh-cong-trinh.mjs` | 6 |
| 5. Nhân vật | (a) dân, công nhân; (b) quân ta; (c) giặc theo phe; (d) tướng truyện; (e) tướng Thám hiểm, huyền thoại, sĩ quan; (f) bạn đồng hành, quái, quái vương; chạy `anh-do.mjs`, `anh-thu.mjs` | 6–8 |
| 6. Hiệu ứng | 22 hiệu ứng kỹ năng, bãi chiến, vật cản, ảnh chiêu | 2–3 |
| 7. Dọn | Tìm tên thật còn sót (chữ, tên ảnh, cảnh chụp, tài liệu); `CLAUDE.md`, chính sách quyền riêng tư, trang GitHub Pages | 1 |

Tổng chừng 22–28 PR. Mỗi PR chạy đủ test và build, sửa hình thì chụp kiểm tra.

## 11. Chủ dự án cần duyệt

1. **Tên game:** Trạm Tinh Hà, hay tên khác?
2. **Tên nhân vật, phe, nơi chốn** ở mục 3, 6, 7: duyệt cả, hay sửa tên nào?
3. **Chương 4 (mã khóa bị tráo):** giữ, hay đổi cho khác hẳn khung cũ?
4. **Phần chơi qua máy chủ:** giữ chạy trong lúc đổi, hay tắt tạm tới khi hỏi rõ giấy phép?
5. **Bắt đầu từ giai đoạn 1 (chữ)** ngay sau khi duyệt?
