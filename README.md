# Website Dự Án VỊ BIỂN — Hộp Quà Trải Nghiệm Số & Đặc Sản Trần Đề

Website chính thức cho dự án khởi nghiệp **VỊ BIỂN** (Cuộc thi *SV_STARTUP – Lần thứ IX*, Trường THCS và THPT Trần Đề), được xây dựng bằng **React + TypeScript + Vite + Tailwind CSS v4**.

## Tính năng chính
- **Song ngữ Việt – Anh (`VI` / `EN`)** chuyển đổi tức thì trên thanh điều hướng.
- **Trải nghiệm quét mã QR (`?source=qr`)** kèm thanh chào mừng khách mở hộp quà và bộ đếm lượt quét minh họa.
- **3 phiên bản hộp quà đúng theo hồ sơ dự án**: Tiêu chuẩn (**199.000đ**), Đặc biệt (**299.000đ**), Cao cấp (**399.000đ**).
- **Trình tùy chỉnh hộp quà tương tác**: tự chọn chủng loại/khối lượng hải sản khô theo ngân sách, xem trước trực quan, tạo mã đơn tư vấn mẫu và sao chép tóm tắt gửi Zalo/Facebook.
- **Khám phá Trần Đề qua 6 trụ cột**: *Đặc sản, Cảnh quan, Văn hóa, Làng nghề, Con người, Điểm đến* (gắn tuyến tàu cao tốc Trần Đề – Côn Đảo), kèm cẩm nang bảo quản & 3 cách chế biến.
- **Bộ sưu tập bưu ảnh lật 3D**, tính năng **rút ngẫu nhiên 2 bưu ảnh** mô phỏng mở hộp và **Trạm Mã QR thực tế** (cho phép dán link domain và tải ảnh PNG chất lượng cao để in lên hộp quà).
- **Hồ sơ dự án & Tác động bền vững (Phụ lục 5)**: bảng so sánh 6 tiêu chí tính mới, 4 nhóm chỉ số đo lường tác động, danh sách nhóm thực hiện & giáo viên hướng dẫn, lộ trình 12 tháng.
- **Biểu mẫu Khảo sát khách hàng (Phụ lục 4)** lưu dữ liệu trên trình duyệt và hỗ trợ **xuất file `.csv` mở trực tiếp bằng Excel** (chuẩn tiếng Việt UTF-8).

## Cách chạy trên máy tính (Windows PowerShell)
```powershell
npm.cmd install
npm.cmd run dev
```
> Lưu ý: Nếu máy bật PowerShell ExecutionPolicy, luôn dùng `npm.cmd` thay cho `npm`.

Build bản chính thức:
```powershell
npm.cmd run build
```

## Hướng dẫn nhóm tự cập nhật nội dung
1. **Thay thông tin liên hệ (SĐT, Zalo, Facebook, TikTok, email):** Mở file [`src/data/siteConfig.ts`](src/data/siteConfig.ts).
2. **Thay danh mục hải sản khô, giá quy đổi, khối lượng:** Mở file [`src/data/products.ts`](src/data/products.ts).
3. **Chỉnh bài viết khám phá Trần Đề & lời nhắn bưu ảnh:** Mở file [`src/data/discoverData.ts`](src/data/discoverData.ts).
4. **Thay ảnh minh họa bằng ảnh chụp thật:** Chỉ cần chép đè ảnh thật cùng tên vào thư mục `public/images/`:
   - `logo-vi-bien.png` — Logo tròn gốc tách từ PDF
   - `hero-giftbox.jpg` — Ảnh hộp quà mở nắp chính
   - `box-standard.jpg`, `box-special.jpg`, `box-premium.jpg` — 3 phiên bản 199K / 299K / 399K
   - `seafood-assortment.jpg` — Ảnh tổng hợp hải sản khô
   - `trande-port.jpg`, `trande-ferry.jpg`, `trande-mo-o.jpg`, `trande-nghinh-ong.jpg`, `trande-craft.jpg` — Ảnh cảnh quan & văn hóa Trần Đề
   - `souvenir-postcards.jpg` — Ảnh bưu ảnh & quà lưu niệm thực tế

## Đưa website lên mạng (GitHub Pages)
Website đã được triển khai trên **GitHub Pages** tại địa chỉ:
- **Link website:** [https://gk8109.github.io/Vi-bien/](https://gk8109.github.io/Vi-bien/)
- **Link gắn mã QR:** `https://gk8109.github.io/Vi-bien/?source=qr` (trạm tạo mã QR ở mục **Bưu ảnh & QR** trên trang live tự động điền sẵn link này để bấm **Tải QR (PNG)**).

Mỗi khi cập nhật nội dung, ảnh hoặc thông tin liên hệ, nhóm chạy các lệnh sau tại `d:\Vị Biển` để đẩy mã nguồn và phát hành lại bản web:
```powershell
git add -A
git commit -m "Update Vi Bien content"
git push origin main
npm.cmd run deploy
```

*(Tùy chọn khác: có thể kết nối repo `GK8109/Vi-bien` lên [vercel.com](https://vercel.com) với framework `Vite`, build `npm run build`, output `dist`.)*
