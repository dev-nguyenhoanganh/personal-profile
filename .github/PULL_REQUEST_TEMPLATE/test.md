## Tóm tắt

<!-- Mô tả thay đổi về test -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Phạm vi test

- [ ] Unit test
- [ ] Integration test
- [ ] End-to-end test
- [ ] Regression test
- [ ] Edge case

## Kịch bản test

| Kịch bản | Kết quả mong đợi | Trạng thái |
|---|---|---|
| | | |

## Kiểm tra

- [ ] Toàn bộ test mới pass
- [ ] Các test hiện có vẫn pass
- [ ] Độ bao phủ test phù hợp

## Checklist

- [ ] Test có tính tất định (deterministic)
- [ ] Không chứa thay đổi production code ngoài phạm vi

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Chạy test:** checkout branch, chạy toàn bộ test suite; mọi test pass.
- [ ] **Test bắt được lỗi:** thử làm hỏng tạm code được test (hoặc đọc kỹ assertion); test phải thất bại.
- [ ] **Assertion có ý nghĩa:** test kiểm tra hành vi và kết quả, không chỉ kiểm tra "không throw" hay snapshot vô nghĩa.
- [ ] **Tất định:** không phụ thuộc thời gian thực, thứ tự chạy, mạng hay API thật; chạy nhiều lần cho cùng kết quả. Với test gọi LLM, phải ghi rõ cách xử lý non-determinism (mock, fixture, hoặc đo tỉ lệ đạt).
- [ ] **Kịch bản:** bảng kịch bản bao gồm luồng chính, edge case và trường hợp lỗi.
- [ ] **Không đổi production code:** nếu có, thay đổi đó cần thiết cho việc test và đã được giải thích.
