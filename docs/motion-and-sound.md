# Motion and Sound

One beat for every blink, ease-out for every movement, and short, unobtrusive sounds.

> This matches the original [Motion and Sound](https://www.ff.bio/ui/evangelion/docs/motion-and-sound) page and was checked against the code in `registry/evangelion/`.

## Beat

Every blink and flash runs on `--eu-beat` (500 ms) or twice that. Alerts shown together therefore stay in sync and never flash more than 3 times per second, the safety limit for people sensitive to flashing light.

The limit is enforced in code, not only by convention: `EvaAlertFlash` clamps its rate to `ALERT_FLASH_MAX_RATE` (3 Hz, in `alert-flash.tsx`).

Use the same beat for your own blinking effects:

```css
.my-alarm {
  animation: my-blink calc(var(--eu-beat) * 2) steps(1, end) infinite;
}
@keyframes my-blink { 50% { opacity: 0.2; } }
@media (prefers-reduced-motion: reduce) {
  .my-alarm { animation: none; }
}
```

## Easing and duration

Anything that appears or responds to input uses `--eu-ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`): fast at first, with a soft stop. Interface motion is short, about 100–200 ms. Larger sequences, such as the Connectors sweep or the Logic Flow intrusion, move in steps on the beat without easing.

## Press and hover

Buttons shrink to 0.97 when pressed, with the same ease-out, so the press can be felt. Rows and wide triggers shrink to 0.99. Hover styles sit inside `(hover: hover) and (pointer: fine)`, so touch screens do not get stuck in a hover state.

```css
.my-control {
  transition: scale 120ms var(--eu-ease-out);
}
.my-control:not(:disabled):active {
  scale: 0.97;
}
@media (hover: hover) and (pointer: fine) {
  .my-control:hover { color: var(--eu-accent); }
}
@media (prefers-reduced-motion: reduce) {
  .my-control:active { scale: none; }
}
```

## Reduced motion

Every effect has a `prefers-reduced-motion: reduce` branch. It removes press motion and entrance transforms, and keeps color changes so state changes stay visible. Blink loops stop wherever the stylesheet has a reduced-motion branch. The CSS files with this branch are `evangelion.css`, `evangelion-alert-flash.css`, `-charts`, `-connectors`, `-emergency`, `-flow`, `-meter`, `-sync` and `-topo-map`.

## Sound

Sounds are synthesized with the Web Audio API (`sfx.ts`). There are no audio files. Sound is **off by default**: call `setSfxEnabled(true)` to turn it on. Browsers may hold the audio context until the user's first interaction. Each sound is quiet and shorter than 200 ms.

```tsx
import { playSfx, setSfxEnabled } from "@/components/evangelion/sfx";

setSfxEnabled(true); // sound stays off until this is called
playSfx("confirm");
```

| Sound | Description |
|---|---|
| `click` | A 40 ms falling chirp on press. |
| `select` | Two short rising notes when a selection changes. |
| `confirm` | A two-step rising tone when an action completes. |
| `alert` | A falling buzz when an alert starts, for example when Emergency opens with the `sound` prop. |
| `cut` | A 30 ms tick for a hard state change, such as flipping a switch. |

A sound toggle for your users:

```tsx
"use client";
import { useState } from "react";
import { playSfx, setSfxEnabled } from "@/components/evangelion/sfx";

export function SoundToggle() {
  const [on, setOn] = useState(false);
  return (
    <button className="eu-btn" onClick={() => {
      setSfxEnabled(!on);
      setOn(!on);
      if (!on) playSfx("confirm");
    }}>
      SOUND: {on ? "ON" : "OFF"}
    </button>
  );
}
```
