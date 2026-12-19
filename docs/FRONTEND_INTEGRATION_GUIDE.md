# Luồng sử dụng giao diện

Sau khi [chạy Frontend](../README.md), thử tìm một nhóm có ít nhất hai sản phẩm. Các bước dưới đây cho thấy cách giao diện kết nối với Backend.

| Bước | Đường dẫn | Điều cần quan sát |
|---|---|---|
| Tìm kiếm | `/` | Nhập từ khóa để bắt đầu lượt chọn mới |
| Chọn lọc | `/compare/select` | Chọn sản phẩm cùng nhóm. Mở `/products/:id` nếu cần đọc thông số |
| So sánh | `/compare` | Các cột theo thứ tự chọn, giúp đối chiếu cùng một thuộc tính |
| Đề xuất | `/recommendation` | Xem thứ hạng, thêm ghi chú và chọn lưu |
| Xem lại | `/history`, `/history/:id` | Đối chiếu ghi chú và thứ tự đã lưu |

## Phiên đăng nhập

Khách có thể mở danh mục ở `/products`. Khi khách lưu đề xuất hoặc truy cập lịch sử và hồ sơ, ứng dụng chuyển đến trang đăng nhập. Trình duyệt quản lý cookie làm mới phiên. Giao diện giữ mã truy cập trong bộ nhớ.

[Quy tắc giao diện](BUSINESS_RULES.md) · [API theo màn hình](API_DOCUMENTATION.md) · [Dữ liệu hiển thị](DATABASE_SCHEMA.md)
