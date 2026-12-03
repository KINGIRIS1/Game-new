# Rà soát toàn dự án: cốt truyện, giao diện, tính năng (chủ dự án đã chọn, đang làm)

Ngày rà: 30/11/2026, trên `main` sau PR #161. Tài liệu này chỉ đề xuất, chưa sửa luật hay code. Mỗi mục có bằng chứng (tệp:dòng) để kiểm lại. Chủ dự án chọn phương án nào thì sửa `docs/thiet-ke.md` cùng lúc với code, như mọi lần.

## Chủ dự án đã chọn (30/11/2026)

Chủ dự án chọn cả sáu phương án khuyên dùng ở mục "Cần chủ dự án chọn" cuối tài liệu:

1. **Ngai vàng đổi người theo chương**: Vua Hùng chương 1–2, An Dương Vương chương 3–4, Trưng Trắc từ màn 36; Vua Hùng thành tượng thờ sau ngai; tên Điện theo kinh đô (A4.2 phương án A, đợt 4). Khi làm, tượng đặt trên bệ đá bên ngai thay vì sau ngai, vì camera nhìn chéo dọc trục Điện nên sau ngai bị tựa ngai che; chờ chủ dự án xác nhận chỗ này.
2. **Khoảng trống chương 4 → 5 chỉ sửa lời**: "Hết phần hai", trong khoảng trống chỉ có lũ, Lạc tướng giữ thay Cao Lỗ, lời nhiệm vụ Điện 9 mới; không đổi số nhiệm vụ (A4.3 phương án A, đợt 3). Khi làm có chỉnh hai chỗ nhỏ: màn hình kết chương 4 tên "Hết thời Văn Lang, Âu Lạc" (game không có "phần một"); trong khoảng trống Cao Lỗ vẫn cùng Lạc tướng giữ kinh đô (mới mất nước, chưa qua hai trăm năm, bỏ Cao Lỗ thì giữ lũ khó hơn hẳn), vào chương 5 thì Cao Lỗ hiển linh (hào quang, đứng chầu sân Điện). Chủ dự án đã duyệt hai chỗ chỉnh này (30/11).
3. **Có đoạn mở đầu Con Rồng cháu Tiên**, kể đầu game; người chơi cũ không kể lại (A4.5, đợt 3).
4. **Tướng dã ngoại, tướng truyền thuyết chỉ ghi rõ nơi đánh** (dã ngoại, Lôi đài); không đổi luật (C4.3 vế sau, đợt 2).
5. **Dời mốc mở, ai đã mở thì giữ** (C4.2). Phần dã ngoại, thần thú sang chương 2 làm luôn ở đợt 1 vì cùng một chỗ trong code; bản đồ Việt Nam, giặc chung sang chương 3 và nút Đấu thành từ Điện 5 để ở đợt 8 như lộ trình.
6. **Làm đợt 1, 2, 3 lần lượt**, mỗi đợt một PR.

Mức nặng: 🔴 người chơi thấy ngay, mâu thuẫn rõ; 🟠 lộn xộn, khó hiểu; 🟢 nhỏ, sửa chữ là xong.

## Tóm tắt

1. **Cốt truyện đúng thứ tự truyền thuyết ở năm chương**, lời kể tốt. Chỗ hỏng nằm ở **mối nối giữa các chương** và **phần sau truyện**: người chơi là ai, kinh đô tên gì, ai ngồi ngai, và sau "Hết truyện" thì đang ở thời nào.
2. **Hai lần "Hết truyện"** và một khoảng trống giữa chương 4 và chương 5: nước Âu Lạc đã mất mà kinh đô vẫn bị quân Triệu đánh, Cao Lỗ giữ thành hơn hai trăm năm.
3. **Dã ngoại chỉ khóa theo cấp chung, không theo chương**: người chơi chăm treo máy có thể đánh Thủy Tinh, Triệu Đà, Mã Viện, đón Bà Triệu trước khi truyện kể tới. Đây là lỗi duy nhất làm **truyện kể sai thứ tự** thật sự.
4. Giao diện và tính năng: xem phần B, C (ghép từ hai lượt rà riêng).

---

## A. Cốt truyện

### A1. Dòng truyện hiện có

| Thứ tự | Đoạn | Thời (truyền thuyết, sử) | Người chơi là | Kinh đô gọi là |
|---|---|---|---|---|
| Chương 1 | Giặc Ân, Gióng, Phù Đổng Thiên Vương | Hùng Vương thứ 6 | Vua Hùng | Phong Châu |
| xen | Bên kia sông (Điện 4) | | Vua Hùng | Phong Châu |
| xen | Bánh chưng bánh giầy, kể "chuyện xưa" | Hùng Vương thứ 6 (chính đời ấy) | Vua Hùng | |
| Chương 2 | Sơn Tinh, Thủy Tinh | Hùng Vương thứ 18 ("mười hai đời sau") | Vua Hùng | Phong Châu |
| Chương 3 | Cột đá thề, Cổ Loa, nỏ thần | ~257 TCN | An Dương Vương | (không đổi tên) |
| Chương 4 | Mỵ Châu, Trọng Thủy | ~179 TCN | An Dương Vương | (không đổi tên) |
| **Hết truyện lần 1** | "nước Âu Lạc rơi vào tay Triệu Đà" | | (không ai) | |
| khoảng trống | Điện 9, công trình cấp 9 | | Cao Lỗ cầm quân | |
| Chương 5 | Hai Bà Trưng | 40–43 | "hai Bà", rồi Trưng Vương | Mê Linh |
| **Hết truyện lần 2** | Hai Bà gieo mình sông Hát | | (không ai) | |
| Sau truyện, dã ngoại | Bà Triệu → Triệu Quang Phục → Mai Thúc Loan → Ngô Quyền → Lý Thường Kiệt | 248 → 1077 | "bệ hạ" | |
| Sau truyện, Lôi đài | Thạch Sanh, Cô Tấm, Chử Đồng Tử, Liễu Hạnh, Lạc Long Quân và Âu Cơ | không theo thời: Hùng Vương 3, thế kỷ 16, thuở khởi thủy | "bệ hạ" | Lôi đài Phong Châu |

