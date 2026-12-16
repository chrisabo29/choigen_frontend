# Cài đặt và triển khai Frontend

## Mục lục

- [Chạy cục bộ](#chạy-cục-bộ)
- [Biến môi trường](#biến-môi-trường)
- [Triển khai Vercel](#triển-khai-vercel)
- [Xử lý lỗi](#xử-lý-lỗi)

## Chạy cục bộ

Cần Node.js 24, npm và Backend truy cập được. Cài theo lockfile bằng `npm ci`, điền cấu hình trong `.env` dựa trên [mẫu](../.env.example) và chạy `npm run dev` trong thư mục Frontend. Khi dùng Vite tại `http://localhost:5173` và Backend tại cổng 5000, đặt `VITE_API_BASE_URL=http://localhost:5000/api/v1` và cho phép origin Vite trong `FRONTEND_ORIGIN` phía Backend.

```sh
npm run lint
npm run build
npm run preview
```

`build` ghi `dist/`. `preview` dùng bản đã build, nên cần build lại sau khi đổi `VITE_*`. Cấu hình origin Backend theo URL preview nếu gọi trực tiếp.

## Biến môi trường

| Biến | Giá trị và vai trò |
|---|---|
| `VITE_API_BASE_URL` | URL công khai kèm `/api/v1`. Khi bỏ trống, ứng dụng gọi `/api/v1` cùng origin cả khi chạy dev. Vite hiện không cấu hình proxy dev. |
| `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL`, `VITE_INSTAGRAM_URL`, `VITE_GITHUB_URL` | Tùy chọn, URL công khai ở Footer. Thiếu URL thì biểu tượng hiển thị tĩnh. |
| `VITE_BASE_PATH` | `vite.config.js` dùng giá trị từ môi trường tiến trình để tạo URL tài nguyên, mặc định `/`. `BrowserRouter` hiện chạy theo đường dẫn gốc; quy trình Vercel bên dưới dùng `/`. |

Các giá trị `VITE_*` trong mã giao diện xuất hiện trong bundle. Thông tin kết nối database, Redis, bí mật JWT/HMAC và quyền Gmail thuộc môi trường Backend.

## Triển khai Vercel

1. Import repository Frontend trên Vercel. Chọn thư mục chứa `package.json` Frontend làm Root Directory. Nếu checkout chứa cả hai ứng dụng, chọn thư mục `frontend`.
2. Chọn preset **Vite**, Node.js 24, Install Command `npm ci`, Build Command `npm run build` và Output Directory `dist`. [Triển khai Vite trên Vercel](https://vercel.com/docs/frameworks/frontend/vite)
3. Với Vercel và Render ở hai site khác nhau, dùng rewrite cùng origin cho `/api/v1` để giữ luồng cookie `SameSite=Lax`. Để `VITE_API_BASE_URL` trống hoặc đặt thành `/api/v1`. Ở Backend, cho phép origin HTTPS chính xác của Frontend. Xem [cấu hình Render và cookie](../../backend/docs/DEPLOYMENT.md#https-và-định-tuyến).
4. Thêm quy tắc định tuyến của dự án trước khi deploy. Ví dụ dưới đây là cấu hình tham khảo cho `vercel.json` ở thư mục Frontend. Thay host mẫu bằng host Render thật. Rewrite API phải đứng trước fallback SPA. [Rewrite và proxy trên Vercel](https://vercel.com/docs/routing/rewrites)

```json
{
  "rewrites": [
    { "source": "/api/v1/:path*", "destination": "https://choigen-api.example.com/api/v1/:path*" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

5. Mở trực tiếp `/about` và `/products/<id>` rồi tải lại. Kiểm tra `/api/v1/health` qua domain Vercel trả JSON. Đăng nhập, tải lại trang, thử ghi nhớ đăng nhập và đăng xuất trước khi bàn giao. Luồng xác thực phụ thuộc việc proxy chuyển tiếp `Set-Cookie` và `Cookie` với path `/api/v1/auth`.

Checkout hiện được dùng để mô tả cấu hình mẫu. Domain, cấu hình dashboard và kết quả triển khai thực tế cần xác nhận trên môi trường Vercel/Render của dự án.

## Xử lý lỗi

| Hiện tượng | Điểm cần kiểm tra |
|---|---|
| Dev nhận HTML hoặc 404 khi gọi API | URL API chưa đặt và Vite đang nhận `/api/v1`. Đặt URL đầy đủ trỏ Backend, sau đó khởi động lại Vite. |
| Vào từ nút thì được nhưng tải trực tiếp route bị 404 | Kiểm tra fallback của BrowserRouter về `index.html`. |
| API trên Vercel trả HTML | Kiểm tra thứ tự rewrite và prefix `/api/v1` trong destination. |
| Login thành công nhưng tải lại mất phiên | Kiểm tra origin, HTTPS, cookie và cả hai đầu proxy. Nếu hai host khác site, dùng cùng origin qua rewrite. |
| JS/CSS trả 404 làm trang trắng | Kiểm tra `VITE_BASE_PATH` ở môi trường build, thư mục `dist` và URL tài nguyên trong HTML. |
