# Kiến trúc, trạng thái và điều hướng Frontend

## Mục lục

- [Cấu trúc mã](#cấu-trúc-mã)
- [Điều hướng giao diện](#điều-hướng-giao-diện)
- [Luồng dữ liệu và cache](#luồng-dữ-liệu-và-cache)
- [Phiên và bảo vệ route](#phiên-và-bảo-vệ-route)

## Cấu trúc mã

| Vị trí | Trách nhiệm |
|---|---|
| `src/main.jsx`, `App.jsx` | Gắn `QueryClientProvider` và `BrowserRouter`, khởi tạo phiên, cuộn đầu trang khi pathname đổi và xử lý chuyển hướng đăng nhập. |
| `routes/AppRoutes.jsx`, `informationRoutes.js` | Khai báo route, tải trang bằng `lazy` và `Suspense`, dùng chung bản đồ trang thông tin với Footer. |
| `routes/comparisonFlow.js`, `layouts/` | Quy tắc truy cập từng bước, ghi nhớ URL Chọn lọc, layout chính có Footer và layout xác thực dùng chung các thẻ bán chạy. |
| `pages/` | Điều phối dữ liệu và tương tác của từng màn hình. |
| `components/common/` | `Button`, `FormField`, `SelectControl`, `Pagination` và `QueryContent` dùng lại giữa nhiều màn hình. |
| `components/product/` | `CatalogCard` hiển thị sản phẩm, `SelectionSidebar` quản lý thao tác trên danh sách chọn, `DecisionCards` dùng cho đề xuất và lịch sử, `AdBanner` tải banner theo vị trí. |
| `components/layout/` | `SiteShell`, `SiteHeader`, `SiteFooter` và `BackLink`. Header quản lý giao diện sáng/tối và thanh bước so sánh. |
| `hooks/`, `query/` | Hook bao truy vấn và ghi dữ liệu, khóa cache, cấu hình retry và xóa cache riêng tư. |
| `stores/` | `authStore` giữ phiên trong bộ nhớ. `comparisonStore` giữ lựa chọn, nhóm, từ khóa, bước được mở, URL Chọn lọc và bản nháp ghi chú. |
| `services/`, `schemas/`, `utils/` | HTTP, schema Zod ở các ranh giới đầu vào, định dạng giá/lượt bán, trình bày thông số và lỗi. |
| `styles/`, `assets/`, `public/fonts/` | Token giao diện, CSS theo màn hình, logo, biểu tượng và font. `assets/design.js` ánh xạ asset qua glob của Vite. |

## Điều hướng giao diện

```mermaid
flowchart LR
    H["/ · Trang chủ"] -->|Từ khóa| C["/compare/select hoặc /products"]
    C -->|Xem chi tiết| P["/products/:id"]
    P -->|Đường dẫn danh sách đã lưu| C
    C -->|Chọn 2–4 cùng nhóm và validate| B["/compare"]
    P -->|Cùng cơ chế chọn và validate| B
    B -->|Giúp tôi quyết định| R["/recommendation"]
    R -->|Đã đăng nhập và lưu thành công| D["/history/:id"]
    R -->|Chưa đăng nhập khi lưu| L["/login"]
    L -->|Đăng nhập với location.state.from| R
    L <-->|Chuyển biểu mẫu| A["/register hoặc /forgot-password"]
    N["Header"] --> U["/profile hoặc /history"]
    U -->|Chưa có phiên| L
    U --> D
    F["Footer của MainLayout"] --> I["/about · /guide · /faq · /feedback · /report-bug · /terms · /privacy"]
```

`MainLayout` kiểm tra bước hiện tại trước khi kết xuất màn hình. Truy cập bước chưa mở có thể quay về bước hợp lệ. Khởi tạo lượt tìm kiếm mới xóa các lựa chọn cũ. Đổi sắp xếp hoặc trang giữ danh sách đã chọn, với sắp xếp đưa kết quả về trang 0. `getProductListUrl` ưu tiên URL Chọn lọc đã lưu để giữ ngữ cảnh khi người dùng xem nối tiếp các sản phẩm liên quan.

`AuthLayout` dùng chung phần giới thiệu cho đăng nhập, đăng ký và quên mật khẩu. `AuthIntroduction` dùng tối đa ba thẻ sản phẩm từ các nhóm bán chạy. Danh sách đầy đủ route và API theo màn hình nằm ở [tích hợp API](API_DOCUMENTATION.md).

## Luồng dữ liệu và cache

```mermaid
sequenceDiagram
    actor User as Người dùng
    participant Catalog as CatalogPage
    participant Store as comparisonStore
    participant Query as TanStack Query
    participant Client as productService và Axios
    participant API as Backend
    User->>Catalog: Gửi từ khóa hoặc đổi sắp xếp
    Catalog->>Catalog: Cập nhật query URL và page
    opt Lượt tìm kiếm mới
        Catalog->>Store: Đặt từ khóa và xóa lựa chọn cũ
    end
    Catalog->>Query: Đọc bằng query key chứa bộ lọc
    Query->>Client: Gọi queryFn khi cần dữ liệu
    Client->>API: GET /products hoặc /products/search
    API-->>Client: Envelope với items và pagination
    Client-->>Query: data
    Query-->>Catalog: Pending, error hoặc data
```

- **URL** giữ từ khóa, cách sắp xếp, trang và các bộ lọc được truyền qua query. **Zustand** giữ ngữ cảnh của lượt so sánh và phiên. **React state** giữ giao diện cục bộ như thẻ banner và bản xem trước phản hồi. **TanStack Query** giữ dữ liệu máy chủ.
- Cache mặc định tươi 60 giây. Query thử lại tối đa một lần với lỗi mạng hoặc mã `500/502/503/504` khi là `ApiError`. Mutation, query so sánh và query xếp hạng tắt retry. Kết quả xếp hạng dùng khóa chứa danh sách ID theo thứ tự và mặc định tươi trong thời gian tồn tại của cache.
- Truy vấn hồ sơ và lịch sử gắn `sessionVersion`. Đổi phiên xóa cache riêng tư. Lưu/xóa lịch sử làm hết hiệu lực danh sách của phiên đang dùng. Xóa thành công còn hủy và bỏ cache chi tiết của mục đã xóa.
- Tùy chọn sáng/tối ghi vào `localStorage` dưới khóa `choigen-theme`. Trạng thái xác thực và bản nháp quyết định nằm trong bộ nhớ.

## Phiên và bảo vệ route

```mermaid
sequenceDiagram
    participant App as App và ProtectedRoute
    participant Store as authStore
    participant API as Backend
    App->>Store: initializeAuth
    Store->>API: POST /auth/refresh-token với cookie
    alt Refresh thành công
        API-->>Store: JWT mới và cookie xoay vòng
        Store->>API: GET /auth/me với Bearer
        API-->>Store: Hồ sơ
        Store-->>App: Hiển thị route riêng tư
    else 401
        Store-->>App: Xóa phiên và chuyển /login với from
    else Lỗi kết nối
        Store-->>App: Hiện lỗi và nút thử lại
    end
```

`services/api.js` gắn Bearer vào yêu cầu `requiresAuth`, dùng refresh đồng thời theo cơ chế chia sẻ một promise và thử lại yêu cầu cũ một lần khi đủ điều kiện. `sessionRequests.js` tuần tự hóa thao tác đổi cookie, dùng Web Locks giữa các tab cùng origin khi trình duyệt hỗ trợ. Đổi mật khẩu đặt `retry401: false` để giữ lỗi mật khẩu hiện tại. Khi Đăng xuất thành công, Backend thu hồi phiên và Frontend xóa trạng thái. Xem [quy tắc phiên Backend](../../backend/docs/BUSINESS_RULES.md#tài-khoản-và-phiên).
