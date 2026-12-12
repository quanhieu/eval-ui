"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BLOCKS, COMPONENTS, GUIDES, SECTIONS, entryHref } from "../lib/nav";
import { PostToggle, SoundToggle, ThemeSeg } from "./site-shell";

function Item({ href, active, num, name, jp }: { href: string; active: boolean; num?: string; name: string; jp?: string }) {
  return (
    <Link className="eu-side-item" href={href} data-active={active ? "true" : undefined} aria-current={active ? "page" : undefined}>
      <span className="eu-side-cursor" aria-hidden="true">▶</span>
      {num && <span className="eu-side-num">{num}</span>}
      <span className="eu-side-name">{name}</span>
      {jp && <span className="eu-side-jp">{jp}</span>}
    </Link>
  );
}

export function Sidebar({ pathname }: { pathname: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('.eu-side-item[data-active="true"]');
    if (el && ref.current) {
      const r = el.getBoundingClientRect();
      const box = ref.current.getBoundingClientRect();
      if (r.bottom > box.bottom) ref.current.scrollTop += r.bottom - box.bottom + 3;
      else if (r.top < box.top) ref.current.scrollTop += r.top - box.top - 3;
    }
  }, [pathname]);
  const isActive = (href: string) => pathname === href || pathname === href + "/";
  return (
    <aside className="eu-sidebar" id="eu-sidebar" aria-label="Docs navigation" ref={ref}>
      <div className="eu-side-theme">
        <ThemeSeg />
        <PostToggle side />
        <SoundToggle side />
      </div>
      <div className="eu-side-mobile">
        <div className="eu-side-section">SECTIONS</div>
        <nav className="eu-side-list" aria-label="Sections">
          {SECTIONS.map((s) => (
            <Item key={s.label} href={s.href} active={false} name={s.label} />
          ))}
        </nav>
      </div>
      {(
        <>
          <div className="eu-side-section">GETTING STARTED</div>
          <nav className="eu-side-list" aria-label="Getting started">
            {GUIDES.map((g) => (
              <Item key={g.slug} href={g.href} active={isActive(g.href)} name={g.title} />
            ))}
          </nav>
          <div className="eu-side-section">COMPONENTS ({COMPONENTS.length})</div>
          <nav className="eu-side-list" aria-label="Components">
            {COMPONENTS.map((e) => (
              <Item key={e.slug} href={entryHref(e)} active={isActive(entryHref(e))} num={e.num} name={e.title} jp={e.jp} />
            ))}
          </nav>
          <div className="eu-side-section">BLOCKS ({BLOCKS.length})</div>
          <nav className="eu-side-list" aria-label="Blocks">
            {BLOCKS.map((e) => (
              <Item key={e.slug} href={entryHref(e)} active={isActive(entryHref(e))} num={e.num} name={e.title} jp={e.jp} />
            ))}
          </nav>
        </>
      )}
    </aside>
  );
}
