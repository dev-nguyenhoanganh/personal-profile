## Tóm tắt

<!-- Mô tả công việc bảo trì -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Thay đổi

- [ ] Cập nhật cấu hình dự án
- [ ] Xóa file hoặc code không dùng
- [ ] Cập nhật công cụ phát triển
- [ ] Bảo trì repository
- [ ] Khác:

## Kiểm tra

- [ ] Chức năng hiện có không bị ảnh hưởng
- [ ] Build thành công
- [ ] Các test hiện có vẫn pass

## Checklist

- [ ] Không chứa thay đổi ngoài phạm vi issue
- [ ] Không chứa file bị cấm commit

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Mục đích:** lý do bảo trì rõ ràng; thay đổi đúng với mô tả.
- [ ] **File bị xóa:** grep tên file, hàm hoặc config bị xóa; không còn chỗ nào tham chiếu đến chúng.
- [ ] **Cấu hình:** thay đổi cấu hình (`.gitignore`, settings, rules) không vô tình mở hoặc chặn thứ không mong muốn.
- [ ] **File cấm:** không có secrets hay file local trong diff.
- [ ] **Không ảnh hưởng:** build và test hiện có vẫn chạy.
