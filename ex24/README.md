# Bài 24 — Bảng giá dịch vụ 3 gói

## Description

Bảng giá khoá học gồm Starter, Pro và Team. Gói Pro nằm giữa, có viền và nút màu tím chàm. Nội dung quyền lợi theo đề cập nhật, trong đó gói Pro ghi “Bootstrap 6”. Trang dùng HTML và CSS thuần.

## Structure

```text
ex24/
├── .gitignore
├── README.md
├── index.html
└── css/
    └── style.css
```

## Demo

![Bảng giá ba cột với gói Pro nổi bật](../docs/screenshots/ex24-demo.png)

## Design Specs

| Thành phần | Thông số |
| --- | --- |
| Lưới | `repeat(3, 1fr)` |
| Thẻ gói | Flexbox dọc, danh sách quyền lợi dùng `flex: 1` để nút ở đáy |
| Gói Pro | Viền `2px solid #4f46e5`, nâng `translateY(-10px)`, bóng `rgba(79, 70, 229, 0.22)` |
| Nút Pro | Nền `#4f46e5`, chữ trắng |
| Màn hình ≤ 768px | Một cột, bỏ nâng gói Pro |
| Tùy chọn hệ thống | Chế độ tối và giảm chuyển động |

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex24/index.html` trong trình duyệt hoặc dùng Live Server. Các nút mở một thông báo minh hoạ ngay trên trang. Ảnh demo chỉ xuất hiện trong tài liệu.

## Author

Khuất Quang Huy (2551261034)
