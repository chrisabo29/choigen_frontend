# API CHOIGEN cho Frontend

Dùng [tài liệu API của Backend](../../backend/docs/API_DOCUMENTATION.md) để tra endpoint, quyền truy cập, payload và lỗi. [Ví dụ JSON cục bộ](API_EXAMPLES.json) minh họa response và lỗi.

- Client Axios nhận `data` từ envelope. Các yêu cầu riêng tư dùng Bearer JWT giữ trong bộ nhớ. Đăng nhập gửi `rememberMe`; trình duyệt quản lý cookie refresh HttpOnly theo chế độ đã chọn.
- `GET /brand-ads` nhận `CatalogPage` hoặc `ProductDetailPage` và trả mảng banner. Xem quy ước vị trí tương ứng nếu tích hợp thêm `GET /ads`.
- Bảng so sánh và xếp hạng dùng hai endpoint riêng. Xem [mapping theo màn hình](FRONTEND_INTEGRATION_GUIDE.md).
