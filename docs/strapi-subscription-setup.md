# Hướng dẫn tạo Collection Type Subscriptions trên Strapi v5

Tài liệu này hướng dẫn cài đặt Collection Type `Subscriptions` để quản lý đăng ký nhận thông tin (newsletter) trên Strapi v5.

## 1. Tạo Collection Type

1. Đăng nhập vào Admin Panel của Strapi
2. Đi tới **Content-Type Builder** (Trình xây dựng loại nội dung)
3. Chọn **Create new collection type**
4. Đặt tên cho collection type là `Subscription`

## 2. Thêm các trường (Fields)

Thêm các trường sau:

| Tên trường       | Loại trường     | Miêu tả                                |
|------------------|-----------------|----------------------------------------|
| email            | Email (unique)  | Email của người đăng ký                |
| active           | Boolean         | Trạng thái đăng ký (mặc định: true)    |
| source           | String (short)  | Nguồn đăng ký (website, footer, popup) |
| ipAddress        | String (short)  | Địa chỉ IP của người đăng ký           |
| subscribedAt     | DateTime        | Thời điểm đăng ký                      |
| unsubscribedAt   | DateTime        | Thời điểm hủy đăng ký (có thể null)    |
| lastEmailSentAt  | DateTime        | Thời điểm gửi email cuối cùng          |

## 3. Cấu hình quyền hạn

Để Collection Type hoạt động đúng với ứng dụng đã tạo, bạn cần phải cấu hình quyền hạn phù hợp:

1. Đi tới **Settings > Roles & Permissions**
2. Chọn vai trò "Public" (Công khai)
3. Trong phần "Subscription", chọn các quyền:
   - `find`: Cho phép hiển thị danh sách đăng ký (tùy theo nhu cầu)
   - `create`: **Quan trọng** - Cho phép người dùng đăng ký newsletter

4. Chọn vai trò "Authenticated" (Đã xác thực)
5. Trong phần "Subscription", chọn các quyền:
   - `find`: Cho phép xem danh sách đăng ký
   - `findOne`: Cho phép xem chi tiết một đăng ký
   - `update`: Cho phép cập nhật trạng thái đăng ký

6. Chọn vai trò "Admin" (Quản trị viên)
7. Trong phần "Subscription", chọn tất cả quyền

## 4. Sử dụng Strapi API

Sau khi thiết lập, Strapi sẽ tự động tạo các API endpoints sau:

- `GET /api/subscriptions`: Lấy danh sách đăng ký (có phân trang)
- `GET /api/subscriptions/:id`: Lấy thông tin chi tiết một đăng ký
- `POST /api/subscriptions`: Tạo đăng ký mới
- `PUT /api/subscriptions/:id`: Cập nhật đăng ký
- `DELETE /api/subscriptions/:id`: Xóa đăng ký (không nên sử dụng, thay vào đó hãy đặt active=false)

## 5. Chạy và kiểm tra

Sau khi hoàn thành các bước trên:

1. Khởi động lại Strapi để áp dụng các thay đổi
2. Vào phần Content Manager để kiểm tra collection type mới
3. Thử tạo một số bản ghi để đảm bảo các trường hoạt động đúng

Lưu ý: Tất cả logic xử lý như subscribe/unsubscribe đã được xử lý trong phần frontend thông qua `subscriptionActions.ts` và các components liên quan.
