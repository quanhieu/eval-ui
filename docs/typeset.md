# Typeset

Style cho văn bản dài (log, báo cáo, tài liệu) theo hệ chữ của EVA-UI.

> **Lưu ý:** trang [Typeset](https://www.ff.bio/ui/evangelion/typeset) trên ff.bio là công cụ thử font của website. Stylesheet của nó (`eu-typeset-article`) **không có trong registry gốc**. Item `@eva/typeset` ở đây là file CSS viết riêng cho repo này (`registry/local/evangelion-typeset.css`), theo đúng thang chữ của trang đó. Trang `/typeset` của site trong repo là bản dựng lại công cụ đó (đổi font, cỡ, giãn dòng, 5 bài mẫu, xuất CSS).

## Dùng trong 3 bước

**1. Cài**

```bash
pnpm dlx shadcn@latest add @eva/typeset
```

File được ghi vào `components/evangelion/styles/evangelion-typeset.css`.

**2. Import CSS một lần** (layout hoặc trang)

```tsx
import "@/components/evangelion/styles/evangelion-typeset.css";
```

**3. Bọc nội dung** bên trong `EvaShell` (để có font và token màu):

```tsx
<EvaShell theme="original">
  <article className="eu-typeset-article typeset-eva">
    <p className="eu-ts-eyebrow">Unit KESTREL-04 / Sector 07</p>
    <h1>Synchronization log, first descent</h1>
    <p className="eu-ts-jp">同調試験記録</p>
    <p>The pilot reached a sync ratio of 41.8 percent…</p>
    <h2>Entry conditions</h2>
    <pre><code>kestrel.sync({ target: 0.418, hold: 90 })</code></pre>
    <div className="eu-ts-figure"><b>41.8</b><span>SYNC RATIO %</span></div>
  </article>
</EvaShell>
```

Font do `EvaShell` nạp sẵn (`fonts.ts`), không cần nạp thêm. Ngoài Next.js, đặt các biến `--eva-*` như trong [installation.md](installation.md#vite-remix-astro-và-setup-react-khác).

## Tuỳ chỉnh

Preset `.typeset-eva` là một bộ biến; ghi đè trên chính phần tử hoặc lớp cha:

```css
.typeset-eva {
  --ts-heading: var(--eva-telop), sans-serif;    /* tiêu đề */
  --ts-title: var(--eva-mincho), serif;          /* dòng kanji */
  --ts-display: var(--eva-display), sans-serif;  /* số lớn */
  --ts-body: var(--eva-serif), Georgia, serif;   /* thân bài */
  --ts-mono: var(--eva-mono), monospace;         /* code, bảng */
  --ts-size: 15px;
  --ts-leading: 1.65;
  --ts-flow: 1.25em;    /* khoảng cách giữa các khối */
  --ts-measure: 70ch;   /* độ rộng dòng tối đa */
}
```

Trong Modern và Mono, preset tự chuyển mọi font sang Geist / Geist Mono.

## Thang chữ

| Vai trò | Class / thẻ | Font | Cỡ / độ đậm | Giãn chữ |
|---|---|---|---|---|
| Display | `.eu-ts-display` | League Gothic | 44 / 400 | 0.06em |
| Title | `h1` | Barlow Condensed | 34 / 700 | 0.02em |
| Kanji title | `.eu-ts-jp` | Shippori Mincho | 22 / 800 | 0.02em |
| Section | `h2` | Barlow Condensed | 22 / 700 | 0.04em |
| Label | `h3`, `.eu-ts-eyebrow` | Barlow Condensed | 12 / 700 | 0.08em |
| Body | `p`, `li` | Newsreader | 15 / 400 | 0 |
| Mono | `code`, `pre`, `table` | Share Tech Mono | 13 / 400 | 0 |
| Numerals | `.eu-ts-figure b` | League Gothic | 64 / 400 | 0.04em |

`fonts.ts` chỉ nạp Newsreader ở độ đậm 600 và 700, nên thân bài 400 sẽ dùng độ đậm gần nhất. Muốn đúng 400, thêm `"400"` vào `weight` của Newsreader trong `components/evangelion/fonts.ts`.
