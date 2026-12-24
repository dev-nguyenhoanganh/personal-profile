# Visual Design Rules

Áp dụng cho mọi thay đổi người xem thấy được: trang, component, CSS, ảnh, mockup. Chủ repo không phải là người đi tìm lỗi hiển nhiên. Agent tự soi và sửa trước khi đưa bất kỳ bản UI nào ra.

## Nguyên tắc

### 1. Phân cấp (hierarchy)

- Mỗi màn hình có một thứ nổi nhất. Nhìn lướt là biết đâu là tiêu đề section, tiêu đề nhóm, tiêu đề thẻ, nội dung, thông tin phụ.
- Tiêu đề cấp trên luôn lớn hoặc đậm hơn cấp dưới. Tiêu đề nhóm không được nhỏ và nhạt hơn tiêu đề thẻ bên trong nó.
- Trong một thẻ dùng tối đa 3 cỡ chữ.
- Làm nhẹ thông tin phụ bằng cỡ chữ, độ đậm hoặc vị trí, không bằng cách hạ tương phản xuống dưới mức đọc được.

### 2. Căn hàng (alignment)

- Mọi phần tử bám vào một cạnh hoặc một trục chung với phần tử khác. Lệch vài px là lỗi.
- Icon, logo, avatar đứng cạnh chữ thì căn giữa theo chiều dọc với khối tiêu đề của nó.
- Các thẻ, khung và thanh header trên mobile dùng chung lề trái và phải.

### 3. Gần nhau là cùng nhóm (proximity)

- Nội dung liên quan đứng cạnh nhau. Nội dung nối tiếp theo thời gian (công việc và học vấn) đứng liền nhau, nội dung khác loại tách thành section riêng.
- Khoảng cách trong nhóm luôn nhỏ hơn khoảng cách giữa các nhóm.
- Thứ tự trên trang: tổng quan trước, chi tiết sau.

### 4. Khoảng cách (spacing)

- Dùng thang 4/8px: 4, 8, 12, 16, 24, 32, 40, 48, 64. Code mới không thêm số lẻ ngoài thang nếu không có lý do.
- Cùng loại phần tử thì cùng khoảng cách trên mọi trang.
- Khoảng trống phải có mục đích. Lề không được lấy mất chỗ của chữ.
- Không để chữ xuống dòng sớm rồi bỏ trống nửa khung. Khi giới hạn độ dài dòng thì đổi bố cục để lấp phần trống, ví dụ tiêu đề bên trái, đoạn văn bên phải.
- Chiều cao khối tương xứng với nội dung, không cao chỉ để khoe ảnh hay nền.

### 5. Đường kẻ, trang trí và tính nhất quán

- Thanh timeline, đường nối, đường kẻ nằm ngoài khối chữ, trong cột riêng. Chữ và ảnh không bị chúng cắt ngang hay đè lên.
- Thanh tiến trình là một đường liền, không vỡ thành từng đoạn.
- Cùng một kiểu nội dung thì dùng cùng một kiểu trình bày (mọi timeline trên site giống nhau, dùng chung component).
- Dùng lại màu, bo góc, cỡ chữ, khoảng cách và component đã có. Không lặp nội dung giữa các khối.
- Không lồng khung trong khung. Trang trí không được giành sự chú ý với nội dung.

### 6. Chữ dễ đọc

- Đoạn văn trên desktop rộng khoảng 45–75 ký tự, không quá 80. `line-height` của đoạn văn từ 1.5.
- Tương phản của chữ với nền thật phía sau (kể cả chỗ smoke sáng nhất và chữ nằm trên ảnh, light và dark) từ 4.5:1; chữ lớn từ 3:1. Icon và viền cần thiết để hiểu giao diện từ 3:1.
- Chữ trên glass mà không đạt thì làm nền glass đục hơn hoặc chữ đậm màu hơn.

### 7. Mobile là một bố cục riêng

- Không chỉ thu nhỏ bản desktop. Ở 390px, đoạn văn chiếm ít nhất 80% bề ngang màn hình.
- Không để một cột icon hoặc đường kẻ chạy dọc chiếm chỗ của đoạn văn dài. Icon nằm cạnh tiêu đề, chữ chạy hết bề ngang bên dưới.
- Giảm lề và khoảng cách so với desktop.
- Khối đầu tiên của trang không nằm dưới thanh header cố định. Kiểm tra ở vị trí cuộn 0.
- Không cuộn ngang ở 320px. Vùng chạm của nút và link đứng riêng tối thiểu 44×44px (WCAG 2.2 AA yêu cầu 24×24px).

## Tự review trước khi đưa cho chủ repo

Bắt buộc với mọi bản UI, kể cả mockup và bản sửa nhỏ:

1. Chụp desktop 1440×900 và mobile 390×844, light và dark, ở **mọi** đoạn của trang bị ảnh hưởng, gồm cả đầu trang (cuộn 0) và cuối trang.
2. Mở từng ảnh ra xem và trả lời các câu sau. Có câu nào "không" thì sửa rồi chụp lại:
   - Nheo mắt nhìn, thứ quan trọng nhất có nổi nhất không?
   - Các cạnh, icon và chữ có thẳng hàng không?
   - Thứ liên quan có gần nhau, thứ khác loại có tách ra không?
   - Có đường kẻ hay trang trí nào bị chữ cắt ngang, hoặc bị vỡ đoạn không? (phải là không có)
   - Trên mobile chữ có đủ chỗ không? Trên desktop có khung nào bỏ trống một nửa không?
   - Các phần cùng loại trên trang có trông giống nhau không?
3. Đo, không đoán: tương phản, bề ngang đoạn văn và cuộn ngang.
4. Khi chủ repo góp ý một lỗi, tìm và sửa mọi chỗ khác mắc cùng lỗi trong phạm vi issue. Nếu lỗi đó chưa có trong file này thì đề xuất bổ sung.

## Nguồn tham khảo

Truy cập ngày 2026-12-24.

- [NN/g: 5 Principles of Visual Design in UX](https://www.nngroup.com/articles/principles-visual-design/): scale, visual hierarchy, balance, contrast, Gestalt; tối đa 3 cỡ; không hạ tương phản chữ để làm nhẹ.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): 1.4.3 (4.5:1 và 3:1), 1.4.8 (không quá 80 ký tự, line spacing 1.5), 1.4.10 (reflow ở 320px), 1.4.11 (3:1), 2.5.8 (24×24px).
- Các con số còn lại (thang 4/8px, 45–75 ký tự, 80% bề ngang mobile, 44×44px) là quy ước của repo, theo thông lệ phổ biến.
