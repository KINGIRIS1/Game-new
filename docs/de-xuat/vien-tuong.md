# Thiết kế: Việt Nam tương lai (Đất Việt 2350)

Trạng thái: **chủ dự án đã duyệt (11/12/2026)**: chọn hướng khoa học viễn tưởng, bối cảnh Việt Nam ở tương lai; tên truyện, tên nhân vật do Claude đặt. Tóm tắt ở `docs/thiet-ke.md` mục Kế hoạch: đổi sang Việt Nam tương lai.

Lý do đổi: truyện dựa trên lịch sử thật có thể gặp vấn đề pháp lý (xem `doi-cot-truyen.md`).

## 1. Ranh giới

Được dùng:

- **Địa lý thật:** sông Thao, sông Đà, biển Đông, 34 tỉnh, Hoàng Sa, Trường Sa.
  - Bản đồ giữ đúng nguồn, không vẽ lại ranh giới.
  - Hai quần đảo luôn thuộc Việt Nam như hiện nay.
- **Văn hóa sống:** Tết, bánh chưng, nhà sàn, tiếng Việt, tên người Việt.
- **Hoa văn trống đồng, chim Lạc:** dùng làm họa tiết trang trí, không gắn với truyện lịch sử.

Không dùng:

- **Người có thật:** nhân vật lịch sử, nhân vật truyền thuyết được thờ (Vua Hùng, Gióng, Sơn Tinh, Lạc Long Quân…), người đang sống.
- **Nước thật làm phe giặc:** mọi kẻ thù là hải tặc, tập đoàn tư nhân, máy nổi loạn, quái vật.
- **Cơ quan nhà nước thật:** người chơi là trạm trưởng một thành phố mới, không giữ chức nhà nước có thật.
- **Sự kiện lịch sử, kể cả kể lại trá hình.** Truyện dùng lại khung luật năm chương, nhưng tình tiết là của tương lai.

## 2. Giữ gì trong code

Giữ luật chơi, số cân bằng, **mã định danh** (`dien`, `giong`, `gao`, `han`…) trong code, bản lưu, máy chủ. Chỉ đổi chữ hiển thị (`src/text/vi.ts`, `loiDan.ts`, `cauDo.ts`) và hình (`src/render/`). Bản lưu cũ chơi tiếp được, test cân bằng giữ nguyên, máy chủ chỉ đổi tên hiển thị.

## 3. Tên game

**Đất Việt 2350.**

## 4. Thế giới

- **Năm 2350.** Hai trăm năm trước, **Đại Thủy** xảy ra: nước biển dâng, bão từ mặt trời làm sập mạng lưới điện và liên lạc. Các thành phố ven biển chìm, các tỉnh mất liên lạc với nhau.
- **Người chơi:** **Trạm trưởng**. Dựng một thành phố mới trên đất cao ở ngã ba sông Thao, sông Đà, từ một trạm năng lượng cũ còn sót lại.
- **Lạc hầu → Sao Mai,** trí tuệ nhân tạo của trạm: hướng dẫn, nhắc việc, giữ **Sổ Sao Mai**.
- **Thành phố đổi tên theo chương** (thay `kinhDoCua`): **Trạm Ngã Ba** (chương 1–2), **Thành Khiên** (chương 3–4), **Thành Lam** (chương 5).
- **Người ngồi ghế chỉ huy** (thay `ngaiCua`): người chơi, rồi Tổng chỉ huy Vân Phong, rồi bỏ trống, rồi Lam Hoa.
- **Bản đồ Việt Nam:** giữ 34 tỉnh, hình và mã như cũ. Chức Bồ chính đổi thành **Điều phối viên**: Điều phối lương thực, năng lượng, phòng thủ, hải trình…
  - Mạch "đưa các tỉnh phía Nam về" đổi thành **nối lại liên lạc** với các tỉnh bị cắt từ thời Đại Thủy. Luật kết giao giữ nguyên.
- **Hoàng Sa, Trường Sa:** giữ tên. Đồn đảo thành **trạm đảo**, giữ biển trước hạm đội máy.

## 5. Tài nguyên

| Mã | Cũ | Mới |
|---|---|---|
| `gao` | Gạo | **Gạo** (lúa tự động) |
| `voOc` | Vỏ ốc | **Tín chỉ** |
| `datDa` | Đất đá | **Vật liệu** |
| `sat` | Sắt | **Hợp kim** |
| `go` | Gỗ | **Tre ép** |
| cá | Cá | **Cá** (vẫn đỡ gạo ăn) |
| huân công | Huân công | **Công trạng** |

