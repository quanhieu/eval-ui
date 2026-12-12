# Typeset

Styles for long-form text (logs, reports, documents) in the EVA-UI type system.

> **Note:** the [Typeset](https://www.ff.bio/ui/evangelion/typeset) page on ff.bio is a font testing tool on the website. Its stylesheet (`eu-typeset-article`) is **not in the original registry**. The `@eva/typeset` item here is a CSS file written for this repo (`registry/local/evangelion-typeset.css`) that follows the type scale of that page. The `/typeset` page of this repo's site is a rebuild of the tool, with font, size and line-height controls, 5 sample texts and CSS export.

## Use it in 3 steps

**1. Install**

```bash
pnpm dlx shadcn@latest add @eva/typeset
```

The file is written to `components/evangelion/styles/evangelion-typeset.css`.

**2. Import the CSS once**, in a layout or page

```tsx
import "@/components/evangelion/styles/evangelion-typeset.css";
```

**3. Wrap your content** inside `EvaShell`, which provides the fonts and color tokens:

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

`EvaShell` already loads the fonts (`fonts.ts`). Outside Next.js, set the `--eva-*` variables as shown in [installation.md](installation.md#vite-remix-astro-and-other-react-setups).

## Customize

The `.typeset-eva` preset is a set of variables. Override them on the element itself or on a parent:

```css
.typeset-eva {
  --ts-heading: var(--eva-telop), sans-serif;    /* headings */
  --ts-title: var(--eva-mincho), serif;          /* kanji line */
  --ts-display: var(--eva-display), sans-serif;  /* large figures */
  --ts-body: var(--eva-serif), Georgia, serif;   /* body text */
  --ts-mono: var(--eva-mono), monospace;         /* code, tables */
  --ts-size: 15px;
  --ts-leading: 1.65;
  --ts-flow: 1.25em;    /* space between blocks */
  --ts-measure: 70ch;   /* maximum line length */
}
```

In Modern and Mono, the preset switches every font to Geist or Geist Mono.

## Type scale

| Role | Class / tag | Font | Size / weight | Letter spacing |
|---|---|---|---|---|
| Display | `.eu-ts-display` | League Gothic | 44 / 400 | 0.06em |
| Title | `h1` | Barlow Condensed | 34 / 700 | 0.02em |
| Kanji title | `.eu-ts-jp` | Shippori Mincho | 22 / 800 | 0.02em |
| Section | `h2` | Barlow Condensed | 22 / 700 | 0.04em |
| Label | `h3`, `.eu-ts-eyebrow` | Barlow Condensed | 12 / 700 | 0.08em |
| Body | `p`, `li` | Newsreader | 15 / 400 | 0 |
| Mono | `code`, `pre`, `table` | Share Tech Mono | 13 / 400 | 0 |
| Numerals | `.eu-ts-figure b` | League Gothic | 64 / 400 | 0.04em |

`fonts.ts` loads Newsreader only in weights 600 and 700, so body text at 400 uses the nearest weight. For a true 400, add `"400"` to the Newsreader `weight` list in `components/evangelion/fonts.ts`.
