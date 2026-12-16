# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Description

Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Validation) bằng JavaScript:
- Kiểm tra 4 trường: **Họ và tên** (≥ 2 ký tự), **Email** (Regex chuẩn), **Mật khẩu** (≥ 6 ký tự), và **Xác nhận mật khẩu** (không rỗng, khớp mật khẩu).
- Phản hồi trực quan theo thời gian thực khi gõ (`input`) và khi nhấn **Đăng ký** (`submit`): viền đỏ `#dc2626` / nền `#fef2f2` kèm thông báo `✗ [Lý do lỗi]`, hoặc viền xanh `#16a34a` kèm `✓ Hợp lệ`.
- Nút **Đăng ký** rộng `100%` nền `#c2410c`, hỗ trợ dark mode và responsive.

## Structure

```text
ex17/
├── .gitignore
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Demo

![Demo Bài 17 — Đăng ký tài khoản](../docs/screenshots/ex17-demo.png)

## Usage

Mở `ex17/index.html` trên trình duyệt hoặc chạy qua VS Code Live Server, nhập thử thông tin hợp lệ/không hợp lệ để xem phản hồi trực tiếp dưới từng ô.

## Author

- **Name:** Khuất Quang Huy (`2551261034`)
