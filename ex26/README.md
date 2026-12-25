# Bài 26 — Form đăng ký CLB Lập trình Web

## Description

Biểu mẫu Bootstrap 6.0.0-alpha.2 cho phép chọn lớp, kỹ năng yêu thích và xác nhận cam kết tham gia. JavaScript kiểm tra dữ liệu, hiển thị kết quả trên trang và ẩn thông báo khi sửa hoặc nhập lại dữ liệu.

## Structure

```text
ex26/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
├── images/
│   └── demo.png
└── js/
    └── script.js
```

## Demo

![Biểu mẫu đăng ký CLB ở chế độ sáng](images/demo.png)

Trang bài tập không tải ảnh. Ảnh chụp minh họa chỉ dùng trong README.

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex26/index.html` trong trình duyệt hoặc dùng Live Server. Cần kết nối mạng để tải Bootstrap từ jsDelivr. Điền các trường bắt buộc và chọn **Đăng ký ngay** để xem kết quả. Chọn **Nhập lại** để khôi phục giá trị mặc định.

## Design Specs

| Thành phần | Đặc tả |
| --- | --- |
| Thẻ biểu mẫu | Căn giữa, rộng tối đa 720px, tiêu đề nền xanh |
| Lưới | `row g-5`, `md:col-6` từ 768px và một cột ở màn hình hẹp |
| Trường nhập | `form-control`, nhãn liên kết với trường, kiểm tra hợp lệ gốc |
| Lựa chọn | Radio HTML5 / CSS3 và ô cam kết được chọn mặc định |
| Phản hồi | `#ketQua.alert.theme-success`, ẩn trước khi đăng ký |
| Tùy chọn hệ thống | Chế độ tối, giảm chuyển động, vòng focus cho bàn phím |

## Author

Khuất Quang Huy (2551261034)
