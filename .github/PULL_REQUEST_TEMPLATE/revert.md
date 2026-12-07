## Tóm tắt

<!-- Giải thích vì sao cần revert thay đổi trước đó -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Commit bị revert

Commit SHA:

PR gốc:

## Lý do revert

<!-- Giải thích vấn đề của thay đổi gốc -->

## Thay đổi

<!-- Mô tả những gì đã được revert -->

## Kiểm tra

- [ ] Chức năng sau khi revert hoạt động như mong đợi
- [ ] Các test liên quan pass
- [ ] Không có thay đổi ngoài ý muốn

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

- [ ] Phạm vi revert chính xác
- [ ] Không chứa thay đổi ngoài phạm vi issue
- [ ] Đã đính kèm ảnh giao diện trước/sau (hoặc ghi rõ không thay đổi giao diện)

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Đúng commit:** mở commit SHA và PR gốc; diff của PR này là đảo ngược chính xác của thay đổi gốc.
- [ ] **Lý do:** vấn đề của thay đổi gốc được mô tả rõ và có bằng chứng (lỗi, log, issue).
- [ ] **Commit phụ thuộc:** kiểm tra các commit sau thay đổi gốc có phụ thuộc vào nó không; revert không làm hỏng chúng.
- [ ] **Không thêm thay đổi khác:** PR chỉ revert, không kèm sửa lỗi hay tính năng mới.
- [ ] **Kiểm tra lại:** checkout branch, xác nhận vấn đề đã hết và chức năng liên quan vẫn chạy; test pass.
- [ ] **Bước tiếp theo:** đã có issue để làm lại thay đổi gốc theo cách đúng (nếu cần).
- [ ] **Ảnh giao diện:** ảnh trong PR khớp với bản chạy thật (`npm run dev`) ở desktop và mobile; nếu PR có đổi giao diện mà thiếu ảnh, yêu cầu bổ sung.
