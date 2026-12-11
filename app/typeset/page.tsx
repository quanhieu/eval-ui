import type { Metadata } from "next";
import { TypesetPlayground } from "@/site/typeset/typeset";

export const metadata: Metadata = { title: "Typeset · Evangelion UI" };
export default function Page() {
  return <TypesetPlayground />;
}
