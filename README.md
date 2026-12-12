# eval-ui

An unofficial, readable rebuild of **EVA-UI (Evangelion UI)**, based on
**https://www.ff.bio/ui/evangelion**.

The original is installed straight from ff.bio, where the files can change at any time and carry no version number.
This repo puts the code on GitHub, so **you can read it, diff it and pin it before you install anything**.
It contains the component source, a [shadcn](https://ui.shadcn.com) registry built from that source, and a rebuilt docs/demo site.

- **Docs and demos:** https://quanhieu.github.io/eval-ui/
- **Original project:** https://www.ff.bio/ui/evangelion
- **Original registry:** https://www.ff.bio/r/eva-all.json (an index of the components; `post` is separate, at https://www.ff.bio/r/eva-post.json)
- **Snapshot date:** 2026-12-11. The original has changed since then, and this repo does not follow it automatically.

> This project is not affiliated with or endorsed by the authors of EVA-UI, or by khara, Inc., the owner of the Evangelion trademark.
> See [License and credits](#license-and-credits).

## Check the code before you install

`shadcn add` copies source files into your project, so it is worth reading them first.

**1. Read the source.** Everything the registry can install comes from [`registry/`](registry/).
The built JSON that the CLI downloads is committed in [`public/r/`](public/r/), and [`registry.json`](registry.json) lists the files and npm packages of each item.

**2. Preview an install.** Once the registry is [configured](#install), these commands write nothing to your project:

```bash
pnpm dlx shadcn@latest view @eva/progress            # print the item, including its source
pnpm dlx shadcn@latest add @eva/progress --dry-run   # list the files it would write
```

**3. Compare with the original.** Commit `70ceb98` holds the files exactly as downloaded from ff.bio. To see everything changed since:

```bash
git diff 70ceb98 -- registry
```

To compare with what ff.bio serves today, run `pnpm upstream:check`. It only reads.

**4. Pin a commit.** Point the registry at a commit you have reviewed, and the code cannot change under you:

```json
{
  "registries": {
    "@eva": "https://raw.githubusercontent.com/quanhieu/eval-ui/COMMIT_SHA/public/r/eva-{name}.json"
  }
}
```

### What to look for

- **Network:** `topo-map.tsx` loads elevation tiles from a public AWS dataset (`elevation-tiles-prod.s3.amazonaws.com`). Use the `tileUrl` prop to change the source. `fonts.ts` uses `next/font/google`, which downloads fonts at build time.
- **Browser storage and dynamic code:** a text search of `registry/` finds no `eval`, `new Function`, `fetch`, `XMLHttpRequest`, `WebSocket`, `localStorage` or `document.cookie`.
- **npm packages:** `@ui-sdk/core` and `@ui-sdk/react` for many components, `@xyflow/react` for `flow`, `three` for `topo-map`, and `vgpu` for `post`.

These notes are a starting point, not a security audit.

## Install

You need React 19, Tailwind CSS v4 and a project where `shadcn init` has been run. The components target the Next.js App Router. For Vite, Remix or Astro, see [docs/installation.md](docs/installation.md).

1. Add the registry to your `components.json`, or use the pinned URL above:

   ```json
   {
     "registries": {
       "@eva": "https://raw.githubusercontent.com/quanhieu/eval-ui/main/public/r/eva-{name}.json"
     }
   }
   ```

2. Add a component:

   ```bash
   pnpm dlx shadcn@latest add @eva/progress   # one component
   pnpm dlx shadcn@latest add @eva/all        # every component that ships source files
   ```

3. Wrap your UI in `EvaShell`:

   ```tsx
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

### Known issues

- **`@eva/post` currently breaks `next build`** with TypeScript errors. It is optional and not part of `@eva/all`. For the original version, see https://www.ff.bio/r/eva-post.json.
- **21 items install only the shared base.** Items such as `accordion`, `badge`, `button` and `dialog` are styled markup with no component file of their own. Copy the markup from the docs site.

## What differs from the original

The registry started as an exact copy of the ff.bio files. These 8 files have been changed since, all under `registry/evangelion/`:

| File | Change |
|---|---|
| `post/post-engine.ts` | Replaced with code ported from the ff.bio site's built JavaScript. It is long and hard to read, so review it with extra care. |
| `post/post-layer.tsx` | Adapted to that engine |
| `styles/evangelion.css` | Countdown colors |
| `styles/evangelion-themes.css` | Theme rules adjusted |
| `styles/evangelion-alert-flash.css` | Reduced-motion rule added |
| `styles/evangelion-sync.css` | Rules added to match the original site |
| `styles/evangelion-system-map.css` | Rules added to match the original site |
| `styles/evangelion-topo-map.css` | Rules added to match the original site |

Two things were added:

- `registry/evangelion/post/bloom-canvas.ts`, a small helper used by the replaced post engine.
- `@eva/typeset`, a stylesheet for long-form text, in `registry/local/`.

The docs site in `app/` and `site/` is a rebuild of the original's layout. Some of its demos, CSS and text come from the ff.bio site itself.
`shadcn add` never installs anything from these two folders.

## Develop

```bash
pnpm install
pnpm dev          # docs site at http://localhost:3000, registry at /r/
pnpm site:build   # build public/r/, then export the static site to out/
pnpm preview      # serve out/ at http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm registry:build` | Build `registry.json` into `public/r/*.json` |
| `pnpm upstream:check` | Compare with the live ff.bio registry (read-only) |

| Build variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_REGISTRY_URL` | `http://localhost:3000` | Registry host shown in the site's install commands |
| `NEXT_PUBLIC_BASE_PATH` | empty | Subpath the site is served from, such as `/eval-ui` |

The GitHub Pages workflow in `.github/workflows/pages.yml` sets both variables from the repo name.

### Layout

```
registry/evangelion/   component source, from EVA-UI
registry/local/        items added by this repo
registry.json          registry manifest
public/r/              built registry JSON that the shadcn CLI downloads
app/, site/            docs and demo site
scripts/               maintenance scripts, such as the upstream comparison
docs/                  guides
```

Guides: [installation](docs/installation.md), [theming](docs/theming.md), [motion and sound](docs/motion-and-sound.md), [typeset](docs/typeset.md), [components](docs/components.md), [hosting](docs/hosting.md) and [updating](docs/updating.md).

## License and credits

All credit for the design and the components goes to the authors of [EVA-UI](https://www.ff.bio/ui/evangelion).

- **Components:** the original docs state that Evangelion UI is released under the MIT License. See [LICENSE](LICENSE).
- **Docs site:** ff.bio does not state a license for its website text and code, parts of which are reused here. Do not assume the MIT License covers them. See [NOTICE.md](NOTICE.md).
- **Trademark:** "Evangelion" is a trademark of its owner. The name is used here only to identify the original library.

If you are an author of EVA-UI and want something credited differently or removed, please open an issue.
