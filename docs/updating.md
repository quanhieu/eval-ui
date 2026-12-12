# Updating from the original (ff.bio)

This registry is a **frozen** copy of EVA-UI. ff.bio can change its code at any time and has no version numbers. On the day this repo was created, `eva-all` gained `eva-topo-map`, and `shell.tsx`, `theme.tsx` and `post/*` were edited. The steps below let you **decide** when to take changes instead of receiving them silently.

> The `review/` folder (original snapshot and hashes) exists only on the maintainer's machine and is not in git. Steps 1 and 2 work right after cloning. `pnpm registry:generate` and `pnpm docs:components` in step 3 need that folder.

## 1. Check (read-only)

```bash
pnpm upstream:check
```

The script downloads the current ff.bio registry to a temporary folder, compares it with `registry/` and prints:
- new items
- new, changed and removed files
- changed npm or registry dependencies

It **never writes** to the repo. Exit codes: `0` = identical, `1` = different, `2` = download error.

## 2. Save the upstream copy for review

```bash
python3 -I scripts/check-upstream.py --save /tmp/eva-upstream
```

Read the JSON files in `/tmp/eva-upstream/`, and look closely at:
- new npm dependencies: who publishes them, and do they have install scripts?
- network calls (`fetch`, `XMLHttpRequest`, `WebSocket`, `new Image().src`, `http` URLs)
- `eval`, `new Function`, cookie or `localStorage` access, and obfuscated code

## 3. Apply (after review)

```bash
pnpm upstream:apply /tmp/eva-upstream    # writes review/registry-raw/, registry/, review/SHA256SUMS
pnpm registry:generate                   # regenerate registry.json (includes registry/local/items.json)
pnpm registry:build                      # rebuild public/r/
pnpm docs:components                     # regenerate docs/components.md
git diff                                 # review every change
```

The apply step overwrites any file you changed in `registry/evangelion/`. Use `git diff` or `git add -p` to keep your edits.

`pnpm registry:generate` drops the `post/bloom-canvas.ts` entry from `eva-post`, because the original registry does not have that file. Put it back while this repo's post engine is in use.

## 4. Verify and release

```bash
pnpm site:build           # the docs site must still build
pnpm audit
git commit -am "Update EVA-UI from upstream YYYY-MM-DD"
git tag vYYYY.MM.DD
```

Projects pinned to an older tag are not affected until they change the tag in `components.json` (see [hosting.md](hosting.md)).

## Changing EVA-UI code in this repo

Edit the files in `registry/evangelion/`, then run `pnpm registry:build`. Add your own items to `registry/local/items.json`, using `eva-typeset` as an example, and put their files in `registry/local/`. The next `upstream:check` reports the files you edited as "CHANGED", which is expected.
