import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOCKS } from "@/site/lib/nav";
import { EntryPage } from "@/site/doc/entry-page";

export const dynamicParams = false;
export function generateStaticParams() {
  return BLOCKS.map((e) => ({ slug: e.slug }));
}
export async function generateMetadata({ params }: PageProps<"/blocks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = BLOCKS.find((x) => x.slug === slug);
  return { title: e ? `${e.title} · Evangelion UI` : "Evangelion UI", description: e?.description };
}
export default async function Page({ params }: PageProps<"/blocks/[slug]">) {
  const { slug } = await params;
  const e = BLOCKS.find((x) => x.slug === slug);
  if (!e) notFound();
  return <EntryPage entry={e} />;
}
