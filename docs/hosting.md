# Hosting

The registry is a set of static JSON files in `public/r/`, built by `pnpm registry:build`. You can host it anywhere the shadcn CLI can download `https://HOST/r/eva-{name}.json`.

`public/r/` is **committed to git**, so the repo always contains a built registry.

## Option 1: GitHub raw, pinned to a tag (simplest and safest)

Push the repo to GitHub and create a tag, such as `v2026.12.11`. Then point `components.json` at that tag:

```json
{
  "registries": {
    "@eva": "https://raw.githubusercontent.com/OWNER/REPO/v2026.12.11/public/r/eva-{name}.json"
  }
}
```

Pinning to a **tag** instead of `main` means new commits do not change what you install. To move to a newer version, change the tag on purpose. ff.bio does not offer this. A commit SHA is stricter still, because a tag can be moved.

## Option 2: private GitHub repo

Use the raw URL from option 1 with a token that can read the repo (a fine-grained token with *Contents: Read-only* for this repo only). The shadcn CLI accepts a registry as an object with headers, and reads environment variables from `.env`:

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
# .env.local (do not commit)
GITHUB_TOKEN=github_pat_xxx
```

Check that the token works:

```bash
curl -fsS -H "Authorization: token $GITHUB_TOKEN" \
  https://raw.githubusercontent.com/OWNER/REPO/v2026.12.11/public/r/eva-ui.json | head -c 200
```

> This option has not been tested with a real private repo. Run the `curl` command above before rolling it out to a team.

## Option 3: any static host (Vercel and others)

The repo builds to a static site (`pnpm site:build` → `out/`), so any static file host works: Vercel, Netlify, Cloudflare Pages, S3 or nginx. The registry is served at `https://<domain>/r/eva-{name}.json`, next to the docs site. Set `NEXT_PUBLIC_REGISTRY_URL=https://<domain>` at build time so the install commands on the site use the right host.

On Vercel, Deployment Protection can limit access to your team. In that case, add the bypass header to `components.json` as in option 2.

## Option 4: GitHub Pages (docs site and registry)

The repo includes `.github/workflows/pages.yml`. Push the repo to GitHub and choose **Settings → Pages → Source: GitHub Actions**. Each push to `main` then:

1. runs `pnpm install --frozen-lockfile`
2. runs `pnpm site:build` with `NEXT_PUBLIC_BASE_PATH=/<repo>` and `NEXT_PUBLIC_REGISTRY_URL=https://raw.githubusercontent.com/<owner>/<repo>/main/public`, so the install commands on the site keep working if Pages is turned off
3. deploys the `out/` folder

The site is then at `https://<owner>.github.io/<repo>/`, and the registry at `https://<owner>.github.io/<repo>/r/eva-{name}.json`.

Pages for a private repo needs a paid plan, and the site is usually **public** even when the repo is private. If the registry must stay private, use option 2. The site shows the name "Evangelion", a trademark of khara, so read [NOTICE.md](../NOTICE.md) before you publish it.

To try a Pages-style build locally, run `NEXT_PUBLIC_BASE_PATH=/eval-ui pnpm site:build && NEXT_PUBLIC_BASE_PATH=/eval-ui pnpm preview`, then open `http://localhost:3000/eval-ui/`.

## Try the registry locally

```bash
pnpm registry:build
pnpm dev                       # registry at http://localhost:3000/r/
```

In another project:

```json
{ "registries": { "@eva": "http://localhost:3000/r/eva-{name}.json" } }
```
