# Bài 30 — Bảng điều khiển quản trị Admin Dashboard

## Description

Dashboard học phần Web của CSE.TLU Admin dùng Bootstrap 6.0.0-alpha.2, gồm sidebar, bốn thẻ chỉ số và danh sách tiến độ bốn chương.

## Structure

```text
ex30/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── demo.png
```

## Demo

![Dashboard học phần Web ở chế độ sáng](images/demo.png)

Trang bài tập không tải ảnh. Ảnh chụp chỉ dùng trong README.

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex30/index.html` trực tiếp hoặc qua Live Server. Dự án tĩnh cần kết nối mạng để tải Bootstrap qua jsDelivr. Dùng menu để đi đến các vùng chỉ số và báo cáo. Nút **Thêm bài tập** mở hộp thoại nhập tên; mục mới xuất hiện trong phiên hiện tại và mất khi tải lại trang. Các chỉ số trong đề là dữ liệu mẫu cố định.

## Design Specs

| Thành phần | Quy cách |
| --- | --- |
| Khung trang | `container-fluid px-0`, hàng `g-0 min-vh-100` |
| Sidebar | 230px trên máy tính; xếp trên nội dung ở màn hình hẹp |
| KPI | `md:col-3`, bốn cột từ 768px, thanh cao 6px |
| Số liệu | 128, 96, 32 và 7.8; tiến độ 80%, 75%, 25% và 78% |
| Tiến độ chương | Bốn mục trong `list-group list-group-flush` |
| Tùy chọn hệ thống | Hỗ trợ chế độ tối, giảm chuyển động và tiêu điểm bàn phím |

## Author

Khuất Quang Huy (2551261034)
