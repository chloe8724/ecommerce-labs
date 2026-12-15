# ADV_FE – Thực hành Front-end nâng cao

## Giới thiệu
Thư mục **ADV_FE** thuộc repository **ecommerce-labs**, lưu trữ các bài thực hành Front-end nâng cao, tập trung vào hiệu ứng CSS, biến đổi phần tử và animation.

## Nội dung hiện có
### Bài 1 – CSS Transform, Transition và Animation
**File:** [Bai1.html](./Bai1.html)

Bài thực hành minh họa:
- **CSS Transform:** dùng `skew(-20deg)` để làm nghiêng hình ảnh.
- **CSS Transition:** khi đưa chuột vào ảnh, chiều rộng chuyển từ `100px` sang `200px` bằng `transition: width 2s ease 1s` (trễ 1 giây, thời gian chuyển đổi 2 giây).
- **CSS Keyframes:** tạo hiệu ứng chữ `UEH-BIT` với bóng đổ nhiều màu thông qua `@keyframes text-shadow-multicolor2`.
- **CSS Animation:** áp dụng hiệu ứng chữ lặp vô hạn bằng `animation-iteration-count: infinite`.
- **Animate.css:** dùng thư viện Animate.css phiên bản 4.1.1 để tạo hiệu ứng `animate__zoomOutUp` lặp vô hạn cho logo UEH.

### Cấu trúc thư mục
```text
ADV_FE/
├── Bai1.html       # Bài 1: Transform, Transition, CSS Animation
└── README.md       # Hướng dẫn và mô tả bài thực hành
```

## Cách chạy bài
1. Mở [Bai1.html](./Bai1.html) hoặc tải repository về máy.
2. Mở file bằng trình duyệt (Chrome, Edge, Firefox...).
3. Di chuyển chuột lên hình ảnh để quan sát hiệu ứng thay đổi kích thước.
4. Quan sát hiệu ứng chữ **UEH-BIT** và logo **UEH** được tạo bằng CSS Animation và Animate.css.

> **Lưu ý:** Hình ảnh logo và thư viện Animate.css được tải qua liên kết Internet. Cần kết nối mạng để các tài nguyên này hiển thị đầy đủ.

## Kiến thức sử dụng
| Công nghệ / thuộc tính | Mục đích |
| --- | --- |
| HTML5 | Xây dựng cấu trúc trang |
| CSS3 | Định dạng giao diện và tạo hiệu ứng |
| `transform: skew()` | Làm nghiêng hình ảnh |
| `:hover` | Kích hoạt hiệu ứng khi rê chuột |
| `transition` | Chuyển đổi thuộc tính mượt mà |
| `@keyframes` | Xây dựng các mốc của hoạt ảnh |
| `animation` | Cấu hình thời gian, tốc độ và số lần lặp |
| Animate.css | Áp dụng hiệu ứng hoạt ảnh có sẵn |

## Mục tiêu học tập
- Hiểu cách sử dụng `transform`, `transition` và `animation` trong CSS.
- Phân biệt hiệu ứng kích hoạt bằng `:hover` với hoạt ảnh chạy tự động.
- Biết sử dụng thư viện Animate.css qua CDN.
- Thực hành tạo giao diện sinh động bằng HTML và CSS.

## Thông tin
- **Sinh viên:** Ngọc Ánh
- **Chuyên ngành:** Thương mại điện tử
- **Trường:** Đại học Kinh tế Thành phố Hồ Chí Minh (UEH)
- **Repository:** [chloe8724/ecommerce-labs](https://github.com/chloe8724/ecommerce-labs)

---
*Tài liệu phục vụ học tập và thực hành Front-end.*
