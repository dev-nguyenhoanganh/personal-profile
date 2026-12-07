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

## Checklist

- [ ] Phạm vi revert chính xác
- [ ] Không chứa thay đổi ngoài phạm vi issue

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Đúng commit:** mở commit SHA và PR gốc; diff của PR này là đảo ngược chính xác của thay đổi gốc.
- [ ] **Lý do:** vấn đề của thay đổi gốc được mô tả rõ và có bằng chứng (lỗi, log, issue).
- [ ] **Commit phụ thuộc:** kiểm tra các commit sau thay đổi gốc có phụ thuộc vào nó không; revert không làm hỏng chúng.
- [ ] **Không thêm thay đổi khác:** PR chỉ revert, không kèm sửa lỗi hay tính năng mới.
- [ ] **Kiểm tra lại:** checkout branch, xác nhận vấn đề đã hết và chức năng liên quan vẫn chạy; test pass.
- [ ] **Bước tiếp theo:** đã có issue để làm lại thay đổi gốc theo cách đúng (nếu cần).
