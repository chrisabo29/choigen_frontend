# Schema MySQL và dữ liệu cho Frontend

Xem [schema MySQL CHOIGEN](../../backend/docs/DATABASE_SCHEMA.md) để tra đầy đủ cột, kiểu, khóa và quan hệ. Frontend đọc dữ liệu qua [API](API_DOCUMENTATION.md).

- Dùng `product_group` để nhận diện nhóm, `sales_count` cho lượt bán và `total_reviews` cho lượt đánh giá.
- `price` có thể là chuỗi DECIMAL hoặc `null`. ID có thể là số hoặc chuỗi. Store lựa chọn giữ ID dạng chuỗi.
- Chi tiết sản phẩm có thể thiếu `brand`, `productSpec` hoặc `productRating`. Các khóa `specifications` thay đổi theo sản phẩm.
- API lịch sử trả vị trí đã lưu và ghép dữ liệu hiện tại của đúng sản phẩm đã chọn.
