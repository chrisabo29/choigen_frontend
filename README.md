# CHOIGEN Frontend

Ứng dụng React cho danh mục, so sánh và đề xuất sản phẩm. Frontend dùng Vite, React Router, Axios, TanStack Query, Zustand, React Hook Form, Zod, Tailwind CSS và CSS riêng theo màn hình.

## Chạy cục bộ

1. Chuẩn bị MySQL, Redis và Backend theo [hướng dẫn Backend](../backend/README.md).
2. Trong `frontend`, dùng Node.js 24 rồi chạy `npm ci` và `npm run dev`.
3. Mở URL Vite hiển thị. Với cổng mặc định, đặt `FRONTEND_ORIGIN=http://localhost:5173` trong môi trường Backend. Cập nhật giá trị này nếu Vite mở cổng khác.

Có thể sao chép [.env.example](.env.example) thành `.env` để cấu hình khi cần.

| Biến | Mục đích |
|---|---|
| `VITE_API_BASE_URL` | URL có prefix `/api/v1`. Mặc định dev là `http://localhost:5000/api/v1`; bản build dùng `/api/v1` trên cùng origin. |
| `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL`, `VITE_INSTAGRAM_URL`, `VITE_GITHUB_URL` | URL công khai của các kênh mạng xã hội ở footer. |

Giá trị `VITE_*` đi vào bundle và chỉ nên chứa thông tin công khai.

## Cấu trúc

| Thư mục | Vai trò |
|---|---|
| `src/routes/`, `src/layouts/`, `src/pages/` | Route React, layout, màn hình danh mục, xác thực, hồ sơ và lịch sử. |
| `src/components/`, `src/styles/` | Thành phần dùng chung, token, Light Mode và Dark Mode. |
| `src/services/`, `src/schemas/` | Client HTTP và validation Zod. |
| `src/stores/`, `src/query/`, `src/hooks/` | Trạng thái phiên, luồng so sánh, truy vấn và cập nhật cache. |
| `src/assets/`, `public/fonts/` | Favicon, logo, icon và Be Vietnam Pro với các font weight 400, 500, 600, 700. |

Ảnh sản phẩm và banner lấy từ API. Asset trong `src/assets/figma/` được tham chiếu từ component qua `designAsset()` hoặc từ CSS.

## Các trang thông tin trong footer

| Nhóm | Đường dẫn |
|---|---|
| Liên hệ | `/feedback`, `/report-bug`, `/guide`, `/faq` |
| Về chúng tôi | `/about`, `/terms`, `/privacy` |

Phản hồi và báo cáo lỗi chỉ xem trước nội dung trong giao diện.

## Kiểm tra và xây dựng

```sh
npm run lint
npm run build
```

`npm run build` tạo `dist/`. `npm run preview` phục vụ bản build để xem cục bộ. Cấu hình URL API và CORS phù hợp nếu muốn dùng API cùng bản preview. Xem [hướng dẫn deploy](../backend/docs/DEPLOYMENT.md) cho reverse proxy, SPA fallback và cookie HTTPS.

## Tài liệu

- [Tích hợp theo màn hình](docs/FRONTEND_INTEGRATION_GUIDE.md)
- [API và ví dụ](docs/API_DOCUMENTATION.md)
- [Nghiệp vụ](docs/BUSINESS_RULES.md) và [schema MySQL](docs/DATABASE_SCHEMA.md)
