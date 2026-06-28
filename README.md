# Đồ Án Cuối Kỳ – Lập Trình Web Front-End

## Tên Đề Tài
**VietExplore – Website Giới Thiệu Tour Du Lịch Việt Nam**


## Thành Viên Nhóm

| Họ Tên | MSSV | Công Việc |
|--------|------|-----------|
| Nguyễn Minh Lương | 26510501001 | Trang chủ (Hero, Carousel), Navbar, Footer |
| Nguyễn Công Khanh | 26320501006 | Phần Giới Thiệu, Cards Tour, Bootstrap UI |
| Trần Văn Thể | 26310501013 | JavaScript, Form liên hệ, README, GitHub Pages |



## Công Nghệ Sử Dụng

- **HTML5** – Cấu trúc trang
- **CSS3** – Custom Properties (CSS Variables) cho Dark Mode
- **Bootstrap 5.3** – Grid, Navbar, Cards, Carousel, Modal
- **Bootstrap Icons** – Bộ icon đẹp và nhất quán
- **JavaScript (Vanilla)** – Các chức năng tương tác
- **GitHub Pages** – Hosting miễn phí


## Cấu Trúc Thư Mục

```
tour-du-lich/
│
├── index.html          ← Trang chủ chính
├── README.md
│
├── assets/
│   ├── css/
│   │   └── style.css   ← CSS tùy chỉnh + Dark Mode tokens
│   └── js/
│   |   └── script.js   ← Toàn bộ JavaScript
│   |---images
└── pages/
    └── thuvien.html    ← Trang thư viện ảnh

```



## Chức Năng Đã Làm

### Yêu Cầu Bắt Buộc 
- [x] **Navbar** – Logo, menu điều hướng, responsive Bootstrap
- [x] **Hero Section** – Tiêu đề, mô tả, nút CTA, Bootstrap Carousel ảnh nền
- [x] **Phần Giới Thiệu** – Thống kê, tính năng nổi bật, hình ảnh
- [x] **6 Tour Cards** – Tên, mô tả, ảnh, giá, nút chi tiết (Bootstrap Card)
- [x] **Form Liên Hệ** – Họ tên, email, SĐT, nội dung, nút gửi
- [x] **Footer** – Tên website, thông tin liên hệ, bản quyền

### JavaScript (≥ 3 chức năng) 
1. **Kiểm tra form liên hệ** – Validate họ tên, email, SĐT, nội dung
2. **Tìm kiếm tour** – Lọc realtime theo từ khóa
3. **Lọc theo danh mục** – Miền Bắc / Trung / Nam / Quốc Tế
4. **Nút quay về đầu trang** – Hiện khi cuộn xuống > 400px
5. **Đổi giao diện Sáng/Tối** – Lưu vào localStorage

### Nâng Cao (Cộng Điểm) 
- [x] **Bootstrap Carousel** – Slider ảnh nền tự động ở Hero
- [x] **Bootstrap Modal** – Xem chi tiết tour với ảnh + mô tả đầy đủ
- [x] **Tìm kiếm kết hợp Lọc danh mục** – Hai filter hoạt động song song
- [x] **Dark Mode** – CSS Variables + localStorage persistence
- [x] **Nhiều trang HTML** – `index.html` + `pages/gallery.html`
- [x] **Responsive** – Tốt trên mobile, tablet, desktop

---

## Link Sản Phẩm

- **GitHub Repository:** `https://github.com/nguyenminhluongcamau-ai/tour-du-lich`
- **GitHub Pages:** `https://nguyenminhluongcamau-ai.github.io/tour-du-lich/`

---

## Hướng Dẫn Chạy Local

```bash
# Clone repo về
git clone https://github.com/[username]/tour-du-lich.git
cd tour-du-lich

# Mở trực tiếp file index.html trong trình duyệt
# Hoặc dùng Live Server (VS Code Extension)
```




