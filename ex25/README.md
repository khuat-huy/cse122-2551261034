# Bài 25 — Trang du lịch với Navbar & Grid

## Description

Trang CSE.TLU Travel giới thiệu Vịnh Hạ Long, Thác Bản Giốc và Đỉnh Fansipan. Trang dùng Bootstrap 6.0.0-alpha.2, Drawer cho điều hướng hẹp và lưới ba thẻ cùng chiều cao.

## Structure

```text
ex25/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   └── demo.png
└── js/
    └── navigation.js
```

## Demo

![Giao diện CSE.TLU Travel ở chiều rộng 1280 px](images/demo.png)

## Design Specs

| Thành phần | Thông số |
| --- | --- |
| Navbar | `lg:navbar-expand`, menu ngang từ 1024 px, Drawer bên phải dưới 1024 px |
| Hero | `p-7 mb-7 bg-white rounded-5 shadow-sm` |
| Lưới | `row g-7`, mỗi thẻ trong `md:col-4`, xếp một cột dưới 768 px |
| Hình ảnh | 180 px, `object-fit: cover`, giữ kích thước gốc trong thuộc tính HTML |
| Chân trang | `bg-black fg-white text-center py-5 mt-7` |
| Tùy chọn hệ thống | Giao diện tối và giảm chuyển động |

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex25/index.html` bằng trình duyệt hoặc dùng Live Server. Trang tải CSS và module Bootstrap từ jsDelivr, nên cần kết nối mạng. Menu thu gọn đóng qua nút đóng, phím Escape hoặc khi chọn liên kết. Mỗi nút “Xem thêm” mở thông tin địa danh ngay trên trang.

## Author

Khuất Quang Huy (2551261034)
