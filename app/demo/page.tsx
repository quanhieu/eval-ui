import type { Metadata } from "next";
import Dashboard from "./dashboard";

export const metadata: Metadata = { title: "Demo · EVA-UI registry" };

export default function Page() {
  return <Dashboard />;
}
