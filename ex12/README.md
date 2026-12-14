# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Description

Ứng dụng web mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu ngày bất kỳ bằng JavaScript:
- Tự động tính thứ trong tuần bằng `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Tự động hiển thị lời chào theo giờ thực tế (`new Date().getHours()`): *Chào buổi sáng!* (trước 12h), *Chào buổi chiều!* (12h–17h), hoặc *Chào buổi tối!* (từ 18h trở đi).
- Chặn tải lại trang khi gửi form (`event.preventDefault()`) và kiểm tra tính hợp lệ của ngày/tháng/năm.

## Structure

```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── Nen.gif
│   └── demo.png
└── README.md
```

## Demo

![Demo Bài 12 — Ứng dụng In lịch tờ](images/demo.png)

## Usage

Mở `ex12/index.html` trên trình duyệt hoặc chạy qua VS Code Live Server, nhập **Ngày / Tháng / Năm** rồi nhấn **In lịch** để cập nhật tờ lịch ngay lập tức.

## Author

- **Name:** Khuất Quang Huy (`2551261034`)