## 6. Luật cũ mang tên mới

| Cũ | Mới |
|---|---|
| Kinh đô, cấp Điện | Thành phố, cấp **Tháp chỉ huy** |
| Lũ, mùa lũ | **Nước dâng**: đập thượng nguồn do máy THỦY-X điều khiển xả nước |
| Đê, cống đê, phù sa | Đê, cửa xả, phù sa |
| Đêm yêu tinh | **Đêm bão từ**: sinh vật phát quang lên bờ, máy móc chập chờn |
| Phát rừng theo khoảnh | **Khai hoang** |
| Cây dại, tảng đá | Bụi cây đột biến, khối bê tông đổ nát |
| Hội Tết | **Tết** (giữ), thôi kể truyện Lang Liêu; cây nêu có đèn |
| Đố sử | **Đố khoa học và địa lý Việt Nam** (giữ mã câu, thay nội dung) |
| Phó bản | **Chiến dịch** |
| Dã ngoại | **Thám hiểm**, 10 vùng |
| Lôi đài | **Đấu trường mô phỏng**, 50 tầng |
| Đấu thành | **Đột kích thành** |
| Giặc chung | **Hạm đội Vô Cực đánh tỉnh** |
| Trừ yêu | **Săn quái vương** |
| Thần thú | **Bạn đồng hành** (máy) |
| Rèn binh khí | **Nâng cấp vũ khí** |
| Doanh trại, doanh | Căn cứ, **phân đội** |
| Dân gánh hàng | Dân đẩy xe hàng, robot vận chuyển |
| Nhà thuốc nam | **Trạm y tế** |

## 7. Truyện năm chương

1. **Trạm Ngã Ba.** Hải tặc sông **Quạ Đen** tới cướp lõi năng lượng của trạm. Trong kho cũ, robot chiến đấu **T-07**, dân gọi là **Bé Sắt**, tỉnh dậy. Được nạp thêm hợp kim, Bé Sắt lớn dần thành người máy khổng lồ, cưỡi xe chiến phun lửa, đánh tan Quạ Đen. *(Luật chương 1.)*
2. **Nước dâng.** Máy điều khiển đập thượng nguồn **THỦY-X** nổi loạn. Nó xả nước đòi thành phố nộp lõi năng lượng, kèm quái đột biến dưới sông. Kỹ sư địa chất **Vũ Sơn** dùng máy địa chấn nâng khối đất, cùng dân đắp đê. Sau cùng anh vào tận đập tắt THỦY-X. *(Luật chương 2: lũ, đê, thủy quái, lễ vật thành "linh kiện cho máy địa chấn".)*
3. **Thành Khiên.** Tập đoàn khai khoáng **Hắc Diệu** muốn chiếm mỏ dưới thành phố. Tổng chỉ huy phòng thủ **Vân Phong** dựng ba vòng tường khiên xoắn ốc. Kỹ sư vũ khí **Lãm** chế pháo hạt **Kim Quang** từ lõi cổ dưới hồ, nơi rùa máy cổ **Kim Quy-0** canh giữ. *(Luật chương 3: vòng thành, nỏ thần, đêm bão từ.)*
4. **Mã khóa.** Kỹ sư trẻ **Kael** của Hắc Diệu giả làm người tị nạn, kết thân với **Vân Nhi**, con gái Tổng chỉ huy. Anh ta tráo mã khóa pháo Kim Quang. Pháo câm, Thành Khiên thất thủ. Vân Phong đưa dân chạy ra biển trên tàu Kim Quy-0. *(Luật chương 4: lầu nỏ, thủy binh, màn cầm cự.)*
5. **Thành Lam.** Hai chị em phi công **Lam Hoa**, **Lam Nguyệt** lái hai cỗ máy bốn chân, gọi dân quân khắp vùng giành lại thành phố. Lúc ấy **Quân đoàn máy Vô Cực**, mạng máy chiến tranh tự trị còn sót từ trước Đại Thủy, thức dậy. Nó đem hạm đội và chỉ huy **VARN-9** tới. *(Luật chương 5.)*

Hết truyện: thành phố yên ổn, mở Thám hiểm, Đấu trường, bản đồ Việt Nam như hiện nay.

## 8. Nhân vật

### Tướng truyện

