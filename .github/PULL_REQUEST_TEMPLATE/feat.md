## Tóm tắt

<!-- Mô tả tính năng mới và mục đích của nó -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Thay đổi

- [ ] Thêm chức năng mới
- [ ] Triển khai business logic cần thiết
- [ ] Cập nhật UI/component (nếu có)
- [ ] Xử lý trạng thái loading, error và empty (nếu có)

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

## Kiểm thử

- [ ] Unit test
- [ ] Integration test
- [ ] Kiểm thử thủ công

## Acceptance Criteria

- [ ] Đáp ứng toàn bộ acceptance criteria của issue
- [ ] Không làm hỏng chức năng hiện có

## Checklist

- [ ] Code tuân theo quy ước của dự án
- [ ] Không chứa secrets hoặc file bị cấm commit
- [ ] Không chứa thay đổi ngoài phạm vi issue
- [ ] Đã đính kèm ảnh giao diện trước/sau (hoặc ghi rõ không thay đổi giao diện)

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Đối chiếu yêu cầu:** đọc issue, liệt kê acceptance criteria và kiểm tra từng tiêu chí đã được đáp ứng trong diff.
- [ ] **Phạm vi:** diff chỉ chứa thay đổi của tính năng này, không có refactor hay sửa lỗi ngoài phạm vi.
- [ ] **Chạy thử:** checkout branch, chạy `npm run dev` trong `client/` và thử luồng chính theo mô tả PR.
- [ ] **Edge case:** thử input rỗng, input sai, lỗi mạng/API và các trạng thái loading, error, empty.
- [ ] **Test:** test mới kiểm tra đúng hành vi của tính năng, không chỉ chạy qua code; toàn bộ test hiện có vẫn pass.
- [ ] **Thiết kế:** không có abstraction hay dependency thừa; tên biến, hàm và file rõ nghĩa.
- [ ] **Bảo mật:** không lộ API key, credentials; input từ bên ngoài được validate.
- [ ] **Tài liệu:** README hoặc ghi chú được cập nhật nếu cách dùng thay đổi.
- [ ] **Ảnh giao diện:** ảnh trong PR khớp với bản chạy thật (`npm run dev`) ở desktop và mobile; nếu PR có đổi giao diện mà thiếu ảnh, yêu cầu bổ sung.
