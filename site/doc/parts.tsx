"use client";
import { useEffect, useState, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { Icon } from "../shell/icons";
import { BASE_PATH, fill } from "../lib/config";
import type { PagerItem } from "../lib/nav";

export function CopyButton({ text, label = "COPY" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="eu-copy-btn"
      data-copied={done ? "" : undefined}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
    >
      {done ? "COPIED" : label}
    </button>
  );
}

function Tab({ value, children }: { value: string; children: ReactNode }) {
  return (
    <TabsTab value={value} className="eu-doc-tab">
      <span className="eu-tab-cursor" aria-hidden="true">▶</span>
      {children}
    </TabsTab>
  );
}

export function Pre({ code, className = "eu-pre" }: { code: string; className?: string }) {
  return (
    <pre className={className}>
      <code>{code}</code>
    </pre>
  );
}

/** Preview / Code frame used by every demo on a component page. */
export function PreviewTabs({ code, children, label = "Component view" }: { code: string; children: ReactNode; label?: string }) {
  return (
    <Tabs defaultValue="preview" className="eu-doc-tabs">
      <div className="eu-doc-tabs-bar">
        <TabsList className="eu-doc-tablist" aria-label={label}>
          <Tab value="preview">Preview</Tab>
          <Tab value="code">Code</Tab>
        </TabsList>
        <CopyButton text={code} label="COPY CODE" />
      </div>
      <TabsPanel value="preview" className="eu-preview-stage">
        {children}
      </TabsPanel>
      <TabsPanel value="code" className="eu-code-stage">
        <Pre code={code} />
      </TabsPanel>
    </Tabs>
  );
}

/** pnpm / npm / bun tabs for one shadcn command (pass it without the runner). */
export function PmTabs({ cmd }: { cmd: string }) {
  const runners = { pnpm: `pnpm dlx ${cmd}`, npm: `npx ${cmd}`, bun: `bunx --bun ${cmd}` };
  return (
    <Tabs defaultValue="pnpm" className="eu-doc-tabs eu-pm-tabs">
      <div className="eu-doc-tabs-bar">
        <TabsList className="eu-doc-tablist" aria-label="Package manager">
          {Object.keys(runners).map((k) => (
            <Tab key={k} value={k}>
              {k}
            </Tab>
          ))}
        </TabsList>
      </div>
      {Object.entries(runners).map(([k, v]) => (
        <TabsPanel key={k} value={k} className="eu-pm-panel">
          <Pre code={v} className="eu-pre eu-pm-pre" />
          <CopyButton text={v} />
        </TabsPanel>
      ))}
    </Tabs>
  );
}

/** pnpm add / npm install / bun add for plain dependencies. */
export function DepsTabs({ deps }: { deps: string[] }) {
  const list = deps.join(" ");
  const runners = { pnpm: `pnpm add ${list}`, npm: `npm install ${list}`, bun: `bun add ${list}` };
  return (
    <Tabs defaultValue="pnpm" className="eu-doc-tabs eu-pm-tabs">
      <div className="eu-doc-tabs-bar">
        <TabsList className="eu-doc-tablist" aria-label="Package manager">
          {Object.keys(runners).map((k) => (
            <Tab key={k} value={k}>
              {k}
            </Tab>
          ))}
        </TabsList>
      </div>
      {Object.entries(runners).map(([k, v]) => (
        <TabsPanel key={k} value={k} className="eu-pm-panel">
          <Pre code={v} className="eu-pre eu-pm-pre" />
          <CopyButton text={v} />
        </TabsPanel>
      ))}
    </Tabs>
  );
}

/** A code block with a file-name bar and a copy button. */
export function Term({ file, code }: { file: string; code: string }) {
  return (
    <div className="eu-install-term">
      <div className="eu-install-top">
        <span>{file}</span>
        <CopyButton text={code} />
      </div>
      <Pre code={code} />
    </div>
  );
}

/** Tabs of source files (Installation → Manual). */
export function FileTabs({ files }: { files: { name: string; code: string }[] }) {
  if (!files.length) return null;
  return (
    <Tabs defaultValue={files[0].name} className="eu-doc-tabs eu-file-tabs">
      <div className="eu-doc-tabs-bar eu-file-tabs-bar">
        <TabsList className="eu-doc-tablist eu-file-tablist" aria-label="Files">
          {files.map((f) => (
            <Tab key={f.name} value={f.name}>
              {f.name}
            </Tab>
          ))}
        </TabsList>
      </div>
      {files.map((f) => (
        <TabsPanel key={f.name} value={f.name} className="eu-file-panel">
          <div className="eu-install-file">
            <Term file={`components/evangelion/${f.name}`} code={f.code} />
          </div>
        </TabsPanel>
      ))}
    </Tabs>
  );
}

/** Installation: CLI (pnpm/npm/bun) or Manual (deps + files). */
export function InstallTabs({ cmd, manual }: { cmd: string; manual: ReactNode }) {
  return (
    <Tabs defaultValue="cli" className="eu-doc-tabs eu-install-tabs">
      <div className="eu-doc-tabs-bar">
        <TabsList className="eu-doc-tablist" aria-label="Installation method">
          <Tab value="cli">CLI</Tab>
          <Tab value="manual">Manual</Tab>
        </TabsList>
      </div>
      <TabsPanel value="cli" className="eu-install-panel">
        <PmTabs cmd={cmd} />
        <p className="eu-install-note">
          Copies only this component, its stylesheet, and the EVA-UI base into <code className="eu-inline-code">components/evangelion</code>. New to
          EVA-UI? See <Link href="/docs/installation">Installation</Link>.
        </p>
      </TabsPanel>
      <TabsPanel value="manual" className="eu-install-panel eu-manual-panel">
        {manual}
      </TabsPanel>
    </Tabs>
  );
}

/** HTML prose from the docs content; internal links go through the client router. */
export function Prose({ html, as = "p" }: { html: string; as?: "p" | "ul" | "ol" | "div" }) {
  const router = useRouter();
  const Tag = as;
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.startsWith(BASE_PATH + "/") && !a.target && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      router.push(href.slice(BASE_PATH.length) || "/");
    }
  };
  return <Tag onClick={onClick} dangerouslySetInnerHTML={{ __html: fill(html) }} />;
}

