# Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description

Thư viện trình bày sáu ảnh theo thứ tự trong đề. Chú thích địa danh luôn hiển thị ở đáy ảnh. Khi rê chuột, ảnh phóng to bên trong khung và vị trí các ô vẫn ổn định.

## Structure

```text
ex23/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── demo.png
```

## Demo

![Lưới ba cột và chú thích sáu ảnh của Bài 23](images/demo.png)

## Design Specs

| Thành phần | Thông số |
| --- | --- |
| Lưới | 3 cột trên màn hình rộng, 2 cột từ 481–760px, 1 cột từ 480px trở xuống |
| Ô ảnh `.o-anh` | Bo góc 12px, bóng mềm và `overflow: hidden` |
| Ảnh | Cao 180px, `object-fit: cover` |
| Chú thích `.lop-phu` | Định vị tuyệt đối ở đáy, nền chuyển từ trong suốt sang đen |
| Hover | `transform: scale(1.12)` với chuyển động 260ms |
| Tùy chọn hệ thống | Hỗ trợ chế độ tối và giảm chuyển động |

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex23/index.html` trong trình duyệt hoặc dùng Live Server. Rê chuột lên ảnh để xem hiệu ứng. Trên thiết bị cảm ứng, tên địa danh vẫn hiển thị cùng ảnh.

## Author

Khuất Quang Huy (2551261034)
