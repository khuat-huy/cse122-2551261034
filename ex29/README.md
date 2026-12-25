# Bài 29 — Bảng dữ liệu sinh viên & Phân trang

## Description

Trang “Bảng kết quả học tập” dùng Bootstrap 6.0.0-alpha.2 để trình bày năm kết quả trong đề, huy hiệu học kỳ, trạng thái và thanh phân trang.

## Structure

```text
ex29/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── demo.png
```

## Demo

![Bảng kết quả học tập trên màn hình rộng](images/demo.png)

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex29/index.html` trong trình duyệt hoặc dùng Live Server. Trang tĩnh cần kết nối mạng để tải Bootstrap qua jsDelivr. Dùng các liên kết **Trước**, **Sau** hoặc số trang để đổi trạng thái chọn. URL lưu số trang và hỗ trợ quay lại hoặc tiến tới bằng trình duyệt. PDF chỉ cung cấp năm bản ghi và mô tả đổi trạng thái phân trang, nên các nút không thay danh sách bằng dữ liệu giả.

## Design Specs

| Thành phần | Quy cách |
| --- | --- |
| Bảng | Sáu cột, năm bản ghi theo đề, tiêu đề tối, màu xen kẽ và hover |
| Huy hiệu | Học kỳ dùng `theme-primary`; Đạt dùng `theme-success`, Thi lại dùng `theme-warning` |
| Phân trang | Mặc định trang 1, chỉ có một `aria-current="page"`, vô hiệu nút ở hai đầu |
| Màn hình hẹp | Cuộn ngang trong vùng bảng ở 375px |
| Ảnh | Trang không tải ảnh. Tệp demo chỉ phục vụ README. |

## Author

Khuất Quang Huy (2551261034)