### A2. Điểm chưa hợp lý

**🔴 1. Người chơi là ai, ai ngồi ngai.**
- Điện tên "Điện Vua Hùng", lời tả "Nơi Vua Hùng trị nước" (`src/text/vi.ts:63-65`), và Vua Hùng ngồi ngai suốt năm chương (`src/render/congTrinh/dien.ts:660`, không xét chương). Từ chương 3 Vua Hùng đã truyền ngôi cho Thục Phán (`vi.ts` đoạn `cotDa`), chương 5 người trị vì là Trưng Vương.
- Lôi đài ghi "Vua Hùng mở hội tỉ võ trước sân chầu" (`vi.ts:1906-1907`) ở mọi chương.
- Bảng Việt Nam: "Bệ hạ vẫn là vua ở kinh đô mình, đồng thời chọn một tỉnh và giữ một chức Bồ chính" (`vi.ts:1679`). Bồ chính thời Văn Lang là người coi làng, vua kiêm chức ấy là lạ.
- Sau Hết truyện chương 5, Hai Bà đã mất mà Lạc hầu vẫn "Tâu bệ hạ" ở đoạn Bà Triệu, Ngô Quyền, Thạch Sanh… (`vi.ts` đoạn `baTrieu` tới `lacLongQuan`). "Bệ hạ" lúc này là ai thì game không nói.

**🔴 2. Hai lần "Hết truyện" và khoảng trống chương 4 → 5.**
- Màn hình Hết truyện chương 4 nói "nước Âu Lạc rơi vào tay Triệu Đà" (`vi.ts` đoạn `hetTruyen`). Nhưng sau đó kinh đô vẫn bị quân Triệu và thủy binh Triệu đánh thay phiên (`src/game/game.ts:1871-1875`, `nextFoe`), Cao Lỗ cầm quân giữ (đoạn `ngocTrai`).
- Nhiệm vụ Điện 9 mở bằng câu "Truyện xưa đã kể xong, kinh đô vẫn còn đó" (`vi.ts` quest `dien9`). Người chơi dễ tưởng game đã hết, rồi chương 5 lại hiện ra sau hai nhiệm vụ nâng cấp.
- Chương 5 cần Cao Lỗ giữ kinh đô khi cả Hai Bà kiệt sức: Cao Lỗ vẫn cầm quân sau hơn hai trăm năm. An Dương Vương thì truyện nói rõ đã "hiển linh"; Cao Lỗ thì không câu nào nói vậy (đoạn `ngocTrai`, `meLinh`).

**🔴 3. Dã ngoại phá thứ tự truyện.** Map dã ngoại chỉ khóa theo cấp chung (`src/game/daNgoai.ts:196`, `DA_MAP` ở `src/game/defs.ts:2977-3100`), mà dã ngoại mở từ khi có tướng đầu tiên (chương 1) và cấp chung tăng cả lúc treo máy.
- Map 2 boss Thủy Tinh (cổng cấp 10), map 3 gà trắng nghìn năm (cấp 20), map 4 Triệu Đà (30), map 5 Mã Viện (40): người chơi có thể hạ trùm trước khi truyện giới thiệu.
- Thần thú về khi hạ boss map 1–4 (`src/game/thanThu.ts:42-46`): Rùa Vàng về làm thú nuôi trước đoạn "Rùa Vàng hiện lên" của chương 3.
- Map 6–10 (cấp 50–90): Bà Triệu (năm 248) có thể về trước Hai Bà Trưng (năm 40). `pendingStory` lấy đoạn đầu tiên đủ điều kiện (`src/game/story.ts:118-120`), nên đoạn "Bà Triệu" sẽ kể chen giữa chương 3, 4. Câu cuối Hết truyện chương 5 ("Hơn hai trăm năm sau, ở núi Nưa…") khi ấy thành nói lại chuyện đã kể.

**🟠 4. Một kinh đô, ba tên, không có câu chuyển.**
- Màn hình vào game: "Dựng kinh đô Phong Châu" (`vi.ts:1588`). Chương 3 đắp thành Cổ Loa ngay quanh Điện ở ngã ba Bạch Hạc, Mỵ Châu "ngắm sông Hoàng" (đoạn `cauHon`). Chương 5 gọi là Mê Linh.
- Màn 35 "Thành Cổ Loa: quân Hán chiếm thành Cổ Loa xưa của An Dương Vương. Hai Bà dẫn nghĩa quân lấy lại thành" (`vi.ts:732`), trong khi ba vòng thành Cổ Loa đang đứng nguyên trong kinh đô của người chơi.
- Chương 5 mở đầu "nước ta bị nhà Hán đô hộ" nhưng người chơi có ngay một kinh đô độc lập, đủ Điện, thành, tướng.

**🟠 5. Bánh chưng bánh giầy kể như chuyện xưa mà lại là chuyện đời này.** Lạc hầu kể "Thuở trước, có đời vua Hùng dẹp yên giặc Ân xong…" (đoạn `langLieu`), mà chính người chơi (Hùng Vương thứ 6) vừa dẹp giặc Ân. Người nói "Vua Hùng" trong đoạn ấy truyền ngôi cho Lang Liêu, tức người chơi truyền ngôi mà không ai để ý.

**🟠 6. Chương 4: màn đánh trước, truyện kể sau.** Màn 29 đã viết "Triệu Đà kéo đại quân sang" (`vi.ts:726`), màn 31 đã viết "Nỏ thần không còn thiêng… Cao Lỗ giữ cổng cho vua cùng Mỵ Châu lên ngựa" (`vi.ts:728`). Đoạn "Lông ngỗng" kể đúng những việc ấy ("vua vẫn ung dung ngồi đánh cờ…") nhưng chỉ hiện sau khi thắng màn 31 (`src/game/caoLo.ts:18`). Người chơi đánh xong cảnh vua bỏ chạy rồi mới nghe kể vua còn đang đánh cờ.

