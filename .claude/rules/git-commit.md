# Git Commit Rules

## Format

```
(#<issue-id>) <type>: <message>
```

Ví dụ: `(#38) feat: add album lightbox`

- `#<issue-id>`: ID của GitHub issue liên quan.
- `<type>`: loại thay đổi (xem bảng dưới).
- `<message>`: mô tả ngắn bằng tiếng Anh, viết thường, dạng mệnh lệnh, không có dấu chấm cuối.

## Types

| Type | Ý nghĩa | Ví dụ |
|---|---|---|
| `feat` | Thêm tính năng mới | `feat: add login page` |
| `fix` | Sửa lỗi | `fix: resolve avatar display issue` |
| `docs` | Thay đổi tài liệu | `docs: update README` |
| `style` | Thay đổi format, không ảnh hưởng logic | `style: format code with prettier` |
| `refactor` | Tái cấu trúc code, không thêm feature hoặc fix bug | `refactor: simplify login logic` |
| `perf` | Cải thiện hiệu năng | `perf: optimize row rendering` |
| `test` | Thêm hoặc sửa test | `test: add profile unit tests` |
| `build` | Thay đổi build system/dependencies | `build: upgrade vite to v7` |
| `ci` | Thay đổi CI/CD | `ci: add github actions workflow` |
| `chore` | Công việc phụ trợ, maintenance | `chore: update dependencies` |
| `revert` | Hoàn tác commit | `revert: feat: add login page` |

## Quy tắc

- Mỗi commit chỉ gắn với **một issue**. Thay đổi thuộc nhiều issue thì tách thành nhiều commit.
- Nếu không rõ thay đổi thuộc issue nào, hỏi trước khi commit.
- Không commit secrets hoặc file local không được phép commit (ví dụ `.env`, thư mục build `client/dist/`).
