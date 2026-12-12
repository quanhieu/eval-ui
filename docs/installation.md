# Installation

Install EVA-UI into a Next.js app with the shadcn CLI, **from this repo's registry** instead of ff.bio.

> This matches the original [Installation](https://www.ff.bio/ui/evangelion/docs/installation) page. The only difference is the source: `@eva/...` points to wherever this repo is hosted (see [hosting.md](hosting.md)).

## Requirements

- Next.js (App Router) with React 19 and Tailwind v4, and `shadcn init` already run
- pnpm, or npm/bun with `npx` / `bunx` in place of `pnpm dlx`

Starting from scratch? Create an app first:

```bash
pnpm create next-app@latest my-app --use-pnpm
cd my-app
pnpm dlx shadcn@latest init
```

## 1. Add the `@eva` registry (once per project)

Add this to your project's `components.json`. Replace `HOST` with the address of the registry, which is `raw.githubusercontent.com/quanhieu/eval-ui/main/public` for this repo:

```json
{
  "registries": {
    "@eva": "https://HOST/r/eva-{name}.json"
  }
}
```

For a registry in a private GitHub repo, see "Option 2" in [hosting.md](hosting.md) to add a token.

## 2. Install components

One component, together with the shared base `@eva/ui` and its own CSS:

```bash
pnpm dlx shadcn@latest add @eva/progress
```

Every component and block that ships source files, without post-processing and typeset:

```bash
pnpm dlx shadcn@latest add @eva/all
```

Optional items:

```bash
pnpm dlx shadcn@latest add @eva/post      # WebGPU glow for Modern/Mono, see theming.md
pnpm dlx shadcn@latest add @eva/typeset   # long-form text styles, see typeset.md
```

The code is copied to `components/evangelion/`. It belongs to your project, so edit it freely. For the full list with examples, see [components.md](components.md).

## 3. Wrap your UI in `EvaShell`

`EvaShell` loads the fonts, the base CSS and the theme. Wrap a whole page, a layout or a single panel:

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

EVA-UI's component CSS applies inside `.eu-shell`.

## 4. Configure `next.config.ts` for `@eva/post`

> `@eva/post` currently breaks `next build`. See "Known issues" in the [README](../README.md#known-issues).

The post-processing code ships `.wgsl` shaders, which need a loader. **Merge** the rule into your existing config instead of replacing the file. Recent Next.js versions configure Tailwind in this same file, and overwriting it causes `Can't resolve 'tw-animate-css'`.

```ts
import type { NextConfig } from "next";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

const nextConfig: NextConfig = {
  // ...keep your existing options
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" }, // existing
      "*.wgsl": wgslTurbopackRule({ minify: true }),                 // added
    },
  },
};

export default nextConfig;
```

Use post-processing in a page:

```tsx
import { EvaPostLayer } from "@/components/evangelion/post/post-layer";

<EvaShell theme="modern">
  <EvaPostLayer theme="modern" />
  {/* ... */}
</EvaShell>
```

## Vite, Remix, Astro and other React setups

Every component is React 19 with plain CSS. The only file that depends on Next.js is `components/evangelion/fonts.ts`, which uses `next/font/google`. Outside Next.js, load the fonts with HTML and point the CSS variables at them:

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

Then replace the contents of `components/evangelion/fonts.ts` with:

```ts
export const evaFontVariables = "";
```

## Manual install, without the CLI

Copy this repo's `registry/evangelion/` folder to `components/evangelion/` in your project. Then install the npm packages your components need (see the npm column in [components.md](components.md)):

```bash
pnpm add @ui-sdk/core@0.1.0-beta.24 @ui-sdk/react@0.1.0-beta.24
# depending on the component: @xyflow/react (flow), three (topo-map), vgpu + @vgpu/wgsl (post)
```

## pnpm and build scripts

pnpm 10 does **not run** package install scripts by default. With `@eva/post`, two packages have a postinstall script: `@vgpu/adapter-node` downloads a Dawn binary from the vercel-labs GitHub and checks its SHA-256, and `webgpu` removes the macOS quarantine flag. A web page does not need either script, so leave them off unless you have a reason to enable them.

## Troubleshooting

| Error | Cause and fix |
|---|---|
| `Can't resolve 'tw-animate-css'` | `next.config.ts` was overwritten and lost the `@tailwindcss/turbopack` rule. Merge it as in step 4. |
| `Unknown module type` for `.wgsl` | The `*.wgsl` rule is missing while using `@eva/post`. |
| `Unknown registry "@eva"` | `registries` is missing from `components.json` (step 1). |
| 401/404 from `shadcn add` | The host URL is wrong, or a private repo has no token configured ([hosting.md](hosting.md)). |
| Fonts do not change | The component is outside `EvaShell`, or the app is not Next.js and the `--eva-*` variables are not set. |
