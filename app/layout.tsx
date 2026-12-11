import type { Metadata } from "next";
import "./globals.css";
import "@/site/site.css";
import "@/site/theme-modern.css";
import "@/site/theme-mono.css";
import "@/site/theme-fui.css";
import { SiteShell } from "@/site/shell/site-shell";

export const metadata: Metadata = {
  title: "Evangelion UI: React components for alarms, telemetry and control rooms",
  description: "EVA-UI docs and self-hosted shadcn registry: 42 components and one block, in three themes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
