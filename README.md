# Thiệp Mời Lễ Tốt Nghiệp (Web Tĩnh — GitHub Pages)

## 1. Xem thử ngay trên máy
Mở trực tiếp file `index.html` bằng trình duyệt (Chrome / Edge / Safari).
- Thử cá nhân hóa tên khách mời bằng cách mở `tao-link.html` hoặc thêm `?to=Minh+Anh` vào cuối đường dẫn.

## 2. Chỉnh sửa thông tin thành thiệp của bạn
Chỉ cần mở file **`config.js`** và sửa:
- Tên tân cử nhân, ngành học, tên trường.
- Ngày giờ (`ngayGioISO`), địa điểm, link Google Maps, số điện thoại / Zalo.
- Lịch trình buổi lễ và lời cảm ơn.
- (Tùy chọn) Tạo thư mục `assets/`, bỏ ảnh kỷ yếu (`avatar.jpg`, `anh1.jpg`...) hoặc nhạc (`music.mp3`) vào rồi điền tên file trong `config.js`.
- (Tùy chọn) Mở `index.html` sửa thẻ `<meta property="og:image" ...>` thành link ảnh bìa của bạn để khi gửi link qua Zalo/Messenger hiện ảnh preview thật đẹp.

## 3. Đưa lên GitHub Pages miễn phí (trong 2 phút)
1. Tạo một repository **Public** mới trên GitHub (ví dụ: `thiep-tot-nghiep`).
2. Upload toàn bộ file (`index.html`, `config.js`, `tao-link.html`, thư mục `assets/` nếu có) lên nhánh `main`.
3. Vào **Settings → Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `(root)` → bấm **Save**.
4. Đợi khoảng 1 phút, GitHub sẽ cấp link dạng:
   `https://<ten-github-cua-ban>.github.io/thiep-tot-nghiep/`
5. Mở `https://<ten-github-cua-ban>.github.io/thiep-tot-nghiep/tao-link.html` để tạo link có tên riêng cho từng người bạn muốn mời!
