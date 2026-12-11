"use client";
import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogBackdrop, DialogContent, DialogTitle } from "@ui-sdk/react/dialog";
import { CATEGORY, ENTRIES, GUIDES, entryHref } from "../lib/nav";

type Row = { num: string; name: string; jp?: string; cat: string; href: string; keys: string };
const ROWS: Row[] = [
  ...GUIDES.map((g, i) => ({
    num: g.slug === "typeset" ? "0.T" : `0.${i + 1}`,
    name: g.title,
    jp: g.slug === "typeset" ? "書体" : undefined,
    cat: "Docs",
    href: g.href,
    keys: g.title.toLowerCase(),
  })),
  ...ENTRIES.map((e) => ({
    num: e.num,
    name: e.title,
    jp: e.jp,
    cat: e.kind === "blocks" ? "Blocks" : CATEGORY[e.slug] ?? "",
    href: entryHref(e),
    keys: `${e.title} ${e.slug} ${e.jp} ${e.description}`.toLowerCase(),
  })),
];

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [hi, setHi] = useState(0);
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return ROWS;
    const byName = ROWS.filter((r) => r.name.toLowerCase().includes(s));
    const rest = ROWS.filter((r) => !byName.includes(r) && r.keys.includes(s));
    return [...byName, ...rest];
  }, [q]);
  useEffect(() => setHi(0), [q]);
  useEffect(() => {
    if (!open) setQ("");
  }, [open]);
  useEffect(() => {
    document.getElementById(`eu-search-${hi}`)?.scrollIntoView({ block: "nearest" });
  }, [hi]);
  const go = (r: Row | undefined) => {
    if (!r) return;
    onOpenChange(false);
    router.push(r.href);
  };
  return (
    <Dialog open={open} onOpenChange={(o) => onOpenChange(o)}>
      <DialogBackdrop className="eu-dialog-backdrop" />
      <DialogContent className="eu-dialog eu-search-dialog">
        <div className="eu-dialog-inner">
          <DialogTitle className="eu-search-title">SEARCH</DialogTitle>
          <input
            autoFocus
            placeholder="Search docs and components..."
            className="eu-input"
            role="combobox"
            aria-expanded="true"
            aria-controls="eu-search-results"
            aria-activedescendant={results.length ? `eu-search-${hi}` : undefined}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setHi((h) => Math.min(results.length - 1, h + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setHi((h) => Math.max(0, h - 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                go(results[hi]);
              }
            }}
          />
          <div className="eu-search-results" id="eu-search-results" role="listbox">
            {results.length === 0 && <div className="eu-search-empty">NO MATCH</div>}
            {results.map((r, i) => (
              <button
                key={r.href}
                id={`eu-search-${i}`}
                type="button"
                role="option"
                aria-selected={i === hi}
                className="eu-search-row"
                data-highlighted={i === hi ? "" : undefined}
                onMouseMove={() => setHi(i)}
                onClick={() => go(r)}
              >
                <span className="eu-side-num">{r.num}</span>
                <span className="eu-search-name">{r.name}</span>
                {r.jp && <span className="eu-search-jp">{r.jp}</span>}
                <span className="eu-search-cat">{r.cat}</span>
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