**🟠 7. Thần thú trùng với nhân vật truyện** (`THAN_THU` ở `defs.ts:2022-2032`).
- Ngựa sắt đã là ngựa Gióng cưỡi trong mọi trận, có tượng ở Đền Phù Đổng; nay thêm một con ngựa sắt làm thú nuôi, cho ăn sắt.
- Rùa Vàng là thần Kim Quy: kỹ năng của An Dương Vương, đã đưa vua xuống biển, đang bơi ở Hồ Kim Quy; nay thêm một Rùa Vàng thú nuôi cho ăn vỏ ốc, có lúc hai Rùa Vàng cùng ở kinh đô.
- Gà chín cựa là lễ vật Sơn Tinh đã dâng.

**🟠 8. Gốc tích dân tộc đặt ở cuối.** Lạc Long Quân và Âu Cơ (thuở khởi thủy, tổ của các vua Hùng) là tầng 49, tầng gần chót của Lôi đài (`TT_TANG` ở `defs.ts:1308`), Đền Rồng Tiên mở khi Điện 10 ở chương 5. Truyện Con Rồng cháu Tiên lẽ ra là lời mở đầu, giải thích vì sao có "Điện Vua Hùng".

**🟢 9. Lôi đài mở 10 tầng mỗi chương** (`src/game/loiDai.ts:1155`): Chử Đồng Tử (đời Hùng Vương thứ 3) về ở chương 3, Mẫu Liễu Hạnh (thời Lê) ở chương 4. Chấp nhận được nếu coi Lôi đài là chốn "ngoài thời gian", nhưng game chưa nói vậy.

**🟢 10. Chữ.**
- "Mị Nương" (chữ i) cạnh "Mỵ Châu" (chữ y) (`vi.ts` `speakers`). Nên chọn một lối viết.
- "Bệ hạ" viết hoa ở Lôi đài (`vi.ts` `tuanMoiBac`), viết thường ở mọi chỗ khác.
- Đoạn `kenRe`: Lạc hầu nói "để Lạc tướng giành voi, gà, ngựa", nhưng màn 9–11 Gióng hiển linh ra trận.
- Đồn bên kia sông bậc 2 là tôm binh, cá sấu đóng đồn trên cạn (`src/game/benKia.ts:420-425`); chương 5 không có đồn nào của quân Hán.

**🟢 11. Biển đảo và bản đồ 34 tỉnh là nội dung thời nay đặt vào thời Văn Lang.** Chủ dự án đã chọn có, giữ nguyên. Chỉ đề xuất lời kể cho khỏi lệch thời: tên Hoàng Sa, Trường Sa ghi kèm "(tên đời sau)" ở lần đầu, bảng Việt Nam nói rõ đây là "non sông đời nay" (xem B3).

### A3. Đề xuất sắp xếp lại

Ý chính: **một kinh đô đất tổ, mỗi chương là một đời người giữ nó.** Giữ nguyên năm chương, chỉ thêm lời mở, sửa mối nối và khóa phần sau truyện theo thời.

| Phần | Đoạn | Đổi gì |
|---|---|---|
| **Mở đầu** (mới, 4 thẻ, không đánh) | Con Rồng cháu Tiên | Lạc Long Quân, Âu Cơ, trăm trứng, con trưởng làm Hùng Vương đóng đô Phong Châu. Kể trước đoạn `mo`. Đền Rồng Tiên và tầng 49 về sau nhắc lại đoạn này. |
| **Phần một: Văn Lang** | Chương 1 Gióng | Giữ. |
| | Bánh chưng bánh giầy | Kể như việc đang xảy ra: vua (người chơi) mở cuộc thi lễ vật, truyền ngôi cho Lang Liêu. Câu cuối: "Các đời Hùng Vương nối nhau giữ đất Phong Châu". Thành cầu nối tự nhiên sang "mười hai đời sau" của chương 2. |
| | Chương 2 Sơn Tinh | Giữ. |
| **Phần hai: Âu Lạc** | Chương 3 | Đoạn `cotDa` thêm một câu: Thục Phán đắp thành mới ngay trên đất kinh đô cũ, gọi là Loa Thành. Kinh đô đổi tên Cổ Loa. Từ đây ngai thuộc An Dương Vương; Vua Hùng thành tượng thờ trong Điện (đúng lời thề giữ đền thờ các vua Hùng). |
| | Chương 4 | Dời đoạn "Lông ngỗng" lên lúc thắng màn 30 (trước màn 31), để màn 31, 32 đánh sau khi đã nghe kể. Màn hình kết đổi tên "Hết phần hai: Âu Lạc". |
| **Phần ba: Bắc thuộc** | Khoảng trống (Điện 9) | Hai cách, xem A4. |
| | Chương 5 | Kinh đô là đất của Lạc tướng Mê Linh (đúng sử: thời đầu nhà Hán vẫn để Lạc tướng coi đất). Đổi màn 35 thành "lấy lại Cổ Loa" ở ngoài kinh đô hoặc nói rõ là "thành Cổ Loa phía đông". Từ màn 36 ngai thuộc Trưng Vương. Cao Lỗ có hào quang hiển linh như An Dương Vương. |
| **Hết truyện** | sau màn 40 | Chỉ một màn hình "Hết truyện" thật, ở đây. |
| **Sau truyện: Anh linh các đời** | Dã ngoại map 6–10, Lôi đài | Một thẻ mở đầu nói rõ: kinh đô thành đất thiêng, anh linh các đời về chầu; "bệ hạ" là người giữ đất tổ đời nay. Map 6–10 chỉ mở sau Hết truyện; map 2–5 mở theo chương (xem A4). |

### A4. Hướng xử lý cụ thể (xếp theo việc nên làm trước)

