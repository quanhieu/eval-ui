import Link from "next/link";
import { type CatalogEntry, entryHref } from "../lib/nav";
import { Pager, Toc } from "./parts";

export function Directory({
  title,
  desc,
  groups,
}: {
  title: string;
  desc: string;
  groups: { title: string; id: string; items: CatalogEntry[]; cat: (e: CatalogEntry) => string }[];
}) {
  return (
    <div className="eu-doc-frame">
      <article className="eu-doc-view">
        <header className="eu-doc-header">
          <div className="eu-doc-title-row">
            <h1 className="eu-doc-title">
              <span>{title}</span>
            </h1>
            <div className="eu-doc-arrows" />
          </div>
          <p className="eu-doc-desc">{desc}</p>
        </header>
        {groups.map((g) => (
          <section className="eu-doc-section" id={g.id} key={g.id}>
            <h2 className="eu-doc-h2">{g.title}</h2>
            <div className="eu-dir-grid">
              {g.items.map((e) => (
                <Link className="eu-dir-card" href={entryHref(e)} key={e.slug}>
                  <div className="eu-dir-top">
                    <span className="eu-dir-num">{e.num}</span>
                    <span className="eu-dir-cat">{g.cat(e)}</span>
                  </div>
                  <div className="eu-dir-name">{e.title}</div>
                  <div className="eu-dir-jp">{e.jp}</div>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <Pager prev={null} next={null} />
      </article>
      <Toc items={groups.map((g) => ({ id: g.id, label: g.title }))} />
    </div>
  );
}