| Mã | Mới | Dáng | Kỹ năng (luật giữ, đổi tên và hiệu ứng) |
|---|---|---|---|
| `lacTuong` | **Đội trưởng Khang** | giáp nhẹ, súng trường, mũ có hoa văn trống đồng | Trống trận → **Lệnh xung phong** |
| `giong` | **Bé Sắt (T-07)** | robot nhỏ → thiếu niên máy → người máy khổng lồ, cưỡi xe chiến bánh xích phun lửa | Quét tre → **Quét plasma** |
| `sonTinh` | **Kỹ sư Vũ Sơn** | áo bảo hộ, gậy địa chấn | Dời non → **Nâng khối đất**; Bốc đồi → **Khối đá rơi** |
| `anDuong` | **Tổng chỉ huy Vân Phong** | áo choàng chỉ huy, súng Kim Quang | Nỏ thần → **Pháo Kim Quang**; Rùa Vàng → **Khiên Kim Quy** |
| `caoLo` | **Kỹ sư Lãm** | kính bảo hộ, súng liên thanh | Nỏ liên châu → **Đạn liên thanh**; Lệnh bắn |
| `trungTrac`, `trungNhi` | **Lam Hoa, Lam Nguyệt** | lái cỗ máy bốn chân | Voi xung trận → **Xung kích**; Hiệu triệu → **Gọi dân quân** |

Phe đối địch trong truyện: THỦY-X, Kael, Vân Nhi (không ra trận), chỉ huy Hắc Diệu **Đốc công Krell**, chỉ huy quân Vô Cực **K-7** (thay Tô Định, bỏ chạy như cũ), **VARN-9** (thay Mã Viện).

### Bốn sĩ quan (thay bốn nữ tướng)

**Mai Anh** (lính khiên), **Thảo Vy** (xạ thủ), **Hà Linh** (cỗ máy), **Bảo Ngọc** (pháo thủ).

### Năm tướng Thám hiểm

| Mã | Mới | Kỹ năng |
|---|---|---|
| `baTrieu` | **Hạ Vy**, cưỡi báo máy trắng | **Lưỡi chém sóng** |
| `trieuQuangPhuc` | **Bóng**, trinh sát tàng hình | **Áo tàng hình** |
| `maiThucLoan` | **Thợ mỏ Cường**, búa máy | **Hô hào thợ mỏ** |
| `ngoQuyen` | **Thuyền trưởng Hải**, cưỡi mô tô nước | **Bãi cọc từ** |
| `lyThuongKiet` | **Giáo sư Minh Triết**, trượng sóng âm | **Bài ca thành phố** (hồi máu quân ta, giặc yếu đi) |

### Sáu anh hùng mô phỏng (thay tướng truyền thuyết, về qua Đấu trường)

| Mã | Mới | Kỹ năng |
|---|---|---|
| `thachSanh` | **Thợ săn Khôi** | **Sóng âm ru ngủ** |
| `coTam` | **Bé Sẻ**, nuôi chim máy | **Đàn chim máy** |
| `chuDongTu` | **Lão Ngư** | **Gậy hồi sinh** |
| `lieuHanh` | **Y sĩ Thanh Lam** | **Quạt gió từ** |
| `lacLongQuan` | **Long Vệ**, người máy hình rồng | **Diệt quái biển** |
| `auCo` | **Phượng Vệ**, người máy hình phượng | **Trăm mầm máy** |

### Quân ta

| Mã | Mới |
|---|---|
| `giao` | **Lính khiên** (khiên năng lượng, dùi điện) |
| `cung` | **Xạ thủ** (súng laser) |
| `voi` | **Cỗ máy bốn chân** |
| `no` | **Pháo thủ** (súng ray, quỳ một gối khi bắn) |
| nghĩa binh | **Dân quân** |

### Giặc

| Mã | Mới |
|---|---|
| `an` | **Hải tặc Quạ Đen** (áo đen, mặt nạ quạ, xuồng máy) |
| `thuy` | **Quái đột biến** (cua giáp, cá phun axit, lươn điện) |
| `yeu` | **Sinh vật bão từ** |
| `trieu`, `thuyBinh` | **Tập đoàn Hắc Diệu**: lính đánh thuê, tàu đổ bộ |
| `han`, `thuyHan` | **Quân đoàn máy Vô Cực**: người máy giáp trắng đỏ, hạm đội, tàu mẹ (thay lâu thuyền) |

