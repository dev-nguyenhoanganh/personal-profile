## Tóm tắt

<!-- Mô tả thay đổi về build hoặc dependency -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Thay đổi

- [ ] Thêm / xóa dependency
- [ ] Nâng cấp phiên bản dependency
- [ ] Cập nhật cấu hình build
- [ ] Cập nhật script
- [ ] Cập nhật cấu hình compiler hoặc bundler

## Tương thích

<!-- Mô tả các ảnh hưởng có thể có về tương thích -->

## Kiểm tra

- [ ] Build thành công
- [ ] Cài đặt dependency thành công
- [ ] Các test hiện có vẫn pass
- [ ] Kích thước bundle không tăng bất thường

## Checklist

- [ ] Lockfile đã được cập nhật
- [ ] Không thêm dependency không cần thiết
- [ ] Breaking change đã được ghi rõ

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Cần thiết:** mỗi dependency mới có lý do rõ ràng; không thể làm bằng code có sẵn hoặc thư viện chuẩn.
- [ ] **Nguồn tin cậy:** dependency mới được bảo trì tích cực, license phù hợp, phiên bản được ghi chính xác.
- [ ] **Lockfile:** thay đổi trong lockfile khớp với `package.json` (hoặc file tương đương); không có thay đổi lockfile ngoài ý muốn.
- [ ] **Cài đặt sạch:** xóa `node_modules` (hoặc tương đương), cài lại và build thành công.
- [ ] **Breaking change:** đọc changelog của các phiên bản được nâng; breaking change đã được xử lý và ghi rõ.
- [ ] **Test và kích thước:** test hiện có pass; kích thước bundle không tăng bất thường.
