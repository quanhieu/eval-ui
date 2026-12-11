import Link from "next/link";
import examplesJson from "../content/examples.json";
import { type CatalogEntry, entryHref, neighbours } from "../lib/nav";
import { reg } from "../lib/config";
import { readItem, targetOf } from "../lib/registry-files";
import { ApiTable, DocHeader, InstallTabs, Pager, PreviewTabs, Term, Toc, type TocItem } from "./parts";
import { Demo } from "../demos/demo";

type Scraped = { example: string | null; code: string | null }[];
const EXAMPLES = examplesJson as unknown as Record<string, Scraped>;

function Manual({ entry }: { entry: CatalogEntry }) {
  const item = readItem(entry.item);
  if (!item) return <p>Registry item {entry.item} not found. Run pnpm registry:build.</p>;
  const deps = item.dependencies ?? [];
  const others = (item.registryDependencies ?? []).filter((d) => !/eva-ui(\.json)?$/.test(d));
  return (
    <>
      <p>
        Set up the EVA-UI base once, as described in <Link href="/docs/installation">Installation</Link>.
      </p>
      {others.length > 0 && (
        <p>
          Also install:{" "}
          {others.map((d) => (
            <code key={d} className="eu-inline-code">
              {d.replace(/^.*\/r\//, "").replace(/\.json$/, "").replace(/^@eva\//, "eva-")}
            </code>
          ))}
        </p>
      )}
      {deps.length > 0 && (
        <>
          <p>Install the dependencies.</p>
          <Term file="terminal" code={`pnpm add ${deps.join(" ")}`} />
        </>
      )}
      <p>
        Copy {item.files.length === 1 ? "this file" : `these ${item.files.length} files`} into your project.
      </p>
      {item.files.map((f) => (
        <Term key={f.path} file={targetOf(f)} code={f.content} />
      ))}
    </>
  );
}

export function EntryPage({ entry }: { entry: CatalogEntry }) {
  const scraped = EXAMPLES[entry.slug] ?? [];
  const mainCode = scraped[0]?.code ?? entry.usage;
  const { prev, next } = neighbours(entryHref(entry));
  const toc: TocItem[] = [
    { id: "installation", label: "Installation" },
    { id: "usage", label: "Usage" },
    ...(entry.examples.length
      ? [{ id: "examples", label: "Examples" }, ...entry.examples.map((e) => ({ id: `ex-${e.id}`, label: e.title, sub: true }))]
      : []),
    { id: "api-reference", label: "API Reference" },
  ];
  const cmd = `shadcn@latest add ${reg(entry.item)}`;
  return (
    <div className="eu-doc-frame">
      <article className="eu-doc-view">
        <DocHeader index={entry.num} title={entry.title} jp={entry.jp} desc={entry.description} prev={prev} next={next} />
        <PreviewTabs code={mainCode}>
          <Demo slug={entry.slug} id="__main" />
        </PreviewTabs>
        <section className="eu-doc-section" id="installation">
          <h2 className="eu-doc-h2">Installation</h2>
          <InstallTabs cmd={cmd} manual={<Manual entry={entry} />} />
        </section>
        <section className="eu-doc-section" id="usage">
          <h2 className="eu-doc-h2">Usage</h2>
          <Term file="tsx" code={entry.usage} />
        </section>
        {entry.examples.length > 0 && (
          <section className="eu-doc-section eu-examples" id="examples">
            <h2 className="eu-doc-h2">Examples</h2>
            {entry.examples.map((ex, i) => {
              const code = scraped.find((s) => s.example === `ex-${ex.id}`)?.code ?? scraped[i + 1]?.code ?? "";
              return (
                <div className="eu-example" id={`ex-${ex.id}`} key={ex.id}>
                  <h3 className="eu-doc-h3">{ex.title}</h3>
                  {ex.desc && <p className="eu-example-desc">{ex.desc}</p>}
                  <PreviewTabs code={code} label={`${ex.title} view`}>
                    <Demo slug={entry.slug} id={ex.id} />
                  </PreviewTabs>
                </div>
              );
            })}
          </section>
        )}
        <section className="eu-doc-section" id="api-reference">
          <h2 className="eu-doc-h2">API Reference</h2>
          {entry.api.map((t, i) => (
            <ApiTable key={i} rows={t.rows} />
          ))}
        </section>
        <Pager prev={prev} next={next} />
      </article>
      <Toc items={toc} />
    </div>
  );
}
