# API theo màn hình

Các đường dẫn tính từ `VITE_API_BASE_URL`. Nếu bỏ trống, ứng dụng gọi `/api/v1` trên cùng địa chỉ với giao diện. Axios gửi kèm cookie và lấy phần `data` khi yêu cầu thành công.

| Màn hình hoặc dịch vụ | Yêu cầu | Dùng kết quả |
|---|---|---|
| Trang chủ, thẻ giới thiệu xác thực | `GET /products/top-selling-categories`, `GET /products/top-selling-categories/:categoryName` | Hiển thị nhóm và một sản phẩm bán chạy của từng nhóm. |
| `/products`, `/compare/select` | `GET /products` hoặc `GET /products/search`, `GET /brand-ads?placement=CatalogPage` | `items`, `pagination`, `search` nếu tìm kiếm. Banner trả mảng trực tiếp. |
| `/products/:id` và thẻ cần bổ sung dữ liệu | `GET /products/:id`, `GET /products/:id/related?size=3`, `GET /brand-ads?placement=ProductDetailPage` | Chi tiết gộp thông số và đánh giá, danh sách liên quan và banner. |
| Xác nhận lựa chọn | `POST /comparisons/validate` | Body `{productIds}`, xác nhận có thể mở bước so sánh. |
| `/compare` | `POST /comparisons`, `GET /products/:id` khi cần dữ liệu bổ sung | Bảng theo thứ tự đã chọn. Tập khóa thông số là hợp của các sản phẩm. |
| `/recommendation` | `POST /recommendations`, `GET /products/:id` khi cần, `POST /decisions` khi lưu | Đọc `ranking.results` theo hạng và điểm. Gửi thứ tự sản phẩm đã xếp cùng ghi chú khi lưu bằng JWT. |
| `/history`, `/history/:id` | `GET /users/me/comparison-history`, `GET` và `DELETE /users/me/comparison-history/:historyId` | Danh sách riêng tư 6 mục/trang, gọi chi tiết để hiển thị sản phẩm và hỗ trợ lọc cục bộ trong trang. Xóa dùng phiên hiện tại. |
| `/profile` | `GET /users/me`, `PUT /users/me`, `PUT /users/me/password`, `POST /auth/logout` | Đọc/đổi họ tên, đổi mật khẩu và đăng xuất. |
| `/register` | `POST /auth/register`, `POST /auth/verify-email` | Giữ `registrationToken` trong state biểu mẫu để gửi cùng email và OTP. |
| `/login` và khởi tạo phiên | `POST /auth/login`, `POST /auth/refresh-token`, `GET /auth/me` | Login gửi boolean `rememberMe`. JWT vào bộ nhớ, cookie refresh do trình duyệt quản lý. |
| `/forgot-password` | `POST /auth/forgot-password`, `POST /auth/verify-reset-otp`, `POST /auth/reset-password` | Giữ reset token trong state của luồng trước khi gửi mật khẩu mới. |
| Các route thông tin của Footer | Dữ liệu tĩnh hoặc biểu mẫu xem trước trong React | Nội dung không qua dịch vụ HTTP riêng. |

[Ví dụ JSON](API_EXAMPLES.json) · [Tham số và mã lỗi ở Backend](https://github.com/chrisabo29/choigen_backend/blob/main/docs/API_DOCUMENTATION.md)
