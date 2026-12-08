## Tóm tắt

<!-- Mô tả thay đổi tài liệu -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Thay đổi tài liệu

- [ ] Cập nhật README
- [ ] Thêm hoặc cập nhật tài liệu kỹ thuật
- [ ] Cập nhật tài liệu API
- [ ] Cập nhật hướng dẫn cài đặt hoặc cấu hình

## Kiểm tra

- [ ] Nội dung tài liệu chính xác
- [ ] Đã kiểm tra các ví dụ code
- [ ] Các link và tham chiếu hợp lệ
- [ ] Không còn thông tin lỗi thời

## Ảnh giao diện

<!--
Bắt buộc khi PR làm thay đổi những gì hiển thị trên site (xem mục "Ảnh giao diện" trong `.claude/rules/pull-request.md`).
Kéo thả ảnh vào ô tương ứng khi sửa mô tả PR trên GitHub. Không commit ảnh vào repo.
Thêm dòng cho dark mode hoặc trang khác nếu cần. Ô "Trước" để trống khi là màn hình mới.
Animation hoặc tương tác: thêm GIF hoặc video ngắn bên dưới bảng.
Nếu PR không đổi giao diện: xóa bảng và ghi "Không thay đổi giao diện".
-->

| Màn hình | Trước | Sau |
|---|---|---|
| Desktop (1440px) | | |
| Mobile (390px) | | |

## Checklist

- [ ] Định dạng nhất quán
- [ ] Không chứa thay đổi ngoài phạm vi issue
- [ ] Đã đính kèm ảnh giao diện trước/sau (hoặc ghi rõ không thay đổi giao diện)

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Độ chính xác:** nhận định phụ thuộc nguồn có trích nguồn chính thức kèm ngày truy cập; nội dung chưa kiểm chứng được đánh dấu `UNVERIFIED` hoặc `TBD`.
- [ ] **Không bịa:** không có API, cấu hình hay hành vi sản phẩm nào không có nguồn.
- [ ] **Ngôn ngữ:** copy trên site có đủ bản VI và EN; tiếng Việt xưng "mình", gọi người đọc là "bạn", giữ thuật ngữ tiếng Anh quan trọng.
- [ ] **Đúng vị trí:** copy của site nằm trong `client/src/content/`, không viết cứng trong component; dùng link thay vì chép lại.
- [ ] **Hiển thị:** xem file ở tab "Files changed" dạng Rich diff; bảng, code block, heading hiển thị đúng.
- [ ] **Link:** mở thử các link và đường dẫn file trong tài liệu.
- [ ] **Ví dụ code:** ví dụ chạy được, hoặc được ghi rõ là minh họa.
- [ ] **File cấm:** không có secrets hay file local không được phép commit.
- [ ] **Ảnh giao diện:** ảnh trong PR khớp với bản chạy thật (`npm run dev`) ở desktop và mobile; nếu PR có đổi giao diện mà thiếu ảnh, yêu cầu bổ sung.
