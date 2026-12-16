# Yêu cầu chức năng và hành vi Frontend

Mã `FE-*` liên kết yêu cầu với màn hình chịu trách nhiệm và [ca kiểm thử bàn giao](TESTING.md). Điều kiện nghiệp vụ dùng chung được đặc tả ở [Backend](../../backend/docs/BUSINESS_RULES.md).

| Mã | Yêu cầu | Triển khai và trạng thái quan sát |
|---|---|---|
| FE-01 | Bắt đầu lượt tìm kiếm | `HomePage` hiển thị nhóm bán chạy, chỉ cho gửi khi có từ khóa và mở Chọn lọc. |
| FE-02 | Duyệt, tìm theo nhóm/từ khóa/link Shopee, sắp xếp và phân trang | `CatalogPage` chọn API theo sự có mặt của từ khóa, dùng 8 mục/trang. Dropdown hỗ trợ giá và đánh giá hai chiều. `brandId`, `minPrice`, `maxPrice`, `minRating` được đọc từ query URL; thanh hiện tại gồm tìm kiếm và sắp xếp. |
| FE-03 | Xem chi tiết và sản phẩm liên quan | `ProductDetailPage` kiểm tra ID, hiển thị sản phẩm, thông số và đánh giá. `RelatedProducts` lấy tối đa ba mục theo thứ tự Backend. Đường quay lại ưu tiên ngữ cảnh danh sách sản phẩm. |
| FE-04 | Chọn sản phẩm và xem bảng so sánh | `useProductSelection` và `SelectionSidebar` chặn sản phẩm khác nhóm hoặc vượt giới hạn 4. Khi đủ từ 2 sản phẩm và validate thành công, mở `ComparePage`. |
| FE-05 | Hỗ trợ quyết định và lưu kết quả | `DecisionPage` mở qua nút **Giúp tôi quyết định**, hiển thị rank và điểm Backend. Ghi chú tối đa 65.535 byte UTF-8. Lưu chỉ thực hiện khi có phiên, sau đó mở chi tiết lịch sử. |
| FE-06 | Tạo tài khoản và quản lý phiên | Các trang trong `pages/auth/` dùng Zod, React Hook Form và `AuthForm`. Đăng ký và quên mật khẩu dùng nhiều bước; login hỗ trợ ghi nhớ. |
| FE-07 | Xem hồ sơ, đổi mật khẩu, đăng xuất | `ProfilePage` cho đổi họ tên và mật khẩu, hiển thị email. Đổi mật khẩu thành công xóa phiên tại Frontend và chuyển về đăng nhập. |
| FE-08 | Xem và xóa lịch sử | `HistoryPage` lấy 6 mục/trang; lọc theo nhóm, tên và khoảng thời gian, hoặc đảo thứ tự trong trang hiện tại. Xóa cần xác nhận. `HistoryDetailPage` hiện sản phẩm theo rank đã lưu và ghi chú nếu có. |
| FE-09 | Giải thích dự án và cung cấp trợ giúp | `SiteFooter` dẫn đến bảy trang thông tin. FAQ dùng mục có thể mở rộng. Phản hồi và báo lỗi xử lý bản xem trước trong React. Điều khoản và quyền riêng tư là nội dung tham khảo. |
| FE-10 | Giao diện chủ đề và quảng cáo | `SiteHeader` đổi sáng/tối, `SiteFooter` giữ ba cột trên desktop và xếp lại ở màn hình hẹp. `AdBanner` luân phiên theo chu kỳ 5 giây khi có nhiều ảnh hợp lệ và mở URL hợp lệ của thương hiệu khi được cung cấp. |

## Trạng thái và phản hồi

| Trạng thái | Biểu hiện |
|---|---|
| Tải dữ liệu | `QueryContent` hiện thông báo đang tải. Route tải theo module dùng `Suspense`. Route riêng tư chờ kiểm tra phiên trước khi chuyển hướng. |
| Lỗi đọc hoặc đầu vào sai | Truy vấn lỗi có thông báo và thử lại. ID sai định dạng được báo ngay ở màn hình chi tiết. Form cho biết lỗi theo trường hoặc lỗi chung. |
| Dữ liệu rỗng | Danh mục phân biệt không có kết quả và nhóm có kết quả nhưng bộ lọc loại hết. Lịch sử và sản phẩm liên quan có trạng thái rỗng riêng. |
| Thao tác đang xử lý | Nút xác thực, so sánh, lưu và xóa hiển thị trạng thái tương ứng và chặn thao tác lặp theo cờ đang xử lý. |
| Hết phiên | Request riêng tư có thể làm mới access token; khi refresh trả `401`, route riêng tư chuyển về đăng nhập và lưu địa chỉ quay lại khi phù hợp. |

Điểm xếp hạng do Backend tính. Các trang thông tin hiện phục vụ hướng dẫn và xem trước nội dung; luồng tiếp nhận phản hồi tập trung chưa được triển khai.
