## Tóm tắt

<!-- Mô tả thay đổi về format hoặc style -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Thay đổi

- [ ] Áp dụng format code nhất quán
- [ ] Sửa lỗi lint
- [ ] Cập nhật CSS / quy ước style
- [ ] Xóa format hoặc style không dùng

## Kiểm tra

- [ ] Không thay đổi business logic
- [ ] Không thay đổi hành vi chức năng
- [ ] Các test hiện có vẫn pass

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

- [ ] Format tuân theo quy ước của dự án
- [ ] Không chứa thay đổi ngoài phạm vi issue
- [ ] Đã đính kèm ảnh giao diện trước/sau (hoặc ghi rõ không thay đổi giao diện)

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Chỉ thay đổi hình thức:** xem diff với tùy chọn "Hide whitespace"; phần còn lại không được thay đổi logic.
- [ ] **Công cụ:** thay đổi đến từ formatter/linter của dự án (ghi rõ lệnh đã chạy), không phải sửa tay tùy ý.
- [ ] **Lint:** chạy lại lint/format trên branch, không còn cảnh báo mới.
- [ ] **Ảnh giao diện:** ảnh trong PR khớp với bản chạy thật (`npm run dev`) ở desktop và mobile; nếu PR có đổi giao diện mà thiếu ảnh, yêu cầu bổ sung.
- [ ] **Test:** toàn bộ test hiện có vẫn pass.