Giặc các vùng Thám hiểm (thay quân Ngô, Lương, Đường, Nam Hán, Tống): người máy hoang, băng săn trộm, giáo phái Bão, hải tặc biển, tàn quân Hắc Diệu. Mười bốn thú rừng giữ, thêm nét đột biến (đốm phát quang, giáp).

### Bạn đồng hành (thay thần thú)

`thuLac` **Chim Lạc máy**, `thuNgua` **Ngựa máy**, `thuGa` **Gà chọi máy**, `thuRua` **Rùa máy**, `thuRong` **Rồng máy**.

### Năm quái vương (thay Trừ yêu)

Chằn tinh → **Trăn nham thạch**; đại bàng tinh → **Đại bàng điện**; ngư tinh → **Cá voi giáp**; hồ ly → **Cáo ảo ảnh**; mộc tinh → **Cây đột biến**. Luật giữ y như cũ.

## 9. Nơi chốn

- **Mười vùng Thám hiểm**, thay tên nơi có trận lịch sử:
  1. Rừng Tre Cũ;
  2. Bãi Phế Liệu;
  3. Đồi Ăng-ten;
  4. Hang Đá Vôi;
  5. Đầm Lầy Xanh;
  6. Rừng Tinh Thể (thay Núi Nưa);
  7. Đầm Phát Quang (thay Dạ Trạch);
  8. Cao Nguyên Gió (thay Núi Vệ);
  9. Cửa Sông Sắt (thay Bạch Đằng);
  10. Thành Phố Chìm (thay Như Nguyệt).

  Mỗi vùng giữ luật, chỉ đổi tên và dáng.
- **Nền bãi chiến:** đổi tên theo chỗ trong truyện mới:
  - Hát Môn → Bến Cũ;
  - Luy Lâu → Thành Hắc Diệu;
  - Lãng Bạc → Đầm Sương;
  - Cấm Khê → Khe Núi Cuối;
  - Mộ Dạ → Mũi Biển.

## 10. Công trình

Dáng chung "Đông Sơn tương lai":
- mái cong hình thuyền như nhà sàn, nhưng bằng kim loại và pin mặt trời;
- hoa văn trống đồng phát sáng trên tường;
- cột thép, cửa kính lam.

Mỗi loại vẫn một dáng riêng.

| Mã | Cũ | Mới |
|---|---|---|
| `dien` | Điện | **Tháp chỉ huy** (trạm năng lượng cũ, tháp ăng-ten, sân chỉ huy có ghế chỉ huy) |
| `ruong` | Ruộng lúa | **Ruộng lúa tự động** |
| `ruongNep` | Ruộng nếp | **Ruộng nếp** |
| `vuon` | Vườn đậu lá dong | **Vườn đậu lá dong thủy canh** |
| `chuongLon` | Chuồng lợn | **Trại chăn nuôi** |
| `bep` | Bếp gói bánh | **Bếp bánh Tết** |
| `ben` | Bến chợ thuyền | **Bến hàng** (xuồng máy chở hàng) |
| `nhaSan` | Nhà sàn | **Nhà sàn mô-đun** (chống nước dâng) |
| `baiDa` | Bãi đất đá | **Bãi tái chế vật liệu** |
| `loRen` | Lò rèn | **Xưởng hợp kim** |
| `xuongMoc` | Xưởng mộc | **Xưởng tre ép** |
| `kho` | Kho | **Kho silo** |
| `langChai` | Làng chài | **Làng chài** (thuyền máy) |
| `benKhoi` | Bến thuyền khơi | **Cảng tàu khơi** |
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
| `de`, `congDe` | Đê, cống đê | **Đê, cửa xả** |
| `cau`, `cauSongDa`, `cauSongThao` | Cầu | **Cầu thép** |
| `donBien` | Đồn biên | **Tiền đồn** |
| `banLang` | Bản làng | **Bản làng** (người sống sót bên kia sông) |
| `denPhuDong` | Đền Phù Đổng | **Đài Bé Sắt** |
| `denTanVien` | Đền Tản Viên | **Đài Vũ Sơn** |
| `denCoLoa` | Đền Cổ Loa | **Đài Kim Quang** |
| `denCuong` | Đền Cuông | **Đài Kỹ sư Lãm** |
| `denHatMon` | Đền Hát Môn | **Đài Song sinh** |
| `denRongTien` | Đền Rồng Tiên | **Đài Đại Thủy** (tưởng nhớ người mất trong Đại Thủy) |

Sáu đài là **đài tưởng niệm, không phải nơi thờ cúng**. Luật cộng thưởng giữ nguyên.