1. **Khóa dã ngoại theo chương** (🔴 3, sửa luật nhỏ; đã làm ở đợt 1): cổng map 2–5 cần đã vào chương 2–5 (map 3 thêm thắng màn 19, map 5 thêm thắng màn 37, để trùm và Rùa Vàng không tới trước truyện), map 6–10 cần đã hết truyện chương 5, ngoài cấp chung như cũ. Thêm điều kiện vào `quaCong`, `chonMap` (`src/game/daNgoai.ts`), lời khóa ở `vi.daNgoai`. Treo máy vẫn tích cấp, chỉ chặn cổng. Bản lưu cũ đã vượt thì giữ nguyên, không lùi.
2. **Ai ngồi ngai** (🔴 1): chọn một trong hai:
   - (A, khuyên dùng) ngai đổi người theo chương: Vua Hùng chương 1–2, An Dương Vương chương 3–4, Trưng Trắc từ màn 36; Vua Hùng thành tượng thờ có lư hương trên thềm sau ngai. Tên công trình đổi theo: "Điện Vua Hùng" → "Điện Cổ Loa" → "Điện Mê Linh", hoặc gọi chung "Điện" và ghi tên kinh đô ở dòng phụ.
   - (B, nhẹ hơn) giữ Vua Hùng trên ngai nhưng đổi lời: từ chương 3 Điện là "Điện thờ Vua Hùng", vua đời nay ngồi chầu bên cạnh. Chỉ sửa chữ và một dáng.
3. **Khoảng trống chương 4 → 5** (🔴 2): chọn một trong hai:
   - (A, khuyên dùng, không đổi số nhiệm vụ) màn hình kết chương 4 đổi thành "Hết phần hai", câu cuối báo trước chương 5; nhiệm vụ Điện 9 đổi lời thành "Hơn hai trăm năm trôi qua, Lạc tướng giữ đất cũ…"; trong khoảng ấy giặc tới kinh đô chỉ là lũ (thôi quân Triệu), tướng giữ là Lạc tướng thay Cao Lỗ.
   - (B) vào chương 5 ngay khi xem Hết truyện chương 4 (phương án C chủ dự án đã cân nhắc ở chương 5): phải chèn nhiệm vụ, nâng bản lưu.
4. **Dời "Lông ngỗng"** (🟠 6): `LONG_NGONG_AT` từ 31 xuống 30 (`src/game/caoLo.ts:18`), sửa lời màn 29 bớt câu "Triệu Đà kéo đại quân sang" (để đoạn truyện nói). Test `caoLo.test.ts` canh thứ tự truyện cần sửa theo.
5. **Lời mở Con Rồng cháu Tiên, sửa Lang Liêu, thẻ "Anh linh các đời"** (🟠 5, 8, 🔴 1): chỉ thêm, sửa chữ ở `vi.stories` và `STORY_ORDER`. Người chơi cũ đã xem `mo` thì không kể lại lời mở (như cách bản lưu 5 bỏ qua đoạn mở đầu).
6. **Thần thú** (🟠 7; đã làm ở đợt 10): đổi tên cho khỏi trùng mà không đổi dáng: "Ngựa sắt con" (đúc theo mẫu ngựa Gióng), "Rùa con Kim Quy", giữ gà chín cựa, chim Lạc, rồng. Lời giới thiệu mỗi thú nói rõ quan hệ với nhân vật truyện.
7. **Chữ** (🟢 10): thống nhất Mị/Mỵ, "bệ hạ" viết thường, sửa câu Lạc tướng ở `kenRe`.

---

## B. Giao diện

Rà code `src/ui/` và chụp năm cảnh ở khổ `fold` (882×344): `chuong5`, `da-ngoai`, `loi-dai`, `viet-nam`, `vong-nut-dien5`.

### B1. Lối vào các chức năng (khi đã mở hết)

| Chức năng | Mở từ đâu | Dạng bảng |
|---|---|---|
| Doanh trại, luyện quân, giữ kinh đô | ô Quân ở Dock trái; vòng nút của trại | ngăn kéo, thẻ chữ dọc |
| Phó bản, thử thách, Huân công | ô Phó bản ở Dock trái; Huân công chỉ qua chip 🎖 trong đầu bảng Phó bản | phủ màn |
| Xây dựng | ô Xây dựng | ngăn kéo ba cột |
| Tướng (đồ, chỉ số, liên kết, cấp chung) | ô Tướng | ngăn kéo phủ màn |
| Truyện bốn tướng (Gióng, Sơn Tinh, An Dương Vương, Cao Lỗ) | vòng nút Điện, bảng Điện, cuối thẻ Chi tiết của bảng tướng | ngăn kéo |
| Nhiệm vụ, Sổ hướng dẫn, Hết truyện | ô Lạc hầu | ô bật trên Dock |
| Dã ngoại, Thần thú, Lôi đài, Việt Nam, Đấu thành | cột nút bên phải | phủ màn, **là một bước của bảng Phó bản** |
| Hội Tết | dòng tin, vòng Điện, vòng bốn công trình Tết, bảng Điện | ngăn kéo |
| Quần đảo | vòng bến khơi, bảng bến, dòng tin, bảng thợ | ngăn kéo |
| Bên kia sông, đánh đồn | chạm khoảnh bên kia sông; xếp quân ngay trong ngăn kéo | ngăn kéo |
| Tài khoản Google, lưu mây | màn hình vào game, Cài đặt, thẻ Đấu thật | ba chỗ |

Màn hình chính khi đã mở hết có 16–17 nút: dải trên 4, Dock 5 cộng nút xoay, cột phải 5, dòng tin 1–2.

### B2. Vấn đề

**🔴 1. Cột phải thực chất vẫn là bảng Phó bản.** Năm nút cột phải là năm bước `step` của `CampaignView` (`src/ui/hud.ts:445-453`). Phó bản là việc đi đánh mà lại nằm ở Dock trái. Huân công cộng sức cho mọi trận nhưng chỉ mở được bằng chip 🎖 trong bảng Phó bản (`hud.ts:2631`), năm bảng cột phải ẩn chip này (`hud.ts:2649-2650`). Thần thú chỉ dùng ở dã ngoại mà có nút riêng, còn bảng Dã ngoại lại không cho chọn thú đi theo (`src/ui/daNgoai.ts:96-104`).

**🔴 2. Lời Lạc hầu có thể mất, và bảy kênh nhắc chạy song song.**
- Sau mỗi thao tác, `commit()` gọi liền chín hàm gợi ý một lần (`src/main.ts:556-565`). Mỗi hàm đánh dấu đã nhắc rồi mới hiện dòng báo; dòng báo chỉ giữ 3 cái (`hud.ts:3015`), tắt sau 8–9 giây, không xem lại được.
- Bảy kênh: thẻ nhiệm vụ Lạc hầu, chín lời gợi ý một lần, chỉ tay `huongDan`, lời Lạc hầu trong thẻ màn, dòng tin, dòng báo, lời dân. Chỉ tay và lời gợi ý chỉ tránh trùng nhau ở ba chỗ (`main.ts:455, 490, 509`).
- Câu `vi.loiDai.hint` (`src/text/vi.ts:1995`) không được gọi ở đâu: người chơi tắt chỉ tay sẽ không được báo khi Lôi đài mở.

