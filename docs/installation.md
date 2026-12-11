# Installation

Cài EVA-UI vào một app Next.js bằng shadcn CLI, **từ registry của repo này** (không phải từ ff.bio).

> Tương đương trang [Installation](https://www.ff.bio/ui/evangelion/docs/installation) của bản gốc. Chỗ khác duy nhất là nguồn cài: `@eva/...` trỏ về nơi bạn host repo này (xem [hosting.md](hosting.md)).

## Yêu cầu

- Next.js (App Router) + React 19, Tailwind v4, đã chạy `shadcn init`
- pnpm (hoặc npm/bun, đổi `pnpm dlx` thành `npx` / `bunx`)

Chưa có app? Tạo mới:

```bash
pnpm create next-app@latest my-app --use-pnpm
cd my-app
pnpm dlx shadcn@latest init
```

## 1. Khai báo registry `@eva` (làm một lần mỗi dự án)

Thêm vào `components.json` của dự án, thay `HOST` bằng địa chỉ bạn host registry:

```json
{
  "registries": {
    "@eva": "https://HOST/r/eva-{name}.json"
  }
}
```

Registry nằm trong repo GitHub private? Xem phần "Repo private" trong [hosting.md](hosting.md) để thêm token.

## 2. Cài component

Một component (tự kéo theo phần nền `@eva/ui` và CSS riêng của nó):

```bash
pnpm dlx shadcn@latest add @eva/progress
```

Tất cả component và block (không gồm post-processing và typeset):

```bash
pnpm dlx shadcn@latest add @eva/all
```

Tuỳ chọn:

```bash
pnpm dlx shadcn@latest add @eva/post      # hiệu ứng WebGPU glow cho Modern/Mono, xem theming.md
pnpm dlx shadcn@latest add @eva/typeset   # style cho văn bản dài, xem typeset.md
```

Mã được copy vào `components/evangelion/`: mã đó thuộc dự án của bạn, sửa tự do. Danh sách đầy đủ và ví dụ từng component: [components.md](components.md).

## 3. Bọc giao diện trong `EvaShell`

`EvaShell` nạp font, CSS nền và theme. Bọc cả trang, một layout, hay chỉ một panel:

```tsx
// app/page.tsx
import { EvaShell } from "@/components/evangelion/shell";
import { EvaProgress } from "@/components/evangelion/progress";

export default function Page() {
  return (
    <EvaShell theme="original">{/* "original" | "modern" | "mono" */}
      <EvaProgress label="UPLOAD KESTREL-04" value={62} showValue tone="amber" box />
    </EvaShell>
  );
}
```

CSS của EVA-UI chỉ áp dụng bên trong `.eu-shell`, không ảnh hưởng phần còn lại của app.

## 4. Cấu hình `next.config.ts` khi dùng `@eva/post`

Phần post-processing import shader `.wgsl`, nên cần thêm loader. **Gộp** rule vào config sẵn có, đừng thay cả file: Next.js mới đã cấu hình Tailwind trong chính file này, ghi đè sẽ gây lỗi `Can't resolve 'tw-animate-css'`.

```ts
import type { NextConfig } from "next";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

const nextConfig: NextConfig = {
  // ...giữ nguyên các tuỳ chọn sẵn có
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" }, // sẵn có
      "*.wgsl": wgslTurbopackRule({ minify: true }),                 // thêm
    },
  },
};

export default nextConfig;
```

Dùng post-processing trong trang:

```tsx
import { EvaPostLayer } from "@/components/evangelion/post/post-layer";

<EvaShell theme="modern">
  <EvaPostLayer theme="modern" />
  {/* ... */}
</EvaShell>
```

## Vite, Remix, Astro và setup React khác

Mọi component là React 19 + CSS thường. File duy nhất phụ thuộc Next.js là `components/evangelion/fonts.ts` (dùng `next/font/google`). Ngoài Next.js, nạp font bằng HTML rồi trỏ biến CSS vào:

```html
<!-- index.html -->
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..700&family=Barlow+Condensed:wght@500;700&family=Courier+Prime:wght@400;700&family=Geist+Mono:wght@400..700&family=Geist:wght@400..700&family=League+Gothic&family=Newsreader:wght@600;700&family=Share+Tech+Mono&family=Shippori+Mincho+B1:wght@800&display=swap"
/>
```

```css
/* src/index.css */
:root {
  --eva-mincho: "Shippori Mincho B1", serif;
  --eva-telop: "Barlow Condensed", sans-serif;
  --eva-display: "League Gothic", sans-serif;
  --eva-serif: "Newsreader", Georgia, serif;
  --eva-mono: "Share Tech Mono", monospace;
  --eva-wide: "Archivo", sans-serif;
  --eva-type: "Courier Prime", monospace;
  --eva-geist: "Geist", ui-sans-serif, system-ui, sans-serif;
  --eva-geist-mono: "Geist Mono", ui-monospace, monospace;
}
```

Rồi thay nội dung `components/evangelion/fonts.ts` bằng:

```ts
export const evaFontVariables = "";
```

## Cài tay, không dùng CLI

Copy thư mục `registry/evangelion/` của repo này vào `components/evangelion/` trong dự án. Sau đó cài các npm package mà component cần (xem cột npm trong [components.md](components.md)):

```bash
pnpm add @ui-sdk/core@0.1.0-beta.24 @ui-sdk/react@0.1.0-beta.24
# tuỳ component: @xyflow/react (flow), three (topo-map), vgpu + @vgpu/wgsl (post)
```

## Lưu ý về pnpm và build script

pnpm 10 mặc định **không chạy** script cài đặt của package. Khi cài `@eva/post`, hai package `@vgpu/adapter-node` và `webgpu` có script postinstall: script đầu tải binary Dawn từ GitHub vercel-labs (có kiểm tra SHA-256), script sau gỡ cờ cách ly trên macOS. Trang web không cần các script này. Đừng bật chúng nếu không có lý do.

## Gỡ lỗi thường gặp

| Lỗi | Nguyên nhân / cách sửa |
|---|---|
| `Can't resolve 'tw-animate-css'` | Đã ghi đè `next.config.ts`, mất rule `@tailwindcss/turbopack`. Gộp lại như mục 4. |
| `Unknown module type` với `.wgsl` | Thiếu rule `*.wgsl` khi dùng `@eva/post`. |
| `Unknown registry "@eva"` | Chưa thêm `registries` vào `components.json` (mục 1). |
| 401/404 khi `shadcn add` | URL host sai, hoặc repo private chưa cấu hình token ([hosting.md](hosting.md)). |
| Font không đổi | Component nằm ngoài `EvaShell`, hoặc dùng ngoài Next.js mà chưa đặt biến `--eva-*`. |
