# Ma trận kiểm thử Frontend

Các dòng là kịch bản bàn giao và kết quả mong đợi. Chuẩn bị Backend đang chạy, danh mục kiểm thử và một tài khoản được phép thao tác. Với OTP thật cần hộp thư kiểm thử và Gmail API. Các mã yêu cầu tham chiếu [nghiệp vụ Frontend](BUSINESS_RULES.md).

| Ca / yêu cầu | Tiền điều kiện | Đầu vào | Thực hiện | Kết quả mong đợi |
|---|---|---|---|---|
| FE-T01 / FE-01, FE-02 | Danh mục có dữ liệu | Tên nhóm, từ khóa, URL Shopee có trong danh mục, chuỗi chưa có | Tìm từng giá trị trên trang chủ | Mở Chọn lọc. URL khớp đưa sản phẩm lên đầu, truy vấn thiếu khớp có thông báo tương ứng. |
| FE-T02 / FE-02 | Ít nhất hai trang kết quả | Giá tăng, trang 2, query `brandId` hoặc `minRating` hợp lệ | Đổi sort; chọn trang; thử URL có bộ lọc | Giá tăng trong kết quả; đổi sort về trang đầu; bộ lọc được chuyển đến API. |
| FE-T03 / FE-03 | Có sản phẩm liên quan | Hai ID cùng nhóm | Mở chi tiết từ danh sách, chọn liên quan rồi quay lại | Hiện tối đa ba mục liên quan và quay đúng URL danh sách. |
| FE-T04 / FE-04 | Có hai nhóm sản phẩm | 1, 2, 4 sản phẩm và một sản phẩm khác nhóm | Bấm chọn và mở So sánh | Một mục chưa cho so sánh; 2–4 mục cùng nhóm mở bảng; khác nhóm và mục thứ 5 bị chặn. |
| FE-T05 / FE-05 | Vào bảng so sánh, có dữ liệu tính điểm | Cặp cùng nhóm và ghi chú | Bấm **Giúp tôi quyết định** rồi **Lưu đề xuất** | Rank và điểm trùng kết quả API; khách được đưa đến login; thành viên lưu thành công mở chi tiết. |
| FE-T06 / FE-06 | Hai hồ sơ trình duyệt độc lập | Cùng tài khoản, bật/tắt ghi nhớ | Login, tải lại và thoát trình duyệt với khôi phục phiên đã tắt | Tải lại giữ cả hai phiên; khởi động lại chỉ giữ cookie ghi nhớ. |
| FE-T07 / FE-06 | Có email thử | OTP sai, OTP đúng, mật khẩu mới | Đăng ký rồi thực hiện luồng quên mật khẩu | Lỗi gắn tại form; OTP đúng đổi bước; đăng nhập được bằng mật khẩu mới. |
| FE-T08 / FE-07 | Phiên đang hoạt động hoặc có thể làm mới | Họ tên hợp lệ, mật khẩu hiện tại | Cập nhật, thao tác với access token hết hạn, đăng xuất | Thông tin cập nhật; request đủ điều kiện có thể refresh; route riêng tư đưa về đăng nhập sau logout. |
| FE-T09 / FE-08 | Có bản ghi của chính mình | ID lịch sử đã lưu | Mở chi tiết; chọn xóa rồi xác nhận | Giữ vị trí và ghi chú đã lưu; mục xóa biến mất khỏi danh sách. |
| FE-T10 / FE-09 | Layout chính | Bảy liên kết Footer; dữ liệu biểu mẫu mẫu | Bấm từng link, tải trực tiếp, mở FAQ, xem trước biểu mẫu | Có nội dung ở bảy trang; FAQ mở; biểu mẫu hiện bản xem trước tại chỗ. |
| FE-T11 / FE-10 | Chrome hoặc trình duyệt tương đương | 1200, 768, 375 px; sáng/tối | Kiểm tra Footer, trang thông tin, danh mục và bảng; dùng bàn phím | Nội dung đọc được, trạng thái focus rõ, vùng bảng cuộn riêng khi cần. |
| FE-T12 / FE-02, FE-08 | Có thể mô phỏng mạng lỗi | Timeout, `401` hoặc danh sách rỗng | Mở danh mục/lịch sử và thử lại | Hiện lỗi hoặc trạng thái rỗng phù hợp; phiên hết hạn chuyển login trên route riêng tư. |

Chạy `npm run lint` và `npm run build` để kiểm tra tĩnh. Trong lần rà soát ngày 14/12/2026, ESLint báo `process is not defined` tại `vite.config.js:8`. Cấu hình ESLint hiện khai báo globals trình duyệt trong khi file Vite đọc môi trường Node.js. [Kịch bản kiểm thử API Backend](../../backend/PHASE1.md)