| Mã | Cũ | Mới |
|---|---|---|
| `hoKimQuy` | Hồ Kim Quy | **Hồ Kim Quy-0** (rùa máy cổ bơi quanh) |
| Đường đất, sỏi, đá, gạch | | Đường đất, sỏi, **bê tông, gạch lát** |
| Trang trí | Cây đa, giếng, ao, sân trống đồng, hoa, cờ, đống rơm | **Giữ**: cây đa, giếng bơm, ao, **sân trống đồng phát sáng**, hoa, cờ, đống rơm |

**Mái theo cấp:**
- cấp 1–5: mái tôn cong hình thuyền;
- cấp 6: viền đèn đỏ;
- cấp 7: mái pin mặt trời;
- cấp 8: viền vàng;
- cấp 9: dải hoa văn trống đồng phát sáng;
- cấp 10: chim Lạc máy đầu nóc.

Cấp 6–10 vẫn to dần mà không tràn ô.

## 11. Cảnh và giao diện

- **Màu:** giữ cỏ, sông, rừng nhiệt đới như hiện nay; thêm đèn, kính lam, kim loại. Ban đêm thành phố sáng đèn (dùng lại `duoc.ts`, đuốc thành đèn đường).
- **Rừng:** giữ rừng hiện có, xen cây đột biến phát quang ban đêm.
- **Núi phông nền:** giữ dãy núi đá vôi, thêm tháp điện gió đổ, thành phố chìm xa xa ngoài biển.
- **Người:** giữ chibi đầu to.
  - Mũ lông chim → mũ bảo hộ, tai nghe.
  - Miện lá của các tướng → mũ chỉ huy có hoa văn trống đồng.
  - Dân ăn mặc theo nghề kiểu tương lai: áo bảo hộ, áo chàm có đèn.
- **Khung giao diện:** khung đồng thau giữ dáng, đổi thành kim loại xước có hoa văn trống đồng phát sáng. Rồng ở mép trên đổi thành rồng máy.
- **Màn hình vào game:** mặt trống đồng quay, chim Lạc máy bay vòng, tên **Đất Việt 2350**.
- **Ảnh chiêu, ảnh khung** vẽ bằng AI: vẽ lại theo chủ đề mới.

## 12. Thứ tự làm

Rủi ro nằm ở tên và chữ, nên làm chữ trước. Xong giai đoạn 1 thì trong game không còn tên người, sự kiện lịch sử, dù hình chưa đổi.

| Giai đoạn | Việc | PR |
|---|---|---|
| 0 | Thiết kế (bản này), tóm tắt vào `docs/thiet-ke.md` | 1 (đã làm) |
| 1. Chữ | Đổi toàn bộ `vi.ts` theo nhóm (giao diện chung và tài nguyên; truyện chương 1–5; tướng, kỹ năng, đồ; dã ngoại, Lôi đài, Việt Nam, Trừ yêu), `loiDan.ts`, `cauDo.ts` (giữ mã câu), tên game, trang quyền riêng tư | 4–5 |
| 2. Cảnh chung | Màu, đèn, núi, khung giao diện, biểu tượng, màn hình vào game | 3 |
| 3. Công trình | Vẽ lại theo nhóm: (a) Tháp chỉ huy, nhà ở, kho; (b) nông nghiệp, Tết; (c) sản xuất; (d) quân sự, tường, tháp; (e) sáu đài, hồ; (f) bến, cảng, đảo, cầu; chạy `anh-cong-trinh.mjs` | 6 |
| 4. Nhân vật | (a) dân; (b) quân ta; (c) giặc theo phe; (d) tướng truyện; (e) tướng Thám hiểm, anh hùng mô phỏng, sĩ quan; (f) bạn đồng hành, quái, quái vương; chạy `anh-do.mjs`, `anh-thu.mjs` | 6–8 |
| 5. Hiệu ứng | 22 hiệu ứng kỹ năng, bãi chiến, vật cản, ảnh chiêu | 2–3 |
| 6. Dọn | Tìm tên thật còn sót (chữ, tên tệp ảnh, tài liệu, `CLAUDE.md`); sửa `docs/thiet-ke.md` theo thế giới mới | 1 |

Tổng chừng 23–27 PR. Mỗi PR chạy đủ test và build; sửa hình thì chụp kiểm tra. Phần chơi qua máy chủ giữ chạy trong lúc đổi (chủ dự án không yêu cầu tắt).