**🔴 3. Bảng truyện các tướng bị giấu sâu.** Khi trang bị đã mở, ô Tướng mở thẳng bảng đồ (`hud.ts:778-784`); lối sang truyện nằm cuối thẻ Chi tiết (`src/ui/trangBi.ts:463`): chạm ba lần rồi cuộn. Vòng nút tối đa 7 nút (`src/ui/vongNut.ts:52`), nút riêng bị cắt trước: ảnh `vong-nut-dien5` chỉ còn đúng một nút tướng (Gióng). Bốn nút tướng dùng chung một hình `tuong`.

**🟠 4. Nút chính phải cuộn mới thấy, tiêu đề lặp.** Ảnh `da-ngoai`, `loi-dai`: nút Vào map, Lên đài nằm dưới mép màn hình. Đầu bảng ghi "🌿 Dã ngoại", ngay dưới lại một dòng "🌿 Dã ngoại" (`src/ui/daNgoai.ts:96`); tương tự ở `thanThu.ts:55`, `dauThanh.ts:373, 385`.

**🟠 5. Năm kiểu khung bảng, năm kiểu thẻ.** Khung: ngăn kéo dưới, ngăn kéo phủ màn (bảng tướng), phủ màn `.campaign`, ô bật trên Dock, hộp thoại. Thẻ: chữ xếp dọc (doanh trại), cột biểu tượng đồng (Việt Nam), cặp nút (Đấu thật / Đánh thử), nút số chương, một nút bật qua lại (Chi tiết / Về túi). Cùng phần xếp quân `armyHtml` (`src/ui/campaign.ts:423`) khi nằm trong bảng phủ màn, khi trong ngăn kéo (`src/ui/benKia.ts:53`).

**🟠 6. Emoji lẫn biểu tượng đồng, một hình nhiều nghĩa.**
- Dock, cột phải, vòng nút dùng biểu tượng đồng (`nutNoi`); dải trên, đầu bảng, chip 🎖 vẫn là emoji. Đội ở bảng Dã ngoại là emoji 🎯🐘🚩 (ảnh `da-ngoai`), trong khi bảng tướng và Lôi đài dùng ảnh tướng.
- 🏯 vừa là Điện, Đấu thành, đồn đảo, Bồ chính biên; 🐉 vừa là Thần thú, Triệu Quang Phục, Lạc Long Quân; 📜 vừa là Lạc hầu vừa là Lý Thường Kiệt; 🥁 vừa là Lôi đài, Lạc tướng, Lời kể, Trống trận, sân trống đồng, đất Văn Lang.
- Biểu tượng đồng `xoay` dùng cho cả xoay camera lẫn xoay công trình; `phoBan` dùng cho Đồn đảo.

**🟠 7. Thuật ngữ không thống nhất.**
- Vòng nút ghi "Giữ thành" (`vi.ts:3173`) mà mở thẻ "Giữ kinh đô".
- Hai bộ tên tướng: "Gióng" (`vi.ts:3012`) và "Thánh Gióng" (`vi.ts:2772`); vòng nút ghi "An Dương".
- "Lạc hầu" vừa là người khuyên, vừa là ô nhiệm vụ, vừa là danh hiệu tỉnh (`vi.ts:1838`), vừa là nhân vật phải bảo vệ ở tầng Hộ giá Lôi đài.
- Thẻ "Bệ hạ" của bảng Việt Nam (`vi.ts:1682`) thật ra là tỉnh của mình.
- Lời "cường hóa đồ ở lò rèn" (`vi.ts:1378`, `2406`) sai chỗ: nút Cường hóa nằm trong bảng tướng.
- Sức mạnh rải ở bảy con số: Lực chiến, Huân công, Chiến công, cấp chung, thân, bậc binh khí, phúc lành.

**🟢 8. Màn hình chính chật ở 882×344** (ảnh `chuong5`): số "31/152" trên ô Quân bị cắt; nút Đấu thành đè góc khung đồng; nút xoay camera đè hình đôi hươu.

**🟢 9. Chữ viết cứng ngoài `vi.ts`**: "Cần Điện cấp" ở `hud.ts:1890`, `hud.ts:3087`, `campaign.ts:238`, `vongNut.ts:79`.

### B3. Đề xuất sắp xếp lại giao diện

1. **Hai cột theo việc.** Dock trái giữ việc ở kinh đô: Quân, Xây dựng, Tướng, Lạc hầu. Cột phải gom mọi việc ra trận: Phó bản, Dã ngoại, Lôi đài, Đấu thành, Việt Nam. Mỗi việc một bảng riêng, thôi làm bước của bảng Phó bản.
2. **Bảng Tướng là nhà của mọi thứ về tướng.** Thêm thẻ Truyện (bốn bảng truyện), thẻ Thần thú, thẻ Sức mạnh (Lực chiến, Huân công, cấp chung, liên kết, binh khí ở một chỗ, ghi rõ cái nào có tác dụng ở đâu). Bỏ nút Thần thú ở cột phải; bảng Dã ngoại có ô chọn thú đi theo. Vòng Điện chỉ còn một nút "Tướng".
3. **Một khuôn bảng.** Bảng nhiều cột thì phủ màn, bảng công trình thì ngăn kéo. Một kiểu thẻ (cột biểu tượng đồng như bảng Việt Nam). Nút chính bám đáy bảng, không phải cuộn. Bỏ dòng lặp tiêu đề.
4. **Sổ Lạc hầu.** Mọi lời Lạc hầu vào một hàng đợi, hiện lần lượt từng lời, ghi vào sổ xem lại được (mở từ ô Lạc hầu). Chỉ tay, dòng báo, lời gợi ý lấy chung nguồn ấy. Gọi lời Lôi đài đang bỏ quên.
5. **Biểu tượng và thuật ngữ.** Mỗi hình một nghĩa; nút và đầu bảng dùng hết biểu tượng đồng. Lập bảng thuật ngữ trong `docs/thiet-ke.md`: chốt "Giữ kinh đô", tên tướng đầy đủ một bộ, thẻ "Bệ hạ" đổi thành "Tỉnh ta", "Lạc hầu" chỉ là người.

