import docsJson from "../content/docs.json";
import { neighbours } from "../lib/nav";
import { baseFiles } from "../lib/registry-files";
import { fill } from "../lib/config";
import { DocHeader, FileTabs, Pager, PmTabs, Prose, Term, Toc, type TocItem } from "./parts";

type Block =
  | { t: "p" | "ul" | "ol"; html: string }
  | { t: "sub"; title: string; id: string; children: Block[] }
  | { t: "term"; file: string; code: string }
  | { t: "pm"; cmd: string }
  | { t: "files"; files: string[] };
type Doc = { slug: string; title: string; desc: string; sections: { title: string; id: string; children: Block[] }[] };
export const DOCS = docsJson as unknown as Doc[];

function Blocks({ items }: { items: Block[] }) {
  const base = baseFiles();
  return (
    <>
      {items.map((b, i) => {
        switch (b.t) {
          case "p":
            return <Prose key={i} html={b.html} />;
          case "ul":
          case "ol":
            return <Prose key={i} as={b.t} html={b.html} />;
          case "sub":
            return (
              <div className="eu-doc-sub" key={i} id={b.id}>
                <h3 className="eu-doc-h3">{b.title}</h3>
                <Blocks items={b.children} />
              </div>
            );
          case "term":
            return <Term key={i} file={b.file} code={fill(b.code)} />;
          case "pm":
            return <PmTabs key={i} cmd={fill(b.cmd)} />;
          case "files":
            return <FileTabs key={i} files={base} />;
        }
      })}
    </>
  );
}

export function DocsPage({ doc }: { doc: Doc }) {
  const { prev, next } = neighbours(`/docs/${doc.slug}`);
  const toc: TocItem[] = doc.sections.flatMap((s) => [
    { id: s.id, label: s.title },
    ...s.children.filter((b): b is Extract<Block, { t: "sub" }> => b.t === "sub" && doc.slug !== "introduction").map((b) => ({ id: b.id, label: b.title, sub: true })),
  ]);
  return (
    <div className="eu-doc-frame">
      <article className="eu-doc-view">
        <DocHeader title={doc.title} desc={doc.desc} prev={prev} next={next} />
        {doc.sections.map((s) => (
          <section className="eu-doc-section" id={s.id} key={s.id}>
            <h2 className="eu-doc-h2">{s.title}</h2>
            <Blocks items={s.children} />
          </section>
        ))}
        <Pager prev={prev} next={next} />
      </article>
      <Toc items={toc} />
    </div>
  );
}
