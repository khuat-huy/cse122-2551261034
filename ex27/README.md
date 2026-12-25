# Bài 27 — Trang sản phẩm du lịch với Card, Modal & Accordion

## Description

Trang “Danh lam thắng cảnh” giới thiệu Hang Sơn Đoòng, Đồng bằng sông Cửu Long và Động Phong Nha bằng Bootstrap 6.0.0-alpha.2. Nút Chi tiết mở hộp thoại gốc của trình duyệt, còn phần hỏi đáp dùng hai mục `details` cùng nhóm.

## Structure

```text
ex27/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── demo.png
```

## Demo

![Ba thẻ địa danh và phần hỏi đáp](images/demo.png)

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex27/index.html` bằng Live Server hoặc trực tiếp trong trình duyệt hiện đại. Cần kết nối mạng để tải Bootstrap qua jsDelivr. Chọn **Chi tiết** để xem thông tin và dùng **Đóng** hoặc phím Escape để rời hộp thoại. Chi phí trong phần chi tiết chỉ dùng để minh họa.

## Design Specs

| Thành phần | Quy cách |
| --- | --- |
| Lưới | `row g-7`, cột `sm:col-6 lg:col-4`; mốc 576 và 1024 px |
| Thẻ | `card h-100 shadow-sm`, ảnh cao 175 px với `object-fit: cover` |
| Accordion | Hai `details name="ac"`, mục Kinh nghiệm du lịch mở sẵn |
| Dialog | `#md`, cập nhật tiêu đề và nội dung từ `show.bs.dialog` |
| Tùy chọn hệ thống | Hỗ trợ chế độ tối và giảm chuyển động |

## Author

Khuất Quang Huy (2551261034)
