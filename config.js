/**
 * ============================================================
 * CẤU HÌNH THIỆP MỜI LỄ TỐT NGHIỆP — TRẦN HỒNG ÂN
 * Bạn chỉ cần sửa thông tin trong file này là toàn bộ thiệp sẽ tự cập nhật!
 * ============================================================
 */
window.THIEP_CONFIG = {
  // 1. Thông tin tân kỹ sư
  tenTanCuNhan: "Trần Hồng Ân",
  danhXung: "Tân Kỹ Sư",
  khoaHoc: "Class of 2026",
  nganhHoc: "Kỹ Thuật Điện Tử",
  truongHoc: "Trường Đại học Sư Phạm Kỹ Thuật — Đại học Đà Nẵng",

  // 2. Lời mời & lời cảm ơn
  tenKhachMacDinh: "Bạn và Người thân", // Hiển thị khi link không có ?to=Ten
  loiMoiNgan:
    "Có những khoảnh khắc chỉ đến một lần trong đời. Sự hiện diện của bạn sẽ khiến ngày tốt nghiệp đặc biệt này trở nên trọn vẹn và đáng nhớ hơn bao giờ hết!",
  loiCamOn:
    "Cảm ơn gia đình, thầy cô và những người bạn tuyệt vời đã luôn đồng hành, sẻ chia và tiếp thêm động lực trong suốt chặng đường vừa qua.",

  // 3. Thời gian & địa điểm (Định dạng ISO cho bộ đếm ngược: YYYY-MM-DDTHH:MM:SS+07:00)
  ngayGioISO: "2026-12-12T08:00:00+07:00",
  thuNgayHienThi: "Thứ Bảy, 12 Tháng 12, 2026",
  gioHienThi: "08:00 (Vui lòng có mặt trước 30 phút để check-in)",
  tenDiaDiem: "Trường Đại học Sư Phạm Kỹ Thuật",
  diaChiChiTiet: "Khu đô thị Đại học Đà Nẵng, Nam Kỳ Khởi Nghĩa, Ngũ Hành Sơn, Đà Nẵng",
  dressCode: "Lịch sự / Tone trắng, kem hoặc xanh navy",

  // 4. Liên kết tiện ích
  linkGoogleMaps: "https://maps.app.goo.gl/nBDzdGahedbYMWyKA",
  soDienThoai: "", // Điền SĐT thật nếu muốn hiện nút Gọi điện (VD: "0901234567")
  linkZalo: "",    // Điền link Zalo thật nếu muốn hiện nút Nhắn Zalo (VD: "https://zalo.me/0901234567")

  // 5. Lịch trình buổi lễ
  lichTrinh: [
    {
      gio: "07:30",
      tieuDe: "Đón khách & Check-in",
      moTa: "Gặp gỡ, chụp ảnh lưu niệm tại Trường Đại học Sư Phạm Kỹ Thuật",
    },
    {
      gio: "08:00",
      tieuDe: "Nghi thức trao bằng",
      moTa: "Lễ vinh danh và trao bằng tốt nghiệp Tân Kỹ Sư chính thức",
    },
    {
      gio: "10:00",
      tieuDe: "Chụp ảnh kỷ niệm",
      moTa: "Lưu giữ khoảnh khắc đáng nhớ cùng gia đình, thầy cô & bạn bè",
    },
  ],

  // 6. Ảnh cá nhân & Album kỷ yếu
  anhDaiDien: "assets/photo1.jpg",
  albumAnh: [
    {
      src: "assets/photo1.jpg",
      chuThich: "Chapter I · Những ngày đầu",
      tag: "Kỷ niệm",
    },
    {
      src: "assets/photo2.jpg",
      chuThich: "Chapter II · Thanh xuân",
      tag: "Thanh xuân",
    },
    {
      src: "assets/photo3.jpg",
      chuThich: "Chapter III · Ngày hôm nay",
      tag: "Tốt nghiệp",
    },
  ],

  // 7. Nhạc nền
  fileNhacNen: "assets/music.mp3",
};
