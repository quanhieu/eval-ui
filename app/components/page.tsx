import type { Metadata } from "next";
import { CATEGORY, CATEGORY_ORDER, COMPONENTS } from "@/site/lib/nav";
import { Directory } from "@/site/doc/directory";

export const metadata: Metadata = { title: "Components · Evangelion UI" };
export default function Page() {
  return (
    <Directory
      title="Components"
      desc={`${COMPONENTS.length} components, each with a live preview, its code, examples and an API reference.`}
      groups={CATEGORY_ORDER.map((c) => ({
        title: c,
        id: c.toLowerCase(),
        items: COMPONENTS.filter((e) => CATEGORY[e.slug] === c).sort((a, b) => Number(a.num) - Number(b.num)),
        cat: () => c,
      }))}
    />
  );
}
