"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  EvaPostProvider,
  useEvaPost,
  useOptionalEvaPost,
  type EvaPostContextValue,
  type EvaPostProviderProps,
  type EvaTheme,
} from "../theme";
import type { PostHandle, PostMode } from "./post-engine";

/* Original: https://www.ff.bio */

export { EvaPostProvider, useEvaPost, type EvaPostContextValue, type EvaPostProviderProps };

const noSubscribe = () => () => {};
let warned = false;
const warnOnce = (msg: string, detail?: unknown) => {
  if (warned) return;
  warned = true;
  console.warn(`[eva-post] ${msg}; drawing the page without post-processing`, detail ?? "");
};

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

/**
 * The vgpu post layer for the Modern and Mono themes: grain, a gentle
 * vignette and bloom from the marked instruments, so the page reads as a
 * photograph of a screen. Never drawn for Original.
 *
 * Automatically consumes `EvaPostProvider` context when present (so any UI
 * toggle and the `P` shortcut stay in sync globally), and falls back to local
 * state (`?post=0` starts off) when used standalone. Without WebGPU, or once
 * the device is lost, nothing is mounted and the page is untouched.
 */
export function EvaPostLayer({ theme }: { theme: EvaTheme }) {
  const postCtx = useOptionalEvaPost();
  const fromQuery = useSyncExternalStore(
    noSubscribe,
    () => new URLSearchParams(window.location.search).get("post"),
    () => null,
  );
  const [localToggled, setLocalToggled] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);

  const on = postCtx ? postCtx.enabled : (localToggled ?? (fromQuery !== "0" && fromQuery !== "off"));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "p" && e.key !== "P") return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || isTyping(e.target)) return;
      if (postCtx) {
        postCtx.toggle();
      } else {
        setLocalToggled((v) => !(v ?? on));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [on, postCtx]);

  if (theme === "original" || !on || failed) return null;
  return <PostCanvases mode={theme} onFail={() => setFailed(true)} />;
}

function PostCanvases({ mode, onFail }: { mode: PostMode; onFail: () => void }) {
  const layer = useRef<HTMLDivElement>(null);
  const handle = useRef<PostHandle | null>(null);
  const modeRef = useRef(mode);
  const failRef = useRef(onFail);
  useEffect(() => {
    modeRef.current = mode;
    failRef.current = onFail;
    handle.current?.setMode(mode);
  });

  useEffect(() => {
    const l = layer.current;
    if (!l) return;
    if (!("gpu" in navigator)) {
      warnOnce("WebGPU is not available");
      failRef.current();
      return;
    }
    // fresh canvases per run: a canvas keeps the WebGPU context of the
    // device that configured it, so a remount never shares one
    const a = document.createElement("canvas");
    const b = document.createElement("div");
    const g = document.createElement("div");
    a.className = "eu-post-light";
    b.className = "eu-post-vignette";
    g.className = "eu-post-grain";
    l.append(a, b, g);
    let cancelled = false;
    void import("./post-engine")
      .then(({ startPost }) =>
        startPost(l, a, b, g, modeRef.current, (reason) => {
          warnOnce(`GPU device lost (${reason})`);
          failRef.current();
        }),
      )
      .then((h) => {
        if (cancelled) return h.stop();
        handle.current = h;
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        warnOnce("WebGPU could not start", err);
        failRef.current();
      });
    return () => {
      cancelled = true;
      handle.current?.stop();
      handle.current = null;
      a.remove();
      b.remove();
      g.remove();
    };
  }, []);

  return <div ref={layer} className="eu-post" aria-hidden="true" />;
}
