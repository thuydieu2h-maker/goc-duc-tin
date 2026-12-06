/*
  DỮ LIỆU WEBSITE — Thủy chỉ cần sửa file này.

  1) CAU_HINH  : tên trang, khẩu hiệu, ngày đếm ngược...
  2) DANH_MUC  : các nhóm sản phẩm (ma = mã nhóm, icon = tên biểu tượng có sẵn:
                 cross, mary, rosary, altar, frame, book, medal, star, gift, candle, dove, church)
  3) SAN_PHAM  : danh sách sản phẩm. Mỗi sản phẩm:
       ten     : tên hiển thị (rút gọn từ tên trên Shopee)
       nhom    : mã nhóm (xem DANH_MUC)
       moTa    : 1 câu mô tả ngắn
       gia     : giá thấp nhất lúc lấy dữ liệu, ví dụ "54.000đ"
       daBan   : lượt bán Shopee hiển thị, ví dụ "2k+/tháng" hoặc "1,2k"
       sao     : điểm đánh giá, ví dụ "4.9"
       anh     : mã ảnh trên Shopee hoặc link ảnh đầy đủ
       sp      : "mãShop/mãSảnPhẩm" trên Shopee (trang tự ghép thành link sản phẩm)
       link    : >>> DÁN LINK AFFILIATE CỦA THỦY VÀO ĐÂY <<< (lấy ở affiliate.shopee.vn > Lấy link)
                 Để trống thì nút "Mua ngay" dẫn tới trang sản phẩm thường (CHƯA tính hoa hồng).
       banChay : true = hiện ở mục "Bán chạy nhất"
       mau     : true = sản phẩm mẫu để xem bố cục (xoá hết khi có dữ liệu thật)

  Giá và lượt bán trên Shopee thay đổi hằng ngày; trang luôn ghi "Giá tham khảo".
*/

const CAU_HINH = {
  tenTrang: "Góc Đức Tin",
  khauHieu: "Đồ Công giáo chọn lọc từ Shopee",
  tenNguoiChon: "Thủy",
  // Thanh đếm ngược trên cùng. Đặt ngay = "" để ẩn.
  demNguoc: { ten: "Lễ Giáng Sinh 2026", ngay: "2026-12-24T18:00:00+07:00", loiNhac: "Đặt sớm để kịp nhận trước lễ" },
  ngayCapNhat: "",
};

const DANH_MUC = [
  { ma: "tuong",       ten: "Tượng Chúa & Đức Mẹ",        icon: "mary" },
  { ma: "thanh-gia",   ten: "Thánh giá",                  icon: "cross" },
  { ma: "chuoi",       ten: "Chuỗi Mân Côi & vòng tay",   icon: "rosary" },
  { ma: "trang-suc",   ten: "Mề đay & dây chuyền",        icon: "medal" },
  { ma: "ban-tho",     ten: "Bàn thờ & đèn thờ",          icon: "altar" },
  { ma: "tranh",       ten: "Tranh & ảnh thánh",          icon: "frame" },
  { ma: "sach",        ten: "Kinh Thánh & sách kinh",     icon: "book" },
  { ma: "giang-sinh",  ten: "Hang đá & Giáng Sinh",       icon: "star" },
  { ma: "nen",         ten: "Nến & trang trí nhà thờ",    icon: "candle" },
  { ma: "qua",         ten: "Quà Rửa tội, Rước lễ",       icon: "gift" },
];

const SAN_PHAM = [
  // ====== SẢN PHẨM MẪU — chỉ để xem bố cục, sẽ thay bằng dữ liệu quét từ Shopee ======
  { ten: "Sản phẩm mẫu: tượng Đức Mẹ Fatima 30cm", nhom: "tuong", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "250.000đ", daBan: "1k+/tháng", sao: "4.9", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: tượng Thánh Giuse", nhom: "tuong", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "320.000đ", daBan: "500+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: thánh giá treo tường gỗ", nhom: "thanh-gia", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "89.000đ", daBan: "2k+/tháng", sao: "4.9", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: thánh giá để bàn", nhom: "thanh-gia", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "65.000đ", daBan: "300+/tháng", sao: "4.7", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: chuỗi Mân Côi gỗ", nhom: "chuoi", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "25.000đ", daBan: "5k+/tháng", sao: "4.9", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: vòng tay 10 hạt", nhom: "chuoi", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "15.000đ", daBan: "3k+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: dây chuyền mề đay Phép Lạ", nhom: "trang-suc", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "120.000đ", daBan: "800+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: đèn thờ LED", nhom: "ban-tho", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "75.000đ", daBan: "1k+/tháng", sao: "4.7", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: tranh Lòng Chúa Thương Xót", nhom: "tranh", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "99.000đ", daBan: "400+/tháng", sao: "4.9", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: Kinh Thánh bìa da", nhom: "sach", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "180.000đ", daBan: "600+/tháng", sao: "5.0", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: bộ hang đá Giáng Sinh", nhom: "giang-sinh", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "350.000đ", daBan: "1k+/tháng", sao: "4.8", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: nến cốc thờ", nhom: "nen", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "8.000đ", daBan: "10k+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: hộp quà Rửa tội", nhom: "qua", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "150.000đ", daBan: "200+/tháng", sao: "4.9", anh: "", sp: "", link: "", mau: true },
];

// Ghép link ảnh và link sản phẩm từ mã
SAN_PHAM.forEach(p => {
  if (p.anh && !/^https?:/.test(p.anh)) p.anh = "https://down-vn.img.susercontent.com/file/" + p.anh;
  if (!p.link && p.sp) p.link = "https://shopee.vn/product/" + p.sp;
});