---

## C. Tính năng

### C1. Thứ tự mở khóa hiện nay

| Mốc | Mở gì |
|---|---|
| Từ đầu | mẫu Phong Châu, nhà thợ hồ, kho cất |
| Có doanh trại (Điện 2) | Phó bản, nút Đấu thành (chỉ đánh thử), xưởng mộc |
| Thắng màn 1 | thử thách, huân công |
| Gióng đủ gạo và đồ sắt (quanh màn 4–5, Điện 3) | **trang bị, dã ngoại, chim Lạc cùng lúc** |
| Điện 3 | làng chài, bậc lên thành |
| Điện 4 | cầu, trinh sát, đồn bậc 1, bản làng, nhà thuốc |
| Điện 5 | Đấu thật, bản đồ Việt Nam, giặc chung, đồn biên, hướng dẫn mẫu kinh đô |
| Kết chương 1 | Đền Phù Đổng, Hội Tết và bốn công trình Tết, hướng dẫn Đấu thành |
| Chương 2 | đê, cống đê, hai mẫu, đồn bậc 2, Lôi đài (đủ ba tướng) |
| Chương 3 | thành Cổ Loa, cổng thành, đường gạch; màn 19 mở Hồ Kim Quy |
| Chương 4 | trại nỏ; Điện 8: bến thuyền khơi, lầu nỏ |
| Hết truyện chương 4 | Điện 9, binh khí bậc 3 |
| Chương 5 | Điện 10, Đền Rồng Tiên, đóng đảo, nữ tướng, giặc đánh đảo, Đền Hát Môn |
| Theo cấp chung, **không theo chương** | map dã ngoại 2–10, thần thú 2–5, năm tướng dã ngoại |
| Theo chương nhân 10 | tầng Lôi đài, tướng truyền thuyết ở tầng 9, 19, 29, 39, 49 |

### C2. Tướng đánh ở đâu

PB = phó bản, thử thách, đồn; KĐ = giữ kinh đô; ĐT = Đấu thành; DN = dã ngoại; LĐ = Lôi đài.

| Ai | PB | KĐ | ĐT | DN | LĐ | Doanh | Đồ | Đứng ở kinh đô |
|---|---|---|---|---|---|---|---|---|
| Gióng, Sơn Tinh, An Dương Vương, Cao Lỗ | theo chương của trận (chỉ chương 2 được chọn tay; từ đợt 9 thử thách, đồn chọn được tướng đời tới chương) | theo loại giặc | theo chương | ✓ | ✓ | ✓ | ✓ | sân Điện |
| Hai Bà | chương 5 (đợt 9: thêm đồn quân Hán bậc 5) | quân Hán | chương 5 | ✓ | ✓ | ✓ (không thêm chỗ quân) | ✓ | sân Điện, đài trại |
| 4 nữ tướng | 1 phó tướng | cả 4 | chỉ bên giữ | ✗ | ✗ | ở trại | ✗ | sân Điện |
| 5 tướng dã ngoại | ✗ (chỉ góp liên kết) | ✗ | ✗ | ✓ | ✓ | ✗ | ✓ | sân Điện |
| 6 tướng truyền thuyết | ✗ (chỉ góp liên kết) | ✗ | ✗ | ✓ | ✓ | ✗ | ✓ | chỉ ở Đền Rồng Tiên |
| 5 thần thú | ✗ | ✗ | ✗ | 1 con | đứng ngoài sân | – | ✗ | đi quanh Điện |

### C3. Vấn đề

**🔴 1. Dã ngoại mở trước truyện** (trùng A2.3). Đồ rơi đã bị chặn theo chương (`chuongRoi`, `src/game/daNgoai.ts:110`), nhưng map, boss, thần thú, tướng dã ngoại thì chưa.

**🔴 2. Dồn cục, rồi trống.**
- Quanh màn 4–5: trang bị, dã ngoại, thần thú mở cùng lúc, ngay sau thử thách và huân công.
- Từ Điện 4 tới hết chương 1: chừng mười hai thứ mở (bên kia sông, nhà thuốc, Đấu thật, Việt Nam, giặc chung, đồn biên, mẫu, Hội Tết với bốn công trình, Đền Phù Đổng).
- Chương 3, 4 mở rất ít thứ mới ngoài luật của chương.
- Một tính năng nhiều ngưỡng: Đấu thành hiện nút khi có doanh trại, đánh thật ở Điện 5, hướng dẫn ở hết chương 1 (`src/game/huongDan.ts:48`).

**🔴 3. Có 18 tướng mặc đồ, mà chế độ chính chỉ cho tướng của chương ra trận.** Người chơi bỏ công mặc đồ, nâng liên kết cho Bà Triệu, Thạch Sanh… mà phó bản, giữ kinh đô, Đấu thành không dùng được họ. Lũ ở chương 5 vẫn chỉ Sơn Tinh giữ (`src/game/game.ts:1885-1889`). An Dương Vương không ra trận ở chương 5, trong khi Gióng về trời từ chương 1 vẫn đánh.

**🟠 4. Con số sức mạnh không khớp nơi dùng.**
- Lực chiến ở bảng tướng cộng cả Đền Phù Đổng và huân công (`src/game/trangBi.ts:227-232`), mà dã ngoại và Lôi đài không tính hai thứ ấy. Tướng dã ngoại, tướng truyền thuyết chỉ đánh ở hai nơi này, nên Lực chiến của họ sai đúng chỗ dùng.
- Liên kết ở phó bản chỉ cần "bạn đã về" (`src/game/lienKet.ts:77`): tiến độ Lôi đài và dã ngoại làm mạnh phó bản. Chuẩn độ khó các màn thì không tính liên kết, huân công, phúc lành, nữ tướng: càng chơi lâu, phó bản càng dễ.
- Huân công có ba nguồn (thử thách, giặc chung, cuối mùa tỉnh), mà phần cộng của hai nguồn sau nằm ở `src/main.ts`, không ở `src/game/` (luật lọt ra ngoài phần luật thuần).

