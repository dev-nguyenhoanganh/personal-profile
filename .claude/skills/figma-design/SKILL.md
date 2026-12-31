---
name: figma-design
description: Dựng và chốt giao diện trên Figma trước khi code. Dùng khi chủ repo muốn đổi bố cục, hình thức của một trang, muốn xem mockup, hoặc gửi file .design.json / link Figma để code theo.
---

# Design trước, code sau

Mục tiêu: chủ repo thấy và sửa được giao diện trên Figma trong vài phút, không phải chờ code và deploy. Chỉ code sau khi design đã chốt.

File design: <https://www.figma.com/design/OB7s6HnO1OBdesQE3WTPfc>

- Page **Site hiện tại**: các trang đang chạy, tên frame là `<trang> / <desktop|mobile> / <light|dark>`. Không sửa trực tiếp ở đây.
- Page **Bản thiết kế**: bản đề xuất và bản chủ repo đang chỉnh.
- Variables: `Color (Light)`, `Color (Dark)`, `Size`. Code syntax của mỗi biến là tên biến CSS trong `global.css`.

## 1. Đưa bản đề xuất vào Figma

1. Đọc `.claude/rules/visual-design.md`.
2. Dựng đề xuất trên máy: sửa code ở local (chưa commit, chưa mở PR), hoặc viết một file HTML nháp độc lập nếu là trang mới.
3. Chạy trong `client/`:

   ```bash
   npm run dev
   npm run figma -- --pages work --views desktop,mobile --themes light
   npm run figma -- --file draft.html --views desktop      # với file HTML nháp
   ```

4. Mở các ảnh `.png` trong `figma-snapshots/` và tự review theo checklist của `visual-design.md`. Sửa xong mới gửi.
5. Gửi chủ repo file `.layers.json` để nhập bằng plugin (`figma-plugin/README.md`).

Có nhiều phương án thì mỗi phương án một file, nêu khác nhau ở đâu và nên chọn phương án nào.

### Khi có Figma connector

Có thể gửi thẳng file `.html` bằng `html_to_figma`, `nodeId` là id của page. Gói Figma miễn phí chỉ có khoảng 20 lượt gọi mỗi tháng, tính cả lượt đọc và lượt ghi, nên:

- Mặc định dùng plugin. Chỉ dùng connector khi chủ repo nhờ, và gom việc vào ít lượt gọi nhất.
- Hết lượt thì chuyển sang plugin, không thử lại.

## 2. Chốt

Chủ repo sửa trên Figma, chọn frame và bấm **Xuất frame đang chọn**, rồi gửi lại `.design.json` và `.png`. Gửi hai file này kèm lời đồng ý là đã chốt. Chưa có thì chưa code.

## 3. Code theo design

1. Đọc `.design.json`: `layout` là flex (hướng, gap, padding), màu có dạng `var(--ink) (#1f1b16)` thì dùng đúng biến CSS đó. Xem `.png` để hiểu tổng thể.
2. So với trang hiện tại, liệt kê những gì đổi. Dùng lại component và class đã có, không chép toạ độ tuyệt đối từ Figma vào CSS.
3. Design chỉ là một khổ màn hình. Tự lo các khổ còn lại, dark mode, tiếng Anh, hover, focus và `prefers-reduced-motion`.
4. Chỗ nào trong design vi phạm `visual-design.md` (tương phản, vùng chạm) thì nêu ra và đề xuất cách sửa, không lặng lẽ đổi.
5. Chụp lại trang ở cùng khổ, đặt cạnh `.png` đã chốt và sửa tới khi khớp.
6. Làm tiếp theo `git-workflow.md`. Sau khi merge, nhập lại trang mới vào page **Site hiện tại**.
