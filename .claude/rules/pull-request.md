# Pull Request Rules

### PR Title Format

```text
(#<issue-id>) <type>: <short-description>
```

Example:

```
(#38) feat: add album lightbox
```

### Rules

- Every Pull Request must reference exactly one GitHub Issue.
- The issue ID must match the current branch and commit messages.
- The PR type must match the branch type.
- Use the corresponding PR template based on the issue type.
- The PR title must follow the defined format.
- Include `Closes #<issue-id>` in the PR description to automatically close the issue after merging.
- All relevant checklist items must be completed before requesting review.
- Do not merge unrelated changes into the same Pull Request.
- PRs into `develop` are merged only by the reviewer agent (see `agent-roles.md`) or the user, with **Squash and merge** (the only allowed method); the PR title becomes the squash commit title, so it must follow the PR title format. The implementer agent never merges its own PR.
- Do not merge without passing CI checks, when checks are configured.
- Breaking changes must be explicitly documented.
- PRs that change the UI must include screenshots (see **Ảnh giao diện** below).

### Language

- Write the whole PR description in **Vietnamese**: every template heading, checklist item and explanation. Keep important English technical terms (for example `Root Cause`, `Acceptance Criteria`, `edge case`).
- Keep the **PR title** in English, using the title format above. The squash merge turns the PR title into the commit title on `develop`, and commit messages must follow `git-commit.md` (English, lowercase, imperative).
- Review comments and replies to reviewers are also written in Vietnamese.

### Review Guide

- Every template ends with a **Hướng dẫn review** section: the review steps specific to that change type.
- Keep that section in the PR description. Claude does not tick it; the reviewer ticks each step after checking it.
- Claude may add PR-specific review steps under it (for example, which file to read first, or which page to open after `npm run dev`).

### Ảnh giao diện (UI screenshots)

Áp dụng cho mọi PR làm thay đổi những gì người xem thấy trên site: trang, component, CSS, shader nền, ảnh, nội dung trong `client/src/content/`. Mọi template có thể chạm tới giao diện đều có mục **Ảnh giao diện**.

**Cần chụp gì**

- Ảnh **Sau** cho từng màn hình bị ảnh hưởng. Ảnh **Trước** khi sửa màn hình đã có (chụp trên `develop`).
- Desktop 1440×900 và mobile 390×844.
- Cả light và dark mode khi thay đổi đụng tới màu, nền hoặc theme.
- Animation hoặc tương tác: thêm GIF hoặc video ngắn. Nếu liên quan tới chuyển động, chụp thêm trạng thái `prefers-reduced-motion`.
- Ảnh trước và sau chụp cùng trang, cùng vị trí cuộn, cùng kích thước để so sánh được.
- PR không đổi giao diện: ghi "Không thay đổi giao diện" thay vì để trống mục này.

**Đặt ảnh ở đâu**

- Không commit ảnh chụp màn hình vào repo, kể cả thư mục `docs/` hay một nhánh riêng chứa ảnh. Ảnh làm repo nặng vĩnh viễn trong lịch sử Git và lẫn vào diff.
- Ảnh được đính kèm thẳng vào PR trên GitHub: kéo thả vào mô tả PR (khi sửa) hoặc vào comment. GitHub tự lưu ảnh và chèn link Markdown.

**Khi Claude tạo PR**

- GitHub REST API không có endpoint upload ảnh đính kèm, nên Claude không đưa ảnh vào PR bằng `gh api`.
- Claude chụp ảnh bằng Playwright trên bản chạy thật (`npm run dev`, hoặc `npm run build` rồi preview), `deviceScaleFactor: 2`, đặt tên `<trang>-<desktop|mobile>-<light|dark>-<before|after>.png`.
- Claude gửi ảnh cho chủ repo cùng lúc báo link PR (trong project của Claude: lưu ở `pr-screenshots/<issue-id>/` của thư mục project files và đính kèm vào tin nhắn).
- Trong mô tả PR, Claude giữ bảng **Ảnh giao diện** và ghi tên file vào từng ô để chủ repo kéo thả đúng ảnh, kèm dòng "Ảnh chờ đính kèm".
- Chỉ khi có trình duyệt đã đăng nhập GitHub của chủ repo và chủ repo đồng ý, Claude mới tự sửa mô tả PR trên giao diện web để đính kèm ảnh.
- Ảnh đã nằm trong `pr-screenshots/<issue-id>/` của project files là đủ để agent reviewer merge (xem `agent-roles.md`). Chủ repo vẫn có thể kéo ảnh vào PR sau để lưu lại trên GitHub.
- Không chụp được (ví dụ WebGL không chạy trong headless browser) thì ghi rõ lý do trong mục này.

### Template Selection

Use the corresponding template from:

`.github/PULL_REQUEST_TEMPLATE/`

| Type     | Template    |
| -------- | ----------- |
| feat     | feat.md     |
| fix      | fix.md      |
| docs     | docs.md     |
| style    | style.md    |
| refactor | refactor.md |
| perf     | perf.md     |
| test     | test.md     |
| build    | build.md    |
| ci       | ci.md       |
| chore    | chore.md    |
| revert   | revert.md   |
