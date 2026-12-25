# Plugin Figma của site

Đưa trang của site vào Figma thành layer sửa được, và xuất design đã chốt để code theo. Plugin chạy trên máy, không gọi mạng và không tính vào giới hạn lượt gọi của Figma connector.

## Cài một lần

1. Mở **Figma desktop** (bản web không nạp được plugin đang phát triển).
2. Mở một file design, vào menu **Plugins → Development → Import plugin from manifest…**
3. Chọn file `figma-plugin/manifest.json` trong repo.

Sau đó plugin nằm ở **Plugins → Development → Silence Times: site to design**. Khi `code.js` hoặc `ui.html` đổi, chỉ cần chạy lại plugin.

## Nhập trang vào Figma

Tạo file trong `client/`:

```bash
npm run dev                                   # giữ chạy ở một terminal
npm run figma -- --pages home,work --views desktop,mobile --themes light,dark
```

Lần đầu cần Playwright: `npm i -g playwright && npx playwright install chromium`.

| Tuỳ chọn | Giá trị | Mặc định |
|---|---|---|
| `--pages` | `home`, `story`, `work`, `photography`, `mountains`, `writing` | tất cả |
| `--views` | `desktop` (1440px), `mobile` (390px) | cả hai |
| `--themes` | `light`, `dark` | `light` |
| `--lang` | `vi`, `en` | `vi` |
| `--file` | một file HTML nháp, thay cho `--pages` | |

Mở plugin, bấm **Chọn file để nhập** và chọn các file `.layers.json` trong `client/figma-snapshots/`. Mỗi file thành một frame, đặt bên phải các frame đang có. Màu trùng với biến CSS được gắn vào variable tương ứng.

## Xuất design đã chốt

Chọn frame, bấm **Xuất frame đang chọn**. Plugin tải về hai file: `.design.json` (kích thước, layout, màu, chữ) và `.png`.

## Giới hạn

- Khói nền, ảnh và video là ảnh tĩnh. Hiệu ứng chuyển động không có trong design.
- `mask`, `backdrop-filter: saturate()` và `text-wrap: pretty` không có trong Figma nên có thể lệch nhẹ.
- Font monospace của máy được thay bằng Roboto Mono.
