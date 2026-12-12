"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EvaShell } from "@/registry/evangelion/shell";
import type { EvaTheme } from "@/registry/evangelion/theme";
import { EvaPostLayer } from "@/registry/evangelion/post/post-layer";
import { playSfx, setSfxEnabled } from "@/registry/evangelion/sfx";
import { SECTIONS } from "../lib/nav";
import { Sidebar } from "./sidebar";
import { SearchDialog } from "./search";
import { Icon } from "./icons";

type SiteCtx = { theme: EvaTheme; setTheme: (t: EvaTheme) => void; post: boolean; setPost: (v: boolean) => void; sound: boolean; setSound: (v: boolean) => void };
const Ctx = createContext<SiteCtx>({ theme: "original", setTheme: () => {}, post: true, setPost: () => {}, sound: false, setSound: () => {} });
export const useSite = () => useContext(Ctx);

const THEMES: { id: EvaTheme; label: string }[] = [
  { id: "original", label: "Original" },
  { id: "modern", label: "Modern" },
  { id: "mono", label: "Mono" },
];

function readCookie(name: string) {
  const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}
function writeCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
}
const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

export function ThemeSeg() {
  const { theme, setTheme } = useSite();
  return (
    <div className="eu-seg eu-theme-seg" role="radiogroup" aria-label="Theme">
      {THEMES.map((t) => (
        <button key={t.id} type="button" role="radio" aria-checked={theme === t.id} className="eu-seg-item" onClick={() => setTheme(t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function PostToggle({ side = false }: { side?: boolean }) {
  const { post, setPost } = useSite();
  return (
    <button
      type="button"
      className={side ? "eu-post-toggle eu-post-toggle--side" : "eu-post-toggle"}
      aria-pressed={post}
      aria-label={side ? undefined : `${post ? "Disable" : "Enable"} post-processing (P)`}
      title={`Post-processing: ${post ? "On" : "Off"} (P)`}
      onClick={() => setPost(!post)}
    >
      <Icon name="spark" size={13} />
      <span className={side ? undefined : "eu-post-toggle-label"}>{side ? "Post-processing" : "FX"}</span>
      <span className="eu-post-dot" aria-hidden="true" />
    </button>
  );
}

export function SoundToggle({ side = false }: { side?: boolean }) {
  const { sound, setSound } = useSite();
  return (
    <button
      type="button"
      className={side ? "eu-post-toggle eu-post-toggle--side" : "eu-post-toggle eu-sound-toggle"}
      aria-pressed={sound}
      aria-label={side ? undefined : "Sound"}
      title={`Sound: ${sound ? "On" : "Off"}`}
      onClick={() => setSound(!sound)}
    >
      <Icon name={sound ? "soundOn" : "soundOff"} size={13} />
      <span className={side ? undefined : "eu-post-toggle-label"}>Sound</span>
      <span className="eu-post-dot" aria-hidden="true" />
    </button>
  );
}

function layoutFor(path: string) {
  if (path === "/" || path === "") return "overview";
  if (path.startsWith("/typeset")) return "typeset";
  return "docs";
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const [theme, setThemeState] = useState<EvaTheme>("original");
  const [post, setPostState] = useState(true);
  const [sound, setSoundState] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const parse = (v: string | null): EvaTheme | null =>
      v === "fleming" || v === "modern" ? "modern" : v === "mono" || v === "original" ? v : null;
    const q = parse(new URLSearchParams(window.location.search).get("theme"));
    if (q) writeCookie("eva-theme", q);
    const t = q ?? parse(readCookie("eva-theme"));
    if (t) setThemeState(t);
    if (readCookie("eva-post") === "0") setPostState(false);
    if (readCookie("eva-sound") === "1") {
      setSfxEnabled(true);
      setSoundState(true);
    }
  }, []);

  const setTheme = useCallback((t: EvaTheme) => {
    setThemeState(t);
    writeCookie("eva-theme", t);
  }, []);
  const setPost = useCallback((v: boolean) => {
    setPostState(v);
    writeCookie("eva-post", v ? "1" : "0");
  }, []);
  const setSound = useCallback((v: boolean) => {
    setSfxEnabled(v);
    setSoundState(v);
    writeCookie("eva-sound", v ? "1" : "0");
    playSfx("confirm"); // silent when turning off
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
        return;
      }
      if ((e.key === "p" || e.key === "P") && !e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat && !isTyping(e.target)) {
        setPostState((v) => {
          writeCookie("eva-post", v ? "0" : "1");
          return !v;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const layout = layoutFor(pathname);
  const active = (match: string) => (match === "/" ? pathname === "/" : pathname.startsWith(match));

  return (
    <Ctx.Provider value={{ theme, setTheme, post, setPost, sound, setSound }}>
      <EvaShell theme={theme} postProcessing={post} className="eu-site">
        <div className="eu-site-frame" data-layout={layout} data-menu={menuOpen ? "open" : undefined}>
          <EvaPostLayer theme={theme} />
          <header className="eu-topbar">
            <div className="eu-topbar-inner">
              <button
                type="button"
                className="eu-mobile-menu-btn"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                aria-controls="eu-sidebar"
                onClick={() => setMenuOpen((o) => !o)}
              >
                <Icon name="menu" size={15} />
              </button>
              <Link className="eu-brand" aria-label="Evangelion UI home" href="/">
                <span className="eu-brand-jp">弐拾六</span>
                <span className="eu-brand-name">EVA-UI</span>
              </Link>
              <nav className="eu-top-nav" aria-label="Sections">
                {SECTIONS.map((s) => (
                  <Link
                    key={s.label}
                    className="eu-top-nav-btn"
                    data-active={active(s.match) ? "true" : undefined}
                    aria-current={active(s.match) ? "page" : undefined}
                    href={s.href}
                  >
                    {s.label}
                  </Link>
                ))}
              </nav>
              <div className="eu-top-right">
                <button type="button" className="eu-search-trigger" aria-label="Search the docs" onClick={() => setSearchOpen(true)}>
                  <Icon name="search" size={14} />
                  <span className="eu-search-label">Search…</span>
                  <kbd className="eu-kbd">⌘K</kbd>
                </button>
                <span className="eu-top-sep" aria-hidden="true" />
                <PostToggle />
                <SoundToggle />
                <div className="eu-top-theme">
                  <ThemeSeg />
                </div>
                <span className="eu-top-sep eu-top-sep--social" aria-hidden="true" />
                <a
                  href="https://www.ff.bio/ui/evangelion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eu-social-link"
                  aria-label="Upstream: Evangelion UI on ff.bio"
                  title="Upstream: ff.bio/ui/evangelion"
                >
                  <Icon name="upstream" size={13} />
                </a>
              </div>
            </div>
          </header>
          {layout === "docs" ? (
            <div className="eu-docs-body">
              <Sidebar pathname={pathname} />
              <main className="eu-main">{children}</main>
            </div>
          ) : (
            <>
              <Sidebar pathname={pathname} />
              <main className="eu-main">{children}</main>
            </>
          )}
          <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
        </div>
      </EvaShell>
    </Ctx.Provider>
  );
}
