# Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Description

Ứng dụng máy tính bỏ túi tương tác hỗ trợ cả chuột và bàn phím:
- Màn hình hiển thị 2 dòng nền xanh rêu tối (`#022C22`), chữ xanh lá (`#4ADE80`) phông monospace căn phải.
- Bàn phím lưới CSS Grid 4 cột × 5 hàng (`repeat(4, 1fr)`), nút `0` chiếm 2 cột (`grid-column: span 2`), phân biệt màu theo nhóm chức năng (`C`, toán tử, số, `=`).
- Bộ phân tích biểu thức đệ quy an toàn (không dùng `eval()`), hỗ trợ dấu ngoặc, phần trăm, ưu tiên nhân/chia và xử lý lỗi chia cho 0.

## Structure

```text
ex15/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Demo

![Demo Bài 15 — Máy tính bỏ túi đơn giản](../docs/screenshots/ex15-demo.png)

## Usage

Mở `ex15/index.html` trên trình duyệt hoặc chạy qua VS Code Live Server. Bạn có thể bấm nút trực tiếp trên màn hình hoặc dùng bàn phím (`0–9`, `+`, `-`, `*`, `/`, `(`, `)`, `%`, `Enter`/`=`, `Backspace`, `Esc`/`C`).

## Author

- **Name:** Khuất Quang Huy (`2551261034`)
