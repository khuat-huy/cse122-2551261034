# Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Description

Trang thử nghiệm 13 hiệu ứng trên ảnh GIF hoa hồng. Gray được chọn khi mở trang. Chọn một nút để đổi hiệu ứng trên cùng ảnh. Wave dùng bộ lọc SVG, Mask làm mờ dần rìa ảnh và Alpha giảm độ đục của toàn ảnh.

## Structure

```text
ex20/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── demo.png
│   └── hoahong.gif
└── js/
    └── script.js
```

## Demo

![Giao diện Bài 20 khi chọn Gray](images/demo.png)

## Design Specs

| Thành phần | Thông số |
| --- | --- |
| Khung ảnh `.khung-anh` | Nền `#1c2226`, bo góc `12px` |
| Nút đang chọn | Nền `#0d6efd`; Gray mặc định dùng `grayscale(1)` |
| Chữ Special For You | Chữ nghiêng, `linear-gradient` và `background-clip: text` |
| Wave | Bộ lọc SVG dùng `feTurbulence` và `feDisplacementMap` |
| Giao diện tối | Theo `prefers-color-scheme`, giữ màu khung và màu nút theo đề |

Tệp `bai20.html` trong đề PDF tương ứng với `ex20/index.html` theo quy chuẩn nộp bài.

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex20/index.html` trong trình duyệt hoặc dùng Live Server trong Visual Studio Code. Dùng chuột hoặc phím Tab rồi Enter hay Space để chọn hiệu ứng.

## Author

Khuất Quang Huy (2551261034)
