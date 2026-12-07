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

## Ảnh chụp màn hình

<!-- Đính kèm ảnh nếu thay đổi ảnh hưởng đến giao diện -->

## Checklist

- [ ] Format tuân theo quy ước của dự án
- [ ] Không chứa thay đổi ngoài phạm vi issue

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Chỉ thay đổi hình thức:** xem diff với tùy chọn "Hide whitespace"; phần còn lại không được thay đổi logic.
- [ ] **Công cụ:** thay đổi đến từ formatter/linter của dự án (ghi rõ lệnh đã chạy), không phải sửa tay tùy ý.
- [ ] **Lint:** chạy lại lint/format trên branch, không còn cảnh báo mới.
- [ ] **Giao diện:** nếu có thay đổi CSS, so sánh ảnh trước/sau ở các kích thước màn hình chính.
- [ ] **Test:** toàn bộ test hiện có vẫn pass.
