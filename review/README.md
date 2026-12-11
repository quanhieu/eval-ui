# Review: snapshot EVA-UI từ ff.bio

> Thư mục này giữ bản gốc tải từ ff.bio và ghi chú rà soát. Mã nguồn nay nằm ở `../registry/evangelion/`; hướng dẫn dùng ở `../README.md` và `../docs/`.

Mã nguồn được tách ra từ registry công khai mà trang
https://www.ff.bio/ui/evangelion/docs/installation dùng (`https://www.ff.bio/r/eva-*.json`),
để review **trước khi** đưa vào dự án.

Tải về lúc: 2026-12-11 khoảng 17:5x UTC (bản snapshot đầu tiên: 17:31 UTC, xem `history/`).

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `../registry/` | Mã nguồn đã giải nén, **đúng đường dẫn** mà `shadcn add` sẽ ghi vào dự án (`components/evangelion/…`, `wgsl-env.d.ts`) |
| `registry-raw/` | 49 file JSON gốc tải về từ `https://www.ff.bio/r/` (bản hiện tại) |
| `REGISTRY.md` | Bảng từng registry item: npm dependency, registry dependency, file nó ghi |
| `usage/` | Ví dụ cách dùng lấy từ trang docs của từng component |
| `history/2026-12-11T1731Z/` | Bản snapshot lần tải đầu tiên (40 phút trước) |
| `CHANGES-since-first-download.diff` | Khác biệt giữa hai lần tải (registry đã đổi trong lúc làm việc) |
| `SHA256SUMS` | Hash file trong `../registry/` và `registry-raw/` (dùng `pnpm upstream:check` để so với ff.bio) |

## Gợi ý thứ tự review

1. **`REGISTRY.md`**: xem mỗi item kéo theo npm package nào.
2. **`CHANGES-since-first-download.diff`**: phần mã mới nhất, chưa được kiểm tra trong lần đầu.
3. **File lớn / phức tạp:** `topo-map.tsx` (WebGL 3D, có tải tile địa hình từ internet), `post/post-engine.ts` (WebGPU), `system-map.tsx`, `hex-field.tsx`, `flow.tsx`.
4. **File nền** mọi component đều dùng: `shell.tsx`, `theme.tsx`, `fonts.ts`, `sfx.ts`, `styles/`.

## Kết quả rà soát của Claude (tham khảo, không thay cho review của bạn)

- Không có `eval`, `new Function`, `child_process`, script chạy khi cài, `fetch`/XHR/WebSocket/sendBeacon, hay đoạn mã bị làm rối.
- Không đọc/ghi cookie hay localStorage. `theme.tsx` khai báo hằng `EVA_POST_COOKIE` nhưng không dùng.
- **Gọi mạng duy nhất:** `topo-map.tsx` tải ảnh tile độ cao từ
  `https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png`
  (bộ dữ liệu địa hình công khai của AWS). Đổi được qua prop `tileUrl`. Các link `imgur` chỉ nằm trong comment.
- **npm dependency:**
  - `@ui-sdk/core`, `@ui-sdk/react` (shadcn)
  - `@xyflow/react` (React Flow, dùng cho `flow`)
  - `three` + `@types/three` (mrdoob, chỉ `topo-map`)
  - `vgpu` + `@vgpu/wgsl` (vercel-labs, chỉ `eva-post`)
- `vgpu` kéo theo `@modelcontextprotocol/server`: `pnpm audit` báo 3 high + 1 moderate ở gói này. Bỏ `eva-post` là hết.

## Lưu ý quan trọng

- **Registry trên ff.bio có thể đổi bất cứ lúc nào, không có số phiên bản.**
  - Trong khoảng 40 phút đã thấy `eva-all` thêm `eva-topo-map` (kéo theo `three`), và `shell.tsx`, `theme.tsx`, `post/*` đổi nội dung.
  - Mỗi lần chạy `shadcn add` từ ff.bio có thể nhận mã khác bản đã review: dùng `SHA256SUMS` để đối chiếu.
- Docs của EVA-UI ghi giấy phép MIT.
