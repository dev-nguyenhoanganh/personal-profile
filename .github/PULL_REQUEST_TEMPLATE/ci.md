## Tóm tắt

<!-- Mô tả thay đổi CI/CD -->

## Issue liên quan

Closes #&lt;issue-id&gt;

## Thay đổi pipeline

- [ ] Thêm hoặc cập nhật workflow
- [ ] Cập nhật bước build
- [ ] Cập nhật bước test
- [ ] Cập nhật bước deploy
- [ ] Cập nhật cấu hình môi trường
- [ ] Cải thiện hiệu năng pipeline

## Kiểm tra

- [ ] Cú pháp workflow hợp lệ
- [ ] Pipeline chạy thành công
- [ ] Secrets không bị lộ
- [ ] Các workflow hiện có không bị hỏng

## Checklist

- [ ] Không commit credentials hoặc secrets
- [ ] Không chứa thay đổi ngoài phạm vi issue

## Hướng dẫn review

<!-- Dành cho reviewer. Tick từng bước sau khi kiểm tra. -->

- [ ] **Pipeline chạy thật:** mở tab "Checks" của PR; workflow mới hoặc workflow đã sửa đã chạy và pass trên chính PR này.
- [ ] **Trigger:** điều kiện kích hoạt (`on:`) đúng ý định, không chạy thừa trên mọi push.
- [ ] **Secrets và quyền:** secrets lấy từ GitHub Secrets và không bị in ra log; `permissions` của token ở mức tối thiểu.
- [ ] **Phiên bản action:** action bên thứ ba được ghim phiên bản (tag hoặc SHA) và đến từ nguồn tin cậy.
- [ ] **Không phá workflow cũ:** các workflow hiện có vẫn chạy; required status checks trong ruleset vẫn khớp tên job.
- [ ] **Deploy:** nếu có bước deploy, phải có cách rollback và không deploy từ PR chưa merge.
