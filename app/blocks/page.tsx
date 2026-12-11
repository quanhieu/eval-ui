import type { Metadata } from "next";
import { BLOCKS } from "@/site/lib/nav";
import { Directory } from "@/site/doc/directory";

export const metadata: Metadata = { title: "Blocks · Evangelion UI" };
export default function Page() {
  return (
    <Directory
      title="Blocks"
      desc="Larger assemblies built from the components, ready to drop into a screen."
      groups={[{ title: "All blocks", id: "all-blocks", items: BLOCKS, cat: () => "Blocks" }]}
    />
  );
}
