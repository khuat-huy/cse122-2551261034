# Bài 28 — Trình chiếu ảnh Carousel & Tabs

## Description

Trang “Khám phá điểm đến” dùng Bootstrap 6.0.0-alpha.2 để trình chiếu Vịnh Hạ Long, Hang Sơn Đoòng và Thác Bản Giốc. Ba tab trình bày giới thiệu, lịch trình và chi phí.

## Structure

```text
ex28/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── demo.png
```

## Demo

![Carousel và các tab trong giao diện sáng](images/demo.png)

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex28/index.html` bằng Live Server hoặc trong trình duyệt hiện đại. Cần mạng để tải Bootstrap qua jsDelivr. Dùng nút Trước, Tiếp hoặc chỉ mục để đổi ảnh. Dùng Tab để đưa tiêu điểm tới thanh thông tin và phím mũi tên để đổi tab.

## Design Specs

| Thành phần | Quy cách |
| --- | --- |
| Khung nội dung | Rộng tối đa 900px |
| Carousel | Ba ảnh cao 360px, `object-fit: cover`, không tự chạy |
| Chú thích | Nền đen 50%, chữ trắng, ở giữa phía dưới |
| Tabs | Giới thiệu mặc định, Lịch trình, Chi phí |
| Tuỳ chọn hệ thống | Giao diện tối và giảm chuyển động |

## Author

Khuất Quang Huy (2551261034)
