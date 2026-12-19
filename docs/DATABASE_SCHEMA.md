# Cách đọc dữ liệu trên giao diện

Frontend lấy dữ liệu qua [API](API_DOCUMENTATION.md). Khi xem cùng một sản phẩm ở nhiều màn hình, cần phân biệt ba thứ tự sau.

- **Bảng so sánh** giữ thứ tự người dùng chọn. Giao diện ghép các tên thuộc tính trong `specifications` để đối chiếu cả khi hai sản phẩm có thông số khác nhau.
- **Đề xuất** lấy thứ hạng từ `ranking.results`. Điểm xếp hạng tổng hợp khác với số sao do khách hàng đánh giá.
- **Lịch sử** lấy thứ tự đã lưu và ghi chú `recommendation`. Tên và giá được đọc từ danh mục hiện tại.

Xem thêm [cách Backend truy vấn dữ liệu](https://github.com/chrisabo29/choigen_backend/blob/main/docs/DATABASE_SCHEMA.md).
