# Bản đồ Cơ quan Công an tỉnh Tây Ninh

Website/PWA hỗ trợ người dân chọn khu vực xã/phường và tìm nhanh cơ quan công an phù hợp để liên hệ hoặc mở chỉ đường bằng Google Maps.

## 🚀 Tính năng nổi bật
- **Giao diện tối giản, dễ sử dụng**: Phù hợp cho mọi đối tượng, đặc biệt là người lớn tuổi.
- **Tìm kiếm theo khu vực**: Tự động nhóm và hiển thị các xã/phường có dữ liệu.
- **Tích hợp bản đồ**: Hiển thị vị trí trực quan bằng Leaflet + OpenStreetMap (hoàn toàn miễn phí).
- **Chỉ đường thông minh**: Mở trực tiếp Google Maps bằng URL Scheme, không cần dùng API key trả phí.
- **Tìm cơ quan gần nhất**: Hỗ trợ định vị người dùng và tính khoảng cách đến các cơ quan (sử dụng công thức Haversine).
- **Hoạt động Offline/PWA**: Có thể cài đặt trực tiếp vào điện thoại như một ứng dụng độc lập.
- **Chi phí vận hành $0**: Không dùng backend, không cần database, lưu trữ dữ liệu hoàn toàn trên file JSON tĩnh.

## 🛠 Công nghệ sử dụng
- **Frontend Framework**: React 18 + Vite
- **Styling**: Vanilla CSS (CSS thuần) với biến CSS hiện đại.
- **Bản đồ**: `leaflet`, `react-leaflet` (Dữ liệu bản đồ từ OpenStreetMap).
- **Data storage**: Static JSON (`public/data/police_stations.json`).

## 📦 Hướng dẫn cài đặt và chạy local

Đảm bảo bạn đã cài đặt Node.js (phiên bản 16 trở lên).

1. Clone project (hoặc tải mã nguồn về máy).
2. Mở terminal tại thư mục dự án và chạy lệnh cài đặt dependencies:
   ```bash
   npm install
   ```
3. Khởi động server môi trường phát triển (Development):
   ```bash
   npm run dev
   ```
4. Truy cập vào đường dẫn hiển thị trên terminal (thường là `http://localhost:5173`).

## 🏗 Hướng dẫn Build và Deploy lên Vercel

Dự án này được tối ưu để deploy trực tiếp lên các nền tảng static hosting như Vercel, Netlify, GitHub Pages.

**Build project:**
```bash
npm run build
```
Kết quả sẽ nằm trong thư mục `dist`.

**Deploy lên Vercel:**
1. Tạo tài khoản Vercel và cài đặt Vercel CLI hoặc kết nối trực tiếp với GitHub Repository.
2. Nếu dùng Vercel CLI, chạy lệnh sau tại thư mục dự án:
   ```bash
   vercel
   ```
3. Làm theo hướng dẫn trên màn hình. Mọi cấu hình mặc định (Framework Preset: Vite) đều đã tương thích.

## 📝 Cách cập nhật dữ liệu

Toàn bộ dữ liệu được lưu trong file `public/data/police_stations.json`.
Bạn không cần phải sửa code để thêm/bớt địa điểm.

**Cấu trúc 1 địa điểm:**
```json
{
  "id": "ma-co-quan-duy-nhat",
  "name": "Tên cơ quan (VD: Công an phường 1)",
  "type": "Loại cơ quan (VD: Công an xã/phường, Công an huyện/thị xã/thành phố, Công an tỉnh)",
  "address": "Địa chỉ cụ thể",
  "ward": "Tên Phường/Xã/Thị trấn (Dùng để nhóm khu vực)",
  "district": "Tên Huyện/Thành phố",
  "province": "Tây Ninh",
  "phone": "Số điện thoại (để trống nếu không có)",
  "lat": 11.3100,
  "lng": 106.0980,
  "note": "Ghi chú thêm nếu cần"
}
```

**Cách lấy Tọa độ (lat, lng):**
1. Mở Google Maps trên máy tính.
2. Click chuột phải vào vị trí chính xác của cơ quan.
3. Click vào dãy số tọa độ (VD: `11.3100, 106.0980`) để copy.
4. Dán vào field `lat` (số đầu) và `lng` (số sau) trong file JSON.

**Lưu ý quan trọng:**
- Danh sách khu vực (xã/phường) ở màn hình chính được **tạo tự động** dựa trên field `ward` của tất cả các cơ quan. Nếu một phường chưa có cơ quan nào trong file JSON, nó sẽ không hiện ra.
- **CẦN XÁC MINH LẠI TOÀN BỘ TỌA ĐỘ VÀ SỐ ĐIỆN THOẠI TRONG FILE MẪU TRƯỚC KHI PHÁT HÀNH CHÍNH THỨC.**

## 📱 Cách tạo mã QR
Sau khi deploy thành công (ví dụ domain là `https://catanh.vercel.app`), bạn có thể sử dụng các công cụ tạo QR Code miễn phí (như QRCode Monkey, qr-code-generator.com) để tạo mã QR. Người dân chỉ cần mở camera điện thoại quét mã là sẽ truy cập thẳng vào trang web.
