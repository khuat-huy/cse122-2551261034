# Bài 22 — Chuyển đổi giao diện Sáng / Tối

## Description

Trang gồm ba thẻ minh họa biến CSS, đổi giao diện bằng JavaScript và chuyển màu bằng CSS transition. Trang mở ở chế độ tối. Nút gạt đồng bộ lớp `.toi`, trạng thái `aria-checked` và dòng thông báo.

## Structure

```text
ex22/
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

![Giao diện tối mặc định của Bài 22](images/demo.png)

Ảnh chỉ minh họa kết quả trong README. Trang bài tập được dựng hoàn toàn bằng HTML, CSS và JavaScript.

## Installation

```bash
git clone https://github.com/khuat-huy/cse122-2551261034.git
cd cse122-2551261034
```

## Usage

Mở `ex22/index.html` trong trình duyệt hoặc qua Live Server. Bấm nút gạt hoặc nhấn Tab để đưa tiêu điểm tới nút, rồi nhấn Space hoặc Enter. Khi mở lại trang, giao diện trở về chế độ tối mặc định.

## Design Specs

| Biến | Sáng `:root` | Tối `body.toi` |
| --- | --- | --- |
| `--nen` | `#ffffff` | `#0f172a` |
| `--chu` | `#0f172a` | `#e2e8f0` |
| `--the` | `#f1f5f9` | `#1e293b` |
| `--vien` | `#e2e8f0` | `#334155` |
| `--nhan` | `#2563eb` | `#60a5fa` |

Nút gạt có kích thước 64 × 32 px. Màu nền, màu chữ và nút gạt chuyển trong 220 ms. Hiệu ứng chuyển động tắt khi hệ thống bật chế độ giảm chuyển động.

## Author

Khuất Quang Huy (2551261034)