**🟠 5. Trùng tên.**
- Hai "phúc lành": của Tết (20 phút) và của tỉnh (4 tuần).
- Hai "mùa": mùa lũ và mùa tỉnh (4 tuần).
- Danh hiệu tỉnh "Lạc tướng", "Lạc hầu" (`src/game/muaTinh.ts:44`) trùng tên nhân vật.

**🟠 6. Lễ vật Sơn Tinh không dùng Hội Tết.** Trăm nệp bánh chưng mua bằng 700 gạo, 400 vỏ ốc (`docs/thiet-ke.md` mục Lễ vật), trong khi từ hết chương 1 kinh đô đã có ruộng nếp, vườn lá dong, chuồng lợn, bếp gói bánh.

**🟠 7. Doanh trại tối đa 5 doanh mà có 7 tướng** (`DOANH_MAX` ở `src/game/defs.ts:1284`, `doanhCount` ở `src/game/doanhTrai.ts:50`). Lạc tướng chiếm một doanh; Hai Bà về không thêm chỗ quân. CLAUDE.md lại ghi "mỗi bà một doanh".

**🟠 8. Tướng truyền thuyết về từ chương 2 mà không có chỗ đứng** tới khi có Đền Rồng Tiên (Điện 10, chương 5).

**🟢 9. Đồn bên kia sông chỉ có bốn bậc (chương 1–4)**, chương 5 không có đồn quân Hán.

**🟢 10. Trận đảo khác hẳn mọi trận** (không Đền, không huân công, chỉ Lê Chân, không nhà thuốc, thua thì chết hết), nên người chơi khó đoán.

**🟢 11. Quá nhiều nhịp thời gian**: Tết 20 phút, bữa thú 15 phút, boss 30 phút (đồng hồ chơi); Lôi đài theo tuần, giặc chung thứ Sáu tới Chủ nhật, mùa tỉnh 4 tuần, đổi chức 24 giờ (giờ thật); lúc vắng: sản xuất 50% tối đa 8 giờ, xây đủ tốc không trần, treo dã ngoại tối đa 8 giờ.

**🟢 12. Tài liệu lệch code**: thần thú ghi "chỉ đánh ở dã ngoại" (`docs/thiet-ke.md:4067`) mà Lôi đài có thú; tướng dã ngoại ghi "chỉ dã ngoại" (`src/game/defs.ts:1273-1275`) mà Lôi đài nhận họ. Câu "Game không dùng năm hay mùa" (`docs/thiet-ke.md:4767`) đã cũ.

### C4. Đề xuất cho tính năng

1. **Khóa theo chương** mọi thứ có nhân vật truyện: map dã ngoại, thần thú, tầng Lôi đài (đã có), tướng dã ngoại (sau Hết truyện chương 5).
2. **Dàn đều mốc mở.** Dời bớt ra sau: dã ngoại, thần thú sang đầu chương 2 (cùng lúc Lôi đài, thành một nhóm "tướng"); Việt Nam, giặc chung sang chương 3; Đấu thành chỉ hiện nút khi đánh thật được (Điện 5). Trang bị giữ ở chương 1 vì gắn với Gióng.
3. **Cho tướng ngoài chương ra trận ở chỗ hợp truyện**, ví dụ thử thách và đồn bên kia sông cho chọn mọi tướng đã về (chuẩn độ khó thử thách tính theo tướng mạnh nhất); phó bản truyện và Đấu thành giữ như cũ. Hoặc ngược lại, nói rõ ngay ở bảng tướng: "Đánh ở: dã ngoại, Lôi đài".
4. **Một con số sức mạnh theo nơi dùng.** Bảng tướng ghi Lực chiến riêng cho từng nơi (Phó bản, Dã ngoại, Lôi đài), hoặc chỉ tính phần đi theo người (đồ, liên kết) rồi ghi phần cộng của Đền, huân công ở dòng phụ. Đưa phần cộng huân công của giặc chung, mùa tỉnh vào `src/game/`.
5. **Đổi tên cho khỏi trùng**: "phúc lành tỉnh" → "lộc tỉnh"; "mùa tỉnh" → "kỳ thi đua"; danh hiệu tỉnh dùng tên khác Lạc tướng, Lạc hầu (ví dụ "Quan lang", "Bồ chính đầu").
6. **Lễ vật bánh chưng lấy từ bếp** (bánh chưng đã gói), cơm nếp lấy từ ruộng nếp: Hội Tết có thêm việc ở chương 2, đúng truyện.
7. **Doanh trại**: Lạc tướng không chiếm doanh, hoặc nâng `DOANH_MAX` lên 7; sửa CLAUDE.md cho khớp.
8. **Đồn quân Hán bậc 5** cho chương 5 (nền `luyLau` có sẵn), để Hai Bà có việc ở bên kia sông.
9. **Sửa tài liệu cho khớp code** (chạy skill `doi-chieu-thiet-ke`; đã làm ở đợt 10 cho các chỗ ở C3 🟢 12).

---

## D. Lộ trình đề xuất

Mỗi đợt là một PR, chạy được, có test; xong đợt này mới sang đợt sau. Chủ dự án chọn đợt nào làm, phương án nào trong từng mục.

