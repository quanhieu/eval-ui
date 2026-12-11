# Notice

## Nguồn gốc

Mã trong `registry/evangelion/` và `registry/wgsl-env.d.ts` là **EVA-UI (Evangelion UI)**, tải nguyên vẹn từ registry công khai
`https://www.ff.bio/r/eva-*.json` (trang chủ https://www.ff.bio/ui/evangelion) ngày 2026-12-11.
Bản JSON gốc và hash nằm trong `review/registry-raw/` và `review/SHA256SUMS`.

## Giấy phép

Trang docs của EVA-UI ghi: *"Evangelion UI is released under the MIT License. You can copy, modify, and use these components freely in personal, open-source, and commercial projects."* Đầu `shell.tsx` cũng ghi `License: MIT`.

> **Cần xác nhận:** trang gốc **không nêu tên người giữ bản quyền** và không có file LICENSE. Liên hệ công khai duy nhất trên trang là https://x.com/spaces_sc. Dòng `Copyright` trong `LICENSE` của repo này đang ghi chung là "Evangelion UI authors". Nên xác nhận tên chính xác với tác giả trước khi phân phối ra ngoài tổ chức.

## Phần do repo này thêm (không phải upstream)

- `registry/local/` (item `eva-typeset`)
- `app/`, `site/`, `docs/`, `scripts/`, `review/` (ghi chú), `README.md`, `NOTICE.md`, `.github/`

## Site docs/demo (`app/`, `site/`)

Mã site (layout, CSS khung, playground, trang Overview/Typeset) viết riêng cho repo này, dựng lại bố cục và số đo của
https://www.ff.bio/ui/evangelion. Một phần **nội dung** lấy từ chính trang docs đó (ngày 2026-12-11), lưu trong `site/content/`:

- `docs.json`: chữ của các trang Introduction, Installation, Theming, Motion and Sound
- `catalog.json`: tiêu đề, mô tả, tên ví dụ, bảng API của 43 trang component/block
- `examples.json`: đoạn code hiển thị ở tab Code
- `typeset-samples.json`: 5 bài mẫu của trang Typeset

Một số quy tắc CSS của website gốc cũng được sao chép (không có trong registry): phần typeset article và dashboard Overview ở cuối `site/site.css`, và `site/demos/topo-map.css` (thanh điều khiển của demo Topo Map). Phần còn lại của `site/*.css` được viết tay dựa trên số đo computed style của trang gốc.

Trang gốc ghi MIT cho **component**, nhưng không nêu giấy phép cho chữ và nội dung của website. Nếu site này được công khai ra ngoài
tổ chức, nên hỏi tác giả (x.com/spaces_sc) hoặc viết lại phần chữ đó.
- `registry.json` (sinh từ metadata upstream; liên kết ff.bio đổi thành `@eva/...`)

## Thương hiệu

"Evangelion" là thương hiệu của chủ sở hữu bộ anime (khara, Inc.). Repo này chỉ dùng tên như tên gọi của thư viện upstream. Nếu phát hành công khai (npm, GitHub public), nên đặt tên gói và repo không chứa "Evangelion".
