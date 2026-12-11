# Hosting

Registry chỉ là các file JSON tĩnh trong `public/r/` (sinh bởi `pnpm registry:build`). Host ở đâu cũng được, miễn shadcn CLI tải được `https://HOST/r/eva-{name}.json`.

`public/r/` **được commit vào git**, nên repo luôn có sẵn bản registry đã build.

## Cách 1: GitHub raw, ghim theo tag (đơn giản và an toàn nhất)

Sau khi push repo lên GitHub và tạo tag (ví dụ `v2026.12.11`), mọi người trỏ `components.json` vào đúng tag đó:

```json
{
  "registries": {
    "@eva": "https://raw.githubusercontent.com/OWNER/REPO/v2026.12.11/public/r/eva-{name}.json"
  }
}
```

Ghim theo **tag** (thay vì `main`) nghĩa là nội dung không bao giờ đổi ngầm. Muốn lên bản mới thì đổi tag một cách có chủ đích. Đây chính là điều ff.bio không đảm bảo.

## Cách 2: repo private trên GitHub

Dùng URL raw như cách 1, kèm token có quyền đọc repo (fine-grained token, quyền *Contents: Read-only* cho đúng repo này). shadcn CLI hỗ trợ khai báo registry dạng object có header, đọc biến môi trường từ `.env`:

```json
{
  "registries": {
    "@eva": {
      "url": "https://raw.githubusercontent.com/OWNER/REPO/v2026.12.11/public/r/eva-{name}.json",
      "headers": {
        "Authorization": "token ${GITHUB_TOKEN}"
      }
    }
  }
}
```

```bash
# .env.local (không commit)
GITHUB_TOKEN=github_pat_xxx
```

Kiểm tra token hoạt động:

```bash
curl -fsS -H "Authorization: token $GITHUB_TOKEN" \
  https://raw.githubusercontent.com/OWNER/REPO/v2026.12.11/public/r/eva-ui.json | head -c 200
```

> Tôi chưa chạy thử cách này với một repo private thật; hãy kiểm tra bằng lệnh `curl` trên trước khi phổ biến cho team.

## Cách 3: deploy app (Vercel hoặc server Node)

Repo build ra site tĩnh (`pnpm site:build` → `out/`), nên host ở bất kỳ đâu phục vụ file tĩnh (Vercel, Netlify, Cloudflare Pages, S3, nginx). Registry nằm ở `https://<domain>/r/eva-{name}.json`, cùng với site docs/demo. Đặt `NEXT_PUBLIC_REGISTRY_URL=https://<domain>` khi build để lệnh cài trên site trỏ đúng host.

Với Vercel, có thể bật Deployment Protection để chỉ người trong team truy cập; khi đó cần cấu hình header bypass trong `components.json` như cách 2.

## Cách 4: GitHub Pages (site docs + registry)

Repo có sẵn `.github/workflows/pages.yml`. Sau khi bạn tự push repo lên GitHub và chọn **Settings → Pages → Source: GitHub Actions**, mỗi lần push vào `main` workflow sẽ:

1. `pnpm install --frozen-lockfile`
2. `pnpm site:build` với `NEXT_PUBLIC_BASE_PATH=/<repo>` và `NEXT_PUBLIC_REGISTRY_URL=https://<owner>.github.io/<repo>`
3. Deploy thư mục `out/`

Kết quả: site ở `https://<owner>.github.io/<repo>/`, registry ở `https://<owner>.github.io/<repo>/r/eva-{name}.json`.

Lưu ý: Pages của repo private chỉ có trên gói trả phí và site Pages thường **công khai** dù repo private. Nếu registry phải kín, dùng cách 2. Site có chữ "Evangelion" (nhãn hiệu của khara), cân nhắc trước khi công khai, xem [NOTICE.md](../NOTICE.md).

Thử như Pages ở máy: `NEXT_PUBLIC_BASE_PATH=/eva-ui-registry pnpm site:build && NEXT_PUBLIC_BASE_PATH=/eva-ui-registry pnpm preview` rồi mở `http://localhost:3000/eva-ui-registry/`.

## Thử registry ở máy local

```bash
pnpm registry:build
pnpm dev                       # registry tại http://localhost:3000/r/
```

Trong dự án khác:

```json
{ "registries": { "@eva": "http://localhost:3000/r/eva-{name}.json" } }
```
