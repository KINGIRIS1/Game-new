# Ảnh khung đồng thau

Ảnh dùng ở khung giao diện (`src/ui/khungDong.ts`, khối KHUNG ĐỒNG THAU cuối `src/style.css`). Vẽ bằng Meshy (mẫu
`nano-banana-2`, vẽ theo ảnh mẫu image→image, nền trong suốt), chủ dự án duyệt ngày 29/11/2026.

| Tệp | Là gì | Tác vụ Meshy | Ảnh mẫu |
| --- | --- | --- | --- |
| `mat-troi.webp` | Mặt trời trống đồng ở bốn góc khung ngoài | `01a2264d-4cf2-749a-a7d9-0c0089e524d8` | Mặt trời SVG cũ của khung (`matTroi`) |
| `rong-trai.webp`, `rong-phai.webp` | Hai rồng chầu huy hiệu ở đầu bảng (trái quay phải, phải quay trái) | `01a2265c-d554-76bc-a0a9-95cabd0311cf` | Rồng thần thú trong game, chụp nhìn ngang (`node scripts/chup-nhan-vat.mjs rong --huong 1.57`) |
| `rong-tren.webp` | Hai rồng chầu mặt trời nhỏ ở mép trên giữa màn hình | Ghép từ hai ảnh trên | |

Lời nhắc chính: giữ đúng con rồng của ảnh mẫu (đầu to, sừng hươu, bờm và vây lửa, mình phủ vảy), đúc lại thành phù
điêu đồng thau kiểu trống đồng Đông Sơn, đồng vàng sáng, nét khắc sẫm, ít gỉ xanh, viền đậm quanh hình, phẳng như họa
tiết giao diện game, không chữ, không khung.

Xử lý sau khi tải về (PIL):

1. Cắt sát hình theo kênh trong suốt.
2. Mặt trời: lấp lỗ giữa các tia bằng đĩa đồng sẫm `#4a2e0e` đặt dưới ảnh.
3. Thêm viền mực nâu `#4a2c08` (nở kênh trong suốt chừng 2–3% cạnh ngắn) và bóng đổ nhẹ, cho rõ ở cỡ nhỏ.
4. Rồng trái là ảnh rồng lật gương; dải mép trên ghép rồng trái, mặt trời (cao 80% rồng), rồng phải.
5. Thu cỡ (mặt trời 192×192, rồng đầu bảng cao 128, dải mép trên cao 144) rồi lưu WebP chất lượng 88.

Đổi ảnh thì tăng `ANH_KHUNG_V` ở `src/ui/khungDong.ts` cho trình duyệt khỏi giữ ảnh cũ; đổi tỉ lệ ảnh rồng thì sửa
`TI_LE` ở cùng tệp và `aspect-ratio` trong CSS.
