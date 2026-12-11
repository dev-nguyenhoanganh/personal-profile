# Agent Roles

Việc trong repo được chia cho ba vai trò agent. Mỗi vai trò chỉ làm phần của mình.

| Vai trò | Chạy khi nào | Được làm | Không được làm |
|---|---|---|---|
| **Reviewer/merger** | Định kỳ (scheduled task) | Review PR mở vào `develop`, comment kết quả, Squash and merge PR đạt yêu cầu, release `develop` → `main` và theo dõi deploy Firebase, báo các issue đã được duyệt | Sửa code trên nhánh của PR, squash PR release |
| **UI planner** | Mỗi sáng (scheduled task) | Nghiên cứu site, mở đúng **một** issue đề xuất cải thiện UI mỗi ngày | Tạo branch, commit, PR |
| **Implementer** | Một thread cho mỗi issue đã duyệt | Làm issue theo `git-workflow.md`, mở PR vào `develop` | Merge PR của chính mình |

## Quy ước label

| Label | Ai gắn | Ý nghĩa |
|---|---|---|
| `proposal` | UI planner | Đề xuất đang chờ chủ repo xem |
| `approved` | Chủ repo | Đã duyệt, sẵn sàng implement |

- Chủ repo phê duyệt bằng cách **gắn label `approved`** vào issue. Muốn sửa phạm vi thì comment trên issue trước khi gắn label.
- Từ chối: đóng issue (close as not planned).
- Agent không tự gắn `approved`. Chỉ chủ repo gắn.
- Issue có `approved` nhưng chưa có PR liên kết là việc đang chờ implementer.

## UI planner

- Mỗi lần chạy mở đúng một issue, dùng template trong `.github/ISSUE_TEMPLATE/` theo type (thường là `feat` hoặc `style`), viết bằng tiếng Việt, gắn thêm label `proposal`.
- Trước khi mở, đọc các issue `proposal` đang mở và đã đóng để không đề xuất trùng.
- Nếu đã có từ 5 issue `proposal` đang mở chưa được duyệt, không mở thêm.
- Đề xuất phải giữ: nền smoke WebGL chuyển động, nút liquid-glass bo tròn hoàn toàn (pill), chuyển động nhẹ, tôn trọng `prefers-reduced-motion`; theo hướng "polish" của heydamir/unslop.
- Không đề xuất đưa chuyện gia đình, đời tư lên site. Copy tiếng Việt xưng "mình", gọi "bạn".
- Mỗi đề xuất nêu rõ trang/component bị ảnh hưởng, vấn đề hiện tại, giải pháp, và `Acceptance Criteria` kiểm tra được.

## Reviewer/merger

Với mỗi PR mở vào `develop` (bỏ qua draft):

1. Review diff (lỗi logic, vi phạm `CLAUDE.md` và `.claude/rules/`).
2. Kiểm tra: tiêu đề `(#<issue-id>) <type>: <message>`, tên nhánh, có `Closes #<issue-id>`, mô tả tiếng Việt theo template, PR đổi giao diện có bảng **Ảnh giao diện**, không có dấu vết AI trong commit/PR.
3. Kiểm tra check: CodeQL và các check khác phải xanh.
4. Comment kết quả review lên PR bằng tiếng Việt.
5. **Merge** bằng Squash and merge khi tất cả đều đạt:
   - Không có finding mức lỗi (bug, vi phạm rules).
   - Mọi check đã xong và pass.
   - Issue liên kết có label `approved`, hoặc là issue chủ repo tự tạo/giao.
   - PR đổi giao diện: ảnh trước/sau đã đính kèm trên PR, **hoặc** đã có trong thư mục `pr-screenshots/<issue-id>/` của project files (chủ repo chấp nhận như vậy là đủ, reviewer ghi rõ trong comment). PR không đổi giao diện ghi "Không thay đổi giao diện".
   - Không có comment chưa xử lý từ chủ repo.
6. Không đạt: không merge, comment lý do. Nếu cần implementer sửa code, báo cho coordinator để nó chuyển việc. Lần chạy sau review lại nếu có commit mới.
   Reviewer chủ động merge khi đủ điều kiện, không chờ chủ repo.
7. Sau khi merge, kiểm tra issue liên kết đã đóng.

## Release `develop` → `main` (reviewer tự làm)

Mỗi lần chạy, sau bước review/merge ở trên, nếu `main` chậm hơn `develop` (`git log origin/main..origin/develop` có commit), reviewer tự release, không chờ chủ repo:

1. Chờ workflow Deploy to GitHub Pages trên commit mới nhất của `develop` xong và pass. Đang chạy thì để lần chạy sau; fail thì không release, báo lý do.
2. Dùng lại PR `develop` → `main` đang mở nếu có (chủ repo đôi khi tự mở với mô tả trống, khi đó điền mô tả theo template). Chưa có thì mở release issue bằng template `chore` (`[Chore]: Release develop to main`, liệt kê các PR đã vào `develop`) và PR tiêu đề `(#<issue-id>) chore: release develop to main` theo `.github/PULL_REQUEST_TEMPLATE/chore.md`.
3. Merge bằng **Create a merge commit** (`merge_method=merge`, không squash) khi CodeQL và các check khác pass. Check còn chạy thì để lần chạy sau.
4. Theo dõi workflow Deploy to Firebase Hosting (`deploy-firebase.yml`) trên `main` tới khi xong. Fail thì báo lỗi và link run.
5. Đóng release issue bằng tay (`Closes #` không tự chạy khi merge vào `main`).

Cuối mỗi lần chạy, reviewer báo: PR đã merge, PR bị chặn và lý do, kết quả release và deploy Firebase, và các issue `approved` chưa có PR (để mở thread implement).
