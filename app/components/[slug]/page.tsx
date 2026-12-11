import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COMPONENTS } from "@/site/lib/nav";
import { EntryPage } from "@/site/doc/entry-page";

export const dynamicParams = false;
export function generateStaticParams() {
  return COMPONENTS.map((e) => ({ slug: e.slug }));
}
export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = COMPONENTS.find((x) => x.slug === slug);
  return { title: e ? `${e.title} · Evangelion UI` : "Evangelion UI", description: e?.description };
}
export default async function Page({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const e = COMPONENTS.find((x) => x.slug === slug);
  if (!e) notFound();
  return <EntryPage entry={e} />;
}
