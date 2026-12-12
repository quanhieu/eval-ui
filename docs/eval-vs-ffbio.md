# Eval: demo site compared with ff.bio/ui/evangelion

Measured on 2026-12-11 at 1440×900 in Chromium (Playwright). For each measurement, the original and local pages were open at the same time with the same theme cookie.

## 1. Component preview frames (43 pages, 114 frames)

Each `.eu-preview-stage` frame (the playground and the examples) was captured on both sides after the demo had rendered.

| Metric | Result |
|---|---|
| Frames present on both sides | 114 / 114 |
| Frame sizes match (within 2×4 px) | 114 / 114 |
| Identical set of `eu-*` classes in the frame | 113 / 114 (the other is ≥ 0.9 similar) |
| Code tab text identical to the original | 114 / 114 |
| Pixel diff (median, p75, p90) | 0.7%, 2.7%, 7.5% |
| Console errors | 0 |

The largest pixel diffs are in topo-map (3D), waveform, connectors, hex-field and sync-block. They come from animations caught in different phases (waves, sweeps, blinking). Layout, data and labels are the same.

## 2. Whole pages (full-page pixel diff and per-element computed style comparison)

| Page | Original | Modern | Mono |
|---|---|---|---|
| / (Overview) | 1.1% | 4.0% | ~4% |
| /docs/introduction | 1.4% | 3.0% | 3.0% |
| /docs/installation | 1.2% | 1.7% | 1.7% |
| /docs/theming | 0.6% | 1.2% | 1.2% |
| /docs/motion-and-sound | 0.7% | 1.5% | 1.5% |
| /components | 0.4% | 1.3% | 1.3% |
| /blocks | 0.3% | 1.1% | 1.1% |
| /typeset | 3.3% | 3.0% | 3.1% |
| /components/progress | 5.9% | 4.2% | 3.9% |
| /blocks/sync-block | 8.2% | 5.4% | 5.2% |

Known remaining differences:

- Japanese font: the original uses a font named `mincho` (a custom subset), while this site uses Shippori Mincho B1. The glyphs look almost the same.
- Pages with moving demos (progress, sync-block, overview) differ mainly because of animation.
- Topo Map:
  - The zone polygons and the Tokyo-3 terrain were redrawn from screenshots.
  - In the "flat" example, the demo follows what the original page shows (SECTOR NE x=0.44, a diamond), while the original Code tab says 0.34.

## 3. Tested flows (static build, also with basePath `/eva-ui`)

All 51 routes returned 200, with no console errors and no failed requests.

These flows all passed:
- Search: ⌘K/Ctrl+K opens the search box, Enter goes to the result.
- Preview/Code tabs; the COPY button changes to COPIED.
- pnpm/npm/bun tabs; CLI/Manual tabs.
- Theme switching: the theme is saved in a cookie and kept after a reload.
- FX on/off with the button and the P key, saved in a cookie.
- Previous/next navigation.
- Typeset: the cycling value buttons and switching between the 5 samples.
- Overview: changing the alert level; the EMERGENCY button opens the `EvaEmergency` overlay.
- Mobile menu.
