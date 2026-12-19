# Đóng gói và triển khai Frontend

Để chạy trên máy cá nhân, xem [README](../README.md).

1. Chọn thư mục gốc của kho Frontend. Cài thư viện bằng `npm ci`.
2. Nếu API ở máy chủ khác, đặt `VITE_API_BASE_URL` bằng địa chỉ HTTPS đầy đủ đến `/api/v1` trước khi đóng gói. Đặt `FRONTEND_ORIGIN` trên Backend theo địa chỉ giao diện.
3. Chạy `npm run build`. Dùng `npm run preview` để xem thử hoặc đưa thư mục `dist/` lên máy chủ web.
4. Khi dùng chung tên miền, chuyển tiếp `/api/v1/*` đến Backend trước khi chuyển các đường dẫn giao diện về `index.html` cho React Router.

## Kiểm tra sau khi triển khai

- Tải lại trực tiếp `/products`. Nếu gặp lỗi 404, kiểm tra quy tắc chuyển về `index.html`.
- Nếu danh mục nhận HTML thay vì JSON, kiểm tra đường dẫn API và thứ tự chuyển tiếp.
- Nếu đổi biến `VITE_*`, đóng gói lại. Chỉ dùng các biến này cho thông tin công khai, gồm cả liên kết mạng xã hội trong [tệp mẫu](../.env.example).
