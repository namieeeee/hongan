/**
 * ============================================================
 * CẤU HÌNH THIỆP MỜI LỄ TỐT NGHIỆP
 * Bạn chỉ cần sửa thông tin trong file này là toàn bộ thiệp sẽ tự cập nhật!
 * ============================================================
 */
window.THIEP_CONFIG = {
  // 1. Thông tin tân cử nhân
  tenTanCuNhan: "Nguyễn Minh Khôi",
  danhXung: "Tân Cử Nhân",
  khoaHoc: "Class of 2026",
  nganhHoc: "Kỹ thuật Máy tính",
  truongHoc: "Đại học Bách Khoa TP.HCM",

  // 2. Lời mời & lời cảm ơn
  tenKhachMacDinh: "Bạn và Người thân", // Hiển thị khi link không có ?to=Ten
  loiMoiNgan:
    "Sau 4 năm đầy kỷ niệm, cuối cùng cột mốc đặc biệt nhất thời sinh viên cũng đã đến. Sự hiện diện của bạn sẽ làm ngày tốt nghiệp của mình trở nên trọn vẹn và ý nghĩa hơn bao giờ hết!",
  loiCamOn:
    "Cảm ơn gia đình, thầy cô và những người bạn tuyệt vời đã luôn đồng hành, sẻ chia và tiếp thêm động lực trong suốt chặng đường vừa qua.",

  // 3. Thời gian & địa điểm (Định dạng ISO cho bộ đếm ngược: YYYY-MM-DDTHH:MM:SS+07:00)
  ngayGioISO: "2026-12-20T08:30:00+07:00",
  thuNgayHienThi: "Chủ Nhật, 20 Tháng 12, 2026",
  gioHienThi: "08:30 – 11:30",
  tenDiaDiem: "Hội trường A5 — Đại học Bách Khoa",
  diaChiChiTiet: "268 Lý Thường Kiệt, Phường 14, Quận 10, TP. Hồ Chí Minh",
  dressCode: "Lịch sự / Tone trắng, kem hoặc xanh navy",

  // 4. Liên kết tiện ích
  linkGoogleMaps: "https://maps.google.com/?q=268+Ly+Thuong+Kiet,+Quan+10,+TP+HCM",
  soDienThoai: "0901234567",
  linkZalo: "https://zalo.me/0901234567",

  // 5. Lịch trình buổi lễ
  lichTrinh: [
    {
      gio: "08:30",
      tieuDe: "Đón khách & Check-in",
      moTa: "Gặp gỡ, chụp ảnh lưu niệm tại sảnh Hội trường A5",
    },
    {
      gio: "09:15",
      tieuDe: "Nghi thức trao bằng",
      moTa: "Lễ vinh danh và trao bằng tốt nghiệp chính thức",
    },
    {
      gio: "10:30",
      tieuDe: "Chụp ảnh kỷ niệm",
      moTa: "Lưu giữ khoảnh khắc đáng nhớ cùng gia đình & bạn bè tại sân trường",
    },
  ],

  // 6. Ảnh cá nhân & Album kỷ yếu
  // Để trống "" sẽ dùng khung minh họa mặc định đẹp mắt.
  // Khi có ảnh thật, chỉ cần bỏ vào thư mục assets/ và điền đường dẫn, ví dụ: "assets/avatar.jpg"
  anhDaiDien: "",
  albumAnh: [
    {
      src: "",
      chuThich: "Thanh xuân rực rỡ — 2022–2026",
      tag: "Kỷ yếu",
    },
    {
      src: "",
      chuThich: "Những người bạn đồng hành tuyệt vời",
      tag: "Bạn bè",
    },
    {
      src: "",
      chuThich: "Sẵn sàng cho hành trình mới",
      tag: "Tốt nghiệp",
    },
  ],

  // 7. Nhạc nền (tùy chọn)
  // Nếu bạn thêm file nhạc vào thư mục assets/music.mp3 thì điền "assets/music.mp3".
  // Nếu để trống "", thiệp sẽ tự phát giai điệu hộp nhạc nhẹ nhàng khi bấm nút loa.
  fileNhacNen: "",
};
