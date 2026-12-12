# Theming

The three themes, the tokens behind them, the post-processing layer, and how to choose a theme.

> This matches the original [Theming](https://www.ff.bio/ui/evangelion/docs/theming) page and was checked against the code in `registry/evangelion/`.

## The three themes

Choose a theme with the `theme` prop of `EvaShell`. The prop sets `data-theme` on `.eu-shell` to `"amber"` (for Original), `"modern"` or `"mono"`. Modern and Mono also get the `data-fui` attribute, which turns on the rules in `styles/evangelion-themes.css`.

| Theme | Value | Description |
|---|---|---|
| **Original** (default) | `"original"` | 1995 television style: amber figures, vermilion alerts and mint for normal states, on near-black. Fonts: Barlow Condensed, Shippori Mincho (kanji), Newsreader (italic serif), League Gothic (display), Share Tech Mono (figures). Active parts have a halation glow. |
| **Modern** | `"modern"` | Geist and Geist Mono on near-black zinc, with solid square cards and spaced uppercase labels. Data keeps its color: yellow figures, red alerts and a soft blue second series. |
| **Mono** | `"mono"` | Modern without color: grayscale, Geist, no halation. Alerts are white instead of red, so states must also be shown by shape and text. |

```tsx
<EvaShell theme="modern">…</EvaShell>
```

## Tokens

Every color a component draws comes from a custom property on `.eu-shell`. These are the Original values (in `styles/evangelion.css`):

```css
.eu-shell {
  --eu-bg: #060405;
  --eu-surface: #0b0607;
  --eu-surface-2: #12090a;
  --eu-accent: #f08724;                       /* amber */
  --eu-accent-ink: #060405;                   /* text on accent */
  --eu-border: rgba(240, 135, 36, 0.5);
  --eu-border-soft: rgba(240, 135, 36, 0.24);
  --eu-ink: #f4e8dc;
  --eu-muted: rgba(244, 232, 220, 0.62);
  --eu-mint: #5ee39b;                         /* normal */
  --eu-alert: #e31c18;                        /* vermilion */
  --eu-alert-lift: #4a0700;
  --eu-blue: #4c96ff;
  --eu-glow: 0 0 12px rgba(240, 135, 36, 0.42);
  --eu-alert-glow: 0 0 14px rgba(227, 28, 24, 0.55);
  --eu-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --eu-beat: 500ms;
}
```

Modern and Mono redefine the same `--eu-*` names from a smaller `--fx-*` set. Mono overrides `--fx-*` with grays. These are the main Modern tokens (in `styles/evangelion-themes.css`):

```css
.eu-shell[data-fui] {
  --fx-ink: #09090b;          /* page background */
  --fx-white: #fafafa;        /* text */
  --fx-grey: #9f9fa9;         /* secondary text */
  --fx-yellow: #d5b465;       /* figures */
  --fx-red: #e0361c;          /* alerts */
  --fx-blue: #5a69c4;         /* second series */
  --fx-card: #18181b;
  --fx-line: rgba(255, 255, 255, 0.1);
  --fx-line-2: rgba(255, 255, 255, 0.15);
  --fx-radius: 0px;
}
```

Hex Field and the harmonics chart draw on a canvas and cannot read CSS, so they take their colors and line widths from `FIELD_SKIN` and `HARMONICS_SKIN` in `theme.tsx`, per theme. Fonts are tokens too: `--eva-telop`, `--eva-mono`, `--eva-display` and the others point to Geist in Modern and Mono.

To change colors in your project, override the tokens in your own CSS:

```css
.eu-shell[data-theme="amber"] {
  --eu-accent: #ffb000;
}
```

## Choosing and saving a theme

Read the current theme in a component with `useEvaTheme()`. It returns `"original"`, `"modern"` or `"mono"`, and falls back to `"original"` outside a provider:

```tsx
"use client";
import { useEvaTheme } from "@/components/evangelion/theme";

export function ThemeName() {
  const theme = useEvaTheme(); // "original" | "modern" | "mono"
  return <span>{theme}</span>;
}
```

Prefer CSS over the hook. Use the hook only for things CSS cannot reach, such as canvas drawing.

**Saving the theme:** the ff.bio docs site saves the theme with an `eva-theme` cookie and a `?theme=…` parameter, but that code belongs to the website and is **not in the installed package**. To save the theme in your app, add it yourself, for example:

```tsx
// app/layout.tsx (server component): read the cookie before rendering to avoid a theme flash
import { cookies } from "next/headers";
import { EvaShell } from "@/components/evangelion/shell";
import type { EvaTheme } from "@/components/evangelion/theme";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const saved = (await cookies()).get("eva-theme")?.value;
  const theme: EvaTheme = saved === "modern" || saved === "mono" ? saved : "original";
  return (
    <html lang="en">
      <body>
        <EvaShell theme={theme}>{children}</EvaShell>
      </body>
    </html>
  );
}
```

```tsx
// theme button (client): write the cookie, then refresh
"use client";
import { useRouter } from "next/navigation";

export function ThemeButton({ to }: { to: "original" | "modern" | "mono" }) {
  const router = useRouter();
  return (
    <button className="eu-btn" onClick={() => {
      document.cookie = `eva-theme=${to}; path=/; max-age=31536000; samesite=lax`;
      router.refresh();
    }}>{to.toUpperCase()}</button>
  );
}
```

Reading `cookies()` makes the route dynamic. For a static page, read the cookie on the client instead, as this repo's docs site does.

## Post-processing (`@eva/post`)

Modern and Mono can add a WebGPU layer over the page: film grain, a light vignette and bloom from marked blocks, so the page looks like a photo of a real screen. The layer is never drawn in Original, which uses CSS halation. Without WebGPU, or if the GPU device is lost, the layer is skipped and the page stays as it is.

- Turn it on or off: press **P**, or open the page with `?post=0` to start with it off.
- Turn it off for a whole shell: `<EvaShell theme="modern" postProcessing={false}>`. This also turns halation off.
- Share the on/off state across the component tree: `EvaShell` already includes `EvaPostProvider`. Read or change the state with `useEvaPost()`, exported from `theme.tsx` and `post/post-layer.tsx`.

Elements take part through data attributes:

| Attribute | Effect |
|---|---|
| `data-bloom` | The element glows. A canvas is copied as is, an SVG has its shapes redrawn, and other elements contribute their background and border. `data-bloom="text"` adds the text, and `"box text"` includes both. |
| `data-bloom-skip` | Leaves part of a marked SVG out of the effect, such as a bright plate with dark text that the glow would blur. |
| `data-bloom-occlude` | A solid bar that hides the glow behind it, such as a sticky top bar. |
| `data-bloom-cover` | A full-screen overlay, such as Emergency. While it is open, only its contents glow. |

Halation is the CSS glow from `--eu-glow` and `--eu-alert-glow`. Mono sets `data-halation="off"`, which turns both into `none`.

## Adding a theme

A theme only changes styles, so a new theme is a block of tokens. Give it a new `data-theme` value and override the `--eu-*` names:

```css
/* night.css */
.eu-shell[data-theme="night"] {
  --eu-bg: #05070a;
  --eu-surface: #0a0e14;
  --eu-surface-2: #10161f;
  --eu-accent: #7fd1ff;
  --eu-accent-ink: #05070a;
  --eu-border: rgba(127, 209, 255, 0.5);
  --eu-border-soft: rgba(127, 209, 255, 0.24);
  --eu-ink: #e6eef5;
  --eu-muted: rgba(230, 238, 245, 0.62);
  --eu-glow: 0 0 12px rgba(127, 209, 255, 0.4);
}
```

Then, in `components/evangelion/`:

1. `theme.tsx`: extend the `EvaTheme` type and the `EVA_THEMES` list, and add entries to `FIELD_SKIN` and `HARMONICS_SKIN` for the two canvases.
2. `shell.tsx`: `EvaShell` maps `"original"` to `data-theme="amber"`. Check that your theme produces the right `data-theme`.
3. Check the alert color everywhere `--eu-alert` is used. Set the glow tokens to `none` for a flat theme.
