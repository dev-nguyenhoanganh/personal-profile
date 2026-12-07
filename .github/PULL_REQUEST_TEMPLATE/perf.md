## Tóm tắt

<!-- Mô tả vấn đề hiệu năng -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Cải thiện hiệu năng

<!-- Giải thích kỹ thuật tối ưu đã dùng -->

## Trước / Sau

| Chỉ số | Trước | Sau |
|---|---|---|
| | | |

## Phương pháp đo

<!-- Mô tả môi trường, dữ liệu và cách đo -->

## Kiểm tra

- [ ] Đã đo được mức cải thiện hiệu năng
- [ ] Không thay đổi hành vi chức năng
- [ ] Không tăng mức dùng bộ nhớ hoặc tài nguyên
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

- [ ] Tối ưu có số liệu chứng minh
- [ ] Không chứa thay đổi ngoài phạm vi issue
- [ ] Đã đính kèm ảnh giao diện trước/sau (hoặc ghi rõ không thay đổi giao diện)

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Có vấn đề thật:** vấn đề hiệu năng được mô tả bằng số liệu, không phải cảm nhận.
- [ ] **Phương pháp đo:** môi trường, dữ liệu và số lần đo được ghi rõ; trước và sau đo cùng điều kiện; chạy nhiều lần, không kết luận từ một lần đo.
- [ ] **Tái hiện số liệu:** chạy lại phép đo trên `develop` và trên branch, kết quả gần với bảng Trước / Sau.
- [ ] **Không đổi hành vi:** output của chức năng giống trước; test hiện có vẫn pass.
- [ ] **Đánh đổi:** tối ưu không làm code khó đọc quá mức, không làm tăng bộ nhớ, chi phí token hay độ trễ ở chỗ khác.
- [ ] **Ảnh giao diện:** ảnh trong PR khớp với bản chạy thật (`npm run dev`) ở desktop và mobile; nếu PR có đổi giao diện mà thiếu ảnh, yêu cầu bổ sung.
