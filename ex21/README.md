# Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Description

Trang cổng thông tin gồm banner, menu chủ đề, nội dung bài tập và cột quảng cáo. Bốn vùng được khai báo bằng CSS Grid Areas và xếp thành một cột ở màn hình rộng tối đa 700px.

## Structure

```text
ex21/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── ad-01.gif
    ├── ad-02.gif
    ├── banner-background.jpg
    ├── demo.png
    └── logo.gif
```

## Demo

![Giao diện cổng thông tin bốn vùng trên máy tính](images/demo.png)

## Design Specs

| Thành phần | Thông số |
| --- | --- |
| Grid | `"banner banner banner"` và `"menu main qc"` |
| Banner | Nền `#C62828` kết hợp ảnh nền và logo |
| Menu dọc | Rộng 200px, chuyển sắc từ `#C62828` đến `#8E0000` |
| Menu con | Nền `#FFE082`, bo góc |
| Khung nội dung | Nền `#FFFFFF`, viền `#E0E0E0` ở chế độ sáng |
| Quảng cáo | Cột rộng 160px, hai ảnh GIF xếp dọc |
| Màn hình hẹp | Một cột theo thứ tự banner, menu, nội dung và quảng cáo |
| Chế độ tối | Tự đổi nền và màu chữ nội dung theo cài đặt hệ thống |

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex21/index.html` trong trình duyệt hoặc dùng Live Server. Các mục ở menu con dẫn tới phần mô tả bài tập ngay trên trang. Ba chủ đề còn lại trong menu dọc dẫn đến các bài thực hành liên quan trong cùng repository.

Tệp `bai21.html` trong đề cũ tương ứng với `ex21/index.html` theo quy chuẩn nộp bài.

## Author

Khuất Quang Huy (2551261034)
