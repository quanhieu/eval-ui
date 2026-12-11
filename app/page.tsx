import Link from "next/link";
import { EvaShell } from "@/registry/evangelion/shell";
import registry from "@/registry.json";
import "./home.css";

type Item = { name: string; title?: string; description?: string; dependencies?: string[]; files: unknown[] };

export default function Home() {
  const items = (registry.items as Item[]).filter((i) => i.name !== "eva-all");
  return (
    <EvaShell theme="original">
      <main className="h-page">
        <header className="h-hero">
          <p className="h-eyebrow">shadcn registry · self-hosted</p>
          <h1>EVA-UI registry</h1>
          <p>
            Bản EVA-UI đã review, đóng băng trong repo này. Cài bằng shadcn CLI từ chính registry này thay vì từ ff.bio.
            Hướng dẫn đầy đủ nằm trong thư mục <code>docs/</code> của repo.
          </p>
          <nav className="h-links">
            <Link href="/demo" className="eu-btn" data-variant="primary">Demo dashboard</Link>
            <Link href="/typeset" className="eu-btn">Typeset</Link>
          </nav>
        </header>

        <section className="h-card">
          <h2>Cài nhanh</h2>
          <p>1. Thêm namespace vào <code>components.json</code> của dự án (thay HOST bằng nơi bạn host registry):</p>
          <pre>{`"registries": {\n  "@eva": "https://HOST/r/eva-{name}.json"\n}`}</pre>
          <p>2. Cài một component, hoặc tất cả:</p>
          <pre>{`pnpm dlx shadcn@latest add @eva/progress\npnpm dlx shadcn@latest add @eva/all`}</pre>
        </section>

        <section className="h-card">
          <h2>{items.length} items</h2>
          <div className="eu-table-wrap">
            <table className="eu-table">
              <thead><tr><th>Lệnh cài</th><th>Mô tả</th><th>npm</th></tr></thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.name}>
                    <td className="eu-td-mono">@eva/{i.name.replace(/^eva-/, "")}</td>
                    <td>{i.description}</td>
                    <td className="eu-td-mono">{(i.dependencies ?? []).map((d) => d.replace(/@[^@]+$/, "")).join(", ") || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </EvaShell>
  );
}
