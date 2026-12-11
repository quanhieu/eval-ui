import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DOCS, DocsPage } from "@/site/doc/docs-page";

export const dynamicParams = false;
export function generateStaticParams() {
  return DOCS.map((d) => ({ slug: d.slug }));
}
export async function generateMetadata({ params }: PageProps<"/docs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = DOCS.find((x) => x.slug === slug);
  return { title: d ? `${d.title} · Evangelion UI` : "Evangelion UI", description: d?.desc };
}
export default async function Page({ params }: PageProps<"/docs/[slug]">) {
  const { slug } = await params;
  const d = DOCS.find((x) => x.slug === slug);
  if (!d) notFound();
  return <DocsPage doc={d} />;
}
