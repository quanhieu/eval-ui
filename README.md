# EVA-UI registry (self-hosted)

Bản **EVA-UI đã review, đóng băng** trong một repo của team, phát hành dưới dạng **shadcn registry** tự host.
Team cài component bằng shadcn CLI từ registry này thay vì từ ff.bio, nên mã nhận về luôn đúng bản đã kiểm tra.

- Upstream: https://www.ff.bio/ui/evangelion (MIT, xem [NOTICE.md](NOTICE.md))
- 49 item upstream (41 component + block, nền, styles) + 1 item riêng của repo (`eva-typeset`)
- Snapshot: 2026-12-11, khớp 100% với ff.bio lúc đóng băng (kiểm tra bằng `pnpm upstream:check`)

## Dùng (cho người cài component)

1. Khai báo registry trong `components.json` của dự án (đổi `HOST`, xem [docs/hosting.md](docs/hosting.md)):

   ```json
   { "registries": { "@eva": "https://HOST/r/eva-{name}.json" } }
   ```

2. Cài:

   ```bash
   pnpm dlx shadcn@latest add @eva/progress   # một component
   pnpm dlx shadcn@latest add @eva/all        # tất cả
   ```

3. Bọc giao diện trong `EvaShell`:

   ```tsx
   import { EvaShell } from "@/components/evangelion/shell";
   import { EvaProgress } from "@/components/evangelion/progress";

   <EvaShell theme="original">
     <EvaProgress label="UPLOAD KESTREL-04" value={62} showValue tone="amber" box />
   </EvaShell>
   ```

## Tài liệu

| Trang | Nội dung |
|---|---|
| [docs/installation.md](docs/installation.md) | Cài đặt, cấu hình `next.config.ts`, Vite/Remix/Astro, cài tay, gỡ lỗi |
| [docs/theming.md](docs/theming.md) | 3 theme, token màu, lưu theme, post-processing, thêm theme mới |
| [docs/motion-and-sound.md](docs/motion-and-sound.md) | Nhịp nháy, easing, giảm chuyển động, âm thanh `sfx` |
| [docs/typeset.md](docs/typeset.md) | Style văn bản dài (`@eva/typeset`) |
| [docs/components.md](docs/components.md) | Từng item: lệnh cài, npm dependency, file ghi vào dự án, ví dụ |
| [docs/hosting.md](docs/hosting.md) | Host registry: GitHub raw ghim tag, repo private, Vercel, Pages |
| [docs/updating.md](docs/updating.md) | Kiểm tra và lấy cập nhật từ ff.bio một cách có kiểm soát |
| [review/README.md](review/README.md) | Kết quả rà soát bảo mật, snapshot gốc |

## Phát triển (cho người bảo trì repo)

```bash
pnpm install
pnpm dev                  # http://localhost:3000: trang chủ, /demo, /typeset; registry tại /r/
```

| Lệnh | Việc |
|---|---|
| `pnpm registry:build` | Build `registry.json` → `public/r/*.json` (`shadcn build`) |
| `pnpm registry:generate` | Sinh lại `registry.json` từ `review/registry-raw/` + `registry/local/items.json` |
| `pnpm docs:components` | Sinh lại `docs/components.md` |
| `pnpm upstream:check` | So với ff.bio (chỉ đọc) |
| `pnpm upstream:apply DIR` | Áp dụng bản upstream đã lưu và đã review |
| `pnpm build` | Build app Next.js |

Các script Python chỉ dùng thư viện chuẩn (Python 3.9+).

## Cấu trúc

```
registry/
  evangelion/            mã EVA-UI (upstream, nguyên vẹn)
  wgsl-env.d.ts          (upstream)
  local/                 item riêng của repo (eva-typeset)
registry.json            khai báo 50 item cho shadcn build
public/r/                registry đã build (commit vào git, đây là thứ được host)
app/                     trang chủ, /demo, /typeset (dùng trực tiếp registry/evangelion)
docs/                    hướng dẫn
scripts/                 sinh registry, so sánh và áp dụng upstream, sinh docs
review/                  snapshot JSON gốc, hash, lịch sử, ví dụ từ docs gốc, ghi chú rà soát
```

## Đã kiểm tra

- 51 file trong `public/r/` giống từng byte với bản gốc trên ff.bio.
- Cài vào một app Next.js mới qua `@eva/progress`, `@eva/all`, `@eva/post`: file nhận được trùng với `registry/`. Ngoại lệ là shadcn CLI tự bỏ comment đầu file ở `fonts.ts`, `sfx.ts`, `styles/index.ts`, cài từ ff.bio cũng vậy. App build thành công, không còn tham chiếu nào tới ff.bio.
- Rà soát bảo mật: xem [review/README.md](review/README.md).
