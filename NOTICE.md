# Notice

## Origin

The code in `registry/evangelion/` and `registry/wgsl-env.d.ts` comes from **EVA-UI (Evangelion UI)**. It was downloaded from the public registry at
`https://www.ff.bio/r/eva-*.json` (home page: https://www.ff.bio/ui/evangelion) on 2026-12-11.
Commit `6d639aa` holds the files exactly as downloaded.

Since then, 8 files have been changed and `post/bloom-canvas.ts` has been added. See "What differs from the original" in [README.md](README.md).
`registry/evangelion/post/post-engine.ts` is now code ported from the built JavaScript of the ff.bio website, not the file from the original registry.

`registry.json` is generated from the original registry's metadata, with ff.bio links changed to `@eva/...`.

## License

The EVA-UI docs state: *"Evangelion UI is released under the MIT License. You can copy, modify, and use these components freely in personal, open-source, and commercial projects."* The header of `shell.tsx` also says `License: MIT`.

The original site does not name a copyright holder and has no LICENSE file, so the copyright line in this repo's [LICENSE](LICENSE) says "Evangelion UI authors".

## Third-party code: vgpu

`registry/evangelion/post/post-engine.ts` and its built copy `public/r/eva-post.json` contain code from [vgpu](https://github.com/vercel-labs/vgpu), released under the MIT License:

```
MIT License

Copyright (c) 2025 Vercel, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Added by this repo

- `registry/local/` (the `eva-typeset` item)
- `app/`, `site/`, `docs/`, `scripts/`, `README.md`, `NOTICE.md` and `.github/`, except for the website code and text listed below

## Docs and demo site (`app/`, `site/`)

The site rebuilds the layout and measurements of https://www.ff.bio/ui/evangelion. Part of its code was written for this repo, and part was **ported from the built JavaScript of that website**:

- `site/demos/ff.tsx`: component demos and examples
- `site/demos/topo-ff.tsx`: the Topo Map and its demo

Some of the **content** comes from the original docs pages (2026-12-11) and is stored in `site/content/`:

- `docs.json`: text of the Introduction, Installation, Theming, and Motion and Sound pages
- `catalog.json`: titles, descriptions, example names and API tables of the 43 component and block pages
- `examples.json`: the code shown in the Code tabs
- `typeset-samples.json`: the 5 sample texts of the Typeset page

Some CSS rules were also copied from the original website: the typeset article, Overview dashboard and responsive rules at the end of `site/site.css`, and `site/demos/topo-map.css` (the controls of the Topo Map demo). The rest of `site/*.css` was written by hand from the original's computed styles.

The original docs state the MIT License for the **components**. They do not state a license for the website's own code, text and content.

## Trademark

"Evangelion" is a trademark of its owner, khara, Inc. This repo uses the name only to identify the original library.