export function DocHeader({
  index,
  title,
  jp,
  desc,
  prev,
  next,
}: {
  index?: string;
  title: string;
  jp?: string;
  desc: string;
  prev: PagerItem | null;
  next: PagerItem | null;
}) {
  return (
    <header className="eu-doc-header">
      <div className="eu-doc-title-row">
        <h1 className="eu-doc-title">
          {index && <span className="eu-doc-index">{index}</span>}
          <span>{title}</span>
          {jp && <span className="eu-doc-jp">{jp}</span>}
        </h1>
        <div className="eu-doc-arrows">
          {prev && (
            <Link className="eu-doc-arrow" aria-label={`Previous: ${prev.title}`} title={prev.title} href={prev.href}>
              <Icon name="prev" size={14} />
            </Link>
          )}
          {next && (
            <Link className="eu-doc-arrow" aria-label={`Next: ${next.title}`} title={next.title} href={next.href}>
              <Icon name="next" size={14} />
            </Link>
          )}
        </div>
      </div>
      <p className="eu-doc-desc">{desc}</p>
    </header>
  );
}

export function Pager({ prev, next }: { prev: PagerItem | null; next: PagerItem | null }) {
  return (
    <nav className="eu-pager" aria-label="Previous and next page">
      {prev ? (
        <Link className="eu-pager-link" href={prev.href}>
          <Icon name="prev" size={12} /> {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link className="eu-pager-link" data-dir="next" href={next.href}>
          {next.title} <Icon name="next" size={12} />
        </Link>
      )}
    </nav>
  );
}

export type TocItem = { id: string; label: string; sub?: boolean };
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const onScroll = () => {
      let cur = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < 140) cur = it.id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = items[items.length - 1]?.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);
  return (
    <div className="eu-toc-col">
      <nav className="eu-toc" aria-label="On this page">
        <div className="eu-toc-head">On this page</div>
        <ul>
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className="eu-toc-link"
                data-sub={it.sub ? "" : undefined}
                aria-current={active === it.id ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(it.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                  history.replaceState(null, "", `#${it.id}`);
                }}
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export function ApiTable({ rows }: { rows: string[][] }) {
  return (
    <div className="eu-table-wrap">
      <table className="eu-table eu-props-table">
        <thead>
          <tr>
            <th>PROP</th>
            <th>TYPE</th>
            <th>DEFAULT</th>
            <th>DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className={["eu-prop-name eu-td-mono", "eu-prop-type eu-td-mono", "eu-td-mono", undefined][j]}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
