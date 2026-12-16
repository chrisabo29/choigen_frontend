# CHOIGEN Frontend

Ứng dụng web giúp người dùng tìm sản phẩm trong danh mục, đối chiếu 2–4 sản phẩm cùng nhóm và xem thứ hạng đề xuất. Frontend trình bày dữ liệu từ [Backend Express](../backend/README.md). Việc mua hàng và thanh toán thuộc quy trình của bên bán.

## Công nghệ

| Công nghệ | Vai trò trong CHOIGEN |
|---|---|
| React 19, React DOM, Vite 8 | Kết xuất SPA, tải module theo trang và đóng gói tài nguyên tĩnh vào `dist/`. |
| React Router DOM 7 | Điều hướng theo URL, layout lồng nhau và bảo vệ route hồ sơ, lịch sử. |
| Zustand 5 | Phiên đăng nhập, danh sách lựa chọn và tiến độ các bước so sánh. |
| TanStack Query 5, Axios | Cache dữ liệu API, mutation, gửi Bearer JWT, làm mới phiên và thử lại theo quy tắc từng yêu cầu. |
| React Hook Form, Zod | Quản lý trường nhập, kiểm tra dữ liệu và hiển thị lỗi cục bộ hoặc lỗi trường từ API. |
| Tailwind CSS 4, CSS, Lucide | Tiện ích bố cục, token giao diện sáng/tối và biểu tượng. Be Vietnam Pro được phục vụ từ `public/fonts/`. |

## Bắt đầu

Dùng Node.js 24 và npm. Khởi động [Backend, MySQL và Redis](../backend/README.md#chạy-cục-bộ). Sao chép [mẫu biến môi trường](.env.example) thành `.env` và đặt `VITE_API_BASE_URL=http://localhost:5000/api/v1` khi Vite và Backend chạy ở hai cổng khác nhau. Với cổng Vite mặc định, giá trị CORS ở Backend là `FRONTEND_ORIGIN=http://localhost:5173`. Dùng cùng hostname trong cả hai URL.

```sh
npm ci
npm run dev
```

Mở URL Vite in ra. Để tạo và xem bản production cục bộ, chạy `npm run build` rồi `npm run preview`. Nếu gọi Backend trực tiếp từ preview, cập nhật origin Backend theo địa chỉ preview. Khi để trống `VITE_API_BASE_URL`, Axios gọi `/api/v1` trên origin của trang. [Cấu hình môi trường và triển khai Vercel](docs/DEPLOYMENT.md)

## Tra cứu theo nhiệm vụ

| Cần tra cứu | Tài liệu |
|---|---|
| Cấu trúc mã, route, component, quản lý phiên và cache | [Kiến trúc và tích hợp](docs/FRONTEND_INTEGRATION_GUIDE.md) |
| Yêu cầu chức năng, các bước và trạng thái giao diện | [Nghiệp vụ Frontend](docs/BUSINESS_RULES.md) |
| API sử dụng theo màn hình, ví dụ | [Tích hợp API](docs/API_DOCUMENTATION.md) |
| Kiểu ID, giá, thông số, điểm và lịch sử | [Mô hình dữ liệu giao diện](docs/DATABASE_SCHEMA.md) |
| Kiểm thử bàn giao | [Ma trận kiểm thử Frontend](docs/TESTING.md) |
| Cấu hình runtime, build, Vercel và lỗi thường gặp | [Triển khai Frontend](docs/DEPLOYMENT.md) |

Các liên kết chéo giữa Frontend và Backend dùng cấu trúc hai checkout cùng cấp.