| Đợt | Việc | Mục | Đổi bản lưu |
|---|---|---|---|
| 1 | Khóa dã ngoại, thần thú, tướng dã ngoại theo chương; dã ngoại, thần thú mở từ chương 2 (**đã làm**, xem `docs/thiet-ke.md` mục dã ngoại: Mở theo truyện) | A4.1, C4.1, câu 5 | không |
| 2 | (**đã làm**) Sửa chữ: Mị/Mỵ thành Mị, "bệ hạ", Giữ kinh đô / Giữ thành, tên tướng một bộ, "cường hóa ở lò rèn", "Cần Điện cấp" vào `vi.ts`, gọi lời Lôi đài đang bỏ quên, bỏ tiêu đề lặp; thẻ "Bệ hạ" thành "Tỉnh ta"; bảng tướng ghi "Đánh ở dã ngoại và Lôi đài" cho tướng dã ngoại, tướng truyền thuyết (câu 4) | A2.10, B2.2, B2.4, B2.7, B2.9, câu 4 | không |
| 3 | **đã làm**: Mối nối truyện: lời mở Con Rồng cháu Tiên, Lang Liêu kể như việc đang xảy ra, dời "Lông ngỗng", màn hình kết chương 4 (tên "Hết thời Văn Lang, Âu Lạc"), khoảng trống chương 4 → 5, thẻ "Anh linh các đời" sau truyện | A4.3–A4.5 | không (đoạn truyện mới, người chơi cũ bỏ qua đoạn mở) |
| 4 | **đã làm**: Ai ngồi ngai, tên kinh đô theo chương, tên Điện; tượng Vua Hùng đặt bên ngai thay vì sau ngai (sau ngai bị tựa ngai che, xem `docs/thiet-ke.md` mục Kinh đô theo đời) | A4.2 | không |
| 5 | **đã làm**: Sổ Lạc hầu: một hàng đợi lời nhắc, xem lại được (`docs/thiet-ke.md` mục Lạc hầu và bản lưu: Sổ Lạc hầu) | B3.4 | không (sổ suy từ `hinted`) |
| 6 | **đã làm**: cột phải thành cột ra trận (Phó bản sang phải, bỏ nút Thần thú; bảng Dã ngoại chọn thú đi theo); bảng Tướng bốn thẻ Trang bị, Sức mạnh, Truyện, Thần thú (cột thẻ đồng như bảng Việt Nam); vòng Điện một nút Tướng; nút chính bám đáy (`docs/thiet-ke.md` mục Khung giao diện ở kinh đô) | B3.1–B3.3 | không |
| 7 | **đã làm**: đầu bảng, nút mở bảng, chip huân công, chip thợ dùng biểu tượng đồng (thêm bảy hình: thợ, thuyền buôn, khoảnh rừng, bên kia sông, xoay công trình, đồn đảo, huân công); đầu bảng công trình là ảnh công trình; đội Dã ngoại là ảnh tướng; hết hình trùng nghĩa (🏯, 🐉, 📜, 🥁, `xoay`, `phoBan`); bảng Điện gộp bốn nút tướng thành một nút Tướng; bảng thuật ngữ và biểu tượng (`docs/thiet-ke.md` mục Thuật ngữ và biểu tượng) | B3.5 | không |
| 8 | **đã làm**: bản đồ Việt Nam, giặc chung mở từ chương 3, nút Đấu thành từ Điện 5, ai đã mở thì giữ (`moCu.ts`); đổi tên trùng: kỳ thi đua, lộc tỉnh, danh hiệu Quan lang, Bồ chính đầu; lễ vật bánh chưng là 12 bánh trên gác bếp; doanh trại 7 doanh (Hai Bà chung một nhà dài, hai cờ); Lực chiến chỉ tính chỉ số gốc và đồ, Đền, huân công ghi ở dòng phụ; thưởng giặc chung, cuối kỳ vào `src/game/thuongTinh.ts` | C4.2, C4.4–C4.7 | không (khóa `mo:` trong `hinted`; luật máy chủ đổi vì sức chứa doanh trại trong bản chụp) |
| 9 | **đã làm**: thử thách, đánh đồn cho chọn tướng truyện đời tới chương của trận (Hai Bà là một lựa chọn; thử thách 36, 39 nâng máu theo tướng mạnh nhất); đồn quân Hán bậc 5 ở chỗ đồn bậc 4 cũ mỗi bờ, mở chương 5, dẹp một lần, không giữ vùng, chỉ Hai Bà cầm quân, nền đồn chừa sẵn từ khi dẹp đồn bậc 4 (`docs/thiet-ke.md` mục Đồn quân Hán bậc 5 và mục thử thách: Chọn tướng) | C4.3, C4.8 | có (trường tùy chọn `benKia.han`, không lên phiên bản) |
| 10 | **đã làm**: mục còn sót. Thần thú đổi tên Ngựa sắt con, Rùa con Kim Quy, thẻ thú ghi gốc tích; Lôi đài ghi là chốn ngoài năm tháng; Hoàng Sa, Trường Sa ghi "tên đời sau", bảng Việt Nam ghi "non sông đời nay"; bảng tướng ghi chỗ đứng chầu của tướng truyền thuyết (chờ Đền Rồng Tiên) và tướng dã ngoại; bảng quần đảo ghi trận đảo khác trận thường ở đâu (giữ luật); thẻ Lịch trong Sổ Lạc hầu gom mọi đồng hồ (`game/lich.ts`); sáu việc nhỏ phiên duyệt ghi khi gộp đợt 8 (chữ mốc mở Việt Nam, tên thẻ Tỉnh ta, chú thích nặn sẵn, nơi Đền và huân công có tác dụng, nhắc thiếu bánh Tết khi dâng lễ vật bánh chưng, cọc rơm doanh trại dời xa lính tập); sửa tài liệu, lời truyện cho khớp code (tướng dã ngoại, thần thú đánh cả ở Lôi đài; câu "không dùng năm hay mùa") | A2.9, A2.11, A4.6, C3.8, C3.10–C3.12, C4.9 | không |

### Cần chủ dự án chọn

1. Ngai vàng: (A) đổi người theo chương, hay (B) giữ Vua Hùng, đổi lời thành Điện thờ.
2. Khoảng trống chương 4 → 5: (A) sửa lời, thôi quân Triệu, Lạc tướng giữ; hay (B) vào chương 5 ngay, chèn nhiệm vụ.
3. Có thêm lời mở Con Rồng cháu Tiên không.
4. Tướng dã ngoại, tướng truyền thuyết: cho ra thử thách và đồn, hay chỉ ghi rõ "đánh ở dã ngoại, Lôi đài".
5. Có dời dã ngoại, thần thú, Việt Nam ra sau (C4.2) không: người chơi đang ở giữa chương sẽ thấy nút mất đi, nên chỉ áp cho người chưa mở (đã mở thì giữ).
6. Bắt đầu từ đợt nào.
