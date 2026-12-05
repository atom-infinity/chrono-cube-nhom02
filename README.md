# CHRONO CUBE — Website Nhóm 02 (Cay 5 môn)

Website chính thức của **Nhóm 02 – Cay 5 môn** (Lớp `26C10`, Trường Đại học Khoa học Tự nhiên – ĐHQG-HCM, Năm học 2026–2027) giới thiệu thông tin nhóm, hồ sơ 5 thành viên, thư viện hoạt động trên lớp, tài liệu vận hành và trình diễn tương tác mô hình 3D **CHRONO CUBE 5-in-1**.

> **“Lật mở sự tập trung, làm chủ nhịp điệu của riêng bạn”**

---

## Cấu trúc thư mục

```text
chrono-cube-web/
├── index.html              # Trang chủ tổng hợp (Hero, 3D Showcase, Giới thiệu, Thành viên, Hoạt động, Quy tắc)
├── product.html            # Trang Sản phẩm CHRONO CUBE & Studio 3D đầy đủ 6 mặt
├── about.html              # Trang Giới thiệu nhóm, Hợp đồng thành lập nhóm (Team Charter) & Sitemap
├── members.html            # Danh sách 5 thành viên & bảng phân công nhiệm vụ
├── member.html             # Trang hồ sơ chi tiết từng thành viên (?id=...)
├── activities.html         # Thư viện hình ảnh hoạt động trên lớp (Xây cầu giấy, Thả trứng, Họp nhóm)
├── 404.html                # Trang lỗi 404 cho GitHub Pages
├── .nojekyll               # Tắt xử lý Jekyll khi host trên GitHub Pages
├── css/
│   └── styles.css          # Hệ thống giao diện đồng bộ màu sắc Poster CHRONO CUBE & Responsive Mobile
├── js/
│   ├── data.js             # Toàn bộ dữ liệu nhóm, 5 thành viên, 6 chế độ 3D, hoạt động, hợp đồng
│   ├── main.js             # Thanh điều hướng, Footer, Modal hồ sơ, Lightbox ảnh, Tabs
│   └── cube3d.js           # Trình diễn 3D tương tác Three.js + GLTFLoader + 6 màn hình E-Ink sống động
└── assets/
    ├── models/
    │   └── chrono-cube.glb # Mô hình 3D tối ưu từ Chrono_Cube_3D.stl (~204 KB, giảm 86% dung lượng)
    ├── docs/
    │   └── poster-chrono-cube.pdf
    └── images/             # Logo, ảnh render MARATHON/TIMEBOXING, Sitemap, ảnh thành viên & hoạt động
```

---

## Hướng dẫn đưa lên GitHub Pages (Host miễn phí)

Website được xây dựng thuần **HTML / CSS / JavaScript tĩnh**, không cần bước build (`npm build`), sẵn sàng host trực tiếp lên GitHub Pages:

1. Tạo một repository mới trên GitHub (ví dụ: `chrono-cube-nhom02`).
2. Upload **toàn bộ nội dung bên trong thư mục `chrono-cube-web/`** lên nhánh `main` của repository (đảm bảo `index.html` nằm ở thư mục gốc của repo):
   ```bash
   cd chrono-cube-web
   git init
   git add .
   git commit -m "Deploy CHRONO CUBE website - Nhom 02 Cay 5 mon"
   git branch -M main
   git remote add origin https://github.com/<ten-tai-khoan>/<ten-repo>.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages**:
   - **Source**: chọn `Deploy from a branch`
   - **Branch**: chọn `main` và thư mục `/ (root)` → bấm **Save**.
4. Chờ 1–2 phút, truy cập địa chỉ `https://<ten-tai-khoan>.github.io/<ten-repo>/`.

---

## Chạy thử trên máy tính cá nhân (Local Preview)

Vì trình duyệt chặn tải file `.glb` và ES Modules khi mở trực tiếp qua giao thức `file://`, hãy chạy một máy chủ tĩnh nhỏ để xem đầy đủ mô hình 3D:

```bash
cd chrono-cube-web
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000`.

---

## Cách cập nhật ảnh thật & thông tin cá nhân

Tất cả nội dung văn bản và đường dẫn hình ảnh đều tập trung trong **`js/data.js`**:

1. **Thay ảnh chụp tập thể, ảnh chân dung thành viên và ảnh hoạt động trên lớp**:
   - Nén ảnh sang `.webp` hoặc `.jpg` (dung lượng khuyến nghị `< 300 KB/ảnh`) và chép vào thư mục `assets/images/`.
   - Mở `js/data.js` và đổi đường dẫn tương ứng (`groupPhoto`, `avatar`, `photos[].src`).
2. **Cập nhật email, sở thích, kỹ năng, châm ngôn từng thành viên**:
   - Chỉnh trực tiếp trong mảng `members` ở file `js/data.js` — thay đổi sẽ tự động cập nhật trên cả Trang chủ, Trang Thành viên, Modal xem nhanh và Trang hồ sơ riêng (`member.html`).
