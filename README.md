# CHOIGEN · Frontend

Khi nhiều sản phẩm cùng loại có giá và đánh giá khác nhau, người mua cần biết lựa chọn nào phù hợp với mình. Trong đồ án CHOIGEN, nhóm xây dựng giao diện để người dùng thu hẹp danh sách, đối chiếu thông số và xem gợi ý từ dữ liệu có sẵn.

## Trải nghiệm sản phẩm

1. **Tìm kiếm** trên trang chủ bằng tên nhóm, từ khóa hoặc liên kết Shopee đã có trong danh mục. Bạn cũng có thể khám phá các nhóm bán chạy.
2. **Chọn lọc** bằng cách sắp xếp theo giá hoặc đánh giá. Mở trang chi tiết để xem thông số, đánh giá tổng hợp và sản phẩm liên quan.
3. **So sánh** từ 2 đến 4 sản phẩm khác nhau trong cùng một nhóm. Đọc bảng đối chiếu rồi bấm **Giúp tôi quyết định** để xem thứ hạng dựa trên giá, đánh giá và lượt bán.
4. **Lưu đề xuất** sau khi đăng nhập. Bạn có thể thêm ghi chú, xem lại hoặc xóa kết quả trong lịch sử.

Khách có thể thử ba bước đầu. Phần tài khoản hỗ trợ đăng ký qua OTP email, đăng nhập, sửa họ tên, đổi và đặt lại mật khẩu. Biểu mẫu phản hồi và báo lỗi hiện chỉ cho xem trước nội dung.

## Công nghệ và cấu trúc

Nhóm dùng React 19, Vite và Tailwind CSS để xây dựng giao diện. React Router điều hướng giữa các trang. Axios và TanStack Query tải dữ liệu, Zustand quản lý trạng thái, React Hook Form và Zod kiểm tra biểu mẫu.

| Trong `src/` | Nội dung |
|---|---|
| `pages/`, `layouts/`, `components/` | Màn hình, bố cục và thành phần dùng chung |
| `routes/`, `stores/` | Đường dẫn, phiên đăng nhập và lựa chọn hiện tại |
| `services/`, `hooks/`, `query/` | Kết nối API và quản lý dữ liệu đã tải |
| `schemas/`, `styles/`, `assets/` | Quy tắc nhập liệu, kiểu hiển thị và hình ảnh |

## Chạy trên máy cá nhân

Chuẩn bị Node.js 24 và npm. Khởi tạo Database rồi chạy [Backend](https://github.com/chrisabo29/choigen_backend) trên cổng 5000. Trong thư mục Frontend, mở PowerShell và chạy lệnh sau. Chỉ sao chép tệp mẫu nếu chưa có `.env`.

```powershell
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
```

Thêm hoặc bỏ dấu `#` trước dòng sau trong `.env`.

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Chạy `npm run dev`, mở [trang chủ](http://localhost:5173) và thử tìm **Áo** với dữ liệu mẫu. Nếu Vite đổi cổng, cập nhật `FRONTEND_ORIGIN` ở Backend cho khớp rồi khởi động lại.

## Tài liệu liên quan

[Hướng dẫn tích hợp](docs/FRONTEND_INTEGRATION_GUIDE.md) · [Kiểm tra giao diện](docs/TESTING.md) · [Triển khai](docs/DEPLOYMENT.md)

- [Backend](https://github.com/chrisabo29/choigen_backend) cung cấp API cho giao diện.
- **Database** · Cần bổ sung URL GitHub. Thư mục `database` hiện chưa cấu hình Git remote.
