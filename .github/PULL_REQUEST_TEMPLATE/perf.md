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

## Checklist

- [ ] Tối ưu có số liệu chứng minh
- [ ] Không chứa thay đổi ngoài phạm vi issue

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Có vấn đề thật:** vấn đề hiệu năng được mô tả bằng số liệu, không phải cảm nhận.
- [ ] **Phương pháp đo:** môi trường, dữ liệu và số lần đo được ghi rõ; trước và sau đo cùng điều kiện; chạy nhiều lần, không kết luận từ một lần đo.
- [ ] **Tái hiện số liệu:** chạy lại phép đo trên `develop` và trên branch, kết quả gần với bảng Trước / Sau.
- [ ] **Không đổi hành vi:** output của chức năng giống trước; test hiện có vẫn pass.
- [ ] **Đánh đổi:** tối ưu không làm code khó đọc quá mức, không làm tăng bộ nhớ, chi phí token hay độ trễ ở chỗ khác.
