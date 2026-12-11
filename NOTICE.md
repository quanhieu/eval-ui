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
- `app/`, `docs/`, `scripts/`, `review/` (ghi chú), `README.md`, `NOTICE.md`
- `registry.json` (sinh từ metadata upstream; liên kết ff.bio đổi thành `@eva/...`)

## Thương hiệu

"Evangelion" là thương hiệu của chủ sở hữu bộ anime (khara, Inc.). Repo này chỉ dùng tên như tên gọi của thư viện upstream. Nếu phát hành công khai (npm, GitHub public), nên đặt tên gói và repo không chứa "Evangelion".
