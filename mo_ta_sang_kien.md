**2. Mô tả sáng kiến**

**2.1. Cấu trúc, thiết kế của phần mềm**
- **Nền tảng công nghệ web hiện đại (ReactJS + Vite):** Hệ thống được xây dựng dưới dạng Ứng dụng Web Đơn trang (SPA) kết hợp với công nghệ Progressive Web App (PWA). Điều này cho phép ứng dụng hoạt động với tốc độ cực nhanh, mượt mà trên mọi thiết bị và có thể "cài đặt" trực tiếp vào điện thoại như một ứng dụng native (ứng dụng gốc) thông qua mã QR mà không cần thông qua các kho ứng dụng (App Store/CH Play).
- **Kiến trúc tinh gọn, không máy chủ (Serverless & No-Backend):** Hệ thống được thiết kế đột phá với việc loại bỏ hoàn toàn backend và cơ sở dữ liệu truyền thống. Toàn bộ dữ liệu cơ quan công an được số hóa và đóng gói thành tệp dữ liệu tĩnh (JSON). Thiết kế này giúp triệt tiêu hoàn toàn chi phí thuê máy chủ (Server) và chi phí bảo trì hàng tháng, đồng thời bảo mật tuyệt đối khỏi các rủi ro tấn công cơ sở dữ liệu.
- **Bản đồ số độc lập, không tốn phí API:** Ứng dụng sử dụng engine bản đồ mã nguồn mở (Leaflet) kết hợp trực tiếp với lớp hiển thị hình ảnh (Tile Layer) của Google Maps. Nhờ vậy, phần mềm vẫn mang lại trải nghiệm bản đồ quen thuộc, cao cấp của Google nhưng hoàn toàn không phải trả phí cho các dịch vụ Google Maps API đắt đỏ.

**2.2. Các tính năng của phần mềm**
- **Phân loại và tìm kiếm thông minh:** Hệ thống tự động phân loại, trích xuất dữ liệu và tạo danh sách thả xuống theo từng cấp hành chính (Xã/Phường/Thị trấn). Người dùng có thể dễ dàng tìm kiếm tên, địa chỉ hoặc loại cơ quan (Công an tỉnh, Huyện, Xã) ngay lập tức.
- **Định vị GPS và tìm điểm gần nhất:** Ứng dụng tích hợp công nghệ định vị toàn cầu (Geolocation). Khi người dùng cấp quyền, hệ thống sẽ tự động dùng thuật toán Haversine để tính toán tọa độ vật lý, đo lường chính xác khoảng cách từ vị trí người dân đến tất cả các cơ quan công an trong khu vực và làm nổi bật cơ quan gần nhất.
- **Tích hợp chỉ đường và liên hệ trực tiếp:** Tại mỗi điểm đánh dấu trên bản đồ, người dân có thể bấm "Gọi điện" để hệ thống tự động chuyển sang màn hình gọi điện của điện thoại với số trực ban đã được thiết lập. Đồng thời, nút "Chỉ đường" sẽ tự động kích hoạt ứng dụng Google Maps có sẵn trên máy để hướng dẫn lộ trình đi lại.
- **Giao diện tối ưu, thân thiện (Mobile-first):** Thiết kế chú trọng vào trải nghiệm người dùng trên điện thoại di động với phông chữ lớn, nút bấm to, màu sắc chuẩn mực (màu xanh Công an), giúp mọi tầng lớp nhân dân, đặc biệt là người lớn tuổi đều có thể sử dụng dễ dàng.

**3. Phạm vi triển khai thực hiện và khả năng mở rộng:**
- **Phạm vi triển khai:** Ứng dụng có thể triển khai công khai, phục vụ toàn bộ người dân và doanh nghiệp trên địa bàn tỉnh Tây Ninh thông qua việc dán mã QR tại các bảng tin, khu dân cư, trụ sở tiếp dân hoặc chia sẻ qua các nền tảng mạng xã hội (Zalo, Facebook).
- **Khả năng mở rộng:** Cấu trúc dữ liệu JSON linh hoạt giúp dễ dàng cập nhật thêm thông tin, thay đổi trụ sở hoặc mở rộng để tích hợp thêm bản đồ các cơ quan hành chính khác, trạm y tế, hoặc các điểm hỗ trợ an ninh trật tự trên địa bàn tỉnh trong tương lai.

**4. Kết quả, hiệu quả mang lại**
- **Tiết kiệm tuyệt đối chi phí vận hành:** Nhờ kiến trúc không máy chủ và không dùng API thương mại, dự án có chi phí duy trì hệ thống là **0 đồng**. Có thể dễ dàng triển khai vĩnh viễn trên các nền tảng lưu trữ tĩnh miễn phí (như Vercel, GitHub Pages).
- **Nâng cao hiệu quả phục vụ nhân dân:** Giúp người dân tiết kiệm thời gian tìm kiếm, xác định chính xác trụ sở cơ quan công an cần liên hệ, đặc biệt hữu ích trong các trường hợp cần trình báo khẩn cấp hoặc thực hiện thủ tục hành chính.
- **Góp phần đẩy mạnh Cải cách hành chính và Chuyển đổi số:** Hiện thực hóa chủ trương đưa công nghệ thông tin vào phục vụ nhân dân, xây dựng hình ảnh lực lượng Công an tỉnh Tây Ninh hiện đại, gần gũi và luôn sẵn sàng hỗ trợ người dân mọi lúc mọi nơi.

**5. Đánh giá về phạm vi ảnh hưởng của sáng kiến**
Sáng kiến có tính ứng dụng thực tiễn rất cao, đánh trúng nhu cầu thiết thực của người dân. Việc sử dụng mã QR để truy cập PWA giúp xóa bỏ mọi rào cản về công nghệ (không bắt buộc tải app nặng, không cần đăng ký tài khoản), tạo độ lan tỏa nhanh chóng và rộng rãi trong cộng đồng.

**6. Kiến nghị, đề xuất:**
- Đề xuất Ban Giám đốc Công an tỉnh cho phép phổ biến mã QR của Ứng dụng đến Công an các đơn vị, địa phương để dán tại phòng tiếp dân, nơi giải quyết thủ tục hành chính và các điểm sinh hoạt văn hóa ở cơ sở.
- Chỉ đạo các đơn vị thường xuyên rà soát, cung cấp và cập nhật chính xác vị trí tọa độ, số điện thoại trực ban để dữ liệu của phần mềm luôn được đảm bảo đồng bộ với thực tế.
