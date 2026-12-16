# Mô hình dữ liệu dùng trong giao diện

Frontend lấy dữ liệu qua [HTTP API](API_DOCUMENTATION.md). [Schema MySQL chuẩn](../../backend/docs/DATABASE_SCHEMA.md) mô tả cột, khóa và ràng buộc của Backend.

| Dữ liệu API | Kiểu hoặc trường liên quan | Cách Frontend dùng |
|---|---|---|
| Sản phẩm | `id` có thể là số hoặc chuỗi, `product_group` là tên nhóm, `price` là DECIMAL dạng chuỗi hoặc `null` | Dùng ID dạng chuỗi trong lựa chọn và so sánh bằng định danh; định dạng giá trước khi hiển thị. |
| Quan hệ chi tiết | `brand`, `productSpec`, `productRating` có thể `null` | Thẻ có thể bổ sung dữ liệu qua API chi tiết. Màn hình chi tiết có trạng thái cho quan hệ thiếu. |
| Thông số | `specifications` là đối tượng JSON với khóa thay đổi | Bảng so sánh dùng hợp các khóa của sản phẩm; trang chi tiết hiển thị các cặp tên–giá trị. |
| Lượt bán và đánh giá | `sales_count` là lượt bán; `total_reviews` là lượt đánh giá; điểm trong quan hệ có thể là DECIMAL dạng chuỗi | Định dạng riêng từng đại lượng. Phân biệt thiếu điểm với dữ liệu đánh giá hiện có. |
| Danh mục | `items`, `pagination` và `search` ở API tìm kiếm | Trang URL bắt đầu từ 0. Khi tìm theo Shopee, `matchedProductId` xác định mặt hàng khớp link. |
| Xếp hạng | `ranking.results[].productId`, `rank`, `finalScore` | Ghép theo ID để tạo thẻ theo thứ tự Backend. [Công thức điểm](../../backend/docs/SCORING.md) |
| Lịch sử | `product_rank_1`–`product_rank_4`, `recommendation`, `products[]` theo vị trí | Hiển thị ghi chú và sản phẩm hiện tại đúng theo ID đã lưu. `SavedDecisionProducts` có thể gọi lại đề xuất để ghép điểm vào các thẻ theo vị trí đã lưu. |
| Hồ sơ | `id`, `full_name`, `email`, `role` và thời gian | Thông tin hiển thị và cập nhật họ tên. Điều kiện route riêng tư dựa trên trạng thái xác thực. |

Ứng dụng kiểm tra ID dương trong miền BIGINT có dấu và nhận ID dưới dạng chuỗi khi cần giữ độ chính xác. Tiền, điểm đánh giá và điểm xếp hạng là ba loại dữ liệu hiển thị riêng.
