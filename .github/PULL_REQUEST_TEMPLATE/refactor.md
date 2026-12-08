## Tóm tắt

<!-- Giải thích lý do refactor -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Thay đổi refactor

- [ ] Cải thiện cấu trúc code
- [ ] Tách component / function dùng lại được
- [ ] Giảm trùng lặp code
- [ ] Tăng khả năng bảo trì
- [ ] Đơn giản hóa business logic

## Chi tiết kỹ thuật

<!-- Giải thích các thay đổi quan trọng về kiến trúc hoặc cách triển khai -->

## Tương thích hành vi

- [ ] Hành vi hiện có không thay đổi
- [ ] API contract hiện có vẫn tương thích
- [ ] Không có side effect ngoài ý muốn

## Kiểm thử

- [ ] Các test hiện có vẫn pass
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

- [ ] Không chứa thay đổi tính năng ngoài phạm vi
- [ ] Code tuân theo quy ước của dự án
- [ ] Đã đính kèm ảnh giao diện trước/sau (hoặc ghi rõ không thay đổi giao diện)

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Lý do:** lý do refactor rõ ràng và đáng với lượng thay đổi.
- [ ] **Không đổi hành vi:** so sánh input/output của các hàm, component bị sửa trước và sau; không có thay đổi tính năng lẫn vào.
- [ ] **Test giữ nguyên:** test hiện có pass mà không phải sửa assertion; nếu test bị sửa thì phải có lý do rõ ràng.
- [ ] **API contract:** export, props, tham số và kiểu trả về công khai vẫn tương thích; nếu không, mọi chỗ gọi đã được cập nhật.
- [ ] **Đơn giản hơn thật:** code sau refactor dễ đọc hơn, không thêm abstraction thừa.
- [ ] **Commit:** các bước refactor nên được tách thành commit nhỏ để review từng bước.
- [ ] **Ảnh giao diện:** ảnh trong PR khớp với bản chạy thật (`npm run dev`) ở desktop và mobile; nếu PR có đổi giao diện mà thiếu ảnh, yêu cầu bổ sung.
