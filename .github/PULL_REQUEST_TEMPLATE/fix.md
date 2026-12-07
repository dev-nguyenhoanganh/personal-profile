## Tóm tắt

<!-- Mô tả lỗi và ảnh hưởng của nó -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Nguyên nhân gốc (Root Cause)

<!-- Giải thích vì sao lỗi xảy ra -->

## Cách sửa

<!-- Giải thích lỗi đã được sửa như thế nào -->

## Các bước tái hiện lỗi

1.
2.
3.

## Kiểm tra

- [ ] Không còn tái hiện được lỗi
- [ ] Các chức năng liên quan hoạt động đúng
- [ ] Đã chạy regression test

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

- [ ] Đã xử lý nguyên nhân gốc, không chỉ che triệu chứng
- [ ] Đã thêm hoặc cập nhật test
- [ ] Không chứa thay đổi ngoài phạm vi issue
- [ ] Đã đính kèm ảnh giao diện trước/sau (hoặc ghi rõ không thay đổi giao diện)

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Tái hiện lỗi:** trên `develop`, làm theo các bước tái hiện và xác nhận lỗi có thật.
- [ ] **Nguyên nhân gốc:** đọc phần Root Cause; giải thích hợp lý và khớp với chỗ code được sửa.
- [ ] **Xác nhận đã sửa:** checkout branch, làm lại các bước tái hiện và xác nhận lỗi không còn.
- [ ] **Phạm vi sửa:** thay đổi nhỏ nhất có thể, không kèm refactor hay tính năng mới.
- [ ] **Test hồi quy:** có test thất bại trên `develop` và pass trên branch này.
- [ ] **Ảnh hưởng lan rộng:** tìm các chỗ khác dùng cùng code hoặc cùng pattern lỗi, xem chúng có cần sửa theo không.
- [ ] **Regression:** các chức năng liên quan vẫn hoạt động; toàn bộ test hiện có vẫn pass.
- [ ] **Ảnh giao diện:** ảnh trong PR khớp với bản chạy thật (`npm run dev`) ở desktop và mobile; nếu PR có đổi giao diện mà thiếu ảnh, yêu cầu bổ sung.
